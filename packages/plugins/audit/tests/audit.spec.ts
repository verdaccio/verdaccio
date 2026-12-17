import express from 'express';
import nock from 'nock';
import { join } from 'node:path';
import supertest from 'supertest';
import { beforeEach, describe, expect, test } from 'vitest';

import { Config, parseConfigFile } from '@verdaccio/config';
import { HTTP_STATUS } from '@verdaccio/core';
import { logger, setup } from '@verdaccio/logger';

import type { ConfigAudit } from '../src/index';
import ProxyAudit from '../src/index';

setup({});

const auditConfig: ConfigAudit = {
  enabled: true,
} as ConfigAudit;

describe('Audit plugin', () => {
  beforeEach(() => {
    nock.cleanAll();
    nock.abortPendingRequests();
  });

  test('should test audit', () => {
    const audit = new ProxyAudit(auditConfig, {
      logger,
      config: new Config(parseConfigFile(join(__dirname, 'config.yaml'))),
    });
    expect(audit).toBeDefined();
  });

  test('should test audit with configuration', () => {
    const config = { strict_ssl: false } as ConfigAudit;
    const audit = new ProxyAudit(auditConfig, { logger, config: config });
    expect(audit).toBeDefined();
    // expect(audit.strict_ssl).toBeFalsy();
  });

  test('should handle /-/npm/v1/security/audits/quick', async () => {
    nock('https://registry.npmjs.org')
      .post('/-/npm/v1/security/audits/quick')
      .reply(200, { foo: 'someData' });
    const config = { strict_ssl: false } as ConfigAudit;
    const audit = new ProxyAudit(auditConfig, { logger, config: config });
    const app = express();
    audit.register_middlewares(app, {
      // @ts-ignore
      config: {
        https_proxy: '',
        http_proxy: '',
      },
    });
    await supertest(app).post('/-/npm/v1/security/audits/quick').expect(HTTP_STATUS.OK);
  });

  test('should handle /-/npm/v1/security/audits/bulk', async () => {
    nock('https://registry.npmjs.org')
      .post('/-/npm/v1/security/advisories/bulk')
      .reply(200, { foo: 'someData' });
    const config = { strict_ssl: false } as ConfigAudit;
    const audit = new ProxyAudit(auditConfig, { logger, config: config });
    const app = express();
    audit.register_middlewares(app, {
      // @ts-ignore
      config: {
        https_proxy: '',
        http_proxy: '',
      },
    });
    await supertest(app).post('/-/npm/v1/security/advisories/bulk').expect(HTTP_STATUS.OK);
  });

  test('should handle /-/npm/v1/security/audits', async () => {
    nock('https://registry.npmjs.org')
      .post('/-/npm/v1/security/audits')
      .reply(200, { foo: 'someData' });
    const config = { strict_ssl: false } as ConfigAudit;
    const audit = new ProxyAudit(auditConfig, { logger, config: config });
    const app = express();
    audit.register_middlewares(app, {
      // @ts-ignore
      config: {
        https_proxy: '',
        http_proxy: '',
      },
    });
    await supertest(app).post('/-/npm/v1/security/audits').expect(HTTP_STATUS.OK);
  });

  test('should handle proxy', async () => {
    nock('https://registry.npmjs.org')
      .post('/-/npm/v1/security/audits/quick')
      .reply(200, { foo: 'someData' });
    const config = { strict_ssl: false } as ConfigAudit;
    const audit = new ProxyAudit(auditConfig, { logger, config: config });
    const app = express();
    audit.register_middlewares(app, {
      // @ts-ignore
      config: {
        https_proxy: 'https://fake.verdaccio.org',
        http_proxy: '',
      },
    });
    await supertest(app).post('/-/npm/v1/security/audits/quick').expect(HTTP_STATUS.OK);
  });

  test('should not forward client credentials to registry.npmjs.org', async () => {
    let seen: Record<string, string | string[] | undefined> = {};
    nock('https://registry.npmjs.org')
      .post('/-/npm/v1/security/audits/quick', { lodash: ['4.17.21'] })
      .reply(function () {
        seen = this.req.headers as Record<string, string | string[] | undefined>;
        return [200, { foo: 'someData' }];
      });
    const config = { strict_ssl: false } as ConfigAudit;
    const audit = new ProxyAudit(auditConfig, { logger, config: config });
    const app = express();
    audit.register_middlewares(app, {
      // @ts-ignore
      config: {
        https_proxy: '',
        http_proxy: '',
      },
    });
    await supertest(app)
      .post('/-/npm/v1/security/audits/quick')
      .send({ lodash: ['4.17.21'] })
      .set('content-type', 'application/json')
      .set('authorization', 'Bearer verdaccio-token')
      .set('cookie', 'session=secret')
      .set('proxy-authorization', 'Basic dXNlcjpwYXNz')
      .set('npm-otp', '123456')
      .set('npm-token', 'secret-token')
      .set('npm-command', 'audit')
      .set('user-agent', 'npm/10.9.0 node/v22.0.0')
      .expect(HTTP_STATUS.OK);

    const header = (name: string) => [seen[name]].flat()[0];
    expect(header('npm-command')).toBe('audit');
    expect(header('user-agent')).toBe('npm/10.9.0 node/v22.0.0');
    expect(header('content-type')).toBe('application/json');
    expect(header('host')).toBe('registry.npmjs.org');
    expect(seen['authorization']).toBeUndefined();
    expect(seen['cookie']).toBeUndefined();
    expect(seen['proxy-authorization']).toBeUndefined();
    expect(seen['npm-otp']).toBeUndefined();
    expect(seen['npm-token']).toBeUndefined();
  });
});
