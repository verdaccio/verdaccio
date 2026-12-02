import { once } from 'node:events';
import { request as httpRequest } from 'node:http';
import path from 'node:path';
import request from 'supertest';
import { beforeAll, describe, expect, test, vi } from 'vitest';

import { HTTP_STATUS } from '@verdaccio/core';
import { logger, setup } from '@verdaccio/logger';

import { log } from '../src';
import { getApp } from './helper';

beforeAll(async () => {
  await setup({
    type: 'file',
    path: path.join(import.meta.dirname, './verdaccio.log'),
    level: 'trace',
    format: 'json',
  });
});

test('should log request', async () => {
  const app = getApp([]);
  // @ts-ignore
  app.use(log(logger));
  // @ts-ignore
  app.get('/:package', (req, res) => {
    res.status(HTTP_STATUS.OK).json({});
  });

  // TODO: pending output
  return request(app).get('/react').expect(HTTP_STATUS.OK);
});

describe('hideStaticLogs option', () => {
  test('should log static requests when hideStaticLogs is false', async () => {
    const infoSpy = vi.fn();
    const mockLogger = {
      child: () => ({ info: infoSpy, http: vi.fn() }),
    };

    const app = getApp([]);
    // @ts-ignore
    app.use(log(mockLogger, { hideStaticLogs: false }));
    app.get('/-/static/main.js', (_req, res) => {
      res.status(HTTP_STATUS.OK).send('ok');
    });

    await request(app).get('/-/static/main.js').expect(HTTP_STATUS.OK);
    expect(infoSpy).toHaveBeenCalled();
  });

  test('should not log static requests when hideStaticLogs is true', async () => {
    const infoSpy = vi.fn();
    const mockLogger = {
      child: () => ({ info: infoSpy, http: vi.fn() }),
    };

    const app = getApp([]);
    // @ts-ignore
    app.use(log(mockLogger, { hideStaticLogs: true }));
    app.get('/-/static/main.js', (_req, res) => {
      res.status(HTTP_STATUS.OK).send('ok');
    });

    await request(app).get('/-/static/main.js').expect(HTTP_STATUS.OK);
    expect(infoSpy).not.toHaveBeenCalled();
  });

  test('should hide static logs by default', async () => {
    const infoSpy = vi.fn();
    const mockLogger = {
      child: () => ({ info: infoSpy, http: vi.fn() }),
    };

    const app = getApp([]);
    // @ts-ignore
    app.use(log(mockLogger));
    app.get('/-/static/main.js', (_req, res) => {
      res.status(HTTP_STATUS.OK).send('ok');
    });

    await request(app).get('/-/static/main.js').expect(HTTP_STATUS.OK);
    expect(infoSpy).not.toHaveBeenCalled();
  });

  test('should still log non-static requests when hideStaticLogs is true', async () => {
    const infoSpy = vi.fn();
    const mockLogger = {
      child: () => ({ info: infoSpy, http: vi.fn() }),
    };

    const app = getApp([]);
    // @ts-ignore
    app.use(log(mockLogger, { hideStaticLogs: true }));
    app.get('/react', (_req, res) => {
      res.status(HTTP_STATUS.OK).send('ok');
    });

    await request(app).get('/react').expect(HTTP_STATUS.OK);
    expect(infoSpy).toHaveBeenCalled();
  });
});

