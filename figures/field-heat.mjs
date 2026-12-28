// Logos examples/patterns · 구간별 직선과 수평 구간의 길이
import { chart, edge, note, guide, dot, blue, teal, red } from "./_kit.js";
export const title = "일정 압력에서의 가열 곡선";
export const question = "상변화에 쓰인 열은 1 kg당 얼마인가?";
const points = [[0, 10], [30, 40], [120, 40], [150, 76]];
export const result = (points[2][0] - points[1][0]) * 4 / 2;
export const solution = "기화 구간의 길이에 열률을 곱하고 전체 질량으로 나눈다.";
export default function draw() {
  return chart([0, 150], [0, 80], "시간 (s)", "온도 (°C)",
    [blue, red, teal].map((color, i) => edge(points[i], points[i + 1], color, 3.5)),
    points.slice(1, 3).map((pt) => [guide(pt, [pt[0], 0]), dot(pt, "", red)]),
    note(75, 50, "일정한 열 공급  ·  4 kJ/s", red, 17));
}
