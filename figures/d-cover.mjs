// Logos examples/patterns · D11 · D06
import { ink, blue, teal, gray, sky, page, note, dot, edge, guide, arrow, disk, box } from "./_kit.js";
export const title = "중심선이 같은 두 관의 토피";
export const question = "중심 깊이가 모두 1.20 m일 때 어느 관의 상단이 지표에 더 가까운가?";
export const solution =
  "외경 0.60 m인 B관이다. 중심 깊이에서 바깥 반지름을 뺀 토피는 A관 1.05 m, B관 0.90 m다.";
const center = 1.2,
  diameters = [0.3, 0.6],
  scale = 2.5,
  ground = 1.92,
  cy = ground - center * scale;
export const result = diameters.map((d) => center - d / 2);
function pipe(x, d, i) {
  const r = (d / 2) * scale,
    top = cy + r;
  return [
    disk([x, cy], r, sky, blue),
    disk([x, cy], r - 0.08, "white", blue),
    dot([x, cy], "", ink),
    guide([x - 1.25, top], [x, top]),
    arrow([x - 1.1, ground], [x - 1.1, top], teal),
    note(x - 0.1, (ground + top) / 2, result[i].toFixed(2) + " m", teal, 18),
    note(x, -2.29, (i ? "B" : "A") + "   외경 " + d.toFixed(2) + " m", blue, 16),
  ];
}
export default function draw() {
  return page(
    box(-4.72, -1.97, 9.44, ground + 1.97, "#fbf1df", "#fbf1df"),
    edge([-4.72, ground], [4.72, ground]),
    note(-3.9, 2.32, "지표면"),
    note(1.4, 2.32, "공통 중심 깊이   1.20 m", ink, 18),
    diameters.map((d, i) => pipe(-2.15 + 4.55 * i, d, i)),
    guide([-4.6, cy], [4.6, cy]),
    note(-0.06, cy + 0.28, "중심선", gray, 14),
  );
}
