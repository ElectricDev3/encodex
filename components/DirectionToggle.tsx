"use client";

export type Direction = "encode" | "decode";

export default function DirectionToggle({
  value,
  onChange,
  onSwap,
}: {
  value: Direction;
  onChange: (d: Direction) => void;
  onSwap?: () => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="inline-flex rounded-full border border-wire p-0.5" role="tablist" aria-label="Dirección">
        {(["encode", "decode"] as Direction[]).map((d) => {
          const isActive = value === d;
          return (
            <button
              key={d}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(d)}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors"
              style={{
                background: isActive ? "var(--amber)" : "transparent",
                color: isActive ? "var(--void)" : "var(--ash)",
              }}
            >
              {d === "encode" ? "Codificar" : "Decodificar"}
            </button>
          );
        })}
      </div>
      {onSwap && (
        <button
          type="button"
          onClick={onSwap}
          title="Intercambiar entrada y salida"
          aria-label="Intercambiar entrada y salida"
          className="flex h-7 w-7 items-center justify-center rounded-full border border-wire text-ash transition-colors hover:border-cyan hover:text-cyan"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M2 5.5H12.5M12.5 5.5L9.5 2.5M12.5 5.5L9.5 8.5M14 10.5H3.5M3.5 10.5L6.5 7.5M3.5 10.5L6.5 13.5"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
