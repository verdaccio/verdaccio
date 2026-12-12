export function hasKeys(object?: Record<string, unknown> | unknown[]): boolean {
  return !!object && Object.keys(object).length > 0;
}
