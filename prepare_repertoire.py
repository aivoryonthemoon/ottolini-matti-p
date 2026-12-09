from pathlib import Path
import fitz,json,shutil
R=Path(__file__).parent
F=R/'dist/files';A=R/'dist/assets'
entries=[]
def entry(title,path,slug,song):
 d=fitz.open(path);out=A/'pages'/slug;out.mkdir(parents=True,exist_ok=True);pages=[]
 for i,p in enumerate(d):
  target=out/f'page-{i+1:02}.jpg'
  if not target.exists():p.get_pixmap(matrix=fitz.Matrix(1800/p.rect.height,1800/p.rect.height)).save(target,jpg_quality=88)
  pages.append(str(target.relative_to(R/'dist')))
 from urllib.parse import quote
 entries.append(dict(title=title,pdf='files/'+quote(path.name),pages=pages,song=song))
buster=F/'Buster-Keaton-Blues-completo.pdf';noche=F/'Noche-de-Rumba-corno.pdf'
if not buster.exists():shutil.copy2('/Users/lorenzo/Desktop/Buster_Keaton_Blues(Brass_Quintet_Scores_Completei).pdf',buster)
if not noche.exists():shutil.copy2('/Users/lorenzo/Desktop/Noche de rumba.pdf',noche)
entry('Tutte le parti',buster,'buster-completo','buster')
d=fitz.open(buster)
for title,slug,start in [('Tromba 1','tromba-1',0),('Tromba 2','tromba-2',6),('Corno in Fa','corno',12),('Trombone','trombone',9),('Tuba','tuba',3)]:
 p=F/f'Buster-Keaton-Blues-{slug}.pdf'
 if not p.exists():
  part=fitz.open();part.insert_pdf(d,from_page=start,to_page=start+2);part.save(p)
 entry(title,p,'buster-'+slug,'buster')
entry('Corno in Fa',noche,'noche-corno','noche')
(R/'repertoire.json').write_text(json.dumps(entries,ensure_ascii=False,indent=2))
print('Prepared Buster: complete PDF + five parts; Noche: horn part.')
