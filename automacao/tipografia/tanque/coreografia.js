// Short 08/12 — REFLEXÃO · O paralítico de Betesda (João 5:2–9). Voz: Gemini Sulafat.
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
  { id: "tanque_c1", t: 0, z: [1.1, 1.03], f: [0.5, 0.5] },
  { id: "tanque_c2", t: t("diziam") - 0.3, z: [1.03, 1.12], f: [0.5, 0.5], amb: [["agua", 0, 1300, 400]] },
  { id: "tanque_c3", t: t("jesus", 1) - 0.3, z: [1.04, 1.12], f: [0.5, 0.5], amb: [["luz", 540, 500]] },
  { id: "tanque_c4", t: t("levanta") - 0.3, z: [1.03, 1.1], f: [0.5, 0.5], amb: [["sol", 760, 380]] },
], DURACAO);
// abertura forte: impacto + zoom no instante 0 (o Short não começa parado nem mudo)
sfx(0.02, "impacto_pesado", 0.8); sfx(0.02, "braam", 0.35); SC.punch(0.02, 0.06);
{
  const l1 = SC.fixo(["38", "ANOS"], 600, COL * 0.75); RED(...l1);
  const l2 = SC.fixo(["ESPERANDO", "NA", "BEIRA"], 790, COL);
  const l3 = SC.fixo(["DE", "UM", "TANQUE"], 960, COL * 0.85);
  sair([...l1, ...l2, ...l3], t("diziam") - 0.25, "cima", { stagger: 0.02 });
  const am = SC.grande("QUANDO A ÁGUA SE MEXIA,", a("mexia"), 700, COL, "medio");
  const pc = SC.grande("O PRIMEIRO ERA CURADO.", a("curado", 1), 860, COL, "medio");
  sair([am, pc], t("ele", 2) - 0.2, "cima", { stagger: 0.02 });
  const nc = SC.grande("NUNCA CHEGAVA PRIMEIRO.", a("nunca"), 760, COL); RED(nc);
  const na = SC.grande("NINGUÉM O AJUDAVA.", a("ajudava"), 920, COL * 0.85); RED(na);
  sair([nc, na], t("jesus", 1) - 0.2, "cima", { stagger: 0.02 });
  const qc = SC.grande("VOCÊ QUER SER CURADO?", a("quer"), 760, COL, "medio", { cor: COR.esperanca });
  const ds = SC.grande("DESCULPAS.", a("desculpas"), 920, COL * 0.7); RED(ds); estilhacar(ds, t("jesus", 2) - 0.1);
  sair([qc], t("jesus", 2) - 0.2, "cima", {});
  const lv = acento("LEVANTA.", "levanta", 1, 740, COL * 0.6);
  const pg = SC.pops(["PEGA", "A TUA", "CAMA", "E ANDA."], [t("pega"), t("tua"), t("cama"), t("anda")], 900, COL);
  const el = SC.grande("ELE LEVANTOU.", a("levantou"), 1060, COL * 0.8, "pesado", { cor: COR.esperanca });
  sair([lv, ...pg, el], t("talvez") - 0.2, "cima", { stagger: 0.015 });
  SC.grande("ESPERANDO A ÁGUA SE MEXER?", a("mexer"), 760, COL, "medio");
  SC.grande("JESUS JÁ ESTÁ DO SEU LADO.", a("lado"), 920, COL, "pesado", { cor: COR.esperanca });
  SC.fecho("COMENTA “EU LEVANTO”", "JOÃO 5:2–9  ·  SALMO E PIMENTA", a("comenta"), t("levanto"));
  SC.virada(t("jesus", 1) - 0.2, t("levanta"));
}
