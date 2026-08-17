export type LedState = "idle" | "ok" | "error";

const STYLES: Record<LedState, { color: string; label: string; glow: boolean }> = {
  idle: { color: "var(--ash)", label: "en espera", glow: false },
  ok: { color: "var(--cyan)", label: "válido", glow: true },
  error: { color: "var(--alarm)", label: "error", glow: false },
};

export default function StatusLed({ state }: { state: LedState }) {
  const s = STYLES[state];
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-ash">
      <span
        className={`inline-block h-1.5 w-1.5 rounded-full ${s.glow ? "led-live" : ""}`}
        style={{
          background: s.color,
          boxShadow: s.glow ? `0 0 6px ${s.color}` : "none",
        }}
        aria-hidden="true"
      />
      {s.label}
    </span>
  );
}
