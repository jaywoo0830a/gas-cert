// Logos examples/patterns · 서로 다른 두 법정 수량을 같은 축에서 비교
import { page, note, box, guide, dot, sky, mint, blue, teal, red, ink, gray } from "./_kit.js";
export const title = "저장능력에 대한 두 가지 질문";
export const question = "비독성인 특정고압가스를 압축 상태로 80 m³ 저장하면 어느 수량에 이르는가?";
const thresholds = [50, 500], capacity = 80;
export const result = thresholds.map(t => capacity >= t);
export const solution = "저장능력 기준만 보면 사용신고 규모는 넘고 저장소 규모에는 못 미친다.";
const x = value => -4.22 + 8.44 * value / 600;
export default function draw() {
  return page(
    note(0, 2.52, "비독성인 특정고압가스  ·  압축 상태", ink, 20),
    note(0, 2.01, "저장능력 (m³) 기준만 비교", gray, 15),
    thresholds.map((t, i) => {
      const y = 0.66 - 1.62 * i, color = i ? teal : blue;
      return [
        box(x(0), y - 0.28, x(600) - x(0), 0.56, "#f6f8fa", "#d3dfe5"),
        box(x(t), y - 0.28, x(600) - x(t), 0.56, i ? mint : sky, color),
        note(0.99, y + 0.68, (i ? "저장소" : "사용신고") + "  ·  " + t + " m³ 이상", color, 17),
        note(x(t), y - 0.56, t, color, 15), dot([x(capacity), y], "", red),
      ];
    }),
    guide([x(capacity), 1.27], [x(capacity), -1.31], red), note(x(capacity), 1.57, capacity + " m³", red, 18),
    note(0, -2.35, "표시한 구간에서는 해당 수량 요건을 충족한다.", ink, 16),
  );
}
