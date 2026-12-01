/* =========================================================
   Taman Ceria — Lembar Kerja tambahan (tema & usia)
   Motorik halus, literasi, matematika & logika, tema:
   Diriku, Rumah & Keluarga, Hewan & Tanaman, Kendaraan,
   Alam & Cuaca, Kebutuhanku. Dimuat setelah lembar.js.
   ========================================================= */
LK_CATS.splice(1,0,['motorik','✂️','Motorik Halus','#F76707','#FFF4E6']);
LK_CATS.splice(LK_CATS.findIndex(c=>c[0]==='islami'),0,
  ['diri','🧒','Diriku & Tubuh','#E8590C','#FFF4E6'],
  ['rumah','🏠','Rumah & Keluarga','#C2255C','#FFF0F6'],
  ['hewan','🐾','Hewan & Tanaman','#2F9E44','#EBFBEE'],
  ['kendaraan','🚗','Kendaraan','#1971C2','#E7F5FF'],
  ['semesta','🪐','Alam & Cuaca','#5F3DC4','#F3F0FF'],
  ['kebutuhan','👕','Kebutuhanku','#0C8599','#E3FAFC']);
const LK_AGES=[['','Semua usia'],['1-2','1–2 th'],['3-4','3–4 th'],['5+','5+ th']];

const LK_CSS2 = `
.lk-cut{border:2.5px dashed #888;border-radius:4mm;display:flex;align-items:center;justify-content:center;position:relative}
.lk-cut::before{content:'✂️';position:absolute;top:-4.2mm;left:3mm;font-size:12pt;background:#fff;padding:0 1mm}
.lk-sil{filter:brightness(0);opacity:.85}
.lk-half-l{display:inline-block;clip-path:inset(0 50% 0 0)}
.lk-half-r{display:inline-block;clip-path:inset(0 0 0 50%)}
.lk-age{position:absolute;bottom:7.6mm;right:16mm;font-weight:800;font-size:9pt;color:#fff;background:var(--c);border-radius:3mm;padding:.5mm 2.5mm}
.lk-sortbox{border:2.5px solid var(--c);border-radius:6mm;min-height:52mm;padding:3mm;text-align:center}
.lk-sortbox b{display:block;font-size:15pt;color:var(--c)}
.lk-word{font-weight:800;letter-spacing:1.5mm}
`;

