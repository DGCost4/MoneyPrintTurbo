const { chromium } = require("playwright"); const path = require("path");
(async () => {
  const b = await chromium.launch({ args: ["--allow-file-access-from-files"] }); const p = await b.newPage();
  const arq = process.argv[2] || "amostra.html";
  await p.goto("file://" + path.join(__dirname, arq)); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(__dirname, arq.replace(".html", ".pdf")), width: "148mm", height: "210mm", printBackground: true, preferCSSPageSize: true });
  // prévias em PNG de cada página
  await p.setViewportSize({ width: 559, height: 794 });
  const n = process.argv[3] === "sem-previa" ? 0 : await p.evaluate(() => document.querySelectorAll(".pg").length);
  for (let i = 0; i < n; i++) { const el = (await p.$$(".pg"))[i]; await el.screenshot({ path: path.join(__dirname, `previa_${i + 1}.png`) }); }
  await b.close(); console.log("ok", n);
})();
