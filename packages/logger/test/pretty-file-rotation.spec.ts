import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';

// Windows has no SIGUSR2.
describe.skipIf(process.platform === 'win32')('pretty file destination and SIGUSR2', () => {
  let directory: string;

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'logger-pretty-rotation-'));
  });

  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  // A child process shows whether the signal terminates the registry.
  function rotate() {
    const live = join(directory, 'live');
    const outputPath = join(live, 'output.log');
    const buildPath = join(import.meta.dirname, '..', 'build');
    const script = `
      const fs = require('node:fs');
      const { setTimeout: sleep } = require('node:timers/promises');
      const pino = require('pino');
      const { prepareSetup } = require(${JSON.stringify(buildPath)});
      async function main() {
        const live = ${JSON.stringify(live)};
        const outputPath = ${JSON.stringify(outputPath)};
        fs.mkdirSync(live);
        const logger = await prepareSetup(
          { type: 'file', path: outputPath, format: 'pretty', colors: false },
          pino
        );
        logger.info('before rotation');
        // The worker opens the file on its own schedule; rename only once the line is there.
        for (let attempt = 0; attempt < 100; attempt++) {
          if (fs.existsSync(outputPath) && fs.readFileSync(outputPath, 'utf8').includes('before rotation')) break;
          await sleep(50);
        }
        fs.renameSync(outputPath, outputPath + '.1');
        process.kill(process.pid, 'SIGUSR2');
        await sleep(300);
        logger.info('after rotation');
        await sleep(300);
      }
      main().then(() => process.exit(0));
    `;
    const result = spawnSync(process.execPath, ['-e', script], {
      encoding: 'utf8',
      env: { ...process.env, NODE_ENV: 'development' },
    });
    return { result, outputPath };
  }

  test('SIGUSR2 is ignored and the registry keeps logging to the open file', () => {
    const { result, outputPath } = rotate();

    expect(result.signal).toBeNull();
    expect(result.status).toBe(0);
    expect(existsSync(outputPath)).toBe(false);
    expect(readFileSync(`${outputPath}.1`, 'utf8')).toBe(
      'info --- before rotation\n' +
        'warn --- SIGUSR2 ignored, log rotation requires the json format\n' +
        'info --- after rotation\n'
    );
  });
});
