// Logos examples/patterns · X16 · P14
import { ink, blue, red, teal, sky, mint, page, note, edge, arrow, disk, box } from "./_kit.js";
export const title = "오토클레이브의 각 부분";
export const question = "내용물의 온도를 고르게 하고 서로 잘 접촉하게 하는 부분은 어디일까?";
export const solution =
  "교반 날개는 내용물을 섞는다. 온도계와 압력계는 서로 다른 물리량을 측정하며 과압 보호장치는 별도의 역할을 한다.";
export const result = "교반기";
export default function draw() {
  return page(
    box(-1.92, -2.12, 3.84, 3.35, "#ffebd3", red),
    box(-1.64, -1.87, 3.28, 3.31, "#f9fbfc", ink),
    box(-1.6, -1.83, 3.2, 1.86, sky, sky),
    edge([-1.6, 0.03], [1.6, 0.03], blue),
    edge([-1.89, 1.45], [1.89, 1.45], ink, 8),
    edge([0, -1.05], [0, 1.99], ink, 5),
    box(-0.37, 1.94, 0.74, 0.58, mint, teal),
    edge([-0.74, -1.04], [0.74, -1.04], teal, 9),
    arrow([-0.66, -0.57], [0.65, -0.57], teal),
    edge([-1.12, 1.45], [-1.12, 1.91]),
    disk([-1.12, 2.18], 0.34, "white", ink),
    edge([-1.12, 2.18], [-0.97, 2.37], red),
    note(-3.06, 2.18, "압력계", ink, 18),
    edge([-2.4, 2.18], [-1.47, 2.18]),
    edge([1.16, 1.45], [1.16, 1.88]),
    box(0.95, 1.87, 0.42, 0.42, mint, teal),
    edge([1.38, 2.08], [2.02, 2.08]),
    note(3.26, 2.08, "과압 보호장치", ink, 16),
    edge([-1.11, 1.26], [-1.11, -0.74], red, 3),
    disk([-1.11, -0.74], 0.095, red, red),
    edge([-1.11, 0.73], [-2.51, 0.73], red),
    note(-3.15, 0.73, "온도계", red, 17),
    edge([0.87, -1.04], [2.52, -1.04], teal),
    note(3.31, -1.04, "교반 날개", teal, 17),
    note(0, -2.56, "바깥 재킷으로 가열하거나 냉각한다", red, 16),
  );
}
