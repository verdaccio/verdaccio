import nock from 'nock';
import path from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { Config, parseConfigFile } from '@verdaccio/config';
import { API_ERROR, HTTP_STATUS, errorUtils } from '@verdaccio/core';
import type { Logger } from '@verdaccio/types';

import { ProxyStorage } from '../src';

const getConf = (name) => path.join(import.meta.dirname, '/conf', name);

const mockDebug = vi.fn();
const mockInfo = vi.fn();
const mockHttp = vi.fn();
const mockError = vi.fn();
const mockWarn = vi.fn();

const logger = {
  debug: mockDebug,
  info: mockInfo,
  http: mockHttp,
  error: mockError,
  warn: mockWarn,
} as unknown as Logger;

const domain = 'https://registry.npmjs.org';

describe('proxy', () => {
  beforeEach(() => {
    nock.cleanAll();
  });

  const defaultRequestOptions = {
    url: domain,
  };
  const proxyPath = getConf('proxy1.yaml');
  const conf = new Config(parseConfigFile(proxyPath));
  conf.server_id = 'foo-phseudo-bytes';

  describe('getRemoteMetadata', () => {
    beforeEach(() => {
      nock.cleanAll();
      nock.abortPendingRequests();
      vi.clearAllMocks();
    });
    describe('basic requests', () => {
      test('success call to remote', async () => {
        nock(domain, {
          reqheaders: {
            accept: 'application/json;',
            'accept-encoding': 'gzip',
            'x-forwarded-for': '127.0.0.1',
            via: '1.1 foo-phseudo-bytes (Verdaccio)',
          },
        })
          .get('/jquery')
          .reply(200, { body: 'test' });
        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        const [manifest] = await prox1.getRemoteMetadata('jquery', {
          remoteAddress: '127.0.0.1',
        });
        expect(manifest).toEqual({ body: 'test' });
      });
    });

    describe('etag header', () => {
      test('proxy call with etag', async () => {
        nock(domain, {
          reqheaders: {
            accept: 'application/json;',
            'accept-encoding': 'gzip',
            'x-forwarded-for': '127.0.0.1',
            via: '1.1 foo-phseudo-bytes (Verdaccio)',
          },
        })
          .get('/jquery')
          .reply(
            200,
            { body: 'test' },
            {
              etag: () => `_ref_4444`,
            }
          );
        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        const [manifest, etag] = await prox1.getRemoteMetadata('jquery', {
          remoteAddress: '127.0.0.1',
        });
        expect(etag).toEqual('_ref_4444');
        expect(manifest).toEqual({ body: 'test' });
      });

      test('proxy call with etag as option', async () => {
        nock(domain, {
          reqheaders: {
            accept: 'application/json;',
            'accept-encoding': 'gzip',
            'x-forwarded-for': '127.0.0.1',
            via: '1.1 foo-phseudo-bytes (Verdaccio)',
            // match only if etag is set as option
            'if-none-match': 'foo',
          },
        })
          .get('/jquery')
          .reply(
            200,
            { body: 'test' },
            {
              etag: () => `_ref_4444`,
            }
          );
        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        const [manifest, etag] = await prox1.getRemoteMetadata('jquery', {
          etag: 'foo',
          remoteAddress: '127.0.0.1',
        });
        expect(etag).toEqual('_ref_4444');
        expect(manifest).toEqual({ body: 'test' });
      });
    });

    describe('log activity', () => {
      test('proxy call with etag', async () => {
        nock(domain)
          .get('/jquery')
          .reply(200, { body: { name: 'foo', version: '1.0.0' } }, {});
        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        await prox1.getRemoteMetadata('jquery', {
          remoteAddress: '127.0.0.1',
        });
        expect(mockHttp).toHaveBeenCalledTimes(2);
        expect(mockHttp).toHaveBeenCalledWith(
          {
            request: { method: 'GET', url: `${domain}/jquery` },
            status: 200,
          },
          "@{!status}, req: '@{request.method} @{request.url}' (streaming)"
        );
        expect(mockHttp).toHaveBeenLastCalledWith(
          {
            request: { method: 'GET', url: `${domain}/jquery` },
            status: 200,
            bytes: {
              in: 0,
              out: 41,
            },
          },
          "@{!status}, req: '@{request.method} @{request.url}'"
        );
      });
    });

    describe('error handling', () => {
      test('proxy call with 304', async () => {
        nock(domain).get('/jquery').reply(304);
        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        await expect(prox1.getRemoteMetadata('jquery', { etag: 'rev_3333' })).rejects.toThrow(
          'no data'
        );
      });

      test('reply with error', async () => {
        nock(domain).get('/jquery').replyWithError('something awful happened');
        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
          })
        ).rejects.toThrow(/something awful happened/);
      });

      test('reply with 409 error', async () => {
        nock(domain).get('/jquery').reply(409);
        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        await expect(prox1.getRemoteMetadata('jquery', { retry: { limit: 0 } })).rejects.toThrow(
          /bad status code: 409/
        );
      });

      test('reply with bad body json format', async () => {
        nock(domain).get('/jquery').reply(200, 'some-text');
        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
          })
        ).rejects.toThrow();
      });

      test('400 error proxy call', async () => {
        nock(domain).get('/jquery').reply(409);
        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
          })
        ).rejects.toThrow(/bad status code: 409/);
      });

      test('proxy  not found', async () => {
        nock(domain).get('/jquery').reply(404);
        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
          })
        ).rejects.toThrow(errorUtils.getNotFound(API_ERROR.NOT_PACKAGE_UPLINK));
        expect(mockHttp).toHaveBeenCalledTimes(1);
        expect(mockHttp).toHaveBeenLastCalledWith(
          {
            request: { method: 'GET', url: `${domain}/jquery` },
            status: 404,
          },
          "@{!status}, req: '@{request.method} @{request.url}' (streaming)"
        );
      });
    });

    describe('retry', () => {
      test('retry twice on 500 and return 200 logging offline activity', async () => {
        nock(domain)
          .get('/jquery')
          .twice()
          .reply(500, 'some-text')
          .get('/jquery')
          .once()
          .reply(200, { body: { name: 'foo', version: '1.0.0' } });

        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        const [manifest] = await prox1.getRemoteMetadata('jquery', {
          retry: { limit: 2 },
        });
        expect(manifest).toEqual({ body: { name: 'foo', version: '1.0.0' } });
        expect(mockInfo).toHaveBeenCalledTimes(2);
        expect(mockInfo).toHaveBeenLastCalledWith(
          {
            error: `Request failed with status code 500 (Internal Server Error): GET ${domain}/jquery`,
            request: { method: 'GET', url: `${domain}/jquery` },
            retryCount: 2,
          },
          "retry @{retryCount} req: '@{request.method} @{request.url}'"
        );
      });

      test('retry count is exceded and uplink goes offline with logging activity', async () => {
        nock(domain).get('/jquery').times(10).reply(500);

        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
            retry: { limit: 2 },
          })
        ).rejects.toThrow();
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
            retry: { limit: 2 },
          })
        ).rejects.toThrow(errorUtils.getInternalError(errorUtils.API_ERROR.UPLINK_OFFLINE));
        expect(mockWarn).toHaveBeenCalledTimes(1);
        expect(mockWarn).toHaveBeenLastCalledWith(
          {
            host: 'registry.npmjs.org',
          },
          'host @{host} is now offline'
        );
      });

      test('fails calls and recover with 200 with log online activity', async () => {
        // This unit test is designed to verify if the uplink goes to offline
        // and recover after the fail_timeout has expired.
        nock(domain)
          .get('/jquery')
          .thrice()
          .reply(500, 'some-text')
          .get('/jquery')
          .once()
          .reply(200, { body: { name: 'foo', version: '1.0.0' } });

        const prox1 = new ProxyStorage(
          'uplink',
          { ...defaultRequestOptions, fail_timeout: '1s', max_fails: 1 },
          conf,
          logger
        );
        // force retry
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
            retry: { limit: 2 },
          })
        ).rejects.toThrow();
        // display offline error on exausted retry
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
            retry: { limit: 2 },
          })
        ).rejects.toThrow(errorUtils.getInternalError(errorUtils.API_ERROR.UPLINK_OFFLINE));
        expect(mockWarn).toHaveBeenCalledTimes(2);
        expect(mockWarn).toHaveBeenLastCalledWith(
          {
            host: 'registry.npmjs.org',
          },
          'host @{host} is now offline'
        );
        expect(mockWarn).toHaveBeenLastCalledWith(
          {
            host: 'registry.npmjs.org',
          },
          'host @{host} is now offline'
        );
        // this is based on max_fails, if change that also change here acordingly
        await setTimeout(3000);
        const [manifest] = await prox1.getRemoteMetadata('jquery', {
          retry: { limit: 2 },
        });
        expect(manifest).toEqual({ body: { name: 'foo', version: '1.0.0' } });
        expect(mockWarn).toHaveBeenLastCalledWith(
          {
            host: 'registry.npmjs.org',
          },
          'host @{host} is now online'
        );
      }, 10000);

      test('recovers after a 304 and fetches uncached package metadata', async () => {
        const proxy = new ProxyStorage(
          'uplink',
          { ...defaultRequestOptions, fail_timeout: '1m', max_fails: 1 },
          conf,
          logger
        );
        const etag = '"cached-package"';
        nock(domain).get('/cached-package').twice().reply(HTTP_STATUS.INTERNAL_ERROR);
        nock(domain)
          .get('/cached-package')
          .matchHeader('if-none-match', etag)
          .reply(HTTP_STATUS.NOT_MODIFIED);
        nock(domain).get('/uncached-package').reply(HTTP_STATUS.OK, { name: 'uncached-package' });

        vi.useFakeTimers({ toFake: ['Date'] });
        try {
          await expect(
            proxy.getRemoteMetadata('cached-package', {
              etag,
              retry: {
                limit: 1,
                calculateDelay: ({ computedValue }) => Math.min(computedValue, 1),
              },
            })
          ).rejects.toMatchObject({ remoteStatus: HTTP_STATUS.INTERNAL_ERROR });
          await expect(proxy.getRemoteMetadata('uncached-package', {})).rejects.toThrow(
            API_ERROR.UPLINK_OFFLINE
          );

          vi.setSystemTime(Date.now() + 60_000);

          await expect(proxy.getRemoteMetadata('cached-package', { etag })).rejects.toMatchObject({
            code: HTTP_STATUS.NOT_MODIFIED,
          });
          const [manifest] = await proxy.getRemoteMetadata('uncached-package', {});
          expect(manifest.name).toBe('uncached-package');
        } finally {
          vi.useRealTimers();
        }
      });
      // drives the breaker open, waits fail_timeout and sends one probe answered with `status`
      const probeAfterOutage = async (status: number) => {
        const proxy = new ProxyStorage(
          'uplink',
          { ...defaultRequestOptions, fail_timeout: '1m', max_fails: 1 },
          conf,
          logger
        );
        const fastRetry = {
          limit: 1,
          calculateDelay: ({ computedValue }) => Math.min(computedValue, 1),
        };
        nock(domain).get('/first-package').twice().reply(HTTP_STATUS.INTERNAL_ERROR);
        nock(domain).get('/probe-package').times(2).reply(status, { error: 'probe' });
        nock(domain).get('/uncached-package').reply(HTTP_STATUS.OK, { name: 'uncached-package' });

        vi.useFakeTimers({ toFake: ['Date'] });
        try {
          await expect(
            proxy.getRemoteMetadata('first-package', { retry: fastRetry })
          ).rejects.toMatchObject({ remoteStatus: HTTP_STATUS.INTERNAL_ERROR });
          vi.setSystemTime(Date.now() + 60_000);
          await expect(
            proxy.getRemoteMetadata('probe-package', { retry: fastRetry })
          ).rejects.toThrow();
          return await proxy.getRemoteMetadata('uncached-package', {});
        } finally {
          vi.useRealTimers();
        }
      };

      test.each([HTTP_STATUS.NOT_FOUND, HTTP_STATUS.UNAUTHORIZED, HTTP_STATUS.FORBIDDEN])(
        'recovers when the probe after an outage is answered with %s',
        async (status) => {
          const [manifest] = await probeAfterOutage(status);
          expect(manifest.name).toBe('uncached-package');
          expect(logger.warn).toHaveBeenCalledWith(
            { host: 'registry.npmjs.org' },
            'host @{host} is now online'
          );
        }
      );

      test.each([HTTP_STATUS.INTERNAL_ERROR, 429])(
        'stays offline when the probe after an outage is answered with %s',
        async (status) => {
          await expect(probeAfterOutage(status)).rejects.toThrow(API_ERROR.UPLINK_OFFLINE);
        }
      );
    });

    describe('timeout', () => {
      test('fail for timeout (2 seconds)', async () => {
        nock(domain)
          .get('/jquery')
          .times(10)
          .delayConnection(6000)
          .reply(200, { body: { name: 'foo', version: '1.0.0' } });

        const confTimeout = { ...defaultRequestOptions };
        // @ts-expect-error
        confTimeout.timeout = '2s';
        const prox1 = new ProxyStorage('uplink', confTimeout, conf, logger);
        await expect(
          prox1.getRemoteMetadata('jquery', {
            retry: { limit: 0 },
          })
        ).rejects.toThrow(errorUtils.getServiceUnavailable(API_ERROR.SERVER_TIME_OUT));
      }, 10000);

      test('fail for one failure and timeout (2 seconds)', async () => {
        nock(domain)
          .get('/jquery')
          .times(1)
          .reply(500)
          .get('/jquery')
          .delayConnection(4000)
          .reply(200, { body: { name: 'foo', version: '1.0.0' } });

        const confTimeout = { ...defaultRequestOptions };
        // @ts-expect-error
        confTimeout.timeout = '2s';
        const prox1 = new ProxyStorage('uplink', confTimeout, conf, logger);
        await expect(
          prox1.getRemoteMetadata('jquery', {
            retry: { limit: 1 },
          })
        ).rejects.toThrow(errorUtils.getServiceUnavailable(API_ERROR.SERVER_TIME_OUT));
      }, 10000);

      test('retry count is exceded and uplink goes offline with logging activity', async () => {
        nock(domain).get('/jquery').times(10).reply(500);

        const prox1 = new ProxyStorage('uplink', defaultRequestOptions, conf, logger);
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
            retry: { limit: 2 },
          })
        ).rejects.toThrow();
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
            retry: { limit: 2 },
          })
        ).rejects.toThrow(errorUtils.getInternalError(errorUtils.API_ERROR.UPLINK_OFFLINE));
        expect(mockWarn).toHaveBeenCalledTimes(1);
        expect(mockWarn).toHaveBeenLastCalledWith(
          {
            host: 'registry.npmjs.org',
          },
          'host @{host} is now offline'
        );
      });

      test('fails calls and recover with 200 with log online activity', async () => {
        // This unit test is designed to verify if the uplink goes to offline
        // and recover after the fail_timeout has expired.
        nock(domain)
          .get('/jquery')
          .thrice()
          .reply(500, 'some-text')
          .get('/jquery')
          .once()
          .reply(200, { body: { name: 'foo', version: '1.0.0' } });

        const prox1 = new ProxyStorage(
          'uplink',
          { ...defaultRequestOptions, fail_timeout: '1s', max_fails: 1 },
          conf,
          logger
        );
        // force retry
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
            retry: { limit: 2 },
          })
        ).rejects.toThrow();
        // display offline error on exausted retry
        await expect(
          prox1.getRemoteMetadata('jquery', {
            remoteAddress: '127.0.0.1',
            retry: { limit: 2 },
          })
        ).rejects.toThrow(errorUtils.getInternalError(errorUtils.API_ERROR.UPLINK_OFFLINE));
        expect(mockWarn).toHaveBeenCalledTimes(2);
        expect(mockWarn).toHaveBeenLastCalledWith(
          {
            host: 'registry.npmjs.org',
          },
          'host @{host} is now offline'
        );
        expect(mockWarn).toHaveBeenLastCalledWith(
          {
            host: 'registry.npmjs.org',
          },
          'host @{host} is now offline'
        );
        // this is based on max_fails, if change that also change here acordingly
        await setTimeout(3000);
        const [manifest] = await prox1.getRemoteMetadata('jquery', {
          retry: { limit: 2 },
        });
        expect(manifest).toEqual({ body: { name: 'foo', version: '1.0.0' } });
        expect(mockWarn).toHaveBeenLastCalledWith(
          {
            host: 'registry.npmjs.org',
          },
          'host @{host} is now online'
        );
      }, 10000);
    });
  });
});
