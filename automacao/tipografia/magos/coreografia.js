// Short 03/12 — NATAL EP.1 · MITO × VERDADE · Magos (Mateus 2:1–11). Voz: Gemini Charon.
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
  { id: "magos_c1", t: 0, z: [1.1, 1.03], f: [0.5, 0.45], amb: [["estrelas"], ["luz", 760, 260]] },
  { id: "magos_c2", t: t("mateus") - 0.3, z: [1.03, 1.12], f: [0.5, 0.5], amb: [["estrelas"]] },
  { id: "magos_c3", t: t("tres", 2) - 0.3, z: [1.04, 1.12], f: [0.5, 0.55], amb: [["luz", 540, 900]] },
  { id: "magos_c2", t: t("quantas") - 0.3, z: [1.25, 1.35], f: [0.5, 0.6], amb: [["estrelas"]] },
  { id: "magos_c1", t: t("mas") - 0.3, z: [1.2, 1.28], f: [0.5, 0.45], amb: [["luz", 760, 260]] },
  { id: "magos_c4", t: t("quando") - 0.3, z: [1.03, 1.1], f: [0.5, 0.55], amb: [["luz", 540, 300]] },
], DURACAO);
// abertura forte: impacto + zoom no instante 0 (o Short não começa parado nem mudo)
sfx(0.02, "impacto_pesado", 0.8); sfx(0.02, "braam", 0.35); SC.punch(0.02, 0.06);
SC.natal(); SC.selo("O NATAL QUE NINGUÉM TE CONTOU", "EP. 1");
{
  const l1 = SC.fixo(["A", "BÍBLIA", "NUNCA", "DISSE"], 600, COL);
  const l2 = SC.fixo(["QUE", "ERAM"], 790, COL * 0.62);
  const l3 = SC.fixo(["TRÊS", "REIS"], 990, COL); RED(...l3);
  l3.forEach((w) => tl.to(w, { a: 0.18, duration: 0.12 }, t("magos", 1) + 0.1));   // o mito fica apagado sob o carimbo
  const m1 = SC.carimbo("MITO", t("magos", 1), 1010, { w: 640 });
  const nr = SC.grande("NEM ERAM REIS.", a("reis", 2), 1240, COL * 0.8, "medio");
  sair([...l1, ...l2, ...l3, m1, nr], t("mateus") - 0.25, "cima", { stagger: 0.015 });
  const v1 = SC.carimbo("VERDADE", t("mateus") - 0.05, 600, { cor: COR.esperanca, w: 760, rot: 0.06, som: "taiko" });
  const mo = SC.pops(["MAGOS", "DO", "ORIENTE"], [t("magos", 2), t("oriente") - 0.12, t("oriente")], 800, COL * 0.85);
  const es = SC.grande("SEGUINDO UMA ESTRELA.", a("estrela"), 960, COL, "medio", { cor: COR.esperanca });
  sair([v1, ...mo, es], t("tres", 2) - 0.2, "cima", { stagger: 0.02 });
  const tp = SC.grande("3 PRESENTES:", a("presentes"), 620, COL * 0.75, "medio");
  const pr = [["OURO", "ouro", 790], ["INCENSO", "incenso", 930], ["MIRRA", "mirra", 1070]]
    .map(([s, p, y]) => SC.grande(s, a(p), y, COL * 0.5, "clique", { cor: COR.esperanca }));
  sair([tp, ...pr], t("quantas") - 0.2, "cima", { stagger: 0.02 });
  const qp = SC.grande("QUANTOS ERAM?", a("quantas"), 760, COL * 0.8, "medio");
  const ns = SC.grande("NINGUÉM SABE.", a("sabe"), 920, COL * 0.8); RED(ns);
  sair([qp, ns], t("mas") - 0.2, "cima", { stagger: 0.02 });
  const dt = SC.pops(["O", "DETALHE", "QUE", "NINGUÉM", "NOTA:"], [t("detalhe") - 0.2, t("detalhe"), t("nota") - 0.3, t("nota") - 0.15, t("nota")], 640, COL);
  const rp = SC.grande("UM REI DE OUTRO POVO.", a("povo"), 840, COL, "medio");
  sair([...dt, rp], t("quando") - 0.2, "cima", { stagger: 0.015 });
  const aj = acento("SE AJOELHARAM.", "ajoelharam", 1, 860, COL * 0.9);
  sair([aj], t("quem") - 0.2, "cima", {});
  SC.pops(["QUEM", "PROCURA"], [t("quem"), t("procura")], 760, COL * 0.8);
  SC.grande("ENCONTRA.", a("encontra"), 940, COL * 0.75, "pesado", { cor: COR.esperanca });
  SC.fecho("COMENTA “EU PROCURO”", "MATEUS 2:1–11  ·  SALMO E PIMENTA", a("comenta"), t("procuro"));
  SC.virada(t("mas") - 0.2, t("ajoelharam"));
}
