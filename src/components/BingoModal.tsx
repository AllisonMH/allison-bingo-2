interface BingoModalProps {
  onDismiss: () => void;
}

export function BingoModal({ onDismiss }: BingoModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-emerald-950/60 via-teal-950/45 to-cyan-950/55 p-4 backdrop-blur-[3px]">
      <div className="glass-panel-strong w-full max-w-sm rounded-3xl p-6 text-center shadow-[0_28px_70px_rgba(5,46,36,0.48)] animate-[modal-rise_0.45s_ease-out] sm:p-8">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-3xl shadow-[0_14px_32px_rgba(16,185,129,0.44)]">
          ✨
        </div>
        <h2 className="font-display neon-title mb-2 text-4xl font-extrabold">BINGO</h2>
        <p className="mb-2 text-sm font-extrabold uppercase tracking-[0.16em] text-emerald-900/85">
          Line secured
        </p>
        <p className="mb-6 text-sm font-semibold text-ink-soft sm:text-base">
          You sparked a winning line. Keep the momentum and fill the rest of your card.
        </p>

        <button
          onClick={onDismiss}
          className="w-full rounded-2xl border border-emerald-700/40 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 px-6 py-3 text-base font-extrabold text-white shadow-[0_14px_26px_rgba(13,148,136,0.35)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
        >
          Keep Playing
        </button>
      </div>
    </div>
  );
}
