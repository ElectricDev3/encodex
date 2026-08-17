import type { ChangeEvent } from "react";
import CopyButton from "./CopyButton";
import StatusLed, { type LedState } from "./StatusLed";

const baseTextareaClass =
  "w-full flex-1 resize-none bg-transparent px-4 py-3 font-mono text-[13px] leading-relaxed text-ink placeholder:text-ash/60 focus:outline-none";

export function InputField({
  label,
  value,
  onChange,
  placeholder,
  charCount,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  charCount?: number;
}) {
  return (
    <div className="punchtexture flex min-h-[200px] flex-1 flex-col border border-wire bg-void-2">
      <div className="flex items-center justify-between border-b border-wire px-4 py-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ash">
          {label}
        </span>
        <span className="text-[11px] text-ash">{charCount ?? value.length} car.</span>
      </div>
      <textarea
        value={value}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
        placeholder={placeholder}
        spellCheck={false}
        className={baseTextareaClass}
      />
    </div>
  );
}

export function OutputField({
  label,
  value,
  placeholder,
  ledState,
  errorMessage,
  charCount,
  accent = "amber",
}: {
  label: string;
  value: string;
  placeholder?: string;
  ledState: LedState;
  errorMessage?: string;
  charCount?: number;
  accent?: "amber" | "cyan";
}) {
  return (
    <div
      className="flex min-h-[200px] flex-1 flex-col border bg-void-2"
      style={{ borderColor: ledState === "error" ? "var(--alarm)" : "var(--wire)" }}
    >
      <div className="flex items-center justify-between border-b border-wire px-4 py-2">
        <span
          className="text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: accent === "cyan" ? "var(--cyan)" : "var(--amber)" }}
        >
          {label}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-ash">{charCount ?? value.length} car.</span>
          <StatusLed state={ledState} />
        </div>
      </div>
      <textarea
        key={ledState === "error" ? "err" : "ok"}
        readOnly
        value={ledState === "error" ? "" : value}
        placeholder={ledState === "error" ? errorMessage : placeholder}
        spellCheck={false}
        className={`${baseTextareaClass} ${ledState === "error" ? "placeholder:text-alarm" : ""}`}
      />
      <div className="flex justify-end border-t border-wire px-3 py-2">
        <CopyButton value={value} disabled={ledState === "error" || !value} />
      </div>
    </div>
  );
}
