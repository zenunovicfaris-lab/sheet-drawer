// A Norwegian sweater border, drawn square by square the way knitters chart it on graph paper.
const Q = ["...##..", "...###.", "...###.", "###.##.", "####.#.", ".####..", "......#"];
const star = [...Q.slice(0, 6), "......#", ...Q.slice(0, 6).reverse()].map((r, i) => (i === 6 ? "......#......" : r + [...r.slice(0, 6)].reverse().join("")));
const tree = [0, 1, 2, 1, 2, 3, 2, 3, 4, 3, 4, 5, 0].map((h) => Array.from({ length: 11 }, (_, c) => (Math.abs(c - 5) <= h ? "#" : ".")).join(""));
const pad = "...", line = "#".repeat(30), dots = "#.".repeat(15);
/** 30 stitches wide, repeats sideways. */
export const KNIT = [line, dots, ".".repeat(30), ...star.map((s, i) => s + pad + tree[i] + pad), ".".repeat(30), dots, line];
export const knitSvg = (cell: number, color: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="${30 * cell}" height="${KNIT.length * cell}" shape-rendering="crispEdges"><path fill="${color}" d="${KNIT.flatMap((r, y) => [...r.matchAll(/#+/g)].map((m) => `M${m.index! * cell} ${y * cell}h${m[0].length * cell}v${cell}h-${m[0].length * cell}z`)).join("")}"/></svg>`;
