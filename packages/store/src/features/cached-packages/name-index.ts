import type { PluginStorage } from '../../local-storage';

export const CACHED_NAMES_TTL_MS = 5 * 60_000;

/** Maintains a sorted snapshot of uplink package names and merges local changes made during a scan. */
export class CachedNameIndex {
  private snapshot: { names: readonly string[]; createdAt: number } | null = null;
  private pending: Promise<readonly string[]> | null = null;
  private readonly changesDuringScan = new Map<string, boolean>();

  /** Defers storage access until the first request for names. */
  public constructor(private readonly plugin: Pick<PluginStorage, 'get' | 'search'>) {}

  /** Indicates whether live writes should update an existing index or a scan in progress. */
  public get active(): boolean {
    return !!(this.snapshot || this.pending) && typeof this.plugin.search === 'function';
  }

  /** Reuses the snapshot for five minutes. Concurrent refreshes share one scan and a failed scan can be retried. */
  public async get(): Promise<readonly string[]> {
    const now = Date.now();
    if (this.snapshot && now - this.snapshot.createdAt < CACHED_NAMES_TTL_MS) {
      return this.snapshot.names;
    }
    this.pending ??= this.scan()
      .then((found) => {
        for (const [name, present] of this.changesDuringScan) {
          if (present) {
            found.add(name);
          } else {
            found.delete(name);
          }
        }
        const names = Array.from(found).sort();
        this.snapshot = { names, createdAt: Date.now() };
        return names;
      })
      .finally(() => {
        this.changesDuringScan.clear();
        this.pending = null;
      });
    return this.pending;
  }

  /** Records whether a name belongs in the index while keeping snapshots held by readers unchanged. */
  public update(name: string, present: boolean): void {
    if (this.pending) {
      this.changesDuringScan.set(name, present);
    }
    if (this.snapshot) {
      const update = present ? withName : withoutName;
      this.snapshot.names = update(this.snapshot.names, name);
    }
  }

  /** Excludes names marked private by either plugin lookup. Plugins without search yield an empty index. */
  private async scan(): Promise<Set<string>> {
    const { plugin } = this;
    if (typeof plugin.search !== 'function') {
      return new Set();
    }
    const privatePackages = new Set<string>(await plugin.get());
    const items = await plugin.search({ text: '', quality: 1, popularity: 1, maintenance: 1 });
    const names = items
      .filter((item) => !item.verdaccioPrivate && !privatePackages.has(item.package.name))
      .map((item) => item.package.name);
    return new Set(names);
  }
}

/** Returns the first position strictly after a name in sorted order, even if the name has since been deleted. */
export function indexAfter(sorted: readonly string[], name: string): number {
  let low = 0;
  let high = sorted.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if (sorted[middle] <= name) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }
  return low;
}

/** Inserts a missing name in sorted order and reuses the original array if it is already present. */
export function withName(sorted: readonly string[], name: string): readonly string[] {
  const index = indexAfter(sorted, name);
  if (sorted[index - 1] === name) {
    return sorted;
  }
  return [...sorted.slice(0, index), name, ...sorted.slice(index)];
}

/** Removes a name without mutating the sorted array and reuses the array if the name is absent. */
export function withoutName(sorted: readonly string[], name: string): readonly string[] {
  const index = indexAfter(sorted, name) - 1;
  if (index < 0 || sorted[index] !== name) {
    return sorted;
  }
  return [...sorted.slice(0, index), ...sorted.slice(index + 1)];
}
