// Logos examples/patterns · P02 · D14
import {
  ink,
  blue,
  red,
  teal,
  gray,
  sky,
  mint,
  page,
  note,
  edge,
  guide,
  arrow,
  disk,
  face,
  box,
  path,
} from "./_kit.js";
export const title = "수면은 6 m 높지만 필요한 양정은 8 m";
export const question = "물이 올라가는 높이와 펌프가 주어야 할 양정은 왜 다를까?";
export const solution =
  "두 수면의 압력이 같아도 관로를 지날 때 에너지가 소모된다. 높이차에 관로 손실수두를 더한다.";
const rise = 6,
  loss = 2,
  scale = 0.48;
export const result = rise + loss;
const y0 = -1.43,
  y1 = y0 + rise * scale;
function reservoir(x, y) {
  return [
    box(x, y - 0.83, 1.86, 0.83, sky, sky),
    path(
      [
        [x, y + 0.45],
        [x, y - 0.83],
        [x + 1.86, y - 0.83],
        [x + 1.86, y + 0.45],
      ],
      ink,
      2.4,
    ),
    edge([x, y], [x + 1.86, y], blue, 2.5),
    note(x + 0.93, y + 0.29, "대기", gray, 15),
  ];
}
export default function draw() {
  return page(
    reservoir(-4.64, y0),
    reservoir(0.04, y1),
    path(
      [
        [-3.87, y0 - 0.42],
        [-0.64, y0 - 0.42],
        [-0.64, y1 - 0.42],
        [0.8, y1 - 0.42],
      ],
      teal,
      5,
    ),
    arrow([-0.64, -0.6], [-0.64, 0.44], teal),
    arrow([0.32, 1.03], [1.38, 1.03], teal),
    disk([-1.76, y0 - 0.42], 0.4, mint, teal),
    face(
      [
        [-1.95, -2.04],
        [-1.95, -1.66],
        [-1.55, -1.85],
      ],
      teal,
      teal,
    ),
    note(-1.76, -2.56, "펌프", teal, 16),
    guide([-3.62, y1], [0.04, y1]),
    guide([-2.78, y0], [-1.71, y0]),
    edge([-2.16, y0], [-2.16, y1], blue),
    note(-3.31, 0.22, "높이차", blue, 16),
    note(-3.31, -0.23, "6 m", blue, 19),
    note(0.65, -0.31, "관로 손실", red, 15),
    note(0.65, -0.79, "2 m", red, 18),
    box(2.57, -1.87, 1.88, rise * scale, sky, blue),
    box(2.57, -1.87 + rise * scale, 1.88, loss * scale, "#ffead6", red),
    note(3.51, -0.45, "6 m", blue, 20),
    note(3.51, 1.49, "2 m", red, 18),
    note(3.51, 2.45, "필요한 양정", ink, 17),
    note(3.51, -2.36, "합계 " + result + " m", ink, 19),
  );
}
