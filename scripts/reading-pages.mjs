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
function checkWritten(manuscripts, file, round, questions, answers) {
  const key = manuscripts.get("solutions/" + file);
  const guide = manuscripts.get("written.md");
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
    const href = "./written/" + round + "-" + number + ".md";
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
    const exam = /^(mock|written)(\d{2})\.md$/.exec(file);
    if (exam) {
      const [, series, round] = exam;
      const written = series === "written";
      const key = "solutions/" + file;
      const questions = mockItems(text, file);
      const answers = mockItems(manuscripts.get(key), key);
      if (written) checkWritten(manuscripts, file, round, questions, answers);
      const conditions = text.match(/^> .+$/m)?.[0];
      const figures = text.match(/^\[.+\]: logos:.+$/gm) ?? [];
      for (const [i, { number, body }] of questions.entries()) {
        const refs = figures.filter((line) => body.includes(line.split(":")[0]));
        const neighbor = (index, label) => {
          if (!questions[index]) return;
          const n = questions[index].number;
          return "[" + label + " " + n + "번](./" + round + "-" + n + ".md)";
        };
        const nav = [
          neighbor(i - 1, "이전"),
          "[시험지](../" + file + ")",
          (written ? "[채점표와 해설](../" : "[단원별 문항표와 해설](../") + key + ")",
          neighbor(i + 1, "다음"),
        ];
        put(series + "/" + round + "-" + number + ".md", [
          (written ? "# 필기 실전 " : "# 모의고사 ") + Number(round) + "회　" + number + "번",
          body,
          conditions,
          "<details>\n<summary>풀이 보기</summary>",
          answers[i].body,
          "</details>",
          nav.filter(Boolean).join("　·　"),
          ...refs,
        ]);
      }
      continue;
    }

    const chapter = /^(\d{2})\.md$/.exec(file)?.[1];
    if (chapter) {
      for (const section of text.split(/(?=^#{2,3} )/m)) {
        const header = /^### 예제 (\d+) (.+)\n/.exec(section);
        if (!header) continue;
        const [, n, title] = header;
        const id = chapter + "-" + n.padStart(2, "0");
        const body = section.slice(header[0].length).trim();
        put("reference/examples/" + id + ".md", [
          "# " + chapter + "장 예제 " + n + "　" + title,
          body.replaceAll("](./reference/questions/", "](../questions/"),
          "[" + chapter + "장 전체 보기](../../" + chapter + ".md)　·　[교재 차례](../../00.md)",
        ]);
      }
      continue;
    }

    const round = /^reference\/sets\/(\d{2})\.md$/.exec(file)?.[1];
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
        if (!line.endsWith("(../items/" + id + "-" + (j + 1) + ".png)")) {
          throw Error("원문 그림 순서 확인: " + id);
        }
      }
      const page = images[0].match(/원본 ([\d·]+쪽)/)?.[1];
      const example = lines.find((line) => line.includes("](../examples/"));
      const neighbor = (index, label) => {
        if (!problems[index]) return;
        const num = String(index + 1).padStart(2, "0");
        return "[" + label + " " + num + "번](./" + round + "-" + num + ".md)";
      };
      const nav = [
        neighbor(i - 1, "이전"),
        "[" + round + "회 전체](../sets/" + round + ".md)",
        neighbor(i + 1, "다음"),
        "[문제집 차례](../00.md)",
      ];
      put("reference/questions/" + id + ".md", [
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
