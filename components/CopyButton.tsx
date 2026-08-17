"use client";

import { useState } from "react";

export default function CopyButton({
  value,
  disabled,
}: {
  value: string;
  disabled?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // Portapapeles no disponible (permiso denegado o contexto no seguro); no hacemos nada más.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={disabled || !value}
      className="inline-flex items-center gap-1.5 rounded border border-wire px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-ash transition-colors hover:border-amber hover:text-amber disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-wire disabled:hover:text-ash"
    >
      {copied ? (
        <>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M2.5 8.5L6 12L13.5 4"
              stroke="var(--cyan)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span style={{ color: "var(--cyan)" }}>copiado</span>
        </>
      ) : (
        <>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="5.5" y="5.5" width="8" height="9" rx="1" stroke="currentColor" strokeWidth="1.4" />
            <path
              d="M3 10.5V3a1 1 0 0 1 1-1h6.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          copiar
        </>
      )}
    </button>
  );
}
