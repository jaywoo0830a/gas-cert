// Logos examples/patterns · X17 · P01
import { ink, blue, red, note, edge, arrow, face, path, chart } from "./_kit.js";
export const title = "기포가 생기는 구간과 사라지는 구간";
export const question = "어느 구간에서 액체가 증기로 바뀔 수 있는가? 압력이 회복되면 기포는 어떻게 되는가?";
export const solution =
  "국소 절대압력이 그 온도의 증기압보다 낮아지는 구간에서 증기 기포가 자랄 수 있다. 더 높은 압력 영역에서 기포가 붕괴한다.";
const vapor = 30,
  profile = [
    [0, 75],
    [1, 65],
    [2, 45],
    [3, 15],
    [4, 55],
    [5, 90],
  ];
export const result = profile[3][1] - vapor;
export default function draw() {
  return chart(
    [0, 5],
    [0, 100],
    "유로를 따른 위치 (임의 단위)",
    "절대압력 (kPa)",
    face(
      [
        [2.5, 30],
        [3, 15],
        [3.375, 30],
      ],
      "#fbe4d2",
      red,
    ),
    edge([0, vapor], [5, vapor], red, 2),
    path(profile, blue, 3),
    note(0.8, 36, "증기압 30", red),
    note(2.96, 7, "기포 성장", red),
    note(3.26, 68, "압력 회복", blue),
    arrow([3.19, 60], [3.83, 51], blue),
    note(1, 84, "흡입관", blue),
    note(2.74, 44, "날개 입구", ink, 15),
  );
}
