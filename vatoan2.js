/* vatoan2.js – vá đợt 2 Toán: bộ vẽ xúc xắc 3 mặt, que tính, trồng cây thành hàng; nhãn hình hh: không đè nét; '1 cm²' chỉ từ khi học diện tích; lời giải t9_nc2; YCCĐ nhớ lượt lớp 2–3 (đã thẩm định) */
/* va2_a.js – VÁ ĐỢT 2, MỤC A: 3 bộ vẽ mới (tự vẽ SVG, không chép hình SGK) + bộ sinh dùng chúng. Tự biên soạn theo DẠNG bài SGK Toán KNTT.
   Bộ vẽ (đăng kí bằng TLGV_DANGKY, mã ảnh @img:<tên>:<tham số>):
   1) va2_xucxac:<trước>.<phải>.<trên>[:<…> tối đa 4 con][:nhan]
        – con xúc xắc nhìn thấy 3 mặt (trước, bên phải, trên), mỗi mặt 1–6 chấm hoặc x (mặt che, vẽ "?").
        – nhiều con: ghi A, B, C, D bên dưới; "nhan": ghi tên các mặt (chỉ khi 1 con).
   2) va2_que:<que>;<que>;…   que = x1,y1,x2,y2[,c] (toạ độ theo độ dài 1 que, tối đa 2 chữ số thập phân; y hướng xuống)
        – c: r = que tô đỏ (cần bớt/di chuyển), b = vị trí mới (nét đứt xanh), m = que mờ. Tối đa 70 que.
   3) va2_trongcay:<hình>[:<hình>…] (tối đa 3 hình, nhiều hình ghi Hình A, B, C)   hình = <điểm>/<hàng>
        – điểm: x,y;x,y;… (số nguyên 0–100), hàng: i.j.k;… (chỉ số các cây cùng một hàng, vẽ đường thẳng qua các cây).
   Bộ sinh mới (id tiền tố v2a_): Toán 1 Bài 6, 7, 16, 40; Toán 2 Bài 72; Toán 3 Bài 19, 50. */
