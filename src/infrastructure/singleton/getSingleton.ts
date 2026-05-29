type Constructor<T> = new () => T;

const instances = new Map<string, unknown>();

export function getSingleton<T>(ctor: Constructor<T>, key: string): T {
  const existing = instances.get(key);
  if (existing) {
    return existing as T;
  }

  const instance = new ctor();
  instances.set(key, instance);
  return instance;
}
