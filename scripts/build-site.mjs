import fs from "node:fs";

const dir = "students";
let cards = "";
if (fs.existsSync(dir)) {
  for (const file of fs.readdirSync(dir)) {
    const d = JSON.parse(fs.readFileSync(dir + "/" + file, "utf8"));
    const fact = d.fun_fact ? " — " + d.fun_fact : "";
    cards += "<li><b>" + d.name + "</b> - " + d.profession + fact + "</li>";
  }
}
fs.mkdirSync("_site", { recursive: true });
const html = '<!DOCTYPE html><html dir="rtl" lang="he"><body><h1>דף הכיתה שלי</h1><ul>' + cards + "</ul></body></html>";
fs.writeFileSync("_site/index.html", html);
