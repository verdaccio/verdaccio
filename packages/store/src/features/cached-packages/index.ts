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

/** Keeps the web listing consistent with local writes while sharing concurrent reads of the same manifest. */
export class CachedPackages {
  private readonly names: CachedNameIndex;
  private readonly packageSummaries = new PackageSummaryCache(
    PACKAGE_SUMMARIES_MAX,
    PACKAGE_SUMMARIES_TTL_MS
  );
  private readonly pendingIndexWrites = new Map<string, symbol>();
  private readonly pendingSummaries = new Map<string, Promise<PackageSummary | null>>();

  /** Uses the plugin for name discovery and the storage instance for local reads and manifest filters. */
  public constructor(
    private readonly plugin: Pick<PluginStorage, 'get' | 'search'>,
    private readonly source: Pick<
      Storage,
      'getPackageLocalMetadata' | 'applyFilters' | 'filters' | 'logger'
    >
  ) {
    this.names = new CachedNameIndex(plugin);
  }

  /** Returns the sorted cached names before access checks. Callers must authorize each name before requesting its summary. */
  public getNames(): Promise<readonly string[]> {
    return this.names.get();
  }

  /** Returns summaries in request order, skipping unreadable manifests and packages without a visible latest version. */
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

  /** Applies the registry filters before choosing the version shown in the list. */
  private async getListedVersion(manifest: Manifest) {
    const [filtered, errors] = await this.source.applyFilters(manifest);
    return { version: listedVersion(filtered), filtersFailed: errors.length > 0 };
  }

  /** Shares one pending read per name and releases it on settlement so a later request can retry. */
  private loadPackageSummary(name: string): Promise<PackageSummary | null> {
    let pending = this.pendingSummaries.get(name);
    if (!pending) {
      pending = this.readPackageSummary(name).finally(() => this.pendingSummaries.delete(name));
      this.pendingSummaries.set(name, pending);
    }
    return pending;
  }

  /** Reads a local manifest on a cache miss. A concurrent write takes precedence and a removal yields null. */
  private async readPackageSummary(name: string): Promise<PackageSummary | null> {
    const generation = this.packageSummaries.generation(name);
    // a packument can be tens of megabytes; let queued requests run between two parses
    await yieldToEventLoop();
    try {
      const { version, filtersFailed } = await this.getListedVersion(
        await this.source.getPackageLocalMetadata(name)
      );
      if (!version) {
        return this.packageSummaries.get(name) ?? null;
      }
      const summary = toPackageSummary(version);
      if (filtersFailed && generation === this.packageSummaries.generation(name)) {
        // the filters run again on the next request instead of keeping a partly filtered version
        return summary;
      }
      if (filtersFailed || !this.packageSummaries.set(name, summary, generation)) {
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
      // a write may have stored a newer summary while this read was failing
      return this.packageSummaries.get(name) ?? null;
    }
  }

  /**
   * Refreshes the listing after a successful save. Never rejects, and reads the manifest before its
   * first wait, so the writer can go on without waiting for filters or the plugin.
   */
  public async remember(name: string, manifest: Manifest): Promise<void> {
    // A removal or a newer write supersedes this one while filters or the plugin are running.
    const write = Symbol();
    this.pendingIndexWrites.set(name, write);
    /** Guards asynchronous work against a newer write or removal of this package. */
    const isCurrent = () => this.pendingIndexWrites.get(name) === write;
    try {
      // the writer still holds the manifest: filters may change it in place, and so may the writer
      const { version, filtersFailed } = this.source.filters?.length
        ? await this.getListedVersion(structuredClone(manifest))
        : { version: listedVersion(manifest), filtersFailed: false };
      if (!isCurrent()) {
        return;
      }
      if (version && !filtersFailed) {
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

  /** Drops the summary and removes the name from current and pending scans after a local publish or removal. */
  public forget(name: string): void {
    this.pendingIndexWrites.delete(name);
    this.packageSummaries.delete(name);
    this.names.update(name, false);
  }
}
