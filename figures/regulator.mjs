// 직동식 감압형에서 하류 압력의 변화가 밸브로 돌아오는 경로
import { kit, annotate, point } from "@jaywoo0830a/logos";
import { label, heading, band, ink, blue, teal, red, diagram } from "../scripts/style.mjs";
const step = (x, y, title, detail, color) => [
  band(x - 1.64, x + 1.64, y - 1.1, y + 1.1, color),
  label(x, y + 0.16, title, "white", 18),
  label(x, y - 0.64, detail, "white", 15),
];
const arrow = (x, y, u, v) => annotate.arrow(point(x, y), point(u, v)).color(ink).stroke(1.7);
export default function regulator() {
  return kit
    .plot2d([0, 12], [0, 10], diagram)
    .add(
      ...heading(0.4, 11.6, "정압기의 음의 되먹임", "직동식 감압형"),
      ...step(2, 6.15, "수요 증가", "유출량 > 유입량", ink),
      ...step(6, 6.15, "출구 압력 하락", "하류 기체 질량 감소", red),
      ...step(10, 6.15, "닫는 힘 감소", "스프링 힘이 우세", blue),
      ...step(10, 2.46, "개도 증가", "밸브가 더 열림", blue),
      ...step(6, 2.46, "유입량 증가", "압력 하락을 억제", teal),
      ...step(2, 2.46, "새 평형", "유입량 = 유출량", teal),
      arrow(3.68, 6.15, 4.24, 6.15),
      arrow(7.68, 6.15, 8.24, 6.15),
      arrow(10, 4.93, 10, 3.78),
      arrow(8.32, 2.46, 7.75, 2.46),
      arrow(4.32, 2.46, 3.75, 2.46),
      label(6, 0.38, "새 평형의 압력은 처음보다 조금 낮을 수 있다.", ink, 15),
    );
}
