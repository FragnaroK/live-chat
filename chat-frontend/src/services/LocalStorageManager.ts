export default class LocalStorageManager {
    constructor(private readonly key: string) {}
  
    getItem<T>(): T | null {
      const item = localStorage.getItem(this.key);
      return item ? JSON.parse(item) : null;
    }
  
    setItem<T>(data: T): void {
      localStorage.setItem(this.key, JSON.stringify(data));
    }
  
    removeItem(): void {
      localStorage.removeItem(this.key);
    }
  }