import React from 'react';
import { useLocation } from 'react-router';
import { describe, expect, test } from 'vitest';

import {
  fireEvent,
  renderWithRouter,
  RouterPath,
  screen,
} from '../../test/test-react-testing-library';
import { DependencyBlock } from './DependencyBlock';

const renderBlock = (ui: React.ReactElement) =>
  renderWithRouter(ui, RouterPath.PACKAGE, ['/-/web/detail/test-package']);

const LocationProbe = () => <span>{useLocation().pathname}</span>;

describe('<DependencyBlock /> component', () => {
  test('renders dependency block', () => {
    renderBlock(<DependencyBlock dependencies={{ jquery: '1.0.0' }} title="foo" />);

    expect(screen.getByText('foo (1)')).toBeInTheDocument();
    expect(screen.getByText('dependencies.dependency-block')).toBeInTheDocument();
  });

  test('renders bundleDependencies block', () => {
    renderBlock(<DependencyBlock dependencies={{ semver: '7.6.0' }} title="bundleDependencies" />);

    expect(screen.getByText('bundleDependencies (1)')).toBeInTheDocument();
    expect(screen.getByText('dependencies.dependency-block-bundle')).toBeInTheDocument();
  });

  test('handle change of route', async () => {
    renderBlock(
      <>
        <DependencyBlock dependencies={{ jquery: '1.0.0' }} title="foo" />
        <LocationProbe />
      </>
    );

    fireEvent.click(screen.getByTestId('jquery'));
    expect(await screen.findByText('/-/web/detail/jquery')).toBeInTheDocument();
  });

  test('dependencies are sorted alphabetically', () => {
    renderBlock(
      <DependencyBlock
        dependencies={{ jquery: '1.0.0', axios: '1.0.0', lodash: '1.0.0' }}
        title="foo"
      />
    );

    const depTags = screen.getByTestId('foo').querySelectorAll('.dep-tag');
    const depNames = Array.from(depTags, (tag) => tag.getAttribute('data-testid'));
    expect(depNames).toEqual(['axios', 'jquery', 'lodash']);
  });
});
