// Logos examples/patterns · D15 · P16
import {
  ink,
  blue,
  red,
  teal,
  gray,
  sky,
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
export const title = "압력 기록으로 구별하는 펌프 현상";
export const question = "밸브를 갑자기 닫은 직후의 압력 변화와 계속 되풀이되는 압력 변화는 어떻게 다를까?";
export const solution =
  "수격은 유속 급변이 압력파를 만든다. 맥동은 압력이나 유량의 변화가 되풀이되는 모습이다. 공동은 국소 기포의 생성과 붕괴가 핵심이다.";
const shock = (t) => (t < 0.21 ? 0 : Math.exp(-5 * (t - 0.21)) * Math.sin((t - 0.21) * 38));
const pulse = (t) => 0.52 * Math.sin(t * 8 * Math.PI);
function wave(y, f, c) {
  return [
    guide([-2.37, y], [4.3, y]),
    path(
      seq(160, (i) => [-2.37 + (i / 159) * 6.67, y + f(i / 159)]),
      c,
      3,
    ),
  ];
}
export const result = ["수격", "맥동", "공동"];
export default function draw() {
  return page(
    note(0.96, 2.63, "시간에 따른 압력 변화", ink, 17),
    note(-3.6, 1.71, "수격", red, 20),
    wave(1.65, shock, red),
    guide([-0.96, 1.07], [-0.96, 2.32], gray),
    note(-3.6, 0.02, "맥동", blue, 20),
    wave(0.02, pulse, blue),
    arrow([-2.37, -0.73], [4.29, -0.73], gray),
    note(4.01, -1.03, "시간", gray, 14),
    note(-3.6, -1.94, "공동", teal, 20),
    box(-2.37, -2.29, 6.67, 0.79, sky, blue),
    seq(6, (i) => disk([-2 + i * 0.47, -1.89 + (i % 2 ? 0.11 : -0.1)], 0.075 + 0.024 * i, "white", teal)),
    arrow([0.93, -1.9], [2.34, -1.9], blue),
    seq(8, (i) => {
      const a = (i * Math.PI) / 4;
      return edge(
        [3.22 + 0.1 * Math.cos(a), -1.9 + 0.1 * Math.sin(a)],
        [3.22 + 0.32 * Math.cos(a), -1.9 + 0.32 * Math.sin(a)],
        teal,
        2.6,
      );
    }),
    note(-1.17, -2.61, "기포 성장", teal, 15),
    note(3.24, -2.61, "붕괴", teal, 15),
  );
}
