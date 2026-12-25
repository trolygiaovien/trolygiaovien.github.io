/* TRÒ CHƠI 2.0 – nâng cấp Đấu trường & Rung chuông vàng:
   giao diện mới (màu sắc, hiệu ứng, linh vật, pháo hoa), câu hỏi vàng, chuỗi combo,
   quyền trợ giúp (50:50, +10 giây, đổi câu, nhân đôi, khiên), kho câu "Tư duy nhanh",
   Rung chuông vàng 5 vòng (Khởi động · Nhìn hình đoán ý · Giải mã · Một câu nhiều cách · Về đích),
   rương quà hằng ngày. Dùng chung cho mọi loại tài khoản. */
(function(){'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const es=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ST=window.store||{get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const GG=()=>{try{return window.dtxG&&window.dtxG()}catch(e){return null}};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const tron=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const homNay=()=>{const t=new Date();return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()};

/* ---------- kim cương: dùng chung ví với Đấu trường ---------- */
const khoaHS=()=>{try{const c=window.conDangChon&&conDangChon();return c&&c.i!=null?'c'+c.i:'me'}catch(e){return 'me'}};
function viKC(){const all=ST.get('dtTT',{})||{};return (all[khoaHS()]||{}).kc||0}
function congKC(n){const all=ST.get('dtTT',{})||{},k=khoaHS(),d=all[k]||{};d.kc=Math.max(0,(d.kc||0)+n);all[k]=d;ST.set('dtTT',all);try{window.dtxSanh&&window.dtxSanh()}catch(e){}veVi();return d.kc}

/* ---------- âm thanh ---------- */
function tone(f,d,t,v,w){try{window.gTone&&gTone(f,d,t,v,w)}catch(e){}}
const SND={
 combo:()=>{tone(660,.1,'square',.12);tone(880,.1,'square',.12,.08);tone(1320,.18,'square',.12,.16)},
 vang:()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,.22,'triangle',.18,i*.07))},
 tro:()=>{tone(990,.08,'sine',.2);tone(1480,.14,'sine',.18,.06)},
 vong:()=>{[392,523,659,784].forEach((f,i)=>tone(f,.3,'sawtooth',.08,i*.12));tone(1047,.6,'triangle',.18,.5)},
 ruong:()=>{[784,988,1175,1568].forEach((f,i)=>tone(f,.2,'triangle',.2,i*.09))}
};

/* ---------- CSS ---------- */
const CSS=`
@keyframes x2bg{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes x2pop{0%{transform:scale(.6) translateY(20px);opacity:0}70%{transform:scale(1.04)}100%{transform:none;opacity:1}}
@keyframes x2in{0%{transform:translateY(30px) scale(.9);opacity:0}100%{transform:none;opacity:1}}
@keyframes x2shake{0%,100%{transform:none}20%{transform:translateX(-10px)}40%{transform:translateX(9px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}}
@keyframes x2glow{0%,100%{box-shadow:0 0 0 0 rgba(255,214,0,.7)}50%{box-shadow:0 0 30px 8px rgba(255,214,0,.55)}}
@keyframes x2float{0%{transform:translateY(0) rotate(0)}50%{transform:translateY(-14px) rotate(6deg)}100%{transform:translateY(0) rotate(0)}}
@keyframes x2up{0%{transform:translateY(0) scale(.8);opacity:0}15%{opacity:1;transform:translateY(-10px) scale(1.15)}100%{transform:translateY(-90px) scale(1);opacity:0}}
@keyframes x2pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@keyframes x2wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}
@keyframes x2bub{0%{transform:translateY(110vh) scale(.6);opacity:0}10%{opacity:.5}100%{transform:translateY(-20vh) scale(1.1);opacity:0}}
html body #game.x2{background:linear-gradient(-45deg,#3b1d8f,#6a2bd1,#1f6fe0,#0fb5ae)!important;background-size:400% 400%!important;animation:x2bg 18s ease infinite;overflow:hidden}
html body #game.x2.rcv{background:linear-gradient(-45deg,#14284b,#1f4f86,#7a4ea8,#c9902f)!important;background-size:400% 400%!important}
html body #game.x2 .x2-bubs{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}
html body #game.x2 .x2-bubs i{position:absolute;bottom:0;font-style:normal;font-size:28px;opacity:0;animation:x2bub linear infinite}
html body #game.x2>*:not(.x2-bubs):not(#rcv-thang):not(.gbxh){position:relative;z-index:1}
html body #game.x2 #gm-q{background:rgba(255,255,255,.96);color:#1e1b4b!important;border-radius:22px;padding:22px 26px;box-shadow:0 14px 40px rgba(0,0,0,.28);animation:x2pop .45s ease both;text-shadow:none!important}
html body #game.x2 #gm-q .dt-dem,html body #game.x2 #gm-q .rcv-win,html body #game.x2 #gm-q .dt-ket{color:#1e1b4b}
html body #game.x2 #gm-q.x2-vangq{background:linear-gradient(135deg,#fff8d6,#ffe27a);animation:x2pop .45s ease both,x2glow 1.6s ease-in-out infinite}
html body #game.x2 .x2-h{display:block;text-align:center;font-size:clamp(46px,8vw,96px);line-height:1.25;margin:2px 0 10px;letter-spacing:4px;animation:x2float 3s ease-in-out infinite}
html body #game.x2 .x2-tag{display:inline-block;font-size:.42em;font-weight:900;padding:4px 12px;border-radius:999px;margin:0 0 8px;color:#fff;background:#7c3aed;vertical-align:middle;letter-spacing:.5px}
html body #game.x2 .x2-tag.v{background:linear-gradient(135deg,#f59e0b,#eab308);color:#3b2600}
html body #game.x2.x2.x2 .go{gap:14px!important}
html body #game.x2.x2.x2 .go div{border:0!important;color:#fff!important;border-radius:18px!important;box-shadow:0 6px 0 rgba(0,0,0,.25)!important;transition:transform .15s,opacity .25s,filter .25s!important;animation:x2in .4s ease both;font-weight:800;position:relative;padding-left:64px!important}
html body #game.x2.x2.x2 .go div:nth-child(1){background:#e21b3c!important;animation-delay:.05s}html body #game.x2.x2.x2 .go div:nth-child(2){background:#1368ce!important;animation-delay:.12s}
html body #game.x2.x2.x2 .go div:nth-child(3){background:#d89e00!important;animation-delay:.19s}html body #game.x2.x2.x2 .go div:nth-child(4){background:#26890c!important;animation-delay:.26s}
html body #game.x2.x2.x2 .go div::before{position:absolute;left:18px;top:50%;transform:translateY(-50%);font-size:30px;opacity:.95}
html body #game.x2.x2.x2 .go div:nth-child(1)::before{content:'▲'}html body #game.x2.x2.x2 .go div:nth-child(2)::before{content:'◆'}html body #game.x2.x2.x2 .go div:nth-child(3)::before{content:'●'}html body #game.x2.x2.x2 .go div:nth-child(4)::before{content:'■'}
html body #game.x2.x2.x2 .go div .lt{opacity:.75}
html body #game.x2.x2.x2 .go:not(.locked) div:hover{transform:translateY(-4px) scale(1.02);filter:brightness(1.08)}
html body #game.x2.x2.x2 .go div.sel{outline:5px solid #fff!important;transform:scale(1.03)}
html body #game.x2.x2.x2 .go.locked div:not(.ok):not(.wrong):not(.sel){opacity:.35;filter:grayscale(.5)}
html body #game.x2.x2.x2 .go div.ok{background:#16a34a!important;outline:5px solid #bbf7d0!important;transform:scale(1.04);opacity:1!important}
html body #game.x2.x2.x2 .go div.ok::after{content:'✔';position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:34px}
html body #game.x2.x2.x2 .go div.wrong{background:#7f1d1d!important;animation:x2shake .5s;opacity:1!important}
html body #game.x2.x2.x2 .go div.wrong::after{content:'✖';position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:30px}
html body #game.x2.x2.x2 .go div.x2-an{visibility:hidden}
html body #game.x2.x2.x2 .go div.x2-mo{grid-column:1/-1;background:rgba(255,255,255,.16)!important;border:3px dashed rgba(255,255,255,.75)!important;padding:20px!important;font-size:24px;text-align:center;box-shadow:none!important;cursor:default}
html body #game.x2.x2.x2 .go div.x2-mo small{font-size:17px;font-weight:600}
html body #game.x2.x2.x2 .go div.x2-mo::before{content:''!important}
html body #game.x2 .gkq{border-radius:18px!important;animation:x2pop .35s ease both}
html body #game.x2 .gh{align-items:center}
#x2-bar{height:12px;border-radius:999px;background:rgba(255,255,255,.22);overflow:hidden;margin:6px 0 10px;position:relative;z-index:1}
#x2-bar span{display:block;height:100%;width:100%;background:linear-gradient(90deg,#22c55e,#facc15,#ef4444);background-size:300% 100%;transition:width .25s linear;border-radius:999px}
#x2-bar.gap span{animation:x2pulse .5s infinite}
#x2-combo{position:fixed;top:78px;left:50%;transform:translateX(-50%);z-index:60;font-weight:900;font-size:26px;color:#fff;background:linear-gradient(135deg,#f97316,#dc2626);padding:6px 18px;border-radius:999px;box-shadow:0 6px 20px rgba(220,38,38,.5);display:none}
#x2-combo.on{display:block;animation:x2pulse .8s ease-in-out infinite}
#x2-up{position:fixed;z-index:70;font-weight:900;font-size:40px;color:#fde047;text-shadow:0 3px 0 #92400e,0 0 18px rgba(0,0,0,.4);pointer-events:none;animation:x2up 1.2s ease-out forwards}
#x2-masc{position:fixed;right:16px;bottom:14px;z-index:58;display:flex;flex-direction:row-reverse;align-items:flex-end;gap:8px;pointer-events:none}
#x2-masc .av{font-size:64px;animation:x2float 2.6s ease-in-out infinite;filter:drop-shadow(0 6px 10px rgba(0,0,0,.3))}
#x2-masc .bb{background:#fff;color:#312e81;font-weight:800;border-radius:16px 16px 4px 16px;padding:8px 12px;max-width:220px;box-shadow:0 6px 18px rgba(0,0,0,.25);opacity:0;transform:scale(.8);transition:.25s}
#x2-masc .bb.on{opacity:1;transform:none}
#x2-help{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 0;position:relative;z-index:2}
#x2-help button{border:0;border-radius:14px;padding:8px 12px;font-weight:800;font-size:15px;cursor:pointer;background:rgba(255,255,255,.92);color:#3b0764;box-shadow:0 4px 0 rgba(0,0,0,.25);display:flex;align-items:center;gap:6px}
#x2-help button:hover{transform:translateY(-2px)}
#x2-help button small{font-weight:700;color:#6d28d9;background:#ede9fe;border-radius:999px;padding:1px 7px;font-size:12px}
#x2-help button[disabled]{opacity:.4;cursor:not-allowed;transform:none}
#x2-help .vi{color:#fff;font-weight:800;align-self:center;margin-left:auto;background:rgba(0,0,0,.2);padding:6px 12px;border-radius:999px}
#x2-vong{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(30,27,75,.85),rgba(10,10,30,.96));color:#fff;text-align:center}
#x2-vong .k{animation:x2pop .6s ease both}#x2-vong .ic{font-size:110px;animation:x2wob 1s ease-in-out infinite}
#x2-vong h1{font-size:clamp(34px,6vw,64px);margin:8px 0;background:linear-gradient(90deg,#fde047,#fb923c,#f472b6);-webkit-background-clip:text;background-clip:text;color:transparent}
#x2-vong p{font-size:22px;opacity:.9;max-width:760px;margin:0 auto}
#x2-cf{position:fixed;inset:0;pointer-events:none;z-index:90}
/* ---- sảnh ---- */
#t-dt .dt-hero,#t-tc .rcv-hero{background-size:300% 300%!important;animation:x2bg 14s ease infinite;position:relative;overflow:hidden}
#t-dt .dt-hero{background-image:linear-gradient(-45deg,#4c1d95,#7c3aed,#2563eb,#0d9488)!important;color:#fff}
#t-dt .dt-hero h2,#t-dt .dt-hero p{color:#fff!important}
#t-dt .dt-cup,#t-tc .rcv-hero .chuong{animation:x2float 2.8s ease-in-out infinite}
.x2-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin:10px 0}
.x2-card{border-radius:18px;padding:12px 14px;color:#fff;cursor:pointer;border:0;text-align:left;display:flex;gap:12px;align-items:center;box-shadow:0 8px 20px rgba(0,0,0,.12);transition:transform .15s}
.x2-card:hover{transform:translateY(-3px)}
.x2-card .ic{font-size:40px}.x2-card b{display:block;font-size:17px}.x2-card small{opacity:.92}
.x2-card.ruong{background:linear-gradient(135deg,#f59e0b,#ef4444)}.x2-card.ruong.co .ic{animation:x2wob .9s ease-in-out infinite}
.x2-card.tro{background:linear-gradient(135deg,#8b5cf6,#6366f1)}.x2-card.lop{background:linear-gradient(135deg,#10b981,#0ea5e9)}
.x2-loai{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}
.x2-loai>span{font-weight:700;min-width:96px}
.x2-loai button{border:2px solid #ddd6fe;background:#faf5ff;border-radius:999px;padding:7px 14px;font-weight:800;cursor:pointer;color:#4c1d95}
.x2-loai button.on{background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff;border-color:transparent;box-shadow:0 4px 12px rgba(124,58,237,.35)}
.x2-the{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin:8px 0 10px}
.x2-the button{text-align:left;border:2px solid #e2e8f0;background:#fff;border-radius:16px;padding:12px 14px;cursor:pointer}
.x2-the button.on{border-color:#f59e0b;background:#fffbeb;box-shadow:0 0 0 3px rgba(245,158,11,.25)}
.x2-the b{display:block;font-size:16px;color:#7c2d12}.x2-the small{color:#64748b}
#x2-modal{position:fixed;inset:0;z-index:100;background:rgba(15,10,40,.7);display:flex;align-items:center;justify-content:center}
#x2-modal .bx{background:#fff;border-radius:24px;padding:24px 26px;max-width:520px;width:92%;text-align:center;animation:x2pop .4s ease both}
#x2-modal .big{font-size:96px;animation:x2wob .8s ease-in-out infinite}
#x2-modal h2{margin:6px 0;color:#7c2d12}
#x2-modal table{width:100%;border-collapse:collapse;margin:10px 0;text-align:left}#x2-modal td{padding:6px;border-bottom:1px solid #eee}
#t-dt [id*="go"].btn,#t-dt .dt-go,#g-go{animation:x2pulse 1.8s ease-in-out infinite}
`;
function napCSS(){if($('#x2-css'))return;const s=document.createElement('style');s.id='x2-css';s.textContent=CSS;document.head.appendChild(s)}

