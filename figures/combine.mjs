// Logos examples/patterns · D27 · D06
import { ink, blue, teal, sky, mint, page, note, guide, arrow, disk, face, path } from "./_kit.js";
export const title = "직렬은 한 줄로, 병렬은 두 갈래로";
export const question = "한 대가 유량 3 L/s에서 양정 8 m를 낸다. 같은 두 대의 성능을 어떻게 합칠까?";
export const solution =
  "직렬에서는 같은 유량에서 양정을 더한다. 병렬에서는 같은 양정에서 유량을 더한다. 실제 유량은 연결된 관로에 따라서도 달라진다.";
const q = 3,
  h = 8;
function pump(x, y, c, f) {
  return [
    disk([x, y], 0.425, f, c),
    face(
      [
        [x - 0.15, y + 0.21],
        [x - 0.15, y - 0.21],
        [x + 0.22, y],
      ],
      c,
      c,
    ),
  ];
}
export const result = { series: [q, 2 * h], parallel: [2 * q, h] };
export default function draw() {
  return page(
    note(-3.96, 1.51, "직렬", blue, 21),
    arrow([-3.08, 1.51], [-2.16, 1.51], blue),
    pump(-1.73, 1.51, blue, sky),
    arrow([-1.3, 1.51], [0.17, 1.51], blue),
    pump(0.6, 1.51, blue, sky),
    arrow([1.03, 1.51], [2.29, 1.51], blue),
    [-1.73, 0.6].map((x) => note(x, 2.25, "+8 m", blue, 17)),
    note(-0.52, 0.76, "같은 물이 두 번 일을 받는다", ink, 16),
    note(3.54, 1.77, "3 L/s", ink, 18),
    note(3.54, 1.21, result.series[1] + " m", blue, 22),
    guide([-4.52, 0.21], [4.52, 0.21]),
    note(-3.96, -1.27, "병렬", teal, 21),
    arrow([-3.08, -1.27], [-2.36, -1.27], teal),
    [-0.64, -1.9].map((y) => [
      path(
        [
          [-2.3, -1.27],
          [-2.3, y],
          [-1.28, y],
        ],
        teal,
        2.4,
      ),
      pump(-0.86, y, teal, mint),
      path(
        [
          [-0.43, y],
          [1.38, y],
          [1.38, -1.27],
        ],
        teal,
        2.4,
      ),
      note(0.45, y + 0.28, "3 L/s", teal, 15),
    ]),
    arrow([1.38, -1.27], [2.29, -1.27], teal),
    note(3.54, -1.04, result.parallel[0] + " L/s", teal, 22),
    note(3.54, -1.59, "8 m", ink, 18),
    note(-0.53, -2.6, "두 줄로 나눠 보내고 합친다", ink, 16),
  );
}
