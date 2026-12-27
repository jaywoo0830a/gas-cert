// 그림 6 · 세로 방향으로 1 kW당 같은 두께를 배정한다.
import { kit, point, polygon } from "@jaywoo0830a/logos";
import { diagram, heading, band, label, blue, red, teal } from "../scripts/style.mjs";

function stream(bottom, thickness, rise, color) {
  const top = bottom + thickness,
    mid = (bottom + top) / 2 + rise;
  return polygon(
    point(3, bottom),
    point(4.4, bottom),
    point(5.6, bottom + rise),
    point(9, bottom + rise),
    point(9, bottom + rise - 0.4),
    point(9.55, mid),
    point(9, top + rise + 0.4),
    point(9, top + rise),
    point(5.6, top + rise),
    point(4.4, top),
    point(3, top),
  )
    .fill(color)
    .stroke(0);
}

export default function energyFlow() {
  const input = 12.5,
    efficiency = 0.8,
    useful = input * efficiency,
    loss = input - useful;
  const thickness = (power) => power / 3;
  return kit
    .plot2d([0, 10], [0, 10], diagram)
    .add(
      ...heading(0.4, 9.6, "1.6　열원에서 LPG로 전달되는 에너지", "예제 1.4  /  효율 80%"),
      band(0.55, 3, 2.7, 2.7 + thickness(input), blue),
      stream(2.7 + thickness(loss), thickness(useful), 0.46, teal),
      stream(2.7, thickness(loss), -1.46, red),
      label(1.775, 5.1, "열원 입력", "white"),
      label(1.775, 3.95, input + " kW", "white", 23),
      label(7.3, 5.98, "LPG에 전달  ·  80%", "white"),
      label(7.3, 4.83, useful + " kW", "white", 23),
      label(7.3, 2.8, `열손실  ${loss} kW  ·  20%`, red),
    );
}
