/* =========================================================
   Taman Ceria — Lembar Kerja (worksheet) siap cetak
   Semua halaman dibuat dari kode ini (desain orisinal), dipakai di
   aplikasi (pratinjau + cetak) dan untuk membuat file PDF.
   Butuh content.js (ABJAD, HIJAIYAH, KATA, BUKU) dimuat lebih dulu.
   ========================================================= */
const LK_CATS = [
  ['pra','✏️','Pra-Menulis','#40C057','#EBFBEE'],
  ['huruf','🔤','Huruf & Kata','#1C7ED6','#E7F5FF'],
  ['hijaiyah','🕌','Hijaiyah','#0CA678','#E6FCF5'],
  ['angka','🔢','Angka','#F76707','#FFF4E6'],
  ['hitung','🍎','Berhitung','#7048E8','#F3F0FF'],
  ['logika','🧩','Logika','#E64980','#FFF0F6'],
  ['warna','🖍️','Warna & Mewarnai','#AE3EC9','#F8F0FC'],
  ['islami','🤲','Islami','#2B8A3E','#EBFBEE'],
  ['piagam','🏆','Piagam','#F59F00','#FFF9DB']
];

const LK_CSS = `
.lk-pg{width:210mm;height:297mm;padding:11mm 12mm 10mm;position:relative;overflow:hidden;background:#fff;color:#2B2118;font-family:"Baloo 2",ui-rounded,system-ui,sans-serif;box-sizing:border-box}
.lk-pg *{box-sizing:border-box}
.lk-frame{position:absolute;inset:6mm;border:2.2mm solid var(--c);border-radius:9mm;pointer-events:none}
.lk-hd{display:flex;align-items:center;gap:4mm;margin:2mm 4mm 3mm}
.lk-logo{width:15mm;height:15mm;flex:none}
.lk-tt{flex:1}
.lk-tt small{display:block;font-weight:700;font-size:10pt;color:var(--c);letter-spacing:.5px;text-transform:uppercase}
.lk-tt b{font-weight:800;font-size:23pt;line-height:1}
.lk-nm{font-weight:700;font-size:10.5pt;color:#777;text-align:right;line-height:1.9;white-space:nowrap}
.lk-nm u{text-decoration:none;color:#2B2118}
.lk-ins{margin:0 4mm;background:var(--l);border-radius:5mm;padding:2.5mm 5mm;font-weight:700;font-size:13pt;display:flex;gap:3mm;align-items:center;line-height:1.25}
.lk-ins span{font-size:18pt}
.lk-bd{position:absolute;top:47mm;bottom:17mm;left:12mm;right:12mm;display:flex;flex-direction:column;justify-content:space-evenly}
.lk-bd svg{max-width:100%}
.lk-ft{position:absolute;bottom:8.5mm;left:0;right:0;text-align:center;font-weight:700;font-size:8.5pt;color:#aaa}
.lk-row{display:flex;align-items:center;gap:3mm;margin:0 5mm;border-bottom:1.5px dashed #ddd;padding-bottom:1.5mm}
.lk-ex{width:36mm;text-align:center;flex:none}
.lk-big{font-weight:800;line-height:1;color:var(--c)}
.lk-lb{font-size:10pt;font-weight:700;color:#777}
.lk-tr{font-weight:800;line-height:1;color:#D9D9D9;flex:1;display:flex;justify-content:space-around;align-items:center}
.lk-tr span{position:relative}
.lk-tr span::before{content:'';position:absolute;left:-1.6mm;top:1mm;width:2.4mm;height:2.4mm;border-radius:50%;background:var(--c)}
.lk-pic{width:24mm;text-align:center;font-size:30pt;line-height:1;flex:none}
.lk-pic small{display:block;font-size:10pt;font-weight:700;color:#555}
.lk-ar{font-family:Amiri,serif;font-weight:700}
.lk-cnt{display:flex;align-items:center;margin:0 5mm;padding:4mm 5mm;border-radius:5mm;background:#FAFAFA;border:1.5px solid #eee}
.lk-cnt .its{flex:1;font-size:28pt;letter-spacing:1.5mm;line-height:1.25}
.lk-ops{display:flex;gap:4mm}
.lk-ops div{width:15mm;height:15mm;border-radius:50%;border:2px solid var(--c);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20pt}
.lk-match{display:flex;justify-content:space-between;margin:0 14mm}
.lk-mcol{display:flex;flex-direction:column;gap:19mm}
.lk-mi{display:flex;align-items:center;gap:4mm;font-size:48pt;line-height:1}
.lk-mi i{width:7mm;height:7mm;border-radius:50%;background:var(--c);display:inline-block}
.lk-prow{display:flex;align-items:center;gap:4mm;margin:0 6mm;font-size:36pt;line-height:1}
.lk-q{width:25mm;height:25mm;border:2.5px dashed var(--c);border-radius:4mm;display:flex;align-items:center;justify-content:center;font-size:22pt;color:var(--c);flex:none}
.lk-dot{width:18mm;height:18mm;border-radius:50%;display:inline-block;flex:none}
.lk-g2{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin:0 6mm}
.lk-g2>div{border:1.5px solid #eee;border-radius:5mm;min-height:64mm;display:flex;align-items:center;justify-content:space-around;line-height:1}
.lk-g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm;margin:0 5mm}
.lk-card{border:2px solid #eee;border-radius:5mm;padding:3mm;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1mm}
.lk-box{width:17mm;height:17mm;border:2.5px solid var(--c);border-radius:3mm;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:22pt}
.lk-doa{border:2px solid #eee;border-radius:6mm;padding:4mm 6mm;display:flex;gap:5mm;align-items:center;margin:0 5mm}
.lk-doa .ic{width:34mm;height:34mm;border:2.5px dashed var(--c);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:44pt;flex:none}
.lk-doa .tx{flex:1}
.lk-doa .tx b{font-size:15pt;color:var(--c)}
.lk-doa .ar2{font-family:Amiri,serif;font-weight:700;font-size:21pt;direction:rtl;text-align:right;line-height:1.7}
.lk-doa .lt{font-size:11pt;font-weight:700;font-style:italic;color:#555;line-height:1.3}
.lk-doa .ar3{font-size:10.5pt;font-weight:700;color:#777;line-height:1.3;margin-top:1mm}
.lk-cert{position:absolute;inset:16mm;border:3mm double var(--c);border-radius:8mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4mm}
.lk-line{border-bottom:2px solid #999;width:110mm;height:12mm}
`;

