import { createCipheriv, createDecipheriv, createHmac, randomBytes } from 'node:crypto';

import { errorUtils } from '@verdaccio/core';

const IV_BYTES = 12;
const TAG_BYTES = 16;

// Hidden boundaries must survive index changes without revealing the package name.
export function cachedCursor(secret: string) {
  const key = createHmac('sha256', secret).update('verdaccio/cached-packages/cursor/v1').digest();

  function hide(name: string): string {
    const iv = randomBytes(IV_BYTES);
    const cipher = createCipheriv('aes-256-gcm', key, iv);
    const data = Buffer.concat([cipher.update(name, 'utf8'), cipher.final()]);
    return ':' + Buffer.concat([iv, cipher.getAuthTag(), data]).toString('base64url');
  }

  function decode(cursor: string): string {
    // Visible package names are already valid cursors and cannot start with a colon.
    if (!cursor.startsWith(':')) {
      return cursor;
    }
    try {
      const data = Buffer.from(cursor.slice(1), 'base64url');
      const iv = data.subarray(0, IV_BYTES);
      const decipher = createDecipheriv('aes-256-gcm', key, iv);
      decipher.setAuthTag(data.subarray(IV_BYTES, IV_BYTES + TAG_BYTES));
      const name = decipher.update(data.subarray(IV_BYTES + TAG_BYTES));
      return Buffer.concat([name, decipher.final()]).toString('utf8');
    } catch {
      throw errorUtils.getBadRequest('Invalid cached package cursor');
    }
  }

  return { hide, decode };
}
