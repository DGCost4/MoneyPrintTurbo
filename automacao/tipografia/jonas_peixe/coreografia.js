// Short 06/12 — MITO × VERDADE · Jonas (Jonas 1:17; 2:10). Voz: Gemini Sulafat.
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
  { id: "jonas_peixe_c1", t: 0, z: [1.1, 1.03], f: [0.5, 0.5], amb: [["agua", 0, 1450, 450]] },
  { id: "jonas_peixe_c2", t: t("livro") - 0.3, z: [1.03, 1.12], f: [0.5, 0.5], amb: [["agua", 0, 1400, 500]] },
  { id: "jonas_peixe_c3", t: t("mas") - 0.3, z: [1.04, 1.12], f: [0.5, 0.5], amb: [["luz", 540, 700]] },
  { id: "jonas_peixe_c2", t: t("jonas", 3) - 0.3, z: [1.2, 1.3], f: [0.5, 0.6], amb: [["agua", 0, 1400, 500]] },
  { id: "jonas_peixe_c4", t: t("tres") - 0.3, z: [1.03, 1.1], f: [0.5, 0.55], amb: [["sol", 540, 400]] },
], DURACAO);
// abertura forte: impacto + zoom no instante 0 (o Short não começa parado nem mudo)
sfx(0.02, "impacto_pesado", 0.8); sfx(0.02, "braam", 0.35); SC.punch(0.02, 0.06);
{
  const l1 = SC.fixo(["JONAS", "NÃO", "FOI"], 600, COL * 0.8);
  const l2 = SC.fixo(["ENGOLIDO", "POR", "UMA"], 790, COL);
  const l3 = SC.fixo(["BALEIA."], 980, COL * 0.85); RED(...l3);
  l3.forEach((w) => tl.to(w, { a: 0.18, duration: 0.12 }, t("livro") - 0.2));
  const m1 = SC.carimbo("MITO", t("livro") - 0.3, 1000, { w: 640 });
  sair([...l1, ...l2, ...l3, m1], t("texto") - 0.2, "cima", { stagger: 0.015 });
  const v1 = SC.carimbo("VERDADE", t("hebraico"), 620, { cor: COR.esperanca, w: 760, rot: 0.06, som: "taiko" });
  const gp = SC.grande("UM GRANDE PEIXE.", a("grande"), 840, COL, "pesado", { cor: COR.esperanca });
  sair([v1, gp], t("mas") - 0.2, "cima", { stagger: 0.02 });
  const mi = SC.grande("O MAIS IMPRESSIONANTE:", a("impressionante"), 700, COL, "medio");
  const dp = acento("DEUS PREPAROU O PEIXE.", "preparou", 1, 880, COL);
  sair([mi, dp], t("jonas", 3) - 0.2, "cima", { stagger: 0.02 });
  const fu = SC.grande("FUGINDO.", a("fugindo"), 680, COL * 0.6); RED(fu);
  const af = SC.grande("AFUNDANDO.", a("afundando"), 820, COL * 0.7); RED(af);
  const fi = SC.grande("PARECIA O FIM.", a("fim"), 960, COL * 0.8); RED(fi); estilhacar(fi, t("jeito") - 0.1);
  const js = SC.grande("ERA DEUS SALVANDO.", a("salvar"), 1100, COL * 0.9, "pesado", { cor: COR.esperanca });
  sair([fu, af, js], t("tres") - 0.2, "cima", { stagger: 0.02 });
  const td = SC.grande("3 DIAS DEPOIS,", a("dias"), 700, COL * 0.75, "medio");
  const sc = SC.grande("UMA SEGUNDA CHANCE.", a("chance", 1), 860, COL, "pesado", { cor: COR.esperanca });
  sair([td, sc], t("vezes") - 0.2, "cima", { stagger: 0.02 });
  const oe = SC.grande("O QUE TE ENGOLE", a("engole"), 760, COL * 0.9); RED(oe);
  SC.grande("TE LEVA DE VOLTA.", a("leva"), 920, COL * 0.9, "pesado", { cor: COR.esperanca });
  SC.fecho("COMENTA “SEGUNDA CHANCE”", "JONAS 1:17; 2:10  ·  SALMO E PIMENTA", a("comenta"), t("chance", 2));
  SC.virada(t("mas") - 0.2, t("preparou"));
}
