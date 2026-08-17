import { md5Hex } from "./md5";

export interface HashResults {
  md5: string;
  sha1: string;
  sha256: string;
}

function bufferToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function isSubtleCryptoAvailable(): boolean {
  return typeof crypto !== "undefined" && typeof crypto.subtle !== "undefined";
}

/**
 * SHA-1 y SHA-256 vienen directo de Web Crypto (crypto.subtle.digest) — no
 * son reimplementaciones. MD5 no existe en Web Crypto, así que usa la
 * implementación manual de ./md5 (ver ese archivo para el porqué).
 */
export async function computeHashes(text: string): Promise<HashResults> {
  const bytes = new TextEncoder().encode(text);
  const md5 = md5Hex(bytes);

  if (!isSubtleCryptoAvailable()) {
    return { md5, sha1: "", sha256: "" };
  }

  const [sha1Buf, sha256Buf] = await Promise.all([
    crypto.subtle.digest("SHA-1", bytes),
    crypto.subtle.digest("SHA-256", bytes),
  ]);

  return {
    md5,
    sha1: bufferToHex(sha1Buf),
    sha256: bufferToHex(sha256Buf),
  };
}
