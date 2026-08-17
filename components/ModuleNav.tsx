"use client";

export type ModuleId = "base64" | "url" | "hex" | "hash";

const MODULES: { id: ModuleId; code: string; name: string }[] = [
  { id: "base64", code: "B64", name: "Base64" },
  { id: "url", code: "URL", name: "URL" },
  { id: "hex", code: "HEX", name: "Hex" },
  { id: "hash", code: "HASH", name: "Hashes" },
];

/**
 * Elemento de firma visual: "el cable" — una traza horizontal continua que
 * une los cuatro módulos, como un patch panel. El tramo entre el origen y el
 * módulo activo se ilumina en ámbar con una animación de flujo, para reforzar
 * la idea de que los datos "viajan" por un conducto de un formato a otro.
 */
export default function ModuleNav({
  active,
  onSelect,
}: {
  active: ModuleId;
  onSelect: (id: ModuleId) => void;
}) {
  const activeIndex = MODULES.findIndex((m) => m.id === active);

  return (
    <nav aria-label="Módulos de Encodex">
      <div className="relative grid grid-cols-4">
        {/* Traza base (siempre visible, apagada) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
          style={{ background: "var(--wire)" }}
          aria-hidden="true"
        />
        {/* Traza activa animada, del origen hasta el jack activo */}
        <div
          className="wire-active pointer-events-none absolute top-1/2 h-px -translate-y-1/2"
          style={{
            left: 0,
            width: `${((activeIndex + 0.5) / MODULES.length) * 100}%`,
            backgroundImage:
              "repeating-linear-gradient(90deg, var(--amber) 0 6px, transparent 6px 14px)",
          }}
          aria-hidden="true"
        />

        {MODULES.map((m) => {
          const isActive = m.id === active;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelect(m.id)}
              aria-current={isActive ? "true" : undefined}
              className="group relative flex flex-col items-center gap-2.5 py-1 outline-none"
            >
              <span
                className="text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors"
                style={{ color: isActive ? "var(--amber)" : "var(--ash)" }}
              >
                {m.code}
              </span>
              <span
                className={`relative z-10 h-2.5 w-2.5 rounded-full border transition-all ${
                  isActive ? "led-live" : ""
                }`}
                style={{
                  background: isActive ? "var(--amber)" : "var(--void-2)",
                  borderColor: isActive ? "var(--amber)" : "var(--wire)",
                  boxShadow: isActive ? "0 0 8px var(--amber)" : "none",
                }}
                aria-hidden="true"
              />
              <span
                className="hidden text-xs transition-colors sm:block"
                style={{ color: isActive ? "var(--ink)" : "var(--ash)" }}
              >
                {m.name}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
