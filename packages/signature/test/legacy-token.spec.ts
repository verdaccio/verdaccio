import { createCipheriv, randomBytes } from 'node:crypto';
import { describe, expect, test } from 'vitest';

import { aesDecrypt, aesEncrypt, isSealedToken } from '../src';

const secret = 'f5bb945cc57fea2f25961e1bd6fb3c89';
const payload = 'juan:password';

function createPreviousFormatToken(value: string): string {
  const iv = randomBytes(16);
  const cipher = createCipheriv('aes-256-ctr', secret, iv);
  const encrypted = cipher.update(value, 'utf8', 'hex') + cipher.final('hex');
  return Buffer.from(`${iv.toString('hex')}:${encrypted}`).toString('base64');
}

describe('test crypto utils', () => {
  test('decrypt payload flow', () => {
    const token = aesEncrypt(payload, secret) as string;

    expect(isSealedToken(token)).toBe(true);
    expect(aesDecrypt(token, secret)).toEqual(payload);
  });

  test('decrypts non ascii payloads', () => {
    const value = 'juan:pässwörd€';

    expect(aesDecrypt(aesEncrypt(value, secret) as string, secret)).toEqual(value);
  });

  test('creates a different token each time', () => {
    expect(aesEncrypt(payload, secret)).not.toEqual(aesEncrypt(payload, secret));
  });

  test('crypt fails if secret is incorrect', () => {
    expect(() => aesEncrypt('juan', `${secret}_TO_LONG`)).toThrow('Invalid secret key length');
  });

  test('does not decrypt a token created with another secret', () => {
    const token = aesEncrypt(payload, secret) as string;

    expect(aesDecrypt(token, secret.replace('f', 'a'))).toBeUndefined();
  });

  test('does not decrypt an invalid token', () => {
    const [version, body] = (aesEncrypt(payload, secret) as string).split('.');
    const data = Buffer.from(body, 'base64url');

    for (let index = 0; index < data.length; index++) {
      const copy = Buffer.from(data);
      copy[index] ^= 1;
      expect(aesDecrypt(`${version}.${copy.toString('base64url')}`, secret)).toBeUndefined();
    }
  });

  test('does not decrypt an incomplete token', () => {
    const token = aesEncrypt(payload, secret) as string;

    expect(aesDecrypt(token.slice(0, -4), secret)).toBeUndefined();
    expect(aesDecrypt('v2.', secret)).toBeUndefined();
  });

  test('decrypts tokens in the previous format', () => {
    const token = createPreviousFormatToken(payload);

    expect(isSealedToken(token)).toBe(false);
    expect(aesDecrypt(token, secret)).toEqual(payload);
  });
});
