import { describe, expect, test } from 'vitest';

import source from '../src/i18n/crowdin/ui.json';
import { getTranslationProblem, sanitizeTranslation } from './sanitizeTranslation.mjs';

const DOCS = 'https://verdaccio.org/docs';

describe('getTranslationProblem', () => {
  test.each([
    ['plain text', 'Close', 'Cerrar'],
    ['the same tags', '<0>Fund</0> this package', 'Bu paketi <0>fonla</0>'],
    ['the same variables', 'Latest v{{version}}', 'Última v{{version}}'],
    ['a dropped variable', '{{package}} has no uplinks', 'Sin uplinks'],
    ['the same link', `Visit [the docs](${DOCS}).`, `Visita [la documentación](${DOCS}).`],
    [
      'code in a linked text',
      `Use \`.npmrc\`, see [docs](${DOCS})`,
      `Usa \`.npmrc\` [aquí](${DOCS})`,
    ],
  ])('accepts %s', (_name, from, to) => {
    expect(getTranslationProblem(from, to)).toBeUndefined();
  });

  test.each([
    ['an attribute on a tag', '<0>Fund</0>', '<0 title="x">Fund</0>', 'has different tags'],
    ['an added tag', 'Close', '<b>Cerrar</b>', 'has different tags'],
    ['an unclosed tag', 'Close', 'Cerrar <b', 'has different tags'],
    ['a new variable', 'v{{version}}', 'v{{other}}', 'has unknown variables'],
    ['a nested string', 'Close', '$t(button.login)', 'references another string'],
    ['another link', `[docs](${DOCS})`, '[docs](https://example.org)', 'has different links'],
    ['a link with a title', `[docs](${DOCS})`, `[docs](${DOCS} "x")`, 'has different links'],
    ['a link in plain text', 'Close', '[Cerrar](/x)', 'has different links'],
    ['a reference link', 'Close', '[Cerrar]\n\n[Cerrar]: /x', 'has different links'],
    ['an image', `[docs](${DOCS})`, `![docs](${DOCS})`, 'has different links'],
    ['an address', 'Close', 'Cerrar https://example.org', 'has different links'],
    ['a value that is not text', 'Close', { a: 'b' }, 'is not a string'],
  ])('rejects %s', (_name, from, to, problem) => {
    expect(getTranslationProblem(from, to)).toBe(problem);
  });
});

describe('sanitizeTranslation', () => {
  test('accepts every source string as its own translation', () => {
    expect(sanitizeTranslation(source, source)).toEqual({ sanitized: source, problems: [] });
  });

  test('leaves out only the strings that do not match and reports them', () => {
    const translation = {
      button: { close: 'Cerrar', 'fund-this-package': '<0 title="x">Financia</0> este paquete' },
      unknown: 'x',
    };
    expect(sanitizeTranslation(source, translation)).toEqual({
      sanitized: { button: { close: 'Cerrar' } },
      problems: [{ key: 'button.fund-this-package', problem: 'has different tags' }],
    });
  });

  test('keeps empty strings, which already fall back to English', () => {
    expect(sanitizeTranslation({ a: '<0>a</0>' }, { a: '' })).toEqual({
      sanitized: { a: '' },
      problems: [],
    });
  });
});
