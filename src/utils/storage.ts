// Web-compatible storage utility to replace AsyncStorage
// Uses localStorage by default, falls back to sessionStorage if localStorage is not available

class WebStorage {
  private storage: Storage;

  constructor() {
    // Try to use localStorage, fall back to sessionStorage if localStorage is not available
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        this.storage = window.localStorage;
      } else if (typeof window !== 'undefined' && window.sessionStorage) {
        this.storage = window.sessionStorage;
      } else {
        throw new Error('No storage available');
      }
    } catch {
      // Fallback to sessionStorage or create a mock storage
      if (typeof window !== 'undefined' && window.sessionStorage) {
        this.storage = window.sessionStorage;
      } else {
        // Mock storage for SSR
        this.storage = {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
          clear: () => {},
          key: () => null,
          length: 0,
        };
      }
    }
  }

  async getItem(key: string): Promise<string | null> {
    try {
      return this.storage.getItem(key);
    } catch (error) {
      console.warn('Failed to get item from storage:', error);
      return null;
    }
  }

  async setItem(key: string, value: string): Promise<void> {
    try {
      this.storage.setItem(key, value);
    } catch (error) {
      console.warn('Failed to set item in storage:', error);
    }
  }

  async removeItem(key: string): Promise<void> {
    try {
      this.storage.removeItem(key);
    } catch (error) {
      console.warn('Failed to remove item from storage:', error);
    }
  }

  async clear(): Promise<void> {
    try {
      this.storage.clear();
    } catch (error) {
      console.warn('Failed to clear storage:', error);
    }
  }
}

// Export a singleton instance
export const webStorage = new WebStorage();

// Export individual methods for convenience
export const getItem = (key: string) => webStorage.getItem(key);
export const setItem = (key: string, value: string) => webStorage.setItem(key, value);
export const removeItem = (key: string) => webStorage.removeItem(key);
export const clear = () => webStorage.clear();
