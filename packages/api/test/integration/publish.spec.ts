import nock from 'nock';
import { basename } from 'node:path';
import supertest from 'supertest';
import { beforeEach, describe, expect, test } from 'vitest';

import { API_ERROR, API_MESSAGE, HEADERS, HEADER_TYPE, HTTP_STATUS } from '@verdaccio/core';
import {
  generatePackageMetadata,
  generateRemotePackageMetadata,
  generateUnPublishPackageMetadata,
} from '@verdaccio/test-helper';

import {
  getDisTags,
  getPackage,
  initializeServer,
  initializeServerWithContext,
  publishVersion,
} from './_helper';

describe('publish', () => {
  describe('handle errors', () => {
    const pkgName = 'test';
    const pkgMetadata = generatePackageMetadata(pkgName, '1.0.0');
    test('should fail on publish a bad _attachments package', async () => {
      const app = await initializeServer('publish.yaml');
      const response = await supertest(app)
        .put(`/${encodeURIComponent(pkgName)}`)
        .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
        .send(
          JSON.stringify(
            Object.assign({}, pkgMetadata, {
              _attachments: {},
            })
          )
        )
        .set('accept', HEADERS.GZIP)
        .expect(HTTP_STATUS.BAD_REQUEST);
      expect(response.body.error).toEqual(API_ERROR.UNSUPORTED_REGISTRY_CALL);
    });

    test('should fail on publish a bad versions package', async () => {
      const app = await initializeServer('publish.yaml');
      return new Promise((resolve) => {
        supertest(app)
          .put(`/${encodeURIComponent(pkgName)}`)
          .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
          .send(
            JSON.stringify(
              Object.assign({}, pkgMetadata, {
                versions: '',
              })
            )
          )
          .set('accept', HEADERS.GZIP)
          .expect(HTTP_STATUS.BAD_REQUEST)
          .then((response) => {
            expect(response.body.error).toEqual(API_ERROR.UNSUPORTED_REGISTRY_CALL);
            resolve(response);
          });
      });
    });

    test.each([['foo', '@scope/foo']])(
      'should fails on publish a duplicated package',
      async (pkgName) => {
        const app = await initializeServer('publish.yaml');
        await publishVersion(app, pkgName, '1.0.0');
        new Promise((resolve) => {
          publishVersion(app, pkgName, '1.0.0')
            .expect(HTTP_STATUS.CONFLICT)
            .then((response) => {
              expect(response.body.error).toEqual(API_ERROR.PACKAGE_EXIST);
              resolve(response);
            });
        });
      }
    );
  });

  describe('publish a package', () => {
    describe('no proxies setup', () => {
      test.each(['public', 'restricted'])(
        'should persist scoped package access %s across publishes',
        async (access) => {
          const pkgName = '@scope/access';
          const { app, storage } = await initializeServerWithContext('publish.yaml');
          const publish = async (version: string, value: string | null | undefined) => {
            const manifest = generatePackageMetadata(pkgName, version);
            delete manifest.access;
            const body = value === undefined ? manifest : { ...manifest, access: value };
            await supertest(app)
              .put(`/${encodeURIComponent(pkgName)}`)
              .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
              .send(body)
              .expect(HTTP_STATUS.CREATED);
          };
          const expectAccess = async (value: string) => {
            const stored = await storage.getPackageLocalMetadata(pkgName);
            expect(stored.access).toBe(value);
            const response = await getPackage(app, '', pkgName).expect(HTTP_STATUS.OK);
            expect(response.body.access).toBe(value);
          };

          await publish('1.0.0', access);
          await expectAccess(access);
          await publish('1.0.1', undefined);
          await expectAccess(access);
          await publish('1.0.2', null);
          await expectAccess(access);
          const updatedAccess = access === 'public' ? 'restricted' : 'public';
          await publish('1.0.3', updatedAccess);
          await expectAccess(updatedAccess);
        }
      );

      test('should not invent access when publishing without an explicit value', async () => {
        const pkgName = '@scope/no-access';
        const { app, storage } = await initializeServerWithContext('publish.yaml');
        for (const [version, access] of [
          ['1.0.0', undefined],
          ['1.0.1', null],
        ] as const) {
          const manifest = generatePackageMetadata(pkgName, version);
          delete manifest.access;
          await supertest(app)
            .put(`/${encodeURIComponent(pkgName)}`)
            .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
            .send(access === undefined ? manifest : { ...manifest, access })
            .expect(HTTP_STATUS.CREATED);
          expect(await storage.getPackageLocalMetadata(pkgName)).not.toHaveProperty('access');
          const response = await getPackage(app, '', pkgName).expect(HTTP_STATUS.OK);
          expect(response.body).not.toHaveProperty('access');
        }
      });

      test.each([['foo', '@scope/foo']])('should publish a package', async (pkgName) => {
        const app = await initializeServer('publish.yaml');
        new Promise((resolve) => {
          publishVersion(app, pkgName, '1.0.0')
            .expect(HTTP_STATUS.CREATED)
            .then((response) => {
              expect(response.body.ok).toEqual(API_MESSAGE.PKG_CREATED);
              resolve(response);
            });
        });
      });

      test.each([['foo', '@scope/foo']])('should publish a new package', async (pkgName) => {
        const pkgMetadata = generatePackageMetadata(pkgName, '1.0.0');
        const app = await initializeServer('publish.yaml');
        new Promise((resolve) => {
          supertest(app)
            .put(`/${encodeURIComponent(pkgName)}`)
            .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
            .send(JSON.stringify(Object.assign({}, pkgMetadata)))
            .set('accept', HEADERS.GZIP)
            .expect(HTTP_STATUS.CREATED)
            .then((response) => {
              expect(response.body.ok).toEqual(API_MESSAGE.PKG_CREATED);
              resolve(response);
            });
        });
      });

      test('should publish a new package with no readme', async () => {
        const pkgName = 'test';
        const pkgMetadata = generatePackageMetadata(pkgName, '1.0.0');
        const app = await initializeServer('publish.yaml');
        return new Promise((resolve) => {
          supertest(app)
            .put(`/${encodeURIComponent(pkgName)}`)
            .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
            .send(
              JSON.stringify(
                Object.assign({}, pkgMetadata, {
                  versions: {
                    ['1.0.0']: {
                      readme: null,
                    },
                  },
                })
              )
            )
            .set('accept', HEADERS.GZIP)
            .expect(HTTP_STATUS.CREATED)
            .then((response) => {
              expect(response.body.ok).toEqual(API_MESSAGE.PKG_CREATED);
              resolve(response);
            });
        });
      });
    });

    describe('proxies setup', () => {
      test.each([['foo', '@scope%2Ffoo']])(
        'should publish a a patch package that already exist on a remote',
        async (pkgName) => {
          const upstreamManifest = generateRemotePackageMetadata(
            pkgName,
            '1.0.0',
            'https://registry.npmjs.org',
            ['1.0.1', '1.0.2', '1.0.3']
          );
          nock('https://registry.npmjs.org')
            .get(`/${pkgName}`)
            .times(3)
            .reply(200, upstreamManifest);
          const app = await initializeServer('publish-proxy.yaml');
          const manifest = await getPackage(app, '', decodeURIComponent(pkgName));
          expect(manifest.body.name).toEqual(decodeURIComponent(pkgName));
          const response = await publishVersion(
            app,
            decodeURIComponent(pkgName),
            '1.0.1-patch'
          ).expect(HTTP_STATUS.CREATED);
          expect(response.body.ok).toEqual(API_MESSAGE.PKG_CHANGED);
          const response2 = await publishVersion(
            app,
            decodeURIComponent(pkgName),
            '1.0.2-patch'
          ).expect(HTTP_STATUS.CREATED);
          expect(response2.body.ok).toEqual(API_MESSAGE.PKG_CHANGED);
        }
      );

      describe.each([
        ['unscoped', 'lookup-'],
        ['scoped', '@scope/lookup-'],
      ])('uplink lookup on publish (%s)', (_label, prefix) => {
        const uplink = 'https://registry.npmjs.org';
        const uplinkPath = (name: string) => `/${name.replaceAll('/', '%2F')}`;
        const mockUpstream = (name: string, version: string) =>
          nock(uplink)
            .get(uplinkPath(name))
            .reply(200, generateRemotePackageMetadata(name, version, uplink));
        const mockMissing = (name: string) => nock(uplink).get(uplinkPath(name)).reply(404);

        test('refuses a version the uplink already has', async () => {
          const pkgName = `${prefix}same-version`;
          const scope = mockUpstream(pkgName, '1.0.0');
          const app = await initializeServer('publish-proxy.yaml');

          const response = await publishVersion(app, pkgName, '1.0.0').expect(HTTP_STATUS.CONFLICT);
          expect(response.body.error).toEqual(API_ERROR.PACKAGE_EXIST);
          expect(scope.isDone()).toBe(true);
        });

        test('publishes a version the uplink does not have', async () => {
          const pkgName = `${prefix}new-version`;
          mockUpstream(pkgName, '1.0.0');
          const app = await initializeServer('publish-proxy.yaml');

          await publishVersion(app, pkgName, '2.0.0').expect(HTTP_STATUS.CREATED);
          const manifest = await getPackage(app, '', pkgName);
          expect(Object.keys(manifest.body.versions).sort()).toEqual(['1.0.0', '2.0.0']);
          expect(manifest.body['dist-tags'].latest).toEqual('2.0.0');
        });

        test('publishes a package the uplink does not know', async () => {
          const pkgName = `${prefix}unknown-upstream`;
          const scope = mockMissing(pkgName);
          const app = await initializeServer('publish-proxy.yaml');

          const response = await publishVersion(app, pkgName, '1.0.0').expect(HTTP_STATUS.CREATED);
          expect(response.body.ok).toEqual(API_MESSAGE.PKG_CREATED);
          expect(scope.isDone()).toBe(true);
        });

        test('publishes a new version of a local package that also exists upstream', async () => {
          const pkgName = `${prefix}local-and-upstream`;
          mockMissing(pkgName);
          const app = await initializeServer('publish-proxy.yaml');
          await publishVersion(app, pkgName, '1.1.0').expect(HTTP_STATUS.CREATED);

          const scope = mockUpstream(pkgName, '1.0.0');
          const response = await publishVersion(app, pkgName, '1.2.0').expect(HTTP_STATUS.CREATED);
          expect(response.body.ok).toEqual(API_MESSAGE.PKG_CHANGED);
          expect(scope.isDone()).toBe(true);
          const tags = await getDisTags(app, pkgName);
          expect(tags.body.latest).toEqual('1.2.0');
        });

        test('keeps the local latest when an upstream version is refused', async () => {
          const pkgName = `${prefix}refused-keeps-latest`;
          mockMissing(pkgName);
          const app = await initializeServer('publish-proxy.yaml');
          await publishVersion(app, pkgName, '1.1.0').expect(HTTP_STATUS.CREATED);

          mockUpstream(pkgName, '1.0.0');
          await publishVersion(app, pkgName, '1.0.0').expect(HTTP_STATUS.CONFLICT);
          const manifest = await getPackage(app, '', pkgName);
          expect(manifest.body['dist-tags'].latest).toEqual('1.1.0');
          expect(manifest.body.time).toHaveProperty(['1.1.0']);
        });

        test('refuses the publish when the uplink cannot be checked', async () => {
          const pkgName = `${prefix}uplink-error`;
          nock(uplink).get(uplinkPath(pkgName)).times(3).reply(500);
          const app = await initializeServer('publish-proxy.yaml');

          const response = await publishVersion(app, pkgName, '1.0.0').expect(
            HTTP_STATUS.SERVICE_UNAVAILABLE
          );
          expect(response.body.error).toEqual(API_ERROR.UPLINK_OFFLINE_PUBLISH);
        });

        test('does not ask the uplink when allow_offline is true', async () => {
          const pkgName = `${prefix}allow-offline`;
          const scope = mockUpstream(pkgName, '1.0.0');
          const app = await initializeServer('publish-proxy-offline.yaml');

          await publishVersion(app, pkgName, '1.0.0').expect(HTTP_STATUS.CREATED);
          expect(scope.isDone()).toBe(false);
          nock.abortPendingRequests();
          nock.cleanAll();
        });
      });
    });
  });

  describe('unpublish a package', () => {
    test.each([undefined, 'deprecated version', ''])(
      'should only accept a version unpublish on the revision route (deprecated: %s)',
      async (deprecated) => {
        const pkgName = 'version-unpublish-route';
        const app = await initializeServer('publish.yaml');
        await publishVersion(app, pkgName, '1.0.0').expect(HTTP_STATUS.CREATED);
        await publishVersion(app, pkgName, '1.0.1').expect(HTTP_STATUS.CREATED);

        const manifest = await getPackage(app, '', pkgName).set('host', 'localhost');
        const body = generateUnPublishPackageMetadata(
          pkgName,
          ['1.0.1'],
          { latest: '1.0.1' },
          manifest.body._rev
        );
        if (deprecated !== undefined) {
          body.versions['1.0.1'].deprecated = deprecated;
        }

        await supertest(app)
          .put(`/${pkgName}`)
          .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
          .send(body)
          .expect(HTTP_STATUS.BAD_REQUEST);

        const unchanged = await getPackage(app, '', pkgName).set('host', 'localhost');
        expect(unchanged.body).toEqual(manifest.body);

        await supertest(app)
          .put(`/${pkgName}/-rev/${encodeURIComponent(manifest.body._rev)}`)
          .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
          .send(body)
          .expect(HTTP_STATUS.CREATED);

        const updated = await getPackage(app, '', pkgName);
        expect(Object.keys(updated.body.versions)).toEqual(['1.0.1']);
        expect(updated.body.versions['1.0.1'].deprecated).toEqual(deprecated || undefined);
      }
    );

    test.each(['deprecated version', ''])(
      'should retain all versions when updating deprecation through the publish route (%s)',
      async (deprecated) => {
        const pkgName = 'deprecation-publish-route';
        const app = await initializeServer('publish.yaml');
        await publishVersion(app, pkgName, '1.0.0').expect(HTTP_STATUS.CREATED);
        await publishVersion(app, pkgName, '1.0.1').expect(HTTP_STATUS.CREATED);

        const manifest = await getPackage(app, '', pkgName);
        const body = manifest.body;
        body.versions['1.0.1'].deprecated = deprecated;

        await supertest(app)
          .put(`/${pkgName}`)
          .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
          .send(body)
          .expect(HTTP_STATUS.CREATED);

        const updated = await getPackage(app, '', pkgName);
        expect(Object.keys(updated.body.versions)).toEqual(['1.0.0', '1.0.1']);
        expect(updated.body.versions['1.0.0'].deprecated).toBeUndefined();
        expect(updated.body.versions['1.0.1'].deprecated).toEqual(deprecated || undefined);
      }
    );

    test.each([['foo', '@scope/foo']])('should unpublish entirely a package', async (pkgName) => {
      const app = await initializeServer('publish.yaml');
      await publishVersion(app, pkgName, '1.0.0');
      const response = await supertest(app)
        // FIXME: should be filtered by revision to avoid
        // conflicts
        .delete(`/${encodeURIComponent(pkgName)}/-rev/xxx`)
        .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
        .expect(HTTP_STATUS.CREATED);
      expect(response.body.ok).toEqual(API_MESSAGE.PKG_REMOVED);
      // package should be completely un published
      await supertest(app)
        .get(`/${pkgName}`)
        .set('Accept', HEADERS.JSON)
        .expect(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON_CHARSET)
        .expect(HTTP_STATUS.NOT_FOUND);
    });

    test.each([['foo', '@scope/foo']])(
      'should fails unpublish entirely a package',
      async (pkgName) => {
        const app = await initializeServer('publish.yaml');
        const response = await supertest(app)
          .delete(`/${encodeURIComponent(pkgName)}/-rev/1cf3-fe3`)
          .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
          .expect(HTTP_STATUS.NOT_FOUND);
        expect(response.body.error).toEqual(API_ERROR.NO_PACKAGE);
      }
    );

    test.each([['foo', '@scope/foo']])(
      'should fails remove a tarball of a package does not exist',
      async (pkgName) => {
        const app = await initializeServer('publish.yaml');
        const response = await supertest(app)
          .delete(`/${pkgName}/-/${basename(pkgName)}-1.0.3.tgz/-rev/revision`)
          .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
          .expect(HTTP_STATUS.NOT_FOUND);
        expect(response.body.error).toEqual(API_ERROR.NO_PACKAGE);
      }
    );

    test.each([['foo', '@scope/foo']])(
      'should fails on try remove a tarball does not exist',
      async (pkgName) => {
        const app = await initializeServer('publish.yaml');
        await publishVersion(app, pkgName, '1.0.0');
        const response = await supertest(app)
          .delete(`/${pkgName}/-/${basename(pkgName)}-1.0.3.tgz/-rev/revision`)
          .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
          .expect(HTTP_STATUS.NOT_FOUND);
        expect(response.body.error).toEqual(API_ERROR.NO_SUCH_FILE);
      }
    );

    test.each([['foo', '@scope/foo']])(
      'should remove a tarball that does exist',
      async (pkgName) => {
        const app = await initializeServer('publish.yaml');
        await publishVersion(app, pkgName, '1.0.0');
        const response = await supertest(app)
          .delete(`/${pkgName}/-/${basename(pkgName)}-1.0.0.tgz/-rev/revision`)
          .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
          .expect(HTTP_STATUS.CREATED);
        expect(response.body.ok).toEqual(API_MESSAGE.TARBALL_REMOVED);
      }
    );
  });

  describe('notifications', () => {
    const notifyDomain = 'http://slack-service';
    const notifyPath = '/foo?auth_token=mySecretToken';

    // notifications are fired in a non-blocking way (the publish/unpublish
    // response does not wait for them), so the assertion cannot rely on the
    // request having completed by the time the HTTP response resolves. Poll the
    // nock scope until the interceptor has been consumed (or time out).
    const waitForScopeDone = async (scope: nock.Scope, timeout = 3000): Promise<void> => {
      const start = Date.now();
      while (!scope.isDone() && Date.now() - start < timeout) {
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
    };

    beforeEach(() => {
      nock.cleanAll();
    });

    test.each([['notify-pkg', '@scope/notify-pkg']])(
      'should trigger notification when publishing a package',
      async (pkgName) => {
        const notifyScope = nock(notifyDomain)
          .post(notifyPath, (body) => {
            expect(body).toEqual({
              color: 'green',
              message: `New package published: * ${pkgName}*`,
              publishedPackage: `${pkgName}@1.0.0`,
              publishType: 'publish',
              message_format: 'text',
              notify: true,
            });
            return true;
          })
          .reply(200);

        const app = await initializeServer('publish-notify.yaml');
        await publishVersion(app, pkgName, '1.0.0').expect(HTTP_STATUS.CREATED);
        await waitForScopeDone(notifyScope);
        expect(notifyScope.isDone()).toBe(true);
      }
    );

    test.each([['notify-unpublish-pkg', '@scope/notify-unpublish-pkg']])(
      'should trigger notification when unpublishing a package entirely',
      async (pkgName) => {
        const app = await initializeServer('publish-notify.yaml');
        await publishVersion(app, pkgName, '1.0.0').expect(HTTP_STATUS.CREATED);
        nock.cleanAll();

        const notifyScope = nock(notifyDomain)
          .post(notifyPath, (body) => {
            expect(body).toEqual({
              color: 'green',
              message: `New package published: * ${pkgName}*`,
              publishedPackage: pkgName,
              publishType: 'unpublish',
              message_format: 'text',
              notify: true,
            });
            return true;
          })
          .reply(200);

        await supertest(app)
          .delete(`/${encodeURIComponent(pkgName)}/-rev/xxx`)
          .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
          .expect(HTTP_STATUS.CREATED);

        await waitForScopeDone(notifyScope);
        expect(notifyScope.isDone()).toBe(true);
      }
    );

    test.each([['notify-tarball-pkg', '@scope/notify-tarball-pkg']])(
      'should trigger notification when removing a tarball',
      async (pkgName) => {
        const app = await initializeServer('publish-notify.yaml');
        await publishVersion(app, pkgName, '1.0.0').expect(HTTP_STATUS.CREATED);
        nock.cleanAll();

        const notifyScope = nock(notifyDomain)
          .post(notifyPath, (body) => {
            expect(body).toEqual({
              color: 'green',
              message: `New package published: * ${pkgName}*`,
              publishedPackage: `${pkgName}@1.0.0`,
              publishType: 'unpublish',
              message_format: 'text',
              notify: true,
            });
            return true;
          })
          .reply(200);

        await supertest(app)
          .delete(`/${pkgName}/-/${basename(pkgName)}-1.0.0.tgz/-rev/revision`)
          .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
          .expect(HTTP_STATUS.CREATED);

        await waitForScopeDone(notifyScope);
        expect(notifyScope.isDone()).toBe(true);
      }
    );
  });
});
