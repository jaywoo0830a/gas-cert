// Logos examples/patterns · X09 · X11
import { ink, blue, red, teal, gray, sky, seq, page, note, edge, guide, arrow, disk, box } from "./_kit.js";
export const title = "같은 온도에서 일부를 꺼낸 뒤의 압력";
export const question = "온도가 원래대로 돌아왔을 때 압력계가 남은 양을 잘 보여 주는 것은 어느 경우일까?";
export const solution =
  "압축기체는 분자 수가 줄면 압력이 낮아진다. 순수 액화가스의 액체와 증기가 함께 남아 있다면 평형 압력은 원래와 같다.";
function gauge(x, y, a) {
  return [
    edge([x, y + 0.53], [x, y + 0.67]),
    disk([x, y + 1], 0.339, "white", ink),
    edge([x, y + 1], [x + 0.264 * Math.cos(a), y + 1 + 0.264 * Math.sin(a)], red, 2.6),
  ];
}
function tank(x, y, liquid, after) {
  const n = liquid ? 4 : after ? 4 : 8;
  return [
    box(x - 0.82, y - 0.67, 1.64, 1.22, "#f1f6f9", ink),
    liquid ? [box(x - 0.79, y - 0.64, 1.58, after ? 0.28 : 0.67, sky, blue)] : [],
    seq(n, (i) =>
      disk([x - 0.55 + (i % 4) * 0.365, y + 0.27 - Math.floor(i / 4) * 0.57], 0.062, teal, teal),
    ),
    gauge(x, y, after && !liquid ? 2.44 : 0.74),
  ];
}
export const result = ["하락", "유지"];
export default function draw() {
  return page(
    [1.15, -1.71].map((y, i) => [
      tank(-1.48, y, i, false),
      tank(1.38, y, i, true),
      arrow([-0.46, y], [0.31, y], gray),
      note(-3.64, y + 0.23, i ? "액체와 증기" : "기체만", ink, 17),
      note(-3.64, y - 0.24, i ? "함께 존재" : "존재", ink, 17),
      note(3.52, y, "압력 " + result[i], i ? teal : red, 19),
    ]),
    guide([-4.45, 0.08], [4.45, 0.08]),
    note(0, -2.71, "점과 액면은 각 상태를 나타내는 모식도", gray, 14),
  );
}