/* ---------- kho câu Tư duy nhanh ---------- */
const TD={};/* lop -> {mon:[items]} */
const DANG={td:'🧠 Tư duy nhanh',ma:'🔐 Giải mã',hinh:'👀 Nhìn hình đoán ý',mo:'💡 Một câu nhiều cách'};
function napTD(lop){lop=+lop;if(!lop||TD[lop])return;TD[lop]='…';
 fetch('tuduy/lop-'+lop+'.json?v=1').then(r=>r.ok?r.json():{}).then(j=>{TD[lop]=j||{}}).catch(()=>{TD[lop]={}})}
function monTD(lop,mon){const d=TD[+lop];if(!d||d==='…')return null;const k=Object.keys(d).find(x=>x===mon)||Object.keys(d).find(x=>mon&&(x.includes(mon)||mon.includes(x)));return {mon:k?d[k]:[],vui:d['Đố vui tư duy']||[]}}
function itemTD(r){/* r=[loai,q,h,a,[n],g] */const [l,q,h,a,n,g]=r;const it={q,right:a,_td:l,_h:h||'',giai:g||''};
 if(l==='mo'){it.mc=[];it._mo=1;it._goiY=a}else it.mc=tron([a,...(n||[])]);return it}
function layTD(lop,mon,loai,so){const m=monTD(lop,mon);if(!m)return [];let ds=m.mon.filter(r=>loai.includes(r[0]));
 if(ds.length<so)ds=ds.concat(m.vui.filter(r=>loai.includes(r[0])));return tron(ds).slice(0,so).map(itemTD)}
const LOAI=()=>ST.get('x2Loai','bai');
/* câu trò chơi phải tự đủ dữ kiện: bỏ câu nhắc tới hình/bảng/đoạn văn mà không kèm theo, câu "nhìn hình" thiếu hình */
const THIEU=/(hình|tranh|ảnh|bảng|biểu đồ|sơ đồ|lược đồ|bản đồ)\s*(bên|dưới|sau|trên|đã cho)|(đoạn văn|đoạn thơ|đoạn trích|bài thơ|câu chuyện|văn bản|bài đọc|bài hát)\s*(trên|này|đó|vừa đọc|vừa nghe)|^trong bài (đọc|văn mẫu)|@img/i;
function duNgCanh(it){if(!it||!it.q)return false;if(it._td==='hinh'&&!it._h)return false;if(it.img||it._h)return true;const q=String(it.q);if(/[«“"][^»”"]{40,}/.test(q)||(q.indexOf('\n')>=0&&q.length>150))return true;return !THIEU.test(q)}

/* ---------- linh vật, combo, pháo hoa ---------- */
const KHEN=['Tuyệt vời! 🎉','Siêu quá!','Chính xác luôn!','Giỏi lắm!','Nhanh như chớp ⚡','Đỉnh của chóp!','Quá xuất sắc!'];
const VIEN=['Không sao, cố lên! 💪','Câu sau chắc chắn đúng!','Bình tĩnh nhé!','Sai là để học thêm 😊'];
const LV=['🦉','🐯','🐼','🦊','🐬','🦄','🐲'];
function masc(txt){let m=$('#x2-masc');if(!m){m=document.createElement('div');m.id='x2-masc';m.innerHTML=`<div class="av">${rnd(LV)}</div><div class="bb"></div>`;document.body.appendChild(m)}
 const bb=m.querySelector('.bb');bb.textContent=txt;bb.classList.add('on');clearTimeout(masc.t);masc.t=setTimeout(()=>bb.classList.remove('on'),1800)}
