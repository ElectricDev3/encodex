export interface Result<T> {
  ok: boolean;
  value: T;
  error?: string;
}

export function ok<T>(value: T): Result<T> {
  return { ok: true, value };
}

export function fail<T>(error: string, empty: T): Result<T> {
  return { ok: false, value: empty, error };
}
