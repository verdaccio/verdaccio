import type { Author, Version } from '@verdaccio/types';

// the list shows a line or two of each field; anything longer from an uplink only costs memory
export const SUMMARY_TEXT_MAX = 500;
export const SUMMARY_KEYWORDS_MAX = 20;
const SUMMARY_TARBALL_MAX = 2048;

/** The fields of a package's listed version that the web package list renders. */
export type PackageSummary = Pick<Version, 'name' | 'version'> &
  Partial<
    Pick<Version, 'description' | 'keywords' | 'homepage' | 'bugs' | 'author' | 'license'>
  > & {
    time?: string;
    dist?: { tarball: string; unpackedSize?: number };
  };

/** Limits text to 500 UTF-16 code units without splitting a surrogate pair. Ignores non-string values. */
function clipText(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  if (value.length <= SUMMARY_TEXT_MAX) {
    return value;
  }
  const last = value.codePointAt(SUMMARY_TEXT_MAX - 1) ?? 0;
  const clipped = value.slice(0, last > 0xffff ? SUMMARY_TEXT_MAX - 1 : SUMMARY_TEXT_MAX);
  // a slice keeps the whole source string alive; the cache must hold only the copy
  return Buffer.from(clipped, 'utf16le').toString('utf16le');
}

/** Clips a string or copies only the requested text fields from an object. */
function clipFields<T>(value: unknown, keys: string[]): T | undefined {
  if (typeof value === 'string') {
    return clipText(value) as T;
  }
  if (!value || typeof value !== 'object') {
    return undefined;
  }
  const clipped: Record<string, string | undefined> = {};
  for (const key of keys) {
    clipped[key] = clipText((value as Record<string, unknown>)[key]);
  }
  return clipped as T;
}

/** Clips a keyword string, or the first 20 entries of a list without its non-string entries. */
const clipKeywords = (value: unknown): string | string[] | undefined =>
  Array.isArray(value)
    ? value
        .slice(0, SUMMARY_KEYWORDS_MAX)
        .map((keyword) => clipText(keyword))
        .filter((keyword): keyword is string => keyword !== undefined)
    : clipText(value);

/** Keeps a finite, nonnegative number. An uplink can send any other value. */
const validSize = (value: unknown): number | undefined =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : undefined;

/** Keeps the fields needed by a list row. Oversized tarball URLs are omitted to avoid returning a broken link. */
export function toPackageSummary(version: Version & { time?: string }): PackageSummary {
  const { name, description, keywords, homepage, bugs, author, license, time, dist } = version;
  return {
    name,
    version: version.version,
    description: clipText(description),
    keywords: clipKeywords(keywords),
    homepage: clipText(homepage),
    bugs: clipFields<PackageSummary['bugs']>(bugs, ['url', 'email']),
    author: clipFields<Author>(author, ['name', 'email', 'url']),
    license: clipFields<PackageSummary['license']>(license, ['type', 'url']),
    time: clipText(time),
    dist:
      typeof dist?.tarball === 'string' && dist.tarball.length <= SUMMARY_TARBALL_MAX
        ? { tarball: dist.tarball, unpackedSize: validSize(dist.unpackedSize) }
        : undefined,
  };
}

/** Evicts the least recently used summaries and expires entries to pick up writes from other registry instances. */
export class PackageSummaryCache {
  private readonly entries = new Map<string, { summary: PackageSummary; createdAt: number }>();
  private readonly writtenAt = new Map<string, number>();
  private tick = 0;
  private floor = 0;

  /** Limits the cache to maxEntries summaries and measures ttlMs from each insertion. */
  public constructor(
    private readonly maxEntries: number,
    private readonly ttlMs: number
  ) {}

  /** Marks a fresh entry as recently used without extending its lifetime. Missing or expired entries yield undefined. */
  public get(name: string): PackageSummary | undefined {
    const entry = this.entries.get(name);
    if (!entry) {
      return undefined;
    }
    this.entries.delete(name);
    if (Date.now() - entry.createdAt >= this.ttlMs) {
      return undefined;
    }
    this.entries.set(name, entry);
    return entry.summary;
  }

  /** Captures a revision for a pending read. Pass it to set to detect intervening writes or removals. */
  public generation(name: string): number {
    return this.writtenAt.get(name) ?? this.floor;
  }

  /** Stores the summary unless the supplied generation is stale. Returns false when the write is rejected. */
  public set(name: string, summary: PackageSummary, generation?: number): boolean {
    if (generation !== undefined && generation !== this.generation(name)) {
      return false;
    }
    this.markWritten(name);
    this.entries.delete(name);
    this.entries.set(name, { summary, createdAt: Date.now() });
    if (this.entries.size > this.maxEntries) {
      this.entries.delete(this.entries.keys().next().value as string);
    }
    return true;
  }

  /** Invalidates pending reads even when the summary has already been evicted. */
  public delete(name: string): void {
    this.markWritten(name);
    this.entries.delete(name);
  }

  /** Advances the revision and bounds the write history without allowing older reads to repopulate the cache. */
  private markWritten(name: string): void {
    if (this.writtenAt.size >= this.maxEntries && !this.writtenAt.has(name)) {
      // forgotten names answer with the floor, which no generation read before this point matches
      this.floor = ++this.tick;
      this.writtenAt.clear();
    }
    this.writtenAt.set(name, ++this.tick);
  }

  /** Counts retained summaries, including expired entries that have yet to be read or evicted. */
  public get size(): number {
    return this.entries.size;
  }
}
