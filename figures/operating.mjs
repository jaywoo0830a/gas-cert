import { kit, curve, point, segment, annotate } from "@jaywoo0830a/logos";
import { label, ink, teal, red, blue, pale, diagram } from "../scripts/style.mjs";
const pump = (q) => 40 - 0.02 * q * q;
const system = (k) => (q) => 10 + k * q * q;
function intersection(k, name, color) {
  const q = Math.sqrt(30 / (0.02 + k)),
    h = pump(q);
  return [
    segment(point(q, 0), point(q, h)).color(color).dash([4, 4]),
    point(q, h).dot().color(ink),
    label(q, -3, q.toFixed(1), color, 16),
    label(q + (name === "B" ? -1.6 : 0), h + 2.9, name, color, 18),
  ];
}
export default function operating() {
  return kit
    .plot2d([-5, 49], [-6, 48], { ...diagram, size: [760, 360] })
    .add(
      ...[10, 20, 30, 40].flatMap((h) => [
        segment(point(0, h), point(44, h)).stroke(1).color(pale),
        label(-1, h - 1, h, ink, 15, "end"),
      ]),
      annotate.arrow(point(0, 0), point(46, 0)).color(ink),
      annotate.arrow(point(0, 0), point(0, 46)).color(ink),
      label(1, 44, "양정 (m)", ink, 16, "start"),
      label(47, -4, "유량 (m³/h)", ink, 16, "end"),
      curve.fn(pump).on([0, 43]).stroke(3).color(blue),
      curve.fn(system(0.01)).on([0, 43]).stroke(3).color(teal),
      curve.fn(system(0.03)).on([0, 33]).stroke(3).color(red),
      ...intersection(0.01, "A", teal),
      ...intersection(0.03, "B", red),
      label(8, 34, "펌프", blue),
      label(35, 42, "계통 B", red, 17, "start"),
      label(44, 30, "계통 A", teal),
      label(10, 22, "저항이 커질 때", ink, 17),
      label(10, 18, "A → B", ink, 19),
    );
}
