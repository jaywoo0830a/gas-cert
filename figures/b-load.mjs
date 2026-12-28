// Logos examples/patterns · D22 · D24
import { blue, red, teal, note, dot, guide, fn, chart } from "./_kit.js";
export const title = "정상상태 특성곡선과 허용 범위";
export const question = "허용 하한이 2.8 kPa라면 직선 모형에서 경계 유량은 얼마인가?";
export const solution =
  "기울기는 유량 한 단위당 −0.01 kPa다. 3.4 kPa에서 0.6 kPa가 낮아지는 지점은 60 m³/h다.";
const pressure = (q) => 3.4 - 0.01 * q,
  min = 2.8;
export const result = Math.round((3.4 - min) / 0.01);
export default function draw() {
  return chart(
    [0, 100],
    [2, 4],
    "체적 유량 (m³/h)",
    "출구 게이지압 (kPa)",
    fn(pressure, 10, 95),
    guide([0, min], [100, min], red),
    guide([result, 2], [result, min], teal),
    dot([result, min], "", teal),
    note(69, 3.01, "60 m³/h", teal),
    note(21, 2.64, "가정한 하한", red, 15),
    note(39, 3.62, "정상 운전점의 자취", blue),
  );
}
