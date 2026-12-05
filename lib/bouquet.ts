import type { BouquetStyle } from "@/data/constants";
// Heads form a compact, overlapping cluster; every stem converges inside the paper.
const arrangements = [
  [[130, 68]],
  [[113, 69], [148, 70]],
  [[100, 81], [130, 55], [161, 81]],
  [[98, 83], [118, 55], [148, 56], [166, 85]],
  [[89, 87], [111, 58], [141, 53], [165, 78], [133, 94]],
  [[88, 87], [108, 58], [137, 48], [163, 65], [114, 98], [151, 98]],
  [[87, 87], [107, 60], [133, 45], [158, 61], [174, 88], [117, 101], [148, 101]],
];
export function bouquetPositions(count: number, style: BouquetStyle) {
  if (count <= 0) return [];
  return arrangements[Math.min(7, count) - 1].map(([x, y], i) => ({
    x: x + (style === "wild" ? (i % 2 ? 3 : -3) : 0),
    y: y + (style === "cascade" && i >= 4 ? 10 : 0),
    angle: style === "wild" ? (i % 2 ? 11 : -11) : (x - 130) / 5,
    baseX: 130 + (i - (count - 1) / 2) * 1.5,
  }));
}
