class InMemoryStorage {
  private store: Record<string, string> = {};

  getItem(key: string): string | null {
    return key in this.store ? this.store[key] : null;
  }

  setItem(key: string, value: string): void {
    this.store[key] = value;
  }

  removeItem(key: string): void {
    delete this.store[key];
  }

  clear(): void {
    this.store = {};
  }
}

let isStorageAvailable = false;
try {
  if (typeof window !== "undefined" && window.localStorage) {
    const testKey = "__storage_test__";
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    isStorageAvailable = true;
  }
} catch (e) {
  isStorageAvailable = false;
}

const fallbackStore = new InMemoryStorage();

export const safeStorage = {
  getItem(key: string): string | null {
    if (!isStorageAvailable) return fallbackStore.getItem(key);
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return fallbackStore.getItem(key);
    }
  },

  setItem(key: string, value: string): void {
    if (!isStorageAvailable) {
      fallbackStore.setItem(key, value);
      return;
    }
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      fallbackStore.setItem(key, value);
    }
  },

  removeItem(key: string): void {
    if (!isStorageAvailable) {
      fallbackStore.removeItem(key);
      return;
    }
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      fallbackStore.removeItem(key);
    }
  }
};

export const localStorage = safeStorage;

