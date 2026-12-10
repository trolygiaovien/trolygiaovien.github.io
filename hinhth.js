/* hinhth.js – bộ vẽ + mô phỏng Toán 1–6 (th1_…th6_), tự biên soạn theo dạng bài SGK */
/* dg_th1.js – BỘ VẼ HÌNH MINH HOẠ TOÁN 1 (KNTT) – tiền tố th1_. Tự vẽ SVG theo DẠNG hình SGK (không chép ảnh/nhân vật/câu chữ).
   Nạp SAU hinhanh.js (window.TLGV_DANGKY). Mã ảnh: @img:th1_<tên>:<tham số> – xem chú thích từng bộ. */
(function(){'use strict';if(typeof window==='undefined'||typeof window.TLGV_DANGKY!=='function')return;
/* ---- Thư viện vật nhỏ tự vẽ cho Toán 1 (tâm 0,0, khung ~36×36). V[k](x,y,k,c) → chuỗi SVG; c = màu chính (tuỳ chọn) ---- */
const TH1V=(()=>{const g=(x,y,k,b)=>`<g transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) scale(${(+k||1).toFixed(3)})">${b}</g>`;
 const D={
  tao:c=>`<circle cx="0" cy="3" r="14" fill="${c||'#ef5350'}" stroke="#c62828" stroke-width="1.2"/><path d="M0 -10 q2 -7 6 -9" stroke="#6d4c41" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="7" cy="-11" rx="6" ry="3" fill="#66bb6a" transform="rotate(-20 7 -11)"/><ellipse cx="-5" cy="-2" rx="3" ry="5" fill="#fff" opacity=".45"/>`,
  cam:c=>`<circle cx="0" cy="3" r="14" fill="${c||'#ffa726'}" stroke="#ef6c00" stroke-width="1.2"/><circle cx="0" cy="-10" r="1.8" fill="#6d4c41"/><ellipse cx="6" cy="-12" rx="6" ry="3" fill="#66bb6a"/><circle cx="-5" cy="-1" r="2" fill="#fff" opacity=".5"/>`,
  chim:c=>`<ellipse cx="-2" cy="4" rx="13" ry="10" fill="${c||'#ffca28'}" stroke="#f57f17" stroke-width="1.2"/><circle cx="9" cy="-6" r="7.5" fill="${c||'#ffca28'}" stroke="#f57f17" stroke-width="1.2"/><polygon points="15,-7 22,-5 15,-3" fill="#ef6c00"/><circle cx="11" cy="-7.5" r="1.6" fill="#000"/><path d="M-9 2 q4 -10 12 -2 q-6 6 -12 2z" fill="#fff" opacity=".55"/><path d="M-14 6 l-7 -3 l2 7z" fill="${c||'#ffca28'}" stroke="#f57f17" stroke-width="1"/>`,
  ca:c=>`<ellipse cx="-3" cy="0" rx="14" ry="9" fill="${c||'#4fc3f7'}" stroke="#0277bd" stroke-width="1.2"/><polygon points="10,0 20,-9 20,9" fill="${c||'#4fc3f7'}" stroke="#0277bd" stroke-width="1.2"/><circle cx="-10" cy="-2" r="2" fill="#000"/><path d="M-2 -6 q4 6 0 12" stroke="#0277bd" stroke-width="1" fill="none"/>`,
  buom:c=>`<ellipse cx="-9" cy="-5" rx="9" ry="11" fill="${c||'#ba68c8'}" stroke="#6a1b9a" stroke-width="1"/><ellipse cx="9" cy="-5" rx="9" ry="11" fill="${c||'#ba68c8'}" stroke="#6a1b9a" stroke-width="1"/><ellipse cx="-7" cy="9" rx="6" ry="7" fill="#f8bbd0" stroke="#6a1b9a" stroke-width="1"/><ellipse cx="7" cy="9" rx="6" ry="7" fill="#f8bbd0" stroke="#6a1b9a" stroke-width="1"/><rect x="-2" y="-12" width="4" height="25" rx="2" fill="#4a148c"/><path d="M-1 -12 q-4 -6 -7 -6 M1 -12 q4 -6 7 -6" stroke="#4a148c" stroke-width="1.2" fill="none"/>`,
  hoa:c=>[0,72,144,216,288].map(a=>{const r=a*Math.PI/180,x=(9*Math.cos(r)).toFixed(1),y=(9*Math.sin(r)-2).toFixed(1);return `<circle cx="${x}" cy="${y}" r="7" fill="${c||'#f06292'}" stroke="#ad1457" stroke-width="1"/>`}).join('')+`<circle cx="0" cy="-2" r="5" fill="#fdd835" stroke="#f9a825"/><path d="M0 8 L0 18" stroke="#43a047" stroke-width="2.5"/>`,
  bong:c=>`<path d="M0 6 q-3 6 2 12" stroke="#757575" stroke-width="1.2" fill="none"/><ellipse cx="0" cy="-4" rx="11" ry="13" fill="${c||'#e57373'}" stroke="#b71c1c" stroke-width="1.2"/><polygon points="-3,9 3,9 0,5" fill="${c||'#e57373'}" stroke="#b71c1c" stroke-width="1"/><ellipse cx="-4" cy="-9" rx="3" ry="4" fill="#fff" opacity=".55"/>`,
  keo:c=>`<ellipse cx="0" cy="0" rx="10" ry="8" fill="${c||'#f06292'}" stroke="#ad1457" stroke-width="1.2"/><polygon points="-9,0 -19,-8 -19,8" fill="#f8bbd0" stroke="#ad1457" stroke-width="1"/><polygon points="9,0 19,-8 19,8" fill="#f8bbd0" stroke="#ad1457" stroke-width="1"/><path d="M-4 -6 l8 12" stroke="#fff" stroke-width="2" opacity=".7"/>`,
  vit:c=>`<ellipse cx="-2" cy="6" rx="14" ry="9" fill="${c||'#fff59d'}" stroke="#f9a825" stroke-width="1.2"/><circle cx="8" cy="-7" r="7.5" fill="${c||'#fff59d'}" stroke="#f9a825" stroke-width="1.2"/><path d="M14 -7 q7 0 8 3 q-4 2 -8 0z" fill="#ff7043"/><circle cx="10" cy="-9" r="1.5" fill="#000"/><path d="M-10 4 q6 -6 12 0" stroke="#f9a825" stroke-width="1.4" fill="none"/>`,
  ga:c=>`<circle cx="0" cy="4" r="12" fill="${c||'#ffee58'}" stroke="#f9a825" stroke-width="1.2"/><circle cx="2" cy="-9" r="7.5" fill="${c||'#ffee58'}" stroke="#f9a825" stroke-width="1.2"/><polygon points="8,-10 14,-8 8,-6" fill="#ef6c00"/><circle cx="4" cy="-10" r="1.5" fill="#000"/><path d="M-4 16 l0 4 M4 16 l0 4" stroke="#ef6c00" stroke-width="2"/>`,
  oto:c=>`<rect x="-18" y="-4" width="36" height="13" rx="4" fill="${c||'#ef5350'}" stroke="#b71c1c" stroke-width="1.2"/><path d="M-10 -4 l4 -9 h12 l5 9z" fill="${c||'#ef5350'}" stroke="#b71c1c" stroke-width="1.2"/><rect x="-5" y="-11" width="7" height="6" fill="#e3f2fd"/><rect x="4" y="-11" width="5" height="6" fill="#e3f2fd"/><circle cx="-10" cy="10" r="4.5" fill="#37474f"/><circle cx="10" cy="10" r="4.5" fill="#37474f"/>`,
  thuyen:c=>`<path d="M-18 6 h36 l-6 9 h-24z" fill="#8d6e63" stroke="#4e342e" stroke-width="1.2"/><path d="M0 4 V-18 L14 2z" fill="${c||'#fff176'}" stroke="#f9a825" stroke-width="1.2"/><path d="M-2 2 V-14 L-13 2z" fill="#ef9a9a" stroke="#c62828" stroke-width="1"/>`,
  sao:c=>{const p=[];for(let i=0;i<10;i++){const r=i%2?6.5:16,a=(i*36-90)*Math.PI/180;p.push((r*Math.cos(a)).toFixed(1)+','+(r*Math.sin(a)+1).toFixed(1))}return `<polygon points="${p.join(' ')}" fill="${c||'#fdd835'}" stroke="#f9a825" stroke-width="1.4"/>`},
  trung:c=>`<ellipse cx="0" cy="1" rx="11" ry="15" fill="${c||'#fff8e1'}" stroke="#a1887f" stroke-width="1.4"/><ellipse cx="-4" cy="-5" rx="3" ry="5" fill="#fff" opacity=".8"/>`,
  but:c=>`<g transform="rotate(-35)"><rect x="-4" y="-16" width="8" height="25" fill="${c||'#ffca28'}" stroke="#f57f17" stroke-width="1"/><polygon points="-4,9 4,9 0,18" fill="#ffe0b2" stroke="#f57f17" stroke-width="1"/><polygon points="-1.4,15 1.4,15 0,18" fill="#424242"/><rect x="-4" y="-19" width="8" height="4" rx="1" fill="#ef9a9a"/></g>`,
  carot:c=>`<path d="M-4 -8 Q0 -11 4 -8 L1 18 Q0 20 -1 18 Z" fill="${c||'#ff8a65'}" stroke="#e64a19" stroke-width="1.2"/><path d="M0 -9 l-6 -9 M0 -9 l0 -10 M0 -9 l6 -9" stroke="#43a047" stroke-width="2.6" stroke-linecap="round"/><path d="M-2 0 h3 M-1 7 h2" stroke="#e64a19" stroke-width="1"/>`,
  tho:c=>`<ellipse cx="-6" cy="-12" rx="4" ry="10" fill="${c||'#eceff1'}" stroke="#90a4ae" stroke-width="1.2"/><ellipse cx="6" cy="-12" rx="4" ry="10" fill="${c||'#eceff1'}" stroke="#90a4ae" stroke-width="1.2"/><ellipse cx="-6" cy="-12" rx="1.8" ry="6" fill="#f8bbd0"/><ellipse cx="6" cy="-12" rx="1.8" ry="6" fill="#f8bbd0"/><circle cx="0" cy="6" r="12" fill="${c||'#eceff1'}" stroke="#90a4ae" stroke-width="1.2"/><circle cx="-4" cy="3" r="1.6" fill="#000"/><circle cx="4" cy="3" r="1.6" fill="#000"/><circle cx="0" cy="8" r="1.8" fill="#f48fb1"/>`,
  coc:c=>`<path d="M-11 -12 h22 l-3 26 h-16z" fill="${c||'#81d4fa'}" stroke="#0277bd" stroke-width="1.2"/><path d="M11 -6 q8 0 7 7 q-1 6 -8 6" fill="none" stroke="#0277bd" stroke-width="2"/>`,
  sach:c=>`<rect x="-14" y="-12" width="28" height="25" rx="2" fill="${c||'#5c6bc0'}" stroke="#283593" stroke-width="1.2"/><rect x="-10" y="-8" width="20" height="10" fill="#e8eaf6"/><line x1="-14" y1="9" x2="14" y2="9" stroke="#fff" stroke-width="1.5"/>`,
  bongda:c=>`<circle cx="0" cy="0" r="14" fill="#fff" stroke="#263238" stroke-width="1.4"/><polygon points="0,-6 5.7,-1.9 3.5,4.9 -3.5,4.9 -5.7,-1.9" fill="#263238"/><path d="M0 -6 V-14 M5.7 -1.9 L13 -4.5 M3.5 4.9 L8 11 M-3.5 4.9 L-8 11 M-5.7 -1.9 L-13 -4.5" stroke="#263238" stroke-width="1.2"/>`,
  gau:c=>`<circle cx="-10" cy="-12" r="5" fill="${c||'#a1887f'}" stroke="#5d4037" stroke-width="1.2"/><circle cx="10" cy="-12" r="5" fill="${c||'#a1887f'}" stroke="#5d4037" stroke-width="1.2"/><circle cx="0" cy="0" r="13" fill="${c||'#a1887f'}" stroke="#5d4037" stroke-width="1.2"/><ellipse cx="0" cy="5" rx="6" ry="4.5" fill="#d7ccc8"/><circle cx="-4.5" cy="-3" r="1.7" fill="#000"/><circle cx="4.5" cy="-3" r="1.7" fill="#000"/><circle cx="0" cy="3.5" r="1.8" fill="#3e2723"/>`,
  la:c=>`<path d="M-14 10 Q-14 -14 14 -12 Q12 14 -14 10Z" fill="${c||'#81c784'}" stroke="#2e7d32" stroke-width="1.2"/><path d="M-12 8 L10 -9" stroke="#2e7d32" stroke-width="1.2"/>`,
  cham:c=>`<circle cx="0" cy="0" r="13" fill="${c||'#ef5350'}" stroke="rgba(0,0,0,.25)" stroke-width="1.2"/>`
 };
 const V={};for(const k in D)V[k]=(x,y,s,c)=>g(x,y,s||1,D[k](c));
 /* màu nhóm thứ hai (cùng loại vật nhưng khác màu) */
 V.mau2={tao:'#aed581',cam:'#fff176',chim:'#4fc3f7',ca:'#ffb74d',buom:'#4fc3f7',hoa:'#ffd54f',bong:'#64b5f6',keo:'#81c784',vit:'#ffcc80',ga:'#ffcc80',oto:'#42a5f5',thuyen:'#80deea',sao:'#80cbc4',trung:'#ffe0b2',but:'#64b5f6',carot:'#ffcc80',tho:'#ffe0b2',coc:'#f48fb1',sach:'#ef9a9a',bongda:'#fff',gau:'#ffcc80',la:'#ffd54f',cham:'#42a5f5'};
 V.co=k=>Object.prototype.hasOwnProperty.call(D,k);
 return V})();

let _K=null;const K0=()=>_K;const DK=(n,f)=>window.TLGV_DANGKY(n,(p,K)=>{_K=K;return f(p)});
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const N=x=>(+x).toFixed(1);
const TX=(x,y,s,o={})=>`<text x="${N(x)}" y="${N(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||16}" fill="${o.m||'#263238'}"${o.d?' font-weight="bold"':''}>${E(s)}</text>`;
const RC=(x,y,w,h,f,m,r,sw)=>`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(h)}" rx="${r||0}" fill="${f||'none'}" stroke="${m||'none'}" stroke-width="${sw||1.5}"/>`;
const OQ=(x,y,w,h,c)=>RC(x-w/2,y-h/2,w,h,'#fff8e1','#f9a825',6,2.2).replace('/>',' stroke-dasharray="5 3"/>')+TX(x,y+(c||18)*0.36,'?',{c:c||18,d:1,m:'#ef6c00'});
const SV=(K,w,h,b)=>K.svg(Math.round(w),Math.round(h),b);
const nguyen=(x,a,b)=>{x=String(x==null?'':x).trim();if(!/^-?\d+$/.test(x))return null;const n=+x;return n>=a&&n<=b?n:null};
const hash=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let t=seed>>>0;return()=>{t+=0x6D2B79F5;let r=Math.imul(t^t>>>15,1|t);r^=r+Math.imul(r^r>>>7,61|r);return((r^r>>>14)>>>0)/4294967296}};
const THU=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
/* nhóm vật xếp hàng (tối đa per mỗi hàng), trả {s,w,h} */
const nhom=(k,n,x0,y0,per,c,dx)=>{dx=dx||42;let s='';for(let i=0;i<n;i++){const r=Math.floor(i/per),q=i%per;s+=TH1V[k](x0+21+q*dx,y0+22+r*44,1,c)}return {s,w:Math.min(n,per)*dx,h:Math.ceil(n/per)*44}};

/* 1) th1_gop:<vật>:<a>:<b>[:them] — hai nhóm vật (khác màu) để gộp; them: nhóm sau đang "thêm vào" (mũi tên) */
DK('th1_gop',p=>{const k=TH1V.co(p[0])?p[0]:'tao',a=nguyen(p[1],0,10),b=nguyen(p[2],0,10);if(a==null||b==null)return '';const them=p[3]==='them';
 const per=5,wa=Math.max(1,Math.min(a,per))*42,wb=Math.max(1,Math.min(b,per))*42,ha=Math.max(1,Math.ceil(a/per))*44,hb=Math.max(1,Math.ceil(b/per))*44,H=Math.max(ha,hb)+40;
 let s='',x=12;const W=12+wa+24+70+wb+24+12;
 s+=RC(x,14,wa+24,H-28,'#fffde7','#fbc02d',14,2);s+=nhom(k,a,x+12,14+(H-28-ha)/2,per).s;x+=wa+24;
 if(them){s+=`<path d="M${x+60} ${H/2-12} Q${x+35} ${H/2-40} ${x+10} ${H/2-12}" fill="none" stroke="#1e88e5" stroke-width="3" stroke-dasharray="6 4"/><polygon points="${x+6},${H/2-8} ${x+18},${H/2-12} ${x+9},${H/2-20}" fill="#1e88e5"/>`+TX(x+35,H/2+16,'thêm',{c:15,m:'#1565c0',d:1})}
 else s+=TX(x+35,H/2+14,'+',{c:40,d:1,m:'#1565c0'});
 x+=70;s+=RC(x,14,wb+24,H-28,'#e3f2fd','#42a5f5',14,2);s+=nhom(k,b,x+12,14+(H-28-hb)/2,per,TH1V.mau2[k]).s;
 return SV(K0(),W,H,s)});

/* 2) th1_bot:<vật>:<a>:<b>[:bay|gach] — a vật, b vật bị bớt đi (gạch chéo / đang rời đi) */
DK('th1_bot',p=>{const k=TH1V.co(p[0])?p[0]:'bong',a=nguyen(p[1],1,10),b=nguyen(p[2],0,10);if(a==null||b==null||b>a)return '';const bay=p[3]==='bay';
 const per=5,giu=a-b,nv=bay?Math.max(giu,1):a,W=Math.max(300,Math.min(nv,per)*48+40+(bay?150:0)),rows=Math.ceil(nv/per);let s='',H=rows*50+40;
 for(let i=0;i<a;i++){const r=Math.floor(i/per),q=i%per;const x=30+q*48,y=34+r*50;
  if(bay&&i>=giu){continue}
  s+=TH1V[k](x,y,1.05);if(!bay&&i>=giu)s+=`<path d="M${x-15} ${y-15} L${x+15} ${y+15} M${x+15} ${y-15} L${x-15} ${y+15}" stroke="#d32f2f" stroke-width="3.2" stroke-linecap="round"/>`}
 if(bay&&b>0){const bx=Math.min(nv,per)*48+60;s+=`<path d="M${bx-30} ${H/2} L${bx+6} ${H/2}" stroke="#90a4ae" stroke-width="2.5" stroke-dasharray="6 4"/><polygon points="${bx+12},${H/2} ${bx+2},${H/2-6} ${bx+2},${H/2+6}" fill="#90a4ae"/>`;
  for(let j=0;j<b;j++){const r=Math.floor(j/3),q=j%3;s+=`<g opacity=".6">${TH1V[k](bx+30+q*38,30+r*44,0.95)}</g>`}H=Math.max(H,Math.ceil(b/3)*44+24)}
 return SV(K0(),W,H,RC(4,4,W-8,H-8,'#fafafa','#cfd8dc',12,1.5)+s)});

/* 3) th1_khung:<a>:<b>[:20] — khung 10 ô (hoặc hai khung = 20 ô), a chấm đỏ, b chấm xanh, ô còn lại để trống */
DK('th1_khung',p=>{const n20=p[2]==='20',C=n20?20:10,a=nguyen(p[0],0,C),b=nguyen(p[1],0,C);if(a==null||b==null||a+b>C)return '';
 const cs=50,W=5*cs+24,Hk=2*cs;let s='';const fr=n20?2:1,H=fr*(Hk+14)+10;
 for(let f=0;f<fr;f++){const y0=10+f*(Hk+14);s+=RC(12,y0,5*cs,Hk,'#fff','#5d4037',4,3);for(let i=1;i<5;i++)s+=`<line x1="${12+i*cs}" y1="${y0}" x2="${12+i*cs}" y2="${y0+Hk}" stroke="#5d4037" stroke-width="2"/>`;s+=`<line x1="12" y1="${y0+cs}" x2="${12+5*cs}" y2="${y0+cs}" stroke="#5d4037" stroke-width="2"/>`;
  for(let i=0;i<10;i++){const idx=f*10+i,x=12+(i%5)*cs+cs/2,y=y0+Math.floor(i/5)*cs+cs/2;if(idx<a)s+=TH1V.cham(x,y,1.25);else if(idx<a+b)s+=TH1V.cham(x,y,1.25,'#42a5f5')}}
 return SV(K0(),W,H,s)});

/* 4) th1_nhay:<đầu>:<cuối>:<từ>:<b> — tia số đầu..cuối (≤ 20 khoảng), ếch đứng ở "từ", nhảy |b| bước (b>0 sang phải, b<0 sang trái); vạch đích ghi ô '?' */
DK('th1_nhay',p=>{const d=nguyen(p[0],0,100),c=nguyen(p[1],0,100),t=nguyen(p[2],0,100),b=nguyen(p[3],-20,20);if([d,c,t,b].some(x=>x==null)||c<=d||c-d>20||t<d||t>c||t+b<d||t+b>c||b===0)return '';
 const u=Math.min(52,Math.floor(560/(c-d))),W=(c-d)*u+70,Y=118,X=x=>35+(x-d)*u,H=168,dich=t+b;let s='';
 s+=`<line x1="20" y1="${Y}" x2="${W-14}" y2="${Y}" stroke="#37474f" stroke-width="2.5"/><polygon points="${W-6},${Y} ${W-18},${Y-6} ${W-18},${Y+6}" fill="#37474f"/>`;
 for(let x=d;x<=c;x++){s+=`<line x1="${X(x)}" y1="${Y-7}" x2="${X(x)}" y2="${Y+7}" stroke="#37474f" stroke-width="2"/>`;s+=x===dich?OQ(X(x),Y+28,28,26,17):TX(X(x),Y+30,String(x),{c:u<34?14:17,d:x===t?1:0,m:x===t?'#c62828':'#263238'})}
 const st=b>0?1:-1;for(let i=0;i<Math.abs(b);i++){const x1=X(t+st*i),x2=X(t+st*(i+1)),xm=(x1+x2)/2,hh=Math.min(34,u*0.7);s+=`<path d="M${N(x1)} ${Y-6} Q${N(xm)} ${Y-6-hh*1.6} ${N(x2)} ${Y-6}" fill="none" stroke="${b>0?'#43a047':'#e53935'}" stroke-width="2.6"/><polygon points="${N(x2)},${Y-6} ${N(x2-st*7)},${Y-13} ${N(x2-st*2)},${Y-15}" fill="${b>0?'#43a047':'#e53935'}"/>`}
 const ex=X(t);s+=`<g transform="translate(${N(ex)} ${Y-58})"><ellipse cx="0" cy="12" rx="15" ry="11" fill="#7cb342" stroke="#33691e" stroke-width="1.5"/><circle cx="-7" cy="0" r="6" fill="#9ccc65" stroke="#33691e" stroke-width="1.3"/><circle cx="7" cy="0" r="6" fill="#9ccc65" stroke="#33691e" stroke-width="1.3"/><circle cx="-7" cy="0" r="2.4" fill="#000"/><circle cx="7" cy="0" r="2.4" fill="#000"/><path d="M-6 14 q6 5 12 0" stroke="#33691e" stroke-width="1.6" fill="none"/><path d="M-14 20 l-6 5 M14 20 l6 5" stroke="#33691e" stroke-width="2.5"/></g>`;
 return SV(K0(),W,H,s)});

/* 5) th1_thap:<trái>:<phải> — hai tháp khối lập phương để so sánh; mỗi bên là số (0–10) hoặc tổng "a+b" (hai màu); giữa có ô '?' điền dấu */
DK('th1_thap',p=>{const doc=x=>{const m=String(x||'').trim().match(/^(\d{1,2})(?:\s*\+\s*(\d{1,2}))?$/);if(!m)return null;const a=+m[1],b=m[2]!=null?+m[2]:0;if(a+b>10)return null;return {a,b,nhan:m[2]!=null?a+' + '+b:String(a)}};
 const L=doc(p[0]),R=doc(p[1]);if(!L||!R)return '';const cs=24,top=14,Hm=10*cs,W=320,H=top+Hm+60,G=top+Hm+8;let s='';
 const thap=(x,o)=>{let t='';for(let i=0;i<o.a+o.b;i++){const y=G-(i+1)*cs,f=i<o.a?'#ffb74d':'#81d4fa',m=i<o.a?'#e65100':'#0277bd';t+=RC(x-cs/2*1.6,y,cs*1.6,cs,f,m,3,1.6)}t+=TX(x,G+30,o.nhan,{c:20,d:1});return t};
 s+=`<line x1="20" y1="${G}" x2="${W-20}" y2="${G}" stroke="#8d6e63" stroke-width="3"/>`+thap(90,L)+thap(W-90,R)+OQ(W/2,G+24,40,34,22);
 return SV(K0(),W,H,s)});

/* 6) th1_ghep:<vật1>:<n1>:<vật2>:<n2> — hai hàng vật khác loại (xếp lệch nhau, không thẳng cột) để so sánh số lượng */
DK('th1_ghep',p=>{const k1=TH1V.co(p[0])?p[0]:'tho',k2=TH1V.co(p[2])?p[2]:'carot',a=nguyen(p[1],1,10),b=nguyen(p[3],1,10);if(a==null||b==null)return '';
 const W=Math.max(a,b)*50+60,H=150;let s=RC(4,4,W-8,H-8,'#f1f8e9','#aed581',14,1.5);
 const row=(k,n,y,off)=>{let t='';const sp=(W-60)/n;for(let i=0;i<n;i++)t+=TH1V[k](30+off*sp+i*sp+sp/2*(1-off),y,1.1);return t};
 s+=row(k1,a,44,0)+row(k2,b,108,a===b?0:0.5);
 return SV(K0(),W,H,s)});

/* 7) th1_canh:<loại>=<số>,…[:<số hạt giống>] — vật hoặc hình phẳng đặt rải rác (không chồng nhau) để đếm theo loại.
   loại: các vật của TH1V hoặc hình: htron, hvuong, htg, hcn */
const HINH={htron:(x,y,z,c)=>`<circle cx="${N(x)}" cy="${N(y)}" r="${N(16*z)}" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>`,
 hvuong:(x,y,z,c)=>RC(x-15*z,y-15*z,30*z,30*z,c,'rgba(0,0,0,.35)',1,1.5),
 hcn:(x,y,z,c,r)=>r>0.5?RC(x-11*z,y-19*z,22*z,38*z,c,'rgba(0,0,0,.35)',1,1.5):RC(x-21*z,y-11*z,42*z,22*z,c,'rgba(0,0,0,.35)',1,1.5),
 htg:(x,y,z,c,r)=>{const a=Math.floor(r*4);const P=[[[0,-17],[17,14],[-17,14]],[[-15,-14],[17,14],[-15,14]],[[0,15],[17,-14],[-17,-14]],[[-16,-15],[16,-15],[-16,15]]][a].map(q=>N(x+q[0]*z)+','+N(y+q[1]*z)).join(' ');return `<polygon points="${P}" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>`}};
const MAUH=['#ef9a9a','#90caf9','#a5d6a7','#fff59d','#ffcc80','#ce93d8','#80deea'];
DK('th1_canh',p=>{const ds=String(p[0]||'').split(',').map(x=>x.split('=')).filter(x=>x.length===2);if(!ds.length||ds.length>5)return '';let tong=0;const L=[];
 for(const [k,v] of ds){const n=nguyen(v,0,12);if(n==null||!(TH1V.co(k)||Object.prototype.hasOwnProperty.call(HINH,k)))return '';tong+=n;for(let i=0;i<n;i++)L.push(k)}
 if(tong<1||tong>30)return '';const R=rng(hash(p.join(':')+'#'+(p[1]||'')));
 const cols=tong<=12?4:tong<=16?5:6,rows=Math.ceil(tong/cols)+(tong>4?1:0),cw=76,ch=66,W=cols*cw+20,H=rows*ch+20;
 const o=[];for(let i=0;i<cols*rows;i++)o.push(i);for(let i=o.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
 for(let i=L.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[L[i],L[j]]=[L[j],L[i]]}
 let s=RC(4,4,W-8,H-8,'#fbfbf5','#d7ccc8',14,1.5);
 L.forEach((k,i)=>{const cell=o[i],x=10+(cell%cols)*cw+cw/2+(R()-0.5)*18,y=10+Math.floor(cell/cols)*ch+ch/2+(R()-0.5)*12;
  if(Object.prototype.hasOwnProperty.call(HINH,k))s+=HINH[k](x,y,(0.9+R()*0.4)*1.15,MAUH[Math.floor(R()*MAUH.length)],R());else s+=TH1V[k](x,y,1.05)});
 return SV(K0(),W,H,s)});

/* 8) th1_que:<a>[:+|-|ss:<b>][:bang] — que tính: bó 1 chục (buộc dây đỏ) và que lẻ.
   một số: bó + que lẻ (thêm :bang → bảng Chục | Đơn vị với ô '?');  + / -: hai hàng que (trừ: phần bớt đi gạch chéo) và bảng đặt tính theo cột, hàng kết quả '?';
   ss: hai nhóm A, B và dòng "a ? b" */
const BO=(x,y)=>{let t='';for(let i=0;i<10;i++)t+=RC(x+i*2.2,y,4,52,'#ffcc80','#e65100',1.5,0.8);return t+RC(x-2,y+22,28,7,'#e53935','#b71c1c',2,1)};
const QUE=(x,y)=>RC(x,y,5,52,'#ffe0b2','#e65100',1.5,1);
const veQue=(n,x,y,gach)=>{const c=Math.floor(n/10),d=n%10;let s='',xx=x;const gc=gach?Math.floor(gach/10):0,gd=gach?gach%10:0;
 for(let i=0;i<c;i++){s+=BO(xx,y);if(gach&&i>=c-gc)s+=`<path d="M${xx-4} ${y+2} L${xx+30} ${y+50} M${xx+30} ${y+2} L${xx-4} ${y+50}" stroke="#d32f2f" stroke-width="3" stroke-linecap="round"/>`;xx+=36}
 if(c&&d)xx+=8;for(let i=0;i<d;i++){s+=QUE(xx,y);if(gach&&i>=d-gd)s+=`<path d="M${xx-3} ${y+16} L${xx+8} ${y+36} M${xx+8} ${y+16} L${xx-3} ${y+36}" stroke="#d32f2f" stroke-width="2.4" stroke-linecap="round"/>`;xx+=gach?16:13}
 return {s,w:xx-x}};
DK('th1_que',p=>{const a=nguyen(p[0],0,99);if(a==null)return '';const op=p[1];if(a===0&&(op==null||op===''||op==='bang'))return '';
 if(op==null||op===''||op==='bang'){const v=veQue(a,20,26);const bang=op==='bang'||p[2]==='bang';let s=v.s;let W=Math.max(200,v.w+40);
  if(bang){const x0=W;s+=RC(x0,14,140,34,'#e3f2fd','#1e88e5',0,1.5)+RC(x0,48,140,40,'#fff','#1e88e5',0,1.5)+`<line x1="${x0+70}" y1="14" x2="${x0+70}" y2="88" stroke="#1e88e5" stroke-width="1.5"/>`+TX(x0+35,37,'Chục',{c:15,d:1,m:'#0d47a1'})+TX(x0+105,37,'Đơn vị',{c:15,d:1,m:'#0d47a1'})+OQ(x0+35,68,30,28,17)+OQ(x0+105,68,30,28,17);W+=160}
  return SV(K0(),W,104,s)}
 const b=nguyen(p[2],0,99);if(b==null)return '';
 if(op==='ss'){const A=veQue(a,46,30),B=veQue(b,46,112);const W=Math.max(A.w,B.w)+80;let s=TX(22,62,'A',{c:20,d:1,m:'#c62828'})+TX(22,144,'B',{c:20,d:1,m:'#1565c0'})+A.s+B.s;let H=180;
  if(p[3]==='so'){s+=TX(W/2-40,H+14,String(a),{c:22,d:1})+OQ(W/2,H+6,36,32,20)+TX(W/2+40,H+14,String(b),{c:22,d:1});H+=40}return SV(K0(),W,H,s)}
 if(op!=='+'&&op!=='-')return '';if(op==='+'&&a+b>99)return '';if(op==='-'&&(b>a||(b%10)>(a%10)))return '';if(op==='+'&&(a%10)+(b%10)>9)return '';
 let s='',W;if(op==='+'){const A=veQue(a,20,24),B=veQue(b,20,96);s+=A.s+B.s;W=Math.max(A.w,B.w,180)+50}else{const A=veQue(a,20,40,b);s+=A.s;W=Math.max(A.w,180)+50}
 const x0=W,cw=46,rh=34,y0=12;const dg=n=>[n>=10?String(Math.floor(n/10)):'',String(n%10)];
 s+=RC(x0,y0,2*cw+30,rh,'#e3f2fd','#1e88e5',0,1.2)+TX(x0+30+cw/2,y0+23,'Chục',{c:13,d:1,m:'#0d47a1'})+TX(x0+30+cw*1.5,y0+23,'Đ.vị',{c:13,d:1,m:'#0d47a1'});
 const ra=dg(a),rb=dg(b);[ra,rb].forEach((r,i)=>{const y=y0+rh*(i+1)+24;r.forEach((t,j)=>{if(t)s+=TX(x0+30+cw*j+cw/2,y,t,{c:22,d:1})})});
 s+=TX(x0+14,y0+rh+40,op==='+'?'+':'−',{c:24,d:1,m:'#c62828'});s+=`<line x1="${x0+18}" y1="${y0+3*rh+6}" x2="${x0+30+2*cw}" y2="${y0+3*rh+6}" stroke="#263238" stroke-width="2"/>`;
 s+=OQ(x0+30+cw/2,y0+3*rh+28,32,30,18)+OQ(x0+30+cw*1.5,y0+3*rh+28,32,30,18);
 return SV(K0(),W+2*cw+50,Math.max(op==='+'?168:120,y0+3*rh+52),s)});

/* 9) th1_thuoc:<vật but|bang|que|la>:<đầu>:<cuối>[:<vạch cuối của thước 10–15>] — vật đặt trên thước xăng-ti-mét, từ vạch đầu đến vạch cuối */
DK('th1_thuoc',p=>{const k=p[0],d=nguyen(p[1],0,14),c=nguyen(p[2],1,15);if(d==null||c==null||c<=d)return '';let M=nguyen(p[3],10,15);if(M==null)M=Math.max(10,c+1);if(c>M)M=c;
 const u=36,x0=24,W=M*u+48,H=150,Y=82;let s='';const X=x=>x0+x*u;
 const L=X(c)-X(d);
 if(k==='bang')s+=RC(X(d),Y-36,L,26,'#ef9a9a','#c62828',2,1.6);
 else if(k==='que')s+=RC(X(d),Y-26,L,9,'#ffcc80','#e65100',3,1.4);
 else if(k==='la'){s+=`<path d="M${X(d)} ${Y-22} Q${X(d)+L*0.45} ${Y-52} ${X(c)} ${Y-22} Q${X(d)+L*0.45} ${Y+4} ${X(d)} ${Y-22}Z" fill="#a5d6a7" stroke="#2e7d32" stroke-width="1.6"/><line x1="${X(d)}" y1="${Y-22}" x2="${X(c)}" y2="${Y-22}" stroke="#2e7d32" stroke-width="1.3"/>`}
 else{const t=Math.min(18,L*0.25);s+=RC(X(d),Y-34,Math.max(4,L-t),18,'#ffca28','#f57f17',2,1.5)+RC(X(d),Y-34,Math.min(8,L*0.15),18,'#ef9a9a','#c62828',1,1)+`<polygon points="${N(X(c)-t)},${Y-34} ${N(X(c))},${Y-25} ${N(X(c)-t)},${Y-16}" fill="#ffe0b2" stroke="#f57f17" stroke-width="1.5"/><polygon points="${N(X(c)-t*0.3)},${Y-28} ${N(X(c))},${Y-25} ${N(X(c)-t*0.3)},${Y-22}" fill="#424242"/>`}
 s+=`<line x1="${X(d)}" y1="${Y-40}" x2="${X(d)}" y2="${Y}" stroke="#78909c" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="${X(c)}" y1="${Y-40}" x2="${X(c)}" y2="${Y}" stroke="#78909c" stroke-width="1.3" stroke-dasharray="4 3"/>`;
 s+=RC(x0-14,Y,M*u+28,48,'#fff9c4','#f9a825',4,1.8);for(let i=0;i<=M;i++){s+=`<line x1="${X(i)}" y1="${Y}" x2="${X(i)}" y2="${Y+16}" stroke="#37474f" stroke-width="1.6"/>`;if(i<M)s+=`<line x1="${X(i)+u/2}" y1="${Y}" x2="${X(i)+u/2}" y2="${Y+9}" stroke="#78909c" stroke-width="1"/>`;s+=TX(X(i),Y+34,String(i),{c:15})}
 s+=TX(X(0)+14,Y+46,'cm',{c:11,m:'#5d4037'});
 return SV(K0(),W,H,s)});

/* 10) th1_dongho3:<h1>[,<h2>,…] (1–4 đồng hồ, giờ đúng 1–12) — từ 2 đồng hồ trở lên có nhãn A, B, C, D */
const DONGHO=(cx,cy,r,h,mau)=>{let s=`<circle cx="${cx}" cy="${cy}" r="${r+6}" fill="${mau}" stroke="rgba(0,0,0,.3)" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#455a64" stroke-width="1.5"/>`;
 for(let i=1;i<=12;i++){const a=(i*30-90)*Math.PI/180;s+=TX(cx+(r-13)*Math.cos(a),cy+(r-13)*Math.sin(a)+5,String(i),{c:r>45?14:12,d:1});s+=`<line x1="${N(cx+(r-2)*Math.cos(a))}" y1="${N(cy+(r-2)*Math.sin(a))}" x2="${N(cx+(r-5)*Math.cos(a))}" y2="${N(cy+(r-5)*Math.sin(a))}" stroke="#455a64" stroke-width="1.5"/>`}
 const ah=((h%12)*30-90)*Math.PI/180;s+=`<line x1="${cx}" y1="${cy}" x2="${N(cx+r*0.42*Math.cos(ah))}" y2="${N(cy+r*0.42*Math.sin(ah))}" stroke="#263238" stroke-width="5" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${N(cy-r*0.6)}" stroke="#c62828" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4" fill="#263238"/>`;return s};
DK('th1_dongho3',p=>{const hs=String(p[0]||'').split(',').map(x=>nguyen(x,1,12));if(hs.length<1||hs.length>4||hs.some(x=>x==null))return '';const W=hs.length*150+10,H=hs.length>1?180:160;let s='';const MAU=['#ffcc80','#a5d6a7','#90caf9','#f48fb1'];
 hs.forEach((h,i)=>{const cx=80+i*150;s+=DONGHO(cx,84,58,h,MAU[i])+(hs.length>1?TX(cx,172,String.fromCharCode(65+i),{c:20,d:1,m:'#1565c0'}):'')});return SV(K0(),W,H,s)});

/* 11) th1_hoatuan:<hôm qua>:<hôm nay>:<ngày mai> — ba bông hoa ghi thứ (0 = Thứ Hai … 6 = Chủ nhật, '?' = ô cần tìm) */
DK('th1_hoatuan',p=>{const v=[0,1,2].map(i=>p[i]==='?'?'?':nguyen(p[i],0,6));if(v.some(x=>x==null))return '';const W=470,H=210;let s='';const MAU=['#f48fb1','#81d4fa','#fff176'],TEN=['Hôm qua','Hôm nay','Ngày mai'];
 v.forEach((t,i)=>{const cx=80+i*155,cy=80;s+=`<path d="M${cx} ${cy+40} Q${cx-6} ${cy+80} ${cx} ${cy+100}" stroke="#43a047" stroke-width="5" fill="none"/><ellipse cx="${cx+14}" cy="${cy+78}" rx="14" ry="6" fill="#66bb6a" transform="rotate(-30 ${cx+14} ${cy+78})"/>`;
  for(let j=0;j<8;j++){const a=j*Math.PI/4;s+=`<ellipse cx="${N(cx+36*Math.cos(a))}" cy="${N(cy+36*Math.sin(a))}" rx="20" ry="14" fill="${MAU[i]}" stroke="rgba(0,0,0,.25)" stroke-width="1.2" transform="rotate(${j*45} ${N(cx+36*Math.cos(a))} ${N(cy+36*Math.sin(a))})"/>`}
  s+=`<circle cx="${cx}" cy="${cy}" r="33" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width="1.2"/>`;
  if(t==='?')s+=OQ(cx,cy,36,34,22);else{const w=THU[t].split(' ');s+=w.length>1?TX(cx,cy-3,w[0],{c:14,d:1})+TX(cx,cy+15,w[1],{c:14,d:1}):TX(cx,cy+5,w[0],{c:14,d:1})}
  s+=TX(cx,H-6,TEN[i],{c:16,d:1,m:'#37474f'})});
 return SV(K0(),W,H,s)});

/* 12) th1_tolich:<thứ 0–6 hoặc ?>:<ngày 1–31 hoặc ?>:<tháng 1–12 hoặc ?> — tờ lịch ngày (bóc từng tờ) */
DK('th1_tolich',p=>{const t=p[0]==='?'?'?':nguyen(p[0],0,6),d=p[1]==='?'?'?':nguyen(p[1],1,31),m=p[2]==='?'?'?':nguyen(p[2],1,12);if(t==null||d==null||m==null)return '';
 const W=220,H=250;let s=RC(20,20,180,214,'#fff','#b0bec5',10,2)+RC(20,20,180,50,'#e53935','#c62828',10,2)+RC(21,52,178,18,'#e53935','none',0,0);
 s+=`<circle cx="70" cy="22" r="5" fill="#90a4ae"/><circle cx="150" cy="22" r="5" fill="#90a4ae"/>`;
 s+=m==='?'?TX(92,54,'THÁNG',{c:19,d:1,m:'#fff'})+OQ(150,48,34,30,19):TX(110,54,'THÁNG '+m,{c:21,d:1,m:'#fff'});
 s+=d==='?'?OQ(110,132,72,64,44):TX(110,152,String(d),{c:66,d:1,m:t===6?'#c62828':'#1a237e'});
 s+=t==='?'?OQ(110,204,90,32,20):TX(110,212,THU[t],{c:22,d:1,m:t===6?'#c62828':'#37474f'});
 return SV(K0(),W,H,s)});

/* 13) th1_ke:<9 ô cách nhau ','> — kệ 3 ngăn × 3 cột, mỗi ô một đồ vật (mã TH1V) hoặc '-' */
DK('th1_ke',p=>{const o=String(p[0]||'').split(',');if(o.length!==9||o.some(k=>k!=='-'&&!TH1V.co(k)))return '';const cw=100,ch=82,W=3*cw+60,H=3*ch+66;
 let s=RC(20,12,3*cw+20,3*ch+20,'#d7a86e','#8d5524',6,3);for(let r=0;r<3;r++)s+=RC(30,22+r*ch,3*cw,ch-6,'#fff3e0','#a1887f',2,1.2);
 for(let c=1;c<3;c++)s+=`<line x1="${30+c*cw}" y1="22" x2="${30+c*cw}" y2="${16+3*ch}" stroke="#d7ccc8" stroke-width="1.5" stroke-dasharray="5 4"/>`;
 o.forEach((k,i)=>{if(k==='-')return;const r=Math.floor(i/3),c=i%3;s+=TH1V[k](30+c*cw+cw/2,22+r*ch+ch/2-4,1.45)});
 s+=TX(30+cw/2,H-10,'bên trái',{c:14,d:1,m:'#6d4c41'})+TX(30+2.5*cw,H-10,'bên phải',{c:14,d:1,m:'#6d4c41'});
 return SV(K0(),W,H,s)});

/* 14) th1_hop:<vật>:<số ở ngoài>:<tổng> — hộp đậy nắp có dấu '?' (vật bên trong không nhìn thấy) và các vật ở ngoài hộp; nhãn "Tất cả: n" */
DK('th1_hop',p=>{const k=TH1V.co(p[0])?p[0]:'bong',a=nguyen(p[1],0,10),n=nguyen(p[2],1,10);if(a==null||n==null||a>n)return '';const per=5,W=Math.max(380,190+Math.min(a,per)*44+40),H=Math.max(160,Math.ceil(a/per)*46+70);
 let s=RC(20,50,140,92,'#ffe0b2','#e65100',6,2.2)+RC(12,36,156,22,'#ffb74d','#e65100',5,2.2)+OQ(90,100,44,40,26);
 s+=nhom(k,a,186,(H-Math.ceil(Math.max(a,1)/per)*44)/2+8,per,null,44).s;
 s+=RC(W-128,6,120,28,'#e8f5e9','#43a047',14,1.5)+TX(W-68,26,'Tất cả: '+n,{c:16,d:1,m:'#2e7d32'});
 return SV(K0(),W,H,s)});

/* 15) th1_bang:<+|->:<hàng 1>:<hàng 2>:<hàng 3> — bảng cộng/trừ kiểu SGK (mỗi hàng các số cách ',', '?' = ô cần điền) */
DK('th1_bang',p=>{const op=p[0];if(op!=='+'&&op!=='-')return '';const R=[p[1],p[2],p[3]].map(x=>String(x||'').split(','));const n=R[0].length;if(n<2||n>9||R.some(r=>r.length!==n||r.some(v=>v!=='?'&&nguyen(v,0,100)==null)))return '';
 const cw=48,rh=40,W=cw*(n+1)+24,H=3*rh+24;let s=RC(12,12,cw,2*rh,'#e3f2fd','#64b5f6',0,1.5)+TX(12+cw/2,12+rh+9,op==='+'?'+':'−',{c:26,d:1,m:'#1565c0'})+RC(12,12+2*rh,cw,rh,'#fff','#64b5f6',0,1.5);
 R.forEach((r,i)=>r.forEach((v,j)=>{const x=12+cw*(j+1),y=12+i*rh;s+=RC(x,y,cw,rh,i<2?'#e3f2fd':'#fff','#64b5f6',0,1.5);s+=v==='?'?OQ(x+cw/2,y+rh/2,30,28,18):TX(x+cw/2,y+rh/2+7,v,{c:20,d:1,m:i<2?'#0d47a1':'#263238'})}));
 return SV(K0(),W,H,s)});

/* 16) th1_manh:<số giữa 11–90>:<ô hỏi t|d|l|r|c> — mảnh ghép hình chữ thập cắt từ bảng các số từ 1 đến 100 (trên = −10, dưới = +10, trái = −1, phải = +1) */
DK('th1_manh',p=>{const n=nguyen(p[0],12,89);const q=p[1];if(n==null||!/^[tdlrc]$/.test(q||'')||n%10===0||n%10===1)return '';const cs=62,W=3*cs+40,H=3*cs+40;
 const O={t:[1,0,n-10],l:[0,1,n-1],c:[1,1,n],r:[2,1,n+1],d:[1,2,n+10]};let s='';
 for(const k in O){const [c,r,v]=O[k],x=20+c*cs,y=20+r*cs;s+=RC(x,y,cs,cs,k===q?'#fff8e1':'#e8f5e9','#2e7d32',4,2);s+=k===q?OQ(x+cs/2,y+cs/2,40,36,24):TX(x+cs/2,y+cs/2+9,String(v),{c:26,d:1,m:'#1b5e20'})}
 return SV(K0(),W,H,s)});

/* 17) th1_oo:<d1>,<d2>[,<d3>] — các băng giấy (đỏ, xanh, vàng) trên lưới ô vuông 1 cm, có chú thích 1 cm */
DK('th1_oo',p=>{const L=String(p[0]||'').split(',').map(x=>nguyen(x,1,15));if(L.length<2||L.length>3||L.some(x=>x==null))return '';const u=30,M=Math.max(...L)+2,x0=60,y0=34,W=x0+M*u+20,H=y0+(L.length*2)*u+30;
 let s='';for(let i=0;i<=M;i++)s+=`<line x1="${x0+i*u}" y1="${y0}" x2="${x0+i*u}" y2="${y0+L.length*2*u}" stroke="#90caf9" stroke-width="1"/>`;for(let j=0;j<=L.length*2;j++)s+=`<line x1="${x0}" y1="${y0+j*u}" x2="${x0+M*u}" y2="${y0+j*u}" stroke="#90caf9" stroke-width="1"/>`;
 s+=`<line x1="${x0}" y1="${y0-10}" x2="${x0+u}" y2="${y0-10}" stroke="#37474f" stroke-width="1.5"/><line x1="${x0}" y1="${y0-14}" x2="${x0}" y2="${y0-6}" stroke="#37474f" stroke-width="1.5"/><line x1="${x0+u}" y1="${y0-14}" x2="${x0+u}" y2="${y0-6}" stroke="#37474f" stroke-width="1.5"/>`+TX(x0+u+30,y0-5,'1 cm',{c:13});
 const MAU=[['#ef5350','#c62828'],['#42a5f5','#1565c0'],['#ffee58','#f9a825']];
 L.forEach((l,i)=>{const y=y0+(2*i+0.5)*u,xs=x0+u*(i===1?1:0);s+=RC(xs,y,l*u,u,MAU[i][0],MAU[i][1],0,1.5)+TX(x0-24,y+u*0.75,String.fromCharCode(65+i),{c:18,d:1,m:MAU[i][1]})});
 return SV(K0(),W,H,s)});

window.TH1V=window.TH1V||TH1V;
})();
;
/* ============================================================
   dg_th2.js — BỘ VẼ HÌNH MINH HOẠ TOÁN LỚP 2 (KNTT) – tự vẽ DẠNG hình SGK bằng SVG sơ đồ
   Nạp SAU hinhanh.js. Đăng kí qua window.TLGV_DANGKY('th2_…', (p,K)=>'<svg…>').
   Màu nhạt dịu, hình to, dễ đếm. Phần cần tìm luôn là ô '?' (không lộ đáp án).
   Danh sách:
   - th2_haihang:<vật1>:<n1>:<vật2>:<n2>[:<nhãn1>:<nhãn2>][:khong]  hai hàng đồ vật xếp thẳng cột (hơn/kém, nhiều hơn/ít hơn); ngoặc '?' trên phần dôi ra (':khong' = không vẽ ngoặc)
   - th2_sdoan:<Tên1>:<Tên2>:<a>:<b>:<nhãn1>:<nhãn2>:<nhãn phần hơn/kém>   sơ đồ đoạn thẳng hai đại lượng (a, b chỉ để dựng tỉ lệ, không in)
   - th2_khung10:<cong|tru>:<a>:<b>   khung 10 ô chấm tròn (cộng/trừ qua 10)
   - th2_thuoc:<đầu>:<cuối>[:<A>,<B>]  thước kẻ xăng-ti-mét, đoạn thẳng đặt từ vạch <đầu> đến vạch <cuối>
   - th2_ca:tong:<l1>,<l2>,…:<nhãn bình>   các ca ghi số lít đổ vào bình | th2_ca:coc:<A>=<n>,<B>=<m>  bình rót ra các cốc
   - th2_hinhlan:<tg|tgt|tu|hcn|vuong|thang|thoi|tron|ngu|luc>,…   hàng hình phẳng để nhận dạng, đếm (đánh số 1, 2, 3…)
   - th2_lanvat:<vật>=<n>,…   các đồ vật bày lẫn lộn trong khung (để đếm, kiểm đếm)
   - th2_mang:<vật>:<số hàng>:<số cột>   đồ vật xếp thành hàng, cột (phép nhân)
   - th2_duong:<Tên>=<l1>,<l2>,…[|<Tên>=…][:dv=<cm|m|km>][:dau=<chữ>][:cuoi=<chữ>]  một đường gấp khúc (Tên = tên các đỉnh, vd ABCD) hoặc nhiều con đường (Tên = A, B, C)
   - th2_quang:<điểm1>,<điểm2>,…:<nhãn đoạn1>,<nhãn đoạn2>,…[:<nhãn cả quãng>]  quãng đường thẳng qua các điểm
   - th2_ss3:<a>:<b>[:an]   hai số biểu diễn bằng tấm trăm, thanh chục, khối đơn vị; ô '?' để điền dấu (:an = ẩn số, HS đọc số từ hình)
   - th2_chianhom:<vật>:<tổng>:<mỗi phần>:<đồ chứa>   chia theo nhóm: tất cả đồ vật, một đồ chứa mẫu, '?' đồ chứa (đồ chứa: dia|hop|lo|tui)
   - th2_bdtranh:<tiêu đề>:<vật>=<nhãn>=<n>,…   biểu đồ tranh nằm ngang, mỗi biểu tượng ứng với 1 (2–4 hàng, n ≤ 12)
   - th2_tien:<mệnh giá>,…   các tờ tiền 100, 200, 500, 1 000 đồng (tối đa 8 tờ)
   vật: ga vit ngong chim ca tho cam tao xoai hoa sao bong keo thuyen bi but trung qua la nam
   ============================================================ */
(function(){
'use strict';
if(typeof window==='undefined'||typeof window.TLGV_DANGKY!=='function')return;
const DK=window.TLGV_DANGKY;
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const f=x=>String(Math.round(x*10)/10);
const SVG=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w)}" height="${Math.ceil(h)}" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" font-family="Arial, sans-serif" font-size="15"><rect width="${Math.ceil(w)}" height="${Math.ceil(h)}" fill="#fff"/>${b}</svg>`;
const TX=(x,y,s,o={})=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||15}" fill="${o.m||'#263238'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic" font-family="Times New Roman, serif"':''}>${E(s)}</text>`;
const L=(x1,y1,x2,y2,m='#37474f',w=1.6,ex='')=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${m}" stroke-width="${w}"${ex?' '+ex:''}/>`;
const R=(x,y,w,h,o={})=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r||0}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const C=(x,y,r,o={})=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="4 3"':''}/>`;
const PG=(pts,o={})=>`<polygon points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"/>`;
const PL=(pts,o={})=>`<polyline points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="none" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.6:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const MUI=(x1,y1,x2,y2,m='#546e7a',w=1.8,h=9)=>{const a=Math.atan2(y2-y1,x2-x1);return L(x1,y1,x2-Math.cos(a)*h*.6,y2-Math.sin(a)*h*.6,m,w)+`<polygon points="${f(x2)},${f(y2)} ${f(x2-h*Math.cos(a-.4))},${f(y2-h*Math.sin(a-.4))} ${f(x2-h*Math.cos(a+.4))},${f(y2-h*Math.sin(a+.4))}" fill="${m}"/>`};
/* ô hỏi '?' màu vàng nhạt */
const HOI=(x,y,w=30,h=26)=>R(x-w/2,y-h/2,w,h,{f:'#fff8d6',m:'#f9a825',r:5,w:1.6,d:1})+TX(x,y+6,'?',{b:1,m:'#e65100',c:17});
/* nhãn: '?' → ô hỏi, ngược lại chữ */
const NHAN=(x,y,s,o={})=>String(s).trim()==='?'?HOI(x,y-5):TX(x,y,s,o);
/* ngoặc nhọn ngang từ x1 tới x2 tại y; len=true: mũi ngoặc hướng lên */
const NGOAC=(x1,x2,y,len,m='#5c6bc0')=>{const d=len?-1:1,h=8,xm=(x1+x2)/2;return `<path d="M${f(x1)} ${f(y-d*h)} Q${f(x1)} ${f(y)} ${f(x1+h)} ${f(y)} L${f(xm-h)} ${f(y)} Q${f(xm)} ${f(y)} ${f(xm)} ${f(y+d*h)} Q${f(xm)} ${f(y)} ${f(xm+h)} ${f(y)} L${f(x2-h)} ${f(y)} Q${f(x2)} ${f(y)} ${f(x2)} ${f(y-d*h)}" fill="none" stroke="${m}" stroke-width="1.6"/>`};
const so=x=>{const s=String(Math.round(x));return s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s};
const int=(s,a,b)=>{const n=parseInt(String(s).trim(),10);return Number.isFinite(n)&&n>=a&&n<=b?n:NaN};
/* ---------- biểu tượng đồ vật (tâm x,y; cỡ ~32 px × k) ---------- */
const IC={
 ga:(x,y)=>`<ellipse cx="${f(x+2)}" cy="${f(y+4)}" rx="13" ry="10" fill="#ffcc80" stroke="#e65100" stroke-width="1.2"/><circle cx="${f(x-9)}" cy="${f(y-7)}" r="7" fill="#ffcc80" stroke="#e65100" stroke-width="1.2"/><path d="M${f(x-12)} ${f(y-14)} l3 -5 l3 4 l3 -4 l1 6z" fill="#ef5350"/><polygon points="${f(x-16)},${f(y-8)} ${f(x-21)},${f(y-6)} ${f(x-16)},${f(y-4)}" fill="#fb8c00"/><circle cx="${f(x-10)}" cy="${f(y-8)}" r="1.4" fill="#333"/><path d="M${f(x+14)} ${f(y)} l6 -8 l1 10z" fill="#ffb74d" stroke="#e65100" stroke-width="1"/><path d="M${f(x)} ${f(y+14)} v4 M${f(x+5)} ${f(y+14)} v4" stroke="#e65100" stroke-width="1.6"/>`,
 vit:(x,y)=>`<ellipse cx="${f(x+2)}" cy="${f(y+5)}" rx="14" ry="9" fill="#fff59d" stroke="#f9a825" stroke-width="1.2"/><circle cx="${f(x-9)}" cy="${f(y-6)}" r="7" fill="#fff59d" stroke="#f9a825" stroke-width="1.2"/><ellipse cx="${f(x-18)}" cy="${f(y-4)}" rx="5" ry="2.6" fill="#fb8c00"/><circle cx="${f(x-10)}" cy="${f(y-8)}" r="1.4" fill="#333"/><path d="M${f(x+14)} ${f(y+2)} l6 -5 l0 7z" fill="#fff176" stroke="#f9a825" stroke-width="1"/>`,
 ngong:(x,y)=>`<ellipse cx="${f(x+3)}" cy="${f(y+7)}" rx="13" ry="8" fill="#fafafa" stroke="#90a4ae" stroke-width="1.2"/><path d="M${f(x-6)} ${f(y+4)} Q${f(x-11)} ${f(y-4)} ${f(x-8)} ${f(y-12)}" fill="none" stroke="#90a4ae" stroke-width="5"/><path d="M${f(x-6)} ${f(y+4)} Q${f(x-11)} ${f(y-4)} ${f(x-8)} ${f(y-12)}" fill="none" stroke="#fafafa" stroke-width="3"/><circle cx="${f(x-8)}" cy="${f(y-13)}" r="5" fill="#fafafa" stroke="#90a4ae" stroke-width="1.2"/><polygon points="${f(x-12)},${f(y-14)} ${f(x-19)},${f(y-12)} ${f(x-12)},${f(y-10)}" fill="#fb8c00"/><circle cx="${f(x-9)}" cy="${f(y-14)}" r="1.2" fill="#333"/>`,
 chim:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y+3)}" rx="12" ry="9" fill="#81d4fa" stroke="#0277bd" stroke-width="1.2"/><circle cx="${f(x-9)}" cy="${f(y-5)}" r="6" fill="#81d4fa" stroke="#0277bd" stroke-width="1.2"/><polygon points="${f(x-15)},${f(y-6)} ${f(x-20)},${f(y-4)} ${f(x-15)},${f(y-2)}" fill="#fbc02d"/><circle cx="${f(x-10)}" cy="${f(y-6)}" r="1.3" fill="#333"/><path d="M${f(x-2)} ${f(y+1)} q8 -10 14 -4" fill="#4fc3f7" stroke="#0277bd" stroke-width="1"/><path d="M${f(x+11)} ${f(y+3)} l7 -3 l-2 7z" fill="#4fc3f7" stroke="#0277bd" stroke-width="1"/>`,
 ca:(x,y)=>`<ellipse cx="${f(x-2)}" cy="${f(y)}" rx="13" ry="8" fill="#ffab91" stroke="#d84315" stroke-width="1.2"/><polygon points="${f(x+9)},${f(y)} ${f(x+18)},${f(y-8)} ${f(x+18)},${f(y+8)}" fill="#ffccbc" stroke="#d84315" stroke-width="1.2"/><circle cx="${f(x-9)}" cy="${f(y-2)}" r="1.6" fill="#333"/>`,
 tho:(x,y)=>`<ellipse cx="${f(x-5)}" cy="${f(y-12)}" rx="3.5" ry="9" fill="#fff" stroke="#9e9e9e" stroke-width="1.2"/><ellipse cx="${f(x+5)}" cy="${f(y-12)}" rx="3.5" ry="9" fill="#fff" stroke="#9e9e9e" stroke-width="1.2"/><circle cx="${f(x)}" cy="${f(y+3)}" r="11" fill="#fff" stroke="#9e9e9e" stroke-width="1.2"/><circle cx="${f(x-4)}" cy="${f(y+1)}" r="1.5" fill="#333"/><circle cx="${f(x+4)}" cy="${f(y+1)}" r="1.5" fill="#333"/><circle cx="${f(x)}" cy="${f(y+6)}" r="1.6" fill="#f48fb1"/>`,
 cam:(x,y)=>`<circle cx="${f(x)}" cy="${f(y+2)}" r="13" fill="#ffb74d" stroke="#ef6c00" stroke-width="1.2"/><ellipse cx="${f(x+4)}" cy="${f(y-11)}" rx="6" ry="3" fill="#66bb6a"/>`,
 tao:(x,y)=>`<circle cx="${f(x)}" cy="${f(y+2)}" r="13" fill="#ef9a9a" stroke="#c62828" stroke-width="1.2"/><path d="M${f(x)} ${f(y-10)} q3 -6 7 -7" stroke="#6d4c41" stroke-width="2" fill="none"/><ellipse cx="${f(x+6)}" cy="${f(y-12)}" rx="5" ry="2.6" fill="#66bb6a"/>`,
 hoa:(x,y)=>[0,72,144,216,288].map(a=>{const r=a*Math.PI/180;return `<circle cx="${f(x+8*Math.cos(r))}" cy="${f(y+8*Math.sin(r))}" r="6.5" fill="#f48fb1" stroke="#ad1457" stroke-width=".8"/>`}).join('')+`<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#fff176" stroke="#f9a825" stroke-width="1"/>`,
 sao:(x,y)=>{let p=[];for(let k=0;k<10;k++){const r=k%2?6:14,a=-Math.PI/2+k*Math.PI/5;p.push([x+r*Math.cos(a),y+r*Math.sin(a)])}return PG(p,{f:'#fff176',m:'#f9a825',w:1.3})},
 bong:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y-3)}" rx="10" ry="12" fill="#90caf9" stroke="#1565c0" stroke-width="1.2"/><path d="M${f(x)} ${f(y+9)} q-4 6 2 11" stroke="#78909c" stroke-width="1.2" fill="none"/>`,
 keo:(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="8" fill="#ce93d8" stroke="#6a1b9a" stroke-width="1.2"/><polygon points="${f(x-8)},${f(y)} ${f(x-16)},${f(y-6)} ${f(x-16)},${f(y+6)}" fill="#e1bee7" stroke="#6a1b9a" stroke-width="1"/><polygon points="${f(x+8)},${f(y)} ${f(x+16)},${f(y-6)} ${f(x+16)},${f(y+6)}" fill="#e1bee7" stroke="#6a1b9a" stroke-width="1"/>`,
 thuyen:(x,y)=>`<polygon points="${f(x-15)},${f(y+2)} ${f(x+15)},${f(y+2)} ${f(x+9)},${f(y+11)} ${f(x-9)},${f(y+11)}" fill="#ffe082" stroke="#ff8f00" stroke-width="1.2"/><polygon points="${f(x-2)},${f(y+2)} ${f(x-2)},${f(y-14)} ${f(x+10)},${f(y+2)}" fill="#fff3e0" stroke="#ff8f00" stroke-width="1.2"/>`,
 bi:(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="10" fill="#80cbc4" stroke="#00695c" stroke-width="1.2"/><circle cx="${f(x-3)}" cy="${f(y-3)}" r="3" fill="#e0f2f1"/>`,
 but:(x,y)=>`<rect x="${f(x-4)}" y="${f(y-13)}" width="8" height="20" fill="#fff176" stroke="#f9a825" stroke-width="1.2"/><polygon points="${f(x-4)},${f(y+7)} ${f(x+4)},${f(y+7)} ${f(x)},${f(y+15)}" fill="#ffe0b2" stroke="#f9a825" stroke-width="1"/><rect x="${f(x-4)}" y="${f(y-16)}" width="8" height="3" fill="#f48fb1"/>`,
 trung:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="9" ry="12" fill="#fff8e1" stroke="#bcaaa4" stroke-width="1.3"/>`,
 qua:(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="12" fill="#a5d6a7" stroke="#2e7d32" stroke-width="1.2"/>`,
 xoai:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y+2)}" rx="15" ry="11" fill="#fff176" stroke="#9e9d24" stroke-width="1.2" transform="rotate(-25 ${f(x)} ${f(y+2)})"/><ellipse cx="${f(x+9)}" cy="${f(y-9)}" rx="5" ry="2.5" fill="#66bb6a"/>`,
 la:(x,y)=>`<path d="M${f(x-12)} ${f(y+8)} Q${f(x-10)} ${f(y-12)} ${f(x+12)} ${f(y-10)} Q${f(x+10)} ${f(y+10)} ${f(x-12)} ${f(y+8)}z" fill="#a5d6a7" stroke="#2e7d32" stroke-width="1.2"/><path d="M${f(x-12)} ${f(y+8)} L${f(x+8)} ${f(y-6)}" stroke="#2e7d32" stroke-width="1"/>`,
 nam:(x,y)=>`<path d="M${f(x-14)} ${f(y)} Q${f(x)} ${f(y-20)} ${f(x+14)} ${f(y)}z" fill="#ef9a9a" stroke="#c62828" stroke-width="1.2"/><rect x="${f(x-4)}" y="${f(y)}" width="8" height="11" rx="2" fill="#fff3e0" stroke="#bcaaa4" stroke-width="1.1"/><circle cx="${f(x-5)}" cy="${f(y-6)}" r="2" fill="#fff"/><circle cx="${f(x+5)}" cy="${f(y-8)}" r="2" fill="#fff"/>`
};
const icon=(k,x,y)=>(IC[k]||IC.qua)(x,y);
window.TLGV_TH2_IC=IC;

/* ===== 1) hai hàng đồ vật thẳng cột ===== */
DK('th2_haihang',p=>{const v1=String(p[0]||'').trim(),v2=String(p[2]||'').trim(),n1=int(p[1],0,15),n2=int(p[3],0,15);if(!IC[v1]||!IC[v2]||isNaN(n1)||isNaN(n2)||n1+n2===0)return '';
 const khong=p.slice(4).some(x=>String(x).trim()==='khong');const nh=p.slice(4).filter(x=>String(x).trim()!=='khong');const t1=nh[0]||'',t2=nh[1]||'';
 const cw=42,x0=t1||t2?Math.max(70,Math.max(String(t1).length,String(t2).length)*8.5+18):20,n=Math.max(n1,n2),W=x0+n*cw+20,y1=62,y2=126;let b='';
 b+=R(x0-8,y1-26,n*cw+16,52,{f:'#fffdf5',m:'#ffe0b2',r:10,w:1})+R(x0-8,y2-26,n*cw+16,52,{f:'#f5fbff',m:'#bbdefb',r:10,w:1});
 if(t1)b+=TX(x0-14,y1+5,t1,{a:'end',b:1});if(t2)b+=TX(x0-14,y2+5,t2,{a:'end',b:1});
 for(let i=0;i<n1;i++)b+=icon(v1,x0+cw/2+i*cw,y1);for(let i=0;i<n2;i++)b+=icon(v2,x0+cw/2+i*cw,y2);
 let H=164;if(!khong&&n1!==n2){const a=Math.min(n1,n2),xa=x0+a*cw+3,xb=x0+n*cw-3;if(n1>n2){b+=NGOAC(xa,xb,y1-30,true)+HOI((xa+xb)/2,y1-50);b=b.replace(/^/,'');}else{b+=NGOAC(xa,xb,y2+30,false)+HOI((xa+xb)/2,y2+52);H=196}}
 const top=n1>n2&&!khong?34:0;return SVG(W,H+top,`<g transform="translate(0 ${top})">${b}</g>`)});

/* ===== 2) sơ đồ đoạn thẳng hai đại lượng ===== */
DK('th2_sdoan',p=>{const t1=String(p[0]||'').trim(),t2=String(p[1]||'').trim(),a=+p[2],c=+p[3];if(!(a>0&&c>0)||a===c||!t1||!t2)return '';
 const l1=String(p[4]==null?'':p[4]).trim(),l2=String(p[5]==null?'':p[5]).trim(),lh=String(p[6]==null?'':p[6]).trim();
 const x0=Math.max(70,Math.max(t1.length,t2.length)*9+20),U=380/Math.max(a,c),xa=x0+a*U,xc=x0+c*U,y1=70,y2=140,W=x0+Math.max(a,c)*U+40;let b='';
 const seg=(y,x2,m)=>L(x0,y,x2,y,m,4)+L(x0,y-8,x0,y+8,m,2)+L(x2,y-8,x2,y+8,m,2);
 b+=TX(x0-12,y1+5,t1+':',{a:'end',b:1})+TX(x0-12,y2+5,t2+':',{a:'end',b:1});
 b+=seg(y1,xa,'#1e88e5')+seg(y2,xc,'#e53935');
 /* nhãn đại lượng 1: ngoặc trên đoạn 1 */
 if(l1)b+=NGOAC(x0,xa,y1-14,true)+NHAN((x0+xa)/2,y1-26,l1,{b:1});
 /* nhãn đại lượng 2: ngoặc dưới đoạn 2 */
 if(l2)b+=NGOAC(x0,xc,y2+14,false)+NHAN((x0+xc)/2,y2+42,l2,{b:1});
 /* phần hơn/kém */
 const xs=Math.min(xa,xc),xl=Math.max(xa,xc);
 const lw=lh==='?'?36:lh.length*7.6+10;b+=L(xs,y1,xs,y2,'#90a4ae',1.4,'stroke-dasharray="4 3"');
 if(c>a){if(lh)b+=NGOAC(xs,xl,y2-12,true,'#8e24aa')+(lh==='?'?HOI(xl+26,y2-24):TX(xl+10,y2-18,lh,{a:'start',m:'#6a1b9a',c:14}))}
 else{if(lh)b+=NGOAC(xs,xl,y1+12,false,'#8e24aa')+(lh==='?'?HOI(xl+26,y1+24):TX(xl+10,y1+30,lh,{a:'start',m:'#6a1b9a',c:14}))}
 return SVG(W+(lh?lw:0),y2+60,b)});

/* ===== 3) khung 10 chấm ===== */
DK('th2_khung10',p=>{const k=String(p[0]||'').trim(),a=int(p[1],1,19),c=int(p[2],1,10);if(!/^(cong|tru)$/.test(k)||isNaN(a)||isNaN(c))return '';
 const s=34,fr=(x,y,n,col,mc)=>{let g=R(x,y,5*s,2*s,{f:'#fff',m:'#78909c',w:1.6});for(let i=1;i<5;i++)g+=L(x+i*s,y,x+i*s,y+2*s,'#b0bec5',1);g+=L(x,y+s,x+5*s,y+s,'#b0bec5',1);for(let i=0;i<n;i++)g+=C(x+(i%5)*s+s/2,y+Math.floor(i/5)*s+s/2,12,{f:col,m:mc,w:1.3});return g};
 let b='';
 if(k==='cong'){if(a>10||a+c>20)return '';b+=fr(20,30,a,'#ef9a9a','#c62828')+TX(20+2.5*s,30+2*s+24,String(a),{b:1,c:18})+TX(20+5*s+22,30+s+7,'+',{b:1,c:26});b+=fr(20+5*s+44,30,c,'#90caf9','#1565c0')+TX(20+5*s+44+2.5*s,30+2*s+24,String(c),{b:1,c:18});
  return SVG(20+10*s+64,30+2*s+36,b)}
 if(a<c||a>20)return '';const n1=Math.min(10,a),n2=a-n1;b+=fr(20,30,n1,'#a5d6a7','#2e7d32');if(n2>0)b+=fr(20+5*s+24,30,n2,'#a5d6a7','#2e7d32');
 const W=20+(n2>0?10*s+24:5*s)+20;b+=TX(W/2,30+2*s+28,'Có '+a+' chấm tròn, bớt đi '+c+' chấm tròn.',{c:15});return SVG(Math.max(W,330),30+2*s+40,b)});

/* ===== 4) thước kẻ xăng-ti-mét đo đoạn thẳng ===== */
DK('th2_thuoc',p=>{const a=int(p[0],0,19),c=int(p[1],1,20);if(isNaN(a)||isNaN(c)||c<=a)return '';const tn=String(p[2]||'A,B').split(',').map(x=>x.trim());const A=tn[0]||'A',B=tn[1]||'B';
 const n=Math.max(10,Math.min(20,c+2)),u=32,x0=26,yS=56,yR=90,W=x0*2+n*u;let b='';
 b+=R(x0-14,yR,n*u+28,46,{f:'#fff3c4',m:'#d4a017',r:4,w:1.4});
 for(let i=0;i<=n*10;i++){const x=x0+i*u/10,lg=i%10===0,md=i%5===0;b+=L(x,yR,x,yR+(lg?16:md?11:7),'#5d4037',lg?1.4:.8)}
 for(let i=0;i<=n;i++)b+=TX(x0+i*u,yR+32,i===0?'0':String(i),{c:13});b+=TX(x0+u/2,yR+44,'cm',{c:11});
 const xa=x0+a*u,xc=x0+c*u;b+=L(xa,yS,xc,yS,'#1565c0',3.2)+C(xa,yS,3.5,{f:'#1565c0',m:'#1565c0'})+C(xc,yS,3.5,{f:'#1565c0',m:'#1565c0'});
 b+=L(xa,yS,xa,yR,'#90a4ae',1,'stroke-dasharray="3 3"')+L(xc,yS,xc,yR,'#90a4ae',1,'stroke-dasharray="3 3"')+TX(xa,yS-12,A,{i:1,c:18})+TX(xc,yS-12,B,{i:1,c:18});
 return SVG(W,yR+56,b)});

/* ===== 5) ca, bình, cốc (lít) ===== */
const CA=(x,y,h,nh,col='#b3e5fc')=>{const w=h*.72;return `<path d="M${f(x-w/2)} ${f(y-h)} L${f(x+w/2)} ${f(y-h)} L${f(x+w/2-4)} ${f(y)} L${f(x-w/2+4)} ${f(y)}z" fill="#f5fbff" stroke="#546e7a" stroke-width="1.6"/><path d="M${f(x-w/2+2)} ${f(y-h*.68)} L${f(x+w/2-2)} ${f(y-h*.68)} L${f(x+w/2-4)} ${f(y)} L${f(x-w/2+4)} ${f(y)}z" fill="${col}"/><path d="M${f(x+w/2)} ${f(y-h*.82)} q${f(h*.32)} 0 ${f(h*.3)} ${f(h*.3)} q0 ${f(h*.22)} ${f(-h*.32)} ${f(h*.24)}" fill="none" stroke="#546e7a" stroke-width="2.2"/>`+(nh?TX(x,y-h*.3,nh,{b:1,c:Math.min(15,h*.34)}):'')};
const BINH=(x,y,w,h,nh)=>`<path d="M${f(x-w*.18)} ${f(y-h)} L${f(x+w*.18)} ${f(y-h)} L${f(x+w*.18)} ${f(y-h*.84)} Q${f(x+w/2)} ${f(y-h*.76)} ${f(x+w/2)} ${f(y-h*.55)} L${f(x+w/2)} ${f(y)} L${f(x-w/2)} ${f(y)} L${f(x-w/2)} ${f(y-h*.55)} Q${f(x-w/2)} ${f(y-h*.76)} ${f(x-w*.18)} ${f(y-h*.84)}z" fill="#e1f5fe" stroke="#455a64" stroke-width="1.8"/><rect x="${f(x-w/2+3)}" y="${f(y-h*.5)}" width="${f(w-6)}" height="${f(h*.5-3)}" fill="#81d4fa" opacity=".8"/>`+(nh?TX(x,y-h*.62,nh,{b:1,c:16}):'');
const COC=(x,y)=>`<path d="M${f(x-11)} ${f(y-26)} L${f(x+11)} ${f(y-26)} L${f(x+8)} ${f(y)} L${f(x-8)} ${f(y)}z" fill="#e1f5fe" stroke="#546e7a" stroke-width="1.4"/><path d="M${f(x-10)} ${f(y-18)} L${f(x+10)} ${f(y-18)} L${f(x+8)} ${f(y)} L${f(x-8)} ${f(y)}z" fill="#81d4fa"/>`;
DK('th2_ca',p=>{const k=String(p[0]||'').trim();let b='';
 if(k==='tong'){const ds=String(p[1]||'').split(',').map(x=>int(x,1,20));if(!ds.length||ds.length>5||ds.some(isNaN))return '';const nh=String(p[2]==null?'?':p[2]).trim()||'?';
  let x=50;ds.forEach((l,i)=>{const h=46+Math.min(l,10)*4;b+=CA(x,150,h,l+' l');x+=h*.72+44});
  b+=MUI(x-14,110,x+30,110,'#546e7a',2)+TX(x+8,98,'đổ vào',{c:12});const bx=x+100;b+=BINH(bx,150,90,120,'');b+=nh==='?'?HOI(bx,110,36,28):TX(bx,112,nh,{b:1});return SVG(bx+70,170,b)}
 if(k==='coc'){const ds=String(p[1]||'').split(',').map(x=>{const m=String(x).split('=');return [String(m[0]||'').trim(),int(m[1],1,12)]});if(!ds.length||ds.length>3||ds.some(d=>!d[0]||isNaN(d[1])))return '';
  const y0=24;ds.forEach((d,i)=>{const y=y0+i*110+100;b+=R(8,y-96,620,104,{f:i%2?'#fdf3f7':'#f3fbff',m:'none',r:10,w:0})+BINH(60,y-4,64,86,'')+TX(60,y-48,d[0],{b:1,c:18})+MUI(100,y-40,140,y-40,'#546e7a',2);for(let j=0;j<d[1];j++)b+=COC(160+j*38,y-6)});
  return SVG(636,y0+ds.length*110+4,b)}
 return ''});

/* ===== 6) hàng hình phẳng ===== */
const HINH={
 tg:(x,y)=>PG([[x,y-30],[x+32,y+26],[x-32,y+26]],{f:'#c5e1a5',m:'#558b2f'}),
 tgt:(x,y)=>PG([[x-36,y+22],[x+36,y+22],[x-14,y-22]],{f:'#dcedc8',m:'#558b2f'}),
 tu:(x,y)=>PG([[x-28,y-20],[x+24,y-28],[x+34,y+22],[x-34,y+26]],{f:'#ffe0b2',m:'#ef6c00'}),
 hcn:(x,y)=>PG([[x-38,y-22],[x+38,y-22],[x+38,y+22],[x-38,y+22]],{f:'#bbdefb',m:'#1565c0'}),
 vuong:(x,y)=>PG([[x-26,y-26],[x+26,y-26],[x+26,y+26],[x-26,y+26]],{f:'#f8bbd0',m:'#ad1457'}),
 thang:(x,y)=>PG([[x-18,y-22],[x+22,y-22],[x+38,y+22],[x-38,y+22]],{f:'#d1c4e9',m:'#4527a0'}),
 thoi:(x,y)=>PG([[x,y-32],[x+28,y],[x,y+32],[x-28,y]],{f:'#b2ebf2',m:'#00838f'}),
 tron:(x,y)=>C(x,y,28,{f:'#fff9c4',m:'#f9a825'}),
 ngu:(x,y)=>{let p=[];for(let k=0;k<5;k++){const a=-Math.PI/2+k*2*Math.PI/5;p.push([x+30*Math.cos(a),y+2+30*Math.sin(a)])}return PG(p,{f:'#ffccbc',m:'#d84315'})},
 luc:(x,y)=>{let p=[];for(let k=0;k<6;k++){const a=k*Math.PI/3;p.push([x+30*Math.cos(a),y+28*Math.sin(a)])}return PG(p,{f:'#cfd8dc',m:'#455a64'})}};
DK('th2_hinhlan',p=>{const ds=String(p[0]||'').split(',').map(x=>x.trim()).filter(Boolean);if(!ds.length||ds.length>12||ds.some(x=>!HINH[x]))return '';
 const per=6,cw=96,rh=104,rows=Math.ceil(ds.length/per),W=Math.min(ds.length,per)*cw+20;let b='';
 ds.forEach((k,i)=>{const x=10+(i%per)*cw+cw/2,y=14+Math.floor(i/per)*rh+40;b+=HINH[k](x,y)+TX(x,y+52,String(i+1),{c:14,m:'#546e7a'})});return SVG(W,rows*rh+14,b)});

/* ===== 7) đồ vật bày lẫn lộn ===== */
DK('th2_lanvat',p=>{const ds=String(p[0]||'').split(',').map(x=>{const m=x.split('=');return [String(m[0]||'').trim(),int(m[1],0,15)]});if(!ds.length||ds.length>4||ds.some(d=>!IC[d[0]]||isNaN(d[1])))return '';
 const N=ds.reduce((s,d)=>s+d[1],0);if(N<1||N>36)return '';const cols=Math.min(9,Math.max(5,Math.ceil(Math.sqrt(N*1.6)))),rows=Math.ceil(N/cols)+1,cw=54,rh=50;
 /* xáo vị trí ô theo hạt giống từ tham số (ổn định) */
 let sd=0;for(const ch of String(p[0]))sd=(sd*31+ch.charCodeAt(0))%2147483647;const rnd=()=>{sd=(sd*48271)%2147483647;return sd/2147483647};
 const cells=[];for(let i=0;i<cols*rows;i++)cells.push(i);for(let i=cells.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]]}
 const W=cols*cw+30,H=rows*rh+30;let b=R(6,6,W-12,H-12,{f:'#fbfdf7',m:'#c5e1a5',r:14,w:1.4});let k=0;
 ds.forEach(d=>{for(let i=0;i<d[1];i++){const c=cells[k++],x=15+(c%cols)*cw+cw/2+(rnd()-.5)*10,y=15+Math.floor(c/cols)*rh+rh/2+(rnd()-.5)*8;b+=icon(d[0],x,y)}});return SVG(W,H,b)});

/* ===== 8) mảng hàng – cột ===== */
DK('th2_mang',p=>{const v=String(p[0]||'').trim(),h=int(p[1],1,6),c=int(p[2],1,10);if(!IC[v]||isNaN(h)||isNaN(c))return '';const cw=44,rh=44,W=c*cw+40,H=h*rh+30;let b=R(8,8,W-16,H-16,{f:'#fffdf5',m:'#ffe0b2',r:12,w:1.2});
 for(let i=0;i<h;i++)for(let j=0;j<c;j++)b+=icon(v,20+j*cw+cw/2,15+i*rh+rh/2);return SVG(W,H,b)});

/* ===== 9) đường gấp khúc / các con đường ===== */
DK('th2_duong',p=>{let a=p.map(String);const o={};while(a.length>1&&/^(dv|dau|cuoi|an)=/.test(a[a.length-1].trim())){const m=a.pop().trim().split('=');o[m[0]]=m.slice(1).join('=')}
 const dv=o.dv||'cm';const tuyen=a.join(':').split('|').map(t=>{const m=t.split('=');return {ten:String(m[0]||'').trim(),l:String(m[1]||'').split(',').map(x=>String(x).trim())}});
 if(!tuyen.length||tuyen.length>3)return '';const MAU=['#e53935','#1e88e5','#43a047'];
 const val=x=>{const n=parseFloat(x);return isFinite(n)&&n>0?n:NaN};
 if(tuyen.length===1){const t=tuyen[0],ten=[...t.ten];const L0=t.l.map(val);if(L0.length<2||L0.length>5||L0.some(isNaN)||ten.length!==L0.length+1)return '';
  const tong=L0.reduce((s,x)=>s+x,0),U=Math.min(30,440/tong);let P=[[30,0]];L0.forEach((l,i)=>{const g=(i%2?-1:1)*0.62,q=P[P.length-1];P.push([q[0]+l*U*Math.cos(g),q[1]-l*U*Math.sin(g)])});
  const ys=P.map(q=>q[1]),mn=Math.min(...ys),mx=Math.max(...ys);P=P.map(q=>[q[0],q[1]-mn+42]);const W=Math.max(...P.map(q=>q[0]))+40,H=mx-mn+90;let b=PL(P,{m:'#1e88e5',w:3});
  P.forEach((q,i)=>{b+=C(q[0],q[1],4,{f:'#1e88e5',m:'#1e88e5'});const up=i===0?(P[1][1]<q[1]?false:true):(P[i-1][1]<q[1]);b+=TX(q[0]+(i===0?-14:i===P.length-1?14:0),q[1]+(up?24:-12),ten[i],{i:1,c:19})});
  L0.forEach((l,i)=>{const q=P[i],r=P[i+1],mx2=(q[0]+r[0])/2,my=(q[1]+r[1])/2,dx=r[0]-q[0],dy=r[1]-q[1],d=Math.hypot(dx,dy),nx=-dy/d,ny=dx/d,s=ny<0?1:-1;b+=NHAN(mx2+nx*18*s,my+ny*18*s+5,(t.l[i]==='?'||String(i)===o.an)?'?':t.l[i]+' '+dv,{c:14,b:1,m:'#37474f'})});return SVG(W,H,b)}
 const dau=o.dau||'',cuoi=o.cuoi||'';const LL=tuyen.map(t=>t.l.map(val));if(LL.some(l=>l.length<1||l.length>5||l.some(isNaN)))return '';
 const mxT=Math.max(...LL.map(l=>l.reduce((s,x)=>s+x,0))),U=430/mxT;let b='',y=40;const x0=dau?Math.max(60,dau.length*8+24):40;
 tuyen.forEach((t,k)=>{const L0=LL[k];let x=x0;const yc=y+34;b+=TX(14,yc+5,t.ten,{a:'start',b:1,m:MAU[k],c:16});let pts=[[x,yc]];L0.forEach((l,i)=>{const dx=l*U*Math.cos(.45),dy=(i%2?1:-1)*l*U*Math.sin(.45);x+=dx;pts.push([x,Math.max(y+4,Math.min(y+64,yc+dy*.55))])});
  b+=PL(pts,{m:MAU[k],w:3.2});pts.forEach(q=>b+=C(q[0],q[1],3.2,{f:MAU[k],m:MAU[k]}));L0.forEach((l,i)=>{const q=pts[i],r=pts[i+1];b+=TX((q[0]+r[0])/2,(q[1]+r[1])/2-8,t.l[i]+' '+dv,{c:13,b:1})});
  if(dau)b+=TX(pts[0][0]-8,yc+20,dau,{a:'end',c:12,m:'#546e7a'});if(cuoi)b+=TX(pts[pts.length-1][0]+8,pts[pts.length-1][1]+5,cuoi,{a:'start',c:12,m:'#546e7a'});y+=86});
 return SVG(x0+430*Math.cos(.45)+120,y+10,b)});

/* ===== 10) quãng đường thẳng qua các điểm ===== */
DK('th2_quang',p=>{const ten=String(p[0]||'').split(',').map(x=>x.trim()),nh=String(p[1]||'').split(',').map(x=>x.trim());const tong=p[2]!=null?String(p[2]).trim():'';
 if(ten.length<2||ten.length>5||nh.length!==ten.length-1)return '';const val=nh.map(x=>{const n=parseFloat(x);return isFinite(n)&&n>0?n:null});const known=val.filter(x=>x!=null);const avg=known.length?known.reduce((s,x)=>s+x,0)/known.length:1;
 const w=val.map(x=>x==null?avg:x),S=w.reduce((s,x)=>s+x,0);const x0=40,Wd=520,yL=70;let X=[x0];w.forEach(v=>X.push(X[X.length-1]+v/S*Wd));let b=L(x0,yL,x0+Wd,yL,'#6d4c41',4);
 X.forEach((x,i)=>{b+=C(x,yL,5.5,{f:'#fff',m:'#6d4c41',w:2.2})+TX(x,yL-18,ten[i],{b:1,c:14})});nh.forEach((s,i)=>{b+=NHAN((X[i]+X[i+1])/2,yL+26,s,{c:14,m:'#1565c0',b:1})});
 let H=yL+40;if(tong){b+=NGOAC(x0,x0+Wd,yL+40,false)+NHAN(x0+Wd/2,yL+70,tong,{b:1});H=yL+86}return SVG(x0+Wd+40,H,b)});

/* ===== 11) hai số bằng tấm trăm, thanh chục, khối đơn vị ===== */
const TRAM=(x,y,s=34)=>{let g=R(x,y,s,s,{f:'#e3f2fd',m:'#1565c0',w:1.3});for(let i=1;i<10;i++)g+=L(x+i*s/10,y,x+i*s/10,y+s,'#90caf9',.6)+L(x,y+i*s/10,x+s,y+i*s/10,'#90caf9',.6);return g};
const CHUC=(x,y,s=34)=>{let g=R(x,y,s/10*1.4,s,{f:'#e8f5e9',m:'#2e7d32',w:1.2});for(let i=1;i<10;i++)g+=L(x,y+i*s/10,x+s/10*1.4,y+i*s/10,'#a5d6a7',.6);return g};
const DV=(x,y)=>R(x,y,7,7,{f:'#ffe0b2',m:'#e65100',w:1});
const KHOI=(x,y,n)=>{const t=Math.floor(n/100),c=Math.floor(n/10)%10,d=n%10;let g='',xx=x;for(let i=0;i<t;i++){g+=TRAM(xx+(i%5)*38,y+Math.floor(i/5)*38)}xx+=Math.min(t,5)*38+(t?8:0);for(let i=0;i<c;i++)g+=CHUC(xx+i*8,y);xx+=c*8+(c?10:0);for(let i=0;i<d;i++)g+=DV(xx+(i%3)*10,y+Math.floor(i/3)*10);xx+=d?32:0;return {g,w:xx-x}};
DK('th2_ss3',p=>{const a=int(p[0],1,999),c=int(p[1],1,999);if(isNaN(a)||isNaN(c))return '';const an=p.slice(2).some(x=>String(x).trim()==='an');
 const ka=KHOI(110,22,a),kc=KHOI(110,22+(a>=600?84:46)+30,c);const yb=22+(a>=600?84:46)+30,hb=c>=600?84:46;let b='';
 b+=TX(20,22+20,an?'Hình A':'Số '+so(a),{a:'start',b:1,c:14})+ka.g+TX(20,yb+20,an?'Hình B':'Số '+so(c),{a:'start',b:1,c:14})+kc.g;
 const yy=yb+hb+40,W=Math.max(380,110+Math.max(ka.w,kc.w)+20);b+=L(14,yb-14,W-14,yb-14,'#cfd8dc',1,'stroke-dasharray="4 4"');
 b+=TX(W/2-40,yy,an?'A':so(a),{b:1,c:20,a:'end'})+HOI(W/2,yy-7,34,30)+TX(W/2+40,yy,an?'B':so(c),{b:1,c:20,a:'start'});return SVG(W,yy+16,b)});

/* ===== 12) chia theo nhóm ===== */
const CHUA={dia:(x,y,w,h)=>`<ellipse cx="${f(x)}" cy="${f(y+h/2-6)}" rx="${f(w/2+6)}" ry="12" fill="#eceff1" stroke="#78909c" stroke-width="1.5"/>`,hop:(x,y,w,h)=>R(x-w/2,y-h/2,w,h,{f:'#fff3e0',m:'#a1887f',r:6}),lo:(x,y,w,h)=>R(x-w/2,y-h/2,w,h,{f:'#e0f7fa',m:'#4dd0e1',r:12}),tui:(x,y,w,h)=>`<path d="M${f(x-w/2)} ${f(y-h/2+6)} Q${f(x)} ${f(y-h/2-6)} ${f(x+w/2)} ${f(y-h/2+6)} L${f(x+w/2-4)} ${f(y+h/2)} L${f(x-w/2+4)} ${f(y+h/2)}z" fill="#f3e5f5" stroke="#8e24aa" stroke-width="1.4"/>`};
const TENCHUA={dia:'đĩa',hop:'hộp',lo:'lọ',tui:'túi'};
DK('th2_chianhom',p=>{const v=String(p[0]||'').trim(),n=int(p[1],2,30),k=int(p[2],2,10),ch=String(p[3]||'').trim();if(!IC[v]||isNaN(n)||isNaN(k)||n%k||!CHUA[ch])return '';
 const per=10,cw=40,rows=Math.ceil(n/per);let b='';for(let i=0;i<n;i++)b+=icon(v,30+(i%per)*cw,34+Math.floor(i/per)*40);
 let y=34+rows*40-6;b+=MUI(160,y,160,y+34,'#546e7a',2)+TX(174,y+24,'Mỗi '+TENCHUA[ch]+' có '+k+' (chia theo nhóm)',{a:'start',c:14});y+=50;
 const pc=Math.min(5,k),rr=Math.ceil(k/5),w=pc*34+18,h=rr*36+16,cy=y+h/2;b+=CHUA[ch](20+w/2,cy,w,h);for(let i=0;i<k;i++)b+=icon(v,20+w/2-(pc-1)*17+(i%5)*34,cy-(rr-1)*18+Math.floor(i/5)*36);
 b+=TX(20+w/2,y+h+22,TENCHUA[ch]+' thứ nhất',{c:13});b+=TX(20+w+30,cy+8,'…',{c:24,b:1});b+=HOI(20+w+90,cy,40,30)+TX(20+w+90,y+h+22,'số '+TENCHUA[ch],{c:13});
 return SVG(Math.max(460,30+Math.min(n,per)*cw),y+h+34,b)});
/* ===== 13) biểu đồ tranh (mỗi biểu tượng ứng với 1) ===== */
DK('th2_bdtranh',p=>{const td=String(p[0]||'').trim();const ds=String(p[1]||'').split(',').map(x=>{const m=x.split('=');return [String(m[0]||'').trim(),String(m[1]||'').trim(),int(m[2],0,12)]});
 if(!td||ds.length<2||ds.length>4||ds.some(d=>!IC[d[0]]||!d[1]||isNaN(d[2])))return '';const lw=Math.max(90,Math.max(...ds.map(d=>d[1].length))*9+24),cw=40,mx=Math.max(8,...ds.map(d=>d[2])),W=lw+mx*cw+24,rh=50;
 let b=R(8,8,W-16,30,{f:'#ffcc80',m:'none',r:6,w:0})+TX(W/2,29,td.toUpperCase(),{b:1,c:14});
 ds.forEach((d,i)=>{const y=42+i*rh;b+=R(8,y,lw,rh-4,{f:'#fff3e0',m:'#ffe0b2',w:1})+TX(8+lw/2,y+rh/2+3,d[1],{b:1,c:15})+R(8+lw,y,W-16-lw,rh-4,{f:'#fff',m:'#ffe0b2',w:1});for(let k=0;k<d[2];k++)b+=icon(d[0],8+lw+24+k*cw,y+rh/2-2)});
 return SVG(W,42+ds.length*rh+14,b)});
/* ===== 14) tờ tiền Việt Nam (100, 200, 500, 1 000 đồng) – số viết kiểu Việt Nam: 1 000 ===== */
DK('th2_tien',p=>{const MAU={100:['#e8f5e9','#2e7d32'],200:['#fff3e0','#e65100'],500:['#fce4ec','#ad1457'],1000:['#e3f2fd','#1565c0']};
 const ds=String(p[0]||'').split(',').map(x=>+String(x).replace(/\s/g,''));if(!ds.length||ds.length>8||ds.some(g=>!MAU[g]))return '';
 const per=4,W=24+Math.min(ds.length,per)*124,H=24+Math.ceil(ds.length/per)*70;let b='';
 ds.forEach((g,i)=>{const x=14+(i%per)*124,y=14+Math.floor(i/per)*70,c=MAU[g];b+=R(x,y,112,58,{f:c[0],m:c[1],r:7,w:1.8})+R(x+5,y+5,102,48,{f:'none',m:c[1],r:5,w:0.6})+TX(x+56,y+22,'VIỆT NAM',{c:10,m:c[1]})+TX(x+56,y+44,(g>=1000?'1 000':String(g))+' đồng',{c:15,b:1,m:c[1]})});
 return SVG(W,H,b)});
})();;
/* ============================================================
   dg_th3.js — BỘ VẼ HÌNH MINH HOẠ TOÁN LỚP 3 (KNTT) – tự vẽ DẠNG hình SGK bằng SVG sơ đồ (không chép ảnh sách)
   Nạp SAU hinhanh.js. Đăng kí qua window.TLGV_DANGKY('th3_…', (p,K)=>'<svg…>'). Màu nhạt dịu, hình to, dễ đếm.
   Phần cần tìm là ô '?' (không lộ đáp án).
   - th3_mang:<vật>:<số hàng>:<số mỗi hàng>[:<chú thích>]       đồ vật xếp thành hàng đều (phép nhân)
   - th3_chiadu:<vật>:<tổng ≤ 100>:<số phần>:<đồ chứa>[:het]       chia đều (có thể dư): tất cả đồ vật + các đồ chứa '?' + ô "Còn thừa ?" (':het' = chia hết, không vẽ ô thừa)
     th3_chiadu:<vật>:<tổng>:m<mỗi nhóm>:<đồ chứa>[:<tên đồ chứa>] chia theo nhóm: một đồ chứa mẫu có <mỗi nhóm> vật, cần '?' đồ chứa
     đồ chứa: dia | hop | ro | tui | lo | ban | xe | thuyen
   - th3_thuoc:<đầu mm>:<cuối mm>:<doan|but|sau|thanh|kep>[:<nhãn>] thước có vạch mi-li-mét, vật đặt từ vạch <đầu> tới <cuối> (mm);
     doan: nhãn dạng A-B (tên hai đầu); vật khác: nhãn ghi trên vật (mặc định '? mm'); nhãn '-' = không ghi
   - th3_can:<vật>:<quả cân 1>,<quả cân 2>,…[:<nhãn vật>]         cân đĩa thăng bằng: vật bên trái, các quả cân (g hoặc kg) bên phải
     vật: tui | hop | dua | ga | sach | goi | banh | cam
   - th3_binh:<ml>[/<vạch tối đa>],…[:so]                       các cốc/bình chia vạch (mi-li-lít) có nước, nhãn A, B, C…; ':so' = ghi số ml dưới cốc
     th3_binh:rot:<nhãn bình>:<ml1>,<ml2>,…                      rót nước từ bình (nhãn, vd '? ml') sang các cốc ghi số ml
   - th3_nhietke:<giá trị,…>[:<nhãn,…>]                         nhiệt kế 0 – 50 °C, vạch 1 °C (không ghi số đo trên cột)
   - th3_lamtron:<số>:<10|100|1000|10000>                         đoạn tia số từ mốc dưới tới mốc trên, đánh dấu vị trí số cần làm tròn
   - th3_sodo:gap:<nhãn bé>:<k>:<Tên bé>:<Tên lớn>[:<nhãn lớn>]   sơ đồ gấp một số lên k lần
     th3_sodo:giam:<nhãn lớn>:<k>:<Tên lớn>:<Tên bé>[:<nhãn bé>]  sơ đồ giảm một số đi k lần
     th3_sodo:maylan:<Tên lớn>:<nhãn lớn>:<Tên bé>:<nhãn bé>:<k>[:phan]  so sánh số lớn gấp mấy lần số bé (đoạn lớn KHÔNG chia vạch, k chỉ để dựng tỉ lệ); ':phan' = hỏi số bé bằng một phần mấy
   - th3_luoi:<dài>:<rộng>[:so]                                   hình chữ nhật ABCD trên lưới ô vuông 1 cm (':so' = ghi độ dài cạnh)
   - th3_hinho:<x,y;x,y;…>[|<x,y;…>]                             hình ghép từ các ô vuông 1 cm² (một hoặc hai hình A, B)
   - th3_ghep:<a>:<b>:<r>                                        hai hình chữ nhật ABCD (a × r) và BEGC (b × r) ghép chung cạnh BC
   - th3_haidh:<giờ1>:<phút1>:<giờ2>:<phút2>[:<nhãn1>|<nhãn2>]    hai mặt đồng hồ (bắt đầu – kết thúc); giờ2 = '-' → một đồng hồ
   - th3_vongtron:<số hình>:<nhãn bán kính>                       các hình tròn bằng nhau xếp liền, các điểm A, B, C… trên đường kính
   - th3_motphan:<vật>:<tổng>:<số phần>                            tất cả đồ vật + <số phần> vòng tròn rỗng (chia thành các phần bằng nhau), phần đầu '?'
   - th3_dsps:<tron|hcn|vuong>-<số phần>-<số phần tô>,…           dãy hình chia phần bằng nhau có tô màu, nhãn A, B, C, D (không ghi phân số)
   - th3_tien:<mệnh giá>,…[:<vật>=<giá hoặc ?>]                  các tờ tiền Việt Nam (1 000 – 100 000 đồng), có thể kèm món hàng có giá
   - th3_theso:<chục nghìn>:<nghìn>:<trăm>:<chục>:<đơn vị>        các thẻ số 10 000, 1 000, 100, 10, 1 (nhóm theo hàng)
   ============================================================ */
(function(){
'use strict';
if(typeof window==='undefined'||typeof window.TLGV_DANGKY!=='function')return;
const DK=window.TLGV_DANGKY;
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const f=x=>String(Math.round(x*10)/10);
const SVG=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w)}" height="${Math.ceil(h)}" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" font-family="Arial, sans-serif" font-size="15"><rect width="${Math.ceil(w)}" height="${Math.ceil(h)}" fill="#fff"/>${b}</svg>`;
const TX=(x,y,s,o={})=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||15}" fill="${o.m||'#263238'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic" font-family="Times New Roman, serif"':''}>${E(s)}</text>`;
const L=(x1,y1,x2,y2,m='#37474f',w=1.6,ex='')=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${m}" stroke-width="${w}"${ex?' '+ex:''}/>`;
const R=(x,y,w,h,o={})=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r||0}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const C=(x,y,r,o={})=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="4 3"':''}/>`;
const PG=(pts,o={})=>`<polygon points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"/>`;
const PL=(pts,o={})=>`<polyline points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="none" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.6:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const MUI=(x1,y1,x2,y2,m='#546e7a',w=1.8,h=9)=>{const a=Math.atan2(y2-y1,x2-x1);return L(x1,y1,x2-Math.cos(a)*h*.6,y2-Math.sin(a)*h*.6,m,w)+`<polygon points="${f(x2)},${f(y2)} ${f(x2-h*Math.cos(a-.4))},${f(y2-h*Math.sin(a-.4))} ${f(x2-h*Math.cos(a+.4))},${f(y2-h*Math.sin(a+.4))}" fill="${m}"/>`};
/* ô hỏi '?' màu vàng nhạt */
const HOI=(x,y,w=30,h=26)=>R(x-w/2,y-h/2,w,h,{f:'#fff8d6',m:'#f9a825',r:5,w:1.6,d:1})+TX(x,y+6,'?',{b:1,m:'#e65100',c:17});
/* nhãn: '?' → ô hỏi, ngược lại chữ */
const NHAN=(x,y,s,o={})=>String(s).trim()==='?'?HOI(x,y-5):TX(x,y,s,o);
/* ngoặc nhọn ngang từ x1 tới x2 tại y; len=true: mũi ngoặc hướng lên */
const NGOAC=(x1,x2,y,len,m='#5c6bc0')=>{const d=len?-1:1,h=8,xm=(x1+x2)/2;return `<path d="M${f(x1)} ${f(y-d*h)} Q${f(x1)} ${f(y)} ${f(x1+h)} ${f(y)} L${f(xm-h)} ${f(y)} Q${f(xm)} ${f(y)} ${f(xm)} ${f(y+d*h)} Q${f(xm)} ${f(y)} ${f(xm+h)} ${f(y)} L${f(x2-h)} ${f(y)} Q${f(x2)} ${f(y)} ${f(x2)} ${f(y-d*h)}" fill="none" stroke="${m}" stroke-width="1.6"/>`};
const so=x=>{const s=String(Math.round(x));return s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s};
const int=(s,a,b)=>{const n=parseInt(String(s).trim(),10);return Number.isFinite(n)&&n>=a&&n<=b?n:NaN};
/* ---------- biểu tượng đồ vật (tâm x,y; cỡ ~32 px × k) ---------- */
const IC={
 ga:(x,y)=>`<ellipse cx="${f(x+2)}" cy="${f(y+4)}" rx="13" ry="10" fill="#ffcc80" stroke="#e65100" stroke-width="1.2"/><circle cx="${f(x-9)}" cy="${f(y-7)}" r="7" fill="#ffcc80" stroke="#e65100" stroke-width="1.2"/><path d="M${f(x-12)} ${f(y-14)} l3 -5 l3 4 l3 -4 l1 6z" fill="#ef5350"/><polygon points="${f(x-16)},${f(y-8)} ${f(x-21)},${f(y-6)} ${f(x-16)},${f(y-4)}" fill="#fb8c00"/><circle cx="${f(x-10)}" cy="${f(y-8)}" r="1.4" fill="#333"/><path d="M${f(x+14)} ${f(y)} l6 -8 l1 10z" fill="#ffb74d" stroke="#e65100" stroke-width="1"/><path d="M${f(x)} ${f(y+14)} v4 M${f(x+5)} ${f(y+14)} v4" stroke="#e65100" stroke-width="1.6"/>`,
 vit:(x,y)=>`<ellipse cx="${f(x+2)}" cy="${f(y+5)}" rx="14" ry="9" fill="#fff59d" stroke="#f9a825" stroke-width="1.2"/><circle cx="${f(x-9)}" cy="${f(y-6)}" r="7" fill="#fff59d" stroke="#f9a825" stroke-width="1.2"/><ellipse cx="${f(x-18)}" cy="${f(y-4)}" rx="5" ry="2.6" fill="#fb8c00"/><circle cx="${f(x-10)}" cy="${f(y-8)}" r="1.4" fill="#333"/><path d="M${f(x+14)} ${f(y+2)} l6 -5 l0 7z" fill="#fff176" stroke="#f9a825" stroke-width="1"/>`,
 ngong:(x,y)=>`<ellipse cx="${f(x+3)}" cy="${f(y+7)}" rx="13" ry="8" fill="#fafafa" stroke="#90a4ae" stroke-width="1.2"/><path d="M${f(x-6)} ${f(y+4)} Q${f(x-11)} ${f(y-4)} ${f(x-8)} ${f(y-12)}" fill="none" stroke="#90a4ae" stroke-width="5"/><path d="M${f(x-6)} ${f(y+4)} Q${f(x-11)} ${f(y-4)} ${f(x-8)} ${f(y-12)}" fill="none" stroke="#fafafa" stroke-width="3"/><circle cx="${f(x-8)}" cy="${f(y-13)}" r="5" fill="#fafafa" stroke="#90a4ae" stroke-width="1.2"/><polygon points="${f(x-12)},${f(y-14)} ${f(x-19)},${f(y-12)} ${f(x-12)},${f(y-10)}" fill="#fb8c00"/><circle cx="${f(x-9)}" cy="${f(y-14)}" r="1.2" fill="#333"/>`,
 chim:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y+3)}" rx="12" ry="9" fill="#81d4fa" stroke="#0277bd" stroke-width="1.2"/><circle cx="${f(x-9)}" cy="${f(y-5)}" r="6" fill="#81d4fa" stroke="#0277bd" stroke-width="1.2"/><polygon points="${f(x-15)},${f(y-6)} ${f(x-20)},${f(y-4)} ${f(x-15)},${f(y-2)}" fill="#fbc02d"/><circle cx="${f(x-10)}" cy="${f(y-6)}" r="1.3" fill="#333"/><path d="M${f(x-2)} ${f(y+1)} q8 -10 14 -4" fill="#4fc3f7" stroke="#0277bd" stroke-width="1"/><path d="M${f(x+11)} ${f(y+3)} l7 -3 l-2 7z" fill="#4fc3f7" stroke="#0277bd" stroke-width="1"/>`,
 ca:(x,y)=>`<ellipse cx="${f(x-2)}" cy="${f(y)}" rx="13" ry="8" fill="#ffab91" stroke="#d84315" stroke-width="1.2"/><polygon points="${f(x+9)},${f(y)} ${f(x+18)},${f(y-8)} ${f(x+18)},${f(y+8)}" fill="#ffccbc" stroke="#d84315" stroke-width="1.2"/><circle cx="${f(x-9)}" cy="${f(y-2)}" r="1.6" fill="#333"/>`,
 tho:(x,y)=>`<ellipse cx="${f(x-5)}" cy="${f(y-12)}" rx="3.5" ry="9" fill="#fff" stroke="#9e9e9e" stroke-width="1.2"/><ellipse cx="${f(x+5)}" cy="${f(y-12)}" rx="3.5" ry="9" fill="#fff" stroke="#9e9e9e" stroke-width="1.2"/><circle cx="${f(x)}" cy="${f(y+3)}" r="11" fill="#fff" stroke="#9e9e9e" stroke-width="1.2"/><circle cx="${f(x-4)}" cy="${f(y+1)}" r="1.5" fill="#333"/><circle cx="${f(x+4)}" cy="${f(y+1)}" r="1.5" fill="#333"/><circle cx="${f(x)}" cy="${f(y+6)}" r="1.6" fill="#f48fb1"/>`,
 cam:(x,y)=>`<circle cx="${f(x)}" cy="${f(y+2)}" r="13" fill="#ffb74d" stroke="#ef6c00" stroke-width="1.2"/><ellipse cx="${f(x+4)}" cy="${f(y-11)}" rx="6" ry="3" fill="#66bb6a"/>`,
 tao:(x,y)=>`<circle cx="${f(x)}" cy="${f(y+2)}" r="13" fill="#ef9a9a" stroke="#c62828" stroke-width="1.2"/><path d="M${f(x)} ${f(y-10)} q3 -6 7 -7" stroke="#6d4c41" stroke-width="2" fill="none"/><ellipse cx="${f(x+6)}" cy="${f(y-12)}" rx="5" ry="2.6" fill="#66bb6a"/>`,
 hoa:(x,y)=>[0,72,144,216,288].map(a=>{const r=a*Math.PI/180;return `<circle cx="${f(x+8*Math.cos(r))}" cy="${f(y+8*Math.sin(r))}" r="6.5" fill="#f48fb1" stroke="#ad1457" stroke-width=".8"/>`}).join('')+`<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#fff176" stroke="#f9a825" stroke-width="1"/>`,
 sao:(x,y)=>{let p=[];for(let k=0;k<10;k++){const r=k%2?6:14,a=-Math.PI/2+k*Math.PI/5;p.push([x+r*Math.cos(a),y+r*Math.sin(a)])}return PG(p,{f:'#fff176',m:'#f9a825',w:1.3})},
 bong:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y-3)}" rx="10" ry="12" fill="#90caf9" stroke="#1565c0" stroke-width="1.2"/><path d="M${f(x)} ${f(y+9)} q-4 6 2 11" stroke="#78909c" stroke-width="1.2" fill="none"/>`,
 keo:(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="8" fill="#ce93d8" stroke="#6a1b9a" stroke-width="1.2"/><polygon points="${f(x-8)},${f(y)} ${f(x-16)},${f(y-6)} ${f(x-16)},${f(y+6)}" fill="#e1bee7" stroke="#6a1b9a" stroke-width="1"/><polygon points="${f(x+8)},${f(y)} ${f(x+16)},${f(y-6)} ${f(x+16)},${f(y+6)}" fill="#e1bee7" stroke="#6a1b9a" stroke-width="1"/>`,
 thuyen:(x,y)=>`<polygon points="${f(x-15)},${f(y+2)} ${f(x+15)},${f(y+2)} ${f(x+9)},${f(y+11)} ${f(x-9)},${f(y+11)}" fill="#ffe082" stroke="#ff8f00" stroke-width="1.2"/><polygon points="${f(x-2)},${f(y+2)} ${f(x-2)},${f(y-14)} ${f(x+10)},${f(y+2)}" fill="#fff3e0" stroke="#ff8f00" stroke-width="1.2"/>`,
 bi:(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="10" fill="#80cbc4" stroke="#00695c" stroke-width="1.2"/><circle cx="${f(x-3)}" cy="${f(y-3)}" r="3" fill="#e0f2f1"/>`,
 but:(x,y)=>`<rect x="${f(x-4)}" y="${f(y-13)}" width="8" height="20" fill="#fff176" stroke="#f9a825" stroke-width="1.2"/><polygon points="${f(x-4)},${f(y+7)} ${f(x+4)},${f(y+7)} ${f(x)},${f(y+15)}" fill="#ffe0b2" stroke="#f9a825" stroke-width="1"/><rect x="${f(x-4)}" y="${f(y-16)}" width="8" height="3" fill="#f48fb1"/>`,
 trung:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="9" ry="12" fill="#fff8e1" stroke="#bcaaa4" stroke-width="1.3"/>`,
 qua:(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="12" fill="#a5d6a7" stroke="#2e7d32" stroke-width="1.2"/>`,
 xoai:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y+2)}" rx="15" ry="11" fill="#fff176" stroke="#9e9d24" stroke-width="1.2" transform="rotate(-25 ${f(x)} ${f(y+2)})"/><ellipse cx="${f(x+9)}" cy="${f(y-9)}" rx="5" ry="2.5" fill="#66bb6a"/>`,
 la:(x,y)=>`<path d="M${f(x-12)} ${f(y+8)} Q${f(x-10)} ${f(y-12)} ${f(x+12)} ${f(y-10)} Q${f(x+10)} ${f(y+10)} ${f(x-12)} ${f(y+8)}z" fill="#a5d6a7" stroke="#2e7d32" stroke-width="1.2"/><path d="M${f(x-12)} ${f(y+8)} L${f(x+8)} ${f(y-6)}" stroke="#2e7d32" stroke-width="1"/>`,
 nam:(x,y)=>`<path d="M${f(x-14)} ${f(y)} Q${f(x)} ${f(y-20)} ${f(x+14)} ${f(y)}z" fill="#ef9a9a" stroke="#c62828" stroke-width="1.2"/><rect x="${f(x-4)}" y="${f(y)}" width="8" height="11" rx="2" fill="#fff3e0" stroke="#bcaaa4" stroke-width="1.1"/><circle cx="${f(x-5)}" cy="${f(y-6)}" r="2" fill="#fff"/><circle cx="${f(x+5)}" cy="${f(y-8)}" r="2" fill="#fff"/>`
};
/* thêm biểu tượng lớp 3 */
IC.ghe=(x,y)=>`<rect x="${f(x-10)}" y="${f(y-14)}" width="20" height="13" rx="2" fill="#bcaaa4" stroke="#6d4c41" stroke-width="1.2"/><rect x="${f(x-12)}" y="${f(y-1)}" width="24" height="5" rx="1" fill="#d7ccc8" stroke="#6d4c41" stroke-width="1.2"/>`+L(x-10,y+4,x-10,y+15,'#6d4c41',2)+L(x+10,y+4,x+10,y+15,'#6d4c41',2);
IC.vo=(x,y)=>`<rect x="${f(x-10)}" y="${f(y-13)}" width="20" height="26" rx="2" fill="#bbdefb" stroke="#1565c0" stroke-width="1.2"/><rect x="${f(x-6)}" y="${f(y-6)}" width="12" height="6" fill="#fff"/>`+L(x-10,y-13,x-10,y+13,'#0d47a1',3);
IC.cay=(x,y)=>`<rect x="${f(x-8)}" y="${f(y+3)}" width="16" height="11" rx="2" fill="#ffccbc" stroke="#bf360c" stroke-width="1.1"/><ellipse cx="${f(x-5)}" cy="${f(y-4)}" rx="5" ry="8" fill="#a5d6a7" stroke="#2e7d32" stroke-width="1.1"/><ellipse cx="${f(x+5)}" cy="${f(y-4)}" rx="5" ry="8" fill="#a5d6a7" stroke="#2e7d32" stroke-width="1.1"/>`;
IC.banh=(x,y)=>`<rect x="${f(x-13)}" y="${f(y-4)}" width="26" height="14" rx="3" fill="#ffe0b2" stroke="#e65100" stroke-width="1.2"/><path d="M${f(x-13)} ${f(y-2)} q6.5 -10 13 0 q6.5 -10 13 0" fill="#f8bbd0" stroke="#ad1457" stroke-width="1.1"/>`;
IC.hs=(x,y)=>`<circle cx="${f(x)}" cy="${f(y-8)}" r="7" fill="#ffe0b2" stroke="#8d6e63" stroke-width="1.1"/><path d="M${f(x-11)} ${f(y+14)} Q${f(x-11)} ${f(y)} ${f(x)} ${f(y)} Q${f(x+11)} ${f(y)} ${f(x+11)} ${f(y+14)}z" fill="#90caf9" stroke="#1565c0" stroke-width="1.1"/>`;
const HO=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const VAT=k=>HO(IC,k)?k:'cam';
const VUNG='#f1f8e9',VIEN='#aed581';
/* ---------- 1) mảng đồ vật ---------- */
DK('th3_mang',p=>{const v=VAT(p[0]),h=int(p[1],1,10),c=int(p[2],1,10);if(!h||!c)return '';const cw=42,X=24,Y=18,W=X*2+c*cw,H=Y+h*cw+16+(p[3]?30:0);
 let s=R(X-10,Y-8,c*cw+20,h*cw+16,{f:VUNG,m:VIEN,r:10});for(let i=0;i<h;i++)for(let j=0;j<c;j++)s+=IC[v](X+j*cw+cw/2,Y+i*cw+cw/2);
 if(p[3])s+=TX(W/2,H-10,p.slice(3).join(':'),{c:16});return SVG(Math.max(W,160),H,s)});
/* ---------- 2) chia đều / chia theo nhóm (có thể dư) ---------- */
const DOCHUA=(k,x,y,w,h)=>{if(k==='dia')return `<ellipse cx="${f(x+w/2)}" cy="${f(y+h*.62)}" rx="${f(w/2)}" ry="${f(h*.34)}" fill="#fffde7" stroke="#a1887f" stroke-width="1.6"/><ellipse cx="${f(x+w/2)}" cy="${f(y+h*.58)}" rx="${f(w/2-8)}" ry="${f(h*.2)}" fill="none" stroke="#d7ccc8" stroke-width="1.2"/>`;
 if(k==='ro')return `<path d="M${f(x)} ${f(y+h*.3)} L${f(x+w)} ${f(y+h*.3)} L${f(x+w-8)} ${f(y+h)} L${f(x+8)} ${f(y+h)}z" fill="#ffe0b2" stroke="#8d6e63" stroke-width="1.6"/>`+L(x+4,y+h*.55,x+w-4,y+h*.55,'#bcaaa4',1)+L(x+6,y+h*.78,x+w-6,y+h*.78,'#bcaaa4',1);
 if(k==='tui')return `<path d="M${f(x+6)} ${f(y+h*.25)} L${f(x+w-6)} ${f(y+h*.25)} L${f(x+w)} ${f(y+h)} L${f(x)} ${f(y+h)}z" fill="#e1f5fe" stroke="#0277bd" stroke-width="1.6"/><path d="M${f(x+w*.3)} ${f(y+h*.25)} q${f(w*.2)} -14 ${f(w*.4)} 0" fill="none" stroke="#0277bd" stroke-width="1.6"/>`;
 if(k==='lo')return `<path d="M${f(x+w*.3)} ${f(y+h*.15)} L${f(x+w*.7)} ${f(y+h*.15)} L${f(x+w*.7)} ${f(y+h*.3)} Q${f(x+w)} ${f(y+h*.4)} ${f(x+w*.9)} ${f(y+h)} L${f(x+w*.1)} ${f(y+h)} Q${f(x)} ${f(y+h*.4)} ${f(x+w*.3)} ${f(y+h*.3)}z" fill="#e8eaf6" stroke="#5c6bc0" stroke-width="1.6"/>`;
 if(k==='ban')return R(x,y+h*.35,w,h*.22,{f:'#d7ccc8',m:'#6d4c41',r:3})+L(x+6,y+h*.57,x+6,y+h,'#6d4c41',3)+L(x+w-6,y+h*.57,x+w-6,y+h,'#6d4c41',3);
 if(k==='xe')return `<rect x="${f(x)}" y="${f(y+h*.3)}" width="${f(w)}" height="${f(h*.45)}" rx="8" fill="#ffcdd2" stroke="#c62828" stroke-width="1.6"/><rect x="${f(x+w*.15)}" y="${f(y+h*.38)}" width="${f(w*.3)}" height="${f(h*.17)}" fill="#e3f2fd" stroke="#c62828"/><rect x="${f(x+w*.55)}" y="${f(y+h*.38)}" width="${f(w*.3)}" height="${f(h*.17)}" fill="#e3f2fd" stroke="#c62828"/>`+C(x+w*.25,y+h*.8,7,{f:'#455a64',m:'#263238'})+C(x+w*.75,y+h*.8,7,{f:'#455a64',m:'#263238'});
 if(k==='thuyen')return `<path d="M${f(x)} ${f(y+h*.45)} L${f(x+w)} ${f(y+h*.45)} L${f(x+w*.82)} ${f(y+h*.85)} L${f(x+w*.18)} ${f(y+h*.85)}z" fill="#ffe082" stroke="#ff8f00" stroke-width="1.6"/>`+`<path d="M0 0" fill="none"/>`+L(x-6,y+h*.95,x+w+6,y+h*.95,'#81d4fa',2);
 return R(x,y+h*.2,w,h*.8,{f:'#fff8e1',m:'#a1887f',r:6})};
DK('th3_chiadu',p=>{const v=VAT(p[0]),n=int(p[1],1,100),het=p.slice(3).includes('het');if(!n)return '';const theo=/^m\d+$/.test(String(p[2]).trim());const k=theo?int(String(p[2]).trim().slice(1),1,10):int(p[2],2,9);if(!k)return '';const dc=['dia','hop','ro','tui','lo','ban','xe','thuyen'].includes(p[3])?p[3]:'dia';
 const cw=36,per=10,rows=Math.ceil(n/per),Wt=Math.min(n,per)*cw;let W=Math.max(Wt+40,theo?420:Math.min(9,k)*92+150),y0=16;let s=R(12,y0-6,Math.min(n,per)*cw+16,rows*cw+12,{f:VUNG,m:VIEN,r:10});
 for(let i=0;i<n;i++)s+=IC[v](20+(i%per)*cw+cw/2,y0+Math.floor(i/per)*cw+cw/2);let y=y0+rows*cw+14;s+=MUI(W/2,y,W/2,y+30,'#546e7a',2)+TX(W/2+10,y+22,theo?'xếp theo nhóm':'chia đều',{a:'start',c:14,i:0,m:'#455a64'});y+=40;
 if(!theo){const bw=78,bh=62;for(let j=0;j<k;j++){const x=16+j*(bw+14);s+=DOCHUA(dc,x,y,bw,bh)+HOI(x+bw/2,y+bh*.62)}const xr=16+k*(bw+14)+8;if(!het){s+=R(xr,y+6,118,50,{f:'#fce4ec',m:'#ec407a',r:8,d:1})+TX(xr+59,y+26,'Còn thừa',{c:14})+HOI(xr+59,y+43,26,20);W=Math.max(W,xr+130)}else W=Math.max(W,xr);return SVG(W,y+bh+12,s)}
 const nr=Math.ceil(k/5),bw=Math.max(90,Math.min(k,5)*30+20),bh=nr>1?84:70;s+=DOCHUA(dc,16,y,bw,bh);for(let i=0;i<k;i++){const r0=Math.floor(i/5),nc=r0<nr-1?5:k-5*(nr-1);s+=IC[v](16+bw/2+(i%5-(Math.min(nc,5)-1)/2)*29,y+bh*.62+(r0-(nr-1)/2)*25)}
 const tdc=String((p[4]&&p[4]!=='het'?p[4]:'')||({dia:'đĩa',hop:'hộp',ro:'rổ',tui:'túi',lo:'lọ',ban:'bàn',xe:'xe',thuyen:'thuyền'})[dc]);s+=TX(16+bw/2,y+bh+20,'Mỗi '+tdc+' '+k,{c:14,b:1,m:'#5d4037'});
 const x2=16+bw+20;s+=TX(x2+10,y+bh/2+6,'…',{c:26,m:'#78909c'});for(let j=0;j<2;j++){const x=x2+34+j*(bw+12);s+=DOCHUA(dc,x,y,bw,bh)}
 const xq=x2+34+2*(bw+12)+16;s+=TX(xq,y+bh/2+6,'Cần',{a:'start',c:15})+HOI(xq+48,y+bh/2+1)+TX(xq+66,y+bh/2+6,tdc+'?',{a:'start',c:15});return SVG(Math.max(W,xq+120),y+bh+30,s)});
/* ---------- 3) thước mi-li-mét ---------- */
DK('th3_thuoc',p=>{const a=int(p[0],0,200),b=int(p[1],1,200);if(isNaN(a)||!b||b<=a)return '';const vat=p[2]||'doan';const cm=Math.max(6,Math.min(20,Math.ceil(b/10)+1));const u=cm<=12?4.6:cm<=16?3.6:3,X=28,W=X*2+cm*10*u,Y=96;
 let s=`<rect x="${f(X-14)}" y="${Y}" width="${f(cm*10*u+28)}" height="54" rx="5" fill="#fff9c4" stroke="#f9a825" stroke-width="1.6"/>`;
 for(let m=0;m<=cm*10;m++){const x=X+m*u,h=m%10===0?18:m%5===0?12:7;s+=L(x,Y,x,Y+h,'#5d4037',m%10===0?1.4:.8);if(m%10===0)s+=TX(x,Y+34,String(m/10),{c:13,m:'#3e2723'})}s+=TX(X-2,Y+48,'cm',{a:'start',c:11,m:'#6d4c41'});
 const xa=X+a*u,xb=X+b*u,nh=p.slice(3).join(':');
 if(vat==='doan'){const t=(nh||'A-B').split('-');s+=L(xa,Y-14,xb,Y-14,'#1565c0',3)+C(xa,Y-14,3.5,{f:'#1565c0',m:'#1565c0'})+C(xb,Y-14,3.5,{f:'#1565c0',m:'#1565c0'})+L(xa,Y-14,xa,Y,'#90a4ae',1,'stroke-dasharray="3 2"')+L(xb,Y-14,xb,Y,'#90a4ae',1,'stroke-dasharray="3 2"')+TX(xa,Y-24,t[0]||'A',{c:16,b:1,i:1})+TX(xb,Y-24,t[1]||'B',{c:16,b:1,i:1});return SVG(W,Y+62,s)}
 const yc=Y-26;if(vat==='but')s+=`<rect x="${f(xa+14)}" y="${f(yc-8)}" width="${f(Math.max(4,xb-xa-14-10))}" height="16" fill="#ffe082" stroke="#f9a825" stroke-width="1.3"/><polygon points="${f(xa)},${f(yc)} ${f(xa+14)},${f(yc-8)} ${f(xa+14)},${f(yc+8)}" fill="#ffe0b2" stroke="#f9a825" stroke-width="1.2"/><polygon points="${f(xa)},${f(yc)} ${f(xa+5)},${f(yc-3)} ${f(xa+5)},${f(yc+3)}" fill="#37474f"/><rect x="${f(xb-10)}" y="${f(yc-8)}" width="10" height="16" fill="#f48fb1" stroke="#ad1457" stroke-width="1.2"/>`;
 else if(vat==='sau'){const n=Math.max(3,Math.round((xb-xa)/14)),r=(xb-xa)/(2*n);for(let i=0;i<n;i++)s+=C(xa+r+i*2*r,yc,Math.max(3,r+1),{f:i===n-1?'#aed581':'#c5e1a5',m:'#558b2f',w:1.1});s+=C(xb-r*.6,yc-2,1.6,{f:'#000',m:'#000'})}
 else if(vat==='kep')s+=`<rect x="${f(xa)}" y="${f(yc-9)}" width="${f(xb-xa)}" height="18" rx="9" fill="none" stroke="#78909c" stroke-width="3"/><rect x="${f(xa+5)}" y="${f(yc-4)}" width="${f(Math.max(2,xb-xa-14))}" height="8" rx="4" fill="none" stroke="#90a4ae" stroke-width="2"/>`;
 else s+=`<rect x="${f(xa)}" y="${f(yc-10)}" width="${f(xb-xa)}" height="20" rx="2" fill="#d7ccc8" stroke="#6d4c41" stroke-width="1.3"/>`;
 s+=L(xa,yc+10,xa,Y,'#90a4ae',1,'stroke-dasharray="3 2"')+L(xb,yc+10,xb,Y,'#90a4ae',1,'stroke-dasharray="3 2"');
 if(nh!=='-'){const t=nh||'? mm';s+=/^\?/.test(t)?HOI((xa+xb)/2-16,yc-30)+TX((xa+xb)/2+2,yc-24,t.replace(/^\?\s*/,''),{a:'start',c:15}):TX((xa+xb)/2,yc-22,t,{c:15})}
 return SVG(W,Y+62,s)});
/* ---------- 4) cân đĩa ---------- */
const VCAN={tui:(x,y)=>`<path d="M${f(x-20)} ${f(y)} Q${f(x-24)} ${f(y-30)} ${f(x-8)} ${f(y-36)} L${f(x+8)} ${f(y-36)} Q${f(x+24)} ${f(y-30)} ${f(x+20)} ${f(y)}z" fill="#ffecb3" stroke="#ff8f00" stroke-width="1.5"/>`+L(x-8,y-36,x+8,y-36,'#ff8f00',3),
 hop:(x,y)=>R(x-22,y-30,44,30,{f:'#ffcdd2',m:'#c62828',r:3})+L(x,y-30,x,y,'#ef9a9a',3)+L(x-22,y-15,x+22,y-15,'#ef9a9a',3),
 dua:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y-17)}" rx="26" ry="17" fill="#a5d6a7" stroke="#2e7d32" stroke-width="1.5"/>`+[-12,0,12].map(d=>`<path d="M${f(x+d)} ${f(y-33)} q${d>0?4:-4} 16 0 32" fill="none" stroke="#2e7d32" stroke-width="1.2"/>`).join(''),
 ga:(x,y)=>IC.ga(x,y-14),cam:(x,y)=>IC.cam(x-13,y-14)+IC.cam(x+13,y-14)+IC.cam(x,y-34),banh:(x,y)=>IC.banh(x,y-12),
 sach:(x,y)=>R(x-24,y-12,48,12,{f:'#bbdefb',m:'#1565c0',r:2})+R(x-21,y-24,42,12,{f:'#c8e6c9',m:'#2e7d32',r:2}),
 goi:(x,y)=>`<path d="M${f(x-20)} ${f(y)} L${f(x-17)} ${f(y-32)} L${f(x+17)} ${f(y-32)} L${f(x+20)} ${f(y)}z" fill="#e1bee7" stroke="#6a1b9a" stroke-width="1.5"/>`+L(x-17,y-26,x+17,y-26,'#6a1b9a',1.2)};
DK('th3_can',p=>{const vat=HO(VCAN,p[0])?p[0]:'tui';const qc=String(p[1]||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,5);if(!qc.length)return '';const nh=p[2];
 const W=520,cx=W/2,yb=70,arm=170;let s=`<polygon points="${cx-50},210 ${cx+50},210 ${cx+10},180 ${cx-10},180" fill="#b0bec5" stroke="#546e7a" stroke-width="1.5"/>`+R(cx-8,yb,16,112,{f:'#cfd8dc',m:'#546e7a'})+L(cx-arm,yb,cx+arm,yb,'#455a64',5)+C(cx,yb,6,{f:'#fff',m:'#455a64',w:2})+`<polygon points="${cx-6},${yb-24} ${cx+6},${yb-24} ${cx},${yb-8}" fill="#e53935"/>`;
 const dia=(x)=>L(x,yb,x-46,yb+60,'#78909c',1.2)+L(x,yb,x+46,yb+60,'#78909c',1.2)+`<path d="M${x-62} ${yb+60} Q${x} ${yb+86} ${x+62} ${yb+60}z" fill="#eceff1" stroke="#546e7a" stroke-width="1.5"/>`;
 s+=dia(cx-arm)+dia(cx+arm);s+=VCAN[vat](cx-arm,yb+62);if(nh)s+=String(nh).trim()==='?'?HOI(cx-arm,yb+110,34,24):TX(cx-arm,yb+116,nh,{c:14});
 const n=qc.length,gw=Math.min(40,120/n);qc.forEach((q,i)=>{const x=cx+arm+(i-(n-1)/2)*gw*1.15,big=/kg/.test(q)||+q.replace(/\D/g,'')>=200,h=big?30:22,w=big?gw:gw*.85;
  s+=`<path d="M${f(x-w/2)} ${yb+62} L${f(x-w/2+5)} ${f(yb+62-h)} L${f(x+w/2-5)} ${f(yb+62-h)} L${f(x+w/2)} ${yb+62}z" fill="#90a4ae" stroke="#37474f" stroke-width="1.3"/>`+R(x-4,yb+62-h-6,8,6,{f:'#78909c',m:'#37474f',w:1})});
 qc.forEach((q,i)=>{s+=TX(cx+arm+(i-(n-1)/2)*gw*1.15,yb+112+(n>2&&i%2?18:0),q,{c:13,b:1,m:'#263238'})});
 return SVG(W,240,s)});
/* ---------- 5) cốc chia vạch mi-li-lít ---------- */
const COC=(x,y,w,h,ml,mx,o={})=>{const st=mx<=500?50:100,lv=Math.max(0,Math.min(ml,mx))/mx*h;let s=`<rect x="${f(x)}" y="${f(y+h-lv)}" width="${f(w)}" height="${f(lv)}" fill="#b3e5fc" opacity=".9"/>`+`<path d="M${f(x)} ${f(y-8)} L${f(x)} ${f(y+h)} L${f(x+w)} ${f(y+h)} L${f(x+w)} ${f(y-8)}" fill="none" stroke="#546e7a" stroke-width="2"/>`;
 if(o.vach!==false)for(let m=st;m<=mx;m+=st){const yy=y+h-m/mx*h;s+=L(x,yy,x+(m%100===0?16:9),yy,'#37474f',1.1);if(m%100===0||mx<=300)s+=TX(x+20,yy+4,so(m),{a:'start',c:11,m:'#37474f'})}
 return s+(o.ml!==false?TX(x+w-4,y-12,'ml',{a:'end',c:11,m:'#607d8b'}):'')};
DK('th3_binh',p=>{if(p[0]==='rot'){const nh=p[1]||'? ml',cs=String(p[2]||'').split(',').map(x=>int(x,10,1000)).filter(x=>x>0).slice(0,5);if(!cs.length)return '';
  let s=`<path d="M30 70 L30 200 Q30 210 40 210 L110 210 Q120 210 120 200 L120 70 L132 58 L30 58z" fill="#e1f5fe" stroke="#0277bd" stroke-width="2"/><rect x="31" y="92" width="88" height="117" fill="#81d4fa" opacity=".8"/><path d="M120 90 Q150 95 148 140" fill="none" stroke="#0277bd" stroke-width="4"/>`;
  s+=String(nh).trim()==='?'?HOI(75,150):/^\?/.test(String(nh).trim())?HOI(64,150)+TX(82,156,String(nh).replace(/^\?\s*/,''),{a:'start',c:15}):TX(75,156,nh,{c:15,b:1});s+=TX(75,236,'Bình',{c:14});
  s+=MUI(150,140,190,140,'#546e7a',2);cs.forEach((c,i)=>{const x=210+i*86,mx=c<=250?250:c<=500?500:1000;s+=`<path d="M${x} 120 L${x+8} 210 L${x+52} 210 L${x+60} 120" fill="none" stroke="#546e7a" stroke-width="2"/><path d="M${x+3} ${f(210-Math.min(1,c/mx)*80)} L${x+8} 210 L${x+52} 210 L${x+57} ${f(210-Math.min(1,c/mx)*80)}z" fill="#b3e5fc"/>`+TX(x+30,236,so(c)+' ml',{c:14,b:1})});
  return SVG(Math.max(420,230+cs.length*86),250,s)}
 const it=String(p[0]||'').split(',').map(x=>{const m=x.trim().match(/^(\d{1,4})(?:\/(\d{1,4}))?$/);if(!m)return null;const a=+m[1],b=+(m[2]||0);return a<=1000&&(b===0||b>=100&&b<=1000&&a<=b)?[a,b]:null}).filter(Boolean).slice(0,5);if(!it.length)return '';const ghi=p[1]==='so';
 const mx0=Math.max(...it.map(z=>z[1]||z[0]));let s='',x=26;const LB='ABCDE';it.forEach((z,i)=>{const mx=z[1]||(mx0<=200?200:mx0<=300?300:mx0<=500?500:1000),h=150*(mx/Math.max(mx0<=200?200:mx0<=300?300:mx0<=500?500:1000,mx)),w=64;
  s+=COC(x,30+150-h,w,h,z[0],mx)+TX(x+w/2,206,LB[i],{c:16,b:1})+(ghi?TX(x+w/2,226,so(z[0])+' ml',{c:13}):'');x+=w+70});return SVG(x,ghi?236:216,s)});
/* ---------- 6) nhiệt kế 0–50 °C ---------- */
DK('th3_nhietke',p=>{const v=String(p[0]||'').split(',').map(x=>int(x,0,50)).filter(x=>!isNaN(x)).slice(0,4);if(!v.length)return '';const nh=String(p[1]||'').split(',');let s='';const LB='ABCD';
 v.forEach((t,i)=>{const x=40+i*130,y0=24,H=250,py=d=>y0+H-d/50*H;s+=`<rect x="${x-9}" y="${y0-10}" width="18" height="${H+14}" rx="9" fill="#fff" stroke="#78909c" stroke-width="1.6"/><circle cx="${x}" cy="${y0+H+16}" r="14" fill="#ef5350" stroke="#c62828" stroke-width="1.5"/><rect x="${x-4}" y="${f(py(t))}" width="8" height="${f(y0+H+6-py(t))}" fill="#ef5350"/>`;
  for(let d=0;d<=50;d++){const yy=py(d);s+=L(x+10,yy,x+(d%10===0?24:d%5===0?20:15),yy,'#455a64',d%10===0?1.3:.8);if(d%10===0)s+=TX(x+28,yy+4,String(d),{a:'start',c:12})}
  s+=TX(x+30,y0-6,'°C',{a:'start',c:12,m:'#455a64'})+TX(x,y0+H+50,(nh[i]||(v.length>1?LB[i]:'')).trim(),{c:15,b:1})});return SVG(Math.max(150,v.length*130+30),330,s)});
/* ---------- 7) tia số làm tròn ---------- */
DK('th3_lamtron',p=>{const n=int(p[0],0,100000),b=int(p[1],10,10000);if(isNaN(n)||![10,100,1000,10000].includes(b))return '';const lo=Math.floor(n/b)*b,hi=lo+b;const X=50,W=560,px=x=>X+(x-lo)/b*W,Y=96;
 let s=L(X-20,Y,X+W+20,Y,'#37474f',2)+MUI(X+W+10,Y,X+W+30,Y,'#37474f',2);for(let i=0;i<=10;i++){const x=X+i*W/10,big=i===0||i===10,mid=i===5;s+=L(x,Y-(big?12:mid?10:6),x,Y+(big?12:mid?10:6),big?'#1565c0':mid?'#ef6c00':'#78909c',big?2.4:mid?2:1.2)}
 s+=TX(X,Y+34,so(lo),{c:16,b:1,m:'#1565c0'})+TX(X+W,Y+34,so(hi),{c:16,b:1,m:'#1565c0'})+TX(X+W/2,Y+34,so(lo+b/2),{c:13,m:'#ef6c00'});
 const xn=px(n);s+=C(xn,Y,7,{f:'#e53935',m:'#b71c1c'})+L(xn,Y-12,xn,Y-36,'#e53935',1.5)+R(xn-38,Y-62,76,26,{f:'#ffebee',m:'#e53935',r:6})+TX(xn,Y-43,so(n),{c:16,b:1,m:'#b71c1c'});
 s+=TX(X+W/2,Y+62,'Số '+so(n)+' gần mốc nào hơn?',{c:14,m:'#455a64'});return SVG(X*2+W,Y+76,s)});
/* ---------- 8) sơ đồ đoạn thẳng gấp / giảm / gấp mấy lần ---------- */
const DOAN=(x1,x2,y,m,k)=>{let s=L(x1,y,x2,y,m,3)+L(x1,y-8,x1,y+8,m,2)+L(x2,y-8,x2,y+8,m,2);if(k>1)for(let i=1;i<k;i++){const x=x1+(x2-x1)*i/k;s+=L(x,y-6,x,y+6,m,1.6)}return s};
DK('th3_sodo',p=>{const kd=p[0];const X=110,W=440;let s='';
 if(kd==='gap'||kd==='giam'){const k=int(p[2],2,10);if(!k)return '';const u=W/k;const T1=p[3]||'',T2=p[4]||'',n2=p[5]!=null?p[5]:'?';
  if(kd==='gap'){s+=TX(X-12,44,T1,{a:'end',c:15,b:1})+DOAN(X,X+u,40,'#1e88e5',1)+TX(Math.max(X+u/2,X+String(p[1]).length*4.2),30,p[1],{c:15,m:'#1565c0'})+TX(X-12,104,T2,{a:'end',c:15,b:1})+DOAN(X,X+W,100,'#e53935',k)+NGOAC(X,X+W,114,false)+NHAN(X+W/2,140,n2,{c:15})}
  else{s+=TX(X-12,44,T1,{a:'end',c:15,b:1})+DOAN(X,X+W,40,'#e53935',k)+NGOAC(X,X+W,26,true)+NHAN(X+W/2,12,p[1],{c:15})+TX(X-12,104,T2,{a:'end',c:15,b:1})+DOAN(X,X+u,100,'#1e88e5',1)+NGOAC(X,X+u,114,false)+NHAN(X+u/2,140,n2,{c:15});s=`<g transform="translate(0,14)">${s}</g>`}
  return SVG(X+W+30,kd==='gap'?156:170,s)}
 if(kd==='maylan'){const k=Math.max(2,Math.min(12,+p[5]||3)),u=W/k;s+=TX(X-12,64,p[1]||'',{a:'end',c:15,b:1})+DOAN(X,X+W,60,'#e53935',1)+NGOAC(X,X+W,46,true)+NHAN(X+W/2,34,p[2]||'',{c:15})+TX(X-12,124,p[3]||'',{a:'end',c:15,b:1})+DOAN(X,X+u,120,'#1e88e5',1)+NGOAC(X,X+u,134,false)+NHAN(X+u/2,160,p[4]||'',{c:15});
  if(p[6]==='phan'){s+=TX(X+u+14,126,'bằng một phần',{a:'start',c:14,m:'#6a1b9a'})+HOI(X+u+132,121,28,22)+TX(X+u+150,126,'?',{a:'start',c:14,m:'#6a1b9a'});return SVG(X+W+30,176,s)}
  s+=TX(X+W+14,96,'gấp',{a:'start',c:14,m:'#6a1b9a'})+HOI(X+W+60,91,28,22)+TX(X+W+78,96,'lần?',{a:'start',c:14,m:'#6a1b9a'});return SVG(X+W+120,176,s)}
 return ''});
/* ---------- 9) lưới ô vuông, hình chữ nhật ---------- */
DK('th3_luoi',p=>{const d=int(p[0],1,14),r=int(p[1],1,10);if(!d||!r)return '';const c=d<=10?32:26,X=40,Y=34,gw=d+2,gh=r+2;let s='';
 for(let i=0;i<=gw;i++)s+=L(X+i*c,Y,X+i*c,Y+gh*c,'#cfd8dc',1);for(let j=0;j<=gh;j++)s+=L(X,Y+j*c,X+gw*c,Y+j*c,'#cfd8dc',1);
 const x0=X+c,y0=Y+c;s+=R(x0,y0,d*c,r*c,{f:'rgba(129,199,132,.25)',m:'#2e7d32',w:2.4})+TX(x0-8,y0-6,'A',{a:'end',c:15,b:1,i:1})+TX(x0+d*c+8,y0-6,'B',{a:'start',c:15,b:1,i:1})+TX(x0+d*c+8,y0+r*c+16,'C',{a:'start',c:15,b:1,i:1})+TX(x0-8,y0+r*c+16,'D',{a:'end',c:15,b:1,i:1});
 if(p[2]==='so')s+=TX(x0+d*c/2,y0-8,d+' cm',{c:14})+TX(x0+d*c+12,y0+r*c/2+5,r+' cm',{a:'start',c:14});
 const lx=X+gw*c+20;s+=R(lx,Y,c,c,{f:'#fff59d',m:'#f9a825'})+TX(lx+c/2,Y+c+16,'1 cm²',{c:12});return SVG(lx+c+40,Y+gh*c+12,s)});
DK('th3_hinho',p=>{const H=String(p.join(':')).split('|').slice(0,2).map(z=>z.split(';').map(q=>q.split(',').map(Number)).filter(q=>q.length===2&&q.every(t=>Number.isInteger(t)&&t>=0&&t<=12)));if(!H.length||!H[0].length)return '';
 const c=30,MAUH=[['#fff59d','#f9a825'],['#b3e5fc','#0288d1']];let s='',x=30;const Y=30;H.forEach((h,i)=>{const mx=Math.max(...h.map(q=>q[0]))+1,my=Math.max(...h.map(q=>q[1]))+1;
  for(let a=0;a<=mx;a++)s+=L(x+a*c,Y,x+a*c,Y+my*c,'#eceff1',1);for(let b=0;b<=my;b++)s+=L(x,Y+b*c,x+mx*c,Y+b*c,'#eceff1',1);
  h.forEach(q=>{s+=R(x+q[0]*c,Y+q[1]*c,c,c,{f:MAUH[i][0],m:MAUH[i][1],w:1.4})});if(H.length>1)s+=TX(x+mx*c/2,Y+my*c+24,'Hình '+'AB'[i],{c:15,b:1});x+=mx*c+50});
 s+=R(x,Y,c,c,{f:'#fff',m:'#78909c'})+TX(x+c/2,Y+c+16,'1 cm²',{c:12});const hh=Math.max(...H.map(h=>Math.max(...h.map(q=>q[1]))+1));return SVG(x+c+30,Y+hh*c+40,s)});
DK('th3_ghep',p=>{const a=int(p[0],1,30),b=int(p[1],1,30),r=int(p[2],1,30);if(!a||!b||!r)return '';const sc=Math.min(420/(a+b),150/r,40),X=58,Y=40,wa=a*sc,wb=b*sc,h=r*sc;
 let s=R(X,Y,wa,h,{f:'#e3f2fd',m:'#1565c0',w:2})+R(X+wa,Y,wb,h,{f:'#fce4ec',m:'#ad1457',w:2});const T=(x,y,t,a)=>TX(x,y,t,{a,c:15,b:1,i:1});
 s+=T(X-6,Y-6,'A','end')+T(X+wa,Y-8,'B','middle')+T(X+wa+wb+6,Y-6,'E','start')+T(X+wa+wb+6,Y+h+16,'G','start')+T(X+wa,Y+h+18,'C','middle')+T(X-6,Y+h+16,'D','end');
 s+=TX(X+wa/2,Y-8,a+' cm',{c:14})+TX(X+wa+wb/2,Y-8,b+' cm',{c:14})+TX(X-10,Y+h/2+5,r+' cm',{a:'end',c:14});return SVG(X+wa+wb+40,Y+h+32,s)});
/* ---------- 10) hai đồng hồ ---------- */
const MDH=(cx,cy,r,h,m)=>{let s=C(cx,cy,r,{f:'#fffde7',m:'#5d4037',w:3});for(let i=0;i<60;i++){const a=i*Math.PI/30,l=i%5===0?9:4;s+=L(cx+(r-2)*Math.sin(a),cy-(r-2)*Math.cos(a),cx+(r-2-l)*Math.sin(a),cy-(r-2-l)*Math.cos(a),'#5d4037',i%5===0?2:1)}
 for(let i=1;i<=12;i++){const a=i*Math.PI/6;s+=TX(cx+(r-22)*Math.sin(a),cy-(r-22)*Math.cos(a)+5,String(i),{c:14,b:1})}
 const ah=((h%12)+m/60)*Math.PI/6,am=m*Math.PI/30;s+=L(cx,cy,cx+r*.45*Math.sin(ah),cy-r*.45*Math.cos(ah),'#263238',4.5)+L(cx,cy,cx+r*.7*Math.sin(am),cy-r*.7*Math.cos(am),'#1565c0',3)+C(cx,cy,4,{f:'#263238',m:'#263238'});return s};
DK('th3_haidh',p=>{const h1=int(p[0],0,23),m1=int(p[1],0,59);if(isNaN(h1)||isNaN(m1))return '';const mot=p[2]==='-'||p[2]==null;const h2=int(p[2],0,23),m2=int(p[3],0,59);if(!mot&&(isNaN(h2)||isNaN(m2)))return '';
 const nh=String(p.slice(4).join(':')||'').split('|');let s=MDH(90,90,72,h1,m1)+(nh[0]?TX(90,190,nh[0],{c:15,b:1}):'');if(mot)return SVG(180,nh[0]?200:180,s);
 s+=MUI(180,90,230,90,'#78909c',2)+MDH(320,90,72,h2,m2)+(nh[1]?TX(320,190,nh[1],{c:15,b:1}):'');return SVG(410,nh[0]||nh[1]?200:180,s)});
/* ---------- 11) các hình tròn xếp liền ---------- */
DK('th3_vongtron',p=>{const n=int(p[0],1,5);if(!n)return '';const r=Math.min(60,250/n),X=34,Y=r+30,nh=p.slice(1).join(':')||'';let s='';const LB='ABCDEF';
 for(let i=0;i<n;i++){const cx=X+r+2*r*i;s+=C(cx,Y,r,{f:['#fff9c4','#e1f5fe','#fce4ec','#e8f5e9','#ede7f6'][i],m:'#5d4037',w:2})+C(cx,Y,2.5,{f:'#000',m:'#000'})+TX(cx,Y+16,'O',{c:12,i:1})}
 s+=L(X,Y,X+2*r*n,Y,'#e53935',2.4,'stroke-dasharray="7 4"');for(let i=0;i<=n;i++){const x=X+2*r*i;s+=C(x,Y,4,{f:'#e53935',m:'#b71c1c'})+(i===0?TX(x-8,Y+6,LB[i],{a:'end',c:16,b:1,i:1}):i===n?TX(x+8,Y+6,LB[i],{a:'start',c:16,b:1,i:1}):R(x-8,Y+8,16,19,{f:'#fff',m:'none',w:0})+TX(x,Y+23,LB[i],{c:16,b:1,i:1}))}
 const cx=X+r;s+=L(cx,Y,cx,Y-r,'#1565c0',2)+TX(cx+6,Y-r/2+5,nh,{a:'start',c:14,m:'#1565c0',b:1});
 return SVG(X*2+2*r*n+10,2*Y,s)});
/* ---------- 12) một phần mấy của nhóm đồ vật ---------- */
DK('th3_motphan',p=>{const v=VAT(p[0]),n=int(p[1],2,60),k=int(p[2],2,9);if(!n||!k)return '';const cw=36,per=10,rows=Math.ceil(n/per);let s=R(12,8,Math.min(n,per)*cw+16,rows*cw+12,{f:VUNG,m:VIEN,r:10});
 for(let i=0;i<n;i++)s+=IC[v](20+(i%per)*cw+cw/2,14+Math.floor(i/per)*cw+cw/2);let y=rows*cw+44;const W=Math.max(Math.min(n,per)*cw+40,k*76+40);
 s+=TX(16,y,'Chia thành '+k+' phần bằng nhau:',{a:'start',c:15,m:'#455a64'});y+=14;for(let j=0;j<k;j++){const x=16+j*76;s+=`<ellipse cx="${x+33}" cy="${y+30}" rx="33" ry="26" fill="${j===0?'#fff3e0':'#fafafa'}" stroke="${j===0?'#ef6c00':'#b0bec5'}" stroke-width="${j===0?2.2:1.4}" stroke-dasharray="${j===0?'0':'5 4'}"/>`;if(j===0)s+=HOI(x+33,y+30)}
 return SVG(W,y+66,s)});
/* ---------- 13) dãy hình có tô phần ---------- */
const HPS=(kind,n,t,cx,cy)=>{let s='';const FT='#ffcc80',FN='#fff',M='#455a64';
 if(kind==='tron'){const r=46;for(let i=0;i<n;i++){const a0=-Math.PI/2+i*2*Math.PI/n,a1=a0+2*Math.PI/n;s+=`<path d="M${cx} ${cy} L${f(cx+r*Math.cos(a0))} ${f(cy+r*Math.sin(a0))} A${r} ${r} 0 0 1 ${f(cx+r*Math.cos(a1))} ${f(cy+r*Math.sin(a1))}z" fill="${i<t?FT:FN}" stroke="${M}" stroke-width="1.6"/>`}return s}
 if(kind==='vuong'&&(n===4||n===9)){const q=Math.sqrt(n),c=84/q;for(let i=0;i<n;i++)s+=R(cx-42+(i%q)*c,cy-42+Math.floor(i/q)*c,c,c,{f:i<t?FT:FN,m:M,w:1.6});return s}
 const w=kind==='vuong'?84:110,h=kind==='vuong'?84:60,c=w/n;for(let i=0;i<n;i++)s+=R(cx-w/2+i*c,cy-h/2,c,h,{f:i<t?FT:FN,m:M,w:1.6});return s};
DK('th3_dsps',p=>{const ds=String(p[0]||'').split(',').map(z=>{const m=z.trim().match(/^(tron|hcn|vuong)-(\d)-(\d)$/);return m&&+m[2]>=2&&+m[3]<=+m[2]?[m[1],+m[2],+m[3]]:null}).filter(Boolean).slice(0,4);if(!ds.length)return '';
 let s='';ds.forEach((d,i)=>{const cx=80+i*140;s+=HPS(d[0],d[1],d[2],cx,70)+TX(cx,150,'ABCD'[i],{c:17,b:1})});return SVG(ds.length*140+20,164,s)});
/* ---------- 14) tiền Việt Nam ---------- */
const MTIEN={1000:['#d7ccc8','#6d4c41'],2000:['#bcaaa4','#4e342e'],5000:['#b2dfdb','#00695c'],10000:['#ffe082','#ff8f00'],20000:['#bbdefb','#1565c0'],50000:['#f8bbd0','#ad1457'],100000:['#c8e6c9','#2e7d32'],200000:['#ffccbc','#bf360c'],500000:['#b3e5fc','#0277bd']};
const TO=(x,y,v)=>{const c=MTIEN[v]||['#eee','#555'];return R(x,y,128,62,{f:c[0],m:c[1],r:6,w:1.6})+R(x+6,y+6,116,50,{f:'none',m:c[1],r:4,w:.8})+C(x+26,y+31,13,{f:'#fff',m:c[1],w:1})+TX(x+26,y+36,'★',{c:13,m:c[1]})+TX(x+82,y+28,so(v),{c:17,b:1,m:'#263238'})+TX(x+82,y+46,'đồng',{c:12,m:'#37474f'})};
const MON={but:IC.but,vo:IC.vo,bong:(x,y)=>C(x,y,18,{f:'#ffcdd2',m:'#c62828',w:1.6})+`<path d="M${f(x-18)} ${f(y)} Q${f(x)} ${f(y+10)} ${f(x+18)} ${f(y)}" fill="none" stroke="#c62828"/>`,keo:IC.keo,banh:IC.banh,sach:(x,y)=>R(x-15,y-19,30,38,{f:'#c8e6c9',m:'#2e7d32',r:2})+L(x-9,y-8,x+9,y-8,'#2e7d32',1.2),qua:IC.tao};
DK('th3_tien',p=>{const ds=String(p[0]||'').split(',').map(x=>int(x,1000,500000)).filter(x=>HO(MTIEN,x)).slice(0,8);if(!ds.length)return '';const per=4;let s='';
 ds.forEach((v,i)=>{s+=TO(14+(i%per)*140,12+Math.floor(i/per)*74,v)});let W=14+Math.min(ds.length,per)*140,H=12+Math.ceil(ds.length/per)*74;
 const g=p[1]&&String(p[1]).match(/^([a-z]+)=(.+)$/);if(g&&HO(MON,g[1])){const x=W+50;s+=L(W+10,12,W+10,H-12,'#cfd8dc',1.5)+MON[g[1]](x,46)+R(x-34,76,68,28,{f:'#fff',m:'#ef6c00',r:6})+(g[2].trim()==='?'?HOI(x,90,26,20):TX(x,95,so(+g[2].replace(/\D/g,''))+' đ',{c:13,b:1,m:'#e65100'}));W=x+50;H=Math.max(H,112)}
 return SVG(W,H+4,s)});
/* ---------- 15) thẻ số theo hàng ---------- */
DK('th3_theso',p=>{const v=[0,1,2,3,4].map(i=>int(p[i],0,9));if(v.some(isNaN))return '';const G=[[10000,'Chục nghìn','#ce93d8','#6a1b9a'],[1000,'Nghìn','#ffcc80','#e65100'],[100,'Trăm','#c8e6c9','#2e7d32'],[10,'Chục','#bbdefb','#1565c0'],[1,'Đơn vị','#f8bbd0','#ad1457']];
 const cols=G.map((g,i)=>[g,v[i]]).filter((z,i)=>z[1]>0||i>0&&v.slice(0,i).some(t=>t>0));if(!cols.length)return '';const cw=132;let s='';
 cols.forEach(([g,n],i)=>{const x=14+i*(cw+6);s+=R(x,8,cw,30,{f:'#eceff1',m:'#90a4ae'})+TX(x+cw/2,28,g[1],{c:14,b:1})+R(x,38,cw,160,{f:'#fff',m:'#90a4ae'});
  for(let k=0;k<n;k++){const bw=g[0]>=10000?58:g[0]>=1000?54:g[0]>=100?40:34,c2=Math.floor((cw-8)/(bw+4)),xx=x+6+(k%c2)*(bw+4),yy=44+Math.floor(k/c2)*30;s+=R(xx,yy,bw,25,{f:g[2],m:g[3],r:4})+TX(xx+bw/2,yy+18,so(g[0]),{c:g[0]>=10000?12:13,b:1})}});
 return SVG(14+cols.length*(cw+6)+8,206,s)});
})();
;
/* ============================================================
   dg_th4.js — BỘ VẼ HÌNH MINH HOẠ TOÁN LỚP 4 (KNTT) – tự vẽ DẠNG hình SGK bằng SVG sơ đồ (không chép ảnh sách)
   Nạp SAU hinhanh.js. Đăng kí qua window.TLGV_DANGKY('th4_…', (p,K)=>'<svg…>').
   Màu nhạt dịu, chữ to. Phần cần tìm là ô '?' (không lộ đáp án).
   Danh sách:
   - th4_thuocgoc:<độ 0–180>[:<O>:<A>:<B>]   thước đo góc nửa hình tròn, góc đỉnh O, cạnh OB nằm theo vạch 0, cạnh OA theo số đo
   - th4_bantinh:<số ≤ 999 999 999>[:an]   bàn tính hàng – lớp (6 hoặc 9 cọc, chia lớp), ô số bên dưới (':an' → ô '?')
   - th4_hang:<số>[:<vị trí ô ?, đếm từ phải, 0 = hàng đơn vị>]   bảng hàng và lớp có các chữ số của số
   - th4_tonghieu:<Tên lớn>:<Tên bé>:<a>:<b>:<nhãn tổng>:<nhãn hiệu>[:<nhãn lớn>:<nhãn bé>]   sơ đồ tìm hai số khi biết tổng và hiệu (a ≥ b chỉ để dựng tỉ lệ)
   - th4_sd3:<Tên>,<giá trị>,<nhãn>[,<hàng so sánh>,<nhãn chênh>];…:<nhãn tổng>   tóm tắt bằng sơ đồ đoạn thẳng 2–4 hàng (dấu ';' ngăn hàng); ngoặc phải ghi nhãn tổng
   - th4_tbc:<đơn vị>:<Nhãn>=<số|?>,…[:tb=<số>]   các cột có ghi số; '?' = cột chưa biết (nét đứt); tb=… vẽ đường trung bình cộng
   - th4_rutve:<vật>:<n1>:<nhãn 1>:<n2>:<nhãn 2>   bài toán rút về đơn vị: hàng n1 đồ vật (ngoặc ghi nhãn 1), hàng n2 đồ vật (ngoặc ghi nhãn 2)
        vật: hop|tui|can|xe|bao|khay|chai|thung
   - th4_luoi:<hàng 1>,<hàng 2>,…[:<chú thích>]   hình ghép từ các ô vuông trên lưới (mỗi hàng là chuỗi 0/1, ≤ 14 cột, ≤ 10 hàng)
   - th4_hinhl:<a>:<b>:<c>:<d>:<đv>[:<ô ? 0–5>]   hình chữ L: rộng a, cao b, khuyết góc trên phải c × d; ghi các cạnh (cạnh thứ k thành '?')
   - th4_ps:<tron|hcn|bang|vuong>:<mẫu>:<tử>   phân số trên hình: chia đều, tô <tử> phần (tử > mẫu → vẽ nhiều hình)
   - th4_ps2:<a>/<b>:<c>/<d>[:ss|cong|tru]   hai băng giấy bằng nhau (so sánh) | cộng/trừ trên băng giấy, có ô '?'
   - th4_tien:<mệnh giá>=<số tờ>,…   các tờ tiền Việt Nam (1 000 – 500 000 đồng), vẽ sơ đồ (không chân dung)
   - th4_trucnam:<năm>   trục thời gian theo thế kỉ, đánh dấu năm đã cho, ngoặc 'thế kỉ ?'
   - th4_nhanps:<a>/<b>:<c>/<d>[:<đv>]   hình vuông cạnh 1 chia cột/hàng, tô phần chữ nhật a/b × c/d (diện tích '?')
   - th4_hinhluoi:<loại>,<loại>,…   các tứ giác trên giấy kẻ ô vuông, đánh chữ A, B, C, D (loại: hbh|hbh2|thoi|thoi2|hcn|vuong|thang|thang2|tugiac)
   ============================================================ */
(function(){
'use strict';
if(typeof window==='undefined'||typeof window.TLGV_DANGKY!=='function')return;
const DK=window.TLGV_DANGKY;
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const f=x=>String(Math.round(x*10)/10);
const SVG=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w)}" height="${Math.ceil(h)}" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" font-family="Arial, sans-serif" font-size="15"><rect width="${Math.ceil(w)}" height="${Math.ceil(h)}" fill="#fff"/>${b}</svg>`;
const TX=(x,y,s,o={})=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||15}" fill="${o.m||'#263238'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic"':''}>${E(s)}</text>`;
const L=(x1,y1,x2,y2,m='#37474f',w=1.6,d)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${m}" stroke-width="${w}"${d?' stroke-dasharray="5 4"':''}/>`;
const R=(x,y,w,h,o={})=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r||0}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const C=(x,y,r,o={})=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"/>`;
const PG=(pts,o={})=>`<polygon points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const PA=(d,o={})=>`<path d="${d}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const HOI=(x,y,w=30,h=26)=>R(x-w/2,y-h/2,w,h,{f:'#fff8d6',m:'#f9a825',r:5,w:1.6,d:1})+TX(x,y+6,'?',{b:1,m:'#e65100',c:17});
/* nhãn có thể chứa '?': chữ có '?' tô màu cam đậm */
const NH=(x,y,s,o={})=>{s=String(s);if(s.trim()==='?')return HOI(x,y-5);return TX(x,y,s,Object.assign({},o,/\?/.test(s)?{m:'#e65100',b:1}:{}))};
/* ngoặc nhọn ngang x1→x2 tại y (len: mũi hướng lên) */
const NGN=(x1,x2,y,len,m='#5c6bc0')=>{const d=len?-1:1,h=7,xm=(x1+x2)/2;return `<path d="M${f(x1)} ${f(y-d*h)} Q${f(x1)} ${f(y)} ${f(x1+h)} ${f(y)} L${f(xm-h)} ${f(y)} Q${f(xm)} ${f(y)} ${f(xm)} ${f(y+d*h)} Q${f(xm)} ${f(y)} ${f(xm+h)} ${f(y)} L${f(x2-h)} ${f(y)} Q${f(x2)} ${f(y)} ${f(x2)} ${f(y-d*h)}" fill="none" stroke="${m}" stroke-width="1.6"/>`};
/* ngoặc nhọn dọc y1→y2 tại x, mũi hướng phải */
const NGD=(x,y1,y2,m='#5c6bc0')=>{const h=7,ym=(y1+y2)/2;return `<path d="M${f(x-h)} ${f(y1)} Q${f(x)} ${f(y1)} ${f(x)} ${f(y1+h)} L${f(x)} ${f(ym-h)} Q${f(x)} ${f(ym)} ${f(x+h)} ${f(ym)} Q${f(x)} ${f(ym)} ${f(x)} ${f(ym+h)} L${f(x)} ${f(y2-h)} Q${f(x)} ${f(y2)} ${f(x-h)} ${f(y2)}" fill="none" stroke="${m}" stroke-width="1.6"/>`};
const so=x=>{const s=String(Math.round(Math.abs(x)));return (x<0?'−':'')+(s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s)};
const int=(s,a,b)=>{const t=String(s==null?'':s).replace(/\s/g,'');if(!/^-?\d+$/.test(t))return NaN;const n=parseInt(t,10);return n>=a&&n<=b?n:NaN};
const MAU=['#ffcdd2','#c8e6c9','#bbdefb','#fff9c4','#e1bee7','#ffe0b2'];
const VIEN=['#e57373','#66bb6a','#42a5f5','#fbc02d','#ab47bc','#fb8c00'];

/* ---------- 1) Thước đo góc ---------- */
DK('th4_thuocgoc',p=>{const d=int(p[0],0,180);if(isNaN(d))return '';const O=p[1]||'O',A=p[2]||'A',B=p[3]||'B';
 const cx=230,cy=215,R1=150,R2=118;const P=(r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)];
 let s=PA(`M${f(cx-R1)} ${f(cy)} A${R1} ${R1} 0 0 1 ${f(cx+R1)} ${f(cy)} Z`,{f:'#fff8e1',m:'#f9a825',w:1.8});
 s+=PA(`M${f(cx-R2+30)} ${f(cy)} A${R2-30} ${R2-30} 0 0 1 ${f(cx+R2-30)} ${f(cy)}`,{m:'#ffcc80',w:1.2});
 for(let a=0;a<=180;a++){const l=a%10===0?14:a%5===0?9:5;const [x1,y1]=P(R1,a),[x2,y2]=P(R1-l,a);s+=L(x1,y1,x2,y2,'#8d6e63',a%10===0?1.3:.7)}
 for(let a=0;a<=180;a+=10){const [x,y]=P(R1-27,a);s+=TX(x,y+4-(a===0||a===180?7:0),String(a),{c:11,m:'#5d4037'})}
 s+=C(cx,cy,4,{f:'#5d4037',m:'#5d4037'});
 const Lr=R1+34;const [bx,by]=P(Lr,0),[ax,ay]=P(Lr,d);
 s+=L(cx,cy,bx,by,'#1565c0',2.6)+L(cx,cy,ax,ay,'#c62828',2.6);
 /* cung đánh dấu góc */
 const r0=34;if(d>0){const [x0,y0]=P(r0,0),[x1,y1]=P(r0,d);s+=PA(`M${f(x0)} ${f(y0)} A${r0} ${r0} 0 0 0 ${f(x1)} ${f(y1)}`,{m:'#2e7d32',w:2})}
 const [lx,ly]=P(Lr+14,d);s+=TX(lx,ly+5,A,{b:1,c:17,m:'#c62828'})+TX(bx+12,by+6,B,{b:1,c:17,m:'#1565c0'})+TX(cx,cy+22,O,{b:1,c:17});
 return SVG(460,250,s)});

/* ---------- 2) Bàn tính hàng – lớp ---------- */
DK('th4_bantinh',p=>{const n=int(p[0],0,999999999);if(isNaN(n))return '';const an=p[1]==='an';const k=n>=1e6?9:6;
 const ds=String(n).padStart(k,'0').split('').map(Number);const cw=44,x0=30,W=x0*2+k*cw,top=20,bot=210;let s='';
 const lop=k===9?['Lớp triệu','Lớp nghìn','Lớp đơn vị']:['Lớp nghìn','Lớp đơn vị'];const MC=k===9?['#ef9a9a','#a5d6a7','#90caf9']:['#a5d6a7','#90caf9'];const MV=k===9?['#c62828','#2e7d32','#1565c0']:['#2e7d32','#1565c0'];
 const HG=['trăm','chục','đơn vị'];
 for(let i=0;i<k;i++){const x=x0+cw*i+cw/2,g=Math.floor(i/3);s+=L(x,top,x,bot,'#8d6e63',3);
  for(let j=0;j<ds[i];j++){const y=bot-10-j*17;s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="16" ry="7.5" fill="${MC[g]}" stroke="${MV[g]}" stroke-width="1.3"/>`}}
 s+=R(x0-8,bot,k*cw+16,62,{f:'#efebe9',m:'#8d6e63',r:6,w:1.6});
 for(let g=0;g<k/3;g++){const xa=x0+g*3*cw;if(g)s+=L(xa,bot,xa,bot+62,'#8d6e63',1.4);s+=TX(xa+1.5*cw,bot+20,lop[g],{c:13,b:1,m:MV[g]});
  for(let j=0;j<3;j++){const xx=xa+j*cw+cw/2;s+=TX(xx,bot+40,HG[j],{c:10,m:'#5d4037'});}}
 const y2=bot+92;s+=an?HOI(W/2,y2-6,120,30):R(W/2-80,y2-22,160,32,{f:'#fff',m:'#90a4ae',r:6})+TX(W/2,y2,so(n),{c:19,b:1});
 return SVG(W,y2+18,s)});

/* ---------- 3) Bảng hàng và lớp ---------- */
DK('th4_hang',p=>{const n=int(p[0],0,999999999);if(isNaN(n))return '';const q=p[1]===undefined||p[1]===''?-1:int(p[1],0,8);
 const k=n>=1e6?9:6;const ds=String(n).padStart(k,'0').split('');const nd=String(n).length;
 const H=['Hàng trăm triệu','Hàng chục triệu','Hàng triệu','Hàng trăm nghìn','Hàng chục nghìn','Hàng nghìn','Hàng trăm','Hàng chục','Hàng đơn vị'].slice(9-k);
 const lop=k===9?['Lớp triệu','Lớp nghìn','Lớp đơn vị']:['Lớp nghìn','Lớp đơn vị'];const cw=62,x0=12,W=x0*2+k*cw;let s='';
 const y0=12,h1=28,h2=46,h3=40;
 for(let g=0;g<k/3;g++){s+=R(x0+g*3*cw,y0,3*cw,h1,{f:MAU[[0,1,2][g+(k===9?0:1)]],m:'#90a4ae'})+TX(x0+g*3*cw+1.5*cw,y0+19,lop[g],{b:1,c:14})}
 for(let i=0;i<k;i++){const x=x0+i*cw;s+=R(x,y0+h1,cw,h2,{f:'#fffde7',m:'#90a4ae'});const w=H[i].split(' ');const l1=w.slice(0,2).join(' '),l2=w.slice(2).join(' ');s+=TX(x+cw/2,y0+h1+19,l1,{c:11})+TX(x+cw/2,y0+h1+35,l2,{c:11});
  s+=R(x,y0+h1+h2,cw,h3,{f:'#fff',m:'#90a4ae'});const pos=k-1-i;if(pos===q)s+=HOI(x+cw/2,y0+h1+h2+20,30,26);else if(pos<nd)s+=TX(x+cw/2,y0+h1+h2+27,ds[i],{c:20,b:1})}
 return SVG(W,y0+h1+h2+h3+12,s)});

/* ---------- 4) Sơ đồ tổng – hiệu ---------- */
DK('th4_tonghieu',p=>{const T1=p[0]||'Số lớn',T2=p[1]||'Số bé',a=+p[2],b=+p[3];if(!(a>0&&b>0&&a>=b))return '';const nt=p[4]||'?',nh=p[5]||'',nl=p[6]||'',nb=p[7]||'';
 const x0=120,Lmax=330,ua=Lmax,ub=Math.max(40,Math.min(Lmax-30,Lmax*b/a));const dt=nl?36:0,y1=60+dt,y2=130+dt;let s='';
 s+=TX(x0-12,y1+5,T1+':',{a:'end',b:1})+TX(x0-12,y2+5,T2+':',{a:'end',b:1});
 const bar=(y,w)=>L(x0,y,x0+w,y,'#1565c0',3)+L(x0,y-8,x0,y+8,'#1565c0',2)+L(x0+w,y-8,x0+w,y+8,'#1565c0',2);
 s+=bar(y1,ua)+bar(y2,ub);
 /* phần bằng nhau ở hàng trên: vạch tại ub */
 s+=L(x0+ub,y1-8,x0+ub,y1+8,'#1565c0',2)+L(x0+ub,y1+10,x0+ub,y2-10,'#90a4ae',1,1);
 if(ua-ub>4){s+=NGN(x0+ub,x0+ua,y1-14,true,'#ef6c00')+NH(x0+(ub+ua)/2,y1-26,nh,{c:14})}
 if(nl)s+=NGN(x0,x0+ua,y1-50,true,'#5c6bc0')+NH(x0+ua/2,y1-64,nl,{c:14});if(nb)s+=NH(x0+ub/2,y2+28,nb,{c:14});
 s+=NGD(x0+ua+16,y1-6,y2+6,'#5c6bc0')+NH(x0+ua+30,(y1+y2)/2+5,nt,{a:'start',c:15});
 return SVG(x0+ua+140,y2+48,s)});

/* ---------- 5) Tóm tắt sơ đồ đoạn thẳng 2–4 hàng ---------- */
DK('th4_sd3',p=>{const rows=String(p[0]||'').split(';').map(r=>r.split(','));if(rows.length<2||rows.length>4)return '';const nt=p[1]||'';
 const V=rows.map(r=>+r[1]);if(V.some(v=>!(v>0)))return '';const M=Math.max(...V),x0=110,LW=320,sc=LW/M,dy=82,y0=46;let s='';
 rows.forEach((r,i)=>{const y=y0+i*dy,w=V[i]*sc;s+=TX(x0-12,y+5,r[0]+':',{a:'end',b:1});
  const ref=r[3]!==undefined&&r[3]!==''?+r[3]:-1;let wv=w;
  if(ref>=0&&ref<rows.length&&ref!==i){const wr=V[ref]*sc;
   if(w>wr){s+=L(x0,y,x0+wr,y,'#1565c0',3)+L(x0+wr,y,x0+w,y,'#ef6c00',3)+L(x0+wr,y-7,x0+wr,y+7,'#1565c0',2)+NGN(x0+wr,x0+w,y-12,true,'#ef6c00')+NH(x0+(wr+w)/2,y-22,r[4]||'',{c:13})}
   else{s+=L(x0,y,x0+w,y,'#1565c0',3)+L(x0+w,y,x0+wr,y,'#90a4ae',1.6,1)+L(x0+wr,y-6,x0+wr,y+6,'#90a4ae',1.4)+NGN(x0+w,x0+wr,y+12,false,'#ef6c00')+NH(x0+(w+wr)/2,y+30,r[4]||'',{c:13})}
   wv=Math.max(w,wr)}
  else s+=L(x0,y,x0+w,y,'#1565c0',3);
  s+=L(x0,y-7,x0,y+7,'#1565c0',2)+L(x0+w,y-7,x0+w,y+7,'#1565c0',2);
  if(r[2])s+=NH(x0+(ref>=0?Math.min(w,V[ref]*sc):w)/2,y-12,r[2],{c:13})});
 const yl=y0+(rows.length-1)*dy;if(nt)s+=NGD(x0+LW+18,y0-8,yl+8)+NH(x0+LW+32,(y0+yl)/2+5,nt,{a:'start'});
 return SVG(x0+LW+120,yl+44,s)});

/* ---------- 6) Các cột số liệu – trung bình cộng ---------- */
DK('th4_tbc',p=>{const dv=p[0]||'';const it=String(p[1]||'').split(',').map(x=>x.split('=')).filter(x=>x.length===2);if(it.length<2||it.length>6)return '';
 const tbm=String(p[2]||'').match(/^tb=(\d+)$/);const tb=tbm?+tbm[1]:NaN;const vs=it.map(x=>x[1].trim()==='?'?NaN:+x[1]);if(vs.every(isNaN))return '';
 const kn=vs.filter(v=>!isNaN(v));if(kn.some(v=>!(v>0)))return '';const M=Math.max(...kn,isNaN(tb)?0:tb);const H=180,y0=30,base=y0+H,cw=70,gap=26,x0=50;const W=x0+it.length*(cw+gap)+30+(isNaN(tb)?0:110);let s='';
 s+=L(x0-10,base,W-14,base,'#455a64',1.8);
 it.forEach((x,i)=>{const X=x0+i*(cw+gap),v=vs[i];if(isNaN(v)){const h=H*0.55;s+=R(X,base-h,cw,h,{f:'#fffde7',m:'#f9a825',d:1,w:1.8})+HOI(X+cw/2,base-h-18)}
  else{const h=Math.max(6,H*v/M);s+=R(X,base-h,cw,h,{f:MAU[i%6],m:VIEN[i%6],w:1.6,r:3})+(isNaN(tb)?TX(X+cw/2,base-h-8,so(v)+(dv?' '+dv:''),{b:1,c:14}):TX(X+cw/2,base-Math.min(h,60)/2+5,so(v)+(dv?' '+dv:''),{b:1,c:14}))}
  s+=TX(X+cw/2,base+20,x[0].trim(),{c:14})});
 if(!isNaN(tb)){const y=base-H*tb/M;s+=L(x0-10,y,W-120,y,'#c62828',1.8,1)+TX(W-114,y+5,'TB = '+so(tb)+(dv?' '+dv:''),{a:'start',c:13,m:'#c62828',b:1})}
 return SVG(W,base+32,s)});

/* ---------- 7) Rút về đơn vị ---------- */
const VAT={
 hop:(x,y)=>R(x-15,y-12,30,24,{f:'#ffccbc',m:'#e64a19',r:3})+L(x,y-12,x,y+12,'#e64a19',1.4)+L(x-15,y-2,x+15,y-2,'#e64a19',1.4),
 tui:(x,y)=>PA(`M${f(x-13)} ${f(y-8)} L${f(x+13)} ${f(y-8)} L${f(x+15)} ${f(y+14)} L${f(x-15)} ${f(y+14)} Z`,{f:'#c5e1a5',m:'#558b2f'})+PA(`M${f(x-6)} ${f(y-8)} Q${f(x)} ${f(y-20)} ${f(x+6)} ${f(y-8)}`,{m:'#558b2f'}),
 can:(x,y)=>R(x-12,y-12,24,26,{f:'#fff59d',m:'#f9a825',r:4})+R(x+2,y-18,8,6,{f:'#ffb300',m:'#f9a825'})+L(x-6,y-12,x-6,y-17,'#f9a825',2),
 xe:(x,y)=>R(x-17,y-12,22,18,{f:'#bbdefb',m:'#1565c0',r:2})+R(x+5,y-6,12,12,{f:'#90caf9',m:'#1565c0',r:2})+C(x-10,y+9,4,{f:'#455a64',m:'#455a64'})+C(x+10,y+9,4,{f:'#455a64',m:'#455a64'}),
 bao:(x,y)=>PA(`M${f(x-12)} ${f(y-12)} Q${f(x)} ${f(y-17)} ${f(x+12)} ${f(y-12)} Q${f(x+16)} ${f(y+2)} ${f(x+12)} ${f(y+15)} Q${f(x)} ${f(y+18)} ${f(x-12)} ${f(y+15)} Q${f(x-16)} ${f(y+2)} ${f(x-12)} ${f(y-12)} Z`,{f:'#f5f5dc',m:'#8d6e63'})+L(x-8,y-12,x+8,y-12,'#8d6e63',2),
 khay:(x,y)=>R(x-17,y-8,34,18,{f:'#d7ccc8',m:'#6d4c41',r:3})+[-9,0,9].map(d=>`<ellipse cx="${f(x+d)}" cy="${f(y)}" rx="4" ry="5" fill="#fff8e1" stroke="#bcaaa4"/>`).join(''),
 chai:(x,y)=>R(x-7,y-6,14,22,{f:'#b2ebf2',m:'#00838f',r:4})+R(x-3,y-15,6,9,{f:'#b2ebf2',m:'#00838f'}),
 thung:(x,y)=>R(x-15,y-13,30,27,{f:'#ffe0b2',m:'#ef6c00',r:2})+L(x-15,y-4,x+15,y-4,'#ef6c00',1)+L(x-15,y+5,x+15,y+5,'#ef6c00',1)};
DK('th4_rutve',p=>{const vf=VAT[p[0]];const n1=int(p[1],1,12),n2=int(p[3],1,12);if(!vf||isNaN(n1)||isNaN(n2))return '';const l1=p[2]||'',l2=p[4]||'?';
 const cw=40,x0=20,W=Math.max(n1,n2)*cw+x0*2+10;let s='';
 for(let i=0;i<n1;i++)s+=vf(x0+cw/2+i*cw,46);s+=NGN(x0+4,x0+n1*cw-4,72,false)+NH(x0+n1*cw/2,96,l1,{b:1});
 for(let i=0;i<n2;i++)s+=vf(x0+cw/2+i*cw,146);s+=NGN(x0+4,x0+n2*cw-4,172,false)+NH(x0+n2*cw/2,196,l2,{b:1});
 return SVG(Math.max(W,180),206,s)});

/* ---------- 8) Hình ghép từ ô vuông trên lưới ---------- */
DK('th4_luoi',p=>{const rows=String(p[0]||'').split(',');if(!rows.length||rows.length>10||rows.some(r=>!/^[01]{1,14}$/.test(r)))return '';const ct=p[1]||'';
 const nc=Math.max(...rows.map(r=>r.length)),nr=rows.length,u=Math.min(34,380/nc),x0=16,y0=14;const W=x0*2+(nc+1)*u,H=y0+(nr+1)*u+(ct?40:14);let s='';
 for(let i=0;i<=nc+1;i++)s+=L(x0+i*u,y0,x0+i*u,y0+(nr+1)*u,'#e0e0e0',1);for(let j=0;j<=nr+1;j++)s+=L(x0,y0+j*u,x0+(nc+1)*u,y0+j*u,'#e0e0e0',1);
 let cnt=0;rows.forEach((r,j)=>r.split('').forEach((c,i)=>{if(c==='1'){cnt++;s+=R(x0+(i+.5)*u,y0+(j+.5)*u,u,u,{f:'#b3e5fc',m:'#0288d1',w:1.2})}}));if(!cnt)return '';
 /* viền ngoài đậm */
 rows.forEach((r,j)=>r.split('').forEach((c,i)=>{if(c!=='1')return;const X=x0+(i+.5)*u,Y=y0+(j+.5)*u;const at=(jj,ii)=>rows[jj]&&rows[jj][ii]==='1';
  if(!at(j-1,i))s+=L(X,Y,X+u,Y,'#01579b',2.4);if(!at(j+1,i))s+=L(X,Y+u,X+u,Y+u,'#01579b',2.4);if(!at(j,i-1))s+=L(X,Y,X,Y+u,'#01579b',2.4);if(!at(j,i+1))s+=L(X+u,Y,X+u,Y+u,'#01579b',2.4)}));
 if(ct)s+=R(x0,H-34,26,22,{f:'#b3e5fc',m:'#0288d1',w:1.2})+TX(x0+34,H-17,ct,{a:'start',c:14});
 return SVG(Math.max(W,ct?260:W),H,s)});

/* ---------- 9) Hình chữ L ---------- */
DK('th4_hinhl',p=>{const a=+p[0],b=+p[1],c=+p[2],d=+p[3],dv=p[4]||'cm',q=p[5]===undefined||p[5]===''?-1:int(p[5],0,5);if(!(a>0&&b>0&&c>0&&d>0&&c<a&&d<b))return '';
 const sc=Math.min(300/a,200/b),A=a*sc,B=b*sc,Cc=c*sc,D=d*sc,x0=70,y0=30;
 const P=[[x0,y0],[x0+A-Cc,y0],[x0+A-Cc,y0+D],[x0+A,y0+D],[x0+A,y0+B],[x0,y0+B]];let s=PG(P,{f:'#c8e6c9',m:'#2e7d32',w:2.2});
 const lb=[[a,'b'],[b,'l'],[c,'tr'],[d,'r1'],[a-c,'t'],[b-d,'r2']];
 const t=(k,v)=>k===q?'?':so(v)+' '+dv;
 s+=NH(x0+A/2,y0+B+24,t(0,a))+NH(x0-10,y0+B/2+5,t(1,b),{a:'end'})+NH(x0+A-Cc/2,y0+D-8,t(2,c))+NH(x0+A-Cc-6,y0+D/2+5,t(3,d),{a:'end'});
 s+=NH(x0+(A-Cc)/2,y0-8,t(4,a-c))+NH(x0+A+8,y0+D+(B-D)/2+5,t(5,b-d),{a:'start'});
 return SVG(x0+A+100,y0+B+40,s)});

/* ---------- 10) Phân số trên hình ---------- */
const hinhPS=(k,m,t,x,y,sz)=>{let s='';const to='#ffab91',vi='#d84315',tr='#fff';
 if(k==='tron'){const r=sz/2,cx=x+r,cy=y+r;if(m===1)return C(cx,cy,r,{f:t?to:tr,m:vi,w:1.8});for(let i=0;i<m;i++){const a0=-Math.PI/2+i*2*Math.PI/m,a1=a0+2*Math.PI/m;s+=PA(`M${f(cx)} ${f(cy)} L${f(cx+r*Math.cos(a0))} ${f(cy+r*Math.sin(a0))} A${f(r)} ${f(r)} 0 0 1 ${f(cx+r*Math.cos(a1))} ${f(cy+r*Math.sin(a1))} Z`,{f:i<t?to:tr,m:vi,w:1.5})}return s}
 if(k==='bang'){const w=sz*2.2,h=sz*0.32,u=w/m;for(let i=0;i<m;i++)s+=R(x+i*u,y+sz/2-h/2,u,h,{f:i<t?to:tr,m:vi,w:1.5});return s}
 /* hcn / vuong: lưới r × c */
 let r=1,c=m;if(k==='vuong'||k==='hcn'){for(let q=Math.floor(Math.sqrt(m));q>=1;q--)if(m%q===0){r=q;c=m/q;break}}
 const w=k==='vuong'?sz:sz*1.5,h=k==='vuong'?sz:sz*0.9,uw=w/c,uh=h/r;for(let j=0;j<r;j++)for(let i=0;i<c;i++){const id=j*c+i;s+=R(x+i*uw,y+j*uh,uw,uh,{f:id<t?to:tr,m:vi,w:1.4})}return s};
DK('th4_ps',p=>{const k=p[0],m=int(p[1],1,16),t=int(p[2],0,48);if(!/^(tron|hcn|bang|vuong)$/.test(k)||isNaN(m)||isNaN(t)||t>3*m)return '';
 const n=Math.max(1,Math.ceil(t/m)),sz=k==='bang'?120:110,ww=k==='bang'?sz*2.2:k==='hcn'?sz*1.5:sz;const gap=26;let s='';const vertical=k==='bang';
 for(let i=0;i<n;i++){const tt=Math.max(0,Math.min(m,t-i*m));s+=vertical?hinhPS(k,m,tt,16,14+i*(sz*0.32+18)-sz/2+sz*0.16,sz):hinhPS(k,m,tt,16+i*(ww+gap),14,sz)}
 return vertical?SVG(ww+32,28+n*(sz*0.32+18),s):SVG(32+n*ww+(n-1)*gap,(k==='hcn'?sz*0.9:sz)+28,s)});

/* ---------- 11) Hai băng giấy phân số ---------- */
const PS=s=>{const m=String(s||'').match(/^(\d+)\/(\d+)$/);return m&&+m[2]>=1&&+m[2]<=36&&+m[1]>=0&&+m[1]<=+m[2]*2?[+m[1],+m[2]]:null};
DK('th4_ps2',p=>{const A=PS(p[0]),B=PS(p[1]),k=p[2]||'ss';if(!A||!B)return '';const x0=96,W0=380,h=34;let s='';
 const bang=(y,t,m,o={})=>{let r='';const u=W0/m,n=Math.max(1,Math.ceil(t/m));for(let z=0;z<n;z++){const yy=y+z*(h+8);for(let i=0;i<m;i++){const id=z*m+i;let fc='#fff';if(o.mau2&&id>=o.mau2[0]&&id<o.mau2[1])fc='#a5d6a7';else if(id<t)fc=o.c||'#ffcc80';r+=R(x0+i*u,yy,u,h,{f:fc,m:'#6d4c41',w:1.4});if(o.gach&&id>=o.gach[0]&&id<o.gach[1])r+=L(x0+i*u+3,yy+h-3,x0+(i+1)*u-3,yy+3,'#c62828',2)}}return [r,n]};
 if(k==='ss'){const [r1,n1]=bang(20,A[0],A[1]),[r2,n2]=bang(40+n1*(h+8),B[0],B[1],{c:'#90caf9'});s+=r1+r2+TX(x0-14,20+h/2+6,A[0]+'/'+A[1],{a:'end',c:17,b:1})+TX(x0-14,40+n1*(h+8)+h/2+6,B[0]+'/'+B[1],{a:'end',c:17,b:1});return SVG(x0+W0+20,60+(n1+n2)*(h+8),s)}
 if(k==='bang'){if(B[1]%A[1]||B[1]>36)return '';const [r1,n1]=bang(30,A[0],A[1]),[r2]=bang(40+n1*(h+8),0,B[1]);s+=r1+r2+TX(x0-14,30+h/2+6,A[0]+'/'+A[1],{a:'end',c:17,b:1})+TX(x0-14,40+n1*(h+8)+h/2+6,'?/'+B[1],{a:'end',c:17,b:1,m:'#e65100'});
  s+=TX(x0,40+(n1+1)*(h+8)+16,'Hai băng giấy dài bằng nhau.',{a:'start',c:13,m:'#455a64'});return SVG(x0+W0+20,60+(n1+1)*(h+8)+14,s)}
 if(k==='cong'&&A[1]===B[1]){const m=A[1];if(A[0]+B[0]>m*2)return '';const [r1,n1]=bang(30,A[0]+B[0],m,{mau2:[A[0],A[0]+B[0]]});s+=r1;
  s+=R(x0,30+n1*(h+8)+6,18,14,{f:'#ffcc80',m:'#6d4c41',w:1})+TX(x0+24,30+n1*(h+8)+18,A[0]+'/'+m,{a:'start',c:15})+R(x0+110,30+n1*(h+8)+6,18,14,{f:'#a5d6a7',m:'#6d4c41',w:1})+TX(x0+134,30+n1*(h+8)+18,B[0]+'/'+m,{a:'start',c:15});
  s+=TX(x0-14,30+h/2+6,'?',{a:'end',c:20,b:1,m:'#e65100'});return SVG(x0+W0+20,60+n1*(h+8)+10,s)}
 if(k==='tru'&&A[1]===B[1]){const m=A[1];if(B[0]>A[0])return '';const [r1,n1]=bang(30,A[0],m,{gach:[A[0]-B[0],A[0]]});s+=r1+TX(x0-14,30+h/2+6,A[0]+'/'+m,{a:'end',c:17,b:1});
  s+=TX(x0,30+n1*(h+8)+20,'Phần gạch chéo: bớt đi '+B[0]+'/'+m+'. Phần còn lại: ?',{a:'start',c:15});return SVG(x0+W0+20,60+n1*(h+8)+10,s)}
 /* khác mẫu: cong / tru → hai băng + băng kết quả chia theo mẫu số chung */
 const g=(a,b)=>b?g(b,a%b):a,M=A[1]*B[1]/g(A[1],B[1]);if(M>24)return '';
 const [r1,n1]=bang(20,A[0],A[1]),[r2,n2]=bang(30+n1*(h+8),B[0],B[1],{c:'#a5d6a7'});const y3=40+(n1+n2)*(h+8);
 s+=r1+r2+TX(x0-14,20+h/2+6,A[0]+'/'+A[1],{a:'end',c:17,b:1})+TX(x0-14,30+n1*(h+8)+h/2+6,B[0]+'/'+B[1],{a:'end',c:17,b:1});
 const u=W0/M;for(let i=0;i<M;i++)s+=R(x0+i*u,y3,u,h,{f:'#fafafa',m:'#90a4ae',w:1.2,d:1});s+=TX(x0-14,y3+h/2+6,k==='tru'?'hiệu ?':'tổng ?',{a:'end',c:14,b:1,m:'#e65100'});
 return SVG(x0+W0+20,y3+h+18,s)});

/* ---------- 12) Tờ tiền ---------- */
const TIEN={1000:['#d7ccc8','#6d4c41'],2000:['#cfd8dc','#455a64'],5000:['#b3e5fc','#0277bd'],10000:['#ffe0b2','#795548'],20000:['#bbdefb','#1565c0'],50000:['#f8bbd0','#ad1457'],100000:['#c8e6c9','#2e7d32'],200000:['#ffccbc','#bf360c'],500000:['#b2ebf2','#00838f']};
DK('th4_tien',p=>{const it=String(p[0]||'').split(',').map(x=>x.split('=')).filter(x=>x.length===2).map(([a,b])=>[+a,int(b,1,9)]);if(!it.length||it.some(([a,b])=>!TIEN[a]||isNaN(b)))return '';
 const tong=it.reduce((s,[a,b])=>s+b,0);if(tong>12)return '';const w=150,h=70,gx=14,gy=16,per=3;let s='',k=0;
 it.forEach(([a,b])=>{for(let i=0;i<b;i++){const X=14+(k%per)*(w+gx),Y=14+Math.floor(k/per)*(h+gy);const [fc,mc]=TIEN[a];
  s+=R(X,Y,w,h,{f:fc,m:mc,r:8,w:1.8})+R(X+6,Y+6,w-12,h-12,{m:mc,r:5,w:.8})+C(X+w-30,Y+h/2,14,{f:'#ffffff',m:mc,w:1})+TX(X+w-30,Y+h/2+5,'VN',{c:10,m:mc,b:1})+TX(X+14,Y+30,so(a),{a:'start',c:19,b:1,m:mc})+TX(X+14,Y+50,'đồng',{a:'start',c:12,m:mc});k++}});
 const rr=Math.ceil(k/per);return SVG(14+Math.min(k,per)*(w+gx),14+rr*(h+gy),s)});

/* ---------- 13) Trục thời gian thế kỉ ---------- */
DK('th4_trucnam',p=>{const y=int(p[0],1,2100);if(isNaN(y))return '';const c=Math.ceil(y/100);const c0=Math.max(1,c-1),c1=c0+2;
 const x0=30,W=480,px=t=>x0+(t-((c0-1)*100+1))*W/300;let s=L(x0-10,70,x0+W+14,70,'#455a64',2)+`<polygon points="${f(x0+W+22)},70 ${f(x0+W+12)},65 ${f(x0+W+12)},75" fill="#455a64"/>`;
 for(let k=0;k<=3;k++){const yy=(c0-1+k)*100+1,X=px(yy);s+=L(X,62,X,78,'#455a64',1.8)+TX(X,98,'Năm '+yy,{c:12})}
 for(let k=0;k<3;k++){const xa=px((c0-1+k)*100+1),xb=px((c0+k)*100+1);s+=R(xa+1,64,xb-xa-2,12,{f:k%2?'#e3f2fd':'#fff3e0',m:'none',w:0});}
 for(let k=0;k<=3;k++){const X=px((c0-1+k)*100+1);s+=L(X,62,X,78,'#455a64',1.8)}
 const X=px(y);s+=C(X,70,6,{f:'#e53935',m:'#b71c1c'})+TX(X,48,'Năm '+y,{b:1,c:15,m:'#b71c1c'});
 const xa=px((c-1)*100+1),xb=px(c*100+1);s+=NGN(xa+2,xb-2,112,false,'#5c6bc0')+TX((xa+xb)/2,138,'thế kỉ ?',{b:1,m:'#e65100'});
 return SVG(x0+W+40,150,s)});

/* ---------- 14) Diện tích hình chữ nhật có cạnh là phân số ---------- */
DK('th4_nhanps',p=>{const A=PS(p[0]),B=PS(p[1]),dv=p[2]||'m';if(!A||!B||A[0]>A[1]||B[0]>B[1]||A[1]>12||B[1]>12||!A[0]||!B[0])return '';
 const S=240,x0=80,y0=20,uw=S/A[1],uh=S/B[1];let s='';
 for(let j=0;j<B[1];j++)for(let i=0;i<A[1];i++){const on=i<A[0]&&(B[1]-1-j)<B[0];s+=R(x0+i*uw,y0+j*uh,uw,uh,{f:on?'#ffcc80':'#fff',m:'#bcaaa4',w:1})}
 s+=R(x0,y0,S,S,{m:'#5d4037',w:2.2});const hy=y0+S-B[0]*uh;s+=R(x0,hy,A[0]*uw,B[0]*uh,{m:'#e65100',w:2.6});
 s+=TX(x0+S/2,y0-6,'1 '+dv,{c:14})+TX(x0+S+10,y0+S/2+5,'1 '+dv,{a:'start',c:14});
 s+=NGN(x0,x0+A[0]*uw,y0+S+10,false,'#e65100')+TX(x0+A[0]*uw/2,y0+S+36,A[0]+'/'+A[1]+' '+dv,{b:1,c:15,m:'#e65100'});
 s+=TX(x0-12,hy+B[0]*uh/2+5,B[0]+'/'+B[1]+' '+dv,{a:'end',b:1,c:15,m:'#e65100'});
 return SVG(x0+S+60,y0+S+50,s)});

/* ---------- 15) Tứ giác trên giấy kẻ ô vuông ---------- */
const MAUHINH={hbh:[[1,0],[5,0],[4,3],[0,3]],hbh2:[[0,0],[3,0],[5,2],[2,2]],thoi:[[0,2],[3,0],[6,2],[3,4]],thoi2:[[0,1],[3,0],[6,1],[3,2]],hcn:[[0,0],[5,0],[5,3],[0,3]],vuong:[[0,0],[3,0],[3,3],[0,3]],thang:[[1,0],[4,0],[5,3],[0,3]],thang2:[[0,0],[2,0],[5,3],[0,3]],tugiac:[[0,1],[3,0],[5,3],[1,4]]};
DK('th4_hinhluoi',p=>{const ds=String(p[0]||'').split(',');if(ds.length<2||ds.length>4||ds.some(d=>!MAUHINH[d]))return '';const u=24,bw=8*u;let s='';const W=ds.length*bw+16,H=6*u+30;
 for(let i=0;i<=W/u;i++)s+=L(8+i*u,8,8+i*u,8+6*u,'#e0e0e0',1);for(let j=0;j<=6;j++)s+=L(8,8+j*u,8+Math.floor(W/u)*u,8+j*u,'#e0e0e0',1);
 ds.forEach((d,i)=>{const P=MAUHINH[d].map(([x,y])=>[8+i*bw+u+x*u,8+u+(4-y)*u]);s+=PG(P,{f:MAU[i%6],m:VIEN[i%6],w:2.2});s+=TX(8+i*bw+3.5*u,8+6*u+20,'ABCD'[i],{b:1,c:17})});
 return SVG(8+Math.floor(W/u)*u+8,H+4,s)});
})();
;
/* ============================================================
   dg_th5.js — BỘ VẼ HÌNH MINH HOẠ TOÁN LỚP 5 (KNTT) – tự vẽ DẠNG hình SGK bằng SVG sơ đồ (không chép ảnh sách)
   Nạp SAU hinhanh.js. Đăng kí qua window.TLGV_DANGKY('th5_…', (p,K)=>'<svg…>').
   Màu nhạt dịu, chữ to. Phần cần tìm là ô '?' (không lộ đáp án). Số thập phân viết dấu phẩy (3,25).
   Danh sách (tham số tuỳ chọn dạng khoá=giá trị, danh sách trong một tham số ngăn bởi '|'):
   - th5_tiaso:<đầu>:<cuối>:<số khoảng 2–20>[:ghi=all|dau|<i>|<j>…][:diem=<Tên>@<giá trị>|…][:hoi=<i>|<j>…][:giua]
        đoạn tia số số thập phân; vạch thứ i (0 = đầu) ghi số; hoi: vạch ghi ô '?'; diem: điểm tô màu có tên (không ghi giá trị);
        giua: vạch giữa (nét đứt) để làm tròn
   - th5_dodai:<số đơn vị lớn>:<số đơn vị nhỏ>:<10|100|1000>:<đv lớn>:<đv nhỏ>[:an]   băng đo: các đoạn "1 m" + đoạn lẻ (đúng tỉ lệ), ngoặc '? m'
   - th5_bangdv:<dd|kl|dt|tt>:<đv từ>:<đv đến>   bảng đơn vị đo, tô đơn vị đã cho (xanh) và đơn vị cần đổi (cam), mũi tên "gấp … lần" từng bước
   - th5_khoilp:<a>x<b>x<c>[|<a>x<b>x<c>…][:nhan]   hình hộp xếp từ các hình lập phương nhỏ (dài a, rộng b, cao c ≤ 8); nhiều hình → A, B, C
   - th5_banhxe:<đường kính>:<đv>:<số vòng|?>[:<nhãn quãng đường>]   bánh xe lăn trên mặt đường, ghi đường kính, quãng đường '?'
   - th5_oluoi:<cột>x<hàng>:<x,y x,y …>[|<đa giác 2>…][:ten=<ABC…>][:cm]   hình vẽ trên giấy kẻ ô vuông (toạ độ ô, gốc dưới trái)
   - th5_hinh:<tgv|thangv|nha|cuaso|vuonghoa>:<số đo…>:<đv>   hình ghép/thực tế có ghi số đo ('?' = cần tìm):
        tgv:<a>:<b>:<đv>  tam giác vuông hai cạnh góc vuông a (ngang), b (đứng)
        thangv:<đáy lớn>:<đáy bé>:<cao>:<đv>  hình thang vuông (cạnh bên trái vuông góc hai đáy)
        nha:<rộng>:<cao tường>:<cao mái>:<đv>  hình chữ nhật + tam giác (mặt trước ngôi nhà)
        cuaso:<rộng>:<cao phần chữ nhật>:<đv>  hình chữ nhật + nửa hình tròn (đường kính = chiều rộng)
        vuonghoa:<cạnh hình vuông>:<đv>  hình vuông, bên trong là hình tròn tiếp xúc 4 cạnh (bồn hoa)
   - th5_haidongho:<h1>:<m1>:<h2>:<m2>[:<nhãn 1>|<nhãn 2>][:an2]   hai đồng hồ (bắt đầu – kết thúc); an2: đồng hồ thứ hai không kim, giờ '?'
   - th5_pt100:<Tên>=<số ô>|<Tên>=<số ô>…[:so]   hình vuông 100 ô, tô các nhóm theo thứ tự, chú giải (so: ghi số ô)
   - th5_be:<dài>:<rộng>:<cao>:<mực nước|0>:<đv>[:an]   bể kính hình hộp có nước (an: mực nước ghi '?')
   - th5_congps:<a>/<b>:<c>/<d>:<cong|tru>   hai băng giấy a/b, c/d và băng chia theo mẫu số chung (chưa tô, ô '?')
   - th5_luoi:<10|100>:<số ô tô>[:<nhãn>]   băng 10 ô (tô nhiều băng nếu > 10, tối đa 30) hoặc hình vuông 100 ô, ô to dễ đếm; nhãn '?' → ô '?'
   - th5_tronps:<mẫu>:<tử>   các hình tròn chia <mẫu> phần bằng nhau, tô <tử> phần (≤ 6 hình) – phân số lớn hơn 1, hỗn số
   ============================================================ */
(function(){
'use strict';
if(typeof window==='undefined'||typeof window.TLGV_DANGKY!=='function')return;
const DK=window.TLGV_DANGKY;
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const f=x=>String(Math.round(x*10)/10);
const SVG=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w)}" height="${Math.ceil(h)}" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" font-family="Arial, sans-serif" font-size="15"><rect width="${Math.ceil(w)}" height="${Math.ceil(h)}" fill="#fff"/>${b}</svg>`;
const TX=(x,y,s,o={})=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||15}" fill="${o.m||'#263238'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic"':''}>${E(s)}</text>`;
const L=(x1,y1,x2,y2,m='#37474f',w=1.6,d)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${m}" stroke-width="${w}"${d?' stroke-dasharray="5 4"':''}/>`;
const R=(x,y,w,h,o={})=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r||0}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const C=(x,y,r,o={})=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const PG=(pts,o={})=>`<polygon points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const PA=(d,o={})=>`<path d="${d}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const HOI=(x,y,w=30,h=26)=>R(x-w/2,y-h/2,w,h,{f:'#fff8d6',m:'#f9a825',r:5,w:1.6,d:1})+TX(x,y+6,'?',{b:1,m:'#e65100',c:17});
const NH=(x,y,s,o={})=>{s=String(s);if(s.trim()==='?')return HOI(x,y-5);return TX(x,y,s,Object.assign({},o,/\?/.test(s)?{m:'#e65100',b:1}:{}))};
const NGN=(x1,x2,y,len,m='#5c6bc0')=>{const d=len?-1:1,h=7,xm=(x1+x2)/2;return `<path d="M${f(x1)} ${f(y-d*h)} Q${f(x1)} ${f(y)} ${f(x1+h)} ${f(y)} L${f(xm-h)} ${f(y)} Q${f(xm)} ${f(y)} ${f(xm)} ${f(y+d*h)} Q${f(xm)} ${f(y)} ${f(xm+h)} ${f(y)} L${f(x2-h)} ${f(y)} Q${f(x2)} ${f(y)} ${f(x2)} ${f(y-d*h)}" fill="none" stroke="${m}" stroke-width="1.6"/>`};
const MUI=(x1,y1,x2,y2,m='#37474f',w=1.8)=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return L(x1,y1,x2-5*Math.cos(a),y2-5*Math.sin(a),m,w)+PG([[x2,y2],[x2-h*Math.cos(a-0.42),y2-h*Math.sin(a-0.42)],[x2-h*Math.cos(a+0.42),y2-h*Math.sin(a+0.42)]],{f:m,m:m,w:1})};
const MAU=['#bbdefb','#ffcdd2','#c8e6c9','#fff9c4','#e1bee7','#ffe0b2'],VIEN=['#1e88e5','#e53935','#43a047','#f9a825','#8e24aa','#fb8c00'];
/* số kiểu VN: 12 345,67 */
const vn=x=>{if(!isFinite(x))return '?';const am=x<0;x=Math.abs(x);let s=String(+x.toFixed(6));let [i,d]=s.split('.');i=i.length>=4?i.replace(/\B(?=(\d{3})+(?!\d))/g,' '):i;return (am?'−':'')+i+(d?','+d:'')};
const num=s=>{const t=String(s==null?'':s).trim().replace(/\s/g,'').replace(',','.');return /^-?\d+(\.\d+)?$/.test(t)?+t:NaN};
const opt=a=>{const o={};a.forEach(x=>{x=String(x||'').trim();if(!x)return;const i=x.indexOf('=');if(i>0)o[x.slice(0,i).trim()]=x.slice(i+1).trim();else o[x]=true});return o};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const lcm=(a,b)=>a/gcd(a,b)*b;

/* ---------- 1) Tia số thập phân ---------- */
DK('th5_tiaso',p=>{const a=num(p[0]),b=num(p[1]),n=Math.round(num(p[2]));if(!isFinite(a)||!isFinite(b)||!(b>a)||!(n>=2&&n<=20))return '';const o=opt(p.slice(3));
 const W=Math.max(420,Math.min(640,n*42+80)),x0=40,x1=W-40,y=90,u=(x1-x0)/n;let s=MUI(x0-14,y,x1+26,y,'#37474f',2);
 const step=(b-a)/n,val=i=>+(a+i*step).toFixed(6);
 let ghi=new Set();if(!o.ghi||o.ghi==='all')for(let i=0;i<=n;i++)ghi.add(i);else if(o.ghi==='dau'){ghi.add(0);ghi.add(n)}else String(o.ghi).split('|').forEach(k=>{const i=Math.round(num(k));if(i>=0&&i<=n)ghi.add(i)});
 const hoi=new Set(String(o.hoi||'').split('|').map(k=>Math.round(num(k))).filter(i=>i>=0&&i<=n));
 for(let i=0;i<=n;i++){const x=x0+i*u,big=i===0||i===n||(n%2===0&&i===n/2&&o.giua);s+=L(x,y-(big?11:8),x,y+(big?11:8),'#37474f',big?2:1.4);
  if(hoi.has(i))s+=HOI(x,y+30);else if(ghi.has(i))s+=TX(x,y+32,vn(val(i)),{c:n>12?12:14})}
 if(o.giua){const xm=x0+n*u/2;s+=L(xm,y-38,xm,y+14,'#ef6c00',1.6,1)+TX(xm,y-42,'điểm chính giữa',{c:12,m:'#ef6c00'})}
 if(o.diem){const ds=String(o.diem).split('|').map(z=>{const k=z.split('@');return {t:k[0],v:num(k[1])}}).filter(d=>d.t&&isFinite(d.v)&&d.v>=a-1e-9&&d.v<=b+1e-9);
  ds.forEach((d,i)=>{const x=x0+(d.v-a)/(b-a)*(x1-x0),c=VIEN[i%6];s+=C(x,y,6,{f:c,m:'#fff',w:1.5})+MUI(x,y-44,x,y-10,c,1.8)+TX(x,y-50,d.t,{b:1,c:17,m:c})})}
 return SVG(W,y+50,s)});

/* ---------- 2) Băng đo: n đơn vị lớn + phần lẻ ---------- */
DK('th5_dodai',p=>{const n=Math.round(num(p[0])),r=Math.round(num(p[1])),m=Math.round(num(p[2]));if(!(n>=0&&n<=9)||!(r>=0&&r<m)||![10,100,1000].includes(m)||(n===0&&r===0))return '';
 const dL=String(p[3]||'m').slice(0,6),dN=String(p[4]||'cm').slice(0,6),an=String(p[5]||'')==='an';
 const tong=n+r/m,uw=Math.min(110,560/Math.max(1,tong+0.3)),x0=30,y=70,h=34;let s='',x=x0;
 for(let i=0;i<n;i++){s+=R(x,y,uw,h,{f:MAU[i%2?0:2],m:'#455a64',w:1.6});s+=TX(x+uw/2,y+h/2+6,'1 '+dL,{b:1,c:14});x+=uw}
 if(r>0){const w=uw*r/m;s+=R(x,y,Math.max(3,w),h,{f:'#ffe0b2',m:'#ef6c00',w:1.8});
  s+=R(x,y,uw,h,{m:'#ef6c00',w:1,d:1});for(let k=1;k<10;k++)s+=L(x+uw*k/10,y+h,x+uw*k/10,y+h-(k===5?12:7),'#ef6c00',1);
  s+=NGN(x,x+Math.max(3,w),y-8,true,'#ef6c00')+TX(x+Math.max(3,w)/2,y-22,vn(r)+' '+dN,{b:1,c:14,m:'#e65100'});x+=Math.max(3,w)}
 const xe=x0+uw*tong;s+=NGN(x0,Math.max(xe,x0+20),y+h+10,false,'#5c6bc0');
 s+=an?HOI((x0+xe)/2,y+h+36,64)+TX((x0+xe)/2+40,y+h+42,dL,{a:'start',c:15,b:1}):TX((x0+xe)/2,y+h+40,(n?vn(n)+' '+dL+(r?' ':''):'')+(r?vn(r)+' '+dN:''),{b:1,c:15});
 return SVG(Math.max(x0+uw*(Math.ceil(tong)+0.3)+30,260),y+h+56,s)});

/* ---------- 3) Bảng đơn vị đo ---------- */
const DV={dd:[['km','hm','dam','m','dm','cm','mm'],[10,10,10,10,10,10]],kl:[['tấn','tạ','yến','kg','hg','dag','g'],[10,10,10,10,10,10]],
 dt:[['km²','ha','m²','dm²','cm²','mm²'],[100,10000,100,100,100]],tt:[['m³','dm³','cm³'],[1000,1000]]};
const TENDV={dd:'Bảng đơn vị đo độ dài',kl:'Bảng đơn vị đo khối lượng',dt:'Bảng đơn vị đo diện tích',tt:'Bảng đơn vị đo thể tích'};
DK('th5_bangdv',p=>{const g=DV[p[0]];if(!g)return '';const [ds,hs]=g,i1=ds.indexOf(p[1]),i2=ds.indexOf(p[2]);if(i1<0||i2<0)return '';
 const n=ds.length,cw=p[0]==='tt'?120:n>6?78:92,x0=20,y=48,h=40;let s=TX(x0+n*cw/2,24,TENDV[p[0]],{b:1,c:16});
 ds.forEach((d,i)=>{const on=i===i1?0:i===i2?5:-1;s+=R(x0+i*cw,y,cw,h,{f:on===0?'#bbdefb':on===5?'#ffe0b2':'#fafafa',m:on===0?'#1e88e5':on===5?'#fb8c00':'#90a4ae',w:on>=0?2.4:1.4});s+=TX(x0+i*cw+cw/2,y+h/2+6,d,{b:1,c:16})});
 if(i1!==i2){const lo=Math.min(i1,i2),hi=Math.max(i1,i2),xuong=i2>i1;
  for(let i=lo;i<hi;i++){const xa=x0+i*cw+cw/2,xb=x0+(i+1)*cw+cw/2,yy=y+h+22;
   s+=xuong?MUI(xa+10,yy,xb-10,yy,'#2e7d32'):MUI(xb-10,yy,xa+10,yy,'#c62828');
   s+=TX((xa+xb)/2,yy+20,(xuong?'× ':': ')+vn(hs[i]),{c:13,b:1,m:xuong?'#2e7d32':'#c62828'})}
  s+=TX(x0+n*cw/2,y+h+70,xuong?'Đổi từ đơn vị lớn sang đơn vị bé: nhân':'Đổi từ đơn vị bé sang đơn vị lớn: chia',{c:13,m:'#455a64'})}
 if(p[0]==='tt')s+=TX(x0+n*cw/2,y+h+(i1!==i2?90:30),'1 dm³ = 1 lít',{c:13,m:'#455a64',i:1});
 return SVG(x0*2+n*cw,y+h+(i1!==i2?100:44),s)});

/* ---------- 4) Hình xếp từ các hình lập phương nhỏ ---------- */
const khoi=(a,b,c,X,Y,u,col)=>{/* gốc (X,Y) = góc trước-dưới-trái; chiếu xiên: sâu = (0.5u·cos45, −0.5u·sin45) */
 const dx=u*0.45,dy=-u*0.38;let s='';const P=(i,j,k)=>[X+i*u+j*dx,Y-k*u+j*dy];
 /* vẽ từ sau ra trước, dưới lên trên */
 for(let j=b-1;j>=0;j--)for(let k=0;k<c;k++)for(let i=0;i<a;i++){
  const top=k===c-1,right=i===a-1,front=j===0;
  if(top){const q=[P(i,j,k+1),P(i+1,j,k+1),P(i+1,j+1,k+1),P(i,j+1,k+1)];s+=PG(q,{f:col[0],m:'#37474f',w:1.1})}
  if(right){const q=[P(i+1,j,k),P(i+1,j+1,k),P(i+1,j+1,k+1),P(i+1,j,k+1)];s+=PG(q,{f:col[2],m:'#37474f',w:1.1})}
  if(front){const q=[P(i,j,k),P(i+1,j,k),P(i+1,j,k+1),P(i,j,k+1)];s+=PG(q,{f:col[1],m:'#37474f',w:1.1})}}
 return s};
const KMAU=[['#e3f2fd','#90caf9','#64b5f6'],['#fff8e1','#ffe082','#ffca28'],['#e8f5e9','#a5d6a7','#81c784'],['#fce4ec','#f48fb1','#f06292']];
DK('th5_khoilp',p=>{const ds=String(p[0]||'').split('|').map(z=>z.split('x').map(v=>Math.round(num(v)))).filter(d=>d.length===3&&d.every(v=>v>=1&&v<=8));if(!ds.length||ds.length>4)return '';
 const nhan=String(p[1]||'')==='nhan';const mx=Math.max(...ds.map(d=>d[0]+d[1]*0.45)),u=Math.max(16,Math.min(34,(ds.length>1?220:420)/mx,170/Math.max(...ds.map(d=>d[2]+d[1]*0.38))));
 let s='',x=nhan?80:24;const Hh=Math.max(...ds.map(d=>d[2]*u+d[1]*u*0.38))+(ds.length>1?60:nhan?50:24);
 ds.forEach((d,i)=>{const w=d[0]*u+d[1]*u*0.45,Y=Hh-(ds.length>1?36:nhan?30:12);s+=khoi(d[0],d[1],d[2],x,Y,u,KMAU[i%4]);
  if(ds.length>1)s+=TX(x+w/2,Hh-8,'Hình '+'ABCD'[i],{b:1,c:15});
  if(nhan){s+=TX(x+d[0]*u/2,Y+20,d[0]+' hình',{c:12,m:'#455a64'});s+=TX(x+d[0]*u+d[1]*u*0.45/2+18,Y-6+d[1]*u*-0.19,d[1]+' hình',{c:12,m:'#455a64',a:'start'});s+=TX(x-6,Y-d[2]*u/2,d[2]+' hình',{c:12,m:'#455a64',a:'end'})}
  x+=w+(nhan?70:40)});
 return SVG(x+(nhan?40:0),Hh+4,s)});

/* ---------- 5) Bánh xe lăn ---------- */
DK('th5_banhxe',p=>{const d=String(p[0]||'').trim(),dv=String(p[1]||'m').slice(0,4),n=String(p[2]||'').trim(),nl=String(p[3]||'? '+dv);if(!d||!n)return '';
 const r=48,y=110,x0=70;let s=L(10,y+r,600,y+r,'#6d4c41',3);for(let x=14;x<600;x+=22)s+=L(x,y+r+3,x-8,y+r+11,'#8d6e63',1.2);
 const banh=(cx,op)=>`<g opacity="${op}">`+C(cx,y,r,{f:'#eceff1',m:'#37474f',w:5})+C(cx,y,r-10,{m:'#78909c',w:1.5})+[0,60,120].map(a=>L(cx+(r-10)*Math.cos(a*Math.PI/180),y+(r-10)*Math.sin(a*Math.PI/180),cx-(r-10)*Math.cos(a*Math.PI/180),y-(r-10)*Math.sin(a*Math.PI/180),'#90a4ae',1.5)).join('')+C(cx,y,5,{f:'#37474f',m:'#37474f'})+'</g>';
 const x1=520;s+=banh(x1,0.35)+banh(x0,1);
 s+=L(x0-r,y,x0+r,y,'#e53935',2.4)+R(x0-34,y+8,68,22,{f:'#fff',m:'#e53935',r:4,w:1.2})+TX(x0,y+24,d+' '+dv,{b:1,c:14,m:'#c62828'});
 s+=MUI(x0+r+16,y-r-18,x1-r-16,y-r-18,'#1e88e5',2)+TX((x0+x1)/2,y-r-28,'lăn '+(n==='?'?'? vòng':n+' vòng'),{b:1,c:15,m:/\?/.test(n)?'#e65100':'#1565c0'});
 s+=L(x0,y+r+18,x0,y+r+34,'#5c6bc0',1.5)+L(x1,y+r+18,x1,y+r+34,'#5c6bc0',1.5)+NGN(x0,x1,y+r+26,false);s+=NH((x0+x1)/2,y+r+58,nl,{b:1,c:15});
 return SVG(610,y+r+72,s)});

/* ---------- 6) Hình trên giấy kẻ ô vuông ---------- */
DK('th5_oluoi',p=>{const m=String(p[0]||'').match(/^(\d+)x(\d+)$/);if(!m)return '';const nc=+m[1],nh=+m[2];if(nc<2||nc>20||nh<2||nh>14)return '';const o=opt(p.slice(2));
 const u=Math.min(30,520/nc),x0=20,y0=20;let s='';for(let i=0;i<=nc;i++)s+=L(x0+i*u,y0,x0+i*u,y0+nh*u,'#cfd8dc',1);for(let j=0;j<=nh;j++)s+=L(x0,y0+j*u,x0+nc*u,y0+j*u,'#cfd8dc',1);
 const polys=String(p[1]||'').split('|').map(z=>z.trim().split(/\s+/).map(q=>q.split(',').map(Number))).filter(P=>P.length>=3&&P.every(q=>q.length===2&&q.every(v=>isFinite(v))&&q[0]>=0&&q[0]<=nc&&q[1]>=0&&q[1]<=nh));if(!polys.length)return '';
 const X=q=>[x0+q[0]*u,y0+(nh-q[1])*u];polys.forEach((P,i)=>{s+=PG(P.map(X),{f:MAU[(i+2)%6],m:VIEN[(i+2)%6],w:2.4})});
 if(o.ten){const P=polys[0],cx=P.reduce((a,q)=>a+q[0],0)/P.length,cy=P.reduce((a,q)=>a+q[1],0)/P.length;String(o.ten).split('').slice(0,P.length).forEach((t,i)=>{const [x,y]=X(P[i]);const dx=P[i][0]-cx,dy=-(P[i][1]-cy),l=Math.hypot(dx,dy)||1;s+=TX(x+dx/l*14,y+dy/l*14+5,t,{b:1,c:15,i:1})})}
 if(o.cm){s+=L(x0,y0+nh*u+14,x0+u,y0+nh*u+14,'#37474f',2)+L(x0,y0+nh*u+9,x0,y0+nh*u+19)+L(x0+u,y0+nh*u+9,x0+u,y0+nh*u+19)+TX(x0+u+6,y0+nh*u+19,'1 cm',{a:'start',c:13})}
 return SVG(x0*2+nc*u,y0+nh*u+(o.cm?30:20),s)});

/* ---------- 7) Hình ghép / hình thực tế có số đo ---------- */
const LB=(x,y,s,o={})=>{s=String(s);return s.trim()==='?'?HOI(x,y-5):NH(x,y,s,Object.assign({b:1,c:14},o))};
DK('th5_hinh',p=>{const k=p[0];const dv=x=>x;
 if(k==='tgv'){const a=num(p[1]),b=num(p[2]),d=String(p[3]||'cm');if(!(a>0&&b>0))return '';const sc=Math.min(260/a,170/b),W=a*sc,H=b*sc,x0=60,y0=20;
  let s=PG([[x0,y0],[x0,y0+H],[x0+W,y0+H]],{f:'#c8e6c9',m:'#2e7d32',w:2.2})+PA(`M${f(x0)} ${f(y0+H-14)} L${f(x0+14)} ${f(y0+H-14)} L${f(x0+14)} ${f(y0+H)}`,{m:'#2e7d32',w:1.4});
  s+=LB(x0+W/2,y0+H+24,p[4]!=null&&p[4]!==''?p[4]:vn(a)+' '+d)+LB(x0-8,y0+H/2+5,p[5]!=null&&p[5]!==''?p[5]:vn(b)+' '+d,{a:'end'});return SVG(x0+W+40,y0+H+40,s)}
 if(k==='thangv'){const a=num(p[1]),b=num(p[2]),h=num(p[3]),d=String(p[4]||'m');if(!(a>0&&b>0&&h>0&&b<a))return '';const sc=Math.min(300/a,170/h,2000),W=a*sc,Wb=b*sc,H=Math.max(40,h*sc),x0=70,y0=30;
  let s=PG([[x0,y0],[x0+Wb,y0],[x0+W,y0+H],[x0,y0+H]],{f:'#fff9c4',m:'#f9a825',w:2.2})+PA(`M${f(x0)} ${f(y0+H-14)} L${f(x0+14)} ${f(y0+H-14)} L${f(x0+14)} ${f(y0+H)}`,{m:'#f57f17',w:1.4})+PA(`M${f(x0)} ${f(y0+14)} L${f(x0+14)} ${f(y0+14)} L${f(x0+14)} ${f(y0)}`,{m:'#f57f17',w:1.4});
  s+=LB(x0+Wb/2,y0-10,vn(b)+' '+d)+LB(x0+W/2,y0+H+24,vn(a)+' '+d)+LB(x0-8,y0+H/2+5,vn(h)+' '+d,{a:'end'});return SVG(x0+W+40,y0+H+40,s)}
 if(k==='nha'){const a=num(p[1]),h=num(p[2]),m=num(p[3]),d=String(p[4]||'m');if(!(a>0&&h>0&&m>0))return '';const sc=Math.min(240/a,200/(h+m)),W=a*sc,H=h*sc,M=m*sc,x0=70,y0=20+M;
  let s=PG([[x0,y0],[x0+W/2,y0-M],[x0+W,y0]],{f:'#ffcdd2',m:'#c62828',w:2.2})+R(x0,y0,W,H,{f:'#bbdefb',m:'#1565c0',w:2.2})+L(x0+W/2,y0-M,x0+W/2,y0,'#c62828',1.4,1);
  s+=LB(x0+W/2,y0+H+24,vn(a)+' '+d)+LB(x0-8,y0+H/2+5,vn(h)+' '+d,{a:'end'})+LB(x0+W/2+8,y0-M/2+5,vn(m)+' '+d,{a:'start',c:13});return SVG(x0+W+60,y0+H+40,s)}
 if(k==='cuaso'){const a=num(p[1]),h=num(p[2]),d=String(p[3]||'m');if(!(a>0&&h>0))return '';const sc=Math.min(220/a,180/(h+a/2)),W=a*sc,H=h*sc,r=W/2,x0=80,y0=20+r;
  let s=PA(`M${f(x0)} ${f(y0)} A${f(r)} ${f(r)} 0 0 1 ${f(x0+W)} ${f(y0)} Z`,{f:'#e1bee7',m:'#6a1b9a',w:2.2})+R(x0,y0,W,H,{f:'#bbdefb',m:'#1565c0',w:2.2})+L(x0,y0,x0+W,y0,'#6a1b9a',1.4,1);
  s+=LB(x0+W/2,y0+H+24,vn(a)+' '+d)+LB(x0-8,y0+H/2+5,vn(h)+' '+d,{a:'end'});return SVG(x0+W+40,y0+H+40,s)}
 if(k==='vuonghoa'){const a=num(p[1]),d=String(p[2]||'m');if(!(a>0))return '';const W=200,x0=60,y0=20;
  let s=R(x0,y0,W,W,{f:'#c8e6c9',m:'#2e7d32',w:2.2})+C(x0+W/2,y0+W/2,W/2,{f:'#f8bbd0',m:'#ad1457',w:2});for(let i=0;i<6;i++){const g=i*Math.PI/3;s+=C(x0+W/2+40*Math.cos(g),y0+W/2+40*Math.sin(g),9,{f:'#fff59d',m:'#f9a825',w:1})}
  s+=LB(x0+W/2,y0+W+24,vn(a)+' '+d)+TX(x0+W/2,y0+W/2+5,'bồn hoa',{c:13,m:'#880e4f',b:1});return SVG(x0+W+40,y0+W+40,s)}
 return ''});

/* ---------- 8) Hai đồng hồ ---------- */
const dongho=(cx,cy,r,h,m,kim)=>{let s=C(cx,cy,r,{f:'#fffde7',m:'#5d4037',w:3.5});
 for(let i=0;i<60;i++){const a=i*6*Math.PI/180,l=i%5?4:9;s+=L(cx+(r-3)*Math.sin(a),cy-(r-3)*Math.cos(a),cx+(r-3-l)*Math.sin(a),cy-(r-3-l)*Math.cos(a),'#5d4037',i%5?0.8:1.8)}
 for(let k=1;k<=12;k++){const a=k*30*Math.PI/180;s+=TX(cx+(r-22)*Math.sin(a),cy-(r-22)*Math.cos(a)+5,String(k),{c:14,b:1})}
 if(kim){const am=m*6,ah=(h%12)*30+m*0.5,P=(l,g)=>[cx+l*Math.sin(g*Math.PI/180),cy-l*Math.cos(g*Math.PI/180)];const [hx,hy]=P(r*0.48,ah),[mx,my]=P(r*0.7,am);s+=L(cx,cy,hx,hy,'#c62828',5)+L(cx,cy,mx,my,'#1565c0',3)}
 return s+C(cx,cy,4,{f:'#333',m:'#333'})};
const gio=(h,m)=>h+' giờ'+(m?' '+String(m).padStart(2,'0')+' phút':'');
DK('th5_haidongho',p=>{const h1=Math.round(num(p[0])),m1=Math.round(num(p[1])),h2=Math.round(num(p[2])),m2=Math.round(num(p[3]));if(![h1,h2].every(h=>h>=0&&h<=23)||![m1,m2].every(m=>m>=0&&m<=59))return '';
 const o=opt(p.slice(5)),nl=String(p[4]||'Bắt đầu|Kết thúc').split('|');const an2=!!o.an2,r=70,y=100;
 let s=dongho(100,y,r,h1,m1,1)+dongho(380,y,r,h2,m2,!an2);
 s+=TX(100,y+r+24,nl[0]||'',{c:14,m:'#455a64'})+TX(100,y+r+46,gio(h1,m1),{b:1,c:16})+TX(380,y+r+24,nl[1]||'',{c:14,m:'#455a64'});
 s+=an2?HOI(380,y+r+42,60)+TX(380,y,'?',{c:40,b:1,m:'#e65100'}):TX(380,y+r+46,gio(h2,m2),{b:1,c:16});
 s+=MUI(190,y,290,y,'#2e7d32',2.4)+(an2?'':TX(240,y-14,'? giờ ? phút',{c:13,b:1,m:'#e65100'}));
 return SVG(480,y+r+60,s)});

/* ---------- 9) Hình vuông 100 ô ---------- */
DK('th5_pt100',p=>{const ds=String(p[0]||'').split('|').map(z=>{const i=z.lastIndexOf('=');return {t:z.slice(0,i).trim(),n:Math.round(num(z.slice(i+1)))}}).filter(d=>d.t&&d.n>=0);
 const tong=ds.reduce((a,d)=>a+d.n,0);if(!ds.length||ds.length>5||tong>100)return '';const so=String(p[1]||'')==='so';
 const u=24,x0=20,y0=20;let s='',k=0;const col=new Array(100).fill(-1);ds.forEach((d,i)=>{for(let j=0;j<d.n;j++)col[k++]=i});
 for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;s+=R(x0+c*u,y0+r*u,u,u,{f:col[i]<0?'#fff':MAU[col[i]],m:'#b0bec5',w:1})}
 s+=R(x0,y0,10*u,10*u,{m:'#37474f',w:2});
 ds.forEach((d,i)=>{const y=y0+16+i*34;s+=R(x0+10*u+24,y-14,24,20,{f:MAU[i],m:VIEN[i],w:1.6})+TX(x0+10*u+56,y+2,d.t+(so?': '+d.n+' ô':''),{a:'start',c:14})});
 if(tong<100){const y=y0+16+ds.length*34;s+=R(x0+10*u+24,y-14,24,20,{f:'#fff',m:'#90a4ae',w:1.6})+TX(x0+10*u+56,y+2,'Ô không tô',{a:'start',c:14,m:'#78909c'})}
 return SVG(x0+10*u+240,y0+10*u+24,s)});

/* ---------- 10) Bể kính hình hộp có nước ---------- */
DK('th5_be',p=>{const a=num(p[0]),b=num(p[1]),c=num(p[2]),w=num(p[3]),d=String(p[4]||'dm');if(!(a>0&&b>0&&c>0&&w>=0&&w<=c))return '';const an=String(p[5]||'')==='an';
 const sc=Math.min(300/(a+b*0.5),170/(c+b*0.4)),A=a*sc,Bx=b*sc*0.5,By=b*sc*0.4,Cc=c*sc,Ww=w*sc,x0=60,y0=30+By;
 const F=[[x0,y0+Cc],[x0+A,y0+Cc],[x0+A,y0],[x0,y0]],T=(x,y)=>[x+Bx,y-By];let s='';
 if(w>0){s+=PG([[x0,y0+Cc],[x0+A,y0+Cc],T(x0+A,y0+Cc),T(x0+A,y0+Cc-Ww),T(x0,y0+Cc-Ww),[x0,y0+Cc-Ww]],{f:'#b3e5fc',m:'none',w:0});
  s+=PG([[x0,y0+Cc-Ww],[x0+A,y0+Cc-Ww],T(x0+A,y0+Cc-Ww),T(x0,y0+Cc-Ww)],{f:'#81d4fa',m:'#0288d1',w:1.2})}
 s+=L(...T(x0,y0+Cc),...T(x0,y0),'#78909c',1.3,1)+L(x0,y0+Cc,...T(x0,y0+Cc),'#78909c',1.3,1)+L(...T(x0,y0+Cc),...T(x0+A,y0+Cc),'#78909c',1.3,1);
 s+=PG(F,{m:'#37474f',w:2})+PG([[x0,y0],T(x0,y0),T(x0+A,y0),[x0+A,y0]],{m:'#37474f',w:2})+PG([[x0+A,y0],T(x0+A,y0),T(x0+A,y0+Cc),[x0+A,y0+Cc]],{m:'#37474f',w:2});
 s+=LB(x0+A/2,y0+Cc+24,vn(a)+' '+d)+LB(x0+A+Bx/2+14,y0+Cc-By/2+10,vn(b)+' '+d,{a:'start'})+LB(x0-10,y0+Cc/2+5,vn(c)+' '+d,{a:'end'});
 if(w>0){const xr=x0+A+Bx+16;s+=L(xr,y0+Cc-By,xr,y0+Cc-By-Ww,'#0277bd',1.6)+L(xr-5,y0+Cc-By,xr+5,y0+Cc-By,'#0277bd',1.6)+L(xr-5,y0+Cc-By-Ww,xr+5,y0+Cc-By-Ww,'#0277bd',1.6);
  s+=an?HOI(xr+28,y0+Cc-By-Ww/2+5,40):TX(xr+8,y0+Cc-By-Ww/2+5,'nước '+vn(w)+' '+d,{a:'start',c:13,b:1,m:'#0277bd'})}
 return SVG(x0+A+Bx+(w>0?130:90),y0+Cc+40,s)});

/* ---------- 11) Cộng, trừ phân số khác mẫu trên băng giấy ---------- */
DK('th5_congps',p=>{const A=String(p[0]||'').match(/^(\d+)\/(\d+)$/),B=String(p[1]||'').match(/^(\d+)\/(\d+)$/),k=p[2];if(!A||!B||!/^(cong|tru)$/.test(k))return '';
 const a=+A[1],b=+A[2],c=+B[1],d=+B[2];if(!(b>=2&&b<=12&&d>=2&&d<=12&&a<=b&&c<=d&&a>=1&&c>=1))return '';const m=lcm(b,d);if(m>36)return '';
 const W=420,x0=96,h=30;let s='';const bang=(y,mau,t,fc,vc,nhan)=>{let z='';for(let i=0;i<mau;i++)z+=R(x0+i*W/mau,y,W/mau,h,{f:i<t?fc:'#fff',m:vc,w:1.3});return z+R(x0,y,W,h,{m:'#37474f',w:2})+TX(x0-10,y+h/2+6,nhan,{a:'end',b:1,c:15})};
 s+=bang(20,b,a,MAU[0],VIEN[0],a+'/'+b)+bang(70,d,c,MAU[1],VIEN[1],c+'/'+d);
 s+=bang(130,m,0,'#fff','#90a4ae','');s+=TX(x0-10,130+h/2+6,'?',{a:'end',b:1,c:18,m:'#e65100'});
 s+=TX(x0+W/2,186,(k==='cong'?a+'/'+b+' + '+c+'/'+d:a+'/'+b+' − '+c+'/'+d)+' = ? (băng dưới chia '+m+' phần bằng nhau)',{c:14,m:'#455a64'});
 return SVG(x0+W+30,200,s)});
/* ---------- 12) Phân số lớn hơn 1 trên các hình tròn (hỗn số) ---------- */
DK('th5_tronps',p=>{const m=Math.round(num(p[0])),t=Math.round(num(p[1]));if(!(m>=2&&m<=12&&t>=1))return '';const n=Math.ceil(t/m);if(n>6)return '';
 const R=46,gap=22,W=n*(2*R+gap)+20;let s='';
 for(let k=0;k<n;k++){const cx=10+R+gap/2+k*(2*R+gap),cy=R+16,fill=Math.min(m,t-k*m);
  for(let i=0;i<m;i++){const a0=-Math.PI/2+i*2*Math.PI/m,a1=a0+2*Math.PI/m;s+=`<path d="M${f(cx)} ${f(cy)} L${f(cx+R*Math.cos(a0))} ${f(cy+R*Math.sin(a0))} A${R} ${R} 0 0 1 ${f(cx+R*Math.cos(a1))} ${f(cy+R*Math.sin(a1))} Z" fill="${i<fill?'#90caf9':'#fff'}" stroke="#546e7a" stroke-width="1.2"/>`}
  s+=C(cx,cy,R,{m:'#37474f',w:2})}
 s+=TX(Math.max(W,330)/2,2*R+44,'Mỗi hình tròn được chia thành '+m+' phần bằng nhau',{c:13,m:'#455a64'});
 return SVG(Math.max(W,330),2*R+56,s)});
/* ---------- 13) Lưới 10 ô / 100 ô (to, dễ đếm) ---------- */
DK('th5_luoi',p=>{const m=Math.round(num(p[0])),t=Math.round(num(p[1]));if(![10,100].includes(m)||!(t>=0)||t>(m===10?30:100))return '';const nhan=String(p[2]||'');let s='';
 if(m===100){const u=26,x0=20,y0=16;for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;s+=R(x0+c*u,y0+r*u,u,u,{f:i<t?'#90caf9':'#fff',m:'#90a4ae',w:1})}s+=R(x0,y0,10*u,10*u,{m:'#37474f',w:2.2});
  if(nhan)s+=NH(x0+5*u,y0+10*u+28,nhan,{b:1,c:15});return SVG(x0*2+10*u,y0+10*u+(nhan?44:16),s)}
 const n=Math.max(1,Math.ceil(t/10)),u=44,x0=20,y0=16;for(let k=0;k<n;k++)for(let i=0;i<10;i++)s+=R(x0+i*u,y0+k*(u+12),u,u,{f:k*10+i<t?'#a5d6a7':'#fff',m:'#78909c',w:1.2});
 for(let k=0;k<n;k++)s+=R(x0,y0+k*(u+12),10*u,u,{m:'#37474f',w:2.2});if(nhan)s+=NH(x0+5*u,y0+n*(u+12)+22,nhan,{b:1,c:15});
 return SVG(x0*2+10*u,y0+n*(u+12)+(nhan?38:6),s)});
})();
;
/* ============================================================
   dg_th6.js — BỘ VẼ HÌNH MINH HOẠ TOÁN LỚP 6 (KNTT) – tự vẽ DẠNG hình SGK bằng SVG sơ đồ (không chép ảnh sách)
   Nạp SAU hinhanh.js + hinhsgk6.js. Đăng kí qua window.TLGV_DANGKY('th6_…', (p,K)=>'<svg…>').
   Nét đen mảnh kiểu THCS, tô nhạt. Phần cần tìm là ô '?' (không lộ đáp án).
   Danh sách:
   - th6_khoi:<h1>,<h2>,…:<sâu>[:<chú thích>]   khối ghép từ các khối lập phương nhỏ (chiếu xiên): cột thứ i cao h_i khối, sâu <sâu> khối
                                                 (mọi h_i = sâu = số cột → hình lập phương a×a×a). ≤ 8 cột, h ≤ 8, sâu ≤ 6
   - th6_thanhgo:<a>:<b>[:<đơn vị>][:d=<độ dài mỗi đoạn | ?>][:<Tên1>|<Tên2>]   hai thanh dài a, b (đúng tỉ lệ) chia thành các đoạn bằng nhau dài d (d=? : một đoạn đứt nét ghi ?)
   - th6_lich:<a>:<b>[:<Tên1>|<Tên2>][:<đơn vị>]   hai dãy mốc lặp lại sau a và sau b (đơn vị), cùng bắt đầu ở mốc 0; chỉ vẽ các mốc nhỏ hơn BCNN, lần trùng tiếp theo là ô '?'
   - th6_doanps:<nhãn cả đoạn>:<n>:<m>[:<nhãn m phần>]   sơ đồ đoạn thẳng chia n phần bằng nhau, tô m phần; ngoặc trên = cả đoạn, ngoặc dưới = m phần ('?' → ô vàng)
   - th6_bangps:<a/b>:<c/d>[:cong|tru]   hai băng giấy cùng độ dài tô a/b và c/d; băng thứ ba chia theo mẫu chung, ghi '?' (kết quả)
   - th6_tiagoc:<n 2–8>   n tia chung gốc O (cùng một nửa mặt phẳng), tên tia Ox, Oy, Oz, Ot, Om, On, Op, Oq
   - th6_bia:<điểm vòng 1>,<điểm vòng 2>,…[:<Tên>=<số lần v1>,<số lần v2>,…;…]   bia bắn các vòng tròn đồng tâm ghi điểm (có điểm âm) + bảng số lần trúng
   - th6_bangso:<từ>:<đến>[:cot=<số cột>][:to=<số,…>]   bảng số liên tiếp (≤ 100 ô), ô trong danh sách to được tô vàng
   ============================================================ */
(function(){
'use strict';
if(typeof window==='undefined'||typeof window.TLGV_DANGKY!=='function')return;
const DK=window.TLGV_DANGKY;
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const f=x=>String(Math.round(x*10)/10);
const SVG=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w)}" height="${Math.ceil(h)}" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" font-family="Arial, sans-serif" font-size="14"><rect width="${Math.ceil(w)}" height="${Math.ceil(h)}" fill="#fff"/>${b}</svg>`;
const TX=(x,y,s,o={})=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||14}" fill="${o.m||'#212121'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic" font-family="Times New Roman, serif"':''}>${E(s)}</text>`;
const L=(x1,y1,x2,y2,m='#212121',w=1.2,d)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${m}" stroke-width="${w}"${d?' stroke-dasharray="5 4"':''}/>`;
const R=(x,y,w,h,o={})=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r||0}" fill="${o.f||'none'}" stroke="${o.m||'#212121'}" stroke-width="${o.w==null?1.2:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const C=(x,y,r,o={})=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.f||'none'}" stroke="${o.m||'#212121'}" stroke-width="${o.w==null?1.2:o.w}"/>`;
const PG=(pts,o={})=>`<polygon points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${o.f||'none'}" stroke="${o.m||'#212121'}" stroke-width="${o.w==null?1.2:o.w}"/>`;
const PA=(d,o={})=>`<path d="${d}" fill="${o.f||'none'}" stroke="${o.m||'#212121'}" stroke-width="${o.w==null?1.2:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const MUI=(x1,y1,x2,y2,m='#212121',w=1.2)=>{const a=Math.atan2(y2-y1,x2-x1),h=8;return L(x1,y1,x2,y2,m,w)+PG([[x2,y2],[x2-h*Math.cos(a-.4),y2-h*Math.sin(a-.4)],[x2-h*Math.cos(a+.4),y2-h*Math.sin(a+.4)]],{f:m,m:m,w:1})};
const HOI=(x,y,w=30,h=24)=>R(x-w/2,y-h/2,w,h,{f:'#fff8d6',m:'#f9a825',r:5,w:1.4,d:1})+TX(x,y+6,'?',{b:1,m:'#e65100',c:16});
const NH=(x,y,s,o={})=>{s=String(s);if(s.trim()==='?')return HOI(x,y-5);return TX(x,y,s,Object.assign({},o,/\?/.test(s)?{m:'#e65100',b:1}:{}))};
const NGN=(x1,x2,y,len,m='#3949ab')=>{const d=len?-1:1,h=7,xm=(x1+x2)/2;return `<path d="M${f(x1)} ${f(y-d*h)} Q${f(x1)} ${f(y)} ${f(x1+h)} ${f(y)} L${f(xm-h)} ${f(y)} Q${f(xm)} ${f(y)} ${f(xm)} ${f(y+d*h)} Q${f(xm)} ${f(y)} ${f(xm+h)} ${f(y)} L${f(x2-h)} ${f(y)} Q${f(x2)} ${f(y)} ${f(x2)} ${f(y-d*h)}" fill="none" stroke="${m}" stroke-width="1.4"/>`};
const so=x=>{const neg=x<0,a=Math.abs(x);let s=Number.isInteger(a)?String(a):String(Math.round(a*1000)/1000).replace('.',',');const [p,q]=s.split(',');const pp=p.length>=4?p.replace(/\B(?=(\d{3})+(?!\d))/g,' '):p;return (neg?'−':'')+pp+(q?','+q:'')};
const int=(s,a,b)=>{const t=String(s==null?'':s).replace(/\s/g,'').replace('−','-');if(!/^-?\d+$/.test(t))return NaN;const n=parseInt(t,10);return n>=a&&n<=b?n:NaN};
const num=(s,a,b)=>{const t=String(s==null?'':s).replace(/\s/g,'').replace('−','-').replace(',','.');if(!/^-?\d+(\.\d+)?$/.test(t))return NaN;const n=parseFloat(t);return n>=a&&n<=b?n:NaN};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const opt=p=>{const o={};p.forEach(x=>{const m=/^([a-z]+)=(.*)$/.exec(String(x));if(m)o[m[1]]=m[2]});return o};
const MAU=['#bbdefb','#ffe0b2','#c8e6c9','#f8bbd0','#d1c4e9','#fff9c4'];

/* ---------- 1) th6_khoi: khối ghép từ các khối lập phương nhỏ ---------- */
DK('th6_khoi',p=>{const hs=String(p[0]||'').split(',').map(x=>int(x,0,8));const d=int(p[1],1,6);if(!hs.length||hs.length>8||hs.some(isNaN)||isNaN(d)||!hs.some(h=>h>0))return '';
 const n=hs.length,H=Math.max(...hs),u=Math.max(22,Math.min(42,Math.floor(300/Math.max(n+d*0.5,H+d*0.5)))),dx=u*0.5,dy=u*0.5;
 const W=n*u+d*dx+40,Hh=H*u+d*dy+(p[2]?50:24),x0=20,y0=Hh-(p[2]?36:12);
 let s='';
 for(let k=d-1;k>=0;k--)for(let i=0;i<n;i++)for(let j=0;j<hs[i];j++){const X=x0+i*u+k*dx,Y=y0-j*u-k*dy;
  s+=PG([[X,Y-u],[X+dx,Y-u-dy],[X+u+dx,Y-u-dy],[X+u,Y-u]],{f:'#e3f2fd',m:'#37474f',w:1});
  s+=PG([[X+u,Y],[X+u,Y-u],[X+u+dx,Y-u-dy],[X+u+dx,Y-dy]],{f:'#90caf9',m:'#37474f',w:1});
  s+=R(X,Y-u,u,u,{f:'#bbdefb',m:'#37474f',w:1})}
 if(p[2])s+=TX(W/2,Hh-10,String(p[2]).slice(0,60),{c:13,m:'#37474f'});
 return SVG(W,Hh,s)});

/* ---------- 2) th6_thanhgo: hai thanh cắt thành các đoạn bằng nhau ---------- */
DK('th6_thanhgo',p=>{const a=num(p[0],0.1,10000),b=num(p[1],0.1,10000);if(isNaN(a)||isNaN(b))return '';const o=opt(p.slice(2));
 const dv=(p[2]&&!/=/.test(p[2])&&!/\|/.test(p[2]))?String(p[2]).slice(0,6):'dm';const tenS=p.slice(2).find(x=>/\|/.test(String(x))&&!/=/.test(String(x)));const ten=tenS?String(tenS).split('|'):['',''];
 const M=Math.max(a,b),Wb=420,X=ten[0]||ten[1]?110:24,W=X+Wb+30,Hh=170;const sc=Wb/M;let s='';
 const thanh=(y,len,nm,c)=>{let t=R(X,y,len*sc,24,{f:c,m:'#5d4037',w:1.2,r:3});for(let i=1;i<8;i++)t+=L(X+4,y+3*i,X+len*sc-4,y+3*i,'#a1887f',0.4);
  t+=TX(X+len*sc/2,y-6,so(len)+' '+dv,{c:14,b:1,m:'#4e342e'});if(nm)t+=TX(X-10,y+17,nm,{a:'end',c:14});
  if(o.d&&o.d!=='?'){const dd=num(o.d,0.01,10000);if(!isNaN(dd)&&len/dd<=60){for(let k=1;k*dd<len-1e-9;k++)t+=L(X+k*dd*sc,y-2,X+k*dd*sc,y+26,'#c62828',1.4,1)}}
  return t};
 s+=thanh(34,a,ten[0],'#ffe0b2')+thanh(104,b,ten[1],'#ffecb3');
 if(o.d==='?'){const m=Math.min(a,b)*sc*0.28;s+=R(X,136,m,16,{f:'none',m:'#c62828',w:1.4,d:1})+NGN(X,X+m,158,false,'#c62828');s+=TX(X+m+12,149,'mỗi đoạn: ? '+dv,{a:'start',c:14,b:1,m:'#e65100'})}
 else if(o.d){s+=TX(X,158,'mỗi đoạn dài '+so(num(o.d,0.01,10000)||0)+' '+dv,{a:'start',c:13,m:'#c62828'})}
 return SVG(W,Hh+(o.d==='?'?6:0),s)});

/* ---------- 3) th6_lich: hai dãy mốc lặp lại, lần trùng tiếp theo là '?' ---------- */
DK('th6_lich',p=>{const a=int(p[0],1,500),b=int(p[1],1,500);if(isNaN(a)||isNaN(b)||a===b)return '';const L2=a/gcd(a,b)*b;
 const tenS=p.slice(2).find(x=>/\|/.test(String(x)));const ten=tenS?String(tenS).split('|').map(x=>x.slice(0,14)):['A','B'];const dv=(p.slice(2).find(x=>!/\|/.test(String(x)))||'ngày').slice(0,8);
 const mk=x=>{const r=[];for(let k=0;k<=3&&k*x<L2;k++)r.push(k*x);return r};const A=mk(a),B=mk(b);const maxS=Math.max(A[A.length-1],B[B.length-1],1);
 const X=120,W=470,Xq=X+W-20,sc=(W-110)/maxS;const px=t=>X+t*sc;const y1=60,y2=150;let s='';
 const day=(y,ds,c,nm,step)=>{let t=TX(X-14,y+5,nm,{a:'end',c:14,b:1,m:c})+L(X,y,X+(W-90),y,'#37474f',1.2)+L(X+(W-90),y,Xq-24,y,'#37474f',1.2,1);
  ds.forEach((v,i)=>{t+=C(px(v),y,7,{f:c,m:'#263238',w:1})+TX(px(v),y+(y===y1?-14:26),so(v),{c:13});if(i>0){const xm=(px(ds[i-1])+px(v))/2;t+=PA(`M${f(px(ds[i-1])+6)} ${f(y-4)} Q${f(xm)} ${f(y+(y===y1?-26:26))} ${f(px(v)-6)} ${f(y+(y===y1?-4:4))}`,{m:c,w:1.2})+TX(xm,y+(y===y1?-26:40),'+'+so(step),{c:11,m:c})}});return t};
 s+=day(y1,A,'#1e88e5',ten[0],a)+day(y2,B,'#ef6c00',ten[1]||'B',b);
 s+=L(px(0),y1+8,px(0),y2-8,'#2e7d32',1.4,1)+TX(px(0)+6,(y1+y2)/2+4,'cùng lúc',{a:'start',c:12,m:'#2e7d32'});
 s+=L(Xq,y1,Xq,y2,'#2e7d32',1.4,1)+HOI(Xq,(y1+y2)/2)+TX(Xq,y2+28,'lần tiếp theo',{c:12,m:'#2e7d32'})+TX(Xq,y2+44,'cùng lúc',{c:12,m:'#2e7d32'});
 s+=TX(X+(W-110)/2,y2+60,'(đơn vị: '+dv+')',{c:12,m:'#546e7a'});
 return SVG(X+W+24,y2+70,s)});

/* ---------- 4) th6_doanps: sơ đồ đoạn thẳng chia n phần, tô m phần ---------- */
DK('th6_doanps',p=>{const n=int(p[1],1,20),m=int(p[2],0,20);if(isNaN(n)||isNaN(m)||m>n)return '';const nc=String(p[0]||'').slice(0,20),nm=String(p[3]==null?'':p[3]).slice(0,20);
 const X=30,W=440,Y=70,u=W/n;let s='';
 for(let i=0;i<n;i++)s+=R(X+i*u,Y,u,22,{f:i<m?'#90caf9':'#fff',m:'#37474f',w:1.1});
 s+=NGN(X,X+W,Y-10,true,'#3949ab')+NH(X+W/2,Y-26,nc,{c:15,b:1});
 if(m>0){s+=NGN(X,X+m*u,Y+32,false,'#c62828');if(nm)s+=NH(X+m*u/2,Y+62,nm,{c:15,b:1,m:'#c62828'})}
 return SVG(W+60,Y+76,s)});

/* ---------- 5) th6_bangps: cộng/trừ phân số trên băng giấy ---------- */
DK('th6_bangps',p=>{const rd=t=>{const m=/^(\d{1,2})\/(\d{1,2})$/.exec(String(t||''));return m&&+m[2]>0&&+m[1]<=+m[2]?[+m[1],+m[2]]:null};const A=rd(p[0]),B=rd(p[1]);if(!A||!B)return '';const op=p[2]==='tru'?'tru':'cong';
 const M=A[1]/gcd(A[1],B[1])*B[1];if(M>48)return '';const X=96,W=400;let s='';
 const bang=(y,t,m,c,lab)=>{let r='';const u=W/m;for(let i=0;i<m;i++)r+=R(X+i*u,y,u,26,{f:i<t?c:'#fff',m:'#37474f',w:1});r+=TX(X-12,y+18,lab,{a:'end',c:15,b:1});return r};
 s+=bang(20,A[0],A[1],'#90caf9',A[0]+'/'+A[1])+bang(70,B[0],B[1],op==='cong'?'#ffcc80':'#ef9a9a',B[0]+'/'+B[1]);
 const u=W/M;for(let i=0;i<M;i++)s+=R(X+i*u,132,u,26,{f:'#fafafa',m:'#90a4ae',w:0.8,d:M<=24?0:0});
 s+=TX(X-12,150,op==='cong'?'Tổng':'Hiệu',{a:'end',c:14,b:1,m:'#2e7d32'})+HOI(X+W+26,145);
 s+=TX(X+W/2,184,'(băng thứ ba chia thành '+M+' phần bằng nhau)',{c:12,m:'#546e7a'});
 return SVG(X+W+50,194,s)});

/* ---------- 6) th6_tiagoc: n tia chung gốc O ---------- */
DK('th6_tiagoc',p=>{const n=int(p[0],2,8);if(isNaN(n))return '';const T=['x','y','z','t','m','n','p','q'];const O=[215,235],Rr=180;let s='';
 const span=n===2?70:Math.min(160,40+n*16);for(let i=0;i<n;i++){const g=8+i*span/(n-1);const a=g*Math.PI/180;const x=O[0]+Rr*Math.cos(a),y=O[1]-Rr*Math.sin(a)*0.92;
  s+=L(O[0],O[1],x,y,'#212121',1.4)+TX(O[0]+(Rr+16)*Math.cos(a),O[1]-(Rr+16)*Math.sin(a)*0.92+5,T[i],{c:16,i:1})}
 s+=C(O[0],O[1],3,{f:'#212121'})+TX(O[0]-12,O[1]+16,'O',{c:16,i:1});
 return SVG(440,265,s)});

/* ---------- 7) th6_bia: bia bắn + bảng số lần trúng ---------- */
DK('th6_bia',p=>{const v=String(p[0]||'').split(',').map(x=>int(x,-99,99));if(v.length<2||v.length>6||v.some(isNaN))return '';
 const rows=String(p[1]||'').split(';').filter(Boolean).slice(0,4).map(r=>{const m=/^([^=]{1,12})=(.*)$/.exec(r);if(!m)return null;const c=m[2].split(',').map(x=>x.trim()==='?'?'?':int(x,0,99));return c.length===v.length&&!c.some(x=>x!=='?'&&isNaN(x))?[m[1],c]:null});if(rows.some(r=>!r))return '';
 const cx=110,cy=110,Rm=96,k=v.length;let s='';const cl=['#fff','#ef9a9a','#fff','#ef9a9a','#fff','#ef9a9a'];
 for(let i=k-1;i>=0;i--)s+=C(cx,cy,Rm*(i+1)/k,{f:cl[(k-1-i)%2?1:0],m:'#b71c1c',w:1.2});
 for(let i=0;i<k;i++){const r=Rm*(i+0.5)/k;s+=TX(cx,cy-r+5,so(v[i]),{c:i===0?12:12,b:1,m:'#263238'})}
 let W=240,H=230;if(rows.length){const X=240,cw=Math.max(46,Math.min(60,300/(k+1))),Y=40,rh=30;const w0=80;
  s+=R(X,Y,w0,rh,{f:'#e8f5e9'})+TX(X+w0/2,Y+20,'Vòng',{c:13,b:1});v.forEach((x,i)=>{s+=R(X+w0+i*cw,Y,cw,rh,{f:'#e8f5e9'})+TX(X+w0+i*cw+cw/2,Y+20,so(x)+' đ',{c:12,b:1})});
  rows.forEach((r,j)=>{const y=Y+(j+1)*rh;s+=R(X,y,w0,rh,{f:'#f1f8e9'})+TX(X+w0/2,y+20,r[0],{c:13});r[1].forEach((x,i)=>{s+=R(X+w0+i*cw,y,cw,rh)+(x==='?'?HOI(X+w0+i*cw+cw/2,y+15,26,20):TX(X+w0+i*cw+cw/2,y+20,String(x),{c:13}))})});
  s+=TX(X,Y+(rows.length+1)*rh+20,'Số lần trúng mỗi vòng',{a:'start',c:12,m:'#546e7a'});W=X+w0+k*cw+16;H=Math.max(H,Y+(rows.length+1)*rh+34)}
 return SVG(W,H,s)});

/* ---------- 8) th6_bangso: bảng số liên tiếp ---------- */
DK('th6_bangso',p=>{const a=int(p[0],0,9999),b=int(p[1],0,9999);if(isNaN(a)||isNaN(b)||b<a||b-a>99)return '';const o=opt(p.slice(2));const cot=Math.max(5,Math.min(10,int(o.cot,1,20)||10));
 const to=new Set(String(o.to||'').split(',').map(x=>int(x,0,9999)).filter(x=>!isNaN(x)));const c=40,X=10,Y=10;let s='';const N=b-a+1;
 for(let k=0;k<N;k++){const i=k%cot,j=Math.floor(k/cot),x=X+i*c,y=Y+j*c,v=a+k;s+=R(x,y,c,c,{f:to.has(v)?'#fff59d':'#fff',m:'#90a4ae',w:1})+TX(x+c/2,y+c/2+5,so(v),{c:v>=1000?11:13,b:to.has(v)?1:0})}
 return SVG(X*2+cot*c,Y*2+Math.ceil(N/cot)*c,s)});
})();
;
/* sim_th1.js – MÔ PHỎNG TƯƠNG TÁC TOÁN 1 (KNTT) – id tiền tố th1_. Tự biên soạn. Nạp sau hinhanh.js (TLGV_SIM).
   Mọi mô phỏng nhận số liệu nạp sẵn qua TLGV_SIM.mo(id,{<tên tham>:<giá trị>}). */
(function(){'use strict';if(typeof window==='undefined'||!window.TLGV_SIM)return;
/* ---- Thư viện vật nhỏ tự vẽ cho Toán 1 (tâm 0,0, khung ~36×36). V[k](x,y,k,c) → chuỗi SVG; c = màu chính (tuỳ chọn) ---- */
const TH1V=(()=>{const g=(x,y,k,b)=>`<g transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) scale(${(+k||1).toFixed(3)})">${b}</g>`;
 const D={
  tao:c=>`<circle cx="0" cy="3" r="14" fill="${c||'#ef5350'}" stroke="#c62828" stroke-width="1.2"/><path d="M0 -10 q2 -7 6 -9" stroke="#6d4c41" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="7" cy="-11" rx="6" ry="3" fill="#66bb6a" transform="rotate(-20 7 -11)"/><ellipse cx="-5" cy="-2" rx="3" ry="5" fill="#fff" opacity=".45"/>`,
  cam:c=>`<circle cx="0" cy="3" r="14" fill="${c||'#ffa726'}" stroke="#ef6c00" stroke-width="1.2"/><circle cx="0" cy="-10" r="1.8" fill="#6d4c41"/><ellipse cx="6" cy="-12" rx="6" ry="3" fill="#66bb6a"/><circle cx="-5" cy="-1" r="2" fill="#fff" opacity=".5"/>`,
  chim:c=>`<ellipse cx="-2" cy="4" rx="13" ry="10" fill="${c||'#ffca28'}" stroke="#f57f17" stroke-width="1.2"/><circle cx="9" cy="-6" r="7.5" fill="${c||'#ffca28'}" stroke="#f57f17" stroke-width="1.2"/><polygon points="15,-7 22,-5 15,-3" fill="#ef6c00"/><circle cx="11" cy="-7.5" r="1.6" fill="#000"/><path d="M-9 2 q4 -10 12 -2 q-6 6 -12 2z" fill="#fff" opacity=".55"/><path d="M-14 6 l-7 -3 l2 7z" fill="${c||'#ffca28'}" stroke="#f57f17" stroke-width="1"/>`,
  ca:c=>`<ellipse cx="-3" cy="0" rx="14" ry="9" fill="${c||'#4fc3f7'}" stroke="#0277bd" stroke-width="1.2"/><polygon points="10,0 20,-9 20,9" fill="${c||'#4fc3f7'}" stroke="#0277bd" stroke-width="1.2"/><circle cx="-10" cy="-2" r="2" fill="#000"/><path d="M-2 -6 q4 6 0 12" stroke="#0277bd" stroke-width="1" fill="none"/>`,
  buom:c=>`<ellipse cx="-9" cy="-5" rx="9" ry="11" fill="${c||'#ba68c8'}" stroke="#6a1b9a" stroke-width="1"/><ellipse cx="9" cy="-5" rx="9" ry="11" fill="${c||'#ba68c8'}" stroke="#6a1b9a" stroke-width="1"/><ellipse cx="-7" cy="9" rx="6" ry="7" fill="#f8bbd0" stroke="#6a1b9a" stroke-width="1"/><ellipse cx="7" cy="9" rx="6" ry="7" fill="#f8bbd0" stroke="#6a1b9a" stroke-width="1"/><rect x="-2" y="-12" width="4" height="25" rx="2" fill="#4a148c"/><path d="M-1 -12 q-4 -6 -7 -6 M1 -12 q4 -6 7 -6" stroke="#4a148c" stroke-width="1.2" fill="none"/>`,
  hoa:c=>[0,72,144,216,288].map(a=>{const r=a*Math.PI/180,x=(9*Math.cos(r)).toFixed(1),y=(9*Math.sin(r)-2).toFixed(1);return `<circle cx="${x}" cy="${y}" r="7" fill="${c||'#f06292'}" stroke="#ad1457" stroke-width="1"/>`}).join('')+`<circle cx="0" cy="-2" r="5" fill="#fdd835" stroke="#f9a825"/><path d="M0 8 L0 18" stroke="#43a047" stroke-width="2.5"/>`,
  bong:c=>`<path d="M0 6 q-3 6 2 12" stroke="#757575" stroke-width="1.2" fill="none"/><ellipse cx="0" cy="-4" rx="11" ry="13" fill="${c||'#e57373'}" stroke="#b71c1c" stroke-width="1.2"/><polygon points="-3,9 3,9 0,5" fill="${c||'#e57373'}" stroke="#b71c1c" stroke-width="1"/><ellipse cx="-4" cy="-9" rx="3" ry="4" fill="#fff" opacity=".55"/>`,
  keo:c=>`<ellipse cx="0" cy="0" rx="10" ry="8" fill="${c||'#f06292'}" stroke="#ad1457" stroke-width="1.2"/><polygon points="-9,0 -19,-8 -19,8" fill="#f8bbd0" stroke="#ad1457" stroke-width="1"/><polygon points="9,0 19,-8 19,8" fill="#f8bbd0" stroke="#ad1457" stroke-width="1"/><path d="M-4 -6 l8 12" stroke="#fff" stroke-width="2" opacity=".7"/>`,
  vit:c=>`<ellipse cx="-2" cy="6" rx="14" ry="9" fill="${c||'#fff59d'}" stroke="#f9a825" stroke-width="1.2"/><circle cx="8" cy="-7" r="7.5" fill="${c||'#fff59d'}" stroke="#f9a825" stroke-width="1.2"/><path d="M14 -7 q7 0 8 3 q-4 2 -8 0z" fill="#ff7043"/><circle cx="10" cy="-9" r="1.5" fill="#000"/><path d="M-10 4 q6 -6 12 0" stroke="#f9a825" stroke-width="1.4" fill="none"/>`,
  ga:c=>`<circle cx="0" cy="4" r="12" fill="${c||'#ffee58'}" stroke="#f9a825" stroke-width="1.2"/><circle cx="2" cy="-9" r="7.5" fill="${c||'#ffee58'}" stroke="#f9a825" stroke-width="1.2"/><polygon points="8,-10 14,-8 8,-6" fill="#ef6c00"/><circle cx="4" cy="-10" r="1.5" fill="#000"/><path d="M-4 16 l0 4 M4 16 l0 4" stroke="#ef6c00" stroke-width="2"/>`,
  oto:c=>`<rect x="-18" y="-4" width="36" height="13" rx="4" fill="${c||'#ef5350'}" stroke="#b71c1c" stroke-width="1.2"/><path d="M-10 -4 l4 -9 h12 l5 9z" fill="${c||'#ef5350'}" stroke="#b71c1c" stroke-width="1.2"/><rect x="-5" y="-11" width="7" height="6" fill="#e3f2fd"/><rect x="4" y="-11" width="5" height="6" fill="#e3f2fd"/><circle cx="-10" cy="10" r="4.5" fill="#37474f"/><circle cx="10" cy="10" r="4.5" fill="#37474f"/>`,
  thuyen:c=>`<path d="M-18 6 h36 l-6 9 h-24z" fill="#8d6e63" stroke="#4e342e" stroke-width="1.2"/><path d="M0 4 V-18 L14 2z" fill="${c||'#fff176'}" stroke="#f9a825" stroke-width="1.2"/><path d="M-2 2 V-14 L-13 2z" fill="#ef9a9a" stroke="#c62828" stroke-width="1"/>`,
  sao:c=>{const p=[];for(let i=0;i<10;i++){const r=i%2?6.5:16,a=(i*36-90)*Math.PI/180;p.push((r*Math.cos(a)).toFixed(1)+','+(r*Math.sin(a)+1).toFixed(1))}return `<polygon points="${p.join(' ')}" fill="${c||'#fdd835'}" stroke="#f9a825" stroke-width="1.4"/>`},
  trung:c=>`<ellipse cx="0" cy="1" rx="11" ry="15" fill="${c||'#fff8e1'}" stroke="#a1887f" stroke-width="1.4"/><ellipse cx="-4" cy="-5" rx="3" ry="5" fill="#fff" opacity=".8"/>`,
  but:c=>`<g transform="rotate(-35)"><rect x="-4" y="-16" width="8" height="25" fill="${c||'#ffca28'}" stroke="#f57f17" stroke-width="1"/><polygon points="-4,9 4,9 0,18" fill="#ffe0b2" stroke="#f57f17" stroke-width="1"/><polygon points="-1.4,15 1.4,15 0,18" fill="#424242"/><rect x="-4" y="-19" width="8" height="4" rx="1" fill="#ef9a9a"/></g>`,
  carot:c=>`<path d="M-4 -8 Q0 -11 4 -8 L1 18 Q0 20 -1 18 Z" fill="${c||'#ff8a65'}" stroke="#e64a19" stroke-width="1.2"/><path d="M0 -9 l-6 -9 M0 -9 l0 -10 M0 -9 l6 -9" stroke="#43a047" stroke-width="2.6" stroke-linecap="round"/><path d="M-2 0 h3 M-1 7 h2" stroke="#e64a19" stroke-width="1"/>`,
  tho:c=>`<ellipse cx="-6" cy="-12" rx="4" ry="10" fill="${c||'#eceff1'}" stroke="#90a4ae" stroke-width="1.2"/><ellipse cx="6" cy="-12" rx="4" ry="10" fill="${c||'#eceff1'}" stroke="#90a4ae" stroke-width="1.2"/><ellipse cx="-6" cy="-12" rx="1.8" ry="6" fill="#f8bbd0"/><ellipse cx="6" cy="-12" rx="1.8" ry="6" fill="#f8bbd0"/><circle cx="0" cy="6" r="12" fill="${c||'#eceff1'}" stroke="#90a4ae" stroke-width="1.2"/><circle cx="-4" cy="3" r="1.6" fill="#000"/><circle cx="4" cy="3" r="1.6" fill="#000"/><circle cx="0" cy="8" r="1.8" fill="#f48fb1"/>`,
  coc:c=>`<path d="M-11 -12 h22 l-3 26 h-16z" fill="${c||'#81d4fa'}" stroke="#0277bd" stroke-width="1.2"/><path d="M11 -6 q8 0 7 7 q-1 6 -8 6" fill="none" stroke="#0277bd" stroke-width="2"/>`,
  sach:c=>`<rect x="-14" y="-12" width="28" height="25" rx="2" fill="${c||'#5c6bc0'}" stroke="#283593" stroke-width="1.2"/><rect x="-10" y="-8" width="20" height="10" fill="#e8eaf6"/><line x1="-14" y1="9" x2="14" y2="9" stroke="#fff" stroke-width="1.5"/>`,
  bongda:c=>`<circle cx="0" cy="0" r="14" fill="#fff" stroke="#263238" stroke-width="1.4"/><polygon points="0,-6 5.7,-1.9 3.5,4.9 -3.5,4.9 -5.7,-1.9" fill="#263238"/><path d="M0 -6 V-14 M5.7 -1.9 L13 -4.5 M3.5 4.9 L8 11 M-3.5 4.9 L-8 11 M-5.7 -1.9 L-13 -4.5" stroke="#263238" stroke-width="1.2"/>`,
  gau:c=>`<circle cx="-10" cy="-12" r="5" fill="${c||'#a1887f'}" stroke="#5d4037" stroke-width="1.2"/><circle cx="10" cy="-12" r="5" fill="${c||'#a1887f'}" stroke="#5d4037" stroke-width="1.2"/><circle cx="0" cy="0" r="13" fill="${c||'#a1887f'}" stroke="#5d4037" stroke-width="1.2"/><ellipse cx="0" cy="5" rx="6" ry="4.5" fill="#d7ccc8"/><circle cx="-4.5" cy="-3" r="1.7" fill="#000"/><circle cx="4.5" cy="-3" r="1.7" fill="#000"/><circle cx="0" cy="3.5" r="1.8" fill="#3e2723"/>`,
  la:c=>`<path d="M-14 10 Q-14 -14 14 -12 Q12 14 -14 10Z" fill="${c||'#81c784'}" stroke="#2e7d32" stroke-width="1.2"/><path d="M-12 8 L10 -9" stroke="#2e7d32" stroke-width="1.2"/>`,
  cham:c=>`<circle cx="0" cy="0" r="13" fill="${c||'#ef5350'}" stroke="rgba(0,0,0,.25)" stroke-width="1.2"/>`
 };
 const V={};for(const k in D)V[k]=(x,y,s,c)=>g(x,y,s||1,D[k](c));
 /* màu nhóm thứ hai (cùng loại vật nhưng khác màu) */
 V.mau2={tao:'#aed581',cam:'#fff176',chim:'#4fc3f7',ca:'#ffb74d',buom:'#4fc3f7',hoa:'#ffd54f',bong:'#64b5f6',keo:'#81c784',vit:'#ffcc80',ga:'#ffcc80',oto:'#42a5f5',thuyen:'#80deea',sao:'#80cbc4',trung:'#ffe0b2',but:'#64b5f6',carot:'#ffcc80',tho:'#ffe0b2',coc:'#f48fb1',sach:'#ef9a9a',bongda:'#fff',gau:'#ffcc80',la:'#ffd54f',cham:'#42a5f5'};
 V.co=k=>Object.prototype.hasOwnProperty.call(D,k);
 return V})();

const S=window.TLGV_SIM;
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const N=x=>(+x).toFixed(1);
const TX=(x,y,s,o={})=>`<text x="${N(x)}" y="${N(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||16}" fill="${o.m||'#263238'}"${o.d?' font-weight="bold"':''}>${E(s)}</text>`;
const RC=(x,y,w,h,f,m,r,sw)=>`<rect x="${N(x)}" y="${N(y)}" width="${N(Math.max(0,w))}" height="${N(Math.max(0,h))}" rx="${r||0}" fill="${f||'none'}" stroke="${m||'none'}" stroke-width="${sw||1.5}"/>`;
const OQ=(x,y,w,h,c)=>RC(x-w/2,y-h/2,w,h,'#fff8e1','#f9a825',6,2.2)+TX(x,y+(c||18)*0.36,'?',{c:c||18,d:1,m:'#ef6c00'});
const kep=(x,a,b)=>Math.max(a,Math.min(b,Math.round(+x||0)));
const SO=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
const docSo=n=>{n=Math.round(n);if(n<=10)return SO[n];if(n===100)return 'một trăm';const c=Math.floor(n/10),d=n%10;const dv=d===0?'':(c>1&&d===1?'mốt':c>1&&d===4?'tư':d===5?'lăm':SO[d]);return (c===1?'mười':SO[c]+' mươi')+(dv?' '+dv:'')};
const THU=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
const SONGAY=[31,28,31,30,31,30,31,31,30,31,30,31];
const MUI=(x1,y1,x2,y2,m,w)=>{const a=Math.atan2(y2-y1,x2-x1),h=9+(w||2);return `<line x1="${N(x1)}" y1="${N(y1)}" x2="${N(x2)}" y2="${N(y2)}" stroke="${m}" stroke-width="${w||2}"/><polygon points="${N(x2)},${N(y2)} ${N(x2-h*Math.cos(a-0.4))},${N(y2-h*Math.sin(a-0.4))} ${N(x2-h*Math.cos(a+0.4))},${N(y2-h*Math.sin(a+0.4))}" fill="${m}"/>`};
const khung10=(x0,y0,cs,a,b,mb,frc)=>{let s='';const fr=frc||(a+b>10?2:1);for(let f=0;f<fr;f++){const y=y0+f*(2*cs+10);s+=RC(x0,y,5*cs,2*cs,'#fff','#5d4037',3,2.5);for(let i=1;i<5;i++)s+=`<line x1="${x0+i*cs}" y1="${y}" x2="${x0+i*cs}" y2="${y+2*cs}" stroke="#5d4037" stroke-width="1.6"/>`;s+=`<line x1="${x0}" y1="${y+cs}" x2="${x0+5*cs}" y2="${y+cs}" stroke="#5d4037" stroke-width="1.6"/>`;
 for(let i=0;i<10;i++){const k=f*10+i,x=x0+(i%5)*cs+cs/2,yy=y+Math.floor(i/5)*cs+cs/2;if(k<a)s+=TH1V.cham(x,yy,cs/34);else if(k<a+b)s+=TH1V.cham(x,yy,cs/34,mb||'#42a5f5')}}return s};
const BO=(x,y,h)=>{h=h||56;let t='';for(let i=0;i<10;i++)t+=RC(x+i*2.3,y,4.2,h,'#ffcc80','#e65100',1.5,0.8);return t+RC(x-2,y+h*0.42,29,7,'#e53935','#b71c1c',2,1)};
const QUE=(x,y,h)=>RC(x,y,5.5,h||56,'#ffe0b2','#e65100',1.5,1);
const veQue=(n,x,y,o={})=>{const c=Math.floor(n/10),d=n%10,gc=Math.floor((o.gach||0)/10),gd=(o.gach||0)%10;let s='',xx=x;
 for(let i=0;i<c;i++){s+=BO(xx,y);if(o.gach&&i>=c-gc)s+=`<path d="M${xx-4} ${y+4} L${xx+30} ${y+52} M${xx+30} ${y+4} L${xx-4} ${y+52}" stroke="#d32f2f" stroke-width="3" stroke-linecap="round"/>`;xx+=36}
 if(c&&d)xx+=10;for(let i=0;i<d;i++){s+=QUE(xx,y);if(o.gach&&i>=d-gd)s+=`<path d="M${xx-3} ${y+18} L${xx+8} ${y+38} M${xx+8} ${y+18} L${xx-3} ${y+38}" stroke="#d32f2f" stroke-width="2.4" stroke-linecap="round"/>`;xx+=o.gach?16:14}return {s,w:xx-x}};
const DONGHO=(cx,cy,r,gocGio,gocPhut)=>{let s=`<circle cx="${cx}" cy="${cy}" r="${r+9}" fill="#ffcc80" stroke="#e65100" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#455a64" stroke-width="1.5"/>`;
 for(let i=1;i<=60;i++){const a=(i*6-90)*Math.PI/180,L=i%5?4:9;s+=`<line x1="${N(cx+(r-2)*Math.cos(a))}" y1="${N(cy+(r-2)*Math.sin(a))}" x2="${N(cx+(r-2-L)*Math.cos(a))}" y2="${N(cy+(r-2-L)*Math.sin(a))}" stroke="#546e7a" stroke-width="${i%5?1:2}"/>`}
 for(let i=1;i<=12;i++){const a=(i*30-90)*Math.PI/180;s+=TX(cx+(r-24)*Math.cos(a),cy+(r-24)*Math.sin(a)+7,String(i),{c:20,d:1})}
 const ah=(gocGio-90)*Math.PI/180,am=(gocPhut-90)*Math.PI/180;
 s+=`<line x1="${cx}" y1="${cy}" x2="${N(cx+r*0.45*Math.cos(ah))}" y2="${N(cy+r*0.45*Math.sin(ah))}" stroke="#263238" stroke-width="8" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${N(cx+r*0.66*Math.cos(am))}" y2="${N(cy+r*0.66*Math.sin(am))}" stroke="#c62828" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="#263238"/>`;return s};

/* ===== S1. Bài 1–2: Đếm số lượng ===== */
const VL=['tao','cam','ca','chim','buom','hoa','ga','oto'],VLT=['quả táo','quả cam','con cá','con chim','con bướm','bông hoa','con gà con','chiếc ô tô'];
S.them({id:'th1_dem',mon:'Toán',lop:[1],bai:'Bài 1',ten:'Đếm đồ vật và viết số (0 – 10)',mota:'Kéo thanh trượt (hoặc bấm +1, −1) để đổi số đồ vật; bấm Chạy để đếm lần lượt từng đồ vật. Số cuối cùng đếm được là số lượng của nhóm.',kt:[620,330],hoatHinh:true,
 tham:{n:{min:0,max:10,buoc:1,mac:5,ten:'Số đồ vật'},vat:{min:1,max:8,buoc:1,mac:1,ten:'Loại đồ vật'}},
 ve:(v,st,t)=>{const n=kep(v.n,0,10),k=VL[kep(v.vat,1,8)-1],dem=t>0?Math.min(n,Math.floor(t*1.4)):n;let s=RC(12,12,330,300,'#fffde7','#fbc02d',16,2);
  for(let i=0;i<n;i++){const x=50+(i%4)*84,y=60+Math.floor(i/4)*96;s+=TH1V[k](x,y,1.7);if(t>0&&i<dem)s+=`<circle cx="${x+26}" cy="${y+30}" r="14" fill="#1e88e5"/>`+TX(x+26,y+36,String(i+1),{c:16,d:1,m:'#fff'})}
  if(n===0)s+=TX(177,170,'(không có đồ vật nào)',{c:16,m:'#8d6e63'});
  s+=RC(370,24,230,120,'#e3f2fd','#64b5f6',14,2)+TX(485,112,String(t>0?dem:n),{c:84,d:1,m:'#0d47a1'});
  s+=TX(485,172,docSo(t>0?dem:n),{c:22,d:1,m:'#37474f'})+khung10(380,196,42,t>0?dem:n,0);return s},
 nut:[{ten:'+1',lam:v=>{v.n=Math.min(10,v.n+1)}},{ten:'−1',lam:v=>{v.n=Math.max(0,v.n-1)}}],
 so:(v,st,t)=>{const n=kep(v.n,0,10);return [['Có',n+' '+VLT[kep(v.vat,1,8)-1]],['Viết số',String(n)],['Đọc số',docSo(n)]]}});

/* ===== S2. Bài 3–4: Nhiều hơn, ít hơn, bằng nhau (ghép đôi) ===== */
S.them({id:'th1_ssnhom',mon:'Toán',lop:[1],bai:'Bài 3',ten:'Ghép đôi để so sánh: nhiều hơn, ít hơn, bằng nhau',mota:'Đặt số thỏ (a) và số cà rốt (b) rồi bấm Chạy: mỗi bạn thỏ được nối với một củ cà rốt. Nhóm còn thừa là nhóm nhiều hơn; nối vừa hết là bằng nhau. Kết luận bằng dấu >, <, =.',kt:[620,340],hoatHinh:true,
 tham:{a:{min:0,max:10,buoc:1,mac:5,ten:'Số thỏ (a)'},b:{min:0,max:10,buoc:1,mac:3,ten:'Số cà rốt (b)'}},
 ve:(v,st,t)=>{const a=kep(v.a,0,10),b=kep(v.b,0,10),m=Math.min(a,b),p=st.het?m:Math.min(m,Math.floor(t*1.6));let s=RC(8,8,604,250,'#f1f8e9','#aed581',14,1.5);
  const X=i=>50+i*56;for(let i=0;i<a;i++)s+=TH1V.tho(X(i),62,1.45);for(let i=0;i<b;i++)s+=TH1V.carot(X(i),196,1.45);
  for(let i=0;i<p;i++)s+=`<line x1="${X(i)}" y1="${95}" x2="${X(i)}" y2="${168}" stroke="#1e88e5" stroke-width="3" stroke-dasharray="6 4"/>`;
  const xong=p===m;if(xong&&(t>0||st.het)){for(let i=m;i<a;i++)s+=`<circle cx="${X(i)}" cy="62" r="28" fill="none" stroke="#e53935" stroke-width="3"/>`;for(let i=m;i<b;i++)s+=`<circle cx="${X(i)}" cy="196" r="28" fill="none" stroke="#e53935" stroke-width="3"/>`;
   const kl=a>b?'Số thỏ nhiều hơn số cà rốt:  '+a+' > '+b:a<b?'Số thỏ ít hơn số cà rốt:  '+a+' < '+b:'Số thỏ bằng số cà rốt:  '+a+' = '+b;s+=TX(310,300,kl,{c:22,d:1,m:'#c62828'})}
  else s+=TX(310,300,'Bấm ▶ Chạy (hoặc "Nối hết") để nối mỗi bạn thỏ với một củ cà rốt',{c:16,m:'#546e7a'});return s},
 trangthai:()=>({het:0}),khiDoi:(v,st)=>{st.het=0},nut:[{ten:'Nối hết',lam:(v,st)=>{st.het=1}}],
 so:v=>{const a=kep(v.a,0,10),b=kep(v.b,0,10);return [['Số thỏ',String(a)],['Số cà rốt',String(b)],['So sánh',a+(a>b?' > ':a<b?' < ':' = ')+b]]}});

/* ===== S3. Bài 5: Mấy và mấy (tách – gộp) ===== */
S.them({id:'th1_tachgop',mon:'Toán',lop:[1],bai:'Bài 5',ten:'Mấy và mấy: tách một nhóm thành hai phần',mota:'Kéo vạch chia (chấm xanh) hoặc thanh trượt để tách nhóm quả bóng thành hai phần. Sơ đồ tách – gộp cho biết số đó gồm mấy và mấy.',kt:[620,360],
 tham:{tong:{min:1,max:10,buoc:1,mac:7,ten:'Cả nhóm'},a:{min:0,max:10,buoc:1,mac:3,ten:'Phần thứ nhất'}},
 ve:(v)=>{const n=kep(v.tong,1,10),a=Math.min(kep(v.a,0,10),n),b=n-a,cw=54,x0=310-n*cw/2;let s='';
  s+=RC(x0-10,30,a*cw+10,80,'#ffebee','#ef9a9a',12,2)+RC(x0+a*cw,30,b*cw+10,80,'#e3f2fd','#90caf9',12,2);
  for(let i=0;i<n;i++)s+=TH1V.cham(x0+i*cw+cw/2,70,1.45,i<a?'#ef5350':'#42a5f5');
  s+=`<line x1="${x0+a*cw}" y1="18" x2="${x0+a*cw}" y2="122" stroke="#1e88e5" stroke-width="3"/>`;
  s+=RC(250,160,120,54,'#fff','#5d4037',10,2.5)+TX(310,198,String(n),{c:30,d:1});s+=`<line x1="290" y1="214" x2="200" y2="262" stroke="#5d4037" stroke-width="2.5"/><line x1="330" y1="214" x2="420" y2="262" stroke="#5d4037" stroke-width="2.5"/>`;
  s+=RC(140,262,120,54,'#ffebee','#e53935',10,2.5)+TX(200,300,String(a),{c:30,d:1,m:'#c62828'})+RC(360,262,120,54,'#e3f2fd','#1e88e5',10,2.5)+TX(420,300,String(b),{c:30,d:1,m:'#1565c0'});
  s+=TX(310,346,n+' gồm '+a+' và '+b+'.    Gộp '+a+' và '+b+' được '+n+'.',{c:18,d:1,m:'#37474f'});return s},
 diem:[{id:'chia',vitri:v=>{const n=kep(v.tong,1,10),a=Math.min(kep(v.a,0,10),n);return [310-n*54/2+a*54,124]},keo:(v,st,x)=>{const n=kep(v.tong,1,10);v.a=kep((x-(310-n*27))/54,0,n)}}],
 so:v=>{const n=kep(v.tong,1,10),a=Math.min(kep(v.a,0,10),n);return [['Cả nhóm',String(n)],['Hai phần',a+' và '+(n-a)],['Phép tính',a+' + '+(n-a)+' = '+n]]}});

/* ===== S4. Bài 10: Phép cộng (gộp lại, thêm vào) ===== */
S.them({id:'th1_cong',mon:'Toán',lop:[1],bai:'Bài 10',ten:'Phép cộng: gộp lại – thêm vào',mota:'Chọn a và b rồi bấm Chạy: nhóm b chạy vào khung cùng nhóm a, đếm thêm từ a. Gộp a và b được a + b. Đổi chỗ hai số hạng, kết quả không đổi.',kt:[620,360],hoatHinh:true,
 tham:{a:{min:0,max:10,buoc:1,mac:5,ten:'a (nhóm đỏ)'},b:{min:0,max:10,buoc:1,mac:2,ten:'b (nhóm xanh)'}},
 ve:(v,st,t)=>{const a=kep(v.a,0,10),b=kep(v.b,0,10),u=st.xem?1:Math.min(1,t/1.6),xong=st.xem||t>=1.6+0.5*b;let s='';
  s+=RC(10,10,260,120,'#ffebee','#ef9a9a',14,2)+RC(350,10,260,120,'#e3f2fd','#90caf9',14,2)+TX(310,82,'+',{c:40,d:1,m:'#1565c0'});
  for(let i=0;i<a;i++)s+=TH1V.tao(36+(i%5)*50,42+Math.floor(i/5)*54,1.2);
  for(let i=0;i<b;i++){const x0=376+(i%5)*50,y0=42+Math.floor(i/5)*54;s+=`<g opacity="${N(1-u*0.7)}">${TH1V.tao(x0,y0,1.2,'#aed581')}</g>`}
  const fr=a+b>10?2:1,cs=40,kx=110,ky=150;s+=khung10(kx,ky,cs,a,0,null,fr);
  for(let i=0;i<b;i++){const k=a+i,f=Math.floor(k/10),j=k%10,tx=kx+(j%5)*cs+cs/2,ty=ky+f*(2*cs+10)+Math.floor(j/5)*cs+cs/2,sx=376+(i%5)*50,sy=42+Math.floor(i/5)*54;const x=sx+(tx-sx)*u,y=sy+(ty-sy)*u;s+=TH1V.cham(x,y,cs/34,'#42a5f5');
   if(t>=1.6&&t<1.6+0.5*b+0.5&&i<Math.floor((t-1.6)/0.5)+1)s+=TX(x,y+6,String(a+i+1),{c:15,d:1,m:'#fff'})}
  s+=TX(480,190,a+' + '+b+' =',{c:30,d:1})+(xong?TX(480,240,String(a+b),{c:46,d:1,m:'#c62828'}):OQ(480,228,56,48,28));
  if(fr===1)s+=TX(310,ky+2*cs+40,'Đếm thêm: '+[...Array(b)].map((_,i)=>a+i+1).join(', '),{c:16,m:'#455a64'});return s},
 trangthai:()=>({xem:0}),khiDoi:(v,st)=>{st.xem=0},nut:[{ten:'Xem kết quả',lam:(v,st)=>{st.xem=1}}],
 so:(v)=>{const a=kep(v.a,0,10),b=kep(v.b,0,10);return [['Phép tính',a+' + '+b],['Đổi chỗ',b+' + '+a],['Kết quả',String(a+b)]]}});

/* ===== S5. Bài 11: Phép trừ (bớt đi, tách ra) ===== */
S.them({id:'th1_tru',mon:'Toán',lop:[1],bai:'Bài 11',ten:'Phép trừ: bớt đi – còn lại',mota:'Có a quả bóng bay, bấm Chạy: b quả bay mất. Đếm số bóng còn lại: a − b. Bớt đi 0 thì số không đổi; bớt hết thì còn 0.',kt:[620,360],hoatHinh:true,
 tham:{a:{min:0,max:10,buoc:1,mac:7,ten:'Có (a)'},b:{min:0,max:10,buoc:1,mac:3,ten:'Bay mất (b)'}},
 ve:(v,st,t)=>{const a=kep(v.a,0,10),b=Math.min(kep(v.b,0,10),a),u=st.xem?1:Math.min(1,t/2),xong=st.xem||t>=2;let s=RC(10,10,600,250,'#e1f5fe','#81d4fa',14,1.5);
  s+=RC(10,232,600,28,'#c5e1a5','none',0,0);
  for(let i=0;i<a;i++){const bay=i>=a-b,x=48+i*56+(bay?u*30:0),y=150-(bay?u*120:0);s+=`<path d="M${N(x)} ${N(y+18)} Q${N(x-6)} ${N(y+50)} ${48+i*56} 236" stroke="#9e9e9e" stroke-width="1.2" fill="none" opacity="${bay?N(1-u):1}"/>`+`<g opacity="${bay?N(1-u*0.75):1}">${TH1V.bong(x,y,1.9,bay?'#64b5f6':'#e57373')}</g>`}
  s+=TX(310,306,a+' − '+b+' =',{c:30,d:1})+(xong?TX(410,307,String(a-b),{c:36,d:1,m:'#c62828'}):OQ(410,296,50,42,26));
  s+=TX(310,346,xong?'Còn lại '+(a-b)+' quả bóng.':'Bấm ▶ Chạy để xem b quả bóng bay đi.',{c:17,m:'#455a64'});return s},
 trangthai:()=>({xem:0}),khiDoi:(v,st)=>{st.xem=0},nut:[{ten:'Xem kết quả',lam:(v,st)=>{st.xem=1}}],
 so:(v)=>{const a=kep(v.a,0,10),b=Math.min(kep(v.b,0,10),a);return [['Có',String(a)],['Bớt đi',String(b)],['Còn lại',String(a-b)]]}});

/* ===== S6. Bài 10–12: Nhảy trên tia số ===== */
S.them({id:'th1_tiaso',mon:'Toán',lop:[1],bai:'Bài 12',ten:'Ếch nhảy trên tia số: cộng thêm, trừ bớt',mota:'Ếch đứng ở số a. Cộng b: ếch nhảy b bước sang phải; trừ b: nhảy b bước sang trái (mỗi bước 1 vạch). Số ếch dừng lại là kết quả.',kt:[620,260],hoatHinh:true,
 tham:{a:{min:0,max:20,buoc:1,mac:3,ten:'Đứng ở số a'},b:{min:0,max:10,buoc:1,mac:4,ten:'Số bước b'},dau:{min:0,max:1,buoc:1,mac:1,ten:'Phép (1: +, 0: −)'}},
 ve:(v,st,t)=>{const a=kep(v.a,0,20),cong=kep(v.dau,0,1)===1,b0=kep(v.b,0,10),b=cong?Math.min(b0,20-a):Math.min(b0,a),dir=cong?1:-1,u=28,X=x=>30+x*u,Y=190;
  const pr=st.xem?b:Math.min(b,t*1.2),k=Math.floor(pr),f=pr-k;let s=`<line x1="16" y1="${Y}" x2="606" y2="${Y}" stroke="#37474f" stroke-width="2.5"/><polygon points="614,${Y} 602,${Y-6} 602,${Y+6}" fill="#37474f"/>`;
  for(let x=0;x<=20;x++)s+=`<line x1="${X(x)}" y1="${Y-7}" x2="${X(x)}" y2="${Y+7}" stroke="#37474f" stroke-width="2"/>`+TX(X(x),Y+28,String(x),{c:15,d:x===a,m:x===a?'#c62828':'#263238'});
  for(let i=0;i<k;i++){const x1=X(a+dir*i),x2=X(a+dir*(i+1));s+=`<path d="M${x1} ${Y-6} Q${(x1+x2)/2} ${Y-50} ${x2} ${Y-6}" fill="none" stroke="${cong?'#43a047':'#e53935'}" stroke-width="2.4"/>`+TX((x1+x2)/2,Y-34,String(i+1),{c:11,m:'#546e7a'})}
  const xa=X(a+dir*k),xb=X(a+dir*Math.min(b,k+1)),fx=k<b?xa+(xb-xa)*f:xa,fy=k<b?Y-20-Math.sin(Math.PI*f)*44:Y-20;
  s+=`<g transform="translate(${N(fx)} ${N(fy-22)})"><ellipse cx="0" cy="12" rx="14" ry="10" fill="#7cb342" stroke="#33691e" stroke-width="1.5"/><circle cx="-6" cy="1" r="5.5" fill="#9ccc65" stroke="#33691e"/><circle cx="6" cy="1" r="5.5" fill="#9ccc65" stroke="#33691e"/><circle cx="-6" cy="1" r="2.2"/><circle cx="6" cy="1" r="2.2"/></g>`;
  const kq=a+dir*b,xong=st.xem||pr>=b;s+=TX(310,40,a+(cong?' + ':' − ')+b+' = '+(xong?kq:'?'),{c:30,d:1,m:'#0d47a1'});
  if(b!==b0)s+=TX(310,72,'(Tia số chỉ có từ 0 đến 20 nên ếch chỉ nhảy được '+b+' bước)',{c:13,m:'#c62828'});return s},
 trangthai:()=>({xem:0}),khiDoi:(v,st)=>{st.xem=0},nut:[{ten:'Nhảy hết',lam:(v,st)=>{st.xem=1}}],
 so:(v)=>{const a=kep(v.a,0,20),cong=kep(v.dau,0,1)===1,b0=kep(v.b,0,10),b=cong?Math.min(b0,20-a):Math.min(b0,a);return [['Bắt đầu',String(a)],['Nhảy',b+' bước '+(cong?'sang phải':'sang trái')],['Dừng ở',String(a+(cong?b:-b))]]}});

/* ===== S7. Bài 21: Số có hai chữ số – bó chục, que lẻ ===== */
S.them({id:'th1_chucdv',mon:'Toán',lop:[1],bai:'Bài 21',ten:'Số có hai chữ số: chục và đơn vị (que tính)',mota:'Mỗi bó là 1 chục (10 que). Đổi số bó và số que lẻ, hoặc bấm "Thêm 1 que": đủ 10 que lẻ thì bó lại thành 1 chục. Đọc và viết số theo chục – đơn vị.',kt:[620,330],
 tham:{chuc:{min:0,max:9,buoc:1,mac:4,ten:'Số chục (bó)'},dv:{min:0,max:9,buoc:1,mac:7,ten:'Số đơn vị (que lẻ)'}},
 ve:(v)=>{const c=kep(v.chuc,0,9),d=kep(v.dv,0,9),n=10*c+d;let s=RC(10,10,600,110,'#fff8e1','#ffcc80',12,1.5);s+=veQue(n,26,36).s;
  s+=RC(150,140,320,44,'#e3f2fd','#1e88e5',0,1.5)+RC(150,184,320,60,'#fff','#1e88e5',0,1.5)+`<line x1="310" y1="140" x2="310" y2="244" stroke="#1e88e5" stroke-width="1.5"/>`+TX(230,169,'Chục',{c:18,d:1,m:'#0d47a1'})+TX(390,169,'Đơn vị',{c:18,d:1,m:'#0d47a1'})+TX(230,230,String(c),{c:38,d:1})+TX(390,230,String(d),{c:38,d:1});
  s+=TX(310,282,'Viết số: '+n,{c:24,d:1,m:'#c62828'})+TX(310,316,'Đọc số: '+docSo(n),{c:20,m:'#37474f'});return s},
 nut:[{ten:'Thêm 1 que',lam:v=>{if(v.dv<9)v.dv++;else if(v.chuc<9){v.chuc++;v.dv=0}}},{ten:'Bớt 1 que',lam:v=>{if(v.dv>0)v.dv--;else if(v.chuc>0){v.chuc--;v.dv=9}}},{ten:'Thêm 1 bó',lam:v=>{if(v.chuc<9)v.chuc++}}],
 so:v=>{const c=kep(v.chuc,0,9),d=kep(v.dv,0,9);return [['Số',String(10*c+d)],['Gồm',c+' chục và '+d+' đơn vị'],['Đọc',docSo(10*c+d)]]}});

/* ===== S8. Bài 22: So sánh số có hai chữ số ===== */
S.them({id:'th1_ss2cs',mon:'Toán',lop:[1],bai:'Bài 22',ten:'So sánh hai số có hai chữ số',mota:'So sánh số chục trước: số nào nhiều chục hơn thì lớn hơn. Nếu số chục bằng nhau thì so sánh số đơn vị. Kéo thanh trượt để đổi hai số.',kt:[620,330],
 tham:{a:{min:10,max:99,buoc:1,mac:56,ten:'Số thứ nhất'},b:{min:10,max:99,buoc:1,mac:65,ten:'Số thứ hai'}},
 ve:(v)=>{const a=kep(v.a,10,99),b=kep(v.b,10,99),ca=Math.floor(a/10),cb=Math.floor(b/10);let s='';
  s+=TX(30,62,String(a),{c:26,d:1,m:'#c62828',a:'start'})+veQue(a,90,24).s+TX(30,152,String(b),{c:26,d:1,m:'#1565c0',a:'start'})+veQue(b,90,114).s;
  const dau=a>b?'>':a<b?'<':'=';let l1='So sánh chục: '+ca+' chục '+(ca>cb?'nhiều hơn':ca<cb?'ít hơn':'bằng')+' '+cb+' chục.';let l2=ca===cb?'Chục bằng nhau → so sánh đơn vị: '+(a%10)+(a%10>b%10?' > ':a%10<b%10?' < ':' = ')+(b%10)+'.':'';
  s+=RC(20,196,580,120,'#f3f6fb','#cfd8dc',12,1.2)+TX(310,226,l1,{c:17})+(l2?TX(310,254,l2,{c:17}):'')+TX(310,298,a+'  '+dau+'  '+b,{c:32,d:1,m:'#2e7d32'});return s},
 so:v=>{const a=kep(v.a,10,99),b=kep(v.b,10,99);return [['Số thứ nhất',String(a)],['Số thứ hai',String(b)],['Kết luận',a+(a>b?' > ':a<b?' < ':' = ')+b]]}});

/* ===== S9. Bài 23: Bảng các số từ 1 đến 100 ===== */
S.them({id:'th1_bang100',mon:'Toán',lop:[1],bai:'Bài 23',ten:'Bảng các số từ 1 đến 100',mota:'Kéo chấm xanh (hoặc thanh trượt) đến một số. Ô bên trái là số liền trước, ô bên phải là số liền sau; ô ngay trên kém 10, ô ngay dưới hơn 10.',kt:[620,360],
 tham:{so:{min:1,max:100,buoc:1,mac:45,ten:'Số đang chọn'}},
 ve:(v)=>{const n=kep(v.so,1,100),cs=33,x0=14,y0=14;let s='';
  for(let k=1;k<=100;k++){const r=Math.floor((k-1)/10),c=(k-1)%10,x=x0+c*cs,y=y0+r*cs;const f=k===n?'#ffcc80':(k===n-1||k===n+1)?'#c8e6c9':(k===n-10||k===n+10)?'#bbdefb':'#fff';s+=RC(x,y,cs,cs,f,'#90a4ae',0,1)+TX(x+cs/2,y+22,String(k),{c:14,d:k===n})}
  const L=[['Số đang chọn',n],['Liền trước',n>1?n-1:'–'],['Liền sau',n<100?n+1:'–'],['Ô trên (kém 10)',n>10?n-10:'–'],['Ô dưới (hơn 10)',n<=90?n+10:'–']];
  L.forEach(([t,x],i)=>{s+=RC(370,20+i*66,236,56,['#ffe0b2','#e8f5e9','#e8f5e9','#e3f2fd','#e3f2fd'][i],'#b0bec5',10,1.2)+TX(380,44+i*66,t,{c:15,a:'start',m:'#455a64'})+TX(596,62+i*66,String(x),{c:26,d:1,a:'end'})});return s},
 diem:[{id:'o',vitri:v=>{const n=kep(v.so,1,100);return [14+((n-1)%10)*33+16.5,14+Math.floor((n-1)/10)*33+16.5]},keo:(v,st,x,y)=>{const c=kep((x-14-16.5)/33,0,9),r=kep((y-14-16.5)/33,0,9);v.so=r*10+c+1}}],
 so:v=>{const n=kep(v.so,1,100);return [['Số',String(n)],['Liền trước',n>1?String(n-1):'–'],['Liền sau',n<100?String(n+1):'–']]}});

/* ===== S10. Bài 29–32: Cộng, trừ (không nhớ) trong phạm vi 100 với que tính và đặt tính ===== */
S.them({id:'th1_cong100',mon:'Toán',lop:[1],bai:'Bài 29',ten:'Cộng, trừ không nhớ trong phạm vi 100 (que tính và đặt tính)',mota:'Chọn hai số và phép tính. Bấm "Bước tiếp": tính hàng đơn vị trước (que lẻ), rồi tính hàng chục (bó que). Viết các chữ số thẳng cột.',kt:[620,360],
 tham:{a:{min:0,max:99,buoc:1,mac:41,ten:'Số thứ nhất (a)'},b:{min:0,max:99,buoc:1,mac:5,ten:'Số thứ hai (b)'},dau:{min:0,max:1,buoc:1,mac:1,ten:'Phép (1: +, 0: −)'}},
 trangthai:()=>({buoc:0}),khiDoi:(v,st)=>{st.buoc=0},
 ve:(v,st)=>{const a=kep(v.a,0,99),b=kep(v.b,0,99),cong=kep(v.dau,0,1)===1;let s='';
  const loi=cong?(a+b>99?'Tổng vượt quá 99 – chọn số nhỏ hơn.':(a%10)+(b%10)>9?'Phép cộng này có nhớ (học ở lớp 2) – chọn số khác.':''):(b>a?'Số bị trừ phải lớn hơn hoặc bằng số trừ.':(b%10)>(a%10)?'Phép trừ này có nhớ (học ở lớp 2) – chọn số khác.':'');
  if(cong){s+=veQue(a,20,20).s+veQue(b,20,100).s}else s+=veQue(a,20,40,{gach:st.buoc>=1&&!loi?b:0}).s;
  const x0=420,cw=56,y0=170;s+=RC(x0-40,y0-40,2*cw+80,34,'#e3f2fd','#1e88e5',0,1.2)+TX(x0+cw/2,y0-17,'Chục',{c:15,d:1,m:'#0d47a1'})+TX(x0+cw*1.5,y0-17,'Đơn vị',{c:15,d:1,m:'#0d47a1'});
  const dg=n=>[n>=10?String(Math.floor(n/10)):'',String(n%10)];[dg(a),dg(b)].forEach((r,i)=>r.forEach((t,j)=>{if(t)s+=TX(x0+cw*j+cw/2,y0+20+i*38,t,{c:28,d:1})}));
  s+=TX(x0-22,y0+40,cong?'+':'−',{c:30,d:1,m:'#c62828'})+`<line x1="${x0-34}" y1="${y0+66}" x2="${x0+2*cw+30}" y2="${y0+66}" stroke="#263238" stroke-width="2.5"/>`;
  if(loi){s+=TX(310,345,loi,{c:16,d:1,m:'#c62828'});return s}
  const r=cong?a+b:a-b,du=cong?(a%10)+(b%10):(a%10)-(b%10),ch=cong?Math.floor(a/10)+Math.floor(b/10):Math.floor(a/10)-Math.floor(b/10);
  s+=st.buoc>=1?TX(x0+cw*1.5,y0+100,String(du),{c:28,d:1,m:'#c62828'}):OQ(x0+cw*1.5,y0+90,34,32,18);
  s+=st.buoc>=2?(r>=10?TX(x0+cw/2,y0+100,String(ch),{c:28,d:1,m:'#c62828'}):''):OQ(x0+cw/2,y0+90,34,32,18);
  const L=['Bấm "Bước tiếp" để tính.',(cong?(a%10)+' cộng '+(b%10)+' bằng '+du:(a%10)+' trừ '+(b%10)+' bằng '+du)+', viết '+du+'.',(cong?Math.floor(a/10)+' cộng '+Math.floor(b/10)+' bằng '+ch:Math.floor(a/10)+' trừ '+Math.floor(b/10)+' bằng '+ch)+(r>=10?', viết '+ch+'.':' (không viết 0 ở hàng chục).'),a+(cong?' + ':' − ')+b+' = '+r];
  s+=TX(200,312,L[Math.min(st.buoc,2)],{c:16,m:'#37474f'})+(st.buoc>=2?TX(200,345,L[3],{c:24,d:1,m:'#2e7d32'}):'');return s},
 nut:[{ten:'Bước tiếp',lam:(v,st)=>{st.buoc=Math.min(2,st.buoc+1)}},{ten:'Làm lại',lam:(v,st)=>{st.buoc=0}}],
 so:(v,st)=>{const a=kep(v.a,0,99),b=kep(v.b,0,99),cong=kep(v.dau,0,1)===1;return [['Phép tính',a+(cong?' + ':' − ')+b],['Bước',String(st.buoc)+'/2'],['Kết quả',st.buoc>=2?String(cong?a+b:a-b):'?']]}});

/* ===== S11. Bài 26–27: Đo độ dài bằng thước có vạch chia xăng-ti-mét ===== */
S.them({id:'th1_thuoc',mon:'Toán',lop:[1],bai:'Bài 26',ten:'Đo độ dài bằng thước xăng-ti-mét',mota:'Kéo hai đầu bút chì (chấm xanh) hoặc thanh trượt. Độ dài = vạch ở cuối − vạch ở đầu. Đặt một đầu ở vạch 0 thì đọc ngay số ở đầu kia.',kt:[620,260],
 tham:{dau:{min:0,max:10,buoc:1,mac:0,ten:'Đầu bút ở vạch',dv:''},dai:{min:1,max:15,buoc:1,mac:6,ten:'Độ dài bút',dv:'cm'}},
 ve:(v)=>{const d=kep(v.dau,0,10),L=Math.min(kep(v.dai,1,15),15-d),c=d+L,u=36,x0=40,Y=150,X=x=>x0+x*u;let s='';
  s+=RC(X(d),Y-48,Math.max(6,L*u-20),24,'#ffca28','#f57f17',2,1.6)+RC(X(d),Y-48,10,24,'#ef9a9a','#c62828',1,1)+`<polygon points="${X(c)-20},${Y-48} ${X(c)},${Y-36} ${X(c)-20},${Y-24}" fill="#ffe0b2" stroke="#f57f17" stroke-width="1.5"/><polygon points="${X(c)-6},${Y-40} ${X(c)},${Y-36} ${X(c)-6},${Y-32}" fill="#424242"/>`;
  s+=`<line x1="${X(d)}" y1="${Y-58}" x2="${X(d)}" y2="${Y}" stroke="#1e88e5" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="${X(c)}" y1="${Y-58}" x2="${X(c)}" y2="${Y}" stroke="#1e88e5" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  s+=RC(x0-16,Y,15*u+32,52,'#fff9c4','#f9a825',4,1.8);for(let i=0;i<=15;i++){s+=`<line x1="${X(i)}" y1="${Y}" x2="${X(i)}" y2="${Y+16}" stroke="#37474f" stroke-width="1.6"/>`+TX(X(i),Y+36,String(i),{c:15,d:i===d||i===c,m:i===d||i===c?'#c62828':'#263238'});if(i<15)s+=`<line x1="${X(i)+u/2}" y1="${Y}" x2="${X(i)+u/2}" y2="${Y+9}" stroke="#78909c"/>`}
  s+=TX(310,36,'Bút chì dài: '+c+' − '+d+' = '+L+' cm',{c:24,d:1,m:'#0d47a1'});if(d>0)s+=TX(310,232,'Đầu bút không đặt ở vạch 0 nên phải lấy hiệu hai vạch.',{c:14,m:'#c62828'});return s},
 diem:[{id:'dau',vitri:v=>[40+kep(v.dau,0,10)*36,150-36],keo:(v,st,x)=>{const c=kep(v.dau,0,10)+kep(v.dai,1,15);const d=kep((x-40)/36,0,Math.min(10,c-1));v.dau=d;v.dai=c-d}},
  {id:'cuoi',vitri:v=>{const d=kep(v.dau,0,10);return [40+(d+Math.min(kep(v.dai,1,15),15-d))*36,150-36]},keo:(v,st,x)=>{const d=kep(v.dau,0,10);v.dai=kep((x-40)/36-d,1,15-d)}}],
 so:v=>{const d=kep(v.dau,0,10),L=Math.min(kep(v.dai,1,15),15-d);return [['Vạch đầu',String(d)],['Vạch cuối',String(d+L)],['Độ dài',L+' cm']]}});

/* ===== S12. Bài 34, 36: Xem giờ đúng – quay kim đồng hồ ===== */
S.them({id:'th1_dongho',mon:'Toán',lop:[1],bai:'Bài 34',ten:'Xem giờ đúng trên đồng hồ',mota:'Giờ đúng: kim dài chỉ số 12, kim ngắn chỉ số giờ. Kéo kim ngắn (chấm xanh) hoặc thanh trượt; chọn "Sau … giờ" rồi bấm Chạy để thấy kim quay.',kt:[620,340],hoatHinh:true,
 tham:{gio:{min:1,max:12,buoc:1,mac:3,ten:'Đồng hồ chỉ',dv:'giờ'},them:{min:0,max:12,buoc:1,mac:0,ten:'Sau … giờ',dv:'giờ'}},
 trangthai:()=>({xem:0}),khiDoi:(v,st)=>{st.xem=0},
 ve:(v,st,t)=>{const g=kep(v.gio,1,12),th=kep(v.them,0,12),k=st.xem?th:Math.min(th,t*0.8);const gg=g+k;let s=DONGHO(200,170,140,(gg%12)*30,(k%1)*360);
  const g2=((g-1+th)%12)+1;s+=RC(390,40,220,90,'#e3f2fd','#64b5f6',12,1.5)+TX(500,74,'Lúc đầu',{c:16,m:'#455a64'})+TX(500,114,g+' giờ',{c:32,d:1,m:'#0d47a1'});
  if(th>0){const xong=st.xem||t*0.8>=th;s+=RC(390,160,220,110,'#fff3e0','#ffb74d',12,1.5)+TX(500,192,'Sau '+th+' giờ',{c:16,m:'#455a64'})+(xong?TX(500,240,g2+' giờ',{c:32,d:1,m:'#c62828'}):OQ(500,228,60,44,26))}
  s+=TX(500,312,'Kim dài chỉ số 12',{c:14,m:'#c62828'});return s},
 diem:[{id:'kimngan',vitri:v=>{const a=(kep(v.gio,1,12)*30-90)*Math.PI/180;return [200+63*Math.cos(a),170+63*Math.sin(a)]},keo:(v,st,x,y)=>{let a=Math.atan2(y-170,x-200)*180/Math.PI+90;a=(a+360)%360;let h=Math.round(a/30)%12;v.gio=h===0?12:h;st.xem=0}}],
 nut:[{ten:'Xem kết quả',lam:(v,st)=>{st.xem=1}}],
 so:(v)=>{const g=kep(v.gio,1,12),th=kep(v.them,0,12);return [['Đồng hồ chỉ',g+' giờ'],['Sau '+th+' giờ',(((g-1+th)%12)+1)+' giờ']]}});

/* ===== S13. Bài 35–36: Các ngày trong tuần, xem lịch ===== */
const lui=(d,m,k)=>{let dd=d+k,mm=m;while(dd>SONGAY[mm-1]){dd-=SONGAY[mm-1];mm=mm%12+1}while(dd<1){mm=mm===1?12:mm-1;dd+=SONGAY[mm-1]}return [dd,mm]};
S.them({id:'th1_tuan',mon:'Toán',lop:[1],bai:'Bài 35',ten:'Hôm qua, hôm nay, ngày mai – các ngày trong tuần',mota:'Chọn hôm nay là thứ mấy, ngày bao nhiêu; kéo "Cách hôm nay" để đi tới (số dương) hoặc lùi lại (số âm). Một tuần có 7 ngày, sau Chủ nhật lại đến thứ Hai.',kt:[620,340],
 tham:{thu:{min:0,max:6,buoc:1,mac:0,ten:'Hôm nay (0 = Thứ Hai … 6 = CN)'},ngay:{min:1,max:31,buoc:1,mac:10,ten:'Ngày'},thang:{min:1,max:12,buoc:1,mac:5,ten:'Tháng'},cach:{min:-7,max:7,buoc:1,mac:1,ten:'Cách hôm nay',dv:'ngày'}},
 ve:(v)=>{const t=kep(v.thu,0,6),m=kep(v.thang,1,12),d=Math.min(kep(v.ngay,1,31),SONGAY[m-1]),k=kep(v.cach,-7,7),t2=((t+k)%7+7)%7,[d2,m2]=lui(d,m,k);let s='';
  THU.forEach((x,i)=>{const X=12+i*86;s+=RC(X,16,80,56,i===t?'#bbdefb':i===t2&&k!==0?'#ffe0b2':'#f5f5f5',i===t?'#1e88e5':i===t2&&k!==0?'#fb8c00':'#bdbdbd',10,2);const w=x.split(' ');s+=TX(X+40,w.length>1?40:50,w[0],{c:15,d:1,m:i===6?'#c62828':'#37474f'})+(w.length>1?TX(X+40,60,w[1],{c:15,d:1,m:'#37474f'}):'')});
  for(let i=0;i<6;i++)s+=`<path d="M${12+i*86+80} 44 l6 0" stroke="#9e9e9e" stroke-width="2"/>`;
  const to=(x,nh,th,dd,mm,mau)=>RC(x,110,170,190,'#fff','#b0bec5',10,2)+RC(x,110,170,40,mau,'none',10,0)+RC(x,136,170,14,mau,'none',0,0)+TX(x+85,138,'THÁNG '+mm,{c:18,d:1,m:'#fff'})+TX(x+85,222,String(dd),{c:58,d:1,m:th===6?'#c62828':'#1a237e'})+TX(x+85,270,THU[th],{c:18,d:1,m:th===6?'#c62828':'#37474f'})+TX(x+85,326,nh,{c:16,d:1,m:'#455a64'});
  s+=to(60,'Hôm nay',t,d,m,'#1e88e5');if(k!==0)s+=MUI(250,205,360,205,'#fb8c00',3)+TX(305,190,(k>0?'sau ':'trước ')+Math.abs(k)+' ngày',{c:14,d:1,m:'#e65100'})+to(380,k===1?'Ngày mai':k===-1?'Hôm qua':(k>0?'Sau ':'Trước ')+Math.abs(k)+' ngày',t2,d2,m2,'#fb8c00');return s},
 so:(v)=>{const t=kep(v.thu,0,6),m=kep(v.thang,1,12),d=Math.min(kep(v.ngay,1,31),SONGAY[m-1]),[dq,mq]=lui(d,m,-1),[dm,mm]=lui(d,m,1);return [['Hôm qua',THU[(t+6)%7]+', '+dq+'/'+mq],['Hôm nay',THU[t]+', '+d+'/'+m],['Ngày mai',THU[(t+1)%7]+', '+dm+'/'+mm]]}});

/* ===== S14. Bài 7, 9: Nhận dạng và đếm hình phẳng ===== */
const hinhVe=(k,x,y,z,c,hl)=>{const st=hl?'#d50000':'rgba(0,0,0,.35)',w=hl?4:1.5;if(k===0)return `<circle cx="${N(x)}" cy="${N(y)}" r="${N(22*z)}" fill="${c}" stroke="${st}" stroke-width="${w}"/>`;if(k===1)return RC(x-20*z,y-20*z,40*z,40*z,c,st,1,w);if(k===3)return RC(x-30*z,y-16*z,60*z,32*z,c,st,1,w);return `<polygon points="${N(x)},${N(y-23*z)} ${N(x+24*z)},${N(y+19*z)} ${N(x-24*z)},${N(y+19*z)}" fill="${c}" stroke="${st}" stroke-width="${w}"/>`};
const TENH=['hình tròn','hình vuông','hình tam giác','hình chữ nhật'],KH=['tron','vuong','tg','cn'];
S.them({id:'th1_hinh',mon:'Toán',lop:[1],bai:'Bài 7',ten:'Nhận dạng và đếm hình tròn, hình vuông, hình tam giác, hình chữ nhật',mota:'Đặt số hình mỗi loại; bấm "Tô …" để làm nổi bật và đánh số từng hình cùng loại. Hình khác màu, khác cỡ vẫn cùng tên nếu cùng dạng.',kt:[620,340],
 tham:{tron:{min:0,max:6,buoc:1,mac:2,ten:'Hình tròn'},vuong:{min:0,max:6,buoc:1,mac:3,ten:'Hình vuông'},tg:{min:0,max:6,buoc:1,mac:2,ten:'Hình tam giác'},cn:{min:0,max:6,buoc:1,mac:2,ten:'Hình chữ nhật'}},
 trangthai:()=>({hl:-1}),
 ve:(v,st)=>{const n=KH.map(k=>kep(v[k],0,6)),L=[];n.forEach((c,k)=>{for(let i=0;i<c;i++)L.push(k)});let sd=n.join('')*1+7;const R=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
  for(let i=L.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[L[i],L[j]]=[L[j],L[i]]}const M=['#ef9a9a','#90caf9','#a5d6a7','#fff59d','#ffcc80','#ce93d8'];let s=RC(6,6,608,300,'#fbfbf5','#d7ccc8',14,1.5);const cnt=[0,0,0,0];
  L.forEach((k,i)=>{const x=50+(i%8)*74+(R()-0.5)*10,y=48+Math.floor(i/8)*84+(R()-0.5)*10,z=0.8+R()*0.4;const hl=st.hl===k;s+=hinhVe(k,x,y,z,M[Math.floor(R()*6)],hl);if(hl){cnt[k]++;s+=`<circle cx="${N(x+22)}" cy="${N(y-22)}" r="11" fill="#d50000"/>`+TX(x+22,y-17,String(cnt[k]),{c:13,d:1,m:'#fff'})}});
  if(!L.length)s+=TX(310,160,'(Chưa có hình nào – kéo thanh trượt)',{c:16,m:'#8d6e63'});
  s+=TX(310,330,st.hl>=0?'Có '+n[st.hl]+' '+TENH[st.hl]+'.':'Bấm nút "Tô …" để đếm từng loại hình.',{c:18,d:1,m:st.hl>=0?'#d50000':'#546e7a'});return s},
 nut:[0,1,2,3].map(k=>({ten:'Tô '+TENH[k],lam:(v,st)=>{st.hl=k}})).concat([{ten:'Bỏ tô',lam:(v,st)=>{st.hl=-1}}]),
 so:v=>KH.map((k,i)=>[TENH[i],String(kep(v[k],0,6))])});

/* ===== S15. Bài 15: Vị trí – trên, dưới, trái, phải, trước, sau, ở giữa ===== */
const VT=['ở trên cái bàn','ở dưới gầm bàn','ở bên trái cái bàn','ở bên phải cái bàn','ở trong hộp (trên bàn)'];
const VTXY=[[310,118],[310,268],[120,250],[500,250],[310,150]];
S.them({id:'th1_vitri',mon:'Toán',lop:[1],bai:'Bài 15',ten:'Vị trí: trên – dưới, bên trái – bên phải',mota:'Kéo quả bóng (chấm xanh) đến các chỗ khác nhau quanh cái bàn, hoặc chọn vị trí bằng thanh trượt. Câu mô tả vị trí đổi theo.',kt:[620,340],
 tham:{vt:{min:0,max:4,buoc:1,mac:0,ten:'Vị trí (0 trên, 1 dưới, 2 trái, 3 phải, 4 trong hộp)'}},
 trangthai:()=>({x:null,y:null}),khiDoi:(v,st)=>{st.x=null;st.y=null},
 ve:(v,st)=>{const vt=kep(v.vt,0,4);const [x,y]=st.x!=null?[st.x,st.y]:VTXY[vt];let s=RC(0,300,620,40,'#d7ccc8','none',0,0);
  s+=RC(200,170,220,18,'#a1887f','#5d4037',4,2)+RC(214,188,16,112,'#8d6e63','#5d4037',2,1.5)+RC(390,188,16,112,'#8d6e63','#5d4037',2,1.5);
  s+=RC(270,120,80,50,vt===4&&st.x==null?'rgba(255,183,77,.35)':'rgba(255,183,77,.9)','#e65100',4,2);
  s+=TH1V.bongda(x,y,1.6);if(vt===4&&st.x==null)s+=RC(270,140,80,30,'rgba(255,183,77,.95)','#e65100',0,2);
  s+=TX(120,40,'bên trái',{c:16,d:1,m:'#6d4c41'})+TX(500,40,'bên phải',{c:16,d:1,m:'#6d4c41'})+MUI(200,34,60,34,'#8d6e63',2)+MUI(420,34,560,34,'#8d6e63',2);
  s+=TX(310,80,'Quả bóng '+VT[vt]+'.',{c:22,d:1,m:'#c62828'});return s},
 diem:[{id:'bong',vitri:(v,st)=>st.x!=null?[st.x,st.y]:VTXY[kep(v.vt,0,4)],keo:(v,st,x,y)=>{x=Math.max(30,Math.min(590,x));y=Math.max(100,Math.min(290,y));st.x=x;st.y=y;
  v.vt=(x>=270&&x<=350&&y>=120&&y<=170)?4:(x>=200&&x<=420&&y<170)?0:(x>=200&&x<=420&&y>188)?1:(x<200?2:3)}}],
 so:v=>[['Vị trí của quả bóng',VT[kep(v.vt,0,4)]]]});

/* ===== S16. Bài 14: Khối lập phương, khối hộp chữ nhật (xoay khối) ===== */
S.them({id:'th1_khoi',mon:'Toán',lop:[1],bai:'Bài 14',ten:'Khối lập phương và khối hộp chữ nhật',mota:'Chọn khối rồi kéo thanh trượt (hoặc bấm Chạy) để xoay khối. Khối lập phương có 6 mặt đều là hình vuông bằng nhau; khối hộp chữ nhật có 6 mặt, các mặt là hình chữ nhật (có thể có hai mặt vuông).',kt:[620,340],hoatHinh:true,
 tham:{loai:{min:0,max:1,buoc:1,mac:0,ten:'Khối (0: lập phương, 1: hộp chữ nhật)'},goc:{min:0,max:90,buoc:5,mac:30,ten:'Góc xoay',dv:'°'}},
 ve:(v,st,t)=>{const lp=kep(v.loai,0,1)===0,g=((+v.goc||0)+t*40)*Math.PI/180,[A,B,C]=lp?[110,110,110]:[190,90,110];const P=[];for(const x of [-A/2,A/2])for(const y of [-C/2,C/2])for(const z of [-B/2,B/2]){const X=x*Math.cos(g)-z*Math.sin(g),Z=x*Math.sin(g)+z*Math.cos(g);P.push([210+X,170-y+Z*0.35,Z])}
  const F=[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]],MAU=lp?['#ffcc80','#ffcc80','#ffb74d','#ffe0b2','#ffa726','#ffa726']:['#90caf9','#90caf9','#64b5f6','#bbdefb','#42a5f5','#42a5f5'];
  const ds=F.map((f,i)=>({f,i,z:f.reduce((s,k)=>s+P[k][2],0)/4})).sort((a,b)=>b.z-a.z);let s='';
  ds.forEach(o=>{s+=`<polygon points="${o.f.map(k=>N(P[k][0])+','+N(P[k][1])).join(' ')}" fill="${MAU[o.i]}" stroke="#37474f" stroke-width="2" stroke-linejoin="round" opacity=".96"/>`});
  s+=RC(400,40,210,240,'#f3f6fb','#cfd8dc',12,1.2)+TX(505,76,lp?'Khối lập phương':'Khối hộp chữ nhật',{c:18,d:1,m:lp?'#e65100':'#1565c0'})+TX(505,116,'Số mặt: 6',{c:17})+TX(505,152,lp?'Các mặt: hình vuông':'Các mặt: hình chữ nhật',{c:15})+TX(505,182,lp?'(các mặt bằng nhau)':'(dài, rộng, cao khác nhau)',{c:13,m:'#546e7a'})+TX(505,226,lp?'Ví dụ: con xúc xắc,':'Ví dụ: hộp bút, viên gạch,',{c:14,m:'#455a64'})+TX(505,248,lp?'khối rubik':'hộp sữa, tủ lạnh',{c:14,m:'#455a64'});return s},
 so:v=>[['Khối',kep(v.loai,0,1)===0?'lập phương':'hộp chữ nhật'],['Số mặt','6']]});

})();
;
/* sim_th2.js — MÔ PHỎNG TƯƠNG TÁC TOÁN LỚP 2 (KNTT) – TLGV_SIM. Tự biên soạn.
   Mỗi mô phỏng nạp được số liệu của câu hỏi qua TLGV_SIM.mo('<id>', {<tham>: giá trị}). */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM;
const f=x=>String(Math.round(x*10)/10);
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const so=x=>{x=Math.round(x);const s=String(Math.abs(x));return (x<0?'−':'')+(s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s)};
const TX=(x,y,s,o={})=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||16}" fill="${o.m||'#263238'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic" font-family="Times New Roman, serif"':''}>${E(s)}</text>`;
const L=(x1,y1,x2,y2,m='#37474f',w=1.6,ex='')=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${m}" stroke-width="${w}"${ex?' '+ex:''}/>`;
const R=(x,y,w,h,o={})=>`<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0,w))}" height="${f(Math.max(0,h))}" rx="${o.r||0}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}${o.o!=null?' opacity="'+o.o+'"':''}/>`;
const C=(x,y,r,o={})=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="4 3"':''}/>`;
const PG=(pts,o={})=>`<polygon points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"/>`;
const PL=(pts,o={})=>`<polyline points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="none" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.6:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const MUI=(x1,y1,x2,y2,m='#546e7a',w=2,h=9)=>{const a=Math.atan2(y2-y1,x2-x1);return L(x1,y1,x2-Math.cos(a)*h*.6,y2-Math.sin(a)*h*.6,m,w)+`<polygon points="${f(x2)},${f(y2)} ${f(x2-h*Math.cos(a-.4))},${f(y2-h*Math.sin(a-.4))} ${f(x2-h*Math.cos(a+.4))},${f(y2-h*Math.sin(a+.4))}" fill="${m}"/>`};
const CUNG=(x1,x2,y,h,m)=>`<path d="M${f(x1)} ${f(y)} Q${f((x1+x2)/2)} ${f(y-h)} ${f(x2)} ${f(y)}" fill="none" stroke="${m}" stroke-width="2"/>`;
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));
/* đồ vật */
const IC={
 cam:(x,y)=>`<circle cx="${f(x)}" cy="${f(y+2)}" r="12" fill="#ffb74d" stroke="#ef6c00" stroke-width="1.2"/><ellipse cx="${f(x+4)}" cy="${f(y-10)}" rx="5" ry="2.6" fill="#66bb6a"/>`,
 tao:(x,y)=>`<circle cx="${f(x)}" cy="${f(y+2)}" r="12" fill="#ef9a9a" stroke="#c62828" stroke-width="1.2"/><path d="M${f(x)} ${f(y-9)} q3 -6 7 -7" stroke="#6d4c41" stroke-width="2" fill="none"/>`,
 hoa:(x,y)=>[0,72,144,216,288].map(a=>{const r=a*Math.PI/180;return `<circle cx="${f(x+7*Math.cos(r))}" cy="${f(y+7*Math.sin(r))}" r="6" fill="#f48fb1" stroke="#ad1457" stroke-width=".8"/>`}).join('')+`<circle cx="${f(x)}" cy="${f(y)}" r="4.5" fill="#fff176"/>`,
 sao:(x,y)=>{let p=[];for(let k=0;k<10;k++){const r=k%2?5.5:13,a=-Math.PI/2+k*Math.PI/5;p.push([x+r*Math.cos(a),y+r*Math.sin(a)])}return PG(p,{f:'#fff176',m:'#f9a825',w:1.2})},
 keo:(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="#ce93d8" stroke="#6a1b9a" stroke-width="1.1"/><polygon points="${f(x-7)},${f(y)} ${f(x-14)},${f(y-5)} ${f(x-14)},${f(y+5)}" fill="#e1bee7"/><polygon points="${f(x+7)},${f(y)} ${f(x+14)},${f(y-5)} ${f(x+14)},${f(y+5)}" fill="#e1bee7"/>`,
 bi:(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="9" fill="#80cbc4" stroke="#00695c" stroke-width="1.2"/><circle cx="${f(x-3)}" cy="${f(y-3)}" r="2.6" fill="#e0f2f1"/>`,
 ga:(x,y)=>`<ellipse cx="${f(x+2)}" cy="${f(y+4)}" rx="12" ry="9" fill="#ffcc80" stroke="#e65100" stroke-width="1.1"/><circle cx="${f(x-8)}" cy="${f(y-6)}" r="6.5" fill="#ffcc80" stroke="#e65100" stroke-width="1.1"/><path d="M${f(x-11)} ${f(y-12)} l3 -5 l3 4 l3 -4 l1 6z" fill="#ef5350"/><polygon points="${f(x-14)},${f(y-7)} ${f(x-19)},${f(y-5)} ${f(x-14)},${f(y-3)}" fill="#fb8c00"/>`,
 vit:(x,y)=>`<ellipse cx="${f(x+2)}" cy="${f(y+5)}" rx="13" ry="8" fill="#fff59d" stroke="#f9a825" stroke-width="1.1"/><circle cx="${f(x-8)}" cy="${f(y-5)}" r="6.5" fill="#fff59d" stroke="#f9a825" stroke-width="1.1"/><ellipse cx="${f(x-16)}" cy="${f(y-3)}" rx="4.5" ry="2.4" fill="#fb8c00"/>`,
 trung:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="8" ry="11" fill="#fff8e1" stroke="#bcaaa4" stroke-width="1.3"/>`,
 ca:(x,y)=>`<ellipse cx="${f(x-2)}" cy="${f(y)}" rx="12" ry="7" fill="#ffab91" stroke="#d84315" stroke-width="1.1"/><polygon points="${f(x+8)},${f(y)} ${f(x+16)},${f(y-7)} ${f(x+16)},${f(y+7)}" fill="#ffccbc" stroke="#d84315" stroke-width="1.1"/><circle cx="${f(x-8)}" cy="${f(y-2)}" r="1.5" fill="#333"/>`,
 xoai:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y+2)}" rx="14" ry="10" fill="#fff176" stroke="#9e9d24" stroke-width="1.1" transform="rotate(-25 ${f(x)} ${f(y+2)})"/>`,
 but:(x,y)=>`<rect x="${f(x-4)}" y="${f(y-12)}" width="8" height="18" fill="#fff176" stroke="#f9a825" stroke-width="1.1"/><polygon points="${f(x-4)},${f(y+6)} ${f(x+4)},${f(y+6)} ${f(x)},${f(y+13)}" fill="#ffe0b2" stroke="#f9a825" stroke-width="1"/>`};
const VAT=['cam','tao','hoa','keo','bi','trung','but','sao','ga','vit','ca'],TENVAT=['quả cam','quả táo','bông hoa','cái kẹo','viên bi','quả trứng','cái bút','ngôi sao','con gà','con vịt','con cá'];
const ic=(k,x,y)=>(IC[k]||IC.bi)(x,y);
const HOI=(x,y,w=30,h=26)=>R(x-w/2,y-h/2,w,h,{f:'#fff8d6',m:'#f9a825',r:5,w:1.6,d:1})+TX(x,y+6,'?',{b:1,m:'#e65100',c:17});

/* ============ 1) Đồng hồ – quay kim ============ */
const BUOI=g=>g===0||g===24?'đêm':g<=10?'sáng':g<=12?'trưa':g<=18?'chiều':g<=21?'tối':'đêm';
const DOCGIO=(g,p)=>{const h12=g%12===0?12:g%12;return h12+' giờ'+(p?' '+p+' phút':'')+' '+BUOI(g)};
S.them({id:'th2_dongho',mon:'Toán',lop:[2],bai:'Bài 29',ten:'Quay kim đồng hồ – giờ, phút, buổi trong ngày',
 mota:'Kéo đầu kim phút (dài, xanh) hoặc kim giờ (ngắn, đỏ), hoặc dùng thanh trượt. Kim phút chỉ số 3 là 15 phút, chỉ số 6 là 30 phút. Một ngày có 24 giờ: 13 giờ còn gọi là 1 giờ chiều, 20 giờ là 8 giờ tối.',
 kt:[620,360],tham:{gio:{min:0,max:23,buoc:1,mac:9,ten:'Giờ'},phut:{min:0,max:55,buoc:5,mac:15,ten:'Phút'}},
 ve:(v)=>{const cx=180,cy=180,r=150;let s=C(cx,cy,r+8,{f:'#fff3e0',m:'#ef6c00',w:4})+C(cx,cy,r,{f:'#fff',m:'#90a4ae',w:1.5});
  for(let i=0;i<60;i++){const a=i*6*Math.PI/180,lg=i%5===0;s+=L(cx+(r-(lg?14:7))*Math.sin(a),cy-(r-(lg?14:7))*Math.cos(a),cx+r*Math.sin(a),cy-r*Math.cos(a),'#455a64',lg?2.4:1)}
  for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;s+=TX(cx+(r-32)*Math.sin(a),cy-(r-32)*Math.cos(a)+7,String(i),{c:22,b:1})}
  const am=v.phut*6*Math.PI/180,ah=((v.gio%12)+v.phut/60)*30*Math.PI/180;
  s+=L(cx,cy,cx+(r-58)*Math.sin(ah),cy-(r-58)*Math.cos(ah),'#e53935',8)+L(cx,cy,cx+(r-20)*Math.sin(am),cy-(r-20)*Math.cos(am),'#1e88e5',5)+C(cx,cy,8,{f:'#37474f',m:'#37474f'});
  const hh=String(v.gio).padStart(2,'0')+':'+String(v.phut).padStart(2,'0');
  s+=R(380,60,200,70,{f:'#263238',m:'#000',r:10,w:2})+TX(480,110,hh,{c:40,b:1,m:'#76ff03'});
  s+=TX(480,170,'Buổi '+BUOI(v.gio),{c:20,b:1,m:'#ef6c00'})+TX(480,210,DOCGIO(v.gio,v.phut),{c:18})+(v.gio>12?TX(480,245,v.gio+' giờ = '+(v.gio-12)+' giờ '+BUOI(v.gio),{c:16,m:'#6a1b9a'}):'');
  s+=TX(480,300,'Kim phút chỉ số '+(v.phut===0?12:v.phut/5),{c:15,m:'#1e88e5'});return s},
 diem:[{id:'phut',vitri:v=>{const a=v.phut*6*Math.PI/180;return [180+130*Math.sin(a),180-130*Math.cos(a)]},keo:(v,st,x,y)=>{let a=Math.atan2(x-180,180-y)*180/Math.PI;if(a<0)a+=360;let p=Math.round(a/30)*5%60;const old=v.phut;if(old>=45&&p<=10)v.gio=(v.gio+1)%24;else if(old<=10&&p>=45)v.gio=(v.gio+23)%24;v.phut=p}},
  {id:'gio',vitri:v=>{const a=((v.gio%12)+v.phut/60)*30*Math.PI/180;return [180+92*Math.sin(a),180-92*Math.cos(a)]},keo:(v,st,x,y)=>{let a=Math.atan2(x-180,180-y)*180/Math.PI;if(a<0)a+=360;let h=Math.round(a/30-v.phut/60)%12;if(h<0)h+=12;v.gio=(v.gio>=12?12:0)+h}}],
 nut:[{ten:'+ 15 phút',lam:v=>{let m=v.gio*60+v.phut+15;m%=1440;v.gio=Math.floor(m/60);v.phut=m%60}},{ten:'+ 1 giờ',lam:v=>{v.gio=(v.gio+1)%24}}],
 so:v=>[['Đồng hồ điện tử',String(v.gio).padStart(2,'0')+':'+String(v.phut).padStart(2,'0')],['Đọc là',DOCGIO(v.gio,v.phut)],['Buổi',BUOI(v.gio)]]});

/* ============ 2) Tờ lịch tháng ============ */
const THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const soNgay=(t,n)=>new Date(Date.UTC(n,t,0)).getUTCDate();
S.them({id:'th2_lich',mon:'Toán',lop:[2],bai:'Bài 30',ten:'Xem lịch tháng – ngày nào là thứ mấy?',
 mota:'Chọn tháng, năm và ngày. Tờ lịch tô đậm ngày đã chọn. Đếm theo cột để biết thứ; một tuần có 7 ngày nên cùng cột thì cách nhau 7 ngày. Tháng 4, 6, 9, 11 có 30 ngày; tháng 2 có 28 hoặc 29 ngày; các tháng còn lại có 31 ngày.',
 kt:[620,400],tham:{thang:{min:1,max:12,buoc:1,mac:3,ten:'Tháng'},nam:{min:2024,max:2028,buoc:1,mac:2026,ten:'Năm'},ngay:{min:1,max:31,buoc:1,mac:8,ten:'Ngày'}},
 khiDoi:v=>{v.ngay=Math.min(v.ngay,soNgay(v.thang,v.nam))},
 ve:v=>{const N=soNgay(v.thang,v.nam),d1=new Date(Date.UTC(v.nam,v.thang-1,1)).getUTCDay(),col=d=>(d+6)%7;const ng=Math.min(v.ngay,N);
  let s=R(20,10,580,380,{f:'#fff',m:'#e57373',r:14,w:3})+R(20,10,580,50,{f:'#ef5350',m:'#ef5350',r:14,w:0})+R(20,40,580,20,{f:'#ef5350',m:'#ef5350',w:0})+TX(310,46,'THÁNG '+v.thang+' – '+v.nam,{c:24,b:1,m:'#fff'});
  const cw=80,x0=30,y0=66;['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'].forEach((t,i)=>{s+=R(x0+i*cw,y0,cw,30,{f:i===6?'#ffebee':'#fce4ec',m:'#fff',w:1})+TX(x0+i*cw+cw/2,y0+20,t,{c:13,b:1,m:i===6?'#c62828':'#37474f'})});
  let r=0;for(let d=1;d<=N;d++){const c=col((d1+d-1)%7);r=Math.floor((col(d1)+d-1)/7);const x=x0+c*cw,y=y0+34+r*48;const chon=d===ng;
   s+=R(x+2,y,cw-4,44,{f:chon?'#fff59d':'#fafafa',m:chon?'#f9a825':'#eceff1',r:6,w:chon?2.5:1})+TX(x+cw/2,y+30,String(d),{c:20,b:chon,m:c===6?'#c62828':'#263238'})}
  return s},
 so:v=>{const N=soNgay(v.thang,v.nam),ng=Math.min(v.ngay,N),w=new Date(Date.UTC(v.nam,v.thang-1,ng)).getUTCDay();return [['Ngày '+ng+' tháng '+v.thang,THU[w]],['Tháng '+v.thang+' có',N+' ngày'],['Ngày 1 tháng '+v.thang,THU[new Date(Date.UTC(v.nam,v.thang-1,1)).getUTCDay()]]]}});

/* ============ 3) Nhảy trên tia số ============ */
const BUOCTS=[1,10,100];
S.them({id:'th2_tiaso',mon:'Toán',lop:[2],bai:'Bài 2',ten:'Nhảy trên tia số – liền trước, liền sau, đếm thêm',
 mota:'Chọn số bắt đầu a, số bước nhảy n và độ dài mỗi bước (1, 10 hoặc 100). Bấm Chạy để chú ếch nhảy. Nhảy sang phải là cộng (số lớn dần), sang trái là trừ. Liền sau = thêm 1, liền trước = bớt 1.',
 kt:[640,260],hoatHinh:true,tham:{a:{min:0,max:1000,buoc:1,mac:8,ten:'Bắt đầu a'},n:{min:0,max:10,buoc:1,mac:3,ten:'Số bước n'},kieu:{min:0,max:2,buoc:1,mac:0,ten:'Bước 1|10|100'},tru:{min:0,max:1,buoc:1,mac:0,ten:'0: phải (+) 1: trái (−)'}},
 ve:(v,st,t)=>{const s0=BUOCTS[v.kieu]||1,sg=v.tru?-1:1;let n=v.n;while(n>0&&(v.a+sg*n*s0<0||v.a+sg*n*s0>1000))n--;const kq=v.a+sg*n*s0;
  const lo=Math.min(v.a,kq),hi=Math.max(v.a,kq),TOP=Math.max(1000,hi);let jl=Math.round((lo-v.a)/s0)-1,jh=Math.round((hi-v.a)/s0)+1;const jmin=Math.ceil(-v.a/s0),jmax=Math.floor((TOP-v.a)/s0);jl=Math.max(jl,jmin);jh=Math.min(jh,jmax);
  while(jh-jl<10){if(jh<jmax)jh++;else if(jl>jmin)jl--;else break}const st0=v.a+jl*s0,cnt=Math.max(1,jh-jl);
  const x0=40,W=560,u=W/cnt,px=x=>x0+(x-st0)/s0*u;let s=MUI(20,170,620,170,'#37474f',2);
  for(let k=0;k<=cnt;k++){const x=st0+k*s0;s+=L(px(x),162,px(x),178,'#37474f',2)+TX(px(x),202,so(x),{c:cnt>12?12:14})}
  const hop=Math.min(n,Math.floor(t*1.6));for(let k=0;k<n;k++){const xa=px(v.a+sg*k*s0),xb=px(v.a+sg*(k+1)*s0);if(k<hop)s+=CUNG(xa,xb,160,46,v.tru?'#e53935':'#1e88e5')+TX((xa+xb)/2,120,(v.tru?'−':'+')+so(s0),{c:13,m:v.tru?'#c62828':'#1565c0'})}
  const fr=Math.min(1,t*1.6-hop),k0=Math.min(hop,n);let fx=px(v.a+sg*k0*s0),fy=150;if(hop<n){const xa=px(v.a+sg*hop*s0),xb=px(v.a+sg*(hop+1)*s0);fx=xa+(xb-xa)*fr;fy=150-Math.sin(Math.PI*fr)*40}
  s+=`<ellipse cx="${f(fx)}" cy="${f(fy)}" rx="14" ry="10" fill="#81c784" stroke="#2e7d32" stroke-width="1.5"/><circle cx="${f(fx-6)}" cy="${f(fy-9)}" r="4" fill="#fff" stroke="#2e7d32"/><circle cx="${f(fx+6)}" cy="${f(fy-9)}" r="4" fill="#fff" stroke="#2e7d32"/><circle cx="${f(fx-6)}" cy="${f(fy-9)}" r="1.6" fill="#000"/><circle cx="${f(fx+6)}" cy="${f(fy-9)}" r="1.6" fill="#000"/>`;
  s+=C(px(v.a),170,6,{f:'#ffb300',m:'#ff6f00'});if(hop>=n)s+=C(px(kq),170,7,{f:'#e53935',m:'#b71c1c'});
  s+=TX(320,34,'Bắt đầu '+so(v.a)+', nhảy '+n+' bước sang '+(v.tru?'trái':'phải')+', mỗi bước '+(v.tru?'− ':'+ ')+so(s0),{c:16,b:1});if(n<=6){const ch=[];for(let k=0;k<=Math.min(hop,n);k++)ch.push(so(v.a+sg*k*s0));s+=TX(320,64,ch.join(' → ')+(hop>=n?'':' → …'),{c:18,m:'#1565c0'})}else if(hop>=n)s+=TX(320,64,'Dừng ở số '+so(kq),{c:18,m:'#1565c0'});if(n!==v.n)s+=TX(320,92,'(Chỉ nhảy được '+n+' bước để không ra ngoài 0 – 1 000)',{c:12,m:'#c62828'});return s},
 so:v=>[['Số liền trước của '+so(v.a),v.a>0?so(v.a-1):'–'],['Số liền sau của '+so(v.a),so(v.a+1)]]});

/* ============ 4) Cộng, trừ qua 10 bằng khung 10 ô ============ */
S.them({id:'th2_qua10',mon:'Toán',lop:[2],bai:'Bài 7',ten:'Cộng, trừ qua 10 – tách để làm tròn 10',
 mota:'Phép cộng: bấm "Bước tiếp" để chuyển bớt chấm xanh sang khung đỏ cho đủ 10, rồi cộng phần còn lại (9 + 5 = 9 + 1 + 4 = 10 + 4 = 14). Phép trừ (tru = 1): tách số bị trừ thành 10 và đơn vị, lấy 10 trừ trước rồi cộng phần còn lại.',
 kt:[640,330],tham:{a:{min:1,max:18,buoc:1,mac:9,ten:'Số thứ nhất a'},b:{min:1,max:9,buoc:1,mac:5,ten:'Số thứ hai b'},tru:{min:0,max:1,buoc:1,mac:0,ten:'0: cộng 1: trừ'}},
 trangthai:()=>({k:0}),khiDoi:(v,st)=>{st.k=0},
 nut:[{ten:'Bước tiếp ▶',lam:(v,st)=>{st.k=Math.min(3,st.k+1)}},{ten:'Làm lại',lam:(v,st)=>{st.k=0}}],
 ve:(v,st)=>{const sz=34,fr=(x,y)=>{let g=R(x,y,5*sz,2*sz,{f:'#fff',m:'#78909c',w:1.6});for(let i=1;i<5;i++)g+=L(x+i*sz,y,x+i*sz,y+2*sz,'#b0bec5',1);return g+L(x,y+sz,x+5*sz,y+sz,'#b0bec5',1)};
  const pos=(x,y,i)=>[x+(i%5)*sz+sz/2,y+Math.floor(i/5)*sz+sz/2];let s='';
  if(!v.tru){const a=Math.min(10,v.a),b=v.b,can=10-a,chuyen=st.k>=1?Math.min(can,b):0;const X1=40,X2=380,Y=70;
   s+=fr(X1,Y)+fr(X2,Y)+TX(X1+2.5*sz,Y-14,'a = '+a,{b:1,m:'#c62828'})+TX(X2+2.5*sz,Y-14,'b = '+b,{b:1,m:'#1565c0'});
   for(let i=0;i<a;i++){const p=pos(X1,Y,i);s+=C(p[0],p[1],12,{f:'#ef9a9a',m:'#c62828'})}
   for(let i=0;i<chuyen;i++){const p=pos(X1,Y,a+i);s+=C(p[0],p[1],12,{f:'#90caf9',m:'#1565c0'})}
   for(let i=chuyen;i<b;i++){const p=pos(X2,Y,i-chuyen);s+=C(p[0],p[1],12,{f:'#90caf9',m:'#1565c0'})}
   if(st.k>=1&&chuyen)s+=MUI(X2-10,Y+sz,X1+5*sz+20,Y+sz,'#6a1b9a',2.5)+TX((X1+5*sz+X2)/2,Y+sz-10,'chuyển '+chuyen,{c:13,m:'#6a1b9a'});
   const L1=a+' + '+b+' = ?',L2=st.k>=1?'Tách '+b+' = '+chuyen+' + '+(b-chuyen):'',L3=st.k>=2?a+' + '+chuyen+' = '+(a+chuyen)+(b-chuyen?';  '+(a+chuyen)+' + '+(b-chuyen)+' = '+(a+b):''):'',L4=st.k>=3?a+' + '+b+' = '+(a+b):'';
   s+=TX(320,Y+2*sz+50,L1,{c:22,b:1})+TX(320,Y+2*sz+82,L2,{c:18,m:'#6a1b9a'})+TX(320,Y+2*sz+112,L3,{c:18})+TX(320,Y+2*sz+148,L4,{c:24,b:1,m:'#2e7d32'});return s}
  const a=Math.max(v.a,10),b=Math.min(v.b,a),d=a-10,X1=40,X2=380,Y=70;s+=fr(X1,Y)+fr(X2,Y)+TX(X1+2.5*sz,Y-14,'10',{b:1})+TX(X2+2.5*sz,Y-14,String(d),{b:1});
  for(let i=0;i<10;i++){const p=pos(X1,Y,i);s+=C(p[0],p[1],12,{f:'#a5d6a7',m:'#2e7d32'});if(st.k>=1&&i>=10-b)s+=L(p[0]-10,p[1]-10,p[0]+10,p[1]+10,'#c62828',3)+L(p[0]-10,p[1]+10,p[0]+10,p[1]-10,'#c62828',3)}
  for(let i=0;i<d;i++){const p=pos(X2,Y,i);s+=C(p[0],p[1],12,{f:'#a5d6a7',m:'#2e7d32'})}
  const L1=a+' − '+b+' = ?',L2=st.k>=1?'Tách '+a+' = 10 + '+d:'',L3=st.k>=2?'10 − '+b+' = '+(10-b)+';  '+(10-b)+' + '+d+' = '+(a-b):'',L4=st.k>=3?a+' − '+b+' = '+(a-b):'';
  s+=TX(320,Y+2*sz+50,L1,{c:22,b:1})+TX(320,Y+2*sz+82,L2,{c:18,m:'#6a1b9a'})+TX(320,Y+2*sz+112,L3,{c:18})+TX(320,Y+2*sz+148,L4,{c:24,b:1,m:'#2e7d32'});if(v.a<10)s+=TX(320,40,'(Phép trừ qua 10: số bị trừ từ 11 đến 18)',{c:12,m:'#c62828'});return s},
 so:(v,st)=>[['Bước',st.k+' / 3']]});

/* ============ 5) Đặt tính cộng, trừ (có nhớ) từng bước ============ */
S.them({id:'th2_dattinh',mon:'Toán',lop:[2],bai:'Bài 20',ten:'Đặt tính cộng, trừ có nhớ – từng hàng',
 mota:'Viết các chữ số cùng hàng thẳng cột (đơn vị dưới đơn vị, chục dưới chục, trăm dưới trăm). Bấm "Tính hàng tiếp" để tính từ phải sang trái: cộng quá 10 thì viết chữ số đơn vị, NHỚ 1 sang hàng bên trái; trừ không đủ thì mượn 1 chục (lấy 10 cộng thêm) rồi trả 1 vào số trừ ở hàng bên trái.',
 kt:[640,400],tham:{a:{min:0,max:999,buoc:1,mac:36,ten:'Số thứ nhất'},b:{min:0,max:999,buoc:1,mac:17,ten:'Số thứ hai'},tru:{min:0,max:1,buoc:1,mac:0,ten:'0: cộng 1: trừ'}},
 trangthai:()=>({k:0}),khiDoi:(v,st)=>{st.k=0},
 nut:[{ten:'Tính hàng tiếp ▶',lam:(v,st)=>{st.k=Math.min(3,st.k+1)}},{ten:'Làm lại',lam:(v,st)=>{st.k=0}}],
 ve:(v,st)=>{const a=v.a,b=v.b,tru=v.tru;let s='';if(tru&&a<b)return TX(320,190,'Số bị trừ phải lớn hơn hoặc bằng số trừ.',{c:18,m:'#c62828'});
  if(!tru&&a+b>1000)return TX(320,190,'Tổng vượt quá 1 000 (ngoài phạm vi lớp 2).',{c:18,m:'#c62828'});
  const kq=tru?a-b:a+b,nc=Math.max(String(a).length,String(b).length,String(kq).length,2),dg=(x,i)=>Math.floor(x/Math.pow(10,i))%10;
  const ten=['Đơn vị','Chục','Trăm','Nghìn'],col=['#f8bbd0','#c8e6c9','#bbdefb','#ffe0b2'];const X0=330,cw=64;const cx=i=>X0+(nc-1-i)*cw;
  for(let i=0;i<nc;i++)s+=R(cx(i)-cw/2+3,20,cw-6,34,{f:col[i],m:'none',r:6,w:0})+TX(cx(i),43,ten[i],{c:12,b:1});
  const viet=(x,y,i)=>i<String(x).length?TX(cx(i),y,String(dg(x,i)),{c:34,b:1}):'';
  for(let i=0;i<nc;i++){s+=viet(a,110,i)+viet(b,160,i)}s+=TX(X0-nc*cw+cw/2-10,140,tru?'−':'+',{c:34,b:1})+L(X0-nc*cw+cw/2+10,176,X0+cw/2,176,'#263238',3);
  /* tính từng hàng */
  let nho=0,ghi=[];for(let i=0;i<nc;i++){const da=dg(a,i),db=dg(b,i);if(!tru){const t=da+db+nho;ghi.push({d:t%10,n:t>=10?1:0,t:da+' + '+db+(nho?' + 1 (nhớ)':'')+' = '+t});nho=t>=10?1:0}else{let t=da-db-nho,m=0;if(t<0){t+=10;m=1}ghi.push({d:t,n:m,t:(m?(da+10)+' − '+db:da+' − '+db)+(nho?' − 1 (trả)':'')+' = '+t+(m?' (mượn 1 chục)':'')});nho=m}}
  const lim=String(kq).length;let msg=[];for(let i=0;i<Math.min(st.k,nc);i++){if(i<lim||ghi[i].d)s+=TX(cx(i),222,String(ghi[i].d),{c:34,b:1,m:'#2e7d32'});if(ghi[i].n&&i+1<nc)s+=TX(cx(i+1)-20,tru?166:92,tru?'+1':'1',{c:15,b:1,m:'#c62828'});msg.push(['Hàng '+ten[i].toLowerCase(),ghi[i].t+(!tru&&ghi[i].n?', viết '+ghi[i].d+' nhớ 1':'')])}
  msg.forEach((m,i)=>{s+=TX(30,270+i*30,m[0]+': '+m[1],{a:'start',c:16,m:'#37474f'})});
  if(st.k>=Math.min(3,nc)||st.k>=nc)s+=TX(30,380,a+(tru?' − ':' + ')+b+' = '+kq,{a:'start',c:20,b:1,m:'#2e7d32'});return s},
 so:(v,st)=>[['Đã tính',Math.min(st.k,3)+' hàng']]});

/* ============ 6) Phép nhân – các nhóm bằng nhau ============ */
S.them({id:'th2_nhom',mon:'Toán',lop:[2],bai:'Bài 37',ten:'Phép nhân – các nhóm bằng nhau',
 mota:'Mỗi đĩa có cùng số đồ vật. "a được lấy b lần": a + a + … + a (b số hạng) viết thành phép nhân a × b. Kéo thanh trượt đổi số đồ vật mỗi nhóm và số nhóm; đọc tổng các số hạng bằng nhau và tích.',
 kt:[640,400],tham:{moi:{min:1,max:10,buoc:1,mac:2,ten:'Mỗi nhóm có'},nhom:{min:1,max:10,buoc:1,mac:3,ten:'Số nhóm'},vat:{min:0,max:10,buoc:1,mac:0,ten:'Đồ vật'}},
 ve:v=>{const k=VAT[v.vat]||'cam';let s='';const per=v.nhom<=5?v.nhom:5,rows=Math.ceil(v.nhom/5),cw=122,ch=116;
  for(let g=0;g<v.nhom;g++){const x=10+(g%5)*cw,y=8+Math.floor(g/5)*ch;s+=R(x+4,y+4,cw-8,ch-18,{f:'#fffde7',m:'#ffcc80',r:14});const pr=Math.min(4,v.moi);for(let i=0;i<v.moi;i++)s+=ic(k,x+cw/2-(pr-1)*13+(i%4)*26,y+26+Math.floor(i/4)*27);s+=TX(x+cw/2,y+ch-2,'Nhóm '+(g+1),{c:11,m:'#8d6e63'})}
  const y0=8+rows*ch+24,ds=Array(v.nhom).fill(v.moi).join(' + ');s+=TX(320,y0,ds+' = '+v.moi*v.nhom,{c:v.nhom>7?16:20});s+=TX(320,y0+40,v.moi+' × '+v.nhom+' = '+v.moi*v.nhom,{c:28,b:1,m:'#1565c0'});s+=TX(320,y0+66,'('+v.moi+' được lấy '+v.nhom+' lần)',{c:14,m:'#546e7a'});return s},
 so:v=>[['Thừa số',v.moi+' và '+v.nhom],['Tích',String(v.moi*v.nhom)],['Đồ vật',TENVAT[v.vat]]]});

/* ============ 7) Phép chia – chia đều, chia theo nhóm ============ */
S.them({id:'th2_chia',mon:'Toán',lop:[2],bai:'Bài 41',ten:'Phép chia – chia đều và chia theo nhóm',
 mota:'kieu = 0: chia đều tong đồ vật vào "phan" đĩa, lần lượt mỗi đĩa một cái → mỗi đĩa được tong : phan. kieu = 1: mỗi đĩa xếp "phan" đồ vật → được tong : phan đĩa. Bấm Chạy để xem chia từng cái.',
 kt:[640,410],hoatHinh:true,tham:{tong:{min:2,max:50,buoc:1,mac:12,ten:'Tất cả có'},phan:{min:2,max:10,buoc:1,mac:3,ten:'Số đĩa / mỗi đĩa'},kieu:{min:0,max:1,buoc:1,mac:0,ten:'0: chia đều 1: theo nhóm'},vat:{min:0,max:10,buoc:1,mac:0,ten:'Đồ vật'}},
 trangthai:()=>({xong:0}),khiDoi:(v,st)=>{st.xong=0},nut:[{ten:'Chia hết ngay',lam:(v,st)=>{st.xong=1}}],
 ve:(v,st,t)=>{const k=VAT[v.vat]||'cam',N=v.tong,p=v.phan;const da=st.xong?N:Math.min(N,Math.floor(t*5));let s='';
  const nDia=v.kieu?Math.ceil(N/p):p;const nd=Math.min(nDia,10),dw=Math.min(118,600/Math.min(nd,5)),dpr=Math.min(nd,5);
  /* đồ vật chưa chia */
  for(let i=da;i<N;i++)s+=ic(k,26+(i%17)*35,24+Math.floor(i/17)*32);
  const cnt=Array(nDia).fill(0);for(let i=0;i<da;i++){const d=v.kieu?Math.floor(i/p):i%p;cnt[d]++}
  for(let d=0;d<nd;d++){const x=20+(d%5)*dw,y=140+Math.floor(d/5)*120;s+=`<ellipse cx="${f(x+dw/2-6)}" cy="${f(y+84)}" rx="${f(dw/2-10)}" ry="12" fill="#eceff1" stroke="#90a4ae" stroke-width="1.5"/>`;
   for(let i=0;i<cnt[d];i++)s+=ic(k,x+16+(i%4)*24,y+12+Math.floor(i/4)*26);s+=TX(x+dw/2-6,y+112,'Đĩa '+(d+1)+': '+cnt[d],{c:12,m:'#546e7a'})}
  if(nDia>10)s+=TX(320,400,'(chỉ vẽ 10 đĩa đầu)',{c:11,m:'#999'});
  if(da>=N){const du=N%p;s+=R(400,96,230,36,{f:'#e8f5e9',m:'#66bb6a',r:8})+TX(515,120,du?N+' : '+p+' không chia hết (thừa '+du+')':(N+' : '+p+' = '+N/p),{c:16,b:1,m:'#2e7d32'})}
  return s},
 so:(v)=>v.kieu?[['Mỗi đĩa',v.phan+' '+TENVAT[v.vat]],['Số đĩa',v.tong%v.phan?'không chia hết':String(v.tong/v.phan)]]:[['Số đĩa',String(v.phan)],['Mỗi đĩa được',v.tong%v.phan?'không chia hết':String(v.tong/v.phan)]]});

/* ============ 8) Cân đĩa ============ */
S.them({id:'th2_can',mon:'Toán',lop:[2],bai:'Bài 15',ten:'Cân đĩa – tìm cân nặng bằng quả cân',
 mota:'Đặt túi hàng lên đĩa trái, thêm quả cân 1 kg, 2 kg, 5 kg lên đĩa phải. Đĩa nào nặng hơn thì hạ xuống. Khi cân thăng bằng: cân nặng của túi bằng tổng các quả cân.',
 kt:[640,380],tham:{vat:{min:1,max:20,buoc:1,mac:7,ten:'Túi hàng nặng',dv:'kg'},q1:{min:0,max:5,buoc:1,mac:0,ten:'Số quả 1 kg'},q2:{min:0,max:5,buoc:1,mac:1,ten:'Số quả 2 kg'},q5:{min:0,max:3,buoc:1,mac:1,ten:'Số quả 5 kg'}},
 trangthai:()=>({an:1}),nut:[{ten:'Hiện / ẩn số kg của túi',lam:(v,st)=>{st.an=st.an?0:1}}],
 ve:(v,st)=>{const tg=v.q1+2*v.q2+5*v.q5,d=v.vat-tg,g=Math.max(-12,Math.min(12,d*3))*Math.PI/180,cx=320,cy=110,Lb=200;let s='';
  s+=PG([[cx-70,350],[cx+70,350],[cx+14,330],[cx-14,330]],{f:'#b0bec5',m:'#607d8b'})+R(cx-9,cy,18,222,{f:'#cfd8dc',m:'#607d8b'});
  const xl=cx-Lb*Math.cos(g),yl=cy+Lb*Math.sin(g),xr=cx+Lb*Math.cos(g),yr=cy-Lb*Math.sin(g);s+=L(xl,yl,xr,yr,'#455a64',7)+C(cx,cy,9,{f:'#fff',m:'#455a64',w:2.5})+PG([[cx-7,cy-26],[cx+7,cy-26],[cx,cy-10]],{f:'#e53935',m:'#e53935'});
  const dia=(x,y)=>L(x,y,x-60,y+90,'#78909c',1.3)+L(x,y,x+60,y+90,'#78909c',1.3)+`<path d="M${f(x-80)} ${f(y+90)} Q${f(x)} ${f(y+118)} ${f(x+80)} ${f(y+90)}z" fill="#eceff1" stroke="#607d8b" stroke-width="1.6"/>`;
  s+=dia(xl,yl)+dia(xr,yr);
  s+=`<path d="M${f(xl-34)} ${f(yl+88)} L${f(xl-26)} ${f(yl+40)} Q${f(xl)} ${f(yl+28)} ${f(xl+26)} ${f(yl+40)} L${f(xl+34)} ${f(yl+88)}z" fill="#ffe0b2" stroke="#ef6c00" stroke-width="1.6"/>`+(st.an?HOI(xl,yl+66,34,26):TX(xl,yl+72,v.vat+' kg',{b:1,c:15}));
  const qs=[];for(let i=0;i<v.q5;i++)qs.push(5);for(let i=0;i<v.q2;i++)qs.push(2);for(let i=0;i<v.q1;i++)qs.push(1);
  qs.forEach((q,i)=>{const w=q===5?30:q===2?24:20,h=q===5?34:q===2?28:24,x=xr-66+(i%6)*24+12,y=yr+88-Math.floor(i/6)*36;s+=PG([[x-w/2,y],[x+w/2,y],[x+w/2-5,y-h],[x-w/2+5,y-h]],{f:'#90a4ae',m:'#37474f',w:1.3})+R(x-4,y-h-6,8,6,{f:'#90a4ae',m:'#37474f',w:1})+TX(x,y-6,q+'kg',{c:9,b:1,m:'#fff'})});
  s+=TX(320,30,d===0?'Cân thăng bằng! Túi hàng nặng '+tg+' kg.':d>0?'Túi hàng nặng hơn các quả cân':'Các quả cân nặng hơn túi hàng',{c:18,b:1,m:d===0?'#2e7d32':'#c62828'});return s},
 so:v=>[['Tổng quả cân',(v.q1+2*v.q2+5*v.q5)+' kg']]});

/* ============ 9) Rót nước ra ca 1 lít ============ */
S.them({id:'th2_rot',mon:'Toán',lop:[2],bai:'Bài 16',ten:'Rót nước – so sánh lượng nước bằng ca 1 lít (cốc)',
 mota:'Bình A và bình B chứa nước. Bấm Chạy để rót hết nước ra các ca (cốc) như nhau. Bình rót được nhiều ca hơn thì chứa nhiều nước hơn; hiệu số ca cho biết nhiều hơn bao nhiêu.',
 kt:[640,360],hoatHinh:true,tham:{a:{min:1,max:20,buoc:1,mac:7,ten:'Bình A (số ca)'},b:{min:0,max:20,buoc:1,mac:4,ten:'Bình B (số ca)'}},
 trangthai:()=>({xong:0}),khiDoi:(v,st)=>{st.xong=0},nut:[{ten:'Rót hết ngay',lam:(v,st)=>{st.xong=1}}],
 ve:(v,st,t)=>{let s='';const n=st.xong?99:Math.floor(t*3);[['A',v.a,40],['B',v.b,200]].forEach(([tn,c,y])=>{const r=Math.min(c,n),con=c-r,h=110,lv=c?con/c:0;
  s+=R(30,y,70,h,{f:'#e1f5fe',m:'#455a64',r:10,w:2})+R(33,y+h-3-(h-6)*lv*0.9,64,(h-6)*lv*0.9,{f:'#4fc3f7',m:'none',w:0})+TX(65,y-8,'Bình '+tn,{b:1});
  const sc=Math.min(1,12/Math.max(12,v.a,v.b)),cw=40*sc,kw=28*sc;for(let i=0;i<Math.min(c,20);i++){const x=130+i*cw,yy=y+h-4;const full=i<r;s+=`<path d="M${f(x)} ${f(yy-40)} L${f(x+kw)} ${f(yy-40)} L${f(x+kw-4*sc)} ${f(yy)} L${f(x+4*sc)} ${f(yy)}z" fill="${full?'#81d4fa':'#fff'}" stroke="#546e7a" stroke-width="1.4"/>`+TX(x+kw/2,yy+18,String(i+1),{c:sc<1?9:11,m:'#78909c'})}
  s+=TX(130,y+20,'Đã rót: '+r+' ca',{a:'start',c:14,m:'#1565c0'})});
  if(n>=Math.max(v.a,v.b))s+=TX(320,345,v.a===v.b?'Hai bình chứa lượng nước bằng nhau.':(v.a>v.b?'Bình A':'Bình B')+' nhiều hơn '+(v.a>v.b?'bình B ':'bình A ')+Math.abs(v.a-v.b)+' ca nước.',{c:17,b:1,m:'#2e7d32'});return s},
 so:v=>[['Bình A',v.a+' ca'],['Bình B',v.b+' ca'],['Cả hai bình',(v.a+v.b)+' ca']]});

/* ============ 10) Trăm – chục – đơn vị, so sánh số có ba chữ số ============ */
const TRAM=(x,y,s=30)=>{let g=R(x,y,s,s,{f:'#e3f2fd',m:'#1565c0',w:1.2});for(let i=1;i<10;i++)g+=L(x+i*s/10,y,x+i*s/10,y+s,'#90caf9',.5)+L(x,y+i*s/10,x+s,y+i*s/10,'#90caf9',.5);return g};
const CHUC=(x,y)=>{let g=R(x,y,5,30,{f:'#c8e6c9',m:'#2e7d32',w:1});return g};
const KHOI=(x,y,n)=>{const t=Math.floor(n/100),c=Math.floor(n/10)%10,d=n%10;let g='';for(let i=0;i<t;i++)g+=TRAM(x+(i%5)*33,y+Math.floor(i/5)*33);let xx=x+(t?Math.min(t,5)*33+8:0);for(let i=0;i<c;i++)g+=CHUC(xx+i*8,y);xx+=c?c*8+8:0;for(let i=0;i<d;i++)g+=R(xx+(i%3)*9,y+Math.floor(i/3)*9,7,7,{f:'#ffe0b2',m:'#e65100',w:.9});return g};
S.them({id:'th2_tcd',mon:'Toán',lop:[2],bai:'Bài 53',ten:'Trăm, chục, đơn vị – so sánh số có ba chữ số',
 mota:'Mỗi số được biểu diễn bằng tấm trăm (100), thanh chục (10) và khối đơn vị (1). So sánh từ hàng trăm: hàng trăm lớn hơn thì số lớn hơn; nếu bằng nhau mới so sánh hàng chục, rồi hàng đơn vị.',
 kt:[640,400],tham:{a:{min:1,max:999,buoc:1,mac:321,ten:'Số a'},b:{min:1,max:999,buoc:1,mac:283,ten:'Số b'}},
 ve:v=>{let s='';const d=(x,i)=>Math.floor(x/Math.pow(10,i))%10;[[v.a,'a',20],[v.b,'b',150]].forEach(([n,t,y])=>{s+=TX(20,y+22,t+' = '+so(n),{a:'start',b:1,c:18})+KHOI(215,y,n)+TX(20,y+52,d(n,2)+' trăm '+d(n,1)+' chục '+d(n,0)+' đơn vị',{a:'start',c:13,m:'#546e7a'})+TX(20,y+74,so(n)+' = '+[d(n,2)*100,d(n,1)*10,d(n,0)].filter((z,i)=>z||i===2&&n<10).join(' + '),{a:'start',c:13,m:'#6a1b9a'})});
  s+=L(10,135,630,135,'#cfd8dc',1,'stroke-dasharray="4 4"');
  let ly='';const ha=['trăm','chục','đơn vị'];for(let i=2;i>=0;i--){const x=d(v.a,i),y=d(v.b,i);if(x!==y){ly='hàng '+ha[2-i]+': '+x+(x>y?' > ':' < ')+y;break}}
  const ss=v.a>v.b?'>':v.a<v.b?'<':'=';s+=TX(320,330,so(v.a)+'  '+ss+'  '+so(v.b),{c:34,b:1,m:'#1565c0'})+TX(320,368,ly?'Vì '+ly:'Hai số bằng nhau',{c:16,m:'#37474f'});return s},
 so:v=>[['a',so(v.a)],['b',so(v.b)],['So sánh',so(v.a)+(v.a>v.b?' > ':v.a<v.b?' < ':' = ')+so(v.b)]]});

/* ============ 11) Tiền Việt Nam ============ */
const TO=(x,y,g)=>{const c={100:['#e8f5e9','#2e7d32'],200:['#fff3e0','#e65100'],500:['#fce4ec','#ad1457'],1000:['#e3f2fd','#1565c0']}[g];return R(x,y,92,46,{f:c[0],m:c[1],r:6,w:1.8})+TX(x+46,y+19,'VIỆT NAM',{c:9,m:c[1]})+TX(x+46,y+38,so(g)+' đồng',{c:13,b:1,m:c[1]})};
S.them({id:'th2_tien',mon:'Toán',lop:[2],bai:'Bài 56',ten:'Tiền Việt Nam – đếm tiền, mua hàng',
 mota:'Chọn số tờ 100, 200, 500, 1 000 đồng và giá món hàng. Đếm tổng số tiền; so sánh với giá để biết đủ hay thiếu, và được trả lại bao nhiêu.',
 kt:[640,360],tham:{t100:{min:0,max:5,buoc:1,mac:2,ten:'Tờ 100 đồng'},t200:{min:0,max:5,buoc:1,mac:1,ten:'Tờ 200 đồng'},t500:{min:0,max:2,buoc:1,mac:1,ten:'Tờ 500 đồng'},t1000:{min:0,max:1,buoc:1,mac:0,ten:'Tờ 1 000 đồng'},gia:{min:0,max:1000,buoc:100,mac:700,ten:'Giá món hàng',dv:'đồng'}},
 ve:v=>{let s='',x=20,y=20;const ds=[];[[1000,v.t1000],[500,v.t500],[200,v.t200],[100,v.t100]].forEach(([g,n])=>{for(let i=0;i<n;i++)ds.push(g)});
  ds.forEach((g,i)=>{s+=TO(20+(i%6)*102,20+Math.floor(i/6)*56,g)});const T=ds.reduce((a,b)=>a+b,0);
  s+=R(20,200,600,60,{f:'#fffde7',m:'#ffe082',r:10})+TX(40,238,'Món hàng giá: '+so(v.gia)+' đồng',{a:'start',c:18,b:1});
  s+=TX(320,300,'Tổng số tiền: '+so(T)+' đồng',{c:20,b:1,m:'#1565c0'})+TX(320,336,T>=v.gia?(T===v.gia?'Vừa đủ tiền mua.':'Đủ tiền; được trả lại '+so(T-v.gia)+' đồng.'):'Thiếu '+so(v.gia-T)+' đồng.',{c:17,m:T>=v.gia?'#2e7d32':'#c62828',b:1});return s},
 so:v=>{const T=v.t100*100+v.t200*200+v.t500*500+v.t1000*1000;return [['Tổng',so(T)+' đồng'],['Giá',so(v.gia)+' đồng']]}});

/* ============ 12) Đo đoạn thẳng bằng thước ============ */
S.them({id:'th2_thuoc',mon:'Toán',lop:[2],bai:'Bài 25',ten:'Đo độ dài đoạn thẳng bằng thước (cm)',
 mota:'Kéo hai đầu A, B của đoạn thẳng. Đặt vạch 0 của thước trùng đầu A thì số ở đầu B là độ dài. Nếu đầu A không ở vạch 0: độ dài = số ở đầu B − số ở đầu A.',
 kt:[640,220],tham:{dau:{min:0,max:15,buoc:1,mac:2,ten:'Đầu A ở vạch',dv:'cm'},cuoi:{min:1,max:17,buoc:1,mac:9,ten:'Đầu B ở vạch',dv:'cm'}},
 khiDoi:v=>{if(v.cuoi<=v.dau)v.cuoi=Math.min(17,v.dau+1)},
 ve:v=>{const x0=40,u=33,yR=110,yS=70;let s=R(x0-14,yR,17*u+28,52,{f:'#fff3c4',m:'#d4a017',r:5,w:1.4});for(let i=0;i<=170;i++){const x=x0+i*u/10,lg=i%10===0,md=i%5===0;s+=L(x,yR,x,yR+(lg?18:md?12:7),'#5d4037',lg?1.4:.8)}
  for(let i=0;i<=17;i++)s+=TX(x0+i*u,yR+36,String(i),{c:14});s+=TX(x0+u/2,yR+50,'cm',{c:11});const d=Math.min(v.dau,v.cuoi-1),xa=x0+d*u,xb=x0+v.cuoi*u;
  s+=L(xa,yS,xb,yS,'#1565c0',4)+L(xa,yS,xa,yR,'#90a4ae',1,'stroke-dasharray="3 3"')+L(xb,yS,xb,yR,'#90a4ae',1,'stroke-dasharray="3 3"')+TX(xa,yS-14,'A',{i:1,c:20})+TX(xb,yS-14,'B',{i:1,c:20});
  s+=TX(320,200,'AB = '+v.cuoi+' − '+d+' = '+(v.cuoi-d)+' cm',{c:18,b:1,m:'#2e7d32'});return s},
 diem:[{id:'A',vitri:v=>[40+v.dau*33,70],keo:(v,st,x)=>{v.dau=kep(Math.round((x-40)/33),0,v.cuoi-1)}},{id:'B',vitri:v=>[40+v.cuoi*33,70],keo:(v,st,x)=>{v.cuoi=kep(Math.round((x-40)/33),v.dau+1,17)}}],
 so:v=>[['Độ dài AB',(v.cuoi-v.dau)+' cm']]});

/* ============ 13) Đổi đơn vị độ dài: dm, m, km ============ */
const DOI=[['dm','cm',10],['m','dm',10],['m','cm',100],['km','m',1000]];
S.them({id:'th2_doi',mon:'Toán',lop:[2],bai:'Bài 55',ten:'Đề-xi-mét, mét, ki-lô-mét – đổi đơn vị',
 mota:'1 dm = 10 cm; 1 m = 10 dm = 100 cm; 1 km = 1 000 m. Chọn số và kiểu đổi; mỗi thanh là 1 đơn vị lớn được chia thành các phần đơn vị nhỏ.',
 kt:[640,380],tham:{so:{min:1,max:9,buoc:1,mac:3,ten:'Số đo'},kieu:{min:0,max:3,buoc:1,mac:0,ten:'0: dm→cm 1: m→dm 2: m→cm 3: km→m'}},
 ve:v=>{const [lon,nho,k]=DOI[v.kieu]||DOI[0];let s='';const n=v.so,W=560,h=26;
  for(let i=0;i<n;i++){const y=20+i*34;s+=R(40,y,W,h,{f:i%2?'#e3f2fd':'#fff8e1',m:'#607d8b',r:3});const sub=k===1000?10:k===100?10:10;for(let j=1;j<sub;j++)s+=L(40+j*W/sub,y,40+j*W/sub,y+h,'#90a4ae',1);if(k===100)for(let j=1;j<100;j++)if(j%10)s+=L(40+j*W/100,y+h-6,40+j*W/100,y+h,'#b0bec5',.6);s+=TX(30,y+18,'1 '+lon,{a:'end',c:13,b:1})}
  const y1=20+n*34+16;s+=TX(320,y1+30,'1 '+lon+' = '+so(k)+' '+nho+(k===1000?' (mỗi ô là 100 m)':k===100?' (mỗi ô lớn 10 cm = 1 dm)':''),{c:16,m:'#546e7a'});
  s+=TX(320,y1+70,n+' '+lon+' = '+n+' × '+so(k)+' '+nho+' = '+so(n*k)+' '+nho,{c:22,b:1,m:'#1565c0'});return s},
 so:v=>{const [lon,nho,k]=DOI[v.kieu]||DOI[0];return [[v.so+' '+lon,so(v.so*k)+' '+nho]]}});

/* ============ 14) Biểu đồ tranh ============ */
const LOAI=[['tao','Táo'],['cam','Cam'],['xoai','Xoài'],['keo','Kẹo'],['bi','Bi'],['sao','Sao'],['ga','Gà'],['vit','Vịt'],['ca','Cá']];const BO=b=>[LOAI[b*3],LOAI[b*3+1],LOAI[b*3+2]];
S.them({id:'th2_bdtranh',mon:'Toán',lop:[2],bai:'Bài 65',ten:'Biểu đồ tranh – đếm, so sánh số liệu',
 mota:'Mỗi biểu tượng ứng với 1 đồ vật. Kéo thanh trượt đổi số lượng của ba loại; đọc biểu đồ: loại nào nhiều nhất, ít nhất, nhiều hơn bao nhiêu, tất cả có bao nhiêu.',
 kt:[640,300],tham:{a:{min:0,max:12,buoc:1,mac:6,ten:'Loại 1'},b:{min:0,max:12,buoc:1,mac:9,ten:'Loại 2'},c:{min:0,max:12,buoc:1,mac:4,ten:'Loại 3'},bo:{min:0,max:2,buoc:1,mac:0,ten:'Bộ 0: quả 1: đồ chơi 2: con vật'}},
 ve:v=>{const L3=BO(v.bo);let s=R(10,10,620,26,{f:'#ffcc80',m:'none',w:0})+TX(320,29,'SỐ LƯỢNG MỖI LOẠI',{c:14,b:1});
  [v.a,v.b,v.c].forEach((n,i)=>{const y=40+i*62;s+=R(10,y,110,58,{f:'#fff3e0',m:'#ffe0b2',w:1})+TX(65,y+35,L3[i][1],{b:1})+R(120,y,510,58,{f:'#fff',m:'#ffe0b2',w:1});for(let k=0;k<n;k++)s+=ic(L3[i][0],145+k*40,y+29)});
  const v3=[v.a,v.b,v.c],mx=Math.max(...v3),mn=Math.min(...v3);const nh=L3.filter((x,i)=>v3[i]===mx).map(x=>x[1]).join(', '),it=L3.filter((x,i)=>v3[i]===mn).map(x=>x[1]).join(', ');
  s+=TX(20,250,'Nhiều nhất: '+nh+' ('+mx+')   –   Ít nhất: '+it+' ('+mn+')',{a:'start',c:15,m:'#2e7d32'})+TX(20,280,'Tất cả: '+v.a+' + '+v.b+' + '+v.c+' = '+(v.a+v.b+v.c),{a:'start',c:15,m:'#1565c0'});return s},
 so:v=>{const L3=BO(v.bo),h=(x,y,X,Y)=>x===y?X+' bằng '+Y:X+(x>y?' nhiều hơn ':' ít hơn ')+Y;return [[h(v.a,v.b,L3[0][1],L3[1][1]),String(Math.abs(v.a-v.b))],[h(v.b,v.c,L3[1][1],L3[2][1]),String(Math.abs(v.b-v.c))]]}});

/* ============ 15) Hơn, kém nhau bao nhiêu – ghép đôi ============ */
S.them({id:'th2_sosanh',mon:'Toán',lop:[2],bai:'Bài 4',ten:'Hơn, kém nhau bao nhiêu? – nhiều hơn, ít hơn',
 mota:'Hai hàng đồ vật được ghép đôi từng cái một. Phần không có đôi cho biết hàng trên nhiều hơn (hay ít hơn) hàng dưới bao nhiêu: lấy số lớn trừ số bé. Khi số lớn (trên 20) thì dùng sơ đồ đoạn thẳng.',
 kt:[640,300],tham:{a:{min:0,max:100,buoc:1,mac:7,ten:'Hàng trên'},b:{min:0,max:100,buoc:1,mac:5,ten:'Hàng dưới'},vat:{min:0,max:10,buoc:1,mac:0,ten:'Đồ vật'}},
 ve:v=>{let s='';const a=v.a,b=v.b,mx=Math.max(a,b),mn=Math.min(a,b);
  if(mx<=15){const k=VAT[v.vat]||'cam',cw=38,x0=60;for(let i=0;i<a;i++)s+=ic(k,x0+i*cw,70);for(let i=0;i<b;i++)s+=ic(k,x0+i*cw,170);for(let i=0;i<mn;i++)s+=L(x0+i*cw,90,x0+i*cw,148,'#b0bec5',1.2,'stroke-dasharray="3 3"');
   if(a!==b){const y=a>b?40:200,x1=x0+mn*cw-cw/2+4,x2=x0+mx*cw-cw/2-4;s+=R(x1,y-4+(a>b?0:-30),x2-x1,a>b?62:62,{f:'#fff59d',m:'#f9a825',r:8,o:.45})}
   s+=TX(20,76,String(a),{b:1,c:18,a:'start'})+TX(20,176,String(b),{b:1,c:18,a:'start'})}
  else{const U=480/Math.max(mx,1),x0=80;s+=L(x0,80,x0+a*U,80,'#1e88e5',8)+L(x0,170,x0+b*U,170,'#e53935',8)+TX(x0-10,86,String(a),{a:'end',b:1})+TX(x0-10,176,String(b),{a:'end',b:1});if(a!==b)s+=L(x0+mn*U,60,x0+mn*U,190,'#90a4ae',1.4,'stroke-dasharray="4 3"')+R(x0+mn*U,a>b?66:156,(mx-mn)*U,28,{f:'#fff59d',m:'#f9a825',o:.6})}
  s+=TX(320,262,a===b?'Hai hàng bằng nhau.':(a>b?'Hàng trên nhiều hơn hàng dưới ':'Hàng trên ít hơn hàng dưới ')+(mx-mn)+'   ('+mx+' − '+mn+' = '+(mx-mn)+')',{c:17,b:1,m:'#2e7d32'});return s},
 so:v=>[['Hiệu',String(Math.abs(v.a-v.b))]]});

/* ============ 16) Đường gấp khúc ============ */
S.them({id:'th2_gapkhuc',mon:'Toán',lop:[2],bai:'Bài 26',ten:'Đường gấp khúc – độ dài bằng tổng các đoạn',
 mota:'Đường gấp khúc gồm các đoạn thẳng nối tiếp nhau. Kéo thanh trượt đổi độ dài từng đoạn (d = 0: chỉ có ba đoạn). Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng của nó. Bấm Chạy để "kéo thẳng" đường gấp khúc.',
 kt:[640,360],hoatHinh:true,tham:{a:{min:1,max:20,buoc:1,mac:4,ten:'Đoạn 1',dv:'cm'},b:{min:1,max:20,buoc:1,mac:5,ten:'Đoạn 2',dv:'cm'},c:{min:1,max:20,buoc:1,mac:3,ten:'Đoạn 3',dv:'cm'},d:{min:0,max:20,buoc:1,mac:0,ten:'Đoạn 4',dv:'cm'}},
 ve:(v,st,t)=>{const Ls=[v.a,v.b,v.c].concat(v.d?[v.d]:[]),tg=Ls.reduce((x,y)=>x+y,0),U=Math.min(30,520/tg),k=Math.min(1,t/2);const ten='ABCDE';let P=[[40,150]];
  Ls.forEach((l,i)=>{const g=(i%2?-1:1)*0.6*(1-k),q=P[P.length-1];P.push([q[0]+l*U*Math.cos(g),q[1]-l*U*Math.sin(g)])});let s=PL(P,{m:'#1e88e5',w:3.5});
  P.forEach((q,i)=>{s+=C(q[0],q[1],4.5,{f:'#1e88e5',m:'#1e88e5'})+TX(q[0],q[1]+(i%2?-14:28),ten[i],{i:1,c:19})});Ls.forEach((l,i)=>{s+=TX((P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2+(i%2?22:-12),l+' cm',{c:14,b:1})});
  s+=TX(320,290,'Độ dài đường gấp khúc '+ten.slice(0,Ls.length+1)+':',{c:16})+TX(320,326,Ls.join(' + ')+' = '+tg+' (cm)',{c:22,b:1,m:'#2e7d32'});return s},
 so:v=>[['Số đoạn thẳng',String(v.d?4:3)]]});
})();
;
/* sim_th3.js — MÔ PHỎNG TƯƠNG TÁC TOÁN LỚP 3 (KNTT) – TLGV_SIM. Tự biên soạn.
   Mỗi mô phỏng nạp được số liệu của câu hỏi qua TLGV_SIM.mo('<id>', {<tham>: giá trị}). Tham số: xem trường tham của từng mô phỏng. */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM;
const f=x=>String(Math.round(x*10)/10);
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const so=x=>{x=Math.round(x);const s=String(Math.abs(x));return (x<0?'−':'')+(s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s)};
const TX=(x,y,s,o={})=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||16}" fill="${o.m||'#263238'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic" font-family="Times New Roman, serif"':''}>${E(s)}</text>`;
const L=(x1,y1,x2,y2,m='#37474f',w=1.6,ex='')=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${m}" stroke-width="${w}"${ex?' '+ex:''}/>`;
const R=(x,y,w,h,o={})=>`<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0,w))}" height="${f(Math.max(0,h))}" rx="${o.r||0}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="5 4"':''}${o.o!=null?' opacity="'+o.o+'"':''}/>`;
const C=(x,y,r,o={})=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"${o.d?' stroke-dasharray="4 3"':''}/>`;
const PG=(pts,o={})=>`<polygon points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${o.f||'none'}" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.5:o.w}"/>`;
const PL=(pts,o={})=>`<polyline points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="none" stroke="${o.m||'#37474f'}" stroke-width="${o.w==null?1.6:o.w}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const MUI=(x1,y1,x2,y2,m='#546e7a',w=2,h=9)=>{const a=Math.atan2(y2-y1,x2-x1);return L(x1,y1,x2-Math.cos(a)*h*.6,y2-Math.sin(a)*h*.6,m,w)+`<polygon points="${f(x2)},${f(y2)} ${f(x2-h*Math.cos(a-.4))},${f(y2-h*Math.sin(a-.4))} ${f(x2-h*Math.cos(a+.4))},${f(y2-h*Math.sin(a+.4))}" fill="${m}"/>`};
const CUNG=(x1,x2,y,h,m)=>`<path d="M${f(x1)} ${f(y)} Q${f((x1+x2)/2)} ${f(y-h)} ${f(x2)} ${f(y)}" fill="none" stroke="${m}" stroke-width="2"/>`;
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));
/* đồ vật */
const IC={
 cam:(x,y)=>`<circle cx="${f(x)}" cy="${f(y+2)}" r="12" fill="#ffb74d" stroke="#ef6c00" stroke-width="1.2"/><ellipse cx="${f(x+4)}" cy="${f(y-10)}" rx="5" ry="2.6" fill="#66bb6a"/>`,
 tao:(x,y)=>`<circle cx="${f(x)}" cy="${f(y+2)}" r="12" fill="#ef9a9a" stroke="#c62828" stroke-width="1.2"/><path d="M${f(x)} ${f(y-9)} q3 -6 7 -7" stroke="#6d4c41" stroke-width="2" fill="none"/>`,
 hoa:(x,y)=>[0,72,144,216,288].map(a=>{const r=a*Math.PI/180;return `<circle cx="${f(x+7*Math.cos(r))}" cy="${f(y+7*Math.sin(r))}" r="6" fill="#f48fb1" stroke="#ad1457" stroke-width=".8"/>`}).join('')+`<circle cx="${f(x)}" cy="${f(y)}" r="4.5" fill="#fff176"/>`,
 sao:(x,y)=>{let p=[];for(let k=0;k<10;k++){const r=k%2?5.5:13,a=-Math.PI/2+k*Math.PI/5;p.push([x+r*Math.cos(a),y+r*Math.sin(a)])}return PG(p,{f:'#fff176',m:'#f9a825',w:1.2})},
 keo:(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="#ce93d8" stroke="#6a1b9a" stroke-width="1.1"/><polygon points="${f(x-7)},${f(y)} ${f(x-14)},${f(y-5)} ${f(x-14)},${f(y+5)}" fill="#e1bee7"/><polygon points="${f(x+7)},${f(y)} ${f(x+14)},${f(y-5)} ${f(x+14)},${f(y+5)}" fill="#e1bee7"/>`,
 bi:(x,y)=>`<circle cx="${f(x)}" cy="${f(y)}" r="9" fill="#80cbc4" stroke="#00695c" stroke-width="1.2"/><circle cx="${f(x-3)}" cy="${f(y-3)}" r="2.6" fill="#e0f2f1"/>`,
 ga:(x,y)=>`<ellipse cx="${f(x+2)}" cy="${f(y+4)}" rx="12" ry="9" fill="#ffcc80" stroke="#e65100" stroke-width="1.1"/><circle cx="${f(x-8)}" cy="${f(y-6)}" r="6.5" fill="#ffcc80" stroke="#e65100" stroke-width="1.1"/><path d="M${f(x-11)} ${f(y-12)} l3 -5 l3 4 l3 -4 l1 6z" fill="#ef5350"/><polygon points="${f(x-14)},${f(y-7)} ${f(x-19)},${f(y-5)} ${f(x-14)},${f(y-3)}" fill="#fb8c00"/>`,
 vit:(x,y)=>`<ellipse cx="${f(x+2)}" cy="${f(y+5)}" rx="13" ry="8" fill="#fff59d" stroke="#f9a825" stroke-width="1.1"/><circle cx="${f(x-8)}" cy="${f(y-5)}" r="6.5" fill="#fff59d" stroke="#f9a825" stroke-width="1.1"/><ellipse cx="${f(x-16)}" cy="${f(y-3)}" rx="4.5" ry="2.4" fill="#fb8c00"/>`,
 trung:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="8" ry="11" fill="#fff8e1" stroke="#bcaaa4" stroke-width="1.3"/>`,
 ca:(x,y)=>`<ellipse cx="${f(x-2)}" cy="${f(y)}" rx="12" ry="7" fill="#ffab91" stroke="#d84315" stroke-width="1.1"/><polygon points="${f(x+8)},${f(y)} ${f(x+16)},${f(y-7)} ${f(x+16)},${f(y+7)}" fill="#ffccbc" stroke="#d84315" stroke-width="1.1"/><circle cx="${f(x-8)}" cy="${f(y-2)}" r="1.5" fill="#333"/>`,
 xoai:(x,y)=>`<ellipse cx="${f(x)}" cy="${f(y+2)}" rx="14" ry="10" fill="#fff176" stroke="#9e9d24" stroke-width="1.1" transform="rotate(-25 ${f(x)} ${f(y+2)})"/>`,
 but:(x,y)=>`<rect x="${f(x-4)}" y="${f(y-12)}" width="8" height="18" fill="#fff176" stroke="#f9a825" stroke-width="1.1"/><polygon points="${f(x-4)},${f(y+6)} ${f(x+4)},${f(y+6)} ${f(x)},${f(y+13)}" fill="#ffe0b2" stroke="#f9a825" stroke-width="1"/>`};
const VAT=['cam','tao','hoa','keo','bi','trung','but','sao','ga','vit','ca'],TENVAT=['quả cam','quả táo','bông hoa','cái kẹo','viên bi','quả trứng','cái bút','ngôi sao','con gà','con vịt','con cá'];
const ic=(k,x,y)=>(IC[k]||IC.bi)(x,y);
const HOI=(x,y,w=30,h=26)=>R(x-w/2,y-h/2,w,h,{f:'#fff8d6',m:'#f9a825',r:5,w:1.6,d:1})+TX(x,y+6,'?',{b:1,m:'#e65100',c:17});
const TEN=k=>TENVAT[k]||'đồ vật';
const NGOAC=(x1,x2,y,len,m='#5c6bc0')=>{const d=len?-1:1,h=7,xm=(x1+x2)/2;if(x2-x1<4*h)return L(x1,y,x2,y,m,1.6);return `<path d="M${f(x1)} ${f(y-d*h)} Q${f(x1)} ${f(y)} ${f(x1+h)} ${f(y)} L${f(xm-h)} ${f(y)} Q${f(xm)} ${f(y)} ${f(xm)} ${f(y+d*h)} Q${f(xm)} ${f(y)} ${f(xm+h)} ${f(y)} L${f(x2-h)} ${f(y)} Q${f(x2)} ${f(y)} ${f(x2)} ${f(y-d*h)}" fill="none" stroke="${m}" stroke-width="1.6"/>`};
const KQ=(x,y,w,s,m='#2e7d32')=>R(x-w/2,y-20,w,30,{f:'#f1f8e9',m,r:8})+TX(x,y,s,{c:17,b:1,m});
const VATTHAM={min:0,max:10,buoc:1,mac:0,ten:'Đồ vật (0–10)'};

/* ===== 1) Phép nhân – đồ vật xếp thành hàng ===== */
S.them({id:'th3_mang',mon:'Toán',lop:[3],bai:'Bài 5',ten:'Phép nhân, phép chia – đồ vật xếp thành các hàng bằng nhau',
 mota:'Chọn số đồ vật mỗi hàng và số hàng. Bấm Chạy để đếm theo từng hàng: cộng các số hạng bằng nhau chính là phép nhân (mỗi hàng × số hàng). Đặt "chia" = 1 để thấy phép chia: tổng số đồ vật chia cho số đồ vật mỗi hàng được số hàng.',
 kt:[640,400],hoatHinh:true,tham:{moi:{min:1,max:10,buoc:1,mac:3,ten:'Mỗi hàng'},hang:{min:1,max:10,buoc:1,mac:4,ten:'Số hàng'},vat:VATTHAM,chia:{min:0,max:1,buoc:1,mac:0,ten:'0: nhân 1: chia'}},
 ve:(v,st,t)=>{const m=v.moi,h=v.hang,tich=m*h,dem=Math.min(h,Math.floor(t*1.4)),c=Math.min(36,300/Math.max(m,1)),r0=Math.min(30,280/h),X=40,Y=30;let s='';
  for(let i=0;i<h;i++){const on=i<dem;s+=R(X-6,Y+i*r0+1,m*c+12,r0-2,{f:on?'#fff3e0':'#fafafa',m:on?'#ef6c00':'#e0e0e0',r:6,w:on?1.6:1});for(let j=0;j<m;j++)s+=`<g opacity="${on||!t?1:.45}">`+ic(VAT[v.vat],X+j*c+c/2,Y+i*r0+r0/2)+`</g>`;
   if(on)s+=TX(X+m*c+22,Y+i*r0+r0/2+5,v.chia?'nhóm '+(i+1):String(m*(i+1)),{a:'start',c:13,m:'#e65100'})}
  const xr=420;s+=TX(xr+100,50,v.chia?'Chia '+so(tich)+' '+TEN(VAT[v.vat])+',':'Mỗi hàng '+m+', có '+h+' hàng',{c:15,b:1});if(v.chia)s+=TX(xr+100,72,'mỗi nhóm '+m+':',{c:15,b:1});
  if(dem>0&&!v.chia){const ps=Array(Math.min(dem,6)).fill(m).join(' + ')+(dem>6?' + …':'');s+=TX(xr+100,110,ps,{c:15,m:'#455a64'})+TX(xr+100,134,'= '+so(m*dem),{c:16,m:'#455a64'})}
  if(dem>=h)s+=v.chia?KQ(xr+100,200,200,so(tich)+' : '+m+' = '+h)+TX(xr+100,236,'Được '+h+' nhóm',{c:14,m:'#2e7d32'}):KQ(xr+100,200,200,m+' × '+h+' = '+so(tich));
  else s+=TX(xr+100,200,'Bấm ▶ Chạy để đếm theo hàng',{c:13,m:'#78909c'});return s},
 so:v=>[['Phép nhân',v.moi+' × '+v.hang+' = '+v.moi*v.hang],['Phép chia',v.moi*v.hang+' : '+v.moi+' = '+v.hang],['Phép chia',v.moi*v.hang+' : '+v.hang+' = '+v.moi]]});

/* ===== 2) Chia đều, chia theo nhóm – phép chia có dư ===== */
const CHIAKQ=v=>{const n=v.tong,k=v.so;return {q:Math.floor(n/k),r:n%k}};
S.them({id:'th3_chiadeu',mon:'Toán',lop:[3],bai:'Bài 25',ten:'Chia đều – phép chia hết, phép chia có dư',
 mota:'Bấm Chạy: đồ vật được chia lần lượt từng lượt (kiểu 0: chia đều vào "số phần" đĩa; kiểu 1: xếp mỗi nhóm "số" đồ vật). Hết lượt chia mà còn thừa thì số thừa là số dư. Số dư luôn bé hơn số chia.',
 kt:[640,410],hoatHinh:true,tham:{tong:{min:1,max:100,buoc:1,mac:17,ten:'Số đồ vật'},so:{min:2,max:9,buoc:1,mac:3,ten:'Số chia'},kieu:{min:0,max:1,buoc:1,mac:0,ten:'0: chia đều 1: theo nhóm'},vat:VATTHAM},
 trangthai:()=>({d:0}),khiDoi:(v,st)=>{st.d=0},buoc:(v,st,dt)=>{st.d=Math.min(v.tong,st.d+dt*5)},
 nut:[{ten:'Chia 1 lượt',lam:(v,st)=>{const k=v.kieu?v.so:v.so;const lim=v.tong-v.tong%k;st.d=Math.min(lim,Math.floor(st.d/k)*k+k);if(st.d>=lim)st.d=v.tong}},{ten:'Làm lại',lam:(v,st)=>{st.d=0}}],
 ve:(v,st)=>{const n=v.tong,k=v.so,{q,r}=CHIAKQ(v),full=q*k,d=Math.min(Math.floor(st.d),n),dd=Math.min(d,full);let s='';const vt=VAT[v.vat];
  const con=n-dd,c=26;s+=R(14,10,612,Math.ceil(Math.max(con,1)/22)*c+14,{f:'#f1f8e9',m:'#aed581',r:8});for(let i=0;i<con;i++)s+=`<g transform="translate(${f(28+(i%22)*c)},${f(24+Math.floor(i/22)*c)}) scale(.78)">`+ic(vt,0,0)+`</g>`;
  s+=TX(620,Math.ceil(Math.max(con,1)/22)*c+40,'Còn lại chưa chia: '+con,{a:'end',c:13,m:'#558b2f'});const Y=Math.ceil(Math.max(con,1)/22)*c+56;
  if(!v.kieu){const w=Math.min(66,600/k-4);for(let j=0;j<k;j++){const x=14+j*(w+4),cnt=Math.floor(dd/k)+(j<dd%k?1:0);s+=`<ellipse cx="${f(x+w/2)}" cy="${f(Y+105)}" rx="${f(w/2)}" ry="12" fill="#fffde7" stroke="#a1887f" stroke-width="1.5"/>`+R(x,Y,w,100,{f:'#fffde7',m:'#d7ccc8',r:6,w:1});
    for(let i=0;i<cnt;i++)s+=C(x+10+(i%3)*((w-20)/2),Y+12+Math.floor(i/3)*10,4.5,{f:'#ffb74d',m:'#ef6c00',w:1});s+=TX(x+w/2,Y+136,String(cnt),{c:15,b:1,m:'#5d4037'})}}
  else{const g=Math.floor(dd/k),cols=Math.min(10,Math.max(q,1)),w=Math.min(58,600/cols-4);for(let j=0;j<q;j++){const x=14+(j%cols)*(w+4),y=Y+Math.floor(j/cols)*46,cnt=j<g?k:j===g?dd%k:0;s+=R(x,y,w,40,{f:j<g?'#e3f2fd':'#fafafa',m:'#90caf9',r:5,w:1});for(let i=0;i<cnt;i++)s+=C(x+8+(i%5)*((w-16)/4),y+12+Math.floor(i/5)*14,4,{f:'#42a5f5',m:'#1565c0',w:1})}}
  if(d>=n){s+=KQ(320,392,420,r?so(n)+' : '+k+' = '+q+' (dư '+r+')':so(n)+' : '+k+' = '+q)+(r?TX(320,350,'Còn thừa '+r+' – không đủ để chia tiếp ('+r+' < '+k+')',{c:14,m:'#c62828',b:1}):TX(320,350,'Chia hết, không còn thừa',{c:14,m:'#2e7d32',b:1}))}
  return s},
 so:v=>{const {q,r}=CHIAKQ(v);return [[v.kieu?'Số nhóm':'Mỗi phần',String(q)],['Số dư',String(r)],['Thử lại',q+' × '+v.so+(r?' + '+r:'')+' = '+v.tong]]}});

/* ===== 3) Một phần mấy của một hình ===== */
S.them({id:'th3_motphan',mon:'Toán',lop:[3],bai:'Bài 14',ten:'Một phần mấy – chia hình thành các phần bằng nhau',
 mota:'Chọn số phần và loại hình. Hình được chia thành các phần BẰNG NHAU, tô 1 phần → đã tô "một phần" mấy của hình. Bấm "Chia không đều" để thấy: phần không bằng nhau thì KHÔNG gọi là một phần mấy.',
 kt:[600,330],tham:{so_phan:{min:2,max:9,buoc:1,mac:4,ten:'Số phần bằng nhau'},hinh:{min:0,max:2,buoc:1,mac:0,ten:'0 tròn 1 chữ nhật 2 vuông'},to:{min:1,max:9,buoc:1,mac:1,ten:'Số phần tô'}},
 trangthai:()=>({lech:0}),nut:[{ten:'Chia đều / Chia không đều',lam:(v,st)=>{st.lech=1-st.lech}}],
 ve:(v,st)=>{const n=v.so_phan,t=Math.min(v.to,n),cx=170,cy=160;let s='';const FT='#ffcc80',M='#37474f';const w=[];let S0=0;for(let i=0;i<n;i++){const x=st.lech?(i%2?0.6:1.4):1;w.push(x);S0+=x}
  if(v.hinh===0){const r=120;let a=-Math.PI/2;for(let i=0;i<n;i++){const da=w[i]/S0*2*Math.PI,a1=a+da;s+=`<path d="M${cx} ${cy} L${f(cx+r*Math.cos(a))} ${f(cy+r*Math.sin(a))} A${r} ${r} 0 ${da>Math.PI?1:0} 1 ${f(cx+r*Math.cos(a1))} ${f(cy+r*Math.sin(a1))}z" fill="${i<t?FT:'#fff'}" stroke="${M}" stroke-width="2"/>`;a=a1}}
  else{const W=v.hinh===1?300:220,H=v.hinh===1?150:220;let x=cx-W/2;for(let i=0;i<n;i++){const ww=w[i]/S0*W;s+=R(x,cy-H/2,ww,H,{f:i<t?FT:'#fff',m:M,w:2});x+=ww}}
  const xr=470;if(st.lech)s+=TX(xr,120,'Các phần KHÔNG bằng nhau',{c:15,b:1,m:'#c62828'})+TX(xr,146,'→ không viết được',{c:14,m:'#c62828'})+TX(xr,168,'"một phần '+n+'"',{c:14,m:'#c62828'});
  else{s+=TX(xr,90,'Chia thành '+n+' phần bằng nhau',{c:15,b:1})+TX(xr,116,'tô màu '+t+' phần',{c:15});s+=`<text x="${xr}" y="190" text-anchor="middle" font-size="34" font-weight="bold" fill="#e65100">${t}/${n}</text>`;if(t===1)s+=TX(xr,240,'Một phần '+['','','hai','ba','tư','năm','sáu','bảy','tám','chín'][n],{c:16,b:1,m:'#2e7d32'})}
  return s},
 so:(v,st)=>[['Số phần bằng nhau',String(v.so_phan)],['Số phần tô',String(Math.min(v.to,v.so_phan))]]});

/* ===== 4) Một phần mấy của một nhóm đồ vật ===== */
S.them({id:'th3_motphan_nhom',mon:'Toán',lop:[3],bai:'Bài 14',ten:'Tìm một phần mấy của một số – chia nhóm đồ vật',
 mota:'Bấm Chạy: các đồ vật được chia lần lượt vào các phần bằng nhau. Số đồ vật trong MỘT phần chính là 1/n của tổng số: lấy tổng chia cho n.',
 kt:[640,400],hoatHinh:true,tham:{tong:{min:2,max:60,buoc:1,mac:12,ten:'Tổng số đồ vật'},so_phan:{min:2,max:9,buoc:1,mac:3,ten:'Chia thành (phần)'},vat:VATTHAM},
 ve:(v,st,t)=>{const n=v.tong,k=v.so_phan,ok=n%k===0,d=Math.min(n,Math.floor(t*6));let s='';const vt=VAT[v.vat];
  const con=n-d;for(let i=0;i<con;i++)s+=`<g transform="translate(${f(30+(i%20)*29)},${f(26+Math.floor(i/20)*28)}) scale(.8)">`+ic(vt,0,0)+`</g>`;
  const Y=130,w=Math.min(130,600/k-8),hh=Math.min(200,Math.ceil(n/k/3)*26+30);for(let j=0;j<k;j++){const x=16+j*(w+8),on=j===0;s+=`<rect x="${f(x)}" y="${Y}" width="${f(w)}" height="${f(hh)}" rx="16" fill="${on?'#fff3e0':'#fafafa'}" stroke="${on?'#ef6c00':'#b0bec5'}" stroke-width="${on?2.4:1.3}" stroke-dasharray="${on?'0':'6 4'}"/>`;
   const cnt=Math.floor(d/k)+(j<d%k?1:0),pc=Math.max(1,Math.floor((w-10)/26));for(let i=0;i<cnt;i++)s+=`<g transform="translate(${f(x+18+(i%pc)*26)},${f(Y+20+Math.floor(i/pc)*26)}) scale(.74)">`+ic(vt,0,0)+`</g>`}
  if(!ok)s+=TX(320,Y+hh+34,n+' không chia hết cho '+k+' – hãy chọn số khác',{c:15,b:1,m:'#c62828'});
  else if(d>=n)s+=`<text x="230" y="${Y+hh+44}" text-anchor="middle" font-size="22" font-weight="bold" fill="#e65100">1/${k}</text>`+TX(380,Y+hh+42,'của '+n+' là '+n+' : '+k+' = '+n/k,{c:18,b:1,m:'#2e7d32'});
  return s},
 so:v=>[['Tổng',String(v.tong)],['Số phần',String(v.so_phan)],['Một phần',v.tong%v.so_phan?'không chia đều':String(v.tong/v.so_phan)]]});

/* ===== 5) Trung điểm của đoạn thẳng trên thước ===== */
const THUOC=(X,Y,u,cm,mm)=>{let s=R(X-12,Y,cm*u+24,46,{f:'#fff9c4',m:'#f9a825',r:5});for(let i=0;i<=cm*(mm?10:1);i++){const x=X+i*u/(mm?10:1),big=mm?i%10===0:true,mid=mm&&i%5===0;s+=L(x,Y,x,Y+(big?16:mid?11:6),'#5d4037',big?1.4:.7);if(big)s+=TX(x,Y+32,String(mm?i/10:i),{c:12,m:'#3e2723'})}return s};
S.them({id:'th3_trungdiem',mon:'Toán',lop:[3],bai:'Bài 16',ten:'Trung điểm của đoạn thẳng – kéo điểm M',
 mota:'Đoạn thẳng AB đặt trên thước xăng-ti-mét. Kéo điểm M: khi AM = MB thì M là trung điểm của AB (M ở giữa A, B và chia AB thành hai đoạn bằng nhau). Trung điểm nằm ở vạch (vạch A + vạch B) : 2.',
 kt:[640,260],tham:{dau:{min:0,max:10,buoc:1,mac:2,ten:'Vạch của A'},do_dai:{min:2,max:18,buoc:1,mac:8,ten:'AB (cm)'}},
 trangthai:()=>({m:4}),khiDoi:(v,st)=>{st.m=Math.min(st.m,v.do_dai)},
 diem:[{id:'M',vitri:(v,st)=>{const u=33,X=24;return [X+(v.dau+st.m)*u,110]},keo:(v,st,x)=>{const u=33,X=24;st.m=kep(Math.round(((x-X)/u-v.dau)*2)/2,0,Math.min(v.do_dai,18-v.dau))}}],
 ve:(v,st)=>{const u=33,X=24,a=v.dau,b=Math.min(18,v.dau+v.do_dai),AB=b-a,m=Math.min(st.m,AB);let s=THUOC(X,150,u,18,1);const xa=X+a*u,xb=X+b*u,xm=X+(a+m)*u;
  s+=L(xa,110,xb,110,'#1565c0',3)+C(xa,110,4,{f:'#1565c0',m:'#1565c0'})+C(xb,110,4,{f:'#1565c0',m:'#1565c0'})+TX(xa,96,'A',{c:17,b:1,i:1})+TX(xb,96,'B',{c:17,b:1,i:1})+C(xm,110,6,{f:'#e53935',m:'#b71c1c'})+TX(xm,92,'M',{c:17,b:1,i:1,m:'#c62828'});
  s+=L(xa,110,xa,150,'#90a4ae',1,'stroke-dasharray="3 2"')+L(xb,110,xb,150,'#90a4ae',1,'stroke-dasharray="3 2"')+L(xm,110,xm,150,'#e57373',1,'stroke-dasharray="3 2"');
  const am=m,mb=AB-m,eq=Math.abs(am-mb)<1e-9;s+=TX(320,36,'AM = '+K_(am)+' cm   ·   MB = '+K_(mb)+' cm',{c:17,b:1})+TX(320,62,eq?'AM = MB → M là trung điểm của AB':'AM ≠ MB → M chưa phải trung điểm',{c:15,b:1,m:eq?'#2e7d32':'#c62828'});return s},
 so:v=>{const AB=Math.min(18,v.dau+v.do_dai)-v.dau;return [['Độ dài AB',AB+' cm'],['Trung điểm ở vạch',String(K_(v.dau+AB/2))]]}});
function K_(x){return String(x).replace('.',',')}

/* ===== 6) Hình tròn – bán kính, đường kính ===== */
S.them({id:'th3_tron',mon:'Toán',lop:[3],bai:'Bài 17',ten:'Hình tròn – tâm, bán kính, đường kính',
 mota:'Kéo điểm M trên đường tròn: OM luôn bằng bán kính. Đường kính đi qua tâm và dài gấp 2 lần bán kính. Bấm Chạy: con bọ đi theo các đường kính của các hình tròn xếp liền nhau – quãng đường = số hình × đường kính.',
 kt:[640,330],hoatHinh:true,tham:{ban_kinh:{min:1,max:12,buoc:1,mac:7,ten:'Bán kính (cm)'},so_hinh:{min:1,max:5,buoc:1,mac:3,ten:'Số hình tròn'}},
 trangthai:()=>({a:-0.8}),
 diem:[{id:'M',vitri:(v,st)=>{const r=Math.min(70,290/v.so_hinh),cx=30+r;return [cx+r*Math.cos(st.a),130+r*Math.sin(st.a)]},keo:(v,st,x,y)=>{const r=Math.min(70,290/v.so_hinh),cx=30+r;st.a=Math.atan2(y-130,x-cx)}}],
 ve:(v,st,t)=>{const n=v.so_hinh,r=Math.min(58,280/n),X=30,Y=150,cx=X+r;let s='';const COL=['#fff9c4','#e1f5fe','#fce4ec','#e8f5e9','#ede7f6'];
  for(let i=0;i<n;i++){const c=X+r+2*r*i;s+=C(c,Y,r,{f:COL[i],m:'#5d4037',w:2})+C(c,Y,2.5,{f:'#000',m:'#000'})}
  s+=L(X,Y,X+2*r*n,Y,'#e53935',2.2,'stroke-dasharray="6 4"');const mx=cx+r*Math.cos(st.a),my=Y+r*Math.sin(st.a);s+=L(cx,Y,mx,my,'#1565c0',2.4)+TX(cx-6,Y+18,'O',{c:14,i:1,b:1})+TX((cx+mx)/2+8,(Y+my)/2-6,v.ban_kinh+' cm',{a:'start',c:13,b:1,m:'#1565c0'});
  const L0=2*r*n,p=Math.min(1,t/4),bx=X+L0*p;s+=`<ellipse cx="${f(bx)}" cy="${Y}" rx="9" ry="7" fill="#e53935" stroke="#7f0000"/>`+C(bx+8,Y,3.5,{f:'#212121',m:'#212121'});
  const di=Math.round(p*n*2*v.ban_kinh),TX0=320;s+=TX(TX0,250,'Đường kính = 2 × '+v.ban_kinh+' = '+2*v.ban_kinh+' cm',{c:15,b:1});s+=TX(TX0,276,'Bọ đã đi: '+di+' cm',{c:15,m:'#c62828',b:1});
  if(p>=1)s+=TX(TX0,304,'Quãng đường: '+n+' × '+2*v.ban_kinh+' = '+n*2*v.ban_kinh+' cm',{c:15,m:'#2e7d32',b:1});return s},
 so:v=>[['Bán kính',v.ban_kinh+' cm'],['Đường kính',2*v.ban_kinh+' cm'],['Đi qua '+v.so_hinh+' đường kính',2*v.ban_kinh*v.so_hinh+' cm']]});

/* ===== 7) Góc vuông, góc không vuông – kiểm tra bằng ê ke ===== */
S.them({id:'th3_goc',mon:'Toán',lop:[3],bai:'Bài 18',ten:'Góc vuông, góc không vuông – kiểm tra bằng ê ke',
 mota:'Kéo đầu cạnh OB để mở rộng hoặc thu hẹp góc. Đặt ê ke: góc vuông khi cạnh góc vuông của ê ke trùng khít hai cạnh của góc; nếu không trùng khít thì là góc không vuông.',
 kt:[600,330],tham:{goc:{min:20,max:160,buoc:5,mac:90,ten:'Độ mở của góc'}},
 diem:[{id:'B',vitri:v=>{const a=v.goc*Math.PI/180;return [180+200*Math.cos(a),270-200*Math.sin(a)]},keo:(v,st,x,y)=>{v.goc=kep(Math.round(Math.atan2(270-y,x-180)*180/Math.PI/5)*5,20,160)}}],
 ve:v=>{const O=[180,270],a=v.goc*Math.PI/180;let s=`<polygon points="180,270 180,140 310,270" fill="rgba(255,213,79,.45)" stroke="#f9a825" stroke-width="2"/>`+R(180,256,14,14,{m:'#f9a825',w:1.4});
  s+=L(O[0],O[1],O[0]+260,O[1],'#263238',3)+L(O[0],O[1],O[0]+210*Math.cos(a),O[1]-210*Math.sin(a),'#1565c0',3)+C(O[0],O[1],4,{f:'#000',m:'#000'})+TX(O[0]-12,O[1]+6,'O',{c:16,b:1,i:1})+TX(O[0]+270,O[1]+6,'A',{c:16,b:1,i:1})+TX(O[0]+222*Math.cos(a),O[1]-222*Math.sin(a),'B',{c:16,b:1,i:1});
  const vu=v.goc===90;s+=`<path d="M${O[0]+40} ${O[1]} A40 40 0 0 0 ${f(O[0]+40*Math.cos(a))} ${f(O[1]-40*Math.sin(a))}" fill="none" stroke="${vu?'#2e7d32':'#e53935'}" stroke-width="2"/>`;
  s+=KQ(470,60,230,vu?'Góc vuông':'Góc không vuông',vu?'#2e7d32':'#c62828')+TX(470,96,'đỉnh O; cạnh OA, OB',{c:14});s+=TX(470,128,'Vàng: ê ke (góc vuông)',{c:12,m:'#f57f17'});return s},
 so:v=>[['Góc đỉnh O',v.goc===90?'vuông':'không vuông'],['So với ê ke',v.goc<90?'hẹp hơn':v.goc>90?'rộng hơn':'trùng khít']]});

/* ===== 8) Gấp một số lên / giảm một số đi nhiều lần ===== */
S.them({id:'th3_gap',mon:'Toán',lop:[3],bai:'Bài 24',ten:'Gấp một số lên, giảm một số đi một số lần – sơ đồ đoạn thẳng',
 mota:'Gấp a lên k lần: lấy k đoạn bằng nhau, mỗi đoạn a → a × k. Giảm a đi k lần: chia đoạn a thành k phần bằng nhau, lấy 1 phần → a : k. Bấm Chạy để xem từng đoạn.',
 kt:[640,300],hoatHinh:true,tham:{a:{min:1,max:100,buoc:1,mac:6,ten:'Số a'},k:{min:2,max:9,buoc:1,mac:3,ten:'Số lần k'},kieu:{min:0,max:1,buoc:1,mac:0,ten:'0: gấp 1: giảm'}},
 ve:(v,st,t)=>{const a=v.a,k=v.k,X=90,W=480,d=Math.min(k,Math.floor(t*1.5));let s='';
  if(!v.kieu){const u=W/k;s+=TX(X-10,70,'Số a',{a:'end',c:15,b:1})+L(X,66,X+u,66,'#1e88e5',4)+TX(X+u/2,52,String(a),{c:15,m:'#1565c0'})+TX(X-10,150,'Gấp '+k+' lần',{a:'end',c:14,b:1});
   for(let i=0;i<k;i++){const on=i<d;s+=L(X+i*u,146,X+(i+1)*u,146,on?'#e53935':'#e0e0e0',4)+L(X+i*u,138,X+i*u,154,'#455a64',1.4);if(on)s+=TX(X+(i+.5)*u,134,String(a),{c:13,m:'#c62828'})}s+=L(X+W,138,X+W,154,'#455a64',1.4);
   if(d>=k)s+=NGOAC(X,X+W,166,false)+KQ(X+W/2,214,220,a+' × '+k+' = '+so(a*k))}
  else{const u=W/k,ok=a%k===0;s+=TX(X-10,70,'Số a',{a:'end',c:15,b:1});for(let i=0;i<k;i++){s+=L(X+i*u,66,X+(i+1)*u,66,'#e53935',4)+L(X+i*u,58,X+i*u,74,'#455a64',1.4)}s+=L(X+W,58,X+W,74,'#455a64',1.4)+NGOAC(X,X+W,52,true)+TX(X+W/2,30,String(a),{c:15,m:'#c62828'});
   s+=TX(X-10,150,'Giảm '+k+' lần',{a:'end',c:14,b:1});if(d>=1)s+=L(X,146,X+u,146,'#1e88e5',4)+NGOAC(X,X+u,160,false);
   if(d>=k)s+=ok?KQ(X+W/2,230,220,a+' : '+k+' = '+a/k):TX(X+W/2,230,a+' không chia hết cho '+k+' – chọn số khác',{c:15,b:1,m:'#c62828'})}
  return s},
 so:v=>[[v.kieu?'Giảm '+v.a+' đi '+v.k+' lần':'Gấp '+v.a+' lên '+v.k+' lần',v.kieu?(v.a%v.k?'—':String(v.a/v.k)):so(v.a*v.k)]]});

/* ===== 9) Số lớn gấp mấy lần số bé ===== */
S.them({id:'th3_maylan',mon:'Toán',lop:[3],bai:'Bài 39',ten:'Số lớn gấp mấy lần số bé – đặt đoạn bé dọc đoạn lớn',
 mota:'Bấm Chạy: đoạn thẳng biểu thị số bé được đặt liên tiếp dọc theo đoạn biểu thị số lớn. Số lần đặt vừa khít chính là số lớn gấp mấy lần số bé = số lớn : số bé. Khi đó số bé bằng 1/(số lần) số lớn.',
 kt:[640,300],hoatHinh:true,tham:{lon:{min:2,max:100,buoc:1,mac:12,ten:'Số lớn'},be:{min:1,max:50,buoc:1,mac:3,ten:'Số bé'}},
 ve:(v,st,t)=>{const L0=v.lon,b=Math.min(v.be,v.lon),X=90,W=480,u=W*b/L0,kmax=Math.floor(L0/b),d=Math.min(kmax,Math.floor(t*1.5));let s='';
  s+=TX(X-10,74,'Số lớn',{a:'end',c:15,b:1})+L(X,70,X+W,70,'#e53935',5)+NGOAC(X,X+W,56,true)+TX(X+W/2,36,String(L0),{c:15,m:'#c62828'});
  s+=TX(X-10,154,'Số bé',{a:'end',c:15,b:1})+L(X,150,X+u,150,'#1e88e5',5)+TX(X+u/2,172,String(b),{c:14,m:'#1565c0'});
  for(let i=0;i<d;i++)s+=R(X+i*u,62,u,16,{f:'rgba(30,136,229,.25)',m:'#1565c0',w:1})+TX(X+(i+.5)*u,98,String(i+1),{c:12,m:'#1565c0'});
  if(d>=kmax)s+=L0%b===0?KQ(320,236,360,L0+' : '+b+' = '+L0/b+' → gấp '+L0/b+' lần'):TX(320,236,L0+' không chia hết cho '+b+' (thừa '+L0%b+')',{c:15,b:1,m:'#c62828'});return s},
 so:v=>[['Số lớn : số bé',v.lon%v.be?'không chia hết':v.lon+' : '+v.be+' = '+v.lon/v.be],['Số bé bằng',v.lon%v.be?'—':'1/'+v.lon/v.be+' số lớn']]});

/* ===== 10) Đo độ dài bằng thước mi-li-mét ===== */
S.them({id:'th3_thuocmm',mon:'Toán',lop:[3],bai:'Bài 30',ten:'Mi-li-mét – đo độ dài bằng thước có vạch mi-li-mét',
 mota:'Kéo đầu bút chì. Mỗi khoảng nhỏ trên thước dài 1 mm; 1 cm = 10 mm. Độ dài = vạch cuối − vạch đầu. Ví dụ 4 cm 7 mm = 47 mm.',
 kt:[640,250],tham:{do_dai:{min:1,max:150,buoc:1,mac:47,ten:'Độ dài (mm)'},dau:{min:0,max:30,buoc:1,mac:0,ten:'Vạch đầu (mm)'}},
 diem:[{id:'D',vitri:v=>{const u=3.4,X=40;return [X+(v.dau+v.do_dai)*u,96]},keo:(v,st,x)=>{const u=3.4,X=40;v.do_dai=kep(Math.round((x-X)/u-v.dau),1,Math.min(150,170-v.dau))}}],
 ve:v=>{const u=3.4,X=40,a=v.dau,b=Math.min(170,v.dau+v.do_dai);let s=THUOC(X,130,u*10,17,1);const xa=X+a*u,xb=X+b*u;
  s+=`<rect x="${f(xa+12)}" y="88" width="${f(Math.max(2,xb-xa-12-8))}" height="16" fill="#ffe082" stroke="#f9a825" stroke-width="1.3"/><polygon points="${f(xa)},96 ${f(xa+12)},88 ${f(xa+12)},104" fill="#ffe0b2" stroke="#f9a825"/><rect x="${f(xb-8)}" y="88" width="8" height="16" fill="#f48fb1" stroke="#ad1457"/>`+L(xa,104,xa,130,'#90a4ae',1,'stroke-dasharray="3 2"')+L(xb,104,xb,130,'#90a4ae',1,'stroke-dasharray="3 2"');
  const d=b-a,cm=Math.floor(d/10),mm=d%10;s+=TX(320,40,'Dài '+d+' mm'+(cm?' = '+cm+' cm'+(mm?' '+mm+' mm':''):''),{c:18,b:1,m:'#2e7d32'});return s},
 so:v=>{const d=Math.min(170,v.dau+v.do_dai)-v.dau;return [['Độ dài',d+' mm'],['Đổi',Math.floor(d/10)+' cm '+d%10+' mm'],['1 cm','10 mm']]}});

/* ===== 11) Cân đĩa – gam ===== */
const QC=[500,200,100,50,20,10,5,2,1];
S.them({id:'th3_can',mon:'Toán',lop:[3],bai:'Bài 31',ten:'Cân đĩa – tìm cân nặng của vật bằng các quả cân (gam)',
 mota:'Bấm các nút để đặt quả cân lên đĩa phải. Đĩa nào nặng hơn thì hạ xuống. Khi cân thăng bằng: cân nặng của vật = tổng các quả cân. 1 kg = 1 000 g.',
 kt:[640,330],tham:{vat:{min:1,max:1000,buoc:1,mac:255,ten:'Vật nặng (g)'}},
 trangthai:()=>({q:[]}),khiDoi:(v,st)=>{st.q=[]},
 nut:QC.map(g=>({ten:'+ '+g+' g',lam:(v,st)=>{if(st.q.length<15)st.q.push(g)}})).concat([{ten:'Bỏ quả cuối',lam:(v,st)=>{st.q.pop()}},{ten:'Bỏ hết',lam:(v,st)=>{st.q=[]}}]),
 ve:(v,st)=>{const tong=st.q.reduce((a,b)=>a+b,0),df=tong-v.vat,goc=Math.max(-12,Math.min(12,df===0?0:Math.sign(df)*Math.min(12,2+Math.abs(df)/30)))*Math.PI/180,cx=320,yb=110,arm=190;
  const lx=cx-arm*Math.cos(goc),ly=yb-arm*Math.sin(goc),rx=cx+arm*Math.cos(goc),ry=yb+arm*Math.sin(goc);let s=`<polygon points="${cx-60},300 ${cx+60},300 ${cx+12},270 ${cx-12},270" fill="#b0bec5" stroke="#546e7a"/>`+R(cx-8,yb,16,162,{f:'#cfd8dc',m:'#546e7a'})+L(lx,ly,rx,ry,'#455a64',6)+C(cx,yb,7,{f:'#fff',m:'#455a64',w:2});
  const pan=(x,y)=>L(x,y,x-60,y+70,'#78909c',1.2)+L(x,y,x+60,y+70,'#78909c',1.2)+`<path d="M${f(x-80)} ${f(y+70)} Q${f(x)} ${f(y+98)} ${f(x+80)} ${f(y+70)}z" fill="#eceff1" stroke="#546e7a" stroke-width="1.5"/>`;s+=pan(lx,ly)+pan(rx,ry);
  s+=R(lx-28,ly+34,56,36,{f:'#ffcdd2',m:'#c62828',r:4})+TX(lx,ly+58,df===0?so(v.vat)+' g':'? g',{c:14,b:1});
  st.q.forEach((g,i)=>{const x=rx-66+(i%5)*33,y=ry+70-(Math.floor(i/5)+1)*26,h=g>=100?24:18;s+=`<path d="M${f(x)} ${f(y+26)} L${f(x+4)} ${f(y+26-h)} L${f(x+26)} ${f(y+26-h)} L${f(x+30)} ${f(y+26)}z" fill="#90a4ae" stroke="#37474f"/>`+TX(x+15,y+22,String(g),{c:10,b:1,m:'#fff'})});
  s+=TX(cx,30,df===0?'Thăng bằng! Vật nặng '+so(tong)+' g':df<0?'Đĩa có vật nặng hơn → thêm quả cân':'Quả cân nặng hơn → bớt quả cân',{c:16,b:1,m:df===0?'#2e7d32':'#c62828'});return s},
 so:(v,st)=>[['Tổng quả cân',so(st.q.reduce((a,b)=>a+b,0))+' g'],['Các quả cân',st.q.join(' + ')||'—']]});

/* ===== 12) Rót nước – mi-li-lít ===== */
S.them({id:'th3_rot',mon:'Toán',lop:[3],bai:'Bài 32',ten:'Mi-li-lít – rót nước từ bình sang các cốc',
 mota:'Bấm Chạy để rót nước từ bình sang lần lượt các cốc, mỗi cốc rót đúng số mi-li-lít đã chọn. Nước trong bình = tổng nước ở các cốc + nước còn lại. 1 l = 1 000 ml.',
 kt:[640,330],hoatHinh:true,tham:{nuoc:{min:100,max:2000,buoc:10,mac:1000,ten:'Nước trong bình (ml)'},coc:{min:10,max:500,buoc:10,mac:200,ten:'Mỗi cốc (ml)'},so_coc:{min:1,max:6,buoc:1,mac:3,ten:'Số cốc'}},
 ve:(v,st,t)=>{const tot=v.nuoc,cap=v.coc,n=v.so_coc,chay=Math.min(t*300,n*cap);let s='';let con=tot;const rot=[];for(let i=0;i<n;i++){const x=Math.max(0,Math.min(cap,chay-i*cap,con));rot.push(x);con-=x}
  const mx=2000,h=220,X=40,Y=60;s+=`<rect x="${X}" y="${f(Y+h-con/mx*h)}" width="110" height="${f(con/mx*h)}" fill="#81d4fa"/>`+`<path d="M${X} ${Y-10} L${X} ${Y+h} L${X+110} ${Y+h} L${X+110} ${Y-10}" fill="none" stroke="#0277bd" stroke-width="2.4"/>`;
  for(let m=200;m<=mx;m+=200)s+=L(X,Y+h-m/mx*h,X+14,Y+h-m/mx*h,'#01579b',1.2)+TX(X+18,Y+h-m/mx*h+4,so(m),{a:'start',c:10});s+=TX(X+55,Y+h+22,'Bình: còn '+so(con)+' ml',{c:14,b:1});
  const cw=Math.min(70,400/n-10);rot.forEach((x,i)=>{const cx=200+i*(cw+12),ch=Math.max(40,Math.min(150,cap/500*150));s+=`<rect x="${f(cx)}" y="${f(Y+h-x/cap*ch)}" width="${f(cw)}" height="${f(x/cap*ch)}" fill="#b3e5fc"/><path d="M${f(cx)} ${f(Y+h-ch)} L${f(cx)} ${Y+h} L${f(cx+cw)} ${Y+h} L${f(cx+cw)} ${f(Y+h-ch)}" fill="none" stroke="#546e7a" stroke-width="2"/>`+TX(cx+cw/2,Y+h+22,so(Math.round(x))+' ml',{c:12})});
  const het=chay>=n*cap||con<=0;if(het)s+=TX(400,30,so(tot)+' − '+rot.map(x=>so(Math.round(x))).join(' − ')+' = '+so(con)+' ml',{c:15,b:1,m:'#2e7d32'});if(tot<n*cap&&het)s+=TX(400,52,'Bình không đủ nước cho tất cả các cốc',{c:13,m:'#c62828'});return s},
 so:v=>[['Rót ra',so(Math.min(v.nuoc,v.coc*v.so_coc))+' ml'],['Còn lại',so(Math.max(0,v.nuoc-v.coc*v.so_coc))+' ml']]});

/* ===== 13) Nhiệt kế ===== */
S.them({id:'th3_nhietke',mon:'Toán',lop:[3],bai:'Bài 33',ten:'Nhiệt kế – đọc và so sánh nhiệt độ (°C)',
 mota:'Kéo đỉnh cột chất lỏng (hoặc dùng thanh trượt). Đọc nhiệt độ ở vạch ngang với đỉnh cột; mỗi vạch nhỏ là 1 °C. Cột cao hơn → nóng hơn. Nhiệt độ cơ thể người khoảng 37 °C, nước đá đang tan 0 °C.',
 kt:[600,360],tham:{nhiet_do:{min:0,max:50,buoc:1,mac:30,ten:'Nhiệt kế A (°C)'},t2:{min:0,max:50,buoc:1,mac:17,ten:'Nhiệt kế B (°C)'}},
 diem:[{id:'A',vitri:v=>[120,40+260-v.nhiet_do/50*260],keo:(v,st,x,y)=>{v.nhiet_do=kep(Math.round((300-y)/260*50),0,50)}},{id:'B',vitri:v=>[300,40+260-v.t2/50*260],keo:(v,st,x,y)=>{v.t2=kep(Math.round((300-y)/260*50),0,50)}}],
 ve:v=>{let s='';[[120,v.nhiet_do,'A'],[300,v.t2,'B']].forEach(([x,d,n])=>{const py=q=>40+260-q/50*260;s+=R(x-10,28,20,282,{f:'#fff',m:'#78909c',r:10,w:1.6})+C(x,322,16,{f:'#ef5350',m:'#c62828'})+R(x-5,py(d),10,310-py(d),{f:'#ef5350',m:'none',w:0});
  for(let q=0;q<=50;q++)s+=L(x+11,py(q),x+(q%10===0?26:q%5===0?21:16),py(q),'#455a64',q%10===0?1.3:.7)+(q%10===0?TX(x+30,py(q)+4,String(q),{a:'start',c:12}):'');s+=TX(x-30,py(d)+5,d+' °C',{a:'end',c:14,b:1,m:'#c62828'})+TX(x,352,n,{c:16,b:1})});
  const ds=Math.abs(v.nhiet_do-v.t2);s+=TX(480,150,v.nhiet_do===v.t2?'A và B bằng nhau':(v.nhiet_do>v.t2?'A':'B')+' nóng hơn',{c:16,b:1,m:'#2e7d32'})+TX(480,180,'Chênh lệch: '+ds+' °C',{c:15});return s},
 so:v=>[['A',v.nhiet_do+' °C'],['B',v.t2+' °C'],['Chênh lệch',Math.abs(v.nhiet_do-v.t2)+' °C']]});

/* ===== 14) Làm tròn số trên tia số ===== */
const HANG=[[10,'chục','đơn vị'],[100,'trăm','chục'],[1000,'nghìn','trăm'],[10000,'chục nghìn','nghìn']];
S.them({id:'th3_lamtron',mon:'Toán',lop:[3],bai:'Bài 48',ten:'Làm tròn số – số gần mốc nào hơn trên tia số',
 mota:'Chọn số và hàng làm tròn. Số nằm giữa hai mốc tròn; làm tròn về mốc GẦN HƠN. Quy tắc: xét chữ số ở hàng ngay bên phải hàng làm tròn – bé hơn 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên.',
 kt:[640,300],tham:{so:{min:0,max:99999,buoc:1,mac:3476,ten:'Số'},hang:{min:0,max:3,buoc:1,mac:1,ten:'Hàng: 0 chục 1 trăm 2 nghìn 3 chục nghìn'}},
 ve:v=>{const [b,ten,sau]=HANG[v.hang],n=v.so,lo=Math.floor(n/b)*b,hi=lo+b,kq=n-lo>=b/2?hi:lo,X=50,W=540,px=x=>X+(x-lo)/b*W,Y=150,cs=Math.floor(n/(b/10))%10;let s='';
  s+=L(X-20,Y,X+W+24,Y,'#37474f',2);for(let i=0;i<=10;i++){const x=X+i*W/10;s+=L(x,Y-(i%5===0?12:6),x,Y+(i%5===0?12:6),i===5?'#ef6c00':'#455a64',i%5===0?2:1)}
  s+=TX(X,Y+34,so(lo),{c:16,b:1,m:'#1565c0'})+TX(X+W,Y+34,so(hi),{c:16,b:1,m:'#1565c0'})+TX(X+W/2,Y+34,so(lo+b/2),{c:12,m:'#ef6c00'});
  const xn=px(n);s+=C(xn,Y,7,{f:'#e53935',m:'#b71c1c'})+TX(xn,Y-22,so(n),{c:16,b:1,m:'#b71c1c'})+CUNG(xn,px(kq),Y-34,40,'#2e7d32')+MUI(px(kq)+(kq>n?-2:2),Y-36,px(kq),Y-14,'#2e7d32',2);
  s+=TX(320,40,'Làm tròn '+so(n)+' đến hàng '+ten+': chữ số hàng '+sau+' là '+cs+(cs<5?' < 5 → làm tròn xuống':' ≥ 5 → làm tròn lên'),{c:14,b:1})+KQ(320,262,220,so(n)+' ≈ '+so(kq));return s},
 so:v=>{const b=HANG[v.hang][0],lo=Math.floor(v.so/b)*b;return [['Mốc dưới',so(lo)],['Mốc trên',so(lo+b)],['Kết quả',so(v.so-lo>=b/2?lo+b:lo)]]}});

/* ===== 15) Đồng hồ – thời gian trôi ===== */
const BUOI3=g=>g<11?'sáng':g<13?'trưa':g<18?'chiều':g<21?'tối':'đêm';
const DH3=(h,m)=>(h%12===0?12:h%12)+' giờ '+(m<10?'0':'')+m+' phút';
S.them({id:'th3_dongho',mon:'Toán',lop:[3],bai:'Bài 66',ten:'Xem đồng hồ – kim giờ, kim phút, thời gian trôi qua',
 mota:'Kéo kim phút (hoặc dùng thanh trượt). Kim phút đi 1 vạch nhỏ = 1 phút, 1 vòng = 60 phút = 1 giờ; kim giờ đi chậm, nhích dần về số tiếp theo. Bấm Chạy để đồng hồ chạy thêm số phút đã chọn và xem lúc kết thúc.',
 kt:[640,320],hoatHinh:true,tham:{gio:{min:0,max:23,buoc:1,mac:8,ten:'Giờ'},phut:{min:0,max:59,buoc:1,mac:15,ten:'Phút'},them:{min:0,max:180,buoc:5,mac:35,ten:'Thêm (phút)'}},
 diem:[{id:'P',vitri:(v,st)=>{const a=v.phut*Math.PI/30;return [170+100*Math.sin(a),160-100*Math.cos(a)]},keo:(v,st,x,y)=>{let p=Math.round(Math.atan2(x-170,160-y)*30/Math.PI);if(p<0)p+=60;if(v.phut>45&&p<15)v.gio=(v.gio+1)%24;else if(v.phut<15&&p>45)v.gio=(v.gio+23)%24;v.phut=p%60}}],
 ve:(v,st,t)=>{const tp=Math.min(v.them,Math.floor(t*12)),tot=v.gio*60+v.phut+tp,h=Math.floor(tot/60)%24,m=tot%60,cx=170,cy=160,r=130;let s=C(cx,cy,r,{f:'#fffde7',m:'#5d4037',w:4});
  for(let i=0;i<60;i++){const a=i*Math.PI/30,l=i%5===0?12:5;s+=L(cx+(r-3)*Math.sin(a),cy-(r-3)*Math.cos(a),cx+(r-3-l)*Math.sin(a),cy-(r-3-l)*Math.cos(a),'#5d4037',i%5===0?2.2:1)}
  for(let i=1;i<=12;i++){const a=i*Math.PI/6;s+=TX(cx+(r-32)*Math.sin(a),cy-(r-32)*Math.cos(a)+6,String(i),{c:18,b:1})}
  const ah=((h%12)+m/60)*Math.PI/6,am=m*Math.PI/30;s+=L(cx,cy,cx+60*Math.sin(ah),cy-60*Math.cos(ah),'#263238',7)+L(cx,cy,cx+100*Math.sin(am),cy-100*Math.cos(am),'#1565c0',4)+C(cx,cy,6,{f:'#263238',m:'#263238'});
  s+=R(390,40,200,52,{f:'#263238',m:'#000',r:8})+TX(490,78,(h<10?'0':'')+h+':'+(m<10?'0':'')+m,{c:30,b:1,m:'#76ff03'});
  s+=TX(490,130,'Bắt đầu: '+DH3(v.gio,v.phut),{c:14})+TX(490,154,BUOI3(v.gio),{c:13,m:'#78909c'})+TX(490,190,'Đã trôi qua: '+tp+' phút',{c:14,b:1,m:'#1565c0'});if(tp>=v.them)s+=TX(490,226,'Lúc: '+DH3(h,m)+' '+BUOI3(h),{c:15,b:1,m:'#2e7d32'});return s},
 so:v=>{const tot=v.gio*60+v.phut+v.them,h=Math.floor(tot/60)%24,m=tot%60;return [['Bắt đầu',DH3(v.gio,v.phut)],['Sau '+v.them+' phút',DH3(h,m)]]}});

/* ===== 16) Tiền Việt Nam – trả tiền, tiền thừa ===== */
const MG=[100000,50000,20000,10000,5000,2000,1000];const MTIEN={1000:'#d7ccc8',2000:'#bcaaa4',5000:'#b2dfdb',10000:'#ffe082',20000:'#bbdefb',50000:'#f8bbd0',100000:'#c8e6c9'};
const tach=x=>{const o=[];for(const g of MG)while(x>=g&&o.length<12){o.push(g);x-=g}return o};
S.them({id:'th3_tien',mon:'Toán',lop:[3],bai:'Bài 68',ten:'Tiền Việt Nam – trả tiền khi mua hàng, tính tiền thừa',
 mota:'Bấm các tờ tiền để bỏ vào ví (hoặc chọn "Tiền đưa" bằng thanh trượt). So sánh tổng tiền trong ví với giá món hàng: đủ tiền thì tiền trả lại = tiền đưa − giá tiền.',
 kt:[640,330],tham:{gia:{min:500,max:100000,buoc:500,mac:7000,ten:'Giá hàng (đồng)'},dua:{min:0,max:100000,buoc:1000,mac:10000,ten:'Tiền đưa (đồng)'}},
 trangthai:()=>({vi:null}),khiDoi:(v,st)=>{st.vi=null},
 nut:MG.slice().reverse().map(g=>({ten:'+ '+so(g),lam:(v,st)=>{const a=st.vi||tach(v.dua);if(a.length<12)st.vi=a.concat(g)}})).concat([{ten:'Đổ ví',lam:(v,st)=>{st.vi=[]}}]),
 ve:(v,st)=>{const vi=st.vi||tach(v.dua),tong=vi.reduce((a,b)=>a+b,0);let s='';vi.forEach((g,i)=>{const x=20+(i%4)*112,y=20+Math.floor(i/4)*60;s+=R(x,y,104,52,{f:MTIEN[g],m:'#546e7a',r:6})+TX(x+52,y+26,so(g),{c:16,b:1})+TX(x+52,y+44,'đồng',{c:11})});
  s+=R(480,30,140,110,{f:'#fff',m:'#ef6c00',r:10})+TX(550,62,'Món hàng',{c:14,b:1})+TX(550,96,so(v.gia),{c:20,b:1,m:'#e65100'})+TX(550,120,'đồng',{c:12});
  s+=TX(320,236,'Trong ví: '+so(tong)+' đồng',{c:17,b:1});s+=tong>=v.gia?KQ(320,282,420,'Trả lại: '+so(tong)+' − '+so(v.gia)+' = '+so(tong-v.gia)):TX(320,282,'Chưa đủ tiền, còn thiếu '+so(v.gia-tong)+' đồng',{c:16,b:1,m:'#c62828'});return s},
 so:(v,st)=>{const t=(st.vi||tach(v.dua)).reduce((a,b)=>a+b,0);return [['Tiền trong ví',so(t)+' đồng'],['Giá',so(v.gia)+' đồng']]}});

/* ===== 17) Chu vi, diện tích hình chữ nhật trên lưới ô vuông ===== */
S.them({id:'th3_cvdt',mon:'Toán',lop:[3],bai:'Bài 52',ten:'Chu vi và diện tích hình chữ nhật – đếm trên lưới ô vuông',
 mota:'Mỗi ô vuông cạnh 1 cm có diện tích 1 cm². Bấm Chạy: chú kiến bò quanh hình (chu vi = (dài + rộng) × 2), sau đó tô từng hàng ô vuông (diện tích = dài × rộng). "Cắt" > 0 chia hình thành hai hình chữ nhật ghép.',
 kt:[640,400],hoatHinh:true,tham:{dai:{min:1,max:14,buoc:1,mac:6,ten:'Chiều dài (cm)'},rong:{min:1,max:10,buoc:1,mac:4,ten:'Chiều rộng (cm)'},cat:{min:0,max:13,buoc:1,mac:0,ten:'Cắt ở cột'}},
 ve:(v,st,t)=>{const d=v.dai,r=v.rong,c=Math.min(32,340/d,300/r),X=30,Y=40,P=2*(d+r);let s='';for(let i=0;i<=d;i++)s+=L(X+i*c,Y,X+i*c,Y+r*c,'#cfd8dc',1);for(let j=0;j<=r;j++)s+=L(X,Y+j*c,X+d*c,Y+j*c,'#cfd8dc',1);
  const t1=P/6,pe=Math.min(P,t*6),hang=t>t1+.3?Math.min(r,Math.floor((t-t1-.3)*2.5)):0;for(let j=0;j<hang;j++)s+=R(X,Y+j*c,d*c,c,{f:'rgba(255,213,79,.45)',m:'none',w:0});
  s+=R(X,Y,d*c,r*c,{m:'#2e7d32',w:2.6});const cat=v.cat>0&&v.cat<d?v.cat:0;if(cat)s+=L(X+cat*c,Y-6,X+cat*c,Y+r*c+6,'#c62828',2.4,'stroke-dasharray="6 4"');
  const pt=q=>{q=q%P;if(q<=d)return [X+q*c,Y];if(q<=d+r)return [X+d*c,Y+(q-d)*c];if(q<=2*d+r)return [X+(2*d+r-q)*c,Y+r*c];return [X,Y+(P-q)*c]};const a=pt(pe);s+=C(a[0],a[1],7,{f:'#6d4c41',m:'#3e2723'});
  s+=TX(X+d*c/2,Y-10,d+' cm',{c:13})+TX(X+d*c+8,Y+r*c/2+4,r+' cm',{a:'start',c:13});const xr=530;
  s+=TX(xr,90,'Kiến đã bò: '+Math.floor(pe)+' cm',{c:14,m:'#6d4c41'});if(pe>=P)s+=TX(xr,116,'Chu vi = ('+d+' + '+r+') × 2 = '+P+' cm',{c:14,b:1,m:'#1565c0'});
  s+=TX(xr,160,'Đã tô: '+hang*d+' ô vuông',{c:14,m:'#f57f17'});if(hang>=r)s+=TX(xr,186,'Diện tích = '+d+' × '+r+' = '+d*r+' cm²',{c:14,b:1,m:'#2e7d32'});
  if(cat)s+=TX(xr,230,'Hai hình: '+cat*r+' cm² và '+(d-cat)*r+' cm²',{c:13,m:'#c62828'});return s},
 so:v=>[['Chu vi',2*(v.dai+v.rong)+' cm'],['Diện tích',v.dai*v.rong+' cm²']]});

/* ===== 18) Tìm thành phần phép cộng, phép trừ – sơ đồ tách gộp ===== */
S.them({id:'th3_tachgop',mon:'Toán',lop:[3],bai:'Bài 3',ten:'Tìm số hạng, số bị trừ, số trừ – thanh tổng và hai phần',
 mota:'Thanh dài là TỔNG (số bị trừ), hai thanh ngắn là hai phần. Ẩn một phần bằng ô "?": muốn tìm một phần, lấy tổng trừ phần kia; muốn tìm tổng (số bị trừ), lấy hai phần cộng lại.',
 kt:[640,300],tham:{tong:{min:2,max:1000,buoc:1,mac:14,ten:'Tổng'},a:{min:1,max:999,buoc:1,mac:10,ten:'Phần thứ nhất'},an:{min:0,max:3,buoc:1,mac:2,ten:'Ẩn: 0 không 1 phần 1 2 phần 2 3 tổng'}},
 ve:v=>{const T=v.tong,a=Math.min(v.a,T-1),b=T-a,X=60,W=520,wa=W*a/T;let s=R(X,50,W,44,{f:'#e1bee7',m:'#6a1b9a',r:6})+R(X,130,wa,44,{f:'#bbdefb',m:'#1565c0',r:6})+R(X+wa,130,W-wa,44,{f:'#c8e6c9',m:'#2e7d32',r:6});
  const lb=(x,y,val,an)=>an?HOI(x,y):TX(x,y+7,so(val),{c:18,b:1});s+=lb(X+W/2,72,T,v.an===3)+lb(X+wa/2,152,a,v.an===1)+lb(X+wa+(W-wa)/2,152,b,v.an===2);
  const ct=v.an===1?'? = '+so(T)+' − '+so(b)+' = '+so(a):v.an===2?'? = '+so(T)+' − '+so(a)+' = '+so(b):v.an===3?'? = '+so(a)+' + '+so(b)+' = '+so(T):so(a)+' + '+so(b)+' = '+so(T);
  s+=TX(320,226,v.an===3?'Tìm tổng: cộng hai phần':v.an?'Tìm một phần: lấy tổng trừ phần kia':'Gộp hai phần được tổng',{c:14,m:'#455a64'})+KQ(320,270,320,ct);return s},
 so:v=>{const a=Math.min(v.a,v.tong-1);return [['Tổng',so(v.tong)],['Phần 1',so(a)],['Phần 2',so(v.tong-a)]]}});

/* ===== 19) Khả năng xảy ra – lấy bóng trong hộp ===== */
S.them({id:'th3_bocbi',mon:'Toán',lop:[3],bai:'Bài 74',ten:'Khả năng xảy ra – lấy một quả bóng trong hộp',
 mota:'Chọn số bóng đỏ, xanh, vàng trong hộp rồi bấm lấy bóng (lấy xong bỏ lại vào hộp). Màu không có trong hộp: KHÔNG THỂ lấy được; hộp chỉ có một màu: CHẮC CHẮN lấy được màu đó; có nhiều màu: màu nào cũng CÓ THỂ.',
 kt:[640,320],tham:{do:{min:0,max:10,buoc:1,mac:3,ten:'Bóng đỏ'},xanh:{min:0,max:10,buoc:1,mac:5,ten:'Bóng xanh'},vang:{min:0,max:10,buoc:1,mac:0,ten:'Bóng vàng'}},
 trangthai:()=>({dem:[0,0,0],cuoi:-1}),khiDoi:(v,st)=>{st.dem=[0,0,0];st.cuoi=-1},
 nut:[{ten:'Lấy 1 quả',lam:(v,st)=>{const n=v.do+v.xanh+v.vang;if(!n)return;const r=Math.random()*n,k=r<v.do?0:r<v.do+v.xanh?1:2;st.dem[k]++;st.cuoi=k}},{ten:'Lấy 20 lần',lam:(v,st)=>{const n=v.do+v.xanh+v.vang;if(!n)return;for(let i=0;i<20;i++){const r=Math.random()*n,k=r<v.do?0:r<v.do+v.xanh?1:2;st.dem[k]++;st.cuoi=k}}},{ten:'Xoá kết quả',lam:(v,st)=>{st.dem=[0,0,0];st.cuoi=-1}}],
 ve:(v,st)=>{const M=[['#e53935','đỏ',v.do],['#1e88e5','xanh',v.xanh],['#fdd835','vàng',v.vang]],n=v.do+v.xanh+v.vang;let s=`<path d="M40 70 L40 250 L300 250 L300 70" fill="#fff8e1" stroke="#8d6e63" stroke-width="3"/>`;let i=0;
  M.forEach(([c,,k])=>{for(let j=0;j<k;j++){s+=C(62+(i%10)*24,236-Math.floor(i/10)*24,10,{f:c,m:'#37474f',w:1});i++}});if(!n)s+=TX(170,160,'Hộp rỗng',{c:16,m:'#9e9e9e'});
  if(st.cuoi>=0)s+=TX(170,40,'Vừa lấy được:',{c:14})+C(250,35,12,{f:M[st.cuoi][0],m:'#37474f'});
  M.forEach(([c,t,k],j)=>{const kn=!k?'không thể':k===n?'chắc chắn':'có thể';s+=C(350,90+j*60,11,{f:c,m:'#37474f'})+TX(370,95+j*60,'Lấy được bóng '+t+': '+kn,{a:'start',c:15,b:1,m:!k?'#c62828':k===n?'#2e7d32':'#1565c0'})+TX(370,115+j*60,'đã lấy '+st.dem[j]+' lần',{a:'start',c:12,m:'#78909c'})});return s},
 so:(v,st)=>[['Số lần lấy',String(st.dem[0]+st.dem[1]+st.dem[2])],['Đỏ – xanh – vàng',st.dem.join(' – ')]]});

/* ===== 20) Thẻ số – các số có bốn, năm chữ số ===== */
const GTS=[[10000,'Chục nghìn','#ce93d8'],[1000,'Nghìn','#ffcc80'],[100,'Trăm','#c8e6c9'],[10,'Chục','#bbdefb'],[1,'Đơn vị','#f8bbd0']];
S.them({id:'th3_khoiso',mon:'Toán',lop:[3],bai:'Bài 45',ten:'Các số có bốn, năm chữ số – thẻ số theo hàng',
 mota:'Mỗi thẻ ghi giá trị 10 000, 1 000, 100, 10 hoặc 1. Đếm số thẻ ở mỗi hàng để biết chữ số của hàng đó. Bấm +1, +10… để thêm thẻ: đủ 10 thẻ một hàng thì đổi thành 1 thẻ của hàng liền trên.',
 kt:[640,320],tham:{so:{min:0,max:99999,buoc:1,mac:5587,ten:'Số'}},
 nut:[1,10,100,1000,10000].map(g=>({ten:'+ '+so(g),lam:v=>{v.so=Math.min(99999,v.so+g)}})).concat([1,10,100,1000].map(g=>({ten:'− '+so(g),lam:v=>{v.so=Math.max(0,v.so-g)}}))),
 ve:v=>{const ds=String(v.so).padStart(5,'0').split('').map(Number);let s='';GTS.forEach(([g,t,c],i)=>{const x=10+i*126;s+=R(x,10,120,30,{f:'#eceff1',m:'#90a4ae'})+TX(x+60,31,t,{c:14,b:1})+R(x,40,120,196,{f:'#fff',m:'#90a4ae'});
   for(let k=0;k<ds[i];k++){const xx=x+6+(k%2)*56,yy=46+Math.floor(k/2)*37;s+=R(xx,yy,52,32,{f:c,m:'#546e7a',r:4})+TX(xx+26,yy+21,so(g),{c:g>=10000?11:13,b:1})}s+=TX(x+60,262,String(ds[i]),{c:24,b:1,m:'#1565c0'})});
  s+=TX(320,300,'Số: '+so(v.so)+' = '+GTS.map(([g],i)=>ds[i]?so(ds[i]*g):'').filter(Boolean).join(' + '),{c:16,b:1,m:'#2e7d32'});return s},
 so:v=>[['Số',so(v.so)],['Số liền trước',v.so>0?so(v.so-1):'—'],['Số liền sau',so(v.so+1)]]});
})();
;
/* sim_th4.js — MÔ PHỎNG TƯƠNG TÁC TOÁN LỚP 4 (KNTT) – tự biên soạn. Mở bằng TLGV_SIM.mo('<id>', {<tham>:<giá trị>}).
   th4_goc · th4_dongho · th4_bantinh · th4_lamtron · th4_tonghieu · th4_tbc · th4_rutve · th4_dientich · th4_hinhghep · th4_ps · th4_psbang
   th4_sosanhps · th4_congps · th4_psso · th4_nhanps · th4_theki · th4_hopbong · th4_bangdv · th4_bdcot */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM;
const so=x=>{if(!isFinite(x))return '?';const neg=x<0;const s=String(Math.round(Math.abs(x)));return (neg?'−':'')+(s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s)};
const gcd=(a,b)=>{a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b){[a,b]=[b,a%b]}return a||1};
const lcm=(a,b)=>a/gcd(a,b)*b;
const psr=(t,m)=>{if(!m)return '?';const g=gcd(t,m);return g>1&&t?t+'/'+m+' = '+(t/g)+'/'+(m/g):t+'/'+m};
const LM=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];
const MAU=['#ffcdd2','#c8e6c9','#bbdefb','#fff9c4','#e1bee7','#ffe0b2'],VIEN=['#e57373','#66bb6a','#42a5f5','#fbc02d','#ab47bc','#fb8c00'];
const NGN=(x1,x2,y,len,m)=>{const d=len?-1:1,h=7,xm=(x1+x2)/2,F=v=>v.toFixed(1);return `<path d="M${F(x1)} ${F(y-d*h)} Q${F(x1)} ${F(y)} ${F(x1+h)} ${F(y)} L${F(xm-h)} ${F(y)} Q${F(xm)} ${F(y)} ${F(xm)} ${F(y+d*h)} Q${F(xm)} ${F(y)} ${F(xm+h)} ${F(y)} L${F(x2-h)} ${F(y)} Q${F(x2)} ${F(y)} ${F(x2)} ${F(y-d*h)}" fill="none" stroke="${m||'#5c6bc0'}" stroke-width="1.6"/>`};
const TOPC=vals=>{const m=Math.max(10,...vals);for(const t of [10,20,50,100,200,500,1000])if(m<=t)return t;return 1000};
const loaiGoc=g=>g===0?'góc bằng 0°':g<90?'góc nhọn':g===90?'góc vuông':g<180?'góc tù':'góc bẹt';
/* băng phân số: x,y,w,h, tử t, mẫu m, màu */
const bang=(K,x,y,w,h,t,m,fc)=>{let s='';m=Math.max(1,m);const u=w/m;for(let i=0;i<m;i++)s+=K.hcn(x+i*u,y,u,h,{f:i<t?fc:'#fff',m:'#6d4c41',w:1.2});return s};

/* 1) Thước đo góc – góc nhọn, vuông, tù, bẹt */
S.them({id:'th4_goc',mon:'Toán',lop:[4],bai:'Bài 7',ten:'Đo góc bằng thước đo góc',mota:'Kéo đầu tia OA (hoặc thanh trượt) để thay đổi góc. Đặt tâm thước trùng đỉnh O, cạnh OB qua vạch 0; cạnh OA chỉ vào vạch nào thì đó là số đo góc. Góc nhọn bé hơn góc vuông (90°), góc tù lớn hơn góc vuông và bé hơn góc bẹt (180°).',kt:[560,330],
 tham:{g:{min:0,max:180,buoc:1,mac:60,ten:'Số đo góc AOB',dv:'°'}},
 ve:(v,st,t,K)=>{const cx=280,cy=250,R1=170,P=(r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)];
  let s=`<path d="M${cx-R1} ${cy} A${R1} ${R1} 0 0 1 ${cx+R1} ${cy} Z" fill="#fff8e1" stroke="#f9a825" stroke-width="2"/>`;
  for(let a=0;a<=180;a++){const l=a%10===0?14:a%5===0?9:5,[x1,y1]=P(R1,a),[x2,y2]=P(R1-l,a);s+=K.duong(x1,y1,x2,y2,{m:'#8d6e63',w:a%10?0.7:1.3})}
  for(let a=0;a<=180;a+=10){const [x,y]=P(R1-28,a);s+=K.chu(x,y+4,String(a),{c:11,m:'#5d4037'})}
  const g=v.g,[bx,by]=P(R1+40,0),[ax,ay]=P(R1+40,g);s+=K.duong(cx,cy,bx,by,{m:'#1565c0',w:3})+K.duong(cx,cy,ax,ay,{m:'#c62828',w:3});
  if(g>0){const r=40,[x0,y0]=P(r,0),[x1,y1]=P(r,g);s+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="#2e7d32" stroke-width="2.4"/>`}
  if(g===90){s+=K.da([[cx+16,cy],[cx+16,cy-16],[cx,cy-16]].map(p=>p),{m:'#2e7d32',w:1.6})}
  const [lx,ly]=P(R1+56,g);s+=K.chu(lx,ly+5,'A',{c:17,dam:1,m:'#c62828'})+K.chu(bx+14,by+6,'B',{c:17,dam:1,m:'#1565c0'})+K.chu(cx,cy+24,'O',{c:17,dam:1})+K.tron(cx,cy,4,{f:'#5d4037',m:'#5d4037'});
  s+=K.chu(280,24,'Góc AOB = '+g+'° → '+loaiGoc(g),{c:18,dam:1,m:'#2e7d32'});return s},
 diem:[{id:'A',vitri:v=>[280+210*Math.cos(v.g*Math.PI/180),250-210*Math.sin(v.g*Math.PI/180)],keo:(v,st,x,y)=>{let a=Math.atan2(250-y,x-280)*180/Math.PI;if(a<-90)a=180;if(a<0)a=0;v.g=Math.round(a)}}],
 so:v=>[['Số đo',v.g+'°'],['Loại góc',loaiGoc(v.g)],['So với góc vuông',v.g<90?'bé hơn':v.g===90?'bằng':'lớn hơn']]});

/* 2) Đồng hồ – góc tạo bởi hai kim */
S.them({id:'th4_dongho',mon:'Toán',lop:[4],bai:'Bài 8',ten:'Góc tạo bởi kim giờ và kim phút',mota:'Đổi giờ, phút (hoặc kéo đầu kim phút). Quan sát góc nhỏ tạo bởi hai kim: lúc 3 giờ, 9 giờ là góc vuông; 6 giờ là góc bẹt; 1, 2, 10, 11 giờ là góc nhọn; 4, 5, 7, 8 giờ là góc tù.',kt:[520,360],
 tham:{gio:{min:1,max:12,buoc:1,mac:3,ten:'Giờ'},phut:{min:0,max:55,buoc:5,mac:0,ten:'Phút'}},
 ve:(v,st,t,K)=>{const cx=190,cy=180,r=150;let s=K.tron(cx,cy,r,{f:'#fffde7',m:'#5d4037',w:4});
  for(let i=0;i<60;i++){const a=i*6*Math.PI/180,l=i%5?6:13;s+=K.duong(cx+(r-4)*Math.sin(a),cy-(r-4)*Math.cos(a),cx+(r-4-l)*Math.sin(a),cy-(r-4-l)*Math.cos(a),{w:i%5?1:2.2})}
  for(let h=1;h<=12;h++){const a=h*30*Math.PI/180;s+=K.chu(cx+(r-34)*Math.sin(a),cy-(r-34)*Math.cos(a)+7,String(h),{c:20,dam:1})}
  const am=v.phut*6,ah=(v.gio%12)*30+v.phut*0.5;let d=Math.abs(am-ah)%360;if(d>180)d=360-d;
  const P=(L,a)=>[cx+L*Math.sin(a*Math.PI/180),cy-L*Math.cos(a*Math.PI/180)];
  /* cung góc nhỏ giữa hai kim */
  if(d>0.01){let a0=ah,a1=am;let dd=((a1-a0)%360+360)%360;if(dd>180){[a0,a1]=[a1,a0];dd=360-dd}const rr=44,[x0,y0]=P(rr,a0),[x1,y1]=P(rr,a0+dd);s+=`<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${rr} ${rr} 0 ${dd>180?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="#c8e6c9" stroke="#2e7d32" stroke-width="1.6"/>`}
  const [hx,hy]=P(78,ah),[mx,my]=P(112,am);s+=K.duong(cx,cy,hx,hy,{m:'#c62828',w:7})+K.duong(cx,cy,mx,my,{m:'#1565c0',w:4})+K.tron(cx,cy,6,{f:'#333',m:'#333'});
  const kq=Math.abs(d-Math.round(d))<1e-9?String(Math.round(d)):String(d).replace('.',',');
  s+=K.chu(440,120,v.gio+' giờ'+(v.phut?' '+v.phut+' phút':''),{c:20,dam:1})+K.chu(440,160,'Góc giữa hai kim:',{c:14})+K.chu(440,186,kq+'°',{c:22,dam:1,m:'#2e7d32'})+K.chu(440,222,loaiGoc(d===0?0:d),{c:18,dam:1,m:'#2e7d32'});
  s+=K.chu(440,270,'Kim giờ: đỏ',{c:13,m:'#c62828'})+K.chu(440,292,'Kim phút: xanh',{c:13,m:'#1565c0'});return s},
 diem:[{id:'p',vitri:v=>[190+112*Math.sin(v.phut*6*Math.PI/180),180-112*Math.cos(v.phut*6*Math.PI/180)],keo:(v,st,x,y)=>{let a=Math.atan2(x-190,180-y)*180/Math.PI;if(a<0)a+=360;v.phut=(Math.round(a/30)*5)%60}}],
 so:v=>{const am=v.phut*6,ah=(v.gio%12)*30+v.phut*0.5;let d=Math.abs(am-ah)%360;if(d>180)d=360-d;return [['Thời điểm',v.gio+' giờ '+v.phut+' phút'],['Góc nhỏ giữa hai kim',String(d).replace('.',',')+'°'],['Loại góc',loaiGoc(d)]]}});

/* 3) Bàn tính hàng – lớp */
const DS9=n=>String(Math.max(0,Math.min(999999999,Math.round(n)))).padStart(9,'0').split('').map(Number);
S.them({id:'th4_bantinh',mon:'Toán',lop:[4],bai:'Bài 11',ten:'Bàn tính: hàng và lớp',mota:'Kéo hạt trên cùng của mỗi cọc lên/xuống (hoặc dùng thanh trượt) để lập số. Mỗi cọc là một hàng; ba hàng hợp thành một lớp: lớp đơn vị, lớp nghìn, lớp triệu. Giá trị của chữ số phụ thuộc vào hàng của nó.',kt:[620,400],
 tham:{so:{min:0,max:999999999,buoc:1,mac:5214293,ten:'Số'}},
 ve:(v,st,t,K)=>{const d=DS9(v.so),cw=58,x0=50,bot=270,MC=['#ef9a9a','#a5d6a7','#90caf9'],MV=['#c62828','#2e7d32','#1565c0'];let s='';
  const H=['trăm','chục','đơn vị'];const L=['Lớp triệu','Lớp nghìn','Lớp đơn vị'];
  for(let i=0;i<9;i++){const x=x0+i*cw+cw/2,g=Math.floor(i/3);s+=K.duong(x,60,x,bot,{m:'#8d6e63',w:3});for(let j=0;j<d[i];j++)s+=`<ellipse cx="${x}" cy="${bot-10-j*20}" rx="20" ry="9" fill="${MC[g]}" stroke="${MV[g]}" stroke-width="1.3"/>`;if(v.so>=Math.pow(10,8-i)||i===8)s+=K.chu(x,52,String(d[i]),{c:16,dam:1,m:MV[g]})}
  s+=K.hcn(x0-8,bot,9*cw+16,56,{f:'#efebe9',m:'#8d6e63',r:6});for(let g=0;g<3;g++){const xa=x0+g*3*cw;if(g)s+=K.duong(xa,bot,xa,bot+56,{m:'#8d6e63'});s+=K.chu(xa+1.5*cw,bot+20,L[g],{c:14,dam:1,m:MV[g]});for(let j=0;j<3;j++)s+=K.chu(xa+j*cw+cw/2,bot+42,H[j],{c:11,m:'#5d4037'})}
  s+=K.chu(310,30,'Số: '+so(v.so),{c:20,dam:1});
  const pt=[];d.forEach((c,i)=>{if(c)pt.push(so(c*Math.pow(10,8-i)))});s+=K.chu(310,bot+82,so(v.so)+' = '+(pt.length?pt.join(' + '):'0'),{c:13});return s},
 diem:Array.from({length:9},(_,i)=>({id:'c'+i,vitri:v=>{const d=DS9(v.so);return [50+i*58+29,270-10-Math.max(0,d[i]-1)*20-(d[i]?0:0)]},keo:(v,st,x,y)=>{const d=DS9(v.so);let k=Math.round((270-10-y)/20)+1;if(y>262)k=0;k=Math.max(0,Math.min(9,k));d[i]=k;v.so=+d.join('')}})),
 so:v=>{const n=Math.round(v.so);return [['Lớp triệu',String(Math.floor(n/1e6))],['Lớp nghìn',String(Math.floor(n/1e3)%1000).padStart(n>=1e3?3:1,'0')],['Lớp đơn vị',String(n%1000).padStart(n>=1e3?3:1,'0')],['Số chữ số',String(String(n).length)]]}});

/* 4) Làm tròn đến hàng trăm nghìn */
S.them({id:'th4_lamtron',mon:'Toán',lop:[4],bai:'Bài 13',ten:'Làm tròn số đến hàng trăm nghìn trên tia số',mota:'Kéo điểm (hoặc thanh trượt) để chọn số. Số nằm gần mốc trăm nghìn nào hơn thì làm tròn về mốc đó: xét chữ số hàng chục nghìn – bé hơn 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên.',kt:[620,260],
 tham:{so:{min:0,max:9999999,buoc:1,mac:2712615,ten:'Số'}},
 ve:(v,st,t,K)=>{const n=Math.round(v.so),lo=Math.floor(n/1e5)*1e5,hi=lo+1e5,x0=50,W=520,px=x=>x0+(x-lo)/1e5*W;const r=Math.round(n/1e5)*1e5;let s=K.mui(x0-20,140,x0+W+30,140,'#455a64',2);
  for(let k=0;k<=10;k++){const X=x0+k*W/10;s+=K.duong(X,k%5?132:126,X,k%5?148:154,{w:k%5?1.2:2})}
  s+=K.chu(x0,180,so(lo),{c:14,dam:1})+K.chu(x0+W,180,so(hi),{c:14,dam:1})+K.chu(x0+W/2,180,so(lo+5e4),{c:12,m:'#78909c'});
  s+=K.duong(x0+W/2,100,x0+W/2,160,{m:'#90a4ae',d:1});const X=px(n);s+=K.tron(X,140,8,{f:'#e53935',m:'#b71c1c'})+K.chu(X,112,so(n),{c:15,dam:1,m:'#b71c1c'});
  s+=K.mui(X,154,px(r)+(r>n?-4:4),200,'#2e7d32',2)+K.chu(310,236,'Làm tròn đến hàng trăm nghìn: '+so(n)+' ≈ '+so(r),{c:17,dam:1,m:'#2e7d32'});
  s+=K.chu(310,40,'Chữ số hàng chục nghìn là '+(Math.floor(n/1e4)%10)+(Math.floor(n/1e4)%10<5?' (bé hơn 5) → làm tròn xuống':' (từ 5 trở lên) → làm tròn lên'),{c:15});return s},
 diem:[{id:'n',vitri:v=>{const lo=Math.floor(v.so/1e5)*1e5;return [50+(v.so-lo)/1e5*520,140]},keo:(v,st,x)=>{const lo=Math.floor(v.so/1e5)*1e5;v.so=Math.max(0,Math.min(9999999,lo+Math.round(Math.max(0,Math.min(99999,(x-50)/520*1e5))/1000)*1000))}}],
 so:v=>[['Số',so(v.so)],['Làm tròn',so(Math.round(v.so/1e5)*1e5)]]});

/* 5) Tìm hai số khi biết tổng và hiệu */
S.them({id:'th4_tonghieu',mon:'Toán',lop:[4],bai:'Bài 25',ten:'Tìm hai số biết tổng và hiệu',mota:'Nhập tổng và hiệu, bấm từng bước. Bớt phần hơn ở số lớn thì còn hai phần bằng nhau: Số bé = (Tổng − Hiệu) : 2. Hoặc thêm phần thiếu vào số bé: Số lớn = (Tổng + Hiệu) : 2.',kt:[620,330],
 tham:{tong:{min:2,max:2000,buoc:1,mac:25,ten:'Tổng'},hieu:{min:0,max:1000,buoc:1,mac:5,ten:'Hiệu'}},
 trangthai:()=>({b:0}),khiDoi:(v,st)=>{st.b=0},
 nut:[{ten:'Bước tiếp ▶',lam:(v,st)=>{st.b=Math.min(3,st.b+1)}},{ten:'Cách 2: thêm phần thiếu',lam:(v,st)=>{st.b=st.b>=10?0:10}}],
 ve:(v,st,t,K)=>{const T=v.tong,H=v.hieu;let s='';if(H>=T||(T-H)%2){s+=K.chu(310,160,H>=T?'Hiệu phải bé hơn tổng.':'Tổng − Hiệu = '+so(T-H)+' là số lẻ: không chia đôi được thành số tự nhiên.',{c:16,m:'#c62828',dam:1});return s}
  const b=(T-H)/2,a=b+H,x0=120,Lm=330,ua=Lm,ub=Lm*b/a,y1=70,y2=140;
  s+=K.chu(x0-12,y1+5,'Số lớn:',{a:'end',dam:1})+K.chu(x0-12,y2+5,'Số bé:',{a:'end',dam:1});
  s+=K.duong(x0,y1,x0+ub,y1,{m:'#1565c0',w:4})+K.duong(x0+ub,y1,x0+ua,y1,{m:st.b>=1&&st.b<10?'#cfd8dc':'#ef6c00',w:4})+K.duong(x0,y2,x0+ub,y2,{m:'#1565c0',w:4});
  if(st.b>=10)s+=K.duong(x0+ub,y2,x0+ua,y2,{m:'#43a047',w:4,d:1})+K.chu(x0+(ub+ua)/2,y2+22,'thêm '+so(H),{c:13,m:'#43a047',dam:1});
  [x0,x0+ub,x0+ua].forEach(X=>{s+=K.duong(X,y1-8,X,y1+8,{m:'#1565c0',w:2})});[x0,x0+ub].forEach(X=>{s+=K.duong(X,y2-8,X,y2+8,{m:'#1565c0',w:2})});
  s+=NGN(x0+ub,x0+ua,y1-14,true,'#ef6c00')+K.chu(x0+(ub+ua)/2,y1-26,'Hiệu: '+so(H),{c:13,m:'#ef6c00',dam:1});
  s+=`<path d="M${x0+ua+10} ${y1-6} Q${x0+ua+18} ${y1-6} ${x0+ua+18} ${y1+4} L${x0+ua+18} ${(y1+y2)/2-6} Q${x0+ua+18} ${(y1+y2)/2} ${x0+ua+26} ${(y1+y2)/2} Q${x0+ua+18} ${(y1+y2)/2} ${x0+ua+18} ${(y1+y2)/2+6} L${x0+ua+18} ${y2-4} Q${x0+ua+18} ${y2+6} ${x0+ua+10} ${y2+6}" fill="none" stroke="#5c6bc0" stroke-width="1.6"/>`+K.chu(x0+ua+32,(y1+y2)/2+5,'Tổng: '+so(T),{a:'start',c:14,dam:1,m:'#3949ab'});
  const L=[];if(st.b>=10){L.push('Thêm '+so(H)+' vào số bé thì được hai lần số lớn: '+so(T)+' + '+so(H)+' = '+so(T+H));L.push('Số lớn: '+so(T+H)+' : 2 = '+so(a));L.push('Số bé: '+so(a)+' − '+so(H)+' = '+so(b))}
  else{if(st.b>=1)L.push('Bớt phần hơn: hai lần số bé là '+so(T)+' − '+so(H)+' = '+so(T-H));if(st.b>=2)L.push('Số bé: '+so(T-H)+' : 2 = '+so(b));if(st.b>=3)L.push('Số lớn: '+so(b)+' + '+so(H)+' = '+so(a))}
  L.forEach((x,i)=>{s+=K.chu(40,200+i*30,x,{a:'start',c:16,dam:i===L.length-1?1:0})});if(!L.length)s+=K.chu(40,200,'Bấm «Bước tiếp» để giải.',{a:'start',c:15,m:'#78909c'});return s},
 so:(v,st)=>{const T=v.tong,H=v.hieu,b=st&&st.b||0;if(H>=T||(T-H)%2)return [['Kết quả','không hợp lệ']];return [['Số bé',(b>=2&&b<10)||b>=10?so((T-H)/2):'? (bấm Bước tiếp)'],['Số lớn',b>=3?so((T+H)/2):'?']]}});

/* 6) Trung bình cộng – san bằng */
S.them({id:'th4_tbc',mon:'Toán',lop:[4],bai:'Bài 46',ten:'Trung bình cộng: san bằng các cột',mota:'Đặt số cột và giá trị mỗi cột, bấm Chạy để san bằng (chuyển phần cao sang phần thấp). Mức nước sau khi san bằng chính là số trung bình cộng = Tổng các số : số các số hạng.',kt:[600,360],hoatHinh:true,
 tham:{n:{min:2,max:5,buoc:1,mac:3,ten:'Số cột'},a:{min:0,max:200,buoc:1,mac:15,ten:'Cột 1'},b:{min:0,max:200,buoc:1,mac:20,ten:'Cột 2'},c:{min:0,max:200,buoc:1,mac:22,ten:'Cột 3'},d:{min:0,max:200,buoc:1,mac:30,ten:'Cột 4'},e:{min:0,max:200,buoc:1,mac:18,ten:'Cột 5'}},
 trangthai:()=>({p:0}),khiDoi:(v,st)=>{st.p=0},buoc:(v,st,dt)=>{st.p=Math.min(1,(st.p||0)+dt/2.5)},
 nut:[{ten:'San bằng ngay',lam:(v,st)=>{st.p=1}},{ten:'Trở lại',lam:(v,st)=>{st.p=0}}],
 ve:(v,st,t,K)=>{const vals=[v.a,v.b,v.c,v.d,v.e].slice(0,v.n),S_=vals.reduce((x,y)=>x+y,0),m=S_/v.n,M=Math.max(1,...vals),base=300,Hh=240,cw=70,gap=30,x0=(600-v.n*cw-(v.n-1)*gap)/2;let s=K.duong(30,base,570,base,{w:2});const p=st.p||0;
  vals.forEach((x,i)=>{const h=Hh*(x+(m-x)*p)/M,X=x0+i*(cw+gap);s+=K.hcn(X,base-Hh*x/M,cw,Hh*x/M,{f:'none',m:'#b0bec5',w:1});s+=K.hcn(X,base-h,cw,h,{f:MAU[i%6],m:VIEN[i%6],w:1.6});s+=K.chu(X+cw/2,base+20,'Cột '+(i+1)+': '+so(x),{c:13})});
  const ym=base-Hh*m/M;s+=K.duong(25,ym,575,ym,{m:'#c62828',d:1})+K.chu(575,ym-6,'TB = '+String(Math.round(m*100)/100).replace('.',','),{a:'end',c:14,dam:1,m:'#c62828'});
  s+=K.chu(300,26,'('+vals.map(so).join(' + ')+') : '+v.n+' = '+so(S_)+' : '+v.n+' = '+String(Math.round(m*100)/100).replace('.',','),{c:16,dam:1});return s},
 so:v=>{const vals=[v.a,v.b,v.c,v.d,v.e].slice(0,v.n),S_=vals.reduce((x,y)=>x+y,0);return [['Tổng',so(S_)],['Số các số hạng',String(v.n)],['Trung bình cộng',String(Math.round(S_/v.n*100)/100).replace('.',',')]]}});

/* 7) Rút về đơn vị */
S.them({id:'th4_rutve',mon:'Toán',lop:[4],bai:'Bài 47',ten:'Bài toán rút về đơn vị',mota:'Bước 1: tìm giá trị của MỘT phần (phép chia). Bước 2: tìm giá trị của nhiều phần (phép nhân). Thay đổi số hộp và tổng để thử.',kt:[620,330],
 tham:{n1:{min:1,max:12,buoc:1,mac:6,ten:'Số hộp đã biết'},tong:{min:1,max:9999,buoc:1,mac:36,ten:'Tổng của các hộp đó'},n2:{min:1,max:12,buoc:1,mac:4,ten:'Số hộp cần tìm'}},
 trangthai:()=>({b:0}),khiDoi:(v,st)=>{st.b=0},nut:[{ten:'Bước tiếp ▶',lam:(v,st)=>{st.b=Math.min(2,st.b+1)}}],
 ve:(v,st,t,K)=>{let s='';const u=v.tong/v.n1,ok=Number.isInteger(u);const hop=(x,y,on,lab)=>K.hcn(x-18,y-16,36,32,{f:on?'#ffe082':'#ffccbc',m:'#e64a19',r:4})+(lab?K.chu(x,y+5,lab,{c:11,dam:1}):'');
  for(let i=0;i<v.n1;i++)s+=hop(40+i*46,60,st.b>=1&&i===0,st.b>=1&&ok?so(u):'');s+=NGN(22,40+(v.n1-1)*46+18,86,false)+K.chu(40+(v.n1-1)*23,108,v.n1+' hộp: '+so(v.tong),{c:15,dam:1});
  for(let i=0;i<v.n2;i++)s+=hop(40+i*46,170,false,st.b>=2&&ok?so(u):'');s+=NGN(22,40+(v.n2-1)*46+18,196,false)+K.chu(40+(v.n2-1)*23,218,v.n2+' hộp: '+(st.b>=2&&ok?so(u*v.n2):'?'),{c:15,dam:1,m:'#e65100'});
  if(!ok){s+=K.chu(310,270,so(v.tong)+' không chia hết cho '+v.n1+' – hãy chọn tổng chia hết cho số hộp.',{c:15,m:'#c62828'});return s}
  if(st.b>=1)s+=K.chu(30,262,'Bước 1 – một hộp: '+so(v.tong)+' : '+v.n1+' = '+so(u),{a:'start',c:16});if(st.b>=2)s+=K.chu(30,294,'Bước 2 – '+v.n2+' hộp: '+so(u)+' × '+v.n2+' = '+so(u*v.n2),{a:'start',c:16,dam:1});if(!st.b)s+=K.chu(30,262,'Bấm «Bước tiếp».',{a:'start',c:15,m:'#78909c'});return s},
 so:(v,st)=>{const u=v.tong/v.n1,b=st&&st.b||0;return Number.isInteger(u)?[['Một hộp',b>=1?so(u):'? (bấm Bước tiếp)'],[v.n2+' hộp',b>=2?so(u*v.n2):'?']]:[['Một hộp','không chia hết']]}});

/* 8) Diện tích – đếm ô vuông đơn vị */
const DVDT=['cm²','dm²','m²','mm²'];
S.them({id:'th4_dientich',mon:'Toán',lop:[4],bai:'Bài 18',ten:'Diện tích hình chữ nhật – đếm ô vuông đơn vị',mota:'Mỗi ô vuông có cạnh 1 đơn vị, diện tích 1 đơn vị vuông. Đếm theo hàng: số ô một hàng × số hàng = chiều dài × chiều rộng. Bấm Chạy để đếm từng ô.',kt:[620,380],hoatHinh:true,
 tham:{dai:{min:1,max:15,buoc:1,mac:6,ten:'Chiều dài'},rong:{min:1,max:10,buoc:1,mac:4,ten:'Chiều rộng'},dv:{min:0,max:3,buoc:1,mac:0,ten:'Đơn vị (0 cm, 1 dm, 2 m, 3 mm)'}},
 trangthai:()=>({k:0}),khiDoi:(v,st)=>{st.k=0},buoc:(v,st,dt)=>{st.k=Math.min(v.dai*v.rong,(st.k||0)+dt*6)},
 nut:[{ten:'Hiện hết',lam:(v,st)=>{st.k=v.dai*v.rong}}],
 ve:(v,st,t,K)=>{const u=Math.min(36,520/v.dai,260/v.rong),x0=(620-u*v.dai)/2,y0=40;let s='';const k=Math.floor(st.k||0),d=['cm','dm','m','mm'][v.dv];
  for(let j=0;j<v.rong;j++)for(let i=0;i<v.dai;i++){const id=j*v.dai+i;s+=K.hcn(x0+i*u,y0+j*u,u,u,{f:id<k?MAU[j%6]:'#fff',m:'#90a4ae',w:1});if(id<k&&u>=24)s+=K.chu(x0+i*u+u/2,y0+j*u+u/2+4,String(id+1),{c:10})}
  s+=K.hcn(x0,y0,u*v.dai,u*v.rong,{m:'#1565c0',w:2.4})+K.chu(x0+u*v.dai/2,y0-10,v.dai+' '+d,{c:15,dam:1})+K.chu(x0-8,y0+u*v.rong/2+5,v.rong+' '+d,{a:'end',c:15,dam:1});
  s+=K.chu(310,y0+u*v.rong+40,'Diện tích: '+v.dai+' × '+v.rong+' = '+so(v.dai*v.rong)+' '+DVDT[v.dv],{c:18,dam:1,m:'#2e7d32'})+K.chu(310,y0+u*v.rong+66,'Đã đếm: '+k+' ô',{c:14});return s},
 so:v=>[['Số ô một hàng',String(v.dai)],['Số hàng',String(v.rong)],['Diện tích',so(v.dai*v.rong)+' '+DVDT[v.dv]]]});

/* 9) Diện tích hình ghép (chữ L) */
S.them({id:'th4_hinhghep',mon:'Toán',lop:[4],bai:'Bài 18',ten:'Diện tích hình ghép từ hai hình chữ nhật',mota:'Hình chữ L: rộng a, cao b, khuyết một góc c × d. Chọn cách: cắt dọc, cắt ngang (thành hai hình chữ nhật rồi cộng) hoặc bù thêm (lấy hình chữ nhật lớn trừ phần khuyết). Ba cách cho cùng kết quả.',kt:[620,380],
 tham:{a:{min:2,max:30,buoc:1,mac:12,ten:'a (rộng)'},b:{min:2,max:30,buoc:1,mac:9,ten:'b (cao)'},c:{min:1,max:29,buoc:1,mac:5,ten:'c (khuyết ngang)'},d:{min:1,max:29,buoc:1,mac:4,ten:'d (khuyết dọc)'},cach:{min:0,max:2,buoc:1,mac:0,ten:'Cách (0 dọc, 1 ngang, 2 bù)'}},
 ve:(v,st,t,K)=>{let s='';if(v.c>=v.a||v.d>=v.b)return K.chu(310,190,'Cần c < a và d < b.',{c:17,m:'#c62828',dam:1});
  const sc=Math.min(360/v.a,250/v.b),A=v.a*sc,B=v.b*sc,C=v.c*sc,D=v.d*sc,x0=60,y0=40;const P=[[x0,y0],[x0+A-C,y0],[x0+A-C,y0+D],[x0+A,y0+D],[x0+A,y0+B],[x0,y0+B]];
  let ct='';if(v.cach===0){s+=K.hcn(x0,y0,A-C,B,{f:'#c8e6c9',m:'none',w:0})+K.hcn(x0+A-C,y0+D,C,B-D,{f:'#bbdefb',m:'none',w:0})+K.duong(x0+A-C,y0+D,x0+A-C,y0+B,{m:'#c62828',w:2,d:1});
   ct=`(${v.a-v.c} × ${v.b}) + (${v.c} × ${v.b-v.d}) = ${so((v.a-v.c)*v.b)} + ${so(v.c*(v.b-v.d))}`}
  else if(v.cach===1){s+=K.hcn(x0,y0,A-C,D,{f:'#c8e6c9',m:'none',w:0})+K.hcn(x0,y0+D,A,B-D,{f:'#bbdefb',m:'none',w:0})+K.duong(x0,y0+D,x0+A-C,y0+D,{m:'#c62828',w:2,d:1});
   ct=`(${v.a-v.c} × ${v.d}) + (${v.a} × ${v.b-v.d}) = ${so((v.a-v.c)*v.d)} + ${so(v.a*(v.b-v.d))}`}
  else{s+=K.da(P,{f:'#c8e6c9',m:'none',w:0})+K.hcn(x0+A-C,y0,C,D,{f:'#ffcdd2',m:'#c62828',w:1.6});ct=`(${v.a} × ${v.b}) − (${v.c} × ${v.d}) = ${so(v.a*v.b)} − ${so(v.c*v.d)}`}
  s+=K.da(P,{m:'#2e7d32',w:2.6});s+=K.chu(x0+A/2,y0+B+22,v.a,{c:14,dam:1})+K.chu(x0-8,y0+B/2,v.b,{a:'end',c:14,dam:1})+K.chu(x0+A-C/2,y0+D+18,v.c,{c:13})+K.chu(x0+A-C+6,y0+D/2+5,v.d,{a:'start',c:13});
  s+=K.chu(310,y0+B+56,'S = '+ct+' = '+so(v.a*v.b-v.c*v.d),{c:16,dam:1,m:'#1b5e20'});return s},
 so:v=>v.c<v.a&&v.d<v.b?[['Diện tích',so(v.a*v.b-v.c*v.d)],['Chu vi',so(2*(v.a+v.b))]]:[['Diện tích','–']]});

/* 10) Phân số trên hình */
S.them({id:'th4_ps',mon:'Toán',lop:[4],bai:'Bài 53',ten:'Phân số – phần đã tô màu',mota:'Chia hình thành <mẫu số> phần bằng nhau, tô <tử số> phần. Mẫu số cho biết hình được chia thành mấy phần bằng nhau, tử số cho biết đã tô mấy phần. Tử số lớn hơn mẫu số thì cần nhiều hình.',kt:[620,340],
 tham:{tu:{min:0,max:36,buoc:1,mac:3,ten:'Tử số'},mau:{min:1,max:16,buoc:1,mac:5,ten:'Mẫu số'},kieu:{min:0,max:2,buoc:1,mac:0,ten:'Hình (0 tròn, 1 chữ nhật, 2 băng)'}},
 nut:[{ten:'+1 phần',lam:v=>{v.tu=Math.min(36,v.tu+1)}},{ten:'−1 phần',lam:v=>{v.tu=Math.max(0,v.tu-1)}}],
 ve:(v,st,t,K)=>{const m=v.mau,tu=Math.min(v.tu,3*m),n=Math.max(1,Math.ceil(tu/m));let s='';const to='#ffab91',vi='#d84315';
  for(let z=0;z<n;z++){const tt=Math.max(0,Math.min(m,tu-z*m));
   if(v.kieu===0){const r=70,cx=100+z*170,cy=130;if(m===1)s+=K.tron(cx,cy,r,{f:tt?to:'#fff',m:vi,w:2});else for(let i=0;i<m;i++){const a0=-Math.PI/2+i*2*Math.PI/m,a1=a0+2*Math.PI/m;s+=`<path d="M${cx} ${cy} L${(cx+r*Math.cos(a0)).toFixed(1)} ${(cy+r*Math.sin(a0)).toFixed(1)} A${r} ${r} 0 0 1 ${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)} Z" fill="${i<tt?to:'#fff'}" stroke="${vi}" stroke-width="1.6"/>`}}
   else if(v.kieu===1){let r=1,c=m;for(let q=Math.floor(Math.sqrt(m));q>=1;q--)if(m%q===0){r=q;c=m/q;break}const w=150,h=110,x=30+z*180,y=75;for(let j=0;j<r;j++)for(let i=0;i<c;i++)s+=K.hcn(x+i*w/c,y+j*h/r,w/c,h/r,{f:j*c+i<tt?to:'#fff',m:vi,w:1.4})}
   else s+=bang(K,40,50+z*60,540,40,tt,m,to)}
  s+=K.chu(310,290,'Phân số: '+v.tu+'/'+m+(v.tu>3*m?' (chỉ vẽ tối đa 3 hình)':''),{c:20,dam:1})+K.chu(310,318,'Tử số '+v.tu+': số phần đã tô · Mẫu số '+m+': số phần bằng nhau của một hình',{c:13,m:'#455a64'});return s},
 so:v=>[['Phân số',v.tu+'/'+v.mau],['So với 1',v.tu<v.mau?'bé hơn 1':v.tu===v.mau?'bằng 1':'lớn hơn 1'],['Chưa tô (một hình)',v.tu<=v.mau?(v.mau-v.tu)+'/'+v.mau:'0']]});

/* 11) Phân số bằng nhau – rút gọn, quy đồng */
S.them({id:'th4_psbang',mon:'Toán',lop:[4],bai:'Bài 55',ten:'Phân số bằng nhau (nhân, chia cả tử và mẫu)',mota:'Băng trên biểu diễn a/b. Băng dưới chia mỗi phần thành k phần nhỏ: phần tô màu không đổi nên a/b = (a × k)/(b × k). Đọc ngược lại là rút gọn phân số.',kt:[620,280],
 tham:{a:{min:0,max:12,buoc:1,mac:2,ten:'Tử a'},b:{min:1,max:12,buoc:1,mac:3,ten:'Mẫu b'},k:{min:1,max:15,buoc:1,mac:2,ten:'Nhân với k'}},
 ve:(v,st,t,K)=>{const a=Math.min(v.a,v.b),b=v.b,k=v.k;let s=bang(K,90,50,480,46,a,b,'#ffcc80')+bang(K,90,150,480,46,a*k,b*k,'#a5d6a7');for(let i=0;i<=b;i++)s+=K.duong(90+480*i/b,150,90+480*i/b,196,{m:'#4e342e',w:2.4});
  s+=K.chu(78,80,a+'/'+b,{a:'end',c:18,dam:1})+K.chu(78,180,(a*k)+'/'+(b*k),{a:'end',c:18,dam:1});
  s+=K.chu(330,240,a+'/'+b+' = ('+a+' × '+k+')/('+b+' × '+k+') = '+(a*k)+'/'+(b*k),{c:16,dam:1});if(v.a>v.b)s+=K.chu(330,266,'(Mô phỏng này dùng phân số bé hơn hoặc bằng 1: tử được lấy bằng mẫu)',{c:12,m:'#c62828'});return s},
 so:v=>{const a=Math.min(v.a,v.b);return [['Phân số',a+'/'+v.b],['Phân số bằng nó',(a*v.k)+'/'+(v.b*v.k)],['Tối giản',psr(a,v.b)]]}});

/* 12) So sánh hai phân số */
S.them({id:'th4_sosanhps',mon:'Toán',lop:[4],bai:'Bài 58',ten:'So sánh hai phân số trên băng giấy',mota:'Hai băng giấy dài bằng nhau. Băng nào tô nhiều hơn thì phân số lớn hơn. Bấm «Quy đồng» để chia hai băng thành cùng số phần (mẫu số chung) rồi so sánh tử số.',kt:[620,300],
 tham:{a:{min:0,max:12,buoc:1,mac:2,ten:'Tử a'},b:{min:1,max:12,buoc:1,mac:3,ten:'Mẫu b'},c:{min:0,max:12,buoc:1,mac:3,ten:'Tử c'},d:{min:1,max:12,buoc:1,mac:4,ten:'Mẫu d'}},
 trangthai:()=>({qd:0}),nut:[{ten:'Quy đồng',lam:(v,st)=>{st.qd=st.qd?0:1}}],
 ve:(v,st,t,K)=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),M=lcm(v.b,v.d);let s='';
  if(st.qd&&M<=48){s+=bang(K,90,50,480,46,a*M/v.b,M,'#ffcc80')+bang(K,90,140,480,46,c*M/v.d,M,'#90caf9');s+=K.chu(78,80,(a*M/v.b)+'/'+M,{a:'end',c:17,dam:1})+K.chu(78,170,(c*M/v.d)+'/'+M,{a:'end',c:17,dam:1})}
  else{s+=bang(K,90,50,480,46,a,v.b,'#ffcc80')+bang(K,90,140,480,46,c,v.d,'#90caf9');s+=K.chu(78,80,a+'/'+v.b,{a:'end',c:17,dam:1})+K.chu(78,170,c+'/'+v.d,{a:'end',c:17,dam:1})}
  const L=a*v.d,Rr=c*v.b,dau=L>Rr?'>':L<Rr?'<':'=';s+=K.duong(90+480*a/v.b,40,90+480*a/v.b,196,{m:'#e65100',d:1})+K.duong(90+480*c/v.d,40,90+480*c/v.d,196,{m:'#1565c0',d:1});
  s+=K.chu(330,240,a+'/'+v.b+'  '+dau+'  '+c+'/'+v.d,{c:24,dam:1,m:'#2e7d32'})+K.chu(330,272,'Quy đồng: '+a+'/'+v.b+' = '+L+'/'+(v.b*v.d)+' ; '+c+'/'+v.d+' = '+Rr+'/'+(v.b*v.d),{c:14});return s},
 so:v=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),L=a*v.d,Rr=c*v.b;return [['Kết quả',a+'/'+v.b+' '+(L>Rr?'>':L<Rr?'<':'=')+' '+c+'/'+v.d],['Mẫu số chung bé nhất',String(lcm(v.b,v.d))]]}});

/* 13) Cộng, trừ phân số */
S.them({id:'th4_congps',mon:'Toán',lop:[4],bai:'Bài 60',ten:'Cộng, trừ phân số trên băng giấy',mota:'Hai phân số khác mẫu: quy đồng mẫu số (chia băng thành cùng số phần) rồi cộng (trừ) tử số, giữ nguyên mẫu số chung. Cùng mẫu số: cộng (trừ) tử số, giữ nguyên mẫu số.',kt:[620,340],
 tham:{a:{min:0,max:24,buoc:1,mac:1,ten:'Tử a'},b:{min:1,max:24,buoc:1,mac:4,ten:'Mẫu b'},c:{min:0,max:24,buoc:1,mac:1,ten:'Tử c'},d:{min:1,max:24,buoc:1,mac:2,ten:'Mẫu d'},phep:{min:0,max:1,buoc:1,mac:0,ten:'Phép (0 cộng, 1 trừ)'}},
 ve:(v,st,t,K)=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),M=lcm(v.b,v.d),x=a*M/v.b,y=c*M/v.d,tru=v.phep===1;let s='';
  s+=bang(K,100,30,460,40,a,v.b,'#ffcc80')+K.chu(88,57,a+'/'+v.b,{a:'end',c:16,dam:1})+bang(K,100,90,460,40,c,v.d,'#a5d6a7')+K.chu(88,117,c+'/'+v.d,{a:'end',c:16,dam:1});
  if(tru&&y>x){s+=K.chu(330,220,'Số bị trừ bé hơn số trừ – hãy đổi lại.',{c:16,m:'#c62828',dam:1});return s}
  const r=tru?x-y:x+y,n=Math.max(1,Math.ceil(r/M));if(M<=48){for(let z=0;z<n;z++){const u=460/M;for(let i=0;i<M;i++){const id=z*M+i;let fc='#fff';if(!tru){if(id<x)fc='#ffcc80';else if(id<x+y)fc='#a5d6a7'}else{if(id<x-y)fc='#ffcc80';else if(id<x)fc='#ffebee'}s+=K.hcn(100+i*u,160+z*50,u,40,{f:fc,m:'#6d4c41',w:1});if(tru&&id>=x-y&&id<x)s+=K.duong(100+i*u+2,198+z*50,100+(i+1)*u-2,162+z*50,{m:'#c62828',w:1.6})}}}
  s+=K.chu(88,187,tru?'hiệu':'tổng',{a:'end',c:14,dam:1,m:'#e65100'});
  s+=K.chu(330,300,a+'/'+v.b+(tru?' − ':' + ')+c+'/'+v.d+' = '+x+'/'+M+(tru?' − ':' + ')+y+'/'+M+' = '+psr(r,M),{c:17,dam:1,m:'#1b5e20'});return s},
 so:v=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),M=lcm(v.b,v.d),x=a*M/v.b,y=c*M/v.d;const r=v.phep?x-y:x+y;return [['Mẫu số chung',String(M)],['Kết quả',r<0?'–':psr(r,M)]]}});

/* 14) Tìm phân số của một số */
S.them({id:'th4_psso',mon:'Toán',lop:[4],bai:'Bài 65',ten:'Tìm phân số của một số',mota:'Chia tất cả đồ vật thành <mẫu số> phần bằng nhau, lấy <tử số> phần. Muốn tìm a/b của một số, lấy số đó chia cho b rồi nhân với a.',kt:[620,360],
 tham:{tong:{min:1,max:60,buoc:1,mac:12,ten:'Số đồ vật'},tu:{min:0,max:12,buoc:1,mac:2,ten:'Tử số'},mau:{min:1,max:12,buoc:1,mac:3,ten:'Mẫu số'}},
 ve:(v,st,t,K)=>{let s='';const n=v.tong,m=v.mau,tu=Math.min(v.tu,m);if(n%m){s+=K.chu(310,150,so(n)+' không chia hết cho '+m+'.',{c:18,m:'#c62828',dam:1})+K.chu(310,180,'Hãy chọn số đồ vật chia hết cho mẫu số.',{c:15});return s}
  const g=n/m,cols=Math.min(m,6),rows=Math.ceil(m/cols),bw=Math.min(96,600/cols-8),per=Math.ceil(Math.sqrt(g)),r=Math.max(3,Math.min(9,(bw-10)/per/2.4)),bh=Math.max(per*r*2.4+14,40);
  for(let k=0;k<m;k++){const X=10+(k%cols)*(bw+8),Y=20+Math.floor(k/cols)*(bh+10);s+=K.hcn(X,Y,bw,bh,{f:k<tu?'#fff3e0':'#fafafa',m:k<tu?'#ef6c00':'#b0bec5',w:k<tu?2.2:1.2,r:6});
   for(let i=0;i<g;i++)s+=K.tron(X+8+r+(i%per)*r*2.4,Y+8+r+Math.floor(i/per)*r*2.4,r,{f:k<tu?'#ffb74d':'#cfd8dc',m:k<tu?'#e65100':'#90a4ae',w:1})}
  const y=20+rows*(bh+10)+30;s+=K.chu(310,y,tu+'/'+m+' của '+so(n)+' là: '+so(n)+' : '+m+' × '+tu+' = '+so(g*tu),{c:18,dam:1,m:'#1b5e20'})+K.chu(310,y+26,'Mỗi phần có '+so(g)+' đồ vật; lấy '+tu+' phần.',{c:14});return s},
 so:v=>v.tong%v.mau?[['Kết quả','không chia hết']]:[['Một phần',so(v.tong/v.mau)],['Kết quả',so(v.tong/v.mau*Math.min(v.tu,v.mau))]]});

/* 15) Nhân phân số – diện tích */
S.them({id:'th4_nhanps',mon:'Toán',lop:[4],bai:'Bài 63',ten:'Nhân hai phân số – diện tích hình chữ nhật',mota:'Hình vuông cạnh 1 m có diện tích 1 m². Chia cạnh ngang thành b phần, cạnh dọc thành d phần: được b × d ô bằng nhau. Hình chữ nhật a/b m × c/d m gồm a × c ô, nên a/b × c/d = (a × c)/(b × d).',kt:[560,380],
 tham:{a:{min:1,max:10,buoc:1,mac:3,ten:'Tử a'},b:{min:1,max:10,buoc:1,mac:5,ten:'Mẫu b'},c:{min:1,max:10,buoc:1,mac:2,ten:'Tử c'},d:{min:1,max:10,buoc:1,mac:3,ten:'Mẫu d'}},
 ve:(v,st,t,K)=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),Sz=260,x0=90,y0=30,uw=Sz/v.b,uh=Sz/v.d;let s='';
  for(let j=0;j<v.d;j++)for(let i=0;i<v.b;i++){const on=i<a&&(v.d-1-j)<c;s+=K.hcn(x0+i*uw,y0+j*uh,uw,uh,{f:on?'#ffcc80':'#fff',m:'#bcaaa4',w:1})}
  s+=K.hcn(x0,y0,Sz,Sz,{m:'#5d4037',w:2.4})+K.hcn(x0,y0+Sz-c*uh,a*uw,c*uh,{m:'#e65100',w:2.8});s+=K.chu(x0+a*uw/2,y0+Sz+22,a+'/'+v.b+' m',{c:15,dam:1,m:'#e65100'})+K.chu(x0-8,y0+Sz-c*uh/2+5,c+'/'+v.d+' m',{a:'end',c:15,dam:1,m:'#e65100'})+K.chu(x0+Sz+8,y0+Sz/2,'1 m',{a:'start',c:13});
  s+=K.chu(x0+Sz/2,y0+Sz+56,a+'/'+v.b+' × '+c+'/'+v.d+' = '+(a*c)+'/'+(v.b*v.d)+' (m²)'+(gcd(a*c,v.b*v.d)>1?' = '+psr(a*c,v.b*v.d).split(' = ')[1]+' (m²)':''),{c:17,dam:1,m:'#1b5e20'});return s},
 so:v=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d);return [['Số ô tô màu',String(a*c)],['Tổng số ô',String(v.b*v.d)],['Diện tích',psr(a*c,v.b*v.d)+' m²']]}});

/* 16) Thế kỉ */
S.them({id:'th4_theki',mon:'Toán',lop:[4],bai:'Bài 19',ten:'Năm thuộc thế kỉ nào?',mota:'Kéo điểm trên trục thời gian. Từ năm 1 đến năm 100 là thế kỉ I; từ năm 1901 đến năm 2000 là thế kỉ XX; từ năm 2001 đến năm 2100 là thế kỉ XXI. Cách nhẩm: bỏ hai chữ số cuối, nếu hai chữ số cuối khác 00 thì cộng thêm 1.',kt:[620,240],
 tham:{nam:{min:1,max:2100,buoc:1,mac:1945,ten:'Năm'}},
 ve:(v,st,t,K)=>{const y=v.nam,c=Math.ceil(y/100),c0=Math.max(1,Math.min(19,c-1)),x0=40,W=540,px=n=>x0+(n-((c0-1)*100+1))*W/300;let s=K.mui(x0-14,110,x0+W+24,110,'#455a64',2);
  for(let k=0;k<3;k++){const xa=px((c0-1+k)*100+1),xb=px((c0+k)*100+1);s+=K.hcn(xa,100,xb-xa,20,{f:c0+k===c?'#c8e6c9':k%2?'#e3f2fd':'#fff3e0',m:'none',w:0})+K.chu((xa+xb)/2,150,'Thế kỉ '+LM[c0+k],{c:15,dam:c0+k===c?1:0,m:c0+k===c?'#1b5e20':'#455a64'})}
  for(let k=0;k<=3;k++){const yy=(c0-1+k)*100+1,X=px(yy);s+=K.duong(X,96,X,124,{w:2})+K.chu(X,176,'Năm '+yy,{c:11})}
  const X=px(Math.max((c0-1)*100+1,Math.min((c0+2)*100+1,y)));s+=K.tron(X,110,8,{f:'#e53935',m:'#b71c1c'})+K.chu(X,80,'Năm '+y,{c:16,dam:1,m:'#b71c1c'});
  s+=K.chu(310,214,'Năm '+y+' thuộc thế kỉ '+LM[c]+' (từ năm '+((c-1)*100+1)+' đến năm '+(c*100)+')',{c:16,dam:1,m:'#1b5e20'});return s},
 diem:[{id:'y',vitri:v=>{const c=Math.ceil(v.nam/100),c0=Math.max(1,Math.min(19,c-1));return [40+(v.nam-((c0-1)*100+1))*540/300,110]},keo:(v,st,x)=>{const c=Math.ceil(v.nam/100),c0=Math.max(1,Math.min(19,c-1));v.nam=Math.max(1,Math.min(2100,Math.round((c0-1)*100+1+(x-40)*300/540)))}}],
 so:v=>[['Năm',String(v.nam)],['Thế kỉ',LM[Math.ceil(v.nam/100)]]]});

/* 17) Hộp bóng – số lần xuất hiện */
S.them({id:'th4_hopbong',mon:'Toán',lop:[4],bai:'Bài 51',ten:'Lấy bóng trong hộp – kiểm đếm số lần xuất hiện',mota:'Hộp có bóng đỏ và bóng xanh. Mỗi lần lấy ngẫu nhiên 1 quả, ghi màu rồi trả lại hộp. Bảng kiểm đếm cho biết mỗi sự kiện xuất hiện bao nhiêu lần; màu nào nhiều bóng hơn thường xuất hiện nhiều lần hơn.',kt:[620,330],
 tham:{do:{min:0,max:10,buoc:1,mac:3,ten:'Số bóng đỏ'},xanh:{min:0,max:10,buoc:1,mac:5,ten:'Số bóng xanh'}},
 trangthai:()=>({d:0,x:0,cuoi:''}),khiDoi:(v,st)=>{st.d=0;st.x=0;st.cuoi=''},
 nut:[{ten:'Lấy 1 lần',lam:(v,st)=>{const n=v.do+v.xanh;if(!n)return;const r=Math.random()*n<v.do;if(r)st.d++;else st.x++;st.cuoi=r?'đỏ':'xanh'}},{ten:'Lấy 10 lần',lam:(v,st)=>{const n=v.do+v.xanh;if(!n)return;for(let i=0;i<10;i++){const r=Math.random()*n<v.do;if(r)st.d++;else st.x++;st.cuoi=r?'đỏ':'xanh'}}},{ten:'Xoá kết quả',lam:(v,st)=>{st.d=0;st.x=0;st.cuoi=''}}],
 ve:(v,st,t,K)=>{let s=K.hcn(30,60,230,200,{f:'#e3f2fd',m:'#1565c0',w:2.4,r:10});const n=v.do+v.xanh;for(let i=0;i<n;i++){const x=60+(i%5)*42,y=100+Math.floor(i/5)*44;s+=K.tron(x,y,16,{f:i<v.do?'#ef5350':'#42a5f5',m:i<v.do?'#b71c1c':'#0d47a1',w:1.4})}
  if(!n)s+=K.chu(145,165,'Hộp rỗng',{c:15,m:'#c62828'});
  const tally=k=>{let r='';for(let g=0;g<Math.floor(k/5);g++)r+='卌 ';return r+'|'.repeat(k%5)};
  s+=K.hcn(300,90,290,40,{f:'#fff3e0',m:'#8d6e63'})+K.hcn(300,130,290,50,{f:'#fff',m:'#8d6e63'})+K.hcn(300,180,290,50,{f:'#fff',m:'#8d6e63'});s+=K.chu(370,116,'Sự kiện',{dam:1})+K.chu(520,116,'Số lần',{dam:1});
  s+=K.chu(370,160,'Lấy được bóng đỏ',{c:13,m:'#b71c1c'})+K.chu(370,210,'Lấy được bóng xanh',{c:13,m:'#0d47a1'})+K.chu(520,160,String(st.d),{c:18,dam:1})+K.chu(520,210,String(st.x),{c:18,dam:1});
  s+=K.duong(440,90,440,230,{m:'#8d6e63'});s+=K.chu(310,290,'Tổng số lần lấy: '+(st.d+st.x)+(st.cuoi?' · Lần vừa lấy: bóng '+st.cuoi:''),{c:15});s+=K.chu(145,40,v.do+' đỏ, '+v.xanh+' xanh',{c:15,dam:1});return s},
 so:(v,st)=>[['Bóng đỏ',String(st.d)+' lần'],['Bóng xanh',String(st.x)+' lần']]});

/* 18) Bảng đơn vị đo khối lượng, diện tích */
S.them({id:'th4_bangdv',mon:'Toán',lop:[4],bai:'Bài 17',ten:'Bảng đơn vị đo: tấn, tạ, yến, kg · m², dm², cm²',mota:'Khối lượng: mỗi đơn vị gấp 10 lần đơn vị liền sau (1 tấn = 10 tạ, 1 tạ = 10 yến, 1 yến = 10 kg) – mỗi đơn vị một chữ số. Diện tích: mỗi đơn vị gấp 100 lần đơn vị liền sau (1 m² = 100 dm², 1 dm² = 100 cm², 1 cm² = 100 mm²) – mỗi đơn vị hai chữ số.',kt:[620,300],
 tham:{so:{min:0,max:999999,buoc:1,mac:3250,ten:'Số đo (đơn vị bé nhất)'},loai:{min:0,max:1,buoc:1,mac:0,ten:'Loại (0 kg, 1 cm²)'}},
 ve:(v,st,t,K)=>{const n=Math.round(v.so);let s='';if(v.loai===0){const U=['tấn','tạ','yến','kg'],d=[Math.floor(n/1000),Math.floor(n/100)%10,Math.floor(n/10)%10,n%10];const cw=130,x0=50;
   U.forEach((u,i)=>{s+=K.hcn(x0+i*cw,50,cw,40,{f:MAU[i],m:'#8d6e63'})+K.chu(x0+i*cw+cw/2,76,u,{c:17,dam:1})+K.hcn(x0+i*cw,90,cw,60,{f:'#fff',m:'#8d6e63'})+K.chu(x0+i*cw+cw/2,130,so(d[i]),{c:26,dam:1});if(i<3)s+=K.chu(x0+(i+1)*cw,180,'×10',{c:13,m:'#ef6c00',dam:1})});
   s+=K.chu(310,226,so(n)+' kg = '+[[d[0],'tấn'],[d[1],'tạ'],[d[2],'yến'],[d[3],'kg']].filter(x=>x[0]).map(x=>so(x[0])+' '+x[1]).join(' ')+(n?'':'0 kg'),{c:17,dam:1,m:'#1b5e20'});
   s+=K.chu(310,260,'= '+String(n/10).replace('.',',')+' yến = '+String(n/100).replace('.',',')+' tạ = '+String(n/1000).replace('.',',')+' tấn',{c:14,m:'#455a64'})}
  else{const U=['m²','dm²','cm²'],d=[Math.floor(n/10000),Math.floor(n/100)%100,n%100];const cw=170,x0=55;
   U.forEach((u,i)=>{s+=K.hcn(x0+i*cw,50,cw,40,{f:MAU[i],m:'#8d6e63'})+K.chu(x0+i*cw+cw/2,76,u,{c:17,dam:1})+K.hcn(x0+i*cw,90,cw,60,{f:'#fff',m:'#8d6e63'})+K.chu(x0+i*cw+cw/2,130,i?String(d[i]).padStart(n>=Math.pow(100,2-i)?2:1,'0'):so(d[i]),{c:26,dam:1});if(i<2)s+=K.chu(x0+(i+1)*cw,180,'×100',{c:13,m:'#ef6c00',dam:1})});
   s+=K.chu(310,226,so(n)+' cm² = '+[[d[0],'m²'],[d[1],'dm²'],[d[2],'cm²']].filter(x=>x[0]).map(x=>so(x[0])+' '+x[1]).join(' ')+(n?'':'0 cm²'),{c:17,dam:1,m:'#1b5e20'})}
  return s},
 so:v=>{const n=Math.round(v.so);return v.loai===0?[['Tấn',String(Math.floor(n/1000))],['Tạ',String(Math.floor(n/100)%10)],['Yến',String(Math.floor(n/10)%10)],['Ki-lô-gam',String(n%10)]]:[['m²',String(Math.floor(n/10000))],['dm²',String(Math.floor(n/100)%100)],['cm²',String(n%100)]]}});

/* 19) Biểu đồ cột */
S.them({id:'th4_bdcot',mon:'Toán',lop:[4],bai:'Bài 50',ten:'Biểu đồ cột – đọc, so sánh, trung bình',mota:'Kéo đỉnh cột (hoặc thanh trượt) để đổi số liệu. Cột cao hơn biểu diễn số lớn hơn. Bấm «Đường trung bình» để thấy trung bình cộng các cột.',kt:[620,380],
 tham:{n:{min:2,max:5,buoc:1,mac:4,ten:'Số cột'},a:{min:0,max:1000,buoc:1,mac:30,ten:'Cột 1'},b:{min:0,max:1000,buoc:1,mac:45,ten:'Cột 2'},c:{min:0,max:1000,buoc:1,mac:20,ten:'Cột 3'},d:{min:0,max:1000,buoc:1,mac:60,ten:'Cột 4'},e:{min:0,max:1000,buoc:1,mac:35,ten:'Cột 5'}},
 trangthai:()=>({tb:0}),nut:[{ten:'Đường trung bình',lam:(v,st)=>{st.tb=st.tb?0:1}}],
 ve:(v,st,t,K)=>{const vals=[v.a,v.b,v.c,v.d,v.e].slice(0,v.n),TOP=TOPC(vals),X0=60,Y0=40,H=260,W=470,py=x=>Y0+H-x/TOP*H;let s='';
  for(let k=0;k<=10;k++){const y=py(k*TOP/10);s+=K.duong(X0,y,X0+W,y,{m:k?'#eceff1':'#455a64',w:k?1:2})+K.chu(X0-8,y+4,String(k*TOP/10),{a:'end',c:11})}s+=K.duong(X0,Y0,X0,Y0+H,{w:2});
  const cw=W/v.n;vals.forEach((x,i)=>{const X=X0+i*cw+cw*0.2,w=cw*0.6;s+=K.hcn(X,py(x),w,Y0+H-py(x),{f:VIEN[i%6],m:VIEN[i%6],w:1})+K.chu(X+w/2,py(x)-6,String(x),{c:13,dam:1})+K.chu(X+w/2,Y0+H+20,'Cột '+(i+1),{c:13})});
  if(st.tb){const m=vals.reduce((p,q)=>p+q,0)/v.n;s+=K.duong(X0,py(m),X0+W,py(m),{m:'#c62828',w:2,d:1})+K.chu(X0+W+4,py(m)+5,'TB = '+String(Math.round(m*100)/100).replace('.',','),{a:'start',c:13,dam:1,m:'#c62828'})}return s},
 diem:['a','b','c','d','e'].map((k,i)=>({id:k,vitri:v=>{const T=TOPC([v.a,v.b,v.c,v.d,v.e].slice(0,v.n));return i<v.n?[60+i*470/v.n+470/v.n/2,40+260-v[k]/T*260]:[-50,-50]},keo:(v,st,x,y)=>{const T=TOPC([v.a,v.b,v.c,v.d,v.e].slice(0,v.n));v[k]=Math.max(0,Math.min(T,Math.round((300-y)/260*T/ (T>=200?10:1))*(T>=200?10:1)))}})),
 so:v=>{const vals=[v.a,v.b,v.c,v.d,v.e].slice(0,v.n),mx=Math.max(...vals),mi=Math.min(...vals);return [['Lớn nhất',String(mx)],['Bé nhất',String(mi)],['Hơn kém',String(mx-mi)],['Tổng',String(vals.reduce((p,q)=>p+q,0))]]}});
})();
;
/* sim_th5.js — MÔ PHỎNG TƯƠNG TÁC TOÁN LỚP 5 (KNTT) – tự biên soạn. Mở bằng TLGV_SIM.mo('<id>', {<tham>:<giá trị>}).
   th5_luoi100 · th5_tiaso · th5_lamtron · th5_congps · th5_honso · th5_doidv · th5_dichphay · th5_tamgiac · th5_hinhthang · th5_hinhtron
   th5_hop · th5_be · th5_tongti · th5_phantram · th5_bando · th5_chuyendong · th5_haixe · th5_dongho · th5_quat · th5_xucxac */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM;
/* số kiểu VN (≤ 6 chữ số thập phân, bỏ 0 thừa): 12 345,6 */
const vn=(x,d)=>{if(!isFinite(x))return '?';const am=x<0;x=Math.abs(x);let s=d==null?String(+x.toFixed(6)):x.toFixed(d);if(/e/.test(s))s=x.toFixed(6);let [i,p]=s.split('.');i=i.length>=4?i.replace(/\B(?=(\d{3})+(?!\d))/g,' '):i;return (am?'−':'')+i+(p?','+p:'')};
const gcd=(a,b)=>{a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b){[a,b]=[b,a%b]}return a||1};
const lcm=(a,b)=>a/gcd(a,b)*b;
const MAU=['#bbdefb','#ffcdd2','#c8e6c9','#fff9c4','#e1bee7','#ffe0b2'],VIEN=['#1e88e5','#e53935','#43a047','#f9a825','#8e24aa','#fb8c00'];
const NGN=(x1,x2,y,len,m)=>{const d=len?-1:1,h=7,xm=(x1+x2)/2,F=v=>v.toFixed(1);return `<path d="M${F(x1)} ${F(y-d*h)} Q${F(x1)} ${F(y)} ${F(x1+h)} ${F(y)} L${F(xm-h)} ${F(y)} Q${F(xm)} ${F(y)} ${F(xm)} ${F(y+d*h)} Q${F(xm)} ${F(y)} ${F(xm+h)} ${F(y)} L${F(x2-h)} ${F(y)} Q${F(x2)} ${F(y)} ${F(x2)} ${F(y-d*h)}" fill="none" stroke="${m||'#5c6bc0'}" stroke-width="1.6"/>`};
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));
const R6=x=>+(+x).toFixed(6);

/* 1) Lưới 10 / 100 ô – phân số thập phân, số thập phân, tỉ số phần trăm */
S.them({id:'th5_luoi100',mon:'Toán',lop:[5],bai:'Bài 4',ten:'Phân số thập phân trên lưới ô vuông',mota:'Chọn mẫu số 10 (băng 10 ô) hoặc 100 (hình vuông 100 ô), kéo thanh trượt (hoặc bấm +1 ô, −1 ô) để tô. Phần đã tô viết được thành phân số thập phân, số thập phân và tỉ số phần trăm: 37/100 = 0,37 = 37%.',kt:[600,330],
 tham:{tu:{min:0,max:100,buoc:1,mac:37,ten:'Số ô tô màu'},mau:{min:10,max:100,buoc:90,mac:100,ten:'Mẫu số (10 hoặc 100)'}},
 ve:(v,st,t,K)=>{const m=v.mau>=100?100:10,tu=Math.min(v.tu,m);let s='';
  if(m===100){const u=28,x0=20,y0=20;for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;s+=K.hcn(x0+c*u,y0+r*u,u,u,{f:i<tu?'#90caf9':'#fff',m:'#b0bec5',w:1})}s+=K.hcn(x0,y0,10*u,10*u,{m:'#37474f',w:2})}
  else{const u=28,x0=20,y0=20;for(let i=0;i<10;i++)s+=K.hcn(x0+i*u,y0+4.5*u,u,u*1,{f:i<tu?'#a5d6a7':'#fff',m:'#78909c',w:1.2});s+=K.hcn(x0,y0+4.5*u,10*u,u,{m:'#37474f',w:2})}
  const x=330;s+=K.chu(x,60,'Đã tô '+tu+' / '+m+' phần',{a:'start',c:17,dam:1});
  s+=K.chu(x,110,'Phân số thập phân: '+tu+'/'+m,{a:'start',c:16,m:'#1565c0'});s+=K.chu(x,150,'Số thập phân: '+vn(tu/m),{a:'start',c:16,m:'#2e7d32'});
  s+=K.chu(x,190,'Tỉ số phần trăm: '+vn(tu/m*100)+'%',{a:'start',c:16,m:'#c62828'});
  if(m===10&&v.tu>10)s+=K.chu(x,240,'(Mẫu số 10: tối đa 10 ô)',{a:'start',c:13,m:'#78909c'});return s},
 diem:[],nut:[{ten:'+1 ô',lam:v=>{v.tu=Math.min(v.mau>=100?100:10,v.tu+1)}},{ten:'−1 ô',lam:v=>{v.tu=Math.max(0,Math.min(v.tu,v.mau>=100?100:10)-1)}}],
 so:v=>{const m=v.mau>=100?100:10,tu=Math.min(v.tu,m);return [['Phân số',tu+'/'+m],['Số thập phân',vn(tu/m)],['Phần trăm',vn(tu/m*100)+'%']]}});

/* 2) So sánh hai số thập phân trên tia số */
const tiaSo=(K,x0,x1,y,a,b,n,nhanC)=>{let s=K.mui(x0-10,y,x1+20,y,'#37474f',1.8);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,big=i%((n>=20)?5:1)===0;s+=K.duong(x,y-(big?9:5),x,y+(big?9:5),{w:big?1.6:1,m:'#37474f'});if(nhanC&&(n<=10||i%5===0))s+=K.chu(x,y+26,vn(R6(a+(b-a)*i/n)),{c:12})}return s};
S.them({id:'th5_tiaso',mon:'Toán',lop:[5],bai:'Bài 11',ten:'So sánh hai số thập phân trên tia số',mota:'Đổi hai số a, b (hoặc kéo điểm trên tia số). Trên tia số, số ở bên phải lớn hơn. So sánh phần nguyên trước; phần nguyên bằng nhau thì so sánh lần lượt hàng phần mười, phần trăm, phần nghìn.',kt:[620,330],
 tham:{a:{min:0,max:100,buoc:0.01,mac:2.75,ten:'Số a'},b:{min:0,max:100,buoc:0.01,mac:2.29,ten:'Số b'}},
 ve:(v,st,t,K)=>{const lo=Math.floor(Math.min(v.a,v.b)),hi=Math.max(lo+1,Math.ceil(Math.max(v.a,v.b)+1e-9));const sp=hi-lo;let s='';
  const n=sp<=1?10:sp<=10?sp:10,x0=40,x1=580,y=90;s+=K.chu(310,28,'Tia số từ '+lo+' đến '+hi,{c:14,m:'#455a64'})+tiaSo(K,x0,x1,y,lo,hi,sp<=1?10:n,1);
  const px=x=>x0+(x-lo)/(hi-lo)*(x1-x0);s+=K.tron(px(v.a),y,7,{f:'#e53935',m:'#fff'})+K.chu(px(v.a),y-20,'a',{c:16,dam:1,m:'#e53935'})+K.tron(px(v.b),y,7,{f:'#1e88e5',m:'#fff'})+K.chu(px(v.b),y-38,'b',{c:16,dam:1,m:'#1e88e5'});
  /* bảng chữ số */
  const ds=x=>{const [i,p]=x.toFixed(2).split('.');return [i,p[0],p[1]]},A=ds(v.a),B=ds(v.b),hd=['Phần nguyên','Phần mười','Phần trăm'];const tx=130,ty=170,cw=120;
  for(let j=0;j<3;j++){s+=K.hcn(tx+j*cw,ty,cw,28,{f:'#eceff1',m:'#90a4ae',w:1})+K.chu(tx+j*cw+cw/2,ty+19,hd[j],{c:13,dam:1});
   const kh=A[j]!==B[j]&&A.slice(0,j).join()===B.slice(0,j).join();
   s+=K.hcn(tx+j*cw,ty+28,cw,28,{f:kh?'#fff59d':'#fff',m:'#90a4ae',w:1})+K.chu(tx+j*cw+cw/2,ty+48,A[j],{c:16,dam:1,m:'#e53935'})+K.hcn(tx+j*cw,ty+56,cw,28,{f:kh?'#fff59d':'#fff',m:'#90a4ae',w:1})+K.chu(tx+j*cw+cw/2,ty+76,B[j],{c:16,dam:1,m:'#1e88e5'})}
  s+=K.chu(tx-10,ty+48,'a',{a:'end',c:15,dam:1,m:'#e53935'})+K.chu(tx-10,ty+76,'b',{a:'end',c:15,dam:1,m:'#1e88e5'});
  const kq=v.a>v.b+1e-9?'>':v.a<v.b-1e-9?'<':'=';s+=K.chu(310,300,vn(v.a)+'  '+kq+'  '+vn(v.b),{c:22,dam:1,m:'#2e7d32'});return s},
 diem:[{id:'a',vitri:v=>{const lo=Math.floor(Math.min(v.a,v.b)),hi=Math.max(lo+1,Math.ceil(Math.max(v.a,v.b)+1e-9));return [40+(v.a-lo)/(hi-lo)*540,90]},keo:(v,st,x)=>{const lo=Math.floor(Math.min(v.a,v.b)),hi=Math.max(lo+1,Math.ceil(Math.max(v.a,v.b)+1e-9));v.a=kep(Math.round((lo+(x-40)/540*(hi-lo))*100)/100,0,100)}}],
 so:v=>[['a',vn(v.a)],['b',vn(v.b)],['Kết luận',v.a>v.b+1e-9?'a > b':v.a<v.b-1e-9?'a < b':'a = b']]});

/* 3) Làm tròn số thập phân */
const HANGLT=['hàng đơn vị','hàng phần mười','hàng phần trăm'];
S.them({id:'th5_lamtron',mon:'Toán',lop:[5],bai:'Bài 13',ten:'Làm tròn số thập phân trên tia số',mota:'Chọn số và hàng cần làm tròn. Số nằm giữa hai mốc; xem số gần mốc nào hơn. Chữ số ngay sau hàng làm tròn bé hơn 5 thì làm tròn xuống, lớn hơn hoặc bằng 5 thì làm tròn lên.',kt:[620,300],
 tham:{x:{min:0,max:100,buoc:0.001,mac:72.13,ten:'Số cần làm tròn'},hang:{min:0,max:2,buoc:1,mac:1,ten:'Hàng (0: đơn vị, 1: phần mười, 2: phần trăm)'}},
 ve:(v,st,t,K)=>{const h=v.hang,q=Math.pow(10,h),lo=Math.floor(R6(v.x*q))/q,hi=R6(lo+1/q),x0=60,x1=560,y=120,px=z=>x0+(z-lo)/(hi-lo)*(x1-x0);let s='';
  s+=K.mui(x0-30,y,x1+40,y,'#37474f',1.8);for(let i=0;i<=10;i++){const xx=x0+(x1-x0)*i/10;s+=K.duong(xx,y-(i%5?6:12),xx,y+(i%5?6:12),{w:i%5?1:2})}
  s+=K.chu(x0,y+34,vn(lo),{c:16,dam:1})+K.chu(x1,y+34,vn(hi),{c:16,dam:1})+K.duong(px((lo+hi)/2),y-50,px((lo+hi)/2),y+14,{m:'#ef6c00',d:1})+K.chu(px((lo+hi)/2),y-56,'chính giữa '+vn(R6((lo+hi)/2)),{c:12,m:'#ef6c00'});
  const kq=R6(v.x)>=R6((lo+hi)/2)?hi:lo;s+=K.tron(px(v.x),y,7,{f:'#e53935',m:'#fff'})+K.chu(px(v.x),y-22,vn(v.x),{c:15,dam:1,m:'#e53935'});
  s+=K.mui(px(v.x),y+50,px(kq)+(kq===hi?-4:4),y+50,'#2e7d32',2.2);
  s+=K.chu(310,y+100,'Làm tròn '+vn(v.x)+' đến '+HANGLT[h]+':  '+vn(kq),{c:19,dam:1,m:'#2e7d32'});
  const ds=v.x.toFixed(3).replace('.',''),sau=+ds[String(Math.floor(v.x)).length+h];s+=K.chu(310,y+136,'Chữ số ngay sau '+HANGLT[h]+' là '+sau+(sau<5?' < 5 → giữ nguyên':' ≥ 5 → thêm 1'),{c:14,m:'#455a64'});return s},
 so:v=>{const q=Math.pow(10,v.hang),lo=Math.floor(R6(v.x*q))/q,hi=R6(lo+1/q),kq=R6(v.x)>=R6((lo+hi)/2)?hi:lo;return [['Số',vn(v.x)],['Hai mốc',vn(lo)+' và '+vn(hi)],['Kết quả',vn(kq)]]}});

/* 4) Cộng, trừ hai phân số khác mẫu số trên băng giấy */
S.them({id:'th5_congps',mon:'Toán',lop:[5],bai:'Bài 6',ten:'Cộng, trừ hai phân số khác mẫu số',mota:'Chọn hai phân số và phép tính. Hai băng giấy bằng nhau được chia lại thành cùng số phần (mẫu số chung) rồi mới cộng hoặc trừ các phần cùng loại.',kt:[620,380],
 tham:{a:{min:0,max:12,buoc:1,mac:1,ten:'Tử số thứ nhất'},b:{min:1,max:12,buoc:1,mac:3,ten:'Mẫu số thứ nhất'},c:{min:0,max:12,buoc:1,mac:1,ten:'Tử số thứ hai'},d:{min:1,max:12,buoc:1,mac:2,ten:'Mẫu số thứ hai'},phep:{min:0,max:1,buoc:1,mac:0,ten:'Phép tính (0: cộng, 1: trừ)'}},
 ve:(v,st,t,K)=>{const a=Math.min(v.a,v.b),b=v.b,c=Math.min(v.c,v.d),d=v.d,m=lcm(b,d),A=a*m/b,C=c*m/d,tr=v.phep===1;const W=440,x0=140,h=28;let s='';
  const bang=(y,n,fill,nhan)=>{let z='';const tot=Math.max(1,Math.ceil(fill.reduce((p,q)=>Math.max(p,q[1]),n)/n));for(let k=0;k<tot;k++)for(let i=0;i<n;i++){const j=k*n+i,c0=fill.find(q=>j>=q[0]&&j<q[1]);z+=K.hcn(x0+k*0+i*W/n,y+k*(h+4),W/n,h,{f:c0?c0[2]:'#fff',m:'#78909c',w:1})}return z+K.chu(x0-12,y+h/2+6,nhan,{a:'end',c:15,dam:1})};
  s+=bang(20,b,[[0,a,MAU[0]]],a+'/'+b)+bang(70,d,[[0,c,MAU[1]]],c+'/'+d);
  s+=K.chu(310,130,'Quy đồng mẫu số (mẫu số chung '+m+'):',{c:14,m:'#455a64'});
  s+=bang(145,m,[[0,A,MAU[0]]],a+'/'+b+' = '+A+'/'+m)+bang(195,m,[[0,C,MAU[1]]],c+'/'+d+' = '+C+'/'+m);
  let kq;if(!tr){kq=A+C;s+=bang(265,m,[[0,A,MAU[0]],[A,A+C,MAU[1]]],'Tổng')}else{kq=A-C;s+=bang(265,m,kq>=0?[[0,kq,MAU[2]]]:[],'Hiệu');if(kq>=0)for(let i=kq;i<A;i++)s+=K.duong(x0+i*W/m+3,268,x0+(i+1)*W/m-3,265+h-3,{m:'#e53935',w:1.5})}
  const tx=tr?(kq<0?'Không trừ được (phân số thứ nhất bé hơn)':a+'/'+b+' − '+c+'/'+d+' = '+A+'/'+m+' − '+C+'/'+m+' = '+kq+'/'+m):a+'/'+b+' + '+c+'/'+d+' = '+A+'/'+m+' + '+C+'/'+m+' = '+kq+'/'+m;
  s+=K.chu(310,365,tx,{c:16,dam:1,m:'#2e7d32'});return s},
 so:v=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),m=lcm(v.b,v.d),A=a*m/v.b,C=c*m/v.d,k=v.phep===1?A-C:A+C;const g=gcd(Math.abs(k),m);return [['Mẫu số chung',String(m)],['Kết quả',k<0?'—':k+'/'+m+(g>1&&k?' = '+(k/g)+'/'+(m/g):'')]]}});

/* 5) Hỗn số trên hình tròn */
S.them({id:'th5_honso',mon:'Toán',lop:[5],bai:'Bài 7',ten:'Hỗn số – phân số lớn hơn 1',mota:'Chọn tử số và mẫu số. Mỗi hình tròn chia mẫu số phần bằng nhau; tô tử số phần. Số hình tô kín là phần nguyên, phần tô của hình cuối là phần phân số của hỗn số.',kt:[620,340],
 tham:{tu:{min:1,max:40,buoc:1,mac:11,ten:'Tử số'},mau:{min:2,max:10,buoc:1,mac:4,ten:'Mẫu số'}},
 ve:(v,st,t,K)=>{const m=v.mau,tu=v.tu,q=Math.floor(tu/m),r=tu%m,nh=Math.max(1,Math.ceil(tu/m));const per=Math.min(nh,5),rows=Math.ceil(nh/5),R=rows>1?40:52;let s='';
  for(let k=0;k<nh;k++){const cx=70+(k%5)*115,cy=70+Math.floor(k/5)*100,fill=Math.min(m,tu-k*m);
   for(let i=0;i<m;i++){const a0=-Math.PI/2+i*2*Math.PI/m,a1=a0+2*Math.PI/m;s+=`<path d="M${cx} ${cy} L${(cx+R*Math.cos(a0)).toFixed(1)} ${(cy+R*Math.sin(a0)).toFixed(1)} A${R} ${R} 0 0 1 ${(cx+R*Math.cos(a1)).toFixed(1)} ${(cy+R*Math.sin(a1)).toFixed(1)} Z" fill="${i<fill?(fill===m?'#90caf9':'#ffcc80'):'#fff'}" stroke="#546e7a" stroke-width="1.2"/>`}
   s+=K.tron(cx,cy,R,{m:'#37474f',w:2})}
  const y=rows>1?(70+rows*100-10):190;s+=K.chu(310,y+20,'Đã tô '+tu+' phần, mỗi hình '+m+' phần',{c:14,m:'#455a64'});
  s+=K.chu(310,y+60,tu+'/'+m+(q&&r?' = '+q+' '+r+'/'+m+'  (phần nguyên '+q+', phần phân số '+r+'/'+m+')':r?'  (bé hơn 1)':' = '+q),{c:18,dam:1,m:'#2e7d32'});return s},
 so:v=>{const q=Math.floor(v.tu/v.mau),r=v.tu%v.mau;return [['Phân số',v.tu+'/'+v.mau],['Phần nguyên',String(q)],['Phần phân số',r?r+'/'+v.mau:'0'],['Hỗn số',q&&r?q+' '+r+'/'+v.mau:'—']]}});

/* 6) Đổi đơn vị đo – dịch dấu phẩy theo bảng đơn vị */
const BDV=[{t:'Độ dài',d:['km','hm','dam','m','dm','cm','mm'],k:1},{t:'Khối lượng',d:['tấn','tạ','yến','kg','hg','dag','g'],k:1},{t:'Diện tích',d:['km²','hm² (ha)','dam²','m²','dm²','cm²','mm²'],k:2},{t:'Thể tích',d:['m³','dm³','cm³'],k:3}];
/* nhân số thập phân (chuỗi) với 10^e – chính xác */
const dich=(x,e)=>{let s=(+x).toFixed(6).replace(/0+$/,'').replace(/\.$/,'');let [i,p]=s.split('.');p=p||'';let dg=i+p,pos=i.length+e;if(pos<=0){dg='0'.repeat(1-pos)+dg;pos=1}if(pos>dg.length)dg=dg+'0'.repeat(pos-dg.length);let I=dg.slice(0,pos).replace(/^0+(?=\d)/,''),P=dg.slice(pos).replace(/0+$/,'');return +(I+(P?'.'+P:''))};
S.them({id:'th5_doidv',mon:'Toán',lop:[5],bai:'Bài 12',ten:'Đổi đơn vị đo bằng bảng đơn vị',mota:'Chọn loại đại lượng, số đo và hai đơn vị. Mỗi đơn vị gấp 10 lần (độ dài, khối lượng), 100 lần (diện tích), 1 000 lần (thể tích) đơn vị bé hơn liền sau – nên khi đổi, dấu phẩy dịch sang phải (đổi ra đơn vị bé) hoặc sang trái (đổi ra đơn vị lớn) 1, 2 hoặc 3 chữ số cho mỗi bậc.',kt:[620,300],
 tham:{loai:{min:0,max:3,buoc:1,mac:0,ten:'Loại (0 dài, 1 khối lượng, 2 diện tích, 3 thể tích)'},so:{min:0,max:1000000,buoc:0.001,mac:3.19,ten:'Số đo'},tu:{min:0,max:6,buoc:1,mac:3,ten:'Đơn vị đã cho (thứ tự trong bảng)'},den:{min:0,max:6,buoc:1,mac:5,ten:'Đổi sang đơn vị'}},
 ve:(v,st,t,K)=>{const B=BDV[v.loai],n=B.d.length,i1=Math.min(v.tu,n-1),i2=Math.min(v.den,n-1),cw=n>3?82:150,x0=(620-n*cw)/2,y=60;let s=K.chu(310,30,'Bảng đơn vị đo '+B.t.toLowerCase(),{c:16,dam:1});
  B.d.forEach((d,i)=>{s+=K.hcn(x0+i*cw,y,cw,40,{f:i===i1?'#bbdefb':i===i2?'#ffe0b2':'#fafafa',m:i===i1?'#1e88e5':i===i2?'#fb8c00':'#90a4ae',w:i===i1||i===i2?2.4:1.2})+K.chu(x0+i*cw+cw/2,y+26,d,{c:15,dam:1})});
  const e=(i2-i1)*B.k,kq=dich(v.so,e);const lo=Math.min(i1,i2),hi=Math.max(i1,i2);
  for(let i=lo;i<hi;i++){const xa=x0+i*cw+cw/2,xb=xa+cw;s+=i2>i1?K.mui(xa+12,y+62,xb-12,y+62,'#2e7d32',2):K.mui(xb-12,y+62,xa+12,y+62,'#c62828',2);s+=K.chu((xa+xb)/2,y+82,(i2>i1?'× ':': ')+vn(Math.pow(10,B.k)),{c:13,dam:1,m:i2>i1?'#2e7d32':'#c62828'})}
  const dv=x=>B.d[x].replace(' (ha)','');s+=K.chu(310,y+130,vn(v.so)+' '+dv(i1)+' = '+vn(kq)+' '+dv(i2),{c:22,dam:1,m:'#2e7d32'});
  s+=K.chu(310,y+168,e===0?'Cùng đơn vị.':'Dấu phẩy dịch sang '+(e>0?'phải ':'trái ')+Math.abs(e)+' chữ số ('+(e>0?'nhân':'chia')+' cho '+vn(Math.pow(10,Math.abs(e)))+').',{c:14,m:'#455a64'});
  if(v.loai===3)s+=K.chu(310,y+200,'1 dm³ = 1 lít',{c:13,m:'#455a64',ng:1});return s},
 so:v=>{const B=BDV[v.loai],n=B.d.length,i1=Math.min(v.tu,n-1),i2=Math.min(v.den,n-1);return [['Số bậc',String(i2-i1)],['Kết quả',vn(dich(v.so,(i2-i1)*B.k))+' '+B.d[i2].replace(' (ha)','')]]}});

/* 7) Nhân, chia với 10; 100; 1000 – dịch dấu phẩy */
S.them({id:'th5_dichphay',mon:'Toán',lop:[5],bai:'Bài 23',ten:'Nhân, chia số thập phân với 10; 100; 1 000',mota:'Chọn số và phép tính. Nhân với 10, 100, 1 000 (hoặc chia cho 0,1; 0,01; 0,001): dấu phẩy dịch sang phải 1, 2, 3 chữ số. Chia cho 10, 100, 1 000 (hoặc nhân với 0,1; 0,01; 0,001): dấu phẩy dịch sang trái. Bấm Chạy để xem dấu phẩy di chuyển.',kt:[620,280],hoatHinh:true,
 tham:{so:{min:0,max:10000,buoc:0.001,mac:65.12,ten:'Số thập phân'},mu:{min:-3,max:3,buoc:1,mac:2,ten:'Số chữ số dịch (+ phải, − trái)'}},
 ve:(v,st,t,K)=>{const e=v.mu,kq=dich(v.so,e);let s0=(+v.so).toFixed(6).replace(/0+$/,'').replace(/\.$/,'');let [i,p]=s0.split('.');p=p||'';
  const pad=3,dg=('0'.repeat(pad)+i+p+'0'.repeat(pad)).split(''),pos0=pad+i.length;const buoc=Math.min(Math.abs(e),Math.floor(t/0.8)),pos=pos0+Math.sign(e)*buoc;
  let fs=dg.findIndex(c=>c!=='0');if(fs<0)fs=pos0-1;const lastSig=pos0+p.length-1,lo=Math.min(fs,pos-1,pos0-1),hi=Math.max(lastSig,pos-1,pos0-1);
  const nv=hi-lo+1,cw=Math.min(50,520/nv),x0=(620-nv*cw)/2,y=80;let s='';
  for(let k=lo;k<=hi;k++){const x=x0+(k-lo)*cw;s+=K.hcn(x+2,y,cw-4,48,{f:'#e3f2fd',m:'#90caf9',w:1.2,r:6})+K.chu(x+cw/2,y+33,dg[k],{c:24,dam:1})}
  const xp=x0+(pos-lo)*cw,xp0=x0+(pos0-lo)*cw;s+=K.tron(xp,y+44,5,{f:'#e53935',m:'#e53935'});
  s+=K.chu(310,40,vn(v.so)+(e>=0?' × ':' : ')+vn(Math.pow(10,Math.abs(e)))+' = ?',{c:18,dam:1});
  if(buoc>0)s+=K.mui(xp0,y+70,xp,y+70,'#e53935',2.2);
  s+=K.chu(310,y+120,buoc===Math.abs(e)?'Kết quả: '+vn(kq):t===0?'Bấm ▶ Chạy để xem dấu phẩy dịch chuyển':'Dấu phẩy đang dịch… ('+buoc+'/'+Math.abs(e)+')',{c:20,dam:1,m:'#2e7d32'});
  s+=K.chu(310,y+160,e===0?'Không dịch dấu phẩy.':'Dấu phẩy dịch sang '+(e>0?'phải ':'trái ')+Math.abs(e)+' chữ số; thiếu chữ số thì viết thêm chữ số 0.',{c:14,m:'#455a64'});return s},
 so:v=>[['Phép tính',vn(v.so)+(v.mu>=0?' × ':' : ')+vn(Math.pow(10,Math.abs(v.mu)))],['Kết quả',vn(dich(v.so,v.mu))]]});

/* 8) Diện tích tam giác – kéo đỉnh, so với hình chữ nhật */
S.them({id:'th5_tamgiac',mon:'Toán',lop:[5],bai:'Bài 25',ten:'Diện tích hình tam giác',mota:'Đổi độ dài đáy, chiều cao; kéo đỉnh A sang trái, phải. Diện tích tam giác luôn bằng một nửa diện tích hình chữ nhật có cùng đáy và chiều cao: S = a × h : 2 (cùng đơn vị đo).',kt:[620,360],
 tham:{a:{min:1,max:30,buoc:1,mac:8,ten:'Độ dài đáy a'},h:{min:1,max:20,buoc:1,mac:6,ten:'Chiều cao h'},x:{min:0,max:100,buoc:1,mac:30,ten:'Vị trí đỉnh A (%)'}},
 ve:(v,st,t,K)=>{const sc=Math.min(440/v.a,240/v.h),W=v.a*sc,H=v.h*sc,x0=(620-W)/2,yb=300,xa=x0+W*v.x/100,ya=yb-H;let s='';
  s+=K.hcn(x0,ya,W,H,{f:'#fffde7',m:'#fbc02d',w:1.4});s+=K.da([[x0,yb],[x0+W,yb],[xa,ya]],{f:'#c8e6c9',m:'#2e7d32',w:2.4});
  s+=K.duong(xa,ya,xa,yb,{m:'#e53935',d:1,w:1.6})+K.hcn(xa,yb-10,10,10,{m:'#e53935',w:1})+K.chu(xa+8,(ya+yb)/2,'h = '+v.h,{a:'start',c:15,dam:1,m:'#c62828'});
  s+=K.chu(x0+W/2,yb+24,'a = '+v.a,{c:15,dam:1})+K.chu(xa,ya-8,'A',{c:16,dam:1,ng:1})+K.chu(x0-10,yb+6,'B',{c:16,dam:1,ng:1,a:'end'})+K.chu(x0+W+10,yb+6,'C',{c:16,dam:1,ng:1,a:'start'});
  s+=K.chu(310,24,'S tam giác = '+v.a+' × '+v.h+' : 2 = '+vn(v.a*v.h/2)+'   (S hình chữ nhật = '+v.a*v.h+')',{c:16,dam:1,m:'#2e7d32'});return s},
 diem:[{id:'A',vitri:v=>{const sc=Math.min(440/v.a,240/v.h),W=v.a*sc,H=v.h*sc,x0=(620-W)/2;return [x0+W*v.x/100,300-H]},keo:(v,st,x)=>{const sc=Math.min(440/v.a,240/v.h),W=v.a*sc,x0=(620-W)/2;v.x=kep(Math.round((x-x0)/W*100),0,100)}}],
 so:v=>[['Đáy',String(v.a)],['Chiều cao',String(v.h)],['Diện tích',vn(v.a*v.h/2)]]});

/* 9) Diện tích hình thang – ghép hai hình thang thành hình bình hành */
S.them({id:'th5_hinhthang',mon:'Toán',lop:[5],bai:'Bài 26',ten:'Diện tích hình thang',mota:'Đổi đáy lớn a, đáy bé b, chiều cao h rồi kéo thanh "Ghép" (hoặc bấm Chạy): quay một hình thang giống hệt quanh trung điểm cạnh bên, hai hình ghép thành hình bình hành đáy (a + b), cao h. Vậy S hình thang = (a + b) × h : 2.',kt:[620,360],hoatHinh:true,
 tham:{a:{min:2,max:30,buoc:1,mac:12,ten:'Đáy lớn a'},b:{min:1,max:29,buoc:1,mac:6,ten:'Đáy bé b'},h:{min:1,max:20,buoc:1,mac:6,ten:'Chiều cao h'},g:{min:0,max:1,buoc:0.05,mac:0,ten:'Ghép'}},
 buoc:(v,st,dt)=>{v.g=Math.min(1,+(v.g+dt*0.4).toFixed(3))},
 ve:(v,st,t,K)=>{const a=v.a,b=Math.min(v.b,v.a),h=v.h,sc=Math.min(500/(a+b),220/h),yb=280,H=h*sc,off=(a-b)*sc*0.3;
  const xL=(620-(a+b)*sc)/2,P=[[xL,yb],[xL+a*sc,yb],[xL+off+b*sc,yb-H],[xL+off,yb-H]];let s=K.da(P,{f:'#bbdefb',m:'#1565c0',w:2.2});
  const M=[(P[1][0]+P[2][0])/2,(P[1][1]+P[2][1])/2],th=Math.PI*v.g,rot=q=>{const dx=q[0]-M[0],dy=q[1]-M[1];return [M[0]+dx*Math.cos(th)-dy*Math.sin(th),M[1]+dx*Math.sin(th)+dy*Math.cos(th)]};
  if(v.g>0)s+=K.da(P.map(rot),{f:'#ffcdd2',m:'#c62828',w:2});s+=K.tron(M[0],M[1],4,{f:'#6a1b9a',m:'#6a1b9a'});
  s+=K.duong(P[3][0],P[3][1],P[3][0],yb,{m:'#e53935',d:1})+K.chu(P[3][0]+6,yb-H/2,'h = '+h,{a:'start',c:14,dam:1,m:'#c62828'});
  s+=K.chu((P[0][0]+P[1][0])/2,yb+22,'a = '+a,{c:14,dam:1})+K.chu((P[2][0]+P[3][0])/2,yb-H-8,'b = '+b,{c:14,dam:1});
  if(v.g>=1)s+=K.chu(310,yb+44,'Hình bình hành: đáy a + b = '+(a+b)+', cao '+h,{c:14,dam:1,m:'#6a1b9a'});
  s+=K.chu(310,26,'S = ('+a+' + '+b+') × '+h+' : 2 = '+vn((a+b)*h/2),{c:18,dam:1,m:'#2e7d32'});return s},
 so:v=>{const b=Math.min(v.b,v.a);return [['Tổng hai đáy',String(v.a+b)],['S hình bình hành',String((v.a+b)*v.h)],['S hình thang',vn((v.a+b)*v.h/2)]]}});

/* 10) Hình tròn – chu vi lăn thành đoạn thẳng, bánh xe lăn nhiều vòng */
S.them({id:'th5_hinhtron',mon:'Toán',lop:[5],bai:'Bài 27',ten:'Chu vi, diện tích hình tròn – bánh xe lăn',mota:'Đổi đường kính d và số vòng lăn rồi bấm Chạy: điểm đỏ trên vành lăn hết một vòng thì đi được đúng một chu vi C = d × 3,14. Lăn n vòng được quãng đường n × C. Diện tích hình tròn S = r × r × 3,14 (r = d : 2).',kt:[620,330],hoatHinh:true,
 tham:{d:{min:0.1,max:40,buoc:0.05,mac:2,ten:'Đường kính d'},vong:{min:1,max:100,buoc:1,mac:3,ten:'Số vòng lăn'}},
 ve:(v,st,t,K)=>{const R=50,y=170,x0=70,len=480,n=v.vong,tt=Math.min(t/(1.2+0*n),n>4?4:n),frac=Math.min(1,t/(1.6*Math.min(n,4)));const vongHien=Math.min(n,4),cv=len/vongHien;
  const quay=frac*vongHien,cx=x0+quay*cv,ang=quay*2*Math.PI;let s=K.duong(20,y+R,600,y+R,{m:'#6d4c41',w:3});
  for(let k=0;k<=vongHien;k++){const xx=x0+k*cv;s+=K.duong(xx,y+R-6,xx,y+R+6,{m:'#5c6bc0',w:1.6})+K.chu(xx,y+R+24,k===0?'0':(vongHien===n||k<vongHien?k:n)+' vòng',{c:11,m:'#5c6bc0'})}
  s+=K.duong(x0,y+R,cx,y+R,{m:'#e53935',w:4});
  const sc=R;s+=K.tron(cx,y,R,{f:'#eceff1',m:'#37474f',w:5});for(let k=0;k<3;k++){const g=ang+k*Math.PI/3;s+=K.duong(cx+(R-8)*Math.cos(g),y+(R-8)*Math.sin(g),cx-(R-8)*Math.cos(g),y-(R-8)*Math.sin(g),{m:'#90a4ae',w:1.4})}
  const px=cx+R*Math.cos(Math.PI/2+ang),py=y+R*Math.sin(Math.PI/2+ang);s+=K.tron(px,py,6,{f:'#e53935',m:'#fff'});
  const C=R6(v.d*3.14),r=v.d/2;s+=K.chu(310,30,'d = '+vn(v.d)+'  →  C = '+vn(v.d)+' × 3,14 = '+vn(C),{c:16,dam:1,m:'#1565c0'});
  s+=K.chu(310,56,'Lăn '+n+' vòng: quãng đường = '+vn(C)+' × '+n+' = '+vn(R6(C*n)),{c:16,dam:1,m:'#2e7d32'});
  s+=K.chu(310,82,'S = '+vn(r)+' × '+vn(r)+' × 3,14 = '+vn(R6(r*r*3.14)),{c:14,m:'#6a1b9a'});
  if(n>4)s+=K.chu(310,y+R+46,'(hình vẽ 4 vòng đầu)',{c:12,m:'#78909c'});return s},
 so:v=>{const C=R6(v.d*3.14);return [['Bán kính r',vn(v.d/2)],['Chu vi C',vn(C)],['Quãng đường',vn(R6(C*v.vong))],['Diện tích S',vn(R6(v.d*v.d/4*3.14))]]}});

/* 11) Hình hộp chữ nhật: xếp khối lập phương, khai triển, Sxq, Stp, V */
const hopXien=(K,a,b,c,X,Y,u,lop)=>{const dx=u*0.45,dy=-u*0.38,P=(i,j,k)=>[X+i*u+j*dx,Y-k*u+j*dy];let s='';
 for(let j=b-1;j>=0;j--)for(let k=0;k<lop;k++)for(let i=0;i<a;i++){const top=k===lop-1,right=i===a-1,front=j===0;
  if(top)s+=K.da([P(i,j,k+1),P(i+1,j,k+1),P(i+1,j+1,k+1),P(i,j+1,k+1)],{f:'#e3f2fd',m:'#546e7a',w:0.8});
  if(right)s+=K.da([P(i+1,j,k),P(i+1,j+1,k),P(i+1,j+1,k+1),P(i+1,j,k+1)],{f:'#64b5f6',m:'#546e7a',w:0.8});
  if(front)s+=K.da([P(i,j,k),P(i+1,j,k),P(i+1,j,k+1),P(i,j,k+1)],{f:'#90caf9',m:'#546e7a',w:0.8})}
 const A=P(0,0,0),B=P(a,0,0),C=P(a,b,0),D=P(0,b,0),A1=P(0,0,c),B1=P(a,0,c),C1=P(a,b,c),D1=P(0,b,c);
 s+=K.gap([A,B,B1,A1,A],{m:'#263238',w:2})+K.gap([B,C,C1,B1],{m:'#263238',w:2})+K.gap([A1,D1,C1],{m:'#263238',w:2})+K.gap([A,D,C],{m:'#263238',w:1,d:1})+K.duong(D[0],D[1],D1[0],D1[1],{m:'#263238',w:1,d:1});return s};
S.them({id:'th5_hop',mon:'Toán',lop:[5],bai:'Bài 52',ten:'Hình hộp chữ nhật: xếp hình lập phương, khai triển',mota:'Đổi chiều dài a, chiều rộng b, chiều cao c (hình lập phương: a = b = c). Kéo "Số lớp" (hoặc bấm Chạy) để xếp từng lớp hình lập phương 1 đơn vị: mỗi lớp a × b hình, có c lớp → V = a × b × c. Hình khai triển bên phải: 4 mặt xung quanh (xanh) ghép thành hình chữ nhật dài (a + b) × 2, rộng c → Sxq; thêm 2 đáy (vàng) → Stp.',kt:[620,360],hoatHinh:true,
 tham:{a:{min:1,max:12,buoc:1,mac:5,ten:'Chiều dài a'},b:{min:1,max:12,buoc:1,mac:3,ten:'Chiều rộng b'},c:{min:1,max:12,buoc:1,mac:4,ten:'Chiều cao c'},lop:{min:0,max:12,buoc:1,mac:12,ten:'Số lớp đã xếp'}},
 buoc:(v,st,dt,t)=>{v.lop=Math.min(v.c,Math.floor(t/0.7))},
 ve:(v,st,t,K)=>{const a=v.a,b=v.b,c=v.c,lop=Math.min(v.lop,c);const u=Math.min(200/(a+b*0.45),190/(c+b*0.38));const u2=Math.min(u,(250-60)/(a+b*0.45));let s=hopXien(K,a,b,c,60,300,u2,lop);
  s+=K.chu(60+a*u2/2,322,'a = '+a,{c:13,dam:1})+K.chu(54,300-c*u2/2,'c = '+c,{c:13,dam:1,a:'end'})+K.chu(60+a*u2+b*u2*0.45/2+8,300-b*u2*0.19+12,'b = '+b,{c:13,dam:1,a:'start'});
  /* khai triển: hàng giữa a b a b (cao c), đáy trên/dưới a×b gắn vào ô đầu */
  const w=2*(a+b),q=Math.min(270/w,230/(c+2*b)),X=330,Y=40+b*q;const xs=[0,a,a+b,2*a+b];[a,b,a,b].forEach((d,i)=>s+=K.hcn(X+xs[i]*q,Y,d*q,c*q,{f:i%2?'#a5d6a7':'#c8e6c9',m:'#2e7d32',w:1.2}));
  s+=K.hcn(X,Y-b*q,a*q,b*q,{f:'#fff9c4',m:'#f9a825',w:1.2})+K.hcn(X,Y+c*q,a*q,b*q,{f:'#fff9c4',m:'#f9a825',w:1.2});
  s+=K.chu(X+w*q/2,Y+c*q/2+5,'(a + b) × 2 = '+w,{c:12,dam:1,m:'#1b5e20'});
  const Sxq=w*c,Stp=Sxq+2*a*b,V=a*b*c;s+=K.chu(330,Y+c*q+b*q+24,'Sxq = '+w+' × '+c+' = '+vn(Sxq),{a:'start',c:13,dam:1,m:'#2e7d32'})+K.chu(330,Y+c*q+b*q+44,'Stp = '+vn(Sxq)+' + 2 × '+a+' × '+b+' = '+vn(Stp),{a:'start',c:13,dam:1,m:'#2e7d32'});
  s+=K.chu(20,30,'Đã xếp '+lop+' lớp × '+(a*b)+' hình = '+(lop*a*b)+' hình lập phương'+(lop===c?' → V = '+a+' × '+b+' × '+c+' = '+vn(V):''),{a:'start',c:14,dam:1,m:'#1565c0'});return s},
 so:v=>[['Sxq',vn(2*(v.a+v.b)*v.c)],['Stp',vn(2*(v.a+v.b)*v.c+2*v.a*v.b)],['Thể tích',vn(v.a*v.b*v.c)],['Lập phương?',v.a===v.b&&v.b===v.c?'Có':'Không']]});

/* 12) Bể nước hình hộp – mực nước, lít */
S.them({id:'th5_be',mon:'Toán',lop:[5],bai:'Bài 54',ten:'Bể nước hình hộp chữ nhật',mota:'Đổi kích thước bể (dm) và mực nước (hoặc bấm Chạy để mở vòi). Thể tích nước = dài × rộng × chiều cao mực nước; 1 dm³ = 1 lít. Bể đầy khi mực nước bằng chiều cao bể.',kt:[620,340],hoatHinh:true,
 tham:{a:{min:1,max:50,buoc:0.5,mac:8,ten:'Chiều dài (dm)'},b:{min:1,max:50,buoc:0.5,mac:5,ten:'Chiều rộng (dm)'},c:{min:1,max:50,buoc:0.5,mac:6,ten:'Chiều cao bể (dm)'},nuoc:{min:0,max:50,buoc:0.1,mac:4,ten:'Mực nước (dm)'}},
 buoc:(v,st,dt)=>{v.nuoc=Math.min(v.c,+(v.nuoc+dt*v.c/6).toFixed(2))},
 ve:(v,st,t,K)=>{const a=v.a,b=v.b,c=v.c,w=Math.min(v.nuoc,c),sc=Math.min(300/(a+b*0.5),220/(c+b*0.4)),A=a*sc,Bx=b*sc*0.5,By=b*sc*0.4,Cc=c*sc,Ww=w*sc,x0=80,y0=60+By;const T=(x,y)=>[x+Bx,y-By];let s='';
  if(w>0){s+=K.da([[x0,y0+Cc],[x0+A,y0+Cc],T(x0+A,y0+Cc),T(x0+A,y0+Cc-Ww),T(x0,y0+Cc-Ww),[x0,y0+Cc-Ww]],{f:'#b3e5fc',m:'#b3e5fc',w:0.5});s+=K.da([[x0,y0+Cc-Ww],[x0+A,y0+Cc-Ww],T(x0+A,y0+Cc-Ww),T(x0,y0+Cc-Ww)],{f:'#81d4fa',m:'#0288d1',w:1.2})}
  s+=K.gap([[x0,y0],[x0+A,y0],[x0+A,y0+Cc],[x0,y0+Cc],[x0,y0]],{m:'#263238',w:2})+K.gap([[x0,y0],T(x0,y0),T(x0+A,y0),[x0+A,y0]],{m:'#263238',w:2})+K.gap([T(x0+A,y0),T(x0+A,y0+Cc),[x0+A,y0+Cc]],{m:'#263238',w:2});
  s+=K.chu(x0+A/2,y0+Cc+22,vn(a)+' dm',{c:14,dam:1})+K.chu(x0-6,y0+Cc/2,vn(c)+' dm',{c:14,dam:1,a:'end'})+K.chu(x0+A+Bx/2+8,y0+Cc-By/2+14,vn(b)+' dm',{c:14,dam:1,a:'start'});
  const V=R6(a*b*w),Vb=R6(a*b*c);const x=440;s+=K.chu(x,90,'Mực nước: '+vn(w)+' dm',{a:'start',c:15,dam:1,m:'#0277bd'});
  s+=K.chu(x,130,'V nước = '+vn(a)+' × '+vn(b)+' × '+vn(w),{a:'start',c:13});s+=K.chu(x,154,'= '+vn(V)+' dm³',{a:'start',c:15,dam:1,m:'#2e7d32'})+K.chu(x,178,'= '+vn(V)+' lít',{a:'start',c:15,dam:1,m:'#2e7d32'});
  s+=K.chu(x,216,'V bể = '+vn(Vb)+' dm³',{a:'start',c:14});s+=K.chu(x,242,'Đầy '+vn(Math.round(w/c*1000)/10)+'% bể',{a:'start',c:14,m:'#6a1b9a'});return s},
 so:v=>{const w=Math.min(v.nuoc,v.c);return [['Thể tích nước',vn(R6(v.a*v.b*w))+' lít'],['Thể tích bể',vn(R6(v.a*v.b*v.c))+' dm³'],['Cần thêm để đầy',vn(R6(v.a*v.b*(v.c-w)))+' lít']]}});

/* 13) Tổng – tỉ, hiệu – tỉ */
S.them({id:'th5_tongti',mon:'Toán',lop:[5],bai:'Bài 38',ten:'Tìm hai số khi biết tổng (hiệu) và tỉ số',mota:'Chọn dạng bài (tổng – tỉ hoặc hiệu – tỉ), tổng hoặc hiệu, tỉ số m/n của số thứ nhất so với số thứ hai. Kéo "Bước giải" để xem: vẽ sơ đồ → tìm tổng (hiệu) số phần → giá trị một phần → hai số.',kt:[620,330],
 tham:{kieu:{min:0,max:1,buoc:1,mac:0,ten:'Dạng (0: tổng – tỉ, 1: hiệu – tỉ)'},so:{min:1,max:10000,buoc:1,mac:70,ten:'Tổng (hoặc hiệu)'},m:{min:1,max:12,buoc:1,mac:4,ten:'Tỉ số: số phần số thứ nhất'},n:{min:1,max:12,buoc:1,mac:1,ten:'Số phần số thứ hai'},buoc:{min:0,max:3,buoc:1,mac:0,ten:'Bước giải'}},
 ve:(v,st,t,K)=>{const hieu=v.kieu===1,m=v.m,n=hieu&&v.n===v.m?v.m+1:v.n;const P=hieu?Math.abs(m-n):m+n,u1=v.so/P;const W=Math.min(44,400/Math.max(m,n)),x0=150,h=28;let s='';
  const hang=(y,k,c,nh)=>{let z='';for(let i=0;i<k;i++)z+=K.hcn(x0+i*W,y,W,h,{f:MAU[c],m:VIEN[c],w:1.4});return z+K.chu(x0-12,y+19,nh,{a:'end',c:15,dam:1})};
  s+=hang(50,m,0,'Số thứ nhất')+hang(120,n,1,'Số thứ hai');
  if(!hieu){s+=K.duong(x0+Math.max(m,n)*W+24,50,x0+Math.max(m,n)*W+24,148,{m:'#5c6bc0',w:1.6})+K.chu(x0+Math.max(m,n)*W+32,104,'Tổng: '+vn(v.so),{a:'start',c:15,dam:1,m:'#3949ab'})}
  else{const lo=Math.min(m,n),hi=Math.max(m,n),y=hi===m?50:120;s+=NGN(x0+lo*W,x0+hi*W,y-8,true,'#6a1b9a')+K.chu(x0+(lo+hi)*W/2,y-20,'Hiệu: '+vn(v.so),{c:15,dam:1,m:'#6a1b9a'})}
  const L=[(hieu?'Hiệu':'Tổng')+' số phần bằng nhau: '+(hieu?Math.max(m,n)+' − '+Math.min(m,n):m+' + '+n)+' = '+P,'Giá trị một phần: '+vn(v.so)+' : '+P+' = '+vn(R6(u1)),'Số thứ nhất: '+vn(R6(u1))+' × '+m+' = '+vn(R6(u1*m))+';  số thứ hai: '+vn(R6(u1))+' × '+n+' = '+vn(R6(u1*n))];
  for(let i=0;i<v.buoc;i++)s+=K.chu(40,200+i*34,'Bước '+(i+1)+'. '+L[i],{a:'start',c:15,dam:i===v.buoc-1?1:0,m:i===2?'#2e7d32':'#263238'});
  if(v.buoc===0)s+=K.chu(310,230,'Kéo "Bước giải" để xem lời giải từng bước',{c:14,m:'#78909c'});return s},
 so:v=>{const hieu=v.kieu===1,n=hieu&&v.n===v.m?v.m+1:v.n,P=hieu?Math.abs(v.m-n):v.m+n,u1=v.so/P;return [['Tỉ số',v.m+'/'+n],['Một phần',vn(R6(u1))],['Hai số',vn(R6(u1*v.m))+' và '+vn(R6(u1*n))]]}});

/* 14) Giá trị phần trăm của một số */
S.them({id:'th5_phantram',mon:'Toán',lop:[5],bai:'Bài 41',ten:'Tìm giá trị phần trăm của một số',mota:'Đổi số đã cho (ứng với 100%) và tỉ số phần trăm. Băng giấy chia 10 phần, mỗi phần 10%. Muốn tìm p% của một số, lấy số đó chia cho 100 rồi nhân với p (hoặc nhân với p rồi chia cho 100).',kt:[620,280],
 tham:{so:{min:1,max:1000000,buoc:1,mac:240,ten:'Số (100%)'},pt:{min:0,max:200,buoc:0.5,mac:25,ten:'Tỉ số phần trăm p'}},
 ve:(v,st,t,K)=>{const x0=40,W=540,y=90,h=40,p=v.pt;let s='';const fw=Math.min(p,100)/100*W;
  s+=K.hcn(x0,y,fw,h,{f:'#ffcc80',m:'none',w:0});for(let i=0;i<10;i++)s+=K.hcn(x0+i*W/10,y,W/10,h,{m:'#8d6e63',w:1.2})+K.chu(x0+(i+1)*W/10,y+h+18,(i+1)*10+'%',{c:11,m:'#6d4c41'});
  s+=NGN(x0,x0+W,y-10,true,'#1565c0')+K.chu(x0+W/2,y-22,'100% = '+vn(v.so),{c:16,dam:1,m:'#1565c0'});
  if(p>0)s+=NGN(x0,x0+fw,y+h+28,false,'#e65100')+K.chu(x0+fw/2,y+h+52,p+'% = ?',{c:15,dam:1,m:'#e65100'});
  if(p>100)s+=K.chu(x0+W,y+h+52,'(> 100%: vượt quá cả băng)',{a:'end',c:12,m:'#78909c'});
  s+=K.chu(310,250,vn(v.so)+' : 100 × '+vn(p)+' = '+vn(R6(v.so*p/100)),{c:20,dam:1,m:'#2e7d32'});return s},
 so:v=>[['1%',vn(R6(v.so/100))],[vn(v.pt)+'%',vn(R6(v.so*v.pt/100))]]});

/* 15) Tỉ lệ bản đồ */
const TILE=[100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000,1000000,2000000,5000000,10000000];
const doiCm=cm=>cm>=100000?vn(R6(cm/100000))+' km':cm>=100?vn(R6(cm/100))+' m':vn(cm)+' cm';
S.them({id:'th5_bando',mon:'Toán',lop:[5],bai:'Bài 37',ten:'Tỉ lệ bản đồ',mota:'Chọn tỉ lệ bản đồ và độ dài đoạn thẳng trên bản đồ. Tỉ lệ 1 : k cho biết 1 cm trên bản đồ ứng với k cm ngoài thực tế: độ dài thật = độ dài trên bản đồ × k (cùng đơn vị đo).',kt:[620,280],
 tham:{dai:{min:0.5,max:20,buoc:0.5,mac:6,ten:'Độ dài trên bản đồ (cm)'},k:{min:0,max:15,buoc:1,mac:3,ten:'Tỉ lệ: mốc 0 (1 : 100) … 15 (1 : 10 000 000)'}},
 ve:(v,st,t,K)=>{const k=TILE[v.k],sc=Math.min(26,520/v.dai),x0=50,y=110;let s=K.hcn(20,20,580,150,{f:'#f1f8e9',m:'#9ccc65',w:1.5,r:8});
  for(let i=0;i<=v.dai*2;i++){const x=x0+i*sc/2;s+=K.duong(x,y+14,x,y+(i%2?20:26),{m:'#5d4037',w:1})}
  s+=K.duong(x0,y,x0+v.dai*sc,y,{m:'#e53935',w:4})+K.tron(x0,y,5,{f:'#e53935',m:'#e53935'})+K.tron(x0+v.dai*sc,y,5,{f:'#e53935',m:'#e53935'})+K.chu(x0,y-12,'A',{c:15,dam:1})+K.chu(x0+v.dai*sc,y-12,'B',{c:15,dam:1});
  s+=K.chu(x0+v.dai*sc/2,y-24,vn(v.dai)+' cm',{c:15,dam:1,m:'#c62828'})+K.chu(590,160,'Tỉ lệ 1 : '+vn(k),{a:'end',c:14,dam:1});
  const that=R6(v.dai*k);s+=K.chu(310,215,'Độ dài thật: '+vn(v.dai)+' × '+vn(k)+' = '+vn(that)+' cm',{c:17,dam:1,m:'#2e7d32'})+K.chu(310,248,'= '+doiCm(that),{c:17,dam:1,m:'#2e7d32'});return s},
 so:v=>[['Tỉ lệ','1 : '+vn(TILE[v.k])],['Trên bản đồ',vn(v.dai)+' cm'],['Thực tế',doiCm(R6(v.dai*TILE[v.k]))]]});

/* 16) Chuyển động đều: s = v × t */
const gioPhut=h=>{const m=Math.round(h*60);return (Math.floor(m/60)?Math.floor(m/60)+' giờ':'')+(m%60?' '+(m%60)+' phút':'')||'0 phút'};
S.them({id:'th5_chuyendong',mon:'Toán',lop:[5],bai:'Bài 60',ten:'Vận tốc, quãng đường, thời gian',mota:'Đổi vận tốc v (km/giờ) và thời gian t (giờ) rồi bấm Chạy. Mỗi giờ xe đi được quãng đường bằng vận tốc, các vạch ghi quãng đường sau mỗi giờ. s = v × t; v = s : t; t = s : v.',kt:[620,280],hoatHinh:true,
 tham:{v:{min:4,max:120,buoc:1,mac:40,ten:'Vận tốc v (km/giờ)'},t:{min:0.25,max:8,buoc:0.25,mac:3,ten:'Thời gian t (giờ)'}},
 ve:(v,st,t,K)=>{const T=v.t,dang=Math.min(T,t*T/4),s0=v.v*T,x0=40,x1=580,px=d=>x0+d/s0*(x1-x0),y=150;let s=K.hcn(x0-10,y-8,x1-x0+20,16,{f:'#cfd8dc',m:'#90a4ae',w:1});
  for(let h=0;h<=Math.floor(T+1e-9);h++){const x=px(v.v*h);s+=K.duong(x,y-16,x,y+16,{m:'#5c6bc0',w:1.6})+K.chu(x,y+34,vn(v.v*h)+' km',{c:11,m:'#3949ab'})+K.chu(x,y-22,h+' giờ',{c:11,m:'#3949ab'})}
  const x=px(v.v*dang);s+=K.hcn(x-24,y-30,48,20,{f:'#ef5350',m:'#b71c1c',w:1.2,r:5})+K.tron(x-14,y-8,6,{f:'#37474f',m:'#37474f'})+K.tron(x+14,y-8,6,{f:'#37474f',m:'#37474f'});
  s+=K.chu(x0,y+60,'A',{c:15,dam:1})+K.chu(x1,y+60,'B',{c:15,dam:1});
  const dm=Math.round(dang*60)/60;s+=K.chu(310,40,'Đã đi '+gioPhut(dm)+': '+vn(R6(v.v*dm))+' km',{c:16,dam:1,m:'#1565c0'});s+=K.chu(310,250,'s = '+v.v+' × '+vn(T)+' = '+vn(R6(s0))+' km',{c:19,dam:1,m:'#2e7d32'});return s},
 so:v=>[['Vận tốc',v.v+' km/giờ'],['Thời gian',gioPhut(v.t)],['Quãng đường',vn(R6(v.v*v.t))+' km']]});

/* 17) Hai xe: ngược chiều gặp nhau / cùng chiều đuổi kịp */
S.them({id:'th5_haixe',mon:'Toán',lop:[5],bai:'Bài 62',ten:'Hai xe chuyển động: gặp nhau, đuổi kịp',mota:'Dạng 0: hai xe đi ngược chiều từ A và B cùng lúc – mỗi giờ khoảng cách giảm (v1 + v2) km, thời gian gặp nhau = AB : (v1 + v2). Dạng 1: xe sau (v2) đuổi xe trước (v1) cách nhau d km – mỗi giờ gần thêm (v2 − v1) km, thời gian đuổi kịp = d : (v2 − v1). Bấm Chạy để quan sát.',kt:[620,300],hoatHinh:true,
 tham:{kieu:{min:0,max:1,buoc:1,mac:0,ten:'Dạng (0: ngược chiều, 1: cùng chiều)'},s:{min:1,max:1000,buoc:1,mac:180,ten:'Khoảng cách ban đầu (km)'},v1:{min:1,max:120,buoc:1,mac:50,ten:'Vận tốc xe 1 (km/giờ)'},v2:{min:1,max:120,buoc:1,mac:40,ten:'Vận tốc xe 2 (km/giờ)'}},
 ve:(v,st,t,K)=>{const ng=v.kieu===0,d=v.s,v1=v.v1,v2=v.v2;let s='';const x0=40,y=150;
  if(ng){const T=d/(v1+v2),tt=Math.min(T,t*T/4),px=z=>x0+z/d*540;s+=K.duong(x0,y,x0+540,y,{m:'#90a4ae',w:6});
   const a=px(v1*tt),b=px(d-v2*tt);s+=K.hcn(a-20,y-28,40,18,{f:'#42a5f5',m:'#0d47a1',w:1,r:4})+K.hcn(b-20,y+10,40,18,{f:'#ef5350',m:'#b71c1c',w:1,r:4});
   s+=K.chu(x0,y+50,'A',{c:15,dam:1})+K.chu(x0+540,y+50,'B',{c:15,dam:1})+K.chu(x0,y-60,'Xe 1 (từ A): '+v1+' km/giờ →',{a:'start',c:13,dam:1,m:'#0d47a1'})+K.chu(x0+540,y-60,'← Xe 2 (từ B): '+v2+' km/giờ',{a:'end',c:13,dam:1,m:'#b71c1c'});
   s+=K.chu(310,40,'Sau '+gioPhut(tt)+': khoảng cách còn '+vn(R6(Math.max(0,d-(v1+v2)*tt)))+' km',{c:15,dam:1,m:'#1565c0'});
   s+=K.chu(310,260,'Gặp nhau sau '+vn(d)+' : ('+v1+' + '+v2+') = '+vn(R6(T))+' giờ'+(Math.abs(T*60-Math.round(T*60))<1e-6&&T%1?' = '+gioPhut(T):''),{c:17,dam:1,m:'#2e7d32'})}
  else{const hc=v2-v1;if(hc<=0){s+=K.chu(310,150,'Xe sau phải nhanh hơn xe trước (v2 > v1) mới đuổi kịp.',{c:16,dam:1,m:'#c62828'});return s}
   const T=d/hc,tt=Math.min(T,t*T/4),tong=d+v1*T,px=z=>x0+z/tong*540,a=px(v2*tt),b=px(d+v1*tt);s+=K.duong(x0,y,x0+540,y,{m:'#90a4ae',w:6});
   s+=K.hcn(a-20,y-28,40,18,{f:'#ef5350',m:'#b71c1c',w:1,r:4})+K.hcn(b-20,y+10,40,18,{f:'#42a5f5',m:'#0d47a1',w:1,r:4})+K.chu(x0,y-60,'Xe sau (đỏ, từ A): '+v2+' km/giờ',{a:'start',c:13,dam:1,m:'#b71c1c'})+K.chu(x0+540,y-60,'Xe trước (xanh, từ B): '+v1+' km/giờ',{a:'end',c:13,dam:1,m:'#0d47a1'});
   s+=K.chu(x0,y+50,'A',{c:15,dam:1})+K.chu(px(d),y+64,'B',{c:15,dam:1});
   s+=K.chu(310,40,'Sau '+gioPhut(tt)+': hai xe còn cách '+vn(R6(Math.max(0,d-hc*tt)))+' km',{c:15,dam:1,m:'#1565c0'});
   s+=K.chu(310,260,'Đuổi kịp sau '+vn(d)+' : ('+v2+' − '+v1+') = '+vn(R6(T))+' giờ',{c:17,dam:1,m:'#2e7d32'})}
  return s},
 so:v=>{if(v.kieu===0){const T=v.s/(v.v1+v.v2);return [['Tổng vận tốc',(v.v1+v.v2)+' km/giờ'],['Thời gian gặp',vn(R6(T))+' giờ'],['Chỗ gặp cách A',vn(R6(v.v1*T))+' km']]}const hc=v.v2-v.v1;return hc>0?[['Hiệu vận tốc',hc+' km/giờ'],['Thời gian đuổi kịp',vn(R6(v.s/hc))+' giờ'],['Xe sau đã đi',vn(R6(v.v2*v.s/hc))+' km']]:[['Hiệu vận tốc','≤ 0']]}});

/* 18) Cộng số đo thời gian trên đồng hồ */
const mat=(K,cx,cy,r,h,m)=>{let s=K.tron(cx,cy,r,{f:'#fffde7',m:'#5d4037',w:3.5});for(let i=0;i<60;i++){const a=i*6*Math.PI/180,l=i%5?4:9;s+=K.duong(cx+(r-3)*Math.sin(a),cy-(r-3)*Math.cos(a),cx+(r-3-l)*Math.sin(a),cy-(r-3-l)*Math.cos(a),{m:'#5d4037',w:i%5?0.8:1.8})}
 for(let k=1;k<=12;k++){const a=k*30*Math.PI/180;s+=K.chu(cx+(r-20)*Math.sin(a),cy-(r-20)*Math.cos(a)+5,String(k),{c:13,dam:1})}
 const am=m*6,ah=(h%12)*30+m*0.5,P=(l,g)=>[cx+l*Math.sin(g*Math.PI/180),cy-l*Math.cos(g*Math.PI/180)],[hx,hy]=P(r*0.48,ah),[mx,my]=P(r*0.72,am);return s+K.duong(cx,cy,hx,hy,{m:'#c62828',w:5})+K.duong(cx,cy,mx,my,{m:'#1565c0',w:3})+K.tron(cx,cy,4,{f:'#333',m:'#333'})};
const tg=(h,m)=>h+' giờ '+String(m).padStart(2,'0')+' phút';
S.them({id:'th5_dongho',mon:'Toán',lop:[5],bai:'Bài 57',ten:'Cộng số đo thời gian – xem trên đồng hồ',mota:'Chọn thời điểm bắt đầu và khoảng thời gian. Cộng giờ với giờ, phút với phút; số phút từ 60 trở lên thì đổi 60 phút = 1 giờ. Bấm Chạy để kim quay dần đến thời điểm kết thúc.',kt:[620,320],hoatHinh:true,
 tham:{gio:{min:0,max:23,buoc:1,mac:7,ten:'Bắt đầu: giờ'},phut:{min:0,max:59,buoc:1,mac:45,ten:'Bắt đầu: phút'},them_gio:{min:0,max:12,buoc:1,mac:1,ten:'Thời gian: giờ'},them_phut:{min:0,max:59,buoc:1,mac:30,ten:'Thời gian: phút'}},
 ve:(v,st,t,K)=>{const bd=v.gio*60+v.phut,kt=bd+v.them_gio*60+v.them_phut,tong=kt-bd,cur=bd+Math.min(tong,Math.round(t/3*tong));const H=Math.floor(cur/60)%24,M=cur%60,Hk=Math.floor(kt/60),Mk=kt%60;let s='';
  s+=mat(K,120,140,95,v.gio,v.phut)+mat(K,480,140,95,H,M);s+=K.chu(120,262,'Bắt đầu: '+tg(v.gio,v.phut),{c:14,dam:1})+K.chu(480,262,(cur===kt?'Kết thúc: ':'Đang chạy: ')+tg(H,M),{c:14,dam:1,m:cur===kt?'#2e7d32':'#455a64'});
  s+=K.mui(230,140,370,140,'#2e7d32',2.2)+K.chu(300,126,'+ '+v.them_gio+' giờ '+v.them_phut+' phút',{c:13,dam:1,m:'#2e7d32'});
  const ph=v.phut+v.them_phut;s+=K.chu(310,300,tg(v.gio,v.phut)+' + '+v.them_gio+' giờ '+v.them_phut+' phút = '+(v.gio+v.them_gio)+' giờ '+ph+' phút'+(ph>=60?' = '+(v.gio+v.them_gio+1)+' giờ '+(ph-60)+' phút':''),{c:14,dam:1,m:'#1565c0'});
  if(Hk>=24)s+=K.chu(480,24,'(sang ngày hôm sau)',{c:12,m:'#78909c'});return s},
 so:v=>{const kt=v.gio*60+v.phut+v.them_gio*60+v.them_phut;return [['Kết thúc',tg(Math.floor(kt/60)%24,kt%60)],['Tổng thời gian',v.them_gio+' giờ '+v.them_phut+' phút']]}});

/* 19) Biểu đồ hình quạt tròn */
S.them({id:'th5_quat',mon:'Toán',lop:[5],bai:'Bài 64',ten:'Biểu đồ hình quạt tròn',mota:'Đổi tổng số và tỉ số phần trăm của ba nhóm (nhóm thứ tư là phần còn lại). Cả hình tròn là 100%; số lượng của mỗi nhóm = tổng số × tỉ số phần trăm : 100.',kt:[620,300],
 tham:{tong:{min:10,max:10000,buoc:10,mac:200,ten:'Tổng số'},p1:{min:0,max:100,buoc:1,mac:45,ten:'Nhóm 1 (%)'},p2:{min:0,max:100,buoc:1,mac:25,ten:'Nhóm 2 (%)'},p3:{min:0,max:100,buoc:1,mac:20,ten:'Nhóm 3 (%)'}},
 ve:(v,st,t,K)=>{let p=[v.p1,v.p2,v.p3];let du=100;p=p.map(x=>{const y=Math.min(x,du);du-=y;return y});p.push(du);const cx=150,cy=150,R=120;let s='',a=-Math.PI/2;
  const mau=['#42a5f5','#ef5350','#66bb6a','#ffca28'];p.forEach((x,i)=>{if(x<=0)return;const a2=a+x/100*2*Math.PI;s+=x>=100?K.tron(cx,cy,R,{f:mau[i],m:'#fff',w:2}):`<path d="M${cx} ${cy} L${(cx+R*Math.cos(a)).toFixed(1)} ${(cy+R*Math.sin(a)).toFixed(1)} A${R} ${R} 0 ${x>50?1:0} 1 ${(cx+R*Math.cos(a2)).toFixed(1)} ${(cy+R*Math.sin(a2)).toFixed(1)} Z" fill="${mau[i]}" stroke="#fff" stroke-width="2"/>`;
   const am=(a+a2)/2;if(x>=6)s+=K.chu(cx+R*0.62*Math.cos(am),cy+R*0.62*Math.sin(am)+5,x+'%',{c:14,dam:1,m:'#fff'});a=a2});
  p.forEach((x,i)=>{const y=60+i*50;s+=K.hcn(320,y-14,22,18,{f:mau[i],m:'#fff'})+K.chu(352,y,(i<3?'Nhóm '+(i+1):'Còn lại')+': '+x+'% → '+vn(R6(v.tong*x/100)),{a:'start',c:15,dam:1})});
  s+=K.chu(320,270,'Tổng số: '+vn(v.tong)+' (100%)',{a:'start',c:14,m:'#455a64'});return s},
 so:v=>{let du=100;const p=[v.p1,v.p2,v.p3].map(x=>{const y=Math.min(x,du);du-=y;return y});return [['Nhóm 1',vn(R6(v.tong*p[0]/100))],['Nhóm 2',vn(R6(v.tong*p[1]/100))],['Nhóm 3',vn(R6(v.tong*p[2]/100))],['Còn lại',vn(R6(v.tong*du/100))]]}});

/* 20) Gieo xúc xắc – tỉ số số lần xuất hiện */
const xx=(K,x,y,n,u)=>{let s=K.hcn(x,y,u,u,{f:'#fff',m:'#37474f',w:2,r:7});const P={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.22],[.75,.22],[.25,.5],[.75,.5],[.25,.78],[.75,.78]]}[n];P.forEach(([a,b])=>s+=K.tron(x+a*u,y+b*u,u*0.09,{f:n===1?'#e53935':'#263238',m:'none'}));return s};
S.them({id:'th5_xucxac',mon:'Toán',lop:[5],bai:'Bài 65',ten:'Gieo xúc xắc – tỉ số số lần xuất hiện',mota:'Chọn mặt cần theo dõi rồi bấm gieo 1, 10 hoặc 100 lần. Tỉ số của số lần xuất hiện mặt đó so với tổng số lần gieo được ghi dưới dạng phân số; gieo càng nhiều lần, tỉ số càng gần 1/6.',kt:[620,320],
 tham:{mat:{min:1,max:6,buoc:1,mac:6,ten:'Mặt theo dõi (số chấm)'}},trangthai:()=>({dem:[0,0,0,0,0,0],cuoi:[]}),
 nut:[{ten:'Xoá',lam:(v,st)=>{st.dem=[0,0,0,0,0,0];st.cuoi=[]}},{ten:'Gieo 1 lần',lam:(v,st)=>{gieo(st,1)}},{ten:'Gieo 10 lần',lam:(v,st)=>{gieo(st,10)}},{ten:'Gieo 100 lần',lam:(v,st)=>{gieo(st,100)}}],
 ve:(v,st,t,K)=>{const n=st.dem.reduce((a,b)=>a+b,0);let s=K.chu(20,30,'Các lần gieo gần nhất:',{a:'start',c:14});(st.cuoi||[]).slice(-10).forEach((k,i)=>s+=xx(K,20+i*58,44,k,48));
  if(!n)s+=K.chu(310,80,'Bấm nút "Gieo" để bắt đầu',{c:14,m:'#78909c'});
  const mx=Math.max(5,...st.dem),x0=60,y0=290,hh=150;for(let k=1;k<=6;k++){const x=x0+(k-1)*85,h=st.dem[k-1]/mx*hh;s+=K.hcn(x,y0-h,52,h,{f:k===v.mat?'#ffb74d':'#90caf9',m:k===v.mat?'#e65100':'#1e88e5',w:1.4})+K.chu(x+26,y0-h-6,String(st.dem[k-1]),{c:13,dam:1})+K.chu(x+26,y0+18,k+' chấm',{c:12})}
  s+=K.duong(40,y0,580,y0,{m:'#37474f'});s+=K.chu(600,30,'Tổng: '+n+' lần',{a:'end',c:14,dam:1});s+=K.chu(600,54,'Mặt '+v.mat+' chấm: '+st.dem[v.mat-1]+'/'+n,{a:'end',c:15,dam:1,m:'#e65100'});return s},
 so:(v,st)=>{const n=st.dem.reduce((a,b)=>a+b,0);return [['Số lần gieo',String(n)],['Số lần mặt '+v.mat,String(st.dem[v.mat-1])],['Tỉ số',n?st.dem[v.mat-1]+'/'+n:'—']]}});
function gieo(st,k){for(let i=0;i<k;i++){const r=1+Math.floor(Math.random()*6);st.dem[r-1]++;st.cuoi.push(r)}if(st.cuoi.length>20)st.cuoi=st.cuoi.slice(-20)}
})();
;
/* sim_th6.js — MÔ PHỎNG TƯƠNG TÁC TOÁN LỚP 6 (KNTT) – tự biên soạn. Mở bằng TLGV_SIM.mo('<id>', {<tham>:<giá trị>}).
   th6_tiacong · th6_chiadu · th6_luythua · th6_khoi · th6_thanhgo · th6_nhietke · th6_docao · th6_bia · th6_honso · th6_congps
   th6_psdoan · th6_phantram · th6_vuon · th6_doan · th6_tiagoc · th6_gieo */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM;
const gcd=(a,b)=>{a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b){[a,b]=[b,a%b]}return a||1};
const lcm=(a,b)=>a/gcd(a,b)*b;
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));
const ps=(t,m)=>{if(!m)return 'không xác định';if(!t)return '0';const g=gcd(t,m);return g>1&&t?t+'/'+m+' = '+(t/g)+'/'+(m/g):t+'/'+m};
const so=(x,k)=>S.K.so(x,k);
const tron2=x=>Math.round(x*100)/100;
const SUP=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
const NGN=(x1,x2,y,len,m)=>{const d=len?-1:1,h=7,xm=(x1+x2)/2,F=v=>v.toFixed(1);return `<path d="M${F(x1)} ${F(y-d*h)} Q${F(x1)} ${F(y)} ${F(x1+h)} ${F(y)} L${F(xm-h)} ${F(y)} Q${F(xm)} ${F(y)} ${F(xm)} ${F(y+d*h)} Q${F(xm)} ${F(y)} ${F(xm+h)} ${F(y)} L${F(x2-h)} ${F(y)} Q${F(x2)} ${F(y)} ${F(x2)} ${F(y-d*h)}" fill="none" stroke="${m||'#3949ab'}" stroke-width="1.6"/>`};

/* 1) Bài 4 – Cộng, trừ số tự nhiên trên tia số */
S.them({id:'th6_tiacong',mon:'Toán',lop:[6],bai:'Bài 4',ten:'Cộng, trừ số tự nhiên trên tia số',mota:'Mũi tên xanh đi từ gốc O đến a. Phép cộng: đi tiếp sang phải b đơn vị; phép trừ: quay lại sang trái b đơn vị. Điểm đến là kết quả (mũi tên lục). Trong tập ℕ, phép trừ a − b chỉ thực hiện được khi a ≥ b.',kt:[640,240],
 tham:{a:{min:0,max:20,buoc:1,mac:7,ten:'Số a'},b:{min:0,max:20,buoc:1,mac:4,ten:'Số b'},p:{min:0,max:1,buoc:1,mac:0,ten:'Phép tính (0: cộng, 1: trừ)'}},
 ve:(v,st,t,K)=>{const px=x=>40+x*14;let s=K.mui(30,140,628,140,'#000',1.5)+K.chu(40,182,'O',{c:13,ng:1});
  const sp=[v.a,v.p?v.a-v.b:v.a+v.b];for(let x=0;x<=41;x++){s+=K.duong(px(x),134,px(x),146,{w:x%5?0.8:1.4});const db=sp.includes(x),gan=sp.some(y=>y%5!==0&&Math.abs(y-x)===1);if(db||(x%5===0&&!gan))s+=K.chu(px(x),164,String(x),{c:11,dam:db?1:0})}
  if(v.a>0)s+=K.mui(px(0),112,px(v.a),112,'#1e88e5',2.4)+K.chu((px(0)+px(v.a))/2,104,String(v.a),{m:'#1e88e5',dam:1});
  const kq=v.p?v.a-v.b:v.a+v.b;
  if(v.b>0){if(kq>=0)s+=K.mui(px(v.a),78,px(kq),78,'#e53935',2.4);else{s+=K.duong(px(v.a),78,px(0),78,{m:'#e53935',w:2.4})+K.duong(px(0),78,px(kq)>10?px(kq):10,78,{m:'#e53935',w:2.4,d:1})}
   s+=K.chu((px(v.a)+Math.max(px(kq),20))/2,70,(v.p?'− ':'+ ')+v.b,{m:'#e53935',dam:1});s+=K.duong(px(v.a),82,px(v.a),136,{m:'#90a4ae',w:1,d:1})}
  if(kq>=0){if(kq>0)s+=K.mui(px(0),205,px(kq),205,'#2e7d32',2.4);s+=K.duong(px(kq),146,px(kq),200,{m:'#2e7d32',w:1,d:1})+K.chu(px(kq)+(kq>0?0:0),228,'kết quả: '+kq,{m:'#2e7d32',dam:1,c:14})}
  else s+=K.chu(330,215,'Không thực hiện được trong ℕ vì '+v.a+' < '+v.b,{m:'#c62828',dam:1,c:15});
  s+=K.chu(330,30,v.a+(v.p?' − ':' + ')+v.b+(kq>=0?' = '+kq:' : không có số tự nhiên nào'),{c:18,dam:1});return s},
 diem:[{id:'a',vitri:v=>[40+v.a*14,140],keo:(v,st,x)=>{v.a=kep(Math.round((x-40)/14),0,20)}}],
 so:v=>{const kq=v.p?v.a-v.b:v.a+v.b;return [['Phép tính',v.a+(v.p?' − ':' + ')+v.b],['Kết quả',kq>=0?String(kq):'không thực hiện được trong ℕ'],['Số hạng / số bị trừ',String(v.a)],['Số hạng / số trừ',String(v.b)]]}});

/* 2) Bài 5 – Phép chia có dư: xếp đồ vật thành các nhóm */
S.them({id:'th6_chiadu',mon:'Toán',lop:[6],bai:'Bài 5',ten:'Phép chia có dư: xếp đồ vật vào các nhóm',mota:'Xếp a đồ vật thành các nhóm, mỗi nhóm b đồ vật. Số nhóm đầy là thương q, số đồ vật còn thừa (tô đỏ) là số dư r: a = b · q + r với 0 ≤ r < b. Nếu muốn chứa hết mọi đồ vật thì cần q + 1 nhóm khi r > 0.',kt:[640,330],
 tham:{a:{min:1,max:120,buoc:1,mac:47,ten:'Số đồ vật a'},b:{min:1,max:12,buoc:1,mac:6,ten:'Mỗi nhóm b'}},
 ve:(v,st,t,K)=>{const q=Math.floor(v.a/v.b),r=v.a%v.b,rows=q+(r?1:0),bw=v.b*14+16,nb=Math.ceil(rows/10);let s='';
  const X0=Math.max(10,(640-nb*(bw+8))/2);
  for(let i=0;i<rows;i++){const bx=X0+Math.floor(i/10)*(bw+8),by=46+(i%10)*24,full=i<q;s+=K.hcn(bx,by,bw,20,{f:full?'#e3f2fd':'#ffebee',m:full?'#1e88e5':'#e53935',w:1.2,r:4});
   const k=full?v.b:r;for(let j=0;j<k;j++)s+=K.tron(bx+12+j*14,by+10,5,{f:full?'#42a5f5':'#ef5350',m:'none'})}
  s+=K.chu(320,24,v.a+' : '+v.b+' = '+q+(r?' (dư '+r+')':''),{c:18,dam:1});
  s+=K.chu(320,318,'Có '+q+' nhóm đủ '+v.b+' đồ vật'+(r?', còn thừa '+r+' đồ vật':', không thừa đồ vật nào'),{c:14,m:'#37474f'});return s},
 so:v=>{const q=Math.floor(v.a/v.b),r=v.a%v.b;return [['Thương q',String(q)],['Số dư r',String(r)],['Kiểm tra',v.a+' = '+v.b+' · '+q+' + '+r],['Phép chia',r?'có dư':'hết'],['Số nhóm cần để chứa hết',String(q+(r?1:0))]]}});

/* 3) Bài 6 – Lũy thừa: a, a², a³ bằng chấm, ô vuông, khối lập phương */
S.them({id:'th6_luythua',mon:'Toán',lop:[6],bai:'Bài 6',ten:'Lũy thừa: hàng, hình vuông, hình lập phương',mota:'Số mũ n = 1: một hàng a ô; n = 2: hình vuông a × a gồm a² ô (bình phương); n = 3: hình lập phương a × a × a gồm a³ khối nhỏ (lập phương). aⁿ là tích của n thừa số a.',kt:[640,360],
 tham:{a:{min:1,max:10,buoc:1,mac:3,ten:'Cơ số a'},n:{min:1,max:3,buoc:1,mac:2,ten:'Số mũ n'}},
 ve:(v,st,t,K)=>{const a=v.a,n=v.n,u=Math.min(30,Math.floor(220/(a+(n===3?a*0.5:0))));let s='';const X=320-(a*u+(n===3?a*u*0.5:0))/2,Y=320;
  if(n===1){for(let i=0;i<a;i++)s+=K.hcn(X+i*u,200,u,u,{f:'#90caf9',m:'#1565c0',w:1})}
  else if(n===2){for(let i=0;i<a;i++)for(let j=0;j<a;j++)s+=K.hcn(X+i*u,Y-(j+1)*u,u,u,{f:'#a5d6a7',m:'#2e7d32',w:1})}
  else{const dx=u*0.5,dy=u*0.5;for(let k=a-1;k>=0;k--)for(let i=0;i<a;i++)for(let j=0;j<a;j++){if(k>0&&i<a-1&&j<a-1)continue;const x=X+i*u+k*dx,y=Y-j*u-k*dy;
    s+=K.da([[x,y-u],[x+dx,y-u-dy],[x+u+dx,y-u-dy],[x+u,y-u]],{f:'#fff3e0',m:'#6d4c41',w:0.8})+K.da([[x+u,y],[x+u,y-u],[x+u+dx,y-u-dy],[x+u+dx,y-dy]],{f:'#ffcc80',m:'#6d4c41',w:0.8})+K.hcn(x,y-u,u,u,{f:'#ffe0b2',m:'#6d4c41',w:0.8})}}
  const v1=a**n;s+=K.chu(320,30,a+SUP(n)+' = '+Array(n).fill(a).join(' · ')+' = '+v1,{c:18,dam:1});
  s+=K.chu(320,56,n===1?'một hàng '+a+' ô':n===2?'hình vuông '+a+' × '+a+': '+v1+' ô vuông':'hình lập phương '+a+' × '+a+' × '+a+': '+v1+' khối nhỏ',{c:14,m:'#455a64'});return s},
 so:v=>[['Cơ số',String(v.a)],['Số mũ',String(v.n)],['Lũy thừa',v.a+SUP(v.n)+' = '+so(v.a**v.n)],['Cách đọc',v.n===2?v.a+' bình phương':v.n===3?v.a+' lập phương':v.a+' mũ '+v.n]]});

/* 4) Bài 7 – Đếm khối lập phương xếp bậc thang */
S.them({id:'th6_khoi',mon:'Toán',lop:[6],bai:'Bài 7',ten:'Khối ghép từ các khối lập phương',mota:'Đổi số tầng của 4 cột và số lớp xếp theo chiều sâu. Số khối = (số khối mặt trước) · (số lớp) = (h₁ + h₂ + h₃ + h₄) · d. Mỗi khối cạnh c cm có thể tích c³ cm³, nên thể tích cả hình = số khối · c³.',kt:[640,360],
 tham:{h1:{min:0,max:6,buoc:1,mac:4,ten:'Cột 1'},h2:{min:0,max:6,buoc:1,mac:3,ten:'Cột 2'},h3:{min:0,max:6,buoc:1,mac:2,ten:'Cột 3'},h4:{min:0,max:6,buoc:1,mac:1,ten:'Cột 4'},d:{min:1,max:4,buoc:1,mac:2,ten:'Số lớp (chiều sâu)'},c:{min:1,max:5,buoc:1,mac:3,ten:'Cạnh mỗi khối',dv:'cm'}},
 ve:(v,st,t,K)=>{const H=[v.h1,v.h2,v.h3,v.h4],u=40,dx=20,dy=20,X=170,Y=320;let s='';
  for(let k=v.d-1;k>=0;k--)for(let i=0;i<4;i++)for(let j=0;j<H[i];j++){const x=X+i*u+k*dx,y=Y-j*u-k*dy;s+=K.da([[x,y-u],[x+dx,y-u-dy],[x+u+dx,y-u-dy],[x+u,y-u]],{f:'#e3f2fd',m:'#37474f',w:1})+K.da([[x+u,y],[x+u,y-u],[x+u+dx,y-u-dy],[x+u+dx,y-dy]],{f:'#90caf9',m:'#37474f',w:1})+K.hcn(x,y-u,u,u,{f:'#bbdefb',m:'#37474f',w:1})}
  const sum=H.reduce((p,c)=>p+c,0);s+=K.chu(320,26,'Số khối = ('+H.join(' + ')+') · '+v.d+' = '+sum*v.d,{c:16,dam:1});
  H.forEach((h,i)=>{s+=K.chu(X+i*u+u/2,Y+22,String(h),{c:13,m:'#1565c0'})});s+=K.chu(X-20,Y+22,'tầng:',{a:'end',c:12,m:'#1565c0'});return s},
 so:v=>{const sum=v.h1+v.h2+v.h3+v.h4,n=sum*v.d;return [['Khối ở mặt trước',String(sum)],['Số lớp',String(v.d)],['Tổng số khối',String(n)],['Thể tích mỗi khối',v.c+'³ = '+v.c**3+' cm³'],['Thể tích cả hình',so(n*v.c**3)+' cm³']]}});

/* 5) Bài 11 – Cắt hai thanh thành các đoạn bằng nhau (ƯCLN) */
S.them({id:'th6_thanhgo',mon:'Toán',lop:[6],bai:'Bài 11',ten:'Cắt hai thanh thành các đoạn bằng nhau',mota:'Chọn độ dài d của mỗi đoạn. Cả hai thanh cắt vừa hết (không thừa) khi d là ước chung của a và b. Đoạn dài nhất có thể là ƯCLN(a, b). Phần thừa tô đỏ.',kt:[640,300],
 tham:{a:{min:2,max:60,buoc:1,mac:18,ten:'Thanh 1 dài a',dv:'dm'},b:{min:2,max:60,buoc:1,mac:30,ten:'Thanh 2 dài b',dv:'dm'},d:{min:1,max:60,buoc:1,mac:4,ten:'Mỗi đoạn dài d',dv:'dm'}},
 ve:(v,st,t,K)=>{const M=Math.max(v.a,v.b),sc=540/M,X=60;let s='';
  const th=(y,L,nm)=>{let r=K.chu(X-8,y+17,nm,{a:'end',c:13,dam:1});const k=Math.floor(L/v.d),du=L-k*v.d;for(let i=0;i<k;i++)r+=K.hcn(X+i*v.d*sc,y,v.d*sc,24,{f:i%2?'#ffcc80':'#ffe0b2',m:'#6d4c41',w:1});
   if(du>0)r+=K.hcn(X+k*v.d*sc,y,du*sc,24,{f:'#ef9a9a',m:'#c62828',w:1.4});r+=K.chu(X+L*sc/2,y-8,L+' dm: '+k+' đoạn'+(du?', thừa '+du+' dm':' vừa hết'),{c:13,m:du?'#c62828':'#2e7d32',dam:1});return r};
  s+=th(70,v.a,'a')+th(170,v.b,'b');const ok=v.a%v.d===0&&v.b%v.d===0;
  s+=K.chu(320,250,ok?'d = '+v.d+' là ước chung của '+v.a+' và '+v.b:'d = '+v.d+' chưa là ước chung của '+v.a+' và '+v.b,{c:16,dam:1,m:ok?'#2e7d32':'#c62828'});
  s+=K.chu(320,280,'Bấm nút "Đoạn dài nhất" để kiểm tra ƯCLN',{c:12,m:'#607d8b'});return s},
 nut:[{ten:'Đoạn dài nhất',lam:v=>{v.d=gcd(v.a,v.b)}}],
 so:v=>{const uc=[];for(let i=1;i<=Math.min(v.a,v.b);i++)if(v.a%i===0&&v.b%i===0)uc.push(i);return [['a : d',v.a%v.d?'dư '+(v.a%v.d):String(v.a/v.d)],['b : d',v.b%v.d?'dư '+(v.b%v.d):String(v.b/v.d)],['ƯC(a, b)','{'+uc.join('; ')+'}'],['ƯCLN(a, b)',String(gcd(v.a,v.b))]]}});

/* 6) Bài 13–14 – Nhiệt kế: nhiệt độ tăng, giảm */
S.them({id:'th6_nhietke',mon:'Toán',lop:[6],bai:'Bài 14',ten:'Nhiệt độ tăng, giảm trên nhiệt kế',mota:'Nhiệt độ ban đầu t (có thể âm). Tăng d °C (d > 0) thì cột chất lỏng dâng lên, giảm (d < 0) thì hạ xuống. Bấm Chạy để xem cột thay đổi: nhiệt độ mới = t + d.',kt:[600,400],hoatHinh:true,
 tham:{t0:{min:-30,max:40,buoc:1,mac:-3,ten:'Nhiệt độ ban đầu t',dv:'°C'},d:{min:-30,max:30,buoc:1,mac:-5,ten:'Thay đổi d',dv:'°C'}},
 trangthai:()=>({p:0}),buoc:(v,st,dt)=>{st.p=Math.min(1,st.p+dt*0.5)},
 ve:(v,st,t,K)=>{const lo=-60,hi=70,y=x=>350-(x-lo)*300/(hi-lo),cx=240;let s=K.hcn(cx-12,30,24,330,{f:'#fff',m:'#455a64',w:1.6,r:12})+K.tron(cx,372,20,{f:'#e53935',m:'#455a64'});
  for(let x=lo;x<=hi;x+=5){const big=x%10===0;s+=K.duong(cx-12,y(x),cx-12-(big?12:6),y(x),{w:big?1.2:0.7});if(big)s+=K.chu(cx-30,y(x)+4,K.so(x),{a:'end',c:11})}
  s+=K.duong(cx-40,y(0),cx+300,y(0),{m:'#1e88e5',w:1,d:1})+K.chu(cx+304,y(0)+4,'0 °C',{a:'start',c:12,m:'#1e88e5'});
  const cur=v.t0+v.d*st.p;s+=K.hcn(cx-6,y(cur),12,360-y(cur),{f:'#e53935',m:'none'});
  s+=K.duong(cx+14,y(v.t0),cx+80,y(v.t0),{m:'#6d4c41',w:1.2,d:1})+K.chu(cx+84,y(v.t0)+4,'ban đầu: '+K.so(v.t0)+' °C',{a:'start',c:13,m:'#6d4c41'});
  if(v.d!==0)s+=K.mui(cx+200,y(v.t0),cx+200,y(v.t0+v.d),v.d>0?'#e53935':'#1e88e5',2.2)+K.chu(cx+210,(y(v.t0)+y(v.t0+v.d))/2+4,(v.d>0?'tăng ':'giảm ')+Math.abs(v.d)+' °C',{a:'start',c:13,dam:1,m:v.d>0?'#e53935':'#1e88e5'});
  s+=K.chu(430,40,st.p>=1?'Nhiệt độ mới: '+K.so(v.t0)+(v.d<0?' + ('+K.so(v.d)+')':' + '+K.so(v.d))+' = '+K.so(v.t0+v.d)+' °C':'Bấm Chạy để xem nhiệt độ mới',{c:15,dam:1});return s},
 nut:[{ten:'Về ban đầu',lam:(v,st)=>{st.p=0}},{ten:'Xem kết quả',lam:(v,st)=>{st.p=1}}],
 khiDoi:(v,st)=>{st.p=0},
 so:(v,st)=>[['Ban đầu',K_(v.t0)+' °C'],['Thay đổi',(v.d>=0?'tăng ':'giảm ')+Math.abs(v.d)+' °C'],['Đang chỉ',K_(Math.round(v.t0+v.d*st.p))+' °C'],['Nhiệt độ mới',K_(v.t0+v.d)+' °C']]});
function K_(x){return S.K.so(x)}

/* 7) Bài 13–14 – Độ cao so với mực nước biển */
S.them({id:'th6_docao',mon:'Toán',lop:[6],bai:'Bài 14',ten:'Độ cao so với mực nước biển',mota:'Mực nước biển có độ cao 0 m; trên mặt nước độ cao dương, dưới mặt nước độ cao âm. Vật ở độ cao h, đi lên (d > 0) hoặc lặn xuống (d < 0) thì độ cao mới là h + d.',kt:[600,400],hoatHinh:true,
 tham:{h:{min:-200,max:200,buoc:5,mac:-60,ten:'Độ cao ban đầu h',dv:'m'},d:{min:-200,max:200,buoc:5,mac:-45,ten:'Thay đổi d',dv:'m'}},
 trangthai:()=>({p:0}),buoc:(v,st,dt)=>{st.p=Math.min(1,st.p+dt*0.5)},
 ve:(v,st,t,K)=>{const y=x=>210-x*0.42,X=110;let s=K.hcn(0,y(0),600,400-y(0),{f:'#bbdefb',m:'none'})+K.duong(0,y(0),600,y(0),{m:'#1565c0',w:1.6})+K.chu(590,y(0)-6,'mực nước biển (0 m)',{a:'end',c:12,m:'#1565c0'});
  s+=K.mui(X,395,X,8,'#000',1.4);for(let x=-400;x<=400;x+=50){if(y(x)<10||y(x)>395)continue;s+=K.duong(X-6,y(x),X+6,y(x),{w:1.2})+K.chu(X-10,y(x)+4,K.so(x)+' m',{a:'end',c:11})}
  const cur=v.h+v.d*st.p,cy=y(cur),cx=220;
  s+=`<ellipse cx="${cx}" cy="${cy.toFixed(1)}" rx="44" ry="13" fill="${cur<0?'#ffb300':'#90a4ae'}" stroke="#37474f" stroke-width="1.4"/>`+K.hcn(cx-10,cy-24,20,12,{f:cur<0?'#ffb300':'#90a4ae',m:'#37474f',w:1.2});
  s+=K.duong(X,cy,cx-46,cy,{m:'#6d4c41',w:1,d:1});
  s+=K.duong(cx+50,y(v.h),cx+120,y(v.h),{m:'#6d4c41',w:1,d:1})+K.chu(cx+124,y(v.h)+4,'ban đầu: '+K.so(v.h)+' m',{a:'start',c:12,m:'#6d4c41'});
  if(v.d)s+=K.mui(cx+200,y(v.h),cx+200,y(v.h+v.d),v.d>0?'#2e7d32':'#c62828',2.2)+K.chu(cx+208,(y(v.h)+y(v.h+v.d))/2+4,(v.d>0?'lên ':'xuống ')+Math.abs(v.d)+' m',{a:'start',c:12,dam:1,m:v.d>0?'#2e7d32':'#c62828'});
  s+=K.chu(440,24,st.p>=1?'Độ cao mới: '+K.so(v.h)+(v.d<0?' + ('+K.so(v.d)+')':' + '+K.so(v.d))+' = '+K.so(v.h+v.d)+' m':'Bấm Chạy để di chuyển',{c:15,dam:1});return s},
 nut:[{ten:'Về ban đầu',lam:(v,st)=>{st.p=0}},{ten:'Xem kết quả',lam:(v,st)=>{st.p=1}}],
 khiDoi:(v,st)=>{st.p=0},
 so:(v,st)=>[['Ban đầu',K_(v.h)+' m'],['Thay đổi',(v.d>=0?'lên ':'xuống ')+Math.abs(v.d)+' m'],['Độ cao mới',K_(v.h+v.d)+' m'],['Vị trí',v.h+v.d>0?'trên mực nước biển':v.h+v.d<0?'dưới mực nước biển':'đúng mực nước biển']]});

/* 8) Bài 16 – Bắn bia có điểm âm */
const BIA=[10,7,3,-1,-3];
S.them({id:'th6_bia',mon:'Toán',lop:[6],bai:'Bài 16',ten:'Tính điểm bắn bia (có điểm âm)',mota:'Mỗi vòng có một số điểm, hai vòng ngoài là điểm âm. Tổng điểm = Σ (điểm của vòng · số lần trúng vòng đó). Tích của số âm với số dương là số âm.',kt:[640,360],
 tham:{n0:{min:0,max:5,buoc:1,mac:1,ten:'Trúng vòng 10 điểm'},n1:{min:0,max:5,buoc:1,mac:2,ten:'Trúng vòng 7 điểm'},n2:{min:0,max:5,buoc:1,mac:0,ten:'Trúng vòng 3 điểm'},n3:{min:0,max:5,buoc:1,mac:1,ten:'Trúng vòng −1 điểm'},n4:{min:0,max:5,buoc:1,mac:1,ten:'Trúng vòng −3 điểm'}},
 ve:(v,st,t,K)=>{const cx=170,cy=190,Rm=150,N=[v.n0,v.n1,v.n2,v.n3,v.n4];let s='';
  for(let i=4;i>=0;i--)s+=K.tron(cx,cy,Rm*(i+1)/5,{f:i%2?'#fff':'#ef9a9a',m:'#b71c1c',w:1.4});
  for(let i=0;i<5;i++)s+=K.chu(cx,cy-Rm*(i+0.5)/5+5,K.so(BIA[i]),{c:13,dam:1});
  N.forEach((n,i)=>{for(let j=0;j<n;j++){const r=Rm*(i+0.5)/5,a=(40+j*62+i*23)*Math.PI/180;s+=K.tron(cx+r*Math.cos(a),cy+r*Math.sin(a),5,{f:'#263238',m:'#fff',w:1})}});
  let tong=0,y=70;s+=K.chu(470,40,'Tính điểm',{c:16,dam:1});
  N.forEach((n,i)=>{tong+=n*BIA[i];s+=K.chu(380,y,K.so(BIA[i])+' · '+n+' = '+K.so(BIA[i]*n),{a:'start',c:15});y+=30});
  s+=K.duong(380,y-14,580,y-14,{w:1})+K.chu(380,y+10,'Tổng điểm: '+K.so(tong),{a:'start',c:17,dam:1,m:tong<0?'#c62828':'#2e7d32'});return s},
 so:v=>{const N=[v.n0,v.n1,v.n2,v.n3,v.n4];const t=N.reduce((p,n,i)=>p+n*BIA[i],0);return [['Số lần bắn trúng',String(N.reduce((p,c)=>p+c,0))],['Điểm cộng',K_(N.slice(0,3).reduce((p,n,i)=>p+n*BIA[i],0))],['Điểm trừ',K_(N[3]*-1+N[4]*-3)],['Tổng điểm',K_(t)]]}});

/* 9) Bài 24 – Hỗn số trên hình tròn */
S.them({id:'th6_honso',mon:'Toán',lop:[6],bai:'Bài 24',ten:'Phân số lớn hơn 1 và hỗn số',mota:'Mỗi hình tròn là 1 đơn vị, chia b phần bằng nhau; tô a phần. Số hình tròn tô kín là phần nguyên q, số phần lẻ r là tử của phần phân số: a/b = q r/b (q là thương, r là số dư của a : b).',kt:[640,330],
 tham:{a:{min:1,max:40,buoc:1,mac:11,ten:'Tử số a'},b:{min:2,max:8,buoc:1,mac:4,ten:'Mẫu số b'}},
 ve:(v,st,t,K)=>{const n=Math.ceil(v.a/v.b),r0=n<=4?56:n<=8?40:28,per=Math.min(n,Math.floor(600/(2*r0+14))),q=Math.floor(v.a/v.b),r=v.a%v.b;let s='';
  for(let k=0;k<n;k++){const cx=40+r0+(k%per)*(2*r0+14),cy=90+r0+Math.floor(k/per)*(2*r0+14);for(let j=0;j<v.b;j++){const a1=-Math.PI/2+j*2*Math.PI/v.b,a2=a1+2*Math.PI/v.b,on=k*v.b+j<v.a;
    s+=`<path d="M${cx} ${cy} L${(cx+r0*Math.cos(a1)).toFixed(1)} ${(cy+r0*Math.sin(a1)).toFixed(1)} A${r0} ${r0} 0 0 1 ${(cx+r0*Math.cos(a2)).toFixed(1)} ${(cy+r0*Math.sin(a2)).toFixed(1)} Z" fill="${on?(k<q?'#64b5f6':'#ffb74d'):'#fff'}" stroke="#37474f" stroke-width="1.2"/>`}}
  s+=K.chu(320,30,v.a+'/'+v.b+(r?(q?' = '+q+' '+r+'/'+v.b:''):' = '+q),{c:20,dam:1});
  s+=K.chu(320,60,q+' hình tô kín (phần nguyên)'+(r?' và '+r+'/'+v.b+' hình (phần phân số)':''),{c:13,m:'#455a64'});return s},
 so:v=>{const q=Math.floor(v.a/v.b),r=v.a%v.b;return [['Phép chia',v.a+' : '+v.b+' = '+q+' (dư '+r+')'],['Phần nguyên',String(q)],['Phần phân số',r?r+'/'+v.b:'0'],['Hỗn số',v.a<v.b?'phân số nhỏ hơn 1':r?q+' '+r+'/'+v.b:'số tự nhiên '+q]]}});

/* 10) Bài 25 – Cộng, trừ phân số trên băng giấy */
S.them({id:'th6_congps',mon:'Toán',lop:[6],bai:'Bài 25',ten:'Cộng, trừ phân số bằng băng giấy',mota:'Hai băng giấy dài bằng nhau (1 đơn vị) tô a/b và c/d. Chia lại cả hai theo mẫu chung (BCNN của b và d) rồi ghép (cộng) hoặc bớt (trừ) các phần: cộng/trừ tử, giữ mẫu chung.',kt:[640,360],
 tham:{a:{min:0,max:12,buoc:1,mac:1,ten:'a'},b:{min:1,max:12,buoc:1,mac:3,ten:'b'},c:{min:0,max:12,buoc:1,mac:1,ten:'c'},d:{min:1,max:12,buoc:1,mac:4,ten:'d'},p:{min:0,max:1,buoc:1,mac:0,ten:'Phép tính (0: +, 1: −)'}},
 ve:(v,st,t,K)=>{const M=lcm(v.b,v.d),x1=v.a*M/v.b,x2=v.c*M/v.d,kq=v.p?x1-x2:x1+x2,DV=Math.max(1,Math.ceil(Math.max(x1,x2,kq)/M)),W=440/DV,X=150;let s='';
  const bang=(y,t,m,mau,lab,luoi)=>{let r=K.chu(X-12,y+18,lab,{a:'end',c:15,dam:1});for(let u=0;u<DV;u++)r+=K.hcn(X+u*W,y,W,26,{f:'#fff',m:'#37474f',w:1.4});r+=K.hcn(X,y,Math.min(t/m,DV)*W,26,{f:mau,m:'none'});
   if(luoi&&m*DV<=72)for(let i=1;i<m*DV;i++)r+=K.duong(X+i*W/m,y,X+i*W/m,y+26,{m:'#78909c',w:0.6});for(let u=0;u<DV;u++)r+=K.hcn(X+u*W,y,W,26,{f:'none',m:'#37474f',w:1.4});return r};
  s+=bang(40,v.a,v.b,'#90caf9',v.a+'/'+v.b,1)+bang(100,v.c,v.d,'#ffcc80',v.c+'/'+v.d,1);
  s+=bang(170,x1,M,'#90caf9',v.a+'/'+v.b+' = '+x1+'/'+M,1)+bang(220,x2,M,'#ffcc80',v.c+'/'+v.d+' = '+x2+'/'+M,1);
  if(kq>=0){s+=bang(290,kq,M,'#a5d6a7',(v.p?'Hiệu':'Tổng'),1)}else s+=K.chu(320,310,'Phép trừ cho kết quả âm: '+v.a+'/'+v.b+' < '+v.c+'/'+v.d,{c:14,m:'#c62828',dam:1});
  s+=K.chu(320,20,v.a+'/'+v.b+(v.p?' − ':' + ')+v.c+'/'+v.d+' = '+x1+'/'+M+(v.p?' − ':' + ')+x2+'/'+M+' = '+(kq>=0?ps(kq,M):'−'+ps(-kq,M)),{c:15,dam:1});return s},
 so:v=>{const M=lcm(v.b,v.d),x1=v.a*M/v.b,x2=v.c*M/v.d,kq=v.p?x1-x2:x1+x2;return [['Mẫu chung',String(M)],['Quy đồng',x1+'/'+M+' và '+x2+'/'+M],['Kết quả',(kq<0?'−':'')+ps(Math.abs(kq),M)]]}});

/* 11) Bài 27 – Phân số của một số, tìm một số biết giá trị phân số của nó */
S.them({id:'th6_psdoan',mon:'Toán',lop:[6],bai:'Bài 27',ten:'Hai bài toán về phân số (sơ đồ đoạn thẳng)',mota:'Kiểu 0: biết cả đoạn T, tìm m/n của T: chia T thành n phần, lấy m phần: T · m/n. Kiểu 1: biết m/n của một số bằng T, tìm số đó: m phần ứng với T nên số đó là T : m/n.',kt:[640,300],
 tham:{T:{min:1,max:1000,buoc:1,mac:120,ten:'Giá trị đã biết T'},m:{min:1,max:12,buoc:1,mac:2,ten:'Tử m'},n:{min:1,max:12,buoc:1,mac:3,ten:'Mẫu n'},kieu:{min:0,max:1,buoc:1,mac:0,ten:'Kiểu (0: tìm m/n của T, 1: tìm số biết m/n của nó = T)'}},
 ve:(v,st,t,K)=>{const n=v.n,m=v.m,X=60,W=520,u=W/Math.max(n,m),ca=v.kieu?v.T*n/m:v.T,phan=v.kieu?v.T:v.T*m/n;let s='';
  for(let i=0;i<Math.max(n,m);i++)s+=K.hcn(X+i*u,120,u,30,{f:i<m?'#90caf9':'#fff',m:i<n?'#37474f':'#c62828',w:1.2});
  s+=NGN(X,X+n*u,108,true,'#3949ab')+K.chu(X+n*u/2,78,'cả đoạn ('+n+'/'+n+'): '+K.so(tron2(ca),2),{c:15,dam:1,m:v.kieu?'#2e7d32':'#3949ab'});
  s+=NGN(X,X+m*u,162,false,'#c62828')+K.chu(X+m*u/2,192,m+'/'+n+': '+K.so(tron2(phan),2),{c:15,dam:1,m:v.kieu?'#c62828':'#2e7d32'});
  s+=K.chu(320,240,'Mỗi phần: '+K.so(tron2(ca/n),2),{c:14,m:'#455a64'});
  s+=K.chu(320,30,v.kieu?'Số cần tìm = '+K.so(v.T)+' : '+m+'/'+n+' = '+K.so(tron2(ca),2):m+'/'+n+' của '+K.so(v.T)+' = '+K.so(v.T)+' · '+m+'/'+n+' = '+K.so(tron2(phan),2),{c:17,dam:1});
  if(m>n)s+=K.chu(320,272,'m > n: phân số lớn hơn 1 nên phần lấy dài hơn cả đoạn',{c:12,m:'#c62828'});return s},
 so:v=>{const ca=v.kieu?v.T*v.n/v.m:v.T,phan=v.kieu?v.T:v.T*v.m/v.n;return [['Cả đoạn',S.K.so(tron2(ca),2)],['Một phần',S.K.so(tron2(ca/v.n),2)],[v.m+'/'+v.n+' của cả đoạn',S.K.so(tron2(phan),2)]]}});

/* 12) Bài 31 – Tỉ số phần trăm trên lưới 100 ô */
S.them({id:'th6_phantram',mon:'Toán',lop:[6],bai:'Bài 31',ten:'Tỉ số phần trăm trên lưới 100 ô',mota:'Cả lưới 100 ô ứng với 100% của số T. Tô p ô ứng với p%. Giá trị p% của T bằng T · p/100.',kt:[640,360],
 tham:{p:{min:0,max:100,buoc:1,mac:25,ten:'Tỉ số phần trăm p',dv:'%'},T:{min:0,max:2000,buoc:10,mac:240,ten:'Số T'}},
 ve:(v,st,t,K)=>{let s='';const c=28,X=30,Y=40;for(let k=0;k<100;k++){const i=k%10,j=Math.floor(k/10);s+=K.hcn(X+i*c,Y+j*c,c,c,{f:k<v.p?'#ffb74d':'#fff',m:'#90a4ae',w:0.8})}s+=K.hcn(X,Y,10*c,10*c,{m:'#37474f',w:1.6});
  const g=v.T*v.p/100;s+=K.chu(470,80,v.p+'% của '+K.so(v.T),{c:18,dam:1})+K.chu(470,120,'= '+K.so(v.T)+' · '+v.p+'/100',{c:16})+K.chu(470,160,'= '+K.so(tron2(g),2),{c:20,dam:1,m:'#e65100'});
  s+=K.chu(470,220,'Mỗi ô (1%) ứng với '+K.so(tron2(v.T/100),2),{c:13,m:'#455a64'})+K.chu(470,250,'Tô '+v.p+' ô / 100 ô',{c:13,m:'#455a64'});return s},
 so:v=>[['p%',v.p+'%'],['1% của T',S.K.so(tron2(v.T/100),2)],['p% của T',S.K.so(tron2(v.T*v.p/100),2)]]});

/* 13) Bài 20 – Mảnh vườn có lối đi */
S.them({id:'th6_vuon',mon:'Toán',lop:[6],bai:'Bài 20',ten:'Diện tích mảnh vườn có lối đi',mota:'Mảnh vườn hình chữ nhật dài a, rộng b. Lối đi rộng w: kiểu 0 – lối đi viền quanh sát bốn cạnh, phần trồng cây là (a − 2w)(b − 2w); kiểu 1 – hai lối đi chữ thập qua giữa vườn, phần trồng cây là (a − w)(b − w).',kt:[640,380],
 tham:{a:{min:6,max:40,buoc:1,mac:25,ten:'Chiều dài a',dv:'m'},b:{min:4,max:30,buoc:1,mac:15,ten:'Chiều rộng b',dv:'m'},w:{min:1,max:3,buoc:1,mac:1,ten:'Lối đi rộng w',dv:'m'},kieu:{min:0,max:1,buoc:1,mac:1,ten:'Kiểu (0: viền, 1: chữ thập)'}},
 ve:(v,st,t,K)=>{const sc=Math.min(400/v.a,260/v.b),X=40,Y=60,A=v.a*sc,B=v.b*sc,w=v.w*sc;let s=K.hcn(X,Y,A,B,{f:'#d7ccc8',m:'#37474f',w:1.6});
  if(v.kieu===0){if(v.a>2*v.w&&v.b>2*v.w)s+=K.hcn(X+w,Y+w,A-2*w,B-2*w,{f:'#a5d6a7',m:'#2e7d32',w:1})}
  else{const xm=X+A/2-w/2,ym=Y+B/2-w/2;[[X,Y,xm-X,ym-Y],[xm+w,Y,X+A-xm-w,ym-Y],[X,ym+w,xm-X,Y+B-ym-w],[xm+w,ym+w,X+A-xm-w,Y+B-ym-w]].forEach(r=>{s+=K.hcn(r[0],r[1],r[2],r[3],{f:'#a5d6a7',m:'#2e7d32',w:1})})}
  s+=K.chu(X+A/2,Y-10,v.a+' m',{c:14,dam:1})+K.chu(X-8,Y+B/2+4,v.b+' m',{a:'end',c:14,dam:1});
  const tr=v.kieu===0?Math.max(0,v.a-2*v.w)*Math.max(0,v.b-2*v.w):(v.a-v.w)*(v.b-v.w);
  s+=K.chu(560,90,'Cả vườn: '+v.a*v.b+' m²',{c:14})+K.chu(560,120,'Trồng cây: '+tr+' m²',{c:15,dam:1,m:'#2e7d32'})+K.chu(560,150,'Lối đi: '+(v.a*v.b-tr)+' m²',{c:14,m:'#6d4c41'});return s},
 so:v=>{const tr=v.kieu===0?Math.max(0,v.a-2*v.w)*Math.max(0,v.b-2*v.w):(v.a-v.w)*(v.b-v.w);return [['Diện tích vườn',v.a*v.b+' m²'],['Phần trồng cây',(v.kieu===0?'('+v.a+' − '+2*v.w+') · ('+v.b+' − '+2*v.w+')':'('+v.a+' − '+v.w+') · ('+v.b+' − '+v.w+')')+' = '+tr+' m²'],['Lối đi',(v.a*v.b-tr)+' m²'],['Chu vi vườn',2*(v.a+v.b)+' m']]}});

/* 14) Bài 34–35 – Đoạn thẳng, điểm nằm giữa, trung điểm */
S.them({id:'th6_doan',mon:'Toán',lop:[6],bai:'Bài 35',ten:'Điểm nằm giữa và trung điểm của đoạn thẳng',mota:'Kéo điểm M trên đoạn thẳng AB (hoặc đổi AM). Khi M nằm giữa A và B thì AM + MB = AB. M là trung điểm của AB khi M nằm giữa A, B và AM = MB = AB : 2.',kt:[640,260],
 tham:{ab:{min:2,max:20,buoc:1,mac:10,ten:'Độ dài AB',dv:'cm'},am:{min:0,max:20,buoc:0.5,mac:3,ten:'Độ dài AM',dv:'cm'}},
 ve:(v,st,t,K)=>{const am=Math.min(v.am,v.ab),u=500/v.ab,X=70,Y=120,xM=X+am*u;let s=K.duong(X,Y,X+v.ab*u,Y,{w:2.4});
  s+=K.tron(X,Y,5,{f:'#000'})+K.tron(X+v.ab*u,Y,5,{f:'#000'})+K.chu(X,Y-14,'A',{c:16,ng:1,dam:1})+K.chu(X+v.ab*u,Y-14,'B',{c:16,ng:1,dam:1});
  s+=K.tron(xM,Y,6,{f:'#e53935',m:'#e53935'})+K.chu(xM,Y+28,'M',{c:16,ng:1,dam:1,m:'#e53935'});
  s+=NGN(X,xM,Y-34,true,'#1e88e5')+K.chu((X+xM)/2,Y-48,'AM = '+K.so(am,1)+' cm',{c:13,m:'#1e88e5'});
  s+=NGN(xM,X+v.ab*u,Y+40,false,'#ef6c00')+K.chu((xM+X+v.ab*u)/2,Y+64,'MB = '+K.so(v.ab-am,1)+' cm',{c:13,m:'#ef6c00'});
  for(let i=0;i<=v.ab;i++)s+=K.duong(X+i*u,Y+90,X+i*u,Y+(i%5?98:104),{w:1})+(i%5===0||v.ab<=12?K.chu(X+i*u,Y+118,String(i),{c:11}):'');s+=K.duong(X,Y+90,X+v.ab*u,Y+90,{w:1});
  const td=Math.abs(am*2-v.ab)<1e-9;s+=K.chu(320,28,td?'M là trung điểm của AB: AM = MB = '+K.so(am,1)+' cm':'AM + MB = '+K.so(am,1)+' + '+K.so(v.ab-am,1)+' = '+v.ab+' cm',{c:16,dam:1,m:td?'#2e7d32':'#000'});return s},
 diem:[{id:'M',vitri:v=>[70+Math.min(v.am,v.ab)*500/v.ab,120],keo:(v,st,x)=>{v.am=kep(Math.round((x-70)/(500/v.ab)*2)/2,0,v.ab)}}],
 nut:[{ten:'Đặt M là trung điểm',lam:v=>{v.am=v.ab/2}}],
 so:v=>{const am=Math.min(v.am,v.ab);return [['AB',v.ab+' cm'],['AM',S.K.so(am,1)+' cm'],['MB',S.K.so(v.ab-am,1)+' cm'],['M là trung điểm?',Math.abs(am*2-v.ab)<1e-9?'Có':'Không']]}});

/* 15) Bài 36 – Đếm góc tạo bởi n tia chung gốc */
const TG=['x','y','z','t','m','n','p','q'];
S.them({id:'th6_tiagoc',mon:'Toán',lop:[6],bai:'Bài 36',ten:'Đếm số góc tạo bởi các tia chung gốc',mota:'Mỗi góc được tạo bởi hai tia chung gốc O. Với n tia (không có hai tia nào đối nhau), mỗi tia tạo với n − 1 tia còn lại n − 1 góc, mỗi góc được đếm hai lần, nên có n(n − 1) : 2 góc. Bấm Chạy để lần lượt tô từng góc.',kt:[640,340],hoatHinh:true,
 tham:{n:{min:2,max:8,buoc:1,mac:4,ten:'Số tia n'}},
 ve:(v,st,t,K)=>{const n=v.n,O=[230,300],Rr=200,span=Math.min(160,40+n*16),ang=i=>(10+i*span/(n-1))*Math.PI/180;const P=[];let s='';
  for(let i=0;i<n;i++){const a=ang(i);P.push(a);}
  const ds=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ds.push([i,j]);const k=Math.floor(t*1.2)%ds.length,[i0,j0]=ds[k];
  if(t>0){const r=60,a1=P[i0],a2=P[j0];s+=`<path d="M${O[0]} ${O[1]} L${(O[0]+r*Math.cos(a1)).toFixed(1)} ${(O[1]-r*Math.sin(a1)).toFixed(1)} A${r} ${r} 0 0 0 ${(O[0]+r*Math.cos(a2)).toFixed(1)} ${(O[1]-r*Math.sin(a2)).toFixed(1)} Z" fill="#ffcc80" stroke="#ef6c00" stroke-width="1.4"/>`}
  P.forEach((a,i)=>{const on=t>0&&(i===i0||i===j0);s+=K.duong(O[0],O[1],O[0]+Rr*Math.cos(a),O[1]-Rr*Math.sin(a),{w:on?2.6:1.4,m:on?'#ef6c00':'#000'})+K.chu(O[0]+(Rr+16)*Math.cos(a),O[1]-(Rr+16)*Math.sin(a)+5,TG[i],{c:16,ng:1})});
  s+=K.tron(O[0],O[1],3,{f:'#000'})+K.chu(O[0]-10,O[1]+18,'O',{c:16,ng:1});
  s+=K.chu(500,40,'Số góc: '+n+' · '+(n-1)+' : 2 = '+n*(n-1)/2,{c:16,dam:1});if(t>0)s+=K.chu(500,72,'Góc '+(k+1)+': '+TG[i0]+'O'+TG[j0],{c:15,m:'#ef6c00',dam:1});
  let y=110;const per=Math.ceil(ds.length/2);ds.forEach((d,i)=>{if(i<14)s+=K.chu(i<7?470:560,y+(i%7)*24,TG[d[0]]+'O'+TG[d[1]],{c:13,m:i===k&&t>0?'#ef6c00':'#455a64'})});if(ds.length>14)s+=K.chu(515,y+7*24,'… (còn '+(ds.length-14)+' góc)',{c:12,m:'#455a64'});return s},
 so:v=>[['Số tia',String(v.n)],['Số góc',v.n+' · '+(v.n-1)+' : 2 = '+v.n*(v.n-1)/2]]});

/* 16) Bài 42–43 – Gieo đồng xu / xúc xắc, xác suất thực nghiệm */
S.them({id:'th6_gieo',mon:'Toán',lop:[6],bai:'Bài 43',ten:'Gieo đồng xu, xúc xắc – xác suất thực nghiệm',mota:'Bấm nút để gieo. Xác suất thực nghiệm của một sự kiện = (số lần sự kiện xảy ra) : (tổng số lần gieo). Gieo càng nhiều lần, xác suất thực nghiệm càng gần 1/2 (đồng xu) hoặc 1/6 (mỗi mặt xúc xắc).',kt:[640,360],
 tham:{loai:{min:0,max:1,buoc:1,mac:0,ten:'Vật gieo (0: đồng xu, 1: xúc xắc)'},n:{min:10,max:200,buoc:10,mac:20,ten:'Số lần gieo mỗi lượt'}},
 trangthai:()=>({c:[0,0,0,0,0,0],tong:0,cuoi:-1}),
 khiDoi:(v,st)=>{st.c=[0,0,0,0,0,0];st.tong=0;st.cuoi=-1},
 ve:(v,st,t,K)=>{const m=v.loai?6:2,lab=v.loai?['1','2','3','4','5','6']:['Ngửa (N)','Sấp (S)'];let s='';const X=250,W=360,bw=W/m,mx=Math.max(5,...st.c.slice(0,m));
  if(v.loai){s+=K.hcn(60,90,110,110,{f:'#fff',m:'#37474f',w:2,r:14});if(st.cuoi>=0){const D={0:[[0,0]],1:[[-1,-1],[1,1]],2:[[-1,-1],[0,0],[1,1]],3:[[-1,-1],[1,-1],[-1,1],[1,1]],4:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[st.cuoi];D.forEach(d=>{s+=K.tron(115+d[0]*30,145+d[1]*30,9,{f:'#263238',m:'none'})})}}
  else{s+=K.tron(115,145,55,{f:'#ffe082',m:'#f9a825',w:3});if(st.cuoi>=0)s+=K.chu(115,155,st.cuoi===0?'N':'S',{c:34,dam:1,m:'#6d4c41'})}
  s+=K.chu(115,230,st.cuoi<0?'Chưa gieo':'Lần cuối: '+lab[st.cuoi],{c:14});
  for(let i=0;i<m;i++){const h=st.c[i]/mx*200;s+=K.hcn(X+i*bw+bw*0.15,280-h,bw*0.7,h,{f:'#64b5f6',m:'#1565c0',w:1})+K.chu(X+i*bw+bw/2,300,lab[i],{c:12})+K.chu(X+i*bw+bw/2,274-h,String(st.c[i]),{c:12,dam:1})}
  s+=K.duong(X,280,X+W,280,{w:1.4});s+=K.chu(320,30,'Tổng số lần gieo: '+st.tong,{c:17,dam:1});
  if(st.tong)s+=K.chu(320,336,(v.loai?'Mặt 6 chấm: ':'Mặt ngửa: ')+st.c[v.loai?5:0]+'/'+st.tong+' ≈ '+S.K.so(tron2(st.c[v.loai?5:0]/st.tong),2),{c:14,m:'#2e7d32',dam:1});return s},
 nut:[{ten:'Gieo 1 lần',lam:(v,st)=>{const m=v.loai?6:2,r=Math.floor(Math.random()*m);st.c[r]++;st.tong++;st.cuoi=r}},
  {ten:'Gieo một lượt (n lần)',lam:(v,st)=>{const m=v.loai?6:2;for(let i=0;i<v.n;i++){const r=Math.floor(Math.random()*m);st.c[r]++;st.tong++;st.cuoi=r}}},
  {ten:'Làm lại',lam:(v,st)=>{st.c=[0,0,0,0,0,0];st.tong=0;st.cuoi=-1}}],
 so:(v,st)=>{const m=v.loai?6:2,lab=v.loai?['1','2','3','4','5','6']:['ngửa','sấp'];return [['Tổng số lần gieo',String(st.tong)]].concat(lab.slice(0,m).map((l,i)=>[(v.loai?'Mặt ':'Mặt ')+l,st.c[i]+(st.tong?' lần ('+st.c[i]+'/'+st.tong+')':' lần')]))}});
})();
;
