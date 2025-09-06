# Node.js Console Chess

A simple, **console-based chess** game in Node.js that supports:

- Printing the board
- Entering moves like `1,3 2,3` **or** `b2,b3`
- Turn enforcement (White then Black)
- Move legality for standard piece rules
- Auto-queen promotion for pawns on reaching the last rank
- Game ends when a **king is captured**
- Jest unit tests (board init, valid/invalid moves, win condition)

## Requirements

- Node.js 18+
- npm

## Install & Run

```bash
# 1) Install dependencies
npm install

# 2) Start the game
npm start
```

You should see the board and a prompt like:

```
[White] Move:
```

## Input Format

You can enter moves in either **numeric** or **alphanumeric** formats:

- **Numeric:** `start_row,start_col end_row,end_col`  
  Example: `1,3 2,3`

  - Rows: `1` (bottom) → `8` (top)
  - Columns: `1` → `8`

- **Alphanumeric:** `b2,b3`
  Files `a..h` map to columns `1..8`, ranks `1..8` map bottom-to-top.

Examples:

```
e2,e4
g1,e2
b7,b5
a2,a4
```

Type `help` to see instructions again, `board` to reprint the current board, or `quit` to exit.

## Rules Implemented

- Legal movement for **Pawn, Rook, Knight, Bishop, Queen, King**
- Pawns move forward (White up the board, Black down), double-step from the starting rank if clear, diagonal captures only
- Sliding pieces (Bishop/Rook/Queen) require a clear path
- No capturing your own pieces
- **Turn-based**: You may only move your own color on your turn
- **Promotion**: Pawn auto-promotes to a Queen upon reaching the last rank
- **Win**: The game ends when a **king is captured**

> Not implemented: check/checkmate detection, castling, en passant, fifty-move rule, repetition, clocks.

## Running Tests

```bash
npm test
```

This runs Jest tests that check:

- Board initialization (kings present, 16 pieces each side)
- Valid and invalid moves for multiple piece types
- Win condition via king capture

## Notes

- Internally, the board is an 8×8 matrix. Row `0` is the **top** (rank 8) and row `7` is the **bottom** (rank 1). This matches the printed board that labels ranks 8→1.
- White pieces render as uppercase letters (`P,R,N,B,Q,K`), Black as lowercase.
- Coordinates shown on the borders (`a..h`, `1..8`) match common chess notation.

Enjoy!
