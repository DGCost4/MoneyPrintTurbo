// Short 04/12 — NATAL EP.2 · REFLEXÃO · José (Mateus 1:18–24). Voz: Gemini Charon.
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
  { id: "jose_maria_c1", t: 0, z: [1.1, 1.03], f: [0.5, 0.5], amb: [["luz", 300, 600]] },
  { id: "jose_maria_c2", t: t("noiva") - 0.3, z: [1.03, 1.12], f: [0.5, 0.5] },
  { id: "jose_maria_c3", t: t("foi") - 0.3, z: [1.04, 1.12], f: [0.5, 0.45], amb: [["estrelas"], ["luz", 540, 400]] },
  { id: "jose_maria_c4", t: t("jose", 2) - 0.3, z: [1.03, 1.1], f: [0.5, 0.55], amb: [["sol", 760, 420]] },
], DURACAO);
// abertura forte: impacto + zoom no instante 0 (o Short não começa parado nem mudo)
sfx(0.02, "impacto_pesado", 0.8); sfx(0.02, "braam", 0.35); SC.punch(0.02, 0.06);
SC.natal(); SC.selo("O NATAL QUE NINGUÉM TE CONTOU", "EP. 2");
{
  const l1 = SC.fixo(["JOSÉ", "IA"], 600, COL * 0.55);
  const l2 = SC.fixo(["ABANDONAR"], 780, COL); RED(...l2);
  const l3 = SC.fixo(["MARIA", "EM", "SEGREDO"], 960, COL);
  sair([...l1, ...l2, ...l3], t("noiva") - 0.3, "cima", { stagger: 0.02 });
  const ng = SC.grande("A NOIVA ESTAVA GRÁVIDA.", a("gravida"), 760, COL, "medio");
  const fd = SC.grande("O FILHO NÃO ERA DELE.", a("dele"), 920, COL); RED(fd);
  sair([ng, fd], t("ele", 1) - 0.2, "cima", { stagger: 0.02 });
  const hj = SC.grande("UM HOMEM JUSTO.", a("justo"), 700, COL * 0.8, "medio");
  const se = SC.grande("SEM ESCÂNDALO.", a("escandalo"), 860, COL * 0.8, "medio");
  sair([hj, se], t("foi") - 0.2, "cima", { stagger: 0.02 });
  const so = SC.grande("NUM SONHO,", a("sonho"), 700, COL * 0.6, "medio");
  const nm = acento("NÃO TENHA MEDO.", "medo", 1, 860, COL * 0.95);
  sair([so, nm], t("jose", 2) - 0.2, "cima", { stagger: 0.02 });
  const ob = SC.pops(["JOSÉ", "OBEDECEU."], [t("jose", 2), t("obedeceu")], 760, COL * 0.8);
  const st = SC.grande("SEM ENTENDER TUDO.", a("entender"), 920, COL * 0.85); RED(st);
  sair([...ob, st], t("vezes") - 0.2, "cima", { stagger: 0.02 });
  const ex = SC.grande("A EXPLICAÇÃO INTEIRA", a("explicacao"), 760, COL); RED(ex); estilhacar(ex, t("ele", 2) - 0.1);
  SC.grande("O PRÓXIMO PASSO.", a("proximo"), 920, COL * 0.85, "pesado", { cor: COR.esperanca });
  SC.fecho("COMENTA “EU OBEDEÇO”", "MATEUS 1:18–24  ·  SALMO E PIMENTA", a("comenta"), t("obedeco"));
  SC.virada(t("foi") - 0.2, t("medo"));
}
