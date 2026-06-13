export interface IStorageAdapter<T> {
  read(): T[];
  write(items: T[]): void;
  readonly eventName: string;
}
