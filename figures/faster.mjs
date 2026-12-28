// Logos examples/patterns · D24 · P25
import { bars } from "./_kit.js";
export const title = "회전수 변화에 가장 민감한 양";
export const question = "회전수를 20% 올리면 유량, 양정, 동력도 모두 20%씩 커질까?";
export const solution =
  "같은 펌프의 상사점에서 회전수가 1.2배가 되면 유량은 1.2배, 양정은 1.44배, 동력은 약 1.728배가 된다.";
const ratio = 1.2;
export const result = [1, 2, 3].map((n) => ratio ** n);
export default function draw() {
  return bars(["유량", "전양정", "축동력"], result, "회전수 1.2배일 때의 배율  ·  처음 값 = 1", 2);
}
