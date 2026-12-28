// Logos examples/patterns · 조성비를 같은 길이의 띠로 비교
import { page, note, box, mint, blue, sky, teal, ink, gray } from "./_kit.js";
export const title = "액체의 절반이 프로판일 때";
export const question = "같은 몰수의 프로판과 부탄이 섞인 이상용액 위의 증기는 어떤 조성일까?";
const liquid = [0.5, 0.5], pure = [0.6, 0.2];
const partial = liquid.map((x, i) => x * pure[i]);
const total = partial.reduce((a, b) => a + b, 0);
export const result = partial.map((p) => p / total);
export const solution = "부분압력의 비가 3 대 1이므로 기상 프로판은 75%다.";
function strip(y, label, row) {
  const cut = -3.12 + 7.5 * row[0];
  return [
    note(-4, y, label, ink, 19),
    box(-3.12, y - 0.45, 7.5 * row[0], 0.9, sky, blue),
    box(cut, y - 0.45, 7.5 * row[1], 0.9, mint, teal),
    note((-3.12 + cut) / 2, y, "프로판 " + Math.round(row[0] * 100) + "%", blue, 17),
    note((cut + 4.38) / 2, y, "부탄 " + Math.round(row[1] * 100) + "%", teal, 17),
  ];
}
export default function draw() {
  return page(
    note(0, 2.45, "평형에서 액체와 증기의 몰분율", ink, 20),
    strip(1.42, "액체", liquid),
    partial.map((p, i) => note(-1.23 + i * 3.75, 0.38,
      "0.5 × " + pure[i].toFixed(2) + " = " + p.toFixed(2), i ? teal : blue, 18)),
    note(0.63, -0.26, "각 부분압력을 전체 " + total.toFixed(2) + " MPa로 나눈다", gray, 16),
    strip(-1.27, "증기", result),
    note(0, -2.46, "계산용 증기압을 가정한 이상용액 모형", gray, 15),
  );
}
