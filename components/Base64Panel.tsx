"use client";

import { useCallback, useRef, useState } from "react";
import { InputField, OutputField } from "./TextField";
import DirectionToggle, { type Direction } from "./DirectionToggle";
import {
  decodeBase64ToText,
  encodeTextToBase64,
  fileToBase64,
  MAX_FILE_BYTES,
} from "@/lib/base64";
import type { Result } from "@/lib/types";

interface FileResult {
  name: string;
  size: number;
  base64: string;
}

const MAX_MB = (MAX_FILE_BYTES / 1024 / 1024).toFixed(0);

export default function Base64Panel() {
  const [direction, setDirection] = useState<Direction>("encode");
  const [input, setInput] = useState("");
  const [file, setFile] = useState<FileResult | null>(null);
  const [fileError, setFileError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const result: Result<string> = file
    ? { ok: true, value: file.base64 }
    : direction === "encode"
      ? encodeTextToBase64(input)
      : decodeBase64ToText(input);

  const idle = !file && input.trim() === "";
  const ledState = idle ? "idle" : result.ok ? "ok" : "error";

  function handleInputChange(v: string) {
    setInput(v);
    if (file) setFile(null);
    setFileError("");
  }

  function handleDirectionChange(d: Direction) {
    setDirection(d);
    setFile(null);
  }

  function handleSwap() {
    if (result.ok && result.value) {
      setInput(result.value);
      setFile(null);
      setDirection(direction === "encode" ? "decode" : "encode");
    }
  }

  const handleFiles = useCallback(async (files: FileList | null) => {
    setFileError("");
    const f = files?.[0];
    if (!f) return;
    if (f.size > MAX_FILE_BYTES) {
      setFileError(
        `El archivo pesa ${(f.size / 1024 / 1024).toFixed(2)} MB; el límite para este panel es ${MAX_MB} MB.`,
      );
      return;
    }
    try {
      const base64 = await fileToBase64(f);
      setFile({ name: f.name, size: f.size, base64 });
      setInput("");
      setDirection("encode");
    } catch {
      setFileError("No se pudo leer el archivo.");
    }
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DirectionToggle value={direction} onChange={handleDirectionChange} onSwap={handleSwap} />
        <p className="max-w-sm text-xs text-ash">
          Arrastra un archivo pequeño (máx. {MAX_MB} MB) al panel de entrada, o{" "}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-ash underline decoration-wire underline-offset-2 hover:text-amber"
          >
            elige uno
          </button>
          , para codificarlo a Base64.
        </p>
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      <div
        className="grid gap-4 md:grid-cols-2"
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
      >
        <div className="flex flex-1 flex-col">
          {file ? (
            <div
              className={`punchtexture flex min-h-[200px] flex-1 flex-col items-center justify-center gap-3 border bg-void-2 px-4 text-center ${
                dragOver ? "border-amber" : "border-amber/50"
              }`}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 2h8l4 4v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"
                  stroke="var(--amber)"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <path d="M14 2v4h4" stroke="var(--amber)" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
              <div>
                <p className="text-sm text-ink">{file.name}</p>
                <p className="text-xs text-ash">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button
                type="button"
                onClick={() => setFile(null)}
                className="text-[11px] uppercase tracking-wider text-ash hover:text-alarm"
              >
                quitar archivo
              </button>
            </div>
          ) : (
            <div className={dragOver ? "ring-1 ring-amber" : ""}>
              <InputField
                label="entrada"
                value={input}
                onChange={handleInputChange}
                placeholder={
                  direction === "encode"
                    ? "Escribe o pega texto — o suelta un archivo aquí…"
                    : "Pega Base64 para decodificar…"
                }
              />
            </div>
          )}
          {fileError && <p className="mt-1 text-xs text-alarm">{fileError}</p>}
        </div>

        <OutputField
          label={file ? "base64 del archivo" : direction === "encode" ? "base64" : "texto"}
          value={result.value}
          ledState={ledState}
          errorMessage={!result.ok ? result.error : undefined}
          placeholder="El resultado aparece aquí en tiempo real."
        />
      </div>
    </div>
  );
}
