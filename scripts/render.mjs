import { posix } from "node:path";
import katex from "katex";
import "katex/contrib/mhchem";
import { kit } from "@jaywoo0830a/logos";
import { fileURLToPath } from "node:url";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const chapters = new URL("chapters/", root);
const out = new URL("dist/", root);
const inlineDir = new URL("inline/", out);
const manuscript = /^(?:\d{2}|review\d+)\.md$/;
const main = (await readdir(chapters)).filter((name) => manuscript.test(name)).sort();
const solutions = (await readdir(new URL("solutions/", chapters)))
  .filter((name) => manuscript.test(name))
  .sort();
const files = [...main, ...solutions.map((name) => "solutions/" + name)];
for (const name of main.filter((name) => /^\d{2}\.md$/.test(name) && name !== "00.md")) {
  if (!solutions.includes(name)) throw Error("해답 누락: " + name);
}
if (!main.length) throw Error("chapters/에 원고가 없습니다.");
const inlineOnly = process.argv.includes("--inline");
const embed = inlineOnly || process.argv.includes("--all");
const cache = new Map();
const ref = /^(\[[^\]\n]+\]:[ \t]*)logos:([a-z0-9-]+)[ \t]*$/gm;

async function figure(id) {
  const { default: draw } = await import(new URL("figures/" + id + ".mjs", root));
  const ir = (await draw()).compile();
  let svg;
  if (inlineOnly) svg = ir.toSVG();
  else {
    const saved = await kit.saveFigure(ir, {
      dir: fileURLToPath(new URL("figures/", out)),
      name: id,
      png: false,
      log: false,
    });
    svg = await readFile(saved.svg, "utf8");
  }
  if (ir.cullReport.length) throw Error(id + " 장면 밖의 도형: " + ir.cullReport.join(", "));
  return "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
}

if (!inlineOnly) await mkdir(new URL("solutions/", out), { recursive: true });
if (embed) await mkdir(new URL("solutions/", inlineDir), { recursive: true });
for (const file of files) {
  const source = await readFile(new URL(file, chapters), "utf8");
  // 교재의 인라인 수식과 독립 수식을 검사하되 Markdown에는 원문을 유지한다.
  for (const [, delimiter, expression] of source.matchAll(/(\$\$?)([^$]+?)\1/g)) {
    try {
      katex.renderToString(expression, { displayMode: delimiter === "$$", throwOnError: true });
    } catch (error) {
      throw new Error(file + " 수식 오류: " + error.message, { cause: error });
    }
  }
  for (const [, target] of source.matchAll(/\]\((\.[\w./-]+\.md)\)/g)) {
    if (!files.includes(posix.join(posix.dirname(file), target)))
      throw Error(file + "에서 연결할 수 없는 원고: " + target);
  }
  for (const [, , id] of source.matchAll(ref)) {
    if (!cache.has(id)) cache.set(id, await figure(id));
  }
  const render = async (inline) => {
    const result = source.replace(
      ref,
      (_, prefix, id) =>
        prefix +
        (inline ? cache.get(id) : posix.relative(posix.dirname(file), "figures/" + id + ".svg")),
    );
    if (result.includes("logos:")) throw Error(file + "의 그림 참조를 확인하세요.");
    await writeFile(new URL(file, inline ? inlineDir : out), result);
  };
  if (!inlineOnly) await render(false);
  if (embed) await render(true);
}
// 이번 실행에서 만든 교재 파일만 내보낸다. 이전 실행의 산출물은 포함하지 않는다.
if (!inlineOnly) {
  const paths = [...files, ...Array.from(cache.keys(), (id) => "figures/" + id + ".svg")];
  await writeFile(new URL(".zip-files", out), paths.join("\n") + "\n");
}
console.log(
  `원고 ${files.length}개 · 그림 ${cache.size}개 · ${inlineOnly ? "dist/inline/" : embed ? "dist/ 및 dist/inline/" : "dist/"}`,
);
