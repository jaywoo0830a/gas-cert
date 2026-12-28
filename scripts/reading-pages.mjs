import { posix } from "node:path";
import { exams, patterns, reference, written, href, moveLinks } from "./layout.mjs";

// 시험지와 해설에 있는 같은 번호를 짝지어 복습용 페이지를 만든다.
function mockItems(text, file) {
  const parts = text.split(/(?=^\*\*\d{2}번\*\*\s|^## |^---$)/m);
  const items = parts.flatMap((part) => {
    const match = /^\*\*(\d{2})번\*\*\s+([\s\S]+)/.exec(part);
    return match ? [{ number: match[1], body: match[2].trim() }] : [];
  });
  if (items.length !== 60 || items.some((item, i) => Number(item.number) !== i + 1)) {
    throw Error("모의고사 01~60번 순서 확인: " + file);
  }
  return items;
}

// 정답표와 해설, 문항별 출제기준 대조표가 함께 바뀌었는지 확인한다.
function checkWritten(manuscripts, file, key, round, questions, answers) {
  const guide = manuscripts.get(written + "/00 출제기준 대조표.md");
  if (!guide) throw Error("필기 출제기준 대조표 누락");
  const marks = [...key.matchAll(/^\| 정답 \|(.+)$/gm)]
    .flatMap((row) => row[1].match(/[①②③④]/g) ?? []);
  if (marks.length !== answers.length) throw Error("필기 채점표 확인: " + file);

  const rows = guide.split("\n").filter((line) => /^\| [12] \| \d\.\d\.\d \|/.test(line));
  for (const [i, { number, body }] of questions.entries()) {
    const choices = body.split("\n").filter((line) => /^[①②③④] /.test(line));
    const answer = answers[i].body.split("\n")[0];
    if (
      choices.map((line) => line[0]).join("") !== "①②③④" ||
      new Set(choices.map((line) => line.slice(2))).size !== 4 ||
      !choices.includes(answer) || answer[0] !== marks[i]
    ) {
      throw Error(file + " " + number + "번 보기와 채점표·해설 확인");
    }
    const href = "./문항별/" + round + "-" + number + ".md";
    const matches = rows.filter((line) => line.includes("[" + number + "](" + href + ")"));
    const [, page, code, item] = (matches[0] ?? "").split("|").map((cell) => cell.trim());
    if (
      matches.length !== 1 ||
      !answers[i].body.includes("필기 " + page + "쪽　" + code + "　") ||
      !answers[i].body.includes(" › " + item + "\n") ||
      !key.includes("[" + number + "](." + href + ")")
    ) {
      throw Error(file + " " + number + "번 출제기준과 문항 링크 확인");
    }
  }
}

// 제목 앵커를 무시하는 뷰어에서도 문항을 열 수 있도록 예제와 문항을 각각 한 파일로 만든다.
// 원문 이미지는 복제하지 않는다. 질문이 두 쪽에 걸치면 두 이미지를 한 파일에 이어 붙인다.
export function readingPages(manuscripts) {
  const pages = new Map();
  function put(file, parts) {
    if (pages.has(file)) throw Error("중복된 문항 또는 예제: " + file);
    pages.set(file, parts.filter(Boolean).join("\n\n") + "\n");
  }

  for (const [file, text] of manuscripts) {
    const dir = posix.dirname(file);
    const exam = exams.includes(dir) && /^(\d{2})회\.md$/.exec(posix.basename(file));
    if (exam) {
      const round = exam[1];
      const isWritten = dir === written;
      const key = dir + "/해설/" + posix.basename(file);
      const questions = mockItems(text, file);
      const answers = mockItems(manuscripts.get(key), key);
      if (isWritten) checkWritten(manuscripts, file, manuscripts.get(key), round, questions, answers);
      const conditions = text.match(/^> .+$/m)?.[0];
      const figures = text.match(/^\[.+\]: logos:.+$/gm) ?? [];
      const item = n => dir + "/문항별/" + round + "-" + n + ".md";
      for (const [i, { number, body }] of questions.entries()) {
        const dest = item(number);
        const refs = figures.filter((line) => body.includes(line.split(":")[0]));
        const neighbor = (index, label) => {
          if (!questions[index]) return;
          const n = questions[index].number;
          return "[" + label + " " + n + "번](" + href(dest, item(n)) + ")";
        };
        const nav = [
          neighbor(i - 1, "이전"),
          "[시험지](" + href(dest, file) + ")",
          (isWritten ? "[채점표와 해설](" : "[단원별 문항표와 해설](") + href(dest, key) + ")",
          neighbor(i + 1, "다음"),
        ];
        put(dest, [
          (isWritten ? "# 필기 실전 " : "# 모의고사 ") + Number(round) + "회　" + number + "번",
          moveLinks(body, file, dest),
          conditions,
          "<details>\n<summary>풀이 보기</summary>",
          moveLinks(answers[i].body, key, dest),
          "</details>",
          nav.filter(Boolean).join("　·　"),
          ...refs,
        ]);
      }
      continue;
    }

    const chapter = dir === patterns && /^(\d{2}) .+\.md$/.exec(posix.basename(file))?.[1];
    if (chapter) {
      for (const section of text.split(/(?=^#{2,3} )/m)) {
        const header = /^### 예제 (\d+) (.+)\n/.exec(section);
        if (!header) continue;
        const [, n, title] = header;
        const id = chapter + "-" + n.padStart(2, "0");
        const dest = reference + "/예제별/" + id + ".md";
        put(dest, [
          "# " + chapter + "장 예제 " + n + "　" + title,
          moveLinks(section.slice(header[0].length).trim(), file, dest),
          "[" + chapter + "장 전체 보기](" + href(dest, file) + ")　·　[패턴 차례](../../00%20차례.md)",
        ]);
      }
      continue;
    }

    if (dir !== reference + "/회차별") continue;
    const round = /^(\d{2})회\.md$/.exec(posix.basename(file))?.[1];
    if (!round) continue;
    const problems = text.split(/^### /m).slice(1);
    if (problems.length !== 60) throw Error("60문항을 확인하세요: " + file);
    for (const [i, problem] of problems.entries()) {
      const number = String(i + 1).padStart(2, "0");
      const id = round + "-" + number;
      const lines = problem.split("\n");
      const title = round + "회 " + number + "번";
      if (lines[0] !== title) throw Error("원문 번호 확인: " + id);
      const images = lines.filter((line) => line.startsWith("!["));
      if (!images.length) throw Error("원문 그림 누락: " + id);
      for (const [j, line] of images.entries()) {
        if (!line.endsWith("(../그림/" + id + "-" + (j + 1) + ".png)")) {
          throw Error("원문 그림 순서 확인: " + id);
        }
      }
      const page = images[0].match(/원본 ([\d·]+쪽)/)?.[1];
      const example = lines.find((line) => line.includes("](../예제별/"));
      const neighbor = (index, label) => {
        if (!problems[index]) return;
        const num = String(index + 1).padStart(2, "0");
        return "[" + label + " " + num + "번](./" + round + "-" + num + ".md)";
      };
      const nav = [
        neighbor(i - 1, "이전"),
        "[" + round + "회 전체](../회차별/" + round + "회.md)",
        neighbor(i + 1, "다음"),
        "[문제집 차례](../00%20차례.md)",
      ];
      put(reference + "/문항별/" + id + ".md", [
        "# " + title + (page ? "　·　" + page : ""),
        ...images,
        example,
        nav.filter(Boolean).join("　·　"),
        "출처　[전자문제집 CBT](https://www.comcbt.com/) 가스기능사 학생용",
      ]);
    }
  }
  return pages;
}
