// Logos examples/patterns · X17 · D15
import { ink, blue, red, teal, note, dot, edge, guide, chart } from "./_kit.js";
export const title = "열을 계속 주어도 온도가 멈추는 구간";
export const question =
  "히터가 전달하는 열은 초당 2 kJ이다. 1 kg의 액체가 끓기 시작한 순간부터 모두 기화할 때까지 흡수한 열은?";
export const solution =
  "두 꺾임 사이의 150초 동안 300 kJ을 흡수한다. 포화 온도가 유지되는 동안에도 액체 질량은 줄어든다.";
const power = 2,
  m = 1,
  cp = 2.5,
  latent = 300,
  gasCp = 2,
  boil = (m * cp * 20) / power,
  end = boil + (m * latent) / power;
export const result = power * (end - boil);
export default function draw() {
  return chart(
    [0, 200],
    [-10, 30],
    "경과 시간 (s)",
    "온도 (°C)",
    edge([0, -10], [boil, 10], blue, 4),
    edge([boil, 10], [end, 10], red, 4),
    edge([end, 10], [end + (gasCp * 15) / power, 25], teal, 4),
    [boil, end].map((t) => [
      guide([t, -10], [t, 10]),
      dot([t, 10], "", red),
      note(t, -6, t + " s", ink, 15),
    ]),
    note(100, 15, "기화 잠열", red, 18),
    note(100, 5, result + " kJ", red, 20),
    note(29, 22, "액체 가열", blue),
    note(144, 24, "증기 가열", teal),
  );
}
