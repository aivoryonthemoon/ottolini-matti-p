from pathlib import Path
import shutil, subprocess, json, zipfile, hashlib
from urllib.parse import quote
root=Path(__file__).parent
out=root/'dist'; assets=out/'assets'; files=out/'files'
import argparse
parser=argparse.ArgumentParser(description='Rigenera audio e spartiti dalle sorgenti originali.')
parser.add_argument('--source',type=Path,default=files,help='Cartella con i cinque PDF e i due WAV')
src=parser.parse_args().source
assets.mkdir(parents=True,exist_ok=True)
files.mkdir(parents=True,exist_ok=True)
manifest=[]
for p in sorted(src.rglob('*')):
 if p.suffix.lower() not in ['.pdf','.wav']: continue
 dest=files/p.name
 if p.resolve()!=dest.resolve(): shutil.copy2(p,dest)
 assert hashlib.sha256(p.read_bytes()).digest()==hashlib.sha256(dest.read_bytes()).digest()
 manifest.append({'name':p.name,'bytes':p.stat().st_size})
 if p.suffix=='.wav':
  target='piano-corno' if 'CORNO' in p.name else 'piano-solo'
  subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(p),'-c:a','libmp3lame','-b:a','192k',str(assets/(target+'.mp3'))],check=True)
with zipfile.ZipFile(files/'Matti-P-spartiti.zip','w',zipfile.ZIP_DEFLATED) as z:
 for p in sorted(files.glob('Matti Pellonpaa - *.pdf')): z.write(p,p.name)
(out/'files.json').write_text(json.dumps(manifest,indent=2))
subprocess.run(['python3',str(root/'render.py')],check=True)
print('Built site with all original files')
