// Logos examples/patterns · D23 · D22
import { blue, red, teal, gray, note, dot, guide, path, chart } from "./_kit.js";
export const title = "노치 충격시험의 온도 의존성";
export const question = "−20 °C에서 두 가상 강재의 흡수 에너지는 얼마나 다른가?";
export const solution =
  "A는 18 J, B는 72 J로 차이는 54 J다. 같은 시험 조건에서 얻은 개별 측정값이며 선은 점들을 잇는 보조선이다.";
const temps = [-60, -40, -20, 0, 20, 40],
  a = [6, 9, 18, 55, 83, 91],
  b = [18, 40, 72, 87, 92, 95];
const lines = (values, c) => {
  const pts = temps.map((x, i) => [x, values[i]]);
  return [path(pts, c, 2.3), pts.map((p) => dot(p, "", c))];
};
export const result = b[2] - a[2];
export default function draw() {
  return chart(
    [-60, 40],
    [0, 100],
    "시험 온도 (°C)",
    "흡수 에너지 (J)",
    lines(a, blue),
    lines(b, teal),
    guide([-20, a[2]], [-20, b[2]], red),
    note(-33, 78, "강재 B", teal),
    note(9, 40, "강재 A", blue),
    note(-11, 41, "54 J", red),
    note(22, 16, "가상 측정값", gray, 14),
  );
}
