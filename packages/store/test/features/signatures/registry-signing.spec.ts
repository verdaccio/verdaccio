import { createHash, createPublicKey, createVerify, generateKeyPairSync } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { Config, getDefaultConfig } from '@verdaccio/config';
import { setup } from '@verdaccio/logger';
import { generatePackageMetadata } from '@verdaccio/test-helper';
import type { Manifest, SigningKeyConf } from '@verdaccio/types';

import { Storage } from '../../../src';
import {
  loadRegistryPublicKey,
  loadRegistrySigner,
} from '../../../src/features/signatures/signing';

const key = path.join(import.meta.dirname, '../../fixtures/signing/private.pem');
const publicKey = path.join(import.meta.dirname, '../../fixtures/signing/public.pem');
const keyid = 'SHA256:eIjGzExWOYnjIYJn2Z4Z5I8j+sBRycEqz650xu/B1uw';
let directory: string;

beforeEach(async () => {
  directory = await mkdtemp(path.join(os.tmpdir(), 'registry-signing-'));
});

afterEach(async () => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  await rm(directory, { recursive: true, force: true });
});

function manifest(name = 'local-package', version = '1.0.0'): Manifest {
  const data = generatePackageMetadata(name, version);
  const bytes = Buffer.from(Object.values(data._attachments)[0].data!, 'base64');
  Object.assign(data.versions[version].dist, {
    integrity: `sha512-${createHash('sha512').update(bytes).digest('base64')}`,
    shasum: createHash('sha1').update(bytes).digest('hex'),
  });
  return data;
}

async function storage(
  signing = true,
  signingConfig: SigningKeyConf & { previous?: SigningKeyConf[] } = { key }
) {
  const config = new Config({
    ...getDefaultConfig(),
    configPath: path.join(directory, 'config.yaml'),
    storage: path.join(directory, 'storage'),
    uplinks: {},
    packages: { '**': { access: '$all', publish: '$all' } },
    flags: { signatures: signing },
    security: { signing: signingConfig },
  } as any);
  const instance = new Storage(config, await setup({ level: 'fatal' }));
  await instance.init(config);
  return instance;
}

function publish(instance: Storage, data = manifest()) {
  return instance.updateManifest(data, {
    name: data.name,
    signal: new AbortController().signal,
    uplinksLook: false,
    requestOptions: { host: 'localhost', protocol: 'http', headers: {} },
  });
}

async function stored(instance: Storage, name = 'local-package') {
  return instance.getPackageLocalMetadata(name);
}

