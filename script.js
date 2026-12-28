const PACKS=[
 {id:1,name:"Modpack gacor",cat:"0.3.7-R1",desc:"Tema abu abu compe ringan enak buat sotot.",size:"397 MB",preview:"https://www.tiktok.com/@ziipelitz/video/7701012269659917575?is_from_webapp=1&sender_device=pc&web_id=7682797531767883280",ver:"0.3.7",dl:12480,art:"url('https://www.upload.ee/image/19926656/sa-mp-013.png') center/cover no-repeat",links:[["Mediafire","Unduh langsung, tanpa login","https://www.mediafire.com/file/w2iuli1o7dl4sog/gta+compe+zizii+auto+gacor.rar/file"]]},
 {id:2,name:"Modpack Zizii x Sallgntng",cat:"0.3.7-R1",desc:"Modpack buatan Zizii x Sall gacor ringan buat sotot.",size:"410 MB",preview:"https://www.tiktok.com/@ziipelitz/video/7717688247052225799?is_from_webapp=1&sender_device=pc&web_id=7682797531767883280",ver:"0.3.7",dl:12480,art:"url('https://www.upload.ee/image/20053648/sa-mp-004.png') center/cover no-repeat",links:[["Mediafire","Unduh langsung, tanpa login","https://www.mediafire.com/file/8hlwrj8ojbib8fq/GTA_SPESIAL_ZIZI_X_SALLGNTNG.rar/file"]]},
 {id:3,name:"COMING SOON",cat:"NO CLIENT",desc:"COMING SOON",size:"0 MB",soon:true,art:"url('coming-soon.png') center/cover no-repeat",links:[["Mediafire","Segera hadir","#"]]},
];
const $=s=>document.querySelector(s);
const ic={dl:'<svg class="i" viewBox="0 0 24 24"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/></svg>',
 hd:'<svg class="i" viewBox="0 0 24 24"><path d="M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7"/></svg>',
 st:'<svg class="i" viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg>',
 go:'<svg class="i go" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
 inf:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
 play:'<svg class="i" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'};
const fmt=n=>n>=1000?(n/1000).toFixed(1).replace('.0','')+"rb":n;
let lastFocus=null;

function render(){
  const q=$('#q').value.trim().toLowerCase();
  const list=PACKS.filter(p=>(p.name+p.desc).toLowerCase().includes(q)).sort((a,b)=>b.id-a.id);
  $('#grid').innerHTML=list.length?list.map(p=>`
    <article class="card glass"${p.soon?' data-soon="1"':''}>
    <div class="thumb" style="--art:${p.art}"><span class="gl">SA</span><span class="tag glass">${p.cat}</span></div>
    <h3>${p.name}</h3><p>${p.desc}</p>
    <div class="meta"><span>${ic.hd}${p.size}</span></div>
  <div class="foot"><button class="btn primary glass sm" data-d="${p.id}">${ic.dl}Download</button>${p.preview?`<a class="btn glass sm" href="${p.preview}" target="_blank" rel="noopener">${ic.play}Preview</a>`:''}<button class="btn glass sm icon" data-i="${p.id}" aria-label="Info ${p.name}">${ic.inf}</button></div>
  </article>`).join(''):`<div class="empty glass">Tidak ada modpack yang cocok. Coba kata kunci atau kategori lain.</div>`;
}
function openSheet(id){
  const p=PACKS.find(x=>x.id==id);lastFocus=document.activeElement;
  $('#sTitle').textContent=p.name;$('#sDesc').textContent=p.desc;
  $('#sInfo').innerHTML=`<div class="glass"><b>${p.size}</b><span>Ukuran</span></div><div class="glass"><b>${p.cat}</b><span>Kategori</span></div>`;
  $('#sOpts').innerHTML=p.links.map(l=>`<a class="opt glass" href="${l[2]}" target="_blank" rel="noopener"><span class="ic">${ic.dl}</span><span>${l[0]}<small>${l[1]}</small></span>${ic.go}</a>`).join('');
  $('#scrim').classList.add('on');$('#scrim').setAttribute('aria-hidden','false');
  setTimeout(()=>$('#close').focus(),50);
}
function closeSheet(){$('#scrim').classList.remove('on');$('#scrim').setAttribute('aria-hidden','true');lastFocus&&lastFocus.focus()}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}