// ---------- Pembantu ----------
function lkPairLines(id, left, right, gap){ // left/right: array HTML; right diacak
  const R=lkShuf(right.map((h,i)=>[h,i]),lkRng(id)).map(x=>x[0]);
  return `<div class="lk-match"><div class="lk-mcol" style="gap:${gap||16}mm">${left.map(h=>`<div class="lk-mi">${h}<i></i></div>`).join('')}</div><div class="lk-mcol" style="gap:${gap||16}mm">${R.map(h=>`<div class="lk-mi"><i></i>${h}</div>`).join('')}</div></div>`;
}
const lkLbl=(e,t,fs)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1"><span>${e}</span><small style="font-size:${fs||11}pt;font-weight:800;color:#555;margin-top:1mm">${t}</small></span>`;
function lkSortLines(id, boxes, items){ // kelompokkan: tarik garis ke kotak
  const it=lkShuf(items,lkRng(id));
  return `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:5mm 8mm;margin:0 6mm;font-size:34pt">${it.map(x=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1">${x[0]}<i style="width:5mm;height:5mm;border-radius:50%;background:var(--c);margin-top:2mm"></i></span>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(${boxes.length},1fr);gap:5mm;margin:0 5mm">${boxes.map(b=>`<div class="lk-sortbox"><span style="font-size:36pt">${b[0]}</span><b>${b[1]}</b></div>`).join('')}</div>`;
}
const lkCutRow=(items,fs)=>`<div style="display:flex;gap:5mm;justify-content:center;flex-wrap:wrap;margin:0 5mm">${items.map(h=>`<div class="lk-cut" style="width:34mm;height:34mm;font-size:${fs||40}pt">${h}</div>`).join('')}</div>`;
const lkTraceWord=(e,w,fs)=>`<div class="lk-row"><div class="lk-pic" style="font-size:40pt">${e}</div><div class="lk-big lk-word" style="font-size:${fs||40}pt;width:68mm">${w}</div><div class="lk-tr lk-word" style="font-size:${fs||40}pt;justify-content:flex-start"><span>${w}</span></div></div>`;
function lkCoding(seed, size, start, goal, path){ // path: urutan arah
  const S=26, cells=[]; let x=start[0], y=start[1]; const pts=[[x,y]];
  for(const d of path){ if(d==='→')x++; else if(d==='←')x--; else if(d==='↑')y--; else y++; pts.push([x,y]); }
  const r=lkRng(seed); const deco=['🌳','🌼','🪨','🐄'];
  for(let j=0;j<size;j++) for(let i=0;i<size;i++){ let c=''; if(i===start[0]&&j===start[1]) c='🚗'; else if(i===x&&j===y) c=goal; else if(!pts.some(p=>p[0]===i&&p[1]===j)&&r()<.22) c=deco[Math.floor(r()*deco.length)];
    cells.push(`<div style="width:${S}mm;height:${S}mm;border:1.5px solid #ccc;display:flex;align-items:center;justify-content:center;font-size:30pt">${c}</div>`); }
  return {grid:`<div style="display:grid;grid-template-columns:repeat(${size},${S}mm);margin:0 auto;border:3px solid var(--c);border-radius:3mm;overflow:hidden">${cells.join('')}</div>`, pts};
}
function lkDots(points, emoji, lbl){ // titik ke titik
  const xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
  return `<svg viewBox="-30 -30 660 680" style="display:block;margin:0 auto;height:178mm"><text x="300" y="320" font-size="70" text-anchor="middle" opacity=".08">${emoji}</text>
  ${points.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#2B2118"/><text x="${p[0]+14}" y="${p[1]-12}" font-size="30" font-weight="800" fill="var(--c)" font-family="Baloo 2,sans-serif">${i+1}</text>`).join('')}
  <circle cx="${points[0][0]}" cy="${points[0][1]}" r="16" fill="none" stroke="var(--c)" stroke-width="5"/></svg>`;
}
function lkSudoku(seed, sym){
  const r=lkRng(seed); const base=[[0,1,2,3],[2,3,0,1],[1,0,3,2],[3,2,1,0]];
  const rows=lkShuf([0,1,2,3],r), perm=lkShuf([0,1,2,3],r);
  const g=rows.map(i=>base[i].map(v=>sym[perm[v]]));
  const hide=new Set(lkShuf([...Array(16).keys()],r).slice(0,7));
  return `<div style="display:grid;grid-template-columns:repeat(4,30mm);margin:0 auto;border:4px solid var(--c);border-radius:4mm;overflow:hidden">${g.flat().map((v,i)=>`<div style="height:30mm;display:flex;align-items:center;justify-content:center;font-size:36pt;border-right:${i%4===1?'4px solid var(--c)':'1.5px solid #ccc'};border-bottom:${Math.floor(i/4)===1?'4px solid var(--c)':'1.5px solid #ccc'}">${hide.has(i)?'':v}</div>`).join('')}</div>
  <div style="text-align:center;font-size:30pt;letter-spacing:6mm">${sym.join('')}</div>`;
}
const lkFace=(lbl,fill)=>`<div style="text-align:center"><svg viewBox="0 0 200 220" style="height:62mm"><ellipse cx="100" cy="110" rx="85" ry="95" fill="${fill||'#fff'}" stroke="#222" stroke-width="5"/><path d="M30 80 C40 10 160 10 170 80" fill="none" stroke="#222" stroke-width="5"/></svg><b style="display:block;font-size:15pt">${lbl}</b></div>`;
const lkLineArt = inner => `<svg viewBox="0 0 600 640" style="display:block;margin:0 auto;height:186mm" fill="#fff" stroke="#222" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${inner}</svg>`;
const LK_ART2 = {
 roket: lkCloud(420,520,.9)+`<g><path d="M300 60 C370 130 380 260 360 380 H240 C220 260 230 130 300 60z"/><circle cx="300" cy="200" r="38"/><circle cx="300" cy="200" r="22"/><path d="M240 330 L180 430 L245 400z"/><path d="M360 330 L420 430 L355 400z"/><path d="M262 380 Q300 470 338 380z"/><path d="M280 400 Q300 450 320 400"/></g>
 <g transform="translate(110,140)"><circle r="60"/><ellipse rx="100" ry="22" transform="rotate(-18)"/></g><g transform="translate(500,250)"><circle r="40"/><circle cx="-12" cy="-8" r="8"/><circle cx="14" cy="12" r="6"/></g>
 ${[[80,330],[520,90],[180,520],[480,420],[60,560],[540,600]].map(([x,y])=>`<path transform="translate(${x},${y})" d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6z"/>`).join('')}`,
 becak: `<rect x="0" y="560" width="600" height="80"/>`+lkSun(520,90,36)+`<g transform="translate(60,250)">
 <circle cx="80" cy="260" r="60"/><circle cx="80" cy="260" r="10"/><circle cx="420" cy="260" r="60"/><circle cx="420" cy="260" r="10"/><circle cx="210" cy="270" r="50"/><circle cx="210" cy="270" r="8"/>
 <path d="M20 150 h170 v60 h-170z"/><path d="M10 150 C10 40 200 40 200 150"/><path d="M20 210 L80 260 M190 210 L210 270"/><path d="M190 180 L420 200 L420 260"/><path d="M330 100 L360 190 M300 100 h70"/><path d="M380 230 h60"/><path d="M50 150 v-80 M160 150 v-80"/></g>`,
 tanaman: `<rect x="0" y="420" width="600" height="220"/><path d="M300 420 v-260"/><path d="M300 300 C230 280 200 230 210 200 C260 200 300 240 300 300z"/><path d="M300 250 C370 230 400 180 390 150 C340 150 300 190 300 250z"/>
 <g transform="translate(300,130)">${[0,72,144,216,288].map(a=>`<ellipse cx="${(40*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(40*Math.sin(a*Math.PI/180)).toFixed(1)}" rx="34" ry="22" transform="rotate(${a} ${(40*Math.cos(a*Math.PI/180)).toFixed(1)} ${(40*Math.sin(a*Math.PI/180)).toFixed(1)})"/>`).join('')}<circle r="22"/></g>
 <path d="M300 420 C280 470 240 490 200 520 M300 420 C320 480 360 500 400 530 M300 420 C300 480 290 540 300 600 M250 470 C230 480 220 500 215 510 M350 480 C370 490 385 505 390 515" fill="none"/>`,
 anak: `<circle cx="300" cy="120" r="80"/><path d="M220 230 h160 l30 190 h-220z"/><path d="M225 240 L130 360 M375 240 L470 360"/><path d="M250 420 v170 M350 420 v170"/><path d="M230 590 h40 M330 590 h60"/>`
};

function lkMore(add){
  // ---------- MOTORIK HALUS ----------
  add({id:'motorik-1',cat:'motorik',age:'1-2',sub:'Mencoret bebas',title:'Coret Sesukamu!',icon:'🖍️',ins:'Pegang krayon besar, lalu coret bebas di dalam awan. Tidak ada yang salah!',
   build:()=>`<svg viewBox="0 0 600 640" style="display:block;margin:0 auto;height:190mm" fill="none" stroke="#bbb" stroke-width="6" stroke-dasharray="10 12"><path d="M90 380 a110 110 0 0 1 70 -200 a140 140 0 0 1 260 -20 a120 120 0 0 1 110 210 a90 90 0 0 1 -60 160 h-330 a90 90 0 0 1 -50 -150z"/><text x="300" y="610" font-size="40" stroke="none" fill="#999" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800">🌈 awan ajaib</text></svg>`});
  add({id:'motorik-2',cat:'motorik',age:'1-2',sub:'Cap jari',title:'Cap Jari Apel',icon:'👆',ins:'Celupkan jari ke cat merah, lalu tempelkan di setiap lingkaran apel.',
   build:()=>lkLineArt(`<rect x="270" y="380" width="60" height="240"/><path d="M300 60 C120 60 60 220 120 330 C170 410 430 410 480 330 C540 220 480 60 300 60z"/>`+[[200,170],[300,140],[400,180],[180,270],[290,250],[410,280],[240,340],[360,340]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="26" stroke-dasharray="6 6"/>`).join('')+`<rect x="0" y="600" width="600" height="40"/>`)});
  add({id:'motorik-3',cat:'motorik',age:'1-2',sub:'Mewarnai sederhana',title:'Bola, Balon, Bintang',icon:'🖍️',ins:'Warnai bentuk yang besar ini. Sebutkan warnanya bersama Ayah/Bunda.',
   build:()=>lkLineArt(`<circle cx="160" cy="180" r="120" stroke-width="9"/><path d="M60 150 Q160 220 260 150 M100 80 Q160 180 100 280" fill="none" stroke-width="7"/><ellipse cx="440" cy="190" rx="100" ry="125" stroke-width="9"/><path d="M440 315 l-14 22 h28z M440 337 q-30 60 10 120" stroke-width="7"/><path d="M300 380 L336 470 L430 470 L355 525 L385 615 L300 560 L215 615 L245 525 L170 470 L264 470z" stroke-width="9"/>`)});
  add({id:'motorik-4',cat:'motorik',age:'3-4',sub:'Menggunting',title:'Gunting Garis Lurus',icon:'✂️',ins:'Dengan gunting anak dan didampingi Ayah/Bunda, gunting mengikuti garis putus-putus.',
   build:()=>['🐛','🚂','🐍','🦒','🐊'].map(e=>`<div style="display:flex;align-items:center;gap:3mm;margin:0 4mm"><span style="font-size:30pt">✂️</span><div style="flex:1;border-top:4px dashed #666;height:0"></div><span style="font-size:34pt">${e}</span></div>`).join('')});
  add({id:'motorik-5',cat:'motorik',age:'5+',sub:'Menggunting',title:'Gunting Zigzag & Lengkung',icon:'✂️',ins:'Gunting pelan-pelan mengikuti garis berbelok. Putar kertasnya, bukan guntingnya.',
   build:()=>lkLines([['✂️','⛰️','M0 50 '+[...Array(10)].map((_,i)=>`L${50+i*50} ${i%2?50:5}`).join(' ')],['✂️','🌊','M0 30 '+[...Array(6)].map((_,i)=>`Q${43+i*86} ${i%2?80:-20} ${86+i*86} 30`).join(' ')],['✂️','🏰','M0 55 '+[...Array(10)].map((_,i)=>`L${20+i*50} 55 L${20+i*50} 10 L${45+i*50} 10 L${45+i*50} 55`).join(' ')],['✂️','🐌','M0 40 '+[...Array(5)].map((_,i)=>`C${40+i*100} -20 ${100+i*100} -20 ${100+i*100} 40 C${100+i*100} 70 ${60+i*100} 70 ${60+i*100} 40`).join(' ')]]).replace(/stroke="#bbb" stroke-width="7" stroke-dasharray="3 13"/g,'stroke="#666" stroke-width="5" stroke-dasharray="14 9"')});
  add({id:'motorik-6',cat:'motorik',age:'3-4',sub:'Gunting & tempel',title:'Tempel di Bayangannya',icon:'✂️',ins:'Gunting gambar di bagian bawah, lalu tempel tepat di atas bayangan yang sama.',
   build:()=>{ const it=['⭐','🍎','🐟','🚗','🎈','🐱']; return `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;margin:0 8mm">${lkShuf(it,lkRng('sil')).map(e=>`<div style="height:38mm;border:2px solid #eee;border-radius:5mm;display:flex;align-items:center;justify-content:center;font-size:56pt"><span class="lk-sil" style="opacity:.25">${e}</span></div>`).join('')}</div><div style="text-align:center;font-weight:800;color:#888">✂️ gunting di sini ✂️</div>${lkCutRow(it,48).replace(/width:34mm;height:34mm/g,'width:28mm;height:28mm')}`; }});
  add({id:'motorik-7',cat:'motorik',age:'1-2',sub:'Mencocokkan warna',title:'Warna yang Sama',icon:'🎨',ins:'Tarik garis dari bulatan warna ke benda yang warnanya sama.',
   build:()=>{ const P=[['#FA5252','🍎'],['#FAB005','🍌'],['#40C057','🥦'],['#228BE6','🐳'],['#BE4BDB','🍇']]; return lkPairLines('cw',P.map(p=>`<span class="lk-dot" style="background:${p[0]}"></span>`),P.map(p=>p[1])); }});
  add({id:'motorik-8',cat:'motorik',age:'3-4',sub:'Mencocokkan bentuk',title:'Bentuk yang Sama',icon:'🔺',ins:'Tarik garis dari bentuk ke benda yang bentuknya mirip.',
   build:()=>{ const sh=s=>`<svg viewBox="0 0 120 120" style="height:22mm" fill="none" stroke="#2B2118" stroke-width="7">${s}</svg>`;
    return lkPairLines('cb',[sh('<circle cx="60" cy="60" r="48"/>'),sh('<rect x="14" y="14" width="92" height="92"/>'),sh('<path d="M60 10 L110 106 H10z"/>'),sh('<path d="M60 6 L74 44 L114 44 L82 68 L94 108 L60 84 L26 108 L38 68 L6 44 L46 44z"/>'),sh('<path d="M60 108 C10 72 0 40 22 22 C40 8 56 18 60 32 C64 18 80 8 98 22 C120 40 110 72 60 108z"/>')],['⚽','🎁','🍕','⭐','💖']); }});
  // ---------- LITERASI ----------
  const W=[['🐔','AYAM'],['⚽','BOLA'],['🐟','IKAN'],['🍌','PISANG'],['🐱','KUCING'],['🌙','BULAN'],['🍉','SEMANGKA'],['🚗','MOBIL'],['🌸','BUNGA'],['🐘','GAJAH']];
  add({id:'kata-3',cat:'huruf',age:'5+',sub:'Menyusun huruf',title:'Susun Hurufnya',icon:'🔤',ins:'Huruf-hurufnya teracak. Tulis kata yang benar di kotak kosong.',
   build:()=>{ const r=lkRng('susun'); return W.slice(0,5).map(([e,w])=>{ const bx=Math.min(13,Math.floor(68/w.length)); let s; do{ s=lkShuf(w.split(''),r).join(''); }while(s===w&&w.length>2);
     return `<div class="lk-row" style="border:0"><span style="font-size:40pt;width:22mm;text-align:center">${e}</span><span style="display:flex;gap:1.5mm">${s.split('').map(c=>`<span class="lk-box" style="width:${bx}mm;height:${bx}mm;font-size:16pt;background:var(--l)">${c}</span>`).join('')}</span><span style="font-size:18pt;margin:0 2mm">➜</span><span style="display:flex;gap:1.5mm">${w.split('').map(()=>`<span class="lk-box" style="width:${bx}mm;height:${bx}mm"></span>`).join('')}</span></div>`; }).join(''); }});
  add({id:'kata-4',cat:'huruf',age:'3-4',sub:'Huruf awal',title:'Huruf Pertamanya Apa?',icon:'🔤',ins:'Sebut nama gambarnya, lalu lingkari huruf pertamanya.',
   build:()=>{ const r=lkRng('awal'); return W.slice(0,6).map(([e,w])=>{ const pool='ABCDEGIKMPST'.split('').filter(c=>c!==w[0]); const ops=lkShuf([w[0],...lkShuf(pool,r).slice(0,2)],r);
     return `<div class="lk-cnt" style="padding:3mm 6mm"><span style="font-size:44pt;flex:1">${e}</span><div class="lk-ops">${ops.map(o=>`<div>${o}</div>`).join('')}</div></div>`; }).join(''); }});
  add({id:'kata-5',cat:'huruf',age:'5+',sub:'Melengkapi kata',title:'Huruf yang Hilang',icon:'✏️',ins:'Tulis huruf yang hilang supaya katanya lengkap. Lalu baca!',
   build:()=>{ const r=lkRng('hilang'); return W.slice(4,10).map(([e,w])=>{ const k=1+Math.floor(r()*(w.length-1)); return `<div class="lk-row" style="border:0"><span style="font-size:40pt;width:24mm;text-align:center">${e}</span><span style="display:flex;gap:2mm">${w.split('').map((c,i)=>`<span class="lk-box" style="width:15mm;height:15mm;font-size:22pt;${i===k?'':'background:var(--l)'}">${i===k?'':c}</span>`).join('')}</span></div>`; }).join(''); }});
  add({id:'kata-6',cat:'huruf',age:'5+',sub:'Membaca',title:'Baca & Pasangkan',icon:'📖',ins:'Baca katanya, lalu tarik garis ke gambar yang benar.',
   build:()=>lkPairLines('baca',['IKAN','BOLA','BULAN','BUNGA','MOBIL'].map(w=>`<span class="lk-word" style="font-size:24pt">${w}</span>`),['🐟','⚽','🌙','🌸','🚗'])});
  add({id:'hijaiyah-7',cat:'hijaiyah',age:'3-4',sub:'Mencocokkan',title:'Pasangkan Hijaiyah',icon:'🔗',ins:'Tarik garis dari huruf hijaiyah ke namanya.',
   build:()=>{ const H=HIJAIYAH.slice(5,10); return lkPairLines('hij7',H.map(h=>`<span class="lk-ar" style="font-size:48pt">${h[0]}</span>`),H.map(h=>`<span style="font-size:22pt;font-weight:800">${h[1]}</span>`)); }});
  add({id:'hijaiyah-8',cat:'hijaiyah',age:'3-4',sub:'Pengamatan',title:'Lingkari yang Sama',icon:'⭕',ins:'Lihat huruf di kotak kiri. Lingkari huruf yang sama di barisnya.',
   build:()=>{ const r=lkRng('hsama'); return [0,2,4,6,9,12].map(i=>{ const t=HIJAIYAH[i][0]; const others=lkShuf(HIJAIYAH.filter(h=>h[0]!==t).map(h=>h[0]),r).slice(0,3); const row=lkShuf([t,t,...others],r);
     return `<div class="lk-row" style="border:0;direction:rtl"><span class="lk-box lk-ar" style="width:20mm;height:20mm;font-size:34pt;background:var(--l)">${t}</span><span style="flex:1;display:flex;justify-content:space-around" class="lk-ar">${row.map(c=>`<span style="font-size:40pt">${c}</span>`).join('')}</span></div>`; }).join(''); }});
  // ---------- MATEMATIKA & LOGIKA ----------
  add({id:'angka-4',cat:'angka',age:'5+',sub:'Menulis angka',title:'Menulis Angka 1–10',icon:'✏️',ins:'Tebalkan angkanya, lalu tulis sendiri di kotak kosong.',
   build:()=>[1,2,3,4,5,6,7,8,9,10].map(n=>`<div style="display:flex;align-items:center;gap:4mm;margin:0 8mm"><span class="lk-big" style="font-size:36pt;width:20mm">${n}</span><span class="lk-tr" style="font-size:36pt;flex:none;width:22mm"><span>${n}</span></span><span class="lk-tr" style="font-size:36pt;flex:none;width:22mm"><span>${n}</span></span>${'<span class="lk-box" style="width:18mm;height:18mm"></span>'.repeat(3)}</div>`).join('')});
  add({id:'hitung-5',cat:'hitung',age:'3-4',sub:'Perbandingan',title:'Mana Lebih Sedikit?',icon:'🔍',ins:'Lingkari kotak yang gambarnya LEBIH SEDIKIT.',
   build:()=>{ const r=lkRng('sedikit'); return `<div class="lk-g2">${['🍓','🐞','⚽','🍪','🐤','🌼'].map(e=>{ const a=1+Math.floor(r()*3), b=a+2+Math.floor(r()*3); const [x,y]=r()<.5?[a,b]:[b,a];
     return `<div style="flex-direction:column;gap:4mm;min-height:62mm"><div style="font-size:24pt;border:2px dashed #ddd;border-radius:4mm;padding:2mm 3mm;width:90%;text-align:center">${e.repeat(x)}</div><div style="font-size:24pt;border:2px dashed #ddd;border-radius:4mm;padding:2mm 3mm;width:90%;text-align:center">${e.repeat(y)}</div></div>`; }).join('')}</div>`; }});
  add({id:'hitung-6',cat:'hitung',age:'5+',sub:'Pengurangan bergambar',title:'Ayo Mengurangi',icon:'➖',ins:'Coret gambar sebanyak angka kedua, lalu hitung sisanya.',
   build:()=>{ const r=lkRng('kurang'); return ['🍎','🎈','🧁','🐟','🍬'].map(e=>{ const a=4+Math.floor(r()*4), b=1+Math.floor(r()*3);
     return `<div class="lk-cnt" style="justify-content:center;gap:5mm;font-size:28pt"><span>${e.repeat(a)}</span><b style="color:var(--c)">${a} − ${b} =</b><span class="lk-box"></span></div>`; }).join(''); }});
  add({id:'hitung-7',cat:'hitung',age:'5+',sub:'Penjumlahan',title:'Jumlah Sampai 10',icon:'➕',ins:'Hitung hasilnya. Boleh pakai jari atau gambar titik di sebelahnya.',
   build:()=>{ const r=lkRng('jml10'); return `<div class="lk-g2">${[...Array(10)].map(()=>{ const a=1+Math.floor(r()*5), b=1+Math.floor(r()*(10-a)); return `<div style="min-height:28mm;justify-content:center;gap:3mm;font-size:30pt;font-weight:800">${a} + ${b} = <span class="lk-box"></span></div>`; }).join('')}</div>`; }});
  add({id:'hitung-8',cat:'hitung',age:'5+',sub:'Hitung & tulis',title:'Hitung Benda di Sekitar',icon:'🔢',ins:'Hitung setiap kelompok, lalu tulis angkanya di kotak.',
   build:()=>{ const r=lkRng('sekitar'); return `<div class="lk-g2">${['🪑','🥄','🧸','🍽️','📚','🧦'].map(e=>{ const n=2+Math.floor(r()*7); return `<div style="flex-direction:column;gap:3mm;min-height:56mm;padding:3mm"><span style="font-size:${n>6?20:24}pt;text-align:center">${e.repeat(n)}</span><span class="lk-box"></span></div>`; }).join('')}</div>`; }});
  add({id:'logika-11',cat:'logika',age:'3-4',sub:'Puzzle',title:'Puzzle Tunas',icon:'🧩',ins:'Warnai gambarnya, gunting di garis putus-putus, lalu susun lagi menjadi gambar utuh.',
   build:()=>`<div style="position:relative;width:170mm;margin:0 auto">${lkArt(LK_ART.tunas).replace('height:192mm','height:186mm')}<svg viewBox="0 0 600 640" style="position:absolute;inset:0;width:100%;height:100%" fill="none" stroke="#666" stroke-width="4" stroke-dasharray="14 10"><path d="M200 0 V640 M400 0 V640 M0 320 H600"/><rect x="2" y="2" width="596" height="636"/></svg></div>`});
  add({id:'logika-12',cat:'logika',age:'5+',sub:'Mengurutkan',title:'Urutkan Besar ke Kecil',icon:'📏',ins:'Tulis angka 1 untuk yang paling besar, 2 sedang, dan 3 paling kecil.',
   build:()=>{ const r=lkRng('urutbs'); return ['🐘','🏠','🌳','🐟','🎈'].map(e=>{ const sz=lkShuf([62,40,22],r); return `<div class="lk-row" style="border:0;justify-content:space-around;align-items:flex-end">${sz.map(s=>`<div style="display:flex;flex-direction:column;align-items:center;gap:2mm"><span style="font-size:${s}pt;line-height:1">${e}</span><span class="lk-box" style="width:13mm;height:13mm"></span></div>`).join('')}</div>`; }).join(''); }});
  add({id:'logika-13',cat:'logika',age:'5+',sub:'Pemecahan masalah',title:'Sudoku Buah',icon:'🍎',ins:'Setiap baris, kolom, dan kotak 2×2 harus berisi 4 buah yang berbeda. Gambar buah yang hilang!',
   build:()=>lkSudoku('sdk1',['🍎','🍌','🍇','🍊'])});
  add({id:'logika-14',cat:'logika',age:'5+',sub:'Pemecahan masalah',title:'Sudoku Hewan',icon:'🐱',ins:'Isi kotak kosong. Tidak boleh ada hewan yang sama dalam satu baris, kolom, atau kotak 2×2.',
   build:()=>lkSudoku('sdk2',['🐱','🐶','🐰','🐤'])});
  // ---------- DIRIKU & ANGGOTA TUBUH ----------
  add({id:'diri-1',cat:'diri',age:'3-4',sub:'Anggota tubuh',title:'Kenali Tubuhku',icon:'🧒',ins:'Tunjuk bagian tubuhmu, sebut namanya, lalu warnai gambar di bawah.',
   build:()=>`<div class="lk-g3">${[['👁️','Mata'],['👂','Telinga'],['👃','Hidung'],['👄','Mulut'],['✋','Tangan'],['🦶','Kaki'],['🦷','Gigi'],['💪','Lengan'],['🧠','Otak']].map(([e,t])=>`<div class="lk-card" style="min-height:58mm"><span style="font-size:50pt;line-height:1">${e}</span><b style="font-size:16pt">${t}</b></div>`).join('')}</div>`});
  add({id:'diri-2',cat:'diri',age:'3-4',sub:'Gunting & tempel',title:'Lengkapi Wajahku',icon:'😊',ins:'Gunting mata, hidung, dan mulut di bawah, lalu tempel di wajah kosong.',
   build:()=>{ const part=(s)=>`<svg viewBox="0 0 120 80" style="height:22mm" fill="#fff" stroke="#222" stroke-width="5">${s}</svg>`;
    return `<div style="display:flex;justify-content:space-around">${lkFace('Wajah 1')}${lkFace('Wajah 2')}</div>${lkCutRow([part('<ellipse cx="35" cy="40" rx="18" ry="22"/><circle cx="35" cy="40" r="8" fill="#222"/><ellipse cx="85" cy="40" rx="18" ry="22"/><circle cx="85" cy="40" r="8" fill="#222"/>'),part('<path d="M60 12 L42 62 Q60 72 78 62z"/>'),part('<path d="M20 30 Q60 80 100 30 Q60 46 20 30z"/>'),part('<ellipse cx="35" cy="40" rx="18" ry="22"/><circle cx="35" cy="40" r="8" fill="#222"/><ellipse cx="85" cy="40" rx="18" ry="22"/><circle cx="85" cy="40" r="8" fill="#222"/>'),part('<path d="M60 12 L42 62 Q60 72 78 62z"/>'),part('<path d="M20 50 Q60 10 100 50"/>')])}`; }});
  add({id:'diri-3',cat:'diri',age:'3-4',sub:'Merawat diri',title:'Alat Kebersihan',icon:'🧼',ins:'Tarik garis dari alat kebersihan ke bagian tubuh yang dibersihkan.',
   build:()=>lkPairLines('bersih',['🪥','🧼','✂️','🚿','🧴'],[lkLbl('🦷','gigi'),lkLbl('✋','tangan'),lkLbl('💅','kuku'),lkLbl('🧒','badan'),lkLbl('💇','rambut')])});
  add({id:'diri-4',cat:'diri',age:'3-4',sub:'Mengenal perasaan',title:'Wajah Perasaanku',icon:'😀',ins:'Gambar wajahmu ketika senang, sedih, marah, dan kaget. Ceritakan kapan kamu merasakannya.',
   build:()=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${['😊 Senang','😢 Sedih','😠 Marah','😲 Kaget'].map(t=>lkFace(t).replace('height:62mm','height:70mm')).join('')}</div>`});
  add({id:'diri-5',cat:'diri',age:'5+',sub:'Menulis',title:'Tulis Nama Tubuhku',icon:'✏️',ins:'Tebalkan nama bagian tubuh. Ucapkan sambil menunjuk bagian tubuhmu.',
   build:()=>[['👁️','MATA'],['👃','HIDUNG'],['👂','TELINGA'],['👄','MULUT'],['✋','TANGAN'],['🦶','KAKI']].map(([e,w])=>lkTraceWord(e,w,34)).join('')});
  add({id:'diri-6',cat:'diri',age:'5+',sub:'Kebiasaan sehat',title:'Urutan Cuci Tangan',icon:'🧼',ins:'Tulis nomor urut 1–6 di kotak sesuai urutan mencuci tangan yang benar.',
   build:()=>{ const st=[['💧','Basahi tangan'],['🧼','Pakai sabun'],['🙌','Gosok telapak'],['✋','Gosok punggung & sela jari'],['🚿','Bilas dengan air'],['🧻','Keringkan']]; return `<div class="lk-g3">${lkShuf(st,lkRng('ctangan')).map(([e,t])=>`<div class="lk-card" style="min-height:62mm"><span class="lk-box" style="width:14mm;height:14mm"></span><span style="font-size:42pt;line-height:1">${e}</span><b style="font-size:12.5pt;line-height:1.15">${t}</b></div>`).join('')}</div>`; }});
  // ---------- RUMAH & KELUARGA ----------
  add({id:'rumah-1',cat:'rumah',age:'3-4',sub:'Keluargaku',title:'Gambar Keluargaku',icon:'👨‍👩‍👧',ins:'Gambar anggota keluargamu di setiap bingkai, lalu sebut namanya.',
   build:()=>`<div class="lk-g2">${['Ayah','Ibu','Aku','Kakak / Adik'].map(t=>`<div style="flex-direction:column;justify-content:flex-end;min-height:86mm;padding:3mm;border:3px solid var(--c)"><b style="font-size:18pt">${t}</b></div>`).join('')}</div>`});
  add({id:'rumah-2',cat:'rumah',age:'3-4',sub:'Bagian rumah',title:'Benda Ini di Mana?',icon:'🏠',ins:'Tarik garis dari benda ke ruangan tempatnya berada.',
   build:()=>lkPairLines('ruang',['🛏️','🍳','🚿','🛋️','🚗'],[lkLbl('🌙','kamar tidur'),lkLbl('🔥','dapur'),lkLbl('🛁','kamar mandi'),lkLbl('📺','ruang tamu'),lkLbl('🏠','garasi')])});
  add({id:'rumah-3',cat:'rumah',age:'5+',sub:'Kegiatan pagi',title:'Urutkan Kegiatan Pagi',icon:'🌅',ins:'Tulis nomor 1–6 sesuai urutan kegiatan pagi bersama keluarga.',
   build:()=>{ const st=[['🌅','Bangun & berdoa'],['🕌','Shalat Subuh'],['🛏️','Rapikan kasur'],['🚿','Mandi'],['🍳','Sarapan bersama'],['🎒','Berangkat sekolah']]; return `<div class="lk-g3">${lkShuf(st,lkRng('pagi')).map(([e,t])=>`<div class="lk-card" style="min-height:62mm"><span class="lk-box" style="width:14mm;height:14mm"></span><span style="font-size:42pt;line-height:1">${e}</span><b style="font-size:13pt;line-height:1.15">${t}</b></div>`).join('')}</div>`; }});
  add({id:'rumah-4',cat:'rumah',age:'3-4',sub:'Pembiasaan baik',title:'Kebiasaan Baik di Rumah',icon:'⭐',ins:'Warnai bintangnya setiap kali kamu melakukan kebiasaan baik ini. Ayo kumpulkan bintang seminggu!',
   build:()=>`<table style="border-collapse:collapse;margin:0 auto;width:100%;font-size:15pt;font-weight:800">${'<tr><td></td>'+['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(d=>`<td style="padding:1mm 2mm;text-align:center;color:var(--c)">${d}</td>`).join('')+'</tr>'}${[['🙋','Mengucap salam'],['🧸','Merapikan mainan'],['🧹','Membantu Ayah/Ibu'],['🧼','Cuci tangan'],['🍽️','Makan dengan tangan kanan'],['🤲','Berdoa sebelum tidur']].map(([e,t])=>`<tr><td style="padding:4mm 2mm;border-bottom:1.5px solid #eee;line-height:1.1"><span style="font-size:30pt">${e}</span><br>${t}</td>${[...Array(7)].map(()=>'<td style="padding:1mm;border-bottom:1.5px solid #eee;font-size:30pt;color:#bbb;text-align:center">☆</td>').join('')}</tr>`).join('')}</table>`});
  add({id:'rumah-5',cat:'rumah',age:'1-2',sub:'Mewarnai',title:'Rumahku Sederhana',icon:'🖍️',ins:'Warnai rumah, pintu, dan jendela dengan warna kesukaanmu.',
   build:()=>lkLineArt(`<path d="M80 300 L300 100 L520 300z" stroke-width="9"/><rect x="120" y="300" width="360" height="290" stroke-width="9"/><rect x="250" y="430" width="100" height="160" stroke-width="9"/><rect x="155" y="350" width="70" height="70" stroke-width="9"/><rect x="375" y="350" width="70" height="70" stroke-width="9"/>`)});
  // ---------- HEWAN & TANAMAN ----------
  const HW=['🐘','🐰','🦒','🐢','🦋','🐓'];
  add({id:'hewan-1',cat:'hewan',age:'3-4',sub:'Bayangan',title:'Cari Bayangan Hewan',icon:'🐾',ins:'Tarik garis dari hewan ke bayangannya yang cocok.',
   build:()=>lkPairLines('bayang',HW.slice(0,5),HW.slice(0,5).map(e=>`<span class="lk-sil">${e}</span>`),13)});
  add({id:'hewan-2',cat:'hewan',age:'3-4',sub:'Potongan buah',title:'Jodohkan Potongan Buah',icon:'🍉',ins:'Setiap buah terbelah dua. Tarik garis ke potongan pasangannya.',
   build:()=>{ const F=['🍎','🍊','🍉','🍐','🍋']; return lkPairLines('potong',F.map(e=>`<span class="lk-half-l" style="font-size:56pt">${e}</span>`),F.map(e=>`<span class="lk-half-r" style="font-size:56pt">${e}</span>`),12); }});
  add({id:'hewan-3',cat:'hewan',age:'3-4',sub:'Rumah hewan',title:'Di Mana Rumahnya?',icon:'🏡',ins:'Tarik garis dari hewan ke tempat tinggalnya.',
   build:()=>lkPairLines('rmhwn',['🐟','🐦','🐄','🐝','🐸'],[lkLbl('🌊','laut'),lkLbl('🌳','pohon'),lkLbl('🛖','kandang'),lkLbl('🌻','taman bunga'),lkLbl('🌿','kolam')])});
  add({id:'hewan-4',cat:'hewan',age:'5+',sub:'Mengelompokkan',title:'Darat, Air, Udara',icon:'🌍',ins:'Tarik garis dari setiap hewan ke tempat hidupnya.',
   build:()=>lkSortLines('dau',[['🏞️','Darat'],['🌊','Air'],['☁️','Udara']],[['🐘'],['🐟'],['🦅'],['🐄'],['🐙'],['🦋'],['🐇'],['🐢'],['🐦']])});
  add({id:'hewan-5',cat:'hewan',age:'5+',sub:'Bagian tumbuhan',title:'Bagian-Bagian Tumbuhan',icon:'🌱',ins:'Warnai tumbuhannya. Tulis: bunga, daun, batang, akar di kotak yang tepat.',
   build:()=>`<div style="position:relative">${lkLineArt(LK_ART2.tanaman)}${[[2,16],[66,36],[66,56],[2,74]].map(([x,y])=>`<span class="lk-box" style="position:absolute;left:${x}%;top:${y}%;width:46mm;height:13mm"></span>`).join('')}</div>`});
  add({id:'hewan-6',cat:'hewan',age:'3-4',sub:'Berhitung',title:'Hitung Hewan di Kebun',icon:'🐞',ins:'Hitung setiap hewan, lalu lingkari angka yang benar.',build:()=>lkCount('kebun',['🐞','🐌','🐝','🐛','🐜'],2,7)});
  add({id:'hewan-7',cat:'hewan',age:'5+',sub:'Menulis',title:'Tulis Nama Hewan',icon:'✏️',ins:'Tebalkan nama hewannya, lalu tirukan suaranya!',
   build:()=>[['🐱','KUCING'],['🐮','SAPI'],['🐐','KAMBING'],['🐔','AYAM'],['🐦','BURUNG'],['🐟','IKAN']].map(([e,w])=>lkTraceWord(e,w,32)).join('')});
  // ---------- KENDARAAN ----------
  add({id:'kendaraan-1',cat:'kendaraan',age:'3-4',sub:'Kendaraan sekitarku',title:'Kenali Kendaraan',icon:'🚌',ins:'Sebutkan nama kendaraannya. Lingkari yang pernah kamu naiki!',
   build:()=>`<div class="lk-g3">${[['🚗','Mobil'],['🏍️','Motor'],['🚐','Angkot'],['🛺','Bajaj'],['🚌','Bus'],['🚲','Sepeda'],['🚂','Kereta'],['✈️','Pesawat'],['🚢','Kapal']].map(([e,t])=>`<div class="lk-card" style="min-height:56mm"><span style="font-size:52pt;line-height:1">${e}</span><b style="font-size:16pt">${t}</b></div>`).join('')}</div>`});
  add({id:'kendaraan-2',cat:'kendaraan',age:'5+',sub:'Mengelompokkan',title:'Darat, Laut, Udara',icon:'🚦',ins:'Tarik garis dari setiap kendaraan ke jalurnya.',
   build:()=>lkSortLines('kdlu',[['🛣️','Darat'],['🌊','Laut'],['☁️','Udara']],[['🚗'],['🚢'],['✈️'],['🚌'],['⛵'],['🚁'],['🚲'],['🛶'],['🚀']])});
  const code1=lkCoding('cd1',5,[0,4],'🏫',['↑','↑','→','→','↑','→','→','↑']);
  add({id:'kendaraan-3',cat:'kendaraan',age:'5+',sub:'Unplugged coding',title:'Ikuti Panahnya',icon:'➡️',ins:'Mobil mulai dari 🚗. Ikuti panah satu per satu, gambar jalannya, dan temukan tujuannya!',
   build:()=>`${code1.grid}<div style="text-align:center;font-size:30pt;font-weight:800;letter-spacing:3mm;background:var(--l);border-radius:5mm;padding:2mm;margin:0 10mm">↑ ↑ → → ↑ → → ↑</div>`});
  const code2=lkCoding('cd2',5,[0,0],'🏠',['→','↓','↓','→','→','↓','→','↓']);
  add({id:'kendaraan-4',cat:'kendaraan',age:'5+',sub:'Unplugged coding',title:'Tulis Panahnya',icon:'⬇️',ins:'Bantu mobil pulang ke 🏠. Tulis panah (→ ← ↑ ↓) di kotak bawah sesuai jalan yang kamu pilih.',
   build:()=>`${code2.grid}<div style="display:flex;justify-content:center;gap:2mm">${[...Array(10)].map(()=>`<span class="lk-box" style="width:14mm;height:14mm"></span>`).join('')}</div>`});
  add({id:'kendaraan-5',cat:'kendaraan',age:'3-4',sub:'Mewarnai',title:'Mewarnai Becak',icon:'🖍️',ins:'Warnai becak dengan warna cerah. Becak dikayuh oleh pengemudinya!',build:()=>lkLineArt(LK_ART2.becak)});
  add({id:'kendaraan-6',cat:'kendaraan',age:'5+',sub:'Hitung & tulis',title:'Berapa Rodanya?',icon:'🚲',ins:'Hitung roda setiap kendaraan, lalu tulis angkanya.',
   build:()=>[['🚲',2],['🛺',3],['🚗',4],['🏍️',2],['🚌',6]].map(([e])=>`<div class="lk-cnt" style="justify-content:space-between;padding:3mm 10mm"><span style="font-size:48pt">${e}</span><span style="font-size:20pt;font-weight:800">roda:</span><span class="lk-box" style="width:20mm;height:20mm"></span></div>`).join('')});
  // ---------- ALAM & CUACA ----------
  add({id:'semesta-1',cat:'semesta',age:'3-4',sub:'Cuaca',title:'Cuaca Hari Ini',icon:'🌦️',ins:'Tarik garis dari cuaca ke benda yang kita perlukan.',
   build:()=>lkPairLines('cuaca',[lkLbl('☀️','panas'),lkLbl('🌧️','hujan'),lkLbl('🌬️','berangin'),lkLbl('⛈️','petir'),lkLbl('🌙','malam')],['🧢','☂️','🪁','🏠','🛏️'])});
  add({id:'semesta-2',cat:'semesta',age:'3-4',sub:'Siang & malam',title:'Siang atau Malam?',icon:'🌗',ins:'Tarik garis dari setiap gambar ke siang ☀️ atau malam 🌙.',
   build:()=>lkSortLines('sm',[['☀️','Siang'],['🌙','Malam']],[['🏫'],['🛏️'],['🦉'],['🐓'],['⭐'],['🌻'],['🪁'],['🔦']])});
  add({id:'semesta-3',cat:'semesta',age:'3-4',sub:'Luar angkasa',title:'Hitung Benda Angkasa',icon:'🚀',ins:'Hitung gambarnya, lalu lingkari angka yang benar.',build:()=>lkCount('angkasa',['⭐','🚀','🪐','🌙','☄️'],1,6)});
  add({id:'semesta-4',cat:'semesta',age:'3-4',sub:'Mewarnai',title:'Roket ke Luar Angkasa',icon:'🖍️',ins:'Warnai roket, planet, dan bintang-bintang!',build:()=>lkLineArt(LK_ART2.roket)});
  add({id:'semesta-5',cat:'semesta',age:'5+',sub:'Titik ke titik',title:'Hubungkan Titik Bintang',icon:'⭐',ins:'Hubungkan titik dari 1 sampai 10, lalu warnai gambarnya.',
   build:()=>lkDots([[300,30],[370,230],[580,240],[410,370],[480,580],[300,450],[120,580],[190,370],[20,240],[230,230]],'⭐')});
  add({id:'semesta-6',cat:'semesta',age:'3-4',sub:'Bentuk di langit',title:'Tebalkan Bentuk Langit',icon:'☁️',ins:'Tebalkan garis matahari, bulan, bintang, dan awan.',
   build:()=>`<div class="lk-g2">${[['Matahari','<circle cx="60" cy="60" r="30"/>'+[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<line x1="${60+40*Math.cos(a)}" y1="${60+40*Math.sin(a)}" x2="${60+54*Math.cos(a)}" y2="${60+54*Math.sin(a)}"/>`;}).join('')],['Bulan','<path d="M80 12 A50 50 0 1 0 80 108 A40 40 0 1 1 80 12z"/>'],['Bintang','<path d="M60 6 L74 44 L114 44 L82 68 L94 108 L60 84 L26 108 L38 68 L6 44 L46 44z"/>'],['Awan','<path d="M20 90 a22 22 0 0 1 8 -40 a26 26 0 0 1 46 -12 a28 28 0 0 1 40 30 a20 20 0 0 1 -6 22z"/>']].map(([n,s])=>`<div style="flex-direction:column;gap:2mm;min-height:84mm"><svg viewBox="0 0 120 120" style="height:60mm" fill="none" stroke="#bbb" stroke-width="5" stroke-dasharray="4 8" stroke-linecap="round">${s}</svg><b style="font-size:16pt">${n}</b></div>`).join('')}</div>`});
  // ---------- KEBUTUHANKU ----------
  add({id:'kebutuhan-1',cat:'kebutuhan',age:'3-4',sub:'Pakaian',title:'Dipakai di Mana?',icon:'👕',ins:'Tarik garis dari pakaian ke bagian tubuh tempat memakainya.',
   build:()=>lkPairLines('pakai',['🧢','👕','👖','🧦','🧤'],[lkLbl('👦','kepala'),lkLbl('🧍','badan'),lkLbl('🦵','kaki'),lkLbl('🦶','telapak kaki'),lkLbl('✋','tangan')])});
  add({id:'kebutuhan-2',cat:'kebutuhan',age:'3-4',sub:'Makanan sehat',title:'Pilih Makanan Sehat',icon:'🥦',ins:'Lingkari makanan sehat. Beri tanda silang (✗) pada yang sebaiknya jarang dimakan.',
   build:()=>`<div class="lk-g3">${lkShuf(['🥦','🍎','🥕','🐟','🍚','🥛','🍭','🍩','🍟','🥚','🍌','🥤'],lkRng('sehat')).map(e=>`<div class="lk-card" style="min-height:40mm;font-size:52pt">${e}</div>`).join('')}</div>`});
  add({id:'kebutuhan-3',cat:'kebutuhan',age:'5+',sub:'Isi Piringku',title:'Isi Piringku',icon:'🍽️',ins:'Gunting gambar di bawah, lalu tempel di bagian piring yang tepat: makanan pokok, lauk, sayur, buah.',
   build:()=>`<svg viewBox="0 0 400 400" style="display:block;margin:0 auto;height:118mm" fill="none" stroke="#222" stroke-width="5"><circle cx="200" cy="200" r="190" fill="#fff"/><circle cx="200" cy="200" r="160"/><path d="M200 40 V360 M40 200 H360"/>
    ${[['Makanan pokok',115,110],['Sayur',290,110],['Lauk',115,300],['Buah',290,300]].map(([t,x,y])=>`<text x="${x}" y="${y}" font-size="22" fill="#888" stroke="none" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800">${t}</text>`).join('')}</svg>
    ${lkCutRow(['🍚','🐟','🥦','🍌','🥚','🍊'],38).replace(/width:34mm;height:34mm/g,'width:26mm;height:26mm')}`});
  add({id:'kebutuhan-4',cat:'kebutuhan',age:'3-4',sub:'Mengelompokkan',title:'Pakaian, Makanan, Mainan',icon:'🧺',ins:'Tarik garis dari setiap benda ke kelompoknya.',
   build:()=>lkSortLines('kmm',[['👗','Pakaian'],['🍽️','Makanan'],['🧸','Mainan']],[['👕'],['🍎'],['🪀'],['👟'],['🍞'],['🪁'],['🧦'],['🥕'],['⚽']])});
  add({id:'kebutuhan-5',cat:'kebutuhan',age:'3-4',sub:'Gunting & tempel',title:'Pakaikan Bajuku',icon:'✂️',ins:'Warnai dan gunting pakaian di bawah, lalu tempel pada gambar anak.',
   build:()=>`<div style="height:116mm">${lkLineArt(LK_ART2.anak).replace('height:186mm','height:116mm')}</div>${lkCutRow(['🧢','👕','👖','👟'],44)}`});
}

// Pasang ke daftar lembar & beri tanda usia
(function(){
  const base=lkSheets; let cache=null;
  const AGE_DEF={pra:'3-4',huruf:'3-4',hijaiyah:'3-4',angka:'3-4',hitung:'3-4',logika:'3-4',warna:'3-4',islami:'3-4',piagam:''};
  const AGE_ID={'kata-1':'5+','kata-2':'5+','angka-3':'5+','hitung-2':'5+','hitung-3':'5+','logika-8':'5+','logika-9':'5+','warna-1':'1-2','warna-2':'3-4','islami-1':'5+','islami-5':'5+'};
  lkSheets=function(){
    if(cache) return cache;
    const L=base().slice(); const piagam=L.pop(); const add=o=>L.push(o);
    lkMore(add); L.push(piagam);
    L.forEach(s=>{ if(s.age===undefined) s.age=AGE_ID[s.id]||AGE_DEF[s.cat]||''; });
    // urutkan mengikuti urutan kategori
    const ord=c=>LK_CATS.findIndex(x=>x[0]===c);
    cache=L.map((s,i)=>[s,i]).sort((a,b)=>ord(a[0].cat)-ord(b[0].cat)||a[1]-b[1]).map(x=>x[0]);
    return cache;
  };
  const basePage=lkPage;
  lkPage=function(s,body,nama){ const h=basePage(s,body,nama); const a=LK_AGES.find(x=>x[0]===s.age); return a&&s.age? h.replace('<div class="lk-frame"></div>',`<div class="lk-frame"></div><div class="lk-age">Usia ${a[1]}</div>`) : h; };
})();

(function(){ const base=lkCover; lkCover=function(cat){ return base(cat).replace('Pra-menulis · Huruf · Hijaiyah · Angka · Berhitung · Logika · Mewarnai · Islami','Motorik · Huruf · Hijaiyah · Angka · Logika · Mewarnai · Diriku · Rumah · Hewan · Kendaraan · Alam · Kebutuhanku · Islami').replace('Usia 2–5 tahun','Usia 1–6 tahun'); }; })();
