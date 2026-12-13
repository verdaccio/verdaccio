import buildDebug from 'debug';
import { setImmediate as yieldToEventLoop } from 'node:timers/promises';

import { HTTP_STATUS } from '@verdaccio/core';
import type { Manifest } from '@verdaccio/types';

import type { PluginStorage } from '../../local-storage';
import type { Storage } from '../../storage';
import { listedVersion } from '../../lib/listed-version';
import { CachedNameIndex } from './name-index';
import { type PackageSummary, PackageSummaryCache, toPackageSummary } from './package-summaries';

export type { PackageSummary } from './package-summaries';
export { indexAfter } from './name-index';

const debug = buildDebug('verdaccio:storage:cached-packages');
const PACKAGE_SUMMARIES_MAX = 50_000;
const PACKAGE_SUMMARIES_TTL_MS = 60 * 60_000;

export class CachedPackages {
  private readonly names: CachedNameIndex;
  private readonly packageSummaries = new PackageSummaryCache(
    PACKAGE_SUMMARIES_MAX,
    PACKAGE_SUMMARIES_TTL_MS
  );
  private readonly pendingIndexWrites = new Map<string, symbol>();
  private readonly pendingSummaries = new Map<string, Promise<PackageSummary | null>>();

  public constructor(
    private readonly plugin: Pick<PluginStorage, 'get' | 'search'>,
    private readonly source: Pick<Storage, 'getPackageLocalMetadata' | 'applyFilters' | 'logger'>
  ) {
    this.names = new CachedNameIndex(plugin);
  }

  public getNames(): Promise<readonly string[]> {
    return this.names.get();
  }

  /**
   * Summary of each cached package, in the given order; unreadable ones are skipped.
   * A packument is parsed only when its summary is missing or older than the time to live.
   */
  public async getSummaries(names: readonly string[]): Promise<PackageSummary[]> {
    const summaries: PackageSummary[] = [];
    for (const name of names) {
      const summary = this.packageSummaries.get(name) ?? (await this.loadPackageSummary(name));
      if (summary) {
        summaries.push(summary);
      }
    }
    return summaries;
  }

  private async getListedVersion(manifest: Manifest) {
    const [filtered] = await this.source.applyFilters(manifest);
    return listedVersion(filtered);
  }

  private loadPackageSummary(name: string): Promise<PackageSummary | null> {
    let pending = this.pendingSummaries.get(name);
    if (!pending) {
      pending = this.readPackageSummary(name).finally(() => this.pendingSummaries.delete(name));
      this.pendingSummaries.set(name, pending);
    }
    return pending;
  }

  private async readPackageSummary(name: string): Promise<PackageSummary | null> {
    const generation = this.packageSummaries.generation(name);
    // a packument can be tens of megabytes; let queued requests run between two parses
    await yieldToEventLoop();
    try {
      const version = await this.getListedVersion(await this.source.getPackageLocalMetadata(name));
      if (!version) {
        return null;
      }
      const summary = toPackageSummary(version);
      if (!this.packageSummaries.set(name, summary, generation)) {
        debug('cached package %o was written while being listed', name);
        return this.packageSummaries.get(name) ?? null;
      }
      return summary;
    } catch (err: any) {
      if (err?.status === HTTP_STATUS.NOT_FOUND) {
        debug('cached package %o has no manifest to list', name);
      } else {
        this.source.logger.warn(
          { name, err: err?.message },
          'cached package @{name} could not be listed: @{err}'
        );
      }
      return null;
    }
  }

  /** Keeps the list current from the manifest just written, so no request has to parse it again. */
  public async remember(name: string, manifest: Manifest): Promise<void> {
    // A removal or a newer write supersedes this one while filters or the plugin are running.
    const write = Symbol();
    this.pendingIndexWrites.set(name, write);
    const isCurrent = () => this.pendingIndexWrites.get(name) === write;
    try {
      const version = await this.getListedVersion(manifest);
      if (!isCurrent()) {
        return;
      }
      if (version) {
        this.packageSummaries.set(name, toPackageSummary(version));
      } else {
        this.packageSummaries.delete(name);
      }
      if (this.names.active) {
        const privatePackages = await this.plugin.get();
        if (isCurrent()) {
          this.names.update(name, !privatePackages.includes(name));
        }
      }
    } catch (err: any) {
      if (isCurrent()) {
        this.packageSummaries.delete(name);
      }
      this.source.logger.warn(
        { name, err: err?.message },
        'listing written package @{name} failed: @{err}'
      );
    } finally {
      if (isCurrent()) {
        this.pendingIndexWrites.delete(name);
      }
    }
  }

  /** A package published here or removed is no longer a cached one. */
  public forget(name: string): void {
    this.pendingIndexWrites.delete(name);
    this.packageSummaries.delete(name);
    this.names.update(name, false);
  }
}
