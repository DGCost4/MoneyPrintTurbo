// Short 05/12 — LISTA 1-2-3 · Moisés, Elias, Jonas (Nm 11:14–15; 1Rs 19:4; Jn 4:3). Voz: Gemini Charon. Leva ao vídeo longo do Elias.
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
  { id: "lista3_c1", t: 0, z: [1.1, 1.03], f: [0.5, 0.55] },
  { id: "lista3_c2", t: t("um", 1) - 0.3, z: [1.03, 1.12], f: [0.5, 0.5] },
  { id: "lista3_c1", t: t("dois") - 0.3, z: [1.2, 1.3], f: [0.5, 0.6] },
  { id: "lista3_c3", t: t("tres", 2) - 0.3, z: [1.03, 1.12], f: [0.5, 0.55], amb: [["luz", 540, 300]] },
  { id: "lista3_c4", t: t("deus", 3) - 0.3, z: [1.03, 1.1], f: [0.5, 0.55], amb: [["sol", 760, 420]] },
], DURACAO);
// abertura forte: impacto + zoom no instante 0 (o Short não começa parado nem mudo)
sfx(0.02, "impacto_pesado", 0.8); sfx(0.02, "braam", 0.35); SC.punch(0.02, 0.06);
{
  const l1 = SC.fixo(["3", "PESSOAS", "DA", "BÍBLIA"], 600, COL);
  const l2 = SC.fixo(["PEDIRAM", "PRA"], 790, COL * 0.8);
  const l3 = SC.fixo(["MORRER."], 980, COL * 0.9); RED(...l3);
  sair([...l1, ...l2, ...l3], t("um", 1) - 0.25, "cima", { stagger: 0.02 });
  const item = (n, tn, nome, tnome, det, tdet, tsai) => {
    const nu = SC.grande(n, tn, 560, COL * 0.22, "pesado", { cor: COR.esperanca });
    const no = SC.grande(nome, tnome, 840, COL * 0.62, "medio");
    const de = SC.grande(det, tdet, 1000, COL, "clique"); RED(de);
    sair([nu, no, de], tsai, "esq", { stagger: 0.03 });
  };
  item("1", a("um", 1), "MOISÉS", a("moises", 1), "CANSADO DE CARREGAR O POVO", a("carregar"), t("dois") - 0.2);
  item("2", a("dois"), "ELIAS", a("elias", 1), "DEPOIS DE VER FOGO DO CÉU", a("fogo"), t("tres", 2) - 0.2);
  item("3", a("tres", 2), "JONAS", a("jonas", 1), "PORQUE DEUS PERDOOU", a("perdoou"), t("deus", 3) - 0.25);
  const da = SC.pops(["DEUS", "NÃO", "ATENDEU"], [t("deus", 3), t("nao", 1), t("atendeu")], 620, COL * 0.85);
  const nd = SC.grande("NENHUM DOS TRÊS.", a("nenhum"), 770, COL * 0.8, "medio");
  const gl = [["AJUDA A MOISÉS", "ajuda", 920], ["PÃO A ELIAS", "pao", 1040], ["CONVERSA A JONAS", "conversa", 1160]]
    .map(([s, p, y]) => SC.grande(s, a(p), y, COL * 0.72, "clique", { cor: COR.esperanca }));
  sair([...da, nd, ...gl], t("se", 1) - 0.2, "cima", { stagger: 0.015 });
  const dd = acento("DEUS NÃO DESISTIU DE VOCÊ.", "desistiu", 1, 780, COL);
  SC.grande("A HISTÓRIA COMPLETA DE ELIAS", a("historia"), 960, COL, "medio");
  SC.grande("ESTÁ AQUI NO CANAL.", a("canal"), 1080, COL * 0.7, "clique", { cor: COR.esperanca });
  sair([dd], t("comenta") - 0.3, "cima", { som: false });
  SC.fecho("COMENTA “NÃO DESISTI”", "NM 11:15 · 1RS 19:4 · JN 4:3  ·  SALMO E PIMENTA", a("comenta"), t("desisti"));
  SC.virada(t("deus", 3) - 0.2, t("desistiu"));
}
