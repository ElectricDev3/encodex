import { type Result, ok, fail } from "./types";

export interface UrlEncodePair {
  component: string;
  full: string;
}

/**
 * Codifica con ambas funciones nativas para poder mostrar la diferencia real:
 * encodeURIComponent escapa TODOS los caracteres reservados de URL (incluyendo
 * & ? / : etc.), pensado para un valor individual (ej. un parámetro de query).
 * encodeURI asume que el texto ya es una URL completa y NO escapa los
 * caracteres que separan sus partes (: / ? # & =), solo los inválidos.
 */
export function encodeUrlText(text: string): UrlEncodePair {
  return {
    component: encodeURIComponent(text),
    full: encodeURI(text),
  };
}

export function decodeUrlComponent(text: string): Result<string> {
  try {
    return ok(decodeURIComponent(text));
  } catch {
    return fail("Secuencia % inválida o incompleta: no se puede decodificar.", "");
  }
}

export function decodeUrlFull(text: string): Result<string> {
  try {
    return ok(decodeURI(text));
  } catch {
    return fail("Secuencia % inválida o incompleta: no se puede decodificar.", "");
  }
}
