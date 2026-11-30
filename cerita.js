/* =========================================================
   Taman Ceria — Cerita Animasi "Seri Tunas"
   Animasi SVG + narasi suara perangkat (offline).
   Karakter orisinal: Tunas (kecambah) dan Tetes (tetes air).
   Kanvas 1080 x 1920 (9:16). Fungsi CER.frame() deterministik
   juga dipakai untuk merender video MP4.
   ========================================================= */
const CER_EPS = [
 {id:'pelangi', t:'Tunas dan Pelangi', e:'🌈', c:'#4FB3FF', scenes:[
  {bg:'taman', tunas:{act:'wave'}, props:['sun','cloud1'], lines:['Halo teman-teman! Aku Tunas.','Hari ini cerah sekali!']},
  {bg:'mendung', tunas:{mood:'wow'}, props:['cloud1d','cloud2d','rain'], lines:['Eh, awan gelap datang.','Tik, tik, tik... hujan turun!']},
  {bg:'mendung', tunas:{mood:'happy',act:'umbrella'}, props:['cloud1d','cloud2d','rain',{k:'tetes',x:250,y:1560,s:.8,a:'hop'}], lines:['Aku pakai payung daun.','Halo Tetes! Kamu tetes air hujan, ya?']},
  {bg:'taman', tunas:{act:'wave'}, props:['sun','rainbow',{k:'tetes',x:250,y:1560,s:.8,a:'hop'}], lines:['Hujan reda, matahari muncul.','Wah, lihat! Ada pelangi!']},
  {bg:'taman', tunas:{s:.65,y:1600}, props:['sun','prism'], lines:['Cahaya matahari masuk ke tetes air hujan.','Lalu cahayanya terpecah jadi warna-warni!']},
  {bg:'taman', tunas:{}, props:['rainbow','colors'], lines:['Ayo hitung warnanya!','Merah, jingga, kuning, hijau, biru, nila, ungu.','Ada tujuh warna!']},
  {bg:'taman', tunas:{act:'wave'}, props:['sun','rainbow','sparkles',{k:'tetes',x:250,y:1560,s:.8,a:'hop'}], lines:['Subhanallah! Indahnya ciptaan Allah.','Sampai jumpa lagi, teman-teman!']}
 ]},
 {id:'wudhu', t:'Tunas Belajar Wudhu', e:'💧', c:'#0CA678', scenes:[
  {bg:'masjid', tunas:{act:'wave'}, props:[{k:'tetes',x:250,y:1560,s:.8,a:'hop'}], lines:['Allahu akbar, Allahu akbar...','Wah, sudah adzan. Waktunya shalat!']},
  {bg:'mandi', tunas:{}, props:['tap',{k:'tetes',x:250,y:1560,s:.8,a:'hop'}], lines:['Sebelum shalat, kita wudhu dulu.','Tetes, ajari aku, ya!']},
  {bg:'mandi', tunas:{mood:'happy'}, props:['tap',{k:'card',ar:'بِسْمِ اللّٰهِ',sub:'Niat, lalu baca Bismillah'}], lines:['Pertama, niat di dalam hati.','Lalu baca, Bismillah.']},
  {bg:'mandi', tunas:{act:'wash'}, props:['tap','bubbles',{k:'step',n:'1–3',t:'Tangan · Kumur · Hidung'}], lines:['Cuci kedua tangan.','Berkumur, lalu bersihkan hidung.']},
  {bg:'mandi', tunas:{act:'wash'}, props:['tap','bubbles',{k:'step',n:'4–5',t:'Wajah · Tangan sampai siku'}], lines:['Basuh wajah, segar sekali!','Basuh tangan sampai ke siku.']},
  {bg:'mandi', tunas:{mood:'happy'}, props:['tap','sparkles',{k:'step',n:'6–8',t:'Kepala · Telinga · Kaki'}], lines:['Usap kepala, usap telinga.','Terakhir, basuh kedua kaki.']},
  {bg:'masjid', tunas:{act:'pray'}, props:['sajadah','sparkles'], lines:['Alhamdulillah, wudhuku sudah selesai.','Sekarang aku bersih dan siap shalat!']}
 ]},
 {id:'gigi', t:'Tunas Gosok Gigi', e:'🪥', c:'#4FB3FF', scenes:[
  {bg:'kamar', tunas:{mood:'happy'}, props:['moonwin'], lines:['Sudah malam. Tunas habis makan kue.','Hmm, enak sekali!']},
  {bg:'kamar', tunas:{mood:'wow'}, props:['moonwin',{k:'tooth',sad:1}], lines:['Eh, ada sisa kue di gigi.','Kalau tidak dibersihkan, gigi bisa sakit.']},
  {bg:'mandi', tunas:{act:'brush'}, props:['tap','bubbles'], lines:['Ayo gosok gigi!','Pakai sikat dan sedikit pasta gigi.']},
  {bg:'mandi', tunas:{act:'brush'}, props:['tap','bubbles',{k:'step',n:'↕',t:'Atas, bawah, depan, belakang'}], lines:['Gosok ke atas, ke bawah.','Depan dan belakang. Sikat, sikat, sikat!']},
  {bg:'mandi', tunas:{mood:'happy'}, props:['tap',{k:'glass'}], lines:['Lalu berkumur. Glek, glek... puh!']},
  {bg:'mandi', tunas:{act:'wave'}, props:[{k:'tooth'},'sparkles'], lines:['Wah, gigiku bersih dan berkilau!','Gosok gigi pagi dan sebelum tidur, ya!']}
 ]},
 {id:'berbagi', t:'Tunas Suka Berbagi', e:'🍎', c:'#FF7A7A', scenes:[
  {bg:'taman', tunas:{mood:'happy'}, props:['sun',{k:'apples',n:2}], lines:['Tunas punya dua apel merah.','Nyam, kelihatannya manis!']},
  {bg:'taman', tunas:{mood:'wow'}, props:['sun',{k:'apples',n:2},{k:'tetes',x:250,y:1560,s:.8,mood:'sad'}], lines:['Eh, itu Tetes. Kenapa sedih?','Tetes lapar, tapi tidak punya bekal.']},
  {bg:'taman', tunas:{act:'give'}, props:['sun','giveapple',{k:'tetes',x:250,y:1560,s:.8,mood:'wow'}], lines:['Tetes, ini satu apel untukmu!']},
  {bg:'taman', tunas:{act:'wave'}, props:['sun','hearts',{k:'tetes',x:250,y:1560,s:.8,a:'hop'}], lines:['Terima kasih, Tunas!','Sama-sama, Tetes!']},
  {bg:'taman', tunas:{mood:'happy'}, props:['sun','hearts',{k:'card',ar:'',sub:'Berbagi membuat hati senang'}], lines:['Berbagi itu menyenangkan.','Allah sayang anak yang suka berbagi.']}
 ]},
 {id:'makan', t:'Tunas Makan dengan Adab', e:'🍚', c:'#FFB547', scenes:[
  {bg:'makan', tunas:{mood:'happy',y:1360}, props:['table'], lines:['Waktunya makan siang!','Ada nasi, sayur, dan buah.']},
  {bg:'makan', tunas:{act:'wash',y:1360}, props:['bubbles'], lines:['Sebelum makan, cuci tangan dulu.']},
  {bg:'makan', tunas:{act:'pray',y:1360}, props:['table',{k:'card',ar:'بِسْمِ اللّٰهِ',sub:'Doa sebelum makan'}], lines:['Lalu duduk yang rapi, dan berdoa.','Bismillah.']},
  {bg:'makan', tunas:{act:'eat',y:1360}, props:['table',{k:'step',n:'👉',t:'Makan dengan tangan kanan'}], lines:['Makan pakai tangan kanan.','Kunyah pelan-pelan. Nyam, nyam.']},
  {bg:'makan', tunas:{mood:'happy',y:1360}, props:['table',{k:'card',ar:'اَلْحَمْدُ لِلّٰهِ',sub:'Doa sesudah makan'}], lines:['Alhamdulillah, kenyang!','Habiskan makanannya, jangan disisakan, ya.']}
 ]},
 {id:'tidur', t:'Tunas Mau Tidur', e:'🌙', c:'#7048E8', scenes:[
  {bg:'kamar', tunas:{mood:'happy'}, props:['moonwin','toys'], lines:['Sudah malam. Bulan dan bintang bersinar.','Waktunya Tunas tidur.']},
  {bg:'kamar', tunas:{act:'wave'}, props:['moonwin','tobox'], lines:['Rapikan mainan dulu.','Satu, dua, tiga... masuk kotak!']},
  {bg:'kamar', tunas:{act:'pray'}, props:['moonwin',{k:'card',ar:'بِاسْمِكَ اللّٰهُمَّ أَحْيَا وَأَمُوْتُ',sub:'Doa sebelum tidur'}], lines:['Sebelum tidur, kita berdoa.','Bismika Allahumma ahya wa amuut.']},
  {bg:'kamar', tunas:{mood:'sleep',y:1520}, props:['moonwin','bed','zzz'], lines:['Selamat tidur, Tunas.','Selamat tidur, teman-teman. Mimpi indah!']}
 ]}
];

