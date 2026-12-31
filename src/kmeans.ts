export type Point = [number, number];
export type Frame = { centers: Point[]; labels: number[] };
export function generate() {
  const rand = () => Math.random() - 0.5;
  const clouds: Point[] = [
    [145 + rand() * 90, 135 + rand() * 100],
    [340 + rand() * 100, 270 + rand() * 70],
    [510 + rand() * 70, 115 + rand() * 90],
  ];
  const spread = () => (rand() + rand() + rand()) * 104;
  return Array.from({ length: 135 }, (_, i): Point => {
    const [x, y] = clouds[i % 3];
    return [
      Math.max(14, Math.min(626, x + spread())),
      Math.max(14, Math.min(366, y + spread())),
    ];
  });
}
export function train(points: Point[]) {
  const frames: Frame[] = [];
  let centers: Point[] = [
    [210, 175],
    [320, 100],
    [425, 190],
  ];
  for (let step = 0; step < 100; step++) {
    const labels = points.map(([x, y]) => {
      const distances = centers.map(([a, b]) => (x - a) ** 2 + (y - b) ** 2);
      return distances.indexOf(Math.min(...distances));
    });
    const previous = frames.at(-1);
    if (previous && labels.every((v, i) => v === previous.labels[i])) break;
    const next = centers.map((c, k): Point => {
      const group = points.filter((_, i) => labels[i] === k);
      if (!group.length) return c;
      return [0, 1].map(
        (axis) => group.reduce((s, p) => s + p[axis], 0) / group.length,
      ) as Point;
    });
    frames.push({ centers, labels }, { centers: next, labels });
    centers = next;
  }
  return frames;
}
