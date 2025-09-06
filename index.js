const readline = require("readline");
const { Board, parseCoordinate, coordinateToString } = require("./src/chess");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function printHelp() {
  console.log("Enter moves like: 1,3 2,3  OR  b2,b3  (from to)");
  console.log("- Rows are 1 (bottom) to 8 (top). Columns are 1..8 or a..h");
  console.log("- Example: b2,b3 moves the piece from b2 to b3");
  console.log(
    "- Type 'help' to see this again, 'board' to reprint, or 'quit' to exit."
  );
}

function printBoard(board) {
  console.log(board.toString());
}

async function main() {
  const board = new Board();
  console.log("=== Node.js Console Chess ===");
  printHelp();
  printBoard(board);

  const ask = () =>
    new Promise((resolve) =>
      rl.question(`[${board.whiteToMove ? "White" : "Black"}] Move: `, resolve)
    );

  while (true) {
    const line = (await ask()).trim();
    if (!line) continue;
    if (line.toLowerCase() === "quit" || line.toLowerCase() === "exit") break;
    if (line.toLowerCase() === "help") {
      printHelp();
      continue;
    }
    if (line.toLowerCase() === "board") {
      printBoard(board);
      continue;
    }

    let parts;

    if (/^\d,\d \d,\d$/.test(line)) {
      parts = line.split(" ");
    } else if (/^[a-h][1-8],[a-h][1-8]$/i.test(line)) {
      parts = line.split(",");
    } else {
      console.log("Invalid input. Use format: 1,3 2,3  OR  b2,b3");
      continue;
    }

    if (parts.length !== 2) {
      console.log("Invalid input. Use format: 1,3 2,3  OR  b2,b3");
      continue;
    }

    try {
      const from = parseCoordinate(parts[0]);
      const to = parseCoordinate(parts[1]);

      const moveResult = board.move(from, to);
      if (moveResult.captured && moveResult.captured.type === "K") {
        printBoard(board);
        console.log(
          `${
            board.whiteToMove ? "Black" : "White"
          } captured the king. Game over!`
        );
        break;
      }

      printBoard(board);
    } catch (e) {
      console.log(`Error: ${e.message}`);
    }
  }

  rl.close();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
