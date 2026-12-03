// Short 07/12 — NATAL EP.3 · POV · Simeão (Lucas 2:25–32). Voz: Gemini Algenib (primeira pessoa).
/* global SC, word, asc, measure, sair, estilhacar, partir, tl, sfx, flash, anel, COR, W, DURACAO */
const { t, a, COL } = SC;
DURACAO = SC.fim() + 2.2;
const RED = (...ws) => ws.forEach((w) => { w.color = COR.destaque; });
const GOLD = (...ws) => ws.forEach((w) => { w.color = COR.esperanca; });
function acento(txt, palavra, n, y, w) {
  const wd = SC.grande(txt, a(palavra, n), y, w, "pesado", { cor: COR.esperanca, from: 1500, dur: 0.46 });
  const t0 = t(palavra, n);
  sfx(t0 + 0.05, "braam", 0.9); flash(t0 + 0.04, 0.3, 0.7); SC.punch(t0 + 0.04, 0.08);
  anel(t0 + 0.04, W / 2, y, 1100, "255,205,110");
  return wd;
}
const IMGS = "../shorts/lote5/imagens/";
SC.fundo(IMGS, [
  { id: "simeao_c1", t: 0, z: [1.1, 1.03], f: [0.5, 0.45], amb: [["luz", 540, 500]] },
  { id: "simeao_c2", t: t("deus") - 0.3, z: [1.02, 1.1], f: [0.5, 0.5] },
  { id: "simeao_c3", t: t("ate") - 0.3, z: [1.03, 1.1], f: [0.5, 0.5], amb: [["luz", 540, 400]] },
  { id: "simeao_c1", t: t("peguei") - 0.3, z: [1.15, 1.22], f: [0.5, 0.45], amb: [["luz", 540, 500]] },
  { id: "simeao_c4", t: t("agora") - 0.3, z: [1.03, 1.1], f: [0.5, 0.45], amb: [["sol", 540, 300]] },
], DURACAO);
// abertura forte: impacto + zoom no instante 0 (o Short não começa parado nem mudo)
sfx(0.02, "impacto_pesado", 0.8); sfx(0.02, "braam", 0.35); SC.punch(0.02, 0.06);
SC.natal(); SC.selo("O NATAL QUE NINGUÉM TE CONTOU", "EP. 3");
function pov(desde, chaves = {}) {
  const k0 = SC.i(desde); const P = PALAVRAS.slice(k0).filter((w) => !/^comenta$/i.test(w[0])); let blocos = [], cur = [];
  for (let k = k0; k < PALAVRAS.length; k++) {
    const w = PALAVRAS[k][0]; if (/^comenta$/i.test(w.replace(/[^\p{L}]/gu, ""))) break;
    cur.push(k); if (/[.!?:;,]$/.test(w) || cur.length >= 5) { blocos.push(cur); cur = []; }
  }
  if (cur.length) blocos.push(cur);
  blocos.forEach((b, i) => {
    const txt = b.map((k) => PALAVRAS[k][0].replace(/^"|"$/g, "").toUpperCase());
    const r = SC.legenda(txt, b.map((k) => PALAVRAS[k][1]), 1300, COL * Math.min(1, 0.075 * txt.join(" ").length));
    r.forEach((wd) => { const n = wd.text.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Z]/g, ""); if (chaves[n]) wd.color = chaves[n]; });
    const prox = blocos[i + 1] ? PALAVRAS[blocos[i + 1][0]][1] : SC.t("comenta");
    r.forEach((wd, j) => tl.set(wd, { a: 0, y: -3000 }, Math.max(prox - 0.06, PALAVRAS[b[j]][1] + 0.22)));   // some de vez (não depende do fade)
  });
  void P;
}
{
  const l1 = SC.fixo(["ELE", "ESPEROU"], 600, COL * 0.75);
  const l2 = SC.fixo(["A", "VIDA", "INTEIRA"], 780, COL);
  const l3 = SC.fixo(["POR", "ESSE", "BEBÊ."], 960, COL * 0.85); GOLD(...l3);
  sair([...l1, ...l2, ...l3], t("deus") - 0.3, "cima", { stagger: 0.02 });
  pov("deus", { NADA: COR.destaque, BRANCO: COR.destaque, SALVADOR: COR.esperanca, ELE: COR.esperanca, PAZ: COR.esperanca, PROMESSA: COR.esperanca });
  SC.grande("A PROMESSA AINDA ESTÁ DE PÉ.", a("promessa"), 760, COL, "pesado", { cor: COR.esperanca });
  sfx(t("era") + 0.05, "braam", 0.7); flash(t("era") + 0.04, 0.25, 0.7);
  SC.fecho("COMENTA “EU AGUARDO”", "LUCAS 2:25–32  ·  SALMO E PIMENTA", a("comenta"), t("aguardo"));
  SC.virada(t("ate") - 0.2, t("paz"));
}
