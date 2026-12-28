// Logos examples/patterns · 두 운전 조건의 속도를 공통 원점에서 비교한다.
import { page, note, edge, box, ink, sky, mint, blue, teal } from "./_kit.js";
export const title = "버너 출구에서의 속도 비교";
export const question = "두 조건 중 불꽃이 출구에서 떨어지기 쉬운 것은?";
const data = [[0.25, 0.40], [0.65, 0.40]];
export const result = data.findIndex(([flow, flame]) => flow > flame) === 1 ? "B" : "A";
export const solution = "유출 속도가 화염 전파 속도보다 큰 조건을 찾는다.";
export default function draw() {
  return page(
    note(0, 2.52, "버너 출구의 속도 (m/s)", ink, 19),
    data.map((row, i) => {
      const y = 1.17 - i * 2.4;
      return [
        note(-4.34, y, i ? "B" : "A", ink, 22), edge([-1.59, y - 0.77], [-1.59, y + 0.77], ink),
        row.map((v, j) => {
          const h = y + (j ? -0.38 : 0.38), c = j ? teal : blue;
          return [
            note(-2.92, h, j ? "화염 전파" : "유출", c, 17),
            box(-1.58, h - 0.226, 7.65 * v, 0.452, j ? mint : sky, c),
            note(-1.02 + 7.65 * v, h, v.toFixed(2), c, 17),
          ];
        }),
      ];
    }));
}
