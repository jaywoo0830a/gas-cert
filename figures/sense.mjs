// Logos examples/patterns · P14 · P09 · D06
import { ink, red, teal, sky, seq, page, note, edge, guide, arrow, box, path } from "./_kit.js";
export const title = "정압기의 막이 움직이는 두 순간";
export const question = "사용량이 늘어 출구 압력이 떨어지면 스프링과 출구 압력 중 어느 쪽의 힘이 더 클까?";
export const solution =
  "막에 작용하는 힘이 달라지면 연결된 밸브가 움직인다. 열리는 방향은 출구 압력의 하락을 줄이는 쪽이다.";
const cases = [
  ["출구 압력 하락", "더 열림", "유입 증가"],
  ["출구 압력 상승", "더 닫힘", "유입 감소"],
];
function state(x, i) {
  const y = i ? 0.44 : -0.22,
    c = i ? teal : red;
  return [
    note(x, 2.54, cases[i][0], ink, 20),
    box(x - 1.55, -1.02, 3.1, 2.85, "#f4f7fa", ink),
    box(x - 1.52, -0.99, 3.04, y + 0.99, sky, sky),
    path(
      [
        [x - 0.55, 1.83],
        ...seq(9, (j) => [x - 0.55 + (j % 2 ? 0.3 : -0.3), 1.67 - (j * (1.49 - y)) / 8]),
        [x - 0.55, y],
      ],
      ink,
      2.6,
    ),
    edge([x - 1.54, y], [x + 1.54, y], ink, 6),
    arrow([x + 0.73, 1.55], [x + 0.73, y + 0.12], red),
    arrow([x + 0.73, -0.85], [x + 0.73, y - 0.12], teal),
    note(x - 0.55, (y - 1.02) / 2, "출구 쪽", teal, 15),
    note(x, -1.52, "밸브가 " + cases[i][1], c, 18),
    note(x, -2.25, cases[i][2], c, 19),
  ];
}
export const result = cases.map((t) => t[1]);
export default function draw() {
  return page(state(-2.32, 0), state(2.32, 1), guide([0, 2.63], [0, -2.47]));
}
