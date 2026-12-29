// GoBull quote entry 20261229: validate the quote post and copy POST.json to output.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
const src = existsSync("/bot/POST.json") ? "/bot/POST.json" : "POST.json";
const post = JSON.parse(readFileSync(src, "utf8"));
if (!post.url || !post.url.startsWith("https://x.com/yyxzzhope/status/")) {
  throw new Error("POST.json url must be an X post address");
}
const poster = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675"><rect width="1200" height="675" fill="#111111"/><text x="600" y="300" fill="#ff7a00" font-family="sans-serif" font-size="72" text-anchor="middle">Trade. Earn stock back.</text><text x="600" y="400" fill="#ff7a00" font-family="sans-serif" font-size="56" text-anchor="middle">Up to 2% | GoBull</text></svg>`;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/poster.svg", poster);
copyFileSync(src, "/output/POST.json");
console.log("GoBull quote entry:", post.url);
