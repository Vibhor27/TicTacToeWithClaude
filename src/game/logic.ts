// Pure game logic: no React here, so it is easy to read and test.

export type Player = 'X' | 'O';
export type Cell = Player | null;
export type Board = Cell[]; // 9 cells, indexed 0-8 left-to-right, top-to-bottom

export const EMPTY_BOARD: Board = Array(9).fill(null);

const LINES: [number, number, number][] = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

export interface Winner {
  player: Player;
  line: [number, number, number];
}

export function findWinner(board: Board): Winner | null {
  for (const line of LINES) {
    const [a, b, c] = line;
    const p = board[a];
    if (p && p === board[b] && p === board[c]) {
      return { player: p, line };
    }
  }
  return null;
}

export function isDraw(board: Board): boolean {
  return !findWinner(board) && board.every((cell) => cell !== null);
}

export function nextPlayer(board: Board): Player {
  const filled = board.filter(Boolean).length;
  return filled % 2 === 0 ? 'X' : 'O';
}
