export function shallowClone<T extends object>(value: T): T {
  return Array.isArray(value) ? (value.slice() as T) : { ...value };
}

export function isEmptyObject(value: unknown): boolean {
  return value == null || Object.keys(value).length === 0;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object') {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return prototype === null || prototype === Object.prototype;
}

// Merge arrays by index and keep defaults for undefined settings, including in legacy plugins.
export function mergeConfig<T extends object, U extends object>(
  defaults: T | undefined,
  overrides?: U
): T & U {
  const active = new WeakMap<object, object>();

  function mergeInto(target: Record<string, unknown> | unknown[], source: object) {
    const fields = target as Record<string, unknown>;
    active.set(source, target);
    for (const [key, value] of Object.entries(source)) {
      if (key === '__proto__' || (value === undefined && Object.hasOwn(target, key))) {
        continue;
      }

      // Never descend into inherited properties such as constructor or toString.
      const current = Object.hasOwn(target, key) ? fields[key] : undefined;
      if (Array.isArray(value)) {
        fields[key] = active.get(value) ?? mergeInto(Array.isArray(current) ? current : [], value);
      } else if (isPlainObject(value)) {
        fields[key] = active.get(value) ?? mergeInto(isPlainObject(current) ? current : {}, value);
      } else {
        fields[key] = value;
      }
    }
    active.delete(source);
    return target;
  }

  const result = mergeInto({}, defaults ?? {});
  return mergeInto(result, overrides ?? {}) as T & U;
}
