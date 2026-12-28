// Logos examples/patterns · X10 · P30
import { ink, blue, red, gray, sky, seq, page, note, edge, guide, arrow, disk, box, path } from "./_kit.js";
export const title = "흡입이 늦게 시작되는 까닭";
export const question = "피스톤이 왼쪽 끝에서 오른쪽으로 돌아서는 순간부터 새 기체가 들어올까?";
export const solution =
  "왼쪽 끝에도 고압 기체가 남는다. 그 기체가 팽창해 실린더 압력이 흡입측보다 충분히 낮아져야 흡입 밸브가 열린다.";
const gap = 0.8,
  expanded = 3.2;
export const result = expanded / gap;
function cylinder(y, length, caption, color) {
  const x = -3.75 + length;
  return [
    box(-3.75, y - 0.7, length, 1.4, length === gap ? "#fbe4d2" : sky, color),
    edge([x, y], [4.2, y], gray, 10),
    box(x, y - 0.694, 0.32, 1.388, ink, ink),
    edge([x + 0.16, y - 0.64], [x + 0.16, y + 0.64], ink, 9),
    path(
      [
        [3.4, y + 0.7],
        [-3.75, y + 0.7],
        [-3.75, y - 0.7],
        [3.4, y - 0.7],
      ],
      ink,
      3,
    ),
    seq(8, (i) =>
      disk([-3.75 + (length * ((i % 4) + 0.5)) / 4, y + (i < 4 ? 0.28 : -0.28)], 0.062, color, color),
    ),
    note(1.6, y + 0.4, caption, color, 16),
    arrow([x + 0.45, y - 0.38], [x + 1.65, y - 0.38]),
  ];
}
export default function draw() {
  return page(
    note(0, 2.58, "같은 기체가 차지하는 공간", ink, 18),
    cylinder(1.32, gap, "토출 직후", red),
    cylinder(-1.16, expanded, "재팽창 끝", blue),
    guide([-2.95, 0.58], [-2.95, -2.05]),
    guide([-0.55, -1.86], [-0.55, -2.23]),
    edge([-2.95, -2.05], [-0.55, -2.05]),
    note(-1.75, -2.43, "새 기체를 받지 못한 행정", ink, 16),
  );
}
