import React from 'react';
import { describe, expect, test, vi } from 'vitest';

import { fireEvent, renderWith, screen } from '../../test/test-react-testing-library';
import type { PackageMetaInterface } from '../../types/packageMeta';
import RawViewer, { MAX_EXPANDED_ENTRIES, shouldCollapseField } from './RawViewer';

const manifest = (versionCount: number): PackageMetaInterface => ({
  latest: { name: 'big-package', version: '1.0.0', description: 'the latest description' },
  'dist-tags': { latest: '1.0.0' },
  versions: Object.fromEntries(
    Array.from({ length: versionCount }, (_, index) => [
      `1.0.${index}`,
      { name: 'big-package', version: `1.0.${index}` },
    ])
  ),
});

describe('shouldCollapseField', () => {
  const field = (entries: number, namespace: string[]) => ({
    name: namespace.at(-1) ?? null,
    namespace,
    src: Object.fromEntries(Array.from({ length: entries }, (_, index) => [index, index])),
    type: 'object',
  });

  test('folds a nested object above the limit', () => {
    expect(shouldCollapseField(field(MAX_EXPANDED_ENTRIES + 1, ['root', 'versions']))).toBe(true);
  });

  test('keeps a nested object at the limit open', () => {
    expect(shouldCollapseField(field(MAX_EXPANDED_ENTRIES, ['root', 'versions']))).toBe(false);
  });

  test('never folds the root', () => {
    expect(shouldCollapseField(field(MAX_EXPANDED_ENTRIES + 1, ['root']))).toBe(false);
  });
});

describe('<RawViewer />', () => {
  test('shows the versions of a small manifest', () => {
    renderWith(<RawViewer isOpen={true} onClose={vi.fn()} packageMeta={manifest(3)} />);
    expect(screen.getByText('the latest description', { exact: false })).toBeInTheDocument();
    expect(screen.getByText('1.0.2')).toBeInTheDocument();
  });

  test('opens a manifest with many versions folded', () => {
    renderWith(
      <RawViewer
        isOpen={true}
        onClose={vi.fn()}
        packageMeta={manifest(MAX_EXPANDED_ENTRIES + 50)}
      />
    );
    expect(screen.getByText('the latest description', { exact: false })).toBeInTheDocument();
    expect(screen.getByText('versions')).toBeInTheDocument();
    expect(screen.queryByText('1.0.2')).not.toBeInTheDocument();
  });

  test('calls onClose from the close button', () => {
    const onClose = vi.fn();
    renderWith(<RawViewer isOpen={true} onClose={onClose} packageMeta={manifest(1)} />);
    fireEvent.click(screen.getByTestId('close-raw-viewer'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
