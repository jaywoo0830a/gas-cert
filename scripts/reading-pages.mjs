// 제목 앵커를 무시하는 뷰어에서도 문항을 열 수 있도록 예제와 문항을 각각 한 파일로 만든다.
// 원문 이미지는 복제하지 않는다. 질문이 두 쪽에 걸치면 두 이미지를 한 파일에 이어 붙인다.
export function readingPages(manuscripts) {
  const pages = new Map();
  function put(file, parts) {
    if (pages.has(file)) throw Error("중복된 문항 또는 예제: " + file);
    pages.set(file, parts.filter(Boolean).join("\n\n") + "\n");
  }

  for (const [file, text] of manuscripts) {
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
