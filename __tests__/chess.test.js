const { Board, parseCoordinate } = require("../src/chess");

describe("Board initialization", () => {
  test("Both kings exist and 16 pieces each side", () => {
    const b = new Board();
    const { wk, bk } = b.findKings();
    expect(wk).toBe(true);
    expect(bk).toBe(true);
    let w = 0,
      bl = 0;
    for (let r = 0; r < 8; r++)
      for (let c = 0; c < 8; c++) {
        const p = b.get(r, c);
        if (p) p.color === "w" ? w++ : bl++;
      }
    expect(w).toBe(16);
    expect(bl).toBe(16);
  });
});

describe("Move validation basics", () => {
  test("White pawn two-step from start is legal; blocked is illegal", () => {
    const b = new Board();
    // e2 to e4 (alphaNumeric)
    const e2 = parseCoordinate("e2");
    const e4 = parseCoordinate("e4");
    expect(() => b.move(e2, e4)).not.toThrow();

    // Now try moving same pawn two more (illegal)
    const e5 = parseCoordinate("e5");
    expect(() => b.move(e4, e5)).toThrow();
  });

  test("Knight can jump; bishop cannot jump", () => {
    const b = new Board();
    // White knight g1 -> h3 (jump, legal)
    expect(() =>
      b.move(parseCoordinate("g1"), parseCoordinate("h3"))
    ).not.toThrow();

    // Black to move: try bishop c8 -> a6 (blocked by pawn)
    expect(() =>
      b.move(parseCoordinate("c8"), parseCoordinate("a6"))
    ).toThrow();
  });

  test("Cannot move opponent piece on your turn", () => {
    const b = new Board();
    // Try moving black pawn on white's turn
    expect(() =>
      b.move(parseCoordinate("a7"), parseCoordinate("a6"))
    ).toThrow();
  });

  test("Rook path blocked, then cleared becomes legal", () => {
    const b = new Board();
    // Free rook path by moving pawn
    expect(() =>
      b.move(parseCoordinate("a2"), parseCoordinate("a4"))
    ).not.toThrow();
    // Black reply
    expect(() =>
      b.move(parseCoordinate("h7"), parseCoordinate("h6"))
    ).not.toThrow();
    // Now rook a1 -> a3
    expect(() =>
      b.move(parseCoordinate("a1"), parseCoordinate("a3"))
    ).not.toThrow();
  });
});

describe("Win condition (king capture)", () => {
  test("Capturing king ends the game scenario", () => {
    const b = new Board();
    // Set up quick capture by clearing path manually (not via isLegalMove)
    // We'll move white queen to h5, then black bad move, then Qxf7 and then ... artificially capture king for test
    b.move(parseCoordinate("e2"), parseCoordinate("e4")); // white
    b.move(parseCoordinate("e7"), parseCoordinate("e5")); // black
    b.move(parseCoordinate("d1"), parseCoordinate("h5")); // white queen out
    b.move(parseCoordinate("b8"), parseCoordinate("c6")); // black
    // Now white captures f7 pawn with Q
    b.move(parseCoordinate("h5"), parseCoordinate("f7"));
    // Simulate blunder: move black king into capture square by clearing piece and moving
    // Black king e8 -> e7 (legal one step)
    b.move(parseCoordinate("e8"), parseCoordinate("e7"));
    // White captures king e7 with Q (should be allowed by our simplified rules)
    const res = b.move(parseCoordinate("f7"), parseCoordinate("e7"));
    expect(res.captured).toBeTruthy();
    expect(res.captured.type).toBe("K");
  });
});
