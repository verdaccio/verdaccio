import nock from 'nock';
import path from 'node:path';
import supertest from 'supertest';
import { afterEach, beforeAll, describe, expect, test, vi } from 'vitest';

import { Auth } from '@verdaccio/auth';
import { HEADERS, HEADER_TYPE, HTTP_STATUS } from '@verdaccio/core';
import { setup } from '@verdaccio/logger';
import { Storage } from '@verdaccio/store';
import {
  generateLocalPackageMetadata,
  generateRemotePackageMetadata,
  publishVersion,
} from '@verdaccio/test-helper';

import { initializeServer } from '../../helper';

beforeAll(async () => {
  await setup({});
});

const mockManifest = vi.hoisted(() => vi.fn());
vi.mock('@verdaccio/ui-theme', () => ({ default: (...args: any[]) => mockManifest()(...args) }));

const REMOTE = 'https://registry.npmjs.org';

/** Populates the cache through an HTTP request to a mocked uplink, optionally as an authenticated user. */
async function cacheFromUplink(app, name: string, token?: string) {
  nock(REMOTE)
    .get((uri) => decodeURIComponent(uri) === `/${name}`)
    .reply(200, generateRemotePackageMetadata(name, '1.0.0', REMOTE));
  const request = supertest(app).get(`/${name.replaceAll('/', '%2f')}`);
  if (token) {
    request.set(HEADER_TYPE.AUTHORIZATION, `Bearer ${token}`);
  }
  await request.expect(HTTP_STATUS.OK);
}

/** Requests the JSON representation and verifies the response content type. */
function getJson(app, url: string) {
  return supertest(app)
    .get(url)
    .set('Accept', HEADERS.JSON_CHARSET)
    .expect(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON_CHARSET);
}

