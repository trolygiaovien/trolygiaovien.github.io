/* sim_moi_toan.js – MÔ PHỎNG TƯƠNG TÁC MỚI TOÁN 1–5 (KNTT) – đợt nâng cấp 2, id tiền tố m2toan_. Tự biên soạn (hình, chữ, mã).
   Nạp sau hinhanh.js (TLGV_SIM). Mỗi mô phỏng có trường gv = gợi ý dạy học (mục tiêu, câu hỏi gợi mở, các bước, củng cố). */
(function(){'use strict';if(typeof window==='undefined'||!window.TLGV_SIM)return;const S=window.TLGV_SIM,K=S.K;
/* ---------- tiện ích chung ---------- */
const N=x=>(+x).toFixed(1);
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const TX=(x,y,s,o={})=>`<text x="${N(x)}" y="${N(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||16}" fill="${o.m||'#263238'}"${o.d?' font-weight="bold"':''}${o.mono?' font-family="Courier New, monospace"':''}>${E(s)}</text>`;
const RC=(x,y,w,h,f,m,r,sw)=>`<rect x="${N(x)}" y="${N(y)}" width="${N(Math.max(0,w))}" height="${N(Math.max(0,h))}" rx="${r||0}" fill="${f||'none'}" stroke="${m||'none'}" stroke-width="${sw||1.5}"/>`;
const LN=(x1,y1,x2,y2,m,w,d)=>`<line x1="${N(x1)}" y1="${N(y1)}" x2="${N(x2)}" y2="${N(y2)}" stroke="${m||'#263238'}" stroke-width="${w||1.6}"${d?' stroke-dasharray="'+d+'"':''}/>`;
const CI=(x,y,r,f,m,w)=>`<circle cx="${N(x)}" cy="${N(y)}" r="${N(Math.max(0,r))}" fill="${f||'none'}" stroke="${m||'none'}" stroke-width="${w||1.2}"/>`;
const PG=(pts,f,m,w)=>`<polygon points="${pts.map(p=>N(p[0])+','+N(p[1])).join(' ')}" fill="${f||'none'}" stroke="${m||'#263238'}" stroke-width="${w||1.6}"/>`;
const kep=(x,a,b)=>Math.max(a,Math.min(b,Math.round(+x||0)));
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
/* số kiểu SGK: từ 10 000 trở lên tách lớp bằng dấu cách; số thập phân dùng dấu phẩy */
const NS=x=>{x=Math.round(+x||0);const s=String(Math.abs(x));return (x<0?'−':'')+(Math.abs(x)>=10000?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s)};
const TP=(x,d)=>{let r=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(r.includes('.'))r=r.replace(/\.?0+$/,'');if(r==='-0')r='0';const p=r.split('.');p[0]=Math.abs(+p[0])>=10000?p[0].replace(/\B(?=(\d{3})+(?!\d))/g,' '):p[0];return p.join(',')};
const MUI=(x1,y1,x2,y2,m,w)=>K.mui(x1,y1,x2,y2,m||'#263238',w||2);
const OQ=(x,y,w,h,c)=>RC(x-w/2,y-h/2,w,h,'#fff8e1','#f9a825',6,2)+TX(x,y+(c||18)*0.36,'?',{c:c||18,d:1,m:'#ef6c00'});
const SO=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
const MAU=['#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa','#00897b','#f4511e','#3949ab','#c0ca33','#6d4c41'];
/* đồ vật nhỏ tự vẽ (tâm x,y) */
const V={
 tao:(x,y,k,c)=>`<g transform="translate(${N(x)} ${N(y)}) scale(${(k||1).toFixed(3)})"><circle cx="0" cy="2" r="12" fill="${c||'#ef5350'}" stroke="#b71c1c" stroke-width="1.1"/><path d="M0 -9 q2 -6 5 -8" stroke="#6d4c41" stroke-width="2" fill="none"/><ellipse cx="6" cy="-10" rx="5" ry="2.5" fill="#66bb6a"/><ellipse cx="-4" cy="-2" rx="2.5" ry="4" fill="#fff" opacity=".45"/></g>`,
 cham:(x,y,r,c)=>CI(x,y,r,c||'#ef5350','rgba(0,0,0,.25)',1),
 hoa:(x,y,k,c)=>{let s='';for(let i=0;i<5;i++){const a=i*72*Math.PI/180;s+=CI(7*Math.cos(a),7*Math.sin(a)-2,5.5,c||'#f06292','#ad1457',0.8)}return `<g transform="translate(${N(x)} ${N(y)}) scale(${(k||1).toFixed(3)})">${s}${CI(0,-2,4,'#fdd835','#f9a825',1)}</g>`},
 que:(x,y,h)=>RC(x,y,5,h||50,'#ffe0b2','#e65100',1.5,1),
 bo:(x,y,h)=>{h=h||50;let t='';for(let i=0;i<10;i++)t+=RC(x+i*2.2,y,4,h,'#ffcc80','#e65100',1.5,0.7);return t+RC(x-2,y+h*0.42,28,6,'#e53935','#b71c1c',2,1)},
 dv:(x,y,a,c)=>RC(x,y,a,a,c||'#ffe082','#f57f17',1,1),
 chuc:(x,y,a,c)=>{let s=RC(x,y,a,10*a,c||'#90caf9','#1565c0',1,1.2);for(let i=1;i<10;i++)s+=LN(x,y+i*a,x+a,y+i*a,'#1565c0',0.6);return s},
 tram:(x,y,a,c)=>{let s=RC(x,y,10*a,10*a,c||'#a5d6a7','#2e7d32',1,1.2);for(let i=1;i<10;i++)s+=LN(x,y+i*a,x+10*a,y+i*a,'#2e7d32',0.5)+LN(x+i*a,y,x+i*a,y+10*a,'#2e7d32',0.5);return s}
};
/* sơ đồ đoạn thẳng: đoạn từ x1 đến x2 ở độ cao y, vạch hai đầu, nhãn trên hoặc dưới (ngoặc) */
const DOAN=(x1,x2,y,m,w)=>LN(x1,y,x2,y,m||'#1565c0',w||4)+LN(x1,y-7,x1,y+7,m||'#1565c0',2)+LN(x2,y-7,x2,y+7,m||'#1565c0',2);
const NGOAC=(x1,x2,y,len,lab,o={})=>{const d=o.duoi?1:-1,h=10*d;return `<path d="M${N(x1)} ${N(y)} q0 ${N(h)} ${N(Math.min(12,(x2-x1)/4))} ${N(h)} L${N((x1+x2)/2-6)} ${N(y+h)} q6 0 6 ${N(h*0.7)} q0 ${N(-h*0.7)} 6 ${N(-h*0.7)} L${N(x2-Math.min(12,(x2-x1)/4))} ${N(y+h)} q${N(Math.min(12,(x2-x1)/4))} 0 ${N(Math.min(12,(x2-x1)/4))} ${N(-h)}" fill="none" stroke="${o.m||'#455a64'}" stroke-width="1.5"/>`+TX((x1+x2)/2,y+d*(len||30)+(d>0?6:0),lab,{c:o.c||15,d:1,m:o.m||'#37474f'})};
/* đếm lượt nhớ theo YCCĐ CT 2018: trả về mảng 0/1 từng hàng (cộng: có nhớ sang hàng trên; trừ: có “lấy thêm 10”) */
const LUOT=(a,b,cong)=>{const A=String(a).split('').reverse().map(Number),B=String(b).split('').reverse().map(Number);let c=0;const r=[];for(let i=0;i<Math.max(A.length,B.length);i++){const x=A[i]||0,y=(B[i]||0)+c;c=cong?(x+y>=10?1:0):(x<y?1:0);r.push(c)}return r};
const LUOTN=(a,b)=>{const A=String(a).split('').reverse().map(Number);let c=0;const r=[];for(let i=0;i<A.length;i++){c=Math.floor((A[i]*b+c)/10);r.push(i<A.length-1&&c>0?1:0)}return r};
const DATLUOT=(r,q)=>{if(!q)return true;const n=r.filter(x=>x).length;if(q.min!=null&&n<q.min)return false;if(q.max!=null&&n>q.max)return false;if(q.lt===0&&r.some((x,i)=>x&&r[i+1]))return false;return true};
const MOTLUOT=(r,q,lop)=>{const n=r.filter(x=>x).length;if(!n)return 'không nhớ';return 'có nhớ ('+n+' lượt'+(r.some((x,i)=>x&&r[i+1])?', liền nhau':'')+')'+(q&&!DATLUOT(r,q)&&n>(q.min||0)?' – vượt mức SGK lớp '+lop:'')};
const HANG=['Đơn vị','Chục','Trăm','Nghìn','Chục nghìn','Trăm nghìn','Triệu','Chục triệu','Trăm triệu'];
const gv=(muctieu,hoi,buoc,cungco)=>({muctieu,hoi,buoc,cungco});
const T=o=>S.them(Object.assign({mon:'Toán'},o));

/* ================= KHUÔN 1: ĐẶT TÍNH CỘNG / TRỪ (từng hàng, có nhớ) ================= */
function cotCT(o){const cong=o.op==='+',W=620,H=360;
 const kn=v=>{/* không nhớ: chữ số của số thứ hai không làm phát sinh nhớ */const A=String(v.a),B=String(v.b).padStart(A.length,'0').slice(-A.length);let r='';for(let i=0;i<A.length;i++){const x=+A[i],y=+B[i];r+=String(cong?Math.min(y,9-x):Math.min(y,x))}v.b=+r};
 const phan=(a,b)=>{const A=String(a),B=String(b),n=cong?Math.max(A.length,B.length):A.length,da=[],db=[];for(let i=0;i<n;i++){da.push(+(A[A.length-1-i]||0));db.push(+(B[B.length-1-i]||0))}
  const kq=[],nho=[],loi=[];let c=0;for(let i=0;i<n;i++){const last=i===n-1;if(cong){const s=da[i]+db[i]+c;
    let l;if(i<B.length)l=da[i]+' cộng '+db[i]+' bằng '+(da[i]+db[i]);else l='Hạ '+da[i];if(c)l+=(i<B.length?', thêm 1 bằng '+s:', thêm 1 bằng '+s);
    if(last&&s>=10){kq.push(s);l+=', viết '+s;nho.push(0)}else{kq.push(s%10);l+=', viết '+(s%10)+(s>=10?', nhớ 1':'');nho.push(s>=10?1:0)}c=s>=10?1:0;loi.push(l)}
   else{const sub=db[i]+c;let l='';if(c&&i<B.length)l=db[i]+' thêm 1 bằng '+sub+'; ';const lay=da[i]<sub;const tb=lay?da[i]+10:da[i];
    if(i>=B.length&&!c)l='Hạ '+da[i]+', viết '+da[i];else l+=(lay?da[i]+' không trừ được '+sub+', lấy 1'+da[i]+' trừ '+sub:tb+' trừ '+sub)+' bằng '+(tb-sub)+', viết '+(tb-sub)+(lay?', nhớ 1':'');
    kq.push(tb-sub);nho.push(lay?1:0);c=lay?1:0;loi.push(l)}}
  return {n,da,db,kq,nho,loi,A,B}};
 T({id:o.id,lop:[o.lop],bai:o.bai,ten:o.ten,mota:o.mota,kt:[W,H],hoatHinh:true,gv:o.gv,
  tham:{a:{min:o.a[0],max:o.a[1],buoc:1,mac:o.a[2],ten:cong?'Số hạng 1':'Số bị trừ'},b:{min:o.b[0],max:o.b[1],buoc:1,mac:o.b[2],ten:cong?'Số hạng 2':'Số trừ'}},
  trangthai:()=>({k:0,tg:0}),
  khiDoi:(v,st)=>{if(!cong&&v.b>v.a)v.b=v.a;if(o.tong&&cong&&v.a+v.b>o.tong){v.b=o.tong-v.a;if(v.b<o.b[0]){v.b=o.b[0];v.a=o.tong-o.b[0]}}if(o.khongnho){const b0=v.b;kn(v);if(v.b<o.b[0]){/* giữ số thứ hai, chỉnh số thứ nhất cho không nhớ */v.b=b0;const A=String(v.a),B=String(b0).padStart(A.length,'0');let r='';for(let i=0;i<A.length;i++){const x=+A[i],y=+B[i];r+=String(cong?Math.min(x,9-y):Math.max(x,y))}v.a=Math.max(o.a[0],Math.min(o.a[1],+r));kn(v);if(v.b<o.b[0])v.b=o.b[0]}}if(!cong&&v.b>v.a)v.b=v.a;st.k=0;st.tg=0},
  buoc:(v,st,dt)=>{st.tg+=dt;st.k=Math.floor(st.tg/1.2)},
  nut:[{ten:'Bước tiếp ▸',lam:(v,st)=>{st.k=Math.floor(st.tg/1.2)+1;st.tg=st.k*1.2}},{ten:'Làm lại',lam:(v,st)=>{st.k=0;st.tg=0}},
   {ten:'Số khác',lam:(v,st)=>{for(let z=0;z<3000;z++){const a=R(o.a[0],o.a[1]),b=R(o.b[0],Math.min(o.b[1],cong?(o.tong?o.tong-a:o.b[1]):a));if(b<o.b[0])continue;const w={a,b};if(o.khongnho){kn(w);if(w.b<o.b[0])continue}if(!DATLUOT(LUOT(w.a,w.b,cong),o.nho))continue;v.a=w.a;v.b=w.b;break}st.k=0;st.tg=0}}],
  ve:(v,st)=>{let a=v.a,b=v.b;if(!cong&&b>a)b=a;const P=phan(a,b),n=P.n,k=Math.min(st.k,n),cw=Math.max(n,String(cong?a+b:a).length)>=7?40:46,xr=330,y0=92;let s='';
   const cols=Math.max(n,String(cong?a+b:a).length);
   for(let i=0;i<cols;i++){const x=xr-i*cw;s+=RC(x-cw/2+2,24,cw-4,40,i<k?'#fff3e0':'#eceff1','#b0bec5',6,1)+TX(x,49,HANG[i].replace(' nghìn',' ng.').replace('Đơn vị','Đ.vị'),{c:i>2?10.5:12.5,m:'#455a64'})}
   s+=RC(xr-cols*cw+cw/2-6,y0-4,cols*cw+12,4*44+6,'#fafafa','#e0e0e0',10,1);
   const dg=(str,y,m)=>{let t='';for(let i=0;i<str.length;i++)t+=TX(xr-(str.length-1-i)*cw,y,str[i],{c:36,d:1,m:m||'#263238',mono:1});return t};
   s+=dg(P.A,y0+40)+dg(P.B,y0+88,'#1565c0')+TX(xr-cols*cw-4,y0+66,cong?'+':'−',{c:38,d:1,m:'#c62828'});
   s+=LN(xr-cols*cw+cw/2-14,y0+100,xr+cw/2,y0+100,'#263238',2.5);
   const Lk=String(cong?a+b:a-b).length;for(let i=0;i<k;i++){const x=xr-i*cw,kq=String(P.kq[i]);const ex=i===n-1?kq:kq.slice(-1);if(!cong&&i>=Lk&&k>=n)continue;for(let j=0;j<ex.length;j++)s+=TX(x-(ex.length-1-j)*cw,y0+142,ex[j],{c:36,d:1,m:'#2e7d32',mono:1});
    if(P.nho[i])s+=cong?TX(x-cw+16,y0+6,'1',{c:15,d:1,m:'#e65100'})+CI(x-cw+16,y0+1,9,'none','#e65100',1.2):TX(x-cw+19,y0+64,'1',{c:13,d:1,m:'#e65100'})+CI(x-cw+19,y0+59.5,8,'none','#e65100',1.2)}
   if(k<n){const x=xr-k*cw;s+=RC(x-cw/2+2,y0+8,cw-4,146,'rgba(255,193,7,.16)','#ffb300',6,2)}
   const kqd=cong?a+b:a-b;
   s+=RC(400,92,206,236,'#e8f5e9','#a5d6a7',12,1.5)+TX(503,116,'Cách làm',{c:15,d:1,m:'#2e7d32'});
   const lines=[];if(k===0)lines.push('Viết các chữ số cùng hàng thẳng cột với nhau.','Tính từ phải sang trái','(bắt đầu từ hàng đơn vị).','Bấm “Bước tiếp” hoặc ▶ Chạy.');
   else{for(let i=Math.max(0,k-3);i<k;i++)lines.push('• '+HANG[i]+': '+P.loi[i]);if(k>=n)lines.push('Vậy '+NS(a)+(cong?' + ':' − ')+NS(b)+' = '+NS(kqd)+'.')}
   let yy=140;const wrap=(str)=>{const w=str.split(' ');let cur='',out=[];w.forEach(x=>{if((cur+' '+x).trim().length>28){out.push(cur);cur=x}else cur=(cur+' '+x).trim()});if(cur)out.push(cur);return out};
   lines.forEach(l=>wrap(l).forEach(z=>{if(yy<322)s+=TX(412,yy,z,{c:12.5,a:'start',m:'#263238'});yy+=17}));
   if(k>=n)s+=TX(190,y0+212,NS(a)+(cong?' + ':' − ')+NS(b)+' = '+NS(kqd),{c:22,d:1,m:'#1b5e20'});
   if(!cong&&v.b>v.a)s+=TX(190,y0+222,'Số trừ không lớn hơn số bị trừ',{c:13,m:'#c62828'});
   {const r=LUOT(a,b,cong),nl=r.filter(x=>x).length;if(o.nho&&!DATLUOT(r,o.nho)&&nl>(o.nho.min||0))s+=TX(190,y0+238,'Lưu ý: '+nl+' lượt nhớ'+(r.some((x,i)=>x&&r[i+1])?' liền nhau':'')+' – vượt mức SGK lớp '+o.lop,{c:12,m:'#e65100'})}
   return s},
  so:(v)=>{const a=v.a,b=Math.min(v.b,cong?v.b:v.a),P=phan(a,b);const co=P.nho.some(x=>x);return [['Phép tính',NS(a)+(cong?' + ':' − ')+NS(b)],['Kết quả',NS(cong?a+b:a-b)],['Loại',co?MOTLUOT(LUOT(a,b,cong),o.nho,o.lop):'không nhớ'],['Thử lại',cong?NS(a+b)+' − '+NS(b)+' = '+NS(a):NS(a-b)+' + '+NS(b)+' = '+NS(a)]]}})}

/* ================= KHUÔN 2: ĐẶT TÍNH NHÂN với số có một chữ số ================= */
function cotNhan(o){T({id:o.id,lop:[o.lop],bai:o.bai,ten:o.ten,mota:o.mota,kt:[620,340],hoatHinh:true,gv:o.gv,
 tham:{a:{min:o.a[0],max:o.a[1],buoc:1,mac:o.a[2],ten:'Thừa số 1'},b:{min:2,max:9,buoc:1,mac:o.b,ten:'Thừa số 2'}},
 trangthai:()=>({k:0,tg:0}),khiDoi:(v,st)=>{if(o.maxTich&&v.a*v.b>o.maxTich)v.a=Math.max(o.a[0],Math.floor(o.maxTich/v.b));st.k=0;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt;st.k=Math.floor(st.tg/1.3)},
 nut:[{ten:'Bước tiếp ▸',lam:(v,st)=>{st.k=Math.floor(st.tg/1.3)+1;st.tg=st.k*1.3}},{ten:'Làm lại',lam:(v,st)=>{st.k=0;st.tg=0}},{ten:'Số khác',lam:(v,st)=>{for(let z=0;z<3000;z++){const b=R(2,9),a=R(o.a[0],o.maxTich?Math.min(o.a[1],Math.floor(o.maxTich/b)):o.a[1]);if(a<o.a[0])continue;if(!DATLUOT(LUOTN(a,b),o.nho))continue;v.a=a;v.b=b;break}st.k=0;st.tg=0}}],
 ve:(v,st)=>{const A=String(v.a),b=v.b,n=A.length,k=Math.min(st.k,n),cw=String(v.a*v.b).length>=7?40:46,xr=320,y0=70;let s='',c=0;const loi=[],kq=[],nho=[];
  for(let i=0;i<n;i++){const d=+A[n-1-i],p=d*b,q=p+c;let l=b+' nhân '+d+' bằng '+p+(c?', thêm '+c+' bằng '+q:'');if(i===n-1){kq.push(String(q));l+=', viết '+q}else{kq.push(String(q%10));l+=', viết '+(q%10)+(q>=10?', nhớ '+Math.floor(q/10):'')}nho.push(Math.floor(q/10));c=Math.floor(q/10);loi.push(l)}
  const tong=String(v.a*b),cols=Math.max(n,tong.length);
  for(let i=0;i<cols;i++){const x=xr-i*cw;s+=RC(x-cw/2+2,14,cw-4,36,'#eceff1','#b0bec5',6,1)+TX(x,37,HANG[i].replace(' nghìn',' ng.').replace('Đơn vị','Đ.vị'),{c:i>2?10.5:12.5,m:'#455a64'})}
  for(let i=0;i<n;i++)s+=TX(xr-(n-1-i)*cw,y0+40,A[i],{c:36,d:1,mono:1});s+=TX(xr,y0+88,String(b),{c:36,d:1,m:'#1565c0',mono:1})+TX(xr-cols*cw-2,y0+66,'×',{c:34,d:1,m:'#c62828'});
  s+=LN(xr-cols*cw+cw/2-16,y0+100,xr+cw/2,y0+100,'#263238',2.5);
  for(let i=0;i<k;i++){const ex=kq[i];for(let j=0;j<ex.length;j++)s+=TX(xr-i*cw-(ex.length-1-j)*cw,y0+142,ex[j],{c:36,d:1,m:'#2e7d32',mono:1});if(nho[i]&&i<n-1)s+=TX(xr-(i+1)*cw+16,y0+8,String(nho[i]),{c:15,d:1,m:'#e65100'})+CI(xr-(i+1)*cw+16,y0+3,9,'none','#e65100',1.2)}
  if(k<n)s+=RC(xr-k*cw-cw/2+2,y0+8,cw-4,146,'rgba(255,193,7,.16)','#ffb300',6,2);
  s+=RC(390,70,216,250,'#e8f5e9','#a5d6a7',12,1.5)+TX(498,94,'Cách làm',{c:15,d:1,m:'#2e7d32'});let yy=118;
  const L=k===0?['Viết thừa số có một chữ số','thẳng cột hàng đơn vị.','Nhân lần lượt từ phải sang','trái (từ hàng đơn vị).']:loi.slice(Math.max(0,k-3),k).map((l,j)=>'• '+HANG[Math.max(0,k-3)+j]+': '+l);if(k>=n)L.push('Vậy '+NS(v.a)+' × '+b+' = '+NS(v.a*b)+'.');
  L.forEach(l=>{const w=l.split(' ');let cur='';const out=[];w.forEach(x=>{if((cur+' '+x).trim().length>28){out.push(cur);cur=x}else cur=(cur+' '+x).trim()});out.push(cur);out.forEach(z=>{if(yy<314)s+=TX(400,yy,z,{c:12.5,a:'start'});yy+=17})});
  if(k>=n)s+=TX(190,y0+196,NS(v.a)+' × '+b+' = '+NS(v.a*b),{c:22,d:1,m:'#1b5e20'});
  {const r=LUOTN(v.a,b),nl=r.filter(x=>x).length;if(o.nho&&!DATLUOT(r,o.nho))s+=TX(190,y0+226,'Lưu ý: '+nl+' lượt nhớ'+(r.some((x,i)=>x&&r[i+1])?' liền nhau':'')+' – vượt mức SGK lớp '+o.lop,{c:12,m:'#e65100'})}return s},
 so:v=>[['Phép nhân',NS(v.a)+' × '+v.b],['Tích',NS(v.a*v.b)],['Lượt nhớ',MOTLUOT(LUOTN(v.a,v.b),o.nho,o.lop)],['Thử lại',NS(v.a*v.b)+' : '+v.b+' = '+NS(v.a)]]})}

/* ================= KHUÔN 3: ĐẶT TÍNH CHIA (chia lần lượt từ trái sang phải) ================= */
function cotChia(o){T({id:o.id,lop:[o.lop],bai:o.bai,ten:o.ten,mota:o.mota,kt:[620,420],hoatHinh:true,gv:o.gv,
 tham:{a:{min:o.a[0],max:o.a[1],buoc:1,mac:o.a[2],ten:'Số bị chia'},b:{min:o.b[0],max:o.b[1],buoc:1,mac:o.b[2],ten:'Số chia'}},
 trangthai:()=>({k:0,tg:0}),khiDoi:(v,st)=>{st.k=0;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt;st.k=Math.floor(st.tg/1.1)},
 nut:[{ten:'Bước tiếp ▸',lam:(v,st)=>{st.k=Math.floor(st.tg/1.1)+1;st.tg=st.k*1.1}},{ten:'Làm lại',lam:(v,st)=>{st.k=0;st.tg=0}},{ten:'Số khác',lam:(v,st)=>{v.b=R(o.b[0],o.b[1]);v.a=R(Math.max(o.a[0],v.b),o.a[1]);st.k=0;st.tg=0}}],
 ve:(v,st)=>{const A=String(v.a),b=v.b,P=chiaBuoc(v.a,b),k=Math.min(st.k,P.length),cw=30,x0=40,y0=46,rh=27;let s='';
  for(let i=0;i<A.length;i++)s+=TX(x0+i*cw+cw/2,y0,A[i],{c:28,d:1,mono:1});
  const xv=x0+A.length*cw+12;s+=LN(xv,y0-26,xv,y0+Math.max(5,2*P.length)*rh+4,'#263238',2.2)+LN(xv,y0+8,xv+150,y0+8,'#263238',2.2)+TX(xv+12,y0,String(b),{c:28,d:1,m:'#1565c0',a:'start',mono:1});
  let q='';for(let i=0;i<k;i++)q+=P[i].q;s+=TX(xv+12,y0+38,q,{c:28,d:1,m:'#c62828',a:'start',mono:1});
  for(let i=0;i<k;i++){const p=P[i],xe=x0+(p.end+1)*cw,y1=y0+(2*i+1)*rh,y2=y1+rh;const pr=String(p.tich),re=String(p.du)+(p.ha!=null?p.ha:'');
   for(let j=0;j<pr.length;j++)s+=TX(xe-(pr.length-j)*cw+cw/2,y1,pr[j],{c:24,m:'#455a64',mono:1});s+=TX(xe-pr.length*cw-6,y1-12,'−',{c:18,m:'#455a64'})+LN(xe-Math.max(pr.length,String(p.cur).length)*cw,y1+6,xe,y1+6,'#455a64',1.4);
   const xe2=p.ha!=null?xe+cw:xe;for(let j=0;j<re.length;j++)s+=TX(xe2-(re.length-j)*cw+cw/2,y2,re[j],{c:24,d:1,m:j===re.length-1&&p.ha!=null?'#6a1b9a':'#263238',mono:1})}
  if(k<P.length){const p=P[k];s+=RC(x0+(p.end+1-String(p.cur).length)*cw-2,(k===0?y0-26:y0+(2*k)*rh-22),String(p.cur).length*cw+4,28,'rgba(255,193,7,.18)','#ffb300',5,2)}
  s+=RC(400,40,206,366,'#e8f5e9','#a5d6a7',12,1.5)+TX(503,64,'Cách làm',{c:15,d:1,m:'#2e7d32'});let yy=88;
  const L=k===0?['Chia lần lượt từ trái sang phải.','Mỗi lượt: chia – nhân – trừ,','rồi hạ chữ số tiếp theo.']:P.slice(Math.max(0,k-3),k).map(p=>'• '+p.cur+' chia '+b+' được '+p.q+', viết '+p.q+'; '+p.q+' nhân '+b+' bằng '+p.tich+'; '+p.cur+' trừ '+p.tich+' bằng '+p.du+(p.ha!=null?'; hạ '+p.ha+' được '+(p.du*10+p.ha):'')+'.');
  if(k>=P.length){const d=v.a%b;L.push('Vậy '+NS(v.a)+' : '+b+' = '+NS(Math.floor(v.a/b))+(d?' (dư '+d+')':'')+'.')}
  L.forEach(l=>{const w=l.split(' ');let cur='';const out=[];w.forEach(x=>{if((cur+' '+x).trim().length>28){out.push(cur);cur=x}else cur=(cur+' '+x).trim()});out.push(cur);out.forEach(z=>{if(yy<398)s+=TX(410,yy,z,{c:12.5,a:'start'});yy+=16.5})});
  return s},
 so:v=>{const q=Math.floor(v.a/v.b),d=v.a%v.b;return [['Phép chia',NS(v.a)+' : '+v.b],['Thương',NS(q)],['Số dư',String(d)+(d?' (dư < '+v.b+')':' – chia hết')],['Thử lại',NS(q)+' × '+v.b+(d?' + '+d:'')+' = '+NS(v.a)]]}})}
function chiaBuoc(a,b){const A=String(a),out=[];let i=0,cur=+A[0];while(cur<b&&i<A.length-1){i++;cur=cur*10+(+A[i])}
 for(;;){const q=Math.floor(cur/b),t=q*b,du=cur-t,nx=i+1<A.length?+A[i+1]:null;out.push({cur,q,tich:t,du,end:i,ha:nx});if(nx==null)break;i++;cur=du*10+nx}return out}

/* ================= KHUÔN 4: SO SÁNH SỐ NHIỀU CHỮ SỐ ================= */
function soSanh(o){T({id:o.id,lop:[o.lop],bai:o.bai,ten:o.ten,mota:o.mota,kt:[620,320],gv:o.gv,
 tham:{a:{min:o.min,max:o.max,buoc:1,mac:o.mac[0],ten:'Số a'},b:{min:o.min,max:o.max,buoc:1,mac:o.mac[1],ten:'Số b'}},
 nut:[{ten:'Hai số gần nhau',lam:v=>{const a=R(o.min,o.max),L=String(a).length,p=Math.pow(10,R(0,L-1));let b=a+(Math.random()<.5?-1:1)*p*R(1,3);if(b<o.min||b>o.max)b=a-p;v.a=a;v.b=Math.max(o.min,Math.min(o.max,b))}},{ten:'Số khác',lam:v=>{v.a=R(o.min,o.max);v.b=R(o.min,o.max)}}],
 ve:(v)=>{const A=String(v.a),B=String(v.b),n=Math.max(A.length,B.length),cw=Math.min(60,480/n),x0=310-n*cw/2;let s='';
  let lyDo='',kd=-1;if(A.length!==B.length)lyDo='Số nào có nhiều chữ số hơn thì lớn hơn.';else{for(let i=0;i<n;i++)if(A[i]!==B[i]){kd=i;break}lyDo=kd<0?'Hai số có mọi chữ số giống nhau nên bằng nhau.':'Hai số có cùng '+n+' chữ số; so sánh từng cặp chữ số từ trái sang phải: hàng '+HANG[n-1-kd].toLowerCase()+' có '+A[kd]+(A[kd]>B[kd]?' > ':' < ')+B[kd]+'.'}
  for(let i=0;i<n;i++){const h=n-1-i,x=x0+i*cw;s+=RC(x+2,20,cw-4,34,'#eceff1','#b0bec5',6,1)+TX(x+cw/2,42,HANG[h].replace(' nghìn',' ng.').replace(' triệu',' tr.').replace('Đơn vị','Đ.vị'),{c:cw<50?10:12,m:'#455a64'})}
  const row=(S_,y,m)=>{let t='';const off=n-S_.length;for(let i=0;i<S_.length;i++){const j=i+off,x=x0+j*cw;const hl=(A.length===B.length&&j<kd)?'#e8f5e9':(j===kd?'#fff3e0':'#fff');t+=RC(x+2,y-34,cw-4,46,hl,j===kd?'#fb8c00':'#cfd8dc',6,j===kd?2.5:1)+TX(x+cw/2,y,S_[i],{c:32,d:1,m,mono:1})}return t};
  s+=TX(x0-14,104,'a',{c:20,d:1,a:'end',m:'#c62828'})+row(A,104,'#c62828')+TX(x0-14,170,'b',{c:20,d:1,a:'end',m:'#1565c0'})+row(B,170,'#1565c0');
  const dau=v.a>v.b?'>':v.a<v.b?'<':'=';s+=TX(310,232,NS(v.a)+'  '+dau+'  '+NS(v.b),{c:30,d:1,m:'#1b5e20'});
  const w=lyDo.split(' ');let cur='',yy=266;w.forEach(x=>{if((cur+' '+x).length>70){s+=TX(310,yy,cur.trim(),{c:14,m:'#37474f'});yy+=19;cur=x}else cur+=' '+x});s+=TX(310,yy,cur.trim(),{c:14,m:'#37474f'});return s},
 so:v=>[['a',NS(v.a)],['b',NS(v.b)],['Số chữ số',String(v.a).length+' và '+String(v.b).length],['Kết luận',NS(v.a)+(v.a>v.b?' > ':v.a<v.b?' < ':' = ')+NS(v.b)]]})}

/* ================= KHUÔN 5: BẢNG NHÂN n, BẢNG CHIA n (tấm bìa chấm tròn) ================= */
function bangNhan(o){const n=o.n;T({id:o.id,lop:[o.lop],bai:o.bai,ten:o.ten,mota:o.mota,kt:[620,350],hoatHinh:true,gv:o.gv,
 tham:{k:{min:1,max:10,buoc:1,mac:o.mac||4,ten:'Số tấm bìa'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st,t)=>{const k=v.k,hien=t>0?Math.min(k,1+Math.floor(st.tg/0.6)):k;let s='';const cw=38,ch=Math.ceil(n/3)*12+16;
  for(let i=0;i<k;i++){const x=14+i*42,y=16;s+=RC(x,y,cw,ch+12,i<hien?'#fff8e1':'#f5f5f5','#ffb300',6,1.4);if(i<hien){for(let j=0;j<n;j++){const cx=x+8+(j%3)*11,cy=y+12+Math.floor(j/3)*12;s+=V.cham(cx,cy,4.6,MAU[o.mau||0])}s+=TX(x+cw/2,y+ch+30,String(n*(i+1)),{c:13,d:1,m:'#6a1b9a'})}}
  const y1=ch+70;s+=TX(14,y1,'Đếm thêm '+n+': '+[...Array(hien)].map((_,i)=>n*(i+1)).join(', '),{c:15,a:'start',m:'#4a148c'});
  s+=TX(14,y1+40,n+' được lấy '+k+' lần: '+n+' × '+k+' = '+n*k,{c:22,d:1,a:'start',m:'#c62828'});
  if(o.chia!==false)s+=TX(14,y1+74,n*k+' : '+k+' = '+n+'  (chia đều vào '+k+' tấm)',{c:15,a:'start',m:'#1565c0'})+TX(14,y1+98,n*k+' : '+n+' = '+k+'  (mỗi tấm '+n+' chấm)',{c:15,a:'start',m:'#1565c0'});
  else s+=TX(14,y1+74,n+' × '+k+' = '+[...Array(k)].map(()=>n).join(' + ')+' = '+n*k,{c:15,a:'start',m:'#1565c0'});
  const tx=o.chia===false?470:400;s+=RC(tx-8,y1-24,620-tx,236,'#f3e5f5','#ce93d8',10,1.2)+TX(tx+(o.chia===false?66:52),y1-6,'Bảng nhân '+n,{c:13,d:1,m:'#6a1b9a'});
  for(let i=1;i<=10;i++){const yy=y1+10+i*17.5;s+=(i===k?RC(tx-4,yy-13,o.chia===false?136:100,17,'#ffe082'):'')+TX(tx,yy,n+' × '+i+' = '+n*i,{c:13,a:'start',d:i===k})}
  if(o.chia!==false){s+=TX(tx+160,y1-6,'Bảng chia '+n,{c:13,d:1,m:'#6a1b9a'});for(let i=1;i<=10;i++){const yy=y1+10+i*17.5;s+=(i===k?RC(tx+106,yy-13,100,17,'#ffe082'):'')+TX(tx+110,yy,n*i+' : '+n+' = '+i,{c:13,a:'start',d:i===k})}}
  return s},
 nut:[{ten:'Thêm 1 tấm',lam:(v,st)=>{v.k=Math.min(10,v.k+1);st.tg=99}},{ten:'Bớt 1 tấm',lam:(v,st)=>{v.k=Math.max(1,v.k-1);st.tg=99}}],
 so:v=>o.chia===false?[['Phép nhân',n+' × '+v.k+' = '+n*v.k],['Thêm 1 tấm','tích tăng thêm '+n]]:[['Phép nhân',n+' × '+v.k+' = '+n*v.k],['Phép chia',n*v.k+' : '+n+' = '+v.k],['Thêm 1 tấm','tích tăng thêm '+n]]})}

/* ================= KHUÔN 6: LÀM TRÒN SỐ TRÊN TIA SỐ ================= */
function lamTron(o){T({id:o.id,lop:[o.lop],bai:o.bai,ten:o.ten,mota:o.mota,kt:[620,280],gv:o.gv,
 tham:{x:{min:o.min,max:o.max,buoc:o.buoc||1,mac:o.mac,ten:'Số cần làm tròn'},h:{min:0,max:o.hang.length-1,buoc:1,mac:0,ten:'Làm tròn đến hàng (chọn)'}},
 ve:(v)=>{const p=o.hang[v.h][1],lo=Math.floor(v.x/p)*p,hi=lo+p,kq=(v.x-lo)*2>=p?hi:lo,px=x=>60+(x-lo)/p*500;let s='';
  s+=MUI(30,140,600,140,'#263238',2);for(let i=0;i<=10;i++){const x=lo+i*p/10;s+=LN(px(x),i%5?133:126,px(x),i%5?147:154,'#263238',i%5?1.2:2)}
  s+=TX(px(lo),178,NS(lo),{c:16,d:1})+TX(px(hi),178,NS(hi),{c:16,d:1})+TX(px(lo+p/2),178,NS(lo+p/2),{c:13,m:'#78909c'});
  s+=CI(px(v.x),140,8,'#e53935','#b71c1c',1.5)+TX(px(v.x),110,NS(v.x),{c:18,d:1,m:'#c62828'});
  s+=`<path d="M${N(px(v.x))} 158 Q${N((px(v.x)+px(kq))/2)} 214 ${N(px(kq))} 160" fill="none" stroke="#2e7d32" stroke-width="2.2" stroke-dasharray="6 4"/>`+CI(px(kq),140,10,'none','#2e7d32',3);
  s+=TX(310,40,'Làm tròn '+NS(v.x)+' đến hàng '+o.hang[v.h][0]+' được '+NS(kq),{c:19,d:1,m:'#1b5e20'});
  const cs=Math.floor((v.x%p)/(p/10));s+=TX(310,250,'Chữ số hàng '+o.hang[v.h][2]+' là '+cs+(cs>=5?' (≥ 5) → làm tròn lên.':' (< 5) → làm tròn xuống.'),{c:15,m:'#37474f'});return s},
 diem:[{id:'x',vitri:v=>{const p=o.hang[v.h][1],lo=Math.floor(v.x/p)*p;return [60+(v.x-lo)/p*500,140]},keo:(v,st,x)=>{const p=o.hang[v.h][1],lo=Math.floor(v.x/p)*p;v.x=Math.max(o.min,Math.min(o.max,Math.round((lo+(x-60)/500*p)/(o.buoc||1))*(o.buoc||1)))}}],
 so:v=>{const p=o.hang[v.h][1],lo=Math.floor(v.x/p)*p,kq=(v.x-lo)*2>=p?lo+p:lo;return [['Hàng',o.hang[v.h][0]],['Hai mốc',NS(lo)+' và '+NS(lo+p)],['Kết quả',NS(kq)]]}})}

/* ======================================================================
   TOÁN 1
   ====================================================================== */
/* Bài 2 – Các số 6, 7, 8, 9, 10: khung mười ô */
T({id:'m2toan_1_khung10',lop:[1],bai:'Bài 2',ten:'Khung mười ô: số 6, 7, 8, 9, 10',mota:'Kéo thanh trượt hoặc bấm +1/−1 để đặt chấm vào khung mười ô. Hàng trên đủ 5 chấm, hàng dưới thêm vài chấm: 7 gồm 5 và 2. Khung đầy là số 10.',kt:[620,330],hoatHinh:true,
 gv:gv('Đếm, đọc, viết các số 6–10; nhận biết số lượng bằng khung mười ô (5 và mấy).',['Hàng trên có mấy chấm? Hàng dưới có mấy chấm?','Có tất cả bao nhiêu chấm? Em đếm thế nào cho nhanh?','Thêm 1 chấm thì được số nào?','Khi nào khung đầy? Khung đầy có mấy chấm?'],['Bước 1: GV đặt 5 chấm, HS nhận ra “đủ hàng trên là 5”.','Bước 2: Thêm từng chấm, HS đếm tiếp 6, 7, 8, 9, 10 và viết số.','Bước 3: Bấm ▶ Chạy để cả lớp đếm theo từng chấm.','Bước 4: HS tự chọn số, bạn bên cạnh nói “… gồm 5 và …”.'],['8 gồm 5 và mấy? (3)','Khung mười ô đầy có mấy chấm? (10)','Số liền sau của 9 là số nào? (10)']),
 tham:{n:{min:0,max:10,buoc:1,mac:7,ten:'Số chấm'}},trangthai:()=>({tg:99}),khiDoi:(v,st)=>{st.tg=99},buoc:(v,st,dt)=>{if(st.tg>=99)st.tg=0;st.tg+=dt},
 nut:[{ten:'+1',lam:(v,st)=>{v.n=Math.min(10,v.n+1);st.tg=99}},{ten:'−1',lam:(v,st)=>{v.n=Math.max(0,v.n-1);st.tg=99}}],
 ve:(v,st)=>{const n=v.n,h=st.tg<99?Math.min(n,Math.floor(st.tg/0.3)+1):n,cs=58,x0=30,y0=40;let s=RC(x0,y0,5*cs,2*cs,'#fff','#5d4037',4,3);
  for(let i=1;i<5;i++)s+=LN(x0+i*cs,y0,x0+i*cs,y0+2*cs,'#5d4037',1.8);s+=LN(x0,y0+cs,x0+5*cs,y0+cs,'#5d4037',1.8);
  for(let i=0;i<n;i++){const x=x0+(i%5)*cs+cs/2,y=y0+Math.floor(i/5)*cs+cs/2;s+=V.cham(x,y,20,i<5?'#ef5350':'#42a5f5');if(i<h&&st.tg<99)s+=TX(x,y+6,String(i+1),{c:17,d:1,m:'#fff'})}
  s+=TX(x0+2.5*cs,y0+2*cs+40,n>=5?n+' gồm 5 và '+(n-5):n+' gồm '+n+' và '+(5-n)+' ô trống ở hàng trên',{c:19,d:1,m:'#37474f'});
  s+=RC(380,30,220,150,'#e3f2fd','#64b5f6',14,2)+TX(490,138,String(h),{c:96,d:1,m:'#0d47a1'})+TX(490,214,SO[h],{c:26,d:1,m:'#37474f'});
  for(let i=0;i<=10;i++){const x=40+i*52;s+=LN(x,272,x,284,'#263238',1.5)+TX(x,306,String(i),{c:15,d:i===n,m:i===n?'#c62828':'#263238'})}s+=MUI(20,278,600,278,'#263238',1.6)+CI(40+n*52,278,8,'#e53935','#b71c1c',1.4);return s},
 so:v=>[['Số chấm',String(v.n)],['Đọc',SO[v.n]],['Gồm',v.n>=5?'5 và '+(v.n-5):v.n+' và 0'],['Còn thiếu để đủ 10',String(10-v.n)]]});

/* Bài 4 – So sánh số: hai tháp khối */
T({id:'m2toan_1_sosanh',lop:[1],bai:'Bài 4',ten:'So sánh số bằng hai tháp khối: >, <, =',mota:'Kéo hai thanh trượt để xây tháp đỏ (a khối) và tháp xanh (b khối). Bấm Chạy để ghép từng cặp khối ngang nhau; tháp còn thừa khối thì số đó lớn hơn. Viết dấu >, < hoặc =.',kt:[620,340],hoatHinh:true,
 gv:gv('So sánh hai số trong phạm vi 10 bằng cách ghép cặp; dùng đúng dấu >, <, =.',['Tháp nào cao hơn? Tháp nào thấp hơn?','Ghép từng cặp khối, tháp nào còn thừa khối?','Vậy số nào lớn hơn? Ta viết dấu gì?','Khi nào hai số bằng nhau?'],['Bước 1: Đặt a = 6, b = 4, HS dự đoán tháp nào nhiều khối hơn.','Bước 2: Bấm ▶ Chạy để ghép cặp, đếm số khối thừa.','Bước 3: Đọc “6 lớn hơn 4”, viết 6 > 4 rồi đổi lại 4 < 6.','Bước 4: Thử a = b để rút ra dấu =.'],['5 … 7 điền dấu gì? (<)','9 … 9 điền dấu gì? (=)','Số nào lớn nhất trong các số 3, 8, 6? (8)']),
 tham:{a:{min:0,max:10,buoc:1,mac:6,ten:'a (tháp đỏ)'},b:{min:0,max:10,buoc:1,mac:4,ten:'b (tháp xanh)'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=v.a,b=v.b,m=Math.min(a,b),p=Math.min(m,Math.floor(st.tg/0.12)),cs=24,yb=300;let s=LN(40,yb,380,yb,'#5d4037',3);
  for(let i=0;i<a;i++)s+=RC(110,yb-(i+1)*cs,52,cs-2,i<p?'#ef9a9a':'#e53935','#b71c1c',3,1.2);for(let i=0;i<b;i++)s+=RC(260,yb-(i+1)*cs,52,cs-2,i<p?'#90caf9':'#1e88e5','#0d47a1',3,1.2);
  for(let i=0;i<p;i++)s+=LN(164,yb-(i+0.5)*cs,258,yb-(i+0.5)*cs,'#757575',1.4,'4 3');
  s+=TX(136,yb+26,String(a),{c:22,d:1,m:'#c62828'})+TX(286,yb+26,String(b),{c:22,d:1,m:'#1565c0'});
  const xong=p>=m,dau=a>b?'>':a<b?'<':'=';s+=RC(410,40,190,120,'#fffde7','#fbc02d',14,2)+TX(505,118,xong?a+' '+dau+' '+b:a+' ? '+b,{c:48,d:1,m:'#37474f'});
  if(xong){const thua=Math.abs(a-b);s+=TX(505,200,a===b?'Ghép vừa hết:':'Tháp '+(a>b?'đỏ':'xanh')+' thừa '+thua+' khối',{c:16,d:1,m:'#455a64'})+TX(505,226,a===b?a+' bằng '+b:(a>b?a+' lớn hơn '+b:a+' bé hơn '+b),{c:18,d:1,m:'#2e7d32'})}return s},
 so:v=>[['a',String(v.a)],['b',String(v.b)],['So sánh',v.a+(v.a>v.b?' > ':v.a<v.b?' < ':' = ')+v.b],['Viết ngược',v.b+(v.b>v.a?' > ':v.b<v.a?' < ':' = ')+v.a]]});

/* Bài 8 – Thực hành lắp ghép, xếp hình */
const GHEP=[
 {ten:'2 hình tam giác → 1 hình vuông',ps:[{p:[[0,0],[80,0],[0,80]],f:'#ef5350',a:[40,60],b:[220,110]},{p:[[80,0],[80,80],[0,80]],f:'#42a5f5',a:[200,180],b:[220,110]}]},
 {ten:'2 hình tam giác → 1 hình tam giác to',ps:[{p:[[0,0],[80,80],[0,80]],f:'#ef5350',a:[40,60],b:[180,110]},{p:[[0,0],[0,80],[-80,80]],f:'#66bb6a',a:[230,190],b:[260,110]}]},
 {ten:'2 hình vuông → 1 hình chữ nhật',ps:[{p:[[0,0],[70,0],[70,70],[0,70]],f:'#ffb300',a:[30,40],b:[180,110]},{p:[[0,0],[70,0],[70,70],[0,70]],f:'#ab47bc',a:[220,200],b:[250,110]}]},
 {ten:'4 hình tam giác → 1 hình vuông to',ps:[{p:[[0,0],[100,0],[50,50]],f:'#ef5350',a:[20,30],b:[180,80]},{p:[[100,0],[100,100],[50,50]],f:'#42a5f5',a:[250,30],b:[180,80]},{p:[[100,100],[0,100],[50,50]],f:'#66bb6a',a:[20,200],b:[180,80]},{p:[[0,100],[0,0],[50,50]],f:'#ffb300',a:[250,190],b:[180,80]}]},
 {ten:'1 hình vuông + 2 hình tam giác → ngôi nhà',ps:[{p:[[0,40],[80,40],[80,120],[0,120]],f:'#ffcc80',a:[20,40],b:[200,90]},{p:[[0,40],[40,0],[40,40]],f:'#e53935',a:[250,20],b:[200,90]},{p:[[40,0],[80,40],[40,40]],f:'#c62828',a:[250,180],b:[200,90]}]}];
T({id:'m2toan_1_ghephinh',lop:[1],bai:'Bài 8',ten:'Lắp ghép hình: từ hình nhỏ thành hình mới',mota:'Chọn mẫu ghép rồi bấm Chạy: các mảnh hình tam giác, hình vuông tự di chuyển và ghép lại thành hình vuông, hình chữ nhật, hình tam giác to hoặc ngôi nhà. Đếm số mảnh đã dùng.',kt:[620,340],hoatHinh:true,
 gv:gv('Nhận dạng hình vuông, hình tròn, hình tam giác, hình chữ nhật; biết ghép các hình đã học thành hình mới.',['Có những mảnh hình gì? Mấy mảnh?','Hai mảnh này ghép lại được hình gì?','Còn cách ghép nào khác không?','Ngôi nhà được ghép từ những hình nào?'],['Bước 1: Chọn mẫu 1, HS gọi tên từng mảnh trước khi ghép.','Bước 2: Bấm ▶ Chạy, HS quan sát cách ghép.','Bước 3: HS dùng bộ đồ dùng học Toán ghép lại như mô phỏng.','Bước 4: Lần lượt mẫu 2 → 5, HS nêu hình mới tạo thành.'],['Ghép 2 hình vuông bằng nhau cạnh nhau được hình gì? (hình chữ nhật)','Ngôi nhà gồm mấy mảnh? (3 mảnh)']),
 tham:{m:{min:1,max:5,buoc:1,mac:1,ten:'Mẫu ghép số'}},trangthai:()=>({tg:0,xong:0}),khiDoi:(v,st)=>{st.tg=0;st.xong=0},buoc:(v,st,dt)=>{st.tg+=dt},
 nut:[{ten:'Ghép ngay',lam:(v,st)=>{st.xong=1}},{ten:'Tách ra',lam:(v,st)=>{st.xong=0;st.tg=0}}],
 ve:(v,st)=>{const G=GHEP[v.m-1],u0=st.xong?1:Math.min(1,st.tg/1.2),u=u0*u0*(3-2*u0);let s=RC(10,10,380,320,'#f9fbe7','#dce775',14,1.5);
  G.ps.forEach(q=>{const x=q.a[0]+(q.b[0]-q.a[0])*u,y=q.a[1]+(q.b[1]-q.a[1])*u;s+=PG(q.p.map(p=>[p[0]+x,p[1]+y]),q.f,'#37474f',2)});
  s+=RC(405,20,200,300,'#fff','#cfd8dc',12,1.2)+TX(505,48,'Mẫu '+v.m,{c:17,d:1,m:'#33691e'});const w=G.ten.split('→');s+=TX(505,90,w[0].trim(),{c:14})+TX(505,118,'↓',{c:20,d:1,m:'#2e7d32'})+TX(505,146,w[1].trim(),{c:15,d:1,m:'#2e7d32'});
  s+=TX(505,200,u0>=1?'Đã ghép xong!':'Bấm ▶ Chạy để ghép',{c:14,m:u0>=1?'#1b5e20':'#757575'})+TX(505,240,'Số mảnh: '+G.ps.length,{c:15,d:1});return s},
 so:v=>[['Mẫu',GHEP[v.m-1].ten],['Số mảnh',String(GHEP[v.m-1].ps.length)]]});

/* Bài 25 – Dài hơn, ngắn hơn */
T({id:'m2toan_1_daingan',lop:[1],bai:'Bài 25',ten:'Dài hơn, ngắn hơn: đặt thẳng một đầu để so sánh',mota:'Hai chiếc bút chì đặt lệch nhau thì khó so sánh. Bấm Chạy để đẩy cho hai đầu bằng nhau: đầu bên kia bút nào thò ra thì bút đó dài hơn.',kt:[620,300],hoatHinh:true,
 gv:gv('So sánh độ dài hai vật bằng cách đặt một đầu thẳng hàng; dùng từ dài hơn, ngắn hơn, dài nhất, ngắn nhất.',['Nhìn qua, bút nào dài hơn? Em có chắc không?','Muốn so sánh đúng, ta đặt hai bút như thế nào?','Đầu bên kia, bút nào thò ra?','Nếu hai đầu đều bằng nhau thì sao?'],['Bước 1: Để hai bút lệch nhau, HS dự đoán.','Bước 2: Bấm ▶ Chạy, hai đầu bút được đặt thẳng hàng vạch xuất phát.','Bước 3: HS kết luận “bút … dài hơn, bút … ngắn hơn”.','Bước 4: Đổi độ dài để có trường hợp “dài bằng nhau”.'],['Muốn so sánh độ dài hai vật, ta đặt chúng thế nào? (một đầu thẳng hàng)','Bút xanh thò ra thì bút nào dài hơn? (bút xanh)']),
 tham:{a:{min:4,max:14,buoc:1,mac:9,ten:'Độ dài bút đỏ'},b:{min:4,max:14,buoc:1,mac:11,ten:'Độ dài bút xanh'},l:{min:0,max:5,buoc:1,mac:4,ten:'Độ lệch ban đầu'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const u=Math.min(1,st.tg/1.0),k=30,x0=80;const but=(x,y,L,c)=>{const w=L*k;return RC(x,y-11,w-26,22,c,'#37474f',3,1.3)+PG([[x+w-26,y-11],[x+w,y],[x+w-26,y+11]],'#ffe0b2','#37474f',1.3)+PG([[x+w-7,y-3],[x+w,y],[x+w-7,y+3]],'#37474f','#37474f',1)+RC(x-12,y-11,14,22,'#f48fb1','#37474f',3,1.3)};
  let s=LN(x0-12,40,x0-12,230,'#2e7d32',2,'6 4')+TX(x0-12,30,'vạch xuất phát',{c:12,m:'#2e7d32'});const xa=x0+v.l*k*(1-u);s+=but(xa,90,v.a,'#ef5350')+but(x0,170,v.b,'#42a5f5');
  if(u>=1){const ea=x0+v.a*k,eb=x0+v.b*k;s+=LN(ea,70,ea,200,'#c62828',1,'3 3')+LN(eb,70,eb,200,'#1565c0',1,'3 3');if(v.a!==v.b){const L=Math.min(ea,eb),Rr=Math.max(ea,eb);s+=K.mui(L,240,Rr,240,'#6a1b9a',2)+TX((L+Rr)/2,262,'phần thò ra',{c:13,m:'#6a1b9a'})}
   s+=TX(310,292,v.a===v.b?'Hai bút dài bằng nhau.':(v.a>v.b?'Bút đỏ dài hơn bút xanh. Bút xanh ngắn hơn bút đỏ.':'Bút xanh dài hơn bút đỏ. Bút đỏ ngắn hơn bút xanh.'),{c:17,d:1,m:'#1b5e20'})}
  else s+=TX(310,292,'Bấm ▶ Chạy để đặt hai đầu bút thẳng hàng',{c:15,m:'#757575'});return s},
 so:(v,st)=>[['So sánh',v.a===v.b?'dài bằng nhau':(v.a>v.b?'bút đỏ dài hơn':'bút xanh dài hơn')]]});

/* Bài 27 – Thực hành ước lượng và đo độ dài: đo bằng gang tay, que tính, xăng-ti-mét */
const DVD=[['gang tay',12,'#ffcc80'],['que tính',15,'#ffe0b2'],['bút chì',18,'#90caf9'],['xăng-ti-mét',1,'#a5d6a7']];
T({id:'m2toan_1_gangtay',lop:[1],bai:'Bài 27',ten:'Ước lượng rồi đo chiều dài mặt bàn',mota:'Chọn chiều dài mặt bàn và cách đo (gang tay, que tính, bút chì hay xăng-ti-mét), bấm Chạy để đặt nối tiếp từng lần đo. Cùng một mặt bàn nhưng đơn vị khác nhau thì số lần đo khác nhau; đo bằng xăng-ti-mét thì ai đo cũng ra cùng một số.',kt:[620,300],hoatHinh:true,
 gv:gv('Ước lượng và đo độ dài bằng các đơn vị tự quy ước và bằng xăng-ti-mét; hiểu vì sao cần đơn vị đo chung.',['Em đoán mặt bàn dài khoảng mấy gang tay?','Đo bằng que tính thì được nhiều hay ít lần hơn gang tay? Vì sao?','Hai bạn có gang tay khác nhau đo cùng một bàn có ra cùng số không?','Vì sao người ta dùng thước xăng-ti-mét?'],['Bước 1: HS ước lượng (ghi ra bảng con).','Bước 2: Chọn “gang tay”, bấm ▶ Chạy, đếm số lần đo, so với số đã ước lượng.','Bước 3: Đổi sang que tính, bút chì – nhận xét số lần đo.','Bước 4: Chọn xăng-ti-mét – kết luận: cần đơn vị đo chung.'],['Đơn vị càng dài thì số lần đo càng … (ít)','Thước kẻ dùng đơn vị đo nào? (xăng-ti-mét)']),
 tham:{L:{min:30,max:90,buoc:1,mac:60,ten:'Chiều dài bàn',dv:'cm'},d:{min:1,max:4,buoc:1,mac:1,ten:'Cách đo (1–4)'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const D=DVD[v.d-1],k=6,x0=40,w=v.L*k,n=Math.floor(v.L/D[1]),du=v.L-n*D[1];let s=RC(x0,80,w,26,'#bcaaa4','#5d4037',4,2)+LN(x0+12,106,x0+12,180,'#5d4037',6)+LN(x0+w-12,106,x0+w-12,180,'#5d4037',6);
  if(D[1]===1){const tot=Math.min(v.L,Math.floor(st.tg*80));s+=RC(x0,118,Math.max(w,0),26,'#fffde7','#f9a825',2,1.2);for(let i=0;i<=v.L;i++)s+=LN(x0+i*k,118,x0+i*k,i%10?(i%5?126:131):138,'#5d4037',i%10?0.8:1.4)+(i%10===0?TX(x0+i*k,156,String(i),{c:11}):'');s+=RC(x0,113,tot*k,4,'#43a047','none')}
  else{const h=Math.min(n+(du>0?1:0),Math.floor(st.tg/0.2));for(let i=0;i<h;i++){const x=x0+i*D[1]*k,ww=D[1]*k;s+=(v.d===1?`<path d="M${N(x+3)} 70 Q${N(x+ww/2)} 30 ${N(x+ww-3)} 70" fill="none" stroke="#e65100" stroke-width="3"/>`+CI(x+3,70,4,'#ffcc80','#e65100')+CI(x+ww-3,70,4,'#ffcc80','#e65100'):RC(x+1,58,ww-2,16,D[2],'#5d4037',3,1.2))+TX(x+ww/2,50,String(i+1),{c:13,d:1,m:'#4e342e'})}}
  const xong=D[1]===1?st.tg*80>=v.L:st.tg/0.2>=n+(du>0?1:0);s+=RC(40,200,560,86,'#e8f5e9','#a5d6a7',12,1.2);
  s+=TX(320,232,D[1]===1?'Mặt bàn dài '+v.L+' cm.':(xong?'Mặt bàn dài khoảng '+(du*2>=D[1]?n+1:n)+' '+D[0]+(du?' (lần cuối không trọn)':'')+'.':'Đang đo bằng '+D[0]+'…'),{c:19,d:1,m:'#1b5e20'});
  s+=TX(320,264,'Một '+D[0]+' dài khoảng '+D[1]+' cm'+(D[1]===1?' (đơn vị đo chung)':''),{c:14,m:'#455a64'});return s},
 so:v=>{const D=DVD[v.d-1],n=Math.floor(v.L/D[1]),du=v.L-n*D[1];return [['Đơn vị',D[0]],['Số lần đo',D[1]===1?String(v.L):'khoảng '+(du*2>=D[1]?n+1:n)],['Chiều dài thật',v.L+' cm']]}});

/* Bài 30, 31, 32 – Cộng, trừ (không nhớ) với que tính */
function queCT(o){T({id:o.id,lop:[1],bai:o.bai,ten:o.ten,mota:o.mota,kt:[620,360],hoatHinh:true,gv:o.gv,
 tham:{a:{min:o.a[0],max:o.a[1],buoc:1,mac:o.a[2],ten:o.cong?'Số thứ nhất':'Số bị trừ'},b:{min:o.b[0],max:o.b[1],buoc:1,mac:o.b[2],ten:o.cong?'Số thứ hai':'Số trừ'}},
 trangthai:()=>({tg:0}),khiDoi:(v,st)=>{o.sua(v);st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 nut:[{ten:'Số khác',lam:(v,st)=>{v.a=R(o.a[0],o.a[1]);v.b=R(o.b[0],o.b[1]);o.sua(v);st.tg=0}}],
 ve:(v,st)=>{const a=v.a,b=v.b,ca=Math.floor(a/10),da=a%10,cb=Math.floor(b/10),db=b%10,u=Math.min(1,st.tg/0.8),xong=st.tg>=1.0;let s='';
  const nhom=(c,d,x,y,gc,gd)=>{let t='';for(let i=0;i<c;i++){t+=V.bo(x+i*30,y);if(i>=c-gc)t+=LN(x+i*30-4,y+4,x+i*30+26,y+46,'#d32f2f',3)+LN(x+i*30+26,y+4,x+i*30-4,y+46,'#d32f2f',3)}const xd=x+c*30+(c?12:0);for(let i=0;i<d;i++){t+=V.que(xd+i*10.5,y);if(i>=d-gd)t+=LN(xd+i*10.5-3,y+16,xd+i*10.5+8,y+34,'#d32f2f',2.5)+LN(xd+i*10.5+8,y+16,xd+i*10.5-3,y+34,'#d32f2f',2.5)}return t};
  s+=RC(10,10,400,250,'#fffde7','#ffe082',12,1.2);
  if(o.cong){s+=nhom(ca,da,24,28,0,0)+TX(24,98,'Có '+a+' que tính: '+ca+' chục và '+da+' đơn vị',{c:13,a:'start',m:'#5d4037'});
   s+=`<g opacity="${N(1-u*0.25)}" transform="translate(0 ${N(-u*0)})">`+nhom(cb,db,24,120,0,0)+`</g>`+TX(24,190,'Thêm '+b+' que tính: '+cb+' chục và '+db+' đơn vị',{c:13,a:'start',m:'#5d4037'});
   if(xong)s+=TX(24,236,'Gộp: '+(ca+cb)+' chục và '+(da+db)+' đơn vị = '+(a+b)+' que tính',{c:15,d:1,a:'start',m:'#1b5e20'})}
  else{const gc=xong||u>0.5?cb:0,gd=xong||u>0.5?db:0;s+=nhom(ca,da,24,40,gc,gd)+TX(24,120,'Có '+a+' que tính, bớt đi '+b+' que tính'+(cb?' ('+cb+' chục và '+db+' đơn vị).':'.'),{c:13,a:'start',m:'#5d4037'});
   if(xong)s+=TX(24,170,'Còn lại: '+(ca-cb)+' chục và '+(da-db)+' đơn vị = '+(a-b)+' que tính',{c:15,d:1,a:'start',m:'#1b5e20'})}
  const xr=540,cw=44;s+=RC(430,10,180,250,'#fff','#cfd8dc',12,1.2)+TX(xr-cw,36,'Chục',{c:13,m:'#455a64'})+TX(xr,36,'Đ.vị',{c:13,m:'#455a64'});
  const viet=(n,y,m)=>{const t=String(n);let r='';for(let i=0;i<t.length;i++)r+=TX(xr-(t.length-1-i)*cw,y,t[i],{c:34,d:1,m,mono:1});return r};
  s+=viet(a,84)+viet(b,132,'#1565c0')+TX(xr-2*cw-6,110,o.cong?'+':'−',{c:34,d:1,m:'#c62828'})+LN(xr-2*cw-18,146,xr+24,146,'#263238',2.5);
  const kq=o.cong?a+b:a-b;if(st.tg>0.6)s+=TX(xr,190,String(kq%10),{c:34,d:1,m:'#2e7d32',mono:1});if(xong&&kq>=10)s+=TX(xr-cw,190,String(Math.floor(kq/10)),{c:34,d:1,m:'#2e7d32',mono:1});
  s+=TX(520,236,xong?'Tính từ phải sang trái':'Bấm ▶ Chạy',{c:12,m:'#757575'});
  s+=TX(310,300,xong?(o.cong?da+' cộng '+db+' bằng '+(da+db)+', viết '+(da+db)+(cb?'; '+ca+' cộng '+cb+' bằng '+(ca+cb)+', viết '+(ca+cb):'; hạ '+ca+', viết '+ca):da+' trừ '+db+' bằng '+(da-db)+', viết '+(da-db)+(cb?'; '+ca+' trừ '+cb+' bằng '+(ca-cb)+', viết '+(ca-cb):'; hạ '+ca+', viết '+ca)):'',{c:15,m:'#37474f'});
  if(xong)s+=TX(310,334,a+(o.cong?' + ':' − ')+b+' = '+kq,{c:24,d:1,m:'#1b5e20'});return s},
 so:v=>[['Phép tính',v.a+(o.cong?' + ':' − ')+v.b],['Kết quả',String(o.cong?v.a+v.b:v.a-v.b)]]})}
queCT({id:'m2toan_1_cong2cs',bai:'Bài 30',cong:1,a:[10,89,35],b:[10,89,23],sua:v=>{if(v.a%10+v.b%10>9)v.b=Math.floor(v.b/10)*10+(9-v.a%10);if(v.a+v.b>99)v.b=(9-Math.floor(v.a/10))*10+v.b%10;if(v.b<10)v.b=10;if(v.a+v.b>99)v.a=99-v.b},
 ten:'Cộng số có hai chữ số với số có hai chữ số (que tính và đặt tính)',mota:'Chọn hai số, bấm Chạy: gộp bó chục với bó chục, que lẻ với que lẻ rồi đặt tính thẳng cột. Cộng đơn vị trước, cộng chục sau (phép cộng không nhớ).',
 gv:gv('Đặt tính và thực hiện phép cộng số có hai chữ số với số có hai chữ số (không nhớ) trong phạm vi 100.',['Số 35 gồm mấy chục, mấy đơn vị?','Gộp các bó chục được mấy chục? Gộp que lẻ được mấy que?','Khi đặt tính, các chữ số cùng hàng viết thế nào?','Ta cộng hàng nào trước?'],['Bước 1: HS lấy que tính theo hai số trên màn hình.','Bước 2: Bấm ▶ Chạy, gộp chục với chục, đơn vị với đơn vị.','Bước 3: Đối chiếu với phép tính đặt cột bên phải.','Bước 4: Bấm “Số khác”, HS tự tính rồi kiểm tra.'],['42 + 35 = ? (77)','Đặt tính 51 + 26, hàng đơn vị được mấy? (7)'])});
queCT({id:'m2toan_1_tru1cs',bai:'Bài 31',cong:0,a:[11,99,48],b:[1,9,5],sua:v=>{if(v.b>v.a%10)v.b=v.a%10;if(v.b<1){v.a=Math.floor(v.a/10)*10+Math.max(1,v.a%10);v.b=Math.min(1,v.a%10)}},
 ten:'Trừ số có hai chữ số cho số có một chữ số (que tính)',mota:'Có một số bó chục và que lẻ, bớt đi một số que lẻ. Bấm Chạy để gạch bớt; số chục giữ nguyên, chỉ trừ ở hàng đơn vị (phép trừ không nhớ).',
 gv:gv('Thực hiện phép trừ số có hai chữ số cho số có một chữ số (không nhớ) trong phạm vi 100.',['48 gồm mấy chục và mấy đơn vị?','Bớt 5 que lẻ thì số bó chục có thay đổi không?','Hàng đơn vị còn mấy que?','Viết kết quả thế nào khi đặt tính?'],['Bước 1: HS lấy 4 bó chục và 8 que lẻ.','Bước 2: Bấm ▶ Chạy, gạch bớt 5 que lẻ, đếm số còn lại.','Bước 3: Đặt tính: số 5 thẳng cột với hàng đơn vị.','Bước 4: Thực hành với “Số khác”.'],['67 − 4 = ? (63)','Trừ hàng nào trước? (hàng đơn vị)'])});
queCT({id:'m2toan_1_tru2cs',bai:'Bài 32',cong:0,a:[20,99,76],b:[10,89,34],sua:v=>{if(v.b>v.a)v.b=v.a;if(v.b%10>v.a%10)v.b=Math.floor(v.b/10)*10+v.a%10;if(v.b<10)v.b=Math.min(v.a,10+Math.min(v.a%10,v.b%10))},
 ten:'Trừ số có hai chữ số cho số có hai chữ số (que tính và đặt tính)',mota:'Bấm Chạy để gạch bớt cả bó chục và que lẻ: chục trừ chục, đơn vị trừ đơn vị. Đặt tính thẳng cột, trừ từ phải sang trái (phép trừ không nhớ).',
 gv:gv('Đặt tính và thực hiện phép trừ số có hai chữ số cho số có hai chữ số (không nhớ).',['76 gồm mấy chục, mấy đơn vị? 34 gồm mấy chục, mấy đơn vị?','Bớt đi mấy bó chục, mấy que lẻ?','Còn lại mấy chục, mấy đơn vị?','Kiểm tra lại bằng phép cộng thế nào?'],['Bước 1: Quan sát que tính và phép tính đặt cột.','Bước 2: Bấm ▶ Chạy để gạch bớt chục và đơn vị.','Bước 3: HS nói cách tính: “6 trừ 4 bằng 2, viết 2; 7 trừ 3 bằng 4, viết 4”.','Bước 4: Luyện thêm bằng “Số khác”.'],['85 − 32 = ? (53)','58 − 58 = ? (0)'])});

/* Bài 36 – Thực hành xem lịch: tờ lịch */
T({id:'m2toan_1_lichto',lop:[1],bai:'Bài 36',ten:'Đọc tờ lịch: hôm nay là thứ mấy, ngày bao nhiêu?',mota:'Kéo thanh trượt để bóc tờ lịch sang ngày khác (năm 2026). Đọc trên tờ lịch: thứ, ngày, tháng; biết hôm qua và ngày mai là thứ mấy.',kt:[620,330],
 gv:gv('Đọc được thứ, ngày, tháng trên tờ lịch hằng ngày; biết thứ tự các ngày trong tuần.',['Tờ lịch cho biết những gì?','Hôm nay là thứ mấy, ngày bao nhiêu?','Hôm qua là thứ mấy? Ngày mai là thứ mấy?','Một tuần có mấy ngày?'],['Bước 1: GV chọn ngày, HS đọc to tờ lịch.','Bước 2: Bấm “Ngày mai”, HS đoán trước thứ của ngày mai rồi kiểm tra.','Bước 3: HS tự chọn ngày sinh nhật, đọc tờ lịch.','Bước 4: Liên hệ thời khoá biểu: thứ mấy em học môn Toán?'],['Hôm nay thứ Hai thì ngày mai là thứ mấy? (thứ Ba)','Một tuần lễ có mấy ngày? (7 ngày)']),
 tham:{th:{min:1,max:12,buoc:1,mac:9,ten:'Tháng'},ng:{min:1,max:31,buoc:1,mac:5,ten:'Ngày'}},
 khiDoi:v=>{const sn=new Date(2026,v.th,0).getDate();if(v.ng>sn)v.ng=sn},
 nut:[{ten:'Hôm qua',lam:v=>{const d=new Date(2026,v.th-1,v.ng-1);if(d.getFullYear()===2026){v.th=d.getMonth()+1;v.ng=d.getDate()}}},{ten:'Ngày mai',lam:v=>{const d=new Date(2026,v.th-1,v.ng+1);if(d.getFullYear()===2026){v.th=d.getMonth()+1;v.ng=d.getDate()}}}],
 ve:(v)=>{const TH=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];const sn=new Date(2026,v.th,0).getDate(),ng=Math.min(v.ng,sn),w=new Date(2026,v.th-1,ng).getDay();let s='';
  s+=RC(60,30,220,270,'#fff','#b0bec5',10,2)+RC(60,30,220,50,w===0?'#e53935':'#1e88e5','none',10)+RC(60,60,220,20,w===0?'#e53935':'#1e88e5','none')+TX(170,64,'THÁNG '+v.th+' – 2026',{c:17,d:1,m:'#fff'});
  for(let i=0;i<5;i++)s+=CI(90+i*40,30,5,'#90a4ae','#546e7a');s+=TX(170,200,String(ng),{c:110,d:1,m:w===0?'#c62828':'#263238'})+TX(170,262,TH[w].toUpperCase(),{c:22,d:1,m:w===0?'#c62828':'#1565c0'});
  const ds=[-1,1].map(k=>new Date(2026,v.th-1,ng+k));s+=RC(320,40,280,240,'#f3e5f5','#ce93d8',12,1.2);
  s+=TX(460,80,'Hôm nay: '+TH[w]+', ngày '+ng+' tháng '+v.th,{c:15,d:1,m:'#4a148c'})+TX(460,130,'Hôm qua: '+TH[ds[0].getDay()]+', ngày '+ds[0].getDate()+' tháng '+(ds[0].getMonth()+1),{c:14,m:'#37474f'})+TX(460,170,'Ngày mai: '+TH[ds[1].getDay()]+', ngày '+ds[1].getDate()+' tháng '+(ds[1].getMonth()+1),{c:14,m:'#37474f'});
  const thu=['T2','T3','T4','T5','T6','T7','CN'],wi=(w+6)%7;for(let i=0;i<7;i++)s+=RC(336+i*38,206,34,34,i===wi?'#ffd54f':'#fff','#9575cd',6,1.2)+TX(353+i*38,229,thu[i],{c:13,d:i===wi,m:i===6?'#c62828':'#263238'});
  s+=TX(460,266,'Một tuần có 7 ngày',{c:13,m:'#6a1b9a'});return s},
 so:v=>{const TH=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];const ng=Math.min(v.ng,new Date(2026,v.th,0).getDate());return [['Tờ lịch',TH[new Date(2026,v.th-1,ng).getDay()]+', '+ng+'/'+v.th+'/2026']]}});

/* ======================================================================
   TOÁN 2
   ====================================================================== */
/* Bài 3 – Các thành phần của phép cộng, phép trừ */
T({id:'m2toan_2_thanhphan',lop:[2],bai:'Bài 3',ten:'Số hạng – tổng; số bị trừ – số trừ – hiệu (sơ đồ đoạn thẳng)',mota:'Chọn phép tính (1: cộng, 2: trừ) và hai số. Sơ đồ đoạn thẳng cho thấy tổng gồm hai số hạng; số bị trừ gồm số trừ và hiệu. Tên gọi từng thành phần hiện ngay dưới phép tính.',kt:[620,320],
 gv:gv('Nhận biết và gọi đúng tên số hạng, tổng; số bị trừ, số trừ, hiệu.',['Trong phép cộng 35 + 24 = 59, số nào là tổng?','35 + 24 có được gọi là tổng không?','Trong phép trừ, số lớn nhất là thành phần nào?','Hiệu cộng số trừ được số nào?'],['Bước 1: Chọn phép cộng, HS đọc tên từng thành phần.','Bước 2: Kéo số hạng, quan sát đoạn tổng dài ra.','Bước 3: Chuyển sang phép trừ, HS nhận ra số bị trừ là cả đoạn dài.','Bước 4: HS tự đặt phép tính, bạn gọi tên thành phần.'],['Trong 48 − 15 = 33, 15 gọi là gì? (số trừ)','Tổng của 20 và 7 là bao nhiêu? (27)']),
 tham:{p:{min:1,max:2,buoc:1,mac:1,ten:'Phép tính (1 cộng, 2 trừ)'},a:{min:10,max:90,buoc:1,mac:35,ten:'Số thứ nhất'},b:{min:1,max:60,buoc:1,mac:24,ten:'Số thứ hai'}},
 khiDoi:v=>{if(v.p===1&&v.a+v.b>100)v.b=100-v.a;if(v.p===2&&v.b>v.a)v.b=v.a},
 ve:v=>{const cong=v.p===1,a=v.a,b=cong?Math.min(v.b,100-a):Math.min(v.b,a),k=5.2,x0=50;let s='';
  if(cong){const xa=x0+a*k,xb=xa+b*k;s+=DOAN(x0,xa,120,'#e53935')+DOAN(xa,xb,120,'#1e88e5')+NGOAC(x0,xa,108,28,a+' (số hạng)',{m:'#c62828',c:14})+NGOAC(xa,xb,108,28,b+' (số hạng)',{m:'#1565c0',c:14})+NGOAC(x0,xb,134,30,(a+b)+' (tổng)',{duoi:1,m:'#2e7d32'});
   s+=TX(310,232,a+'  +  '+b+'  =  '+(a+b),{c:32,d:1});[[a,'Số hạng',-130,'#c62828'],[b,'Số hạng',-10,'#1565c0'],[a+b,'Tổng',125,'#2e7d32']].forEach(z=>s+=TX(310+z[2],268,'↑',{c:16,m:z[3]})+TX(310+z[2],290,z[1],{c:15,d:1,m:z[3]}));s+=TX(310,314,'a + b cũng gọi là tổng',{c:13,m:'#757575'})}
  else{const xa=x0+a*k,xc=x0+(a-b)*k;s+=DOAN(x0,xa,120,'#e53935')+LN(xc,113,xc,127,'#1565c0',2)+NGOAC(x0,xa,108,28,a+' (số bị trừ)',{m:'#c62828',c:14})+NGOAC(x0,xc,134,30,(a-b)+' (hiệu)',{duoi:1,m:'#2e7d32'})+(b?NGOAC(xc,xa,134,30,b+' (số trừ)',{duoi:1,m:'#1565c0'}):'');
   s+=TX(310,232,a+'  −  '+b+'  =  '+(a-b),{c:32,d:1});[[a,'Số bị trừ',-125,'#c62828'],[b,'Số trừ',-10,'#1565c0'],[a-b,'Hiệu',120,'#2e7d32']].forEach(z=>s+=TX(310+z[2],268,'↑',{c:16,m:z[3]})+TX(310+z[2],290,z[1],{c:15,d:1,m:z[3]}));s+=TX(310,314,'a − b cũng gọi là hiệu',{c:13,m:'#757575'})}
  return s},
 so:v=>v.p===1?[['Số hạng',v.a+' và '+v.b],['Tổng',String(v.a+v.b)]]:[['Số bị trừ',String(v.a)],['Số trừ',String(v.b)],['Hiệu',String(v.a-v.b)]]});

/* Bài 8 – Bảng cộng (qua 10) */
T({id:'m2toan_2_bangcong',lop:[2],bai:'Bài 8',ten:'Bảng cộng qua 10: làm đầy khung mười ô',mota:'Chọn hai số a, b có tổng lớn hơn 10. Bấm Chạy: chấm xanh rót vào cho đầy khung thứ nhất (đủ 10), phần còn lại sang khung thứ hai. Ô tương ứng trong bảng cộng được tô sáng.',kt:[620,380],hoatHinh:true,
 gv:gv('Thuộc và vận dụng bảng cộng (qua 10) trong phạm vi 20 bằng cách “làm tròn 10”.',['9 cần thêm mấy để được 10?','Tách 5 thành 1 và mấy?','10 cộng 4 bằng bao nhiêu?','Các phép tính trong một cột bảng cộng có gì giống nhau?'],['Bước 1: Chọn 9 + 5, HS nêu cách làm tròn 10.','Bước 2: Bấm ▶ Chạy để thấy tách – gộp trên khung.','Bước 3: Quan sát ô được tô trong bảng cộng; tìm ô có kết quả giống nhau.','Bước 4: Thi đọc nhanh bảng cộng theo hàng.'],['8 + 6 = ? (14)','7 + … = 12 (5)']),
 tham:{a:{min:2,max:9,buoc:1,mac:9,ten:'a'},b:{min:2,max:9,buoc:1,mac:5,ten:'b'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(v.a+v.b<=10)v.b=11-v.a;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=v.a,b=Math.max(v.b,11-a),can=10-a,h=Math.min(b,Math.floor(st.tg/0.12)),cs=30;let s='';
  const kh=(x,y)=>{let t=RC(x,y,5*cs,2*cs,'#fff','#5d4037',3,2.2);for(let i=1;i<5;i++)t+=LN(x+i*cs,y,x+i*cs,y+2*cs,'#5d4037',1.2);return t+LN(x,y+cs,x+5*cs,y+cs,'#5d4037',1.2)};
  s+=kh(20,30)+kh(190,30);for(let i=0;i<a;i++)s+=V.cham(20+(i%5)*cs+cs/2,30+Math.floor(i/5)*cs+cs/2,11,'#ef5350');
  for(let i=0;i<h;i++){const k=a+i,f=k>=10?1:0,j=k%10;s+=V.cham((f?190:20)+(j%5)*cs+cs/2,30+Math.floor(j/5)*cs+cs/2,11,'#42a5f5')}
  s+=TX(180,122,a+' + '+b+' = '+a+' + '+can+' + '+(b-can)+' = 10 + '+(b-can)+' = '+(a+b),{c:17,d:1,m:'#1b5e20'})+TX(180,148,'Tách '+b+' thành '+can+' và '+(b-can)+' (vì '+a+' + '+can+' = 10)',{c:14,m:'#455a64'});
  const gx=370,gy=20,c=26;s+=TX(gx+4*c,gy+10,'Bảng cộng (qua 10)',{c:13,d:1,m:'#6a1b9a'});
  for(let i=2;i<=9;i++)for(let j=2;j<=9;j++){if(i+j<=10)continue;const x=gx+(j-2)*c*1.15,y=gy+20+(i-2)*c*1.25;const hl=i===a&&j===b;s+=RC(x,y,c*1.1,c*1.1,hl?'#ffd54f':'#f3e5f5','#ce93d8',4,1)+TX(x+c*0.55,y+12,i+'+'+j,{c:9.5,m:'#4a148c'})+TX(x+c*0.55,y+25,String(i+j),{c:11,d:1})}
  s+=RC(20,180,330,180,'#e3f2fd','#90caf9',12,1.2)+TX(185,208,'Các phép cộng có cùng kết quả '+(a+b)+':',{c:14,d:1,m:'#0d47a1'});let yy=236;
  for(let i=2;i<=9;i++){const j=a+b-i;if(j>=2&&j<=9&&yy<350){s+=TX(185,yy,i+' + '+j+' = '+(a+b),{c:15,m:i===a?'#c62828':'#263238',d:i===a});yy+=19}}return s},
 so:v=>{const b=Math.max(v.b,11-v.a);return [['Phép cộng',v.a+' + '+b+' = '+(v.a+b)],['Làm tròn 10',v.a+' + '+(10-v.a)+' = 10'],['Còn lại',String(b-10+v.a)]]}});

/* Bài 9 – Bài toán về thêm, bớt một số đơn vị */
T({id:'m2toan_2_thembot',lop:[2],bai:'Bài 9',ten:'Bài toán thêm, bớt: tóm tắt bằng sơ đồ',mota:'Chọn dạng bài (1: thêm, 2: bớt) và số liệu. Bấm Chạy: chim bay đến (thêm) hoặc bay đi (bớt). Sơ đồ và lời giải cho thấy: thêm thì làm tính cộng, bớt thì làm tính trừ.',kt:[620,360],hoatHinh:true,
 gv:gv('Giải và trình bày bài toán có một bước tính về thêm, bớt một số đơn vị.',['Lúc đầu có mấy con chim?','Bay đến thêm (bay đi) mấy con?','Bài toán hỏi gì?','Muốn biết bây giờ có bao nhiêu con, ta làm phép tính gì?'],['Bước 1: Đọc đề trên màn hình, HS tóm tắt miệng.','Bước 2: Bấm ▶ Chạy, quan sát chim bay đến/bay đi.','Bước 3: HS viết lời giải, phép tính, đáp số.','Bước 4: Đổi dạng bài, so sánh hai cách giải.'],['Có 12 quả, thêm 5 quả. Có tất cả? (17 quả)','Có 15 con, bay đi 6 con. Còn lại? (9 con)']),
 tham:{d:{min:1,max:2,buoc:1,mac:1,ten:'Dạng (1 thêm, 2 bớt)'},a:{min:5,max:15,buoc:1,mac:9,ten:'Lúc đầu'},b:{min:1,max:9,buoc:1,mac:4,ten:'Thêm/bớt'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(v.d===2&&v.b>v.a)v.b=v.a;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const them=v.d===1,a=v.a,b=them?v.b:Math.min(v.b,v.a),u=Math.min(1,st.tg/1.2);let s=RC(10,10,600,150,'#e1f5fe','#81d4fa',12,1.2)+LN(20,120,600,120,'#6d4c41',5);
  const chim=(x,y,c)=>`<g transform="translate(${N(x)} ${N(y)})"><ellipse cx="0" cy="0" rx="12" ry="8" fill="${c}" stroke="#37474f" stroke-width="1"/><circle cx="10" cy="-6" r="6" fill="${c}" stroke="#37474f" stroke-width="1"/><polygon points="15,-7 21,-5 15,-3" fill="#ff8f00"/><circle cx="12" cy="-7" r="1.3" fill="#000"/><path d="M-4 -2 q-6 -10 -12 -4" fill="none" stroke="#37474f" stroke-width="1.2"/></g>`;
  const n0=them?a:a-b,sp=Math.min(32,540/(them?a+b:a));for(let i=0;i<n0;i++)s+=chim(40+i*sp,108,'#ffca28');
  for(let i=0;i<b;i++){const xe=40+(n0+i)*sp,ye=108,xs=them?570-i*14:Math.min(585,xe+100),ys=28+(i%2)*14;const x=them?xs+(xe-xs)*u:xe+(xs-xe)*u,y=them?ys+(ye-ys)*u:ye+(ys-ye)*u;s+=chim(x,y,them?'#4fc3f7':'#ffab91')}
  const kq=them?a+b:a-b,k=14,x0=60;s+=TX(20,190,them?'Trên cành có '+a+' con chim, có thêm '+b+' con bay đến. Hỏi có tất cả bao nhiêu con chim?':'Trên cành có '+a+' con chim, có '+b+' con bay đi. Hỏi trên cành còn lại bao nhiêu con chim?',{c:14,a:'start',m:'#263238'});
  if(them){s+=DOAN(x0,x0+a*k,240,'#f9a825')+DOAN(x0+a*k,x0+(a+b)*k,240,'#039be5')+NGOAC(x0,x0+a*k,230,22,a+' con',{c:13})+NGOAC(x0+a*k,x0+(a+b)*k,230,22,'thêm '+b,{c:13,m:'#0277bd'})+NGOAC(x0,x0+(a+b)*k,252,24,'? con',{duoi:1,c:13,m:'#c62828'})}
  else{s+=DOAN(x0,x0+a*k,240,'#f9a825')+NGOAC(x0,x0+a*k,230,22,a+' con',{c:13})+(b?NGOAC(x0+(a-b)*k,x0+a*k,252,24,'bay đi '+b,{duoi:1,c:13,m:'#d84315'}):'')+NGOAC(x0,x0+(a-b)*k,252,24,'? con',{duoi:1,c:13,m:'#c62828'})}
  s+=RC(360,210,250,140,'#e8f5e9','#a5d6a7',10,1.2)+TX(375,236,'Bài giải',{c:14,d:1,a:'start',m:'#2e7d32'});
  if(u>=1)s+=TX(375,264,them?'Số con chim có tất cả là:':'Số con chim còn lại là:',{c:14,a:'start'})+TX(375,292,a+(them?' + ':' − ')+b+' = '+kq+' (con)',{c:17,d:1,a:'start',m:'#c62828'})+TX(375,322,'Đáp số: '+kq+' con chim.',{c:14,a:'start'});else s+=TX(485,290,'Bấm ▶ Chạy',{c:13,m:'#757575'});return s},
 so:v=>{const b=v.d===1?v.b:Math.min(v.b,v.a);return [['Dạng',v.d===1?'thêm → phép cộng':'bớt → phép trừ'],['Phép tính',v.a+(v.d===1?' + ':' − ')+b+' = '+(v.d===1?v.a+b:v.a-b)]]}});

/* Bài 11 – Phép trừ (qua 10) trong phạm vi 20 */
T({id:'m2toan_2_truqua10',lop:[2],bai:'Bài 11',ten:'Trừ qua 10: bớt cho tròn 10 rồi bớt tiếp',mota:'Chọn số bị trừ (11–18) và số trừ. Bấm Chạy: bớt trước các chấm lẻ ở khung thứ hai để còn 10, sau đó bớt tiếp phần còn lại ở khung mười. Ví dụ 13 − 5 = 13 − 3 − 2 = 8.',kt:[620,330],hoatHinh:true,
 gv:gv('Thực hiện phép trừ (qua 10) trong phạm vi 20 bằng cách tách số trừ để “về 10”.',['13 gồm 10 và mấy?','Bớt 3 trước thì còn bao nhiêu?','Số trừ 5 đã bớt 3, còn phải bớt mấy nữa?','10 bớt 2 còn mấy?'],['Bước 1: Đặt 13 − 5, HS nói 13 gồm 10 và 3.','Bước 2: Bấm ▶ Chạy: gạch 3 chấm lẻ (về 10) rồi gạch thêm 2 chấm.','Bước 3: HS viết 13 − 5 = 13 − 3 − 2 = 8.','Bước 4: Luyện với các số khác; so sánh với bảng trừ.'],['15 − 7 = ? (8)','12 − 4 = 12 − 2 − … (2)']),
 tham:{a:{min:11,max:18,buoc:1,mac:13,ten:'Số bị trừ'},b:{min:2,max:9,buoc:1,mac:5,ten:'Số trừ'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(v.b<=v.a-10)v.b=v.a-9;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=v.a,b=Math.max(v.b,a-9),le=a-10,con=b-le,g=Math.min(b,Math.floor(st.tg/0.13)),cs=40;let s='';
  const kh=(x,y)=>{let t=RC(x,y,5*cs,2*cs,'#fff','#5d4037',3,2.2);for(let i=1;i<5;i++)t+=LN(x+i*cs,y,x+i*cs,y+2*cs,'#5d4037',1.2);return t+LN(x,y+cs,x+5*cs,y+cs,'#5d4037',1.2)};
  s+=kh(30,30)+kh(330,30)+TX(130,22,'10',{c:14,d:1})+TX(430,22,String(le),{c:14,d:1});
  const pos=k=>k<10?[30+(k%5)*cs+cs/2,30+Math.floor(k/5)*cs+cs/2]:[330+((k-10)%5)*cs+cs/2,30+Math.floor((k-10)/5)*cs+cs/2];
  for(let k=0;k<a;k++){const p=pos(k);s+=V.cham(p[0],p[1],14,'#ef5350')}
  for(let i=0;i<g;i++){const k=a-1-i,p=pos(k);s+=LN(p[0]-12,p[1]-12,p[0]+12,p[1]+12,'#263238',3)+LN(p[0]+12,p[1]-12,p[0]-12,p[1]+12,'#263238',3)}
  s+=TX(310,160,a+' − '+b+' = '+a+' − '+le+' − '+con+' = 10 − '+con+' = '+(a-b),{c:22,d:1,m:'#1b5e20'});
  s+=TX(310,196,'Tách '+b+' thành '+le+' và '+con+': bớt '+le+' để được 10, rồi bớt tiếp '+con+'.',{c:15,m:'#37474f'});
  s+=RC(110,220,400,96,'#fff8e1','#ffe082',10,1.2)+TX(310,246,'Bảng trừ: các phép trừ có cùng số bị trừ '+a,{c:14,d:1,m:'#e65100'});let x=130;for(let j=a-9;j<=9;j++){if(x<500)s+=TX(x,284,a+' − '+j+' = '+(a-j),{c:13,a:'start',m:j===b?'#c62828':'#263238',d:j===b});x+=Math.max(76,(380/(19-a)))}
  return s},
 so:v=>{const b=Math.max(v.b,v.a-9);return [['Phép trừ',v.a+' − '+b],['Bớt để về 10',String(v.a-10)],['Bớt tiếp',String(b-v.a+10)],['Kết quả',String(v.a-b)]]}});

/* Bài 13 – Bài toán về nhiều hơn, ít hơn một số đơn vị */
T({id:'m2toan_2_nhieuhon',lop:[2],bai:'Bài 13',ten:'Nhiều hơn, ít hơn một số đơn vị: xếp hai hàng',mota:'Hàng trên có a bông hoa. Chọn dạng: hàng dưới nhiều hơn (1) hay ít hơn (2) hàng trên b bông. Bấm Chạy để xếp hàng dưới thẳng cột với hàng trên, thấy phần “nhiều hơn” hoặc “ít hơn”.',kt:[620,340],hoatHinh:true,
 gv:gv('Giải bài toán về nhiều hơn, ít hơn một số đơn vị (một bước tính).',['Hàng trên có mấy bông hoa?','Hàng dưới nhiều hơn (ít hơn) hàng trên mấy bông?','Phần nào trên hình cho biết “nhiều hơn 3”?','Vậy hàng dưới có mấy bông? Làm phép tính gì?'],['Bước 1: HS đọc đề, nêu cái đã cho, cái phải tìm.','Bước 2: Bấm ▶ Chạy, quan sát hàng dưới xếp thẳng cột.','Bước 3: Nhận xét: nhiều hơn → cộng; ít hơn → trừ.','Bước 4: HS giải bài toán vào vở.'],['Mai có 8 cái kẹo, Nam nhiều hơn Mai 4 cái. Nam có? (12 cái)','Lan có 14 quyển vở, Hà ít hơn Lan 5 quyển. Hà có? (9 quyển)']),
 tham:{d:{min:1,max:2,buoc:1,mac:1,ten:'Dạng (1 nhiều hơn, 2 ít hơn)'},a:{min:3,max:14,buoc:1,mac:8,ten:'Hàng trên'},b:{min:1,max:6,buoc:1,mac:3,ten:'Hơn/kém'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(v.d===2&&v.b>=v.a)v.b=v.a-1;if(v.d===1&&v.a+v.b>18)v.b=18-v.a;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const nh=v.d===1,a=v.a,b=nh?Math.min(v.b,18-a):Math.min(v.b,a-1),n2=nh?a+b:a-b,h=Math.min(n2,Math.floor(st.tg/0.08)),cw=31,x0=40;let s='';
  s+=TX(20,40,'Hàng trên: '+a+' bông',{c:14,d:1,a:'start',m:'#ad1457'});for(let i=0;i<a;i++)s+=V.hoa(x0+i*cw,74,1.1,'#f06292');
  for(let i=0;i<h;i++)s+=V.hoa(x0+i*cw,158,1.1,'#64b5f6');
  if(h>=n2){if(nh){s+=RC(x0+a*cw-15,138,b*cw,40,'rgba(255,235,59,.3)','#f9a825',6,1.5)+TX(x0+(a+b/2)*cw-15,200,'nhiều hơn '+b,{c:13,d:1,m:'#e65100'})}else{s+=RC(x0+n2*cw-15,54,b*cw,40,'rgba(255,235,59,.3)','#f9a825',6,1.5)+TX(x0+(n2+b/2)*cw-15,40,'hàng dưới ít hơn '+b,{c:13,d:1,m:'#e65100'})}
   for(let i=0;i<Math.min(a,n2);i++)s+=LN(x0+i*cw,90,x0+i*cw,140,'#b0bec5',1,'3 3')}
  s+=RC(16,110,218,20,'#fff','none')+TX(20,124,'Hàng dưới: '+(nh?'nhiều hơn ':'ít hơn ')+b+' bông',{c:14,d:1,a:'start',m:'#1565c0'});
  s+=RC(60,222,500,108,'#e8f5e9','#a5d6a7',10,1.2)+TX(310,250,'Số bông hoa ở hàng dưới là:',{c:15})+TX(310,284,h>=n2?a+(nh?' + ':' − ')+b+' = '+n2+' (bông)':'…',{c:22,d:1,m:'#c62828'})+TX(310,314,nh?'Nhiều hơn → làm tính cộng':'Ít hơn → làm tính trừ',{c:14,m:'#2e7d32'});return s},
 so:v=>{const nh=v.d===1,b=nh?Math.min(v.b,18-v.a):Math.min(v.b,v.a-1);return [['Hàng trên',String(v.a)],['Hàng dưới',String(nh?v.a+b:v.a-b)]]}});

/* Bài 19, 22 – Cộng, trừ có nhớ với que tính (bó 10 que / tháo 1 bó) */
T({id:'m2toan_2_congnho',lop:[2],bai:'Bài 19',ten:'Cộng có nhớ: đủ 10 que lẻ thì bó thành 1 chục',mota:'Chọn số có hai chữ số và số có một chữ số. Bấm Chạy: gộp que lẻ; khi đủ 10 que lẻ thì bó lại thành 1 chục (chính là “nhớ 1” sang hàng chục).',kt:[620,340],hoatHinh:true,
 gv:gv('Hiểu ý nghĩa “nhớ 1 sang hàng chục” và thực hiện phép cộng (có nhớ) số có hai chữ số với số có một chữ số.',['Gộp que lẻ được bao nhiêu que?','Đủ 10 que lẻ ta làm gì?','Bó mới thêm vào hàng nào?','Khi đặt tính, “nhớ 1” ghi ở đâu?'],['Bước 1: Chọn 36 + 8, HS lấy que tính theo.','Bước 2: Bấm ▶ Chạy: 6 + 8 = 14 que lẻ, bó 10 que thành 1 chục.','Bước 3: Đếm: 3 chục + 1 chục = 4 chục, còn 4 que → 44.','Bước 4: Đặt tính và nói: 6 cộng 8 bằng 14, viết 4 nhớ 1…'],['47 + 5 = ? (52)','28 + 9 = ? (37)']),
 tham:{a:{min:11,max:89,buoc:1,mac:36,ten:'Số có hai chữ số'},b:{min:2,max:9,buoc:1,mac:8,ten:'Số có một chữ số'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(v.a+v.b>99)v.b=99-v.a;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 nut:[{ten:'Số khác',lam:(v,st)=>{do{v.a=R(11,89)}while(v.a%10<2);v.b=R(Math.max(2,10-v.a%10),9);st.tg=0}}],
 ve:(v,st)=>{const a=v.a,b=Math.min(v.b,99-a),ca=Math.floor(a/10),da=a%10,tong=da+b,nho=tong>=10,t=st.tg;let s=RC(10,10,400,250,'#fffde7','#ffe082',12,1.2);
  for(let i=0;i<ca;i++)s+=V.bo(26+i*30,24);const ph=Math.min(1,t/0.6),bb=nho&&t>0.9;
  for(let i=0;i<tong;i++){let x,y;if(i<da){x=26+i*13;y=92}else{const j=i-da,x1=30+j*13,y1=158,x2=26+i*13,y2=92;x=x1+(x2-x1)*ph;y=y1+(y2-y1)*ph}if(bb&&i<10){continue}if(bb){x=26+(i-10)*13+50}s+=V.que(Math.min(x,390),y,46)}
  if(bb){const xn=26+ca*30;s+=V.bo(xn,24)+RC(xn-4,20,32,58,'none','#e65100',5,2)+TX(xn+14,16,'bó mới',{c:12,d:1,m:'#e65100'})}
  s+=TX(20,232,t<0.6?'Có '+a+' que, thêm '+b+' que':(nho?(bb?'Bó 10 que lẻ thành 1 chục → nhớ 1':'Gộp que lẻ: '+da+' + '+b+' = '+tong+' que'):'Gộp que lẻ: '+da+' + '+b+' = '+tong+' que'),{c:14,a:'start',m:'#5d4037',d:1});
  if(t>1.1)s+=TX(20,252,'Có '+(ca+(nho?1:0))+' chục và '+(tong%10)+' que lẻ = '+(a+b)+' que',{c:15,a:'start',m:'#1b5e20',d:1});
  const xr=540,cw=40;s+=RC(430,10,180,230,'#fff','#cfd8dc',12,1.2)+TX(xr-cw,34,'Chục',{c:12,m:'#455a64'})+TX(xr,34,'Đ.vị',{c:12,m:'#455a64'})+TX(xr-cw,80,String(ca),{c:32,d:1,mono:1})+TX(xr,80,String(da),{c:32,d:1,mono:1})+TX(xr,124,String(b),{c:32,d:1,m:'#1565c0',mono:1})+TX(xr-2*cw+4,104,'+',{c:30,d:1,m:'#c62828'})+LN(xr-2*cw-6,138,xr+22,138,'#263238',2.4);
  if(t>0.6)s+=TX(xr,180,String(tong%10),{c:32,d:1,m:'#2e7d32',mono:1});if(nho&&t>0.9)s+=TX(xr-cw+14,56,'1',{c:14,d:1,m:'#e65100'});if(t>1.1)s+=TX(xr-cw,180,String(Math.floor((a+b)/10)),{c:32,d:1,m:'#2e7d32',mono:1});
  s+=TX(310,286,t>1.1?da+' cộng '+b+' bằng '+tong+(nho?', viết '+(tong%10)+', nhớ 1; '+ca+' thêm 1 bằng '+(ca+1)+', viết '+(ca+1):', viết '+tong+'; hạ '+ca+', viết '+ca):'',{c:15,m:'#37474f'})+(t>1.1?TX(310,314,a+' + '+b+' = '+(a+b),{c:26,d:1,m:'#1b5e20'}):'');return s},
 so:v=>{const b=Math.min(v.b,99-v.a);return [['Phép cộng',v.a+' + '+b+' = '+(v.a+b)],['Có nhớ?',v.a%10+b>=10?'có (nhớ 1 chục)':'không']]}});
T({id:'m2toan_2_trunho',lop:[2],bai:'Bài 22',ten:'Trừ có nhớ: tháo 1 bó chục thành 10 que lẻ',mota:'Chọn số có hai chữ số và số có một chữ số lớn hơn chữ số hàng đơn vị. Bấm Chạy: que lẻ không đủ để bớt nên tháo 1 bó chục ra 10 que, rồi bớt. Số chục giảm đi 1 (chính là “nhớ 1”).',kt:[620,340],hoatHinh:true,
 gv:gv('Hiểu cách “mượn 1 chục” và thực hiện phép trừ (có nhớ) số có hai chữ số cho số có một chữ số.',['Có mấy que lẻ? Có bớt được 8 que lẻ không?','Muốn đủ que để bớt, ta làm thế nào?','Tháo 1 bó thì còn mấy bó? Có mấy que lẻ?','Bớt 8 que còn lại bao nhiêu que?'],['Bước 1: Chọn 42 − 8, HS thử bớt trên que tính.','Bước 2: Bấm ▶ Chạy: tháo 1 bó thành 10 que, được 12 que lẻ, bớt 8.','Bước 3: Đếm: 3 chục và 4 que = 34.','Bước 4: Đặt tính: 12 trừ 8 bằng 4, viết 4, nhớ 1; 4 trừ 1 bằng 3, viết 3.'],['53 − 7 = ? (46)','31 − 4 = ? (27)']),
 tham:{a:{min:11,max:98,buoc:1,mac:42,ten:'Số có hai chữ số'},b:{min:2,max:9,buoc:1,mac:8,ten:'Số có một chữ số'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(v.b>v.a)v.b=Math.min(9,v.a);st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 nut:[{ten:'Số khác',lam:(v,st)=>{v.a=R(11,98);if(v.a%10===9)v.a--;v.b=R(Math.max(2,v.a%10+1),9);st.tg=0}}],
 ve:(v,st)=>{const a=v.a,b=Math.min(v.b,a),ca=Math.floor(a/10),da=a%10,muon=b>da,t=st.tg,thao=muon&&t>0.5,gach=t>1.0;let s=RC(10,10,400,230,'#fffde7','#ffe082',12,1.2);
  const nb=thao?ca-1:ca;for(let i=0;i<nb;i++)s+=V.bo(26+i*30,30);const nl=thao?da+10:da,xl=26+nb*30+(nb?10:0),sp=nl>14?9:12;
  for(let i=0;i<nl;i++){const x=xl+i*sp;s+=V.que(x,30,50);if(thao&&i>=da)s+=RC(x-1,28,7,54,'none','#43a047',2,1.2);if(gach&&i>=nl-b)s+=LN(x-3,44,x+8,64,'#d32f2f',2.4)+LN(x+8,44,x-3,64,'#d32f2f',2.4)}
  s+=TX(20,112,muon?(thao?'Tháo 1 bó: còn '+(ca-1)+' chục và '+(da+10)+' que lẻ':da+' que lẻ, không bớt được '+b+' que'):'Có đủ '+da+' que lẻ để bớt '+b+' que',{c:14,a:'start',d:1,m:'#5d4037'});
  if(gach)s+=TX(20,140,'Bớt '+b+' que: '+(muon?(da+10)+' − '+b+' = '+(da+10-b):da+' − '+b+' = '+(da-b))+' que lẻ',{c:14,a:'start',m:'#5d4037'})+TX(20,176,'Còn lại '+(a-b)+' que tính',{c:17,a:'start',d:1,m:'#1b5e20'});
  const xr=540,cw=40;s+=RC(430,10,180,230,'#fff','#cfd8dc',12,1.2)+TX(xr-cw,34,'Chục',{c:12,m:'#455a64'})+TX(xr,34,'Đ.vị',{c:12,m:'#455a64'})+TX(xr-cw,80,String(ca),{c:32,d:1,mono:1})+TX(xr,80,String(da),{c:32,d:1,mono:1})+TX(xr,124,String(b),{c:32,d:1,m:'#1565c0',mono:1})+TX(xr-2*cw+4,104,'−',{c:30,d:1,m:'#c62828'})+LN(xr-2*cw-6,138,xr+22,138,'#263238',2.4);
  if(gach){s+=TX(xr,180,String((a-b)%10),{c:32,d:1,m:'#2e7d32',mono:1});if(a-b>=10)s+=TX(xr-cw,180,String(Math.floor((a-b)/10)),{c:32,d:1,m:'#2e7d32',mono:1});if(muon)s+=TX(xr-cw,122,'1',{c:15,d:1,m:'#e65100'})+CI(xr-cw,117,9,'none','#e65100',1.2)}
  s+=TX(310,276,gach?(muon?da+' không trừ được '+b+', lấy 1'+da+' trừ '+b+' bằng '+(da+10-b)+', viết '+(da+10-b)+', nhớ 1; '+ca+' trừ 1 bằng '+(ca-1)+', viết '+(ca-1):da+' trừ '+b+' bằng '+(da-b)+', viết '+(da-b)+'; hạ '+ca+', viết '+ca):'',{c:14,m:'#37474f'})+(gach?TX(310,314,a+' − '+b+' = '+(a-b),{c:26,d:1,m:'#1b5e20'}):'');return s},
 so:v=>{const b=Math.min(v.b,v.a);return [['Phép trừ',v.a+' − '+b+' = '+(v.a-b)],['Có nhớ?',b>v.a%10?'có (tháo 1 chục)':'không']]}});

/* Bài 25 – Ba điểm thẳng hàng */
T({id:'m2toan_2_thanghang',lop:[2],bai:'Bài 25',ten:'Ba điểm thẳng hàng – đoạn thẳng, đường thẳng',mota:'Kéo ba điểm A, B, C. Khi ba điểm cùng nằm trên một đường thẳng (thước kẻ đi qua cả ba điểm) thì ba điểm thẳng hàng. Quan sát đoạn thẳng AB (có hai đầu) và đường thẳng đi qua A, B (kéo dài mãi về hai phía).',kt:[620,340],
 gv:gv('Nhận biết điểm, đoạn thẳng, đường thẳng; nhận biết ba điểm thẳng hàng.',['Đoạn thẳng AB và đường thẳng AB khác nhau thế nào?','Làm sao kiểm tra ba điểm có thẳng hàng không?','Kéo C đến đâu thì A, B, C thẳng hàng?','Kể những ví dụ ba vật thẳng hàng trong lớp học.'],['Bước 1: GV kéo C ra xa đường thẳng, HS nhận xét “không thẳng hàng”.','Bước 2: HS lên kéo C cho nằm trên đường thẳng AB.','Bước 3: Dùng thước kẻ trên giấy kiểm tra ba điểm trong vở.','Bước 4: Nêu ví dụ thực tế (cây trồng thẳng hàng, bàn học…).'],['Ba điểm thẳng hàng là ba điểm cùng nằm trên một … (đường thẳng)','Đoạn thẳng có mấy đầu? (hai đầu)']),
 trangthai:()=>({A:[120,230],B:[300,170],C:[470,190]}),
 diem:[{id:'A',vitri:(v,st)=>st.A,keo:(v,st,x,y)=>{st.A=[Math.max(20,Math.min(600,x)),Math.max(30,Math.min(300,y))]}},{id:'B',vitri:(v,st)=>st.B,keo:(v,st,x,y)=>{st.B=[Math.max(20,Math.min(600,x)),Math.max(30,Math.min(300,y))]}},{id:'C',vitri:(v,st)=>st.C,keo:(v,st,x,y)=>{st.C=[Math.max(20,Math.min(600,x)),Math.max(30,Math.min(300,y))]}}],
 nut:[{ten:'Đặt C thẳng hàng',lam:(v,st)=>{const [a,b]=[st.A,st.B];st.C=[b[0]+(b[0]-a[0])*0.8,b[1]+(b[1]-a[1])*0.8];st.C=[Math.max(20,Math.min(600,st.C[0])),Math.max(30,Math.min(300,st.C[1]))]}}],
 ve:(v,st)=>{const A=st.A,B=st.B,C=st.C,dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1;const d=Math.abs(dx*(C[1]-A[1])-dy*(C[0]-A[0]))/L,th=d<6;let s='';
  s+=LN(A[0]-dx/L*900,A[1]-dy/L*900,A[0]+dx/L*900,A[1]+dy/L*900,'#90caf9',1.6,'7 5')+LN(A[0],A[1],B[0],B[1],'#1565c0',3.5);
  if(th)s+=LN(A[0]-dx/L*900,A[1]-dy/L*900,A[0]+dx/L*900,A[1]+dy/L*900,'#43a047',2.5);
  [[A,'A'],[B,'B'],[C,'C']].forEach(p=>s+=CI(p[0][0],p[0][1],5,'#263238','#263238')+TX(p[0][0]+10,p[0][1]-10,p[1],{c:18,d:1,a:'start'}));
  s+=RC(10,300,600,34,th?'#e8f5e9':'#fff3e0',th?'#66bb6a':'#ffb74d',8,1.2)+TX(310,323,th?'Ba điểm A, B, C thẳng hàng (cùng nằm trên một đường thẳng).':'Ba điểm A, B, C không thẳng hàng. Kéo C lại gần đường thẳng AB.',{c:15,d:1,m:th?'#1b5e20':'#e65100'});
  s+=TX(20,24,'Nét liền đậm: đoạn thẳng AB  –  Nét đứt: đường thẳng AB (kéo dài về hai phía)',{c:13,a:'start',m:'#455a64'});return s},
 so:(v,st)=>{const A=st.A,B=st.B,C=st.C,dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1;const d=Math.abs(dx*(C[1]-A[1])-dy*(C[0]-A[0]))/L;return [['Kết luận',d<6?'A, B, C thẳng hàng':'A, B, C không thẳng hàng']]}});

/* Bài 27 – Thực hành gấp, cắt, ghép, xếp hình */
const GH2=[{ten:'Hình chữ nhật cắt theo đường chéo, lật một mảnh → ghép thành hình tam giác',f:[[0,0],[160,0],[0,90]],m:[[160,0],[160,90],[0,90]],to:[[0,90],[0,0],[-160,0]],cut:[[160,0],[0,90]],x0:230,hinh:'hình tam giác',c:3},
 {ten:'Hình chữ nhật cắt theo đường chéo → ghép thành một hình tứ giác khác',f:[[0,0],[160,0],[0,90]],m:[[160,0],[160,90],[0,90]],to:[[0,0],[0,90],[-160,90]],cut:[[160,0],[0,90]],x0:230,hinh:'hình tứ giác',c:4},
 {ten:'Hình vuông gấp đôi rồi cắt → ghép hai mảnh thành hình chữ nhật dài',f:[[0,0],[120,0],[120,60],[0,60]],m:[[0,60],[120,60],[120,120],[0,120]],to:[[120,0],[240,0],[240,60],[120,60]],cut:[[0,60],[120,60]],x0:100,hinh:'hình chữ nhật',c:4}];
T({id:'m2toan_2_catghep',lop:[2],bai:'Bài 27',ten:'Gấp, cắt, ghép hình: cắt một hình rồi ghép thành hình mới',mota:'Chọn cách cắt (1–3) rồi bấm Chạy: tờ giấy được cắt thành hai mảnh, một mảnh di chuyển (và quay) để ghép thành hình mới. Đếm số cạnh, số đỉnh để gọi tên hình mới.',kt:[620,320],hoatHinh:true,
 gv:gv('Thực hành gấp, cắt, ghép hình; nhận dạng hình tam giác, hình tứ giác, hình chữ nhật mới tạo thành.',['Tờ giấy ban đầu là hình gì?','Cắt theo đường nào? Được mấy mảnh, mỗi mảnh là hình gì?','Ghép lại được hình gì? Hình mới có mấy cạnh?','Diện tích tờ giấy có thay đổi không (giấy có mất đi không)?'],['Bước 1: Chọn cách cắt 1, HS dự đoán hình mới.','Bước 2: Bấm ▶ Chạy, quan sát mảnh giấy di chuyển.','Bước 3: HS thực hành cắt ghép bằng giấy thủ công.','Bước 4: Thử cách 2, 3; so sánh các hình tạo được.'],['Cắt hình chữ nhật theo đường chéo được mấy hình tam giác? (2)','Hình có 4 cạnh gọi là hình gì? (tứ giác)']),
 tham:{c:{min:1,max:3,buoc:1,mac:1,ten:'Cách cắt'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const G=GH2[v.c-1],u0=Math.min(1,Math.max(0,(st.tg-0.3)/1)),u=u0*u0*(3-2*u0),x0=G.x0,y0=90;let s='';
  s+=PG(G.f.map(p=>[p[0]+x0,p[1]+y0]),'#ffcc80','#e65100',2);
  const P=G.m.map((p,i)=>[x0+p[0]+(G.to[i][0]-p[0])*u,y0+p[1]+(G.to[i][1]-p[1])*u]);s+=PG(P,'#80deea','#00838f',2);
  if(u0<0.02)s+=LN(x0+G.cut[0][0],y0+G.cut[0][1],x0+G.cut[1][0],y0+G.cut[1][1],'#c62828',2.5,'6 4')+TX(x0+(G.cut[0][0]+G.cut[1][0])/2,y0+(G.cut[0][1]+G.cut[1][1])/2+(v.c===3?18:28),'✂ đường cắt',{c:12,m:'#c62828',d:1});
  s+=TX(310,36,G.ten,{c:14,d:1,m:'#37474f'});s+=RC(450,70,160,170,'#f3e5f5','#ce93d8',10,1.2)+TX(530,110,u0>=1?'Hình mới:':'Bấm ▶ Chạy',{c:14,m:'#6a1b9a'})+(u0>=1?TX(530,150,G.hinh,{c:17,d:1,m:'#4a148c'})+TX(530,186,'Số cạnh: '+G.c,{c:14})+TX(530,212,'Số đỉnh: '+G.c,{c:14}):'');return s},
 so:v=>[['Cách cắt',String(v.c)],['Hình mới',GH2[v.c-1].hinh]]});

/* Bài 38 – Thừa số, tích */
T({id:'m2toan_2_thuaso',lop:[2],bai:'Bài 38',ten:'Thừa số – tích: xếp chấm thành các hàng bằng nhau',mota:'Chọn số chấm mỗi hàng (a) và số hàng (b). a được lấy b lần: a × b. Hai số a, b là thừa số, kết quả là tích. Bấm “Đổi chỗ” để thấy a × b = b × a.',kt:[620,330],
 gv:gv('Nhận biết thừa số, tích; biết viết tổng các số hạng bằng nhau thành phép nhân.',['Mỗi hàng có mấy chấm? Có mấy hàng?','Viết thành tổng các số hạng bằng nhau thế nào?','Viết thành phép nhân thế nào? Thừa số là những số nào?','Đổi chỗ hai thừa số, tích có thay đổi không?'],['Bước 1: Đặt a = 5, b = 3, HS viết 5 + 5 + 5 = 15.','Bước 2: Chuyển thành 5 × 3 = 15, gọi tên thừa số, tích.','Bước 3: Bấm “Đổi chỗ”, nhận xét 3 × 5 = 5 × 3.','Bước 4: HS tự chọn a, b và đọc phép nhân.'],['Trong 2 × 6 = 12, 12 gọi là gì? (tích)','4 + 4 + 4 viết thành phép nhân? (4 × 3)']),
 tham:{a:{min:1,max:10,buoc:1,mac:5,ten:'Mỗi hàng (a)'},b:{min:1,max:6,buoc:1,mac:3,ten:'Số hàng (b)'}},trangthai:()=>({xoay:0}),
 nut:[{ten:'Đổi chỗ',lam:(v,st)=>{st.xoay=1-st.xoay}}],
 ve:(v,st)=>{const a=v.a,b=v.b,r=st.xoay?a:b,c=st.xoay?b:a,cs=26;let s='';
  for(let i=0;i<r;i++)for(let j=0;j<c;j++)s+=V.cham(40+j*cs,40+i*cs,9,st.xoay?MAU[j%10]:MAU[i%10]);
  if(!st.xoay)for(let i=0;i<b;i++)s+=TX(40+c*cs+4,45+i*cs,'→ '+a,{c:13,a:'start',m:'#546e7a'});
  s+=TX(320,40,st.xoay?Array(a).fill(b).join(' + ')+' = '+a*b:Array(b).fill(a).join(' + ')+' = '+a*b,{c:15,a:'start',m:'#37474f'});
  const f1=st.xoay?b:a,f2=st.xoay?a:b;[[370,f1,'#c62828'],[412,'×','#c62828'],[454,f2,'#c62828'],[496,'=','#c62828'],[550,a*b,'#c62828']].forEach(z=>s+=TX(z[0],120,String(z[1]),{c:34,d:1,m:z[2]}));
  [[370,'Thừa số','#1565c0'],[454,'Thừa số','#1565c0'],[550,'Tích','#2e7d32']].forEach(z=>s+=TX(z[0],152,'↑',{c:15})+TX(z[0],172,z[1],{c:13,d:1,m:z[2]}));
  s+=RC(320,220,290,90,'#fff8e1','#ffe082',10,1.2)+TX(465,250,f1+' được lấy '+f2+' lần',{c:15})+TX(465,280,a+' × '+b+' = '+b+' × '+a+' = '+a*b,{c:16,d:1,m:'#4e342e'});return s},
 so:v=>[['Thừa số',v.a+' và '+v.b],['Tích',String(v.a*v.b)]]});

/* Bài 39, 40 – Bảng nhân 2, bảng nhân 5 */
bangNhan({id:'m2toan_2_bangnhan2',lop:2,bai:'Bài 39',n:2,mac:4,mau:0,chia:false,ten:'Bảng nhân 2: mỗi tấm bìa 2 chấm tròn',mota:'Kéo thanh trượt (hoặc bấm Thêm/Bớt 1 tấm) để lấy thêm tấm bìa 2 chấm tròn; bấm Chạy để đếm thêm 2. Thêm 1 tấm thì tích tăng thêm 2.',
 gv:gv('Lập và thuộc bảng nhân 2; vận dụng tính nhẩm, giải toán.',['Mỗi tấm bìa có mấy chấm? 2 được lấy mấy lần?','Đếm thêm 2: 2, 4, 6, … tiếp theo là số nào?','2 × 5 hơn 2 × 4 bao nhiêu?','Kết quả bảng nhân 2 có gì đặc biệt?'],['Bước 1: Lấy 1, 2, 3 tấm bìa, HS lập phép nhân tương ứng.','Bước 2: Bấm ▶ Chạy, cả lớp đếm thêm 2.','Bước 3: HS đọc bảng nhân 2 (bên phải), che dần để học thuộc.','Bước 4: Liên hệ: 2 chiếc đũa, 2 bánh xe đạp…'],['2 × 7 = ? (14)','Mỗi đôi đũa có 2 chiếc, 6 đôi có mấy chiếc? (12 chiếc)'])});
bangNhan({id:'m2toan_2_bangnhan5',lop:2,bai:'Bài 40',n:5,mac:3,mau:1,chia:false,ten:'Bảng nhân 5: mỗi tấm bìa 5 chấm tròn',mota:'Lấy dần các tấm bìa, mỗi tấm 5 chấm tròn: 5 được lấy 1, 2, 3, … lần. Bấm Chạy để đếm thêm 5. Kết quả bảng nhân 5 có chữ số tận cùng là 0 hoặc 5.',
 gv:gv('Lập và thuộc bảng nhân 5; vận dụng tính nhẩm, giải toán.',['5 được lấy 3 lần viết thế nào?','Đếm thêm 5 từ 5 đến 50.','Các tích trong bảng nhân 5 có chữ số tận cùng là gì?','5 × 6 bằng 5 × 5 cộng thêm mấy?'],['Bước 1: Lấy 1 → 3 tấm bìa, lập phép nhân.','Bước 2: Bấm ▶ Chạy, đếm thêm 5 theo nhịp.','Bước 3: HS nhận xét chữ số tận cùng 0 hoặc 5.','Bước 4: Liên hệ: mỗi bàn tay 5 ngón.'],['5 × 8 = ? (40)','Mỗi nhóm 5 bạn, 4 nhóm có mấy bạn? (20 bạn)'])});

/* Bài 41/42 – Số bị chia, số chia, thương */
T({id:'m2toan_2_thuong',lop:[2],bai:'Bài 42',ten:'Số bị chia – số chia – thương (từ phép nhân)',mota:'Chọn số nhóm và số đồ vật mỗi nhóm. Từ một phép nhân lập được hai phép chia. Mỗi thành phần được gọi tên: số bị chia, số chia, thương.',kt:[620,330],
 gv:gv('Nhận biết số bị chia, số chia, thương; lập phép chia từ phép nhân.',['Có mấy nhóm, mỗi nhóm mấy quả?','Từ 4 × 3 = 12 lập được những phép chia nào?','Trong 12 : 3 = 4, số nào là số chia?','12 : 3 cũng gọi là gì?'],['Bước 1: HS viết phép nhân theo hình.','Bước 2: Đọc hai phép chia tương ứng.','Bước 3: Gọi tên thành phần từng phép chia (bảng bên phải).','Bước 4: HS tự đặt số nhóm, đồ vật rồi đố bạn.'],['Trong 10 : 2 = 5, số bị chia là? (10)','Thương của 15 và 5 là? (3)']),
 tham:{a:{min:2,max:5,buoc:1,mac:3,ten:'Số nhóm'},b:{min:2,max:5,buoc:1,mac:4,ten:'Mỗi nhóm'}},
 ve:v=>{const a=v.a,b=v.b,p=a*b;let s='';for(let i=0;i<a;i++){const x=20+i*112;s+=RC(x,20,102,96,'#fff3e0','#ffb74d',10,1.4);for(let j=0;j<b;j++)s+=V.tao(x+22+(j%3)*30,46+Math.floor(j/3)*36,0.95)}
  s+=TX(20,146,'Có '+a+' nhóm, mỗi nhóm '+b+' quả: '+b+' × '+a+' = '+p,{c:16,d:1,a:'start',m:'#4e342e'});
  const row=(y,q1,q2,q3)=>TX(150,y,q1+' : '+q2+' = '+q3,{c:24,d:1,m:'#c62828'})+TX(320,y,'→',{c:20})+TX(350,y-10,q1+': số bị chia',{c:13,a:'start'})+TX(350,y+6,q2+': số chia',{c:13,a:'start'})+TX(350,y+22,q3+': thương',{c:13,a:'start',m:'#2e7d32',d:1});
  s+=row(196,p,a,b)+row(270,p,b,a);s+=TX(310,316,p+' : '+a+' cũng gọi là thương',{c:13,m:'#757575'});return s},
 so:v=>[['Phép nhân',v.b+' × '+v.a+' = '+v.a*v.b],['Phép chia',v.a*v.b+' : '+v.a+' = '+v.b+';  '+v.a*v.b+' : '+v.b+' = '+v.a]]});

/* Bài 43, 44 – Bảng chia 2, bảng chia 5: chia đều */
function chiaDeu(o){const n=o.n;T({id:o.id,lop:[2],bai:o.bai,ten:o.ten,mota:o.mota,kt:[620,360],hoatHinh:true,gv:o.gv,
 tham:{k:{min:1,max:10,buoc:1,mac:o.mac,ten:'Mỗi phần được'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const k=v.k,tot=n*k,h=Math.min(tot,Math.floor(st.tg/Math.min(0.06,1.1/tot)));let s='';const pw=Math.min(112,560/n),pl=i=>[310-n*pw/2+i*pw+pw/2,250];
  s+=RC(220,14,180,96,'#efebe9','#8d6e63',12,1.4)+TX(310,30,'Còn '+(tot-h)+' cái kẹo',{c:12,m:'#5d4037'});
  for(let j=0;j<tot-h;j++)s+=V.cham(236+(j%14)*11,48+Math.floor(j/14)*11,4.5,'#ec407a');
  for(let i=0;i<n;i++){const p=pl(i);s+=`<ellipse cx="${N(p[0])}" cy="${N(p[1]+34)}" rx="${N(pw/2-6)}" ry="14" fill="#e3f2fd" stroke="#64b5f6" stroke-width="1.5"/>`}
  for(let j=0;j<h;j++){const i=j%n,m=Math.floor(j/n),p=pl(i),cols=Math.max(2,Math.floor((pw-20)/11));s+=V.cham(p[0]-((cols-1)*11)/2+(m%cols)*11,p[1]+26-Math.floor(m/cols)*11,4.5,'#ec407a')}
  for(let i=0;i<n;i++){const p=pl(i);s+=TX(p[0],p[1]+66,h>=tot?k+' cái':'',{c:13,d:1,m:'#1565c0'})}
  s+=TX(310,132,'Chia đều '+tot+' cái kẹo cho '+n+' bạn, mỗi bạn '+(h>=tot?k:'?')+' cái kẹo.',{c:16,d:1,m:'#37474f'});
  if(h>=tot)s+=TX(310,166,tot+' : '+n+' = '+k,{c:28,d:1,m:'#c62828'})+TX(310,194,'(vì '+n+' × '+k+' = '+tot+')',{c:14,m:'#546e7a'});
  s+=RC(470,10,140,110,'#f3e5f5','#ce93d8',10,1.2)+TX(540,28,'Bảng chia '+n,{c:12,d:1,m:'#6a1b9a'});for(let i=1;i<=10;i++){const c=i<=5?0:1,y=44+((i-1)%5)*16;s+=TX(482+c*66,y,n*i+':'+n+'='+i,{c:11,a:'start',d:i===k,m:i===k?'#c62828':'#263238'})}return s},
 so:v=>[['Phép chia',n*v.k+' : '+n+' = '+v.k],['Phép nhân tương ứng',n+' × '+v.k+' = '+n*v.k]]})}
chiaDeu({id:'m2toan_2_bangchia2',bai:'Bài 43',n:2,mac:4,ten:'Bảng chia 2: chia đều cho 2 bạn',mota:'Chọn số kẹo mỗi bạn được, bấm Chạy: kẹo được chia lần lượt cho 2 bạn, mỗi lượt mỗi bạn 1 cái, đến khi hết. Từ phép nhân 2 × k suy ra phép chia (2 × k) : 2 = k.',
 gv:gv('Lập và thuộc bảng chia 2 dựa vào bảng nhân 2.',['Có bao nhiêu cái kẹo? Chia cho mấy bạn?','Mỗi lượt chia mỗi bạn mấy cái?','Hết kẹo, mỗi bạn được mấy cái?','Dựa vào bảng nhân 2 nào để tính 16 : 2?'],['Bước 1: HS dự đoán mỗi bạn được mấy cái.','Bước 2: Bấm ▶ Chạy để chia lần lượt.','Bước 3: Viết phép chia và phép nhân tương ứng.','Bước 4: Đọc bảng chia 2 (góc phải).'],['18 : 2 = ? (9)','Có 12 bông hoa cắm đều vào 2 lọ, mỗi lọ mấy bông? (6 bông)'])});
chiaDeu({id:'m2toan_2_bangchia5',bai:'Bài 44',n:5,mac:3,ten:'Bảng chia 5: chia đều cho 5 bạn',mota:'Chọn số kẹo mỗi bạn được, bấm Chạy: kẹo được chia lần lượt cho 5 bạn đến khi hết. Từ 5 × k suy ra (5 × k) : 5 = k.',
 gv:gv('Lập và thuộc bảng chia 5 dựa vào bảng nhân 5.',['Có bao nhiêu cái kẹo? Chia cho mấy bạn?','Mỗi bạn được mấy cái?','Phép nhân nào giúp tìm nhanh 35 : 5?','Các số bị chia trong bảng chia 5 có gì đặc biệt?'],['Bước 1: Đọc số kẹo, HS ước lượng mỗi bạn được mấy cái.','Bước 2: Bấm ▶ Chạy, kiểm tra.','Bước 3: Viết phép chia từ phép nhân.','Bước 4: Đọc bảng chia 5, thi đố nhanh.'],['40 : 5 = ? (8)','Có 25 quả cam xếp đều vào 5 đĩa, mỗi đĩa mấy quả? (5 quả)'])});

/* Bài 46 – Khối trụ, khối cầu */
T({id:'m2toan_2_khoitru',lop:[2],bai:'Bài 46',ten:'Khối trụ, khối cầu: vật nào lăn được?',mota:'Chọn vật (1: khối cầu, 2: khối trụ nằm, 3: khối trụ đứng, 4: khối lập phương) rồi bấm Chạy để thả trên mặt dốc. Khối cầu lăn được mọi hướng; khối trụ lăn được khi đặt nằm; khối trụ đứng và khối lập phương không lăn.',kt:[620,330],hoatHinh:true,
 gv:gv('Nhận dạng khối trụ, khối cầu qua đặc điểm và đồ vật thực tế.',['Khối cầu có mặt phẳng nào không?','Khối trụ có mấy mặt phẳng? Các mặt đó là hình gì?','Vì sao khối trụ đứng không lăn?','Kể đồ vật có dạng khối trụ, khối cầu.'],['Bước 1: Cho HS sờ quả bóng, lon sữa; gọi tên khối.','Bước 2: Lần lượt chọn 4 vật, dự đoán trước khi bấm ▶ Chạy.','Bước 3: Rút ra đặc điểm: mặt cong thì lăn được.','Bước 4: Phân loại đồ vật quanh lớp.'],['Quả bóng có dạng khối gì? (khối cầu)','Hộp sữa hình lon có dạng khối gì? (khối trụ)']),
 tham:{v:{min:1,max:4,buoc:1,mac:1,ten:'Vật (1–4)'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const lan=v.v<=2,ang=Math.atan2(120,420),L=Math.min(lan?0.5*200*st.tg*st.tg:0,430),r=28;let s=`<defs><radialGradient id="m2kc" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e53935"/></radialGradient><linearGradient id="m2kt" x1="0" x2="1"><stop offset="0" stop-color="#1565c0"/><stop offset=".45" stop-color="#90caf9"/><stop offset="1" stop-color="#1565c0"/></linearGradient></defs>`;
  s+=PG([[60,80],[480,200],[60,200]],'#d7ccc8','#6d4c41',2)+LN(20,200,600,200,'#6d4c41',3);const x=60+(L*Math.cos(ang)),y=80+L*Math.sin(ang),nx=Math.sin(ang),ny=-Math.cos(ang);
  const cx=x+nx*r,cy=y+ny*r,rot=L/r*180/Math.PI;
  if(v.v===1)s+=CI(cx,cy,r,'url(#m2kc)','#b71c1c',1.5)+`<path d="M${N(cx-r*Math.cos(rot*Math.PI/180))} ${N(cy-r*Math.sin(rot*Math.PI/180))} L${N(cx+r*Math.cos(rot*Math.PI/180))} ${N(cy+r*Math.sin(rot*Math.PI/180))}" stroke="#fff" stroke-width="2" opacity=".7"/>`;
  else if(v.v===2)s+=`<g transform="translate(${N(cx)} ${N(cy)}) rotate(${N(ang*180/Math.PI)})"><rect x="-40" y="${-r}" width="80" height="${2*r}" fill="url(#m2kt)" stroke="#0d47a1" stroke-width="1.5"/><ellipse cx="40" cy="0" rx="9" ry="${r}" fill="#64b5f6" stroke="#0d47a1" stroke-width="1.5"/><line x1="-40" y1="${N(-r*Math.cos(rot*Math.PI/180))}" x2="40" y2="${N(-r*Math.cos(rot*Math.PI/180))}" stroke="#fff" stroke-width="2" opacity=".6"/></g>`;
  else if(v.v===3)s+=`<g transform="translate(${N(x+nx*36)} ${N(y+ny*36)}) rotate(${N(ang*180/Math.PI)})"><rect x="-22" y="-36" width="44" height="72" fill="url(#m2kt)" stroke="#0d47a1" stroke-width="1.5"/><ellipse cx="0" cy="-36" rx="22" ry="7" fill="#90caf9" stroke="#0d47a1" stroke-width="1.5"/></g>`;
  else s+=`<g transform="translate(${N(x+nx*25)} ${N(y+ny*25)}) rotate(${N(ang*180/Math.PI)})"><rect x="-25" y="-25" width="50" height="50" fill="#ffca28" stroke="#ef6c00" stroke-width="1.5"/><polygon points="-25,-25 -13,-35 37,-35 25,-25" fill="#ffe082" stroke="#ef6c00" stroke-width="1.2"/><polygon points="25,-25 37,-35 37,15 25,25" fill="#ffb300" stroke="#ef6c00" stroke-width="1.2"/></g>`;
  const ten=['khối cầu','khối trụ (đặt nằm)','khối trụ (đặt đứng)','khối lập phương'][v.v-1];s+=RC(20,226,580,94,'#e8f5e9','#a5d6a7',10,1.2)+TX(310,256,'Vật: '+ten,{c:17,d:1,m:'#1b5e20'});
  s+=TX(310,286,st.tg<=0?'Bấm ▶ Chạy để thả vật trên mặt dốc':(lan?'Vật lăn xuống dốc vì có mặt cong tiếp xúc với mặt dốc.':'Vật không lăn vì mặt tiếp xúc với dốc là mặt phẳng.'),{c:15,m:'#37474f'})+TX(310,310,v.v<=3?(v.v===1?'Khối cầu: chỉ có mặt cong.':'Khối trụ: 2 mặt phẳng hình tròn và 1 mặt cong.'):'Khối lập phương: 6 mặt phẳng hình vuông.',{c:13,m:'#546e7a'});return s},
 so:v=>[['Vật',['khối cầu','khối trụ nằm','khối trụ đứng','khối lập phương'][v.v-1]],['Lăn được?',v.v<=2?'có':'không']]});

/* Bài 48 – Đơn vị, chục, trăm, nghìn */
T({id:'m2toan_2_nghin',lop:[2],bai:'Bài 48',ten:'10 đơn vị = 1 chục, 10 chục = 1 trăm, 10 trăm = 1 nghìn',mota:'Chọn loại khối (1: đơn vị, 2: chục, 3: trăm) và số khối. Khi đủ 10 khối, bấm Chạy để gộp lại thành 1 khối của hàng liền trên.',kt:[620,350],hoatHinh:true,
 gv:gv('Nhận biết quan hệ giữa đơn vị, chục, trăm, nghìn; đọc, viết các số tròn trăm, số 1000.',['10 khối đơn vị gộp lại được gì?','1 chục gồm mấy đơn vị?','Bao nhiêu chục thì được 1 trăm?','1 nghìn gồm mấy trăm? Viết số một nghìn thế nào?'],['Bước 1: Chọn khối đơn vị, tăng dần đến 10, bấm ▶ Chạy.','Bước 2: Chuyển sang khối chục, đếm 10 chục → 1 trăm.','Bước 3: Chuyển sang khối trăm, 10 trăm → 1 nghìn (1000).','Bước 4: HS đọc: 1 chục = 10 đơn vị; 1 trăm = 10 chục; 1 nghìn = 10 trăm.'],['1 trăm = … chục (10)','10 trăm = … (1 nghìn = 1000)']),
 tham:{l:{min:1,max:3,buoc:1,mac:1,ten:'Loại khối (1–3)'},n:{min:1,max:10,buoc:1,mac:10,ten:'Số khối'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const l=v.l,n=v.n,gop=n===10&&st.tg>0.3,u=Math.min(1,Math.max(0,(st.tg-0.3)/0.8));let s='';const val=[1,10,100][l-1]*n,ten=['đơn vị','chục','trăm'][l-1],tren=['chục','trăm','nghìn'][l-1];
  if(l===1){for(let i=0;i<n;i++)s+=V.dv(40+i*(22-u*4),220-u*0,18)}
  else if(l===2){for(let i=0;i<n;i++)s+=V.chuc(40+i*(26-u*7),60,15)}
  else{for(let i=0;i<n;i++){const off=gop?i*(2+(1-u)*0):i*0;s+=gop?V.tram(40+i*4*u+(1-u)*((i%5)*34),80-i*4*u+(1-u)*(Math.floor(i/5)*80),6.5):V.tram(40+(i%5)*72,30+Math.floor(i/5)*100,6.5)}}
  s+=RC(420,20,190,150,'#e3f2fd','#90caf9',12,1.2)+TX(515,56,n+' '+ten,{c:20,d:1,m:'#0d47a1'})+TX(515,96,'= '+val+' đơn vị',{c:16,m:'#37474f'});
  if(n===10)s+=TX(515,136,gop&&u>=1?'= 1 '+tren:'Đủ 10! Bấm ▶ Chạy',{c:gop&&u>=1?24:14,d:1,m:'#c62828'});
  if(gop&&u>=1)s+=RC(30,272,560,64,'#fff8e1','#ffb300',10,1.5)+TX(310,312,'10 '+ten+' = 1 '+tren+(l===3?'. Viết: 1000, đọc: một nghìn':' = '+val+' đơn vị'),{c:19,d:1,m:'#e65100'});
  else s+=TX(310,312,'Đếm: '+[...Array(n)].map((_,i)=>(i+1)*[1,10,100][l-1]).join(', '),{c:14,m:'#455a64'});return s},
 so:v=>[['Số khối',v.n+' '+['đơn vị','chục','trăm'][v.l-1]],['Giá trị',[1,10,100][v.l-1]*v.n+' đơn vị']]});

/* Bài 49, 50 – Số tròn trăm, tròn chục; so sánh */
T({id:'m2toan_2_tronchuc',lop:[2],bai:'Bài 50',ten:'So sánh số tròn trăm, tròn chục trên tia số',mota:'Kéo hai điểm a, b trên tia số từ 0 đến 1000 (bắt vào số tròn chục). Số ở bên phải lớn hơn. Bảng bên dưới so sánh số trăm trước, rồi đến số chục.',kt:[620,300],
 gv:gv('Đọc, viết, so sánh các số tròn trăm, tròn chục trong phạm vi 1000.',['Số tròn trăm có chữ số hàng chục, hàng đơn vị là gì?','Trên tia số, số nào nằm bên phải thì thế nào?','So sánh 370 và 430: so sánh hàng nào trước?','Khi số trăm bằng nhau thì so sánh gì?'],['Bước 1: Kéo a, b đến hai số tròn trăm, so sánh.','Bước 2: Kéo đến hai số tròn chục cùng số trăm, so sánh số chục.','Bước 3: HS đọc kết luận dưới tia số.','Bước 4: Thi xếp các số tròn chục theo thứ tự.'],['540 … 450 (>)','Số tròn trăm liền sau 600 là? (700)']),
 tham:{a:{min:0,max:1000,buoc:10,mac:370,ten:'a'},b:{min:0,max:1000,buoc:10,mac:430,ten:'b'}},
 diem:[{id:'a',vitri:v=>[40+v.a*0.54,120],keo:(v,st,x)=>{v.a=Math.max(0,Math.min(1000,Math.round((x-40)/0.54/10)*10))}},{id:'b',vitri:v=>[40+v.b*0.54,120],keo:(v,st,x)=>{v.b=Math.max(0,Math.min(1000,Math.round((x-40)/0.54/10)*10))}}],
 ve:v=>{const px=x=>40+x*0.54;let s=MUI(30,120,605,120,'#263238',2);for(let x=0;x<=1000;x+=10)s+=LN(px(x),x%100?116:108,px(x),x%100?124:132,'#263238',x%100?0.8:1.8);for(let x=0;x<=1000;x+=100)s+=TX(px(x),152,String(x),{c:12,d:1});
  s+=CI(px(v.a),120,8,'#e53935','#b71c1c',1.5)+TX(px(v.a),92,'a = '+v.a,{c:15,d:1,m:'#c62828'})+CI(px(v.b),120,8,'#1e88e5','#0d47a1',1.5)+TX(px(v.b),74,'b = '+v.b,{c:15,d:1,m:'#1565c0'});
  const d=v.a>v.b?'>':v.a<v.b?'<':'=';s+=TX(310,206,v.a+'  '+d+'  '+v.b,{c:30,d:1,m:'#1b5e20'});const ta=Math.floor(v.a/100),tb=Math.floor(v.b/100),ca=Math.floor(v.a/10)%10,cb=Math.floor(v.b/10)%10;
  s+=TX(310,246,v.a===v.b?'Hai số bằng nhau.':(ta!==tb?'So sánh số trăm: '+ta+' trăm '+(ta>tb?'>':'<')+' '+tb+' trăm.':'Số trăm bằng nhau ('+ta+' trăm); so sánh số chục: '+ca+(ca>cb?' > ':' < ')+cb+'.'),{c:15,m:'#37474f'});
  s+=TX(310,276,(v.a%100===0?v.a+' là số tròn trăm':v.a+' là số tròn chục')+';  '+(v.b%100===0?v.b+' là số tròn trăm':v.b+' là số tròn chục'),{c:13,m:'#757575'});return s},
 so:v=>[['So sánh',v.a+(v.a>v.b?' > ':v.a<v.b?' < ':' = ')+v.b]]});
T({id:'m2toan_2_tronchuc_khoi',lop:[2],bai:'Bài 49',ten:'Số tròn trăm, số tròn chục bằng khối trăm và thanh chục',mota:'Kéo thanh trượt để lấy thêm thanh chục. Cứ đủ 10 thanh chục thì đổi thành 1 tấm trăm. Đọc, viết số tròn chục; số có chữ số hàng chục và đơn vị là 0 là số tròn trăm.',kt:[620,330],
 gv:gv('Nhận biết, đọc, viết các số tròn chục, tròn trăm trong phạm vi 1000.',['Có mấy tấm trăm, mấy thanh chục?','Số đó viết thế nào? Đọc thế nào?','Chữ số hàng đơn vị của số tròn chục là gì?','Khi nào được số tròn trăm?'],['Bước 1: Kéo đến 23 thanh chục, HS đổi thành 2 trăm 3 chục = 230.','Bước 2: Kéo đến 30 thanh, nhận ra số tròn trăm 300.','Bước 3: HS đọc – viết nhiều số tròn chục.','Bước 4: Đếm thêm 10 từ một số tròn chục.'],['5 trăm và 6 chục là số nào? (560)','Số tròn trăm lớn nhất có ba chữ số? (900)']),
 tham:{n:{min:1,max:100,buoc:1,mac:23,ten:'Số thanh chục'}},
 ve:v=>{const tr=Math.floor(v.n/10),ch=v.n%10,x=v.n*10;let s='';for(let i=0;i<tr;i++)s+=V.tram(20+(i%5)*68,20+Math.floor(i/5)*68,6);for(let i=0;i<ch;i++)s+=V.chuc(370+i*22,20,13);
  s+=RC(20,170,580,150,'#e3f2fd','#90caf9',12,1.2)+TX(310,206,tr+' trăm và '+ch+' chục',{c:18,d:1,m:'#0d47a1'})+TX(310,252,'Viết: '+x,{c:30,d:1,m:'#c62828'})+TX(310,290,x%100===0?(x===1000?'Số 1000 – số tròn nghìn':'Số tròn trăm'):'Số tròn chục',{c:16,d:1,m:'#2e7d32'});return s},
 so:v=>[['Số',String(v.n*10)],['Gồm',Math.floor(v.n/10)+' trăm, '+v.n%10+' chục']]});

/* Bài 52 – Viết số thành tổng các trăm, chục, đơn vị */
T({id:'m2toan_2_tongtcd',lop:[2],bai:'Bài 52',ten:'Viết số thành tổng các trăm, chục, đơn vị (thẻ số chồng)',mota:'Chọn một số có ba chữ số. Bấm Chạy: ba thẻ số chồng lên nhau tách ra thành thẻ trăm, thẻ chục, thẻ đơn vị. Ví dụ 357 = 300 + 50 + 7.',kt:[620,300],hoatHinh:true,
 gv:gv('Viết số có ba chữ số thành tổng các trăm, chục, đơn vị và ngược lại.',['Số 357 gồm mấy trăm, mấy chục, mấy đơn vị?','Thẻ trăm ghi số nào?','Viết 357 thành tổng thế nào?','Nếu chữ số hàng chục là 0 thì viết tổng thế nào?'],['Bước 1: Chọn 357, HS dự đoán các thẻ.','Bước 2: Bấm ▶ Chạy để tách thẻ.','Bước 3: HS viết tổng tương ứng.','Bước 4: Thử số có chữ số 0 (ví dụ 405).'],['628 = 600 + … + 8 (20)','700 + 4 = ? (704)']),
 tham:{x:{min:100,max:999,buoc:1,mac:357,ten:'Số'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const u=Math.min(1,st.tg/1),t=Math.floor(v.x/100),c=Math.floor(v.x/10)%10,d=v.x%10,X=150,cw=44;let s='';const the=(x,y,txt,f)=>{let r=RC(x,y,txt.length*cw+16,64,f,'#455a64',8,1.5);for(let i=0;i<txt.length;i++)r+=TX(x+8+cw/2+i*cw,y+46,txt[i],{c:38,d:1,mono:1});return r};
  s+=the(X,40,String(t*100),'#ffcdd2')+the(X+cw+u*150,40,String(c*10),'#c8e6c9')+the(X+2*cw+u*270,40,String(d),'#bbdefb');
  s+=TX(310,170,u>=1?v.x+' = '+t*100+' + '+c*10+' + '+d:'',{c:28,d:1,m:'#1b5e20'});
  s+=TX(310,214,t+' trăm, '+c+' chục, '+d+' đơn vị',{c:16,m:'#37474f'});
  if(u>=1&&(c===0||d===0))s+=TX(310,250,'Có thể viết gọn: '+v.x+' = '+[t*100,c*10,d].filter(z=>z).join(' + '),{c:15,m:'#6a1b9a'});return s},
 so:v=>[['Tổng',Math.floor(v.x/100)*100+' + '+(Math.floor(v.x/10)%10)*10+' + '+v.x%10]]});

/* Bài 59–62 – Cộng, trừ trong phạm vi 1000 (đặt tính) */
cotCT({id:'m2toan_2_cong1000',lop:2,bai:'Bài 60',op:'+',nho:{min:1,max:1},a:[100,899,456],b:[10,899,237],tong:1000,ten:'Phép cộng (có nhớ) trong phạm vi 1000 – đặt tính từng hàng',mota:'Chọn hai số có tổng không quá 1000. Bấm Bước tiếp hoặc Chạy: cộng từ hàng đơn vị; khi tổng một hàng từ 10 trở lên thì viết chữ số hàng đơn vị và nhớ 1 sang hàng liền trước.',
 gv:gv('Đặt tính và thực hiện phép cộng (có nhớ) các số trong phạm vi 1000.',['Đặt tính thế nào cho đúng?','Hàng đơn vị cộng được bao nhiêu? Viết gì, nhớ gì?','Số nhớ được cộng vào hàng nào?','Làm sao thử lại kết quả?'],['Bước 1: HS đặt tính vào bảng con.','Bước 2: Bấm “Bước tiếp” từng hàng, HS nói theo.','Bước 3: So sánh với bảng con, sửa lỗi quên nhớ.','Bước 4: “Số khác” để luyện thêm.'],['456 + 237 = ? (693)','367 + 125 = ? (492)'])});
cotCT({id:'m2toan_2_tru1000',lop:2,bai:'Bài 62',op:'-',nho:{min:1,max:1},a:[100,999,732],b:[10,999,418],ten:'Phép trừ (có nhớ) trong phạm vi 1000 – đặt tính từng hàng',mota:'Chọn số bị trừ và số trừ. Bấm Bước tiếp hoặc Chạy: trừ từ hàng đơn vị; hàng nào không trừ được thì lấy thêm 10 rồi trừ và nhớ 1 vào số trừ ở hàng liền trước.',
 gv:gv('Đặt tính và thực hiện phép trừ (có nhớ) các số trong phạm vi 1000.',['2 có trừ được 8 không? Ta làm thế nào?','“Nhớ 1” được cộng vào đâu?','Kết quả có đúng không? Thử lại bằng phép tính nào?','Có hàng nào không phải nhớ?'],['Bước 1: HS đặt tính 732 − 418.','Bước 2: Bấm “Bước tiếp”, HS nói cách trừ từng hàng.','Bước 3: Thử lại bằng phép cộng (ô Thử lại).','Bước 4: Luyện thêm với “Số khác”.'],['732 − 418 = ? (314)','540 − 236 = ? (304)'])});

/* Bài 64 – Thu thập, phân loại, kiểm đếm số liệu */
const LQ=[['táo','#ef5350'],['cam','#ffa726'],['lê','#c0ca33'],['nho','#8e24aa']];
T({id:'m2toan_2_kiemdem',lop:[2],bai:'Bài 64',ten:'Kiểm đếm bằng vạch: phân loại quả trong giỏ',mota:'Giỏ có các loại quả lẫn lộn. Bấm Chạy: lần lượt từng quả được kiểm đếm, mỗi quả ghi một vạch vào bảng (cứ 5 vạch thì gạch chéo thành một nhóm). Bấm “Giỏ khác” để có số liệu mới.',kt:[620,340],hoatHinh:true,
 gv:gv('Thu thập, phân loại, kiểm đếm số liệu bằng vạch; trả lời câu hỏi về số liệu.',['Trong giỏ có mấy loại quả?','Mỗi khi đếm một quả ta ghi gì vào bảng?','Vì sao cứ 5 vạch lại gạch chéo?','Loại quả nào nhiều nhất, ít nhất?'],['Bước 1: HS quan sát giỏ, dự đoán loại quả nhiều nhất.','Bước 2: Bấm ▶ Chạy, theo dõi kiểm đếm.','Bước 3: Đọc kết quả: số quả mỗi loại, tổng số quả.','Bước 4: Bấm “Giỏ khác”, HS tự kiểm đếm trên giấy rồi đối chiếu.'],['4 vạch đứng và 1 vạch chéo là mấy? (5)','Có 7 quả cam thì ghi mấy nhóm vạch? (1 nhóm 5 và 2 vạch)']),
 trangthai:()=>({ds:[0,1,0,2,3,1,0,0,2,1,3,0,1,2,0,1,3,0,2,1],tg:0}),buoc:(v,st,dt)=>{st.tg+=dt},
 nut:[{ten:'Giỏ khác',lam:(v,st)=>{const n=R(14,24);st.ds=[...Array(n)].map(()=>R(0,3));st.tg=0}}],
 ve:(v,st)=>{const ds=st.ds,h=Math.min(ds.length,Math.floor(st.tg/0.06));let s=RC(10,10,280,320,'#efebe9','#a1887f',14,1.5);
  ds.forEach((k,i)=>{const x=40+(i%6)*44,y=46+Math.floor(i/6)*58;s+=`<g opacity="${i<h?0.3:1}">`+V.tao(x,y,1.1,LQ[k][1])+`</g>`+(i<h?LN(x-10,y-10,x+10,y+10,'#263238',2):'')});
  const dem=[0,0,0,0];for(let i=0;i<h;i++)dem[ds[i]]++;s+=RC(305,10,305,320,'#fff','#cfd8dc',10,1.2)+TX(350,40,'Loại',{c:14,d:1})+TX(470,40,'Kiểm đếm',{c:14,d:1})+TX(580,40,'Số',{c:14,d:1});
  LQ.forEach((q,j)=>{const y=86+j*60;s+=V.tao(330,y-6,0.9,q[1])+TX(350,y,q[0],{c:14,a:'start'});const n=dem[j];for(let g=0;g<Math.ceil(n/5);g++){const m=Math.min(5,n-g*5),x0=420+g*44;for(let z=0;z<Math.min(4,m);z++)s+=LN(x0+z*8,y-16,x0+z*8,y+4,'#263238',2);if(m===5)s+=LN(x0-4,y-2,x0+30,y-14,'#c62828',2.2)}
   s+=TX(580,y,h>=ds.length?String(n):'',{c:17,d:1,m:'#1565c0'})});
  if(h>=ds.length){const mx=Math.max(...dem),mn=Math.min(...dem);s+=TX(458,312,'Nhiều nhất: '+LQ.filter((q,j)=>dem[j]===mx).map(q=>q[0]).join(', ')+'; ít nhất: '+LQ.filter((q,j)=>dem[j]===mn).map(q=>q[0]).join(', '),{c:12,m:'#2e7d32'})}return s},
 so:(v,st)=>{const d=[0,0,0,0];st.ds.forEach(k=>d[k]++);return [['Tổng số quả',String(st.ds.length)],...LQ.map((q,j)=>[q[0],String(d[j])])]}});

/* Bài 66 – Lựa chọn khả năng: chắc chắn, có thể, không thể */
T({id:'m2toan_2_khanang',lop:[2],bai:'Bài 66',ten:'Chắc chắn, có thể hay không thể? Lấy bóng trong hộp',mota:'Chọn số bóng xanh và bóng đỏ trong hộp. Sự kiện “lấy được bóng xanh” là chắc chắn (hộp toàn bóng xanh), có thể (có cả hai màu) hay không thể (không có bóng xanh). Bấm “Lấy 1 quả” nhiều lần để kiểm chứng.',kt:[620,330],
 gv:gv('Làm quen với khả năng xảy ra: chắc chắn, có thể, không thể.',['Trong hộp có những bóng màu gì?','Nhắm mắt lấy 1 quả, có thể lấy được bóng xanh không?','Khi nào chắc chắn lấy được bóng xanh?','Khi nào không thể lấy được bóng xanh?'],['Bước 1: Đặt 3 xanh, 0 đỏ – HS nói “chắc chắn”.','Bước 2: Đặt 2 xanh, 2 đỏ – lấy thử nhiều lần, HS nói “có thể”.','Bước 3: Đặt 0 xanh – HS nói “không thể”.','Bước 4: Liên hệ gieo xúc xắc: số chấm nhỏ hơn 7 là chắc chắn.'],['Hộp có 4 bóng đỏ, lấy được bóng xanh là …? (không thể)','Hộp có 1 xanh 1 đỏ, lấy được bóng đỏ là …? (có thể)']),
 tham:{x:{min:0,max:6,buoc:1,mac:2,ten:'Bóng xanh'},d:{min:0,max:6,buoc:1,mac:2,ten:'Bóng đỏ'}},trangthai:()=>({ls:[]}),khiDoi:(v,st)=>{if(v.x+v.d===0)v.x=1;st.ls=[]},
 nut:[{ten:'Lấy 1 quả',lam:(v,st)=>{const n=v.x+v.d;if(!n)return;st.ls.push(Math.random()*n<v.x?1:0);if(st.ls.length>20)st.ls.shift()}},{ten:'Lấy 10 lần',lam:(v,st)=>{const n=v.x+v.d;if(!n)return;for(let i=0;i<10;i++)st.ls.push(Math.random()*n<v.x?1:0);while(st.ls.length>20)st.ls.shift()}}],
 ve:(v,st)=>{const x=v.x,d=v.d,n=x+d;let s=RC(30,40,230,180,'#d7ccc8','#5d4037',8,2.5)+RC(30,40,230,22,'#a1887f','#5d4037',4,2);
  for(let i=0;i<n;i++)s+=V.cham(62+(i%5)*42,96+Math.floor(i/5)*50,16,i<x?'#1e88e5':'#e53935');
  const kn=n===0?'—':x===n?'CHẮC CHẮN':x===0?'KHÔNG THỂ':'CÓ THỂ',mm=x===n?'#2e7d32':x===0?'#c62828':'#ef6c00';
  s+=RC(290,40,320,110,'#fff','#cfd8dc',10,1.2)+TX(450,72,'Lấy 1 quả bóng, sự kiện',{c:14})+TX(450,96,'“lấy được bóng xanh” là:',{c:14})+TX(450,134,kn,{c:26,d:1,m:mm});
  s+=TX(30,250,'Các lần lấy (xanh / đỏ):',{c:14,a:'start',m:'#37474f'});st.ls.forEach((q,i)=>s+=V.cham(40+i*28,280,10,q?'#1e88e5':'#e53935'));
  const nx=st.ls.filter(q=>q).length;if(st.ls.length)s+=TX(30,318,'Đã lấy '+st.ls.length+' lần: '+nx+' lần bóng xanh, '+(st.ls.length-nx)+' lần bóng đỏ',{c:13,a:'start',m:'#546e7a'});
  s+=TX(450,190,x===n?'Hộp chỉ có bóng xanh':x===0?'Hộp không có bóng xanh':'Hộp có cả bóng xanh và bóng đỏ',{c:13,m:'#546e7a'});return s},
 so:v=>[['Khả năng lấy được bóng xanh',v.x===v.x+v.d?'chắc chắn':v.x===0?'không thể':'có thể'],['Khả năng lấy được bóng đỏ',v.d===v.x+v.d?'chắc chắn':v.d===0?'không thể':'có thể']]});

/* ======================================================================
   TOÁN 3
   ====================================================================== */
[[4,'Bài 6',2],[6,'Bài 9',3],[7,'Bài 10',4],[8,'Bài 11',5],[9,'Bài 12',7]].forEach(([n,bai,m])=>bangNhan({id:'m2toan_3_bang'+n,lop:3,bai,n,mac:4,mau:m,
 ten:'Bảng nhân '+n+', bảng chia '+n+': tấm bìa '+n+' chấm tròn',mota:'Kéo thanh trượt (hoặc bấm Thêm/Bớt 1 tấm) để lấy các tấm bìa, mỗi tấm '+n+' chấm. Bấm Chạy để đếm thêm '+n+'. Từ phép nhân '+n+' × k suy ra hai phép chia; bảng nhân và bảng chia '+n+' hiện bên phải.',
 gv:gv('Lập, ghi nhớ bảng nhân '+n+', bảng chia '+n+'; vận dụng tính nhẩm và giải toán.',['Mỗi tấm bìa có mấy chấm? '+n+' được lấy mấy lần?','Thêm 1 tấm bìa thì tích tăng thêm bao nhiêu?','Từ '+n+' × 4 = '+n*4+' viết được hai phép chia nào?','Em có mẹo gì để nhớ bảng nhân '+n+'?'],['Bước 1: Lấy lần lượt 1, 2, 3 tấm bìa, HS lập phép nhân.','Bước 2: Bấm ▶ Chạy, cả lớp đếm thêm '+n+'.','Bước 3: Từ mỗi phép nhân, HS nêu hai phép chia tương ứng.','Bước 4: Che dần bảng bên phải để luyện thuộc.'],[n+' × 7 = ? ('+n*7+')',n*6+' : '+n+' = ? (6)','Có '+n*5+' quả chia đều vào '+n+' đĩa, mỗi đĩa mấy quả? (5 quả)'])}));

/* Bài 13 – Tìm thành phần trong phép nhân, phép chia */
T({id:'m2toan_3_tpnhan',lop:[3],bai:'Bài 13',ten:'Tìm thừa số, số bị chia, số chia chưa biết',mota:'Chọn dạng (1: tìm thừa số, 2: tìm số bị chia, 3: tìm số chia) và số liệu. Các chấm xếp thành hàng giúp thấy quy tắc: thừa số = tích : thừa số kia; số bị chia = thương × số chia; số chia = số bị chia : thương.',kt:[620,330],
 gv:gv('Tìm được thành phần chưa biết trong phép nhân, phép chia.',['Trong ? × 4 = 24, ? là thành phần nào?','Muốn tìm thừa số chưa biết ta làm thế nào?','Muốn tìm số bị chia ta làm thế nào?','Muốn tìm số chia ta làm thế nào?'],['Bước 1: Chọn dạng 1, HS đọc phép tính có ô trống.','Bước 2: Quan sát các hàng chấm, nêu cách tìm.','Bước 3: Chuyển dạng 2, 3; HS phát biểu quy tắc.','Bước 4: Thử lại bằng phép tính ngược.'],['? × 6 = 42 (7)','? : 5 = 8 (40)','36 : ? = 4 (9)']),
 tham:{d:{min:1,max:3,buoc:1,mac:1,ten:'Dạng (1–3)'},a:{min:2,max:9,buoc:1,mac:4,ten:'Số chấm mỗi hàng'},b:{min:2,max:9,buoc:1,mac:6,ten:'Số hàng'}},
 ve:v=>{const a=v.a,b=v.b,p=a*b,cs=24;let s='';for(let i=0;i<b;i++)for(let j=0;j<a;j++)s+=V.cham(30+j*cs,30+i*cs,8,v.d===1?MAU[1]:MAU[i%10]);
  s+=TX(20,46+b*cs,(v.d===1?'? hàng':b+' hàng')+', mỗi hàng '+(v.d===3?'? chấm':a+' chấm')+', tất cả '+(v.d===2?'? chấm':p+' chấm'),{c:13,a:'start',m:'#546e7a'});
  const L=[['? × '+a+' = '+p,'Thừa số = Tích : Thừa số kia',p+' : '+a+' = '+b,b+' × '+a+' = '+p],['? : '+a+' = '+b,'Số bị chia = Thương × Số chia',b+' × '+a+' = '+p,p+' : '+a+' = '+b],['? ','','','']][v.d-1];
  if(v.d===3){L[0]=p+' : ? = '+b;L[1]='Số chia = Số bị chia : Thương';L[2]=p+' : '+b+' = '+a;L[3]=p+' : '+a+' = '+b}
  s+=RC(300,20,310,290,'#f3e5f5','#ce93d8',12,1.2)+TX(455,70,L[0],{c:30,d:1,m:'#4a148c'})+TX(455,118,L[1],{c:15,d:1,m:'#c62828'})+TX(455,170,'Tính: '+L[2],{c:22,d:1,m:'#1b5e20'})+TX(455,214,'Thử lại: '+L[3],{c:15,m:'#37474f'});
  s+=TX(455,262,v.d===1?'(số hàng chưa biết)':v.d===2?'(tổng số chấm chưa biết)':'(số chấm mỗi hàng chưa biết)',{c:13,m:'#757575'});return s},
 so:v=>{const p=v.a*v.b;return [['Số cần tìm',String(v.d===1?v.b:v.d===2?p:v.a)]]}});

/* Bài 19 – Hình tam giác, hình tứ giác, hình chữ nhật, hình vuông */
T({id:'m2toan_3_tugiac',lop:[3],bai:'Bài 19',ten:'Kéo đỉnh tứ giác: khi nào là hình chữ nhật, hình vuông?',mota:'Kéo bốn đỉnh A, B, C, D trên lưới ô vuông (đỉnh tự bắt vào giao điểm). Mô phỏng đo độ dài các cạnh (theo số ô) và kiểm tra góc vuông ở mỗi đỉnh: 4 góc vuông là hình chữ nhật; 4 góc vuông và 4 cạnh bằng nhau là hình vuông.',kt:[620,360],
 gv:gv('Nhận biết đỉnh, cạnh, góc của tứ giác; đặc điểm hình chữ nhật (4 góc vuông, hai cạnh dài bằng nhau, hai cạnh ngắn bằng nhau), hình vuông (4 góc vuông, 4 cạnh bằng nhau).',['Tứ giác ABCD có mấy đỉnh, mấy cạnh, mấy góc?','Góc nào là góc vuông? Kiểm tra bằng gì?','Hình chữ nhật có đặc điểm gì về góc và cạnh?','Hình vuông khác hình chữ nhật ở điểm nào?'],['Bước 1: Đếm đỉnh, cạnh của tứ giác ban đầu.','Bước 2: HS kéo đỉnh để có 4 góc vuông → hình chữ nhật.','Bước 3: Kéo tiếp để 4 cạnh bằng nhau → hình vuông.','Bước 4: Nêu đặc điểm, so sánh với ê ke trong thực tế.'],['Hình chữ nhật có mấy góc vuông? (4)','Hình vuông cạnh 3 ô có chu vi mấy ô? (12)']),
 trangthai:()=>({P:[[3,2],[9,2],[10,7],[2,6]]}),
 diem:['A','B','C','D'].map((n,i)=>({id:n,vitri:(v,st)=>[40+st.P[i][0]*30,30+st.P[i][1]*30],keo:(v,st,x,y)=>{st.P[i]=[Math.max(0,Math.min(11,Math.round((x-40)/30))),Math.max(0,Math.min(9,Math.round((y-30)/30)))]}})),
 nut:[{ten:'Hình chữ nhật mẫu',lam:(v,st)=>{st.P=[[2,2],[10,2],[10,7],[2,7]]}},{ten:'Hình vuông mẫu',lam:(v,st)=>{st.P=[[3,1],[8,1],[8,6],[3,6]]}},{ten:'Tứ giác bất kì',lam:(v,st)=>{st.P=[[R(0,4),R(0,3)],[R(7,11),R(0,3)],[R(7,11),R(6,9)],[R(0,4),R(6,9)]]}}],
 ve:(v,st)=>{const P=st.P,X=p=>40+p[0]*30,Y=p=>30+p[1]*30;let s='';for(let i=0;i<=12;i++)s+=LN(40+i*30,30,40+i*30,300,'#eceff1',1);for(let j=0;j<=9;j++)s+=LN(40,30+j*30,400,30+j*30,'#eceff1',1);
  const vu=[],ds=[];for(let i=0;i<4;i++){const p=P[i],q=P[(i+1)%4],r=P[(i+3)%4];const u=[q[0]-p[0],q[1]-p[1]],w=[r[0]-p[0],r[1]-p[1]];vu.push(u[0]*w[0]+u[1]*w[1]===0&&(u[0]||u[1])&&(w[0]||w[1]));ds.push(Math.hypot(u[0],u[1]))}
  s+=PG(P.map(p=>[X(p),Y(p)]),'rgba(66,165,245,.18)','#1565c0',2.5);
  P.forEach((p,i)=>{if(vu[i]){const q=P[(i+1)%4],r=P[(i+3)%4],L1=Math.hypot(q[0]-p[0],q[1]-p[1]),L2=Math.hypot(r[0]-p[0],r[1]-p[1]),e=12;const a=[(q[0]-p[0])/L1*e,(q[1]-p[1])/L1*e],b=[(r[0]-p[0])/L2*e,(r[1]-p[1])/L2*e];s+=`<path d="M${N(X(p)+a[0])} ${N(Y(p)+a[1])} L${N(X(p)+a[0]+b[0])} ${N(Y(p)+a[1]+b[1])} L${N(X(p)+b[0])} ${N(Y(p)+b[1])}" fill="none" stroke="#c62828" stroke-width="2"/>`}});
  ['A','B','C','D'].forEach((n,i)=>{const p=P[i],c=[P.reduce((t,q)=>t+q[0],0)/4,P.reduce((t,q)=>t+q[1],0)/4];const dx=p[0]-c[0],dy=p[1]-c[1],L=Math.hypot(dx,dy)||1;s+=TX(X(p)+dx/L*20,Y(p)+dy/L*20+5,n,{c:16,d:1})});
  const nv=vu.filter(x=>x).length,deu=ds.every(d=>Math.abs(d-ds[0])<1e-9),loai=nv===4?(deu?'HÌNH VUÔNG':'HÌNH CHỮ NHẬT'):'TỨ GIÁC';
  const cd=d=>Number.isInteger(+d.toFixed(6))?' = '+Math.round(d)+' ô':': cạnh xiên';
  s+=RC(420,30,190,300,'#fff','#cfd8dc',10,1.2)+TX(515,60,loai,{c:17,d:1,m:nv===4?'#c62828':'#1565c0'});['AB','BC','CD','DA'].forEach((n,i)=>s+=TX(436,96+i*24,n+cd(ds[i]),{c:14,a:'start'}));
  s+=TX(436,200,'Góc vuông: '+nv+'/4',{c:14,a:'start',d:1,m:'#c62828'})+TX(436,224,'Ở đỉnh: '+(nv?['A','B','C','D'].filter((n,i)=>vu[i]).join(', '):'(chưa có)'),{c:12,a:'start',m:'#546e7a'});
  s+=TX(436,262,'4 đỉnh, 4 cạnh, 4 góc',{c:12,a:'start',m:'#546e7a'})+TX(436,290,nv===4?(deu?'4 góc vuông, 4 cạnh bằng nhau':'4 góc vuông, cạnh đối bằng nhau'):'Chưa đủ 4 góc vuông',{c:11.5,a:'start',m:'#2e7d32'});return s},
 so:(v,st)=>{const P=st.P;let nv=0;for(let i=0;i<4;i++){const p=P[i],q=P[(i+1)%4],r=P[(i+3)%4];if((q[0]-p[0])*(r[0]-p[0])+(q[1]-p[1])*(r[1]-p[1])===0)nv++}return [['Số góc vuông',String(nv)]]}});

/* Bài 20 – Vẽ đường tròn bằng com-pa */
T({id:'m2toan_3_compa',lop:[3],bai:'Bài 20',ten:'Vẽ đường tròn bằng com-pa',mota:'Chọn bán kính (cm). Bấm Chạy: mở com-pa đúng bán kính trên thước, đặt đầu nhọn ở tâm O rồi quay đầu bút chì một vòng. Mọi điểm trên đường tròn cách tâm O bằng bán kính; đường kính gấp 2 lần bán kính.',kt:[620,360],hoatHinh:true,
 gv:gv('Biết dùng com-pa vẽ đường tròn có tâm và bán kính cho trước; nhận biết tâm, bán kính, đường kính.',['Muốn vẽ đường tròn bán kính 3 cm, ta mở com-pa thế nào?','Đầu nhọn com-pa đặt ở đâu?','Khi quay, đầu bút chì vẽ ra hình gì?','Đường kính dài bao nhiêu xăng-ti-mét?'],['Bước 1: Chọn bán kính, quan sát com-pa mở trên thước.','Bước 2: Bấm ▶ Chạy để xem quay com-pa một vòng.','Bước 3: HS thực hành vẽ vào vở theo các bước.','Bước 4: Đo kiểm tra bán kính, đường kính.'],['Bán kính 4 cm thì đường kính? (8 cm)','Tâm đường tròn nằm ở đâu so với đường kính? (trung điểm)']),
 tham:{r:{min:1,max:5,buoc:0.5,mac:3,ten:'Bán kính',dv:'cm'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const k=26,O=[200,190],R_=v.r*k,ph=Math.min(1,st.tg/1.2),a=-Math.PI/2+ph*2*Math.PI;let s='';
  s+=RC(390,300,6*k+24,26,'#fff8e1','#ffb300',3,1.2);for(let i=0;i<=60;i++){const x=402+i*k/10;s+=LN(x,300,x,300+(i%10?6:i%5?9:12),'#6d4c41',i%10?0.6:1.2);if(i%10===0)s+=TX(x,334,String(i/10),{c:11})}
  s+=TX(402+3*k,352,'Mở com-pa '+TP(v.r,1)+' cm trên thước',{c:12,m:'#6d4c41'})+LN(402,296,402+R_,296,'#c62828',3);
  if(ph>0){if(ph>=1)s+=CI(O[0],O[1],R_,'none','#1565c0',2.5);else{const x1=O[0],y1=O[1]-R_,x2=O[0]+R_*Math.cos(a),y2=O[1]+R_*Math.sin(a);s+=`<path d="M${N(x1)} ${N(y1)} A${N(R_)} ${N(R_)} 0 ${ph>0.5?1:0} 1 ${N(x2)} ${N(y2)}" fill="none" stroke="#1565c0" stroke-width="2.5"/>`}}
  const P=[O[0]+R_*Math.cos(a),O[1]+R_*Math.sin(a)],Lg=110,hh=Math.sqrt(Lg*Lg-R_*R_/4);let nx=-(P[1]-O[1])/R_,ny=(P[0]-O[0])/R_;if(ny>0||(Math.abs(ny)<1e-6&&nx>0)){nx=-nx;ny=-ny}const H=[(O[0]+P[0])/2+nx*hh,(O[1]+P[1])/2+ny*hh];s+=LN(O[0],O[1],H[0],H[1],'#607d8b',4)+LN(H[0],H[1],P[0],P[1],'#607d8b',4)+CI(H[0],H[1],6,'#455a64','#263238')+RC(H[0]-3,H[1]-30,6,24,'#455a64','none',2)+CI(P[0],P[1],4,'#fdd835','#f57f17',1.5);
  s+=CI(O[0],O[1],3.5,'#263238','#263238')+TX(O[0]-12,O[1]+18,'O',{c:16,d:1});
  if(ph>=1){s+=LN(O[0]-R_,O[1],O[0]+R_,O[1],'#2e7d32',2)+TX(O[0]+R_/2,O[1]-8,'r = '+TP(v.r,1)+' cm',{c:13,d:1,m:'#c62828'})+TX(O[0],O[1]+R_+22,'đường kính = '+TP(2*v.r,1)+' cm',{c:13,d:1,m:'#2e7d32'})}
  s+=RC(390,30,220,150,'#e8f5e9','#a5d6a7',10,1.2)+TX(500,56,'Các bước vẽ',{c:14,d:1,m:'#2e7d32'});['1. Mở com-pa bằng bán kính.','2. Đặt đầu nhọn vào tâm O.','3. Quay đầu bút chì một vòng.','4. Được đường tròn tâm O.'].forEach((z,i)=>s+=TX(400,84+i*24,z,{c:13,a:'start',d:i===Math.min(3,Math.floor(ph*3+(ph>0?1:0)))}));return s},
 so:v=>[['Bán kính',TP(v.r,1)+' cm'],['Đường kính',TP(2*v.r,1)+' cm']]});

/* Bài 21 – Khối lập phương, khối hộp chữ nhật: đỉnh, cạnh, mặt */
function hop3d(w,h,d,th,ph){const P=[];for(const z of [0,d])for(const y of [0,h])for(const x of [0,w])P.push([x-w/2,y-h/2,z-d/2]);const c=Math.cos(th),s_=Math.sin(th),cp=Math.cos(ph),sp=Math.sin(ph);
 return P.map(([x,y,z])=>{const x1=x*c+z*s_,z1=-x*s_+z*c;const y1=y*cp-z1*sp,z2=y*sp+z1*cp;return [x1,-y1,z2]})}
const HF=[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]],HE=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
T({id:'m2toan_3_khoi',lop:[3],bai:'Bài 21',ten:'Khối lập phương, khối hộp chữ nhật: đếm đỉnh, cạnh, mặt',mota:'Chọn khối (1: lập phương, 2: hộp chữ nhật) và xoay khối bằng thanh trượt. Chọn đếm (1: đỉnh, 2: cạnh, 3: mặt) rồi bấm Chạy để đánh dấu lần lượt. Cả hai khối đều có 8 đỉnh, 12 cạnh, 6 mặt; nét đứt là cạnh khuất.',kt:[620,360],hoatHinh:true,
 gv:gv('Nhận biết khối lập phương, khối hộp chữ nhật qua đỉnh, cạnh, mặt.',['Khối lập phương có mấy đỉnh? Mấy cạnh? Mấy mặt?','Các mặt của khối lập phương là hình gì?','Các mặt của khối hộp chữ nhật là hình gì?','Vì sao có cạnh vẽ nét đứt?'],['Bước 1: Xoay khối để HS quan sát mọi phía.','Bước 2: Chọn “đỉnh”, bấm ▶ Chạy, đếm đến 8.','Bước 3: Lần lượt đếm cạnh (12), mặt (6).','Bước 4: So sánh hai khối; kể đồ vật có dạng khối.'],['Hộp phấn có dạng khối gì? (hộp chữ nhật)','Khối lập phương có mấy mặt? (6 mặt)']),
 tham:{k:{min:1,max:2,buoc:1,mac:1,ten:'Khối (1–2)'},g:{min:-45,max:45,buoc:5,mac:30,ten:'Xoay',dv:'°'},m:{min:1,max:3,buoc:1,mac:1,ten:'Đếm (1 đỉnh, 2 cạnh, 3 mặt)'}},trangthai:()=>({tg:9}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const lp=v.k===1,[w,h,d]=lp?[150,150,150]:[220,120,130],Q=hop3d(w,h,d,v.g*Math.PI/180,0.42),cx=210,cy=190,S=p=>[cx+p[0],cy+p[1]];let s='';
  const vis=HF.map(f=>{const a=Q[f[0]],b=Q[f[1]],c=Q[f[2]];const n=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);const zc=f.reduce((t,i)=>t+Q[i][2],0)/4;return zc<0});
  const nMax=[8,12,6][v.m-1],h_=Math.min(nMax,Math.floor(st.tg/0.12));
  if(v.m===3)HF.forEach((f,i)=>{if(!vis[i]&&i<h_)s+=`<polygon points="${f.map(j=>S(Q[j]).map(N).join(',')).join(' ')}" fill="${['#ef9a9a','#90caf9','#a5d6a7','#ffe082','#ce93d8','#80cbc4'][i]}" fill-opacity=".5" stroke="none"/>`});
  HF.forEach((f,i)=>{if(vis[i])s+=`<polygon points="${f.map(j=>S(Q[j]).map(N).join(',')).join(' ')}" fill="${v.m===3&&i<h_?['#ef9a9a','#90caf9','#a5d6a7','#ffe082','#ce93d8','#80cbc4'][i]:(lp?'#fff3e0':'#e3f2fd')}" fill-opacity=".8" stroke="none"/>`});
  HE.forEach((e,i)=>{const vi=HF.some((f,j)=>vis[j]&&f.includes(e[0])&&f.includes(e[1]));const a=S(Q[e[0]]),b=S(Q[e[1]]);const hl=v.m===2&&i<h_;s+=LN(a[0],a[1],b[0],b[1],hl?'#c62828':'#37474f',hl?3.4:2,vi?0:'6 4')});
  if(v.m===1)for(let i=0;i<h_;i++){const p=S(Q[i]);s+=CI(p[0],p[1],10,'#c62828','#fff',1.5)+TX(p[0],p[1]+4.5,String(i+1),{c:12,d:1,m:'#fff'})}
  if(v.m===3)HF.forEach((f,i)=>{if(i<h_&&vis[i]){const c=f.reduce((t,j)=>[t[0]+S(Q[j])[0]/4,t[1]+S(Q[j])[1]/4],[0,0]);s+=TX(c[0],c[1]+5,'Mặt '+(i+1),{c:12,d:1,m:'#263238'})}});
  s+=RC(410,30,200,290,'#fff','#cfd8dc',10,1.2)+TX(510,60,lp?'Khối lập phương':'Khối hộp chữ nhật',{c:16,d:1,m:'#c62828'});
  s+=TX(424,104,'Đỉnh: '+(v.m===1?Math.min(h_,8):8),{c:16,a:'start',d:v.m===1})+TX(424,138,'Cạnh: '+(v.m===2?Math.min(h_,12):12),{c:16,a:'start',d:v.m===2})+TX(424,172,'Mặt: '+(v.m===3?Math.min(h_,6):6),{c:16,a:'start',d:v.m===3});
  s+=TX(424,214,lp?'6 mặt là hình vuông':'6 mặt là hình chữ nhật',{c:13,a:'start',m:'#2e7d32'})+TX(424,236,lp?'bằng nhau.':'(có thể có 2 mặt vuông).',{c:13,a:'start',m:'#2e7d32'})+TX(424,276,'Nét đứt: cạnh bị che khuất',{c:12,a:'start',m:'#757575'});return s},
 so:v=>[['Đỉnh','8'],['Cạnh','12'],['Mặt','6']]});

/* Bài 23, 26, 36, 37, 56, 57, 70, 71 – đặt tính nhân, chia */
cotNhan({id:'m2toan_3_nhan2cs',lop:3,bai:'Bài 23',nho:{max:1},a:[10,99,28],b:3,ten:'Nhân số có hai chữ số với số có một chữ số – đặt tính',mota:'Chọn hai thừa số. Bấm Bước tiếp hoặc Chạy: nhân lần lượt từ hàng đơn vị; tích nào từ 10 trở lên thì viết chữ số hàng đơn vị, nhớ số chục sang hàng liền trước.',
 gv:gv('Đặt tính và thực hiện phép nhân số có hai chữ số với số có một chữ số (có nhớ không quá một lượt).',['Đặt tính phép nhân thế nào?','Nhân từ hàng nào trước?','3 nhân 8 bằng 24, viết gì, nhớ gì?','Số nhớ được cộng vào lúc nào?'],['Bước 1: HS đặt tính 28 × 3 vào bảng con.','Bước 2: Bấm “Bước tiếp”, HS nói từng bước.','Bước 3: Đối chiếu, sửa lỗi quên cộng số nhớ.','Bước 4: “Số khác” để luyện.'],['28 × 3 = ? (84)','47 × 2 = ? (94)'])});
cotChia({id:'m2toan_3_chia2cs',lop:3,bai:'Bài 26',a:[10,99,84],b:[2,9,4],ten:'Chia số có hai chữ số cho số có một chữ số – đặt tính',mota:'Chọn số bị chia và số chia. Bấm Bước tiếp hoặc Chạy: chia lần lượt từ trái sang phải, mỗi lượt chia – nhân – trừ rồi hạ chữ số tiếp theo. Số dư luôn bé hơn số chia.',
 gv:gv('Đặt tính và thực hiện phép chia số có hai chữ số cho số có một chữ số (chia hết và có dư).',['Lượt chia đầu tiên lấy mấy chữ số?','8 chia 4 được mấy? Viết thương ở đâu?','Sau khi trừ, ta hạ chữ số nào?','Số dư phải thế nào so với số chia?'],['Bước 1: HS đặt tính 84 : 4.','Bước 2: Bấm “Bước tiếp”, HS nói theo “chia – nhân – trừ – hạ”.','Bước 3: Thử lại: thương × số chia + số dư.','Bước 4: Luyện phép chia có dư với “Số khác”.'],['84 : 4 = ? (21)','57 : 5 = ? (11 dư 2)'])});
T({id:'m2toan_3_haibuoc',lop:[3],bai:'Bài 28',ten:'Bài toán giải bằng hai bước tính – sơ đồ đoạn thẳng',mota:'Chọn dạng (1: nhiều hơn rồi tìm tổng; 2: gấp lên rồi tìm tổng; 3: bớt đi hai lần) và số liệu. Sơ đồ cho thấy phải tìm số trung gian ở bước 1, rồi mới trả lời câu hỏi ở bước 2.',kt:[620,340],
 gv:gv('Giải bài toán có hai bước tính; biết tóm tắt bằng sơ đồ đoạn thẳng.',['Bài toán cho biết gì? Hỏi gì?','Muốn tìm cả hai ngăn, cần biết thêm điều gì?','Bước 1 tính gì? Bước 2 tính gì?','Có thể viết gộp thành một biểu thức không?'],['Bước 1: Đọc đề, HS tóm tắt bằng sơ đồ.','Bước 2: Xác định số chưa biết cần tìm trước (đoạn dấu ?).','Bước 3: HS trình bày bài giải hai phép tính.','Bước 4: Đổi dạng, so sánh cách giải.'],['Ngăn trên 12 quyển, ngăn dưới nhiều hơn 5 quyển. Cả hai ngăn? (29 quyển)','Thùng có 40 l, lấy ra 2 lần, mỗi lần 8 l. Còn lại? (24 l)']),
 tham:{d:{min:1,max:3,buoc:1,mac:1,ten:'Dạng (1–3)'},a:{min:5,max:30,buoc:1,mac:12,ten:'Số thứ nhất'},b:{min:2,max:9,buoc:1,mac:5,ten:'Số thứ hai'}},
 khiDoi:v=>{if(v.d===3&&2*v.b>v.a)v.b=Math.floor(v.a/2)},
 ve:v=>{const a=v.a,b=v.d===3?Math.min(v.b,Math.floor(a/2)):v.b,k=v.d===2?Math.min(8,320/(a*b)):8;let s='',de,b1,b2,kq,x0=50;
  if(v.d===1){de='Ngăn trên có '+a+' quyển sách, ngăn dưới nhiều hơn ngăn trên '+b+' quyển. Hỏi cả hai ngăn có bao nhiêu quyển?';const xa=x0+a*k;s+=TX(40,116,'Ngăn trên:',{c:13,a:'start'})+DOAN(120,120+a*k,112,'#e53935')+NGOAC(120,120+a*k,104,20,a+' quyển',{c:12})+TX(40,176,'Ngăn dưới:',{c:13,a:'start'})+DOAN(120,120+(a+b)*k,172,'#1e88e5')+NGOAC(120+a*k,120+(a+b)*k,164,20,b,{c:12})+NGOAC(120,120+(a+b)*k,184,22,'? quyển',{duoi:1,c:12,m:'#c62828'});b1=a+' + '+b+' = '+(a+b)+' (quyển)';b2=a+' + '+(a+b)+' = '+(2*a+b)+' (quyển)';kq=2*a+b}
  else if(v.d===2){de='Bao gạo nhỏ cân nặng '+a+' kg, bao gạo to gấp '+b+' lần bao nhỏ. Hỏi cả hai bao nặng bao nhiêu ki-lô-gam?';s+=TX(40,116,'Bao nhỏ:',{c:13,a:'start'})+DOAN(120,120+a*k,112,'#e53935')+NGOAC(120,120+a*k,104,20,a+' kg',{c:12})+TX(40,176,'Bao to:',{c:13,a:'start'});for(let i=0;i<b;i++)s+=DOAN(120+i*a*k,120+(i+1)*a*k,172,'#1e88e5');s+=NGOAC(120,120+a*b*k,184,22,'? kg',{duoi:1,c:12,m:'#c62828'});b1=a+' × '+b+' = '+a*b+' (kg)';b2=a+' + '+a*b+' = '+(a+a*b)+' (kg)';kq=a+a*b}
  else{de='Thùng có '+a+' l nước. Lần thứ nhất lấy ra '+b+' l, lần thứ hai lấy ra '+b+' l. Hỏi thùng còn lại bao nhiêu lít nước?';const kk=10;s+=DOAN(120,120+a*kk,140,'#e53935')+NGOAC(120,120+a*kk,132,20,a+' l',{c:12})+NGOAC(120+(a-2*b)*kk,120+(a-b)*kk,152,22,b+' l',{duoi:1,c:12,m:'#1565c0'})+NGOAC(120+(a-b)*kk,120+a*kk,152,22,b+' l',{duoi:1,c:12,m:'#1565c0'})+NGOAC(120,120+(a-2*b)*kk,152,22,'? l',{duoi:1,c:12,m:'#c62828'});b1=a+' − '+b+' = '+(a-b)+' (l)';b2=(a-b)+' − '+b+' = '+(a-2*b)+' (l)';kq=a-2*b}
  const w=de.split(' ');let cur='',y=30;w.forEach(x=>{if((cur+' '+x).length>82){s+=TX(20,y,cur.trim(),{c:14,a:'start',m:'#263238'});y+=20;cur=x}else cur+=' '+x});s+=TX(20,y,cur.trim(),{c:14,a:'start',m:'#263238'});
  s+=RC(20,226,580,104,'#e8f5e9','#a5d6a7',10,1.2)+TX(36,252,'Bước 1: '+(v.d===1?'Số quyển sách ngăn dưới: ':v.d===2?'Bao to cân nặng: ':'Sau lần thứ nhất còn: ')+b1,{c:15,a:'start'})+TX(36,282,'Bước 2: '+(v.d===1?'Cả hai ngăn: ':v.d===2?'Cả hai bao: ':'Sau lần thứ hai còn: ')+b2,{c:15,a:'start',d:1,m:'#c62828'})+TX(36,312,'Đáp số: '+kq+(v.d===1?' quyển sách':v.d===2?' kg':' l nước'),{c:15,a:'start',m:'#1b5e20'});return s},
 so:v=>{const b=v.d===3?Math.min(v.b,Math.floor(v.a/2)):v.b;return [['Đáp số',String(v.d===1?2*v.a+b:v.d===2?v.a+v.a*b:v.a-2*b)]]}});
cotNhan({id:'m2toan_3_nhan3cs',lop:3,bai:'Bài 36',nho:{max:2,lt:0},a:[100,999,214],b:4,maxTich:1000,ten:'Nhân số có ba chữ số với số có một chữ số – đặt tính',mota:'Tích không vượt quá 1000 (phạm vi 1000). Bấm Bước tiếp hoặc Chạy để nhân lần lượt từ hàng đơn vị đến hàng trăm; nhớ đúng số chục sang hàng liền trước.',
 gv:gv('Đặt tính và thực hiện phép nhân số có ba chữ số với số có một chữ số.',['Nhân lần lượt theo thứ tự nào?','Ở hàng chục, có cần cộng thêm số nhớ không?','Tích có mấy chữ số?','Ước lượng tích khoảng bao nhiêu trước khi tính?'],['Bước 1: HS ước lượng (làm tròn thừa số có ba chữ số).','Bước 2: Đặt tính, bấm “Bước tiếp” để đối chiếu.','Bước 3: So sánh kết quả với ước lượng.','Bước 4: Luyện với “Số khác”.'],['214 × 4 = ? (856)','125 × 3 = ? (375)'])});
cotChia({id:'m2toan_3_chia3cs',lop:3,bai:'Bài 37',a:[100,999,684],b:[2,9,3],ten:'Chia số có ba chữ số cho số có một chữ số – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: nếu chữ số hàng trăm bé hơn số chia thì lấy hai chữ số đầu để chia. Mỗi lượt: chia – nhân – trừ – hạ.',
 gv:gv('Đặt tính và thực hiện phép chia số có ba chữ số cho số có một chữ số.',['Lượt đầu lấy một hay hai chữ số? Vì sao?','Thương có mấy chữ số?','Khi hạ một chữ số mà vẫn bé hơn số chia thì viết gì ở thương?','Thử lại thế nào?'],['Bước 1: HS đặt tính 684 : 3.','Bước 2: Bấm “Bước tiếp” từng lượt.','Bước 3: Thử số bị chia có hàng trăm bé hơn số chia (ví dụ 245 : 5).','Bước 4: Thử lại bằng phép nhân.'],['684 : 3 = ? (228)','245 : 5 = ? (49)'])});

/* Bài 38 – Biểu thức số, thứ tự thực hiện phép tính */
const BTH=[v=>({e:[v.a,'+',v.b,'−',v.c],ten:'Chỉ có cộng, trừ: tính từ trái sang phải'}),v=>({e:[v.a,'×',v.b,'+',v.c],ten:'Có nhân và cộng: nhân trước, cộng sau'}),v=>({e:[v.c,'+',v.a,'×',v.b],ten:'Có cộng và nhân: nhân trước, cộng sau'}),v=>({e:['(',v.a,'+',v.c,')','×',v.b],ten:'Có dấu ngoặc: tính trong ngoặc trước'}),v=>({e:[v.a*v.b,':',v.b,'+',v.c],ten:'Có chia và cộng: chia trước, cộng sau'})];
function btBuoc(e){const st=[e.slice()];let cur=e.slice();const f=(x,o,y)=>o==='+'?x+y:o==='−'?x-y:o==='×'?x*y:x/y;
 for(let g=0;g<6;g++){let i=cur.indexOf('(');if(i>=0){const j=cur.indexOf(')');const r=f(cur[i+1],cur[i+2],cur[i+3]);cur=[...cur.slice(0,i),r,...cur.slice(j+1)];st.push(cur.slice());continue}
  i=cur.findIndex(t=>t==='×'||t===':');if(i<0)i=cur.findIndex(t=>t==='+'||t==='−');if(i<0)break;const r=f(cur[i-1],cur[i],cur[i+1]);cur=[...cur.slice(0,i-1),r,...cur.slice(i+2)];st.push(cur.slice())}return st}
T({id:'m2toan_3_bieuthuc',lop:[3],bai:'Bài 38',ten:'Tính giá trị biểu thức số – thứ tự thực hiện phép tính',mota:'Chọn kiểu biểu thức (1–5) và các số. Bấm Bước tiếp hoặc Chạy: mỗi bước tô sáng phép tính được làm trước theo quy tắc (trong ngoặc trước; nhân, chia trước; cộng, trừ sau; cùng loại thì từ trái sang phải).',kt:[620,330],hoatHinh:true,
 gv:gv('Tính giá trị biểu thức số theo đúng thứ tự thực hiện phép tính.',['Biểu thức có những phép tính nào?','Phép tính nào được làm trước? Vì sao?','Nếu có dấu ngoặc thì sao?','Giá trị của biểu thức là bao nhiêu?'],['Bước 1: Chọn kiểu 1, HS tự tính rồi bấm “Bước tiếp” đối chiếu.','Bước 2: Lần lượt kiểu 2–5, HS nêu quy tắc trước khi tính.','Bước 3: So sánh kiểu 2 và kiểu 4: cùng số nhưng khác kết quả.','Bước 4: HS tự đặt biểu thức, đố bạn.'],['15 + 5 × 3 = ? (30)','(15 + 5) × 3 = ? (60)']),
 tham:{k:{min:1,max:5,buoc:1,mac:2,ten:'Kiểu biểu thức'},a:{min:2,max:20,buoc:1,mac:12,ten:'a'},b:{min:2,max:9,buoc:1,mac:3,ten:'b'},c:{min:1,max:20,buoc:1,mac:5,ten:'c'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(v.k===1&&v.c>v.a+v.b)v.c=v.a+v.b;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 nut:[{ten:'Bước tiếp ▸',lam:(v,st)=>{st.tg=(Math.floor(st.tg/1.2)+1)*1.2}},{ten:'Làm lại',lam:(v,st)=>{st.tg=0}}],
 ve:(v,st)=>{const vv={a:v.a,b:v.b,c:v.k===1?Math.min(v.c,v.a+v.b):v.c};const B=BTH[v.k-1](vv),ss=btBuoc(B.e),k=Math.min(ss.length-1,Math.floor(st.tg/1.2));let s='';
  s+=TX(310,40,B.ten,{c:17,d:1,m:'#6a1b9a'});
  for(let i=0;i<=k;i++){const row=ss[i];let nxt=-1;if(i<ss.length-1){const c=row;let j=c.indexOf('(');if(j>=0)nxt=j+2;else{j=c.findIndex(t=>t==='×'||t===':');if(j<0)j=c.findIndex(t=>t==='+'||t==='−');nxt=j}}
   const str=row.map(String),wds=str.map(t=>t.length*14+12),tot=wds.reduce((a,b)=>a+b,0)+(i?40:0);let x=310-tot/2;const y=90+i*52;if(i){s+=TX(x+14,y+8,'=',{c:26,d:1,m:'#455a64'});x+=40}
   str.forEach((t,j)=>{const hl=i===k&&k<ss.length-1&&j>=nxt-1&&j<=nxt+1&&nxt>=0;if(hl)s+=RC(x-2,y-22,wds[j]+4,36,'#fff59d','none',4);s+=TX(x+wds[j]/2,y+8,t,{c:26,d:1,m:i===ss.length-1?'#c62828':'#263238'});x+=wds[j]});}
  if(k>=ss.length-1)s+=TX(310,316,'Giá trị của biểu thức là '+ss[ss.length-1][0]+'.',{c:17,d:1,m:'#1b5e20'});return s},
 so:v=>{const vv={a:v.a,b:v.b,c:v.k===1?Math.min(v.c,v.a+v.b):v.c};const ss=btBuoc(BTH[v.k-1](vv).e);return [['Biểu thức',BTH[v.k-1](vv).e.join(' ').replace('( ','(').replace(' )',')')],['Giá trị',String(ss[ss.length-1][0])]]}});

soSanh({id:'m2toan_3_sosanh10000',lop:3,bai:'Bài 46',min:100,max:10000,mac:[4725,4752],ten:'So sánh các số trong phạm vi 10 000',mota:'Chọn hai số a, b. Nếu hai số có số chữ số khác nhau, số nào nhiều chữ số hơn thì lớn hơn. Nếu cùng số chữ số, so sánh từng cặp chữ số cùng hàng từ trái sang phải; cặp khác nhau đầu tiên quyết định.',
 gv:gv('So sánh các số trong phạm vi 10 000; sắp xếp các số theo thứ tự.',['Hai số có cùng số chữ số không?','So sánh từ hàng nào trước?','Cặp chữ số nào khác nhau đầu tiên?','Viết dấu >, < hay =?'],['Bước 1: Đặt 4725 và 4752, HS dự đoán.','Bước 2: Quan sát bảng hàng, ô cam là cặp chữ số quyết định.','Bước 3: Bấm “Hai số gần nhau” nhiều lần, HS thi trả lời nhanh.','Bước 4: Xếp 3–4 số theo thứ tự từ bé đến lớn.'],['6589 … 6598 (<)','9999 … 10 000 (<)'])});

/* Bài 47 – Chữ số La Mã */
const LAMA=n=>{const T_=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';for(const [v,c] of T_)while(n>=v){s+=c;n-=v}return s};
T({id:'m2toan_3_lama',lop:[3],bai:'Bài 47',ten:'Làm quen với chữ số La Mã (1 đến 20) bằng que tính',mota:'Kéo thanh trượt để chọn số từ 1 đến 20. Số La Mã được xếp bằng que tính từ ba chữ số I (1), V (5), X (10). Chữ số I đứng bên trái V hoặc X thì bớt đi 1; đứng bên phải thì thêm 1.',kt:[620,330],
 gv:gv('Đọc, viết các số La Mã từ 1 đến 20 với các chữ số I, V, X.',['Chữ số I, V, X có giá trị bao nhiêu?','IV và VI khác nhau thế nào?','Số 14 viết bằng chữ số La Mã thế nào?','Viết số 9 cần mấy que tính?'],['Bước 1: Giới thiệu I, V, X (que tính và giá trị).','Bước 2: Kéo từ 1 đến 20, HS đọc theo.','Bước 3: So sánh IV – VI, IX – XI.','Bước 4: Thi xếp que tính tạo số La Mã; xem đồng hồ số La Mã.'],['XII là số mấy? (12)','Số 19 viết là? (XIX)']),
 tham:{n:{min:1,max:20,buoc:1,mac:14,ten:'Số'}},
 nut:[{ten:'Số ngẫu nhiên',lam:v=>{v.n=R(1,20)}}],
 ve:v=>{const L=LAMA(v.n),w=58,x0=310-L.length*w/2,y0=40,h=90;let s='',que=0;const st=(x1,y1,x2,y2)=>{que++;return LN(x1,y1,x2,y2,'#e65100',9)+LN(x1,y1,x2,y2,'#ffcc80',5)+CI(x2,y2,4.5,'#d32f2f','none')};
  [...L].forEach((c,i)=>{const x=x0+i*w+w/2;if(c==='I')s+=st(x,y0+h,x,y0);else if(c==='V')s+=st(x-20,y0,x,y0+h)+st(x+20,y0,x,y0+h);else s+=st(x-22,y0+h,x+22,y0)+st(x-22,y0,x+22,y0+h);s+=TX(x,y0+h+30,c==='I'?'1':c==='V'?'5':'10',{c:13,m:'#6a1b9a'})});
  s+=TX(310,y0+h+70,L+' = '+v.n,{c:36,d:1,m:'#c62828'});let gt='';const p=[];let i=0;while(i<L.length){if(i+1<L.length&&L[i]==='I'&&(L[i+1]==='V'||L[i+1]==='X')){p.push((L[i+1]==='V'?5:10)+' − 1');i+=2}else{p.push(L[i]==='I'?'1':L[i]==='V'?'5':'10');i++}}gt=p.join(' + ');
  s+=TX(310,y0+h+104,gt+' = '+v.n,{c:16,m:'#37474f'})+TX(310,y0+h+134,'Cần '+que+' que tính',{c:14,m:'#e65100'});
  const cx=540,cy=248,r=52;s+=CI(cx,cy,r,'#fff','#455a64',2);for(let k=1;k<=12;k++){const a=(k*30-90)*Math.PI/180;s+=TX(cx+(r-12)*Math.cos(a),cy+(r-12)*Math.sin(a)+3.5,LAMA(k),{c:9,d:k===v.n,m:k===v.n?'#c62828':'#263238'})}s+=LN(cx,cy,cx,cy-r*0.55,'#263238',2.5)+LN(cx,cy,cx+r*0.4*Math.cos((Math.min(v.n,12)*30-90)*Math.PI/180),cy+r*0.4*Math.sin((Math.min(v.n,12)*30-90)*Math.PI/180),'#263238',4)+TX(cx,cy+r+16,'Đồng hồ số La Mã',{c:11,m:'#546e7a'});return s},
 so:v=>[['Số',String(v.n)],['La Mã',LAMA(v.n)]]});

/* Bài 50 – Chu vi */
T({id:'m2toan_3_chuvi',lop:[3],bai:'Bài 50',ten:'Chu vi: con kiến bò một vòng quanh hình',mota:'Chọn hình (1: tam giác, 2: tứ giác, 3: chữ nhật, 4: vuông) và độ dài cạnh. Bấm Chạy: con kiến bò một vòng quanh hình, quãng đường nó đi chính là chu vi (tổng độ dài các cạnh). Hình chữ nhật: (dài + rộng) × 2; hình vuông: cạnh × 4.',kt:[620,340],hoatHinh:true,
 gv:gv('Hiểu chu vi là tổng độ dài các cạnh; tính chu vi hình tam giác, tứ giác, hình chữ nhật, hình vuông.',['Con kiến đi qua những cạnh nào?','Quãng đường kiến đi được bằng tổng những độ dài nào?','Vì sao chu vi hình chữ nhật bằng (dài + rộng) × 2?','Vì sao chu vi hình vuông bằng cạnh × 4?'],['Bước 1: Chọn tam giác, HS dự đoán quãng đường của kiến.','Bước 2: Bấm ▶ Chạy, cộng dần độ dài từng cạnh.','Bước 3: Chuyển sang hình chữ nhật, hình vuông – rút ra quy tắc.','Bước 4: Vận dụng: tính chu vi mặt bàn, khung ảnh.'],['Hình chữ nhật dài 8 cm, rộng 5 cm có chu vi? (26 cm)','Hình vuông cạnh 6 cm có chu vi? (24 cm)']),
 tham:{h:{min:1,max:4,buoc:1,mac:3,ten:'Hình (1–4)'},a:{min:2,max:12,buoc:1,mac:8,ten:'Cạnh a',dv:'cm'},b:{min:2,max:12,buoc:1,mac:5,ten:'Cạnh b',dv:'cm'},c:{min:2,max:12,buoc:1,mac:6,ten:'Cạnh c',dv:'cm'}},trangthai:()=>({tg:0}),
 khiDoi:(v,st)=>{if(v.h===2&&Math.abs(v.a-v.c)>=2*v.b)v.c=v.a>v.c?Math.max(2,v.a-2*v.b+1):Math.min(12,v.a+2*v.b-1);if(v.h===1){const m=Math.max(v.a,v.b,v.c);if(2*m>=v.a+v.b+v.c){v.c=Math.min(12,Math.max(2,Math.abs(v.a-v.b)+1))}if(2*Math.max(v.a,v.b,v.c)>=v.a+v.b+v.c)v.c=v.a}st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{let k=24,ox=50;const oy=290;let P,L,nh;
  if(v.h===1){let a=v.a,b=v.b,c=v.c;if(2*Math.max(a,b,c)>=a+b+c)c=a;const x=(a*a+c*c-b*b)/(2*a),y=Math.sqrt(Math.max(0,c*c-x*x));P=[[0,0],[a,0],[x,y]];L=[a,b,c];nh=['a','b','c']}
  else if(v.h===2){let c2=v.c;if(Math.abs(v.a-c2)>=2*v.b)c2=v.a>c2?Math.max(2,v.a-2*v.b+1):v.a+2*v.b-1;const dd=(v.a-c2)/2,hg=Math.sqrt(Math.max(0.25,v.b*v.b-dd*dd));P=[[0,0],[v.a,0],[dd+c2,hg],[dd,hg]];L=[v.a,v.b,c2,v.b];nh=['','','','']}
  else if(v.h===3){P=[[0,0],[v.a,0],[v.a,v.b],[0,v.b]];L=[v.a,v.b,v.a,v.b];nh=['dài','rộng','dài','rộng']}else{P=[[0,0],[v.a,0],[v.a,v.a],[0,v.a]];L=[v.a,v.a,v.a,v.a];nh=['','','','']}
  {const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);k=Math.min(24,300/(Math.max(...xs)-Math.min(...xs)||1),240/(Math.max(...ys)||1));ox=50-Math.min(0,...xs)*k}
  const S=p=>[ox+p[0]*k,oy-p[1]*k];let s=PG(P.map(S),'#e8f5e9','#2e7d32',2.5);const tong=L.reduce((x,y)=>x+y,0);
  P.forEach((p,i)=>{const q=P[(i+1)%P.length],a=S(p),b=S(q),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],cxy=P.reduce((t,z)=>[t[0]+S(z)[0]/P.length,t[1]+S(z)[1]/P.length],[0,0]);const dx=m[0]-cxy[0],dy=m[1]-cxy[1],LL=Math.hypot(dx,dy)||1;{const ux=dx/LL,uy=dy/LL,an=ux>0.5?'start':ux<-0.5?'end':'middle';s+=TX(m[0]+ux*(an==='middle'?18:8),m[1]+uy*18+5,(Number.isInteger(L[i])?L[i]:TP(L[i],1))+' cm',{c:13,d:1,m:'#1b5e20',a:an})}});
  const dd=Math.min(tong,st.tg*tong/2);let acc=0,pos=S(P[0]),di=0;for(let i=0;i<P.length;i++){if(acc+L[i]>=dd){const f=(dd-acc)/L[i],a=S(P[i]),b=S(P[(i+1)%P.length]);pos=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];di=i;break}acc+=L[i];di=i;pos=S(P[(i+1)%P.length])}
  for(let i=0;i<di;i++){const a=S(P[i]),b=S(P[(i+1)%P.length]);s+=LN(a[0],a[1],b[0],b[1],'#e53935',4)}{const a=S(P[di]);s+=LN(a[0],a[1],pos[0],pos[1],'#e53935',4)}
  s+=`<g transform="translate(${N(pos[0])} ${N(pos[1])})"><ellipse cx="0" cy="0" rx="7" ry="5" fill="#3e2723"/><circle cx="8" cy="0" r="4" fill="#3e2723"/><circle cx="-9" cy="0" r="5" fill="#3e2723"/></g>`;
  const ten=['Hình tam giác','Hình tứ giác','Hình chữ nhật','Hình vuông'][v.h-1];s+=RC(380,20,230,300,'#fff','#cfd8dc',10,1.2)+TX(495,48,ten,{c:16,d:1,m:'#2e7d32'})+TX(495,84,'Kiến đã bò: '+TP(dd,1)+' cm',{c:15,d:1,m:'#c62828'});
  const fm=v.h===3?['('+v.a+' + '+v.b+') × 2','= '+tong+' (cm)']:v.h===4?[v.a+' × 4','= '+tong+' (cm)']:[L.map(x=>Number.isInteger(x)?x:TP(x,1)).join(' + '),'= '+TP(tong,1)+' (cm)'];
  s+=TX(495,130,'Chu vi:',{c:14})+TX(495,162,fm[0],{c:17,d:1})+TX(495,194,fm[1],{c:17,d:1,m:'#c62828'});
  if(v.h===3)s+=TX(495,236,'Chu vi HCN = (dài + rộng) × 2',{c:12,m:'#546e7a'});if(v.h===4)s+=TX(495,236,'Chu vi hình vuông = cạnh × 4',{c:12,m:'#546e7a'});if(v.h===2||v.h===1)s+=TX(495,236,'Chu vi = tổng độ dài các cạnh',{c:12,m:'#546e7a'});return s},
 so:v=>{let t;if(v.h===3)t=2*(v.a+v.b);else if(v.h===4)t=4*v.a;else if(v.h===1){let c=v.c;if(2*Math.max(v.a,v.b,c)>=v.a+v.b+c)c=v.a;t=v.a+v.b+c}else{let c2=v.c;if(Math.abs(v.a-c2)>=2*v.b)c2=v.a>c2?Math.max(2,v.a-2*v.b+1):v.a+2*v.b-1;t=v.a+2*v.b+c2}return [['Chu vi',TP(t,1)+' cm']]}});

/* Bài 51 – Diện tích của một hình, xăng-ti-mét vuông */
const POLY=[[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0],[3,0],[1,1]],[[0,0],[0,1],[0,2],[1,2],[2,2]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2],[3,1]],[[0,0],[1,0],[0,1],[1,1],[2,1],[3,1],[2,2]],[[1,0],[0,1],[1,1],[2,1],[1,2]],[[0,0],[1,0],[2,0],[3,0],[0,1],[3,1],[0,2],[1,2],[2,2],[3,2]]];
T({id:'m2toan_3_cm2',lop:[3],bai:'Bài 51',ten:'Diện tích: đếm số ô vuông 1 cm²',mota:'Hai hình A và B vẽ trên lưới ô vuông cạnh 1 cm. Bấm Chạy để đếm từng ô; mỗi ô vuông cạnh 1 cm có diện tích 1 cm². Hình nào nhiều ô hơn thì có diện tích lớn hơn. Bấm “Hình khác” để đổi hình.',kt:[620,330],hoatHinh:true,
 gv:gv('Làm quen với diện tích của một hình; đơn vị đo diện tích xăng-ti-mét vuông (cm²).',['Mỗi ô vuông có cạnh bao nhiêu xăng-ti-mét?','Diện tích một ô là bao nhiêu?','Hình A gồm mấy ô vuông? Diện tích hình A?','Hai hình có hình dạng khác nhau có thể có diện tích bằng nhau không?'],['Bước 1: Giới thiệu ô vuông 1 cm².','Bước 2: Bấm ▶ Chạy để đếm ô của hai hình.','Bước 3: So sánh diện tích, viết 6 cm² > 5 cm².','Bước 4: “Hình khác”: HS tự đếm trước rồi kiểm tra.'],['Hình gồm 8 ô vuông 1 cm² có diện tích? (8 cm²)','Đọc: 15 cm² (mười lăm xăng-ti-mét vuông)']),
 trangthai:()=>({a:0,b:3,tg:0}),buoc:(v,st,dt)=>{st.tg+=dt},nut:[{ten:'Hình khác',lam:(v,st)=>{st.a=R(0,POLY.length-1);do{st.b=R(0,POLY.length-1)}while(st.b===st.a&&POLY.length>1);st.tg=0}}],
 ve:(v,st)=>{const c=34,A=POLY[st.a],B=POLY[st.b],ha=Math.min(A.length,Math.floor(st.tg/0.08)),hb=Math.min(B.length,Math.floor(st.tg/0.08));let s='';
  for(let i=0;i<=17;i++)s+=LN(10+i*c,20,10+i*c,20+7*c,'#e0e0e0',1);for(let j=0;j<=7;j++)s+=LN(10,20+j*c,10+17*c,20+j*c,'#e0e0e0',1);
  const ve_=(P,x0,y0,h,f,m,ten)=>{let t='';P.forEach((p,i)=>{t+=RC(x0+p[0]*c,y0+p[1]*c,c,c,f,m,0,1.5);if(i<h)t+=TX(x0+p[0]*c+c/2,y0+p[1]*c+c/2+5,String(i+1),{c:13,d:1,m:'#263238'})});return t+TX(x0,y0-6,ten,{c:15,d:1,a:'start',m})};
  s+=ve_(A,10+c,20+2*c,ha,'#ffcdd2','#c62828','Hình A')+ve_(B,10+10*c,20+2*c,hb,'#bbdefb','#1565c0','Hình B');
  s+=RC(10,276,580,48,'#fff8e1','#ffe082',10,1.2);const xong=ha>=A.length&&hb>=B.length;s+=TX(300,306,xong?'Hình A: '+A.length+' cm²;  Hình B: '+B.length+' cm²  →  '+(A.length>B.length?'Diện tích hình A lớn hơn':A.length<B.length?'Diện tích hình B lớn hơn':'Hai hình có diện tích bằng nhau'):'Đang đếm số ô vuông…',{c:16,d:1,m:'#4e342e'});
  s+=RC(10+15*c,20,c,c,'#c8e6c9','#2e7d32',0,1.5)+TX(10+15*c+c/2,20+c+16,'1 cm²',{c:12,d:1,m:'#2e7d32'});return s},
 so:(v,st)=>[['Hình A',POLY[st.a].length+' cm²'],['Hình B',POLY[st.b].length+' cm²']]});

cotCT({id:'m2toan_3_cong10000',lop:3,bai:'Bài 54',op:'+',nho:{max:2,lt:0},a:[1000,9999,3546],b:[100,9999,2718],tong:10000,ten:'Phép cộng trong phạm vi 10 000 – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: cộng lần lượt từ hàng đơn vị đến hàng nghìn, nhớ 1 khi tổng một hàng từ 10 trở lên.',
 gv:gv('Đặt tính và thực hiện phép cộng các số trong phạm vi 10 000 (có nhớ không quá hai lượt).',['Đặt tính phép cộng số có bốn chữ số thế nào?','Hàng nào có nhớ?','Tổng có vượt quá 10 000 không?','Thử lại bằng phép tính nào?'],['Bước 1: HS đặt tính vào bảng con.','Bước 2: Bấm “Bước tiếp”, so sánh từng hàng.','Bước 3: Xem ô “Thử lại”.','Bước 4: Luyện với “Số khác”.'],['3546 + 2718 = ? (6264)','2457 + 3128 = ? (5585)'])});
cotCT({id:'m2toan_3_tru10000',lop:3,bai:'Bài 55',op:'-',nho:{max:2,lt:0},a:[1000,10000,8326],b:[100,9999,4519],ten:'Phép trừ trong phạm vi 10 000 – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: trừ lần lượt từ hàng đơn vị; hàng nào không trừ được thì lấy thêm 10 và nhớ 1 vào số trừ ở hàng liền trước.',
 gv:gv('Đặt tính và thực hiện phép trừ các số trong phạm vi 10 000.',['Hàng đơn vị có trừ được không?','“Nhớ 1” cộng vào chữ số nào?','Có thể thử lại bằng cách nào?','Khi số bị trừ có chữ số 0 thì làm thế nào?'],['Bước 1: HS đặt tính 8326 − 4519.','Bước 2: Bấm “Bước tiếp” từng hàng.','Bước 3: Thử 7050 − 2036 để luyện trường hợp có chữ số 0.','Bước 4: Thử lại bằng phép cộng.'],['8326 − 4519 = ? (3807)','7050 − 2036 = ? (5014)'])});
cotNhan({id:'m2toan_3_nhan4cs',lop:3,bai:'Bài 56',nho:{max:2,lt:0},a:[1000,9999,1427],b:3,maxTich:9999,ten:'Nhân số có bốn chữ số với số có một chữ số – đặt tính',mota:'Tích không vượt quá 10 000. Bấm Bước tiếp hoặc Chạy để nhân lần lượt từ hàng đơn vị đến hàng nghìn, nhớ đúng sang hàng liền trước.',
 gv:gv('Đặt tính và thực hiện phép nhân số có bốn chữ số với số có một chữ số.',['Nhân lần lượt theo thứ tự nào?','Lượt nào có nhớ?','Tích có mấy chữ số?','Kiểm tra lại bằng phép chia thế nào?'],['Bước 1: HS đặt tính 1427 × 3.','Bước 2: Bấm “Bước tiếp” đối chiếu.','Bước 3: Thử lại bằng phép chia (ô Thử lại).','Bước 4: Luyện với “Số khác”.'],['1427 × 3 = ? (4281)','2105 × 4 = ? (8420)'])});
cotChia({id:'m2toan_3_chia4cs',lop:3,bai:'Bài 57',a:[1000,9999,6369],b:[2,9,3],ten:'Chia số có bốn chữ số cho số có một chữ số – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: chia lần lượt từ trái sang phải (chia – nhân – trừ – hạ). Nếu số hạ xuống bé hơn số chia thì viết 0 ở thương.',
 gv:gv('Đặt tính và thực hiện phép chia số có bốn chữ số cho số có một chữ số.',['Lượt đầu chia mấy chữ số?','Khi nào thương có chữ số 0?','Số dư cuối cùng là bao nhiêu?','Thử lại thế nào?'],['Bước 1: HS đặt tính 6369 : 3.','Bước 2: Bấm “Bước tiếp” từng lượt.','Bước 3: Thử 2416 : 4 (lượt đầu lấy hai chữ số).','Bước 4: Thử lại bằng phép nhân.'],['6369 : 3 = ? (2123)','4218 : 6 = ? (703)'])});
soSanh({id:'m2toan_3_sosanh100000',lop:3,bai:'Bài 60',min:1000,max:100000,mac:[45781,45718],ten:'So sánh các số trong phạm vi 100 000',mota:'Chọn hai số. So sánh số chữ số trước; nếu bằng nhau thì so sánh từng cặp chữ số cùng hàng từ hàng chục nghìn sang phải.',
 gv:gv('So sánh, sắp xếp các số trong phạm vi 100 000.',['Hai số có mấy chữ số?','Hàng chục nghìn của hai số thế nào?','Cặp chữ số đầu tiên khác nhau ở hàng nào?','Số nào lớn nhất có năm chữ số?'],['Bước 1: HS so sánh 45 781 và 45 718.','Bước 2: Quan sát ô cam (cặp chữ số quyết định).','Bước 3: “Hai số gần nhau” để luyện nhanh.','Bước 4: Xếp thứ tự số dân của một số xã/phường (số liệu tự chọn).'],['56 302 … 56 320 (<)','99 999 … 100 000 (<)'])});
lamTron({id:'m2toan_3_lamtron1000',lop:3,bai:'Bài 61',min:1000,max:99999,mac:47386,hang:[['nghìn',1000,'trăm'],['chục nghìn',10000,'nghìn']],ten:'Làm tròn số đến hàng nghìn, hàng chục nghìn trên tia số',mota:'Chọn số và hàng cần làm tròn (0: nghìn, 1: chục nghìn). Kéo điểm đỏ trên tia số: số gần mốc nào hơn thì làm tròn về mốc đó; nếu ở chính giữa thì làm tròn lên.',
 gv:gv('Làm tròn số đến hàng nghìn, hàng chục nghìn.',['Số này nằm giữa hai số tròn nghìn nào?','Nó gần số nào hơn?','Khi làm tròn đến hàng nghìn, ta xét chữ số hàng nào?','Số ở chính giữa thì làm tròn thế nào?'],['Bước 1: Đặt 47 386, làm tròn đến hàng nghìn.','Bước 2: Kéo điểm đỏ qua lại quanh mốc giữa (47 500).','Bước 3: Chuyển sang hàng chục nghìn.','Bước 4: Vận dụng: làm tròn số dân, số tiền.'],['Làm tròn 47 386 đến hàng nghìn (47 000)','Làm tròn 65 000 đến hàng chục nghìn (70 000)'])});
cotCT({id:'m2toan_3_cong100000',lop:3,bai:'Bài 63',op:'+',nho:{max:2,lt:0},a:[10000,99999,45819],b:[1000,99999,26152],tong:100000,ten:'Phép cộng trong phạm vi 100 000 – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: cộng lần lượt năm hàng từ phải sang trái, nhớ 1 khi cần. Tổng không vượt quá 100 000.',
 gv:gv('Đặt tính và thực hiện phép cộng các số trong phạm vi 100 000.',['Viết các chữ số cùng hàng thẳng cột thế nào?','Có mấy lượt nhớ?','Tổng ước lượng khoảng bao nhiêu?','Thử lại thế nào?'],['Bước 1: Ước lượng tổng (làm tròn đến hàng nghìn).','Bước 2: Đặt tính, bấm “Bước tiếp”.','Bước 3: So sánh kết quả với ước lượng.','Bước 4: Luyện thêm.'],['45 819 + 26 152 = ? (71 971)','36 405 + 23 517 = ? (59 922)'])});
cotCT({id:'m2toan_3_tru100000',lop:3,bai:'Bài 64',op:'-',nho:{max:2,lt:0},a:[10000,100000,82145],b:[1000,99999,37128],ten:'Phép trừ trong phạm vi 100 000 – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: trừ lần lượt năm hàng từ phải sang trái; hàng không trừ được thì lấy thêm 10 và nhớ 1 vào số trừ ở hàng liền trước.',
 gv:gv('Đặt tính và thực hiện phép trừ các số trong phạm vi 100 000.',['Hàng nào phải “nhớ”?','Khi số bị trừ có nhiều chữ số 0 thì làm thế nào?','Hiệu cộng số trừ bằng gì?','Ước lượng hiệu trước khi tính.'],['Bước 1: HS đặt tính 82 145 − 37 128.','Bước 2: Bấm “Bước tiếp”.','Bước 3: Thử 60 000 − 25 000 (số bị trừ có nhiều chữ số 0).','Bước 4: Thử lại bằng phép cộng.'],['82 145 − 37 128 = ? (45 017)','60 000 − 25 000 = ? (35 000)'])});
cotNhan({id:'m2toan_3_nhan5cs',lop:3,bai:'Bài 70',nho:{max:2,lt:0},a:[10000,99999,12418],b:4,maxTich:100000,ten:'Nhân số có năm chữ số với số có một chữ số – đặt tính',mota:'Tích không vượt quá 100 000. Bấm Bước tiếp hoặc Chạy để nhân lần lượt năm hàng từ phải sang trái.',
 gv:gv('Đặt tính và thực hiện phép nhân số có năm chữ số với số có một chữ số (tích không quá 100 000).',['Có mấy lượt nhân?','Lượt nào có nhớ?','Tích có mấy chữ số?','Ước lượng tích trước khi tính.'],['Bước 1: Đặt tính 12 418 × 4.','Bước 2: Bấm “Bước tiếp”.','Bước 3: Thử lại bằng phép chia.','Bước 4: Giải bài toán thực tế (mua 4 hộp bút cùng giá…).'],['12 418 × 4 = ? (49 672)','21 304 × 3 = ? (63 912)'])});
cotChia({id:'m2toan_3_chia5cs',lop:3,bai:'Bài 71',a:[10000,99999,45624],b:[2,9,6],ten:'Chia số có năm chữ số cho số có một chữ số – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: chia lần lượt từ trái sang phải; mỗi lượt chia – nhân – trừ rồi hạ chữ số tiếp theo; số dư bé hơn số chia.',
 gv:gv('Đặt tính và thực hiện phép chia số có năm chữ số cho số có một chữ số.',['Lượt đầu lấy mấy chữ số?','Thương có mấy chữ số?','Khi nào viết 0 vào thương?','Thử lại thế nào?'],['Bước 1: Đặt tính 45 624 : 6.','Bước 2: Bấm “Bước tiếp”.','Bước 3: Luyện phép chia có dư.','Bước 4: Thử lại: thương × số chia + số dư.'],['45 624 : 6 = ? (7604)','36 427 : 4 = ? (9106 dư 3)'])});

/* Bài 73 – Bảng số liệu */
T({id:'m2toan_3_bangsolieu',lop:[3],bai:'Bài 73',ten:'Bảng số liệu: số cây mỗi lớp đã trồng',mota:'Kéo thanh trượt để nhập số cây bốn lớp đã trồng; bảng số liệu tự cập nhật. Đọc bảng để trả lời: lớp nào trồng nhiều nhất, ít nhất, hơn kém nhau bao nhiêu, cả bốn lớp trồng được bao nhiêu cây.',kt:[620,320],
 gv:gv('Đọc, mô tả và nêu nhận xét từ bảng số liệu đơn giản.',['Bảng có mấy hàng, mấy cột? Mỗi hàng cho biết gì?','Lớp nào trồng nhiều cây nhất?','Lớp 3A trồng nhiều hơn lớp 3B bao nhiêu cây?','Cả bốn lớp trồng được bao nhiêu cây?'],['Bước 1: GV nhập số liệu, HS đọc bảng.','Bước 2: HS trả lời các câu hỏi rồi đối chiếu ô kết quả.','Bước 3: Thay đổi số liệu, HS dự đoán thứ tự trước.','Bước 4: Thực hành: thu thập số liệu của lớp mình và lập bảng.'],['Số lớn nhất trong bảng ứng với lớp nào? (đọc từ bảng)','Muốn biết tổng số cây ta làm phép tính gì? (cộng)']),
 tham:{a:{min:5,max:60,buoc:1,mac:32,ten:'Lớp 3A'},b:{min:5,max:60,buoc:1,mac:28,ten:'Lớp 3B'},c:{min:5,max:60,buoc:1,mac:40,ten:'Lớp 3C'},d:{min:5,max:60,buoc:1,mac:35,ten:'Lớp 3D'}},
 ve:v=>{const L=['3A','3B','3C','3D'],X=[v.a,v.b,v.c,v.d];let s=TX(310,30,'Số cây các lớp khối 3 đã trồng',{c:17,d:1,m:'#2e7d32'});const x0=60,w=100,h=38;
  s+=RC(x0,50,w,h,'#c8e6c9','#2e7d32',0,1.5)+TX(x0+w/2,74,'Lớp',{c:15,d:1});L.forEach((l,i)=>s+=RC(x0+w*(i+1),50,w,h,'#c8e6c9','#2e7d32',0,1.5)+TX(x0+w*(i+1.5),74,l,{c:15,d:1}));
  const mx=Math.max(...X),mn=Math.min(...X);s+=RC(x0,50+h,w,h,'#fff','#2e7d32',0,1.5)+TX(x0+w/2,50+h+24,'Số cây',{c:15,d:1});X.forEach((x,i)=>s+=RC(x0+w*(i+1),50+h,w,h,x===mx?'#fff59d':x===mn?'#ffccbc':'#fff','#2e7d32',0,1.5)+TX(x0+w*(i+1.5),50+h+26,String(x),{c:20,d:1,m:'#1565c0'}));
  const sum=X.reduce((a,b)=>a+b,0),sx=[...X.keys()].sort((i,j)=>X[j]-X[i]);s+=RC(40,180,540,130,'#f3e5f5','#ce93d8',10,1.2);
  [...(mx===mn?[['Bốn lớp trồng được số cây bằng nhau: mỗi lớp '+mx+' cây','#e65100'],['(không có lớp trồng nhiều nhất hay ít nhất)','#bf360c']]:[['Nhiều nhất: lớp '+L.filter((l,i)=>X[i]===mx).join(', ')+' ('+mx+' cây)','#e65100'],['Ít nhất: lớp '+L.filter((l,i)=>X[i]===mn).join(', ')+' ('+mn+' cây)','#bf360c']]),[v.a===v.b?'Lớp 3A và lớp 3B trồng bằng nhau':'Lớp 3A '+(v.a>v.b?'nhiều hơn':'ít hơn')+' lớp 3B: '+Math.abs(v.a-v.b)+' cây','#37474f'],['Thứ tự từ nhiều đến ít: '+sx.map(i=>L[i]).join(', '),'#37474f'],['Cả bốn lớp: '+X.join(' + ')+' = '+sum+' cây','#1b5e20']].forEach((z,i)=>s+=TX(58,204+i*23,z[0],{c:14,a:'start',m:z[1],d:i===4}));return s},
 so:v=>[['Tổng số cây',String(v.a+v.b+v.c+v.d)]]});

/* ======================================================================
   TOÁN 4
   ====================================================================== */
const UCLN=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const PS=(x,y,t,m,o={})=>{const w=Math.max(String(t).length,String(m).length)*(o.c||20)*0.62+8;return TX(x,y-6,String(t),{c:o.c||20,d:1,m:o.m||'#263238'})+LN(x-w/2,y,x+w/2,y,o.m||'#263238',2)+TX(x,y+(o.c||20)+2,String(m),{c:o.c||20,d:1,m:o.m||'#263238'})};
const BANG=(x,y,w,h,n,k,f,o={})=>{let s=RC(x,y,w,h,'#fff','#455a64',0,1.5);for(let i=0;i<n;i++){if(i<k)s+=RC(x+i*w/n,y,w/n,h,f,'none');if(i)s+=LN(x+i*w/n,y,x+i*w/n,y+h,'#455a64',o.mong?0.8:1.4)}return s+RC(x,y,w,h,'none','#455a64',0,1.8)};

/* Bài 3 – Số chẵn, số lẻ */
T({id:'m2toan_4_chanle',lop:[4],bai:'Bài 3',ten:'Số chẵn, số lẻ: xếp đôi các chấm tròn',mota:'Kéo thanh trượt chọn số. Các chấm được xếp thành từng đôi: nếu xếp vừa hết là số chẵn (chia hết cho 2), nếu thừa 1 chấm là số lẻ. Số chẵn có chữ số tận cùng 0, 2, 4, 6, 8; số lẻ có chữ số tận cùng 1, 3, 5, 7, 9.',kt:[620,320],
 gv:gv('Nhận biết số chẵn, số lẻ; dấu hiệu nhận biết qua chữ số tận cùng.',['Xếp thành từng đôi, có thừa chấm nào không?','Số chẵn chia cho 2 có dư không?','Chữ số tận cùng của số chẵn là những chữ số nào?','Hai số chẵn liên tiếp hơn kém nhau mấy đơn vị?'],['Bước 1: Chọn 14, 15 – HS quan sát cách xếp đôi.','Bước 2: Rút ra định nghĩa số chẵn, số lẻ.','Bước 3: Quan sát tia số tô màu xen kẽ.','Bước 4: Vận dụng với số lớn: 3 456 là số chẵn hay lẻ?'],['1 357 là số chẵn hay lẻ? (lẻ)','Số chẵn lớn nhất có ba chữ số? (998)']),
 tham:{n:{min:1,max:40,buoc:1,mac:15,ten:'Số'}},
 ve:v=>{const n=v.n,cap=Math.floor(n/2),le=n%2;let s='';for(let i=0;i<cap;i++){const x=30+i*28;s+=RC(x-11,26,22,52,'#e3f2fd','#90caf9',8,1)+V.cham(x,40,8,'#1e88e5')+V.cham(x,64,8,'#1e88e5')}if(le){const x=30+cap*28;s+=V.cham(x,40,8,'#e53935')+TX(x,96,'thừa 1',{c:12,d:1,m:'#c62828'})}
  s+=TX(310,140,n+' = 2 × '+cap+(le?' + 1':''),{c:24,d:1,m:le?'#c62828':'#1565c0'})+TX(310,172,le?n+' là số LẺ (chia 2 dư 1); tận cùng là '+(n%10):n+' là số CHẴN (chia hết cho 2); tận cùng là '+(n%10),{c:16,d:1,m:le?'#c62828':'#1565c0'});
  const px=x=>30+x*14;s+=MUI(20,240,610,240,'#263238',1.6);for(let x=0;x<=40;x++){s+=CI(px(x),240,4.5,x%2?'#ef9a9a':'#90caf9','none');if(x%5===0||x===n)s+=TX(px(x),266,String(x),{c:11,d:x===n})}
  s+=CI(px(n),240,8,'none','#263238',2)+TX(310,300,'Trên tia số: số chẵn (xanh) và số lẻ (đỏ) xen kẽ nhau.',{c:13,m:'#546e7a'});return s},
 so:v=>[['Số',String(v.n)],['Loại',v.n%2?'số lẻ':'số chẵn'],['Chia cho 2',Math.floor(v.n/2)+(v.n%2?' dư 1':' (hết)')]]});

/* Bài 4 – Biểu thức chứa chữ */
T({id:'m2toan_4_bieuthucchu',lop:[4],bai:'Bài 4',ten:'Biểu thức chứa chữ: chu vi hình vuông P = a × 4',mota:'Kéo thanh trượt đổi độ dài cạnh a. Hình vuông và giá trị biểu thức a × 4 thay đổi theo. Mỗi lần thay chữ a bằng một số, ta tính được một giá trị của biểu thức.',kt:[620,320],
 gv:gv('Nhận biết biểu thức chứa một (hai, ba) chữ; tính giá trị biểu thức khi thay chữ bằng số.',['Chu vi hình vuông cạnh a được tính thế nào?','Nếu a = 5 thì a × 4 bằng bao nhiêu?','Khi a thay đổi, giá trị biểu thức thế nào?','Kể một biểu thức chứa chữ khác em biết.'],['Bước 1: Kéo a = 3, 5, 8; HS tính nhẩm P.','Bước 2: Điền dần vào bảng giá trị (bên phải).','Bước 3: Nêu: mỗi giá trị của a cho một giá trị của biểu thức.','Bước 4: Mở rộng: (a + b) × 2 cho hình chữ nhật.'],['Với a = 7 thì a × 4 = ? (28)','Với a = 12 cm, chu vi hình vuông? (48 cm)']),
 tham:{a:{min:1,max:12,buoc:1,mac:5,ten:'a',dv:'cm'}},
 ve:v=>{const a=v.a,k=Math.min(22,250/a);let s=RC(40,30,a*k,a*k,'#e8f5e9','#2e7d32',0,3);s+=TX(40+a*k/2,24,'a = '+a+' cm',{c:14,d:1,m:'#c62828'})+TX(40+a*k+8,30+a*k/2,'a',{c:16,d:1,a:'start',m:'#c62828'});
  s+=TX(440,60,'P = a × 4',{c:24,d:1,m:'#6a1b9a'})+TX(440,100,'= '+a+' × 4 = '+a*4+' (cm)',{c:22,d:1,m:'#1b5e20'});
  s+=RC(330,130,270,170,'#fff','#cfd8dc',8,1.2)+TX(400,154,'a',{c:15,d:1})+TX(520,154,'a × 4',{c:15,d:1})+LN(340,162,590,162,'#90a4ae',1)+LN(460,136,460,296,'#90a4ae',1);
  [2,4,6,8,10,12].forEach((z,i)=>{const y=184+i*20;s+=(z===a?RC(332,y-15,266,20,'#fff59d','none'):'')+TX(400,y,String(z),{c:14})+TX(520,y,String(z*4),{c:14,d:z===a})});return s},
 so:v=>[['a',v.a+' cm'],['a × 4',v.a*4+' cm']]});

/* Bài 12 – Các số trong phạm vi lớp triệu: hàng và lớp, đọc số */
const DV=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
function doc3(n,du){const t=Math.floor(n/100),c=Math.floor(n/10)%10,d=n%10;let r=[];if(du||t)r.push(DV[t]+' trăm');if(c===0){if(d&&(du||t))r.push('linh')}else if(c===1)r.push('mười');else r.push(DV[c]+' mươi');if(d){if(d===1&&c>1)r.push('mốt');else if(d===5&&c>0)r.push('lăm');else if(d===4&&c>1)r.push('tư');else r.push(DV[d])}return r.join(' ')}
function docSoLon(n){if(n===0)return 'không';const tr=Math.floor(n/1e6),ng=Math.floor(n/1e3)%1000,dv=n%1000;let r=[];if(tr)r.push(doc3(tr,false)+' triệu');if(ng)r.push(doc3(ng,!!tr)+' nghìn');if(dv)r.push(doc3(dv,!!(tr||ng)));return r.filter(x=>x).join(' ').replace(/\s+/g,' ')}
T({id:'m2toan_4_loptrieu',lop:[4],bai:'Bài 12',ten:'Hàng và lớp: đọc, viết số đến lớp triệu',mota:'Kéo ba thanh trượt để chọn ba chữ số của lớp triệu, lớp nghìn, lớp đơn vị. Bảng hàng – lớp cho biết giá trị mỗi chữ số; số được viết tách lớp và đọc từ lớp cao xuống lớp thấp.',kt:[620,330],
 gv:gv('Đọc, viết số đến lớp triệu; nhận biết hàng và lớp; giá trị theo vị trí của chữ số.',['Lớp triệu gồm những hàng nào?','Số này có bao nhiêu chữ số?','Đọc số thế nào (đọc từng lớp)?','Chữ số 5 trong số này có giá trị bao nhiêu?'],['Bước 1: Đặt lớp triệu = 0, HS đọc số có sáu chữ số.','Bước 2: Tăng lớp triệu, HS đọc số có bảy – chín chữ số.','Bước 3: Đặt các lớp có chữ số 0 để luyện đọc “không trăm…”.','Bước 4: Đọc chính tả số – HS viết, đối chiếu.'],['Đọc 3 205 040 (ba triệu hai trăm linh năm nghìn không trăm bốn mươi)','Số gồm 7 triệu, 3 nghìn viết là? (7 003 000)']),
 tham:{tr:{min:0,max:999,buoc:1,mac:25,ten:'Lớp triệu'},ng:{min:0,max:999,buoc:1,mac:308,ten:'Lớp nghìn'},dv:{min:0,max:999,buoc:1,mac:47,ten:'Lớp đơn vị'}},
 ve:v=>{const n=v.tr*1e6+v.ng*1e3+v.dv,S_=String(n).padStart(9,' ');let s='';const x0=40,cw=60;
  [['Lớp triệu','#ffcdd2'],['Lớp nghìn','#c8e6c9'],['Lớp đơn vị','#bbdefb']].forEach((l,i)=>s+=RC(x0+i*3*cw,20,3*cw,26,l[1],'#455a64',0,1)+TX(x0+i*3*cw+1.5*cw,38,l[0],{c:13,d:1}));
  const H=['Trăm triệu','Chục triệu','Triệu','Trăm nghìn','Chục nghìn','Nghìn','Trăm','Chục','Đơn vị'];H.forEach((h,i)=>{s+=RC(x0+i*cw,46,cw,40,'#fafafa','#455a64',0,1);const w=h.split(' ');s+=TX(x0+i*cw+cw/2,w.length>1?62:70,w[0],{c:11})+(w.length>1?TX(x0+i*cw+cw/2,77,w[1],{c:11}):'');s+=RC(x0+i*cw,86,cw,46,'#fff','#455a64',0,1)+(S_[i]!==' '?TX(x0+i*cw+cw/2,120,S_[i],{c:26,d:1,m:['#c62828','#2e7d32','#1565c0'][Math.floor(i/3)]}):'')});
  s+=TX(310,176,'Viết: '+NS(n),{c:26,d:1,m:'#263238'});const doc='Đọc: '+docSoLon(n);const w=doc.split(' ');let cur='',y=212;w.forEach(x=>{if((cur+' '+x).length>66){s+=TX(310,y,cur.trim(),{c:15,m:'#4a148c'});y+=22;cur=x}else cur+=' '+x});s+=TX(310,y,cur.trim(),{c:15,m:'#4a148c'});
  s+=TX(310,y+34,'Số có '+String(n).length+' chữ số',{c:13,m:'#546e7a'});return s},
 so:v=>{const n=v.tr*1e6+v.ng*1e3+v.dv;return [['Số',NS(n)],['Đọc',docSoLon(n)]]}});

soSanh({id:'m2toan_4_sosanhlon',lop:4,bai:'Bài 14',min:100000,max:999999999,mac:[693251,693521],ten:'So sánh các số có nhiều chữ số',mota:'Chọn hai số. Số nào có nhiều chữ số hơn thì lớn hơn; nếu cùng số chữ số thì so sánh từng cặp chữ số cùng hàng từ trái sang phải.',
 gv:gv('So sánh, sắp xếp thứ tự các số có nhiều chữ số.',['Hai số có cùng số chữ số không?','Cặp chữ số đầu tiên khác nhau ở hàng nào?','Vì sao chỉ cần xét cặp đó?','Sắp xếp ba số theo thứ tự từ bé đến lớn.'],['Bước 1: So sánh 693 251 và 693 521.','Bước 2: Dùng “Hai số gần nhau” để luyện nhanh.','Bước 3: So sánh hai số có số chữ số khác nhau.','Bước 4: Vận dụng: so sánh dân số hai tỉnh.'],['1 000 000 … 999 999 (>)','4 503 210 … 4 530 210 (<)'])});

/* Bài 15 – Dãy số tự nhiên */
T({id:'m2toan_4_daytn',lop:[4],bai:'Bài 15',ten:'Dãy số tự nhiên trên tia số: số liền trước, số liền sau',mota:'Kéo điểm n trên tia số. Mỗi số tự nhiên ứng với một điểm; thêm 1 vào một số được số liền sau, bớt 1 được số liền trước (trừ số 0 không có số liền trước). Dãy số tự nhiên kéo dài mãi, không có số lớn nhất.',kt:[620,280],hoatHinh:true,
 gv:gv('Nhận biết dãy số tự nhiên, đặc điểm: số 0 nhỏ nhất, không có số lớn nhất, hai số liên tiếp hơn kém nhau 1 đơn vị.',['Số tự nhiên bé nhất là số nào?','Có số tự nhiên lớn nhất không? Vì sao?','Số liền sau của n là số nào?','Số 0 có số liền trước không?'],['Bước 1: Kéo n trên tia số, HS nêu số liền trước, liền sau.','Bước 2: Bấm ▶ Chạy: ếch nhảy thêm 1 liên tục – dãy không bao giờ kết thúc.','Bước 3: Đặt n = 0, thảo luận.','Bước 4: Phân biệt dãy số tự nhiên với dãy số chẵn, số lẻ.'],['Số liền trước của 1 000 000 là? (999 999)','Hai số tự nhiên liên tiếp hơn kém nhau mấy? (1)']),
 tham:{n:{min:0,max:20,buoc:1,mac:7,ten:'n'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 diem:[{id:'n',vitri:v=>[40+v.n*26,140],keo:(v,st,x)=>{v.n=Math.max(0,Math.min(20,Math.round((x-40)/26)))}}],
 ve:(v,st)=>{const px=x=>40+x*26;let s=MUI(20,140,612,140,'#263238',2);for(let x=0;x<=21;x++)s+=LN(px(x),134,px(x),146,'#263238',1.4)+(x<=20?TX(px(x),166,String(x),{c:12,d:x===v.n}):'');s+=TX(600,170,'…',{c:16,d:1});
  const j=st.tg>0?Math.floor(st.tg/0.4):0,u=st.tg>0?(st.tg/0.4)%1:0,pos=Math.min(20,v.n+j);
  if(st.tg>0&&pos<20){const x1=px(pos),x2=px(pos+1),x=x1+(x2-x1)*u,y=120-Math.sin(u*Math.PI)*36;s+=`<path d="M${N(x1)} 128 Q${N((x1+x2)/2)} 70 ${N(x2)} 128" fill="none" stroke="#43a047" stroke-width="1.5" stroke-dasharray="4 3"/>`+CI(x,y,9,'#66bb6a','#2e7d32',1.5)+TX(x2,96,'+1',{c:12,d:1,m:'#2e7d32'})}
  s+=CI(px(v.n),140,8,'#e53935','#b71c1c',1.5);if(v.n>0)s+=CI(px(v.n-1),140,6,'#90caf9','#1565c0')+TX(px(v.n-1),118,'liền trước',{c:10,m:'#1565c0'});if(v.n<20)s+=CI(px(v.n+1),140,6,'#a5d6a7','#2e7d32')+TX(px(v.n+1),118,'liền sau',{c:10,m:'#2e7d32'});
  s+=TX(310,40,'0, 1, 2, 3, 4, 5, …, '+v.n+', '+(v.n+1)+', … là dãy số tự nhiên',{c:16,d:1,m:'#4a148c'});
  s+=RC(60,200,500,66,'#f3e5f5','#ce93d8',10,1.2)+TX(310,226,v.n>0?'Số liền trước của '+v.n+' là '+(v.n-1)+';  số liền sau của '+v.n+' là '+(v.n+1)+'.':'Số 0 là số tự nhiên bé nhất, không có số liền trước. Số liền sau của 0 là 1.',{c:15,d:1,m:'#37474f'})+TX(310,252,'Thêm 1 vào bất kì số tự nhiên nào cũng được số liền sau của nó.',{c:13,m:'#6a1b9a'});return s},
 so:v=>[['n',String(v.n)],['Liền trước',v.n?String(v.n-1):'không có'],['Liền sau',String(v.n+1)]]});

cotCT({id:'m2toan_4_congnhieu',lop:4,bai:'Bài 22',op:'+',nho:{max:3,lt:0},a:[10000,999999,367859],b:[1000,999999,541728],ten:'Phép cộng các số có nhiều chữ số – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: cộng lần lượt từ hàng đơn vị đến hàng cao nhất; tổng một hàng từ 10 trở lên thì viết chữ số hàng đơn vị và nhớ 1.',
 gv:gv('Đặt tính và thực hiện phép cộng các số có nhiều chữ số.',['Đặt tính cần chú ý gì?','Có mấy lượt nhớ?','Ước lượng tổng khoảng bao nhiêu?','Thử lại thế nào?'],['Bước 1: Ước lượng (làm tròn đến hàng trăm nghìn).','Bước 2: Đặt tính, bấm “Bước tiếp”.','Bước 3: Đối chiếu với ước lượng.','Bước 4: Luyện thêm với “Số khác”.'],['367 859 + 541 728 = ? (909 587)','Ước lượng 498 000 + 301 000 ≈ ? (800 000)'])});
cotCT({id:'m2toan_4_trunhieu',lop:4,bai:'Bài 23',op:'-',nho:{max:3,lt:0},a:[10000,999999,647253],b:[1000,999999,285749],ten:'Phép trừ các số có nhiều chữ số – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: trừ lần lượt từ hàng đơn vị; hàng nào không trừ được thì lấy thêm 10 và nhớ 1 vào số trừ ở hàng liền trước.',
 gv:gv('Đặt tính và thực hiện phép trừ các số có nhiều chữ số.',['Hàng nào phải nhớ?','Thử lại bằng phép tính nào?','Khi số bị trừ có nhiều chữ số 0 thì làm thế nào?','Ước lượng hiệu trước khi tính.'],['Bước 1: Đặt tính 647 253 − 285 749.','Bước 2: Bấm “Bước tiếp”, HS nói cách làm.','Bước 3: Xem ô Thử lại.','Bước 4: Luyện thêm.'],['647 253 − 285 749 = ? (361 504)','750 000 − 125 000 = ? (625 000)'])});

/* Bài 24 – Tính chất giao hoán, kết hợp của phép cộng */
T({id:'m2toan_4_tccong',lop:[4],bai:'Bài 24',ten:'Tính chất giao hoán và kết hợp của phép cộng (băng giấy)',mota:'Chọn tính chất (1: giao hoán, 2: kết hợp) và các số. Bấm Chạy: các băng giấy đổi chỗ hoặc nhóm lại theo cách khác, nhưng tổng chiều dài không đổi. a + b = b + a; (a + b) + c = a + (b + c).',kt:[620,320],hoatHinh:true,
 gv:gv('Nhận biết và vận dụng tính chất giao hoán, kết hợp của phép cộng để tính thuận tiện.',['Đổi chỗ hai băng giấy, tổng chiều dài có đổi không?','(a + b) + c và a + (b + c) khác nhau ở chỗ nào?','Khi nào nên nhóm các số lại với nhau?','Tính nhanh 25 + 37 + 75 thế nào?'],['Bước 1: Chọn tính chất 1, bấm ▶ Chạy, so sánh hai tổng.','Bước 2: Chọn tính chất 2, quan sát cách nhóm.','Bước 3: Chọn a, c có tổng tròn trăm để thấy cách tính thuận tiện.','Bước 4: HS làm bài tập tính nhanh.'],['86 + 14 + 59 = ? (159)','a + 0 = ? (a)']),
 tham:{t:{min:1,max:2,buoc:1,mac:2,ten:'Tính chất (1–2)'},a:{min:5,max:80,buoc:5,mac:25,ten:'a'},b:{min:5,max:80,buoc:1,mac:37,ten:'b'},c:{min:5,max:80,buoc:5,mac:75,ten:'c'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const u0=Math.min(1,st.tg/1.2),u=u0*u0*(3-2*u0),a=v.a,b=v.b,c=v.t===1?0:v.c,tot=a+b+c,k=520/Math.max(tot,1),x0=50;let s='';
  const bang=(x,y,w,f,t)=>RC(x,y,w,34,f,'#37474f',4,1.4)+TX(x+w/2,y+23,String(t),{c:15,d:1});
  if(v.t===1){s+=TX(20,50,'a + b',{c:15,d:1,a:'start'})+bang(x0,60,a*k,'#ef9a9a',a)+bang(x0+a*k,60,b*k,'#90caf9',b);
   s+=TX(20,140,'b + a',{c:15,d:1,a:'start'})+bang(x0+b*k*u,150,a*k,'#ef9a9a',a)+bang(x0+a*k*(1-u),150,b*k,'#90caf9',b);
   s+=LN(x0+(a+b)*k,50,x0+(a+b)*k,200,'#2e7d32',1.5,'5 4')+TX(310,236,a+' + '+b+' = '+b+' + '+a+' = '+(a+b),{c:22,d:1,m:'#1b5e20'})+TX(310,270,'Khi đổi chỗ các số hạng trong một tổng thì tổng không thay đổi.',{c:14,m:'#37474f'})}
  else{const g=8*u;s+=TX(20,50,'(a + b) + c',{c:14,d:1,a:'start'})+RC(x0-4,56,(a+b)*k+8,42,'none','#c62828',8,2)+bang(x0,60,a*k,'#ef9a9a',a)+bang(x0+a*k,60,b*k,'#90caf9',b)+bang(x0+(a+b)*k+g,60,c*k,'#a5d6a7',c);
   s+=TX(20,140,'a + (b + c)',{c:14,d:1,a:'start'})+(u>0.5?RC(x0+a*k+g-4,146,(b+c)*k+8,42,'none','#1565c0',8,2):'')+bang(x0,150,a*k,'#ef9a9a',a)+bang(x0+a*k+g,150,b*k,'#90caf9',b)+bang(x0+(a+b)*k+g,150,c*k,'#a5d6a7',c);
   s+=TX(310,236,'('+a+' + '+b+') + '+c+' = '+a+' + ('+b+' + '+c+') = '+tot,{c:20,d:1,m:'#1b5e20'})+TX(310,270,'Khi cộng một tổng hai số với số thứ ba, ta có thể cộng số thứ nhất với tổng hai số còn lại.',{c:12.5,m:'#37474f'});
   if((a+c)%100===0)s+=TX(310,300,'Tính thuận tiện: '+a+' + '+b+' + '+c+' = ('+a+' + '+c+') + '+b+' = '+(a+c)+' + '+b+' = '+tot,{c:13,d:1,m:'#e65100'})}return s},
 so:v=>v.t===1?[['a + b',String(v.a+v.b)],['b + a',String(v.a+v.b)]]:[['(a + b) + c',String(v.a+v.b+v.c)],['a + (b + c)',String(v.a+v.b+v.c)]]});

/* Bài 27 – Hai đường thẳng vuông góc */
T({id:'m2toan_4_vuonggoc',lop:[4],bai:'Bài 27',ten:'Hai đường thẳng vuông góc – kiểm tra bằng ê ke',mota:'Đường thẳng AB nằm ngang; kéo thanh trượt (hoặc kéo điểm D) để quay đường thẳng CD quanh điểm O. Khi góc tạo thành bằng 90°, ê ke khớp góc: AB vuông góc với CD, bốn góc đỉnh O đều là góc vuông.',kt:[620,340],
 gv:gv('Nhận biết hai đường thẳng vuông góc; kiểm tra bằng ê ke.',['Hai đường thẳng cắt nhau tạo thành mấy góc?','Khi nào bốn góc đều là góc vuông?','Dùng dụng cụ gì để kiểm tra góc vuông?','Kể hình ảnh hai đường thẳng vuông góc trong thực tế.'],['Bước 1: Quay CD đến 60°, HS nhận xét bốn góc.','Bước 2: Quay đến 90°, ê ke xuất hiện – kết luận vuông góc.','Bước 3: HS dùng ê ke kiểm tra mép bàn, mép vở.','Bước 4: Vẽ hai đường thẳng vuông góc trong vở.'],['Hai cạnh kề nhau của hình chữ nhật có vuông góc không? (có)','Kí hiệu AB vuông góc với CD? (AB ⊥ CD)']),
 tham:{g:{min:10,max:170,buoc:5,mac:60,ten:'Góc',dv:'°'}},
 diem:[{id:'D',vitri:v=>[260+130*Math.cos(v.g*Math.PI/180),170-130*Math.sin(v.g*Math.PI/180)],keo:(v,st,x,y)=>{let g=Math.atan2(170-y,x-260)*180/Math.PI;v.g=Math.max(10,Math.min(170,Math.round(g/5)*5))}}],
 ve:v=>{const O=[260,170],r=v.g*Math.PI/180,L=150,c=Math.cos(r),s_=Math.sin(r),vg=v.g===90;let s='';
  s+=LN(40,170,480,170,'#1565c0',3)+TX(48,160,'A',{c:16,d:1})+TX(470,160,'B',{c:16,d:1});s+=LN(O[0]-L*c,O[1]+L*s_,O[0]+L*c,O[1]-L*s_,vg?'#2e7d32':'#c62828',3)+TX(O[0]+L*c+8,O[1]-L*s_,'D',{c:16,d:1,a:'start'})+TX(O[0]-L*c-14,O[1]+L*s_+6,'C',{c:16,d:1});
  const ar=(a1,a2,rr,m)=>{const p1=[O[0]+rr*Math.cos(a1),O[1]-rr*Math.sin(a1)],p2=[O[0]+rr*Math.cos(a2),O[1]-rr*Math.sin(a2)];return `<path d="M${N(p1[0])} ${N(p1[1])} A${rr} ${rr} 0 0 0 ${N(p2[0])} ${N(p2[1])}" fill="none" stroke="${m}" stroke-width="2"/>`};
  if(vg){s+=`<path d="M${O[0]+16} ${O[1]} L${O[0]+16} ${O[1]-16} L${O[0]} ${O[1]-16}" fill="none" stroke="#2e7d32" stroke-width="2"/>`+PG([[O[0],O[1]],[O[0]+90,O[1]],[O[0],O[1]-90]],'rgba(255,193,7,.35)','#f57f17',2)+TX(O[0]+30,O[1]-24,'ê ke',{c:12,d:1,m:'#e65100'})}
  else s+=ar(0,r,30,'#e65100')+TX(O[0]+44*Math.cos(r/2),O[1]-44*Math.sin(r/2)+4,v.g+'°',{c:13,d:1,m:'#e65100'})+ar(r,Math.PI,22,'#6a1b9a')+TX(O[0]+40*Math.cos((r+Math.PI)/2),O[1]-40*Math.sin((r+Math.PI)/2)+4,(180-v.g)+'°',{c:13,d:1,m:'#6a1b9a'});
  s+=CI(O[0],O[1],4,'#263238','#263238')+TX(O[0]+8,O[1]+18,'O',{c:15,d:1,a:'start'});
  s+=RC(490,30,120,280,vg?'#e8f5e9':'#fff3e0',vg?'#66bb6a':'#ffb74d',10,1.2)+TX(550,70,'Góc DOB',{c:13})+TX(550,96,v.g+'°',{c:22,d:1,m:vg?'#2e7d32':'#e65100'})+TX(550,150,vg?'AB ⊥ CD':'Chưa vuông góc',{c:vg?20:13,d:1,m:vg?'#2e7d32':'#e65100'})+TX(550,190,vg?'4 góc vuông':(v.g<90?'2 góc nhọn,':'2 góc tù,'),{c:13})+TX(550,210,vg?'chung đỉnh O':(v.g<90?'2 góc tù':'2 góc nhọn'),{c:13});return s},
 so:v=>[['Góc tạo thành',v.g+'° và '+(180-v.g)+'°'],['Kết luận',v.g===90?'AB vuông góc với CD':'không vuông góc']]});

/* Bài 29 – Hai đường thẳng song song */
T({id:'m2toan_4_songsong',lop:[4],bai:'Bài 29',ten:'Hai đường thẳng song song – không bao giờ cắt nhau',mota:'Kéo thanh trượt để đổi độ nghiêng của đường thẳng CD. Nếu kéo dài mãi hai đường thẳng AB và CD mà chúng không cắt nhau thì AB song song với CD; khoảng cách giữa chúng ở mọi chỗ đều bằng nhau.',kt:[620,330],
 gv:gv('Nhận biết hai đường thẳng song song; liên hệ với hai cạnh đối của hình chữ nhật.',['Hai đường thẳng này có cắt nhau không? Cắt ở đâu?','Khi nào chúng không bao giờ cắt nhau?','Đo khoảng cách ở hai chỗ khác nhau, có bằng nhau không?','Kể hình ảnh hai đường thẳng song song trong thực tế.'],['Bước 1: Đặt độ nghiêng khác 0, HS thấy hai đường cắt nhau (điểm M).','Bước 2: Đưa độ nghiêng về 0 – hai đường song song.','Bước 3: So sánh hai đoạn khoảng cách màu cam.','Bước 4: Liên hệ hình chữ nhật: AB // CD.'],['Hai cạnh đối diện của hình chữ nhật có song song không? (có)','Kí hiệu AB song song với CD? (AB // CD)']),
 tham:{k:{min:-12,max:12,buoc:1,mac:6,ten:'Độ nghiêng CD'},h:{min:1.5,max:3.75,buoc:0.25,mac:3,ten:'Khoảng cách AB–CD',dv:'cm'}},
 ve:v=>{const yA=80,m=v.k/100,H=v.h*40,yC=x=>yA+H+m*(x-310);let s='';s+=LN(10,yA,610,yA,'#1565c0',3)+TX(30,yA-10,'A',{c:16,d:1})+TX(590,yA-10,'B',{c:16,d:1});
  s+=LN(10,yC(10),610,yC(610),v.k===0?'#2e7d32':'#c62828',3)+TX(30,yC(30)-10,'C',{c:16,d:1})+TX(590,yC(590)-10,'D',{c:16,d:1});
  [150,470].forEach(x=>s+=LN(x,yA,x,yC(x),'#ef6c00',2,'5 4')+TX(x+6,(yA+yC(x))/2,TP((yC(x)-yA)/40,1)+' cm',{c:12,d:1,a:'start',m:'#ef6c00'}));
  let kl;if(v.k===0)kl='AB // CD: hai đường thẳng không cắt nhau, khoảng cách luôn bằng '+TP(v.h,2)+' cm';else{const xm=310-H/m;kl='AB và CD không song song: kéo dài về phía mũi tên đỏ, chúng sẽ cắt nhau'+(xm>=10&&xm<=610?' tại M':'');if(xm>=10&&xm<=610)s+=CI(xm,yA,6,'#c62828','#fff',2)+TX(xm,yA-14,'M',{c:14,d:1,m:'#c62828'});else s+=MUI(xm<10?60:560,(yA+yC(xm<10?60:560))/2,xm<10?20:600,(yA+yC(xm<10?20:600))/2,'#c62828',2)}
  s+=RC(20,272,580,46,v.k===0?'#e8f5e9':'#fff3e0',v.k===0?'#66bb6a':'#ffb74d',10,1.2)+TX(310,300,kl,{c:14,d:1,m:v.k===0?'#1b5e20':'#bf360c'});return s},
 so:v=>[['Kết luận',v.k===0?'AB song song với CD':'AB cắt CD']]});

/* Bài 31 – Hình bình hành, hình thoi */
T({id:'m2toan_4_hbh',lop:[4],bai:'Bài 31',ten:'Hình bình hành, hình thoi: cạnh đối song song và bằng nhau',mota:'Chọn hình (1: hình bình hành, 2: hình thoi), đổi độ dài cạnh và độ nghiêng. Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau; hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau.',kt:[620,330],
 gv:gv('Nhận biết hình bình hành, hình thoi và một số đặc điểm của chúng.',['Hình bình hành có mấy cặp cạnh song song?','Các cạnh đối diện có bằng nhau không?','Hình thoi khác hình bình hành ở điểm nào?','Khi độ nghiêng bằng 90°, hình bình hành trở thành hình gì?'],['Bước 1: Chọn hình bình hành, đổi độ nghiêng – nhận xét cạnh đối.','Bước 2: Chọn hình thoi – quan sát 4 cạnh bằng nhau.','Bước 3: Đặt góc 90° để thấy hình chữ nhật, hình vuông.','Bước 4: Tìm hình bình hành, hình thoi trong thực tế.'],['Hình thoi có mấy cạnh bằng nhau? (4)','Hình bình hành có cạnh 5 cm và 3 cm, chu vi? (16 cm)']),
 tham:{h:{min:1,max:2,buoc:1,mac:1,ten:'Hình (1–2)'},a:{min:3,max:9,buoc:1,mac:7,ten:'Cạnh đáy a',dv:'cm'},b:{min:2,max:7,buoc:1,mac:4,ten:'Cạnh bên b',dv:'cm'},g:{min:40,max:90,buoc:5,mac:60,ten:'Góc',dv:'°'}},
 ve:v=>{const a=v.a,b=v.h===2?v.a:v.b,k=Math.min(34,260/(a+b*Math.cos(v.g*Math.PI/180)),200/(b||1)),r=v.g*Math.PI/180,A=[40,260],B=[40+a*k,260],D=[40+b*k*Math.cos(r),260-b*k*Math.sin(r)],C=[B[0]+D[0]-40,D[1]];let s='';
  s+=PG([A,B,C,D],'rgba(255,183,77,.25)','#e65100',3);const mk=(P,Q,n)=>{const m=[(P[0]+Q[0])/2,(P[1]+Q[1])/2],d=[Q[0]-P[0],Q[1]-P[1]],L=Math.hypot(d[0],d[1]),nx=-d[1]/L*6,ny=d[0]/L*6,tx=d[0]/L*4,ty=d[1]/L*4;let t='';for(let i=0;i<n;i++){const o=(i-(n-1)/2);t+=LN(m[0]+tx*o-nx,m[1]+ty*o-ny,m[0]+tx*o+nx,m[1]+ty*o+ny,'#263238',2)}return t};
  const n2=v.h===2?1:2;s+=mk(A,B,1)+mk(D,C,1)+mk(B,C,n2)+mk(A,D,n2);
  s+=TX(A[0]-12,A[1]+16,'A',{c:15,d:1})+TX(B[0]+8,B[1]+16,'B',{c:15,d:1})+TX(C[0]+10,C[1]-4,'C',{c:15,d:1})+TX(D[0]-10,D[1]-6,'D',{c:15,d:1});
  s+=TX((A[0]+B[0])/2,A[1]+22,a+' cm',{c:13,m:'#1b5e20',d:1})+TX((A[0]+D[0])/2-24,(A[1]+D[1])/2,b+' cm',{c:13,m:'#1b5e20',d:1});
  if(v.h===2)s+=LN(A[0],A[1],C[0],C[1],'#7e57c2',1.5,'5 4')+LN(B[0],B[1],D[0],D[1],'#7e57c2',1.5,'5 4');
  const ten=v.g===90?(v.h===2?'Hình vuông (hình thoi đặc biệt)':'Hình chữ nhật (hình bình hành đặc biệt)'):(v.h===2?'Hình thoi ABCD':'Hình bình hành ABCD');
  s+=RC(400,20,210,290,'#fff','#cfd8dc',10,1.2)+TX(505,48,ten.split(' (')[0],{c:15,d:1,m:'#e65100'})+(ten.includes('(')?TX(505,68,'('+ten.split(' (')[1],{c:11,m:'#757575'}):'');
  [['AB // DC; AD // BC','#1565c0'],['AB = DC = '+a+' cm','#263238'],['AD = BC = '+b+' cm','#263238'],[v.h===2?'Bốn cạnh bằng nhau':'Cạnh đối bằng nhau','#c62828'],['Chu vi: ('+a+' + '+b+') × 2 = '+2*(a+b)+' cm','#2e7d32']].forEach((z,i)=>s+=TX(414,104+i*28,z[0],{c:13,a:'start',m:z[1],d:i===3}));
  if(v.h===2)s+=TX(414,256,'Hai đường chéo (nét đứt) vuông',{c:11.5,a:'start',m:'#7e57c2'})+TX(414,272,'góc với nhau',{c:11.5,a:'start',m:'#7e57c2'});return s},
 so:v=>{const b=v.h===2?v.a:v.b;return [['Hình',v.h===2?'hình thoi':'hình bình hành'],['Chu vi',2*(v.a+b)+' cm']]}});

cotNhan({id:'m2toan_4_nhan1cs',lop:4,bai:'Bài 38',a:[1000,999999,241324],b:3,ten:'Nhân với số có một chữ số (số có nhiều chữ số) – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: nhân lần lượt từ hàng đơn vị đến hàng cao nhất, cộng thêm số nhớ của hàng trước.',
 gv:gv('Thực hiện phép nhân số có nhiều chữ số với số có một chữ số.',['Có mấy lượt nhân?','Lượt nào có nhớ, nhớ mấy?','Tích có mấy chữ số?','Kiểm tra lại bằng phép tính nào?'],['Bước 1: Đặt tính 241 324 × 3.','Bước 2: Bấm “Bước tiếp” từng hàng.','Bước 3: Luyện các phép có nhớ nhiều lượt.','Bước 4: Thử lại bằng phép chia.'],['241 324 × 3 = ? (723 972)','136 204 × 4 = ? (544 816)'])});
cotChia({id:'m2toan_4_chia1cs',lop:4,bai:'Bài 39',a:[1000,999999,128472],b:[2,9,6],ten:'Chia cho số có một chữ số (số có nhiều chữ số) – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: chia lần lượt từ trái sang phải; mỗi lượt chia – nhân – trừ – hạ. Số dư luôn bé hơn số chia.',
 gv:gv('Thực hiện phép chia số có nhiều chữ số cho số có một chữ số.',['Lượt đầu lấy mấy chữ số?','Có lượt nào thương bằng 0 không?','Số dư cuối cùng là bao nhiêu?','Thử lại thế nào?'],['Bước 1: Đặt tính 128 472 : 6.','Bước 2: Bấm “Bước tiếp”, HS nói “chia – nhân – trừ – hạ”.','Bước 3: Luyện thêm phép chia có dư.','Bước 4: Thử lại bằng phép nhân.'],['128 472 : 6 = ? (21 412)','230 859 : 5 = ? (46 171 dư 4)'])});

/* Bài 40 – Tính chất giao hoán, kết hợp của phép nhân */
T({id:'m2toan_4_tcnhan',lop:[4],bai:'Bài 40',ten:'Tính chất giao hoán và kết hợp của phép nhân (khối lập phương)',mota:'Chọn tính chất (1: giao hoán – xoay mảng chấm; 2: kết hợp – đếm khối lập phương theo hai cách). a × b = b × a; (a × b) × c = a × (b × c).',kt:[620,330],hoatHinh:true,
 gv:gv('Nhận biết, vận dụng tính chất giao hoán, kết hợp của phép nhân để tính thuận tiện.',['Xoay mảng chấm, số chấm có thay đổi không?','Đếm khối lập phương theo từng lớp được phép tính nào?','Đếm theo từng cột đứng được phép tính nào?','Tính nhanh 5 × 7 × 2 thế nào?'],['Bước 1: Tính chất 1, bấm ▶ Chạy để xoay mảng.','Bước 2: Tính chất 2: đếm theo lớp (a × b) × c.','Bước 3: Đếm theo hàng dọc a × (b × c) – so sánh.','Bước 4: Vận dụng tính nhanh.'],['25 × 7 × 4 = ? (700)','a × 1 = ? (a)']),
 tham:{t:{min:1,max:2,buoc:1,mac:2,ten:'Tính chất (1–2)'},a:{min:2,max:6,buoc:1,mac:4,ten:'a'},b:{min:2,max:5,buoc:1,mac:3,ten:'b'},c:{min:2,max:4,buoc:1,mac:2,ten:'c'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=v.a,b=v.b,c=v.c;let s='';
  if(v.t===1){const u0=Math.min(1,st.tg/1.2),ang=u0*90,cx=180,cy=160,cs=28;s+=`<g transform="rotate(${N(ang)} ${cx} ${cy})">`;for(let i=0;i<b;i++)for(let j=0;j<a;j++)s+=V.cham(cx+(j-(a-1)/2)*cs,cy+(i-(b-1)/2)*cs,10,MAU[i%10]);s+='</g>';
   s+=TX(180,300,u0<1?b+' hàng × '+a+' chấm':a+' hàng × '+b+' chấm',{c:14,m:'#546e7a'})+TX(470,120,a+' × '+b+' = '+b+' × '+a,{c:26,d:1,m:'#1b5e20'})+TX(470,160,'= '+a*b,{c:26,d:1,m:'#c62828'})+TX(470,210,'Đổi chỗ các thừa số,',{c:14})+TX(470,230,'tích không thay đổi.',{c:14})}
  else{const e=24,dx=12,dy=8,ox=60,oy=250;const cube=(x,y,f)=>PG([[x,y],[x+e,y],[x+e,y-e],[x,y-e]],f,'#37474f',1)+PG([[x,y-e],[x+e,y-e],[x+e+dx,y-e-dy],[x+dx,y-e-dy]],'#fff59d','#37474f',1)+PG([[x+e,y],[x+e+dx,y-dy],[x+e+dx,y-e-dy],[x+e,y-e]],'#ffcc80','#37474f',1);
   const hl=Math.floor(st.tg/1.2)%2===0;for(let z=b-1;z>=0;z--)for(let h=0;h<c;h++)for(let i=0;i<a;i++){const x=ox+i*e+z*dx,y=oy-h*e-z*dy;s+=cube(x,y,hl?MAU[h%10]:MAU[(z*c+h)%10])}
   s+=TX(170,284,hl?'Cách 1: mỗi lớp có '+a+' × '+b+' khối, có '+c+' lớp':'Cách 2: có '+b+' × '+c+' hàng, mỗi hàng '+a+' khối',{c:13,d:1,m:hl?'#1565c0':'#c62828'})+TX(170,304,'(bấm ▶ Chạy để đổi cách đếm)',{c:11,m:'#757575'});
   s+=TX(470,90,'('+a+' × '+b+') × '+c+' = '+a*b+' × '+c+' = '+a*b*c,{c:17,d:1,m:'#1565c0'})+TX(470,130,a+' × ('+b+' × '+c+') = '+a+' × '+b*c+' = '+a*b*c,{c:17,d:1,m:'#c62828'})+TX(470,180,'(a × b) × c = a × (b × c)',{c:17,d:1,m:'#1b5e20'})+TX(470,220,'Số khối lập phương: '+a*b*c,{c:14})}
  return s},
 so:v=>v.t===1?[['a × b',String(v.a*v.b)]]:[['Số khối',String(v.a*v.b*v.c)]]});

/* Bài 41 – Nhân, chia với 10, 100, 1000 */
T({id:'m2toan_4_nhan10',lop:[4],bai:'Bài 41',ten:'Nhân, chia với 10, 100, 1000: dịch chữ số trên bảng hàng',mota:'Chọn số, phép tính (1: nhân, 2: chia) và số 10, 100 hay 1000. Bấm Chạy: các chữ số dịch sang trái (nhân) và thêm chữ số 0 vào bên phải, hoặc dịch sang phải (chia số tròn chục, tròn trăm, tròn nghìn) và bớt chữ số 0.',kt:[620,300],hoatHinh:true,
 gv:gv('Nhân, chia nhẩm một số tự nhiên với (cho) 10, 100, 1000.',['Nhân với 10, mỗi chữ số dịch đi mấy hàng?','Viết thêm mấy chữ số 0 vào bên phải?','Chia số tròn trăm cho 100, ta bỏ mấy chữ số 0?','Vì sao 47 : 10 không chia hết?'],['Bước 1: Chọn 47 × 10, bấm ▶ Chạy.','Bước 2: Đổi sang × 100, × 1000, HS rút ra quy tắc.','Bước 3: Chọn phép chia với số tròn chục/trăm/nghìn.','Bước 4: Tính nhẩm nhanh.'],['56 × 100 = ? (5600)','9000 : 10 = ? (900)']),
 tham:{x:{min:1,max:999,buoc:1,mac:47,ten:'Số'},p:{min:1,max:2,buoc:1,mac:1,ten:'Phép (1 nhân, 2 chia)'},m:{min:1,max:3,buoc:1,mac:2,ten:'Mũ (1:10, 2:100, 3:1000)'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const M=Math.pow(10,v.m),nhan=v.p===1,x=nhan?v.x:v.x*M,kq=nhan?x*M:v.x,S1=String(x),u=Math.min(1,st.tg/1.2),cw=54,ncol=8,x0=50;let s='';
  const H=['Đ.vị','Chục','Trăm','Nghìn','Ch.ng','Tr.ng','Triệu','Ch.tr'];for(let i=0;i<ncol;i++){const X=x0+(ncol-1-i)*cw;s+=RC(X,30,cw,28,'#eceff1','#90a4ae',0,1)+TX(X+cw/2,49,H[i],{c:11})+RC(X,58,cw,52,'#fff','#90a4ae',0,1)+RC(X,130,cw,52,'#fff','#90a4ae',0,1)}
  for(let j=0;j<S1.length;j++){const pos=S1.length-1-j,X=x0+(ncol-1-pos)*cw+cw/2;s+=TX(X,96,S1[j],{c:28,d:1});const p2=nhan?pos+v.m:pos-v.m;const X2=x0+(ncol-1-p2)*cw+cw/2;if(p2>=0)s+=TX(X+(X2-X)*u,96+72*u,S1[j],{c:28,d:1,m:'#c62828'})}
  if(nhan&&u>=1)for(let i=0;i<v.m;i++)s+=TX(x0+(ncol-1-i)*cw+cw/2,168,'0',{c:28,d:1,m:'#2e7d32'});
  s+=TX(x0-6,96,'',{})+TX(310,222,NS(x)+(nhan?' × ':' : ')+NS(M)+' = '+(u>=1?NS(kq):'?'),{c:26,d:1,m:'#1b5e20'})+TX(310,262,nhan?'Nhân với '+NS(M)+': viết thêm '+v.m+' chữ số 0 vào bên phải.':'Chia số tròn '+['chục','trăm','nghìn'][v.m-1]+' cho '+NS(M)+': bỏ bớt '+v.m+' chữ số 0 ở bên phải.',{c:15,m:'#37474f'});
  if(!nhan)s+=TX(310,288,'(Số bị chia được chọn là '+NS(x)+' để phép chia hết)',{c:12,m:'#757575'});return s},
 so:v=>{const M=Math.pow(10,v.m);return v.p===1?[['Phép nhân',NS(v.x)+' × '+NS(M)+' = '+NS(v.x*M)]]:[['Phép chia',NS(v.x*M)+' : '+NS(M)+' = '+NS(v.x)]]}});

/* Bài 42 – Tính chất phân phối của phép nhân đối với phép cộng */
T({id:'m2toan_4_phanphoi',lop:[4],bai:'Bài 42',ten:'Nhân một số với một tổng: diện tích hình chữ nhật ghép',mota:'Hình chữ nhật chiều rộng a, chiều dài (b + c) được chia thành hai hình chữ nhật nhỏ. Diện tích cả hình bằng tổng diện tích hai hình nhỏ: a × (b + c) = a × b + a × c.',kt:[620,330],hoatHinh:true,
 gv:gv('Nhận biết tính chất nhân một số với một tổng (hiệu); vận dụng tính thuận tiện.',['Diện tích cả hình tính thế nào?','Diện tích từng phần tính thế nào?','So sánh hai cách tính.','Tính nhanh 36 × 11 thế nào?'],['Bước 1: Đặt a = 4, b = 6, c = 3 – HS tính hai cách.','Bước 2: Bấm ▶ Chạy để tách hình.','Bước 3: Phát biểu tính chất.','Bước 4: Vận dụng: 27 × 11 = 27 × 10 + 27 × 1.'],['5 × (7 + 3) = 5 × 7 + 5 × … (3)','36 × 11 = ? (396)']),
 tham:{a:{min:2,max:8,buoc:1,mac:4,ten:'a'},b:{min:1,max:10,buoc:1,mac:6,ten:'b'},c:{min:1,max:8,buoc:1,mac:3,ten:'c'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=v.a,b=v.b,c=v.c,k=Math.min(26,420/(b+c+1),140/a),u=Math.min(1,st.tg/1),g=24*u,x0=40,y0=40;let s='';
  const luoi=(x,y,w,h,f,m)=>{let t=RC(x,y,w*k,h*k,f,m,0,2);for(let i=1;i<w;i++)t+=LN(x+i*k,y,x+i*k,y+h*k,'rgba(0,0,0,.15)',1);for(let j=1;j<h;j++)t+=LN(x,y+j*k,x+w*k,y+j*k,'rgba(0,0,0,.15)',1);return t};
  s+=luoi(x0,y0,b,a,'#bbdefb','#1565c0')+luoi(x0+b*k+g,y0,c,a,'#ffcdd2','#c62828');s+=TX(x0+b*k/2,y0-8,'b = '+b,{c:13,d:1,m:'#1565c0'})+TX(x0+b*k+g+c*k/2,y0-8,'c = '+c,{c:13,d:1,m:'#c62828'})+TX(x0-8,y0+a*k/2+4,'a = '+a,{c:13,d:1,a:'end'});
  if(u<0.05)s+=NGOAC(x0,x0+(b+c)*k,y0+a*k+6,24,'b + c = '+(b+c),{duoi:1,c:13});
  const yy=y0+a*k+56;s+=TX(310,yy,a+' × ('+b+' + '+c+') = '+a+' × '+(b+c)+' = '+a*(b+c),{c:19,d:1,m:'#4a148c'})+TX(310,yy+30,a+' × '+b+' + '+a+' × '+c+' = '+a*b+' + '+a*c+' = '+(a*b+a*c),{c:19,d:1,m:'#1b5e20'})+TX(310,yy+60,'a × (b + c) = a × b + a × c',{c:17,d:1,m:'#c62828'});return s},
 so:v=>[['a × (b + c)',String(v.a*(v.b+v.c))],['a × b + a × c',String(v.a*v.b+v.a*v.c)]]});

/* Bài 43 – Nhân với số có hai chữ số (tích riêng) */
T({id:'m2toan_4_nhan2cs',lop:[4],bai:'Bài 43',ten:'Nhân với số có hai chữ số: tích riêng thứ nhất, thứ hai',mota:'Bấm Bước tiếp hoặc Chạy: (1) nhân thừa số thứ nhất với chữ số hàng đơn vị được tích riêng thứ nhất; (2) nhân với chữ số hàng chục được tích riêng thứ hai, viết lùi sang trái một cột; (3) cộng hai tích riêng.',kt:[620,360],hoatHinh:true,
 gv:gv('Thực hiện phép nhân với số có hai chữ số; hiểu vì sao tích riêng thứ hai viết lùi sang trái một cột.',['Tích riêng thứ nhất là tích của những số nào?','Tích riêng thứ hai thực chất là nhân với bao nhiêu?','Vì sao viết lùi sang trái một cột?','Cộng hai tích riêng thế nào?'],['Bước 1: HS đặt tính 36 × 23.','Bước 2: Bấm “Bước tiếp” – tích riêng thứ nhất 36 × 3.','Bước 3: Tích riêng thứ hai 36 × 2 (chục) = 72 chục, viết lùi.','Bước 4: Cộng hai tích riêng, đối chiếu với 36 × 20 + 36 × 3.'],['36 × 23 = ? (828)','125 × 14 = ? (1750)']),
 tham:{a:{min:10,max:999,buoc:1,mac:36,ten:'Thừa số 1'},b:{min:11,max:99,buoc:1,mac:23,ten:'Thừa số 2'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 nut:[{ten:'Bước tiếp ▸',lam:(v,st)=>{st.tg=(Math.floor(st.tg/1.2)+1)*1.2}},{ten:'Làm lại',lam:(v,st)=>{st.tg=0}},{ten:'Số khác',lam:(v,st)=>{v.a=R(10,999);v.b=R(11,99);st.tg=0}}],
 ve:(v,st)=>{const a=v.a,b=v.b,du=b%10,ch=Math.floor(b/10),t1=a*du,t2=a*ch,kq=a*b,k=Math.min(4,Math.floor(st.tg/1.2)),cw=34,xr=330;let s='';
  const viet=(str,y,m,lui)=>{let t='';for(let i=0;i<str.length;i++)t+=TX(xr-(str.length-1-i+(lui||0))*cw,y,str[i],{c:28,d:1,m,mono:1});return t};
  s+=viet(String(a),60)+viet(String(b),100,'#1565c0')+TX(xr-6*cw,84,'×',{c:28,d:1,m:'#c62828'})+LN(xr-6*cw,114,xr+cw/2,114,'#263238',2);
  if(k>=1)s+=viet(String(t1),150,'#2e7d32');if(k>=2)s+=viet(String(t2),190,'#6a1b9a',1)+RC(xr-cw/2+2,166,cw-4,32,'none','#bdbdbd',4,1.2)+TX(xr,190,'',{})+TX(xr-6*cw,174,'+',{c:28,d:1,m:'#c62828'});
  if(k>=3)s+=LN(xr-6*cw,204,xr+cw/2,204,'#263238',2)+viet(String(kq),240,'#c62828');
  s+=RC(400,30,210,300,'#e8f5e9','#a5d6a7',10,1.2)+TX(505,54,'Cách làm',{c:14,d:1,m:'#2e7d32'});
  const L=[k>=1?'• '+a+' × '+du+' = '+t1+' (tích riêng thứ nhất)':'• Đặt tính thẳng cột.',k>=2?'• '+a+' × '+ch+' = '+t2+' (tích riêng thứ hai), viết lùi sang trái một cột vì đó là '+t2+' chục = '+t2*10+'.':'',k>=3?'• Cộng: '+t1+' + '+t2*10+' = '+kq+'.':'',k>=3?'Vậy '+a+' × '+b+' = '+kq+'.':''].filter(x=>x);let yy=80;
  L.forEach(l=>{const w=l.split(' ');let cur='';const out=[];w.forEach(x=>{if((cur+' '+x).trim().length>28){out.push(cur);cur=x}else cur=(cur+' '+x).trim()});out.push(cur);out.forEach(z=>{s+=TX(410,yy,z,{c:12.5,a:'start'});yy+=17});yy+=4});
  s+=TX(200,300,k>=3?a+' × '+b+' = '+a+' × '+ch*10+' + '+a+' × '+du+' = '+kq:'',{c:14,m:'#37474f'});return s},
 so:v=>[['Tích riêng 1',String(v.a*(v.b%10))],['Tích riêng 2',String(v.a*Math.floor(v.b/10))+' (chục)'],['Tích',String(v.a*v.b)]]});

cotChia({id:'m2toan_4_chia2cs',lop:4,bai:'Bài 44',a:[100,99999,1035],b:[11,99,45],ten:'Chia cho số có hai chữ số – đặt tính, ước lượng thương',mota:'Bấm Bước tiếp hoặc Chạy: lấy số chữ số đầu đủ lớn hơn số chia để chia; ước lượng thương (ví dụ 103 : 45 ≈ 10 : 4 được 2), rồi nhân, trừ và hạ chữ số tiếp theo.',
 gv:gv('Thực hiện phép chia cho số có hai chữ số; biết ước lượng thương.',['Lượt đầu lấy mấy chữ số của số bị chia?','Ước lượng thương thế nào cho nhanh?','Nếu tích lớn hơn số bị chia từng phần thì sửa thế nào?','Số dư phải thế nào so với số chia?'],['Bước 1: Đặt tính 1035 : 45.','Bước 2: Ước lượng 103 : 45 ≈ 10 : 4 → 2; bấm “Bước tiếp”.','Bước 3: Lượt hai 135 : 45 ≈ 13 : 4 → 3.','Bước 4: Luyện thêm, thử lại bằng phép nhân.'],['1035 : 45 = ? (23)','7140 : 34 = ? (210)'])});

/* Bài 49 – Dãy số liệu thống kê */
T({id:'m2toan_4_daysolieu',lop:[4],bai:'Bài 49',ten:'Dãy số liệu: chiều cao của các bạn trong nhóm',mota:'Bấm “Số liệu khác” để có dãy số liệu chiều cao (cm) của 8 bạn. Bấm Chạy để sắp xếp từ thấp đến cao. Đọc dãy số liệu: có bao nhiêu số, số thứ mấy là bao nhiêu, số lớn nhất, bé nhất, chênh lệch.',kt:[620,330],hoatHinh:true,
 gv:gv('Làm quen với dãy số liệu thống kê; đọc, sắp xếp, nêu nhận xét đơn giản.',['Dãy số liệu có bao nhiêu số?','Số thứ ba trong dãy là bao nhiêu?','Bạn cao nhất cao bao nhiêu? Bạn thấp nhất?','Hai bạn này chênh lệch bao nhiêu xăng-ti-mét?'],['Bước 1: HS đọc dãy số liệu ban đầu.','Bước 2: Bấm ▶ Chạy để sắp xếp, nhận xét.','Bước 3: Trả lời câu hỏi trong bảng bên dưới.','Bước 4: Thu thập chiều cao của nhóm em, lập dãy số liệu.'],['Dãy 132, 128, 140, 135 có mấy số? (4)','Số lớn nhất trong dãy trên? (140)']),
 trangthai:()=>({d:[132,128,140,135,126,138,131,129],tg:0}),buoc:(v,st,dt)=>{st.tg+=dt},nut:[{ten:'Số liệu khác',lam:(v,st)=>{st.d=[...Array(8)].map(()=>R(120,150));st.tg=0}}],
 ve:(v,st)=>{const d=st.d,sx=d.map((x,i)=>[x,i]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]),u0=Math.min(1,st.tg/1.2),u=u0*u0*(3-2*u0),mx=Math.max(...d),mn=Math.min(...d);let s='';
  d.forEach((h,i)=>{const r=sx.findIndex(p=>p[1]===i),x=50+(i+(r-i)*u)*66,H=(h-100)*3.4,y=200;const f=h===mx?'#ef5350':h===mn?'#42a5f5':'#ffb74d';s+=CI(x,y-H-12,10,'#ffe0b2','#8d6e63',1.2)+RC(x-10,y-H,20,H,f,'#5d4037',6,1.2)+TX(x,y+18,h+'',{c:13,d:1})});
  s+=LN(20,200,600,200,'#5d4037',2)+TX(20,236,(u>=1?'Đã sắp xếp: ':'Dãy số liệu: ')+(u>=1?sx.map(p=>p[0]):d).join('; ')+' (cm)',{c:13.5,a:'start',m:'#37474f'});
  s+=RC(20,250,580,72,'#f3e5f5','#ce93d8',10,1.2)+TX(34,274,'Có '+d.length+' số liệu. Số thứ ba (dãy ban đầu): '+d[2]+' cm.',{c:13,a:'start'})+TX(34,296,'Cao nhất: '+mx+' cm; thấp nhất: '+mn+' cm; chênh lệch: '+(mx-mn)+' cm.',{c:13,a:'start',d:1,m:'#4a148c'})+TX(34,316,'Trung bình cộng: '+(()=>{const t=d.reduce((a,b)=>a+b,0)/d.length;return (Math.abs(t*10-Math.round(t*10))>1e-9?'≈ ':'')+TP(t,1)})()+' cm',{c:12,a:'start',m:'#757575'});return s},
 so:(v,st)=>[['Số các số liệu',String(st.d.length)],['Lớn nhất',Math.max(...st.d)+' cm'],['Bé nhất',Math.min(...st.d)+' cm']]});

/* Bài 54 – Phân số và phép chia số tự nhiên */
T({id:'m2toan_4_pschia',lop:[4],bai:'Bài 54',ten:'Phân số và phép chia: chia đều a cái bánh cho b bạn',mota:'Chọn số bánh a và số bạn b. Bấm Chạy: mỗi cái bánh được cắt thành b phần bằng nhau; mỗi bạn nhận một phần từ mỗi cái bánh, tất cả là a phần, tức a/b cái bánh. Thương của a : b có thể viết thành phân số a/b.',kt:[620,330],hoatHinh:true,
 gv:gv('Biết thương của phép chia số tự nhiên cho số tự nhiên (khác 0) có thể viết thành phân số.',['3 cái bánh chia đều cho 4 bạn, mỗi bạn được cả cái bánh không?','Mỗi cái bánh được cắt thành mấy phần?','Mỗi bạn nhận được mấy phần? Viết thành phân số nào?','Khi nào phân số lớn hơn 1?'],['Bước 1: Chọn a = 3, b = 4, HS dự đoán.','Bước 2: Bấm ▶ Chạy, đếm phần bánh của bạn thứ nhất.','Bước 3: Viết 3 : 4 = 3/4.','Bước 4: Thử a > b (5 : 4 = 5/4 > 1).'],['7 : 9 viết thành phân số? (7/9)','8 : 4 = 8/4 = ? (2)']),
 tham:{a:{min:1,max:6,buoc:1,mac:3,ten:'Số bánh a'},b:{min:2,max:8,buoc:1,mac:4,ten:'Số bạn b'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=v.a,b=v.b,u=Math.min(1,st.tg/1.2),r=Math.min(40,260/(a*2.2));let s='';
  for(let i=0;i<a;i++){const cx=40+r+i*r*2.3,cy=70;for(let j=0;j<b;j++){const a1=-Math.PI/2+j*2*Math.PI/b,a2=a1+2*Math.PI/b;const off=j===0?u*10:0,mx=Math.cos((a1+a2)/2)*off,my=Math.sin((a1+a2)/2)*off;const p1=[cx+mx+r*Math.cos(a1),cy+my+r*Math.sin(a1)],p2=[cx+mx+r*Math.cos(a2),cy+my+r*Math.sin(a2)];
   s+=`<path d="M${N(cx+mx)} ${N(cy+my)} L${N(p1[0])} ${N(p1[1])} A${N(r)} ${N(r)} 0 ${b===1?1:0} 1 ${N(p2[0])} ${N(p2[1])} Z" fill="${j===0&&u>0?'#ff8a65':'#ffe0b2'}" stroke="#8d6e63" stroke-width="1.3"/>`}}
  s+=TX(20,140,'Mỗi cái bánh cắt thành '+b+' phần bằng nhau; phần tô đậm là của bạn thứ nhất.',{c:13,a:'start',m:'#5d4037'});
  const W=400,x0=110;s+=TX(20,190,'Bạn 1 nhận:',{c:14,a:'start',d:1});
  const wcai=Math.min(240,(W-12)/Math.max(1,Math.ceil(a/b))),xb=x0;let left=a;for(let q=0;q<Math.ceil(a/b);q++){const k=Math.min(b,left);s+=BANG(xb+q*(wcai+12),172,wcai,24,b,u>=1?k:0,'#ff8a65');left-=k}
  s+=TX(xb,214,'(mỗi băng là 1 cái bánh)',{c:11,a:'start',m:'#757575'});
  s+=TX(160,268,a+' : '+b+' =',{c:26,d:1,m:'#37474f'})+(u>=1?PS(240,266,a,b,{c:26,m:'#c62828'})+TX(330,268,'(cái bánh)',{c:15,m:'#37474f'}):'');
  s+=TX(460,268,a>b?'Phân số > 1':a===b?'Phân số = 1':'Phân số < 1',{c:15,d:1,m:'#6a1b9a'});return s},
 so:v=>[['Mỗi bạn được',v.a+'/'+v.b+' cái bánh'],['So với 1',v.a>v.b?'lớn hơn 1':v.a===v.b?'bằng 1':'bé hơn 1']]});

/* Bài 56 – Rút gọn phân số */
T({id:'m2toan_4_rutgon',lop:[4],bai:'Bài 56',ten:'Rút gọn phân số: phần tô màu không đổi',mota:'Chọn tử số và mẫu số. Bấm Chạy hoặc “Chia tiếp”: chia cả tử và mẫu cho cùng một số tự nhiên lớn hơn 1, băng giấy có ít vạch chia hơn nhưng phần tô màu vẫn như cũ. Khi tử và mẫu không cùng chia hết cho số nào lớn hơn 1 thì được phân số tối giản.',kt:[620,320],hoatHinh:true,
 gv:gv('Biết cách rút gọn phân số; nhận biết phân số tối giản.',['Tử số và mẫu số cùng chia hết cho số nào?','Sau khi chia, phần tô màu có thay đổi không?','Khi nào dừng rút gọn?','Phân số tối giản là phân số thế nào?'],['Bước 1: Chọn 12/18, HS tìm số chia chung.','Bước 2: Bấm “Chia tiếp” từng bước, quan sát băng giấy.','Bước 3: Kết luận phân số tối giản 2/3.','Bước 4: Rút gọn bằng cách chia một lần cho số lớn nhất (6).'],['Rút gọn 15/25 (3/5)','4/9 đã tối giản chưa? (rồi)']),
 tham:{t:{min:1,max:24,buoc:1,mac:12,ten:'Tử số'},m:{min:2,max:24,buoc:1,mac:18,ten:'Mẫu số'}},trangthai:()=>({tg:0,k:0}),khiDoi:(v,st)=>{if(v.t>v.m)v.t=v.m;st.tg=0;st.k=0},buoc:(v,st,dt)=>{st.tg+=dt;st.k=Math.floor(st.tg/0.9)},
 nut:[{ten:'Chia tiếp',lam:(v,st)=>{st.k=Math.floor(st.tg/0.9)+1;st.tg=st.k*0.9}},{ten:'Làm lại',lam:(v,st)=>{st.k=0;st.tg=0}}],
 ve:(v,st)=>{const t0=Math.min(v.t,v.m),m0=v.m;const ds=[[t0,m0]];let t=t0,m=m0;for(let g=0;g<10;g++){let p=0;for(const q of [2,3,5,7,11,13]){if(t%q===0&&m%q===0){p=q;break}}if(!p)break;t/=p;m/=p;ds.push([t,m,p])}
  const k=Math.min(ds.length-1,st.k);let s='';const W=520,x0=50;
  for(let i=0;i<=k;i++){const [a,b,p]=ds[i],y=24+i*52;if(y>210)continue;s+=BANG(x0+60,y,W-60,30,b,a,i===k?'#ffb74d':'#ffe0b2',{mong:b>16})+PS(x0+20,y+14,a,b,{c:15,m:i===k?'#c62828':'#37474f'});if(p)s+=TX(x0+W+22,y+20,': '+p,{c:12,d:1,m:'#6a1b9a'})}
  const [a,b]=ds[k],toi=k===ds.length-1;s+=RC(40,246,540,64,toi?'#e8f5e9':'#fff8e1',toi?'#66bb6a':'#ffe082',10,1.2);
  s+=TX(310,272,ds.slice(0,k+1).map(z=>z[0]+'/'+z[1]).join(' = '),{c:18,d:1,m:'#37474f'})+TX(310,298,toi?a+'/'+b+' là phân số tối giản'+(k?' (chia cả tử và mẫu cho '+(t0/a)+')':''):'Tử và mẫu còn cùng chia hết cho '+ds[k+1][2]+' → chia tiếp',{c:14,d:1,m:toi?'#1b5e20':'#e65100'});return s},
 so:v=>{const t=Math.min(v.t,v.m),g=UCLN(t,v.m);return [['Phân số',t+'/'+v.m],['Tối giản',t/g+'/'+v.m/g]]}});

/* Bài 57 – Quy đồng mẫu số */
T({id:'m2toan_4_quydong',lop:[4],bai:'Bài 57',ten:'Quy đồng mẫu số hai phân số trên băng giấy',mota:'Chọn hai phân số. Bấm Chạy: mỗi băng giấy được chia nhỏ thêm cho đến khi hai băng có cùng số phần bằng nhau (mẫu số chung). Phần tô màu không đổi, chỉ cách chia thay đổi.',kt:[620,330],hoatHinh:true,
 gv:gv('Biết quy đồng mẫu số hai phân số trong trường hợp có một mẫu số chia hết cho mẫu số còn lại (YCCĐ lớp 4).',['Hai phân số có cùng mẫu số chưa?','Chọn mẫu số chung thế nào?','Mỗi phần của băng thứ nhất được chia nhỏ thành mấy phần?','Sau khi quy đồng, so sánh hai phân số thế nào?'],['Bước 1: Chọn 2/3 và 5/6 (6 chia hết cho 3).','Bước 2: Bấm ▶ Chạy, quan sát băng 2/3 → 4/6.','Bước 3: Chọn 3/4 và 7/12: mẫu số chung là 12 (12 chia hết cho 4).','Bước 4: Dùng kết quả để so sánh hai phân số.'],['Quy đồng 1/2 và 3/8 (4/8 và 3/8)','Quy đồng 2/5 và 7/10 (4/10 và 7/10)']),
 tham:{a:{min:1,max:9,buoc:1,mac:2,ten:'Tử số 1'},b:{min:2,max:10,buoc:1,mac:3,ten:'Mẫu số 1'},c:{min:1,max:9,buoc:1,mac:5,ten:'Tử số 2'},d:{min:2,max:10,buoc:1,mac:6,ten:'Mẫu số 2'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(v.a>v.b)v.a=v.b;if(v.c>v.d)v.c=v.d;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=Math.min(v.a,v.b),b=v.b,c=Math.min(v.c,v.d),d=v.d,M=b%d===0?b:d%b===0?d:b*d,u=st.tg>=1;const W=440,x0=140;let s='';
  s+=PS(60,70,a,b,{c:20,m:'#c62828'})+BANG(x0,50,W,34,u?M:b,u?a*M/b:a,'#ef9a9a',{mong:M>20});if(u)for(let i=1;i<b;i++)s+=LN(x0+i*W/b,46,x0+i*W/b,88,'#b71c1c',2.5);
  s+=PS(60,160,c,d,{c:20,m:'#1565c0'})+BANG(x0,140,W,34,u?M:d,u?c*M/d:c,'#90caf9',{mong:M>20});if(u)for(let i=1;i<d;i++)s+=LN(x0+i*W/d,136,x0+i*W/d,178,'#0d47a1',2.5);
  s+=TX(310,214,'Mẫu số chung: '+M+(b===d?' (hai phân số đã cùng mẫu số)':b%d===0||d%b===0?' (mẫu số này chia hết cho mẫu số kia)':' (= '+b+' × '+d+'; trường hợp này học ở lớp 5)'),{c:14,d:1,m:'#6a1b9a'});
  if(u){const f=(t,m)=>t+'/'+m+(M/m>1?' = '+t*M/m+'/'+M+' (nhân cả tử và mẫu với '+M/m+')':' (giữ nguyên)');s+=TX(310,246,f(a,b),{c:14,m:'#c62828'})+TX(310,268,f(c,d),{c:14,m:'#1565c0'});const x=a*M/b,y=c*M/d;s+=TX(310,300,'So sánh: '+x+'/'+M+(x>y?' > ':x<y?' < ':' = ')+y+'/'+M+' nên '+a+'/'+b+(x>y?' > ':x<y?' < ':' = ')+c+'/'+d,{c:16,d:1,m:'#1b5e20'})}
  else s+=TX(310,260,'Bấm ▶ Chạy để quy đồng',{c:14,m:'#757575'});return s},
 so:v=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),b=v.b,d=v.d,M=b%d===0?b:d%b===0?d:b*d;return [['Quy đồng',a*M/b+'/'+M+' và '+c*M/d+'/'+M]]}});

/* Bài 64 – Phép chia phân số */
T({id:'m2toan_4_chiaps',lop:[4],bai:'Bài 64',ten:'Chia phân số: tìm chiều dài khi biết diện tích và chiều rộng',mota:'Một hình chữ nhật có diện tích a/b m² và chiều rộng c/d m (vẽ trên hình vuông 1 m × 1 m). Chiều dài = a/b : c/d = a/b × d/c (nhân với phân số đảo ngược). Kiểm tra: chiều dài × chiều rộng = diện tích.',kt:[620,340],
 gv:gv('Thực hiện phép chia hai phân số: lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược.',['Muốn tìm chiều dài khi biết diện tích và chiều rộng, ta làm phép tính gì?','Phân số đảo ngược của 2/3 là phân số nào?','a/b : c/d bằng phép nhân nào?','Thử lại thế nào?'],['Bước 1: Đặt 7/15 m² và chiều rộng 2/3 m, HS nêu phép tính.','Bước 2: Đọc cách tính: 7/15 × 3/2.','Bước 3: Kiểm tra bằng diện tích trên hình vẽ.','Bước 4: Luyện thêm với số khác.'],['3/5 : 3/4 = ? (4/5)','2/3 : 1/2 = ? (4/3)']),
 tham:{a:{min:1,max:9,buoc:1,mac:7,ten:'Tử diện tích'},b:{min:2,max:20,buoc:1,mac:15,ten:'Mẫu diện tích'},c:{min:1,max:9,buoc:1,mac:2,ten:'Tử chiều rộng'},d:{min:2,max:10,buoc:1,mac:3,ten:'Mẫu chiều rộng'}},
 khiDoi:v=>{if(v.c>v.d)v.c=v.d;if(v.a/v.b>v.c/v.d)v.a=Math.max(1,Math.floor(v.b*v.c/v.d))},
 ve:v=>{const a=v.a,b=v.b,c=Math.min(v.c,v.d),d=v.d,w=c/d,S=a/b,L=Math.min(1,S/w);const tt=a*d,mm=b*c,g=UCLN(tt,mm),K=230,x0=40,y0=40;let s='';
  s+=RC(x0,y0,K,K,'#fafafa','#90a4ae',0,1.5)+TX(x0+K/2,y0-8,'1 m',{c:12,m:'#546e7a'})+TX(x0-6,y0+K/2,'1 m',{c:12,a:'end',m:'#546e7a'});
  for(let i=1;i<d;i++)s+=LN(x0,y0+K-i*K/d,x0+K,y0+K-i*K/d,'#cfd8dc',1,'3 3');
  s+=RC(x0,y0+K-w*K,L*K,w*K,'rgba(255,138,101,.55)','#d84315',0,2.2)+TX(x0+L*K+6,y0+K-w*K/2+4,'rộng '+c+'/'+d+' m',{c:12,a:'start',d:1,m:'#d84315'})+TX(x0+L*K/2,y0+K+18,'dài ?',{c:13,d:1,m:'#c62828'});
  s+=RC(300,30,310,290,'#f3e5f5','#ce93d8',10,1.2)+TX(455,58,'Diện tích: '+a+'/'+b+' m²; chiều rộng: '+c+'/'+d+' m',{c:13,m:'#4a148c'});
  s+=TX(455,96,'Chiều dài = '+a+'/'+b+' : '+c+'/'+d,{c:17,d:1})+TX(455,130,'= '+a+'/'+b+' × '+d+'/'+c,{c:17,d:1,m:'#1565c0'})+TX(455,164,'= '+tt+'/'+mm+(g>1?' = '+tt/g+'/'+mm/g:'')+' (m)',{c:17,d:1,m:'#c62828'});
  s+=TX(455,206,'Phân số đảo ngược của '+c+'/'+d+' là '+d+'/'+c,{c:13,m:'#6a1b9a'})+TX(455,240,'Thử lại: '+tt/g+'/'+mm/g+' × '+c+'/'+d+' = '+a+'/'+b+' m²',{c:13,m:'#2e7d32'});return s},
 so:v=>{const c=Math.min(v.c,v.d),tt=v.a*v.d,mm=v.b*c,g=UCLN(tt,mm);return [['Thương',tt/g+'/'+mm/g]]}});

/* Bài 19 – Giây */
T({id:'m2toan_4_giay',lop:[4],bai:'Bài 19',ten:'Giây: kim giây quay một vòng là 1 phút',mota:'Bấm Chạy để đồng hồ chạy (có thể chọn tốc độ). Kim giây đi một vạch nhỏ là 1 giây; quay đủ một vòng (60 giây) thì kim phút đi được 1 vạch: 1 phút = 60 giây. Kéo thanh trượt để đổi số giây sang phút và giây.',kt:[620,320],hoatHinh:true,
 gv:gv('Nhận biết đơn vị đo thời gian giây; quan hệ 1 phút = 60 giây; chuyển đổi đơn vị.',['Kim giây đi một vạch nhỏ hết bao lâu?','Kim giây quay một vòng hết bao nhiêu giây?','Lúc đó kim phút di chuyển thế nào?','150 giây bằng mấy phút mấy giây?'],['Bước 1: Bấm ▶ Chạy, cả lớp đếm nhịp giây.','Bước 2: Chọn tốc độ ×2 để thấy kim phút nhích sau 60 giây.','Bước 3: Kéo thanh trượt, đổi giây sang phút – giây.','Bước 4: Ước lượng: chạy 50 m hết khoảng bao nhiêu giây?'],['2 phút = ? giây (120)','90 giây = ? phút ? giây (1 phút 30 giây)']),
 tham:{s:{min:0,max:300,buoc:5,mac:75,ten:'Số giây',dv:'giây'}},trangthai:()=>({g:0}),buoc:(v,st,dt)=>{st.g+=dt*8},
 ve:(v,st)=>{const g=st.g,cx=160,cy=160,r=120;let s=CI(cx,cy,r+8,'#cfd8dc','#455a64',2)+CI(cx,cy,r,'#fff','#455a64',1.5);for(let i=0;i<60;i++){const a=(i*6-90)*Math.PI/180,L=i%5?6:12;s+=LN(cx+(r-2)*Math.cos(a),cy+(r-2)*Math.sin(a),cx+(r-2-L)*Math.cos(a),cy+(r-2-L)*Math.sin(a),'#455a64',i%5?1:2);if(i%5===0)s+=TX(cx+(r-26)*Math.cos(a),cy+(r-26)*Math.sin(a)+5,String(i===0?60:i),{c:13,d:1,m:'#546e7a'})}
  const as=((g%60)*6-90)*Math.PI/180,am=((g/60)*6-90)*Math.PI/180;s+=LN(cx,cy,cx+r*0.62*Math.cos(am),cy+r*0.62*Math.sin(am),'#263238',6)+LN(cx-14*Math.cos(as),cy-14*Math.sin(as),cx+r*0.9*Math.cos(as),cy+r*0.9*Math.sin(as),'#e53935',2)+CI(cx,cy,5,'#e53935','#b71c1c');
  s+=TX(cx,cy+r+28,'Đã chạy: '+Math.floor(g/60)+' phút '+Math.floor(g%60)+' giây',{c:15,d:1,m:'#c62828'});
  s+=RC(330,30,280,260,'#e3f2fd','#90caf9',12,1.2)+TX(470,64,'1 phút = 60 giây',{c:22,d:1,m:'#0d47a1'})+TX(470,104,'Đổi '+v.s+' giây:',{c:16});const p=Math.floor(v.s/60),gg=v.s%60;
  s+=TX(470,140,v.s+' giây = '+p+' phút '+gg+' giây',{c:18,d:1,m:'#1b5e20'})+TX(470,172,'(vì '+v.s+' : 60 = '+p+' dư '+gg+')',{c:13,m:'#546e7a'})+TX(470,220,'1 giờ = 60 phút = 3600 giây',{c:14,m:'#37474f'})+TX(470,248,'(tốc độ đồng hồ trong mô phỏng ×8)',{c:11,m:'#757575'});return s},
 so:v=>[['Giây',String(v.s)],['Đổi',Math.floor(v.s/60)+' phút '+v.s%60+' giây']]});

/* ======================================================================
   TOÁN 5
   ====================================================================== */
/* Bài 10 – Khái niệm số thập phân */
T({id:'m2toan_5_stp',lop:[5],bai:'Bài 10',ten:'Số thập phân trên thước mét: phần mười, phần trăm',mota:'Kéo thanh trượt (hoặc điểm đỏ) trên thước dài 2 m (mỗi mét chia thành 10 dm và 100 cm). Đọc độ dài dưới dạng phân số thập phân và số thập phân: 1 dm = 1/10 m = 0,1 m; 1 cm = 1/100 m = 0,01 m. Bảng bên dưới tách phần nguyên và phần thập phân.',kt:[620,330],
 gv:gv('Nhận biết số thập phân; đọc, viết số thập phân; phần nguyên, phần thập phân; hàng phần mười, phần trăm.',['1 dm bằng mấy phần của mét? Viết dưới dạng số thập phân?','35 cm bằng bao nhiêu mét (phân số thập phân, số thập phân)?','Trong số 0,35 chữ số 3 ở hàng nào?','Dấu phẩy ngăn cách những phần nào?'],['Bước 1: Kéo đến 10 cm, 20 cm… HS viết 0,1 m; 0,2 m.','Bước 2: Kéo đến 35 cm: 35/100 m = 0,35 m.','Bước 3: Kéo quá 1 m (đến 1 m 25 cm) – số thập phân có phần nguyên khác 0.','Bước 4: Đọc số và nêu giá trị từng chữ số.'],['7 cm = ? m (0,07 m)','1 m 4 dm = ? m (1,4 m)']),
 tham:{x:{min:0,max:200,buoc:1,mac:35,ten:'Độ dài',dv:'cm'}},
 diem:[{id:'x',vitri:v=>[30+v.x*2.8,96],keo:(v,st,x)=>{v.x=Math.max(0,Math.min(200,Math.round((x-30)/2.8)))}}],
 ve:v=>{const x=v.x,k=2.8,x0=30;let s=RC(x0,60,200*k,36,'#fff8e1','#ffb300',2,1.4);for(let i=0;i<=200;i++){const X=x0+i*k;s+=LN(X,60,X,60+(i%100===0?34:i%10===0?22:i%5===0?14:9),'#6d4c41',i%10?0.6:1.4);if(i%10===0)s+=TX(X,116,i%100===0?(i/100)+' m':String(i%100/10),{c:i%100===0?12:10,d:i%100===0,m:'#4e342e'})}
  s+=RC(x0,52,x*k,6,'#e53935','none')+CI(x0+x*k,96,6,'#e53935','#b71c1c');s+=TX(310,30,'Độ dài: '+x+' cm = '+(Math.floor(x/100)&&x%100?Math.floor(x/100)+' m '+(x%100)+' cm = ':'')+(x%100||!x?'':'')+(x<100?x+'/100 m = ':'')+TP(x/100,2)+' m',{c:17,d:1,m:'#c62828'});
  const S_=TP(x/100,2).split(','),ng=S_[0],tp=((S_[1]||'')+'00').slice(0,2);s+=RC(130,150,360,32,'#e3f2fd','#64b5f6',0,1)+TX(220,172,'Phần nguyên',{c:14,d:1})+TX(400,172,'Phần thập phân',{c:14,d:1})+LN(310,150,310,262,'#455a64',2);
  s+=RC(130,182,180,34,'#fff','#90a4ae',0,1)+RC(310,182,90,34,'#fff','#90a4ae',0,1)+RC(400,182,90,34,'#fff','#90a4ae',0,1)+TX(220,204,'Đơn vị',{c:12})+TX(355,204,'Phần mười',{c:12})+TX(445,204,'Phần trăm',{c:12});
  s+=RC(130,216,360,46,'#fff','#90a4ae',0,1)+TX(220,248,ng,{c:26,d:1,m:'#1565c0'})+TX(310,250,',',{c:30,d:1,m:'#c62828'})+TX(355,248,tp[0],{c:26,d:1,m:'#2e7d32'})+TX(445,248,tp[1],{c:26,d:1,m:'#6a1b9a'});
  s+=TX(310,300,'Đọc: '+docSoLon(+ng)+(x%100===0?'':' phẩy '+(tp[0]==='0'?'không '+DV[+tp[1]]:(x%10===0?DV[+tp[0]]:docSoLon(+tp))))+'  ·  '+tp[0]+' phần mười, '+tp[1]+' phần trăm',{c:13,m:'#37474f'});return s},
 so:v=>[['Độ dài',v.x+' cm'],['Đổi ra mét',TP(v.x/100,2)+' m']]});

/* Bài 15 – Ki-lô-mét vuông, héc-ta */
T({id:'m2toan_5_hecta',lop:[5],bai:'Bài 15',ten:'Ki-lô-mét vuông và héc-ta: 1 km² = 100 ha, 1 ha = 10 000 m²',mota:'Hình vuông lớn cạnh 1 km (diện tích 1 km²) được chia thành 100 ô vuông cạnh 100 m, mỗi ô là 1 ha (= 10 000 m²). Kéo thanh trượt để tô số héc-ta và đổi đơn vị.',kt:[620,330],
 gv:gv('Nhận biết đơn vị đo diện tích ki-lô-mét vuông, héc-ta; quan hệ với mét vuông.',['Hình vuông cạnh 1 km có diện tích bao nhiêu?','Mỗi ô nhỏ có cạnh bao nhiêu mét? Diện tích bao nhiêu?','1 km² bằng bao nhiêu héc-ta?','1 ha bằng bao nhiêu mét vuông?'],['Bước 1: Giới thiệu hình vuông 1 km × 1 km.','Bước 2: Kéo thanh trượt, đếm số ha, đổi sang km², m².','Bước 3: Liên hệ: diện tích sân trường, cánh đồng, xã em.','Bước 4: Làm bài tập đổi đơn vị.'],['3 km² = ? ha (300 ha)','5 ha = ? m² (50 000 m²)']),
 tham:{n:{min:1,max:100,buoc:1,mac:25,ten:'Số héc-ta',dv:'ha'}},
 ve:v=>{const n=v.n,c=24,x0=30,y0=34;let s='';for(let i=0;i<100;i++){const r=Math.floor(i/10),q=i%10;s+=RC(x0+q*c,y0+r*c,c,c,i<n?'#a5d6a7':'#f1f8e9','#81c784',0,0.8)}s+=RC(x0,y0,10*c,10*c,'none','#2e7d32',0,2.5)+TX(x0+5*c,y0-10,'1 km',{c:13,d:1})+TX(x0+10*c+8,y0+5*c,'1 km',{c:13,d:1,a:'start'})+TX(x0+c/2,y0+10*c+18,'100 m',{c:11,m:'#2e7d32'});
  s+=RC(320,30,290,280,'#fff','#cfd8dc',10,1.2)+TX(465,62,'1 km² = 100 ha',{c:20,d:1,m:'#2e7d32'})+TX(465,94,'1 ha = 1 hm² = 10 000 m²',{c:16,d:1,m:'#1565c0'});
  s+=TX(465,150,'Phần tô màu: '+n+' ha',{c:17,d:1,m:'#c62828'})+TX(465,184,'= '+TP(n/100,2)+' km²',{c:16})+TX(465,214,'= '+NS(n*10000)+' m²',{c:16})+TX(465,262,n===100?'Tô kín: đúng bằng 1 km²':'Còn '+(100-n)+' ha nữa thì đủ 1 km²',{c:13,m:'#546e7a'});return s},
 so:v=>[['Héc-ta',v.n+' ha'],['Ki-lô-mét vuông',TP(v.n/100,2)+' km²'],['Mét vuông',NS(v.n*10000)+' m²']]});

/* Bài 16 – Bảng đơn vị đo diện tích (mỗi đơn vị ứng với hai chữ số) */
const DTU=['km²','hm²','dam²','m²','dm²','cm²','mm²'];
T({id:'m2toan_5_bangdt',lop:[5],bai:'Bài 16',ten:'Bảng đơn vị đo diện tích: mỗi đơn vị ứng với hai chữ số',mota:'Nhập số đo (m²) bằng thanh trượt và chọn đơn vị cần đổi. Trong bảng đơn vị đo diện tích, hai đơn vị liền nhau hơn kém nhau 100 lần, nên mỗi đơn vị chiếm hai chữ số; dời dấu phẩy để đổi đơn vị.',kt:[620,300],
 gv:gv('Nắm bảng đơn vị đo diện tích; đổi đơn vị dựa vào quan hệ 100 lần giữa hai đơn vị liền nhau.',['Hai đơn vị đo diện tích liền nhau hơn kém nhau bao nhiêu lần?','Mỗi đơn vị trong bảng ứng với mấy chữ số?','Đổi từ m² sang dm², dấu phẩy dời thế nào?','1 ha bằng đơn vị nào trong bảng?'],['Bước 1: Đặt 3,25 m², đọc số trong bảng.','Bước 2: Đổi sang dm², cm² – quan sát dấu phẩy dời sang phải hai chữ số mỗi lần.','Bước 3: Đổi sang dam², hm² – dấu phẩy dời sang trái.','Bước 4: Luyện đổi đơn vị.'],['3,25 m² = ? dm² (325 dm²)','4 500 m² = ? hm² (0,45 hm²)']),
 tham:{x:{min:0.01,max:5000,buoc:0.01,mac:3.25,ten:'Số đo',dv:'m²'},u:{min:0,max:6,buoc:1,mac:4,ten:'Đổi sang (0 km² … 6 mm²)'}},
 ve:v=>{const x100=Math.round(v.x*100);const so=String(x100).padStart(16,'0');let s='';const cw=78,x0=38;
  DTU.forEach((u,i)=>{s+=RC(x0+i*cw,30,cw,30,i===3?'#fff59d':i===v.u?'#c8e6c9':'#eceff1','#607d8b',0,1)+TX(x0+i*cw+cw/2,50,u,{c:14,d:1});s+=RC(x0+i*cw,60,cw,50,'#fff','#607d8b',0,1)+LN(x0+i*cw+cw/2,60,x0+i*cw+cw/2,110,'#cfd8dc',1,'3 3')});
  /* chữ số: hàng m² ở cột 3, hai chữ số; phần thập phân (2 chữ số) ở cột dm² */
  const ds=so.split('');const ix=(col,j)=>x0+col*cw+(j?cw*0.75:cw*0.25);const tong=ds.length;const first=ds.findIndex(d=>d!=='0'),fpos=Math.min(first<0?tong-3:first,tong-3);
  for(let p=fpos;p<tong;p++){const fromEnd=tong-1-p;/* 0,1: dm² ; 2,3: m² ; 4,5: dam² ... */const col=4-Math.floor(fromEnd/2),j=1-(fromEnd%2);if(col>=0&&col<=6)s+=TX(ix(col,j),96,ds[p],{c:24,d:1,m:col===3?'#c62828':'#263238'})}
  const comma=x=>x0+x*cw+cw;s+=TX(comma(3),98,',',{c:28,d:1,m:'#1565c0'})+TX(comma(v.u),128,'▲ dấu phẩy khi đổi sang '+DTU[v.u],{c:12,m:'#2e7d32',a:v.u>4?'end':'middle'});
  const kq=v.x*Math.pow(100,v.u-3);s+=TX(310,180,TP(v.x,2)+' m² = '+(kq>=1e-6?TP(kq,8):'≈ 0')+' '+DTU[v.u],{c:22,d:1,m:'#1b5e20'});
  s+=TX(310,220,'Hai đơn vị đo diện tích liền nhau: đơn vị lớn gấp 100 lần đơn vị bé.',{c:14,m:'#37474f'})+TX(310,246,v.u<3?'Đổi sang đơn vị lớn hơn: dời dấu phẩy sang trái '+2*(3-v.u)+' chữ số.':v.u>3?'Đổi sang đơn vị bé hơn: dời dấu phẩy sang phải '+2*(v.u-3)+' chữ số.':'Không đổi đơn vị.',{c:14,m:'#6a1b9a'})+TX(310,272,'1 ha = 1 hm²;  1 km² = 100 ha',{c:12,m:'#757575'});return s},
 so:v=>[['Kết quả',TP(v.x*Math.pow(100,v.u-3),8)+' '+DTU[v.u]]]});

/* Bài 19, 20 – Cộng, trừ số thập phân (đặt tính thẳng dấu phẩy) */
function stpCT(o){const cong=o.op==='+';T({id:o.id,lop:[5],bai:o.bai,ten:o.ten,mota:o.mota,kt:[620,340],hoatHinh:true,gv:o.gv,
 tham:{a:{min:o.a[0],max:o.a[1],buoc:0.01,mac:o.a[2],ten:cong?'Số hạng 1':'Số bị trừ'},b:{min:o.b[0],max:o.b[1],buoc:0.01,mac:o.b[2],ten:cong?'Số hạng 2':'Số trừ'}},
 trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(!cong&&v.b>v.a)v.b=v.a;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 nut:[{ten:'Bước tiếp ▸',lam:(v,st)=>{st.tg=(Math.floor(st.tg/1)+1)*1}},{ten:'Làm lại',lam:(v,st)=>{st.tg=0}},{ten:'Số khác',lam:(v,st)=>{v.a=Math.round(R(o.a[0]*100,o.a[1]*100))/100;v.b=Math.round(R(o.b[0]*100,Math.min(o.b[1],cong?o.b[1]:v.a)*100))/100;st.tg=0}}],
 ve:(v,st)=>{const A=Math.round(v.a*100),B=Math.round(Math.min(v.b,cong?v.b:v.a)*100),K_=cong?A+B:A-B;const n=Math.max(3,String(cong?K_:A).length);const k=Math.min(n+1,Math.floor(st.tg/1)),cw=40,xr=300,y0=70;let s='';
  const X=i=>xr-i*cw-(i>=2?cw*0.5:0);const dA=String(A).padStart(3,'0'),dB=String(B).padStart(3,'0'),dK=String(K_).padStart(3,'0');
  const hien=(str,i,orig)=>{/* ẩn chữ số 0 ở hàng phần trăm nếu số gốc chỉ có 1 chữ số thập phân */return !(i===0&&orig%10===0&&str[str.length-1]==='0')};
  for(let i=0;i<dA.length;i++){const ii=dA.length-1-i;if(hien(dA,ii,A))s+=TX(X(ii),y0,dA[i],{c:32,d:1,mono:1})}s+=TX(X(1)-cw*0.75,y0,',',{c:32,d:1,m:'#c62828'});
  for(let i=0;i<dB.length;i++){const ii=dB.length-1-i;if(hien(dB,ii,B))s+=TX(X(ii),y0+44,dB[i],{c:32,d:1,m:'#1565c0',mono:1})}s+=TX(X(1)-cw*0.75,y0+44,',',{c:32,d:1,m:'#c62828'});
  s+=TX(X(n-1)-cw-4,y0+24,cong?'+':'−',{c:32,d:1,m:'#c62828'})+LN(X(n-1)-cw,y0+56,xr+cw/2,y0+56,'#263238',2.4);
  /* tính từng cột */let c=0;const res=[],nho=[];for(let i=0;i<n;i++){const a=+(dA[dA.length-1-i]||0),b=+(dB[dB.length-1-i]||0);if(cong){const t=a+b+c;res.push(t%10);nho.push(t>=10?1:0);c=t>=10?1:0}else{const sb=b+c;const t=a<sb?a+10-sb:a-sb;res.push(t);nho.push(a<sb?1:0);c=a<sb?1:0}}if(cong&&c)res.push(1);
  for(let i=0;i<Math.min(k,n);i++){s+=TX(X(i),y0+100,String(res[i]),{c:32,d:1,m:'#2e7d32',mono:1});if(nho[i])s+=cong?TX(X(i+1)+12,y0-30,'1',{c:13,d:1,m:'#e65100'}):TX(X(i+1)+14,y0+18,'1',{c:13,d:1,m:'#e65100'})}
  if(k>=n&&res.length>n)s+=TX(X(n),y0+100,'1',{c:32,d:1,m:'#2e7d32',mono:1});
  if(k>n)s+=TX(X(1)-cw*0.75,y0+100,',',{c:32,d:1,m:'#c62828'});if(k<n)s+=RC(X(k)-cw/2+2,y0-30,cw-4,142,'rgba(255,193,7,.16)','#ffb300',6,2);
  s+=RC(390,30,220,290,'#e8f5e9','#a5d6a7',10,1.2)+TX(500,56,'Cách làm',{c:14,d:1,m:'#2e7d32'});
  const L=['1. Viết số này dưới số kia sao cho các chữ số cùng hàng thẳng cột, dấu phẩy thẳng dấu phẩy.','2. '+(cong?'Cộng':'Trừ')+' như '+(cong?'cộng':'trừ')+' các số tự nhiên (từ phải sang trái).','3. Viết dấu phẩy ở '+(cong?'tổng':'hiệu')+' thẳng cột với các dấu phẩy.'];let yy=82;
  L.forEach((l,j)=>{const w=l.split(' ');let cur='';const out=[];w.forEach(x=>{if((cur+' '+x).trim().length>29){out.push(cur);cur=x}else cur=(cur+' '+x).trim()});out.push(cur);out.forEach(z=>{s+=TX(400,yy,z,{c:12.5,a:'start',d:(j===0&&k===0)||(j===1&&k>0&&k<=n)||(j===2&&k>n),m:'#263238'});yy+=17});yy+=8});
  if(k>n)s+=TX(190,y0+160,TP(A/100,2)+(cong?' + ':' − ')+TP(B/100,2)+' = '+TP(K_/100,2),{c:22,d:1,m:'#1b5e20'});return s},
 so:v=>{const A=Math.round(v.a*100),B=Math.round(Math.min(v.b,cong?v.b:v.a)*100);return [['Phép tính',TP(A/100,2)+(cong?' + ':' − ')+TP(B/100,2)],['Kết quả',TP((cong?A+B:A-B)/100,2)]]}})}
stpCT({id:'m2toan_5_congstp',bai:'Bài 19',op:'+',a:[0.01,99.99,19.36],b:[0.01,99.99,4.75],ten:'Phép cộng số thập phân – đặt tính thẳng dấu phẩy',mota:'Chọn hai số thập phân. Bấm Bước tiếp hoặc Chạy: đặt tính sao cho dấu phẩy thẳng cột, cộng như cộng số tự nhiên từ phải sang trái, rồi viết dấu phẩy ở tổng thẳng cột với các dấu phẩy.',
 gv:gv('Thực hiện phép cộng hai số thập phân; biết đặt tính thẳng dấu phẩy.',['Khi đặt tính, các dấu phẩy phải thế nào?','Cộng từ hàng nào trước?','Dấu phẩy ở tổng đặt ở đâu?','Số 4,5 có thể viết thành 4,50 không? Vì sao?'],['Bước 1: HS đặt tính 19,36 + 4,75 vào bảng con.','Bước 2: Bấm “Bước tiếp” để cộng từng hàng.','Bước 3: Bước cuối: đặt dấu phẩy ở tổng.','Bước 4: Luyện với số có số chữ số thập phân khác nhau.'],['19,36 + 4,75 = ? (24,11)','7,5 + 2,48 = ? (9,98)'])});
stpCT({id:'m2toan_5_trustp',bai:'Bài 20',op:'-',a:[0.01,99.99,45.8],b:[0.01,99.99,19.26],ten:'Phép trừ số thập phân – đặt tính thẳng dấu phẩy',mota:'Chọn số bị trừ và số trừ. Bấm Bước tiếp hoặc Chạy: đặt tính thẳng dấu phẩy; nếu số chữ số ở phần thập phân của số bị trừ ít hơn thì coi như có thêm chữ số 0; trừ như số tự nhiên rồi viết dấu phẩy ở hiệu.',
 gv:gv('Thực hiện phép trừ hai số thập phân.',['Số bị trừ 45,8 có mấy chữ số ở phần thập phân?','Hàng phần trăm của 45,8 coi là chữ số mấy?','Trừ như trừ số tự nhiên thế nào?','Thử lại bằng phép tính nào?'],['Bước 1: HS đặt tính 45,8 − 19,26.','Bước 2: Viết thêm 0: 45,80 − 19,26.','Bước 3: Bấm “Bước tiếp” từng hàng.','Bước 4: Thử lại bằng phép cộng.'],['45,8 − 19,26 = ? (26,54)','10 − 3,75 = ? (6,25)'])});

/* Bài 21 – Nhân số thập phân: mô hình diện tích */
T({id:'m2toan_5_nhanstp',lop:[5],bai:'Bài 21',ten:'Nhân hai số thập phân: mô hình diện tích trên hình vuông 1 × 1',mota:'Hình vuông cạnh 1 đơn vị chia thành 100 ô (mỗi ô 0,01). Chọn hai thừa số (phần mười); hình chữ nhật có hai cạnh là hai thừa số, số ô tô màu chính là tích. Ví dụ 0,3 × 0,4 = 0,12 (12 ô trên 100 ô). Quy tắc: nhân như số tự nhiên rồi đếm số chữ số ở phần thập phân của cả hai thừa số để đặt dấu phẩy.',kt:[620,330],
 gv:gv('Hiểu và thực hiện phép nhân hai số thập phân; quy tắc đặt dấu phẩy ở tích.',['Mỗi ô nhỏ có diện tích bao nhiêu?','Hình chữ nhật tô màu gồm mấy ô?','Vì sao 0,3 × 0,4 không phải 1,2?','Tích có mấy chữ số ở phần thập phân?'],['Bước 1: Chọn 0,3 và 0,4 – đếm ô tô màu.','Bước 2: Đối chiếu quy tắc: 3 × 4 = 12, hai thừa số có tổng 2 chữ số thập phân → 0,12.','Bước 3: Thử 0,5 × 0,8 (tích 0,40 = 0,4).','Bước 4: Mở rộng với 2,5 × 1,3 bằng quy tắc.'],['0,6 × 0,7 = ? (0,42)','1,2 × 0,3 = ? (0,36)']),
 tham:{a:{min:0.1,max:0.9,buoc:0.1,mac:0.3,ten:'Thừa số 1'},b:{min:0.1,max:0.9,buoc:0.1,mac:0.4,ten:'Thừa số 2'}},
 ve:v=>{const a=Math.round(v.a*10),b=Math.round(v.b*10),c=24,x0=50,y0=40;let s='';for(let i=0;i<10;i++)for(let j=0;j<10;j++){const t=j<a&&i<b;s+=RC(x0+j*c,y0+i*c,c,c,t?'#ffab91':'#fff','#b0bec5',0,0.6)}
  s+=RC(x0,y0,10*c,10*c,'none','#455a64',0,2)+RC(x0,y0,a*c,b*c,'none','#d84315',0,3);s+=TX(x0+a*c/2,y0-8,TP(a/10,1),{c:14,d:1,m:'#d84315'})+TX(x0-6,y0+b*c/2+5,TP(b/10,1),{c:14,d:1,a:'end',m:'#d84315'})+TX(x0+5*c,y0+10*c+20,'cạnh hình vuông = 1',{c:12,m:'#546e7a'});
  s+=RC(330,40,280,250,'#fff','#cfd8dc',10,1.2)+TX(470,74,TP(a/10,1)+' × '+TP(b/10,1)+' = '+TP(a*b/100,2),{c:24,d:1,m:'#c62828'})+TX(470,110,'Số ô tô màu: '+a+' × '+b+' = '+a*b+' ô',{c:15})+TX(470,136,'mỗi ô = 0,01 → '+a*b+' × 0,01 = '+TP(a*b/100,2),{c:14,m:'#546e7a'});
  s+=TX(470,186,'Quy tắc: '+a+' × '+b+' = '+a*b+';',{c:14,d:1,m:'#1565c0'})+TX(470,210,'hai thừa số có tất cả 2 chữ số',{c:13})+TX(470,230,'ở phần thập phân → tách 2 chữ số:',{c:13})+TX(470,258,String(a*b).padStart(3,'0').replace(/(\d)(\d\d)$/,'$1,$2'),{c:18,d:1,m:'#2e7d32'});return s},
 so:v=>{const a=Math.round(v.a*10),b=Math.round(v.b*10);return [['Tích',TP(a*b/100,2)]]}});

/* Bài 22 – Chia số thập phân cho số tự nhiên */
T({id:'m2toan_5_chiastp',lop:[5],bai:'Bài 22',ten:'Chia số thập phân cho số tự nhiên – đặt tính, đặt dấu phẩy ở thương',mota:'Chọn số bị chia (có một chữ số ở phần thập phân) và số chia. Bấm Bước tiếp hoặc Chạy: chia phần nguyên trước; trước khi hạ chữ số đầu tiên của phần thập phân thì viết dấu phẩy vào thương; chia tiếp như số tự nhiên.',kt:[620,360],hoatHinh:true,
 gv:gv('Thực hiện phép chia số thập phân cho số tự nhiên; biết đặt dấu phẩy ở thương.',['Chia phần nguyên được bao nhiêu? Dư bao nhiêu?','Trước khi hạ chữ số phần mười, ta làm gì ở thương?','Nếu phần nguyên bé hơn số chia thì thương bắt đầu bằng gì?','Thử lại thế nào?'],['Bước 1: Đặt tính 8,4 : 4.','Bước 2: Bấm “Bước tiếp”: 8 : 4 = 2, viết dấu phẩy, hạ 4.','Bước 3: Thử 2,4 : 4 (thương 0,6).','Bước 4: Thử lại bằng phép nhân.'],['8,4 : 4 = ? (2,1)','25,2 : 6 = ? (4,2)']),
 tham:{a:{min:0.1,max:99.9,buoc:0.1,mac:25.2,ten:'Số bị chia'},b:{min:2,max:9,buoc:1,mac:6,ten:'Số chia'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{let a10=Math.round(v.a*10);a10=Math.max(v.b,a10-a10%v.b);v.a=a10/10;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 nut:[{ten:'Bước tiếp ▸',lam:(v,st)=>{st.tg=(Math.floor(st.tg/1.1)+1)*1.1}},{ten:'Làm lại',lam:(v,st)=>{st.tg=0}},{ten:'Số khác',lam:(v,st)=>{v.b=R(2,9);v.a=R(1,Math.floor(999/v.b))*v.b/10;st.tg=0}}],
 ve:(v,st)=>{let a10=Math.round(v.a*10);a10=Math.max(v.b,a10-a10%v.b);const b=v.b,A=String(a10).padStart(2,'0'),ni=A.length-1;/* chữ số cuối là phần mười */
  const P=[];let i=0,cur=+A[0];while(cur<b&&i<ni){i++;cur=cur*10+(+A[i])}
  let idx=i;for(;;){const q=Math.floor(cur/b),t=q*b,du=cur-t;P.push({cur,q,t,du,end:idx});if(idx+1>=A.length)break;idx++;cur=du*10+(+A[idx])}
  const k=Math.min(P.length,Math.floor(st.tg/1.1)),cw=30,x0=40,y0=50,rh=27;let s='';const xd=i=>x0+i*cw+(i>=ni?14:0);
  for(let j=0;j<A.length;j++)s+=TX(xd(j)+cw/2,y0,A[j],{c:28,d:1,mono:1});s+=TX(xd(ni)-4,y0,',',{c:28,d:1,m:'#c62828'});
  const xv=xd(A.length)+12;s+=LN(xv,y0-26,xv,y0+Math.max(4,2*P.length)*rh+4,'#263238',2.2)+LN(xv,y0+8,xv+150,y0+8,'#263238',2.2)+TX(xv+12,y0,String(b),{c:28,d:1,m:'#1565c0',a:'start',mono:1});
  /* thương: nếu lượt đầu kết thúc ở chữ số phần mười thì thương có 0, ở đầu */let q='';const dauPhanMuoi=P.length&&P[0].end===ni;if(dauPhanMuoi&&k>0)q='0,';for(let j=0;j<k;j++){if(!dauPhanMuoi&&P[j].end===ni)q+=',';q+=P[j].q}
  s+=TX(xv+12,y0+38,q,{c:28,d:1,m:'#c62828',a:'start',mono:1});
  for(let j=0;j<k;j++){const p=P[j],xe=xd(p.end)+cw,y1=y0+(2*j+1)*rh,y2=y1+rh,pr=String(p.t);for(let z=0;z<pr.length;z++)s+=TX(xd(p.end-(pr.length-1-z))+cw/2,y1,pr[z],{c:22,m:'#455a64',mono:1});s+=TX(xd(p.end-pr.length+1)-8,y1-10,'−',{c:16,m:'#455a64'})+LN(xd(p.end-Math.max(pr.length,String(p.cur).length)+1),y1+6,xe,y1+6,'#455a64',1.4);
   const re=String(p.du)+(j+1<P.length?A[P[j+1].end]:'');const endR=j+1<P.length?P[j+1].end:p.end;for(let z=0;z<re.length;z++)s+=TX(xd(endR-(re.length-1-z))+cw/2,y2,re[z],{c:22,d:1,m:'#263238',mono:1})}
  s+=RC(390,30,220,316,'#e8f5e9','#a5d6a7',10,1.2)+TX(500,56,'Cách làm',{c:14,d:1,m:'#2e7d32'});let yy=82;
  const L=P.slice(0,k).map((p,j)=>'• '+p.cur+' chia '+b+' được '+p.q+', viết '+p.q+(p.end===ni&&(j===0?dauPhanMuoi:P[j-1].end!==ni)?' (đã viết dấu phẩy vào thương vì bắt đầu chia phần thập phân)':'')+'; '+p.cur+' trừ '+p.t+' bằng '+p.du+'.');
  if(k===0)L.push('Chia phần nguyên trước. Trước khi hạ chữ số ở phần thập phân, viết dấu phẩy vào bên phải thương.');if(k>=P.length)L.push('Vậy '+TP(a10/10,1)+' : '+b+' = '+TP(a10/10/b,2)+'.');
  L.forEach(l=>{const w=l.split(' ');let cur='';const out=[];w.forEach(x=>{if((cur+' '+x).trim().length>29){out.push(cur);cur=x}else cur=(cur+' '+x).trim()});out.push(cur);out.forEach(z=>{if(yy<340)s+=TX(400,yy,z,{c:12.5,a:'start'});yy+=16.5})});return s},
 so:v=>{let a10=Math.round(v.a*10);a10=Math.max(v.b,a10-a10%v.b);return [['Phép chia',TP(a10/10,1)+' : '+v.b],['Thương',TP(a10/10/v.b,2)]]}});

/* Bài 36 – Tỉ số phần trăm trên lưới 100 ô */
T({id:'m2toan_5_phantram',lop:[5],bai:'Bài 36',ten:'Tỉ số phần trăm: tô màu trên lưới 100 ô',mota:'Kéo thanh trượt để tô số ô trên lưới 100 ô vuông bằng nhau. Số ô tô màu so với cả lưới là p/100, viết là p%. Kéo thanh “tỉ số” để thấy tỉ số a : b của hai số và đổi ra tỉ số phần trăm.',kt:[620,330],
 gv:gv('Hiểu ý nghĩa tỉ số, tỉ số phần trăm; viết tỉ số dưới dạng tỉ số phần trăm.',['Lưới có bao nhiêu ô? Đã tô bao nhiêu ô?','Số ô tô màu chiếm bao nhiêu phần trăm cả lưới?','25% còn viết là phân số nào?','Phần không tô chiếm bao nhiêu phần trăm?'],['Bước 1: Tô 25 ô – đọc 25/100 = 25%.','Bước 2: Tô 50 ô, 75 ô, 100 ô – nhận xét.','Bước 3: Dùng tỉ số a : b để đổi ra phần trăm (nhân 100).','Bước 4: Liên hệ: giảm giá 20%, đạt 90% kế hoạch.'],['3/4 = ?% (75%)','Phần không tô khi tô 40 ô? (60%)']),
 tham:{p:{min:0,max:100,buoc:1,mac:25,ten:'Số ô tô màu'},a:{min:1,max:20,buoc:1,mac:3,ten:'Tỉ số a'},b:{min:1,max:20,buoc:1,mac:4,ten:'Tỉ số b'}},
 ve:v=>{const c=25,x0=30,y0=30;let s='';for(let i=0;i<100;i++){const r=Math.floor(i/10),q=i%10;s+=RC(x0+q*c,y0+r*c,c,c,i<v.p?'#4fc3f7':'#fff','#90a4ae',0,0.8)}s+=RC(x0,y0,10*c,10*c,'none','#37474f',0,2);
  s+=RC(300,30,310,130,'#e1f5fe','#4fc3f7',10,1.2)+TX(455,66,v.p+'/100 = '+v.p+'%',{c:26,d:1,m:'#01579b'})+TX(455,100,'Phần tô màu chiếm '+v.p+'% cả lưới',{c:14})+TX(455,128,'Phần không tô: '+(100-v.p)+'%',{c:14,m:'#546e7a'});
  const pt=v.a/v.b*100;s+=RC(300,176,310,134,'#fff8e1','#ffcc80',10,1.2)+TX(455,206,'Tỉ số của a và b: '+v.a+' : '+v.b+' = '+v.a+'/'+v.b,{c:15,d:1,m:'#e65100'})+TX(455,238,'= '+TP(v.a/v.b,4)+' = '+(Number.isInteger(+(pt).toFixed(6))?TP(pt,0):'≈ '+TP(pt,2))+'%',{c:18,d:1,m:'#c62828'})+TX(455,270,'(lấy thương nhân với 100 rồi viết thêm %)',{c:12,m:'#757575'});return s},
 so:v=>[['Tô màu',v.p+'%'],['a : b',TP(v.a/v.b*100,2)+'%']]});

/* Bài 40 – Tìm tỉ số phần trăm của hai số */
T({id:'m2toan_5_tsphantram',lop:[5],bai:'Bài 40',ten:'Tìm tỉ số phần trăm của hai số: số học sinh nữ của lớp',mota:'Lớp có b học sinh, trong đó a bạn nữ. Băng 100% biểu thị cả lớp, phần tô màu biểu thị số bạn nữ. Tỉ số phần trăm = a : b × 100%. Bấm Chạy để thấy băng được tô dần.',kt:[620,300],hoatHinh:true,
 gv:gv('Tìm tỉ số phần trăm của hai số; vận dụng giải toán.',['Lớp có bao nhiêu bạn, bao nhiêu bạn nữ?','Tìm thương của số bạn nữ và số học sinh cả lớp.','Nhân thương với 100 rồi viết kí hiệu % thế nào?','Số bạn nam chiếm bao nhiêu phần trăm?'],['Bước 1: Đặt 15 nữ / 25 học sinh – HS tính 15 : 25 = 0,6.','Bước 2: 0,6 × 100 = 60 → 60%.','Bước 3: Bấm ▶ Chạy, đọc băng phần trăm.','Bước 4: Tính phần trăm học sinh nam (100% − 60%).'],['12 và 40: tỉ số phần trăm? (30%)','Lớp 32 bạn, 8 bạn đạt giỏi chiếm? (25%)']),
 tham:{a:{min:1,max:40,buoc:1,mac:15,ten:'Số bạn nữ a'},b:{min:2,max:40,buoc:1,mac:25,ten:'Cả lớp b'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(v.a>v.b)v.a=v.b;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=Math.min(v.a,v.b),b=v.b,p=a/b*100,u=Math.min(1,st.tg/1.2),W=540,x0=40;let s='';
  for(let i=0;i<b;i++){const x=x0+(i%20)*27+13,y=40+Math.floor(i/20)*34;s+=CI(x,y-6,6,'#ffe0b2','#8d6e63',1)+PG([[x-8,y+12],[x+8,y+12],[x,y]],i<a?'#f06292':'#64b5f6','none')}
  s+=RC(x0,120,W*p/100*u,40,'#f48fb1','none')+RC(x0,120,W,40,'none','#455a64',4,2);for(let i=0;i<=10;i++)s+=LN(x0+i*W/10,160,x0+i*W/10,168,'#455a64',1.2)+TX(x0+i*W/10,182,i*10+'%',{c:10,m:'#546e7a'});
  s+=TX(310,214,'Tỉ số phần trăm của số bạn nữ và số học sinh cả lớp:',{c:14,m:'#37474f'})+TX(310,246,a+' : '+b+' = '+TP(a/b,4)+' = '+(Number.isInteger(+p.toFixed(6))?TP(p,0):'≈ '+TP(p,2))+'%',{c:22,d:1,m:'#c62828'})+TX(310,280,'Học sinh nam chiếm '+(Number.isInteger(+p.toFixed(6))?TP(100-p,0):'≈ '+TP(100-p,2))+'%',{c:14,m:'#1565c0'});return s},
 so:v=>{const a=Math.min(v.a,v.b);return [['Tỉ số phần trăm',TP(a/v.b*100,2)+'%']]}});

/* Bài 42 – Máy tính cầm tay */
const MTP=k=>({ten:k,lam:(v,st)=>bamMay(st,k)});
function bamMay(st,k){const f=x=>+x.toFixed(10);if(st.loi&&k!=='C')return;
 if(/^[0-9]$/.test(k)){if(st.moi){st.vao='';st.moi=false}if(st.vao.replace(/[^0-9]/g,'').length<10)st.vao=(st.vao==='0'?'':st.vao)+k}
 else if(k===','){if(st.moi){st.vao='0';st.moi=false}if(!st.vao.includes('.'))st.vao=(st.vao||'0')+'.'}
 else if(k==='C'){st.vao='0';st.acc=null;st.op=null;st.moi=false;st.loi=false;st.bt=''}
 else if('+−×:'.includes(k)){const x=+st.vao;if(st.acc!=null&&st.op&&!st.moi){st.acc=tinh(st.acc,st.op,x);if(st.acc===null){st.loi=true;return}}else if(st.acc==null||!st.op||st.moi)st.acc=st.acc!=null&&st.moi&&st.op?st.acc:x;st.op=k;st.moi=true;st.vao=String(f(st.acc));st.bt=TP(st.acc,8)+' '+k}
 else if(k==='='||k==='%'){if(st.acc==null||!st.op)return;let x=+st.vao,r;if(k==='%'){r=st.op===':'?(x===0?null:st.acc/x*100):st.op==='×'?st.acc*x/100:st.op==='+'?st.acc+st.acc*x/100:st.acc-st.acc*x/100}else r=tinh(st.acc,st.op,x);st.bt=TP(st.acc,8)+' '+st.op+' '+TP(x,8)+(k==='%'?' %':'')+' =';if(r===null){st.loi=true;return}st.vao=String(f(r));st.acc=null;st.op=null;st.moi=true}}
function tinh(a,o,b){return o==='+'?a+b:o==='−'?a-b:o==='×'?a*b:(b===0?null:a/b)}
T({id:'m2toan_5_maytinh',lop:[5],bai:'Bài 42',ten:'Máy tính cầm tay: tính toán và tìm tỉ số phần trăm',mota:'Bấm các nút số và phép tính bên dưới như trên máy tính cầm tay; dấu phẩy là dấu thập phân. Tìm tỉ số phần trăm của 15 và 25: bấm 1 5 : 2 5 % được 60. Tìm 20% của 350: bấm 3 5 0 × 2 0 % được 70.',kt:[620,300],
 gv:gv('Làm quen với máy tính cầm tay; dùng máy tính để tính và tìm tỉ số phần trăm.',['Máy tính có những phím nào?','Muốn xoá để làm phép tính mới ta bấm phím nào?','Tìm tỉ số phần trăm của 15 và 25 bấm thế nào?','Vì sao vẫn cần biết ước lượng kết quả?'],['Bước 1: Giới thiệu phím số, phím phép tính, phím C, phím =.','Bước 2: HS bấm theo: 25,3 + 4,75 =.','Bước 3: Bấm 15 : 25 % để tìm tỉ số phần trăm.','Bước 4: Bấm 350 × 20 % để tìm giá trị phần trăm.'],['Dùng máy tính: 125 × 0,8 = ? (100)','42 : 56 % = ? (75)']),
 trangthai:()=>({vao:'0',acc:null,op:null,moi:false,loi:false,bt:''}),
 nut:['7','8','9',':','4','5','6','×','1','2','3','−','0',',','=','+','%','C'].map(MTP),
 ve:(v,st)=>{let s=RC(150,20,320,270,'#37474f','#263238',18,2)+RC(170,40,280,90,'#c5e1a5','#558b2f',8,2);
  s+=TX(440,66,st.bt||'',{c:14,a:'end',m:'#33691e',mono:1})+TX(440,112,st.loi?'Lỗi (chia cho 0)':String(st.vao).replace('.',','),{c:34,d:1,a:'end',m:'#1b5e20',mono:1});
  const K_=[['7','8','9',':'],['4','5','6','×'],['1','2','3','−'],['0',',','=','+']];K_.forEach((r,i)=>r.forEach((k,j)=>{s+=RC(176+j*68,146+i*34,60,28,'+−×:='.includes(k)?'#ff8a65':'#eceff1','#263238',6,1)+TX(206+j*68,166+i*34,k,{c:16,d:1})}));
  s+=TX(310,312,'Bấm các nút bên dưới (máy tính trong mô phỏng làm tròn đến 10 chữ số)',{c:12,m:'#546e7a'});return s},
 so:(v,st)=>[['Màn hình',st.loi?'Lỗi':String(st.vao).replace('.',',')]]});

/* Bài 45 – Thể tích của một hình */
const KHOI=[[[0,0,0],[1,0,0],[2,0,0],[0,1,0],[1,1,0],[2,1,0]],[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1]],[[0,0,0],[1,0,0],[2,0,0],[3,0,0],[0,0,1]],[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],[[0,0,0],[1,0,0],[2,0,0],[1,1,0],[1,0,1],[1,1,1]],[[0,0,0],[0,1,0],[0,2,0],[1,0,0],[1,1,0],[2,0,0]]];
const veKhoi=(L,ox,oy,e,f)=>{const dx=e*0.45,dy=e*0.32;let s='';const srt=L.slice().sort((p,q)=>(q[1]-p[1])||(p[2]-q[2])||(p[0]-q[0]));srt.forEach(([x,y,z])=>{const X=ox+x*e+y*dx,Y=oy-z*e-y*dy;s+=PG([[X,Y],[X+e,Y],[X+e,Y-e],[X,Y-e]],f,'#37474f',1.2)+PG([[X,Y-e],[X+e,Y-e],[X+e+dx,Y-e-dy],[X+dx,Y-e-dy]],'#fff59d','#37474f',1.2)+PG([[X+e,Y],[X+e+dx,Y-dy],[X+e+dx,Y-e-dy],[X+e,Y-e]],'#ffcc80','#37474f',1.2)});return s};
T({id:'m2toan_5_thetich',lop:[5],bai:'Bài 45',ten:'Thể tích của một hình: so sánh bằng số khối lập phương nhỏ',mota:'Hai hình A, B được xếp từ các khối lập phương nhỏ như nhau. Hình nào gồm nhiều khối hơn thì có thể tích lớn hơn. Bấm “Hình khác” để đổi cặp hình; bấm Chạy để đếm.',kt:[620,300],hoatHinh:true,
 gv:gv('Làm quen với biểu tượng thể tích; so sánh thể tích các hình bằng cách đếm khối lập phương đơn vị.',['Hình A gồm mấy khối lập phương nhỏ?','Hình B gồm mấy khối?','Hình nào có thể tích lớn hơn?','Hai hình có hình dạng khác nhau có thể có thể tích bằng nhau không?'],['Bước 1: HS đếm số khối của từng hình (chú ý khối bị che).','Bước 2: Bấm ▶ Chạy để kiểm tra kết quả đếm.','Bước 3: So sánh thể tích hai hình.','Bước 4: “Hình khác” – thi đếm nhanh.'],['Hình gồm 8 khối lập phương nhỏ xếp thành khối lớn có cạnh mấy khối? (2)','Tách một hình thành hai phần, thể tích hình bằng gì? (tổng thể tích hai phần)']),
 trangthai:()=>({a:0,b:3,tg:0}),buoc:(v,st,dt)=>{st.tg+=dt},nut:[{ten:'Hình khác',lam:(v,st)=>{st.a=R(0,KHOI.length-1);do{st.b=R(0,KHOI.length-1)}while(st.b===st.a);st.tg=0}}],
 ve:(v,st)=>{const A=KHOI[st.a],B=KHOI[st.b],xong=st.tg>=1;let s=veKhoi(A,70,200,40,'#ef9a9a')+veKhoi(B,360,200,40,'#90caf9')+TX(130,250,'Hình A',{c:16,d:1,m:'#c62828'})+TX(420,250,'Hình B',{c:16,d:1,m:'#1565c0'});
  s+=TX(310,284,xong?'A: '+A.length+' khối;  B: '+B.length+' khối  →  '+(A.length>B.length?'Thể tích hình A lớn hơn':A.length<B.length?'Thể tích hình B lớn hơn':'Hai hình có thể tích bằng nhau'):'Bấm ▶ Chạy để xem số khối',{c:16,d:1,m:'#37474f'});return s},
 so:(v,st)=>[['Hình A',KHOI[st.a].length+' khối'],['Hình B',KHOI[st.b].length+' khối']]});

/* Bài 46 – Xăng-ti-mét khối, đề-xi-mét khối: 1 dm³ = 1000 cm³ */
T({id:'m2toan_5_dm3',lop:[5],bai:'Bài 46',ten:'1 dm³ = 1000 cm³: xếp đầy hộp lập phương cạnh 1 dm',mota:'Bấm Chạy để xếp các khối 1 cm³ vào hộp lập phương cạnh 1 dm: mỗi lớp 10 × 10 = 100 khối, xếp 10 lớp được 1000 khối. Kéo thanh trượt để xem số lớp đã xếp.',kt:[620,330],hoatHinh:true,
 gv:gv('Nhận biết đơn vị đo thể tích cm³, dm³; quan hệ 1 dm³ = 1000 cm³.',['Khối lập phương cạnh 1 cm có thể tích bao nhiêu?','Một lớp đáy xếp được bao nhiêu khối 1 cm³?','Xếp mấy lớp thì đầy hộp?','1 dm³ bằng bao nhiêu cm³?'],['Bước 1: Giới thiệu khối 1 cm³ và hộp 1 dm³.','Bước 2: Bấm ▶ Chạy, đếm từng lớp 100 khối.','Bước 3: Kết luận 1 dm³ = 1000 cm³.','Bước 4: Đổi đơn vị: 2,5 dm³ = ? cm³.'],['3 dm³ = ? cm³ (3000)','5000 cm³ = ? dm³ (5)']),
 tham:{n:{min:0,max:10,buoc:1,mac:3,ten:'Số lớp đã xếp'}},trangthai:()=>({tg:-1}),khiDoi:(v,st)=>{st.tg=-1},buoc:(v,st,dt)=>{if(st.tg<0)st.tg=0;st.tg+=dt;v.n=Math.min(10,Math.floor(st.tg/0.12))},
 ve:(v,st)=>{const n=v.n,e=20,dx=9,dy=6.5,ox=60,oy=280;let s='';
  const P=(x,y,z)=>[ox+x*e+y*dx,oy-z*e-y*dy];const hop=(f,m,w)=>{const c=[[0,0,0],[10,0,0],[10,10,0],[0,10,0],[0,0,10],[10,0,10],[10,10,10],[0,10,10]].map(p=>P(...p));return [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].map(([i,j])=>LN(c[i][0],c[i][1],c[j][0],c[j][1],m,w,(i===3||j===3)?'5 4':0)).join('')};
  if(n>0){const top=n;s+=PG([P(0,0,0),P(10,0,0),P(10,0,top),P(0,0,top)],'#ffcc80','#e65100',1)+PG([P(10,0,0),P(10,10,0),P(10,10,top),P(10,0,top)],'#ffb74d','#e65100',1)+PG([P(0,0,top),P(10,0,top),P(10,10,top),P(0,10,top)],'#fff3e0','#e65100',1);
   for(let i=1;i<10;i++){const a=P(i,0,top),b=P(i,10,top),c=P(0,i,top),d=P(10,i,top);s+=LN(a[0],a[1],b[0],b[1],'#ffab91',0.6)+LN(c[0],c[1],d[0],d[1],'#ffab91',0.6);const f1=P(i,0,0),f2=P(i,0,top);s+=LN(f1[0],f1[1],f2[0],f2[1],'#ffab91',0.6)}for(let z=1;z<top;z++){const a=P(0,0,z),b=P(10,0,z),c=P(10,10,z);s+=LN(a[0],a[1],b[0],b[1],'#e65100',0.6)+LN(b[0],b[1],c[0],c[1],'#e65100',0.6)}}
  s+=hop('none','#263238',2);const q=P(0,0,0),q2=P(10,0,0);s+=TX((q[0]+q2[0])/2,q[1]+18,'1 dm = 10 cm',{c:13,d:1});
  s+=RC(370,40,240,250,'#fff','#cfd8dc',10,1.2)+TX(490,74,'Đã xếp '+n+' lớp',{c:17,d:1,m:'#e65100'})+TX(490,108,n+' × 100 = '+n*100+' cm³',{c:18,d:1,m:'#c62828'})+TX(490,140,'Mỗi lớp: 10 × 10 = 100 khối',{c:13,m:'#546e7a'});
  s+=TX(490,196,n===10?'1 dm³ = 1000 cm³':'Còn '+(10-n)+' lớp nữa',{c:n===10?22:15,d:1,m:n===10?'#1b5e20':'#546e7a'})+TX(490,232,'Khối nhỏ: cạnh 1 cm, thể tích 1 cm³',{c:12,m:'#757575'});return s},
 so:v=>[['Số khối 1 cm³',String(v.n*100)],['Bằng',TP(v.n/10,1)+' dm³']]});

/* Bài 47 – Mét khối: bảng đổi m³ – dm³ – cm³ */
T({id:'m2toan_5_m3',lop:[5],bai:'Bài 47',ten:'Mét khối: 1 m³ = 1000 dm³ = 1 000 000 cm³ (bảng đổi đơn vị)',mota:'Chọn số đo thể tích (m³). Hai đơn vị đo thể tích liền nhau hơn kém nhau 1000 lần nên mỗi đơn vị ứng với ba chữ số trong bảng. Đọc kết quả đổi ra dm³ và cm³.',kt:[620,300],
 gv:gv('Nhận biết đơn vị mét khối; quan hệ m³ – dm³ – cm³; đổi đơn vị đo thể tích.',['1 m³ bằng bao nhiêu dm³?','1 dm³ bằng bao nhiêu cm³?','Mỗi đơn vị đo thể tích ứng với mấy chữ số?','Đổi 2,5 m³ ra dm³, dấu phẩy dời mấy chữ số?'],['Bước 1: Hình dung khối 1 m³ (cạnh 1 m).','Bước 2: Đặt 1 m³, đọc bảng: 1000 dm³, 1 000 000 cm³.','Bước 3: Đặt số thập phân, đổi đơn vị.','Bước 4: Liên hệ: thể tích bể nước, phòng học.'],['2,5 m³ = ? dm³ (2500)','0,035 m³ = ? dm³ (35)']),
 tham:{x:{min:0.001,max:20,buoc:0.001,mac:2.5,ten:'Thể tích',dv:'m³'}},
 ve:v=>{const x=v.x,m=Math.round(x*1e3);let s='';const U=['m³','dm³','cm³'],cw=150,x0=80;U.forEach((u,i)=>s+=RC(x0+i*cw,40,cw,30,'#e8eaf6','#5c6bc0',0,1)+TX(x0+i*cw+cw/2,61,u,{c:16,d:1})+RC(x0+i*cw,70,cw,50,'#fff','#5c6bc0',0,1));
  const ng=Math.floor(m/1000),dm=m%1000,sng=String(ng),sdm=String(dm).padStart(3,'0');for(let i=0;i<sng.length;i++)s+=TX(x0+cw-(sng.length-i)*36-6+18,106,sng[i],{c:26,d:1,m:'#c62828'});for(let i=0;i<3;i++)s+=TX(x0+cw+16+i*44+18,106,sdm[i],{c:26,d:1,m:'#1565c0'});for(let i=0;i<3;i++)s+=TX(x0+2*cw+16+i*44+18,106,'0',{c:26,d:1,m:'#bdbdbd'});
  s+=TX(x0+cw-2,108,',',{c:30,d:1,m:'#263238'});s+=TX(310,170,TP(x,3)+' m³ = '+NS(m)+' dm³ = '+NS(m*1000)+' cm³',{c:20,d:1,m:'#1b5e20'})+TX(310,206,'1 m³ = 1000 dm³;   1 dm³ = 1000 cm³;   1 m³ = 1 000 000 cm³',{c:14,m:'#37474f'})+TX(310,236,'Đổi m³ sang dm³: dời dấu phẩy sang phải 3 chữ số (nhân với 1000).',{c:13,m:'#6a1b9a'});return s},
 so:v=>{const m=Math.round(v.x*1e3);return [['dm³',NS(m)],['cm³',NS(m*1000)]]}});

/* Bài 49 – Hình khai triển của hình trụ */
T({id:'m2toan_5_trukhai',lop:[5],bai:'Bài 49',ten:'Hình khai triển của hình trụ: một hình chữ nhật và hai hình tròn',mota:'Chọn bán kính đáy và chiều cao, bấm Chạy: mặt xung quanh của hình trụ được trải phẳng thành hình chữ nhật có chiều dài bằng chu vi đáy (2 × 3,14 × r) và chiều rộng bằng chiều cao; hai đáy là hai hình tròn.',kt:[620,340],hoatHinh:true,
 gv:gv('Nhận biết hình khai triển của hình lập phương, hình hộp chữ nhật, hình trụ.',['Hình trụ có mấy mặt đáy? Mặt đáy là hình gì?','Trải mặt xung quanh ra được hình gì?','Chiều dài hình chữ nhật đó bằng độ dài nào của hình trụ?','Muốn gấp lại thành hình trụ cần những mảnh nào?'],['Bước 1: Quan sát hình trụ (hộp sữa, lon nước).','Bước 2: Bấm ▶ Chạy để trải mặt xung quanh.','Bước 3: Đo: chiều dài hình chữ nhật = chu vi đáy.','Bước 4: HS cắt giấy tạo hình khai triển và gấp lại.'],['Đáy bán kính 2 cm, chiều dài mặt xung quanh khi trải ra? (12,56 cm)','Hình khai triển hình trụ gồm những hình gì? (1 hình chữ nhật, 2 hình tròn)']),
 tham:{r:{min:1,max:3,buoc:0.5,mac:2,ten:'Bán kính r',dv:'cm'},h:{min:2,max:6,buoc:0.5,mac:4,ten:'Chiều cao h',dv:'cm'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const k=24,r=v.r*k,h=v.h*k,C=2*3.14*v.r,u0=Math.min(1,st.tg/1.4),u=u0*u0*(3-2*u0),x0=90,y0=60;let s='';
  if(u<1){const cx=x0+r,ry=r*0.32;s+=`<ellipse cx="${N(cx)}" cy="${N(y0+h)}" rx="${N(r)}" ry="${N(ry)}" fill="#bbdefb" stroke="#1565c0" stroke-width="1.5"/>`+RC(cx-r,y0,2*r,h,'#90caf9','none')+LN(cx-r,y0,cx-r,y0+h,'#1565c0',1.5)+LN(cx+r,y0,cx+r,y0+h,'#1565c0',1.5)+`<ellipse cx="${N(cx)}" cy="${N(y0)}" rx="${N(r)}" ry="${N(ry)}" fill="#e3f2fd" stroke="#1565c0" stroke-width="1.5"/>`;
   if(u>0){const W=Math.min(300,C*k*0.5)*u;s+=RC(cx+r,y0,W,h,'rgba(144,202,249,.8)','#1565c0',0,1.5)+TX(cx+r+W/2,y0+h/2,'đang trải…',{c:12,m:'#0d47a1'})}}
  else{const sc=Math.min(1,400/(C*k),300/((4*v.r+v.h)*k+40));const Wd=C*k*sc,hd=h*sc,rd=r*sc,xa=20,ya=14,yr=ya+2*rd+20;
   s+=CI(xa+Wd/2,ya+rd,rd,'#e3f2fd','#1565c0',1.5)+RC(xa,yr,Wd,hd,'#90caf9','#1565c0',0,2)+CI(xa+Wd/2,yr+hd+rd,rd,'#e3f2fd','#1565c0',1.5);
   s+=TX(xa+Wd/2,yr+hd/2+5,'mặt xung quanh',{c:12,m:'#0d47a1'})+TX(xa+Wd+6,yr+hd/2+4,'h = '+TP(v.h,1)+' cm',{c:12,a:'start',d:1,m:'#c62828'})+TX(xa+Wd/2+rd+6,ya+rd+4,'đáy r = '+TP(v.r,1)+' cm',{c:11,a:'start',m:'#1565c0'})+TX(xa+Wd/2,yr-6,'dài = chu vi đáy ≈ '+TP(C,2)+' cm',{c:12,d:1,m:'#2e7d32'});if(sc<1)s+=TX(xa,334,'(hình thu nhỏ để vừa khung)',{c:11,a:'start',m:'#757575'})}
  s+=RC(440,180,170,140,'#fff','#cfd8dc',10,1.2)+TX(525,206,'Hình khai triển gồm:',{c:12.5,d:1})+TX(525,232,'1 hình chữ nhật',{c:12.5})+TX(525,254,'2 hình tròn bán kính '+TP(v.r,1)+' cm',{c:12.5})+TX(525,284,'Dài = 2 × 3,14 × '+TP(v.r,1),{c:12,m:'#2e7d32'})+TX(525,302,'= '+TP(2*3.14*v.r,2)+' cm',{c:12,m:'#2e7d32'});return s},
 so:v=>[['Chiều dài HCN (chu vi đáy)',TP(2*3.14*v.r,2)+' cm'],['Chiều rộng HCN',TP(v.h,1)+' cm']]});

/* Bài 50 – Diện tích xung quanh, toàn phần hình hộp chữ nhật */
T({id:'m2toan_5_sxqhop',lop:[5],bai:'Bài 50',ten:'Diện tích xung quanh hình hộp chữ nhật: trải 4 mặt bên thành một hình chữ nhật',mota:'Chọn chiều dài a, chiều rộng b, chiều cao c. Bấm Chạy: bốn mặt bên được trải phẳng nối tiếp nhau thành một hình chữ nhật có chiều dài bằng chu vi đáy, chiều rộng bằng chiều cao. Sxq = (a + b) × 2 × c; Stp = Sxq + 2 × a × b.',kt:[620,340],hoatHinh:true,
 gv:gv('Tính diện tích xung quanh, diện tích toàn phần của hình hộp chữ nhật.',['Diện tích xung quanh gồm những mặt nào?','Trải 4 mặt bên ra được hình gì? Kích thước bao nhiêu?','Diện tích toàn phần khác diện tích xung quanh thế nào?','Vận dụng: làm cái hộp không nắp cần bao nhiêu giấy?'],['Bước 1: Nhận biết 4 mặt bên, 2 mặt đáy.','Bước 2: Bấm ▶ Chạy trải 4 mặt bên.','Bước 3: Lập công thức Sxq, Stp.','Bước 4: Bài toán thực tế (thùng không nắp: Sxq + 1 đáy).'],['a = 5, b = 3, c = 4: Sxq = ? (64)','Stp của hình trên? (94)']),
 tham:{a:{min:2,max:8,buoc:1,mac:5,ten:'Chiều dài a',dv:'cm'},b:{min:1,max:6,buoc:1,mac:3,ten:'Chiều rộng b',dv:'cm'},c:{min:1,max:6,buoc:1,mac:4,ten:'Chiều cao c',dv:'cm'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=v.a,b=v.b,c=v.c,k=Math.min(20,540/(2*(a+b))),u=Math.min(1,st.tg/1.2),x0=40,y0=200;let s='';const F=[[a,'#ef9a9a'],[b,'#90caf9'],[a,'#a5d6a7'],[b,'#ffe082']];
  if(u<0.05){const e=k,dx=b*k*0.5,dy=b*k*0.35,X=120,Y=180;s+=PG([[X,Y],[X+a*e,Y],[X+a*e,Y-c*e],[X,Y-c*e]],'#ef9a9a','#37474f',1.5)+PG([[X+a*e,Y],[X+a*e+dx,Y-dy],[X+a*e+dx,Y-c*e-dy],[X+a*e,Y-c*e]],'#90caf9','#37474f',1.5)+PG([[X,Y-c*e],[X+a*e,Y-c*e],[X+a*e+dx,Y-c*e-dy],[X+dx,Y-c*e-dy]],'#eceff1','#37474f',1.5);s+=TX(X+a*e/2,Y+18,'a = '+a,{c:12,d:1})+TX(X+a*e+dx/2+12,Y-dy/2+12,'b = '+b,{c:12,d:1,a:'start'})+TX(X-8,Y-c*e/2,'c = '+c,{c:12,d:1,a:'end'})}
  else{let x=x0;F.forEach((f,i)=>{const w=f[0]*k*Math.min(1,u*1.2);s+=RC(x,y0-c*k,w,c*k,f[1],'#37474f',0,1.5)+TX(x+w/2,y0-c*k/2+4,String(f[0]),{c:12,d:1});x+=w});s+=NGOAC(x0,x,y0+4,20,'chu vi đáy = ('+a+' + '+b+') × 2 = '+2*(a+b)+' cm',{duoi:1,c:12,m:'#2e7d32'})+TX(x+6,y0-c*k/2,'c = '+c,{c:12,d:1,a:'start',m:'#c62828'})}
  const sxq=2*(a+b)*c,stp=sxq+2*a*b;s+=RC(40,250,560,82,'#f3e5f5','#ce93d8',10,1.2)+TX(320,276,'Sxq = ('+a+' + '+b+') × 2 × '+c+' = '+sxq+' cm²',{c:17,d:1,m:'#4a148c'})+TX(320,306,'Stp = '+sxq+' + 2 × '+a+' × '+b+' = '+stp+' cm²',{c:17,d:1,m:'#c62828'});return s},
 so:v=>[['Sxq',2*(v.a+v.b)*v.c+' cm²'],['Stp',2*(v.a+v.b)*v.c+2*v.a*v.b+' cm²']]});

/* Bài 51 – Hình lập phương: hình khai triển, Sxq, Stp */
T({id:'m2toan_5_sxqlp',lop:[5],bai:'Bài 51',ten:'Diện tích xung quanh, toàn phần hình lập phương (hình khai triển)',mota:'Chọn cạnh a. Hình khai triển của hình lập phương gồm 6 hình vuông bằng nhau. Bấm Chạy để tô lần lượt 4 mặt bên (Sxq = a × a × 4) rồi thêm 2 mặt đáy (Stp = a × a × 6).',kt:[620,330],hoatHinh:true,
 gv:gv('Tính diện tích xung quanh, diện tích toàn phần của hình lập phương.',['Hình lập phương có mấy mặt? Các mặt có đặc điểm gì?','Diện tích một mặt tính thế nào?','Sxq gồm mấy mặt? Stp gồm mấy mặt?','Cạnh gấp lên 2 lần thì Stp gấp mấy lần?'],['Bước 1: Quan sát hình khai triển 6 hình vuông.','Bước 2: Bấm ▶ Chạy, đếm mặt bên rồi mặt đáy.','Bước 3: Lập công thức.','Bước 4: Vận dụng tính diện tích giấy dán hộp quà.'],['a = 5 cm: Sxq = ? (100 cm²)','a = 5 cm: Stp = ? (150 cm²)']),
 tham:{a:{min:1,max:10,buoc:1,mac:5,ten:'Cạnh a',dv:'cm'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=v.a,e=52,x0=30,y0=40,h=Math.min(6,Math.floor(st.tg/0.3));let s='';const P=[[0,1,'bên'],[1,1,'bên'],[2,1,'bên'],[3,1,'bên'],[1,0,'đáy'],[1,2,'đáy']];
  P.forEach((p,i)=>{const t=i<h;s+=RC(x0+p[0]*e,y0+p[1]*e,e,e,t?(i<4?'#80cbc4':'#ffcc80'):'#fff','#37474f',0,1.6)+(t?TX(x0+p[0]*e+e/2,y0+p[1]*e+e/2+5,p[2],{c:12,d:1}):'')});s+=TX(x0,y0+3*e+20,'cạnh a = '+a+' cm',{c:13,d:1,a:'start',m:'#c62828'});
  s+=RC(260,40,350,250,'#fff','#cfd8dc',10,1.2)+TX(435,74,'Một mặt: '+a+' × '+a+' = '+a*a+' cm²',{c:16})+TX(435,120,'Sxq = '+a+' × '+a+' × 4 = '+a*a*4+' cm²',{c:18,d:1,m:'#00695c'})+TX(435,160,'Stp = '+a+' × '+a+' × 6 = '+a*a*6+' cm²',{c:18,d:1,m:'#e65100'})+TX(435,206,'Đã tô: '+h+' mặt',{c:14,m:'#546e7a'})+TX(435,240,'(xanh: 4 mặt bên, cam: 2 mặt đáy)',{c:12,m:'#757575'});return s},
 so:v=>[['Sxq',v.a*v.a*4+' cm²'],['Stp',v.a*v.a*6+' cm²']]});

/* Bài 53 – Thể tích hình lập phương */
T({id:'m2toan_5_vlp',lop:[5],bai:'Bài 53',ten:'Thể tích hình lập phương: V = a × a × a',mota:'Chọn cạnh a (cm). Bấm Chạy để xếp các khối 1 cm³: mỗi lớp a × a khối, xếp a lớp. Thể tích hình lập phương V = a × a × a.',kt:[620,330],hoatHinh:true,
 gv:gv('Tính thể tích hình lập phương.',['Một lớp có bao nhiêu khối 1 cm³?','Xếp bao nhiêu lớp thì đầy?','Công thức tính thể tích hình lập phương?','Cạnh gấp lên 2 lần thì thể tích gấp mấy lần?'],['Bước 1: Chọn a = 3, bấm ▶ Chạy, đếm số khối.','Bước 2: Lập công thức V = a × a × a.','Bước 3: So sánh a = 2 và a = 4 (thể tích gấp 8 lần).','Bước 4: Vận dụng tính thể tích hộp quà, khối gỗ.'],['a = 4 cm: V = ? (64 cm³)','a = 1,5 dm: V = ? (3,375 dm³)']),
 tham:{a:{min:1,max:6,buoc:1,mac:3,ten:'Cạnh a',dv:'cm'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=v.a,e=Math.min(40,190/a),tot=a*a*a,h=Math.min(tot,Math.floor(st.tg/(1.2/tot))),L=[];for(let i=0;i<h;i++){const z=Math.floor(i/(a*a)),r=i%(a*a);L.push([r%a,Math.floor(r/a),z])}
  let s=veKhoi(L,60,290,e,'#80deea');const dx=e*0.45,dy=e*0.32;const P=(x,y,z)=>[60+x*e+y*dx,290-z*e-y*dy];const c=[[0,0,0],[a,0,0],[a,a,0],[0,a,0],[0,0,a],[a,0,a],[a,a,a],[0,a,a]].map(p=>P(...p));
  [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([i,j])=>s+=LN(c[i][0],c[i][1],c[j][0],c[j][1],'#37474f',1.2,'4 3'));
  s+=RC(360,40,250,250,'#fff','#cfd8dc',10,1.2)+TX(485,76,'Đã xếp: '+h+' khối',{c:16,d:1,m:'#00838f'})+TX(485,110,'Mỗi lớp: '+a+' × '+a+' = '+a*a+' khối',{c:14})+TX(485,136,'Số lớp: '+a,{c:14})+TX(485,184,'V = '+a+' × '+a+' × '+a+' = '+tot+' cm³',{c:19,d:1,m:'#c62828'})+TX(485,226,'V = a × a × a',{c:16,d:1,m:'#4a148c'});return s},
 so:v=>[['Thể tích',v.a*v.a*v.a+' cm³']]});

/* Bài 59 – Vận tốc */
T({id:'m2toan_5_vantoc',lop:[5],bai:'Bài 59',ten:'Vận tốc: quãng đường đi được trong một đơn vị thời gian',mota:'Xe đạp và xe máy xuất phát cùng lúc. Chọn quãng đường mỗi xe đi được trong 1 giờ (vận tốc). Bấm Chạy: sau mỗi giờ, xe nhanh hơn đi được quãng đường dài hơn. Vận tốc v = s : t (km/giờ).',kt:[620,310],hoatHinh:true,
 gv:gv('Hiểu khái niệm vận tốc, đơn vị km/giờ, m/phút, m/giây; tính vận tốc v = s : t.',['Sau 1 giờ, mỗi xe đi được bao nhiêu ki-lô-mét?','Xe nào đi nhanh hơn? Vì sao?','Vận tốc của xe máy là bao nhiêu?','Muốn tính vận tốc ta làm thế nào?'],['Bước 1: Đặt vận tốc hai xe, bấm ▶ Chạy.','Bước 2: Đọc quãng đường sau 1, 2, 3 giờ.','Bước 3: Lập công thức v = s : t.','Bước 4: Bài toán: ô tô đi 120 km trong 3 giờ, vận tốc?'],['Đi 120 km trong 3 giờ, v = ? (40 km/giờ)','Đi 600 m trong 2 phút, v = ? (300 m/phút)']),
 tham:{v1:{min:5,max:20,buoc:1,mac:12,ten:'Xe đạp',dv:'km/giờ'},v2:{min:20,max:60,buoc:5,mac:35,ten:'Xe máy',dv:'km/giờ'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const t=Math.min(3,Math.round(st.tg*15)/10),k=540/180,x0=40;let s='';s+=MUI(30,210,610,210,'#263238',1.5);for(let x=0;x<=180;x+=20)s+=LN(x0+x*k,205,x0+x*k,215,'#263238',1.2)+TX(x0+x*k,232,x+' km',{c:10});
  const s1=v.v1*t,s2=v.v2*t;const xe=(x,y,c,lb)=>RC(x-26,y-12,30,14,c,'#263238',4,1)+CI(x-20,y+4,5,'#37474f','none')+CI(x-2,y+4,5,'#37474f','none')+TX(x-10,y-18,lb,{c:11,d:1,m:c});
  s+=LN(x0,80,x0+s1*k,80,'#43a047',3)+xe(x0+s1*k,74,'#2e7d32','xe đạp')+LN(x0,160,x0+s2*k,160,'#e53935',3)+xe(x0+s2*k,154,'#c62828','xe máy');
  for(let h=1;h<=Math.floor(t+1e-9);h++){s+=CI(x0+v.v1*h*k,80,4,'#2e7d32','none')+TX(x0+v.v1*h*k,100,h+' giờ',{c:10,m:'#2e7d32'})+CI(x0+v.v2*h*k,160,4,'#c62828','none')+TX(x0+v.v2*h*k,180,h+' giờ',{c:10,m:'#c62828'})}
  s+=TX(310,262,'Sau '+TP(t,1)+' giờ: xe đạp đi '+TP(s1,1)+' km; xe máy đi '+TP(s2,1)+' km',{c:15,d:1,m:'#37474f'})+TX(310,292,'Vận tốc = quãng đường : thời gian  →  v = s : t',{c:15,d:1,m:'#4a148c'});return s},
 so:v=>[['Vận tốc xe đạp',v.v1+' km/giờ'],['Vận tốc xe máy',v.v2+' km/giờ'],['Sau 3 giờ',v.v1*3+' km và '+v.v2*3+' km']]});

/* ======================================================================
   BỔ SUNG – các bài kiến thức mới còn lại (Toán 2–5)
   ====================================================================== */
/* Toán 2 – Bài 12: Bảng trừ (qua 10) */
T({id:'m2toan_2_bangtru',lop:[2],bai:'Bài 12',ten:'Bảng trừ (qua 10): đếm lùi trên tia số qua mốc 10',mota:'Chọn số bị trừ (11–18) và số trừ. Bấm Chạy: con ếch nhảy lùi từng bước trên tia số, qua mốc 10 rồi đến kết quả. Bảng trừ bên phải tô sáng phép trừ đang xét; các phép trừ cùng số bị trừ xếp thành một cột.',kt:[620,340],hoatHinh:true,
 gv:gv('Thuộc bảng trừ (qua 10) trong phạm vi 20; vận dụng tính nhẩm.',['Từ 14 lùi mấy bước thì đến 10?','Lùi tiếp mấy bước nữa? Kết quả là bao nhiêu?','Trong cột số bị trừ 14, số trừ tăng thì hiệu thế nào?','Dựa vào bảng cộng nào để nhớ nhanh 14 − 6?'],['Bước 1: Chọn 14 − 6, HS dự đoán.','Bước 2: Bấm ▶ Chạy, đếm bước lùi qua 10.','Bước 3: Đọc cột bảng trừ có số bị trừ 14, nhận xét.','Bước 4: Thi đọc thuộc bảng trừ.'],['16 − 9 = ? (7)','13 − … = 5 (8)']),
 tham:{a:{min:11,max:18,buoc:1,mac:14,ten:'Số bị trừ'},b:{min:2,max:9,buoc:1,mac:6,ten:'Số trừ'}},trangthai:()=>({tg:0}),khiDoi:(v,st)=>{if(v.b<=v.a-10)v.b=v.a-9;st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st)=>{const a=v.a,b=Math.max(v.b,a-9),px=x=>30+x*17,j=Math.min(b,Math.floor(st.tg/0.15)),u=(st.tg/0.15)%1;let s=MUI(20,120,380,120,'#263238',1.6);
  for(let x=0;x<=20;x++)s+=LN(px(x),114,px(x),126,'#263238',x===10?2.4:1)+TX(px(x),144,String(x),{c:11,d:x===10||x===a||x===a-b,m:x===10?'#c62828':'#263238'});
  for(let i=0;i<j;i++){const x1=px(a-i),x2=px(a-i-1);s+=`<path d="M${N(x1)} 112 Q${N((x1+x2)/2)} ${a-i-1>=10?84:70} ${N(x2)} 112" fill="none" stroke="${a-i-1>=10?'#1e88e5':'#43a047'}" stroke-width="1.8"/>`}
  const pos=a-j;s+=CI(px(pos),104,8,'#66bb6a','#2e7d32',1.5);
  s+=TX(200,180,a+' − '+b+' = '+(j>=b?a-b:'?'),{c:26,d:1,m:'#1b5e20'})+TX(200,212,'Lùi '+(a-10)+' bước (xanh dương) đến 10, lùi tiếp '+(b-a+10)+' bước (xanh lá)',{c:13,m:'#37474f'});
  const gx=400;s+=TX(505,24,'Bảng trừ (qua 10)',{c:13,d:1,m:'#6a1b9a'});for(let m=11;m<=18;m++){const cx=gx+(m-11)*27;s+=TX(cx+12,44,String(m),{c:11,d:1,m:'#6a1b9a'});let r=0;for(let k=m-9;k<=9;k++){const y=52+r*31;const hl=m===a&&k===b;s+=RC(cx,y,25,29,hl?'#ffd54f':'#f3e5f5','#ce93d8',3,1)+TX(cx+12.5,y+12,m+'−'+k,{c:8.5,m:'#4a148c'})+TX(cx+12.5,y+25,String(m-k),{c:10.5,d:1});r++}}return s},
 so:v=>{const b=Math.max(v.b,v.a-9);return [['Phép trừ',v.a+' − '+b+' = '+(v.a-b)]]}});

cotCT({id:'m2toan_2_tru2cs',lop:2,bai:'Bài 23',op:'-',nho:{min:1,max:1},a:[20,99,72],b:[10,99,38],ten:'Phép trừ (có nhớ) số có hai chữ số cho số có hai chữ số – đặt tính',mota:'Bấm Bước tiếp hoặc Chạy: hàng đơn vị không trừ được thì lấy thêm 10 rồi trừ, nhớ 1 vào chữ số hàng chục của số trừ; sau đó trừ hàng chục.',
 gv:gv('Đặt tính và thực hiện phép trừ (có nhớ) số có hai chữ số cho số có hai chữ số.',['2 có trừ được 8 không?','Lấy 12 trừ 8 được mấy? Nhớ mấy?','Số nhớ cộng vào đâu?','Thử lại bằng phép cộng thế nào?'],['Bước 1: HS đặt tính 72 − 38.','Bước 2: Bấm “Bước tiếp”, nói từng bước.','Bước 3: Xem ô Thử lại.','Bước 4: “Số khác” để luyện.'],['72 − 38 = ? (34)','60 − 27 = ? (33)'])});

T({id:'m2toan_2_so3cs',lop:[2],bai:'Bài 51',ten:'Số có ba chữ số: trăm, chục, đơn vị bằng khối hình',mota:'Kéo ba thanh trượt để lấy số tấm trăm, thanh chục và khối đơn vị. Số được viết theo thứ tự trăm – chục – đơn vị và đọc thành lời; chữ số 0 ở hàng chục đọc là “linh”.',kt:[620,330],
 gv:gv('Đọc, viết, nhận biết cấu tạo số có ba chữ số.',['Có mấy trăm, mấy chục, mấy đơn vị?','Viết số đó thế nào?','Đọc số đó thế nào?','Khi không có chục nào, đọc thế nào?'],['Bước 1: GV đặt 2 trăm, 4 chục, 6 đơn vị – HS viết, đọc.','Bước 2: HS lên đặt khối theo số GV đọc.','Bước 3: Đặt số chục = 0 để luyện đọc “linh”.','Bước 4: Trò chơi đọc – viết số.'],['3 trăm, 0 chục, 5 đơn vị là số nào? (305 – ba trăm linh năm)','Số 470 gồm mấy trăm, mấy chục? (4 trăm, 7 chục)']),
 tham:{t:{min:1,max:9,buoc:1,mac:2,ten:'Trăm'},c:{min:0,max:9,buoc:1,mac:4,ten:'Chục'},d:{min:0,max:9,buoc:1,mac:6,ten:'Đơn vị'}},
 ve:v=>{const n=v.t*100+v.c*10+v.d;let s='';for(let i=0;i<v.t;i++)s+=V.tram(20+(i%5)*56+(i>=5?28:0),20+Math.floor(i/5)*56,5);for(let i=0;i<v.c;i++)s+=V.chuc(330+i*15,20,10);for(let i=0;i<v.d;i++)s+=V.dv(480+(i%3)*16,20+Math.floor(i/3)*16,12);
  s+=TX(150,150,v.t+' trăm',{c:14,d:1,m:'#2e7d32'})+TX(395,150,v.c+' chục',{c:14,d:1,m:'#1565c0'})+TX(505,150,v.d+' đơn vị',{c:14,d:1,m:'#ef6c00'});
  s+=RC(110,170,400,60,'#fff','#90a4ae',0,1);[['Trăm',v.t,'#2e7d32'],['Chục',v.c,'#1565c0'],['Đơn vị',v.d,'#ef6c00']].forEach((z,i)=>s+=LN(110+i*133.3,170,110+i*133.3,230,'#90a4ae',1)+TX(176+i*133.3,188,z[0],{c:12})+TX(176+i*133.3,222,String(z[1]),{c:26,d:1,m:z[2]}));
  s+=TX(310,268,'Viết: '+n,{c:24,d:1})+TX(310,304,'Đọc: '+docSoLon(n),{c:17,m:'#4a148c'});return s},
 so:v=>{const n=v.t*100+v.c*10+v.d;return [['Số',String(n)],['Đọc',docSoLon(n)]]}});

cotCT({id:'m2toan_2_cong1000kn',lop:2,bai:'Bài 59',op:'+',khongnho:1,nho:{max:0},a:[100,899,352],b:[10,699,416],tong:999,ten:'Phép cộng (không nhớ) trong phạm vi 1000 – đặt tính',mota:'Chọn hai số (các chữ số cùng hàng cộng lại không quá 9). Bấm Bước tiếp hoặc Chạy: cộng lần lượt đơn vị với đơn vị, chục với chục, trăm với trăm.',
 gv:gv('Đặt tính và thực hiện phép cộng (không nhớ) trong phạm vi 1000.',['Đặt tính thế nào cho thẳng hàng?','Cộng hàng nào trước?','Vì sao phép cộng này không có nhớ?','Thử lại thế nào?'],['Bước 1: HS đặt tính 352 + 416.','Bước 2: Bấm “Bước tiếp”, nói theo từng hàng.','Bước 3: Đối chiếu kết quả.','Bước 4: “Số khác” để luyện.'],['352 + 416 = ? (768)','205 + 34 = ? (239)'])});
cotCT({id:'m2toan_2_tru1000kn',lop:2,bai:'Bài 61',op:'-',khongnho:1,nho:{max:0},a:[100,999,786],b:[10,999,452],ten:'Phép trừ (không nhớ) trong phạm vi 1000 – đặt tính',mota:'Chọn hai số (mỗi chữ số của số trừ không lớn hơn chữ số cùng hàng của số bị trừ). Bấm Bước tiếp hoặc Chạy: trừ lần lượt đơn vị, chục, trăm.',
 gv:gv('Đặt tính và thực hiện phép trừ (không nhớ) trong phạm vi 1000.',['Đặt tính thế nào?','Trừ hàng nào trước?','Vì sao không phải nhớ?','Thử lại bằng phép cộng thế nào?'],['Bước 1: HS đặt tính 786 − 452.','Bước 2: Bấm “Bước tiếp”.','Bước 3: Xem ô Thử lại.','Bước 4: Luyện thêm.'],['786 − 452 = ? (334)','598 − 73 = ? (525)'])});

/* Toán 3 – Bài 27: Giảm một số đi một số lần */
T({id:'m2toan_3_giam',lop:[3],bai:'Bài 27',ten:'Giảm một số đi một số lần – sơ đồ đoạn thẳng',mota:'Chọn số a và số lần n. Đoạn thẳng dài a được chia thành n phần bằng nhau; giảm a đi n lần thì còn lại một phần: a : n. Phân biệt với “bớt đi n đơn vị” (a − n).',kt:[620,320],
 gv:gv('Biết giảm một số đi một số lần (chia), phân biệt với bớt đi một số đơn vị (trừ).',['Đoạn thẳng được chia thành mấy phần bằng nhau?','Giảm 12 đi 3 lần còn bao nhiêu?','Giảm đi 3 lần khác bớt đi 3 đơn vị thế nào?','Muốn giảm một số đi nhiều lần ta làm phép tính gì?'],['Bước 1: Đặt a = 12, n = 3, quan sát sơ đồ.','Bước 2: HS nêu phép tính 12 : 3 = 4.','Bước 3: So sánh với 12 − 3 = 9 (dòng dưới).','Bước 4: Giải bài toán thực tế.'],['Giảm 24 đi 4 lần? (6)','Bớt 24 đi 4 đơn vị? (20)']),
 tham:{a:{min:4,max:48,buoc:1,mac:12,ten:'Số a'},n:{min:2,max:8,buoc:1,mac:3,ten:'Số lần n'}},khiDoi:v=>{let a=v.a-v.a%v.n;while(a<4)a+=v.n;v.a=a},
 ve:v=>{const a=Math.max(v.n,v.a-v.a%v.n),n=v.n,q=a/n,k=480/a,x0=60;let s='';
  for(let i=0;i<n;i++)s+=DOAN(x0+i*q*k,x0+(i+1)*q*k,90,i===0?'#e53935':'#90a4ae');s+=NGOAC(x0,x0+a*k,80,22,String(a),{c:14})+NGOAC(x0,x0+q*k,102,24,'? ('+q+')',{duoi:1,c:13,m:'#c62828'});
  s+=TX(310,180,'Giảm '+a+' đi '+n+' lần: '+a+' : '+n+' = '+q,{c:22,d:1,m:'#1b5e20'})+TX(310,216,'(chia cho số lần)',{c:13,m:'#546e7a'});
  s+=DOAN(x0,x0+(a-n)*k,262,'#1e88e5')+LN(x0+(a-n)*k,262,x0+a*k,262,'#bdbdbd',4,'4 3')+TX(310,296,'Còn “bớt '+a+' đi '+n+' đơn vị” thì: '+a+' − '+n+' = '+(a-n),{c:15,m:'#1565c0'});return s},
 so:v=>{const a=Math.max(v.n,v.a-v.a%v.n);return [['Giảm n lần',a+' : '+v.n+' = '+a/v.n],['Bớt n đơn vị',a+' − '+v.n+' = '+(a-v.n)]]}});

/* Toán 3 – Bài 59: Các số có năm chữ số, số 100 000 */
T({id:'m2toan_3_so5cs',lop:[3],bai:'Bài 59',ten:'Số có năm chữ số: thẻ 10 000, 1000, 100, 10, 1',mota:'Kéo năm thanh trượt để chọn số thẻ mỗi loại. Số được viết theo hàng chục nghìn – nghìn – trăm – chục – đơn vị và đọc thành lời. Khi đủ 10 thẻ 10 000 ta được số 100 000.',kt:[620,330],
 gv:gv('Đọc, viết, nhận biết cấu tạo số có năm chữ số; số 100 000.',['Có mấy thẻ 10 000? Mấy thẻ 1000?','Viết số đó thế nào?','Đọc số đó thế nào (tách lớp)?','10 thẻ 10 000 là bao nhiêu?'],['Bước 1: Đặt 4 – 2 – 3 – 1 – 6, HS viết 42 316.','Bước 2: HS đọc số, nêu giá trị từng chữ số.','Bước 3: Đặt hàng có chữ số 0 để luyện đọc.','Bước 4: Kéo chục nghìn lên 10 – giới thiệu số 100 000.'],['Số gồm 7 chục nghìn, 5 trăm, 3 đơn vị? (70 503)','Đọc 100 000 (một trăm nghìn)']),
 tham:{cn:{min:1,max:10,buoc:1,mac:4,ten:'Thẻ 10 000'},ng:{min:0,max:9,buoc:1,mac:2,ten:'Thẻ 1000'},tr:{min:0,max:9,buoc:1,mac:3,ten:'Thẻ 100'},ch:{min:0,max:9,buoc:1,mac:1,ten:'Thẻ 10'},dv:{min:0,max:9,buoc:1,mac:6,ten:'Thẻ 1'}},
 khiDoi:v=>{if(v.cn===10){v.ng=0;v.tr=0;v.ch=0;v.dv=0}},
 ve:v=>{const C=[[v.cn,10000,'#ef9a9a'],[v.ng,1000,'#ffcc80'],[v.tr,100,'#a5d6a7'],[v.ch,10,'#90caf9'],[v.dv,1,'#ce93d8']];let s='';
  C.forEach((c,i)=>{for(let j=0;j<c[0];j++){const x=20+i*120,y=20+j*14;s+=RC(x+j*2,y,96,26,c[2],'#455a64',4,1)+TX(x+j*2+48,y+18,NS(c[1]),{c:12,d:1})}});
  const n=v.cn===10?100000:v.cn*10000+v.ng*1000+v.tr*100+v.ch*10+v.dv;s+=RC(20,190,580,40,'#fff','#90a4ae',0,1);['Chục nghìn','Nghìn','Trăm','Chục','Đơn vị'].forEach((h,i)=>s+=TX(78+i*116,206,h,{c:11,m:'#546e7a'})+TX(78+i*116,226,v.cn===10?'':String(C[i][0]),{c:16,d:1}));if(v.cn===10)s+=RC(22,212,576,17,'#fff','none')+TX(310,226,'10 chục nghìn = 1 trăm nghìn = 100 000 (số có sáu chữ số)',{c:14,d:1,m:'#c62828'});
  s+=TX(310,266,'Viết: '+NS(n),{c:24,d:1,m:'#c62828'})+TX(310,302,'Đọc: '+docSoLon(n),{c:16,m:'#4a148c'});return s},
 so:v=>{const n=v.cn===10?100000:v.cn*10000+v.ng*1000+v.tr*100+v.ch*10+v.dv;return [['Số',NS(n)],['Đọc',docSoLon(n)]]}});

/* Toán 4 – Bài 5: Giải bài toán có ba bước tính */
T({id:'m2toan_4_babuoc',lop:[4],bai:'Bài 5',ten:'Giải bài toán có ba bước tính: mua hàng, tính tiền trả lại',mota:'Chọn số lượng và giá tiền vở, bút, số tiền đưa cho cô bán hàng. Lời giải gồm ba bước: tiền mua vở, tiền mua bút (hoặc tổng tiền), tiền trả lại. Sơ đồ băng giấy minh hoạ từng bước.',kt:[620,330],
 gv:gv('Giải bài toán thực tế có ba bước tính; trình bày lời giải.',['Bài toán cho biết gì, hỏi gì?','Muốn biết tiền trả lại cần biết điều gì trước?','Bước 1, bước 2, bước 3 tính gì?','Có thể viết gộp thành một biểu thức không?'],['Bước 1: HS đọc đề, tóm tắt.','Bước 2: Lập kế hoạch giải ba bước.','Bước 3: Đối chiếu với lời giải trên màn hình.','Bước 4: Viết biểu thức gộp và tính.'],['Mua 3 quyển vở giá 8 000 đồng, 2 bút giá 5 000 đồng, đưa 50 000 đồng. Trả lại? (16 000 đồng)','Bài toán ba bước tính cần mấy phép tính? (ba phép tính, có thể viết gộp thành một biểu thức)']),
 tham:{a:{min:1,max:6,buoc:1,mac:3,ten:'Số quyển vở'},x:{min:5,max:15,buoc:1,mac:8,ten:'Giá vở',dv:'nghìn'},b:{min:1,max:5,buoc:1,mac:2,ten:'Số bút'},y:{min:3,max:10,buoc:1,mac:5,ten:'Giá bút',dv:'nghìn'}},
 ve:v=>{const t1=v.a*v.x,t2=v.b*v.y,tong=t1+t2,dua=Math.ceil(tong/50)*50+(tong%50===0?0:0),dd=Math.max(dua,50),tl=dd-tong,k=480/dd,x0=70;let s='';
  s+=TX(20,30,'Mua '+v.a+' quyển vở, mỗi quyển '+NS(v.x*1000)+' đồng và '+v.b+' cái bút, mỗi cái '+NS(v.y*1000)+' đồng.',{c:14,a:'start'})+TX(20,52,'Đưa cô bán hàng '+NS(dd*1000)+' đồng. Hỏi cô trả lại bao nhiêu tiền?',{c:14,a:'start'});
  s+=RC(x0,80,dd*k,30,'#fff','#455a64',4,1.5)+RC(x0,80,t1*k,30,'#ef9a9a','#455a64',0,1)+RC(x0+t1*k,80,t2*k,30,'#90caf9','#455a64',0,1)+TX(x0+dd*k/2,74,NS(dd*1000)+' đồng',{c:12,d:1})+TX(x0+t1*k/2,100,'vở',{c:11,d:1})+TX(x0+t1*k+t2*k/2,100,'bút',{c:11,d:1})+(tl?TX(x0+tong*k+tl*k/2,100,'trả lại ?',{c:11,d:1,m:'#c62828'}):'');
  s+=RC(20,130,580,180,'#e8f5e9','#a5d6a7',10,1.2)+TX(36,158,'Bài giải',{c:15,d:1,a:'start',m:'#2e7d32'});
  [['Bước 1 – Mua vở hết: '+v.a+' × '+NS(v.x*1000)+' = '+NS(t1*1000)+' (đồng)','#263238'],['Bước 2 – Mua bút hết: '+v.b+' × '+NS(v.y*1000)+' = '+NS(t2*1000)+' (đồng)','#263238'],['Bước 3 – Cô trả lại: '+NS(dd*1000)+' − ('+NS(t1*1000)+' + '+NS(t2*1000)+') = '+NS(tl*1000)+' (đồng)','#c62828'],['Đáp số: '+NS(tl*1000)+' đồng.','#1b5e20']].forEach((z,i)=>s+=TX(36,190+i*30,z[0],{c:14.5,a:'start',d:i>=2,m:z[1]}));return s},
 so:v=>{const tong=v.a*v.x+v.b*v.y,dd=Math.max(50,Math.ceil(tong/50)*50);return [['Tiền trả lại',NS((dd-tong)*1000)+' đồng']]}});

/* Toán 4 – Bài 10: Số có sáu chữ số, số 1 000 000 */
T({id:'m2toan_4_so6cs',lop:[4],bai:'Bài 10',ten:'Số có sáu chữ số: đếm thêm 100 000 đến 1 000 000 trên tia số',mota:'Kéo điểm đỏ trên tia số từ 0 đến 1 000 000 (mỗi vạch 10 000, mỗi vạch đậm 100 000). Số được viết, đọc và tách hàng: trăm nghìn, chục nghìn, nghìn, trăm, chục, đơn vị. Mười trăm nghìn là một triệu.',kt:[620,300],
 gv:gv('Đọc, viết số có sáu chữ số; nhận biết số 1 000 000 (một triệu).',['Mỗi vạch đậm trên tia số cách nhau bao nhiêu?','Đếm thêm 100 000 từ 0 đến đâu?','10 trăm nghìn bằng bao nhiêu?','Số có sáu chữ số lớn nhất là số nào?'],['Bước 1: Đếm thêm 100 000 theo vạch đậm.','Bước 2: Kéo điểm đỏ, HS đọc – viết số.','Bước 3: Phân tích hàng của số.','Bước 4: Giới thiệu số 1 000 000.'],['Mười trăm nghìn = ? (1 000 000)','Số 304 150 đọc là? (ba trăm linh tư nghìn một trăm năm mươi)']),
 tham:{x:{min:0,max:1000000,buoc:10000,mac:350000,ten:'Số'}},
 diem:[{id:'x',vitri:v=>[40+v.x/1e6*540,110],keo:(v,st,x)=>{v.x=Math.max(0,Math.min(1e6,Math.round((x-40)/540*100)*10000))}}],
 ve:v=>{const px=x=>40+x/1e6*540;let s=MUI(30,110,600,110,'#263238',1.6);for(let i=0;i<=100;i++){const x=i*10000;s+=LN(px(x),i%10?106:100,px(x),i%10?114:120,'#263238',i%10?0.7:1.8);if(i%10===0)s+=TX(px(x),140,i===100?'1 000 000':NS(x/1000)+(i?' 000':''),{c:9.5,d:i===100})}
  s+=CI(px(v.x),110,8,'#e53935','#b71c1c',1.5)+TX(px(v.x),88,NS(v.x),{c:15,d:1,m:'#c62828'});const S_=String(v.x).padStart(6,'0');
  if(v.x<1e6){['Tr.nghìn','Ch.nghìn','Nghìn','Trăm','Chục','Đ.vị'].forEach((h,i)=>s+=RC(130+i*60,164,60,24,'#eceff1','#90a4ae',0,1)+TX(160+i*60,181,h,{c:11})+RC(130+i*60,188,60,36,'#fff','#90a4ae',0,1)+TX(160+i*60,215,S_[i],{c:20,d:1}))}
  else s+=TX(310,200,'Mười trăm nghìn gọi là một triệu: 1 000 000',{c:18,d:1,m:'#c62828'});
  s+=TX(310,262,'Đọc: '+docSoLon(v.x),{c:15,m:'#4a148c'});return s},
 so:v=>[['Số',NS(v.x)],['Đọc',docSoLon(v.x)]]});

/* Toán 4 – Bài 61: Phép trừ phân số */
function npsT(v){let b=v.b,a=Math.min(v.a,b),d=v.d;if(b%d&&d%b)d=b;let c=Math.max(1,Math.min(v.c,d));if(c*b>a*d){c=Math.max(1,Math.floor(a*d/b));if(c*b>a*d)a=Math.min(b,Math.ceil(c*b/d))}return {a,b,c,d}}
T({id:'m2toan_4_trups',lop:[4],bai:'Bài 61',ten:'Phép trừ phân số trên băng giấy (cùng mẫu, khác mẫu)',mota:'Chọn hai phân số. Nếu cùng mẫu số: trừ hai tử số, giữ nguyên mẫu số. Nếu khác mẫu số: quy đồng trước (băng giấy chia nhỏ thêm) rồi trừ. Phần gạch chéo là phần bị bớt đi.',kt:[620,320],
 gv:gv('Thực hiện phép trừ hai phân số cùng mẫu, khác mẫu (một mẫu số chia hết cho mẫu số kia).',['Hai phân số có cùng mẫu số không?','Trừ hai phân số cùng mẫu thế nào?','Khác mẫu thì làm gì trước?','Kiểm tra lại bằng phép cộng thế nào?'],['Bước 1: Chọn 5/6 − 2/6, quan sát băng giấy.','Bước 2: Chọn 3/4 − 1/8, thấy cần quy đồng.','Bước 3: HS trình bày cách tính.','Bước 4: Thử lại bằng phép cộng.'],['7/9 − 4/9 = ? (3/9 = 1/3)','3/4 − 1/8 = ? (5/8)']),
 tham:{a:{min:1,max:12,buoc:1,mac:3,ten:'Tử số 1'},b:{min:2,max:12,buoc:1,mac:4,ten:'Mẫu số 1'},c:{min:1,max:12,buoc:1,mac:1,ten:'Tử số 2'},d:{min:2,max:12,buoc:1,mac:8,ten:'Mẫu số 2'}},
 khiDoi:v=>{const q=npsT(v);v.a=q.a;v.b=q.b;v.c=q.c;v.d=q.d},
 ve:v=>{const {a,b,c,d}=npsT(v);const M=Math.max(b,d),A=a*M/b,C=c*M/d,W=460,x0=120;let s='';
  s+=PS(60,62,a,b,{c:18,m:'#c62828'})+BANG(x0,40,W,34,M,A,'#ef9a9a',{mong:M>16});for(let i=A-C;i<A;i++)s+=`<path d="M${N(x0+i*W/M)} 40 l${N(W/M)} 34 M${N(x0+(i+1)*W/M)} 40 l${N(-W/M)} 34" stroke="#263238" stroke-width="1.5"/>`;
  s+=PS(60,132,c,d,{c:18,m:'#1565c0'})+BANG(x0,110,W,34,d,c,'#90caf9',{mong:d>16});s+=TX(x0+W/2,170,'(phần gạch chéo ở băng trên = phần bớt đi)',{c:12,m:'#757575'});
  const kq=A-C,g=UCLN(kq,M);s+=RC(40,190,540,116,'#f3e5f5','#ce93d8',10,1.2);
  s+=TX(310,220,b===d?'Cùng mẫu số: trừ hai tử số, giữ nguyên mẫu số.':'Khác mẫu số: quy đồng mẫu số rồi trừ.',{c:14,d:1,m:'#4a148c'});
  s+=TX(310,254,a+'/'+b+' − '+c+'/'+d+(b===d?'':' = '+A+'/'+M+' − '+C+'/'+M)+' = '+kq+'/'+M+(g>1&&kq?' = '+kq/g+'/'+M/g:''),{c:18,d:1,m:'#c62828'})+TX(310,286,'Thử lại: '+kq+'/'+M+' + '+C+'/'+M+' = '+A+'/'+M,{c:13,m:'#2e7d32'});return s},
 so:v=>{const {a,b,c,d}=npsT(v);const M=Math.max(b,d),kq=a*M/b-c*M/d,g=UCLN(kq,M);return [['Hiệu',kq/g+'/'+M/g]]}});

/* Toán 5 – Bài 39: Tìm hai số khi biết hiệu và tỉ số */
T({id:'m2toan_5_hieuti',lop:[5],bai:'Bài 39',ten:'Tìm hai số khi biết hiệu và tỉ số – sơ đồ đoạn thẳng',mota:'Chọn hiệu và tỉ số m/n (m > n). Số lớn gồm m phần, số bé gồm n phần bằng nhau; hiệu ứng với (m − n) phần. Giá trị một phần = hiệu : (m − n); số bé = một phần × n; số lớn = số bé + hiệu.',kt:[620,330],
 gv:gv('Giải bài toán tìm hai số khi biết hiệu và tỉ số của hai số đó.',['Số lớn gồm mấy phần? Số bé gồm mấy phần?','Hiệu ứng với mấy phần?','Giá trị một phần bằng bao nhiêu?','Kiểm tra lại hai số tìm được thế nào?'],['Bước 1: Vẽ sơ đồ theo tỉ số.','Bước 2: Tìm hiệu số phần bằng nhau.','Bước 3: Tìm giá trị một phần, số bé, số lớn.','Bước 4: Thử lại: hiệu và tỉ số có đúng không.'],['Hiệu 24, tỉ số 5/3: hai số? (36 và 60)','Hiệu 15, số lớn gấp 4 lần số bé: hai số? (5 và 20)']),
 tham:{h:{min:2,max:90,buoc:1,mac:24,ten:'Hiệu'},m:{min:2,max:9,buoc:1,mac:5,ten:'Tỉ số: phần số lớn m'},n:{min:1,max:8,buoc:1,mac:3,ten:'Phần số bé n'}},
 khiDoi:v=>{if(v.n>=v.m)v.n=v.m-1;const p=v.m-v.n;v.h=Math.max(p,v.h-v.h%p)},
 ve:v=>{const m=v.m,n=Math.min(v.n,v.m-1),p=m-n,h=Math.max(p,v.h-v.h%p),q=h/p,k=Math.min(56,460/m),x0=110;let s='';
  s+=TX(20,64,'Số bé:',{c:14,d:1,a:'start',m:'#1565c0'});for(let i=0;i<n;i++)s+=DOAN(x0+i*k,x0+(i+1)*k,60,'#1e88e5');s+=NGOAC(x0,x0+n*k,72,24,'? (số bé)',{duoi:1,c:12,m:'#1565c0'});
  s+=TX(20,134,'Số lớn:',{c:14,d:1,a:'start',m:'#c62828'});for(let i=0;i<m;i++)s+=DOAN(x0+i*k,x0+(i+1)*k,130,i<n?'#e53935':'#fb8c00');s+=NGOAC(x0+n*k,x0+m*k,120,22,'hiệu = '+h,{c:12,m:'#e65100'})+NGOAC(x0,x0+m*k,142,24,'? (số lớn)',{duoi:1,c:12,m:'#c62828'});
  s+=RC(20,190,580,130,'#e8f5e9','#a5d6a7',10,1.2);[['Hiệu số phần bằng nhau: '+m+' − '+n+' = '+p+' (phần)','#263238'],['Giá trị một phần: '+h+' : '+p+' = '+q,'#263238'],['Số bé: '+q+' × '+n+' = '+q*n,'#1565c0'],['Số lớn: '+q*n+' + '+h+' = '+q*m,'#c62828']].forEach((z,i)=>s+=TX(36,216+i*27,z[0],{c:15,a:'start',d:i>=2,m:z[1]}));return s},
 so:v=>{const n=Math.min(v.n,v.m-1),p=v.m-n,h=Math.max(p,v.h-v.h%p),q=h/p;return [['Số bé',String(q*n)],['Số lớn',String(q*v.m)]]}});

/* Toán 5 – Bài 56: Các đơn vị đo thời gian */
const TGU=[['thế kỉ','100 năm'],['năm','12 tháng'],['tuần','7 ngày'],['ngày','24 giờ'],['giờ','60 phút'],['phút','60 giây']];
T({id:'m2toan_5_dvtg',lop:[5],bai:'Bài 56',ten:'Các đơn vị đo thời gian: đổi đơn vị',mota:'Chọn cặp đơn vị và số đo. Bảng nhắc lại quan hệ giữa các đơn vị đo thời gian (1 thế kỉ = 100 năm, 1 năm = 12 tháng, 1 tuần = 7 ngày, 1 ngày = 24 giờ, 1 giờ = 60 phút, 1 phút = 60 giây). Đổi từ đơn vị lớn ra đơn vị bé: nhân; từ bé ra lớn: chia (có thể viết dạng số thập phân hoặc hỗn hợp).',kt:[620,320],
 gv:gv('Nắm quan hệ giữa các đơn vị đo thời gian; đổi đơn vị đo thời gian.',['1 giờ bằng bao nhiêu phút?','Đổi 2,5 giờ ra phút thế nào?','Đổi 150 phút ra giờ thế nào?','Năm nhuận có bao nhiêu ngày?'],['Bước 1: Ôn bảng đơn vị đo thời gian.','Bước 2: Chọn cặp giờ – phút, đổi 2,5 giờ.','Bước 3: Đổi ngược 150 phút = 2 giờ 30 phút = 2,5 giờ.','Bước 4: Luyện các cặp khác.'],['1,5 ngày = ? giờ (36 giờ)','3 năm = ? tháng (36 tháng)']),
 tham:{u:{min:0,max:5,buoc:1,mac:4,ten:'Cặp đơn vị (0–5)'},x:{min:0.5,max:10,buoc:0.5,mac:2.5,ten:'Số đo (đơn vị lớn)'}},
 ve:v=>{const [lon,quy]=TGU[v.u],h=+quy.split(' ')[0],be=quy.replace(/^\d+ /,'');let s='';TGU.forEach((z,i)=>s+=RC(20+i*98,24,92,54,i===v.u?'#fff59d':'#eceff1','#90a4ae',8,1.2)+TX(66+i*98,46,'1 '+z[0],{c:13,d:1})+TX(66+i*98,68,'= '+z[1],{c:12}));
  const y=v.x*h,ng=Math.floor(v.x),du=Math.round((v.x-ng)*h*1000)/1000;s+=TX(310,130,TP(v.x,1)+' '+lon+' = '+TP(v.x,1)+' × '+h+' = '+TP(y,2)+' '+be,{c:20,d:1,m:'#1b5e20'});
  s+=TX(310,170,'Ngược lại: '+TP(y,2)+' '+be+' = '+TP(y,2)+' : '+h+' = '+TP(v.x,1)+' '+lon,{c:16,m:'#1565c0'});
  if(du)s+=TX(310,206,'hay '+TP(v.x,1)+' '+lon+' = '+ng+' '+lon+' '+TP(du,2)+' '+be,{c:15,m:'#6a1b9a'});
  s+=RC(60,236,500,64,'#fff8e1','#ffe082',10,1.2)+TX(310,262,'Đổi từ đơn vị lớn ra đơn vị bé: nhân với '+h,{c:14})+TX(310,286,'Đổi từ đơn vị bé ra đơn vị lớn: chia cho '+h,{c:14});return s},
 so:v=>{const [lon,quy]=TGU[v.u],h=+quy.split(' ')[0];return [['Kết quả',TP(v.x,1)+' '+lon+' = '+TP(v.x*h,2)+' '+quy.replace(/^\d+ /,'')]]}});

/* Toán 5 – Bài 58: Nhân, chia số đo thời gian với một số */
T({id:'m2toan_5_nhantg',lop:[5],bai:'Bài 58',ten:'Nhân, chia số đo thời gian với một số – đổi 60 phút thành 1 giờ',mota:'Chọn phép tính (1: nhân, 2: chia), số giờ, số phút và thừa số/số chia. Nhân (chia) từng đơn vị đo; nếu số phút từ 60 trở lên thì đổi 60 phút thành 1 giờ; khi chia còn dư giờ thì đổi ra phút để chia tiếp.',kt:[620,320],
 gv:gv('Thực hiện phép nhân, chia số đo thời gian với (cho) một số tự nhiên.',['Nhân từng đơn vị đo thế nào?','Khi số phút lớn hơn 60 thì làm gì?','Khi chia, giờ còn dư thì làm gì?','Thử lại phép chia thế nào?'],['Bước 1: Chọn 3 giờ 25 phút × 3.','Bước 2: Quan sát bước đổi 75 phút = 1 giờ 15 phút.','Bước 3: Chuyển sang phép chia 7 giờ 30 phút : 3.','Bước 4: Bài toán thực tế (thời gian làm một sản phẩm).'],['2 giờ 40 phút × 3 = ? (8 giờ)','7 giờ 30 phút : 3 = ? (2 giờ 30 phút)']),
 tham:{p:{min:1,max:2,buoc:1,mac:1,ten:'Phép (1 nhân, 2 chia)'},g:{min:0,max:12,buoc:1,mac:3,ten:'Giờ'},ph:{min:0,max:59,buoc:1,mac:25,ten:'Phút'},n:{min:2,max:6,buoc:1,mac:3,ten:'Số'}},
 khiDoi:v=>{if(v.p===2){const r=(v.g*60+v.ph)%v.n;if(r){if(v.ph>=r)v.ph-=r;else v.ph+=v.n-r}if(v.g*60+v.ph<v.n)v.ph=v.n}},
 ve:v=>{const g=v.g,ph=v.ph,n=v.n;let s='';const L=[];
  if(v.p===1){const G=g*n,P=ph*n;L.push(g+' giờ '+ph+' phút × '+n);L.push('= ('+g+' × '+n+') giờ ('+ph+' × '+n+') phút = '+G+' giờ '+P+' phút');if(P>=60)L.push(P+' phút = '+Math.floor(P/60)+' giờ '+P%60+' phút');L.push('Kết quả: '+(G+Math.floor(P/60))+' giờ '+P%60+' phút')}
  else{const tong=g*60+ph,q=Math.floor(tong/n),du=tong%n;const qg=Math.floor(g/n),rg=g%n;L.push(g+' giờ '+ph+' phút : '+n);L.push('Chia giờ: '+g+' : '+n+' = '+qg+' giờ'+(rg?', dư '+rg+' giờ':''));if(rg)L.push('Đổi '+rg+' giờ = '+rg*60+' phút; '+rg*60+' + '+ph+' = '+(rg*60+ph)+' phút');L.push('Chia phút: '+(rg*60+ph)+' : '+n+' = '+TP((rg*60+ph)/n,2)+' phút');L.push('Kết quả: '+qg+' giờ '+TP((rg*60+ph)/n,2)+' phút')}
  L.forEach((z,i)=>s+=TX(310,50+i*40,z,{c:i===L.length-1?20:i===0?22:16,d:i===0||i===L.length-1,m:i===L.length-1?'#c62828':i===0?'#263238':'#37474f'}));
  const cx=520,cy=255,r=50;s+=CI(cx,cy,r,'#fff','#455a64',2);for(let i=1;i<=12;i++){const a=(i*30-90)*Math.PI/180;s+=TX(cx+(r-11)*Math.cos(a),cy+(r-11)*Math.sin(a)+4,String(i),{c:9})}const tt=v.p===1?(g*60+ph)*n:(g*60+ph)/n,ah=((tt/60)%12*30-90)*Math.PI/180,am=((tt%60)*6-90)*Math.PI/180;s+=LN(cx,cy,cx+r*0.5*Math.cos(ah),cy+r*0.5*Math.sin(ah),'#263238',4)+LN(cx,cy,cx+r*0.75*Math.cos(am),cy+r*0.75*Math.sin(am),'#c62828',2.5);return s},
 so:v=>{const t=v.p===1?(v.g*60+v.ph)*v.n:(v.g*60+v.ph)/v.n;return [['Kết quả',Math.floor(t/60)+' giờ '+TP(t%60,2)+' phút']]}});

/* Toán 5 – Bài 63: Thu thập, phân loại, sắp xếp các số liệu */
const MON=['Bóng đá','Cầu lông','Bơi','Cờ vua','Đá cầu'];
T({id:'m2toan_5_phanloai',lop:[5],bai:'Bài 63',ten:'Thu thập, phân loại, sắp xếp số liệu: môn thể thao yêu thích',mota:'Mỗi phiếu là câu trả lời của một bạn. Bấm Chạy để phân loại từng phiếu vào nhóm môn thể thao, rồi sắp xếp các nhóm theo số bạn chọn từ nhiều đến ít. Bấm “Khảo sát khác” để có số liệu mới.',kt:[620,340],hoatHinh:true,
 gv:gv('Thu thập, phân loại, sắp xếp số liệu; lập bảng và nêu nhận xét.',['Có bao nhiêu phiếu khảo sát?','Phân loại theo tiêu chí nào?','Môn nào được chọn nhiều nhất? Ít nhất?','Môn được yêu thích nhất chiếm bao nhiêu phần trăm?'],['Bước 1: HS quan sát các phiếu chưa phân loại.','Bước 2: Bấm ▶ Chạy để phân loại, kiểm đếm.','Bước 3: Đọc bảng đã sắp xếp, nêu nhận xét.','Bước 4: Tự khảo sát lớp mình rồi so sánh.'],['Có 30 phiếu, 12 bạn chọn bóng đá: tỉ số phần trăm? (40%)','Sắp xếp số liệu giúp ta điều gì? (dễ so sánh, tìm nhiều nhất – ít nhất)']),
 trangthai:()=>({ds:[0,1,0,2,3,0,1,4,0,2,1,0,3,1,0,2,4,0,1,0,2,3,0,1,0,2,0,1,4,3],tg:0}),buoc:(v,st,dt)=>{st.tg+=dt},nut:[{ten:'Khảo sát khác',lam:(v,st)=>{const n=R(24,36);st.ds=[...Array(n)].map(()=>{const r=Math.random();return r<0.32?0:r<0.55?1:r<0.72?2:r<0.86?3:4});st.tg=0}}],
 ve:(v,st)=>{const ds=st.ds,h=Math.min(ds.length,Math.floor(st.tg/0.03)),dem=[0,0,0,0,0];for(let i=0;i<h;i++)dem[ds[i]]++;let s='';const MM=['#e53935','#1e88e5','#00acc1','#6d4c41','#43a047'];
  ds.forEach((k,i)=>{if(i>=h){const x=20+(i%12)*24,y=24+Math.floor(i/12)*30;s+=RC(x,y,20,24,'#fff','#90a4ae',2,1)+RC(x+3,y+4,14,4,MM[k],'none')+LN(x+3,y+12,x+17,y+12,'#cfd8dc',1)+LN(x+3,y+17,x+14,y+17,'#cfd8dc',1)}});
  s+=TX(20,130,'Phiếu chưa phân loại: '+(ds.length-h),{c:12,a:'start',m:'#546e7a'});
  MON.forEach((m,j)=>{const y=150+j*34;s+=TX(20,y+18,m,{c:13,a:'start'});for(let q=0;q<dem[j];q++)s+=RC(100+q*13,y+4,10,20,MM[j],'none',2)});
  const ord=[0,1,2,3,4].sort((a,b)=>dem[b]-dem[a]||a-b),xong=h>=ds.length;s+=RC(330,20,280,310,'#fff','#cfd8dc',10,1.2)+TX(470,46,xong?'Bảng số liệu đã sắp xếp':'Đang phân loại…',{c:14,d:1,m:'#2e7d32'});
  if(xong){s+=TX(350,72,'Môn',{c:13,d:1,a:'start'})+TX(500,72,'Số bạn',{c:13,d:1})+TX(570,72,'Tỉ lệ',{c:13,d:1});ord.forEach((j,i)=>{const y=100+i*30;s+=(i===0?RC(336,y-18,268,26,'#fff59d','none'):'')+TX(350,y,MON[j],{c:13,a:'start'})+TX(500,y,String(dem[j]),{c:14,d:1})+TX(570,y,(()=>{const p=dem[j]/ds.length*100;return (Math.abs(p*10-Math.round(p*10))>1e-9?'≈ ':'')+TP(p,1)+'%'})(),{c:12})});
   s+=TX(470,262,'Tổng: '+ds.length+' bạn',{c:13,d:1})+TX(470,290,'Nhiều nhất: '+MON[ord[0]]+'; ít nhất: '+MON[ord[4]],{c:12,m:'#c62828'})}return s},
 so:(v,st)=>{const d=[0,0,0,0,0];st.ds.forEach(k=>d[k]++);return [['Số phiếu',String(st.ds.length)],...MON.map((m,j)=>[m,String(d[j])])]}});
})();
