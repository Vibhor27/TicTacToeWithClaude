import type { Cell } from '../game/logic';

interface SquareProps {
  value: Cell;
  index: number;
  highlight: boolean;
  disabled: boolean;
  onClick: () => void;
}

export function Square({ value, index, highlight, disabled, onClick }: SquareProps) {
  const classes = ['square'];
  if (value) classes.push(value === 'X' ? 'square--x' : 'square--o');
  if (highlight) classes.push('square--win');

  return (
    <button
      className={classes.join(' ')}
      onClick={onClick}
      disabled={disabled || value !== null}
      aria-label={`Square ${index + 1}${value ? `, ${value}` : ', empty'}`}
    >
      {value}
    </button>
  );
}
