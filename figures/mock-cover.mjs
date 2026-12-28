// Logos examples/patterns · 하나의 지표선을 공유하는 두 관
import { page, edge, disk, note, arrow, guide, ink, blue, sky, mint, teal, red, gray } from "./_kit.js";

export const title = "관 중심과 바닥 외면의 깊이";
export const question = "두 토피의 차는 얼마인가?";
const a = { x: -3, depth: 1.4, diameter: 0.4, offset: 0, color: blue, fill: sky };
const b = { x: 1.25, depth: 1.7, diameter: 0.6, offset: 0.3, color: teal, fill: mint };
export const result = +((a.depth - a.diameter / 2) - (b.depth - b.diameter)).toFixed(2);
export const solution = "중심 깊이에서는 반지름, 바닥 깊이에서는 외경을 뺀다.";
function pipe({ x, depth, diameter, offset, color, fill }, name) {
  const scale = 1.92, top = 1.75, bottom = top - depth * scale;
  const y = bottom + offset * scale, radius = diameter * scale / 2;
  const dim = x + 1.37;
  return [
    note(x, 2.25, name + "관", color, 20),
    disk([x, y], radius, fill, color), disk([x, y], 0.032, ink, ink),
    guide([x, bottom], [dim + 0.22, bottom], color),
    edge([dim, top], [dim, bottom], red, 1.3),
    [top, bottom].map((v) => arrow([dim, (top + bottom) / 2], [dim, v], red)),
    note(dim + 0.79, (top + bottom) / 2, depth.toFixed(2) + " m", red, 16),
    note(x, -2.23, "외경 " + diameter.toFixed(2) + " m", color, 17),
  ];
}
export default function draw() {
  return page(
    edge([-4.5, 1.75], [4.5, 1.75], ink, 2.5), note(0, 2.1, "지표면", gray, 15),
    pipe(a, "A"), pipe(b, "B"),
  );
}
