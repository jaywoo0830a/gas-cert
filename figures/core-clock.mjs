// Logos examples/patterns · 원시 기록과 보정 기록을 같은 시간축에 표시
import { page, note, edge, arrow, dot, seq, blue, teal, ink, gray } from "./_kit.js";
export const title = "두 시계로 남긴 사건의 순서";
export const question = "시계를 맞추고 나면 경보와 영상 중 무엇이 앞설까?";
const raw = [35, 12], offset = [20, -10];
export const result = raw.map((t, i) => t - offset[i]);
export const solution = "경보는 기준 15초, 영상은 22초이므로 경보가 7초 앞선다.";
const x = t => -3.16 + 0.186 * t;
function axis(y, name, times, dy) {
  return [
    note(-4.13, y, name, ink, 17), edge([x(0), y], [x(40), y], gray),
    seq(5, i => [edge([x(i * 10), y - 0.09], [x(i * 10), y + 0.09], gray),
      note(x(i * 10), y + dy * 0.48, i * 10, gray, 13)]),
    times.map((t, i) => [
      dot([x(t), y], "", i ? teal : blue),
      note(x(t), y + dy * 1.32, (i ? "영상 " : "경보 ") + t + "초", i ? teal : blue, 16),
    ]),
  ];
}
export default function draw() {
  return page(
    note(0, 2.56, "10시 00분부터 지난 시간 (초)", ink, 20),
    axis(1.34, "기록", raw, 0.51), axis(-1.34, "보정", result, -0.51),
    raw.map((t, i) => arrow([x(t), 1.19], [x(result[i]), -1.18], i ? teal : blue)),
    note(-2.22, 0, "느린 시계  +10초", teal, 16), note(3.25, 0, "빠른 시계  −20초", blue, 16),
    note(0, -2.55, "시각을 보정하면 두 사건의 순서가 바뀐다.", ink, 16),
  );
}
