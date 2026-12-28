import { createCipheriv, createDecipheriv, createHmac, randomBytes } from 'node:crypto';

import { errorUtils } from '@verdaccio/core';

const ALGORITHM = 'aes-256-gcm';
const IV_BYTES = 12;
const TAG_BYTES = 16;
// package names are at most 214 characters, so one block holds any of them
const NAME_BLOCK_BYTES = 256;

/** Pads a name with zero bytes to a whole number of blocks, so a token does not reveal its length. */
function pad(name: string): Buffer {
  const data = Buffer.from(name, 'utf8');
  const blocks = Math.max(1, Math.ceil(data.length / NAME_BLOCK_BYTES));
  return Buffer.concat([data], blocks * NAME_BLOCK_BYTES);
}

/** Encodes the last name scanned so any instance sharing the registry secret can resume the page. */
export function cachedCursor(secret: string) {
  const key = createHmac('sha256', secret).update('verdaccio/cached-packages/cursor/v1').digest();

  /** Encrypts the name to resume after. The caller may not have access to it. */
  function encode(name: string): string {
    const iv = randomBytes(IV_BYTES);
    const cipher = createCipheriv(ALGORITHM, key, iv, { authTagLength: TAG_BYTES });
    const data = Buffer.concat([cipher.update(pad(name)), cipher.final()]);
    return Buffer.concat([iv, cipher.getAuthTag(), data]).toString('base64url');
  }

  /**
   * Returns the name to resume after. Throws HTTP 400 for anything `encode` did not issue: with
   * positions chosen by the client, the pages would give away names it cannot access.
   */
  function decode(cursor: string): string {
    try {
      const data = Buffer.from(cursor, 'base64url');
      const iv = data.subarray(0, IV_BYTES);
      const decipher = createDecipheriv(ALGORITHM, key, iv, { authTagLength: TAG_BYTES });
      decipher.setAuthTag(data.subarray(IV_BYTES, IV_BYTES + TAG_BYTES));
      const name = decipher.update(data.subarray(IV_BYTES + TAG_BYTES));
      return Buffer.concat([name, decipher.final()]).toString('utf8').replace(/\0+$/, '');
    } catch {
      throw errorUtils.getBadRequest('Invalid cached package cursor');
    }
  }

  return { encode, decode };
}
