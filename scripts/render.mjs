import { workbook } from "./book.mjs";
import { kit } from "@jaywoo0830a/logos";
import { fileURLToPath } from "node:url";
import { readFile, mkdir, writeFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
const modes = process.argv.includes("--all") ? [false, true] : [process.argv.includes("--inline")];
const lpg = await readFile(new URL("LPG.md", root), "utf8");
const books = new Map([
  ["LPG", lpg],
  ["Gas-2days", await workbook(lpg)],
]);
const out = new URL("dist/", root);
const directory = fileURLToPath(new URL("figures/", out));
const figures = new Map();
const ref = /^(\[[^\]\n]+\]:[ \t]*)logos:([a-z0-9-]+)[ \t]*$/gm;
for (const [name, source] of books) {
  for (const [, , id] of source.matchAll(ref)) {
    if (figures.has(id)) continue;
    const { default: draw } = await import(new URL("figures/" + id + ".mjs", root));
    const scene = await draw();
    const ir = scene.compile();
    let svg;
    if (modes.includes(false)) {
      const saved = await kit.saveFigure(ir, { dir: directory, name: id, png: false, log: false });
      svg = await readFile(saved.svg, "utf8");
    } else {
      svg = ir.toSVG();
    }
    if (ir.cullReport.length) throw Error(id + " 장면 밖의 도형: " + ir.cullReport.join(", "));
    figures.set(id, svg);
  }
  for (const inline of modes) {
    const result = source.replace(
      ref,
      (_, prefix, id) =>
        prefix +
        (inline
          ? "data:image/svg+xml;base64," + Buffer.from(figures.get(id)).toString("base64")
          : "./figures/" + id + ".svg"),
    );
    if (!figures.size || result.includes("logos:")) throw Error("원고의 logos: 참조를 확인하세요.");
    await mkdir(out, { recursive: true });
    const file = name + (inline ? ".inline.md" : ".md");
    await writeFile(new URL(file, out), result);
    console.log("dist/" + file + " · 그림 " + figures.size + "개");
  }
}
