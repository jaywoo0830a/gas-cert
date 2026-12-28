// Logos examples/patterns · P25 · D07
import { ink, blue, red, teal, sky, mint, page, note, arrow, box } from "./_kit.js";
export const title = "전기에서 물까지 전달되는 동력";
export const question = "효율이 서로 다른 전동기와 펌프를 차례로 지나면 물이 받는 동력은 얼마일까?";
export const solution =
  "전동기는 전력을 축동력으로 바꾸고 펌프는 축동력의 일부를 액체에 전달한다. 효율은 단계별로 곱한다.";
const input = 5,
  shaft = input * 0.8,
  water = shaft * 0.75;
export const result = water;
export default function draw() {
  return page(
    [
      [-3.4, "전기 입력", input, ink, "#eef2f6"],
      [0, "축동력", shaft, blue, sky],
      [3.4, "수동력", water, teal, mint],
    ].map(([x, name, n, c, f]) => [
      box(x - 1.18, -0.38, 2.36, 1.75, f, c),
      note(x, 0.88, name, c, 19),
      note(x, 0.13, n + " kW", c, 22),
    ]),
    [-1.7, 1.7].map((x, i) => [
      arrow([x - 0.51, 0.5], [x + 0.51, 0.5], ink),
      note(x, 2.19, i ? "펌프 75%" : "전동기 80%", ink, 18),
      arrow([x, 0.22], [x, -1.18], red),
      note(x, -1.56, "손실 1 kW", red, 16),
    ]),
    note(0, -2.4, "전체 효율   3 ÷ 5 = 60%", teal, 19),
  );
}
