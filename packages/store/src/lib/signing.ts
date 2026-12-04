import type { KeyObject } from 'node:crypto';
import { createHash, createPrivateKey, createPublicKey, sign, createVerify } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { promisify } from 'node:util';

import { errorUtils } from '@verdaccio/core';
import type { RegistryKey } from '@verdaccio/proxy';
import type { Dist, Signatures, SigningKeyConf } from '@verdaccio/types';

const signAsync = promisify(sign);

export interface RegistrySigner {
  registryKey: RegistryKey;
  sign(name: string, version: string, integrity: string): Promise<Signatures>;
  verify(name: string, version: string, integrity: string, signature: Signatures): boolean;
}

function sshFingerprint(publicKey: KeyObject): string {
  const field = (value: Buffer): Buffer => {
    const length = Buffer.alloc(4);
    length.writeUInt32BE(value.length);
    return Buffer.concat([length, value]);
  };
  const { x, y } = publicKey.export({ format: 'jwk' });
  const point = Buffer.concat([
    Buffer.from([4]),
    Buffer.from(x!, 'base64url'),
    Buffer.from(y!, 'base64url'),
  ]);
  const blob = Buffer.concat([
    field(Buffer.from('ecdsa-sha2-nistp256')),
    field(Buffer.from('nistp256')),
    field(point),
  ]);
  return `SHA256:${createHash('sha256').update(blob).digest('base64').replace(/=+$/, '')}`;
}

function registryKeyOf(publicKey: KeyObject, option: string, expires?: string): RegistryKey {
  if (
    publicKey.asymmetricKeyType !== 'ec' ||
    publicKey.asymmetricKeyDetails?.namedCurve !== 'prime256v1'
  ) {
    throw new Error(`${option}.key must be an EC P-256 (prime256v1) key`);
  }
  if (
    expires !== undefined &&
    (typeof expires !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/.test(expires) ||
      !Number.isFinite(Date.parse(expires)) ||
      new Date(expires).toISOString().slice(0, 19) !== expires.slice(0, 19))
  ) {
    throw new Error(`${option}.expires must be an ISO 8601 UTC timestamp`);
  }
  return {
    expires: expires ?? null,
    keyid: sshFingerprint(publicKey),
    keytype: 'ecdsa-sha2-nistp256',
    scheme: 'ecdsa-sha2-nistp256',
    key: publicKey.export({ type: 'spki', format: 'der' }).toString('base64'),
  };
}

async function readKey(
  config: SigningKeyConf,
  configPath: string,
  option: string
): Promise<Buffer> {
  if (typeof config?.key !== 'string' || !config.key) {
    throw new Error(`${option}.key must be a path to a PEM key`);
  }
  const file = resolve(dirname(configPath), config.key);
  try {
    return await readFile(file);
  } catch (err: any) {
    throw new Error(`${option}.key cannot be read from ${file}: ${err.message}`, { cause: err });
  }
}

// names the option in the error: the raw OpenSSL message does not say which key failed
function parseKey(option: string, parse: () => KeyObject): KeyObject {
  try {
    return parse();
  } catch (err: any) {
    throw new Error(`${option}.key is not a valid PEM key: ${err.message}`, { cause: err });
  }
}

export async function loadRegistrySigner(
  config: SigningKeyConf,
  configPath: string,
  option = 'security.signing'
): Promise<RegistrySigner> {
  const pem = await readKey(config, configPath, option);
  const privateKey = parseKey(option, () => createPrivateKey(pem));
  const publicKey = createPublicKey(privateKey);
  const registryKey = registryKeyOf(publicKey, option, config.expires);
  const assertActive = () => {
    if (registryKey.expires && Date.now() >= Date.parse(registryKey.expires)) {
      throw errorUtils.getServiceUnavailable('registry signing key has expired');
    }
  };
  assertActive();
  return {
    registryKey,
    async sign(name, version, integrity) {
      assertActive();
      const signature = await signAsync(
        'SHA256',
        Buffer.from(`${name}@${version}:${integrity}`),
        privateKey
      );
      assertActive();
      return { keyid: registryKey.keyid, sig: signature.toString('base64') };
    },
    verify(name, version, integrity, signature) {
      return (
        signature?.keyid === registryKey.keyid &&
        typeof signature.sig === 'string' &&
        createVerify('SHA256')
          .update(`${name}@${version}:${integrity}`)
          .verify(publicKey, signature.sig, 'base64')
      );
    },
  };
}

/** Previous keys may be public PEMs; their private material is never needed for rotation. */
export async function loadRegistryPublicKey(
  config: SigningKeyConf,
  configPath: string,
  option = 'security.signing'
): Promise<RegistryKey> {
  const pem = await readKey(config, configPath, option);
  return registryKeyOf(
    parseKey(option, () => createPublicKey(pem)),
    option,
    config.expires
  );
}

/** True when `declared` is, or lists among several hashes, the sha512 `integrity`. */
export function matchesIntegrity(declared: unknown, integrity: string): boolean {
  return typeof declared === 'string' && declared.split(/\s+/).includes(integrity);
}

export async function hashTarball(content: Buffer | AsyncIterable<Uint8Array>) {
  const sha512 = createHash('sha512');
  const sha1 = createHash('sha1');
  if (Buffer.isBuffer(content)) {
    sha512.update(content);
    sha1.update(content);
  } else {
    for await (const chunk of content) {
      sha512.update(chunk);
      sha1.update(chunk);
    }
  }
  return { integrity: `sha512-${sha512.digest('base64')}`, shasum: sha1.digest('hex') };
}

export function checkTarballIntegrity(
  dist: Partial<Pick<Dist, 'integrity' | 'shasum'>>,
  hashes: { integrity: string; shasum: string }
) {
  if (dist.integrity !== undefined && !matchesIntegrity(dist.integrity, hashes.integrity)) {
    throw errorUtils.getBadRequest('tarball does not match dist.integrity');
  }
  if (dist.shasum !== undefined && dist.shasum !== hashes.shasum) {
    throw errorUtils.getBadRequest('tarball does not match dist.shasum');
  }
}