const CER = (()=>{
 const COL=['#FF5A5F','#FF9F1C','#FFD93D','#4CC96B','#3FA7F5','#4A5BD4','#9B5DE5'];
 const NM=['Merah','Jingga','Kuning','Hijau','Biru','Nila','Ungu'];
 const BG={
  taman:{sky:['#8FD3FF','#E3F6FF'],ground:1},
  mendung:{sky:['#8C9BAE','#C9D3DC'],ground:1},
  masjid:{sky:['#FFD8A8','#FFF4E0'],ground:1,mosque:1},
  mandi:{wall:'#DFF3FF',tile:'#C5E6FA',floor:'#9FD3F2'},
  makan:{wall:'#FFF1D6',tile:'#FFE3B0',floor:'#E8B77A',win:1},
  kamar:{wall:'#5C5FA8',tile:'#6A6DB6',floor:'#B58B6B'}
 };
 const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2, cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), seg=(t,a,b)=>ease(cl((t-a)/(b-a)));
 let uid=0;
 const flower=(x,y,c)=>`<g transform="translate(${x},${y})"><line y2="60" stroke="#3E9B4F" stroke-width="8"/>${[0,72,144,216,288].map(a=>`<circle cx="${(26*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(26*Math.sin(a*Math.PI/180)).toFixed(1)}" r="20" fill="${c}"/>`).join('')}<circle r="15" fill="#FFF3B0"/></g>`;
 function bg(k){
  const b=BG[k]||BG.taman; let s='';
  if(b.sky){ const id='sky'+(++uid);
   s+=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b.sky[0]}"/><stop offset="1" stop-color="${b.sky[1]}"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#${id})"/>`;
   if(b.mosque) s+=`<g fill="#E8A86B" opacity=".75"><rect x="610" y="900" width="44" height="420"/><path d="M600 900 h64 l-32 -70z"/><rect x="980" y="900" width="44" height="420"/><path d="M970 900 h64 l-32 -70z"/><rect x="660" y="1060" width="320" height="260"/><path d="M680 1060 C680 900 960 900 960 1060z"/><path d="M820 905 v-50" stroke="#E8A86B" stroke-width="8"/></g>`;
   s+=`<path d="M0 1380 Q270 1300 540 1360 T1080 1340 V1920 H0z" fill="#7BD389"/><path d="M0 1520 Q300 1460 600 1510 T1080 1490 V1920 H0z" fill="#5BBF6E"/>`;
   s+=[[120,1600,'#FF8FAB'],[300,1720,'#FFD93D'],[820,1640,'#9B5DE5'],[960,1740,'#FF9F1C'],[160,1830,'#3FA7F5'],[900,1860,'#FF5A5F']].map(f=>flower(...f)).join('');
  } else {
   s+=`<rect width="1080" height="1920" fill="${b.wall}"/>`;
   for(let x=0;x<1080;x+=120) s+=`<line x1="${x}" y1="0" x2="${x}" y2="1450" stroke="${b.tile}" stroke-width="6"/>`;
   for(let y=0;y<1450;y+=120) s+=`<line x1="0" y1="${y}" x2="1080" y2="${y}" stroke="${b.tile}" stroke-width="6"/>`;
   if(b.win) s+=`<g transform="translate(700,420)"><rect width="300" height="300" rx="20" fill="#BDE6FF" stroke="#C98B54" stroke-width="18"/><path d="M150 0 v300 M0 150 h300" stroke="#C98B54" stroke-width="12"/><circle cx="80" cy="80" r="34" fill="#FFD93D"/></g>`;
   s+=`<rect y="1450" width="1080" height="470" fill="${b.floor}"/><rect y="1450" width="1080" height="18" fill="#0001"/>`;
  }
  return s;
 }
 // ---------- Tokoh ----------
 function tunas(o){
  const m=o.mood||'happy';
  const eyes = m==='sleep' ? `<path d="M-85 10 q30 22 60 0 M25 10 q30 22 60 0" stroke="#2B2118" stroke-width="10" fill="none" stroke-linecap="round"/>`
   : `<g data-a="blink"><g transform="translate(-55,10)"><ellipse rx="30" ry="38" fill="#2B2118"/><circle cx="9" cy="-13" r="11" fill="#fff"/><circle cx="-9" cy="12" r="5" fill="#fff"/></g><g transform="translate(55,10)"><ellipse rx="30" ry="38" fill="#2B2118"/><circle cx="9" cy="-13" r="11" fill="#fff"/><circle cx="-9" cy="12" r="5" fill="#fff"/></g></g>`;
  const brows = m==='sad'?`<path d="M-80 -45 l40 12 M80 -45 l-40 12" stroke="#2B2118" stroke-width="8" stroke-linecap="round"/>`:'';
  const act=o.act||'';
  const armR = act==='wave'?'wave': act==='brush'?'brush': act==='eat'?'eat': act==='give'?'give':'';
  const armPose = act==='pray' ? `<path d="M-150 40 Q-90 110 -30 70" stroke="#E0A66B" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M150 40 Q90 110 30 70" stroke="#E0A66B" stroke-width="30" fill="none" stroke-linecap="round"/>`
   : act==='wash' ? `<g data-a="scrub"><path d="M-150 40 Q-80 130 -10 120" stroke="#E0A66B" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M150 40 Q80 130 10 120" stroke="#E0A66B" stroke-width="30" fill="none" stroke-linecap="round"/></g>`
   : `<path d="M-150 40 Q-210 80 -220 140" stroke="#E0A66B" stroke-width="30" fill="none" stroke-linecap="round"/>
      <g data-a="${armR||'none'}" data-ox="150" data-oy="40"><path d="M150 40 Q210 80 220 140" stroke="#E0A66B" stroke-width="30" fill="none" stroke-linecap="round"/>
      ${act==='brush'?`<g transform="translate(222,150) rotate(-30)"><rect x="-10" y="-120" width="20" height="130" rx="10" fill="#4FB3FF"/><rect x="-16" y="-150" width="32" height="40" rx="8" fill="#fff" stroke="#4FB3FF" stroke-width="6"/></g>`:''}
      ${act==='eat'?`<g transform="translate(222,150)"><rect x="-6" y="-110" width="12" height="110" rx="6" fill="#ADB5BD"/><ellipse cy="-120" rx="24" ry="18" fill="#ADB5BD"/><ellipse cy="-128" rx="18" ry="10" fill="#fff"/></g>`:''}</g>`;
  const umb = act==='umbrella' ? `<g transform="translate(150,-230) rotate(-8)"><line x1="0" y1="0" x2="0" y2="230" stroke="#3E9B4F" stroke-width="12"/><path d="M-200 0 C-180 -140 180 -140 200 0 C150 -30 100 -30 50 0 C0 -30 -50 -30 -100 0 C-150 -30 -180 -30 -200 0z" fill="#58C46A" stroke="#3E9B4F" stroke-width="8"/></g>`:'';
  const mouth = {happy:'M-40 72 Q0 128 40 72 Z',wow:'M-22 85 a22 26 0 1 0 44 0 a22 26 0 1 0 -44 0',sad:'M-28 100 Q0 75 28 100',sleep:'M-18 92 Q0 104 18 92'}[m]||'M-40 72 Q0 128 40 72 Z';
  const fill = (m==='sad'||m==='sleep')?'none':'#E8554E';
  return `<g transform="translate(${o.x||540},${o.y||1450}) scale(${o.s||1})"><g data-a="${m==='sleep'?'breathe':'bob'}">
  <ellipse cx="0" cy="230" rx="150" ry="24" fill="#000" opacity=".12"/>
  <path d="M0 -150 Q-8 -210 0 -250" stroke="#3E9B4F" stroke-width="16" fill="none" stroke-linecap="round"/>
  <g transform="translate(0,-245)"><g data-a="leafL"><path d="M0 0 C-40 -70 -140 -70 -170 -20 C-120 20 -40 20 0 0z" fill="#58C46A" stroke="#3E9B4F" stroke-width="6"/></g></g>
  <g transform="translate(0,-245)"><g data-a="leafR"><path d="M0 0 C40 -80 150 -80 180 -25 C130 20 40 20 0 0z" fill="#6BD47D" stroke="#3E9B4F" stroke-width="6"/></g></g>
  <ellipse cx="-60" cy="215" rx="40" ry="22" fill="#C98B54"/><ellipse cx="60" cy="215" rx="40" ry="22" fill="#C98B54"/>
  <path d="M0 -160 C140 -160 175 -40 170 50 C165 170 90 210 0 210 C-90 210 -165 170 -170 50 C-175 -40 -140 -160 0 -160z" fill="#F2C08A" stroke="#C98B54" stroke-width="8"/>
  <path d="M-110 120 C-60 170 60 170 110 120 C90 190 -90 190 -110 120z" fill="#E8AD72" opacity=".7"/>
  ${eyes}${brows}
  <circle cx="-105" cy="70" r="24" fill="#FF8F8F" opacity=".55"/><circle cx="105" cy="70" r="24" fill="#FF8F8F" opacity=".55"/>
  <path data-mouth="1" d="${mouth}" data-d0="${mouth}" stroke="#2B2118" stroke-width="9" fill="${fill}" data-f0="${fill}" stroke-linecap="round" stroke-linejoin="round"/>
  ${armPose}${umb}</g></g>`;
 }
 function tetes(o){
  const m=o.mood||'happy';
  const mouth={happy:'M-24 40 Q0 70 24 40 Z',wow:'M-14 46 a14 16 0 1 0 28 0 a14 16 0 1 0 -28 0',sad:'M-18 58 Q0 42 18 58'}[m];
  return `<g transform="translate(${o.x||250},${o.y||1560}) scale(${o.s||1})"><g data-a="${o.a||'bob2'}">
  <ellipse cx="0" cy="150" rx="95" ry="16" fill="#000" opacity=".12"/>
  <path d="M0 -190 C70 -90 120 -20 120 40 A120 120 0 0 1 -120 40 C-120 -20 -70 -90 0 -190z" fill="#7CC8FF" stroke="#3B8FD9" stroke-width="8"/>
  <path d="M-60 -20 C-70 10 -70 40 -55 60" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity=".7"/>
  <g data-a="blink"><ellipse cx="-35" cy="0" rx="18" ry="24" fill="#123"/><ellipse cx="35" cy="0" rx="18" ry="24" fill="#123"/><circle cx="-29" cy="-8" r="7" fill="#fff"/><circle cx="41" cy="-8" r="7" fill="#fff"/></g>
  ${m==='sad'?'<path d="M-55 -38 l30 8 M55 -38 l-30 8" stroke="#123" stroke-width="6" stroke-linecap="round"/>':''}
  <circle cx="-70" cy="32" r="15" fill="#FF8FAB" opacity=".6"/><circle cx="70" cy="32" r="15" fill="#FF8FAB" opacity=".6"/>
  <path d="${mouth}" stroke="#123" stroke-width="7" fill="${m==='sad'?'none':'#E8554E'}" stroke-linecap="round"/></g></g>`;
 }
 // ---------- Properti ----------
 const cloud=(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})"><g data-a="drift"><path d="M0 0 a70 70 0 0 1 120 -40 a90 90 0 0 1 160 30 a60 60 0 0 1 0 120 h-260 a60 60 0 0 1 -20 -110z" fill="${c}"/></g></g>`;
 const card=(o)=>`<g data-a="popin"><g transform="translate(540,760)"><rect x="-420" y="-170" width="840" height="${o.ar?340:220}" rx="50" fill="#fff" opacity=".95" stroke="#FFD43B" stroke-width="8"/>
  ${o.ar?`<text y="${o.ar.length>20?-20:0}" font-size="${o.ar.length>20?64:96}" fill="#2B8A3E" text-anchor="middle" font-family="Amiri,serif" font-weight="700" direction="rtl">${o.ar}</text>`:''}
  <text y="${o.ar?110:-40}" font-size="52" fill="#5C4B3F" text-anchor="middle">${o.sub}</text></g></g>`;
 const P = {
  sun:()=>`<g transform="translate(860,480)"><g data-a="spin"><g stroke="#FFC93C" stroke-width="16" stroke-linecap="round">${[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<line x1="${150*Math.cos(a)}" y1="${150*Math.sin(a)}" x2="${200*Math.cos(a)}" y2="${200*Math.sin(a)}"/>`;}).join('')}</g></g>
   <circle r="120" fill="#FFD43B" stroke="#FFC93C" stroke-width="10"/><circle cx="-38" cy="-10" r="10" fill="#7A4B12"/><circle cx="38" cy="-10" r="10" fill="#7A4B12"/><path d="M-40 30 Q0 62 40 30" stroke="#7A4B12" stroke-width="9" fill="none" stroke-linecap="round"/></g>`,
  cloud1:()=>cloud(80,460,1,'#fff'), cloud1d:()=>cloud(80,460,1.1,'#7D8A99'), cloud2d:()=>cloud(620,560,1,'#8E9AA8'),
  rain:()=>`<g stroke="#4BA3E3" stroke-width="10" stroke-linecap="round">${[...Array(60)].map((_,i)=>`<line data-a="drop" data-x="${(i*97)%1080}" data-o="${(i*53)%100/100}" data-v="${900+(i*37)%500}" x1="0" y1="0" x2="-12" y2="50"/>`).join('')}</g>`,
  rainbow:()=>{ const id='rb'+(++uid); return `<defs><clipPath id="${id}"><rect data-a="reveal" x="0" y="0" width="0" height="1920"/></clipPath></defs><g clip-path="url(#${id})" fill="none" stroke-width="44">${COL.map((c,i)=>`<path d="M${40+i*44} 1250 A${500-i*44} ${500-i*44} 0 0 1 ${1040-i*44} 1250" stroke="${c}"/>`).join('')}</g>`; },
  prism:()=>`<g transform="translate(540,800)"><rect x="-480" y="-330" width="960" height="660" rx="50" fill="#fff" opacity=".92"/>
   <line data-a="beam" x1="-430" y1="-40" x2="-430" y2="-10" stroke="#FFD93D" stroke-width="26" stroke-linecap="round"/><text x="-420" y="-80" font-size="44" fill="#B8860B">cahaya matahari</text>
   <path d="M0 -190 C110 -60 140 40 140 90 A140 140 0 0 1 -140 90 C-140 40 -110 -60 0 -190z" fill="#BFE6FF" stroke="#4BA3E3" stroke-width="10"/><text y="250" font-size="44" fill="#1C7ED6" text-anchor="middle">tetes air hujan</text>
   <g stroke-width="18" stroke-linecap="round">${COL.map((c,i)=>`<line data-a="spread" data-i="${i}" x1="40" y1="${40+i*6}" x2="40" y2="${40+i*6}" stroke="${c}"/>`).join('')}</g></g>`,
  colors:()=>NM.map((n,i)=>{ const x=i<4?270:810, y=i<4?640+i*135:705+(i-4)*135; return `<g transform="translate(${x},${y})"><g data-a="popseq" data-i="${i}"><rect x="-200" y="-62" width="400" height="104" rx="52" fill="${COL[i]}"/><text y="18" font-size="60" fill="#fff" text-anchor="middle">${n}</text></g></g>`; }).join(''),
  sparkles:()=>[[180,520],[900,800],[300,1000],[820,1150],[520,420],[120,1200]].map(([x,y],i)=>`<g transform="translate(${x},${y})"><g data-a="twinkle" data-i="${i}"><path d="M0 -40 L10 -10 L40 0 L10 10 L0 40 L-10 10 L-40 0 L-10 -10z" fill="#FFD43B"/></g></g>`).join(''),
  hearts:()=>[...Array(8)].map((_,i)=>`<g transform="translate(${200+i*95},1250)"><g data-a="rise" data-i="${i}"><path d="M0 30 C-40 0 -40 -30 -20 -40 C-8 -46 0 -36 0 -28 C0 -36 8 -46 20 -40 C40 -30 40 0 0 30z" fill="${['#FF6B8A','#FF8FAB','#F06595'][i%3]}"/></g></g>`).join(''),
  bubbles:()=>[...Array(12)].map((_,i)=>`<g transform="translate(${300+(i*83)%520},1300)"><g data-a="rise" data-i="${i}"><circle r="${16+(i*7)%22}" fill="#fff" fill-opacity=".45" stroke="#7CC8FF" stroke-width="5"/></g></g>`).join(''),
  tap:()=>`<g transform="translate(960,880)"><rect x="-150" y="420" width="360" height="60" rx="20" fill="#fff" stroke="#9FD3F2" stroke-width="8"/><path d="M-120 480 h300 l-30 120 h-240z" fill="#E7F5FF" stroke="#9FD3F2" stroke-width="8"/>
   <rect x="-20" y="0" width="40" height="140" rx="12" fill="#ADB5BD"/><path d="M0 20 h-110 a30 30 0 0 0 -30 30 v40" stroke="#ADB5BD" stroke-width="40" fill="none" stroke-linecap="round"/><rect x="-50" y="-30" width="100" height="36" rx="16" fill="#868E96"/>
   <line data-a="flow" x1="-140" y1="110" x2="-140" y2="440" stroke="#7CC8FF" stroke-width="22" stroke-linecap="round" stroke-dasharray="40 24"/></g>`,
  sajadah:()=>`<g transform="translate(540,1700)"><path d="M-330 -60 h660 l40 120 h-740z" fill="#C92A2A"/><path d="M-290 -40 h580 l28 84 h-636z" fill="none" stroke="#FFD43B" stroke-width="8"/><path d="M-60 -40 C-60 -100 60 -100 60 -40" fill="none" stroke="#FFD43B" stroke-width="8"/></g>`,
  tooth:(o)=>`<g data-a="popin"><g transform="translate(540,760)"><path d="M-150 -150 C-80 -190 -30 -150 0 -140 C30 -150 80 -190 150 -150 C210 -110 190 0 160 60 C130 130 130 230 80 240 C40 245 40 130 0 130 C-40 130 -40 245 -80 240 C-130 230 -130 130 -160 60 C-190 0 -210 -110 -150 -150z" fill="#fff" stroke="#ADB5BD" stroke-width="10"/>
   <circle cx="-50" cy="-40" r="16" fill="#2B2118"/><circle cx="50" cy="-40" r="16" fill="#2B2118"/>
   ${o.sad?'<path d="M-36 40 Q0 10 36 40" stroke="#2B2118" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="90" cy="-90" r="22" fill="#C98B54"/><circle cx="-100" cy="20" r="16" fill="#C98B54"/>':'<path d="M-40 20 Q0 60 40 20" stroke="#2B2118" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M190 -170 l12 30 l30 12 l-30 12 l-12 30 l-12 -30 l-30 -12 l30 -12z" fill="#FFD43B"/>'}</g></g>`,
  glass:()=>`<g transform="translate(800,1180)"><g data-a="bob2"><path d="M-70 -110 h140 l-16 200 h-108z" fill="#E7F5FF" stroke="#74C0FC" stroke-width="8"/><path d="M-60 -40 h120 l-10 125 h-100z" fill="#A5D8FF"/></g></g>`,
  apples:(o)=>[...Array(o.n||2)].map((_,i)=>`<g transform="translate(${760+i*150},1640)"><g data-a="bob2"><circle r="60" fill="#FA5252"/><path d="M0 -60 q6 -30 20 -40" stroke="#5C3D2E" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M14 -80 q40 -20 50 10 q-34 10 -50 -10z" fill="#51CF66"/><ellipse cx="-22" cy="-20" rx="12" ry="18" fill="#fff" opacity=".5"/></g></g>`).join(''),
  giveapple:()=>`<g transform="translate(910,1640)"><g data-a="give"><circle r="60" fill="#FA5252"/><path d="M0 -60 q6 -30 20 -40" stroke="#5C3D2E" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M14 -80 q40 -20 50 10 q-34 10 -50 -10z" fill="#51CF66"/></g></g>`,
  table:()=>`<g data-front="1"><rect x="80" y="1560" width="920" height="60" rx="20" fill="#C98B54"/><rect x="140" y="1620" width="40" height="300" fill="#A9713F"/><rect x="900" y="1620" width="40" height="300" fill="#A9713F"/>
   <ellipse cx="400" cy="1540" rx="150" ry="40" fill="#fff" stroke="#DEE2E6" stroke-width="6"/><ellipse cx="400" cy="1520" rx="90" ry="40" fill="#FFF9DB"/><circle cx="460" cy="1505" r="22" fill="#51CF66"/>
   <circle cx="760" cy="1510" r="40" fill="#FA5252"/><circle cx="830" cy="1520" r="32" fill="#FFD43B"/><rect x="600" y="1430" width="60" height="110" rx="10" fill="#E7F5FF" stroke="#74C0FC" stroke-width="6"/></g>`,
  moonwin:()=>`<g transform="translate(640,300)"><rect width="360" height="380" rx="24" fill="#1E2259" stroke="#C98B54" stroke-width="18"/><circle cx="250" cy="110" r="60" fill="#FFF3B0"/><circle cx="275" cy="95" r="55" fill="#1E2259"/>
   ${[[60,80],[140,180],[80,290],[300,300],[200,60]].map(([x,y],i)=>`<g transform="translate(${x},${y})"><g data-a="twinkle" data-i="${i}"><path d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4z" fill="#FFF3B0"/></g></g>`).join('')}<path d="M180 0 v380 M0 190 h360" stroke="#C98B54" stroke-width="10"/></g>`,
  toys:()=>`<g transform="translate(200,1700)"><circle r="60" fill="#4FB3FF"/><path d="M-60 0 h120 M0 -60 v120" stroke="#fff" stroke-width="10"/></g><g transform="translate(860,1690)"><rect x="-60" y="-60" width="120" height="120" rx="14" fill="#FFB547"/><text y="28" font-size="80" fill="#fff" text-anchor="middle">A</text></g>`,
  tobox:()=>`<g transform="translate(860,1640)"><rect x="-130" y="-20" width="260" height="170" rx="20" fill="#A9713F"/><rect x="-140" y="-40" width="280" height="40" rx="12" fill="#C98B54"/></g>
   ${[['#4FB3FF','c',0],['#FFB547','s',1],['#FF7A7A','c',2]].map(([c,s,i])=>`<g data-a="tobox" data-i="${i}" data-sx="${180+i*120}" data-sy="1720">${s==='c'?`<circle r="44" fill="${c}"/>`:`<rect x="-42" y="-42" width="84" height="84" rx="10" fill="${c}"/>`}</g>`).join('')}`,
  bed:()=>`<g data-front="1"><rect x="60" y="1580" width="960" height="200" rx="30" fill="#8C6BD6"/><rect x="60" y="1500" width="40" height="320" rx="16" fill="#A9713F"/><rect x="980" y="1460" width="40" height="360" rx="16" fill="#A9713F"/><path d="M120 1580 Q540 1500 960 1580 v120 h-840z" fill="#B197FC"/>${[0,1,2,3,4].map(i=>`<circle cx="${220+i*160}" cy="1640" r="14" fill="#fff" opacity=".6"/>`).join('')}</g>`,
  zzz:()=>[0,1,2].map(i=>`<g transform="translate(${700+i*70},${1150-i*90})"><g data-a="rise" data-i="${i}"><text font-size="${60+i*20}" fill="#fff">Z</text></g></g>`).join(''),
  tetes:o=>tetes(o), card:o=>card(o),
  step:o=>`<g data-a="popin"><g transform="translate(540,700)"><rect x="-430" y="-110" width="860" height="200" rx="50" fill="#fff" opacity=".95" stroke="#4FB3FF" stroke-width="8"/><circle cx="-330" cy="-10" r="70" fill="#4FB3FF"/><text x="-330" y="18" font-size="${o.n.length>2?50:70}" fill="#fff" text-anchor="middle">${o.n}</text><text x="70" y="10" font-size="${o.t.length>24?44:54}" fill="#2B2118" text-anchor="middle">${o.t}</text></g></g>`
 };
 // ---------- Susun adegan ----------
 function sceneSVG(sc){
  let back='', front='';
  for(const p of sc.props){ const o=typeof p==='string'?{k:p}:p; const s=P[o.k](o); if(/data-front/.test(s)) front+=s; else back+=s; }
  return bg(sc.bg)+back+tunas(sc.tunas||{})+front;
 }
 function animate(root, t, talking){
  root.querySelectorAll('[data-a]').forEach(el=>{
   const a=el.dataset.a, i=+(el.dataset.i||0);
   switch(a){
    case 'bob': el.setAttribute('transform',`translate(0,${(Math.sin(t*3)*8).toFixed(1)})`); break;
    case 'bob2': el.setAttribute('transform',`translate(0,${(Math.sin(t*3+1)*6).toFixed(1)})`); break;
    case 'hop': el.setAttribute('transform',`translate(0,${(-Math.abs(Math.sin(t*3.2))*40).toFixed(1)})`); break;
    case 'breathe': el.setAttribute('transform',`translate(0,${(Math.sin(t*1.5)*4).toFixed(1)}) scale(1,${(1+Math.sin(t*1.5)*.015).toFixed(3)})`); break;
    case 'leafL': el.setAttribute('transform',`rotate(${(Math.sin(t*2.2)*8).toFixed(1)})`); break;
    case 'leafR': el.setAttribute('transform',`rotate(${(-Math.sin(t*2.2+1)*8).toFixed(1)})`); break;
    case 'blink': { const b=(t%3.1)<.12?.1:1; el.setAttribute('transform',`translate(0,${(1-b)*10}) scale(1,${b})`); break; }
    case 'wave': el.setAttribute('transform',`rotate(${(-120+Math.sin(t*9)*22).toFixed(1)},150,40)`); break;
    case 'brush': el.setAttribute('transform',`rotate(-95,150,40) translate(${(Math.sin(t*14)*16).toFixed(1)},0)`); break;
    case 'eat': el.setAttribute('transform',`rotate(${(-70-Math.max(0,Math.sin(t*3))*30).toFixed(1)},150,40)`); break;
    case 'give': if(el.querySelector('circle')) el.setAttribute('transform',`translate(${(-560*seg(t,.4,2.2)).toFixed(1)},${(-Math.sin(Math.PI*cl((t-.4)/1.8))*180).toFixed(1)})`); else el.setAttribute('transform',`rotate(${(-60*seg(t,0,.6)).toFixed(1)},150,40)`); break;
    case 'scrub': el.setAttribute('transform',`translate(${(Math.sin(t*10)*14).toFixed(1)},${(Math.cos(t*10)*6).toFixed(1)})`); break;
    case 'spin': el.setAttribute('transform',`rotate(${(t*12)%360})`); break;
    case 'drift': el.setAttribute('transform',`translate(${(Math.sin(t*.8)*24).toFixed(1)},0)`); break;
    case 'drop': { const y=((+el.dataset.o*2200+t*+el.dataset.v)%1500)+200; el.setAttribute('transform',`translate(${el.dataset.x},${y.toFixed(0)})`); break; }
    case 'reveal': el.setAttribute('width',(1080*seg(t,.3,2.8)).toFixed(0)); break;
    case 'beam': el.setAttribute('x2',(-430+320*seg(t,.5,2)).toFixed(0)); break;
    case 'spread': { const sp=seg(t,2,4.5), an=(-26+i*9)*Math.PI/180; el.setAttribute('x2',(40+Math.cos(an)*400*sp).toFixed(1)); el.setAttribute('y2',(40+i*6-Math.sin(an)*400*sp).toFixed(1)); el.setAttribute('opacity',sp); break; }
    case 'popseq': { const s=seg(t,1+i*.9,1.5+i*.9); el.setAttribute('transform',`scale(${(s*(1+.06*Math.sin(t*5+i))).toFixed(3)})`); el.setAttribute('opacity',s); break; }
    case 'popin': { const s=seg(t,.1,.6); el.setAttribute('transform',`translate(${540*(1-s)},${700*(1-s)}) scale(${s.toFixed(3)})`); el.setAttribute('opacity',s); break; }
    case 'twinkle': { const k=.6+.4*Math.sin(t*4+i*1.7); el.setAttribute('transform',`scale(${k.toFixed(2)}) rotate(${(t*30+i*20)%360})`); el.setAttribute('opacity',k); break; }
    case 'rise': { const p=((t*.35+i*.13)%1); el.setAttribute('transform',`translate(${(Math.sin(t*2+i)*20).toFixed(1)},${(-p*700).toFixed(0)})`); el.setAttribute('opacity',(1-p).toFixed(2)); break; }
    case 'flow': el.setAttribute('stroke-dashoffset',(-t*240%64).toFixed(0)); break;
    case 'tobox': { const s=seg(t,1+i*1.1,1.9+i*1.1), sx=+el.dataset.sx, sy=+el.dataset.sy; const x=sx+(860-sx)*s, y=sy+(1620-sy)*s - Math.sin(Math.PI*s)*260; el.setAttribute('transform',`translate(${x.toFixed(0)},${y.toFixed(0)}) scale(${(1-.3*s).toFixed(2)})`); el.setAttribute('opacity',s>.98?0:1); break; }
   }
  });
  const m=root.querySelector('[data-mouth]');
  if(m){ const open=talking && (Math.floor(t*7)%2===0); m.setAttribute('d', open?'M-30 80 Q0 140 30 80 Q0 70 -30 80Z':m.dataset.d0); m.setAttribute('fill', open?'#E8554E':m.dataset.f0); }
 }
 // Kapsi
 function caption(text){
  if(!text) return '';
  const words=text.split(' '); const lines=['']; for(const w of words){ if((lines[lines.length-1]+' '+w).trim().length>26) lines.push(w); else lines[lines.length-1]=(lines[lines.length-1]+' '+w).trim(); }
  const h=70+lines.length*76;
  return `<rect x="60" y="90" width="960" height="${h}" rx="44" fill="#fff" opacity=".94"/>`+lines.map((l,i)=>`<text x="540" y="${170+i*76}" font-size="60" fill="#2B2118" text-anchor="middle">${l}</text>`).join('');
 }
 // Lini waktu untuk video (durasi per kalimat)
 const lineDur = s => 1.2 + s.length*0.075;
 function timeline(ep){
  const L=[]; let t=0;
  ep.scenes.forEach((sc,si)=>{ t+=.4; sc.lines.forEach((ln,li)=>{ const d=lineDur(ln); L.push({si,li,start:t,dur:d,text:ln}); t+=d+.35; }); t+=.6; L[L.length-1].sceneEnd=t; });
  return {items:L, total:t+1.5};
 }
 // ---------- Pemutar di aplikasi ----------
 let st=null;
 function play(svg, capEl, ep, onDone, onScene, start){
  stop(); st={svg,ep,si:start||0,li:0,t0:performance.now(),talk:false,raf:0,alive:true,onDone,onScene};
  const showScene=()=>{ const sc=ep.scenes[st.si]; svg.innerHTML=`<g id="cerS">${sceneSVG(sc)}</g><g id="cerC"></g>`; st.t0=performance.now(); onScene&&onScene(st.si); sayLine(); };
  const sayLine=()=>{ if(!st||!st.alive) return; const sc=ep.scenes[st.si]; const ln=sc.lines[st.li];
   svg.querySelector('#cerC').innerHTML=caption(ln); st.talk=true; const t1=performance.now(), me=st;
   say([ln], ()=>{ if(st!==me||!st.alive) return; st.talk=false;
    const wait=Math.max(450, lineDur(ln)*1000-(performance.now()-t1));
    setTimeout(()=>{ if(st!==me||!st.alive) return; next(); }, wait); }); };
  const next=()=>{ const sc=ep.scenes[st.si];
   if(st.li<sc.lines.length-1){ st.li++; sayLine(); }
   else if(st.si<ep.scenes.length-1){ st.si++; st.li=0; const me=st; setTimeout(()=>{ if(st===me&&me.alive) showScene(); },500); }
   else { st.talk=false; svg.querySelector('#cerC').innerHTML=''; onDone&&onDone(); } };
  st.next=next; st.show=showScene; st.sayLine=sayLine;
  const loop=()=>{ if(!st||!st.alive) return; animate(svg.querySelector('#cerS')||svg,(performance.now()-st.t0)/1000,st.talk); st.raf=requestAnimationFrame(loop); };
  showScene(); loop();
 }
 function stop(){ if(st){ st.alive=false; cancelAnimationFrame(st.raf); } st=null; }
 function jump(d){ if(!st) return; const n=st.si+d; if(n<0||n>=st.ep.scenes.length) return; hush(); const o=st; o.alive=false; cancelAnimationFrame(o.raf); play(o.svg,null,o.ep,o.onDone,o.onScene,n); }
 function replay(){ if(!st) return; jump(0); }
 // ---------- Render bingkai (video) ----------
 let fcache={ep:-1,si:-1};
 function frame(svg, epi, t){
  const ep=CER_EPS[epi]; const tl=timeline(ep);
  let si=0; for(const x of tl.items){ if(x.sceneEnd!==undefined){ if(t<x.sceneEnd){ si=x.si; break; } si=Math.min(x.si+1,ep.scenes.length-1); } }
  if(fcache.ep!==epi||fcache.si!==si){ svg.innerHTML=`<g id="cerS">${sceneSVG(ep.scenes[si])}</g><g id="cerC"></g>`; fcache={ep:epi,si,cap:null}; }
  const line=tl.items.find(x=>x.si===si && t>=x.start-.15 && t<x.start+x.dur+.3);
  const capText=line?line.text:'';
  if(fcache.cap!==capText){ svg.querySelector('#cerC').innerHTML=caption(capText); fcache.cap=capText; }
  const talking=!!tl.items.find(x=>x.si===si && t>=x.start && t<x.start+x.dur);
  const s0=si===0?0:(tl.items.filter(x=>x.sceneEnd!==undefined)[si-1]||{}).sceneEnd||0;
  animate(svg.querySelector('#cerS'), t-s0, talking);
  return tl.total;
 }
 return {play, stop, jump, replay, frame, timeline, sceneSVG, animate, caption, tunas};
})();
