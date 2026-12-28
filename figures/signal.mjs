// Logos examples/patterns · 두 점으로 읽는 선형 변환
import { chart, fn, guide, note, blue, teal, red, dot } from "./_kit.js";
export const title = "4 mA에서 시작하는 전송 신호";
export const question = "0~100 kPa가 4~20 mA에 대응할 때 8 mA는 몇 kPa일까?";
export const result = 25;
export const solution = "영점을 뺀 4 mA가 전체 폭 16 mA의 1/4이다.";
export default function draw() {
  return chart(
    [0, 100],
    [0, 20],
    "압력 (kPa)",
    "신호 (mA)",
    fn((x) => 4 + 0.16 * x, 0, 100, blue),
    guide([25, 0], [25, 8], red),
    guide([0, 8], [25, 8], red),
    dot([25, 8], "", red),
    note(24, 10.15, "25 kPa · 8 mA", red, 16),
    dot([0, 4], "", teal),
    note(14, 2.92, "영점 4 mA", teal, 15),
    note(74, 17.9, "20 mA", blue, 16),
    dot([100, 20], "", blue),
  );
}