// Logo kecil (SVG, tanpa file gambar) agar bisa dicetak offline
const LK_LOGO = `<svg class="lk-logo" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#BDE6FF"/><g fill="none" stroke-linecap="round" stroke-width="34"><path d="M86 330 A170 170 0 0 1 426 330" stroke="#FF6B6B"/><path d="M122 330 A134 134 0 0 1 390 330" stroke="#FFA94D"/><path d="M158 330 A98 98 0 0 1 354 330" stroke="#FFD43B"/><path d="M194 330 A62 62 0 0 1 318 330" stroke="#69DB7C"/></g><path d="M0 360 Q256 280 512 360 V400 A112 112 0 0 1 400 512 H112 A112 112 0 0 1 0 400Z" fill="#40C057"/><path d="M256 352 V300" stroke="#2B8A3E" stroke-width="14" stroke-linecap="round"/><path d="M256 312 C226 312 206 292 204 266 C232 266 254 284 256 312Z" fill="#8CE99A" stroke="#2B8A3E" stroke-width="8"/><path d="M256 300 C290 300 312 278 314 248 C282 248 258 270 256 300Z" fill="#8CE99A" stroke="#2B8A3E" stroke-width="8"/></svg>`;

// Acak dengan benih tetap: pratinjau dan hasil cetak selalu sama
function lkRng(seed){ let a=0; for(const ch of String(seed)) a=(a*31+ch.charCodeAt(0))|0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const lkShuf=(arr,r)=>{ const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

function lkPage(s, body, nama){
  const c=LK_CATS.find(x=>x[0]===s.cat);
  const nm = nama ? `<u>${nama}</u>` : '______________';
  return `<div class="lk-pg" style="--c:${c[3]};--l:${c[4]}"><div class="lk-frame"></div>
<div class="lk-hd">${LK_LOGO}<div class="lk-tt"><small>${s.sub||c[2]}</small><b>${s.title}</b></div><div class="lk-nm">Nama: ${nm}<br>Tanggal: ___________</div></div>
<div class="lk-ins"><span>${s.icon||c[1]}</span>${s.ins}</div><div class="lk-bd">${body}</div>
<div class="lk-ft">Lembar Kerja Taman Ceria</div></div>`;
}

// ---------- Pembuat halaman ----------
function lkTrace(rows, big, opt={}){
  return rows.map(r=>`<div class="lk-row" ${opt.rtl?'style="direction:rtl"':''}><div class="lk-ex"><div class="lk-big ${opt.ar?'lk-ar':''}" style="font-size:${big}pt">${r.ex}</div>${r.lb?`<div class="lk-lb">${r.lb}</div>`:''}</div>
<div class="lk-tr ${opt.ar?'lk-ar':''}" style="font-size:${big}pt">${r.tr.map(x=>`<span>${x}</span>`).join('')}</div>${r.pic?`<div class="lk-pic" style="${r.pw?`width:${r.pw}mm;font-size:${r.ps}pt`:''}">${r.pic}${r.pl?`<small>${r.pl}</small>`:''}</div>`:''}</div>`).join('');
}
function lkLines(defs){
  return defs.map(([a,b,d])=>`<div style="display:flex;align-items:center;gap:2mm;margin:0 5mm"><span style="font-size:32pt">${a}</span>
<svg viewBox="-10 -30 540 120" style="flex:1;height:32mm"><path d="${d}" fill="none" stroke="#bbb" stroke-width="7" stroke-dasharray="3 13" stroke-linecap="round"/><circle cx="0" cy="${d.split(' ')[2]}" r="9" fill="var(--c)"/></svg>
<span style="font-size:32pt">${b}</span></div>`).join('');
}
function lkMaze(seed,W,H,a,b){
  const r=lkRng(seed), S=60, vis=[...Array(H)].map(()=>Array(W).fill(false)), walls=new Set();
  for(let x=0;x<W;x++)for(let y=0;y<H;y++)for(const d of 'NESW') walls.add(x+','+y+','+d);
  const D={N:[0,-1,'S'],S:[0,1,'N'],E:[1,0,'W'],W:[-1,0,'E']};
  const rem=(x,y,d)=>{ walls.delete(x+','+y+','+d); const [dx,dy,o]=D[d]; walls.delete((x+dx)+','+(y+dy)+','+o); };
  const st=[[0,0]]; vis[0][0]=true;
  while(st.length){ const [x,y]=st[st.length-1]; const nb=Object.keys(D).map(d=>[d,x+D[d][0],y+D[d][1]]).filter(([d,nx,ny])=>nx>=0&&nx<W&&ny>=0&&ny<H&&!vis[ny][nx]);
    if(nb.length){ const [d,nx,ny]=nb[Math.floor(r()*nb.length)]; rem(x,y,d); vis[ny][nx]=true; st.push([nx,ny]); } else st.pop(); }
  rem(0,0,'N'); rem(W-1,H-1,'S');
  let L=''; walls.forEach(k=>{ const [x,y,d]=k.split(','); const X=x*S,Y=y*S; const sg={N:[X,Y,X+S,Y],S:[X,Y+S,X+S,Y+S],W:[X,Y,X,Y+S],E:[X+S,Y,X+S,Y+S]}[d]; L+=`<line x1="${sg[0]}" y1="${sg[1]}" x2="${sg[2]}" y2="${sg[3]}"/>`; });
  return `<div style="text-align:center;font-size:13pt;font-weight:700;color:#777">${a} MULAI di kiri atas · SELESAI di kanan bawah ${b}</div>
<svg viewBox="-50 -60 ${W*S+100} ${H*S+120}" style="display:block;margin:0 auto;height:190mm"><g stroke="#2B2118" stroke-width="6" stroke-linecap="round">${L}</g>
<text x="${S/2}" y="-12" font-size="46" text-anchor="middle">${a}</text><text x="${W*S-S/2}" y="${H*S+52}" font-size="46" text-anchor="middle">${b}</text></svg>`;
}
function lkCount(seed, items, lo, hi){
  const r=lkRng(seed);
  return items.map((e,i)=>{ const n=lo+Math.floor(r()*(hi-lo+1)); const pool=[]; for(let k=Math.max(1,lo-2);k<=hi+2;k++) if(k!==n) pool.push(k);
    const ops=[n,...lkShuf(pool,r).slice(0,2)].sort((a,b)=>a-b);
    return `<div class="lk-cnt"><div class="its" style="font-size:${n>7?22:n>5?25:28}pt">${e.repeat(n)}</div><div class="lk-ops">${ops.map(o=>`<div>${o}</div>`).join('')}</div></div>`; }).join('');
}
const lkArt = inner => `<svg viewBox="0 0 600 640" style="display:block;margin:0 auto;height:192mm" fill="#fff" stroke="#222" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${inner}</svg>`;
const lkFlower=(x,y,r=12)=>`<g transform="translate(${x},${y})"><line x1="0" y1="${r}" x2="0" y2="${r*4}"/>${[0,72,144,216,288].map(a=>`<circle cx="${(r*1.15*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(r*1.15*Math.sin(a*Math.PI/180)).toFixed(1)}" r="${r}"/>`).join('')}<circle r="${r*.75}"/></g>`;
const lkSun=(x,y,r=42)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`+[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<line x1="${(x+(r+14)*Math.cos(a)).toFixed(1)}" y1="${(y+(r+14)*Math.sin(a)).toFixed(1)}" x2="${(x+(r+34)*Math.cos(a)).toFixed(1)}" y2="${(y+(r+34)*Math.sin(a)).toFixed(1)}"/>`;}).join('');
const lkCloud=(x,y,s=1)=>`<path transform="translate(${x},${y}) scale(${s})" d="M0 56 a30 30 0 0 1 5 -56 a32 32 0 0 1 58 -14 a38 38 0 0 1 66 20 a26 26 0 0 1 0 50z"/>`;

