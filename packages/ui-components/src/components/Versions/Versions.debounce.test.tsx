import React from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import {
  act,
  fireEvent,
  renderWithRouteDetail,
  screen,
} from '../../test/test-react-testing-library';
import type { PackageMetaInterface } from '../../types/packageMeta';
import Versions from './Versions';

const manifest = (name: string, versions: string[]): PackageMetaInterface => ({
  latest: { name, version: versions[0] },
  versions: Object.fromEntries(versions.map((version) => [version, { name, version }])),
  time: Object.fromEntries(versions.map((version) => [version, '2024-01-01T00:00:00.000Z'])),
});

describe('<Versions /> filter debounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(37);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  test('a filter still pending does not apply to the next package', () => {
    const first = manifest('first', ['1.0.0', '2.0.0']);
    const second = manifest('second', ['3.0.0', '4.0.0', '5.0.0']);
    const SwappablePackage: React.FC = () => {
      const [pkg, setPkg] = React.useState({ meta: first, name: 'first' });
      return (
        <>
          <button
            data-testid="swap"
            onClick={() => setPkg({ meta: second, name: 'second' })}
            type="button"
          />
          <Versions packageMeta={pkg.meta} packageName={pkg.name} />
        </>
      );
    };
    renderWithRouteDetail(<SwappablePackage />);

    fireEvent.change(screen.getByRole('textbox'), { target: { value: '1.0.0' } });
    fireEvent.click(screen.getByTestId('swap'));
    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(screen.getAllByTestId('version-list-link')).toHaveLength(3);
  });

  test('typing applies the filter after the delay', () => {
    const first = manifest('first', ['1.0.0', '2.0.0']);
    renderWithRouteDetail(<Versions packageMeta={first} packageName="first" />);

    fireEvent.change(screen.getByRole('textbox'), { target: { value: '1.0.0' } });
    expect(screen.getAllByTestId('version-list-link')).toHaveLength(2);
    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(screen.getAllByTestId('version-list-link')).toHaveLength(1);
  });
});
