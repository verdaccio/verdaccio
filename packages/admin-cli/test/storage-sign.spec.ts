import { Cli } from 'clipanion';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';

import { generatePackageMetadata } from '@verdaccio/test-helper';

import { loadStorageContext } from '../src/commands/storage/context';
import { StorageSignCommand } from '../src/commands/storage/sign';

let directory: string;
let configPath: string;
const key = path.resolve(import.meta.dirname, '../../store/test/fixtures/signing/private.pem');

beforeEach(async () => {
  directory = await mkdtemp(path.join(os.tmpdir(), 'admin-sign-'));
  configPath = path.join(directory, 'config.yaml');
});

afterEach(async () => {
  await rm(directory, { recursive: true, force: true });
});

async function configure(signing: boolean, publish = '$all') {
  await writeFile(
    configPath,
    JSON.stringify({
      storage: path.join(directory, 'storage'),
      auth: { htpasswd: { file: path.join(directory, 'htpasswd') } },
      uplinks: {},
      packages: { '**': { access: '$all', publish } },
      flags: { signatures: signing },
      security: { signing: { key } },
      log: { type: 'stdout', format: 'json', level: 'fatal' },
    })
  );
}

async function fixture() {
  await configure(false);
  const { storage } = await loadStorageContext(configPath);
  const data = generatePackageMetadata('local-history', '1.0.0');
  const bytes = Buffer.from(Object.values(data._attachments)[0].data!, 'base64');
  data.versions['1.0.0'].dist.shasum = createHash('sha1').update(bytes).digest('hex');
  delete data.versions['1.0.0'].dist.integrity;
  await storage.updateManifest(data, {
    name: data.name,
    signal: new AbortController().signal,
    uplinksLook: false,
    requestOptions: { host: 'localhost', protocol: 'http', headers: {} },
  });
  await configure(true);
  return path.join(directory, 'storage/local-history/package.json');
}

async function run(...args: string[]) {
  const cli = new Cli();
  cli.register(StorageSignCommand);
  let out = '';
  let err = '';
  const stdout = new PassThrough();
  const stderr = new PassThrough();
  stdout.on('data', (chunk) => {
    out += chunk;
  });
  stderr.on('data', (chunk) => {
    err += chunk;
  });
  const code = await cli.run(['storage', 'sign', '--config', configPath, ...args], {
    ...Cli.defaultContext,
    stdin: new PassThrough(),
    stdout,
    stderr,
  });
  return { code, out, err };
}

describe('storage sign command', () => {
  test('previews, signs historical versions and reports an idempotent second run', async () => {
    const file = await fixture();
    const before = await readFile(file, 'utf8');
    const preview = await run('--dry-run');
    expect(preview.code).toBe(0);
    expect(preview.out).toContain('would sign local-history@1.0.0');
    expect(await readFile(file, 'utf8')).toBe(before);
    const result = await run('--yes');
    expect(result.code).toBe(0);
    expect(result.out).toContain('signed local-history@1.0.0');
    const after = await readFile(file, 'utf8');
    expect(JSON.parse(after).versions['1.0.0'].dist.signatures).toHaveLength(1);
    expect((await run('--yes')).out).toContain('0 signed, 1 skipped, 0 failed');
    expect(await readFile(file, 'utf8')).toBe(after);
  });

  test('requires confirmation and enforces publish permission', async () => {
    const file = await fixture();
    const before = await readFile(file, 'utf8');
    expect((await run()).code).toBe(1);
    await configure(true, '$authenticated');
    const denied = await run('--yes');
    expect(denied.code).toBe(1);
    expect(denied.err).toContain('no publish permission');
    expect(await readFile(file, 'utf8')).toBe(before);
    const { auth } = await loadStorageContext(configPath);
    await new Promise<void>((resolve, reject) =>
      auth.add_user('operator', 'testPassword', (error) => (error ? reject(error) : resolve()))
    );
    expect((await run('--yes', '--user', 'operator', '--password', 'testPassword')).code).toBe(0);
    expect(JSON.parse(await readFile(file, 'utf8')).versions['1.0.0'].dist.signatures).toHaveLength(
      1
    );
  });

  test('returns a failure for damaged tarballs without signing them', async () => {
    const file = await fixture();
    const before = await readFile(file, 'utf8');
    await writeFile(
      path.join(directory, 'storage/local-history/local-history-1.0.0.tgz'),
      'corrupted'
    );
    const result = await run('--yes');
    expect(result.code).toBe(1);
    expect(result.err).toContain('failed local-history@1.0.0');
    expect(await readFile(file, 'utf8')).toBe(before);
  });

  test('fails without signing when the operator cannot be authenticated', async () => {
    const file = await fixture();
    const before = await readFile(file, 'utf8');
    const result = await run('--yes', '--user', 'nobody', '--password', 'wrong');
    expect(result.code).toBe(1);
    expect(result.err).not.toBe('');
    expect(result.out).not.toContain('signed');
    expect(await readFile(file, 'utf8')).toBe(before);
  });

  test('reports a package whose metadata cannot be read', async () => {
    const file = await fixture();
    await writeFile(file, '{ not json');
    const result = await run('--yes');
    expect(result.code).toBe(1);
    expect(result.err).toContain('failed local-history:');
    expect(result.out).toContain('0 signed, 0 skipped, 1 failed');
  });

  test('fails clearly when signing is disabled', async () => {
    await configure(false);
    const result = await run('--yes');
    expect(result.code).toBe(1);
    expect(result.err).toContain('requires flags.signatures and security.signing.key');
  });
});
