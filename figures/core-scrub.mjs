// Logos examples/patterns · 역류 접촉과 물질수지
import { page, note, box, arrow, disk, seq, blue, teal, red, ink, gray } from "./_kit.js";
export const title = "흡수탑 안에서 오염물이 이동하는 길";
export const question = "기체에서 사라진 물질은 어느 쪽으로 갔을까?";
const mass = [20, 3];
export const result = mass[0] - mass[1];
export const solution = "기체가 분당 잃은 17 g이 액체 쪽으로 이동한다.";
export default function draw() {
  return page(
    note(0, 2.54, "충전탑  ·  오염물의 이동량 (g/min)", ink, 20),
    box(-1.32, -1.96, 2.64, 3.92, "#f5f9fb", ink),
    seq(6, i => seq(4, j => disk([-0.88 + 0.58 * j, -1.24 + i * 0.49], 0.16, "#eef3f7", "#d2e1ea"))),
    arrow([-3.86, -1.58], [-0.77, -1.58], blue), arrow([-0.75, -1.51], [-0.75, 1.53], blue),
    arrow([-0.8, 1.58], [-3.86, 1.58], blue),
    arrow([3.86, 1.58], [0.78, 1.58], teal), arrow([0.75, 1.51], [0.75, -1.53], teal),
    arrow([0.8, -1.58], [3.86, -1.58], teal),
    [-0.62, 0, 0.62].map(y => arrow([-0.56, y], [0.53, y], red)),
    note(-2.98, 1.13, "출구 기체  " + mass[1], blue, 17), note(-2.98, -1.13, "입구 기체  " + mass[0], blue, 17),
    note(3, 1.13, "새 흡수액  0", teal, 17), note(3, -1.13, "나온 액체  " + result, teal, 17),
    note(-2.98, 0, "기체 상승", blue, 16), note(3, 0, "액체 하강", teal, 16),
    note(0, -2.5, "정상상태에서 기체가 잃은 양과 액체가 얻은 양은 같다.", gray, 15),
  );
}
