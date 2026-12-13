import { describe, expect, test } from 'vitest';

import { objectUtils } from '../src';

describe('mergeConfig', () => {
  test('preserves defaults, merges arrays by index and isolates both inputs', () => {
    const defaults = { server: { max: 10, enabled: true }, rules: [{ id: 1 }, { id: 2 }] };
    const overrides = { server: { max: undefined, enabled: false }, rules: [{ limit: 0 }] };
    const result = objectUtils.mergeConfig(defaults, overrides);
    expect(result).toEqual({
      server: { max: 10, enabled: false },
      rules: [{ id: 1, limit: 0 }, { id: 2 }],
    });
    expect(result.rules[0]).not.toBe(overrides.rules[0]);
    expect(result.rules[1]).not.toBe(defaults.rules[1]);
    expect(defaults.server.enabled).toBe(true);
    expect(overrides.rules[0]).toEqual({ limit: 0 });
  });

  test('keeps explicit nulls and plugin instances', () => {
    const pattern = /example/;
    const result = objectUtils.mergeConfig({ path: 'default' }, { path: null, pattern });
    expect(result).toEqual({ path: null, pattern });
    expect(result.pattern).toBe(pattern);
  });

  test('does not follow inherited keys', () => {
    const options = JSON.parse(
      '{"__proto__":{"unexpected":true},"constructor":{"prototype":{"unexpected":true}}}'
    );
    const result = objectUtils.mergeConfig({}, options);
    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
    expect(result.unexpected).toBeUndefined();
    expect(Object.hasOwn(Object.prototype, 'unexpected')).toBe(false);
  });

  test('handles circular plugin settings', () => {
    const settings: { self?: object } = {};
    settings.self = settings;
    const config = objectUtils.mergeConfig(undefined, settings);
    expect(config.self).toBe(config);
  });
});

test('isEmptyObject checks own enumerable properties', () => {
  expect(objectUtils.isEmptyObject(null)).toBe(true);
  expect(objectUtils.isEmptyObject(Object.create({ name: 'inherited' }))).toBe(true);
  expect(objectUtils.isEmptyObject({ key: false })).toBe(false);
});

test('shallowClone preserves the container and shares its entries', () => {
  const entry = { cache: true };
  for (const input of [[entry], { 0: entry }]) {
    const copy = objectUtils.shallowClone(input);
    expect(copy).toEqual(input);
    expect(copy).not.toBe(input);
    expect(copy[0]).toBe(entry);
  }
});
