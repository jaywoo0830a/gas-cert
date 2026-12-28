// Logos examples/patterns · 면적이 같은 두 직사각형
import { page, note, box, edge, mint, blue, sky, teal, ink, gray } from "./_kit.js";
export const title = "같은 열 입력을 주는 두 연료";
export const question = "체적 발열량이 두 배라면 열 입력도 두 배일까?";
const fuels = [{ h: 20, q: 2 }, { h: 40, q: 1 }];
export const result = fuels.map(({ h, q }) => h * q);
export const solution = "유량이 반으로 줄어 열 입력은 모두 40 MJ/h다.";
export default function draw() {
  return page(
    note(0, 2.52, "발열량 × 체적유량 ＝ 시간당 열 입력", ink, 20),
    fuels.map(({ h, q }, i) => {
      const x = i ? 2.6 : -2.1, y = -1.35, w = q * 1.51, t = h * 0.07, color = i ? teal : blue;
      return [
        box(x - w / 2, y, w, t, i ? mint : sky, color),
        note(x, y + t + 0.38, h + " MJ/m³", color, 17),
        note(x, y + t / 2, result[i] + " MJ/h", color, 17),
        note(x, y - 0.42, q + " m³/h", color, 17),
      ];
    }),
    edge([-4.35, -1.35], [4.35, -1.35], ink),
    note(0, -2.5, "높이는 발열량, 폭은 유량, 넓이는 열 입력을 나타낸다.", gray, 15),
  );
}
