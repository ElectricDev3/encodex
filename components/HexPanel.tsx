"use client";

import { useState } from "react";
import { InputField, OutputField } from "./TextField";
import DirectionToggle, { type Direction } from "./DirectionToggle";
import { hexToText, textToHex } from "@/lib/hex";
import type { Result } from "@/lib/types";

export default function HexPanel() {
  const [direction, setDirection] = useState<Direction>("encode");
  const [input, setInput] = useState("");
  const [uppercase, setUppercase] = useState(false);

  const idle = input.trim() === "";
  const output: Result<string> =
    direction === "encode" ? { ok: true, value: textToHex(input, uppercase) } : hexToText(input);
  const ledState = idle ? "idle" : output.ok ? "ok" : "error";

  function handleSwap() {
    if (output.ok && output.value) {
      setInput(output.value);
      setDirection(direction === "encode" ? "decode" : "encode");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DirectionToggle value={direction} onChange={setDirection} onSwap={handleSwap} />
        {direction === "encode" && (
          <label className="flex items-center gap-2 text-xs uppercase tracking-wider text-ash">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="accent-amber"
            />
            mayúsculas
          </label>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <InputField
          label="entrada"
          value={input}
          onChange={setInput}
          placeholder={
            direction === "encode"
              ? "Escribe o pega texto…"
              : "Pega bytes en hex: 48 65 6c 6c 6f…"
          }
        />
        <OutputField
          label={direction === "encode" ? "hexadecimal" : "texto"}
          value={output.value}
          ledState={ledState}
          errorMessage={!output.ok ? output.error : undefined}
          placeholder="El resultado aparece aquí en tiempo real."
        />
      </div>
    </div>
  );
}
