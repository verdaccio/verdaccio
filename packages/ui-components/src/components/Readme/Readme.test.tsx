import { ThemeProvider } from '@mui/material/styles';
import React from 'react';
import { beforeEach, describe, expect, test } from 'vitest';

import { getTheme } from '../../Theme/theme';
import { cleanup, render, renderWith } from '../../test/test-react-testing-library';
import Readme from './Readme';

describe('<Readme /> component', () => {
  beforeEach(cleanup);

  test('should load the component in default state', () => {
    const { getByText } = render(<Readme description="test" />);
    expect(getByText('test')).toBeInTheDocument();
  });

  test('should dangerously set html', () => {
    const wrapper = render(<Readme description="<h1>This is a test string</h1>" />);
    expect(wrapper.getByText('This is a test string')).toBeInTheDocument();
  });

  test('should sanitize html', () => {
    const markdown = `<script>alert('test')</script>`;
    const wrapper = render(<Readme description={markdown} />);
    expect(wrapper.queryAllByText('test')).toHaveLength(0);
  });

  test('should highlight code', () => {
    const markdown = `\`\`\`js\nconst test = 1 + 2;\n\`\`\``;
    const wrapper = render(<Readme description={markdown} />);
    expect(wrapper.getByText('const')).toBeInTheDocument();
    expect(wrapper.getByText('const')).toHaveClass('hljs-keyword');
    expect(wrapper.getByText('1')).toBeInTheDocument();
    expect(wrapper.getByText('1')).toHaveClass('hljs-number');
    expect(wrapper.getByText('2')).toBeInTheDocument();
    expect(wrapper.getByText('2')).toHaveClass('hljs-number');
  });

  test('uses the first word of the code fence and escapes the highlighted content', () => {
    const { container, getByText } = render(
      <Readme description={'~~~js title=example\nconst html = "<img src=x>";\n~~~'} />
    );
    expect(getByText('const')).toHaveClass('hljs-keyword');
    expect(container.querySelector('code.language-js')).toHaveTextContent('<img src=x>');
    expect(container.querySelector('img')).toBeNull();
  });

  test('loads uncommon languages on demand', async () => {
    const { findByText } = render(<Readme description={'~~~haskell\nmodule Example where\n~~~'} />);
    expect(await findByText('module')).toHaveClass('hljs-keyword');
  });

  test('keeps unlabelled and unknown code blocks as escaped text', () => {
    const { container } = render(
      <Readme description={'~~~\n<b>one</b>\n~~~\n\n~~~unknown-lang\n<i>two</i>\n~~~'} />
    );
    expect(container.querySelector('code b, code i')).toBeNull();
    expect(container).toHaveTextContent('<b>one</b>');
    expect(container).toHaveTextContent('<i>two</i>');
  });

  test.each([
    {
      mode: 'light',
      text: 'rgb(31, 35, 40)',
      link: 'rgb(9, 105, 218)',
      keyword: 'rgb(215, 58, 73)',
      codeBackground: 'rgb(246, 248, 250)',
    },
    {
      mode: 'dark',
      text: 'rgb(240, 246, 252)',
      link: 'rgb(68, 147, 248)',
      keyword: 'rgb(255, 123, 114)',
      codeBackground: 'rgb(21, 27, 35)',
    },
  ])('should apply markdown and syntax colors in the $mode theme', (colors) => {
    const markdown =
      '# Readme\n\n[Documentation](https://verdaccio.org)\n\n```js\nconst value = 1;\n```';
    const { getByRole, getByText } = renderWith(<Readme description={markdown} />, {
      darkMode: colors.mode === 'dark',
      showThemeSwitch: false,
    });
    const keyword = getByText('const');

    expect(getComputedStyle(getByRole('heading', { name: 'Readme' })).color).toBe(colors.text);
    expect(getComputedStyle(getByRole('link', { name: 'Documentation' })).color).toBe(colors.link);
    expect(getComputedStyle(keyword).color).toBe(colors.keyword);
    expect(getComputedStyle(keyword.closest('pre')!).backgroundColor).toBe(colors.codeBackground);
  });

  test('should update inherited CSS variables when the theme changes', () => {
    const readme = <Readme description="[Documentation](https://verdaccio.org)" />;
    const { getByRole, rerender } = renderWith(
      <ThemeProvider theme={getTheme('light')}>{readme}</ThemeProvider>
    );
    const link = getByRole('link', { name: 'Documentation' });
    const style = getComputedStyle(link);
    expect(style.color).toBe('rgb(9, 105, 218)');

    rerender(<ThemeProvider theme={getTheme('dark')}>{readme}</ThemeProvider>);
    expect(getByRole('link', { name: 'Documentation' })).toBe(link);
    expect(style.color).toBe('rgb(68, 147, 248)');

    rerender(<ThemeProvider theme={getTheme('light')}>{readme}</ThemeProvider>);
    expect(style.color).toBe('rgb(9, 105, 218)');
  });
});