const LK_ART = {
 masjid: lkSun(90,90)+lkCloud(390,70)+`<rect x="0" y="560" width="600" height="80"/>
<rect x="110" y="330" width="40" height="230"/><path d="M100 330 h60 l-30 -55z"/><rect x="118" y="380" width="24" height="34" rx="12"/>
<rect x="450" y="330" width="40" height="230"/><path d="M440 330 h60 l-30 -55z"/><rect x="458" y="380" width="24" height="34" rx="12"/>
<rect x="170" y="380" width="260" height="180"/><path d="M190 380 C190 260 410 260 410 380 Z"/><path d="M300 268 v-40"/><path d="M300 200 a16 16 0 1 0 14 22 a12 12 0 1 1 -14 -22z"/>
<path d="M270 560 v-80 a30 30 0 0 1 60 0 v80"/><path d="M200 470 v-45 a18 18 0 0 1 36 0 v45z"/><path d="M364 470 v-45 a18 18 0 0 1 36 0 v45z"/>
<rect x="528" y="470" width="16" height="90"/><circle cx="536" cy="430" r="44"/>`+lkFlower(50,505,11)+lkFlower(560,515,9),
 tunas: lkCloud(30,60,.9)+lkCloud(440,90,.8)+[300,252,204,156].map(R=>`<path d="M${300-R} 420 A${R} ${R} 0 0 1 ${300+R} 420"/>`).join('')+`<path d="M60 420 h480"/>
<rect x="0" y="560" width="600" height="80"/><ellipse cx="300" cy="555" rx="90" ry="12"/>
<path d="M300 400 C380 400 400 460 398 500 C396 545 355 560 300 560 C245 560 204 545 202 500 C200 460 220 400 300 400z"/>
<path d="M300 400 v-30"/><path d="M300 372 C278 345 238 345 222 362 C240 380 280 380 300 372z"/><path d="M300 372 C322 340 366 340 384 358 C364 380 322 380 300 372z"/>
<ellipse cx="275" cy="470" rx="12" ry="16" fill="#222"/><ellipse cx="325" cy="470" rx="12" ry="16" fill="#222"/><path d="M282 505 Q300 522 318 505"/>`+lkFlower(80,510,12)+lkFlower(520,500,13)+lkFlower(150,530,9),
 ikan: `<path d="M0 560 Q150 530 300 560 T600 560 V640 H0z"/><path d="M90 560 c-30 -60 30 -100 0 -170 c-25 -50 20 -80 5 -120"/><path d="M500 560 c25 -50 -25 -90 0 -150 c20 -40 -15 -70 0 -100"/>
<g transform="translate(250,250)"><ellipse rx="120" ry="75"/><path d="M110 0 l90 -60 v120z"/><circle cx="-60" cy="-15" r="14" fill="#222"/><path d="M-110 25 q20 10 35 0"/><path d="M-20 -72 q40 -50 90 -10"/><path d="M-10 -60 v120 M30 -68 v136"/></g>
<g transform="translate(420,440) scale(.6)"><ellipse rx="110" ry="65"/><path d="M-100 0 l-80 -55 v110z"/><circle cx="55" cy="-12" r="14" fill="#222"/><path d="M40 -55 q-35 -45 -80 -10"/></g>
<circle cx="140" cy="150" r="16"/><circle cx="110" cy="100" r="11"/><circle cx="135" cy="60" r="7"/><circle cx="420" cy="300" r="13"/><circle cx="440" cy="250" r="8"/>
<path d="M300 600 l18 -40 l18 40 l-36 -24 h36z"/><path d="M190 610 c0 -40 60 -40 60 0z M200 610 l20 -32 l20 32"/>`,
 rumah: lkSun(510,90,38)+lkCloud(60,60,.8)+`<rect x="0" y="570" width="600" height="70"/>
<rect x="120" y="330" width="260" height="240"/><path d="M95 335 L250 200 L405 335z"/><rect x="320" y="220" width="34" height="70"/>
<rect x="220" y="450" width="70" height="120"/><circle cx="276" cy="512" r="6"/><rect x="145" y="380" width="60" height="55"/><path d="M175 380 v55 M145 407 h60"/><rect x="305" y="380" width="60" height="55"/><path d="M335 380 v55 M305 407 h60"/>
<rect x="470" y="430" width="30" height="140"/><circle cx="485" cy="380" r="70"/><circle cx="460" cy="360" r="8"/><circle cx="510" cy="395" r="8"/>
`+[20,55,90,410,445].map(x=>`<path d="M${x} 570 v-60 l14 -16 l14 16 v60"/>`).join('')+`<path d="M15 530 h105 M405 530 h70"/>`+lkFlower(150,600,9)+lkFlower(560,600,9),
 kupu: lkSun(520,80,34)+`<rect x="0" y="560" width="600" height="80"/>
<g transform="translate(300,260)"><path d="M0 -110 c-10 -40 -30 -55 -50 -60 M0 -110 c10 -40 30 -55 50 -60"/><circle cx="-50" cy="-170" r="8"/><circle cx="50" cy="-170" r="8"/>
<path d="M-8 -100 C-150 -230 -250 -80 -12 -20z"/><path d="M8 -100 C150 -230 250 -80 12 -20z"/><path d="M-12 -10 C-200 20 -120 160 -8 60z"/><path d="M12 -10 C200 20 120 160 8 60z"/>
<circle cx="-110" cy="-110" r="26"/><circle cx="110" cy="-110" r="26"/><circle cx="-80" cy="40" r="18"/><circle cx="80" cy="40" r="18"/><ellipse rx="16" ry="95" cy="-20"/></g>`+lkFlower(90,470,22)+lkFlower(250,500,16)+lkFlower(420,480,20)+lkFlower(540,510,14)
};

