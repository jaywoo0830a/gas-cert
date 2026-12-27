import { readFile } from "node:fs/promises";
const chapter = (id) => readFile(new URL("../chapters/" + id + ".md", import.meta.url), "utf8");

export async function workbook(lpg) {
  const split = lpg.indexOf("## 07　모범 답안");
  const refs = lpg.indexOf("[fig1]: logos:");
  if (split < 0 || refs < split) throw Error("LPG.md의 모범 답안과 그림 참조를 확인하세요.");
  const references = [lpg.slice(refs).trim()];
  const main = [
    await chapter("00"),
    '<a id="unit01"></a>\n\n## 01　기화장치 | 열이 모자라면 생기는 일\n\n' +
      lpg
        .slice(lpg.indexOf("## 01"), split)
        .replace(/^## 01　기화장치\s*/, "")
        .replace(/^## /gm, "### ")
        .replace(/---\s*$/, ""),
  ];
  const keys = [lpg.slice(split, refs).replace(/^## .*/, "## 해설 01　기화장치")];
  for (let i = 2; i <= 9; i++) {
    const id = "0" + i;
    if (i === 5)
      main.push(await chapter("review1"), "# 둘째 날 | 재료가 견디는 힘과 기계가 전달하는 일");
    const [unit, answer] = (await chapter(id)).split("<!-- answers -->");
    if (!answer) throw Error(id + "단원 해설 구분선 누락");
    main.push(
      unit.replace(/^\[\w+\]: logos:[a-z0-9-]+$/gm, (ref) => {
        references.push(ref);
        return "";
      }),
    );
    keys.push(answer);
  }
  return (
    [
      ...main,
      await chapter("review2"),
      '<a id="answers"></a>\n\n# 모범 답안과 채점 기준\n\n식이 다른 경우에는 먼저 단위와 가정이 같은지 비교한다. 오답 옆에 개념·단위·계산·조건 중 하나를 적고, 다음 날 풀이를 가린 채 다시 푼다.',
      ...keys,
    ]
      .map((s) => s.trim())
      .join("\n\n---\n\n") +
    "\n\n" +
    references.join("\n") +
    "\n"
  );
}
