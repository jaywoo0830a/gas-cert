// Logos examples/patterns · 단면의 길이와 기울기
import { page, face, note, edge, guide, arrow, ink, teal, red, blue, mint } from "./_kit.js";
export const title = "성토 방류둑의 기울기";
export const question = "사면 높이가 1.2 m일 때 45도를 넘지 않으려면?";
export const result = 1.2;
export const solution = "경사가 45도일 때 수평 길이와 수직 높이가 같다.";
export default function draw() {
  return page(
    note(0, 2.51, "수평면을 기준으로 잰 각", ink, 19),
    face(
      [
        [-4.1, -1.25],
        [-1.3, 1.55],
        [0.9, 1.55],
        [3.7, -1.25],
      ],
      mint,
      teal,
    ),
    edge([-4.5, -1.25], [4.45, -1.25]),
    guide([0.9, 1.55], [0.9, -1.25], blue),
    note(-0.26, 0.03, "높이 1.2 m", blue, 17),
    note(-0.2, 1.89, "상부 폭", teal, 16),
    note(2.44, -0.81, "45°", red, 16),
    edge([0.9, -1.45], [0.9, -1.95], blue),
    edge([3.7, -1.45], [3.7, -1.95], blue),
    arrow([2.3, -1.72], [0.9, -1.72], blue),
    arrow([2.3, -1.72], [3.7, -1.72], blue),
    note(2.3, -2.28, "수평 거리 1.2 m", blue, 16),
    note(-2.23, -1.88, "사면을 따라 잰 길이와 구분", ink, 15),
  );
}
