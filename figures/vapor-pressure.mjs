// 그림 3 · NIST Antoine 식. 온도는 °C, 압력은 bar(절대압).
import { kit, curve, point, segment } from "@jaywoo0830a/logos";
import { blue, teal, ink, label } from "../scripts/style.mjs";

const propane = (t) => 10 ** (3.98292 - 819.296 / (t + 273.15 - 24.417));
const butane = (t) => 10 ** (4.35576 - 1175.581 / (t + 273.15 - 2.071));

const series = (name, pressure, color) => [
  curve.fn(pressure).on([0, 40]).color(color).stroke(3),
  point(20, pressure(20)).dot().color(color),
  label(20, pressure(20), pressure(20).toFixed(2), color).offset(-6, -11),
  label(40, pressure(40), name, color, 16, "start").offset(10, 5),
];

export default function vaporPressure() {
  return kit
    .plot2d([-4, 47], [-1.95, 15.9], {
      size: [760, 342],
      axes: { x: { label: false }, y: { label: false } },
      grid: { alpha: 0.25 },
    })
    .add(
      label(1, 14.8, "절대압 (bar)", ink, 15, "start"),
      label(46, -1.63, "온도 (°C)", ink, 15, "end"),
      segment(point(20, 0), point(20, propane(20)))
        .dash([4, 4])
        .color(ink)
        .stroke(1),
      ...series("프로판", propane, blue),
      ...series("n-부탄", butane, teal),
    );
}
