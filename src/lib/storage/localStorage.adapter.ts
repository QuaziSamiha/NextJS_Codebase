import { IStorageAdapter } from "./storage.interface";

export class LocalStorageAdapter<T> implements IStorageAdapter<T> {
  constructor(
    private readonly key: string,
    private readonly changeEvent: string,
  ) {}

  read(): T[] {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(this.key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }

  write(items: T[]): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(this.key, JSON.stringify(items));
      window.dispatchEvent(new CustomEvent(this.changeEvent));
    } catch (error) {
      //* QUOTA EXCEEDED — STORAGE IS FULL. EVENT IS NOT DISPATCHED SO LISTENERS
      //* DO NOT RECEIVE A STALE STATE UPDATE AS IF THE WRITE SUCCEEDED.
      if (
        error instanceof DOMException &&
        (error.name === "QuotaExceededError" ||
          error.name === "NS_ERROR_DOM_QUOTA_REACHED")
      ) {
        console.warn(
          `[LocalStorageAdapter] Storage quota exceeded for key "${this.key}". Write skipped.`,
        );
        return;
      }
      throw error;
    }
  }

  get eventName(): string {
    return this.changeEvent;
  }
}
