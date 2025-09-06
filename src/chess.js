class Piece {
  constructor(color, type) {
    this.color = color;
    this.type = type;
  }
  symbol() {
    return this.color === "w" ? this.type : this.type.toLowerCase();
  }
}

class Board {
  constructor() {
    this.squares = Array.from({ length: 8 }, () => Array(8).fill(null));
    this.whiteToMove = true;
    this.setup();
  }

  setup() {
    const backRank = ["R", "N", "B", "Q", "K", "B", "N", "R"];
    for (let c = 0; c < 8; c++) {
      this.squares[0][c] = new Piece("b", backRank[c]);
      this.squares[1][c] = new Piece("b", "P");
    }
    for (let c = 0; c < 8; c++) {
      this.squares[6][c] = new Piece("w", "P");
      this.squares[7][c] = new Piece("w", backRank[c]);
    }
  }

  inBounds(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  get(r, c) {
    return this.squares[r][c];
  }
  set(r, c, piece) {
    this.squares[r][c] = piece;
  }

  findKings() {
    let wk = false,
      bk = false;
    for (let r = 0; r < 8; r++)
      for (let c = 0; c < 8; c++) {
        const p = this.get(r, c);
        if (p && p.type === "K") {
          if (p.color === "w") wk = true;
          else bk = true;
        }
      }
    return { wk, bk };
  }

  toString() {
    let out = "\n    a  b  c  d  e  f  g  h\n";
    out += "   -------------------------\n";
    for (let r = 0; r < 8; r++) {
      const rank = 8 - r;
      out += ` ${rank} |`;
      for (let c = 0; c < 8; c++) {
        const p = this.get(r, c);
        out += ` ${p ? p.symbol() : "."} `;
      }
      out += `| ${rank}\n`;
    }
    out += "   -------------------------\n";
    out += "    a  b  c  d  e  f  g  h\n";
    return out;
  }

  isOwnTurn(piece) {
    return (
      (this.whiteToMove && piece.color === "w") ||
      (!this.whiteToMove && piece.color === "b")
    );
  }

  move(from, to) {
    const { r: fr, c: fc } = from;
    const { r: tr, c: tc } = to;
    if (!this.inBounds(fr, fc) || !this.inBounds(tr, tc)) {
      throw new Error("Move out of bounds");
    }
    const piece = this.get(fr, fc);
    if (!piece) throw new Error("No piece at source");
    if (!this.isOwnTurn(piece)) throw new Error("Not your turn");

    const target = this.get(tr, tc);
    if (target && target.color === piece.color)
      throw new Error("Cannot capture your own piece");

    if (!this.isLegalMove(piece, fr, fc, tr, tc))
      throw new Error("Illegal move for that piece");

    const captured = this.get(tr, tc);
    this.set(tr, tc, piece);
    this.set(fr, fc, null);

    if (piece.type === "P") {
      if (piece.color === "w" && tr === 0) piece.type = "Q";
      if (piece.color === "b" && tr === 7) piece.type = "Q";
    }

    this.whiteToMove = !this.whiteToMove;

    return { captured };
  }

  isPathClear(fr, fc, tr, tc) {
    const dr = Math.sign(tr - fr);
    const dc = Math.sign(tc - fc);
    let r = fr + dr,
      c = fc + dc;
    while (r !== tr || c !== tc) {
      if (this.get(r, c) !== null) return false;
      r += dr;
      c += dc;
    }
    return true;
  }

  isLegalMove(piece, fr, fc, tr, tc) {
    const dr = tr - fr;
    const dc = tc - fc;

    switch (piece.type) {
      case "P": {
        const dir = piece.color === "w" ? -1 : 1;
        const startRow = piece.color === "w" ? 6 : 1;

        if (dc === 0) {
          if (dr === dir && this.get(tr, tc) === null) return true;
          if (fr === startRow && dr === 2 * dir) {
            const midr = fr + dir;
            if (this.get(midr, fc) === null && this.get(tr, tc) === null)
              return true;
          }
          return false;
        }
        if (Math.abs(dc) === 1 && dr === dir) {
          const target = this.get(tr, tc);
          return target !== null && target.color !== piece.color;
        }
        return false;
      }
      case "R": {
        if (fr !== tr && fc !== tc) return false;
        return this.isPathClear(fr, fc, tr, tc);
      }
      case "B": {
        if (Math.abs(dr) !== Math.abs(dc)) return false;
        return this.isPathClear(fr, fc, tr, tc);
      }
      case "Q": {
        if (fr === tr || fc === tc || Math.abs(dr) === Math.abs(dc)) {
          return this.isPathClear(fr, fc, tr, tc);
        }
        return false;
      }
      case "N": {
        return (
          (Math.abs(dr) === 2 && Math.abs(dc) === 1) ||
          (Math.abs(dr) === 1 && Math.abs(dc) === 2)
        );
      }
      case "K": {
        return Math.max(Math.abs(dr), Math.abs(dc)) === 1;
      }
      default:
        return false;
    }
  }
}
function parseCoordinate(token) {
  token = token.trim();
  const alphaNumeric = token.match(/^([a-hA-H])\s*[, ]?\s*([1-8])$/);
  if (alphaNumeric) {
    const file =
      alphaNumeric[1].toLowerCase().charCodeAt(0) - "a".charCodeAt(0);
    const rank = parseInt(alphaNumeric[2], 10);
    const r = 8 - rank;
    const c = file;
    return { r, c };
  }
  const numeric = token.match(/^([1-8])\s*,\s*([1-8])$/);
  if (numeric) {
    const row = parseInt(numeric[1], 10);
    const col = parseInt(numeric[2], 10);
    const r = 8 - row;
    const c = col - 1;
    return { r, c };
  }
  throw new Error("Bad coordinate format. Use b2 or 1,2");
}

function coordinateToString(r, c) {
  const file = String.fromCharCode("a".charCodeAt(0) + c);
  const rank = 8 - r;
  return `${file}${rank}`;
}

module.exports = {
  Board,
  Piece,
  parseCoordinate,
  coordinateToString,
};
