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
  track.addEventListener('play',()=>{button.innerHTML=pauseIcon;button.setAttribute('aria-label',`Pausa ${title}`)});
  track.addEventListener('pause',()=>{button.innerHTML=playIcon;button.setAttribute('aria-label',`Riproduci ${title}`)});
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
const select=document.querySelector('#score-select'),pages=document.querySelector('#score-pages');
let readerZoom=100,opener;
const setZoom=delta=>{readerZoom=Math.max(70,Math.min(180,readerZoom+delta));pages.style.setProperty('--score-width',`${readerZoom}%`);pages.style.setProperty('--zoom-factor',readerZoom/100);document.querySelector('#zoom-out').disabled=readerZoom===70;document.querySelector('#zoom-in').disabled=readerZoom===180};
scores.forEach((score,i)=>{const option=document.createElement('option');option.value=i;option.textContent=score.title;select.append(option)});
function showScore(index){
 const score=scores[index];if(!score)return;
 select.value=index;pages.replaceChildren();
 score.pages.forEach((src,i)=>{const figure=document.createElement('figure');figure.className='reader-page';const img=document.createElement('img');img.src=src;img.alt=`${score.title}, pagina ${i+1} di ${score.pages.length}`;img.loading=i===0?'eager':'lazy';img.width=1273;img.height=1800;const caption=document.createElement('figcaption');caption.textContent=`${i+1} / ${score.pages.length}`;const sheet=document.createElement('div');sheet.className='score-sheet';sheet.append(img);figure.append(sheet,caption);pages.append(figure)});
 document.querySelector('#reader-download').href=score.pdf;
 readerZoom=100;setZoom(0);pages.scrollTop=0;pages.scrollLeft=0;
}
select.addEventListener('change',()=>showScore(Number(select.value)));
document.querySelector('#zoom-in').addEventListener('click',()=>setZoom(15));
document.querySelector('#zoom-out').addEventListener('click',()=>setZoom(-15));
showScore(0);
