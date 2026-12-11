const tracks=[...document.querySelectorAll('audio')];
const playIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const pauseIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM14 5h4v14h-4z"/></svg>';
const format=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
tracks.forEach(track=>{
 const mainCard=track.closest('.audio-card');
 const title=mainCard.querySelector('h3').textContent;
 for(const card of [mainCard]){
  const player=card.querySelector('.custom-player'),button=player.querySelector('.play'),range=player.querySelector('input'),elapsed=player.querySelector('.elapsed');
  const update=()=>{range.value=track.currentTime;elapsed.textContent=format(track.currentTime);range.style.setProperty('--progress',`${track.currentTime/(track.duration||344)*100}%`);range.setAttribute('aria-valuetext',format(track.currentTime))};
  button.addEventListener('click',async()=>{if(track.paused){const other=tracks.find(t=>t!==track&&!t.paused);if(other){track.currentTime=other.currentTime;other.pause()}try{await track.play()}catch{player.hidden=true;if(card===mainCard){track.hidden=false;track.controls=true}else{const error=document.createElement('p');error.textContent='Audio non disponibile. Riprova dalla pagina principale.';card.append(error)}}}else track.pause()});
  track.addEventListener('play',()=>{button.innerHTML=pauseIcon+'<span>Pausa</span>';button.setAttribute('aria-label',`Pausa ${title}`)});
  track.addEventListener('pause',()=>{button.innerHTML=playIcon+'<span>Ascolta</span>';button.setAttribute('aria-label',`Ascolta ${title}`)});
  track.addEventListener('timeupdate',update);
  const metadata=()=>{if(Number.isFinite(track.duration)){range.max=track.duration;player.querySelector('.times span:last-child').textContent=format(track.duration)}};
  track.addEventListener('loadedmetadata',metadata);metadata();
  range.addEventListener('input',()=>{track.currentTime=Number(range.value);update()});
  player.hidden=false;
 }
 track.addEventListener('play',()=>tracks.forEach(other=>{if(other!==track)other.pause()}));
 track.addEventListener('error',()=>{mainCard.querySelector('.custom-player').hidden=true;track.hidden=false});
 track.hidden=true;
});
const scores=window.SCORE_PARTS||[];
const scoreOptions=document.querySelector('#score-options'),pages=document.querySelector('#score-pages');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollScores=direction=>scoreOptions.scrollBy({left:direction*scoreOptions.clientWidth*.75,behavior:reducedMotion.matches?'instant':'smooth'});
document.querySelector('#scores-prev').addEventListener('click',()=>scrollScores(-1));
document.querySelector('#scores-next').addEventListener('click',()=>scrollScores(1));
function updateScoreArrows(){document.querySelector('#scores-prev').disabled=scoreOptions.scrollLeft<=1;document.querySelector('#scores-next').disabled=scoreOptions.scrollLeft+scoreOptions.clientWidth>=scoreOptions.scrollWidth-1}
scoreOptions.addEventListener('scroll',updateScoreArrows,{passive:true});
new ResizeObserver(updateScoreArrows).observe(scoreOptions);
let readerZoom=100,opener;
const setZoom=delta=>{const maxZoom=window.matchMedia('(max-width:700px)').matches?300:180;readerZoom=Math.max(70,Math.min(maxZoom,readerZoom+delta));pages.style.setProperty('--score-width',`${readerZoom}%`);pages.style.setProperty('--zoom-factor',readerZoom/100);document.querySelector('#zoom-out').disabled=readerZoom===70;document.querySelector('#zoom-in').disabled=readerZoom===maxZoom};

function showScore(index){
 const score=scores[index];if(!score)return;
 scoreOptions.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.score)===index)));
 document.querySelector('#current-score').textContent=score.title;pages.replaceChildren();
 score.pages.forEach((src,i)=>{const figure=document.createElement('figure');figure.className='reader-page';const img=document.createElement('img');img.src=src;img.alt=`${score.title}, pagina ${i+1} di ${score.pages.length}`;img.loading=i===0?'eager':'lazy';img.width=1273;img.height=1800;const caption=document.createElement('figcaption');caption.textContent=`${i+1} / ${score.pages.length}`;const sheet=document.createElement('div');sheet.className='score-sheet';sheet.append(img);figure.append(sheet,caption);pages.append(figure)});
 const singleDownload=document.querySelector('#reader-download');singleDownload.href=score.pdf;singleDownload.textContent=score.title==='Partitura completa'?'Scarica partitura completa':score.title==='Tutte le parti'?'Scarica tutte le parti':'Scarica spartito '+score.title.charAt(0).toLowerCase()+score.title.slice(1);
 readerZoom=100;setZoom(0);pages.scrollTop=0;pages.scrollLeft=0;
}

