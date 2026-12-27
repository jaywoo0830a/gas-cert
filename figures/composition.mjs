// 그림 5 · 각 상의 전체 몰수를 1로 정규화한다.
import { kit } from "@jaywoo0830a/logos";
import { diagram, heading, band, label, ink, blue, teal } from "../scripts/style.mjs";

const percent = (x) => (100 * x).toFixed(1) + "%";
const phase = (name, y, x) => [
  label(-0.04, y - 0.22, name, ink, 18, "end"),
  band(0, x, y - 0.85, y + 0.85, blue),
  band(x, 1, y - 0.85, y + 0.85, teal),
  label(x / 2, y - 0.24, percent(x), "white", 19),
  label((1 + x) / 2, y - 0.24, percent(1 - x), "white", 19),
];

export default function composition() {
  const x = 0.5,
    propane = x * 8.59,
    butane = (1 - x) * 2.08;
  const y = propane / (propane + butane);
  return kit
    .plot2d([-0.22, 1.08], [0, 10], diagram)
    .add(
      ...heading(-0.17, 1.03, "1.5　액체와 평형 증기의 조성 비교", "예제 1.3  /  20 °C"),
      ...phase("액체", 6.05, x),
      ...phase("평형 증기", 3.5, y),
      label(0.2, 1, "프로판", blue),
      label(0.54, 1, "n-부탄", teal),
      label(1, 1, "몰 백분율", ink, 15, "end"),
    );
}
