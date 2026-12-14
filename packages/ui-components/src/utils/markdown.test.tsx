import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, test } from 'vitest';

import { Markdown } from './markdown';

describe('Markdown', () => {
  test('renders nested formatting, images and ordered lists', () => {
    render(<Markdown>{'3. **Guide** [*docs*](/docs)\n4. ![logo](/logo.svg)'}</Markdown>);
    expect(screen.getByRole('list')).toHaveAttribute('start', '3');
    expect(screen.getByRole('link', { name: 'docs' })).toHaveAttribute('href', '/docs');
    expect(screen.getByRole('img', { name: 'logo' })).toHaveAttribute('src', '/logo.svg');
  });

  test('shows raw HTML as text and strips unsafe links', () => {
    const { container } = render(
      <Markdown>{'<b>literal</b> [unsafe](javascript:alert(1))'}</Markdown>
    );
    expect(container).toHaveTextContent('<b>literal</b>');
    expect(container.querySelector('b, a[href]')).toBeNull();
  });

  test('preserves entities in literal HTML but decodes ordinary Markdown entities', () => {
    const raw = '<div>&amp;lt; &lt;b&gt;</div>';
    const { container } = render(<Markdown>{raw + '\n\nA &amp; B'}</Markdown>);
    expect(container).toHaveTextContent(raw);
    expect(container).toHaveTextContent('A & B');
    expect(container.querySelector('div')).toBeNull();
  });

  test('renders markdown links as themed links that open in a new tab', () => {
    render(
      <Markdown>
        {'the [package filter](https://verdaccio.org/docs/configuration#package-filter)'}
      </Markdown>
    );
    const link = screen.getByRole('link', { name: 'package filter' });
    expect(link).toHaveClass('MuiLink-root');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
