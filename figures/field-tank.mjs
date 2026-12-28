// Logos examples/patterns · 두 압력 취출점과 공통 기준
import { page, box, edge, note, disk, arrow, guide, blue, teal, ink, red, sky } from "./_kit.js";
export const title = "밀폐 탱크의 압력 기록";
export const question = "압력계 두 개로 액면 높이를 어떻게 구하는가?";
const top = 150, bottom = 169.6;
export const result = +((bottom - top) * 1000 / (800 * 9.8)).toFixed(2);
export const solution = "같은 기준으로 잰 바닥 압력과 기상부 압력의 차를 이용한다.";
export default function draw() {
  const level = 0.49, floor = -1.85;
  return page(
    box(-2.95, floor, 3.25, 3.66, "#f4f8fb", ink),
    box(-2.95, floor, 3.25, level - floor, sky, blue),
    note(-1.32, 1.17, "기상부", teal), note(-1.32, -0.72, "액체", blue, 19),
    [level, floor].map((y) => [guide([-4.22, y], [-2.95, y]), arrow([-3.84, -0.68], [-3.84, y], red)]),
    note(-4.35, -0.67, "h", red, 20),
    [[1.17, top, teal], [floor, bottom, blue]].map(([y, p, color]) => [
      edge([0.3, y], [1.48, y], color), disk([0.3, y], 0.077, color, color),
      box(1.48, y - 0.40, 2.78, 0.8, "white", color),
      note(2.87, y, p.toFixed(1) + " kPa", color, 18),
    ]),
    note(0, 2.4, "동일 기준의 압력계 두 대", ink, 18));
}
