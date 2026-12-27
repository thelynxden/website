/**
 * Milliseconds from the `bench-<commit>` artifacts of the lynx repository's CI, Lynx built with
 * the LLVM backend. To update: put the newest five passing runs in COMMITS and in `raw`, in order.
 */
export const COMMITS = [
  "21f83f64cc4f749f2c883e77dd310d7b5c129979",
  "120b46cc125ca2164b8d638ba7e4f86451839b39",
  "5ebbb364a466c5dfff892969385fe507e3fd0594",
  "c9348f5b62b01ea58bc4a76ed0711d9f4293b00e",
  "2b51a67cdcd2aff3bacbdf52329e61190b93ed6e",
];
export const LANGUAGES = ["Lynx", "C", "Rust", "Go", "Java"];

// One row of five runs for each of LANGUAGES
const raw = [
  { name: "Function calls", what: "fib(37): calls and integer arithmetic", ms: [[41.2, 41.2, 41.4, 40.3, 41.1], [45.9, 46.0, 45.7, 44.6, 45.5], [46.2, 46.5, 45.8, 45.2, 45.6], [75.7, 75.7, 74.4, 72.1, 76.0], [64.3, 63.4, 66.2, 67.0, 62.5]] },
  { name: "Floating point", what: "Drawing a Mandelbrot set", ms: [[253.6, 251.4, 250.7, 243.7, 251.0], [254.2, 253.1, 251.3, 245.8, 252.1], [252.6, 252.4, 251.4, 242.5, 252.0], [259.3, 258.3, 257.2, 250.8, 257.5], [280.1, 277.8, 275.4, 275.5, 286.1]] },
  { name: "Arrays", what: "A prime sieve up to 50 million", ms: [[136.1, 135.0, 122.4, 97.2, 134.3], [133.4, 124.4, 116.8, 84.4, 133.8], [132.2, 128.5, 115.6, 81.2, 138.1], [136.2, 128.1, 116.1, 85.8, 132.0], [155.7, 160.0, 142.7, 119.7, 164.8]] },
  { name: "Objects", what: "Interface calls on short-lived objects", ms: [[60.8, 60.8, 59.7, 58.9, 59.8], [48.6, 51.4, 47.9, 47.6, 49.1], [66.7, 67.2, 66.2, 70.4, 65.8], [51.1, 51.8, 55.0, 51.5, 47.4], [72.5, 79.8, 77.7, 75.1, 76.9]] },
  { name: "Allocation", what: "Allocating and walking binary trees", ms: [[169.1, 166.4, 169.5, 175.4, 165.2], [134.4, 132.0, 130.8, 126.8, 130.7], [141.7, 140.5, 140.3, 151.2, 138.6], [192.8, 229.3, 202.0, 160.5, 234.9], [88.6, 96.3, 84.2, 87.0, 90.6]] },
  { name: "Lists", what: "Growing a list of integers and iterating over it", ms: [[67.3, 63.9, 65.2, 68.8, 62.1], [7.6, 7.6, 7.5, 7.4, 7.4], [7.7, 7.6, 7.6, 7.6, 7.6], [38.9, 43.3, 52.5, 70.3, 42.8], [104.6, 105.9, 95.4, 115.5, 107.4]] },
];

export interface Stat { low: number; median: number; high: number }
export const races = raw.map(({ name, what, ms }) => {
  const stats: Stat[] = ms.map(runs => {
    const sorted = [...runs].sort((a, b) => a - b);
    return { low: sorted[0]!, median: sorted[sorted.length >> 1]!, high: sorted.at(-1)! };
  });
  return { name, what, stats, versusC: versusC(stats[0]!.median / stats[1]!.median) };
});

function versusC(ratio: number) {
  if (Math.abs(ratio - 1) < 0.03) return "level with C";
  if (ratio > 2) return `${ratio.toFixed(1)} times as long as C`;
  return `${Math.round(Math.abs(ratio - 1) * 100)}% ${ratio < 1 ? "less" : "more"} time than C`;
}
