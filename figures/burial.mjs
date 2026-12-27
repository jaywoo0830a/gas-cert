import { kit, point, circle, segment, annotate } from "@jaywoo0830a/logos";
import { label, ink, red, teal, blue, band, diagram } from "../scripts/style.mjs";
const line = (x, y, X, Y) => segment(point(x, y), point(X, Y)).stroke(1.4).color(ink);
const depth = (x, bottom, caption, c) => [
  annotate.arrow(point(x, 5), point(x, 7.63)).color(c),
  annotate.arrow(point(x, 5), point(x, bottom + 0.13)).color(c),
  label(x + 0.27, 5.08, caption, c, 16, "start"),
];
export default function burial() {
  return kit
    .plot2d([0, 20], [0, 9], { ...diagram, size: [760, 342] })
    .equal()
    .add(
      band(0, 20, 0, 7.8, "#f7eddc"),
      line(0, 7.8, 20, 7.8),
      label(0.5, 8.2, "지표면", ink, 16, "start"),
      ...[3, 4.4, 5.8].map((x) => annotate.arrow(point(x, 8.85), point(x, 7.94)).color(red)),
      label(6.45, 8.2, "지표 하중", red, 16, "start"),
      circle.center(point(4.4, 2.5)).radius(1.5).fill("#b9dcf1").color(blue).stroke(5),
      label(4.4, 1.79, "강관", blue, 16),
      line(4.4, 4, 12, 4).dash([5, 4]),
      line(2.1, 2.5, 12, 2.5).dash([5, 4]),
      ...depth(7, 4, "토피 h", teal),
      ...depth(10, 2.5, "중심 깊이", blue),
      label(13.6, 6.6, "관 상단까지의 깊이", ink, 17, "start"),
      label(13.6, 5.32, "h = 중심 깊이 − 반지름", teal, 18, "start"),
      label(13.6, 3.24, "예시  외경 0.20 m", ink, 16, "start"),
      label(13.6, 2.12, "1.30 − 0.10 = 1.20 m", ink, 17, "start"),
      label(13.6, 0.68, "개념도 · 실제 축척과 다름", ink, 14, "start"),
    );
}