describe('hidePingLogs option', () => {
  test('should log ping requests when hidePingLogs is false', async () => {
    const infoSpy = vi.fn();
    const mockLogger = {
      child: () => ({ info: infoSpy, http: vi.fn() }),
    };

    const app = getApp([]);
    // @ts-ignore
    app.use(log(mockLogger, { hidePingLogs: false }));
    app.get('/-/ping', (_req, res) => {
      res.status(HTTP_STATUS.OK).send('ok');
    });

    await request(app).get('/-/ping').expect(HTTP_STATUS.OK);
    expect(infoSpy).toHaveBeenCalled();
  });

  test('should not log successful ping requests when hidePingLogs is true', async () => {
    const infoSpy = vi.fn();
    const httpSpy = vi.fn();
    const mockLogger = {
      child: () => ({ info: infoSpy, http: httpSpy }),
    };

    const app = getApp([]);
    // @ts-ignore
    app.use(log(mockLogger, { hidePingLogs: true }));
    app.get('/-/ping', (_req, res) => {
      res.status(HTTP_STATUS.OK).send('ok');
    });

    await request(app).get('/-/ping').expect(HTTP_STATUS.OK);
    expect(infoSpy).not.toHaveBeenCalled();
    expect(httpSpy).not.toHaveBeenCalled();
  });

  test('should hide ping logs by default', async () => {
    const infoSpy = vi.fn();
    const httpSpy = vi.fn();
    const mockLogger = {
      child: () => ({ info: infoSpy, http: httpSpy }),
    };

    const app = getApp([]);
    // @ts-ignore
    app.use(log(mockLogger));
    app.get('/-/ping', (_req, res) => {
      res.status(HTTP_STATUS.OK).send('ok');
    });

    await request(app).get('/-/ping').expect(HTTP_STATUS.OK);
    expect(infoSpy).not.toHaveBeenCalled();
    expect(httpSpy).not.toHaveBeenCalled();
  });

  test('should still log failed ping requests when hidePingLogs is true', async () => {
    const httpSpy = vi.fn();
    const mockLogger = {
      child: () => ({ info: vi.fn(), http: httpSpy }),
    };

    const app = getApp([]);
    // @ts-ignore
    app.use(log(mockLogger, { hidePingLogs: true }));
    app.get('/-/ping', (_req, res) => {
      res.status(HTTP_STATUS.INTERNAL_ERROR).send('fail');
    });

    await request(app).get('/-/ping').expect(HTTP_STATUS.INTERNAL_ERROR);
    expect(httpSpy).toHaveBeenCalled();
  });

  test('should hide ping logs independently of hideStaticLogs', async () => {
    const infoSpy = vi.fn();
    const mockLogger = {
      child: () => ({ info: infoSpy, http: vi.fn() }),
    };

    const app = getApp([]);
    // @ts-ignore
    app.use(log(mockLogger, { hideStaticLogs: false, hidePingLogs: true }));
    app.get('/-/ping', (_req, res) => {
      res.status(HTTP_STATUS.OK).send('ok');
    });

    await request(app).get('/-/ping').expect(HTTP_STATUS.OK);
    expect(infoSpy).not.toHaveBeenCalled();
  });
});

test('should log request aborted by user', async () => {
  const app = getApp([]);
  const mockChildLogger = {
    info: vi.fn(),
    warn: vi.fn(),
    http: vi.fn(),
  };

  const mockLogger = {
    child: vi.fn(() => mockChildLogger),
  };

  // @ts-ignore
  app.use(log(mockLogger));

  const received = Promise.withResolvers<void>();
  const disconnected = Promise.withResolvers<void>();
  app.get('/slow/:package', (req) => {
    req.socket.once('close', disconnected.resolve);
    received.resolve();
  });

  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  const port = typeof address === 'string' ? parseInt(address) : address?.port;

  if (!port) {
    throw new Error('Failed to get server port');
  }

  const req = httpRequest({
    hostname: '127.0.0.1',
    port,
    path: '/slow/react',
    method: 'GET',
  });
  const requestError = once(req, 'error');
  req.end();

  try {
    // Cancel only after the middleware has received the request.
    await Promise.race([
      received.promise,
      requestError.then(([error]) => {
        throw error;
      }),
    ]);
    req.destroy();
    const [error] = await requestError;
    expect(error.code).toBe('ECONNRESET');
    await disconnected.promise;

    expect(mockChildLogger.info).toHaveBeenCalledWith(
      expect.objectContaining({
        request: expect.objectContaining({
          method: 'GET',
          url: '/slow/react',
        }),
        status: HTTP_STATUS.CLIENT_CLOSED_REQUEST,
      }),
      expect.stringContaining('request aborted by client')
    );
  } finally {
    req.destroy();
    server.closeAllConnections();
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  }
});
