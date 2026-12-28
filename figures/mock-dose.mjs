// Logos examples/patterns · 시간 구간 폭을 그대로 살린 농도 이력
import { page, note, edge, box, ink, blue, teal, sky, mint, gray, seq } from "./_kit.js";

export const title = "8시간 농도 기록";
export const question = "세 구간을 합친 시간가중평균은 얼마인가?";
const periods = [[0, 3, 24], [3, 5, 0], [5, 8, 8]];
export const result = periods.reduce((s, [a, b, v]) => s + (b - a) * v, 0) / 8;
export const solution = "농도와 지속 시간의 곱을 더한 뒤 8시간으로 나눈다.";
const y = (v) => -1.5 + 0.13 * v;
export default function draw() {
  return page(
    note(-3.38, 2.42, "농도 (ppm)", ink, 17),
    seq(4, (i) => [
      edge([-4, y(8 * i)], [4, y(8 * i)], "#dce4e9", 1),
      note(-4.37, y(8 * i), 8 * i, gray, 14),
    ]),
    periods.map(([a, b, v]) => [
      v ? box(a - 4, y(0), b - a, y(v) - y(0), a ? mint : sky, a ? teal : blue) : [],
      note((a + b) / 2 - 4, v ? y(v / 2) : y(0) + 0.35, v + " ppm", a ? teal : blue, 18),
    ]),
    edge([-4, y(0)], [4, y(0)], ink), edge([-4, y(0)], [-4, y(27)], ink),
    seq(9, (i) => [
      edge([i - 4, y(0)], [i - 4, y(0) - 0.1], ink, 1.3),
      note(i - 4, -1.86, i, ink, 15),
    ]),
    note(0, -2.48, "경과 시간 (h)", ink, 17),
  );
}