// ---------- Daftar lembar ----------
function lkSheets(){
  if(lkSheets._c) return lkSheets._c;
  const L=[]; const add=(o)=>L.push(o);
  add({id:'pra-1',cat:'pra',title:'Garis Lurus & Zigzag',ins:'Tebalkan garis putus-putus dari titik sampai ke gambar.',build:()=>lkLines([
   ['🐝','🌸','M0 30 L520 30'],['🚂','🏠','M0 30 L520 30'],
   ['🚗','⛽','M0 50 '+[...Array(12)].map((_,i)=>`L${40+i*40} ${i%2?50:10}`).join(' ')+' L520 30'],
   ['⚡','💡','M0 10 '+[...Array(8)].map((_,i)=>`L${60+i*60} ${i%2?10:70}`).join(' ')+' L520 40'],
   ['🐢','🍓','M0 55 '+[...Array(10)].map((_,i)=>`L${20+i*50} 55 L${20+i*50} 10 L${45+i*50} 10 L${45+i*50} 55`).join(' ')+' L520 55'],
   ['🐜','🍬','M0 10 '+[...Array(10)].map((_,i)=>`L${25+i*50} 10 L${25+i*50} 60 L${50+i*50} 60 L${50+i*50} 10`).join(' ')+' L520 10']])});
  add({id:'pra-2',cat:'pra',title:'Garis Lengkung',ins:'Ikuti garis lengkung pelan-pelan, seperti ombak dan pelangi.',build:()=>lkLines([
   ['🐟','🐚','M0 30 '+[...Array(6)].map((_,i)=>`Q${20+i*80} ${i%2?70:-10} ${40+i*80} 30`).join(' ')+' L520 30'],
   ['🐰','🥕','M0 55 '+[...Array(6)].map((_,i)=>`Q${43+i*86} -25 ${86+i*86} 55`).join(' ')],
   ['🐸','🪷','M0 5 '+[...Array(6)].map((_,i)=>`Q${43+i*86} 85 ${86+i*86} 5`).join(' ')],
   ['🦋','🌼','M0 40 '+[...Array(6)].map((_,i)=>`C${30+i*85} -20 ${80+i*85} 80 ${55+i*85} 40 C${40+i*85} 15 ${70+i*85} 15 ${85+i*85} 40`).join(' ')],
   ['🐌','🥬','M0 40 '+[...Array(5)].map((_,i)=>`C${40+i*100} -20 ${100+i*100} -20 ${100+i*100} 40 C${100+i*100} 70 ${60+i*100} 70 ${60+i*100} 40`).join(' ')+' L520 40'],
   ['🚀','🌙','M0 70 Q260 -60 520 70']])});
  // Huruf A–Z
  for(let g=0; g<6; g++){
    const set=ABJAD.slice(g*5, g*5+5); if(!set.length) break;
    const first=set[0][0], last=set[set.length-1][0];
    const rows=set.map(([l,w,e])=>({ex:l+l.toLowerCase(),tr:[l,l,l,l.toLowerCase(),l.toLowerCase()],pic:e,pl:w}));
    add({id:'huruf-'+(g+1),cat:'huruf',sub:set.length<5?`Huruf ${first} & huruf vokal`:`Huruf ${first} – ${last}`,title:'Menebalkan Huruf',ins:'Tebalkan huruf abu-abu. Mulai dari titik berwarna, sebut bunyinya.',build:()=>lkTrace(rows,set.length<5?50:62)+(set.length<5?lkTrace(['A','I','U','E','O'].map(v=>({ex:v+v.toLowerCase(),lb:'vokal',tr:[v,v,v,v.toLowerCase(),v.toLowerCase()]})),50):'')});
  }
  const words=KATA.map(k=>[(k[0]+k[1]).toUpperCase(),k[2]]);
  [0,1].forEach(p=>{ const ws=words.slice(p*5,p*5+5);
    add({id:'kata-'+(p+1),cat:'huruf',sub:'Membaca & menulis kata',title:'Tebalkan Kata',ins:'Tebalkan kata di samping gambar, lalu baca bersama Ayah/Bunda.',build:()=>ws.map(([w,e])=>`<div class="lk-row"><div class="lk-pic" style="font-size:40pt">${e}</div><div class="lk-big" style="font-size:44pt;letter-spacing:1.5mm;width:62mm">${w}</div><div class="lk-tr" style="font-size:44pt;justify-content:flex-start;letter-spacing:1.5mm"><span>${w}</span></div></div>`).join('')}); });
  // Hijaiyah
  for(let g=0; g*5<HIJAIYAH.length; g++){
    const set=HIJAIYAH.slice(g*5,g*5+5);
    add({id:'hijaiyah-'+(g+1),cat:'hijaiyah',sub:`Hijaiyah ${set[0][1]} – ${set[set.length-1][1]}`,title:'Menebalkan Hijaiyah',ins:'Tebalkan dari kanan ke kiri sambil menyebut nama hurufnya.',build:()=>lkTrace(set.map(([c,n])=>({ex:c,lb:n,tr:[c,c,c,c,c]})),62,{ar:true,rtl:true})});
  }
  // Angka
  const E=['🍎','🐟','⭐','🎈','🐥','🌸','🚗','🍓','🐞','🧁'];
  [0,1].forEach(p=>{ const ns=[1,2,3,4,5].map(n=>n+p*5);
    add({id:'angka-'+(p+1),cat:'angka',sub:`Angka ${ns[0]} – ${ns[4]}`,title:'Menebalkan Angka',ins:'Tebalkan angkanya, lalu hitung gambar di sebelahnya.',build:()=>lkTrace(ns.map(n=>({ex:n,tr:Array(4).fill(n),pic:E[n-1].repeat(n),pw:46,ps:n<4?22:n<6?17:n<9?13:11})),p?54:64)}); });
  add({id:'angka-3',cat:'angka',sub:'Urutan angka',title:'Angka yang Hilang',ins:'Tuliskan angka yang hilang di kotak kosong.',build:()=>{ const r=lkRng('urut'); return [[1,5],[3,7],[6,10],[2,6],[5,9],[1,10]].map(([a,b],i)=>{ const seq=[]; for(let k=a;k<=b;k++) seq.push(k); const hide=new Set(lkShuf(seq.slice(1),r).slice(0,i===5?4:2));
    return `<div style="display:flex;gap:3mm;justify-content:center;flex-wrap:nowrap">${seq.map(n=>`<span class="lk-box" style="${seq.length>6?'width:14mm;height:14mm;font-size:17pt':''}${hide.has(n)?';background:#fff':';background:var(--l)'}">${hide.has(n)?'':n}</span>`).join('')}</div>`; }).join(''); }});
  // Berhitung
  add({id:'hitung-1',cat:'hitung',sub:'Berhitung 1 – 5',title:'Hitung & Lingkari',ins:'Hitung gambarnya, lalu lingkari angka yang benar.',build:()=>lkCount('h1',['🍌','🐞','🌸','🚗','🍓'],1,5)});
  add({id:'hitung-2',cat:'hitung',sub:'Berhitung 6 – 10',title:'Hitung & Lingkari',ins:'Hitung gambarnya, lalu lingkari angka yang benar.',build:()=>lkCount('h2',['⭐','🐟','🎈','🍪','🐣'],6,10)});
  add({id:'hitung-3',cat:'hitung',sub:'Penjumlahan bergambar',title:'Ayo Menjumlah',ins:'Hitung semua gambar, lalu tulis jawabannya di kotak.',build:()=>{ const r=lkRng('tambah'); return ['🍎','🐥','⚽','🌼','🍩'].map(e=>{ const a=1+Math.floor(r()*4), b=1+Math.floor(r()*4);
    return `<div class="lk-cnt" style="justify-content:center;gap:5mm;font-size:30pt"><span>${e.repeat(a)}</span><b style="color:var(--c)">+</b><span>${e.repeat(b)}</span><b style="color:var(--c)">=</b><span class="lk-box"></span></div>`; }).join(''); }});
  add({id:'hitung-4',cat:'hitung',sub:'Perbandingan',title:'Mana Lebih Banyak?',ins:'Lingkari kotak yang gambarnya LEBIH BANYAK.',build:()=>{ const r=lkRng('banyak'); return `<div class="lk-g2">${['🍊','🐠','🌟','🧸','🍇','🐑'].map(e=>{ const a=1+Math.floor(r()*4), b=a+1+Math.floor(r()*3); const [x,y]=r()<.5?[a,b]:[b,a];
    return `<div style="flex-direction:column;gap:4mm;min-height:62mm"><div style="font-size:24pt;border:2px dashed #ddd;border-radius:4mm;padding:2mm 3mm;width:90%;text-align:center">${e.repeat(x)}</div><div style="font-size:24pt;border:2px dashed #ddd;border-radius:4mm;padding:2mm 3mm;width:90%;text-align:center">${e.repeat(y)}</div></div>`; }).join('')}</div>`; }});
  // Logika
  const match=(id,sub,title,ins,pairs)=>add({id,cat:'logika',sub,title,ins,build:()=>{ const R=lkShuf(pairs.map(p=>p[1]),lkRng(id)); return `<div class="lk-match"><div class="lk-mcol">${pairs.map(p=>`<div class="lk-mi">${p[0]}<i></i></div>`).join('')}</div><div class="lk-mcol">${R.map(b=>`<div class="lk-mi"><i></i>${b}</div>`).join('')}</div></div>`; }});
  match('logika-1','Pasangkan','Makanan Hewan','Tarik garis dari hewan ke makanan kesukaannya.',[['🐰','🥕'],['🐒','🍌'],['🐱','🐟'],['🐝','🌸'],['🐄','🌿']]);
  match('logika-2','Pasangkan','Benda Berpasangan','Tarik garis ke pasangan yang cocok.',[['🔑','🔒'],['🪥','🦷'],['☂️','🌧️'],['⚽','🥅'],['✏️','📒']]);
  const dot=c=>`<span class="lk-dot" style="background:${c}"></span>`;
  add({id:'logika-3',cat:'logika',sub:'Pola',title:'Apa Selanjutnya?',ins:'Lihat polanya. Gambar atau sebutkan apa yang ada di kotak tanda tanya.',build:()=>[['🍎','🍌','🍎','🍌','🍎'],['⭐','🌙','⭐','🌙','⭐'],[dot('#FA5252'),dot('#228BE6'),dot('#FA5252'),dot('#228BE6'),dot('#FA5252')],['🐱','🐱','🐶','🐱','🐱'],['🌸','🌼','🌻','🌸','🌼']].map(p=>`<div class="lk-prow">${p.join('')}<div class="lk-q">?</div></div>`).join('')});
  add({id:'logika-4',cat:'logika',sub:'Pola',title:'Lanjutkan Polanya',ins:'Warnai bulatan kosong mengikuti pola warnanya.',build:()=>[['#FA5252','#FAB005'],['#40C057','#40C057','#228BE6'],['#BE4BDB','#FD7E14','#FAB005'],['#228BE6','#FA5252','#FA5252'],['#FAB005','#40C057']].map(p=>{ const seq=[]; for(let i=0;i<7;i++) seq.push(i<4?p[i%p.length]:null); return `<div class="lk-prow">${seq.map(c=>c?dot(c):`<span class="lk-dot" style="border:2.5px dashed #999"></span>`).join('')}</div>`; }).join('')});
  add({id:'logika-5',cat:'logika',sub:'Perbandingan',title:'Besar & Kecil',ins:'Lingkari gambar yang lebih BESAR di setiap kotak.',build:()=>`<div class="lk-g2">${[['🐘',86,34],['🍎',34,82],['⭐',84,32],['🚗',34,86],['🐟',82,34],['🎈',32,80]].map(([e,a,b])=>`<div><span style="font-size:${a}pt">${e}</span><span style="font-size:${b}pt">${e}</span></div>`).join('')}</div>`});
  add({id:'logika-6',cat:'logika',sub:'Pengamatan',title:'Mana yang Berbeda?',ins:'Di setiap baris ada satu gambar yang berbeda. Lingkari!',build:()=>{ const r=lkRng('beda'); return [['🐶','🐱'],['🍎','🍐'],['🚗','🚌'],['🌞','🌙'],['⚽','🏀'],['🐟','🐠']].map(([a,b])=>{ const k=Math.floor(r()*5); return `<div class="lk-prow" style="justify-content:space-around;font-size:40pt">${[0,1,2,3,4].map(i=>i===k?b:a).join('<span></span>')}</div>`; }).join(''); }});
  add({id:'logika-7',cat:'logika',sub:'Labirin',title:'Kelinci Cari Wortel',icon:'🐰',ins:'Bantu kelinci menemukan jalan menuju wortel!',build:()=>lkMaze('maze1',6,8,'🐰','🥕')});
  add({id:'logika-8',cat:'logika',sub:'Labirin',title:'Lebah Cari Bunga',icon:'🐝',ins:'Bantu lebah terbang ke bunga. Pakai pensil, ya!',build:()=>lkMaze('maze2',8,10,'🐝','🌸')});
  add({id:'logika-9',cat:'logika',sub:'Labirin',title:'Ikan Pulang ke Rumah',icon:'🐟',ins:'Antar ikan kecil pulang ke rumah kerangnya.',build:()=>lkMaze('maze3',10,12,'🐟','🐚')});
  add({id:'logika-10',cat:'logika',sub:'Bentuk',title:'Mengenal Bentuk',icon:'🔺',ins:'Tebalkan bentuknya, lalu warnai. Sebutkan nama bentuknya!',build:()=>{ const sh=[['Lingkaran','<circle cx="60" cy="60" r="50"/>'],['Persegi','<rect x="12" y="12" width="96" height="96"/>'],['Segitiga','<path d="M60 8 L112 108 H8z"/>'],['Bintang','<path d="M60 6 L74 44 L114 44 L82 68 L94 108 L60 84 L26 108 L38 68 L6 44 L46 44z"/>'],['Hati','<path d="M60 108 C10 72 0 40 22 22 C40 8 56 18 60 32 C64 18 80 8 98 22 C120 40 110 72 60 108z"/>'],['Persegi panjang','<rect x="4" y="30" width="112" height="60"/>']];
    return `<div class="lk-g2">${sh.map(([n,s])=>`<div style="flex-direction:column;gap:2mm"><svg viewBox="0 0 120 120" style="height:44mm" fill="none" stroke="#bbb" stroke-width="5" stroke-dasharray="4 8" stroke-linecap="round">${s}</svg><b style="font-size:15pt">${n}</b></div>`).join('')}</div>`; }});
  // Warna & mewarnai
  add({id:'warna-1',cat:'warna',sub:'Mengenal warna',title:'Warnai Sesuai Warna',icon:'🎨',ins:'Warnai setiap gambar sesuai warna di sebelahnya.',build:()=>[['Merah','#FA5252','<path d="M60 30 C40 0 0 10 10 50 C20 90 60 110 60 110 C60 110 100 90 110 50 C120 10 80 0 60 30z"/>','apel'],['Kuning','#FAB005','<circle cx="60" cy="60" r="34"/>'+[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<line x1="${60+44*Math.cos(a)}" y1="${60+44*Math.sin(a)}" x2="${60+56*Math.cos(a)}" y2="${60+56*Math.sin(a)}"/>`;}).join(''),'matahari'],['Hijau','#40C057','<path d="M60 112 V60 M60 60 C20 60 10 20 20 10 C50 10 62 40 60 60z M60 70 C100 70 110 30 100 20 C70 20 58 50 60 70z"/>','daun'],['Biru','#228BE6','<path d="M10 70 Q35 40 60 70 T110 70 V110 H10z"/>','air'],['Jingga','#FD7E14','<path d="M60 112 L22 30 H98z"/><path d="M22 30 C22 0 98 0 98 30"/>','es krim'],['Ungu','#BE4BDB','<circle cx="45" cy="45" r="16"/><circle cx="75" cy="45" r="16"/><circle cx="60" cy="70" r="16"/><circle cx="45" cy="95" r="14"/><circle cx="75" cy="95" r="14"/><path d="M60 29 V10"/>','anggur']].map(([n,c,s])=>`<div style="display:flex;align-items:center;gap:8mm;margin:0 10mm"><span class="lk-dot" style="background:${c};width:16mm;height:16mm"></span><b style="font-size:18pt;width:32mm">${n}</b><svg viewBox="0 0 120 120" style="height:27mm" fill="#fff" stroke="#222" stroke-width="4" stroke-linejoin="round">${s}</svg></div>`).join('')});
  [['masjid','Mewarnai Masjid','Warnai masjid, matahari, awan, pohon, dan bunga.'],['tunas','Tunas & Pelangi','Warnai pelangi dengan 7 warna: merah, jingga, kuning, hijau, biru, nila, ungu.'],['ikan','Di Bawah Laut','Warnai ikan, gelembung, rumput laut, dan bintang laut.'],['rumah','Rumahku','Warnai rumah, pohon, pagar, dan matahari.'],['kupu','Kupu-Kupu di Taman','Warnai sayap kupu-kupu dan bunga-bunga.']].forEach(([k,t,ins],i)=>add({id:'warna-'+(i+2),cat:'warna',sub:'Mewarnai',icon:'🖍️',title:t,ins,build:()=>lkArt(LK_ART[k])}));
  // Islami
  const doa=(BUKU.find(b=>b.id==='doa')||{pages:[]}).pages;
  const DI=[[3,'🍚','Doa Sebelum Makan'],[4,'💛','Doa Sesudah Makan'],[10,'🌙','Doa Sebelum Tidur'],[1,'🌅','Doa Bangun Tidur'],[6,'🏠','Doa Keluar Rumah'],[8,'👨‍👩‍👧','Doa untuk Orang Tua']];
  [0,1].forEach(p=>add({id:'islami-'+(p+1),cat:'islami',sub:'Doa harian',title:'Doa Sehari-hari',icon:'🤲',ins:'Baca doanya bersama Ayah/Bunda, lalu warnai lingkaran gambarnya.',build:()=>DI.slice(p*3,p*3+3).map(([i,e,n])=>{ const d=doa[i]||['','','']; return `<div class="lk-doa"><div class="ic">${e}</div><div class="tx"><b>${n}</b><div class="ar2">${d[0]}</div><div class="lt">${d[1]}</div><div class="ar3">Artinya: ${d[2]}</div></div></div>`; }).join('')}));
  add({id:'islami-3',cat:'islami',sub:'Belajar wudhu',title:'Urutan Wudhu',icon:'💧',ins:'Tebalkan nomor urutnya. Praktikkan wudhu bersama Ayah/Bunda!',build:()=>`<div class="lk-g3">${[['🤲','Niat & Bismillah'],['👐','Cuci kedua tangan'],['👄','Berkumur'],['👃','Bersihkan hidung'],['🙂','Basuh wajah'],['💪','Basuh tangan sampai siku'],['👱','Usap kepala'],['👂','Usap telinga'],['🦶','Basuh kaki']].map(([e,t],i)=>`<div class="lk-card" style="min-height:60mm"><span class="lk-tr" style="font-size:40pt;flex:none"><span>${i+1}</span></span><span style="font-size:40pt;line-height:1">${e}</span><b style="font-size:12.5pt;line-height:1.15">${t}</b></div>`).join('')}</div>`});
  add({id:'islami-4',cat:'islami',sub:'Akhlak',title:'Perbuatan Baik',icon:'😊',ins:'Lingkari 😊 jika perbuatannya baik, lingkari 😢 jika tidak baik.',build:()=>`<div class="lk-g2">${[['🗑️','Membuang sampah di tempatnya'],['🧸','Berbagi mainan dengan teman'],['😠','Berteriak kepada Ibu'],['🤲','Berdoa sebelum makan'],['👊','Memukul teman'],['🧹','Membantu Ayah dan Ibu']].map(([e,t])=>`<div style="flex-direction:column;gap:2mm;min-height:60mm;padding:3mm"><span style="font-size:44pt">${e}</span><b style="font-size:13pt;text-align:center;line-height:1.2">${t}</b><span style="font-size:26pt;letter-spacing:8mm">😊😢</span></div>`).join('')}</div>`});
  add({id:'islami-5',cat:'islami',sub:'Rukun Islam',title:'Lima Rukun Islam',icon:'🕋',ins:'Tebalkan angkanya dan sebutkan Rukun Islam bersama-sama.',build:()=>[['☝️','Syahadat','Bersaksi Allah Tuhanku, Muhammad Rasulku'],['🕌','Shalat','Shalat lima waktu'],['🌙','Puasa','Puasa di bulan Ramadhan'],['🤲','Zakat','Berbagi harta kepada yang membutuhkan'],['🕋','Haji','Pergi ke Baitullah jika mampu']].map(([e,n,t],i)=>`<div class="lk-row" style="border:0"><div class="lk-tr" style="font-size:54pt;flex:none;width:24mm"><span>${i+1}</span></div><span style="font-size:42pt;width:24mm;text-align:center">${e}</span><div><b style="font-size:20pt;color:var(--c)">${n}</b><div style="font-size:13pt;font-weight:700;color:#666">${t}</div></div></div>`).join('')});
  add({id:'piagam-1',cat:'piagam',title:'Piagam Hebat',ins:'',cert:true});
  lkSheets._c=L; return L;
}
const lkSheet=id=>lkSheets().find(s=>s.id===id);

function lkRender(id, nama){
  const s=lkSheet(id); if(!s) return '';
  if(s.cert) return `<div class="lk-pg" style="--c:#FAB005;background:#FFFDF2"><div class="lk-cert">
<div style="font-size:30pt;letter-spacing:4mm">⭐🌟⭐</div>${LK_LOGO.replace('lk-logo','" style="width:34mm;height:34mm')}
<div style="font-weight:800;font-size:40pt;color:#1C7ED6;line-height:1">Piagam Hebat!</div>
<div style="font-weight:700;font-size:15pt;color:#5C4B3F">Diberikan kepada</div><div class="lk-line" style="font-weight:800;font-size:24pt;line-height:12mm">${nama||''}</div>
<div style="font-weight:700;font-size:14pt;color:#5C4B3F;max-width:140mm">karena sudah rajin menyelesaikan Lembar Kerja Taman Ceria.<br>MasyaAllah, terus semangat belajar ya!</div>
<div style="display:flex;gap:30mm;margin-top:10mm;font-weight:700;font-size:12pt;color:#777"><div><div class="lk-line" style="width:55mm"></div>Tanggal</div><div><div class="lk-line" style="width:55mm"></div>Ayah / Bunda</div></div>
</div></div>`;
  return lkPage(s, s.build(), nama);
}
function lkCover(cat){
  const c=LK_CATS.find(x=>x[0]===cat); const t=c?c[2]:'Lengkap'; const n=cat?lkSheets().filter(s=>s.cat===cat).length:lkSheets().length;
  return `<div class="lk-pg" style="--c:#1C7ED6;background:linear-gradient(170deg,#D0EBFF,#FFF9DB 70%)"><div class="lk-frame"></div>
<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:5mm">
${LK_LOGO.replace('lk-logo','" style="width:55mm;height:55mm')}
<div style="font-weight:800;font-size:48pt;line-height:1;color:#1C7ED6">Lembar Kerja</div>
<div style="font-weight:800;font-size:36pt;line-height:1;color:#F59F00">Taman Ceria</div>
<div style="font-weight:800;font-size:${c?22:15}pt;color:#5C4B3F;max-width:160mm;line-height:1.3">${c?c[1]+' '+t:'Pra-menulis · Huruf · Hijaiyah · Angka · Berhitung · Logika · Mewarnai · Islami'}</div>
<div style="background:#fff;border-radius:6mm;padding:5mm 10mm;font-weight:700;font-size:15pt;margin-top:6mm">Usia 2–5 tahun · ${n} lembar</div>
<div style="margin-top:14mm;font-weight:700;font-size:16pt">Milik: ___________________________</div></div></div>`;
}