function bayDiem(txt,el){const d=document.createElement('div');d.id='x2-up';d.textContent=txt;const r=(el||$('#gm-q')||document.body).getBoundingClientRect();d.style.left=(r.left+r.width/2-40)+'px';d.style.top=(r.top+10)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),1300)}
function combo(n){const c=$('#x2-combo')||(()=>{const e=document.createElement('div');e.id='x2-combo';document.body.appendChild(e);return e})();
 if(n>=3){c.textContent='🔥 COMBO ×'+n;c.classList.add('on');if(n===3||n%5===0)SND.combo()}else c.classList.remove('on')}
function phao(lon){let cv=$('#x2-cf');if(!cv){cv=document.createElement('canvas');cv.id='x2-cf';document.body.appendChild(cv)}
 const W=cv.width=innerWidth,H=cv.height=innerHeight,c=cv.getContext('2d'),M=['#f43f5e','#f59e0b','#22c55e','#3b82f6','#a855f7','#facc15','#ec4899'];
 const P=[];const n=lon?220:70;for(let i=0;i<n;i++){const x=lon?Math.random()*W:W/2,y=lon?-20:H*.45;P.push({x,y,vx:(Math.random()-.5)*(lon?6:16),vy:lon?Math.random()*3+2:-(Math.random()*12+4),r:Math.random()*6+4,c:rnd(M),a:Math.random()*6,s:Math.random()*.3-.15})}
 let t=0;cancelAnimationFrame(phao.f);(function f(){c.clearRect(0,0,W,H);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.25;p.vx*=.99;p.a+=p.s;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.fillStyle=p.c;c.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);c.restore()});t++;if(t<(lon?260:110))phao.f=requestAnimationFrame(f);else c.clearRect(0,0,W,H)})()}
function bong(){const g=$('#game');if(!g||g.querySelector('.x2-bubs'))return;const b=document.createElement('div');b.className='x2-bubs';
 const E=['⭐','✨','💡','📚','🎈','🔷','🔶','💎','🌟'];b.innerHTML=Array.from({length:14},(_,i)=>`<i style="left:${Math.random()*96}%;animation-duration:${10+Math.random()*12}s;animation-delay:${-Math.random()*20}s">${rnd(E)}</i>`).join('');g.prepend(b)}

/* ---------- thanh thời gian ---------- */
function veBar(){const G=GG(),g=$('#game');if(!G||!g||g.classList.contains('hide'))return;let b=$('#x2-bar');
 if(!b){b=document.createElement('div');b.id='x2-bar';b.innerHTML='<span></span>';const q=$('#gm-q');q&&q.parentNode.insertBefore(b,q)}
 let p=1;if(G.dtm){if(G.t0)p=Math.max(0,(G.T-(Date.now()-G.t0)/1000)/G.T)}else if(G.S){p=Math.max(0,(G.s||0)/G.S)}
 const cq=G.q&&G.q[G.i];if(cq&&cq._mo&&!G.dtm&&G.S)p=Math.max(0,(G.s||0)/G.S);
 b.firstChild.style.width=(p*100)+'%';b.firstChild.style.backgroundPosition=((1-p)*100)+'% 0';b.classList.toggle('gap',p<.2)}

/* ---------- trạng thái ván chơi ---------- */
let V=null;/* {dung, chuoi, tro:{}, x2:false, khien:false} */
const laRCV=()=>$('#game')&&$('#game').classList.contains('rcv');
const rcvLop=()=>laRCV()&&(($('#t-tc .rcv-mode .on')||{}).dataset||{}).m!=='canhan';
function moiVan(){V={chuoi:0,tro:{},x2:false,khien:false,vu:0};combo(0)}
function danhVang(G){if(!G||!G.q)return;const n=G.q.length;const k=Math.max(1,Math.round(n/6));const idx=tron([...Array(n).keys()].filter(i=>i>1)).slice(0,k);idx.forEach(i=>{if(G.q[i]&&!G.q[i]._mo)G.q[i]._vang=1})}

/* ---------- quyền trợ giúp ---------- */
const TRO=[['5050','✂️ 50:50',3],['gio','⏱ +10 giây',2],['doi','🔄 Đổi câu',3],['x2','✖️2 Nhân đôi',4],['khien','🛡 Khiên',5]];
function veVi(){const v=$('#x2-help .vi');if(v)v.textContent='💎 '+viKC();const s=$('#x2-vi-sanh');if(s)s.textContent=viKC()}
function veTro(){const g=$('#game');if(!g||g.classList.contains('hide')||!V)return;let h=$('#x2-help');
 if(!h){h=document.createElement('div');h.id='x2-help';const btns=g.querySelector('.btns');g.insertBefore(h,btns||null)}
 const G=GG();if(!G||(!G.dtm&&!G.S)){h.innerHTML='';return}const mienPhi=rcvLop();
 const ds=TRO.filter(([k])=>!(k==='x2'&&laRCV())&&!(k==='khien'&&(!laRCV()||mienPhi)));
 h.innerHTML=ds.map(([k,t,c])=>`<button type="button" data-tro="${k}" ${V.tro[k]?'disabled':''} title="${mienPhi?'Miễn phí 1 lần trong ván':'Dùng '+c+' kim cương · 1 lần/ván'}">${t} <small>${V.tro[k]?'đã dùng':mienPhi?'1 lần':c+'💎'}</small></button>`).join('')+(mienPhi?'<span class="vi">🎓 Trợ giúp cả lớp</span>':'<span class="vi">💎 '+viKC()+'</span>')}
function dungTro(k){const G=GG();if(!G||!V||V.tro[k])return;const q=G.q[G.i];if(!q)return;
 const daKhoa=G.dtm?G.lock:(G.locked||G.xong);if(daKhoa&&k!=='khien')return;
 if(q._mo&&(k==='5050'||k==='x2'))return masc('Câu mở không dùng được trợ giúp này');
 const c=(TRO.find(x=>x[0]===k)||[])[2]||0;if(!rcvLop()){if(viKC()<c){masc('Cần '+c+' 💎 – mở Rương quà hoặc làm nhiệm vụ nhé!');return}congKC(-c)}
 V.tro[k]=1;SND.tro();
 if(k==='5050'){const ds=[...$('#gm-o').children];const sai=tron(ds.map((d,j)=>j).filter(j=>q.mc[j]!==q.right)).slice(0,Math.max(0,q.mc.length-2));sai.forEach(j=>ds[j]&&ds[j].classList.add('x2-an'));masc('Đã bỏ bớt 2 đáp án sai!')}
 else if(k==='gio'){if(G.dtm){G.T+=10}else{G.s=(G.s||0)+10;const t=$('#gm-t');if(t)t.textContent=G.s+' giây'}bayDiem('+10s');masc('Thêm 10 giây suy nghĩ!')}
 else if(k==='doi'){const du=thayCau(G);if(!du){V.tro[k]=0;if(!rcvLop())congKC(c);masc('Không còn câu dự phòng');return}masc('Đổi sang câu mới!')}
 else if(k==='x2'){V.x2=true;masc('Câu này đúng được nhân đôi!')}
 else if(k==='khien'){V.khien=true;masc('Khiên đã bật – sai 1 câu vẫn được thi tiếp!')}
 veTro()}
let DU=[];/* câu dự phòng của ván */
function thayCau(G){const co=new Set(G.q.map(x=>x.q));const cu=G.q[G.i];const i=DU.findIndex(x=>!co.has(x.q)&&(!!x._mo===!!cu._mo));if(i<0)return false;const moi=Object.assign({},DU.splice(i,1)[0]);if(cu._vong)moi._vong=cu._vong;G.q[G.i]=moi;
 if(G.dtm){G.lock=false;if(typeof window.dtMoCau==='function'){G.i--;window.dtMoCau()}else window.dtHienCau()}else window.gShow();return true}

/* ---------- Rung chuông vàng 5 vòng ---------- */
const VONG={kd:['🚀','Vòng 1 · Khởi động','Làm nóng với những câu hỏi bám sát bài học'],hinh:['👀','Vòng 2 · Nhìn hình đoán ý','Quan sát thật kĩ hình – đáp án nằm ngay trong hình!'],
 ma:['🔐','Vòng 3 · Giải mã','Sắp xếp, tìm quy luật, phá mật mã'],mo:['💡','Vòng 4 · Một câu nhiều cách','Câu hỏi mở – ghi càng nhiều ý đúng lên bảng con càng tốt'],vd:['🏁','Vòng 5 · Về đích','Những câu hỏi khó nhất – ai trụ vững sẽ rung chuông vàng!']};
const THE=()=>ST.get('x2The','co');
function xepVong(G){const n=G.q.length,lop=G.lop,mon=G.mon,coLop=rcvLop();if(n<8)return;
 const hinhKho=G.q.filter(x=>x.img);const goc=G.q.filter(x=>!x.img);
 const nh=Math.max(2,Math.round(n*.2)),nm=Math.max(2,Math.round(n*.2)),no=coLop?2:0;
 let H=layTD(lop,mon,['hinh'],nh);if(H.length<nh)H=H.concat(hinhKho.slice(0,nh-H.length));
 let M=layTD(lop,mon,['ma'],nm);let O=coLop?layTD(lop,mon,['mo'],no):[];
 const conLai=n-H.length-M.length-O.length;const kd=Math.ceil(conLai/2);
 const A=goc.slice(0,kd).map(x=>Object.assign(x,{_vong:'kd'})),B=goc.slice(kd,conLai).map(x=>Object.assign(x,{_vong:'vd'}));
 if(A.length+B.length<conLai){const bu=layTD(lop,mon,['td'],conLai-A.length-B.length).map(x=>Object.assign(x,{_vong:'vd'}));B.push(...bu)}
 G.q=[...A,...H.map(x=>Object.assign(x,{_vong:'hinh'})),...M.map(x=>Object.assign(x,{_vong:'ma'})),...O.map(x=>Object.assign(x,{_vong:'mo'})),...B];
 G.i=0}
