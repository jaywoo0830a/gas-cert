// Logos examples/patterns · 같은 수의 분자로 비교하는 막대
import { bars } from "./_kit.js";
export const title = "어느 쪽이 공기보다 무거울까";
export const question = "실온에서 프로판과 암모니아는 공기와 어떻게 다른가?";
export const result = [2, 16, 17, 29, 44, 71];
export const solution = "공기의 평균 몰질량 29와 비교하면 프로판은 무겁고 암모니아는 가볍다.";
export default function draw() {
  return bars(
    ["수소", "메탄", "암모니아", "공기", "프로판", "염소"],
    result,
    "같은 온도와 압력에서 1 mol의 질량  (g, 근삿값)",
    3,
  );
}
