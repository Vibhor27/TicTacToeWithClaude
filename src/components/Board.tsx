import type { Board as BoardType } from '../game/logic';
import { Square } from './Square';

interface BoardProps {
  board: BoardType;
  winningLine: number[] | null;
  gameOver: boolean;
  onPlay: (index: number) => void;
}

export function Board({ board, winningLine, gameOver, onPlay }: BoardProps) {
  return (
    <div className="board" role="grid" aria-label="Tic-tac-toe board">
      {board.map((value, i) => (
        <Square
          key={i}
          index={i}
          value={value}
          highlight={winningLine?.includes(i) ?? false}
          disabled={gameOver}
          onClick={() => onPlay(i)}
        />
      ))}
    </div>
  );
}
