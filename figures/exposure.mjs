// Logos examples/patterns · 계단형 자료의 넓이와 등가 높이
import { page, edge, box, guide, seq, note, teal, ink, red, blue, mint } from "./_kit.js";
export const title = "짧은 노출과 긴 노출을 합치는 법";
export const question = "2시간에 40 ppm, 6시간에 8 ppm이었다면?";
export const result = (2 * 40 + 6 * 8) / 8;
export const solution = "두 넓이의 합 128을 전체 8시간으로 나눈다.";
const y = (c) => -1.6 + c * 0.086;
export default function draw() {
  return page(
    note(0, 2.56, "농도 × 시간은 색칠한 넓이", ink, 19),
    box(-4, y(0), 2, y(40) - y(0)),
    box(-2, y(0), 6, y(8) - y(0), mint, teal),
    edge([-4, -1.6], [4, -1.6]),
    seq(5, (i) => note(i * 2 - 4, -1.91, i * 2, ink, 15)),
    note(-3, 1.35, "40 ppm", blue),
    note(1, -1.25, "8 ppm", teal),
    guide([-4, y(result)], [4, y(result)], red),
    note(1.36, 0.22, "8시간 평균  16 ppm", red),
    note(0, -2.48, "시간 (h)  ·  가상 측정값", ink, 16),
  );
}