function moVong(k,xong){const v=VONG[k];if(!v)return xong();let o=$('#x2-vong');if(o)o.remove();o=document.createElement('div');o.id='x2-vong';
 o.innerHTML=`<div class="k"><div class="ic">${v[0]}</div><h1>${es(v[1])}</h1><p>${es(v[2])}</p></div>`;document.body.appendChild(o);SND.vong();
 const G=GG();try{clearInterval(G.t);G.t=null;speechSynthesis.cancel()}catch(e){}setTimeout(()=>{o.remove();xong()},2300)}

/* sắp lại thứ tự câu theo loại câu đã chọn (giữ câu đang hiện ở vị trí 0 nếu đã hiện) */
function xepLoai(G){const l=LOAI();if(l==='bai'||!G.q)return;const tdq=G.q.filter(x=>x._td),bq=G.q.filter(x=>!x._td);if(!tdq.length)return;
 if(l==='td')G.q=tdq.concat(bq);else{const a=[];while(tdq.length||bq.length){if(bq.length)a.push(bq.shift());if(tdq.length)a.push(tdq.shift())}G.q=a}}
/* ---------- 🎮 TRÒ CHƠI MIỄN PHÍ cho tài khoản hết hạn / chưa thanh toán: 5 trận mỗi ngày ---------- */
let MAXTC=+(ST.get('x2TCmax',5));if(!isFinite(MAXTC))MAXTC=5;
function laHetHan(){try{const nd=(typeof AU!=='undefined'&&AU&&AU.nd)||null;if(!nd||nd.khach||nd.vaiTro==='admin')return false;return !!(nd.hetHan||(nd.hanDung&&+nd.hanDung<Date.now()))}catch(e){return false}}
const ngayVN=()=>new Date(Date.now()+7*3600e3).toISOString().slice(0,10);
const khoaTC=()=>{let s='';try{s=AU.nd.sdt||''}catch(e){}return 'x2TC|'+s+'|'+ngayVN()};
const daTC=()=>+ST.get(khoaTC(),0)||0;
function urlKho(){try{return ((typeof CFG!=='undefined'&&CFG.KHO_URL)||'').replace(/\/+$/,'')}catch(e){return ''}}
function napTDcho(lop){napTD(lop);return new Promise(r=>{let k=0;const t=setInterval(()=>{if((TD[+lop]&&TD[+lop]!=='…')||++k>40){clearInterval(t);r()}},100)})}
function hetLuot(nd){moModal(`<div class="big">⏰</div><h2>Hết ${MAXTC} trận miễn phí hôm nay</h2><p style="font-size:18px">${es(nd||'Em đã thi đủ '+MAXTC+' trận hôm nay. Quay lại vào ngày mai, hoặc gia hạn để thi không giới hạn và dùng đầy đủ kho câu hỏi.')}</p><button type="button" class="btn" id="x2-gh" style="margin-top:6px">💳 Gia hạn ngay</button>`);const b=$('#x2-gh');if(b)b.onclick=()=>{const m=$('#x2-modal');m&&m.remove();document.body.classList.remove('hh-game');try{moGiaHan(true)}catch(e){}}}
async function cuaTC(lop,mon,n){/* trả về true nếu được thi trận này */
 const da=daTC();if(da>=MAXTC){hetLuot();return false}
 await napTDcho(lop);let ds=null,con=null;
 try{const u=urlKho();if(u){const r=await fetch(u+'/tc?m='+encodeURIComponent(mon)+'&l='+lop+'&n='+Math.max(20,Math.min(60,n||30)),{headers:{'x-tlgv-token':(AU&&AU.nd&&AU.nd.khoToken)||''}});const j=await r.json().catch(()=>({}));
  if(j&&j.loi==='HET_LUOT'){if(j.max!=null)MAXTC=+j.max;ST.set(khoaTC(),MAXTC);hetLuot(j.nd);veThanhTC();return false}if(j&&j.ok){ds=j.ds||[];con=j.con;if(j.max!=null&&isFinite(+j.max)){MAXTC=+j.max;ST.set('x2TCmax',MAXTC)}}}}catch(e){}
 window._x2TC=ds||[];ST.set(khoaTC(),con!=null?MAXTC-con:da+1);veThanhTC();
 if(!(ds&&ds.length)&&!(monTD(lop,mon)||{mon:[]}).mon.length&&!(monTD(lop,mon)||{vui:[]}).vui.length){alert('Chưa tải được câu hỏi. Kiểm tra kết nối mạng rồi thử lại.');return false}
 return true}
function veThanhTC(){if(!laHetHan())return;let b=$('#x2-tcbar');if(!b){b=document.createElement('div');b.id='x2-tcbar';b.className='card';b.style.cssText='border:2px solid #f59e0b;background:#fffbeb;margin-bottom:10px';const ds=['#t-dt','#t-tc'].map(s=>$(s)).filter(Boolean);ds.forEach((sec,i)=>{const c=i?b.cloneNode():b;c.id='x2-tcbar'+(i?'2':'');sec.insertBefore(c,sec.firstChild)})}
 const con=Math.max(0,MAXTC-daTC());$$('#x2-tcbar,#x2-tcbar2').forEach(x=>{x.innerHTML=`🎮 <b>Tài khoản đã hết hạn</b> – em vẫn được thi <b>Đấu trường</b> và <b>Rung chuông vàng</b> miễn phí <b>${MAXTC} trận mỗi ngày</b>. Hôm nay còn <b style="color:#c2410c;font-size:1.15em">${con}/${MAXTC}</b> trận. <button type="button" class="btn" data-x2="gh" style="margin-left:8px">💳 Gia hạn để dùng đầy đủ</button>`})}
function moTab(t){try{document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.t===t));document.querySelectorAll('main>section').forEach(x=>x.classList.toggle('hide',x.id!=='t-'+t));ST.set('tab',t)}catch(e){}}
function cheDoTroChoi(){document.body.classList.add('hh-game');const m=$('#gh-modal');m&&m.classList.add('hide');veThanhTC();moTab('dt');setTimeout(()=>{veSanh();veThanhTC()},400)}
function ganNutGH(){const m=$('#gh-modal');if(!m||m.classList.contains('hide')||!laHetHan())return;if($('#gh-game'))return;const ref=$('#gh-ctv')||$('#gh-out');if(!ref)return;
 const b=document.createElement('button');b.type='button';b.className='btn';b.id='gh-game';b.style.cssText='background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff';b.textContent='🎮 Thi Đấu trường / Rung chuông vàng miễn phí ('+MAXTC+' trận/ngày)';b.onclick=cheDoTroChoi;ref.parentNode.insertBefore(b,ref)}
(function(){const s=document.createElement('style');s.textContent=`body.hh-game #nav button[data-t]:not([data-t="dt"]):not([data-t="tc"]){display:none!important}body.hh-game section:not(#t-dt):not(#t-tc){display:none!important}`;document.head.appendChild(s)})();
setInterval(()=>{try{ganNutGH()}catch(e){}},800);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-x2="gh"]');if(b){document.body.classList.remove('hh-game');try{moGiaHan(true)}catch(_){}}},true);


/* ---------- QUẢN TRỊ: chỉnh số trận miễn phí mỗi ngày (mặc định + từng tài khoản) ---------- */
function laQT(){try{return typeof laAdmin==='function'?laAdmin():(AU&&AU.nd&&AU.nd.vaiTro==='admin')}catch(e){return false}}
async function qtTC(body){const el=$('#x2-qttc-kq');try{const j=await window.ccQT('tcmax',body||{});
  $('#x2-qttc-md').value=j.macDinh;el.innerHTML=j.ds.length?`<table style="width:100%;border-collapse:collapse;margin-top:8px"><tr><th style="text-align:left">Số điện thoại</th><th>Số trận/ngày</th><th>Đã thi hôm nay</th><th></th></tr>${j.ds.sort((a,b)=>a.sdt.localeCompare(b.sdt)).map(x=>`<tr><td>${es(x.sdt)}</td><td style="text-align:center"><b>${x.max}</b></td><td style="text-align:center">${x.daHomNay}</td><td><button type="button" class="btn sec" data-qttc-xoa="${es(x.sdt)}">Về mặc định</button></td></tr>`).join('')}</table>`:'<p class="note">Chưa có tài khoản nào được đặt riêng – tất cả dùng mức mặc định.</p>'}
 catch(e){el.innerHTML='<p class="note" style="color:#b91c1c">'+es(e.message)+'</p>'}}
