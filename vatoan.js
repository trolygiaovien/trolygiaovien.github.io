/* vatoan.js – vá bộ sinh Toán cũ lớp 1–9: tăng biến tấu, thêm trắc nghiệm, sửa lỗi kiểm định (đã thẩm định độc lập) */
/* va_12.js – vá bộ sinh Toán cũ lớp 1, 2: tăng biến tấu, thêm trắc nghiệm, giữ hình và lời giải. Tự biên soạn theo dạng bài SGK Toán 1, Toán 2 – KNTT (chỉ học DẠNG, không chép chữ/ảnh SGK). */
(function(){if(typeof TOAN==='undefined')return;const G=(L,id)=>(TOAN[L]||[]).find(s=>s.id===id);
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[Math.floor(Math.random()*a.length)];
 const tron=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
 const HM=sp=>{try{return (typeof hinhMa==='function'&&hinhMa(sp))||''}catch(e){return ''}};
 const F=n=>{const s=String(n);return n>=1000?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s};
 const SVG=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Arial, sans-serif" font-size="15"><rect width="${w}" height="${h}" fill="#fff"/>${b}</svg>`;
 const TEN=['An','Bình','Lan','Mai','Nam','Hà','Minh','Hoa','Việt','Linh','Tú','Khang','Hùng','Thảo','Ngọc','Phong'];
 const THU=['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ nhật'];
 const NG=['mẹ','bố','bà','ông','chị','anh','cô giáo'];
 /* 4 phương án: đáp án + 3 nhiễu khác nhau lấy từ pool */
 const O4=(r,pool,k)=>{const s=[String(r)];for(const x of tron(pool)){if(s.length>=(k||4))break;const t=String(x);if(t&&!s.includes(t))s.push(t)}return s};
 const ON=(r,d)=>O4(r,(d||[1,-1,2,-2,3,10,-10]).map(x=>r+x).filter(x=>x>=0));
 /* câu mới đánh dấu _v: luật HG/SG cũ (đọc chữ trong đề) không áp vào câu mới; hình, mô phỏng, lời giải do câu tự mang */
 const boc=id=>{if(typeof HG!=='undefined'){const h=HG[id];HG[id]=it=>it&&it._v?'':(typeof h==='function'?h(it):'')}
  if(typeof SG!=='undefined'){const s=SG[id];SG[id]=it=>it&&it._v?null:(typeof s==='function'?s(it):null)}};
 const I=o=>{o._v=1;if(o.sp){const im=HM(o.sp);if(im){o.img=im;o.imgId=o.sp}delete o.sp}if(o.svg){o.img=o.svg;delete o.svg}return o};
 /* VA: thay gen – giữ dạng cũ (g0) với xác suất p, còn lại chọn ngẫu nhiên một dạng mới theo trọng số */
 const VA=(L,id,p,ds)=>{const s=G(L,id);if(!s)return;const g0=s.gen;boc(id);const W=ds.reduce((t,d)=>t+d[0],0);
  s.gen=function(){if(Math.random()<p)return g0.call(this);for(let k=0;k<40;k++){let x=Math.random()*W,fn=ds[ds.length-1][1];for(const d of ds){if(x<d[0]){fn=d[1];break}x-=d[0]}let r=null;try{r=fn()}catch(e){r=null}if(r&&r.q!=null&&r.a!=null)return I(r)}return g0.call(this)}};
 const dauSS=(x,y)=>x>y?'>':x<y?'<':'=';
 const SS3=['>','<','='];

 /* ===== vật lớp 1 (bộ vẽ th1) ===== */
 const V1={tao:['quả táo','quả'],cam:['quả cam','quả'],chim:['con chim','con'],ca:['con cá','con'],buom:['con bướm','con'],hoa:['bông hoa','bông'],bong:['quả bóng bay','quả'],keo:['cái kẹo','cái'],oto:['chiếc ô tô','chiếc'],thuyen:['chiếc thuyền','chiếc'],ga:['con gà con','con'],vit:['con vịt','con'],tho:['con thỏ','con'],trung:['quả trứng','quả'],la:['chiếc lá','chiếc'],sao:['ngôi sao','ngôi'],but:['cái bút chì','cái'],carot:['củ cà rốt','củ']};
 const DONGVAT=['chim','ca','buom','ga','vit','tho'],DOVAT=['tao','cam','hoa','bong','keo','oto','thuyen','trung','la','sao','but','carot'];
 const denVb=k=>k==='chim'||k==='buom'?'bay đến':k==='ca'?'bơi đến':'chạy đến';
 const diVb=k=>k==='chim'||k==='buom'?'bay đi':k==='ca'?'bơi đi':'chạy đi';

 /* ---------- 1: c10 – Cộng trong phạm vi 10 (mọi số ≤ 10) ---------- */
 VA('1','c10',.15,[
  [3,()=>{const k=P(Object.keys(V1)),[v,cl]=V1[k],a=R(1,8),b=R(1,10-a),s=a+b,t=P(TEN);
   const q=DOVAT.includes(k)&&R(0,1)?`${t} có ${a} ${v} ở nhóm bên trái và ${b} ${v} ở nhóm bên phải (như hình). Hỏi ${t} có tất cả bao nhiêu ${v}?`:`Nhóm thứ nhất có ${a} ${v}, nhóm thứ hai có ${b} ${v} (như hình). Hỏi cả hai nhóm có tất cả bao nhiêu ${v}?`;
   return {q,a:String(s),n:s,g:`Gộp hai nhóm: ${a} ${v} và ${b} ${v}.\n${a} + ${b} = ${s}\nCó tất cả ${s} ${v}.`,sp:`@img:th1_gop:${k}:${a}:${b}`,sim:{id:'th1_cong',v:{a,b}}}}],
  [3,()=>{const k=P(Object.keys(V1)),[v]=V1[k],a=R(1,8),b=R(1,10-a),s=a+b,t=P(TEN);
   const q=DONGVAT.includes(k)?`Có ${a} ${v}, thêm ${b} ${v} ${denVb(k)} (như hình). Hỏi lúc này có tất cả bao nhiêu ${v}?`:`${t} có ${a} ${v}, ${P(NG)} cho ${t} thêm ${b} ${v} (như hình). Hỏi ${t} có tất cả bao nhiêu ${v}?`;
   return {q,a:String(s),n:s,g:`Có ${a} ${v}, thêm ${b} ${v}.\nĐếm thêm ${b} từ ${a}: ${[...Array(b)].map((_,i)=>a+i+1).join(', ')}.\n${a} + ${b} = ${s}`,sp:`@img:th1_gop:${k}:${a}:${b}:them`,sim:{id:'th1_cong',v:{a,b}}}}],
  [2,()=>{const k=P(DOVAT),[v]=V1[k],c=R(3,10),a=R(1,c-1),b=c-a;
   return {q:`Quan sát hình: ngoài hộp có ${a} ${v}, cả trong hộp và ngoài hộp có ${c} ${v}. Số? ${a} + ? = ${c}`,a:String(b),n:b,g:`${c} gồm ${a} và ${b}.\nVậy ${a} + ${b} = ${c}. Số cần điền là ${b}.`,sp:`@img:th1_hop:${k}:${a}:${c}`,sim:{id:'th1_tachgop',v:{tong:c,a}}}}],
  [2,()=>{const a=R(1,7),b=R(1,9-a),s=a+b,c=P([s,s,s-1,s+1,R(1,10)].filter(x=>x>=1&&x<=10)),d=dauSS(s,c);
   return {q:`Điền dấu >, <, = vào ô ?: ${a} + ${b} ? ${c}`,a:d,opts:SS3.slice(),g:`${a} + ${b} = ${s}\n${s} ${d} ${c}\nVậy ${a} + ${b} ${d} ${c}.`,sp:`@img:th1_thap:${a}+${b}:${c}`,sim:{id:'th1_cong',v:{a,b}}}}],
  [2,()=>{const a=R(0,8),b=R(1,10-a),s=a+b;
   return {q:`Ếch đang đứng ở vạch số ${a}, ếch nhảy thêm ${b} bước, mỗi bước một vạch (như hình). Hỏi ếch đến vạch số mấy?`,a:String(s),n:s,g:`Từ vạch ${a}, đếm thêm ${b} vạch: ${[...Array(b)].map((_,i)=>a+i+1).join(', ')}.\n${a} + ${b} = ${s}. Ếch đến vạch số ${s}.`,sp:`@img:th1_nhay:0:10:${a}:${b}`,sim:{id:'th1_cong',v:{a,b}}}}],
  [2,()=>{const a=R(1,8),b=R(1,10-a),s=a+b;
   return {q:P([`Trong khung có ${a} chấm đỏ và ${b} chấm xanh (như hình). Viết số thích hợp: ${a} + ${b} = ?`,`Khung 10 ô có ${a} chấm đỏ, ${b} chấm xanh (như hình). Có tất cả bao nhiêu chấm tròn?`]),a:String(s),n:s,g:`Đếm chấm đỏ: ${a}, đếm tiếp chấm xanh: ${b}.\n${a} + ${b} = ${s}`,sp:`@img:th1_khung:${a}:${b}`,sim:{id:'th1_cong',v:{a,b}}}}],
  [1,()=>{let a=R(1,8),b=R(1,10-a);if(a===b)b=b>1?b-1:b+1;if(a+b>10)return null;const s=a+b,k=P(Object.keys(V1));
   return {q:`Biết ${a} + ${b} = ${s} (như hình). Không cần tính, em cho biết ${b} + ${a} = ?`,a:String(s),n:s,g:`Khi đổi chỗ các số trong phép cộng, kết quả không thay đổi.\n${a} + ${b} = ${s} nên ${b} + ${a} = ${s}.`,sp:`@img:th1_gop:${k}:${a}:${b}`,sim:{id:'th1_cong',v:{a:b,b:a}}}}],
  [2,()=>{const s=R(3,10),a=R(1,s-1),b=s-a;const sai=[];for(let x=1;x<=9;x++)for(let y=1;y<=9;y++)if(x+y!==s&&x+y<=10&&Math.abs(x+y-s)<=2)sai.push(x+' + '+y);
   return {q:`Khung có các chấm tròn như hình. Phép cộng nào dưới đây có kết quả bằng số chấm tròn trong khung?`,a:`${a} + ${b}`,opts:O4(`${a} + ${b}`,sai),g:`Khung có ${s} chấm tròn.\n${a} + ${b} = ${s}. Vậy chọn ${a} + ${b}.`,sp:`@img:th1_khung:${s}:0`}}],
 ]);

 /* ---------- 1: nc1c – Nâng cao: Suy luận ---------- */
 VA('1','nc1c',.12,[
  [3,()=>{const m=R(3,4),s=new Set();for(let z=0;s.size<m&&z<500;z++)s.add(R(10,99));const ds=[...s],lon=R(0,1),r=lon?Math.max(...ds):Math.min(...ds);
   return {q:`Cho các thẻ số như hình. Số ${lon?'lớn nhất':'bé nhất'} trong các thẻ là số nào?`,a:String(r),n:r,opts:O4(String(r),ds.map(String)),g:`So sánh số chục trước, số chục bằng nhau thì so sánh số đơn vị.\nSố ${lon?'lớn nhất':'bé nhất'} là ${r}.`,sp:`@img:vatso:the:${ds.join(',')}`}}],
  [2,()=>{const s=new Set();for(let z=0;s.size<3&&z<500;z++)s.add(R(10,99));const ds=[...s],tang=R(0,1),x=ds.slice().sort((a,b)=>tang?a-b:b-a);const r=x.join(', ');
   const pool=[ds.join(', '),x.slice().reverse().join(', '),[x[1],x[0],x[2]].join(', '),[x[0],x[2],x[1]].join(', '),[x[2],x[0],x[1]].join(', ')];
   return {q:`Cho ba thẻ số như hình. Sắp xếp các số theo thứ tự từ ${tang?'bé đến lớn':'lớn đến bé'}.`,a:r,opts:O4(r,pool),g:`So sánh các số: ${x.join(tang?' < ':' > ')}.\nThứ tự từ ${tang?'bé đến lớn':'lớn đến bé'}: ${r}.`,sp:`@img:vatso:the:${ds.join(',')}`}}],
  [3,()=>{const t=P(TEN),v=P(['cái kẹo','viên bi','quyển vở','bông hoa','nhãn vở','quả bóng']),a=R(5,10),b=R(1,a-1),c=R(1,10-(a-b)),ket=a-b+c,ai=P(['mẹ','bố','bà','chị']);
   const xuoi=R(0,1);if(xuoi){return {q:`${t} có ${a} ${v}. ${t} cho em ${b} ${v}, sau đó ${ai} cho ${t} thêm ${c} ${v}. Hỏi lúc này ${t} có bao nhiêu ${v}?`,a:String(ket),n:ket,g:`Sau khi cho em, ${t} còn: ${a} − ${b} = ${a-b} (${v.split(' ')[0]})\nSau khi được cho thêm: ${a-b} + ${c} = ${ket} (${v.split(' ')[0]})\nĐáp số: ${ket} ${v}.`,sp:`@img:b01_tomtat:Có=${a} ${v}|Cho em=${b} ${v}|Được thêm=${c} ${v}|Lúc này có=? ${v}`}}
   if(a>9)return null;const c2=R(1,10-a),b2=R(1,a+c2-1),k2=a+c2-b2;return {q:`${t} có ${a} ${v}, ${ai} cho ${t} thêm ${c2} ${v}. Sau đó ${t} cho bạn ${b2} ${v}. Hỏi ${t} còn lại bao nhiêu ${v}?`,a:String(k2),n:k2,g:`Sau khi được cho thêm, ${t} có: ${a} + ${c2} = ${a+c2} (${v.split(' ')[0]})\n${t} còn lại: ${a+c2} − ${b2} = ${k2} (${v.split(' ')[0]})\nĐáp số: ${k2} ${v}.`,sp:`@img:b01_tomtat:Có=${a} ${v}|Được thêm=${c2} ${v}|Cho bạn=${b2} ${v}|Còn lại=? ${v}`}}],
  [2,()=>{const n=tron(TEN).slice(0,3),hoi=R(0,2),ten=['đứng đầu hàng','đứng ở giữa','đứng cuối hàng'][hoi],thu=R(0,1);
   const q=thu?`Ba bạn ${tron(n).join(', ')} xếp một hàng dọc. ${n[0]} đứng trước ${n[1]}, ${n[1]} đứng trước ${n[2]}. Bạn nào ${ten}?`:`Ba bạn xếp một hàng dọc. ${n[2]} đứng sau ${n[1]}, ${n[1]} đứng sau ${n[0]}. Bạn nào ${ten}?`;
   return {q,a:n[hoi],opts:n.slice(),g:`Thứ tự từ đầu hàng: ${n.join(', ')}.\nBạn ${ten} là ${n[hoi]}.`}}],
  [3,()=>{const d=R(0,6),k=R(2,5),nua=R(0,1),x=nua?(d+k)%7:(d+7-k)%7;
   return {q:`Hôm nay là ${THU[d]}. ${nua?k+' ngày nữa':k+' ngày trước'} là thứ mấy?`,a:THU[x],opts:O4(THU[x],[THU[(x+1)%7],THU[(x+6)%7],THU[(x+2)%7],THU[d]]),g:`Đếm ${nua?'tiếp':'lùi'} ${k} ngày từ ${THU[d]}: ${[...Array(k)].map((_,i)=>THU[(d+(nua?i+1:7-i-1))%7]).join(', ')}.\nVậy ${nua?k+' ngày nữa':k+' ngày trước'} là ${THU[x]}.`,sp:`@img:b00_tuan:${d}:`,sim:{id:'th1_tuan',v:{thu:d,cach:nua?k:-k}}}}],
  [3,()=>{const st=P([1,2,5,10]),n=R(4,5),a0=(st===2||st===5)?st*R(0,Math.floor((100-st*4)/st)):R(0,100-st*4);if(a0+st*(n-1)>100)return null;const ds=[...Array(n)].map((_,i)=>a0+i*st),h=R(1,n-1),r=ds[h];
   return {q:`Các số trên tia số được viết theo quy luật (như hình). Số thích hợp ở ô ? là số nào?`,a:String(r),n:r,g:`Hai số liền nhau trên tia số hơn kém nhau ${st}.\n${h>0?ds[h-1]+' + '+st+' = '+r:ds[h+1]+' − '+st+' = '+r}`,sp:`@img:b00_tiaso:${ds.map((x,i)=>i===h?'?':x).join(',')}`}}],
  [2,()=>{const n=tron(TEN).slice(0,3),tc=P([['cao hơn','thấp hơn','cao nhất','thấp nhất'],['nặng hơn','nhẹ hơn','nặng nhất','nhẹ nhất'],['chạy nhanh hơn','chạy chậm hơn','chạy nhanh nhất','chạy chậm nhất']]),hoi=R(0,1);
   const q=R(0,1)?`${n[0]} ${tc[0]} ${n[1]}, ${n[1]} ${tc[0]} ${n[2]}. Bạn nào ${tc[2+hoi]}?`:`${n[2]} ${tc[1]} ${n[1]}, ${n[1]} ${tc[1]} ${n[0]}. Bạn nào ${tc[2+hoi]}?`;const r=hoi?n[2]:n[0];
   return {q,a:r,opts:n.slice(),g:`Xếp từ ${tc[2]} đến ${tc[3]}: ${n.join(', ')}.\nBạn ${tc[2+hoi]} là ${r}.`}}],
  [2,()=>{const t1=P(TEN),t2=P(TEN.filter(x=>x!==t1)),v=P(['viên bi','quyển truyện','cái kẹo','nhãn vở']),a=R(10,60),nh=R(0,1),dv=a%10;if(nh?dv>8:dv<1)return null;const b=nh?R(1,9-dv):R(1,dv),r=nh?a+b:a-b;/* lớp 1: cộng, trừ không nhớ */
   return {q:`${t1} có ${a} ${v}. ${t2} có ${nh?'nhiều':'ít'} hơn ${t1} ${b} ${v}. Hỏi ${t2} có bao nhiêu ${v}?`,a:String(r),n:r,g:`${t2} có ${nh?'nhiều':'ít'} hơn nên làm phép ${nh?'cộng':'trừ'}:\n${a} ${nh?'+':'−'} ${b} = ${r} (${v.split(' ')[0]})\nĐáp số: ${r} ${v}.`}}],
 ]);

 /* ---------- 1: dem1 – Đếm và viết số (≤ 10) ---------- */
 const OD={tao:'quả táo',cam:'quả cam',hoa:'bông hoa',sao:'ngôi sao',bong:'quả bóng',que:'que tính',buom:'con bướm',ca:'con cá',chim:'con chim',but:'cái bút',sach:'quyển sách',keo:'cái kẹo',trung:'quả trứng',la:'chiếc lá',xe:'chiếc ô tô',chuoi:'quả chuối',nam:'cây nấm'};
 VA('1','dem1',.12,[
  [4,()=>{const k=P(Object.keys(OD)),v=OD[k],n=R(1,10),t=P(TEN);
   return {q:P([`Đếm số ${v} trong hình rồi viết số thích hợp.`,`Trong hình có bao nhiêu ${v}?`,`${t} có số ${v} như hình. Hỏi ${t} có mấy ${v}?`,`Có mấy ${v}? Viết số.`]),a:String(n),n,g:`Đếm lần lượt từng ${v}: ${[...Array(n)].map((_,i)=>i+1).join(', ')}.\nCó ${n} ${v}. Viết số ${n}.`,sp:`@img:dem:${k}:${n}`,sim:{id:'th1_dem',v:{n,vat:1}}}}],
  [4,()=>{const ks=tron(['tao','cam','ca','chim','buom','hoa','vit','oto']).slice(0,R(2,3)),ns=ks.map(()=>R(1,7)),i=R(0,ks.length-1),v=V1[ks[i]][0];
   return {q:P([`Trong tranh có bao nhiêu ${v}?`,`Đếm số ${v} trong tranh rồi viết số.`]),a:String(ns[i]),n:ns[i],g:`Đếm riêng từng ${v} trong tranh: ${[...Array(ns[i])].map((_,j)=>j+1).join(', ')}.\nCó ${ns[i]} ${v}.`,sp:`@img:th1_canh:${ks.map((k,j)=>k+'='+ns[j]).join(',')}:${R(1,999)}`,sim:{id:'th1_dem',v:{n:ns[i],vat:1}}}}],
  [2,()=>{const n=R(1,10),trong=R(0,1)&&n<10;
   return trong?{q:`Khung 10 ô có các chấm tròn như hình. Khung còn mấy ô trống?`,a:String(10-n),n:10-n,g:`Khung có 10 ô, có ${n} ô có chấm.\nĐếm các ô trống: còn ${10-n} ô trống.`,sp:`@img:th1_khung:${n}:0`}:{q:`Khung 10 ô có mấy chấm tròn?`,a:String(n),n,g:`Đếm các chấm tròn: ${[...Array(n)].map((_,i)=>i+1).join(', ')}.\nCó ${n} chấm tròn.`,sp:`@img:th1_khung:${n}:0`,sim:{id:'th1_dem',v:{n,vat:1}}}}],
  [1,()=>{const n=R(1,6);return {q:`Mặt con xúc xắc trong hình có mấy chấm?`,a:String(n),n,g:`Đếm các chấm trên mặt xúc xắc: ${[...Array(n)].map((_,i)=>i+1).join(', ')}.\nCó ${n} chấm.`,sp:`@img:xs:xucxac:${n}`}}],
  [1,()=>{const n=R(1,9),t=P(TEN);return {q:`${t} xếp các que tính như hình. ${t} đã xếp bao nhiêu que tính?`,a:String(n),n,g:`Đếm từng que tính: ${[...Array(n)].map((_,i)=>i+1).join(', ')}.\nCó ${n} que tính.`,sp:`@img:th1_que:${n}`,sim:{id:'th1_dem',v:{n,vat:1}}}}],
 ]);

 /* ---------- 1: hinhphang1 – Hình vuông, tròn, tam giác, chữ nhật ---------- */
 const HT={htron:'hình tròn',hvuong:'hình vuông',htg:'hình tam giác',hcn:'hình chữ nhật'},HL={tron:'hình tròn',vuong:'hình vuông',tg:'hình tam giác',tgt:'hình tam giác',hcn:'hình chữ nhật'};
 VA('1','hinhphang1',.12,[
  [4,()=>{const ks=Object.keys(HT),ns=ks.map(()=>R(0,4)),i=R(0,3),v=HT[ks[i]];if(ks[i]==='hcn')ns[1]=0;if(ns.reduce((a,b)=>a+b,0)<5)return null;
   return {q:P([`Trong hình bên có bao nhiêu ${v}?`,`Đếm số ${v} có trong hình bên.`,`Bạn ${P(TEN)} cắt các miếng bìa như hình. Có mấy miếng bìa là ${v}?`]),a:String(ns[i]),n:ns[i],g:`Tìm và đếm các ${v} (không kể các hình khác):\nCó ${ns[i]} ${v}.`,sp:`@img:th1_canh:${ks.map((k,j)=>k+'='+ns[j]).filter(x=>!/=0$/.test(x)).join(',')}:${R(1,999)}`,sim:{id:'th1_hinh',v:{tron:ns[0],vuong:ns[1],tg:ns[2],cn:ns[3]}}}}],
  [3,()=>{const m=R(4,6),loai=['tron','vuong','tg','hcn'],tg=P(loai),khac=loai.filter(x=>x!==tg&&!(tg==='hcn'&&x==='vuong'));const ds=[...Array(m-1)].map(()=>P(khac));const vt=R(0,m-1);ds.splice(vt,0,tg==='tg'?P(['tg','tgt']):tg);
   const ds2=ds.map(x=>x==='tg'&&R(0,1)?'tgt':x);ds2[vt]=ds[vt];
   return {q:`Trong dãy hình bên, hình số mấy là ${HL[tg]}?`,a:'Hình '+(vt+1),opts:O4('Hình '+(vt+1),[...Array(m)].map((_,i)=>'Hình '+(i+1))),g:`Quan sát từng hình: chỉ có hình số ${vt+1} là ${HL[tg]}.`,sp:`@img:th2_hinhlan:${ds2.join(',')}`}}],
  [3,()=>{const m=R(5,7),tg=P(['tron','vuong','tg','hcn']),ds=[...Array(m)].map(()=>P(tg==='hcn'?['tron','tg','tgt','hcn']:['tron','vuong','tg','tgt','hcn'])),c=ds.filter(x=>HL[x]===HL[tg]).length;if(!c)return null;
   return {q:`Trong dãy hình bên có mấy ${HL[tg]}?`,a:String(c),n:c,g:`Đếm các ${HL[tg]} trong dãy: có ${c} hình.`,sp:`@img:th2_hinhlan:${ds.join(',')}`}}],
  [2,()=>{const m=R(3,5),ds=[...Array(m)].map(()=>P(['tron','vuong','tg','tgt','hcn'])),i=R(0,m-1),r=HL[ds[i]];
   return {q:`Hình số ${i+1} trong dãy hình bên là hình gì?`,a:r,opts:['hình tròn','hình vuông','hình tam giác','hình chữ nhật'],g:`Hình số ${i+1} là ${r}.`,sp:`@img:th2_hinhlan:${ds.join(',')}`}}],
 ]);

 /* ---------- 1: khoi1 – Khối lập phương, khối hộp chữ nhật ---------- */
 const MAU=['do','vang','xanh','luc','cam','hong','tim'],LT='ABCDE';
 const KT={lp:'khối lập phương',hcn:'khối hộp chữ nhật',tru:'khối trụ',cau:'khối cầu'};
 const hangKhoi=(ds)=>'@img:khoi3d:'+ds.map(k=>k+'-'+P(MAU)).join(',');
 VA('1','khoi1',.12,[
  [4,()=>{const m=R(3,5),ds=[...Array(m)].map(()=>P(['lp','hcn'])),tg=P(['lp','hcn']),c=ds.filter(x=>x===tg).length;
   return {q:P([`Hình bên có bao nhiêu ${KT[tg]}?`,`Đếm số ${KT[tg]} trong hình bên.`]),a:String(c),n:c,g:`Các ${KT[tg]}: ${ds.map((x,i)=>x===tg?LT[i]:'').filter(Boolean).join(', ')||'không có'}.\nCó ${c} ${KT[tg]}.`,sp:hangKhoi(ds)}}],
  [3,()=>{const m=R(3,5),tg=P(['lp','hcn']),kh=tg==='lp'?'hcn':'lp',ds=[...Array(m)].map(()=>kh),i=R(0,m-1);ds[i]=tg;
   return {q:`Trong các khối ở hình bên, khối nào là ${KT[tg]}?`,a:'Khối '+LT[i],opts:O4('Khối '+LT[i],[...Array(m)].map((_,j)=>'Khối '+LT[j])),g:`Khối ${LT[i]} là ${KT[tg]}; các khối còn lại là ${KT[kh]}.`,sp:hangKhoi(ds)}}],
  [3,()=>{const m=R(3,5),ds=[...Array(m)].map(()=>P(['lp','hcn'])),i=R(0,m-1);
   return {q:`Khối ${LT[i]} trong hình bên là khối gì?`,a:KT[ds[i]],opts:['khối lập phương','khối hộp chữ nhật'],g:`Khối ${LT[i]} là ${KT[ds[i]]}.`,sp:hangKhoi(ds)}}],
  [3,()=>{const lp=R(0,1),vat=lp?P(['khối rubik','hộp quà hình vuông','viên đường','thùng các-tông vuông','con xúc xắc']):P(['hộp phấn','bể cá','viên gạch','hộp bút','tủ lạnh','hộp sữa tươi']);
   return {q:`${P(TEN)} có một ${vat} có dạng như hình bên. ${vat[0].toUpperCase()+vat.slice(1)} có dạng khối gì?`,a:lp?'khối lập phương':'khối hộp chữ nhật',opts:['khối lập phương','khối hộp chữ nhật'],g:lp?`Các mặt đều là hình vuông bằng nhau nên có dạng khối lập phương.`:`Các mặt là hình chữ nhật nên có dạng khối hộp chữ nhật.`,sp:'@img:hinh3d:'+(lp?'lapphuong':'hophcn'),sim:{id:'th1_khoi',v:{loai:lp?0:1,goc:30}}}}],
 ]);

 /* ---------- 1: vitri1 – Vị trí, định hướng (kệ 3 ngăn) ---------- */
 const KE=['ga','ca','tho','cam','tao','hoa','sao','bong','keo','thuyen','but','trung','la','oto','buom','carot'];
 const NGAN=['ngăn trên cùng','ngăn giữa','ngăn dưới cùng'],COT=['bên trái','ở giữa','bên phải'];
 const keMoi=()=>{const o=tron(KE).slice(0,9);const kq=o.map(k=>Math.random()<.15?'-':k);return kq};
 const tenV=k=>V1[k][0];
 VA('1','vitri1',.12,[
  [3,()=>{const o=keMoi(),cs=o.map((k,i)=>k!=='-'?i:-1).filter(i=>i>=0),i=P(cs),r=NGAN[Math.floor(i/3)];
   return {q:`Quan sát kệ đồ vật. ${tenV(o[i])[0].toUpperCase()+tenV(o[i]).slice(1)} ở ngăn nào?`,a:r,opts:NGAN.slice(),g:`${tenV(o[i])} nằm ở hàng thứ ${Math.floor(i/3)+1} tính từ trên xuống, tức là ${r}.`,sp:'@img:th1_ke:'+o.join(',')}}],
  [3,()=>{const o=keMoi(),cs=o.map((k,i)=>k!=='-'?i:-1).filter(i=>i>=0),i=P(cs),r=tenV(o[i]);
   return {q:`Quan sát kệ đồ vật. Ở ${NGAN[Math.floor(i/3)]}, đồ vật ${COT[i%3]==='ở giữa'?'ở giữa':'ở '+COT[i%3]} là gì?`,a:r,opts:O4(r,cs.filter(j=>j!==i).map(j=>tenV(o[j]))),g:`Tìm ${NGAN[Math.floor(i/3)]}, nhìn ô ${COT[i%3]}: đó là ${r}.`,sp:'@img:th1_ke:'+o.join(',')}}],
  [4,()=>{const o=keMoi(),cap=[];for(let i=0;i<9;i++){if(o[i]==='-')continue;if(i%3<2&&o[i+1]!=='-')cap.push([i,i+1,'ngay bên phải']);if(i%3>0&&o[i-1]!=='-')cap.push([i,i-1,'ngay bên trái']);if(i<6&&o[i+3]!=='-')cap.push([i,i+3,'ngay bên dưới']);if(i>=3&&o[i-3]!=='-')cap.push([i,i-3,'ngay bên trên'])}
   if(!cap.length)return null;const [a,b,w]=P(cap),r=tenV(o[b]);
   return {q:`Quan sát kệ đồ vật. Đồ vật ở ${w} ${tenV(o[a])} là gì?`,a:r,opts:O4(r,o.filter((k,j)=>k!=='-'&&j!==b&&j!==a).map(tenV)),g:`Tìm ${tenV(o[a])}, nhìn sang ô ${w.replace('ngay ','')}: đó là ${r}.`,sp:'@img:th1_ke:'+o.join(',')}}],
  [3,()=>{const o=keMoi(),cap=[];for(let i=0;i<9;i++)for(let j=0;j<9;j++){if(i===j||o[i]==='-'||o[j]==='-')continue;if(Math.floor(i/3)===Math.floor(j/3))cap.push([i,j,0]);if(i%3===j%3)cap.push([i,j,1])}
   if(!cap.length)return null;const [a,b,doc]=P(cap);
   if(!doc){const r=a%3<b%3?'bên trái':'bên phải';return {q:`Quan sát kệ đồ vật. ${tenV(o[a])[0].toUpperCase()+tenV(o[a]).slice(1)} ở bên trái hay bên phải ${tenV(o[b])}?`,a:r,opts:['bên trái','bên phải'],g:`Hai đồ vật cùng ở ${NGAN[Math.floor(a/3)]}; ${tenV(o[a])} ở ${r} ${tenV(o[b])}.`,sp:'@img:th1_ke:'+o.join(',')}}
   const r=a<b?'ở trên':'ở dưới';return {q:`Quan sát kệ đồ vật. ${tenV(o[a])[0].toUpperCase()+tenV(o[a]).slice(1)} ở trên hay ở dưới ${tenV(o[b])}?`,a:r,opts:['ở trên','ở dưới'],g:`${tenV(o[a])} ở ${NGAN[Math.floor(a/3)]}, ${tenV(o[b])} ở ${NGAN[Math.floor(b/3)]}.\nVậy ${tenV(o[a])} ${r} ${tenV(o[b])}.`,sp:'@img:th1_ke:'+o.join(','),sim:{id:'th1_vitri',v:{vt:a<b?0:1}}}}],
  [2,()=>{const n=tron(TEN).slice(0,R(3,4)),i=R(0,n.length-1),kieu=R(0,2);
   if(kieu===0&&i>0)return {q:`Các bạn xếp một hàng dọc theo thứ tự: ${n.join(', ')} (${n[0]} đứng đầu hàng). Bạn nào đứng ngay trước ${n[i]}?`,a:n[i-1],opts:n.filter(x=>x!==n[i]),g:`Đứng ngay trước ${n[i]} là bạn liền trước trong hàng: ${n[i-1]}.`};
   if(kieu===1&&i<n.length-1)return {q:`Các bạn xếp một hàng dọc theo thứ tự: ${n.join(', ')} (${n[0]} đứng đầu hàng). Bạn nào đứng ngay sau ${n[i]}?`,a:n[i+1],opts:n.filter(x=>x!==n[i]),g:`Đứng ngay sau ${n[i]} là bạn liền sau trong hàng: ${n[i+1]}.`};
   const m=n.slice(0,3);return {q:`Ba bạn ${m[0]}, ${m[1]}, ${m[2]} đứng thành hàng ngang, ${m[0]} ở bên trái, ${m[2]} ở bên phải. Bạn nào đứng ở giữa?`,a:m[1],opts:m.slice(),g:`${m[0]} bên trái, ${m[2]} bên phải nên ${m[1]} đứng ở giữa.`}}],
 ]);

 /* ---------- 1: ngaytuan1 – Các ngày trong tuần ---------- */
 VA('1','ngaytuan1',.12,[
  [3,()=>{const d=R(0,6),hq=(d+6)%7,nm=(d+1)%7,t=P(TEN),qua=R(0,1),r=qua?THU[hq]:THU[nm];
   return {q:`${P(['Bạn '+t+' nói:','Cô giáo hỏi:',t+' xem lịch:'])} Hôm nay là ${THU[d]}. ${qua?'Hôm qua':'Ngày mai'} (ô ?) là thứ mấy?`,a:r,opts:O4(r,[THU[hq],THU[nm],THU[d],THU[(d+2)%7],THU[(d+5)%7]]),g:`${qua?'Hôm qua là ngày liền trước hôm nay':'Ngày mai là ngày liền sau hôm nay'}.\nVậy ${qua?'hôm qua':'ngày mai'} là ${r}.`,sp:qua?`@img:th1_hoatuan:?:${d}:${nm}`:`@img:th1_hoatuan:${hq}:${d}:?`,sim:{id:'th1_tuan',v:{thu:d,cach:qua?-1:1}}}}],
  [3,()=>{const d=R(0,6),k=R(2,6),nua=R(0,1),x=nua?(d+k)%7:(d+7-k)%7;
   return {q:`Hôm nay là ${THU[d]}. ${nua?k+' ngày nữa':k+' ngày trước'} là thứ mấy?`,a:THU[x],opts:O4(THU[x],[THU[(x+1)%7],THU[(x+6)%7],THU[d],THU[(x+2)%7]]),g:`Đếm ${nua?'tiếp':'lùi'} ${k} ngày từ ${THU[d]}: ${[...Array(k)].map((_,i)=>THU[(d+(nua?i+1:7-i-1))%7]).join(', ')}.\nĐó là ${THU[x]}.`,sp:`@img:b00_tuan:${d}:`,sim:{id:'th1_tuan',v:{thu:d,cach:nua?k:-k}}}}],
  [5,()=>{const m=R(1,12),SN=[31,28,31,30,31,30,31,31,30,31,30,31],d=R(2,SN[m-1]-1),w=R(0,6),k=R(0,3);
   if(k===0)return {q:`Tờ lịch hôm nay như hình. Hôm nay là thứ mấy?`,a:THU[w],opts:O4(THU[w],THU),g:`Đọc dòng dưới cùng của tờ lịch: ${THU[w]}.`,sp:`@img:th1_tolich:${w}:${d}:${m}`};
   if(k===1)return {q:`Tờ lịch hôm nay như hình. Ngày mai là thứ mấy?`,a:THU[(w+1)%7],opts:O4(THU[(w+1)%7],THU),g:`Hôm nay là ${THU[w]}.\nNgày mai là ngày liền sau: ${THU[(w+1)%7]}.`,sp:`@img:th1_tolich:${w}:${d}:${m}`};
   if(k===2)return {q:`Tờ lịch hôm nay như hình. Ngày mai là ngày bao nhiêu của tháng ${m}?`,a:'ngày '+(d+1),n:d+1,fm:x=>'ngày '+x,g:`Hôm nay là ngày ${d} tháng ${m}.\nNgày mai là ngày ${d+1} tháng ${m}.`,sp:`@img:th1_tolich:${w}:${d}:${m}`};
   return {q:`Tờ lịch hôm nay như hình. Hôm qua là thứ mấy?`,a:THU[(w+6)%7],opts:O4(THU[(w+6)%7],THU),g:`Hôm nay là ${THU[w]}.\nHôm qua là ngày liền trước: ${THU[(w+6)%7]}.`,sp:`@img:th1_tolich:${w}:${d}:${m}`}}],
  [2,()=>{const i=R(0,6),j=(i+1)%7,k=(i+2)%7,r=THU[j],kieu=R(0,1);
   return {q:kieu?`Hôm qua là ${THU[i]}, ngày mai là ${THU[k]} (như hình). Hôm nay (ô ?) là thứ mấy?`:`Ba ngày liền nhau ghi trên ba bông hoa (như hình). Ngày ở giữa ${THU[i]} và ${THU[k]} (ô ?) là ngày nào?`,a:r,opts:O4(r,THU.filter(x=>x!==THU[i]&&x!==THU[k])),g:`Thứ tự các ngày: ${THU[i]}, ${r}, ${THU[k]}.\nNgày ở giữa là ${r}.`,sp:`@img:th1_hoatuan:${i}:?:${k}`}}],
  [1,()=>{const t=P(TEN),k=R(0,2);
   if(k===0)return {q:`${t} đi học từ thứ Hai đến thứ Sáu (xem hình các ngày trong tuần). Mỗi tuần ${t} đi học mấy ngày?`,a:'5',n:5,g:`Đếm: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu.\nCó 5 ngày.`,sp:'@img:b00_tuan:-:'};
   if(k===1)return {q:`Mỗi tuần ${t} được nghỉ học vào thứ Bảy và Chủ nhật. Mỗi tuần ${t} được nghỉ học mấy ngày?`,a:'2',n:2,g:`Thứ Bảy và Chủ nhật: 2 ngày.`,sp:'@img:b00_tuan:-:5,6'};
   return {q:`Ngày cuối cùng của một tuần lễ (trong hình) là ngày nào?`,a:'Chủ nhật',opts:['Chủ nhật','thứ Hai','thứ Bảy','thứ Sáu'],g:`Một tuần bắt đầu từ thứ Hai, kết thúc vào Chủ nhật.`,sp:'@img:b00_tuan:-:6'}}],
 ]);

 /* ---------- 1: dongho1 – Xem giờ đúng ---------- */
 const HD=[['thức dậy',[5,6,7]],['ăn sáng',[6,7]],['đến trường',[6,7]],['ăn trưa',[11,12]],['ngủ trưa',[12,1]],['tan học',[4,5]],['tưới cây',[4,5]],['đá bóng',[4,5]],['ăn tối',[6,7]],['xem phim hoạt hình',[7,8]],['đọc truyện',[8,9]],['đi ngủ',[9,10]]];
 const gioT=h=>h+' giờ';
 VA('1','dongho1',.12,[
  [3,()=>{const m=R(3,4),[hd,gh]=P(HD),h0=P(gh),s=new Set([h0]);for(let z=0;s.size<m&&z<500;z++)s.add(R(1,12));const hs=tron([...s]),i=hs.indexOf(h0),h=h0,t=P(TEN);if(hs.length<m)return null;
   return {q:`${P(['Hằng ngày','Hôm nay','Chủ nhật'])}, ${t} ${hd} lúc ${h} giờ. Đồng hồ nào dưới đây chỉ ${h} giờ?`,a:'Đồng hồ '+LT[i],opts:hs.map((_,j)=>'Đồng hồ '+LT[j]),g:`${h} giờ: kim dài chỉ số 12, kim ngắn chỉ số ${h}.\nĐó là đồng hồ ${LT[i]}.`,sp:`@img:th1_dongho3:${hs.join(',')}`,sim:{id:'th1_dongho',v:{gio:h,them:0}}}}],
  [4,()=>{const [hd,hs]=P(HD),h=P(hs),t=P(TEN),r=gioT(h);
   return {q:`${t} ${hd} lúc đồng hồ chỉ như hình. Hỏi ${t} ${hd} lúc mấy giờ?`,a:r,opts:O4(r,[gioT(h%12+1),gioT(h===1?12:h-1),gioT(12),gioT((h+1)%12+1),gioT(h===12?6:12-h||6)].filter(x=>x!==r)),g:`Kim dài chỉ số 12, kim ngắn chỉ số ${h}.\nVậy đồng hồ chỉ ${h} giờ.`,sp:`@img:th1_dongho3:${h}`,sim:{id:'th1_dongho',v:{gio:h,them:0}}}}],
  [3,()=>{const h=R(1,10),k=R(1,12-h),s=h+k;
   return {q:`Đồng hồ đang chỉ giờ như hình. Hỏi ${k} giờ nữa là mấy giờ?`,a:gioT(s),n:s,fm:x=>x+' giờ',g:`Đồng hồ chỉ ${h} giờ.\nĐếm thêm ${k} giờ: ${[...Array(k)].map((_,i)=>(h+i+1)+' giờ').join(', ')}.\nVậy ${k} giờ nữa là ${s} giờ.`,sp:`@img:th1_dongho3:${h}`,sim:{id:'th1_dongho',v:{gio:h,them:k}}}}],
  [2,()=>{const h=R(1,12),dai=R(0,1),r=dai?12:h;
   return {q:`Đồng hồ chỉ ${h} giờ (như hình). Kim ${dai?'dài':'ngắn'} chỉ vào số mấy?`,a:String(r),n:r,opts:O4(String(r),[12,h,h%12+1,6,3].map(String)),g:`Lúc ${h} giờ đúng: kim dài chỉ số 12, kim ngắn chỉ số ${h}.\nVậy kim ${dai?'dài':'ngắn'} chỉ số ${r}.`,sp:`@img:th1_dongho3:${h}`,sim:{id:'th1_dongho',v:{gio:h,them:0}}}}],
 ]);

 /* ===================== LỚP 2 ===================== */
 const B6=[['cam','quả cam','quả',[['dia','đĩa'],['ro','rổ'],['tui','túi'],['gio','giỏ']]],['keo','cái kẹo','cái',[['hop','hộp'],['tui','túi'],['goi','gói'],['dia','đĩa']]],['but','cái bút','cái',[['hop','hộp'],['hopbut','hộp bút']]],['vo','quyển vở','quyển',[['chong','chồng']]],['trung','quả trứng','quả',[['khay','khay'],['ro','rổ'],['hop','hộp']]],['bi','viên bi','viên',[['hop','hộp'],['tui','túi'],['lo','lọ']]],['hoa','bông hoa','bông',[['bo','bó'],['lo','lọ']]],['cay','cây con','cây',[['luong','luống'],['khay','khay']]]];
 const IC2={ga:['con gà','con'],vit:['con vịt','con'],tho:['con thỏ','con'],cam:['quả cam','quả'],tao:['quả táo','quả'],hoa:['bông hoa','bông'],sao:['ngôi sao','ngôi'],bong:['quả bóng','quả'],keo:['cái kẹo','cái'],thuyen:['chiếc thuyền','chiếc'],but:['cái bút','cái'],trung:['quả trứng','quả'],xoai:['quả xoài','quả'],la:['chiếc lá','chiếc'],nam:['cây nấm','cây'],ca:['con cá','con'],chim:['con chim','con']};
 const CH2={cam:'quả cam',tao:'quả táo',keo:'cái kẹo',trung:'quả trứng',bi:'viên bi',hoa:'bông hoa',but:'cái bút',xoai:'quả xoài',bong:'quả bóng'};
 const CHUA2={dia:'đĩa',hop:'hộp',lo:'lọ',tui:'túi'};
 const DV=['cm','dm','m','kg','l'];
 /* --- bảng nhân a (a ∈ A): tính nhẩm --- */
 const nhan1=A=>[
  [2,()=>{const a=P(A),b=R(1,10);return {q:P([`Tính nhẩm: ${a} × ${b}`,`${a} × ${b} = ?`]),a:String(a*b),n:a*b,g:`Dựa vào bảng nhân ${a}: ${a} × ${b} = ${a*b}`,sim:{id:'th2_nhom',v:{moi:a,nhom:b}}}}],
  [3,()=>{const a=P(A),b=R(1,10),u=P(DV);return {q:`Tính: ${a} ${u} × ${b}`,a:`${a*b} ${u}`,n:a*b,fm:x=>x+' '+u,g:`${a} × ${b} = ${a*b}\nVậy ${a} ${u} × ${b} = ${a*b} ${u}`}}],
  [2,()=>{const a=P(A),b=R(2,10);return {q:`${a} được lấy ${b} lần thì bằng bao nhiêu?`,a:String(a*b),n:a*b,g:`${a} được lấy ${b} lần viết là ${a} × ${b}.\n${a} × ${b} = ${a*b}`,sim:{id:'th2_nhom',v:{moi:a,nhom:b}}}}],
  [7,()=>{const a=P(A),b=R(1,10),p=a*b,c=R(0,1)?R(1,60):-R(1,p);const r=p+c;if(r<0)return null;return {q:`Tính: ${a} × ${b} ${c>0?'+':'−'} ${Math.abs(c)}`,a:String(r),n:r,g:`${a} × ${b} ${c>0?'+':'−'} ${Math.abs(c)} = ${p} ${c>0?'+':'−'} ${Math.abs(c)}\n= ${r}`}}],
  [1,()=>{const a=P(A),b=R(1,10),p=a*b,dung=R(0,1),w=dung?p:p+P([a,-a,1,-1,2]);if(w<0)return null;return {q:`Đúng ghi Đ, sai ghi S: ${a} × ${b} = ${w}`,a:dung?'Đ':'S',opts:['Đ','S'],g:`${a} × ${b} = ${p}${dung?'':' (không phải '+w+')'}.\nVậy ghi ${dung?'Đ':'S'}.`}}],
  [1,()=>{const a=P(A),b=R(2,10);return {q:`Tích của ${a} và ${b} là bao nhiêu?`,a:String(a*b),n:a*b,g:`Tích của ${a} và ${b} là ${a} × ${b} = ${a*b}.`}}],
 ];
 /* --- bảng nhân a: số còn thiếu --- */
 const nhan2=A=>[
  [5,()=>{const a=P(A),b=R(1,10),p=a*b,op=R(0,1),c=op?R(1,30):R(1,p);const r=op?p+c:p-c;return {q:`Số? Tính theo sơ đồ (như hình): ${a} → (× ${b}) → … → (${op?'+':'−'} ${c}) → ?`,a:String(r),n:r,g:`${a} × ${b} = ${p}\n${p} ${op?'+':'−'} ${c} = ${r}\nSố cần điền là ${r}.`,sp:`@img:b04_may:${a},× ${b},${op?'+':'−'} ${c},?`}}],
  [3,()=>{const a=P(A),b=R(1,10);return {q:`Số? ${a} × ? = ${a*b}`,a:String(b),n:b,g:`Nhẩm bảng nhân ${a}: ${a} × ${b} = ${a*b}.\nSố cần điền là ${b}.`,sim:{id:'th2_nhom',v:{moi:a,nhom:b}}}}],
  [3,()=>{const a=P(A),s=R(1,6),n=5,h=R(0,n-1),ds=[...Array(n)].map((_,i)=>a*(s+i));return {q:`Số? Đếm thêm ${a}: ${ds.map((x,i)=>i===h?'?':x).join(', ')}`,a:String(ds[h]),n:ds[h],g:`Mỗi số hơn số liền trước ${a} đơn vị.\nSố cần điền là ${ds[h]} (${a} × ${s+h} = ${ds[h]}).`}}],
  [3,()=>{const a=P(A),b=R(1,10);let c=R(1,10);if(c===b&&R(0,1))c=b;const x=a*b,y=a*c,d=dauSS(x,y);return {q:`Điền dấu >, <, = : ${a} × ${b} … ${a} × ${c}`,a:d,opts:SS3.slice(),g:`${a} × ${b} = ${x}; ${a} × ${c} = ${y}\n${x} ${d} ${y}`}}],
  [2,()=>{const a=P(A),b=R(1,10),p=a*b,c=p+P([-2,-1,0,1,2,a,-a]);if(c<0)return null;const d=dauSS(p,c);return {q:`Điền dấu >, <, = : ${a} × ${b} … ${c}`,a:d,opts:SS3.slice(),g:`${a} × ${b} = ${p}\n${p} ${d} ${c}`}}],
  [2,()=>{const a=P(A),b=R(2,10),p=a*b,c=R(1,p-1);return {q:`Số? ${a} × ${b} = ? + ${c}`,a:String(p-c),n:p-c,g:`${a} × ${b} = ${p}\n${p} = ${p-c} + ${c}. Số cần điền là ${p-c}.`}}],
  [2,()=>{const a=P(A),b=R(1,10);const r=R(0,1);return r?{q:`Số? Thừa số ${a}, thừa số ${b}, tích là ?`,a:String(a*b),n:a*b,g:`Tích = ${a} × ${b} = ${a*b}`}:{q:`Số? Thừa số ${a}, thừa số ?, tích là ${a*b}`,a:String(b),n:b,g:`${a} × ${b} = ${a*b} nên thừa số cần tìm là ${b}.`}}],
 ];
 /* --- bảng chia a: tính nhẩm --- */
 const chia1=A=>[
  [2,()=>{const a=P(A),b=R(1,10);return {q:P([`Tính nhẩm: ${a*b} : ${a}`,`${a*b} : ${a} = ?`]),a:String(b),n:b,g:`Vì ${a} × ${b} = ${a*b} nên ${a*b} : ${a} = ${b}`,sim:{id:'th2_chia',v:{tong:a*b,phan:a,kieu:0}}}}],
  [3,()=>{const a=P(A),b=R(1,10),u=P(DV);return {q:`Tính: ${a*b} ${u} : ${a}`,a:`${b} ${u}`,n:b,fm:x=>x+' '+u,g:`${a*b} : ${a} = ${b}\nVậy ${a*b} ${u} : ${a} = ${b} ${u}`}}],
  [9,()=>{const a=P(A),b=R(1,10),p=a*b,c=R(0,1)?R(1,80):-R(1,b);const r=b+c;if(r<0)return null;return {q:`Tính: ${p} : ${a} ${c>0?'+':'−'} ${Math.abs(c)}`,a:String(r),n:r,g:`${p} : ${a} ${c>0?'+':'−'} ${Math.abs(c)} = ${b} ${c>0?'+':'−'} ${Math.abs(c)}\n= ${r}`}}],
  [2,()=>{const a=P(A),b=R(1,10);return {q:`Từ phép nhân ${a} × ${b} = ${a*b}, em hãy tính: ${a*b} : ${a} = ?`,a:String(b),n:b,g:`Lấy tích chia cho thừa số ${a} được thừa số kia.\n${a*b} : ${a} = ${b}`}}],
  [3,()=>{const a=P(A),b=R(1,10),dung=R(0,1),w=dung?b:b+P([1,-1,2,-2,a]);if(w<0)return null;return {q:`Đúng ghi Đ, sai ghi S: ${a*b} : ${a} = ${w}`,a:dung?'Đ':'S',opts:['Đ','S'],g:`${a*b} : ${a} = ${b}${dung?'':' (không phải '+w+')'}.\nVậy ghi ${dung?'Đ':'S'}.`}}],
  [1,()=>{const a=P(A),b=R(1,10);return {q:`Thương của ${a*b} và ${a} là bao nhiêu?`,a:String(b),n:b,g:`Thương của ${a*b} và ${a} là ${a*b} : ${a} = ${b}.`}}],
 ];
 /* --- bảng chia a: số còn thiếu --- */
 const chia1b=A=>[[3,()=>{const a=P(A),b=R(1,10),u=P(DV),c=R(1,20);return {q:`Tính: ${a*b} ${u} : ${a} + ${c} ${u}`,a:`${b+c} ${u}`,n:b+c,fm:x=>x+' '+u,g:`${a*b} ${u} : ${a} = ${b} ${u}\n${b} ${u} + ${c} ${u} = ${b+c} ${u}`}}]];
 const chia2=A=>[
  [3,()=>{const a=P(A),b=R(1,10),dung=R(0,1),w=dung?a*b:a*b+P([1,-1,2,-2,a,-a]);if(w<=0)return null;return {q:`Đúng ghi Đ, sai ghi S: Số bị chia là ${w}, số chia là ${a} thì thương là ${b}.`,a:dung?'Đ':'S',opts:['Đ','S'],g:`${b} × ${a} = ${a*b} nên ${a*b} : ${a} = ${b}.\n${dung?'Số bị chia đúng là '+w+'. Ghi Đ.':'Số bị chia phải là '+(a*b)+', không phải '+w+'. Ghi S.'}`}}],
  [7,()=>{const a=P(A),b=R(1,10),p=a*b,op=R(0,1),c=op?R(1,60):R(1,b);const r=op?b+c:b-c;return {q:`Số? Tính theo sơ đồ (như hình): ${p} → (: ${a}) → … → (${op?'+':'−'} ${c}) → ?`,a:String(r),n:r,g:`${p} : ${a} = ${b}\n${b} ${op?'+':'−'} ${c} = ${r}\nSố cần điền là ${r}.`,sp:`@img:b04_may:${p},: ${a},${op?'+':'−'} ${c},?`}}],
  [3,()=>{const a=P(A),b=R(2,10),c=R(1,b-1);return {q:`Số? ${a*b} : ${a} = ? + ${c}`,a:String(b-c),n:b-c,g:`${a*b} : ${a} = ${b}\n${b} = ${b-c} + ${c}. Số cần điền là ${b-c}.`}}],
  [3,()=>{const a=P(A),b=R(1,10);return {q:`Số? ? : ${a} = ${b}`,a:String(a*b),n:a*b,g:`Số cần điền chia cho ${a} được ${b}, đó là ${b} × ${a} = ${a*b}.\nThử lại: ${a*b} : ${a} = ${b}`}}],
  [2,()=>{const a=P(A),b=R(1,10);if(a===b)return null;return {q:`Số? ${a*b} : ? = ${b}`,a:String(a),n:a,g:`${a*b} chia cho mấy được ${b}? Ta có ${b} × ${a} = ${a*b}.\nSố cần điền là ${a}.`}}],
  [3,()=>{const a=P(A),s=R(5,10),n=5,h=R(0,n-1),ds=[...Array(n)].map((_,i)=>a*(s-i));return {q:`Số? Đếm bớt ${a}: ${ds.map((x,i)=>i===h?'?':x).join(', ')}`,a:String(ds[h]),n:ds[h],g:`Mỗi số kém số liền trước ${a} đơn vị.\nSố cần điền là ${ds[h]}.`}}],
  [3,()=>{const a=P(A),b=R(1,10),c=R(1,10),d=dauSS(b,c);return {q:`Điền dấu >, <, = : ${a*b} : ${a} … ${a*c} : ${a}`,a:d,opts:SS3.slice(),g:`${a*b} : ${a} = ${b}; ${a*c} : ${a} = ${c}\n${b} ${d} ${c}`}}],
  [2,()=>{const a=P(A),b=R(1,10),c=b+P([-1,0,1,2,-2]);if(c<0)return null;const d=dauSS(b,c);return {q:`Điền dấu >, <, = : ${a*b} : ${a} … ${c}`,a:d,opts:SS3.slice(),g:`${a*b} : ${a} = ${b}\n${b} ${d} ${c}`}}],
  [2,()=>{const a=P(A),b=R(1,10);return {q:`Số? Số bị chia ${a*b}, số chia ${a}, thương là ?`,a:String(b),n:b,g:`Thương = ${a*b} : ${a} = ${b}`}}],
 ];
 /* --- bài toán nhân có hình (nhóm bằng nhau) --- */
 const nhanLV=A=>[
  [4,()=>{const [k,v,cl,hs]=P(B6),[hk,h]=P(hs),a=P(A),b=R(2,10),t=P(TEN),p=a*b;
   const q=R(0,1)?`Mỗi ${h} có ${a} ${v}. Hỏi ${b} ${h} như thế có bao nhiêu ${v}?`:`${t} xếp ${v} vào ${b} ${h}, mỗi ${h} có ${a} ${v} (như hình). Hỏi ${t} đã xếp bao nhiêu ${v}?`;
   return {q,a:`${p} ${cl}`,n:p,fm:x=>x+' '+cl,g:`Bài giải\nSố ${v} có là:\n${a} × ${b} = ${p} (${cl})\nĐáp số: ${p} ${v}.`,sp:`@img:b06_nhom:${hk}:${k}:${a}:${b}`,sim:{id:'th2_nhom',v:{moi:a,nhom:b}}}}],
  [2,()=>{const ban=R(0,1),a=P(A),b=R(2,10),p=a*b;
   return ban?{q:`Mỗi bàn có ${a} bạn ngồi (như hình). Hỏi ${b} bàn có bao nhiêu bạn?`,a:`${p} bạn`,n:p,fm:x=>x+' bạn',g:`Bài giải\nSố bạn ngồi ở ${b} bàn là:\n${a} × ${b} = ${p} (bạn)\nĐáp số: ${p} bạn.`,sp:`@img:b03_nhom:ban:${a}:${b}`,sim:{id:'th2_nhom',v:{moi:a,nhom:b}}}
    :{q:`Mỗi hộp có ${a} cái bánh (như hình). Hỏi ${b} hộp có bao nhiêu cái bánh?`,a:`${p} cái bánh`,n:p,fm:x=>x+' cái bánh',g:`Bài giải\nSố cái bánh có là:\n${a} × ${b} = ${p} (cái bánh)\nĐáp số: ${p} cái bánh.`,sp:`@img:b03_nhom:banh:${a}:${b}`,sim:{id:'th2_nhom',v:{moi:a,nhom:b}}}}],
  [3,()=>{const k=P(Object.keys(IC2)),[v,cl]=IC2[k],c=P(A),h=R(2,6),p=c*h,t=P(TEN);
   return {q:P([`${t} xếp các ${v} thành ${h} hàng, mỗi hàng có ${c} ${v} (như hình). Hỏi ${t} đã xếp bao nhiêu ${v}?`,`Có ${h} hàng ${v}, mỗi hàng có ${c} ${v} (như hình). Hỏi có bao nhiêu ${v}?`]),a:`${p} ${cl}`,n:p,fm:x=>x+' '+cl,g:`Bài giải\nSố ${v} có là:\n${c} × ${h} = ${p} (${cl})\nĐáp số: ${p} ${v}.`,sp:`@img:th2_mang:${k}:${h}:${c}`,sim:{id:'th2_nhom',v:{moi:c,nhom:h}}}}],
 ];
 const chiaLV=A=>[
  [3,()=>{const k=P(Object.keys(CH2)),v=CH2[k],ch=P(Object.keys(CHUA2)),h=CHUA2[ch],a=P(A),b=R(1,10),tg=a*b,t=P(TEN);if(tg<4)return null;
   return {q:`${t} có ${tg} ${v}, xếp vào các ${h}, mỗi ${h} ${a} ${v} (như hình). Hỏi ${t} xếp được mấy ${h}?`,a:`${b} ${h}`,n:b,fm:x=>x+' '+h,g:`Bài giải\nSố ${h} xếp được là:\n${tg} : ${a} = ${b} (${h})\nĐáp số: ${b} ${h}.`,sp:`@img:th2_chianhom:${k}:${tg}:${a}:${ch}`,sim:{id:'th2_chia',v:{tong:tg,phan:a,kieu:0}}}}],
  [3,()=>{const k=P(Object.keys(CH2)),v=CH2[k],cl=v.split(' ')[0],ch=P(Object.keys(CHUA2)),h=CHUA2[ch],a=P(A),b=R(1,10),tg=a*b,t=P(TEN);if(tg<4)return null;
   return {q:`${t} có ${tg} ${v}, chia đều vào ${a} ${h}. Hỏi mỗi ${h} có mấy ${v}?`,a:`${b} ${cl}`,n:b,fm:x=>x+' '+cl,g:`Bài giải\nMỗi ${h} có số ${v} là:\n${tg} : ${a} = ${b} (${cl})\nĐáp số: ${b} ${v}.`,sp:`@img:b01_tomtat:Có=${tg} ${v}|Chia đều vào=${a} ${h}|Mỗi ${h}=? ${v}`,sim:{id:'th2_chia',v:{tong:tg,phan:a,kieu:0}}}}],
 ];
 /* tb2: bảng nhân 2, 5 và bảng chia 2, 5 – mức 1 (tính nhẩm), mức 2 (số còn thiếu) */
 VA('2','tb2_39_1',.08,nhan1([2]));VA('2','tb2_40_1',.08,nhan1([5]));
 VA('2','tb2_39_2',.08,nhan2([2]));VA('2','tb2_40_2',.08,nhan2([5]));
 VA('2','tb2_43_1',.05,[...chia1([2]),...chia1b([2])]);VA('2','tb2_44_1',.05,[...chia1([5]),...chia1b([5])]);
 VA('2','tb2_43_2',.05,chia2([2]));VA('2','tb2_44_2',.05,chia2([5]));
 /* n25, c25: bảng nhân/chia 2, 5 (tổng hợp) */
 VA('2','n25',.12,[...nhan1([2,5]),...nhan2([2,5]).map(d=>[d[0]*0.7,d[1]]),...nhanLV([2,5]).map(d=>[d[0]*0.5,d[1]])]);
 VA('2','c25',.12,[...chia1([2,5]),...chia2([2,5]).map(d=>[d[0]*0.7,d[1]]),...chiaLV([2,5]).map(d=>[d[0]*0.7,d[1]])]);
 /* lv2n: bài toán phép nhân có lời văn (luôn có hình) */
 VA('2','lv2n',.12,[...nhanLV([2,5]),
  [2,()=>{const b=R(2,10),p=2*b,t=P(TEN);return {q:`Mỗi con gà có 2 chân. Hỏi ${b} con gà (như hình) có bao nhiêu chân?`,a:`${p} chân`,n:p,fm:x=>x+' chân',g:`Bài giải\nSố chân của ${b} con gà là:\n2 × ${b} = ${p} (chân)\nĐáp số: ${p} chân.`,sp:`@img:th2_mang:ga:1:${b}`}}],
 ]);

 /* ---------- 2: phepnhan2 – Phép nhân (tổng các số hạng bằng nhau) ---------- */
 const tongL=(a,b)=>Array(b).fill(a).join(' + ');
 VA('2','phepnhan2',.12,[
  [4,()=>{const [k,v,cl,hs]=P(B6),[hk,h]=P(hs),a=R(2,5),b=R(2,6),r=`${a} × ${b} = ${a*b}`;
   return {q:`Mỗi ${h} có ${a} ${v}, có ${b} ${h} (như hình). Viết phép nhân thích hợp.`,a:r,opts:O4(r,[`${b} × ${a} = ${a*b}`,`${a} + ${b} = ${a+b}`,`${a} × ${b} = ${a*b+a}`,`${a} × ${b+1} = ${a*(b+1)}`]),g:`${a} ${v} được lấy ${b} lần: ${tongL(a,b)} = ${a*b}\nViết thành phép nhân: ${a} × ${b} = ${a*b}`,sp:`@img:b06_nhom:${hk}:${k}:${a}:${b}`,sim:{id:'th2_nhom',v:{moi:a,nhom:b}}}}],
  [3,()=>{const a=R(2,5),b=R(2,6),r=`${a} × ${b}`,[k,,,hs]=P(B6),[hk]=P(hs);
   return {q:`Chuyển tổng thành phép nhân: ${tongL(a,b)}`,a:r,opts:O4(r,[`${b} × ${a}`,`${a} + ${b}`,`${a} × ${b+1}`,`${a} × ${b-1}`]),g:`Có ${b} số hạng, mỗi số hạng đều bằng ${a}.\n${tongL(a,b)} = ${a} × ${b}`,sp:`@img:b06_nhom:${hk}:${k}:${a}:${b}`,sim:{id:'th2_nhom',v:{moi:a,nhom:b}}}}],
  [3,()=>{const a=R(2,5),b=R(2,6),r=tongL(a,b);if(a===b)return null;
   return {q:`Phép nhân ${a} × ${b} ứng với tổng nào dưới đây?`,a:r,opts:O4(r,[tongL(b,a),tongL(a,b+1),tongL(a,b-1),`${a} + ${b}`]),g:`${a} × ${b} nghĩa là ${a} được lấy ${b} lần.\n${a} × ${b} = ${r}`}}],
  [3,()=>{const a=R(2,5),b=R(2,6),[k,,,hs]=P(B6),[hk]=P(hs);
   return {q:`Tính tổng rồi viết kết quả của phép nhân: ${tongL(a,b)} = ? (như hình)`,a:String(a*b),n:a*b,g:`${tongL(a,b)} = ${a*b}\nVậy ${a} × ${b} = ${a*b}`,sp:`@img:b06_nhom:${hk}:${k}:${a}:${b}`,sim:{id:'th2_nhom',v:{moi:a,nhom:b}}}}],
  [2,()=>{const a=R(2,5),b=R(2,9),r=`${a} × ${b}`;
   return {q:`${a} được lấy ${b} lần, viết thành phép nhân nào?`,a:r,opts:O4(r,[`${b} × ${a}`,`${a} + ${b}`,`${a} × ${a}`,`${b} + ${a}`,`${a} × ${b+1}`,`${a} + ${a}`,`${a} × ${b-1}`]),g:`${a} được lấy ${b} lần viết là ${a} × ${b}.`}}],
 ]);

 {const s=G('2','phepnhan2');if(s){const g1=s.gen;s.gen=function(){const r=g1.call(this);if(r&&!r._v&&!r.opts&&/^Chuyển thành phép nhân/.test(String(r.q))){const m=String(r.a).match(/^(\d+) × (\d+) = (\d+)$/);if(m){const a=+m[1],b=+m[2];r.opts=O4(r.a,[`${b} × ${a} = ${a*b}`,`${a} + ${b} = ${a+b}`,`${a} × ${b} = ${a*b+a}`,`${a} × ${b+1} = ${a*(b+1)}`]);if(!r.g)r.g=`Có ${b} số hạng, mỗi số hạng bằng ${a}.\n${tongL(a,b)} = ${a} × ${b} = ${a*b}`}}return r}}}

 /* ---------- 2: thuaso2 – Thừa số, tích ---------- */
 VA('2','thuaso2',.12,[
  [3,()=>{const a=R(2,5),b=R(1,10);if(!(a===2||a===5||b<=5))return null;return {q:P([`Hai thừa số là ${a} và ${b}. Tích bằng bao nhiêu?`,`Số? Thừa số thứ nhất là ${a}, thừa số thứ hai là ${b}, tích là ?`]).replace('Tích bằng bao nhiêu?','Tích bằng bao nhiêu?'),a:String(a*b),n:a*b,g:`Tích = ${a} × ${b} = ${a*b}`}}],
  [2,()=>{const a=R(2,5),b=R(2,10);if(!(a===2||a===5||b<=5))return null;if(a===b||a*b===a||a*b===b)return null;const hoi=R(0,2),r=[a,b,a*b][hoi];
   return {q:`Trong phép nhân ${a} × ${b} = ${a*b}, ${['thừa số thứ nhất','thừa số thứ hai','tích'][hoi]} là số nào?`,a:String(r),n:r,opts:O4(String(r),[a,b,a*b,a+b].map(String)),g:`Trong ${a} × ${b} = ${a*b}: ${a} và ${b} là thừa số, ${a*b} là tích.\nVậy ${['thừa số thứ nhất','thừa số thứ hai','tích'][hoi]} là ${r}.`}}],
  [3,()=>{const a=R(2,5),b=R(2,10);if(!(a===2||a===5||b<=5))return null;if(a===b)return null;return {q:`Số? Tích là ${a*b}, một thừa số là ${a}. Thừa số còn lại là ?`,a:String(b),n:b,g:`${a} × ${b} = ${a*b}\nVậy thừa số còn lại là ${b}.`}}],
  [2,()=>{const a=R(2,5),b=R(2,10),r=`${a} × ${b} = ${a*b}`;if(!(a===2||a===5||b<=5))return null;return {q:`Viết phép nhân, biết hai thừa số là ${a} và ${b}.`,a:r,opts:O4(r,[`${a} + ${b} = ${a+b}`,`${a} × ${b} = ${a*b+1}`,`${a} × ${b} = ${a+b}`,`${a} × ${b} = ${a*b-1}`]),g:`Phép nhân: ${a} × ${b} = ${a*b}`}}],
  [4,()=>{const a=R(2,5),b=R(2,10);if(!(a===2||a===5||b<=5))return null;if(a===b)return null;const x=P([a,b,a*b]),ten=x===a*b?'tích':'thừa số',noi=P(['tích','thừa số']),dung=noi===ten;
   return {q:`Đúng ghi Đ, sai ghi S: Trong phép nhân ${a} × ${b} = ${a*b}, số ${x} là ${noi}.`,a:dung?'Đ':'S',opts:['Đ','S'],g:`Số ${x} là ${ten}.\nVậy ghi ${dung?'Đ':'S'}.`}}],
 ]);

 /* ---------- 2: phepchia2 – Phép chia ---------- */
 VA('2','phepchia2',.12,[
  [3,()=>{const a=R(2,5),b=R(1,10);if(!(a===2||a===5||b<=5))return null;return {q:`${a*b} : ${a} = ?`,a:String(b),n:b,g:`Vì ${a} × ${b} = ${a*b} nên ${a*b} : ${a} = ${b}`,sim:{id:'th2_chia',v:{tong:a*b,phan:a,kieu:0}}}}],
  [3,()=>{const k=P(Object.keys(CH2)),v=CH2[k],cl=v.split(' ')[0],ch=P(Object.keys(CHUA2)),h=CHUA2[ch],a=R(2,5),b=R(2,6),tg=a*b,t=P(TEN);if(!(a===2||a===5||b<=5))return null;
   return {q:`${t} có ${tg} ${v}, chia đều vào ${a} ${h}. Mỗi ${h} có mấy ${v}?`,a:`${b} ${cl}`,n:b,fm:x=>x+' '+cl,g:`Chia đều ${tg} ${v} vào ${a} ${h}:\n${tg} : ${a} = ${b}\nMỗi ${h} có ${b} ${v}.`,sp:`@img:b01_tomtat:Có=${tg} ${v}|Chia đều vào=${a} ${h}|Mỗi ${h}=? ${v}`,sim:{id:'th2_chia',v:{tong:tg,phan:a,kieu:0}}}}],
  [3,()=>{const k=P(Object.keys(CH2)),v=CH2[k],ch=P(Object.keys(CHUA2)),h=CHUA2[ch],a=R(2,5),b=R(2,6),tg=a*b;if(!(a===2||a===5||b<=5))return null;
   return {q:`Có ${tg} ${v}, xếp vào mỗi ${h} ${a} ${v} (như hình). Được mấy ${h}?`,a:`${b} ${h}`,n:b,fm:x=>x+' '+h,g:`Chia theo nhóm, mỗi nhóm ${a}:\n${tg} : ${a} = ${b}\nĐược ${b} ${h}.`,sp:`@img:th2_chianhom:${k}:${tg}:${a}:${ch}`,sim:{id:'th2_chia',v:{tong:tg,phan:a,kieu:1}}}}],
  [3,()=>{const a=R(2,5),b=R(2,10);if(!(a===2||a===5||b<=5))return null;if(a===b)return null;const p=a*b,r=`${p} : ${a} = ${b}; ${p} : ${b} = ${a}`;
   return {q:`Từ phép nhân ${a} × ${b} = ${p}, viết hai phép chia tương ứng.`,a:r,opts:O4(r,[`${p} : ${a} = ${b}; ${p} : ${b} = ${a+1}`,`${a} : ${b} = ${p}; ${b} : ${a} = ${p}`,`${p} : ${a} = ${b+1}; ${p} : ${b} = ${a}`,`${p} : ${a} = ${a}; ${p} : ${b} = ${b}`]),g:`Lấy tích chia cho thừa số này được thừa số kia:\n${p} : ${a} = ${b}\n${p} : ${b} = ${a}`}}],
  [2,()=>{const a=R(2,5),b=R(1,10);if(!(a===2||a===5||b<=5))return null;return {q:`Số? ${a} × ${b} = ${a*b}, vậy ${a*b} : ${b} = ?`,a:String(a),n:a,g:`Lấy tích chia cho thừa số ${b} được thừa số ${a}.\n${a*b} : ${b} = ${a}`}}],
 ]);

 /* ---------- 2: sbc2 – Số bị chia, số chia, thương ---------- */
 const bo3=()=>{for(let k=0;k<30;k++){const b=R(2,5),q=R(2,10),a=b*q;if(q!==b&&a!==b&&a!==q&&(b===2||b===5||q<=5))return [a,b,q]}return [10,2,5]};
 VA('2','sbc2',.1,[
  [4,()=>{const [a,b,q]=bo3(),k=P(Object.keys(CH2)),v=CH2[k],cl=v.split(' ')[0],t=P(TEN),hoi=R(0,2),ten=['số bị chia','số chia','thương'][hoi],x=[a,b,q][hoi];
   return {q:`${t} chia đều ${a} ${v} cho ${b} bạn, mỗi bạn được ${q} ${cl}. Ta có phép chia ${a} : ${b} = ${q}. Số ${x} trong phép chia gọi là gì?`,a:ten,opts:['số bị chia','số chia','thương','tích'],g:`Trong ${a} : ${b} = ${q}: ${a} là số bị chia, ${b} là số chia, ${q} là thương.\nVậy số ${x} là ${ten}.`,sim:{id:'th2_chia',v:{tong:a,phan:b,kieu:0}}}}],
  [3,()=>{const [a,b,q]=bo3();return {q:`Số bị chia là ${a}, số chia là ${b}. Thương bằng bao nhiêu?`,a:String(q),n:q,g:`Thương = ${a} : ${b} = ${q}`,sim:{id:'th2_chia',v:{tong:a,phan:b,kieu:0}}}}],
  [3,()=>{const [a,b,q]=bo3(),hoi=R(0,2),ten=['số bị chia','số chia','thương'][hoi],r=[a,b,q][hoi];
   return {q:`Trong phép chia ${a} : ${b} = ${q}, ${ten} là số nào?`,a:String(r),n:r,opts:O4(String(r),[a,b,q,a+b].map(String)),g:`Trong ${a} : ${b} = ${q}: ${a} là số bị chia, ${b} là số chia, ${q} là thương.\nVậy ${ten} là ${r}.`}}],
  [2,()=>{const [a,b,q]=bo3(),r=`${a} : ${b} = ${q}`;return {q:`Viết phép chia, biết số bị chia là ${a}, số chia là ${b}.`,a:r,opts:O4(r,[`${b} : ${a} = ${q}`,`${a} : ${q} = ${b+1}`,`${a} : ${b} = ${q+1}`,`${a} − ${b} = ${a-b}`]),g:`Phép chia: số bị chia : số chia = thương.\n${a} : ${b} = ${q}`}}],
  [2,()=>{const [a,b,q]=bo3(),x=P([a,b,q]),ten=x===a?'số bị chia':x===b?'số chia':'thương',noi=P(['số bị chia','số chia','thương']),dung=noi===ten;
   return {q:`Đúng ghi Đ, sai ghi S: Trong phép chia ${a} : ${b} = ${q}, số ${x} là ${noi}.`,a:dung?'Đ':'S',opts:['Đ','S'],g:`Số ${x} là ${ten}.\nVậy ghi ${dung?'Đ':'S'}.`}}],
  [2,()=>{const [a,b,q]=bo3();return {q:`Số? Số bị chia là ${a}, thương là ${q}. Số chia là ?`,a:String(b),n:b,g:`${a} chia cho mấy được ${q}? Vì ${q} × ${b} = ${a} nên ${a} : ${b} = ${q}.\nSố chia là ${b}.`}}],
  [2,()=>{const [a,b,q]=bo3();return {q:`Số? Thương là ${q}, số chia là ${b}. Số bị chia là ?`,a:String(a),n:a,g:`Số bị chia = thương × số chia = ${q} × ${b} = ${a}\nThử lại: ${a} : ${b} = ${q}`}}],
 ]);

 /* ---------- 2: dv2 – Đổi đơn vị độ dài m, dm, cm ---------- */
 VA('2','dv2',.12,[
  [3,()=>{const k=R(0,2),a=R(1,9);if(k===0)return {q:`${a} dm = … cm`,a:String(a*10),n:a*10,g:`1 dm = 10 cm\n${a} dm = ${a} × 10 cm = ${a*10} cm`};if(k===1)return {q:`${a} m = … dm`,a:String(a*10),n:a*10,g:`1 m = 10 dm\n${a} m = ${a*10} dm`};return {q:`${a} m = … cm`,a:String(a*100),n:a*100,g:`1 m = 100 cm\n${a} m = ${a*100} cm`}}],
  [3,()=>{const k=R(0,2),a=R(1,9);if(k===0)return {q:`${a*10} cm = … dm`,a:String(a),n:a,g:`10 cm = 1 dm\n${a*10} cm = ${a} dm`};if(k===1)return {q:`${a*10} dm = … m`,a:String(a),n:a,g:`10 dm = 1 m\n${a*10} dm = ${a} m`};return {q:`${a*100} cm = … m`,a:String(a),n:a,g:`100 cm = 1 m\n${a*100} cm = ${a} m`}}],
  [3,()=>{const [U,u,r]=P([['dm','cm',10],['m','dm',10],['m','cm',100]]),x=R(1,9),y=x*r+P(r===10?[-5,-1,0,0,1,5,-10,10]:[-50,-10,0,0,10,50,-100]);if(y<1||y>1000)return null;const vx=x*r,d=dauSS(vx,y),lt=R(0,1);
   return lt?{q:`Điền dấu >, <, = : ${x} ${U} … ${y} ${u}`,a:d,opts:SS3.slice(),g:`Đổi: ${x} ${U} = ${vx} ${u}.\n${vx} ${u} ${d} ${y} ${u}\nVậy ${x} ${U} ${d} ${y} ${u}.`}:{q:`Điền dấu >, <, = : ${y} ${u} … ${x} ${U}`,a:dauSS(y,vx),opts:SS3.slice(),g:`Đổi: ${x} ${U} = ${vx} ${u}.\n${y} ${u} ${dauSS(y,vx)} ${vx} ${u}\nVậy ${y} ${u} ${dauSS(y,vx)} ${x} ${U}.`}}],
  [3,()=>{const u=P(['cm','dm','m']),a=R(10,60),b=R(1,30),c=R(0,1);if(!c&&b>a)return null;const r=c?a+b:a-b;return {q:`Tính: ${a} ${u} ${c?'+':'−'} ${b} ${u}`,a:`${r} ${u}`,n:r,fm:x=>x+' '+u,g:`${a} ${c?'+':'−'} ${b} = ${r}\nVậy ${a} ${u} ${c?'+':'−'} ${b} ${u} = ${r} ${u}`}}],
  [3,()=>{const V=[['Chiếc bút chì dài khoảng',[14,15,16,17,18],'cm'],['Cái thước kẻ dài',[20,30],'cm'],['Ngón tay trỏ của em dài khoảng',[5,6],'cm'],['Gang tay của em dài khoảng',[1],'dm'],['Quyển sách Toán 2 dài khoảng',[3],'dm'],['Cái bàn học dài khoảng',[1],'m'],['Cửa ra vào của lớp học cao khoảng',[2],'m'],['Chiều dài lớp học khoảng',[8,9,10],'m'],['Cục tẩy dài khoảng',[3,4,5],'cm'],['Cây cột cờ cao khoảng',[6,7,8],'m'],['Bảng lớp dài khoảng',[3,4],'m'],['Chiếc đũa dài khoảng',[2],'dm']];
   const [s,ns,u]=P(V),n=P(ns);return {q:`Chọn đơn vị đo thích hợp: ${s} ${n} …`,a:u,opts:['cm','dm','m'],g:`Ước lượng: ${s.toLowerCase()} ${n} ${u} là hợp lí.\nĐơn vị thích hợp: ${u}.`}}],
  [2,()=>{const t=P(TEN),[vt,U,u,r,a]=P([['sợi dây','dm','cm',10,R(2,9)],['băng giấy','dm','cm',10,R(2,9)],['tấm vải','m','dm',10,R(2,9)],['đoạn ống nước','m','cm',100,R(2,9)]]);
   return {q:`${t} có một ${vt} dài ${a} ${U}. Hỏi ${vt} đó dài bao nhiêu ${u==='cm'?'xăng-ti-mét':'đề-xi-mét'}?`,a:`${a*r} ${u}`,n:a*r,fm:x=>x+' '+u,g:`1 ${U} = ${r} ${u}\n${a} ${U} = ${a*r} ${u}\nVậy ${vt} dài ${a*r} ${u}.`}}],
 ]);

 /* ---------- 2: cong20 / tru20 – cộng, trừ qua 10 trong phạm vi 20 ---------- */
 const VL=[['quả táo','quả'],['viên bi','viên'],['bông hoa','bông'],['cái kẹo','cái'],['quyển truyện','quyển'],['con tem','con'],['quả bóng','quả'],['cái bánh','cái'],['nhãn vở','nhãn'],['con hạc giấy','con']];
 const capCong=()=>{const a=R(2,9),b=R(Math.max(2,11-a),9);return [a,b]};
 VA('2','cong20',.12,[
  [2,()=>{const [a,b]=capCong(),s=a+b,can=10-a;return {q:`Tính: ${a} + ${b}`,a:String(s),n:s,g:`Tách ${b} = ${can} + ${b-can}\n${a} + ${can} = 10\n10 + ${b-can} = ${s}`,sp:`@img:th2_khung10:cong:${a}:${b}`,sim:{id:'th2_qua10',v:{a,b,tru:0}}}}],
  [4,()=>{const [a,b]=capCong(),s=a+b,[v,cl]=P(VL),t=P(TEN),k=R(0,2);
   const q=k===0?`${t} có ${a} ${v}, ${P(NG)} cho ${t} thêm ${b} ${v}. Hỏi ${t} có tất cả bao nhiêu ${v}?`:k===1?`Lớp em có ${a} bạn nam và ${b} bạn nữ tham gia đội văn nghệ. Hỏi đội văn nghệ có tất cả bao nhiêu bạn?`:`Buổi sáng ${t} gấp được ${a} ${v}, buổi chiều gấp được ${b} ${v}. Hỏi cả hai buổi ${t} gấp được bao nhiêu ${v}?`;
   const dv=k===1?'bạn':cl,vv=k===1?'bạn':v;const L1=k===1?'Bạn nam':k===0?'Có':'Buổi sáng',L2=k===1?'Bạn nữ':k===0?'Thêm':'Buổi chiều';
   return {q,a:`${s} ${dv}`,n:s,fm:x=>x+' '+dv,g:`Bài giải\nSố ${vv} có tất cả là:\n${a} + ${b} = ${s} (${dv})\nĐáp số: ${s} ${vv}.`,sp:`@img:b01_tomtat:${L1}=${a} ${dv}|${L2}=${b} ${dv}|Tất cả=? ${dv}`,sim:{id:'th2_qua10',v:{a,b,tru:0}}}}],
  [3,()=>{const [a,b]=capCong(),s=a+b;return {q:`Số? ${a} + ? = ${s}`,a:String(b),n:b,g:`Nhẩm: ${a} cộng mấy bằng ${s}?\n${a} + ${b} = ${s}. Số cần điền là ${b}.`,sp:`@img:b01_tomtat:Số hạng=${a}|Số hạng=?|Tổng=${s}`}}],
  [3,()=>{const [a,b]=capCong(),s=a+b,c=Math.min(20,Math.max(11,s+P([-2,-1,0,0,1,2]))),d=dauSS(s,c);return {q:`Điền dấu >, <, = : ${a} + ${b} … ${c}`,a:d,opts:SS3.slice(),g:`${a} + ${b} = ${s}\n${s} ${d} ${c}`,sp:`@img:th2_khung10:cong:${a}:${b}`,sim:{id:'th2_qua10',v:{a,b,tru:0}}}}],
  [3,()=>{const [a,b]=capCong(),can=10-a;return {q:`Để tính ${a} + ${b}, ta tách ${b} thành ${can} và mấy?`,a:String(b-can),n:b-can,g:`${a} + ${can} = 10 (cho đủ một chục).\n${b} = ${can} + ${b-can}\nVậy tách ${b} thành ${can} và ${b-can}; ${a} + ${b} = 10 + ${b-can} = ${a+b}.`,sp:`@img:th2_khung10:cong:${a}:${b}`,sim:{id:'th2_qua10',v:{a,b,tru:0}}}}],
  [2,()=>{const [a,b]=capCong(),s=a+b;if(a===b)return null;return {q:`Biết ${a} + ${b} = ${s}. Số? ${b} + ${a} = ?`,a:String(s),n:s,g:`Đổi chỗ các số hạng thì tổng không đổi.\n${b} + ${a} = ${a} + ${b} = ${s}`,sp:`@img:th2_khung10:cong:${a}:${b}`}}],
 ]);
 const capTru=()=>{const a=R(11,18),b=R(a-9,9);return [a,b]};
 VA('2','tru20',.12,[
  [2,()=>{const [a,b]=capTru(),h=a-b,d=a-10;return {q:`Tính: ${a} − ${b}`,a:String(h),n:h,g:`Tách ${a} = 10 + ${d}\n10 − ${b} = ${10-b}\n${10-b} + ${d} = ${h}`,sp:`@img:th2_khung10:tru:${a}:${b}`,sim:{id:'th2_qua10',v:{a,b,tru:1}}}}],
  [4,()=>{const [a,b]=capTru(),h=a-b,[v,cl]=P(VL),t=P(TEN),k=R(0,2);
   const q=k===0?`${t} có ${a} ${v}, ${t} cho bạn ${b} ${v}. Hỏi ${t} còn lại bao nhiêu ${v}?`:k===1?`Trên cành có ${a} con chim, có ${b} con chim bay đi. Hỏi trên cành còn lại bao nhiêu con chim?`:`Cửa hàng có ${a} ${v}, đã bán ${b} ${v}. Hỏi cửa hàng còn lại bao nhiêu ${v}?`;
   const dv=k===1?'con':cl,vv=k===1?'con chim':v,L2=k===0?'Cho bạn':k===1?'Bay đi':'Đã bán';
   return {q,a:`${h} ${dv}`,n:h,fm:x=>x+' '+dv,g:`Bài giải\nSố ${vv} còn lại là:\n${a} − ${b} = ${h} (${dv})\nĐáp số: ${h} ${vv}.`,sp:`@img:b01_tomtat:Có=${a} ${dv}|${L2}=${b} ${dv}|Còn lại=? ${dv}`,sim:{id:'th2_qua10',v:{a,b,tru:1}}}}],
  [3,()=>{const [a,b]=capTru(),h=a-b;return R(0,1)?{q:`Số? ${a} − ? = ${h}`,a:String(b),n:b,g:`${a} trừ mấy bằng ${h}?\n${a} − ${b} = ${h}. Số cần điền là ${b}.`,sp:`@img:b01_tomtat:Số bị trừ=${a}|Số trừ=?|Hiệu=${h}`}:{q:`Số? ? − ${b} = ${h}`,a:String(a),n:a,g:`Số cần điền là ${h} + ${b} = ${a}.\nThử lại: ${a} − ${b} = ${h}`,sp:`@img:b01_tomtat:Số bị trừ=?|Số trừ=${b}|Hiệu=${h}`}}],
  [3,()=>{const [a,b]=capTru(),h=a-b,c=Math.max(1,Math.min(9,h+P([-2,-1,0,0,1,2]))),d=dauSS(h,c);return {q:`Điền dấu >, <, = : ${a} − ${b} … ${c}`,a:d,opts:SS3.slice(),g:`${a} − ${b} = ${h}\n${h} ${d} ${c}`,sp:`@img:th2_khung10:tru:${a}:${b}`,sim:{id:'th2_qua10',v:{a,b,tru:1}}}}],
  [3,()=>{const [a,b]=capTru(),d=a-10;if(b<=d)return null;return {q:`Để tính ${a} − ${b}, ta tách ${b} thành ${d} và mấy?`,a:String(b-d),n:b-d,g:`${a} − ${d} = 10 (bớt hết đơn vị lẻ).\n${b} = ${d} + ${b-d}\n10 − ${b-d} = ${a-b}. Vậy ${a} − ${b} = ${a-b}.`,sp:`@img:th2_khung10:tru:${a}:${b}`,sim:{id:'th2_qua10',v:{a,b,tru:1}}}}],
 ]);

 /* ---------- 2: diem2 – Điểm, đoạn thẳng, ba điểm thẳng hàng ---------- */
 const CHU=['A','B','C','D','E','G','H','K','M','N','P','Q'];
 const veDiem=(pts,segs)=>{let b='';for(const [i,j] of segs||[])b+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="#1e88e5" stroke-width="2.2"/>`;
  for(const p of pts)b+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#111"/><text x="${p[0]+(p[3]||0)}" y="${p[1]+(p[4]||-10)}" font-style="italic" font-size="17" text-anchor="middle">${p[2]}</text>`;return SVG(360,220,b)};
 const thang3=()=>{for(let k=0;k<50;k++){const x0=R(40,90),y0=R(40,180),x2=R(250,320),y2=R(40,180),t=[0,R(35,65)/100,1];const L=t.map(s=>[Math.round(x0+(x2-x0)*s),Math.round(y0+(y2-y0)*s)]);
   const ngoai=[];for(let m=0;m<R(1,2);m++){const p=[R(40,320),R(30,190)];const d=Math.abs((y2-y0)*p[0]-(x2-x0)*p[1]+x2*y0-y2*x0)/Math.hypot(x2-x0,y2-y0);if(d<45)continue;if(ngoai.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<60))continue;ngoai.push(p)}
   if(!ngoai.length)continue;const A=[...L,...ngoai];let ok=true;for(let i=0;i<A.length&&ok;i++)for(let j=0;j<A.length&&ok;j++)if(j!==i){if(Math.hypot(A[i][0]-A[j][0],A[i][1]-A[j][1])<50)ok=false;for(let m=j+1;m<A.length&&ok;m++){if(m===i)continue;const s=[i,j,m].sort().join();if(s==='0,1,2')continue;const P1=A[j],P2=A[m],Q=A[i],h=Math.abs((P2[0]-P1[0])*(Q[1]-P1[1])-(P2[1]-P1[1])*(Q[0]-P1[0]))/Math.hypot(P2[0]-P1[0],P2[1]-P1[1]);if(h<28)ok=false}}
   if(ok)return {L,ngoai}}return null};
 VA('2','diem2',.12,[
  [4,()=>{const T=thang3();if(!T)return null;const ten=tron(CHU).slice(0,3+T.ngoai.length);const all=[...T.L,...T.ngoai].map((p,i)=>[p[0],p[1],ten[i]]);const tr=tron([0,1,2]).map(i=>ten[i]),r=[ten[0],ten[1],ten[2]].join(', ');
   const sai=[];for(let i=0;i<ten.length;i++)for(let j=i+1;j<ten.length;j++)for(let k=j+1;k<ten.length;k++){const s=[ten[i],ten[j],ten[k]].join(', ');if(s!==r)sai.push(s)}
   if(sai.length<1)return null;const pool=sai.concat(['Không có ba điểm nào thẳng hàng']);
   return {q:`Trong hình vẽ, ba điểm nào thẳng hàng?`,a:r,opts:O4(r,pool),g:`Dùng thước kiểm tra: ba điểm ${r} cùng nằm trên một đường thẳng.\nVậy ${r} là ba điểm thẳng hàng.`,svg:veDiem(all)}}],
  [4,()=>{const n=R(3,4),pts=n===3?[[R(50,110),R(150,190)],[R(150,210),R(30,70)],[R(260,320),R(150,190)]]:[[R(40,90),R(40,80)],[R(260,320),R(30,70)],[R(270,320),R(160,190)],[R(40,100),R(160,190)]];const ten=tron(CHU).slice(0,n);
   const canh=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)canh.push([i,j]);const ch=tron(canh).slice(0,R(2,canh.length));const c=ch.length;const ds=ch.map(([i,j])=>ten[i]+ten[j]).sort();
   const all=pts.map((p,i)=>[p[0],p[1],ten[i],0,p[1]>110?22:-10]);
   if(R(0,1))return {q:`Trong hình vẽ có bao nhiêu đoạn thẳng?`,a:String(c),n:c,g:`Các đoạn thẳng: ${ds.join(', ')}.\nCó ${c} đoạn thẳng.`,svg:veDiem(all,ch)};
   const r=ds.join(', ');const khac=canh.filter(e=>!ch.some(x=>x[0]===e[0]&&x[1]===e[1])).map(([i,j])=>ten[i]+ten[j]);
   const pool=[ds.slice(0,-1).join(', '),khac.length?ds.slice(0,-1).concat(khac[0]).sort().join(', '):'',khac.length?ds.concat(khac[0]).sort().join(', '):'',ds.length>2?ds.slice(1).join(', '):'',ten.join(', ')].filter(x=>x&&x!==r);
   if(pool.length<2)return null;return {q:`Kể tên các đoạn thẳng có trong hình vẽ.`,a:r,opts:O4(r,pool),g:`Mỗi đoạn thẳng nối hai điểm: ${r}.`,svg:veDiem(all,ch)}}],
  [3,()=>{const d=R(0,5),l=R(2,12),c=d+l;if(c>15)return null;const [A,B]=tron(CHU).slice(0,2);
   return {q:`Đoạn thẳng ${A}${B} đặt trên thước như hình. Đoạn thẳng ${A}${B} dài bao nhiêu xăng-ti-mét?`,a:`${l} cm`,n:l,fm:x=>x+' cm',g:`Đầu ${A} ở vạch ${d}, đầu ${B} ở vạch ${c}.\n${c} − ${d} = ${l}\nĐoạn thẳng ${A}${B} dài ${l} cm.`,sp:`@img:th2_thuoc:${d}:${c}:${A},${B}`}}],
  [3,()=>{const T=thang3();if(!T)return null;const ten=tron(CHU).slice(0,3+T.ngoai.length);const all=[...T.L,...T.ngoai].map((p,i)=>[p[0],p[1],ten[i]]);const ch=[[0,2]];
   const tren=R(0,1),X=tren?ten[1]:ten[3];const r=tren?'Có':'Không';
   return {q:`Quan sát hình vẽ. Điểm ${X} có nằm trên đoạn thẳng ${ten[0]}${ten[2]} không?`,a:r,opts:['Có','Không'],g:tren?`Điểm ${X} nằm giữa hai điểm ${ten[0]} và ${ten[2]} trên đoạn thẳng.\nVậy có.`:`Điểm ${X} nằm ngoài đoạn thẳng ${ten[0]}${ten[2]}.\nVậy không.`,svg:veDiem(all,ch)}}],
  [2,()=>{const n=R(3,5),ten=tron(CHU).slice(0,n).join(''),L=[...Array(n-1)].map(()=>R(2,6));
   return {q:`Đường gấp khúc ${ten} (như hình) gồm mấy đoạn thẳng?`,a:String(n-1),n:n-1,g:`Các đoạn thẳng: ${[...Array(n-1)].map((_,i)=>ten[i]+ten[i+1]).join(', ')}.\nCó ${n-1} đoạn thẳng.`,sp:`@img:th2_duong:${ten}=${L.join(',')}`}}],
 ]);

 /* ---------- 2: ngaythang2 – Ngày, tháng (xem lịch) ---------- */
 const lichT=(y,m)=>{const d1=new Date(y,m-1,1).getDay(),nd=new Date(y,m,0).getDate();return {w1:(d1+6)%7,nd}};   /* w1: 0 = thứ Hai … 6 = Chủ nhật */
 const maL=(m,w1,nd,ex,y)=>`@img:lich:${m}:${w1===6?8:w1+2}:${nd}:${ex||'-'}:${y}`;
 VA('2','ngaythang2',.12,[
  [4,()=>{const y=P([2025,2026,2027]),m=R(1,12),{w1,nd}=lichT(y,m),d=R(1,nd),w=(w1+d-1)%7;
   return {q:`Quan sát tờ lịch tháng ${m} năm ${y}. Ngày ${d} tháng ${m} là thứ mấy?`,a:THU[w],opts:O4(THU[w],[THU[(w+1)%7],THU[(w+6)%7],THU[(w+2)%7],THU[(w+5)%7]]),g:`Tìm ô ngày ${d} trên tờ lịch, nhìn lên hàng tên thứ ở cột đó.\nNgày ${d} tháng ${m} là ${THU[w]}.`,sp:maL(m,w1,nd,d,y),sim:{id:'th2_lich',v:{thang:m,nam:y,ngay:d}}}}],
  [3,()=>{const y=P([2025,2026,2027]),m=R(1,12),{w1,nd}=lichT(y,m),w=R(0,6);let c=0,dau=0;for(let d=1;d<=nd;d++)if((w1+d-1)%7===w){c++;if(!dau)dau=d}const k=R(0,1);
   if(k)return {q:`Quan sát tờ lịch tháng ${m} năm ${y}. Tháng ${m} có mấy ngày ${THU[w]}?`,a:String(c),n:c,opts:O4(String(c),['3','4','5','6']),g:`Đếm các ngày trong cột ${THU[w]}: ${[...Array(c)].map((_,i)=>dau+7*i).join(', ')}.\nCó ${c} ngày ${THU[w]}.`,sp:maL(m,w1,nd,'',y)};
   return {q:`Quan sát tờ lịch tháng ${m} năm ${y}. ${THU[w][0].toUpperCase()+THU[w].slice(1)} đầu tiên của tháng ${m} là ngày nào?`,a:'ngày '+dau,n:dau,fm:x=>'ngày '+x,g:`Nhìn cột ${THU[w]}, ô có số đầu tiên là ${dau}.\n${THU[w]} đầu tiên là ngày ${dau} tháng ${m}.`,sp:maL(m,w1,nd,'',y)}}],
  [3,()=>{const y=P([2025,2026,2027]),m=R(1,12),{w1,nd}=lichT(y,m),d=R(1,nd);
   return {q:`Trên tờ lịch tháng ${m} năm ${y}, một ngày bị che bởi ô ? (như hình). Ô ? là ngày nào?`,a:'ngày '+d,n:d,fm:x=>'ngày '+x,g:`Các ngày trong lịch xếp liên tiếp, ngày sau hơn ngày trước 1.\nÔ ? là ngày ${d}.`,sp:maL(m,w1,nd,'?='+d,y)}}],
  [3,()=>{const y=P([2025,2026,2027]),m=R(1,12),{w1,nd}=lichT(y,m),d=R(1,nd-7),k=P([7,7,14]),d2=d+k;if(d2>nd)return null;const w=(w1+d-1)%7;
   return {q:`Quan sát tờ lịch tháng ${m} năm ${y}. Ngày ${d} tháng ${m} là ${THU[w]}. Ngày ${d2} tháng ${m} là thứ mấy?`,a:THU[w],opts:O4(THU[w],[THU[(w+1)%7],THU[(w+6)%7],THU[(w+2)%7]]),g:`${d2} − ${d} = ${k} ngày, tức là ${k/7} tuần.\nSau đúng ${k/7} tuần vẫn là ${THU[w]}.`,sp:maL(m,w1,nd,d+','+d2,y),sim:{id:'th2_lich',v:{thang:m,nam:y,ngay:d}}}}],
  [3,()=>{const y=P([2025,2026,2027]),m=R(1,12),{w1,nd}=lichT(y,m),t=P(TEN),d0=R(1,nd-3),d=R(d0+1,Math.min(nd,d0+12)),k=d-d0;
   return {q:`Hôm nay là ngày ${d0} tháng ${m}. Sinh nhật của ${t} là ngày ${d} tháng ${m} (xem lịch). Hỏi còn mấy ngày nữa là đến sinh nhật ${t}?`,a:`${k} ngày`,n:k,fm:x=>x+' ngày',g:`Đếm tiếp từ ngày ${d0} đến ngày ${d}: ${d} − ${d0} = ${k}.\nCòn ${k} ngày nữa.`,sp:maL(m,w1,nd,d0+','+d,y)}}],
  [2,()=>{const y=P([2025,2026,2027]),m=R(1,12),{w1,nd}=lichT(y,m),w=(w1+nd-1)%7,k=R(0,1);
   return k?{q:`Quan sát tờ lịch tháng ${m} năm ${y}. Ngày cuối cùng của tháng ${m} là ngày bao nhiêu?`,a:'ngày '+nd,n:nd,fm:x=>'ngày '+x,g:`Ô cuối cùng của tờ lịch ghi số ${nd}.\nTháng ${m} năm ${y} có ${nd} ngày.`,sp:maL(m,w1,nd,'',y)}
    :{q:`Quan sát tờ lịch tháng ${m} năm ${y}. Ngày cuối cùng của tháng ${m} là thứ mấy?`,a:THU[w],opts:O4(THU[w],[THU[(w+1)%7],THU[(w+6)%7],THU[(w+2)%7]]),g:`Ngày cuối tháng là ngày ${nd}, nằm ở cột ${THU[w]}.`,sp:maL(m,w1,nd,String(nd),y)}}],
 ]);

 /* ---------- 2: donvichuc2 – Đơn vị, chục, trăm, nghìn ---------- */
 VA('2','donvichuc2',.12,[
  [3,()=>{const n=R(2,9);return {q:P([`Có ${n} thanh chục như hình. Có tất cả bao nhiêu khối lập phương nhỏ?`,`Hình bên có ${n} thanh, mỗi thanh là 1 chục khối lập phương. Có bao nhiêu khối lập phương?`]),a:String(n*10),n:n*10,g:`${n} chục = ${n*10}\nCó ${n*10} khối lập phương.`,sp:`@img:b03_khoi:chuc:${n}`}}],
  [3,()=>{const n=R(2,9);return {q:P([`Hình bên có các tấm trăm. Các tấm đó biểu diễn số nào?`,`Mỗi tấm vuông trong hình là 1 trăm. Hình bên biểu diễn số nào?`]),a:String(n*100),n:n*100,g:`Có ${n} tấm trăm.\n${n} trăm = ${n*100}`,sp:`@img:b03_khoi:tram:${n}`}}],
  [8,()=>{const t=R(1,9),c=R(0,9),d=R(0,9),x=100*t+10*c+d;return {q:`Hình bên gồm các tấm trăm, thanh chục và khối đơn vị. Hình biểu diễn số nào?`,a:String(x),n:x,opts:O4(String(x),[100*t+10*d+c,100*c+10*t+d,x+10,x+100,x-1,x-10,x-100].filter(v=>v>=100&&v<1000).map(String)),g:`Có ${t} trăm, ${c} chục, ${d} đơn vị.\nSố đó là ${x}.`,sp:`@img:b04_tcd:${t}:${c}:${d}`}}],
  [3,()=>{const k=R(0,3),n=R(2,9);if(k===0)return {q:`Số? ${n} chục = ? đơn vị`,a:String(n*10),n:n*10,g:`1 chục = 10 đơn vị\n${n} chục = ${n*10} đơn vị`,sp:`@img:b03_khoi:chuc:${n}`};if(k===1)return {q:`Số? ${n} trăm = ? chục`,a:String(n*10),n:n*10,g:`1 trăm = 10 chục\n${n} trăm = ${n*10} chục`,sp:`@img:b03_khoi:tram:${n}`};if(k===2)return {q:`Biết 10 đơn vị = 1 chục (như hình). Số? ${n*10} đơn vị = ? chục`,a:String(n),n,g:`10 đơn vị = 1 chục\n${n*10} đơn vị = ${n} chục`,sp:`@img:b03_khoi:dv:10`};return {q:`Biết 10 chục = 1 trăm (như hình). Số? ${n*10} chục = ? trăm`,a:String(n),n,g:`10 chục = 1 trăm\n${n*10} chục = ${n} trăm`,sp:`@img:b03_khoi:chuc:10`}}],
  [2,()=>{let t=R(1,9),c=R(0,9),d=R(0,9);if(t===c&&c===d)return null;const x=100*t+10*c+d,f=(a,b,e)=>`${a} trăm, ${b} chục, ${e} đơn vị`,r=f(t,c,d);
   return {q:`Số ${x} gồm mấy trăm, mấy chục, mấy đơn vị?`,a:r,opts:O4(r,[f(d,c,t),f(c,t,d),f(t,d,c),f(t,c+1,d),f(t+1,c,d)]),g:`Số ${x}: chữ số hàng trăm là ${t}, hàng chục là ${c}, hàng đơn vị là ${d}.\n${x} gồm ${r}.`,sp:`@img:b04_hang:${x}`}}],
 ]);

 /* ---------- 2: tien2 – Tiền Việt Nam (100, 200, 500, 1 000 đồng) ---------- */
 const MON=[['quyển vở',[300,400,500,600,700,800]],['cái bút chì',[200,300,400,500]],['cái tẩy',[100,200,300]],['cái thước kẻ',[300,400,500]],['gói kẹo',[500,600,700,800,900]],['quả bóng bay',[200,300,400,500]],['cái nhãn vở',[100,200]],['hộp bút màu',[700,800,900]]];
 const OT=S=>O4(F(S)+' đồng',[S-100,S+100,S-200,S+200,S+500,S-500].filter(x=>x>0&&x<=1000).map(x=>F(x)+' đồng'));
 VA('2','tien2',.12,[
  [4,()=>{const n=R(2,5),ds=[...Array(n)].map(()=>P([100,200,200,500,100])).sort((a,b)=>b-a),S=ds.reduce((a,b)=>a+b,0);if(S>1000||ds.filter(x=>x===500).length>1)return null;const t=P(TEN);
   return {q:P([`${t} có các tờ tiền như hình. Hỏi ${t} có bao nhiêu tiền?`,`${t} ${P(['được mẹ cho','tiết kiệm được','có trong hộp bút'])} các tờ tiền như hình. Hỏi đó là bao nhiêu tiền?`]),a:F(S)+' đồng',n:S,fm:x=>F(x)+' đồng',opts:OT(S),g:`Cộng giá trị các tờ tiền:\n${ds.map(F).join(' + ')} = ${F(S)} (đồng)`,sp:`@img:th2_tien:${ds.join(',')}`,sim:{id:'th2_tien',v:{t100:ds.filter(x=>x===100).length,t200:ds.filter(x=>x===200).length,t500:ds.filter(x=>x===500).length,t1000:0,gia:0}}}}],
  [4,()=>{const [mo,gs]=P(MON),N=P([500,1000]),p=P(gs.filter(x=>x<N));if(!p)return null;const t=P(TEN),r=N-p;
   return {q:`${t} mua một ${mo} giá ${F(p)} đồng và đưa cho cô bán hàng tờ tiền như hình. Hỏi cô bán hàng trả lại ${t} bao nhiêu tiền?`,a:F(r)+' đồng',n:r,fm:x=>F(x)+' đồng',opts:OT(r),g:`Tờ tiền ${t} đưa là ${F(N)} đồng.\nSố tiền trả lại: ${F(N)} − ${F(p)} = ${F(r)} (đồng)`,sp:`@img:th2_tien:${N}`,sim:{id:'th2_tien',v:{t100:0,t200:0,t500:N===500?1:0,t1000:N===1000?1:0,gia:p}}}}],
  [3,()=>{const n=R(2,4),ds=[...Array(n)].map(()=>P([100,200,500])).sort((a,b)=>b-a),S=ds.reduce((a,b)=>a+b,0);if(S>1000)return null;const [mo,gs]=P(MON),p=P(gs),t=P(TEN),du=S>=p;
   return {q:`${t} có các tờ tiền như hình. ${t} muốn mua một ${mo} giá ${F(p)} đồng. ${t} có đủ tiền không?`,a:du?'Đủ tiền':'Không đủ tiền',opts:['Đủ tiền','Không đủ tiền'],g:`${t} có: ${ds.map(F).join(' + ')} = ${F(S)} (đồng)\n${F(S)} đồng ${S>=p?(S>p?'>':'='):'<'} ${F(p)} đồng nên ${du?'đủ tiền':'không đủ tiền'}.`,sp:`@img:th2_tien:${ds.join(',')}`}}],
  [2,()=>{const [N,m,k]=P([[1000,500,2],[1000,200,5],[1000,100,10],[500,100,5],[200,100,2]]);
   return {q:`Đổi 1 tờ ${F(N)} đồng (như hình) được mấy tờ ${F(m)} đồng?`,a:k+' tờ',n:k,fm:x=>x+' tờ',g:`${Array(k).fill(F(m)).join(' + ')} = ${F(N)}\nĐổi được ${k} tờ ${F(m)} đồng.`,sp:`@img:th2_tien:${N}`}}],
  [3,()=>{const [m1,g1]=P(MON),[m2,g2]=P(MON.filter(x=>x[0]!==m1)),p1=P(g1),p2=P(g2),S=p1+p2;if(S>1000)return null;
   return {q:`Một ${m1} giá ${F(p1)} đồng, một ${m2} giá ${F(p2)} đồng. Hỏi mua cả hai món hết bao nhiêu tiền?`,a:F(S)+' đồng',n:S,fm:x=>F(x)+' đồng',opts:OT(S),g:`Bài giải\nMua cả hai món hết số tiền là:\n${F(p1)} + ${F(p2)} = ${F(S)} (đồng)\nĐáp số: ${F(S)} đồng.`,sp:`@img:b01_tomtat:${m1[0].toUpperCase()+m1.slice(1)}=${F(p1)} đồng|${m2[0].toUpperCase()+m2.slice(1)}=${F(p2)} đồng|Cả hai món=? đồng`}}],
 ]);

 {const s=G('2','tien2');if(s){const g1=s.gen;s.gen=function(){const r=g1.call(this);if(r&&!r._v&&!r.opts&&typeof r.n==='number'&&r.n>0&&r.n%100===0&&/đồng$/.test(String(r.a))&&String(r.a)===F(r.n)+' đồng')r.opts=OT(r.n);return r}}}

 /* ---------- 2: khanang2 – Chắc chắn, có thể, không thể ---------- */
 const KN3=['chắc chắn','có thể','không thể'];
 const MBI=['đỏ','xanh','vàng','trắng','tím','đen'];
 VA('2','khanang2',.12,[
  [5,()=>{const m=R(1,3),ms=tron(MBI).slice(0,m),ns=ms.map(()=>R(1,5)),hoi=R(0,2);let c,r;
   if(hoi===0){c=P(ms);r=m===1?'chắc chắn':'có thể'}else if(hoi===1&&m>1){c=P(ms);r='có thể'}else{c=P(MBI.filter(x=>!ms.includes(x)));r='không thể'}
   const t=P(TEN),mo=ms.map((x,i)=>ns[i]+' viên bi '+x).join(', ');
   return {q:`Trong túi có ${mo} (như hình). ${t} lấy ra 1 viên bi mà không nhìn vào túi. Việc ${t} lấy được viên bi màu ${c} là ${KN3.join(', ')}?`,a:r,opts:KN3.slice(),g:r==='chắc chắn'?`Trong túi chỉ có bi màu ${c} nên chắc chắn lấy được bi màu ${c}.`:r==='có thể'?`Trong túi có bi màu ${c} và bi màu khác nên có thể lấy được bi màu ${c}.`:`Trong túi không có bi màu ${c} nên không thể lấy được bi màu ${c}.`,sp:`@img:xs:tui:${ms.map((x,i)=>x+'='+ns[i]).join(',')}`}}],
  [3,()=>{const f=R(1,6),k=R(0,3);let q,r,g;
   if(k===0){const x=R(1,6);q=`Gieo một con xúc xắc (như hình). Mặt xuất hiện có ${x} chấm là sự kiện ${KN3.join(', ')}?`;r='có thể';g=`Xúc xắc có các mặt từ 1 đến 6 chấm, mặt ${x} chấm có thể xuất hiện hoặc không.`}
   else if(k===1){const x=R(7,9);q=`Gieo một con xúc xắc (như hình). Mặt xuất hiện có ${x} chấm là sự kiện ${KN3.join(', ')}?`;r='không thể';g=`Xúc xắc chỉ có các mặt từ 1 đến 6 chấm, không có mặt ${x} chấm.`}
   else if(k===2){q=`Gieo một con xúc xắc (như hình). Mặt xuất hiện có số chấm bé hơn 7 là sự kiện ${KN3.join(', ')}?`;r='chắc chắn';g=`Mọi mặt xúc xắc đều có từ 1 đến 6 chấm, đều bé hơn 7.`}
   else{const x=R(2,5);q=`Gieo một con xúc xắc (như hình). Mặt xuất hiện có số chấm lớn hơn ${x} là sự kiện ${KN3.join(', ')}?`;r='có thể';g=`Có mặt lớn hơn ${x} chấm và có mặt không lớn hơn ${x} chấm.`}
   return {q,a:r,opts:KN3.slice(),g,sp:`@img:xs:xucxac:${f}`}}],
  [3,()=>{const n=R(3,5),s=new Set();for(let z=0;s.size<n&&z<500;z++)s.add(R(1,20));const ds=[...s].sort((a,b)=>a-b),k=R(0,3);let q,r,g;
   if(k===0){const x=P(ds);q=`Có ${n} tấm thẻ ghi số như hình. Rút ngẫu nhiên 1 tấm thẻ. Rút được thẻ ghi số ${x} là ${KN3.join(', ')}?`;r='có thể';g=`Có thẻ ghi số ${x} và có các thẻ khác nên có thể rút được.`}
   else if(k===1){let x=R(1,20);if(ds.includes(x))return null;q=`Có ${n} tấm thẻ ghi số như hình. Rút ngẫu nhiên 1 tấm thẻ. Rút được thẻ ghi số ${x} là ${KN3.join(', ')}?`;r='không thể';g=`Không có thẻ nào ghi số ${x}.`}
   else if(k===2){const m=ds[0]-R(0,0);q=`Có ${n} tấm thẻ ghi số như hình. Rút ngẫu nhiên 1 tấm thẻ. Rút được thẻ ghi số lớn hơn ${m-1} là ${KN3.join(', ')}?`;r='chắc chắn';g=`Mọi thẻ đều ghi số lớn hơn ${m-1}.`;if(m-1<0)return null}
   else{const m=ds[n-1];q=`Có ${n} tấm thẻ ghi số như hình. Rút ngẫu nhiên 1 tấm thẻ. Rút được thẻ ghi số lớn hơn ${m} là ${KN3.join(', ')}?`;r='không thể';g=`Số lớn nhất trên thẻ là ${m}, không có thẻ nào lớn hơn ${m}.`}
   return {q,a:r,opts:KN3.slice(),g,sp:`@img:xs:the:${ds.join(',')}`}}],
  [2,()=>{const ML=['Thỏ','Mèo','Gấu','Cáo','Hổ','Voi'],m=R(1,4),ms=tron(ML).slice(0,m),hoi=R(0,1);let c,r;if(hoi&&m>1){c=P(ms);r='có thể'}else if(m===1){c=ms[0];r='chắc chắn'}else{c=P(ML.filter(x=>!ms.includes(x)));r='không thể'}
   const o=m===1?[ms[0],ms[0],ms[0],ms[0]]:m===2&&R(0,1)?[ms[0],ms[1],ms[0],ms[1]]:ms;
   return {q:`Quay kim trên vòng tròn có các ô ghi tên con vật như hình. Kim dừng ở ô ghi chữ “${c}” là ${KN3.join(', ')}?`,a:r,opts:KN3.slice(),g:r==='chắc chắn'?`Mọi ô trên vòng tròn đều ghi “${c}”.`:r==='có thể'?`Vòng tròn có ô ghi “${c}” và ô ghi tên con vật khác.`:`Không có ô nào ghi “${c}”.`,sp:`@img:xs:vong:${o.join(',')}`}}],
 ]);

 /* ---------- 2: dongho2 – Xem đồng hồ (giờ, giờ rưỡi, 15 phút; giờ buổi chiều) ---------- */
 const gt=(h,m,ru)=>m===0?`${h} giờ`:m===30&&ru?`${h} giờ rưỡi`:`${h} giờ ${m} phút`;
 const dhSVG=(hs)=>{const n=hs.length,w=170;let b='';hs.forEach(([h,m],i)=>{const s=(typeof svgDongHo==='function'?svgDongHo(h,m):'').replace(/^<svg /,`<svg x="${i*w+5}" y="0" `);b+=s+`<text x="${i*w+85}" y="190" font-size="18" font-weight="bold" fill="#1565c0" text-anchor="middle">${LT[i]}</text>`});return SVG(n*w+10,200,b)};
 const HD2=[['thức dậy',[6,7],'sáng'],['ăn sáng',[6,7],'sáng'],['vào lớp',[7],'sáng'],['ăn trưa',[11],'trưa'],['tan học',[4,5],'chiều'],['học bơi',[3,4],'chiều'],['đá bóng',[4,5],'chiều'],['ăn tối',[6,7],'tối'],['xem ti vi',[7,8],'tối'],['đọc sách',[8],'tối']];
 VA('2','dongho2',.12,[
  [3,()=>{const h=R(1,12),m=P([0,15,30]),ru=R(0,1),r=gt(h,m,ru),hh=h%12+1;
   const pool=[gt(hh,m,ru),gt(h,(m+30)%60,ru),gt(h,(m+15)%60,ru),gt(hh,(m+30)%60,ru),gt(h===1?12:h-1,m,ru)].filter(x=>x!==r);
   return {q:`Đồng hồ trong hình chỉ mấy giờ?`,a:r,opts:O4(r,pool),g:`Kim ngắn chỉ ${m===0?'số '+h:'qua số '+h}, kim dài chỉ số ${m===0?12:m/5}.\nĐồng hồ chỉ ${r}.`,sp:`@img:n02_dongho:${h}:${m}`,sim:{id:'th2_dongho',v:{gio:h,phut:m}}}}],
  [4,()=>{const [hd,hs,b]=P(HD2),h=P(hs),m=P([0,15,30]),t=P(TEN),H=b==='chiều'||b==='tối'?h+12:h,r=gt(H,m,0);
   const pool=[gt(h,m,0),gt(H+1,m,0),gt(H,(m+15)%60,0),gt(H-1,m,0),gt(H,(m+30)%60,0)];
   return {q:`Buổi ${b}, ${t} ${hd} lúc đồng hồ chỉ như hình. Hỏi ${t} ${hd} lúc mấy giờ${b==='chiều'||b==='tối'?' (viết theo cách gọi 13 giờ, 14 giờ, …)':''}?`,a:r,opts:O4(r,pool),g:`Đồng hồ chỉ ${gt(h,m,0)}${H!==h?` buổi ${b}`:''}.${H!==h?`\n${h} giờ ${b} còn gọi là ${H} giờ (${h} + 12 = ${H}).`:''}\nVậy ${t} ${hd} lúc ${r}.`,sp:`@img:n02_dongho:${h}:${m}`,sim:{id:'th2_dongho',v:{gio:H,phut:m}}}}],
  [3,()=>{const h=R(1,11),m=P([0,0,15,30]),b=P(['chiều','tối']);if(b==='tối'&&h<6||b==='chiều'&&h>6)return null;const H=h+12;
   return {q:`Đồng hồ chỉ ${gt(h,m,0)} ${b} (như hình). Theo cách gọi 24 giờ trong ngày, đó là mấy giờ?`,a:gt(H,m,0),n:H,fm:x=>gt(x,m,0),g:`Buổi ${b}: ${h} giờ còn gọi là ${h} + 12 = ${H} giờ.\nVậy ${gt(h,m,0)} ${b} là ${gt(H,m,0)}.`,sp:`@img:n02_dongho:${h}:${m}`,sim:{id:'th2_dongho',v:{gio:H,phut:m}}}}],
  [3,()=>{const n=R(3,4),s=new Set();for(let z=0;s.size<n&&z<500;z++){s.add(R(1,12)+':'+P([0,15,30]))}const hs=[...s].map(x=>x.split(':').map(Number)),i=R(0,n-1),[h,m]=hs[i];
   return {q:`Đồng hồ nào chỉ ${gt(h,m,1)}?`,a:'Đồng hồ '+LT[i],opts:hs.map((_,j)=>'Đồng hồ '+LT[j]),g:`${gt(h,m,1)}: kim ngắn ${m===0?'chỉ số '+h:m===30?'ở giữa số '+h+' và số '+(h%12+1):'chỉ qua số '+h+' một chút'}, kim dài chỉ số ${m===0?12:m/5}.\nĐó là đồng hồ ${LT[i]}.`,svg:dhSVG(hs),sim:{id:'th2_dongho',v:{gio:h,phut:m}}}}],
  [2,()=>{const h=R(1,12),m=P([0,15,30]),r=m===0?12:m/5;
   return {q:`Lúc ${gt(h,m,0)} (như hình), kim dài (kim phút) chỉ vào số mấy?`,a:String(r),n:r,opts:O4(String(r),['12','3','6','9',String(h)]),g:`${m} phút: kim dài chỉ số ${r}${m===0?' (giờ đúng)':''}.`,sp:`@img:n02_dongho:${h}:${m}`,sim:{id:'th2_dongho',v:{gio:h,phut:m}}}}],
 ]);

 /* ---------- 2: khoi2 – Khối trụ, khối cầu ---------- */
 VA('2','khoi2',.12,[
  [4,()=>{const m=R(3,5),ds=[...Array(m)].map(()=>P(['tru','cau','tru','cau','lp','hcn'])),tg=P(['tru','cau']),c=ds.filter(x=>x===tg).length;
   return {q:P([`Hình bên có bao nhiêu ${KT[tg]}?`,`Đếm số ${KT[tg]} trong hình bên.`]),a:String(c),n:c,g:`Các ${KT[tg]}: ${ds.map((x,i)=>x===tg?LT[i]:'').filter(Boolean).join(', ')||'không có'}.\nCó ${c} ${KT[tg]}.`,sp:hangKhoi(ds)}}],
  [3,()=>{const m=R(3,5),tg=P(['tru','cau']),kh=['tru','cau','lp','hcn'].filter(x=>x!==tg),ds=[...Array(m)].map(()=>P(kh)),i=R(0,m-1);ds[i]=tg;
   return {q:`Trong các khối ở hình bên, khối nào là ${KT[tg]}?`,a:'Khối '+LT[i],opts:O4('Khối '+LT[i],[...Array(m)].map((_,j)=>'Khối '+LT[j])),g:`Khối ${LT[i]} là ${KT[tg]}.`,sp:hangKhoi(ds)}}],
  [3,()=>{const m=R(3,5),ds=[...Array(m)].map(()=>P(['tru','cau','lp','hcn'])),i=R(0,m-1);
   return {q:`Khối ${LT[i]} trong hình bên là khối gì?`,a:KT[ds[i]],opts:['khối trụ','khối cầu','khối lập phương','khối hộp chữ nhật'],g:`Khối ${LT[i]} là ${KT[ds[i]]}.`,sp:hangKhoi(ds)}}],
  [3,()=>{const tru=R(0,1),vat=tru?P(['lon nước ngọt','hộp sữa bột hình ống','đoạn ống nước','cái trống','khúc gỗ tròn','hộp bút hình ống']):P(['quả bóng rổ','quả địa cầu','viên bi','quả bóng bàn','quả bóng chuyền']);
   return {q:`${P(TEN)} có một ${vat} có dạng như hình bên. ${vat[0].toUpperCase()+vat.slice(1)} có dạng khối gì?`,a:tru?'khối trụ':'khối cầu',opts:['khối trụ','khối cầu','khối lập phương'],g:tru?`Hai đáy là hình tròn, mặt xung quanh cong: khối trụ.`:`Tròn đều mọi phía, lăn được theo mọi hướng: khối cầu.`,sp:'@img:hinh3d:'+(tru?'tru':'cau')}}],
 ]);
})();
;
/* va_3.js – vá bộ sinh Toán cũ lớp 3: tăng biến tấu, thêm trắc nghiệm, sửa lỗi kiểm định. Tự biên soạn theo dạng bài SGK KNTT (không chép chữ/ảnh SGK).
   Mỗi bộ: giữ dạng cũ (g0, ~15–20%), thêm nhiều dạng mới đúng bài; câu mới tự mang hình (img + imgId), lời giải (g), phương án TN (n/opts).
   Câu mới gắn cờ _v → luật HG/SG cũ (đọc chữ trong đề bằng regex) không áp lên câu mới (tránh hình/mô phỏng lệch số liệu). */
(function(){if(typeof TOAN==='undefined')return;const G=(L,id)=>(TOAN[L]||[]).find(s=>s.id===id);
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[Math.floor(Math.random()*a.length)];
 const SH=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
 const so=x=>{const s=String(x);return s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s};
 const IM=c=>{try{return (typeof anhTheoMa==='function'&&anhTheoMa(c))||''}catch(e){return ''}};
 const U=(r,ds)=>{const o=[r];for(const d of ds){if(o.length>=4)break;if(d!=null&&d!==''&&!o.includes(d))o.push(d)}return o};
 const V=(o,code,sim)=>{o._v=1;if(code){const s=IM(code);if(s){o.img=s;o.imgId=code}}if(sim)o._sim=sim;return o};
 const TEN=['An','Bình','Lan','Mai','Minh','Nam','Hà','Hoa','Tuấn','Linh','Khôi','Ngọc','Phúc','Thảo','Việt','Hùng','Quân','Trang','Huy','Vy','Đức','Yến','Long','Nhi','Sơn','My','Khoa','Hằng','Bảo','Hương'];
 const DS=['Đúng','Sai'],KN=['chắc chắn','có thể','không thể'];
 /* thay gen: p0 = tỉ lệ giữ dạng cũ; vòng lặp có giới hạn; câu mới (_v) không bị luật HG/SG cũ đọc nhầm */
 const fix=(L,id,fn,p0,old)=>{const s=G(L,id);if(!s)return;const g0=s.gen;const go=old||(()=>g0.call(s));
  s.gen=function(){if(Math.random()<p0){const r=go();if(r)return r}for(let k=0;k<40;k++){const r=fn();if(r)return r}return go()};
  if(typeof HG!=='undefined'){const h0=HG[id];HG[id]=it=>it&&it._v?'':(h0?h0(it):'')}
  if(typeof SG!=='undefined'){const s0=SG[id];SG[id]=it=>it&&it._v?(it._sim||null):(s0?s0(it):null)}};

 /* ================= Bài 14 – Một phần mấy (motphan3) ================= */
 const DVAT=[['cam','quả cam','quả'],['tao','quả táo','quả'],['keo','cái kẹo','cái'],['bi','viên bi','viên'],['hoa','bông hoa','bông'],['but','cái bút','cái'],['trung','quả trứng','quả'],['banh','cái bánh','cái'],['vo','quyển vở','quyển'],['ca','con cá','con cá'],['ga','con gà','con gà'],['chim','con chim','con chim']];
 const TENH={tron:'hình tròn',hcn:'hình chữ nhật',vuong:'hình vuông'};
 const HI={tron:0,hcn:1,vuong:2},VSIM={cam:0,tao:1,hoa:2,keo:3,bi:4,trung:5,but:6,ga:8,ca:10};
 const smp=(n,t)=>({id:'th3_motphan',v:{so_phan:n,hinh:HI[t],to:1}});
 const hinhPS=(t,n)=>t==='tron'?'tron:1x'+n:t==='hcn'?'hcn:'+(n%2===0&&n>=6&&R(0,1)?'2x'+(n/2):'1x'+n):(n===4?'vuong:2x2':n===9?'vuong:3x3':'vuong:1x'+n);
 const nhPS=n=>U('1/'+n,SH(['1/'+(n+1),n>2?'1/'+(n-1):'1/'+(n+2),'1/'+(n+2),n>3?'1/'+(n-2):'1/'+(n+3)]));
 fix('3','motphan3',()=>{const k=R(0,9);
  if(k<=2){const n=R(2,9),t=P(['tron','hcn','vuong']),code='@img:s6_hinhps:'+hinhPS(t,n)+'=1:nhan=0',h=TENH[t];
   const q=P(['Đã tô màu một phần mấy của '+h+' (như hình)?',h[0].toUpperCase()+h.slice(1)+' trong hình được chia thành các phần bằng nhau. Phần đã tô màu là một phần mấy của '+h+'?','Quan sát hình. Phần tô màu bằng một phần mấy của cả '+h+'?']);
   return V({q,a:'1/'+n,opts:nhPS(n),g:h[0].toUpperCase()+h.slice(1)+' được chia thành '+n+' phần bằng nhau, đã tô màu 1 phần.\nVậy đã tô màu 1/'+n+' '+h+'.'},code,smp(n,t))}
  if(k<=4){const ns=SH([2,3,4,5,6,7,8,9]).slice(0,4),ts=ns.map(()=>P(['tron','hcn','vuong'])),i=R(0,3),L='ABCD';
   const code='@img:th3_dsps:'+ns.map((n,j)=>ts[j]+'-'+n+'-1').join(',');
   const q=P(['Hình nào dưới đây đã tô màu 1/'+ns[i]+' hình?','Trong các hình A, B, C, D, hình nào được tô màu 1/'+ns[i]+'?','Đã tô màu 1/'+ns[i]+' ở hình nào?']);
   return V({q,a:'Hình '+L[i],opts:['Hình A','Hình B','Hình C','Hình D'],g:ns.map((n,j)=>'Hình '+L[j]+' chia '+n+' phần bằng nhau, tô 1 phần → 1/'+n+'.').join('\n')+'\nVậy hình '+L[i]+' đã tô màu 1/'+ns[i]+'.'},code,smp(ns[i],ts[i]))}
  if(k<=7){const d=P(DVAT),n=R(2,9),m=R(2,Math.min(9,Math.floor(60/n))),S=n*m,t=P(TEN),code='@img:th3_motphan:'+d[0]+':'+S+':'+n;
   const ki=R(0,3);let q;
   if(ki===0)q='Có '+S+' '+d[1]+' (như hình). Hỏi 1/'+n+' số '+d[1]+' đó là bao nhiêu '+d[1]+'?';
   else if(ki===1)q=t+' có '+S+' '+d[1]+'. '+t+' đem cho bạn 1/'+n+' số '+d[1]+' đó. Hỏi '+t+' đã cho bạn bao nhiêu '+d[1]+'?';
   else if(ki===2)q='Chia đều '+S+' '+d[1]+' thành '+n+' phần bằng nhau (như hình). Mỗi phần có bao nhiêu '+d[1]+'?';
   else q='Tìm 1/'+n+' của '+S+' '+d[1]+' (như hình).';
   return V({q,a:m+' '+d[2],n:m,fm:z=>z+' '+d[2],g:(ki===2?'Mỗi phần là 1/'+n+' số '+d[1]+'.\n':'')+'1/'+n+' của '+S+' '+d[1]+' là:\n'+S+' : '+n+' = '+m+' ('+d[2]+')\nĐáp số: '+m+' '+d[2]+'.'},code,d[0] in VSIM?{id:'th3_motphan_nhom',v:{tong:S,so_phan:n,vat:VSIM[d[0]]}}:null)}
  {const n=R(2,9),t=P(['tron','hcn','vuong']),code='@img:s6_hinhps:'+hinhPS(t,n)+'=1:nhan=0',h=TENH[t],c=P([n,n,n+1,n>2?n-1:n+2]),tn=P(TEN);
   const dung=c===n;return V({q:'Bạn '+tn+' nói: "Hình bên đã tô màu 1/'+c+' '+h+'." Bạn '+tn+' nói đúng hay sai?',a:dung?'Đúng':'Sai',opts:DS,g:h[0].toUpperCase()+h.slice(1)+' được chia thành '+n+' phần bằng nhau, tô màu 1 phần nên đã tô màu 1/'+n+' '+h+'.\nVậy bạn '+tn+' nói '+(dung?'đúng':'sai')+'.'},code,smp(n,t))}
 },0.15);

 /* ================= Bài 16 – Điểm ở giữa, trung điểm (trungdiem3) ================= */
 const DT=['AB','CD','MN','PQ','EG','HK','DE','IK'];
 fix('3','trungdiem3',()=>{const k=R(0,19);
  if(k<=5){const d=2*R(2,45),h=d/2,hoi=P(['AM','MB']),code='@img:n02_trungdiem:'+d;
   const q=P(['M là trung điểm của đoạn thẳng AB (như hình). Đoạn thẳng '+hoi+' dài bao nhiêu xăng-ti-mét?','Đoạn thẳng AB dài '+d+' cm, M là trung điểm của đoạn thẳng AB (như hình). Tính độ dài đoạn thẳng '+hoi+'.','Một sợi dây được căng thẳng như đoạn AB trong hình, M là trung điểm. Hỏi đoạn '+hoi+' dài bao nhiêu xăng-ti-mét?']);
   return V({q,a:h+' cm',n:h,fm:z=>z+' cm',g:'M là trung điểm của đoạn thẳng AB nên AM = MB và mỗi đoạn dài bằng một nửa AB.\n'+hoi+' = '+d+' : 2 = '+h+' (cm)\nĐáp số: '+h+' cm.'},code,d<=18?{id:'th3_trungdiem',v:{dau:0,do_dai:d}}:null)}
  if(k<=9){const a=R(0,8),L2=R(1,Math.floor((16-a)/2)),b=a+2*L2,m=a+L2,code='@img:th3_thuoc:'+a*10+':'+b*10+':doan:A-B',tn=P(TEN),ki=R(0,1);
   if(ki===0)return V({q:tn+' đặt đoạn thẳng AB lên thước như hình. Trung điểm M của đoạn thẳng AB ở vạch số mấy trên thước?',a:'vạch '+m,n:m,fm:z=>'vạch '+z,g:'Đoạn thẳng AB dài: '+b+' − '+a+' = '+(b-a)+' (cm).\nAM = '+(b-a)+' : 2 = '+L2+' (cm).\nTrung điểm M ở vạch: '+a+' + '+L2+' = '+m+'.\nĐáp số: vạch '+m+'.'},code,{id:'th3_trungdiem',v:{dau:a,do_dai:b-a}});
   return V({q:tn+' đặt đoạn thẳng AB lên thước như hình. Gọi M là trung điểm của AB. Đoạn thẳng AM dài bao nhiêu xăng-ti-mét?',a:L2+' cm',n:L2,fm:z=>z+' cm',g:'Đoạn thẳng AB dài: '+b+' − '+a+' = '+(b-a)+' (cm).\nAM = '+(b-a)+' : 2 = '+L2+' (cm).\nĐáp số: '+L2+' cm.'},code,{id:'th3_trungdiem',v:{dau:a,do_dai:b-a}})}
  if(k<=12){const a=R(0,8),b=a+R(3,Math.min(8,16-a)),code='@img:th3_thuoc:'+a*10+':'+b*10+':doan:A-B';let m=R(a+1,b-1);const tm=(a+b)/2;if(R(0,1)&&Number.isInteger(tm))m=tm;
   const dung=m===tm;return V({q:'Đoạn thẳng AB được đặt trên thước như hình. Điểm M nằm ở vạch '+m+' của thước. Điểm M có phải là trung điểm của đoạn thẳng AB không?',a:dung?'Có':'Không',opts:['Có','Không'],g:'AM = '+m+' − '+a+' = '+(m-a)+' (cm); MB = '+b+' − '+m+' = '+(b-m)+' (cm).\n'+(dung?'M ở giữa A và B và AM = MB nên M là trung điểm của AB.':'AM khác MB nên M không phải là trung điểm của AB.')},code,{id:'th3_trungdiem',v:{dau:a,do_dai:b-a}})}
  if(k<=16){const s=P(DT),X=s[0],Y=s[1],O=P(['M','O','I','N','K'].filter(c=>!s.includes(c))),u=P(['cm','cm','dm','m','mm']),h=R(2,49),ki=R(0,1);
   if(ki===0)return V({q:O+' là trung điểm của đoạn thẳng '+s+'. Biết '+X+O+' = '+h+' '+u+'. Hỏi đoạn thẳng '+s+' dài bao nhiêu '+u+'?',a:(2*h)+' '+u,n:2*h,fm:z=>z+' '+u,g:O+' là trung điểm của '+s+' nên '+X+O+' = '+O+Y+' = '+h+' '+u+'.\n'+s+' = '+h+' × 2 = '+(2*h)+' ('+u+')\nĐáp số: '+(2*h)+' '+u+'.'},'',u==='cm'&&h<=9?{id:'th3_trungdiem',v:{dau:0,do_dai:2*h}}:null);
   return V({q:'Ba điểm '+X+', '+O+', '+Y+' thẳng hàng, '+O+' là điểm ở giữa hai điểm '+X+' và '+Y+'. Biết '+X+O+' = '+O+Y+' = '+h+' '+u+'. Đoạn thẳng '+s+' dài bao nhiêu '+u+'?',a:(2*h)+' '+u,n:2*h,fm:z=>z+' '+u,g:s+' = '+X+O+' + '+O+Y+' = '+h+' + '+h+' = '+(2*h)+' ('+u+')\nĐáp số: '+(2*h)+' '+u+'.'},'',u==='cm'&&h<=9?{id:'th3_trungdiem',v:{dau:0,do_dai:2*h}}:null)}
  {const s=P(DT),X=s[0],Y=s[1],O=P(['M','O','I','N','K'].filter(c=>!s.includes(c))),d=2*R(3,40),ki=R(0,3);
   const C=[[O+' là trung điểm của đoạn thẳng '+s+' dài '+d+' cm thì '+X+O+' = '+(d/2)+' cm.',1],[O+' là trung điểm của đoạn thẳng '+s+' dài '+d+' cm thì '+X+O+' = '+d+' cm.',0],[O+' là trung điểm của đoạn thẳng '+s+' dài '+d+' cm thì '+O+Y+' = '+(d/2+1)+' cm.',0],[O+' là trung điểm của đoạn thẳng '+s+' thì '+X+O+' = '+O+Y+'.',1]][ki];
   return V({q:'Đúng hay sai? '+C[0],a:C[1]?'Đúng':'Sai',opts:DS,g:'Trung điểm chia đoạn thẳng thành hai đoạn bằng nhau, mỗi đoạn bằng một nửa đoạn thẳng đó'+(ki<3?' ('+d+' : 2 = '+(d/2)+' cm)':'')+'.\nVậy câu trên '+(C[1]?'đúng':'sai')+'.'},'',d<=18?{id:'th3_trungdiem',v:{dau:0,do_dai:d}}:null)}
 },0.12);

 /* ================= Bài 17 – Hình tròn (hinhtron3) ================= */
 const CON=['Bọ ngựa','Chú kiến','Ốc sên','Chú ong','Con sâu','Bọ rùa','Chú dế','Con nhện'];
 const stron=(r,u,n)=>u==='cm'&&r>=1&&r<=12?{id:'th3_tron',v:{ban_kinh:r,so_hinh:n||1}}:null;
 /* vật thật có dạng hình tròn: [tên, đơn vị, bán kính nhỏ nhất, lớn nhất] – số đo hợp lí với đồ vật */
 const VTRON=[['chiếc đĩa','cm',8,15],['chiếc đồng hồ treo tường','cm',10,20],['mặt chiếc trống','cm',15,40],['chiếc bánh','cm',6,15],['bồn hoa','m',2,6],['chiếc nắp hộp','cm',4,12],['mặt bàn','dm',4,6]];
 fix('3','hinhtron3',()=>{const k=R(0,11);
  if(k<=2){const ki=R(0,2);let u,r,q;
   if(ki===1){const v=P(VTRON);u=v[1];r=R(v[2],v[3]);q=v[0][0].toUpperCase()+v[0].slice(1)+' có dạng hình tròn, bán kính '+r+' '+u+' (như hình). Đường kính của '+v[0]+' dài bao nhiêu '+u+'?'}
   else{u=P(['cm','cm','cm','dm','mm','m']);r=u==='cm'?R(2,15):R(2,45);q=ki?'Cho hình tròn tâm O, bán kính '+r+' '+u+'. Tính độ dài đường kính của hình tròn.':'Hình tròn tâm O có bán kính OA = '+r+' '+u+' (như hình). Đường kính của hình tròn dài bao nhiêu '+u+'?'}
   return V({q,a:(2*r)+' '+u,n:2*r,fm:z=>z+' '+u,g:'Trong một hình tròn, độ dài đường kính gấp 2 lần độ dài bán kính.\nĐường kính dài: '+r+' × 2 = '+(2*r)+' ('+u+')\nĐáp số: '+(2*r)+' '+u+'.'},'@img:n01tron:r:'+r+' '+u,stron(r,u))}
  if(k<=5){const ki=R(0,2);let u,r,q;
   if(ki===1){const v=P(VTRON);u=v[1];r=R(v[2],v[3]);q=v[0][0].toUpperCase()+v[0].slice(1)+' có dạng hình tròn, đường kính '+(2*r)+' '+u+' (như hình). Hỏi bán kính của '+v[0]+' dài bao nhiêu '+u+'?'}
   else{u=P(['cm','cm','cm','dm','mm','m']);r=u==='cm'?R(2,15):R(2,45);q=ki?'Hình tròn tâm O, đường kính AB = '+(2*r)+' '+u+'. Tính độ dài đoạn thẳng OA.':'Hình tròn tâm O có đường kính AB = '+(2*r)+' '+u+' (như hình). Bán kính của hình tròn dài bao nhiêu '+u+'?'}
   const d=2*r;return V({q,a:r+' '+u,n:r,fm:z=>z+' '+u,g:'Tâm O là trung điểm của đường kính AB nên bán kính bằng một nửa đường kính.\nBán kính dài: '+d+' : 2 = '+r+' ('+u+')\nĐáp số: '+r+' '+u+'.'},'@img:n01tron:d:'+d+' '+u,stron(r,u))}
  if(k<=8){const n=R(2,4),r=R(2,15),j=R(2,n),c=P(CON),X='ABCDE'[j];
   return V({q:'Các hình tròn bằng nhau, mỗi hình có bán kính '+r+' cm, được xếp như hình. '+c+' bò thẳng theo các đường kính từ A đến '+X+'. Hỏi '+c.toLowerCase()+' đã bò được bao nhiêu xăng-ti-mét?',a:(2*r*j)+' cm',n:2*r*j,fm:z=>z+' cm',g:'Đường kính mỗi hình tròn dài: '+r+' × 2 = '+(2*r)+' (cm).\nTừ A đến '+X+' gồm '+j+' đường kính: '+(2*r)+' × '+j+' = '+(2*r*j)+' (cm)\nĐáp số: '+(2*r*j)+' cm.'},'@img:th3_vongtron:'+n+':'+r+' cm',stron(r,'cm',n))}
  if(k<=9){const u=P(['cm','dm']),r=R(2,30),ki=R(0,2);
   if(ki<2){const dk=ki===1;return V({q:'Trong hình tròn tâm O (như hình), đoạn thẳng '+(dk?'AB':'OA')+' được gọi là gì của hình tròn?',a:dk?'đường kính':'bán kính',opts:['bán kính','đường kính','tâm','cạnh'],g:dk?'AB đi qua tâm O, hai đầu A, B nằm trên đường tròn nên AB là đường kính.':'O là tâm, A nằm trên đường tròn nên OA là bán kính.'},dk?'@img:n01tron:d:'+(2*r)+' '+u:'@img:n01tron:r:'+r+' '+u,stron(r,u))}
   return V({q:'Trong hình tròn tâm O (như hình), điểm O là trung điểm của đoạn thẳng nào?',a:'AB',opts:['AB','OA','OB','AO'],g:'Tâm O là trung điểm của đường kính AB (OA = OB).'},'@img:n01tron:d:'+(2*r)+' '+u,stron(r,u))}
  {const u=P(['cm','cm','dm','m']),r=u==='cm'?R(2,15):R(2,40),ki=R(0,3),c=[2*r,2*r,r+2,Math.max(1,r-1)][ki],tn=P(TEN),dung=c===2*r;
   return V({q:'Bạn '+tn+' nói: "Hình tròn có bán kính '+r+' '+u+' thì đường kính dài '+c+' '+u+'." Bạn '+tn+' nói đúng hay sai?',a:dung?'Đúng':'Sai',opts:DS,g:'Đường kính dài: '+r+' × 2 = '+(2*r)+' ('+u+').\nVậy bạn '+tn+' nói '+(dung?'đúng':'sai')+'.'},'@img:n01tron:r:'+r+' '+u,stron(r,u))}
 },0.12);

 /* ================= Bài 18 – Góc vuông, góc không vuông (goc3) ================= */
 const BO4=['ABCD','MNPQ','EGHI','DEGH','IKLM','HIKL','PQRS'];
 const LOAI4=[['hcn','hình chữ nhật',4],['vuong','hình vuông',4],['hbh','hình tứ giác',0]];
 const GV=['góc vuông','góc không vuông'];
 fix('3','goc3',()=>{let k=R(0,13);k=k<=5?0:k<=9?k-2:k===10?8:k===11?10:11;
  if(k<=3){const vg=R(0,9)<3,d=vg?90:5*(R(0,1)?R(6,16):R(20,30)),tn=P(TEN),vt=P(['tờ giấy','bảng con','vở','lưới ô vuông']);
   const q=P(['Bạn '+tn+' dùng ê ke kiểm tra góc trong hình. Góc đó là góc vuông hay góc không vuông?','Bạn '+tn+' vẽ một góc trên '+vt+' như hình. Góc bạn '+tn+' vẽ là góc vuông hay góc không vuông?','Góc dưới đây là góc vuông hay góc không vuông?']);
   return V({q,a:vg?GV[0]:GV[1],opts:GV,g:vg?'Đặt ê ke trùng đỉnh và một cạnh của góc: cạnh còn lại trùng với cạnh góc vuông của ê ke.\nVậy đó là góc vuông.':'Đặt ê ke trùng đỉnh và một cạnh của góc: cạnh còn lại không trùng với cạnh góc vuông của ê ke (góc '+(d<90?'nhỏ hơn':'lớn hơn')+' góc vuông).\nVậy đó là góc không vuông.'},'@img:goc:'+(vg?'90.001':d),{id:'th3_goc',v:{goc:d}})}
  if(k<=7){const L=P(LOAI4),b=P(BO4),i=R(0,3),ki=R(0,2),code='@img:tugiac:'+L[0]+':'+b.split('').join(':');
   if(ki<2)return V({q:'Trong '+L[1]+' '+b+' (như hình), góc đỉnh '+b[i]+' là góc vuông hay góc không vuông?',a:L[2]?GV[0]:GV[1],opts:GV,g:L[2]?'Dùng ê ke kiểm tra: góc đỉnh '+b[i]+' trùng với góc vuông của ê ke.\nVậy góc đỉnh '+b[i]+' là góc vuông.':'Dùng ê ke kiểm tra: góc đỉnh '+b[i]+' không trùng với góc vuông của ê ke.\nVậy góc đỉnh '+b[i]+' là góc không vuông.'},code,{id:'th3_goc',v:{goc:90}});
   return V({q:'Hình '+b+' (như hình) có mấy góc vuông?',a:L[2],n:L[2],g:L[2]?'Dùng ê ke kiểm tra lần lượt 4 góc đỉnh '+b.split('').join(', ')+': cả 4 góc đều là góc vuông.\nVậy hình '+b+' có 4 góc vuông.':'Dùng ê ke kiểm tra lần lượt 4 góc đỉnh '+b.split('').join(', ')+': không góc nào là góc vuông.\nVậy hình '+b+' có 0 góc vuông.'},code,{id:'th3_goc',v:{goc:90}})}
  if(k<=9){const h=P([1,2,3,4,5,7,8,9,10,11]),vg=h===3||h===9;
   return V({q:P(['Lúc '+h+' giờ, kim giờ và kim phút của đồng hồ (như hình) tạo thành góc vuông hay góc không vuông?','Đồng hồ chỉ '+h+' giờ (như hình). Hai kim đồng hồ tạo thành góc vuông hay góc không vuông?']),a:vg?GV[0]:GV[1],opts:GV,g:'Lúc '+h+' giờ, kim phút chỉ số 12, kim giờ chỉ số '+h+'.\n'+(vg?'Hai kim tạo thành góc vuông (giống góc của ê ke).':'Hai kim không tạo thành góc vuông (kiểm tra bằng ê ke).')+'\nVậy đó là '+(vg?GV[0]:GV[1])+'.'},'@img:n01dongho:'+h+':0',{id:'th3_goc',v:{goc:Math.min(h,12-h)*30}})}
  if(k===10){const tn=P(TEN),v=P(['góc bàn học','góc quyển vở','góc viên gạch','góc tờ giấy','góc khung ảnh','góc bảng lớp']);
   return V({q:'Bạn '+tn+' muốn kiểm tra '+v+' có phải góc vuông hay không. Bạn '+tn+' nên dùng dụng cụ nào?',a:'ê ke',opts:['ê ke','com-pa','thước dây','bút chì'],g:'Để kiểm tra một góc có phải góc vuông hay không, ta dùng ê ke.'},'@img:goc:90',{id:'th3_goc',v:{goc:90}})}
  {const V3=P(['ABC','MNP','DEG','HIK','PQR']),vu=R(0,2)===0,i=R(0,2),dd=V3.split('').join(', ');
   /* tam giác có kí hiệu góc vuông thì kí hiệu là dữ kiện của đề (không hỏi lại góc đó); tam giác không kí hiệu thì kiểm tra bằng ê ke – hình không lộ đáp án */
   const code='@img:tgl:'+V3.split('').join(':')+(vu?':V='+V3[0]:''),sg={id:'th3_goc',v:{goc:90}};
   if(vu)return V({q:'Hình tam giác '+V3+' (như hình) có kí hiệu góc vuông ở đỉnh '+V3[0]+'. Hình tam giác đó có mấy góc không vuông?',a:2,n:2,g:'Hình tam giác '+V3+' có 3 góc: góc đỉnh '+dd.replace(/, /g,', góc đỉnh ')+'.\nGóc đỉnh '+V3[0]+' là góc vuông; góc đỉnh '+V3[1]+' và góc đỉnh '+V3[2]+' là góc không vuông.\nVậy hình tam giác có 2 góc không vuông.'},code,sg);
   if(R(0,1))return V({q:'Dùng ê ke kiểm tra các góc của hình tam giác '+V3+' (như hình). Hình tam giác đó có mấy góc vuông?',a:0,n:0,g:'Dùng ê ke kiểm tra 3 góc đỉnh '+dd+': không góc nào trùng với góc vuông của ê ke.\nVậy hình tam giác có 0 góc vuông.'},code,sg);
   return V({q:'Trong hình tam giác '+V3+' (như hình), góc đỉnh '+V3[i]+' là góc vuông hay góc không vuông?',a:GV[1],opts:GV,g:'Dùng ê ke kiểm tra góc đỉnh '+V3[i]+': cạnh còn lại không trùng với cạnh góc vuông của ê ke.\nVậy góc đỉnh '+V3[i]+' là góc không vuông.'},code,sg)}
 },0.12);

 /* ================= Bài 19 – Tam giác, tứ giác, chữ nhật, vuông (hinh3) ================= */
 fix('3','hinh3',()=>{const k=R(0,13);
  if(k<=3){const L=P([['hcn','hình chữ nhật'],['vuong','hình vuông'],['hbh','hình tứ giác']]),b=P(BO4),code='@img:tugiac:'+L[0]+':'+b.split('').join(':'),ki=R(0,3);
   if(ki<3){const c=['đỉnh','cạnh','góc'][ki];return V({q:P(['Hình tứ giác '+b+' (như hình) có mấy '+c+'?',L[1][0].toUpperCase()+L[1].slice(1)+' '+b+' có mấy '+c+'?']),a:4,n:4,g:ki===0?'Các đỉnh: '+b.split('').join(', ')+'.\nVậy hình có 4 đỉnh.':ki===1?'Các cạnh: '+b[0]+b[1]+', '+b[1]+b[2]+', '+b[2]+b[3]+', '+b[3]+b[0]+'.\nVậy hình có 4 cạnh.':'Các góc: góc đỉnh '+b.split('').join(', góc đỉnh ')+'.\nVậy hình có 4 góc.'},code)}
   const sai1=b[0]+', '+b[1]+', '+b[2],sai2=b[0]+b[1]+', '+b[2]+b[3];return V({q:'Các đỉnh của hình tứ giác '+b+' (như hình) là:',a:b.split('').join(', '),opts:[b.split('').join(', '),sai1,sai2,b[0]+', '+b[2]],g:'Hình tứ giác '+b+' có 4 đỉnh là '+b.split('').join(', ')+'.'},code)}
  if(k<=5){const V3=P(['ABC','MNP','DEG','HIK','PQR','EGH']),code='@img:tgl:'+V3.split('').join(':')+(R(0,2)?'':':V='+V3[0]),ki=R(0,3);
   if(ki<3){const c=['đỉnh','cạnh','góc'][ki];return V({q:'Hình tam giác '+V3+' (như hình) có mấy '+c+'?',a:3,n:3,g:ki===0?'Các đỉnh: '+V3.split('').join(', ')+'.\nVậy hình tam giác có 3 đỉnh.':ki===1?'Các cạnh: '+V3[0]+V3[1]+', '+V3[1]+V3[2]+', '+V3[2]+V3[0]+'.\nVậy hình tam giác có 3 cạnh.':'Các góc: góc đỉnh '+V3.split('').join(', góc đỉnh ')+'.\nVậy hình tam giác có 3 góc.'},code)}
   return V({q:'Các cạnh của hình tam giác '+V3+' (như hình) là:',a:V3[0]+V3[1]+', '+V3[1]+V3[2]+', '+V3[2]+V3[0],opts:[V3[0]+V3[1]+', '+V3[1]+V3[2]+', '+V3[2]+V3[0],V3[0]+V3[1]+', '+V3[1]+V3[2],V3[0]+', '+V3[1]+', '+V3[2],V3[0]+V3[1]+', '+V3[0]+V3[2]],g:'Hình tam giác '+V3+' có 3 cạnh: '+V3[0]+V3[1]+', '+V3[1]+V3[2]+', '+V3[2]+V3[0]+'.'},code)}
  if(k<=7){const b=P(BO4),vu=R(0,1),code='@img:tugiac:'+(vu?'vuong':'hcn')+':'+b.split('').join(':'),i=R(0,3);
   const C=[b[0]+b[1],b[1]+b[2],b[2]+b[3],b[3]+b[0]],dd=C[(i+2)%4],ke=[C[(i+1)%4],C[(i+3)%4]];
   if(!vu)return V({q:'Trong hình chữ nhật '+b+' (như hình), cạnh nào có độ dài bằng cạnh '+C[i]+'?',a:dd,opts:[dd,ke[0],ke[1],b[0]+b[2]],g:'Hình chữ nhật có hai cạnh đối diện bằng nhau.\nCạnh đối diện với '+C[i]+' là '+dd+'.\nVậy '+C[i]+' = '+dd+'.'},code);
   {const c=R(2,9),c2=P([c,c,c+1,c-1,2*c]),dung=c2===c,tn=P(TEN);
    return V({q:'Hình vuông '+b+' (như hình) có cạnh '+C[i]+' dài '+c+' cm. Bạn '+tn+' nói: "Cạnh '+dd+' dài '+c2+' cm." Bạn '+tn+' nói đúng hay sai?',a:dung?'Đúng':'Sai',opts:DS,g:'Hình vuông có 4 cạnh có độ dài bằng nhau nên '+dd+' = '+C[i]+' = '+c+' cm.\nVậy bạn '+tn+' nói '+(dung?'đúng':'sai')+'.'},code)}}
  if(k<=10){const d=R(3,12),r=R(2,Math.min(d-1,9)),ki=R(0,1),hoi=ki?'CD':'AD',kq=ki?d:r;
   return V({q:'Hình chữ nhật ABCD vẽ trên lưới ô vuông (như hình) có AB = '+d+' cm, BC = '+r+' cm. Cạnh '+hoi+' dài bao nhiêu xăng-ti-mét?',a:kq+' cm',n:kq,fm:z=>z+' cm',g:'Hình chữ nhật có hai cạnh đối diện bằng nhau.\n'+(ki?'CD = AB = '+d+' cm.':'AD = BC = '+r+' cm.')+'\nĐáp số: '+kq+' cm.'},'@img:th3_luoi:'+d+':'+r+':so')}
  if(k<=11){const gach=R(0,1),a=gach?R(10,50):R(2,40),u=gach?'cm':P(['cm','dm','m']);return V({q:gach?'Một viên gạch hình vuông có cạnh dài '+a+' '+u+' (như hình). Cạnh đối diện với cạnh đó dài bao nhiêu '+u+'?':'Hình vuông (như hình) có một cạnh dài '+a+' '+u+'. Mỗi cạnh còn lại dài bao nhiêu '+u+'?',a:a+' '+u,n:a,fm:z=>z+' '+u,g:'Hình vuông có 4 cạnh có độ dài bằng nhau.\nVậy mỗi cạnh dài '+a+' '+u+'.'},'@img:n01vuong:'+a+' '+u)}
  {const b=P(BO4),C=P([['hcn','hình chữ nhật',[['có 4 góc vuông',1],['có 4 cạnh dài bằng nhau',0],['có 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau',1],['có 3 góc vuông',0],['có 4 đỉnh',1]]],['vuong','hình vuông',[['có 4 cạnh dài bằng nhau',1],['có 4 góc vuông',1],['có 2 góc vuông',0],['có 3 cạnh',0],['có 4 đỉnh, 4 cạnh',1]]]]);
   const s=P(C[2]);return V({q:'Đúng hay sai? '+C[1][0].toUpperCase()+C[1].slice(1)+' '+b+' (như hình) '+s[0]+'.',a:s[1]?'Đúng':'Sai',opts:DS,g:(C[0]==='hcn'?'Hình chữ nhật có 4 đỉnh, 4 góc vuông, 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau.':'Hình vuông có 4 đỉnh, 4 góc vuông và 4 cạnh có độ dài bằng nhau.')+'\nVậy câu trên '+(s[1]?'đúng':'sai')+'.'},'@img:tugiac:'+C[0]+':'+b.split('').join(':'))}
 },0.12);

 /* ================= Bài 21 – Khối lập phương, khối hộp chữ nhật (khoi3) ================= */
 const KH=[['lapphuong','khối lập phương','@img:n01lapphuong'],['lapphuong','khối lập phương','@img:hinh3d:lapphuong'],['hophcn','khối hộp chữ nhật','@img:hinh3d:hophcn']];
 const DOVAT=[['viên xúc xắc','khối lập phương'],['khối ru-bích','khối lập phương'],['hộp quà có các mặt đều là hình vuông','khối lập phương'],['bao diêm','khối hộp chữ nhật'],['hộp sữa giấy','khối hộp chữ nhật'],['viên gạch','khối hộp chữ nhật'],['thùng các-tông đựng sách','khối hộp chữ nhật'],['hộp bút','khối hộp chữ nhật'],['tủ lạnh','khối hộp chữ nhật'],['viên đá lạnh hình hộp có các cạnh bằng nhau','khối lập phương']];
 fix('3','khoi3',()=>{let k=R(0,15);k=k<=1?k:k<=2?4:k<=8?6:k<=13?8+(k-9)%2:11;
  if(k<=3){const K=P(KH),c=P([['mặt',6],['đỉnh',8],['cạnh',12]]);return V({q:P(['Hình bên là '+K[1]+'. '+K[1][0].toUpperCase()+K[1].slice(1)+' có mấy '+c[0]+'?','Đếm số '+c[0]+' của '+K[1]+' trong hình.','Một '+K[1]+' (như hình) có bao nhiêu '+c[0]+'?']),a:c[1],n:c[1],g:(c[0]==='mặt'?'Mặt trên, mặt dưới và 4 mặt xung quanh: 1 + 1 + 4 = 6 (mặt).':c[0]==='đỉnh'?'Mặt trên có 4 đỉnh, mặt dưới có 4 đỉnh: 4 + 4 = 8 (đỉnh).':'Mặt trên có 4 cạnh, mặt dưới có 4 cạnh, 4 cạnh đứng nối hai mặt: 4 + 4 + 4 = 12 (cạnh).')+'\nVậy '+K[1]+' có '+c[1]+' '+c[0]+'.'},K[2])}
  if(k<=5){const K=P(KH);return V({q:P(['Hình bên là khối gì?','Đồ vật có dạng như hình bên là khối gì?']),a:K[1],opts:['khối lập phương','khối hộp chữ nhật','khối trụ','khối cầu'],g:K[0]==='lapphuong'?'Khối có 6 mặt đều là hình vuông bằng nhau nên là khối lập phương.':'Khối có 6 mặt là hình chữ nhật (các mặt không đều là hình vuông) nên là khối hộp chữ nhật.'},K[2])}
  if(k<=7){const K=P(KH),dung=P(DOVAT.filter(d=>d[1]===K[1])),khac=P(DOVAT.filter(d=>d[1]!==K[1])),tn=P(TEN);
   const ds4=SH([dung[0],khac[0],'quả bóng','lon nước ngọt']).join(', ');
   return V({q:P(['Hình bên là '+K[1]+'. Trong các đồ vật: '+ds4+', đồ vật nào có dạng '+K[1]+'?','Bạn '+tn+' có: '+ds4+'. Đồ vật nào có dạng giống hình bên ('+K[1]+')?']),a:dung[0],opts:[dung[0],khac[0],'quả bóng','lon nước ngọt'],g:'Quả bóng có dạng khối cầu, lon nước ngọt có dạng khối trụ, '+khac[0]+' có dạng '+khac[1]+'.\n'+dung[0][0].toUpperCase()+dung[0].slice(1)+' có dạng '+K[1]+'.'},K[2])}
  if(k<=9&&R(0,2)===0){const tn=P(TEN),m=R(2,10),K=P(KH),c=P([['mặt',6],['đỉnh',8]]),ki=R(0,1);
   if(ki===0)return V({q:tn+' có '+m+' '+K[1]+' giống như hình. Hỏi các khối đó có tất cả bao nhiêu '+c[0]+'?',a:(c[1]*m)+' '+c[0],n:c[1]*m,fm:z=>z+' '+c[0],g:'Mỗi '+K[1]+' có '+c[1]+' '+c[0]+'.\nSố '+c[0]+' của '+m+' khối là: '+c[1]+' × '+m+' = '+(c[1]*m)+' ('+c[0]+')\nĐáp số: '+(c[1]*m)+' '+c[0]+'.'},K[2]);
   const lp=K[0]==='lapphuong';return V({q:'Các mặt của '+K[1]+' (như hình) có dạng hình gì?',a:lp?'hình vuông':'hình chữ nhật',opts:['hình vuông','hình chữ nhật','hình tròn','hình tam giác'],g:lp?'Các mặt của khối lập phương đều là hình vuông.':'Các mặt của khối hộp chữ nhật là hình chữ nhật.'},K[2])}
  if(k<=9){const tn=P(TEN),m=R(2,10),ki=R(0,2);
   if(ki===0){const h=R(1,5);return V({q:tn+' dán '+h+' bông hoa lên mỗi mặt của một khối lập phương (như hình). Hỏi '+tn+' đã dán tất cả bao nhiêu bông hoa?',a:(6*h)+' bông hoa',n:6*h,fm:z=>z+' bông hoa',g:'Khối lập phương có 6 mặt.\nSố bông hoa đã dán là: '+h+' × 6 = '+(6*h)+' (bông hoa)\nĐáp số: '+(6*h)+' bông hoa.'},'@img:n01lapphuong')}
   if(ki===1)return V({q:'Chú Ba làm '+m+' chiếc đèn lồng có dạng khối lập phương. Ở mỗi đỉnh của một chiếc đèn, chú gắn một bóng đèn nhỏ. Hỏi chú Ba cần bao nhiêu bóng đèn nhỏ?',a:(8*m)+' bóng đèn',n:8*m,fm:z=>z+' bóng đèn',g:'Mỗi khối lập phương có 8 đỉnh.\nSố bóng đèn cần là: 8 × '+m+' = '+(8*m)+' (bóng đèn)\nĐáp số: '+(8*m)+' bóng đèn.'},'@img:n01lapphuong');
   return V({q:tn+' có '+m+' hộp quà dạng khối hộp chữ nhật. '+tn+' dán một tờ giấy màu lên mỗi mặt của từng hộp. Hỏi '+tn+' cần bao nhiêu tờ giấy màu?',a:(6*m)+' tờ',n:6*m,fm:z=>z+' tờ',g:'Mỗi khối hộp chữ nhật có 6 mặt.\nSố tờ giấy màu cần là: 6 × '+m+' = '+(6*m)+' (tờ)\nĐáp số: '+(6*m)+' tờ.'},'@img:hinh3d:hophcn')}
  {const K=P(KH),S=K[0]==='lapphuong'?[['có 6 mặt',1],['có 8 đỉnh',1],['có 12 cạnh',1],['có các mặt đều là hình vuông',1],['có 4 mặt',0],['có 6 đỉnh',0],['có 10 cạnh',0]]:[['có 6 mặt',1],['có 8 đỉnh',1],['có 12 cạnh',1],['có 8 mặt',0],['có 6 đỉnh',0],['có 4 cạnh',0]],s=P(S);
   const tn=P(TEN);return V({q:'Bạn '+tn+' nói: "'+K[1][0].toUpperCase()+K[1].slice(1)+' (như hình) '+s[0]+'." Bạn '+tn+' nói đúng hay sai?',a:s[1]?'Đúng':'Sai',opts:DS,g:'Khối hộp chữ nhật và khối lập phương đều có 8 đỉnh, 6 mặt, 12 cạnh; các mặt của khối lập phương đều là hình vuông.\nVậy câu trên '+(s[1]?'đúng':'sai')+'.'},K[2])}
 },0.12);

 /* ================= Bài 30 – Mi-li-mét (mm3) ================= */
 const VTH=[['but','Chiếc bút chì',150],['sau','Con sâu',70],['kep','Cái kẹp giấy',60],['thanh','Thanh gỗ',150]];
 const DVC=[['Bề dày của một đồng xu khoảng 2','mm'],['Chiều dài của con kiến khoảng 5','mm'],['Bề dày của cục tẩy khoảng 8','mm'],['Chiều dài quyển sách Toán khoảng 26','cm'],['Chiều dài cái bút chì khoảng 17','cm'],['Chiều dài bảng lớp khoảng 3','m'],['Chiều cao cửa ra vào khoảng 2','m'],['Quãng đường từ nhà bạn Lan đến trường khoảng 2','km'],['Bề dày quyển vở khoảng 4','mm']];
 const dau=(x,y)=>x>y?'>':x<y?'<':'=';
 const smm=(d,a)=>d>=1&&d<=150?{id:'th3_thuocmm',v:{do_dai:d,dau:a||0}}:null,ox=(x,u,ds)=>U(so(x)+' '+u,ds.filter(y=>y>0&&y!==x).map(y=>so(y)+' '+u));
 fix('3','mm3',()=>{const k=R(0,19);
  if(k<=4){const ki=R(0,5);
   if(ki===0){const c=R(2,99);return V({q:c+' cm = ? mm',a:(c*10)+' mm',n:c*10,opts:ox(c*10,'mm',[c,c*100,c+10,c*10+10]),g:'1 cm = 10 mm.\n'+c+' cm = '+c+' × 10 mm = '+(c*10)+' mm.'},'',smm(c*10))}
   if(ki===1){const c=R(2,99);return V({q:(c*10)+' mm = ? cm',a:c+' cm',n:c,opts:ox(c,'cm',[c*10,c*100,c+1,c+10]),g:'10 mm = 1 cm.\n'+(c*10)+' mm = ('+(c*10)+' : 10) cm = '+c+' cm.'},'',smm(c*10))}
   if(ki===2){const d=R(1,9);return V({q:d+' dm = ? mm',a:(d*100)+' mm',n:d*100,opts:ox(d*100,'mm',[d*10,d*1000,d]),g:'1 dm = 10 cm = 100 mm.\n'+d+' dm = '+d+' × 100 mm = '+(d*100)+' mm.'})}
   if(ki===3){const c=R(1,20),m=R(1,9);return V({q:c+' cm '+m+' mm = ? mm',a:(c*10+m)+' mm',n:c*10+m,opts:ox(c*10+m,'mm',[c+m,c*100+m,c*10+m+10,c*10+m-1]),g:c+' cm = '+(c*10)+' mm.\n'+c+' cm '+m+' mm = '+(c*10)+' mm + '+m+' mm = '+(c*10+m)+' mm.'},'',smm(c*10+m))}
   if(ki===4){const m=R(1,9);return V({q:m+' m = ? mm',a:so(m*1000)+' mm',n:m*1000,opts:ox(m*1000,'mm',[m*100,m*10,m*10000]),g:'1 m = 1000 mm.\n'+m+' m = '+m+' × 1000 mm = '+so(m*1000)+' mm.'})}
   const c=R(2,60);return V({q:'Số thích hợp điền vào chỗ chấm: '+(c*10)+' mm = … cm',a:String(c),n:c,g:'10 mm = 1 cm nên '+(c*10)+' mm = '+(c*10)+' : 10 = '+c+' cm.'},'',smm(c*10))}
  if(k<=12){const v=P(VTH),a=P([0,0,10,20]),d=R(12,Math.min(v[2],150-a));if(d%10===0)return null;const code='@img:th3_thuoc:'+a+':'+(a+d)+':'+v[0];
   return V({q:v[1]+' được đặt trên thước có vạch chia mi-li-mét (như hình). '+v[1]+' dài bao nhiêu mi-li-mét?',a:d+' mm',n:d,fm:z=>z+' mm',g:(a?'Vật đặt từ vạch '+a+' mm ('+(a/10)+' cm) đến vạch '+(a+d)+' mm.\nĐộ dài: '+(a+d)+' − '+a+' = '+d+' (mm).':'Vật đặt từ vạch 0 đến vạch '+Math.floor(d/10)+' cm và thêm '+(d%10)+' vạch nhỏ.\nĐộ dài: '+Math.floor(d/10)+' cm '+(d%10)+' mm = '+d+' mm.')+'\nĐáp số: '+d+' mm.'},code,{id:'th3_thuocmm',v:{do_dai:d,dau:a}})}
  if(k<=14){const c=R(1,15),x=P([c*10,c*10+R(1,9),c*10-R(1,9),c*10]);if(x<=0)return null;const tr=R(0,1),A=tr?x+' mm':c+' cm',B=tr?c+' cm':x+' mm',xa=tr?x:c*10,xb=tr?c*10:x;
   return V({q:'Điền dấu >, <, = : '+A+' … '+B,a:dau(xa,xb),opts:['<','>','='],g:c+' cm = '+(c*10)+' mm.\nSo sánh: '+xa+' mm '+dau(xa,xb)+' '+xb+' mm.\nVậy '+A+' '+dau(xa,xb)+' '+B+'.'})}
  if(k<=17){const ki=R(0,3),tn=P(TEN);
   if(ki<2){const a=R(12,95),b=R(5,a-3);if(ki===0)return V({q:a+' mm + '+b+' mm = ?',a:(a+b)+' mm',n:a+b,fm:z=>z+' mm',g:a+' + '+b+' = '+(a+b)+'.\nVậy '+a+' mm + '+b+' mm = '+(a+b)+' mm.'});
    return V({q:a+' mm − '+b+' mm = ?',a:(a-b)+' mm',n:a-b,fm:z=>z+' mm',g:a+' − '+b+' = '+(a-b)+'.\nVậy '+a+' mm − '+b+' mm = '+(a-b)+' mm.'})}
   if(ki===2){const v=P([['con sâu','con',25,50,5,15],['con dế','con',20,35,3,10],['con kiến càng','con',8,12,2,4],['chiếc lá','chiếc',40,90,5,20],['cái kẹp giấy','cái',25,35,5,15]]),a=R(v[2],v[3]),b=R(v[4],v[5]);
    return V({q:'Một '+v[0]+' dài '+a+' mm. Một '+v[0]+' khác dài hơn '+b+' mm. Hỏi '+v[0]+' thứ hai dài bao nhiêu mi-li-mét?',a:(a+b)+' mm',n:a+b,fm:z=>z+' mm',g:v[0][0].toUpperCase()+v[0].slice(1)+' thứ hai dài là:\n'+a+' + '+b+' = '+(a+b)+' (mm)\nĐáp số: '+(a+b)+' mm.'})}
   const a=R(110,180),b=R(5,40);return V({q:'Bút chì của '+tn+' dài '+a+' mm, sau khi gọt ngắn đi '+b+' mm. Hỏi bút chì của '+tn+' bây giờ dài bao nhiêu mi-li-mét?',a:(a-b)+' mm',n:a-b,fm:z=>z+' mm',g:'Bút chì bây giờ dài là:\n'+a+' − '+b+' = '+(a-b)+' (mm)\nĐáp số: '+(a-b)+' mm.'},'',smm(a-b))}
  {const d=P(DVC);return V({q:'Chọn đơn vị đo thích hợp: '+d[0]+' …',a:d[1],opts:['mm','cm','m','km'],g:'Ước lượng độ dài thực tế: '+d[0]+' '+d[1]+'.\nVậy chọn đơn vị '+d[1]+'.'})}
 },0.15);

 /* ================= Bài 33 – Nhiệt độ (nhietdo3) ================= */
 const TH=[['Nhiệt độ của nước đá đang tan khoảng',0,[37,100,25]],['Nhiệt độ của nước đang sôi khoảng',100,[37,0,50]],['Nhiệt độ cơ thể của người khỏe mạnh khoảng',37,[0,100,20]],['Nhiệt độ một ngày mùa hè nóng bức khoảng',36,[0,100,5]]];
 fix('3','nhietdo3',()=>{const k=R(0,13);
  if(k<=4){const t=R(0,50),tn=P(TEN),q=P(['Nhiệt kế (như hình) chỉ bao nhiêu độ C?',t>=20&&t<=35?'Bạn '+tn+' đo nhiệt độ phòng học bằng nhiệt kế như hình. Nhiệt độ phòng học là bao nhiêu độ C?':t<=5?'Bạn '+tn+' đặt nhiệt kế vào cốc nước đá như hình. Nhiệt kế chỉ bao nhiêu độ C?':'Bạn '+tn+' đọc nhiệt kế như hình. Nhiệt kế chỉ bao nhiêu độ C?','Đọc nhiệt độ trên nhiệt kế (như hình).']);
   return V({q,a:t+'°C',n:t,fm:z=>z+'°C',g:'Mỗi vạch nhỏ ứng với 1°C. Đỉnh cột chất lỏng ở ngang vạch '+t+'.\nVậy nhiệt kế chỉ '+t+'°C.'},'@img:th3_nhietke:'+t)}
  if(k<=7){const ki=R(0,2),cp=R(0,3),lb=[['buổi sáng','buổi trưa'],['trong phòng','ngoài trời'],['thứ Hai','thứ Ba'],['Đà Lạt','Hà Nội']][cp];let t1=R(10,38),t2=R(10,38);if(cp===0||cp===3){t1=R(12,30);t2=t1+R(2,10)}if(t1===t2)return null;const code='@img:th3_nhietke:'+t1+','+t2+':A,B';
   const ctx='Nhiệt kế A đo nhiệt độ '+lb[0]+', nhiệt kế B đo nhiệt độ '+lb[1]+' (như hình). ';
   if(ki===0)return V({q:ctx+'Nhiệt độ ở đâu cao hơn?',a:t1>t2?lb[0]:lb[1],opts:[lb[0],lb[1]],g:'Nhiệt kế A chỉ '+t1+'°C, nhiệt kế B chỉ '+t2+'°C.\n'+Math.max(t1,t2)+'°C > '+Math.min(t1,t2)+'°C nên nhiệt độ '+(t1>t2?lb[0]:lb[1])+' cao hơn.'},code);
   const hi=Math.abs(t1-t2);return V({q:ctx+'Hai nhiệt độ chênh lệch nhau bao nhiêu độ C?',a:hi+'°C',n:hi,fm:z=>z+'°C',g:'Nhiệt kế A chỉ '+t1+'°C, nhiệt kế B chỉ '+t2+'°C.\nChênh lệch: '+Math.max(t1,t2)+' − '+Math.min(t1,t2)+' = '+hi+' (°C)\nĐáp số: '+hi+'°C.'},code)}
  if(k<=10){const tn=P(['Hà Nội','Huế','Hải Phòng','Đà Nẵng','Sa Pa','Cần Thơ']),t=tn==='Sa Pa'?R(8,20):R(18,32),d=R(2,tn==='Sa Pa'?6:7),ki=R(0,1);
   if(ki===0)return V({q:'Buổi sáng ở '+tn+' nhiệt độ là '+t+'°C. Đến buổi trưa, nhiệt độ tăng thêm '+d+'°C. Hỏi nhiệt độ buổi trưa là bao nhiêu độ C?',a:(t+d)+'°C',n:t+d,fm:z=>z+'°C',g:'Nhiệt độ buổi trưa là:\n'+t+' + '+d+' = '+(t+d)+' (°C)\nĐáp số: '+(t+d)+'°C.'});
   return V({q:'Buổi trưa ở '+tn+' nhiệt độ là '+t+'°C. Đến buổi tối, nhiệt độ giảm đi '+d+'°C. Hỏi nhiệt độ buổi tối là bao nhiêu độ C?',a:(t-d)+'°C',n:t-d,fm:z=>z+'°C',g:'Nhiệt độ buổi tối là:\n'+t+' − '+d+' = '+(t-d)+' (°C)\nĐáp số: '+(t-d)+'°C.'})}
  if(k<=11){const s=P(TH);return V({q:'Chọn nhiệt độ thích hợp: '+s[0]+' …',a:s[1]+'°C',opts:[s[1]+'°C'].concat(s[2].map(x=>x+'°C')),g:s[0]+' '+s[1]+'°C.'})}
  {const t=R(0,50),c=P([t,t,t+1,t-1,t+2,t+5,t-5]),tn=P(TEN);if(c<0||c>50)return null;const dung=c===t;
   return V({q:'Bạn '+tn+' đọc nhiệt kế (như hình) và nói: "Nhiệt kế chỉ '+c+'°C." Bạn '+tn+' đọc đúng hay sai?',a:dung?'Đúng':'Sai',opts:DS,g:'Đỉnh cột chất lỏng ở ngang vạch '+t+' nên nhiệt kế chỉ '+t+'°C.\nVậy bạn '+tn+' đọc '+(dung?'đúng':'sai')+'.'},'@img:th3_nhietke:'+t)}
 },0.12);

 /* ================= Bài 47 – Chữ số La Mã (lama3) ================= */
 const RM=n=>{const T=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let o='';for(const[v,s]of T)while(n>=v){o+=s;n-=v}return o};
 const nhLM=n=>{const c=[n+1,n-1,n+2,n-2,n+10,n-10].filter(x=>x>=1&&x<=30).map(RM);const g={4:'VI',6:'IV',9:'XI',11:'IX',14:'XVI',16:'XIV',19:'XXI'};if(g[n])c.unshift(g[n]);return U(RM(n),c)};
 const nhSo=n=>U(n,[{4:6,6:4,9:11,11:9,14:16,16:14,19:21}[n],n+1,n-1,n+10,n-10].filter(x=>x!=null&&x>=1&&x<=30));
 fix('3','lama3',()=>{const k=R(0,13);
  if(k<=2){const n=R(1,20);return V({q:P(['Viết số '+n+' bằng chữ số La Mã.','Số '+n+' được viết bằng chữ số La Mã là:']),a:RM(n),opts:nhLM(n),g:'I = 1, V = 5, X = 10.\n'+n+' viết bằng chữ số La Mã là '+RM(n)+'.'})}
  if(k<=5){const n=R(1,20);return V({q:P(['Chữ số La Mã '+RM(n)+' đọc là số nào?','Số La Mã '+RM(n)+' có giá trị bằng bao nhiêu?']),a:n,n:n,opts:nhSo(n),g:'I = 1, V = 5, X = 10; chữ số nhỏ đứng bên trái chữ số lớn thì trừ, đứng bên phải thì cộng.\nVậy '+RM(n)+' là số '+n+'.'})}
  if(k<=7){const a=R(1,20);let b=R(1,20);if(R(0,5)===0)b=a;return V({q:'Điền dấu >, <, = : '+RM(a)+' … '+RM(b),a:dau(a,b),opts:['<','>','='],g:RM(a)+' = '+a+'; '+RM(b)+' = '+b+'.\n'+a+' '+dau(a,b)+' '+b+' nên '+RM(a)+' '+dau(a,b)+' '+RM(b)+'.'})}
  if(k<=9){const ns=SH([...Array(20)].map((_,i)=>i+1)).slice(0,4),ln=R(0,1),t=ln?Math.max(...ns):Math.min(...ns);
   return V({q:'Trong các số La Mã '+ns.map(RM).join(', ')+', số '+(ln?'lớn':'bé')+' nhất là:',a:RM(t),opts:ns.map(RM),g:ns.map(n=>RM(n)+' = '+n).join('; ')+'.\nSố '+(ln?'lớn':'bé')+' nhất là '+t+', viết là '+RM(t)+'.'})}
  if(k<=11){const s=R(1,16),st=R(1,2),i=R(1,2),dy=[0,1,2,3].map(j=>s+j*st);if(dy[3]>20)return null;
   return V({q:'Số La Mã thích hợp thay cho dấu ? trong dãy: '+dy.map((x,j)=>j===i?'?':RM(x)).join(', '),a:RM(dy[i]),opts:nhLM(dy[i]),g:'Dãy số: '+dy.map((x,j)=>j===i?'?':x).join(', ')+' (mỗi số hơn số trước '+st+' đơn vị).\nSố cần tìm là '+dy[i]+', viết là '+RM(dy[i])+'.'})}
  {const ns=SH([...Array(20)].map((_,i)=>i+1)).slice(0,3),up=R(0,1),srt=ns.slice().sort((a,b)=>up?a-b:b-a),A=srt.map(RM).join(', ');
   const o=[A,ns.map(RM).join(', '),srt.slice().reverse().map(RM).join(', '),[srt[1],srt[0],srt[2]].map(RM).join(', '),[srt[0],srt[2],srt[1]].map(RM).join(', '),[srt[2],srt[0],srt[1]].map(RM).join(', ')];
   return V({q:'Sắp xếp các số La Mã '+ns.map(RM).join(', ')+' theo thứ tự từ '+(up?'bé đến lớn':'lớn đến bé')+':',a:A,opts:U(A,o),g:ns.map(n=>RM(n)+' = '+n).join('; ')+'.\nThứ tự từ '+(up?'bé đến lớn':'lớn đến bé')+': '+srt.join(', ')+'.\nVậy: '+A+'.'})}
 },0.12);

 /* ================= Bài 50 – Chu vi (chuvi3) — sửa tam giác không tồn tại ================= */
 const tgOK=(a,b,c)=>a+b>c&&a+c>b&&b+c>a;
 const oldCV=()=>{const s=G('3','chuvi3');for(let t=0;t<30;t++){const r=s._g0.call(s);if(!r)continue;const m=String(r.q).match(/ba cạnh (\d+) cm, (\d+) cm, (\d+) cm/);if(m&&!tgOK(+m[1],+m[2],+m[3]))continue;return r}return null};
 {const s=G('3','chuvi3');if(s)s._g0=s.gen;}
 const VH=[['mảnh vườn','m',8,40],['khung ảnh','cm',10,40],['sân chơi','m',15,50],['tấm bìa','cm',4,30],['mặt bàn','dm',8,15],['tấm thảm','dm',15,40],['thửa ruộng','m',20,50],['quyển sổ','cm',12,24],['hình chữ nhật','cm',4,14],['hình chữ nhật','cm',4,14],['hình chữ nhật','cm',3,12]];
 const scv=(d,r,u)=>u==='cm'&&d<=14&&r<=10?{id:'th3_cvdt',v:{dai:d,rong:r,cat:0}}:null;
 const VV=[['viên gạch','cm',20,40],['chiếc khăn tay','cm',20,40],['tấm bìa','cm',3,15],['ô cửa sổ','dm',5,12],['bồn hoa','m',2,6],['tờ giấy','cm',10,25],['hình vuông','cm',2,10],['hình vuông','cm',2,12]];
 fix('3','chuvi3',()=>{const k=R(0,13);
  if(k<=3){let a,b,c,t=0;do{a=R(3,30);b=R(3,30);c=R(3,30);t++}while(!tgOK(a,b,c)&&t<30);if(!tgOK(a,b,c))return null;const u=P(['cm','cm','dm','m']),P3=a+b+c;
   if(R(0,1)){const N=P(['ABC','MNP','DEG','HIK','PQR']);return V({q:'Tính chu vi hình tam giác '+N+' có '+N[0]+N[1]+' = '+a+' '+u+', '+N[1]+N[2]+' = '+b+' '+u+', '+N[2]+N[0]+' = '+c+' '+u+'.',a:P3+' '+u,n:P3,fm:z=>z+' '+u,g:'Bài giải\nChu vi hình tam giác '+N+' là:\n'+a+' + '+b+' + '+c+' = '+P3+' ('+u+')\nĐáp số: '+P3+' '+u+'.'},'@img:tgl:'+N.split('').join(':')+':'+N[0]+N[1]+'='+a+' '+u+':'+N[1]+N[2]+'='+b+' '+u+':'+N[2]+N[0]+'='+c+' '+u)}
   return V({q:'Tính chu vi hình tam giác có độ dài ba cạnh là '+a+' '+u+', '+b+' '+u+' và '+c+' '+u+' (như hình).',a:P3+' '+u,n:P3,fm:z=>z+' '+u,g:'Bài giải\nChu vi hình tam giác là:\n'+a+' + '+b+' + '+c+' = '+P3+' ('+u+')\nĐáp số: '+P3+' '+u+'.'},'@img:n01tg3:'+a+':'+b+':'+c+':'+u)}
  if(k<=5){const s=[R(3,30),R(3,30),R(3,30),R(3,30)],u=P(['cm','dm','m']),P4=s[0]+s[1]+s[2]+s[3];if(2*Math.max(...s)>=P4)return null;
   return V({q:'Hình tứ giác ABCD (như hình) có AB = '+s[0]+' '+u+', BC = '+s[1]+' '+u+', CD = '+s[2]+' '+u+', DA = '+s[3]+' '+u+'. Tính chu vi hình tứ giác ABCD.',a:P4+' '+u,n:P4,fm:z=>z+' '+u,g:'Bài giải\nChu vi hình tứ giác ABCD là:\n'+s.join(' + ')+' = '+P4+' ('+u+')\nĐáp số: '+P4+' '+u+'.'},'@img:n00_tugiac')}
  if(k<=8){const v=P(VH),d=R(v[2],v[3]),r=R(Math.max(2,Math.ceil(d/3)),d-1),u=v[1],C=2*(d+r);
   const q2='Tính chu vi hình chữ nhật có chiều dài '+d+' '+u+' và chiều rộng '+r+' '+u+'.';return V({q:/^hình/.test(v[0])?q2:P(['Một '+v[0]+' hình chữ nhật có chiều dài '+d+' '+u+', chiều rộng '+r+' '+u+' (như hình). Tính chu vi '+v[0]+' đó.',q2]),a:C+' '+u,n:C,fm:z=>z+' '+u,g:'Bài giải\nChu vi hình chữ nhật là:\n('+d+' + '+r+') × 2 = '+C+' ('+u+')\nĐáp số: '+C+' '+u+'.'},'@img:n01hcn:'+d+':'+r+':'+d+' '+u+':'+r+' '+u,scv(d,r,u))}
  if(k<=11){const v=P(VV),a=R(v[2],v[3]),u=v[1],C=4*a;
   const q2='Tính chu vi hình vuông có cạnh '+a+' '+u+'.';return V({q:/^hình/.test(v[0])?q2:P(['Một '+v[0]+' hình vuông có cạnh dài '+a+' '+u+' (như hình). Tính chu vi '+v[0]+' đó.',q2]),a:C+' '+u,n:C,fm:z=>z+' '+u,g:'Bài giải\nChu vi hình vuông là:\n'+a+' × 4 = '+C+' ('+u+')\nĐáp số: '+C+' '+u+'.'},'@img:n01vuong:'+a+' '+u,scv(a,a,u))}
  {const a=R(2,24),u=P(['cm','dm','m']),C=4*a;return V({q:'Một hình vuông có chu vi '+C+' '+u+'. Hỏi cạnh của hình vuông đó dài bao nhiêu '+u+'?',a:a+' '+u,n:a,fm:z=>z+' '+u,g:'Chu vi hình vuông bằng độ dài một cạnh nhân với 4.\nCạnh hình vuông dài là:\n'+C+' : 4 = '+a+' ('+u+')\nĐáp số: '+a+' '+u+'.'},'@img:n01vuong:?')}
 },0.15,oldCV);

 /* ================= Bài 68 – Tiền Việt Nam (tien3) ================= */
 const MG=[1000,2000,5000,10000,20000,50000];
 /* đồ vật + khoảng giá hợp lí (nghìn đồng) */
 const MONH=[['but','cây bút',3,15],['vo','quyển vở',5,15],['bong','quả bóng',20,90],['keo','gói kẹo',2,20],['banh','hộp bánh',10,60],['sach','quyển truyện',10,50]];
 const OT=x=>U(so(x)+' đồng',SH([x+1000,x-1000,x+2000,x-2000,x+10000,x-10000,x+5000]).filter(y=>y>0&&y<=100000).map(y=>so(y)+' đồng'));
 const dsTien=(n,max)=>{for(let t=0;t<30;t++){const d=[];for(let i=0;i<n;i++)d.push(P(MG));d.sort((a,b)=>b-a);const S=d.reduce((a,b)=>a+b,0);if(S<=max)return d}return null};
 const giaM=m=>1000*R(m[2],m[3]);
 /* các tờ tiền đưa để trả: đủ tiền, không thừa tờ nào (bỏ tờ nhỏ nhất thì không đủ) */
 const traTien=gia=>{for(let t=0;t<60;t++){const d=dsTien(R(1,3),100000);if(!d)continue;const S=d.reduce((a,b)=>a+b,0);if(S>gia&&S-d[d.length-1]<gia)return d}return null};
 const stien=(gia,dua)=>gia>=500&&gia<=100000&&dua<=100000?{id:'th3_tien',v:{gia,dua}}:null;
 fix('3','tien3',()=>{const k=R(0,13);
  if(k<=3){const d=dsTien(R(2,5),100000);if(!d)return null;const S=d.reduce((a,b)=>a+b,0),tn=P(TEN);
   return V({q:P(['Bạn '+tn+' có các tờ tiền như hình. Bạn '+tn+' có tất cả bao nhiêu tiền?','Trong ví của mẹ có các tờ tiền như hình. Hỏi trong ví có bao nhiêu tiền?']),a:so(S)+' đồng',n:S,opts:OT(S),fm:z=>so(z)+' đồng',g:'Cộng các tờ tiền:\n'+d.map(so).join(' + ')+' = '+so(S)+' (đồng)\nĐáp số: '+so(S)+' đồng.'},'@img:th3_tien:'+d.join(','))}
  if(k<=6){const m=P(MONH),gia=giaM(m),d=traTien(gia);if(!d)return null;const S=d.reduce((a,b)=>a+b,0),tn=P(TEN);
   return V({q:'Bạn '+tn+' mua một '+m[1]+' giá '+so(gia)+' đồng và đưa cho cô bán hàng các tờ tiền như hình. Hỏi cô bán hàng phải trả lại bạn '+tn+' bao nhiêu tiền?',a:so(S-gia)+' đồng',n:S-gia,opts:OT(S-gia),fm:z=>so(z)+' đồng',g:'Bạn '+tn+' đưa: '+(d.length>1?d.map(so).join(' + ')+' = '+so(S)+' (đồng).':so(S)+' đồng.')+'\nSố tiền được trả lại là:\n'+so(S)+' − '+so(gia)+' = '+so(S-gia)+' (đồng)\nĐáp số: '+so(S-gia)+' đồng.'},'@img:th3_tien:'+d.join(',')+':'+m[0]+'='+gia,stien(gia,S))}
  if(k<=8){const m=P(MONH),gia=giaM(m);let d=null,S=0;for(let t=0;t<60&&!d;t++){const x=dsTien(R(2,4),100000);if(!x)continue;const s2=x.reduce((a,b)=>a+b,0);if(Math.abs(s2-gia)<=Math.max(3000,gia/3)){d=x;S=s2}}if(!d)return null;const tn=P(TEN),du=S>=gia;
   return V({q:'Bạn '+tn+' có các tờ tiền như hình. Bạn '+tn+' muốn mua một '+m[1]+' giá '+so(gia)+' đồng. Bạn '+tn+' có đủ tiền để mua không?',a:du?'Đủ':'Không đủ',opts:['Đủ','Không đủ'],g:'Bạn '+tn+' có: '+d.map(so).join(' + ')+' = '+so(S)+' (đồng).\n'+so(S)+' '+dau(S,gia)+' '+so(gia)+' nên bạn '+tn+' '+(du?'đủ':'không đủ')+' tiền mua '+m[1]+'.'},'@img:th3_tien:'+d.join(',')+':'+m[0]+'='+gia,stien(gia,S))}
  if(k<=10){const c=P([[2000,1000],[5000,1000],[10000,1000],[10000,2000],[10000,5000],[20000,2000],[20000,5000],[20000,10000],[50000,5000],[50000,10000],[100000,10000],[100000,20000],[100000,50000]]),n=c[0]/c[1],tn=P(TEN);
   return V({q:'Bạn '+tn+' muốn đổi tờ tiền '+so(c[0])+' đồng (như hình) lấy các tờ tiền loại '+so(c[1])+' đồng. Hỏi bạn '+tn+' đổi được bao nhiêu tờ tiền loại '+so(c[1])+' đồng?',a:n+' tờ',n:n,fm:z=>z+' tờ',g:so(c[0])+' : '+so(c[1])+' = '+n+'.\nVậy đổi được '+n+' tờ tiền loại '+so(c[1])+' đồng.'},'@img:th3_tien:'+c[0])}
  {const m1=P(MONH),m2=P(MONH.filter(x=>x!==m1)),a=giaM(m1),b=giaM(m2),T=[20000,50000,100000].find(x=>x>a+b),tn=P(TEN);if(!T)return null;const con=T-a-b;
   return V({q:'Bạn '+tn+' mua một '+m1[1]+' giá '+so(a)+' đồng và một '+m2[1]+' giá '+so(b)+' đồng. Bạn '+tn+' đưa cho người bán tờ tiền như hình. Hỏi người bán phải trả lại bạn '+tn+' bao nhiêu tiền?',a:so(con)+' đồng',n:con,opts:OT(con),fm:z=>so(z)+' đồng',g:'Số tiền phải trả là: '+so(a)+' + '+so(b)+' = '+so(a+b)+' (đồng).\nSố tiền được trả lại là:\n'+so(T)+' − '+so(a+b)+' = '+so(con)+' (đồng)\nĐáp số: '+so(con)+' đồng.'},'@img:th3_tien:'+T,stien(a+b,T))}
 },0.12);

 /* ================= Bài 74 – Khả năng xảy ra (khanang3) ================= */
 const MAU=['đỏ','xanh','vàng','trắng'];
 const sbb=sl=>Object.keys(sl).every(c=>c in {'đỏ':1,'xanh':1,'vàng':1})?{id:'th3_bocbi',v:{do:sl['đỏ']||0,xanh:sl['xanh']||0,vang:sl['vàng']||0}}:null;
 const knG=(kn,ly)=>ly+'\nVậy khả năng đó là: '+kn+'.';
 fix('3','khanang3',()=>{const k=R(0,13);
  if(k<=5){const cs=SH(MAU).slice(0,R(1,3)),sl={};cs.forEach(c=>sl[c]=R(1,5));const n=cs.reduce((s,c)=>s+sl[c],0),x=P(R(0,3)?cs:MAU),kx=sl[x]||0,tn=P(TEN);
   const kn=kx===0?KN[2]:kx===n?KN[0]:KN[1],code='@img:xs:tui:'+cs.map(c=>c+'='+sl[c]).join(',');
   return V({q:'Trong túi có các quả bóng như hình. '+tn+' lấy ra 1 quả bóng (không nhìn vào túi). Khả năng '+tn+' lấy được quả bóng màu '+x+' là: chắc chắn, có thể hay không thể?',a:kn,opts:KN,g:knG(kn,'Túi có '+cs.map(c=>sl[c]+' quả '+c).join(', ')+'.\n'+(kx===0?'Không có quả màu '+x+' nên không thể lấy được.':kx===n?'Tất cả các quả đều màu '+x+' nên chắc chắn lấy được.':'Có quả màu '+x+' và cả quả màu khác nên có thể lấy được.'))},code,sbb(sl))}
  if(k<=7){const cs=SH(MAU).slice(0,R(1,2)),sl={};cs.forEach(c=>sl[c]=R(1,5));const n=cs.reduce((s,c)=>s+sl[c],0);if(n<2)return null;const x=P(cs),kx=sl[x],tn=P(TEN),ki=R(0,1),code='@img:xs:tui:'+cs.map(c=>c+'='+sl[c]).join(',');
   if(ki===0){const kn=kx<2?KN[2]:kx===n?KN[0]:KN[1];return V({q:'Trong túi có các quả bóng như hình. '+tn+' lấy ra cùng lúc 2 quả bóng. Khả năng '+tn+' lấy được 2 quả bóng màu '+x+' là: chắc chắn, có thể hay không thể?',a:kn,opts:KN,g:knG(kn,'Túi có '+cs.map(c=>sl[c]+' quả '+c).join(', ')+'.\n'+(kx<2?'Chỉ có '+kx+' quả màu '+x+' nên không thể lấy được 2 quả màu '+x+'.':kx===n?'Tất cả đều màu '+x+' nên chắc chắn lấy được 2 quả màu '+x+'.':'Có thể lấy được 2 quả màu '+x+', cũng có thể lấy được quả màu khác.'))},code,sbb(sl))}
   const kh=n-kx,kn=kh<=1?KN[0]:KN[1];return V({q:'Trong túi có các quả bóng như hình. '+tn+' lấy ra cùng lúc 2 quả bóng. Khả năng trong 2 quả lấy ra có ít nhất 1 quả màu '+x+' là: chắc chắn, có thể hay không thể?',a:kn,opts:KN,g:knG(kn,'Túi có '+kx+' quả màu '+x+' và '+kh+' quả màu khác.\n'+(kh<=1?'Số quả màu khác ít hơn 2 nên trong 2 quả lấy ra luôn có quả màu '+x+'.':'Có thể lấy được 2 quả đều không phải màu '+x+'.'))},code,sbb(sl))}
  if(k<=9){const ns=SH([...Array(20)].map((_,i)=>i+1)).slice(0,R(3,6)).sort((a,b)=>a-b),tn=P(TEN),ki=R(0,3);let ev,f;
   if(ki===0){ev='ghi số chẵn';f=x=>x%2===0}else if(ki===1){ev='ghi số lẻ';f=x=>x%2===1}else if(ki===2){const m=R(1,20);ev='ghi số lớn hơn '+m;f=x=>x>m}else{const m=R(1,21);ev='ghi số bé hơn '+m;f=x=>x<m}
   const c=ns.filter(f).length,kn=c===0?KN[2]:c===ns.length?KN[0]:KN[1];
   return V({q:'Có các tấm thẻ như hình, úp mặt xuống rồi trộn đều. '+tn+' rút 1 tấm thẻ. Khả năng '+tn+' rút được tấm thẻ '+ev+' là: chắc chắn, có thể hay không thể?',a:kn,opts:KN,g:knG(kn,'Các thẻ: '+ns.join(', ')+'.\nSố thẻ '+ev+': '+(c?ns.filter(f).join(', '):'không có')+(c&&c===ns.length?' (tất cả các thẻ)':'')+'.')},'@img:xs:the:'+ns.join(','))}
  if(k<=11){const ki=R(0,3);let ev,kn,ly;
   if(ki===0){const m=R(1,6);ev='xuất hiện mặt '+m+' chấm';kn=KN[1];ly='Xúc xắc có 6 mặt từ 1 đến 6 chấm, mặt '+m+' chấm có thể xuất hiện.'}
   else if(ki===1){const m=R(7,9);ev='xuất hiện mặt '+m+' chấm';kn=KN[2];ly='Xúc xắc chỉ có các mặt từ 1 đến 6 chấm, không có mặt '+m+' chấm.'}
   else if(ki===2){const m=R(7,9);ev='xuất hiện mặt có số chấm bé hơn '+m;kn=KN[0];ly='Mọi mặt của xúc xắc đều có từ 1 đến 6 chấm, đều bé hơn '+m+'.'}
   else{const m=R(2,5);ev='xuất hiện mặt có số chấm lớn hơn '+m;kn=KN[1];ly='Các mặt có số chấm lớn hơn '+m+': '+[...Array(6-m)].map((_,i)=>m+1+i).join(', ')+'; các mặt khác thì không.'}
   return V({q:'Gieo một con xúc xắc (như hình). Khả năng '+ev+' là: chắc chắn, có thể hay không thể?',a:kn,opts:KN,g:knG(kn,ly)},'@img:n01xucxac')}
  {const n=R(3,6),x=R(1,5),al=R(0,5)===0,cs=[...Array(n)].map(()=>al?x:R(1,4)),c=cs.filter(y=>y===x).length,kn=c===0?KN[2]:c===n?KN[0]:KN[1];
   /* nhãn ô là SỐ (bộ vẽ vòng quay tô màu ô theo thứ tự, không theo tên màu → không dùng tên màu làm nhãn) */
   return V({q:'Quay kim của vòng quay (như hình). Khả năng kim dừng ở ô ghi số '+x+' là: chắc chắn, có thể hay không thể?',a:kn,opts:KN,g:knG(kn,'Vòng quay có '+n+' ô: '+cs.join(', ')+'; có '+c+' ô ghi số '+x+'.'+(c===0?' Không có ô ghi số '+x+'.':c===n?' Tất cả các ô đều ghi số '+x+'.':' Kim có thể dừng ở ô ghi số '+x+' hoặc ô ghi số khác.'))},'@img:xs:vong:'+cs.join(','))}
 },0.12);

 /* ================= Bảng nhân, bảng chia (tb3_4 … tb3_12) – tính nhẩm (_1), số còn thiếu (_2) ================= */
 const DVD=['cm','kg','l','dm','m'];
 const SM=(m,h,c)=>m>=1&&m<=10&&h>=1&&h<=10?{id:'th3_mang',v:{moi:m,hang:h,chia:c}}:null;
 const BANG=[[4,[2,5]],[5,[3]],[6,[4]],[9,[6]],[10,[7]],[11,[8]],[12,[9]]];
 BANG.forEach(([bai,ds])=>{const tb=ds.join(', '),tenB='bảng nhân '+tb+', bảng chia '+tb;
  /* _1: tính nhẩm */
  fix('3','tb3_'+bai+'_1',()=>{const a=P(ds),b=R(1,10),p=a*b,k=R(0,15);
   if(k<=2){const pf=P(['','Tính nhẩm: ','Tính: ']);if(R(0,1))return V({q:pf+b+' × '+a+' = ?',a:p,n:p,g:'Đổi chỗ các thừa số thì tích không thay đổi: '+b+' × '+a+' = '+a+' × '+b+'.\nTheo bảng nhân '+a+': '+a+' × '+b+' = '+p+'.\nVậy '+b+' × '+a+' = '+p+'.'},'',SM(a,b,0));
    return V({q:pf+p+' : '+a+' = ?',a:b,n:b,g:'Vì '+a+' × '+b+' = '+p+' nên '+p+' : '+a+' = '+b+'.'},'',SM(a,b,1))}
   if(k<=5){const u=P(DVD);if(R(0,1))return V({q:'Tính: '+a+' '+u+' × '+b+' = ?',a:p+' '+u,n:p,fm:z=>z+' '+u,g:a+' × '+b+' = '+p+'.\nVậy '+a+' '+u+' × '+b+' = '+p+' '+u+'.'},'',SM(a,b,0));
    return V({q:'Tính: '+p+' '+u+' : '+a+' = ?',a:b+' '+u,n:b,fm:z=>z+' '+u,g:'Vì '+a+' × '+b+' = '+p+' nên '+p+' : '+a+' = '+b+'.\nVậy '+p+' '+u+' : '+a+' = '+b+' '+u+'.'},'',SM(a,b,1))}
   if(k<=7){const c=R(1,30),cong=R(0,1);if(!cong&&c>p)return null;if(cong&&p+c>100)return null;const v=cong?p+c:p-c,o=cong?'+':'−';
    return V({q:'Tính nhẩm: '+a+' × '+b+' '+o+' '+c+' = ?',a:v,n:v,g:a+' × '+b+' '+o+' '+c+' = '+p+' '+o+' '+c+' = '+v+'.'},'',SM(a,b,0))}
   if(k<=9){if(R(0,1)){if(b<=1)return null;return V({q:'Biết '+a+' × '+b+' = '+p+'. Tính nhẩm '+a+' × '+(b-1)+' = ?',a:p-a,n:p-a,g:a+' × '+(b-1)+' = '+a+' × '+b+' − '+a+' = '+p+' − '+a+' = '+(p-a)+'.'},'',SM(a,b-1,0))}
    if(b>=10)return null;return V({q:'Biết '+a+' × '+b+' = '+p+'. Tính nhẩm '+a+' × '+(b+1)+' = ?',a:p+a,n:p+a,g:a+' × '+(b+1)+' = '+a+' × '+b+' + '+a+' = '+p+' + '+a+' = '+(p+a)+'.'},'',SM(a,b+1,0))}
   if(k<=11&&R(0,1)){const ki=R(0,1);if(ki===0)return V({q:a+' được lấy '+b+' lần thì bằng bao nhiêu?',a:p,n:p,g:a+' được lấy '+b+' lần, ta có phép nhân: '+a+' × '+b+' = '+p+'.'},'',SM(a,b,0));
    const m=R(2,6);return V({q:'Tính bằng cách chuyển thành phép nhân: '+Array(m).fill(a).join(' + ')+' = ?',a:a*m,n:a*m,g:Array(m).fill(a).join(' + ')+' = '+a+' × '+m+' = '+(a*m)+'.'},'',SM(a,m,0))}
   if(k<=13){const ki=R(0,2);if(ki===0)return V({q:'Tích của '+a+' và '+b+' là bao nhiêu?',a:p,n:p,g:'Tích của '+a+' và '+b+' là: '+a+' × '+b+' = '+p+'.'},'',SM(a,b,0));
    if(ki===1)return V({q:'Số bị chia là '+p+', số chia là '+a+'. Thương là bao nhiêu?',a:b,n:b,g:'Thương là: '+p+' : '+a+' = '+b+'.'},'',SM(a,b,1));
    return V({q:'Thương của '+p+' và '+a+' là bao nhiêu?',a:b,n:b,g:'Thương của '+p+' và '+a+' là: '+p+' : '+a+' = '+b+'.'},'',SM(a,b,1))}
   {const ki=R(0,1);if(ki===0)return V({q:'Tính nhẩm: '+a+' × '+b+' : '+a+' = ?',a:b,n:b,g:a+' × '+b+' : '+a+' = '+p+' : '+a+' = '+b+'.'},'',SM(a,b,0));
    const c=P(ds.length>1?ds:[a]);const b2=R(1,10);return V({q:'Tính nhẩm: '+a+' × '+b+' + '+c+' × '+b2+' = ?',a:p+c*b2,n:p+c*b2,g:a+' × '+b+' + '+c+' × '+b2+' = '+p+' + '+(c*b2)+' = '+(p+c*b2)+'.'})}
  },0.15);
  /* _2: số còn thiếu */
  fix('3','tb3_'+bai+'_2',()=>{const a=P(ds),b=R(1,10),p=a*b,k=R(0,15);
   if(k<=2){const ki=R(0,3);if(ki===0)return V({q:'Số? ? × '+a+' = '+p,a:b,n:b,g:'Vì '+b+' × '+a+' = '+p+' nên số cần điền là '+b+'.'},'',SM(a,b,0));
    if(ki===1)return V({q:'Số? '+a+' × ? = '+p,a:b,n:b,g:'Theo bảng nhân '+a+': '+a+' × '+b+' = '+p+'.\nVậy số cần điền là '+b+'.'},'',SM(a,b,0));
    if(ki===2)return V({q:'Số? ? : '+a+' = '+b,a:p,n:p,g:'Số bị chia = thương × số chia: '+b+' × '+a+' = '+p+'.\nThử lại: '+p+' : '+a+' = '+b+'.'},'',SM(a,b,1));
    return V({q:'Số? '+p+' : ? = '+b,a:a,n:a,g:'Vì '+p+' : '+a+' = '+b+' nên số cần điền là '+a+'.'},'',SM(a,b,1))}
   if(k<=5){const s=R(1,6),i=R(1,3),dy=[0,1,2,3,4].map(j=>a*(s+j)),lui=R(0,2)===0;const D=lui?dy.slice().reverse():dy;
    return V({q:'Số thích hợp thay cho ? trong dãy: '+D.map((x,j)=>j===i?'?':x).join(', '),a:D[i],n:D[i],g:'Đây là dãy '+(lui?'bớt đi ':'đếm thêm ')+a+' (các số trong bảng nhân '+a+').\n'+D[i-1]+(lui?' − ':' + ')+a+' = '+D[i]+'.\nVậy số cần điền là '+D[i]+'.'},'',SM(a,D[i]/a,0))}
   if(k<=8){const b2=R(1,10),b3=R(1,10),bs=[b,b2,b3];if(new Set(bs).size<3)return null;const i=R(0,2),tich=R(0,1);
    const row1='Thừa số;'+a+';'+a+';'+a,row2='Thừa số;'+bs.map((x,j)=>!tich&&j===i?'?':x).join(';'),row3='Tích;'+bs.map((x,j)=>tich&&j===i?'?':a*x).join(';');
    const kq=tich?a*bs[i]:bs[i];return V({q:'Số thích hợp thay cho ? trong bảng (như hình) là số nào?',a:kq,n:kq,g:tich?'Tích = thừa số × thừa số: '+a+' × '+bs[i]+' = '+kq+'.':'Thừa số = tích : thừa số kia: '+(a*bs[i])+' : '+a+' = '+kq+'.'},'@img:bang:'+row1+'|'+row2+'|'+row3)}
   if(k<=11){const b2=R(1,10),ki=R(0,2);
    if(ki===0)return V({q:'Điền dấu >, <, = : '+a+' × '+b+' … '+a+' × '+b2,a:dau(b,b2),opts:['<','>','='],g:a+' × '+b+' = '+p+'; '+a+' × '+b2+' = '+(a*b2)+'.\n'+p+' '+dau(p,a*b2)+' '+(a*b2)+' nên '+a+' × '+b+' '+dau(b,b2)+' '+a+' × '+b2+'.'});
    if(ki===1){const x=p+R(-5,5);if(x<0)return null;return V({q:'Điền dấu >, <, = : '+a+' × '+b+' … '+x,a:dau(p,x),opts:['<','>','='],g:a+' × '+b+' = '+p+'.\n'+p+' '+dau(p,x)+' '+x+' nên '+a+' × '+b+' '+dau(p,x)+' '+x+'.'})}
    const p2=a*b2;return V({q:'Điền dấu >, <, = : '+p+' : '+a+' … '+p2+' : '+a,a:dau(b,b2),opts:['<','>','='],g:p+' : '+a+' = '+b+'; '+p2+' : '+a+' = '+b2+'.\n'+b+' '+dau(b,b2)+' '+b2+' nên '+p+' : '+a+' '+dau(b,b2)+' '+p2+' : '+a+'.'})}
   if(k<=13){if(b>=10)return null;const ki=R(0,1);
    if(ki===0)return V({q:'Số? '+a+' × '+(b+1)+' = '+a+' × '+b+' + ?',a:a,n:a,g:a+' × '+(b+1)+' là '+a+' được lấy '+(b+1)+' lần, nhiều hơn '+a+' × '+b+' đúng một lần '+a+'.\nVậy số cần điền là '+a+'.'},'',SM(a,b+1,0));
    return V({q:'Số? '+a+' × '+b+' = '+a+' × '+(b+1)+' − ?',a:a,n:a,g:a+' × '+(b+1)+' nhiều hơn '+a+' × '+b+' đúng '+a+' đơn vị.\nVậy số cần điền là '+a+'.'},'',SM(a,b+1,0))}
   {const c=R(1,9),ki=R(0,1);
    if(ki===0)return V({q:'Lấy '+a+' nhân với '+b+' rồi cộng thêm '+c+' thì được số nào?',a:p+c,n:p+c,g:a+' × '+b+' = '+p+'; '+p+' + '+c+' = '+(p+c)+'.\nVậy được số '+(p+c)+'.'},'',SM(a,b,0));
    return V({q:'Tìm số ở ô ?: '+p+' →(: '+a+')→ ? →(× '+a+')→ '+p,a:b,n:b,g:p+' : '+a+' = '+b+'; thử lại '+b+' × '+a+' = '+p+'.\nVậy số ở ô ? là '+b+'.'},'',SM(a,b,1))}
  },0.15);
 });
})();
;
/* va_45.js – vá bộ sinh Toán cũ lớp 4, 5: tăng biến tấu, thêm trắc nghiệm, sửa lỗi kiểm định. Tự biên soạn theo dạng bài SGK KNTT (không chép chữ/ảnh SGK).
   Mỗi bộ: giữ dạng cũ (g0, ~10–15%), thêm nhiều dạng mới đúng bài; câu mới tự mang hình (img + imgId), lời giải (g), phương án TN (n/opts).
   Câu mới gắn cờ _v → luật HG/SG cũ (đọc chữ trong đề bằng regex) không áp lên câu mới (tránh hình/mô phỏng lệch số liệu). */
(function(){if(typeof TOAN==='undefined')return;const G=(L,id)=>(TOAN[L]||[]).find(s=>s.id===id);
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[Math.floor(Math.random()*a.length)];
 const SH=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
 const so=x=>{const s=String(x);return s.length>=4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s};
 /* số thập phân viết kiểu Việt Nam: dấu phẩy, khoảng trắng nghìn ở phần nguyên */
 const tp=x=>{let s=String(Math.round(x*1e6)/1e6);if(/e/.test(s))s=x.toFixed(6).replace(/\.?0+$/,'');const [i,f]=s.split('.');return so(i)+(f?','+f:'')};
 const IM=c=>{try{return (typeof anhTheoMa==='function'&&anhTheoMa(c))||''}catch(e){return ''}};
 const U=(r,ds)=>{const o=[r];for(const d of ds){if(o.length>=4)break;if(d!=null&&d!==''&&!/NaN|undefined|−|-\d/.test(String(d))&&!o.includes(d))o.push(d)}return o};
 const V=(o,code,sim)=>{o._v=1;if(code){const s=IM(code);if(s){o.img=s;o.imgId=code}}if(sim)o._sim=sim;return o};
 const TEN=['An','Bình','Lan','Mai','Minh','Nam','Hà','Hoa','Tuấn','Linh','Khôi','Ngọc','Phúc','Thảo','Việt','Hùng','Quân','Trang','Huy','Vy','Đức','Yến','Long','Nhi','Sơn','My','Khoa','Hằng','Bảo','Hương'];
 const DS=['Đúng','Sai'],CK=['Có','Không'];
 const hoa=s=>s.charAt(0).toUpperCase()+s.slice(1);
 /* thay gen: p0 = tỉ lệ giữ dạng cũ; vòng lặp có giới hạn; câu mới (_v) không bị luật HG/SG cũ đọc nhầm */
 const fix=(L,id,fn,p0,old)=>{const s=G(L,id);if(!s)return;const g0=s.gen;const g0c=()=>g0.call(s);const go=old?(()=>old(g0c)):g0c;
  s.gen=function(){if(Math.random()<p0){const r=go();if(r)return r}for(let k=0;k<40;k++){const r=fn();if(r)return r}return go()};
  if(typeof HG!=='undefined'){const h0=HG[id];HG[id]=it=>it&&it._v?'':(h0?h0(it):'')}
  if(typeof SG!=='undefined'){const s0=SG[id];SG[id]=it=>it&&it._v?(it._sim||null):(s0?s0(it):null)}};
 /* chữ cái đặt tên đỉnh tứ giác: L[0] trên trái, L[1] trên phải, L[2] dưới phải, L[3] dưới trái (đúng bộ vẽ n03_tg) */
 const LT='ABCDEGHIKMNPQRSTUVXY'.split('');const L4=()=>SH(LT).slice(0,4);
 const cạnh=(L,i)=>L[(i+4)%4]+L[(i+5)%4],doiDien=(L,i)=>L[(i+3)%4]+L[(i+2)%4],ke1=(L,i)=>L[i%4]+L[(i+3)%4],ke2=(L,i)=>L[(i+1)%4]+L[(i+2)%4];
 const TENTG={hcn:'hình chữ nhật',vuong:'hình vuông',hbh:'hình bình hành',thoi:'hình thoi'};
 const SOC=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười','mười một','mười hai'];
 const docTu=n=>SOC[n],docMau=n=>n===4?'tư':SOC[n],docPS=(a,b)=>docTu(a)+' phần '+docMau(b);
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const LAMA=n=>{const v=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';for(const [k,c] of v)while(n>=k){s+=c;n-=k}return s};
 const loaiGoc=d=>d<90?'góc nhọn':d===90?'góc vuông':d<180?'góc tù':'góc bẹt';
 const GOC4=['Góc nhọn','Góc vuông','Góc tù','Góc bẹt'];
 const DINH=[['O','A','B'],['O','M','N'],['I','P','Q'],['K','E','G'],['H','C','D'],['O','X','Y'],['A','B','C'],['M','P','Q']];

 /* =============== LỚP 4 – Bài 3. Số chẵn, số lẻ (chanle) =============== */
 const mkCL=(ch,lo,hi)=>R(Math.ceil(lo/2),Math.floor(hi/2)-1)*2+(ch?0:1);
 const DCL='Số chẵn là số có chữ số tận cùng là 0, 2, 4, 6, 8; số lẻ là số có chữ số tận cùng là 1, 3, 5, 7, 9.';
 fix('4','chanle',()=>{const k=R(0,10);
  if(k<=1){const ev=R(0,1),r=mkCL(ev,10,99999),st=new Set([r]),o=[];for(let t=0;t<40&&o.length<3;t++){const x=mkCL(!ev,10,99999);if(!st.has(x)){st.add(x);o.push(x)}}if(o.length<3)return null;
   const all=SH([r,...o]).map(so),loai=ev?'chẵn':'lẻ';
   return V({q:P(['Trong các số ','Cho các số ','Trong dãy số ']).replace(/ $/,' ')+all.join('; ')+', số nào là số '+loai+'?',a:so(r),opts:all,g:DCL+'\n'+all.map(x=>x+' có chữ số tận cùng là '+String(x).slice(-1)).join('; ')+'.\nVậy số '+loai+' là '+so(r)+'.'})}
  if(k===2){const x=R(10,9999999),ch=x%2===0;
   return V({q:P(['Số '+so(x)+' là số chẵn hay số lẻ?','Không thực hiện phép chia, cho biết số '+so(x)+' là số chẵn hay số lẻ?']),a:ch?'Số chẵn':'Số lẻ',opts:['Số chẵn','Số lẻ'],g:'Số '+so(x)+' có chữ số tận cùng là '+(x%10)+'.\n'+DCL+'\nVậy '+so(x)+' là số '+(ch?'chẵn':'lẻ')+'.'})}
  if(k===3){const a=R(10,300),b=a+R(10,40),ch=R(0,1),c=Math.floor(b/2)-Math.floor((a-1)/2),l=(b-a+1)-c,r=ch?c:l,loai=ch?'chẵn':'lẻ';
   const d0=a%2===(ch?0:1)?a:a+1,d1=b%2===(ch?0:1)?b:b-1;
   return V({q:'Từ '+a+' đến '+b+' có bao nhiêu số '+loai+'?',a:r+' số',n:r,fm:z=>z+' số',g:'Các số '+loai+' từ '+a+' đến '+b+' là: '+d0+', '+(d0+2)+', …, '+d1+' (hai số '+loai+' liên tiếp hơn kém nhau 2 đơn vị).\nSố các số '+loai+' là: ('+d1+' − '+d0+') : 2 + 1 = '+r+' (số).\nĐáp số: '+r+' số.'})}
  if(k===4){const x=R(11,99999),t=R(0,3),ch=t<2,sau=t%2===0;let r;
   if(ch)r=sau?(x%2?x+1:x+2):(x%2?x-1:x-2);else r=sau?(x%2?x+2:x+1):(x%2?x-2:x-1);const loai=ch?'chẵn':'lẻ',vt=sau?'liền sau':'liền trước';
   const ro=ch?(sau?(x%2?x-1:x-2):(x%2?x+1:x+2)):(sau?(x%2?x-2:x-1):(x%2?x+2:x+1));
   return V({q:'Tìm số '+loai+' '+vt+' của số '+so(x)+'.',a:so(r),n:r,fm:so,opts:U(so(r),[so(ro),so(sau?r+2:r-2),so(sau?ro-2:ro+2),(x%2===0)===ch?so(x):null].filter(Boolean)),g:'Số '+so(x)+' là số '+(x%2?'lẻ':'chẵn')+'.\nHai số '+loai+' liên tiếp hơn kém nhau 2 đơn vị'+((x%2===0)===ch?'':', số '+loai+' gần '+so(x)+' nhất về phía '+(sau?'sau':'trước')+' hơn (kém) nó 1 đơn vị')+'.\nSố '+loai+' '+vt+' của '+so(x)+' là '+so(r)+'.'})}
  if(k===5){const ch=R(0,1),x=mkCL(ch,20,9998),loai=ch?'chẵn':'lẻ',dang=R(0,2);
   const r=(x+2)+', '+(x+4),o=U(r,[(x+1)+', '+(x+2),(x+2)+', '+(x+3),(x+4)+', '+(x+6),(x+3)+', '+(x+5)]);
   const q=dang===0?'Nêu tiếp hai số để được ba số '+loai+' liên tiếp: '+so(x)+'; ?; ?':dang===1?'Một bên dãy phố, các nhà được đánh số '+loai+' liên tiếp. Nhà đầu dãy mang số '+so(x)+'. Hai nhà tiếp theo mang số nào?':'Viết hai số '+loai+' liên tiếp ngay sau số '+so(x)+'.';
   return V({q,a:so(x+2)+', '+so(x+4),opts:o.map(s=>s.split(', ').map(Number).map(so).join(', ')),g:'Hai số '+loai+' liên tiếp hơn kém nhau 2 đơn vị.\n'+so(x)+' + 2 = '+so(x+2)+'; '+so(x+2)+' + 2 = '+so(x+4)+'.\nVậy hai số cần tìm là '+so(x+2)+', '+so(x+4)+'.'})}
  if(k===6){const ds=SH([0,1,2,3,4,5,6,7,8,9]).slice(0,3),ch=R(0,1),loai=ch?'chẵn':'lẻ',L=[];
   for(const c of ds)for(const d of ds)if(c!==d&&c!==0&&(d%2===0)===!!ch)L.push(c*10+d);if(!L.length)return null;L.sort((a,b)=>a-b);const dang=R(0,1);
   if(dang===0)return V({q:'Từ ba thẻ số '+ds.join(', ')+', lấy hai thẻ để lập số có hai chữ số. Lập được tất cả bao nhiêu số '+loai+'?',a:L.length+' số',n:L.length,fm:z=>z+' số',g:'Số '+loai+' có chữ số hàng đơn vị là '+(ch?'0, 2, 4, 6 hoặc 8':'1, 3, 5, 7 hoặc 9')+' (chữ số hàng chục khác 0).\nCác số '+loai+' lập được: '+L.join(', ')+'.\nVậy lập được '+L.length+' số '+loai+'.'});
   const m=L[L.length-1],b=L[0],ln=R(0,1),r=ln?m:b;return V({q:'Từ ba thẻ số '+ds.join(', ')+', lấy hai thẻ để lập số có hai chữ số. Tìm số '+loai+' '+(ln?'lớn':'bé')+' nhất lập được.',a:String(r),n:r,g:'Các số '+loai+' lập được: '+L.join(', ')+'.\nSố '+loai+' '+(ln?'lớn':'bé')+' nhất là '+r+'.'})}
  if(k===7){const C=P([['học sinh','xếp thành từng cặp','bạn'],['chiếc đũa','ghép thành từng đôi','chiếc'],['chiếc tất','ghép thành từng đôi','chiếc'],['quả bóng','chia đều vào 2 rổ','quả'],['cái bánh','chia đều cho 2 bạn','cái'],['viên bi','chia đều cho 2 anh em','viên']]),n=R(15,99),le=n%2===1;
   return V({q:'Có '+n+' '+C[0]+', '+C[1]+'. Có thừa '+C[2]+' nào không?',a:le?'Có, thừa 1 '+C[2]:'Không thừa',opts:['Có, thừa 1 '+C[2],'Không thừa'],g:(C[1].includes('2')?'Chia đều cho 2':'Mỗi cặp (đôi) có 2 '+C[2])+' nên ta xét '+n+' là số chẵn hay số lẻ.\n'+n+' có chữ số tận cùng là '+(n%10)+' nên là số '+(le?'lẻ':'chẵn')+'.\n'+(le?n+' : 2 = '+((n-1)/2)+' (dư 1) nên thừa 1 '+C[2]+'.':n+' : 2 = '+(n/2)+' nên không thừa '+C[2]+' nào.')})}
  if(k===8){const x=R(100,999999),d=x%10,t=R(0,2);let st,dung;
   if(t===0){const ch=R(0,1);st='Số '+so(x)+' là số '+(ch?'chẵn':'lẻ')+'.';dung=(x%2===0)===!!ch}
   else if(t===1){const ch=R(0,1);st='Số '+so(x)+' chia hết cho 2.';dung=x%2===0;if(ch){st='Số '+so(x)+' không chia hết cho 2.';dung=x%2===1}}
   else{const y=x+R(1,2);st='Hai số '+so(x)+' và '+so(y)+' là hai số '+(x%2?'lẻ':'chẵn')+' liên tiếp.';dung=y-x===2}
   return V({q:'Đúng hay sai? '+st,a:dung?'Đúng':'Sai',opts:DS,g:'Số chia hết cho 2 là số chẵn; số không chia hết cho 2 là số lẻ. '+(t===2?'Hai số chẵn (lẻ) liên tiếp hơn kém nhau 2 đơn vị.':'Số '+so(x)+' có chữ số tận cùng là '+d+' nên là số '+(d%2?'lẻ':'chẵn')+'.')+'\nVậy câu trên '+(dung?'đúng':'sai')+'.'})}
  {const d=R(2,6),ch=R(0,1),ln=R(0,1);const x=ln?(ch?Math.pow(10,d)-2:Math.pow(10,d)-1):(ch?Math.pow(10,d-1):Math.pow(10,d-1)+1),loai=ch?'chẵn':'lẻ';
   return V({q:'Viết số '+loai+' '+(ln?'lớn':'bé')+' nhất có '+SOC[d]+' chữ số.',a:so(x),n:x,fm:so,g:'Số '+(ln?'lớn':'bé')+' nhất có '+SOC[d]+' chữ số là '+so(ln?Math.pow(10,d)-1:Math.pow(10,d-1))+'.\nSố '+loai+' '+(ln?'lớn':'bé')+' nhất có '+SOC[d]+' chữ số là '+so(x)+' (chữ số tận cùng là '+(x%10)+').'})}
 },0.1);

 /* =============== LỚP 4 – Bài 7. Đo góc, đơn vị đo góc (dogoc) =============== */
 fix('4','dogoc',()=>{const k=R(0,9);
  if(k<=3){const d=5*R(2,34),[O,A,B]=P(DINH),code='@img:th4_thuocgoc:'+d+':'+O+':'+A+':'+B,ten='góc đỉnh '+O+'; cạnh '+O+A+', '+O+B;
   const q=P(['Quan sát thước đo góc trong hình. Số đo của '+ten+' bằng bao nhiêu độ?','Đặt thước đo góc như hình. '+hoa(ten)+' có số đo là bao nhiêu?','Đọc số đo của '+ten+' trên thước đo góc (như hình).']);
   const o=d===90?['90°','80°','100°','180°']:U(d+'°',[(180-d)+'°',(d+10)+'°',(d-10)+'°',(d+5)+'°']);
   return V({q,a:d+'°',n:d,fm:z=>z+'°',...(R(0,1)?{opts:o}:{}),g:'Tâm thước đo góc trùng với đỉnh '+O+', cạnh '+O+B+' đi qua vạch 0 của thước.\nCạnh '+O+A+' đi qua vạch '+d+' (đọc theo dãy số bắt đầu từ vạch 0 ở cạnh '+O+B+').\nVậy '+ten+' bằng '+d+'°.'},code,{id:'th4_goc',v:{g:d}})}
  if(k===4){const d=5*R(2,34);if(d===90)return null;const [O,A,B]=P(DINH),t=P(TEN),sai=R(0,1),y=sai?180-d:d,code='@img:th4_thuocgoc:'+d+':'+O+':'+A+':'+B;
   return V({q:'Bạn '+t+' đo góc đỉnh '+O+'; cạnh '+O+A+', '+O+B+' (như hình) và nói: "Góc này bằng '+y+'°." Bạn '+t+' nói đúng hay sai?',a:sai?'Sai':'Đúng',opts:DS,g:'Cạnh '+O+B+' trùng vạch 0 của thước, cạnh '+O+A+' đi qua vạch '+d+'.\nSố đo góc là '+d+'°'+(sai?', bạn '+t+' đã đọc nhầm dãy số bên kia ('+y+'°).':'.')+'\nVậy bạn '+t+' nói '+(sai?'sai':'đúng')+'.'},code,{id:'th4_goc',v:{g:d}})}
  if(k===5){const h=P([3,9,6,3,9]),d=h===6?180:90;
   return V({q:P(['Lúc '+h+' giờ đúng, kim giờ và kim phút tạo thành góc có số đo bao nhiêu độ?','Đồng hồ chỉ '+h+' giờ (như hình). Góc tạo bởi kim giờ và kim phút bằng bao nhiêu độ?']),a:d+'°',n:d,fm:z=>z+'°',opts:U(d+'°',['90°','180°','60°','30°','120°']),g:'Lúc '+h+' giờ, kim phút chỉ số 12, kim giờ chỉ số '+h+'.\n'+(d===90?'Hai kim tạo thành góc vuông, có số đo 90°.':'Hai kim nằm trên một đường thẳng, tạo thành góc bẹt, có số đo 180°.')},'@img:n02_dongho:'+h+':0',{id:'th4_dongho',v:{gio:h,phut:0}})}
  if(k===6){const g=SH([20,30,40,45,50,60,70,80,100,110,120,130,140,150,160,170]).slice(0,4),ln=R(0,1),r=ln?Math.max(...g):Math.min(...g);
   return V({q:'Quan sát các góc dưới đây. Góc '+(ln?'lớn':'bé')+' nhất có số đo bao nhiêu độ?',a:r+'°',n:r,fm:z=>z+'°',opts:g.map(x=>x+'°'),g:'Số đo các góc: '+g.map(x=>x+'°').join(', ')+'.\nSo sánh các số đo, góc '+(ln?'lớn':'bé')+' nhất có số đo '+r+'°.'},'@img:n04_goc4:'+g.join(','))}
  if(k===7){let a=10*R(2,17),b=10*R(2,17);if(a===b)return null;const h=Math.abs(a-b);
   return V({q:'Góc thứ nhất có số đo '+a+'°, góc thứ hai có số đo '+b+'° (như hình). Góc nào lớn hơn và lớn hơn bao nhiêu độ?',a:'Góc thứ '+(a>b?'nhất':'hai')+' lớn hơn '+h+'°',n:h,fm:z=>'Góc thứ '+(a>b?'nhất':'hai')+' lớn hơn '+z+'°',g:'Vì '+Math.max(a,b)+'° > '+Math.min(a,b)+'° nên góc thứ '+(a>b?'nhất':'hai')+' lớn hơn.\n'+Math.max(a,b)+'° − '+Math.min(a,b)+'° = '+h+'°.\nĐáp số: góc thứ '+(a>b?'nhất':'hai')+' lớn hơn '+h+'°.'},'@img:n04_goc4:'+a+','+b)}
  if(k===8){const d=10*R(1,8);
   return V({q:'Góc trong hình có số đo '+d+'°. Góc đó bé hơn góc vuông bao nhiêu độ?',a:(90-d)+'°',n:90-d,fm:z=>z+'°',g:'Góc vuông có số đo 90°.\n90° − '+d+'° = '+(90-d)+'°.\nĐáp số: '+(90-d)+'°.'},'@img:goc:'+d,{id:'th4_goc',v:{g:d}})}
  {const F=P([['Góc vuông có số đo bằng bao nhiêu độ?','90°',['90°','180°','60°','100°'],'@img:goc:90','Góc vuông có số đo 90°.'],['Góc bẹt có số đo bằng bao nhiêu độ?','180°',['180°','90°','360°','100°'],'@img:goc:180','Góc bẹt có số đo 180°.'],['Đơn vị đo góc là gì?','Độ (kí hiệu °)',['Độ (kí hiệu °)','Xăng-ti-mét (cm)','Mét vuông (m²)','Giờ (h)'],'@img:th4_thuocgoc:60:O:A:B','Độ là đơn vị đo góc, kí hiệu là °.'],['Góc bẹt bằng mấy góc vuông?','2 góc vuông',['2 góc vuông','1 góc vuông','3 góc vuông','4 góc vuông'],'@img:goc:180','Góc bẹt có số đo 180° = 90° + 90° nên bằng 2 góc vuông.']]);
   return V({q:F[0],a:F[1],opts:F[2],g:F[4]+'\nVậy đáp án là: '+F[1]+'.'},F[3])}
 },0.12);

 /* =============== LỚP 4 – Nâng cao: Tổng – hiệu (dữ kiện ẩn) (nc4a, chỉ tự luận) =============== */
 const thd=(S,D,tl,tb,u)=>'Số lớn là:\n('+so(S)+' + '+so(D)+') : 2 = '+so((S+D)/2)+(u?' ('+u+')':'')+'\nSố bé là:\n'+so((S+D)/2)+' − '+so(D)+' = '+so((S-D)/2)+(u?' ('+u+')':'')+'\nĐáp số: '+tl+' '+so((S+D)/2)+(u?' '+u:'')+'; '+tb+' '+so((S-D)/2)+(u?' '+u:'')+'.';
 fix('4','nc4a',()=>{const k=R(0,7);
  if(k===0){const ch=R(0,2),m=ch===2?R(20,700):(ch?R(10,700)*2+1:R(10,700)*2),D=ch===2?1:2,S=2*m+D,loai=ch===2?'tự nhiên':ch?'lẻ':'chẵn';
   return V({q:'Tìm hai số '+loai+' liên tiếp có tổng là '+so(S)+'.',a:'Hai số đó là '+so(m)+' và '+so(m+D),n:m+D,fm:z=>'Số lớn: '+so(z),g:'Bài giải\nHai số '+loai+' liên tiếp hơn kém nhau '+D+' đơn vị nên hiệu hai số là '+D+'.\n'+thd(S,D,'số lớn','số bé')})}
  if(k===1){const b=R(50,900),D=R(5,200),S=2*b+D,t=R(0,1);
   return V({q:t?'Tổng của hai số là '+so(S)+'. Nếu thêm vào số bé '+D+' đơn vị thì được số lớn. Tìm hai số đó.':'Tổng của hai số là '+so(S)+'. Nếu bớt ở số lớn đi '+D+' đơn vị thì được số bé. Tìm hai số đó.',a:'Số lớn '+so(b+D)+', số bé '+so(b),n:b+D,fm:z=>'Số lớn: '+so(z),g:'Bài giải\n'+(t?'Thêm '+D+' vào số bé thì được số lớn':'Bớt '+D+' ở số lớn thì được số bé')+' nên số lớn hơn số bé '+D+' đơn vị, tức hiệu hai số là '+D+'.\n'+thd(S,D,'số lớn','số bé')})}
  if(k===2){const r=R(5,40),D=R(2,30),d=r+D,P2=2*(d+r),u=P(['m','cm','dm']);
   return V({q:'Một hình chữ nhật có chu vi '+P2+' '+u+', chiều dài hơn chiều rộng '+D+' '+u+'. Tính diện tích hình chữ nhật đó.',a:so(d*r)+' '+u+'²',n:d*r,fm:z=>so(z)+' '+u+'²',g:'Bài giải\nNửa chu vi (tổng chiều dài và chiều rộng) là:\n'+P2+' : 2 = '+(d+r)+' ('+u+')\nChiều dài là:\n('+(d+r)+' + '+D+') : 2 = '+d+' ('+u+')\nChiều rộng là:\n'+d+' − '+D+' = '+r+' ('+u+')\nDiện tích hình chữ nhật là:\n'+d+' × '+r+' = '+so(d*r)+' ('+u+'²)\nĐáp số: '+so(d*r)+' '+u+'².'})}
  if(k===3){const ai=P([['mẹ','con'],['bố','con'],['ông','cháu'],['bà','cháu']]),c=R(4,15),D=ai[1]==='cháu'?R(48,60):R(22,35),m=c+D,t=R(2,8),T=c+m+2*t;
   return V({q:hoa(ai[0])+' hơn '+ai[1]+' '+D+' tuổi. Sau '+t+' năm nữa, tổng số tuổi của hai '+ai[0]+' '+ai[1]+' là '+T+' tuổi. Tính tuổi của mỗi người hiện nay.',a:hoa(ai[0])+' '+m+' tuổi, '+ai[1]+' '+c+' tuổi',n:m,fm:z=>hoa(ai[0])+': '+z+' tuổi',g:'Bài giải\nSau '+t+' năm nữa, mỗi người tăng thêm '+t+' tuổi nên tổng số tuổi tăng thêm '+t+' × 2 = '+(2*t)+' (tuổi).\nTổng số tuổi hiện nay là:\n'+T+' − '+(2*t)+' = '+(T-2*t)+' (tuổi)\nTuổi '+ai[0]+' hiện nay là:\n('+(T-2*t)+' + '+D+') : 2 = '+m+' (tuổi)\nTuổi '+ai[1]+' hiện nay là:\n'+m+' − '+D+' = '+c+' (tuổi)\nĐáp số: '+ai[0]+' '+m+' tuổi; '+ai[1]+' '+c+' tuổi.'})}
  if(k===4){const b=R(20,300),D=R(2,150)*2,S=2*b+D,M=S/2;
   return V({q:'Trung bình cộng của hai số là '+so(M)+'. Số lớn hơn số bé '+D+' đơn vị. Tìm hai số đó.',a:'Số lớn '+so(b+D)+', số bé '+so(b),n:b+D,fm:z=>'Số lớn: '+so(z),g:'Bài giải\nTổng của hai số là:\n'+so(M)+' × 2 = '+so(S)+'\n'+thd(S,D,'số lớn','số bé')})}
  if(k===5){const y=R(15,200),m=R(3,Math.min(40,y-5)),T=2*y,x1=y+m,vat=P([['thùng','dầu','lít'],['bao','gạo','kg'],['kho','thóc','tấn'],['bể','nước','lít']]);
   return V({q:'Hai '+vat[0]+' có tất cả '+T+' '+vat[2]+' '+vat[1]+'. Nếu chuyển '+m+' '+vat[2]+' từ '+vat[0]+' thứ nhất sang '+vat[0]+' thứ hai thì số '+vat[1]+' ở hai '+vat[0]+' bằng nhau. Hỏi lúc đầu mỗi '+vat[0]+' có bao nhiêu '+vat[2]+' '+vat[1]+'?',a:hoa(vat[0])+' thứ nhất '+x1+' '+vat[2]+', '+vat[0]+' thứ hai '+(y-m)+' '+vat[2],n:x1,fm:z=>hoa(vat[0])+' thứ nhất: '+z+' '+vat[2],g:'Bài giải\nChuyển '+m+' '+vat[2]+' từ '+vat[0]+' thứ nhất sang '+vat[0]+' thứ hai thì hai '+vat[0]+' bằng nhau, nên lúc đầu '+vat[0]+' thứ nhất hơn '+vat[0]+' thứ hai:\n'+m+' × 2 = '+(2*m)+' ('+vat[2]+')\n'+thd(T,2*m,vat[0]+' thứ nhất',vat[0]+' thứ hai',vat[2]).replace('Số lớn là:',hoa(vat[0])+' thứ nhất có:').replace('Số bé là:',hoa(vat[0])+' thứ hai có:')})}
  {const TT=[['số lớn nhất có ba chữ số',999],['số chẵn lớn nhất có ba chữ số',998],['số lẻ lớn nhất có ba chữ số',999],['số lớn nhất có ba chữ số khác nhau',987],['số bé nhất có bốn chữ số',1000],['số bé nhất có bốn chữ số khác nhau',1023],['số chẵn bé nhất có bốn chữ số',1000],['số tròn trăm lớn nhất có bốn chữ số',9900],['số lớn nhất có bốn chữ số',9999],['số tròn chục lớn nhất có ba chữ số',990]],HH=[['số bé nhất có hai chữ số',10],['số lẻ bé nhất có hai chữ số',11],['số lớn nhất có hai chữ số',99],['số chẵn lớn nhất có hai chữ số',98],['số bé nhất có ba chữ số',100],['số lớn nhất có một chữ số',9],['số tròn chục lớn nhất có hai chữ số',90],['số bé nhất có hai chữ số khác nhau',10],['số lớn nhất có hai chữ số khác nhau',98]];
   const t=P(TT);let h,S=t[1],D;const kieu=R(0,1);if(kieu){h=P(HH);D=h[1]}else{D=R(5,300);h=null}if((S-D)%2||S<=D)return null;
   return V({q:'Tổng của hai số là '+t[0]+'. Hiệu của hai số là '+(h?h[0]:so(D))+'. Tìm hai số đó.',a:'Số lớn '+so((S+D)/2)+', số bé '+so((S-D)/2),n:(S+D)/2,fm:z=>'Số lớn: '+so(z),g:'Bài giải\n'+hoa(t[0])+' là '+so(S)+'. Vậy tổng hai số là '+so(S)+'.\n'+(h?hoa(h[0])+' là '+D+'. Vậy hiệu hai số là '+D+'.\n':'')+thd(S,D,'số lớn','số bé')})}
 },0.12);

 /* =============== LỚP 4 – Bài 8. Góc nhọn, góc tù, góc bẹt – nhận biết (tb4x_8_1) =============== */
 const GN=[10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85],GT=[95,100,105,110,115,120,125,130,135,140,145,150,155,160,165,170,175];
 const layGoc=t=>t==='góc nhọn'?P(GN):t==='góc tù'?P(GT):t==='góc vuông'?90:180;
 const DNG='Góc nhọn bé hơn góc vuông; góc tù lớn hơn góc vuông nhưng bé hơn góc bẹt; góc bẹt bằng hai góc vuông (180°).';
 fix('4','tb4x_8_1',()=>{const k=R(0,8);
  if(k<=1){const d=5*R(2,36),[O,A,B]=P(DINH),r=hoa(loaiGoc(d));
   return V({q:P(['Góc đỉnh '+O+'; cạnh '+O+A+', '+O+B+' trong hình là góc gì?','Dùng thước đo góc như hình. Góc đỉnh '+O+'; cạnh '+O+A+', '+O+B+' là góc nhọn, góc vuông, góc tù hay góc bẹt?']),a:r,opts:GOC4,g:'Đọc trên thước: góc đỉnh '+O+'; cạnh '+O+A+', '+O+B+' bằng '+d+'°.\n'+DNG+'\n'+(d<90?d+'° < 90°':d===90?'Góc bằng 90°':d<180?'90° < '+d+'° < 180°':'Góc bằng 180°')+' nên đó là '+loaiGoc(d)+'.'},'@img:th4_thuocgoc:'+d+':'+O+':'+A+':'+B,{id:'th4_goc',v:{g:d}})}
  if(k===2){const h=R(1,11),d=30*Math.min(h,12-h),r=hoa(loaiGoc(d));
   return V({q:'Đồng hồ chỉ '+h+' giờ (như hình). Kim giờ và kim phút tạo thành góc gì?',a:r,opts:GOC4,g:'Lúc '+h+' giờ, kim phút chỉ số 12, kim giờ chỉ số '+h+'.\nDùng ê ke so sánh góc tạo bởi hai kim với góc vuông: '+(d<90?'góc này bé hơn góc vuông':d===90?'góc này đúng bằng góc vuông':d<180?'góc này lớn hơn góc vuông nhưng bé hơn góc bẹt':'hai kim nằm trên một đường thẳng')+'.\nVậy đó là '+loaiGoc(d)+'.'},'@img:n02_dongho:'+h+':0',{id:'th4_dongho',v:{gio:h,phut:0}})}
  if(k<=4){const t=P(['góc nhọn','góc tù','góc bẹt','góc vuông']),r=layGoc(t),kh=['góc nhọn','góc tù','góc bẹt','góc vuông'].filter(x=>x!==t),g=[r];for(let i=0;i<20&&g.length<4;i++){const x=layGoc(P(kh));if(!g.includes(x))g.push(x)}if(g.length<4)return null;
   const gs=SH(g);return V({q:'Trong các góc dưới đây, góc nào là '+t+'?',a:r+'°',opts:gs.map(x=>x+'°'),g:DNG+'\n'+gs.map(x=>x+'° là '+loaiGoc(x)).join('; ')+'.\nVậy '+t+' là góc '+r+'°.'},'@img:n04_goc4:'+gs.join(','))}
  if(k===5){const g=[];for(let i=0;i<20&&g.length<4;i++){const x=P([...GN,...GT,90,180]);if(!g.includes(x))g.push(x)}const t=P(['góc nhọn','góc tù']),c=g.filter(x=>loaiGoc(x)===t).length;
   return V({q:'Trong các góc dưới đây có bao nhiêu '+t+'?',a:c+' góc',n:c,fm:z=>z+' góc',opts:U(c+' góc',SH(['0 góc','1 góc','2 góc','3 góc','4 góc'])),g:g.map(x=>x+'° là '+loaiGoc(x)).join('; ')+'.\nVậy có '+c+' '+t+'.'},'@img:n04_goc4:'+g.join(','))}
  if(k===6){const d=P([...GN,...GT,90,180]),t=P(['góc nhọn','góc tù','góc bẹt','góc vuông']),dung=loaiGoc(d)===t;
   return V({q:'Đúng hay sai? Góc trong hình có số đo '+d+'°, đó là '+t+'.',a:dung?'Đúng':'Sai',opts:DS,g:DNG+'\nGóc '+d+'° là '+loaiGoc(d)+'.\nVậy câu trên '+(dung?'đúng':'sai')+'.'},'@img:goc:'+d,{id:'th4_goc',v:{g:d}})}
  {const d=P([...GN,...GT,90,180]);return V({q:'Góc có số đo '+d+'° (như hình) là góc gì?',a:hoa(loaiGoc(d)),opts:GOC4,g:DNG+'\nVậy góc '+d+'° là '+loaiGoc(d)+'.'},'@img:goc:'+d,{id:'th4_goc',v:{g:d}})}
 },0.1);

 /* =============== LỚP 4 – Bài 8. So với góc vuông (tb4x_8_2) – thêm phương án TN cho dạng cũ =============== */
 const O82=['Bé hơn góc vuông; góc nhọn','Lớn hơn góc vuông (bé hơn góc bẹt); góc tù','Bằng góc vuông; góc vuông','Bé hơn góc vuông; góc tù'];
 fix('4','tb4x_8_2',()=>{const k=R(0,6);
  if(k<=1){const d=P([...GN,...GT]),lon=d>90;
   return V({q:'Góc trong hình có số đo '+d+'°. Góc đó '+(lon?'lớn':'bé')+' hơn góc vuông bao nhiêu độ?',a:Math.abs(d-90)+'°',n:Math.abs(d-90),fm:z=>z+'°',g:'Góc vuông có số đo 90°.\n'+(lon?d+'° − 90°':'90° − '+d+'°')+' = '+Math.abs(d-90)+'°.\nVậy góc đó '+(lon?'lớn':'bé')+' hơn góc vuông '+Math.abs(d-90)+'°.'},'@img:goc:'+d,{id:'th4_goc',v:{g:d}})}
  if(k===2){const d=P([...GN,...GT]),bt=d>90||R(0,1);const dich=bt?180:90;
   return V({q:'Góc trong hình có số đo '+d+'°. Cần thêm bao nhiêu độ nữa thì được '+(bt?'góc bẹt':'góc vuông')+'?',a:(dich-d)+'°',n:dich-d,fm:z=>z+'°',g:(bt?'Góc bẹt có số đo 180°':'Góc vuông có số đo 90°')+'.\n'+dich+'° − '+d+'° = '+(dich-d)+'°.\nĐáp số: '+(dich-d)+'°.'},'@img:goc:'+d,{id:'th4_goc',v:{g:d}})}
  if(k===3){const d=5*R(2,34),[O,A,B]=P(DINH),r=d<90?'Bé hơn góc vuông':d===90?'Bằng góc vuông':'Lớn hơn góc vuông';
   return V({q:'Đọc số đo góc đỉnh '+O+'; cạnh '+O+A+', '+O+B+' trên thước đo góc (như hình). Góc đó bé hơn, bằng hay lớn hơn góc vuông?',a:r,opts:['Bé hơn góc vuông','Bằng góc vuông','Lớn hơn góc vuông','Bằng góc bẹt'],g:'Góc đỉnh '+O+'; cạnh '+O+A+', '+O+B+' bằng '+d+'°; góc vuông bằng 90°.\n'+(d<90?d+'° < 90°':d===90?d+'° = 90°':d+'° > 90°')+'.\nVậy góc đó '+r.toLowerCase()+'.'},'@img:th4_thuocgoc:'+d+':'+O+':'+A+':'+B,{id:'th4_goc',v:{g:d}})}
  if(k===4){const a=P([...GN,...GT]),b=P([...GN,...GT]);if(a===b)return null;const la=a>90,lb=b>90,r=la&&lb?'Cả hai góc':la?'Góc '+a+'°':lb?'Góc '+b+'°':'Không có góc nào';
   return V({q:'Cho hai góc có số đo '+a+'° và '+b+'° (như hình). Góc nào lớn hơn góc vuông?',a:r,opts:['Góc '+a+'°','Góc '+b+'°','Cả hai góc','Không có góc nào'],g:'Góc vuông có số đo 90°.\n'+a+'° '+(la?'>':'<')+' 90°; '+b+'° '+(lb?'>':'<')+' 90°.\nVậy: '+r+(r==='Không có góc nào'?'.':' lớn hơn góc vuông.')},'@img:n04_goc4:'+a+','+b)}
  if(k===5){const d=P([...GN,...GT]),lon=R(0,1),dung=(d>90)===!!lon;
   return V({q:'Đúng hay sai? Góc '+d+'° trong hình '+(lon?'lớn':'bé')+' hơn góc vuông.',a:dung?'Đúng':'Sai',opts:DS,g:'Góc vuông có số đo 90°, mà '+d+'° '+(d>90?'>':'<')+' 90°.\nVậy câu trên '+(dung?'đúng':'sai')+'.'},'@img:goc:'+d,{id:'th4_goc',v:{g:d}})}
  {const d=P([...GN,...GT]),r=d<90?O82[0]:O82[1];
   return V({q:'Góc trong hình có số đo '+d+'°. Góc đó lớn hơn hay bé hơn góc vuông? Đó là góc gì?',a:r,opts:O82,g:'Góc vuông có số đo 90°, góc bẹt có số đo 180°.\n'+(d<90?'Vì '+d+'° < 90° nên góc này bé hơn góc vuông, đó là góc nhọn.':'Vì 90° < '+d+'° < 180° nên góc này lớn hơn góc vuông và bé hơn góc bẹt, đó là góc tù.')},'@img:goc:'+d,{id:'th4_goc',v:{g:d}})}
 },0.12,g=>{const r=g();if(r&&!r.opts&&/góc nhọn$|góc tù$/.test(String(r.a)))r.opts=O82;return r});

 /* =============== LỚP 4 – Bài 18. Mét vuông – diện tích thực tế (tb4x_18_1) =============== */
 const VAT18=[['căn phòng','m'],['mảnh vườn','m'],['sân chơi','m'],['nền nhà','m'],['tấm thảm','dm'],['thửa ruộng','m'],['mặt bàn','dm'],['tấm bảng','dm'],['tấm kính','dm'],['bức tranh','dm'],['tấm bìa','cm'],['con tem','cm'],['tấm thiệp','cm']];
 const NHO={m:['dm',100,'đề-xi-mét vuông'],dm:['cm',100,'xăng-ti-mét vuông'],cm:['mm',100,'mi-li-mét vuông']},TDV={m:'mét vuông',dm:'đề-xi-mét vuông',cm:'xăng-ti-mét vuông'};
 const hcnImg=(d,r,u)=>'@img:hcn:'+d+':'+r+':'+u;
 const old18=g=>{const r=g();if(!r||r.opts)return r;const m=String(r.q).match(/chiều dài (\d+) m, chiều rộng (\d+) m\. Tính diện tích căn phòng bằng mét vuông và đề-xi-mét vuông/);if(!m)return r;const d=+m[1],w=+m[2],S=d*w,f=(a,b)=>so(a)+' m² = '+so(b)+' dm²';
  r.a=f(S,S*100);r.opts=U(r.a,[f(S,S*10),f(S,S*1000),f(2*(d+w),2*(d+w)*100),f(d+w,(d+w)*100)]);delete r.n;return r};
 fix('4','tb4x_18_1',()=>{const k=R(0,7);
  if(k<=1){const v=P(VAT18),u=v[1],d=u==='cm'?R(3,9):R(4,15),r=R(2,d-1),S=d*r,nh=NHO[u],doi=R(0,1);
   return V({q:'Một '+v[0]+' hình chữ nhật có chiều dài '+d+' '+u+', chiều rộng '+r+' '+u+'. Tính diện tích '+v[0]+' đó'+(doi?' theo đơn vị '+nh[2]+'.':'.'),a:doi?so(S*nh[1])+' '+nh[0]+'²':S+' '+u+'²',n:doi?S*nh[1]:S,fm:doi?(z=>so(z)+' '+nh[0]+'²'):(z=>so(z)+' '+u+'²'),g:'Bài giải\nDiện tích '+v[0]+' là:\n'+d+' × '+r+' = '+S+' ('+u+'²)'+(doi?'\n'+S+' '+u+'² = '+so(S*nh[1])+' '+nh[0]+'² (vì 1 '+u+'² = 100 '+nh[0]+'²)':'')+'\nĐáp số: '+(doi?so(S*nh[1])+' '+nh[0]+'²':S+' '+u+'²')+'.'},hcnImg(d,r,u),u==='m'&&d<=15&&r<=10?{id:'th4_dientich',v:{dai:d,rong:r,dv:2}}:null)}
  if(k===2){const v=P(VAT18.slice(0,10)),u=v[1],r=R(3,12),d=r+R(2,12),S=d*r;
   return V({q:'Một '+v[0]+' hình chữ nhật có diện tích '+S+' '+u+'², chiều rộng '+r+' '+u+'. Tính chiều dài '+v[0]+' đó.',a:d+' '+u,n:d,fm:z=>z+' '+u,g:'Bài giải\nChiều dài '+v[0]+' là:\n'+S+' : '+r+' = '+d+' ('+u+')\nĐáp số: '+d+' '+u+'.'},'@img:n01hcn:'+d+':'+r+':?:'+r+' '+u)}
  if(k===3){const d=R(4,12),r=R(3,d-1),t=P([[5,4],[2,25]]),c=d*r*t[1],ten=P(['căn phòng','phòng học','phòng khách','hội trường nhỏ']);
   return V({q:'Nền một '+ten+' hình chữ nhật có chiều dài '+d+' m, chiều rộng '+r+' m. Người ta lát kín nền bằng loại gạch hình vuông cạnh '+t[0]+' dm. Hỏi cần bao nhiêu viên gạch (phần mạch vữa không đáng kể)?',a:so(c)+' viên gạch',n:c,fm:z=>so(z)+' viên gạch',g:'Bài giải\nDiện tích nền là:\n'+d+' × '+r+' = '+(d*r)+' (m²)\n'+(d*r)+' m² = '+so(d*r*100)+' dm²\nDiện tích một viên gạch là:\n'+t[0]+' × '+t[0]+' = '+(t[0]*t[0])+' (dm²)\nSố viên gạch cần dùng là:\n'+so(d*r*100)+' : '+(t[0]*t[0])+' = '+so(c)+' (viên)\nĐáp số: '+so(c)+' viên gạch.'},hcnImg(d,r,'m'),d<=15&&r<=10?{id:'th4_dientich',v:{dai:d,rong:r,dv:2}}:null)}
  if(k===4){const d=R(4,12),r=R(3,d-1),gia=P([90,120,150,180,200,250]),T=d*r*gia*1000;
   return V({q:'Một căn phòng hình chữ nhật có chiều dài '+d+' m, chiều rộng '+r+' m. Lát sàn gỗ cho căn phòng, mỗi mét vuông hết '+gia+' 000 đồng. Hỏi lát sàn cả căn phòng hết bao nhiêu tiền?',a:so(T)+' đồng',n:T,fm:z=>so(z)+' đồng',g:'Bài giải\nDiện tích căn phòng là:\n'+d+' × '+r+' = '+(d*r)+' (m²)\nSố tiền lát sàn là:\n'+so(gia*1000)+' × '+(d*r)+' = '+so(T)+' (đồng)\nĐáp số: '+so(T)+' đồng.'},hcnImg(d,r,'m'),d<=15&&r<=10?{id:'th4_dientich',v:{dai:d,rong:r,dv:2}}:null)}
  if(k===5){const a=R(3,30),ten=P(['mảnh đất','sân chơi','khu vườn','ao cá']),doi=a<=12&&R(0,1);
   return V({q:'Một '+ten+' hình vuông có cạnh '+a+' m. Tính diện tích '+ten+' đó'+(doi?' theo đơn vị đề-xi-mét vuông.':'.'),a:doi?so(a*a*100)+' dm²':so(a*a)+' m²',n:doi?a*a*100:a*a,fm:doi?(z=>so(z)+' dm²'):(z=>so(z)+' m²'),g:'Bài giải\nDiện tích '+ten+' là:\n'+a+' × '+a+' = '+so(a*a)+' (m²)'+(doi?'\n'+so(a*a)+' m² = '+so(a*a*100)+' dm²':'')+'\nĐáp số: '+(doi?so(a*a*100)+' dm²':so(a*a)+' m²')+'.'},'@img:vuong:'+a+':m')}
  if(k===6){const d=R(5,12),r=R(3,d-1),d2=R(3,10),r2=R(2,d2-1),S1=d*r,S2=d2*r2;if(S1===S2)return null;const ten=P([['phòng khách','phòng ngủ'],['vườn rau','vườn hoa'],['sân trước','sân sau']]);
   return V({q:hoa(ten[0])+' hình chữ nhật (như hình) có chiều dài '+d+' m, chiều rộng '+r+' m. '+hoa(ten[1])+' hình chữ nhật có chiều dài '+d2+' m, chiều rộng '+r2+' m. Hỏi diện tích '+(S1>S2?ten[0]+' lớn hơn '+ten[1]:ten[1]+' lớn hơn '+ten[0])+' bao nhiêu mét vuông?',a:Math.abs(S1-S2)+' m²',n:Math.abs(S1-S2),fm:z=>z+' m²',g:'Bài giải\nDiện tích '+ten[0]+' là:\n'+d+' × '+r+' = '+S1+' (m²)\nDiện tích '+ten[1]+' là:\n'+d2+' × '+r2+' = '+S2+' (m²)\nDiện tích chênh lệch là:\n'+Math.max(S1,S2)+' − '+Math.min(S1,S2)+' = '+Math.abs(S1-S2)+' (m²)\nĐáp số: '+Math.abs(S1-S2)+' m².'},hcnImg(d,r,'m'))}
  {const u=P([['m','dm','tấm vải','đề-xi-mét vuông'],['m','dm','tấm thảm','đề-xi-mét vuông'],['dm','cm','tấm bìa','xăng-ti-mét vuông'],['dm','cm','tờ giấy màu','xăng-ti-mét vuông']]),d=R(2,6),r=u[0]==='m'?R(3,9):R(12,d*10-4),S=d*10*r;
   return V({q:'Một '+u[2]+' hình chữ nhật có chiều dài '+d+' '+u[0]+', chiều rộng '+r+' '+u[1]+' (như hình). Tính diện tích '+u[2]+' đó theo đơn vị '+u[3]+'.',a:so(S)+' '+u[1]+'²',n:S,fm:z=>so(z)+' '+u[1]+'²',opts:U(so(S)+' '+u[1]+'²',[so(d*r)+' '+u[1]+'²',so(d*r*100)+' '+u[1]+'²',so((d*10+r)*2)+' '+u[1]+'²']),g:'Bài giải\nĐổi: '+d+' '+u[0]+' = '+(d*10)+' '+u[1]+'.\nDiện tích '+u[2]+' là:\n'+(d*10)+' × '+r+' = '+so(S)+' ('+u[1]+'²)\nĐáp số: '+so(S)+' '+u[1]+'².'},'@img:n01hcn:'+(d*10)+':'+r+':'+d+' '+u[0]+':'+r+' '+u[1])}
 },0.12,old18);

 /* =============== LỚP 4 – Bài 27. Hai đường thẳng vuông góc (tb4x_27_1, tb4x_27_2) =============== */
 const O27=['4 góc vuông','2 góc vuông','1 góc vuông','3 góc vuông'],O27b=['ê ke','com pa','thước đo độ dài','bút chì'];
 fix('4','tb4x_27_1',()=>{const k=R(0,6);
  if(k<=1){const L=L4(),hinh=P(['hcn','vuong']),i=R(0,3),c=cạnh(L,i),r=ke1(L,i)+' và '+ke2(L,i),tn=TENTG[hinh]+' '+L.join('');
   return V({q:'Cho '+tn+' (như hình). Cạnh '+c+' vuông góc với những cạnh nào?',a:r,opts:U(r,[doiDien(L,i),doiDien(L,i)+' và '+ke1(L,i),doiDien(L,i)+' và '+ke2(L,i)]),g:hoa(TENTG[hinh])+' có 4 góc vuông, mỗi cạnh vuông góc với hai cạnh có chung đỉnh với nó.\nCạnh '+c+' có chung đỉnh '+c[0]+' với cạnh '+ke1(L,i)+' và chung đỉnh '+c[1]+' với cạnh '+ke2(L,i)+'.\nVậy cạnh '+c+' vuông góc với '+r+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===2){const L=L4(),i=R(0,3),X=L[i],c1=X+L[(i+1)%4],c2=X+L[(i+3)%4],ch=R(0,1),hinh=P(['hcn','vuong']);
   const hoi=ch?c1:c2,r=ch?c2:c1;return V({q:'Trong '+TENTG[hinh]+' '+L.join('')+' (như hình), cạnh '+hoi+' vuông góc với cạnh nào có chung đỉnh '+X+'?',a:r,opts:U(r,[doiDien(L,ch?(i+3)%4:i),L[(i+1)%4]+L[(i+2)%4],L[(i+2)%4]+L[(i+3)%4],L[i]+L[(i+2)%4]]),g:'Góc đỉnh '+X+' của '+TENTG[hinh]+' là góc vuông, có hai cạnh là '+c1+' và '+c2+'.\nVậy cạnh '+hoi+' vuông góc với cạnh '+r+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===3){const L=L4(),hinh=P(['hcn','vuong']),i=R(0,3),j=R(0,1)?(i+1)%4:(i+2)%4,c1=cạnh(L,i),c2=j===(i+2)%4?doiDien(L,i):cạnh(L,j);
   const dung=hinh!=='hbh'&&j===(i+1)%4;return V({q:'Đúng hay sai? Trong '+TENTG[hinh]+' '+L.join('')+' (như hình), cạnh '+c1+' vuông góc với cạnh '+c2+'.',a:dung?'Đúng':'Sai',opts:DS,g:(hinh==='hbh'?'Hình bình hành '+L.join('')+' trong hình không có góc vuông nên không có hai cạnh nào vuông góc với nhau.':j===(i+1)%4?'Hai cạnh '+c1+' và '+c2+' có chung một đỉnh, tạo thành một góc vuông của '+TENTG[hinh]+'.':'Hai cạnh '+c1+' và '+c2+' là hai cạnh đối diện, không có chung đỉnh nên không tạo thành góc vuông; hai cạnh đó không vuông góc với nhau.')+'\nVậy câu trên '+(dung?'đúng':'sai')+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===4){const h=R(1,11),vg=h===3||h===9;
   return V({q:'Đồng hồ chỉ '+h+' giờ (như hình). Kim giờ và kim phút có vuông góc với nhau không?',a:vg?'Có':'Không',opts:CK,g:'Lúc '+h+' giờ, kim phút chỉ số 12, kim giờ chỉ số '+h+'.\nDùng ê ke kiểm tra: '+(vg?'góc tạo bởi hai kim là góc vuông nên hai kim vuông góc với nhau.':'góc tạo bởi hai kim không phải góc vuông nên hai kim không vuông góc với nhau.')},'@img:n02_dongho:'+h+':0',{id:'th4_dongho',v:{gio:h,phut:0}})}
  if(k===5){const L=L4(),hinh=P(['hcn','vuong']),i=R(0,3),vg=R(0,1),c2=vg?ke2(L,i):doiDien(L,i);
   return V({q:'Trong '+TENTG[hinh]+' '+L.join('')+' (như hình), cạnh '+cạnh(L,i)+' có vuông góc với cạnh '+c2+' không?',a:vg?'Có':'Không',opts:CK,g:vg?'Hai cạnh '+cạnh(L,i)+' và '+c2+' có chung đỉnh '+L[(i+1)%4]+'. Dùng ê ke kiểm tra: góc đỉnh '+L[(i+1)%4]+' là góc vuông.\nVậy cạnh '+cạnh(L,i)+' vuông góc với cạnh '+c2+'.':'Hai cạnh '+cạnh(L,i)+' và '+c2+' là hai cạnh đối diện, không có chung đỉnh nên không tạo thành góc vuông.\nVậy cạnh '+cạnh(L,i)+' không vuông góc với cạnh '+c2+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  {const t=R(0,1);return t?V({q:'Hai đường thẳng a và b vuông góc với nhau tại điểm O (như hình) tạo thành mấy góc vuông chung đỉnh O?',a:'4 góc vuông',opts:O27,g:'Hai đường thẳng vuông góc cắt nhau tại O, tạo thành 4 góc vuông có chung đỉnh O.\nVậy có 4 góc vuông.'},'@img:n03_catvg'):V({q:P(['Để kiểm tra hai đường thẳng có vuông góc với nhau hay không, ta dùng dụng cụ nào?','Muốn vẽ hai đường thẳng vuông góc, ta thường dùng thước thẳng và dụng cụ nào?']),a:'ê ke',opts:O27b,g:'Ê ke có một góc vuông. Đặt một cạnh góc vuông của ê ke trùng với một đường thẳng, nếu đường thẳng kia trùng với cạnh góc vuông còn lại thì hai đường thẳng vuông góc.\nVậy ta dùng ê ke.'},'@img:n03_catvg')}
 },0.12,g=>{const r=g();if(r&&!r.opts&&/^Cho hình chữ nhật ([A-Z])([A-Z])([A-Z])([A-Z])\./.test(r.q)){const m=r.q.match(/^Cho hình chữ nhật ([A-Z])([A-Z])([A-Z])([A-Z])\./),A=m[1],B=m[2],C=m[3],D=m[4];r.opts=[A+D+' và '+B+C,D+C,D+C+' và '+A+D,D+C+' và '+B+C]}return r});
 fix('4','tb4x_27_2',()=>{const k=R(0,5),L=L4();
  if(k<=1){const hinh=P(['hcn','vuong']),vg=true,r='4 góc vuông';
   return V({q:hoa(TENTG[hinh])+' '+L.join('')+' (như hình) có mấy góc vuông?',a:r,opts:['4 góc vuông','2 góc vuông','1 góc vuông','Không có góc vuông nào'],g:'Dùng ê ke kiểm tra lần lượt các góc đỉnh '+L.join(', ')+'.\n'+(vg?'Cả 4 góc đều là góc vuông.':'Không có góc nào là góc vuông (có 2 góc nhọn và 2 góc tù).')+'\nVậy '+TENTG[hinh]+' '+L.join('')+(vg?' có 4 góc vuông.':' không có góc vuông nào.')},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===2){const hinh=P(['hcn','vuong']),vg=true,r='4 cặp';
   return V({q:hoa(TENTG[hinh])+' '+L.join('')+' (như hình) có mấy cặp cạnh vuông góc với nhau?',a:r,opts:['4 cặp','2 cặp','1 cặp','Không có cặp nào'],g:vg?'Mỗi góc vuông cho một cặp cạnh vuông góc:\n'+[0,1,2,3].map(i=>ke1(L,i)+' và '+cạnh(L,i)).join('; ')+'.\nVậy có 4 cặp cạnh vuông góc.':'Hình bình hành '+L.join('')+' không có góc vuông nên không có cặp cạnh nào vuông góc với nhau.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===3){const hinh=P(['hcn','vuong']),i=R(0,3),X=L[i],r=X+L[(i+3)%4]+' và '+X+L[(i+1)%4];
   return V({q:'Trong '+TENTG[hinh]+' '+L.join('')+' (như hình), hai cạnh nào vuông góc với nhau tại đỉnh '+X+'?',a:r,opts:U(r,[X+L[(i+2)%4]+' và '+X+L[(i+1)%4],L[(i+1)%4]+L[(i+2)%4]+' và '+X+L[(i+1)%4],X+L[(i+3)%4]+' và '+L[(i+1)%4]+L[(i+2)%4]]),g:'Góc đỉnh '+X+' của '+TENTG[hinh]+' là góc vuông, có hai cạnh '+X+L[(i+3)%4]+' và '+X+L[(i+1)%4]+'.\nVậy '+r+' vuông góc với nhau tại '+X+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===4){const d=R(5,12),h=R(3,d-1);
   return V({q:'Trong hình bên, tam giác ABC có cạnh BC = '+d+' cm, đoạn thẳng AH = '+h+' cm vuông góc với BC tại H. Đoạn AH và cạnh BC tạo thành mấy góc vuông có đỉnh H?',a:'2 góc vuông',opts:['2 góc vuông','1 góc vuông','4 góc vuông','Không có góc vuông'],g:'AH vuông góc với BC tại H, H nằm giữa B và C nên tạo thành 2 góc vuông: góc đỉnh H; cạnh HA, HB và góc đỉnh H; cạnh HA, HC.\nVậy có 2 góc vuông.'},'@img:n04_tg:'+d+':'+h+':cm')}
  {const hinh=P(['hcn','vuong']),i=R(0,3),r=ke1(L,i)+' và '+ke2(L,i);
   return V({q:'Hình '+(hinh==='hcn'?'chữ nhật':'vuông')+' '+L.join('')+' (như hình). Kể tên các cạnh vuông góc với cạnh '+cạnh(L,i)+'.',a:r,opts:U(r,[doiDien(L,i),doiDien(L,i)+' và '+ke2(L,i),ke1(L,i)+' và '+doiDien(L,i)]),g:'Cạnh '+cạnh(L,i)+' vuông góc với hai cạnh có chung đỉnh với nó là '+ke1(L,i)+' (chung đỉnh '+L[i]+') và '+ke2(L,i)+' (chung đỉnh '+L[(i+1)%4]+').\nVậy: '+r+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
 },0.12);

 /* =============== LỚP 4 – Bài 29. Hai đường thẳng song song (tb4x_29_1, tb4x_29_2) =============== */
 fix('4','tb4x_29_1',()=>{const k=R(0,4),L=L4();
  if(k<=1){const hinh=P(['hcn','vuong']),i=R(0,3),r=doiDien(L,i);
   return V({q:'Cho '+TENTG[hinh]+' '+L.join('')+' (như hình). Cạnh '+cạnh(L,i)+' song song với cạnh nào?',a:r,opts:U(r,[ke1(L,i),ke2(L,i),L[i]+L[(i+2)%4]]),g:'Trong '+TENTG[hinh]+', hai cạnh đối diện song song với nhau.\nCạnh đối diện với cạnh '+cạnh(L,i)+' là cạnh '+r+'.\nVậy cạnh '+cạnh(L,i)+' song song với cạnh '+r+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===2){const hinh=P(['hcn','vuong']),i=R(0,3),dd=R(0,1),c2=dd?doiDien(L,i):ke2(L,i);
   return V({q:'Đúng hay sai? Trong '+TENTG[hinh]+' '+L.join('')+' (như hình), cạnh '+cạnh(L,i)+' song song với cạnh '+c2+'.',a:dd?'Đúng':'Sai',opts:DS,g:(dd?'Hai cạnh '+cạnh(L,i)+' và '+c2+' là hai cạnh đối diện của '+TENTG[hinh]+' nên chúng song song với nhau.':'Hai cạnh '+cạnh(L,i)+' và '+c2+' có chung đỉnh '+L[(i+1)%4]+' (cắt nhau tại '+L[(i+1)%4]+') nên không song song.')+'\nVậy câu trên '+(dd?'đúng':'sai')+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===3){const hinh=P(['hcn','vuong']),i=R(0,3),r=ke1(L,i)+' và '+ke2(L,i);
   return V({q:'Trong '+TENTG[hinh]+' '+L.join('')+' (như hình), những cạnh nào cắt cạnh '+cạnh(L,i)+' (không song song với cạnh '+cạnh(L,i)+')?',a:r,opts:U(r,[doiDien(L,i),doiDien(L,i)+' và '+ke1(L,i),doiDien(L,i)+' và '+ke2(L,i)]),g:'Cạnh '+cạnh(L,i)+' chỉ song song với cạnh đối diện '+doiDien(L,i)+'.\nHai cạnh còn lại có chung đỉnh với '+cạnh(L,i)+' nên cắt cạnh '+cạnh(L,i)+': '+r+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  {const t=R(0,1);return V(t?{q:'Hai đường thẳng a và b song song với nhau (như hình). Nếu kéo dài mãi về hai phía thì hai đường thẳng đó có cắt nhau không?',a:'Không bao giờ cắt nhau',opts:['Không bao giờ cắt nhau','Cắt nhau tại một điểm','Cắt nhau tại hai điểm','Tạo thành góc vuông'],g:'Hai đường thẳng song song với nhau thì không bao giờ cắt nhau dù kéo dài mãi về hai phía.'}:{q:'Đường thẳng a song song với đường thẳng b (như hình). Muốn kiểm tra hai đường thẳng song song, ta có thể dùng ê ke kiểm tra xem chúng có cùng vuông góc với một đường thẳng thứ ba không. Điều đó đúng hay sai?',a:'Đúng',opts:DS,g:'Hai đường thẳng cùng vuông góc với một đường thẳng thứ ba thì song song với nhau, nên có thể dùng ê ke để kiểm tra.\nVậy câu trên đúng.'},'@img:songsong')}
 },0.12);
 fix('4','tb4x_29_2',()=>{const k=R(0,5),L=L4(),hinh=P(['hcn','vuong']),tn=TENTG[hinh]+' '+L.join('');
  if(k<=1){const r='2 cặp: '+cạnh(L,0)+' và '+doiDien(L,0)+'; '+ke1(L,0)+' và '+ke2(L,0);
   return V({q:hoa(tn)+' (như hình) có mấy cặp cạnh song song với nhau? Kể tên.',a:r,opts:U(r,['1 cặp: '+cạnh(L,0)+' và '+doiDien(L,0),'4 cặp: '+cạnh(L,0)+' và '+ke2(L,0)+'; '+ke2(L,0)+' và '+doiDien(L,0)+'; '+doiDien(L,0)+' và '+ke1(L,0)+'; '+ke1(L,0)+' và '+cạnh(L,0),'2 cặp: '+cạnh(L,0)+' và '+ke2(L,0)+'; '+ke1(L,0)+' và '+doiDien(L,0)]),g:'Trong '+TENTG[hinh]+', mỗi cạnh song song với cạnh đối diện với nó.\n'+hoa(TENTG[hinh])+' có 2 cặp cạnh đối diện nên có 2 cặp cạnh song song: '+cạnh(L,0)+' và '+doiDien(L,0)+'; '+ke1(L,0)+' và '+ke2(L,0)+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===2){const i=R(0,3),a=R(3,20),b=hinh==='hcn'||hinh==='hbh'?R(2,a-1):a,ca=i%2===0?a:b;
   const q=hoa(tn)+' (như hình) có '+(hinh==='vuong'||hinh==='thoi'?'cạnh '+cạnh(L,0)+' = '+a+' cm':cạnh(L,0)+' = '+a+' cm, '+cạnh(L,1)+' = '+b+' cm')+'. Cạnh song song với cạnh '+cạnh(L,i)+' dài bao nhiêu xăng-ti-mét?';
   const kh=i%2===0?b:a;return V({q,a:ca+' cm',n:ca,fm:z=>z+' cm',opts:U(ca+' cm',[(kh!==ca?kh:ca+1)+' cm',(a+b)+' cm',(2*ca)+' cm',(ca+2)+' cm',(2*(a+b))+' cm',(ca+1)+' cm']),g:'Cạnh song song với cạnh '+cạnh(L,i)+' là cạnh đối diện '+doiDien(L,i)+'.\n'+(hinh==='vuong'||hinh==='thoi'?hoa(TENTG[hinh])+' có bốn cạnh bằng nhau':'Trong '+TENTG[hinh]+', hai cạnh đối diện bằng nhau')+' nên '+doiDien(L,i)+' = '+ca+' cm.\nĐáp số: '+ca+' cm.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===3){const i=R(0,3);if(hinh==='hbh'||hinh==='thoi')return null;const r=doiDien(L,i)+' song song; '+ke1(L,i)+' và '+ke2(L,i)+' vuông góc';
   return V({q:'Trong '+tn+' (như hình), cạnh nào song song và những cạnh nào vuông góc với cạnh '+cạnh(L,i)+'?',a:r,opts:U(r,[ke1(L,i)+' song song; '+doiDien(L,i)+' và '+ke2(L,i)+' vuông góc',ke2(L,i)+' song song; '+ke1(L,i)+' và '+doiDien(L,i)+' vuông góc',doiDien(L,i)+' vuông góc; '+ke1(L,i)+' và '+ke2(L,i)+' song song']),g:'Cạnh đối diện '+doiDien(L,i)+' song song với cạnh '+cạnh(L,i)+'.\nHai cạnh có chung đỉnh với '+cạnh(L,i)+' là '+ke1(L,i)+' và '+ke2(L,i)+', mỗi cạnh tạo với '+cạnh(L,i)+' một góc vuông nên vuông góc với '+cạnh(L,i)+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===4){const i=R(0,3),r=cạnh(L,i)+' và '+doiDien(L,i);
   return V({q:'Trong '+tn+' (như hình), cặp cạnh nào dưới đây song song với nhau?',a:r,opts:U(r,SH([cạnh(L,i)+' và '+ke2(L,i),ke1(L,i)+' và '+cạnh(L,i),doiDien(L,i)+' và '+ke2(L,i),ke1(L,i)+' và '+doiDien(L,i)])),g:'Trong '+TENTG[hinh]+', hai cạnh đối diện thì song song với nhau.\nCạnh '+cạnh(L,i)+' và cạnh '+doiDien(L,i)+' là hai cạnh đối diện.\nVậy cặp cạnh song song là '+r+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  {const i=R(0,3),dd=R(0,1),c2=dd?doiDien(L,i):ke1(L,i);
   return V({q:'Đúng hay sai? Trong '+tn+' (như hình), cạnh '+cạnh(L,i)+' và cạnh '+c2+' là hai cạnh song song.',a:dd?'Đúng':'Sai',opts:DS,g:(dd?'Hai cạnh đối diện của '+TENTG[hinh]+' song song với nhau.':'Hai cạnh '+cạnh(L,i)+' và '+c2+' cắt nhau tại đỉnh '+L[i]+' nên không song song.')+'\nVậy câu trên '+(dd?'đúng':'sai')+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
 },0.1,g=>{const r=g();if(!r||r.opts)return r;const m=String(r.q).match(/^Hình (chữ nhật|vuông) ([A-Z])([A-Z])([A-Z])([A-Z]) có mấy cặp cạnh song song/);if(!m)return r;
  const L=m.slice(2,6),c=cạnh(L,0),dd=doiDien(L,0),k1=ke1(L,0),k2=ke2(L,0),ra='2 cặp: '+c+' và '+dd+'; '+k1+' và '+k2;if(String(r.a)!==ra)return r;
  r.opts=[ra,'1 cặp: '+c+' và '+dd,'4 cặp: '+c+' và '+k2+'; '+k2+' và '+dd+'; '+dd+' và '+k1+'; '+k1+' và '+c,'2 cặp: '+c+' và '+k2+'; '+k1+' và '+dd];
  if(!r.img){const code='@img:n03_tg:'+(m[1]==='vuông'?'vuong':'hcn')+':'+L.join(':'),im=IM(code);if(im){r.img=im;r.imgId=code}}return r});

 /* =============== LỚP 4 – Bài 31. Hình bình hành, hình thoi (tb4x_31_1) =============== */
 const TCH={hbh:[['Hai cặp cạnh đối diện song song',1],['Hai cạnh đối diện bằng nhau',1],['Bốn góc đều là góc vuông',0],['Chỉ có một cặp cạnh song song',0],['Không có cạnh nào song song',0]],thoi:[['Bốn cạnh bằng nhau',1],['Hai cặp cạnh đối diện song song',1],['Bốn góc đều là góc vuông',0],['Chỉ có hai cạnh bằng nhau',0],['Chỉ có một cặp cạnh song song',0]]};
 const MH4={hbh:'hình bình hành',hbh2:'hình bình hành',thoi:'hình thoi',thoi2:'hình thoi',hcn:'hình chữ nhật',vuong:'hình vuông',thang:'hình chỉ có một cặp cạnh song song (không phải hình bình hành)',thang2:'hình chỉ có một cặp cạnh song song (không phải hình bình hành)',tugiac:'tứ giác'};
 fix('4','tb4x_31_1',()=>{const k=R(0,6),L=L4();
  if(k<=1){const hinh=P(['hbh','thoi']),a=R(3,25),b=hinh==='hbh'?R(2,a-1):a,j=hinh==='hbh'?R(2,3):R(1,3),r=j%2===0?a:b;
   return V({q:hoa(TENTG[hinh])+' '+L.join('')+' (như hình) có '+(hinh==='thoi'?'cạnh '+cạnh(L,0)+' = '+a+' cm':cạnh(L,0)+' = '+a+' cm, '+cạnh(L,1)+' = '+b+' cm')+'. Tính độ dài cạnh '+cạnh(L,j)+'.',a:r+' cm',n:r,fm:z=>z+' cm',g:(hinh==='thoi'?'Hình thoi có bốn cạnh bằng nhau nên '+cạnh(L,j)+' = '+cạnh(L,0)+' = '+a+' cm.':'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau.\n'+(j===2?'Cạnh '+cạnh(L,2)+' đối diện với cạnh '+cạnh(L,0)+' nên '+cạnh(L,2)+' = '+a+' cm.':j===3?'Cạnh '+cạnh(L,3)+' đối diện với cạnh '+cạnh(L,1)+' nên '+cạnh(L,3)+' = '+b+' cm.':'Cạnh '+cạnh(L,1)+' = '+b+' cm (đề bài cho).'))+'\nĐáp số: '+r+' cm.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k<=3){const hinh=P(['hbh','thoi']),s=P(TCH[hinh]);
   return V({q:'Đúng hay sai? '+hoa(TENTG[hinh])+' '+L.join('')+' (như hình) có đặc điểm: '+s[0].toLowerCase()+'.',a:s[1]?'Đúng':'Sai',opts:DS,g:(hinh==='thoi'?'Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau; hình thoi trong hình không có góc vuông.':'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau; hình bình hành trong hình không có góc vuông.')+'\nVậy câu trên '+(s[1]?'đúng':'sai')+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  if(k===4){const t=P(['hbh','thoi']),pool=t==='hbh'?['thang','thang2','tugiac']:['hbh','hbh2','hcn','thang','thang2','tugiac'],kh=SH(pool).slice(0,3),dung=P(t==='hbh'?['hbh','hbh2']:['thoi','thoi2']),ds=SH([dung,...kh]),i=ds.indexOf(dung),C='ABCD';
   return V({q:'Trong các hình A, B, C, D dưới đây, hình nào là '+TENTG[t]+'?',a:'Hình '+C[i],opts:['Hình A','Hình B','Hình C','Hình D'],g:ds.map((x,j)=>'Hình '+C[j]+' là '+MH4[x]).join('; ')+'.\nVậy '+TENTG[t]+' là hình '+C[i]+'.'},'@img:th4_hinhluoi:'+ds.join(','))}
  if(k===5){const hinh=P(['hbh','thoi']),i=R(0,3),r=doiDien(L,i);
   return V({q:'Trong '+TENTG[hinh]+' '+L.join('')+' (như hình), cạnh '+cạnh(L,i)+' song song với cạnh nào?',a:r,opts:U(r,[ke1(L,i),ke2(L,i),L[i]+L[(i+2)%4]]),g:hoa(TENTG[hinh])+' có hai cặp cạnh đối diện song song.\nCạnh đối diện với '+cạnh(L,i)+' là '+r+'.\nVậy cạnh '+cạnh(L,i)+' song song với cạnh '+r+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
  {const hinh=P(['hbh','thoi']),r=hinh==='thoi'?'Hai cặp cạnh đối diện song song và bốn cạnh bằng nhau':'Hai cặp cạnh đối diện song song và bằng nhau';
   return V({q:hoa(TENTG[hinh])+' '+L.join('')+' (như hình) có đặc điểm gì?',a:r,opts:hinh==='thoi'?[r,'Chỉ có hai cạnh bằng nhau','Bốn góc vuông','Chỉ có một cặp cạnh song song']:[r,'Hai cặp cạnh đối diện song song và bốn cạnh bằng nhau','Bốn góc vuông','Chỉ có một cặp cạnh song song'],g:'Quan sát và dùng thước kiểm tra '+TENTG[hinh]+' '+L.join('')+'.\nVậy '+TENTG[hinh]+' có đặc điểm: '+r.toLowerCase()+'.'},'@img:n03_tg:'+hinh+':'+L.join(':'))}
 },0.12);

 /* =============== LỚP 4 – Bài 53. Khái niệm phân số (tb4x_53_1) =============== */
 const psNhieu=(a,b)=>U(a+'/'+b,SH([b+'/'+a,a+'/'+(b+1),(a+1)+'/'+b,a+'/'+(b-1),(b-a)+'/'+b].filter(x=>!/\/0$|^0\/|\/1$/.test(x))).concat([(a+1)+'/'+(b+1),a+'/'+(b+2),(a+2)+'/'+(b+3)]));
 fix('4','tb4x_53_1',()=>{const k=R(0,6),b=R(2,12),a=R(1,b-1);
  if(k===0){const r=docPS(a,b),o=U(r,SH([b>a&&b<=12&&a>=2?docPS(b,a):null,docPS(a,b===12?11:b+1),a>1?docPS(a-1,b):null,a+1<b?docPS(a+1,b):null,docPS(a,b-1>a?b-1:b+1)]).filter(x=>x&&x!==r));
   if(o.length<4)return null;return V({q:'Phân số '+a+'/'+b+' đọc là:',a:r,opts:o,g:'Đọc phân số: đọc tử số, rồi đọc "phần", rồi đọc mẫu số'+(b===4?' (mẫu số 4 đọc là "tư")':'')+'.\nPhân số '+a+'/'+b+' đọc là: '+r+'.'})}
  if(k===1){return V({q:'Phân số "'+docPS(a,b)+'" viết là:',a:a+'/'+b,opts:psNhieu(a,b),g:'Tử số là '+a+' (viết trên gạch ngang), mẫu số là '+b+' (viết dưới gạch ngang).\nVậy phân số viết là '+a+'/'+b+'.'})}
  if(k===2){const t=R(0,1);return V({q:'Phân số '+a+'/'+b+' có '+(t?'tử số':'mẫu số')+' là bao nhiêu?',a:String(t?a:b),n:t?a:b,g:'Trong phân số '+a+'/'+b+': tử số là số viết trên gạch ngang ('+a+'), mẫu số là số viết dưới gạch ngang ('+b+').\nVậy '+(t?'tử số':'mẫu số')+' là '+(t?a:b)+'.'})}
  if(k===3){const kieu=P(['tron','bang','hcn']),bb=kieu==='hcn'?P([4,6,8,10,12]):b,aa=R(1,bb-1),chua=R(0,1),r=(chua?bb-aa:aa)+'/'+bb,ten=kieu==='tron'?'hình tròn':kieu==='bang'?'băng giấy':'hình chữ nhật';
   return V({q:'Viết phân số chỉ phần '+(chua?'chưa tô màu':'đã tô màu')+' của '+ten+' (như hình).',a:r,opts:U(r,[(chua?aa:bb-aa)+'/'+bb,(chua?bb-aa:aa)+'/'+(bb+1),bb+'/'+(chua?bb-aa:aa),aa+'/'+(bb-aa)]),g:hoa(ten)+' được chia thành '+bb+' phần bằng nhau → mẫu số là '+bb+'.\n'+(chua?'Chưa tô màu '+(bb-aa):'Đã tô màu '+aa)+' phần → tử số là '+(chua?bb-aa:aa)+'.\nVậy phân số là '+r+'.'},'@img:th4_ps:'+kieu+':'+bb+':'+aa,{id:'th4_ps',v:{tu:aa,mau:bb,kieu:2}})}
  if(k===4){return V({q:'Phân số có tử số là '+a+', mẫu số là '+b+' được viết là:',a:a+'/'+b,opts:psNhieu(a,b),g:'Viết tử số '+a+' ở trên gạch ngang, mẫu số '+b+' ở dưới gạch ngang.\nVậy phân số là '+a+'/'+b+'.'})}
  if(k===5){const kieu=P(['tron','bang']);return V({q:'Hình bên được chia thành mấy phần bằng nhau và đã tô màu mấy phần? Viết phân số chỉ phần đã tô màu.',a:a+'/'+b,opts:psNhieu(a,b),g:'Hình được chia thành '+b+' phần bằng nhau, đã tô màu '+a+' phần.\nVậy phân số chỉ phần đã tô màu là '+a+'/'+b+'.'},'@img:th4_ps:'+kieu+':'+b+':'+a,{id:'th4_ps',v:{tu:a,mau:b,kieu:2}})}
  {const ten=P(TEN),vat=P([['cái bánh','cái'],['quả cam','quả'],['thanh sô-cô-la','phần']]);return V({q:'Một '+vat[0]+' được chia thành '+b+' phần bằng nhau. '+ten+' ăn '+a+' phần. Viết phân số chỉ phần '+vat[0]+' '+ten+' đã ăn.',a:a+'/'+b,opts:psNhieu(a,b),g:hoa(vat[0])+' chia thành '+b+' phần bằng nhau → mẫu số '+b+'.\n'+ten+' ăn '+a+' phần → tử số '+a+'.\nVậy '+ten+' đã ăn '+a+'/'+b+' '+vat[0]+'.'})}
 },0.12,g=>{const r=g();if(!r||r.opts||r.n!=null)return r;const q=String(r.q);let m;
  if((m=q.match(/^Phân số (\d+)\/(\d+) đọc là gì\?$/))){const a=+m[1],b=+m[2];const o=U(r.a,[docPS(a,b<12?b+1:b-1),a>=2&&b<=12?docPS(b,a):null,a+1<=12?docPS(a+1,b):null,b-1>=2?docPS(a,b-1):null,a>1?docPS(a-1,b):null,b+2<=12?docPS(a,b+2):null].filter(Boolean));if(o.length===4)r.opts=o}
  else if((m=q.match(/^Viết phân số: .*\.$/))){const [a,b]=String(r.a).split('/').map(Number);r.opts=psNhieu(a,b)}
  else if((m=q.match(/^Phân số (\d+)\/(\d+) có tử số/))){const a=+m[1],b=+m[2];r.opts=['Tử số '+a+', mẫu số '+b,'Tử số '+b+', mẫu số '+a,'Tử số '+a+', mẫu số '+(b+1),'Tử số '+(a+1)+', mẫu số '+b]}return r});

 /* =============== LỚP 4 – Bài 54. Phân số và phép chia số tự nhiên (tb4x_54_2) =============== */
 const CT54=[['cái bánh','bạn','chia đều cho','cái bánh','cái bánh'],['lít sữa','bình','rót đều vào','lít sữa','lít'],['ki-lô-gam gạo','túi','chia đều vào','ki-lô-gam gạo','kg'],['quả dưa hấu','nhóm','chia đều cho','quả dưa hấu','quả dưa hấu'],['lít nước cam','cốc','rót đều vào','lít nước cam','lít'],['ki-lô-gam đường','gói','chia đều vào','ki-lô-gam đường','kg'],['tấm bánh','em bé','chia đều cho','tấm bánh','tấm bánh'],['mét dây','đoạn','cắt','mét','m'],['mét vải','bộ quần áo','may','mét vải','m']];
 const nh54=(a,b,u)=>U(a+'/'+b+' '+u,[b+'/'+a+' '+u,(a>b?a-b:b-a)+'/'+b+' '+u,a+'/'+(a+b)+' '+u,(a+1)+'/'+b+' '+u]);
 const de54=(c,a,b,ten)=>c[2]==='cắt'?ten+' có '+a+' mét dây, cắt thành '+b+' đoạn dài bằng nhau. Hỏi mỗi đoạn dài bao nhiêu mét?':c[2]==='may'?'Có '+a+' mét vải, may được '+b+' bộ quần áo như nhau. Hỏi may mỗi bộ quần áo hết bao nhiêu mét vải?':'Có '+a+' '+c[0]+' '+c[2]+' '+b+' '+c[1]+'. Hỏi mỗi '+c[1]+' được bao nhiêu '+c[3]+'?';
 fix('4','tb4x_54_2',()=>{const k=R(0,5),b=R(2,12),a=R(1,24);if(a%b===0)return null;
  if(k<=2){const c=P(CT54);if(c[2]==='may'&&a<=b)return null;const ten=P(TEN),dv=c[4],mo=c[2]==='cắt'?'Mỗi đoạn dài là':c[2]==='may'?'May mỗi bộ quần áo hết là':'Mỗi '+c[1]+' được là';
   return V({q:de54(c,a,b,ten)+' (Viết kết quả dưới dạng phân số.)',a:a+'/'+b+' '+dv,opts:nh54(a,b,dv),g:'Bài giải\nThương của phép chia số tự nhiên cho số tự nhiên (khác 0) có thể viết thành một phân số: tử số là số bị chia, mẫu số là số chia.\n'+mo+':\n'+a+' : '+b+' = '+a+'/'+b+' ('+dv+')\nĐáp số: '+a+'/'+b+' '+dv+'.'})}
  if(k===3){const t=R(0,1);return t?V({q:'Viết thương của phép chia '+a+' : '+b+' dưới dạng phân số.',a:a+'/'+b,opts:U(a+'/'+b,[b+'/'+a,a+'/'+(a+b),(a+1)+'/'+b]),g:'Thương của phép chia số tự nhiên cho số tự nhiên (khác 0) viết thành phân số có tử số là số bị chia, mẫu số là số chia.\n'+a+' : '+b+' = '+a+'/'+b+'.'}):V({q:'Phân số '+a+'/'+b+' là thương của phép chia nào?',a:a+' : '+b,opts:[a+' : '+b,b+' : '+a,a+' × '+b,a+' + '+b],g:'Phân số '+a+'/'+b+' có tử số '+a+' là số bị chia, mẫu số '+b+' là số chia.\nVậy '+a+'/'+b+' = '+a+' : '+b+'.'})}
  if(k===4){const n=R(2,99);return V({q:'Viết số tự nhiên '+n+' dưới dạng phân số có mẫu số là 1.',a:n+'/1',opts:[n+'/1','1/'+n,n+'/'+n,(n+1)+'/1'],g:'Mọi số tự nhiên đều viết được thành phân số có tử số là số đó, mẫu số là 1.\n'+n+' = '+n+' : 1 = '+n+'/1.'})}
  {const c=P(CT54.slice(0,7)),lon=a>b,dv=c[3];
   return V({q:'Có '+a+' '+c[0]+' '+c[2]+' '+b+' '+c[1]+'. Mỗi '+c[1]+' được nhiều hơn hay ít hơn 1 '+dv+'?',a:(lon?'Nhiều hơn 1 ':'Ít hơn 1 ')+dv,opts:['Nhiều hơn 1 '+dv,'Ít hơn 1 '+dv,'Đúng bằng 1 '+dv],g:'Mỗi '+c[1]+' được '+a+' : '+b+' = '+a+'/'+b+' '+c[4]+'.\nPhân số '+a+'/'+b+' có tử số '+(lon?'lớn':'bé')+' hơn mẫu số nên '+a+'/'+b+(lon?' > 1':' < 1')+'.\nVậy mỗi '+c[1]+' được '+(lon?'nhiều':'ít')+' hơn 1 '+dv+'.'})}
 },0.1);

 /* =============== LỚP 4 – Bài 56. Rút gọn phân số – phân số tối giản (tb4x_56_2) =============== */
 const mkTG=()=>{for(let t=0;t<30;t++){const b=R(2,20),a=R(1,b-1);if(gcd(a,b)===1)return [a,b]}return [3,7]};
 const mkKTG=()=>{const f=P([2,2,3,3,5,7]),b=R(2,Math.floor(30/f)),a=R(1,b-1);return [a*f,b*f]};
 fix('4','tb4x_56_2',()=>{const k=R(0,5);
  if(k<=1){const ng=k===1,r=ng?mkKTG():mkTG(),L=[r.join('/')];for(let t=0;t<40&&L.length<4;t++){const x=(ng?mkTG():mkKTG()).join('/');if(!L.includes(x))L.push(x)}if(L.length<4)return null;const ds=SH(L);
   return V({q:'Trong các phân số '+ds.join('; ')+', phân số nào '+(ng?'chưa phải là phân số tối giản':'là phân số tối giản')+'?',a:r.join('/'),opts:ds,g:'Phân số tối giản là phân số có tử số và mẫu số không cùng chia hết cho số tự nhiên nào lớn hơn 1.\n'+ds.map(x=>{const [p,q]=x.split('/').map(Number),d=gcd(p,q);return x+(d>1?': '+p+' và '+q+' cùng chia hết cho '+d+' → chưa tối giản':': tối giản')}).join('\n')+'\nVậy phân số cần chọn là '+r.join('/')+'.'})}
  if(k===2){const tg=R(0,1),[a,b]=tg?mkTG():mkKTG(),d=gcd(a,b);
   return V({q:'Phân số '+a+'/'+b+' đã là phân số tối giản chưa?',a:tg?'Đã tối giản':'Chưa tối giản',opts:['Đã tối giản','Chưa tối giản'],g:tg?'Tử số '+a+' và mẫu số '+b+' không cùng chia hết cho số tự nhiên nào lớn hơn 1.\nVậy '+a+'/'+b+' là phân số tối giản.':'Tử số '+a+' và mẫu số '+b+' cùng chia hết cho '+d+'.\nVậy '+a+'/'+b+' chưa tối giản ('+a+'/'+b+' = '+(a/d)+'/'+(b/d)+').'})}
  if(k===3){const [x,y]=mkTG(),f=P([2,3,4,5,6]),a=x*f,b=y*f;if(b>99)return null;const r=x+'/'+y,sp=[2,3,5].find(p=>f%p===0&&p<f);const mid=sp?(a/sp)+'/'+(b/sp):null;
   return V({q:'Rút gọn phân số '+a+'/'+b+' để được phân số tối giản.',a:r,opts:U(r,[mid,y+'/'+x,(x+1)+'/'+y,x+'/'+(y+1)]),g:'Tử số '+a+' và mẫu số '+b+' cùng chia hết cho '+f+'.\n'+a+'/'+b+' = ('+a+' : '+f+')/('+b+' : '+f+') = '+r+'.\nPhân số '+r+' không rút gọn được nữa nên là phân số tối giản.'})}
  if(k===4){const t=P(TEN),[a,b]=R(0,1)?mkTG():mkKTG(),tg=gcd(a,b)===1,noi=R(0,1);const dung=noi?tg:!tg;
   return V({q:'Bạn '+t+' nói: "Phân số '+a+'/'+b+(noi?' là':' không phải là')+' phân số tối giản." Bạn '+t+' nói đúng hay sai?',a:dung?'Đúng':'Sai',opts:DS,g:(tg?a+' và '+b+' không cùng chia hết cho số nào lớn hơn 1 nên '+a+'/'+b+' là phân số tối giản.':a+' và '+b+' cùng chia hết cho '+gcd(a,b)+' nên '+a+'/'+b+' chưa tối giản.')+'\nVậy bạn '+t+' nói '+(dung?'đúng':'sai')+'.'})}
  {const L=[];for(let t=0;t<40&&L.length<5;t++){const x=(R(0,1)?mkTG():mkKTG()).join('/');if(!L.includes(x))L.push(x)}const c=L.filter(x=>{const [p,q]=x.split('/').map(Number);return gcd(p,q)===1}).length;
   return V({q:'Trong các phân số '+L.join('; ')+', có bao nhiêu phân số tối giản?',a:c+' phân số',n:c,fm:z=>z+' phân số',opts:U(c+' phân số',SH([0,1,2,3,4,5].filter(z=>z!==c).map(z=>z+' phân số'))),g:L.map(x=>{const [p,q]=x.split('/').map(Number),d=gcd(p,q);return x+(d>1?': chưa tối giản (cùng chia hết cho '+d+')':': tối giản')}).join('\n')+'\nVậy có '+c+' phân số tối giản.'})}
 },0.08);

 /* ============================== LỚP 5 ============================== */
 const DTI={'km²':0,'ha':1,'m²':3,'dm²':4,'cm²':5,'mm²':6},TTI={'m³':0,'dm³':1,'cm³':2};
 /* đơn vị diện tích (bảng SGK KNTT 5): km², ha, m², dm², cm², mm²; hệ số so với m² */
 const DT5=[['km²',1e6],['ha',1e4],['m²',1],['dm²',1e-2],['cm²',1e-4],['mm²',1e-6]];
 const TDT={'km²':'ki-lô-mét vuông','ha':'héc-ta','m²':'mét vuông','dm²':'đề-xi-mét vuông','cm²':'xăng-ti-mét vuông','mm²':'mi-li-mét vuông'};
 const he=(u1,u2,B)=>{const a=B.find(x=>x[0]===u1)[1],b=B.find(x=>x[0]===u2)[1];return a/b};
 const nhan=(x,h)=>Math.round(x*h*1e6)/1e6;
 const doiG=(x,u1,u2,B)=>{const h=he(u1,u2,B);return h>=1?'Ta có 1 '+u1+' = '+tp(h)+' '+u2+'.\nNên '+tp(x)+' '+u1+' = '+tp(x)+' × '+tp(h)+' '+u2+' = '+tp(nhan(x,h))+' '+u2+'.':'Ta có 1 '+u2+' = '+tp(1/h)+' '+u1+'.\nNên '+tp(x)+' '+u1+' = '+tp(x)+' : '+tp(1/h)+' '+u2+' = '+tp(nhan(x,h))+' '+u2+'.'};
 const nhD=(r,fmz)=>{const c=[r*10,r/10,r*100,r/100,r*1000,r/1000].filter(z=>z!==r&&z>0&&z<1e10);return U(fmz(r),SH(c).map(z=>fmz(Math.round(z*1e6)/1e6)))};

 const old1=g=>{const r=g();if(!r||r.opts||typeof r.n!=='number'||!/^1 [^ ]+ bằng bao nhiêu/.test(String(r.q)))return r;const fm=r.fm||(z=>so(z)),dv=String(fm(r.n)).replace(/^[\d\s.,]+/,'').trim(),x=r.n,fz=z=>tp(z)+(dv?' '+dv:'');
  const c=[x*10,x/10,x*100,x/100,x*1000].filter(z=>z>0&&z!==x).map(z=>fz(Math.round(z*1e6)/1e6));r.a=fz(x);r.opts=U(r.a,c);const X=String(r.q).match(/^1 ([^ ]+) bằng/)[1];r.g='Theo bảng đơn vị đo: 1 '+X+' = '+r.a+'.\nVậy 1 '+X+' bằng '+r.a+'.';return r};
 /* =============== LỚP 5 – Ki-lô-mét vuông. Héc-ta (km2_5) =============== */
 fix('5','km2_5',()=>{const k=R(0,7);
  const one=(x,u1,u2,q)=>{const r=nhan(x,he(u1,u2,DT5)),fz=z=>tp(z)+' '+u2;return V({q,a:fz(r),n:r,fm:fz,opts:nhD(r,fz),g:doiG(x,u1,u2,DT5)+'\nVậy '+tp(x)+' '+u1+' = '+fz(r)+'.'},'@img:th5_bangdv:dt:'+u1+':'+u2,Number.isInteger(x)&&x<1000?{id:'th5_doidv',v:{loai:2,so:x,tu:DTI[u1],den:DTI[u2]}}:null)};
  if(k===0){const x=P([R(2,99),R(2,9)+P([0.5,0.25,0.75,0.2])]);return one(x,'km²','ha','Viết số thích hợp: '+tp(x)+' km² = ? ha')}
  if(k===1){const x=P([R(2,60),R(1,9)+P([0.5,0.2,0.25]),P([0.5,0.1,0.25,0.8])]);return one(x,'ha','m²','Viết số thích hợp: '+tp(x)+' ha = ? m²')}
  if(k===2){const x=P([R(2,9)*10000,R(11,99)*1000,R(1,9)*1000]);return one(x,'m²','ha','Viết số thích hợp: '+so(x)+' m² = ? ha')}
  if(k===3){const x=P([R(2,9)*100,R(11,99)*10,R(1,9)*10,R(101,999)]);return one(x,'ha','km²','Viết số thích hợp: '+so(x)+' ha = ? km²')}
  if(k===4){const a=R(1,9),b=R(1,99),r=a*100+b;return V({q:'Viết số thích hợp: '+a+' km² '+b+' ha = ? ha',a:so(r)+' ha',n:r,fm:z=>so(z)+' ha',g:'1 km² = 100 ha nên '+a+' km² = '+(a*100)+' ha.\n'+a+' km² '+b+' ha = '+(a*100)+' ha + '+b+' ha = '+so(r)+' ha.'},'@img:th5_bangdv:dt:km²:ha')}
  if(k===5){const C=P([['Một hồ nước','hồ nước'],['Một khu rừng phòng hộ','khu rừng'],['Một cánh đồng lúa','cánh đồng'],['Một trang trại','trang trại'],['Một công viên','công viên'],['Một khu bảo tồn','khu bảo tồn']]),x=P([R(2,90),R(1,9)+0.5]),u=P([['ha','m²'],['km²','ha']]);
   if(u[0]==='km²'&&x>20)return null;return one(x,u[0],u[1],C[0]+' có diện tích '+tp(x)+' '+u[0]+'. Hỏi diện tích '+C[1]+' đó bằng bao nhiêu '+TDT[u[1]]+'?')}
  if(k===6){const a=R(1,9),b=a*100+P([-1,1])*R(10,90),C=P([['khu rừng A','khu rừng B'],['xã Đông','xã Tây'],['cánh đồng thứ nhất','cánh đồng thứ hai']]),h=Math.abs(a*100-b);
   return V({q:'Diện tích '+C[0]+' là '+a+' km², diện tích '+C[1]+' là '+b+' ha. Hỏi diện tích nơi nào lớn hơn và lớn hơn bao nhiêu héc-ta?',a:hoa(a*100>b?C[0]:C[1])+' lớn hơn '+h+' ha',n:h,fm:z=>hoa(a*100>b?C[0]:C[1])+' lớn hơn '+z+' ha',g:'Đổi: '+a+' km² = '+(a*100)+' ha.\nVì '+Math.max(a*100,b)+' ha > '+Math.min(a*100,b)+' ha nên '+(a*100>b?C[0]:C[1])+' lớn hơn.\n'+Math.max(a*100,b)+' − '+Math.min(a*100,b)+' = '+h+' (ha)\nĐáp số: '+(a*100>b?C[0]:C[1])+' lớn hơn '+h+' ha.'},'@img:th5_bangdv:dt:km²:ha')}
  {const u=P([['km²','ha'],['ha','m²'],['km²','m²']]),x=u[0]==='km²'&&u[1]==='m²'?R(1,5):R(2,40),h=he(u[0],u[1],DT5),d=R(0,1),y=d?x*h:x*h*P([10,0.1]);
   return V({q:'Đúng hay sai? '+x+' '+u[0]+' = '+tp(y)+' '+u[1]+'.',a:d?'Đúng':'Sai',opts:DS,g:'1 '+u[0]+' = '+tp(h)+' '+u[1]+' nên '+x+' '+u[0]+' = '+tp(x*h)+' '+u[1]+'.\nVậy câu trên '+(d?'đúng':'sai')+'.'},'@img:th5_bangdv:dt:'+u[0]+':'+u[1])}
 },0.1,old1);

 /* =============== LỚP 5 – Các đơn vị đo diện tích (dvdt5) =============== */
 fix('5','dvdt5',()=>{const k=R(0,6),U5=['m²','dm²','cm²','mm²'];
  if(k<=1){const i=R(0,2),j=R(i+1,Math.min(3,i+2)),u1=U5[i],u2=U5[j],x=P([R(2,99),R(2,9)+P([0.5,0.25,0.05,0.7])]),r=nhan(x,he(u1,u2,DT5)),fz=z=>tp(z)+' '+u2;
   return V({q:'Viết số thích hợp: '+tp(x)+' '+u1+' = ? '+u2,a:fz(r),n:r,fm:fz,opts:nhD(r,fz),g:doiG(x,u1,u2,DT5)},'@img:th5_bangdv:dt:'+u1+':'+u2,Number.isInteger(x)?{id:'th5_doidv',v:{loai:2,so:x,tu:DTI[u1],den:DTI[u2]}}:null)}
  if(k===2){const i=R(1,3),u1=U5[i],u2=U5[i-1],x=P([R(1,9)*100,R(11,99)*10,R(101,999),R(1,9)*10]),r=nhan(x,he(u1,u2,DT5)),fz=z=>tp(z)+' '+u2;
   return V({q:(Number.isInteger(r)?'Viết số thích hợp: ':'Viết số thập phân thích hợp: ')+so(x)+' '+u1+' = ? '+u2,a:fz(r),n:r,fm:fz,opts:nhD(r,fz),g:doiG(x,u1,u2,DT5)},'@img:th5_bangdv:dt:'+u1+':'+u2,{id:'th5_doidv',v:{loai:2,so:x,tu:DTI[u1],den:DTI[u2]}})}
  if(k===3){const i=R(0,2),u1=U5[i],u2=U5[i+1],a=R(1,20),b=R(1,99),r=a*100+b;
   return V({q:'Viết số thích hợp: '+a+' '+u1+' '+b+' '+u2+' = ? '+u2,a:so(r)+' '+u2,n:r,fm:z=>so(z)+' '+u2,opts:U(so(r)+' '+u2,[so(a*10+b)+' '+u2,so(a*1000+b)+' '+u2,so(a*100+b*10)+' '+u2]),g:'1 '+u1+' = 100 '+u2+' nên '+a+' '+u1+' = '+so(a*100)+' '+u2+'.\n'+a+' '+u1+' '+b+' '+u2+' = '+so(a*100)+' '+u2+' + '+b+' '+u2+' = '+so(r)+' '+u2+'.'},'@img:th5_bangdv:dt:'+u1+':'+u2)}
  if(k===4){const i=R(0,2),u1=U5[i],u2=U5[i+1],a=R(1,20),b=R(1,99),r=a*100+b,t=R(0,2),y=t===0?r:t===1?r+P([-1,1])*R(1,9)*10:a*10+b,ss=r>y?'>':r<y?'<':'=';
   return V({q:'Điền dấu >, <, = thích hợp: '+a+' '+u1+' '+b+' '+u2+' … '+so(y)+' '+u2,a:ss,opts:['>','<','='],g:'Đổi: '+a+' '+u1+' '+b+' '+u2+' = '+so(r)+' '+u2+'.\nSo sánh: '+so(r)+' '+u2+' '+ss+' '+so(y)+' '+u2+'.\nVậy điền dấu '+ss+'.'},'@img:th5_bangdv:dt:'+u1+':'+u2)}
  if(k===5){const C=P([['Một mảnh vườn','m²','dm²',20,99],['Mặt bàn','dm²','cm²',40,99],['Một con tem','cm²','mm²',2,9],['Sàn phòng học','m²','dm²',40,80],['Một tấm kính','dm²','cm²',2,9],['Bìa quyển sách','dm²','cm²',2,9]]),x=R(C[3],C[4])+P([0,0.5,0.25,0.4,0.75]),r=nhan(x,100),fz=z=>tp(z)+' '+C[2];
   return V({q:C[0]+' có diện tích '+tp(x)+' '+C[1]+'. Hỏi diện tích đó bằng bao nhiêu '+TDT[C[2]]+'?',a:fz(r),n:r,fm:fz,opts:nhD(r,fz),g:doiG(x,C[1],C[2],DT5)+'\nĐáp số: '+fz(r)+'.'},'@img:th5_bangdv:dt:'+C[1]+':'+C[2])}
  {const i=R(0,2),u1=U5[i],u2=U5[i+1],a=R(1,30),b=R(1,99),x=a*100+b,r=a+' '+u1+' '+b+' '+u2;
   return V({q:'Viết số thích hợp: '+so(x)+' '+u2+' = ? '+u1+' ? '+u2,a:r,opts:U(r,[(a*10)+' '+u1+' '+b+' '+u2,a+' '+u1+' '+(b*10)+' '+u2,Math.floor(x/1000)+' '+u1+' '+(x%1000)+' '+u2]),g:'1 '+u1+' = 100 '+u2+'.\n'+so(x)+' '+u2+' = '+so(a*100)+' '+u2+' + '+b+' '+u2+' = '+r+'.'},'@img:th5_bangdv:dt:'+u1+':'+u2)}
 },0.1);

 /* =============== LỚP 5 – Đường tròn. Chu vi, diện tích hình tròn (hinhtron5) =============== */
 /* số đo theo phần mười (x10), tính đúng tuyệt đối bằng số nguyên */
 const dx=(n,sc)=>tp(n/sc);
 fix('5','hinhtron5',()=>{const k=R(0,7),u=P(['cm','cm','dm','m']);
  const r10=P([R(2,20)*10,R(1,9)*10+5,R(1,4)*10+P([2,4,6,8])]);/* bán kính x10 */
  if(k<=1){const coD=R(0,1),cv=R(0,1),d10=2*r10,L=coD?'d':'r',v10=coD?d10:r10,lab=dx(v10,10)+' '+u;
   const C=d10*314,S=r10*r10*314,ra=cv?dx(C,1000)+' '+u:dx(S,10000)+' '+u+'²';
   const o=cv?U(ra,[dx(r10*314,1000)+' '+u,dx(r10*r10*314,10000)+' '+u,dx(d10*2*314,1000)+' '+u,dx(d10*314,100)+' '+u]):U(ra,[dx(d10*314,1000)+' '+u+'²',dx(d10*d10*314,10000)+' '+u+'²',dx(r10*2*314,1000)+' '+u+'²',dx(r10*r10,100)+' '+u+'²',dx(S,1000)+' '+u+'²']);
   return V({q:'Tính '+(cv?'chu vi':'diện tích')+' hình tròn có '+(coD?'đường kính':'bán kính')+' '+lab+' (lấy π ≈ 3,14).',a:ra,opts:o,g:'Bài giải\n'+(cv?(coD?'Chu vi hình tròn bằng đường kính nhân với 3,14.\nChu vi hình tròn là:\n'+dx(d10,10)+' × 3,14 = '+dx(C,1000)+' ('+u+')':'Chu vi hình tròn bằng bán kính nhân 2 rồi nhân với 3,14.\nChu vi hình tròn là:\n'+dx(r10,10)+' × 2 × 3,14 = '+dx(C,1000)+' ('+u+')'):(coD?'Bán kính hình tròn là:\n'+dx(d10,10)+' : 2 = '+dx(r10,10)+' ('+u+')\n':'')+'Diện tích hình tròn bằng bán kính nhân bán kính rồi nhân với 3,14.\nDiện tích hình tròn là:\n'+dx(r10,10)+' × '+dx(r10,10)+' × 3,14 = '+dx(S,10000)+' ('+u+'²)')+'\nĐáp số: '+ra+'.'},'@img:n01tron:'+L+':'+lab,d10%10===0&&d10<=200?{id:'th5_hinhtron',v:{d:d10/10,vong:1}}:null)}
  if(k===2){const d=R(2,30),C=d*314,coR=R(0,1)&&d%2===0;
   return V({q:'Một hình tròn có chu vi là '+dx(C,100)+' '+u+'. Tính '+(coR?'bán kính':'đường kính')+' của hình tròn đó.',a:(coR?d/2:d)+' '+u,n:coR?d/2:d,fm:z=>tp(z)+' '+u,g:'Bài giải\nĐường kính hình tròn là:\n'+dx(C,100)+' : 3,14 = '+d+' ('+u+')'+(coR?'\nBán kính hình tròn là:\n'+d+' : 2 = '+(d/2)+' ('+u+')':'')+'\nĐáp số: '+(coR?d/2:d)+' '+u+'.'},'@img:n01tron:'+(coR?'r':'d')+':? '+u,d<=20?{id:'th5_hinhtron',v:{d,vong:1}}:null)}
  if(k===3){const d=P([0.5,0.6,0.7,0.8,0.9,1,1.2]),n=R(2,50),d100=Math.round(d*100),Q=d100*314*n;/* x10000 */
   return V({q:'Bánh xe của một chiếc xe có đường kính '+tp(d)+' m. Hỏi khi bánh xe lăn trên mặt đất được '+n+' vòng thì xe đi được bao nhiêu mét?',a:dx(Q,10000)+' m',n:Q/10000,fm:z=>tp(z)+' m',opts:U(dx(Q,10000)+' m',[dx(d100*314,10000)+' m',dx(Q/2,10000)+' m',dx(Q*2,10000)+' m',dx(Q*10,10000)+' m']),g:'Bài giải\nChu vi bánh xe là:\n'+tp(d)+' × 3,14 = '+dx(d100*314,10000)+' (m)\nBánh xe lăn 1 vòng thì xe đi được quãng đường bằng chu vi bánh xe.\nQuãng đường xe đi được là:\n'+dx(d100*314,10000)+' × '+n+' = '+dx(Q,10000)+' (m)\nĐáp số: '+dx(Q,10000)+' m.'},'@img:th5_banhxe:'+tp(d)+':m:'+n)}
  if(k===4){const r=R(2,40),t=R(0,1);
   return V({q:t?'Hình tròn tâm O có bán kính '+r+' '+u+'. Tính đường kính của hình tròn đó.':'Hình tròn tâm O có đường kính '+(2*r)+' '+u+'. Tính bán kính của hình tròn đó.',a:(t?2*r:r)+' '+u,n:t?2*r:r,fm:z=>z+' '+u,g:'Trong một hình tròn, đường kính dài gấp 2 lần bán kính.\n'+(t?r+' × 2 = '+(2*r):(2*r)+' : 2 = '+r)+' ('+u+')\nĐáp số: '+(t?2*r:r)+' '+u+'.'},'@img:n01tron:'+(t?'r:'+r+' '+u:'d:'+(2*r)+' '+u))}
  if(k===5){const C=P([['Một bồn hoa hình tròn','bồn hoa','m',1,6],['Mặt bàn hình tròn','mặt bàn','dm',4,8],['Một giếng nước có miệng hình tròn','miệng giếng','dm',4,9],['Một chiếc đồng hồ treo tường hình tròn','mặt đồng hồ','cm',10,25]]),r=R(C[3],C[4]),uu=C[2],S=r*r*314;
   return V({q:C[0]+' có bán kính '+r+' '+uu+'. Tính diện tích '+C[1]+'.',a:dx(S,100)+' '+uu+'²',n:S/100,fm:z=>tp(z)+' '+uu+'²',opts:U(dx(S,100)+' '+uu+'²',[dx(2*r*314,100)+' '+uu+'²',dx(4*r*r*314,100)+' '+uu+'²',dx(r*314,100)+' '+uu+'²',(r*r)+' '+uu+'²',dx(S,10)+' '+uu+'²']),g:'Bài giải\nDiện tích '+C[1]+' là:\n'+r+' × '+r+' × 3,14 = '+dx(S,100)+' ('+uu+'²)\nĐáp số: '+dx(S,100)+' '+uu+'².'},'@img:n01tron:r:'+r+' '+uu,{id:'th5_hinhtron',v:{d:2*r,vong:1}})}
  if(k===6){const C=P([['Một sợi dây thép được uốn thành một vòng tròn','sợi dây thép','dm',2,15],['Người ta làm một vành bánh xe bằng thép (hình tròn)','vành bánh xe','dm',2,5],['Một hàng rào bao quanh bồn cây hình tròn','hàng rào','m',2,15]]),r=R(C[3],C[4]),uu=C[2],L=r*2*314;
   return V({q:C[0]+' có bán kính '+r+' '+uu+'. Tính độ dài '+C[1]+' (lấy π ≈ 3,14).',a:dx(L,100)+' '+uu,n:L/100,fm:z=>tp(z)+' '+uu,opts:U(dx(L,100)+' '+uu,[dx(r*314,100)+' '+uu,dx(r*r*314,100)+' '+uu,dx(4*r*314,100)+' '+uu,dx(L,10)+' '+uu,(2*r)+' '+uu]),g:'Bài giải\nĐộ dài '+C[1]+' bằng chu vi hình tròn bán kính '+r+' '+uu+':\n'+r+' × 2 × 3,14 = '+dx(L,100)+' ('+uu+')\nĐáp số: '+dx(L,100)+' '+uu+'.'},'@img:n01tron:r:'+r+' '+uu)}
  {const r=R(2,20),t=R(0,2),st=[['Đường kính dài gấp 2 lần bán kính.',1],['Bán kính dài gấp 2 lần đường kính.',0],['Tất cả các bán kính của một hình tròn đều bằng nhau.',1],['Chu vi hình tròn bằng bán kính nhân với 3,14.',0],['Diện tích hình tròn bằng bán kính nhân bán kính rồi nhân với 3,14.',1]],s=P(st);
   return V({q:'Đúng hay sai? Với hình tròn tâm O bán kính '+r+' '+u+' (như hình): '+s[0],a:s[1]?'Đúng':'Sai',opts:DS,g:'Trong hình tròn: đường kính = bán kính × 2; các bán kính bằng nhau; chu vi = bán kính × 2 × 3,14; diện tích = bán kính × bán kính × 3,14.\nVậy câu trên '+(s[1]?'đúng':'sai')+'.'},'@img:n01tron:r:'+r+' '+u)}
 },0.1);

 /* =============== LỚP 5 – Tỉ lệ bản đồ (tilebando5) =============== */
 const TL5=[100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000,1000000];
 const quyDoi=cm=>cm%100000===0&&cm>=100000?[cm/100000,'km']:cm%100===0?[cm/100,'m']:[cm,'cm'];
 fix('5','tilebando5',()=>{const k=R(0,5),tl=P(TL5),d=R(1,9)+P([0,0,0,0.5]);
  const thatcm=Math.round(d*tl),code='@img:n05_bando:'+d+':'+so(tl);
  if(k<=1){const CC=[['một đoạn thẳng AB dài','đoạn thẳng AB',0,1e12],['quãng đường từ trường đến nhà văn hoá dài','quãng đường đó',10000,1000000],['khoảng cách giữa hai thị trấn A và B dài','khoảng cách thật giữa hai thị trấn',200000,1e12],['chiều dài cây cầu AB là','chiều dài thật của cây cầu',2000,300000]].filter(c=>thatcm>=c[2]&&thatcm<=c[3]),C=P(CC),ab=C[2]===0;
   const hoiDv=P(thatcm<10000?['cm','m']:thatcm<100000?(ab?['cm','m']:['m']):(ab?['cm','m','km']:['m','km']));let r;if(hoiDv==='km'){if(thatcm%1000)return null;r=thatcm/100000}else if(hoiDv==='m'){r=thatcm/100}else{if(thatcm>9999999)return null;r=thatcm}
   const fz=z=>tp(z)+' '+hoiDv,ten={cm:'xăng-ti-mét',m:'mét',km:'ki-lô-mét'}[hoiDv];
   return V({q:'Trên bản đồ tỉ lệ 1 : '+so(tl)+', '+C[0]+' '+tp(d)+' cm (như hình). Hỏi '+C[1]+' ngoài thực tế dài bao nhiêu '+ten+'?',a:fz(r),n:r,fm:fz,opts:nhD(r,fz),g:'Bài giải\nTỉ lệ 1 : '+so(tl)+' cho biết 1 cm trên bản đồ ứng với '+so(tl)+' cm ngoài thực tế.\nĐộ dài thật là:\n'+tp(d)+' × '+so(tl)+' = '+so(thatcm)+' (cm)'+(hoiDv==='cm'?'':'\n'+so(thatcm)+' cm = '+fz(r))+'\nĐáp số: '+fz(r)+'.'},code,TILE_ok(tl)&&Number.isInteger(d)?{id:'th5_bando',v:{dai:d,k:TL5i(tl)}}:null)}
  if(k===2){const t=R(0,1),[v,u]=quyDoi(thatcm),y=t?v:v*P([10,0.1]);if(u==='cm'&&!t)return null;
   return V({q:'Đúng hay sai? Trên bản đồ tỉ lệ 1 : '+so(tl)+', đoạn thẳng AB dài '+tp(d)+' cm (như hình) ứng với độ dài thật là '+tp(y)+' '+u+'.',a:t?'Đúng':'Sai',opts:DS,g:'Độ dài thật: '+tp(d)+' × '+so(tl)+' = '+so(thatcm)+' (cm) = '+tp(v)+' '+u+'.\nVậy câu trên '+(t?'đúng':'sai')+'.'},code)}
  if(k===3){const tl2=P([200,500,1000]),a=R(3,9),b=R(2,a-1),A=a*tl2/100,B=b*tl2/100,hoi=P(['chu vi','diện tích']),r=hoi==='chu vi'?(A+B)*2:A*B,fz=z=>tp(z)+(hoi==='chu vi'?' m':' m²'),C=P(['Một mảnh vườn','Sân trường','Một cái ao','Một khu đất']);
   return V({q:C+' hình chữ nhật được vẽ trên bản đồ tỉ lệ 1 : '+so(tl2)+' có chiều dài '+a+' cm, chiều rộng '+b+' cm (như hình). Tính '+hoi+' thật của '+C.replace(/^Một /,'').toLowerCase()+' đó theo mét'+(hoi==='diện tích'?' vuông':'')+'.',a:fz(r),n:r,fm:fz,opts:hoi==='chu vi'?U(fz(r),[fz((a+b)*2),fz(r*10),fz(A*B),fz(A+B),fz(r/10)]):U(fz(r),[fz(a*b),fz(r*10),fz((A+B)*2),fz(r*100),fz(r/10)]),g:'Bài giải\nChiều dài thật là:\n'+a+' × '+so(tl2)+' = '+so(a*tl2)+' (cm) = '+tp(A)+' m\nChiều rộng thật là:\n'+b+' × '+so(tl2)+' = '+so(b*tl2)+' (cm) = '+tp(B)+' m\n'+(hoi==='chu vi'?'Chu vi thật là:\n('+tp(A)+' + '+tp(B)+') × 2 = '+tp(r)+' (m)':'Diện tích thật là:\n'+tp(A)+' × '+tp(B)+' = '+tp(r)+' (m²)')+'\nĐáp số: '+fz(r)+'.'},'@img:n01hcn:'+a+':'+b+':'+a+' cm:'+b+' cm')}
  if(k===4){const tl2=P([5000,10000,20000,50000]),d1=R(3,12),cm=d1*tl2,[v,u]=quyDoi(cm),ten=P(TEN);
   return V({q:'Trên bản đồ tỉ lệ 1 : '+so(tl2)+', quãng đường từ nhà '+ten+' đến trường dài '+d1+' cm (như hình). Hỏi quãng đường thật từ nhà '+ten+' đến trường dài bao nhiêu '+(u==='km'?'ki-lô-mét':'mét')+'?',a:tp(u==='km'?v:cm/100)+' '+(u==='km'?'km':'m'),n:u==='km'?v:cm/100,fm:z=>tp(z)+' '+(u==='km'?'km':'m'),g:'Bài giải\nQuãng đường thật dài là:\n'+d1+' × '+so(tl2)+' = '+so(cm)+' (cm)\n'+so(cm)+' cm = '+tp(u==='km'?v:cm/100)+' '+(u==='km'?'km':'m')+'\nĐáp số: '+tp(u==='km'?v:cm/100)+' '+(u==='km'?'km':'m')+'.'},'@img:n05_bando:'+d1+':'+so(tl2))}
  {const t=P([100,1000,10000,100000]),dd=R(2,9);
   return V({q:'Trên bản đồ tỉ lệ 1 : '+so(t)+' (như hình), đoạn thẳng AB dài '+dd+' cm. Độ dài thật của đoạn AB là bao nhiêu xăng-ti-mét?',a:so(dd*t)+' cm',n:dd*t,fm:z=>so(z)+' cm',g:'Tỉ lệ 1 : '+so(t)+' nghĩa là 1 cm trên bản đồ ứng với '+so(t)+' cm ngoài thực tế.\nĐoạn AB thật dài: '+dd+' × '+so(t)+' = '+so(dd*t)+' (cm).\nĐáp số: '+so(dd*t)+' cm.'},'@img:n05_bando:'+dd+':'+so(t))}
 },0.1);
 function TILE_ok(t){return [100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000,1000000].includes(t)}
 function TL5i(t){return [100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000,1000000,2000000,5000000,10000000].indexOf(t)}

 /* =============== LỚP 5 – Tìm tỉ số phần trăm của hai số (timtspt5) =============== */
 const pt=(a,b)=>Math.round(a*10000/b)/100;
 const mkAB=(bs,max)=>{for(let t=0;t<40;t++){const b=P(bs),a=R(1,max?Math.floor(b*max):b-1);if((a*10000)%b===0)return [a,b]}return [1,4]};
 const gPT=(a,b,ta,tb)=>{const p=pt(a,b);return 'Tỉ số phần trăm của '+(ta||tp(a))+' và '+(tb||tp(b))+' là:\n'+tp(a)+' : '+tp(b)+' = '+tp(a/b)+'\n'+tp(a/b)+' × 100 = '+tp(p)+' (hay '+tp(a/b)+' = '+tp(p)+'%)\nĐáp số: '+tp(p)+'%.'};
 const nhPT=(p,a,b)=>U(tp(p)+'%',[(b*10000)%a===0?tp(b*100/a)+'%':null,tp(Math.round(a/b*1e4)/1e4)+'%',tp(p*10)+'%',tp(p/10)+'%'].filter(x=>x!==tp(p)+'%'));
 fix('5','timtspt5',()=>{const k=R(0,6);
  if(k<=1){const [a,b]=mkAB([8,16,20,25,40,50,80,125,200,250,400,500,32,64,75,60,15,12],k?1.5:0),p=pt(a,b);
   return V({q:k?tp(a)+' là bao nhiêu phần trăm của '+tp(b)+'?':'Tìm tỉ số phần trăm của '+tp(a)+' và '+tp(b)+'.',a:tp(p)+'%',n:p,fm:z=>tp(z)+'%',opts:nhPT(p,a,b),g:'Muốn tìm tỉ số phần trăm của '+tp(a)+' và '+tp(b)+', ta tìm thương của '+tp(a)+' và '+tp(b)+' rồi nhân thương đó với 100 và viết thêm kí hiệu % vào bên phải.\n'+gPT(a,b)},null,Math.abs(p*2-Math.round(p*2))<1e-9&&p<=100?{id:'th5_phantram',v:{so:b,pt:p}}:null)}
  if(k===2){const lop=P(['5A','5B','5C','5D']),[a,b]=mkAB([20,25,32,40,50,16,24,30,35,36,45]),gt=P(['nữ','nam']);
   const p=pt(a,b);return V({q:'Lớp '+lop+' có '+b+' học sinh, trong đó có '+a+' học sinh '+gt+'. Tìm tỉ số phần trăm của số học sinh '+gt+' và số học sinh cả lớp.',a:tp(p)+'%',n:p,fm:z=>tp(z)+'%',opts:nhPT(p,a,b),g:'Bài giải\n'+gPT(a,b,'số học sinh '+gt,'số học sinh cả lớp')},null,{id:'th5_phantram',v:{so:b,pt:p}})}
  if(k===3){const C=P([['Theo kế hoạch, một xưởng phải sản xuất','sản phẩm','Đến nay xưởng đã sản xuất được','Hỏi xưởng đã thực hiện được bao nhiêu phần trăm kế hoạch?'],['Theo kế hoạch, thôn Đông phải trồng','cây','Đến hết năm, thôn đã trồng được','Hỏi thôn đã thực hiện được bao nhiêu phần trăm kế hoạch?'],['Một đội phải làm xong','mét đường','Sau một tuần, đội đã làm được','Hỏi đội đã làm được bao nhiêu phần trăm kế hoạch?']]),[a,b]=mkAB([200,250,400,500,800,1000,1200,1250,2000],R(0,1)?1.3:0),p=pt(a,b);
   return V({q:C[0]+' '+so(b)+' '+C[1]+'. '+C[2]+' '+so(a)+' '+C[1]+'. '+C[3],a:tp(p)+'%',n:p,fm:z=>tp(z)+'%',opts:nhPT(p,a,b),g:'Bài giải\nTỉ số phần trăm của số '+C[1]+' đã làm và số '+C[1]+' theo kế hoạch là:\n'+so(a)+' : '+so(b)+' = '+tp(a/b)+' = '+tp(p)+'%\n'+(p>100?'Vậy đã thực hiện được '+tp(p)+'% kế hoạch (vượt '+tp(Math.round((p-100)*100)/100)+'% kế hoạch).':'Đáp số: '+tp(p)+'%.')})}
  if(k===4){const C=P([['Một bài kiểm tra có','câu hỏi',' bạn ','làm đúng','câu. Hỏi số câu làm đúng chiếm bao nhiêu phần trăm số câu của bài?'],['Một vườn cây có','cây, trong đó có','','cây ăn quả','. Tìm tỉ số phần trăm của số cây ăn quả và số cây trong vườn.'],['Một cửa hàng nhập về','kg gạo, đã bán được','','kg','. Hỏi cửa hàng đã bán được bao nhiêu phần trăm số gạo nhập về?']]),[a,b]=mkAB(C[0]==='Một bài kiểm tra có'?[20,25,40,50]:[20,25,40,50,80,200,400,500]),p=pt(a,b),ten=P(TEN);
   const q=C[0]==='Một bài kiểm tra có'?C[0]+' '+b+' '+C[1]+'. Bạn '+ten+' làm đúng '+a+' '+C[4]:C[0]+' '+so(b)+' '+C[1]+' '+so(a)+' '+C[3]+C[4];
   return V({q,a:tp(p)+'%',n:p,fm:z=>tp(z)+'%',opts:nhPT(p,a,b),g:'Bài giải\n'+gPT(a,b)})}
  if(k===5){const b=P([2,4,5,10,20,25,50]),a=R(1,b-1),p=pt(a,b);if(gcd(a,b)!==1&&R(0,1))return null;
   return V({q:'Viết phân số '+a+'/'+b+' dưới dạng tỉ số phần trăm.',a:tp(p)+'%',n:p,fm:z=>tp(z)+'%',opts:U(tp(p)+'%',[tp(a/b)+'%',(b*10000)%a===0?tp(b*100/a)+'%':null,a+b+'%',tp(p/10)+'%',tp(p*10)+'%']),g:a+'/'+b+' = '+a+' : '+b+' = '+tp(a/b)+' = '+tp(p)+'%.'})}
  {const x=R(1,100),t=R(0,1);return t?V({q:'Hình vuông bên được chia thành 100 ô bằng nhau, đã tô màu '+x+' ô. Phần tô màu chiếm bao nhiêu phần trăm diện tích hình vuông?',a:x+'%',n:x,fm:z=>z+'%',g:'Tỉ số của số ô tô màu và số ô của hình vuông là '+x+'/100 = '+x+'%.\nVậy phần tô màu chiếm '+x+'%.'},'@img:th5_luoi:100:'+x):V({q:'Viết số thập phân '+tp(x/100)+' dưới dạng tỉ số phần trăm.',a:x+'%',n:x,fm:z=>z+'%',opts:U(x+'%',[tp(x/100)+'%',tp(x/10)+'%',(x*10)+'%']),g:tp(x/100)+' = '+x+'/100 = '+x+'%.'})}
 },0.12);

 /* =============== LỚP 5 – Thể tích. Đơn vị đo thể tích (dvtt5) =============== */
 const TT5=[['m³',1],['dm³',1e-3],['cm³',1e-6]];
 fix('5','dvtt5',()=>{const k=R(0,6),U3=['m³','dm³','cm³'];
  if(k<=1){const i=R(0,1),j=R(i+1,2),u1=U3[i],u2=U3[j],x=j-i===2?P([R(1,5),0.5,0.25,1.5]):P([R(2,99),R(1,9)+P([0.5,0.25,0.75,0.125,0.2])]),r=nhan(x,he(u1,u2,TT5)),fz=z=>tp(z)+' '+u2;
   return V({q:'Viết số thích hợp: '+tp(x)+' '+u1+' = ? '+u2,a:fz(r),n:r,fm:fz,opts:nhD(r,fz),g:doiG(x,u1,u2,TT5)},'@img:th5_bangdv:tt:'+u1+':'+u2,Number.isInteger(x)?{id:'th5_doidv',v:{loai:3,so:x,tu:TTI[u1],den:TTI[u2]}}:null)}
  if(k===2){const i=R(1,2),u1=U3[i],u2=U3[i-1],x=P([R(1,9)*1000,R(11,99)*100,R(1,9)*100,R(101,999)*10,R(1001,9999)]),r=nhan(x,he(u1,u2,TT5)),fz=z=>tp(z)+' '+u2;
   return V({q:(Number.isInteger(r)?'Viết số thích hợp: ':'Viết số thập phân thích hợp: ')+so(x)+' '+u1+' = ? '+u2,a:fz(r),n:r,fm:fz,opts:nhD(r,fz),g:doiG(x,u1,u2,TT5)},'@img:th5_bangdv:tt:'+u1+':'+u2,{id:'th5_doidv',v:{loai:3,so:x,tu:TTI[u1],den:TTI[u2]}})}
  if(k===3){const i=R(0,1),u1=U3[i],u2=U3[i+1],a=R(1,15),b=P([R(1,9),R(10,99),R(100,999)]),r=a*1000+b;
   return V({q:'Viết số thích hợp: '+a+' '+u1+' '+b+' '+u2+' = ? '+u2,a:so(r)+' '+u2,n:r,fm:z=>so(z)+' '+u2,opts:U(so(r)+' '+u2,[so(a*100+b)+' '+u2,so(Number(a+''+b))+' '+u2,so(a*1000+b*10)+' '+u2,so(a*10000+b)+' '+u2,so(a*1000+b*100)+' '+u2]),g:'1 '+u1+' = 1 000 '+u2+' nên '+a+' '+u1+' = '+so(a*1000)+' '+u2+'.\n'+a+' '+u1+' '+b+' '+u2+' = '+so(a*1000)+' '+u2+' + '+b+' '+u2+' = '+so(r)+' '+u2+'.'},'@img:th5_bangdv:tt:'+u1+':'+u2)}
  if(k===4){const t=R(0,2);if(t===0){const x=P([R(2,50),R(1,9)+0.5]);return V({q:'Viết số thích hợp: '+tp(x)+' lít = ? dm³',a:tp(x)+' dm³',n:x,fm:z=>tp(z)+' dm³',opts:U(tp(x)+' dm³',[tp(x*1000)+' dm³',tp(x/1000)+' dm³',tp(x*10)+' dm³']),g:'1 lít = 1 dm³ nên '+tp(x)+' lít = '+tp(x)+' dm³.'},'@img:th5_bangdv:tt:dm³:dm³')}
   const x=P([R(1,9),R(1,9)+0.5,R(1,4)+0.25]),C=P(['Một bể chứa nước','Một téc nước','Một thùng chứa'])+' có thể tích '+tp(x)+' m³',r=nhan(x,1000);
   return V({q:C+'. Hỏi bể chứa được nhiều nhất bao nhiêu lít nước?'.replace('bể',C.includes('téc')?'téc':C.includes('thùng')?'thùng':'bể'),a:so(r)+' lít',n:r,fm:z=>tp(z)+' lít',opts:U(so(r)+' lít',[tp(x*100)+' lít',tp(x*10)+' lít',tp(x*10000)+' lít']),g:'Bài giải\n1 m³ = 1 000 dm³ và 1 dm³ = 1 lít.\n'+tp(x)+' m³ = '+so(r)+' dm³ = '+so(r)+' lít.\nĐáp số: '+so(r)+' lít.'},'@img:th5_bangdv:tt:m³:dm³')}
  if(k===5){const i=R(0,1),u1=U3[i],u2=U3[i+1],a=R(1,9)+P([0.5,0.25,0.05,0.4]),r=nhan(a,1000),t=R(0,2),y=t===0?r:t===1?r*10:r/10,ss=r>y?'>':r<y?'<':'=';
   return V({q:'Điền dấu >, <, = thích hợp: '+tp(a)+' '+u1+' … '+tp(y)+' '+u2,a:ss,opts:['>','<','='],g:'Đổi: '+tp(a)+' '+u1+' = '+tp(r)+' '+u2+'.\nSo sánh: '+tp(r)+' '+u2+' '+ss+' '+tp(y)+' '+u2+'.\nVậy điền dấu '+ss+'.'},'@img:th5_bangdv:tt:'+u1+':'+u2)}
  {const i=R(0,1),u1=U3[i],u2=U3[i+1],x=R(2,20),d=R(0,1),y=d?x*1000:x*P([100,10000]);
   return V({q:'Đúng hay sai? '+x+' '+u1+' = '+so(y)+' '+u2+'.',a:d?'Đúng':'Sai',opts:DS,g:'Mỗi đơn vị đo thể tích gấp 1 000 lần đơn vị bé hơn tiếp liền: 1 '+u1+' = 1 000 '+u2+'.\n'+x+' '+u1+' = '+so(x*1000)+' '+u2+'.\nVậy câu trên '+(d?'đúng':'sai')+'.'},'@img:th5_bangdv:tt:'+u1+':'+u2)}
 },0.1,old1);

 /* =============== LỚP 5 – Diện tích xung quanh, toàn phần hình lập phương (sxqlp5) =============== */
 const lpImg=(a,u)=>u==='cm'?'@img:n05_hop:'+a+':'+a+':'+a+':lp':'@img:kg:hop:4:4:4:'+P(['ABCD.MNPQ','ABCD.EGHK','MNPQ.ABCD'])+'';
 const simLP=a=>Number.isInteger(a)&&a>=1&&a<=12?{id:'th5_hop',v:{a,b:a,c:a,lop:a}}:null;
 fix('5','sxqlp5',()=>{const k=R(0,6),u=P(['cm','cm','dm','m']);
  if(k<=2){const a=P([R(2,15),R(1,9)+0.5,R(1,4)+P([0.2,0.4])]),xq=R(0,1),m=nhan(a,a),r=nhan(m,xq?4:6),fz=z=>tp(z)+' '+u+'²';
   return V({q:'Một hình lập phương có cạnh '+tp(a)+' '+u+'. Tính diện tích '+(xq?'xung quanh':'toàn phần')+' của hình lập phương đó.',a:fz(r),n:r,fm:fz,opts:U(fz(r),[fz(nhan(m,xq?6:4)),fz(m),fz(nhan(a,xq?4:6)),fz(nhan(m,xq?2:5)),fz(nhan(m,xq?8:12))]),g:'Bài giải\nDiện tích một mặt của hình lập phương là:\n'+tp(a)+' × '+tp(a)+' = '+tp(m)+' ('+u+'²)\nDiện tích '+(xq?'xung quanh':'toàn phần')+' của hình lập phương là:\n'+tp(m)+' × '+(xq?4:6)+' = '+tp(r)+' ('+u+'²)\nĐáp số: '+fz(r)+'.'},lpImg(tp(a).replace(',','.'),u),simLP(a))}
  if(k===3){const a=R(2,12),xq=R(0,1),S=a*a*(xq?4:6);
   return V({q:'Một hình lập phương có diện tích '+(xq?'xung quanh':'toàn phần')+' là '+so(S)+' '+u+'². Tính độ dài cạnh của hình lập phương đó.',a:a+' '+u,n:a,fm:z=>z+' '+u,g:'Bài giải\nDiện tích một mặt của hình lập phương là:\n'+so(S)+' : '+(xq?4:6)+' = '+(a*a)+' ('+u+'²)\nVì '+a+' × '+a+' = '+(a*a)+' nên cạnh hình lập phương dài '+a+' '+u+'.\nĐáp số: '+a+' '+u+'.'},'@img:kg:hop:4:4:4:ten=0')}
  if(k===4){const C=P([['Một cái hộp hình lập phương không có nắp','diện tích bìa dùng để làm hộp (không tính mép dán)','cm',[R(5,30),R(5,20)+0.5]],['Một bể kính nuôi cá hình lập phương không có nắp','diện tích kính dùng để làm bể (không tính mép dán)','dm',[R(3,12),R(3,9)+0.5]],['Người ta sơn mặt ngoài một cái thùng hình lập phương không có nắp','diện tích cần sơn','dm',[R(3,12),R(3,9)+0.5]]]),a=P(C[3]),uu=C[2],m=nhan(a,a),r=nhan(m,5),fz=z=>tp(z)+' '+uu+'²';
   return V({q:C[0]+', cạnh '+tp(a)+' '+uu+'. Tính '+C[1]+'.',a:fz(r),n:r,fm:fz,opts:U(fz(r),[fz(nhan(m,6)),fz(nhan(m,4)),fz(m)]),g:'Bài giải\nHộp (bể, thùng) không có nắp nên cần tính diện tích 5 mặt.\nDiện tích một mặt là:\n'+tp(a)+' × '+tp(a)+' = '+tp(m)+' ('+uu+'²)\nDiện tích cần tìm là:\n'+tp(m)+' × 5 = '+tp(r)+' ('+uu+'²)\nĐáp số: '+fz(r)+'.'},lpImg(tp(a).replace(',','.'),uu),simLP(a))}
  if(k===5){const m=P([R(2,12)*R(2,12),R(2,15)*R(2,15)]),xq=R(0,1),r=m*(xq?4:6);
   return V({q:'Một hình lập phương có diện tích một mặt là '+m+' '+u+'². Tính diện tích '+(xq?'xung quanh':'toàn phần')+' của hình lập phương đó.',a:so(r)+' '+u+'²',n:r,fm:z=>so(z)+' '+u+'²',opts:U(so(r)+' '+u+'²',[so(m*(xq?6:4))+' '+u+'²',so(m*2)+' '+u+'²',so(m*5)+' '+u+'²']),g:'Bài giải\nHình lập phương có 6 mặt là các hình vuông bằng nhau; diện tích xung quanh gồm 4 mặt, diện tích toàn phần gồm 6 mặt.\nDiện tích '+(xq?'xung quanh':'toàn phần')+' là:\n'+m+' × '+(xq?4:6)+' = '+so(r)+' ('+u+'²)\nĐáp số: '+so(r)+' '+u+'².'},'@img:kg:hop:4:4:4:ten=0')}
  {const k2=R(2,4),xq=R(0,1);return V({q:'Nếu gấp cạnh của một hình lập phương lên '+k2+' lần thì diện tích '+(xq?'xung quanh':'toàn phần')+' của nó gấp lên bao nhiêu lần?',a:(k2*k2)+' lần',n:k2*k2,fm:z=>z+' lần',opts:U((k2*k2)+' lần',[k2+' lần',(k2*k2*k2)+' lần',(k2*2)+' lần',(k2*4)+' lần',(k2*k2+1)+' lần',(k2*6)+' lần']),g:'Gọi cạnh lúc đầu là a. Diện tích một mặt lúc đầu: a × a.\nCạnh mới là a × '+k2+', diện tích một mặt mới: (a × '+k2+') × (a × '+k2+') = a × a × '+(k2*k2)+'.\nDiện tích '+(xq?'xung quanh (4 mặt)':'toàn phần (6 mặt)')+' cũng gấp lên '+(k2*k2)+' lần.'},'@img:kg:hop:4:4:4:ten=0')}
 },0.1);

 /* =============== LỚP 5 – Thể tích hình lập phương (ttlp5) =============== */
 fix('5','ttlp5',()=>{const k=P([0,1,0,1,0,2,3,4,5,6,6,7]);const u=P(['cm','cm','dm','m']);
  if(k<=1){const a=P([R(2,20),R(1,6)+0.5,P([0.5,1.2,0.8,1.5,2.5,0.4,0.6,1.1,0.3,2.2])]),r=nhan(nhan(a,a),a),fz=z=>tp(z)+' '+u+'³',vat=P(['khối gỗ','hộp quà','khối rubik','khối bê tông','hộp phấn','khối nhựa']);
   return V({q:P(['Tính thể tích hình lập phương có cạnh '+tp(a)+' '+u+'.',u==='cm'&&a>=2&&a<=20?'Một '+vat+' hình lập phương có cạnh '+tp(a)+' '+u+'. Tính thể tích '+vat+' đó.':'Một hình lập phương có cạnh '+tp(a)+' '+u+'. Tính thể tích hình lập phương đó.','Hình lập phương có độ dài cạnh là '+tp(a)+' '+u+'. Thể tích của hình lập phương đó là bao nhiêu?']),a:fz(r),n:r,fm:fz,opts:U(fz(r),[fz(nhan(a,a)),fz(nhan(nhan(a,a),6)),fz(nhan(a,3)),fz(nhan(nhan(a,a),4)),fz(nhan(r,10))]),g:'Bài giải\nMuốn tính thể tích hình lập phương, ta lấy cạnh nhân với cạnh rồi nhân với cạnh.\nThể tích là:\n'+tp(a)+' × '+tp(a)+' × '+tp(a)+' = '+tp(r)+' ('+u+'³)\nĐáp số: '+fz(r)+'.'},lpImg(tp(a).replace(',','.'),u),simLP(a))}
  if(k===2){const a=R(2,6),t=R(0,1),s=t?2:1,V3=a*a*a,r=V3*s*s*s;
   return V({q:'Một hình lập phương được xếp từ các hình lập phương nhỏ cạnh '+s+' cm (như hình). Tính thể tích hình lập phương đó.',a:so(r)+' cm³',n:r,fm:z=>so(z)+' cm³',opts:U(so(r)+' cm³',[so(V3)+' cm³',so(a*a*6*s*s)+' cm³',so(a*a*s*s)+' cm³',so(r*2)+' cm³',so(a*a*4*s*s)+' cm³',so(a*3*s)+' cm³']),g:'Bài giải\n'+(t?'Cạnh hình lập phương lớn dài: '+a+' × 2 = '+(2*a)+' (cm).\nThể tích là:\n'+(2*a)+' × '+(2*a)+' × '+(2*a)+' = '+so(r)+' (cm³)':'Mỗi hình lập phương nhỏ có thể tích 1 cm³.\nSố hình lập phương nhỏ là: '+a+' × '+a+' × '+a+' = '+V3+' (hình).\nThể tích là '+V3+' cm³')+'\nĐáp số: '+so(r)+' cm³.'},'@img:th5_khoilp:'+a+'x'+a+'x'+a+':nhan',simLP(t?2*a:a))}
  if(k===3){const a=R(2,10),V3=a*a*a;
   return V({q:'Một hình lập phương có thể tích '+so(V3)+' '+u+'³. Tính độ dài cạnh của hình lập phương đó.',a:a+' '+u,n:a,fm:z=>z+' '+u,g:'Bài giải\nTa cần tìm số mà nhân với chính nó ba lần được '+so(V3)+'.\nThử: '+a+' × '+a+' × '+a+' = '+so(V3)+'.\nVậy cạnh hình lập phương dài '+a+' '+u+'.\nĐáp số: '+a+' '+u+'.'},'@img:kg:hop:4:4:4:ten=0')}
  if(k===4){const t=R(0,1),a=t?P([R(4,12),R(1,4)+0.5]):P([1,2,1.5,1.2]),uu=t?'dm':'m',dm3=t?nhan(nhan(a,a),a):nhan(nhan(nhan(a,a),a),1000),C=P(['Một bể nước','Một thùng chứa nước','Một bể cá']);
   return V({q:C+' dạng hình lập phương có cạnh (đo phía trong) là '+tp(a)+' '+uu+'. Hỏi khi đầy, '+C.replace(/^Một /,'')+' chứa được bao nhiêu lít nước?',a:tp(dm3)+' lít',n:dm3,fm:z=>tp(z)+' lít',opts:U(tp(dm3)+' lít',[tp(dm3*10)+' lít',tp(dm3/10)+' lít',tp(t?nhan(nhan(a,a),6):nhan(nhan(nhan(a,a),6),1000))+' lít']),g:'Bài giải\nThể tích phía trong là:\n'+tp(a)+' × '+tp(a)+' × '+tp(a)+' = '+tp(nhan(nhan(a,a),a))+' ('+uu+'³)\n'+(t?'':tp(nhan(nhan(a,a),a))+' m³ = '+tp(dm3)+' dm³\n')+'1 dm³ = 1 lít nên chứa được '+tp(dm3)+' lít nước.\nĐáp số: '+tp(dm3)+' lít.'},'@img:kg:hop:4:4:4:ten=0',Number.isInteger(a)&&a<=12?simLP(a):null)}
  if(k===5){const a=R(2,10),S=6*a*a;
   return V({q:'Một hình lập phương có diện tích toàn phần là '+so(S)+' '+u+'². Tính thể tích hình lập phương đó.',a:so(a*a*a)+' '+u+'³',n:a*a*a,fm:z=>so(z)+' '+u+'³',opts:U(so(a*a*a)+' '+u+'³',[so(a*a)+' '+u+'³',so(S*a)+' '+u+'³',so(a*a*4)+' '+u+'³',so(S)+' '+u+'³',so(a*3)+' '+u+'³']),g:'Bài giải\nDiện tích một mặt là:\n'+so(S)+' : 6 = '+(a*a)+' ('+u+'²)\nVì '+a+' × '+a+' = '+(a*a)+' nên cạnh dài '+a+' '+u+'.\nThể tích hình lập phương là:\n'+a+' × '+a+' × '+a+' = '+so(a*a*a)+' ('+u+'³)\nĐáp số: '+so(a*a*a)+' '+u+'³.'},'@img:kg:hop:4:4:4:ten=0')}
  if(k===6){const a=R(3,12),b=R(2,a-1),u2=P(['cm','dm','m']),d=a*a*a-b*b*b,ten=P([['A','B'],['M','N'],['thứ nhất','thứ hai']]);
   return V({q:'Hình lập phương '+ten[0]+' có cạnh '+a+' '+u2+', hình lập phương '+ten[1]+' có cạnh '+b+' '+u2+'. Thể tích hình lập phương '+ten[0]+' lớn hơn thể tích hình lập phương '+ten[1]+' bao nhiêu '+u2+'³?',a:so(d)+' '+u2+'³',n:d,fm:z=>so(z)+' '+u2+'³',opts:U(so(d)+' '+u2+'³',[so((a-b)*(a-b)*(a-b))+' '+u2+'³',so(a*a-b*b)+' '+u2+'³',so(a*a*a+b*b*b)+' '+u2+'³',so((a-b)*3)+' '+u2+'³',so(a*a*a)+' '+u2+'³']),g:'Bài giải\nThể tích hình lập phương '+ten[0]+' là:\n'+a+' × '+a+' × '+a+' = '+so(a*a*a)+' ('+u2+'³)\nThể tích hình lập phương '+ten[1]+' là:\n'+b+' × '+b+' × '+b+' = '+so(b*b*b)+' ('+u2+'³)\nThể tích '+ten[0]+' lớn hơn '+ten[1]+' là:\n'+so(a*a*a)+' − '+so(b*b*b)+' = '+so(d)+' ('+u2+'³)\nĐáp số: '+so(d)+' '+u2+'³.'},u2==='cm'?'@img:n05_hop:'+a+':'+a+':'+a+':lp':'@img:kg:hop:4:4:4:ten=0',simLP(a))}
  {const k2=R(2,4);return V({q:'Nếu gấp cạnh của một hình lập phương lên '+k2+' lần thì thể tích của nó gấp lên bao nhiêu lần?',a:(k2*k2*k2)+' lần',n:k2*k2*k2,fm:z=>z+' lần',opts:U((k2*k2*k2)+' lần',[k2+' lần',(k2*k2)+' lần',(k2*3)+' lần',(k2*6)+' lần']),g:'Gọi cạnh lúc đầu là a, thể tích lúc đầu là a × a × a.\nCạnh mới là a × '+k2+', thể tích mới là (a × '+k2+') × (a × '+k2+') × (a × '+k2+') = a × a × a × '+(k2*k2*k2)+'.\nVậy thể tích gấp lên '+(k2*k2*k2)+' lần.'},'@img:th5_khoilp:'+k2+'x'+k2+'x'+k2+':nhan')}
 },0.1);

 /* =============== LỚP 5 – Các đơn vị đo thời gian (dvtg5) =============== */
 const TG5=[['giờ','phút',60],['phút','giây',60],['ngày','giờ',24],['năm','tháng',12],['thế kỉ','năm',100],['tuần lễ','ngày',7]];
 fix('5','dvtg5',()=>{const k=R(0,6);
  if(k<=1){const t=P(TG5),x=R(2,t[0]==='thế kỉ'?9:15),r=x*t[2];
   return V({q:'Viết số thích hợp: '+x+' '+t[0]+' = ? '+t[1],a:so(r)+' '+t[1],n:r,fm:z=>so(z)+' '+t[1],g:'1 '+t[0]+' = '+t[2]+' '+t[1]+'.\n'+x+' '+t[0]+' = '+t[2]+' '+t[1]+' × '+x+' = '+so(r)+' '+t[1]+'.'})}
  if(k===2){const t=P(TG5.slice(0,4)),d=P(t[2]===60?[[0.5,'0,5'],[1.5,'1,5'],[2.5,'2,5'],[0.25,'1/4'],[0.75,'3/4'],[0.2,'0,2'],[1.25,'1,25'],[0.1,'0,1'],[3.5,'3,5']]:t[2]===24?[[0.5,'0,5'],[1.5,'1,5'],[0.25,'1/4'],[0.75,'3/4'],[2.5,'2,5']]:[[0.5,'0,5'],[1.5,'1,5'],[0.25,'1/4'],[0.75,'3/4'],[2.5,'2,5']]),r=Math.round(d[0]*t[2]*100)/100;if(!Number.isInteger(r))return null;
   return V({q:'Viết số thích hợp: '+d[1]+' '+t[0]+' = ? '+t[1],a:r+' '+t[1],n:r,fm:z=>tp(z)+' '+t[1],opts:U(r+' '+t[1],[tp(d[0]*100)+' '+t[1],Math.round(d[0]*10)+' '+t[1],(r+t[2]/2)+' '+t[1],(r>=10?r-10:r+10)+' '+t[1]]),g:'1 '+t[0]+' = '+t[2]+' '+t[1]+'.\n'+d[1]+' '+t[0]+' = '+t[2]+' '+t[1]+' × '+d[1]+' = '+r+' '+t[1]+'.'})}
  if(k===3){const t=P(TG5.slice(0,4)),a=R(1,9),b=R(1,t[2]-1),r=a*t[2]+b;
   return V({q:'Viết số thích hợp: '+a+' '+t[0]+' '+b+' '+t[1]+' = ? '+t[1],a:r+' '+t[1],n:r,fm:z=>z+' '+t[1],opts:U(r+' '+t[1],[(a*100+b)+' '+t[1],(a*10+b)+' '+t[1],(a*t[2])+' '+t[1],(t[2]!==60?a*60+b:a*100+b+t[2])+' '+t[1],((a+1)*t[2]+b)+' '+t[1]]),g:'1 '+t[0]+' = '+t[2]+' '+t[1]+' nên '+a+' '+t[0]+' = '+(a*t[2])+' '+t[1]+'.\n'+a+' '+t[0]+' '+b+' '+t[1]+' = '+(a*t[2])+' '+t[1]+' + '+b+' '+t[1]+' = '+r+' '+t[1]+'.'})}
  if(k===4){const t=P(TG5.slice(0,4)),a=R(1,9),b=R(1,t[2]-1),x=a*t[2]+b,r=a+' '+t[0]+' '+b+' '+t[1];
   return V({q:'Viết số thích hợp: '+x+' '+t[1]+' = ? '+t[0]+' ? '+t[1],a:r,opts:U(r,[(Math.floor(x/100)>0?Math.floor(x/100)+' '+t[0]+' '+(x%100)+' '+t[1]:null),(a+1)+' '+t[0]+' '+b+' '+t[1],a+' '+t[0]+' '+(b+10<t[2]?b+10:b-1)+' '+t[1],(a>1?a-1:a+2)+' '+t[0]+' '+b+' '+t[1]]),g:x+' : '+t[2]+' = '+a+' (dư '+b+').\nVậy '+x+' '+t[1]+' = '+r+'.'})}
  if(k===5){const y=P([R(101,2026),R(1001,2026),R(1801,2026),R(1,1000)]),c=Math.floor((y-1)/100)+1,r='Thế kỉ '+LAMA(c);
   return V({q:'Năm '+y+' thuộc thế kỉ nào?',a:r,opts:U(r,['Thế kỉ '+LAMA(c-1>0?c-1:c+2),'Thế kỉ '+LAMA(c+1),'Thế kỉ '+LAMA(c+2),'Thế kỉ '+LAMA(c+3)]),g:'Thế kỉ thứ nhất: từ năm 1 đến năm 100; thế kỉ thứ hai: từ năm 101 đến năm 200; …\nNăm '+y+' nằm trong khoảng từ năm '+((c-1)*100+1)+' đến năm '+(c*100)+' nên thuộc thế kỉ '+LAMA(c)+' (thế kỉ thứ '+c+').'})}
  {const t=P(TG5.slice(0,3)),a=R(1,6),b=R(1,t[2]-1),x=a*t[2]+b+P([-1,0,1])*R(0,1)*R(1,5),y=a*t[2]+b,ss=y>x?'>':y<x?'<':'=';
   return V({q:'Điền dấu >, <, = thích hợp: '+a+' '+t[0]+' '+b+' '+t[1]+' … '+x+' '+t[1],a:ss,opts:['>','<','='],g:'Đổi: '+a+' '+t[0]+' '+b+' '+t[1]+' = '+(a*t[2])+' '+t[1]+' + '+b+' '+t[1]+' = '+y+' '+t[1]+'.\n'+y+' '+t[1]+' '+ss+' '+x+' '+t[1]+'.\nVậy điền dấu '+ss+'.'})}
 },0.1);

 /* =============== LỚP 5 – Nhân, chia số đo thời gian với một số (nctg5) =============== */
 const TGD=[['giờ','phút',60],['phút','giây',60],['ngày','giờ',24],['năm','tháng',12]];
 const vt=(t,x)=>{const a=Math.floor(x/t[2]),b=x%t[2];return a&&b?a+' '+t[0]+' '+b+' '+t[1]:a?a+' '+t[0]:b+' '+t[1]};
 fix('5','nctg5',()=>{const k=R(0,5),t=P(TGD);
  if(k<=1){const a=R(1,9),b=R(1,t[2]-1),m=R(2,6),tot=(a*t[2]+b)*m,r=vt(t,tot),A=a*m,B=b*m;
   return V({q:'Tính: ('+a+' '+t[0]+' '+b+' '+t[1]+') × '+m,a:r,opts:U(r,[vt(t,tot+t[2]),vt(t,Math.max(1,tot-t[2])),vt(t,(a*t[2]+b)*(m+1)),A+' '+t[0]+' '+b+' '+t[1]]),g:'('+a+' '+t[0]+' '+b+' '+t[1]+') × '+m+' = '+A+' '+t[0]+' '+B+' '+t[1]+(B>=t[2]?'\nVì '+B+' '+t[1]+' = '+vt(t,B)+' nên '+A+' '+t[0]+' '+B+' '+t[1]+' = '+r+'.':'.')+'\nVậy kết quả là '+r+'.'})}
  if(k===2){const m=R(2,6),a=R(1,6),b=R(1,t[2]-1),res=a*t[2]+b,tot=res*m,r=vt(t,res),A=Math.floor(tot/t[2]),B=tot%t[2];
   return V({q:'Tính: ('+vt(t,tot)+') : '+m,a:r,opts:U(r,[vt(t,res+t[2]),vt(t,res+5),vt(t,res>5?res-5:res+10),vt(t,res+2*t[2])]),g:(A%m===0?'Chia lần lượt: '+A+' '+t[0]+' : '+m+' = '+(A/m)+' '+t[0]+'; '+B+' '+t[1]+' : '+m+' = '+(B/m)+' '+t[1]+'.':A+' '+t[0]+' : '+m+' = '+Math.floor(A/m)+' '+t[0]+' (dư '+(A%m)+' '+t[0]+').\nĐổi '+(A%m)+' '+t[0]+' = '+((A%m)*t[2])+' '+t[1]+'; '+((A%m)*t[2])+' '+t[1]+' + '+B+' '+t[1]+' = '+((A%m)*t[2]+B)+' '+t[1]+'.\n'+((A%m)*t[2]+B)+' '+t[1]+' : '+m+' = '+(((A%m)*t[2]+B)/m)+' '+t[1]+'.')+'\nVậy kết quả là '+r+'.'})}
  if(k===3){const tg=TGD[P([0,1])],a=R(0,2),b=R(5,tg[2]-1),m=R(3,8),C=tg[0]==='giờ'?P([['Một người thợ làm xong một sản phẩm hết','Hỏi người đó làm '+m+' sản phẩm như thế hết bao nhiêu thời gian?'],['Mỗi ngày, cô Lan làm việc ở xưởng','Hỏi '+m+' ngày cô Lan làm việc bao nhiêu thời gian?'],['Một chuyến xe buýt chạy hết một vòng tuyến mất','Hỏi xe chạy '+m+' vòng như thế hết bao nhiêu thời gian (không kể thời gian nghỉ)?']]):P([['Một vận động viên chạy mỗi vòng sân hết','Hỏi chạy '+m+' vòng như thế hết bao nhiêu thời gian?'],['Mỗi lượt quay của chiếc đu quay kéo dài','Hỏi '+m+' lượt quay như thế kéo dài bao lâu?']]);if(a===0&&tg[0]==='giờ')return null;
   const x=a*tg[2]+b,r=vt(tg,x*m);return V({q:C[0]+' '+vt(tg,x)+'. '+C[1],a:r,opts:U(r,[vt(tg,x*m+tg[2]),vt(tg,x*(m-1)),vt(tg,x*m-tg[2]>0?x*m-tg[2]:x*m+2*tg[2])]),g:'Bài giải\nThời gian cần tìm là:\n'+vt(tg,x)+' × '+m+' = '+r+'\nĐáp số: '+r+'.'})}
  if(k===4){const tg=TGD[P([0,1])],res=R(tg[2]/2,tg[2]*3),m=R(3,6),tot=res*m,C=tg[0]==='giờ'?['Một người thợ làm '+m+' sản phẩm hết','Hỏi trung bình làm một sản phẩm hết bao nhiêu thời gian?']:['Một bạn chạy '+m+' vòng quanh sân hết','Hỏi trung bình chạy mỗi vòng hết bao nhiêu thời gian?'];
   const r=vt(tg,res);return V({q:C[0]+' '+vt(tg,tot)+'. '+C[1],a:r,opts:U(r,[vt(tg,res+tg[2]/2),vt(tg,res>10?res-10:res+10),vt(tg,res*2),vt(tg,res+tg[2]),vt(tg,res+5)]),g:'Bài giải\nThời gian trung bình làm (chạy) một lần là:\n'+vt(tg,tot)+' : '+m+' = '+r+'\nĐáp số: '+r+'.'})}
  {const x=P([1.5,2.5,3.5,1.2,2.4,0.5,1.25,4.5]),m=R(2,6),r=Math.round(x*m*100)/100,u=P(['giờ','phút','ngày']);
   return V({q:'Tính: '+tp(x)+' '+u+' × '+m,a:tp(r)+' '+u,n:r,fm:z=>tp(z)+' '+u,opts:U(tp(r)+' '+u,[tp(r+1)+' '+u,tp(Math.round((x+m)*100)/100)+' '+u,tp(Math.round(r*10)/100)+' '+u,tp(r*10)+' '+u]),g:'Nhân số đo với '+m+' như nhân số thập phân với số tự nhiên rồi ghi đơn vị:\n'+tp(x)+' '+u+' × '+m+' = '+tp(r)+' '+u+'.'})}
 },0.1);

 /* =============== LỚP 5 – Biểu đồ hình quạt tròn (bdquat5) =============== */
 const CD5=[['Kết quả khảo sát môn học yêu thích của học sinh khối 5','học sinh',['Toán','Tiếng Việt','Khoa học','Tiếng Anh']],['Kết quả khảo sát môn thể thao yêu thích của học sinh lớp 5','học sinh',['Bóng đá','Cầu lông','Bơi','Cờ vua']],['Phương tiện đến trường của học sinh một trường','học sinh',['Đi bộ','Xe đạp','Xe máy (bố mẹ đưa)','Xe buýt']],['Các loại sách trong thư viện của trường','cuốn sách',['Truyện','Sách tham khảo','Sách khoa học','Báo và tạp chí']],['Các loại cây trồng ở vườn trường','cây',['Cây ăn quả','Cây bóng mát','Cây hoa','Cây thuốc']],['Kết quả xếp loại cuối năm của học sinh một trường','học sinh',['Hoàn thành tốt','Hoàn thành','Chưa hoàn thành']]];
 const mkPT=n=>{for(let t=0;t<40;t++){const p=[];let s=0;for(let i=0;i<n-1;i++){const x=5*R(1,Math.min(12,(100-s)/5-(n-1-i)));p.push(x);s+=x}const last=100-s;if(last>=5){p.push(last);if(new Set(p).size===p.length)return p}}return null};
 fix('5','bdquat5',()=>{const k=R(0,6),cd=P(CD5),n=cd[2].length===3?3:R(3,4),ten=cd[2].slice(0,n),p=mkPT(n);if(!p)return null;
  const N=20*R(5,40),S=p.map(x=>x*N/100),ma='@img:bdtron:'+ten.map((t,i)=>t+'='+p[i]).join(','),sim=n===3?{id:'th5_quat',v:{tong:N,p1:p[0],p2:p[1],p3:p[2]}}:null,dv=cd[1];
  if(k<=1){const i=R(0,n-1);
   return V({q:'Biểu đồ hình quạt tròn bên biểu diễn '+cd[0].charAt(0).toLowerCase()+cd[0].slice(1)+'. Biết tổng số '+dv+' là '+so(N)+'. Hỏi có bao nhiêu '+dv+' thuộc nhóm "'+ten[i]+'"?',a:so(S[i])+' '+dv,n:S[i],fm:z=>so(z)+' '+dv,g:'Bài giải\nNhóm "'+ten[i]+'" chiếm '+p[i]+'% tổng số '+dv+'.\nSố '+dv+' thuộc nhóm "'+ten[i]+'" là:\n'+so(N)+' : 100 × '+p[i]+' = '+so(S[i])+' ('+dv+')\nĐáp số: '+so(S[i])+' '+dv+'.'},ma,sim)}
  if(k===2){const ln=R(0,1),v=ln?Math.max(...p):Math.min(...p),i=p.indexOf(v);
   return V({q:'Biểu đồ hình quạt tròn bên biểu diễn '+cd[0].charAt(0).toLowerCase()+cd[0].slice(1)+'. Nhóm nào chiếm tỉ lệ '+(ln?'lớn':'bé')+' nhất?',a:ten[i],opts:ten.slice(0,4),g:'Đọc biểu đồ: '+ten.map((t,j)=>t+' '+p[j]+'%').join('; ')+'.\nSo sánh các tỉ số phần trăm: nhóm "'+ten[i]+'" chiếm '+(ln?'nhiều':'ít')+' nhất ('+v+'%).'},ma,sim)}
  if(k===3){const i=R(0,n-1),j=(i+R(1,n-1))%n;if(p[i]===p[j])return null;const a=p[i]>p[j]?i:j,b=a===i?j:i,h=S[a]-S[b];
   return V({q:'Biểu đồ hình quạt tròn bên biểu diễn '+cd[0].charAt(0).toLowerCase()+cd[0].slice(1)+', tổng số '+dv+' là '+so(N)+'. Số '+dv+' nhóm "'+ten[a]+'" nhiều hơn nhóm "'+ten[b]+'" bao nhiêu '+dv+'?',a:so(h)+' '+dv,n:h,fm:z=>so(z)+' '+dv,g:'Bài giải\nNhóm "'+ten[a]+'" nhiều hơn nhóm "'+ten[b]+'": '+p[a]+'% − '+p[b]+'% = '+(p[a]-p[b])+'% tổng số '+dv+'.\nSố '+dv+' nhiều hơn là:\n'+so(N)+' : 100 × '+(p[a]-p[b])+' = '+so(h)+' ('+dv+')\nĐáp số: '+so(h)+' '+dv+'.'},ma,sim)}
  if(k===4){const i=R(0,n-1),ma2='@img:bdtron:'+ten.map((t,j)=>t+'='+(j===i?'?':p[j])).join(',');
   return V({q:'Biểu đồ hình quạt tròn bên biểu diễn '+cd[0].charAt(0).toLowerCase()+cd[0].slice(1)+'. Nhóm "'+ten[i]+'" chiếm bao nhiêu phần trăm?',a:p[i]+'%',n:p[i],fm:z=>z+'%',g:'Cả hình tròn biểu diễn 100%.\nNhóm "'+ten[i]+'" chiếm:\n100% − '+p.filter((x,j)=>j!==i).map(x=>x+'%').join(' − ')+' = '+p[i]+'%\nĐáp số: '+p[i]+'%.'},ma2)}
  if(k===5){const i=R(0,n-1);
   return V({q:'Biểu đồ hình quạt tròn bên biểu diễn '+cd[0].charAt(0).toLowerCase()+cd[0].slice(1)+'. Biết nhóm "'+ten[i]+'" có '+so(S[i])+' '+dv+'. Hỏi tổng số '+dv+' là bao nhiêu?',a:so(N)+' '+dv,n:N,fm:z=>so(z)+' '+dv,g:'Bài giải\nNhóm "'+ten[i]+'" chiếm '+p[i]+'% tổng số '+dv+', ứng với '+so(S[i])+' '+dv+'.\nTổng số '+dv+' là:\n'+so(S[i])+' : '+p[i]+' × 100 = '+so(N)+' ('+dv+')\nĐáp số: '+so(N)+' '+dv+'.'},ma,sim)}
  {const i=R(0,n-1),j=(i+R(1,n-1))%n,t=R(0,1),st=t?'Nhóm "'+ten[i]+'" chiếm '+p[i]+'%.':'Nhóm "'+ten[i]+'" chiếm '+p[j]+'%.';if(!t&&p[i]===p[j])return null;
   return V({q:'Đúng hay sai? Theo biểu đồ hình quạt tròn bên ('+cd[0].charAt(0).toLowerCase()+cd[0].slice(1)+'): '+st,a:t?'Đúng':'Sai',opts:DS,g:'Đọc biểu đồ: nhóm "'+ten[i]+'" chiếm '+p[i]+'%.\nVậy câu trên '+(t?'đúng':'sai')+'.'},ma,sim)}
 },0.1);

 /* =============== LỚP 5 – Hình khai triển của hình lập phương, hình hộp chữ nhật (khaitrien5) =============== */
 /* gấp hình: lăn khối lập phương qua các ô (mặt: 0 đáy,1 nắp,2 bắc,3 nam,4 đông,5 tây) → nhãn mặt của từng ô; hợp lệ khi đủ 6 mặt khác nhau */
 const gap=C=>{const key=c=>c[0]+','+c[1],ma=new Map(C.map((c,i)=>[key(c),i]));if(ma.size!==6)return null;const F=new Array(6).fill(-1);const st=[[0,[0,1,2,3,4,5]]];F[0]=0;const seen=new Set([0]);
  while(st.length){const [i,o]=st.pop();const [x,y]=C[i];const nb=[[1,0,'e'],[-1,0,'w'],[0,-1,'n'],[0,1,'s']];for(const [dx2,dy,d] of nb){const j=ma.get((x+dx2)+','+(y+dy));if(j==null||seen.has(j))continue;const [b,t,n,s,e,w]=o;let q;
   if(d==='e')q=[e,w,n,s,t,b];else if(d==='w')q=[w,e,n,s,b,t];else if(d==='n')q=[n,s,t,b,e,w];else q=[s,n,b,t,e,w];seen.add(j);F[j]=q[0];st.push([j,q])}}
  if(seen.size!==6||new Set(F).size!==6)return null;return F};
 const NET=[[[0,1],[1,1],[2,1],[3,1],[0,0],[0,2]],[[0,1],[1,1],[2,1],[3,1],[0,0],[1,2]],[[0,1],[1,1],[2,1],[3,1],[0,0],[2,2]],[[0,1],[1,1],[2,1],[3,1],[0,0],[3,2]],[[0,1],[1,1],[2,1],[3,1],[1,0],[1,2]],[[0,1],[1,1],[2,1],[3,1],[1,0],[2,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]]];
 const SAI=[[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0],[3,0],[4,0],[2,1]],[[0,1],[1,1],[2,1],[3,1],[0,0],[1,0]],[[0,1],[1,1],[2,1],[3,1],[1,0],[2,0]],[[0,0],[1,0],[1,1],[2,1],[2,0],[3,1]],[[0,0],[0,1],[1,1],[2,1],[2,0],[1,2]],[[0,1],[1,1],[2,1],[0,0],[2,0],[1,2]],[[0,0],[1,0],[2,0],[3,0],[0,1],[3,1]],[[1,0],[0,1],[1,1],[2,1],[1,2],[1,3]].map(c=>c),[[0,0],[1,0],[2,0],[1,1],[1,2],[2,2]]].filter(C=>!gap(C));
 const bienHinh=C=>{const r=R(0,3),f=R(0,1);let D=C.map(([x,y])=>{let a=x,b=y;if(f)a=-a;for(let i=0;i<r;i++){const t=a;a=-b;b=t}return [a,b]});const mx=Math.min(...D.map(c=>c[0])),my=Math.min(...D.map(c=>c[1]));D=D.map(([x,y])=>[x-mx,y-my]);return D.every(([x,y])=>x<=7&&y<=7)?D:C};
 const mau=(C,to)=>C.map((c,i)=>c[0]+','+c[1]+(to&&to.includes(i)?'*':'')).join(';');
 fix('5','khaitrien5',()=>{const k=R(0,6),LB='abc';
  if(k<=1){const nn=R(2,3),di=R(0,nn-1),ds=[];const ok=bienHinh(P(NET));const sai=SH(SAI).slice(0,nn-1).map(bienHinh);for(let i=0,j=0;i<nn;i++)ds.push(i===di?ok:sai[j++]);if(ds.some(C=>!C)||gap(ok)==null||ds.filter(C=>gap(C)).length!==1)return null;
   const ng=k===1&&nn===3;if(ng){/* hỏi hình KHÔNG gấp được: 2 đúng 1 sai */const ok2=bienHinh(P(NET)),s1=bienHinh(P(SAI));const d2=SH([[ok,1],[ok2,1],[s1,0]]),i0=d2.findIndex(z=>!z[1]);if(mau(ok)===mau(ok2))return null;
    return V({q:'Trong các hình a), b), c) dưới đây, hình nào KHÔNG gấp được thành hình lập phương?',a:'Hình '+LB[i0],opts:['Hình a','Hình b','Hình c'],g:'Gấp thử từng hình theo các cạnh chung: '+d2.map((z,i)=>'hình '+LB[i]+(z[1]?' gấp được thành hình lập phương':' có hai mặt chồng lên nhau, không gấp được')).join('; ')+'.\nVậy hình '+LB[i0]+' không gấp được thành hình lập phương.'},'@img:s6_khaitrien:'+d2.map(z=>mau(z[0])).join('|'))}
   return V({q:'Hình nào dưới đây là hình khai triển của hình lập phương (gấp được thành hình lập phương)?',a:'Hình '+LB[di],opts:['Hình a','Hình b','Hình c'].slice(0,nn),g:'Hình khai triển của hình lập phương gồm 6 hình vuông bằng nhau, khi gấp lại thì không có hai mặt nào chồng lên nhau.\n'+ds.map((C,i)=>'Hình '+LB[i]+(i===di?': gấp được thành hình lập phương':': gấp lại có hai mặt chồng lên nhau')).join('; ')+'.\nVậy chọn hình '+LB[di]+'.'},'@img:s6_khaitrien:'+ds.map(C=>mau(C)).join('|'))}
  if(k===2){const ok=R(0,1),C=bienHinh(ok?P(NET):P(SAI));
   return V({q:'Hình bên gồm 6 hình vuông bằng nhau. Có thể gấp hình bên thành một hình lập phương không?',a:ok?'Có':'Không',opts:CK,g:ok?'Gấp theo các cạnh chung, 6 hình vuông tạo thành 6 mặt của hình lập phương, không có mặt nào chồng lên nhau.\nVậy gấp được.':'Khi gấp theo các cạnh chung, có hai hình vuông chồng lên cùng một mặt và còn một mặt bị hở.\nVậy không gấp được thành hình lập phương.'},'@img:s6_khaitrien:'+mau(C))}
  if(k===3){const C=bienHinh(P(NET)),F=gap(C);if(!F)return null;const i=R(0,5),j0=R(0,1);let j;const opp=F.indexOf(F[i]^1);if(j0){j=opp}else{const ks=[0,1,2,3,4,5].filter(x=>x!==i&&x!==opp);j=P(ks)}
   return V({q:'Gấp hình khai triển bên thành hình lập phương. Hai mặt được tô đậm có đối diện nhau (song song với nhau) không?',a:j===opp?'Có':'Không',opts:CK,g:'Trong hình lập phương, mỗi mặt có đúng một mặt đối diện; hai mặt có chung cạnh thì không đối diện.\nGấp thử hình khai triển: '+(j===opp?'hai mặt tô đậm nằm đối diện nhau.':'hai mặt tô đậm có chung một cạnh khi gấp, nên không đối diện.')},'@img:s6_khaitrien:'+mau(C,[i,j]))}
  if(k===4){const a=R(2,15),C=bienHinh(P(NET)),S=6*a*a;
   return V({q:'Hình bên là hình khai triển của một hình lập phương có cạnh '+a+' cm. Tính diện tích của hình khai triển đó.',a:so(S)+' cm²',n:S,fm:z=>so(z)+' cm²',opts:U(so(S)+' cm²',[so(4*a*a)+' cm²',so(a*a)+' cm²',so(a*a*a)+' cm²',so(5*a*a)+' cm²',so(6*a)+' cm²']),g:'Bài giải\nHình khai triển gồm 6 hình vuông cạnh '+a+' cm.\nDiện tích một hình vuông là:\n'+a+' × '+a+' = '+(a*a)+' (cm²)\nDiện tích hình khai triển là:\n'+(a*a)+' × 6 = '+so(S)+' (cm²)\nĐáp số: '+so(S)+' cm².'},'@img:s6_khaitrien:'+mau(C),simLP(a))}
  if(k===5){const a=R(4,12),b=R(2,a-1),c=R(2,10);if(c===a||c===b)return null;const t=P([[a,b,'mặt đáy'],[a,c,'mặt bên (dài × cao)'],[b,c,'mặt bên (rộng × cao)']]);
   return V({q:'Hình hộp chữ nhật (như hình) có chiều dài '+a+' cm, chiều rộng '+b+' cm, chiều cao '+c+' cm. Hình khai triển của nó có mấy hình chữ nhật kích thước '+t[0]+' cm × '+t[1]+' cm?',a:'2 hình',n:2,fm:z=>z+' hình',opts:['2 hình','1 hình','4 hình','6 hình'],g:'Hình hộp chữ nhật có 6 mặt, gồm 3 cặp mặt đối diện bằng nhau.\nHình chữ nhật '+t[0]+' cm × '+t[1]+' cm là '+t[2]+', có 2 mặt như vậy (hai mặt đối diện).\nVậy có 2 hình.'},'@img:n05_hop:'+a+':'+b+':'+c,{id:'th5_hop',v:{a:Math.min(a,12),b:Math.min(b,12),c:Math.min(c,12),lop:Math.min(c,12)}})}
  {const a=R(3,12),b=R(2,a-1),c=R(2,9),S=2*(a*b+a*c+b*c);
   return V({q:'Cắt rời các mặt của một hộp giấy hình hộp chữ nhật (như hình) có chiều dài '+a+' cm, chiều rộng '+b+' cm, chiều cao '+c+' cm để được hình khai triển. Tính diện tích hình khai triển đó (không tính mép dán).',a:so(S)+' cm²',n:S,fm:z=>so(z)+' cm²',opts:U(so(S)+' cm²',[so(2*(a+b)*c)+' cm²',so(a*b*c)+' cm²',so(a*b+a*c+b*c)+' cm²',so(2*(a+b)*c+a*b)+' cm²',so(S+2*a*b)+' cm²']),g:'Bài giải\nHình khai triển gồm 6 mặt của hình hộp, diện tích bằng diện tích toàn phần.\nDiện tích xung quanh là:\n('+a+' + '+b+') × 2 × '+c+' = '+so(2*(a+b)*c)+' (cm²)\nDiện tích hai đáy là:\n'+a+' × '+b+' × 2 = '+so(2*a*b)+' (cm²)\nDiện tích hình khai triển là:\n'+so(2*(a+b)*c)+' + '+so(2*a*b)+' = '+so(S)+' (cm²)\nĐáp số: '+so(S)+' cm².'},'@img:n05_hop:'+a+':'+b+':'+c)}
 },0.1);
})();
;
/* va_67.js – vá bộ sinh Toán cũ lớp 6 và lớp 7: tăng biến tấu, thêm trắc nghiệm, sửa lỗi kiểm định (t7_tgbangnhau sinh tam giác không tồn tại – sửa tận gốc).
   Tự biên soạn theo dạng bài SGK Toán 6, Toán 7 – KNTT (chỉ học DẠNG, không chép chữ/ảnh SGK).
   Mỗi bộ: giữ dạng cũ (g0, ~10–15%), thêm nhiều dạng mới đúng bài; câu mới tự mang hình (img + imgId), lời giải (g), phương án TN (n/fm hoặc opts).
   Câu mới gắn cờ _v → luật HG/SG cũ (đọc chữ trong đề bằng regex) không áp lên câu mới. Mọi vòng lặp có giới hạn. */
(function(){if(typeof TOAN==='undefined')return;const G=(L,id)=>(TOAN[L]||[]).find(s=>s.id===id);
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[Math.floor(Math.random()*a.length)];
 const SH=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
 /* số: dấu phẩy thập phân, khoảng trắng nghìn, dấu trừ "–" */
 const so=x=>{x=Math.round(x*1000)/1000;const ng=x<0;let [i,d]=String(Math.abs(x)).split('.');if(i.length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (ng?'–':'')+i+(d?','+d:'')};
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);for(let k=0;k<60&&b;k++){const t=a%b;a=b;b=t}return a||1};
 const frs=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q);p/=g;q/=g;return q===1?so(p):(p<0?'–':'')+Math.abs(p)+'/'+q};
 const HM=sp=>{try{return (typeof anhTheoMa==='function'&&anhTheoMa(sp))||''}catch(e){return ''}};
 const U=(r,ds)=>{const o=[String(r)];for(const d of ds){if(o.length>=4)break;const t=d==null?'':String(d);if(t&&!o.includes(t))o.push(t)}return o};
 const DS=['Đúng','Sai'],CK=['Có','Không'];
 /* giá trị của chuỗi phân số/số ("–3/4", "-2", "0,5") – để loại phương án nhiễu TRÙNG GIÁ TRỊ với đáp án */
 const VF=z=>{const t=String(z).replace(/[–−]/g,'-').replace(',','.').trim();const m=t.match(/^(-?[\d.]+)(?:\/(\d+))?$/);return m?(+m[1])/(m[2]?+m[2]:1):NaN};
 const KHACGT=(r,ds)=>ds.filter(z=>{const a=VF(z),b=VF(r);return !(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-12)&&String(z)!==String(r)});
 const SUPD={'-':'⁻',0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹'};const sp=n=>String(n).split('').map(c=>SUPD[c]||c).join('');
 const cm=z=>so(z)+' cm';
 const boc=id=>{if(typeof HG!=='undefined'){const h=HG[id];HG[id]=it=>it&&it._v?'':(typeof h==='function'?h(it):'')}
  if(typeof SG!=='undefined'){const s=SG[id];SG[id]=it=>it&&it._v?null:(typeof s==='function'?s(it):null)}
  if(typeof LG!=='undefined'&&typeof LG[id]==='function'){const l=LG[id];LG[id]=it=>it&&it._v&&it.g?it.g:l(it)}};
 const NOPT=(n,fm)=>{fm=fm||so;const c=[n+1,n-1,n+2,2*n,n+3,n*3,n/2].filter(x=>x>0&&x!==n&&Number.isInteger(x)===Number.isInteger(n));return U(fm(n),SH(c).map(fm))};
 const DEG=o=>{if(o.opts||typeof o.n!=='number'||String(o.a).trim()!==o.n+'°'||!(o.n>0&&o.n<180))return false;const n=o.n,c=[180-n,n+10,n-10,n+5,n-5,n+20,n-20,90-n].filter(v=>v>=5&&v<180&&v!==n&&Number.isInteger(v));const x=U(String(o.a),SH(c).map(v=>v+'°'));if(x.length>=4){o.opts=x;return true}return false};
 const I=o=>{o._v=1;DEG(o);if(typeof o.n==='number'&&!o.opts&&o.n>0&&(o.n<=2||o.n===10||o.n===100)){o.opts=NOPT(o.n,o.fm);o.a=(o.fm||so)(o.n)}if(o.sp){const s=o.sp.startsWith('@img:')?o.sp:'@img:'+o.sp;const im=HM(s);if(im){o.img=im;o.imgId=s}delete o.sp}return o};
 const fixN=o=>{try{if(DEG(o))return;if(o.opts||typeof o.n!=='number'||!(o.n>0)||!(o.n<=2||o.n===10||o.n===100))return;const A=String(o.a),f0=o.fm||so,h=f0(o.n),i=A.indexOf(h);if(i<0)return;const pre=A.slice(0,i),suf=A.slice(i+h.length),fm=z=>pre+f0(z)+suf;const x=NOPT(o.n,fm);if(x.length>=4&&x[0]===A)o.opts=x}catch(e){}};
 /* VA: thay gen – giữ dạng cũ (g0) với xác suất p; còn lại chọn một dạng mới theo trọng số. needImg: bộ cũ luôn có hình → câu mới thiếu hình thì sinh lại */
 const VA=(L,id,p,ds,needImg,post,g0x)=>{const s=G(L,id);if(!s)return;const g0=g0x||s.gen;boc(id);const W=ds.reduce((t,d)=>t+d[0],0);
  s.gen=function(){if(Math.random()<p){const o=g0.call(this);if(o&&post&&!o.opts){try{const x=post(o);if(x&&x.length>=3&&x.includes(String(o.a)))o.opts=x}catch(e){}}if(o)fixN(o);return o}
   for(let k=0;k<40;k++){let x=Math.random()*W,fn=ds[ds.length-1][1];for(const d of ds){if(x<d[0]){fn=d[1];break}x-=d[0]}let r=null;try{r=fn()}catch(e){r=null}
    if(r&&r.q!=null&&r.a!=null){I(r);if(!needImg||r.img)return r}}return g0.call(this)}};
 /* ===== hình phẳng tổng quát n11_h: dựng từ điểm + lệnh ===== */
 const r3=v=>Math.round(v*1000)/1000;
 const HID='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('').map(c=>'_'+c);
 const FIG=()=>{const pts={},cmd=[];let h=0;const F={
   pt(n,x,y){pts[n]=[x,y];return n},get(n){return pts[n]},hid(x,y){const n=HID[h++];pts[n]=[x,y];return n},c(s){if(s)cmd.push(s);return F},
   /* vạch đánh dấu điểm trên đường thẳng nằm ngang (vạch đứng, cao e) */
   tick(n,e){const p=pts[n];const a=F.hid(p[0],p[1]-e),b=F.hid(p[0],p[1]+e);cmd.push('s~'+a+b);return F},
   /* dấu × đánh dấu điểm tự do */
   dot(n,e){const p=pts[n];const a=F.hid(p[0]-e,p[1]-e),b=F.hid(p[0]+e,p[1]+e),c=F.hid(p[0]-e,p[1]+e),d=F.hid(p[0]+e,p[1]-e);cmd.push('s~'+a+b,'s~'+c+d);return F},
   up(n){cmd.push('o~'+n+'~0,1');return F},
   code(){return 'n11_h:'+Object.keys(pts).map(k=>k+'='+r3(pts[k][0])+','+r3(pts[k][1])).join(';')+'|'+cmd.join(';')}};return F};
 /* các điểm thẳng hàng trên một đường nằm ngang: ds=[[tên,x]], kieu: 'doan' (đoạn từ điểm đầu đến cuối) | 'dt' (đường thẳng, kéo dài hai phía) | 'tia' (tia gốc điểm đầu) */
 const THANG=(ds,kieu,lb,kk)=>{const F=FIG();const xs=ds.map(d=>d[1]),x0=Math.min(...xs),x1=Math.max(...xs),W=(x1-x0)||1,e=W*0.025;
  ds.forEach(d=>{F.pt(d[0],d[1],0);F.up(d[0])});
  const so_=ds.slice().sort((a,b)=>a[1]-b[1]);
  if(kieu==='dt'){const a=F.hid(x0-W*0.15,0),b=F.hid(x1+W*0.15,0);F.c('s~'+a+b)}
  else if(kieu==='tia'){const b=F.hid(x1+W*0.2,0);F.c('s~'+so_[0][0]+b);F.c('c~(tia Ox)')}
  else{for(let i=0;i+1<so_.length;i++)F.c('s~'+so_[i][0]+so_[i+1][0])}
  ds.forEach(d=>F.tick(d[0],e));(lb||[]).forEach(l=>F.c('l~'+l[0]+'~'+l[1]+(l[2]?'~0~36':'')));(kk||[]).forEach(k=>{/* vạch bằng nhau dạng gạch xiên (khác vạch đánh dấu điểm) */const u=F.get(k[0][0]),v=F.get(k[0][1]);if(!u||!v)return;const c=Math.max(1,Math.min(3,+k[1]||1)),mx=(u[0]+v[0])/2;
   for(let i=0;i<c;i++){const o=(i-(c-1)/2)*e*0.7,a=F.hid(mx+o-e*0.3,-e*0.6),b=F.hid(mx+o+e*0.3,e*0.6);F.c('s~'+a+b)}});return F.code()};
 const triS=(a,b,c)=>{/* BC=a, CA=b, AB=c → B(0,0), C(a,0), A */const x=(c*c-b*b+a*a)/(2*a),y=Math.sqrt(Math.max(c*c-x*x,0));return {A:[x,y],B:[0,0],C:[a,0]}};
 const tgOK=(a,b,c)=>a>0&&b>0&&c>0&&a+b>c&&a+c>b&&b+c>a;
 const gocMin=(a,b,c)=>{const f=(x,y,z)=>Math.acos(Math.max(-1,Math.min(1,(y*y+z*z-x*x)/(2*y*z))))*180/Math.PI;return Math.min(f(a,b,c),f(b,c,a),f(c,a,b))};
 const tgDep=(a,b,c)=>tgOK(a,b,c)&&gocMin(a,b,c)>=22;
 /* hai tam giác bằng nhau cạnh nhau (S: 3 đỉnh), tên n1, n2; ex: lệnh thêm */
 const TWO=(S,n1,n2,ex)=>{const xs=S.map(p=>p[0]),x0=Math.min(...xs),w=Math.max(...xs)-x0,gap=Math.max(w*0.35,0.8);const pts={};
  S.forEach((p,i)=>{pts[n1[i]]=[p[0]-x0,p[1]];pts[n2[i]]=[p[0]-x0+w+gap,p[1]]});
  const c=['s~'+n1[0]+n1[1],'s~'+n1[1]+n1[2],'s~'+n1[2]+n1[0],'s~'+n2[0]+n2[1],'s~'+n2[1]+n2[2],'s~'+n2[2]+n2[0]].concat(ex||[]);
  return 'n11_h:'+Object.keys(pts).map(k=>k+'='+r3(pts[k][0])+','+r3(pts[k][1])).join(';')+'|'+c.join(';')};
 const TRI=(S,n,ex)=>{const pts={};S.forEach((p,i)=>{pts[n[i]]=p});const c=['s~'+n[0]+n[1],'s~'+n[1]+n[2],'s~'+n[2]+n[0]].concat(ex||[]);
  return 'n11_h:'+Object.keys(pts).map(k=>k+'='+r3(pts[k][0])+','+r3(pts[k][1])).join(';')+'|'+c.join(';')};
 const POLY=(pts,ex)=>{const ks=Object.keys(pts);const c=ks.map((k,i)=>'s~'+k+ks[(i+1)%ks.length]).concat(ex||[]);
  return 'n11_h:'+ks.map(k=>k+'='+r3(pts[k][0])+','+r3(pts[k][1])).join(';')+'|'+c.join(';')};
 const isP=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true};
 const TEN=(k,bo)=>{const L=(bo||'ABCDEFGHIKMNOPQRST').split('');return SH(L).slice(0,k)};
 const TEN3=[['A','B','C'],['D','E','F'],['M','N','P'],['H','I','K'],['E','F','G'],['P','Q','R'],['M','N','Q'],['O','P','Q']];
 const TEN4=[['A','B','C','D'],['M','N','P','Q'],['E','F','G','H'],['P','Q','R','S']];
 const NG=['An','Bình','Chi','Dũng','Hà','Lan','Minh','Nam','Mai','Hùng','Linh','Tú','Vy','Khoa','Ngọc','Phúc'];
 /* sự kiện trên thẻ số 1..n: [mô tả, danh sách kết quả thuận lợi] */
 const CARDEV=n=>{const all=[...Array(n).keys()].map(i=>i+1),k=R(0,8);
  if(k===0)return ['là số chẵn',all.filter(x=>x%2===0)];if(k===1)return ['là số lẻ',all.filter(x=>x%2===1)];
  if(k===2){const m=P([3,4,5]);return ['chia hết cho '+m,all.filter(x=>x%m===0)]}if(k===3)return ['là số nguyên tố',all.filter(isP)];
  if(k===4){const a=R(2,n-2);return ['lớn hơn '+a,all.filter(x=>x>a)]}if(k===5){const a=R(2,n-1);return ['nhỏ hơn '+a,all.filter(x=>x<a)]}
  if(k===6){const a=R(2,n-2);return ['không vượt quá '+a,all.filter(x=>x<=a)]}if(k===7){const m=P([6,8,10,12]);return ['là ước của '+m,all.filter(x=>m%x===0)]}
  return n>=10?['là số có hai chữ số',all.filter(x=>x>=10)]:['là bội của 3',all.filter(x=>x%3===0)]};
 const SODEM=['0','1','2','3','4','5','6','vô số'];

 /* ================= LỚP 6 ================= */

 /* ---- t6_tructdx: hình có trục đối xứng ---- */
 {const TDG={3:'tam giác đều',4:'hình vuông',5:'ngũ giác đều',6:'lục giác đều',8:'bát giác đều'};
  const hcn=(n,a,b,ex)=>POLY({[n[0]]:[0,b],[n[1]]:[a,b],[n[2]]:[a,0],[n[3]]:[0,0]},ex);
  const lb4=(n,a,b)=>['l~'+n[0]+n[1]+'~'+cm(a),'l~'+n[1]+n[2]+'~'+cm(b)];
  VA('6','t6_tructdx',.12,[
   [2,()=>{const k=P([3,4,6]),t=TDG[k];return {q:`${P(['Hình vẽ là một','Cho'])} ${t}. ${t[0].toUpperCase()+t.slice(1)} có bao nhiêu trục đối xứng?`,a:String(k),opts:U(String(k),SH(['1','2',String(k-1),String(k+1),'vô số','0'])),sp:'n12_deu:'+k,
     g:`${k===3?'Tam giác đều có 3 trục đối xứng: mỗi trục đi qua một đỉnh và trung điểm cạnh đối diện.':k===4?'Hình vuông có 4 trục đối xứng: hai đường chéo và hai đường thẳng nối trung điểm các cặp cạnh đối.':'Lục giác đều có 6 trục đối xứng: 3 đường chéo chính và 3 đường thẳng nối trung điểm các cặp cạnh đối.'}\nVậy có ${k} trục đối xứng.`}}],
   [3,()=>{const n=P(TEN4);let a=R(3,9),b=R(2,8);if(a===b)a++;return {q:`Hình chữ nhật ${n.join('')} có ${n[0]}${n[1]} = ${a} cm, ${n[1]}${n[2]} = ${b} cm. Hình chữ nhật này có bao nhiêu trục đối xứng?`,a:'2',opts:U('2',SH(['4','1','0','vô số'])),sp:hcn(n,a,b,lb4(n,a,b)),
     g:`Hình chữ nhật (không phải hình vuông) có 2 trục đối xứng: hai đường thẳng đi qua trung điểm của hai cặp cạnh đối.\nHai đường chéo KHÔNG phải trục đối xứng.\nVậy có 2 trục đối xứng.`}}],
   [3,()=>{const n=P(TEN3);let b=R(3,8),l=R(4,9);if(2*l<=b+1||l===b)l=b+R(1,3);const h=Math.sqrt(l*l-b*b/4);
     return {q:`Tam giác ${n.join('')} cân tại ${n[0]} có ${n[0]}${n[1]} = ${n[0]}${n[2]} = ${l} cm, ${n[1]}${n[2]} = ${b} cm. Tam giác này có bao nhiêu trục đối xứng?`,a:'1',opts:U('1',SH(['0','2','3'])),sp:TRI([[b/2,h],[0,0],[b,0]],n,['k~'+n[0]+n[1]+'~1','k~'+n[0]+n[2]+'~1','l~'+n[1]+n[2]+'~'+cm(b)]),
     g:`Tam giác cân (không đều) có đúng 1 trục đối xứng: đường thẳng đi qua đỉnh ${n[0]} và trung điểm của cạnh đáy ${n[1]}${n[2]}.\nVậy có 1 trục đối xứng.`}}],
   [2,()=>{let d1=R(4,9)*2,d2=R(2,7)*2;if(d1===d2)d1+=2;return {q:`Hình thoi ABCD có hai đường chéo AC = ${d1} cm và BD = ${d2} cm (như hình). Hình thoi này có bao nhiêu trục đối xứng?`,a:'2',opts:U('2',SH(['4','1','0'])),sp:'n06_thoi:'+d1+':'+d2,
     g:`Hình thoi (không phải hình vuông) có 2 trục đối xứng là hai đường thẳng chứa hai đường chéo AC và BD.`}}],
   [2,()=>{const a=R(4,9),h=R(2,5);return {q:`Hình bình hành ABCD có đáy ${a} cm, chiều cao ${h} cm (không phải hình chữ nhật, không phải hình thoi). Hình này có bao nhiêu trục đối xứng?`,a:'0',opts:U('0',SH(['1','2','4'])),sp:'n06_hbh:'+a+':'+h,
     g:`Hình bình hành không phải hình chữ nhật, không phải hình thoi thì không có trục đối xứng nào (gấp theo đường nào hai nửa cũng không chồng khít).\nVậy có 0 trục đối xứng.`}}],
   [2,()=>{const n=P(TEN4);const d=R(4,8),c=R(2,d-1),h=R(2,4);const x=(d-c)/2;return {q:`Hình thang cân ${n.join('')} có đáy lớn ${n[3]}${n[2]} = ${d} cm, đáy nhỏ ${n[0]}${n[1]} = ${c} cm. Hình này có bao nhiêu trục đối xứng?`,a:'1',opts:U('1',SH(['0','2','4'])),
     sp:POLY({[n[0]]:[x,h],[n[1]]:[x+c,h],[n[2]]:[d,0],[n[3]]:[0,0]},['k~'+n[0]+n[3]+'~1','k~'+n[1]+n[2]+'~1','l~'+n[0]+n[1]+'~'+cm(c),'l~'+n[3]+n[2]+'~'+cm(d)]),
     g:`Hình thang cân có 1 trục đối xứng: đường thẳng đi qua trung điểm của hai đáy ${n[0]}${n[1]} và ${n[3]}${n[2]}.`}}],
   [4,()=>{/* Đúng/Sai: đường nét đứt có là trục đối xứng không */const n=P(TEN4),k=R(0,5);let a=R(4,9),b=R(2,7);if(a===b)a++;const cmds=[];let pts,ten,dung,ly;
     if(k===0){pts={[n[0]]:[0,b],[n[1]]:[a,b],[n[2]]:[a,0],[n[3]]:[0,0]};cmds.push('d~'+n[0]+n[2]);ten=`hình chữ nhật ${n.join('')}`;dung=false;ly=`Đường chéo ${n[0]}${n[2]} chia hình chữ nhật thành hai tam giác bằng nhau nhưng khi gấp theo ${n[0]}${n[2]} hai nửa KHÔNG chồng khít lên nhau (vì ${n[0]}${n[1]} ≠ ${n[1]}${n[2]}).\nVậy đường chéo không phải trục đối xứng của hình chữ nhật.`}
     else if(k===1){pts={[n[0]]:[0,b],[n[1]]:[a,b],[n[2]]:[a,0],[n[3]]:[0,0]};const A=['_A',a/2,b+b*0.25],B=['_B',a/2,-b*0.25];pts[A[0]]=[A[1],A[2]];pts[B[0]]=[B[1],B[2]];cmds.push('d~_A_B');ten=`hình chữ nhật ${n.join('')}`;dung=true;ly=`Đường nét đứt đi qua trung điểm của hai cạnh ${n[0]}${n[1]} và ${n[3]}${n[2]}; gấp theo đường này hai nửa chồng khít lên nhau.\nVậy đó là một trục đối xứng.`}
     else if(k===2){pts={[n[0]]:[0,a],[n[1]]:[a,a],[n[2]]:[a,0],[n[3]]:[0,0]};cmds.push('d~'+n[0]+n[2]);ten=`hình vuông ${n.join('')}`;dung=true;ly=`Hình vuông có 4 trục đối xứng: hai đường chéo và hai đường nối trung điểm các cạnh đối.\nĐường chéo ${n[0]}${n[2]} là một trục đối xứng.`}
     else if(k===3){const s=R(1,3);pts={[n[0]]:[s,b],[n[1]]:[a+s,b],[n[2]]:[a,0],[n[3]]:[0,0]};cmds.push('d~'+n[0]+n[2]);ten=`hình bình hành ${n.join('')}`;dung=false;ly=`Hình bình hành (không phải hình thoi, hình chữ nhật) không có trục đối xứng nào, nên đường chéo ${n[0]}${n[2]} không phải trục đối xứng.`}
     else if(k===4){const m=P(TEN3);const bb=R(3,8),l=bb+R(1,3),h=Math.sqrt(l*l-bb*bb/4);pts={[m[0]]:[bb/2,h],[m[1]]:[0,0],[m[2]]:[bb,0],'_A':[bb/2,-h*0.2]};cmds.push('d~'+m[0]+'_A','k~'+m[0]+m[1]+'~1','k~'+m[0]+m[2]+'~1');ten=`tam giác ${m.join('')} cân tại ${m[0]}`;dung=true;ly=`Đường nét đứt đi qua đỉnh ${m[0]} và trung điểm cạnh đáy ${m[1]}${m[2]}; gấp theo đường này hai nửa tam giác chồng khít.\nVậy đó là trục đối xứng.`;
      return {q:`Đường nét đứt trong hình có phải là trục đối xứng của ${ten} không?`,a:'Có',opts:CK.slice(),sp:'n11_h:'+Object.keys(pts).map(z=>z+'='+r3(pts[z][0])+','+r3(pts[z][1])).join(';')+'|s~'+m[0]+m[1]+';s~'+m[1]+m[2]+';s~'+m[2]+m[0]+';'+cmds.join(';'),g:ly}}
     else{const d1=R(3,6)*2,d2=d1+R(1,3)*2;pts={[n[0]]:[0,d2/2],[n[1]]:[d1/2,d2],[n[2]]:[d1,d2/2],[n[3]]:[d1/2,0]};cmds.push('d~'+n[0]+n[2]);ten=`hình thoi ${n.join('')}`;dung=true;ly=`Hình thoi có hai trục đối xứng là hai đường chéo. Đường chéo ${n[0]}${n[2]} là một trục đối xứng.`}
     const pk=Object.keys(pts);const vs=pk.filter(z=>z[0]!=='_');
     return {q:`Đường nét đứt trong hình có phải là trục đối xứng của ${ten} không?`,a:dung?'Có':'Không',opts:CK.slice(),sp:'n11_h:'+pk.map(z=>z+'='+r3(pts[z][0])+','+r3(pts[z][1])).join(';')+'|'+vs.map((z,i)=>'s~'+z+vs[(i+1)%vs.length]).join(';')+';'+cmds.join(';'),g:ly}}],
  ],true);}

 /* ---- t6_tamdx: hình có tâm đối xứng ---- */
 {const TDG={3:'tam giác đều',4:'hình vuông',5:'ngũ giác đều',6:'lục giác đều',8:'bát giác đều'};

  /* hình có tâm O = giao hai đường chéo */
  const DCH=()=>{const k=R(0,3),n=P(TEN4);let a=R(4,9),b=R(3,7);if(a===b)a++;let pts,t;
   if(k===0){const s=R(1,3);t='hình bình hành';pts={[n[0]]:[s,b],[n[1]]:[a+s,b],[n[2]]:[a,0],[n[3]]:[0,0]}}
   else if(k===1){t='hình chữ nhật';pts={[n[0]]:[0,b],[n[1]]:[a,b],[n[2]]:[a,0],[n[3]]:[0,0]}}
   else if(k===2){t='hình vuông';pts={[n[0]]:[0,a],[n[1]]:[a,a],[n[2]]:[a,0],[n[3]]:[0,0]}}
   else{t='hình thoi';pts={[n[0]]:[0,b/2],[n[1]]:[a/2,b],[n[2]]:[a,b/2],[n[3]]:[a/2,0]}}
   const O=[(pts[n[0]][0]+pts[n[2]][0])/2,(pts[n[0]][1]+pts[n[2]][1])/2];return {t,n,pts,O}};
  const VE=(h,ex)=>{const pts=Object.assign({},h.pts,{O:h.O});const n=h.n;return 'n11_h:'+Object.keys(pts).map(z=>z+'='+r3(pts[z][0])+','+r3(pts[z][1])).join(';')+'|'+[0,1,2,3].map(i=>'s~'+n[i]+n[(i+1)%4]).concat(['d~'+n[0]+n[2],'d~'+n[1]+n[3],'o~O~1,-0.35']).concat(ex||[]).join(';')};
  VA('6','t6_tamdx',.12,[
   [2,()=>{const k=P([3,4,6]),t=TDG[k],c=k%2===0;return {q:`${t[0].toUpperCase()+t.slice(1)} trong hình có tâm đối xứng không?`,a:c?'Có':'Không',opts:CK.slice(),sp:'n12_deu:'+k,
     g:c?`Quay ${t} nửa vòng (180°) quanh tâm của nó thì hình trùng với chính nó.\nVậy ${t} có tâm đối xứng.`:`Quay tam giác đều nửa vòng quanh tâm thì mỗi đỉnh rơi vào vị trí đối diện (không phải đỉnh), hình không trùng với chính nó.\nVậy tam giác đều không có tâm đối xứng.`}}],
   [4,()=>{const h=DCH(),n=h.n,i=R(0,1),A=n[i],C=n[i+2],x=R(2,12),gT=R(0,1);
     if(gT){const v=2*x;return {q:`Cho ${h.t} ${n.join('')} có tâm đối xứng O. Biết ${A}${C} = ${v} cm. Tính O${A}.`,a:cm(x),n:x,fm:cm,sp:VE(h),
       g:`Tâm đối xứng O của ${h.t} là giao điểm hai đường chéo, O là trung điểm của ${A}${C}.\nO${A} = ${A}${C} : 2 = ${v} : 2 = ${x} (cm).`}}
     return {q:`Cho ${h.t} ${n.join('')} có tâm đối xứng O. Biết O${A} = ${x} cm. Tính độ dài đường chéo ${A}${C}.`,a:cm(2*x),n:2*x,fm:cm,sp:VE(h),
       g:`O là tâm đối xứng nên O là trung điểm của ${A}${C}: O${C} = O${A} = ${x} cm.\n${A}${C} = 2 · O${A} = 2 · ${x} = ${2*x} (cm).`}}],
   [3,()=>{const h=DCH(),n=h.n,i=R(0,3),A=n[i],C=n[(i+2)%4];return {q:`O là tâm đối xứng của ${h.t} ${n.join('')}. Điểm đối xứng với điểm ${A} qua O là điểm nào?`,a:'Điểm '+C,opts:U('Điểm '+C,SH(n.filter(z=>z!==C).map(z=>'Điểm '+z))),sp:VE(h),
     g:`O là trung điểm của đường chéo ${A}${C}, nên điểm đối xứng với ${A} qua O là ${C}.`}}],
   [2,()=>{const n=P(TEN3);let a=R(4,9),b=R(3,8),c=R(3,8);for(let t=0;t<20&&!tgDep(a,b,c);t++){a=R(4,9);b=R(3,8);c=R(3,8)}if(!tgDep(a,b,c)){a=5;b=6;c=7}const S=triS(a,b,c);
     return {q:`Tam giác ${n.join('')} trong hình có tâm đối xứng không?`,a:'Không',opts:CK.slice(),sp:TRI([S.A,S.B,S.C],n),g:`Không có điểm nào mà quay tam giác nửa vòng quanh điểm đó thì tam giác trùng với chính nó.\nVậy tam giác không có tâm đối xứng.`}}],
   [2,()=>{const n=P(TEN4);const d=R(5,9),c=R(2,d-2),h=R(2,4),x=(d-c)/2;return {q:`Hình thang cân ${n.join('')} (đáy ${n[0]}${n[1]} = ${c} cm, đáy ${n[3]}${n[2]} = ${d} cm) có tâm đối xứng không?`,a:'Không',opts:CK.slice(),
     sp:POLY({[n[0]]:[x,h],[n[1]]:[x+c,h],[n[2]]:[d,0],[n[3]]:[0,0]},['k~'+n[0]+n[3]+'~1','k~'+n[1]+n[2]+'~1']),g:`Hai đáy của hình thang cân không bằng nhau (${c} cm ≠ ${d} cm), nên quay hình nửa vòng quanh bất kì điểm nào hình cũng không trùng với chính nó.\nHình thang cân không có tâm đối xứng (nó chỉ có trục đối xứng).`}}],
   [3,()=>{const h=DCH(),n=h.n,i=R(0,1),B=n[i+1],D=n[(i+3)%4],x=R(2,9)+P([0,0,0.5]);return {q:`Cho ${h.t} ${n.join('')} có tâm đối xứng O. Biết O${B} = ${so(x)} cm. Tính O${D}.`,a:cm(x),n:x,fm:cm,sp:VE(h),
     g:`O là giao điểm hai đường chéo, cũng là trung điểm của ${B}${D}.\nO${D} = O${B} = ${so(x)} cm.`}}],
  ],true);}

 /* ---- t6_diemdt: điểm và đường thẳng ---- */
 {const L9='ABCDEFGHI';
  VA('6','t6_diemdt',.12,[
   [3,()=>{const n=R(3,9),v=n*(n-1)/2;return {q:`Cho ${n} điểm ${L9.slice(0,n).split('').join(', ')} như hình, trong đó không có ba điểm nào thẳng hàng. Kẻ các đường thẳng đi qua từng cặp điểm. Có tất cả bao nhiêu đường thẳng?`,a:String(v),n:v,sp:'n06_diem:'+n,
     g:`Mỗi điểm nối với ${n-1} điểm còn lại được ${n-1} đường thẳng; ${n} điểm được ${n} · ${n-1} = ${n*(n-1)} đường, nhưng mỗi đường được đếm hai lần.\nSố đường thẳng: ${n} · ${n-1} : 2 = ${v}.`}}],
   [2,()=>{const n=R(3,9),X=L9[R(0,n-1)];return {q:`Cho ${n} điểm như hình, không có ba điểm nào thẳng hàng. Có bao nhiêu đường thẳng đi qua điểm ${X} và một điểm khác trong các điểm đã cho?`,a:String(n-1),n:n-1,sp:'n06_diem:'+n,
     g:`Điểm ${X} nối với mỗi điểm trong ${n-1} điểm còn lại được một đường thẳng (không có ba điểm thẳng hàng nên các đường này khác nhau).\nCó ${n-1} đường thẳng.`}}],
   [4,()=>{/* 5–6 điểm, đúng 3 điểm thẳng hàng; hỏi bộ ba thẳng hàng */const k=R(5,6),N=TEN(k,'ABCDEMNPQKH');const on=N.slice(0,3),off=N.slice(3);const F=FIG();
     const xs=SH([0,R(3,4),R(7,9)]).sort((a,b)=>a-b),th=R(-20,20)*Math.PI/180;on.forEach((z,i)=>F.pt(z,xs[i]*Math.cos(th),xs[i]*Math.sin(th)));
     const ps=[[2,3.5],[6,-3],[4,4.5],[8,3],[1,-3.5]];SH(ps).slice(0,off.length).forEach((p,i)=>F.pt(off[i],p[0]+R(-5,5)/10,p[1]+R(-5,5)/10));
     /* hình không được có bộ ba "gần thẳng hàng" nào khác (tránh nhìn nhầm) */for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)for(let l=j+1;l<k;l++){if(l<3)continue;const [p1,p2,p3]=[N[i],N[j],N[l]].map(z=>F.get(z));if(Math.abs((p2[0]-p1[0])*(p3[1]-p1[1])-(p3[0]-p1[0])*(p2[1]-p1[1]))<4)return null}
     const a=F.hid(-1.5*Math.cos(th),-1.5*Math.sin(th)),b=F.hid((xs[2]+1.5)*Math.cos(th),(xs[2]+1.5)*Math.sin(th));F.c('s~'+a+b);N.forEach(z=>F.dot(z,0.12));
     const r=on.slice().sort().join(', ');const sai=[];for(let t=0;t<30&&sai.length<5;t++){const b3=SH(N).slice(0,3);if(b3.every(z=>on.includes(z)))continue;{const [p1,p2,p3]=b3.map(z=>F.get(z));if(Math.abs((p2[0]-p1[0])*(p3[1]-p1[1])-(p3[0]-p1[0])*(p2[1]-p1[1]))<4)continue}const s=b3.sort().join(', ');if(!sai.includes(s))sai.push(s)}
     return {q:`Quan sát hình vẽ. Bộ ba điểm nào sau đây thẳng hàng?`,a:r,opts:U(r,sai),sp:F.code(),g:`Ba điểm ${r} cùng nằm trên một đường thẳng (đường thẳng đã vẽ) nên chúng thẳng hàng.\nCác bộ ba còn lại đều có ít nhất một điểm nằm ngoài đường thẳng đó.`}}],
   [3,()=>{const k=R(5,6),N=TEN(k,'ABCDEMNPQKH');const m=3,on=N.slice(0,m),off=N.slice(m);const F=FIG();const th=R(-15,15)*Math.PI/180,xs=[0,R(3,4),R(7,9)];
     on.forEach((z,i)=>F.pt(z,xs[i]*Math.cos(th),xs[i]*Math.sin(th)));let okp=false;for(let t=0;t<30&&!okp;t++){const ps=[[2,3.5],[6,-3],[4,4.5],[8,3],[1,-3.5],[5,3],[3,-4]];SH(ps).slice(0,off.length).forEach((p,i)=>F.pt(off[i],p[0]+R(-6,6)/10,p[1]+R(-6,6)/10));okp=true;for(let a=0;a<k&&okp;a++)for(let b=a+1;b<k&&okp;b++)for(let c=b+1;c<k&&okp;c++){if(a<3&&b<3&&c<3)continue;const [p1,p2,p3]=[N[a],N[b],N[c]].map(z=>F.get(z));if(Math.abs((p2[0]-p1[0])*(p3[1]-p1[1])-(p3[0]-p1[0])*(p2[1]-p1[1]))<4)okp=false}}if(!okp)return null;N.forEach(z=>F.dot(z,0.12));
     const v=k*(k-1)/2-m*(m-1)/2+1;return {q:`Cho ${k} điểm như hình, trong đó chỉ có ba điểm ${on.join(', ')} thẳng hàng. Có bao nhiêu đường thẳng đi qua ít nhất hai trong ${k} điểm đó?`,a:String(v),n:v,sp:F.code(),
     g:`Nếu không có ba điểm nào thẳng hàng thì có ${k} · ${k-1} : 2 = ${k*(k-1)/2} đường thẳng.\nBa điểm ${on.join(', ')} thẳng hàng nên 3 đường ${on[0]}${on[1]}, ${on[1]}${on[2]}, ${on[0]}${on[2]} chỉ là 1 đường: bớt 3 – 1 = 2.\nSố đường thẳng: ${k*(k-1)/2} – 2 = ${v}.`}}],
   [3,()=>{/* điểm thuộc / không thuộc đường thẳng */const N=TEN(5,'ABCDEMNPQK');const on=N.slice(0,2),c3=N[2],x3=N[3],x4=N[4];const F=FIG();const th=R(-15,15)*Math.PI/180;const xs=SH([0,4,8]);
     const onAll=[on[0],on[1],c3];onAll.forEach((z,i)=>{F.pt(z,xs[i]*Math.cos(th),xs[i]*Math.sin(th));F.up(z)});F.pt(x3,2+R(-3,3)/10,3.2);F.pt(x4,6+R(-3,3)/10,-3);
     const a=F.hid(-1.5*Math.cos(th),-1.5*Math.sin(th)),b=F.hid(9.5*Math.cos(th),9.5*Math.sin(th));F.c('s~'+a+b);N.forEach(z=>F.dot(z,0.12));
     const hoi=P([c3,x3,x4]),thuoc=hoi===c3,dt=on[0]+on[1];const kieu=R(0,1);
     if(kieu)return {q:`Quan sát hình vẽ. Điểm nào sau đây thuộc đường thẳng ${dt}?`,a:'Điểm '+c3,opts:U('Điểm '+c3,['Điểm '+x3,'Điểm '+x4,'Không có điểm nào']),sp:F.code(),g:`Điểm ${c3} nằm trên đường thẳng ${dt}: ${c3} ∈ ${dt}.\nCác điểm ${x3}, ${x4} nằm ngoài đường thẳng ${dt}: ${x3} ∉ ${dt}, ${x4} ∉ ${dt}.`};
     const ki=P(['∈','∉']),dung=(ki==='∈')===thuoc;
     return {q:`Quan sát hình vẽ. Khẳng định "${hoi} ${ki} ${dt}" đúng hay sai?`,a:dung?'Đúng':'Sai',opts:DS.slice(),sp:F.code(),
      g:`Điểm ${hoi} ${thuoc?'nằm trên':'nằm ngoài'} đường thẳng ${dt}, viết ${hoi} ${thuoc?'∈':'∉'} ${dt}.\nVậy khẳng định "${hoi} ${ki} ${dt}" là ${dung?'đúng':'sai'}.`}}],
   [2,()=>{const N=TEN(4,'ABCDEMNPQK'),xs=[0,R(2,3),R(5,6),R(8,9)];return {q:`Bốn điểm ${N.join(', ')} cùng nằm trên một đường thẳng như hình. Có bao nhiêu đường thẳng phân biệt đi qua hai trong bốn điểm đó?`,a:'1',opts:U('1',['4','6','2']),
     sp:'n06_dthang:'+N.join(','),g:`Bốn điểm cùng nằm trên một đường thẳng nên mọi cặp điểm đều xác định cùng một đường thẳng đó.\nChỉ có 1 đường thẳng.`}}],
  ],true);
 }


 /* ---- t6_tia: điểm nằm giữa hai điểm, tia ---- */
 {const NM='ABCDEFHKMNOPQ';
  VA('6','t6_tia',.12,[
   [3,()=>{const N=TEN(3,NM);return {q:`Ba điểm ${SH(N).join(', ')} cùng nằm trên một đường thẳng như hình. Điểm nào nằm giữa hai điểm còn lại?`,a:'Điểm '+N[1],opts:U('Điểm '+N[1],N.filter(z=>z!==N[1]).map(z=>'Điểm '+z).concat(['Không có điểm nào'])),sp:'n06_dthang:'+N.join(','),
     g:`Trên hình, theo thứ tự từ trái sang phải là ${N.join(', ')}.\nĐiểm ${N[1]} nằm giữa hai điểm ${N[0]} và ${N[2]}.`}}],
   [3,()=>{const N=TEN(4,NM),i=R(0,1),X=N[i],Y=N[i+2];return {q:`Bốn điểm ${N.join(', ')} nằm trên một đường thẳng theo thứ tự như hình. Điểm nào nằm giữa hai điểm ${X} và ${Y}?`,a:'Điểm '+N[i+1],opts:U('Điểm '+N[i+1],N.filter(z=>z!==N[i+1]).map(z=>'Điểm '+z)),sp:'n06_dthang:'+N.join(','),
     g:`Giữa ${X} và ${Y} trên đường thẳng chỉ có điểm ${N[i+1]}.\nVậy điểm ${N[i+1]} nằm giữa hai điểm ${X} và ${Y}.`}}],
   [4,()=>{const k=R(3,4),N=TEN(k,NM),j=R(1,k-2),O=N[j],l=N[j-1],r=N[j+1];const hoi=R(0,1)?[O+l,O+r]:[O+r,O+l];return {q:`Các điểm ${N.join(', ')} nằm trên một đường thẳng theo thứ tự như hình. Tia đối của tia ${hoi[0]} là tia nào?`,a:'Tia '+hoi[1],
     opts:U('Tia '+hoi[1],SH(['Tia '+hoi[0][1]+O,'Tia '+hoi[1][1]+O,'Tia '+hoi[0],'Tia '+N[0]+N[k-1]])),sp:'n06_dthang:'+N.join(','),
     g:`Hai tia chung gốc ${O} tạo thành một đường thẳng là hai tia đối nhau.\nĐiểm ${O} nằm giữa ${l} và ${r} nên tia ${O}${l} và tia ${O}${r} là hai tia đối nhau.\nTia đối của tia ${hoi[0]} là tia ${hoi[1]}.`}}],
   [4,()=>{const N=TEN(4,NM),O=N[0];const kq=['trùng nhau','đối nhau','không trùng nhau, không đối nhau'];let X,Y,a,g;const t=R(0,2);
     if(t===0){O;X=N[1+R(0,1)];Y=N[3];a=kq[0];g=`Hai tia ${O}${X} và ${O}${Y} có chung gốc ${O} và các điểm ${X}, ${Y} nằm cùng phía đối với ${O}.\nVậy hai tia ${O}${X} và ${O}${Y} trùng nhau.`;return {q:`Bốn điểm ${N.join(', ')} nằm trên một đường thẳng theo thứ tự như hình. Hai tia ${O}${X} và ${O}${Y} là hai tia:`,a,opts:kq.slice(),sp:'n06_dthang:'+N.join(','),g}}
     const j=R(1,2),M=N[j];X=N[j-1];Y=N[j+1+R(0,2-j)];
     if(t===1){a=kq[1];g=`Điểm ${M} nằm giữa ${X} và ${Y}, nên hai tia ${M}${X} và ${M}${Y} chung gốc ${M} và tạo thành đường thẳng ${X}${Y}.\nVậy chúng là hai tia đối nhau.`;return {q:`Bốn điểm ${N.join(', ')} nằm trên một đường thẳng theo thứ tự như hình. Hai tia ${M}${X} và ${M}${Y} là hai tia:`,a,opts:kq.slice(),sp:'n06_dthang:'+N.join(','),g}}
     a=kq[2];return {q:`Bốn điểm ${N.join(', ')} nằm trên một đường thẳng theo thứ tự như hình. Hai tia ${X}${M} và ${M}${Y} là hai tia:`,a,opts:kq.slice(),sp:'n06_dthang:'+N.join(','),g:`Hai tia ${X}${M} (gốc ${X}) và ${M}${Y} (gốc ${M}) không chung gốc.\nHai tia trùng nhau hoặc đối nhau thì phải chung gốc, nên chúng không trùng nhau, cũng không đối nhau.`}}],
   [2,()=>{const k=R(2,4),N=TEN(k,NM),v=2*k;return {q:`Trên một đường thẳng lấy ${k} điểm ${N.join(', ')} như hình. Có tất cả bao nhiêu tia có gốc là một trong các điểm đó (các tia nằm trên đường thẳng đã cho)?`,a:String(v),n:v,sp:'n06_dthang:'+N.join(','),
     g:`Mỗi điểm trên đường thẳng là gốc của đúng 2 tia đối nhau.\n${k} điểm cho ${k} · 2 = ${v} tia.`}}],
   [3,()=>{const N=TEN(4,NM);const ST=[[`Điểm ${N[1]} nằm giữa hai điểm ${N[0]} và ${N[2]}`,true],[`Điểm ${N[3]} nằm giữa hai điểm ${N[1]} và ${N[2]}`,false],[`Tia ${N[1]}${N[2]} và tia ${N[1]}${N[3]} trùng nhau`,true],[`Tia ${N[2]}${N[1]} và tia ${N[2]}${N[3]} đối nhau`,true],[`Tia ${N[1]}${N[0]} và tia ${N[1]}${N[3]} trùng nhau`,false],[`Hai điểm ${N[0]} và ${N[3]} nằm cùng phía đối với điểm ${N[2]}`,false],[`Hai điểm ${N[0]} và ${N[1]} nằm cùng phía đối với điểm ${N[3]}`,true]];const s=P(ST);
     return {q:`Bốn điểm ${N.join(', ')} nằm trên một đường thẳng theo thứ tự như hình. Khẳng định "${s[0]}" đúng hay sai?`,a:s[1]?'Đúng':'Sai',opts:DS.slice(),sp:'n06_dthang:'+N.join(','),
     g:`Thứ tự các điểm trên đường thẳng: ${N.join(', ')}.\nĐối chiếu với hình: khẳng định "${s[0]}" là ${s[1]?'đúng':'sai'}.`}}],
  ],true);}

 /* ---- t6_doandai: đoạn thẳng, độ dài đoạn thẳng ---- */
 {const NM='ABCDEHKMNOPQI';const DV=[['cm',1],['cm',1],['mm',1],['dm',1],['m',1]];
  const v1=()=>P([R(2,9),R(2,9),R(10,25),R(2,9)+0.5,R(1,9)+R(1,9)/10]);
  VA('6','t6_doandai',.12,[
   [4,()=>{const N=TEN(3,NM),[A,M,B]=[N[0],N[2],N[1]];const u=P(DV)[0],a=v1(),b=v1(),v=r3(a+b),f=z=>so(z)+' '+u;
     return {q:`Điểm ${M} nằm giữa hai điểm ${A} và ${B}. Biết ${A}${M} = ${so(a)} ${u}, ${M}${B} = ${so(b)} ${u}. Tính độ dài đoạn thẳng ${A}${B}.`,a:f(v),n:v,fm:f,sp:THANG([[A,0],[M,a],[B,a+b]],'doan',[[A+M,so(a)+' '+u],[M+B,so(b)+' '+u],[A+B,'?','-1']]),
      g:`Vì ${M} nằm giữa ${A} và ${B} nên ${A}${M} + ${M}${B} = ${A}${B}.\n${A}${B} = ${so(a)} + ${so(b)} = ${so(v)} (${u}).`}}],
   [4,()=>{const N=TEN(3,NM),[A,M,B]=[N[0],N[2],N[1]];const u=P(DV)[0],b=v1(),a=v1(),ab=r3(a+b),f=z=>so(z)+' '+u;const hoiMB=R(0,1);
     const [X,Y]=hoiMB?[A,B]:[B,A];const xm=hoiMB?a:b,my=hoiMB?b:a;
     return {q:`Điểm ${M} nằm giữa hai điểm ${A} và ${B}. Biết ${A}${B} = ${so(ab)} ${u}, ${X}${M} = ${so(xm)} ${u}. Tính độ dài đoạn thẳng ${M}${Y}.`,a:f(my),n:my,fm:f,
      sp:THANG([[A,0],[M,a],[B,ab]],'doan',[[X+M,so(xm)+' '+u],[M+Y,'?'],[A+B,so(ab)+' '+u,'-1']]),g:`Vì ${M} nằm giữa ${A} và ${B} nên ${X}${M} + ${M}${Y} = ${A}${B}.\n${M}${Y} = ${so(ab)} – ${so(xm)} = ${so(my)} (${u}).`}}],
   [3,()=>{const N=TEN(2,'ABCDEMNPQK'),[A,B]=N;let a=R(2,8),b=R(a+1,12);const v=b-a;return {q:`Trên tia Ox lấy hai điểm ${A} và ${B} sao cho O${A} = ${a} cm, O${B} = ${b} cm. Tính độ dài đoạn thẳng ${A}${B}.`,a:cm(v),n:v,fm:cm,
     sp:THANG([['O',0],[A,a],[B,b]],'tia',[['O'+A,cm(a)],[A+B,'?'],['O'+B,cm(b),'-1']]),g:`Hai điểm ${A}, ${B} cùng thuộc tia Ox và O${A} < O${B} (${a} < ${b}) nên ${A} nằm giữa O và ${B}.\nO${A} + ${A}${B} = O${B} ⇒ ${A}${B} = ${b} – ${a} = ${v} (cm).`}}],
   [3,()=>{const N=TEN(3,NM),[A,C,B]=[N[0],N[2],N[1]];const k=R(2,4),x=R(1,5),ab=(k+1)*x,ac=k*x;return {q:`Điểm ${C} nằm giữa hai điểm ${A} và ${B} sao cho ${A}${C} = ${k} · ${C}${B}. Biết ${A}${B} = ${ab} cm. Tính độ dài đoạn thẳng ${A}${C}.`,a:cm(ac),n:ac,fm:cm,
     sp:THANG([[A,0],[C,ac],[B,ab]],'doan',[[A+B,cm(ab),'-1'],[A+C,'?']]),g:`${C} nằm giữa ${A} và ${B} nên ${A}${C} + ${C}${B} = ${A}${B}.\nThay ${A}${C} = ${k} · ${C}${B}: ${k} · ${C}${B} + ${C}${B} = ${k+1} · ${C}${B} = ${ab} ⇒ ${C}${B} = ${ab} : ${k+1} = ${x} (cm).\n${A}${C} = ${k} · ${x} = ${ac} (cm).`}}],
   [3,()=>{const N=TEN(3,NM),[A,M,B]=[N[0],N[2],N[1]];let a=R(2,12),b=R(2,12);if(a===b)b++;const ab=a+b;const r=a<b?`${A}${M} < ${M}${B}`:`${A}${M} > ${M}${B}`;
     return {q:`Điểm ${M} nằm giữa hai điểm ${A} và ${B}, ${A}${B} = ${ab} cm, ${A}${M} = ${a} cm. So sánh hai đoạn thẳng ${A}${M} và ${M}${B}.`,a:r,opts:[`${A}${M} < ${M}${B}`,`${A}${M} > ${M}${B}`,`${A}${M} = ${M}${B}`],
      sp:THANG([[A,0],[M,a],[B,ab]],'doan',[[A+M,cm(a)],[A+B,cm(ab),'-1']]),g:`${M}${B} = ${A}${B} – ${A}${M} = ${ab} – ${a} = ${b} (cm).\nVì ${a} ${a<b?'<':'>'} ${b} nên ${r}.`}}],
   [2,()=>{const nm=P(NG),N=TEN(3,'ABCHKMNP');const [A,C,B]=[N[0],N[2],N[1]];const a=R(3,15)*100,b=R(3,15)*100,v=a+b;const noi=P([['nhà','trường'],['nhà','thư viện'],['cổng làng','chợ']]);
     return {q:`Nhà ${nm} ở điểm ${A}, ${noi[1]} ở điểm ${B}; cửa hàng ở điểm ${C} nằm giữa ${A} và ${B} trên cùng một con đường thẳng. Biết ${A}${C} = ${so(a)} m, ${C}${B} = ${so(b)} m. Hỏi quãng đường ${A}${B} dài bao nhiêu mét?`,a:so(v)+' m',n:v,fm:z=>so(z)+' m',
      sp:THANG([[A,0],[C,a],[B,v]],'doan',[[A+C,so(a)+' m'],[C+B,so(b)+' m'],[A+B,'?','-1']]),g:`${C} nằm giữa ${A} và ${B} nên ${A}${B} = ${A}${C} + ${C}${B} = ${so(a)} + ${so(b)} = ${so(v)} (m).`}}],
  ],true);}

 /* ---- t6_trungdiem: trung điểm của đoạn thẳng ---- */
 {const NM='ABCDEHKNOPQ';const MN='MIOK';
  VA('6','t6_trungdiem',.12,[
   [4,()=>{const N=TEN(2,NM),[A,B]=N,M=P(MN.split('').filter(z=>!N.includes(z)));const x=P([R(2,15),R(2,15),R(2,9)+0.5]),ab=2*x;const hoi=P([A+M,M+B]);
     return {q:`${M} là trung điểm của đoạn thẳng ${A}${B}. Biết ${A}${B} = ${so(ab)} cm. Tính ${hoi}.`,a:cm(x),n:x,fm:cm,sp:THANG([[A,0],[M,x],[B,ab]],'doan',[[A+B,cm(ab),'-1'],[hoi,'?']],[[A+M,1],[M+B,1]]),
      g:`${M} là trung điểm của ${A}${B} nên ${A}${M} = ${M}${B} = ${A}${B} : 2.\n${hoi} = ${so(ab)} : 2 = ${so(x)} (cm).`}}],
   [4,()=>{const N=TEN(2,NM),[A,B]=N,M=P(MN.split('').filter(z=>!N.includes(z)));const x=P([R(2,15),R(2,9)+0.5,R(2,12)]),ab=2*x;const cho=P([A+M,M+B]);
     return {q:`${M} là trung điểm của đoạn thẳng ${A}${B}. Biết ${cho} = ${so(x)} cm. Tính độ dài đoạn thẳng ${A}${B}.`,a:cm(ab),n:ab,fm:cm,sp:THANG([[A,0],[M,x],[B,ab]],'doan',[[cho,cm(x)],[A+B,'?','-1']],[[A+M,1],[M+B,1]]),
      g:`${M} là trung điểm của ${A}${B} nên ${A}${M} = ${M}${B} = ${so(x)} cm.\n${A}${B} = 2 · ${so(x)} = ${so(ab)} (cm).`}}],
   [3,()=>{const N=TEN(2,'ABCDEHKNPQ'),[A,B]=N,M=P(['M','I']);let a=R(1,8),b=a+2*R(1,5);const om=(a+b)/2;return {q:`Trên tia Ox lấy hai điểm ${A}, ${B} sao cho O${A} = ${a} cm, O${B} = ${b} cm. Gọi ${M} là trung điểm của ${A}${B}. Tính O${M}.`,a:cm(om),n:om,fm:cm,
     sp:THANG([['O',0],[A,a],[M,om],[B,b]],'tia',[['O'+A,cm(a)],['O'+B,cm(b),'-1']],[[A+M,1],[M+B,1]]),g:`O${A} < O${B} nên ${A} nằm giữa O và ${B}: ${A}${B} = ${b} – ${a} = ${b-a} (cm).\n${M} là trung điểm ${A}${B}: ${A}${M} = ${b-a} : 2 = ${(b-a)/2} (cm).\n${A} nằm giữa O và ${M}: O${M} = O${A} + ${A}${M} = ${a} + ${(b-a)/2} = ${so(om)} (cm).`}}],
   [3,()=>{const N=TEN(2,'BCDEHKMNPQ'),A=N[0],B=N[1];const ob=2*R(2,9),dung=R(0,1),oa=dung?ob/2:ob/2+P([-1,1])*R(1,2);return {q:`Trên tia Ox lấy hai điểm ${A} và ${B} sao cho O${A} = ${oa} cm, O${B} = ${ob} cm. Điểm ${A} có phải là trung điểm của đoạn thẳng O${B} không?`,a:dung?'Có':'Không',opts:CK.slice(),
     sp:THANG([['O',0],[A,oa],[B,ob]],'tia',[['O'+A,cm(oa)],['O'+B,cm(ob),'-1']]),g:`${A}, ${B} cùng thuộc tia Ox, O${A} < O${B} nên ${A} nằm giữa O và ${B}: ${A}${B} = ${ob} – ${oa} = ${ob-oa} (cm).\n${dung?`O${A} = ${A}${B} = ${oa} cm nên ${A} là trung điểm của O${B}.`:`O${A} = ${oa} cm ≠ ${A}${B} = ${ob-oa} cm nên ${A} không phải trung điểm của O${B}.`}`}}],
   [2,()=>{const nm=P(NG),L=P([R(3,9)*20,R(5,15)*10,R(2,9)*10]),v=L/2,vt=P(['sợi dây','thanh gỗ','dải ruy băng']);return {q:`${nm} gấp đôi một ${vt} dài ${L} cm sao cho hai đầu dây trùng nhau, nếp gấp là điểm M. Hỏi M cách mỗi đầu ${vt} bao nhiêu xăng-ti-mét?`,a:cm(v),n:v,fm:cm,
     sp:THANG([['A',0],['M',v],['B',L]],'doan',[['AB',cm(L),'-1'],['AM','?']],[['AM',1],['MB',1]]),g:`Gấp đôi sao cho hai đầu trùng nhau thì nếp gấp M là trung điểm của ${vt} AB.\nAM = MB = ${L} : 2 = ${v} (cm).`}}],
   [2,()=>{const N=TEN(2,NM),[A,B]=N,M=P(['M','I']);const x=R(2,9);const ST=[[`Nếu ${M} là trung điểm của ${A}${B} thì ${A}${M} = ${M}${B} = ${A}${B} : 2`,true],[`Nếu ${A}${M} = ${M}${B} thì ${M} luôn là trung điểm của ${A}${B}`,false],[`Nếu ${M} nằm giữa ${A}, ${B} và ${A}${M} = ${M}${B} thì ${M} là trung điểm của ${A}${B}`,true],[`Mỗi đoạn thẳng có đúng một trung điểm`,true],[`Nếu ${M} là trung điểm của ${A}${B} thì ${A}${B} = ${M}${A} : 2`,false]];const s=P(ST);
     return {q:`Khẳng định "${s[0]}" đúng hay sai?`,a:s[1]?'Đúng':'Sai',opts:DS.slice(),sp:THANG([[A,0],[M,x],[B,2*x]],'doan',[],[[A+M,1],[M+B,1]]),
      g:s[1]?`Khẳng định đúng (theo định nghĩa, tính chất trung điểm: ${M} nằm giữa ${A}, ${B} và ${M}${A} = ${M}${B}).`:`Khẳng định sai. ${/luôn/.test(s[0])?`Điểm ${M} có ${A}${M} = ${M}${B} nhưng có thể không nằm trên đoạn ${A}${B} (không thẳng hàng với ${A}, ${B}).`:`Đúng phải là ${A}${B} = 2 · ${M}${A}.`}`}}],
  ],true);}

 /* ---- t6_bangtk: bảng thống kê, biểu đồ tranh ---- */
 {const DT=[['học sinh','bạn'],['cây','cây'],['quyển sách','quyển'],['chiếc xe đạp','chiếc'],['kg giấy vụn','kg'],['con gà','con'],['hộp sữa','hộp'],['bông hoa','bông']];
  const CHUDE=[['Môn thể thao yêu thích',['Bóng đá','Cầu lông','Bơi','Cờ vua','Bóng rổ'],'Số học sinh'],['Loại quả yêu thích',['Cam','Táo','Xoài','Chuối','Nho'],'Số học sinh'],['Số sách thư viện cho mượn',['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu'],'Số sách'],['Màu sắc yêu thích',['Đỏ','Xanh','Vàng','Tím','Trắng'],'Số học sinh'],['Số cây trồng được',['Lớp 6A','Lớp 6B','Lớp 6C','Lớp 6D'],'Số cây'],['Phương tiện đến trường',['Đi bộ','Xe đạp','Xe buýt','Bố mẹ đưa'],'Số học sinh']];
  const BANG=(cd,ks,vs,hoi)=>'@img:bang:'+cd[0].replace(/[;|:]/g,'')+';'+cd[2]+'|'+ks.map((k,i)=>k+';'+(hoi===i?'?':vs[i])).join('|');
  const mk=()=>{const cd=P(CHUDE),k=R(4,Math.min(5,cd[1].length));const ks=SH(cd[1]).slice(0,k);let vs;for(let t=0;t<30;t++){vs=ks.map(()=>R(2,30));if(new Set(vs).size===k)break}return {cd,ks,vs}};
  VA('6','t6_bangtk',.1,[
   [4,()=>{const d=P(DT),u=P([2,3,4,5,10,20,50]),n=R(2,12),v=u*n;return {q:`Trong một biểu đồ tranh, mỗi biểu tượng ★ ứng với ${u} ${d[0]}. Một hàng có ${n} biểu tượng ★. Hàng đó biểu diễn bao nhiêu ${d[0]}?`,a:so(v),n:v,sp:'b30_tranh:'+u+'|'+d[0]+'|'+n,
     g:`Mỗi ★ ứng với ${u} ${d[0]}, hàng có ${n} ★.\nSố ${d[0]}: ${u} · ${n} = ${so(v)} (${d[1]}).`}}],
   [3,()=>{const d=P(DT),u=P([2,4,5,10,20]),n=R(3,12),h=P([2,4]),v=u*n+u/h*0;const k=R(1,Math.min(5,n-1)),them=u*k;return {q:`Trong biểu đồ tranh như hình (mỗi ★ ứng với ${u} ${d[0]}), nếu hàng này được thêm ${them} ${d[0]} thì phải vẽ thêm bao nhiêu biểu tượng ★?`,a:String(k),n:k,sp:'b30_tranh:'+u+'|'+d[0]+'|'+n,
     g:`Mỗi ★ ứng với ${u} ${d[0]}.\nSố ★ cần vẽ thêm: ${them} : ${u} = ${k}.`}}],
   [4,()=>{const {cd,ks,vs}=mk(),mx=Math.max(...vs),mn=Math.min(...vs),t=R(0,1);const i=vs.indexOf(t?mx:mn),r=ks[i];return {q:`Quan sát bảng thống kê "${cd[0]}". ${t?'Mục nào có số lượng nhiều nhất?':'Mục nào có số lượng ít nhất?'}`,a:r,opts:U(r,SH(ks)),sp:BANG(cd,ks,vs),
     g:`So sánh các số trong bảng: ${ks.map((k,j)=>k+': '+vs[j]).join('; ')}.\nSố ${t?'lớn':'nhỏ'} nhất là ${t?mx:mn} ứng với "${r}".`}}],
   [4,()=>{const {cd,ks,vs}=mk(),v=vs.reduce((a,b)=>a+b,0);return {q:`Quan sát bảng thống kê "${cd[0]}". Tính tổng ${cd[2].toLowerCase()} trong bảng.`,a:so(v),n:v,sp:BANG(cd,ks,vs),g:`Tổng: ${vs.join(' + ')} = ${v}.`}}],
   [3,()=>{const {cd,ks,vs}=mk();const [i,j]=SH([...ks.keys()]).slice(0,2);const v=Math.abs(vs[i]-vs[j]);const [x,y]=vs[i]>vs[j]?[i,j]:[j,i];return {q:`Quan sát bảng thống kê "${cd[0]}". "${ks[x]}" nhiều hơn "${ks[y]}" bao nhiêu?`,a:so(v),n:v,sp:BANG(cd,ks,vs),
     g:`"${ks[x]}": ${vs[x]}; "${ks[y]}": ${vs[y]}.\nHiệu: ${vs[x]} – ${vs[y]} = ${v}.`}}],
   [3,()=>{const {cd,ks,vs}=mk(),i=R(0,ks.length-1),T=vs.reduce((a,b)=>a+b,0);return {q:`Bảng thống kê "${cd[0]}" bị mờ một ô (dấu ?). Biết tổng của cả bảng là ${T}. Tìm số còn thiếu ở mục "${ks[i]}".`,a:so(vs[i]),n:vs[i],sp:BANG(cd,ks,vs,i),
     g:`Tổng các mục còn lại: ${vs.filter((_,j)=>j!==i).join(' + ')} = ${T-vs[i]}.\nSố còn thiếu: ${T} – ${T-vs[i]} = ${vs[i]}.`}}],
  ],true);}

 /* ---- t6_ketqua: kết quả có thể và sự kiện ---- */
 {const MAU=['đỏ','xanh dương','xanh lá','vàng','cam','tím','hồng','nâu'];
  const SKX=[['số chấm là số chẵn',[2,4,6]],['số chấm là số lẻ',[1,3,5]],['số chấm là số nguyên tố',[2,3,5]],['số chấm chia hết cho 3',[3,6]],['số chấm lớn hơn 4',[5,6]],['số chấm nhỏ hơn 3',[1,2]],['số chấm không nhỏ hơn 3',[3,4,5,6]],['số chấm là ước của 6',[1,2,3,6]],['số chấm lớn hơn 1',[2,3,4,5,6]],['số chấm khác 6',[1,2,3,4,5]],['số chấm là hợp số',[4,6]],['số chấm lớn hơn 2 và nhỏ hơn 6',[3,4,5]],['số chấm chia hết cho 2 và 3',[6]],['số chấm nhỏ hơn 4',[1,2,3]],['số chấm lớn hơn 3',[4,5,6]]];
  VA('6','t6_ketqua',.1,[
   [3,()=>{const s=P(SKX),v=s[1].length;return {q:`${P(['Gieo một con xúc xắc 6 mặt.','Bạn '+P(NG)+' gieo một con xúc xắc.','Gieo ngẫu nhiên một con xúc xắc.'])} Có bao nhiêu kết quả có thể làm cho sự kiện "${s[0]}" xảy ra?`,a:String(v),n:v,sp:'b31_xucxac',g:`Các kết quả có thể: 1, 2, 3, 4, 5, 6 chấm.\nKết quả làm sự kiện xảy ra: ${s[1].join(', ')}.\nCó ${v} kết quả.`}}],
   [3,()=>{const s=P(SKX),r='{'+s[1].join('; ')+'}';const sai=[];for(let t=0;t<30&&sai.length<5;t++){const z=SH([1,2,3,4,5,6]).slice(0,R(2,4)).sort((a,b)=>a-b),zz='{'+z.join('; ')+'}';if(zz!==r&&!sai.includes(zz))sai.push(zz)}
     return {q:`Gieo một con xúc xắc 6 mặt. Tập hợp các kết quả (số chấm) làm cho sự kiện "${s[0]}" xảy ra là:`,a:r,opts:U(r,sai),sp:'b31_xucxac',g:`Xét từng mặt 1, 2, 3, 4, 5, 6: những mặt thỏa mãn "${s[0]}" là ${s[1].join(', ')}.\nTập hợp: ${r}.`}}],
   [3,()=>{const n=R(3,8),ms=MAU.slice(0,n);return {q:`Một hộp có ${n} quả bóng: ${ms.join(', ')} (mỗi màu một quả). Lấy ngẫu nhiên 1 quả. Có bao nhiêu kết quả có thể xảy ra?`,a:String(n),n:n,sp:'b31_hop:'+n,g:`Mỗi quả bóng là một kết quả có thể: ${ms.join(', ')}.\nCó ${n} kết quả có thể.`}}],
   [2,()=>{const n=R(5,12);return {q:`Một hộp có ${n} tấm thẻ ghi các số 1, 2, …, ${n}. Rút ngẫu nhiên 1 thẻ. Có bao nhiêu kết quả có thể xảy ra?`,a:String(n),n:n,sp:'b34_the:'+n,g:`Mỗi tấm thẻ là một kết quả có thể: 1, 2, …, ${n}.\nCó ${n} kết quả có thể.`}}],
   [7,()=>{const n=R(5,12),[t,ds]=CARDEV(n);if(!ds.length)return null;
     return {q:`Một hộp có ${n} tấm thẻ ghi các số 1, 2, …, ${n}. Rút ngẫu nhiên 1 thẻ. Có bao nhiêu kết quả có thể làm cho sự kiện "Số ghi trên thẻ ${t}" xảy ra?`,a:String(ds.length),n:ds.length,sp:'b34_the:'+n,g:`Các kết quả có thể: 1, 2, …, ${n}.\nKết quả làm sự kiện xảy ra: ${ds.join(', ')}.\nCó ${ds.length} kết quả.`}}],
   [4,()=>{const n=R(5,12),[t,ds]=CARDEV(n);if(!ds.length||ds.length>6)return null;const r='{'+ds.join('; ')+'}';const all=[...Array(n).keys()].map(i=>i+1);const sai=[];
     for(let z=0;z<30&&sai.length<4;z++){let c=ds.slice();const m=R(0,2);if(m===0&&c.length>1)c.splice(R(0,c.length-1),1);else{const x=P(all.filter(v=>!c.includes(v)));if(x==null)continue;if(m===1)c.push(x);else c[R(0,c.length-1)]=x}c=[...new Set(c)].sort((a,b)=>a-b);const cs='{'+c.join('; ')+'}';if(cs!==r&&!sai.includes(cs))sai.push(cs)}
     return {q:`Một hộp có ${n} tấm thẻ ghi các số 1, 2, …, ${n}. Rút ngẫu nhiên 1 thẻ. Tập hợp các kết quả làm cho sự kiện "Số ghi trên thẻ ${t}" xảy ra là:`,a:r,opts:U(r,sai),sp:'b34_the:'+n,g:`Xét lần lượt các số 1, 2, …, ${n}: các số ${t} là ${ds.join(', ')}.\nTập hợp cần tìm: ${r}.`}}],
   [3,()=>{const d=R(0,6),x=R(0,6);if(d+x<1)return null;const k=R(0,2);let t,a,g;const kq=['Chắc chắn xảy ra','Không thể xảy ra','Có thể xảy ra'];
     if(k===0){t='lấy được quả bóng màu vàng';a=kq[1];g=`Trong hộp chỉ có bóng đỏ và bóng xanh, không có bóng vàng.\nSự kiện "${t}" không thể xảy ra.`}
     else if(k===1){t='lấy được quả bóng màu đỏ';a=d===0?kq[1]:x===0?kq[0]:kq[2];g=d===0?`Hộp không có bóng đỏ nên sự kiện không thể xảy ra.`:x===0?`Hộp chỉ có bóng đỏ nên chắc chắn lấy được bóng đỏ.`:`Hộp có cả bóng đỏ (${d} quả) và bóng xanh (${x} quả) nên có thể lấy được bóng đỏ, cũng có thể không.\nSự kiện có thể xảy ra.`}
     else{t='lấy được quả bóng màu đỏ hoặc màu xanh';a=kq[0];g=`Mọi quả bóng trong hộp đều màu đỏ hoặc màu xanh.\nSự kiện chắc chắn xảy ra.`}
     return {q:`Một hộp ${d&&x?`có ${d} quả bóng đỏ và ${x} quả bóng xanh`:d?`chỉ có ${d} quả bóng đỏ`:`chỉ có ${x} quả bóng xanh`} (như hình). Lấy ngẫu nhiên 1 quả. Sự kiện "${t}" là:`,a,opts:kq.slice(),sp:'b28_hop:'+d+':'+x,g}}],
   [2,()=>{const n=R(5,12),a=R(1,n+3),cmp=P(['lớn hơn','không vượt quá']);const v=cmp==='lớn hơn'?Math.max(0,n-a):Math.min(n,a);const kq=['Chắc chắn xảy ra','Không thể xảy ra','Có thể xảy ra'];const r=v===0?kq[1]:v===n?kq[0]:kq[2];
     return {q:`Một hộp có ${n} tấm thẻ ghi các số 1, 2, …, ${n}. Rút ngẫu nhiên 1 thẻ. Sự kiện "số ghi trên thẻ ${cmp} ${a}" là:`,a:r,opts:kq.slice(),sp:'b34_the:'+n,
      g:`Có ${v} trong ${n} thẻ thỏa mãn "số ${cmp} ${a}".\n${v===0?'Không thẻ nào thỏa mãn nên sự kiện không thể xảy ra.':v===n?'Mọi thẻ đều thỏa mãn nên sự kiện chắc chắn xảy ra.':'Có thẻ thỏa mãn, có thẻ không nên sự kiện có thể xảy ra.'}`}}],
  ],true);}

 /* ---- t6_luythua: lũy thừa với số mũ tự nhiên ---- */
 {const KH=(a,m)=>m===2&&a<=8?'th6_khoi:'+Array(a).fill(a).join(',')+':1':(m===3&&a<=6?'th6_khoi:'+Array(a).fill(a).join(',')+':'+a:'');
  VA('6','t6_luythua',.12,[
   [6,()=>{const a=R(2,6),m=P([2,2,3]),v=a**m,t=R(0,2);const hinh=m===2?P(['một tấm hình vuông','một lớp hình vuông']):P(['một khối lập phương','một khối hình lập phương']);
     const dau=`Hình bên gồm các khối lập phương nhỏ xếp thành ${hinh} có mỗi cạnh gồm ${a} khối.`;
     if(t===0)return {q:`${dau} Số khối lập phương nhỏ là ${a}${sp(m)}. Tính ${a}${sp(m)}.`,a:so(v),n:v,sp:KH(a,m),g:`${a}${sp(m)} = ${Array(m).fill(a).join(' · ')} = ${so(v)}.\nVậy có ${so(v)} khối lập phương nhỏ.`};
     if(t===1){const r=a+sp(m);return {q:`${dau} Viết số khối lập phương nhỏ dưới dạng một lũy thừa.`,a:r,opts:U(r,SH([m+sp(a),a+sp(m===2?3:2),String(a*m),a+' · '+m])),sp:KH(a,m),g:`Số khối là ${Array(m).fill(a).join(' · ')} = ${r}.`}}
     return {q:`${dau} Có tất cả bao nhiêu khối lập phương nhỏ?`,a:so(v),n:v,sp:KH(a,m),g:`Số khối: ${Array(m).fill(a).join(' · ')} = ${a}${sp(m)} = ${so(v)}.`}}],
   [4,()=>{const a=R(3,15),v=a*a,t=R(0,1);if(t){const r=a+'²';return {q:`Diện tích hình vuông cạnh ${a} cm (như hình) viết dưới dạng lũy thừa là:`,a:r+' cm²',opts:U(r+' cm²',SH(['2'+sp(a)+' cm²',a+'³ cm²',(2*a)+' cm²',(4*a)+'² cm²'])),sp:'n06_deu:4:'+a,g:`Diện tích hình vuông = cạnh · cạnh = ${a} · ${a} = ${a}² (cm²).`}}
     return {q:`Một hình vuông có cạnh ${a} cm. Diện tích của nó bằng ${a}${sp(2)} cm². Tính diện tích đó.`,a:so(v)+' cm²',n:v,fm:z=>so(z)+' cm²',sp:'n06_deu:4:'+a,g:`Diện tích hình vuông = cạnh · cạnh = ${a}${sp(2)} = ${a} · ${a} = ${v} (cm²).`}}],
   [3,()=>{const a=P([2,2,3,3,4,5,6,7,8,9,10,11,12]),m=R(2,a<=3?7:a<=5?4:a===10?6:a<=9?3:2),v=a**m;return {q:`Tính giá trị của lũy thừa ${a}${sp(m)}.`,a:so(v),n:v,g:`${a}${sp(m)} = ${Array(m).fill(a).join(' · ')} = ${so(v)}.`}}],
   [2,()=>{const a=R(2,12),m=R(2,6),r=`${a}${sp(m)}`;return {q:`Viết gọn tích sau dưới dạng lũy thừa: ${Array(m).fill(a).join(' · ')}`,a:r,opts:U(r,SH([`${m}${sp(a)}`,`${a}${sp(m+1)}`,`${a*m}`,`${a}${sp(m-1)}`,`${a} · ${m}`])),g:`Tích của ${m} thừa số bằng nhau, mỗi thừa số bằng ${a}, viết là ${a}${sp(m)} (cơ số ${a}, số mũ ${m}).`}}],
   [2,()=>{const a=P([2,3,4,5,10]),m=R(2,a===2?9:a===3?6:4),v=a**m,t=R(0,1);if(t)return {q:`Tìm số tự nhiên n, biết ${a}ⁿ = ${so(v)}.`,a:'n = '+m,n:m,fm:z=>'n = '+z,g:`${so(v)} = ${Array(m).fill(a).join(' · ')} = ${a}${sp(m)}.\nVậy ${a}ⁿ = ${a}${sp(m)} ⇒ n = ${m}.`};
     const r=a+sp(m);return {q:`Viết số ${so(v)} dưới dạng lũy thừa với cơ số ${a}.`,a:r,opts:U(r,SH([a+sp(m+1),a+sp(m-1),m+sp(a),(a*a)+sp(m)])),g:`${so(v)} = ${Array(m).fill(a).join(' · ')} = ${r}.`}}],
   [1,()=>{const k=R(2,9),v=10**k;return {q:`Viết số ${so(v)} dưới dạng lũy thừa của 10.`,a:'10'+sp(k),opts:U('10'+sp(k),SH(['10'+sp(k+1),'10'+sp(k-1),k+'¹⁰','10 · '+k])),g:`${so(v)} là chữ số 1 theo sau ${k} chữ số 0, nên ${so(v)} = 10${sp(k)}.`}}],
   [2,()=>{let a=R(2,5),m=R(2,4),b=R(2,5),n=R(2,4);for(let t=0;t<20&&(a===b||a**m===b**n);t++){b=R(2,6)}const x=a**m,y=b**n,r=x>y?'>':x<y?'<':'=';return {q:`So sánh: ${a}${sp(m)} … ${b}${sp(n)}`,a:r,opts:['<','>','='],g:`${a}${sp(m)} = ${x}; ${b}${sp(n)} = ${y}.\nVì ${x} ${r} ${y} nên ${a}${sp(m)} ${r} ${b}${sp(n)}.`}}],
   [3,()=>{const a=R(2,6),m=R(2,3),b=R(2,9),n=2,t=R(0,2);const x=a**m,y=b**n;let e,v,gg;if(t===0){e=`${a}${sp(m)} + ${b}${sp(n)}`;v=x+y;gg=`${x} + ${y}`}else if(t===1){if(x===y)return null;e=x>y?`${a}${sp(m)} – ${b}${sp(n)}`:`${b}${sp(n)} – ${a}${sp(m)}`;v=Math.abs(x-y);gg=x>y?`${x} – ${y}`:`${y} – ${x}`}else{const c=R(2,9);e=`${c} · ${a}${sp(m)}`;v=c*x;gg=`${c} · ${x}`}
     return {q:`Tính giá trị biểu thức: ${e}`,a:so(v),n:v,g:`Tính lũy thừa trước: ${e} = ${gg} = ${so(v)}.`}}],
  ],false);}

 /* ---- t6_luythua2: nhân, chia hai lũy thừa cùng cơ số ---- */
 {const BS=['2','3','5','7','10','a','x','b'];
  VA('6','t6_luythua2',.12,[
   [4,()=>{const a=P(BS),m=R(2,9),n=R(1,9),r=a+sp(m+n);return {q:`Viết kết quả dưới dạng một lũy thừa: ${a}${sp(m)} · ${a}${n===1?'':sp(n)}`,a:r,opts:U(r,SH([a+sp(m*n),/\d/.test(a)?(a*a)+sp(m+n):a+sp(m+n-1),a+sp(m),a+sp(Math.abs(m-n)||m+n+1)])),
     g:`aᵐ · aⁿ = aᵐ⁺ⁿ (giữ nguyên cơ số, cộng các số mũ).\n${a}${sp(m)} · ${a}${n===1?'':sp(n)} = ${a}${sp(m)}⁺${sp(n)} = ${r}.`}}],
   [4,()=>{const a=P(BS),n=R(1,6),m=n+R(1,7),r=a+(m-n===1?'':sp(m-n));return {q:`Viết kết quả dưới dạng một lũy thừa: ${a}${sp(m)} : ${a}${n===1?'':sp(n)}${/[a-z]/.test(a)?` (${a} ≠ 0)`:''}`,a:r,opts:U(r,SH([a+sp(m+n),m%n===0&&m/n>1?a+sp(m/n):a+sp(m-n+1),a+sp(m),'1'])),
     g:`aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m ≥ n): giữ nguyên cơ số, trừ các số mũ.\n${a}${sp(m)} : ${a}${n===1?'':sp(n)} = ${a}${sp(m)}⁻${sp(n)} = ${r}.`}}],
   [3,()=>{const a=P(BS),m=R(2,6),n=R(2,6),k=R(1,5),r=a+sp(m+n+k);return {q:`Viết kết quả dưới dạng một lũy thừa: ${a}${sp(m)} · ${a}${sp(n)} · ${a}${k===1?'':sp(k)}`,a:r,opts:U(r,SH([a+sp(m*n*k),a+sp(m+n),a+sp(m+n+k+1),a+sp(m*n+k)])),g:`Cộng các số mũ: ${m} + ${n} + ${k} = ${m+n+k}.\nKết quả: ${r}.`}}],
   [3,()=>{const a=P(['2','3','5','10']),m=R(2,6),n=R(1,m),t=R(0,1);const e=t?m+n:m-n;if(e===0)return null;const v=(+a)**e;if(v>100000)return null;return {q:`Tính giá trị: ${a}${sp(m)} ${t?'·':':'} ${a}${n===1?'':sp(n)}`,a:so(v),n:v,g:`${a}${sp(m)} ${t?'·':':'} ${a}${n===1?'':sp(n)} = ${a}${sp(e)} = ${so(v)}.`}}],
   [3,()=>{const a=P(['2','3','5','7','x','a']),m=R(2,8),n=R(1,8),t=R(0,1);if(t)return {q:`Tìm số tự nhiên n, biết ${a}${sp(m)} · ${a}ⁿ = ${a}${sp(m+n)}.`,a:'n = '+n,n:n,fm:z=>'n = '+z,g:`${a}${sp(m)} · ${a}ⁿ = ${a}${sp(m)}⁺ⁿ = ${a}${sp(m+n)} ⇒ ${m} + n = ${m+n} ⇒ n = ${n}.`};
     const M=m+n;return {q:`Tìm số tự nhiên n, biết ${a}${sp(M)} : ${a}ⁿ = ${a}${sp(m)}${/[a-z]/.test(a)?` (${a} ≠ 0)`:''}.`,a:'n = '+n,n:n,fm:z=>'n = '+z,g:`${a}${sp(M)} : ${a}ⁿ = ${a}${sp(M)}⁻ⁿ = ${a}${sp(m)} ⇒ ${M} – n = ${m} ⇒ n = ${n}.`}}],
   [2,()=>{const a=P(['2','3','5','x','a']),m=R(2,6),n=R(2,6),k=R(1,m+n-1),r=a+(m+n-k===1?'':sp(m+n-k));return {q:`Viết kết quả dưới dạng một lũy thừa: ${a}${sp(m)} · ${a}${sp(n)} : ${a}${k===1?'':sp(k)}${/[a-z]/.test(a)?` (${a} ≠ 0)`:''}`,a:r,opts:U(r,SH([a+sp(m+n+k),a+sp(m*n-k>0?m*n-k:m*n),a+sp(m+n),a+sp(m+n-k+1)])),
     g:`${a}${sp(m)} · ${a}${sp(n)} = ${a}${sp(m+n)}.\n${a}${sp(m+n)} : ${a}${k===1?'':sp(k)} = ${a}${sp(m+n)}⁻${sp(k)} = ${r}.`}}],
  ],false);}

 /* ---- t6_chiahet: dấu hiệu chia hết cho 2, 3, 5, 9 ---- */
 {const ds=x=>String(x).split('').reduce((s,c)=>s+ +c,0);
  const TC=[['2',x=>x%2===0,x=>`chữ số tận cùng là ${x%10}`],['5',x=>x%5===0,x=>`chữ số tận cùng là ${x%10}`],['3',x=>x%3===0,x=>`tổng các chữ số bằng ${ds(x)}`],['9',x=>x%9===0,x=>`tổng các chữ số bằng ${ds(x)}`],
   ['cả 2 và 5',x=>x%10===0,x=>`chữ số tận cùng là ${x%10}`],['cả 2 và 3',x=>x%6===0,x=>`chữ số tận cùng là ${x%10}, tổng các chữ số bằng ${ds(x)}`],['3 nhưng không chia hết cho 9',x=>x%3===0&&x%9!==0,x=>`tổng các chữ số bằng ${ds(x)}`],['cả 5 và 9',x=>x%45===0,x=>`chữ số tận cùng là ${x%10}, tổng các chữ số bằng ${ds(x)}`]];
  const LY={'2':'Số chia hết cho 2 khi chữ số tận cùng là 0, 2, 4, 6, 8.','5':'Số chia hết cho 5 khi chữ số tận cùng là 0 hoặc 5.','3':'Số chia hết cho 3 khi tổng các chữ số chia hết cho 3.','9':'Số chia hết cho 9 khi tổng các chữ số chia hết cho 9.'};
  const lyOf=t=>Object.keys(LY).filter(k=>t.includes(k)).map(k=>LY[k]).join('\n');
  const mkN=(f,ok,lo,hi)=>{for(let t=0;t<200;t++){const x=R(lo,hi);if(!!f(x)===ok)return x}return null};
  VA('6','t6_chiahet',.1,[
   [5,()=>{const c=P(TC),lo=P([100,1000,10000]),hi=lo*10-1;const r=mkN(c[1],true,lo,hi);if(r==null)return null;const w=[];for(let t=0;t<30&&w.length<3;t++){const x=mkN(c[1],false,lo,hi);if(x!=null&&!w.includes(x))w.push(x)}if(w.length<3)return null;
     const L4=SH([r,...w]).map(so);return {q:`Trong các số ${L4.join('; ')}, số nào chia hết cho ${c[0]}?`,a:so(r),opts:L4,g:`${lyOf(c[0])}\n${so(r)}: ${c[2](r)} ⇒ chia hết cho ${c[0]}.\n${w.map(x=>so(x)+': '+c[2](x)).join('; ')} ⇒ không thỏa mãn.`}}],
   [4,()=>{/* điền chữ số */const d=P(['3','9']),m=+d;const a=R(1,9),c=R(0,9),b0=R(0,9);const s0=a+c;const ok=[];for(let x=0;x<=9;x++)if((s0+x)%m===0)ok.push(x);const t=R(0,1);const v=t?Math.min(...ok):Math.max(...ok);
     return {q:`Thay □ bằng chữ số ${t?'nhỏ':'lớn'} nhất để số ${a}□${c} chia hết cho ${d}.`,a:'□ = '+v,n:v,fm:z=>'□ = '+z,g:`Số ${a}□${c} chia hết cho ${d} khi ${a} + □ + ${c} = ${s0} + □ chia hết cho ${d}.\nCác chữ số thỏa mãn: ${ok.join(', ')}.\nChữ số ${t?'nhỏ':'lớn'} nhất là ${v}.`}}],
   [3,()=>{const a=R(1,9),b=R(0,9),t=P(['2','5','cả 2 và 5']);const ok=[...Array(10).keys()].filter(x=>t==='2'?x%2===0:t==='5'?x%5===0:x===0);const s=ok.join(', ');
     return {q:`Thay □ bằng những chữ số nào để số ${a}${b}□ chia hết cho ${t}?`,a:s,opts:U(s,SH(['0; 2; 4; 6; 8'.replace(/; /g,', '),'0, 5','0','5','1, 3, 5, 7, 9','2, 4, 6, 8'])),g:`${t==='cả 2 và 5'?'Số chia hết cho cả 2 và 5 khi chữ số tận cùng là 0.':LY[t]}\nVậy □ ∈ {${ok.join('; ')}}.`}}],
   [4,()=>{const c=P(TC.slice(0,4)),x=R(100,9999),ok=c[1](x);return {q:`Số ${so(x)} có chia hết cho ${c[0]} không?`,a:ok?'Có':'Không',opts:CK.slice(),g:`${LY[c[0]]}\n${so(x)} có ${c[2](x)} ⇒ ${ok?'chia hết':'không chia hết'} cho ${c[0]}.`}}],
   [3,()=>{const c=P(TC),xs=[];for(let t=0;t<30&&xs.length<6;t++){const x=R(10,999);if(!xs.includes(x))xs.push(x)}const v=xs.filter(c[1]).length;return {q:`Trong các số ${xs.join('; ')}, có bao nhiêu số chia hết cho ${c[0]}?`,a:String(v),n:v,
     g:`${lyOf(c[0])}\nCác số chia hết cho ${c[0]}: ${xs.filter(c[1]).join('; ')||'không có'}.\nCó ${v} số.`}}],
   [2,()=>{const m=P([3,9]),a=m*R(5,60),b=R(10,300),ok=(a+b)%m===0;return {q:`Không tính tổng, cho biết tổng ${a} + ${b} có chia hết cho ${m} không?`,a:ok?'Có':'Không',opts:CK.slice(),
     g:`${a} có tổng các chữ số ${ds(a)} ⇒ ${a} chia hết cho ${m}.\n${b} có tổng các chữ số ${ds(b)} ⇒ ${b%m===0?'chia hết':'không chia hết'} cho ${m}.\nVậy tổng ${ok?'chia hết':'không chia hết'} cho ${m}.`}}],
  ],false);}

 /* ---- t6_snt: số nguyên tố, hợp số ---- */
 {const PR=[...Array(100).keys()].filter(isP),HS=[...Array(100).keys()].filter(x=>x>3&&!isP(x)),BAY=[51,57,87,91,93,49,77,39,27,33,21,69,81,63,95,85];
  const pt=x=>{const f={};let n=x;for(let d=2;d<=n&&d<100;d++)while(n%d===0){f[d]=(f[d]||0)+1;n/=d}return Object.keys(f).map(k=>k+(f[k]>1?sp(f[k]):'')).join(' · ')};
  const uocNho=x=>{for(let d=2;d*d<=x;d++)if(x%d===0)return d;return x};
  VA('6','t6_snt',.1,[
   [4,()=>{const r=P(PR.filter(x=>x>10)),w=SH(BAY).slice(0,3);const L4=SH([r,...w]).map(String);return {q:`Trong các số ${L4.join('; ')}, số nào là số nguyên tố?`,a:String(r),opts:L4,g:`${r} chỉ có hai ước là 1 và ${r} ⇒ số nguyên tố.\n${w.map(x=>`${x} = ${uocNho(x)} · ${x/uocNho(x)}`).join('; ')} ⇒ hợp số.`}}],
   [4,()=>{const r=P(BAY),w=SH(PR.filter(x=>x>10)).slice(0,3);const L4=SH([r,...w]).map(String);return {q:`Trong các số ${L4.join('; ')}, số nào là hợp số?`,a:String(r),opts:L4,g:`${r} = ${uocNho(r)} · ${r/uocNho(r)} nên ${r} có ước khác 1 và chính nó ⇒ hợp số.\n${w.join(', ')} là các số nguyên tố.`}}],
   [4,()=>{const x=P([12,18,20,24,28,30,36,40,42,45,48,50,54,56,60,63,72,75,80,84,90,96,98,100,108,120,126,140,150,168,180,200,210,225,252,300,360]);const r=pt(x);
     const f=r.split(' · ');const s1=r.replace(/[²³⁴⁵⁶]/g,''),s2=f.length>1?f.slice(1).join(' · ')+' · '+f[0].replace(/[²³⁴⁵⁶]/,''):'',s3=x%4===0?'4 · '+pt(x/4):'',s4=x%6===0?'6 · '+pt(x/6):'',s5=x%10===0?'10 · '+pt(x/10):'';
     const SUPB={'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6},dungPT=z=>{let t=1,ok=true;for(const w of z.split(' · ')){const m=w.match(/^(\d+)([²³⁴⁵⁶]?)$/);if(!m)return false;const b=+m[1];if(uocNho(b)!==b||b<2)ok=false;t*=Math.pow(b,m[2]?SUPB[m[2]]:1)}return ok&&t===x};
     return {q:`Phân tích số ${x} ra thừa số nguyên tố.`,a:r,opts:U(r,SH([s1,s3,s4,s5,s2,f.length>2?f.slice(0,-1).join(' · '):'',(()=>{const m=f[0].match(/^(\d+)([²³⁴⁵⁶]?)$/);if(!m)return '';const e=(m[2]?SUPB[m[2]]:1)+1;return [m[1]+(e>6?'':sp(e))].concat(f.slice(1)).join(' · ')})()].filter(z=>z&&z!==r&&!dungPT(z)))),g:`Chia lần lượt cho các số nguyên tố: ${(()=>{let n=x,o=[];for(let d=2;n>1&&o.length<20;)if(n%d===0){o.push(n+' : '+d+' = '+n/d);n/=d}else d++;return o.join('; ')})()}.\nVậy ${x} = ${r}.`}}],
   [3,()=>{const n=R(10,90);let p=n+1;while(!isP(p)&&p<200)p++;return {q:`Tìm số nguyên tố nhỏ nhất lớn hơn ${n}.`,a:String(p),n:p,g:`Xét lần lượt: ${(()=>{const o=[];for(let x=n+1;x<=p;x++)o.push(x+(isP(x)?' là số nguyên tố':' = '+uocNho(x)+' · '+x/uocNho(x)));return o.join('; ')})()}.\nVậy số cần tìm là ${p}.`}}],
   [3,()=>{const a=R(1,8)*10,b=a+R(10,20),ds=PR.filter(x=>x>a&&x<b);return {q:`Có bao nhiêu số nguyên tố lớn hơn ${a} và nhỏ hơn ${b}?`,a:String(ds.length),n:ds.length,g:`Các số nguyên tố trong khoảng đó: ${ds.join(', ')||'không có'}.\nCó ${ds.length} số.`}}],
   [3,()=>{const ST=[['Số 1 là số nguyên tố',false,'Số 1 chỉ có một ước nên không là số nguyên tố, cũng không là hợp số.'],['Số 0 là hợp số',false,'Số 0 không là số nguyên tố, cũng không là hợp số.'],['Số 2 là số nguyên tố chẵn duy nhất',true,'2 chỉ có hai ước 1 và 2; mọi số chẵn lớn hơn 2 đều chia hết cho 2 nên là hợp số.'],['Mọi số nguyên tố đều là số lẻ',false,'Số 2 là số nguyên tố nhưng là số chẵn.'],['Mọi số lẻ đều là số nguyên tố',false,P(BAY)+' là số lẻ nhưng là hợp số.'],[`Số ${P(BAY)} là số nguyên tố`,false,''],[`Số ${P(PR.filter(x=>x>20))} là số nguyên tố`,true,''],['Tích của hai số nguyên tố là một hợp số',true,'Tích p · q có ít nhất các ước 1, p, q, p · q nên là hợp số.']];const s=P(ST);
     let g=s[2];if(!g){const x=+s[0].match(/\d+/)[0];g=isP(x)?`${x} chỉ có hai ước là 1 và ${x}.`:`${x} = ${uocNho(x)} · ${x/uocNho(x)} nên ${x} là hợp số.`}
     return {q:`Khẳng định "${s[0]}" đúng hay sai?`,a:s[1]?'Đúng':'Sai',opts:DS.slice(),g}}],
   [2,()=>{const x=P([12,18,20,28,30,42,45,50,60,66,70,84,90,98,105,110,126,130,150,165,210]);const ds=[];for(let d=2;d<=x;d++)if(x%d===0&&isP(d))ds.push(d);const r=ds.join('; ');
     return {q:`Tập hợp các ước nguyên tố của ${x} là:`,a:'{'+r+'}',opts:U('{'+r+'}',SH(['{1; '+r+'}','{'+ds.slice(0,-1).join('; ')+'}','{'+r+'; '+x+'}','{'+ds.concat([4]).sort((a,b)=>a-b).join('; ')+'}'])),g:`${x} = ${pt(x)}.\nCác ước nguyên tố của ${x}: ${r}.`}}],
  ],false);}

 /* ---- t6_boinguyen: bội và ước của số nguyên ---- */
 {const sz=x=>x<0?'–'+(-x):String(x);const uoc=n=>{const o=[];for(let d=1;d<=n;d++)if(n%d===0)o.push(d);return o};
  VA('6','t6_boinguyen',.1,[
   [4,()=>{const b=P([-9,-8,-7,-6,-5,-4,-3,3,4,5,6,7,8,9,11,12]),k=P([-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8]),r=b*k;const w=[];for(let t=0;t<60&&w.length<3;t++){const x=R(-80,80);if(x!==0&&x%b!==0&&!w.includes(x))w.push(x)}
     const L4=SH([r,...w]).map(sz);return {q:`Trong các số ${L4.join('; ')}, số nào là bội của ${sz(b)}?`,a:sz(r),opts:L4,g:`${sz(r)} = ${sz(b)} · ${k<0?'('+sz(k)+')':k} nên ${sz(r)} là bội của ${sz(b)}.\nCác số còn lại không chia hết cho ${sz(b)}.`}}],
   [4,()=>{const n=P([12,15,18,20,24,28,30,36,40,42,45,48,-12,-18,-20,-24,-30,-36]),us=uoc(Math.abs(n)),d=P(us)*P([1,-1]);const w=[];for(let t=0;t<60&&w.length<3;t++){const x=R(2,Math.abs(n))*P([1,-1]);if(n%x!==0&&!w.includes(x))w.push(x)}
     const L4=SH([d,...w]).map(sz);return {q:`Trong các số ${L4.join('; ')}, số nào là ước của ${sz(n)}?`,a:sz(d),opts:L4,g:`${sz(n)} = ${sz(d)} · ${n/d<0?'('+sz(n/d)+')':n/d} nên ${sz(d)} là ước của ${sz(n)}.`}}],
   [3,()=>{const n=P([4,6,8,9,10,12,14,15,16,18,20,21,-6,-8,-10,-12,-15]),us=uoc(Math.abs(n)),v=2*us.length;return {q:`Số ${sz(n)} có bao nhiêu ước nguyên?`,a:String(v),n:v,
     g:`Các ước tự nhiên của ${Math.abs(n)}: ${us.join('; ')} (${us.length} ước).\nMỗi ước dương a cho thêm ước âm –a.\nSố ước nguyên: 2 · ${us.length} = ${v}.`}}],
   [3,()=>{const n=P([6,8,10,12,15,9,14,4]),us=uoc(n),r='{'+us.map(x=>'–'+x).reverse().concat(us.map(String)).join('; ')+'}';
     return {q:`Tập hợp các ước nguyên của ${n} là:`,a:r,opts:U(r,SH(['{'+us.join('; ')+'}','{'+us.slice(1).map(x=>'–'+x).reverse().concat(us.slice(1).map(String)).join('; ')+'}','{'+us.map(x=>'–'+x).reverse().join('; ')+'}','{0; '+us.join('; ')+'}'])),g:`Ước tự nhiên của ${n}: ${us.join('; ')}.\nƯớc nguyên của ${n} gồm các số đó và các số đối của chúng: ${r}.`}}],
   [4,()=>{const b=R(2,9),lo=-R(2,6)*b-R(0,b-1),hi=R(2,6)*b+R(0,b-1);const ds=[];for(let x=lo+1;x<hi;x++)if(x%b===0)ds.push(x);return {q:`Có bao nhiêu bội của ${b} lớn hơn ${sz(lo)} và nhỏ hơn ${sz(hi)}?`,a:String(ds.length),n:ds.length,
     g:`Bội của ${b} có dạng ${b}k (k ∈ ℤ).\nCác bội thỏa mãn: ${ds.map(sz).join('; ')}.\nCó ${ds.length} số.`}}],
   [3,()=>{const b=P([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]),k=P([-9,-6,-5,-4,-3,-2,2,3,4,5,6,9]),a=b*k;return {q:`Biết ${sz(a)} là bội của ${sz(b)}. Tính thương ${sz(a)} : ${b<0?'('+sz(b)+')':b}.`,a:sz(k),n:k,fm:sz,g:`${sz(a)} = ${sz(b)} · ${k<0?'('+sz(k)+')':k}.\nVậy ${sz(a)} : ${b<0?'('+sz(b)+')':b} = ${sz(k)}.`}}],
   [2,()=>{const n=P([10,12,15,18,20,24]),us=uoc(n);const t=R(0,1);const ds=t?us.filter(x=>x>1):us;const v=ds.length*2;return {q:`Có bao nhiêu số nguyên x là ước của ${n}${t?' và x khác 1, khác –1':''}?`,a:String(v),n:v,
     g:`Ước nguyên của ${n}: ±${us.join('; ±')} (${2*us.length} số).${t?'\nBỏ 1 và –1: còn '+v+' số.':''}\nVậy có ${v} số nguyên x.`}}],
  ],false);}

 /* ---- t6_chuvi: chu vi, diện tích tam giác đều, hình vuông, lục giác đều ---- */
 {const TN={3:['tam giác đều','tam giác'],4:['hình vuông','hình vuông'],6:['lục giác đều','lục giác']};
  const cv=()=>P([R(3,20),R(3,20),R(2,9)+0.5,R(2,12)+R(1,9)/10]);
  VA('6','t6_chuvi',.12,[
   [5,()=>{const k=P([3,4,6]),a=cv(),v=r3(k*a);return {q:`Tính chu vi ${k===6?'hình lục giác đều':TN[k][0]} có cạnh ${so(a)} cm.`,a:cm(v),n:v,fm:cm,sp:'n06_deu:'+k+':'+a,g:`${TN[k][0][0].toUpperCase()+TN[k][0].slice(1)} có ${k} cạnh bằng nhau.\nChu vi: ${k} · ${so(a)} = ${so(v)} (cm).`}}],
   [3,()=>{const a=P([R(3,20),R(2,9)+0.5]),v=r3(a*a);return {q:`Tính diện tích hình vuông có cạnh ${so(a)} cm.`,a:so(v)+' cm²',n:v,fm:z=>so(z)+' cm²',sp:'n06_deu:4:'+a,g:`Diện tích hình vuông: S = a · a = ${so(a)} · ${so(a)} = ${so(v)} (cm²).`}}],
   [4,()=>{const k=P([3,4,6]),a=R(3,25),C=k*a;return {q:`${TN[k][0][0].toUpperCase()+TN[k][0].slice(1)} trong hình có chu vi ${C} cm. Tính độ dài mỗi cạnh.`,a:cm(a),n:a,fm:cm,sp:'n12_deu:'+k,g:`${TN[k][0][0].toUpperCase()+TN[k][0].slice(1)} có ${k} cạnh bằng nhau.\nĐộ dài mỗi cạnh: ${C} : ${k} = ${a} (cm).`}}],
   [3,()=>{const a=R(2,15),S=a*a;return {q:`Hình vuông trong hình có diện tích ${S} cm². Tính chu vi hình vuông đó.`,a:cm(4*a),n:4*a,fm:cm,sp:'n12_deu:4',g:`Diện tích = cạnh · cạnh = ${S} = ${a} · ${a} ⇒ cạnh = ${a} cm.\nChu vi: 4 · ${a} = ${4*a} (cm).`}}],
   [3,()=>{const s=R(4,30),S=6*s;return {q:`Một hình lục giác đều được ghép từ 6 tam giác đều bằng nhau, mỗi tam giác có diện tích ${s} cm². Tính diện tích hình lục giác đều.`,a:S+' cm²',n:S,fm:z=>so(z)+' cm²',sp:'n12_deu:6',g:`Diện tích lục giác đều = 6 · diện tích một tam giác đều = 6 · ${s} = ${S} (cm²).`}}],
   [3,()=>{const k=P([3,4,6]),a=R(2,9)*10,v=k*a,vt=P(['khung ảnh','bồn hoa','mặt bàn','tấm thảm']),gia=P([5,8,10,12,15]);const t=R(0,1);
     if(t)return {q:`Một ${vt} có dạng ${TN[k][0]} cạnh ${a} cm. Người ta viền dây trang trí quanh ${vt}. Cần bao nhiêu xăng-ti-mét dây?`,a:cm(v),n:v,fm:cm,sp:'n06_deu:'+k+':'+a,g:`Độ dài dây bằng chu vi ${TN[k][0]}: ${k} · ${a} = ${v} (cm).`};
     const m=R(2,9),g2=P([20,25,30,40,50]),vm=P(['bồn hoa','vườn rau','sân chơi','ao cá']),tien=m*k*g2;return {q:`Một ${vm} có dạng ${TN[k][0]} cạnh ${m} m. Làm hàng rào quanh ${vm} hết bao nhiêu tiền, biết mỗi mét rào giá ${g2} nghìn đồng?`,a:so(tien)+' nghìn đồng',n:tien,fm:z=>so(z)+' nghìn đồng',sp:'n12_deu:'+k,
      g:`Chu vi: ${k} · ${m} = ${k*m} (m).\nSố tiền: ${k*m} · ${g2} = ${so(tien)} (nghìn đồng).`}}],
  ],true);}

 /* ================= LỚP 7 ================= */

 /* ---- t7_stptuanhoan: số thập phân vô hạn tuần hoàn ---- */
 {const DEC=(t,d)=>{/* t/d với 0<t, trả "a,b(c)" */const ip=Math.floor(t/d);let r=t%d;const seen={},dg=[];let k=0;while(r&&seen[r]==null&&k<60){seen[r]=k++;r*=10;dg.push(Math.floor(r/d));r%=d}
   if(!r)return {s:ip+(dg.length?','+dg.join(''):''),hh:true,pre:dg.join(''),per:''};const i=seen[r];const pre=dg.slice(0,i).join(''),per=dg.slice(i).join('');return {s:ip+','+pre+'('+per+')',hh:false,pre,per}};
  const tg=d=>{let x=d;while(x%2===0)x/=2;while(x%5===0)x/=5;return x===1};
  const pickF=hh=>{for(let k=0;k<50;k++){const d=hh?P([2,4,5,8,10,16,20,25,40,50]):P([3,6,7,9,11,12,15,18,22,27,33]);const t=R(1,d*2-1);if(gcd(t,d)!==1)continue;return [t,d]}return hh?[1,4]:[1,3]};
  VA('7','t7_stptuanhoan',.1,[
   [4,()=>{const hh=R(0,1),[t,d]=pickF(hh);const k=R(1,3),T=t*k,D=d*k;const a=hh?'hữu hạn':'vô hạn tuần hoàn';const dp=d===1?[]:(()=>{const o=[];let x=d;for(let p=2;p<=x&&p<50;p++)while(x%p===0){if(!o.includes(p))o.push(p);x/=p}return o})();
     return {q:`Phân số ${T}/${D} viết được dưới dạng số thập phân hữu hạn hay vô hạn tuần hoàn?`,a,opts:['hữu hạn','vô hạn tuần hoàn'],
      g:`${k>1?`Rút gọn: ${T}/${D} = ${t}/${d}.\n`:''}Mẫu ${d} có các ước nguyên tố: ${dp.join(', ')}.\n${hh?'Mẫu chỉ có ước nguyên tố 2 và 5 ⇒ số thập phân hữu hạn':'Mẫu có ước nguyên tố khác 2 và 5 ⇒ số thập phân vô hạn tuần hoàn'}: ${t}/${d} = ${DEC(t,d).s}.`}}],
   [5,()=>{const [t,d]=pickF(0),x=DEC(t,d);if(x.per.length>6)return null;const ip=Math.floor(t/d);/* phương án nhiễu phải KHÁC GIÁ TRỊ với đáp án (vd. 1,1(1) = 1,(1) → loại) */
     const VAL=z=>{const m=String(z).match(/^(\d+),(\d*)(?:\((\d+)\))?$/);if(!m)return null;const a=BigInt(10)**BigInt(m[2].length),b=m[3]?BigInt(10)**BigInt(m[3].length)-1n:1n,den=a*b;return [BigInt(m[1])*den+BigInt(m[2]||'0')*b+BigInt(m[3]||'0'),den]};
     const v0=VAL(x.s),khac=z=>{const v=VAL(z);return v&&v[0]*v0[1]!==v0[0]*v[1]};const pr=x.per,rot=pr.length>1?pr.slice(1)+pr[0]:'',rev=pr.split('').reverse().join('');
     const cand=[ip+','+x.pre+pr,x.pre?ip+',('+x.pre+pr+')':'',rot?ip+','+x.pre+'('+rot+')':'',rev!==pr?ip+','+x.pre+'('+rev+')':'',ip+',0'+x.pre+'('+pr+')',ip+','+x.pre+'('+pr+pr[0]+')',ip+','+x.pre+pr[0]+'('+pr+')',(ip+1)+','+x.pre+'('+pr+')'].filter(z=>z&&z!==x.s&&khac(z));
     const op=U(x.s,SH(cand));if(op.length<4)return null;
     return {q:`Viết phân số ${t}/${d} dưới dạng số thập phân.`,a:x.s,opts:op,g:`Chia ${t} cho ${d}: ${t} : ${d} = ${ip},${x.pre}${x.per}${x.per}…, phần ${x.per} lặp lại mãi.\nVậy ${t}/${d} = ${x.s} (chu kì ${x.per}).`}}],
   [3,()=>{const [t,d]=pickF(0),x=DEC(t,d);if(x.per.length>6)return null;return {q:`Chu kì của số thập phân vô hạn tuần hoàn ${x.s} là:`,a:x.per,opts:U(x.per,SH([x.pre+x.per,x.per+x.per,x.per[0],x.per.length>1?x.per.split('').reverse().join(''):x.per+'0',x.pre||'0'])),g:`Trong ${x.s}, nhóm chữ số đặt trong ngoặc là nhóm lặp lại mãi, gọi là chu kì.\nChu kì là ${x.per}.`}}],
   [3,()=>{const t=R(1,2),per=t===1?String(R(1,8)):String(R(10,98));const q=t===1?9:99;const g=gcd(+per,q),r=frs(+per,q);return {q:`Viết số 0,(${per}) dưới dạng phân số tối giản.`,a:r,opts:U(r,SH([per+'/'+(t===1?10:100),frs(+per,q*10),(+per)+'/'+(q+1),'0,'+per+'/'+q,frs(+per,q-1)])),
     g:`0,(${per}) = ${per}/${q} (chu kì có ${t} chữ số ⇒ mẫu là ${q}).\n${g>1?`Rút gọn: ${per}/${q} = ${r}.`:`Phân số ${r} đã tối giản.`}`}}],
   [3,()=>{const [t,d]=pickF(0),x=DEC(t,d),k=R(1,2);const v=Math.round(t/d*10**k)/10**k;const r=so(v);if(String(v).split('.')[1]?.length!==k&&k>0){}const fx=v.toFixed(k).replace('.',',');const tr=(Math.floor(t/d*10**k)/10**k).toFixed(k).replace('.',',');const up=(Math.ceil(t/d*10**k)/10**k).toFixed(k).replace('.',',');
     return {q:`Làm tròn số ${x.s} đến ${k===1?'hàng phần mười':'hàng phần trăm'}.`,a:fx,opts:U(fx,SH(KHACGT(fx,[tr,up,(t/d).toFixed(k+1).replace('.',','),(Math.round(t/d*10**(k-1))/10**(k-1)).toFixed(Math.max(k-1,0)).replace('.',','),(Math.floor(t/d*10**(k+1))/10**(k+1)).toFixed(k+1).replace('.',',')]))),
      g:`${x.s} = ${(t/d).toFixed(k+3).replace('.',',')}…\nChữ số ngay sau hàng làm tròn là ${Math.floor(t/d*10**(k+1))%10} ${Math.floor(t/d*10**(k+1))%10>=5?'≥ 5 nên cộng thêm 1 vào hàng làm tròn':'< 5 nên giữ nguyên hàng làm tròn'}.\nKết quả: ${fx}.`}}],
   [2,()=>{const fs=[];for(let t=0;t<40&&fs.length<4;t++){const h=fs.length===0?1:0,[a,b]=pickF(h),k=R(1,3);const s=(a*k)+'/'+(b*k);if(!fs.some(f=>f[0]===s))fs.push([s,h])}if(fs.length<4)return null;
     return {q:'Phân số nào sau đây viết được dưới dạng số thập phân hữu hạn?',a:fs[0][0],opts:fs.map(f=>f[0]),g:`Rút gọn phân số rồi xét mẫu: mẫu chỉ có ước nguyên tố 2 và 5 thì viết được dưới dạng số thập phân hữu hạn.\n${fs.map(f=>{const [a,b]=f[0].split('/').map(Number),g=gcd(a,b);return f[0]+' = '+(a/g)+'/'+(b/g)+(f[1]?' (hữu hạn)':' (vô hạn tuần hoàn)')}).join('; ')}.`}}],
  ],false);}

 /* ---- t7_tgbangnhau: hai tam giác bằng nhau (sửa tận gốc: chỉ sinh bộ ba cạnh thỏa mãn bất đẳng thức tam giác) ---- */
 {const CAP=[[['A','B','C'],['M','N','P']],[['A','B','C'],['D','E','F']],[['A','B','C'],['A′','B′','C′']],[['M','N','P'],['H','I','K']],[['D','E','F'],['P','Q','R']],[['H','I','K'],['M','N','Q']]];
  const ba=()=>{for(let k=0;k<60;k++){const a=R(3,10),b=R(3,10),c=R(3,10);if(tgDep(a,b,c))return [a,b,c]}return [5,6,7]};
  const cap=()=>P(CAP.filter(x=>!x[1][0].includes('′')));
  const ves=(n1,n2,ab,bc,ca,ex)=>{const S=triS(bc,ca,ab);return TWO([S.A,S.B,S.C],n1,n2,ex)};
  const old=function(){/* dạng cũ (đề y hệt), nay chỉ sinh tam giác tồn tại */const [ab,bc,ca]=ba(),hoi=P([['MN',ab],['NP',bc],['MP',ca]]);
   return {q:`Cho ΔABC = ΔMNP với AB = ${ab} cm, BC = ${bc} cm, CA = ${ca} cm. Tính độ dài cạnh ${hoi[0]}.`,a:hoi[1]+' cm',n:hoi[1],fm:z=>z+' cm'}};
  VA('7','t7_tgbangnhau',.15,[
   [5,()=>{const [n1,n2]=cap(),[ab,bc,ca]=ba();const S=[[n1[0]+n1[1],n2[0]+n2[1],ab],[n1[1]+n1[2],n2[1]+n2[2],bc],[n1[2]+n1[0],n2[2]+n2[0],ca]];const h=P(S);const v=h[2];
     return {q:`Cho Δ${n1.join('')} = Δ${n2.join('')} với ${S.map(s=>s[0]+' = '+s[2]+' cm').join(', ')}. Tính độ dài cạnh ${h[1]}.`,a:cm(v),n:v,fm:cm,
      sp:ves(n1,n2,ab,bc,ca,['l~'+n1[0]+n1[1]+'~'+ab+' cm','l~'+n1[1]+n1[2]+'~'+bc+' cm','l~'+n1[2]+n1[0]+'~'+ca+' cm','l~'+h[1]+'~?']),
      g:`Δ${n1.join('')} = Δ${n2.join('')} nên các cạnh tương ứng bằng nhau: ${S.map(s=>s[1]+' = '+s[0]).join(', ')}.\nVậy ${h[1]} = ${h[0]} = ${v} cm.`}}],
   [4,()=>{const [n1,n2]=cap();let x=R(30,100),y=R(30,110);for(let k=0;k<20&&x+y>=160;k++){x=R(30,90);y=R(30,90)}const z=180-x-y;const i=R(0,2);/* biết góc tại 2 đỉnh của Δ1, hỏi góc tương ứng với đỉnh còn lại ở Δ2 */
     const A=[x,y,z];const kn=[0,1,2].filter(j=>j!==i);
     return {q:`Cho Δ${n1.join('')} = Δ${n2.join('')}, biết góc ${n1[kn[0]]} = ${A[kn[0]]}°, góc ${n1[kn[1]]} = ${A[kn[1]]}°. Tính số đo góc ${n2[i]}.`,a:A[i]+'°',n:A[i],fm:v=>v+'°',
      sp:'n09_tg2:'+y+':'+z+':n='+n1.join('')+':mn='+n2.join('')+':'+(kn.map(j=>'g'+j+'='+A[j]+'°').join(':'))+':mg'+i+'=?',
      g:`Trong Δ${n1.join('')}: góc ${n1[i]} = 180° – ${A[kn[0]]}° – ${A[kn[1]]}° = ${A[i]}°.\nΔ${n1.join('')} = Δ${n2.join('')} nên góc ${n2[i]} = góc ${n1[i]} = ${A[i]}°.`}}],
   [3,()=>{const [n1,n2]=cap(),[ab,bc,ca]=ba(),p=ab+bc+ca;return {q:`Cho Δ${n1.join('')} = Δ${n2.join('')}. Biết ${n1[0]}${n1[1]} = ${ab} cm, ${n2[1]}${n2[2]} = ${bc} cm, ${n1[0]}${n1[2]} = ${ca} cm. Tính chu vi tam giác ${n2.join('')}.`,a:cm(p),n:p,fm:cm,
     sp:ves(n1,n2,ab,bc,ca,['l~'+n1[0]+n1[1]+'~'+ab+' cm','l~'+n2[1]+n2[2]+'~'+bc+' cm','l~'+n1[2]+n1[0]+'~'+ca+' cm']),
     g:`Δ${n1.join('')} = Δ${n2.join('')} ⇒ ${n2[0]}${n2[1]} = ${n1[0]}${n1[1]} = ${ab} cm, ${n2[0]}${n2[2]} = ${n1[0]}${n1[2]} = ${ca} cm.\nChu vi Δ${n2.join('')}: ${ab} + ${bc} + ${ca} = ${p} (cm).`}}],
   [3,()=>{const [n1,n2]=cap(),[ab,bc,ca]=ba(),i=R(0,2),j=(i+1)%3;const r=n2[i]+n2[j];
     return {q:`Cho Δ${n1.join('')} = Δ${n2.join('')}. Cạnh tương ứng với cạnh ${n1[i]}${n1[j]} là cạnh nào?`,a:r,opts:U(r,SH([n2[j]+n2[(j+1)%3],n2[(j+1)%3]+n2[i],n2[i]+n1[j]])),sp:ves(n1,n2,ab,bc,ca),
      g:`Viết theo thứ tự đỉnh tương ứng: ${n1[0]} ↔ ${n2[0]}, ${n1[1]} ↔ ${n2[1]}, ${n1[2]} ↔ ${n2[2]}.\nCạnh ${n1[i]}${n1[j]} tương ứng với cạnh ${r}.`}}],
   [2,()=>{const [n1,n2]=cap(),[ab,bc,ca]=ba();const ST=[[`${n1[0]}${n1[1]} = ${n2[0]}${n2[1]}`,true],[`${n1[1]}${n1[2]} = ${n2[0]}${n2[2]}`,false],[`góc ${n1[1]} = góc ${n2[1]}`,true],[`góc ${n1[0]} = góc ${n2[2]}`,false],[`${n1[2]}${n1[0]} = ${n2[2]}${n2[0]}`,true],[`Δ${n1[1]}${n1[0]}${n1[2]} = Δ${n2[1]}${n2[0]}${n2[2]}`,true],[`Δ${n1[1]}${n1[0]}${n1[2]} = Δ${n2[0]}${n2[1]}${n2[2]}`,false]];const s=P(ST);
     return {q:`Cho Δ${n1.join('')} = Δ${n2.join('')}. Khẳng định "${s[0]}" đúng hay sai?`,a:s[1]?'Đúng':'Sai',opts:DS.slice(),sp:ves(n1,n2,ab,bc,ca),
      g:`Các đỉnh tương ứng: ${n1[0]} ↔ ${n2[0]}, ${n1[1]} ↔ ${n2[1]}, ${n1[2]} ↔ ${n2[2]}.\nĐối chiếu: khẳng định "${s[0]}" là ${s[1]?'đúng':'sai'}.`}}],
  ],true,null,old);}

 /* ---- t7_tgvuongbang: các trường hợp bằng nhau của tam giác vuông ---- */
 {const TV=[['A','B','C'],['D','E','F'],['M','N','P'],['H','I','K'],['O','P','Q']];
  const CASE=['cạnh huyền – cạnh góc vuông','cạnh huyền – góc nhọn','hai cạnh góc vuông','cạnh góc vuông – góc nhọn kề'];
  const hai=()=>{for(let k=0;k<30;k++){const [a,b]=SH(TV).slice(0,2);if(!a.some(z=>b.includes(z)))return [a,b]}return [TV[0],TV[2]]};
  VA('7','t7_tgvuongbang',.12,[
   [4,()=>{const n=P(TV),x=R(15,75),i=R(1,2),j=3-i;return {q:`Tam giác ${n.join('')} vuông tại ${n[0]} có góc ${n[i]} = ${x}°. Tính số đo góc ${n[j]}.`,a:(90-x)+'°',n:90-x,fm:z=>z+'°',sp:'n09_tg:'+(i===1?x:90-x)+':'+(i===1?90-x:x)+':n='+n.join('')+':v0:g'+i+'='+x+'°:g'+j+'=?',
     g:`Trong tam giác vuông, hai góc nhọn phụ nhau: góc ${n[1]} + góc ${n[2]} = 90°.\nGóc ${n[j]} = 90° – ${x}° = ${90-x}°.`}}],
   [4,()=>{const [n1,n2]=hai();const t=R(0,3);const b=R(3,8),c=R(3,8);const F=[[0,0],[b*1.0,0],[0,c]];
     /* đỉnh 0 vuông; cạnh góc vuông 01, 02; cạnh huyền 12 */
     const ex=['v~'+n1[1]+n1[0]+n1[2],'v~'+n2[1]+n2[0]+n2[2]];let gt;
     if(t===0){ex.push('k~'+n1[1]+n1[2]+'~1','k~'+n2[1]+n2[2]+'~1','k~'+n1[0]+n1[1]+'~2','k~'+n2[0]+n2[1]+'~2');gt=`${n1[1]}${n1[2]} = ${n2[1]}${n2[2]}, ${n1[0]}${n1[1]} = ${n2[0]}${n2[1]}`}
     else if(t===1){ex.push('k~'+n1[1]+n1[2]+'~1','k~'+n2[1]+n2[2]+'~1','g~'+n1[0]+n1[1]+n1[2]+'~1','g~'+n2[0]+n2[1]+n2[2]+'~1');gt=`${n1[1]}${n1[2]} = ${n2[1]}${n2[2]}, góc ${n1[1]} = góc ${n2[1]}`}
     else if(t===2){ex.push('k~'+n1[0]+n1[1]+'~1','k~'+n2[0]+n2[1]+'~1','k~'+n1[0]+n1[2]+'~2','k~'+n2[0]+n2[2]+'~2');gt=`${n1[0]}${n1[1]} = ${n2[0]}${n2[1]}, ${n1[0]}${n1[2]} = ${n2[0]}${n2[2]}`}
     else{ex.push('k~'+n1[0]+n1[1]+'~1','k~'+n2[0]+n2[1]+'~1','g~'+n1[0]+n1[1]+n1[2]+'~1','g~'+n2[0]+n2[1]+n2[2]+'~1');gt=`${n1[0]}${n1[1]} = ${n2[0]}${n2[1]}, góc ${n1[1]} = góc ${n2[1]}`}
     return {q:`Hai tam giác ${n1.join('')} vuông tại ${n1[0]} và ${n2.join('')} vuông tại ${n2[0]} có ${gt} (như hình). Hai tam giác này bằng nhau theo trường hợp nào?`,a:CASE[t],opts:CASE.slice(),sp:TWO(F,n1,n2,ex),
      g:`${t===0?`${n1[1]}${n1[2]}, ${n2[1]}${n2[2]} là cạnh huyền; ${n1[0]}${n1[1]}, ${n2[0]}${n2[1]} là cạnh góc vuông.`:t===1?`${n1[1]}${n1[2]}, ${n2[1]}${n2[2]} là cạnh huyền; góc ${n1[1]}, góc ${n2[1]} là góc nhọn.`:t===2?`Các cạnh bằng nhau đều là cạnh góc vuông.`:`${n1[0]}${n1[1]} là cạnh góc vuông, góc ${n1[1]} là góc nhọn kề cạnh đó.`}\nVậy Δ${n1.join('')} = Δ${n2.join('')} (${CASE[t]}).`}}],
   [4,()=>{const [n1,n2]=hai();const tr=P([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]]);const [b,c,h]=tr;const ask=R(0,2);
     const cho=[`${n1[0]}${n1[1]} = ${b} cm`,`${n1[0]}${n1[2]} = ${c} cm`,`${n1[1]}${n1[2]} = ${h} cm`];const hoi=[n2[0]+n2[1],n2[0]+n2[2],n2[1]+n2[2]][ask],v=[b,c,h][ask];
     return {q:`Cho Δ${n1.join('')} vuông tại ${n1[0]} và Δ${n2.join('')} vuông tại ${n2[0]} bằng nhau (Δ${n1.join('')} = Δ${n2.join('')}). Biết ${cho.join(', ')}. Tính ${hoi}.`,a:cm(v),n:v,fm:cm,
      sp:TWO([[0,0],[b,0],[0,c]],n1,n2,['v~'+n1[1]+n1[0]+n1[2],'v~'+n2[1]+n2[0]+n2[2],'l~'+n1[0]+n1[1]+'~'+b+' cm','l~'+n1[0]+n1[2]+'~'+c+' cm','l~'+n1[1]+n1[2]+'~'+h+' cm','l~'+hoi+'~?']),
      g:`Δ${n1.join('')} = Δ${n2.join('')} nên các cạnh tương ứng bằng nhau.\n${hoi} = ${[n1[0]+n1[1],n1[0]+n1[2],n1[1]+n1[2]][ask]} = ${v} cm.`}}],
   [3,()=>{const [n1,n2]=hai();const x=R(20,70);return {q:`Cho Δ${n1.join('')} vuông tại ${n1[0]} bằng Δ${n2.join('')} vuông tại ${n2[0]}. Biết góc ${n1[1]} = ${x}°. Tính góc ${n2[2]}.`,a:(90-x)+'°',n:90-x,fm:z=>z+'°',
     sp:'n09_tg2:'+x+':'+(90-x)+':n='+n1.join('')+':v0:g1='+x+'°:mn='+n2.join('')+':mv0:mg2=?',g:`Δ${n1.join('')} = Δ${n2.join('')} ⇒ góc ${n2[1]} = góc ${n1[1]} = ${x}°.\nTrong Δ${n2.join('')} vuông tại ${n2[0]}: góc ${n2[2]} = 90° – ${x}° = ${90-x}°.`}}],
   [3,()=>{const [n1,n2]=hai();const t=R(0,2);const cho=[`${n1[1]}${n1[2]} = ${n2[1]}${n2[2]}`,`${n1[0]}${n1[1]} = ${n2[0]}${n2[1]}`,`${n1[1]}${n1[2]} = ${n2[1]}${n2[2]}`][t];
     const can=[[`${n1[0]}${n1[1]} = ${n2[0]}${n2[1]}`,CASE[0]],[`${n1[0]}${n1[2]} = ${n2[0]}${n2[2]}`,CASE[2]],[`góc ${n1[1]} = góc ${n2[1]}`,CASE[1]]][t];
     const w=[`góc ${n1[0]} = góc ${n2[0]}`,`${n1[1]}${n1[2]} = ${n2[0]}${n2[1]}`,`góc ${n1[1]} = góc ${n2[2]}`,`${n1[0]}${n1[1]} = ${n2[0]}${n2[2]}`];
     return {q:`Hai tam giác ${n1.join('')} vuông tại ${n1[0]} và ${n2.join('')} vuông tại ${n2[0]} có ${cho}. Cần thêm điều kiện nào để Δ${n1.join('')} = Δ${n2.join('')} theo trường hợp ${can[1]}?`,a:can[0],opts:U(can[0],SH(w)),
      sp:TWO([[0,0],[R(4,7),0],[0,R(3,6)]],n1,n2,['v~'+n1[1]+n1[0]+n1[2],'v~'+n2[1]+n2[0]+n2[2]]),g:`Trường hợp ${can[1]}: cần ${can[1].replace('–','và')} tương ứng bằng nhau.\nĐã có ${cho}, cần thêm ${can[0]}.`}}],
  ],true);}

 /* ---- t7_thuthap: thu thập và phân loại dữ liệu ---- */
 {const BO=[['nhóm máu',['A','B','AB','O']],['loại quả yêu thích',['cam','táo','xoài','nho']],['phương tiện đến trường',['xe đạp','đi bộ','xe buýt','xe máy']],['môn thể thao yêu thích',['bóng đá','cầu lông','bơi','cờ vua']],['màu sắc yêu thích',['đỏ','xanh','vàng','tím']],['xếp loại học tập',['Tốt','Khá','Đạt','Chưa đạt']],['cỡ áo',['S','M','L','XL']]];
  const DL=[['Chiều cao (cm) của các bạn trong lớp','định lượng'],['Cân nặng (kg) của học sinh','định lượng'],['Số anh chị em ruột của mỗi bạn','định lượng'],['Nhiệt độ trung bình các ngày trong tuần','định lượng'],['Số điểm kiểm tra Toán của học sinh','định lượng'],['Thời gian tự học mỗi ngày (phút)','định lượng'],['Số sách mỗi bạn đọc trong tháng','định lượng'],
   ['Màu sắc yêu thích của các bạn','định tính'],['Môn học yêu thích','định tính'],['Nơi sinh của học sinh','định tính'],['Loại nhạc cụ các bạn chơi','định tính'],['Xếp loại hạnh kiểm','định tính'],['Tên các loài hoa trong vườn trường','định tính'],['Phương tiện đến trường','định tính']];
  const day=(ks,n)=>{const a=[];for(let i=0;i<n;i++)a.push(P(ks));for(const k of ks)if(!a.includes(k))a[R(0,n-1)]=k;return a};
  /* dạng cũ ghi nhóm máu "C" (không có nhóm máu C) → đổi thành nhóm O */
  const T7S=G('7','t7_thuthap'),T7O=T7S&&T7S.gen,T7G=T7O?function(){const o=T7O.call(this);if(o&&typeof o.q==='string')o.q=o.q.replace(/(^|[\s,:])C(?=[,?.\s]|$)/g,'$1O');return o}:null;
  VA('7','t7_thuthap',.1,[
   [5,()=>{const b=P(BO),n=R(10,16),a=day(b[1],n),c=P(b[1]),v=a.filter(x=>x===c).length;return {q:`Khảo sát ${b[0]} của một nhóm bạn, thu được dãy dữ liệu: ${a.join(', ')}. Có bao nhiêu bạn chọn "${c}"?`,a:String(v),n:v,
     g:`Đếm số lần "${c}" xuất hiện trong dãy: ${v} lần.\nVậy có ${v} bạn.`}}],
   [4,()=>{const b=P(BO),n=R(10,16);let a,cnt;for(let t=0;t<30;t++){a=day(b[1],n);cnt=b[1].map(k=>a.filter(x=>x===k).length);const m=Math.max(...cnt);if(cnt.filter(x=>x===m).length===1)break}const m=Math.max(...cnt),r=b[1][cnt.indexOf(m)];
     return {q:`Khảo sát ${b[0]} của một nhóm bạn, thu được dãy dữ liệu: ${a.join(', ')}. Lựa chọn nào được nhiều bạn chọn nhất?`,a:r,opts:U(r,SH(b[1])),g:`Đếm số lần xuất hiện: ${b[1].map((k,i)=>k+': '+cnt[i]).join('; ')}.\nNhiều nhất là "${r}" (${m} bạn).`}}],
   [4,()=>{const d=P(DL);return {q:`Dữ liệu "${d[0]}" là dữ liệu định tính hay định lượng?`,a:d[1],opts:['định tính','định lượng'],g:d[1]==='định lượng'?`Dữ liệu được biểu diễn bằng số thực (số đo, số đếm) ⇒ dữ liệu định lượng.`:`Dữ liệu không phải là số, mà là tên gọi, tính chất hoặc phân loại ⇒ dữ liệu định tính.`}}],
   [3,()=>{const xs=SH(DL).slice(0,4),t=R(0,1),k=t?'định lượng':'định tính';const r=xs.find(x=>x[1]===k);if(!r)return null;if(xs.filter(x=>x[1]===k).length!==1)return null;
     return {q:`Trong các dữ liệu sau, dữ liệu nào là dữ liệu ${k}?`,a:r[0],opts:xs.map(x=>x[0]),g:`${r[0]}: ${k==='định lượng'?'là số (số đo, số đếm)':'không phải là số'} ⇒ dữ liệu ${k}.\nCác dữ liệu còn lại là dữ liệu ${t?'định tính':'định lượng'}.`}}],
   [3,()=>{const b=P(BO),n=R(5,8),hs=SH(NG).slice(0,n);const a=hs.map(()=>P(b[1]));const T=R(n+1,n+4),loai=R(0,1);
     if(loai){const v=T-n;return {q:`Lớp có ${T} học sinh được hỏi về ${b[0]}. Bạn lớp trưởng ghi được ý kiến của ${n} bạn: ${hs.map((h,i)=>h+' – '+a[i]).join('; ')}. Còn bao nhiêu bạn chưa được ghi ý kiến?`,a:String(v),n:v,g:`Số bạn chưa được ghi: ${T} – ${n} = ${v}.`}}
     const c=P(b[1]),v=a.filter(x=>x===c).length;return {q:`Kết quả hỏi ${b[0]} của ${n} bạn: ${hs.map((h,i)=>h+' – '+a[i]).join('; ')}. Có bao nhiêu bạn chọn "${c}"?`,a:String(v),n:v,g:`Các bạn chọn "${c}": ${hs.filter((h,i)=>a[i]===c).join(', ')||'không có'}.\nCó ${v} bạn.`}}],
   [2,()=>{const tong=R(30,45),ks=['Tốt','Khá','Đạt','Chưa đạt'];let v=ks.map(()=>R(2,15));const s=v.reduce((a,b)=>a+b,0);const hop=R(0,1);if(hop){const d=tong-s+v[3];if(d<0)return null;v[3]=d}const S=v.reduce((a,b)=>a+b,0);
     return {q:`Lớp 7A có ${tong} học sinh. Bảng kết quả học tập ghi: ${ks.map((k,i)=>k+': '+v[i]).join('; ')}. Dữ liệu này có hợp lí không?`,a:S===tong?'Có':'Không',opts:CK.slice(),g:`Tổng số học sinh trong bảng: ${v.join(' + ')} = ${S}.\n${S===tong?`Bằng sĩ số ${tong} ⇒ hợp lí.`:`Khác sĩ số ${tong} ⇒ không hợp lí.`}`}}],
  ],false,null,T7G);}

 /* ---- t7_bdquat: biểu đồ hình quạt tròn ---- */
 {const CD=[['Môn thể thao yêu thích',['Bóng đá','Cầu lông','Bơi','Cờ vua','Bóng rổ']],['Loại quả yêu thích',['Cam','Táo','Xoài','Chuối','Nho']],['Phương tiện đến trường',['Xe đạp','Đi bộ','Xe buýt','Bố mẹ đưa']],['Xếp loại học tập',['Tốt','Khá','Đạt','Chưa đạt']],['Thể loại sách yêu thích',['Truyện','Khoa học','Lịch sử','Thơ']],['Chi tiêu gia đình',['Ăn uống','Học tập','Đi lại','Tiết kiệm','Khác']]];
  const mk=()=>{const c=P(CD),k=R(3,Math.min(5,c[1].length)),ks=SH(c[1]).slice(0,k);let ps;for(let t=0;t<50;t++){ps=ks.map(()=>R(1,8)*5);const s=ps.reduce((a,b)=>a+b,0);const d=100-s+ps[k-1];if(d>=5&&d<=60){ps[k-1]=d;if(new Set(ps).size===k)return {c,ks,ps}}}return null};
  const IM=(ks,ps,q)=>'bdtron:'+ks.map((k,i)=>k+'='+(i===q?'?':ps[i])).join(',');
  VA('7','t7_bdquat',.1,[
   [4,()=>{const d=mk();if(!d)return null;const {c,ks,ps}=d,i=R(0,ks.length-1);return {q:`Biểu đồ hình quạt tròn biểu diễn "${c[0]}". Phần "${ks[i]}" (ghi ?) chiếm bao nhiêu phần trăm?`,a:ps[i]+'%',n:ps[i],fm:z=>z+'%',sp:IM(ks,ps,i),
     g:`Tổng các phần của biểu đồ là 100%.\n"${ks[i]}": 100% – (${ps.filter((_,j)=>j!==i).map(x=>x+'%').join(' + ')}) = ${ps[i]}%.`}}],
   [4,()=>{const d=mk();if(!d)return null;const {c,ks,ps}=d,i=R(0,ks.length-1),T=P([40,60,80,100,120,200,400,500]);const v=T*ps[i]/100;if(v%1)return null;const dv=/Chi tiêu/.test(c[0])?['triệu đồng (tổng '+T/10+' triệu)',0]:null;if(dv)return null;
     return {q:`Biểu đồ hình quạt tròn biểu diễn "${c[0]}" của ${T} học sinh. Có bao nhiêu học sinh chọn "${ks[i]}"?`,a:String(v),n:v,sp:IM(ks,ps),g:`"${ks[i]}" chiếm ${ps[i]}%.\nSố học sinh: ${T} · ${ps[i]}% = ${T} · ${ps[i]} : 100 = ${v}.`}}],
   [3,()=>{const d=mk();if(!d)return null;const {c,ks,ps}=d,i=R(0,ks.length-1),v=ps[i]*3.6;return {q:`Trong biểu đồ hình quạt tròn "${c[0]}", hình quạt "${ks[i]}" có góc ở tâm bằng bao nhiêu độ?`,a:so(v)+'°',n:v,fm:z=>so(z)+'°',sp:IM(ks,ps),
     g:`Cả hình tròn (100%) ứng với 360°, nên 1% ứng với 3,6°.\n"${ks[i]}" chiếm ${ps[i]}% ⇒ góc ở tâm: ${ps[i]} · 3,6° = ${so(v)}°.`}}],
   [3,()=>{const d=mk();if(!d)return null;const {c,ks,ps}=d,t=R(0,1),m=t?Math.max(...ps):Math.min(...ps),r=ks[ps.indexOf(m)];return {q:`Quan sát biểu đồ hình quạt tròn "${c[0]}". Mục nào chiếm tỉ lệ ${t?'lớn':'nhỏ'} nhất?`,a:r,opts:U(r,SH(ks)),sp:IM(ks,ps),
     g:`So sánh các tỉ lệ: ${ks.map((k,i)=>k+' '+ps[i]+'%').join('; ')}.\n${t?'Lớn':'Nhỏ'} nhất là "${r}" (${m}%).`}}],
   [3,()=>{const d=mk();if(!d)return null;const {c,ks,ps}=d;const [i,j]=SH([...ks.keys()]).slice(0,2);const T=P([200,400,500,1000]);const v=Math.abs(ps[i]-ps[j])*T/100;if(v%1||v===0)return null;const [x,y]=ps[i]>ps[j]?[i,j]:[j,i];
     return {q:`Biểu đồ hình quạt tròn "${c[0]}" của ${T} người. Số người chọn "${ks[x]}" nhiều hơn số người chọn "${ks[y]}" là bao nhiêu?`,a:String(v),n:v,sp:IM(ks,ps),g:`Chênh lệch tỉ lệ: ${ps[x]}% – ${ps[y]}% = ${ps[x]-ps[y]}%.\nSố người: ${T} · ${ps[x]-ps[y]} : 100 = ${v}.`}}],
  ],true);}

 /* ---- t7_chiada1: phép chia đa thức một biến ---- */
 {const SP=e=>e===0?'':e===1?'x':'x'+sp(e);
  const PX=cs=>{/* cs: [[hệ số, mũ]] */let s='';for(const [c,e] of cs){if(!c)continue;const a=Math.abs(c),b=(a===1&&e>0?'':String(a))+SP(e);s+=s?(c<0?' – ':' + ')+b:(c<0?'–':'')+b}return s||'0'};
  const MN=(c,e)=>PX([[c,e]]);const par=t=>/^–/.test(t)?'('+t+')':t;const sz7=x=>x<0?'–'+(-x):String(x);
  const old=function(){const c=P([2,3,4]),m=R(1,4),n2=R(1,4);return {q:`Thực hiện phép chia: (${c*m}x³ + ${c*n2}x²) : (${c}x).`,a:PX([[m,2],[n2,1]]),opts:U(PX([[m,2],[n2,1]]),SH([PX([[m,3],[n2,2]]),PX([[c*m,2],[c*n2,1]]),PX([[m,2],[n2,0]]),PX([[m+1,2],[n2,1]])]))}};
  VA('7','t7_chiada1',.12,[
   [4,()=>{const a=P([-6,-5,-4,-3,-2,2,3,4,5,6,7,8]),e=R(1,4),b=P([-4,-3,-2,-1,1,2,3,4]),f=R(0,Math.min(e,3)),A=a*b,E=e+f,r=MN(a,e);
     return {q:`Thực hiện phép chia: ${par(MN(A,E))} : ${par(MN(b,f))}.`,a:r,opts:U(r,SH([MN(-a,e),MN(a,E+f),MN(A,e),MN(a,e+1),MN(a,Math.max(e-1,0))])),g:`Chia hệ số cho hệ số, lũy thừa của x cho lũy thừa của x (xᵐ : xⁿ = xᵐ⁻ⁿ):\n(${MN(A,E)}) : (${MN(b,f)}) = [${sz7(A)} : ${par(sz7(b))}] · ${f?`(${SP(E)} : ${SP(f)})`:SP(E)} = ${r}.`}}],
   [5,()=>{const c=P([-3,-2,2,3,4,5]),f=R(1,2),k=R(2,3);const qs=[];for(let i=0;i<k;i++)qs.push([P([-5,-4,-3,-2,-1,1,2,3,4,5]),R(0,3)]);const es=[...new Set(qs.map(z=>z[1]))];if(es.length!==k)return null;qs.sort((a,b)=>b[1]-a[1]);
     const A=qs.map(([q,e])=>[q*c,e+f]),r=PX(qs);return {q:`Thực hiện phép chia: (${PX(A)}) : ${par(MN(c,f))}.`,a:r,opts:U(r,SH([PX(qs.map(([q,e])=>[q,e+1])),PX(qs.map(([q,e])=>[-q,e])),PX(qs.map(([q,e],i)=>[i?q:q*c,e])),PX(qs.map(([q,e],i)=>[i===k-1?-q:q,e]))])),
      g:`Chia từng hạng tử của đa thức cho ${MN(c,f)} rồi cộng các kết quả:\n${A.map(([a,e],i)=>`(${MN(a,e)}) : (${MN(c,f)}) = ${MN(qs[i][0],qs[i][1])}`).join('\n')}\nVậy kết quả là ${r}.`}}],
   [4,()=>{let p=P([-5,-4,-3,-2,-1,1,2,3,4,5]),q=P([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);const B=[[1,2],[p+q,1],[p*q,0]],D=PX([[1,1],[p,0]]),r=PX([[1,1],[q,0]]);
     return {q:`Thực hiện phép chia: (${PX(B)}) : (${D}).`,a:r,opts:U(r,SH([PX([[1,1],[-q,0]]),PX([[1,1],[p,0]]),PX([[1,1],[p+q,0]]),PX([[1,2],[q,0]])])),
      g:`Đặt phép chia: x² : x = x; x · (${D}) = ${PX([[1,2],[p,1]])}.\nLấy (${PX(B)}) – (${PX([[1,2],[p,1]])}) = ${PX([[q,1],[p*q,0]])}.\n${MN(q,1)} : x = ${so(q)}; ${q<0?'('+so(q)+')':q} · (${D}) = ${PX([[q,1],[p*q,0]])}; dư 0.\nVậy (${PX(B)}) : (${D}) = ${r}.`}}],
   [3,()=>{const a=P([-3,-2,-1,1,2,3]),b=P([-4,-3,-2,2,3,4]),c=P([-5,-3,-1,1,2,4,5]);const r0=a*a+b*a+c;const T=PX([[1,2],[b,1],[c,0]]),D=PX([[1,1],[-a,0]]);
     return {q:`Tìm số dư khi chia đa thức ${T} cho ${D}.`,a:so(r0),n:r0,fm:so,g:`Chia ${T} cho ${D} được thương ${PX([[1,1],[a+b,0]])}.\n(${D})(${PX([[1,1],[a+b,0]])}) = ${PX([[1,2],[b,1],[-a*(a+b),0]])}.\nSố dư: ${so(c)} – (${so(-a*(a+b))}) = ${so(r0)}.\n(Kiểm tra: thay x = ${so(a)} vào đa thức: ${so(a*a)} + ${b*a<0?'('+so(b*a)+')':so(b*a)} + ${c<0?'('+so(c)+')':so(c)} = ${so(r0)}.)`}}],
   [3,()=>{const a=P([2,3,4,5,6]),k=R(1,3),m=R(2,6),B=PX([[a*m,k+2],[a*(m-1),k+1]]);const r=PX([[m,2],[m-1,1]]);return {q:`Tìm đa thức Q(x), biết Q(x) · ${a}x${k===1?'':sp(k)} = ${B}.`,a:'Q(x) = '+r,opts:U('Q(x) = '+r,SH(['Q(x) = '+PX([[m,3],[m-1,2]]),'Q(x) = '+PX([[a*m,2],[a*(m-1),1]]),'Q(x) = '+PX([[m,1],[m-1,0]]),'Q(x) = '+PX([[m,2],[m-1,0]])])),
     g:`Q(x) = (${B}) : ${a}x${k===1?'':sp(k)}\n= ${a*m}x${sp(k+2)} : ${a}x${k===1?'':sp(k)} + ${a*(m-1)}x${sp(k+1)} : ${a}x${k===1?'':sp(k)}\n= ${r}.`}}],
  ],false,null,old);}

 /* ---- t7_biencolam: làm quen với biến cố ---- */
 {const KQ=['chắc chắn','không thể','ngẫu nhiên'];
  const XX=[['số chấm không vượt quá 6',0],['số chấm nhỏ hơn 7',0],['số chấm lớn hơn 0',0],['số chấm bằng 7',1],['số chấm lớn hơn 6',1],['số chấm bằng 0',1],['số chấm là 5',2],['số chấm là số chẵn',2],['số chấm là số nguyên tố',2],['số chấm chia hết cho 3',2],['số chấm lớn hơn 4',2],['số chấm là số có hai chữ số',1],['số chấm là số tự nhiên khác 0',0]];
  const LYK=['Biến cố luôn xảy ra khi thực hiện phép thử ⇒ biến cố chắc chắn.','Biến cố không bao giờ xảy ra ⇒ biến cố không thể.','Biến cố có thể xảy ra, cũng có thể không xảy ra ⇒ biến cố ngẫu nhiên.'];
  VA('7','t7_biencolam',.1,[
   [3,()=>{const e=P(XX);return {q:`Gieo một con xúc xắc 6 mặt. Biến cố "Gieo được mặt có ${e[0]}" là biến cố loại nào?`,a:KQ[e[1]],opts:KQ.slice(),sp:'b31_xucxac',g:`Số chấm có thể là 1, 2, 3, 4, 5, 6.\n${LYK[e[1]]}`}}],
   [5,()=>{const d=R(0,9),x=R(0,9);if(d+x<1)return null;const m=P(['đỏ','xanh']);const c=m==='đỏ'?d:x,o=m==='đỏ'?x:d;const t=c===0?1:o===0?0:2;
     return {q:`Một hộp ${d&&x?`có ${d} quả bóng đỏ và ${x} quả bóng xanh`:d?`chỉ có ${d} quả bóng đỏ`:`chỉ có ${x} quả bóng xanh`}. Lấy ngẫu nhiên 1 quả. Biến cố "Lấy được quả bóng màu ${m}" là biến cố loại nào?`,a:KQ[t],opts:KQ.slice(),sp:'b28_hop:'+d+':'+x,g:`Hộp có ${d} bóng đỏ, ${x} bóng xanh; lấy được bóng ${m} khi trong hộp có bóng ${m}.\n${LYK[t]}`}}],
   [4,()=>{const n=R(5,12),k=R(0,5);let t,ev;if(k===0){const a=R(n,n+5);ev=`số ghi trên thẻ không vượt quá ${a}`;t=0}else if(k===1){const a=R(n,n+5);ev=`số ghi trên thẻ lớn hơn ${a}`;t=1}else if(k===2){ev='số ghi trên thẻ là số chẵn';t=2}else if(k===3){const a=R(2,n-1);ev=`số ghi trên thẻ nhỏ hơn ${a}`;t=2}else if(k===4){ev='số ghi trên thẻ là số tự nhiên khác 0';t=0}else{ev='số ghi trên thẻ bằng 0';t=1}
     return {q:`Trong hộp có ${n} tấm thẻ ghi các số 1, 2, …, ${n}. Rút ngẫu nhiên 1 thẻ. Biến cố "${ev[0].toUpperCase()+ev.slice(1)}" là biến cố loại nào?`,a:KQ[t],opts:KQ.slice(),sp:'b34_the:'+n,g:`Số ghi trên thẻ có thể là 1, 2, …, ${n}.\n${LYK[t]}`}}],
   [3,()=>{const n=R(3,8),M=['đỏ','xanh dương','xanh lá','vàng','cam','tím','hồng','nâu'].slice(0,n),k=R(0,2);const ev=k===0?`Lấy được quả bóng màu ${P(M)}`:k===1?`Lấy được quả bóng màu ${P(['đen','trắng','bạc'])}`:'Lấy được một quả bóng có màu trong các màu '+M.join(', ');const t=k===0?2:k===1?1:0;
     return {q:`Trong hộp có ${n} quả bóng màu ${M.join(', ')} (mỗi màu một quả). Lấy ngẫu nhiên 1 quả. Biến cố "${ev}" là biến cố loại nào?`,a:KQ[t],opts:KQ.slice(),sp:'b31_hop:'+n,g:LYK[t]}}],
   [5,()=>{const n=R(5,12),[t,ds]=CARDEV(n);const k=ds.length===0?1:ds.length===n?0:2;return {q:`Trong hộp có ${n} tấm thẻ ghi các số 1, 2, …, ${n}. Rút ngẫu nhiên 1 thẻ. Biến cố "Số ghi trên thẻ ${t}" là biến cố loại nào?`,a:KQ[k],opts:KQ.slice(),sp:'b34_the:'+n,
     g:`Số ghi trên thẻ có thể là 1, 2, …, ${n}; ${ds.length?'các số '+t+' là '+ds.join(', '):'không có số nào '+t}.\n${LYK[k]}`}}],
   [1,()=>{const E=[['Ngày mai trời mưa',2],['Mặt Trời mọc ở hướng Tây',1],['Tháng Hai năm sau có 30 ngày',1],['Một năm có 12 tháng',0],['Tung đồng xu được mặt sấp',2],['Một tuần có 7 ngày',0]],e=P(E);return {q:`Biến cố "${e[0]}" là biến cố loại nào?`,a:KQ[e[1]],opts:KQ.slice(),g:LYK[e[1]]}}],
  ],false);}

 /* ---- t7_trongtam: trọng tâm tam giác ---- */
 {const S6=[['AM','AG',2/3],['AM','GM',1/3],['AG','AM',3/2],['AG','GM',1/2],['GM','AG',2],['GM','AM',3]];
  /* tam giác bất kì, trung tuyến từ đỉnh V tới trung điểm T của cạnh đối, trọng tâm G (vẽ n11_h) */
  const TT=()=>{const n=TEN(3,'ABCDEFHIKQRS');let a=R(5,9),b=R(4,8),c=R(4,8);for(let t=0;t<30&&!tgDep(a,b,c);t++){a=R(5,9);b=R(4,8);c=R(4,8)}if(!tgDep(a,b,c))return null;const S=triS(a,b,c);
   const pts={[n[0]]:S.A,[n[1]]:S.B,[n[2]]:S.C};const vi=R(0,2),V=n[vi],X=n[(vi+1)%3],Y=n[(vi+2)%3],T=P(['M','N','P']);const PX=pts[X],PY=pts[Y],PV=pts[V];
   pts[T]=[(PX[0]+PY[0])/2,(PX[1]+PY[1])/2];pts.G=[(S.A[0]+S.B[0]+S.C[0])/3,(S.A[1]+S.B[1]+S.C[1])/3];return {n,V,X,Y,T,pts}};
  const VT=(o,ex)=>'n11_h:'+Object.keys(o.pts).map(k=>k+'='+r3(o.pts[k][0])+','+r3(o.pts[k][1])).join(';')+'|'+[`s~${o.n[0]}${o.n[1]}`,`s~${o.n[1]}${o.n[2]}`,`s~${o.n[2]}${o.n[0]}`,`s~${o.V}${o.T}`,`k~${o.X}${o.T}~1`,`k~${o.T}${o.Y}~1`,'o~G~1,0.2'].concat(ex||[]).join(';');
  VA('7','t7_trongtam',.1,[
   [4,()=>{const s=P(S6),u=R(2,9),am=3*u*P([1,1,1,0.5]);const V={AM:am,AG:am*2/3,GM:am/3};if(V.GM%0.5)return null;const cho=s[0],hoi=s[1];
     const lb={am:'',ag:'',gm:''};lb[cho.toLowerCase()]=so(V[cho])+' cm';lb[hoi.toLowerCase()]='?';const spx='n10_trongtam:'+Object.keys(lb).filter(k=>lb[k]).map(k=>k+'='+lb[k]).join(':');
     const ct={AM:'AG = 2/3 AM, GM = 1/3 AM',AG:'AG = 2/3 AM ⇒ AM = 3/2 AG; GM = AG : 2',GM:'GM = 1/3 AM ⇒ AM = 3 · GM; AG = 2 · GM'};
     return {q:`G là trọng tâm tam giác ABC, AM là đường trung tuyến. Biết ${cho} = ${so(V[cho])} cm. Tính ${hoi}.`,a:cm(V[hoi]),n:V[hoi],fm:cm,sp:spx,g:`Trọng tâm G nằm trên trung tuyến AM và AG = 2/3 AM, GM = 1/3 AM (AG = 2 · GM).\n${ct[cho]}.\n${hoi} = ${({AMAG:'2/3 · AM',AMGM:'1/3 · AM',AGAM:'3/2 · AG',AGGM:'AG : 2',GMAM:'3 · GM',GMAG:'2 · GM'})[cho+hoi].replace(cho,so(V[cho]))} = ${so(V[hoi])} (cm).`}}],
   [6,()=>{const o=TT();if(!o)return null;const {n,V,X,Y,T}=o;const u=R(2,9)*P([1,1,0.5]),s=P(S6);const val={AM:3*u,AG:2*u,GM:u};const nm=z=>z.replace('A',V).replace('M',T);
     const cho=s[0],hoi=s[1];if(val[cho]%1&&val[cho]*2%1)return null;
     return {q:`Cho tam giác ${n.join('')} có trọng tâm G, đường trung tuyến ${V}${T} (${T} là trung điểm của ${X}${Y}). Biết ${nm(cho)} = ${so(val[cho])} cm. Tính ${nm(hoi)}.`,a:cm(val[hoi]),n:val[hoi],fm:cm,
      sp:VT(o,[`l~${nm(cho)}~${so(val[cho])} cm`,`l~${nm(hoi)}~?`]),g:`G là trọng tâm nên G thuộc trung tuyến ${V}${T} và ${V}G = 2/3 ${V}${T}, G${T} = 1/3 ${V}${T} (${V}G = 2 · G${T}).\n${nm(cho)} = ${so(val[cho])} cm ⇒ ${[['AM',V+T],['AG',V+'G'],['GM','G'+T]].filter(z=>z[0]!==cho).map(z=>z[1]+' = '+so(val[z[0]])+' cm').join(', ')}.\nVậy ${nm(hoi)} = ${so(val[hoi])} cm.`}}],
   [3,()=>{const o=TT();if(!o)return null;const {n,V,T}=o;const R2=[['AG/AM','2/3'],['GM/AM','1/3'],['AG/GM','2'],['GM/AG','1/2'],['AM/GM','3'],['AM/AG','3/2']],r=P(R2);const nm=z=>z.replace(/A/g,V).replace(/M/g,T);
     return {q:`Cho G là trọng tâm tam giác ${n.join('')} với đường trung tuyến ${V}${T}. Tỉ số ${nm(r[0])} bằng:`,a:r[1],opts:U(r[1],SH(['2/3','1/3','2','1/2','3','3/2'])),sp:VT(o),
      g:`Trọng tâm G cách đỉnh ${V} một khoảng bằng 2/3 độ dài trung tuyến ${V}${T}: ${V}G = 2/3 ${V}${T}, G${T} = 1/3 ${V}${T}.\nSuy ra ${nm(r[0])} = ${r[1]}.`}}],
   [2,()=>{const o=TT();if(!o)return null;const {n,V,T}=o;const ST=[['Trọng tâm của tam giác là giao điểm ba đường trung tuyến',true],[`G${T} = 1/2 ${V}G`,true],[`${V}G = 1/3 ${V}${T}`,false],[`G là trung điểm của ${V}${T}`,false],[`${V}G = 2 · G${T}`,true],['Trọng tâm là giao điểm ba đường phân giác',false],[`${V}${T} = 3 · G${T}`,true]],s=P(ST);
     return {q:`Cho G là trọng tâm tam giác ${n.join('')}, ${V}${T} là đường trung tuyến. Khẳng định "${s[0]}" đúng hay sai?`,a:s[1]?'Đúng':'Sai',opts:DS.slice(),sp:VT(o),g:`Ba đường trung tuyến cùng đi qua trọng tâm G; ${V}G = 2/3 ${V}${T}, G${T} = 1/3 ${V}${T}, ${V}G = 2 · G${T}.\nKhẳng định là ${s[1]?'đúng':'sai'}.`}}],
  ],true);}

 /* ---- t7_dongquy: sự đồng quy của ba đường trung trực, ba đường cao (và phân giác, trung tuyến) ---- */
 {const TC=[['trung trực','cách đều ba đỉnh','trungtruc'],['phân giác','cách đều ba cạnh','phangiac'],['trung tuyến','là trọng tâm','trungtuyen']];
  /* tam giác nhọn ngẫu nhiên */
  const NHON=()=>{for(let t=0;t<40;t++){const a=R(6,9),b=R(5,8),c=R(5,8);const gM=Math.max(...[[a,b,c],[b,c,a],[c,a,b]].map(([x,y,z])=>Math.acos((y*y+z*z-x*x)/(2*y*z))*180/Math.PI));if(tgDep(a,b,c)&&gocMin(a,b,c)>=40&&gM<=76)return triS(a,b,c)}return null};
  const ft=(P0,Q,R0)=>{const dx=R0[0]-Q[0],dy=R0[1]-Q[1],t=((P0[0]-Q[0])*dx+(P0[1]-Q[1])*dy)/(dx*dx+dy*dy);return [Q[0]+t*dx,Q[1]+t*dy]};
  const COD=(pts,cmd)=>'n11_h:'+Object.keys(pts).map(k=>k+'='+r3(pts[k][0])+','+r3(pts[k][1])).join(';')+'|'+cmd.join(';');
  VA('7','t7_dongquy',.08,[
   [2,()=>{const k=P(TC),r=k[1];return {q:`Giao điểm ba đường ${k[0]} của tam giác có tính chất gì?`,a:r,opts:['cách đều ba đỉnh','cách đều ba cạnh','là trọng tâm','là trực tâm'],sp:'n07_dongquy:'+k[2],
     g:`Ba đường ${k[0]} của tam giác cùng đi qua một điểm; điểm đó ${r}.`}}],
   [5,()=>{/* giao điểm ba đường trung trực */const n=TEN(3,'ABCDEFHKMNPQR'),S=NHON();if(!S)return null;const O=P(['O','I']);const [A,B,C]=n;const Pa=S.A,Pb=S.B,Pc=S.C;
     const d=2*(Pa[0]*(Pb[1]-Pc[1])+Pb[0]*(Pc[1]-Pa[1])+Pc[0]*(Pa[1]-Pb[1])),q=p=>p[0]*p[0]+p[1]*p[1];const ox=(q(Pa)*(Pb[1]-Pc[1])+q(Pb)*(Pc[1]-Pa[1])+q(Pc)*(Pa[1]-Pb[1]))/d,oy=(q(Pa)*(Pc[0]-Pb[0])+q(Pb)*(Pa[0]-Pc[0])+q(Pc)*(Pb[0]-Pa[0]))/d;
     const mid=(u,v)=>[(u[0]+v[0])/2,(u[1]+v[1])/2];const pts={[A]:Pa,[B]:Pb,[C]:Pc,[O]:[ox,oy],_A:mid(Pb,Pc),_B:mid(Pa,Pc),_C:mid(Pa,Pb)};
     const x=P([R(3,12),R(2,9)+0.5]),cho=P(n),hoi=P(n.filter(z=>z!==cho)),t=R(0,1);
     const cmd=[`s~${A}${B}`,`s~${B}${C}`,`s~${C}${A}`,`d~${O}_A`,`d~${O}_B`,`d~${O}_C`,`v~${B}_A${O}`,`v~${A}_B${O}`,`v~${A}_C${O}`,`o~${O}~0.9,0.5`,`d~${O}${cho}`,`l~${O}${cho}~${so(x)} cm`];
     if(t)return {q:`Gọi ${O} là giao điểm ba đường trung trực của tam giác ${n.join('')}. Biết ${O}${cho} = ${so(x)} cm. Tính ${O}${hoi}.`,a:cm(x),n:x,fm:cm,sp:COD(pts,cmd.concat([`d~${O}${hoi}`,`l~${O}${hoi}~?`])),
      g:`Giao điểm ba đường trung trực của tam giác cách đều ba đỉnh: ${O}${A} = ${O}${B} = ${O}${C}.\nVậy ${O}${hoi} = ${O}${cho} = ${so(x)} cm.`};
     const s3=r3(3*x);return {q:`Gọi ${O} là giao điểm ba đường trung trực của tam giác ${n.join('')}, ${O}${cho} = ${so(x)} cm. Tính ${O}${A} + ${O}${B} + ${O}${C}.`,a:cm(s3),n:s3,fm:cm,sp:COD(pts,cmd),
      g:`${O} cách đều ba đỉnh: ${O}${A} = ${O}${B} = ${O}${C} = ${so(x)} cm.\nTổng: 3 · ${so(x)} = ${so(s3)} (cm).`}}],
   [5,()=>{/* giao điểm ba đường phân giác */const n=TEN(3,'ABCDEFHKMNPQR'),S=NHON();if(!S)return null;const I=P(['I','K'].filter(z=>!n.includes(z)));const [A,B,C]=n;const Pa=S.A,Pb=S.B,Pc=S.C;
     const la=Math.hypot(Pb[0]-Pc[0],Pb[1]-Pc[1]),lb=Math.hypot(Pa[0]-Pc[0],Pa[1]-Pc[1]),lc=Math.hypot(Pa[0]-Pb[0],Pa[1]-Pb[1]),p=la+lb+lc;const Pi=[(la*Pa[0]+lb*Pb[0]+lc*Pc[0])/p,(la*Pa[1]+lb*Pb[1]+lc*Pc[1])/p];
     const D=ft(Pi,Pb,Pc),E=ft(Pi,Pa,Pc),F=ft(Pi,Pa,Pb);const pts={[A]:Pa,[B]:Pb,[C]:Pc,[I]:Pi,_D:D,_E:E,_F:F};const SD={[B+C]:'_D',[A+C]:'_E',[A+B]:'_F'};
     const sides=[A+B,B+C,A+C],c1=P(sides),c2=P(sides.filter(z=>z!==c1)),x=P([R(2,9),R(1,6)+0.5]);
     const cmd=[`s~${A}${B}`,`s~${B}${C}`,`s~${C}${A}`,`d~${A}${I}`,`d~${B}${I}`,`d~${C}${I}`,`s~${I}${SD[c1]}`,`s~${I}${SD[c2]}`,`v~${c1[0]}${SD[c1]}${I}`,`v~${c2[0]}${SD[c2]}${I}`,`l~${I}${SD[c1]}~${so(x)} cm`,`l~${I}${SD[c2]}~?`,`o~${I}~-0.9,0.5`];
     return {q:`Gọi ${I} là giao điểm ba đường phân giác của tam giác ${n.join('')}. Biết khoảng cách từ ${I} đến cạnh ${c1} bằng ${so(x)} cm. Tính khoảng cách từ ${I} đến cạnh ${c2}.`,a:cm(x),n:x,fm:cm,sp:COD(pts,cmd),
      g:`Giao điểm ba đường phân giác của tam giác cách đều ba cạnh của tam giác.\nKhoảng cách từ ${I} đến ${c2} bằng khoảng cách từ ${I} đến ${c1}: ${so(x)} cm.`}}],
   [4,()=>{/* trực tâm */const n=TEN(3,'ABCKMNPQR'),S=NHON();if(!S)return null;const [A,B,C]=n;const Ap=S.A,Bp=S.B,Cp=S.C;const D=ft(Bp,Ap,Cp),E=ft(Cp,Ap,Bp);
     const H=[Ap[0],(()=>{const t=(Ap[0]-Bp[0])/(D[0]-Bp[0]);return Bp[1]+t*(D[1]-Bp[1])})()];const F=[Ap[0],0];
     const pts={[A]:Ap,[B]:Bp,[C]:Cp,D,E,H};const t=R(0,1);
     const cmd=[`s~${A}${B}`,`s~${B}${C}`,`s~${C}${A}`,`s~${B}D`,`s~${C}E`,`v~${B}D${C}`,`v~${C}E${B}`,'o~H~0.9,0.4'];
     if(t){const r=B+C;return {q:`Tam giác ${n.join('')} có hai đường cao ${B}D và ${C}E cắt nhau tại H. Đường thẳng ${A}H vuông góc với đường thẳng nào?`,a:r,opts:U(r,SH([A+B,A+C,'DE',B+'D'])),sp:COD(pts,cmd.concat([`d~${A}H`])),
      g:`Ba đường cao của tam giác cùng đi qua một điểm (trực tâm).\nH là giao điểm hai đường cao ${B}D, ${C}E nên H là trực tâm; do đó ${A}H nằm trên đường cao thứ ba: ${A}H ⊥ ${B}${C}.`}}
     const ST=[[`H là trực tâm của tam giác ${n.join('')}`,true],[`H là trọng tâm của tam giác ${n.join('')}`,false],[`${A}H ⊥ ${B}${C}`,true],[`H cách đều ba đỉnh của tam giác`,false],[`${A}H ⊥ ${A}${B}`,false]],s=P(ST);
     return {q:`Tam giác ${n.join('')} có hai đường cao ${B}D và ${C}E cắt nhau tại H. Khẳng định "${s[0]}" đúng hay sai?`,a:s[1]?'Đúng':'Sai',opts:DS.slice(),sp:COD(pts,cmd),
      g:`H là giao điểm của hai đường cao nên H là trực tâm; đường cao thứ ba đi qua ${A} và H, tức ${A}H ⊥ ${B}${C}.\nKhẳng định là ${s[1]?'đúng':'sai'}.`}}],
   [2,()=>{const L=[['vuông','trung điểm của cạnh huyền',[[0,0],[R(4,7),0],[0,R(3,5)]]],['nhọn','bên trong tam giác',[[R(2,3),R(4,5)],[0,0],[R(5,6),0]]],['tù','bên ngoài tam giác',[[-R(2,3),R(2,3)],[0,0],[R(5,7),0]]]],l=P(L);const nn=TEN(3,'ABCDEFHKMNPQ');const op=['trung điểm của cạnh huyền','bên trong tam giác','bên ngoài tam giác','trùng với một đỉnh'];
     return {q:`Tam giác ${nn.join('')} trong hình là tam giác ${l[0]}. Giao điểm ba đường trung trực của nó nằm ở đâu?`,a:l[1],opts:l[0]==='vuông'?op:op.slice(1).concat(['trên một cạnh của tam giác']),sp:TRI(l[2],nn,l[0]==='vuông'?['v~'+nn[1]+nn[0]+nn[2]]:[]),
     g:`Giao điểm ba đường trung trực: nằm trong tam giác nhọn, là trung điểm cạnh huyền của tam giác vuông, nằm ngoài tam giác tù.\nVới tam giác ${l[0]}: ${l[1]}.`}}],
  ],true);}

 /* ---- t7_luythuahuuti: lũy thừa của một số hữu tỉ ---- */
 {const FR=(p,q)=>{const s=frs(p,q);return s};const BR=(p,q)=>q===1?(p<0?'('+so(p)+')':so(p)):'('+FR(p,q)+')';
const PLT=o=>{const m=String(o.q).match(/^Tính: \(([–-]?)(\d+)\/(\d+)\)([²³⁴⁵])$/);if(!m)return null;const e={'²':2,'³':3,'⁴':4,'⁵':5}[m[4]],a=+m[2],b=+m[3],sg=m[1]&&e%2?-1:1,A=a**e,B=b**e;
   return U(String(o.a),SH(KHACGT(o.a,[[sg*a,B],[sg*A,b],[sg*a*e,b],[-sg*A,B],[sg*A,b*e]].map(([x,y])=>frs(x,y)))))};
  VA('7','t7_luythuahuuti',.1,[
   [5,()=>{let p=P([-3,-2,-1,1,2,3,4,5]),q=P([2,3,4,5,7]);if(gcd(p,q)!==1||Math.abs(p)===q)return null;const n=R(2,p===1||p===-1?4:3);const r=FR(p**n,q**n);
     return {q:`Tính: ${BR(p,q)}${sp(n)}`,a:r,opts:U(r,SH([FR(Math.abs(p)**n,q**n)===r?FR(-(p**n),q**n):FR(Math.abs(p)**n,q**n),FR(p*n,q*n),FR(p**n,q),FR(p,q**n),FR(p*n,q)])),g:`(a/b)ⁿ = aⁿ/bⁿ.\n${BR(p,q)}${sp(n)} = ${p<0?'(–'+(-p)+')':p}${sp(n)}/${q}${sp(n)} = ${r}.`}}],
   [4,()=>{const b=P(['(2/3)','(–1/2)','(3/5)','(–2/7)','0,5','(–0,3)','1,2','(5/4)']),m=R(2,7),n=R(2,7),t=R(0,2);const r=t===0?b+sp(m+n):t===1?b+sp(m*n):b+sp(m+n);const ex=t===0?`${b}${sp(m)} · ${b}${sp(n)}`:t===1?`[${b}${sp(m)}]${sp(n)}`:`${b}${sp(m+2*n)} : ${b}${sp(n)}`;
     return {q:`Viết dưới dạng một lũy thừa: ${ex}`,a:r,opts:U(r,SH([b+sp(m*n),b+sp(m+n),b+sp(m+3*n),b+sp(Math.abs(m-n)||m+n+2),b+sp(m+n+1)])),g:t===0?`xᵐ · xⁿ = xᵐ⁺ⁿ ⇒ ${ex} = ${b}${sp(m)}⁺${sp(n)} = ${r}.`:t===1?`(xᵐ)ⁿ = xᵐ·ⁿ ⇒ ${ex} = ${b}${sp(m)}·${sp(n)} = ${r}.`:`xᵐ : xⁿ = xᵐ⁻ⁿ ⇒ ${ex} = ${b}${sp(m+2*n)}⁻${sp(n)} = ${r}.`}}],
   [3,()=>{const d=P([['0,5',0.5],['0,2',0.2],['1,5',1.5],['0,3',0.3],['–0,4',-0.4],['–1,2',-1.2],['0,1',0.1]]),n=R(2,3);const v=Math.round(d[1]**n*1e6)/1e6;const r=so(v);/* nhiễu: sai dấu, nhân cơ số với số mũ, sai vị trí dấu phẩy */const w=[so(-v),so(Math.round(d[1]*n*1e6)/1e6),so(Math.round(v*10*1e6)/1e6),so(Math.round(v/10*1e6)/1e6),so(Math.round(-d[1]*n*1e6)/1e6)].filter(z=>z!==r);
     return {q:`Tính: (${d[0]})${sp(n)}`,a:r,opts:U(r,SH(w)),g:`(${d[0]})${sp(n)} = ${Array(n).fill('('+d[0]+')').join(' · ')} = ${r}.`}}],
   [3,()=>{const a=P([2,3,5]),q=R(2,4);const m=R(2,4);const r=frs(1,a**(m));const ex=`(1/${a})${sp(m+q)} · ${a}${sp(q)}`;return {q:`Tính: ${ex}`,a:r,opts:U(r,SH([frs(1,a**(m+q)),frs(a,a**(m+q)),frs(1,a**(m+2*q)),String(a**m),frs(a,a**m)])),
     g:`(1/${a})${sp(m+q)} = (1/${a})${sp(m)} · (1/${a})${sp(q)}.\n(1/${a})${sp(m+q)} · ${a}${sp(q)} = (1/${a})${sp(m)} · (1/${a} · ${a})${sp(q)} = (1/${a})${sp(m)} · 1 = ${r}.`}}],
   [3,()=>{let p=P([-3,-2,2,3]),q=P([3,4,5,7]);if(gcd(p,q)!==1)return null;const n=R(2,4),v=FR(p**n,q**n);const r=`x = ${FR(p,q)}`,both=n%2===0;const ans=both?`x = ${FR(Math.abs(p),q)} hoặc x = ${FR(-Math.abs(p),q)}`:r;
     return {q:`Tìm x, biết x${sp(n)} = ${v}.`,a:ans,opts:U(ans,SH([`x = ${FR(Math.abs(p),q)}`,`x = ${FR(-Math.abs(p),q)}`,`x = ${FR(p*n,q*n)}`,`x = ${FR(-p,q)}`,`x = ${FR(p**n,q)}`])),
      g:both?`${v} = (${FR(Math.abs(p),q)})${sp(n)} = (${FR(-Math.abs(p),q)})${sp(n)} (số mũ chẵn).\nVậy ${ans}.`:`${v} = (${FR(p,q)})${sp(n)} (số mũ lẻ giữ nguyên dấu).\nVậy ${r}.`}}],
   [2,()=>{let p=P([-5,-3,-2,-1,1,2,3]),q=P([2,3,4,5]);if(gcd(p,q)!==1)return null;const n=R(2,6),neg=p<0&&n%2===1;const r=neg?'Số âm':(p**n===0?'Bằng 0':'Số dương');
     return {q:`Lũy thừa ${BR(p,q)}${sp(n)} là số âm hay số dương?`,a:r,opts:['Số âm','Số dương','Bằng 0'],g:p<0?`Cơ số âm, số mũ ${n} ${n%2?'lẻ':'chẵn'} ⇒ lũy thừa là ${neg?'số âm':'số dương'}.`:`Cơ số dương ⇒ lũy thừa là số dương.`}}],
  ],false,PLT);}

 /* ---- t7_c.bachai: căn bậc hai số học ---- */
 {VA('7','t7_c.bachai',.1,[
   [4,()=>{const n=R(2,30),v=n*n;return {q:P([`√${v} = ?`,`Tính √${v}.`,`Căn bậc hai số học của ${v} là bao nhiêu?`]),a:String(n),n:n,g:`${n} ≥ 0 và ${n}² = ${v} nên √${v} = ${n}.`}}],
   [2,()=>{const n=R(2,20),t=R(0,1);const e=t?`√((–${n})²)`:`–√(${n}²)`,v=t?n:-n;return {q:`Tính: ${e}`,a:so(v),n:v,fm:so,g:t?`(–${n})² = ${n*n} nên √((–${n})²) = √${n*n} = ${n}.`:`√(${n}²) = √${n*n} = ${n} nên –√(${n}²) = –${n}.`}}],
   [2,()=>{const k=R(2,20);return {q:`Tìm số x không âm, biết √x = ${k}.`,a:'x = '+(k*k),n:k*k,fm:z=>'x = '+z,g:`√x = ${k} (x ≥ 0) ⇔ x = ${k}² = ${k*k}.`}}],
   [2,()=>{const n=R(3,15),v=n*n+P([-1,1])*R(1,n-1),r=Math.sqrt(v)>n?'>':'<';return {q:`So sánh √${v} và ${n}.`,a:`√${v} ${r} ${n}`,opts:[`√${v} > ${n}`,`√${v} < ${n}`,`√${v} = ${n}`],g:`${n} = √${n*n}. Vì ${v} ${v>n*n?'>':'<'} ${n*n} nên √${v} ${r} ${n}.`}}],
   [3,()=>{const n=R(1,9),k=P([1,2]),v=n*n,d=k===1?100:10000;const s=so(v/d),r=so(n/(k===1?10:100));const dv=k===1?10:100;return {q:`Tính √${s}.`,a:r,opts:U(r,SH([so(n*10/dv),so(n/dv/10),s,so(r3(v/d/2))])),g:`${r} ≥ 0 và ${r}² = ${s} nên √${s} = ${r}.`}}],
   [4,()=>{let a=R(1,12),b=R(2,15);if(gcd(a,b)!==1||a===b)return null;const r=a+'/'+b;return {q:`Tính √(${a*a}/${b*b}).`,a:r,opts:U(r,SH([(a*a)+'/'+b,a+'/'+(b*b),a>1?b+'/'+a:(a+1)+'/'+b,frs(a,2*b)])),g:`${r} ≥ 0 và (${r})² = ${a*a}/${b*b} nên √(${a*a}/${b*b}) = ${r}.`}}],
   [3,()=>{const n=R(2,20),v=n*n;return {q:`Tìm x, biết x² = ${v}.`,a:`x = ${n} hoặc x = –${n}`,opts:[`x = ${n} hoặc x = –${n}`,`x = ${n}`,`x = –${n}`,`x = ${v*2}`],g:`x² = ${v} = ${n}² ⇒ x = ${n} hoặc x = –${n}.`}}],
   [3,()=>{const a=R(2,12),b=R(2,12),t=R(0,2);let ex,v;if(t===0){ex=`√${a*a} + √${b*b}`;v=a+b}else if(t===1){if(a===b)return null;const [x,y]=a>b?[a,b]:[b,a];ex=`√${x*x} – √${y*y}`;v=x-y}else{ex=`√${a*a} · √${b*b}`;v=a*b}
     return {q:`Tính giá trị biểu thức: ${ex}.`,a:String(v),n:v,g:`√${a*a} = ${a}; √${b*b} = ${b}.\n${ex} = ${t===0?a+' + '+b:t===1?Math.max(a,b)+' – '+Math.min(a,b):a+' · '+b} = ${v}.`}}],
   [3,()=>{const n=R(3,15),v=n*n+R(1,2*n),r=`${n} < √${v} < ${n+1}`;return {q:`Số √${v} nằm giữa hai số tự nhiên liên tiếp nào?`,a:r,opts:U(r,[`${n-1} < √${v} < ${n}`,`${n+1} < √${v} < ${n+2}`,`${Math.floor(v/2)} < √${v} < ${Math.floor(v/2)+1}`]),g:`${n}² = ${n*n} < ${v} < ${(n+1)*(n+1)} = ${n+1}² ⇒ ${n} < √${v} < ${n+1}.`}}],
   [2,()=>{const n=R(2,12),v=n*n,w=[`–${v}`];const xs=SH([String(v),String(v+R(1,3)),'0',`–${v}`]);return {q:`Số nào sau đây KHÔNG có căn bậc hai số học?`,a:`–${v}`,opts:xs,g:`Chỉ số không âm mới có căn bậc hai số học.\n–${v} < 0 nên không có căn bậc hai số học.`}}],
  ],false);}

 /* ---- t7_nghiemda: nghiệm của đa thức bậc nhất ---- */
 {const sz=x=>x<0?'–'+(-x):String(x);const PB=(a,b,v)=>`${a===1?'':a===-1?'–':sz(a)}${v||'x'}${b?(b<0?' – '+(-b):' + '+b):''}`;
  /* dạng cũ: dấu trừ "-" → "–", bỏ trường hợp nghiệm 0 (đề "P(x) = 3x + 0"), lời giải tự viết */
  const NGS=G('7','t7_nghiemda'),NGO=NGS&&NGS.gen,NGW=NGO?function(){let o=null;for(let t=0;t<12;t++){o=NGO.call(this);if(o&&o.n!==0)break}if(!o||o.n===0)return o;
   const m=String(o.q).match(/= (\d+)x ([+–]) (\d+)\./);o.a='x = '+sz(o.n);o.fm=z=>'x = '+sz(z);if(m){const a=+m[1],b=(m[2]==='–'?-1:1)*(+m[3]);o.g=`P(x) = 0 ⇔ ${a}x ${m[2]} ${m[3]} = 0 ⇔ ${a}x = ${sz(-b)} ⇔ x = ${sz(-b)} : ${a} = ${sz(o.n)}.\nVậy nghiệm của đa thức P(x) là x = ${sz(o.n)}.`}return o}:null;
  VA('7','t7_nghiemda',.1,[
   [5,()=>{const a=P([-7,-6,-5,-4,-3,-2,-1,2,3,4,5,6,7,8,9]),x=R(-9,9);if(!x)return null;const b=-a*x,F=P(['P','Q','A','f']);return {q:`Tìm nghiệm của đa thức ${F}(x) = ${PB(a,b)}.`,a:'x = '+sz(x),n:x,fm:z=>'x = '+sz(z),
     g:`${F}(x) = 0 ⇔ ${PB(a,b)} = 0 ⇔ ${a===1?'':a===-1?'–':sz(a)}x = ${sz(-b)} ⇔ x = ${sz(-b)} : ${a<0?'('+sz(a)+')':a} = ${sz(x)}.\nVậy nghiệm của đa thức là x = ${sz(x)}.`}}],
   [3,()=>{let a=P([2,3,4,5,6,-2,-3,-4]),b=P([-7,-5,-3,-1,1,3,5,7,9]);if(gcd(a,b)!==1)return null;const r='x = '+frs(-b,a);return {q:`Tìm nghiệm của đa thức P(x) = ${PB(a,b)}.`,a:r,opts:U(r,SH(['x = '+frs(b,a),'x = '+frs(-a,b),'x = '+frs(a,b),'x = '+sz(-b-a)])),
     g:`P(x) = 0 ⇔ ${sz(a)}x = ${sz(-b)} ⇔ x = ${frs(-b,a)}.`}}],
   [4,()=>{const a=P([-5,-4,-3,-2,2,3,4,5]),x0=R(-6,6),b=-a*x0,k=P([x0,x0,x0+P([-2,-1,1,2])]);const v=a*k+b,ok=v===0;return {q:`x = ${sz(k)} có phải là nghiệm của đa thức P(x) = ${PB(a,b)} không?`,a:ok?'Có':'Không',opts:CK.slice(),
     g:`P(${sz(k)}) = ${sz(a)} · ${k<0?'('+sz(k)+')':k}${b?(b<0?' – '+(-b):' + '+b):''} = ${sz(v)}.\n${ok?`P(${sz(k)}) = 0 nên x = ${sz(k)} là nghiệm.`:`P(${sz(k)}) ≠ 0 nên x = ${sz(k)} không là nghiệm.`}`}}],
   [3,()=>{const a=P([-5,-4,-3,-2,2,3,4,5,6]),k=R(-6,6);if(!k)return null;const m=-a*k;return {q:`Tìm m để đa thức P(x) = ${PB(a,0)} + m có nghiệm x = ${sz(k)}.`,a:'m = '+sz(m),n:m,fm:z=>'m = '+sz(z),
     g:`x = ${sz(k)} là nghiệm ⇔ P(${sz(k)}) = 0 ⇔ ${sz(a)} · ${k<0?'('+sz(k)+')':k} + m = 0 ⇔ ${sz(a*k)} + m = 0 ⇔ m = ${sz(m)}.`}}],
   [2,()=>{const a=P([2,3,4,5]),p=R(-6,6),c=P([-3,-2,2,3]);const b=-a*p;const t=`${sz(c)}(${PB(a,b)})`;return {q:`Tìm nghiệm của đa thức Q(x) = ${t}.`,a:'x = '+sz(p),n:p,fm:z=>'x = '+sz(z),g:`Q(x) = 0 ⇔ ${PB(a,b)} = 0 (vì ${sz(c)} ≠ 0) ⇔ x = ${sz(p)}.`}}],
   [2,()=>{const a=R(2,9),b=R(1,30),t=R(0,1);const x=t?b:-b;const ex=t?`x – ${b}`:`x + ${b}`;const f=`${a}(${ex})`;return {q:`Đa thức ${f} có nghiệm là:`,a:'x = '+sz(x),opts:U('x = '+sz(x),SH(['x = '+sz(-x),'x = '+sz(a),'x = '+sz(a*x),'x = '+sz(-a)])),g:`${f} = 0 ⇔ ${ex} = 0 ⇔ x = ${sz(x)}.`}}],
  ],false,null,NGW);}

 /* ---- t7_bdt_tg: bất đẳng thức tam giác ---- */
 {const SEG3=(a,b,c)=>{/* ba đoạn thẳng nằm ngang xếp chồng, ghi độ dài */const F=FIG();const L=[['A','B',a],['C','D',b],['E','F',c]];const YY=[0,-1.5,-3.4];L.forEach((l,i)=>{F.pt(l[0],0,YY[i]);F.pt(l[1],l[2],YY[i]);F.c('s~'+l[0]+l[1]);F.c('l~'+l[0]+l[1]+'~'+so(l[2])+' cm'+(i===2?'~-1~12':'~0~12'));F.c('o~'+l[0]+'~-1,0');F.c('o~'+l[1]+'~1,0')});return F.code()};
  const two=()=>{let a=R(3,12),b=R(3,12);if(a===b)b++;return [a,b]};
  VA('7','t7_bdt_tg',.12,[
   [4,()=>{const [a,b]=two(),lo=Math.abs(a-b),hi=a+b,r=`${lo} cm < BC < ${hi} cm`;return {q:`Tam giác ABC có AB = ${a} cm, AC = ${b} cm. Độ dài cạnh BC thỏa mãn điều kiện nào?`,a:r,opts:U(r,SH([`${lo} cm ≤ BC ≤ ${hi} cm`,`BC > ${hi} cm`,`BC < ${lo} cm`,`${Math.min(a,b)} cm < BC < ${Math.max(a,b)} cm`])),sp:'n07_tg2c:'+a+':'+b,
     g:`Theo bất đẳng thức tam giác: |AB – AC| < BC < AB + AC.\n|${a} – ${b}| < BC < ${a} + ${b} ⇒ ${r}.`}}],
   [4,()=>{const [a,b]=two(),lo=Math.abs(a-b),hi=a+b,v=hi-lo-1;return {q:`Tam giác ABC có AB = ${a} cm, AC = ${b} cm và độ dài BC (tính theo cm) là một số tự nhiên. Có bao nhiêu giá trị có thể của BC?`,a:String(v),n:v,sp:'n07_tg2c:'+a+':'+b,
     g:`${lo} < BC < ${hi} (bất đẳng thức tam giác).\nBC ∈ {${[...Array(v).keys()].map(i=>lo+1+i).join('; ')}} ⇒ có ${v} giá trị.`}}],
   [4,()=>{const [a,b]=two(),lo=Math.abs(a-b),hi=a+b,ok=R(lo+1,hi-1);const w=SH([lo,hi,hi+R(1,3),Math.max(1,lo-R(1,2))].filter(z=>z>0)).slice(0,3);return {q:`Tam giác có hai cạnh dài ${a} cm và ${b} cm. Độ dài nào sau đây có thể là độ dài cạnh thứ ba?`,a:ok+' cm',opts:U(ok+' cm',w.map(z=>z+' cm')),sp:'n07_tg2c:'+a+':'+b,
     g:`Cạnh thứ ba x thỏa mãn |${a} – ${b}| < x < ${a} + ${b}, tức ${lo} < x < ${hi}.\nChỉ có ${ok} cm thỏa mãn.`}}],
   [3,()=>{const a=R(2,6),b=R(2*a+1,2*a+8);const p=a+2*b;return {q:`Tam giác ABC cân có AB = ${a} cm, AC = ${b} cm. Tính chu vi tam giác ABC.`,a:cm(p),n:p,fm:cm,sp:'n07_tg2c:'+a+':'+b,
     g:`Tam giác cân có hai cạnh bằng nhau, nên cạnh BC bằng ${a} cm hoặc ${b} cm.\nNếu BC = ${a} cm: ${a} + ${a} = ${2*a} < ${b}, vi phạm bất đẳng thức tam giác (loại).\nVậy BC = ${b} cm; chu vi: ${a} + ${b} + ${b} = ${p} (cm).`}}],
   [4,()=>{const bo=[];for(let t=0;t<60&&bo.length<4;t++){const x=R(2,12),y=R(2,12),z=R(2,12);const ok=tgOK(x,y,z);if(bo.length===0&&!ok)continue;if(bo.length>0&&ok)continue;const s=`${x} cm, ${y} cm, ${z} cm`;if(!bo.some(o=>o[0]===s))bo.push([s,[x,y,z]])}if(bo.length<4)return null;const r=bo[0];
     return {q:`Bộ ba độ dài nào sau đây có thể là độ dài ba cạnh của một tam giác?`,a:r[0],opts:bo.map(o=>o[0]),sp:SEG3(...r[1]),g:`Ba độ dài là ba cạnh của tam giác khi độ dài lớn nhất nhỏ hơn tổng hai độ dài còn lại.\n${bo.map(o=>{const s=o[1].slice().sort((p,q)=>p-q);return `${o[0]}: ${s[0]} + ${s[1]} = ${s[0]+s[1]} ${s[0]+s[1]>s[2]?'>':'≤'} ${s[2]}`}).join('\n')}\nChỉ có bộ ${r[0]} thỏa mãn.`}}],
   [3,()=>{const x=R(2,12),y=R(2,12),z=R(2,15),ok=tgOK(x,y,z),s=[x,y,z].sort((p,q)=>p-q);return {q:`Có tồn tại tam giác có độ dài ba cạnh là ${x} cm, ${y} cm, ${z} cm hay không?`,a:ok?'Có':'Không',opts:CK.slice(),sp:SEG3(x,y,z),
     g:`So sánh cạnh lớn nhất với tổng hai cạnh còn lại: ${s[0]} + ${s[1]} = ${s[0]+s[1]} ${s[0]+s[1]>s[2]?'>':'≤'} ${s[2]}.\n${ok?'Thỏa mãn bất đẳng thức tam giác ⇒ có tồn tại tam giác.':'Không thỏa mãn bất đẳng thức tam giác ⇒ không tồn tại tam giác.'}`}}],
  ],true);}

 /* ---- t7_xacsuat7: xác suất của biến cố (đơn giản) ---- */
 {const WR=(r,p,q)=>U(r,SH([frs(q-p,q),frs(p,q+1),frs(p+1,q),frs(1,q),frs(p,2*q)].filter(z=>z!==r&&z!=='0'||false).concat(['1/2','1/3','2/3'])));
const PXS=o=>{const m=String(o.a).match(/^(\d+)\/(\d+)$/);if(!m)return null;const v=(+m[1])/(+m[2]),N=+((String(o.q).match(/từ 1 đến (\d+)/)||[])[1]||m[2]),k=Math.round(v*N);
   const c=[[N-k,N],[k-1,N],[k+1,N],[1,N],[k,N+1],[k,N-1]].filter(([x,y])=>x>0&&x<y).map(([x,y])=>frs(x,y)).filter(z=>z.includes('/'));return U(String(o.a),SH(KHACGT(o.a,c)))};
  VA('7','t7_xacsuat7',.1,[
   [5,()=>{const n=R(5,20),[t,ds]=CARDEV(n);if(!ds.length||ds.length===n)return null;const r=frs(ds.length,n);const vt=P(['tấm thẻ','quả bóng','lá phiếu']);
     return {q:`Một hộp có ${n} ${vt} cùng loại được đánh số từ 1 đến ${n}. Lấy ngẫu nhiên 1 ${vt.split(' ')[0]==='tấm'?'thẻ':vt}. Tính xác suất của biến cố "Số ghi trên ${vt.split(' ')[0]==='tấm'?'thẻ':vt} ${t}".`,a:r,opts:WR(r,ds.length,n),
      g:`Có ${n} kết quả đồng khả năng.\nCác kết quả thuận lợi: ${ds.join(', ')} (${ds.length} kết quả).\nXác suất: ${ds.length}/${n}${gcd(ds.length,n)>1?' = '+r:''}.`}}],
   [4,()=>{const E=[['mặt có số chấm chẵn',3],['mặt có số chấm lẻ',3],['mặt 6 chấm',1],['mặt có số chấm là số nguyên tố',3],['mặt có số chấm chia hết cho 3',2],['mặt có số chấm lớn hơn 4',2],['mặt có số chấm nhỏ hơn 5',4],['mặt có số chấm là ước của 6',4]],e=P(E),r=frs(e[1],6);return {q:`Gieo một con xúc xắc cân đối. Tính xác suất của biến cố "Gieo được ${e[0]}".`,a:r,opts:WR(r,e[1],6),
     g:`Có 6 kết quả đồng khả năng (1 đến 6 chấm), trong đó có ${e[1]} kết quả thuận lợi.\nXác suất: ${e[1]}/6${gcd(e[1],6)>1?' = '+r:''}.`}}],
   [5,()=>{const d=R(1,9),x=R(1,9),v=R(0,6),m=P(['đỏ','xanh','vàng']);const T=d+x+v;const c=m==='đỏ'?d:m==='xanh'?x:v;if(!c||c===T)return null;const r=frs(c,T);
     return {q:`Một túi có ${d} viên bi đỏ, ${x} viên bi xanh${v?' và '+v+' viên bi vàng':''}, các viên bi cùng kích thước. Lấy ngẫu nhiên 1 viên. Tính xác suất lấy được viên bi màu ${m}.`,a:r,opts:WR(r,c,T),
      g:`Tổng số bi: ${d} + ${x}${v?' + '+v:''} = ${T}; mỗi viên có cùng khả năng được lấy.\nSố bi ${m}: ${c}.\nXác suất: ${c}/${T}${gcd(c,T)>1?' = '+r:''}.`}}],
   [3,()=>{const d=R(1,9),x=R(1,9),v=R(1,6),m=P(['đỏ','xanh','vàng']);const T=d+x+v;const c=T-(m==='đỏ'?d:m==='xanh'?x:v);const r=frs(c,T);
     return {q:`Một túi có ${d} viên bi đỏ, ${x} viên bi xanh và ${v} viên bi vàng cùng kích thước. Lấy ngẫu nhiên 1 viên. Tính xác suất của biến cố "Viên bi lấy ra không phải màu ${m}".`,a:r,opts:WR(r,c,T),
      g:`Tổng số bi: ${d} + ${x} + ${v} = ${T}.\nSố bi không phải màu ${m}: ${T} – ${T-c} = ${c}.\nXác suất: ${c}/${T}${gcd(c,T)>1?' = '+r:''}.`}}],
   [2,()=>{const k=R(0,2),n=R(5,12);const E=[[`Số ghi trên thẻ nhỏ hơn ${n+R(1,5)}`,'1','Biến cố chắc chắn có xác suất bằng 1.'],[`Số ghi trên thẻ lớn hơn ${n+R(0,5)}`,'0','Biến cố không thể có xác suất bằng 0.'],[`Số ghi trên thẻ là số tự nhiên khác 0`,'1','Mọi thẻ đều thỏa mãn: biến cố chắc chắn, xác suất bằng 1.']][k];
     return {q:`Một hộp có ${n} tấm thẻ đánh số từ 1 đến ${n}. Rút ngẫu nhiên 1 thẻ. Xác suất của biến cố "${E[0]}" bằng:`,a:E[1],opts:U(E[1],['0','1','1/2',frs(1,n)]),g:E[2]}}],
   [1,()=>{const t=R(0,1);return {q:`Tung một đồng xu cân đối. Xác suất xuất hiện mặt ${t?'sấp':'ngửa'} là:`,a:'1/2',opts:['1/2','1','0','1/4'],g:`Có 2 kết quả đồng khả năng (sấp, ngửa), 1 kết quả thuận lợi.\nXác suất: 1/2.`}}],
  ],false,PXS);}
})();
;
/* va_8.js – vá bộ sinh Toán cũ lớp 8: tăng biến tấu, thêm trắc nghiệm, giữ hình và lời giải. Tự biên soạn theo dạng bài SGK Toán 8 – KNTT (chỉ học DẠNG, không chép chữ/ảnh SGK).
   Mỗi bộ: giữ dạng cũ (g0, ~15%), thêm nhiều dạng mới đúng bài; câu mới tự mang hình (img + imgId), lời giải (g), phương án TN (n/fm hoặc opts).
   Câu mới gắn cờ _v → luật HG/SG cũ (đọc chữ trong đề bằng regex) không áp lên câu mới. Mọi vòng lặp có giới hạn. */
(function(){if(typeof TOAN==='undefined')return;const G=(L,id)=>(TOAN[L]||[]).find(s=>s.id===id);
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[Math.floor(Math.random()*a.length)];
 const SH=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
 /* số: dấu phẩy thập phân, khoảng trắng nghìn, dấu trừ "–" */
 const so=x=>{x=Math.round(x*1000)/1000;const ng=x<0;let [i,d]=String(Math.abs(x)).split('.');if(i.length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (ng?'–':'')+i+(d?','+d:'')};
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);for(let k=0;k<60&&b;k++){const t=a%b;a=b;b=t}return a||1};
 const frs=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q);p/=g;q/=g;return q===1?so(p):(p<0?'–':'')+Math.abs(p)+'/'+q};
 const HM=sp=>{try{return (typeof anhTheoMa==='function'&&anhTheoMa(sp))||''}catch(e){return ''}};
 const U=(r,ds)=>{const o=[String(r)];for(const d of ds){if(o.length>=4)break;const t=d==null?'':String(d);if(t&&!o.includes(t))o.push(t)}return o};
 const DS=['Đúng','Sai'],CK=['Có','Không'];
 const boc=id=>{if(typeof HG!=='undefined'){const h=HG[id];HG[id]=it=>it&&it._v?'':(typeof h==='function'?h(it):'')}
  if(typeof SG!=='undefined'){const s=SG[id];SG[id]=it=>it&&it._v?null:(typeof s==='function'?s(it):null)}
  if(typeof LG!=='undefined'&&typeof LG[id]==='function'){const l=LG[id];LG[id]=it=>{const t=l(it);return typeof t==='string'?t.replace(/(^|[\s(=≠,;:])-(?=\d)/g,'$1–'):t}}};
 /* nhiễu số hợp lý cho đáp án nhỏ (tránh phương án 0 cm) */
 const NOPT=(n,fm)=>{fm=fm||so;const c=[n+1,n-1,n+2,2*n,n+3,n*3,n/2].filter(x=>x>0&&x!==n&&Number.isInteger(x)===Number.isInteger(n));return U(fm(n),SH(c).map(fm))};
 const I=o=>{o._v=1;DEG(o);if(typeof o.n==='number'&&!o.opts&&o.n>0&&(o.n<=2||o.n===10||o.n===100)){o.opts=NOPT(o.n,o.fm);o.a=(o.fm||so)(o.n)}if(o.sp){const sp=o.sp.startsWith('@img:')?o.sp:'@img:'+o.sp;const im=HM(sp);if(im){o.img=im;o.imgId=sp}delete o.sp}return o};
 /* dạng cũ có đáp án số nhỏ (≤ 2 hoặc 10): app tự tạo nhiễu kiểu "0 cm" → tự cho phương án, giữ đúng đơn vị của đáp án cũ */
 /* đáp án là số đo góc (0° < x < 180°): nhiễu là lỗi thường gặp (lấy bù 180° – x, lệch 10°, 5°) – không để app tạo "255°" */
 const DEG=o=>{if(o.opts||typeof o.n!=='number'||String(o.a).trim()!==o.n+'°'||!(o.n>0&&o.n<180))return false;const n=o.n,c=[180-n,n+10,n-10,n+5,n-5,n+20,n-20,90-n,360-2*n].filter(v=>v>0&&v<180&&v!==n&&Number.isInteger(v));const x=U(String(o.a),SH(c).map(v=>v+'°'));if(x.length>=4){o.opts=x;return true}return false};
 const fixN=o=>{try{if(DEG(o))return;if(o.opts||typeof o.n!=='number'||!(o.n>0)||!(o.n<=2||o.n===10||o.n===100))return;const A=String(o.a),f0=o.fm||so,h=f0(o.n),i=A.indexOf(h);if(i<0)return;const pre=A.slice(0,i),suf=A.slice(i+h.length),fm=z=>pre+f0(z)+suf;const x=NOPT(o.n,fm);if(x.length>=4&&x[0]===A)o.opts=x}catch(e){}};
 /* VA: thay gen – giữ dạng cũ (g0) với xác suất p; còn lại chọn một dạng mới theo trọng số. needImg: bộ cũ luôn có hình → câu mới thiếu hình thì sinh lại */
 const VA=(L,id,p,ds,needImg,post)=>{const s=G(L,id);if(!s)return;const g0=s.gen;boc(id);const W=ds.reduce((t,d)=>t+d[0],0);
  s.gen=function(){if(Math.random()<p){const o=g0.call(this);if(o&&post&&(!o.opts||post.force)){try{const x=post(o);if(x&&x.length>=3&&x.includes(String(o.a)))o.opts=x}catch(e){}}if(o)fixN(o);return o}for(let k=0;k<40;k++){let x=Math.random()*W,fn=ds[ds.length-1][1];for(const d of ds){if(x<d[0]){fn=d[1];break}x-=d[0]}let r=null;try{r=fn()}catch(e){r=null}
   if(r&&r.q!=null&&r.a!=null){I(r);if(!needImg||r.img)return r}}return g0.call(this)}};
 /* đa thức: [[hệ số, phần biến]] → "4x² – 12x + 9" */
 const PL=ts=>{let s='';for(const t of ts){const c=t[0],m=t[1]||'';if(!c)continue;const a=Math.abs(c),b=(a===1&&m?'':so(a))+m;s+=s?(c<0?' – ':' + ')+b:(c<0?'–':'')+b}return s||'0'};
 const LN=(c,v)=>PL([[c,v]]);
 const SUP={2:'²',3:'³'};
 const pw=(c,v,e)=>v===''?so(c)+SUP[e]:(c===1?v+SUP[e]:'('+LN(c,v)+')'+SUP[e]);
 const sq=v=>v?v+'²':'',cu=v=>v?v+'³':'';
 const dau=s=>s>0?'+':'–';
 const GOC='góc ';
 /* hình phẳng n11_h */
 const r3=v=>Math.round(v*1000)/1000;
 const NP=o=>Object.keys(o).map(k=>k+'='+r3(o[k][0])+','+r3(o[k][1])).join(';');
 const H11=(pts,cmds)=>'n11_h:'+NP(pts)+'|'+cmds.filter(Boolean).join(';');
 const triS=(a,b,c)=>{/* BC=a, CA=b, AB=c → B(0,0), C(a,0), A */const x=(c*c-b*b+a*a)/(2*a),y=Math.sqrt(Math.max(c*c-x*x,0));return {A:[x,y],B:[0,0],C:[a,0]}};
 const tgOK=(a,b,c)=>a>0&&b>0&&c>0&&a+b>c&&a+c>b&&b+c>a;
 const gocMin=(a,b,c)=>{const f=(x,y,z)=>Math.acos(Math.max(-1,Math.min(1,(y*y+z*z-x*x)/(2*y*z))))*180/Math.PI;return Math.min(f(a,b,c),f(b,c,a),f(c,a,b))};
 const tgDep=(a,b,c)=>tgOK(a,b,c)&&gocMin(a,b,c)>=25;
 /* hai tam giác cạnh nhau: S = 3 đỉnh hình dạng (y ≥ 0), k = tỉ lệ vẽ tam giác thứ hai, n1/n2 = tên đỉnh, ex = lệnh thêm */
 const TWO=(S,k,n1,n2,ex)=>{const xs=S.map(p=>p[0]),x0=Math.min(...xs),w=Math.max(...xs)-x0,gap=Math.max(w*0.35,0.8);const pts={};
  S.forEach((p,i)=>{pts[n1[i]]=[p[0]-x0,p[1]];pts[n2[i]]=[(p[0]-x0)*k+w+gap,p[1]*k]});
  const cm=['s~'+n1[0]+n1[1],'s~'+n1[1]+n1[2],'s~'+n1[2]+n1[0],'s~'+n2[0]+n2[1],'s~'+n2[1]+n2[2],'s~'+n2[2]+n2[0]].concat(ex||[]);return H11(pts,cm)};
 /* hai hình KHÁC dạng: S1, S2 cùng đơn vị; S2 co giãn đều cho vừa khung (giữ đúng hình dạng thật) */
 const TWO2=(S1,S2,n1,n2,ex)=>{const sz=S=>{const xs=S.map(p=>p[0]),ys=S.map(p=>p[1]);return Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))};const k=sz(S2)/sz(S1),f=Math.min(Math.max(k,0.6),2.2)/k;
  const xs=S1.map(p=>p[0]),x0=Math.min(...xs),w=Math.max(...xs)-x0,gap=Math.max(w*0.35,0.8),x2=Math.min(...S2.map(p=>p[0])),pts={};
  S1.forEach((p,i)=>{pts[n1[i]]=[p[0]-x0,p[1]]});S2.forEach((p,i)=>{pts[n2[i]]=[(p[0]-x2)*f+w+gap,p[1]*f]});
  const cm=['s~'+n1[0]+n1[1],'s~'+n1[1]+n1[2],'s~'+n1[2]+n1[0],'s~'+n2[0]+n2[1],'s~'+n2[1]+n2[2],'s~'+n2[2]+n2[0]].concat(ex||[]);return H11(pts,cm)};
 const TEN3=[['A','B','C'],['D','E','F'],['M','N','P'],['H','I','K'],['E','F','G']];
 const isP=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true};

 /* =============== Bài 7 – t8_lapphuongth: lập phương của một tổng, một hiệu =============== */
 const cubeT=(p,q,s,Y)=>[[p**3,'x³'],[3*p*p*q*s,'x²'+Y],[3*p*q*q,'x'+sq(Y)],[s*q**3,cu(Y)]];
 const BF=(p,q,s,Y)=>`(${LN(p,'x')} ${dau(s)} ${LN(q,Y)})`;
 const cubeG=(p,q,s,Y)=>`${BF(p,q,s,Y)}³ = ${pw(p,'x',3)} ${dau(s)} 3·${pw(p,'x',2)}·${LN(q,Y)} + 3·${LN(p,'x')}·${pw(q,Y,2)} ${dau(s)} ${pw(q,Y,3)}\n= ${PL(cubeT(p,q,s,Y))}`;
 const cubeSai=(p,q,s,Y)=>[PL([[p**3,'x³'],[p*p*q*s,'x²'+Y],[p*q*q,'x'+sq(Y)],[s*q**3,cu(Y)]]),PL(cubeT(p,q,-s,Y)),PL([[p**3,'x³'],[s*q**3,cu(Y)]]),PL([[p**3,'x³'],[3*p*q*s,'x²'+Y],[3*p*q,'x'+sq(Y)],[s*q**3,cu(Y)]]),PL([[p**3,'x³'],[3*p*p*q*s,'x²'+Y],[-3*p*q*q*s,'x'+sq(Y)],[s*q**3,cu(Y)]]),PL([[p**3,'x³'],[3*p*p*q*s,'x²'+Y],[3*p*q*q,'x'+sq(Y)],[-s*q**3,cu(Y)]])];
 const pq3=()=>{const Y=P(['','','y']);let p=1,q=1;for(let i=0;i<20;i++){p=R(1,4);q=R(1,Y?3:6);if(gcd(p,q)===1)break}return [p,q,P([1,-1]),Y]};
 VA('8','t8_lapphuongth',.12,[
  [3,()=>{const [p,q,s,Y]=pq3(),r=PL(cubeT(p,q,s,Y));
   return {q:`${P(['Khai triển','Khai triển hằng đẳng thức','Viết dưới dạng đa thức'])}: ${BF(p,q,s,Y)}³.`,a:r,opts:U(r,SH(cubeSai(p,q,s,Y))),g:cubeG(p,q,s,Y)}}],
  [2,()=>{const [p,q,s,Y]=pq3(),r=BF(p,q,s,Y)+'³',e=PL(cubeT(p,q,s,Y));
   return {q:`Viết biểu thức ${e} dưới dạng lập phương của một ${s>0?'tổng':'hiệu'}.`,a:r,opts:U(r,SH([BF(p,q,-s,Y)+'³',p!==q?BF(q,p,s,Y)+'³':null,BF(p,3*q,s,Y)+'³',BF(p**3,q**3,s,Y)+'³',`(${LN(p,'x')} ${dau(s)} ${LN(q,Y)})²`])),
    g:`${e} = ${pw(p,'x',3)} ${dau(s)} 3·${pw(p,'x',2)}·${LN(q,Y)} + 3·${LN(p,'x')}·${pw(q,Y,2)} ${dau(s)} ${pw(q,Y,3)}\n= ${r}`}}],
  [2,()=>{const N=P([10,20,30,40,50,100]),b=R(1,6),s=P([1,-1]),x0=N-s*b,e=PL(cubeT(1,b,s,'')),v=N**3;
   return {q:`Tính giá trị của biểu thức ${e} tại x = ${so(x0)}.`,a:so(v),n:v,fm:so,g:`${e} = (x ${dau(s)} ${b})³\nThay x = ${so(x0)}: (${so(x0)} ${dau(s)} ${b})³ = ${N}³ = ${so(v)}`}}],
  [2,()=>{const N=P([20,30,40,50,100]),b=R(1,3),s=P([1,-1]),m=N+s*b,v=m**3;
   return {q:`Tính nhanh: ${so(m)}³.`,a:so(v),n:v,fm:so,g:`${so(m)}³ = (${N} ${dau(s)} ${b})³ = ${N}³ ${dau(s)} 3·${N}²·${b} + 3·${N}·${b}² ${dau(s)} ${b}³\n= ${so(N**3)} ${dau(s)} ${so(3*N*N*b)} + ${so(3*N*b*b)} ${dau(s)} ${b**3}\n= ${so(v)}`}}],
  [2,()=>{const a=R(1,6),t=R(0,2);
   if(t===0){const r=PL([[6*a,'x²'],[2*a**3,'']]);return {q:`Rút gọn biểu thức: (x + ${a})³ – (x – ${a})³.`,a:r,opts:U(r,SH([PL([[2*a**3,'']]),PL([[6*a,'x²']]),PL([[2,'x³'],[6*a*a,'x']]),PL([[6*a,'x²'],[-2*a**3,'']]),PL([[3*a,'x²'],[a**3,'']])])),
    g:`(x + ${a})³ = ${PL(cubeT(1,a,1,''))}\n(x – ${a})³ = ${PL(cubeT(1,a,-1,''))}\nHiệu: ${r}`}}
   if(t===1){const r=PL([[2,'x³'],[6*a*a,'x']]);return {q:`Rút gọn biểu thức: (x + ${a})³ + (x – ${a})³.`,a:r,opts:U(r,SH([PL([[2,'x³']]),PL([[2,'x³'],[2*a**3,'']]),PL([[6*a,'x²'],[2*a**3,'']]),PL([[2,'x³'],[3*a*a,'x']])])),
    g:`(x + ${a})³ = ${PL(cubeT(1,a,1,''))}\n(x – ${a})³ = ${PL(cubeT(1,a,-1,''))}\nTổng: ${r}`}}
   const r=PL([[3*a,'x²'],[3*a*a,'x'],[a**3,'']]);return {q:`Rút gọn biểu thức: (x + ${a})³ – x³.`,a:r,opts:U(r,SH([String(a**3),PL([[3*a,'x²'],[3*a,'x'],[a**3,'']]),PL([[a,'x²'],[a*a,'x'],[a**3,'']]),PL([[2,'x³'],[3*a,'x²'],[3*a*a,'x'],[a**3,'']])])),
    g:`(x + ${a})³ = ${PL(cubeT(1,a,1,''))}\n⇒ (x + ${a})³ – x³ = ${r}`}}],
  [2,()=>{const [p,q,s,Y]=pq3(),T=cubeT(p,q,s,Y),i=R(1,2),c=T[i][0],m=T[i][1];
   return {q:`Tìm hệ số của ${m} trong khai triển ${BF(p,q,s,Y)}³.`,a:so(c),n:c,fm:so,g:cubeG(p,q,s,Y)+`\nHệ số của ${m} là ${so(c)}.`}}],
  [2,()=>{const [p,q,s,Y]=pq3(),ok=R(0,1),e=ok?PL(cubeT(p,q,s,Y)):P(cubeSai(p,q,s,Y).filter(x=>x!==PL(cubeT(p,q,s,Y))));
   return {q:`Khẳng định sau đúng hay sai? ${BF(p,q,s,Y)}³ = ${e}`,a:ok?'Đúng':'Sai',opts:DS.slice(),g:cubeG(p,q,s,Y)+`\nVậy khẳng định ${ok?'đúng':'sai'}.`}}]
 ],false,o=>{const m=String(o.q).match(/\(x ([+–]) (\d+)\)³/);return m?U(o.a,SH(cubeSai(1,+m[2],m[1]==='+'?1:-1,''))):null});

 /* =============== Bài 8 – t8_tonghieulp: tổng và hiệu hai lập phương =============== */
 const SF=(p,q,s,Y)=>`(${LN(p,'x')} ${dau(s)} ${LN(q,Y)})(${PL([[p*p,'x²'],[-s*p*q,'x'+Y],[q*q,sq(Y)]])})`;
 const SC=(p,q,s,Y)=>PL([[p**3,'x³'],[s*q**3,cu(Y)]]);
 const pq8=()=>{const Y=P(['','','y']);let p=1,q=1;for(let i=0;i<20;i++){p=R(1,4);q=R(1,Y?3:6);if(gcd(p,q)===1)break}return [p,q,P([1,-1]),Y]};
 const sfG=(p,q,s,Y)=>`${SC(p,q,s,Y)} = ${pw(p,'x',3)} ${dau(s)} ${pw(q,Y,3)}\n= (${LN(p,'x')} ${dau(s)} ${LN(q,Y)})[${pw(p,'x',2)} ${dau(-s)} ${LN(p,'x')}·${LN(q,Y)} + ${pw(q,Y,2)}]\n= ${SF(p,q,s,Y)}`;
 VA('8','t8_tonghieulp',.12,[
  [3,()=>{const [p,q,s,Y]=pq8(),r=SF(p,q,s,Y),A=`(${LN(p,'x')} ${dau(s)} ${LN(q,Y)})`;
   return {q:`Phân tích thành nhân tử: ${SC(p,q,s,Y)}.`,a:r,opts:U(r,SH([A+`(${PL([[p*p,'x²'],[s*p*q,'x'+Y],[q*q,sq(Y)]])})`,A+`(${PL([[p*p,'x²'],[-2*s*p*q,'x'+Y],[q*q,sq(Y)]])})`,`(${LN(p,'x')} ${dau(-s)} ${LN(q,Y)})(${PL([[p*p,'x²'],[s*p*q,'x'+Y],[q*q,sq(Y)]])})`,A+'³'])),g:sfG(p,q,s,Y)}}],
  [2,()=>{const [p,q,s,Y]=pq8(),r=SC(p,q,s,Y);
   return {q:`Rút gọn biểu thức: ${SF(p,q,s,Y)}.`,a:r,opts:U(r,SH([SC(p,q,-s,Y),PL([[p,'x³'],[s*q,cu(Y)]]),PL(cubeT(p,q,s,Y)),PL([[p**3,'x³'],[-2*s*p*p*q,'x²'+Y],[s*q**3,cu(Y)]])])),
    g:`Áp dụng hằng đẳng thức ${s>0?'tổng':'hiệu'} hai lập phương:\n${SF(p,q,s,Y)} = ${pw(p,'x',3)} ${dau(s)} ${pw(q,Y,3)} = ${r}`}}],
  [2,()=>{const q=R(1,6),s=P([1,-1]),t=R(q+1,15),v=t**3+s*q**3,e=`(x ${dau(s)} ${q})(${PL([[1,'x²'],[-s*q,'x'],[q*q,'']])})`;
   return {q:`Tính giá trị của biểu thức ${e} tại x = ${t}.`,a:so(v),n:v,fm:so,g:`${e} = x³ ${dau(s)} ${q**3}\nThay x = ${t}: ${t}³ ${dau(s)} ${q**3} = ${so(t**3)} ${dau(s)} ${q**3} = ${so(v)}`}}],
  [2,()=>{const a=R(1,9),t=R(0,2);
   if(t===0){const v=2*a**3;return {q:`Rút gọn biểu thức: (x + ${a})(${PL([[1,'x²'],[-a,'x'],[a*a,'']])}) – (x – ${a})(${PL([[1,'x²'],[a,'x'],[a*a,'']])}).`,a:so(v),n:v,fm:so,g:`(x + ${a})(${PL([[1,'x²'],[-a,'x'],[a*a,'']])}) = x³ + ${a**3}\n(x – ${a})(${PL([[1,'x²'],[a,'x'],[a*a,'']])}) = x³ – ${a**3}\nHiệu: (x³ + ${a**3}) – (x³ – ${a**3}) = ${v}`}}
   if(t===1){return {q:`Rút gọn biểu thức: (x + ${a})(${PL([[1,'x²'],[-a,'x'],[a*a,'']])}) + (x – ${a})(${PL([[1,'x²'],[a,'x'],[a*a,'']])}).`,a:'2x³',opts:U('2x³',SH(['x³',PL([[2,'x³'],[2*a**3,'']]),String(2*a**3),'0'])),g:`(x + ${a})(${PL([[1,'x²'],[-a,'x'],[a*a,'']])}) = x³ + ${a**3}\n(x – ${a})(${PL([[1,'x²'],[a,'x'],[a*a,'']])}) = x³ – ${a**3}\nTổng: 2x³`}}
   const v=a**3;return {q:`Rút gọn biểu thức: (x + ${a})(${PL([[1,'x²'],[-a,'x'],[a*a,'']])}) – x³.`,a:so(v),n:v,fm:so,g:`(x + ${a})(${PL([[1,'x²'],[-a,'x'],[a*a,'']])}) = x³ + ${v}\n⇒ biểu thức = x³ + ${v} – x³ = ${v}`}}],
  [2,()=>{const [p,q,s,Y]=pq8(),k=R(0,2),A=LN(p,'x'),B=LN(q,Y),M2=PL([[s*p*q,'x'+Y]]).replace(/^–/,''),X2=LN(p*p,'x²'),Y2=LN(q*q,sq(Y)),L=SC(p,q,s,Y);
   let q0,r,ds;
   if(k===0){q0=`${L} = (${A} ${dau(s)} ${B})(? ${dau(-s)} ${M2} + ${Y2})`;r=X2;ds=[LN(p,'x²'),LN(p*p,'x'),LN(2*p,'x'),LN(p**3,'x²'),LN(2*p*p,'x²'),LN(p*p,'x³')]}
   else if(k===1){q0=`${L} = (${A} ${dau(s)} ${B})(${X2} ${dau(-s)} ${M2} + ?)`;r=Y2;ds=Y?[LN(q,sq(Y)),LN(q*q,Y),LN(2*q,Y),LN(q**3,sq(Y)),LN(2*q*q,sq(Y))]:[String(2*q*q),String(q**3),String(q*q+1),String(2*q),String(q*q+2),String(q*q+3),String(3*q*q+1)]}
   else{q0=`${L} = (? ${dau(s)} ${B})(${X2} ${dau(-s)} ${M2} + ${Y2})`;r=A;ds=[LN(p*p,'x'),LN(p**3,'x'),LN(p,'x²'),LN(3*p,'x'),LN(p+1,'x'),LN(2*p,'x'),LN(p+2,'x')]}
   return {q:`Tìm biểu thức thích hợp thay cho dấu ? : ${q0}`,a:r,opts:U(r,SH(ds)),g:sfG(p,q,s,Y)+`\nVậy ? = ${r}`}}],
  [1,()=>{const j=P([2,3,4,5]),a=R(5*j+1,10*j-1),b=10*j-a,v=a*a-a*b+b*b;
   return {q:`Tính nhanh: (${a}³ + ${b}³) : ${10*j}.`,a:so(v),n:v,fm:so,g:`${a}³ + ${b}³ = (${a} + ${b})(${a}² – ${a}·${b} + ${b}²) = ${10*j}·(${a}² – ${a}·${b} + ${b}²)\n⇒ (${a}³ + ${b}³) : ${10*j} = ${a*a} – ${a*b} + ${b*b} = ${so(v)}`}}]
 ],false,o=>{const m=String(o.q).match(/x³ ([+–]) (\d+)\./);if(!m)return null;const q=Math.round(Math.cbrt(+m[2])),s=m[1]==='+'?1:-1,A=`(x ${dau(s)} ${q})`;
   return U(o.a,SH([A+`(${PL([[1,'x²'],[s*q,'x'],[q*q,'']])})`,A+`(${PL([[1,'x²'],[-2*s*q,'x'],[q*q,'']])})`,`(x ${dau(-s)} ${q})(${PL([[1,'x²'],[s*q,'x'],[q*q,'']])})`,A+'³']))});

 /* =============== Bài 11 – t8_hinhthangcan (luôn có hình) =============== */
 const TCAN=(x,ex,o)=>{o=o||{};const h=2.6,e=h/Math.tan(x*Math.PI/180);let w=6.4;if(w-2*e<1.6)w=2*e+1.6;
  const pts={A:[e,h],B:[w-e,h],C:[w,0],D:[0,0]};if(o.H)pts.H=[e,0];if(o.O){const t=o.O;pts.O=[e+(w-e-e)*t,h-h*t]}
  return H11(pts,['s~AB','s~BC','s~CD','s~DA','p~AB~1','p~DC~1','k~AD~1','k~BC~1'].concat(ex))};
 const TCANL=(a,c,h,ex,o)=>{o=o||{};const e=(c-a)/2,pts={A:[e,h],B:[e+a,h],C:[c,0],D:[0,0]};if(o.H)pts.H=[e,0];
  return H11(pts,['s~AB','s~BC','s~CD','s~DA','p~AB~1','p~DC~1','k~AD~1','k~BC~1'].concat(ex))};
 const GA={A:'g~DAB~2~',B:'g~ABC~2~',C:'g~BCD~1~',D:'g~ADC~1~'};
 VA('8','t8_hinhthangcan',.12,[
  [4,()=>{const gi=P(['A','B','C','D']),ai=P(['A','B','C','D'].filter(z=>z!==gi)),bx=R(45,80),day=z=>z==='C'||z==='D',x=day(gi)?bx:180-bx,r=day(ai)?bx:180-bx;
   return {q:`Hình thang cân ABCD (AB // CD) có ${GOC}${gi} = ${x}°. Tính ${GOC}${ai}.`,a:r+'°',n:r,fm:z=>z+'°',sp:TCAN(bx,[GA[gi]+x+'°',GA[ai]+'?']),
    g:`Hình thang cân ABCD có ${GOC}C = ${GOC}D và ${GOC}A = ${GOC}B (hai góc kề một đáy bằng nhau).\nAB // CD nên ${GOC}A + ${GOC}D = 180° (hai góc trong cùng phía).\n${day(gi)?`${GOC}C = ${GOC}D = ${bx}°, ${GOC}A = ${GOC}B = 180° – ${bx}° = ${180-bx}°`:`${GOC}A = ${GOC}B = ${180-bx}°, ${GOC}C = ${GOC}D = 180° – ${180-bx}° = ${bx}°`}\nVậy ${GOC}${ai} = ${r}°.`}}],
  [2,()=>{const bx=R(55,75);if(R(0,1)){const d=R(5,15);return {q:`Hình thang cân ABCD (AB // CD) có đường chéo AC = ${d} cm. Tính độ dài đường chéo BD.`,a:d+' cm',n:d,fm:z=>so(z)+' cm',sp:TCAN(bx,['s~AC','s~BD','c~AC = '+d+' cm, BD = ?']),g:`Trong hình thang cân, hai đường chéo bằng nhau.\nBD = AC = ${d} cm.`}}
   const a=R(2,6),c=a+R(1,5),r=a+c;const e=2.6/Math.tan(bx*Math.PI/180),w=Math.max(6.4,2*e+1.6);
   return {q:`Hình thang cân ABCD (AB // CD) có hai đường chéo AC và BD cắt nhau tại O. Biết OA = ${a} cm, OC = ${c} cm. Tính BD.`,a:r+' cm',n:r,fm:z=>so(z)+' cm',sp:(()=>{const sc=6.4/c,A0=a*sc,C0=6.4,hh=2.6,e0=(C0-A0)/2,t0=a/(a+c);return H11({A:[e0,hh],B:[e0+A0,hh],C:[C0,0],D:[0,0],O:[e0+(C0-e0)*t0,hh*(1-t0)]},['s~AB','s~BC','s~CD','s~DA','p~AB~1','p~DC~1','k~AD~1','k~BC~1','s~AC','s~BD','c~OA = '+a+' cm, OC = '+c+' cm, BD = ?'])})(),
    g:`Hình thang cân có AC = BD và ΔACD = ΔBDC nên OC = OD, kéo theo OA = OB.\nBD = OB + OD = OA + OC = ${a} + ${c} = ${r} (cm).`}}],
  [3,()=>{const a=R(3,10),d2=R(1,5),c=a+2*d2,h=Math.max(1.6,d2*1.3),t=R(0,1),r=t?d2:a+d2;
   return {q:`Hình thang cân ABCD (AB // CD) có AB = ${a} cm, CD = ${c} cm. Kẻ đường cao AH (H thuộc CD). Tính độ dài ${t?'DH':'HC'}.`,a:r+' cm',n:r,fm:z=>so(z)+' cm',sp:TCANL(a,c,h,['d~AH','v~AHC','l~AB~'+a+' cm','l~DC~'+c+' cm~~32',t?'l~DH~?':'l~HC~?'],{H:1}),
    g:`Kẻ thêm đường cao BK (K thuộc CD). Hai tam giác vuông ADH và BCK bằng nhau nên DH = CK.\nHK = AB = ${a} cm ⇒ DH = (CD – AB) : 2 = (${c} – ${a}) : 2 = ${d2} (cm).${t?'':`\nHC = CD – DH = ${c} – ${d2} = ${a+d2} (cm).`}`}}],
  [2,()=>{const a=R(3,9),d2=R(1,4),c=a+2*d2,ad=d2+R(1,5),P0=a+c+2*ad,h=Math.sqrt(ad*ad-d2*d2);
   if(R(0,1))return {q:`Hình thang cân ABCD (AB // CD) có AB = ${a} cm, CD = ${c} cm, cạnh bên AD = ${ad} cm. Tính chu vi hình thang.`,a:P0+' cm',n:P0,fm:z=>so(z)+' cm',sp:TCANL(a,c,h,['l~AB~'+a+' cm','l~DC~'+c+' cm','l~AD~'+ad+' cm']),
    g:`Hình thang cân có hai cạnh bên bằng nhau: BC = AD = ${ad} cm.\nChu vi = AB + BC + CD + DA = ${a} + ${ad} + ${c} + ${ad} = ${P0} (cm).`};
   return {q:`Hình thang cân ABCD (AB // CD) có chu vi ${P0} cm, AB = ${a} cm, CD = ${c} cm. Tính độ dài cạnh bên AD.`,a:ad+' cm',n:ad,fm:z=>so(z)+' cm',sp:TCANL(a,c,h,['l~AB~'+a+' cm','l~DC~'+c+' cm','l~AD~?']),
    g:`Hình thang cân có AD = BC.\nAD + BC = ${P0} – ${a} – ${c} = ${P0-a-c} (cm)\n⇒ AD = ${P0-a-c} : 2 = ${ad} (cm).`}}],
  [2,()=>{const t=2*R(10,45),D=(180-t)/2,A=180-D,hA=R(0,1);
   return {q:`Hình thang cân ABCD (AB // CD) có ${GOC}A – ${GOC}D = ${t}°. Tính ${GOC}${hA?'A':'D'}.`,a:(hA?A:D)+'°',n:hA?A:D,fm:z=>z+'°',sp:TCAN(D,[GA.A+'?',GA.D+(hA?'':'?')]),
    g:`AB // CD nên ${GOC}A + ${GOC}D = 180°; lại có ${GOC}A – ${GOC}D = ${t}°.\n${GOC}D = (180° – ${t}°) : 2 = ${D}°; ${GOC}A = 180° – ${D}° = ${A}°.\nVậy ${GOC}${hA?'A':'D'} = ${hA?A:D}°.`}}],
  [2,()=>{const [m,n]=P([[2,1],[3,1],[3,2],[4,1],[5,1],[5,4],[7,2],[7,3],[7,5],[2,3],[1,2],[1,3]]),u=180/(m+n),D=n*u,A=m*u,hA=R(0,1);
   return {q:`Hình thang cân ABCD (AB // CD) có ${GOC}A : ${GOC}D = ${m} : ${n}. Tính ${GOC}${hA?'B':'C'}.`,a:(hA?A:D)+'°',n:hA?A:D,fm:z=>z+'°',sp:TCAN(D,[hA?GA.B+'?':GA.C+'?']),
    g:`AB // CD nên ${GOC}A + ${GOC}D = 180°. Mà ${GOC}A : ${GOC}D = ${m} : ${n} nên mỗi phần là 180° : ${m+n} = ${u}°.\n${GOC}A = ${A}°, ${GOC}D = ${D}°.\nHình thang cân: ${GOC}B = ${GOC}A = ${A}°, ${GOC}C = ${GOC}D = ${D}°.\nVậy ${GOC}${hA?'B':'C'} = ${hA?A:D}°.`}}],
  [2,()=>{let a,c,h;for(let i=0;i<20;i++){a=R(2,10);c=a+2*R(1,5);h=R(2,8);if((a+c)*h%2===0)break}const S=(a+c)*h/2;
   return {q:`Hình thang cân ABCD (AB // CD) có AB = ${a} cm, CD = ${c} cm, đường cao AH = ${h} cm. Tính diện tích hình thang.`,a:so(S)+' cm²',n:S,fm:z=>so(z)+' cm²',sp:TCANL(a,c,Math.max(1.6,h*0.8),['d~AH','v~AHC','l~AB~'+a+' cm','l~DC~'+c+' cm~~32','l~AH~'+h+' cm~-1'],{H:1}),
    g:`S = (AB + CD) · AH : 2 = (${a} + ${c}) · ${h} : 2 = ${so(S)} (cm²).`}}],
  [2,()=>{const a=R(2,9),d2=R(1,5),c=a+2*d2;
   return {q:`Hình thang cân ABCD (AB // CD) có AB = ${a} cm, CD = ${c} cm, ${GOC}D = 45°. Kẻ đường cao AH (H thuộc CD). Tính AH.`,a:d2+' cm',n:d2,fm:z=>so(z)+' cm',sp:TCANL(a,c,d2,['d~AH','v~AHC','l~AB~'+a+' cm','l~DC~'+c+' cm~~32','g~ADC~1~45°','l~AH~?~-1'],{H:1}),
    g:`DH = (CD – AB) : 2 = (${c} – ${a}) : 2 = ${d2} (cm).\nTam giác ADH vuông tại H có ${GOC}D = 45° nên vuông cân ⇒ AH = DH = ${d2} cm.`}}]
 ],true);

 /* =============== Bài 16 – t8_trungbinhtg (luôn có hình) =============== */
 const TBA=()=>[R(8,42)/10,R(30,45)/10];
 const TB=(ex,o)=>{o=o||{};const A=o.A||TBA(),B=[0,0],C=[6,0],M=[A[0]/2,A[1]/2],N=[(A[0]+6)/2,A[1]/2];const pts={A,B,C,M,N};if(o.P)pts.P=[3,0];
  return H11(pts,['s~AB','s~BC','s~CA','s~MN',o.P?'s~MP':'',o.P?'s~NP':''].concat(ex))};
 const KMN=['k~AM~1','k~MB~1','k~AN~2','k~NC~2'];
 VA('8','t8_trungbinhtg',.12,[
  [3,()=>{const t=R(0,1),x=R(5,30);
   if(t)return {q:`Tam giác ABC có M, N lần lượt là trung điểm của AB và AC. Biết BC = ${x} cm. Tính MN.`,a:so(x/2)+' cm',n:x/2,fm:z=>so(z)+' cm',sp:TB(KMN.concat(['l~BC~'+x+' cm','l~MN~?~-1'])),g:`MN là đường trung bình của tam giác ABC nên MN // BC và MN = BC : 2.\nMN = ${x} : 2 = ${so(x/2)} (cm).`};
   const y=R(5,30)/2;return {q:`Cho tam giác ABC, M là trung điểm AB, N là trung điểm AC, MN = ${so(y)} cm. Tính BC.`,a:so(2*y)+' cm',n:2*y,fm:z=>so(z)+' cm',sp:TB(KMN.concat(['l~BC~?','l~MN~'+so(y)+' cm~-1'])),g:`MN là đường trung bình của tam giác ABC nên MN = BC : 2.\nBC = 2 · MN = 2 · ${so(y)} = ${so(2*y)} (cm).`}}],
  [2,()=>{const x=R(2,9),a=R(1,6),b=P([3,4,5]),c=2*(x+a)-b*x;if(c===0)return null;const bc=`${b}x ${dau(c)} ${Math.abs(c)}`;
   return {q:`Tam giác ABC có MN là đường trung bình (M ∈ AB, N ∈ AC). Biết MN = x + ${a} (cm) và BC = ${bc} (cm). Tìm x.`,a:'x = '+x,n:x,fm:z=>'x = '+so(z),sp:TB(KMN.concat(['l~BC~'+bc,'l~MN~x + '+a+'~-1'])),
    g:`MN là đường trung bình nên BC = 2MN.\n${bc} = 2(x + ${a}) ⇒ ${bc} = 2x + ${2*a}\n⇒ ${LN(b-2,'x')} = ${so(2*a-c)}${b-2>1?' ⇒ x = '+x:''}`}}],
  [2,()=>{let a,b,c;for(let i=0;i<30;i++){a=R(4,16);b=R(4,16);c=R(4,16);if(tgDep(a,b,c))break}if(!tgDep(a,b,c))return null;const p=(a+b+c)/2;
   const t=R(0,1);return {q:t?`Tam giác ABC có AB = ${c} cm, AC = ${b} cm, BC = ${a} cm. Gọi M, N lần lượt là trung điểm của AB, AC. Tính chu vi tam giác AMN.`:`Tam giác ABC có AB = ${c} cm, AC = ${b} cm, BC = ${a} cm. Gọi M, N, P lần lượt là trung điểm của AB, AC, BC. Tính chu vi tam giác MNP.`,
    a:so(p)+' cm',n:p,fm:z=>so(z)+' cm',sp:t?TB(KMN,{A:triS(a,b,c).A.map(v=>v*6/a)}):TB(KMN.concat(['k~BP~3','k~PC~3']),{A:triS(a,b,c).A.map(v=>v*6/a),P:1}),
    g:t?`AM = AB : 2 = ${so(c/2)} cm; AN = AC : 2 = ${so(b/2)} cm; MN = BC : 2 = ${so(a/2)} cm (đường trung bình).\nChu vi AMN = ${so(c/2)} + ${so(b/2)} + ${so(a/2)} = ${so(p)} (cm).`:`MN, NP, MP là các đường trung bình: MN = BC : 2, NP = AB : 2, MP = AC : 2.\nChu vi MNP = (AB + AC + BC) : 2 = (${c} + ${b} + ${a}) : 2 = ${so(p)} (cm).`}}],
  [2,()=>{const d=R(15,90),ob=P(['hồ nước','ao','đầm lầy','toà nhà']);
   return {q:`Để đo khoảng cách giữa hai điểm B và C bị ngăn cách bởi một ${ob}, người ta chọn điểm A rồi xác định trung điểm M của AB và trung điểm N của AC, đo được MN = ${d} m. Tính khoảng cách BC.`,a:2*d+' m',n:2*d,fm:z=>so(z)+' m',sp:TB(KMN.concat(['l~MN~'+d+' m~-1','l~BC~?'])),
    g:`MN là đường trung bình của tam giác ABC nên MN = BC : 2.\nBC = 2 · ${d} = ${2*d} (m).`}}],
  [2,()=>{const x=R(45,80),t=R(0,1),A=TBA(),r=t?x:180-x;
   return {q:`Tam giác ABC có ${GOC}B = ${x}°. Gọi M, N lần lượt là trung điểm của AB, AC. Tính ${GOC}${t?'AMN':'BMN'}.`,a:r+'°',n:r,fm:z=>z+'°',sp:TB(KMN.concat(['g~ABC~1~'+x+'°',t?'g~AMN~1~?':'g~NMB~2~?']),{A:[R(25,35)/10,R(38,45)/10]}),
    g:`MN là đường trung bình của tam giác ABC nên MN // BC.\n${GOC}AMN = ${GOC}B = ${x}° (hai góc đồng vị).${t?'':`\n${GOC}BMN = 180° – ${GOC}AMN = 180° – ${x}° = ${r}° (hai góc kề bù).`}`}}],
  [2,()=>{const n=R(3,15),t=R(0,1);
   return {q:`Tam giác ABC có AC = ${2*n} cm, M là trung điểm của AB. Đường thẳng qua M song song với BC cắt AC tại N. Tính ${t?'AN':'NC'}.`,a:n+' cm',n:n,fm:z=>so(z)+' cm',sp:TB(['k~AM~1','k~MB~1','p~MN~1','p~BC~1',t?'l~AN~?~-1':'l~NC~?~-1','c~AC = '+2*n+' cm']),
    g:`Đường thẳng đi qua trung điểm một cạnh của tam giác và song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba.\nDo đó N là trung điểm AC ⇒ ${t?'AN':'NC'} = ${2*n} : 2 = ${n} (cm).`}}],
  [2,()=>{const t0=R(3,15),s=3*t0,h=R(0,1);
   return {q:`MN là đường trung bình ứng với cạnh BC của tam giác ABC. Biết MN + BC = ${s} cm. Tính ${h?'MN':'BC'}.`,a:(h?t0:2*t0)+' cm',n:h?t0:2*t0,fm:z=>so(z)+' cm',sp:TB(KMN.concat([h?'l~MN~?~-1':'l~BC~?'])),
    g:`MN = BC : 2 nên BC = 2MN ⇒ MN + 2MN = ${s} ⇒ 3MN = ${s} ⇒ MN = ${t0} cm, BC = ${2*t0} cm.\nVậy ${h?'MN':'BC'} = ${h?t0:2*t0} cm.`}}]
 ],true);

 /* =============== Bài 17 – t8_phangiactg (luôn có hình) =============== */
 const PGD=()=>{for(let i=0;i<60;i++){const p=R(1,5),q=R(1,5);if(p===q||gcd(p,q)>1)continue;const k=R(1,5),m=R(1,4);const ab=k*p,ac=k*q,bc=m*(p+q);if(tgDep(ab,ac,bc)&&ab<=20&&ac<=20)return {ab,ac,bc,db:m*p,dc:m*q,p,q}}return null};
 const PGH=(d,L)=>{const T=triS(d.bc,d.ac,d.ab);if(!(T.A[1]>0))return '';const sc=6/d.bc,pts={A:T.A.map(v=>v*sc),B:[0,0],C:[6,0],D:[d.db*sc,0]};
  const cA=Math.acos((d.ab*d.ab+d.ac*d.ac-d.bc*d.bc)/(2*d.ab*d.ac))*180/Math.PI,rr=cA<40?55:(cA<75?45:32);
  return H11(pts,['s~AB','s~BC','s~CA','s~AD','g~BAD~1~~t~'+rr,'g~DAC~1~~t~'+rr].concat(L))};
 VA('8','t8_phangiactg',.12,[
  [2,()=>{const d=PGD();if(!d)return null;return {q:`Tam giác ABC có AD là đường phân giác của góc A (D ∈ BC). Biết AB = ${d.ab} cm, AC = ${d.ac} cm, DC = ${d.dc} cm. Tính DB.`,a:d.db+' cm',n:d.db,fm:z=>so(z)+' cm',sp:PGH(d,['l~AB~'+d.ab+' cm','l~AC~'+d.ac+' cm','l~BD~?~~30','l~DC~'+d.dc+' cm~~30']),
   g:`Theo tính chất đường phân giác: DB/DC = AB/AC.\nDB = DC · AB : AC = ${d.dc} · ${d.ab} : ${d.ac} = ${d.db} (cm).`}}],
  [2,()=>{const d=PGD();if(!d)return null;const t=R(0,1),r=t?d.db:d.dc;return {q:`Tam giác ABC có AB = ${d.ab} cm, AC = ${d.ac} cm, BC = ${d.bc} cm. Đường phân giác của góc A cắt BC tại D. Tính ${t?'DB':'DC'}.`,a:r+' cm',n:r,fm:z=>so(z)+' cm',sp:PGH(d,['l~AB~'+d.ab+' cm','l~AC~'+d.ac+' cm',t?'l~BD~?~~22':'l~DC~?~~22','c~BC = '+d.bc+' cm']),
   g:`Theo tính chất đường phân giác: DB/DC = AB/AC = ${d.ab}/${d.ac} ⇒ DB/${d.ab} = DC/${d.ac} = (DB + DC)/(${d.ab} + ${d.ac}) = ${d.bc}/${d.ab+d.ac}.\nDB = ${d.bc} · ${d.ab} : ${d.ab+d.ac} = ${d.db} (cm); DC = ${d.bc} – ${d.db} = ${d.dc} (cm).\nVậy ${t?'DB':'DC'} = ${r} cm.`}}],
  [2,()=>{const d=PGD();if(!d)return null;const t=R(0,1),r=t?d.ac:d.ab;return {q:`Tam giác ABC có AD là phân giác của góc A (D ∈ BC). Biết ${t?'AB = '+d.ab:'AC = '+d.ac} cm, DB = ${d.db} cm, DC = ${d.dc} cm. Tính ${t?'AC':'AB'}.`,a:r+' cm',n:r,fm:z=>so(z)+' cm',sp:PGH(d,[t?'l~AB~'+d.ab+' cm':'l~AB~?',t?'l~AC~?':'l~AC~'+d.ac+' cm','l~BD~'+d.db+' cm~~30','l~DC~'+d.dc+' cm~~30']),
   g:`Theo tính chất đường phân giác: AB/AC = DB/DC = ${d.db}/${d.dc}.\n${t?`AC = AB · DC : DB = ${d.ab} · ${d.dc} : ${d.db} = ${d.ac} (cm).`:`AB = AC · DB : DC = ${d.ac} · ${d.db} : ${d.dc} = ${d.ab} (cm).`}`}}],
  [2,()=>{const d=PGD();if(!d)return null;const r=frs(d.ab,d.ac),w=[frs(d.ac,d.ab),frs(d.ab,d.ab+d.ac),frs(d.ac,d.ab+d.ac),frs(d.ab+1,d.ac),frs(d.ab,d.ac+1)];
   return {q:`Tam giác ABC có AB = ${d.ab} cm, AC = ${d.ac} cm. Tia phân giác của góc A cắt BC tại D. Tính tỉ số DB/DC.`,a:r,opts:U(r,SH(w)),sp:PGH(d,['l~AB~'+d.ab+' cm','l~AC~'+d.ac+' cm']),
    g:`Theo tính chất đường phân giác của tam giác: DB/DC = AB/AC = ${d.ab}/${d.ac} = ${r}.`}}],
  [2,()=>{const d=PGD();if(!d)return null;const t=R(0,1),r=t?d.ab:d.ac,S=d.ab+d.ac;return {q:`Tam giác ABC có AD là phân giác của góc A (D ∈ BC), DB = ${d.db} cm, DC = ${d.dc} cm và AB + AC = ${S} cm. Tính ${t?'AB':'AC'}.`,a:r+' cm',n:r,fm:z=>so(z)+' cm',sp:PGH(d,[t?'l~AB~?':'l~AC~?','l~BD~'+d.db+' cm~~30','l~DC~'+d.dc+' cm~~30']),
   g:`AB/AC = DB/DC = ${d.db}/${d.dc} ⇒ AB/${d.db} = AC/${d.dc} = (AB + AC)/(${d.db} + ${d.dc}) = ${S}/${d.db+d.dc}.\nAB = ${S} · ${d.db} : ${d.db+d.dc} = ${d.ab} (cm); AC = ${S} – ${d.ab} = ${d.ac} (cm).\nVậy ${t?'AB':'AC'} = ${r} cm.`}}]
 ],true);

 /* =============== Bài 20 – t8_phantichdl (luôn có hình: biểu đồ cột, đoạn thẳng, hình quạt tròn) =============== */
 const NGU=[['Số học sinh',['Bóng đá','Cầu lông','Bóng rổ','Bơi lội','Cờ vua','Đá cầu'],'Môn thể thao','môn thể thao yêu thích'],['Số học sinh',['Cam','Xoài','Táo','Chuối','Nho'],'Loại quả','loại quả yêu thích'],
  ['Số học sinh',['Đi bộ','Xe đạp','Xe buýt','Xe máy'],'Phương tiện','phương tiện đến trường'],['Số học sinh',['Đọc sách','Âm nhạc','Hội họa','Thể thao','Tin học'],'Câu lạc bộ','câu lạc bộ đăng kí tham gia']];
 const chia=(T,k,mn)=>{for(let i=0;i<50;i++){const c=[...Array(k-1)].map(()=>R(mn,T-mn*(k-1)));let s=0;const v=[];let ok=true;const cuts=SH([...Array(T-1)].map((_,j)=>j+1)).slice(0,k-1).sort((x,y)=>x-y);let prev=0;for(const x of cuts.concat([T])){if(x-prev<mn){ok=false;break}v.push(x-prev);prev=x}if(ok&&new Set(v).size===k)return v}return null};
 VA('8','t8_phantichdl',.12,[
  [5,()=>{const [yt,LB,xt,ct]=P(NGU),k=R(4,Math.min(5,LB.length)),L=SH(LB).slice(0,k),T=P([20,25,40,50,100]),v=chia(T,k,2);if(!v)return null;
   const lop0=P(['8A','8B','8C','8D','8E']),lop=T>=50?'khối 8 của một trường':'lớp '+lop0,sp='bdcot:'+yt+':'+yt+':'+L.map((l,i)=>l+'='+v[i]).join(',')+':'+xt,de=`Biểu đồ cột cho biết ${ct} của học sinh ${lop} (mỗi bạn chọn một). `,t=R(0,4);
   const mx=Math.max(...v),mi=v.indexOf(mx);
   if(t===0)return {q:de+`${P(['Lựa chọn','Mục'])} nào được nhiều bạn chọn nhất?`,a:L[mi],opts:U(L[mi],SH(L)),sp,g:`Cột cao nhất là ${L[mi]} (${mx} bạn).\nVậy ${L[mi]} được chọn nhiều nhất.`};
   if(t===1)return {q:de+`${T>=50?'Khối 8':'Lớp '+lop0} có bao nhiêu học sinh?`,a:String(T),n:T,sp,g:`Cộng số liệu các cột: ${v.join(' + ')} = ${T}.\n${T>=50?'Khối 8':'Lớp '+lop0} có ${T} học sinh.`};
   if(t===2){const [i,j]=SH([...Array(k).keys()]);const d=Math.abs(v[i]-v[j]),[a,b]=v[i]>v[j]?[i,j]:[j,i];return {q:de+`Số bạn chọn ${L[a]} nhiều hơn số bạn chọn ${L[b]} là bao nhiêu?`,a:String(d),n:d,sp,g:`${L[a]}: ${v[a]} bạn; ${L[b]}: ${v[b]} bạn.\n${v[a]} – ${v[b]} = ${d} (bạn).`}}
   const i=R(0,k-1),pc=v[i]*100/T;if(t===3)return {q:de+`Số bạn chọn ${L[i]} chiếm bao nhiêu phần trăm tổng số học sinh?`,a:so(pc)+'%',n:pc,fm:z=>so(z)+'%',sp,g:`Tổng số: ${v.join(' + ')} = ${T} (học sinh).\nTỉ lệ chọn ${L[i]}: ${v[i]} : ${T} · 100% = ${so(pc)}%.`};
   const j=(i+R(1,k-1))%k,m2=v[i]+v[j];return {q:de+`Có tất cả bao nhiêu bạn chọn ${L[i]} hoặc ${L[j]}?`,a:String(m2),n:m2,sp,g:`${L[i]}: ${v[i]} bạn; ${L[j]}: ${v[j]} bạn.\n${v[i]} + ${v[j]} = ${m2} (bạn).`}}],
  [4,()=>{const C=P([['nhiệt độ trung bình (°C) của một thành phố',18,34,'°C','nhiệt độ'],['doanh thu (triệu đồng) của một cửa hàng',20,90,'triệu đồng','doanh thu'],['số lượng xe đạp (chiếc) một cửa hàng bán được',10,60,'chiếc','số xe bán được']]);
   const k=R(5,6),s0=R(1,7);let v;for(let i=0;i<40;i++){v=[...Array(k)].map(()=>R(C[1],C[2]));const dif=v.slice(1).map((x,j)=>x-v[j]);const mx=Math.max(...v),md=Math.max(...dif);if(v.filter(x=>x===mx).length===1&&dif.filter(x=>x===md).length===1&&md>0)break;v=null}if(!v)return null;
   const th=v.map((_,i)=>s0+i),sp='bdduong:'+th.map((t,i)=>'T'+t+'='+v[i]).join(',')+':'+C[3],de=`Biểu đồ đoạn thẳng biểu diễn ${C[0]} từ tháng ${s0} đến tháng ${s0+k-1} (T${s0} là tháng ${s0}). `,t=R(0,3);
   const mx=Math.max(...v),mn=Math.min(...v),im=v.indexOf(mx);
   if(t===0){const r='Tháng '+th[im];return {q:de+`Tháng nào có ${C[4]} cao nhất?`,a:r,opts:U(r,SH(th.map(x=>'Tháng '+x))),sp,g:`Điểm cao nhất của đường biểu diễn ứng với tháng ${th[im]} (${mx} ${C[3]}).`}}
   if(t===1){const d=mx-mn;return {q:de+`${C[4][0].toUpperCase()+C[4].slice(1)} cao nhất hơn ${C[4]} thấp nhất bao nhiêu ${C[3]}?`,a:d+' '+C[3],n:d,fm:z=>so(z)+' '+C[3],sp,g:`Cao nhất: ${mx} ${C[3]}; thấp nhất: ${mn} ${C[3]}.\n${mx} – ${mn} = ${d} (${C[3]}).`}}
   if(t===2){const dif=v.slice(1).map((x,j)=>x-v[j]),md=Math.max(...dif),j=dif.indexOf(md),r=`Từ tháng ${th[j]} đến tháng ${th[j+1]}`;
    return {q:de+`${C[4][0].toUpperCase()+C[4].slice(1)} tăng nhiều nhất trong khoảng hai tháng liên tiếp nào?`,a:r,opts:U(r,SH(dif.map((_,i)=>`Từ tháng ${th[i]} đến tháng ${th[i+1]}`))),sp,g:`Mức thay đổi giữa hai tháng liên tiếp: ${dif.map((d,i)=>`T${th[i]}→T${th[i+1]}: ${d>0?'+':''}${so(d)}`).join('; ')}.\nTăng nhiều nhất: ${r.toLowerCase()} (tăng ${md} ${C[3]}).`}}
   const S=v.reduce((a,b)=>a+b,0),r=(S-S%k);v[k-1]-=S%k;const sp2='bdduong:'+th.map((t,i)=>'T'+t+'='+v[i]).join(',')+':'+C[3],tb=r/k;if(v[k-1]<1)return null;
   return {q:de+`Tính trung bình ${C[4]} mỗi tháng trong ${k} tháng đó.`,a:so(tb)+' '+C[3],n:tb,fm:z=>so(z)+' '+C[3],sp:sp2,g:`Tổng: ${v.join(' + ')} = ${r} (${C[3]}).\nTrung bình: ${r} : ${k} = ${so(tb)} (${C[3]}).`}}],
  [4,()=>{const [,LB,,ct]=P(NGU),k=R(3,4),L=SH(LB).slice(0,k),pc=chia(20,k,1);if(!pc)return null;const p=pc.map(x=>x*5),N=20*R(2,10),i=R(0,k-1),c=N*p[i]/100,t=R(0,2);
   const sp='bdtron:'+L.map((l,j)=>l+'='+p[j]).join(','),de=`Biểu đồ hình quạt tròn cho biết tỉ lệ phần trăm ${ct} của ${N} học sinh khối 8 (mỗi bạn chọn một). `;
   if(t===0)return {q:de+`Có bao nhiêu học sinh chọn ${L[i]}?`,a:String(c),n:c,sp,g:`${L[i]} chiếm ${p[i]}%.\nSố học sinh: ${N} · ${p[i]} : 100 = ${c} (học sinh).`};
   if(t===1){const j=(i+R(1,k-1))%k,cj=N*p[j]/100,d=Math.abs(c-cj),[a,b]=c>=cj?[i,j]:[j,i];if(!d)return null;return {q:de+`Số học sinh chọn ${L[a]} nhiều hơn số học sinh chọn ${L[b]} bao nhiêu bạn?`,a:String(d),n:d,sp,g:`Chênh lệch tỉ lệ: ${Math.max(p[i],p[j])}% – ${Math.min(p[i],p[j])}% = ${Math.abs(p[i]-p[j])}%.\nSố học sinh: ${N} · ${Math.abs(p[i]-p[j])} : 100 = ${d} (bạn).`}}
   const mx=Math.max(...p);if(p.filter(x=>x===mx).length>1)return null;const r=L[p.indexOf(mx)];return {q:de+`Lựa chọn nào chiếm tỉ lệ cao nhất và có bao nhiêu bạn chọn?`,a:`${r}, ${N*mx/100} bạn`,opts:U(`${r}, ${N*mx/100} bạn`,SH([`${r}, ${mx} bạn`,`${r}, ${N*mx/100+10} bạn`,`${r}, ${N-N*mx/100} bạn`,...L.filter(x=>x!==r).map(x=>`${x}, ${N*p[L.indexOf(x)]/100} bạn`),...L.filter(x=>x!==r).map(x=>`${x}, ${N*mx/100} bạn`)]).filter(z=>z!==`${r}, ${N*mx/100} bạn`)),sp,g:`Hình quạt lớn nhất: ${r} (${mx}%).\nSố bạn: ${N} · ${mx} : 100 = ${N*mx/100}.`}}]
 ],true);

 /* =============== Bài 21 – t8_phanthuc: phân thức, điều kiện xác định, giá trị =============== */
 const XL=(a)=>a===0?'x':`x ${dau(a)} ${Math.abs(a)}`; /* x + a */
 const TU=()=>P(['5','3','1','2x','(x + 1)','x²','(3x – 1)','(x – 2)','4']);
 VA('8','t8_phanthuc',.12,[
  [3,()=>{const t=R(0,3);
   if(t===0){let a=R(1,6)*P([1,-1]),b=R(2,5);if(gcd(a,b)>1&&R(0,1))a=a+1||2;const r='x ≠ '+frs(-a,b);return {q:`Tìm điều kiện xác định của phân thức ${TU()}/(${b}x ${dau(a)} ${Math.abs(a)}).`,a:r,opts:U(r,SH(['x ≠ '+frs(a,b),'x ≠ '+frs(-b,a),'x ≠ '+frs(b,a),'x = '+frs(-a,b),'x ≠ '+so(-a),'x ≠ 0'])),g:`Phân thức xác định khi ${b}x ${dau(a)} ${Math.abs(a)} ≠ 0 ⇔ x ≠ ${frs(-a,b)}.`}}
   if(t===1){const a=R(1,7),b=R(1,7);if(a===b)return null;const r=`x ≠ ${a} và x ≠ ${so(-b)}`;return {q:`Tìm điều kiện xác định của phân thức ${TU()}/[(x – ${a})(x + ${b})].`,a:r,opts:U(r,SH([`x ≠ ${so(-a)} và x ≠ ${b}`,`x ≠ ${a}`,`x ≠ ${so(-b)}`,`x = ${a} hoặc x = ${so(-b)}`])),g:`Phân thức xác định khi (x – ${a})(x + ${b}) ≠ 0 ⇔ x – ${a} ≠ 0 và x + ${b} ≠ 0 ⇔ x ≠ ${a} và x ≠ ${so(-b)}.`}}
   if(t===2){const a=R(1,9),r=`x ≠ ${a} và x ≠ ${so(-a)}`;return {q:`Tìm điều kiện xác định của phân thức ${TU()}/(x² – ${a*a}).`,a:r,opts:U(r,SH([`x ≠ ${a}`,`x ≠ ${so(-a)}`,a>1?`x ≠ ${a*a}`:null,a>1?`x ≠ ${a*a} và x ≠ ${so(-a*a)}`:null,`x = ${a} hoặc x = ${so(-a)}`,'Mọi số thực x'])),g:`x² – ${a*a} = (x – ${a})(x + ${a}) ≠ 0 ⇔ x ≠ ${a} và x ≠ ${so(-a)}.`}}
   const a=R(1,9),r='Mọi số thực x';return {q:`Tìm điều kiện xác định của phân thức ${TU()}/(x² + ${a}).`,a:r,opts:U(r,SH([`x ≠ ${so(-a)}`,`x ≠ ${a}`,`x ≠ 0`])),g:`Với mọi x: x² ≥ 0 nên x² + ${a} ≥ ${a} > 0, mẫu luôn khác 0.\nPhân thức xác định với mọi số thực x.`}}],
  [3,()=>{const p=R(-6,6),q=R(-5,5),t=R(-6,8);if(t===q||t+p===0||t===0||p===-q)return null;const r=frs(t+p,t-q),num=t+p,den=t-q,pa=z=>z<0?'('+so(z)+')':so(z),rr=frs(num,den)===num+'/'+den?'':' = '+r;
   const w=[t-q!==0?frs(t-p,t-q):null,t+q!==0?frs(t+p,t+q):null,frs(t-q,t+p),frs(num+1,den),so(num),so(den),frs(-num,den)].filter(x=>x&&x!==r);
   return {q:`Tính giá trị của phân thức ${p?'('+XL(p)+')':'x'}/${q?'('+XL(-q)+')':'x'} tại x = ${so(t)}.`,a:r,opts:U(r,SH(w)),g:`Tại x = ${so(t)}, mẫu ${q?`${so(t)} ${dau(-q)} ${Math.abs(q)} = ${so(den)}`:so(den)} ≠ 0 nên phân thức xác định.\nGiá trị: ${p?`(${so(t)} ${dau(p)} ${Math.abs(p)})`:pa(t)}/${q?pa(den):pa(t)} = ${so(num)}/${pa(den)}${rr}`}}],
  [2,()=>{const a=R(1,9),t=R(0,1);
   if(t){const b=R(1,9)*P([1,-1]);if(b===-a)return null;const r='x = '+a;return {q:`Tìm x để phân thức (x – ${a})/(${XL(b)}) có giá trị bằng 0.`,a:r,opts:U(r,SH(['x = '+so(-a),'x = '+so(-b),'x = 0',`x = ${a} hoặc x = ${so(-b)}`])),g:`Phân thức bằng 0 khi tử bằng 0 và mẫu khác 0.\nx – ${a} = 0 ⇔ x = ${a}; khi đó mẫu ${a} ${dau(b)} ${Math.abs(b)} = ${so(a+b)} ≠ 0.\nVậy x = ${a}.`}}
   const r='x = '+a;return {q:`Tìm x để phân thức (x² – ${a*a})/(x + ${a}) có giá trị bằng 0.`,a:r,opts:U(r,SH(['x = '+so(-a),`x = ${a} hoặc x = ${so(-a)}`,'Không có giá trị nào của x','x = '+a*a])),g:`Điều kiện xác định: x ≠ ${so(-a)}.\nx² – ${a*a} = 0 ⇔ x = ${a} hoặc x = ${so(-a)}; loại x = ${so(-a)} (mẫu bằng 0).\nVậy x = ${a}.`}}],
  [2,()=>{const a=R(1,9),t=R(0,3);let A,B,ok,gi;
   if(t===0){A=`(x² – ${a*a})/(x – ${a})`;ok=R(0,1);B=ok?`(x + ${a})/1`:`(x – ${a})/1`;gi=`(x² – ${a*a}) · 1 = x² – ${a*a}; (x – ${a})·(${ok?'x + '+a:'x – '+a}) = ${ok?'x² – '+a*a:PL([[1,'x²'],[-2*a,'x'],[a*a,'']])}`}
   else if(t===1){A=`(x – ${a})/(x² – ${a*a})`;ok=R(0,1);B=ok?`1/(x + ${a})`:`1/(x – ${a})`;gi=`(x – ${a})·(${ok?'x + '+a:'x – '+a}) = ${ok?'x² – '+a*a:PL([[1,'x²'],[-2*a,'x'],[a*a,'']])}; (x² – ${a*a}) · 1 = x² – ${a*a}`}
   else if(t===2){const b=R(2,6);A=`${b}x/(${b}x²)`;ok=R(0,1);B=ok?'1/x':`${b}/x`;gi=`${b}x · x = ${b}x²; ${b}x² · ${ok?1:b} = ${ok?b:b*b}x²`}
   else{A=`(x + ${a})/(x – ${a})`;ok=0;B=`(x – ${a})/(x + ${a})`;gi=`(x + ${a})(x + ${a}) = ${PL([[1,'x²'],[2*a,'x'],[a*a,'']])}; (x – ${a})(x – ${a}) = ${PL([[1,'x²'],[-2*a,'x'],[a*a,'']])}`}
   return {q:`Hai phân thức ${A} và ${B} có bằng nhau không?`,a:ok?'Có':'Không',opts:CK.slice(),g:`Hai phân thức P/Q và M/N bằng nhau khi P·N = Q·M.\n${gi}.\n${ok?'Hai tích bằng nhau nên hai phân thức bằng nhau.':'Hai tích khác nhau nên hai phân thức không bằng nhau.'}`}}],
  [2,()=>{const a=R(1,9),s=P([1,-1]),r=PL([[1,'x²'],[2*s*a,'x'],[a*a,'']]);
   return {q:`Tìm đa thức A thỏa mãn (x ${dau(s)} ${a})/(x ${dau(-s)} ${a}) = A/(x² – ${a*a}).`,a:'A = '+r,opts:U('A = '+r,SH(['A = '+PL([[1,'x²'],[-2*s*a,'x'],[a*a,'']]),'A = '+PL([[1,'x²'],[-a*a,'']]),'A = '+PL([[1,'x²'],[a*a,'']]),'A = x '+dau(s)+' '+a])),
    g:`(x ${dau(s)} ${a})/(x ${dau(-s)} ${a}) = A/(x² – ${a*a}) ⇒ A·(x ${dau(-s)} ${a}) = (x ${dau(s)} ${a})(x² – ${a*a})\n⇒ A = (x ${dau(s)} ${a})(x² – ${a*a}) : (x ${dau(-s)} ${a}) = (x ${dau(s)} ${a})² = ${r}`}}]
 ],false,o=>{const m=String(o.q).match(/\(x ([+–]) (\d+)\)/);if(!m)return null;o.a=String(o.a).replace('-','–');const r=(m[1]==='+'?-1:1)*(+m[2]);return U(o.a,SH(['x ≠ '+so(-r),'x = '+so(r),'x ≠ 5','x ≠ 0']))});

 /* =============== Bài 30 – t8_thuanloi: kết quả có thể, kết quả thuận lợi (luôn có hình) =============== */
 const EVS=n=>[['là số chẵn',x=>x%2===0],['là số lẻ',x=>x%2===1],['chia hết cho 3',x=>x%3===0],['là số nguyên tố',isP],['chia hết cho 4',x=>x%4===0],['là ước của 12',x=>12%x===0],['là bội của 5',x=>x%5===0],
  ...[R(2,n-2)].map(k=>['lớn hơn '+k,x=>x>k]),...[R(3,n-1)].map(k=>['nhỏ hơn '+k,x=>x<k]),...[R(2,n-2)].map(k=>['không vượt quá '+k,x=>x<=k])];
 const listO=(f,n)=>{const L=[];for(let i=1;i<=n;i++)if(f(i))L.push(i);return L};
 const LS=a=>a.join('; ');
 VA('8','t8_thuanloi',.12,[
  [5,()=>{const n=R(5,12),ev=P(EVS(n)),L=listO(ev[1],n);if(!L.length||L.length===n)return null;const t=R(0,2),de=`Một hộp có ${n} tấm thẻ cùng loại, được đánh số từ 1 đến ${n}. Rút ngẫu nhiên một thẻ từ hộp. `,sp='b34_the:'+n;
   if(t===0)return {q:de+`Có bao nhiêu kết quả thuận lợi cho biến cố "Số ghi trên thẻ ${ev[0]}"?`,a:String(L.length),n:L.length,sp,g:`Các kết quả thuận lợi: ${LS(L)}.\nCó ${L.length} kết quả thuận lợi.`};
   if(t===1){const kh=listO(x=>!ev[1](x),n),w=[LS(L.slice(0,-1)),LS(L.concat(kh.slice(0,1)).sort((a,b)=>a-b)),LS(kh),LS(L.slice(1).concat(kh.slice(-1)).sort((a,b)=>a-b))].filter(x=>x);
    return {q:de+`Liệt kê các kết quả thuận lợi cho biến cố "Số ghi trên thẻ ${ev[0]}".`,a:LS(L),opts:U(LS(L),SH(w)),sp,g:`Xét các số từ 1 đến ${n}, chọn các số ${ev[0]}: ${LS(L)}.`}}
   return {q:de+`Có bao nhiêu kết quả có thể của phép thử này? Trong đó, có bao nhiêu kết quả thuận lợi cho biến cố "Số ghi trên thẻ ${ev[0]}"?`,a:`${n} kết quả có thể, ${L.length} kết quả thuận lợi`,opts:U(`${n} kết quả có thể, ${L.length} kết quả thuận lợi`,SH([`${L.length} kết quả có thể, ${n} kết quả thuận lợi`,`${n} kết quả có thể, ${n-L.length} kết quả thuận lợi`,`${n} kết quả có thể, ${L.length+1} kết quả thuận lợi`,`${n-1} kết quả có thể, ${L.length} kết quả thuận lợi`])),sp,g:`Có ${n} kết quả có thể: 1; 2; …; ${n}.\nKết quả thuận lợi: ${LS(L)} (${L.length} kết quả).`}}],
  [3,()=>{const ev=P(EVS(6).filter(e=>!/bội của 5|chia hết cho 4/.test(e[0]))),L=listO(ev[1],6);if(!L.length||L.length===6)return null;const t=R(0,1),sp='xs:xucxac:1,2,3,4,5,6',de=`Gieo một con xúc xắc cân đối và đồng chất. `;
   if(t)return {q:de+`Có bao nhiêu kết quả thuận lợi cho biến cố "Số chấm xuất hiện ${ev[0]}"?`,a:String(L.length),n:L.length,sp,g:`Các kết quả có thể: 1; 2; 3; 4; 5; 6 chấm.\nKết quả thuận lợi: ${LS(L)}.\nCó ${L.length} kết quả thuận lợi.`};
   const kh=listO(x=>!ev[1](x),6);return {q:de+`Những kết quả nào là thuận lợi cho biến cố "Số chấm xuất hiện ${ev[0]}"?`,a:LS(L.map(x=>'mặt '+x+' chấm')),opts:U(LS(L.map(x=>'mặt '+x+' chấm')),SH([LS(kh.map(x=>'mặt '+x+' chấm')),L.length>1?LS(L.slice(1).map(x=>'mặt '+x+' chấm')):null,LS(L.concat(kh.slice(0,1)).sort((a,b)=>a-b).map(x=>'mặt '+x+' chấm'))])),sp,g:`Trong các mặt 1; 2; 3; 4; 5; 6 chấm, các mặt có số chấm ${ev[0]}: ${LS(L)}.`}}],
  [3,()=>{const M=SH(['đỏ','xanh','vàng','trắng','đen','tím']).slice(0,R(2,3)),c=M.map(()=>R(1,6)),T=c.reduce((a,b)=>a+b,0),i=R(0,M.length-1),t=R(0,2),sp='xs:tui:'+M.map((m,j)=>m+'='+c[j]).join(','),
    de=`Một túi đựng ${M.map((m,j)=>c[j]+' viên bi '+m).join(', ')}; các viên bi có cùng kích thước và khối lượng. Lấy ngẫu nhiên một viên bi từ túi. `;
   if(t===0)return {q:de+`Có bao nhiêu kết quả thuận lợi cho biến cố "Lấy được viên bi màu ${M[i]}"?`,a:String(c[i]),n:c[i],sp,g:`Mỗi viên bi ${M[i]} lấy ra cho một kết quả thuận lợi.\nCó ${c[i]} kết quả thuận lợi.`};
   if(t===1)return {q:de+`Có bao nhiêu kết quả thuận lợi cho biến cố "Viên bi lấy ra không có màu ${M[i]}"?`,a:String(T-c[i]),n:T-c[i],sp,g:`Tổng số bi: ${c.join(' + ')} = ${T}.\nSố bi không có màu ${M[i]}: ${T} – ${c[i]} = ${T-c[i]}.\nCó ${T-c[i]} kết quả thuận lợi.`};
   return {q:de+`Có bao nhiêu kết quả có thể của phép thử?`,a:String(T),n:T,sp,g:`Mỗi viên bi lấy ra là một kết quả có thể.\nSố kết quả có thể: ${c.join(' + ')} = ${T}.`}}],
  [3,()=>{const n=R(6,10),ev=P(EVS(n)),L=listO(ev[1],n);if(!L.length||L.length===n)return null;const sp='xs:vong:'+[...Array(n)].map((_,i)=>i+1).join(',');
   return {q:`Một tấm bìa hình tròn được chia thành ${n} hình quạt bằng nhau, ghi các số 1; 2; …; ${n} và có mũi tên cố định ở tâm. Quay tấm bìa, khi dừng mũi tên chỉ vào một hình quạt. Có bao nhiêu kết quả thuận lợi cho biến cố "Mũi tên chỉ vào hình quạt ghi số ${ev[0]}"?`,a:String(L.length),n:L.length,sp,
    g:`Có ${n} kết quả có thể: 1; 2; …; ${n}.\nKết quả thuận lợi: ${LS(L)}.\nCó ${L.length} kết quả thuận lợi.`}}]
 ],true);

 /* =============== Bài 35 – t8_pytago (luôn có hình) =============== */
 const TRP=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[12,16,20],[20,21,29],[9,40,41],[15,20,25]];
 const RTH=(N,ab,ac,lab)=>{/* N[0] vuông, N[1] trên, N[2] phải */const pts={};pts[N[0]]=[0,0];pts[N[1]]=[0,ab];pts[N[2]]=[ac,0];
  return H11(pts,['s~'+N[0]+N[1],'s~'+N[1]+N[2],'s~'+N[2]+N[0],'v~'+N[1]+N[0]+N[2],lab[0]!=null?'l~'+N[0]+N[1]+'~'+lab[0]:'',lab[1]!=null?'l~'+N[0]+N[2]+'~'+lab[1]:'',lab[2]!=null?'l~'+N[1]+N[2]+'~'+lab[2]:''])};
 const sqf=n=>{for(let d=2;d*d<=n;d++)if(n%(d*d)===0)return false;return true};
 VA('8','t8_pytago',.12,[
  [4,()=>{const t=P(TRP),k=P([1,1,2,0.5]),[a,b,c]=t.map(x=>x*k),N=P(TEN3),h=R(0,2),[A,B,C]=N,ss=SH([0,1]),L1=[a,b][ss[0]],L2=[a,b][ss[1]];
   if(c>60)return null;const de=`Tam giác ${A}${B}${C} vuông tại ${A}`;
   if(h===0)return {q:`${de} có ${A}${B} = ${so(L1)} cm, ${A}${C} = ${so(L2)} cm. Tính ${B}${C}.`,a:so(c)+' cm',n:c,fm:z=>so(z)+' cm',sp:RTH(N,L1,L2,[so(L1)+' cm',so(L2)+' cm','?']),
    g:`Áp dụng định lí Pythagore cho tam giác ${A}${B}${C} vuông tại ${A}:\n${B}${C}² = ${A}${B}² + ${A}${C}² = ${so(L1*L1)} + ${so(L2*L2)} = ${so(c*c)}\n⇒ ${B}${C} = ${so(c)} cm.`};
   return {q:`${de} có ${B}${C} = ${so(c)} cm, ${A}${B} = ${so(L1)} cm. Tính ${A}${C}.`,a:so(L2)+' cm',n:L2,fm:z=>so(z)+' cm',sp:RTH(N,L1,L2,[so(L1)+' cm','?',so(c)+' cm']),
    g:`Áp dụng định lí Pythagore: ${B}${C}² = ${A}${B}² + ${A}${C}²\n⇒ ${A}${C}² = ${so(c*c)} – ${so(L1*L1)} = ${so(L2*L2)} ⇒ ${A}${C} = ${so(L2)} cm.`}}],
  [2,()=>{const N=P(TEN3),[A,B,C]=N;for(let i=0;i<30;i++){const a=R(1,7),b=R(1,7),s=a*a+b*b;if(sqf(s)){const r=`√${s} cm`;
    return {q:`Tam giác ${A}${B}${C} vuông tại ${A} có ${A}${B} = ${a} cm, ${A}${C} = ${b} cm. Tính độ dài cạnh ${B}${C}.`,a:r,opts:U(r,SH([`${a+b} cm`,...[Math.abs(a*a-b*b),s+1,s-1,a+b,a*b,s+2].filter(z=>z>1&&z!==s&&!Number.isInteger(Math.sqrt(z))).slice(0,2).map(z=>`√${z} cm`),`${s} cm`,`${so(s/2)} cm`])),sp:RTH(N,a,b,[a+' cm',b+' cm','?']),
     g:`${B}${C}² = ${A}${B}² + ${A}${C}² = ${a*a} + ${b*b} = ${s}\n⇒ ${B}${C} = √${s} cm.`}}}return null}],
  [3,()=>{const t=P(TRP),k=P([1,1,2]),ok=R(0,1);let [a,b,c]=t.map(x=>x*k);if(!ok){c=c+P([1,-1,2])}if(!tgOK(a,b,c))return null;const N=P(TEN3),[A,B,C]=N,s=SH([[A+B,a],[A+C,b],[B+C,c]]);
   const T=triS(c,b,a);return {q:`Tam giác ${A}${B}${C} có ${s.map(x=>x[0]+' = '+x[1]+' cm').join(', ')}. Tam giác ${A}${B}${C} có phải là tam giác vuông không?`,a:ok?'Có':'Không',opts:CK.slice(),
    sp:H11((()=>{const o={};o[A]=T.A;o[B]=T.B;o[C]=T.C;return o})(),['s~'+A+B,'s~'+B+C,'s~'+C+A,'l~'+A+B+'~'+a,'l~'+A+C+'~'+b,'l~'+B+C+'~'+c]),
    g:`Cạnh lớn nhất là ${B}${C} = ${c} cm: ${B}${C}² = ${c*c}.\n${A}${B}² + ${A}${C}² = ${a*a} + ${b*b} = ${a*a+b*b}.\n${ok?`${B}${C}² = ${A}${B}² + ${A}${C}² nên theo định lí Pythagore đảo, tam giác ${A}${B}${C} vuông tại ${A}.`:`${c*c} ≠ ${a*a+b*b} nên tam giác ${A}${B}${C} không phải là tam giác vuông.`}`}}],
  [2,()=>{const t=P([[3,4,5],[6,8,10],[5,12,13],[1.5,2,2.5],[2.4,3.2,4],[1.2,1.6,2],[1.8,2.4,3],[2.1,2.8,3.5]]),[a,b,c]=t,h=R(0,1);
   if(h)return {q:`Một chiếc thang dài ${so(c)} m dựa vào tường thẳng đứng, chân thang cách chân tường ${so(a)} m. Hỏi đầu thang chạm tường ở độ cao bao nhiêu mét?`,a:so(b)+' m',n:b,fm:z=>so(z)+' m',sp:RTH(['H','A','B'],b,a,['?',so(a)+' m',so(c)+' m']),
    g:`Thang, tường và mặt đất tạo thành tam giác vuông với cạnh huyền là thang.\nĐộ cao² = ${so(c)}² – ${so(a)}² = ${so(c*c)} – ${so(a*a)} = ${so(b*b)}\n⇒ độ cao = ${so(b)} m.`};
   return {q:`Một chiếc thang được đặt dựa vào tường thẳng đứng; đầu thang chạm tường ở độ cao ${so(b)} m, chân thang cách chân tường ${so(a)} m. Tính chiều dài chiếc thang.`,a:so(c)+' m',n:c,fm:z=>so(z)+' m',sp:RTH(['H','A','B'],b,a,[so(b)+' m',so(a)+' m','?']),
    g:`Chiều dài thang² = ${so(b)}² + ${so(a)}² = ${so(b*b)} + ${so(a*a)} = ${so(c*c)}\n⇒ chiều dài thang = ${so(c)} m.`}}],
  [2,()=>{const t=P(TRP),k=P([1,1,2]),[a,b,c]=t.map(x=>x*k);if(c>60)return null;const h=R(0,1);
   const sp=H11({A:[0,a],B:[b,a],C:[b,0],D:[0,0]},['s~AB','s~BC','s~CD','s~DA','s~AC','v~ABC','v~CDA','l~AB~'+(h?b+' cm':'?'),'l~BC~'+a+' cm','l~AC~'+(h?'?':c+' cm')+'~-1']);
   if(h)return {q:`Hình chữ nhật ABCD có AB = ${b} cm, BC = ${a} cm. Tính độ dài đường chéo AC.`,a:c+' cm',n:c,fm:z=>so(z)+' cm',sp,g:`Tam giác ABC vuông tại B: AC² = AB² + BC² = ${b*b} + ${a*a} = ${c*c}\n⇒ AC = ${c} cm.`};
   return {q:`Hình chữ nhật ABCD có BC = ${a} cm, đường chéo AC = ${c} cm. Tính AB.`,a:b+' cm',n:b,fm:z=>so(z)+' cm',sp,g:`Tam giác ABC vuông tại B: AB² = AC² – BC² = ${c*c} – ${a*a} = ${b*b}\n⇒ AB = ${b} cm.`}}],
  [2,()=>{const t=P(TRP),k=P([1,1,2]),[a,b,c]=t.map(x=>x*k);if(c>40)return null;const h=R(0,1),sp=H11({A:[a,b],B:[0,0],C:[2*a,0],H:[a,0]},['s~AB','s~AC','s~BC','d~AH','v~AHC','k~AB~1','k~AC~1','l~AB~'+c+' cm','l~BC~'+2*a+' cm~~30','l~AH~?~-1']);
   return {q:`Tam giác ABC cân tại A có AB = AC = ${c} cm, BC = ${2*a} cm. Kẻ đường cao AH. Tính AH.`,a:b+' cm',n:b,fm:z=>so(z)+' cm',sp,g:`Trong tam giác cân, đường cao AH đồng thời là trung tuyến ⇒ BH = BC : 2 = ${a} cm.\nTam giác ABH vuông tại H: AH² = AB² – BH² = ${c*c} – ${a*a} = ${b*b} ⇒ AH = ${b} cm.`}}]
 ],true);

 /* =============== Bài 36 – t8_dongdangvuong (luôn có hình) =============== */
 const RTS=(ab,ac)=>[[0,0],[0,ab],[ac,0]];/* đỉnh vuông, đỉnh trên, đỉnh phải */
 const lbl=(n,i,j,t)=>'l~'+n[i]+n[j]+'~'+t;
 VA('8','t8_dongdangvuong',.12,[
  [3,()=>{const t=P(TRP.slice(0,6)),k=P([2,3,4,1.5,2.5]),[a,b,c]=t,N1=['A','B','C'],N2=['D','E','F'],i=R(0,2),j=R(0,2),side=[['AB','DE',a],['AC','DF',b],['BC','EF',c]],G1=side[i],G2=side[j];
   const v=G2[2]*k;return {q:`Tam giác ABC vuông tại A và tam giác DEF vuông tại D có ΔDEF ∽ ΔABC theo tỉ số đồng dạng k = ${so(k)}. Biết ${G2[0]} = ${G2[2]} cm. Tính ${G2[1]}.`,a:so(v)+' cm',n:v,fm:z=>so(z)+' cm',
    sp:TWO(RTS(a,b),Math.min(k,2.2),N1,N2,['v~BAC','v~EDF',lbl(N1,...(G2[0]==='AB'?[0,1]:G2[0]==='AC'?[0,2]:[1,2]),G2[2]+' cm'),lbl(N2,...(G2[1]==='DE'?[0,1]:G2[1]==='DF'?[0,2]:[1,2]),'?')]),
    g:`ΔDEF ∽ ΔABC theo tỉ số k = ${so(k)} nên ${G2[1]}/${G2[0]} = ${so(k)}.\n${G2[1]} = ${so(k)} · ${G2[2]} = ${so(v)} (cm).`}}],
  [3,()=>{const h=P([1,1.5,2,1.2,0.8]),b=P([0.5,1,1.5,2,2.5,3]),r=R(3,9),B=b*r,H=h*r;
   const S=[[0,0],[0,h],[b,0]];return {q:`Một chiếc cọc cao ${so(h)} m cắm thẳng đứng trên mặt đất có bóng dài ${so(b)} m. Cùng thời điểm đó, bóng của một ${P(['cột điện','cây xanh','toà nhà','cột cờ'])} trên mặt đất dài ${so(B)} m. Tính chiều cao của vật đó.`,a:so(H)+' m',n:H,fm:z=>so(z)+' m',
    sp:TWO(S,Math.min(r,3),['A','B','C'],['D','E','F'],['v~BAC','v~EDF','l~AB~'+so(h)+' m','l~AC~'+so(b)+' m','l~DE~?','l~DF~'+so(B)+' m','c~AB: cọc, DE: vật cần đo (tia nắng BC // EF)']),
    g:`Các tia nắng song song nên hai tam giác vuông ABC và DEF có ${GOC}C = ${GOC}F ⇒ ΔABC ∽ ΔDEF.\nDE/AB = DF/AC ⇒ DE = ${so(h)} · ${so(B)} : ${so(b)} = ${so(H)} (m).`}}],
  [3,()=>{const a1=R(2,8),b1=R(2,8),k=P([2,3,1.5,0.5]),ok=R(0,1),a2=a1*k,b2=ok?b1*k:b1*k+P([1,-1]);if(b2<=0||!Number.isInteger(a2*2)||(!ok&&(a1*b2===b1*a2||a1*a2===b1*b2)))return null;
   return {q:`Tam giác ABC vuông tại A có AB = ${a1} cm, AC = ${b1} cm. Tam giác DEF vuông tại D có DE = ${so(a2)} cm, DF = ${so(b2)} cm. Hai tam giác ABC và DEF có đồng dạng với nhau không?`,a:ok?'Có':'Không',opts:CK.slice(),
    sp:TWO2(RTS(a1,b1),RTS(a2,b2),['A','B','C'],['D','E','F'],['v~BAC','v~EDF','l~AB~'+a1,'l~AC~'+b1,'l~DE~'+so(a2),'l~DF~'+so(b2)]),
    g:`Xét tỉ số hai cạnh góc vuông tương ứng: DE/AB = ${so(a2)}/${a1} = ${frs(Math.round(a2*10),a1*10)}; DF/AC = ${so(b2)}/${b1} = ${frs(Math.round(b2*10),b1*10)}.\n${ok?`Hai tỉ số bằng nhau nên ΔDEF ∽ ΔABC (hai cạnh góc vuông tỉ lệ).`:`Hai tỉ số khác nhau. Xét cả cách ghép DE với AC, DF với AB: DE/AC = ${frs(Math.round(a2*10),b1*10)}, DF/AB = ${frs(Math.round(b2*10),a1*10)} cũng khác nhau.\nVậy hai tam giác vuông không đồng dạng.`}`}}],
  [3,()=>{const s=R(1,4),t=R(s+1,6),u=P([1,1,2]),hb=u*s*s,hc=u*t*t,ah=u*s*t,h=R(0,1);
   if(h)return {q:`Tam giác ABC vuông tại A có đường cao AH (H ∈ BC). Biết HB = ${hb} cm, HC = ${hc} cm. Tính AH.`,a:ah+' cm',n:ah,fm:z=>so(z)+' cm',sp:H11({A:[hb,ah],B:[0,0],C:[hb+hc,0],H:[hb,0]},['s~AB','s~AC','s~BC','s~AH','v~BAC','v~AHC','l~BH~'+hb+' cm','l~HC~'+hc+' cm','l~AH~?~-1']),
    g:`ΔHBA ∽ ΔHAC (hai tam giác vuông có ${GOC}HBA = ${GOC}HAC, cùng phụ với ${GOC}HAB).\n⇒ HA/HC = HB/HA ⇒ AH² = HB · HC = ${hb} · ${hc} = ${ah*ah}\n⇒ AH = ${ah} cm.`};
   const bh=hb,bc=hc,ab=ah;if(bc<=bh)return null;return {q:`Tam giác ABC vuông tại A có đường cao AH (H ∈ BC). Biết BH = ${bh} cm, BC = ${bc} cm. Tính AB.`,a:ab+' cm',n:ab,fm:z=>so(z)+' cm',sp:H11({A:[bh,Math.sqrt(bh*(bc-bh))],B:[0,0],C:[bc,0],H:[bh,0]},['s~AB','s~AC','s~BC','s~AH','v~BAC','v~AHC','l~BH~'+bh+' cm','l~BC~'+bc+' cm~~32','l~AB~?']),
    g:`ΔHBA ∽ ΔABC (hai tam giác vuông có chung ${GOC}B).\n⇒ BH/AB = AB/BC ⇒ AB² = BH · BC = ${bh} · ${bc} = ${ab*ab}\n⇒ AB = ${ab} cm.`}}],
  [2,()=>{const k=P([2,3,4,5,1.5,2.5]),S=R(3,30)*4,h=R(0,2),k2=k*k;
   if(h===0)return {q:`ΔA′B′C′ ∽ ΔABC (hai tam giác vuông) theo tỉ số k = ${so(k)}. Diện tích tam giác ABC là ${S} cm². Tính diện tích tam giác A′B′C′.`,a:so(S*k2)+' cm²',n:S*k2,fm:z=>so(z)+' cm²',sp:TWO(RTS(3,4),Math.min(k,2.2),['A','B','C'],['A′','B′','C′'],['v~BAC','v~B′A′C′','c~S(ABC) = '+S+' cm²; S(A′B′C′) = ?']),
    g:`Tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng.\nS(A′B′C′) = ${so(k)}² · ${S} = ${so(k2)} · ${S} = ${so(S*k2)} (cm²).`};
   if(h===1){const kk=R(2,5);return {q:`Hai tam giác vuông đồng dạng có tỉ số diện tích bằng ${kk*kk}. Tỉ số đồng dạng của chúng bằng bao nhiêu?`,a:String(kk),n:kk,sp:TWO(RTS(3,4),Math.min(kk,2.2),['A','B','C'],['A′','B′','C′'],['v~BAC','v~B′A′C′','c~S(A′B′C′) : S(ABC) = '+kk*kk]),
    g:`Tỉ số diện tích bằng k² ⇒ k² = ${kk*kk} ⇒ k = ${kk}.`}}
   const t=P(TRP.slice(0,6)),P0=(t[0]+t[1]+t[2]);return {q:`ΔA′B′C′ ∽ ΔABC (vuông tại A và A′) theo tỉ số k = ${so(k)}. Tam giác ABC có ba cạnh ${t[0]} cm, ${t[1]} cm, ${t[2]} cm. Tính chu vi tam giác A′B′C′.`,a:so(P0*k)+' cm',n:P0*k,fm:z=>so(z)+' cm',sp:TWO(RTS(t[0],t[1]),Math.min(k,2.2),['A','B','C'],['A′','B′','C′'],['v~BAC','v~B′A′C′','l~AB~'+t[0],'l~AC~'+t[1],'l~BC~'+t[2]]),
    g:`Chu vi ABC = ${t[0]} + ${t[1]} + ${t[2]} = ${P0} (cm).\nTỉ số chu vi hai tam giác đồng dạng bằng tỉ số đồng dạng ⇒ chu vi A′B′C′ = ${so(k)} · ${P0} = ${so(P0*k)} (cm).`}}],
  [2,()=>{const t=P(TRP.slice(0,6)),k=P([2,3,1.5,0.5]),[a,b,c]=t,h=R(0,1);const de=a*k,ef=c*k,df=b*k;
   return {q:`Tam giác ABC vuông tại A và tam giác DEF vuông tại D có ${GOC}B = ${GOC}E. Biết AB = ${a} cm, BC = ${c} cm, DE = ${so(de)} cm. Tính ${h?'EF':'DF'}.`,a:so(h?ef:df)+' cm',n:h?ef:df,fm:z=>so(z)+' cm',
    sp:TWO(RTS(a,b),Math.min(Math.max(k,0.6),2.2),['A','B','C'],['D','E','F'],['v~BAC','v~EDF','g~ABC~1','g~DEF~1','l~AB~'+a,'l~BC~'+c,'l~DE~'+so(de),h?'l~EF~?':'l~DF~?']),
    g:`Hai tam giác vuông ABC và DEF có ${GOC}B = ${GOC}E nên ΔDEF ∽ ΔABC, tỉ số k = DE/AB = ${so(de)}/${a} = ${so(k)}.\n${h?`EF = k · BC = ${so(k)} · ${c} = ${so(ef)} (cm).`:`AC² = BC² – AB² = ${c*c} – ${a*a} = ${b*b} ⇒ AC = ${b} cm.\nDF = k · AC = ${so(k)} · ${b} = ${so(df)} (cm).`}`}}]
 ],true);

 /* =============== Bài 37 – t8_hinhdongdang (luôn có hình) =============== */
 const REC2=(a,b,k,L1,L2)=>{const g=Math.max(a*0.4,0.8);return H11({A:[0,b],B:[a,b],C:[a,0],D:[0,0],M:[a+g,b*k],N:[a+g+a*k,b*k],P:[a+g+a*k,0],Q:[a+g,0]},['s~AB','s~BC','s~CD','s~DA','s~MN','s~NP','s~PQ','s~QM'].concat(L1,L2))};
 VA('8','t8_hinhdongdang',.12,[
  [3,()=>{const a=R(2,10),b=R(2,8),k=P([2,3,4,1.5,2.5]),h=R(0,2),ob=P(['bức ảnh','tấm thiệp','bản vẽ','tấm bản đồ']);if(a===b)return null;const sk=Math.min(k,2.2);
   if(h===0)return {q:`Một ${ob} hình chữ nhật kích thước ${a} cm × ${b} cm được phóng to thành hình đồng dạng với tỉ số k = ${so(k)}. Tính chiều dài và chiều rộng của hình mới.`,a:`${so(Math.max(a,b)*k)} cm và ${so(Math.min(a,b)*k)} cm`,opts:U(`${so(Math.max(a,b)*k)} cm và ${so(Math.min(a,b)*k)} cm`,SH([`${so(Math.max(a,b)+k)} cm và ${so(Math.min(a,b)+k)} cm`,`${so(Math.max(a,b)*k*k)} cm và ${so(Math.min(a,b)*k*k)} cm`,`${so(Math.max(a,b)*k)} cm và ${so(Math.min(a,b))} cm`])),
    sp:REC2(a,b,sk,['l~AB~'+a+' cm','l~BC~'+b+' cm'],['l~MN~?','l~NP~?']),g:`Phóng to với tỉ số k = ${so(k)}: mỗi kích thước nhân với ${so(k)}.\n${a} · ${so(k)} = ${so(a*k)} (cm); ${b} · ${so(k)} = ${so(b*k)} (cm).`};
   if(h===1){const P0=2*(a+b);return {q:`Hình chữ nhật ABCD có AB = ${a} cm, BC = ${b} cm. Hình chữ nhật MNPQ đồng dạng với ABCD theo tỉ số k = ${so(k)}. Tính chu vi hình MNPQ.`,a:so(P0*k)+' cm',n:P0*k,fm:z=>so(z)+' cm',sp:REC2(a,b,sk,['l~AB~'+a+' cm','l~BC~'+b+' cm'],[]),
    g:`Chu vi ABCD = 2 · (${a} + ${b}) = ${P0} (cm).\nHai hình đồng dạng tỉ số k thì tỉ số chu vi bằng k ⇒ chu vi MNPQ = ${so(k)} · ${P0} = ${so(P0*k)} (cm).`}}
   const S=a*b;return {q:`Hình chữ nhật ABCD có AB = ${a} cm, BC = ${b} cm. Hình chữ nhật MNPQ đồng dạng với ABCD theo tỉ số k = ${so(k)}. Tính diện tích hình MNPQ.`,a:so(S*k*k)+' cm²',n:S*k*k,fm:z=>so(z)+' cm²',sp:REC2(a,b,sk,['l~AB~'+a+' cm','l~BC~'+b+' cm'],[]),
    g:`Kích thước MNPQ: ${so(a*k)} cm và ${so(b*k)} cm.\nDiện tích MNPQ = ${so(a*k)} · ${so(b*k)} = ${so(S*k*k)} (cm²) (= k² · S(ABCD)).`}}],
  [3,()=>{const s=R(2,9),k=R(2,5),S=s*k;const h=R(0,1);
   if(h)return {q:`Hai tứ giác ABCD và MNPQ đồng dạng, cạnh AB = ${s} cm tương ứng với cạnh MN = ${S} cm. Tỉ số đồng dạng của tứ giác MNPQ đối với tứ giác ABCD bằng bao nhiêu?`,a:String(k),n:k,sp:'n10_hdd:'+k+':s='+s+' cm:S='+S+' cm',g:`Tỉ số đồng dạng k = MN/AB = ${S}/${s} = ${k}.`};
   const P0=R(10,40);return {q:`Tứ giác MNPQ đồng dạng với tứ giác ABCD theo tỉ số k = ${k}. Chu vi tứ giác ABCD là ${P0} cm. Tính chu vi tứ giác MNPQ.`,a:so(P0*k)+' cm',n:P0*k,fm:z=>so(z)+' cm',sp:'n10_hdd:'+k,g:`Tỉ số chu vi bằng tỉ số đồng dạng ⇒ chu vi MNPQ = ${k} · ${P0} = ${so(P0*k)} (cm).`}}],
  [3,()=>{const T=P([['Hai hình vuông bất kì luôn đồng dạng với nhau.',1,'vuong'],['Hai hình chữ nhật bất kì luôn đồng dạng với nhau.',0,'hcn'],['Hai tam giác đều bất kì luôn đồng dạng với nhau.',1,'deu'],['Hai hình thoi bất kì luôn đồng dạng với nhau.',0,'thoi'],['Hai tam giác vuông cân bất kì luôn đồng dạng với nhau.',1,'vc'],['Hai tam giác vuông bất kì luôn đồng dạng với nhau.',0,'tv']]);
   const a=R(2,5),k=R(13,25)/10,S={vuong:[[0,0],[a,0],[a,a],[0,a]],hcn:[[0,0],[a+2,0],[a+2,a],[0,a]],deu:[[0,0],[a,0],[a/2,a*0.866]],thoi:[[0,0],[a,0],[a*1.5,a*0.8],[a*0.5,a*0.8]],vc:[[0,0],[a,0],[0,a]],tv:[[0,0],[a+1,0],[0,a]]}[T[2]];
   const S2=T[1]?S:{hcn:[[0,0],[a+0.5,0],[a+0.5,a*1.4],[0,a*1.4]],thoi:[[0,0],[a,0],[a*1.15,a*0.55],[a*0.15,a*0.55]],tv:[[0,0],[a*0.6,0],[0,a*1.3]]}[T[2]];
   const n1=['A','B','C','D'].slice(0,S.length),n2=['M','N','P','Q'].slice(0,S.length),w=Math.max(...S.map(p=>p[0])),pts={};S.forEach((p,i)=>pts[n1[i]]=p);S2.forEach((p,i)=>pts[n2[i]]=[w+1.6+p[0]*k,p[1]*k]);
   const cm=[];for(let i=0;i<S.length;i++){cm.push('s~'+n1[i]+n1[(i+1)%S.length]);cm.push('s~'+n2[i]+n2[(i+1)%S.length])}
   return {q:`Khẳng định sau đúng hay sai? ${T[0]} (Ví dụ hai hình như hình vẽ.)`,a:T[1]?'Đúng':'Sai',opts:DS.slice(),sp:H11(pts,cm),g:T[1]?`Hai hình cùng loại này luôn có các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ, nên hình này là hình phóng to (thu nhỏ) của hình kia.\nKhẳng định đúng.`:`Hai hình cùng loại này có thể có tỉ số các cạnh (hoặc các góc) khác nhau, nên không phải lúc nào cũng đồng dạng.\nKhẳng định sai.`}}],
  [2,()=>{const k=R(2,5),S=R(2,20);const h=R(0,1);
   if(h)return {q:`Tứ giác MNPQ là hình phóng to của tứ giác ABCD với tỉ số k = ${k}. Biết diện tích tứ giác ABCD là ${S} cm². Tính diện tích tứ giác MNPQ.`,a:so(S*k*k)+' cm²',n:S*k*k,fm:z=>so(z)+' cm²',sp:'n10_hdd:'+k,g:`Tỉ số diện tích hai hình đồng dạng bằng k².\nS(MNPQ) = ${k}² · ${S} = ${so(S*k*k)} (cm²).`};
   return {q:`Tứ giác ABCD là hình thu nhỏ của tứ giác MNPQ; cạnh MN = ${S*k} cm tương ứng với cạnh AB. Biết tỉ số đồng dạng của MNPQ đối với ABCD là ${k}. Tính AB.`,a:so(S)+' cm',n:S,fm:z=>so(z)+' cm',sp:'n10_hdd:'+k+':s=?:S='+S*k+' cm',g:`MN/AB = ${k} ⇒ AB = MN : ${k} = ${S*k} : ${k} = ${S} (cm).`}}],
  [2,()=>{const tl=P([50,100,200]),a=R(3,12),b=R(2,10);if(a===b)return null;const A=a*tl/100,B=b*tl/100,S=A*B;
   return {q:`Trên bản vẽ tỉ lệ 1 : ${tl}, một căn phòng hình chữ nhật có kích thước ${a} cm × ${b} cm. Tính diện tích thực tế của căn phòng (m²).`,a:so(S)+' m²',n:S,fm:z=>so(z)+' m²',sp:H11({A:[0,b],B:[a,b],C:[a,0],D:[0,0]},['s~AB','s~BC','s~CD','s~DA','l~AB~'+a+' cm','l~BC~'+b+' cm','c~Tỉ lệ 1 : '+tl]),
    g:`Hình thực tế đồng dạng với hình trên bản vẽ theo tỉ số ${tl}.\nKích thước thực: ${a} · ${tl} = ${so(a*tl)} cm = ${so(A)} m; ${b} · ${tl} = ${so(b*tl)} cm = ${so(B)} m.\nDiện tích: ${so(A)} · ${so(B)} = ${so(S)} (m²).`}}]
 ],true);

 /* =============== Bài 6 – t8_hdt1, t8_hdt2: bình phương của một tổng/hiệu =============== */
 const sqT=(p,q,s,Y)=>[[p*p,'x²'],[2*p*q*s,'x'+Y],[q*q,sq(Y)]];
 const sqG=(p,q,s,Y)=>`${BF(p,q,s,Y)}² = ${pw(p,'x',2)} ${dau(s)} 2·${LN(p,'x')}·${LN(q,Y)} + ${pw(q,Y,2)}\n= ${PL(sqT(p,q,s,Y))}`;
 const sqSai=(p,q,s,Y)=>[PL([[p*p,'x²'],[p*q*s,'x'+Y],[q*q,sq(Y)]]),PL([[p*p,'x²'],[q*q,sq(Y)]]),PL([[p*p,'x²'],[s*q*q,sq(Y)]]),PL(sqT(p,q,-s,Y)),PL([[p,'x²'],[2*p*q*s,'x'+Y],[q,sq(Y)]]),PL([[p*p,'x²'],[2*p*q*s,'x'+Y],[-q*q,sq(Y)]])];
 const pq2=()=>{const Y=P(['','','y']);let p=1,q=1;for(let i=0;i<20;i++){p=R(1,5);q=R(1,Y?5:9);if(gcd(p,q)===1)break}return [p,q,Y]};
 const HDT=(id,s)=>VA('8',id,.12,[
  [3,()=>{const [p,q,Y]=pq2(),r=PL(sqT(p,q,s,Y));return {q:`${P(['Khai triển','Viết dưới dạng đa thức','Khai triển hằng đẳng thức'])}: ${BF(p,q,s,Y)}²`,a:r,opts:U(r,SH(sqSai(p,q,s,Y))),g:sqG(p,q,s,Y)}}],
  [2,()=>{const [p,q,Y]=pq2(),r=BF(p,q,s,Y)+'²',e=PL(sqT(p,q,s,Y));return {q:`Viết biểu thức ${e} dưới dạng bình phương của một ${s>0?'tổng':'hiệu'}.`,a:r,opts:U(r,SH([BF(p,q,-s,Y)+'²',BF(p*p,q*q,s,Y)+'²',BF(p,2*q,s,Y)+'²',p!==q?BF(q,p,s,Y)+'²':null,`(${LN(p,'x')} ${dau(s)} ${LN(q,Y)})³`])),
   g:`${e} = ${pw(p,'x',2)} ${dau(s)} 2·${LN(p,'x')}·${LN(q,Y)} + ${pw(q,Y,2)} = ${r}`}}],
  [2,()=>{const N=P([10,20,30,40,50,60,70,80,90,100,200]),b=R(1,3),m=N+s*b,v=m*m;return {q:`Tính nhanh: ${so(m)}²`,a:so(v),n:v,fm:so,g:`${so(m)}² = (${N} ${dau(s)} ${b})² = ${N}² ${dau(s)} 2·${N}·${b} + ${b}²\n= ${so(N*N)} ${dau(s)} ${so(2*N*b)} + ${b*b} = ${so(v)}`}}],
  [2,()=>{const N=P([10,20,50,100,1000]),b=R(1,9),x0=N-s*b,e=PL(sqT(1,b,s,'')),v=N*N;return {q:`Tính giá trị của biểu thức ${e} tại x = ${so(x0)}.`,a:so(v),n:v,fm:so,g:`${e} = (x ${dau(s)} ${b})²\nThay x = ${so(x0)}: (${so(x0)} ${dau(s)} ${b})² = ${so(N)}² = ${so(v)}`}}],
  [2,()=>{const p=R(1,4),q=R(1,9),t=R(0,2),A=LN(p,'x'),X2=LN(p*p,'x²'),M=LN(2*p*q,'x');
   if(t===0)return {q:`Điền số thích hợp vào ô ?: ${X2} ${dau(s)} ?·x + ${q*q} = (${A} ${dau(s)} ${q})²`,a:String(2*p*q),n:2*p*q,g:`(${A} ${dau(s)} ${q})² = ${pw(p,'x',2)} ${dau(s)} 2·${A}·${q} + ${q}² = ${X2} ${dau(s)} ${M} + ${q*q}\nVậy ô ? là ${2*p*q}.`};
   if(t===1)return {q:`Điền số thích hợp vào ô ?: ${X2} ${dau(s)} ${M} + ? = (${A} ${dau(s)} ${q})²`,a:String(q*q),n:q*q,g:`(${A} ${dau(s)} ${q})² = ${X2} ${dau(s)} ${M} + ${q}²\nVậy ô ? là ${q*q}.`};
   return {q:`Điền số thích hợp vào ô ?: ${X2} ${dau(s)} ${M} + ${q*q} = (${A} ${dau(s)} ?)²`,a:String(q),n:q,g:`${M} = 2·${A}·${q} và ${q*q} = ${q}²\n⇒ ${X2} ${dau(s)} ${M} + ${q*q} = (${A} ${dau(s)} ${q})². Ô ? là ${q}.`}}],
  [2,()=>{const a=R(1,9),b=R(1,9);if(b===2*a)return null;const c=2*s*a+b,r=PL([[c,'x'],[a*a,'']]);
   return {q:`Rút gọn biểu thức: (x ${dau(s)} ${a})² – x(x ${dau(-1)} ${b}).`,a:r,opts:U(r,SH([PL([[2*s*a-b,'x'],[a*a,'']]),PL([[c,'x'],[-a*a,'']]),PL([[s*a+b,'x'],[a*a,'']]),PL([[2,'x²'],[c,'x'],[a*a,'']])])),
    g:`(x ${dau(s)} ${a})² = ${PL(sqT(1,a,s,''))}\nx(x – ${b}) = ${PL([[1,'x²'],[-b,'x']])}\nHiệu: ${PL(sqT(1,a,s,''))} – x² + ${LN(b,'x')} = ${r}`}}],
  [2,()=>{const [p,q,Y]=pq2(),ok=R(0,1),R0=PL(sqT(p,q,s,Y)),e=ok?R0:P(sqSai(p,q,s,Y).filter(x=>x!==R0));
   return {q:`Khẳng định sau đúng hay sai? ${BF(p,q,s,Y)}² = ${e}`,a:ok?'Đúng':'Sai',opts:DS.slice(),g:sqG(p,q,s,Y)+`\nVậy khẳng định ${ok?'đúng':'sai'}.`}}],
  [1,()=>{const a=R(2,9),b=R(1,6),A=a+s*b,S=A*A;if(A<=0)return null;
   const sp=s>0?H11({A:[0,A],B:[A,A],C:[A,0],D:[0,0],_E:[a,A],_F:[a,0],_G:[0,b],_H:[A,b]},['s~AB','s~BC','s~CD','s~DA','d~_E_F','d~_G_H','l~A_E~x','l~_EB~'+b,'l~_GA~x','l~D_G~'+b,'c~Hình vuông cạnh x + '+b]):'';
   return {q:`Một hình vuông có cạnh bằng x ${dau(s)} ${b} (cm). Viết biểu thức tính diện tích hình vuông dưới dạng đa thức rồi tính diện tích khi x = ${a}.`,a:`${PL(sqT(1,b,s,''))}; ${S} cm²`,opts:U(`${PL(sqT(1,b,s,''))}; ${S} cm²`,SH([`${PL([[1,'x²'],[s*b*b,'']])}; ${a*a+s*b*b} cm²`,`${PL(sqT(1,b,-s,''))}; ${(a-s*b)**2} cm²`,`${PL([[1,'x²'],[s*b,'x'],[b*b,'']])}; ${a*a+s*a*b+b*b} cm²`])),...(sp?{sp}:{}),
    g:`S = (x ${dau(s)} ${b})² = ${PL(sqT(1,b,s,''))}\nKhi x = ${a}: S = (${a} ${dau(s)} ${b})² = ${A}² = ${S} (cm²).`}}]
 ],false,o=>{const m=String(o.q).match(/\((\d+)x ([+–]) (\d+)\)²/);return m?U(o.a,SH(sqSai(+m[1],+m[3],m[2]==='+'?1:-1,''))):null});
 HDT('t8_hdt1',1);HDT('t8_hdt2',-1);

 /* =============== Bài 6 – t8_hdt3: hiệu hai bình phương =============== */
 VA('8','t8_hdt3',.12,[
  [3,()=>{const [p,q,Y]=pq2(),A=LN(p,'x'),B=LN(q,Y),r=PL([[p*p,'x²'],[-q*q,sq(Y)]]),o=R(0,1);
   return {q:`${P(['Tính','Thực hiện phép nhân','Khai triển'])}: ${o?`(${A} – ${B})(${A} + ${B})`:`(${A} + ${B})(${A} – ${B})`}`,a:r,opts:U(r,SH([PL([[p*p,'x²'],[q*q,sq(Y)]]),PL([[p*p,'x²'],[-2*p*q,'x'+Y],[-q*q,sq(Y)]]),PL([[p,'x²'],[-q,sq(Y)]]),PL([[p*p,'x²'],[-2*p*q,'x'+Y],[q*q,sq(Y)]])])),
    g:`Áp dụng (A + B)(A – B) = A² – B² với A = ${A}, B = ${B}:\n= ${pw(p,'x',2)} – ${pw(q,Y,2)} = ${r}`}}],
  [3,()=>{const [p,q,Y]=pq2(),A=LN(p,'x'),B=LN(q,Y),e=PL([[p*p,'x²'],[-q*q,sq(Y)]]),r=`(${A} – ${B})(${A} + ${B})`;
   return {q:`Phân tích đa thức thành nhân tử: ${e}`,a:r,opts:U(r,SH([`(${A} – ${B})²`,`(${LN(p*p,'x')} – ${LN(q*q,Y)})(${LN(p*p,'x')} + ${LN(q*q,Y)})`,`(${A} + ${B})²`,`(${A} – ${B})(${B} – ${A})`])),g:`${e} = ${pw(p,'x',2)} – ${pw(q,Y,2)} = ${r}`}}],
  [2,()=>{const N=P([20,30,40,50,60,70,80,90,100,200]),b=R(1,4),v=N*N-b*b;return {q:`Tính nhanh: ${N+b} · ${N-b}`,a:so(v),n:v,fm:so,g:`${N+b} · ${N-b} = (${N} + ${b})(${N} – ${b}) = ${N}² – ${b}² = ${so(N*N)} – ${b*b} = ${so(v)}`}}],
  [2,()=>{const S=P([100,50,200,60,80]),a=R(Math.ceil(S/2)+1,S-1),b=S-a,v=(a-b)*S;if(a===b)return null;return {q:`Tính nhanh: ${a}² – ${b}²`,a:so(v),n:v,fm:so,g:`${a}² – ${b}² = (${a} – ${b})(${a} + ${b}) = ${a-b} · ${S} = ${so(v)}`}}],
  [2,()=>{const a=R(1,9),b=R(1,9),r=PL([[b,'x'],[-a*a,'']]);return {q:`Rút gọn biểu thức: (x + ${a})(x – ${a}) – x(x – ${b}).`,a:r,opts:U(r,SH([PL([[-b,'x'],[-a*a,'']]),PL([[b,'x'],[a*a,'']]),PL([[2,'x²'],[-b,'x'],[-a*a,'']]),PL([[b,'x'],[-2*a,'']])])),
   g:`(x + ${a})(x – ${a}) = x² – ${a*a}\nx(x – ${b}) = ${PL([[1,'x²'],[-b,'x']])}\n⇒ biểu thức = x² – ${a*a} – x² + ${LN(b,'x')} = ${r}`}}],
  [2,()=>{const p=R(1,5),q=R(1,12),A=LN(p,'x'),t=R(0,1);if(t)return {q:`Điền số thích hợp vào ô ?: (${A} – ?)(${A} + ?) = ${PL([[p*p,'x²'],[-q*q,'']])}`,a:String(q),n:q,g:`${PL([[p*p,'x²'],[-q*q,'']])} = ${pw(p,'x',2)} – ${q}² = (${A} – ${q})(${A} + ${q}).\nÔ ? là ${q}.`};
   return {q:`Điền số thích hợp vào ô ?: (${A} – ${q})(${A} + ${q}) = ${LN(p*p,'x²')} – ?`,a:String(q*q),n:q*q,g:`(${A} – ${q})(${A} + ${q}) = ${pw(p,'x',2)} – ${q}² = ${LN(p*p,'x²')} – ${q*q}.\nÔ ? là ${q*q}.`}}],
  [2,()=>{const s=R(2,20),d=R(1,12)*P([1,-1]),v=s*d;return {q:`Tính giá trị biểu thức x² – y², biết x + y = ${s} và x – y = ${so(d)}.`,a:so(v),n:v,fm:so,g:`x² – y² = (x + y)(x – y) = ${s} · ${d<0?'('+so(d)+')':d} = ${so(v)}`}}],
  [1,()=>{const [p,q,Y]=pq2(),A=LN(p,'x'),B=LN(q,Y),ok=R(0,1),R0=PL([[p*p,'x²'],[-q*q,sq(Y)]]),e=ok?R0:P([PL([[p*p,'x²'],[q*q,sq(Y)]]),PL([[p*p,'x²'],[-2*p*q,'x'+Y],[-q*q,sq(Y)]]),PL([[p,'x²'],[-q,sq(Y)]]).replace(R0,'x²')].filter(x=>x!==R0));if(!e)return null;
   return {q:`Khẳng định sau đúng hay sai? (${A} + ${B})(${A} – ${B}) = ${e}`,a:ok?'Đúng':'Sai',opts:DS.slice(),g:`(${A} + ${B})(${A} – ${B}) = ${pw(p,'x',2)} – ${pw(q,Y,2)} = ${R0}\nVậy khẳng định ${ok?'đúng':'sai'}.`}}]
 ],false,o=>{const m=String(o.q).match(/\((\d+)x – (\d+)\)\(\d+x \+ \d+\)/);if(!m)return null;const a=+m[1],b=+m[2];return U(o.a,SH([PL([[a*a,'x²'],[b*b,'']]),PL([[a*a,'x²'],[-2*a*b,'x'],[-b*b,'']]),PL([[a,'x²'],[-b,'']]),PL([[a*a,'x²'],[-2*a*b,'x'],[b*b,'']])]))});

 /* =============== Bài 12, 13 – t8_hbh: hình bình hành, hình chữ nhật =============== */
 const LT=[['Tứ giác có các cạnh đối song song là hình gì?','hình bình hành',['hình thang cân','hình thoi','hình vuông']],['Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường là hình gì?','hình bình hành',['hình thang cân','hình chữ nhật','hình thoi']],
  ['Tứ giác có hai cạnh đối song song và bằng nhau là hình gì?','hình bình hành',['hình thang cân','hình thang vuông','hình thoi']],['Tứ giác có các góc đối bằng nhau là hình gì?','hình bình hành',['hình thang cân','hình chữ nhật','hình thang vuông']],
  ['Hình bình hành có một góc vuông là hình gì?','hình chữ nhật',['hình thoi','hình vuông','hình thang vuông']],['Hình thang cân có một góc vuông là hình gì?','hình chữ nhật',['hình vuông','hình bình hành','hình thoi']],
  ['Tứ giác có ba góc vuông là hình gì?','hình chữ nhật',['hình vuông','hình thoi','hình thang cân']],['Trong hình bình hành, hai đường chéo có tính chất gì?','cắt nhau tại trung điểm của mỗi đường',['bằng nhau','vuông góc với nhau','là các đường phân giác của các góc']],
  ['Trong hình chữ nhật, hai đường chéo có tính chất gì?','bằng nhau và cắt nhau tại trung điểm của mỗi đường',['vuông góc với nhau','là các đường phân giác của các góc','song song với nhau']],['Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền có độ dài như thế nào?','bằng nửa cạnh huyền',['bằng cạnh huyền','bằng nửa cạnh góc vuông lớn','bằng hai lần cạnh huyền']]];
 const HBHP=(a,b,sk,ex,o)=>{o=o||{};const s=a>=b?1:b/a;const pts={A:[sk,2],B:[sk+3.6,2],C:[3.6,0],D:[0,0]};if(o.O)pts.O=[(sk+3.6)/2,1];return H11(pts,['s~AB','s~BC','s~CD','s~DA'].concat(ex))};
 const NB=[['A','B','C','D'],['M','N','P','Q'],['E','F','G','H']];
 VA('8','t8_hbh',.1,[
  [3,()=>{const T=P(LT);return {q:T[0],a:T[1],opts:U(T[1],SH(T[2])),g:`Theo ${/chéo|trung tuyến/.test(T[0])?'tính chất':'dấu hiệu nhận biết'} đã học: ${T[1]}.`}}],
  [3,()=>{const [A,B,C,D]=P(NB),x=R(35,145);if(x===90)return null;const gi=P([A,B,C,D]),ai=P([A,B,C,D].filter(z=>z!==gi)),i=[A,B,C,D].indexOf(gi),j=[A,B,C,D].indexOf(ai),r=(i-j)%2===0?x:180-x;
   const pts={};const ske=1.6/Math.tan(Math.min(x,180-x)*Math.PI/180)*(i%2===0?(x<90?-1:1):(x<90?1:-1));pts[A]=[ske>0?ske:0,1.6];pts[B]=[(ske>0?ske:0)+3.6,1.6];pts[C]=[(ske>0?0:-ske)+3.6,0];pts[D]=[ske>0?0:-ske,0];
   const ang={};ang[A]='g~'+D+A+B;ang[B]='g~'+A+B+C;ang[C]='g~'+B+C+D;ang[D]='g~'+C+D+A;
   return {q:`Hình bình hành ${A}${B}${C}${D} có ${GOC}${gi} = ${x}°. Tính ${GOC}${ai}.`,a:r+'°',n:r,fm:z=>z+'°',sp:H11(pts,['s~'+A+B,'s~'+B+C,'s~'+C+D,'s~'+D+A,ang[gi]+'~1~'+x+'°',ang[ai]+'~2~?']),
    g:`Trong hình bình hành, các góc đối bằng nhau và hai góc kề một cạnh có tổng 180°.\n${(i-j)%2===0?`${GOC}${ai} và ${GOC}${gi} là hai góc đối ⇒ ${GOC}${ai} = ${x}°.`:`${GOC}${ai} và ${GOC}${gi} là hai góc kề một cạnh ⇒ ${GOC}${ai} = 180° – ${x}° = ${r}°.`}`}}],
  [2,()=>{const [A,B,C,D]=P(NB),a=R(3,15),b=R(2,12),h=R(0,1),P0=2*(a+b);if(a===b)return null;
   if(h)return {q:`Hình bình hành ${A}${B}${C}${D} có ${A}${B} = ${a} cm, ${B}${C} = ${b} cm. Tính chu vi hình bình hành.`,a:P0+' cm',n:P0,fm:z=>so(z)+' cm',g:`Các cạnh đối của hình bình hành bằng nhau: ${C}${D} = ${a} cm, ${D}${A} = ${b} cm.\nChu vi = 2 · (${a} + ${b}) = ${P0} (cm).`};
   const lo=Math.max(a,b),nh=Math.min(a,b);if(lo===nh)return null;return {q:`Hình bình hành ${A}${B}${C}${D} có chu vi ${P0} cm và ${A}${B} – ${B}${C} = ${lo-nh} cm (${A}${B} > ${B}${C}). Tính ${A}${B}.`,a:lo+' cm',n:lo,fm:z=>so(z)+' cm',g:`${A}${B} + ${B}${C} = ${P0} : 2 = ${P0/2} (cm).\n${A}${B} = (${P0/2} + ${lo-nh}) : 2 = ${lo} (cm).`}}],
  [2,()=>{const [A,B,C,D]=P(NB),hcn=R(0,1),a=R(2,15),t=R(0,1),T=hcn?'hình chữ nhật':'hình bình hành';
   if(t)return {q:`Cho ${T} ${A}${B}${C}${D} có hai đường chéo cắt nhau tại O. Biết O${A} = ${a} cm. Tính ${A}${C}.`,a:2*a+' cm',n:2*a,fm:z=>so(z)+' cm',g:`Hai đường chéo của ${T} cắt nhau tại trung điểm mỗi đường ⇒ ${A}${C} = 2 · O${A} = ${2*a} (cm).`};
   if(hcn)return {q:`Cho hình chữ nhật ${A}${B}${C}${D} có đường chéo ${A}${C} = ${2*a} cm, hai đường chéo cắt nhau tại O. Tính O${B}.`,a:a+' cm',n:a,fm:z=>so(z)+' cm',g:`Hình chữ nhật có hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường.\n${B}${D} = ${A}${C} = ${2*a} cm ⇒ O${B} = ${2*a} : 2 = ${a} (cm).`};
   return {q:`Cho hình bình hành ${A}${B}${C}${D} có hai đường chéo cắt nhau tại O. Biết ${B}${D} = ${2*a} cm. Tính O${D}.`,a:a+' cm',n:a,fm:z=>so(z)+' cm',g:`Hai đường chéo của hình bình hành cắt nhau tại trung điểm mỗi đường ⇒ O${D} = ${B}${D} : 2 = ${a} (cm).`}}],
  [2,()=>{const t=P(TRP.slice(0,6)),[a,b,c]=t,h=R(0,1);
   if(h)return {q:`Hình chữ nhật ABCD có AB = ${b} cm, AD = ${a} cm. Tính độ dài đường chéo BD.`,a:c+' cm',n:c,fm:z=>so(z)+' cm',sp:H11({A:[0,a],B:[b,a],C:[b,0],D:[0,0]},['s~AB','s~BC','s~CD','s~DA','s~BD','v~DAB','l~AB~'+b+' cm','l~DA~'+a+' cm','l~BD~?~-1']),g:`Tam giác ABD vuông tại A: BD² = AB² + AD² = ${b*b} + ${a*a} = ${c*c} ⇒ BD = ${c} cm.`};
   return {q:`Tam giác ABC vuông tại A có AB = ${a} cm, AC = ${b} cm, M là trung điểm của BC. Tính AM.`,a:so(c/2)+' cm',n:c/2,fm:z=>so(z)+' cm',sp:H11({A:[0,0],B:[0,a],C:[b,0],M:[b/2,a/2]},['s~AB','s~BC','s~CA','s~AM','v~BAC','k~BM~1','k~MC~1','l~AB~'+a+' cm','l~AC~'+b+' cm','l~AM~?']),
    g:`BC² = AB² + AC² = ${a*a} + ${b*b} = ${c*c} ⇒ BC = ${c} cm.\nTrong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền ⇒ AM = ${c} : 2 = ${so(c/2)} (cm).`}}],
  [1,()=>{const [A,B,C,D]=P(NB),t=2*R(10,70),x=(180+t)/2;if(x>=180||x===90)return null;return {q:`Hình bình hành ${A}${B}${C}${D} có ${GOC}${A} – ${GOC}${B} = ${t}°. Tính ${GOC}${A}.`,a:x+'°',n:x,fm:z=>z+'°',g:`${GOC}${A} + ${GOC}${B} = 180° (hai góc kề cạnh ${A}${B}) và ${GOC}${A} – ${GOC}${B} = ${t}°.\n${GOC}${A} = (180° + ${t}°) : 2 = ${x}°.`}}]
 ],false,Object.assign(o=>{const HN=['hình bình hành','hình chữ nhật','hình thoi','hình vuông','hình thang cân','hình thang vuông'],a=String(o.a).trim();return HN.includes(a)?U(a,SH(HN.filter(x=>x!==a))):null},{force:1}));

 /* =============== Bài 33, 34 – t8_dongdang: tam giác đồng dạng (luôn có hình) =============== */
 const PAIR=[[['A','B','C'],['D','E','F']],[['A','B','C'],['A′','B′','C′']],[['M','N','P'],['D','E','F']],[['H','I','K'],['M','N','P']]];
 const triPts=(a,b,c)=>{const T=triS(a,b,c);return [T.B,T.C,T.A]};/* thứ tự đỉnh: [đỉnh 0 = A] được đặt cuối → dùng chỉ số */
 const tri3=()=>{for(let i=0;i<40;i++){const a=R(3,10),b=R(3,10),c=R(3,10);if(tgDep(a,b,c)&&Math.abs(a-b)+Math.abs(b-c)>0)return [a,b,c]}return [5,6,7]};
 const TWOT=(s,k,N1,N2,ex)=>{/* s=[BC,CA,AB] của tam giác N1 */const T=triS(s[0],s[1],s[2]);return TWO([T.A,T.B,T.C],Math.min(Math.max(k,0.6),2.2),N1,N2,ex)};
 VA('8','t8_dongdang',.12,[
  [4,()=>{const [N1,N2]=P(PAIR),[a,b,c]=tri3(),k=P([2,3,0.5,1.5,2.5]),sd=[[N1[0]+N1[1],N2[0]+N2[1],c],[N1[1]+N1[2],N2[1]+N2[2],a],[N1[2]+N1[0],N2[2]+N2[0],b]],g=R(0,2),h=(g+R(1,2))%3;
   const v=sd[h][2]*k;if(!Number.isInteger(v*2))return null;
   return {q:`Cho Δ${N2.join('')} ∽ Δ${N1.join('')}. Biết ${N1[0]}${N1[1]} = ${c} cm, ${N1[1]}${N1[2]} = ${a} cm, ${N1[2]}${N1[0]} = ${b} cm và ${sd[g][1]} = ${so(sd[g][2]*k)} cm. Tính ${sd[h][1]}.`,a:so(v)+' cm',n:v,fm:z=>so(z)+' cm',
    sp:TWOT([a,b,c],k,N1,N2,['l~'+N1[0]+N1[1]+'~'+c,'l~'+N1[1]+N1[2]+'~'+a,'l~'+N1[2]+N1[0]+'~'+b,'l~'+sd[g][1]+'~'+so(sd[g][2]*k),'l~'+sd[h][1]+'~?']),
    g:`Δ${N2.join('')} ∽ Δ${N1.join('')} nên các cạnh tương ứng tỉ lệ: k = ${sd[g][1]} : ${sd[g][0]} = ${so(sd[g][2]*k)} : ${sd[g][2]} = ${so(k)}.\n${sd[h][1]} = k · ${sd[h][0]} = ${so(k)} · ${sd[h][2]} = ${so(v)} (cm).`}}],
  [3,()=>{const [N1,N2]=P(PAIR),[a,b,c]=tri3(),k=P([2,3,1.5,0.5]),ok=R(0,1),A2=a*k,B2=b*k,C2=ok?c*k:c*k+P([1,-1]);const so3=x=>x.slice().sort((u,v)=>u-v);if(!ok){const s1=so3([a,b,c]),s2=so3([A2,B2,C2]);if(Math.abs(s2[0]/s1[0]-s2[1]/s1[1])<1e-9&&Math.abs(s2[1]/s1[1]-s2[2]/s1[2])<1e-9)return null}if(!tgOK(A2,B2,C2)||!Number.isInteger(A2*2)||!Number.isInteger(B2*2))return null;
   const s1=`${N1[0]}${N1[1]} = ${c} cm, ${N1[1]}${N1[2]} = ${a} cm, ${N1[2]}${N1[0]} = ${b} cm`,s2=`${N2[0]}${N2[1]} = ${so(C2)} cm, ${N2[1]}${N2[2]} = ${so(A2)} cm, ${N2[2]}${N2[0]} = ${so(B2)} cm`;
   return {q:`Tam giác ${N1.join('')} có ${s1}. Tam giác ${N2.join('')} có ${s2}. Hai tam giác này có đồng dạng với nhau không?`,a:ok?'Có':'Không',opts:CK.slice(),
    sp:(()=>{const T1=triS(a,b,c),T2=triS(A2,B2,C2);return TWO2([T1.A,T1.B,T1.C],[T2.A,T2.B,T2.C],N1,N2,['l~'+N1[0]+N1[1]+'~'+c,'l~'+N1[1]+N1[2]+'~'+a,'l~'+N1[2]+N1[0]+'~'+b,'l~'+N2[0]+N2[1]+'~'+so(C2),'l~'+N2[1]+N2[2]+'~'+so(A2),'l~'+N2[2]+N2[0]+'~'+so(B2)])})(),
    g:`Lập tỉ số các cạnh tương ứng: ${so(C2)}/${c}; ${so(A2)}/${a} = ${so(k)}; ${so(B2)}/${b} = ${so(k)}.\n${ok?`Ba tỉ số bằng nhau (= ${so(k)}) nên Δ${N2.join('')} ∽ Δ${N1.join('')} (c.c.c).`:`${so(C2)}/${c} ≠ ${so(k)} nên ba cặp cạnh không tỉ lệ ⇒ hai tam giác không đồng dạng.`}`}}],
  [3,()=>{const [N1,N2]=P(PAIR),al=R(4,9)*10,be=R(4,9)*10,ga=180-al-be;if(ga<=20)return null;const ok=R(0,1),g2=ok?ga:ga+P([10,-10]),b2=180-al-g2;if(b2<=0||(!ok&&(g2===be||g2===al||b2===al)))return null;
   const sh=[[0,0],[Math.sin(ga*Math.PI/180)/Math.sin(al*Math.PI/180)*4,0]];const c=Math.sin(ga*Math.PI/180)/Math.sin(al*Math.PI/180)*4;
   const B=[0,0],C=[4,0],A=[4*Math.sin(ga*Math.PI/180)*Math.cos(be*Math.PI/180)/Math.sin(al*Math.PI/180),4*Math.sin(ga*Math.PI/180)*Math.sin(be*Math.PI/180)/Math.sin(al*Math.PI/180)];
   const k=R(7,9)/10,rd=Math.PI/180,AB2=4*Math.sin(g2*rd)/Math.sin(al*rd),A2=[AB2*Math.cos(b2*rd)*k,AB2*Math.sin(b2*rd)*k],S2=[A2,[0,0],[4*k,0]];return {q:`Tam giác ${N1.join('')} có ${GOC}${N1[0]} = ${al}°, ${GOC}${N1[1]} = ${be}°. Tam giác ${N2.join('')} có ${GOC}${N2[0]} = ${al}°, ${GOC}${N2[2]} = ${g2}°. Hai tam giác này có đồng dạng với nhau không?`,a:ok?'Có':'Không',opts:CK.slice(),
    sp:TWO2([A,B,C],S2,N1,N2,['g~'+N1[2]+N1[0]+N1[1]+'~1~'+al+'°','g~'+N1[0]+N1[1]+N1[2]+'~1~'+be+'°','g~'+N2[2]+N2[0]+N2[1]+'~1~'+al+'°','g~'+N2[0]+N2[2]+N2[1]+'~1~'+g2+'°']),
    g:`Tam giác ${N1.join('')}: ${GOC}${N1[2]} = 180° – ${al}° – ${be}° = ${ga}°.\n${ok?`Hai tam giác có ${GOC}${N1[0]} = ${GOC}${N2[0]} = ${al}° và ${GOC}${N1[2]} = ${GOC}${N2[2]} = ${ga}° nên Δ${N2.join('')} ∽ Δ${N1.join('')} (g.g).`:`Tam giác ${N2.join('')}: ${GOC}${N2[1]} = 180° – ${al}° – ${g2}° = ${b2}°. Các góc của hai tam giác không bằng nhau từng đôi (${ga}° ≠ ${g2}°, ${be}° ≠ ${b2}°) nên hai tam giác không đồng dạng.`}`}}],
  [3,()=>{const m=R(1,6),n=R(1,6),c0=R(1,5)*(m+n),mn=c0*m/(m+n),t=R(0,1);const A=[2.2,4],B=[0,0],C=[6,0],r=m/(m+n),M=[A[0]+(B[0]-A[0])*r,A[1]+(B[1]-A[1])*r],N=[A[0]+(C[0]-A[0])*r,A[1]+(C[1]-A[1])*r];
   if(t)return {q:`Tam giác ABC có MN // BC (M ∈ AB, N ∈ AC). Biết AM = ${m} cm, MB = ${n} cm, BC = ${c0} cm. Tính MN.`,a:so(mn)+' cm',n:mn,fm:z=>so(z)+' cm',sp:H11({A,B,C,M,N},['s~AB','s~BC','s~CA','s~MN','p~MN~1','p~BC~1','l~AM~'+m,'l~MB~'+n,'l~BC~'+c0+' cm','l~MN~?~-1']),
    g:`MN // BC ⇒ ΔAMN ∽ ΔABC ⇒ MN/BC = AM/AB = ${m}/${m+n}.\nMN = ${c0} · ${m} : ${m+n} = ${so(mn)} (cm).`};
   const ab=m+n,an=R(2,9)*m,ac=an*(m+n)/m;return {q:`Tam giác ABC có MN // BC (M ∈ AB, N ∈ AC), AM = ${m} cm, AB = ${ab} cm, AN = ${an} cm. Tính AC.`,a:so(ac)+' cm',n:ac,fm:z=>so(z)+' cm',sp:H11({A,B,C,M,N},['s~AB','s~BC','s~CA','s~MN','p~MN~1','p~BC~1','l~AM~'+m,'l~AN~'+an,'l~AC~?~~32']),
    g:`MN // BC ⇒ ΔAMN ∽ ΔABC ⇒ AN/AC = AM/AB = ${m}/${ab}.\nAC = ${an} · ${ab} : ${m} = ${so(ac)} (cm).`}}],
  [2,()=>{const [N1,N2]=P(PAIR),[a,b,c]=tri3(),k=P([2,3,4,1.5,0.5]),P0=a+b+c,v=P0*k;if(!Number.isInteger(v*2))return null;
   return {q:`Cho Δ${N2.join('')} ∽ Δ${N1.join('')} theo tỉ số đồng dạng k = ${so(k)}. Tam giác ${N1.join('')} có chu vi ${P0} cm. Tính chu vi tam giác ${N2.join('')}.`,a:so(v)+' cm',n:v,fm:z=>so(z)+' cm',sp:TWOT([a,b,c],k,N1,N2,['c~Chu vi Δ'+N1.join('')+' = '+P0+' cm']),
    g:`Tỉ số chu vi của hai tam giác đồng dạng bằng tỉ số đồng dạng.\nChu vi Δ${N2.join('')} = ${so(k)} · ${P0} = ${so(v)} (cm).`}}],
  [2,()=>{const [N1,N2]=P(PAIR),[a,b,c]=tri3(),k=P([2,3,1.5]),v=a*k;if(!Number.isInteger(v*2))return null;
   return {q:`Tam giác ${N1.join('')} và tam giác ${N2.join('')} có ${GOC}${N1[0]} = ${GOC}${N2[0]}, ${N1[0]}${N1[1]} = ${c} cm, ${N1[0]}${N1[2]} = ${b} cm, ${N2[0]}${N2[1]} = ${so(c*k)} cm, ${N2[0]}${N2[2]} = ${so(b*k)} cm. Biết ${N1[1]}${N1[2]} = ${a} cm, tính ${N2[1]}${N2[2]}.`,a:so(v)+' cm',n:v,fm:z=>so(z)+' cm',
    sp:TWOT([a,b,c],k,N1,N2,['g~'+N1[1]+N1[0]+N1[2]+'~1','g~'+N2[1]+N2[0]+N2[2]+'~1','l~'+N1[0]+N1[1]+'~'+c,'l~'+N1[0]+N1[2]+'~'+b,'l~'+N1[1]+N1[2]+'~'+a,'l~'+N2[0]+N2[1]+'~'+so(c*k),'l~'+N2[0]+N2[2]+'~'+so(b*k),'l~'+N2[1]+N2[2]+'~?']),
    g:`${N2[0]}${N2[1]} : ${N1[0]}${N1[1]} = ${so(c*k)} : ${c} = ${so(k)}; ${N2[0]}${N2[2]} : ${N1[0]}${N1[2]} = ${so(b*k)} : ${b} = ${so(k)}; ${GOC}${N1[0]} = ${GOC}${N2[0]}.\n⇒ Δ${N2.join('')} ∽ Δ${N1.join('')} (c.g.c), tỉ số ${so(k)}.\n${N2[1]}${N2[2]} = ${so(k)} · ${a} = ${so(v)} (cm).`}}]
 ],true);

 /* =============== Bài 31 – t8_xs8: xác suất của biến cố (tỉ số) =============== */
 const xsO=(c,n)=>{const r=frs(c,n),vs=new Set([c/n]),o=[r];for(const [p,q] of SH([[n-c,n],[c,n-c],[1,c],[c+1,n],[c,n+1],[c-1,n],[1,n],[c,2*n],[c+1,n+1],[1,n+1]])){if(o.length>=4)break;if(p<=0||q<=0||p>q||vs.has(p/q))continue;vs.add(p/q);o.push(frs(p,q))}return o};
 VA('8','t8_xs8',.12,[
  [4,()=>{const n=P([6,8,10,12,15,20]),ev=P(EVS(n)),L=listO(ev[1],n);if(!L.length||L.length===n)return null;const r=frs(L.length,n);
   return {q:`Một hộp có ${n} tấm thẻ cùng loại, đánh số từ 1 đến ${n}. Rút ngẫu nhiên một thẻ. Tính xác suất của biến cố "Số ghi trên thẻ ${ev[0]}".`,a:r,opts:xsO(L.length,n),...(n<=12?{sp:'b34_the:'+n}:{}),
    g:`Có ${n} kết quả có thể, đồng khả năng.\nKết quả thuận lợi: ${LS(L)} (${L.length} kết quả).\nP = ${L.length}/${n}${frs(L.length,n)!==L.length+'/'+n?' = '+r:''}.`}}],
  [3,()=>{const ev=P(EVS(6).filter(e=>!/bội của 5|chia hết cho 4/.test(e[0]))),L=listO(ev[1],6);if(!L.length||L.length===6)return null;const r=frs(L.length,6);
   return {q:`Gieo một con xúc xắc cân đối và đồng chất. Tính xác suất của biến cố "Số chấm xuất hiện ${ev[0]}".`,a:r,opts:xsO(L.length,6),sp:'xs:xucxac:1,2,3,4,5,6',g:`Có 6 kết quả có thể, đồng khả năng.\nKết quả thuận lợi: ${LS(L)} (${L.length} kết quả).\nP = ${L.length}/6${r!==L.length+'/6'?' = '+r:''}.`}}],
  [3,()=>{const M=SH(['đỏ','xanh','vàng','trắng','đen']).slice(0,R(2,3)),c=M.map(()=>R(1,8)),T=c.reduce((a,b)=>a+b,0),i=R(0,M.length-1),neg=R(0,2)===0,f=neg?T-c[i]:c[i],r=frs(f,T);
   return {q:`Một túi có ${M.map((m,j)=>c[j]+' viên bi '+m).join(', ')}; các viên bi có cùng kích thước và khối lượng. Lấy ngẫu nhiên một viên bi. Tính xác suất của biến cố "Lấy được viên bi ${neg?'không có màu '+M[i]:'màu '+M[i]}".`,a:r,opts:xsO(f,T),sp:'xs:tui:'+M.map((m,j)=>m+'='+c[j]).join(','),
    g:`Tổng số bi: ${c.join(' + ')} = ${T}; có ${T} kết quả đồng khả năng.\nSố kết quả thuận lợi: ${neg?`${T} – ${c[i]} = ${f}`:f}.\nP = ${f}/${T}${r!==f+'/'+T?' = '+r:''}.`}}],
  [2,()=>{const nam=R(10,24),nu=R(10,24),T=nam+nu,h=R(0,1),f=h?nu:nam,lp=P(['8A','8B','8C','8D']),r=frs(f,T);
   return {q:`Lớp ${lp} có ${nam} học sinh nam và ${nu} học sinh nữ. Chọn ngẫu nhiên một học sinh của lớp để làm lớp trưởng. Tính xác suất của biến cố "Học sinh được chọn là ${h?'nữ':'nam'}".`,a:r,opts:xsO(f,T),g:`Lớp có ${nam} + ${nu} = ${T} học sinh; mỗi bạn có khả năng được chọn như nhau.\nSố kết quả thuận lợi: ${f}.\nP = ${f}/${T}${r!==f+'/'+T?' = '+r:''}.`}}],
  [2,()=>{const n=P([6,8,10,12]),ev=P(EVS(n)),L=listO(ev[1],n);if(!L.length||L.length===n)return null;const r=frs(L.length,n);
   return {q:`Một tấm bìa hình tròn chia thành ${n} hình quạt bằng nhau, ghi các số từ 1 đến ${n}, có mũi tên cố định ở tâm. Quay tấm bìa một lần. Tính xác suất của biến cố "Mũi tên chỉ vào hình quạt ghi số ${ev[0]}".`,a:r,opts:xsO(L.length,n),sp:'xs:vong:'+[...Array(n)].map((_,i)=>i+1).join(','),
    g:`Có ${n} kết quả có thể, đồng khả năng.\nKết quả thuận lợi: ${LS(L)} (${L.length} kết quả).\nP = ${L.length}/${n}${r!==L.length+'/'+n?' = '+r:''}.`}}],
  [2,()=>{const T=P([20,25,30,40,50]),c=R(2,T-2),pq=frs(c,T);if(pq===c+'/'+T&&R(0,1))return null;const vat=P([['chiếc bút','bút xanh','bút đỏ'],['quả bóng','bóng trắng','bóng vàng'],['tấm thẻ','thẻ màu xanh','thẻ màu hồng']]);
   return {q:`Một hộp có ${T} ${vat[0]}, trong đó có ${c} ${vat[1]}, còn lại là ${vat[2]}. Lấy ngẫu nhiên một ${vat[0]}. Tính xác suất lấy được ${vat[2]}.`,a:frs(T-c,T),opts:xsO(T-c,T),g:`Số ${vat[2]}: ${T} – ${c} = ${T-c}.\nP = ${T-c}/${T}${frs(T-c,T)!==(T-c)+'/'+T?' = '+frs(T-c,T):''}.`}}]
 ],false,o=>{const m=String(o.q).match(/từ 1 đến (\d+)\..*bằng (\d+)\./);if(!m)return null;return [String(o.a)].concat(xsO(+m[2],+m[1]).slice(1))});

 /* =============== Nâng cao – t8_nc1: giá trị biểu thức bằng hằng đẳng thức =============== */
 VA('8','t8_nc1',.12,[
  [2,()=>{const S=P([100,200,50]),a=R(Math.ceil(S/2)+1,S-1),b=S-a,v=(a-b)*S;return {q:`Tính nhanh: ${a}² – ${b}²`,a:so(v),n:v,fm:so,g:`${a}² – ${b}² = (${a} – ${b})(${a} + ${b}) = ${a-b} · ${S} = ${so(v)}`}}],
  [2,()=>{const S=P([100,200,1000,50]),a=R(11,S-11),b=S-a,v=S*S;return {q:`Tính nhanh: ${a}² + 2 · ${a} · ${b} + ${b}²`,a:so(v),n:v,fm:so,g:`= (${a} + ${b})² = ${S}² = ${so(v)}`}}],
  [2,()=>{const d=P([10,20,100]),b=R(11,99),a=b+d,v=d*d;return {q:`Tính nhanh: ${a}² – 2 · ${a} · ${b} + ${b}²`,a:so(v),n:v,fm:so,g:`= (${a} – ${b})² = ${d}² = ${so(v)}`}}],
  [3,()=>{let s,p;let ok=false;for(let i=0;i<30;i++){s=R(-10,12);p=R(-20,30);if(s*s>=4*p&&s!==0&&p!==0){ok=true;break}}if(!ok)return null;const t=R(0,3),sp=s<0?'('+so(s)+')':String(s),pp=p<0?'('+so(p)+')':String(p);
   if(t===0){const v=s*s-2*p;return {q:`Cho x + y = ${so(s)} và xy = ${so(p)}. Tính x² + y².`,a:so(v),n:v,fm:so,g:`x² + y² = (x + y)² – 2xy = ${sp}² – 2 · ${pp} = ${s*s} ${p<0?'+':'–'} ${Math.abs(2*p)} = ${so(v)}`}}
   if(t===1){const v=s*s-4*p;return {q:`Cho x + y = ${so(s)} và xy = ${so(p)}. Tính (x – y)².`,a:so(v),n:v,fm:so,g:`(x – y)² = (x + y)² – 4xy = ${sp}² – 4 · ${pp} = ${s*s} ${p<0?'+':'–'} ${Math.abs(4*p)} = ${so(v)}`}}
   if(t===2){const v=s**3-3*p*s;return {q:`Cho x + y = ${so(s)} và xy = ${so(p)}. Tính x³ + y³.`,a:so(v),n:v,fm:so,g:`x³ + y³ = (x + y)³ – 3xy(x + y) = ${sp}³ – 3 · ${pp} · ${sp} = ${so(s**3)} ${-3*p*s<0?'–':'+'} ${so(Math.abs(3*p*s))} = ${so(v)}`}}
   const d=R(1,10),q0=R(-20,30),v=d*d+2*q0,qq=q0<0?'('+so(q0)+')':String(q0);if(q0===0||d*d+4*q0<0)return null;return {q:`Cho x – y = ${d} và xy = ${so(q0)}. Tính x² + y².`,a:so(v),n:v,fm:so,g:`x² + y² = (x – y)² + 2xy = ${d}² + 2 · ${qq} = ${d*d} ${q0<0?'–':'+'} ${Math.abs(2*q0)} = ${so(v)}`}}],
  [2,()=>{const a=R(1,9)*P([1,-1]),c=R(-20,40),m=c-a*a,t=R(0,1);if(m===0)return null;
   if(t)return {q:`Tìm giá trị nhỏ nhất của biểu thức A = ${PL([[1,'x²'],[-2*a,'x'],[c,'']])}.`,a:so(m),n:m,fm:so,g:`A = x² ${dau(-a)} ${Math.abs(2*a)}x + ${a*a} ${m<0?'–':'+'} ${Math.abs(m)} = (x ${dau(-a)} ${Math.abs(a)})² ${m<0?'–':'+'} ${Math.abs(m)} ≥ ${so(m)}\nDấu "=" xảy ra khi x = ${so(a)}. Giá trị nhỏ nhất của A là ${so(m)}.`};
   return {q:`Tìm giá trị của x để biểu thức A = ${PL([[1,'x²'],[-2*a,'x'],[c,'']])} đạt giá trị nhỏ nhất.`,a:'x = '+so(a),n:a,fm:z=>'x = '+so(z),g:`A = (x ${dau(-a)} ${Math.abs(a)})² ${m<0?'–':'+'} ${Math.abs(m)} ≥ ${so(m)}\nA nhỏ nhất khi x ${dau(-a)} ${Math.abs(a)} = 0 ⇔ x = ${so(a)}.`}}],
  [2,()=>{const N=P([10,20,100]),s=P([1,-1]),m=N+s,v=N**3;return {q:`Tính nhanh: ${m}³ ${dau(-s)} 3 · ${m}² + 3 · ${m} ${dau(-s)} 1`,a:so(v),n:v,fm:so,g:`= (${m} ${dau(-s)} 1)³ = ${N}³ = ${so(v)}`}}],
  [2,()=>{const N=P([30,40,50,100,200]),b=R(1,4),v=N*N-b*b,t=R(0,1);if(t)return {q:`Tính nhanh: ${N-b} · ${N+b} + ${b*b}`,a:so(N*N),n:N*N,fm:so,g:`${N-b} · ${N+b} = ${N}² – ${b}² = ${so(v)}\n⇒ ${so(v)} + ${b*b} = ${so(N*N)}`};
   const x=N+b,y=N-b;return {q:`Tính giá trị biểu thức (x + y)² – (x – y)² tại x = ${x}, y = ${y}.`,a:so(4*x*y),n:4*x*y,fm:so,g:`(x + y)² – (x – y)² = 4xy = 4 · ${x} · ${y} = ${so(4*x*y)}`}}]
 ]);

 /* dạng cũ t8_nc1 ghi đáp án "(a-b)(a+b) = …" bằng dấu "-" → chuẩn hoá: đáp án là số, lời giải dùng dấu "–" */
 {const s=G('8','t8_nc1');if(s){const g1=s.gen;s.gen=function(){const o=g1.call(this);if(o&&!o._v&&typeof o.n==='number'){const m=String(o.q).match(/(\d+)² – (\d+)²/);if(m){const a=+m[1],b=+m[2];o.a=so(o.n);o.g=`${a}² – ${b}² = (${a} – ${b})(${a} + ${b}) = ${a-b} · ${a+b} = ${so(o.n)}`}}return o}}}

 /* =============== Bài 26 – t8_nc2: giải bài toán bằng cách lập phương trình – chuyển động (luôn có hình) =============== */
 const VT=[30,36,40,42,45,48,50,54,60];
 VA('8','t8_nc2',.12,[
  [3,()=>{let v1,v2,d,t1,t2;for(let i=0;i<40;i++){v1=P(VT);v2=P(VT);if(v1===v2)continue;d=P([60,90,120,150,180,180,240]);t1=d/v1;t2=d/v2;if(Number.isInteger(t1*2)&&Number.isInteger(t2*2)&&d<=300)break;d=0}if(!d)return null;const T=t1+t2;
   return {q:`Một người đi xe máy từ A đến B với vận tốc ${v1} km/h, rồi quay về A với vận tốc ${v2} km/h. Tổng thời gian đi và về là ${so(T)} giờ. Tính quãng đường AB.`,a:`AB = ${d} km`,n:d,fm:z=>'AB = '+so(z)+' km',sp:H11({A:[0,0],B:[6,0]},['s~AB','l~AB~?~-1','c~Lượt đi: '+v1+' km/h, lượt về: '+v2+' km/h','c~Tổng thời gian đi và về: '+so(T)+' giờ']),
    g:`Gọi x (km) là quãng đường AB (x > 0).\nThời gian đi: x/${v1} (giờ); thời gian về: x/${v2} (giờ).\nTa có phương trình: x/${v1} + x/${v2} = ${so(T)}\n⇒ x · ${frs(v1+v2,v1*v2)} = ${so(T)} ⇒ x = ${d} (thỏa mãn).\nVậy AB = ${d} km.`}}],
  [3,()=>{const v1=P(VT),v2=P(VT),t=P([1,1.5,2,2.5,3]),d=(v1+v2)*t;if(d>400||!Number.isInteger(d))return null;const h=R(0,1),ac=v1*t,r=d>0?ac/d:0.5;
   if(h)return {q:`Hai xe khởi hành cùng lúc từ A và B, đi ngược chiều nhau. Xe đi từ A có vận tốc ${v1} km/h, xe đi từ B có vận tốc ${v2} km/h. Quãng đường AB dài ${d} km. Hỏi sau bao lâu hai xe gặp nhau?`,a:so(t)+' giờ',n:t,fm:z=>so(z)+' giờ',sp:`b29_cd:${d} km|${v1} km/h|${v2} km/h||${r.toFixed(2)}|Sau ? giờ hai xe gặp nhau`,
    g:`Gọi x (giờ) là thời gian từ lúc khởi hành đến lúc gặp nhau (x > 0).\nQuãng đường hai xe đi được: ${v1}x và ${v2}x (km).\nTa có phương trình: ${v1}x + ${v2}x = ${d} ⇒ ${v1+v2}x = ${d} ⇒ x = ${so(t)} (thỏa mãn).\nVậy sau ${so(t)} giờ hai xe gặp nhau.`};
   return {q:`Hai xe khởi hành cùng lúc từ A và B, đi ngược chiều nhau và gặp nhau tại C. Xe đi từ A có vận tốc ${v1} km/h, xe đi từ B có vận tốc ${v2} km/h, quãng đường AB dài ${d} km. Tính quãng đường AC.`,a:`AC = ${so(ac)} km`,n:ac,fm:z=>'AC = '+so(z)+' km',sp:`b29_cd:${d} km|${v1} km/h|${v2} km/h|?|${r.toFixed(2)}|`,
    g:`Gọi x (giờ) là thời gian đến lúc gặp nhau (x > 0). Ta có: ${v1}x + ${v2}x = ${d} ⇒ x = ${so(t)}.\nAC = ${v1} · ${so(t)} = ${so(ac)} (km).`}}],
  [2,()=>{const v1=P([30,36,40,45]),v2=v1+P([10,12,15,20]),t0=P([1,1.5,2]),x=v1*t0/(v2-v1);if(!Number.isInteger(x*2))return null;const s0=v1*t0;
   return {q:`Lúc 6 giờ, một xe máy đi từ A với vận tốc ${v1} km/h. Sau ${so(t0)} giờ, một ô tô cũng đi từ A cùng chiều với xe máy với vận tốc ${v2} km/h. Hỏi ô tô đi bao lâu thì đuổi kịp xe máy?`,a:so(x)+' giờ',n:x,fm:z=>so(z)+' giờ',sp:`b34_cd:${v2} km/h:? giờ:đuổi kịp xe máy (${v1} km/h)`,
    g:`Gọi x (giờ) là thời gian ô tô đi đến lúc đuổi kịp (x > 0).\nKhi đó ô tô đi ${v2}x (km); xe máy đi ${v1}(x + ${so(t0)}) (km).\nTa có phương trình: ${v2}x = ${v1}(x + ${so(t0)}) ⇒ ${v2-v1}x = ${so(s0)} ⇒ x = ${so(x)} (thỏa mãn).\nVậy ô tô đi ${so(x)} giờ thì đuổi kịp.`}}],
  [2,()=>{let v,dv,dt,d;for(let i=0;i<40;i++){v=P([30,40,45,50,60]);dv=P([5,10,15,20]);dt=P([0.5,1]);d=dt*v*(v+dv)/dv;if(Number.isInteger(d)&&d<=360&&Number.isInteger(d/v*2)&&Number.isInteger(d/(v+dv)*2))break;d=0}if(!d)return null;
   return {q:`Một ô tô dự định đi từ A đến B với vận tốc ${v} km/h. Thực tế ô tô đi với vận tốc ${v+dv} km/h nên đến B sớm hơn dự định ${dt===0.5?'30 phút':'1 giờ'}. Tính quãng đường AB.`,a:`AB = ${d} km`,n:d,fm:z=>'AB = '+so(z)+' km',sp:`b34_cd:${v+dv} km/h (dự định ${v} km/h):sớm hơn dự định ${dt===0.5?'30 phút':'1 giờ'}:?`,
    g:`Gọi x (km) là quãng đường AB (x > 0).\nThời gian dự định: x/${v} (giờ); thời gian thực tế: x/${v+dv} (giờ).\nTa có phương trình: x/${v} – x/${v+dv} = ${so(dt)}\n⇒ x · ${frs(dv,v*(v+dv))} = ${so(dt)} ⇒ x = ${d} (thỏa mãn).\nVậy AB = ${d} km.`}}],
  [2,()=>{let u,t1,t2,d;for(let i=0;i<40;i++){u=P([2,3,4]);t1=P([2,3,4,5]);t2=t1+P([1,2]);d=2*u*t1*t2/(t2-t1);if(Number.isInteger(d)&&d<=200)break;d=0}if(!d)return null;
   return {q:`Một ca nô xuôi dòng từ bến A đến bến B hết ${t1} giờ và ngược dòng từ B về A hết ${t2} giờ. Biết vận tốc dòng nước là ${u} km/h. Tính khoảng cách giữa hai bến A và B.`,a:`AB = ${d} km`,n:d,fm:z=>'AB = '+so(z)+' km',sp:H11({A:[0,0],B:[6,0]},['s~AB','l~AB~?~-1','c~Xuôi dòng A → B: '+t1+' giờ, ngược dòng B → A: '+t2+' giờ','c~Vận tốc dòng nước: '+u+' km/h']),
    g:`Gọi x (km) là khoảng cách AB (x > 0).\nVận tốc xuôi dòng: x/${t1} (km/h); ngược dòng: x/${t2} (km/h).\nHiệu vận tốc xuôi và ngược bằng 2 lần vận tốc dòng nước: x/${t1} – x/${t2} = ${2*u}\n⇒ x · ${frs(t2-t1,t1*t2)} = ${2*u} ⇒ x = ${d} (thỏa mãn).\nVậy AB = ${d} km.`}}],
  [2,()=>{const v=P(VT),t=P([1.5,2,2.5,3,3.5,4]),d=v*t;if(!Number.isInteger(d))return null;const h=R(0,1);
   if(h)return {q:`Một ô tô đi từ A đến B hết ${so(t)} giờ. Biết quãng đường AB dài ${d} km. Tính vận tốc của ô tô (giải bằng cách lập phương trình).`,a:v+' km/h',n:v,fm:z=>so(z)+' km/h',sp:`b34_cd:? km/h:${so(t)} giờ:${d} km`,g:`Gọi x (km/h) là vận tốc ô tô (x > 0).\nTa có phương trình: ${so(t)}x = ${d} ⇒ x = ${v} (thỏa mãn).\nVậy vận tốc ô tô là ${v} km/h.`};
   return {q:`Một người đi xe máy từ A đến B với vận tốc ${v} km/h hết ${so(t)} giờ. Tính quãng đường AB (giải bằng cách lập phương trình với ẩn là quãng đường).`,a:`AB = ${d} km`,n:d,fm:z=>'AB = '+so(z)+' km',sp:`b34_cd:${v} km/h:${so(t)} giờ:?`,g:`Gọi x (km) là quãng đường AB (x > 0).\nThời gian đi: x/${v} (giờ). Ta có phương trình: x/${v} = ${so(t)} ⇒ x = ${d} (thỏa mãn).\nVậy AB = ${d} km.`}}]
 ],true);
})();
;
/* va_9.js – vá bộ sinh Toán cũ lớp 9: tăng biến tấu, thêm trắc nghiệm, giữ hình và lời giải. Tự biên soạn theo dạng bài SGK Toán 9 – KNTT (chỉ học DẠNG, không chép chữ/ảnh SGK).
   Mỗi bộ: giữ dạng cũ (g0, ~12–15%), thêm nhiều dạng mới đúng bài; câu mới tự mang hình (img + imgId) khi bộ cũ có hình, lời giải (g), phương án TN (n/fm hoặc opts).
   Câu mới gắn cờ _v → luật HG/SG cũ (đọc chữ trong đề bằng regex) không áp lên câu mới. Mọi vòng lặp có giới hạn. */
(function(){if(typeof TOAN==='undefined')return;const G=(L,id)=>(TOAN[L]||[]).find(s=>s.id===id);
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[Math.floor(Math.random()*a.length)];
 const SH=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
 /* số: dấu phẩy thập phân, khoảng trắng nghìn, dấu trừ "–" */
 const so=x=>{x=Math.round(x*1000)/1000;const ng=x<0;let [i,d]=String(Math.abs(x)).split('.');if(i.length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (ng?'–':'')+i+(d?','+d:'')};
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);for(let k=0;k<60&&b;k++){const t=a%b;a=b;b=t}return a||1};
 const frs=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q);p/=g;q/=g;return q===1?so(p):(p<0?'–':'')+Math.abs(p)+'/'+q};
 const HM=sp=>{try{return (typeof anhTheoMa==='function'&&anhTheoMa(sp))||''}catch(e){return ''}};
 const U=(r,ds)=>{const o=[String(r)];for(const d of ds){if(o.length>=4)break;const t=d==null?'':String(d);if(t&&!o.includes(t))o.push(t)}return o};
 const DS=['Đúng','Sai'],CK=['Có','Không'];
 const boc=id=>{if(typeof HG!=='undefined'){const h=HG[id];HG[id]=it=>it&&it._v?'':(typeof h==='function'?h(it):'')}
  if(typeof SG!=='undefined'){const s=SG[id];SG[id]=it=>it&&it._v?null:(typeof s==='function'?s(it):null)}};
 const I=o=>{o._v=1;if(o.sp){const sp=o.sp.startsWith('@img:')?o.sp:'@img:'+o.sp;const im=HM(sp);if(im){o.img=im;o.imgId=sp}delete o.sp}return o};
 /* Dấu căn: CSS .can của app vẽ móc căn sát ngay sau ký tự đứng trước → móc căn đè/cắt qua chữ số, chữ, dấu ngoặc (vd 5√3, a√3, (√5).
    Chèn khoảng trắng 1/6 em (U+2006 – bộ chấm bỏ mọi khoảng trắng nên không ảnh hưởng chấm điểm) trước √; phân số k√m/d viết (k√m)/d để tử số vẫn xếp chồng đủ "k√m"
    (dạng có ngoặc chỉ dùng ở đề, lời giải, và đáp án của câu có opts – câu có opts luôn chấm theo phương án nên không lệch). */
 const SP6=' ';
 const FX=(t,ngoac)=>{if(typeof t!=='string'||t.indexOf('√')<0)return t;
  /* v15.9.141: app đã vẽ dấu căn kéo dài (CSS .can mới) và xếp chồng k√m/d đúng → bỏ ngoặc và khoảng trắng chèn thêm */
  t=t.replace(/(^|[^\d,.])1√/g,'$1√');/* hệ số 1 không viết: 1√3 → √3 */
  return t};
 /* cách viết: không viết hệ số 1 trước π ("1π" → "π"); lời giải bỏ lặp "a/b = a/b" khi phân số đã tối giản, bỏ dòng trống cuối */
 const PI1=t=>typeof t==='string'?t.replace(/(^|[^\d,.])1π/g,'$1π'):t;
 const GX=g=>PI1(String(g).replace(/\n+$/,'').replace(/(^|[^\d\/,])(\d+\/\d+) = \2(?![\d\/,])/g,'$1$2'));
 /* sửa dạng cũ (giữ nguyên đề, chỉ thêm phương án hợp lí):
    – t9_hinhcau: đáp án làm tròn 2 chữ số nhưng nhiễu tự tạo có "268 cm³" (cũng là cách làm tròn của đáp án) → tự cho phương án là các lỗi sai thường gặp;
    – t9_xs9: nhiễu tự tạo có xác suất > 1 (3/2), phân số chưa rút gọn (2/2, 14/20) → tự cho phương án hợp lí. */
 const CU=(r,id)=>{try{
  if(id==='t9_hinhcau'&&!r.opts&&typeof r.q==='string'){const m=r.q.match(/bán kính (\d+) cm \(V = 4\/3 πr³, lấy π ≈ 3,14\)/);if(m){const R0=+m[1],f=v=>so(Math.round(v*100)/100)+' cm³',ds=[3.14*R0**3,4/3*3.14*R0**2,4*3.14*R0**2,4/3*3.14*R0**3*2];
    const a=String(r.a);r.opts=U(a,SH(ds.map(f)).filter(x=>x!==a));if(!/làm tròn/.test(r.q))r.q=r.q.replace('lấy π ≈ 3,14).','lấy π ≈ 3,14; làm tròn kết quả đến hàng phần trăm).')}}
  if(id==='t9_xs9'&&!r.opts&&typeof r.q==='string'){const m=r.q.match(/có (\d+) quả cầu .*không lớn hơn (\d+)/);if(m){const n=+m[1],k=+m[2],va=k/n,c=[[n-k,n],[k-1,n],[k+1,n],[k,n+1],[1,n],[k,2*n]];const o=[String(r.a)],vs=[va];
    for(let t=0;t<c.length&&o.length<4;t++){const [x,y]=c[t];if(x<=0||x>=y)continue;const v=x/y;if(vs.some(w=>Math.abs(w-v)<1e-9))continue;vs.push(v);o.push(frs(x,y))}if(o.length>=3)r.opts=o}}
 }catch(e){}};
 const FXI=(r,moi,id)=>{if(!r||typeof r!=='object')return r;
  if(!moi){/* dạng cũ: luật HG/SG/LG đọc đề → không sửa đề; tự lấy lời giải LG trước rồi mới chỉnh cách viết đáp án/phương án/lời giải */
   CU(r,id);const coCan=[r.a,r.g,...(r.opts||[])].some(x=>typeof x==='string'&&/[^\s]√/.test(x));if(!coCan)return r;
   if(!r.g&&typeof LG!=='undefined'&&typeof LG[id]==='function'){try{r.g=String(LG[id](r)||'')}catch(e){}}if(!r.g)delete r.g;
   /* dạng cũ t9_biencan có phương án √v bằng đúng giá trị đáp án (2 phương án đúng) → thay bằng nhiễu khác giá trị */
   if(Array.isArray(r.opts)){const kv=x=>{const m=String(x).match(/^(\d*)√(\d+)$/);return m?(+(m[1]||1))*Math.sqrt(+m[2]):null},va=kv(r.a),ma=String(r.a).match(/^(\d*)√(\d+)$/);
    if(va!=null&&ma){const k=+(ma[1]||1),m=+ma[2];let c=[`${k+1}√${m}`,`${k*k}√${m}`,`${k}√${k*m}`,`${Math.max(1,k-1)===1?'':Math.max(1,k-1)}√${m}`];
     r.opts=r.opts.map(o=>{const v=kv(o);if(String(o)!==String(r.a)&&v!=null&&Math.abs(v-va)<1e-9){for(let t=0;t<c.length;t++){const x=c[t],w=kv(x);if(w!=null&&Math.abs(w-va)>1e-9&&!r.opts.includes(x)){c=c.filter(y=>y!==x);return x}}}return o});r.opts=[...new Set(r.opts.map(String))];for(let t=0;t<c.length&&r.opts.length<4;t++){const w=kv(c[t]);if(w!=null&&Math.abs(w-va)>1e-9&&!r.opts.includes(c[t]))r.opts.push(c[t])}}}}
  else{r.q=PI1(FX(r.q,1));if(typeof r.g==='string')r.g=GX(r.g);if(typeof r.a==='string')r.a=PI1(r.a);if(Array.isArray(r.opts))r.opts=r.opts.map(PI1)}
  const mc=Array.isArray(r.opts);r.a=FX(r.a,mc);if(mc)r.opts=r.opts.map(o=>FX(o,1));if(typeof r.g==='string')r.g=FX(r.g,1);
  if(typeof r.fm==='function'){const f0=r.fm;r.fm=z=>FX(f0(z),0)}return r};
 /* VA: thay gen – giữ dạng cũ (g0) với xác suất p; còn lại chọn một dạng mới theo trọng số. needImg: bộ cũ luôn có hình → câu mới thiếu hình thì sinh lại */
 const VA=(L,id,p,ds,needImg)=>{const s=G(L,id);if(!s)return;const g0=s.gen;boc(id);const W=ds.reduce((t,d)=>t+d[0],0);
  s.gen=function(){if(Math.random()<p)return FXI(g0.call(this),0,id);for(let k=0;k<40;k++){let x=Math.random()*W,fn=ds[ds.length-1][1];for(const d of ds){if(x<d[0]){fn=d[1];break}x-=d[0]}let r=null;try{r=fn()}catch(e){r=null}
   if(r&&r.q!=null&&r.a!=null){I(r);if(!needImg||r.img)return FXI(r,1)}}return FXI(g0.call(this),0,id)}};
 const r3=v=>Math.round(v*1000)/1000;
 /* đổi đơn vị độ dài cm → dm/m nhất quán trong đề, đáp án, phương án, lời giải, nhãn hình */
 const DV=o=>{if(!o)return o;const u=P(['cm','cm','dm','m']);if(u==='cm')return o;const f=t=>typeof t==='string'?t.replace(/(\d|\?|π|√\d+) cm(?=[²³]?)/g,'$1 '+u).replace(/\(cm([²³]?)\)/g,'('+u+'$1)'):t;o.q=f(o.q);o.a=f(o.a);o.g=f(o.g);if(o.opts)o.opts=o.opts.map(f);if(o.sp)o.sp=f(o.sp);if(o.fm){const fm=o.fm;o.fm=z=>f(fm(z))}return o};
 /* căn: k√m (m không còn thừa số chính phương) */
 const rad=n=>{let k=1,m=n;for(let d=2;d*d<=m&&d<100;d++){for(let t=0;t<20&&m%(d*d)===0;t++){m/=d*d;k*=d}}return [k,m]};
 const RT=(k,m)=>m===1?so(k):(k===1?'':k===-1?'–':so(k))+'√'+m;
 const RF=(k,m,d)=>{const g=gcd(k,d);k/=g;d/=g;return d===1?RT(k,m):RT(k,m)+'/'+d};
 const TRIP=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[12,16,20],[20,21,29],[15,20,25],[9,40,41]];
 const TEN3=[['A','B','C'],['D','E','F'],['M','N','P'],['H','I','K'],['E','F','G'],['Q','R','S']];
 const TEN3X=TEN3.filter(t=>!t.some(x=>'HIO'.includes(x)));
 const TENP=['An','Bình','Chi','Dũng','Hà','Hùng','Lan','Mai','Minh','Nam','Ngọc','Phương','Quân','Thảo','Trang','Tuấn'];
 /* hình hh: tam giác vuông tại V (V gốc, P trên trục ngang, Q trên trục đứng) */
 const RTI=(nm,x,y,L)=>{L=L||{};const [V,Pn,Q]=nm;let s=`${V} 0 0;${Pn} ${r3(x)} 0;${Q} 0 ${r3(y)};!s ${V}-${Pn} ${Pn}-${Q} ${Q}-${V};!r ${V} ${Pn} ${Q}`;
  if(L.vp)s+=`;!l ${V} ${Pn} ${L.vp}`;if(L.vq)s+=`;!l ${V} ${Q} ${L.vq}`;if(L.pq)s+=`;!l ${Pn} ${Q} ${L.pq}`;
  if(L.aP)s+=`;!a ${Q} ${Pn} ${V} 1 ${L.aP}`;if(L.aQ)s+=`;!a ${V} ${Q} ${Pn} 2 ${L.aQ}`;return 'hh:'+s};
 const CIRC=(O,r,lab,deg)=>`hh:${O} 0 0;_A pol ${O} ${r} ${deg==null?30:deg};!c ${O} ${r};!s ${O}-_A;!l ${O} _A ${lab};!dot ${O}`;

 /* =============== Bài 12 – t9_hethuccg: hệ thức giữa cạnh và góc trong tam giác vuông =============== */
 {const SIN={30:[1,1,2],45:[1,2,2],60:[1,3,2]},COS={30:[1,3,2],45:[1,2,2],60:[1,1,2]},TAN={30:[1,3,3],45:[1,1,1],60:[1,3,1]};
  const tx=(f,a)=>{const v=f[a];return RF(v[0],v[1],v[2])};
  VA('9','t9_hethuccg',.12,[
   [4,()=>{/* biết cạnh huyền + góc đặc biệt → cạnh góc vuông */const nm=P(TEN3),[A,B,C]=nm,al=P([30,45,60]),k=R(2,15),bc=al===45?k:2*k,dd=R(0,1);
    const f=dd?SIN:COS,v=f[al],k2=bc*v[0],r=RF(k2,v[1],v[2]),side=dd?A+C:A+B,fn=dd?'sin':'cos',ans=r+' cm';
    const sai=[RF(bc*(dd?COS:SIN)[al][0],(dd?COS:SIN)[al][1],(dd?COS:SIN)[al][2])+' cm',so(bc*2)+' cm',RT(bc,v[1]===1?3:v[1])+' cm',RF(bc,3,3)+' cm',so(bc)+' cm'];
    return {q:`Cho tam giác ${A}${B}${C} vuông tại ${A} có ${B}${C} = ${bc} cm, góc ${B} = ${al}°. Tính độ dài cạnh ${side}.`,a:ans,opts:U(ans,SH(sai)),
     sp:RTI(nm,bc*Math.cos(al*Math.PI/180),bc*Math.sin(al*Math.PI/180),{pq:bc+' cm',aP:al+'°',[dd?'vq':'vp']:'?'}),
     g:`${side} là cạnh góc vuông ${dd?'đối':'kề'} với góc ${B}.\n${side} = ${B}${C} · ${fn} ${B} = ${bc} · ${fn} ${al}° = ${bc} · ${tx(f,al)} = ${r} (cm).`}}],
   [3,()=>{/* biết cạnh kề + góc → cạnh đối (tan) */const nm=P(TEN3),[A,B,C]=nm,al=P([30,45,60]),k=al===30?3*R(1,6):R(2,15),v=TAN[al],r=RF(k*v[0],v[1],v[2]),ans=r+' cm';
    return {q:`Cho tam giác ${A}${B}${C} vuông tại ${A} có ${A}${B} = ${k} cm và góc ${B} = ${al}°. Tính ${A}${C}.`,a:ans,opts:U(ans,SH([RF(k,3,1)+' cm',RF(k,3,3)+' cm',so(2*k)+' cm',so(k)+' cm',RF(k,2,1)+' cm',RF(k,3,2)+' cm'])),
     sp:RTI(nm,k,k*Math.tan(al*Math.PI/180),{vp:k+' cm',vq:'?',aP:al+'°'}),
     g:`${A}${C} = ${A}${B} · tan ${B} = ${k} · tan ${al}° = ${k} · ${RF(v[0],v[1],v[2])} = ${r} (cm).`}}],
   [3,()=>{/* biết cạnh đối + góc → cạnh huyền */const nm=P(TEN3),[A,B,C]=nm,al=P([30,45,60]),k=al===60?3*R(1,6):R(2,15);let r,gg;
    if(al===30){r=so(2*k);gg=`${B}${C} = ${A}${C} : sin 30° = ${k} : 1/2 = ${r} (cm).`}else if(al===45){r=RT(k,2);gg=`${B}${C} = ${A}${C} : sin 45° = ${k} : √2/2 = ${r} (cm).`}else{r=RF(2*k,3,3);gg=`${B}${C} = ${A}${C} : sin 60° = ${k} : √3/2 = ${2*k}/√3 = ${r} (cm).`}
    const ans=r+' cm';return {q:`Tam giác ${A}${B}${C} vuông tại ${A}, góc ${B} = ${al}°, cạnh ${A}${C} = ${k} cm. Tính độ dài cạnh huyền ${B}${C}.`,a:ans,opts:U(ans,SH([so(2*k)+' cm',RT(k,2)+' cm',RF(2*k,3,3)+' cm',RF(k,3,2)+' cm',so(k)+' cm',RT(2*k,3)+' cm'])),
     sp:RTI(nm,k/Math.tan(al*Math.PI/180),k,{vq:k+' cm',pq:'?',aP:al+'°'}),g:gg}}],
   [3,()=>{/* MTCT: làm tròn */const nm=P(TEN3),[A,B,C]=nm,al=P([20,25,28,32,35,38,40,42,48,50,52,55,58,62,65,68,70]),bc=R(5,30),dd=R(0,1),v=bc*(dd?Math.sin:Math.cos)(al*Math.PI/180),rv=Math.round(v*10)/10;
    if(Math.abs(v*10-Math.floor(v*10)-0.5)<0.02)return null;const side=dd?A+C:A+B;
    return {q:`Tam giác ${A}${B}${C} vuông tại ${A} có ${B}${C} = ${bc} cm, góc ${B} = ${al}°. Tính ${side} (làm tròn đến chữ số thập phân thứ nhất).`,a:so(rv)+' cm',n:rv,fm:z=>so(z)+' cm',
     sp:RTI(nm,bc*Math.cos(al*Math.PI/180),bc*Math.sin(al*Math.PI/180),{pq:bc+' cm',aP:al+'°',[dd?'vq':'vp']:'?'}),
     g:`${side} = ${B}${C} · ${dd?'sin':'cos'} ${B} = ${bc} · ${dd?'sin':'cos'} ${al}° ≈ ${so(Math.round(v*1000)/1000)} ≈ ${so(rv)} (cm).`}}],
   [3,()=>{/* hai cạnh góc vuông → góc */const t=P(TRIP),k=R(1,2),nm=P(TEN3),[A,B,C]=nm,sw=R(0,1),ab=(sw?t[1]:t[0])*k,ac=(sw?t[0]:t[1])*k,d=Math.atan(ac/ab)*180/Math.PI,rd=Math.round(d);
    if(Math.abs(d-Math.floor(d)-0.5)<0.05)return null;
    return {q:`Cho tam giác ${A}${B}${C} vuông tại ${A} có ${A}${B} = ${ab} cm, ${A}${C} = ${ac} cm. Tính số đo góc ${B} (làm tròn đến độ).`,a:rd+'°',n:rd,fm:z=>z+'°',
     sp:RTI(nm,ab,ac,{vp:ab+' cm',vq:ac+' cm',aP:'?'}),g:`tan ${B} = ${A}${C}/${A}${B} = ${ac}/${ab} = ${frs(ac,ab)}.\nDùng MTCT: góc ${B} ≈ ${so(Math.round(d*100)/100)}° ≈ ${rd}°.`}}],
   [3,()=>{/* thực tế */const h=R(0,2);
    if(h===0){const L=P([3,4,5,6,8]),al=P([60,62,65,68,70,72,75]),v=L*Math.sin(al*Math.PI/180),rv=Math.round(v*100)/100;if(Math.abs(v*100-Math.floor(v*100)-0.5)<0.02)return null;
     return {q:`Một chiếc thang dài ${L} m dựa vào tường, thang tạo với mặt đất một góc ${al}°. Hỏi đầu trên của thang chạm tường ở độ cao bao nhiêu mét so với mặt đất (làm tròn đến chữ số thập phân thứ hai)?`,a:so(rv)+' m',n:rv,fm:z=>so(z)+' m',
      sp:RTI(['H','B','A'],L*Math.cos(al*Math.PI/180),v,{pq:L+' m',aP:al+'°',vq:'?'}),g:`Gọi AB là thang, AH là độ cao cần tìm (tam giác ABH vuông tại H).\nAH = AB · sin B = ${L} · sin ${al}° ≈ ${so(rv)} (m).`}}
    if(h===1){const x=R(8,30),al=P([30,32,35,38,40,42,45,48,50,52,55]),v=x*Math.tan(al*Math.PI/180),rv=Math.round(v*10)/10;if(Math.abs(v*10-Math.floor(v*10)-0.5)<0.02)return null;
     return {q:`Bóng của một cột cờ trên mặt đất dài ${x} m, tia nắng mặt trời tạo với mặt đất một góc ${al}°. Tính chiều cao của cột cờ (làm tròn đến chữ số thập phân thứ nhất).`,a:so(rv)+' m',n:rv,fm:z=>so(z)+' m',
      sp:RTI(['A','B','C'],x,v,{vp:x+' m',vq:'?',aP:al+'°'}),g:`Gọi AC là cột cờ, AB là bóng (tam giác ABC vuông tại A).\nAC = AB · tan B = ${x} · tan ${al}° ≈ ${so(rv)} (m).`}}
    const d=P([200,250,300,400,500,600]),al=P([10,12,15,18,20,25]),v=d*Math.sin(al*Math.PI/180),rv=Math.round(v);if(Math.abs(v-Math.floor(v)-0.5)<0.05)return null;
    return {q:`Một máy bay cất cánh theo phương tạo với mặt đất một góc ${al}°. Sau khi bay được ${d} m theo phương đó thì máy bay ở độ cao bao nhiêu mét (làm tròn đến hàng đơn vị)?`,a:so(rv)+' m',n:rv,fm:z=>so(z)+' m',
     sp:RTI(['H','A','B'],d*Math.cos(al*Math.PI/180),v,{pq:d+' m',aP:al+'°',vq:'?'}),g:`Gọi A là điểm cất cánh, B là vị trí máy bay, H là hình chiếu của B trên mặt đất.\nBH = AB · sin A = ${d} · sin ${al}° ≈ ${so(rv)} (m).`}}]
  ],true);}

 /* =============== Bài 13 – t9_dtron13: mở đầu về đường tròn =============== */
 VA('9','t9_dtron13',.12,[
  [4,()=>{const O=P(['O','O','I','K']),r=P([2,3,4,5,6,7,8,9,10,12,15]),d=P([r-R(1,Math.min(r-1,3)),r,r,r+R(1,4),r-0.5,r+0.5,r+1.5]),M=P(['M','N','A','E']);if(d<=0)return null;
   const ans=d<r?`${M} nằm trong đường tròn (${O})`:d===r?`${M} nằm trên đường tròn (${O})`:`${M} nằm ngoài đường tròn (${O})`;
   return {q:`Cho đường tròn (${O}; ${r} cm) và điểm ${M} với ${O}${M} = ${so(d)} cm. Xác định vị trí của điểm ${M} đối với đường tròn.`,a:ans,opts:[`${M} nằm trong đường tròn (${O})`,`${M} nằm trên đường tròn (${O})`,`${M} nằm ngoài đường tròn (${O})`],
    sp:CIRC(O,r,'R = '+r+' cm',P([30,60,120,150])),g:`So sánh ${O}${M} = ${so(d)} cm với R = ${r} cm: ${O}${M} ${d<r?'<':d===r?'=':'>'} R.\nVậy ${ans.charAt(0).toLowerCase()===ans.charAt(0)?ans:ans}.`}}],
  [3,()=>{/* hình chữ nhật nội tiếp */const t=P(TRIP.slice(0,7)),k=P([1,1,2,0.5]),a=t[0]*k,b=t[1]*k,c=t[2]*k,nm=P([['A','B','C','D'],['M','N','P','Q'],['E','F','G','H']]),[A,B,C,D]=nm;if(!Number.isInteger(a*2)||a<2)return null;
   return {q:`Cho hình chữ nhật ${A}${B}${C}${D} có ${A}${B} = ${so(b)} cm, ${B}${C} = ${so(a)} cm. Bốn đỉnh của hình chữ nhật cùng nằm trên một đường tròn. Tính bán kính của đường tròn đó.`,a:so(c/2)+' cm',n:c/2,fm:z=>so(z)+' cm',
    sp:`hh:${A} 0 0;${B} ${b} 0;${C} ${b} ${a};${D} 0 ${a};O mid ${A} ${C};!s ${A}-${B} ${B}-${C} ${C}-${D} ${D}-${A};!d ${A}-${C} ${B}-${D};!co O ${A};!l ${A} ${B} ${so(b)} cm;!l ${B} ${C} ${so(a)} cm;!dot O`,
    g:`Hai đường chéo của hình chữ nhật bằng nhau và cắt nhau tại trung điểm O của mỗi đường nên O${A} = O${B} = O${C} = O${D}: bốn đỉnh nằm trên đường tròn tâm O, bán kính ${A}${C}/2.\n${A}${C}² = ${so(b)}² + ${so(a)}² = ${so(c*c)} ⇒ ${A}${C} = ${so(c)} cm.\nBán kính: ${so(c)} : 2 = ${so(c/2)} (cm).`}}],
  [3,()=>{/* tam giác vuông: tâm là trung điểm cạnh huyền */const t=P(TRIP),k=P([1,1,2]),a=t[0]*k,b=t[1]*k,c=t[2]*k,nm=P(TEN3),[A,B,C]=nm;
   return {q:`Cho tam giác ${A}${B}${C} vuông tại ${A} có ${A}${B} = ${a} cm, ${A}${C} = ${b} cm. Tính bán kính của đường tròn đi qua ba điểm ${A}, ${B}, ${C}.`,a:so(c/2)+' cm',n:c/2,fm:z=>so(z)+' cm',
    sp:`hh:${A} 0 0;${B} ${a} 0;${C} 0 ${b};O mid ${B} ${C};!s ${A}-${B} ${B}-${C} ${C}-${A};!r ${A} ${B} ${C};!d ${A}-O;!co O ${B};!l ${A} ${B} ${a} cm;!l ${A} ${C} ${b} cm;!dot O`,
    g:`Gọi O là trung điểm ${B}${C}. Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền nên O${A} = O${B} = O${C}: đường tròn đi qua ${A}, ${B}, ${C} có tâm O, bán kính ${B}${C}/2.\n${B}${C}² = ${a}² + ${b}² = ${so(c*c)} ⇒ ${B}${C} = ${c} cm.\nBán kính: ${c} : 2 = ${so(c/2)} (cm).`}}],
  [2,()=>{/* đường kính – bán kính dạng lời */const O=P(['O','I','K']),h=R(0,2),[A,B]=P([['A','B'],['M','N'],['C','D']]);
   if(h===0){const d=R(3,40);return {q:`Đoạn thẳng ${A}${B} = ${d} cm. Đường tròn đường kính ${A}${B} có bán kính bằng bao nhiêu?`,a:so(d/2)+' cm',n:d/2,fm:z=>so(z)+' cm',sp:`hh:${A} 0 0;${B} 6 0;${O} mid ${A} ${B};!s ${A}-${B};!co ${O} ${A};!l ${A} ${B} ${d} cm;!dot ${O}`,g:`Đường tròn đường kính ${A}${B} có tâm là trung điểm ${O} của ${A}${B}, bán kính ${A}${B} : 2 = ${d} : 2 = ${so(d/2)} (cm).`}}
   if(h===1){const r=R(2,20),k=P([0.5,1.5,2,2.5]);return {q:`Hai điểm ${A}, ${B} thuộc đường tròn (${O}; ${r} cm) và ${A}, ${O}, ${B} thẳng hàng (${O} nằm giữa ${A} và ${B}). Tính độ dài ${A}${B}.`,a:(2*r)+' cm',n:2*r,fm:z=>so(z)+' cm',sp:`hh:${O} 0 0;${A} -${r} 0;${B} ${r} 0;!c ${O} ${r};!s ${A}-${B};!l ${O} ${B} ${r} cm;!dot ${O}`,g:`${A}${B} là đường kính của đường tròn nên ${A}${B} = 2R = 2 · ${r} = ${2*r} (cm).`}}
   const r=R(2,15),c=P(['vô số','1','2','4']);const ans='vô số';return {q:`Đường tròn (${O}; ${r} cm) có bao nhiêu trục đối xứng?`,a:ans,opts:['vô số','1','2','4'],sp:CIRC(O,r,'R = '+r+' cm',P([30,60,120,150])),g:`Mỗi đường thẳng đi qua tâm ${O} là một trục đối xứng của đường tròn.\nVậy đường tròn có vô số trục đối xứng (tâm ${O} là tâm đối xứng).`}}],
  [2,()=>{/* khoảng cách lớn nhất, nhỏ nhất */const O=P(['O','I']),r=R(2,12),d=r+R(1,10),lon=R(0,1),M=P(['M','A','P']);
   const v=lon?d+r:d-r;return {q:`Cho đường tròn (${O}; ${r} cm) và điểm ${M} nằm ngoài đường tròn với ${O}${M} = ${d} cm. Đường thẳng ${M}${O} cắt đường tròn tại hai điểm. Tính khoảng cách từ ${M} đến giao điểm ${lon?'xa':'gần'} ${M} hơn.`,a:v+' cm',n:v,fm:z=>so(z)+' cm',
    sp:`hh:${O} 0 0;${M} ${d} 0;_B ${r} 0;_C -${r} 0;!c ${O} ${r};!s _C-${M};!l ${O} _B ${r} cm;!dot ${O};!dot ${M}`,g:`Hai giao điểm cách ${M} lần lượt ${O}${M} – R = ${d} – ${r} = ${d-r} (cm) và ${O}${M} + R = ${d} + ${r} = ${d+r} (cm).\nGiao điểm ${lon?'xa':'gần'} hơn cách ${M} ${v} cm.`}}]
 ],true);

 /* =============== Bài 25 – t9_kgmau: phép thử ngẫu nhiên và không gian mẫu =============== */
 VA('9','t9_kgmau',.12,[
  [1,()=>{const k=R(1,3),v=2**k;return {q:`Tung một đồng xu ${k===1?'một lần':k===2?'hai lần liên tiếp':'ba lần liên tiếp'}. Không gian mẫu của phép thử có bao nhiêu phần tử?`,a:String(v),n:v,g:`Mỗi lần tung có 2 kết quả (S, N).\nSố phần tử của không gian mẫu: ${Array(k).fill(2).join(' · ')} = ${v}.`}}],
  [1,()=>{const h=R(0,2);if(h===0)return {q:'Gieo một con xúc xắc 6 mặt hai lần liên tiếp. Không gian mẫu có bao nhiêu phần tử?',a:'36',n:36,g:'Mỗi lần gieo có 6 kết quả. Mỗi kết quả là một cặp (i, j) với i, j ∈ {1; 2; …; 6}.\nSố phần tử: 6 · 6 = 36.'};
   if(h===1)return {q:'Gieo một con xúc xắc 6 mặt và tung một đồng xu. Không gian mẫu có bao nhiêu phần tử?',a:'12',n:12,g:'Xúc xắc có 6 kết quả, đồng xu có 2 kết quả (S, N).\nSố phần tử: 6 · 2 = 12.'};
   const k=P([4,5,6,8]);return {q:`Một tấm bìa hình tròn chia thành ${k} hình quạt bằng nhau, ghi số 1, 2, …, ${k}. Quay mũi tên ở tâm hai lần liên tiếp và ghi lại số ở ô mũi tên dừng. Không gian mẫu có bao nhiêu phần tử?`,a:String(k*k),n:k*k,g:`Mỗi lần quay có ${k} kết quả. Mỗi kết quả là một cặp (i, j).\nSố phần tử: ${k} · ${k} = ${k*k}.`}}],
  [4,()=>{const n=R(3,8),ds=SH(TENP).slice(0,n),h=R(0,2);
   if(h===0)return {q:`Nhóm bạn ${ds.join(', ')}. Chọn ngẫu nhiên 1 bạn để phát biểu. Không gian mẫu có bao nhiêu phần tử?`,a:String(n),n:n,g:`Mỗi bạn là một kết quả có thể: Ω = {${ds.join('; ')}}.\nSố phần tử: ${n}.`};
   if(h===1){const v=n*(n-1)/2;return {q:`Nhóm bạn ${ds.join(', ')}. Chọn ngẫu nhiên 2 bạn đi trực nhật. Không gian mẫu có bao nhiêu phần tử?`,a:String(v),n:v,g:`Mỗi kết quả là một nhóm 2 bạn (không kể thứ tự).\nMỗi bạn ghép được với ${n-1} bạn còn lại, mỗi nhóm được đếm 2 lần: ${n} · ${n-1} : 2 = ${v}.`}}
   const v=n*(n-1);return {q:`Nhóm bạn ${ds.join(', ')}. Chọn ngẫu nhiên 1 bạn làm nhóm trưởng và 1 bạn khác làm thư kí. Không gian mẫu có bao nhiêu phần tử?`,a:String(v),n:v,g:`Có ${n} cách chọn nhóm trưởng, sau đó ${n-1} cách chọn thư kí.\nSố phần tử: ${n} · ${n-1} = ${v}.`}}],
  [4,()=>{const a=R(1,40),b=a+R(4,40);return {q:`Một hộp có các tấm thẻ được đánh số ${a}, ${a+1}, ${a+2}, …, ${b} (mỗi số ghi trên đúng một thẻ). Rút ngẫu nhiên một tấm thẻ. Không gian mẫu có bao nhiêu phần tử?`,a:String(b-a+1),n:b-a+1,g:`Ω = {${a}; ${a+1}; …; ${b}}.\nSố phần tử: ${b} – ${a} + 1 = ${b-a+1}.`}}],
  [4,()=>{const d=R(1,6),x=R(1,6),v=R(0,2),m=d+x+(v?R(1,3):0),h=R(0,1),mau=`${d} viên bi đỏ, ${x} viên bi xanh${v?' và '+(m-d-x)+' viên bi vàng':''}`;
   if(h===0)return {q:`Một túi có ${mau} (các viên bi được đánh số phân biệt). Lấy ngẫu nhiên 1 viên bi. Không gian mẫu có bao nhiêu phần tử?`,a:String(m),n:m,g:`Mỗi viên bi là một kết quả có thể.\nSố phần tử: ${m}.`};
   const co=R(0,1),r=co?m*m:m*(m-1);return {q:`Một túi có ${mau} (các viên bi được đánh số phân biệt). Lấy ngẫu nhiên lần lượt 2 viên bi${co?', lấy xong viên thứ nhất thì trả lại túi rồi mới lấy viên thứ hai':', viên lấy ra không trả lại'}. Không gian mẫu có bao nhiêu phần tử?`,a:String(r),n:r,g:`Túi có ${m} viên bi.\nLần 1 có ${m} cách, lần 2 có ${co?m:m-1} cách.\nSố phần tử: ${m} · ${co?m:m-1} = ${r}.`}}],
  [2,()=>{const k=R(0,2);
   if(k===0){const ans='{SS; SN; NS; NN}';return {q:'Tung hai đồng xu cân đối (ghi theo thứ tự đồng xu thứ nhất, đồng xu thứ hai; S: sấp, N: ngửa). Không gian mẫu của phép thử là:',a:ans,opts:[ans,'{SS; SN; NN}','{S; N}','{SN; NS}'],g:'Mỗi đồng xu có 2 kết quả, ghi theo thứ tự hai đồng xu: SS, SN, NS, NN.\nΩ = {SS; SN; NS; NN}.'}}
   if(k===1){const a=R(1,9),ans=`{${a}; ${a+1}; ${a+2}; ${a+3}}`;return {q:`Một hộp có 4 tấm thẻ ghi các số ${a}; ${a+1}; ${a+2}; ${a+3}. Rút ngẫu nhiên một thẻ. Không gian mẫu của phép thử là:`,a:ans,opts:[ans,`{${a}; ${a+3}}`,`{${a+1}; ${a+2}; ${a+3}}`,`{1; 2; 3; 4}`],g:`Mỗi thẻ rút được là một kết quả có thể.\nΩ = ${ans}.`}}
   const c=SH(['đỏ','xanh','vàng','trắng','tím']).slice(0,3),ans=`{${c.join('; ')}}`;return {q:`Một hộp có 3 quả bóng màu ${c[0]}, ${c[1]}, ${c[2]}. Lấy ngẫu nhiên 1 quả và ghi lại màu. Không gian mẫu của phép thử là:`,a:ans,opts:[ans,`{${c[0]}; ${c[1]}}`,`{${c[0]}}`,`{${c[0]}; ${c[1]}; ${c[2]}; ${P(['đen','hồng','nâu'])}}`],g:`Các kết quả có thể là màu của quả bóng lấy được.\nΩ = ${ans}.`}}],
  [2,()=>{/* đếm kết quả thuận lợi khi gieo xúc xắc */const E=[['số chấm là số chẵn',[2,4,6]],['số chấm là số lẻ',[1,3,5]],['số chấm là số nguyên tố',[2,3,5]],['số chấm chia hết cho 3',[3,6]],['số chấm lớn hơn 4',[5,6]],['số chấm nhỏ hơn 3',[1,2]],['số chấm không nhỏ hơn 3',[3,4,5,6]],['số chấm là ước của 6',[1,2,3,6]]],e=P(E);
   return {q:`Gieo một con xúc xắc 6 mặt. Có bao nhiêu kết quả thuận lợi cho biến cố "${e[0]}"?`,a:String(e[1].length),n:e[1].length,g:`Ω = {1; 2; 3; 4; 5; 6}.\nCác kết quả thuận lợi: ${e[1].join('; ')}.\nCó ${e[1].length} kết quả.`}}],
  [3,()=>{/* chọn chữ cái / số có hai chữ số / ngày */const h=R(0,2);
   if(h===0){const W=P(['TOÁN','HỌC','SÁCH','VUI','THẦY','BẢNG','NHÀ','BÚT','HOA','SAO','MÂY','GIÓ','TRĂNG']),ch=[...new Set([...W])];return {q:`Mỗi chữ cái của từ "${W}" được viết trên một tấm thẻ (mỗi thẻ một chữ cái). Rút ngẫu nhiên một thẻ. Không gian mẫu có bao nhiêu phần tử?`,a:String(ch.length),n:ch.length,g:`Ω = {${ch.join('; ')}}.\nSố phần tử: ${ch.length}.`}}
   if(h===1){const a=R(10,60),b=a+R(12,35),k=P([2,3,5]);const L=[];for(let i=a;i<=b;i++)if(i%k===0)L.push(i);return {q:`Chọn ngẫu nhiên một số tự nhiên chia hết cho ${k} trong khoảng từ ${a} đến ${b}. Không gian mẫu có bao nhiêu phần tử?`,a:String(L.length),n:L.length,g:`Các số chia hết cho ${k} từ ${a} đến ${b}: ${L[0]}; ${L[1]}; …; ${L[L.length-1]}.\nSố phần tử: (${L[L.length-1]} – ${L[0]}) : ${k} + 1 = ${L.length}.`}}
   const m=R(1,12),T=[31,28,31,30,31,30,31,31,30,31,30,31],nam=P([2025,2026,2027]);return {q:`Chọn ngẫu nhiên một ngày trong tháng ${m} năm ${nam}. Không gian mẫu có bao nhiêu phần tử?`,a:String(T[m-1]),n:T[m-1],g:`Tháng ${m} năm ${nam} có ${T[m-1]} ngày.\nSố phần tử: ${T[m-1]}.`}}]
 ],false);

 /* =============== Bài 28 – t9_ngoainoitiep: đường tròn ngoại tiếp, nội tiếp tam giác =============== */
 {const EQ=(nm,a,ngoai,lab,hl)=>{const [A,B,C]=nm;return `hh:${B} 0 0;${C} ${a} 0;${A} ${r3(a/2)} ${r3(a*Math.sqrt(3)/2)};O cen ${A} ${B} ${C};!s ${A}-${B} ${B}-${C} ${C}-${A};${ngoai?`!co O ${A};!s O-${A};!l O ${A} ${hl||''}`:`_H mid ${B} ${C};!c O ${r3(a*Math.sqrt(3)/6)};!s O-_H;!l O _H ${hl||''}`};!l ${B} ${C} ${lab};!dot O`};
  VA('9','t9_ngoainoitiep',.1,[
   [3,()=>{/* tam giác đều cạnh a → R hoặc r */const nm=P(TEN3X),ng=R(0,1),m=R(1,8),a=ng?3*m:6*m,ans=RT(m,3)+' cm';
    return {q:`Cho tam giác đều ${nm.join('')} cạnh ${a} cm. Tính bán kính đường tròn ${ng?'ngoại':'nội'} tiếp tam giác.`,a:ans,opts:U(ans,SH([RT(ng?2*m:m*3,3)+' cm',RT(ng?m:m*2,ng?2:3)+' cm',RT(ng?2*m:m/1,ng?3:2)+' cm',so(ng?2*m:3*m)+' cm',RT(2*m,3)+' cm',RT(m*3,2)+' cm'])),
     sp:EQ(nm,a,ng,a+' cm','?'),g:ng?`Bán kính đường tròn ngoại tiếp tam giác đều cạnh a: R = a√3/3.\nR = ${a}√3/3 = ${ans.replace(' cm','')} (cm).`:`Bán kính đường tròn nội tiếp tam giác đều cạnh a: r = a√3/6.\nr = ${a}√3/6 = ${ans.replace(' cm','')} (cm).`}}],
   [2,()=>{/* biết R hoặc r → cạnh */const nm=P(TEN3X),ng=R(0,1),m=R(1,9),ans=RT(ng?m:2*m,3)+' cm';
    return {q:`Một tam giác đều có bán kính đường tròn ${ng?'ngoại':'nội'} tiếp bằng ${m} cm. Tính độ dài cạnh của tam giác đều đó.`,a:ans,opts:U(ans,SH([RT(ng?2*m:m,3)+' cm',so(ng?3*m:6*m)+' cm',RT(ng?3*m:3*m,3)+' cm',RT(m,2)+' cm',so(2*m)+' cm'])),
     sp:EQ(nm,ng?m*Math.sqrt(3):2*m*Math.sqrt(3),ng,'?',m+' cm'),g:ng?`R = a√3/3 ⇒ a = 3R/√3 = R√3 = ${m}√3 (cm).`:`r = a√3/6 ⇒ a = 6r/√3 = 2r√3 = ${2*m}√3 (cm).`}}],
   [2,()=>{/* tam giác đều biết đường cao */const nm=P(TEN3X),[A,B,C]=nm,ng=R(0,1),m=R(1,10),h=3*m,v=ng?2*m:m;
    return {q:`Tam giác đều ${A}${B}${C} có đường cao bằng ${h} cm. Tính bán kính đường tròn ${ng?'ngoại':'nội'} tiếp tam giác ${A}${B}${C}.`,a:v+' cm',n:v,fm:z=>so(z)+' cm',
     sp:`hh:${B} 0 0;${C} ${r3(2*h/Math.sqrt(3))} 0;${A} ${r3(h/Math.sqrt(3))} ${h};H mid ${B} ${C};O cen ${A} ${B} ${C};!s ${A}-${B} ${B}-${C} ${C}-${A};!d ${A}-H;!r H ${C} ${A};!l ${A} H ${h} cm;${ng?`!co O ${A}`:`!co O H`};!dot O`,
     g:`Trong tam giác đều, tâm O của đường tròn ngoại tiếp và nội tiếp trùng với trọng tâm, nằm trên đường cao ${A}H và O${A} = 2/3 ${A}H, OH = 1/3 ${A}H.\n${ng?`R = O${A} = 2/3 · ${h} = ${v}`:`r = OH = 1/3 · ${h} = ${v}`} (cm).`}}],
   [3,()=>{/* tam giác vuông: R = nửa cạnh huyền */const t=P(TRIP),k=P([1,1,2]),a=t[0]*k,b=t[1]*k,c=t[2]*k,nm=P(TEN3X),[A,B,C]=nm,v=c/2;
    return {q:`Cho tam giác ${A}${B}${C} vuông tại ${A}, ${A}${B} = ${a} cm, ${A}${C} = ${b} cm. Tính bán kính đường tròn ngoại tiếp tam giác ${A}${B}${C}.`,a:so(v)+' cm',n:v,fm:z=>so(z)+' cm',
     sp:`hh:${A} 0 0;${B} ${a} 0;${C} 0 ${b};O mid ${B} ${C};!s ${A}-${B} ${B}-${C} ${C}-${A};!r ${A} ${B} ${C};!co O ${B};!l ${A} ${B} ${a} cm;!l ${A} ${C} ${b} cm;!dot O`,
     g:`Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm cạnh huyền ${B}${C}, bán kính R = ${B}${C}/2.\n${B}${C} = √(${a}² + ${b}²) = √${c*c} = ${c} (cm).\nR = ${c} : 2 = ${so(v)} (cm).`}}],
   [3,()=>{/* lí thuyết */const nm=P(TEN3X),[A,B,C]=nm,k=R(0,4);
    if(k===0){const ans=`trung điểm của cạnh ${B}${C}`;return {q:`Tam giác ${A}${B}${C} vuông tại ${A}. Tâm đường tròn ngoại tiếp tam giác ${A}${B}${C} là:`,a:ans,opts:[ans,`trung điểm của cạnh ${A}${B}`,`điểm ${A}`,`trọng tâm tam giác ${A}${B}${C}`],
     sp:`hh:${A} 0 0;${B} ${P([4,5,6])} 0;${C} 0 3;O mid ${B} ${C};!s ${A}-${B} ${B}-${C} ${C}-${A};!r ${A} ${B} ${C};!an O`,g:`Trong tam giác vuông, trung điểm O của cạnh huyền ${B}${C} cách đều ba đỉnh (O${A} = O${B} = O${C} = ${B}${C}/2).\nVậy tâm đường tròn ngoại tiếp là trung điểm của ${B}${C}.`}}
    if(k===1){const ans='nằm ngoài tam giác',gt=R(95,140);return {q:`Tam giác ${A}${B}${C} có góc ${A} = ${gt}°. Tâm đường tròn ngoại tiếp tam giác ${A}${B}${C}:`,a:ans,opts:[ans,'nằm trong tam giác','nằm trên cạnh lớn nhất','trùng với trọng tâm'],
     sp:`hh:${B} 0 0;${C} 6 0;${A} 3 ${r3(3/Math.tan(gt*Math.PI/360))};!s ${A}-${B} ${B}-${C} ${C}-${A};!a ${B} ${A} ${C} 1 ${gt}°`,g:`Tam giác ${A}${B}${C} có góc ${A} tù nên tâm đường tròn ngoại tiếp (giao của ba đường trung trực) nằm ngoài tam giác, khác phía với ${A} đối với ${B}${C}.`}}
    if(k===2){return {q:`Trong một tam giác đều, bán kính đường tròn ngoại tiếp gấp mấy lần bán kính đường tròn nội tiếp?`,a:'2 lần',n:2,fm:z=>so(z)+' lần',sp:EQ(nm,6,1,'a','R'),g:`Với tam giác đều cạnh a: R = a√3/3, r = a√3/6.\nR : r = (a√3/3) : (a√3/6) = 2.\nVậy R gấp 2 lần r.`}}
    if(k===3){const ans=`ba cạnh ${A}${B}, ${B}${C}, ${C}${A}`;return {q:`Đường tròn nội tiếp tam giác ${A}${B}${C} là đường tròn tiếp xúc với:`,a:ans,opts:[ans,`ba đỉnh ${A}, ${B}, ${C}`,`hai cạnh ${A}${B}, ${A}${C}`,`ba đường trung tuyến`],
     sp:`hh:${B} 0 0;${C} 6 0;${A} ${P([2,2.5,3.5])} 4;I ic ${A} ${B} ${C};H foot I ${B} ${C};!s ${A}-${B} ${B}-${C} ${C}-${A};!co I H;!dot I;!an H`,g:`Đường tròn nội tiếp tam giác là đường tròn tiếp xúc với ba cạnh của tam giác; tâm là giao điểm ba đường phân giác.`}}
    const ok=R(0,1),st=P(ok?[`Tâm đường tròn ngoại tiếp tam giác ${A}${B}${C} cách đều ba đỉnh ${A}, ${B}, ${C}.`,`Tâm đường tròn nội tiếp tam giác ${A}${B}${C} cách đều ba cạnh của tam giác.`,`Tam giác đều ${A}${B}${C} có tâm đường tròn ngoại tiếp trùng với tâm đường tròn nội tiếp.`]:[`Tâm đường tròn ngoại tiếp tam giác ${A}${B}${C} cách đều ba cạnh của tam giác.`,`Tâm đường tròn nội tiếp tam giác ${A}${B}${C} là giao điểm ba đường trung trực.`,`Tâm đường tròn ngoại tiếp mọi tam giác đều nằm bên trong tam giác.`]);
    return {q:`Khẳng định sau đúng hay sai? ${st}`,a:ok?'Đúng':'Sai',opts:DS.slice(),sp:'n13_ntt:'+(/nội tiếp/.test(st)?'noi':'ngoai'),g:`Tâm đường tròn ngoại tiếp là giao điểm ba đường trung trực, cách đều ba đỉnh. Tâm đường tròn nội tiếp là giao điểm ba đường phân giác, cách đều ba cạnh. Với tam giác đều, hai tâm này trùng nhau; với tam giác tù, tâm ngoại tiếp nằm ngoài tam giác.\nVậy khẳng định ${ok?'đúng':'sai'}.`}}]
  ],true);}

 /* =============== Bài 30 – t9_dagiacdeu: đa giác đều =============== */
 {const NN=[3,4,5,6,8,9,10,12],TEN={3:'tam giác đều',4:'hình vuông',5:'ngũ giác đều',6:'lục giác đều',8:'bát giác đều',9:'đa giác đều 9 cạnh',10:'thập giác đều',12:'đa giác đều 12 cạnh'};
  const NOI=(n,R0,lab)=>{let s=`hh:O 0 0`;const L='ABCDEFGHIK';for(let i=0;i<n;i++)s+=`;${L[i]} pol O ${R0} ${r3(90+360*i/n)}`;s+=`;!c O ${R0};!s `+Array.from({length:n},(_,i)=>L[i]+'-'+L[(i+1)%n]).join(' ')+`;!s O-A;!l O A ${lab[0]};!l A B ${lab[1]};!dot O`;return s};
  VA('9','t9_dagiacdeu',.12,[
   [2,()=>{const n=P(NN),v=360/n;return {q:`Cho ${TEN[n]} nội tiếp đường tròn tâm O. Tính số đo góc ở tâm chắn một cạnh của ${TEN[n]} đó.`,a:so(v)+'°',n:v,fm:z=>so(z)+'°',sp:'n12_deu:'+n,g:`Các đỉnh chia đường tròn thành ${n} cung bằng nhau.\nGóc ở tâm chắn một cạnh: 360° : ${n} = ${so(v)}°.`}}],
   [2,()=>{const n=P(NN),v=(n-2)*180/n;return {q:`Mỗi góc trong của một đa giác đều bằng ${so(v)}°. Đa giác đó có bao nhiêu cạnh?`,a:n+' cạnh',opts:U(n+' cạnh',SH([n-1,n+1,n+2,n-2,2*n].filter(x=>x>=3&&x!==n)).map(x=>x+' cạnh')),
    sp:`hh:A 0 0;B pol A 3 0;C pol A 3 ${r3(v)};!s A-B A-C;!a B A C 1 ${so(v)}°;!an B C`,g:`Gọi số cạnh là n. Mỗi góc trong: (n – 2) · 180° : n = ${so(v)}°.\n⇒ 180n – 360 = ${so(v)}n ⇒ ${so(180-v)}n = 360 ⇒ n = ${n}.`}}],
   [1,()=>{const n=P(NN),v=n*(n-3)/2;return {q:`${TEN[n].charAt(0).toUpperCase()+TEN[n].slice(1)} có bao nhiêu đường chéo?`,a:String(v),n:v,sp:'n12_deu:'+n,g:`Số đường chéo của đa giác n cạnh: n(n – 3)/2.\nVới n = ${n}: ${n} · ${n-3} : 2 = ${v}.`}}],
   [5,()=>DV((()=>{const n=P(NN),a=R(2,40),h=R(0,1);if(h)return {q:`Một ${TEN[n]} có cạnh ${a} cm. Tính chu vi của nó.`,a:(n*a)+' cm',n:n*a,fm:z=>so(z)+' cm',sp:'n12_deu:'+n,g:`${TEN[n].charAt(0).toUpperCase()+TEN[n].slice(1)} có ${n} cạnh bằng nhau.\nChu vi: ${n} · ${a} = ${n*a} (cm).`};
    return {q:`Một ${TEN[n]} có chu vi ${n*a} cm. Tính độ dài mỗi cạnh.`,a:a+' cm',n:a,fm:z=>so(z)+' cm',sp:'n12_deu:'+n,g:`${TEN[n].charAt(0).toUpperCase()+TEN[n].slice(1)} có ${n} cạnh bằng nhau.\nMỗi cạnh: ${n*a} : ${n} = ${a} (cm).`}})())],
   [2,()=>{const n=P(NN),h=R(0,1);if(h){const v=360/n;return {q:`Phép quay ngược chiều α° (0° < α < 360°) tâm O biến ${TEN[n]} tâm O thành chính nó. Giá trị nhỏ nhất của α là bao nhiêu?`,a:so(v)+'°',n:v,fm:z=>so(z)+'°',sp:'n12_deu:'+n,g:`Các phép quay giữ nguyên ${TEN[n]} là các phép quay góc k · 360° : ${n} = k · ${so(v)}°.\nGiá trị nhỏ nhất của α là ${so(v)}°.`}}
    const k=R(1,n-1),ok=k*360/n,bad=SH([ok+P([10,15,20,25]),ok-P([10,15,20]),ok+180/n].filter(x=>x>0&&x<360&&Math.abs(x/(360/n)-Math.round(x/(360/n)))>1e-9)).slice(0,3);if(bad.length<3)return null;
    return {q:`Phép quay ngược chiều nào sau đây tâm O biến ${TEN[n]} tâm O thành chính nó?`,a:'Phép quay '+so(ok)+'°',opts:['Phép quay '+so(ok)+'°',...bad.map(x=>'Phép quay '+so(x)+'°')],sp:'n12_deu:'+n,g:`Phép quay tâm O góc α giữ nguyên ${TEN[n]} khi α là bội của 360° : ${n} = ${so(360/n)}°.\n${so(ok)}° = ${k} · ${so(360/n)}° nên chọn phép quay ${so(ok)}°.`}}],
   [4,()=>DV((()=>{const n=P([3,4,6]),r=R(2,20),ans=n===6?r+' cm':n===4?RT(r,2)+' cm':RT(r,3)+' cm';
    return {q:`Cho ${TEN[n]} nội tiếp đường tròn (O; ${r} cm). Tính độ dài cạnh của ${TEN[n]} đó.`,a:ans,opts:U(ans,SH([r+' cm',RT(r,2)+' cm',RT(r,3)+' cm',(2*r)+' cm',RF(r,3,3)+' cm'])),sp:NOI(n,r,[r+' cm','?']),
     g:n===6?`Lục giác đều nội tiếp (O; R) được chia thành 6 tam giác đều chung đỉnh O, nên cạnh bằng R = ${r} cm.`:n===4?`Hình vuông nội tiếp (O; R) có đường chéo bằng 2R = ${2*r} cm.\nCạnh: ${2*r} : √2 = ${RT(r,2)} (cm).`:`Tam giác đều cạnh a có R = a√3/3 ⇒ a = R√3 = ${RT(r,3)} (cm).`}})())],
   [3,()=>{/* góc ngoài, tổng góc trong có tên đa giác */const n=P(NN),h=R(0,2),L='ABCDEFGHIKLM',ten=L.slice(0,n);
    if(h===0){const v=360/n;return {q:`Đa giác đều ${ten} có ${n} cạnh. Tính số đo mỗi góc ngoài của nó (góc kề bù với một góc trong).`,a:so(v)+'°',n:v,fm:z=>so(z)+'°',sp:'n12_deu:'+n,g:`Mỗi góc trong: (${n} – 2) · 180° : ${n} = ${so((n-2)*180/n)}°.\nMỗi góc ngoài: 180° – ${so((n-2)*180/n)}° = ${so(v)}°.`}}
    if(h===1){const v=(n-2)*180;return {q:`Tính tổng số đo các góc trong của đa giác đều ${ten}.`,a:so(v)+'°',n:v,fm:z=>so(z)+'°',sp:'n12_deu:'+n+':tong',g:`Đa giác ${ten} có ${n} cạnh.\nTổng các góc trong: (${n} – 2) · 180° = ${so(v)}°.`}}
    const v=(n-2)*180/n;return {q:`Đa giác đều ${ten} có ${n} cạnh. Tính số đo góc ${ten[1]}.`,a:so(v)+'°',n:v,fm:z=>so(z)+'°',sp:'n12_deu:'+n+':goc',g:`Tổng các góc trong: (${n} – 2) · 180° = ${so((n-2)*180)}°.\nCác góc bằng nhau nên góc ${ten[1]} = ${so((n-2)*180)}° : ${n} = ${so(v)}°.`}}],
   [4,()=>DV((()=>{/* lục giác đều, tam giác đều, hình vuông nội tiếp: chu vi theo R; R theo cạnh */const r=R(2,20),h=R(0,2);
    if(h===0)return {q:`Một lục giác đều nội tiếp đường tròn bán kính ${r} cm. Tính chu vi của lục giác đều đó.`,a:(6*r)+' cm',n:6*r,fm:z=>so(z)+' cm',sp:NOI(6,r,[r+' cm','']),g:`Cạnh lục giác đều nội tiếp bằng bán kính: a = R = ${r} cm.\nChu vi: 6 · ${r} = ${6*r} (cm).`};
    if(h===1){const ans=RT(r,2)+' cm';return {q:`Hình vuông có cạnh ${2*r} cm. Tính bán kính đường tròn ngoại tiếp hình vuông đó.`,a:ans,opts:U(ans,[r+' cm',(2*r)+' cm',RT(2*r,2)+' cm',RT(r,3)+' cm']),sp:NOI(4,r*Math.SQRT2,['?',(2*r)+' cm']),g:`Đường chéo hình vuông: ${2*r}√2 cm.\nBán kính đường tròn ngoại tiếp bằng nửa đường chéo: R = ${RT(r,2)} cm.`}}
    const ans=(2*r)+' cm';return {q:`Một hình vuông nội tiếp đường tròn (O; ${RT(r,2)} cm). Tính độ dài cạnh hình vuông.`,a:ans,n:2*r,fm:z=>so(z)+' cm',sp:NOI(4,r*Math.SQRT2,[RT(r,2)+' cm','?']),g:`Đường chéo hình vuông bằng đường kính: 2R = ${RT(2*r,2)} cm.\nCạnh: ${RT(2*r,2)} : √2 = ${2*r} (cm).`}})())],
   [3,()=>DV((()=>{/* diện tích lục giác đều, tam giác đều */const a=R(1,12)*2,h=R(0,1);if(h){const ans=RF(3*a*a,3,2)+' cm²';return {q:`Tính diện tích lục giác đều cạnh ${a} cm.`,a:ans,opts:U(ans,[RF(a*a,3,4)+' cm²',RF(3*a*a,3,1)+' cm²',RF(6*a*a,3,1)+' cm²',RF(3*a*a,2,2)+' cm²']),sp:'n12_deu:6',g:`Lục giác đều được chia thành 6 tam giác đều cạnh ${a} cm, mỗi tam giác có diện tích ${a}²√3/4 = ${RF(a*a,3,4)} (cm²).\nS = 6 · ${RF(a*a,3,4)} = ${ans.replace(' cm²','')} (cm²).`}}
    const ans=RF(a*a,3,4)+' cm²';return {q:`Tính diện tích tam giác đều cạnh ${a} cm.`,a:ans,opts:U(ans,[RF(a*a,3,2)+' cm²',RF(a*a,2,4)+' cm²',so(a*a/2)+' cm²',RF(a,3,4)+' cm²']),sp:'n12_deu:3',g:`Đường cao tam giác đều cạnh a: h = a√3/2 = ${RF(a,3,2)} (cm).\nS = 1/2 · ${a} · ${RF(a,3,2)} = ${ans.replace(' cm²','')} (cm²).`}})())]
],true);}

 /* =============== Bài 7, 10 – t9_can: căn bậc hai, căn bậc ba =============== */
 VA('9','t9_can',.12,[
  [3,()=>{const n=R(2,25),ans='±'+n;return {q:`Các căn bậc hai của ${n*n} là:`,a:ans,opts:[ans,String(n),'–'+n,String(n*n*2>999?n+1:2*n)],g:`${n}² = ${n*n} và (–${n})² = ${n*n}.\nVậy ${n*n} có hai căn bậc hai là ${n} và –${n}.`}}],
  [3,()=>{const n=R(2,30),s=R(0,1),v=n;return {q:`Tính: √((${s?'–':''}${n})²).`,a:so(v),n:v,g:`√(A²) = |A|.\n√((${s?'–':''}${n})²) = |${s?'–':''}${n}| = ${n}.`}}],
  [3,()=>{const n=R(2,10),s=R(0,1),v=s?-n:n;return {q:`Tính: ∛(${s?'–':''}${so(n**3)}).`,a:so(v),n:v,g:`${s?'(–'+n+')':n}³ = ${s?'–':''}${so(n**3)}.\nVậy ∛(${s?'–':''}${so(n**3)}) = ${so(v)}.`}}],
  [3,()=>{const h=R(0,1);if(h){const a=R(1,12),b=R(2,13);if(gcd(a,b)!==1||a===b)return null;const ans=frs(a,b);return {q:`Tính: √(${a*a}/${b*b}).`,a:ans,opts:U(ans,[frs(a*a,b),frs(b,a),frs(a,b*b),frs(a*a,b*b)]),g:`√(${a*a}/${b*b}) = √${a*a} / √${b*b} = ${ans}.`}}
   const n=R(1,19);if(n%10===0)return null;const v=n/10;return {q:`Tính: √${so(v*v)}.`,a:so(v),n:v,fm:so,g:`${so(v)}² = ${so(v*v)}.\nVậy √${so(v*v)} = ${so(v)}.`}}],
  [3,()=>{/* điều kiện xác định */const a=P([1,2,3,4,5]),b=R(1,12)*P([1,-1]),s=R(0,1);/* √(ax + b) hoặc √(b – ax) */
   const ex=s?`${b>0?b:'–'+(-b)} – ${a===1?'':a}x`:`${a===1?'':a}x ${b>0?'+':'–'} ${Math.abs(b)}`,x0=frs(s?b:-b,a),ans=s?`x ≤ ${x0}`:`x ≥ ${x0}`;
   return {q:`Điều kiện xác định của biểu thức √(${ex}) là:`,a:ans,opts:U(ans,[s?`x ≥ ${x0}`:`x ≤ ${x0}`,s?`x < ${x0}`:`x > ${x0}`,`x ≥ ${frs(s?-b:b,a)}`,`x ≤ ${frs(s?-b:b,a)}`]),g:`√(${ex}) xác định khi ${ex} ≥ 0\n⇔ ${a===1?ans:(s?`${a}x ≤ ${so(b)}`:`${a}x ≥ ${so(-b)}`)+' ⇔ '+ans}.`}}],
  [3,()=>{/* so sánh */const n=R(2,15),d=P([-2,-1,1,2,3]),m=n*n+d;if(m<2)return null;const ans=d>0?'<':'>';return {q:`Điền dấu thích hợp (<, >, =): ${n} … √${m}`,a:ans,opts:['<','>','='],g:`${n} = √${n*n}. Vì ${n*n} ${d>0?'<':'>'} ${m} nên √${n*n} ${ans} √${m}.\nVậy ${n} ${ans} √${m}.`}}],
  [3,()=>{const h=R(0,2);if(h===0){const n=R(2,12),ans='x = ±'+n;return {q:`Giải phương trình: x² = ${n*n}.`,a:ans,opts:[ans,'x = '+n,'x = '+(n*n/2>n?n*2:n+1),'x = –'+n],g:`x² = ${n*n} ⇔ x = √${n*n} hoặc x = –√${n*n}\n⇔ x = ${n} hoặc x = –${n}.`}}
   if(h===1){const n=R(2,9),s=R(0,1);return {q:`Giải phương trình: x³ = ${s?'–':''}${n**3}.`,a:'x = '+(s?'–':'')+n,n:s?-n:n,fm:z=>'x = '+so(z),g:`x³ = ${s?'–':''}${n**3} ⇔ x = ∛(${s?'–':''}${n**3}) = ${s?'–':''}${n}.`}}
   const n=R(2,12),dv=P(['cm','dm','m']);return {q:`Một khối lập phương có thể tích ${so(n**3)} ${dv}³. Tính độ dài cạnh của khối lập phương.`,a:n+' '+dv,n:n,fm:z=>so(z)+' '+dv,g:`Gọi cạnh là a (${dv}). Ta có a³ = ${so(n**3)}.\na = ∛${so(n**3)} = ${n} (${dv}).`}}],
  [2,()=>{/* √(A²) với biểu thức */const a=R(1,9),s=R(0,1),ans=s?`${a} – x`:`x – ${a}`;return {q:`Rút gọn √((x – ${a})²) với x ${s?'<':'≥'} ${a}.`,a:ans,opts:[ans,s?`x – ${a}`:`${a} – x`,`x + ${a}`,`–x – ${a}`],g:`√((x – ${a})²) = |x – ${a}|.\nVì x ${s?'<':'≥'} ${a} nên x – ${a} ${s?'<':'≥'} 0, do đó |x – ${a}| = ${ans}.`}}]
 ],false);

 /* =============== Bài 9 – t9_biencan: biến đổi, rút gọn biểu thức chứa căn =============== */
 {const SQF=[2,3,5,6,7,10,11];
  VA('9','t9_biencan',.12,[
   [3,()=>{const a=R(2,9),b=P(SQF),v=a*a*b,ans=`√${v}`;return {q:`Đưa thừa số vào trong dấu căn: ${a}√${b}`,a:ans,opts:U(ans,[`√${a*b}`,`√${a*b*b}`,`√${a*a+b}`,`√${2*a*b}`]),g:`${a}√${b} = √(${a}² · ${b}) = √${v}.`}}],
   [3,()=>{const a=R(2,6),b=P(SQF),c=R(2,6),d=P(SQF.filter(x=>x!==b));const v1=a*a*b,v2=c*c*d;if(v1===v2)return null;const ans=v1>v2?'>':'<';
    return {q:`So sánh ${a}√${b} và ${c}√${d} (điền dấu <, >, =): ${a}√${b} … ${c}√${d}`,a:ans,opts:['<','>','='],g:`${a}√${b} = √${v1}; ${c}√${d} = √${v2}.\nVì ${v1} ${ans} ${v2} nên ${a}√${b} ${ans} ${c}√${d}.`}}],
   [4,()=>{/* rút gọn tổng căn đồng dạng */const b=P([2,3,5,6,7]),k1=R(1,5),k2=R(1,5),k3=R(1,4),m1=R(1,4),m2=R(1,4)*P([1,-1]),m3=P([0,1,-1]);
    const c=m1*k1+m2*k2+m3*k3;if(c<=0||k1===k2||(m3&&(k3===k1||k3===k2)))return null;const term=(m,k,first)=>m===0?'':((first?(m<0?'–':''):(m<0?' – ':' + '))+(Math.abs(m)===1?'':Math.abs(m))+'√'+(k*k*b));
    const ex=term(m1,k1,1)+term(m2,k2,0)+term(m3,k3,0),ans=RT(c,b);
    return {q:`Rút gọn biểu thức: ${ex}`,a:ans,opts:U(ans,[RT(c+1,b),RT(Math.abs(m1*k1-m2*k2)||c+2,b),RT(m1+m2+m3>0?m1+m2+m3:c+3,b),RT(c,b*2)]),
     g:`${[[m1,k1],[m2,k2],[m3,k3]].filter(t=>t[0]&&t[1]>1).map(t=>`√${t[1]*t[1]*b} = ${RT(t[1],b)}`).join('; ')}.\n${ex} = ${[[m1,k1],[m2,k2],[m3,k3]].filter(t=>t[0]).map((t,i)=>(i?(t[0]<0?' – ':' + '):(t[0]<0?'–':''))+(Math.abs(t[0])===1?'':Math.abs(t[0])+'·')+RT(t[1],b)).join('')} = ${ans}.`}}],
   [3,()=>{/* trục căn thức ở mẫu a/√b */const b=P(SQF),k=R(1,6),a=k*b*P([1,1,2]),ans=RF(a,b,b);return {q:`Trục căn thức ở mẫu: ${a}/√${b}`,a:ans,opts:U(ans,[RF(a,b,1),`${a}/${b}`,RF(a*b,b,1),RF(1,b,a)]),g:`${a}/√${b} = ${a}·√${b}/(√${b}·√${b}) = ${a}√${b}/${b} = ${ans}.`}}],
   [3,()=>{/* trục căn mẫu dạng 1/(√a ± √b) */let a=R(2,12),b=R(1,a-1);if(rad(a)[0]>1||rad(b)[0]>1&&b!==1&&b!==4&&b!==9)return null;const d=a-b,s=R(0,1),k=d*R(1,3);
    const sb=b===1?'1':b===4?'2':b===9?'3':'√'+b,num=k/d,den=s?`√${a} – ${sb}`:`√${a} + ${sb}`,lh=`√${a} ${s?'+':'–'} ${sb}`,lh2=`√${a} ${s?'–':'+'} ${sb}`,W=t=>num===1?t:num+'('+t+')',ans=W(lh);
    return {q:`Trục căn thức ở mẫu: ${k}/(${den})`,a:ans,opts:U(ans,[W(lh2),`(${lh})/${a+b}`,num===1?`(${lh})/${a-b===1?2:a-b}`:`${k*num}(${lh})`,`–${num===1?'(':num+'('}${lh})`]),
     g:`Nhân cả tử và mẫu với biểu thức liên hợp ${lh}:\n${k}/(${den}) = ${k}(${lh})/[(√${a})² – ${b===1||b===4||b===9?sb+'²':'(√'+b+')²'}] = ${k}(${lh})/${d} = ${ans}.`}}],
   [3,()=>{/* khử mẫu √(a/b) */const b=P([2,3,5,6,7]),a=R(1,6);if(gcd(a,b)!==1)return null;const ans=RF(1,a*b,b);return {q:`Khử mẫu của biểu thức lấy căn: √(${a}/${b})`,a:ans,opts:U(ans,[RF(1,a*b,1),RF(a,b,b),`√${a}/${b}`,RF(1,a*b,b*b)]),g:`√(${a}/${b}) = √(${a}·${b}/${b}²) = √${a*b}/${b}.`}}],
   [2,()=>{/* đưa ra ngoài với biến */const a=R(2,7),b=P([2,3,5]),ans=`${a}x√${b}`;return {q:`Đưa thừa số ra ngoài dấu căn: √(${a*a*b}x²) với x ≥ 0.`,a:ans,opts:[ans,`–${a}x√${b}`,`${a}√(${b}x)`,`${a*b}x`],g:`√(${a*a*b}x²) = √(${a}² · ${b} · x²) = ${a}|x|√${b} = ${a}x√${b} (vì x ≥ 0).`}}]
  ],false);}

 /* =============== Bài 8 – t9_nhancan: khai căn một tích, một thương =============== */
 VA('9','t9_nhancan',.15,[
  [3,()=>{const b=P([2,3,5,6,7]),p=R(1,6),q=R(1,6),v=p*q*b;if(p===1&&q===1)return null;return {q:`Tính: √${p*p*b} · √${q*q*b}`,a:so(v),n:v,g:`√${p*p*b} · √${q*q*b} = √(${p*p*b} · ${q*q*b}) = √${v*v} = ${v}.`}}],
  [3,()=>{const a=R(2,12),b=R(2,12);return {q:`Tính: √(${a*a} · ${b*b})`,a:so(a*b),n:a*b,g:`√(${a*a} · ${b*b}) = √${a*a} · √${b*b} = ${a} · ${b} = ${a*b}.`}}],
  [3,()=>{const b=P([2,3,5,6,7,10]),k=R(2,9),v=k;return {q:`Tính: √${k*k*b} : √${b}`,a:so(v),n:v,g:`√${k*k*b} : √${b} = √(${k*k*b} : ${b}) = √${k*k} = ${k}.`}}],
  [3,()=>{const a=R(1,12),b=R(2,15);if(gcd(a,b)!==1)return null;const ans=frs(a,b);return {q:`Tính: √(${a*a}/${b*b})`,a:ans,opts:U(ans,[frs(b,a),frs(a*a,b),frs(a,b*b),frs(a+1,b)]),g:`√(${a*a}/${b*b}) = √${a*a} / √${b*b} = ${ans}.`}}],
  [3,()=>{const a=R(1,9),b=R(2,9),v=a*b/10;return {q:`Tính: √(${so(a*a/100)} · ${b*b})`,a:so(v),n:v,fm:so,g:`√(${so(a*a/100)} · ${b*b}) = √${so(a*a/100)} · √${b*b} = ${so(a/10)} · ${b} = ${so(v)}.`}}],
  [2,()=>{const a=R(2,6),b=R(2,6),ans=`${a*b}x`;return {q:`Rút gọn: √(${a*a}x) · √(${b*b}x) với x ≥ 0.`,a:ans,opts:[ans,`${a*b}x²`,`${a+b}x`,`${a*b}√x`],g:`√(${a*a}x) · √(${b*b}x) = √(${a*a*b*b}x²) = ${a*b}|x| = ${ans} (vì x ≥ 0).`}}],
  [2,()=>{const a=R(2,9),b=R(2,9);const v=a*b;return {q:`Tính: √${a} · √${a*b*b}`,a:so(a*b),n:a*b,g:`√${a} · √${a*b*b} = √(${a} · ${a*b*b}) = √${a*a*b*b} = ${a*b}.`}}],
  [2,()=>{/* thực tế: diện tích hình chữ nhật có cạnh chứa căn */const b=P([2,3,5]),p=R(1,4),q=R(2,5),v=p*q*b;return {q:`Một hình chữ nhật có chiều dài √${q*q*b} cm và chiều rộng √${p*p*b} cm. Tính diện tích hình chữ nhật đó.`,a:so(v)+' cm²',n:v,fm:z=>so(z)+' cm²',g:`S = √${q*q*b} · √${p*p*b} = √(${q*q*b} · ${p*p*b}) = √${v*v} = ${v} (cm²).`}}]
 ],false);

 /* =============== t9_pytago: định lí Pythagore =============== */
 VA('9','t9_pytago',.12,[
  [3,()=>{/* đảo: có phải tam giác vuông */const nm=P(TEN3),[A,B,C]=nm,ok=R(0,1);let a,b,c;if(ok){const t=P(TRIP),k=P([1,1,2]);[a,b,c]=t.map(x=>x*k)}else{const t=P(TRIP);a=t[0];b=t[1];c=t[2]+P([1,-1,2]);if(!(a+b>c&&c>b))return null}
   return {q:`Tam giác ${A}${B}${C} có ${B}${C} = ${a} cm, ${C}${A} = ${b} cm, ${A}${B} = ${c} cm. Tam giác ${A}${B}${C} có phải là tam giác vuông không?`,a:ok?'Có':'Không',opts:CK.slice(),
    sp:`hh:${B} 0 0;${C} ${a} 0;${A} tri ${B} ${C} ${c} ${b};!s ${A}-${B} ${B}-${C} ${C}-${A};!l ${B} ${C} ${a} cm;!l ${C} ${A} ${b} cm;!l ${A} ${B} ${c} cm`,
    g:`Cạnh lớn nhất là ${A}${B} = ${c} cm.\n${A}${B}² = ${so(c*c)}; ${B}${C}² + ${C}${A}² = ${so(a*a)} + ${so(b*b)} = ${so(a*a+b*b)}.\n${ok?`Vì ${A}${B}² = ${B}${C}² + ${C}${A}² nên tam giác ${A}${B}${C} vuông tại ${C} (định lí Pythagore đảo).`:`Vì ${so(c*c)} ≠ ${so(a*a+b*b)} nên tam giác ${A}${B}${C} không phải là tam giác vuông.`}`}}],
  [3,()=>{/* thang dựa tường */const t=P(TRIP.slice(0,6)),k=P([0.5,1]),a=t[0]*k,b=t[1]*k,c=t[2]*k;if(!Number.isInteger(a*2))return null;
   return {q:`Một chiếc thang dài ${so(c)} m dựa vào một bức tường thẳng đứng, chân thang cách chân tường ${so(a)} m. Hỏi đầu thang chạm tường ở độ cao bao nhiêu mét?`,a:so(b)+' m',n:b,fm:z=>so(z)+' m',
    sp:RTI(['H','B','A'],a,b,{vp:so(a)+' m',pq:so(c)+' m',vq:'?'}),g:`Gọi AB là thang, H là chân tường; tam giác ABH vuông tại H.\nAH² = AB² – BH² = ${so(c)}² – ${so(a)}² = ${so(c*c)} – ${so(a*a)} = ${so(b*b)}\n⇒ AH = ${so(b)} m.`}}],
  [3,()=>{/* đường chéo hình chữ nhật */const t=P(TRIP),k=P([1,2,3]),a=t[0]*k,b=t[1]*k,c=t[2]*k,nm=P([['A','B','C','D'],['M','N','P','Q']]),[A,B,C,D]=nm;
   return {q:`Hình chữ nhật ${A}${B}${C}${D} có ${A}${B} = ${b} cm, ${B}${C} = ${a} cm. Tính độ dài đường chéo ${A}${C}.`,a:c+' cm',n:c,fm:z=>so(z)+' cm',
    sp:`hh:${A} 0 0;${B} ${b} 0;${C} ${b} ${a};${D} 0 ${a};!s ${A}-${B} ${B}-${C} ${C}-${D} ${D}-${A} ${A}-${C};!r ${B} ${A} ${C};!l ${A} ${B} ${b} cm;!l ${B} ${C} ${a} cm;!l ${A} ${C} ?`,g:`Tam giác ${A}${B}${C} vuông tại ${B}:\n${A}${C}² = ${A}${B}² + ${B}${C}² = ${so(b*b)} + ${so(a*a)} = ${so(c*c)} ⇒ ${A}${C} = ${c} cm.`}}],
  [3,()=>{/* cạnh huyền không chính phương */const a=R(1,9),b=R(a,12),s=a*a+b*b,[k,m]=rad(s);if(m===1)return null;const nm=P(TEN3),[A,B,C]=nm,ans=RT(k,m)+' cm';
   return {q:`Cho tam giác ${A}${B}${C} vuông tại ${A} có ${A}${B} = ${a} cm, ${A}${C} = ${b} cm. Tính độ dài ${B}${C}.`,a:ans,opts:U(ans,[`${a+b} cm`,RT(1,a*a+b)+' cm',RT(1,Math.abs(b*b-a*a)||s+1)+' cm',RT(1,s+1)+' cm',RT(1,s-1)+' cm']),
    sp:RTI(nm,a,b,{vp:a+' cm',vq:b+' cm',pq:'?'}),g:`${B}${C}² = ${A}${B}² + ${A}${C}² = ${a*a} + ${b*b} = ${s}\n⇒ ${B}${C} = √${s}${k>1?' = '+RT(k,m):''} (cm).`}}],
  [3,()=>{/* tam giác cân: đường cao */const t=P(TRIP),k=P([1,2]),h=t[1]*k,x=t[0]*k,c=t[2]*k,nm=P(TEN3X),[A,B,C]=nm;
   return {q:`Tam giác ${A}${B}${C} cân tại ${A} có ${A}${B} = ${A}${C} = ${c} cm, ${B}${C} = ${2*x} cm. Tính độ dài đường cao ${A}H.`,a:h+' cm',n:h,fm:z=>so(z)+' cm',
    sp:`hh:${B} 0 0;${C} ${2*x} 0;H ${x} 0;${A} ${x} ${h};!s ${A}-${B} ${B}-${C} ${C}-${A};!d ${A}-H;!r H ${C} ${A};!l ${A} ${B} ${c} cm;!l ${B} ${C} ${2*x} cm;!l ${A} H ?;!an H;!txt H H`,
    g:`Trong tam giác cân, đường cao ${A}H cũng là trung tuyến nên ${B}H = ${2*x} : 2 = ${x} cm.\nTam giác ${A}H${B} vuông tại H: ${A}H² = ${c}² – ${x}² = ${c*c-x*x} ⇒ ${A}H = ${h} cm.`}}],
  [2,()=>{/* đường chéo hình vuông */const a=R(2,15),nm=P([['A','B','C','D'],['M','N','P','Q']]),[A,B,C,D]=nm,ans=RT(a,2)+' cm';
   return {q:`Hình vuông ${A}${B}${C}${D} có cạnh ${a} cm. Tính độ dài đường chéo ${A}${C}.`,a:ans,opts:U(ans,[(2*a)+' cm',RT(a,3)+' cm',RT(1,2*a)+' cm',RT(2*a,2)+' cm']),
    sp:`hh:${A} 0 0;${B} ${a} 0;${C} ${a} ${a};${D} 0 ${a};!s ${A}-${B} ${B}-${C} ${C}-${D} ${D}-${A} ${A}-${C};!l ${A} ${B} ${a} cm;!l ${A} ${C} ?`,g:`Tam giác ${A}${B}${C} vuông cân tại ${B}:\n${A}${C}² = ${a}² + ${a}² = ${2*a*a} ⇒ ${A}${C} = √${2*a*a} = ${a}√2 (cm).`}}]
 ],true);

 /* =============== Bài 11 – t9_tsl: tỉ số lượng giác của góc nhọn =============== */
 {const V={sin:{30:'1/2',45:'√2/2',60:'√3/2'},cos:{30:'√3/2',45:'√2/2',60:'1/2'},tan:{30:'√3/3',45:'1',60:'√3'},cot:{30:'√3',45:'1',60:'√3/3'}},ALLV=['1/2','√2/2','√3/2','√3/3','√3','1'];
  const angI=(al,lab)=>RTI(['A','B','C'],4,4*Math.tan(al*Math.PI/180),{aP:lab});
  VA('9','t9_tsl',.1,[
   [3,()=>{const f=P(['sin','cos','tan','cot']),al=P([30,45,60]),ans=V[f][al];return {q:`${f} ${al}° = ?`,a:ans,opts:U(ans,SH(ALLV)),sp:angI(al,al+'°'),g:`Theo bảng giá trị lượng giác của các góc đặc biệt: ${f} ${al}° = ${ans}.`}}],
   [4,()=>{/* tỉ số từ cạnh */const t=P(TRIP),k=P([1,1,2]),[a,b,c]=t.map(x=>x*k),nm=P(TEN3),[A,B,C]=nm,sw=R(0,1),ab=sw?b:a,ac=sw?a:b,f=P(['sin','cos','tan','cot']),giv=R(0,1);
    const val={sin:[ac,c],cos:[ab,c],tan:[ac,ab],cot:[ab,ac]}[f],ans=frs(val[0],val[1]);
    const q=giv?`Cho tam giác ${A}${B}${C} vuông tại ${A} có ${A}${B} = ${ab} cm, ${A}${C} = ${ac} cm. Tính ${f} ${B}.`:`Cho tam giác ${A}${B}${C} vuông tại ${A} có ${A}${B} = ${ab} cm, ${B}${C} = ${c} cm. Tính ${f} ${B}.`;
    const sai=[frs(val[1],val[0]),frs(ab,c),frs(ac,c),frs(ac,ab),frs(ab,ac)].filter(x=>x!==ans);
    return {q,a:ans,opts:U(ans,SH(sai)),sp:RTI(nm,ab,ac,giv?{vp:ab+' cm',vq:ac+' cm',aP:'?'}:{vp:ab+' cm',pq:c+' cm',aP:'?'}),
     g:(giv?`${B}${C} = √(${ab}² + ${ac}²) = ${c} (cm).\n`:`${A}${C} = √(${c}² – ${ab}²) = ${ac} (cm).\n`)+`${f} ${B} = ${{sin:`${A}${C}/${B}${C}`,cos:`${A}${B}/${B}${C}`,tan:`${A}${C}/${A}${B}`,cot:`${A}${B}/${A}${C}`}[f]} = ${val[0]}/${val[1]}${ans!==val[0]+'/'+val[1]?' = '+ans:''}.`}}],
   [3,()=>{/* góc phụ nhau */const al=R(10,80);if(al===45)return null;const f=P(['sin','cos','tan','cot']),g2={sin:'cos',cos:'sin',tan:'cot',cot:'tan'}[f];
    return {q:`Điền số thích hợp: ${f} ${al}° = ${g2} …°`,a:(90-al)+'°',n:90-al,fm:z=>so(z)+'°',sp:angI(al,al+'°'),g:`Hai góc phụ nhau thì sin góc này bằng côsin góc kia, tang góc này bằng côtang góc kia.\n${f} ${al}° = ${g2} (90° – ${al}°) = ${g2} ${90-al}°.`}}],
   [3,()=>{/* biết sin → cos, tan */const t=P(TRIP.slice(0,6)),[a,b,c]=[t[0],t[1],t[2]],sw=R(0,1),op=sw?a:b,ad=sw?b:a,gv=P(['sin','cos']),f=gv==='sin'?P(['cos','tan']):P(['sin','cot']);
    const vgv=gv==='sin'?frs(op,c):frs(ad,c),vv={sin:[op,c],cos:[ad,c],tan:[op,ad],cot:[ad,op]}[f],ans=frs(vv[0],vv[1]);
    return {q:`Cho góc nhọn α có ${gv} α = ${vgv}. Tính ${f} α.`,a:ans,opts:U(ans,SH([frs(vv[1],vv[0]),frs(op,c),frs(ad,c),frs(op,ad),frs(ad,op)].filter(x=>x!==ans))),sp:RTI(['A','B','C'],ad,op,{aP:'α'}),
     g:gv==='sin'?`sin²α + cos²α = 1 ⇒ cos α = √(1 – ${op*op}/${c*c}) = √(${ad*ad}/${c*c}) = ${frs(ad,c)}.\n${f==='cos'?'':`tan α = sin α / cos α = ${frs(op,c)} : ${frs(ad,c)} = ${ans}.`}`:`sin²α + cos²α = 1 ⇒ sin α = √(1 – ${ad*ad}/${c*c}) = √(${op*op}/${c*c}) = ${frs(op,c)}.\n${f==='sin'?'':`cot α = cos α / sin α = ${frs(ad,c)} : ${frs(op,c)} = ${ans}.`}`}}],
   /* biểu thức với góc phụ nhau, sin²+cos² */[2,()=>{const k=R(0,2),al=R(10,80);
    if(k===0)return {q:`Tính: sin ${al}° : cos ${90-al}°`,a:'1',n:1,sp:angI(al,al+'°'),g:`${al}° và ${90-al}° là hai góc phụ nhau nên sin ${al}° = cos ${90-al}°.\nVậy sin ${al}° : cos ${90-al}° = 1.`};
    if(k===1)return {q:`Tính: tan ${al}° · cot ${al}°`,a:'1',n:1,sp:angI(al,al+'°'),g:`tan α · cot α = (sin α/cos α) · (cos α/sin α) = 1.\nVậy tan ${al}° · cot ${al}° = 1.`};
    const m=R(2,9);return {q:`Tính: ${m}sin² ${al}° + ${m}cos² ${al}°`,a:String(m),n:m,sp:angI(al,al+'°'),g:`${m}sin² ${al}° + ${m}cos² ${al}° = ${m}(sin² ${al}° + cos² ${al}°) = ${m} · 1 = ${m}.`}}],
   [2,()=>{/* MTCT */const f=P(['sin','cos','tan']),al=R(12,78),v=Math[f](al*Math.PI/180),rv=Math.round(v*1000)/1000;if(Math.abs(v*1000-Math.floor(v*1000)-0.5)<0.03)return null;
    return {q:`Dùng máy tính cầm tay, tính ${f} ${al}° (làm tròn đến chữ số thập phân thứ ba).`,a:so(rv),n:rv,fm:so,sp:angI(al,al+'°'),g:`Bấm máy (chế độ độ – D): ${f} ${al}° ≈ ${so(Math.round(v*1e5)/1e5)}… ≈ ${so(rv)}.`}}]
  ],true);}

 /* =============== Bài 18 – t9_hamsoax2: hàm số y = ax² =============== */
 {const AF=a=>a===1?'':a===-1?'–':a===0.5?'1/2 ':a===-0.5?'–1/2 ':so(a);const ps=v=>v<0?'('+so(v)+')':so(v);
  VA('9','t9_hamsoax2',.12,[
   [3,()=>{/* tìm a biết điểm */const a=P([1,2,3,-1,-2,-3,4,-4,0.5,-0.5]),x=R(2,6)*P([1,-1]),y=a*x*x;if(!Number.isInteger(y))return null;
    return {q:`Đồ thị hàm số y = ax² đi qua điểm M(${so(x)}; ${so(y)}). Tìm hệ số a.`,a:'a = '+so(a),n:a,fm:z=>'a = '+so(z),g:`Thay x = ${so(x)}, y = ${so(y)} vào y = ax²: ${so(y)} = a · ${ps(x)}² = ${x*x}a\n⇒ a = ${so(y)} : ${x*x} = ${so(a)}.`}}],
   [3,()=>{/* điểm thuộc đồ thị */const a=P([1,2,3,-1,-2,-3]),x=R(1,6)*P([1,-1]),ok=R(0,1),y=ok?a*x*x:a*x*x+P([1,-1,2,-2,a*x]);if(!ok&&y===a*x*x)return null;
    return {q:`Điểm A(${so(x)}; ${so(y)}) có thuộc đồ thị hàm số y = ${AF(a)}x² không?`,a:ok?'Có':'Không',opts:CK.slice(),g:`Thay x = ${so(x)}: y = ${a===1?'':ps(a)+' · '}${ps(x)}² = ${so(a*x*x)}.\n${ok?`Bằng tung độ của A nên A thuộc đồ thị.`:`${so(a*x*x)} ≠ ${so(y)} nên A không thuộc đồ thị.`}`}}],
   [3,()=>{/* tìm x biết y */const a=P([1,2,3,-1,-2,0.5]),x=R(2,8),y=a*x*x;if(!Number.isInteger(y))return null;const ans='x = '+x+' hoặc x = –'+x;
    return {q:`Cho hàm số y = ${AF(a)}x². Tìm các giá trị của x để y = ${so(y)}.`,a:ans,opts:[ans,'x = '+x,'x = –'+x,'x = '+(x*x)+' hoặc x = –'+(x*x)],g:`${AF(a)}x² = ${so(y)} ⇔ x² = ${so(y)} : ${ps(a)} = ${x*x} ⇔ x = ${x} hoặc x = –${x}.`}}],
   [2,()=>{/* a = phân số */const d=P([2,3,4]),c=P([1,-1,3,-3]),x=d*R(1,4)*P([1,-1]);if(gcd(c,d)!==1)return null;const y=c*x*x/d;
    return {q:`Cho hàm số y = ${c<0?'–':''}${Math.abs(c)}/${d} x². Tính giá trị của y tại x = ${so(x)}.`,a:'y = '+so(y),n:y,fm:z=>'y = '+so(z),g:`y = ${c<0?'–':''}${Math.abs(c)}/${d} · ${ps(x)}² = ${c<0?'–':''}${Math.abs(c)}/${d} · ${x*x} = ${so(y)}.`}}],
   [2,()=>{/* tính chất đồ thị */const a=P([1,2,3,-1,-2,-3,0.5,-0.5]),k=R(0,1),ans=k?(a>0?'phía trên trục hoành':'phía dưới trục hoành'):(a>0?'O là điểm thấp nhất của đồ thị':'O là điểm cao nhất của đồ thị');
    return k?{q:`Đồ thị hàm số y = ${AF(a)}x² (không kể gốc O) nằm ở:`,a:ans,opts:['phía trên trục hoành','phía dưới trục hoành','bên phải trục tung','bên trái trục tung'],g:`Hệ số a = ${so(a)} ${a>0?'> 0':'< 0'} nên đồ thị nằm ${ans} (O là điểm ${a>0?'thấp':'cao'} nhất).`}
     :{q:`Khẳng định nào đúng về đồ thị hàm số y = ${AF(a)}x²?`,a:ans,opts:['O là điểm thấp nhất của đồ thị','O là điểm cao nhất của đồ thị','Đồ thị nhận trục hoành làm trục đối xứng','Đồ thị là một đường thẳng'],g:`Đồ thị là parabol đỉnh O, nhận trục tung làm trục đối xứng.\na = ${so(a)} ${a>0?'> 0: đồ thị nằm phía trên trục hoành, O là điểm thấp nhất':'< 0: đồ thị nằm phía dưới trục hoành, O là điểm cao nhất'}.`}}],
   [3,()=>{/* thực tế */const k=R(0,2);
    if(k===0){const t=R(1,6),v=5*t*t;return {q:`Một vật rơi tự do, quãng đường rơi được (bỏ qua sức cản không khí) cho bởi s = 5t² (s tính bằng mét, t tính bằng giây). Sau ${t} giây vật rơi được bao nhiêu mét?`,a:v+' m',n:v,fm:z=>so(z)+' m',g:`s = 5 · ${t}² = 5 · ${t*t} = ${v} (m).`}}
    if(k===1){const t=R(1,8),v=5*t*t;return {q:`Một vật được thả rơi từ độ cao ${v} m. Quãng đường rơi được cho bởi s = 5t² (s tính bằng mét, t tính bằng giây). Sau bao nhiêu giây vật chạm đất?`,a:t+' giây',n:t,fm:z=>so(z)+' giây',g:`Vật chạm đất khi s = ${v}: 5t² = ${v} ⇒ t² = ${t*t} ⇒ t = ${t} (vì t > 0).`}}
    const x=R(2,20),m=P([2,3]);return {q:`Diện tích hình vuông cạnh x (cm) là S = x². Nếu cạnh hình vuông tăng ${m} lần thì diện tích tăng bao nhiêu lần?`,a:(m*m)+' lần',n:m*m,fm:z=>so(z)+' lần',g:`Cạnh mới ${m}x ⇒ diện tích mới (${m}x)² = ${m*m}x².\nVậy diện tích tăng ${m*m} lần.`}}],
   [2,()=>{/* bảng giá trị: ô còn thiếu */const a=P([1,2,-1,-2,3]),xs=[-2,-1,0,1,2],i=R(0,4),x=xs[i]*P([1,2]),y=a*x*x;
    return {q:`Cho hàm số y = ${AF(a)}x². Trong bảng giá trị, ứng với x = ${so(x)} thì y bằng bao nhiêu?`,a:so(y),n:y,g:`y = ${a===1?'':ps(a)+' · '}${ps(x)}² = ${so(y)}.`}}]
  ],false);}

 /* =============== Bài 15 – t9_duongtron: độ dài cung, diện tích hình quạt, hình vành khuyên =============== */
 {const pi=(k,d)=>{const g=gcd(k,d);k/=g;d/=g;return d===1?(k===1?'π':so(k)+'π'):(k===1?'':so(k))+'π/'+d};
  /* "kπ/d" → hiển thị a·π dạng app: dùng "kπ/d" */
  VA('9','t9_duongtron',.12,[
   [4,()=>{/* độ dài cung (theo π) */const r=R(2,12),n=P([30,45,60,72,90,120,135,150,180,240,270]),num=r*n,den=180,ans=pi(num,den)+' cm',O=P(['O','I']);
    return {q:`Tính độ dài cung ${n}° của đường tròn (${O}; ${r} cm) (để kết quả theo π).`,a:ans,opts:U(ans,[pi(num,360)+' cm',pi(r*r*n,360)+' cm',pi(2*num,den)+' cm',pi(num,90)+' cm']),
     sp:`hh:${O} 0 0;A pol ${O} ${r} 0;B pol ${O} ${r} ${n};!c ${O} ${r};!s ${O}-A ${O}-B;!cung ${O} A B;!a A ${O} B 1 ${n}°;!l ${O} A ${r} cm;!dot ${O}`,
     g:`Độ dài cung n°: l = πRn/180.\nl = π · ${r} · ${n}/180 = ${ans.replace(' cm','')} (cm).`}}],
   [4,()=>{/* diện tích hình quạt */const r=R(2,12),n=P([30,45,60,72,90,120,135,150,180,240]),ans=pi(r*r*n,360)+' cm²',O=P(['O','I']);
    return {q:`Tính diện tích hình quạt tròn bán kính ${r} cm, ứng với cung ${n}° (để kết quả theo π).`,a:ans,opts:U(ans,[pi(r*n,180)+' cm²',pi(r*r*n,180)+' cm²',pi(r*n,360)+' cm²',pi(r*r,1)+' cm²']),
     sp:`hh:${O} 0 0;A pol ${O} ${r} 0;B pol ${O} ${r} ${n};!c ${O} ${r};!quat ${O} A B;!s ${O}-A ${O}-B;!a A ${O} B 1 ${n}°;!l ${O} A ${r} cm;!dot ${O}`,
     g:`Diện tích hình quạt: S = πR²n/360.\nS = π · ${r}² · ${n}/360 = ${ans.replace(' cm²','')} (cm²).`}}],
   [3,()=>{/* hình vành khuyên */const r=R(1,8),Rr=r+R(1,6),ans=pi(Rr*Rr-r*r,1)+' cm²';
    return {q:`Tính diện tích hình vành khuyên giới hạn bởi hai đường tròn đồng tâm có bán kính ${Rr} cm và ${r} cm (để kết quả theo π).`,a:ans,opts:U(ans,[pi((Rr-r)*(Rr-r),1)+' cm²',pi(Rr*Rr+r*r,1)+' cm²',pi(2*(Rr-r),1)+' cm²',pi(Rr*Rr,1)+' cm²']),
     sp:`hh:O 0 0;A pol O ${Rr} 20;B pol O ${r} 150;!c O ${Rr};!c O ${r};!s O-A O-B;!l O A ${Rr} cm;!l O B ${r} cm;!dot O`,g:`S = π(R² – r²) = π(${Rr}² – ${r}²) = π(${Rr*Rr} – ${r*r}) = ${ans.replace(' cm²','')} (cm²).`}}],
   [3,()=>{/* số gần đúng */const r=R(2,15),h=R(0,2);
    if(h===0){const v=Math.round(2*3.14*r*100)/100;return {q:`Tính chu vi đường tròn bán kính ${r} cm (lấy π ≈ 3,14).`,a:so(v)+' cm',n:v,fm:z=>so(z)+' cm',sp:CIRC('O',r,'r = '+r+' cm'),g:`C = 2πR ≈ 2 · 3,14 · ${r} = ${so(v)} (cm).`}}
    if(h===1){const v=Math.round(3.14*r*r*100)/100;return {q:`Tính diện tích hình tròn bán kính ${r} cm (lấy π ≈ 3,14).`,a:so(v)+' cm²',n:v,fm:z=>so(z)+' cm²',sp:CIRC('O',r,'r = '+r+' cm'),g:`S = πR² ≈ 3,14 · ${r}² = 3,14 · ${r*r} = ${so(v)} (cm²).`}}
    const n=P([30,60,90,120,150]),v=Math.round(3.14*r*n/180*100)/100;return {q:`Tính độ dài cung ${n}° của đường tròn bán kính ${r} cm (lấy π ≈ 3,14, làm tròn đến chữ số thập phân thứ hai).`,a:so(v)+' cm',n:v,fm:z=>so(z)+' cm',
     sp:`hh:O 0 0;A pol O ${r} 0;B pol O ${r} ${n};!c O ${r};!s O-A O-B;!cung O A B;!a A O B 1 ${n}°;!l O A ${r} cm;!dot O`,g:`l = πRn/180 ≈ 3,14 · ${r} · ${n}/180 ≈ ${so(v)} (cm).`}}],
   [2,()=>{/* ngược: biết độ dài cung → số đo */const r=R(2,12),n=P([30,45,60,90,120,150,180]),ans=n+'°';
    return {q:`Một cung tròn của đường tròn bán kính ${r} cm có độ dài ${pi(r*n,180)} cm. Tính số đo của cung đó.`,a:ans,n:n,fm:z=>so(z)+'°',sp:`hh:O 0 0;A pol O ${r} 0;B pol O ${r} ${n};!c O ${r};!s O-A O-B;!cung O A B;!a A O B 1 ?;!l O A ${r} cm;!dot O`,
     g:`l = πRn/180 ⇒ n = 180l/(πR) = 180 · ${pi(r*n,180)} : (π · ${r}) = ${n}.\nVậy cung có số đo ${n}°.`}}],
   [2,()=>{/* biết chu vi → bán kính */const r=R(2,20),ans=r+' cm';return {q:`Một đường tròn có chu vi ${pi(2*r,1)} cm. Tính bán kính của đường tròn.`,a:ans,n:r,fm:z=>so(z)+' cm',sp:CIRC('O',r,'R = ?'),g:`C = 2πR ⇒ R = C : (2π) = ${pi(2*r,1)} : 2π = ${r} (cm).`}}]
  ],true);}

 /* =============== Bài 27 – t9_gocnt: góc nội tiếp, góc ở tâm =============== */
 {const CI=(ex)=>`hh:O 0 0;`+ex;
  VA('9','t9_gocnt',.12,[
   [3,()=>{/* biết góc nội tiếp → góc ở tâm */const x=R(15,85),nm=P([['A','B','C'],['M','N','P'],['D','E','F']]),[A,B,C]=nm,t=x*2,b=-90-x,c=-90+x;
    return {q:`Cho đường tròn (O), các điểm ${A}, ${B}, ${C} thuộc đường tròn, góc ${A}${C}${B} = ${x}° (O nằm trong góc ${A}${C}${B}). Tính số đo góc ở tâm ${A}O${B}.`,a:t+'°',n:t,fm:z=>so(z)+'°',
     sp:CI(`${A} pol O 3 ${r3(-90-x)};${B} pol O 3 ${r3(-90+x)};${C} pol O 3 90;!c O 3;!s O-${A} O-${B} ${C}-${A} ${C}-${B};!a ${A} ${C} ${B} 1 ${x}°;!a ${A} O ${B} 2 ?;!dot O`),
     g:`Góc nội tiếp ${A}${C}${B} và góc ở tâm ${A}O${B} cùng chắn cung ${A}${B} nên góc ${A}O${B} = 2 · góc ${A}${C}${B} = 2 · ${x}° = ${t}°.`}}],
   [3,()=>{/* góc nội tiếp chắn nửa đường tròn */const x=R(15,75),nm=P([['A','B','C'],['M','N','P'],['D','E','F']]),[A,B,C]=nm,v=90-x;
    return {q:`Cho đường tròn (O) đường kính ${B}${C}, điểm ${A} thuộc đường tròn (khác ${B}, ${C}). Biết góc ${A}${B}${C} = ${x}°. Tính góc ${A}${C}${B}.`,a:v+'°',n:v,fm:z=>so(z)+'°',
     sp:CI(`${B} -3 0;${C} 3 0;${A} pol O 3 ${r3(180-2*x)};!c O 3;!s ${B}-${C} ${A}-${B} ${A}-${C};!a ${C} ${B} ${A} 1 ${x}°;!a ${A} ${C} ${B} 2 ?;!dot O`),
     g:`Góc ${B}${A}${C} là góc nội tiếp chắn nửa đường tròn nên góc ${B}${A}${C} = 90°.\nTrong tam giác ${A}${B}${C}: góc ${A}${C}${B} = 90° – ${x}° = ${v}°.`}}],
   [3,()=>{/* cung bị chắn */const x=R(15,85),nm=P([['A','B','C'],['M','N','P']]),[A,B,C]=nm,lon=R(0,1),v=lon?360-2*x:2*x;
    return {q:`Cho góc nội tiếp ${A}${C}${B} = ${x}° của đường tròn (O). Tính số đo cung ${lon?'lớn':'nhỏ'} ${A}${B}.`,a:v+'°',n:v,fm:z=>so(z)+'°',
     sp:CI(`${A} pol O 3 ${r3(-90-x)};${B} pol O 3 ${r3(-90+x)};${C} pol O 3 90;!c O 3;!s ${C}-${A} ${C}-${B};!cung O ${A} ${B};!a ${A} ${C} ${B} 1 ${x}°;!dot O`),
     g:`Số đo góc nội tiếp bằng nửa số đo cung bị chắn nên sđ cung nhỏ ${A}${B} = 2 · ${x}° = ${2*x}°.`+(lon?`\nSđ cung lớn ${A}${B} = 360° – ${2*x}° = ${v}°.`:'')}}],
   [3,()=>{/* hai góc nội tiếp cùng chắn một cung */const x=R(20,70),nm=P([['A','B','C','D'],['M','N','P','Q']]),[A,B,C,D]=nm;
    return {q:`Bốn điểm ${A}, ${B}, ${C}, ${D} cùng thuộc đường tròn (O), trong đó ${C} và ${D} nằm cùng phía đối với ${A}${B}. Biết góc ${A}${C}${B} = ${x}°. Tính góc ${A}${D}${B}.`,a:x+'°',n:x,fm:z=>so(z)+'°',
     sp:CI(`${A} pol O 3 ${r3(-90-x)};${B} pol O 3 ${r3(-90+x)};${C} pol O 3 ${R(60,80)};${D} pol O 3 ${R(110,135)};!c O 3;!s ${C}-${A} ${C}-${B} ${D}-${A} ${D}-${B};!a ${A} ${C} ${B} 1 ${x}°;!a ${A} ${D} ${B} 2 ?`),
     g:`Góc ${A}${C}${B} và góc ${A}${D}${B} là hai góc nội tiếp cùng chắn cung ${A}${B} nên bằng nhau.\nVậy góc ${A}${D}${B} = ${x}°.`}}],
   [2,()=>{/* tam giác cân OAB */const t=R(20,80)*2,nm=P([['A','B','C'],['M','N','P']]),[A,B,C]=nm,v=(180-t)/2;
    return {q:`Cho đường tròn (O) và dây ${A}${B} sao cho góc ở tâm ${A}O${B} = ${t}°. Tính góc O${A}${B}.`,a:so(v)+'°',n:v,fm:z=>so(z)+'°',
     sp:CI(`${A} pol O 3 ${r3(-90-t/2)};${B} pol O 3 ${r3(-90+t/2)};!c O 3;!s O-${A} O-${B} ${A}-${B};!a ${A} O ${B} 1 ${t}°;!a O ${A} ${B} 2 ?;!dot O`),
     g:`O${A} = O${B} (bán kính) nên tam giác O${A}${B} cân tại O.\nGóc O${A}${B} = (180° – ${t}°) : 2 = ${so(v)}°.`}}]
  ],true);}

 /* =============== Bài 32 – t9_hinhcau: hình cầu =============== */
 {const pi=(k,d)=>{const g=gcd(k,d);k/=g;d/=g;return d===1?(k===1?'π':so(k)+'π'):(k===1?'':so(k))+'π/'+d};
  VA('9','t9_hinhcau',.12,[
   [4,()=>DV((()=>{/* diện tích mặt cầu (π) */const r=R(1,20),dk=R(0,1),ans=pi(4*r*r,1)+' cm²';return {q:`Tính diện tích mặt cầu có ${dk?'đường kính '+(2*r):'bán kính '+r} cm (để kết quả theo π).`,a:ans,opts:U(ans,[pi(r*r,1)+' cm²',pi(2*r*r,1)+' cm²',pi(16*r*r,1)+' cm²',pi(4*r*r*r,3)+' cm²']),
    sp:'kg:cau:'+Math.min(r,6),g:(dk?`Bán kính R = ${2*r} : 2 = ${r} (cm).\n`:'')+`S = 4πR² = 4π · ${r}² = ${ans.replace(' cm²','')} (cm²).`}})())],
   [4,()=>DV((()=>{/* thể tích (π) */const r=R(1,15),dk=R(0,1),ans=pi(4*r**3,3)+' cm³';return {q:`Tính thể tích hình cầu có ${dk?'đường kính '+(2*r):'bán kính '+r} cm (để kết quả theo π).`,a:ans,opts:U(ans,[pi(4*r*r,1)+' cm³',pi(4*r**3,1)+' cm³',pi(r**3,3)+' cm³',pi(32*r**3,3)+' cm³']),
    sp:'kg:cau:'+Math.min(r,6),g:(dk?`Bán kính R = ${2*r} : 2 = ${r} (cm).\n`:'')+`V = 4/3 πR³ = 4/3 · π · ${r}³ = 4/3 · ${so(r**3)}π = ${ans.replace(' cm³','')} (cm³).`}})())],
   [3,()=>DV((()=>{/* ngược */const r=R(1,12),h=R(0,1);if(h)return {q:`Một mặt cầu có diện tích ${pi(4*r*r,1)} cm². Tính bán kính của mặt cầu.`,a:r+' cm',n:r,fm:z=>so(z)+' cm',sp:'kg:cau:'+Math.min(r,6),g:`4πR² = ${pi(4*r*r,1)} ⇒ R² = ${r*r} ⇒ R = ${r} (cm).`};
    return {q:`Một hình cầu có thể tích ${pi(4*r**3,3)} cm³. Tính bán kính của hình cầu.`,a:r+' cm',n:r,fm:z=>so(z)+' cm',sp:'kg:cau:'+Math.min(r,6),g:`4/3 πR³ = ${pi(4*r**3,3)} ⇒ R³ = ${pi(4*r**3,3).replace('π','')} · 3/4 = ${r**3} ⇒ R = ${r} (cm).`}})())],
   [3,()=>{/* số gần đúng, thực tế */const k=R(0,2);
    if(k===0){const d=P([22,24,20,18,30,40,7,6,4]),r=d/2,v=Math.round(4*3.14*r*r*100)/100,vat=d>=18?P(['quả bóng đá','quả bóng chuyền','quả bóng rổ']):P(['viên bi','quả bóng bàn','quả cầu thủy tinh']);
     return {q:`Một ${vat} có dạng hình cầu đường kính ${d} cm. Tính diện tích bề mặt của ${vat} (lấy π ≈ 3,14, làm tròn đến chữ số thập phân thứ hai).`,a:so(v)+' cm²',n:v,fm:z=>so(z)+' cm²',sp:'kg:cau:'+Math.min(r,6),g:`R = ${d} : 2 = ${so(r)} (cm).\nS = 4πR² ≈ 4 · 3,14 · ${so(r)}² ≈ ${so(v)} (cm²).`}}
    if(k===1){const r=R(2,9),v=Math.round(4*3.14*r**3/3*100)/100;return {q:`Tính thể tích hình cầu bán kính ${r} cm (lấy π ≈ 3,14, làm tròn đến chữ số thập phân thứ hai).`,a:so(v)+' cm³',n:v,fm:z=>so(z)+' cm³',sp:'kg:cau:'+Math.min(r,6),g:`V = 4/3 πR³ ≈ 4/3 · 3,14 · ${r**3} ≈ ${so(v)} (cm³).`}}
    const r=R(1,10)*3,v=2*r**3/3,ans=pi(2*r**3,3)+' cm³';return {q:`Một cái bát có dạng nửa hình cầu bán kính ${r} cm. Tính thể tích của cái bát (để kết quả theo π).`,a:ans,opts:U(ans,[pi(4*r**3,3)+' cm³',pi(2*r*r,1)+' cm³',pi(r**3,3)+' cm³']),sp:'kg:cau:'+Math.min(r,6),g:`Thể tích nửa hình cầu: V = 1/2 · 4/3 πR³ = 2/3 π · ${r}³ = ${ans.replace(' cm³','')} (cm³).`}}],
   [2,()=>DV((()=>{/* mặt cắt qua tâm */const r=R(2,15),h=R(0,1),ans=h?pi(r*r,1)+' cm²':pi(2*r,1)+' cm';
    return {q:`Cắt hình cầu bán kính ${r} cm bởi một mặt phẳng đi qua tâm. Tính ${h?'diện tích':'chu vi'} của hình tròn mặt cắt (để kết quả theo π).`,a:ans,opts:h?U(ans,[pi(4*r*r,1)+' cm²',pi(2*r,1)+' cm²',pi(r*r,2)+' cm²']):U(ans,[pi(r,1)+' cm',pi(r*r,1)+' cm',pi(4*r,1)+' cm']),sp:'kg:cau:'+Math.min(r,6),
     g:`Mặt cắt qua tâm là hình tròn lớn có bán kính bằng bán kính hình cầu R = ${r} cm.\n${h?`S = πR² = ${ans.replace(' cm²','')} (cm²).`:`C = 2πR = ${ans.replace(' cm','')} (cm).`}`}})())],
   [3,()=>{/* tỉ số khi bán kính thay đổi, cầu nội tiếp lập phương */const h=R(0,2),k=R(2,5);
    if(h===0)return {q:`Nếu bán kính của một hình cầu tăng lên ${k} lần thì thể tích của hình cầu tăng lên bao nhiêu lần?`,a:(k**3)+' lần',n:k**3,fm:z=>so(z)+' lần',sp:'kg:cau:'+(k+1),g:`V = 4/3 πR³. Khi R' = ${k}R: V' = 4/3 π(${k}R)³ = ${k**3} · 4/3 πR³ = ${k**3}V.\nVậy thể tích tăng ${k**3} lần.`};
    if(h===1)return {q:`Nếu bán kính của một mặt cầu tăng lên ${k} lần thì diện tích mặt cầu tăng lên bao nhiêu lần?`,a:(k*k)+' lần',n:k*k,fm:z=>so(z)+' lần',sp:'kg:cau:'+(k+1),g:`S = 4πR². Khi R' = ${k}R: S' = 4π(${k}R)² = ${k*k} · 4πR² = ${k*k}S.\nVậy diện tích tăng ${k*k} lần.`};
    const a=R(1,10)*2,r=a/2,ans=pi(4*r**3,3)+' cm³';return {q:`Một quả cầu được đặt vừa khít trong một hộp hình lập phương cạnh ${a} cm (quả cầu tiếp xúc với các mặt của hộp). Tính thể tích quả cầu (để kết quả theo π).`,a:ans,opts:U(ans,[pi(4*a**3,3)+' cm³',pi(r*r*4,1)+' cm³',pi(r**3,1)+' cm³',pi(4*r**3,1)+' cm³']),sp:'kg:cau:'+Math.min(r,6),g:`Đường kính quả cầu bằng cạnh hộp: 2R = ${a} cm ⇒ R = ${r} cm.\nV = 4/3 πR³ = 4/3 π · ${r**3} = ${ans.replace(' cm³','')} (cm³).`}}],
   [2,()=>{/* hình tròn lớn và mặt cầu */const r=R(2,20),ans='4 lần';return {q:`Một hình cầu có bán kính ${r} cm. Diện tích mặt cầu gấp mấy lần diện tích hình tròn lớn của nó?`,a:ans,n:4,fm:z=>so(z)+' lần',sp:'kg:cau:'+Math.min(r,6),g:`Diện tích mặt cầu: 4π · ${r}² = ${pi(4*r*r,1)} (cm²).\nDiện tích hình tròn lớn: π · ${r}² = ${pi(r*r,1)} (cm²).\nTỉ số: 4.`}}]
  ],true);}

 /* =============== Bài 26 – t9_xs9: xác suất của biến cố =============== */
 {const FS=(a,n)=>{const r=frs(a,n);return U(r,SH([[n-a,n],[a,n+a],[a+1,n],[a,n+1],[Math.max(1,a-1),n],[a,2*n]].filter(t=>t[0]>0&&t[0]<t[1]).map(t=>frs(t[0],t[1])).filter(x=>x!==r)))};
  const OUT=(a,n,g)=>({a:frs(a,n),opts:FS(a,n),g:g+`\nP = ${a}/${n}${frs(a,n)!==a+'/'+n?' = '+frs(a,n):''}.`});
  VA('9','t9_xs9',.12,[
   [2,()=>{const E=[['số chấm là số chẵn',[2,4,6]],['số chấm là số lẻ',[1,3,5]],['số chấm là số nguyên tố',[2,3,5]],['số chấm chia hết cho 3',[3,6]],['số chấm lớn hơn 4',[5,6]],['số chấm nhỏ hơn 3',[1,2]],['số chấm không nhỏ hơn 2',[2,3,4,5,6]],['số chấm là ước của 6',[1,2,3,6]],['số chấm là số chính phương',[1,4]],['xuất hiện mặt 1 chấm',[1]]],e=P(E);
    return {q:`Gieo một con xúc xắc cân đối. Tính xác suất của biến cố "${e[0]}".`,...OUT(e[1].length,6,`Không gian mẫu có 6 kết quả đồng khả năng.\nKết quả thuận lợi: ${e[1].join('; ')} (${e[1].length} kết quả).`)}}],
   [4,()=>{const d=R(1,12),x=R(1,12),v=R(0,8),n=d+x+v,c=P([['đỏ',d],['xanh',x]].concat(v?[['vàng',v]]:[]));
    return {q:`Một túi có ${d} viên bi đỏ, ${x} viên bi xanh${v?' và '+v+' viên bi vàng':''}, các viên bi có cùng kích thước và khối lượng. Lấy ngẫu nhiên 1 viên bi. Tính xác suất lấy được viên bi màu ${c[0]}.`,...OUT(c[1],n,`Có ${n} kết quả đồng khả năng; số kết quả thuận lợi là ${c[1]}.`)}}],
   [1,()=>{/* hai đồng xu */const E=[['hai đồng xu cùng mặt',2],['có đúng một đồng xu sấp',2],['cả hai đồng xu đều ngửa',1],['có ít nhất một đồng xu sấp',3]],e=P(E);
    return {q:`Tung hai đồng xu cân đối. Tính xác suất của biến cố "${e[0]}".`,...OUT(e[1],4,`Ω = {SS; SN; NS; NN} có 4 kết quả đồng khả năng; có ${e[1]} kết quả thuận lợi.`)}}],
   [4,()=>{/* hai xúc xắc: tổng */const s=R(2,12),k=6-Math.abs(s-7),h=R(0,2);
    if(h===0)return {q:`Gieo hai con xúc xắc cân đối. Tính xác suất để tổng số chấm xuất hiện bằng ${s}.`,...OUT(k,36,`Không gian mẫu có 6 · 6 = 36 kết quả.\nCác cặp có tổng ${s}: ${Array.from({length:6},(_,i)=>i+1).filter(i=>s-i>=1&&s-i<=6).map(i=>'('+i+'; '+(s-i)+')').join(', ')} (${k} kết quả).`)};
    if(h===1)return {q:`Gieo hai con xúc xắc cân đối. Tính xác suất để hai mặt xuất hiện có số chấm bằng nhau.`,...OUT(6,36,'Không gian mẫu có 36 kết quả; các cặp (1; 1), (2; 2), …, (6; 6) là 6 kết quả thuận lợi.')};
    const t=R(5,11);let c=0;for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i+j>=t)c++;return {q:`Gieo hai con xúc xắc cân đối. Tính xác suất để tổng số chấm xuất hiện không nhỏ hơn ${t}.`,...OUT(c,36,`Không gian mẫu có 36 kết quả. Đếm các cặp (i; j) có i + j ≥ ${t}: có ${c} kết quả.`)}}],
   [3,()=>{/* thẻ số: chia hết, chẵn, nguyên tố */const n=P([10,12,15,20,24,25,30,40,50]),E=[['là số chẵn',x=>x%2===0],['chia hết cho 3',x=>x%3===0],['chia hết cho 5',x=>x%5===0],['là số nguyên tố',x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true}],['là số chính phương',x=>Math.round(Math.sqrt(x))**2===x],['có hai chữ số',x=>x>=10&&x<=99]],e=P(E);
    const L=[];for(let i=1;i<=n;i++)if(e[1](i))L.push(i);if(!L.length||L.length===n)return null;
    return {q:`Một hộp có ${n} tấm thẻ cùng loại, ghi các số 1, 2, …, ${n}. Rút ngẫu nhiên một thẻ. Tính xác suất để số ghi trên thẻ ${e[0]}.`,...OUT(L.length,n,`Có ${n} kết quả đồng khả năng.\nKết quả thuận lợi: ${L.length>12?L.slice(0,6).join('; ')+'; …; '+L[L.length-1]:L.join('; ')} (${L.length} kết quả).`)}}],
   [4,()=>{/* chọn người */const b=R(2,20),g=R(2,20),n=b+g,h=R(0,1),lop=P(['9A','9B','9C','9D']);
    return {q:`Tổ 1 của lớp ${lop} có ${b} bạn nam và ${g} bạn nữ. Chọn ngẫu nhiên một bạn làm tổ trưởng. Tính xác suất để bạn được chọn là bạn ${h?'nam':'nữ'}.`,...OUT(h?b:g,n,`Có ${n} kết quả đồng khả năng; số kết quả thuận lợi là ${h?b:g}.`)}}],
   [3,()=>{/* chữ cái, ngày, số hai chữ số */const h=R(0,1);
    if(h===0){const a=R(10,40),b=a+R(9,40),k=P([2,3,4,5]);let c=0;for(let i=a;i<=b;i++)if(i%k===0)c++;const n=b-a+1;return {q:`Chọn ngẫu nhiên một số tự nhiên từ ${a} đến ${b}. Tính xác suất để số được chọn chia hết cho ${k}.`,...OUT(c,n,`Có ${b} – ${a} + 1 = ${n} kết quả đồng khả năng.\nCác số chia hết cho ${k}: có ${c} số.`)}}
    const W=P(['HẠNH PHÚC','VIỆT NAM','TOÁN HỌC','HỌC SINH','THẦY CÔ','BẠN BÈ','MÙA XUÂN']),ch=[...W].filter(x=>x!==' '),nv=ch.filter(x=>/[AĂÂEÊIOÔƠUƯYẠẢÃÀÁẬẦẤẨẪẶẰẮẲẴẸẺẼÈÉỆỀẾỂỄỊỈĨÌÍỌỎÕÒÓỘỒỐỔỖỢỜỚỞỠỤỦŨÙÚỰỪỨỬỮỲỶỸỴÝ]/.test(x)).length;
    return {q:`Mỗi chữ cái của cụm từ "${W}" được viết vào một tấm thẻ (${ch.length} thẻ). Rút ngẫu nhiên một thẻ. Tính xác suất rút được thẻ ghi nguyên âm.`,...OUT(nv,ch.length,`Có ${ch.length} kết quả đồng khả năng; số thẻ ghi nguyên âm là ${nv}.`)}}]
  ],false);}

 /* =============== Bài 20 – t9_nc2: nâng cao Viète, phương trình bậc hai có tham số (chỉ tự luận) =============== */
 {const ps=v=>v<0?'('+so(v)+')':so(v);const PT=(a,b,c,x)=>{x=x||'x';let s=(a===1?'':a===-1?'–':so(a))+x+'²';if(b)s+=(b<0?' – ':' + ')+(Math.abs(b)===1?'':Math.abs(b))+x;if(c)s+=(c<0?' – ':' + ')+Math.abs(c);return s+' = 0'};
  VA('9','t9_nc2',.12,[
   [3,()=>{/* tổng tích có số âm */const x1=R(-9,9),x2=R(-9,9);if(!x1||!x2||(x1>0&&x2>0))return null;const S=x1+x2,P_=x1*x2,m=Math.min(x1,x2),M=Math.max(x1,x2);
    return {q:`Tìm hai số biết tổng của chúng bằng ${so(S)} và tích của chúng bằng ${so(P_)}.`,a:`Hai số là ${so(m)} và ${so(M)}`,n:m,g:`Hai số cần tìm là nghiệm của phương trình ${PT(1,-S,P_,'X')}.\nΔ = ${ps(S)}² – 4 · ${ps(P_)} = ${S*S-4*P_} ⇒ √Δ = ${Math.abs(x1-x2)}.\nX₁ = ${so(M)}, X₂ = ${so(m)}.\nVậy hai số là ${so(m)} và ${so(M)}.`}}],
   [3,()=>{/* tính biểu thức đối xứng */const x1=R(-6,8),x2=R(-6,8),a=P([1,1,2,-1]);if(!x1||!x2)return null;const b=-a*(x1+x2),c=a*x1*x2,S=x1+x2,P_=x1*x2,k=R(0,2);
    const S_=frs(-b,a),P2=frs(c,a);
    if(k===0){const v=S*S-2*P_;return {q:`Gọi x₁, x₂ là hai nghiệm của phương trình ${PT(a,b,c)}. Không giải phương trình, tính x₁² + x₂².`,a:so(v),n:v,g:`Theo định lí Viète: x₁ + x₂ = ${S_}, x₁x₂ = ${P2}.\nx₁² + x₂² = (x₁ + x₂)² – 2x₁x₂ = ${ps(S)}² – 2 · ${ps(P_)} = ${so(v)}.`}}
    if(k===1){const v=(x1-x2)**2;return {q:`Gọi x₁, x₂ là hai nghiệm của phương trình ${PT(a,b,c)}. Không giải phương trình, tính (x₁ – x₂)².`,a:so(v),n:v,g:`Theo định lí Viète: x₁ + x₂ = ${S_}, x₁x₂ = ${P2}.\n(x₁ – x₂)² = (x₁ + x₂)² – 4x₁x₂ = ${ps(S)}² – 4 · ${ps(P_)} = ${so(v)}.`}}
    return {q:`Gọi x₁, x₂ là hai nghiệm của phương trình ${PT(a,b,c)}. Không giải phương trình, tính 1/x₁ + 1/x₂.`,a:frs(S,P_),g:`Theo định lí Viète: x₁ + x₂ = ${S_}, x₁x₂ = ${P2}.\n1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = ${so(S)}/${ps(P_)} = ${frs(S,P_)}.`}}],
   [3,()=>{/* biết một nghiệm, tìm m và nghiệm còn lại */const x1=R(-5,6),x2=R(-6,6);if(!x1||x1===x2)return null;const S=x1+x2,P_=x1*x2,k=R(0,1);
    const cP=P_<0?'– '+(-P_):'+ '+P_;if(k){return {q:`Cho phương trình x² – mx ${cP} = 0 (m là tham số). Biết phương trình có một nghiệm x = ${so(x1)}. Tìm m và nghiệm còn lại.`,a:`m = ${so(S)}; nghiệm còn lại x = ${so(x2)}`,n:S,
     g:`Thay x = ${so(x1)}: ${ps(x1)}² – m · ${ps(x1)} + ${ps(P_)} = 0 ⇒ ${x1*x1+P_} ${x1<0?'+':'–'} ${Math.abs(x1)}m = 0 ⇒ m = ${so(S)}.\nTheo Viète: x₁x₂ = ${so(P_)} ⇒ x₂ = ${so(P_)} : ${ps(x1)} = ${so(x2)}.`}}
    return {q:`Cho phương trình ${PT(1,-S,0).replace(' = 0','')} + m = 0 (m là tham số). Biết phương trình có một nghiệm x = ${so(x1)}. Tìm m và nghiệm còn lại.`,a:`m = ${so(P_)}; nghiệm còn lại x = ${so(x2)}`,n:P_,
     g:`Thay x = ${so(x1)}: ${x1*x1} ${-S*x1<0?'–':'+'} ${Math.abs(S*x1)} + m = 0 ⇒ m = ${so(P_)}.\nTheo Viète: x₁ + x₂ = ${so(S)} ⇒ x₂ = ${so(S)} – ${ps(x1)} = ${so(x2)}.`}}],
   [3,()=>{/* điều kiện có nghiệm / nghiệm kép */const k=R(1,8),c=R(-6,10),h=R(0,1);/* x² – 2kx + (m + c) = 0: Δ' = k² – m – c */const m0=k*k-c;
    if(h)return {q:`Tìm m để phương trình x² – ${2*k}x + m ${c<0?'– '+(-c):c?'+ '+c:''} = 0 có nghiệm kép. Tìm nghiệm kép đó.`.replace('m  =','m ='),a:`m = ${so(m0)}; nghiệm kép x = ${k}`,n:m0,
     g:`Δ' = ${k}² – (m ${c<0?'– '+(-c):c?'+ '+c:''}) = ${k*k-c} – m.\nPhương trình có nghiệm kép ⇔ Δ' = 0 ⇔ m = ${so(m0)}.\nNghiệm kép: x₁ = x₂ = ${2*k}/2 = ${k}.`};
    return {q:`Tìm m để phương trình x² – ${2*k}x + m ${c<0?'– '+(-c):c?'+ '+c:''} = 0 có hai nghiệm phân biệt.`,a:`m < ${so(m0)}`,g:`Δ' = ${k}² – (m ${c<0?'– '+(-c):c?'+ '+c:''}) = ${k*k-c} – m.\nPhương trình có hai nghiệm phân biệt ⇔ Δ' > 0 ⇔ m < ${so(m0)}.`}}],
   [2,()=>{/* lập phương trình */const x1=R(-7,9),x2=R(-7,9);const S=x1+x2,P_=x1*x2;return {q:`Lập phương trình bậc hai có hai nghiệm là ${so(x1)} và ${so(x2)}.`,a:PT(1,-S,P_),g:`S = ${so(x1)} + ${ps(x2)} = ${so(S)}; P = ${so(x1)} · ${ps(x2)} = ${so(P_)}.\nHai số là nghiệm của phương trình x² – Sx + P = 0, tức là ${PT(1,-S,P_)}.`}}],
   [2,()=>{/* nhẩm nghiệm a+b+c=0 / a–b+c=0 */const a=P([1,2,3,-1,-2,5]),c=R(-12,12);if(!c||c===a||c===-a)return null;const h=R(0,1),b=h?-(a+c):a+c;const x2=h?frs(c,a):frs(-c,a);
    return {q:`Nhẩm nghiệm của phương trình ${PT(a,b,c)}.`,a:`x₁ = ${h?1:'–1'}; x₂ = ${x2}`,n:h?1:-1,g:`Ta có a ${h?'+ b':'– b'} + c = ${so(a)} ${h?(b<0?'– '+(-b):'+ '+b):(b<0?'+ '+(-b):'– '+b)} ${c<0?'– '+(-c):'+ '+c} = 0.\nNên phương trình có nghiệm x₁ = ${h?1:'–1'}, x₂ = ${h?'c/a':'–c/a'} = ${x2}.`}}]
  ],false);}
})();
;