describe('cached packages web api', () => {
  beforeAll(() => {
    mockManifest.mockReturnValue(() => ({
      staticPath: path.join(import.meta.dirname, '../../static'),
      manifestFiles: { js: ['runtime.js', 'vendors.js', 'main.js'] },
      manifest: require('../../partials/manifest/manifest.json'),
    }));
  });

  afterEach(() => {
    nock.cleanAll();
  });

  test('should not expose the cached list nor tag packages when the flag is off', async () => {
    const app = await initializeServer('default-test.yaml');
    await publishVersion(app, 'local-pkg', '1.0.0').expect(HTTP_STATUS.CREATED);

    await getJson(app, '/-/verdaccio/data/packages/cached').expect(HTTP_STATUS.NOT_FOUND);
    const response = await getJson(app, '/-/verdaccio/data/packages').expect(HTTP_STATUS.OK);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].origin).toBeUndefined();
  });

  test('starts the name index when the web API mounts without reading manifests', async () => {
    const names = vi.spyOn(Storage.prototype, 'getCachedPackageNames');
    const read = vi.spyOn(Storage.prototype, 'getPackageLocalMetadata');
    try {
      await initializeServer('default-test.yaml');
      expect(names).not.toHaveBeenCalled();
      await initializeServer('cached-packages.yaml');
      expect(names).toHaveBeenCalledTimes(1);
      expect(read).not.toHaveBeenCalled();
    } finally {
      names.mockRestore();
      read.mockRestore();
    }
  });

  test('should list cached packages apart from the private ones', async () => {
    const app = await initializeServer('cached-packages.yaml');
    await cacheFromUplink(app, 'remote-b');
    await cacheFromUplink(app, '@scope/remote-c');
    await cacheFromUplink(app, 'remote-a');
    nock(REMOTE).get('/local-pkg').reply(HTTP_STATUS.NOT_FOUND);
    await publishVersion(app, 'local-pkg', '1.0.0').expect(HTTP_STATUS.CREATED);

    const privateList = await getJson(app, '/-/verdaccio/data/packages').expect(HTTP_STATUS.OK);
    expect(privateList.body.map((pkg) => [pkg.name, pkg.origin])).toEqual([
      ['local-pkg', 'private'],
    ]);

    const cached = await getJson(app, '/-/verdaccio/data/packages/cached').expect(HTTP_STATUS.OK);
    expect(cached.body.next).toBeNull();
    expect(cached.body.packages.map((pkg) => [pkg.name, pkg.origin])).toEqual([
      ['@scope/remote-c', 'cached'],
      ['remote-a', 'cached'],
      ['remote-b', 'cached'],
    ]);
    expect(cached.body.packages[1].version).toEqual('1.0.0');
    expect(cached.body.packages[1].dist.tarball).toMatch(/\/remote-a\/-\/remote-a-1\.0\.0\.tgz$/);
    // only the fields the list renders, not the whole version
    expect(cached.body.packages[1]).not.toHaveProperty('readme');
    expect(cached.body.packages[1]).not.toHaveProperty('dependencies');
  });

  test('should page the cached list by cursor and limit', async () => {
    const app = await initializeServer('cached-packages.yaml');
    for (const name of ['pkg-a', 'pkg-b', 'pkg-c']) {
      await cacheFromUplink(app, name);
    }

    const first = await getJson(app, '/-/verdaccio/data/packages/cached?limit=1').expect(
      HTTP_STATUS.OK
    );
    expect(first.body.packages.map((pkg) => pkg.name)).toEqual(['pkg-a']);
    expect(first.body.next).toBeTruthy();

    const second = await getJson(
      app,
      `/-/verdaccio/data/packages/cached?limit=2&after=${encodeURIComponent(first.body.next)}`
    ).expect(HTTP_STATUS.OK);
    expect(second.body.packages.map((pkg) => pkg.name)).toEqual(['pkg-b', 'pkg-c']);
    expect(second.body.next).toBeNull();
  });

  test('should only accept cursors issued by the server', async () => {
    const app = await initializeServer('cached-packages.yaml');
    await cacheFromUplink(app, 'pkg-a');
    const url = '/-/verdaccio/data/packages/cached?after=';

    for (const after of ['pkg-a', 'zzz', ':pkg-a', '@scope/pkg', 'A'.repeat(380)]) {
      await getJson(app, url + encodeURIComponent(after)).expect(HTTP_STATUS.BAD_REQUEST);
    }
    const first = await getJson(app, url).expect(HTTP_STATUS.OK);
    expect(first.body.packages.map((pkg) => pkg.name)).toEqual(['pkg-a']);
  });

  test('should issue cursors that tell nothing about the last scanned name', async () => {
    const app = await initializeServer('cached-packages.yaml');
    const names = vi.spyOn(Storage.prototype, 'getCachedPackageNames');
    const read = vi
      .spyOn(Storage.prototype, 'getPackageLocalMetadata')
      .mockImplementation(async (name) => generateLocalPackageMetadata(name));
    try {
      const cursors: string[] = [];
      for (const name of ['a', 'a-much-longer-package-name', `@scope/${'n'.repeat(200)}`]) {
        names.mockResolvedValue([name, 'zzz']);
        const page = await getJson(app, '/-/verdaccio/data/packages/cached?limit=1').expect(
          HTTP_STATUS.OK
        );
        expect(page.body.packages.map((pkg) => pkg.name)).toEqual([name]);
        cursors.push(page.body.next);
      }
      expect(new Set(cursors.map((cursor) => cursor.length)).size).toBe(1);
    } finally {
      names.mockRestore();
      read.mockRestore();
    }
  });

  test('should only read manifests for the requested pages of a large index', async () => {
    const app = await initializeServer('cached-packages.yaml');
    const index = Array.from({ length: 10_000 }, (_, i) => `pkg-${String(i).padStart(4, '0')}`);
    const names = vi.spyOn(Storage.prototype, 'getCachedPackageNames').mockResolvedValue(index);
    const read = vi
      .spyOn(Storage.prototype, 'getPackageLocalMetadata')
      .mockImplementation(async (name) => generateLocalPackageMetadata(name));
    try {
      const url = '/-/verdaccio/data/packages/cached?limit=2';
      await getJson(app, url).expect(HTTP_STATUS.OK);
      const page = await getJson(app, url).expect(HTTP_STATUS.OK);
      expect(read.mock.calls.map(([name]) => name)).toEqual(index.slice(0, 2));
      await getJson(app, url + '&after=' + encodeURIComponent(page.body.next)).expect(
        HTTP_STATUS.OK
      );
      expect(read.mock.calls.map(([name]) => name)).toEqual(index.slice(0, 4));
    } finally {
      names.mockRestore();
      read.mockRestore();
    }
  });

  test('should fill a page past cached packages without a listable version', async () => {
    const app = await initializeServer('cached-packages.yaml');
    await cacheFromUplink(app, 'pkg-a');
    await cacheFromUplink(app, 'pkg-b');
    // the store skips a name whose manifest cannot be listed (no latest, unreadable)
    const summaries = Storage.prototype.getCachedPackagesSummaries;
    const skipFirst = vi
      .spyOn(Storage.prototype, 'getCachedPackagesSummaries')
      .mockImplementation(function (this: Storage, names) {
        return names.includes('pkg-a') ? Promise.resolve([]) : summaries.call(this, names);
      });
    try {
      const page = await getJson(app, '/-/verdaccio/data/packages/cached?limit=1').expect(
        HTTP_STATUS.OK
      );
      expect(page.body.packages.map((pkg) => pkg.name)).toEqual(['pkg-b']);
      expect(page.body.next).toBeNull();
    } finally {
      skipFirst.mockRestore();
    }
  });

  test('should check access once per scanned name on every request', async () => {
    const app = await initializeServer('cached-packages.yaml');
    for (const name of ['pkg-a', 'pkg-b', 'pkg-c']) {
      await cacheFromUplink(app, name);
    }
    const allowAccess = vi.spyOn(Auth.prototype, 'allow_access');
    try {
      const first = await getJson(app, '/-/verdaccio/data/packages/cached?limit=2').expect(
        HTTP_STATUS.OK
      );
      expect(first.body.packages.map((pkg) => pkg.name)).toEqual(['pkg-a', 'pkg-b']);
      expect(allowAccess).toHaveBeenCalledTimes(2);

      allowAccess.mockImplementationOnce((_pkg, _user, callback) => callback(null, false));
      const refreshed = await getJson(app, '/-/verdaccio/data/packages/cached?limit=2').expect(
        HTTP_STATUS.OK
      );
      expect(refreshed.body.packages.map((pkg) => pkg.name)).toEqual(['pkg-b', 'pkg-c']);
      expect(allowAccess).toHaveBeenCalledTimes(5);
    } finally {
      allowAccess.mockRestore();
    }
  });

  test('should continue past a full scan of denied names without exposing them', async () => {
    const app = await initializeServer('cached-packages.yaml');
    await cacheFromUplink(app, 'visible');
    const hidden = Array.from({ length: 200 }, (_, i) => `secret-${String(i).padStart(3, '0')}`);
    const names = vi
      .spyOn(Storage.prototype, 'getCachedPackageNames')
      .mockResolvedValue([...hidden, 'visible']);
    try {
      const first = await getJson(app, '/-/verdaccio/data/packages/cached').expect(HTTP_STATUS.OK);
      expect(first.body.packages).toEqual([]);
      expect(first.body.next).toBeTruthy();
      expect(first.body.next).not.toContain('secret-');
      const second = await getJson(
        app,
        `/-/verdaccio/data/packages/cached?after=${encodeURIComponent(first.body.next)}`
      ).expect(HTTP_STATUS.OK);
      expect(second.body.packages.map((pkg) => pkg.name)).toEqual(['visible']);
      expect(second.body.next).toBeNull();
    } finally {
      names.mockRestore();
    }
  });

  test.each(['insert', 'remove'])(
    'keeps a hidden cursor stable after a preceding %s',
    async (change) => {
      const app = await initializeServer('cached-packages.yaml');
      await cacheFromUplink(app, 'visible');
      const hidden = Array.from({ length: 200 }, (_, i) => `secret-${String(i).padStart(3, '0')}`);
      const index = [...hidden, 'visible'];
      const names = vi.spyOn(Storage.prototype, 'getCachedPackageNames').mockResolvedValue(index);
      const allow = vi.spyOn(Auth.prototype, 'allow_access');
      try {
        const url = '/-/verdaccio/data/packages/cached';
        const first = await getJson(app, url).expect(HTTP_STATUS.OK);
        expect(first.body.packages).toEqual([]);
        expect(first.body.next).not.toContain('secret');
        names.mockResolvedValue(change === 'remove' ? index.slice(1) : ['earlier', ...index]);
        allow.mockClear();
        const second = await getJson(
          app,
          url + '?after=' + encodeURIComponent(first.body.next)
        ).expect(HTTP_STATUS.OK);
        expect(second.body.packages.map((pkg) => pkg.name)).toEqual(['visible']);
        expect(allow).toHaveBeenCalledTimes(1);
        expect(second.body.next).toBeNull();
        await getJson(app, url + '?after=' + encodeURIComponent(first.body.next + 'xx')).expect(
          HTTP_STATUS.BAD_REQUEST
        );
      } finally {
        allow.mockRestore();
        names.mockRestore();
      }
    }
  );

  test('should leave out a package published here while the page was built', async () => {
    const app = await initializeServer('cached-packages.yaml');
    await cacheFromUplink(app, 'pkg-a');
    await cacheFromUplink(app, 'pkg-b');
    const names = vi
      .spyOn(Storage.prototype, 'getCachedPackageNames')
      .mockResolvedValue(['pkg-b'])
      .mockResolvedValueOnce(['pkg-a', 'pkg-b']);
    try {
      const page = await getJson(app, '/-/verdaccio/data/packages/cached').expect(HTTP_STATUS.OK);
      expect(page.body.packages.map((pkg) => pkg.name)).toEqual(['pkg-b']);
    } finally {
      names.mockRestore();
    }
  });

  test('should not let the list be stored by browsers or proxies', async () => {
    const app = await initializeServer('cached-packages.yaml');
    await getJson(app, '/-/verdaccio/data/packages/cached')
      .expect(HEADERS.CACHE_CONTROL, HEADERS.NO_CACHE)
      .expect(HTTP_STATUS.OK);
  });

  test('should rewrite tarball urls for each request host', async () => {
    const app = await initializeServer('cached-packages.yaml');
    await cacheFromUplink(app, 'remote-a');

    for (const host of ['first.example', 'second.example']) {
      const response = await getJson(app, '/-/verdaccio/data/packages/cached')
        .set('host', host)
        .expect(HTTP_STATUS.OK);
      expect(response.body.packages[0].dist.tarball).toEqual(
        `http://${host}/remote-a/-/remote-a-1.0.0.tgz`
      );
    }
  });

  test('should hide cached packages the user cannot access', async () => {
    const app = await initializeServer('cached-packages.yaml');
    const login = await supertest(app)
      .post('/-/verdaccio/sec/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .send(JSON.stringify({ username: 'test', password: 'test' }))
      .expect(HTTP_STATUS.OK);
    await cacheFromUplink(app, 'secret-pkg', login.body.token);
    await cacheFromUplink(app, 'public-pkg');

    const anonymous = await getJson(app, '/-/verdaccio/data/packages/cached').expect(
      HTTP_STATUS.OK
    );
    expect(anonymous.body.packages.map((pkg) => pkg.name)).toEqual(['public-pkg']);
    expect(anonymous.body.next).toBeNull();

    const authenticated = await getJson(app, '/-/verdaccio/data/packages/cached')
      .set(HEADER_TYPE.AUTHORIZATION, `Bearer ${login.body.token}`)
      .expect(HTTP_STATUS.OK);
    expect(authenticated.body.packages.map((pkg) => pkg.name)).toEqual([
      'public-pkg',
      'secret-pkg',
    ]);
  });
});