function veQTTC(){if(!laQT())return;const sec=$('#t-qt');if(!sec||$('#x2-qttc'))return;const c=document.createElement('div');c.className='card';c.id='x2-qttc';
 c.innerHTML=`<h2>🎮 Lượt thi miễn phí Đấu trường & Rung chuông vàng</h2><p class="note">Áp dụng cho tài khoản <b>hết hạn hoặc chưa thanh toán</b>. Tài khoản còn hạn thi không giới hạn. Đặt 0 = không cho thi miễn phí.</p>
 <div class="row"><label>Mặc định cho mọi tài khoản (trận/ngày)<input id="x2-qttc-md" type="number" min="0" max="100" value="5"></label><button type="button" class="btn" id="x2-qttc-lmd">Lưu mặc định</button></div>
 <div class="row" style="margin-top:8px"><label>Số điện thoại tài khoản<input id="x2-qttc-sdt" type="tel" inputmode="numeric" placeholder="09xx xxx xxx"></label><label>Số trận/ngày<input id="x2-qttc-so" type="number" min="0" max="100" value="10"></label><button type="button" class="btn" id="x2-qttc-luu">Lưu cho tài khoản này</button></div>
 <div id="x2-qttc-kq"><p class="note">Đang tải…</p></div>`;
 const ds=sec.querySelectorAll(':scope>.card');(ds[1]||sec.lastChild)?sec.insertBefore(c,ds[1]?ds[1].nextSibling:null):sec.appendChild(c);
 $('#x2-qttc-lmd').onclick=()=>qtTC({lam:'dat',chung:1,max:$('#x2-qttc-md').value});
 $('#x2-qttc-luu').onclick=()=>{const sdt=$('#x2-qttc-sdt').value.trim();if(!sdt)return alert('Nhập số điện thoại.');qtTC({lam:'dat',sdt,max:$('#x2-qttc-so').value})};
 c.addEventListener('click',e=>{const b=e.target.closest('[data-qttc-xoa]');if(b)qtTC({lam:'dat',sdt:b.dataset.qttcXoa,max:''})});qtTC({})}
setInterval(()=>{try{const s=$('#t-qt');if(s&&!s.classList.contains('hide'))veQTTC()}catch(e){}},1000);

/* ---------- móc vào bộ máy trò chơi ---------- */
function trangTri(q){const G=GG();const gq=$('#gm-q');if(!gq||!q)return;gq.classList.toggle('x2-vangq',!!q._vang);gq.style.animation='none';void gq.offsetWidth;gq.style.animation='';
 let pre='';if(q._vang)pre+='<span class="x2-tag v">⭐ CÂU HỎI VÀNG · thưởng gấp đôi</span> ';if(q._td&&DANG[q._td])pre+=`<span class="x2-tag">${DANG[q._td]}</span>`;
 if(pre||q._h)gq.innerHTML=(pre?'<div>'+pre+'</div>':'')+(q._h?`<span class="x2-h">${es(q._h)}</span>`:'')+gq.innerHTML;
 if(q._mo){const o=$('#gm-o');if(o)o.innerHTML=`<div class="x2-mo">✍️ Các em ghi câu trả lời lên bảng con.<br><small>Hết giờ, giáo viên bấm <b>Hiện đáp án</b> để xem gợi ý và nhập số bạn bị loại.</small></div>`}
 const h=$('#x2-help');if(h)h.querySelectorAll('button').forEach(b=>{});veTro()}
function ketQua(dung,picked){const G=GG();if(!V||!G)return;const q=G.q[G.i]||{};
 if(q._mo)return;
 if(dung){V.chuoi++;combo(V.chuoi);masc(rnd(KHEN));phao(false);let them=0;
  if(q._vang){SND.vang();them++;if(!rcvLop()){congKC(1);bayDiem('⭐ +1💎')}}
  if(V.x2){them++;V.x2=false}
  if(G.dtm&&them){G.me.dung+=them;try{window.dtBxh()}catch(e){}bayDiem('+'+(1+them)+' câu')}
  else if(!q._vang)bayDiem(G.dtm?'+1':'✔')}
 else{if(V.chuoi>=3)masc('Mất chuỗi 🔥 '+V.chuoi+' – làm lại nào!');else masc(rnd(VIEN));V.chuoi=0;V.x2=false;combo(0)}}
function boc(){const need=['gShow','gReveal','gTaoPool','gStart','gExit','dtHienCau','dtTraLoi','dtStart'];if(!need.every(k=>typeof window[k]==='function'))return false;
 if(!window.rcvSanSang&&!(window.gStart&&window.gStart._rcv))return false;/* chờ rungchuong.js bọc trước */
 if(window.gShow._x2)return true;
 /* kho câu: trộn Tư duy nhanh + giữ câu dự phòng */
 const gtp=window.gTaoPool;window.gTaoPool=function(lop,mon,pv,n){let loai=LOAI();let r;if(laHetHan()&&window._x2TC){r={pool:window._x2TC.slice(),note:'🎮 Trận miễn phí'};if(!r.pool.length)loai='td'}else r=gtp.apply(this,arguments);
  try{const goc=r.pool||[];if(loai!=='bai'){const so=+n||15;const td=layTD(lop,mon,['td','ma','hinh'],loai==='td'?so+10:Math.ceil(so*.5)+6);
    if(td.length){if(loai==='td'){r.pool=td.concat(goc).slice(0,Math.max(so,td.length));r.note=(r.note?r.note+' · ':'')+'🧠 Tư duy nhanh'}
     else{const a=[];const b=goc.slice();let i=0;while(a.length<so+8&&(td.length||b.length)){a.push((i%2&&td.length)?td.shift():(b.shift()||td.shift()));i++}r.pool=a.filter(Boolean);r.note=(r.note?r.note+' · ':'')+'🎲 Trộn bài học + tư duy'}}}
   r.pool=(r.pool||[]).filter(duNgCanh);DU=r.pool.slice();}catch(e){console.warn(e)}return r};
 /* RCV & thi thường: bắt đầu ván */
 const gst=window.gStart;window.gStart=function(){if(laHetHan()&&!window._x2Qua){const a=arguments,self=this;cuaTC(+($('#g-lop')||{}).value,($('#g-mon')||{}).value,+(($('#g-n')||{}).value)||15).then(ok=>{if(!ok)return;window._x2Qua=1;try{window.gStart.apply(self,a)}finally{window._x2Qua=0;window._x2TC=null}});return}moiVan();const r=gst.apply(this,arguments);const G=GG();
  try{if(G&&G.q&&!G.dtm){if(laRCV()&&THE()==='5v'){xepVong(G);danhVang(G);V.vu=0;window.gShow()}else{danhVang(G)}}}catch(e){console.warn(e)}return r};
 window.gStart._rcv=1;
 const gsh=window.gShow;window.gShow=function(){const G=GG();const q=G&&G.q&&G.q[G.i];
  if(q&&laRCV()&&q._vong&&q._vong!==V?.vong){V&&(V.vong=q._vong);const self=this,a=arguments;return moVong(q._vong,()=>{gsh.apply(self,a);trangTri(G.q[G.i])})}
  const r=gsh.apply(this,arguments);try{trangTri(q)}catch(e){console.warn(e)}return r};window.gShow._x2=1;
 const grv=window.gReveal;window.gReveal=function(picked){const G=GG();const q=G&&G.q&&G.q[G.i];if(G&&G.xong)return grv.apply(this,arguments);
  if(q&&q._mo){const sw=window.sndWrong;window.sndWrong=()=>tone(880,.3,'sine',.15);let r;try{r=grv.apply(this,arguments)}finally{window.sndWrong=sw}
   const kq=$('#gm-kq');if(kq){kq.className='gkq';const t=kq.querySelector('.gkq-t');if(t)t.textContent='💡 Gợi ý đáp án';const a=kq.querySelector('.gkq-a');const ys=String(q._goiY||'').split('|').map(s=>s.trim()).filter(Boolean);
    const html=`<div class="gkq-a" style="text-align:left">${ys.map(y=>'✅ '+es(y)).join('<br>')}<br><small>Các ý đúng khác vẫn được chấp nhận – giáo viên xem bảng con để quyết định.</small></div>`;if(a)a.outerHTML=html;else t&&t.insertAdjacentHTML('afterend',html)}
   const tiep=$('#gm-tiep');if(tiep&&!rcvLop())tiep.style.display='';return r}
  const dung=picked>=0&&q&&q.mc[picked]===q.right;
  /* khiên: RCV cá nhân, sai được bảo vệ */
  const r=grv.apply(this,arguments);
  try{ketQua(dung,picked);
   if(!dung&&V&&V.khien&&laRCV()&&!rcvLop()){V.khien=false;const l=$('#gm-kq .rcv-loai');if(l)l.outerHTML='<div class="rcv-loai">🛡 Khiên đã bảo vệ em – tiếp tục thi đấu!</div>';const t=$('#gm-tiep');if(t){t.style.display='';t.textContent='Câu tiếp ▶';t.onclick=()=>window.gNext()}masc('Khiên đã cứu em! 🛡')}
   if(q&&q.giai){const kq=$('#gm-kq');kq&&kq.insertAdjacentHTML('beforeend',`<div style="font-size:.5em;opacity:.9;margin-top:4px">💬 ${es(q.giai)}</div>`)}}catch(e){console.warn(e)}veTro();return r};
 /* Đấu trường */
 const dts=window.dtStart;window.dtStart=function(){if(laHetHan()&&!window._x2Qua){const a=arguments,self=this;cuaTC(+($('#dt-lop')||{}).value,($('#dt-mon')||{}).value,60).then(ok=>{if(!ok)return;window._x2Qua=1;try{window.dtStart.apply(self,a)}finally{window._x2Qua=0;window._x2TC=null}});return}moiVan();const r=dts.apply(this,arguments);try{const G=GG();if(G&&G.dtm){xepLoai(G);danhVang(G)}}catch(e){}return r};
 const dth=window.dtHienCau;window.dtHienCau=function(){const r=dth.apply(this,arguments);try{const G=GG();trangTri(G.q[G.i])}catch(e){}return r};
 if(typeof window.dtMoCau==='function'){const dmc=window.dtMoCau;window.dtMoCau=function(){const r=dmc.apply(this,arguments);try{const G=GG();if(G&&G.dtm&&G.q[G.i])trangTri(G.q[G.i])}catch(e){}return r}}
 const dtl=window.dtTraLoi;window.dtTraLoi=function(j){const G=GG();if(!G||G.lock||!G.dtm||!G.t0)return dtl.apply(this,arguments);const q=G.q[G.i];const dung=q&&q.mc[j]===q.right;const r=dtl.apply(this,arguments);try{ketQua(dung,j);if(q&&q.giai&&!dung){const kq=$('#gm-kq');kq&&kq.insertAdjacentHTML('beforeend',`<div style="font-size:.55em;opacity:.9">💬 ${es(q.giai)}</div>`)}}catch(e){}return r};
 const gex=window.gExit;window.gExit=function(){V=null;combo(0);['#x2-help','#x2-bar','#x2-masc','#x2-vong'].forEach(s=>{const e=$(s);e&&e.remove()});return gex.apply(this,arguments)};
 /* phím tắt trợ giúp: Q W E R T */
 document.addEventListener('keydown',e=>{const g=$('#game');if(!g||g.classList.contains('hide')||!V)return;const m={q:'5050',w:'gio',e:'doi',r:'x2',t:'khien'}[e.key.toLowerCase()];if(m&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))dungTro(m)});
 return true}