$('#q').addEventListener('input',render);
$('#grid').addEventListener('click',e=>{
  const card=e.target.closest('.card');
  if(!card)return;
  const b=e.target.closest('button,a.btn');
  if(!b){openZoom(card);return}
  if(card.dataset.soon){e.preventDefault();toast('Modpack ini masih Coming Soon');return}
  if(b.tagName==='A')return;
  openSheet(b.dataset.d||b.dataset.i);
});
$('#close').onclick=closeSheet;
$('#scrim').addEventListener('click',e=>{if(e.target.id==='scrim')closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
$('#sCount').textContent=PACKS.filter(p=>!p.soon).length;
render();

const TRACKS=[
  {url:"https://files.catbox.moe/6p8q2q.mp3",title:"happy",artist:"Skinnyfabs"},
  {url:"https://files.catbox.moe/2dmyul.mp3",title:"I Love You 3000",artist:"Stephanie Poetri"},
  {url:"https://files.catbox.moe/hqjv38.mp3",title:"exile",artist:"Taylor Swift, Bon Iver"}
];
const bgm=$('#bgm'),seek=$('#pSeek'),btnPlay=$('#pPlay');
const I_PLAY='<svg viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
const I_PAUSE='<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
let ti=0,shuffle=false,repeat=true,started=false;
bgm.volume=.5; // 0 sampai 1
const mmss=s=>{s=Math.floor(s||0);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function paint(){
  const p=bgm.duration?bgm.currentTime/bgm.duration*100:0;
  seek.value=p;seek.style.setProperty('--p',p+'%');
  $('#pCur').textContent=mmss(bgm.currentTime);
  $('#pDur').textContent=mmss(bgm.duration);
}
function load(i){ti=i;bgm.src=TRACKS[ti].url;$('#pTitle').textContent=TRACKS[ti].title;$('#pArtist').textContent=TRACKS[ti].artist;paint()}
let ctxA;
function ting(){
  try{
    ctxA=ctxA||new (window.AudioContext||window.webkitAudioContext)();
    if(ctxA.state==='suspended')ctxA.resume();
    const t=ctxA.currentTime;
    [[1318.5,0],[1760,.13]].forEach(([f,d])=>{
      [[f,.35],[f*2,.08]].forEach(([fr,v])=>{
        const o=ctxA.createOscillator(),g=ctxA.createGain();
        o.type='sine';o.frequency.value=fr;
        g.gain.setValueAtTime(0,t+d);
        g.gain.linearRampToValueAtTime(v,t+d+.01);
        g.gain.exponentialRampToValueAtTime(.001,t+d+.7);
        o.connect(g);g.connect(ctxA.destination);
        o.start(t+d);o.stop(t+d+.75);
      });
    });
  }catch(e){}
}
function swap(fn){ting();bgm.pause();clearTimeout(swap.t);swap.t=setTimeout(fn,650)}
function next(dir){
  if(TRACKS.length===1){swap(()=>{bgm.currentTime=0;bgm.play()});return}
  let i;
  if(shuffle){do{i=Math.floor(Math.random()*TRACKS.length)}while(i===ti)}
  else i=(ti+dir+TRACKS.length)%TRACKS.length;
  swap(()=>{load(i);bgm.play()});
}
function setIcon(){btnPlay.innerHTML=bgm.paused?I_PLAY:I_PAUSE;btnPlay.setAttribute('aria-label',bgm.paused?'Putar':'Jeda')}
['play','pause'].forEach(e=>bgm.addEventListener(e,setIcon));
['timeupdate','loadedmetadata','durationchange'].forEach(e=>bgm.addEventListener(e,paint));
bgm.addEventListener('ended',()=>{
  if(TRACKS.length===1){if(repeat)next(1)}
  else if(repeat||shuffle||ti<TRACKS.length-1)next(1);
});
seek.addEventListener('input',()=>{
  if(!bgm.duration)return;
  bgm.currentTime=seek.value/100*bgm.duration;
  seek.style.setProperty('--p',seek.value+'%');
});
btnPlay.onclick=()=>{bgm.paused?bgm.play():bgm.pause()};
$('#pNext').onclick=()=>next(1);
$('#pPrev').onclick=()=>{if(bgm.currentTime>3||TRACKS.length===1)bgm.currentTime=0;else next(-1)};
$('#pShuffle').onclick=e=>{shuffle=!shuffle;e.currentTarget.setAttribute('aria-pressed',shuffle)};
$('#pRepeat').onclick=e=>{repeat=!repeat;e.currentTarget.setAttribute('aria-pressed',repeat)};

// lagu mulai saat pengunjung pertama kali klik/sentuh (aturan browser)
function unlock(){if(started)return;started=true;bgm.play().catch(()=>{started=false})}
['click','touchstart','keydown'].forEach(ev=>{
  document.addEventListener(ev,unlock);
  $('#player').addEventListener(ev,e=>{started=true;e.stopPropagation()});
});
load(0);setIcon();
bgm.play().then(()=>{started=true}).catch(()=>{});

const player=$('#player'),fab=$('#pFab');
function minimize(){player.classList.add('mini');fab.classList.add('show')}
function expand(){player.classList.remove('mini');fab.classList.remove('show')}
$('#pMin').onclick=minimize;
fab.onclick=e=>{e.stopPropagation();expand()};

function bubbles(x,y){
  const n=6+Math.floor(Math.random()*4); // jumlah gelembung per klik
  for(let i=0;i<n;i++){
    const b=document.createElement('div');
    b.className='bubble';
    const s=8+Math.random()*26; // ukuran (px)
    b.style.cssText=`--s:${s}px;--x:${x+(Math.random()-.5)*50}px;--y:${y+(Math.random()-.5)*20}px;--dx:${(Math.random()-.5)*80}px;--rise:${140+Math.random()*180}px;--d:${1.6+Math.random()*1.4}s;--w:${.6+Math.random()*.7}s;animation-delay:${Math.random()*.25}s`;
    b.innerHTML='<i></i>';
    document.body.appendChild(b);
    b.addEventListener('animationend',e=>{if(e.target===b)b.remove()});
  }
}
document.addEventListener('click',e=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const t=e.target.closest('button,a');
  if(!t)return;
  let x=e.clientX,y=e.clientY;
  if(!x&&!y){const r=t.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2} // klik lewat keyboard
  bubbles(x,y);
},true);

if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const grid=$('#grid');
  grid.addEventListener('pointermove',e=>{
    const c=e.target.closest('.card');if(!c)return;
    const r=c.getBoundingClientRect();
    const x=e.clientX-r.left,y=e.clientY-r.top;
    c.style.setProperty('--mx',x+'px');
    c.style.setProperty('--my',y+'px');
    c.style.setProperty('--rx',((y/r.height-.5)*-8)+'deg'); // angka 8 = kemiringan maksimal
    c.style.setProperty('--ry',((x/r.width-.5)*8)+'deg');
  });
  grid.addEventListener('pointerout',e=>{
    const c=e.target.closest('.card');
    if(!c||c.contains(e.relatedTarget))return;
    c.style.removeProperty('--rx');c.style.removeProperty('--ry');
  });
}

let zoomEl=null;
function zoomFlip(from,to){
  return `translate(${from.left+from.width/2-(to.left+to.width/2)}px,${from.top+from.height/2-(to.top+to.height/2)}px) scale(${from.width/to.width},${from.height/to.height})`;
}
function openZoom(card){
  if(zoomEl)return;
  const p=PACKS.find(x=>x.name===card.querySelector('h3').textContent);
  if(!p)return;
  lastFocus=document.activeElement;
  const z=document.createElement('div');
  z.className='zoom';
  z.innerHTML=`<div class="zback"></div>
  <div class="zcard glass"${p.soon?' data-soon="1"':''} role="dialog" aria-modal="true">
    <div class="thumb" style="--art:${p.art}"><span class="gl">SA</span><span class="tag glass">${p.cat}</span></div>
    <h3>${p.name}</h3><p>${p.desc}</p>
    <div class="meta"><span>${ic.hd}${p.size}</span></div>
    <div class="foot"><button class="btn primary glass" data-zd>${ic.dl}Download</button>${p.preview?`<a class="btn glass" href="${p.preview}" target="_blank" rel="noopener">${ic.play}Preview</a>`:''}</div>
    <button class="zclose btn glass sm icon" aria-label="Tutup"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  </div>`;
  document.body.appendChild(z);
  document.body.style.overflow='hidden';
  const zc=z.querySelector('.zcard');
  zc.style.transition='none';
  zc.style.transform=zoomFlip(card.getBoundingClientRect(),zc.getBoundingClientRect());
  card.style.visibility='hidden';
  zc.getBoundingClientRect();
  zc.style.transition='';
  zc.style.transform='';
  z.classList.add('on');
  z.card=card;zoomEl=z;
  z.addEventListener('click',e=>{
    if(e.target.closest('.zclose')||e.target===z||e.target.classList.contains('zback')){closeZoom();return}
    const b=e.target.closest('[data-zd],a.btn');
    if(!b)return;
    if(p.soon){e.preventDefault();toast('Modpack ini masih Coming Soon');return}
    if(b.hasAttribute('data-zd')){closeZoom();openSheet(p.id)}
  });
}
function closeZoom(){
  if(!zoomEl)return;
  const z=zoomEl,card=z.card,zc=z.querySelector('.zcard');
  zoomEl=null;
  z.classList.remove('on');
  zc.style.transform=zoomFlip(card.getBoundingClientRect(),zc.getBoundingClientRect());
  let done=false;
  const fin=()=>{
    if(done)return;done=true;
    card.style.visibility='';z.remove();document.body.style.overflow='';
    if(!$('#scrim').classList.contains('on')&&lastFocus&&lastFocus.focus)lastFocus.focus();
  };
  zc.addEventListener('transitionend',e=>{if(e.target===zc&&e.propertyName==='transform')fin()});
  setTimeout(fin,650);
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeZoom()});

