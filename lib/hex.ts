import { type Result, ok, fail } from "./types";

export function textToHex(text: string, uppercase: boolean): string {
  const bytes = new TextEncoder().encode(text);
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join(" ");
  return uppercase ? hex.toUpperCase() : hex;
}

export function hexToText(input: string): Result<string> {
  const compact = input.trim().replace(/0x/gi, "").replace(/[\s,:-]+/g, "");
  if (compact === "") return ok("");
  if (!/^[0-9a-fA-F]*$/.test(compact)) {
    return fail("Contiene caracteres que no son hexadecimales (0-9, a-f).", "");
  }
  if (compact.length % 2 !== 0) {
    return fail("Número impar de dígitos: falta un carácter para completar un byte.", "");
  }
  const bytes = new Uint8Array(compact.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(compact.slice(i * 2, i * 2 + 2), 16);
  }
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return ok(text);
  } catch {
    return fail("Los bytes no forman texto UTF-8 válido.", "");
  }
}
