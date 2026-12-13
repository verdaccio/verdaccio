import React from 'react';
import { describe, expect, test, vi } from 'vitest';

import { fireEvent, renderWith, screen } from '../../test/test-react-testing-library';
import type { PackageMetaInterface } from '../../types/packageMeta';
import JsonTree, { MAX_EXPANDED_ENTRIES } from './JsonTree';
import RawViewer from './RawViewer';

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

describe('<RawViewer />', () => {
  test('keeps the root open even for a large manifest', () => {
    renderWith(<JsonTree value={manifest(MAX_EXPANDED_ENTRIES + 1).versions!} />);
    expect(screen.getByText('1.0.100')).toBeInTheDocument();
  });

  test('groups long arrays and expands long strings on demand', () => {
    const text = 'x'.repeat(220);
    renderWith(
      <JsonTree value={{ text, tags: Array.from({ length: 11 }, (_, i) => 'tag-' + i) }} />
    );
    expect(screen.queryByText('"tag-10"')).not.toBeInTheDocument();
    fireEvent.click(screen.getByText('[10 … 10]'));
    expect(screen.getByText('"tag-10"')).toBeInTheDocument();
    expect(screen.queryByText(JSON.stringify(text))).not.toBeInTheDocument();
    fireEvent.click(screen.getByText('text'));
    expect(screen.getByText(JSON.stringify(text))).toBeInTheDocument();
  });

  test('copies the complete value even when folded', () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const clipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    try {
      const value = manifest(MAX_EXPANDED_ENTRIES + 1);
      renderWith(<JsonTree value={value} />);
      fireEvent.click(screen.getByRole('button', { name: /clipboard.*versions/i }));
      expect(writeText).toHaveBeenCalledWith(JSON.stringify(value.versions, null, 2));
    } finally {
      if (clipboard) {
        Object.defineProperty(navigator, 'clipboard', clipboard);
      } else {
        Reflect.deleteProperty(navigator, 'clipboard');
      }
    }
  });

  test('shows the versions at the expansion limit', () => {
    renderWith(
      <RawViewer isOpen={true} onClose={vi.fn()} packageMeta={manifest(MAX_EXPANDED_ENTRIES)} />
    );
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
    fireEvent.click(screen.getByText('versions'));
    expect(screen.getByText('1.0.2')).toBeInTheDocument();
    fireEvent.click(screen.getByText('1.0.2'));
    expect(screen.getByText('"1.0.2"')).toBeInTheDocument();
  });

  test('calls onClose from the close button', () => {
    const onClose = vi.fn();
    renderWith(<RawViewer isOpen={true} onClose={onClose} packageMeta={manifest(1)} />);
    fireEvent.click(screen.getByTestId('close-raw-viewer'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
