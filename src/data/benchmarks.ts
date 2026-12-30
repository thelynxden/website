/**
 * Milliseconds from the `bench-<commit>` artifacts of the lynx repository's CI, Lynx built with
 * the LLVM backend. To update: put the newest five passing runs in COMMITS and in `raw`, in order.
 */
export const COMMITS = [
  "df02edf4588167962f2c9066d2d73539a40d2343",
  "074a2a2c861f00dd5c5dd0acef272545e177ffe0",
  "13009d7c7fd04d20fb215abc50dd14bcf98dc72a",
  "25112475f260de7a58014c5e383937a262ebe9a8",
  "1baa74d35a1163cb997c083f9e9b9a2fc2ebb58a",
];
export const LANGUAGES = ["Lynx", "C", "Rust", "Go", "Java"];

// One row of five runs for each of LANGUAGES
const raw = [
  { name: "Function calls", what: "fib(37): calls and integer arithmetic", ms: [[46.3, 45.9, 45.8, 45.7, 45.3], [45.7, 45.5, 45.3, 45.2, 45.0], [45.8, 45.8, 45.2, 45.7, 45.2], [76.2, 74.6, 74.8, 75.4, 75.7], [71.5, 64.8, 63.2, 62.0, 59.5]] },
  { name: "Floating point", what: "Drawing a Mandelbrot set", ms: [[250.7, 250.5, 249.9, 250.5, 249.3], [251.6, 251.9, 251.6, 251.2, 250.1], [251.3, 251.3, 250.5, 250.0, 249.7], [258.8, 257.1, 256.7, 256.0, 256.1], [283.5, 275.4, 274.3, 283.5, 279.8]] },
  { name: "Arrays", what: "A prime sieve up to 50 million", ms: [[125.9, 129.5, 121.8, 121.8, 126.1], [119.3, 127.9, 119.2, 114.9, 121.7], [119.8, 123.6, 116.9, 114.1, 117.6], [122.3, 129.3, 119.8, 117.4, 123.0], [151.7, 160.5, 143.1, 144.4, 149.0]] },
  { name: "Objects", what: "Interface calls on short-lived objects", ms: [[25.5, 25.6, 26.0, 25.4, 26.1], [49.0, 48.8, 48.5, 50.6, 49.1], [63.3, 66.0, 62.9, 64.1, 64.7], [52.8, 56.3, 46.1, 48.0, 49.5], [73.8, 79.1, 66.0, 69.5, 80.2]] },
  { name: "Allocation", what: "Allocating and walking binary trees", ms: [[68.9, 66.9, 66.7, 69.0, 73.2], [127.1, 131.5, 127.9, 131.9, 129.6], [139.5, 139.0, 139.3, 139.6, 139.0], [264.8, 217.4, 218.7, 208.6, 202.2], [102.5, 93.4, 101.3, 92.7, 82.6]] },
  { name: "Threads", what: "Four threads allocating binary trees at the same time", ms: [[14.6, 8.7, 8.0, 12.6, 10.6], [13.6, 14.3, 13.1, 13.2, 13.2], [17.5, 18.0, 16.8, 16.9, 17.1], [17.4, 15.8, 13.8, 15.4, 15.0], [37.0, 33.5, 28.5, 29.6, 31.0]] },
  { name: "Maps", what: "Filling a hash map of integers and looking keys up", ms: [[19.8, 19.7, 19.2, 19.6, 19.5], [30.1, 30.5, 29.7, 30.8, 30.4], [67.5, 68.6, 66.7, 67.3, 67.0], [140.7, 139.4, 136.0, 136.2, 139.6], [111.4, 109.8, 99.1, 109.5, 105.1]] },
  { name: "Long-lived objects", what: "Replacing objects in a large heap that stays", ms: [[37.1, 35.8, 26.2, 28.9, 27.4], [30.5, 27.6, 24.2, 21.0, 23.5], [31.9, 27.7, 24.2, 24.0, 23.7], [21.9, 22.2, 19.4, 24.2, 21.4], [45.7, 46.5, 36.0, 37.3, 37.9]] },
  { name: "Lists", what: "Growing a list of integers and iterating over it", ms: [[10.7, 10.6, 10.1, 10.5, 10.2], [7.3, 7.3, 7.2, 7.2, 7.1], [7.5, 7.8, 7.5, 7.6, 7.9], [63.3, 53.5, 42.7, 44.5, 42.1], [115.9, 113.7, 110.4, 104.4, 104.0]] },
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
