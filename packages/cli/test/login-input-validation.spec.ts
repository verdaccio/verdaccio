import { fork } from 'node:child_process';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import supertest from 'supertest';
import { expect, test } from 'vitest';

import { API_ERROR, HTTP_STATUS } from '@verdaccio/core';

test.each([false, true])(
  'survives malformed logins with registration disabled: %s',
  async (registrationDisabled) => {
    const folder = await mkdtemp(path.join(os.tmpdir(), 'verdaccio-login-'));
    const configPath = path.join(folder, 'config.yaml');
    const hash = createHash('sha1').update('secret').digest('base64');
    await writeFile(path.join(folder, 'htpasswd'), `user:{SHA}${hash}\n`);
    await writeFile(
      configPath,
      JSON.stringify({
        storage: path.join(folder, 'storage'),
        auth: { htpasswd: { file: './htpasswd', ...(registrationDisabled && { max_users: -1 }) } },
        uplinks: {},
        packages: { '**': { access: '$all', publish: '$authenticated' } },
        flags: { webLogin: true },
        log: { type: 'stdout', format: 'json', level: 'error' },
      })
    );
    const reservation = net.createServer();
    reservation.listen(0, '127.0.0.1');
    await once(reservation, 'listening');
    const { port } = reservation.address() as net.AddressInfo;
    await new Promise<void>((resolve) => reservation.close(() => resolve()));
    const child = fork(
      path.resolve(import.meta.dirname, '../../verdaccio/bin/verdaccio'),
      ['--config', configPath, '--listen', `127.0.0.1:${port}`],
      { execArgv: [], silent: true }
    );
    const exited = once(child, 'close');
    let output = '';
    child.stdout?.on('data', (data) => (output += data));
    child.stderr?.on('data', (data) => (output += data));
    try {
      await new Promise<void>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('server startup timed out')), 15_000);
        child.on('message', (message: { verdaccio_started?: boolean }) => {
          if (message.verdaccio_started) {
            clearTimeout(timer);
            resolve();
          }
        });
        child.once('exit', (code) => {
          clearTimeout(timer);
          reject(new Error(`server exited with code ${code}`));
        });
      });
      const api = supertest(`http://127.0.0.1:${port}`);
      await api.get('/-/ping').expect(HTTP_STATUS.OK);
      await api
        .post('/-/verdaccio/sec/login')
        .send({ username: 'user', password: 'secret' })
        .expect(HTTP_STATUS.OK);

      const session = await api.post('/-/v1/login').send({}).expect(HTTP_STATUS.OK);
      const sessionId = session.body.doneUrl.split('/-/v1/done/')[1];

      for (const endpoint of ['/-/verdaccio/sec/login', `/-/v1/login_cli/${sessionId}`]) {
        const response = await api
          .post(endpoint)
          .send({ username: { toString: 1 }, password: 'x' })
          .timeout(5000);
        expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
        expect(response.body.error).toBe(API_ERROR.USERNAME_PASSWORD_REQUIRED);
        await api.get('/-/ping').expect(HTTP_STATUS.OK);
        expect(child.exitCode).toBeNull();
      }
      await api
        .post('/-/verdaccio/sec/login')
        .send({ username: 'user', password: 'secret' })
        .expect(HTTP_STATUS.OK);
    } catch (error) {
      throw new Error(`${error}\n${output}`, { cause: error });
    } finally {
      if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM');
      await exited;
      await rm(folder, { recursive: true, force: true });
    }
  },
  20_000
);
