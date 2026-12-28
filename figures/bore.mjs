// Logos examples/patterns · D19 · D11
import { ink, blue, teal, gray, page, note, edge, disk } from "./_kit.js";
export const title = "겉지름이 같은 두 강관";
export const question = "두께가 두꺼워지면 가스가 실제로 통과하는 지름은 얼마나 줄어들까?";
export const solution = "관의 양쪽 벽을 모두 빼야 한다. 두께가 2 mm 늘면 내경은 4 mm 줄어든다.";
const D = 60,
  thickness = [3, 5],
  radius = 1.61;
export const result = thickness.map((t) => D - 2 * t);
function ring(x, i) {
  const r = (radius * result[i]) / D;
  return [
    disk([x, 0], radius, i ? teal : blue, ink),
    disk([x, 0], r, "white", ink),
    edge([x - r, 0], [x + r, 0], ink),
    [-1, 1].map((s) => edge([x + s * r, -0.13], [x + s * r, 0.13], ink)),
    note(x, 0.49, "내경", gray, 16),
    note(x, -0.46, result[i] + " mm", ink, 21),
    note(x, -2.03, "벽 두께 " + thickness[i] + " mm", i ? teal : blue, 19),
  ];
}
export default function draw() {
  return page(
    note(0, 2.48, "외경 60 mm인 두 관의 단면", ink, 20),
    ring(-2.28, 0),
    ring(2.28, 1),
    note(0, -2.67, "원리 설명용 치수", gray, 14),
  );
}
