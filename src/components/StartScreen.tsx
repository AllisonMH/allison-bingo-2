interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative flex min-h-full items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute -left-14 top-8 h-52 w-52 rounded-full bg-emerald-300/40 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -right-20 bottom-4 h-64 w-64 rounded-full bg-cyan-300/35 blur-3xl animate-float-fast" />

      <div className="glass-panel-strong glow-ring relative z-10 w-full max-w-md rounded-3xl px-6 py-8 text-center sm:px-8 sm:py-10">
        <p className="glass-chip mx-auto mb-4 inline-flex rounded-full px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-accent">
          Social Game Night
        </p>
        <h1 className="neon-title text-5xl font-extrabold leading-tight sm:text-6xl">
          Bingo Mixer
        </h1>
        <p className="mx-auto mt-3 max-w-xs text-base font-medium text-ink-soft sm:text-lg">
          Move fast, meet people, and chase your first line before anyone else.
        </p>

        <div className="glass-panel mt-8 rounded-2xl p-5 text-left sm:p-6">
          <h2 className="font-display mb-3 text-lg font-bold tracking-tight text-ink">
            How to play
          </h2>
          <ul className="space-y-2.5 text-sm font-medium text-ink-soft sm:text-[0.95rem]">
            <li>Find people who match the prompts on your card</li>
            <li>Tap each square when you confirm a real match</li>
            <li>Complete 5 in a row and trigger the celebration</li>
          </ul>
        </div>

        <button
          onClick={onStart}
          className="mt-8 w-full rounded-2xl border border-emerald-700/40 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 px-8 py-4 text-lg font-extrabold tracking-wide text-white shadow-[0_16px_28px_rgba(5,150,105,0.38)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
        >
          Start The Hunt
        </button>

        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800/80">
          Best on mobile and in-person groups
        </p>
      </div>
    </div>
  );
}
