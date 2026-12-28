// Logos examples/patterns · X10 · D06
import { ink, blue, red, gray, sky, seq, page, note, edge, guide, arrow, disk, box } from "./_kit.js";
export const title = "공기를 압축할 때 일어나는 일";
export const question = "기체가 갇힌 공간을 절반으로 줄이면 압력은 어떻게 변할까?";
export const solution =
  "같은 기체 분자들이 더 좁은 공간에서 벽에 더 자주 부딪힌다. 온도가 같을 때 부피를 반으로 줄이면 절대압력은 두 배다.";
const V = [4, 2];
function chamber(i, y) {
  const end = -3.88 + V[i],
    pitch = V[i] / 4;
  return [
    box(-3.88, y - 0.81, V[i], 1.62, i ? "#ffe6cf" : sky, ink),
    seq(12, (j) =>
      disk(
        [-3.88 + pitch * ((j % 4) + 0.5), y + 0.52 * (Math.floor(j / 4) - 1)],
        0.093,
        i ? red : blue,
        i ? red : blue,
      ),
    ),
    edge([end, y], [1.03, y], gray, 9),
    edge([end, y + 0.82], [end, y - 0.82], ink, 10),
    arrow([end + 1.04, y + 0.46], [end + 0.12, y + 0.46], red),
    note(2.82, y + 0.29, "부피 " + V[i] + " L", ink, 18),
    note(2.82, y - 0.29, "절대압 " + result[i] + " kPa", i ? red : blue, 18),
  ];
}
export const result = V.map((v) => 400 / v);
export default function draw() {
  return page(
    note(0, 2.54, "같은 온도 · 같은 분자 수", ink, 19),
    chamber(0, 1.11),
    chamber(1, -1.16),
    guide([-1.88, 0.22], [-1.88, -0.29]),
    note(0, -2.55, "열이 빠져나가지 못하면 온도도 오른다", red, 16),
  );
}
