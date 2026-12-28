// Logos examples/patterns · D19 · X14
import { ink, blue, teal, gray, seq, page, note, arrow, disk, box } from "./_kit.js";
export const title = "기체가 모이기 쉬운 쪽";
export const question = "같은 조건에서 새어 나온 메탄과 프로판은 각각 공기보다 가벼울까, 무거울까?";
export const solution =
  "공기의 평균 몰질량을 29 g/mol로 보면 메탄은 약 16, 프로판은 약 44다. 누출 기체의 온도와 환기 흐름도 실제 분포에 영향을 준다.";
const gas = [
  ["메탄", 16],
  ["프로판", 44],
];
export const result = gas.map((g) => g[1] / 29);
function room(x, i) {
  const d = i ? -1 : 1,
    c = i ? teal : blue;
  return [
    box(x - 1.88, -1.55, 3.76, 3.1, "#fafbfd", ink),
    note(x, 2.22, gas[i][0] + "  " + gas[i][1] + " g/mol", c, 18),
    seq(15, (j) =>
      disk(
        [x - 1.38 + (j % 5) * 0.68 + 0.09 * Math.sin(j * 13), d * (0.72 + 0.29 * Math.floor(j / 5))],
        0.081,
        c,
        c,
      ),
    ),
    arrow([x, -0.46 * d], [x, 0.49 * d], c),
    note(x, -1.97, i ? "낮은 쪽에 모이기 쉽다" : "위로 올라가기 쉽다", c, 16),
  ];
}
export default function draw() {
  return page(
    room(-2.36, 0),
    room(2.36, 1),
    note(0, -2.63, "공기 약 29 g/mol  ·  온도와 압력이 같을 때", gray, 15),
  );
}
