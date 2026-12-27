import { kit, point, circle, segment, annotate } from "@jaywoo0830a/logos";
import { diagram, band, label, ink, blue, teal, red, pale } from "../scripts/style.mjs";
const pipe = (x, y, u, v) => segment(point(x, y), point(u, v)).color(ink).stroke(6);
const tank = (x, y) => [
  band(x, x + 3, y - 1.4, y, "#a6d7f7"),
  pipe(x, y + 0.7, x, y - 1.4),
  pipe(x, y - 1.4, x + 3, y - 1.4),
  pipe(x + 3, y - 1.4, x + 3, y + 0.7),
];
export default function head() {
  return kit
    .plot2d([0, 20], [0, 9], { ...diagram, size: [760, 342] })
    .equal()
    .add(
      ...tank(0.7, 2.5),
      ...tank(9, 7.44),
      pipe(3.7, 1.8, 7.6, 1.8),
      pipe(7.6, 1.8, 7.6, 6.78),
      pipe(7.6, 6.78, 9, 6.78),
      circle.center(point(5.55, 1.8)).radius(0.84).fill(teal).color(teal),
      annotate.arrow(point(5.12, 1.8), point(5.87, 1.8)).color("white").stroke(2),
      label(5.55, 0.38, "펌프", teal),
      label(2.2, 3.7, "흡입 수면", blue),
      label(10.5, 8.53, "토출 수면", blue),
      ...[2.5, 7.44].map((y) =>
        segment(point(2.2, y), point(10.5, y)).color(blue).dash([5, 5]).stroke(1),
      ),
      annotate.arrow(point(4.8, 4.95), point(4.8, 7.3)).color(blue),
      annotate.arrow(point(4.8, 4.95), point(4.8, 2.64)).color(blue),
      label(4.48, 4.8, "12 m", blue, 17, "end"),
      label(16, 8.25, "펌프 양정  17 m", ink, 20),
      band(13, 19, 1, 5.2, blue),
      band(13, 19, 5.2, 6.95, red),
      label(16, 3, "고도차  12 m", "white"),
      label(16, 5.94, "배관 손실  5 m", "white"),
      label(16, 0.38, "두 수면의 압력은 대기압", ink, 15),
    );
}
