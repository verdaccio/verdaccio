import type { searchUtils } from '@verdaccio/core';

export function removeDuplicates(results: searchUtils.SearchPackageItem[]) {
  const names = new Set<string>();
  // Keep the first match in each group, with public results before private and unmarked ones.
  const ordered = results.toSorted(
    (a, b) => Number(a.verdaccioPrivate ?? 2) - Number(b.verdaccioPrivate ?? 2)
  );
  return ordered.filter(({ package: pkg }) => {
    if (names.has(pkg?.name)) {
      return false;
    }
    names.add(pkg?.name);
    return true;
  });
}
