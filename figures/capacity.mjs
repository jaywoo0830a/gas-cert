// 그림 7 · 가로축의 단위는 kg/h이다.
import { kit, point, segment } from "@jaywoo0830a/logos";
import { diagram, heading, band, label, ink, blue, teal, red, pale } from "../scripts/style.mjs";

export default function capacity() {
  const thermal = (3600 * 0.8 * 15) / 360,
    rated = 100,
    demand = 110;
  const limit = Math.min(thermal, rated);
  const bar = (y, name, value, color) => [
    label(-4, y - 0.2, name, ink, 17, "end"),
    band(0, thermal, y - 0.61, y + 0.61, pale),
    band(0, value, y - 0.61, y + 0.61, color),
    label(value - 2, y - 0.22, value, "white", 17, "end"),
  ];
  return kit
    .plot2d([-32, 130], [0, 10], diagram)
    .add(
      ...heading(-26, 124, "1.7　공급량을 결정하는 두 가지 한계", "예제 1.5  /  kg/h"),
      ...bar(6.35, "열량 기준", thermal, blue),
      ...bar(4.4, "기기 정격", rated, teal),
      ...bar(2.45, "요구량", demand, red),
      segment(point(limit, 1.48), point(limit, 7.55)).dash([4, 4]).color(ink).stroke(1.6),
      segment(point(limit, 1.14), point(demand, 1.14)).color(red),
      ...[limit, demand].map((x) => segment(point(x, 0.93), point(x, 1.35)).color(red)),
      label(limit - 4, 0.85, `${demand - limit} kg/h 부족`, red, 17, "end"),
    );
}
