// Logos examples/patterns · 선형 계기의 영점과 측정 폭
import { chart, edge, note, dot, blue, teal } from "./_kit.js";
export const title = "온도와 전송 전류";
export const question = "전송 전류 16 mA에 대응하는 온도는?";
const start = [4, -20], end = [20, 80];
export const result = start[1] + (end[1] - start[1]) * (16 - start[0]) / (end[0] - start[0]);
export const solution = "신호 범위에서의 위치를 온도 범위에 옮긴다.";
export default function draw() {
  return chart([0, 20], [-20, 80], "전류 (mA)", "온도 (°C)",
    edge(start, end, blue, 3.5), dot(start, "", teal), dot(end, "", teal),
    note(8.6, -11, "4 mA  ·  −20 °C", teal, 16),
    note(15.57, 72, "20 mA  ·  80 °C", teal, 16));
}