/* ---------- quan sát màn hình trò chơi ---------- */
function theoDoi(){const g=$('#game');if(!g)return false;if(g._x2)return true;g._x2=1;
 new MutationObserver(()=>{const an=g.classList.contains('hide');if(an===g._an)return;g._an=an;if(!an){if(!g.classList.contains('x2'))g.classList.add('x2');bong();veTro()}else{const m=$('#x2-masc');m&&m.remove();combo(0)}}).observe(g,{attributes:true,attributeFilter:['class']});
 new MutationObserver(()=>{const q=$('#gm-q');if(!q)return;if(q.querySelector('.rcv-win,.dt-ket,.podium')&&!q._phao){q._phao=1;phao(true);SND.vang();if(V&&!rcvLop()){const G=GG();let th=0;if(G&&G.dtm){th=Math.min(10,1+Math.floor((G.me.dung||0)/5))}else if(q.querySelector('.rcv-win .big')&&/RUNG/.test(q.textContent))th=8;if(th){congKC(th);setTimeout(()=>bayDiem('+'+th+' 💎'),600)}}}
   else if(!q.querySelector('.rcv-win,.dt-ket,.podium'))q._phao=0}).observe($('#gm-q'),{childList:true});
 setInterval(veBar,200);return true}

/* ---------- sảnh: rương quà, loại câu, thể thức ---------- */
function moModal(html){let m=$('#x2-modal');if(m)m.remove();m=document.createElement('div');m.id='x2-modal';m.innerHTML=`<div class="bx">${html}<div style="margin-top:12px"><button type="button" class="btn" id="x2-dong">Đóng</button></div></div>`;document.body.appendChild(m);m.onclick=e=>{if(e.target===m||e.target.id==='x2-dong')m.remove()}}
function ruongCo(){return ST.get('x2Ruong','')!==khoaHS()+'|'+homNay()}
function moRuong(){if(!ruongCo())return moModal('<div class="big">🎁</div><h2>Hôm nay em đã mở rương rồi!</h2><p>Quay lại vào ngày mai để nhận thêm kim cương nhé.</p>');
 ST.set('x2Ruong',khoaHS()+'|'+homNay());const n=3+Math.floor(Math.random()*6);congKC(n);SND.ruong();phao(true);
 moModal(`<div class="big">💎</div><h2>Mở rương thành công!</h2><p style="font-size:20px">Em nhận được <b style="color:#7c3aed">${n} kim cương</b>.</p><p class="note">Dùng kim cương để mua quyền trợ giúp khi thi đấu.</p>`);veSanh()}
function bangTro(){moModal(`<div class="big" style="animation:none">🛒</div><h2>Quyền trợ giúp</h2><table>${TRO.map(([k,t,c],i)=>`<tr><td><b>${t}</b></td><td>${{5050:'Bỏ 2 đáp án sai',gio:'Thêm 10 giây',doi:'Đổi sang câu hỏi khác',x2:'Câu đúng được tính gấp đôi (Đấu trường)',khien:'Sai 1 câu vẫn thi tiếp (Rung chuông vàng cá nhân)'}[k]}</td><td>${c} 💎</td><td><kbd>${'QWERT'[i]}</kbd></td></tr>`).join('')}</table><p class="note">Mỗi quyền dùng 1 lần trong một ván. Chế độ <b>Cả lớp cùng chơi</b> (giáo viên trình chiếu): miễn phí.<br>Kiếm kim cương: mở Rương quà mỗi ngày, trả lời đúng Câu hỏi vàng ⭐, hoàn thành trận đấu, nhiệm vụ hằng ngày.</p>`)}
function pills(id,khoa,ds,mac){return `<div class="x2-loai" id="${id}"><span>🧠 Loại câu hỏi</span>${ds.map(([v,t])=>`<button type="button" data-v="${v}" class="${(ST.get(khoa,mac)===v)?'on':''}">${t}</button>`).join('')}</div>`}
const DSLOAI=[['bai','📚 Bám bài học'],['td','🧠 Tư duy nhanh'],['tron','🎲 Trộn cả hai']];
function ganPills(el,khoa){el.querySelectorAll('button').forEach(b=>b.onclick=()=>{ST.set(khoa,b.dataset.v);el.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))})}
function veSanh(){napCSS();try{veThanhTC()}catch(e){}
 /* Đấu trường */
 const dt=$('#t-dt');if(dt){let s=$('#x2-strip-dt');const neo=dt.querySelector('.dtx-bar')||dt.querySelector('.dt-hero');
  if(!s&&neo){s=document.createElement('div');s.id='x2-strip-dt';s.className='x2-strip';neo.insertAdjacentElement('afterend',s)}
  if(s)s.innerHTML=`<button type="button" class="x2-card ruong ${ruongCo()?'co':''}" data-x2="ruong"><span class="ic">🎁</span><span><b>Rương quà hằng ngày</b><small>${ruongCo()?'Bấm để mở – nhận kim cương!':'Đã mở hôm nay · quay lại ngày mai'}</small></span></button>
   <button type="button" class="x2-card lop" data-x2="phong"><span class="ic">📱</span><span><b>Thi cả lớp trên điện thoại</b><small>Học sinh quét QR, trả lời trên máy riêng</small></span></button>
   <button type="button" class="x2-card tro" data-x2="tro"><span class="ic">🛒</span><span><b>Quyền trợ giúp</b><small>💎 <span id="x2-vi-sanh">${viKC()}</span> kim cương · 50:50, +10s, đổi câu…</small></span></button>`;
  const cfg=dt.querySelector('.dt-cfg');if(cfg&&!$('#x2-loai-dt')){const ref=cfg.querySelector('.dt-opt')||cfg.querySelector('h3:nth-of-type(2)');const w=document.createElement('div');w.innerHTML=pills('x2-loai-dt','x2Loai',DSLOAI,'bai');(ref?ref.parentNode.insertBefore(w.firstChild,ref):cfg.appendChild(w.firstChild));ganPills($('#x2-loai-dt'),'x2Loai')}
  const lp=$('#dt-lop');lp&&napTD(lp.value)}
 /* Rung chuông vàng */
 const tc=$('#t-tc');if(tc){const md=tc.querySelector('.rcv-mode');
  if(md&&!$('#x2-the')){const w=document.createElement('div');w.innerHTML=`<div class="x2-the" id="x2-the"><button type="button" data-v="co"><b>🔔 Cổ điển</b><small>Câu hỏi bài học từ dễ đến khó</small></button><button type="button" data-v="5v"><b>🏆 5 vòng thi</b><small>Khởi động · Nhìn hình đoán ý · Giải mã · Một câu nhiều cách · Về đích</small></button></div>`+pills('x2-loai-tc','x2Loai',DSLOAI,'bai');
   w.insertAdjacentHTML('afterbegin','<div class="x2-strip"><button type="button" class="x2-card lop" data-x2="phong"><span class="ic">📱</span><span><b>Thi cả lớp trên điện thoại</b><small>Chiếu câu hỏi lên bảng – học sinh quét QR và trả lời trên điện thoại/máy tính bảng, xếp hạng trực tiếp</small></span></button></div>');md.insertAdjacentElement('afterend',w);const th=$('#x2-the');th.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.v===THE());b.onclick=()=>{ST.set('x2The',b.dataset.v);th.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}});ganPills($('#x2-loai-tc'),'x2Loai')}
  else{const p=$('#x2-loai-tc');p&&p.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===LOAI()))}
  const lp=$('#g-lop');lp&&napTD(lp.value)}
 const p=$('#x2-loai-dt');p&&p.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===LOAI()))}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-x2]');if(b){if(b.dataset.x2==='ruong')moRuong();else if(b.dataset.x2==='tro')bangTro()}
 const t=e.target.closest&&e.target.closest('#x2-help [data-tro]');if(t)dungTro(t.dataset.tro);
 const nav=e.target.closest&&e.target.closest('[data-t="dt"],[data-t="tc"],[data-go="dt"],[data-go="tc"]');if(nav)setTimeout(veSanh,300)},true);
