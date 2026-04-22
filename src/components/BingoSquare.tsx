import type { BingoSquareData } from '../types';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const baseClasses =
    'group relative flex min-h-[60px] items-center justify-center rounded-xl border p-1.5 text-center text-[0.64rem] leading-tight shadow-[0_8px_14px_rgba(12,74,110,0.08)] transition-all duration-200 select-none sm:min-h-[72px] sm:text-[0.69rem]';

  const stateClasses = square.isMarked
    ? isWinning
      ? 'border-emerald-700/65 bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 text-emerald-950 ring-2 ring-emerald-500/65 shadow-[0_10px_26px_rgba(16,185,129,0.3)]'
      : 'border-emerald-700/50 bg-gradient-to-br from-emerald-100/95 to-teal-100/90 text-emerald-900 shadow-[0_10px_20px_rgba(5,150,105,0.2)]'
    : 'border-white/70 bg-gradient-to-br from-white/88 via-white/70 to-cyan-100/68 text-slate-700 hover:-translate-y-0.5 hover:border-teal-400/45 hover:text-ink active:translate-y-0 active:bg-white/95';

  const freeSpaceClasses = square.isFreeSpace
    ? 'border-teal-700/55 bg-gradient-to-br from-teal-200/95 via-emerald-200/92 to-cyan-200/90 text-emerald-950 font-extrabold text-[0.7rem] ring-2 ring-teal-500/35 sm:text-[0.78rem]'
    : '';

  return (
    <button
      onClick={onClick}
      disabled={square.isFreeSpace}
      className={`${baseClasses} ${stateClasses} ${freeSpaceClasses}`}
      aria-pressed={square.isMarked}
      aria-label={square.isFreeSpace ? 'Free space' : square.text}
    >
      <span className="wrap-break-word hyphens-auto font-bold">{square.text}</span>
      {square.isMarked && !square.isFreeSpace && (
        <span className="absolute right-1 top-1 rounded-full bg-emerald-600 px-1.5 py-0.5 text-[0.55rem] font-black uppercase tracking-wide text-white shadow-sm">
          Hit
        </span>
      )}
      {isWinning && !square.isFreeSpace && (
        <span className="pointer-events-none absolute inset-0 rounded-xl border border-emerald-500/60" />
      )}
    </button>
  );
}
