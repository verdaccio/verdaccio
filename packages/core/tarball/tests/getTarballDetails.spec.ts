import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'vitest';

import { TarballLimitError } from '../src/extractTarballMetadata.ts';
import { getTarballDetails } from '../src/getTarballDetails.ts';

const getFilePath = (filename: string): string => {
  return path.resolve(import.meta.dirname, `assets/${filename}`);
};

const getFileBuffer = async (filename: string): Promise<Buffer> => {
  return fs.promises.readFile(getFilePath(filename));
};

describe('getTarballDetails', () => {
  test('should return stats of tarball (gzipped)', async () => {
    const buffer = await getFileBuffer('tarball.tgz');
    const details = await getTarballDetails(buffer);
    expect(details.fileCount).toBe(2);
    expect(details.unpackedSize).toBe(1280);
  });

  test('should return stats of tarball (uncompressed)', async () => {
    const buffer = await getFileBuffer('tarball.tar');
    const details = await getTarballDetails(buffer);
    expect(details.fileCount).toBe(2);
    expect(details.unpackedSize).toBe(1280);
  });

  test('should reject a tarball above maxUnpackedSize', async () => {
    const buffer = await getFileBuffer('tarball.tgz');
    await expect(getTarballDetails(buffer, { maxUnpackedSize: 1024 })).rejects.toBeInstanceOf(
      TarballLimitError
    );
  });

  test('should throw an error if the buffer is corrupt', async () => {
    const corruptBuffer = Buffer.from('this is not a tarball');
    await expect(getTarballDetails(corruptBuffer)).rejects.toThrow();
  });
});
