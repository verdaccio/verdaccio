import React from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import data from '../../../vitest/components/Versions/data.json';
import dataDeprecated from '../../../vitest/components/Versions/deprecated-versions.json';
import dataUnsorted from '../../../vitest/components/Versions/unsorted-versions.json';
import { fireEvent, renderWithRouteDetail, screen } from '../../test/test-react-testing-library';
import type { Props } from './Versions';
import Versions from './Versions';

const VersionsComponent: React.FC<Props> = (props) => <Versions {...props} />;

vi.mock('../../utils/debounce', () => {
  return {
    debounce: vi.fn((fn) => {
      // Immediately execute the function for testing
      const debounced = (...args: any[]) => fn(...args);
      debounced.cancel = vi.fn();
      return debounced;
    }),
  };
});

const renderVersions = (props: Props) => {
  return renderWithRouteDetail(<VersionsComponent {...props} />);
};

describe('<Version /> component', () => {
  // jsdom has no layout: sized rows in a tall viewport keep every row of these fixtures rendered
  const viewportHeight = window.innerHeight;
  beforeEach(() => {
    window.innerHeight = 10_000;
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(37);
  });
  afterEach(() => {
    window.innerHeight = viewportHeight;
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test('should render versions', () => {
    const { getByText } = renderVersions({ packageMeta: data, packageName: 'jquery' });

    expect(getByText('versions.version-history')).toBeTruthy();
    expect(getByText('versions.current-tags')).toBeTruthy();

    // pick some versions
    expect(getByText('2.3.0')).toBeTruthy();
    expect(getByText('canary')).toBeTruthy();
    // there is one deprecated version deprecated
    expect(screen.queryByTestId('deprecated-badge')).toBeInTheDocument();
  });

  test('should filter by version', () => {
    renderVersions({ packageMeta: data, packageName: 'jquery' });

    expect(screen.getByText('versions.version-history')).toBeTruthy();
    expect(screen.getByText('versions.current-tags')).toBeTruthy();
    expect(screen.queryAllByTestId('version-list-text')).toHaveLength(65);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '2.3.0' } });
    expect(screen.queryAllByTestId('version-list-text')).toHaveLength(1);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '' } });
    expect(screen.queryAllByTestId('version-list-text')).toHaveLength(65);
  });

  test('matches prereleases in version ranges', () => {
    renderVersions({ packageMeta: data, packageName: 'jquery' });

    fireEvent.change(screen.getByRole('textbox'), { target: { value: '^2.0.0' } });
    expect(screen.getByTestId('version-2.2.1-pr-token')).toBeInTheDocument();
    expect(screen.getByTestId('version-2.3.0')).toBeInTheDocument();
    expect(screen.queryByTestId('version-8.0.0')).not.toBeInTheDocument();
  });

  test('should not render versions', () => {
    renderVersions({ packageMeta: {}, packageName: 'jquery' });

    expect(screen.queryByText('versions.version-history')).toBeFalsy();
    expect(screen.queryByText('versions.current-tags')).toBeFalsy();
  });

  test('should render versions deprecated settings', () => {
    window.__VERDACCIO_BASENAME_UI_OPTIONS.hideDeprecatedVersions = true;
    renderVersions({ packageMeta: dataDeprecated, packageName: 'jquery' });

    expect(screen.queryByText('versions.version-history')).toBeTruthy();
    expect(screen.getByText('versions.hide-deprecated')).toBeTruthy();

    // pick some versions
    expect(screen.queryByText('0.0.2')).not.toBeInTheDocument();
    expect(screen.getByText('0.0.1')).toBeInTheDocument();
  });

  test('should render versions sorted by timestamp in descending order', () => {
    renderVersions({ packageMeta: dataUnsorted, packageName: 'jquery' });

    const versionElements = screen.getAllByTestId('version-list-link');
    const versions = versionElements.map((el) => el.textContent);

    // Expected order based on timestamps in unsorted-versions.json:
    expect(versions).toEqual(['1.0.1', '1.0.0', '0.1.1', '0.1.0']);
  });

  test('should show the new package versions when packageMeta changes', () => {
    // the detail routes remount-free navigation used to leave the previous
    // package's versions cached in local state
    window.__VERDACCIO_BASENAME_UI_OPTIONS.hideDeprecatedVersions = false;
    const SwappablePackage: React.FC = () => {
      const [meta, setMeta] = React.useState<any>(data);
      return (
        <>
          <button data-testid="swap" onClick={() => setMeta(dataUnsorted)} type="button" />
          <VersionsComponent packageMeta={meta} packageName={'jquery'} />
        </>
      );
    };
    renderWithRouteDetail(<SwappablePackage />);
    expect(screen.queryAllByTestId('version-list-text')).toHaveLength(65);

    fireEvent.click(screen.getByTestId('swap'));
    const versions = screen.getAllByTestId('version-list-link').map((el) => el.textContent);
    expect(versions).toEqual(['1.0.1', '1.0.0', '0.1.1', '0.1.0']);
  });

  test('the filter must reset when navigating to another package', () => {
    window.__VERDACCIO_BASENAME_UI_OPTIONS.hideDeprecatedVersions = false;
    const SwappablePackage: React.FC = () => {
      const [pkg, setPkg] = React.useState<any>({ meta: data, name: 'jquery' });
      return (
        <>
          <button
            data-testid="swap"
            onClick={() => setPkg({ meta: dataUnsorted, name: 'other' })}
            type="button"
          />
          <VersionsComponent packageMeta={pkg.meta} packageName={pkg.name} />
        </>
      );
    };
    renderWithRouteDetail(<SwappablePackage />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '2.3.0' } });
    expect(screen.queryAllByTestId('version-list-text')).toHaveLength(1);

    fireEvent.click(screen.getByTestId('swap'));
    // the previous package's filter no longer applies and the box is cleared
    expect(screen.queryAllByTestId('version-list-text')).toHaveLength(4);
    expect((screen.getByRole('textbox') as HTMLInputElement).value).toBe('');
  });

  test('garbage in the version filter must not crash the page', () => {
    // the filter text goes straight into semver.satisfies as a range
    window.__VERDACCIO_BASENAME_UI_OPTIONS.hideDeprecatedVersions = false;
    renderVersions({ packageMeta: data, packageName: 'jquery' });

    for (const hostile of ['(((', '💥', '\\', '>= 1 <', '^', 'a||b', '<script>']) {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: hostile } });
      // no throw and the section header is still there
      expect(screen.getByText('versions.version-history')).toBeInTheDocument();
    }

    // and it recovers when the filter is cleared
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '' } });
    expect(screen.queryAllByTestId('version-list-text')).toHaveLength(65);
  });

  test('should render only the versions near the viewport', () => {
    window.innerHeight = 768;
    const versions = Object.fromEntries(
      Array.from({ length: 2000 }, (_, index) => [
        `1.0.${index}`,
        { name: 'big-package', version: `1.0.${index}` },
      ])
    );
    const time = Object.fromEntries(
      Object.keys(versions).map((version, index) => [
        version,
        new Date(Date.UTC(2020, 0, 1) + index * 86_400_000).toISOString(),
      ])
    );

    renderVersions({
      packageMeta: { latest: { name: 'big-package', version: '1.0.1999' }, versions, time },
      packageName: 'big-package',
    });

    const rendered = screen.getAllByTestId('version-list-link').map((el) => el.textContent);
    expect(rendered.length).toBeLessThan(100);
    // newest first, and the oldest is far outside the viewport
    expect(rendered[0]).toBe('1.0.1999');
    expect(rendered).not.toContain('1.0.0');
  });

  test.todo('should click on version link');
});
