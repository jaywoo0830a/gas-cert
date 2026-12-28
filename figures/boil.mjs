// Logos examples/patterns · X17 · X16
import { ink, blue, red, teal, sky, seq, page, note, edge, guide, arrow, disk, box } from "./_kit.js";
export const title = "기화에 필요한 열은 어디서 올까";
export const question = "같은 액체를 같은 양만큼 기화시키면 어느 쪽 액체가 더 차가워질까?";
export const solution =
  "열을 충분히 보충하지 못하면 남아 있는 액체에서 에너지를 가져간다. 기화기는 필요한 열을 외부에서 더해 준다.";
function tub(x, heater) {
  const c = heater ? red : blue;
  return [
    box(x - 1.67, -1.35, 3.34, 2.86, "#f7fafc", ink),
    box(x - 1.63, -1.31, 3.26, 1.39, sky, sky),
    edge([x - 1.65, 0.08], [x + 1.65, 0.08], blue),
    seq(10, (i) => disk([x - 1.28 + 0.64 * (i % 5), -0.37 - Math.floor(i / 5) * 0.56], 0.119, blue, blue)),
    seq(4, (i) => disk([x - 1.29 + 0.86 * i, 0.58 + 0.45 * (i % 2)], 0.088, teal, teal)),
    arrow([x, 0.24], [x, 1.24], teal),
    note(x, 2.25, heater ? "외부에서 열 공급" : "열 보충이 부족할 때", c, 19),
    heater
      ? [
          edge([x - 1.6, -1.93], [x + 1.6, -1.93], red, 5),
          [-1, 0, 1].map((i) => arrow([x + i, -1.92], [x + i, -1.39], red)),
        ]
      : [arrow([x - 1, -0.96], [x - 1, 0.24], red), arrow([x + 1, -0.96], [x + 1, 0.24], red)],
    note(x, -2.44, heater ? "열원이 기화열을 보충" : "남은 액체의 온도 하락", c, 17),
  ];
}
export const result = "기화열";
export default function draw() {
  return page(tub(-2.39, false), tub(2.39, true), guide([0, 2.5], [0, -2.51]));
}
