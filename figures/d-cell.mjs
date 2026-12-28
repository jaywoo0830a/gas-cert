// Logos examples/patterns · C28 · X21
import { ink, blue, red, teal, plum, sky, page, note, arrow, box } from "./_kit.js";
export const title = "부식 전지에서 금속과 토양수가 하는 일";
export const question = "철 원자 두 개가 2가 이온이 될 때 전자 네 개는 어디로 이동하는가?";
export const solution =
  "전자는 강관 내부에서 양극을 떠나 음극으로 간다. 토양수에서는 양이온과 음이온의 이동이 전류를 이어 준다.";
const atoms = 2;
export const result = atoms * 2;
export default function draw() {
  return page(
    box(-4.52, -2.08, 9.04, 1.62, "#e4ebf0", ink),
    box(-4.52, -0.46, 9.04, 2.54, sky, blue),
    note(0, 2.5, "수분이 있는 토양", blue, 19),
    note(0, -2.5, "강관 벽", ink, 19),
    box(-3.9, -0.57, 2.36, 0.23, red, red),
    box(1.54, -0.57, 2.36, 0.23, teal, teal),
    note(-2.72, -0.93, "양극  ·  산화", red),
    note(2.72, -0.93, "음극  ·  환원", teal),
    arrow([-2.72, -0.29], [-2.72, 1.05]),
    note(-2.72, 1.5, "철 이온 용출", red),
    arrow([2.72, 1.05], [2.72, -0.29], teal),
    note(2.72, 1.5, "산소 공급", teal),
    arrow([-2.69, -1.6], [2.69, -1.6], ink),
    note(0, -1.26, "전자 " + result + "개", ink, 15),
    arrow([-0.91, 0.6], [0.91, 0.6], blue),
    arrow([0.91, 0.14], [-0.91, 0.14], plum),
    note(0, 1.03, "이온 이동", blue, 15),
  );
}
