import React from 'react';
import { describe, expect, onTestFinished, test } from 'vitest';

import i18nConfig from '../../test/i18n-config';
import { render } from '../../test/test-react-testing-library';
import FundButton from './FundButton';

const pkgMeta = {
  _uplinks: {},
  latest: {
    name: 'verdaccio-ui/local-storage',
    version: '8.0.1-next.1',
    dist: {
      fileCount: 0,
      unpackedSize: 0,
      tarball: 'http://localhost:8080/bootstrap/-/bootstrap-4.3.1.tgz',
    },
    homepage: 'https://verdaccio.org',
    bugs: {
      url: 'https://github.com/verdaccio/monorepo/issues',
    },
  },
};

describe('test FundButton', () => {
  test('should not display the button if fund is missing', () => {
    const wrapper = render(<FundButton packageMeta={pkgMeta} />);

    expect(wrapper.queryByText('button.fund-this-package')).toBeNull();
  });

  test('should not display the button if url is missing', () => {
    const value = {
      latest: { ...pkgMeta.latest, funding: {} },
    };

    const wrapper = render(<FundButton packageMeta={value} />);

    expect(wrapper.queryByText('button.fund-this-package')).toBeNull();
  });

  test('should not display the button if url is not a string', () => {
    const value = {
      latest: {
        ...pkgMeta.latest,
        funding: {
          url: null,
        },
      },
    };

    const wrapper = render(<FundButton packageMeta={value} />);

    expect(wrapper.queryByText('button.fund-this-package')).toBeNull();
  });

  test('should not display the button if url is not an url', () => {
    const value = {
      latest: {
        ...pkgMeta.latest,
        funding: {
          url: 'something different as url',
        },
      },
    };

    const wrapper = render(<FundButton packageMeta={value} />);

    expect(wrapper.queryByText('button.fund-this-package')).toBeNull();
  });

  test('should display the button if url is a valid url', () => {
    const value = {
      latest: {
        ...pkgMeta.latest,
        funding: {
          url: 'https://opencollective.com/verdaccio',
        },
      },
    };

    const wrapper = render(<FundButton packageMeta={value} />);

    expect(wrapper.getByText('button.fund-this-package')).toBeTruthy();
  });

  test('should display the button for the string form of funding', () => {
    const value = {
      latest: { ...pkgMeta.latest, funding: 'https://opencollective.com/verdaccio' },
    };

    const wrapper = render(<FundButton packageMeta={value} />);

    expect(wrapper.getByText('button.fund-this-package')).toBeTruthy();
  });

  test('should display the button for the array form of funding', () => {
    const value = {
      latest: {
        ...pkgMeta.latest,
        funding: [{ type: 'opencollective', url: 'https://opencollective.com/verdaccio' }],
      },
    };

    const wrapper = render(<FundButton packageMeta={value} />);

    expect(wrapper.getByText('button.fund-this-package')).toBeTruthy();
  });

  test('a malformed leading entry must not hide a later valid url', () => {
    const value = {
      latest: {
        ...pkgMeta.latest,
        funding: [{ type: 'individual', url: 'not-a-url' }, 'https://opencollective.com/verdaccio'],
      },
    };

    const wrapper = render(<FundButton packageMeta={value} />);

    expect(wrapper.getByText('button.fund-this-package')).toBeTruthy();
  });

  test('should not display the button when no funding entry is a valid url', () => {
    const value = {
      latest: { ...pkgMeta.latest, funding: [{ type: 'individual', url: 'not-a-url' }] },
    };

    const wrapper = render(<FundButton packageMeta={value} />);

    expect(wrapper.queryByText('button.fund-this-package')).toBeNull();
  });

  test('renders the translated label in its own element', () => {
    i18nConfig.addResource(
      'en-US',
      'translation',
      'button.fund-this-package',
      '<0 as="section" title="x">Fund</0> it'
    );
    onTestFinished(() => {
      i18nConfig.removeResourceBundle('en-US', 'translation');
    });
    const value = {
      latest: { ...pkgMeta.latest, funding: 'https://opencollective.com/verdaccio' },
    };

    const label = render(<FundButton packageMeta={value} />).getByText('Fund');

    expect(label.localName).toBe('strong');
    expect(label).not.toHaveAttribute('title');
  });
});