document.querySelector('#zoom-in').addEventListener('click',()=>setZoom(15));
document.querySelector('#zoom-out').addEventListener('click',()=>setZoom(-15));
const songs={
 lisa:{title:'LISA',dedication:'',author:'Musica di Mauro Ottolini',note:'Quintetto d’ottoni · Flugelhorn, tromba in Si♭, corno in Fa, trombone e tuba.'},
 matti:{title:'Matti <em>P.</em>',dedication:'Dedicato all’attore finlandese Matti Pellonpää',author:'Musica di Mauro Ottolini',note:''},
 buster:{title:'Buster<br><em>Keaton Blues</em>',dedication:'Dedicato al Gomalan Brass Quintet',author:'Musica di Mauro Ottolini',note:'Quintetto d’ottoni · Tromba 1, tromba 2, corno in Fa, trombone e tuba.'},
 noche:{title:'Noche<br><em>de Rumba</em>',dedication:'Per quintetto d’ottoni',author:'Musica di Mauro Ottolini',note:'Quintetto d’ottoni · Tromba 1, tromba 2, corno in Fa, trombone e tuba.'}
};
const video=document.querySelector('#video-frame');
function resetVideo(){video.replaceChildren();const button=document.createElement('button');button.type='button';button.textContent='Riproduci il video';button.addEventListener('click',()=>{tracks.forEach(t=>t.pause());const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/bQ_vUzxADrA?autoplay=1';iframe.title='Buster Keaton Blues — ascolto YouTube';iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';video.replaceChildren(iframe)});video.append(button)}
function chooseSong(id){
 tracks.forEach(t=>t.pause());resetVideo();const song=songs[id];
 const coverCopy=document.querySelector('.intro>div');coverCopy.classList.remove('song-enter');void coverCopy.offsetWidth;coverCopy.classList.add('song-enter');
 document.querySelector('h1').innerHTML=song.title;document.querySelector('h1').classList.toggle('long-title',id!=='matti'&&id!=='lisa');
 const type=document.querySelector('.composition-type');type.innerHTML=id==='matti'?'<span class="composition-label">Concerto</span> <span class="composition-detail">per strumento solista e pianoforte</span>':'Per quintetto di ottoni';document.querySelector('.dedication').textContent=song.dedication;document.querySelector('.dedication').hidden=!song.dedication;document.querySelector('.author').innerHTML=id==='buster'?song.author:'<span class="author-label">Musica di</span> <span class="author-name">Mauro Ottolini</span>';
 document.querySelector('#ascolta').hidden=id!=='matti';document.querySelector('#track-credit').hidden=id!=='matti';document.querySelector('#video-listening').hidden=id!=='buster';
 const note=document.querySelector('#song-note');note.textContent=song.note;note.hidden=!song.note;
 document.querySelectorAll('[data-song]').forEach(b=>{const active=b.dataset.song===id;b.setAttribute('aria-pressed',String(active));b.querySelector('.song-action').innerHTML=active?'Selezionato <span aria-hidden="true">&#10003;</span>':'Apri brano <span aria-hidden="true">&#8594;</span>'});
 scoreOptions.replaceChildren();scores.forEach((score,i)=>{if(score.song!==id)return;const button=document.createElement('button');button.type='button';button.dataset.score=i;button.textContent=score.title;button.setAttribute('aria-pressed','false');button.addEventListener('click',()=>{showScore(i);const left=button.offsetLeft-(scoreOptions.clientWidth-button.offsetWidth)/2;scoreOptions.scrollTo({left,behavior:reducedMotion.matches?'instant':'smooth'})});scoreOptions.append(button)});
 scoreOptions.scrollLeft=0;updateScoreArrows();showScore(scores.findIndex(score=>score.song===id));const download=document.querySelector('.all-download');download.hidden=false;download.href=id==='matti'?'files/Matti-P-spartiti.zip':id==='buster'?'files/Buster-Keaton-Blues-completo.pdf':id==='noche'?'files/Noche-de-Rumba-completo.pdf':'files/LISA-completo.pdf';download.textContent=id==='matti'?'Scarica tutti gli spartiti di Matti P.':id==='buster'?'Scarica tutte le parti di Buster Keaton Blues':id==='noche'?'Scarica tutte le parti di Noche de Rumba':'Scarica tutte le parti di LISA';
}
document.querySelectorAll('[data-song]').forEach(b=>b.addEventListener('click',()=>chooseSong(b.dataset.song)));
chooseSong('matti');

const welcomeDialog=document.querySelector('#welcome-dialog');
function openWelcome(){welcomeDialog.showModal();document.body.classList.add('welcome-open');welcomeDialog.focus({preventScroll:true})}
function closeWelcome(){welcomeDialog.close()}
document.querySelector('#welcome-enter').addEventListener('click',closeWelcome);
welcomeDialog.addEventListener('close',()=>document.body.classList.remove('welcome-open'));
openWelcome();

const privacyDialog=document.querySelector('#privacy-dialog');
document.querySelector('#privacy-open').addEventListener('click',()=>{privacyDialog.showModal();document.body.classList.add('privacy-open');document.querySelector('#privacy-title').focus({preventScroll:true})});
document.querySelector('#privacy-close').addEventListener('click',()=>privacyDialog.close());
privacyDialog.addEventListener('close',()=>document.body.classList.remove('privacy-open'));
