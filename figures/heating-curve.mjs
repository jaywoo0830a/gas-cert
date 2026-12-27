// 그림 2 · 정압 가열의 세 구간. 열량과 온도는 상대 척도이다.
import { kit, point, segment, annotate, tex } from "@jaywoo0830a/logos";
import { diagram, band, label, ink, blue, teal, red, pale } from "../scripts/style.mjs";

function phases(x, rows) {
  const level = 3.7 - rows * 0.54;
  return [
    band(x - 0.58, x + 0.58, 1.45, 3.8, pale),
    band(x - 0.58, x + 0.58, 1.45, level, "#72bade"),
    ...Array.from({ length: 3 * rows }, (_, i) =>
      point(x + 0.36 * ((i % 3) - 1), 3.52 - 0.54 * Math.floor(i / 3))
        .dot()
        .color(teal),
    ),
  ];
}
export default function heatingCurve() {
  const start = point(0, 0.5),
    liquid = point(2, 5),
    vapor = point(8, 5),
    end = point(10, 8.3);
  return kit.plot2d([-1.6, 11], [-1.3, 9.3], { ...diagram, size: [760, 302] }).add(
    annotate.arrow(point(0, 0), point(10.6, 0)).color(ink),
    annotate.arrow(point(0, 0), point(0, 8.8)).color(ink),
    label(-0.28, 8.3, "온도", ink, 16, "end"),
    label(10.5, -0.95, "공급한 열량", ink, 16, "end"),
    segment(point(0, 5), liquid).dash([4, 4]).color(ink),
    label(-0.14, 4.85, "포화 온도", ink, 15, "end"),
    annotate
      .text(point(-0.69, 3.95))
      .label(tex`T_s`)
      .anchor("middle")
      .font(15),
    ...[2, 8].map((x) => segment(point(x, 0), point(x, 5)).color(pale)),
    segment(start, liquid).color(blue).stroke(4),
    segment(liquid, vapor).color(red).stroke(4),
    segment(vapor, end).color(teal).stroke(4),
    label(1, 5.6, "액체 가열", blue),
    label(5, 5.65, "기화  ·  액체 + 증기", red),
    label(8.2, 8.3, "증기 가열", teal),
    ...phases(3.2, 1),
    ...phases(5, 2),
    ...phases(6.8, 3),
    label(1.25, 0.62, "현열", blue),
    label(5, 0.47, "잠열", red),
    label(9.1, 0.62, "현열", teal),
  );
}
