// scripts/inject-sri-from-manifest.mjs
import fs from "node:fs";
import path from "node:path";

// 缺少時是否自動補 crossorigin（依標籤細分）
const ADD_CROSSORIGIN_IF_MISSING = { script: false, link: true };

const DIST = "dist";
const manifestPath = path.join(DIST, "manifest.json");
const htmlPath = path.join(DIST, "index.html");

function buildIntegrityMap(manifest) {
  const map = {};
  for (const e of Object.values(manifest)) {
    if (e.file && e.integrity) map["/" + e.file] = e.integrity;
  }
  return map;
}

function injectIntegrity(html, integrityMap) {
  function makeReplacer(kind) {
    return (full, head, url, tail) => {
      const integrity = integrityMap[url];
      if (!integrity) return full;
      if (/integrity\s*=/.test(full)) return full;

      let add = ` integrity="${integrity}"`;
      if (ADD_CROSSORIGIN_IF_MISSING[kind] && !/crossorigin\b/i.test(full)) {
        add += ` crossorigin="anonymous"`;
      }
      return head + url + tail.replace(/>$/, add + ">");
    };
  }

  // <script ... src="...">
  html = html.replace(
    /(<script\b[^>]*\bsrc=")([^"]+)("[^>]*>)/gi,
    makeReplacer("script")
  );
  // <link ... href="...">（包含 rel="stylesheet" 與 rel="modulepreload"）
  html = html.replace(
    /(<link\b[^>]*\bhref=")([^"]+)("[^>]*>)/gi,
    makeReplacer("link")
  );

  return html;
}

function main() {
  if (!fs.existsSync(manifestPath)) {
    console.error(`[inject-sri] 找不到 manifest：${manifestPath}`);
    process.exit(1);
  }
  if (!fs.existsSync(htmlPath)) {
    console.error(`[inject-sri] 找不到 index.html：${htmlPath}`);
    process.exit(1);
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const integrityMap = buildIntegrityMap(manifest);

  const before = fs.readFileSync(htmlPath, "utf8");
  const after = injectIntegrity(before, integrityMap);
  if (after !== before) {
    fs.writeFileSync(htmlPath, after);
    console.log(
      '[inject-sri] 已注入 integrity；<link> 缺少時自動補 crossorigin="anonymous"'
    );
  } else {
    console.log("[inject-sri] 無需更動");
  }
}
main();
