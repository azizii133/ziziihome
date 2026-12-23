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
  const b=e.target.closest('button,a.btn');
  if(!b||!card)return;
  if(card.dataset.soon){e.preventDefault();toast('Modpack ini masih Coming Soon');return}
  if(b.tagName==='A')return;
  openSheet(b.dataset.d||b.dataset.i);
});
$('#close').onclick=closeSheet;
$('#scrim').addEventListener('click',e=>{if(e.target.id==='scrim')closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
$('#sCount').textContent=PACKS.length;
render();

const TRACKS=[
  {url:"https://files.catbox.moe/6p8q2q.mp3",title:"happy",artist:"Skinnyfabs"}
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
function next(dir){
  if(TRACKS.length===1){bgm.currentTime=0;bgm.play();return}
  let i;
  if(shuffle){do{i=Math.floor(Math.random()*TRACKS.length)}while(i===ti)}
  else i=(ti+dir+TRACKS.length)%TRACKS.length;
  load(i);bgm.play();
}
function setIcon(){btnPlay.innerHTML=bgm.paused?I_PLAY:I_PAUSE;btnPlay.setAttribute('aria-label',bgm.paused?'Putar':'Jeda')}
['play','pause'].forEach(e=>bgm.addEventListener(e,setIcon));
['timeupdate','loadedmetadata','durationchange'].forEach(e=>bgm.addEventListener(e,paint));
bgm.addEventListener('ended',()=>{
  if(TRACKS.length===1){if(repeat){bgm.currentTime=0;bgm.play()}}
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