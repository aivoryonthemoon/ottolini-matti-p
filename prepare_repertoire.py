from pathlib import Path
import fitz,json,shutil
R=Path(__file__).parent
F=R/'dist/files';A=R/'dist/assets'
entries=[]
def entry(title,path,slug,song):
 d=fitz.open(path);out=A/'pages'/slug;out.mkdir(parents=True,exist_ok=True);pages=[]
 for i,p in enumerate(d):
  target=out/f'page-{i+1:02}.jpg'
  if song=='noche' or not target.exists():p.get_pixmap(matrix=fitz.Matrix(1800/p.rect.height,1800/p.rect.height)).save(target,jpg_quality=88)
  pages.append(str(target.relative_to(R/'dist')))
 from urllib.parse import quote
 entries.append(dict(title=title,pdf='files/'+quote(path.name),pages=pages,song=song))
buster=F/'Buster-Keaton-Blues-completo.pdf';noche=F/'Noche-de-Rumba-completo.pdf'
if not buster.exists():shutil.copy2('/Users/lorenzo/Desktop/Buster_Keaton_Blues(Brass_Quintet_Scores_Completei).pdf',buster)
if not noche.exists():shutil.copy2('/Users/lorenzo/Desktop/Noche de Rumba parti - corretto.pdf',noche)
entry('Tutte le parti',buster,'buster-completo','buster')
d=fitz.open(buster)
for title,slug,start in [('Tromba 1','tromba-1',0),('Tromba 2','tromba-2',6),('Corno in Fa','corno',12),('Trombone','trombone',9),('Tuba','tuba',3)]:
 p=F/f'Buster-Keaton-Blues-{slug}.pdf'
 if not p.exists():
  part=fitz.open();part.insert_pdf(d,from_page=start,to_page=start+2);part.save(p)
 entry(title,p,'buster-'+slug,'buster')
entry('Tutte le parti',noche,'noche-completo','noche')
source=fitz.open(noche)
for title,slug,indices in [('Tromba 1','tromba-1',[0,1]),('Tromba 2','tromba-2',[2,3]),('Corno in Fa','corno',[6,7]),('Trombone','trombone',[4,5]),('Tuba','tuba',[8,10,9])]:
 path=F/f'Noche-de-Rumba-{slug}.pdf'
 part=fitz.open()
 for index in indices:part.insert_pdf(source,from_page=index,to_page=index)
 part.save(path)
 entry(title,path,'noche-'+slug,'noche')
lisa=F/'LISA-completo.pdf'
entry('Tutte le parti',lisa,'lisa-completo','lisa')
source=fitz.open(lisa)
for title,slug,indices in [('Flugelhorn','flugelhorn',[0,1]),('Tromba in Si bemolle','tromba',[2,3]),('Corno in Fa','corno',[4,5]),('Trombone','trombone',[6,7]),('Tuba','tuba',[8,9,10])]:
 path=F/f'LISA-{slug}.pdf'
 if not path.exists():
  part=fitz.open()
  for index in indices:part.insert_pdf(source,from_page=index,to_page=index)
  part.save(path)
 entry(title,path,'lisa-'+slug,'lisa')
(R/'repertoire.json').write_text(json.dumps(entries,ensure_ascii=False,indent=2))
print('Prepared Buster: complete PDF + five parts; Noche: complete PDF + five parts.')
