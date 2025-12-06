# Four-in-a-Row (Connect 4) — React + Vite

A small interactive Connect Four style game built with React and Vite. The app lets two players choose colors, set board dimensions, take turns dropping pieces into a grid, and tracks round winners and persistent player scores.

## Features

- Responsive game board with adjustable width and height (min 4, max 20).
- Two-player local gameplay (players choose colors).
- Gravity-based piece placement (pieces fall to the lowest empty cell in a column).
- Win detection: horizontal, vertical, and diagonal 4-in-a-row.
- Simple persistent scoring across rounds (scores persist until the app is refreshed or reset in code).
- Reset board to start a new round while keeping scores.

## Project structure (important files)

- `index.html` — App entry HTML
- `src/main.jsx` — React entry
- `src/App.jsx` — Top-level app component
- `src/companents/MenuScreen.jsx` — Board settings and game start UI
- `src/companents/Board.jsx` — Game logic and board rendering
- `src/companents/*.css` — Component styles
- `package.json` — Scripts and dependencies


## Run locally

1. Install dependencies

```cmd
npm install
```

2. Start the dev server

```cmd
npm run dev
```

## Gameplay / Usage

1. On the menu screen choose the board width/height (both between 4 and 20) and pick each player's color.
2. Start the game. Players click a cell in the column they want to drop into. The piece will fall to the lowest available cell in that column.
3. Players alternate turns. The UI shows the current player's color and points.
4. When a player connects four pieces in a row (horizontal, vertical, or diagonal) the winner is declared and the round ends.
5. Click Reset to clear the board and start a new round (scores persist across rounds by default in the implementation).
