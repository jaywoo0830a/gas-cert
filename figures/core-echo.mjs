// Logos examples/patterns · 두께와 반사파 시간의 대응
import { page, note, box, edge, arrow, path, guide, sky, mint, blue, teal, red, ink, gray } from "./_kit.js";
export const title = "초음파 두께 측정의 왕복 시간";
export const question = "강판 안에서 음파가 왕복한 경로는 두께의 몇 배일까?";
const thickness = 11.8, speed = 5.9;
export const result = 2 * thickness / speed;
export const solution = "왕복 시간 4 μs에 음속을 곱한 뒤 2로 나누면 11.8 mm다.";
export default function draw() {
  return page(
    note(0, 2.52, "판의 두께와 반사 신호의 시간차", ink, 20),
    box(-4.36, -1.29, 3.52, 2.43, sky, blue), box(-3.35, 1.14, 1.5, 0.77, mint, teal),
    note(-2.6, 1.52, "탐촉자", teal, 16), note(-2.6, -1.68, "강판 뒷면", blue, 16),
    arrow([-2.98, 1.06], [-2.98, -1.17], red), arrow([-2.22, -1.17], [-2.22, 1.06], red),
    note(-3.71, 0, "진행", red, 15), note(-1.49, 0, "반사", red, 15),
    edge([0, -1.29], [4.5, -1.29], gray),
    [0.56, 3.87].map((x, i) => [
      path([[x - 0.24, -1.28], [x, 0.83], [x + 0.24, -1.28]], blue, 2.8),
      guide([x, 0.9], [x, 1.49], gray),
      note(x, -1.67, i ? "뒷면" : "앞면", blue, 16),
    ]),
    edge([0.56, 1.24], [3.87, 1.24], teal), note(2.21, 1.65, "시간차 " + result + " μs", teal, 17),
    note(2.21, -0.28, "시간 →", gray, 15),
    note(0, -2.49, "5.9 mm/μs  ×  " + result + " μs  ÷  2  ＝  " + thickness + " mm", ink, 18),
  );
}
