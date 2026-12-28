// Logos examples/patterns · D14 · P13
import { ink, red, teal, gray, mint, page, note, edge, guide, box } from "./_kit.js";
export const title = "펌프 입구에 남아 있는 여유";
export const question = "온도가 올라 증기압이 커지면 액체로 남을 수 있는 압력의 여유는 어떻게 될까?";
export const solution = "같은 흡입 조건이라면 증기압이 커진 만큼 유효 흡입수두가 줄어든다.";
const total = 9,
  vapor = [2, 5];
export const result = vapor.map((v) => total - v);
function gauge(x, i) {
  const y = -1.79,
    s = 0.385,
    base = y + vapor[i] * s;
  return [
    box(x - 0.58, y, 1.16, vapor[i] * s, "#ffe5d1", red),
    box(x - 0.58, base, 1.16, result[i] * s, mint, teal),
    note(x, (y + base) / 2, vapor[i] + " m", red, 17),
    note(x, (base + 1.675) / 2, result[i] + " m", teal, 19),
    note(x, -2.23, i ? "더 따뜻할 때" : "처음", ink, 18),
  ];
}
export default function draw() {
  return page(
    note(0, 2.51, "입구 절대 전수두 9 m로 일정", ink, 19),
    gauge(-2.84, 0),
    gauge(2.84, 1),
    guide([-2.25, 1.68], [2.25, 1.68]),
    note(0, 1.04, "유효 흡입수두", teal, 18),
    note(0, 0.58, "NPSHₐ", teal, 18),
    note(0, -1.34, "증기압 수두", red, 18),
    edge([-2.23, -1.79], [2.23, -1.79], gray),
    note(0, -2.7, "같은 밀도와 기준면을 가정한 예", gray, 14),
  );
}
