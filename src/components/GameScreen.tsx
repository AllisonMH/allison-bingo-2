import type { BingoSquareData } from '../types';
import { BingoBoard } from './BingoBoard';

interface GameScreenProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  hasBingo: boolean;
  onSquareClick: (squareId: number) => void;
  onReset: () => void;
}

export function GameScreen({
  board,
  winningSquareIds,
  hasBingo,
  onSquareClick,
  onReset,
}: GameScreenProps) {
  const playableSquares = board.filter((square) => !square.isFreeSpace).length;
  const markedSquares = board.filter((square) => square.isMarked && !square.isFreeSpace).length;
  const progress = playableSquares > 0 ? Math.round((markedSquares / playableSquares) * 100) : 0;

  return (
    <div className="relative flex min-h-full flex-col px-3 pb-3 pt-4 sm:px-6 sm:pt-6">
      <header className="glass-panel mb-3 flex items-center justify-between rounded-2xl px-3 py-3 sm:px-4">
        <button
          onClick={onReset}
          className="rounded-xl border border-teal-700/20 bg-white/45 px-3 py-1.5 text-sm font-semibold text-accent shadow-sm transition-colors hover:bg-white/65 active:bg-white/80"
        >
          ← Back
        </button>

        <div className="text-center">
          <p className="font-display text-lg font-bold tracking-tight text-ink">Bingo Mixer</p>
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">Live Round</p>
        </div>

        <div className="glass-chip min-w-16 rounded-xl px-2 py-1 text-center text-xs font-extrabold text-accent">
          {progress}%
        </div>
      </header>

      <div className="glass-panel mb-3 rounded-2xl px-4 py-3">
        <p className="text-sm font-semibold text-ink-soft">
          Tap a square after you confirm a real match with someone in the room.
        </p>
        <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-emerald-800/80">
          Marked {markedSquares}/{playableSquares} squares
        </p>
      </div>

      {hasBingo && (
        <div className="mb-3 rounded-2xl border border-emerald-700/35 bg-gradient-to-r from-emerald-500/28 via-teal-400/26 to-cyan-300/28 px-4 py-3 text-center shadow-[0_14px_28px_rgba(16,185,129,0.2)]">
          <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-emerald-900">
            Bingo unlocked
          </p>
          <p className="text-sm font-semibold text-emerald-900/85">Your line is glowing. Keep meeting people.</p>
        </div>
      )}

      <div className="flex flex-1 items-center justify-center">
        <BingoBoard
          board={board}
          winningSquareIds={winningSquareIds}
          onSquareClick={onSquareClick}
        />
      </div>
    </div>
  );
}
