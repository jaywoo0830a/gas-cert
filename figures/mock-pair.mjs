// Logos examples/patterns · 유체가 지나는 경로별로 펌프 기호를 반복한다.
import { page, path, disk, face, arrow, note, guide, sky, blue, teal, mint, ink } from "./_kit.js";

export const title = "두 대를 잇는 두 가지 방식";
export const question = "위 계통의 양정과 아래 계통의 유량을 구하라.";
const heads = [10, 12], flows = [4, 5];
export const result = [heads[0] + heads[1], flows[0] + flows[1]];
export const solution = "위쪽은 유량이 같은 두 펌프의 양정을, 아래쪽은 양정이 같은 두 갈래의 유량을 더한다.";

function pump(x, y, color, fill) {
  return [
    disk([x, y], 0.37, fill, color),
    face([[x - 0.12, y - 0.17], [x - 0.12, y + 0.17], [x + 0.17, y]], color, color),
  ];
}
export default function draw() {
  return page(
    note(-3.38, 2.23, "유량 3 L/s", ink, 17),
    arrow([-4.18, 1.55], [-1.87, 1.55], blue),
    arrow([-1.13, 1.55], [1.13, 1.55], blue),
    arrow([1.87, 1.55], [4.15, 1.55], blue),
    [-1.5, 1.5].map((x, i) => [
      pump(x, 1.55, blue, sky), note(x, 2.33, heads[i] + " m", blue, 18),
    ]),
    guide([-4.55, 0.55], [4.55, 0.55]),
    note(-3.45, -0.62, "양정 8 m", ink, 17),
    arrow([-4.18, -1.25], [-2.12, -1.25], teal),
    arrow([2.12, -1.25], [4.15, -1.25], teal),
    [-0.48, -2.02].map((y, i) => [
      path([[-2.12, -1.25], [-2.12, y], [2.12, y], [2.12, -1.25]], teal, 2.3),
      pump(-0.92, y, teal, mint),
      note(0.72, y + 0.31, flows[i] + " L/s", teal, 18),
    ]),
  );
}
