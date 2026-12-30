/**
 * One set of 204 square tiles runs through the whole page.
 *
 * 204 is the number of database queries an accounting posting used to make;
 * 72 is what it makes now. Every shape below is built from exactly that many
 * tiles, so the drawing is a count and not an ornament:
 *   the name (with its base course)  204
 *   the frame round a project        204  (64 x 40 or 40 x 64, outline only)
 *   the query grid                   204  (17 x 12)
 *   the queries that remain           72  (6 x 12)
 *   the word EMAIL                    72
 */
export type Cell = readonly [x: number, y: number];
export type Shape = { cols: number; rows: number; cells: Cell[] };

export const TOTAL = 204;
export const KEPT = 72;

const GLYPHS: Record<string, string[]> = {
  A: ["#####", "#...#", "#####", "#...#", "#...#"],
  H: ["#...#", "#...#", "#####", "#...#", "#...#"],
  M: ["#####", "#.#.#", "#.#.#", "#.#.#", "#.#.#"],
  D: ["####.", "#...#", "#...#", "#...#", "####."],
  K: ["#...#", "#..#.", "###..", "#..#.", "#...#"],
  S: ["#####", "#....", "#####", "....#", "#####"],
  R: ["#####", "#...#", "#####", "#..#.", "#...#"],
  E: ["#####", "#....", "#####", "#....", "#####"],
  I: ["#####", "..#..", "..#..", "..#..", "#####"],
  L: ["#....", "#....", "#....", "#....", "#####"],
};

function word(text: string, top = 0): Cell[] {
  return [...text].flatMap((letter, i) =>
    GLYPHS[letter].flatMap((row, y) =>
      [...row].flatMap((c, x): Cell[] => (c === "#" ? [[i * 6 + x, top + y]] : [])),
    ),
  );
}

/** Sorted round the centre, so tiles travel outwards and inwards without tangling. */
function around({ cols, rows, cells }: Shape): Shape {
  const cx = (cols - 1) / 2;
  const cy = (rows - 1) / 2;
  const key = ([x, y]: Cell) => Math.atan2((y - cy) / rows, (x - cx) / cols);
  const reach = ([x, y]: Cell) => Math.hypot(x - cx, y - cy);
  return { cols, rows, cells: [...cells].sort((a, b) => key(a) - key(b) || reach(a) - reach(b)) };
}

function block(cols: number, rows: number): Shape {
  const cells: Cell[] = [];
  for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) cells.push([x, y]);
  return { cols, rows, cells };
}

function outline(cols: number, rows: number): Shape {
  return {
    cols,
    rows,
    cells: block(cols, rows).cells.filter(
      ([x, y]) => x === 0 || y === 0 || x === cols - 1 || y === rows - 1,
    ),
  };
}

export const nameShape = around({
  cols: 35,
  rows: 13,
  cells: [
    ...word("AHMAD"),
    ...word("KASSAR", 6),
    ...Array.from({ length: 35 }, (_, x): Cell => [x, 12]),
  ],
});
export const frameWide = around(outline(64, 40));
export const frameTall = around(outline(40, 64));
export const queries = around(block(17, 12));
export const remaining = block(6, 12);
export const courseWide = block(72, 1);
export const courseNarrow = block(36, 2);
export const emailShape = around({ cols: 29, rows: 5, cells: word("EMAIL") });

/** Stable pseudo-random number in 0..1 for a tile. */
export function grain(i: number): number {
  const s = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
}

/** For each of the 204 tiles: its place among the 72 that stay, or -1. */
export const keptIndex: number[] = (() => {
  const stay = Array.from({ length: TOTAL }, (_, i) => i)
    .sort((a, b) => grain(a) - grain(b))
    .slice(0, KEPT)
    // Left to right, so the gaps close sideways like a shelf being tidied.
    .sort((a, b) => {
      const [ax, ay] = queries.cells[a];
      const [bx, by] = queries.cells[b];
      return ax - bx || ay - by;
    });
  const index = new Array<number>(TOTAL).fill(-1);
  stay.forEach((tile, place) => (index[tile] = place));
  return index;
})();

/** Share of the pitch that is tile; the rest is grout. */
export const TILE = 0.91;

export function toPath(shape: Shape): string {
  const s = TILE;
  return shape.cells.map(([x, y]) => `M${x} ${y}h${s}v${s}h-${s}z`).join("");
}
