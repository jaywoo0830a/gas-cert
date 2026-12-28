// Logos examples/patterns · 같은 액체, 같은 수평면에서 압력을 비교한다.
import { page, face, note, path, edge, arrow, guide, blue, red, teal, ink, sky } from "./_kit.js";
export const title = "열린 U자관의 낮은 액면";
export const question = "왼쪽 기체가 대기보다 세게 누른다는 것을 어떻게 아는가?";
const rho = 1000,
  g = 9.8,
  height = 0.5;
export const result = (rho * g * height) / 1000;
export const solution = "같은 높이에서 왼쪽 기체 압력과 오른쪽 대기압에 물기둥 압력을 더한 값이 같다.";
const low = -0.52,
  high = 1.13;
export default function draw() {
  const outside = [
    [-3.72, 1.86],
    [-3.72, -1.87],
    [0.85, -1.87],
    [0.85, 1.86],
  ];
  const inside = [
    [-2.85, 1.86],
    [-2.85, -1],
    [-0.02, -1],
    [-0.02, 1.86],
  ];
  return page(
    face(
      [
        [-3.72, low],
        ...outside.slice(1, 3),
        [0.85, high],
        [-0.02, high],
        inside[2],
        inside[1],
        [-2.85, low],
      ],
      sky,
      blue,
    ),
    path(outside, ink, 2.4),
    path(inside, ink, 2.4),
    note(-3.29, 2.26, "용기 기체", red, 19),
    note(0.41, 2.26, "대기 개방", teal, 19),
    arrow([-3.29, 1.67], [-3.29, low + 0.06], red),
    arrow([0.41, 1.82], [0.41, high + 0.06], teal),
    guide([-4.25, low], [2.2, low], red),
    guide([0.92, high], [2.2, high], blue),
    edge([1.75, low], [1.75, high], blue),
    arrow([1.75, 0.3], [1.75, low], blue),
    arrow([1.75, 0.3], [1.75, high], blue),
    note(3.12, 0.31, "물 0.50 m", blue, 18),
    note(2.86, -1, "같은 높이", red, 16),
    note(-1.39, -1.46, "물", blue, 17),
    note(0, -2.48, "용기 압력 = 대기압 + 물기둥 압력", ink, 19),
  );
}
