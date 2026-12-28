// Logos examples/patterns · M18 · P11
import { blue, red, teal, gray, sky, seq, page, note, edge, arrow, disk, path } from "./_kit.js";
export const title = "임펠러를 정면에서 본 유로";
export const question =
  "액체가 축 방향으로 들어와 반지름이 큰 곳으로 움직일 때 날개 끝의 원주속도는 입구보다 어떻게 달라지는가?";
export const solution =
  "같은 각속도에서 원주속도는 반지름에 비례한다. 날개가 액체에 토크를 가해 액체의 각운동량이 달라진다.";
const outer = 2.12,
  inner = 0.68;
const polar = (r, a) => [-0.62 + r * Math.cos(a), r * Math.sin(a)];
const blade = (i, t) => polar(inner + (outer - inner) * t, (i * Math.PI) / 3 - 0.89 * t * t);
export const result = outer / inner;
export default function draw() {
  return page(
    disk([-0.62, 0], outer, sky, blue),
    seq(6, (i) =>
      path(
        seq(31, (j) => blade(i, j / 30)),
        blue,
        5,
      ),
    ),
    disk([-0.62, 0], inner, "#ffffff", teal),
    disk([-0.62, 0], 0.12, teal, teal),
    note(-0.62, -0.36, "입구", teal, 14),
    path(
      seq(30, (j) => polar(2.49, 2.1 + j * 0.033)),
      red,
      2.4,
    ),
    arrow(polar(2.49, 3.05), polar(2.49, 3.22), red),
    note(-3.87, 1.16, "회전", red),
    [0, 1].map((i) =>
      arrow(polar(1.57, (i * Math.PI) / 3 + 0.06), polar(2.55, (i * Math.PI) / 3 - 0.28), teal),
    ),
    note(3.13, -0.68, "바깥쪽 유로", teal),
    note(3.03, 1.17, "뒤로 굽은 날개", blue),
    edge([2.95, 0.86], blade(1, 0.9), blue),
    note(-0.52, -2.64, "중심의 점은 종이 밖으로 향하는 유입을 뜻한다", gray, 14),
  );
}
