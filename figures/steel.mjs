import { kit, point, curve, segment, annotate } from "@jaywoo0830a/logos";
import { diagram, label, ink, red, teal, blue } from "../scripts/style.mjs";
export default function steel() {
  const origin = point(0, 0),
    yieldPoint = point(1, 4),
    maximum = point(6, 6.3),
    failure = point(8.4, 4.6);
  return kit
    .plot2d([-1, 10], [-1, 8], { ...diagram, size: [760, 330] })
    .add(
      annotate.arrow(origin, point(9.6, 0)).color(ink),
      annotate.arrow(origin, point(0, 7.54)).color(ink),
      label(0.22, 7.15, "공칭응력", ink, 16, "start"),
      label(9.5, -0.68, "공칭변형률", ink, 16, "end"),
      segment(origin, yieldPoint).color(blue).stroke(4),
      curve.bezier(yieldPoint, point(2, 4.12), point(3.8, 6.3), maximum).color(teal).stroke(4),
      curve.bezier(maximum, point(7.3, 6.3), point(8, 5.1), failure).color(red).stroke(4),
      ...[yieldPoint, maximum, failure].map((p) => p.dot().color(ink)),
      label(1.11, 4.53, "항복", blue),
      label(6, 6.82, "인장강도", teal),
      label(8.86, 4.47, "파단", red),
      label(1.83, 1.8, "탄성 기울기 E", blue),
      label(3.5, 4.06, "가공경화", teal),
      label(7.25, 4.85, "네킹", red),
      label(5.74, 2.57, "곡선 아래 면적 = 단위 체적당 흡수 에너지", ink, 17),
      label(5.74, 1.5, "개념도 · 탄성 구간을 확대해 표시", ink, 15),
    );
}
