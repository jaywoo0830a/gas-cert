// Logos examples/patterns · D07 · D30
import { ink, blue, red, teal, gray, sky, mint, page, note, edge, arrow, box, path } from "./_kit.js";
export const title = "한 탱크에서 출발하는 두 경로";
export const question = "같은 LPG라도 연소기로 보낼 때와 다른 탱크로 옮길 때 필요한 장치가 왜 다를까?";
export const solution = "위 경로는 액체를 증기로 바꾸고 압력을 맞춘다. 아래 경로는 액체인 채로 옮긴다.";
const top = 1.18,
  bottom = -1.31;
const block = (x, y, s, c, f) => [box(x - 1.02, y - 0.47, 2.04, 0.94, f, c), note(x, y, s, c, 19)];
export const result = ["기화기", "압력조정기", "액체 펌프"];
export default function draw() {
  return page(
    box(-4.67, -1.62, 1.86, 3.24, "#f7fafc", ink),
    box(-4.64, -1.59, 1.8, 1.99, sky, sky),
    edge([-4.66, 0.4], [-2.82, 0.4], blue),
    note(-3.75, 1, "증기", gray),
    note(-3.75, -0.51, "액체", blue, 19),
    note(-3.75, 2.05, "LPG 탱크", ink, 18),
    note(0.79, 2.35, "①  기체로 사용한다", teal, 20),
    note(0.79, -0.2, "②  액체로 옮긴다", blue, 20),
    path(
      [
        [-2.81, 0.03],
        [-2.46, 0.03],
        [-2.46, top],
      ],
      blue,
      3,
    ),
    arrow([-2.46, top], [-1.94, top], blue),
    block(-0.91, top, result[0], red, "#fff0df"),
    arrow([0.11, top], [0.91, top], teal),
    block(1.94, top, result[1], teal, mint),
    arrow([2.96, top], [3.67, top], teal),
    note(4.21, top, "연소기", teal),
    arrow([-2.81, bottom], [-0.52, bottom], blue),
    block(0.51, bottom, result[2], blue, sky),
    arrow([1.53, bottom], [3.23, bottom], blue),
    note(4.02, bottom, "다른 탱크", blue),
    note(0.05, -2.48, "기능을 비교하는 두 예시 경로", gray, 15),
  );
}
