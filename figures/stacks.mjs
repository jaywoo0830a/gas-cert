// Logos examples/patterns · D19 · X21
import { ink, red, teal, mint, page, note, guide, arrow, face, path } from "./_kit.js";
export const title = "방출하는 벤트와 연소시키는 플레어";
export const question = "두 굴뚝의 끝에서 일어나는 현상은 무엇이 다를까?";
export const solution =
  "벤트는 연소시키지 않고 정해진 경로로 내보낸다. 플레어는 가연성 가스를 연소시켜 방출한다.";
function tower(x, i) {
  const c = i ? red : teal;
  return [
    path(
      [
        [x - 1.49, -1.42],
        [x, -1.42],
        [x, 0.76],
      ],
      ink,
      21,
    ),
    path(
      [
        [x - 1.49, -1.42],
        [x, -1.42],
        [x, 0.76],
      ],
      i ? "#ffe2c2" : mint,
      16,
    ),
    arrow([x, -1.06], [x, 0.53], c),
    note(x, -2.07, i ? "플레어 스택" : "벤트 스택", c, 20),
    note(x, -2.56, i ? "연소 후 배출" : "비연소 방출", ink, 16),
  ];
}
export const result = ["방출", "연소"];
export default function draw() {
  return page(
    tower(-2.31, 0),
    tower(2.31, 1),
    guide([0, -2.57], [0, 2.6]),
    [-1, 0, 1].map((i) =>
      arrow([-2.31 + i * 0.14, 0.98], [-2.31 + i * 0.99, 2.21 - 0.25 * Math.abs(i)], teal),
    ),
    face(
      [
        [2.31, 0.81],
        [1.83, 1.16],
        [1.77, 1.68],
        [2.06, 1.47],
        [2.28, 2.56],
        [2.55, 1.93],
        [2.84, 2.11],
        [2.94, 1.37],
        [2.71, 0.98],
      ],
      "#ffba68",
      red,
    ),
    face(
      [
        [2.31, 0.91],
        [2.11, 1.22],
        [2.39, 1.86],
        [2.6, 1.22],
      ],
      "#fff1c7",
      "#fff1c7",
    ),
  );
}
