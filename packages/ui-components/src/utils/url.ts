function isHostname(hostname: string): boolean {
  return (
    hostname.length <= 253 &&
    hostname
      .split('.')
      .every((part) => /^[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?$/u.test(part))
  );
}

export function isURL(url: string): boolean {
  // URL also accepts inputs like https:example.org and silently trims whitespace.
  if (
    typeof url !== 'string' ||
    url.length > 2084 ||
    /[\s\p{Cc}<>\\]/u.test(url) ||
    !/^(?:https?|git|git\+https):\/\/[^/?#]/i.test(url)
  ) {
    return false;
  }
  try {
    const { hostname, port } = new URL(url);
    return port !== '0' && (hostname.startsWith('[') || isHostname(hostname));
  } catch {
    return false;
  }
}

function isEmailDomain(domain: string): boolean {
  // Only pass a hostname to URL for IDNA conversion, never a path, port or query.
  if (!/^[\p{L}\p{M}\p{N}.-]+$/u.test(domain)) {
    return false;
  }
  try {
    const { hostname } = new URL('https://' + domain);
    return isHostname(hostname) && /\.(?:[a-z]{2,}|xn--[a-z0-9-]+)$/.test(hostname);
  } catch {
    return false;
  }
}

export function isEmail(email: string): boolean {
  if (typeof email !== 'string' || email.length > 254) {
    return false;
  }
  // Manifest contacts require a domain with a TLD. Signup also accepts local addresses.
  const at = email.lastIndexOf('@');
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  if (at < 1 || at > 64 || !isEmailDomain(domain)) {
    return false;
  }
  return (
    /^"(?:[^"\\\r\n]|\\[^\r\n])+"$/.test(local) ||
    local.split('.').every((part) => /^[\p{L}\p{M}\p{N}!#$%&'*+/=?^_`{|}~-]+$/u.test(part))
  );
}

export function extractFileName(url: string): string {
  return url.substring(url.lastIndexOf('/') + 1);
}

// Legacy Edge support for file downloads
interface NavigatorWithMSSaveBlob extends Navigator {
  msSaveBlob?: (blob: Blob, fileName: string) => boolean;
}

function blobToFile(blob: Blob, fileName: string): File {
  // Create a proper File object by extending the Blob with File properties
  const fileProperties = {
    lastModified: Date.now(),
    name: fileName,
  };

  // Use Object.assign to copy properties while maintaining the Blob prototype
  return Object.assign(blob, fileProperties) as File;
}

export function downloadFile(fileStream: Blob, fileName: string): void {
  let file: File;
  // File constructor is not supported by Edge
  // https://developer.mozilla.org/en-US/docs/Web/API/File#Browser_compatibility
  const nav = navigator as NavigatorWithMSSaveBlob;
  if (nav.msSaveBlob) {
    // Detect if Edge
    file = blobToFile(new Blob([fileStream], { type: 'application/octet-stream' }), fileName);
  } else {
    file = new File([fileStream], fileName, {
      type: 'application/octet-stream',
      lastModified: Date.now(),
    });
  }

  const objectURL = URL.createObjectURL(file);
  const fileLink = document.createElement('a');
  fileLink.href = objectURL;
  fileLink.download = fileName;

  // Skip actual download in test environment to avoid JSDOM navigation error
  // Check if we're in a test environment (JSDOM)
  const isTestEnvironment =
    (typeof window !== 'undefined' &&
      window.navigator &&
      window.navigator.userAgent &&
      window.navigator.userAgent.includes('Node.js')) ||
    window.navigator.userAgent.includes('jsdom');

  if (!isTestEnvironment) {
    // Without appending to an HTML Element, download dialog does not show up on Firefox
    // https://github.com/verdaccio/ui/issues/119
    document.documentElement.appendChild(fileLink);
    fileLink.click();
    // firefox requires remove the object url
    setTimeout(() => {
      URL.revokeObjectURL(objectURL);
      document.documentElement.removeChild(fileLink);
    }, 150);
  } else {
    // In test environment, just clean up without triggering navigation
    setTimeout(() => {
      URL.revokeObjectURL(objectURL);
    }, 150);
  }
}
