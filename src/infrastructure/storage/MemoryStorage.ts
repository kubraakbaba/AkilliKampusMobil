import type { IStorage } from '../../domain/interfaces/IStorage';
import { getSingleton } from '../singleton/getSingleton';

export class MemoryStorage implements IStorage {
  private readonly store = new Map<string, string>();

  static getInstance(): MemoryStorage {
    return getSingleton(MemoryStorage, 'MemoryStorage');
  }

  async getItem(key: string): Promise<string | null> {
    return this.store.get(key) ?? null;
  }

  async setItem(key: string, value: string): Promise<void> {
    this.store.set(key, value);
  }

  async removeItem(key: string): Promise<void> {
    this.store.delete(key);
  }
}
