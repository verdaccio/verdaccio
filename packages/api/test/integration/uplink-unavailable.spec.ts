import nock from 'nock';
import supertest from 'supertest';
import { beforeEach, describe, expect, test } from 'vitest';

import { API_ERROR, HTTP_STATUS } from '@verdaccio/core';

import { initializeServer } from './_helper';

const uplink = 'https://registry.npmjs.org';

describe('package missing locally while the uplink cannot be checked', () => {
  beforeEach(() => {
    nock.cleanAll();
  });

  describe('packument', () => {
    test('answers 503 when the uplink answers a server error', async () => {
      nock(uplink).get('/down-500').times(3).reply(HTTP_STATUS.INTERNAL_ERROR);
      const app = await initializeServer('publish-proxy.yaml');

      const response = await supertest(app)
        .get('/down-500')
        .expect(HTTP_STATUS.SERVICE_UNAVAILABLE);
      expect(response.body.error).toEqual(API_ERROR.UPLINK_OFFLINE);
    });

    test('answers 503 when the uplink cannot be reached', async () => {
      nock(uplink)
        .get('/down-network')
        .times(3)
        .replyWithError({ message: 'connect ECONNREFUSED', code: 'ECONNREFUSED' });
      const app = await initializeServer('publish-proxy.yaml');

      const response = await supertest(app)
        .get('/down-network')
        .expect(HTTP_STATUS.SERVICE_UNAVAILABLE);
      expect(response.body.error).toEqual(API_ERROR.UPLINK_OFFLINE);
    });

    test('keeps answering 404 when the uplink says the package does not exist', async () => {
      nock(uplink).get('/missing-upstream').reply(HTTP_STATUS.NOT_FOUND);
      const app = await initializeServer('publish-proxy.yaml');

      const response = await supertest(app).get('/missing-upstream').expect(HTTP_STATUS.NOT_FOUND);
      expect(response.body.error).toEqual(API_ERROR.NO_PACKAGE);
    });
  });

  describe('tarball', () => {
    test('answers 503 when the uplink answers a server error', async () => {
      nock(uplink).get('/tarball-down').times(3).reply(HTTP_STATUS.INTERNAL_ERROR);
      const app = await initializeServer('publish-proxy.yaml');

      await supertest(app)
        .get('/tarball-down/-/tarball-down-1.0.0.tgz')
        .expect(HTTP_STATUS.SERVICE_UNAVAILABLE);
    });

    test('keeps answering 404 when the uplink says the package does not exist', async () => {
      nock(uplink).get('/tarball-missing').reply(HTTP_STATUS.NOT_FOUND);
      const app = await initializeServer('publish-proxy.yaml');

      await supertest(app)
        .get('/tarball-missing/-/tarball-missing-1.0.0.tgz')
        .expect(HTTP_STATUS.NOT_FOUND);
    });
  });
});
