// Logos examples/patterns · 누적 감소량과 각 단계의 감소량
import { bars } from "./_kit.js";
export const title = "단계별 흡수분석";
export const question = "두 번째 흡수에서 제거된 성분의 원시료 기준 농도는?";
const volume = [150, 120, 108];
export const result = (volume[1] - volume[2]) / volume[0] * 100;
export const solution = "두 번째 감소량만 최초 부피로 나눈다.";
export default function draw() {
  return bars(["처음", "1차 흡수 후", "2차 흡수 후"], volume, "남은 기체의 부피 (mL)", 2);
}
