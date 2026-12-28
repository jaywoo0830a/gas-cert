// Logos examples/patterns · D11, D14
import {
  page,
  note,
  box,
  edge,
  guide,
  blue,
  ink,
  teal,
  mint,
  red,
  sky,
} from "./_kit.js";
export const title = "한 농도, 두 가지 눈금";
export const question = "하한이 5 vol%일 때 20%LEL은 어디일까?";
const low = 5,
  high = 15,
  reading = 20;
export const result = (low * reading) / 100;
export const solution = "검지기 눈금 20은 하한의 5분의 1이므로 1 vol%이다.";
const x = (v) => -4.2 + 0.42 * v;
export default function draw() {
  return page(
    note(0, 2.56, "공기 속 메탄의 부피 농도 (vol%)", ink, 19),
    [
      [0, low, sky, blue, "연료 부족"],
      [low, high, mint, teal, "화염 전파 가능"],
      [high, 20, "#fce5d8", red, "연료 과다"],
    ].map(([a, b, f, c, label]) => [
      box(x(a), 0.63, x(b) - x(a), 0.92, f, c),
      note(x((a + b) / 2), 1.09, label, c, 17),
    ]),
    [0, low, high, 20].map((v) => note(x(v), 1.92, v, ink, 17)),
    note(x(low), 0.24, "하한", teal, 16),
    note(x(high), 0.24, "상한", red, 16),
    guide([x(0), 0.62], [-4.2, -1]),
    guide([x(low), 0.62], [4.2, -1]),
    box(-4.2, -1.58, 8.4, 0.52, sky, blue),
    box(-4.2, -1.58, (8.4 * reading) / 100, 0.52, blue, blue),
    [0, 20, 40, 60, 80, 100].map((v) => [
      edge([x(v / 5), -1.58], [x(v / 5), -1.72]),
      note(x(v / 5), -2, v, ink, 16),
    ]),
    note(0, -2.55, "0~5 vol% 구간을 확대한 검지기 눈금 (%LEL)", ink, 16),
    note(-2.54, -0.7, result + " vol%", blue, 18),
    note(3.62, -0.38, low + " vol%", blue, 17),
  );
}
