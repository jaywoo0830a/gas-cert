// Logos examples/patterns · 수면과 축 중심을 나란히 비교하는 흡입 계통
import { page, box, disk, face, path, arrow, note, guide, edge, ink, red, blue, teal, mint, sky } from "./_kit.js";

export const title = "흡입 계통의 수두";
export const question = "유효 흡입수두와 필요 흡입수두의 차를 구하라.";
const p = 10, vapor = 2, lift = 2.5, loss = 1;
export const result = p - vapor - lift - loss;
export const solution = "펌프의 축 중심이 더 높으므로 수면의 위치수두는 음수다.";
export default function draw() {
  const level = -0.78, pump = 1.28, dim = 0.32;
  return page(
    box(-4.35, -2.28, 3.35, level + 2.28, sky, blue),
    path([[-4.35, 0.04], [-4.35, -2.28], [-1, -2.28], [-1, 0.04]], ink, 2.4),
    note(-2.66, 0.29, "수면 절대압 수두", ink, 16),
    note(-2.66, -0.28, p.toFixed(1) + " m", blue, 20),
    note(-2.91, -1.38, "증기압 수두", ink, 16),
    note(-2.91, -1.86, vapor.toFixed(1) + " m", blue, 19),
    path([[-1.55, -1.76], [-1.55, pump], [2.66, pump]], teal, 5),
    arrow([-0.88, pump], [-0.18, pump], teal),
    disk([3.14, pump], 0.48, mint, teal),
    face([[2.99, pump - 0.22], [2.99, pump + 0.22], [3.35, pump]], teal, teal),
    arrow([3.62, pump], [4.4, pump], teal),
    note(3.12, 2.19, "펌프", ink, 18),
    note(-0.22, 2.12, "흡입 손실 " + loss.toFixed(1) + " m", teal, 18),
    guide([-1, level], [3.72, level]),
    edge([dim, level], [dim, pump], red, 1.5),
    [level, pump].map((y) => arrow([dim, 0.23], [dim, y], red)),
    note(1.19, 0.25, lift.toFixed(1) + " m", red, 18),
    note(1.87, -1.72, "기준 높이  ·  펌프 축 중심", ink, 16),
  );
}
