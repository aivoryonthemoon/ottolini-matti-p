from pathlib import Path
from urllib.parse import quote
import subprocess, json
root=Path(__file__).parent
parts=[('Partitura completa','Score in C'),('Corno in Fa','Horn in F '),('Strumento in Do','Instrument in C'),('Trombone','Trombone'),('Tromba in Si♭','Trumpet in Bb')]
rows=''
score_data=[]
for i,(title,stem) in enumerate(parts):
 name='Matti Pellonpaa - '+stem+'.pdf'
 url='files/'+quote(name)
 thumb=root/f'dist/assets/part-{i}.png'
 if not thumb.exists(): subprocess.run(['pdftoppm','-f','1','-singlefile','-scale-to','650','-png',str(root/'dist/files'/name),str(thumb.with_suffix(''))],check=True)
 pages_dir=root/f'dist/assets/pages/{i}'
 pages_dir.mkdir(parents=True,exist_ok=True)
 if not list(pages_dir.glob('*.jpg')): subprocess.run(['pdftoppm','-scale-to','1800','-jpeg','-jpegopt','quality=88',str(root/'dist/files'/name),str(pages_dir/'page')],check=True)
 pages=sorted(pages_dir.glob('*.jpg'))
 score_data.append({'title':title,'pdf':url,'pages':[str(p.relative_to(root/'dist')) for p in pages]})
 rows+=f'<article class="part"><a class="sheet" href="{url}" data-score="{i}" target="_blank" rel="noopener" aria-label="Apri {title}"><img src="assets/part-{i}.png" alt="Prima pagina: {title}" loading="lazy"><span>Leggi e ascolta</span></a><h3>{title}</h3><div class="actions"><a href="{url}" data-score="{i}" target="_blank" rel="noopener" aria-label="Apri {title}">Leggi e ascolta</a><a href="{url}" download aria-label="Scarica {title}">Scarica</a></div></article>'
(root/'dist/assets/scores.js').write_text('window.SCORE_PARTS='+json.dumps(score_data,ensure_ascii=False)+';')
audios=''
for title,slug,name in [('Piano e corno','piano-corno','M.P. PIANO E CORNO.wav'),('Piano solo','piano-solo','M.P. PIANO SOLO.wav')]:
 download_url='https://github.com/aivoryonthemoon/ottolini-matti-p/releases/download/v1.0.0/'+('M.P.PIANO.E.CORNO.wav' if slug=='piano-corno' else 'M.P.PIANO.SOLO.wav')
 audios+=f'<article class="audio-card"><div class="track-top"><h3>{title}</h3><a href="{download_url}" download class="download" aria-label="Scarica {title} in WAV">Scarica WAV</a></div><audio controls preload="metadata" aria-label="Ascolta {title}" src="assets/{slug}.mp3"></audio><div class="custom-player" hidden><button type="button" class="play" aria-label="Riproduci {title}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button><div class="timeline"><input type="range" min="0" max="344" step="0.1" value="0" aria-label="Posizione {title}"><div class="times"><span class="elapsed">0:00</span><span>5:44</span></div></div></div></article>'
html='''<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Matti P. di Mauro Ottolini: ascolta e leggi gli spartiti."><title>Matti P. — Mauro Ottolini</title><link rel="stylesheet" href="assets/fonts.css"><link rel="stylesheet" href="style.css"></head><body><main><header class="intro"><div><p class="eyebrow">MAURO OTTOLINI</p><h1>Matti <em>P.</em></h1><p class="dedication">Dedicato a Matti Pellonpää</p><p class="author">Musica di Mauro Ottolini</p></div><img class="portrait" src="assets/mauro-trombone.jpg" alt="Mauro Ottolini"></header><section id="ascolta" class="listening" aria-label="Ascolta il brano">AUDIOS</section><section id="spartiti" aria-label="Leggi lo spartito"><div class="reader-bar"><label class="reader-select"><span class="sr-only">Scegli lo spartito</span><select id="score-select"></select></label><div class="reader-tools"><button type="button" id="zoom-out" aria-label="Riduci spartito">−</button><button type="button" id="zoom-in" aria-label="Ingrandisci spartito">+</button><a id="reader-download" download>Scarica PDF</a></div></div><div id="score-pages" aria-label="Pagine dello spartito"></div><a class="all-download" href="files/Matti-P-spartiti.zip" download>Scarica tutti gli spartiti</a></section><footer><p class="thanks">Grazie a Mauro Ottolini<br>per questa musica.</p><blockquote>«Grazie a tutti coloro che faranno vivere queste note.»<cite>Mauro Ottolini · dalla dedica della partitura</cite></blockquote></footer></main><script src="assets/scores.js"></script><script src="app.js"></script></body></html>'''
(root/'dist/index.html').write_text(html.replace('AUDIOS',audios))
