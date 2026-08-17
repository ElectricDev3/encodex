import { type Result, ok, fail } from "./types";

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function encodeTextToBase64(text: string): Result<string> {
  try {
    return ok(bytesToBase64(new TextEncoder().encode(text)));
  } catch {
    return fail("No se pudo codificar el texto a Base64.", "");
  }
}

export function decodeBase64ToText(input: string): Result<string> {
  const compact = input.trim().replace(/\s+/g, "");
  if (compact === "") return ok("");
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(compact) || compact.length % 4 !== 0) {
    return fail("No es Base64 válido: revisa caracteres y el relleno (=).", "");
  }
  try {
    const bytes = base64ToBytes(compact);
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return ok(text);
  } catch {
    return fail("Los bytes decodificados no son texto UTF-8 válido.", "");
  }
}

/** Máximo de tamaño de archivo aceptado para el drop de Base64 (2 MB). */
export const MAX_FILE_BYTES = 2 * 1024 * 1024;

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const idx = result.indexOf(",");
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error("No se pudo leer el archivo."));
    reader.readAsDataURL(file);
  });
}
