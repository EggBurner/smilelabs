// Renders the hero tooth (same outline as the old SVG icon) as ASCII art
// built from "@", "!" and ".", plus a frame function for the shine animation.
// Pure and deterministic so the server and client render the same first frame.

const TOOTH_PATH =
  "M12 3c-2.1 0-3.6 1.1-4.6 1.1-1.2 0-2.4-.6-3.4-.1C2.6 4.6 2 6.1 2 8c0 3.4 1.3 7 2.6 9.4.8 1.5 1.6 2.6 2.6 2.6.9 0 1.2-.7 1.6-2.1.4-1.5.7-3.1 1.6-3.1s1.2 1.6 1.6 3.1c.4 1.4.7 2.1 1.6 2.1 1 0 1.8-1.1 2.6-2.6C17.7 15 19 11.4 19 8c0-1.9-.6-3.4-2-4-1-.5-2.2.1-3.4.1C12.6 4.1 12 3 12 3Z";

export const COLS = 46;
export const ROWS = 27;

// Viewport onto the 24x24 SVG space. Width/height ratio matches a monospace
// cell of ~0.6em wide by 1em tall, so the tooth keeps its proportions.
const X0 = 1;
const X1 = 20;
const Y0 = 2.3;
const Y1 = 20.7;
const CELL_H = (Y1 - Y0) / ROWS;

/** Duration of one shine sweep plus the pause after it, in ms. */
export const CYCLE_MS = 4200;
const SWEEP_MS = 1800;

type Point = [number, number];

/** Flattens the subset of SVG path syntax the tooth uses (M, L, C, S, Z) into a polygon. */
function flattenPath(d: string): Point[] {
  const tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+/g) ?? [];
  const pts: Point[] = [];
  let i = 0;
  let cmd = "";
  let x = 0;
  let y = 0;
  let ctrlX = 0;
  let ctrlY = 0;
  const num = () => parseFloat(tokens[i++]);

  const cubic = (x1: number, y1: number, x2: number, y2: number, x3: number, y3: number) => {
    const steps = 12;
    for (let k = 1; k <= steps; k++) {
      const s = k / steps;
      const u = 1 - s;
      pts.push([
        u * u * u * x + 3 * u * u * s * x1 + 3 * u * s * s * x2 + s * s * s * x3,
        u * u * u * y + 3 * u * u * s * y1 + 3 * u * s * s * y2 + s * s * s * y3,
      ]);
    }
    ctrlX = x2;
    ctrlY = y2;
    x = x3;
    y = y3;
  };

  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
    const rel = cmd === cmd.toLowerCase();
    switch (cmd.toUpperCase()) {
      case "M":
      case "L":
        x = num() + (rel ? x : 0);
        y = num() + (rel ? y : 0);
        pts.push([x, y]);
        if (cmd.toUpperCase() === "M") cmd = rel ? "l" : "L";
        break;
      case "C": {
        const a = [num(), num(), num(), num(), num(), num()];
        if (rel) for (let k = 0; k < 6; k++) a[k] += k % 2 ? y : x;
        cubic(a[0], a[1], a[2], a[3], a[4], a[5]);
        break;
      }
      case "S": {
        const a = [num(), num(), num(), num()];
        if (rel) for (let k = 0; k < 4; k++) a[k] += k % 2 ? y : x;
        cubic(2 * x - ctrlX, 2 * y - ctrlY, a[0], a[1], a[2], a[3]);
        break;
      }
      default:
        // Z (or anything unexpected) closes the outline.
        i = tokens.length;
    }
  }
  return pts;
}

function isInside(poly: Point[], px: number, py: number): boolean {
  let inside = false;
  for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
    const [xa, ya] = poly[a];
    const [xb, yb] = poly[b];
    if (ya > py !== yb > py && px < ((xb - xa) * (py - ya)) / (yb - ya) + xa) inside = !inside;
  }
  return inside;
}

