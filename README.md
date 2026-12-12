# Tic-Tac-Toe

A two-player tic-tac-toe game built with **React** and **TypeScript**, using **Vite**.

## Features
- Take turns as X and O
- Winning line is highlighted
- Running scoreboard (X wins, O wins, draws)
- Undo / redo moves
- Light and dark mode

## Run it locally
```bash
npm install
npm run dev
```
Then open http://localhost:5173.

## Project layout
- `src/game/logic.ts` – pure game rules (winner, draw, whose turn)
- `src/components/` – `Board` and `Square` UI components
- `src/App.tsx` – game state, scoreboard and controls