describe('registry key configuration', () => {
  test('matches the OpenSSH fingerprint and exposes only SPKI public material', async () => {
    const signer = await loadRegistrySigner({ key }, path.join(directory, 'config.yaml'));
    expect(signer.registryKey).toMatchObject({
      keyid,
      expires: null,
      scheme: 'ecdsa-sha2-nistp256',
      keytype: 'ecdsa-sha2-nistp256',
    });
    const publicDer = createPublicKey(await readFile(publicKey)).export({
      type: 'spki',
      format: 'der',
    });
    expect(signer.registryKey.key).toBe(publicDer.toString('base64'));
    const sig = await signer.sign('@scope/pkg', '1.2.3', 'sha512-test');
    expect(
      createVerify('SHA256')
        .update('@scope/pkg@1.2.3:sha512-test')
        .verify(publicDerToPem(signer.registryKey.key), sig.sig, 'base64')
    ).toBe(true);
    expect(signer.verify('other', '1.2.3', 'sha512-test', sig)).toBe(false);
  });

  test('resolves key paths relative to the config file and accepts public previous keys', async () => {
    await writeFile(path.join(directory, 'key.pem'), await readFile(key));
    const instance = await storage(true, {
      key: 'key.pem',
      previous: [{ key: publicKey, expires: '2020-01-01T00:00:00Z' }],
    });
    expect(instance.signingKeyId).toBe(keyid);
    expect(await instance.getRegistryKeys()).toHaveLength(1);
    expect(
      (await loadRegistryPublicKey({ key: publicKey, expires: '2020-01-01T00:00:00Z' }, '')).expires
    ).toBe('2020-01-01T00:00:00Z');
  });

  test.each(['secp384r1', 'secp256k1'])('rejects unsupported curve %s', async (namedCurve) => {
    const pair = generateKeyPairSync('ec', { namedCurve });
    const file = path.join(directory, 'unsupported.pem');
    await writeFile(file, pair.privateKey.export({ type: 'pkcs8', format: 'pem' }));
    await expect(storage(true, { key: file })).rejects.toThrow('P-256');
  });

  test.each(['not-a-date', '2035-01-01', '2035-02-30T00:00:00Z', '2020-01-01T00:00:00Z'])(
    'rejects invalid or expired active expiry %s',
    async (expires) => {
      await expect(storage(true, { key, expires })).rejects.toThrow();
    }
  );

  test('rejects a public active key and unreadable private keys', async () => {
    await expect(storage(true, { key: publicKey })).rejects.toThrow();
    await expect(storage(true, { key: 'missing.pem' })).rejects.toThrow('ENOENT');
  });

  test('names the option of the key that cannot be used', async () => {
    const rsa = path.join(directory, 'rsa.pem');
    await writeFile(
      rsa,
      generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey.export({
        type: 'pkcs8',
        format: 'pem',
      })
    );
    await writeFile(path.join(directory, 'text.pem'), 'not a key');
    await expect(storage(true, { key: rsa })).rejects.toThrow(
      'security.signing.key must be an EC P-256'
    );
    await expect(storage(true, { key: 'text.pem' })).rejects.toThrow(
      'security.signing.key is not a valid PEM key'
    );
    await expect(storage(true, { key: 'missing.pem' })).rejects.toThrow(
      `security.signing.key cannot be read from ${path.join(directory, 'missing.pem')}`
    );
    await expect(
      storage(true, { key, previous: [{ key: publicKey }, { key: rsa }] })
    ).rejects.toThrow('security.signing.previous[1].key must be an EC P-256');
    await expect(
      storage(true, { key, previous: [{ key: publicKey, expires: 'soon' }] })
    ).rejects.toThrow('security.signing.previous[0].expires must be an ISO 8601');
  });

  test('rejects a key that is not a path and previous keys that are not a list', async () => {
    await expect(storage(true, { key: 42 } as any)).rejects.toThrow(
      'security.signing.key must be a path to a PEM key'
    );
    await expect(storage(true, { key: '' })).rejects.toThrow(
      'security.signing.key must be a path to a PEM key'
    );
    await expect(storage(true, { key, previous: { key: publicKey } } as any)).rejects.toThrow(
      'security.signing.previous must be an array of keys'
    );
  });

  test.each([
    [false, { key }, true],
    [false, undefined, false],
    [true, { key }, false],
  ])(
    'warns about an ignored signing key (flag %s, signing %o): %s',
    async (flag, signing, warns) => {
      const config = new Config({
        ...getDefaultConfig(),
        configPath: path.join(directory, 'config.yaml'),
        storage: path.join(directory, 'storage'),
        flags: { signatures: flag },
        security: { signing },
      } as any);
      const instance = new Storage(config, await setup({ level: 'fatal' }));
      const warn = vi.spyOn(instance.logger, 'warn');
      await instance.init(config);
      const ignored = warn.mock.calls.filter(([message]) =>
        String(message).includes('security.signing is ignored')
      );
      expect(ignored).toHaveLength(warns ? 1 : 0);
      expect(instance.signingKeyId).toBe(flag ? keyid : undefined);
    }
  );

  test('stops signing when the active key expires after startup', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2030-01-01T00:00:00Z'));
    const signer = await loadRegistrySigner({ key, expires: '2030-01-02T00:00:00Z' }, '');
    vi.setSystemTime(new Date('2030-01-02T00:00:00Z'));
    await expect(signer.sign('pkg', '1.0.0', 'sha512-test')).rejects.toThrow('expired');
  });
});

function publicDerToPem(der: string) {
  return createPublicKey({ key: Buffer.from(der, 'base64'), format: 'der', type: 'spki' });
}

