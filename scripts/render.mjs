import { join, posix } from "node:path";
import katex from "katex";
import "katex/contrib/mhchem";
import { fileURLToPath } from "node:url";
import { books, exams, reference, href, moveLinks, resolveLink } from "./layout.mjs";
import { readingPages } from "./reading-pages.mjs";
import { copyFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const chapters = fileURLToPath(new URL("chapters/", root));
const out = fileURLToPath(new URL("dist/", root));
const inlineOnly = process.argv.includes("--inline");
const embed = inlineOnly || process.argv.includes("--all");
const files = new Set();
const extras = new Set();

// macOS에서 분해형으로 읽힌 한글 이름도 Docker와 같은 형식으로 비교한다.
for (const book of books) {
  const entries = await readdir(join(chapters, book), { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile() || entry.name.startsWith(".")) continue;
    const file = posix.relative(chapters, posix.join(entry.parentPath, entry.name)).normalize("NFC");
    const dir = posix.dirname(file);
    const name = posix.basename(file);
    if (file.startsWith(reference + "/")) {
      // 개인용 원문은 저장소에 포함되지 않는다. 문항별·예제별 파일은 매번 재생성한다.
      const part = file.slice(reference.length + 1);
      if (/^(?:\d{2} [^/]+\.md|(?:회차별|정답)\/\d{2}회\.md|그림\/\d{2}-\d{2}-\d+\.png)$/.test(part)) {
        extras.add(file);
      }
    } else if (name.endsWith(".md") &&
      (dir === book || dir === book + "/정답과 해설" ||
        exams.some(exam => dir === exam || dir === exam + "/해설"))) {
      files.add(file);
    }
  }
  if (!files.has(book + "/00 차례.md")) throw Error(book + " 차례 누락");
}

for (const file of files) {
  const dir = posix.dirname(file);
  const name = posix.basename(file);
  if (books.includes(dir) && /^\d{2} /.test(name) && name !== "00 차례.md") {
    if (!files.has(dir + "/정답과 해설/" + name)) throw Error("해답 누락: " + file);
  }
  if (exams.includes(dir) && /^\d{2}회\.md$/.test(name)) {
    if (!files.has(dir + "/해설/" + name)) throw Error("모의고사 해설 누락: " + file);
  }
}
const count = files.size;
const includePapers = extras.has(reference + "/00 차례.md");
const manuscripts = new Map();
for (const file of [...files, ...extras].sort()) {
  if (!file.endsWith(".md")) continue;
  let md = (await readFile(join(chapters, file), "utf8")).replace(/<!--ref (.*?)-->/g, (_, content) =>
    includePapers ? content : "",
  );
  if (!includePapers) {
    md = md.replace(/\[([^\]\n]+)\]\((\.\.?\/[^)\n]+)\)/g, (match, label, link) =>
      resolveLink(file, link).startsWith(reference + "/문항별/") ? label : match,
    );
  }
  manuscripts.set(file, md);
}

const pages = readingPages(manuscripts);
for (const [name, content] of pages) {
  if (name.startsWith(reference + "/")) extras.add(name);
  else files.add(name);
  manuscripts.set(name, content);
}
for (const [file, md] of manuscripts) {
  for (const [, target] of md.matchAll(/\]\((\.\.?\/[^)\n]+)\)/g)) {
    const resolved = resolveLink(file, target);
    if (!files.has(resolved) && !extras.has(resolved)) {
      throw Error(file + "에서 연결할 수 없는 파일: " + target);
    }
  }
  for (const [, delimiter, expression] of md.matchAll(/(\$\$?)([^$]+?)\1/g)) {
    try {
      katex.renderToString(expression, { displayMode: delimiter === "$$", throwOnError: true });
    } catch (error) {
      throw new Error(file + " 수식 오류: " + error.message, { cause: error });
    }
  }
}

const cache = new Map();
const saved = new Set();
const ref = /^(\[[^\]\n]+\]:[ \t]*)logos:([a-z0-9-]+)[ \t]*$/gm;
const volume = file => file.split("/")[0];
const picture = (file, id) => volume(file) + "/그림/" + id + ".svg";
async function figure(file, id) {
  if (!cache.has(id)) {
    const { default: draw } = await import(new URL("figures/" + id + ".mjs", root));
    const ir = (await draw()).compile();
    const svg = ir.toSVG();
    if (ir.cullReport.length) throw Error(id + " 장면 밖의 도형: " + ir.cullReport.join(", "));
    cache.set(id, svg);
  }
  // 두 교재가 함께 쓰는 그림도 각 폴더 안에서 열리도록 저장한다.
  const path = picture(file, id);
  if (!inlineOnly && !saved.has(path)) {
    await write(path, cache.get(id));
    saved.add(path);
  }
}

// 인라인판도 각 교재 안에 둔다. --all에서는 용량이 큰 원문 자료만 일반판과 공유한다.
function inlinePath(file) {
  if (!inlineOnly && extras.has(file)) return file;
  return posix.join(volume(file), "인라인판", file.slice(volume(file).length + 1));
}
async function write(file, text) {
  await mkdir(join(out, posix.dirname(file)), { recursive: true });
  await writeFile(join(out, file), text);
}
for (const file of [...files].sort()) {
  const source = manuscripts.get(file);
  for (const [, , id] of source.matchAll(ref)) await figure(file, id);
  const render = async (inline) => {
    const dest = inline ? inlinePath(file) : file;
    const md = inline ? moveLinks(source, file, dest, inlinePath) : source;
    const result = md.replace(ref, (_, prefix, id) => {
      if (!inline) return prefix + href(file, picture(file, id));
      return prefix + "data:image/svg+xml;base64," + Buffer.from(cache.get(id)).toString("base64");
    });
    if (result.includes("logos:")) throw Error(file + "의 그림 참조를 확인하세요.");
    await write(dest, result);
  };
  if (!inlineOnly) await render(false);
  if (embed) await render(true);
}
for (const file of extras) {
  const dest = inlineOnly ? inlinePath(file) : file;
  if (manuscripts.has(file)) {
    const md = manuscripts.get(file);
    await write(dest, inlineOnly ? moveLinks(md, file, dest, inlinePath) : md);
  } else {
    await mkdir(join(out, posix.dirname(dest)), { recursive: true });
    await copyFile(join(chapters, file), join(out, dest));
  }
}
if (!inlineOnly) {
  const paths = [...files, ...saved, ...extras].sort();
  await writeFile(join(out, ".zip-files"), paths.join("\n") + "\n");
}
console.log(
  "교재 " + books.length + "권 · 원고 " + count + "개 · 개별 페이지 " + pages.size +
  "개 · 그림 " + cache.size + "개 · " + (inlineOnly ? "인라인판" : embed ? "일반판 및 인라인판" : "일반판"),
);
