"use client";

import { useState } from "react";
import { InputField, OutputField } from "./TextField";
import DirectionToggle, { type Direction } from "./DirectionToggle";
import { decodeUrlComponent, decodeUrlFull, encodeUrlText } from "@/lib/url";

export default function UrlPanel() {
  const [direction, setDirection] = useState<Direction>("encode");
  const [input, setInput] = useState("");

  const idle = input.trim() === "";
  const encoded = encodeUrlText(input);
  const decodedComponent = decodeUrlComponent(input);
  const decodedFull = decodeUrlFull(input);

  function handleSwap() {
    if (direction === "encode") {
      setInput(encoded.component);
      setDirection("decode");
    } else if (decodedComponent.ok) {
      setInput(decodedComponent.value);
      setDirection("encode");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <DirectionToggle value={direction} onChange={setDirection} onSwap={handleSwap} />

      <div className="grid gap-4 md:grid-cols-2">
        <InputField
          label="entrada"
          value={input}
          onChange={setInput}
          placeholder={
            direction === "encode"
              ? "Escribe texto o una URL…"
              : "Pega una cadena con secuencias %XX…"
          }
        />

        <div className="flex flex-col gap-4">
          {direction === "encode" ? (
            <>
              <OutputField
                label="encodeURIComponent()"
                value={encoded.component}
                ledState={idle ? "idle" : "ok"}
                accent="amber"
                placeholder="Para un valor individual: parámetro, segmento, etc."
              />
              <OutputField
                label="encodeURI()"
                value={encoded.full}
                ledState={idle ? "idle" : "ok"}
                accent="cyan"
                placeholder="Para una URL completa: no escapa : / ? # & ="
              />
            </>
          ) : (
            <>
              <OutputField
                label="decodeURIComponent()"
                value={decodedComponent.value}
                ledState={idle ? "idle" : decodedComponent.ok ? "ok" : "error"}
                errorMessage={decodedComponent.error}
                accent="amber"
              />
              <OutputField
                label="decodeURI()"
                value={decodedFull.value}
                ledState={idle ? "idle" : decodedFull.ok ? "ok" : "error"}
                errorMessage={decodedFull.error}
                accent="cyan"
              />
            </>
          )}
        </div>
      </div>

      <p className="max-w-2xl text-xs leading-relaxed text-ash">
        <strong className="text-ink">La diferencia real: </strong>
        <code className="text-amber">encodeURIComponent</code> escapa todo carácter reservado
        (incluyendo <code>&amp; ? / : @ = +</code>) — úsala para un solo valor, como un parámetro
        de búsqueda. <code className="text-cyan">encodeURI</code> asume que ya tienes una URL
        completa y deja intactos los caracteres que la estructuran (
        <code>: / ? # &amp; =</code>) para no romperla — úsala solo sobre una URL entera, nunca
        sobre un fragmento suelto.
      </p>
    </div>
  );
}
