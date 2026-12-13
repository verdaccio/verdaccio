import type { PluginStorage } from '../../local-storage';

export const CACHED_NAMES_TTL_MS = 5 * 60_000;

export class CachedNameIndex {
  private snapshot: { names: readonly string[]; createdAt: number } | null = null;
  private pending: Promise<readonly string[]> | null = null;
  private readonly changesDuringScan = new Map<string, boolean>();

  public constructor(private readonly plugin: Pick<PluginStorage, 'get' | 'search'>) {}

  public get active(): boolean {
    return !!(this.snapshot || this.pending) && typeof this.plugin.search === 'function';
  }

  /**
   * Names of the packages cached from uplinks (on storage but not published here), sorted.
   * Discovered through the storage plugin `search`; empty when the plugin does not implement it.
   */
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

  public update(name: string, present: boolean): void {
    if (this.pending) {
      this.changesDuringScan.set(name, present);
    }
    if (this.snapshot) {
      const update = present ? withName : withoutName;
      this.snapshot.names = update(this.snapshot.names, name);
    }
  }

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

/** Index of the first entry greater than `name` in a sorted list. */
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

/** The sorted list with `name` inserted; the same list when it is already there. */
export function withName(sorted: readonly string[], name: string): readonly string[] {
  const index = indexAfter(sorted, name);
  if (sorted[index - 1] === name) {
    return sorted;
  }
  return [...sorted.slice(0, index), name, ...sorted.slice(index)];
}

/** The sorted list without `name`; the same list when it is not there. */
export function withoutName(sorted: readonly string[], name: string): readonly string[] {
  const index = indexAfter(sorted, name) - 1;
  if (index < 0 || sorted[index] !== name) {
    return sorted;
  }
  return [...sorted.slice(0, index), ...sorted.slice(index + 1)];
}
