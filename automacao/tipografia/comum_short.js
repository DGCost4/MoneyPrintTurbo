// Módulo comum dos Shorts no estilo do canal (ver automacao/ESTILO_SHORTS.md):
// sincronia por palavra da narração e fundo de gravuras Ukiyo-e animadas.
/* global PALAVRAS, LAND, W, H, tl, sfx, rng, row, word, pop, drop */
const SC = (() => {
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  const T = (k) => PALAVRAS[k][1];
  // índice da n-ésima ocorrência de uma palavra na narração
  function i(palavra, n = 1) {
    const p = norm(palavra); let c = 0;
    for (let k = 0; k < PALAVRAS.length; k++) if (norm(PALAVRAS[k][0]) === p && ++c === n) return k;
    throw new Error(`palavra não encontrada na narração: "${palavra}" #${n}`);
  }
  const t = (p, n = 1) => T(i(p, n));               // início da palavra
  const a = (p, n = 1) => T(i(p, n)) - LAND;        // dispara a queda para o impacto cair na sílaba
  const fim = () => PALAVRAS[PALAVRAS.length - 1][2];

  // ------------------------------------------------------------ fundo
  const IMG = {}, cam = { punch: 0 }, grade = { p: 0 };
  let CENAS = [], DUR = 60;
  const PASSO = 0.55, FOLGA = 70;
  const eio = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const q = (x, fps) => Math.floor(x * fps) / fps;
  const rr = rng(77);
  const PTS = Array.from({ length: 160 }, () => [rr(), rr(), rr() * 6.28, rr()]);

  function ambiente(ctx, c, t, t0) {
    const t8 = q(t, 8), t12 = q(t, 12);
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let k = 0; k < 2; k++) {                   // névoa que corre
      const y = 760 + k * 520, x = ((t8 * (18 + k * 10) + k * 400) % 1600) - 500;
      const g = ctx.createLinearGradient(x, 0, x + 900, 0);
      g.addColorStop(0, "rgba(238,226,198,0)"); g.addColorStop(0.5, "rgba(238,226,198,0.14)"); g.addColorStop(1, "rgba(238,226,198,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x + 450, y, 450, 36, 0, 0, 6.28); ctx.fill();
    }
    for (const am of c.amb || []) {
      const [tipo, x0 = 540, y0 = 600, x1 = 0, y1 = 0] = am;
      if (tipo === "estrelas") for (const [u, v, ph, r] of PTS.slice(0, 60)) {
        const al = Math.max(0, Math.sin(t8 * 3 + ph)) * 0.9;
        ctx.fillStyle = `rgba(255,248,225,${al})`; ctx.beginPath(); ctx.arc(60 + u * 960, 60 + v * (y0 || 900), 1.5 + r * 2.5, 0, 6.28); ctx.fill();
      }
      if (tipo === "sol" || tipo === "luz" || tipo === "fogo") {
        const cor = tipo === "sol" ? "255,170,120" : tipo === "luz" ? "255,244,215" : "255,130,60";
        const pulso = tipo === "fogo" ? 0.1 * Math.sin(t12 * 9) + 0.06 * Math.sin(t12 * 23) : 0.06 * Math.sin(t * 1.3);
        const g = ctx.createRadialGradient(x0, y0, 0, x0, y0, tipo === "fogo" ? 420 : 560);
        g.addColorStop(0, `rgba(${cor},${0.26 + pulso})`); g.addColorStop(1, `rgba(${cor},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        if (tipo === "fogo") for (const [u, v, ph, r] of PTS.slice(0, 40)) {      // fagulhas subindo
          const vida = ((t8 * (0.4 + r * 0.6) + v) % 1);
          ctx.fillStyle = `rgba(255,${150 + r * 80},80,${0.8 * (1 - vida)})`;
          ctx.beginPath(); ctx.arc(x0 + (u - 0.5) * 200 + Math.sin(ph + vida * 6) * 20, y0 - vida * 520, 1.5 + r * 2, 0, 6.28); ctx.fill();
        }
      }
      if (tipo === "agua") {                          // reflexos correndo numa faixa de água (y0..y1)
        ctx.strokeStyle = "rgba(238,226,198,0.5)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath();
        for (const [u, v, ph, r] of PTS.slice(0, 40)) {
          const xx = (u * 1200 + t12 * 60) % 1200 - 60, yy = y0 + v * (x1 || 300) + Math.sin(t12 * 2 + ph) * 4;
          ctx.moveTo(xx, yy); ctx.lineTo(xx + 40 + r * 80, yy);
        }
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  function folha(ctx, k, t, dx) {
    const c = CENAS[k];
    const t1 = k + 1 < CENAS.length ? CENAS[k + 1].t + PASSO : DUR;
    const p = Math.max(0, Math.min(1, (t - c.t) / (t1 - c.t)));
    const [z0, z1] = c.z || [1.05, 1.13], [fx, fy] = c.f || [0.5, 0.5];
    const z = (z0 + (z1 - z0) * p) * (1 + cam.punch);
    ctx.save(); ctx.translate(dx, 0);
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    ctx.translate(W * fx, H * fy); ctx.scale(z, z); ctx.translate(-W * fx, -H * fy);
    ctx.drawImage(IMG[c.id], 0, 0, W, H);
    ambiente(ctx, c, t, c.t);
    ctx.restore();
  }
  // cenas: [{ id, t, z:[z0,z1], f:[fx,fy], amb:[["sol",x,y], ["agua",0,y0,altura]], escuro }]
  function fundo(pasta, cenas, duracao) {
    CENAS = cenas; DUR = duracao;
    window.PRELOAD = Promise.all([...new Set(cenas.map((c) => c.id))].map((id) => new Promise((ok, erro) => {
      const im = new Image(); im.onload = ok; im.onerror = erro; im.src = pasta + id + ".png"; IMG[id] = im;
    })));
    window.BRILHO = "rgba(0,0,0,0.85)"; window.BRILHO_RAIO = 30;
    window.FUNDO = (t, ctx) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = "#c9b690"; ctx.fillRect(0, 0, W, H);
      let k = 0; while (k + 1 < CENAS.length && t >= CENAS[k + 1].t) k++;
      if (k > 0 && t < CENAS[k].t + PASSO) {
        const d = (W + FOLGA) * eio((t - CENAS[k].t) / PASSO);
        folha(ctx, k - 1, t, -d); folha(ctx, k, t, W + FOLGA - d);
      } else folha(ctx, k, t, 0);
      const e = CENAS[k].escuro ?? 1;
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, `rgba(8,6,10,${0.28 * e})`); g.addColorStop(0.35, `rgba(8,6,10,${0.52 * e})`);
      g.addColorStop(0.7, `rgba(8,6,10,${0.52 * e})`); g.addColorStop(1, `rgba(8,6,10,${0.3 * e})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // arco de cor: dor em vermelho escuro -> esperança em luz dourada
      const p = grade.p;
      if (p < 1) { ctx.save(); ctx.globalCompositeOperation = "multiply"; ctx.fillStyle = `rgba(255,120,105,${0.55 * (1 - p)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      if (p > 0) {
        ctx.save(); ctx.globalCompositeOperation = "screen";
        const lg = ctx.createRadialGradient(W / 2, H * 0.3, 0, W / 2, H * 0.3, H * 0.9);
        lg.addColorStop(0, `rgba(255,205,120,${0.34 * p})`); lg.addColorStop(1, `rgba(255,170,60,${0.08 * p})`);
        ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H); ctx.restore();
      }
    };
    cenas.slice(1).forEach((c) => sfx(c.t - 0.05, "pergaminho", 0.7));
  }
  // a virada: as cores passam da dor para a esperança entre t0 e t1
  function virada(t0, t1) {
    tl.set(grade, { p: 0 }, Math.max(0, t0 - 0.01));
    tl.to(grade, { p: 1, duration: Math.max(0.4, t1 - t0), ease: "power1.inOut" }, t0);
  }
  function punch(t0, amt = 0.05) {
    tl.set(cam, { punch: amt }, t0);
    tl.to(cam, { punch: 0, duration: 0.6, ease: "power4.out" }, t0);
  }
  // ------------------------------------------------------------ atalhos de texto
  const COL = 920;
  function fixo(textos, y, w = COL) { const r = row(textos, { width: w, center: true }); r.forEach((wd) => { wd.y = y; wd.a = 1; }); return r; }
  function pops(textos, tempos, y, w = COL, ganho = 0.5) {
    const r = row(textos, { width: w, center: true });
    r.forEach((wd, k) => pop(wd, tempos[Math.min(k, tempos.length - 1)], y, { ganho }));
    return r;
  }
  function grande(txt, t0, y, w = COL, impacto = "pesado", o = {}) {
    const wd = word(txt, { width: w, center: true, color: o.cor });
    drop(wd, t0, y, { impacto, ...o });
    return wd;
  }
  function fecho(cta, ref, tCta, tRef) {
    pop(word(cta, { width: COL * 0.86, center: true }), tCta, 1430, { ganho: 0.5 });
    pop(word(ref, { width: COL * 0.62, center: true, alpha: 0.7 }), tRef, 1500, { ganho: 0.4 });
  }
  // carimbo (MITO / VERDADE): palavra que bate inclinada, de grande para o tamanho final
  function carimbo(txt, t0, y, { cor = "#FF2A1A", w = 620, rot = -0.14, som = "impacto_pesado" } = {}) {
    const wd = word(txt, { width: w, center: true, color: cor });
    tl.set(wd, { y, a: 0, sx: 2.3, sy: 2.3, rot: rot * 1.6 }, Math.max(0, t0 - 0.01));
    tl.to(wd, { a: 1, sx: 1, sy: 1, rot, duration: 0.16, ease: "power3.in" }, t0);
    sfx(t0 + 0.14, som, 0.9); if (typeof shake === "function") shake(t0 + 0.15, 22);
    return wd;
  }
  // selo de série no topo (fica o vídeo todo)
  function selo(serie, ep) {
    const a1 = fixo([serie], 300, COL * 0.66); a1.forEach((w) => { w.alpha = 0.95; });
    const a2 = fixo(["✦ " + ep + " ✦"], 372, COL * 0.26); a2.forEach((w) => { w.color = COR.esperanca; });
    return [...a1, ...a2];
  }
  // legenda de POV: frase embaixo, palavra a palavra, sem impacto (tom de memória)
  function legenda(textos, tempos, y = 1380, w = COL * 0.95) {
    const r = row(textos, { width: w, center: true });
    r.forEach((wd, k) => { const t0 = tempos[Math.min(k, tempos.length - 1)];
      tl.set(wd, { y: y + 26, a: 0 }, Math.max(0, t0 - 0.02)); tl.to(wd, { y, a: 1, duration: 0.35, ease: "power2.out" }, t0); });
    return r;
  }
  // decoração de Natal: guirlanda com bolas e luzes no topo, neve leve e estrela no selo (desenhado sobre o fundo)
  function natal() {
    const base = window.FUNDO, rr = rng(2512);
    const AG = Array.from({ length: 150 }, () => [rr(), rr(), rr(), rr()]);
    const NEVE = Array.from({ length: 70 }, () => [rr(), rr(), rr(), rr()]);
    const curva = (x) => 150 + 46 * Math.sin((x / W) * Math.PI);           // guirlanda caída no meio
    const bolas = [[90, "#c8102e"], [250, "#F6B93B"], [410, "#c8102e"], [540, "#F6B93B"], [670, "#c8102e"], [830, "#F6B93B"], [990, "#c8102e"]];
    window.FUNDO = (t, ctx) => {
      base(t, ctx);
      ctx.save();
      // neve
      for (const [u, v, r, q] of NEVE) {
        const y = ((v * H + t * (40 + r * 50)) % (H + 40)) - 20, x = u * W + Math.sin(t * (0.6 + q) + q * 9) * 18;
        ctx.fillStyle = `rgba(255,255,255,${0.25 + 0.35 * r})`; ctx.beginPath(); ctx.arc(x, y, 1.6 + r * 3, 0, 6.28); ctx.fill();
      }
      // galhos de pinheiro
      for (const [u, v, r, q] of AG) {
        const x = -30 + u * (W + 60), y = curva(x) + (v - 0.5) * 70;
        ctx.save(); ctx.translate(x, y); ctx.rotate((q - 0.5) * 1.6);
        ctx.fillStyle = r < 0.5 ? "#1f4d2b" : r < 0.8 ? "#2c6b3a" : "#163a20";
        ctx.beginPath(); ctx.ellipse(0, 0, 34 + r * 20, 9, 0, 0, 6.28); ctx.fill(); ctx.restore();
      }
      // bolas penduradas
      for (const [x, cor] of bolas) {
        const y0 = curva(x) + 18, bal = Math.sin(t * 1.6 + x) * 4, y = y0 + 46;
        ctx.strokeStyle = "rgba(246,185,59,.8)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + bal, y - 22); ctx.stroke();
        const g = ctx.createRadialGradient(x + bal - 9, y - 9, 3, x + bal, y, 26); g.addColorStop(0, "#fff3d6"); g.addColorStop(0.25, cor); g.addColorStop(1, "#3a0a0a");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + bal, y, 24, 0, 6.28); ctx.fill();
        ctx.fillStyle = "#c9a24a"; ctx.fillRect(x + bal - 7, y - 28, 14, 8);
      }
      // luzinhas piscando
      ctx.globalCompositeOperation = "screen";
      for (let k = 0; k < 22; k++) {
        const x = 25 + k * 49, y = curva(x) - 8 + (k % 2) * 16, on = 0.45 + 0.55 * Math.max(0, Math.sin(t * 3 + k * 1.7));
        const g = ctx.createRadialGradient(x, y, 0, x, y, 22); g.addColorStop(0, `rgba(255,226,150,${on})`); g.addColorStop(1, "rgba(255,200,100,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 22, 0, 6.28); ctx.fill();
      }
      ctx.restore();
    };
  }
  return { i, t, a, T, fim, fundo, punch, virada, fixo, pops, grande, fecho, COL, carimbo, selo, legenda, natal };
})();
