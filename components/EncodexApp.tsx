"use client";

import { useState } from "react";
import Header from "./Header";
import ModuleNav, { type ModuleId } from "./ModuleNav";
import Base64Panel from "./Base64Panel";
import UrlPanel from "./UrlPanel";
import HexPanel from "./HexPanel";
import HashPanel from "./HashPanel";

const MODULE_INFO: Record<ModuleId, { title: string; description: string }> = {
  base64: {
    title: "Base64",
    description: "Codifica y decodifica texto o archivos pequeños a Base64 estándar.",
  },
  url: {
    title: "Codificación de URL",
    description: "encodeURIComponent y encodeURI, lado a lado, con la diferencia explicada.",
  },
  hex: {
    title: "Hexadecimal",
    description: "Convierte texto a su representación en bytes hexadecimales, y de vuelta.",
  },
  hash: {
    title: "Hashes",
    description: "MD5, SHA-1 y SHA-256 del texto, calculados mientras escribes.",
  },
};

export default function EncodexApp() {
  const [active, setActive] = useState<ModuleId>("base64");
  const info = MODULE_INFO[active];

  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-8">
        <ModuleNav active={active} onSelect={setActive} />

        <div className="flex flex-col gap-1">
          <h2 className="font-mono text-lg font-semibold text-ink">{info.title}</h2>
          <p className="text-sm text-ash">{info.description}</p>
        </div>

        <section>
          {active === "base64" && <Base64Panel />}
          {active === "url" && <UrlPanel />}
          {active === "hex" && <HexPanel />}
          {active === "hash" && <HashPanel />}
        </section>
      </main>
      <footer className="border-t border-wire px-6 py-6 text-center text-xs text-ash">
        <p>
          Encodex — construido por{" "}
          <a
            href="https://github.com/ElectricDev3"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ash underline decoration-wire underline-offset-4 hover:text-amber"
          >
            ElectricDev
          </a>
          . Sin backend: todo corre en tu navegador.
        </p>
      </footer>
    </>
  );
}
