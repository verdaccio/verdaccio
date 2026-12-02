import React from 'react';
import { describe, expect, test } from 'vitest';

import { render, renderWith, screen } from '../../test/test-react-testing-library';
import Logo from './Logo';
import darkLogo from './img/logo-black-and-white.svg';
import lightLogo from './img/logo.svg';

describe('<Logo /> component', () => {
  test('should render the component in default state', () => {
    render(<Logo />);
    expect(screen.getByTestId('default-logo')).toBeTruthy();
  });

  test('should render custom logo', () => {
    window.__VERDACCIO_BASENAME_UI_OPTIONS.logo = 'custom.png';
    render(<Logo />);
    expect(screen.getByTestId('custom-logo')).toBeTruthy();
  });

  describe.each([
    { mode: 'light', asset: lightLogo },
    { mode: 'dark', asset: darkLogo },
  ] as const)('$mode theme', ({ mode, asset }) => {
    test.each([
      { size: 'x-small', dimension: '30px' },
      { size: 'small', dimension: '40px' },
      { size: 'big', dimension: '90px' },
    ] as const)('should display the $size default logo', ({ size, dimension }) => {
      renderWith(<Logo isDefault size={size} />, {
        darkMode: mode === 'dark',
        showThemeSwitch: false,
      });

      const style = getComputedStyle(screen.getByTestId('default-logo'));
      expect(style.backgroundImage).toContain(asset);
      expect(style.width).toBe(dimension);
      expect(style.height).toBe(dimension);
    });
  });
});
