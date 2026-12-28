// Logos examples/patterns · M18 · X10
import {
  ink,
  blue,
  red,
  teal,
  gray,
  sky,
  mint,
  seq,
  page,
  note,
  edge,
  guide,
  arrow,
  disk,
  box,
  path,
} from "./_kit.js";
export const title = "액체에 일을 주는 두 가지 방법";
export const question =
  "한 번에 가둔 부피를 밀어내는 펌프와, 회전 날개를 지나며 계속 에너지를 받는 펌프를 구별해 보자.";
export const solution =
  "왼쪽 왕복식은 용적형이다. 오른쪽 원심식은 회전하는 날개 사이를 지나는 액체에 에너지를 준다.";
const pt = (r, a) => [2.42 + r * Math.cos(a), r * Math.sin(a)];
export const result = ["왕복 펌프", "원심 펌프"];
export default function draw() {
  return page(
    guide([0, -2.35], [0, 2.5]),
    note(-2.46, 2.35, result[0], blue, 20),
    note(2.42, 2.35, result[1], teal, 20),
    box(-3.4, -1.04, 2.16, 2.08, sky, blue),
    edge([-4.69, 0], [-3.41, 0], gray, 10),
    edge([-3.38, -1.04], [-3.38, 1.04], ink, 13),
    arrow([-4.53, 0.61], [-3.64, 0.61], red),
    box(-1.29, -0.26, 0.84, 0.52, sky, sky),
    arrow([-2.58, 0], [-0.28, 0], blue),
    note(-2.5, -2.08, "공간을 줄여 밀어낸다", blue, 17),
    disk([2.42, 0], 1.47, mint, teal),
    seq(6, (i) =>
      path(
        seq(22, (j) => pt(0.38 + j * 0.051, (i * Math.PI) / 3 - 0.85 * (j / 21) ** 2)),
        teal,
        4,
      ),
    ),
    disk([2.42, 0], 0.4, "white", teal),
    disk([2.42, 0], 0.095, teal, teal),
    [0, 1, 2].map((i) =>
      arrow(pt(1.02, (i * Math.PI) / 3 + 0.1), pt(1.97, (i * Math.PI) / 3 - 0.26), blue),
    ),
    note(2.44, -2.08, "가운데로 들어와 바깥으로", teal, 17),
  );
}