/* ===== suara hover gelembung bawah air ===== */
const SOUND_VOL=.5; // 0 sampai 1
let ctxS,lastSnd=0;
function getCtxS(){
  if(!ctxS)ctxS=new (window.AudioContext||window.webkitAudioContext)();
  if(ctxS.state==='suspended')ctxS.resume();
  return ctxS;
}
function bubblePop(){
  try{
    const c=getCtxS();
    if(c.state!=='running')return; // browser belum mengizinkan suara
    const now=performance.now();
    if(now-lastSnd<90)return;lastSnd=now;
    const t=c.currentTime;
    // efek "di bawah air": suara diredam sedikit
    const out=c.createGain();out.gain.value=SOUND_VOL;
    const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;lp.Q.value=.7;
    out.connect(lp);lp.connect(c.destination);
    // satu gelembung: nada naik cepat + sedikit bergetar
    const blub=(start,f0,len,vol)=>{
      const o=c.createOscillator(),g=c.createGain();
      o.type='sine';
      o.frequency.setValueAtTime(f0,start);
      o.frequency.exponentialRampToValueAtTime(f0*2.2,start+len*.7);
      o.frequency.exponentialRampToValueAtTime(f0*1.9,start+len);
      const l=c.createOscillator(),lg=c.createGain();
      l.frequency.value=26+Math.random()*10;lg.gain.value=f0*.06;
      l.connect(lg);lg.connect(o.frequency);
      g.gain.setValueAtTime(0,start);
      g.gain.linearRampToValueAtTime(vol,start+.012);
      g.gain.exponentialRampToValueAtTime(.001,start+len);
      o.connect(g);g.connect(out);
      o.start(start);l.start(start);
      o.stop(start+len+.02);l.stop(start+len+.02);
    };
    const f=230+Math.random()*140; // nada acak tipis
    blub(t,f,.16,.55);
    if(Math.random()<.6)blub(t+.09+Math.random()*.05,f*1.35,.12,.32);
    if(Math.random()<.3)blub(t+.2,f*.9,.1,.22);
  }catch(e){}
}
// izinkan suara setelah pengunjung menyentuh halaman (aturan browser)
['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,()=>{try{getCtxS()}catch(e){}},true));
// bunyi saat kursor masuk ke tombol atau kartu
document.addEventListener('pointerover',e=>{
  if(e.pointerType&&e.pointerType!=='mouse')return;
  const el=e.target.closest('button,a.btn,.card,.opt,.search');
  if(!el||el.contains(e.relatedTarget))return;
  bubblePop();
});

/* ===== volume ===== */
const vol=$('#pVol'),mute=$('#pMute');
const I_VOL='<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
const I_MUTE='<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>';
function paintVol(){
  const v=bgm.muted?0:Math.round(bgm.volume*100);
  vol.value=v;vol.style.setProperty('--p',v+'%');
  mute.innerHTML=v===0?I_MUTE:I_VOL;
  mute.setAttribute('aria-label',v===0?'Nyalakan suara':'Bisukan');
}
vol.addEventListener('input',()=>{bgm.muted=false;bgm.volume=vol.value/100;paintVol()});
mute.onclick=()=>{
  if(bgm.muted||bgm.volume===0){bgm.muted=false;if(bgm.volume===0)bgm.volume=.5}
  else bgm.muted=true;
  paintVol();
};
paintVol();