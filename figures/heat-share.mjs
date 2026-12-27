// 그림 4 · 가로축의 단위는 kJ이다.
import { kit, point, segment } from "@jaywoo0830a/logos";
import { diagram, heading, band, label, blue, red, ink } from "../scripts/style.mjs";

export default function heatShare() {
  const mass = 4,
    sensible = mass * 2.4 * 20,
    latent = mass * 350,
    total = sensible + latent;
  const share = (q) => ((100 * q) / total).toFixed(1) + "%";
  const middle = sensible + latent / 2;
  return kit
    .plot2d([-90, total + 90], [0, 10], diagram)
    .add(
      ...heading(0, total, "1.4　총열량에서 잠열이 차지하는 비중", "예제 1.2  /  4 kg"),
      label(0, 6.65, `현열  ${sensible} kJ`, blue, 17, "start"),
      label(middle, 6.65, `기화 잠열  ${latent} kJ`, red),
      band(0, sensible, 3.75, 5.9, blue),
      band(sensible, total, 3.75, 5.9, red),
      label(sensible / 2, 4.6, share(sensible), "white"),
      label(middle, 4.6, share(latent), "white", 20),
      segment(point(0, 2.8), point(total, 2.8)).color(ink).stroke(1),
      ...[0, total].map((x) => segment(point(x, 2.8), point(x, 3.28)).color(ink).stroke(1)),
      label(total / 2, 1.35, `총열량   ${sensible} + ${latent} = ${total} kJ`, ink, 20),
    );
}