(function(){'use strict';
if(typeof window==='undefined')return;
/* ===================== BỘ VẼ ===================== */
if(typeof window.TLGV_DANGKY==='function'){
 const DK=window.TLGV_DANGKY;
 const N=x=>(+x).toFixed(1);
 const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const TX=(x,y,s,o={})=>`<text x="${N(x)}" y="${N(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||14}" fill="${o.m||'#263238'}"${o.d?' font-weight="bold"':''}>${E(s)}</text>`;

 /* 1) xúc xắc 3 mặt */
 const PIP={1:[[.5,.5]],2:[[.27,.27],[.73,.73]],3:[[.27,.27],[.5,.5],[.73,.73]],4:[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],5:[[.27,.27],[.73,.27],[.5,.5],[.27,.73],[.73,.73]],6:[[.28,.24],[.72,.24],[.28,.5],[.72,.5],[.28,.76],[.72,.76]]};
 DK('va2_xucxac',(p,K)=>{p=p.slice();let nhan=false;if(p.length&&p[p.length-1]==='nhan'){nhan=true;p.pop()}
  if(!p.length||p.length>4)return '';if(p.length>1)nhan=false;
  const ds=p.map(s=>{const v=String(s).split('.');if(v.length!==3)return null;return v.map(x=>x==='x'?0:(/^[1-6]$/.test(x)?+x:null))});
  if(ds.some(d=>!d||d.some(x=>x==null)))return '';
  const S=74,DX=36,DY=30,ML=nhan?20:16,MR=nhan?118:16,GAP=46,TOP=DY+(nhan?30:12),BOT=p.length>1?34:(nhan?34:14);
  const W=ML+p.length*(S+DX)+(p.length-1)*GAP+MR,H=TOP+S+BOT;let s='';
  const mat=(m,v,a,b,c,d,e,f)=>{if(!v)return '';const r=(m==='f'?6.4:8.2)/S;return `<g transform="matrix(${[a,b,c,d,e,f].map(z=>(+z).toFixed(3)).join(' ')})">`+PIP[v].map(([u,w])=>`<circle cx="${u}" cy="${w}" r="${r.toFixed(4)}" fill="${v===1?'#c62828':'#212121'}"/>`).join('')+'</g>'};
  ds.forEach((d,i)=>{const x0=ML+i*(S+DX+GAP),y0=TOP;const [f,r,t]=d;
   const pl=(pts,fill)=>`<polygon points="${pts.map(q=>N(q[0])+','+N(q[1])).join(' ')}" fill="${fill}" stroke="#37474f" stroke-width="2" stroke-linejoin="round"/>`;
   s+=pl([[x0,y0],[x0+S,y0],[x0+S+DX,y0-DY],[x0+DX,y0-DY]],t?'#fafafa':'#fff8e1');
   s+=pl([[x0+S,y0],[x0+S+DX,y0-DY],[x0+S+DX,y0+S-DY],[x0+S,y0+S]],r?'#e6e9ec':'#fff3cd');
   s+=pl([[x0,y0],[x0+S,y0],[x0+S,y0+S],[x0,y0+S]],f?'#ffffff':'#fff8e1');
   s+=mat('f',f,S,0,0,S,x0,y0);
   s+=mat('t',t,S,0,-DX,DY,x0+DX,y0-DY);
   s+=mat('r',r,DX,-DY,0,S,x0+S,y0);
   if(!f)s+=TX(x0+S/2,y0+S/2+10,'?',{c:28,d:1,m:'#ef6c00'});
   if(!t)s+=TX(x0+S/2+DX/2,y0-DY/2+7,'?',{c:18,d:1,m:'#ef6c00'});
   if(!r)s+=TX(x0+S+DX/2,y0+S/2-DY/2+8,'?',{c:20,d:1,m:'#ef6c00'});
   if(p.length>1)s+=TX(x0+(S+DX)/2,y0+S+26,String.fromCharCode(65+i),{c:17,d:1,m:'#1565c0'});
   if(nhan){s+=TX(x0+S/2+DX/2,y0-DY-10,'mặt trên',{c:13,m:'#1565c0'})+TX(x0+S/2,y0+S+22,'mặt trước',{c:13,m:'#1565c0'})+TX(x0+S+DX+8,y0+S/2-DY/2+5,'mặt bên phải',{c:13,m:'#1565c0',a:'start'})}
  });
  return K.svg(Math.round(W),Math.round(H),s)});

 /* 2) que tính xếp hình */
 DK('va2_que',(p,K)=>{const L=String(p[0]||'').split(';').filter(Boolean);if(!L.length||L.length>70)return '';
  const Q=[];for(const z of L){const v=z.split(',');if(v.length<4||v.length>5)return '';const c=v.slice(0,4).map(Number);if(c.some(x=>!isFinite(x)||x<-2||x>30))return '';const m=v[4]||'';if(!/^[rbm]?$/.test(m))return '';Q.push({c,m})}
  const U=46,M=16;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of Q){x0=Math.min(x0,q.c[0],q.c[2]);x1=Math.max(x1,q.c[0],q.c[2]);y0=Math.min(y0,q.c[1],q.c[3]);y1=Math.max(y1,q.c[1],q.c[3])}
  const W=(x1-x0)*U+2*M,H=(y1-y0)*U+2*M,X=x=>M+(x-x0)*U,Y=y=>M+(y-y0)*U;let s='',s2='';
  for(const q of Q){let [a,b,c,d]=[X(q.c[0]),Y(q.c[1]),X(q.c[2]),Y(q.c[3])];const len=Math.hypot(c-a,d-b)||1,k=Math.min(4,len/6),ux=(c-a)/len,uy=(d-b)/len;a+=ux*k;b+=uy*k;c-=ux*k;d-=uy*k;
   const ln=(col,w,ex)=>`<line x1="${N(a)}" y1="${N(b)}" x2="${N(c)}" y2="${N(d)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${ex||''}/>`;
   if(q.m==='b')s2+=ln('#1e88e5',5,' stroke-dasharray="7 6"');
   else if(q.m==='r')s2+=ln('#b71c1c',9)+ln('#ef5350',5.5);
   else if(q.m==='m')s+=`<g opacity=".35">${ln('#9e7b4f',9)+ln('#e9c48a',5.5)}</g>`;
   else s+=ln('#9a6a2f',9)+ln('#f0c27b',5.5)}
  return K.svg(Math.round(W),Math.round(H),s+s2)});

 /* 3) trồng cây thành hàng */
 const CAY=(x,y)=>`<rect x="${N(x-2.6)}" y="${N(y-13)}" width="5.2" height="13" rx="1.5" fill="#8d6e63" stroke="#5d4037" stroke-width=".8"/><circle cx="${N(x)}" cy="${N(y-21)}" r="10.5" fill="#66bb6a" stroke="#2e7d32" stroke-width="1.3"/><circle cx="${N(x-4)}" cy="${N(y-24)}" r="1.8" fill="#ffca28"/><circle cx="${N(x+4)}" cy="${N(y-19)}" r="1.8" fill="#ffca28"/><circle cx="${N(x+1)}" cy="${N(y-27)}" r="1.6" fill="#ffca28"/>`;
 DK('va2_trongcay',(p,K)=>{if(!p.length||p.length>3)return '';
  const F=[];for(const z of p){const [ps,ls]=String(z).split('/');const pts=String(ps||'').split(';').filter(Boolean).map(t=>t.split(',').map(Number));
   if(pts.length<2||pts.length>30||pts.some(q=>q.length!==2||q.some(v=>!Number.isInteger(v)||v<0||v>100)))return '';
   const hs=String(ls||'').split(';').filter(Boolean).map(t=>t.split('.').map(Number));if(hs.length>12||hs.some(h=>h.length<2||h.some(i=>!Number.isInteger(i)||i<0||i>=pts.length)))return '';F.push({pts,hs})}
  const CW=200,CH=206,SC=1.6,OX=20,OY=34,nh=F.length>1;const W=F.length*CW,H=CH+(nh?24:0);let s='';
  F.forEach((f,i)=>{const bx=i*CW;const P=q=>[bx+OX+q[0]*SC,OY+q[1]*SC];
   if(nh&&i)s+=`<line x1="${bx}" y1="8" x2="${bx}" y2="${H-8}" stroke="#cfd8dc" stroke-width="1.2" stroke-dasharray="4 4"/>`;
   const dem={};for(const h of f.hs)for(const k of h)dem[k]=(dem[k]||0)+1;
   for(const h of f.hs){const q=h.map(k=>P(f.pts[k]));const qi=h.slice();let a=0,b=1,best=-1;for(let u=0;u<q.length;u++)for(let v=u+1;v<q.length;v++){const d=Math.hypot(q[u][0]-q[v][0],q[u][1]-q[v][1]);if(d>best){best=d;a=u;b=v}}
    const ux=(q[b][0]-q[a][0])/(best||1),uy=(q[b][1]-q[a][1])/(best||1);const pr=m=>(m[0]-q[a][0])*ux+(m[1]-q[a][1])*uy;const oi=q.map((_,i)=>i).sort((m,n)=>pr(q[m])-pr(q[n]));const o=oi.map(i=>q[i]);
    const x1=dem[qi[oi[0]]]>1?0:6,x2=dem[qi[oi[oi.length-1]]]>1?0:6;const e1=[o[0][0]-ux*x1,o[0][1]-uy*x1],e2=[o[o.length-1][0]+ux*x2,o[o.length-1][1]+uy*x2];
    s+=`<polyline points="${[e1,...o,e2].map(z=>N(z[0])+','+N(z[1])).join(' ')}" fill="none" stroke="#42a5f5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}
   const od=f.pts.map(P).sort((m,n)=>m[1]-n[1]);for(const q of od)s+=CAY(q[0],q[1]);
   if(nh)s+=TX(bx+CW/2,H-8,'Hình '+String.fromCharCode(65+i),{c:15,d:1,m:'#1565c0'})});
  return K.svg(W,H,s)});
}

/* ===================== BỘ SINH ===================== */
if(typeof TOAN==='undefined')return;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[Math.floor(Math.random()*a.length)];
const TR=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const them=(lop,bai,g)=>{const g0=g.gen;g.gen=function(){for(let k=0;k<60;k++){let r=null;try{r=g0.call(this)}catch(e){r=null}if(r)return r}return null};TOAN[lop]=TOAN[lop]||[];if(TOAN[lop].some(s=>s.id===g.id))return;g._lop=lop;TOAN[lop].push(g);if(typeof BAITOAN!=='undefined'){BAITOAN[lop]=BAITOAN[lop]||{};const L=BAITOAN[lop]['Bài '+bai]=BAITOAN[lop]['Bài '+bai]||[];if(!L.includes(g.id))L.push(g.id)}};
const BO=(...vs)=>function(){const f=P(vs);return f()||null};
const HM=sp=>{try{return typeof hinhMa==='function'?(hinhMa(sp)||''):''}catch(e){return ''}};
const IM=(o,sp)=>{if(!o)return null;const h=HM(sp);if(!h)return null;o.img=h;o.imgId=sp;return o};
const OP=(a,...ds)=>{const s=[String(a)];for(const d of ds.flat()){const k=String(d);if(k&&!s.includes(k))s.push(k)}return s.slice(0,4)};
const TEN=['An','Bình','Chi','Dũng','Hà','Hoa','Khang','Lan','Linh','Mai','Minh','Nam','Ngọc','Phúc','Quân','Tú','Uyên','Việt','Yến','Hải','Thảo','Long'];
const CHU=i=>String.fromCharCode(65+i);
/* thêm câu dẫn (tên bạn, tình huống) cho câu chưa có tên người – đa dạng hoá đề */
const TD=(ds,f)=>function(){const o=f.call(this);if(!o)return null;if(!TEN.some(t=>o.q.includes(t))&&R(0,5)){const t=P(TEN);o.q=P(ds)(t)+' '+o.q}return o};
const DXX=[t=>`Bạn ${t} quan sát hình vẽ.`,t=>`${t} và các bạn chơi trò gieo xúc xắc.`,t=>`Trong giờ học Toán, ${t} quan sát hình.`,t=>`Cô giáo đố ${t}:`,t=>`${t} đặt xúc xắc lên bàn như hình.`];
const DQ=[t=>`Bạn ${t} xếp que tính như hình bên.`,t=>`${t} dùng que tính xếp hình.`,t=>`Trong giờ học Toán, ${t} xếp que tính.`,t=>`Cô giáo đố ${t}:`,t=>`Trò chơi xếp que tính của ${t}:`];
const DC=[t=>`Bác ${t} trồng cây trong vườn.`,t=>`Lớp của ${t} trồng cây ở sân trường.`,t=>`Cô giáo đố ${t}:`,t=>`${t} vẽ sơ đồ trồng cây.`,t=>`Đội trồng cây của ${t} làm như sau.`];

/* ---------- A1. Xúc xắc: 24 cách đặt của một con xúc xắc chuẩn (hai mặt đối diện cộng lại bằng 7) ---------- */
const XX=(()=>{const key=d=>d.join(',');const st=[[1,6,2,5,3,4]];/* [trên,dưới,trước,sau,phải,trái] */const seen=new Set([key(st[0])]);
 const rx=d=>[d[3],d[2],d[0],d[1],d[4],d[5]],ry=d=>[d[0],d[1],d[4],d[5],d[3],d[2]];
 for(let i=0;i<st.length&&i<100;i++)for(const f of [rx,ry]){const n=f(st[i]);if(!seen.has(key(n))){seen.add(key(n));st.push(n)}}
 return st.map(d=>[d[2],d[4],d[0]])})(); /* [trước, phải, trên] */
const MAT=['mặt trước','mặt bên phải','mặt trên'];
const spXX=(ds,nhan)=>'@img:va2_xucxac:'+ds.map(d=>d.join('.')).join(':')+(nhan?':nhan':'');

/* Toán 1 – Bài 16: đếm chấm các mặt xúc xắc */
them('1',16,{id:'v2a_1_b16_xx',ten:'Luyện tập chung (hình khối, vị trí) – đếm chấm các mặt xúc xắc',muc:1,gen:TD(DXX,BO(
 ()=>{const d=P(XX),k=R(0,2),t=P(TEN);const q=P([`Quan sát con xúc xắc của ${t}. ${MAT[k].charAt(0).toUpperCase()+MAT[k].slice(1)} xúc xắc có mấy chấm?`,`${MAT[k].charAt(0).toUpperCase()+MAT[k].slice(1)} của con xúc xắc trong hình có mấy chấm?`,`Đếm số chấm ở ${MAT[k]} của con xúc xắc.`]);
  return IM({q,a:String(d[k]),n:d[k],g:`Nhìn vào ${MAT[k]} của xúc xắc, đếm từng chấm.\n${MAT[k].charAt(0).toUpperCase()+MAT[k].slice(1)} có ${d[k]} chấm.`},spXX([d],true))},
 ()=>{const d=P(XX),nh=R(0,1);const v=nh?Math.max(...d):Math.min(...d),k=d.indexOf(v);const O=['Mặt trước','Mặt bên phải','Mặt trên'];
  return IM({q:`Trong ba mặt nhìn thấy của con xúc xắc, mặt nào có ${nh?'nhiều':'ít'} chấm nhất?`,a:O[k],opts:O,g:`Mặt trước có ${d[0]} chấm, mặt bên phải có ${d[1]} chấm, mặt trên có ${d[2]} chấm.\nSố ${nh?'lớn':'bé'} nhất là ${v}.\n${O[k]} có ${nh?'nhiều':'ít'} chấm nhất.`},spXX([d],true))},
 ()=>{const n=R(2,3);let ds,k,nh,v;for(let t=0;t<40;t++){ds=TR(XX).slice(0,n);k=R(0,2);nh=R(0,1);const a=ds.map(d=>d[k]);v=nh?Math.max(...a):Math.min(...a);if(a.filter(x=>x===v).length===1)break;ds=null}if(!ds)return null;
  const j=ds.findIndex(d=>d[k]===v),O=ds.map((_,i)=>'Xúc xắc '+CHU(i)),ss=(nh?'nhiều':'ít')+(n===2?' chấm hơn':' chấm nhất');
  return IM({q:`Quan sát các con xúc xắc ${O.map((_,i)=>CHU(i)).join(', ')}. Con xúc xắc nào có ${MAT[k]} ${ss}?`,a:O[j],opts:O,g:ds.map((d,i)=>`${MAT[k].charAt(0).toUpperCase()+MAT[k].slice(1)} xúc xắc ${CHU(i)}: ${d[k]} chấm.`).join('\n')+`\nXúc xắc ${CHU(j)} có ${MAT[k]} ${ss}.`},spXX(ds))},
 ()=>{const n=R(2,3);let ds,k,v;for(let t=0;t<40;t++){ds=TR(XX).slice(0,n);k=R(0,2);v=ds[R(0,n-1)][k];if(ds.filter(d=>d[k]===v).length===1)break;ds=null}if(!ds)return null;
  const j=ds.findIndex(d=>d[k]===v),O=ds.map((_,i)=>'Xúc xắc '+CHU(i));
  return IM({q:`Con xúc xắc nào có ${MAT[k]} ${v} chấm?`,a:O[j],opts:O,g:ds.map((d,i)=>`Xúc xắc ${CHU(i)}: ${MAT[k]} có ${d[k]} chấm.`).join('\n')+`\nVậy xúc xắc ${CHU(j)} có ${MAT[k]} ${v} chấm.`},spXX(ds))},
 ()=>{const d=P(XX),k=R(0,2),dung=R(0,1);let v=d[k];if(!dung){const c=[1,2,3,4,5,6].filter(x=>x!==v);v=P(c)}
  return IM({q:`Đúng hay sai? ${MAT[k].charAt(0).toUpperCase()+MAT[k].slice(1)} của con xúc xắc có ${v} chấm.`,a:dung?'Đúng':'Sai',opts:['Đúng','Sai'],g:`Đếm số chấm ở ${MAT[k]}: có ${d[k]} chấm.\n${dung?'Câu đã cho là đúng.':'Câu đã cho là sai (vì có '+d[k]+' chấm, không phải '+v+' chấm).'}`},spXX([d],true))}
))});

/* Toán 1 – Bài 6: so sánh, sắp xếp số chấm (các số từ 0 đến 10) */
them('1',6,{id:'v2a_1_b6_xx',ten:'Luyện tập chung (các số từ 0 đến 10) – so sánh số chấm trên xúc xắc',muc:2,gen:TD(DXX,BO(
 ()=>{const d=P(XX);let i=R(0,2),j=R(0,2);if(i===j)j=(i+1)%3;const x=d[i],y=d[j],ds=x>y?'>':x<y?'<':'=';
  return IM({q:`Số chấm ở ${MAT[i]} … số chấm ở ${MAT[j]} của con xúc xắc. Dấu thích hợp điền vào chỗ chấm là:`,a:ds,opts:['>','<','='],g:`${MAT[i].charAt(0).toUpperCase()+MAT[i].slice(1)} có ${x} chấm, ${MAT[j]} có ${y} chấm.\n${x} ${ds} ${y}.`},spXX([d],true))},
 ()=>{const [a,b]=TR(XX).slice(0,2),k=R(0,2),x=a[k],y=b[k],ds=x>y?'>':x<y?'<':'=';
  return IM({q:`Số chấm ở ${MAT[k]} xúc xắc A … số chấm ở ${MAT[k]} xúc xắc B. Dấu thích hợp điền vào chỗ chấm là:`,a:ds,opts:['>','<','='],g:`${MAT[k].charAt(0).toUpperCase()+MAT[k].slice(1)} xúc xắc A có ${x} chấm, xúc xắc B có ${y} chấm.\n${x} ${ds} ${y}.`},spXX([a,b]))},
 ()=>{const d=P(XX),bl=R(0,1),s=d.slice().sort((m,n)=>bl?m-n:n-m);const f=z=>z.join(', ');const o=OP(f(s),f(s.slice().reverse()),f(d),f([s[1],s[0],s[2]]),f([s[0],s[2],s[1]]));
  return IM({q:`Viết số chấm ở ba mặt nhìn thấy của con xúc xắc theo thứ tự từ ${bl?'bé đến lớn':'lớn đến bé'}.`,a:f(s),opts:o,g:`Mặt trước: ${d[0]} chấm; mặt bên phải: ${d[1]} chấm; mặt trên: ${d[2]} chấm.\nTừ ${bl?'bé đến lớn':'lớn đến bé'}: ${f(s)}.`},spXX([d],true))},
 ()=>{const n=R(2,3),ds=TR(XX).slice(0,n),k=R(0,2),m=R(2,4),nh=R(0,1);const a=ds.flat();const c=a.filter(x=>nh?x>m:x<m).length;
  return IM({q:`Trên ${n} con xúc xắc trong hình, có bao nhiêu mặt nhìn thấy có số chấm ${nh?'lớn hơn':'bé hơn'} ${m}?`,a:String(c),n:c,g:ds.map((d,i)=>`Xúc xắc ${CHU(i)}: ${d.join(', ')} chấm.`).join('\n')+`\nCác mặt có số chấm ${nh?'lớn hơn':'bé hơn'} ${m}: ${a.filter(x=>nh?x>m:x<m).join(', ')||'không có'}.\nCó ${c} mặt.`},spXX(ds))},
 ()=>{const d=P(XX),k=R(0,2),v=d[k],lt=R(0,1),x=lt?v+1:v-1;if(x<0||x>10)return null;
  return IM({q:`Số ${lt?'liền sau':'liền trước'} của số chấm ở ${MAT[k]} con xúc xắc là số nào?`,a:String(x),n:x,g:`${MAT[k].charAt(0).toUpperCase()+MAT[k].slice(1)} có ${v} chấm.\nSố ${lt?'liền sau':'liền trước'} của ${v} là ${x}.`},spXX([d],true))}
))});

/* ---------- A2. Que tính ---------- */
const H3=0.87;const r2=x=>Math.round(x*100)/100;
const que=(x1,y1,x2,y2)=>[r2(x1),r2(y1),r2(x2),r2(y2)];
/* đếm hình tạo bởi que: tam giác đều cạnh 1 que (3 que khép kín), hình vuông mọi cỡ trên lưới nguyên, hình chữ nhật (không vuông) trên lưới */
const demQ=Q=>{const kp=(x,y)=>Math.round(x*100)+'_'+Math.round(y*100);const adj={};const add=(a,b)=>{(adj[a]=adj[a]||new Set()).add(b)};
 const Hs=new Set(),Vs=new Set();let xs=[],ys=[];
 for(const q of Q){const a=kp(q[0],q[1]),b=kp(q[2],q[3]);add(a,b);add(b,a);
  const ix=[q[0],q[2]].every(Number.isInteger)&&[q[1],q[3]].every(Number.isInteger);
  if(ix&&q[1]===q[3]&&Math.abs(q[2]-q[0])===1){Hs.add(Math.min(q[0],q[2])+'_'+q[1]);xs.push(q[0],q[2]);ys.push(q[1])}
  if(ix&&q[0]===q[2]&&Math.abs(q[3]-q[1])===1){Vs.add(q[0]+'_'+Math.min(q[1],q[3]));ys.push(q[1],q[3]);xs.push(q[0])}}
 let tg=0;for(const a in adj)for(const b of adj[a])if(a<b)for(const c of adj[b])if(b<c&&adj[a].has(c))tg++;
 const vu={},cn={};let vuong=0,hcn=0;
 if(xs.length){const X0=Math.min(...xs),X1=Math.max(...xs),Y0=Math.min(...ys),Y1=Math.max(...ys);
  for(let x=X0;x<X1;x++)for(let y=Y0;y<Y1;y++)for(let w=1;x+w<=X1;w++)for(let h=1;y+h<=Y1;h++){let ok=true;
   for(let i=0;i<w&&ok;i++)if(!Hs.has((x+i)+'_'+y)||!Hs.has((x+i)+'_'+(y+h)))ok=false;
   for(let j=0;j<h&&ok;j++)if(!Vs.has(x+'_'+(y+j))||!Vs.has((x+w)+'_'+(y+j)))ok=false;
   if(ok){if(w===h){vuong++;vu[w]=(vu[w]||0)+1}else{hcn++;cn[w+'x'+h]=(cn[w+'x'+h]||0)+1}}}}
 return {tg,vuong,vu,hcn,cn}};
const spQ=(Q,mk)=>'@img:va2_que:'+Q.map((q,i)=>q.join(',')+(mk&&mk[i]?','+mk[i]:'')).join(';');
/* mô-đun hình cho lớp 1 (không tạo hình lớn lồng nhau) */
const MD={
 vuong:{w:1,q:()=>[que(0,0,1,0),que(0,-1,1,-1),que(0,0,0,-1),que(1,0,1,-1)]},
 hang2:{w:2,q:()=>[que(0,0,1,0),que(1,0,2,0),que(0,-1,1,-1),que(1,-1,2,-1),que(0,0,0,-1),que(1,0,1,-1),que(2,0,2,-1)]},
 tg:{w:1,q:()=>[que(0,0,1,0),que(0,0,.5,-H3),que(1,0,.5,-H3)]},
 thoi:{w:1.5,q:()=>[que(0,0,1,0),que(0,0,.5,-H3),que(1,0,.5,-H3),que(.5,-H3,1.5,-H3),que(1,0,1.5,-H3)]},
 dai3:{w:2,q:()=>[que(0,0,1,0),que(1,0,2,0),que(.5,-H3,1.5,-H3),que(0,0,.5,-H3),que(.5,-H3,1,0),que(1,0,1.5,-H3),que(1.5,-H3,2,0)]},
 nha:{w:1,q:()=>[que(0,0,1,0),que(0,-1,1,-1),que(0,0,0,-1),que(1,0,1,-1),que(0,-1,.5,-1-H3),que(1,-1,.5,-1-H3)]},
 cay:{w:1,q:()=>[que(0,-1,1,-1),que(0,-1,.5,-1-H3),que(1,-1,.5,-1-H3),que(.5,0,.5,-1)]}
};
const ghep=ks=>{let x=0;const Q=[];for(const k of ks){const m=MD[k];for(const q of m.q())Q.push(que(q[0]+x,q[1],q[2]+x,q[3]));x=Math.ceil(x+m.w+0.6)}return Q};
/* dải tam giác (lên – xuống – lên …) n tam giác */
const daiTG=n=>{const Q=[];const nb=Math.ceil(n/2),nt=Math.floor(n/2);for(let i=0;i<nb;i++)Q.push(que(i,0,i+1,0));for(let i=0;i<nt;i++)Q.push(que(i+.5,-H3,i+1.5,-H3));for(let i=0;i<=n;i++){const j=Math.floor(i/2);Q.push(i%2===0?que(j,0,j+.5,-H3):que(j+.5,-H3,j+1,0))}return Q};
/* lưới r hàng × c cột ô vuông */
const luoi=(r,c)=>{const Q=[];for(let y=0;y<=r;y++)for(let x=0;x<c;x++)Q.push(que(x,y,x+1,y));for(let x=0;x<=c;x++)for(let y=0;y<r;y++)Q.push(que(x,y,x,y+1));return Q};
const vien=(a,b)=>{const Q=[];for(let x=0;x<a;x++){Q.push(que(x,0,x+1,0));Q.push(que(x,b,x+1,b))}for(let y=0;y<b;y++){Q.push(que(0,y,0,y+1));Q.push(que(a,y,a,y+1))}return Q};
const khoa=q=>q.join(',');

/* Toán 1 – Bài 7: đếm hình tạo bởi que tính */
const TEN1={vuong:'hình vuông',tg:'hình tam giác'};
them('1',7,{id:'v2a_1_b7_que',ten:'Hình vuông, hình tròn, hình tam giác, hình chữ nhật – đếm hình xếp bằng que tính',muc:2,gen:TD(DQ,BO(
 ()=>{const ks=[];const nm=R(2,3);for(let i=0;i<nm;i++)ks.push(P(['vuong','tg','thoi','nha','dai3','hang2','cay']));const Q=ghep(ks);const d=demQ(Q);if(d.hcn>2)return null;
  const loai=P(['vuong','tg']),x=loai==='vuong'?d.vuong:d.tg;if(x<1||x>9)return null;if(Object.keys(d.vu).some(k=>k>1))return null;
  const t=P(TEN);return IM({q:P([`${t} xếp các que tính thành hình dưới đây. Trong hình có bao nhiêu ${TEN1[loai]}?`,`Các que tính được xếp thành hình bên. Có bao nhiêu ${TEN1[loai]}?`,`Đếm số ${TEN1[loai]} trong hình ${t} xếp bằng que tính.`,`${t} dùng que tính xếp được mấy ${TEN1[loai]}?`,`Hình bên có mấy ${TEN1[loai]} được xếp bằng que tính?`]),a:String(x),n:x,g:`Đếm các ${TEN1[loai]} được tạo bởi que tính (đếm lần lượt từ trái sang phải).\nCó ${x} ${TEN1[loai]}.`},spQ(Q))},
 ()=>{const ks=[];const nm=R(1,2);for(let i=0;i<nm;i++)ks.push(P(['vuong','tg','thoi','nha','cay']));const Q=ghep(ks);if(Q.length>10)return null;
  const t=P(TEN);return IM({q:P([`${t} đã dùng bao nhiêu que tính để xếp hình bên?`,`Hình bên được ${t} xếp bằng mấy que tính?`,`Đếm số que tính ${t} đã dùng để xếp hình bên.`,`Để xếp được hình bên, ${t} cần mấy que tính?`]),a:String(Q.length),n:Q.length,g:`Đếm từng que tính trong hình.\nCó ${Q.length} que tính.`},spQ(Q))},
 ()=>{const ks=[];const nm=R(2,3);for(let i=0;i<nm;i++)ks.push(P(['vuong','tg','thoi','nha','dai3','cay']));const Q=ghep(ks);const d=demQ(Q);if(d.vuong===d.tg||d.vuong<1||d.tg<1||d.vuong>9||d.tg>9)return null;
  const O=['Hình vuông nhiều hơn','Hình tam giác nhiều hơn','Bằng nhau'];const a=d.vuong>d.tg?O[0]:O[1];
  const t=P(TEN);return IM({q:P(['Trong hình xếp bằng que tính dưới đây, số hình vuông và số hình tam giác, loại nào nhiều hơn?',`${t} xếp que tính thành hình bên. Hình vuông hay hình tam giác nhiều hơn?`,`So sánh số hình vuông và số hình tam giác trong hình ${t} xếp bằng que tính.`]),a,opts:O,g:`Có ${d.vuong} hình vuông, ${d.tg} hình tam giác.\n${d.vuong} ${d.vuong>d.tg?'>':'<'} ${d.tg}.\n${a}.`},spQ(Q))}
))});

/* Toán 1 – Bài 40: nhấc bớt que tính (dải tam giác, hàng ô vuông, hình ghép) */
them('1',40,{id:'v2a_1_b40_que',ten:'Ôn tập hình học và đo lường – xếp que tính, nhấc bớt que',muc:3,gen:TD(DQ,BO(
 ()=>{const n=R(3,6),Q=daiTG(n);const k=R(1,2);const id=TR([...Q.keys()]).slice(0,k);const mk=Q.map((_,i)=>id.includes(i)?'r':'');const con=Q.filter((_,i)=>!id.includes(i));const d0=demQ(Q).tg,d1=demQ(con).tg;
  return IM({q:`Hình bên được xếp bằng ${Q.length} que tính. Nếu nhấc ra ${k===1?'que tính':k+' que tính'} tô màu đỏ thì hình còn lại có bao nhiêu hình tam giác?`,a:String(d1),n:d1,g:`Lúc đầu hình có ${d0} hình tam giác.\nNhấc ${k} que đỏ ra, những hình tam giác có que đỏ không còn khép kín.\nHình còn lại có ${d1} hình tam giác.`},spQ(Q,mk))},
 ()=>{const n=R(2,5);const Q=luoi(1,n);const k=R(1,3);const id=TR([...Q.keys()]).slice(0,k);const mk=Q.map((_,i)=>id.includes(i)?'r':'');const con=Q.filter((_,i)=>!id.includes(i));const d0=demQ(Q).vuong,d1=demQ(con).vuong;
  return IM({q:`Các que tính xếp thành ${d0} hình vuông như hình bên. Nhấc ra các que tô màu đỏ thì còn lại mấy hình vuông?`,a:String(d1),n:d1,g:`Hình vuông nào có que đỏ thì sau khi nhấc que ra sẽ bị hở, không còn là hình vuông.\nCòn lại ${d1} hình vuông.`},spQ(Q,mk))},
 ()=>{const n=R(3,6),Q=daiTG(n);const t=P(TEN);return IM({q:`${t} xếp ${Q.length} que tính thành hình bên. Trong hình có bao nhiêu hình tam giác?`,a:String(n),n,g:`Đếm lần lượt các hình tam giác từ trái sang phải (cả hình tam giác "úp ngược").\nCó ${n} hình tam giác.`},spQ(Q))},
 ()=>{const ks=TR(['vuong','tg','nha','thoi','dai3','hang2','cay']).slice(0,3);const Q=ghep(ks);const k=R(1,3);const id=TR([...Q.keys()]).slice(0,k);const mk=Q.map((_,i)=>id.includes(i)?'r':'');const con=Q.filter((_,i)=>!id.includes(i));const d=demQ(con);const loai=R(0,1);const x=loai?d.vuong:d.tg;
  return IM({q:`Nhấc ra các que tính tô màu đỏ. Hình còn lại có bao nhiêu ${loai?'hình vuông':'hình tam giác'}?`,a:String(x),n:x,g:`Bỏ các que đỏ, chỉ đếm những hình còn khép kín.\nCòn ${x} ${loai?'hình vuông':'hình tam giác'}.`},spQ(Q,mk))},
 ()=>{const n=R(2,6),Q=daiTG(n),c=Q.length,m=R(1,3);if(!(c+m<=10||(c>10&&c%10+m<10)))return null;/* YCCĐ lớp 1: cộng không nhớ */const t=P(TEN);return IM({q:`Hình bên có ${n} hình tam giác được xếp bằng que tính. ${t} xếp thêm ${m} que tính nữa vào hình. Hỏi lúc này hình có bao nhiêu que tính?`,a:String(c+m),n:c+m,g:`Đếm số que trong hình: ${c} que.\n${c} + ${m} = ${c+m}.\nLúc này hình có ${c+m} que tính.`},spQ(Q))}
))});

/* bớt / di chuyển que trên lưới ô vuông (lớp 2–3) */
const boQue=(r,c,k)=>{const Q=luoi(r,c);for(let t=0;t<40;t++){const id=TR([...Q.keys()]).slice(0,k);const con=Q.filter((_,i)=>!id.includes(i));const d0=demQ(Q),d1=demQ(con);if(d1.vuong===d0.vuong)continue;return {Q,id,d0,d1,mk:Q.map((_,i)=>id.includes(i)?'r':'')}}return null};
const doiQue=(r,c,k)=>{const Q=luoi(r,c);const S=new Set(Q.map(khoa));
 for(let t=0;t<60;t++){const id=TR([...Q.keys()]).slice(0,k);const con=Q.filter((_,i)=>!id.includes(i));const conS=new Set(con.map(khoa));const pts=new Set();con.forEach(q=>{pts.add(q[0]+'_'+q[1]);pts.add(q[2]+'_'+q[3])});
  const cand=[];for(let y=-1;y<=r+1;y++)for(let x=-1;x<=c;x++){const q=que(x,y,x+1,y);if(!S.has(khoa(q))&&(pts.has(x+'_'+y)||pts.has((x+1)+'_'+y)))cand.push(q)}
  for(let x=-1;x<=c+1;x++)for(let y=-1;y<=r;y++){const q=que(x,y,x,y+1);if(!S.has(khoa(q))&&(pts.has(x+'_'+y)||pts.has(x+'_'+(y+1))))cand.push(q)}
  if(cand.length<k)continue;const moi=TR(cand).slice(0,k);const sau=con.concat(moi);const d0=demQ(Q),d1=demQ(sau);if(d1.vuong===0||d1.vuong===d0.vuong||d1.vuong<=demQ(con).vuong)continue;
  return {Q:Q.concat(moi),mk:Q.map((_,i)=>id.includes(i)?'r':'').concat(moi.map(()=>'b')),d0,d1}}return null};
const ctVuong=d=>Object.keys(d.vu).sort().map(k=>`${d.vu[k]} hình vuông ${k==1?'nhỏ (cạnh 1 que)':'cạnh '+k+' que'}`).join(', ');

/* Toán 2 – Bài 72: xếp que tính (bớt, di chuyển que) */
them('2',72,{id:'v2a_2_b72_que',ten:'Ôn tập hình học – xếp que tính: bớt, di chuyển que',muc:3,gen:TD(DQ,BO(
 ()=>{const r=R(1,2),c=R(2,3),KC=r>1?' (kể cả hình vuông lớn)':'';const x=boQue(r,c,R(1,2));if(!x)return null;const t=P(TEN);
  const k=x.mk.filter(Boolean).length;return IM({q:P([`${t} xếp que tính thành hình bên. Nếu bớt đi các que tô màu đỏ thì hình còn lại có tất cả bao nhiêu hình vuông${KC}?`,`${t} xếp ${x.Q.length} que tính thành hình bên rồi bớt đi ${k} que tô màu đỏ. Hình mới có mấy hình vuông${KC}?`,`Bớt ${k} que tính tô màu đỏ ở hình bên. Hỏi hình mới có mấy hình vuông${KC}?`]),a:String(x.d1.vuong),n:x.d1.vuong,g:`Lúc đầu có ${x.d0.vuong} hình vuông: ${ctVuong(x.d0)}.\nBớt các que đỏ, các hình vuông có que đỏ bị hở.\nHình còn lại có ${x.d1.vuong} hình vuông${x.d1.vuong?': '+ctVuong(x.d1):''}.`},spQ(x.Q,x.mk))},
 ()=>{const r=R(1,2),c=R(2,3),KC=r>1?' (kể cả hình vuông lớn)':'';const x=doiQue(r,c,R(1,2));if(!x)return null;
  const k=x.mk.filter(z=>z==='r').length,t=P(TEN);return IM({q:P([`Di chuyển các que tô màu đỏ đến các vị trí nét đứt màu xanh. Hình mới có tất cả bao nhiêu hình vuông${KC}?`,`${t} chuyển ${k} que tính màu đỏ sang chỗ nét đứt màu xanh. Hình mới có mấy hình vuông${KC}?`,`Đố vui: chuyển ${k} que đỏ đến vị trí nét đứt xanh thì được mấy hình vuông${KC}?`]),a:String(x.d1.vuong),n:x.d1.vuong,g:`Hình lúc đầu có ${x.d0.vuong} hình vuông.\nSau khi di chuyển que, đếm lại các hình vuông khép kín: ${ctVuong(x.d1)}.\nHình mới có ${x.d1.vuong} hình vuông.`},spQ(x.Q,x.mk))},
 ()=>{const r=2,c=R(2,3);const Q=luoi(r,c),d=demQ(Q);
  const t=P(TEN);return IM({q:P(['Các que tính được xếp như hình bên. Có tất cả bao nhiêu hình vuông (kể cả hình vuông lớn)?',`${t} dùng ${Q.length} que tính xếp hình bên. Trong hình có mấy hình vuông (kể cả hình vuông lớn)?`,`Đếm số hình vuông (kể cả hình vuông lớn) trong hình ${t} xếp bằng que tính.`]),a:String(d.vuong),n:d.vuong,g:`Hình vuông nhỏ (cạnh 1 que): ${d.vu[1]} hình.\nHình vuông lớn (cạnh 2 que): ${d.vu[2]} hình.\n${d.vu[1]} + ${d.vu[2]} = ${d.vuong}. Có tất cả ${d.vuong} hình vuông.`},spQ(Q))},
 ()=>{const n=R(4,8),Q=daiTG(n);const k=R(1,3);const id=TR([...Q.keys()]).slice(0,k);const con=Q.filter((_,i)=>!id.includes(i));const d1=demQ(con).tg;
  return IM({q:`Hình bên có ${n} hình tam giác xếp bằng ${Q.length} que tính. Bớt đi các que tô màu đỏ thì hình mới có mấy hình tam giác?`,a:String(d1),n:d1,g:`Hình tam giác nào có que đỏ sẽ bị hở sau khi bớt que.\nCòn lại ${d1} hình tam giác.`},spQ(Q,Q.map((_,i)=>id.includes(i)?'r':'')))}
))});

/* Toán 3 – Bài 19: hình chữ nhật, hình vuông – xếp que tính */
them('3',19,{id:'v2a_3_b19_que',ten:'Hình chữ nhật, hình vuông – xếp que tính (bớt, di chuyển que, số cách xếp)',muc:3,gen:TD(DQ,BO(
 ()=>{const r=R(2,3),c=3;const x=boQue(r,c,R(1,3));if(!x)return null;
  const k=x.mk.filter(Boolean).length;return IM({q:P([`Hình bên được xếp bằng ${x.Q.length} que tính. Bớt đi ${k} que tô màu đỏ thì hình mới có bao nhiêu hình vuông (kể cả hình vuông lớn)?`,`Bớt đi các que tính tô màu đỏ. Hình còn lại có tất cả bao nhiêu hình vuông (kể cả hình vuông lớn)?`,`Nhấc ${k} que tô màu đỏ ra khỏi hình. Đếm số hình vuông (kể cả hình vuông lớn) của hình mới.`]),a:String(x.d1.vuong),n:x.d1.vuong,g:`Lúc đầu: ${ctVuong(x.d0)}.\nSau khi bớt que đỏ: ${x.d1.vuong?ctVuong(x.d1):'không còn hình vuông'}.\nHình còn lại có ${x.d1.vuong} hình vuông.`},spQ(x.Q,x.mk))},
 ()=>{const r=R(2,3),c=R(2,3);const x=doiQue(r,c,R(1,2));if(!x)return null;
  const k=x.mk.filter(z=>z==='r').length;return IM({q:P([`Chuyển ${k} que tính tô màu đỏ đến các vị trí nét đứt màu xanh. Hình mới có bao nhiêu hình vuông (kể cả hình vuông lớn)?`,'Chuyển các que tính tô màu đỏ đến các vị trí nét đứt màu xanh. Hình mới có tất cả bao nhiêu hình vuông (kể cả hình vuông lớn)?',`Di chuyển ${k} que đỏ sang chỗ nét đứt xanh. Đếm số hình vuông (kể cả hình vuông lớn) sau khi di chuyển.`]),a:String(x.d1.vuong),n:x.d1.vuong,g:`Hình mới gồm: ${ctVuong(x.d1)}.\nCó ${x.d1.vuong} hình vuông.`},spQ(x.Q,x.mk))},
 ()=>{const N=P([10,14,18,22]),h=N/2;const ds=[];for(let b=1;b<h-b;b++)ds.push([h-b,b]);const a0=P([[2,1],[3,1]]);const n0=2*(a0[0]+a0[1]);const Q=vien(a0[0],a0[1]);
  const t=P(TEN);return IM({q:P([`Với ${n0} que tính, ${t} xếp được một hình chữ nhật như hình bên. Với ${N} que tính (dùng hết, không bẻ que), em xếp được mấy hình chữ nhật có chiều dài và chiều rộng khác nhau?`,`${t} dùng ${n0} que tính xếp hình chữ nhật như hình bên. Nếu có ${N} que tính (dùng hết, không bẻ que) thì xếp được mấy hình chữ nhật khác nhau có chiều dài khác chiều rộng?`]),a:String(ds.length),n:ds.length,g:`Chiều dài + chiều rộng = ${N} : 2 = ${h} (que).\nCác cách: ${ds.map(z=>'dài '+z[0]+' que, rộng '+z[1]+' que').join('; ')}.\nCó ${ds.length} cách xếp.`},spQ(Q))},
 ()=>{const a=R(2,5),b=R(1,a-1);const Q=vien(a,b);const n=Q.length;
  const t=P(TEN);return IM({q:P([`Hình chữ nhật bên được xếp bằng que tính. Chiều dài gồm mấy que, chiều rộng gồm mấy que?`,`${t} xếp ${n} que tính thành hình chữ nhật như hình bên. Chiều dài và chiều rộng của hình gồm mấy que?`,`Quan sát hình chữ nhật ${t} xếp bằng que tính. Mỗi cạnh dài, cạnh ngắn gồm mấy que?`]),a:`Dài ${a} que, rộng ${b} que`,opts:OP(`Dài ${a} que, rộng ${b} que`,`Dài ${b} que, rộng ${a} que`,`Dài ${a+1} que, rộng ${b} que`,`Dài ${a} que, rộng ${b+1} que`),g:`Cạnh dài có ${a} que, cạnh ngắn có ${b} que.\n(Cả hình dùng ${n} que.)`},spQ(Q))},
 ()=>{const n0=R(2,3),n=R(5,11);const Q=luoi(1,n0);const c=3*n+1;const t=P(TEN);
  return IM({q:`${t} xếp ${n0} ô vuông thành một hàng như hình bên. Nếu xếp ${n} ô vuông thành một hàng như thế thì cần bao nhiêu que tính?`,a:String(c),n:c,g:`Ô vuông đầu tiên cần 4 que, mỗi ô vuông tiếp theo cần thêm 3 que.\n${n-1} ô vuông sau cần: 3 × ${n-1} = ${3*(n-1)} (que).\nTất cả cần: 4 + ${3*(n-1)} = ${c} (que).\nĐáp số: ${c} que tính.`},spQ(Q))}
))});

/* Toán 3 – Bài 50: chu vi – xếp hình vuông, hình chữ nhật bằng que tính */
them('3',50,{id:'v2a_3_b50_que',ten:'Chu vi hình chữ nhật, hình vuông – xếp que tính',muc:2,gen:TD(DQ,BO(
 ()=>{const k0=R(2,3),k=R(4,15);const Q=vien(k0,k0);const t=P(TEN);
  return IM({q:`${t} xếp hình vuông có mỗi cạnh gồm ${k0} que tính như hình bên. Hỏi để xếp một hình vuông có mỗi cạnh gồm ${k} que tính thì cần bao nhiêu que tính?`,a:String(4*k),n:4*k,g:`Hình vuông có 4 cạnh bằng nhau.\nSố que tính cần dùng: ${k} × 4 = ${4*k} (que).\nĐáp số: ${4*k} que tính.`},spQ(Q))},
 ()=>{const a0=3,b0=2,a=R(4,12),b=R(2,a-1);const Q=vien(a0,b0);
  return IM({q:`Hình chữ nhật bên có chiều dài ${a0} que, chiều rộng ${b0} que. Cần bao nhiêu que tính để xếp hình chữ nhật có chiều dài ${a} que, chiều rộng ${b} que?`,a:String(2*(a+b)),n:2*(a+b),g:`Số que bằng tổng số que ở 4 cạnh (như chu vi):\n(${a} + ${b}) × 2 = ${2*(a+b)} (que).\nĐáp số: ${2*(a+b)} que tính.`},spQ(Q))},
 ()=>{const k=R(3,12),N=4*k,k0=R(2,3);const Q=vien(k0,k0);
  return IM({q:`Dùng hết ${N} que tính xếp thành một hình vuông (như hình mẫu bên). Mỗi cạnh hình vuông gồm bao nhiêu que tính?`,a:String(k),n:k,g:`Hình vuông có 4 cạnh bằng nhau.\nMỗi cạnh gồm: ${N} : 4 = ${k} (que).\nĐáp số: ${k} que tính.`},spQ(Q))},
 ()=>{const k=R(2,4),L=P([2,3,4,5,6,8,10]);const Q=vien(k,k);const cv=4*k*L;
  return IM({q:`Mỗi que tính dài ${L} cm. Hình vuông bên được xếp bằng que tính. Tính chu vi hình vuông.`,a:cv+' cm',n:cv,fm:z=>z+' cm',g:`Mỗi cạnh gồm ${k} que, dài: ${L} × ${k} = ${L*k} (cm).\nChu vi hình vuông: ${L*k} × 4 = ${cv} (cm).\nĐáp số: ${cv} cm.`},spQ(Q))},
 ()=>{const a=R(2,4),b=R(1,a-1),L=P([2,3,4,5]);const Q=vien(a,b);const cv=2*(a+b)*L;
  return IM({q:`Hình chữ nhật bên được xếp bằng các que tính, mỗi que dài ${L} cm. Tính chu vi hình chữ nhật.`,a:cv+' cm',n:cv,fm:z=>z+' cm',g:`Chiều dài: ${L} × ${a} = ${L*a} (cm); chiều rộng: ${L} × ${b} = ${L*b} (cm).\nChu vi: (${L*a} + ${L*b}) × 2 = ${cv} (cm).\nĐáp số: ${cv} cm.`},spQ(Q))}
))});

/* ---------- A3. Trồng cây thành hàng ---------- */
/* chuẩn hoá toạ độ về khung 8..92, giữ tỉ lệ, làm tròn số nguyên */
const chuan=pts=>{const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const s=84/Math.max(x1-x0,y1-y0,1e-9);const ox=(100-(x1-x0)*s)/2,oy=(100-(y1-y0)*s)/2;return pts.map(p=>[Math.round(ox+(p[0]-x0)*s),Math.round(oy+(p[1]-y0)*s)])};
const xoay=(pts,a)=>pts.map(p=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)]);
const xaDu=pts=>{for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)if(Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1])<17)return false;return true};
/* đa giác s cạnh, mỗi cạnh k cây (cây ở góc dùng chung); them: số cây thêm vào cạnh 0 */
const caDG=(s,k,them)=>{const V=[];for(let i=0;i<s;i++){const a=-Math.PI/2+i*2*Math.PI/s+(s===4?Math.PI/4:0);V.push([Math.cos(a),Math.sin(a)])}
 const pts=V.map(v=>v.slice()),hs=[];for(let i=0;i<s;i++){const A=V[i],B=V[(i+1)%s];const h=[i];const kk=k+(i===0?(them||0):0);for(let j=1;j<kk-1;j++){pts.push([A[0]+(B[0]-A[0])*j/(kk-1),A[1]+(B[1]-A[1])*j/(kk-1)]);h.push(pts.length-1)}h.push((i+1)%s);hs.push(h)}
 return {pts,hs}};
/* m hàng đi qua cây ở giữa, mỗi hàng k cây (k lẻ) */
const caSao=(m,k,them)=>{const pts=[[0,0]],hs=[];const b=(k-1)/2;const a0=Math.random()*Math.PI;for(let i=0;i<m;i++){const a=a0+i*Math.PI/m;const h=[0];const b2=b+(i===0?(them||0):0);for(let j=1;j<=b;j++){pts.push([Math.cos(a)*j,Math.sin(a)*j]);h.push(pts.length-1)}for(let j=1;j<=b2;j++){pts.push([-Math.cos(a)*j,-Math.sin(a)*j]);h.push(pts.length-1)}hs.push(h)}return {pts,hs}};
/* m hàng toả ra từ một cây ở gốc (hình chữ V), mỗi hàng k cây */
const caTia=(m,k,them)=>{const pts=[[0,0]],hs=[];const goc=m===2?[-.5,.5]:[-.75,0,.75];for(let i=0;i<m;i++){const a=-Math.PI/2+goc[i];const h=[0];const kk=k+(i===0?(them||0):0);for(let j=1;j<kk;j++){pts.push([Math.cos(a)*j,Math.sin(a)*j]);h.push(pts.length-1)}hs.push(h)}return {pts,hs}};
/* r hàng song song, mỗi hàng c cây */
const caHang=(r,c,them)=>{const pts=[],hs=[];for(let i=0;i<r;i++){const h=[];const cc=c+(i===0?(them||0):0);for(let j=0;j<cc;j++){pts.push([j,i*1.5]);h.push(pts.length-1)}hs.push(h)}return {pts,hs}};
const spC=figs=>'@img:va2_trongcay:'+figs.map(f=>{const p=chuan(f.pts);f._p=p;return p.map(z=>z.join(',')).join(';')+'/'+f.hs.map(h=>h.join('.')).join(';')}).join(':');
const okC=f=>xaDu(chuan(f.pts));
const xoayC=f=>{if(R(0,1))f.pts=xoay(f.pts,(Math.random()-.5)*0.6);if(R(0,1))f.pts=f.pts.map(p=>[-p[0],p[1]]);return f};
/* sinh một cách trồng ngẫu nhiên có các hàng bằng nhau */
const caNN=()=>{const t=R(0,4);let f,ten;
 if(t===0){const s=R(3,4),k=R(3,s===3?5:4);f=caDG(s,k);ten={loai:'dg',s,k}}
 else if(t===1){const m=R(2,3),k=m===3?3:P([3,5]);f=caSao(m,k);ten={loai:'sao',m,k}}
 else if(t===2){const m=R(2,3),k=R(3,4);f=caTia(m,k);ten={loai:'tia',m,k}}
 else{const r=R(2,4),c=R(2,5);f=caHang(r,c);ten={loai:'hang',m:r,k:c}}
 f=xoayC(f);f.ten=ten;f.n=f.pts.length;f.m=f.hs.length;f.k=ten.k;return okC(f)?f:null};

/* Toán 2 – Bài 72: trồng cây thành hàng – đếm */
them('2',72,{id:'v2a_2_b72_cay',ten:'Ôn tập hình học – trồng cây thành hàng (đếm số cây mỗi hàng)',muc:2,gen:TD(DC,BO(
 ()=>{const f=caNN();if(!f)return null;const t=P(TEN);const ki=R(0,2);
  if(ki===0)return IM({q:`Bác ${t} trồng cây thành các hàng như hình (mỗi đường thẳng là một hàng). Mỗi hàng có mấy cây?`,a:String(f.k),n:f.k,g:`Đếm số cây trên từng đường thẳng (kể cả cây ở chỗ hai hàng gặp nhau).\nMỗi hàng có ${f.k} cây.`},spC([f]));
  if(ki===1)return IM({q:`Bác ${t} trồng cây thành các hàng như hình (mỗi đường thẳng là một hàng). Có bao nhiêu hàng cây?`,a:String(f.m),n:f.m,g:`Mỗi đường thẳng màu xanh là một hàng.\nCó ${f.m} hàng.`},spC([f]));
  return IM({q:`Trong hình, các cây được trồng thành ${f.m} hàng, mỗi hàng ${f.k} cây. Có tất cả bao nhiêu cây?`,a:String(f.n),n:f.n,g:`Đếm từng cây, mỗi cây chỉ đếm một lần (cây chung của hai hàng chỉ tính một lần).\nCó tất cả ${f.n} cây.`},spC([f]))},
 ()=>{const t=R(0,2);let f,k,m,ki;
  const dung=R(0,1)===0,th=dung?0:1;
  if(t===0){const s=R(3,4);k=R(3,4);f=caDG(s,k,th);m=s}else if(t===1){m=2;k=P([3,5]);f=caSao(m,k,th)}else{m=R(2,3);k=3;f=caTia(m,k,th)}
  f=xoayC(f);if(!okC(f))return null;
  return IM({q:`Đúng hay sai? Trong hình, mỗi hàng cây (mỗi đường thẳng) đều có ${k} cây.`,a:dung?'Đúng':'Sai',opts:['Đúng','Sai'],g:dung?`Đếm số cây trên từng hàng (kể cả cây ở chỗ hai hàng gặp nhau): hàng nào cũng có ${k} cây.\nVậy câu đã cho là đúng.`:`Đếm số cây trên từng hàng: có một hàng có ${k+1} cây, các hàng còn lại có ${k} cây.\nVậy câu đã cho là sai.`},spC([f]))},
 ()=>{let f=null;for(let t=0;t<10&&!f;t++)f=caNN();if(!f)return null;
  const dung=R(0,1)===0,sk=dung?0:R(0,2);let N=f.n,M=f.m,K=f.k;if(!dung){if(sk===0)N+=P([-1,1]);else if(sk===1)M+=1;else K+=P([-1,1])}
  return IM({q:`Đúng hay sai? Hình bên có ${N} cây được trồng thành ${M} hàng, mỗi hàng ${K} cây.`,a:dung?'Đúng':'Sai',opts:['Đúng','Sai'],g:`Đếm: có ${f.n} cây, ${f.m} đường thẳng (hàng), mỗi hàng ${f.k} cây.\n`+(dung?'Câu đã cho là đúng.':'Câu đã cho là sai.')},spC([f]))},
 ()=>{/* chọn cách trồng đúng yêu cầu trong 3 hình */
  let f=null;for(let t=0;t<10&&!f;t++)f=caNN();if(!f)return null;const figs=[f];let g=0;
  while(figs.length<3&&g<40){g++;const h=caNN();if(!h)continue;if(figs.some(z=>z.n===h.n&&z.m===h.m&&z.k===h.k))continue;figs.push(h)}if(figs.length<3)return null;
  const ds=TR(figs),j=ds.indexOf(f);
  return IM({q:`Hình nào cho thấy cách trồng ${f.n} cây thành ${f.m} hàng, mỗi hàng ${f.k} cây?`,a:'Hình '+CHU(j),opts:['Hình A','Hình B','Hình C'],g:ds.map((z,i)=>`Hình ${CHU(i)}: ${z.n} cây, ${z.m} hàng, mỗi hàng ${z.k} cây.`).join('\n')+`\nChọn Hình ${CHU(j)}.`},spC(ds))}
))});

/* Toán 2 – Bài 72: trồng cây thành hàng – vận dụng (tính số cây) */
them('2',72,{id:'v2a_2_b72_cay2',ten:'Ôn tập hình học – trồng cây thành hàng (vận dụng, tính số cây)',muc:3,gen:TD(DC,BO(
 ()=>{const s=R(3,4),k0=3,k=R(4,9);let f=xoayC(caDG(s,k0));if(!okC(f))return null;const d=k-2,X=d*s,N=X+s,dg=s===3?'tam giác':'vuông';
  return IM({q:`Hình mẫu: cây trồng quanh vườn hình ${dg}, mỗi cạnh ${k0} cây, ở mỗi góc có 1 cây dùng chung cho hai cạnh. Nếu trồng như vậy mà mỗi cạnh có ${k} cây thì cần tất cả bao nhiêu cây?`,a:String(N),n:N,g:`Mỗi cạnh có ${k} cây, trong đó 2 cây ở hai góc.\nSố cây không ở góc trên mỗi cạnh: ${k} − 2 = ${d} (cây).\nSố cây không ở góc trên ${s} cạnh: ${Array(s).fill(d).join(' + ')} = ${X} (cây).\nSố cây ở góc: ${s} cây.\nTất cả: ${X} + ${s} = ${N} (cây).`},spC([f]))},
 ()=>{const m=R(2,3),k0=3,k=P(m===2?[5,7,9,11]:[5,7,9]);let f=xoayC(caSao(m,k0));if(!okC(f))return null;const d=k-1,X=d*m,N=X+1;
  return IM({q:`Hình mẫu: ${m} hàng cây cùng đi qua cây ở giữa, mỗi hàng ${k0} cây. Nếu mỗi hàng có ${k} cây (vẫn chung cây ở giữa) thì có tất cả bao nhiêu cây?`,a:String(N),n:N,g:`Không tính cây ở giữa, mỗi hàng còn: ${k} − 1 = ${d} (cây).\n${m} hàng: ${Array(m).fill(d).join(' + ')} = ${X} (cây).\nThêm cây ở giữa: ${X} + 1 = ${N} (cây).`},spC([f]))},
 ()=>{const c=P([2,5]),r0=R(2,3),r=R(4,10);let f=xoayC(caHang(r0,c));if(!okC(f))return null;const N=c*r;
  return IM({q:`Hình mẫu: các cây được trồng thành ${r0} hàng, mỗi hàng ${c} cây. Nếu trồng ${r} hàng như thế thì có tất cả bao nhiêu cây?`,a:String(N),n:N,g:`Mỗi hàng có ${c} cây, có ${r} hàng.\nSố cây: ${c} × ${r} = ${N} (cây).\nĐáp số: ${N} cây.`},spC([f]))},
 ()=>{const k=P([5,7,9,11]),N=2*(k-1)+1;let f=xoayC(caSao(2,3));if(!okC(f))return null;const d=(N-1)/2;
  return IM({q:`Có ${N} cây trồng thành 2 hàng cắt nhau như hình mẫu (cây ở chỗ cắt nhau dùng chung), hai hàng có số cây bằng nhau. Mỗi hàng có mấy cây?`,a:String(k),n:k,g:`Không tính cây ở giữa: ${N} − 1 = ${N-1} (cây), chia đều cho 2 hàng: ${N-1} : 2 = ${d} (cây).\nMỗi hàng (kể cả cây ở giữa): ${d} + 1 = ${k} (cây).`},spC([f]))},
 ()=>{const s=R(3,4),k=R(3,4),k2=k+R(1,3);let f=xoayC(caDG(s,k));if(!okC(f))return null;const n1=s*(k-1),n2=s*(k2-1),t=n2-n1;
  return IM({q:`Cây được trồng quanh vườn như hình, mỗi cạnh ${k} cây (cây ở góc dùng chung). Muốn mỗi cạnh có ${k2} cây thì phải trồng thêm bao nhiêu cây?`,a:String(t),n:t,g:`Lúc đầu có ${n1} cây (đếm trên hình).\nMỗi cạnh thêm ${k2} − ${k} = ${k2-k} (cây), có ${s} cạnh: ${Array(s).fill(k2-k).join(' + ')} = ${t} (cây).\nPhải trồng thêm ${t} cây.`},spC([f]))}
))});
})();
;
/* va2_bcd.js – vá đợt 2, mục B (bộ vẽ/lời giải dùng chung), C (YCCĐ lớp 3: có nhớ không quá hai lượt, không liên tiếp), D (lớp 2: có nhớ không quá một lượt).
   Tự biên soạn. Nạp SAU mọi tệp khác (kể cả cttoan.js, chuanhoa.js). Không sửa dữ liệu, không chạy mã động, không chèn HTML; mọi vòng lặp có giới hạn. */
(function(){'use strict';if(typeof TOAN==='undefined')return;
const G=(L,id)=>(TOAN[L]||[]).find(s=>s.id===id);
const baiSo=(L,id)=>{const BT=(typeof BAITOAN!=='undefined'&&BAITOAN[L])||{};for(const b in BT){if((BT[b]||[]).includes(id)){const m=b.match(/\d+/);if(m)return +m[0]}}return 0};

/* ================= B1 + B2: lớp bọc anhTheoMa =================
   B1. th3_luoi:<dài>:<rộng>[:so][:kcm] – tham số MỚI 'kcm' (không chú thích "1 cm²") cho các bài lớp 3 chưa học diện tích (trước Bài 51
       "Diện tích của một hình. Xăng-ti-mét vuông"). Mã cũ không có 'kcm' vẽ y như trước.
   B2. hh:… (lớp 7–9) – nhãn độ dài/góc (chữ 12–13 px) bị nét vẽ/đường tròn chạy qua được dời theo pháp tuyến của đoạn gần nhất
       (nhãn góc chỉ dời trong miền góc, ưu tiên dọc phân giác), mọi nhãn có nền trắng mờ. Hình không có nhãn giữ nguyên. */
const HHN=(()=>{
 const num=(s,k)=>{const m=s.match(new RegExp('\\s'+k+'="(-?[\\d.]+)"'));return m?+m[1]:NaN};
 const cw=(ch,fs)=>/[\s]/.test(ch)?fs*.28:/[°'′,.:;|()]/.test(ch)?fs*.32:/[=+−–<>≈]/.test(ch)?fs*.58:/[A-ZĐ√]/.test(ch)?fs*.66:/[mw]/.test(ch)?fs*.8:fs*.54;
 const twid=(t,fs)=>{let w=0;for(const ch of t)w+=cw(ch,fs);return w};
 const dec=t=>t.replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
 const box=(x,y,w,fs,an)=>{const l=an==='start'?x:an==='end'?x-w:x-w/2;return [l,y-fs*.78,l+w,y+fs*.24]};
 /* giao đoạn thẳng – hình chữ nhật (Liang–Barsky) */
 const segBox=(s,b,pad)=>{let [x1,y1,x2,y2]=s;const X0=b[0]-pad,Y0=b[1]-pad,X1=b[2]+pad,Y1=b[3]+pad;let t0=0,t1=1;const dx=x2-x1,dy=y2-y1;
  for(const [p,q] of [[-dx,x1-X0],[dx,X1-x1],[-dy,y1-Y0],[dy,Y1-y1]]){if(Math.abs(p)<1e-9){if(q<0)return false}else{const r=q/p;if(p<0){if(r>t1)return false;if(r>t0)t0=r}else{if(r<t0)return false;if(r<t1)t1=r}}}return true};
 const cirBox=(c,b,pad)=>{const [cx,cy,r]=c;const X0=b[0]-pad,Y0=b[1]-pad,X1=b[2]+pad,Y1=b[3]+pad;const nx=Math.max(X0,Math.min(cx,X1)),ny=Math.max(Y0,Math.min(cy,Y1));const dmin=Math.hypot(cx-nx,cy-ny);
  const dmax=Math.max(Math.hypot(cx-X0,cy-Y0),Math.hypot(cx-X1,cy-Y0),Math.hypot(cx-X0,cy-Y1),Math.hypot(cx-X1,cy-Y1));return dmin<=r&&dmax>=r};
 const bb=(a,b,pad)=>a[0]-pad<b[2]&&b[0]-pad<a[2]&&a[1]-pad<b[3]&&b[1]-pad<a[3];
 /* cung tròn "M x y A r r 0 0 s x y" → các đoạn nhỏ */
 const arcSeg=(x1,y1,r,sw,x2,y2)=>{const mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy);if(d<1e-6||d>2*r+1e-6)return [[x1,y1,x2,y2]];const h=Math.sqrt(Math.max(0,r*r-d*d/4));
  const ux=-dy/d,uy=dx/d;const cands=[[mx+ux*h,my+uy*h],[mx-ux*h,my-uy*h]];let best=null;
  for(const [cx,cy] of cands){let a1=Math.atan2(y1-cy,x1-cx),a2=Math.atan2(y2-cy,x2-cx);let da=a2-a1;if(sw){if(da<0)da+=2*Math.PI}else{if(da>0)da-=2*Math.PI}if(Math.abs(da)<=Math.PI+1e-6){best=[cx,cy,a1,da];break}}
  if(!best)return [[x1,y1,x2,y2]];const [cx,cy,a1,da]=best,o=[];o.c=[cx,cy,a1,da];let px=x1,py=y1;for(let i=1;i<=8;i++){const a=a1+da*i/8,qx=cx+r*Math.cos(a),qy=cy+r*Math.sin(a);o.push([px,py,qx,qy]);px=qx;py=qy}return o};
 return function(svg,dem){
  if(typeof svg!=='string'||!/^<svg/.test(svg))return svg;
  const Wm=svg.match(/^<svg[^>]*\swidth="([\d.]+)"[^>]*\sheight="([\d.]+)"/);if(!Wm)return svg;const W=+Wm[1],H=+Wm[2];
  const tm=svg.match(/<g transform="translate\((-?[\d.]+),0\)">/);const dl=tm?+tm[1]:0;
  const segs=[],cirs=[],fixed=[],lab=[],arcs=[];
  svg.replace(/<line\s[^>]*>/g,m=>{segs.push([num(m,'x1'),num(m,'y1'),num(m,'x2'),num(m,'y2')]);return m});
  svg.replace(/<circle\s[^>]*>/g,m=>{const r=num(m,'r');if(/fill="none"/.test(m))cirs.push([num(m,'cx'),num(m,'cy'),r]);else fixed.push([num(m,'cx')-r,num(m,'cy')-r,num(m,'cx')+r,num(m,'cy')+r]);return m});
  svg.replace(/<path d="([^"]+)"[^>]*>/g,(m,d)=>{if(/Z\s*$/.test(d)&&!/fill="none"/.test(m))return m;
   const am=d.match(/^M(-?[\d.]+) (-?[\d.]+) A(-?[\d.]+) [\d.]+ 0 0 ([01]) (-?[\d.]+) (-?[\d.]+)$/);if(am){const A_=arcSeg(+am[1],+am[2],+am[3],+am[4],+am[5],+am[6]);A_.forEach(s=>segs.push(s));if(A_.c)arcs.push(A_.c);return m}
   const pts=[...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map(q=>[+q[1],+q[2]]);for(let i=1;i<pts.length;i++)segs.push([pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1]]);return m});
  const RT=/<text\s([^>]*)>([\s\S]*?)<\/text>/g;let m,gh=0;const all=[];
  while((m=RT.exec(svg))&&gh++<400){const at=m[1],x=num(' '+at,'x'),y=num(' '+at,'y'),fsm=at.match(/font-size="([\d.]+)"/),fs=fsm?+fsm[1]:15,an=(at.match(/text-anchor="(\w+)"/)||[])[1]||'start',t=dec(m[2]);
   const w=twid(t,fs)+(/italic/.test(at)?1:0);const o={i0:m.index,i1:m.index+m[0].length,at,raw:m[0],x,y,fs,an,t,w,b:box(x,y,w,fs,an)};all.push(o);
   if((fs===12||fs===13)&&t.trim())lab.push(o);else fixed.push(o.b)}
  if(!lab.length)return svg;
  const bounds=[-dl+1,1,W-dl-1,H-1];
  const hit=(b,self)=>{let n=0;for(const s of segs)if(segBox(s,b,1.2))n++;for(const c of cirs)if(cirBox(c,b,1.2))n++;for(const f of fixed)if(bb(b,f,1))n++;for(const L of lab)if(L!==self&&L.done&&bb(b,L.b,1.5))n++;
   if(b[0]<bounds[0]||b[1]<bounds[1]||b[2]>bounds[2]||b[3]>bounds[3])n+=.5;return n};
  let truoc=0,sau=0;
  for(const L of lab){const h0=hit(L.b,L);truoc+=h0>=1?1:0;
   if(h0>0){/* hướng pháp tuyến của đoạn gần nhất; nhãn góc (12px) ưu tiên dọc phân giác ra xa đỉnh */
    const cx=(L.b[0]+L.b[2])/2,cy=(L.b[1]+L.b[3])/2;let best=null,bd=1e9;
    for(const s of segs){const [x1,y1,x2,y2]=s,dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1;let t=((cx-x1)*dx+(cy-y1)*dy)/l2;t=Math.max(0,Math.min(1,t));const d=Math.hypot(cx-x1-t*dx,cy-y1-t*dy);if(d<bd&&Math.hypot(dx,dy)>12){bd=d;best=s}}
    const dirs=[];if(best){const dx=best[2]-best[0],dy=best[3]-best[1],l=Math.hypot(dx,dy)||1;let nx=-dy/l,ny=dx/l;const x1=best[0],y1=best[1];if((cx-x1)*nx+(cy-y1)*ny<0){nx=-nx;ny=-ny}dirs.push([nx,ny,1],[dx/l,dy/l,1.4],[-dx/l,-dy/l,1.4],[-nx,-ny,2.2])}
    let wedge=null;const inA=(w,x,y)=>{const [vx,vy,a1,da]=w;let a=Math.atan2(y-vy,x-vx)-a1;if(da>=0){a=((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);return a<=da}else{a=((a%(2*Math.PI))-2*Math.PI)%(2*Math.PI);if(a<=-2*Math.PI+1e-12)a+=2*Math.PI;return a>=da}};const inW=(x,y)=>!wedge||inA(wedge,x,y);
    if(L.fs===12){let ac=null,aw=9;for(const a of arcs){const d=Math.hypot(a[0]-cx,a[1]-cy);if(d<75&&d>1&&inA(a,cx,cy)&&Math.abs(a[3])<aw){aw=Math.abs(a[3]);ac=a}}if(ac){const d=Math.hypot(ac[0]-cx,ac[1]-cy);dirs.push([(cx-ac[0])/d,(cy-ac[1])/d,.9]);wedge=ac}}
    for(let k=0;k<16;k++)dirs.push([Math.cos(k*Math.PI/8),Math.sin(k*Math.PI/8),1.7]);
    let pick=null,pc=1e9,pv=h0,pd=0;
    for(let d=2;d<=(wedge?90:64);d+=2)for(const [ux,uy,wt] of dirs){const c=d*wt;if(c>=pc||(wt>1.3&&wt<1.5&&d>30))continue;if(!inW(cx+ux*d,cy+uy*d))continue;const b=[L.b[0]+ux*d,L.b[1]+uy*d,L.b[2]+ux*d,L.b[3]+uy*d];const v=hit(b,L);if(v===0){pick=[ux*d,uy*d];pc=c}else if(v<pv){pv=v;pd=[ux*d,uy*d]}}
    if(!pick&&pd&&pv<1)pick=pd;
    if(pick){L.x+=pick[0];L.y+=pick[1];L.b=[L.b[0]+pick[0],L.b[1]+pick[1],L.b[2]+pick[0],L.b[3]+pick[1]]}}
   L.done=1;sau+=hit(L.b,L)>=1?1:0}
  /* ghép lại: thay toạ độ chữ + chèn nền trắng mờ ngay trước nhãn */
  let out='',p=0;for(const o of all){if(!lab.includes(o))continue;out+=svg.slice(p,o.i0);
   const at=o.at.replace(/(^|\s)x="[^"]*"/,'$1x="'+o.x.toFixed(1)+'"').replace(/(^|\s)y="[^"]*"/,'$1y="'+o.y.toFixed(1)+'"');
   out+='<rect x="'+(o.b[0]-1.5).toFixed(1)+'" y="'+(o.b[1]-.5).toFixed(1)+'" width="'+(o.b[2]-o.b[0]+3).toFixed(1)+'" height="'+(o.b[3]-o.b[1]+1).toFixed(1)+'" rx="2" fill="#fff" fill-opacity="0.82"/>'+o.raw.replace(o.at,at);p=o.i1}
  out+=svg.slice(p);if(dem){dem.truoc+=truoc;dem.sau+=sau;dem.nhan+=lab.length}return out}})();
const boCm2=svg=>{const m=svg.match(/<rect x="([\d.]+)" y="[\d.]+" width="[\d.]+" height="[\d.]+" rx="0" fill="#fff59d" stroke="#f9a825" stroke-width="[\d.]+"\/><text [^>]*>1 cm²<\/text>(?=<\/svg>$)/);if(!m)return svg;
 const W=Math.round(+m[1]+10);let s=svg.slice(0,m.index)+svg.slice(m.index+m[0].length);
 s=s.replace(/^(<svg[^>]*\swidth=")[\d.]+(")/,'$1'+W+'$2').replace(/(viewBox="0 0 )[\d.]+( [\d.]+")/,'$1'+W+'$2').replace(/^(<svg[^>]*><rect width=")[\d.]+(")/,'$1'+W+'$2');return s};
if(typeof window.anhTheoMa==='function'&&!window.anhTheoMa._va2){const A0=window.anhTheoMa;
 const A1=function(spec){try{const sp=String(spec||'').replace(/^@img:/,'');
   if(/^th3_luoi:/.test(sp)&&/:kcm(?=:|$)/.test(sp)){const r=A0.call(this,sp.replace(/:kcm(?=:|$)/g,''));return typeof r==='string'&&r?boCm2(r):r}
   if(/^hh:/.test(sp)){const r=A0.apply(this,arguments);if(typeof r!=='string'||!r)return r;try{const o=HHN(r);return typeof o==='string'&&/^<svg[\s\S]*<\/svg>$/.test(o)?o:r}catch(e){return r}}
  }catch(e){}return A0.apply(this,arguments)};
 A1._va2=1;window.anhTheoMa=A1}
/* các bộ sinh lớp 3 trước Bài 51 có lưới ô vuông: thêm 'kcm' vào mã hình */
const themKcm=it=>{if(!it||typeof it!=='object')return it;const fx=c=>typeof c==='string'&&/^@img:th3_luoi:/.test(c)&&!/:kcm(?=:|$)/.test(c)?c+':kcm':c;
 if(it._sp&&fx(it._sp)!==it._sp)it._sp=fx(it._sp);
 if(it.imgId&&fx(it.imgId)!==it.imgId){it.imgId=fx(it.imgId);const im=window.anhTheoMa(it.imgId);if(im)it.img=im}
 else if(typeof it.img==='string'&&/^@img:th3_luoi:/.test(it.img))it.img=fx(it.img);
 else if(typeof it.img==='string'&&/^<svg/.test(it.img)&&/>1 cm²<\/text><\/svg>$/.test(it.img)&&/fill="#fff59d"/.test(it.img))it.img=boCm2(it.img);
 return it};
for(const s of (TOAN['3']||[])){const b=baiSo('3',s.id);if(!b||b>=51||s._va2kcm)continue;const g0=s.gen;if(typeof g0!=='function')continue;s._va2kcm=1;s.gen=function(){return themKcm(g0.apply(this,arguments))}}
/* (khai báo để công cụ thử nhận id) */ G('3','c3_b20_1');G('3','th3_cv_luoi');G('3','hinh3');

/* ================= B3: t9_nc2 – lời giải theo cách viết SGK (ẩn x thường, 1/x₁ viết thành phân số) ================= */
{const s=G('9','t9_nc2');if(s&&!s._va2){const g0=s.gen;s._va2=1;
 const so=v=>(v<0?'−':'')+Math.abs(v),ps=v=>v<0?'('+so(v)+')':String(v);
 const PTx=(S,P)=>{let t='x²';if(S)t+=(S>0?' − ':' + ')+(Math.abs(S)===1?'':Math.abs(S))+'x';if(P)t+=(P<0?' − ':' + ')+Math.abs(P);return t+' = 0'};
 const ss=t=>String(t==null?'':t).replace(/X²/g,'x²').replace(/(\d|\s)X(?![\wÀ-ỹ])/g,'$1x').replace(/X₁/g,'x₁').replace(/X₂/g,'x₂').replace(/1\/x₁/g,'1/(x₁)').replace(/1\/x₂/g,'1/(x₂)').replace(/\(m \)/g,'m').replace(/ {2,}/g,' ');
 s.gen=function(){const it=g0.apply(this,arguments);if(!it)return it;
  const mm=/^Tìm hai số/.test(String(it.q||''))&&String(it.q).match(/tổng[^\d−–-]*([−–-]?\d+)[^]*?tích[^\d−–-]*([−–-]?\d+)/);
  if(mm){const S=+mm[1].replace(/[−–]/,'-'),P=+mm[2].replace(/[−–]/,'-'),D=S*S-4*P,r=Math.round(Math.sqrt(Math.max(0,D)));
   if(D>=0&&r*r===D){const x1=(S+r)/2,x2=(S-r)/2;if(Number.isInteger(x1)&&Number.isInteger(x2)){
    it.a=x1===x2?'Hai số đều bằng '+so(x1):'Hai số là '+so(x2)+' và '+so(x1);it.n=x2;
    it.g='Hai số cần tìm là hai nghiệm của phương trình '+PTx(S,P)+'.\nΔ = '+ps(-S)+'² − 4 · '+ps(P)+' = '+so(D)+'.\n'+
     (D===0?'Phương trình có nghiệm kép x₁ = x₂ = '+ps(S)+'/2 = '+so(x1)+'.\nVậy hai số cần tìm đều bằng '+so(x1)+'.':
      '√Δ = '+r+'; x₁ = ('+so(S)+' + '+r+')/2 = '+so(x1)+'; x₂ = ('+so(S)+' − '+r+')/2 = '+so(x2)+'.\nVậy hai số cần tìm là '+so(x2)+' và '+so(x1)+'.');
    it.q=ss(it.q);return it}}}
  it.q=ss(it.q);if(typeof it.a==='string')it.a=ss(it.a);if(it.g)it.g=ss(it.g);return it}}}

/* ================= C + D: YCCĐ lớp 3 (có nhớ không quá hai lượt, không liên tiếp) và lớp 2 (có nhớ không quá một lượt) =================
   Kiểm mọi phép cộng/trừ/nhân (với số một chữ số) ghi trong đề và lời giải; nếu vi phạm thì sinh lại số liệu (giữ nguyên dạng câu),
   tối đa 80 lần, ưu tiên câu cùng kiểu (cùng khung đề, cùng có hình/phương án); quy ước: nhớ ở cột cao nhất (viết luôn) không tính là một lượt nhớ; phép ± 1 (số liền trước/sau) không xét. */
const NHO=(()=>{
const dg=n=>String(n).split('').reverse().map(Number);
/* nhớ của cột cao nhất (viết luôn cả số) không tính là một lượt nhớ */
const add=(a,b)=>{const A=dg(a),B=dg(b),L=Math.max(A.length,B.length);let c=0,cs=[];for(let i=0;i<L;i++){const s=(A[i]||0)+(B[i]||0)+c;c=s>=10?1:0;cs.push(i<L-1?c:0)}return cs};
const sub=(a,b)=>{if(b>a)return null;const A=dg(a),B=dg(b);let c=0,cs=[];for(let i=0;i<A.length;i++){const s=A[i]-(B[i]||0)-c;c=s<0?1:0;cs.push(c)}return cs};
const mul=(a,k)=>{if(k>9||k<2)return null;const A=dg(a);let c=0,cs=[];for(let i=0;i<A.length;i++){const s=A[i]*k+c;c=Math.floor(s/10);cs.push(i<A.length-1&&c?1:0)}return cs};
const vp=(cs,max,lt)=>{if(!cs)return 0;const n=cs.filter(Boolean).length;if(n>max)return 'nhớ '+n+' lượt';if(lt)return 0;for(let i=1;i<cs.length;i++)if(cs[i]&&cs[i-1])return 'nhớ liên tiếp';return 0};
const num=s=>+s.replace(/[  ]/g,'');
const N='(\\d{1,3}(?:[ \\u00a0]\\d{3})+|\\d+)';
const RE=new RegExp('(?<![\\d,\\/.]|(?:[+−–×]|\\d\\s:)\\s{0,2}|(?:[+−–×]|\\d\\s:)\\s{0,2}\\d{1,3}[ \\u00a0])'+N+'\\s?([+−–×])\\s?'+N+'(?![\\d,\\/]|\\s?[×:]\\s?\\d|[ \\u00a0]\\d)','g');
function kt(txt,lop){const out=[];txt=String(txt||'');let m;RE.lastIndex=0;let g=0;while((m=RE.exec(txt))&&g++<60){const a=num(m[1]),op=m[2],b=num(m[3]);let r=0;
 if(a>1&&b>1){if(op==='+')r=vp(add(a,b),lop===2?1:2,lop===2);else if(op==='×'){if(b<=9)r=vp(mul(a,b),2,false);else if(a<=9)r=vp(mul(b,a),2,false)}else{const c=sub(a,b);if(c)r=vp(c,lop===2?1:2,lop===2)}}
 if(r)out.push(m[0]+' ['+r+']');RE.lastIndex=m.index+m[1].length}return out}
return {add,sub,mul,kt}})();
/* lời giải mà genItem sẽ gắn (LG[id]) khi bộ sinh không tự trả it.g – phải kiểm cả phép tính trong đó (bài giải có lời văn, tìm x…) */
const lgOf=(it,id)=>{if(it.g||!id)return '';try{const f=window.LG&&window.LG[id];return typeof f==='function'?String(f(it)||''):''}catch(e){return ''}};
const soVP=(it,L,id)=>!it?1e9:NHO.kt(it.q,L).length+NHO.kt(it.g||lgOf(it,id),L).length+(typeof it.a==='string'?NHO.kt(it.a,L).length:0);
/* giữ đúng kiểu câu khi sinh lại: cùng có/không hình, có/không phương án, có/không mô phỏng, cùng 'khung' đề (bỏ số) */
const co=it=>(it.img||it._sp||it.imgId?'h':'')+(it.opts?'o':'')+(it.sim?'s':'');
const kieu=it=>co(it)+'|'+String(it.q||'').replace(/\p{Lu}[\p{Ll}\p{M}]*/gu,'T').replace(/[\d\s.,]+/g,'#').slice(-60);
const bocNho=L=>{for(const s of (TOAN[String(L)]||[])){if(s._va2nho||typeof s.gen!=='function')continue;const g0=s.gen;s._va2nho=1;
 s.gen=function(){let dau=null,sig='',sc='',c2=null,c3=null,best=null,bv=1e9;
  for(let k=0;k<80;k++){const it=g0.apply(this,arguments);if(!it)continue;const v=soVP(it,L,s.id);
   if(!dau){if(v===0)return it;dau=it;sig=kieu(it);sc=co(it);best=it;bv=v;continue}
   if(v===0){if(kieu(it)===sig)return it;if(co(it)===sc){if(!c2)c2=it}else if(!c3)c3=it}else if(co(it)===sc&&v<bv){bv=v;best=it}
   if(c2&&k>=30)return c2}
  return c2||c3||best||dau}}};
/* D – c2_b58_1 (lớp 2): dạng "còn phải đi bao nhiêu ki-lô-mét" từng dùng 100 − d (trừ có nhớ hai lượt) → chọn lại quãng đường trong phạm vi 100,
   100 km chỉ đi với số tròn chục (nhớ ≤ 1 lượt); thêm quãng đường không tròn chục để đề đa dạng. */
{const s=G('2','c2_b58_1');if(s&&!s._va2qd){const g0=s.gen;s._va2qd=1;const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 s.gen=function(){let it=g0.apply(this,arguments);/* tăng tỉ lệ dạng quãng đường (nhiều biến thể nhất) để bộ đạt ≥120 câu khác nhau/200 */if(Math.random()<.2)for(let k=0;k<8&&!(it&&typeof it.q==='string'&&/^Nhà .+? cách khu vui chơi \d+ km\./.test(it.q));k++)it=g0.apply(this,arguments);if(!it||typeof it.q!=='string')return it;const m=it.q.match(/^Nhà (.+?) cách khu vui chơi (\d+) km\./);if(!m)return it;
  let T,d;if(Math.random()<.15){T=100;d=R(1,9)*10}else{T=R(25,99);d=R(5,T-5)}
  const q=it.q.replace(/cách khu vui chơi \d+ km/,'cách khu vui chơi '+T+' km').replace(/đi được \d+ km/,'đi được '+d+' km');
  return {...it,q,a:(T-d)+' km',n:T-d,g:T+' − '+d+' = '+(T-d)+' (km)'}}}}
bocNho(3);bocNho(2);
window.TLGV_NHO=NHO;
/* (khai báo để công cụ thử nhận id) */ G('3','tb3_56_1');G('3','tb3_64_1');G('3','tb3_70_1');G('2','tb2_60_1');
})();
;
