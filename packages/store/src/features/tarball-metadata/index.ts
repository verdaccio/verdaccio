import buildDebug from 'debug';
import type { Readable } from 'node:stream';

import { DEFAULT_TARBALL_METADATA_MAX_SIZE_MB } from '@verdaccio/config';
import { tarballUtils } from '@verdaccio/core';
import type { TarballMetadata } from '@verdaccio/tarball';
import type { Config, Logger, Manifest, Version } from '@verdaccio/types';

import { TarballMetadataService } from './service';

const debug = buildDebug('verdaccio:storage:tarball-metadata');

/** What the feature needs from the storage. */
export type TarballMetadataSource = {
  /** Reads a tarball, from an uplink when it is not stored here. */
  getTarball(name: string, filename: string, signal: AbortSignal): Promise<Readable>;
  /** Reads a tarball already stored here. */
  getLocalTarball(name: string, filename: string, signal: AbortSignal): Promise<Readable>;
  getManifest(name: string): Promise<Manifest>;
  updateManifest(name: string, update: (manifest: Manifest) => Promise<Manifest>): Promise<unknown>;
};

/** Experimental (`flags.tarballMetadata`): READMEs and size stats read from the tarballs. */
export class PackageTarballMetadata {
  private readonly service: TarballMetadataService;

  public constructor(
    config: Config,
    logger: Logger,
    private readonly source: TarballMetadataSource
  ) {
    this.service = new TarballMetadataService({
      maxSizeMB: config.tarball_metadata?.max_size_mb ?? DEFAULT_TARBALL_METADATA_MAX_SIZE_MB,
      logger,
      onMetadata: (name, filename, metadata) => this.saveStats(name, filename, metadata),
    });
  }

  /** The README inside a version's tarball, or undefined when it has none or exceeds the size limit. */
  public async getReadme(name: string, version: Version): Promise<string | undefined> {
    if (typeof version?.dist?.tarball !== 'string') {
      return undefined;
    }
    const filename = tarballUtils.extractTarballFromUrl(version.dist.tarball);
    return this.service.getReadme(name, filename, (signal) =>
      this.source.getTarball(name, filename, signal)
    );
  }

  /** Reads a tarball that was just stored, in the background. */
  public schedule(name: string, filename: string): void {
    // re-read the stored tarball so the upload buffer is not held until an extraction slot frees
    this.service.schedule(name, filename, (signal) =>
      this.source.getLocalTarball(name, filename, signal)
    );
  }

  /** Fills the size stats missing in the version that owns the tarball. */
  private async saveStats(
    name: string,
    filename: string,
    { fileCount, unpackedSize }: TarballMetadata
  ): Promise<void> {
    const findVersion = (manifest: Manifest): Version | undefined =>
      Object.values(manifest.versions ?? {}).find(
        (version) =>
          typeof version?.dist?.tarball === 'string' &&
          tarballUtils.extractTarballFromUrl(version.dist.tarball) === filename
      );
    const hasStats = (version: Version): boolean =>
      version.dist.fileCount != null && version.dist.unpackedSize != null;

    const cached = findVersion(await this.source.getManifest(name));
    if (!cached || hasStats(cached)) {
      return;
    }
    await this.source.updateManifest(name, async (manifest: Manifest): Promise<Manifest> => {
      const version = findVersion(manifest);
      if (version && !hasStats(version)) {
        version.dist.fileCount ??= fileCount;
        version.dist.unpackedSize ??= unpackedSize;
        debug('tarball stats saved for %o %o', name, filename);
      }
      return manifest;
    });
  }
}
