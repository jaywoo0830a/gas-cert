// Logos examples/patterns · X17 · X30
import { ink, blue, teal, gray, mint, seq, page, note, edge, arrow, box } from "./_kit.js";
export const title = "액체 공기에서 질소와 산소를 나누는 원리";
export const question = "질소와 산소 중 어느 물질이 증기로 더 쉽게 옮겨 갈까?";
export const solution =
  "같은 압력에서 끓는점이 낮은 질소가 증기에 더 많이 들어간다. 정류를 반복하면 위에는 질소가, 아래에는 산소가 풍부해진다.";
const bp = [-196, -183];
export const result = bp[1] - bp[0];
export default function draw() {
  return page(
    box(-0.98, -2.13, 1.96, 4.26, "#eff7fc", ink),
    box(-0.95, -2.11, 1.9, 0.69, mint, teal),
    seq(4, (i) => edge([-0.93, -1.03 + i * 0.69], [0.93, -1.03 + i * 0.69], gray, 2)),
    arrow([-0.42, -1.25], [-0.42, 1.81], blue),
    arrow([0.42, 1.77], [0.42, -1.77], teal),
    arrow([-4.22, 0], [-1.02, 0], ink),
    note(-2.92, 0.47, "냉각된 공기", ink, 18),
    note(-2.86, -0.49, "증기와 액체", gray, 15),
    note(0, 2.57, "정류탑 모형", ink, 19),
    arrow([0.98, 1.83], [2.2, 1.83], blue),
    note(3.41, 1.83, "질소 풍부", blue, 18),
    note(3.38, 1.35, bp[0] + " °C", blue, 16),
    arrow([0.98, -1.81], [2.2, -1.81], teal),
    note(3.4, -1.82, "산소 풍부", teal, 18),
    note(3.39, -2.26, bp[1] + " °C", teal, 16),
    note(-2.86, -2.48, "수치는 순물질의 1기압 끓는점", gray, 14),
  );
}
