// Logos examples/patterns · M11 · D22
import { blue, red, teal, note, guide, arrow, fn, mark, chart } from "./_kit.js";
export const title = "펌프가 내는 양정과 배관이 요구하는 양정";
export const question = "펌프가 내는 양정이 관로가 요구하는 값보다 크면 물은 어떻게 될까?";
export const solution =
  "펌프가 더 큰 양정을 내는 구간에서는 유량이 증가한다. 두 값이 같아지는 교점에서 유량이 안정된다.";
const supply = (q) => 17 - q * q,
  demand = (q) => 3.5 + 0.5 * q * q;
const q = Math.sqrt((17 - 3.5) / 1.5),
  h = supply(q);
export const result = [q, h];
export default function draw() {
  return chart(
    [0, 5],
    [0, 20],
    "유량 (L/s)",
    "양정 (m)",
    fn(supply, 0, 4, blue),
    fn(demand, 0, 5, teal),
    note(0.89, 18.4, "펌프가 주는 양정", blue, 16),
    note(3.98, 17.84, "관로가 요구하는 양정", teal, 15),
    mark(q, h, "", red),
    guide([0, h], [q, h], red),
    note(2.08, 9.83, "운전점", red, 18),
    arrow([2.39, 9.49], [2.92, 8.23], red),
    note(2.41, 2.36, "3 L/s,  8 m", red, 17),
  );
}
