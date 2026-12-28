import { posix } from "node:path";

export const concepts = "출제기준기반 핵심개념";
export const patterns = "최근기출기반 패턴";
export const books = [concepts, patterns];
export const reference = patterns + "/CBT 원문";
export const written = concepts + "/필기 모의고사";
export const exams = [written, patterns + "/주관식 모의고사"];

// Markdown 링크에서는 공백만 이스케이프하고 한글 제목은 읽을 수 있게 둔다.
export function href(from, to) {
  const path = posix.relative(posix.dirname(from), to).replaceAll(" ", "%20");
  return path.startsWith("../") ? path : "./" + path;
}

export function resolveLink(from, link) {
  return posix.join(posix.dirname(from), decodeURIComponent(link).normalize("NFC"));
}

// 같은 내용을 문항별 파일이나 인라인판에 넣을 때 출발지와 도착지를 함께 옮긴다.
export function moveLinks(md, from, to, map = path => path) {
  return md.replace(/\]\((\.\.?\/[^)\n]+)\)/g, (_, link) =>
    "](" + href(to, map(resolveLink(from, link))) + ")"
  );
}
