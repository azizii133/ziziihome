/* ====== EDIT DATA DI SINI: ganti link download dengan link kamu ====== */
const PACKS=[
 {id:1,name:"Modpack gacor",cat:"0.3.7-R1",desc:"Tema abu abu compe ringan enak buat sotot.",size:"397 MB",preview:"https://www.tiktok.com/@ziipelitz/video/7701012269659917575?is_from_webapp=1&sender_device=pc&web_id=7682797531767883280",ver:"0.3.7",dl:12480,art:"url('https://www.upload.ee/image/19926656/sa-mp-013.png') center/cover no-repeat",links:[["Mediafire","Unduh langsung, tanpa login","https://www.mediafire.com/file/w2iuli1o7dl4sog/gta+compe+zizii+auto+gacor.rar/file"]]},
 {id:2,name:"Modpack Zizii x Sallgntng",cat:"0.3.7-R1",desc:"Modpack buatan Zizii x Sall gacor ringan buat sotot.",size:"410 MB",preview:"https://www.tiktok.com/@ziipelitz/video/7717688247052225799?is_from_webapp=1&sender_device=pc&web_id=7682797531767883280",ver:"0.3.7",dl:12480,art:"url('https://www.upload.ee/image/20053648/sa-mp-004.png') center/cover no-repeat",links:[["Mediafire","Unduh langsung, tanpa login","https://www.mediafire.com/file/8hlwrj8ojbib8fq/GTA_SPESIAL_ZIZI_X_SALLGNTNG.rar/file"]]},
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
  const list=PACKS.filter(p=>(p.name+p.desc).toLowerCase().includes(q));
  $('#grid').innerHTML=list.length?list.map(p=>`
  <article class="card glass">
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
$('#grid').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;openSheet(b.dataset.d||b.dataset.i)});
$('#close').onclick=closeSheet;
$('#scrim').addEventListener('click',e=>{if(e.target.id==='scrim')closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
$('#sCount').textContent=PACKS.length;
render();