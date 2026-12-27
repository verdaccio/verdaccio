import buildDebug from 'debug';
import type { BinaryToTextEncoding, CharacterEncoding } from 'node:crypto';
import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from 'node:crypto';

import { TOKEN_VALID_LENGTH } from '@verdaccio/config';

const debug = buildDebug('verdaccio:auth:token:legacy');

export const defaultAlgorithm = process.env.VERDACCIO_LEGACY_ALGORITHM || 'aes-256-ctr';
const inputEncoding: CharacterEncoding = 'utf8';
const outputEncoding: BinaryToTextEncoding = 'hex';
// Must be 256 bits (32 characters)
// https://stackoverflow.com/questions/50963160/invalid-key-length-in-crypto-createcipheriv#50963356
const VERDACCIO_LEGACY_ENCRYPTION_KEY = process.env.VERDACCIO_LEGACY_ENCRYPTION_KEY;

const SEALED_TOKEN_PREFIX = 'v2.';
const SEALED_ALGORITHM = 'aes-256-gcm';
const SEALED_IV_LENGTH = 12;
const SEALED_TAG_LENGTH = 16;

// Each token format uses its own key.
function deriveSealingKey(secretKey: string): Buffer {
  return Buffer.from(hkdfSync('sha256', secretKey, '', 'verdaccio:api-token:v2', 32));
}

/** Whether the token uses the current format. */
export function isSealedToken(token: string): boolean {
  return token.startsWith(SEALED_TOKEN_PREFIX);
}

/** Encrypt a value into a sealed token, `v2.<base64url(iv | tag | ciphertext)>`. */
export function aesEncrypt(value: string, key: string): string | void {
  debug('aesEncrypt init');
  const secretKey = VERDACCIO_LEGACY_ENCRYPTION_KEY || key;

  const isKeyValid = secretKey?.length === TOKEN_VALID_LENGTH;
  debug('is valid secret %o', isKeyValid);
  if (isKeyValid === false) {
    throw new Error('Invalid secret key length');
  }
  if (!value) {
    return;
  }

  const iv = randomBytes(SEALED_IV_LENGTH);
  const cipher = createCipheriv(SEALED_ALGORITHM, deriveSealingKey(secretKey), iv, {
    authTagLength: SEALED_TAG_LENGTH,
  });
  const encrypted = Buffer.concat([cipher.update(value, inputEncoding), cipher.final()]);
  debug('legacy token generated successfully');
  return (
    SEALED_TOKEN_PREFIX + Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64url')
  );
}

function openSealedToken(token: string, secretKey: string): string {
  const data = Buffer.from(token.slice(SEALED_TOKEN_PREFIX.length), 'base64url');
  const tagEnd = SEALED_IV_LENGTH + SEALED_TAG_LENGTH;
  const decipher = createDecipheriv(
    SEALED_ALGORITHM,
    deriveSealingKey(secretKey),
    data.subarray(0, SEALED_IV_LENGTH),
    { authTagLength: SEALED_TAG_LENGTH }
  );
  decipher.setAuthTag(data.subarray(SEALED_IV_LENGTH, tagEnd));
  return Buffer.concat([decipher.update(data.subarray(tagEnd)), decipher.final()]).toString(
    inputEncoding
  );
}

/** Decrypt a token in the current or the previous format, `undefined` when it is not valid. */
export function aesDecrypt(value: string, key: string): string | void {
  try {
    debug('aesDecrypt init');
    const secretKey = VERDACCIO_LEGACY_ENCRYPTION_KEY || key;
    if (isSealedToken(value)) {
      return openSealedToken(value, secretKey);
    }
    const buff = Buffer.from(value, 'base64');
    const textParts = buff.toString().split(':');

    // extract the IV from the first half of the value
    // @ts-ignore
    const IV = Buffer.from(textParts.shift(), outputEncoding);
    // extract the encrypted text without the IV
    const encryptedText = Buffer.from(textParts.join(':'), outputEncoding);
    // decipher the string
    const decipher = createDecipheriv(defaultAlgorithm, secretKey, IV);
    // FIXME: fix type here should allow Buffer
    let decrypted = decipher.update(encryptedText as any, outputEncoding, inputEncoding);
    decrypted += decipher.final(inputEncoding);
    debug('legacy token payload decrypted successfully');
    return decrypted.toString();
  } catch {
    return;
  }
}
