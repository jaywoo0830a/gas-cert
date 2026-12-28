// Logos examples/patterns · 피크 위치와 적분 면적
import { chart, fn, shade, note, blue, teal, red, guide } from "./_kit.js";
export const title = "먼저 나온 물질이 더 많을까";
export const question = "폭이 넓고 낮은 B가 A보다 넓은 면적을 가질 수 있을까?";
export const result = [8 * 0.26, 5 * 0.8];
export const solution = "두 피크의 모양이 같다면 상대 면적은 높이와 폭의 곱을 비교하면 된다.";
const peak = (x, h, w) => (t) => h * Math.exp(-(((t - x) / w) ** 2));
function trace(x, h, w, a, b, c) {
  const f = peak(x, h, w);
  return [shade(f, a, b, 0, c), fn(f, a, b, c), guide([x, 0], [x, h], c)];
}
export default function draw() {
  return chart(
    [0, 10],
    [0, 10],
    "주입 뒤 시간 (분)",
    "검출기 응답",
    trace(2, 8, 0.26, 0, 3.5, blue),
    trace(7, 5, 0.8, 3.5, 10, teal),
    note(2, 9, "A  ·  2분", blue),
    note(7, 6, "B  ·  7분", teal),
    note(6.4, 8.5, "높이 A > B   /   면적 A < B", red, 16),
  );
}
