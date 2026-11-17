/* eslint-disable @typescript-eslint/no-require-imports -- This postinstall runs as a CommonJS Node script. */
const fs = require("node:fs");
const path = require("node:path");

const packageRoot = path.resolve(__dirname, "../node_modules/@lucasmarkes/hairline");
const packageJsonPath = path.join(packageRoot, "package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));

if (packageJson.version !== "0.5.1") {
  throw new Error(`Expected @lucasmarkes/hairline 0.5.1, found ${packageJson.version}. Recheck the Riffle patch.`);
}

function replaceOnce(source, before, after, label) {
  if (source.includes(after)) return source;
  const first = source.indexOf(before);
  if (first === -1 || source.indexOf(before, first + before.length) !== -1) {
    throw new Error(`Could not find one exact ${label} marker in @lucasmarkes/hairline.`);
  }
  return source.slice(0, first) + after + source.slice(first + before.length);
}

const bundlePath = path.join(packageRoot, "dist/index.js");
let bundle = fs.readFileSync(bundlePath, "utf8");
bundle = replaceOnce(bundle, "var N8 = 8;", "var N8 = 9;", "Riffle card count");
bundle = replaceOnce(
  bundle,
  "A tray of eight cards. Hover or use the arrow keys to pull a card.",
  "A tray of nine cards. Hover or use the arrow keys to pull a card.",
  "Riffle accessible label",
);
bundle = replaceOnce(
  bundle,
  "for (let k = 0; k < 8; k++) punch.push(w(t0 + TW2 / 2 + (k % 4 - 1.5) * 3.6, H6 + TH4 / 2 + (0.5 - Math.floor(k / 4)) * 2.8));",
  "for (let k = 0; k < 9; k++) punch.push(w(t0 + TW2 / 2 + (k % 3 - 1) * 4.2, H6 + TH4 / 2 + (1 - Math.floor(k / 3)) * 2.1));",
  "Riffle nine-hole marker grid",
);
bundle = replaceOnce(
  bundle,
  "for (let k = 0; k < 8; k++) punch.push(mk(\"circle\", { r: 1.05, class: \"dot \" + (k === n - 1 ? \"m\" : \"off\") }, grp));",
  "for (let k = 0; k < 9; k++) punch.push(mk(\"circle\", { r: 1.05, class: \"dot \" + (k === n - 1 ? \"m\" : \"off\") }, grp));",
  "Riffle nine-card marker count",
);
fs.writeFileSync(bundlePath, bundle);

const mapPath = path.join(packageRoot, "dist/index.js.map");
const sourceMap = JSON.parse(fs.readFileSync(mapPath, "utf8"));
function patchSourceMap(sourceSuffix, before, after) {
  const index = sourceMap.sources.findIndex((source) => source.endsWith(sourceSuffix));
  if (index === -1 || !sourceMap.sourcesContent?.[index]) {
    throw new Error(`Could not find ${sourceSuffix} in the Hairline source map.`);
  }
  sourceMap.sourcesContent[index] = replaceOnce(sourceMap.sourcesContent[index], before, after, sourceSuffix);
}

patchSourceMap("/riffle-geometry.ts", "export const N = 8,", "export const N = 9,");
patchSourceMap(
  "/riffle-geometry.ts",
  "for (let k = 0; k < 8; k++) punch.push(w(t0 + TW / 2 + ((k % 4) - 1.5) * 3.6, H + TH / 2 + (0.5 - Math.floor(k / 4)) * 2.8));",
  "for (let k = 0; k < 9; k++) punch.push(w(t0 + TW / 2 + ((k % 3) - 1) * 4.2, H + TH / 2 + (1 - Math.floor(k / 3)) * 2.1));",
);
patchSourceMap("/riffle-geometry.ts", "number (8 at the back)", "number (9 at the back)");
patchSourceMap("/riffle-geometry.ts", "a 4 × 2 grid on the tab", "a 3 × 3 grid on the tab");
patchSourceMap("/riffle.ts", "holding eight cards", "holding nine cards");
patchSourceMap(
  "/riffle.ts",
  "for (let k = 0; k < 8; k++) punch.push(mk(\"circle\", { r: 1.05, class: \"dot \" + (k === n - 1 ? \"m\" : \"off\") }, grp));",
  "for (let k = 0; k < 9; k++) punch.push(mk(\"circle\", { r: 1.05, class: \"dot \" + (k === n - 1 ? \"m\" : \"off\") }, grp));",
);
patchSourceMap("/riffle.ts", "4 × 2 grid on its tab", "3 × 3 grid on its tab");
const entryIndex = sourceMap.sources.findIndex((source) => source.endsWith("/index.ts"));
if (entryIndex === -1 || !sourceMap.sourcesContent?.[entryIndex]) {
  throw new Error("Could not find /index.ts in the Hairline source map.");
}
sourceMap.sourcesContent[entryIndex] = sourceMap.sourcesContent[entryIndex]
  .replaceAll("A tray of eight cards.", "A tray of nine cards.");
fs.writeFileSync(mapPath, `${JSON.stringify(sourceMap)}\n`);

const declarationPath = path.join(packageRoot, "dist/react.d.ts");
let declarations = fs.readFileSync(declarationPath, "utf8");
declarations = replaceOnce(declarations, "A tray of eight cards.", "A tray of nine cards.", "Riffle type description");
fs.writeFileSync(declarationPath, declarations);

console.log("Patched Hairline Riffle to render nine animated cards.");
