// Logos examples/patterns · 이상화한 두 피크의 밑변과 높이
import { chart, face, note, guide, blue, teal, sky, mint } from "./_kit.js";

export const title = "두 성분의 기체 크로마토그램";
export const question = "머무름시간이 6분인 성분의 몰분율은?";
const a = [1, 2, 3, 6], b = [3, 6, 9, 3];
const area = ([lo, , hi, h]) => (hi - lo) * h / 2;
export const result = area(b) / (area(a) + area(b));
export const solution = "X는 B다. 각 삼각형의 면적으로 조성을 구한다.";
function peak([lo, mid, hi, h], name, color, fill) {
  return [
    face([[lo, 0], [mid, h], [hi, 0]], fill, color),
    guide([mid, 0], [mid, h], color),
    note(mid, h + 0.55, name + "  (" + mid + ", " + h + ")", color, 17),
  ];
}
export default function draw() {
  return chart([0, 10], [0, 8], "주입 뒤 시간 (분)", "검출기 응답",
    peak(a, "A", blue, sky), peak(b, "B", teal, mint),
    [1, 3, 9].map((x) => note(x, -0.52, x, x === 1 ? blue : teal, 14)),
  );
}
