// Logos examples/patterns · 같은 좌표계에서 만나는 두 특성곡선
import { chart, fn, note, blue, teal, guide } from "./_kit.js";
export const title = "원심펌프와 관로의 특성";
export const question = "두 특성이 동시에 성립하는 운전점은?";
const pump = (q) => 16 - q * q / 4;
const system = (q) => 4 + q * q / 2;
const flow = Math.sqrt((16 - 4) / (0.5 + 0.25));
export const result = [flow, pump(flow)];
export const solution = "펌프의 양정과 계통의 요구 양정이 일치하는 곳을 읽는다.";
export default function draw() {
  return chart([0, 10], [0, 24], "유량 (L/s)", "양정 (m)",
    fn(pump, 0, 8, blue), fn(system, 0, Math.sqrt(40), teal),
    guide([flow, 0], [flow, result[1]]),
    note(2, 18, "펌프", blue, 18), note(7.65, 21, "관로 요구 양정", teal, 17));
}
