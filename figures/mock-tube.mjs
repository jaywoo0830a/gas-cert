// Logos examples/patterns · 두 자유 표면의 높이 차
import { page, face, path, edge, arrow, guide, note, ink, sky, blue, red, teal } from "./_kit.js";

export const title = "U자관의 두 자유 표면";
export const question = "용기에 연결된 쪽의 게이지압을 구하라.";
const height = 0.30;
export const result = -9.8 * height;
export const solution = "대기 쪽 액면이 낮다. 물기둥 높이 차에 해당하는 압력만큼 용기 압력이 낮다.";

export default function draw() {
  const left = 0.95, right = -0.6;
  const outside = [[-3, 1.85], [-3, -2.1], [1, -2.1], [1, 1.85]];
  const inside = [[-2.1, 1.85], [-2.1, -1.35], [0.1, -1.35], [0.1, 1.85]];
  return page(
    face([[-3, left], ...outside.slice(1, 3), [1, right], [0.1, right],
      ...inside.slice(1, 3).reverse(), [-2.1, left]], sky, blue),
    path(outside, ink, 2.5), path(inside, ink, 2.5),
    note(-2.55, 2.3, "용기와 연결", blue, 19),
    note(0.55, 2.3, "대기 개방", teal, 19),
    guide([-2.1, left], [2.6, left]), guide([1, right], [2.6, right]),
    edge([2.2, left], [2.2, right], red, 1.3),
    [left, right].map((y) => arrow([2.2, (left + right) / 2], [2.2, y], red)),
    note(3.35, 0.18, height.toFixed(2) + " m", red, 20),
    note(-1, -1.73, "물", blue, 18),
  );
}
