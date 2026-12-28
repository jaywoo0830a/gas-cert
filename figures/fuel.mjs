// Logos examples/patterns · X11
import {
  page,
  box,
  note,
  seq,
  disk,
  blue,
  ink,
  red,
  sky,
  teal,
} from "./_kit.js";
export const title = "부피가 두 배여도 농도가 같은 까닭";
export const question = "가연성가스가 더 많이 들어 있는 쪽은 어디일까?";
export const result = [2 / 20, 4 / 40];
export const solution =
  "오른쪽의 연료량은 두 배지만 두 혼합기 모두 10 vol%이다.";
function sample(x, n) {
  const w = n * 0.51;
  return [
    box(x - w / 2, -0.87, w, 2.04, "#f7fafb", ink),
    seq(4 * n, (i) => {
      const f = i % 10 === 2;
      return disk(
        [x - w / 2 + 0.255 + (i % n) * 0.51, 0.915 - Math.floor(i / n) * 0.51],
        0.142,
        f ? red : sky,
        f ? red : blue,
      );
    }),
    note(x, 1.76, n * 4 + " L", ink, 19),
    note(x, -1.43, (n * 4) / 10 + " ÷ " + n * 4 + " = 10%", teal, 19),
  ];
}
export default function draw() {
  return page(
    note(0, 2.5, "같은 온도와 압력  ·  점 하나는 1 L", ink, 17),
    sample(-3.13, 5),
    sample(1.77, 10),
    disk([-1.58, -2.3], 0.13, red, red),
    note(-0.9, -2.3, "연료", red),
    disk([0.51, -2.3], 0.13, sky, blue),
    note(1.2, -2.3, "공기", blue),
  );
}
