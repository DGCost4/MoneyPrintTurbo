"""Monta o devocional completo (livro.html -> livro.pdf) a partir dos dias em dias/*.py."""
import sys, os, importlib, html, subprocess
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(AQUI, "dias"))
DIAS = []
for m in ["d01", "d02_05", "d06_09", "d10_13", "d14_17", "d18_21"]: DIAS += importlib.import_module(m).DIAS
DIAS.sort(key=lambda d: d["n"]); assert [d["n"] for d in DIAS] == list(range(1, 22))
SH = os.path.join(AQUI, "../../shorts")
ORIG = {"lote1": f"{SH}/lote1/imagens", "lote2": f"{SH}/lote2/imagens", "lote3": f"{SH}/lote3/imagens", "lote4": f"{SH}/lote4/imagens", "lote5": f"{SH}/lote5/imagens"}
def imagem(d):
    lote, nome = d["img"].split(":"); dest = f"img/dia{d['n']:02d}.jpg"
    if lote == "novo":
        novo = os.path.join(AQUI, "img", f"novo_{nome}.jpg")
        if os.path.exists(novo): return f"img/novo_{nome}.jpg"
        return None
    if not os.path.exists(os.path.join(AQUI, dest)):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{ORIG[lote]}/{nome}.png", "-vf", "scale=900:-1", "-q:v", "4", os.path.join(AQUI, dest)], check=True)
    return dest
base = open(os.path.join(AQUI, "amostra.html")).read()
css = base[base.index("<style>"):base.index("</style>") + 8]
css = css.replace("</style>", """
.semimg{height:62mm;border-radius:2mm;margin:0 0 4mm;background:linear-gradient(135deg,#2a1a10,#5a2e1a 60%,#b8862b);display:flex;align-items:flex-end;padding:8mm;position:relative}
.semimg span{font-family:Corm;font-weight:700;color:#fff3dc;font-size:12pt;letter-spacing:.25em}
.uso h2{font-size:22pt;margin-top:2mm}.uso li{font-size:9.4pt;line-height:1.55;margin-bottom:2mm}
</style>""")
capa = base[base.index('<section class="pg capa">'):base.index('<section class="pg sum">')]
fim = base[base.index('<section class="pg fim">'):base.index("</body>")]
fim = fim.replace("Este foi o Dia 1 de 21", "Você chegou ao fim dos 21 dias").replace("Você não precisa carregar tudo sozinho", "Deus não desistiu de você")
fim = fim.replace('<p>Nos próximos 20 dias, Moisés, Davi, Gideão, Pedro, José, Jó e outros homens que quase desistiram vão caminhar com você. Uma leitura curta por dia, uma pergunta e uma atitude prática.</p>\n    <p>Inclui de presente: papéis de parede com as gravuras do canal.</p>\n    <a class="botao" href="#">Quero os 21 dias</a>',
 '<p>Volte a estes dias sempre que o peso aumentar. Compartilhe com um amigo que esteja cansado. E continue caminhando com a gente: toda semana tem história nova no canal.</p>\n    <a class="botao" href="https://www.youtube.com/@salmoepimenta">Salmo e Pimenta no YouTube</a>')
uso = """<section class="pg uso"><div class="pad">
<div class="rot">Antes de começar</div><h2>Como usar este devocional</h2><div class="linha"></div>
<p>São 21 dias, cada um com um homem da Bíblia que, em algum momento, quase desistiu. Nenhum deles era perfeito. Todos foram sustentados por Deus.</p>
<ol style="margin-left:5mm">
<li><b>Separe 15 minutos</b> por dia, de preferência sempre no mesmo horário.</li>
<li><b>Leia a passagem bíblica</b> indicada no começo do dia, na sua Bíblia.</li>
<li><b>Leia o texto do dia</b> com calma. Não tenha pressa de terminar.</li>
<li><b>Responda às perguntas</b> por escrito. Escrever ajuda a enxergar o que está por dentro.</li>
<li><b>Faça a atitude do dia.</b> A mudança acontece na prática, não só na leitura.</li>
<li><b>Se perder um dia, continue</b> de onde parou. Não é uma prova.</li>
</ol>
<p>As falas bíblicas aparecem em paráfrase, com a referência para você conferir no texto.</p>
<p><b>Uma sugestão:</b> faça estes 21 dias junto com um amigo e conversem uma vez por semana. Homem nenhum foi feito para caminhar sozinho.</p>
</div></section>"""
lis = "".join(f'<li><b>{d["n"]}</b><span>{d["titulo"]}<em>{d["nome"]} · {d["leitura"].title().replace("–","–")}</em></span></li>' for d in DIAS)
sumario = f'<section class="pg sum"><div class="pad"><div class="rot">Os 21 dias</div><h2>Homens que quase desistiram</h2><div class="linha"></div><ol>{lis}</ol></div></section>'
def dia(d):
    im = imagem(d)
    topo = f'<div class="abre"><img src="{im}" alt=""><div class="veu"></div><div class="num">DIA {d["n"]}</div></div>' if im else f'<div class="semimg"><span>DIA {d["n"]}</span></div>'
    P = lambda ps: "".join(f"<p>{p}</p>" for p in ps)
    h = [f'<section class="fluxo">{topo}<div class="rot">{d["nome"]}</div><h2>{d["titulo"]}</h2><div class="leit">LEITURA · {d["leitura"]}</div><div class="linha"></div>',
         P(d["abre"]), "<h3>O que aconteceu</h3>", P(d["aconteceu"]), f'<h3>{d["porque_t"]}</h3>', P(d["porque"]), f'<h3>{d["deus_t"]}</h3>']
    for t, x in d["deus"]: h.append(f"<h4>{t}</h4><p>{x}</p>")
    h += ["<h3>Para a sua vida</h3>", P(d["vida"])]
    if d.get("alerta"): h.append(f'<div class="alerta"><b>Importante:</b> {d["alerta"]}</div>')
    h.append(f'<div class="verso">“{d["verso"]}”<small>{d["verso_ref"]}</small></div>')
    h.append('<div class="bloco"><h3>Para pensar</h3><ol>' + "".join(f"<li>{q}</li>" for q in d["perguntas"]) + '</ol><div class="linhas"><div></div><div></div><div></div><div></div></div></div>')
    h.append('<div class="bloco"><h3>Atitude do dia</h3><ol>' + "".join(f"<li><b>{a}:</b> {b}</li>" for a, b in d["atitude"]) + "</ol></div>")
    h.append(f'<div class="bloco"><h3>Uma conversa com Deus</h3><div class="oracao">{d["oracao"]}</div></div>')
    h.append('<div class="bloco"><h3>Para ir mais fundo</h3><ul>' + "".join(f"<li><b>{r}</b> · {t}</li>" for r, t in d["fundo"]) + "</ul></div>")
    h.append('<div class="bloco"><h3>Anotações</h3><div class="linhas"><div></div><div></div><div></div><div></div></div></div></section>')
    return "".join(h)
doc = f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Força para quem carrega tudo</title>{css}</head><body>{capa}{uso}{sumario}{"".join(dia(d) for d in DIAS)}{fim}</body></html>'
open(os.path.join(AQUI, "livro.html"), "w").write(doc)
print("ok", len(DIAS), "dias; sem imagem:", [d["n"] for d in DIAS if d["img"].startswith("novo") and not os.path.exists(os.path.join(AQUI, "img", "novo_" + d["img"].split(":")[1] + ".jpg"))])
