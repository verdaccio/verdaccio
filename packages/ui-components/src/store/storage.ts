// minimal in-memory stand-in for when localStorage is blocked or unavailable
function createMemoryStorage(): Storage {
  const items = new Map<string, string>();
  return {
    get length() {
      return items.size;
    },
    clear: () => items.clear(),
    getItem: (key) => items.get(key) ?? null,
    key: (index) => [...items.keys()][index] ?? null,
    removeItem: (key) => void items.delete(key),
    setItem: (key, value) => void items.set(key, String(value)),
  };
}

let storage: Storage;
try {
  localStorage.setItem('__TEST__', '');
  localStorage.removeItem('__TEST__');
  storage = localStorage;
} catch {
  // Fall back to memory storage if localStorage is not available
  storage = createMemoryStorage();
}

export function saveAuth(username: string, token: string): void {
  storage.setItem('username', username);
  storage.setItem('token', token);
}

export function clearAuth(): void {
  storage.removeItem('username');
  storage.removeItem('token');
}

export function getAuth(): { username: string | null; token: string | null } {
  return {
    username: storage.getItem('username'),
    token: storage.getItem('token'),
  };
}

export default storage;
