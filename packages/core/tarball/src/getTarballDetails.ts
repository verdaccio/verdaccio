import { Readable } from 'node:stream';

import {
  type ExtractTarballMetadataOptions,
  extractTarballMetadata,
} from './extractTarballMetadata';

export type TarballDetails = {
  fileCount: number;
  unpackedSize: number; // in bytes
};

/** Count the files and unpacked bytes of a tarball; rejects with TarballLimitError above the limit. */
export async function getTarballDetails(
  buffer: Buffer,
  { maxUnpackedSize }: Pick<ExtractTarballMetadataOptions, 'maxUnpackedSize'> = {}
): Promise<TarballDetails> {
  const { fileCount, unpackedSize } = await extractTarballMetadata(Readable.from(buffer), {
    readme: false,
    maxUnpackedSize,
  });
  return { fileCount, unpackedSize };
}
