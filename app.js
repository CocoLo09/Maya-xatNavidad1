const $=(s,c=document)=>c.querySelector(s);const $$=(s,c=document)=>[...c.querySelectorAll(s)];
const tracks=[
{title:'La Grange',artist:'ZZ Top',src:'assets/audio/la-grange.mp3',art:'assets/covers/la-grange.webp'},
{title:'Paranoid',artist:'Black Sabbath',src:'assets/audio/paranoid.mp3',art:'assets/covers/paranoid.webp'},
{title:'Like a Stone',artist:'Audioslave',src:'assets/audio/like-a-stone.mp3',art:'assets/covers/like-a-stone.webp'},
{title:'Amazonia',artist:'Gojira',src:'assets/audio/amazonia.mp3',art:'assets/covers/amazonia.webp'}];
const cards=Array.from({length:5},(_,i)=>`assets/cards/tarjeta-${String(i+1).padStart(2,'0')}.webp`);
let currentTrack=0,currentCard=0,effectsOn=true,lastTrail=0,cardAuto=true,cardTimer=null;
const audio=$('#audio'),vinyl=$('#vinyl'),needle=$('#needleArm'),eq=$('#eq'),seek=$('#seek');
function fmt(s){if(!Number.isFinite(s))return'0:00';return`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`}
function buildEqualizer(){eq.innerHTML='';for(let i=0;i<24;i++){const b=document.createElement('span');b.className='eq-bar';b.style.setProperty('--min',`${10+Math.random()*18}%`);b.style.setProperty('--max',`${42+Math.random()*54}%`);b.style.setProperty('--dur',`${.42+Math.random()*.7}s`);b.style.setProperty('--delay',`${-Math.random()*.8}s`);eq.appendChild(b)}}
function setTrack(i,play=false){currentTrack=(i+tracks.length)%tracks.length;const t=tracks[currentTrack];audio.src=t.src;$('#trackTitle').textContent=t.title;$('#trackArtist').textContent=t.artist;$('#albumArt').src=t.art;$('#landingTrack').textContent=`${t.title} · ${t.artist}`;$('#topTrack').textContent=`${t.title} · ${t.artist}`;seek.value=0;seek.style.setProperty('--seek-progress','0%');$('#currentTime').textContent='0:00';$('#durationTime').textContent='0:00';if(play)audio.play().catch(()=>{})}
function setPlaying(on){$('#playIcon').textContent=on?'❚❚':'▶';vinyl.classList.toggle('playing',on);needle.classList.toggle('playing',on);eq.classList.toggle('playing',on)}
function togglePlay(){audio.paused?audio.play().catch(()=>{}):audio.pause()}
audio.addEventListener('play',()=>setPlaying(true));audio.addEventListener('pause',()=>setPlaying(false));audio.addEventListener('ended',()=>setTrack(currentTrack+1,true));audio.addEventListener('loadedmetadata',()=>$('#durationTime').textContent=fmt(audio.duration));audio.addEventListener('timeupdate',()=>{const p=audio.duration?(audio.currentTime/audio.duration)*100:0;seek.value=p;seek.style.setProperty('--seek-progress',`${p}%`);$('#currentTime').textContent=fmt(audio.currentTime)});seek.addEventListener('input',e=>{const p=Number(e.target.value);e.target.style.setProperty('--seek-progress',`${p}%`);if(audio.duration)audio.currentTime=audio.duration*p/100});
$('#volume').addEventListener('input',e=>{audio.volume=e.target.value/100;$('#volumeOut').textContent=`${e.target.value}%`});
function createSnow(){document.querySelectorAll('[data-snow]').forEach(layer=>{const n=Number(layer.dataset.snow||50);layer.innerHTML='';const f=document.createDocumentFragment();for(let i=0;i<n;i++){const s=document.createElement('span');s.className='snowflake';s.textContent=i%7===0?'✦':'❄';const d=-45+Math.random()*90;s.style.setProperty('--x',`${Math.random()*100}%`);s.style.setProperty('--size',`${7+Math.random()*17}px`);s.style.setProperty('--alpha',(0.28+Math.random()*.68).toFixed(2));s.style.setProperty('--dur',`${8+Math.random()*14}s`);s.style.setProperty('--delay',`${-Math.random()*18}s`);s.style.setProperty('--drift',`${d}px`);s.style.setProperty('--drift2',`${(-d*.45).toFixed(2)}px`);f.appendChild(s)}layer.appendChild(f)})}
function createNotes(){const g=['♫','♪','♩','✦','♡'];document.querySelectorAll('[data-notes]').forEach(layer=>{const n=Number(layer.dataset.notes||12);layer.innerHTML='';const f=document.createDocumentFragment();for(let i=0;i<n;i++){const s=document.createElement('span');s.className='float-note';s.textContent=g[i%g.length];s.style.setProperty('--x',`${3+Math.random()*94}%`);s.style.setProperty('--y',`${8+Math.random()*84}%`);s.style.setProperty('--size',`${14+Math.random()*20}px`);s.style.setProperty('--alpha',(0.2+Math.random()*.45).toFixed(2));s.style.setProperty('--dur',`${7+Math.random()*10}s`);s.style.setProperty('--delay',`${-Math.random()*12}s`);f.appendChild(s)}layer.appendChild(f)})}
function toggleEffects(){effectsOn=!effectsOn;document.body.classList.toggle('effects-paused',!effectsOn);$$('[data-effects-label]').forEach(e=>e.textContent=effectsOn?'Pausar efectos':'Activar efectos');if(!effectsOn)$$('.cursor-trail').forEach(e=>e.remove())}
function cursorTrail(x,y){if(!effectsOn||performance.now()-lastTrail<28)return;lastTrail=performance.now();const t=document.createElement('span');t.className='cursor-trail';t.textContent=['✦','❄','♡','♪'][Math.floor(Math.random()*4)];t.style.left=`${x}px`;t.style.top=`${y}px`;t.style.setProperty('--dx',`${-9+Math.random()*18}px`);document.body.appendChild(t);t.addEventListener('animationend',()=>t.remove(),{once:true})}
document.addEventListener('mousemove',e=>{$('#cursorStar').style.left=`${e.clientX}px`;$('#cursorStar').style.top=`${e.clientY}px`;cursorTrail(e.clientX,e.clientY)},{passive:true});
function showPlayer(){$('#landing').classList.add('hidden');$('#playerScreen').classList.remove('hidden');window.scrollTo({top:0,behavior:'auto'});audio.play().catch(()=>{})}function showLanding(){closeCards();$('#playerScreen').classList.add('hidden');$('#landing').classList.remove('hidden');window.scrollTo({top:0,behavior:'auto'})}
function renderDots(){const d=$('#cardDots');d.innerHTML='';cards.forEach((_,i)=>{const b=document.createElement('button');b.className=i===currentCard?'active':'';b.setAttribute('aria-label',`Tarjeta ${i+1}`);b.addEventListener('click',()=>{currentCard=i;renderCard();restartCardAuto()});d.appendChild(b)})}
function renderCard(){const img=$('#cardImg');img.style.opacity='.35';img.style.transform='scale(.985)';const next=cards[currentCard],pre=new Image();pre.onload=()=>{img.src=next;img.alt=`Tarjeta navideña ${currentCard+1}`;requestAnimationFrame(()=>{img.style.opacity='1';img.style.transform='scale(1)'})};pre.src=next;$('#cardNumber').textContent=String(currentCard+1).padStart(2,'0');renderDots()}
function nextCard(dir=1){currentCard=(currentCard+dir+cards.length)%cards.length;renderCard()}
function startCardAuto(){clearInterval(cardTimer);if(cardAuto&&$('#cardsDrawer').classList.contains('open'))cardTimer=setInterval(()=>nextCard(1),7000)}function restartCardAuto(){startCardAuto()}
function openCards(){$('#cardsDrawer').classList.add('open');$('#cardsDrawer').setAttribute('aria-hidden','false');document.body.classList.add('cards-open');renderCard();startCardAuto()}
function closeCards(){$('#cardsDrawer').classList.remove('open');$('#cardsDrawer').setAttribute('aria-hidden','true');document.body.classList.remove('cards-open');clearInterval(cardTimer)}
async function updateVisitCounter(){
  const display=$('#visitNumber');
  if(!display)return;
  const namespace='xatspace-maya-109865673';
  const action='view';
  const counterKey='navidad-visitantes-unicos';
  const seenKey='maya_navidad_global_unique_seen_v16';
  const cacheKey='maya_navidad_global_unique_total_v16';
  const preview=['file:','about:'].includes(location.protocol)||['localhost','127.0.0.1'].includes(location.hostname);
  const alreadySeen=localStorage.getItem(seenKey)==='1';
  const base=`https://counterapi.com/api/${namespace}/${action}/${counterKey}`;
  const params=new URLSearchParams({unique:'true'});
  if(preview||alreadySeen)params.set('readOnly','true');
  const cached=Number(localStorage.getItem(cacheKey)||'0');
  if(Number.isFinite(cached)&&cached>0)display.textContent=cached.toLocaleString('es-MX');
  try{
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),6500);
    const res=await fetch(`${base}?${params.toString()}`,{method:'GET',cache:'no-store',mode:'cors',signal:controller.signal});
    clearTimeout(timer);
    if(!res.ok)throw new Error(`Counter HTTP ${res.status}`);
    const data=await res.json();
    const value=Number(data&&data.value);
    if(!Number.isFinite(value))throw new Error('Counter response invalid');
    display.textContent=value.toLocaleString('es-MX');
    localStorage.setItem(cacheKey,String(value));
    if(!preview)localStorage.setItem(seenKey,'1');
    display.dataset.counterState='online';
  }catch(err){
    if(!(Number.isFinite(cached)&&cached>0))display.textContent='0';
    display.dataset.counterState='offline';
  }
}
$('#enterBtn').addEventListener('click',showPlayer);$('#homeBtn').addEventListener('click',showLanding);$('#playBtn').addEventListener('click',togglePlay);$('#prevTrack').addEventListener('click',()=>setTrack(currentTrack-1,true));$('#nextTrack').addEventListener('click',()=>setTrack(currentTrack+1,true));$$('[data-toggle-effects]').forEach(b=>b.addEventListener('click',toggleEffects));$('#cardsBtn').addEventListener('click',openCards);$('#closeCards').addEventListener('click',closeCards);$('#cardPrev').addEventListener('click',()=>{nextCard(-1);restartCardAuto()});$('#cardNext').addEventListener('click',()=>{nextCard(1);restartCardAuto()});$('#cardAuto').addEventListener('click',e=>{cardAuto=!cardAuto;e.currentTarget.classList.toggle('on',cardAuto);e.currentTarget.setAttribute('aria-pressed',String(cardAuto));startCardAuto()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCards();if($('#cardsDrawer').classList.contains('open')){if(e.key==='ArrowRight'){nextCard(1);restartCardAuto()}if(e.key==='ArrowLeft'){nextCard(-1);restartCardAuto()}}});
audio.volume=.72;buildEqualizer();createSnow();createNotes();setTrack(0,false);renderDots();updateVisitCounter();

// Protección ligera contra inspección casual
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(e.key==='F12'||(e.ctrlKey&&e.shiftKey&&['i','j','c'].includes(k))||(e.ctrlKey&&k==='u'))e.preventDefault();});
