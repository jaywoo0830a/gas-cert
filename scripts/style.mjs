// 모든 좌표는 각 장면의 데이터 단위로 받는다. 이 모듈은 장면이나 파일을 변경하지 않는다.
import { annotate, point, polygon, segment } from "@jaywoo0830a/logos";

export const ink = "#163454",
  blue = "#1661aa",
  teal = "#00776e",
  red = "#b94324",
  pale = "#dae6ef";
export const diagram = { size: [760, 260], grid: false, axes: false };
export const label = (x, y, text, color = ink, size = 17, anchor = "middle") =>
  annotate.text(point(x, y)).label(String(text)).anchor(anchor).bold().font(size).color(color);
export const band = (left, right, bottom, top, color) =>
  polygon(point(left, bottom), point(right, bottom), point(right, top), point(left, top))
    .fill(color)
    .stroke(0);

// 예제 그림은 가로축만 다르고 세로축은 0~10으로 통일한다.
export const heading = (left, right, title, unit) => [
  label(left, 8.6, title, ink, 21, "start"),
  label(right, 8.6, unit, teal, 16, "end"),
  segment(point(left, 8), point(right, 8)).color(pale).stroke(1.5),
];