document.addEventListener('change',e=>{if(e.target&&/^(dt-lop|g-lop)$/.test(e.target.id))napTD(e.target.value)},true);
(function thu(n){napCSS();let a=false,b=false;try{a=boc();b=theoDoi()}catch(e){console.warn(e)}try{veSanh()}catch(e){}if(!a||!b)setTimeout(()=>thu(n+1),n<60?500:2000)})(0);
try{new MutationObserver(()=>{const d=$('#t-dt'),t=$('#t-tc');if((d&&!d.classList.contains('hide')&&!$('#x2-strip-dt'))||(t&&!t.classList.contains('hide')&&!$('#x2-the')))veSanh()}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']})}catch(e){}
/* ---------- 📱 THI CẢ LỚP TRÊN ĐIỆN THOẠI (giáo viên trình chiếu, học sinh trả lời trên máy riêng) ---------- */
const PAPI='https://tlgv-phong.giaynulacota.workers.dev',PWS=PAPI.replace(/^http/,'ws'),LINK='trolygiaovienonline.vn/thi';
const HCSS=`#x2-host{position:fixed;inset:0;z-index:95;color:#fff;background:linear-gradient(-45deg,#3b1d8f,#6a2bd1,#1f6fe0,#0fb5ae);background-size:400% 400%;animation:x2bg 18s ease infinite;overflow:auto;font-family:inherit}
#x2-host .hd{display:flex;align-items:center;gap:12px;padding:12px 20px;background:rgba(0,0,0,.18);font-weight:800}
#x2-host .hd .sp{flex:1}#x2-host .hd button,#x2-host .bt{border:0;border-radius:14px;padding:10px 16px;font-weight:900;font-size:16px;cursor:pointer;background:#fff;color:#4c1d95;box-shadow:0 4px 0 rgba(0,0,0,.25)}
#x2-host .bt.lon{font-size:24px;padding:14px 30px;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;animation:x2pulse 1.6s infinite}#x2-host .bt[disabled]{opacity:.45;animation:none}
#x2-host .sanh{display:grid;grid-template-columns:minmax(280px,420px) 1fr;gap:20px;padding:20px}
@media(max-width:860px){#x2-host .sanh{grid-template-columns:1fr}}
#x2-host .qrb{background:#fff;color:#1e1b4b;border-radius:24px;padding:18px;text-align:center;box-shadow:0 16px 40px rgba(0,0,0,.25)}
#x2-host .qrb img{width:100%;max-width:300px;image-rendering:pixelated}#x2-host .ma{font-size:64px;font-weight:900;letter-spacing:8px;color:#7c3aed;line-height:1}
#x2-host .pn{background:rgba(255,255,255,.12);border-radius:20px;padding:16px}
#x2-host .hs{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;max-height:46vh;overflow:auto}
#x2-host .hs span{background:#fff;color:#1e1b4b;border-radius:999px;padding:6px 14px 6px 8px;font-weight:800;animation:x2pop .4s ease both;cursor:pointer;display:flex;align-items:center;gap:6px}
#x2-host .hs span i{font-style:normal;font-size:26px}#x2-host .hs span.off{opacity:.45}
#x2-host select{font-size:16px;padding:8px;border-radius:10px;border:0;font-weight:700}
#x2-host .cau{padding:16px 24px;max-width:1200px;margin:0 auto}
#x2-host .qq{background:#fff;color:#1e1b4b;border-radius:22px;padding:20px 24px;font-size:clamp(22px,3.4vw,40px);font-weight:900;box-shadow:0 14px 40px rgba(0,0,0,.28);animation:x2pop .45s ease both}
#x2-host .qq .h{display:block;text-align:center;font-size:clamp(46px,7vw,90px);letter-spacing:4px}
#x2-host .qq.vang{background:linear-gradient(135deg,#fff8d6,#ffe27a);animation:x2pop .45s ease both,x2glow 1.6s infinite}
#x2-host .oo{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px}
#x2-host .oo div{border-radius:18px;padding:18px 18px 18px 64px;font-size:clamp(18px,2.6vw,30px);font-weight:900;position:relative;box-shadow:0 6px 0 rgba(0,0,0,.25);transition:.3s}
#x2-host .oo div b{position:absolute;left:18px;top:50%;transform:translateY(-50%);font-size:30px}
#x2-host .oo div:nth-child(1){background:#e21b3c}#x2-host .oo div:nth-child(2){background:#1368ce}#x2-host .oo div:nth-child(3){background:#d89e00}#x2-host .oo div:nth-child(4){background:#26890c}
#x2-host .oo.lo div{opacity:.3}#x2-host .oo.lo div.ok{opacity:1;outline:6px solid #fff;transform:scale(1.03)}
#x2-host .oo div .n{position:absolute;right:16px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,.25);border-radius:999px;padding:2px 12px;font-size:22px}
#x2-host .tt{display:flex;justify-content:space-between;align-items:center;margin:10px 0;font-weight:900;font-size:22px}
#x2-host .dh{font-size:46px;color:#fde047;text-shadow:0 3px 0 #92400e}
#x2-host .bx{margin-top:16px;display:grid;gap:8px}#x2-host .bx div{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.15);border-radius:14px;padding:8px 14px;font-weight:800;font-size:20px;animation:x2in .4s ease both}
#x2-host .bx div i{font-style:normal;font-size:28px}#x2-host .bx div em{margin-left:auto;font-style:normal;color:#fde047}
#x2-host .pod{display:flex;align-items:flex-end;justify-content:center;gap:14px;margin:30px 0}#x2-host .pod div{width:170px;border-radius:18px 18px 0 0;background:rgba(255,255,255,.2);text-align:center;padding:10px;font-weight:900;font-size:20px;animation:x2in .6s ease both}
#x2-host .pod div span{display:block;font-size:60px}#x2-host .pod .p1{height:260px;background:linear-gradient(#fde047,#f59e0b);color:#3b2600}#x2-host .pod .p2{height:200px}#x2-host .pod .p3{height:160px}`;
let H=null;/* trạng thái phòng của giáo viên */
function napQR(cb){if(window.qrcode)return cb();const s=document.createElement('script');s.src='qr.js';s.onload=cb;s.onerror=cb;document.head.appendChild(s)}
function nguon(){const dt=$('#t-dt')&&!$('#t-dt').classList.contains('hide');const p=dt?'dt':'g';return {lop:+(($('#'+p+'-lop')||{}).value||1),mon:(($('#'+p+'-mon')||{}).value||'Toán'),pv:(($('#'+p+'-pv')||{}).value||'chuong')}}
async function moPhong(){napCSS();if(!$('#x2-hcss')){const s=document.createElement('style');s.id='x2-hcss';s.textContent=HCSS;document.head.appendChild(s)}
 if(H){veHost();return}let r;try{r=await (await fetch(PAPI+'/tao',{method:'POST'})).json()}catch(e){r={}}
 if(!r.ma){alert('Chưa tạo được phòng thi trực tuyến. Kiểm tra kết nối mạng rồi thử lại.');return}
 const ng=nguon();napTD(ng.lop);H={ma:r.ma,k:r.k,ws:null,hs:[],pha:'sanh',q:[],i:0,so:15,giay:20,da:0,tong:0,...ng,lan:0};noiHost();veHost();try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()}catch(e){}}
function noiHost(){if(!H)return;try{H.ws&&H.ws.close()}catch(e){}const w=new WebSocket(PWS+'/ws?vai=gv&ma='+H.ma+'&k='+H.k);H.ws=w;
 w.onopen=()=>{H.lan=0;w.send(JSON.stringify({t:'chao'}))};w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(_){return}nhanHost(m)};
 w.onclose=()=>{if(H&&H.ws===w&&H.lan++<30)setTimeout(noiHost,1000*Math.min(5,H.lan))}}
function guiH(o){try{H.ws.send(JSON.stringify(o))}catch(e){}}
function nhanHost(m){if(!H)return;
 if(m.t==='ds'){const cu=H.hs.length;H.hs=m.hs||[];if(H.pha==='sanh'){veHs();if(H.hs.length>cu)tone(880+H.hs.length*20,.12,'sine',.15)}else if(H.pha==='cau'){H.tong=H.hs.filter(x=>x.on).length;veDa()}}
 else if(m.t==='tl'){H.da=m.da;H.tong=m.tong;veDa();tone(1200,.05,'sine',.08);if(H.pha==='cau'&&m.da>=m.tong&&m.tong>0)setTimeout(loDA,600)}
 else if(m.t==='kq'){H.kq=m;veKq()}
 else if(m.t==='xong'){H.bxh=m.bxh;veXong()}}
