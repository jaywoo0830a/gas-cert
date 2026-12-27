import { kit, curve, point, segment } from "@jaywoo0830a/logos";
import { diagram, label, ink, blue, red, pale, teal } from "../scripts/style.mjs";
const loss = (d) => d ** -5;
export default function pipe() {
  const ratio = 0.8;
  return kit.plot2d([0.61, 1.42], [-1.05, 7.25], { ...diagram, size: [760, 326] }).add(
    label(0.64, 6.64, "직관 마찰 손실비", ink, 17, "start"),
    label(1.4, -0.78, "내경비", ink, 16, "end"),
    ...[1, 2, 3, 4, 5, 6].flatMap((y) => [
      segment(point(0.68, y), point(1.33, y)).color(pale).stroke(1),
      label(0.66, y - 0.12, y, ink, 14),
    ]),
    segment(point(0.68, 0), point(1.33, 0)).color(ink),
    segment(point(0.68, 0), point(0.68, 6.2)).color(ink),
    ...[0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3].map((d) => label(d, -0.52, d.toFixed(1), ink, 15)),
    curve.fn(loss).on([0.7, 1.3]).color(blue).stroke(3),
    ...[ratio, 1].flatMap((d) => [
      segment(point(d, 0), point(d, loss(d)))
        .dash([4, 4])
        .color(teal),
      point(d, loss(d)).dot().color(red),
    ]),
    label(0.835, 3.28, "3.05배", red, 17, "start"),
    label(1.01, 1.37, "기준점  (1, 1)", ink, 15, "start"),
    label(1.16, 5.47, "내경이 20% 줄면", ink, 19),
    label(1.16, 4.64, "손실은 약 3배", blue, 20),
    label(1.16, 3.83, "유량·밀도·길이·마찰계수 일정", teal, 15),
  );
}
