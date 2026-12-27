import { kit, curve, point, segment, annotate } from "@jaywoo0830a/logos";
import { label, ink, red, blue, teal, diagram } from "../scripts/style.mjs";
export default function compression() {
  const initial = point(1, 1);
  return kit.plot2d([-0.15, 1.29], [-0.68, 5.55], { ...diagram, size: [760, 320] }).add(
    annotate.arrow(point(0, 0), point(1.23, 0)).color(ink),
    annotate.arrow(point(0, 0), point(0, 5.2)).color(ink),
    label(-0.12, 5.12, "압력비", ink, 16, "start"),
    label(1.24, -0.48, "부피비", ink, 16, "end"),
    ...[0.4, 1].map((x) => label(x, -0.42, x, ink, 16)),
    ...[1, 2.5, 3.61].map((y) => label(-0.035, y - 0.1, y, ink, 15, "end")),
    ...[
      [1.4, red],
      [1, blue],
    ].flatMap(([k, c]) => [
      curve
        .fn((v) => v ** -k)
        .on([0.4, 1])
        .color(c)
        .stroke(3.5),
      segment(point(0, 0.4 ** -k), point(0.4, 0.4 ** -k))
        .color(c)
        .dash([4, 5])
        .stroke(1),
      point(0.4, 0.4 ** -k)
        .dot()
        .color(c),
    ]),
    segment(point(0.4, 0), point(0.4, 0.4 ** -1.4))
      .dash([4, 4])
      .color(ink)
      .stroke(1),
    initial.dot().color(ink),
    label(1.03, 1.38, "처음 상태", ink, 16),
    label(0.41, 4.12, "가역 단열  k = 1.4", red),
    label(0.25, 2.01, "등온", blue),
    annotate.arrow(point(1, 0.46), point(0.47, 0.46)).color(teal),
    label(0.74, 0.62, "압축 방향", teal, 15),
    label(0.92, 4.38, "같은 부피까지 압축하면", ink, 17),
    label(0.92, 3.78, "단열 쪽이 더 뜨겁다", red, 18),
  );
}
