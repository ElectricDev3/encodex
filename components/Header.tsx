function Mark() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path
        d="M11 8L4 15L11 22"
        stroke="var(--amber)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 8L26 15L19 22"
        stroke="var(--amber)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="10.5" r="1.6" fill="var(--cyan)" />
      <circle className="led-live" cx="15" cy="15" r="1.6" fill="var(--amber)" />
      <circle cx="15" cy="19.5" r="1.6" fill="var(--cyan)" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="border-b border-wire">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Mark />
          <div>
            <h1 className="font-mono text-xl font-bold tracking-[0.08em] text-ink">ENCODEX</h1>
            <p className="text-xs text-ash">texto crudo, transformado — Base64 · URL · hex · hashes</p>
          </div>
        </div>
        <p className="max-w-xs text-xs leading-relaxed text-ash sm:text-right">
          100% en tu navegador. Nada de lo que escribes sale de esta pestaña.
        </p>
      </div>
    </header>
  );
}
