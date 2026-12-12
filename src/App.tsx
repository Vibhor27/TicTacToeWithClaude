import { useState } from 'react';
import { Board } from './components/Board';
import { EMPTY_BOARD, findWinner, isDraw, nextPlayer } from './game/logic';
import type { Board as BoardType, Player } from './game/logic';

type Score = Record<Player | 'draws', number>;

export default function App() {
  // history[0] is the empty board; each move adds a new board.
  const [history, setHistory] = useState<BoardType[]>([EMPTY_BOARD]);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState<Score>({ X: 0, O: 0, draws: 0 });

  const board = history[step];
  const winner = findWinner(board);
  const draw = isDraw(board);
  const gameOver = winner !== null || draw;
  const current = nextPlayer(board);

  function handlePlay(index: number) {
    if (gameOver || board[index]) return;

    const next = board.slice();
    next[index] = current;
    // Playing after going back in history drops the "future" moves.
    setHistory([...history.slice(0, step + 1), next]);
    setStep(step + 1);

    const w = findWinner(next);
    if (w) setScore((s) => ({ ...s, [w.player]: s[w.player] + 1 }));
    else if (isDraw(next)) setScore((s) => ({ ...s, draws: s.draws + 1 }));
  }

  function newGame() {
    setHistory([EMPTY_BOARD]);
    setStep(0);
  }

  let status: string;
  if (winner) status = `${winner.player} wins!`;
  else if (draw) status = "It's a draw";
  else status = `${current}'s turn`;

  return (
    <main className="app">
      <h1>Tic-Tac-Toe</h1>

      <div className="scoreboard">
        <div className="score score--x"><span>X</span>{score.X}</div>
        <div className="score"><span>Draws</span>{score.draws}</div>
        <div className="score score--o"><span>O</span>{score.O}</div>
      </div>

      <p className={`status ${gameOver ? 'status--over' : ''}`} aria-live="polite">
        {status}
      </p>

      <Board
        board={board}
        winningLine={winner?.line ?? null}
        gameOver={gameOver}
        onPlay={handlePlay}
      />

      <div className="controls">
        <button onClick={() => setStep(step - 1)} disabled={step === 0 || gameOver}>
          Undo
        </button>
        <button className="primary" onClick={newGame}>
          New game
        </button>
        <button onClick={() => setStep(step + 1)} disabled={step === history.length - 1}>
          Redo
        </button>
      </div>
    </main>
  );
}