function distanceToOutline(poly: Point[], px: number, py: number): number {
  let best = Infinity;
  for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
    const [xa, ya] = poly[a];
    const [xb, yb] = poly[b];
    const dx = xb - xa;
    const dy = yb - ya;
    const len2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((px - xa) * dx + (py - ya) * dy) / len2));
    best = Math.min(best, Math.hypot(px - (xa + t * dx), py - (ya + t * dy)));
  }
  return best;
}

type Cell = {
  /** Distance to the outline, in row heights. */
  depth: number;
  /** 0 at the top-left of the grid, 1 at the bottom-right: the axis the shine travels along. */
  diag: number;
  /** Lighting from the top-left: positive faces the light, negative is in shadow. */
  light: number;
} | null;

const cells: Cell[] = (() => {
  const poly = flattenPath(TOOTH_PATH);
  const out: Cell[] = [];
  const midX = (X0 + X1) / 2;
  const midY = (Y0 + Y1) / 2;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const px = X0 + ((c + 0.5) / COLS) * (X1 - X0);
      const py = Y0 + ((r + 0.5) / ROWS) * (Y1 - Y0);
      if (!isInside(poly, px, py)) {
        out.push(null);
        continue;
      }
      out.push({
        depth: distanceToOutline(poly, px, py) / CELL_H,
        diag: (c / COLS + r / ROWS) / 2,
        light: -((px - midX) / (X1 - X0) + (py - midY) / (Y1 - Y0)),
      });
    }
  }
  return out;
})();

// Four-point sparkles that twinkle beside the tooth: [col, row, phase offset 0..1].
const SPARKLES: [number, number, number][] = [
  [42, 1, 0],
  [4, 22, 0.45],
  [43, 18, 0.7],
];

function sparkleAt(c: number, r: number, t: number): string | null {
  for (const [sc, sr, offset] of SPARKLES) {
    const phase = (t / CYCLE_MS + offset) % 1;
    // Bright for the first part of each cycle, then resting as a single dot.
    const size = phase < 0.35 ? Math.sin((phase / 0.35) * Math.PI) : 0;
    const dc = Math.abs(c - sc);
    const dr = Math.abs(r - sr);
    if (dc === 0 && dr === 0) return size > 0.6 ? "@" : size > 0.2 ? "!" : ".";
    if (size > 0.2 && ((dr === 0 && dc <= 2) || (dc === 0 && dr === 1))) {
      if (dr === 0 && dc === 2) return size > 0.6 ? "." : null;
      return size > 0.6 ? "!" : ".";
    }
  }
  return null;
}

/** Returns the ASCII frame for time `t` (ms). t = 0 is a resting frame with no shine. */
export function renderFrame(t: number): string {
  const phase = t % CYCLE_MS;
  // Shine travels the diagonal from just before the tooth to just past it.
  const shine = phase < SWEEP_MS ? -0.15 + (phase / SWEEP_MS) * 1.3 : null;

  const rows: string[] = [];
  for (let r = 0; r < ROWS; r++) {
    let line = "";
    for (let c = 0; c < COLS; c++) {
      const cell = cells[r * COLS + c];
      if (!cell) {
        line += sparkleAt(c, r, t) ?? " ";
        continue;
      }
      if (cell.depth < 0.6) {
        line += "@";
        continue;
      }
      if (shine !== null) {
        const off = Math.abs(cell.diag - shine);
        if (off < 0.025) {
          line += "@";
          continue;
        }
        if (off < 0.06) {
          line += "!";
          continue;
        }
      }
      // Rounded body: denser near the rim and on the side away from the light.
      const shade = 1.4 / cell.depth - cell.light * 0.9;
      line += shade > 0.55 ? "!" : ".";
    }
    // Keep trailing spaces: a fixed width stops the centered block shifting between frames.
    rows.push(line);
  }
  return rows.join("\n");
}