function veHost(){let o=$('#x2-host');if(!o){o=document.createElement('div');o.id='x2-host';document.body.appendChild(o)}
 if(H.pha==='sanh'){const lp=H.lop;o.innerHTML=`<div class="hd">📱 Thi cả lớp trên điện thoại · ${es(H.mon)} lớp ${lp}<span class="sp"></span><button type="button" data-h="dong">✖ Đóng phòng</button></div>
  <div class="sanh"><div class="qrb"><div style="font-weight:800;font-size:18px">Quét mã QR hoặc vào</div><div style="font-size:24px;font-weight:900;color:#db2777">${LINK}</div><div id="x2-qr" style="margin:8px 0"></div><div style="font-weight:800">Mã phòng</div><div class="ma">${H.ma}</div></div>
  <div class="pn"><div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><label>Số câu <select id="x2-hso">${[5,10,15,20,25,30].map(n=>`<option ${n===H.so?'selected':''}>${n}</option>`).join('')}</select></label>
   <label>Giây/câu <select id="x2-hgi">${[10,15,20,30,45,60].map(n=>`<option ${n===H.giay?'selected':''}>${n}</option>`).join('')}</select></label></div>
   ${pills('x2-loai-h','x2Loai',DSLOAI,'bai')}
   <div style="font-size:22px;font-weight:900;margin-top:8px">👥 <span id="x2-hn">0</span> bạn đã vào phòng <small style="font-weight:600;opacity:.8">(bấm vào tên để mời ra)</small></div><div class="hs" id="x2-hs"></div>
   <div style="margin-top:16px;text-align:center"><button type="button" class="bt lon" data-h="batdau" id="x2-hbd" disabled>▶ BẮT ĐẦU</button></div></div></div>`;
  ganPills($('#x2-loai-h'),'x2Loai');napQR(()=>{try{const q=qrcode(0,'M');q.addData('https://'+LINK+'?ma='+H.ma);q.make();$('#x2-qr').innerHTML='<img alt="Mã QR vào phòng thi" src="'+q.createDataURL(8,2)+'">'}catch(e){}});veHs()}}
function veHs(){const el=$('#x2-hs');if(!el)return;el.innerHTML=H.hs.map(h=>`<span class="${h.on?'':'off'}" data-kick="${es(h.id)}" title="Bấm để mời ra khỏi phòng"><i>${es(h.av)}</i>${es(h.ten)}</span>`).join('');$('#x2-hn').textContent=H.hs.filter(x=>x.on).length;const b=$('#x2-hbd');if(b)b.disabled=!H.hs.length}
function taoBo(){const {lop,mon,pv}=H;let r={pool:[]};try{r=window.gTaoPool(lop,mon,pv,H.so+20)}catch(e){}
 let p=(r.pool||[]).filter(x=>x&&Array.isArray(x.mc)&&x.mc.length>=2&&x.mc.length<=4&&x.mc.includes(x.right)&&!x._mo);try{if(window.dtxLocCau)p=window.dtxLocCau(p)}catch(e){}
 const G={q:p};xepLoai(G);p=G.q.slice(0,H.so);danhVang({q:p});return p}
async function batDau(){H.so=+$('#x2-hso').value;H.giay=+$('#x2-hgi').value;if(laHetHan()){const ok=await cuaTC(H.lop,H.mon,H.so+20);if(!ok)return}H.q=taoBo();window._x2TC=null;if(!H.q.length){alert('Chưa có câu hỏi trắc nghiệm cho phạm vi này. Hãy chọn phạm vi rộng hơn.');return}H.i=0;guiCau()}
function guiCau(){const q=H.q[H.i];H.pha='cau';H.da=0;H.tong=H.hs.filter(x=>x.on).length;
 guiH({t:'cau',i:H.i,n:H.q.length,q:q.q,h:q._h||'',mc:q.mc,giay:H.giay,vang:!!q._vang,loai:q._td||''});
 const o=$('#x2-host'),S=['▲','◆','●','■'];o.innerHTML=`<div class="hd">Câu ${H.i+1}/${H.q.length} · Phòng ${H.ma}<span class="sp"></span><button type="button" data-h="lo">Hiện đáp án</button><button type="button" data-h="dong">✖</button></div>
  <div class="cau"><div class="tt"><span>👥 <b id="x2-hda">0</b>/<span id="x2-htg">${H.tong}</span> đã trả lời</span><span class="dh" id="x2-hdh">${H.giay}</span></div><div id="x2-bar" style="margin:0 0 12px"><span></span></div>
  <div class="qq ${q._vang?'vang':''}">${q._vang?'<div style="font-size:.5em">⭐ CÂU HỎI VÀNG · điểm ×2</div>':''}${q._h?`<span class="h">${es(q._h)}</span>`:''}${es(q.q)}${q.img?'<div style="text-align:center;margin-top:8px">'+q.img+'</div>':''}</div>
  <div class="oo" id="x2-hoo">${q.mc.map((x,j)=>`<div><b>${S[j]}</b>${es(x)}</div>`).join('')}</div></div>`;
 if(q._vang)SND.vang();else tone(660,.15,'sine',.2);const t0=Date.now()+1500,het=t0+H.giay*1000;clearInterval(H.tk);
 H.tk=setInterval(()=>{const con=Math.max(0,het-Date.now()),d=$('#x2-hdh'),b=$('#x2-bar span');if(d)d.textContent=Math.ceil(con/1000);if(b)b.style.width=Math.min(100,con/(H.giay*10))+'%';if(con<=5000&&con>0&&Math.ceil(con/1000)!==H.ls){H.ls=Math.ceil(con/1000);try{window.sndTick&&sndTick()}catch(e){}}if(con<=0){clearInterval(H.tk);loDA()}},200)}
function veDa(){const a=$('#x2-hda'),b=$('#x2-htg');if(a)a.textContent=H.da;if(b)b.textContent=H.tong}
function loDA(){if(!H||H.pha!=='cau')return;H.pha='lo';clearInterval(H.tk);const q=H.q[H.i];guiH({t:'lo',j:q.mc.indexOf(q.right)})}
function veKq(){const m=H.kq,o=$('#x2-hoo');H.pha='kq';if(o){o.classList.add('lo');[...o.children].forEach((d,j)=>{if(j===m.j)d.classList.add('ok');d.insertAdjacentHTML('beforeend',`<span class="n">${m.dem[j]||0}</span>`)})}
 SND.vang();phao(false);const hd=$('#x2-host .hd');if(hd){const b=hd.querySelector('[data-h="lo"]');if(b){b.dataset.h=H.i<H.q.length-1?'tiep':'ket';b.textContent=H.i<H.q.length-1?'Câu tiếp ▶':'🏆 Xem kết quả'}}
 const c=$('#x2-host .cau');if(c){const top=(m.bxh||[]).slice(0,5);c.insertAdjacentHTML('beforeend',`<div class="bx"><div style="background:none;font-size:22px">🏅 Bảng xếp hạng</div>${top.map((x,k)=>`<div style="animation-delay:${k*.08}s"><b>${k+1}</b><i>${es(x.av)}</i>${es(x.ten)}${x.chuoi>=2?' 🔥'+x.chuoi:''}<em>${x.diem}</em></div>`).join('')}</div>`)}}
function veXong(){H.pha='xong';const b=H.bxh||[],o=$('#x2-host');const P=k=>b[k]?`<div class="p${k+1}" style="animation-delay:${[.3,0,.6][k]}s"><span>${es(b[k].av)}</span>${es(b[k].ten)}<br><small>${b[k].diem} điểm</small></div>`:'';
 o.innerHTML=`<div class="hd">🏆 Kết quả · Phòng ${H.ma}<span class="sp"></span><button type="button" data-h="moi">🔁 Chơi ván mới</button><button type="button" data-h="dong">✖ Đóng phòng</button></div><div class="cau"><h1 style="text-align:center;font-size:48px;margin:10px 0">🏆 VINH DANH 🏆</h1><div class="pod">${P(1)}${P(0)}${P(2)}</div>
  <div class="bx">${b.slice(3,15).map((x,k)=>`<div><b>${k+4}</b><i>${es(x.av)}</i>${es(x.ten)}<em>${x.diem}</em></div>`).join('')}</div></div>`;phao(true);SND.vang()}
function dongPhong(){if(!H)return;if(H.pha!=='xong'&&H.pha!=='sanh'&&!confirm('Kết thúc và đóng phòng thi?'))return;guiH({t:'dong'});clearInterval(H.tk);try{H.ws.close()}catch(e){}H=null;const o=$('#x2-host');o&&o.remove();try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#x2-host [data-h]');if(b){const h=b.dataset.h;if(h==='dong')dongPhong();else if(h==='batdau')batDau();else if(h==='lo')loDA();else if(h==='tiep'){H.i++;guiCau()}else if(h==='ket')guiH({t:'xong'});else if(h==='moi'){guiH({t:'moi'});H.pha='sanh';veHost()}return}
 const k=e.target.closest&&e.target.closest('#x2-host [data-kick]');if(k&&confirm('Mời bạn này ra khỏi phòng?'))guiH({t:'kick',id:k.dataset.kick});
 const p=e.target.closest&&e.target.closest('[data-x2="phong"]');if(p)moPhong()},true);

window.TLGV_TROCHOI2={napTD,TD,dungTro,phao,moPhong};
})();
