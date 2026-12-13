export function getUserAgent(
  customUserAgent?: boolean | string,
  version?: string,
  name?: string
): string {
  if (customUserAgent === true) {
    return `${name}/${version}`;
  } else if (typeof customUserAgent === 'string' && customUserAgent.length > 0) {
    return customUserAgent;
  } else if (customUserAgent === false) {
    return 'hidden';
  }

  return `${name}/${version}`;
}
