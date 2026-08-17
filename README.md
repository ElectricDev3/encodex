# Encodex (ENProject)

Encodex es un kit de codificación y decodificación para desarrolladores: Base64 (texto y archivos pequeños, incluyendo arrastrar y soltar), codificación/decodificación de URL (`encodeURIComponent`/`decodeURIComponent`, con la diferencia real frente a `encodeURI` explicada y mostrada lado a lado), conversión de texto a hexadecimal y de vuelta, y generación de hashes en vivo (MD5, SHA-1, SHA-256) mientras se escribe. Cada resultado tiene su botón de copiar y un indicador de estado (válido/erróneo) en tiempo real. Es 100% del lado del cliente: nada de lo que se escribe sale del navegador, no hay backend ni claves de API.

Honestidad sobre los hashes: SHA-1 y SHA-256 se calculan con la Web Crypto API nativa del navegador (`crypto.subtle.digest`) — no son reimplementaciones. MD5 **no** existe en Web Crypto (los navegadores lo excluyen a propósito por ser criptográficamente roto), así que para poder ofrecerlo de todas formas se implementó el algoritmo completo a mano en `lib/md5.ts`, siguiendo RFC 1321, y se verificó contra los vectores de prueba oficiales (`MD5("") = d41d8cd98f00b204e9800998ecf8427e`, `MD5("abc") = 900150983cd24fb0d6963f7d28e17f72`, entre otros) antes de integrarlo. No es un valor inventado ni un placeholder — es una implementación real, con la advertencia explícita en la propia interfaz de que MD5 no debe usarse para nada que dependa de seguridad.

## Módulos

- **Base64** — codifica/decodifica texto, o arrastra un archivo pequeño (máx. 2 MB) para codificarlo directamente.
- **URL** — `encodeURIComponent()` y `encodeURI()` calculados en paralelo sobre la misma entrada, para ver la diferencia real en vez de solo leerla.
- **Hexadecimal** — texto a bytes hex y de vuelta, con opción de mayúsculas/minúsculas y detección de errores (longitud impar, caracteres inválidos).
- **Hashes** — MD5, SHA-1 y SHA-256 recalculados con debounce mientras se escribe, cada uno con su nota de procedencia (nativo vs. implementado a mano).

## Stack

Next.js 16 (App Router, Turbopack) + TypeScript + Tailwind CSS v4. Sin dependencias de terceros para la lógica de codificación/hash: todo (Base64, hex, URL encoding, MD5) usa APIs del navegador o código propio.

> Nombre comercial: **Encodex** · Identificador técnico: `ENProject` · Identificador de portafolio: `EN3Prf` · Grado 3 (utilidad)
