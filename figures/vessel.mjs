import { kit, point, circle, segment, annotate } from "@jaywoo0830a/logos";
import { heading, band, label, diagram, red, ink, blue, teal, pale } from "../scripts/style.mjs";
export default function vessel() {
  const center = point(15, 4.95);
  return kit
    .plot2d([0, 20], [0, 10], { ...diagram, size: [760, 380] })
    .equal()
    .add(
      ...heading(0.55, 19.45, "압력은 어떤 면을 미는가?", "얇은 원통의 힘 평형"),
      segment(point(10, 0.6), point(10, 7.65)).color(pale),
      label(5, 7.12, "길이 방향 절단 · 투영면", ink, 18),
      band(1.9, 8.1, 3.64, 6.24, pale),
      band(1.9, 8.1, 6.24, 6.46, blue),
      band(1.9, 8.1, 3.42, 3.64, blue),
      label(5, 4.75, "D × L", ink, 20),
      label(1.48, 4.75, "D", ink),
      label(5, 2.81, "L", ink),
      label(5, 1.84, "두 줄의 벽이 저항  ·  2tL", blue),
      label(5, 0.81, "원주응력 = pD / (2t)", red, 18),
      label(15, 7.12, "가로 절단 · 원형 단면", ink, 18),
      circle.center(center).radius(1.56).fill(pale).color(teal).stroke(8),
      label(15, 4.75, "πD² / 4", ink, 18),
      label(15, 1.84, "고리 모양 벽이 저항  ·  πDt", teal),
      label(15, 0.81, "축응력 = pD / (4t)", red, 18),
      annotate.arrow(point(18.3, 5.7), point(16.67, 5.2)).color(teal),
      label(18.3, 6, "두께 t", teal, 15),
    );
}