describe('publishing and backfilling signatures', () => {
  test.each(['local-package', '@scope/local-package'])(
    'signs the received bytes and replaces client signatures for %s',
    async (name) => {
      const instance = await storage();
      const data = manifest(name);
      delete data.versions['1.0.0'].dist.integrity;
      data.versions['1.0.0'].dist.signatures = [{ keyid: 'client', sig: 'untrusted' }];
      await publish(instance, data);
      const dist = (await stored(instance, name)).versions['1.0.0'].dist;
      expect(dist.integrity).toBe(manifest(name).versions['1.0.0'].dist.integrity);
      expect(dist.signatures).toHaveLength(1);
      expect(dist.signatures![0].keyid).toBe(keyid);
      const signer = await loadRegistrySigner({ key }, '');
      expect(signer.verify(name, '1.0.0', dist.integrity!, dist.signatures![0])).toBe(true);
    }
  );

  test('accepts an integrity listing several hashes and stores the sha512 it signed', async () => {
    const instance = await storage();
    const data = manifest();
    const { integrity, shasum } = data.versions['1.0.0'].dist;
    const sha1 = `sha1-${Buffer.from(shasum, 'hex').toString('base64')}`;
    data.versions['1.0.0'].dist.integrity = `${sha1} ${integrity}`;
    await publish(instance, data);
    const dist = (await stored(instance)).versions['1.0.0'].dist;
    expect(dist.integrity).toBe(integrity);
    const signer = await loadRegistrySigner({ key }, '');
    expect(signer.verify('local-package', '1.0.0', integrity!, dist.signatures![0])).toBe(true);
  });

  test('rejects an integrity whose hashes do not include the sha512 of the tarball', async () => {
    const instance = await storage();
    const data = manifest();
    const sha1 = `sha1-${Buffer.from(data.versions['1.0.0'].dist.shasum, 'hex').toString('base64')}`;
    data.versions['1.0.0'].dist.integrity = `${sha1} sha512-wrong`;
    await expect(publish(instance, data)).rejects.toMatchObject({ statusCode: 400 });
  });

  test.each(['integrity', 'shasum', 'name', 'version', 'tarball'])(
    'rejects a mismatched %s before persisting a version or tag',
    async (field) => {
      const instance = await storage();
      await publish(instance);
      const before = await stored(instance);
      const data = manifest('local-package', '2.0.0');
      const metadata = data.versions['2.0.0'];
      if (field === 'name' || field === 'version') metadata[field] = 'wrong';
      else metadata.dist[field] = field === 'tarball' ? 'http://localhost/wrong.tgz' : 'wrong';
      await expect(publish(instance, data)).rejects.toMatchObject({ statusCode: 400 });
      expect(await stored(instance)).toEqual(before);
    }
  );

  test('rejects a dist.tarball that is not a URL', async () => {
    const instance = await storage();
    const data = manifest();
    data.versions['1.0.0'].dist.tarball = 'not a url';
    await expect(publish(instance, data)).rejects.toMatchObject({
      statusCode: 400,
      message: 'invalid dist.tarball for registry signing',
    });
    await expect(stored(instance)).rejects.toMatchObject({ statusCode: 404 });
  });

  test.each([false, true])(
    'preserves existing behavior without an active signer (flag %s)',
    async (flag) => {
      const instance = await storage(flag, flag ? ({} as SigningKeyConf) : { key: 'missing.pem' });
      const data = manifest();
      data.versions['1.0.0'].dist.integrity = 'client-value';
      data.versions['1.0.0'].dist.signatures = [{ keyid: 'client', sig: 'original' }];
      await publish(instance, data);
      expect((await stored(instance)).versions['1.0.0'].dist).toMatchObject({
        integrity: 'client-value',
        signatures: [{ keyid: 'client', sig: 'original' }],
      });
      expect(await instance.getRegistryKeys()).toBeNull();
      await expect(instance.signPackage('local-package')).rejects.toThrow('required');
    }
  );

  test('previews without writes, signs old versions, preserves times and is idempotent', async () => {
    const original = await storage(false);
    const data = manifest();
    delete data.versions['1.0.0'].dist.integrity;
    await publish(original, data);
    const before = await stored(original);
    const instance = await storage();
    vi.spyOn(instance, 'getPackageLocalMetadata').mockResolvedValueOnce(before);
    expect(await instance.signPackage(data.name, { dryRun: true })).toEqual({
      signed: ['1.0.0'],
      skipped: [],
      errors: [],
    });
    expect(await stored(instance)).toEqual(before);
    expect((await instance.signPackage(data.name)).signed).toEqual(['1.0.0']);
    const after = await stored(instance);
    expect(after.time).toEqual(before.time);
    expect(after['dist-tags']).toEqual(before['dist-tags']);
    expect(after.versions['1.0.0'].dist.signatures![0].keyid).toBe(keyid);
    expect(await instance.signPackage(data.name)).toEqual({
      signed: [],
      skipped: ['1.0.0'],
      errors: [],
    });
    expect(await stored(instance)).toEqual(after);
  });

  test('does not sign cached versions in a mixed package', async () => {
    const original = await storage(false);
    await publish(original);
    await publish(original, manifest('local-package', '2.0.0'));
    const mixed = await stored(original);
    mixed._distfiles['local-package-2.0.0.tgz'] = {
      url: 'https://upstream.test/local-package-2.0.0.tgz',
      sha: mixed.versions['2.0.0'].dist.shasum,
    };
    mixed.versions['2.0.0'].dist.signatures = [{ keyid: 'upstream', sig: 'original' }];
    await original.localStorage
      .getStoragePlugin()
      .getPackageStorage(mixed.name)
      .savePackage(mixed.name, mixed);
    const instance = await storage();
    expect(await instance.signPackage(mixed.name)).toEqual({
      signed: ['1.0.0'],
      skipped: ['2.0.0'],
      errors: [],
    });
    expect((await stored(instance)).versions['2.0.0']).toEqual(mixed.versions['2.0.0']);
  });

  test('tolerates a manifest without attachment or distfile records', async () => {
    const original = await storage(false);
    await publish(original);
    const local = await stored(original);
    const instance = await storage();
    const read = vi.spyOn(instance, 'getPackageLocalMetadata');
    read.mockResolvedValueOnce({ ...local, _attachments: undefined } as unknown as Manifest);
    expect(await instance.signPackage(local.name, { dryRun: true })).toEqual({
      signed: [],
      skipped: ['1.0.0'],
      errors: [],
    });
    read.mockResolvedValueOnce({ ...local, _distfiles: undefined } as unknown as Manifest);
    expect(await instance.signPackage(local.name, { dryRun: true })).toEqual({
      signed: ['1.0.0'],
      skipped: [],
      errors: [],
    });
  });

  test.each(['missing', 'corrupted'])(
    'reports %s tarballs and leaves their metadata unchanged',
    async (failure) => {
      const original = await storage(false);
      const data = manifest();
      delete data.versions['1.0.0'].dist.integrity;
      await publish(original, data);
      const before = await stored(original);
      const file = path.join(directory, 'storage/local-package/local-package-1.0.0.tgz');
      if (failure === 'missing') await rm(file);
      else await writeFile(file, 'corrupted');
      const instance = await storage();
      const result = await instance.signPackage(data.name);
      expect(result.signed).toEqual([]);
      expect(result.errors).toEqual([{ version: '1.0.0', message: expect.any(String) }]);
      expect(await stored(instance)).toEqual(before);
    }
  );

  test('rotates to one valid active signature and retains the old public key', async () => {
    const first = await storage();
    await publish(first);
    const oldDist = (await stored(first)).versions['1.0.0'].dist;
    const pair = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
    const nextKey = path.join(directory, 'next.pem');
    await writeFile(nextKey, pair.privateKey.export({ type: 'pkcs8', format: 'pem' }));
    const next = await storage(true, { key: nextKey, previous: [{ key: publicKey }] });
    expect((await next.getRegistryKeys())!.map((entry) => entry.keyid)).toEqual([
      next.signingKeyId,
      keyid,
    ]);
    expect((await stored(next)).versions['1.0.0'].dist).toEqual(oldDist);
    expect((await next.signPackage('local-package')).signed).toEqual(['1.0.0']);
    const dist = (await stored(next)).versions['1.0.0'].dist;
    expect(dist.signatures).toHaveLength(1);
    expect(dist.signatures![0].keyid).toBe(next.signingKeyId);
    expect(
      createVerify('SHA256')
        .update(`local-package@1.0.0:${dist.integrity}`)
        .verify(pair.publicKey, dist.signatures![0].sig, 'base64')
    ).toBe(true);
  });

  test('keeps the package lock through the write and uses the latest locked metadata', async () => {
    await publish(await storage(false));
    const instance = await storage();
    const plugin = instance.localStorage.getStoragePlugin();
    const handler = plugin.getPackageStorage('local-package');
    const update = handler.updatePackage.bind(handler);
    const save = handler.savePackage.bind(handler);
    let locked = false;
    let saved = false;
    vi.spyOn(plugin, 'getPackageStorage').mockReturnValue(handler);
    vi.spyOn(handler, 'updatePackage').mockImplementation((name, callback) =>
      update(name, async (data) => {
        data.maintainers = [{ name: 'concurrent-owner' }];
        locked = true;
        try {
          return await callback(data);
        } finally {
          locked = false;
        }
      })
    );
    vi.spyOn(handler, 'savePackage').mockImplementation(async (name, data) => {
      expect(locked).toBe(true);
      saved = true;
      return save(name, data);
    });
    await instance.signPackage('local-package');
    expect(saved).toBe(true);
    expect((await stored(instance)).maintainers).toEqual([{ name: 'concurrent-owner' }]);
  });
});
