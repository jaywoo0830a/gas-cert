// 그림 1 · 장치의 위치는 모식도 좌표이며 실제 치수와 무관하다.
import { kit, point, curve, segment, annotate } from "@jaywoo0830a/logos";
import { diagram, band, label, blue, teal, ink, red } from "../scripts/style.mjs";

const pipe = (from, to, color) => segment(from, to).stroke(11).color(color);
const bend = (from, to, side, color) =>
  curve.bezier(from, point(side, from.coords[1]), point(side, to.coords[1]), to).color(color).stroke(11);

function coil() {
  const inlet = point(1.6, 3.45),
    lower = point(4.6, 3.45),
    turn = point(4.6, 5.05);
  const boiling = point(6, 5.05),
    right = point(7.4, 5.05),
    upper = point(7.4, 6.65);
  const dry = point(6, 6.65),
    left = point(5.15, 6.65),
    outlet = point(5.15, 7.85);
  return [
    pipe(inlet, lower, blue),
    bend(lower, turn, 3.55, blue),
    pipe(turn, boiling, blue),
    pipe(boiling, right, red),
    bend(right, upper, 8.46, red),
    pipe(upper, dry, red),
    pipe(dry, left, teal),
    bend(left, outlet, 4.35, teal),
    pipe(outlet, point(10, 7.85), teal),
    annotate.arrow(point(2.68, 3.45), point(3.36, 3.45)).color(blue).stroke(2.7),
    annotate.arrow(point(9, 7.85), point(9.68, 7.85)).color(teal).stroke(2.7),
  ];
}
export default function vaporizer() {
  return kit
    .plot2d([0, 12], [0, 10], { ...diagram, size: [760, 360] })
    .add(
      band(0.28, 2.47, 2.15, 6.75, "#edf5fa").color(ink).stroke(2),
      band(0.31, 2.44, 2.2, 4.9, "#a6d7f7"),
      label(1.38, 7.22, "저장 탱크"),
      label(1.38, 5.68, "기상"),
      label(0.91, 3.3, "액상", blue),
      band(3.58, 8.72, 1.55, 8.7, "#ffecd2").color(ink).stroke(2),
      label(6.15, 9.18, "온수식 기화기", ink, 20),
      ...coil(),
      label(3, 4.05, "액체", blue),
      label(9.32, 8.43, "증기", teal),
      segment(point(4.85, 2.17), point(7.45, 2.17)).color(red).stroke(9),
      ...[5.3, 6.15, 7].map((x) => annotate.arrow(point(x, 2.5), point(x, 4.24)).color(red).stroke(2.4)),
      label(6.15, 0.65, "열원 → 온수 → 관 속 LPG", red, 18),
      band(10, 11.8, 7, 8.7, "#e2f4ef").color(ink).stroke(2),
      label(10.9, 7.69, "압력 조정기", ink, 16),
      label(10.37, 5.14, "기체의 압력을"),
      label(10.37, 4.3, "사용 조건에 맞춘다"),
    );
}
