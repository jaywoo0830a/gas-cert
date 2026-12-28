// Logos examples/patterns · 두 영점에서 같은 물리량 읽기
import { page, note, seq, edge, arrow, guide, blue, teal, red, ink } from "./_kit.js";
export const title = "세 눈금이 가리키는 한 압력";
export const question = "대기압이 100 kPa일 때 진공도 40 kPa의 절대압은?";
export const result = 100 - 40;
export const solution = "절대압은 60 kPa, 게이지압은 −40 kPa이다.";
const y = (p) => p / 25 - 2;
function scale(x, zero, name, c) {
  return [
    note(x, 2.56, name, c, 18),
    edge([x, y(0)], [x, y(100)], c),
    seq(6, (i) => [
      edge([x - 0.1, y(20 * i)], [x + 0.1, y(20 * i)], c),
      note(x - 0.57, y(20 * i), i * 20 - zero, i === 3 ? red : c, 16),
    ]),
  ];
}
export default function draw() {
  return page(
    scale(-3.2, 0, "절대압", blue),
    scale(0.7, 100, "게이지압", teal),
    [0, 60, 100].map((p, i) => [
      guide([-3.1, y(p)], [-0.45, y(p)], i === 1 ? red : ink),
      note(2.78, y(p), ["완전 진공", "탱크 내부", "바깥 대기"][i], i === 1 ? red : ink),
    ]),
    arrow([1.35, y(100)], [1.35, y(60)], red),
    note(2.9, 1.21, "진공도 40", red, 17),
    note(0, -2.63, "단위  kPa", ink, 16),
  );
}
