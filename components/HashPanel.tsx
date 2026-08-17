"use client";

import { useEffect, useRef, useState } from "react";
import { InputField } from "./TextField";
import CopyButton from "./CopyButton";
import { computeHashes, isSubtleCryptoAvailable, type HashResults } from "@/lib/hash";

function HashRow({
  label,
  value,
  idle,
  computing,
  accent,
  note,
}: {
  label: string;
  value: string;
  idle: boolean;
  computing: boolean;
  accent: "amber" | "cyan";
  note: string;
}) {
  return (
    <div className="border border-wire bg-void-2">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-wire px-4 py-2">
        <span
          className="text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: accent === "cyan" ? "var(--cyan)" : "var(--amber)" }}
        >
          {label}
        </span>
        <CopyButton value={value} disabled={idle || !value} />
      </div>
      <div className="px-4 py-3">
        <p className="min-h-[1.25em] break-all font-mono text-[13px] text-ink">
          {idle ? (
            <span className="text-ash">esperando texto…</span>
          ) : value ? (
            value
          ) : (
            <span className="text-ash">{computing ? "calculando…" : "—"}</span>
          )}
        </p>
      </div>
      <p className="border-t border-wire px-4 py-2 text-[11px] leading-relaxed text-ash">{note}</p>
    </div>
  );
}

const EMPTY_HASHES: HashResults & { forInput: string } = {
  md5: "",
  sha1: "",
  sha256: "",
  forInput: "",
};

export default function HashPanel() {
  const [input, setInput] = useState("");
  const [hashes, setHashes] = useState<HashResults & { forInput: string }>(EMPTY_HASHES);
  const [subtleAvailable] = useState(() => isSubtleCryptoAvailable());
  const requestId = useRef(0);

  // Efecto = suscripción a un temporizador externo (debounce) + una promesa;
  // setState solo ocurre dentro de esas callbacks, nunca de forma síncrona
  // en el cuerpo del efecto, para evitar renders en cascada.
  useEffect(() => {
    if (input === "") return;
    const id = ++requestId.current;
    const timer = window.setTimeout(() => {
      computeHashes(input).then((result) => {
        if (requestId.current === id) {
          setHashes({ ...result, forInput: input });
        }
      });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [input]);

  const idle = input === "";
  const computing = !idle && hashes.forInput !== input;
  const display = idle ? EMPTY_HASHES : hashes;
  const byteLength = new TextEncoder().encode(input).length;

  return (
    <div className="flex flex-col gap-4">
      <InputField
        label="entrada"
        value={input}
        onChange={setInput}
        placeholder="Escribe o pega el texto a hashear…"
      />
      <p className="text-xs text-ash">
        {byteLength} bytes UTF-8{computing ? " · calculando…" : ""}
      </p>

      <div className="flex flex-col gap-3">
        <HashRow
          label="SHA-256"
          value={display.sha256}
          idle={idle}
          computing={computing}
          accent="cyan"
          note="Nativo de Web Crypto (crypto.subtle.digest) — no es una reimplementación. Estándar recomendado hoy para integridad y checksums."
        />
        <HashRow
          label="SHA-1"
          value={display.sha1}
          idle={idle}
          computing={computing}
          accent="cyan"
          note="También nativo de Web Crypto. Ya no se considera seguro contra colisiones deliberadas; se ofrece por compatibilidad con sistemas que aún lo usan."
        />
        <HashRow
          label="MD5"
          value={display.md5}
          idle={idle}
          computing={computing}
          accent="amber"
          note="Web Crypto no incluye MD5 — los navegadores lo excluyen a propósito por ser criptográficamente roto. Este valor se calcula con una implementación propia de RFC 1321 (lib/md5.ts), verificada contra los vectores de prueba oficiales; no sirve para nada que dependa de seguridad, solo para checksums o compatibilidad con sistemas legados."
        />
      </div>

      {!subtleAvailable && (
        <p className="text-xs text-alarm">
          Este navegador no expone Web Crypto (crypto.subtle) en este contexto, así que SHA-1 y
          SHA-256 no se pueden calcular aquí. Encodex necesita un contexto seguro (HTTPS o
          localhost).
        </p>
      )}
    </div>
  );
}
