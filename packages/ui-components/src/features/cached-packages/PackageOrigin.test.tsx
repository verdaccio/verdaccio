import React from 'react';
import { describe, expect, test } from 'vitest';

import { renderWith, screen } from '../../test/test-react-testing-library';
import { renderOrigin } from './PackageOrigin';

describe('package origin', () => {
  test.each(['private', 'cached'] as const)('shows the %s origin badge', (origin) => {
    renderWith(<>{renderOrigin({ origin })}</>);
    expect(screen.getByTestId(`package-origin-${origin}`)).toBeInTheDocument();
  });

  test('shows no badge without an origin', () => {
    expect(renderOrigin({})).toBeNull();
  });
});
