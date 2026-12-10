/* sim_moi_khtn.js – MÔ PHỎNG TƯƠNG TÁC MỚI KHOA HỌC TỰ NHIÊN 6–9 (KNTT) – đợt nâng cấp 2, id tiền tố m2khtn_.
   Tự biên soạn toàn bộ (hình, chữ, mã). Nạp sau hinhanh.js (TLGV_SIM). Mỗi mô phỏng có trường gv = gợi ý dạy học
   (mục tiêu theo yêu cầu cần đạt, câu hỏi gợi mở, các bước tổ chức, câu củng cố có đáp án ngắn). */
(function(){'use strict';if(typeof window==='undefined'||!window.TLGV_SIM)return;const S=window.TLGV_SIM,K=S.K;
const MON='Khoa học tự nhiên';
const them=o=>{o.mon=MON;return S.them(o)};
const G=(muctieu,hoi,buoc,cungco)=>({muctieu,hoi,buoc,cungco});
const N=x=>(+x).toFixed(1);
const so=(x,d)=>K.so(x,d==null?2:d);
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));
/* số nguyên tách lớp nghìn bằng dấu cách (kiểu SGK) */
const ns=x=>{x=Math.round(+x||0);const s=String(Math.abs(x));return (x<0?'−':'')+(Math.abs(x)>=10000?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s)};
const mu=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]||c).join('');
const T=(x,y,s,o)=>K.chu(x,y,s,o||{});
/* chữ nhiều dòng: tự ngắt theo số kí tự tối đa */
const ngat=(s,n)=>{const w=String(s).split(' ');const L=[];let c='';w.forEach(x=>{if((c+' '+x).trim().length>n&&c){L.push(c);c=x}else c=(c+' '+x).trim()});if(c)L.push(c);return L};
const TN=(x,y,s,n,o)=>{o=o||{};const lh=o.lh||((o.c||13)+4);return ngat(s,n).map((l,i)=>K.chu(x,y+i*lh,l,o)).join('')};
const R=(x,y,w,h,f,m,r,sw)=>`<rect x="${N(x)}" y="${N(y)}" width="${N(Math.max(0,w))}" height="${N(Math.max(0,h))}" rx="${r||0}" fill="${f||'none'}" stroke="${m||'none'}" stroke-width="${sw==null?1.5:sw}"/>`;
const C=(x,y,r,f,m,w)=>`<circle cx="${N(x)}" cy="${N(y)}" r="${N(Math.max(0,r))}" fill="${f||'none'}" stroke="${m||'none'}" stroke-width="${w==null?1.2:w}"/>`;
const EL=(x,y,rx,ry,f,m,w)=>`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(Math.max(0,rx))}" ry="${N(Math.max(0,ry))}" fill="${f||'none'}" stroke="${m||'none'}" stroke-width="${w==null?1.2:w}"/>`;
const L=(x1,y1,x2,y2,m,w,d)=>`<line x1="${N(x1)}" y1="${N(y1)}" x2="${N(x2)}" y2="${N(y2)}" stroke="${m||'#263238'}" stroke-width="${w||1.6}"${d?' stroke-dasharray="'+d+'"':''}/>`;
const P=(d,f,m,w,o)=>`<path d="${d}" fill="${f||'none'}" stroke="${m||'none'}" stroke-width="${w==null?1.5:w}"${o||''}/>`;
const PG=(pts,f,m,w)=>`<polygon points="${pts.map(p=>N(p[0])+','+N(p[1])).join(' ')}" fill="${f||'none'}" stroke="${m||'#263238'}" stroke-width="${w==null?1.5:w}"/>`;
const MUI=(x1,y1,x2,y2,m,w)=>K.mui(x1,y1,x2,y2,m||'#263238',w||2);
const MAU=['#1e88e5','#e53935','#43a047','#fb8c00','#8e24aa','#00897b','#6d4c41','#3949ab','#c0ca33','#d81b60'];
/* hộp chữ (nhãn) */
const NHAN=(x,y,s,f,m,c)=>{const w=String(s).length*(c||12)*0.56+14;return R(x-w/2,y-11,w,22,f||'#fff',m||'#90a4ae',11,1.3)+T(x,y+4.5,s,{c:c||12})};
/* cốc thuỷ tinh có chất lỏng: x,y góc trên trái, w,h, mức (0..1), màu */
const COC=(x,y,w,h,muc,mau,nhan)=>{const hl=h*kep(muc,0,1);return R(x,y+h-hl,w,hl,mau||'rgba(100,181,246,.45)','none',0,0)+P(`M${N(x-4)} ${N(y)} L${N(x)} ${N(y+4)} L${N(x)} ${N(y+h)} L${N(x+w)} ${N(y+h)} L${N(x+w)} ${N(y+4)} L${N(x+w+4)} ${N(y)}`,'none','#546e7a',2)+(nhan?T(x+w/2,y+h+16,nhan,{c:12}):'')};
/* ống nghiệm thẳng đứng: tâm x, đỉnh y, cao h, mức 0..1 */
const ONG=(x,y,h,muc,mau,rr)=>{const r=rr||11,hl=(h-r)*kep(muc,0,1);return (muc>0?P(`M${N(x-r)} ${N(y+h-r-hl)} L${N(x-r)} ${N(y+h-r)} A${r} ${r} 0 0 0 ${N(x+r)} ${N(y+h-r)} L${N(x+r)} ${N(y+h-r-hl)} Z`,mau||'rgba(100,181,246,.5)','none',0):'')+P(`M${N(x-r)} ${N(y)} L${N(x-r)} ${N(y+h-r)} A${r} ${r} 0 0 0 ${N(x+r)} ${N(y+h-r)} L${N(x+r)} ${N(y)}`,'none','#546e7a',1.8)};
/* ngọn lửa đèn cồn */
const LUA=(x,y,k,t)=>{const a=1+0.08*Math.sin((t||0)*14);k=(k||1)*a;return P(`M${N(x)} ${N(y-30*k)} C${N(x+12*k)} ${N(y-14*k)} ${N(x+10*k)} ${N(y)} ${N(x)} ${N(y)} C${N(x-10*k)} ${N(y)} ${N(x-12*k)} ${N(y-14*k)} ${N(x)} ${N(y-30*k)} Z`,'#ffb74d','#ef6c00',1)+P(`M${N(x)} ${N(y-17*k)} C${N(x+5*k)} ${N(y-9*k)} ${N(x+5*k)} ${N(y)} ${N(x)} ${N(y)} C${N(x-5*k)} ${N(y)} ${N(x-5*k)} ${N(y-9*k)} ${N(x)} ${N(y-17*k)} Z`,'#fff59d','none',0)};
const DENCON=(x,y,t,chay)=>R(x-22,y,44,30,'#e3f2fd','#546e7a',8,1.6)+R(x-5,y-8,10,8,'#bdbdbd','#616161',1,1)+(chay?LUA(x,y-8,1,t):'')+T(x,y+46,'đèn cồn',{c:11,m:'#546e7a'});
/* biểu đồ cột ngang: dữ liệu [[nhãn,giá trị,màu]] */
const COTNGANG=(x,y,w,dl,max,dv,o)=>{o=o||{};const h=o.h||22,g=o.g||8,lw=o.lw||120;let s='';dl.forEach((d,i)=>{const yy=y+i*(h+g),ww=(w-lw-70)*kep(d[1]/max,0,1);s+=T(x+lw-6,yy+h*0.68,d[0],{a:'end',c:12})+R(x+lw,yy,ww,h,d[2]||MAU[i%10],'none',3,0)+T(x+lw+ww+6,yy+h*0.68,so(d[1],o.ls==null?1:o.ls)+(dv?' '+dv:''),{a:'start',c:12,dam:1})});return s};
/* biểu đồ tròn: [[nhãn,giá trị,màu]] */
const TRON=(cx,cy,r,dl)=>{const tong=dl.reduce((a,d)=>a+d[1],0)||1;let a0=-Math.PI/2,s='';dl.forEach((d,i)=>{const a1=a0+2*Math.PI*d[1]/tong,lg=(a1-a0)>Math.PI?1:0;if(d[1]/tong>0.9999)s+=C(cx,cy,r,d[2]||MAU[i],'#fff',1.5);else if(d[1]>0)s+=P(`M${N(cx)} ${N(cy)} L${N(cx+r*Math.cos(a0))} ${N(cy+r*Math.sin(a0))} A${r} ${r} 0 ${lg} 1 ${N(cx+r*Math.cos(a1))} ${N(cy+r*Math.sin(a1))} Z`,d[2]||MAU[i],'#fff',1.5);a0=a1});return s};
/* ---------- KHUÔN PHÂN LOẠI KÉO THẢ ----------
   o.nhom: tên các nhóm (2–5); o.muc: [[nhãn, chỉ số nhóm]]; kéo từng thẻ vào ô nhóm; Kiểm tra / Xem đáp án / Trộn lại */
function PL(o){const W=640,nb=o.nhom.length,bw=(W-20)/nb,BY=o.by||40,cz=o.cz||12;
 const it=o.muc.map(m=>{const L0=String(m[0]).length,w0=L0*cz*0.58+36,w=Math.min(bw-6,w0);return {t:m[0],g:m[1],w,fc:w<w0?Math.max(8.5,(w-34)/(L0*0.58)):cz}});
 const dem=o.nhom.map((_,i)=>it.filter(x=>x.g===i).length),BH=Math.max(120,36+Math.max(...dem)*27+8);
 const TY=BY+BH+40,sumw=it.reduce((a,x)=>a+x.w+8,0),rows=Math.ceil(sumw/(W-30))+1,H=Math.min(420,TY+rows*30+8);
 const xep=()=>{const od=it.map((_,i)=>i).sort(()=>Math.random()-0.5);const p=[];let x=14,y=TY;od.forEach(i=>{const w=it[i].w;if(x+w>W-12){x=14;y+=30}p[i]=[x+w/2,y];x+=w+8});return p};
 const nhomCua=(q)=>{if(!q||q[1]<BY||q[1]>BY+BH)return -1;const k=Math.floor((q[0]-10)/bw);return k>=0&&k<nb?k:-1};
 const giai=()=>{const p=[];const c=o.nhom.map(()=>0);it.forEach((x,i)=>{p[i]=[10+bw*x.g+bw/2,BY+38+c[x.g]*27];c[x.g]++});return p};
 const ketqua=st=>{let xp=0,d=0;it.forEach((x,i)=>{const k=nhomCua(st.p[i]);if(k>=0){xp++;if(k===x.g)d++}});return [xp,d]};
 return them({id:o.id,lop:o.lop,bai:o.bai,ten:o.ten,mota:o.mota,gv:o.gv,kt:[W,H],
  trangthai:()=>({p:xep(),kt:false}),
  ve:(v,st)=>{let s=T(W/2,22,o.de||'Kéo mỗi thẻ vào đúng nhóm',{c:14,dam:1,m:'#37474f'});
   o.nhom.forEach((n,i)=>{const x=10+i*bw;s+=R(x+3,BY,bw-6,BH,'#f5f9ff','#90a4ae',10,1.4)+R(x+3,BY,bw-6,26,MAU[i%10],'none',10,0)+R(x+3,BY+14,bw-6,12,MAU[i%10],'none',0,0)+T(x+bw/2,BY+18,n,{c:nb>=5?11:12.5,dam:1,m:'#fff'})});
   s+=L(14,TY-24,W-14,TY-24,'#cfd8dc',1,'4 4')+T(16,TY-30,'Khay thẻ',{a:'start',c:11,m:'#78909c'});
   it.forEach((x,i)=>{const q=st.p[i];if(!q)return;const k=nhomCua(q);let f='#fff',m='#78909c';if(st.kt&&k>=0){if(k===x.g){f='#c8e6c9';m='#2e7d32'}else{f='#ffcdd2';m='#c62828'}}
    s+=R(q[0]-x.w/2,q[1]-11,x.w,22,f,m,11,1.5)+T(q[0]+10,q[1]+4.5,x.t,{c:x.fc})});
   return s},
  diem:it.map((x,i)=>({id:'c'+i,vitri:(v,st)=>[st.p[i][0]-x.w/2+11,st.p[i][1]],keo:(v,st,X,Y)=>{st.p[i]=[kep(X+x.w/2-11,10+x.w/2,W-10-x.w/2),kep(Y,12,H-12)]}})),
  nut:[{ten:'Trộn lại',lam:(v,st)=>{st.p=xep();st.kt=false}},{ten:'Kiểm tra',lam:(v,st)=>{st.kt=true}},{ten:'Xem đáp án',lam:(v,st)=>{st.p=giai();st.kt=true}}],
  so:(v,st)=>{const [xp,d]=ketqua(st);return [['Đã xếp',xp+'/'+it.length],['Xếp đúng',st.kt?d+'/'+it.length:'bấm Kiểm tra'],['Nhận xét',!st.kt?'–':d===it.length?'Hoàn thành!':'Xem lại thẻ đỏ']]}})}
/* ---------- KHUÔN SẮP XẾP TRÌNH TỰ ----------
   o.ds: các bước theo đúng thứ tự; bấm tên bước theo thứ tự đúng để điền vào chuỗi */
function SX(o){const n=o.ds.length,W=640,H=Math.min(420,64+n*40+28);
 const tron=o.ds.map((_,i)=>i).sort((a,b)=>((a*7+3)%n)-((b*7+3)%n));
 return them({id:o.id,lop:o.lop,bai:o.bai,ten:o.ten,mota:o.mota,gv:o.gv,kt:[W,H],
  trangthai:()=>({c:[],sai:0,tb:'Bấm các nút theo đúng thứ tự từ bước 1.'}),
  ve:(v,st)=>{let s=T(W/2,24,o.de||'Sắp xếp theo đúng trình tự',{c:14,dam:1,m:'#37474f'});
   for(let i=0;i<n;i++){const y=44+i*40,ok=i<st.c.length;s+=C(40,y+15,14,ok?'#43a047':'#eceff1',ok?'#2e7d32':'#90a4ae',1.4)+T(40,y+20,String(i+1),{c:13,dam:1,m:ok?'#fff':'#455a64'})+R(64,y,W-90,30,ok?'#e8f5e9':'#fafafa',ok?'#66bb6a':'#cfd8dc',8,1.3)+(ok?T(76,y+20,o.ds[st.c[i]],{a:'start',c:13}):T(76,y+20,'…',{a:'start',c:13,m:'#b0bec5'}));if(i<n-1)s+=MUI(40,y+30,40,y+40,ok&&i+1<st.c.length?'#2e7d32':'#b0bec5',1.4)}
   s+=T(W/2,H-10,st.tb,{c:12.5,m:st.tb.startsWith('Chưa')?'#c62828':'#1565c0'});return s},
  nut:[{ten:'Làm lại',lam:(v,st)=>{st.c=[];st.sai=0;st.tb='Bấm các nút theo đúng thứ tự từ bước 1.'}}].concat(tron.map(i=>({ten:o.nn?o.nn[i]:o.ds[i],lam:(v,st)=>{if(st.c.includes(i))return;if(i===st.c.length){st.c.push(i);st.tb=st.c.length===n?'Hoàn thành! '+(o.kl||''):'Đúng. Chọn bước '+(st.c.length+1)+'.'}else{st.sai++;st.tb='Chưa đúng: bước '+(st.c.length+1)+' không phải “'+(o.nn?o.nn[i]:o.ds[i])+'”.'}}}))).concat([{ten:'Xem đáp án',lam:(v,st)=>{st.c=o.ds.map((_,i)=>i);st.tb='Đáp án đúng. '+(o.kl||'')}}]),
  so:(v,st)=>[['Đã xếp đúng',st.c.length+'/'+n],['Số lần chọn sai',String(st.sai)]]})}
/* =================== KHTN 6 =================== */
PL({id:'m2khtn_6_linhvuc',lop:[6],bai:'Bài 1',ten:'Hiện tượng này thuộc lĩnh vực nào của khoa học tự nhiên?',
 mota:'Kéo mỗi hiện tượng vào lĩnh vực nghiên cứu phù hợp rồi bấm Kiểm tra. Khoa học tự nhiên gồm các lĩnh vực chính: Vật lí, Hoá học, Sinh học, Thiên văn học, Khoa học Trái Đất.',cz:11,
 nhom:['Vật lí','Hoá học','Sinh học','Thiên văn học','KH Trái Đất'],
 muc:[['Cầu vồng sau mưa',0],['Nam châm hút sắt',0],['Đinh sắt bị gỉ',1],['Đốt cháy than',1],['Hạt đậu nảy mầm',2],['Tế bào phân chia',2],['Nhật thực',3],['Các pha Mặt Trăng',3],['Núi lửa phun trào',4],['Động đất',4]],
 gv:G('Phân biệt được các lĩnh vực chủ yếu của khoa học tự nhiên dựa vào đối tượng nghiên cứu.',['Vật lí nghiên cứu những gì?','Sự biến đổi tạo ra chất mới thuộc lĩnh vực nào?','Vì sao “Nhật thực” không thuộc Khoa học Trái Đất?','Em hãy kể thêm một hiện tượng cho mỗi lĩnh vực.'],['Bước 1: Nhắc lại đối tượng nghiên cứu của mỗi lĩnh vực.','Bước 2: HS kéo thẻ theo cặp, thảo luận lí do.','Bước 3: Bấm Kiểm tra, sửa các thẻ đỏ.','Bước 4: Rút ra cách nhận biết lĩnh vực.'],['Sự quang hợp của cây thuộc lĩnh vực nào? (Sinh học)','Sự nóng chảy của nến thuộc lĩnh vực nào? (Vật lí)'])});

PL({id:'m2khtn_6_antoan',lop:[6],bai:'Bài 2',ten:'Quy định an toàn trong phòng thực hành',
 mota:'Kéo mỗi hành động vào nhóm “Nên làm” hoặc “Không được làm”, bấm Kiểm tra. Tuân thủ quy định giúp bảo vệ bản thân, người khác và thiết bị.',
 nhom:['Nên làm','Không được làm'],
 muc:[['Đeo kính bảo vệ mắt, găng tay',0],['Buộc gọn tóc dài',0],['Chỉ làm thí nghiệm khi có hướng dẫn',0],['Thu gom chất thải đúng nơi quy định',0],['Rửa tay bằng xà phòng sau thực hành',0],['Ngửi hoặc nếm thử hoá chất',1],['Ăn uống trong phòng thực hành',1],['Đùa nghịch, chạy nhảy',1],['Tự ý trộn các hoá chất',1],['Để dụng cụ bừa bãi sau khi làm',1]],
 gv:G('Nêu được các quy định an toàn khi học trong phòng thực hành.',['Vì sao không được nếm, ngửi hoá chất?','Khi làm đổ hoá chất em cần làm gì đầu tiên?','Tại sao phải thu gom chất thải đúng nơi quy định?','Trang phục thế nào là phù hợp khi vào phòng thực hành?'],['Bước 1: Cho HS quan sát phòng thực hành, kể tình huống nguy hiểm.','Bước 2: HS xếp thẻ hành động vào hai nhóm.','Bước 3: Kiểm tra, giải thích từng thẻ sai.','Bước 4: Xây dựng bản nội quy của lớp.'],['Có được mang đồ ăn vào phòng thực hành không? (Không)','Sau thực hành cần làm gì với tay? (Rửa sạch bằng xà phòng)'])});

them({id:'m2khtn_6_kinhlup',lop:[6],bai:'Bài 3',ten:'Điều chỉnh kính lúp để nhìn rõ vật',
 mota:'Kéo thanh trượt khoảng cách từ kính lúp đến vật. Khi vật ở gần kính (trong khoảng tiêu cự) ta thấy ảnh cùng chiều, to hơn vật; đưa kính ra xa quá thì hình bị mờ, nhòe. Kính có tiêu cự nhỏ phóng đại nhiều hơn.',kt:[640,360],
 tham:{f:{min:2.5,max:10,buoc:0.5,mac:5,ten:'Tiêu cự kính',dv:'cm'},d:{min:0.5,max:12,buoc:0.1,mac:4,ten:'Kính cách vật',dv:'cm'}},
 ve:(v,st,t,K)=>{let s='';const ok=v.d<v.f-0.05,k=ok?v.f/(v.f-v.d):0,kh=Math.min(k,12);
  /* sơ đồ bên trái */
  s+=T(160,24,'Sơ đồ (nhìn ngang)',{c:13,dam:1});const y0=200,xl=275,px=x=>xl-x*20;
  s+=L(20,y0,330,y0,'#90a4ae',1);s+=R(px(v.d)-2,y0-16,4,16,'#e53935','none',0,0)+T(px(v.d),y0+16,'vật',{c:11});
  s+=EL(xl,y0-40,5,55,'rgba(144,202,249,.6)','#1565c0',1.5)+L(xl,y0+15,xl,y0+60,'#6d4c41',5)+T(xl,y0+76,'kính lúp',{c:11});
  s+=C(px(v.f),y0,2.5,'#1565c0')+T(px(v.f),y0-8,'F',{c:11,m:'#1565c0'})+L(px(v.d),y0+24,xl,y0+24,'#e53935',1,'3 2')+T((px(v.d)+xl)/2,y0+36,'d = '+so(v.d,1)+' cm',{c:10.5,m:'#e53935'});
  s+=C(xl+38,y0-40,9,'#fff','#37474f',1.4)+C(xl+35,y0-40,2.5,'#37474f')+T(xl+38,y0-58,'mắt',{c:11});
  /* ảnh nhìn qua kính bên phải */
  s+=T(480,24,'Em nhìn thấy qua kính',{c:13,dam:1});s+=C(480,190,130,'#fffde7','#6d4c41',6);
  const bl=ok?Math.max(0,(k-1)*0):0;const sc=ok?Math.min(kh,9)*6:6;
  /* con kiến tự vẽ, phóng theo hệ số */
  const kien=(x,y,a,mo)=>{const g=`<g opacity="${mo}">`+EL(x-1.6*a,y,1.1*a,0.8*a,'#4e342e','none',0)+EL(x,y,0.8*a,0.6*a,'#4e342e','none',0)+C(x+1.3*a,y,0.6*a,'#4e342e','none',0)+[-1,0,1].map(i=>L(x+i*0.4*a,y,x+i*0.7*a-0.2*a,y-1.1*a,'#4e342e',Math.max(1,a*0.12))+L(x+i*0.4*a,y,x+i*0.7*a-0.2*a,y+1.1*a,'#4e342e',Math.max(1,a*0.12))).join('')+L(x+1.6*a,y-0.3*a,x+2.3*a,y-0.9*a,'#4e342e',Math.max(1,a*0.1))+L(x+1.6*a,y+0.3*a,x+2.3*a,y+0.9*a,'#4e342e',Math.max(1,a*0.1))+'</g>';return g};
  if(ok)s+=kien(480,190,sc,1);else{for(let i=0;i<5;i++)s+=kien(480+(i-2)*4,190+(i%2?3:-3),5,0.25)}
  s+=T(480,345,ok?'Ảnh cùng chiều, lớn gấp khoảng '+so(k,1)+' lần':'Vật ở xa quá tiêu cự: hình mờ, nhòe',{c:13,dam:1,m:ok?'#2e7d32':'#c62828'});
  return s},
 so:v=>{const ok=v.d<v.f-0.05;return [['Kính cách vật',so(v.d,1)+' cm'],['Tiêu cự',so(v.f,1)+' cm'],['Ảnh lớn gấp',ok?'≈ '+so(v.f/(v.f-v.d),1)+' lần':'không nhìn rõ']]},
 gv:G('Sử dụng được kính lúp đúng cách: đặt kính gần vật, điều chỉnh khoảng cách để nhìn rõ.',['Kính lúp có cấu tạo như thế nào?','Khi đưa kính lại gần vật, ảnh thay đổi ra sao?','Vì sao đưa kính ra quá xa thì nhìn không rõ?','Kính nào phóng to nhiều hơn: tiêu cự 3 cm hay 8 cm?'],['Bước 1: Giới thiệu cấu tạo kính lúp (tay cầm, khung, mặt kính).','Bước 2: Đặt tiêu cự 5 cm, tăng dần khoảng cách, ghi hệ số phóng to.','Bước 3: Đổi tiêu cự, so sánh.','Bước 4: Rút ra cách dùng kính lúp và bảo quản.'],['Muốn quan sát rõ vân lá, em đặt kính thế nào? (Gần lá, điều chỉnh đến khi rõ)','Lau mặt kính lúp bằng gì? (Khăn mềm, sạch)'])});

PL({id:'m2khtn_6_tinhchat',lop:[6],bai:'Bài 9',ten:'Tính chất vật lí hay tính chất hoá học?',
 mota:'Kéo mỗi thẻ vào nhóm phù hợp. Tính chất vật lí: thể, màu, mùi, nhiệt độ sôi, nóng chảy, tính tan… (không tạo chất mới). Tính chất hoá học: khả năng bị biến đổi thành chất mới (cháy, gỉ, bị phân huỷ…).',
 nhom:['Tính chất vật lí','Tính chất hoá học'],
 muc:[['Nước sôi ở 100 °C',0],['Đường tan được trong nước',0],['Sắt có màu trắng xám, dẫn điện',0],['Nến nóng chảy khi đun',0],['Muối ăn có vị mặn',0],['Giấy cháy thành tro',1],['Đinh sắt để lâu bị gỉ',1],['Đường đun quá lửa thành than',1],['Thức ăn để lâu bị ôi thiu',1],['Cồn cháy tạo khí carbon dioxide',1]],
 gv:G('Nêu được một số tính chất của chất (tính chất vật lí, tính chất hoá học).',['Dấu hiệu nào cho biết có chất mới tạo thành?','Nến nóng chảy và nến cháy khác nhau thế nào?','Tính tan là tính chất vật lí hay hoá học?','Kể một tính chất hoá học của sắt.'],['Bước 1: Quan sát mẫu muối, đường, sắt – nêu thể, màu.','Bước 2: HS xếp thẻ theo nhóm.','Bước 3: Kiểm tra, giải thích dấu hiệu tạo chất mới.','Bước 4: Tổng kết hai loại tính chất.'],['Gỗ bị mục là tính chất gì? (Hoá học)','Nước đá tan thành nước lỏng? (Vật lí)'])});

them({id:'m2khtn_6_khongkhi',lop:[6],bai:'Bài 11',ten:'Thành phần của không khí',
 mota:'Mô hình 100 “hạt khí” đại diện cho không khí: khoảng 78 hạt nitrogen, 21 hạt oxygen, 1 hạt các khí khác (carbon dioxide, hơi nước…). Bấm Lấy mẫu mới để xáo trộn; bấm Chạy để thấy các hạt chuyển động hỗn loạn. Thành phần theo thể tích: 78% nitrogen, 21% oxygen, 1% khí khác.',kt:[640,340],hoatHinh:true,
 trangthai:()=>{const h=[];for(let i=0;i<100;i++)h.push({x:30+Math.random()*320,y:40+Math.random()*270,vx:(Math.random()-0.5)*90,vy:(Math.random()-0.5)*90,k:i<78?0:i<99?1:2});return {h,chon:-1}},
 buoc:(v,st,dt)=>{st.h.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<26){p.x=26;p.vx=Math.abs(p.vx)}if(p.x>354){p.x=354;p.vx=-Math.abs(p.vx)}if(p.y<36){p.y=36;p.vy=Math.abs(p.vy)}if(p.y>314){p.y=314;p.vy=-Math.abs(p.vy)}})},
 ve:(v,st)=>{let s=R(20,30,340,290,'#f1f8fe','#90a4ae',8,1.5)+T(190,22,'Bình chứa không khí (mô hình 100 hạt)',{c:12.5,dam:1});const mau=['#42a5f5','#ef5350','#9e9e9e'];
  st.h.forEach(p=>{s+=C(p.x,p.y,st.chon===-1||st.chon===p.k?5:3.5,st.chon===-1||st.chon===p.k?mau[p.k]:'#e0e0e0','#fff',0.8)});
  s+=TRON(500,130,90,[['N',78,mau[0]],['O',21,mau[1]],['k',1,mau[2]]]);
  s+=T(535,178,'78%',{c:16,dam:1,m:'#fff'})+T(464,94,'21%',{c:14,dam:1,m:'#fff'});
  [['Nitrogen 78%',0],['Oxygen 21%',1],['Khí khác 1%',2]].forEach((x,i)=>{s+=C(420,250+i*24,7,mau[i],'none',0)+T(434,255+i*24,x[0],{a:'start',c:13})});
  s+=T(500,328,'(carbon dioxide, hơi nước, khí hiếm…)',{c:11,m:'#607d8b'});return s},
 nut:[{ten:'Chỉ hiện oxygen',lam:(v,st)=>{st.chon=1}},{ten:'Chỉ hiện nitrogen',lam:(v,st)=>{st.chon=0}},{ten:'Hiện tất cả',lam:(v,st)=>{st.chon=-1}}],
 so:(v,st)=>{const d=[0,0,0];st.h.forEach(p=>d[p.k]++);return [['Hạt nitrogen',d[0]+' / 100'],['Hạt oxygen',d[1]+' / 100'],['Hạt khí khác',d[2]+' / 100']]},
 gv:G('Nêu được thành phần của không khí (nitrogen, oxygen, carbon dioxide, khí hiếm, hơi nước).',['Khí nào chiếm thể tích lớn nhất trong không khí?','Khí nào duy trì sự cháy và sự hô hấp?','Trong 10 lít không khí có khoảng bao nhiêu lít oxygen?','Vì sao nói không khí là một hỗn hợp?'],['Bước 1: Cho HS dự đoán thành phần không khí.','Bước 2: Quan sát mô hình hạt, đếm từng loại.','Bước 3: Đối chiếu biểu đồ tròn, rút ra tỉ lệ.','Bước 4: Vận dụng tính thể tích oxygen trong phòng học.'],['Oxygen chiếm khoảng bao nhiêu phần không khí? (21%, khoảng 1/5)','Trong 100 L không khí có bao nhiêu lít nitrogen? (khoảng 78 L)'])});

them({id:'m2khtn_6_nen',lop:[6],bai:'Bài 11',ten:'Thí nghiệm úp cốc lên nến đang cháy',
 mota:'Nến đặt trong chậu nước, úp cốc thuỷ tinh lên rồi bấm Chạy. Nến cháy tiêu thụ oxygen trong cốc, đến khi gần hết oxygen thì nến tắt và nước dâng lên khoảng 1/5 cốc. Cốc to chứa nhiều oxygen nên nến cháy lâu hơn. (Mô hình đơn giản hoá theo tỉ lệ oxygen 21%.)',kt:[640,360],hoatHinh:true,
 tham:{V:{min:200,max:1000,buoc:100,mac:500,ten:'Thể tích cốc',dv:'mL'}},
 trangthai:()=>({o2:1,tg:0}),
 khiDoi:(v,st)=>{st.o2=1;st.tg=0},
 buoc:(v,st,dt)=>{if(st.o2>0){st.tg+=dt*4;st.o2=Math.max(0,1-st.tg/(v.V*0.03))}},
 ve:(v,st,t)=>{let s='';const cw=70+v.V*0.09,ch=120+v.V*0.08,cx=230,day=300,top=day-ch;
  s+=R(60,day-60,340,70,'rgba(100,181,246,.35)','#546e7a',4,1.5);
  const dang=(1-st.o2)*0.21*ch,nm=day-28-dang;
  s+=R(cx-cw/2+3,Math.min(day-28,nm),cw-6,day-Math.min(day-28,nm),'rgba(100,181,246,.55)','none',0,0);
  s+=R(cx-7,day-66,14,40,'#fff8e1','#bcaaa4',2,1.2)+L(cx,day-66,cx,day-72,'#3e2723',1.5);
  if(st.o2>0.02)s+=LUA(cx,day-72,0.6+0.5*st.o2,t);else s+=P(`M${cx} ${day-74} q-6 -12 2 -22 q-8 -10 0 -24`,'none','#9e9e9e',2,' opacity="0.7"');
  s+=P(`M${N(cx-cw/2)} ${day} L${N(cx-cw/2)} ${N(top+8)} Q${N(cx-cw/2)} ${N(top)} ${N(cx-cw/2+8)} ${N(top)} L${N(cx+cw/2-8)} ${N(top)} Q${N(cx+cw/2)} ${N(top)} ${N(cx+cw/2)} ${N(top+8)} L${N(cx+cw/2)} ${day}`,'rgba(255,255,255,.15)','#455a64',2.4);
  s+=L(cx+cw/2+10,day-28,cx+cw/2+10,day-28-0.21*ch,'#c62828',1.2,'3 3')+T(cx+cw/2+16,day-28-0.105*ch,'1/5',{a:'start',c:12,m:'#c62828'});
  s+=T(cx,top-12,'cốc '+v.V+' mL',{c:12});
  /* biểu đồ oxygen */
  const gx=440,gy=60,gw=170,gh=150;s+=R(gx,gy,gw,gh,'#fafafa','#b0bec5',4,1)+T(gx+gw/2,gy-10,'Oxygen còn lại trong cốc',{c:12,dam:1});
  s+=R(gx+60,gy+gh-gh*st.o2*0.95,50,gh*st.o2*0.95,'#ef5350','none',2,0)+T(gx+85,Math.max(gy+16,gy+gh-gh*st.o2*0.95-6),so(21*st.o2,1)+'%',{c:12,dam:1,m:st.o2>0.85?'#fff':'#263238'});
  s+=T(gx+gw/2,gy+gh+24,st.o2>0.02?'Nến đang cháy…':'Nến đã tắt',{c:14,dam:1,m:st.o2>0.02?'#ef6c00':'#455a64'});
  return s},
 so:(v,st)=>[['Oxygen trong cốc (lúc đầu)',so(v.V*0.21,0)+' mL'],['Oxygen còn lại',so(v.V*0.21*st.o2,0)+' mL'],['Nước dâng lên',so(v.V*0.21*(1-st.o2),0)+' mL'],['Thời gian cháy (mô hình)',st.o2>0?'đang cháy':'≈ '+so(v.V*0.03/4,1)+' s']],
 gv:G('Tiến hành được thí nghiệm đơn giản để xác định thành phần phần trăm của oxygen trong không khí.',['Vì sao nến tắt sau một thời gian?','Vì sao nước dâng lên trong cốc?','Nước dâng khoảng bao nhiêu phần cốc? Điều đó cho biết gì?','Dùng cốc to hơn thì nến cháy lâu hơn hay ngắn hơn?'],['Bước 1: Giới thiệu dụng cụ, dự đoán hiện tượng.','Bước 2: Chạy với cốc 500 mL, quan sát nến và mực nước.','Bước 3: Đổi thể tích cốc, so sánh thời gian cháy.','Bước 4: Kết luận oxygen chiếm khoảng 1/5 thể tích không khí.'],['Nến tắt do thiếu khí gì? (Oxygen)','Cốc 1 000 mL chứa khoảng bao nhiêu mL oxygen? (khoảng 210 mL)'])});

them({id:'m2khtn_6_vatlieu',lop:[6],bai:'Bài 12',ten:'Thử tính dẫn điện, dẫn nhiệt của vật liệu',
 mota:'Chọn vật liệu làm thanh nối, bấm Chạy. Bên trái: mạch điện có bóng đèn – đèn sáng khi vật liệu dẫn điện. Bên phải: đun một đầu thanh, các viên sáp lần lượt rơi khi nhiệt truyền tới – kim loại dẫn nhiệt tốt; nhựa, gỗ, thuỷ tinh, cao su dẫn nhiệt kém.',kt:[640,330],hoatHinh:true,
 tham:{k:{min:0,max:5,buoc:1,mac:0,ten:'Vật liệu (0–5)'}},
 trangthai:()=>({tg:0}),khiDoi:(v,st)=>{st.tg=0},buoc:(v,st,dt)=>{st.tg+=dt},
 ve:(v,st,t)=>{const VL=[['Đồng','#d84315',1,1],['Nhôm','#90a4ae',1,0.6],['Nhựa','#ffca28',0,0.02],['Gỗ khô','#a1887f',0,0.015],['Thuỷ tinh','#b3e5fc',0,0.03],['Cao su','#424242',0,0.02]];const m=VL[v.k];let s=T(320,24,'Vật liệu: '+m[0],{c:16,dam:1});
  /* mạch điện */
  s+=K.gap([[60,90],[60,250],[250,250],[250,90]],{w:2.2})+L(60,90,100,90,'#263238',2.2)+L(210,90,250,90,'#263238',2.2);
  s+=R(100,84,110,12,m[1],'#37474f',2,1.2)+T(155,78,'thanh '+m[0].toLowerCase(),{c:11});
  s+=R(130,238,40,24,'#fff','#fff',0,0)+L(138,236,138,264,'#263238',2.4)+L(152,242,152,258,'#263238',5)+T(145,282,'pin',{c:11});
  const sang=m[2];s+=(sang?C(250,170,26,'rgba(255,235,59,.5)','none',0):'')+C(250,170,15,sang?'#fff176':'#eeeeee','#616161',1.6)+L(239.4,159.4,260.6,180.6,'#616161',1.6)+L(239.4,180.6,260.6,159.4,'#616161',1.6)+T(155,180,sang?'Đèn sáng':'Đèn không sáng',{c:12,dam:1,m:sang?'#ef6c00':'#607d8b'});
  /* dẫn nhiệt */
  const x0=360,x1=600,y=150;s+=R(x0,y-7,x1-x0,14,m[1],'#37474f',2,1.2)+DENCON(x0+8,y+40,t,true);
  const di=(x1-x0)*Math.min(1,m[3]*st.tg*0.7);s+=R(x0,y-7,di,14,'rgba(244,67,54,.35)','none',2,0);
  for(let i=0;i<5;i++){const xx=x0+40+i*45,roi=di>=xx-x0;s+=roi?EL(xx,y+92,6,3,'#fff9c4','#bdb76b',1):EL(xx,y+12,5,6,'#fff9c4','#bdb76b',1)}
  s+=L(x0,y+98,x1,y+98,'#8d6e63',2)+T((x0+x1)/2,y-24,'Đun nóng một đầu thanh, quan sát các viên sáp',{c:11.5});
  return s},
 so:(v,st)=>{const VL=[['Đồng',1,'tốt'],['Nhôm',1,'tốt'],['Nhựa',0,'kém'],['Gỗ khô',0,'kém'],['Thuỷ tinh',0,'kém'],['Cao su',0,'kém']];const m=VL[v.k];return [['Vật liệu',m[0]],['Dẫn điện',m[1]?'Có':'Không (cách điện)'],['Dẫn nhiệt',m[2]]]},
 gv:G('Trình bày được tính chất và ứng dụng của một số vật liệu thông dụng (kim loại, nhựa, gỗ, thuỷ tinh, cao su).',['Vì sao dây điện làm bằng đồng nhưng bọc nhựa?','Vì sao nồi bằng nhôm, tay cầm bằng nhựa hoặc gỗ?','Vật liệu nào vừa dẫn điện vừa dẫn nhiệt tốt?','Kể ứng dụng của cao su dựa vào tính cách điện.'],['Bước 1: Giới thiệu cách thử dẫn điện (mạch đèn) và dẫn nhiệt (sáp).','Bước 2: Lần lượt thử 6 vật liệu, HS ghi bảng kết quả.','Bước 3: Phân loại vật liệu dẫn và cách điện, cách nhiệt.','Bước 4: Liên hệ chọn vật liệu cho đồ dùng.'],['Kim loại dẫn điện tốt hay kém? (Tốt)','Vì sao găng tay cách điện làm bằng cao su? (Cao su không dẫn điện)'])});

PL({id:'m2khtn_6_nguyenlieu',lop:[6],bai:'Bài 13',ten:'Từ nguyên liệu đến sản phẩm',
 mota:'Kéo mỗi sản phẩm vào nguyên liệu được dùng để sản xuất ra nó. Nguyên liệu là vật liệu tự nhiên (quặng, đá vôi, cát, dầu mỏ…) dùng làm đầu vào để sản xuất.',cz:11.5,
 nhom:['Quặng sắt','Quặng bauxite','Đá vôi','Cát','Dầu mỏ'],
 muc:[['Gang, thép',0],['Đinh sắt',0],['Nhôm',1],['Nồi nhôm',1],['Vôi sống',2],['Xi măng',2],['Thuỷ tinh',3],['Xăng',4],['Nhựa',4]],
 gv:G('Nêu được một số nguyên liệu thông dụng và sản phẩm chế biến từ chúng; sử dụng nguyên liệu an toàn, hiệu quả, bền vững.',['Nguyên liệu khác vật liệu ở điểm nào?','Đá vôi dùng để sản xuất những gì?','Vì sao phải khai thác khoáng sản hợp lí?','Nhựa được sản xuất từ nguyên liệu nào?'],['Bước 1: Giới thiệu mẫu nguyên liệu (ảnh hoặc vật thật).','Bước 2: HS ghép sản phẩm với nguyên liệu.','Bước 3: Kiểm tra, thảo luận quy trình sản xuất.','Bước 4: Liên hệ sử dụng tiết kiệm, tái chế.'],['Thuỷ tinh làm từ nguyên liệu chính nào? (Cát)','Nhôm sản xuất từ quặng gì? (Bauxite)'])});

them({id:'m2khtn_6_nhienlieu',lop:[6],bai:'Bài 14',ten:'So sánh năng lượng toả ra khi đốt nhiên liệu',
 mota:'Chọn nhiên liệu và khối lượng đem đốt. Biểu đồ so sánh nhiệt toả ra khi đốt cháy hoàn toàn (số liệu gần đúng). Nhiên liệu khí và lỏng như khí gas, xăng toả nhiều nhiệt hơn củi, than; cần chọn nhiên liệu phù hợp và đốt cháy hoàn toàn để tiết kiệm, giảm ô nhiễm.',kt:[640,340],
 tham:{k:{min:0,max:4,buoc:1,mac:1,ten:'Nhiên liệu (0–4)'},m:{min:50,max:1000,buoc:50,mac:200,ten:'Khối lượng đốt',dv:'g'}},
 ve:(v,st,t)=>{const F=[['Củi khô',10],['Than đá',27],['Dầu hoả',44],['Xăng',46],['Khí gas',50]];let s=T(320,24,'Nhiệt toả ra khi đốt cháy hoàn toàn 1 kg (khoảng, MJ)',{c:13,dam:1});
  s+=COTNGANG(30,44,600,F.map((f,i)=>[f[0],f[1],i===v.k?'#ef6c00':'#b0bec5']),50,'MJ',{ls:0});
  const Q=F[v.k][1]*v.m/1000,lit=Q*1e6/(4200*75);s+=T(320,214,'Đốt '+v.m+' g '+F[v.k][0].toLowerCase()+' toả ra khoảng '+so(Q,2)+' MJ',{c:14,dam:1,m:'#bf360c'});
  s+=T(320,236,'≈ đủ đun sôi '+so(lit,1)+' lít nước từ 25 °C (nếu không hao phí)',{c:13});
  const n=Math.min(40,Math.round(lit));for(let i=0;i<n;i++){const x=40+(i%20)*29,y=256+Math.floor(i/20)*36;s+=R(x,y+6,18,24,'rgba(100,181,246,.6)','#1565c0',3,1)+R(x+5,y,8,6,'#1565c0','none',1,0)}
  if(lit>40.5)s+=T(620,310,'…',{a:'end',c:16});return s},
 so:v=>{const F=[['Củi khô',10],['Than đá',27],['Dầu hoả',44],['Xăng',46],['Khí gas',50]];const Q=F[v.k][1]*v.m/1000;return [['Nhiên liệu',F[v.k][0]],['Nhiệt toả ra',so(Q,2)+' MJ'],['Nước đun sôi được',so(Q*1e6/(4200*75),1)+' L']]},
 gv:G('Nêu được tính chất, ứng dụng của một số nhiên liệu; sử dụng nhiên liệu an toàn, hiệu quả.',['Nhiên liệu nào toả nhiều nhiệt nhất trong các loại trên?','Muốn đun sôi cùng một nồi nước, đốt củi hay khí gas tốn ít khối lượng hơn?','Vì sao cần cung cấp đủ không khí khi đốt nhiên liệu?','Khi dùng khí gas cần chú ý gì để an toàn?'],['Bước 1: Kể các nhiên liệu dùng ở gia đình.','Bước 2: Lần lượt chọn từng nhiên liệu, so sánh cột.','Bước 3: Tính lượng nước đun sôi được với 200 g mỗi loại.','Bước 4: Thảo luận sử dụng nhiên liệu an toàn, tiết kiệm.'],['1 kg xăng hay 1 kg củi toả nhiều nhiệt hơn? (Xăng)','Đốt 500 g than đá toả khoảng bao nhiêu MJ? (khoảng 13,5 MJ)'])});

PL({id:'m2khtn_6_thucpham',lop:[6],bai:'Bài 15',ten:'Lương thực, thực phẩm giàu chất gì?',
 mota:'Kéo mỗi thực phẩm vào nhóm chất dinh dưỡng có nhiều nhất trong nó. Ăn đủ và cân đối các nhóm chất: chất bột (tinh bột), chất đạm (protein), chất béo (lipid), vitamin và chất khoáng.',
 nhom:['Tinh bột','Chất đạm','Chất béo','Vitamin, khoáng'],
 muc:[['Gạo',0],['Ngô',0],['Khoai lang',0],['Thịt bò',1],['Cá',1],['Đậu phụ',1],['Dầu ăn',2],['Mỡ lợn',2],['Bơ',2],['Rau cải',3],['Cam',3],['Cà rốt',3]],
 gv:G('Trình bày được tính chất và ứng dụng của một số lương thực, thực phẩm; nêu được các nhóm chất dinh dưỡng.',['Lương thực khác thực phẩm như thế nào?','Chất nào cung cấp nhiều năng lượng nhất cho cơ thể?','Vì sao phải ăn nhiều loại rau, quả?','Bảo quản thực phẩm thế nào để không bị hỏng?'],['Bước 1: HS kể bữa ăn hằng ngày.','Bước 2: Xếp thực phẩm theo nhóm chất.','Bước 3: Kiểm tra, thảo luận bữa ăn cân đối.','Bước 4: Liên hệ bảo quản lương thực, thực phẩm.'],['Gạo giàu chất gì? (Tinh bột)','Đậu phụ thuộc nhóm thực phẩm giàu chất gì? (Chất đạm)'])});

PL({id:'m2khtn_6_honhop',lop:[6],bai:'Bài 16',ten:'Chất tinh khiết, dung dịch, huyền phù, nhũ tương',
 mota:'Kéo mỗi mẫu vào nhóm đúng. Dung dịch là hỗn hợp đồng nhất (trong suốt); huyền phù gồm hạt chất rắn lơ lửng trong chất lỏng; nhũ tương gồm giọt chất lỏng lơ lửng trong chất lỏng khác – cả hai là hỗn hợp không đồng nhất.',
 nhom:['Chất tinh khiết','Dung dịch','Huyền phù','Nhũ tương'],
 muc:[['Nước cất',0],['Khí oxygen trong bình',0],['Nước muối',1],['Nước đường',1],['Nước phù sa',2],['Nước bột sắn dây',2],['Nước bột màu',2],['Sữa',3],['Dầu ăn khuấy với nước',3]],
 gv:G('Nêu được khái niệm hỗn hợp, chất tinh khiết; phân biệt dung dịch, huyền phù, nhũ tương qua quan sát.',['Chất tinh khiết có những tính chất gì xác định?','Quan sát thế nào để phân biệt dung dịch và huyền phù?','Vì sao sữa là nhũ tương?','Để yên nước phù sa một thời gian có hiện tượng gì?'],['Bước 1: Pha thử đường và bột sắn dây vào hai cốc nước.','Bước 2: HS xếp các mẫu vào nhóm.','Bước 3: Kiểm tra, giải thích dựa vào trạng thái hạt.','Bước 4: Kể thêm ví dụ trong đời sống.'],['Nước muối là dung dịch hay huyền phù? (Dung dịch)','Hỗn hợp dầu ăn khuấy với nước là gì? (Nhũ tương)'])});

them({id:'m2khtn_6_hoatan',lop:[6],bai:'Bài 16',ten:'Các yếu tố ảnh hưởng đến lượng đường hoà tan',
 mota:'Cho đường vào 100 g nước, chọn nhiệt độ và có khuấy hay không, bấm Chạy. Khuấy và đun nóng làm đường tan nhanh hơn; nước nóng hoà tan được nhiều đường hơn nước lạnh. Nếu cho quá nhiều, phần đường dư không tan lắng xuống đáy.',kt:[640,340],hoatHinh:true,
 tham:{m:{min:50,max:450,buoc:10,mac:250,ten:'Đường cho vào',dv:'g'},T:{min:0,max:100,buoc:5,mac:20,ten:'Nhiệt độ nước',dv:'°C'},kh:{min:0,max:1,buoc:1,mac:1,ten:'Khuấy (0/1)'}},
 trangthai:()=>({tan:0}),khiDoi:(v,st)=>{st.tan=Math.min(st.tan,v.m)},
 buoc:(v,st,dt)=>{const Sm=dtan(v.T),toi=Math.min(v.m,Sm),k=(0.15+v.T/200)*(v.kh?3:1);if(st.tan<toi)st.tan=Math.min(toi,st.tan+k*(toi-st.tan+5)*dt);else st.tan=toi},
 ve:(v,st,t)=>{let s='';const Sm=dtan(v.T),du=Math.max(0,v.m-st.tan);
  s+=COC(110,90,180,200,0.8,'rgba(100,181,246,'+(0.3+0.3*st.tan/500)+')','100 g nước ở '+v.T+' °C');
  const nd=Math.min(160,Math.round(du/3));for(let i=0;i<nd;i++){const x=116+((i*37)%168),y=284-Math.floor(i/14)*5-((i*13)%4);s+=R(x,y,4,4,'#fff','#9e9e9e',0.5,0.6)}
  const nt=Math.min(120,Math.round(st.tan/4));for(let i=0;i<nt;i++){const x=118+((i*53+Math.floor(t*30*v.kh))%164),y=135+((i*71)%140);s+=C(x,y,1.3,'#ff8a65','none',0)}
  if(v.kh)s+=L(200+18*Math.sin(t*6),70,200+30*Math.sin(t*6),270,'#8d6e63',4);
  if(v.T>=40)for(let i=0;i<3;i++)s+=P(`M${150+i*40} 80 q6 -10 0 -20 q-6 -10 0 -20`,'none','#b0bec5',1.5);
  /* đồ thị độ tan */
  const ax=K.truc({x0:0,x1:100,y0:0,y1:500,X:370,Y:40,W:240,H:220,bx:20,by:100,tx:'°C',ty:'g'});s+=ax.s+K.ham(x=>dtan(x),ax,{m:'#8e24aa',w:2});
  s+=C(ax.px(v.T),ax.py(Sm),5,'#8e24aa')+L(ax.px(v.T),ax.py(Sm),ax.px(v.T),ax.py(0),'#8e24aa',1,'3 3');
  s+=T(490,300,'Lượng đường tối đa tan được',{c:12,dam:1,m:'#6a1b9a'})+T(490,318,'trong 100 g nước (gần đúng)',{c:11,m:'#6a1b9a'});
  return s},
 so:(v,st)=>{const Sm=dtan(v.T);return [['Tối đa tan được',so(Sm,0)+' g'],['Đã tan',so(st.tan,0)+' g'],['Còn lại không tan',so(Math.max(0,v.m-st.tan),0)+' g'],['Kết luận',v.m<=Sm?'Có thể tan hết':'Có đường dư']]},
 gv:G('Nêu được các yếu tố ảnh hưởng đến lượng chất rắn hoà tan trong nước (nhiệt độ, khuấy trộn…).',['Khuấy có làm tăng lượng đường tối đa tan được không, hay chỉ làm tan nhanh hơn?','Nhiệt độ ảnh hưởng thế nào đến lượng đường tan được?','Vì sao pha trà đường bằng nước nóng dễ hơn?','Có thể hoà tan mãi đường vào một cốc nước không?'],['Bước 1: Dự đoán: đường tan nhanh hơn trong nước nóng hay lạnh?','Bước 2: Giữ 250 g đường, chạy ở 20 °C có và không khuấy.','Bước 3: Tăng nhiệt độ lên 80 °C, so sánh lượng tan.','Bước 4: Rút ra kết luận, đọc đồ thị.'],['Ở 20 °C, 100 g nước hoà tan tối đa khoảng bao nhiêu gam đường? (khoảng 200 g)','Khuấy làm đường tan thế nào? (Nhanh hơn)'])});
function dtan(T){const d=[[0,179],[20,204],[40,238],[60,287],[80,362],[100,487]];T=kep(T,0,100);for(let i=0;i<5;i++)if(T<=d[i+1][0]){const a=d[i],b=d[i+1];return a[1]+(b[1]-a[1])*(T-a[0])/(b[0]-a[0])}return 487}

them({id:'m2khtn_6_tachchat',lop:[6],bai:'Bài 17',ten:'Tách chất: lọc, cô cạn, chiết',
 mota:'Chọn cách tách rồi bấm Chạy. Lọc: giữ cát trên giấy lọc, nước trong chảy xuống. Cô cạn: đun nước muối, nước bay hơi hết còn lại muối. Chiết: dầu nhẹ nổi trên, mở khoá phễu cho nước chảy ra trước rồi khoá lại.',kt:[640,360],hoatHinh:true,
 tham:{pp:{min:0,max:2,buoc:1,mac:0,ten:'Cách tách (0–2)'},c:{min:5,max:30,buoc:1,mac:10,ten:'Nồng độ muối',dv:'%'}},
 trangthai:()=>({x:0}),khiDoi:(v,st)=>{st.x=0},buoc:(v,st,dt)=>{st.x=Math.min(1,st.x+dt*0.12)},
 ve:(v,st,t)=>{let s='';const x=st.x;const ten=['Lọc hỗn hợp cát và nước','Cô cạn dung dịch muối ăn','Chiết hỗn hợp dầu ăn và nước'][v.pp];s+=T(320,24,ten,{c:16,dam:1});
  if(v.pp===0){s+=PG([[230,70],[410,70],[340,170],[300,170]],'#fafafa','#546e7a',2)+L(310,170,310,230,'#546e7a',2)+L(330,170,330,230,'#546e7a',2);
   s+=PG([[244,76],[396,76],[320,160]],'#fff','#bdbdbd',1)+P(`M${N(270)} ${N(130)} Q320 ${N(120+30*x)} 370 130 L320 160 Z`,'#bcaaa4','none',0);
   s+=R(250,80+60*x,140*(1-x)*0.9,0,'none','none',0,0)+(x<1?P(`M${N(250+40*x)} ${N(90+60*x)} L${N(390-40*x)} ${N(90+60*x)} L320 156 Z`,'rgba(161,136,127,.55)','none',0):'');
   s+=COC(260,250,120,80,0.15+0.6*x,'rgba(144,202,249,.6)','nước trong (nước lọc)');for(let i=0;i<6&&x<1;i++){const yy=170+((t*120+i*25)%80);s+=C(320,yy,2.5,'#64b5f6','none',0)}
   s+=T(470,110,'Cát bị giữ lại',{a:'start',c:12})+T(470,126,'trên giấy lọc',{a:'start',c:12})+MUI(466,116,350,136,'#6d4c41',1.4)}
  else if(v.pp===1){const muoi=v.c;const con=1-x;s+=EL(320,200,90,22,'#eceff1','#546e7a',2)+R(230,178,180,22,'#eceff1','none',0,0)+P('M230 178 L230 200 M410 178 L410 200','none','#546e7a',2);
   s+=EL(320,190,84*Math.sqrt(con)+0.1,12*Math.sqrt(con)+0.1,'rgba(144,202,249,.7)','none',0);if(x>0.6)for(let i=0;i<14;i++)s+=R(260+i*9,192-(i%3)*3,5,5,'#fff','#9e9e9e',1,0.7);
   s+=L(260,222,240,290,'#424242',3)+L(380,222,400,290,'#424242',3)+DENCON(320,270,t,x<1);
   if(x<1)for(let i=0;i<4;i++)s+=P(`M${290+i*20} ${165-((t*30+i*7)%30)} q5 -8 0 -16 q-5 -8 0 -16`,'none','#90a4ae',1.4);
   s+=T(520,120,x<1?'Nước đang bay hơi…':'Còn lại muối ăn',{c:13,dam:1,m:'#1565c0'})}
  else{const vx=320,hw=y=>8+52*Math.pow(kep((210-y)/150,0,1),0.8);const lop=(y1,y2,f)=>{const pts=[];for(let k=0;k<=8;k++){const y=y1+(y2-y1)*k/8;pts.push([vx-hw(y),y])}for(let k=8;k>=0;k--){const y=y1+(y2-y1)*k/8;pts.push([vx+hw(y),y])}return PG(pts,f,'none',0)};
   const nuoc=1-Math.min(1,x*1.25),hN=70*nuoc,yN=210-hN,hD=40;
   if(hN>0.5)s+=lop(yN,210,'rgba(144,202,249,.75)');s+=lop(yN-hD,yN,'rgba(255,213,79,.85)');
   s+=P(`M${vx-60} 60 Q${vx-58} 150 ${vx-8} 210 L${vx-4} 230 L${vx+4} 230 L${vx+8} 210 Q${vx+58} 150 ${vx+60} 60`,'none','#546e7a',2);
   s+=L(vx,230,vx,262,'#546e7a',3)+R(vx-10,240,20,8,x<0.8?'#43a047':'#e53935','none',2,0)+T(vx+16,248,x<0.8?'khoá mở':'khoá đóng',{a:'start',c:11});
   s+=COC(vx-50,270,100,60,Math.min(0.9,x*1.25*0.9),'rgba(144,202,249,.6)','nước');s+=T(vx+80,yN-hD/2+4,'dầu ăn',{a:'start',c:12,m:'#f57f17',dam:1})+(hN>8?T(vx+80,yN+hN/2+4,'nước',{a:'start',c:12,m:'#1565c0',dam:1}):'');
   if(x<0.8)for(let i=0;i<3;i++)s+=C(vx,262+((t*80+i*9)%14),2,'#64b5f6','none',0)}
  return s},
 so:(v,st)=>{const r=[['Cách tách',['Lọc','Cô cạn','Chiết'][v.pp]],['Tiến trình',so(st.x*100,0)+'%']];if(v.pp===1)r.push(['100 g dung dịch '+v.c+'% → muối thu được',so(v.c*st.x,1)+' / '+v.c+' g']);else r.push(['Dựa vào',v.pp===0?'chất không tan (cát) với chất lỏng':'hai chất lỏng không tan vào nhau']);return r},
 gv:G('Trình bày được một số cách đơn giản để tách chất ra khỏi hỗn hợp (lọc, cô cạn, chiết) và ứng dụng.',['Vì sao lọc tách được cát khỏi nước nhưng không tách được muối khỏi nước?','Cô cạn dựa vào tính chất nào của muối và nước?','Trong phễu chiết, chất lỏng nào ở trên? Vì sao?','Ở địa phương em, người ta làm muối từ nước biển bằng cách nào?'],['Bước 1: Nêu tình huống: nước đục cát, nước biển, dầu lẫn nước.','Bước 2: Lần lượt chạy ba cách tách, quan sát.','Bước 3: Lập bảng: hỗn hợp – cách tách – dựa vào tính chất.','Bước 4: Vận dụng chọn cách tách cho hỗn hợp mới.'],['Tách muối khỏi nước muối bằng cách nào? (Cô cạn)','Tách dầu ăn khỏi nước bằng cách nào? (Chiết)','Cô cạn 200 g nước muối 10% thu được bao nhiêu gam muối? (20 g)'])});

PL({id:'m2khtn_6_chonpp',lop:[6],bai:'Bài 17',ten:'Chọn cách tách chất phù hợp',
 mota:'Kéo mỗi tình huống vào cách tách phù hợp: lọc (chất rắn không tan với chất lỏng), cô cạn (lấy chất rắn tan trong chất lỏng), chiết (hai chất lỏng không hoà tan vào nhau).',
 nhom:['Lọc','Cô cạn','Chiết'],
 muc:[['Lấy nước trong từ nước lẫn cát',0],['Tách bã chè khỏi nước chè',0],['Tách cặn khỏi nước giếng',0],['Lấy muối từ nước biển',1],['Lấy đường từ nước đường',1],['Tách dầu ăn khỏi nước',2],['Tách xăng lẫn với nước',2]],
 gv:G('Lựa chọn được cách tách phù hợp dựa vào sự khác nhau về tính chất của các chất trong hỗn hợp.',['Chất cần tách tan hay không tan trong nước?','Khi nào dùng phễu chiết?','Có thể dùng cô cạn để lấy nước không?','Một hỗn hợp có thể cần nhiều cách tách không?'],['Bước 1: Nhắc lại ba cách tách.','Bước 2: HS xếp tình huống.','Bước 3: Kiểm tra, nêu tính chất làm cơ sở.','Bước 4: Đề xuất cách tách muối có lẫn cát (hoà tan → lọc → cô cạn).'],['Tách bã cà phê khỏi nước cà phê? (Lọc)','Muối lẫn cát tách thế nào? (Hoà tan, lọc, cô cạn)'])});

them({id:'m2khtn_6_kichthuoc',lop:[6],bai:'Bài 18',ten:'Kích thước tế bào và dụng cụ quan sát',
 mota:'Kéo thanh trượt để chọn tế bào, thang đo dạng “mỗi vạch gấp 10 lần”. Hầu hết tế bào rất nhỏ, phải dùng kính hiển vi; một số tế bào lớn (trứng cá, tép bưởi) có thể nhìn bằng mắt thường. Mắt thường chỉ phân biệt được vật lớn hơn khoảng 0,1 mm; vật cỡ 0,1–0,6 mm nên quan sát bằng kính lúp.',kt:[640,300],
 tham:{k:{min:0,max:5,buoc:1,mac:1,ten:'Tế bào (0–5)'}},
 ve:(v,st)=>{const D=KT6[v.k];let s=T(320,26,D[0]+': khoảng '+D[2],{c:16,dam:1});const px=lg=>40+(lg+6)*112;
  s+=R(px(-6),66,px(-4)-px(-6),24,'#e1f5fe','none',0,0)+R(px(-4),66,px(-3.2)-px(-4),24,'#fff9c4','none',0,0)+R(px(-3.2),66,px(-1)-px(-3.2),24,'#e8f5e9','none',0,0);
  s+=T((px(-6)+px(-4))/2,83,'kính hiển vi',{c:12,m:'#0277bd'})+T((px(-4)+px(-3.2))/2,83,'kính lúp',{c:11,m:'#f57f17'})+T((px(-3.2)+px(-1))/2,83,'mắt thường',{c:12,m:'#2e7d32'});
  s+=MUI(30,130,620,130,'#263238',1.6);['1 µm','10 µm','100 µm','1 mm','1 cm','10 cm'].forEach((l,i)=>{s+=L(px(-6+i),124,px(-6+i),136,'#263238',1.5)+T(px(-6+i),116,l,{c:12})});
  KT6.forEach((d,i)=>{const x=px(Math.log10(d[1]));s+=C(x,130,i===v.k?7:4,i===v.k?'#e53935':'#90a4ae','#fff',1.2);if(i===v.k)s+=MUI(x,190,x,140,'#e53935',2)});
  s+=T(320,212,D[3],{c:13})+T(320,236,'Dụng cụ phù hợp để quan sát: '+(D[1]<1e-4?'kính hiển vi':D[1]<6e-4?'kính lúp hoặc kính hiển vi':'mắt thường, kính lúp'),{c:14,dam:1,m:'#1565c0'});
  return s},
 so:v=>{const D=KT6[v.k];return [['Tế bào',D[0]],['Kích thước',D[2]],['So với 1 mm',D[1]>=1e-3?'gấp '+so(D[1]/1e-3,0)+' lần':'nhỏ hơn '+so(1e-3/D[1],0)+' lần']]},
 gv:G('Nhận biết được tế bào là đơn vị cấu trúc của sự sống; so sánh kích thước tế bào và chọn dụng cụ quan sát phù hợp.',['Vì sao phải dùng kính hiển vi để quan sát phần lớn tế bào?','Tế bào nào có thể nhìn thấy bằng mắt thường?','1 mm bằng bao nhiêu µm?','Kích thước tế bào có quyết định kích thước cơ thể không?'],['Bước 1: Giới thiệu đơn vị µm (1 mm = 1 000 µm).','Bước 2: Lần lượt chọn từng tế bào, đọc kích thước trên thang.','Bước 3: Xếp các tế bào từ nhỏ đến lớn.','Bước 4: Liên hệ chọn dụng cụ quan sát trong giờ thực hành.'],['Vi khuẩn quan sát bằng dụng cụ gì? (Kính hiển vi)','Tép bưởi có nhìn được bằng mắt thường không? (Có)'])});
const KT6=[['Vi khuẩn E. coli',2e-6,'2 µm','Tế bào nhân sơ, rất nhỏ'],['Hồng cầu người',7.5e-6,'7,5 µm','Tế bào máu hình đĩa lõm hai mặt'],['Tế bào biểu bì vảy hành',2e-4,'0,2 mm','Tế bào thực vật thường dùng khi thực hành'],['Tế bào trứng người',1.2e-4,'0,12 mm','Một trong những tế bào lớn nhất ở người'],['Tế bào trứng cá',1e-3,'1 mm','Nhìn rõ bằng mắt thường'],['Tép bưởi',1e-2,'1 cm','Tế bào thịt quả rất lớn, mọng nước']];

them({id:'m2khtn_6_tebao',lop:[6],bai:'Bài 19',ten:'Cấu tạo tế bào: nhân sơ, động vật, thực vật',
 mota:'Chọn loại tế bào, bấm “Thành phần tiếp” để lần lượt làm nổi bật từng bộ phận và đọc chức năng. Mọi tế bào đều có màng tế bào, tế bào chất, vật chất di truyền; tế bào nhân thực có nhân; tế bào thực vật có thêm thành tế bào và lục lạp.',kt:[640,340],
 tham:{k:{min:0,max:2,buoc:1,mac:2,ten:'Loại (0 nhân sơ, 1 động vật, 2 thực vật)'}},
 trangthai:()=>({i:0}),khiDoi:(v,st)=>{st.i=0},
 ve:(v,st)=>{const ds=TB6[v.k],h=ds[st.i%ds.length][0];let s=T(200,24,['Tế bào nhân sơ (vi khuẩn)','Tế bào động vật','Tế bào thực vật'][v.k],{c:15,dam:1});const n=x=>x===h?3:1.4;const hi=x=>x===h?'#e53935':'#455a64';
  if(v.k===0){s+=EL(200,180,150,70,h==='Thành tế bào'?'#ffe0b2':'#fff3e0',hi('Thành tế bào'),n('Thành tế bào'))+EL(200,180,140,60,h==='Tế bào chất'?'#fff59d':'#fffde7',hi('Màng tế bào'),n('Màng tế bào'));
   s+=P('M140 170 q20 -30 40 0 q20 30 40 0 q20 -30 40 0','none',hi('Vùng nhân'),n('Vùng nhân')+1)+L(350,180,410,170,'#6d4c41',2)+P('M410 170 q15 -10 30 0 q15 10 30 0','none','#6d4c41',2);}
  else if(v.k===1){s+=P('M80 180 C70 100 180 70 240 90 C330 110 340 190 300 240 C250 300 110 280 80 180 Z',h==='Tế bào chất'?'#fff59d':'#fce4ec',hi('Màng tế bào'),n('Màng tế bào'));s+=C(200,175,40,h==='Nhân'?'#ce93d8':'#e1bee7',hi('Nhân'),n('Nhân'))+C(205,170,12,'#8e24aa','none',0);for(let i=0;i<5;i++)s+=EL(120+i*35,250-(i%2)*120,12,6,'#ffab91','#d84315',1)}
  else{s+=R(60,70,280,220,'#c5e1a5',hi('Thành tế bào'),4,n('Thành tế bào')+1)+R(70,80,260,200,h==='Tế bào chất'?'#fff59d':'#f1f8e9',hi('Màng tế bào'),4,n('Màng tế bào'));s+=R(160,110,150,140,'#e3f2fd',hi('Không bào'),30,n('Không bào'));s+=C(115,140,28,h==='Nhân'?'#ce93d8':'#e1bee7',hi('Nhân'),n('Nhân'))+C(118,136,9,'#8e24aa','none',0);[[92,96],[92,250],[140,266],[250,267],[318,97],[322,180]].forEach(q=>{s+=EL(q[0],q[1],11,6,h==='Lục lạp'?'#2e7d32':'#66bb6a',hi('Lục lạp'),n('Lục lạp')*0.8)})}
  const it=ds[st.i%ds.length];s+=R(400,80,225,190,'#f5f9ff','#90a4ae',10,1.2)+T(512,108,it[0],{c:16,dam:1,m:'#c62828'})+TN(512,136,it[1],30,{c:13});
  s+=T(512,300,'Thành phần '+(st.i%ds.length+1)+'/'+ds.length,{c:12,m:'#607d8b'});return s},
 nut:[{ten:'Thành phần tiếp',lam:(v,st)=>{st.i++}}],
 so:v=>[['Có nhân hoàn chỉnh',v.k===0?'Không (vùng nhân)':'Có'],['Thành tế bào',v.k===1?'Không':'Có'],['Lục lạp',v.k===2?'Có':'Không']],
 gv:G('Trình bày được cấu tạo và chức năng các thành phần chính của tế bào; phân biệt tế bào nhân sơ – nhân thực, tế bào động vật – thực vật.',['Ba thành phần chính có ở mọi tế bào là gì?','Tế bào nhân sơ khác tế bào nhân thực ở điểm nào?','Vì sao tế bào thực vật có thể quang hợp?','Thành tế bào giúp gì cho cây?'],['Bước 1: Quan sát tế bào thực vật, lần lượt đọc chức năng từng thành phần.','Bước 2: Chuyển sang tế bào động vật, tìm điểm khác.','Bước 3: Chuyển sang tế bào nhân sơ, so sánh.','Bước 4: Hoàn thành bảng so sánh ba loại tế bào.'],['Bộ phận nào điều khiển mọi hoạt động sống của tế bào? (Nhân)','Lục lạp có ở tế bào động vật không? (Không)'])});
const TB6=[[['Thành tế bào','Lớp ngoài cùng, bảo vệ và giữ hình dạng tế bào vi khuẩn.'],['Màng tế bào','Bao bọc tế bào chất, kiểm soát các chất đi vào và đi ra.'],['Tế bào chất','Nơi diễn ra phần lớn các hoạt động sống của tế bào.'],['Vùng nhân','Chứa vật chất di truyền, chưa có màng nhân bao bọc.']],
 [['Màng tế bào','Bao bọc tế bào, kiểm soát sự trao đổi chất giữa tế bào và môi trường.'],['Tế bào chất','Chất keo chứa các bào quan, nơi diễn ra các hoạt động sống.'],['Nhân','Có màng nhân, chứa vật chất di truyền, điều khiển mọi hoạt động sống.']],
 [['Thành tế bào','Lớp vững chắc bên ngoài màng, bảo vệ và tạo hình dạng ổn định cho tế bào thực vật.'],['Màng tế bào','Kiểm soát các chất đi vào và đi ra khỏi tế bào.'],['Tế bào chất','Chứa các bào quan, nơi diễn ra hoạt động sống.'],['Nhân','Chứa vật chất di truyền, điều khiển hoạt động sống.'],['Lục lạp','Chứa diệp lục, thực hiện quang hợp.'],['Không bào','Chứa dịch tế bào; ở tế bào thực vật thường rất lớn.']]];

PL({id:'m2khtn_6_donbao',lop:[6],bai:'Bài 22',ten:'Cơ thể đơn bào hay đa bào?',
 mota:'Kéo mỗi sinh vật vào nhóm phù hợp. Cơ thể đơn bào được cấu tạo từ một tế bào; cơ thể đa bào được cấu tạo từ nhiều tế bào, các tế bào phân hoá đảm nhận chức năng khác nhau.',
 nhom:['Cơ thể đơn bào','Cơ thể đa bào'],
 muc:[['Vi khuẩn',0],['Trùng roi',0],['Trùng giày',0],['Trùng biến hình',0],['Nấm men',0],['Cây hoa hồng',1],['Con ếch',1],['Cây rêu',1],['Nấm rơm',1],['Con người',1]],
 gv:G('Phân biệt được cơ thể đơn bào và cơ thể đa bào, lấy được ví dụ minh hoạ.',['Cơ thể đơn bào thực hiện mọi hoạt động sống bằng mấy tế bào?','Nấm men và nấm rơm khác nhau thế nào?','Kể tên cơ thể đơn bào gây bệnh ở người.','Vì sao cơ thể đa bào cần các tế bào chuyên hoá?'],['Bước 1: Quan sát ảnh hiển vi trùng giày và lá cây.','Bước 2: HS xếp sinh vật.','Bước 3: Kiểm tra, chú ý các trường hợp nấm.','Bước 4: Tổng kết đặc điểm hai loại cơ thể.'],['Trùng roi là cơ thể gì? (Đơn bào)','Cây rêu là cơ thể gì? (Đa bào)'])});

SX({id:'m2khtn_6_capdo',lop:[6],bai:'Bài 23',ten:'Các cấp độ tổ chức của cơ thể đa bào',
 mota:'Bấm các cấp độ theo thứ tự từ nhỏ đến lớn. Cơ thể đa bào được tổ chức: tế bào → mô → cơ quan → hệ cơ quan → cơ thể.',
 de:'Sắp xếp các cấp độ tổ chức từ thấp đến cao',
 ds:['Tế bào – đơn vị cấu trúc nhỏ nhất (tế bào cơ tim)','Mô – nhóm tế bào giống nhau cùng chức năng (mô cơ tim)','Cơ quan – nhiều mô cùng thực hiện chức năng (tim)','Hệ cơ quan – nhiều cơ quan phối hợp (hệ tuần hoàn)','Cơ thể – các hệ cơ quan hoạt động thống nhất (con người)'],
 nn:['Tế bào','Mô','Cơ quan','Hệ cơ quan','Cơ thể'],kl:'Tế bào → mô → cơ quan → hệ cơ quan → cơ thể.',
 gv:G('Nêu được quan hệ từ tế bào hình thành nên mô, cơ quan, hệ cơ quan và cơ thể.',['Mô là gì? Cho ví dụ.','Lá cây là cơ quan hay mô?','Ở thực vật có những hệ cơ quan nào?','Vì sao các hệ cơ quan phải phối hợp với nhau?'],['Bước 1: Cho HS quan sát hình tế bào, mô, tim, cơ thể.','Bước 2: HS sắp xếp các cấp độ.','Bước 3: Lấy ví dụ tương tự ở thực vật (tế bào → mô → lá → hệ chồi → cây).','Bước 4: Củng cố bằng câu hỏi nhanh.'],['Dạ dày là cấp độ nào? (Cơ quan)','Hệ rễ và hệ chồi là hệ cơ quan của sinh vật nào? (Thực vật)'])});

SX({id:'m2khtn_6_bacphanloai',lop:[6],bai:'Bài 25',ten:'Các đơn vị phân loại sinh vật',
 mota:'Bấm các đơn vị phân loại theo thứ tự từ lớn đến nhỏ; mỗi ô có ví dụ vị trí của loài sư tử. Thứ tự: giới, ngành, lớp, bộ, họ, chi (giống), loài.',
 de:'Sắp xếp các đơn vị phân loại từ lớn đến nhỏ (ví dụ: sư tử)',
 ds:['Giới – Động vật','Ngành – Dây sống','Lớp – Động vật có vú','Bộ – Ăn thịt','Họ – Mèo','Chi (giống) – Báo','Loài – Sư tử'],
 nn:['Giới','Ngành','Lớp','Bộ','Họ','Chi (giống)','Loài'],kl:'Giới → ngành → lớp → bộ → họ → chi → loài.',
 gv:G('Phân biệt được các đơn vị phân loại sinh vật; nêu được sự cần thiết của việc phân loại.',['Đơn vị phân loại lớn nhất là gì? Nhỏ nhất là gì?','Tên khoa học của loài gồm mấy phần?','Vì sao cần phân loại thế giới sống?','Sư tử và hổ cùng chi, chúng có cùng họ không?'],['Bước 1: Nêu ví dụ sắp xếp sách trong thư viện.','Bước 2: HS sắp xếp các bậc phân loại.','Bước 3: Đọc vị trí của sư tử ở từng bậc.','Bước 4: Luyện viết tên khoa học (Panthera leo).'],['Sau “họ” là đơn vị nào? (Chi/giống)','Trong tên Apis cerana, Apis là gì? (Tên chi/giống)'])});

PL({id:'m2khtn_6_5gioi',lop:[6],bai:'Bài 25',ten:'Hệ thống phân loại năm giới',
 mota:'Kéo mỗi sinh vật vào giới phù hợp: Khởi sinh (đơn bào nhân sơ), Nguyên sinh (phần lớn đơn bào nhân thực), Nấm, Thực vật (đa bào, quang hợp), Động vật (đa bào, dị dưỡng).',cz:11,
 nhom:['Khởi sinh','Nguyên sinh','Nấm','Thực vật','Động vật'],
 muc:[['Vi khuẩn lao',0],['Vi khuẩn lactic',0],['Trùng roi',1],['Trùng giày',1],['Nấm rơm',2],['Nấm men',2],['Cây lúa',3],['Cây dương xỉ',3],['Cá chép',4],['Con ong',4]],
 gv:G('Nhận biết được năm giới sinh vật và lấy được ví dụ minh hoạ.',['Giới Khởi sinh gồm những sinh vật có đặc điểm gì?','Vì sao nấm không xếp vào giới Thực vật?','Trùng roi xanh có diệp lục, vì sao lại thuộc giới Nguyên sinh?','Kể thêm hai đại diện của giới Động vật.'],['Bước 1: Giới thiệu sơ đồ năm giới.','Bước 2: HS xếp sinh vật vào giới.','Bước 3: Kiểm tra, nêu đặc điểm nhận biết.','Bước 4: Trò chơi “ai nhanh hơn” với ví dụ mới.'],['Vi khuẩn thuộc giới nào? (Khởi sinh)','Nấm men thuộc giới nào? (Nấm)'])});

them({id:'m2khtn_6_khoa',lop:[6],bai:'Bài 26',ten:'Dùng khoá lưỡng phân để định danh động vật',
 mota:'Chọn một con vật, trả lời từng cặp đặc điểm (Có/Không) theo khoá lưỡng phân. Mỗi bước chia nhóm thành hai, đến khi còn một loài. Trả lời sai đặc điểm sẽ được nhắc lại.',kt:[640,385],
 tham:{k:{min:0,max:4,buoc:1,mac:0,ten:'Con vật (0–4)'}},
 trangthai:()=>({nut:1,tb:'Đọc câu hỏi ở ô vàng, bấm Có hoặc Không.',ls:[]}),khiDoi:(v,st)=>{st.nut=1;st.ls=[];st.tb='Đọc câu hỏi ở ô vàng, bấm Có hoặc Không.'},
 ve:(v,st)=>{const A=KHOA6.dv[v.k];let s=T(110,26,'Con vật: '+A[0],{c:15,dam:1,m:'#c62828'});s+=VEDV(v.k,110,120);
  const nodes=KHOA6.nut;const pos={1:[340,60],2:[340,130],3:[340,200],4:[340,270]};
  Object.keys(nodes).forEach(id=>{const q=nodes[id],p=pos[id],cur=+id===st.nut;s+=R(p[0]-100,p[1]-14,200,28,cur?'#fff59d':'#f5f5f5',cur?'#f9a825':'#bdbdbd',8,cur?2:1)+T(p[0],p[1]+5,id+'. '+q[0],{c:12,dam:cur?1:0})});
  [[1,2,'Không'],[2,3,'Không'],[3,4,'Có']].forEach(([a,b,n])=>{s+=MUI(340,pos[a][1]+14,340,pos[b][1]-15,'#90a4ae',1.4)+T(348,(pos[a][1]+pos[b][1])/2+4,n,{a:'start',c:11,m:'#607d8b'})});
  const lt=[[1,'Có','Chim bồ câu',560,60],[2,'Có','Mèo',560,130],[3,'Không','Ếch đồng',560,200],[4,'Có','Cá chép',560,270],[4,'Không','Rắn',340,334]];
  lt.forEach(([n,a,ten,x,y])=>{const den=st.nut===ten;if(x===560)s+=MUI(440,pos[n][1],512,y,'#90a4ae',1.4)+T(476,y-6,a,{c:11,m:'#607d8b'});else s+=MUI(340,pos[n][1]+14,340,y-13,'#90a4ae',1.4)+T(348,y-20,a,{a:'start',c:11,m:'#607d8b'});s+=R(x-46,y-12,92,24,den?'#c8e6c9':'#fff','#66bb6a',12,den?2.4:1)+T(x,y+4,ten,{c:11.5,dam:den?1:0})});
  s+=T(320,372,st.tb,{c:13,dam:1,m:typeof st.nut==='string'?'#2e7d32':'#1565c0'});return s},
 nut:[{ten:'Làm lại',lam:(v,st)=>{st.nut=1;st.ls=[];st.tb='Đọc câu hỏi ở ô vàng, bấm Có hoặc Không.'}},{ten:'Có',lam:(v,st)=>tlk(v,st,1)},{ten:'Không',lam:(v,st)=>tlk(v,st,0)}],
 so:(v,st)=>[['Số bước đã trả lời',String(st.ls.length)],['Kết quả',typeof st.nut==='string'?st.nut:'chưa xong']],
 gv:G('Nhận biết được cách xây dựng khoá lưỡng phân; thực hành dùng khoá lưỡng phân để phân loại sinh vật.',['Mỗi bước của khoá lưỡng phân chia nhóm thành mấy nhánh?','Vì sao đặc điểm chọn phải rõ ràng, đối lập?','Cần bao nhiêu bước để phân biệt 5 con vật này?','Có thể xây dựng khoá khác với đặc điểm khác không?'],['Bước 1: Giới thiệu 5 con vật và đặc điểm bên ngoài.','Bước 2: Chọn từng con, trả lời các câu hỏi trong khoá.','Bước 3: HS nhận xét cấu trúc phân nhánh của khoá.','Bước 4: Nhóm tự xây dựng khoá cho 4 loại lá cây.'],['Con vật không lông vũ, có lông mao là gì trong khoá này? (Mèo)','Mỗi câu hỏi trong khoá có mấy lựa chọn? (Hai)'])});
const KHOA6={nut:{1:['Có lông vũ?',['Chim bồ câu',2]],2:['Có lông mao?',['Mèo',3]],3:['Cơ thể có vảy?',[4,'Ếch đồng']],4:['Có vây, sống dưới nước?',['Cá chép','Rắn']]},
 dv:[['Chim bồ câu',[1]],['Mèo',[0,1]],['Ếch đồng',[0,0,0]],['Cá chép',[0,0,1,1]],['Rắn',[0,0,1,0]]]};
function tlk(v,st,a){if(typeof st.nut==='string')return;const dung=KHOA6.dv[v.k][1][st.ls.length];if(a!==dung){st.tb='Chưa đúng: '+KHOA6.dv[v.k][0]+(dung?' có':' không có')+' đặc điểm này. Thử lại.';return}st.ls.push(a);const q=KHOA6.nut[st.nut];const nx=q[1][a?0:1];st.nut=nx;st.tb=typeof nx==='string'?'Định danh được: '+nx+' (sau '+st.ls.length+' bước).':'Đúng. Trả lời câu hỏi tiếp theo.'}
function VEDV(k,x,y){let s='';const g=(c)=>`<g transform="translate(${x} ${y})">${c}</g>`;
 if(k===0)s=EL(0,10,40,24,'#b0bec5','#455a64',1.5)+C(34,-12,15,'#b0bec5','#455a64',1.5)+PG([[48,-12],[60,-8],[48,-4]],'#ffb300','#e65100',1)+C(38,-15,2.5,'#000')+P('M-10 0 q-30 -40 -50 -10 q20 10 40 10','#90a4ae','#455a64',1.2)+L(-5,34,-5,52,'#e65100',2)+L(10,34,10,52,'#e65100',2);
 else if(k===1)s=EL(0,10,42,22,'#ffcc80','#e65100',1.5)+C(40,-14,17,'#ffcc80','#e65100',1.5)+PG([[28,-26],[32,-42],[40,-28]],'#ffcc80','#e65100',1.2)+PG([[44,-28],[52,-42],[54,-24]],'#ffcc80','#e65100',1.2)+C(45,-16,2.5,'#000')+P('M-40 5 q-25 -10 -20 -40','none','#e65100',4)+[-28,-12,14,28].map(a=>L(a,28,a,50,'#e65100',4)).join('');
 else if(k===2)s=EL(0,10,36,22,'#9ccc65','#33691e',1.5)+C(-18,-8,7,'#fff','#33691e',1.2)+C(18,-8,7,'#fff','#33691e',1.2)+C(-18,-8,3,'#000')+C(18,-8,3,'#000')+P('M-30 25 l-20 20 l-10 -4 M30 25 l20 20 l10 -4','none','#33691e',3);
 else if(k===3)s=P('M-50 0 Q0 -36 40 0 Q0 36 -50 0 Z','#ffb74d','#e65100',1.5)+PG([[40,0],[62,-18],[62,18]],'#ffb74d','#e65100',1.5)+C(-30,-4,3,'#000')+P('M-10 -10 l8 8 l-8 8 M6 -10 l8 8 l-8 8','none','#e65100',1);
 else s=P('M-60 20 C-40 -20 -10 40 10 0 C30 -40 50 10 60 -6','none','#6d4c41',12)+C(62,-8,9,'#6d4c41')+C(65,-10,2,'#fff');
 return g(s)}

them({id:'m2khtn_6_vikhuan',lop:[6],bai:'Bài 27',ten:'Vi khuẩn sinh sản bằng cách phân đôi',
 mota:'Kéo thời gian thế hệ (thời gian để một tế bào phân đôi) rồi bấm Chạy. Số vi khuẩn tăng gấp đôi sau mỗi thế hệ: N = N₀ · 2ⁿ. Trong điều kiện thuận lợi vi khuẩn sinh sản rất nhanh – vì vậy thức ăn để ở nhiệt độ thường nhanh bị hỏng.',kt:[640,340],hoatHinh:true,
 tham:{g:{min:20,max:60,buoc:5,mac:20,ten:'Thời gian thế hệ',dv:'phút'}},
 trangthai:()=>({p:0}),khiDoi:(v,st)=>{st.p=0},buoc:(v,st,dt)=>{st.p=Math.min(240,st.p+dt*80)},
 ve:(v,st)=>{const n=Math.floor(st.p/v.g),N=Math.pow(2,n);let s=T(160,24,'Sau '+so(st.p,0)+' phút: '+so(N,0)+' vi khuẩn',{c:14,dam:1});
  const hien=Math.min(N,256),cot=16;for(let i=0;i<hien;i++){const x=24+(i%cot)*18,y=48+Math.floor(i/cot)*17;s+=EL(x+7,y+6,7,3.6,'#81c784','#2e7d32',0.8)}
  if(N>256)s+=T(160,335,'(chỉ vẽ 256 tế bào đầu tiên)',{c:11,m:'#607d8b'});
  const Mx=Math.pow(2,Math.floor(240/v.g));const ax=K.truc({x0:0,x1:240,y0:0,y1:Mx,X:370,Y:40,W:240,H:240,bx:60,by:Mx/4,tx:'phút',ty:'N'});s+=ax.s;
  let pts=[];for(let tt=0;tt<=st.p;tt+=1){pts.push([ax.px(tt),ax.py(Math.min(Mx,Math.pow(2,Math.floor(tt/v.g))))])}if(pts.length>1)s+=K.gap(pts,{m:'#2e7d32',w:2});
  return s},
 so:(v,st)=>{const n=Math.floor(st.p/v.g);return [['Thời gian',so(st.p,0)+' phút'],['Số lần phân đôi n',String(n)],['N = 1 · 2ⁿ',so(Math.pow(2,n),0)],['Sau 4 giờ (240 phút)','2'+mu(Math.floor(240/v.g))+' = '+ns(Math.pow(2,Math.floor(240/v.g)))]]},
 gv:G('Nêu được hình thức sinh sản của vi khuẩn; giải thích vì sao thức ăn dễ bị hỏng và cách phòng tránh.',['Từ 1 vi khuẩn, sau 3 lần phân đôi có bao nhiêu vi khuẩn?','Vì sao bảo quản thức ăn trong tủ lạnh lại lâu hỏng?','Thời gian thế hệ ngắn hơn thì số vi khuẩn sau 2 giờ thay đổi thế nào?','Vi khuẩn có lợi trong làm sữa chua hoạt động thế nào?'],['Bước 1: Đặt thời gian thế hệ 20 phút, chạy, đếm số vi khuẩn sau 1 giờ.','Bước 2: Đổi thành 40 phút, so sánh.','Bước 3: Đọc đồ thị, nhận xét tốc độ tăng.','Bước 4: Liên hệ biện pháp bảo quản thực phẩm.'],['Thời gian thế hệ 20 phút, sau 1 giờ từ 1 vi khuẩn có bao nhiêu? (8)','Nhiệt độ thấp làm vi khuẩn sinh sản thế nào? (Chậm lại)'])});

them({id:'m2khtn_6_virus',lop:[6],bai:'Bài 29',ten:'Cấu tạo và hình dạng của virus',
 mota:'Chọn dạng virus để quan sát. Virus chưa có cấu tạo tế bào, gồm vỏ protein và phần lõi chứa vật chất di truyền; một số virus có thêm vỏ ngoài. Virus có ba dạng chính: dạng xoắn, dạng khối, dạng hỗn hợp. Virus chỉ nhân lên được bên trong tế bào sống.',kt:[640,320],
 tham:{k:{min:0,max:2,buoc:1,mac:0,ten:'Dạng (0 xoắn, 1 khối, 2 hỗn hợp)'}},
 ve:(v,st)=>{let s=T(320,26,['Dạng xoắn (ví dụ: virus khảm thuốc lá)','Dạng khối (ví dụ: virus gây bệnh bại liệt)','Dạng hỗn hợp (ví dụ: thực khuẩn thể – virus kí sinh vi khuẩn)'][v.k],{c:14,dam:1});
  if(v.k===0){for(let i=0;i<22;i++){const x=80+i*16;s+=EL(x,160,7,30,'#90caf9','#1565c0',1)}s+=P('M76 160 '+Array.from({length:22},(_,i)=>`Q${84+i*16} ${i%2?150:170} ${92+i*16} 160`).join(' '),'none','#d81b60',3);}
  else if(v.k===1){const cx=260,cy=165;for(let i=0;i<20;i++){const a=i*Math.PI/10;s+=PG([[cx,cy],[cx+80*Math.cos(a),cy+80*Math.sin(a)],[cx+80*Math.cos(a+Math.PI/10),cy+80*Math.sin(a+Math.PI/10)]],'#90caf9','#1565c0',1)}s+=C(cx,cy,34,'#fff3e0','#d81b60',1)+P(`M${cx-24} ${cy} q8 -18 16 0 q8 18 16 0 q8 -18 16 0`,'none','#d81b60',3)}
  else{const cx=260;s+=PG([[cx,70],[cx+40,92],[cx+40,138],[cx,160],[cx-40,138],[cx-40,92]],'#90caf9','#1565c0',1.5)+P(`M${cx-20} 110 q10 -16 20 0 q10 16 20 0`,'none','#d81b60',3)+R(cx-8,160,16,70,'#b3e5fc','#1565c0',3,1.2)+R(cx-34,230,68,8,'#64b5f6','#1565c0',2,1);[-1,1].forEach(d=>{s+=K.gap([[cx+d*30,236],[cx+d*60,260],[cx+d*70,290]],{m:'#1565c0',w:2})+K.gap([[cx+d*14,236],[cx+d*30,265],[cx+d*34,292]],{m:'#1565c0',w:2})})}
  s+=R(470,80,150,130,'#fafafa','#cfd8dc',8,1)+R(482,100,16,12,'#90caf9','#1565c0',2,1)+T(506,110,'vỏ protein',{a:'start',c:12})+L(482,140,498,140,'#d81b60',3)+T(506,144,'lõi: vật chất di truyền',{a:'start',c:11})+T(545,180,'Kích thước rất nhỏ:',{c:11})+T(545,196,'khoảng 20–300 nm',{c:12,dam:1});
  return s},
 so:v=>[['Dạng',['Xoắn','Khối','Hỗn hợp'][v.k]],['Cấu tạo tế bào','Chưa có'],['Sống','Kí sinh bắt buộc trong tế bào']],
 gv:G('Mô tả được hình dạng và cấu tạo đơn giản của virus; phân biệt virus và vi khuẩn.',['Virus có cấu tạo tế bào không?','Ba dạng hình dạng của virus là gì?','Vì sao virus được gọi là kí sinh nội bào bắt buộc?','Kể tên một số bệnh do virus gây ra và cách phòng tránh.'],['Bước 1: Quan sát lần lượt ba dạng virus.','Bước 2: Chỉ ra vỏ protein và lõi vật chất di truyền.','Bước 3: Lập bảng so sánh virus – vi khuẩn.','Bước 4: Thảo luận phòng bệnh do virus (tiêm vaccine, vệ sinh).'],['Virus gồm những thành phần nào? (Vỏ protein, lõi vật chất di truyền)','Virus khảm thuốc lá có dạng gì? (Xoắn)'])});

them({id:'m2khtn_6_nguyensinh',lop:[6],bai:'Bài 30',ten:'Cách di chuyển của một số nguyên sinh vật',
 mota:'Chọn nguyên sinh vật rồi bấm Chạy. Trùng biến hình di chuyển bằng chân giả; trùng roi di chuyển nhờ roi bơi; trùng giày di chuyển nhờ lông bơi phủ khắp cơ thể. Đa số nguyên sinh vật là cơ thể đơn bào nhân thực.',kt:[640,300],hoatHinh:true,
 tham:{k:{min:0,max:2,buoc:1,mac:0,ten:'Sinh vật (0–2)'}},
 trangthai:()=>({x:120}),khiDoi:(v,st)=>{st.x=120},buoc:(v,st,dt)=>{st.x+=dt*[12,45,70][v.k];if(st.x>540)st.x=100},
 ve:(v,st,t)=>{let s=R(10,40,620,240,'#e0f7fa','#80deea',10,1)+T(320,26,['Trùng biến hình – chân giả','Trùng roi xanh – roi bơi','Trùng giày – lông bơi'][v.k],{c:15,dam:1});const x=st.x,y=160;
  if(v.k===0){const a=t*3;let d='';for(let i=0;i<=24;i++){const g=i/24*Math.PI*2,r=48+10*Math.sin(3*g+a)+(Math.cos(g)>0.7?22*(0.5+0.5*Math.sin(a)):0);d+=(i?'L':'M')+N(x+r*Math.cos(g))+' '+N(y+r*0.8*Math.sin(g))}s+=P(d+'Z','rgba(206,147,216,.6)','#6a1b9a',1.5)+C(x-8,y,12,'#8e24aa','none',0)+C(x+14,y+14,6,'#e1bee7','#6a1b9a',1)}
  else if(v.k===1){s+=P(`M${x-50} ${y} Q${x-10} ${y-26} ${x+40} ${y-6} Q${x+50} ${y} ${x+40} ${y+6} Q${x-10} ${y+26} ${x-50} ${y} Z`,'#a5d6a7','#2e7d32',1.5);let d=`M${x+44} ${y}`;for(let i=1;i<=12;i++)d+=` L${N(x+44+i*6)} ${N(y+8*Math.sin(t*14-i*0.8))}`;s+=P(d,'none','#2e7d32',2);for(let i=0;i<6;i++)s+=EL(x-30+i*12,y+((i%2)?6:-6),5,3,'#2e7d32','none',0);s+=C(x+30,y-3,3,'#e53935','none',0)+C(x-6,y,8,'#81c784','#1b5e20',1)}
  else{s+=P(`M${x-60} ${y} Q${x-50} ${y-30} ${x} ${y-28} Q${x+60} ${y-26} ${x+60} ${y} Q${x+50} ${y+30} ${x} ${y+26} Q${x-50} ${y+28} ${x-60} ${y} Z`,'#ffe0b2','#e65100',1.5);for(let i=0;i<30;i++){const g=i/30*Math.PI*2,px=x+62*Math.cos(g),py=y+29*Math.sin(g),w=Math.sin(t*16+i)*0.5;s+=L(px,py,px+8*Math.cos(g+w),py+8*Math.sin(g+w),'#e65100',1)}s+=C(x,y,9,'#ffab91','#bf360c',1)+P(`M${x+10} ${y+10} q10 8 20 0`,'none','#bf360c',2)}
  s+=MUI(40,262,120,262,'#455a64',1.5)+T(130,266,'hướng di chuyển',{a:'start',c:11});return s},
 so:v=>[['Sinh vật',['Trùng biến hình','Trùng roi xanh','Trùng giày'][v.k]],['Cơ quan di chuyển',['Chân giả','Roi bơi','Lông bơi'][v.k]],['Cấu tạo','Đơn bào, nhân thực']],
 gv:G('Nhận biết được một số đối tượng nguyên sinh vật và đặc điểm di chuyển của chúng.',['Nguyên sinh vật có cấu tạo cơ thể như thế nào?','So sánh tốc độ di chuyển của ba loài trong mô phỏng.','Trùng roi xanh có điểm gì giống thực vật?','Kể tên nguyên sinh vật gây bệnh ở người.'],['Bước 1: Lần lượt chạy ba sinh vật.','Bước 2: HS mô tả cơ quan di chuyển.','Bước 3: Đối chiếu khi quan sát giọt nước ao dưới kính hiển vi.','Bước 4: Liên hệ bệnh sốt rét, kiết lị và cách phòng.'],['Trùng giày di chuyển nhờ gì? (Lông bơi)','Trùng biến hình di chuyển nhờ gì? (Chân giả)'])});

PL({id:'m2khtn_6_nam',lop:[6],bai:'Bài 32',ten:'Vai trò và tác hại của nấm',
 mota:'Kéo mỗi thẻ vào nhóm “Có lợi” hoặc “Gây hại”. Nhiều loại nấm làm thực phẩm, dược liệu, phân giải chất thải; một số nấm gây bệnh, làm hỏng thực phẩm hoặc gây ngộ độc.',
 nhom:['Có lợi','Gây hại'],
 muc:[['Nấm rơm, nấm hương làm thức ăn',0],['Nấm men làm bánh mì, lên men',0],['Nấm linh chi làm dược liệu',0],['Nấm sản xuất thuốc kháng sinh',0],['Nấm phân giải xác sinh vật',0],['Nấm mốc làm hỏng bánh mì',1],['Nấm gây bệnh hắc lào, lang ben',1],['Nấm độc gây ngộ độc',1],['Nấm gây bệnh đạo ôn ở lúa',1]],
 gv:G('Nêu được vai trò và tác hại của nấm; vận dụng phòng tránh bệnh do nấm và ngộ độc nấm.',['Vì sao không nên hái nấm lạ ngoài tự nhiên để ăn?','Làm thế nào để bánh mì lâu bị mốc?','Nấm có vai trò gì trong tự nhiên?','Biện pháp phòng bệnh hắc lào là gì?'],['Bước 1: Kể tên các loại nấm em biết.','Bước 2: Xếp thẻ vào hai nhóm.','Bước 3: Kiểm tra, thảo luận thẻ sai.','Bước 4: Liên hệ an toàn thực phẩm.'],['Nấm men được dùng làm gì? (Làm bánh mì, lên men)','Nấm mốc trên bánh mì có ăn được không? (Không)'])});

PL({id:'m2khtn_6_thucvat',lop:[6],bai:'Bài 34',ten:'Các nhóm thực vật',
 mota:'Kéo tên cây hoặc đặc điểm vào nhóm thực vật phù hợp: Rêu (chưa có mạch dẫn), Dương xỉ (có mạch dẫn, sinh sản bằng bào tử), Hạt trần (hạt nằm lộ trên lá noãn), Hạt kín (có hoa, hạt nằm trong quả).',cz:11,
 nhom:['Rêu','Dương xỉ','Hạt trần','Hạt kín'],
 muc:[['Cây rêu tường',0],['Chưa có mạch dẫn',0],['Cây dương xỉ',1],['Túi bào tử dưới lá',1],['Cây thông',2],['Cây vạn tuế',2],['Hạt lộ trên lá noãn',2],['Cây lúa',3],['Cây bưởi',3],['Hạt nằm trong quả',3]],
 gv:G('Phân biệt được các nhóm thực vật: rêu, dương xỉ, hạt trần, hạt kín dựa vào đặc điểm.',['Nhóm nào chưa có mạch dẫn?','Dương xỉ sinh sản bằng gì?','Cây thông có hoa và quả không?','Vì sao nhóm Hạt kín phong phú nhất?'],['Bước 1: Quan sát mẫu rêu, dương xỉ, thông, cây có hoa.','Bước 2: HS xếp tên cây và đặc điểm.','Bước 3: Kiểm tra, lập sơ đồ đặc điểm tiến hoá.','Bước 4: Kể tên cây ở trường thuộc mỗi nhóm.'],['Cây vạn tuế thuộc nhóm nào? (Hạt trần)','Đặc điểm nổi bật của nhóm Hạt kín? (Có hoa, hạt trong quả)'])});

PL({id:'m2khtn_6_xuongsong',lop:[6],bai:'Bài 36',ten:'Động vật không xương sống và có xương sống',
 mota:'Kéo mỗi động vật vào nhóm phù hợp. Động vật có xương sống có bộ xương trong với cột sống; động vật không xương sống không có cột sống.',
 nhom:['Không xương sống','Có xương sống'],
 muc:[['Giun đất',0],['Ốc sên',0],['Tôm',0],['Bướm',0],['Sứa',0],['Cá chép',1],['Ếch đồng',1],['Thằn lằn',1],['Chim bồ câu',1],['Mèo',1]],
 gv:G('Phân biệt được động vật không xương sống và có xương sống; lấy được ví dụ.',['Dấu hiệu chính để chia hai nhóm là gì?','Tôm có bộ xương ngoài, nó thuộc nhóm nào?','Nhóm nào có số loài nhiều hơn?','Kể tên các lớp động vật có xương sống.'],['Bước 1: Quan sát hình bộ xương cá và con tôm.','Bước 2: HS xếp các con vật.','Bước 3: Kiểm tra, thảo luận ví dụ khó.','Bước 4: Liên hệ vai trò của động vật.'],['Sứa thuộc nhóm nào? (Không xương sống)','Ếch thuộc nhóm nào? (Có xương sống)'])});

PL({id:'m2khtn_6_lopdv',lop:[6],bai:'Bài 36',ten:'Các lớp động vật có xương sống',
 mota:'Kéo mỗi con vật vào lớp phù hợp: Cá, Lưỡng cư, Bò sát, Chim, Động vật có vú. Chú ý: cá voi và dơi là động vật có vú (đẻ con, nuôi con bằng sữa).',cz:11,
 nhom:['Cá','Lưỡng cư','Bò sát','Chim','Có vú'],
 muc:[['Cá rô',0],['Cá mập',0],['Ếch đồng',1],['Cóc nhà',1],['Rắn',2],['Rùa',2],['Gà',3],['Chim sẻ',3],['Dơi',4],['Cá voi',4]],
 gv:G('Nhận biết được các lớp động vật có xương sống và đặc điểm đặc trưng của mỗi lớp.',['Vì sao cá voi không thuộc lớp Cá?','Lưỡng cư sống ở môi trường nào?','Đặc điểm cơ thể nào giúp chim bay được?','Bò sát có da như thế nào?'],['Bước 1: Nêu đặc điểm nhận biết từng lớp.','Bước 2: HS xếp con vật.','Bước 3: Kiểm tra, thảo luận dơi, cá voi.','Bước 4: Lập bảng đặc điểm các lớp.'],['Dơi thuộc lớp nào? (Động vật có vú)','Rùa thuộc lớp nào? (Bò sát)'])});

PL({id:'m2khtn_6_dasinhhoc',lop:[6],bai:'Bài 38',ten:'Bảo vệ đa dạng sinh học',
 mota:'Kéo mỗi hành động vào nhóm phù hợp. Đa dạng sinh học bị suy giảm do phá rừng, săn bắt, ô nhiễm…; cần bảo vệ bằng trồng rừng, lập khu bảo tồn, không buôn bán động vật hoang dã…',
 nhom:['Bảo vệ đa dạng sinh học','Làm suy giảm đa dạng sinh học'],
 muc:[['Trồng cây gây rừng',0],['Xây dựng vườn quốc gia, khu bảo tồn',0],['Tuyên truyền bảo vệ động vật hoang dã',0],['Phân loại, xử lí rác thải',0],['Chặt phá rừng bừa bãi',1],['Săn bắt, buôn bán động vật quý hiếm',1],['Đánh bắt cá bằng mìn, điện',1],['Xả nước thải chưa xử lí ra sông',1]],
 gv:G('Nêu được vai trò của đa dạng sinh học; giải thích được vì sao cần bảo vệ và đề xuất biện pháp bảo vệ.',['Đa dạng sinh học thể hiện ở những mặt nào?','Vì sao phá rừng làm giảm số loài?','Em có thể làm gì để bảo vệ đa dạng sinh học?','Kể tên một vườn quốc gia ở Việt Nam.'],['Bước 1: Xem ảnh rừng nhiệt đới và vùng đất bị phá rừng.','Bước 2: HS xếp hành động.','Bước 3: Kiểm tra, phân tích hậu quả.','Bước 4: Lập kế hoạch hành động của lớp.'],['Đánh cá bằng điện có hại gì? (Giết cả cá con, sinh vật khác)','Một biện pháp bảo vệ đa dạng sinh học? (Trồng rừng, lập khu bảo tồn…)'])});

them({id:'m2khtn_6_tacdungluc',lop:[6],bai:'Bài 40',ten:'Tác dụng của lực lên quả bóng',
 mota:'Chọn tình huống rồi bấm Chạy: lực đẩy vật đang đứng yên làm vật chuyển động; lực ngược chiều làm vật chuyển động chậm lại; lực theo phương khác làm vật đổi hướng; lực ép làm vật biến dạng. Lực có thể làm thay đổi tốc độ, hướng chuyển động hoặc làm vật biến dạng.',kt:[640,320],hoatHinh:true,
 tham:{k:{min:0,max:3,buoc:1,mac:0,ten:'Tình huống (0–3)'},F:{min:1,max:5,buoc:1,mac:3,ten:'Độ lớn lực',dv:'N'}},
 trangthai:()=>({x:80,y:200,vx:0,vy:0,tg:0,vet:[]}),
 khiDoi:(v,st)=>{Object.assign(st,{x:80,y:200,vx:v.k===1?160:v.k===2?140:0,vy:0,tg:0,vet:[]})},
 buoc:(v,st,dt)=>{st.tg+=dt;if(st.tg<dt*1.5&&st.vx===0&&v.k!==0&&v.k!==3){st.vx=v.k===1?160:140}const tl=st.tg<0.6;const a=v.F*60;
  if(v.k===0&&tl)st.vx+=a*dt;if(v.k===1&&tl)st.vx=Math.max(0,st.vx-a*dt*0.9);if(v.k===2&&tl)st.vy-=a*dt*0.9;
  if(v.k!==3){st.x+=st.vx*dt;st.y+=st.vy*dt;if(st.x>600)st.x=600;if(st.y<40)st.y=40;if(st.vet.length<400)st.vet.push([st.x,st.y])}},
 ve:(v,st,t)=>{let s=T(320,24,['Đẩy quả bóng đang đứng yên','Lực ngược chiều chuyển động','Lực theo phương khác (vuông góc)','Ép quả bóng vào tường'][v.k],{c:15,dam:1});s+=L(20,228,620,228,'#8d6e63',3);
  if(st.vet.length>1)s+=K.gap(st.vet,{m:'#90a4ae',w:1.5,d:1});const tl=st.tg<0.6;
  if(v.k===3){const ep=Math.min(1,st.tg/0.6)*v.F*0.06*(st.tg<1.2?1:Math.max(0,1-(st.tg-1.2)));s+=R(560,60,20,168,'#bcaaa4','#6d4c41',0,1.5)+EL(530-18*ep,200,28*(1-ep),28*(1+ep*0.7),'#ef5350','#b71c1c',1.5);if(st.tg<1.2)s+=MUI(400,200,490-18*ep,200,'#1565c0',3)+T(440,190,'F',{c:14,dam:1,m:'#1565c0'})}
  else{s+=C(st.x,st.y,18,'#ef5350','#b71c1c',1.5);if(tl){const L0=20+v.F*14;if(v.k===0)s+=MUI(st.x-18-L0,st.y,st.x-20,st.y,'#1565c0',3);if(v.k===1)s+=MUI(st.x+18+L0,st.y,st.x+20,st.y,'#1565c0',3);if(v.k===2)s+=MUI(st.x,st.y+18+L0,st.x,st.y+20,'#1565c0',3)}
   const vv=Math.hypot(st.vx,st.vy);if(vv>1)s+=MUI(st.x,st.y,st.x+st.vx*0.25,st.y+st.vy*0.25,'#2e7d32',2)+T(st.x+st.vx*0.25+8,st.y+st.vy*0.25-6,'v',{c:13,dam:1,m:'#2e7d32',a:'start'})}
  s+=T(320,270,'Mũi tên xanh dương: lực tác dụng; mũi tên xanh lá: hướng chuyển động',{c:12,m:'#546e7a'});s+=T(320,300,['→ Vật đứng yên bắt đầu chuyển động (tốc độ tăng)','→ Vật chuyển động chậm dần (tốc độ giảm)','→ Vật đổi hướng chuyển động','→ Quả bóng bị biến dạng (bẹp lại)'][v.k],{c:14,dam:1,m:'#c62828'});return s},
 so:(v,st)=>[['Tốc độ hiện tại',so(Math.hypot(st.vx,st.vy)/40,1)+' (đơn vị mô hình)'],['Lực tác dụng',v.F+' N'],['Kết quả',['Thay đổi tốc độ (tăng)','Thay đổi tốc độ (giảm)','Thay đổi hướng','Biến dạng'][v.k]]],
 gv:G('Lấy được ví dụ để chứng tỏ lực là sự đẩy hoặc sự kéo; nêu được tác dụng của lực: làm thay đổi tốc độ, hướng chuyển động, làm biến dạng vật.',['Lực tác dụng lên quả bóng đứng yên gây ra kết quả gì?','Khi thủ môn bắt bóng, lực làm bóng thế nào?','Cú sút xiên làm bóng thay đổi điều gì?','Một lực có thể gây ra đồng thời nhiều kết quả không?'],['Bước 1: Chạy lần lượt 4 tình huống, HS mô tả kết quả.','Bước 2: Đổi độ lớn lực, so sánh mức độ thay đổi.','Bước 3: Lập bảng: tình huống – kết quả tác dụng lực.','Bước 4: Lấy ví dụ trong thể thao, đời sống.'],['Nén lò xo, lực gây ra kết quả gì? (Biến dạng)','Phanh xe đạp, lực làm xe thế nào? (Giảm tốc độ)'])});

them({id:'m2khtn_6_luccannuoc',lop:[6],bai:'Bài 45',ten:'Lực cản của nước và hình dạng vật',
 mota:'Hai vật cùng khối lượng, một vật hình thuôn, một vật hình dẹt, được thả cùng lúc trong bình nước. Bấm Chạy: vật dẹt chịu lực cản của nước lớn hơn nên rơi chậm hơn. Diện tích mặt cản càng lớn, lực cản của nước càng lớn.',kt:[640,360],hoatHinh:true,
 tham:{m:{min:20,max:200,buoc:10,mac:60,ten:'Khối lượng mỗi vật',dv:'g'},S:{min:2,max:8,buoc:1,mac:5,ten:'Độ dẹt (vật B)'}},
 trangthai:()=>({y1:0,v1:0,y2:0,v2:0,t1:0,t2:0,tg:0}),khiDoi:(v,st)=>Object.assign(st,{y1:0,v1:0,y2:0,v2:0,t1:0,t2:0,tg:0}),
 buoc:(v,st,dt)=>{st.tg+=dt;const g=9.8*0.6,m=v.m/1000,H=0.5,t=st.tg;
  [[0.3,'1'],[0.3*(v.S/2)*(v.S/2),'2']].forEach(([k,n])=>{const vt=Math.sqrt(m*g/k);if(st['y'+n]>=H)return;const x=Math.min(50,g*t/vt);st['v'+n]=vt*Math.tanh(x);st['y'+n]=Math.min(H,vt*vt/g*Math.log(Math.cosh(x)));if(st['y'+n]>=H)st['t'+n]=t})},
 ve:(v,st)=>{let s='';const y0=60,Hp=250;[[130,'A – thuôn',st.y1],[400,'B – dẹt',st.y2]].forEach(([x,n,y],i)=>{s+=R(x-80,y0-10,160,Hp+40,'rgba(144,202,249,.35)','#546e7a',4,2)+T(x,y0-18,n,{c:13,dam:1});const yy=y0+y/0.5*Hp;
   if(i===0)s+=P(`M${x} ${N(yy+24)} Q${x-12} ${N(yy)} ${x} ${N(yy-12)} Q${x+12} ${N(yy)} ${x} ${N(yy+24)} Z`,'#ff8a65','#bf360c',1.5);else s+=R(x-6*v.S,yy-5,12*v.S,12,'#ff8a65','#bf360c',3,1.5);
   const vv=i===0?st.v1:st.v2;if(vv>0.01&&y<0.5)s+=MUI(x+(i?6*v.S+14:22),yy-30,x+(i?6*v.S+14:22),yy-30+Math.min(60,vv*90),'#2e7d32',2)});
  s+=T(560,100,'Lực cản của nước',{c:12,dam:1})+T(560,118,'phụ thuộc hình dạng,',{c:11})+T(560,134,'diện tích mặt cản',{c:11});return s},
 so:(v,st)=>[['Tốc độ A',so(st.v1,2)+' m/s'],['Tốc độ B',so(st.v2,2)+' m/s'],['A chạm đáy sau',st.t1?so(st.t1,2)+' s':'…'],['B chạm đáy sau',st.t2?so(st.t2,2)+' s':'…']],
 gv:G('Nêu được lực cản của nước có tác dụng cản trở chuyển động; lực cản phụ thuộc hình dạng và diện tích mặt cản.',['Vật nào chạm đáy trước? Vì sao?','Tăng độ dẹt của vật B thì thời gian rơi thay đổi thế nào?','Vì sao thân cá, thân tàu ngầm có dạng thuôn?','Khi bơi, người ta làm gì để giảm lực cản?'],['Bước 1: Dự đoán vật nào chạm đáy trước.','Bước 2: Chạy, ghi thời gian chạm đáy của hai vật.','Bước 3: Tăng độ dẹt, lặp lại, nhận xét.','Bước 4: Liên hệ thiết kế tàu thuyền, đồ bơi.'],['Vật dẹt hay thuôn chịu lực cản lớn hơn? (Dẹt)','Tại sao mái chèo có bản rộng? (Tăng lực cản của nước để đẩy thuyền)'])});

them({id:'m2khtn_6_dongcoc',lop:[6],bai:'Bài 46',ten:'Năng lượng đặc trưng cho khả năng tác dụng lực',
 mota:'Quả nặng của búa máy được nâng lên độ cao h rồi thả rơi xuống đầu cọc (bấm Chạy). Quả nặng càng nặng, rơi từ càng cao thì càng có nhiều năng lượng, tác dụng lực làm cọc lún càng sâu.',kt:[640,360],hoatHinh:true,
 tham:{m:{min:1,max:10,buoc:1,mac:4,ten:'Khối lượng quả nặng',dv:'kg'},h:{min:0.2,max:2,buoc:0.1,mac:1,ten:'Độ cao thả',dv:'m'}},
 trangthai:()=>({y:0,v:0,lun:0,xong:false}),khiDoi:(v,st)=>Object.assign(st,{y:0,v:0,lun:0,xong:false}),
 buoc:(v,st,dt)=>{if(st.xong)return;st.v+=9.8*dt;st.y+=st.v*dt;if(st.y>=v.h){st.y=v.h;st.xong=true;st.lun=10*v.m*v.h/800}},
 ve:(v,st)=>{let s='';const px=120,dat=270,sc=90;s+=R(20,dat,600,80,'#d7ccc8','#8d6e63',0,1.5);
  const lun=st.lun*220,coc=dat-70+lun;s+=R(px-14,coc,28,90,'#a1887f','#4e342e',2,1.5);const qy=coc-v.h*sc+st.y*sc;
  s+=L(px-40,20,px-40,dat,'#9e9e9e',3)+L(px+40,20,px+40,dat,'#9e9e9e',3);s+=R(px-30,qy-30-6*Math.sqrt(v.m),60,30+6*Math.sqrt(v.m),'#546e7a','#263238',3,1.5)+T(px,qy-12,v.m+' kg',{c:12,m:'#fff',dam:1});
  s+=L(px+60,coc,px+60,coc-v.h*sc,'#e53935',1.4,'4 3')+T(px+66,coc-v.h*sc/2,'h = '+so(v.h,1)+' m',{a:'start',c:12,m:'#e53935'});
  s+=T(450,80,'Năng lượng của quả nặng',{c:13,dam:1})+R(360,96,180*Math.min(1,v.m*v.h/20),20,'#ffb300','none',3,0)+R(360,96,180,20,'none','#bdbdbd',3,1);
  s+=T(450,190,'(giả sử lực cản của đất lên cọc không đổi)',{c:11,m:'#607d8b'})+T(450,160,st.xong?'Cọc lún thêm: '+so(st.lun*100,1)+' cm':'Quả nặng đang rơi…',{c:15,dam:1,m:st.xong?'#c62828':'#455a64'});return s},
 so:(v,st)=>[['Khối lượng × độ cao',so(v.m*v.h,1)+' kg·m'],['Độ lún của cọc',st.xong?so(st.lun*100,1)+' cm':'…'],['Nhận xét','m hoặc h tăng → cọc lún sâu hơn']],
 gv:G('Lấy được ví dụ chứng tỏ năng lượng đặc trưng cho khả năng tác dụng lực.',['Khi nào quả nặng làm cọc lún sâu hơn?','Nếu quả nặng chỉ đặt nhẹ lên cọc thì cọc có lún nhiều không?','Năng lượng của quả nặng phụ thuộc vào những yếu tố nào?','Kể ví dụ khác cho thấy vật có năng lượng thì tác dụng được lực.'],['Bước 1: Giữ m = 4 kg, đổi h = 0,5 m; 1 m; 2 m, ghi độ lún.','Bước 2: Giữ h = 1 m, đổi m, ghi độ lún.','Bước 3: Nhận xét mối liên hệ.','Bước 4: Kết luận về năng lượng và khả năng tác dụng lực.'],['Tăng gấp đôi độ cao thả thì cọc lún thế nào? (Sâu gấp khoảng đôi)','Năng lượng của vật thể hiện qua khả năng gì? (Tác dụng lực)'])});

PL({id:'m2khtn_6_dangnl',lop:[6],bai:'Bài 47',ten:'Nhận biết các dạng năng lượng',
 mota:'Kéo mỗi ví dụ vào dạng năng lượng chủ yếu của nó: động năng (vật chuyển động), thế năng (vật ở trên cao, vật bị biến dạng đàn hồi), hoá năng (năng lượng dự trữ trong thức ăn, nhiên liệu), nhiệt năng, năng lượng ánh sáng.',cz:11,
 nhom:['Động năng','Thế năng','Hoá năng','Nhiệt năng','NL ánh sáng'],
 muc:[['Ô tô đang chạy',0],['Gió thổi',0],['Nước trên đập cao',1],['Lò xo bị nén',1],['Thức ăn',2],['Xăng, dầu',2],['Nồi nước nóng',3],['Bàn là đang nóng',3],['Ánh sáng Mặt Trời',4],['Đèn LED đang sáng',4]],
 gv:G('Phân loại được năng lượng theo tiêu chí; nhận biết các dạng năng lượng trong đời sống.',['Vật chuyển động có dạng năng lượng gì?','Lò xo bị nén có năng lượng không? Dạng nào?','Vì sao thức ăn được coi là có hoá năng?','Một vật có thể có nhiều dạng năng lượng cùng lúc không?'],['Bước 1: Giới thiệu các dạng năng lượng.','Bước 2: HS xếp ví dụ.','Bước 3: Kiểm tra, thảo luận ví dụ có nhiều dạng năng lượng.','Bước 4: HS tự tìm ví dụ ở nhà, trường.'],['Mũi tên trên cung đang giương có dạng năng lượng gì? (Thế năng đàn hồi)','Củi khô dự trữ năng lượng dạng gì? (Hoá năng)'])});

PL({id:'m2khtn_6_taitao',lop:[6],bai:'Bài 50',ten:'Năng lượng tái tạo và không tái tạo',
 mota:'Kéo mỗi nguồn năng lượng vào nhóm phù hợp. Năng lượng tái tạo được bổ sung liên tục từ tự nhiên (Mặt Trời, gió, nước, sóng, địa nhiệt…); năng lượng không tái tạo (than đá, dầu mỏ, khí tự nhiên) sẽ cạn kiệt.',
 nhom:['Tái tạo','Không tái tạo'],
 muc:[['Năng lượng Mặt Trời',0],['Năng lượng gió',0],['Năng lượng nước (thuỷ điện)',0],['Năng lượng sóng biển',0],['Năng lượng địa nhiệt',0],['Than đá',1],['Dầu mỏ',1],['Khí tự nhiên',1]],
 gv:G('Lấy được ví dụ về nguồn năng lượng tái tạo, không tái tạo; nêu được vì sao cần sử dụng năng lượng tái tạo.',['Vì sao than đá là năng lượng không tái tạo?','Nước ta có thuận lợi gì để phát triển điện Mặt Trời, điện gió?','Năng lượng tái tạo có ưu điểm gì về môi trường?','Nhược điểm của năng lượng Mặt Trời là gì?'],['Bước 1: Kể các nguồn năng lượng gia đình sử dụng.','Bước 2: Xếp nguồn năng lượng.','Bước 3: Kiểm tra, thảo luận ưu – nhược điểm.','Bước 4: Liên hệ nhà máy điện ở địa phương.'],['Gió là năng lượng tái tạo hay không? (Tái tạo)','Dầu mỏ thuộc nhóm nào? (Không tái tạo)'])});

them({id:'m2khtn_6_tietkiem',lop:[6],bai:'Bài 51',ten:'Tiết kiệm điện: đèn sợi đốt và đèn LED',
 mota:'Một đèn sợi đốt 60 W và một đèn LED 9 W cho độ sáng gần như nhau. Kéo số giờ bật mỗi ngày, số đèn; so sánh điện năng tiêu thụ trong 30 ngày (A = P·t) và tiền điện (giá giả định 2 000 đồng/kWh). Dùng đèn LED, tắt đèn khi không dùng giúp tiết kiệm năng lượng.',kt:[640,320],
 tham:{h:{min:1,max:12,buoc:1,mac:5,ten:'Số giờ bật mỗi ngày',dv:'h'},n:{min:1,max:10,buoc:1,mac:4,ten:'Số đèn'}},
 ve:(v)=>{const A1=60*v.h*30*v.n/1000,A2=9*v.h*30*v.n/1000;let s=T(320,24,'Điện năng tiêu thụ trong 30 ngày',{c:15,dam:1});
  const bong=(x,y,led)=>C(x,y,18,led?'#e3f2fd':'#fff59d','#616161',1.5)+R(x-9,y+16,18,14,'#9e9e9e','#616161',2,1)+(led?R(x-8,y-4,16,8,'#fffde7','#90a4ae',2,1):P(`M${x-7} ${y+2} q3.5 -9 7 0 q3.5 9 7 0`,'none','#795548',1.3));
  s+=bong(70,90,0)+T(70,136,'Sợi đốt 60 W',{c:12})+bong(70,200,1)+T(70,246,'LED 9 W',{c:12});
  const sc=440/Math.max(A1,1);s+=R(120,76,A1*sc,30,'#ef6c00','none',4,0)+T(126+A1*sc>540?120+A1*sc-6:126+A1*sc,96,so(A1,1)+' kWh',{a:126+A1*sc>540?'end':'start',c:13,dam:1,m:126+A1*sc>540?'#fff':'#000'});
  s+=R(120,186,A2*sc,30,'#1e88e5','none',4,0)+T(126+A2*sc,206,so(A2,1)+' kWh',{a:'start',c:13,dam:1});
  s+=T(320,290,'Dùng LED tiết kiệm '+so(A1-A2,1)+' kWh ≈ '+ns((A1-A2)*2000)+' đồng mỗi tháng ('+so((1-9/60)*100,0)+'%)',{c:14,dam:1,m:'#2e7d32'});return s},
 so:v=>{const A1=60*v.h*30*v.n/1000,A2=9*v.h*30*v.n/1000;return [['Sợi đốt: A = P·t',so(A1,1)+' kWh'],['LED: A = P·t',so(A2,1)+' kWh'],['Tiền điện sợi đốt',ns(A1*2000)+' đ'],['Tiền điện LED',ns(A2*2000)+' đ']]},
 gv:G('Đề xuất được biện pháp tiết kiệm năng lượng trong các hoạt động hằng ngày.',['Vì sao đèn LED tiết kiệm điện hơn đèn sợi đốt?','Năng lượng hao phí của đèn sợi đốt chủ yếu ở dạng nào?','Giảm số giờ bật đèn ảnh hưởng thế nào đến tiền điện?','Kể thêm ba cách tiết kiệm điện ở gia đình.'],['Bước 1: Nhập số đèn, số giờ của gia đình em.','Bước 2: So sánh điện năng hai loại đèn.','Bước 3: Tính số tiền tiết kiệm trong 1 năm.','Bước 4: Lập bảng cam kết tiết kiệm năng lượng.'],['4 đèn LED 9 W bật 5 h/ngày trong 30 ngày tiêu thụ bao nhiêu kWh? (5,4 kWh)','Một biện pháp tiết kiệm điện? (Tắt thiết bị khi không dùng)'])});

them({id:'m2khtn_6_nganha',lop:[6],bai:'Bài 55',ten:'Hệ Mặt Trời chuyển động trong Ngân Hà',
 mota:'Kéo thời gian (triệu năm) hoặc bấm Chạy. Hệ Mặt Trời nằm ở rìa một nhánh xoắn, cách tâm Ngân Hà khoảng 26 000 năm ánh sáng, chuyển động quanh tâm Ngân Hà với tốc độ khoảng 220 000 m/s, mất khoảng 230 triệu năm mới đi hết một vòng.',kt:[640,360],hoatHinh:true,
 tham:{ty:{min:0,max:230,buoc:5,mac:0,ten:'Thời gian',dv:'triệu năm'}},
 trangthai:()=>({d:0}),buoc:(v,st,dt)=>{st.d=(st.d+dt*20)%230},
 ve:(v,st,t)=>{const ty=(v.ty+st.d)%230;let s=R(0,0,640,360,'#0d1b2a','none',0,0);const cx=250,cy=185;
  for(let a=0;a<2;a++){let d='';for(let i=0;i<=80;i++){const g=i/80*3.6+a*Math.PI,r=12+i*1.9;d+=(i?'L':'M')+N(cx+r*Math.cos(g))+' '+N(cy+r*0.62*Math.sin(g))}s+=P(d,'none','rgba(179,229,252,.55)',10,' stroke-linecap="round"')}
  for(let i=0;i<140;i++){const g=(i*2.39996),r=8+((i*37)%160);s+=C(cx+r*Math.cos(g),cy+r*0.62*Math.sin(g),0.9,'#fff','none',0)}
  s+=EL(cx,cy,26,16,'rgba(255,241,118,.85)','none',0)+T(cx,cy+40,'tâm Ngân Hà',{c:11,m:'#fff59d'});
  const g=-ty/230*2*Math.PI+0.8,rs=110;const sx=cx+rs*Math.cos(g),sy=cy+rs*0.62*Math.sin(g);s+=EL(cx,cy,rs,rs*0.62,'none','rgba(255,255,255,.35)',1)+C(sx,sy,6,'#ffca28','#fff',1.5)+T(sx+10,sy-8,'hệ Mặt Trời',{a:'start',c:12,m:'#ffe082',dam:1});
  s+=L(cx,cy,sx,sy,'#ffe082',1,'4 3');
  s+=T(530,60,'Khoảng cách đến tâm',{c:12,m:'#fff'})+T(530,78,'≈ 26 000 năm ánh sáng',{c:12,m:'#ffe082',dam:1})+T(530,110,'1 năm ánh sáng',{c:12,m:'#fff'})+T(530,128,'≈ 9 461 tỉ km',{c:12,m:'#ffe082',dam:1})+T(530,170,'Đã đi được',{c:12,m:'#fff'})+T(530,190,so(ty/230*360,0)+'° (' +so(ty/230*100,0)+'% vòng)',{c:13,m:'#80deea',dam:1});
  return s},
 so:(v,st)=>{const ty=(v.ty+st.d)%230;return [['Thời gian',so(ty,0)+' triệu năm'],['Góc quay quanh tâm',so(ty/230*360,0)+'°'],['Một vòng','≈ 230 triệu năm']]},
 gv:G('Mô tả được Ngân Hà và vị trí của hệ Mặt Trời trong Ngân Hà; sử dụng đơn vị năm ánh sáng.',['Hệ Mặt Trời nằm ở đâu trong Ngân Hà?','Năm ánh sáng là đơn vị đo gì?','Mất bao lâu hệ Mặt Trời đi hết một vòng quanh tâm Ngân Hà?','Vì sao từ Trái Đất ta thấy Ngân Hà như một dải sáng?'],['Bước 1: Giới thiệu hình dạng xoắn ốc của Ngân Hà.','Bước 2: Kéo thời gian, theo dõi vị trí hệ Mặt Trời.','Bước 3: Đổi 26 000 năm ánh sáng ra km (gần đúng).','Bước 4: Liên hệ quan sát dải Ngân Hà vào đêm không trăng.'],['Năm ánh sáng là đơn vị đo thời gian hay khoảng cách? (Khoảng cách)','Hệ Mặt Trời cách tâm Ngân Hà bao xa? (khoảng 26 000 năm ánh sáng)'])});
/* =================== KHTN 7 =================== */
SX({id:'m2khtn_7_phuongphap',lop:[7],bai:'Bài 1',ten:'Các bước của phương pháp tìm hiểu tự nhiên',
 mota:'Bấm các bước theo đúng trình tự của phương pháp tìm hiểu tự nhiên. Ví dụ vấn đề: “Hạt đậu nảy mầm cần điều kiện gì?” (vì sao hạt để trong tủ lạnh không nảy mầm).',
 de:'Sắp xếp các bước tìm hiểu tự nhiên (ví dụ: sự nảy mầm của hạt đậu)',
 ds:['Đề xuất vấn đề: hạt đậu nảy mầm cần điều kiện gì?','Đưa ra dự đoán: hạt cần nhiệt độ thích hợp để nảy mầm','Lập kế hoạch kiểm tra dự đoán: gieo hạt ở 2 nơi nhiệt độ khác nhau','Thực hiện kế hoạch: theo dõi, ghi số hạt nảy mầm mỗi ngày','Viết báo cáo, thảo luận và trình bày kết quả'],
 nn:['Đề xuất vấn đề','Đưa ra dự đoán','Lập kế hoạch kiểm tra','Thực hiện kế hoạch','Viết báo cáo, trình bày'],kl:'Vấn đề → dự đoán → kế hoạch → thực hiện → báo cáo.',
 gv:G('Trình bày và vận dụng được một số phương pháp, kĩ năng trong học tập môn KHTN (phương pháp tìm hiểu tự nhiên).',['Vì sao phải đưa ra dự đoán trước khi làm thí nghiệm?','Kế hoạch kiểm tra cần những gì (dụng cụ, cách làm, cách ghi kết quả)?','Nếu kết quả không đúng dự đoán thì làm gì?','Báo cáo cần có những phần nào?'],['Bước 1: Nêu tình huống hạt đậu trong tủ lạnh.','Bước 2: HS sắp xếp các bước.','Bước 3: Từng nhóm xây dựng kế hoạch cụ thể.','Bước 4: Trình bày, góp ý kế hoạch.'],['Bước đầu tiên của phương pháp tìm hiểu tự nhiên? (Đề xuất vấn đề cần tìm hiểu)','Nếu dự đoán sai, cần làm gì? (Đưa ra dự đoán mới và kiểm tra lại)'])});

const NT20=[['H','Hydrogen',0,1],['He','Helium',2,4],['Li','Lithium',4,7],['Be','Beryllium',5,9],['B','Boron',6,11],['C','Carbon',6,12],['N','Nitrogen',7,14],['O','Oxygen',8,16],['F','Fluorine',10,19],['Ne','Neon',10,20],['Na','Sodium',12,23],['Mg','Magnesium',12,24],['Al','Aluminium',14,27],['Si','Silicon',14,28],['P','Phosphorus',16,31],['S','Sulfur',16,32],['Cl','Chlorine',18,35.5],['Ar','Argon',22,40],['K','Potassium',20,39],['Ca','Calcium',20,40]];
const loaiNT=z=>[2,10,18].includes(z)?2:[1,5,6,7,8,9,14,15,16,17].includes(z)?1:0;/* 0 kim loại, 1 phi kim, 2 khí hiếm (B: phi kim; Si: phi kim theo SGK phổ thông) */
const lopE=z=>{const r=[];let c=z;[2,8,8,2].forEach(m=>{if(c>0){r.push(Math.min(m,c));c-=Math.min(m,c)}});return r};
them({id:'m2khtn_7_nguyento',lop:[7],bai:'Bài 3',ten:'Số proton quyết định nguyên tố hoá học',
 mota:'Kéo số proton và số neutron. Đổi số proton thì nguyên tố thay đổi; đổi số neutron thì vẫn là nguyên tố đó (chỉ khối lượng nguyên tử thay đổi). Nguyên tố hoá học là tập hợp những nguyên tử cùng loại, có cùng số proton trong hạt nhân.',kt:[640,330],
 tham:{p:{min:1,max:20,buoc:1,mac:6,ten:'Số proton',dv:''},n:{min:0,max:24,buoc:1,mac:6,ten:'Số neutron',dv:''}},
 ve:(v)=>{const e=NT20[v.p-1];let s='';const cx=180,cy=170;const L=lopE(v.p);
  L.forEach((k,i)=>{const r=48+i*30;s+=C(cx,cy,r,'none','#90a4ae',1.2);for(let j=0;j<k;j++){const a=j/k*2*Math.PI-Math.PI/2;s+=C(cx+r*Math.cos(a),cy+r*Math.sin(a),4.5,'#1e88e5','#0d47a1',1)}});
  const tot=v.p+v.n;let pc=0,nc=0;for(let i=0;i<tot;i++){const a=i*2.39996,r=4.2*Math.sqrt(i);const pr=(i%2===0&&pc<v.p)||nc>=v.n;if(pr)pc++;else nc++;s+=C(cx+r*Math.cos(a),cy+r*Math.sin(a),5,pr?'#e53935':'#9e9e9e','#fff',0.8)}
  s+=R(400,50,200,200,'#fff8e1','#f9a825',12,2)+T(420,78,String(v.p),{a:'start',c:16,dam:1})+T(500,170,e[0],{c:72,dam:1,m:'#bf360c'})+T(500,215,e[1],{c:18,dam:1})+T(500,238,'Khối lượng ≈ '+so(v.p+v.n,0)+' amu',{c:13});
  s+=C(405,285,6,'#e53935','#fff',0.8)+T(416,290,'proton',{a:'start',c:12})+C(480,285,6,'#9e9e9e','#fff',0.8)+T(491,290,'neutron',{a:'start',c:12})+C(565,285,4.5,'#1e88e5','#0d47a1',1)+T(574,290,'electron',{a:'start',c:12});
  s+=T(500,316,v.n===e[2]?'Đây là dạng nguyên tử phổ biến nhất của '+e[1]:'Vẫn là '+e[1]+' (khác số neutron)',{c:12,m:'#455a64'});return s},
 so:v=>{const e=NT20[v.p-1];return [['Nguyên tố',e[1]+' ('+e[0]+')'],['Số hiệu nguyên tử Z',String(v.p)],['Số electron',String(v.p)],['Khối lượng nguyên tử ≈ p + n',so(v.p+v.n,0)+' amu']]},
 gv:G('Phát biểu được khái niệm nguyên tố hoá học, viết được kí hiệu nguyên tố hoá học của 20 nguyên tố đầu tiên.',['Đại lượng nào quyết định nguyên tử thuộc nguyên tố nào?','Thêm 1 neutron vào nguyên tử carbon, nó có còn là carbon không?','Vì sao khối lượng nguyên tử ≈ số proton + số neutron?','Kí hiệu hoá học được viết như thế nào?'],['Bước 1: Đặt p = 6, đọc tên nguyên tố.','Bước 2: Giữ p, đổi n – nhận xét tên nguyên tố.','Bước 3: Giữ n, đổi p – nhận xét.','Bước 4: Luyện nhớ kí hiệu 20 nguyên tố đầu.'],['Nguyên tử có 11 proton là nguyên tố gì? (Sodium, Na)','Kí hiệu của calcium? (Ca)'])});

them({id:'m2khtn_7_bangtuanhoan',lop:[7],bai:'Bài 4',ten:'Ô nguyên tố, chu kì, nhóm trong bảng tuần hoàn',
 mota:'Kéo số hiệu nguyên tử Z (1–20). Ô nguyên tố được làm nổi bật; số lớp electron bằng số thứ tự chu kì; với nhóm A, số electron lớp ngoài cùng bằng số thứ tự nhóm. Màu cho biết kim loại, phi kim hay khí hiếm.',kt:[640,360],
 tham:{z:{min:1,max:20,buoc:1,mac:11,ten:'Số hiệu Z',dv:''}},
 ve:(v)=>{let s='';const G=['IA','IIA','IIIA','IVA','VA','VIA','VIIA','VIIIA'],mau=['#bbdefb','#fff59d','#f8bbd0'],w=66,h=50,x0=50,y0=50;
  G.forEach((g,i)=>{s+=T(x0+i*w+w/2,y0-10,g,{c:12,dam:1})});[1,2,3,4].forEach(r=>{s+=T(x0-16,y0+(r-1)*h+h/2+5,String(r),{c:13,dam:1})});s+=T(x0-16,y0-10,'CK',{c:11});
  const vt=z=>{if(z===1)return [0,0];if(z===2)return [7,0];const L=lopE(z);const r=L.length-1;const e=L[L.length-1];if(z<=18)return [e===8?7:e-1,r];return [e-1,3]};
  for(let z=1;z<=20;z++){const [c,r]=vt(z),e=NT20[z-1],x=x0+c*w,y=y0+r*h,on=z===v.z;s+=R(x+2,y+2,w-4,h-4,mau[loaiNT(z)],on?'#d32f2f':'#90a4ae',4,on?3:1)+T(x+8,y+16,String(z),{a:'start',c:10})+T(x+w/2,y+36,e[0],{c:17,dam:1})}
  const e=NT20[v.z-1],L=lopE(v.z),[c,r]=vt(v.z);s+=R(50,262,540,86,'#fafafa','#cfd8dc',8,1);
  s+=T(60,285,e[1]+' ('+e[0]+'), Z = '+v.z+': cấu hình lớp electron '+L.join(', '),{a:'start',c:14,dam:1});
  s+=T(60,308,'→ '+L.length+' lớp electron ⇒ chu kì '+(r+1),{a:'start',c:13,m:'#1565c0'})+T(60,330,'→ '+L[L.length-1]+' electron lớp ngoài cùng ⇒ nhóm '+G[c]+'   ('+['kim loại','phi kim','khí hiếm'][loaiNT(v.z)]+')',{a:'start',c:13,m:'#1565c0'});
  [['Kim loại',0],['Phi kim',1],['Khí hiếm',2]].forEach((q,i)=>{s+=R(380+i*80,8,12,12,mau[i],'#90a4ae',2,1)+T(396+i*80,18,q[0],{a:'start',c:11})});
  return s},
 so:v=>{const L=lopE(v.z);return [['Nguyên tố',NT20[v.z-1][1]],['Chu kì',String(L.length)],['Electron lớp ngoài',String(L[L.length-1])],['Loại',['Kim loại','Phi kim','Khí hiếm'][loaiNT(v.z)]]]},
 gv:G('Mô tả được cấu tạo bảng tuần hoàn (ô, chu kì, nhóm); chỉ ra được các vùng kim loại, phi kim, khí hiếm.',['Số thứ tự chu kì cho biết điều gì về nguyên tử?','Các nguyên tố cùng nhóm A có điểm gì giống nhau?','Kim loại thường nằm ở vị trí nào trong bảng?','Vì sao helium xếp ở nhóm VIIIA dù chỉ có 2 electron?'],['Bước 1: Giới thiệu ô nguyên tố.','Bước 2: Kéo Z từ 1 đến 20, ghi chu kì và nhóm.','Bước 3: Rút ra quy luật về số lớp electron và electron lớp ngoài cùng.','Bước 4: Xác định vùng kim loại – phi kim – khí hiếm.'],['Nguyên tố Z = 12 thuộc chu kì mấy, nhóm mấy? (Chu kì 3, nhóm IIA)','Chlorine là kim loại hay phi kim? (Phi kim)'])});

const PT7=[['H₂',[['H',2]],'Hydrogen'],['O₂',[['O',2]],'Oxygen'],['Cl₂',[['Cl',2]],'Chlorine'],['H₂O',[['H',2],['O',1]],'Nước'],['CO₂',[['C',1],['O',2]],'Carbon dioxide'],['NH₃',[['N',1],['H',3]],'Ammonia'],['CH₄',[['C',1],['H',4]],'Methane'],['O₃',[['O',3]],'Ozone']];
const KLNT={H:1,C:12,N:14,O:16,Cl:35.5,Na:23,S:32,Fe:56,Cu:64,Ca:40,Mg:24,Al:27,K:39,Zn:65,P:31,Ba:137,Ag:108};
const MAUNT={H:'#eceff1',C:'#424242',N:'#1e88e5',O:'#e53935',Cl:'#7cb342'};
them({id:'m2khtn_7_phantu',lop:[7],bai:'Bài 5',ten:'Phân tử, đơn chất, hợp chất và khối lượng phân tử',
 mota:'Chọn phân tử. Đơn chất được tạo nên từ một nguyên tố, hợp chất từ hai nguyên tố trở lên. Khối lượng phân tử bằng tổng khối lượng các nguyên tử trong phân tử (đơn vị amu).',kt:[640,320],
 tham:{k:{min:0,max:7,buoc:1,mac:3,ten:'Phân tử (0–7)'}},
 ve:(v)=>{const m=PT7[v.k];let s=T(320,28,m[2]+' – '+m[0],{c:18,dam:1});const at=[];m[1].forEach(([e,n])=>{for(let i=0;i<n;i++)at.push(e)});
  const cx=200,cy=150;const tam=at.length>2&&m[1].length>1?m[1].find(x=>x[1]===1)[0]:null;
  let pos=[];if(tam){const ng=at.filter((x,i)=>!(x===tam&&at.indexOf(tam)===i));pos.push([tam,cx,cy]);ng.forEach((e,i)=>{const a=(ng.length===2?[200,340]:ng.length===3?[90,210,330]:[45,135,225,315])[i]*Math.PI/180;pos.push([e,cx+62*Math.cos(a),cy+62*Math.sin(a)])})}
  else at.forEach((e,i)=>pos.push([e,cx+(i-(at.length-1)/2)*58,cy]));
  if(tam)pos.slice(1).forEach(p=>{s+=L(cx,cy,p[1],p[2],'#9e9e9e',6)});else for(let i=1;i<pos.length;i++)s+=L(pos[i-1][1],pos[i-1][2],pos[i][1],pos[i][2],'#9e9e9e',6);
  pos.forEach(([e,x,y])=>{const r=e==='H'?20:e==='Cl'?32:28;s+=C(x,y,r,MAUNT[e],'#37474f',1.5)+T(x,y+6,e,{c:16,dam:1,m:e==='C'?'#fff':'#000'})});
  const KL=m[1].reduce((a,[e,n])=>a+KLNT[e]*n,0);s+=R(380,70,240,170,'#f5f9ff','#90a4ae',10,1.2)+T(500,98,m[1].length===1?'ĐƠN CHẤT':'HỢP CHẤT',{c:16,dam:1,m:m[1].length===1?'#1565c0':'#c62828'});
  s+=T(500,122,m[1].length===1?'(một nguyên tố)':'('+m[1].length+' nguyên tố)',{c:12});s+=T(500,156,'Khối lượng phân tử:',{c:13})+T(500,182,m[1].map(([e,n])=>(n>1?n+' × ':'')+so(KLNT[e],1)).join(' + '),{c:14})+T(500,212,'= '+so(KL,1)+' amu',{c:18,dam:1,m:'#2e7d32'});
  return s},
 so:v=>{const m=PT7[v.k];return [['Công thức',m[0]],['Loại chất',m[1].length===1?'Đơn chất':'Hợp chất'],['Số nguyên tử',String(m[1].reduce((a,x)=>a+x[1],0))],['KLPT',so(m[1].reduce((a,[e,n])=>a+KLNT[e]*n,0),1)+' amu']]},
 gv:G('Nêu được khái niệm phân tử, đơn chất, hợp chất; tính được khối lượng phân tử theo đơn vị amu.',['Phân tử oxygen và phân tử ozone giống và khác nhau thế nào?','Vì sao nước là hợp chất?','Tính khối lượng phân tử carbon dioxide.','Đơn chất có thể có nhiều hơn một nguyên tử trong phân tử không?'],['Bước 1: Quan sát mô hình từng phân tử.','Bước 2: Phân loại đơn chất – hợp chất.','Bước 3: Tính khối lượng phân tử, đối chiếu kết quả.','Bước 4: Luyện tập với các chất khác.'],['Khối lượng phân tử của NH₃? (17 amu)','CH₄ là đơn chất hay hợp chất? (Hợp chất)'])});

them({id:'m2khtn_7_lkion',lop:[7],bai:'Bài 6',ten:'Liên kết ion: sự cho – nhận electron',
 mota:'Chọn cặp nguyên tử rồi bấm Chạy. Nguyên tử kim loại nhường electron lớp ngoài cùng cho nguyên tử phi kim, tạo thành ion dương và ion âm có lớp vỏ bền như khí hiếm; hai ion trái dấu hút nhau tạo liên kết ion.',kt:[640,320],hoatHinh:true,
 tham:{k:{min:0,max:1,buoc:1,mac:0,ten:'Cặp (0: Na–Cl, 1: Mg–O)'}},
 trangthai:()=>({x:0}),khiDoi:(v,st)=>{st.x=0},buoc:(v,st,dt)=>{st.x=Math.min(1,st.x+dt*0.4)},
 ve:(v,st)=>{const D=[['Na',11,'Cl',17,1,'Sodium chloride (NaCl)'],['Mg',12,'O',8,2,'Magnesium oxide (MgO)']][v.k];let s=T(320,24,D[5],{c:16,dam:1});const x=st.x;
  const ve1=(cx,z,mat,lbl,mau)=>{const Lp=lopE(z);let t='';Lp.forEach((k,i)=>{const r=26+i*22;const kk=i===Lp.length-1?k+mat:k;if(kk>0)t+=C(cx,160,r,'none','#b0bec5',1.2);for(let j=0;j<kk;j++){const a=j/kk*2*Math.PI;t+=C(cx+r*Math.cos(a),160+r*Math.sin(a),4,j>=k?'#ff9800':'#1e88e5','none',0)}});return t+C(cx,160,14,mau,'#fff',1)+T(cx,165,lbl,{c:13,dam:1,m:'#fff'})};
  const xa=200-40*x,xb=440+40*x*0;const chuyen=x>0.5;
  s+=ve1(170,D[1],chuyen?-D[4]:0,D[0],'#e53935')+ve1(460,D[3],chuyen?D[4]:0,D[2],'#1e88e5');
  if(!chuyen)for(let j=0;j<D[4];j++){const t2=Math.min(1,x*2),sx=170+70*Math.cos(j*Math.PI),sy=160+70*Math.sin(j*Math.PI)*0,tx=460-70,ty=160+(j?18:-18);s+=C(sx+(tx-sx)*t2,sy+(ty-sy)*t2+(j?10:-10)*Math.sin(t2*Math.PI),5,'#ff9800','#e65100',1)}
  if(chuyen){s+=T(170,270,D[0]+(D[4]>1?'²⁺':'⁺')+' (ion dương)',{c:15,dam:1,m:'#c62828'})+T(460,270,D[2]+(D[4]>1?'²⁻':'⁻')+' (ion âm)',{c:15,dam:1,m:'#1565c0'});if(x>0.8)s+=MUI(250,215,370,215,'#6a1b9a',2)+MUI(380,225,260,225,'#6a1b9a',2)+T(315,245,'hút nhau',{c:12,m:'#6a1b9a'})}
  else s+=T(320,270,'Nguyên tử '+D[0]+' nhường '+D[4]+' electron cho nguyên tử '+D[2],{c:14,m:'#e65100'});
  return s},
 so:(v,st)=>{const D=[['Na','Cl',1],['Mg','O',2]][v.k];return [['Electron chuyển',String(D[2])],['Ion tạo thành',st.x>0.5?D[0]+(D[2]>1?'²⁺':'⁺')+' và '+D[1]+(D[2]>1?'²⁻':'⁻'):'đang nhường…'],['Loại liên kết','Liên kết ion']]},
 gv:G('Nêu được mô hình sắp xếp electron trong vỏ nguyên tử khí hiếm; trình bày được sự hình thành liên kết ion.',['Vì sao nguyên tử sodium dễ nhường 1 electron?','Sau khi nhận electron, ion chloride có lớp vỏ giống khí hiếm nào?','Lực nào giữ các ion trong tinh thể muối ăn?','Mg nhường mấy electron? Vì sao?'],['Bước 1: Vẽ cấu hình electron Na, Cl, so sánh với Ne, Ar.','Bước 2: Chạy mô phỏng NaCl, mô tả sự chuyển electron.','Bước 3: Chạy MgO, so sánh số electron chuyển.','Bước 4: Kết luận về liên kết ion.'],['Ion Na⁺ có bao nhiêu electron? (10)','Liên kết trong NaCl là loại liên kết gì? (Liên kết ion)'])});

them({id:'m2khtn_7_lkcht',lop:[7],bai:'Bài 6',ten:'Liên kết cộng hoá trị: dùng chung electron',
 mota:'Chọn phân tử. Các nguyên tử phi kim góp chung electron lớp ngoài cùng tạo thành các cặp electron dùng chung (vùng màu vàng), nhờ đó mỗi nguyên tử đạt lớp vỏ bền như khí hiếm.',kt:[640,320],
 tham:{k:{min:0,max:3,buoc:1,mac:2,ten:'Phân tử (0–3)'}},
 ve:(v)=>{const D=[['H₂','Hydrogen',[['H',160],['H',300]],[[0,1,1]]],['Cl₂','Chlorine',[['Cl',150],['Cl',330]],[[0,1,1]]],['H₂O','Nước',[['H',110],['O',260],['H',410]],[[0,1,1],[1,2,1]]],['O₂','Oxygen',[['O',160],['O',330]],[[0,1,2]]]][v.k];
  let s=T(320,26,D[1]+' – '+D[0],{c:17,dam:1});const ra={H:44,O:62,Cl:72},ngoai={H:1,O:6,Cl:7};
  D[3].forEach(([a,b])=>{const xa=D[2][a][1],xb=D[2][b][1];s+=EL((xa+xb)/2,160,26,40,'rgba(255,235,59,.55)','none',0)});
  D[2].forEach(([e,x],i)=>{s+=C(x,160,ra[e],'none','#90a4ae',1.4)+C(x,160,16,MAUNT[e]==='#eceff1'?'#90a4ae':MAUNT[e],'#fff',1)+T(x,165,e,{c:13,dam:1,m:'#fff'});
   const lk=D[3].filter(q=>q[0]===i||q[1]===i);const dung=lk.map(q=>({doi:q[0]===i?1:-1,n:q[2]}));let k=0;dung.forEach(q=>{for(let j=0;j<q.n;j++){s+=C(x+q.doi*(ra[e]-6),160+(j-(q.n-1)/2)*14,4.5,'#ff9800','#e65100',1);k++}});
   const con=ngoai[e]-k;const gocs=[];for(let j=0;j<con;j++){const a=(e==='H'?0:(-70+j*(320/Math.max(1,con))))*Math.PI/180;gocs.push(a)}
   const huong=dung.length===2?0:dung[0].doi;gocs.forEach(a=>{const an=a+(huong===1?Math.PI:huong===-1?0:Math.PI/2);s+=C(x+ra[e]*Math.cos(an),160+ra[e]*Math.sin(an),4.5,'#1e88e5','none',0)})});
  s+=T(320,272,D[3].map(q=>D[2][q[0]][0]+(q[2]===2?' = ':' – ')+D[2][q[1]][0]).join(',  ')+'   ('+D[3].reduce((a,q)=>a+q[2],0)+' cặp electron dùng chung)',{c:15,dam:1,m:'#6a1b9a'});
  s+=C(220,300,4.5,'#ff9800','#e65100',1)+T(230,304,'electron dùng chung',{a:'start',c:11})+C(380,300,4.5,'#1e88e5','none',0)+T(390,304,'electron lớp ngoài khác',{a:'start',c:11});return s},
 so:v=>{const D=[['H₂',1,'2 (như He)'],['Cl₂',1,'8 (như Ar)'],['H₂O',2,'H: 2, O: 8'],['O₂',2,'8 (như Ne)']][v.k];return [['Phân tử',D[0]],['Số cặp e dùng chung',String(D[1])],['Lớp ngoài sau liên kết',D[2]],['Loại liên kết','Cộng hoá trị']]},
 gv:G('Nêu được sự hình thành liên kết cộng hoá trị theo nguyên tắc dùng chung electron (H₂, Cl₂, H₂O, O₂…).',['Vì sao hai nguyên tử phi kim không cho – nhận electron mà dùng chung?','Trong phân tử nước, oxygen dùng chung bao nhiêu cặp electron?','Phân tử O₂ có mấy cặp electron dùng chung?','So sánh liên kết ion và liên kết cộng hoá trị.'],['Bước 1: Nhắc cấu hình electron H, O, Cl.','Bước 2: Lần lượt quan sát H₂, Cl₂, H₂O, O₂.','Bước 3: Đếm electron lớp ngoài mỗi nguyên tử sau liên kết.','Bước 4: Lập bảng so sánh hai loại liên kết.'],['Phân tử H₂ có mấy cặp electron dùng chung? (1)','Liên kết trong phân tử nước là loại gì? (Cộng hoá trị)'])});

const HC7=[['H₂O',[['H',2],['O',1]]],['CO₂',[['C',1],['O',2]]],['SO₂',[['S',1],['O',2]]],['NH₃',[['N',1],['H',3]]],['CH₄',[['C',1],['H',4]]],['Fe₂O₃',[['Fe',2],['O',3]]],['CuO',[['Cu',1],['O',1]]],['CaCO₃',[['Ca',1],['C',1],['O',3]]]];
them({id:'m2khtn_7_phantram',lop:[7],bai:'Bài 7',ten:'Phần trăm khối lượng nguyên tố trong hợp chất',
 mota:'Chọn hợp chất. Phần trăm khối lượng của nguyên tố = (khối lượng nguyên tử × số nguyên tử) : khối lượng phân tử × 100%. Biểu đồ tròn cho thấy phần đóng góp của từng nguyên tố.',kt:[640,300],
 tham:{k:{min:0,max:7,buoc:1,mac:5,ten:'Hợp chất (0–7)'}},
 ve:(v)=>{const h=HC7[v.k],M=h[1].reduce((a,[e,n])=>a+KLNT[e]*n,0);let s=T(320,28,h[0]+'   (khối lượng phân tử = '+so(M,1)+' amu)',{c:16,dam:1});
  s+=TRON(150,160,100,h[1].map(([e,n],i)=>[e,KLNT[e]*n,MAU[i]]));
  h[1].forEach(([e,n],i)=>{const y=86+i*62;s+=R(290,y-18,18,18,MAU[i],'none',3,0)+T(316,y-4,e+': '+(n>1?n+' × ':'')+so(KLNT[e],1)+' = '+so(KLNT[e]*n,1)+' amu',{a:'start',c:14})+T(316,y+20,'%'+e+' = '+so(KLNT[e]*n,1)+' : '+so(M,1)+' × 100% ≈ '+so(KLNT[e]*n/M*100,2)+'%',{a:'start',c:14,dam:1,m:MAU[i]})});
  return s},
 so:v=>{const h=HC7[v.k],M=h[1].reduce((a,[e,n])=>a+KLNT[e]*n,0);return h[1].map(([e,n])=>['%'+e,'≈ '+so(KLNT[e]*n/M*100,2)+'%']).concat([['Tổng','100%']])},
 gv:G('Tính được phần trăm (%) nguyên tố trong hợp chất khi biết công thức hoá học.',['Muốn tính % khối lượng nguyên tố cần biết những gì?','Vì sao tổng phần trăm các nguyên tố bằng 100%?','Trong Fe₂O₃, nguyên tố nào chiếm phần lớn khối lượng?','Ứng dụng: chọn quặng sắt nào giàu sắt hơn?'],['Bước 1: Nhắc lại cách tính khối lượng phân tử.','Bước 2: Chọn H₂O, tính % H, % O cùng HS.','Bước 3: HS tự tính với Fe₂O₃, CaCO₃ rồi đối chiếu.','Bước 4: Vận dụng so sánh hàm lượng nguyên tố.'],['% khối lượng O trong H₂O? (≈ 88,89%)','% Fe trong Fe₂O₃? (70%)'])});

them({id:'m2khtn_7_namcham',lop:[7],bai:'Bài 18',ten:'Tương tác giữa hai nam châm',
 mota:'Kéo nam châm B lại gần nam châm A; bấm “Đổi đầu B” để quay ngược nam châm B. Hai cực cùng tên đặt gần nhau thì đẩy nhau, khác tên thì hút nhau; càng gần, lực tương tác càng mạnh.',kt:[640,260],
 tham:{},trangthai:()=>({x:430,dao:false}),
 ve:(v,st)=>{let s='';const y=120;const nc=(x,trai,phai,nhan)=>R(x-70,y-20,70,40,trai==='N'?'#e53935':'#1e88e5','#263238',2,1.5)+R(x,y-20,70,40,phai==='N'?'#e53935':'#1e88e5','#263238',2,1.5)+T(x-35,y+6,trai,{c:18,dam:1,m:'#fff'})+T(x+35,y+6,phai,{c:18,dam:1,m:'#fff'})+T(x,y-30,nhan,{c:13,dam:1});
  s+=nc(150,'S','N','A');const bt=st.dao?'S':'N',bp=st.dao?'N':'S';s+=nc(st.x,bt,bp,'B');
  const d=Math.max(10,st.x-70-220),F=10+70*Math.exp(-d/80),hut=bt!=='N';
  if(hut){s+=MUI(st.x-80,y+40,st.x-80-F,y+40,'#6a1b9a',2.5)+MUI(230,y+40,230+F,y+40,'#6a1b9a',2.5)}else{s+=MUI(st.x-80,y+40,st.x-60+F,y+40,'#c62828',2.5)+MUI(230,y+40,210-F,y+40,'#c62828',2.5)}
  s+=T(320,220,(hut?'Hai cực khác tên (N – S) đặt gần nhau: HÚT nhau':'Hai cực cùng tên (N – N) đặt gần nhau: ĐẨY nhau'),{c:15,dam:1,m:hut?'#6a1b9a':'#c62828'});
  s+=T(320,244,'Khoảng cách hai đầu gần nhau: '+so(d/20,1)+' cm',{c:12,m:'#546e7a'});return s},
 diem:[{id:'B',vitri:(v,st)=>[st.x,120],keo:(v,st,x)=>{st.x=kep(x,300,560)}}],
 nut:[{ten:'Đổi đầu B',lam:(v,st)=>{st.dao=!st.dao}}],
 so:(v,st)=>{const d=Math.max(10,st.x-290);const hut=st.dao;return [['Cặp cực đối diện','N (của A) – '+(st.dao?'S':'N')+' (của B)'],['Tương tác',hut?'Hút':'Đẩy'],['Độ mạnh (tương đối)',so((10+70*Math.exp(-Math.max(10,st.x-290)/80))/80*100,0)+'%']]},
 gv:G('Mô tả được sự định hướng và tương tác giữa các cực của nam châm.',['Hai cực cùng tên đặt gần nhau thì thế nào?','Khi kéo nam châm B ra xa, lực tương tác thay đổi ra sao?','Làm thế nào để xác định tên cực của một nam châm chưa ghi?','Ứng dụng tương tác nam châm trong đời sống?'],['Bước 1: Dự đoán khi đưa cực N của B lại gần cực N của A.','Bước 2: Kéo B lại gần, quan sát mũi tên lực.','Bước 3: Đổi đầu B, lặp lại.','Bước 4: Rút ra quy tắc tương tác giữa hai cực.'],['Cực N và cực S đặt gần nhau thì? (Hút nhau)','Hai cực S đặt gần nhau thì? (Đẩy nhau)'])});

PL({id:'m2khtn_7_traodoichat',lop:[7],bai:'Bài 21',ten:'Trao đổi chất giữa sinh vật và môi trường',
 mota:'Kéo mỗi chất vào nhóm “Lấy vào từ môi trường” hoặc “Thải ra môi trường” (ở người và ở cây xanh). Trao đổi chất là quá trình cơ thể lấy các chất từ môi trường, biến đổi chúng và thải chất thải ra môi trường.',
 nhom:['Lấy vào từ môi trường','Thải ra môi trường'],
 muc:[['Người: thức ăn',0],['Người: nước uống',0],['Người: khí oxygen',0],['Cây: khí carbon dioxide (quang hợp)',0],['Cây: nước, muối khoáng',0],['Người: khí carbon dioxide',1],['Người: nước tiểu, mồ hôi',1],['Người: phân',1],['Cây: khí oxygen (quang hợp)',1],['Cây: hơi nước',1]],
 gv:G('Phát biểu được khái niệm trao đổi chất và chuyển hoá năng lượng; nêu được vai trò của trao đổi chất.',['Cơ thể người lấy những chất gì từ môi trường?','Cây xanh thải ra những chất gì?','Nếu trao đổi chất ngừng lại thì điều gì xảy ra?','Trao đổi chất gắn liền với chuyển hoá năng lượng như thế nào?'],['Bước 1: Quan sát sơ đồ trao đổi chất ở người, cây.','Bước 2: HS xếp các chất vào hai nhóm.','Bước 3: Kiểm tra, thảo luận.','Bước 4: Phát biểu khái niệm trao đổi chất.'],['Khi hô hấp người thải ra khí gì? (Carbon dioxide)','Cây lấy khí gì để quang hợp? (Carbon dioxide)'])});

them({id:'m2khtn_7_quanghop',lop:[7],bai:'Bài 22',ten:'Quang hợp ở lá cây: nguyên liệu và sản phẩm',
 mota:'Kéo cường độ ánh sáng rồi bấm Chạy: nước (từ rễ qua mạch gỗ) và carbon dioxide (qua khí khổng) đi vào lá; nhờ ánh sáng và diệp lục, lá tạo ra glucose và giải phóng oxygen. Nước + Carbon dioxide → (ánh sáng, diệp lục) → Glucose + Oxygen.',kt:[640,340],hoatHinh:true,
 tham:{a:{min:0,max:100,buoc:5,mac:70,ten:'Ánh sáng',dv:'%'}},
 trangthai:()=>({g:0,o:0}),khiDoi:(v,st)=>{},buoc:(v,st,dt)=>{const r=v.a/100;st.g+=r*dt*2;st.o+=r*dt*12},
 ve:(v,st,t)=>{let s='';const r=v.a/100;s+=C(70,60,30,'rgba(255,235,59,'+(0.25+0.75*r)+')','#f9a825',2)+T(70,110,'Mặt Trời',{c:12});
  for(let i=0;i<5;i++){const a=(20+i*12)*Math.PI/180;if(r>0)s+=MUI(100+20*Math.cos(a),70+20*Math.sin(a),210+60*Math.cos(a)*0.4,150+i*12,'rgba(249,168,37,'+(0.3+0.7*r)+')',1.5)}
  s+=P('M200 190 C260 90 430 80 520 180 C430 280 260 280 200 190 Z','#81c784','#2e7d32',2)+L(170,190,520,180,'#33691e',3)+T(360,215,'Lá (lục lạp chứa diệp lục)',{c:12,m:'#1b5e20'});
  s+=L(120,330,170,190,'#6d4c41',6);s+=T(110,300,'nước',{c:12,dam:1,m:'#1565c0'})+T(110,315,'(từ rễ)',{c:11,m:'#1565c0'});
  const ph=(k,x0,y0,x1,y1,mau,lb)=>{let q='';if(r>0)for(let i=0;i<4;i++){const u=((t*0.4*(0.3+r)+i/4)%1);q+=C(x0+(x1-x0)*u,y0+(y1-y0)*u,4,mau,'none',0)}return q+T(x0,y0-8,lb,{c:12,dam:1,m:mau})};
  s+=ph(0,130,290,240,195,'#1e88e5','');s+=ph(1,330,320,340,230,'#757575','CO₂ (qua khí khổng)');s+=ph(2,420,140,520,60,'#e53935','');s+=T(540,56,'O₂ thoát ra',{a:'start',c:12,dam:1,m:'#e53935'});
  s+=R(400,250,200,70,'#fffde7','#f9a825',8,1.2)+T(500,272,'Glucose tạo ra: '+so(st.g,1)+' (đv)',{c:12.5,dam:1})+T(500,292,'Oxygen thải ra: '+so(st.o,0)+' bọt khí',{c:12.5,dam:1,m:'#c62828'})+T(500,311,r===0?'Không có ánh sáng → không quang hợp':'',{c:11,m:'#c62828'});
  s+=T(320,24,'Nước + Carbon dioxide  →  Glucose + Oxygen   (ánh sáng, diệp lục)',{c:14,dam:1,m:'#2e7d32'});return s},
 so:(v,st)=>[['Cường độ quang hợp (tương đối)',so(v.a,0)+'%'],['Glucose tạo ra',so(st.g,1)+' đv'],['Oxygen thải ra',so(st.o,0)+' bọt']],
 gv:G('Nêu được khái niệm, nguyên liệu, sản phẩm của quang hợp; viết được phương trình quang hợp dạng chữ; nêu vai trò của lá.',['Nguyên liệu của quang hợp lấy từ đâu?','Năng lượng ánh sáng được chuyển hoá thành dạng năng lượng nào?','Vì sao lá cây thường có màu xanh và dạng bản mỏng?','Không có ánh sáng, cây có quang hợp được không?'],['Bước 1: Cho HS chỉ đường đi của nước, CO₂ vào lá.','Bước 2: Chạy với ánh sáng 70%, rồi 0%, so sánh.','Bước 3: Viết phương trình chữ của quang hợp.','Bước 4: Nêu vai trò của quang hợp với sự sống.'],['Sản phẩm của quang hợp gồm? (Glucose và oxygen)','Bào quan thực hiện quang hợp? (Lục lạp)'])});

them({id:'m2khtn_7_tnquanghop',lop:[7],bai:'Bài 24',ten:'Thực hành: chứng minh quang hợp tạo ra tinh bột',
 mota:'Kéo thanh “Bước” để theo dõi thí nghiệm: để cây trong tối, bịt một phần lá bằng băng giấy đen, chiếu sáng, tẩy diệp lục bằng cồn rồi thử bằng dung dịch iodine. Phần lá được chiếu sáng có màu xanh tím (có tinh bột), phần bị bịt không chuyển màu.',kt:[640,320],
 tham:{b:{min:1,max:4,buoc:1,mac:1,ten:'Bước',dv:''}},
 ve:(v)=>{const B=['Để chậu cây trong tối 2 ngày (lá hết tinh bột)','Bịt một phần lá bằng băng giấy đen, chiếu sáng 4–6 giờ','Ngắt lá, đun cách thuỷ trong cồn để tẩy hết diệp lục','Rửa lá, nhỏ dung dịch iodine loãng lên lá'];let s=T(320,26,'Bước '+v.b+': '+B[v.b-1],{c:14,dam:1});
  const la=(cx,cy,mau,bang,mauB)=>P(`M${cx-120} ${cy} C${cx-60} ${cy-80} ${cx+60} ${cy-80} ${cx+120} ${cy} C${cx+60} ${cy+80} ${cx-60} ${cy+80} ${cx-120} ${cy} Z`,mau,'#33691e',2)+L(cx-130,cy,cx+120,cy,'#33691e',2)+(bang?R(cx-20,cy-62,44,124,mauB,'none',0,0):'');
  if(v.b===1){s+=R(150,60,340,220,'#263238','none',12,0)+la(320,170,'#66bb6a',0)+T(320,270,'phòng tối',{c:13,m:'#fff'})}
  if(v.b===2){s+=C(560,70,28,'#fff59d','#f9a825',2);for(let i=0;i<4;i++)s+=MUI(535,85+i*8,440,120+i*14,'#f9a825',1.5);s+=la(320,170,'#66bb6a',1,'#212121')+T(322,250,'băng giấy đen',{c:12})}
  if(v.b===3){s+=COC(170,90,300,180,0.7,'rgba(255,255,255,.4)','cồn đun cách thuỷ (cồn chuyển màu xanh lục)')+R(173,145,294,125,'rgba(129,199,132,.35)','none',0,0)+la(320,190,'#f1f8e9',0)}
  if(v.b===4){s+=la(320,170,'#283593',1,'#f5f5dc');s+=T(150,280,'phần được chiếu sáng: xanh tím',{c:13,dam:1,m:'#283593'})+T(470,280,'phần bị bịt: không đổi màu',{c:13,dam:1,m:'#8d6e63'})+MUI(160,268,220,190,'#283593',1.5)+MUI(460,268,335,200,'#8d6e63',1.5)}
  return s},
 so:v=>[['Bước',v.b+'/4'],['Mục đích',['Làm lá hết tinh bột có sẵn','Tạo phần lá không nhận ánh sáng','Tẩy diệp lục để dễ thấy màu','Iodine nhận biết tinh bột'][v.b-1]],['Kết luận',v.b===4?'Quang hợp cần ánh sáng, tạo tinh bột':'…']],
 gv:G('Tiến hành được thí nghiệm chứng minh quang hợp ở cây xanh (tạo tinh bột cần ánh sáng).',['Vì sao phải để cây trong tối 2 ngày trước thí nghiệm?','Vì sao phải tẩy diệp lục trước khi nhỏ iodine?','Phần lá nào chuyển màu xanh tím? Vì sao?','Thí nghiệm này chứng minh điều gì?'],['Bước 1: Giới thiệu dụng cụ, mục đích từng bước.','Bước 2: Kéo lần lượt các bước, HS giải thích.','Bước 3: Dự đoán kết quả trước khi xem bước 4.','Bước 4: Viết báo cáo thực hành.'],['Dung dịch iodine dùng để nhận biết chất gì? (Tinh bột)','Phần lá bị bịt giấy đen có tinh bột không? (Không)'])});

them({id:'m2khtn_7_hohap',lop:[7],bai:'Bài 25',ten:'Hô hấp tế bào: phân giải glucose tạo năng lượng',
 mota:'Bấm Chạy: trong ti thể, glucose được phân giải nhờ oxygen tạo ra carbon dioxide, nước và giải phóng năng lượng (ATP và nhiệt). Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng. Kéo nhu cầu năng lượng (nghỉ ngơi → vận động mạnh) để thấy tốc độ hô hấp tăng.',kt:[640,320],hoatHinh:true,
 tham:{m:{min:1,max:5,buoc:1,mac:2,ten:'Mức vận động (1–5)'}},
 trangthai:()=>({n:0}),buoc:(v,st,dt)=>{st.n+=dt*v.m*0.6},
 ve:(v,st,t)=>{let s=T(320,26,'Glucose + Oxygen  →  Carbon dioxide + Nước + Năng lượng (ATP + nhiệt)',{c:14,dam:1,m:'#6a1b9a'});
  s+=EL(320,170,140,80,'#ffe0b2','#e65100',2.5)+P('M200 170 q20 -40 40 0 q20 40 40 0 q20 -40 40 0 q20 40 40 0 q20 -40 40 0 q20 40 40 0','none','#ef6c00',2)+T(320,268,'ti thể',{c:13,dam:1,m:'#e65100'});
  const u=(t*0.25*v.m)%1;s+=R(40+u*120,150,40,26,'#fff59d','#f9a825',6,1.2)+T(60+u*120,168,'glucose',{c:10});for(let i=0;i<3;i++)s+=C(60+u*120,100+i*14,6,'#e53935','#fff',1)+T(76+u*120,104+i*14,'O₂',{a:'start',c:10});
  const w=(t*0.25*v.m+0.5)%1;for(let i=0;i<3;i++)s+=C(470+w*120,110+i*16,6,'#757575','#fff',1)+T(486+w*120,114+i*16,'CO₂',{a:'start',c:10});for(let i=0;i<2;i++)s+=C(470+w*120,200+i*16,6,'#42a5f5','#fff',1)+T(486+w*120,204+i*16,'H₂O',{a:'start',c:10});
  s+=T(320,228,'⚡ giải phóng năng lượng',{c:14,dam:1,m:'#ef6c00'});s+=R(40,290,560*Math.min(1,v.m/5),14,'#ef6c00','none',4,0)+R(40,290,560,14,'none','#bdbdbd',4,1)+T(40,284,'Tốc độ hô hấp (tương đối)',{a:'start',c:11});
  return s},
 so:(v,st)=>[['Glucose đã phân giải',so(st.n,1)+' (đv)'],['Oxygen tiêu thụ',so(st.n*6,1)+' (đv)'],['CO₂ thải ra',so(st.n*6,1)+' (đv)']],
 gv:G('Nêu được khái niệm, nơi diễn ra, nguyên liệu, sản phẩm của hô hấp tế bào; viết được phương trình dạng chữ.',['Hô hấp tế bào diễn ra ở bào quan nào?','Năng lượng giải phóng tồn tại ở những dạng nào?','Vì sao khi chạy nhanh ta thở gấp?','So sánh nguyên liệu, sản phẩm của quang hợp và hô hấp.'],['Bước 1: Chạy ở mức vận động 1, mô tả các chất đi vào, đi ra.','Bước 2: Tăng mức vận động, nhận xét.','Bước 3: Viết phương trình chữ.','Bước 4: Lập bảng so sánh quang hợp – hô hấp.'],['Sản phẩm của hô hấp tế bào? (Carbon dioxide, nước, năng lượng)','Hô hấp tế bào diễn ra ở đâu? (Ti thể)'])});

them({id:'m2khtn_7_yeutohohap',lop:[7],bai:'Bài 26',ten:'Nhiệt độ, hàm lượng nước ảnh hưởng đến hô hấp',
 mota:'Kéo nhiệt độ và hàm lượng nước trong hạt. Hô hấp mạnh nhất trong khoảng nhiệt độ thích hợp (khoảng 30–35 °C); nhiệt độ quá thấp hoặc quá cao làm hô hấp giảm. Hạt càng ẩm hô hấp càng mạnh – vì vậy bảo quản hạt cần phơi khô, để nơi thoáng mát.',kt:[640,320],
 tham:{T:{min:0,max:50,buoc:1,mac:32,ten:'Nhiệt độ',dv:'°C'},w:{min:10,max:35,buoc:1,mac:13,ten:'Hàm lượng nước trong hạt',dv:'%'}},
 ve:(v)=>{let s='';const fT=x=>Math.max(0,Math.exp(-Math.pow((x-32)/11,2)));const ax=K.truc({x0:0,x1:50,y0:0,y1:1.1,X:50,Y:30,W:250,H:220,bx:10,by:0.5,tx:'',ty:'hô hấp',anSo:0});s+=T(175,282,'Nhiệt độ (°C)',{c:12,dam:1});s+=ax.s+K.ham(fT,ax,{m:'#e65100'})+C(ax.px(v.T),ax.py(fT(v.T)),6,'#e65100');
  const fW=w=>w<=14?0.05+0.95*(w-10)/40:w<=19?0.15+0.6*(w-14)/5:Math.min(1,0.75+0.25*(w-19)/16);
  const ax2=K.truc({x0:10,x1:35,y0:0,y1:1.1,X:370,Y:30,W:230,H:220,bx:5,by:0.5,tx:'',ty:'hô hấp',anSo:0});s+=T(485,282,'Hàm lượng nước trong hạt (%)',{c:12,dam:1});s+=ax2.s+K.ham(fW,ax2,{m:'#1565c0'})+C(ax2.px(v.w),ax2.py(fW(v.w)),6,'#1565c0');
  const R1=fT(v.T)*fW(v.w);const kl=v.T>=45?['nhiệt độ quá cao, hạt bị tổn thương, mất sức nảy mầm','#c62828']:R1<0.15&&v.T<=25?['thuận lợi cho bảo quản hạt','#2e7d32']:R1<0.15?['hô hấp yếu; để nơi mát hơn sẽ bảo quản tốt hơn','#ef6c00']:['hạt hô hấp mạnh, dễ hỏng khi bảo quản','#c62828'];s+=T(320,300,'Cường độ hô hấp tổng hợp (tương đối): '+so(R1*100,0)+'%  →  '+kl[0],{c:13,dam:1,m:kl[1]});return s},
 so:v=>{const fT=x=>Math.max(0,Math.exp(-Math.pow((x-32)/11,2)));const fW=w=>w<=14?0.05+0.95*(w-10)/40:w<=19?0.15+0.6*(w-14)/5:Math.min(1,0.75+0.25*(w-19)/16);return [['Ảnh hưởng nhiệt độ',so(fT(v.T)*100,0)+'%'],['Ảnh hưởng độ ẩm hạt',so(fW(v.w)*100,0)+'%'],['Tổng hợp',so(fT(v.T)*fW(v.w)*100,0)+'%']]},
 gv:G('Nêu được một số yếu tố ảnh hưởng đến hô hấp tế bào; vận dụng hiểu biết về hô hấp trong bảo quản lương thực, thực phẩm.',['Ở nhiệt độ nào hô hấp mạnh nhất?','Vì sao phơi khô hạt trước khi cất giữ?','Vì sao rau quả để trong tủ lạnh tươi lâu hơn?','Tăng nồng độ CO₂ trong kho bảo quản có tác dụng gì?'],['Bước 1: Giữ độ ẩm 13%, thay đổi nhiệt độ, đọc đồ thị.','Bước 2: Giữ nhiệt độ 32 °C, thay đổi độ ẩm.','Bước 3: Tìm điều kiện bảo quản hạt tốt nhất.','Bước 4: Liên hệ các cách bảo quản nông sản.'],['Hạt có độ ẩm cao hô hấp mạnh hay yếu? (Mạnh)','Biện pháp bảo quản hạt giống? (Phơi khô, để nơi khô, thoáng, mát)'])});

them({id:'m2khtn_7_tnhohap',lop:[7],bai:'Bài 27',ten:'Thực hành: hạt nảy mầm hô hấp thải CO₂',
 mota:'Hai bình kín: bình A chứa hạt đang nảy mầm, bình B chứa hạt đã luộc chín. Bấm Chạy: hạt nảy mầm hô hấp mạnh, lấy oxygen và thải carbon dioxide làm cốc nước vôi trong ở bình A vẩn đục; đưa que đóm đang cháy vào bình A thì que đóm tắt.',kt:[640,320],hoatHinh:true,
 trangthai:()=>({x:0}),buoc:(v,st,dt)=>{st.x=Math.min(1,st.x+dt*0.25)},
 nut:[{ten:'Thử bằng que đóm',lam:(v,st)=>{st.dom=true}},{ten:'Thử nước vôi trong',lam:(v,st)=>{st.dom=false}}],
 ve:(v,st,t)=>{let s='';const x=st.x;[[170,'A: hạt nảy mầm',1],[470,'B: hạt đã luộc chín',0]].forEach(([cx,lb,song])=>{s+=P(`M${cx-80} 280 L${cx-80} 110 Q${cx-80} 80 ${cx-40} 76 L${cx-20} 60 L${cx+20} 60 L${cx+40} 76 Q${cx+80} 80 ${cx+80} 110 L${cx+80} 280 Z`,'rgba(227,242,253,.5)','#546e7a',2)+T(cx,304,lb,{c:13,dam:1});
   for(let i=0;i<26;i++){const hx=cx-70+(i%9)*17,hy=268-Math.floor(i/9)*10;s+=EL(hx,hy,7,5,song?'#ffe082':'#d7ccc8','#8d6e63',1);if(song)s+=P(`M${hx+4} ${hy-3} q4 -6 8 -6`,'none','#7cb342',1.5)}
   if(!st.dom){const duc=song?Math.min(1,x*1.6):0;s+=COC(cx-25,180,50,50,0.7,duc>0.2?'rgba(225,225,225,'+(0.5+0.5*duc)+')':'rgba(179,229,252,.55)','');if(duc>0.2)for(let i=0;i<Math.round(duc*14);i++)s+=C(cx-20+((i*13)%40),200+((i*17)%26),1.6,'#fff','#bdbdbd',0.5);s+=T(cx,174,'nước vôi trong',{c:10});if(song&&x>0)for(let i=0;i<3;i++)s+=C(cx-50+i*12,150-((t*20+i*10)%40),3,'#757575','none',0)}
   else{const tat=song&&x>0.3;s+=L(cx+30,40,cx,150,'#8d6e63',3);s+=tat?P(`M${cx} 150 q-6 -12 2 -22`,'none','#9e9e9e',2):LUA(cx,152,0.6,t)}});
  s+=T(320,26,st.dom?'Thử bằng que đóm đang cháy':'Thử bằng nước vôi trong',{c:15,dam:1});s+=T(320,50,x<0.3?'Bấm Chạy, theo dõi vài giờ (mô phỏng nhanh)…':st.dom?'Bình A: que đóm tắt (thiếu O₂). Bình B: que đóm vẫn cháy.':'Bình A: nước vôi trong vẩn đục (có CO₂). Bình B: vẫn trong.',{c:12.5,m:'#c62828'});return s},
 so:(v,st)=>[['Thời gian (mô phỏng)',so(st.x*6,1)+' giờ'],['O₂ trong bình A',so(21-15*st.x,0)+'%'],['CO₂ trong bình A','tăng dần'],['Bình B','gần như không đổi']],
 gv:G('Tiến hành được thí nghiệm về hô hấp tế bào ở thực vật thông qua sự nảy mầm của hạt.',['Vì sao dùng hạt đã luộc chín ở bình B?','Nước vôi trong vẩn đục chứng tỏ điều gì?','Vì sao que đóm tắt trong bình A?','Thí nghiệm chứng minh hô hấp lấy khí gì và thải khí gì?'],['Bước 1: Giới thiệu bố trí hai bình, vai trò của bình đối chứng.','Bước 2: Chạy, thử bằng nước vôi trong.','Bước 3: Đặt lại, thử bằng que đóm.','Bước 4: Kết luận và viết báo cáo.'],['Hạt nảy mầm thải ra khí gì? (Carbon dioxide)','Bình nào là bình đối chứng? (Bình B – hạt luộc chín)'])});

them({id:'m2khtn_7_khikhong',lop:[7],bai:'Bài 28',ten:'Khí khổng đóng – mở và trao đổi khí ở lá',
 mota:'Kéo lượng nước trong cây và cường độ ánh sáng. Khi tế bào hạt đậu no nước (và có ánh sáng), khí khổng mở: CO₂ đi vào, O₂ và hơi nước đi ra (khi quang hợp). Khi cây thiếu nước, khí khổng đóng lại để giảm thoát hơi nước nhưng CO₂ cũng khó đi vào.',kt:[640,320],hoatHinh:true,
 tham:{n:{min:0,max:100,buoc:5,mac:80,ten:'Nước trong cây',dv:'%'},a:{min:0,max:100,buoc:5,mac:80,ten:'Ánh sáng',dv:'%'}},
 ve:(v,st,t)=>{const mo=Math.max(0,Math.min(1,(v.n-30)/60))*Math.min(1,0.2+v.a/100);let s=T(320,24,'Khí khổng nhìn từ mặt dưới lá',{c:14,dam:1});const cx=220,cy=170,k=mo*22;
  s+=R(40,50,360,240,'#f1f8e9','#c5e1a5',10,1);
  s+=P(`M${cx-6-k} ${cy-80} C${cx-80-k} ${cy-60} ${cx-80-k} ${cy+60} ${cx-6-k} ${cy+80} C${cx-20-k*0.6} ${cy+40} ${cx-20-k*0.6} ${cy-40} ${cx-6-k} ${cy-80} Z`,'#a5d6a7','#2e7d32',2);
  s+=P(`M${cx+6+k} ${cy-80} C${cx+80+k} ${cy-60} ${cx+80+k} ${cy+60} ${cx+6+k} ${cy+80} C${cx+20+k*0.6} ${cy+40} ${cx+20+k*0.6} ${cy-40} ${cx+6+k} ${cy-80} Z`,'#a5d6a7','#2e7d32',2);
  for(let i=0;i<4;i++){s+=EL(cx-45-k,cy-40+i*26,5,3,'#2e7d32','none',0)+EL(cx+45+k,cy-40+i*26,5,3,'#2e7d32','none',0)}
  s+=T(cx,cy+116,mo>0.05?'lỗ khí mở':'lỗ khí đóng',{c:12,dam:1,m:mo>0.05?'#2e7d32':'#c62828'});
  if(mo>0.05){for(let i=0;i<3;i++){const u=((t*0.6+i/3)%1);s+=C(cx-6,60+u*100,4,'#757575','none',0)+C(cx+6,cy+20-u*100+100,4,'#e53935','none',0)+C(cx+2,cy+20-((u+0.4)%1)*100+100,3,'#42a5f5','none',0)}}
  s+=R(420,60,200,150,'#fafafa','#cfd8dc',8,1)+C(440,90,5,'#757575','none',0)+T(452,94,'CO₂ đi vào',{a:'start',c:12})+C(440,120,5,'#e53935','none',0)+T(452,124,'O₂ đi ra',{a:'start',c:12})+C(440,150,4,'#42a5f5','none',0)+T(452,154,'hơi nước thoát ra',{a:'start',c:12});
  s+=T(520,240,'Độ mở khí khổng',{c:12})+R(430,250,180*mo,16,'#66bb6a','none',4,0)+R(430,250,180,16,'none','#bdbdbd',4,1)+T(520,290,so(mo*100,0)+'%',{c:14,dam:1});return s},
 so:v=>{const mo=Math.max(0,Math.min(1,(v.n-30)/60))*Math.min(1,0.2+v.a/100);return [['Độ mở khí khổng',so(mo*100,0)+'%'],['Trao đổi khí',mo>0.05?'Diễn ra':'Hạn chế'],['Thoát hơi nước',mo>0.5?'Mạnh':mo>0.05?'Vừa':'Rất yếu']]},
 gv:G('Mô tả được cấu tạo khí khổng, nêu được chức năng của khí khổng trong trao đổi khí và thoát hơi nước.',['Khí khổng gồm mấy tế bào? Có hình dạng gì?','Khi nào khí khổng mở, khi nào đóng?','Vì sao cây thiếu nước thì quang hợp giảm?','Khí nào đi vào, đi ra qua khí khổng khi cây quang hợp?'],['Bước 1: Quan sát cấu tạo khí khổng.','Bước 2: Giảm lượng nước, quan sát khí khổng.','Bước 3: Thay đổi ánh sáng, nhận xét.','Bước 4: Liên hệ tưới nước hợp lí cho cây.'],['Khí khổng nằm chủ yếu ở đâu? (Biểu bì lá, thường nhiều ở mặt dưới)','Cây thiếu nước thì khí khổng thế nào? (Đóng lại)'])});

them({id:'m2khtn_7_nuoc',lop:[7],bai:'Bài 29',ten:'Phân tử nước phân cực – nước là dung môi',
 mota:'Kéo ion dương Na⁺ và ion âm Cl⁻. Phân tử nước có đầu oxygen tích điện âm một phần (δ−) và đầu hydrogen tích điện dương một phần (δ+), nên các phân tử nước quay đầu O về phía ion dương, đầu H về phía ion âm và bao quanh các ion – vì vậy nước hoà tan được nhiều chất.',kt:[640,340],
 trangthai:()=>({a:[220,170],b:[430,170]}),
 ve:(v,st)=>{let s='';const nuoc=(ox,oy,g)=>{let q=C(ox,oy,11,'#ef5350','#b71c1c',1);[0.9,-0.9].forEach(d=>{q+=C(ox-14*Math.cos(g+d),oy-14*Math.sin(g+d),6.5,'#eceff1','#607d8b',1)});return q};
  let k=0;for(let i=0;i<9;i++)for(let j=0;j<5;j++){k++;const x=50+i*68+(j%2)*30,y=45+j*52;if(Math.hypot(x-st.a[0],y-st.a[1])<70||Math.hypot(x-st.b[0],y-st.b[1])<74)continue;s+=nuoc(x,y,k*2.1)}
  for(let i=0;i<6;i++){const a=i/6*2*Math.PI;const x=st.a[0]+44*Math.cos(a),y=st.a[1]+44*Math.sin(a);s+=nuoc(x,y,Math.atan2(st.a[1]-y,st.a[0]-x));const x2=st.b[0]+50*Math.cos(a+0.5),y2=st.b[1]+50*Math.sin(a+0.5);s+=nuoc(x2,y2,Math.atan2(st.b[1]-y2,st.b[0]-x2)+Math.PI)}
  s+=C(st.a[0],st.a[1],18,'#7e57c2','#4527a0',2)+T(st.a[0],st.a[1]+5,'Na⁺',{c:13,dam:1,m:'#fff'})+C(st.b[0],st.b[1],22,'#66bb6a','#2e7d32',2)+T(st.b[0],st.b[1]+5,'Cl⁻',{c:13,dam:1,m:'#fff'});
  s+=R(10,300,620,34,'#fafafa','#cfd8dc',6,1)+C(30,317,8,'#ef5350','#b71c1c',1)+T(42,321,'O (δ−)',{a:'start',c:12})+C(110,317,6,'#eceff1','#607d8b',1)+T(120,321,'H (δ+)',{a:'start',c:12})+T(390,321,'Đầu O quay về Na⁺, đầu H quay về Cl⁻',{c:12.5,dam:1,m:'#4527a0'});return s},
 diem:[{id:'Na',vitri:(v,st)=>st.a,keo:(v,st,x,y)=>{st.a=[kep(x,60,580),kep(y,60,240)]}},{id:'Cl',vitri:(v,st)=>st.b,keo:(v,st,x,y)=>{st.b=[kep(x,60,580),kep(y,60,240)]}}],
 so:(v,st)=>[['Khoảng cách hai ion',so(Math.hypot(st.a[0]-st.b[0],st.a[1]-st.b[1])/40,1)+' (đv)'],['Tính chất của nước','Phân tử phân cực'],['Vai trò','Dung môi hoà tan nhiều chất']],
 gv:G('Nêu được cấu trúc phân tử nước và tính chất phân cực; giải thích vai trò của nước là dung môi đối với sinh vật.',['Vì sao nói phân tử nước phân cực?','Đầu nào của phân tử nước hướng về ion Na⁺?','Vì sao muối ăn tan được trong nước?','Tính dung môi của nước có ý nghĩa gì với tế bào?'],['Bước 1: Mô tả cấu trúc phân tử nước (1 O, 2 H).','Bước 2: Kéo ion Na⁺, quan sát hướng các phân tử nước.','Bước 3: Kéo ion Cl⁻, so sánh.','Bước 4: Liên hệ vai trò của nước trong cơ thể sống.'],['Đầu O của phân tử nước mang điện tích gì? (Âm một phần)','Vì sao nước hoà tan được nhiều chất? (Do phân tử nước phân cực)'])});

them({id:'m2khtn_7_vanchuyennuoc',lop:[7],bai:'Bài 30',ten:'Vận chuyển nước và thoát hơi nước ở cây',
 mota:'Kéo nhiệt độ và tốc độ gió rồi bấm Chạy. Nước được lông hút ở rễ hấp thụ, vận chuyển theo mạch gỗ lên thân, lá và thoát ra ngoài qua khí khổng (thoát hơi nước); chất hữu cơ được vận chuyển trong mạch rây. Trời nóng, có gió → thoát hơi nước mạnh, cây hút nước nhanh hơn.',kt:[640,360],hoatHinh:true,
 tham:{T:{min:10,max:40,buoc:1,mac:28,ten:'Nhiệt độ',dv:'°C'},g:{min:0,max:5,buoc:1,mac:2,ten:'Gió (cấp)'}},
 trangthai:()=>({n:0}),buoc:(v,st,dt)=>{st.n+=dt*tdn(v)*10},
 ve:(v,st,t)=>{let s='';const r=tdn(v);s+=R(0,250,640,110,'#d7ccc8','none',0,0)+T(600,350,'đất',{c:12,m:'#5d4037'});
  s+=R(300,80,20,175,'#a1887f','#5d4037',4,1.5);s+=L(305,85,305,250,'#1e88e5',3)+L(315,85,315,250,'#fb8c00',3);
  s+=P('M310 120 C360 80 430 80 470 100 C430 130 360 130 310 120 Z','#81c784','#2e7d32',2)+P('M310 160 C260 120 190 120 150 140 C190 170 260 170 310 160 Z','#81c784','#2e7d32',2)+P('M310 85 C300 50 330 30 340 40 C335 60 320 75 310 85 Z','#81c784','#2e7d32',2);
  [[310,255,250,330],[310,255,320,345],[310,255,380,325],[310,255,270,300]].forEach(q=>{s+=L(q[0],q[1],q[2],q[3],'#795548',3);for(let i=0;i<6;i++){const u=i/6;s+=L(q[0]+(q[2]-q[0])*u,q[1]+(q[3]-q[1])*u,q[0]+(q[2]-q[0])*u+4,q[1]+(q[3]-q[1])*u+6,'#8d6e63',1)}});
  for(let i=0;i<8;i++){const u=((t*0.15*(0.3+r*1.5)+i/8)%1);const y=330-u*240;s+=C(305,y,3,'#1e88e5','none',0)}
  for(let i=0;i<5;i++){const u=((t*0.1+i/5)%1);s+=C(315,90+u*160,3,'#fb8c00','none',0)}
  const nh=Math.round(2+r*8);for(let i=0;i<nh;i++){const u=((t*0.5+i/nh)%1);s+=C(420+i*8+u*40+v.g*12*u,95-u*60,2.5,'rgba(66,165,245,'+(1-u)+')','none',0)}
  s+=T(500,30,'hơi nước thoát ra qua khí khổng',{c:12,m:'#1565c0'})+L(14,272,34,272,'#1e88e5',3)+T(40,276,'mạch gỗ: nước, muối khoáng đi lên',{a:'start',c:11})+L(14,292,34,292,'#fb8c00',3)+T(40,296,'mạch rây: chất hữu cơ',{a:'start',c:11});
  s+=T(430,340,'lông hút ở rễ',{a:'start',c:11,m:'#5d4037'})+MUI(428,336,384,326,'#5d4037',1);
  s+=R(470,150,150,70,'#fafafa','#cfd8dc',8,1)+T(545,172,'Tốc độ thoát hơi nước',{c:11})+T(545,198,so(r*100,0)+'%',{c:18,dam:1,m:'#1565c0'});return s},
 so:(v,st)=>[['Thoát hơi nước (tương đối)',so(tdn(v)*100,0)+'%'],['Nước đã vận chuyển',so(st.n,0)+' (đv)'],['Con đường','rễ → mạch gỗ → lá → khí khổng']],
 gv:G('Mô tả được quá trình trao đổi nước và các chất dinh dưỡng, lấy và thải các chất ở thực vật; nêu vai trò của thoát hơi nước.',['Nước được hấp thụ vào cây qua bộ phận nào?','Nước đi trong mạch nào? Chất hữu cơ đi trong mạch nào?','Vì sao trời nắng to, có gió, cây cần tưới nhiều nước hơn?','Thoát hơi nước có vai trò gì đối với cây?'],['Bước 1: Chỉ đường đi của nước trong cây.','Bước 2: Thay đổi nhiệt độ, gió, quan sát tốc độ.','Bước 3: Giải thích bằng vai trò của thoát hơi nước.','Bước 4: Liên hệ tưới cây hợp lí.'],['Nước thoát ra khỏi lá chủ yếu qua đâu? (Khí khổng)','Mạch rây vận chuyển chất gì? (Chất hữu cơ)'])});
function tdn(v){return Math.max(0.05,Math.min(1,(v.T-8)/32))*(0.55+0.09*v.g)}

them({id:'m2khtn_7_canbangnuoc',lop:[7],bai:'Bài 31',ten:'Cân bằng nước của cơ thể người',
 mota:'Kéo nhiệt độ môi trường và thời gian vận động. Nước mất qua mồ hôi, hơi thở, nước tiểu, phân; cơ thể cần bổ sung lượng nước tương ứng (số liệu gần đúng, tham khảo cho học sinh). Khi trời nóng hoặc vận động nhiều cần uống thêm nước.',kt:[640,320],
 tham:{T:{min:20,max:40,buoc:1,mac:28,ten:'Nhiệt độ môi trường',dv:'°C'},h:{min:0,max:3,buoc:0.5,mac:1,ten:'Vận động mạnh',dv:'giờ'}},
 ve:(v)=>{const ra=nuocra(v);const tong=ra.reduce((a,x)=>a+x[1],0);let s=T(320,26,'Lượng nước mất mỗi ngày (khoảng, mL)',{c:14,dam:1});
  s+=COTNGANG(20,46,400,ra.map((x,i)=>[x[0],x[1],MAU[i]]),Math.max(1600,tong*0.7),'mL',{ls:0,lw:110});
  s+=R(450,50,170,200,'#e3f2fd','#90caf9',12,1.5)+T(535,80,'Tổng nước mất',{c:13})+T(535,108,ns(tong)+' mL',{c:20,dam:1,m:'#c62828'})+T(535,150,'Cần bổ sung',{c:13})+T(535,176,'≈ '+so(tong/1000,1)+' lít/ngày',{c:18,dam:1,m:'#1565c0'})+T(535,200,'(từ đồ uống và thức ăn)',{c:11})+T(535,236,'≈ '+Math.round((tong-700)/250)+' cốc 250 mL nước uống',{c:11.5});
  s+=T(320,300,'Lưu ý: số liệu mô hình gần đúng cho người khoảng 13–15 tuổi; nhu cầu thực tế khác nhau ở mỗi người.',{c:11,m:'#607d8b'});return s},
 so:v=>{const ra=nuocra(v),t=ra.reduce((a,x)=>a+x[1],0);return [['Mồ hôi',ns(ra[1][1])+' mL'],['Tổng mất',ns(t)+' mL'],['Uống thêm (trừ ~700 mL từ thức ăn)',ns(Math.max(0,t-700))+' mL']]},
 gv:G('Nêu được vai trò của nước và chất dinh dưỡng; vận dụng hiểu biết về trao đổi nước để có chế độ uống nước hợp lí.',['Cơ thể mất nước qua những con đường nào?','Vì sao trời nóng cơ thể ra nhiều mồ hôi?','Khi vận động mạnh 1 giờ, lượng nước cần bổ sung tăng bao nhiêu?','Dấu hiệu nào cho biết cơ thể thiếu nước?'],['Bước 1: HS dự đoán lượng nước cần uống mỗi ngày.','Bước 2: Thay đổi nhiệt độ, vận động, đọc tổng lượng nước mất.','Bước 3: Lập kế hoạch uống nước cho một ngày học thể dục.','Bước 4: Liên hệ thói quen uống nước hợp lí.'],['Con đường mất nước nào tăng mạnh khi trời nóng? (Mồ hôi)','Có nên đợi khát mới uống nước không? (Không, nên uống đều trong ngày)'])});
function nuocra(v){const mh=400+Math.max(0,v.T-25)*60+v.h*500;return [['Nước tiểu',1300],['Mồ hôi, qua da',Math.round(mh)],['Hơi thở',Math.round(350+v.h*100)],['Phân',150]]}

them({id:'m2khtn_7_thanvanchuyen',lop:[7],bai:'Bài 32',ten:'Thực hành: thân vận chuyển nước, lá thoát hơi nước',
 mota:'Thí nghiệm 1: cắm cành hoa trắng vào cốc nước pha màu – sau một thời gian cánh hoa chuyển màu (nước được vận chuyển qua mạch gỗ của thân). Thí nghiệm 2: trùm túi nilon lên cây có lá và cây đã ngắt hết lá – chỉ túi trùm cây có lá đọng nhiều hơi nước. Kéo thời gian để quan sát.',kt:[640,320],
 tham:{h:{min:0,max:6,buoc:0.5,mac:0,ten:'Thời gian',dv:'giờ'},m:{min:0,max:2,buoc:1,mac:0,ten:'Màu (0 đỏ, 1 xanh, 2 tím)'}},
 ve:(v)=>{const mau=['#e53935','#1e88e5','#8e24aa'][v.m],u=Math.min(1,v.h/4),w=Math.min(1,v.h/6);let s=T(160,24,'Thí nghiệm 1',{c:14,dam:1})+T(480,24,'Thí nghiệm 2',{c:14,dam:1});
  s+=COC(110,220,100,80,0.75,mau+'99','nước pha màu');s+=L(160,100,160,290,'#7cb342',5)+L(160,290-190*u,160,290,mau,2.4);
  for(let i=0;i<8;i++){const a=i/8*2*Math.PI;s+=EL(160+20*Math.cos(a),90+20*Math.sin(a),14,7,'#fff','#bdbdbd',1,).replace('<ellipse','<ellipse transform="rotate('+(i*45)+' '+N(160+20*Math.cos(a))+' '+N(90+20*Math.sin(a))+')"')}
  s+=C(160,90,9,'#fdd835','none',0);if(u>0.95)for(let i=0;i<8;i++){const a=i/8*2*Math.PI;s+=C(160+24*Math.cos(a),90+24*Math.sin(a),3,mau,'none',0)}
  [[400,1,'có lá'],[560,0,'đã ngắt hết lá']].forEach(([cx,la,lb])=>{s+=R(cx-40,260,80,40,'#a1887f','#5d4037',4,1.5)+L(cx,260,cx,130,'#6d4c41',4);if(la)for(let i=0;i<4;i++)s+=EL(cx+(i%2?22:-22),150+i*25,22,8,'#81c784','#2e7d32',1.2);
   s+=P(`M${cx-55} 258 L${cx-55} 120 Q${cx} 80 ${cx+55} 120 L${cx+55} 258`,'rgba(255,255,255,.2)','#90a4ae',1.5);const nd=la?Math.round(w*30):Math.round(w*3);for(let i=0;i<nd;i++)s+=C(cx-45+((i*29)%90),110+((i*37)%120),2.2,'#64b5f6','none',0);s+=T(cx,316,lb,{c:12})});
  return s},
 so:v=>[['Thời gian',so(v.h,1)+' giờ'],['TN1: màu lên tới cánh hoa',v.h>=4?'Có':'Chưa'],['TN2: hơi nước đọng (có lá / không lá)',Math.round(Math.min(1,v.h/6)*30)+' / '+Math.round(Math.min(1,v.h/6)*3)+' giọt']],
 gv:G('Tiến hành được thí nghiệm chứng minh thân vận chuyển nước và lá thoát hơi nước.',['Vì sao cánh hoa trắng chuyển màu?','Nếu cắt ngang thân, phần nào bị nhuộm màu?','Vì sao túi trùm cây có lá đọng nhiều hơi nước hơn?','Cây ngắt hết lá có cần nhiều nước không?'],['Bước 1: Giới thiệu hai thí nghiệm, nêu dự đoán.','Bước 2: Kéo thời gian, quan sát và ghi kết quả.','Bước 3: Giải thích kết quả.','Bước 4: Viết báo cáo thực hành.'],['Nước được vận chuyển trong thân qua mạch nào? (Mạch gỗ)','Hơi nước thoát ra chủ yếu qua bộ phận nào? (Lá – khí khổng)'])});

them({id:'m2khtn_7_huongsang',lop:[7],bai:'Bài 33',ten:'Tính hướng sáng của cây',
 mota:'Kéo bóng đèn sang trái hoặc phải rồi bấm Chạy. Ngọn cây sinh trưởng uốn cong về phía có ánh sáng (hướng sáng dương), còn rễ mọc hướng xuống đất (hướng trọng lực). Đây là cảm ứng ở thực vật.',kt:[640,340],hoatHinh:true,
 trangthai:()=>({den:[520,70],g:0,h:0.2}),
 buoc:(v,st,dt)=>{const muc=Math.atan2(st.den[0]-320,230-st.den[1]);st.g+=(Math.max(-1.1,Math.min(1.1,muc))-st.g)*dt*0.4;st.h=Math.min(1,st.h+dt*0.08)},
 ve:(v,st)=>{let s=R(0,230,640,110,'#d7ccc8','none',0,0)+R(270,200,100,40,'#8d6e63','#4e342e',4,1.5);
  s+=C(st.den[0],st.den[1],18,'#fff59d','#f9a825',2);for(let i=0;i<8;i++){const a=i/8*2*Math.PI;s+=L(st.den[0]+22*Math.cos(a),st.den[1]+22*Math.sin(a),st.den[0]+32*Math.cos(a),st.den[1]+32*Math.sin(a),'#f9a825',2)}
  const Lc=60+100*st.h;let x=320,y=200,pts=[[x,y]];for(let i=1;i<=20;i++){const a=st.g*(i/20);x+=Lc/20*Math.sin(a);y-=Lc/20*Math.cos(a);pts.push([x,y])}s+=K.gap(pts,{m:'#558b2f',w:5});
  s+=EL(x+8*Math.cos(st.g),y+8*Math.sin(st.g),12,6,'#7cb342','#33691e',1)+EL(x-8*Math.cos(st.g),y-8*Math.sin(st.g),12,6,'#7cb342','#33691e',1);
  s+=P('M320 240 q-4 30 0 60 M320 260 q-20 10 -30 30 M320 270 q18 10 26 28','none','#795548',2.5)+T(400,300,'rễ hướng xuống (hướng trọng lực)',{a:'start',c:12,m:'#5d4037'});
  s+=T(320,24,'Kéo bóng đèn (vòng tròn vàng) đến vị trí mới',{c:13,dam:1});return s},
 diem:[{id:'den',vitri:(v,st)=>st.den,keo:(v,st,x,y)=>{st.den=[kep(x,30,610),kep(y,40,180)]}}],
 so:(v,st)=>[['Góc uốn của ngọn',so(st.g*180/Math.PI,0)+'°'],['Phía ánh sáng',st.den[0]<300?'bên trái':st.den[0]>340?'bên phải':'phía trên'],['Kiểu cảm ứng','Hướng sáng dương']],
 gv:G('Phát biểu được khái niệm cảm ứng ở sinh vật; lấy được ví dụ về tính hướng sáng, hướng trọng lực ở thực vật.',['Ngọn cây uốn về phía nào? Vì sao?','Nếu đổi vị trí đèn sang phía bên kia thì ngọn cây thế nào?','Rễ cây có hướng về ánh sáng không?','Ứng dụng hiểu biết này khi trồng cây trong nhà?'],['Bước 1: Đặt đèn bên phải, chạy, quan sát.','Bước 2: Kéo đèn sang trái, chạy tiếp.','Bước 3: Nhận xét về hướng mọc của ngọn và rễ.','Bước 4: Liên hệ xoay chậu cây đặt cạnh cửa sổ.'],['Ngọn cây hướng về đâu? (Về phía ánh sáng)','Rễ cây mọc theo hướng nào? (Hướng xuống đất – trọng lực)'])});

PL({id:'m2khtn_7_taptinh',lop:[7],bai:'Bài 33',ten:'Tập tính bẩm sinh và tập tính học được',
 mota:'Kéo mỗi ví dụ vào nhóm phù hợp. Tập tính bẩm sinh sinh ra đã có, đặc trưng cho loài; tập tính học được hình thành trong quá trình sống qua học tập, rút kinh nghiệm.',
 nhom:['Tập tính bẩm sinh','Tập tính học được'],
 muc:[['Nhện giăng tơ bắt mồi',0],['Ve sầu kêu vào mùa hè',0],['Chim di cư khi trời lạnh',0],['Thú con bú sữa mẹ',0],['Chó chạy đến khi nghe gọi tên',1],['Khỉ làm xiếc',1],['Chuột tránh bẫy sau khi bị mắc bẫy',1],['Học sinh dừng xe khi đèn đỏ',1]],
 gv:G('Nêu được khái niệm tập tính ở động vật, phân biệt tập tính bẩm sinh và tập tính học được, lấy ví dụ.',['Tập tính bẩm sinh có thay đổi được không?','Vì sao chó nghe gọi tên thì chạy đến?','Tập tính học được có ý nghĩa gì?','Con người ứng dụng tập tính học được của động vật như thế nào?'],['Bước 1: Xem các ví dụ hành vi của động vật.','Bước 2: HS xếp ví dụ.','Bước 3: Kiểm tra, giải thích.','Bước 4: HS tự lấy thêm ví dụ.'],['Nhện giăng tơ là tập tính gì? (Bẩm sinh)','Dừng xe khi gặp đèn đỏ là tập tính gì? (Học được)'])});

them({id:'m2khtn_7_vongdoi',lop:[7],bai:'Bài 36',ten:'Vòng đời của bướm – phát triển qua biến thái',
 mota:'Kéo thanh giai đoạn hoặc bấm Chạy. Bướm phát triển qua biến thái hoàn toàn: trứng → sâu (ấu trùng) → nhộng → bướm trưởng thành; ấu trùng có hình dạng, cấu tạo rất khác con trưởng thành.',kt:[640,340],hoatHinh:true,
 tham:{g:{min:0,max:3,buoc:1,mac:0,ten:'Giai đoạn (0–3)'}},
 trangthai:()=>({c:0}),buoc:(v,st,dt)=>{st.c+=dt*0.5;if(st.c>=1){st.c=0;v.g=(v.g+1)%4}},
 ve:(v,st)=>{const ten=['Trứng','Sâu (ấu trùng)','Nhộng','Bướm trưởng thành'],mt=['Bướm đẻ trứng trên lá cây','Sâu ăn lá, lớn nhanh, lột xác nhiều lần','Nhộng không ăn, biến đổi bên trong vỏ','Bướm hút mật, sinh sản'];let s=T(320,24,'Giai đoạn: '+ten[v.g],{c:16,dam:1,m:'#c62828'});
  const vt=[[320,72],[470,165],[320,252],[170,165]];
  for(let i=0;i<4;i++){const [x,y]=vt[i],[x2,y2]=vt[(i+1)%4];s+=MUI(x+(x2-x)*0.3,y+(y2-y)*0.3,x+(x2-x)*0.7,y+(y2-y)*0.7,'#90a4ae',2);const on=i===v.g;s+=C(x,y,44,on?'#fff8e1':'#fafafa',on?'#f9a825':'#cfd8dc',on?3:1.2);
   if(i===0)for(let k=0;k<5;k++)s+=C(x-16+k*8,y+(k%2)*6,5,'#fff9c4','#bdb76b',1);
   if(i===1){for(let k=0;k<6;k++)s+=C(x-25+k*10,y+3*Math.sin(k),7,'#8bc34a','#33691e',1);s+=C(x+32,y,7,'#33691e')}
   if(i===2)s+=EL(x,y,12,26,'#a1887f','#4e342e',1.5)+L(x,y-26,x,y-36,'#4e342e',2);
   if(i===3)s+=EL(x-15,y-8,16,12,'#ff9800','#e65100',1.2)+EL(x+15,y-8,16,12,'#ff9800','#e65100',1.2)+EL(x-11,y+10,10,8,'#ffb74d','#e65100',1)+EL(x+11,y+10,10,8,'#ffb74d','#e65100',1)+EL(x,y,3,14,'#3e2723','none',0);
   s+=T(x,y+60,ten[i],{c:12,dam:on?1:0})}
  s+=R(470,270,160,56,'#f5f9ff','#90a4ae',8,1)+TN(550,292,mt[v.g],26,{c:11.5});return s},
 so:v=>[['Giai đoạn',['Trứng','Sâu','Nhộng','Bướm'][v.g]],['Kiểu phát triển','Biến thái hoàn toàn'],['Ăn lá cây',v.g===1?'Có (gây hại cây)':'Không']],
 gv:G('Nêu được khái niệm sinh trưởng và phát triển; trình bày được các giai đoạn trong vòng đời của động vật phát triển qua biến thái.',['Bướm trải qua mấy giai đoạn trong vòng đời?','Giai đoạn nào gây hại cho cây trồng?','Biến thái hoàn toàn khác biến thái không hoàn toàn thế nào?','Diệt sâu hại nên tác động vào giai đoạn nào?'],['Bước 1: Chạy vòng đời, HS gọi tên từng giai đoạn.','Bước 2: Mô tả đặc điểm từng giai đoạn.','Bước 3: Phân biệt sinh trưởng và phát triển qua ví dụ.','Bước 4: Liên hệ phòng trừ sâu hại.'],['Giai đoạn nào của bướm không ăn? (Nhộng)','Bướm phát triển qua kiểu gì? (Biến thái hoàn toàn)'])});

PL({id:'m2khtn_7_vohtinh',lop:[7],bai:'Bài 39',ten:'Các hình thức sinh sản vô tính',
 mota:'Kéo mỗi ví dụ vào hình thức sinh sản vô tính phù hợp. Sinh sản vô tính không có sự kết hợp giữa giao tử đực và giao tử cái; cơ thể con sinh ra từ một phần cơ thể mẹ.',cz:11.5,
 nhom:['Sinh dưỡng (thực vật)','Nảy chồi','Phân mảnh','Trinh sản'],
 muc:[['Củ khoai tây',0],['Lá thuốc bỏng',0],['Thân bò rau má',0],['Thuỷ tức',1],['San hô',1],['Sao biển',2],['Giun dẹp',2],['Ong đực',3],['Rệp cây',3]],
 gv:G('Phát biểu được khái niệm sinh sản vô tính; nêu được các hình thức sinh sản vô tính ở thực vật và động vật; vận dụng nhân giống cây.',['Sinh sản vô tính khác sinh sản hữu tính ở điểm nào?','Sao biển bị cắt rời một cánh có thể tạo thành cá thể mới không?','Ong đực phát triển từ đâu?','Người ta nhân giống cây ăn quả bằng những cách nào?'],['Bước 1: Quan sát hình ảnh các hình thức sinh sản.','Bước 2: HS xếp ví dụ.','Bước 3: Kiểm tra, nêu đặc điểm từng hình thức.','Bước 4: Liên hệ giâm, chiết, ghép cành.'],['Thuỷ tức sinh sản vô tính bằng cách nào? (Nảy chồi)','Trồng khoai tây bằng củ là hình thức gì? (Sinh sản sinh dưỡng)'])});

SX({id:'m2khtn_7_huutinh',lop:[7],bai:'Bài 40',ten:'Sinh sản hữu tính ở thực vật có hoa',
 mota:'Bấm các giai đoạn theo đúng trình tự sinh sản hữu tính ở thực vật có hoa: tạo giao tử → thụ phấn → thụ tinh → hình thành hạt và quả.',
 de:'Sắp xếp các giai đoạn sinh sản hữu tính ở cây có hoa',
 ds:['Tạo giao tử: giao tử đực trong hạt phấn, giao tử cái trong noãn','Thụ phấn: hạt phấn được chuyển đến đầu nhuỵ (nhờ gió, côn trùng, con người)','Hạt phấn nảy mầm thành ống phấn, xuyên qua vòi nhuỵ vào bầu nhuỵ','Thụ tinh: giao tử đực kết hợp với giao tử cái tạo thành hợp tử','Noãn phát triển thành hạt, bầu nhuỵ phát triển thành quả'],
 nn:['Tạo giao tử','Thụ phấn','Ống phấn mọc','Thụ tinh','Tạo hạt và quả'],kl:'Giao tử → thụ phấn → ống phấn → thụ tinh → hạt, quả.',
 gv:G('Mô tả được các bộ phận của hoa và quá trình sinh sản hữu tính ở thực vật có hoa; phân biệt thụ phấn và thụ tinh.',['Thụ phấn là gì? Có những cách thụ phấn nào?','Thực chất của thụ tinh là gì?','Bộ phận nào của hoa phát triển thành quả? thành hạt?','Vì sao quả chuối nhà không có hạt?'],['Bước 1: Quan sát cấu tạo hoa (nhị, nhuỵ).','Bước 2: HS sắp xếp các giai đoạn.','Bước 3: Phân biệt thụ phấn – thụ tinh.','Bước 4: Liên hệ thụ phấn bổ sung cho cây trồng.'],['Hạt do bộ phận nào phát triển thành? (Noãn sau thụ tinh)','Quả do bộ phận nào phát triển thành? (Bầu nhuỵ)'])});
/* =================== KHTN 8 =================== */
them({id:'m2khtn_8_ongdong',lop:[8],bai:'Bài 1',ten:'Đọc thể tích chất lỏng trong ống đong',
 mota:'Kéo thể tích nước và vị trí mắt. Đặt ống đong thẳng đứng, đặt mắt ngang với mặt chất lỏng, đọc theo vạch gần nhất với đáy mặt khum. Nhìn từ trên xuống đọc thành lớn hơn, nhìn từ dưới lên đọc thành nhỏ hơn giá trị thật.',kt:[640,360],
 tham:{V:{min:10,max:95,buoc:1,mac:42,ten:'Thể tích thật',dv:'mL'},m:{min:-1,max:1,buoc:1,mac:0,ten:'Mắt (−1 dưới, 0 ngang, 1 trên)'}},
 ve:(v)=>{let s='';const x0=200,y0=320,h=2.6,yv=V=>y0-V*h;s+=R(x0-30,y0-100*h-10,60,100*h+10,'rgba(227,242,253,.4)','#546e7a',3,2)+R(x0-50,y0,100,10,'#90a4ae','#546e7a',2,1.5);
  for(let i=0;i<=100;i+=2){const y=yv(i);s+=L(x0+30-(i%10===0?18:i%5===0?12:7),y,x0+30,y,'#263238',i%10===0?1.4:0.8);if(i%10===0&&i>0)s+=T(x0+36,y+4,String(i),{a:'start',c:11})}
  const ym=yv(v.V);s+=P(`M${x0-29} ${ym-5} Q${x0} ${ym+5} ${x0+29} ${ym-5} L${x0+29} ${y0} L${x0-29} ${y0} Z`,'rgba(100,181,246,.55)','none',0)+P(`M${x0-29} ${ym-5} Q${x0} ${ym+5} ${x0+29} ${ym-5}`,'none','#1565c0',1.5);
  const ey=kep(ym-v.m*70,20,330),ex=400;s+=EL(ex,ey,16,10,'#fff','#37474f',1.5)+C(ex-6,ey,5,'#37474f');s+=L(ex-16,ey,x0+30,ym,'#e53935',1.4,'5 4');
  const doc=v.V+v.m*4;s+=L(x0+30,ym+(ex-x0-30)*0,x0+60,ym,'#e53935',0);
  const yd=ey+(ym-ey)*((ex-16-(x0+30))/(ex-16-(x0+30)))+0;const yv2=ym+(ym-ey)*(30/(ex-16-x0-30))*0;
  s+=T(530,100,'Mắt '+['nhìn từ dưới lên','ngang mặt chất lỏng','nhìn từ trên xuống'][v.m+1],{c:14,dam:1,m:v.m===0?'#2e7d32':'#c62828'});
  s+=T(530,130,'Số đọc: '+so(doc,0)+' mL',{c:18,dam:1})+T(530,158,v.m===0?'Đúng giá trị thật':'Sai lệch: '+(v.m>0?'+':'−')+'4 mL (mô hình)',{c:13,m:v.m===0?'#2e7d32':'#c62828'});
  s+=T(530,290,'Đọc theo vạch ngang với',{c:12})+T(530,306,'đáy mặt khum',{c:12,dam:1});return s},
 so:v=>[['Thể tích thật',v.V+' mL'],['Số đọc',so(v.V+v.m*4,0)+' mL'],['Cách đặt mắt',v.m===0?'Đúng':'Sai']],
 gv:G('Nhận biết và sử dụng đúng một số dụng cụ đo thể tích trong phòng thí nghiệm (ống đong).',['Vì sao mặt nước trong ống đong cong xuống (mặt khum)?','Đặt mắt thế nào để đọc đúng?','Nhìn từ trên xuống thì kết quả lớn hơn hay nhỏ hơn?','Độ chia nhỏ nhất của ống đong này là bao nhiêu?'],['Bước 1: Xác định giới hạn đo, độ chia nhỏ nhất.','Bước 2: Đặt mắt ngang, đọc thể tích.','Bước 3: Đổi vị trí mắt, so sánh sai lệch.','Bước 4: Rút ra quy tắc đọc thể tích.'],['Đọc thể tích nước theo vị trí nào của mặt khum? (Đáy mặt khum)','Độ chia nhỏ nhất của ống đong trên? (2 mL)'])});

them({id:'m2khtn_8_phanung',lop:[8],bai:'Bài 2',ten:'Diễn biến của phản ứng hoá học',
 mota:'Kéo tiến trình phản ứng 2H₂ + O₂ → 2H₂O. Trong phản ứng, liên kết giữa các nguyên tử trong phân tử chất đầu bị phá vỡ, các nguyên tử liên kết lại theo cách khác tạo thành phân tử chất mới; số nguyên tử mỗi nguyên tố được giữ nguyên.',kt:[640,320],
 tham:{x:{min:0,max:1,buoc:0.05,mac:0,ten:'Tiến trình'}},
 ve:(v)=>{let s='';const x=v.x;const H=[[100,110],[150,110],[100,210],[150,210]],O=[[300,140],[350,140]];const Hs=[[430,120],[490,120],[430,220],[490,220]],Os=[[460,150],[460,250]];
  const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];const u=Math.max(0,(x-0.3)/0.7),tach=Math.min(1,x/0.3);
  const ph=H.map((p,i)=>{const c=[p[0]+(i%2?18:-18)*tach,p[1]];return lerp(c,Hs[i],u)}),po=O.map((p,i)=>{const c=[p[0]+(i?18:-18)*tach,p[1]];return lerp(c,Os[i],u)});
  if(x<0.05){s+=L(ph[0][0],ph[0][1],ph[1][0],ph[1][1],'#9e9e9e',6)+L(ph[2][0],ph[2][1],ph[3][0],ph[3][1],'#9e9e9e',6)+L(po[0][0],po[0][1],po[1][0],po[1][1],'#9e9e9e',6)}
  if(x>0.95){[0,1].forEach(k=>{s+=L(po[k][0],po[k][1],ph[2*k][0],ph[2*k][1],'#9e9e9e',6)+L(po[k][0],po[k][1],ph[2*k+1][0],ph[2*k+1][1],'#9e9e9e',6)})}
  ph.forEach(p=>{s+=C(p[0],p[1],15,'#eceff1','#607d8b',1.5)+T(p[0],p[1]+5,'H',{c:13,dam:1})});po.forEach(p=>{s+=C(p[0],p[1],22,'#ef5350','#b71c1c',1.5)+T(p[0],p[1]+5,'O',{c:14,dam:1,m:'#fff'})});
  s+=T(320,26,x<0.05?'Chất đầu: 2 phân tử H₂ và 1 phân tử O₂':x<0.95?'Liên kết cũ bị phá vỡ, các nguyên tử sắp xếp lại…':'Sản phẩm: 2 phân tử H₂O (liên kết mới hình thành)',{c:15,dam:1,m:x>0.95?'#2e7d32':'#37474f'});
  s+=R(40,280,560,30,'#fafafa','#cfd8dc',6,1)+T(180,300,'Số nguyên tử H: 4 → 4',{c:13,dam:1,m:'#1565c0'})+T(350,300,'Số nguyên tử O: 2 → 2',{c:13,dam:1,m:'#1565c0'})+T(510,300,'(được bảo toàn)',{c:13,m:'#1565c0'});return s},
 so:v=>[['Tiến trình',so(v.x*100,0)+'%'],['Phân tử H₂ còn lại',v.x<0.05?'2':'0'],['Phân tử H₂O tạo thành',v.x>0.95?'2':'0'],['Tổng số nguyên tử','6 (không đổi)']],
 gv:G('Nêu được khái niệm phản ứng hoá học, chất đầu, sản phẩm; nêu được diễn biến của phản ứng (sự sắp xếp lại các nguyên tử).',['Trong phản ứng, cái gì thay đổi, cái gì giữ nguyên?','Vì sao tổng khối lượng các chất không đổi?','Chất đầu và sản phẩm của phản ứng này là gì?','Dấu hiệu nhận biết phản ứng hoá học xảy ra?'],['Bước 1: Quan sát chất đầu ở 0%.','Bước 2: Kéo từ từ đến 100%, mô tả sự thay đổi liên kết.','Bước 3: Đếm số nguyên tử trước và sau.','Bước 4: Liên hệ định luật bảo toàn khối lượng (Bài 5).'],['Trong phản ứng, nguyên tử có bị mất đi không? (Không)','Sản phẩm của phản ứng giữa hydrogen và oxygen? (Nước)'])});

PL({id:'m2khtn_8_bienDoi',lop:[8],bai:'Bài 2',ten:'Biến đổi vật lí và biến đổi hoá học',
 mota:'Kéo mỗi hiện tượng vào nhóm phù hợp. Biến đổi vật lí không tạo thành chất mới; biến đổi hoá học (phản ứng hoá học) có chất mới tạo thành.',
 nhom:['Biến đổi vật lí','Biến đổi hoá học'],
 muc:[['Nước đá tan thành nước lỏng',0],['Hoà tan muối ăn vào nước',0],['Cồn để trong lọ hở bay hơi',0],['Đập đá vôi thành đá nhỏ',0],['Đốt cháy cồn',1],['Nung đá vôi thành vôi sống',1],['Sắt bị gỉ',1],['Thức ăn bị ôi thiu',1],['Cơm nhai lâu có vị ngọt',1]],
 gv:G('Phân biệt được biến đổi vật lí và biến đổi hoá học; nêu được dấu hiệu có chất mới tạo thành.',['Dấu hiệu nào cho biết có chất mới?','Hoà tan muối vào nước có tạo chất mới không?','Vì sao nung đá vôi là biến đổi hoá học?','Cơm nhai lâu có vị ngọt chứng tỏ điều gì?'],['Bước 1: Nêu khái niệm hai loại biến đổi.','Bước 2: HS xếp hiện tượng.','Bước 3: Kiểm tra, giải thích các thẻ sai.','Bước 4: HS tìm ví dụ trong nhà bếp.'],['Cồn bay hơi là biến đổi gì? (Vật lí)','Sắt bị gỉ là biến đổi gì? (Hoá học)'])});

them({id:'m2khtn_8_tinhpt',lop:[8],bai:'Bài 6',ten:'Tính theo phương trình hoá học: Zn + 2HCl',
 mota:'Kéo khối lượng kẽm (Zn) cho vào dung dịch HCl dư và hiệu suất phản ứng. Zn + 2HCl → ZnCl₂ + H₂. Số mol Zn = m : 65; theo phương trình số mol H₂ = số mol Zn; thể tích H₂ ở 25 °C, 1 bar: V = n × 24,79 (L). Thực tế thu được = lí thuyết × H%.',kt:[640,330],hoatHinh:true,
 tham:{m:{min:0.65,max:13,buoc:0.65,mac:3.25,ten:'Khối lượng Zn',dv:'g'},H:{min:50,max:100,buoc:5,mac:100,ten:'Hiệu suất',dv:'%'}},
 trangthai:()=>({x:0}),khiDoi:(v,st)=>{st.x=0},buoc:(v,st,dt)=>{st.x=Math.min(1,st.x+dt*0.3)},
 ve:(v,st,t)=>{const n=v.m/65,V=n*24.79*v.H/100;let s=T(320,26,'Zn + 2HCl → ZnCl₂ + H₂↑',{c:18,dam:1,m:'#6a1b9a'});
  s+=COC(60,120,140,160,0.75,'rgba(200,230,201,.6)','dung dịch HCl');const con=1-st.x;s+=R(110,268-14*Math.sqrt(v.m/13)*con,40*Math.sqrt(con)+0.1,14*Math.sqrt(v.m/13)*con+0.1,'#9e9e9e','#616161',2,1);
  if(st.x<1)for(let i=0;i<8;i++){const y=260-((t*60+i*20)%130);s+=C(120+((i*17)%40),y,3,'#fff','#90a4ae',1)}
  s+=P('M130 120 L130 90 L300 90 L300 240','none','#546e7a',3)+R(260,100,90,150,'rgba(227,242,253,.5)','#546e7a',2,2);const hk=st.x*V/ (13/65*24.79)*140;s+=R(262,100,86,Math.min(140,hk),'rgba(255,255,255,.95)','#90a4ae',0,1)+T(305,270,'khí H₂ thu được',{c:11});
  s+=R(380,60,240,230,'#f5f9ff','#90a4ae',10,1.2);const r=[['n(Zn) = m : M',so(v.m,2)+' : 65 = '+so(n,3)+' mol'],['Theo PTHH: n(H₂) = n(Zn)',so(n,3)+' mol'],['V(H₂) lí thuyết = n × 24,79',so(n*24.79,3)+' L'],['V(H₂) thực tế = V × H%',so(n*24.79,3)+' × '+v.H+'% = '+so(V,3)+' L'],['m(ZnCl₂) = n × 136',so(n*136*v.H/100,2)+' g']];
  r.forEach((q,i)=>{s+=T(392,88+i*42,q[0],{a:'start',c:12,m:'#455a64'})+T(392,106+i*42,q[1],{a:'start',c:13.5,dam:1})});return s},
 so:v=>{const n=v.m/65;return [['n(Zn)',so(n,3)+' mol'],['n(HCl) cần',so(2*n,3)+' mol'],['V(H₂) thu được',so(n*24.79*v.H/100,3)+' L'],['m(ZnCl₂)',so(n*136*v.H/100,2)+' g']]},
 gv:G('Tính được lượng chất trong phương trình hoá học theo số mol, khối lượng, thể tích khí ở điều kiện chuẩn; nêu được khái niệm hiệu suất phản ứng.',['Các bước tính theo phương trình hoá học là gì?','Tỉ lệ số mol Zn và H₂ theo phương trình là bao nhiêu?','1 mol khí ở 25 °C, 1 bar chiếm bao nhiêu lít?','Vì sao hiệu suất thực tế thường nhỏ hơn 100%?'],['Bước 1: Đặt m = 3,25 g, H = 100%, HS tự tính rồi đối chiếu.','Bước 2: Đổi khối lượng, nhận xét quan hệ tỉ lệ thuận.','Bước 3: Giảm hiệu suất, tính lượng thực tế.','Bước 4: Luyện tập bài toán ngược (biết V tìm m).'],['3,25 g Zn tạo ra bao nhiêu lít H₂ (25 °C, 1 bar)? (≈ 1,24 L)','Hiệu suất 80%, 6,5 g Zn cho bao nhiêu lít H₂? (≈ 1,98 L)'])});

them({id:'m2khtn_8_acid',lop:[8],bai:'Bài 8',ten:'Acid tác dụng với kim loại',
 mota:'Chọn kim loại cho vào dung dịch hydrochloric acid (HCl) rồi bấm Chạy. Mg, Zn, Fe phản ứng tạo muối và giải phóng khí hydrogen (sủi bọt) với mức độ khác nhau; Cu không phản ứng với HCl. Dung dịch acid làm quỳ tím chuyển sang màu đỏ.',kt:[640,330],hoatHinh:true,
 tham:{k:{min:0,max:3,buoc:1,mac:0,ten:'Kim loại (0 Mg, 1 Zn, 2 Fe, 3 Cu)'}},
 ve:(v,st,t)=>{const KL=[['Mg','#cfd8dc',1,'MgCl₂'],['Zn','#b0bec5',0.6,'ZnCl₂'],['Fe','#78909c',0.3,'FeCl₂'],['Cu','#d84315',0,'']][v.k];let s=T(320,26,KL[2]?KL[0]+' + 2HCl → '+KL[3]+' + H₂↑':'Cu + HCl → không phản ứng',{c:17,dam:1,m:KL[2]?'#6a1b9a':'#c62828'});
  s+=ONG(220,60,240,0.75,'rgba(200,230,201,.6)',34);s+=R(205,250,30,22,KL[1],'#455a64',3,1.5)+T(220,265,KL[0],{c:11,dam:1,m:v.k===3?'#fff':'#000'});
  const nb=Math.round(KL[2]*24);for(let i=0;i<nb;i++){const y=250-((t*(40+KL[2]*90)+i*37)%170);s+=C(200+((i*13)%40),y,2+((i*7)%3),'rgba(255,255,255,.9)','#90a4ae',1)}
  s+=R(400,70,200,120,'#fafafa','#cfd8dc',8,1)+T(500,95,'Nhúng quỳ tím vào dung dịch',{c:12})+R(470,110,60,20,'#e53935','#b71c1c',3,1)+T(500,150,'Quỳ tím → đỏ',{c:14,dam:1,m:'#c62828'});
  s+=R(400,210,200,70,'#fafafa','#cfd8dc',8,1)+T(500,236,'Mức độ sủi bọt khí',{c:12})+R(420,250,160*KL[2],14,'#42a5f5','none',3,0)+R(420,250,160,14,'none','#bdbdbd',3,1);return s},
 so:v=>{const KL=[['Mg','Mạnh'],['Zn','Vừa'],['Fe','Chậm'],['Cu','Không phản ứng']][v.k];return [['Kim loại',KL[0]],['Mức độ phản ứng',KL[1]],['Khí thoát ra',v.k<3?'Hydrogen (H₂)':'Không có']]},
 gv:G('Nêu được khái niệm acid; tiến hành thí nghiệm và nêu được tính chất hoá học của acid (làm đổi màu quỳ tím, tác dụng với kim loại).',['Khí thoát ra khi cho Zn vào dung dịch HCl là khí gì?','Vì sao Cu không phản ứng với dung dịch HCl?','Kim loại nào phản ứng mạnh nhất trong bốn kim loại?','Không nên đựng acid trong đồ dùng bằng kim loại nào? Vì sao?'],['Bước 1: Nhắc khái niệm acid, thử quỳ tím.','Bước 2: Lần lượt cho từng kim loại vào acid, quan sát bọt khí.','Bước 3: Viết phương trình hoá học.','Bước 4: Rút ra kết luận về tính chất của acid.'],['Dung dịch acid làm quỳ tím chuyển màu gì? (Đỏ)','Fe + 2HCl tạo ra sản phẩm gì? (FeCl₂ và H₂)'])});

PL({id:'m2khtn_8_oxide',lop:[8],bai:'Bài 10',ten:'Phân loại oxide',
 mota:'Kéo mỗi oxide vào loại phù hợp. Oxide base tác dụng với acid; oxide acid tác dụng với base; oxide lưỡng tính tác dụng với cả acid và base; oxide trung tính không tác dụng với acid và base.',cz:12,
 nhom:['Oxide base','Oxide acid','Oxide lưỡng tính','Oxide trung tính'],
 muc:[['CaO',0],['Na₂O',0],['CuO',0],['MgO',0],['CO₂',1],['SO₂',1],['P₂O₅',1],['SO₃',1],['Al₂O₃',2],['ZnO',2],['CO',3],['NO',3]],
 gv:G('Nêu được khái niệm oxide; phân loại oxide theo tính chất hoá học (oxide acid, base, lưỡng tính, trung tính).',['Oxide của kim loại thường thuộc loại nào?','Oxide của phi kim thường thuộc loại nào?','Vì sao CO được gọi là oxide trung tính?','Al₂O₃ có tính chất gì đặc biệt?'],['Bước 1: Nhắc khái niệm oxide.','Bước 2: HS xếp các oxide.','Bước 3: Kiểm tra, viết phương trình minh hoạ.','Bước 4: Gọi tên các oxide.'],['CaO là oxide gì? (Oxide base)','SO₂ là oxide gì? (Oxide acid)'])});

them({id:'m2khtn_8_muoi',lop:[8],bai:'Bài 11',ten:'Phản ứng tạo kết tủa: BaCl₂ + Na₂SO₄',
 mota:'Cốc chứa 20 mL dung dịch Na₂SO₄ 0,1 M. Kéo thể tích dung dịch BaCl₂ 0,1 M nhỏ vào. BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl. Lượng kết tủa trắng tăng dần đến khi Na₂SO₄ phản ứng hết (20 mL BaCl₂), sau đó không tăng nữa.',kt:[640,330],
 tham:{V:{min:0,max:40,buoc:1,mac:10,ten:'V dung dịch BaCl₂',dv:'mL'}},
 ve:(v)=>{const n1=0.1*v.V/1000,n2=0.002,nk=Math.min(n1,n2),mk=nk*233;let s=T(320,26,'BaCl₂ + Na₂SO₄ → BaSO₄↓ (trắng) + 2NaCl',{c:16,dam:1,m:'#6a1b9a'});
  s+=COC(70,100,140,180,(20+v.V)/70,'rgba(227,242,253,.7)','');const kt=Math.min(1,nk/n2);for(let i=0;i<Math.round(kt*60);i++)s+=C(80+((i*37)%120),272-Math.floor(i/12)*4-((i*7)%3),2.4,'#fff','#9e9e9e',0.6);
  s+=T(140,300,'20 mL Na₂SO₄ 0,1 M + '+v.V+' mL BaCl₂',{c:12});
  const ax=K.truc({x0:0,x1:40,y0:0,y1:0.6,X:300,Y:50,W:300,H:200,bx:10,by:0.2,tx:'mL',ty:'g'});s+=ax.s+K.ham(x=>Math.min(0.1*x/1000,n2)*233,ax,{m:'#6a1b9a'})+C(ax.px(v.V),ax.py(mk),5,'#6a1b9a');
  s+=T(450,290,'Khối lượng kết tủa BaSO₄ theo thể tích BaCl₂',{c:12,dam:1});return s},
 so:v=>{const n1=0.1*v.V/1000,n2=0.002,nk=Math.min(n1,n2);return [['n(BaCl₂)',so(n1*1000,1)+' mmol'],['n(Na₂SO₄)','2 mmol'],['m(BaSO₄)',so(nk*233,3)+' g'],['Chất còn dư',n1<n2-1e-9?'Na₂SO₄':n1>n2+1e-9?'BaCl₂':'Không']]},
 gv:G('Nêu được khái niệm muối; trình bày được tính chất hoá học của muối (tác dụng với muối tạo kết tủa) và tính toán đơn giản.',['Kết tủa trắng là chất gì?','Khi nào lượng kết tủa không tăng nữa? Vì sao?','Tính khối lượng kết tủa khi dùng 10 mL BaCl₂.','Phản ứng này dùng để nhận biết ion nào?'],['Bước 1: Viết phương trình phản ứng.','Bước 2: Tăng dần thể tích BaCl₂, quan sát kết tủa và đồ thị.','Bước 3: Xác định điểm phản ứng vừa đủ.','Bước 4: Tính khối lượng kết tủa, chất dư.'],['10 mL BaCl₂ 0,1 M tạo bao nhiêu gam BaSO₄? (0,233 g)','Thêm 30 mL BaCl₂ thì chất nào dư? (BaCl₂)'])});

them({id:'m2khtn_8_phanbon',lop:[8],bai:'Bài 12',ten:'Hàm lượng đạm trong phân bón',
 mota:'Chọn loại phân đạm và khối lượng bón. % N = (14 × số nguyên tử N) : khối lượng phân tử × 100%. Phân urea có hàm lượng nitrogen cao nhất. Cần bón đúng loại, đủ lượng để tránh lãng phí và ô nhiễm.',kt:[640,300],
 tham:{k:{min:0,max:3,buoc:1,mac:0,ten:'Phân (0–3)'},m:{min:1,max:50,buoc:1,mac:10,ten:'Khối lượng phân',dv:'kg'}},
 ve:(v)=>{const P=PB8[v.k],pN=P[2]*14/P[1]*100;let s=T(320,26,P[0]+' – '+P[3],{c:16,dam:1});
  s+=COTNGANG(20,50,380,PB8.map((p,i)=>[p[3],p[2]*14/p[1]*100,i===v.k?'#43a047':'#c5e1a5']),50,'%',{ls:2,lw:130});
  s+=R(420,50,200,170,'#f1f8e9','#81c784',10,1.5)+T(520,78,'%N = '+P[2]+' × 14 : '+P[1],{c:13})+T(520,104,'≈ '+so(pN,2)+'%',{c:18,dam:1,m:'#2e7d32'})+T(520,142,v.m+' kg phân chứa',{c:13})+T(520,172,'≈ '+so(v.m*pN/100,2)+' kg N',{c:18,dam:1,m:'#1565c0'});
  s+=T(320,270,'Để có 10 kg N cần khoảng '+so(1000/pN,1)+' kg '+P[3].toLowerCase(),{c:13,m:'#455a64'});return s},
 so:v=>{const P=PB8[v.k],pN=P[2]*14/P[1]*100;return [['Công thức',P[0]],['Khối lượng phân tử',so(P[1],0)+' amu'],['%N',so(pN,2)+'%'],['Khối lượng N',so(v.m*pN/100,2)+' kg']]},
 gv:G('Nêu được thành phần và vai trò của phân bón (đạm, lân, kali, NPK); tính được hàm lượng nguyên tố dinh dưỡng trong phân bón.',['Phân đạm cung cấp nguyên tố dinh dưỡng nào cho cây?','Vì sao urea được dùng phổ biến?','Bón thừa phân đạm gây hậu quả gì?','Muốn có 10 kg N, cần bao nhiêu kg urea?'],['Bước 1: Nêu vai trò của nitrogen với cây.','Bước 2: Tính %N trong urea cùng HS.','Bước 3: So sánh 4 loại phân trên biểu đồ.','Bước 4: Thảo luận sử dụng phân bón an toàn.'],['%N trong urea CO(NH₂)₂? (≈ 46,67%)','Phân nào có %N thấp nhất trong 4 loại? (Ammonium sulfate)'])});
const PB8=[['CO(NH₂)₂',60,2,'Urea'],['NH₄NO₃',80,2,'Ammonium nitrate'],['NH₄Cl',53.5,1,'Ammonium chloride'],['(NH₄)₂SO₄',132,2,'Ammonium sulfate']];

PL({id:'m2khtn_8_hecoquan',lop:[8],bai:'Bài 30',ten:'Các cơ quan và hệ cơ quan trong cơ thể người',
 mota:'Kéo mỗi cơ quan vào hệ cơ quan mà nó thuộc về. Các hệ cơ quan phối hợp hoạt động, tạo nên một cơ thể thống nhất.',cz:11,
 nhom:['Hệ vận động','Hệ tiêu hoá','Hệ tuần hoàn','Hệ hô hấp','Hệ thần kinh'],
 muc:[['Xương',0],['Cơ',0],['Dạ dày',1],['Ruột non',1],['Tim',2],['Mạch máu',2],['Phổi',3],['Khí quản',3],['Não',4],['Tuỷ sống',4]],
 gv:G('Nêu được tên và chức năng chính của các hệ cơ quan trong cơ thể người.',['Hệ tuần hoàn gồm những cơ quan nào?','Khi chạy, những hệ cơ quan nào phối hợp hoạt động?','Hệ cơ quan nào điều khiển các hệ khác?','Kể tên cơ quan của hệ bài tiết.'],['Bước 1: Quan sát hình cơ thể người.','Bước 2: HS xếp cơ quan vào hệ.','Bước 3: Kiểm tra, nêu chức năng mỗi hệ.','Bước 4: Phân tích ví dụ phối hợp các hệ khi chạy.'],['Phổi thuộc hệ nào? (Hô hấp)','Tuỷ sống thuộc hệ nào? (Thần kinh)'])});

them({id:'m2khtn_8_canhtay',lop:[8],bai:'Bài 31',ten:'Cánh tay là đòn bẩy: lực của cơ bắp tay',
 mota:'Kéo khối lượng vật cầm trên tay và khoảng cách từ khuỷu tay đến chỗ cơ bám. Cẳng tay là đòn bẩy, điểm tựa ở khuỷu tay; cơ bắp tay co kéo xương cẳng tay. Lực cơ F = P × d₂ : d₁ lớn hơn nhiều trọng lượng vật vì d₁ nhỏ.',kt:[640,320],
 tham:{m:{min:1,max:10,buoc:0.5,mac:3,ten:'Khối lượng vật',dv:'kg'},d1:{min:3,max:6,buoc:0.5,mac:4,ten:'Khuỷu → chỗ cơ bám d₁',dv:'cm'}},
 ve:(v)=>{const d2=32,Pv=10*v.m,F=Pv*d2/v.d1;let s='';const ox=150,oy=220,sc=12;
  s+=R(ox-30,60,24,170,'#ffe0b2','#bf360c',10,1.5)+T(ox-48,90,'xương cánh tay',{a:'end',c:11});
  s+=R(ox,oy-8,d2*sc,16,'#ffe0b2','#bf360c',8,1.5)+C(ox,oy,8,'#fff','#263238',2)+T(ox-36,oy+30,'điểm tựa (khuỷu tay)',{a:'end',c:11});
  const xc=ox+v.d1*sc;s+=P(`M${ox-18} 70 Q${ox+30} 120 ${xc} ${oy-8}`,'none','#e53935',9,' stroke-linecap="round" opacity="0.8"')+T(ox+40,110,'cơ bắp tay (co)',{a:'start',c:12,m:'#c62828'});
  s+=MUI(xc,oy-12,xc,oy-12-Math.min(140,F/12),'#c62828',3)+T(xc+8,oy-60,'F = '+so(F,0)+' N',{a:'start',c:13,dam:1,m:'#c62828'});
  const xv=ox+d2*sc;s+=R(xv-16,oy+8,32,26+v.m*2,'#78909c','#37474f',4,1.5)+MUI(xv,oy+36+v.m*2,xv,oy+36+v.m*2+Math.min(36,8+Pv/4),'#1565c0',3)+T(xv+22,oy+40,'P = '+so(Pv,0)+' N',{a:'start',c:13,dam:1,m:'#1565c0'});
  s+=L(ox,oy+18,xc,oy+18,'#6d4c41',1.2)+T((ox+xc)/2,oy+34,'d₁',{c:12})+L(ox,oy+66,xv,oy+66,'#6d4c41',1.2)+T((ox+xv)/2,oy+80,'d₂ = 32 cm',{c:12});return s},
 so:v=>{const P=10*v.m,F=P*32/v.d1;return [['Trọng lượng vật P',so(P,0)+' N'],['Lực cơ F = P·d₂ : d₁',so(F,0)+' N'],['F gấp P',so(F/P,1)+' lần']]},
 gv:G('Nêu được chức năng của hệ vận động; vận dụng hiểu biết về đòn bẩy để giải thích sự vận động của cơ thể.',['Điểm tựa của đòn bẩy cẳng tay ở đâu?','Vì sao lực cơ bắp tay lớn hơn trọng lượng vật?','Đòn bẩy này có lợi gì nếu không lợi về lực?','Vì sao cần mang vác vừa sức, đúng tư thế?'],['Bước 1: Xác định điểm tựa, điểm đặt lực cơ, điểm đặt trọng lượng.','Bước 2: Tăng khối lượng vật, quan sát lực cơ.','Bước 3: Thay đổi d₁, nhận xét.','Bước 4: Liên hệ tư thế mang vác an toàn.'],['Cầm vật 3 kg, d₁ = 4 cm, d₂ = 32 cm thì lực cơ bằng? (240 N)','Đòn bẩy cẳng tay lợi về gì? (Lợi về đường đi, tốc độ cử động)'])});

them({id:'m2khtn_8_tieuhoa',lop:[8],bai:'Bài 32',ten:'Hành trình của thức ăn trong ống tiêu hoá',
 mota:'Bấm Chạy hoặc kéo vị trí viên thức ăn. Thức ăn lần lượt qua miệng, thực quản, dạ dày, ruột non, ruột già; ở mỗi cơ quan thức ăn được biến đổi cơ học và/hoặc hoá học. Ruột non là nơi tiêu hoá hoá học và hấp thụ chất dinh dưỡng chủ yếu.',kt:[640,380],hoatHinh:true,
 tham:{p:{min:0,max:5,buoc:1,mac:0,ten:'Cơ quan (0–5)'}},
 trangthai:()=>({u:0}),buoc:(v,st,dt)=>{st.u+=dt*0.35;if(st.u>=1){st.u=0;v.p=(v.p+1)%6}},
 ve:(v,st)=>{const D=TH8;let s='';const pts=[[150,50],[150,120],[160,175],[230,190],[180,240],[230,260],[180,290],[260,300],[290,250],[290,190],[230,180],[160,320],[160,350]];
  s+=P('M150 30 L150 160','none','#f8bbd0',14,' stroke-linecap="round"')+EL(150,40,30,16,'#f48fb1','#ad1457',1.5)+P('M150 160 Q140 210 210 200 Q260 190 250 160 Q230 140 190 150','#f8bbd0','#ad1457',2);
  s+=P('M210 205 q-60 10 -20 30 q60 10 0 25 q-60 10 0 25 q60 10 0 20','none','#f06292',8,' stroke-linecap="round"')+P('M240 300 L290 300 L290 190 L120 190 L120 330 L150 330 L150 355','none','#ce93d8',13,' stroke-linejoin="round" opacity="0.8"');
  const pos=[[150,40],[150,110],[205,178],[215,250],[290,245],[150,350]];const pp=pos[v.p],pn=pos[(v.p+1)%6];const x=pp[0]+(pn[0]-pp[0])*Math.min(1,st.u*1.2)*(v.p<5?1:0),y=pp[1]+(pn[1]-pp[1])*Math.min(1,st.u*1.2)*(v.p<5?1:0);s+=C(x,y,8,'#ffb300','#e65100',1.5);
  let yy=46;D.forEach((d,i)=>{s+=T(330,yy,(i+1)+'. '+d[0],{a:'start',c:13.5,dam:1,m:i===v.p?'#c62828':'#37474f'});if(i===v.p){s+=TN(345,yy+18,d[1],40,{a:'start',c:11.5,m:'#455a64',lh:14});yy+=18+ngat(d[1],40).length*14+12}else yy+=34});
  return s},
 so:v=>[['Cơ quan',TH8[v.p][0]],['Biến đổi cơ học',TH8[v.p][2]],['Biến đổi hoá học',TH8[v.p][3]]],
 gv:G('Nêu được chức năng của hệ tiêu hoá; trình bày được quá trình tiêu hoá ở các cơ quan của ống tiêu hoá.',['Ở miệng thức ăn được biến đổi như thế nào?','Vì sao nói ruột non là nơi tiêu hoá quan trọng nhất?','Dạ dày tiết ra dịch gì?','Vì sao cần nhai kĩ, ăn uống đúng giờ?'],['Bước 1: Chạy toàn bộ hành trình.','Bước 2: Dừng ở từng cơ quan, HS nêu biến đổi cơ học, hoá học.','Bước 3: Hoàn thành bảng tóm tắt.','Bước 4: Liên hệ thói quen ăn uống khoa học.'],['Chất dinh dưỡng được hấp thụ chủ yếu ở đâu? (Ruột non)','Ở miệng có enzyme gì? (Amylase trong nước bọt)'])});
const TH8=[['Khoang miệng','Răng nghiền nhỏ, lưỡi đảo trộn; enzyme amylase trong nước bọt biến đổi một phần tinh bột thành đường.','Có','Một phần tinh bột'],['Thực quản','Co bóp đẩy thức ăn xuống dạ dày.','Đẩy thức ăn','Không'],['Dạ dày','Co bóp nhào trộn; dịch vị (có enzyme pepsin) biến đổi một phần protein.','Có','Một phần protein'],['Ruột non','Dịch tuỵ, dịch ruột, mật biến đổi thức ăn thành chất đơn giản; hấp thụ chất dinh dưỡng qua lông ruột.','Có','Hoàn toàn'],['Ruột già','Hấp thụ lại nước, hình thành phân.','Ít','Không đáng kể'],['Hậu môn','Thải phân ra ngoài.','Không','Không']];

them({id:'m2khtn_8_tuanhoan',lop:[8],bai:'Bài 33',ten:'Vòng tuần hoàn lớn và vòng tuần hoàn nhỏ',
 mota:'Bấm Chạy để theo dõi các hạt máu. Vòng tuần hoàn nhỏ: tâm thất phải → động mạch phổi → phổi (trao đổi khí, máu giàu O₂) → tĩnh mạch phổi → tâm nhĩ trái. Vòng tuần hoàn lớn: tâm thất trái → động mạch chủ → các cơ quan (cung cấp O₂) → tĩnh mạch chủ → tâm nhĩ phải.',kt:[640,380],hoatHinh:true,
 tham:{n:{min:50,max:150,buoc:5,mac:75,ten:'Nhịp tim',dv:'lần/phút'}},
 ve:(v,st,t)=>{let s='';const tim=[320,190];
  s+=R(250,150,70,40,'#90caf9','#1565c0',6,1.5)+R(320,150,70,40,'#ef9a9a','#c62828',6,1.5)+R(250,190,70,50,'#64b5f6','#0d47a1',6,1.5)+R(320,190,70,50,'#e57373','#b71c1c',6,1.5);
  s+=T(285,174,'TN phải',{c:10})+T(355,174,'TN trái',{c:10})+T(285,220,'TT phải',{c:10,m:'#fff'})+T(355,220,'TT trái',{c:10,m:'#fff'});
  s+=EL(320,50,120,30,'#f8bbd0','#ad1457',1.5)+T(320,46,'Phổi (máu nhận O₂, thải CO₂)',{c:11.5});s+=R(200,320,240,46,'#fff3e0','#e65100',8,1.5)+T(320,356,'Các cơ quan (nhận O₂, thải CO₂)',{c:11.5});
  const nho=[[285,240],[200,240],[200,70],[220,70],[420,70],[440,70],[440,160],[390,170]],lon=[[355,240],[460,240],[460,330],[440,330],[200,330],[180,330],[180,160],[250,170]];
  s+=K.gap(nho.slice(0,3),{m:'#1565c0',w:5})+K.gap(nho.slice(4),{m:'#c62828',w:5})+K.gap(lon.slice(0,3),{m:'#c62828',w:5})+K.gap(lon.slice(4),{m:'#1565c0',w:5});
  const di=(pts,u)=>{let Lt=0;const seg=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(l);Lt+=l}let d=u*Lt;for(let i=0;i<seg.length;i++){if(d<=seg[i]){const k=d/seg[i];return [pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k,i]}d-=seg[i]}return [...pts[pts.length-1],seg.length-1]};
  const tc=v.n/75*0.12;for(let i=0;i<6;i++){const a=di(nho,(t*tc+i/6)%1),b=di(lon,(t*tc+i/6)%1);s+=C(a[0],a[1],5,a[2]>=3?'#e53935':'#1e88e5','#fff',1)+C(b[0],b[1],5,b[2]>=3?'#1e88e5':'#e53935','#fff',1)}
  s+=T(110,120,'Vòng nhỏ',{c:13,dam:1,m:'#6a1b9a'})+T(520,290,'Vòng lớn',{c:13,dam:1,m:'#6a1b9a'});s+=C(500,40,6,'#e53935')+T(510,44,'máu giàu O₂',{a:'start',c:11})+C(500,62,6,'#1e88e5')+T(510,66,'máu nghèo O₂',{a:'start',c:11});return s},
 so:v=>[['Nhịp tim',v.n+' lần/phút'],['Thời gian một chu kì tim',so(60/v.n,2)+' s'],['Vòng nhỏ bắt đầu từ','Tâm thất phải'],['Vòng lớn bắt đầu từ','Tâm thất trái']],
 gv:G('Nêu được chức năng của máu và hệ tuần hoàn; mô tả được đường đi của máu trong vòng tuần hoàn lớn và nhỏ.',['Vòng tuần hoàn nhỏ bắt đầu và kết thúc ở đâu?','Ở phổi máu thay đổi thế nào?','Vì sao thành tâm thất trái dày hơn tâm thất phải?','Khi vận động, nhịp tim thay đổi ra sao? Vì sao?'],['Bước 1: Chỉ các ngăn tim.','Bước 2: Chạy, theo dõi một hạt máu ở vòng nhỏ, rồi vòng lớn.','Bước 3: HS mô tả bằng sơ đồ mũi tên.','Bước 4: Tăng nhịp tim, liên hệ vận động.'],['Máu từ tâm thất trái đi vào mạch nào? (Động mạch chủ)','Máu đi đến phổi là máu giàu hay nghèo O₂? (Nghèo O₂)'])});

them({id:'m2khtn_8_nhommau',lop:[8],bai:'Bài 33',ten:'Nguyên tắc truyền máu theo hệ nhóm máu ABO',
 mota:'Chọn nhóm máu người cho và người nhận. Máu người cho có kháng nguyên bị kháng thể trong huyết tương người nhận “nhận ra” sẽ gây kết dính hồng cầu (nguy hiểm). Nhóm O có thể truyền cho các nhóm khác (với lượng nhỏ), nhóm AB có thể nhận từ các nhóm khác; tốt nhất truyền cùng nhóm máu.',kt:[640,320],
 tham:{c:{min:0,max:3,buoc:1,mac:0,ten:'Người cho (0 O, 1 A, 2 B, 3 AB)'},n:{min:0,max:3,buoc:1,mac:1,ten:'Người nhận (0 O, 1 A, 2 B, 3 AB)'}},
 ve:(v)=>{const NM=['O','A','B','AB'],KN=[[],['A'],['B'],['A','B']],KT=[['α','β'],['β'],['α'],[]];const hop=KN[v.c].every(a=>!KT[v.n].includes(a==='A'?'α':'β'));let s='';
  s+=T(160,30,'Người cho: nhóm '+NM[v.c],{c:15,dam:1})+T(480,30,'Người nhận: nhóm '+NM[v.n],{c:15,dam:1});
  s+=C(160,120,50,'#ef5350','#b71c1c',2)+T(160,126,'KN: '+(KN[v.c].join(', ')||'không'),{c:12,m:'#fff',dam:1})+T(160,190,'kháng nguyên trên hồng cầu',{c:11});
  s+=R(400,80,160,80,'#fff9c4','#f9a825',10,1.5)+T(480,116,'KT: '+(KT[v.n].join(', ')||'không'),{c:14,dam:1})+T(480,140,'(trong huyết tương)',{c:11});s+=MUI(220,120,390,120,'#455a64',3)+T(305,110,'truyền máu',{c:12});
  if(hop){for(let i=0;i<9;i++)s+=C(260+(i%3)*34+((i/3|0)%2)*12,230+(i/3|0)*22,9,'#ef5350','#b71c1c',1)}else{for(let i=0;i<9;i++)s+=C(300+((i*7)%18)-9+(i%3)*9,240+(i/3|0)*10,9,'#c62828','#7f0000',1)}
  s+=T(320,310,hop?'Không xảy ra kết dính hồng cầu → có thể truyền':'Hồng cầu bị kết dính → KHÔNG được truyền',{c:15,dam:1,m:hop?'#2e7d32':'#c62828'});return s},
 so:v=>{const NM=['O','A','B','AB'],KN=[[],['A'],['B'],['A','B']],KT=[[1,1],[0,1],[1,0],[0,0]];const hop=KN[v.c].every(a=>!(a==='A'?KT[v.n][0]:KT[v.n][1]));return [['Cho → Nhận',NM[v.c]+' → '+NM[v.n]],['Kết quả',hop?'Truyền được':'Không truyền được'],['Khuyến nghị','Ưu tiên cùng nhóm máu']]},
 gv:G('Nêu được nguyên tắc truyền máu theo hệ nhóm máu ABO; giải thích được vì sao phải xét nghiệm trước khi truyền máu.',['Nhóm máu O có kháng nguyên nào trên hồng cầu?','Vì sao nhóm A không truyền được cho nhóm B?','Nhóm máu nào có thể nhận máu của tất cả các nhóm?','Vì sao hiến máu là việc làm nhân đạo?'],['Bước 1: Giới thiệu kháng nguyên, kháng thể của 4 nhóm máu.','Bước 2: HS thử các cặp cho – nhận, ghi kết quả vào bảng 4 × 4.','Bước 3: Rút ra sơ đồ truyền máu.','Bước 4: Liên hệ phong trào hiến máu tình nguyện.'],['Nhóm máu A có thể truyền cho nhóm nào? (A, AB)','Nhóm AB có thể nhận máu từ nhóm nào? (O, A, B, AB)'])});

them({id:'m2khtn_8_hohap',lop:[8],bai:'Bài 34',ten:'Cử động hô hấp: hít vào và thở ra',
 mota:'Bấm Chạy, kéo nhịp thở và thể tích khí lưu thông. Khi hít vào, cơ hoành co (hạ xuống), cơ liên sườn ngoài co, lồng ngực mở rộng, không khí vào phổi; khi thở ra các cơ dãn, lồng ngực thu nhỏ, không khí ra ngoài. Lượng khí trao đổi mỗi phút = nhịp thở × thể tích khí lưu thông.',kt:[640,340],hoatHinh:true,
 tham:{f:{min:10,max:40,buoc:1,mac:16,ten:'Nhịp thở',dv:'lần/phút'},Vt:{min:300,max:1500,buoc:50,mac:500,ten:'Khí lưu thông',dv:'mL'}},
 ve:(v,st,t)=>{const ph=Math.sin(t*2*Math.PI*v.f/60),k=0.5+0.5*ph,dv=Math.min(1,v.Vt/1500);let s='';const cx=200,cy=170;const r=1+0.08*k*(0.5+dv);
  s+=P(`M${cx-110*r} ${cy+100} Q${cx-120*r} ${cy-60} ${cx} ${cy-110} Q${cx+120*r} ${cy-60} ${cx+110*r} ${cy+100}`,'#fff3e0','#8d6e63',3);for(let i=0;i<5;i++)s+=P(`M${cx-100*r} ${cy-40+i*30} Q${cx} ${cy-20+i*30-20*r} ${cx+100*r} ${cy-40+i*30}`,'none','#bcaaa4',4);
  s+=L(cx,cy-150,cx,cy-70,'#90a4ae',10)+P(`M${cx} ${cy-70} L${cx-30} ${cy-50} M${cx} ${cy-70} L${cx+30} ${cy-50}`,'none','#90a4ae',7);
  s+=EL(cx-50,cy+5,42*r,62*r,'#f8bbd0','#ad1457',1.5)+EL(cx+50,cy+5,42*r,62*r,'#f8bbd0','#ad1457',1.5);const yh=cy+100+18*k;s+=P(`M${cx-115} ${cy+100} Q${cx} ${yh-40} ${cx+115} ${cy+100}`,'none','#6d4c41',5)+T(cx+130,cy+110,'cơ hoành',{a:'start',c:12});
  s+=(ph>0?MUI(cx,cy-190,cx,cy-155,'#1e88e5',3):MUI(cx,cy-155,cx,cy-190,'#9e9e9e',3))+T(cx+20,cy-178,ph>0?'hít vào':'thở ra',{a:'start',c:13,dam:1,m:ph>0?'#1565c0':'#616161'});
  const ax=K.truc({x0:0,x1:10,y0:-1.2,y1:1.2,X:390,Y:70,W:220,H:160,bx:2,by:1,tx:'s',ty:'',anSo:0});s+=ax.s+K.ham(x=>Math.sin(x*2*Math.PI*v.f/60),ax,{m:'#1565c0',w:2})+T(500,60,'Thể tích lồng ngực theo thời gian',{c:12,dam:1});
  s+=T(500,280,'Khí trao đổi mỗi phút:',{c:13})+T(500,306,v.f+' × '+v.Vt+' mL = '+so(v.f*v.Vt/1000,2)+' L',{c:16,dam:1,m:'#2e7d32'});return s},
 so:v=>[['Nhịp thở',v.f+' lần/phút'],['Khí lưu thông/lần',v.Vt+' mL'],['Thông khí/phút',so(v.f*v.Vt/1000,2)+' L']],
 gv:G('Nêu được chức năng của hệ hô hấp; mô tả được cử động hô hấp (hít vào, thở ra) và ý nghĩa của tập thở sâu.',['Khi hít vào, cơ hoành và lồng ngực thay đổi thế nào?','Vì sao thở sâu, chậm lại hiệu quả hơn thở nông, nhanh?','Tính lượng khí trao đổi trong 1 phút khi thở 18 lần, mỗi lần 400 mL.','Những tác nhân nào gây hại cho hệ hô hấp?'],['Bước 1: Chạy, mô tả cử động hô hấp.','Bước 2: So sánh thở nông nhanh (30 lần × 300 mL) và thở sâu chậm (12 lần × 800 mL).','Bước 3: Tính lượng khí trao đổi mỗi phút.','Bước 4: Liên hệ bảo vệ hệ hô hấp.'],['Khi thở ra cơ hoành thế nào? (Dãn, lồi lên)','16 lần × 500 mL = ? (8 L/phút)'])});

PL({id:'m2khtn_8_baitiet',lop:[8],bai:'Bài 35',ten:'Cơ quan bài tiết và sản phẩm bài tiết',
 mota:'Kéo mỗi sản phẩm vào cơ quan bài tiết ra nó. Thận lọc máu tạo nước tiểu; da tiết mồ hôi; phổi thải khí carbon dioxide, hơi nước.',
 nhom:['Thận','Da','Phổi'],
 muc:[['Nước tiểu',0],['Urea, uric acid (qua nước tiểu)',0],['Mồ hôi',1],['Muối khoáng qua mồ hôi',1],['Khí carbon dioxide',2],['Hơi nước trong hơi thở',2]],
 gv:G('Nêu được chức năng của hệ bài tiết; kể tên cơ quan bài tiết và sản phẩm bài tiết; nêu biện pháp bảo vệ hệ bài tiết.',['Thận có chức năng gì?','Vì sao nói phổi cũng là cơ quan bài tiết?','Uống ít nước kéo dài có hại gì cho thận?','Kể các thói quen tốt bảo vệ hệ bài tiết.'],['Bước 1: Giới thiệu các cơ quan bài tiết.','Bước 2: HS xếp sản phẩm bài tiết.','Bước 3: Kiểm tra, thảo luận vai trò của thận.','Bước 4: Liên hệ bảo vệ hệ bài tiết nước tiểu.'],['Mồ hôi do cơ quan nào bài tiết? (Da)','Cơ quan nào bài tiết CO₂? (Phổi)'])});

them({id:'m2khtn_8_duonghuyet',lop:[8],bai:'Bài 36',ten:'Điều hoà lượng đường trong máu',
 mota:'Kéo lượng tinh bột, đường ăn vào và khả năng tiết insulin, bấm Chạy. Sau bữa ăn, đường huyết tăng → tuyến tuỵ tiết insulin đưa đường vào tế bào và dự trữ, đường huyết trở về mức ổn định (khoảng 3,9–6,4 mmol/L lúc đói). Thiếu insulin → đường huyết cao kéo dài (bệnh tiểu đường).',kt:[640,330],hoatHinh:true,
 tham:{a:{min:0,max:100,buoc:10,mac:60,ten:'Lượng đường ăn vào',dv:'%'},i:{min:0,max:100,buoc:10,mac:100,ten:'Khả năng tiết insulin',dv:'%'}},
 trangthai:()=>({g:5,h:0,d:[[0,5]],ru:0}),khiDoi:(v,st)=>Object.assign(st,{g:5,h:0,d:[[0,5]],ru:0}),
 buoc:(v,st,dt)=>{if(st.h>=8)return;const sb=4;for(let k=0;k<sb;k++){const d=dt*1.2/sb,h=st.h;const vao=v.a/100*20*(h/0.6)*Math.exp(-h/0.6);const ra=v.i/100*1.5*Math.max(0,st.g-5)+(st.g>10?0.3*(st.g-10):0);const glu=st.g<4.5?(4.5-st.g):0;st.g=Math.max(3,st.g+(vao-ra+glu)*d);st.h=h+d}if(st.d.length<800)st.d.push([st.h,st.g])},
 ve:(v,st)=>{let s='';const ax=K.truc({x0:0,x1:8,y0:0,y1:14,X:60,Y:40,W:380,H:240,bx:1,by:2,tx:'giờ',ty:'mmol/L'});s+=R(ax.px(0),ax.py(6.4),380,ax.py(3.9)-ax.py(6.4),'rgba(129,199,132,.25)','none',0,0)+ax.s+T(ax.px(7),ax.py(5.2)+4,'vùng bình thường',{c:10,m:'#2e7d32'});
  const pts=st.d.filter(p=>p[0]<=8).map(p=>[ax.px(p[0]),ax.py(Math.min(14,p[1]))]);if(pts.length>1)s+=K.gap(pts,{m:'#c62828',w:2.4});
  s+=R(460,50,160,230,'#fafafa','#cfd8dc',10,1)+T(540,80,'Đường huyết',{c:13})+T(540,108,so(st.g,1)+' mmol/L',{c:18,dam:1,m:st.g>7.8?'#c62828':'#2e7d32'});
  s+=T(540,150,'Tuyến tuỵ tiết',{c:12})+T(540,172,st.g>6.4?'INSULIN ↑':st.g<4.5?'GLUCAGON ↑':'ổn định',{c:15,dam:1,m:'#6a1b9a'});
  s+=T(540,214,v.i<50?'Thiếu insulin:':'',{c:11.5,m:'#c62828'})+T(540,232,v.i<50?'đường huyết cao kéo dài':'',{c:11.5,m:'#c62828'});return s},
 so:(v,st)=>[['Thời gian sau ăn',so(st.h,1)+' giờ'],['Đường huyết',so(st.g,1)+' mmol/L'],['Trạng thái',st.g>7.8?'Cao':st.g<3.9?'Thấp':'Gần bình thường']],
 gv:G('Nêu được khái niệm môi trường trong và cân bằng môi trường trong; lấy được ví dụ về điều hoà đường huyết.',['Sau bữa ăn đường huyết thay đổi thế nào?','Hormone nào làm giảm đường huyết?','Vì sao người thiếu insulin bị đường huyết cao kéo dài?','Thói quen ăn uống nào giúp phòng bệnh tiểu đường?'],['Bước 1: Chạy với insulin 100%, mô tả đồ thị.','Bước 2: Giảm insulin còn 30%, so sánh.','Bước 3: Giải thích cơ chế điều hoà.','Bước 4: Liên hệ chế độ ăn hạn chế đồ ngọt.'],['Tuyến nào tiết insulin? (Tuyến tuỵ)','Đường huyết thấp, tuỵ tiết hormone gì? (Glucagon)'])});

them({id:'m2khtn_8_phanxa',lop:[8],bai:'Bài 37',ten:'Cung phản xạ: tay chạm vật nóng',
 mota:'Bấm Chạy: xung thần kinh đi từ thụ thể ở da → nơron cảm giác → tuỷ sống (trung ương thần kinh) → nơron vận động → cơ, làm tay rụt lại. Đó là phản xạ – phản ứng của cơ thể trả lời kích thích thông qua hệ thần kinh.',kt:[640,320],hoatHinh:true,
 trangthai:()=>({u:0}),buoc:(v,st,dt)=>{st.u=(st.u+dt*0.35)%1.3},
 ve:(v,st,t)=>{let s='';const u=st.u;const cu=[[120,250],[200,250],[300,200],[330,150],[380,150],[420,200],[500,240],[560,200]];
  s+=R(300,100,110,100,'#ede7f6','#7e57c2',20,1.5)+T(355,96,'tuỷ sống',{c:12,dam:1,m:'#4527a0'});
  s+=K.gap(cu.slice(0,4),{m:'#1e88e5',w:4})+L(330,150,380,150,'#7e57c2',4)+K.gap(cu.slice(4),{m:'#e53935',w:4});
  s+=R(60,250,120,26,'#ffcdd2','#c62828',8,1.5)+T(120,268,'vật nóng',{c:12})+C(120,236,12,'#ffe0b2','#bf360c',1.5)+T(120,300,'① thụ thể ở da',{c:12,dam:1});
  s+=T(220,190,'② nơron cảm giác',{c:12,dam:1,m:'#1565c0'})+T(355,140,'③ trung ương',{c:11,dam:1,m:'#4527a0'})+T(470,190,'④ nơron vận động',{c:12,dam:1,m:'#c62828'})+R(540,190,60,26,'#ffccbc','#bf360c',10,1.5)+T(570,240,'⑤ cơ – tay rụt lại',{c:12,dam:1});
  const di=(pts,k)=>{let Lt=0;const sg=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);sg.push(l);Lt+=l}let d=k*Lt;for(let i=0;i<sg.length;i++){if(d<=sg[i]){const q=d/sg[i];return [pts[i][0]+(pts[i+1][0]-pts[i][0])*q,pts[i][1]+(pts[i+1][1]-pts[i][1])*q]}d-=sg[i]}return pts[pts.length-1]};
  if(u<=1){const p=di(cu,u);s+=C(p[0],p[1],8,'#ffeb3b','#f57f17',2)}
  const rut=u>1?Math.min(1,(u-1)*5):0;s+=MUI(120,236,120-60*rut,236-40*rut,'#bf360c',rut>0?3:0.01);s+=T(320,30,u<0.35?'Kích thích: tay chạm vật nóng':u<0.55?'Xung thần kinh truyền về trung ương':u<1?'Xung thần kinh truyền đến cơ':'Cơ co → tay rụt lại (phản xạ)',{c:15,dam:1});return s},
 so:(v,st)=>[['Giai đoạn',st.u<0.35?'Cảm giác':st.u<0.55?'Trung ương':st.u<1?'Vận động':'Phản ứng'],['Số bộ phận của cung phản xạ','5'],['Loại phản xạ','Không điều kiện']],
 gv:G('Nêu được chức năng của hệ thần kinh; trình bày được cung phản xạ gồm 5 thành phần và lấy ví dụ phản xạ.',['Cung phản xạ gồm những thành phần nào?','Xung thần kinh truyền theo chiều nào?','Nếu nơron vận động bị tổn thương thì điều gì xảy ra?','Kể thêm ví dụ về phản xạ trong đời sống.'],['Bước 1: Chạy, HS gọi tên các thành phần theo thứ tự.','Bước 2: Vẽ sơ đồ cung phản xạ vào vở.','Bước 3: Phân tích phản xạ khác (chạm lá trinh nữ không phải phản xạ thần kinh…).','Bước 4: Liên hệ bảo vệ hệ thần kinh.'],['Trung ương của phản xạ rụt tay nằm ở đâu? (Tuỷ sống)','Cung phản xạ có mấy thành phần? (5)'])});

them({id:'m2khtn_8_canthi',lop:[8],bai:'Bài 37',ten:'Tật cận thị và cách khắc phục',
 mota:'Kéo mức độ cận và bật/tắt kính. Mắt cận: ảnh của vật ở xa hội tụ trước màng lưới nên nhìn mờ. Đeo kính phân kì (thấu kính phân kì) phù hợp làm chùm sáng loe ra trước khi vào mắt, ảnh rơi đúng màng lưới.',kt:[640,300],
 tham:{c:{min:0,max:3,buoc:0.5,mac:2,ten:'Mức độ cận'},k:{min:0,max:1,buoc:1,mac:0,ten:'Đeo kính (0/1)'}},
 ve:(v)=>{let s='';const mx=420,my=150,R0=90,ml=mx+R0;s+=C(mx,my,R0,'#fff8e1','#8d6e63',2)+EL(mx-R0+14,my,10,40,'rgba(144,202,249,.6)','#1565c0',1.5)+P(`M${ml-6} ${my-60} Q${ml+6} ${my} ${ml-6} ${my+60}`,'none','#e53935',4)+T(ml+12,my-60,'màng lưới',{a:'start',c:11,m:'#c62828'});
  const tieu=ml-(v.k?0:v.c*28);const xk=200;
  [-30,-10,10,30].forEach(h=>{const y0=my+h;let s1;if(v.k&&v.c>0){const loe=h*(1+v.c*0.12);s+=L(20,y0,xk,y0,'#f9a825',1.6);s+=L(xk,y0,mx-R0+14,my+loe,'#f9a825',1.6);s1=[mx-R0+14,my+loe]}else{s+=L(20,y0,mx-R0+14,y0,'#f9a825',1.6);s1=[mx-R0+14,y0]}
   s+=L(s1[0],s1[1],tieu,my,'#f9a825',1.6);if(tieu<ml-2)s+=L(tieu,my,ml-4,my+(my-s1[1])*(ml-4-tieu)/(tieu-s1[0]),'#f9a825',1.2,'4 3')});
  if(v.k)s+=P(`M${xk-10} ${my-50} L${xk+10} ${my-50} Q${xk} ${my} ${xk+10} ${my+50} L${xk-10} ${my+50} Q${xk} ${my} ${xk-10} ${my-50} Z`,'rgba(179,229,252,.6)','#0277bd',1.5)+T(xk,my+72,'kính phân kì',{c:12,dam:1,m:'#0277bd'});
  s+=C(tieu,my,4,'#c62828')+T(320,272,(v.c===0||v.k)?'Ảnh rơi đúng màng lưới → nhìn rõ':'Ảnh hội tụ trước màng lưới → nhìn vật ở xa bị mờ',{c:14,dam:1,m:(v.c===0||v.k)?'#2e7d32':'#c62828'});s+=T(80,40,'ánh sáng từ vật ở xa',{c:12});return s},
 so:v=>[['Mức độ cận',so(v.c,1)],['Kính',v.k?'Thấu kính phân kì':'Không đeo'],['Nhìn vật ở xa',(v.c===0||v.k)?'Rõ':'Mờ']],
 gv:G('Nêu được cấu tạo và chức năng của mắt; trình bày được một số bệnh, tật về mắt (cận thị) và cách phòng tránh.',['Vì sao người cận thị nhìn vật ở xa không rõ?','Người cận thị phải đeo kính loại gì?','Thói quen nào dễ gây cận thị?','Biện pháp phòng tránh cận thị là gì?'],['Bước 1: Mắt bình thường (mức cận 0): ảnh rơi trên màng lưới.','Bước 2: Tăng mức cận, quan sát vị trí hội tụ.','Bước 3: Bật kính, nhận xét.','Bước 4: Liên hệ tư thế ngồi học, thời gian dùng điện thoại.'],['Mắt cận nhìn rõ vật ở gần hay ở xa? (Ở gần)','Kính cận là thấu kính gì? (Phân kì)'])});

PL({id:'m2khtn_8_noitiet',lop:[8],bai:'Bài 38',ten:'Tuyến nội tiết và hormone',
 mota:'Kéo mỗi thẻ (hormone hoặc bệnh liên quan) vào tuyến nội tiết phù hợp. Hormone do tuyến nội tiết tiết vào máu, điều hoà các hoạt động của cơ thể; thừa hoặc thiếu hormone đều gây bệnh.',cz:11.5,
 nhom:['Tuyến yên','Tuyến giáp','Tuyến tuỵ','Tuyến trên thận'],
 muc:[['Hormone tăng trưởng',0],['Bệnh lùn, khổng lồ',0],['Thyroxine',1],['Bướu cổ do thiếu iodine',1],['Insulin, glucagon',2],['Bệnh tiểu đường',2],['Adrenaline',3],['Tim đập nhanh khi sợ',3]],
 gv:G('Nêu được chức năng của hệ nội tiết; kể tên các tuyến nội tiết chính và một số bệnh liên quan.',['Tuyến nội tiết khác tuyến ngoại tiết ở điểm nào?','Vì sao thiếu iodine gây bướu cổ?','Hormone nào giúp cơ thể phản ứng khi gặp nguy hiểm?','Làm gì để phòng bệnh tiểu đường?'],['Bước 1: Giới thiệu vị trí các tuyến nội tiết.','Bước 2: HS xếp hormone, bệnh vào tuyến.','Bước 3: Kiểm tra, thảo luận.','Bước 4: Liên hệ dùng muối iodine, ăn uống hợp lí.'],['Insulin do tuyến nào tiết? (Tuyến tuỵ)','Thiếu iodine dẫn đến bệnh gì? (Bướu cổ)'])});

them({id:'m2khtn_8_thannhiet',lop:[8],bai:'Bài 39',ten:'Da và điều hoà thân nhiệt',
 mota:'Kéo nhiệt độ môi trường. Khi trời nóng: mạch máu dưới da dãn, tuyến mồ hôi tiết nhiều để toả nhiệt. Khi trời lạnh: mạch máu dưới da co, cơ co run (nổi da gà) để giảm toả nhiệt và sinh thêm nhiệt. Nhờ vậy thân nhiệt người luôn giữ ổn định khoảng 37 °C.',kt:[640,320],
 tham:{T:{min:0,max:42,buoc:1,mac:25,ten:'Nhiệt độ môi trường',dv:'°C'}},
 ve:(v)=>{let s='';const nong=v.T>30,lanh=v.T<18;s+=R(40,80,380,40,'#ffe0b2','#bf360c',0,1.5)+R(40,120,380,140,'#fff3e0','none',0,0)+T(30,105,'da',{a:'end',c:12});
  const dm=nong?14:lanh?4:8;s+=P(`M40 200 C150 ${200-dm*2} 300 ${200+dm*2} 420 200`,'none','#e53935',dm)+T(50,184,'mạch máu',{a:'start',c:12,m:'#c62828'});
  for(let i=0;i<3;i++){const x=110+i*120;s+=P(`M${x} 250 q-10 -30 0 -60 L${x} 80`,'none','#90a4ae',3)+C(x,252,10,'#b3e5fc','#0277bd',1.5);if(nong)for(let j=0;j<3;j++)s+=C(x+((j-1)*8),72-j*8,3.5,'#4fc3f7','none',0)}
  if(lanh)for(let i=0;i<6;i++)s+=C(70+i*60,78,5,'#ffe0b2','#bf360c',1);
  s+=R(450,60,170,200,'#fafafa','#cfd8dc',10,1)+T(535,88,'Thân nhiệt',{c:13})+T(535,116,so(37+(v.T-25)*0.01,1)+' °C',{c:20,dam:1,m:'#2e7d32'});
  s+=TN(535,150,nong?'Mạch dưới da dãn, tiết nhiều mồ hôi → tăng toả nhiệt':lanh?'Mạch dưới da co, cơ co run, nổi da gà → giảm toả nhiệt, sinh nhiệt':'Cơ thể toả nhiệt bình thường',22,{c:12,m:'#455a64'});
  s+=T(230,295,'Môi trường: '+v.T+' °C',{c:15,dam:1,m:nong?'#c62828':lanh?'#1565c0':'#455a64'});return s},
 so:v=>[['Nhiệt độ môi trường',v.T+' °C'],['Mạch máu dưới da',v.T>30?'Dãn':v.T<18?'Co':'Bình thường'],['Mồ hôi',v.T>30?'Tiết nhiều':'Ít'],['Thân nhiệt','≈ 37 °C']],
 gv:G('Nêu được cấu tạo sơ lược và chức năng của da; trình bày được cơ chế điều hoà thân nhiệt; vận dụng phòng chống cảm nóng, cảm lạnh.',['Khi trời nóng, cơ thể toả nhiệt bằng cách nào?','Vì sao trời lạnh ta hay bị “nổi da gà”?','Vì sao không nên tắm nước lạnh ngay khi đang ra nhiều mồ hôi?','Cần làm gì khi trời rét đậm?'],['Bước 1: Đặt 25 °C, mô tả trạng thái bình thường.','Bước 2: Tăng lên 38 °C, quan sát mạch máu, mồ hôi.','Bước 3: Giảm xuống 5 °C, quan sát.','Bước 4: Liên hệ cách giữ ấm, chống nóng.'],['Thân nhiệt bình thường của người khoảng bao nhiêu? (37 °C)','Trời lạnh mạch máu dưới da thế nào? (Co lại)'])});

them({id:'m2khtn_8_gioihan',lop:[8],bai:'Bài 41',ten:'Giới hạn sinh thái về nhiệt độ của cá rô phi',
 mota:'Kéo nhiệt độ nước. Cá rô phi ở Việt Nam sống được trong khoảng 5,6 °C đến 42 °C (giới hạn sinh thái); phát triển tốt nhất ở khoảng 30 °C (điểm cực thuận); ngoài giới hạn cá bị chết.',kt:[640,320],
 tham:{T:{min:0,max:50,buoc:0.2,mac:30,ten:'Nhiệt độ nước',dv:'°C'}},
 ve:(v)=>{let s='';const f=x=>x<=5.6||x>=42?0:x<=30?Math.sin((x-5.6)/(30-5.6)*Math.PI/2):Math.cos((x-30)/(42-30)*Math.PI/2);const ax=K.truc({x0:0,x1:50,y0:0,y1:1.2,X:50,Y:40,W:540,H:200,bx:10,by:0.5,tx:'°C',ty:'sinh trưởng',anSo:0});
  s+=R(ax.px(5.6),40,ax.px(42)-ax.px(5.6),200,'rgba(129,199,132,.15)','none',0,0)+ax.s+K.ham(f,ax,{m:'#2e7d32',w:2.6});
  [[5.6,'5,6 °C'],[30,'30 °C'],[42,'42 °C']].forEach(([x,l])=>{s+=L(ax.px(x),40,ax.px(x),240,'#607d8b',1,'4 3')+T(ax.px(x),274,l,{c:11.5,dam:1,m:'#2e7d32'})});
  s+=T(ax.px(30),56,'điểm cực thuận',{c:11,m:'#2e7d32'})+T(ax.px(2.8),70,'chết',{c:11,m:'#c62828'})+T(ax.px(46),70,'chết',{c:11,m:'#c62828'});
  s+=C(ax.px(v.T),ax.py(f(v.T)),7,'#e53935');const z=v.T<=5.6||v.T>=42?'Ngoài giới hạn sinh thái → cá chết':Math.abs(v.T-30)<4?'Khoảng thuận lợi – cá sinh trưởng tốt':'Trong giới hạn chịu đựng – cá sống nhưng sinh trưởng kém';
  s+=T(320,302,'Nước '+so(v.T,1)+' °C: '+z,{c:14,dam:1,m:v.T<=5.6||v.T>=42?'#c62828':'#2e7d32'});return s},
 so:v=>{const f=x=>x<=5.6||x>=42?0:x<=30?Math.sin((x-5.6)/(30-5.6)*Math.PI/2):Math.cos((x-30)/(42-30)*Math.PI/2);return [['Nhiệt độ',so(v.T,1)+' °C'],['Mức sinh trưởng (tương đối)',so(f(v.T)*100,0)+'%'],['Giới hạn sinh thái','5,6 °C – 42 °C']]},
 gv:G('Nêu được khái niệm nhân tố sinh thái, giới hạn sinh thái; lấy ví dụ minh hoạ (cá rô phi).',['Giới hạn sinh thái về nhiệt độ của cá rô phi là bao nhiêu?','Ở nhiệt độ nào cá phát triển tốt nhất?','Vì sao mùa đông rét đậm cần che chắn ao nuôi cá?','Loài có giới hạn sinh thái rộng có lợi gì?'],['Bước 1: Giới thiệu đồ thị giới hạn sinh thái.','Bước 2: Kéo nhiệt độ qua các vùng, HS mô tả.','Bước 3: Xác định giới hạn dưới, giới hạn trên, điểm cực thuận.','Bước 4: Vận dụng nuôi trồng thuỷ sản.'],['Điểm cực thuận của cá rô phi? (30 °C)','Ở 3 °C cá rô phi thế nào? (Chết)'])});

them({id:'m2khtn_8_quanthe',lop:[8],bai:'Bài 42',ten:'Mật độ và sự tăng trưởng của quần thể',
 mota:'Kéo tốc độ sinh sản và sức chứa của môi trường, bấm Chạy. Ban đầu quần thể tăng nhanh, sau đó chậm lại do thiếu thức ăn, nơi ở và dừng gần sức chứa của môi trường. Mật độ = số cá thể : diện tích (hoặc thể tích).',kt:[640,330],hoatHinh:true,
 tham:{r:{min:0.2,max:1,buoc:0.1,mac:0.6,ten:'Tốc độ sinh sản r'},K:{min:100,max:500,buoc:50,mac:300,ten:'Sức chứa môi trường',dv:'cá thể'}},
 trangthai:()=>({t:0,N:10,d:[[0,10]]}),khiDoi:(v,st)=>Object.assign(st,{t:0,N:10,d:[[0,10]]}),
 buoc:(v,st,dt)=>{if(st.t>=20)return;st.t+=dt*2;st.N+=v.r*st.N*(1-st.N/v.K)*dt*2;if(st.d.length<800)st.d.push([st.t,st.N])},
 ve:(v,st)=>{let s='';const ax=K.truc({x0:0,x1:20,y0:0,y1:550,X:50,Y:30,W:330,H:250,bx:5,by:100,tx:'tháng',ty:'N'});s+=ax.s+L(ax.px(0),ax.py(v.K),ax.px(20),ax.py(v.K),'#c62828',1.4,'6 4')+T(ax.px(20),ax.py(v.K)-6,'sức chứa',{a:'end',c:11,m:'#c62828'});
  if(st.d.length>1)s+=K.gap(st.d.map(p=>[ax.px(p[0]),ax.py(p[1])]),{m:'#2e7d32',w:2.4});
  s+=R(410,30,210,210,'#f1f8e9','#81c784',8,1.5)+T(515,22,'Khu vực 1 ha',{c:12,dam:1});const n=Math.min(300,Math.round(st.N));for(let i=0;i<n;i++)s+=C(418+((i*53)%196),38+((i*97)%196),2.4,'#6d4c41','none',0);
  s+=T(515,268,'Mật độ = '+so(st.N,0)+' cá thể/ha',{c:14,dam:1,m:'#2e7d32'});return s},
 so:(v,st)=>[['Thời gian',so(st.t,1)+' tháng'],['Số cá thể N',so(st.N,0)],['Mật độ',so(st.N,0)+' cá thể/ha'],['Giai đoạn',st.N<v.K*0.5?'Tăng nhanh':st.N<v.K*0.95?'Tăng chậm dần':'Ổn định gần sức chứa']],
 gv:G('Phát biểu được khái niệm quần thể; nêu được các đặc trưng cơ bản của quần thể (mật độ, tăng trưởng); lấy ví dụ.',['Mật độ quần thể được tính như thế nào?','Vì sao quần thể không tăng mãi?','Sức chứa của môi trường phụ thuộc vào yếu tố nào?','Ứng dụng: vì sao nuôi cá cần thả với mật độ hợp lí?'],['Bước 1: Chạy với r = 0,6, K = 300, mô tả đường cong.','Bước 2: Thay đổi K, nhận xét số cá thể ổn định.','Bước 3: Tính mật độ tại một thời điểm.','Bước 4: Liên hệ thả cá, trồng cây đúng mật độ.'],['Có 150 con chuột trên 3 ha, mật độ? (50 con/ha)','Quần thể ổn định gần giá trị nào? (Sức chứa môi trường)'])});

them({id:'m2khtn_8_chuoithucan',lop:[8],bai:'Bài 44',ten:'Chuỗi thức ăn và tháp năng lượng',
 mota:'Kéo năng lượng của sinh vật sản xuất và hiệu suất truyền năng lượng. Năng lượng truyền qua mỗi bậc dinh dưỡng chỉ khoảng 10% (phần lớn mất đi do hô hấp, toả nhiệt, chất thải), nên chuỗi thức ăn thường chỉ có ít mắt xích.',kt:[640,340],
 tham:{E:{min:1000,max:20000,buoc:1000,mac:10000,ten:'Năng lượng của cỏ',dv:'kJ'},h:{min:5,max:20,buoc:1,mac:10,ten:'Hiệu suất truyền',dv:'%'}},
 ve:(v)=>{const B=[['Cỏ','Sinh vật sản xuất','#66bb6a'],['Châu chấu','Sinh vật tiêu thụ bậc 1','#c0ca33'],['Ếch','Sinh vật tiêu thụ bậc 2','#8d6e63'],['Rắn','Sinh vật tiêu thụ bậc 3','#6d4c41'],['Đại bàng','Sinh vật tiêu thụ bậc 4','#455a64']];let s=T(320,24,'Cỏ → Châu chấu → Ếch → Rắn → Đại bàng',{c:15,dam:1});
  B.forEach((b,i)=>{const e=v.E*Math.pow(v.h/100,i),w=Math.max(8,360*Math.pow(e/v.E,0.35)),y=290-i*50;const nh=b[0]+': '+(e>=1?ns(e):so(e,2))+' kJ',rong=w>nh.length*7.4+10;s+=R(320-w/2,y-36,w,40,b[2],'#fff',4,1.5)+(rong?T(320,y-12,nh,{c:13,dam:1,m:'#fff'}):T(320+w/2+6,y-12,nh,{a:'start',c:13,dam:1,m:'#37474f'}))+T(20,y-12,b[1],{a:'start',c:11,m:'#455a64'})});
  s+=T(600,150,'mất khoảng',{a:'end',c:11})+T(600,166,(100-v.h)+'% mỗi bậc',{a:'end',c:12,dam:1,m:'#c62828'});return s},
 so:v=>[['Năng lượng đến đại bàng',so(v.E*Math.pow(v.h/100,4),2)+' kJ'],['Tỉ lệ so với cỏ',so(Math.pow(v.h/100,4)*100,4)+'%'],['Năng lượng đến ếch',ns(v.E*Math.pow(v.h/100,2))+' kJ']],
 gv:G('Nêu được khái niệm chuỗi thức ăn, lưới thức ăn, bậc dinh dưỡng; trình bày được sự truyền năng lượng qua các bậc dinh dưỡng (tháp năng lượng).',['Sinh vật nào là sinh vật sản xuất?','Vì sao năng lượng giảm dần qua các bậc dinh dưỡng?','Vì sao chuỗi thức ăn thường không quá 5 mắt xích?','Con người nên ăn ở bậc dinh dưỡng nào để tiết kiệm năng lượng?'],['Bước 1: Xác định các bậc dinh dưỡng trong chuỗi.','Bước 2: Với 10 000 kJ, tính năng lượng ở mỗi bậc.','Bước 3: Đổi hiệu suất, nhận xét hình tháp.','Bước 4: Xây dựng chuỗi thức ăn ở địa phương.'],['10 000 kJ ở cỏ, hiệu suất 10%, châu chấu nhận? (1 000 kJ)','Bậc nào nhận ít năng lượng nhất? (Đại bàng – bậc cao nhất)'])});

them({id:'m2khtn_8_canbang',lop:[8],bai:'Bài 46',ten:'Cân bằng tự nhiên: thỏ và mèo rừng',
 mota:'Bấm Chạy: khi thỏ nhiều, mèo rừng có nhiều thức ăn nên tăng; mèo rừng tăng làm thỏ giảm; thỏ giảm thì mèo rừng thiếu thức ăn và giảm theo… Số lượng hai quần thể dao động quanh trạng thái cân bằng. Kéo mức săn bắt mèo rừng để thấy cân bằng bị phá vỡ (thỏ tăng vọt).',kt:[640,330],hoatHinh:true,
 tham:{s:{min:0,max:0.5,buoc:0.05,mac:0,ten:'Săn bắt mèo rừng'}},
 trangthai:()=>({t:0,x:70,y:5,d:[[0,70,5]]}),khiDoi:(v,st)=>Object.assign(st,{t:0,x:70,y:5,d:[[0,70,5]]}),
 buoc:(v,st,dt)=>{if(st.t>=60)return;const h=0.01;for(let k=0;k<Math.round(dt*8/h);k++){const K0=150;const dx=0.6*st.x*(1-st.x/K0)-0.05*st.x*st.y,dy=0.012*st.x*st.y-0.4*st.y-3*v.s*st.y;st.x=Math.max(0.1,st.x+dx*h);st.y=Math.max(0.01,st.y+dy*h);st.t+=h}if(st.d.length<1500)st.d.push([st.t,st.x,st.y])},
 ve:(v,st)=>{let s='';const ax=K.truc({x0:0,x1:60,y0:0,y1:160,X:50,Y:30,W:540,H:240,bx:10,by:40,tx:'năm',ty:'số lượng'});s+=ax.s;
  if(st.d.length>1){s+=K.gap(st.d.map(p=>[ax.px(p[0]),ax.py(Math.min(160,p[1]))]),{m:'#8d6e63',w:2.2})+K.gap(st.d.map(p=>[ax.px(p[0]),ax.py(Math.min(160,p[2]*4))]),{m:'#e65100',w:2.2})}
  s+=L(420,40,450,40,'#8d6e63',3)+T(456,44,'thỏ',{a:'start',c:12})+L(500,40,530,40,'#e65100',3)+T(536,44,'mèo rừng (×4)',{a:'start',c:12});
  s+=T(320,310,v.s>0.3?'Săn bắt mèo rừng quá mức → thỏ tăng mạnh, cân bằng bị phá vỡ':'Hai quần thể dao động quanh trạng thái cân bằng',{c:13.5,dam:1,m:v.s>0.2?'#c62828':'#2e7d32'});return s},
 so:(v,st)=>[['Năm',so(st.t,1)],['Số thỏ',String(Math.round(st.x))],['Số mèo rừng',String(Math.round(st.y))]],
 gv:G('Nêu được khái niệm cân bằng tự nhiên; trình bày được nguyên nhân làm mất cân bằng và biện pháp duy trì.',['Vì sao số lượng thỏ và mèo rừng không tăng mãi?','Khi mèo rừng bị săn bắt quá mức, điều gì xảy ra với thỏ và đồng cỏ?','Con người có thể làm mất cân bằng tự nhiên bằng cách nào?','Đề xuất biện pháp giữ cân bằng tự nhiên.'],['Bước 1: Chạy với săn bắt = 0, mô tả hai đường dao động.','Bước 2: Tăng săn bắt lên 0,4, so sánh.','Bước 3: Giải thích bằng quan hệ vật ăn thịt – con mồi.','Bước 4: Liên hệ bảo vệ động vật hoang dã.'],['Quan hệ giữa mèo rừng và thỏ là quan hệ gì? (Vật ăn thịt – con mồi)','Săn bắt hết mèo rừng thì thỏ thế nào? (Tăng mạnh, phá hại đồng cỏ)'])});

PL({id:'m2khtn_8_baovemt',lop:[8],bai:'Bài 47',ten:'Bảo vệ môi trường',
 mota:'Kéo mỗi hành động vào nhóm phù hợp. Ô nhiễm môi trường do chất thải công nghiệp, sinh hoạt, hoá chất nông nghiệp…; cần giảm thiểu, tái sử dụng, tái chế và sử dụng tài nguyên hợp lí.',
 nhom:['Bảo vệ môi trường','Gây ô nhiễm môi trường'],
 muc:[['Phân loại rác tại nguồn',0],['Dùng túi vải thay túi nilon',0],['Trồng cây xanh',0],['Đi xe đạp, phương tiện công cộng',0],['Đốt rác thải nhựa',1],['Lạm dụng thuốc trừ sâu',1],['Xả nước thải chưa xử lí',1],['Để động cơ xe nổ khi chờ lâu',1]],
 gv:G('Nêu được khái niệm ô nhiễm môi trường, các nguyên nhân gây ô nhiễm; đề xuất biện pháp bảo vệ môi trường.',['Đốt rác thải nhựa gây hại thế nào?','Vì sao cần phân loại rác tại nguồn?','Lạm dụng thuốc trừ sâu ảnh hưởng đến đất, nước ra sao?','Em có thể làm gì để giảm rác thải nhựa?'],['Bước 1: Xem ảnh các dạng ô nhiễm.','Bước 2: HS xếp hành động.','Bước 3: Kiểm tra, phân tích hậu quả.','Bước 4: Lập kế hoạch hành động “lớp học xanh”.'],['Túi vải hay túi nilon thân thiện môi trường hơn? (Túi vải)','Một nguyên nhân gây ô nhiễm nước? (Xả nước thải chưa xử lí)'])});
/* =================== KHTN 9 =================== */
them({id:'m2khtn_9_dandien',lop:[9],bai:'Bài 18',ten:'So sánh tính dẫn điện của kim loại',
 mota:'Chọn kim loại làm dây dẫn trong mạch (cùng kích thước). Kim loại dẫn điện tốt hơn thì dòng điện lớn hơn, đèn sáng hơn. Thứ tự dẫn điện giảm dần: Ag > Cu > Au > Al > Fe. Vì vậy đồng, nhôm được dùng làm dây điện.',kt:[640,320],
 tham:{k:{min:0,max:4,buoc:1,mac:1,ten:'Kim loại (0 Ag, 1 Cu, 2 Au, 3 Al, 4 Fe)'}},
 ve:(v)=>{const D=[['Bạc (Ag)',63,'#cfd8dc'],['Đồng (Cu)',59,'#d84315'],['Vàng (Au)',45,'#fbc02d'],['Nhôm (Al)',37,'#b0bec5'],['Sắt (Fe)',10,'#78909c']];const d=D[v.k],k=d[1]/63;let s=T(320,24,'Dây dẫn bằng '+d[0],{c:16,dam:1});
  s+=K.gap([[40,80],[40,260],[260,260],[260,80],[40,80]],{w:2})+R(90,74,120,12,d[2],'#37474f',2,1.2)+R(130,248,40,24,'#fff','#fff',0,0)+L(140,246,140,274,'#263238',2.4)+L(156,252,156,268,'#263238',5);
  s+=C(260,170,16+18*k,'rgba(255,235,59,'+(0.15+0.6*k)+')','none',0)+C(260,170,15,k>0.5?'#fff176':'#fff9c4','#616161',1.6);
  s+=COTNGANG(300,60,330,D.map((x,i)=>[x[0],x[1],i===v.k?'#ef6c00':'#cfd8dc']),63,'',{ls:0,lw:90});s+=T(470,230,'Độ dẫn điện tương đối (đơn vị 10⁶ S/m)',{c:11,m:'#607d8b'});return s},
 so:v=>{const D=[['Ag',63],['Cu',59],['Au',45],['Al',37],['Fe',10]];return [['Kim loại',D[v.k][0]],['Độ dẫn điện (so với Ag)',so(D[v.k][1]/63*100,0)+'%'],['Thứ tự','Ag > Cu > Au > Al > Fe']]},
 gv:G('Trình bày được tính chất vật lí của kim loại (dẫn điện, dẫn nhiệt, ánh kim, tính dẻo) và ứng dụng.',['Kim loại nào dẫn điện tốt nhất?','Vì sao dây điện thường làm bằng đồng, ít khi làm bằng bạc?','Vì sao dây điện cao thế thường làm bằng nhôm?','Kể ứng dụng dựa vào tính dẫn nhiệt của kim loại.'],['Bước 1: Lần lượt chọn từng kim loại, quan sát độ sáng đèn.','Bước 2: Sắp xếp kim loại theo tính dẫn điện.','Bước 3: Thảo luận lựa chọn vật liệu làm dây dẫn (giá, khối lượng).','Bước 4: Mở rộng sang tính dẫn nhiệt, tính dẻo.'],['Kim loại dẫn điện tốt thứ hai? (Đồng)','Vì sao không dùng bạc làm dây điện? (Đắt)'])});

const DHD=['K','Na','Ca','Mg','Al','Zn','Fe','Pb','H','Cu','Ag','Au'];
them({id:'m2khtn_9_dayhd',lop:[9],bai:'Bài 19',ten:'Dãy hoạt động hoá học: kim loại + dung dịch muối',
 mota:'Chọn kim loại nhúng vào và muối của kim loại trong dung dịch. Kim loại đứng trước (trừ K, Na, Ca…) đẩy được kim loại đứng sau ra khỏi dung dịch muối. Dãy: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au.',kt:[640,330],
 tham:{a:{min:0,max:7,buoc:1,mac:3,ten:'Kim loại nhúng (0 Mg, 1 Al, 2 Zn, 3 Fe, 4 Pb, 5 Cu, 6 Ag, 7 Au)'},b:{min:0,max:7,buoc:1,mac:5,ten:'Muối của (0 Mg, 1 Al, 2 Zn, 3 Fe, 4 Pb, 5 Cu, 6 Ag, 7 Au)'}},
 ve:(v0)=>{const MI=[3,4,5,6,7,9,10,11];const v={a:MI[v0.a]??6,b:MI[v0.b]??9};const A=DHD[v.a],B=DHD[v.b],co=v.a<v.b;let s='';
  DHD.forEach((e,i)=>{const x=40+i*50;s+=R(x-20,40,40,30,i===v.a?'#ffcc80':i===v.b?'#90caf9':e==='H'?'#eeeeee':'#fafafa',i===v.a?'#e65100':i===v.b?'#1565c0':'#bdbdbd',6,i===v.a||i===v.b?2:1)+T(x,60,e,{c:14,dam:1})});s+=MUI(30,86,610,86,'#607d8b',1.5)+T(320,102,'mức độ hoạt động hoá học giảm dần',{c:11,m:'#607d8b'});
  const muoi={Mg:'MgSO₄',Al:'Al₂(SO₄)₃',Zn:'ZnSO₄',Fe:'FeSO₄',Pb:'Pb(NO₃)₂',Cu:'CuSO₄',Ag:'AgNO₃',Au:'AuCl₃'}[B];
  s+=COC(150,140,120,140,0.8,B==='Cu'?'rgba(33,150,243,'+(co?0.25:0.55)+')':'rgba(200,230,201,.5)','dung dịch '+muoi);s+=R(200,120,20,140,'#9e9e9e','#455a64',2,1.5)+T(210,114,A,{c:13,dam:1});
  if(co)for(let i=0;i<10;i++)s+=C(202+((i*7)%16),180+i*7,3,B==='Cu'?'#d84315':B==='Ag'?'#eceff1':'#616161','none',0);
  s+=R(320,140,290,140,'#f5f9ff','#90a4ae',10,1.2);if(v.a===v.b)s+=TN(465,190,'Cùng một kim loại – không có phản ứng.',30,{c:13});
  else s+=T(465,170,co?'CÓ PHẢN ỨNG':'KHÔNG PHẢN ỨNG',{c:16,dam:1,m:co?'#2e7d32':'#c62828'})+TN(465,200,co?A+' đứng trước '+B+' nên đẩy '+B+' ra khỏi dung dịch muối; '+B+' bám lên thanh '+A+'.':A+' đứng sau '+B+' trong dãy nên không đẩy được '+B+'.',34,{c:12.5});return s},
 so:v=>{const MI=[3,4,5,6,7,9,10,11];const a=MI[v.a]??6,b=MI[v.b]??9;return [['Kim loại',DHD[a]],['Muối của',DHD[b]],['Phản ứng',a<b?'Có':'Không']]},
 gv:G('Nêu được dãy hoạt động hoá học và ý nghĩa; vận dụng dự đoán phản ứng của kim loại với dung dịch muối.',['Fe có đẩy được Cu ra khỏi dung dịch CuSO₄ không? Vì sao?','Cu có tác dụng với dung dịch FeSO₄ không?','Vì sao không dùng Na để đẩy Cu khỏi dung dịch muối?','Vì sao không nên đựng dung dịch CuSO₄ trong thùng sắt?'],['Bước 1: Giới thiệu dãy hoạt động hoá học.','Bước 2: Thử Fe + CuSO₄, Cu + FeSO₄, Cu + AgNO₃.','Bước 3: Rút ra quy tắc.','Bước 4: Vận dụng viết phương trình.'],['Zn + CuSO₄ có phản ứng không? (Có)','Ag + CuSO₄ có phản ứng không? (Không)'])});

them({id:'m2khtn_9_locao',lop:[9],bai:'Bài 20',ten:'Tách sắt từ quặng trong lò cao',
 mota:'Kéo khối lượng quặng hematite, hàm lượng Fe₂O₃ và hiệu suất. Trong lò cao: Fe₂O₃ + 3CO → 2Fe + 3CO₂ (nhiệt độ cao). Khối lượng sắt thu được = m(quặng) × %Fe₂O₃ × 112 : 160 × H%.',kt:[640,300],
 tham:{m:{min:1,max:100,buoc:1,mac:10,ten:'Quặng',dv:'tấn'},p:{min:40,max:90,buoc:5,mac:80,ten:'Hàm lượng Fe₂O₃',dv:'%'},H:{min:50,max:100,buoc:5,mac:90,ten:'Hiệu suất',dv:'%'}},
 ve:(v)=>{const fe=v.m*v.p/100*112/160*v.H/100;let s=T(320,24,'Fe₂O₃ + 3CO → 2Fe + 3CO₂ (t°)',{c:16,dam:1,m:'#6a1b9a'});
  s+=PG([[120,60],[200,60],[230,250],[90,250]],'#ffe0b2','#6d4c41',2.5)+R(90,250,140,20,'#ff7043','#bf360c',3,1.5)+T(160,264,'gang lỏng',{c:11,m:'#fff',dam:1});
  for(let i=0;i<14;i++)s+=C(110+((i*29)%100),80+((i*41)%150),5,i%3?'#8d6e63':'#424242','none',0);s+=MUI(70,230,95,230,'#e53935',2)+T(66,226,'khí nóng',{a:'end',c:11});s+=MUI(200,62,240,40,'#9e9e9e',2)+T(246,40,'CO₂',{a:'start',c:11});
  s+=R(300,60,320,200,'#f5f9ff','#90a4ae',10,1.2);[['m(Fe₂O₃) = '+v.m+' × '+v.p+'%',so(v.m*v.p/100,2)+' tấn'],['m(Fe) lí thuyết = m(Fe₂O₃) × 112 : 160',so(v.m*v.p/100*0.7,3)+' tấn'],['m(Fe) thực tế = … × '+v.H+'%',so(fe,3)+' tấn']].forEach((q,i)=>{s+=T(316,90+i*58,q[0],{a:'start',c:12.5,m:'#455a64'})+T(316,112+i*58,q[1],{a:'start',c:16,dam:1,m:i===2?'#c62828':'#000'})});return s},
 so:v=>[['Fe₂O₃ trong quặng',so(v.m*v.p/100,2)+' tấn'],['%Fe trong Fe₂O₃','70%'],['Sắt thu được',so(v.m*v.p/100*0.7*v.H/100,3)+' tấn']],
 gv:G('Nêu được phương pháp tách kim loại (dùng chất khử ở nhiệt độ cao); tính được khối lượng kim loại thu được từ quặng.',['Chất khử trong lò cao là chất gì?','Vì sao phải dùng nhiệt độ cao?','Tính khối lượng sắt từ 10 tấn quặng 80% Fe₂O₃, hiệu suất 90%.','Sản xuất gang thép gây ảnh hưởng gì đến môi trường?'],['Bước 1: Viết phương trình phản ứng trong lò cao.','Bước 2: Tính cùng HS với bộ số mặc định.','Bước 3: Thay đổi hàm lượng, hiệu suất, nhận xét.','Bước 4: Liên hệ tái chế sắt thép.'],['%Fe trong Fe₂O₃? (70%)','10 tấn quặng 80% Fe₂O₃, H = 90% cho bao nhiêu tấn Fe? (5,04 tấn)'])});

PL({id:'m2khtn_9_kimloaiphikim',lop:[9],bai:'Bài 21',ten:'So sánh kim loại và phi kim',
 mota:'Kéo mỗi tính chất vào nhóm phù hợp. Kim loại: có ánh kim, dẫn điện, dẫn nhiệt tốt, dễ nhường electron tạo ion dương, oxide thường là oxide base. Phi kim: thường không dẫn điện, dễ nhận electron tạo ion âm, oxide thường là oxide acid.',
 nhom:['Kim loại','Phi kim'],
 muc:[['Có ánh kim, dẫn điện tốt',0],['Có tính dẻo, dát mỏng được',0],['Dễ nhường electron, tạo ion dương',0],['Oxide thường là oxide base',0],['Ví dụ: Fe, Cu, Al',0],['Thường không dẫn điện (trừ than chì)',1],['Dễ nhận electron, tạo ion âm',1],['Oxide thường là oxide acid',1],['Ví dụ: S, P, Cl₂, O₂',1]],
 gv:G('Nêu được sự khác nhau cơ bản về tính chất vật lí và hoá học giữa phi kim và kim loại.',['Kim loại và phi kim khác nhau về khả năng nhường, nhận electron thế nào?','Oxide của S thuộc loại gì?','Phi kim nào dẫn điện được?','Vì sao kim loại được dùng làm dây dẫn?'],['Bước 1: Quan sát mẫu kim loại, lưu huỳnh, than.','Bước 2: HS xếp tính chất.','Bước 3: Kiểm tra, lập bảng so sánh.','Bước 4: Nhận biết kim loại, phi kim trong bảng tuần hoàn.'],['Phi kim thường tạo ion gì? (Ion âm)','Oxide của kim loại Na thuộc loại gì? (Oxide base)'])});

PL({id:'m2khtn_9_huuco',lop:[9],bai:'Bài 22',ten:'Hợp chất hữu cơ hay vô cơ?',
 mota:'Kéo mỗi chất vào nhóm phù hợp. Hợp chất hữu cơ là hợp chất của carbon (trừ CO, CO₂, H₂CO₃, muối carbonate, carbide…). Chất không chứa carbon hoặc là các trường hợp trên thuộc hợp chất vô cơ.',cz:12.5,
 nhom:['Hợp chất hữu cơ','Hợp chất vô cơ'],
 muc:[['CH₄',0],['C₂H₄',0],['C₂H₅OH',0],['CH₃COOH',0],['C₆H₁₂O₆',0],['CO₂',1],['CO',1],['CaCO₃',1],['NaCl',1],['H₂O',1]],
 gv:G('Nêu được khái niệm hợp chất hữu cơ; phân biệt chất hữu cơ và chất vô cơ dựa vào công thức phân tử.',['Hợp chất hữu cơ nhất thiết phải chứa nguyên tố nào?','Vì sao CO₂ chứa carbon nhưng là chất vô cơ?','Kể tên 3 hợp chất hữu cơ trong đời sống.','Hợp chất hữu cơ được phân loại thế nào?'],['Bước 1: Nêu khái niệm hợp chất hữu cơ.','Bước 2: HS xếp chất.','Bước 3: Kiểm tra, chú ý CO, CO₂, CaCO₃.','Bước 4: Phân loại tiếp: hydrocarbon và dẫn xuất.'],['C₂H₅OH là chất hữu cơ hay vô cơ? (Hữu cơ)','CaCO₃ thuộc loại nào? (Vô cơ)'])});

them({id:'m2khtn_9_alkane',lop:[9],bai:'Bài 23',ten:'Dãy alkane CₙH₂ₙ₊₂ và phản ứng cháy',
 mota:'Kéo số nguyên tử carbon n. Alkane là hydrocarbon mạch hở chỉ có liên kết đơn, công thức chung CₙH₂ₙ₊₂. Đốt cháy: CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → nCO₂ + (n+1)H₂O.',kt:[640,320],
 tham:{n:{min:1,max:6,buoc:1,mac:3,ten:'Số nguyên tử C (n)'}},
 ve:(v)=>{const n=v.n,ten=['Methane','Ethane','Propane','Butane','Pentane','Hexane'][n-1];let s=T(320,26,ten+': C'+(n>1?sub(n):'')+'H'+sub(2*n+2),{c:18,dam:1});
  const x0=320-(n-1)*36,y=130;for(let i=0;i<n;i++){const x=x0+i*72;if(i>0)s+=L(x-72+14,y,x-14,y,'#455a64',2.5);s+=C(x,y,15,'#424242','none',0)+T(x,y+5,'C',{c:13,dam:1,m:'#fff'});
   const hs=[[0,-46],[0,46]];if(i===0)hs.push([-46,0]);if(i===n-1)hs.push([46,0]);hs.forEach(([dx,dy])=>{s+=L(x+dx*0.3,y+dy*0.3,x+dx*0.75,y+dy*0.75,'#90a4ae',2)+C(x+dx,y+dy,11,'#eceff1','#607d8b',1.2)+T(x+dx,y+dy+4,'H',{c:11,dam:1})})}
  const M=12*n+2*n+2;s+=R(60,210,520,96,'#fff8e1','#f9a825',10,1.2)+T(320,236,(n%2===0?'2':'')+'C'+(n>1?sub(n):'')+'H'+sub(2*n+2)+' + '+(n%2===0?(3*n+1):(3*n+1)/2)+'O₂ → '+((n%2===0?2*n:n)>1?(n%2===0?2*n:n):'')+'CO₂ + '+(n%2===0?2*(n+1):n+1)+'H₂O',{c:16,dam:1,m:'#bf360c'});
  s+=T(320,264,'Khối lượng phân tử: 12 × '+n+' + 1 × '+(2*n+2)+' = '+M+' amu',{c:13})+T(320,288,'Đốt 1 mol cần '+so((3*n+1)/2,1)+' mol O₂ (≈ '+so((3*n+1)/2*24.79,1)+' L ở 25 °C, 1 bar)',{c:13});return s},
 so:v=>{const n=v.n;return [['Công thức','C'+(n>1?sub(n):'')+'H'+sub(2*n+2)],['Khối lượng phân tử',(14*n+2)+' amu'],['O₂ cần (mol/mol)',so((3*n+1)/2,1)],['Số liên kết C–C',String(n-1)]]},
 gv:G('Nêu được khái niệm, công thức chung, tên gọi một số alkane; viết được phương trình đốt cháy; nêu ứng dụng làm nhiên liệu.',['Alkane có đặc điểm cấu tạo gì?','Công thức phân tử của alkane có 4 nguyên tử C?','Đốt 1 mol propane cần bao nhiêu mol O₂?','Vì sao cần thông gió khi dùng bếp gas?'],['Bước 1: Lần lượt tăng n, đọc tên, công thức.','Bước 2: Nhận xét quy luật số H theo số C.','Bước 3: Viết phương trình đốt cháy.','Bước 4: Liên hệ khí gas, xăng, an toàn cháy nổ.'],['Methane có công thức gì? (CH₄)','Đốt cháy alkane tạo ra những chất gì? (CO₂ và H₂O)'])});
function sub(n){return String(n).split('').map(c=>'₀₁₂₃₄₅₆₇₈₉'[+c]).join('')}

them({id:'m2khtn_9_alkene',lop:[9],bai:'Bài 24',ten:'Ethylene làm mất màu dung dịch bromine',
 mota:'Dẫn khí ethylene vào ống nghiệm chứa dung dịch bromine (màu da cam). Kéo thể tích ethylene: C₂H₄ + Br₂ → C₂H₄Br₂ (tỉ lệ 1 : 1). Màu dung dịch nhạt dần và mất màu khi bromine phản ứng hết – đây là phản ứng cộng đặc trưng của liên kết đôi C=C.',kt:[640,320],
 tham:{V:{min:0,max:150,buoc:5,mac:40,ten:'V(C₂H₄) ở 25 °C, 1 bar',dv:'mL'}},
 ve:(v)=>{const nBr=0.004,nE=v.V/24790,con=Math.max(0,nBr-nE),k=con/nBr;let s=T(320,24,'CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br',{c:17,dam:1,m:'#6a1b9a'});
  s+=ONG(200,60,220,0.75,'rgba(255,152,0,'+(0.05+0.75*k)+')',32);s+=L(200,40,200,250,'#90a4ae',3);for(let i=0;i<6;i++)s+=C(196+((i*5)%8),250-i*24,3,'#fff','#90a4ae',1);T(200,300,'',{});
  s+=T(200,300,'dung dịch bromine (4 mmol Br₂)',{c:12});s+=R(330,70,280,190,'#f5f9ff','#90a4ae',10,1.2);
  [['n(C₂H₄) = V : 24 790',so(nE*1000,2)+' mmol'],['n(Br₂) đã phản ứng',so(Math.min(nE,nBr)*1000,2)+' mmol'],['Br₂ còn lại',so(con*1000,2)+' mmol'],['Màu dung dịch',k>0.6?'da cam':k>0.05?'nhạt dần':'mất màu']].forEach((q,i)=>{s+=T(345,98+i*44,q[0],{a:'start',c:12,m:'#455a64'})+T(345,117+i*44,q[1],{a:'start',c:14.5,dam:1})});return s},
 so:v=>{const nE=v.V/24790;return [['n(C₂H₄)',so(nE*1000,2)+' mmol'],['V cần để mất màu hết','≈ '+so(0.004*24790,0)+' mL'],['Trạng thái',nE>=0.004?'Mất màu':'Còn màu']]},
 gv:G('Nêu được khái niệm, cấu tạo của ethylene; trình bày tính chất hoá học (phản ứng cộng bromine, trùng hợp, cháy).',['Vì sao ethylene làm mất màu dung dịch bromine còn methane thì không?','Tỉ lệ mol C₂H₄ : Br₂ trong phản ứng?','Cần bao nhiêu mL ethylene để làm mất màu 4 mmol Br₂?','Phản ứng này dùng để làm gì?'],['Bước 1: Nêu đặc điểm liên kết đôi C=C.','Bước 2: Tăng dần V ethylene, quan sát màu.','Bước 3: Tính thể tích vừa đủ.','Bước 4: So sánh với methane (không phản ứng).'],['Dung dịch bromine có màu gì? (Da cam)','Ethylene có liên kết gì đặc trưng? (Liên kết đôi C=C)'])});

them({id:'m2khtn_9_docon',lop:[9],bai:'Bài 26',ten:'Độ cồn của dung dịch ethylic alcohol',
 mota:'Kéo thể tích ethylic alcohol nguyên chất và thể tích nước pha vào. Độ cồn là số mililít ethylic alcohol nguyên chất có trong 100 mL dung dịch (ở 20 °C): Độ cồn = V(rượu) : V(dung dịch) × 100. (Bỏ qua sự co thể tích khi pha.)',kt:[640,300],
 tham:{a:{min:5,max:100,buoc:5,mac:35,ten:'V ethylic alcohol',dv:'mL'},w:{min:0,max:150,buoc:5,mac:65,ten:'V nước',dv:'mL'}},
 ve:(v)=>{const V=v.a+v.w,d=v.a/V*100;let s='';s+=COC(80,70,160,200,V/260,'rgba('+Math.round(144+(255-144)*d/100)+','+Math.round(202+(213-202)*d/100)+','+Math.round(249-(249-79)*d/100)+',.40)','');s+=T(160,66,'alcohol tan hoàn toàn trong nước → dung dịch đồng nhất',{c:10.5,m:'#546e7a'});
  s+=T(160,292,'dung dịch '+so(V,0)+' mL',{c:12});s+=R(300,60,310,190,'#fff8e1','#f9a825',10,1.5)+T(455,96,'Độ cồn = '+v.a+' : '+V+' × 100',{c:15})+T(455,140,'= '+so(d,1)+'°',{c:28,dam:1,m:'#e65100'});
  s+=T(455,180,d>=69&&d<=71?'≈ cồn y tế 70°':d>=95?'cồn gần nguyên chất':'',{c:13,dam:1,m:'#2e7d32'})+T(455,220,'(trong 100 mL dung dịch có '+so(d,1)+' mL ethylic alcohol)',{c:11.5,m:'#455a64'});return s},
 so:v=>{const V=v.a+v.w;return [['V dung dịch',so(V,0)+' mL'],['Độ cồn',so(v.a/V*100,1)+'°'],['Để pha 100 mL cồn 70° cần','70 mL alcohol + nước đến 100 mL']]},
 gv:G('Nêu được khái niệm độ cồn; tính được độ cồn; nêu được ứng dụng và tác hại của việc lạm dụng rượu bia.',['Cồn 70° có nghĩa là gì?','Pha 35 mL ethylic alcohol với nước được 100 mL dung dịch, độ cồn bao nhiêu?','Muốn pha cồn y tế 70° từ cồn 96° làm thế nào?','Lạm dụng rượu bia gây tác hại gì?'],['Bước 1: Nêu định nghĩa độ cồn.','Bước 2: Đặt các thể tích, HS tính rồi đối chiếu.','Bước 3: Bài toán ngược: tìm V alcohol cần cho dung dịch 40°.','Bước 4: Thảo luận tác hại của rượu bia.'],['20 mL alcohol trong 50 mL dung dịch: độ cồn? (40°)','Cồn y tế thường dùng có độ cồn bao nhiêu? (70°)'])});

them({id:'m2khtn_9_giam',lop:[9],bai:'Bài 27',ten:'Giấm ăn tác dụng với baking soda',
 mota:'Kéo thể tích giấm ăn (khoảng 5 g acetic acid trong 100 mL) và khối lượng baking soda (NaHCO₃). CH₃COOH + NaHCO₃ → CH₃COONa + CO₂↑ + H₂O. Khí CO₂ làm bóng bay phồng lên; lượng khí phụ thuộc chất phản ứng hết.',kt:[640,320],
 tham:{V:{min:10,max:200,buoc:10,mac:60,ten:'Giấm ăn',dv:'mL'},m:{min:1,max:20,buoc:1,mac:4,ten:'Baking soda',dv:'g'}},
 ve:(v)=>{const na=v.V*0.05/60,nb=v.m/84,n=Math.min(na,nb),Vk=n*24.79;let s=T(440,24,'CH₃COOH + NaHCO₃ → CH₃COONa + CO₂↑ + H₂O',{c:13.5,dam:1,m:'#6a1b9a'});
  s+=P('M120 300 L120 170 Q120 140 150 130 L150 100 L190 100 L190 130 Q220 140 220 170 L220 300 Z','rgba(227,242,253,.5)','#546e7a',2)+R(122,300-120*Math.min(1,v.V/200),96,120*Math.min(1,v.V/200),'rgba(255,224,178,.6)','none',0,0);
  const r=8+Math.min(32,Math.cbrt(Vk*1000)*2.2);s+=EL(170,100-r,r*0.85,r,'#ef5350','#b71c1c',1.5)+L(170,100,170,100-0.01,'#000',1);
  s+=R(320,60,290,210,'#f5f9ff','#90a4ae',10,1.2);[['n(CH₃COOH) = '+v.V+' × 0,05 : 60',so(na,4)+' mol'],['n(NaHCO₃) = '+v.m+' : 84',so(nb,4)+' mol'],['n(CO₂) = số mol chất hết',so(n,4)+' mol'],['V(CO₂) ở 25 °C, 1 bar',so(Vk,3)+' L']].forEach((q,i)=>{s+=T(335,88+i*48,q[0],{a:'start',c:12,m:'#455a64'})+T(335,108+i*48,q[1],{a:'start',c:15,dam:1})});
  s+=T(465,292,na<nb?'Acetic acid hết, NaHCO₃ dư':na>nb?'NaHCO₃ hết, acid dư':'Vừa đủ',{c:12.5,dam:1,m:'#c62828'});return s},
 so:v=>{const na=v.V*0.05/60,nb=v.m/84,n=Math.min(na,nb);return [['n acid',so(na,4)+' mol'],['n NaHCO₃',so(nb,4)+' mol'],['V(CO₂)',so(n*24.79,3)+' L']]},
 gv:G('Nêu được tính chất hoá học của acetic acid (tính acid: tác dụng với muối carbonate…); vận dụng tính toán theo phương trình.',['Khí làm bóng phồng lên là khí gì?','Chất nào hết trước khi dùng 60 mL giấm và 4 g baking soda?','Muốn bóng to hơn cần tăng chất nào?','Ứng dụng của giấm ăn trong đời sống?'],['Bước 1: Viết phương trình phản ứng.','Bước 2: Đặt số liệu, HS tính số mol từng chất.','Bước 3: Xác định chất hết, tính V(CO₂).','Bước 4: Liên hệ dùng giấm tẩy cặn ấm đun nước.'],['Sản phẩm khí của phản ứng? (CO₂)','8,4 g NaHCO₃ có bao nhiêu mol? (0,1 mol)'])});

them({id:'m2khtn_9_lenmen',lop:[9],bai:'Bài 29',ten:'Lên men glucose tạo ethylic alcohol',
 mota:'Kéo khối lượng glucose và hiệu suất. Glucose lên men nhờ enzyme của nấm men (khoảng 30–35 °C): C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Cứ 180 g glucose (lí thuyết) tạo 92 g ethylic alcohol và 88 g CO₂.',kt:[640,300],hoatHinh:true,
 tham:{m:{min:18,max:900,buoc:18,mac:180,ten:'Glucose',dv:'g'},H:{min:40,max:100,buoc:5,mac:80,ten:'Hiệu suất',dv:'%'}},
 ve:(v,st,t)=>{const n=v.m/180*v.H/100;let s=T(320,24,'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (men rượu, 30–35 °C)',{c:15,dam:1,m:'#6a1b9a'});
  s+=COC(70,90,150,180,0.75,'rgba(255,241,118,.45)','dung dịch glucose + men');for(let i=0;i<8;i++)s+=C(90+((i*19)%110),250-((t*40+i*25)%130),3,'#fff','#90a4ae',1);for(let i=0;i<10;i++)s+=EL(85+((i*13)%120),200+((i*17)%60),4,3,'#bcaaa4','none',0);
  s+=R(280,60,330,210,'#f5f9ff','#90a4ae',10,1.2);[['n(glucose) phản ứng = '+v.m+' : 180 × '+v.H+'%',so(n,3)+' mol'],['m(C₂H₅OH) = 2n × 46',so(2*n*46,2)+' g'],['V(C₂H₅OH) (D = 0,8 g/mL)',so(2*n*46/0.8,1)+' mL'],['V(CO₂) = 2n × 24,79',so(2*n*24.79,2)+' L']].forEach((q,i)=>{s+=T(296,88+i*48,q[0],{a:'start',c:12,m:'#455a64'})+T(296,108+i*48,q[1],{a:'start',c:15,dam:1})});return s},
 so:v=>{const n=v.m/180*v.H/100;return [['m(C₂H₅OH)',so(92*n,2)+' g'],['m(CO₂)',so(88*n,2)+' g'],['V(CO₂)',so(2*n*24.79,2)+' L']]},
 gv:G('Trình bày được tính chất của glucose (phản ứng lên men rượu); tính được lượng chất trong phản ứng lên men.',['Điều kiện để phản ứng lên men rượu xảy ra?','180 g glucose lên men hoàn toàn tạo bao nhiêu gam ethylic alcohol?','Vì sao hiệu suất thường nhỏ hơn 100%?','Ứng dụng của quá trình lên men trong đời sống?'],['Bước 1: Viết phương trình lên men.','Bước 2: Với 180 g, H = 100%, tính sản phẩm.','Bước 3: Đổi hiệu suất, tính lại.','Bước 4: Liên hệ làm cơm rượu, sản xuất cồn.'],['Lên men 360 g glucose (H = 100%) được bao nhiêu gam alcohol? (184 g)','Khí sinh ra khi lên men là gì? (CO₂)'])});

PL({id:'m2khtn_9_tinhbot',lop:[9],bai:'Bài 30',ten:'Nhận biết tinh bột bằng iodine',
 mota:'Nhỏ dung dịch iodine lên mẫu thực phẩm: mẫu có tinh bột chuyển màu xanh tím. Kéo mỗi mẫu vào nhóm kết quả đúng.',
 nhom:['Chuyển xanh tím (có tinh bột)','Không chuyển xanh tím'],
 muc:[['Lát khoai tây',0],['Cơm',0],['Bánh mì',0],['Bột sắn dây',0],['Dầu ăn',1],['Nước đường saccharose',1],['Lòng trắng trứng',1],['Muối ăn',1]],
 gv:G('Nêu được trạng thái tự nhiên, tính chất của tinh bột và cellulose; nhận biết tinh bột bằng iodine.',['Màu xanh tím xuất hiện khi nào?','Vì sao cơm nhai lâu có vị ngọt?','Đun nóng dung dịch hồ tinh bột có iodine thì màu thay đổi thế nào?','Cellulose có phản ứng màu với iodine không?'],['Bước 1: Giới thiệu thuốc thử iodine.','Bước 2: HS dự đoán kết quả với từng mẫu.','Bước 3: Xếp thẻ, kiểm tra.','Bước 4: Liên hệ vai trò của tinh bột trong khẩu phần.'],['Iodine nhận biết chất gì? (Tinh bột)','Dầu ăn có làm iodine chuyển xanh tím không? (Không)'])});

them({id:'m2khtn_9_protein',lop:[9],bai:'Bài 31',ten:'Sự đông tụ của protein khi đun nóng',
 mota:'Kéo nhiệt độ đun ống nghiệm chứa lòng trắng trứng. Khi đun nóng (khoảng trên 60 °C) protein bị đông tụ: dung dịch trong suốt chuyển thành chất rắn màu trắng đục – sự biến đổi không trở lại như cũ khi để nguội.',kt:[640,300],
 tham:{T:{min:20,max:100,buoc:5,mac:25,ten:'Nhiệt độ',dv:'°C'}},
 ve:(v,st,t)=>{const k=kep((v.T-55)/25,0,1);let s=T(320,24,'Đun nóng lòng trắng trứng',{c:16,dam:1});s+=ONG(220,44,190,0.6,'rgba('+Math.round(255)+','+Math.round(248+7*k)+','+Math.round(225+30*k)+','+(0.35+0.6*k)+')',26);
  if(k>0.2)for(let i=0;i<Math.round(k*30);i++)s+=C(205+((i*11)%30),160+((i*17)%60),3,'#fff','#e0e0e0',0.5);s+=DENCON(220,252,t,v.T>25);
  s+=R(330,70,280,160,'#fafafa','#cfd8dc',10,1)+T(470,100,v.T+' °C',{c:22,dam:1,m:'#e65100'})+TN(470,135,k<0.05?'Dung dịch protein trong suốt, nhớt':k<1?'Bắt đầu vẩn đục – protein đang đông tụ':'Protein đông tụ hoàn toàn thành chất rắn trắng',30,{c:13.5,dam:1,m:k<0.05?'#455a64':'#c62828'});return s},
 so:v=>[['Nhiệt độ',v.T+' °C'],['Trạng thái',v.T<55?'Lỏng, trong':v.T<80?'Đông tụ một phần':'Đông tụ hoàn toàn'],['Biến đổi','Không thuận nghịch']],
 gv:G('Trình bày được tính chất của protein (bị đông tụ khi đun nóng, phản ứng thuỷ phân) và vai trò đối với cơ thể.',['Vì sao luộc trứng thì lòng trắng đông lại?','Nấu canh cua, “riêu cua” nổi lên là do đâu?','Để nguội trứng luộc, lòng trắng có trở lại dạng lỏng không?','Ngoài nhiệt, còn yếu tố nào làm protein đông tụ?'],['Bước 1: Dự đoán hiện tượng khi đun.','Bước 2: Tăng dần nhiệt độ, quan sát.','Bước 3: Giải thích hiện tượng đông tụ.','Bước 4: Liên hệ nấu ăn, khử trùng bằng nhiệt.'],['Protein đông tụ khi gặp yếu tố nào? (Nhiệt độ cao, acid, muối kim loại nặng…)','Riêu cua nổi lên do hiện tượng gì? (Protein đông tụ)'])});

them({id:'m2khtn_9_polymer',lop:[9],bai:'Bài 32',ten:'Phản ứng trùng hợp tạo polyethylene',
 mota:'Kéo số mắt xích n. Nhiều phân tử ethylene (monomer) kết hợp với nhau thành phân tử polyethylene (PE) rất lớn: nCH₂=CH₂ → (–CH₂–CH₂–)ₙ. Khối lượng phân tử polymer = 28 × n.',kt:[640,300],
 tham:{n:{min:1,max:10,buoc:1,mac:4,ten:'Số mắt xích hiển thị n'},N:{min:1000,max:50000,buoc:1000,mac:10000,ten:'Hệ số trùng hợp thực tế',dv:''}},
 ve:(v)=>{let s=T(320,24,'nCH₂=CH₂ → (–CH₂–CH₂–)ₙ',{c:17,dam:1,m:'#6a1b9a'});const w=56,x0=320-v.n*w/2;
  for(let i=0;i<v.n;i++){const x=x0+i*w;s+=R(x+2,100,w-4,40,i%2?'#e3f2fd':'#e8f5e9','#90a4ae',6,1)+T(x+w/2,125,'–CH₂–CH₂–',{c:10.5,dam:1})}s+=T(x0-10,125,'…',{a:'end',c:16})+T(x0+v.n*w+10,125,'…',{a:'start',c:16});
  s+=T(320,170,'Đoạn mạch gồm '+v.n+' mắt xích (mỗi mắt xích 28 amu)',{c:13});s+=R(110,200,420,80,'#fff8e1','#f9a825',10,1.2)+T(320,228,'Phân tử PE thực tế: n ≈ '+ns(v.N),{c:14})+T(320,258,'M ≈ 28 × '+ns(v.N)+' = '+ns(28*v.N)+' amu',{c:16,dam:1,m:'#e65100'});return s},
 so:v=>[['Monomer','Ethylene (CH₂=CH₂)'],['M đoạn hiển thị',(28*v.n)+' amu'],['M phân tử PE',ns(28*v.N)+' amu']],
 gv:G('Nêu được khái niệm polymer, monomer, mắt xích, phản ứng trùng hợp; nêu ứng dụng và tác hại của rác thải nhựa.',['Monomer tạo nên polyethylene là chất nào?','Vì sao polymer có khối lượng phân tử rất lớn?','Kể đồ dùng làm từ PE.','Vì sao cần hạn chế túi nilon dùng một lần?'],['Bước 1: Giới thiệu monomer ethylene.','Bước 2: Tăng n, quan sát mạch dài ra.','Bước 3: Tính khối lượng phân tử với n thực tế.','Bước 4: Thảo luận rác thải nhựa.'],['Mắt xích của PE là gì? (–CH₂–CH₂–)','PE có n = 10 000 thì M bằng? (280 000 amu)'])});

them({id:'m2khtn_9_vtd',lop:[9],bai:'Bài 33',ten:'Thành phần nguyên tố của vỏ Trái Đất',
 mota:'Kéo thanh trượt để chọn nguyên tố. Vỏ Trái Đất chứa nhiều nhất oxygen và silicon (dưới dạng oxide, silicate), tiếp theo là aluminium, iron, calcium… Các nguồn tài nguyên khoáng sản cần được khai thác hợp lí (số liệu theo khối lượng, gần đúng).',kt:[640,300],
 tham:{k:{min:0,max:8,buoc:1,mac:0,ten:'Nguyên tố (0–8)'}},
 ve:(v)=>{const D=[['Oxygen (O)',46.6],['Silicon (Si)',27.7],['Aluminium (Al)',8.1],['Iron (Fe)',5],['Calcium (Ca)',3.6],['Sodium (Na)',2.8],['Potassium (K)',2.6],['Magnesium (Mg)',2.1],['Khác',1.5]];let s=TRON(150,150,110,D.map((d,i)=>[d[0],d[1],i===v.k?'#e53935':MAU[i%10]+'99']));
  s+=COTNGANG(300,20,330,D.map((d,i)=>[d[0],d[1],i===v.k?'#e53935':'#b0bec5']),50,'%',{ls:1,lw:110,h:22,g:8});s+=T(150,290,D[v.k][0]+': ≈ '+so(D[v.k][1],1)+'%',{c:14,dam:1,m:'#c62828'});return s},
 so:v=>{const D=[['O',46.6],['Si',27.7],['Al',8.1],['Fe',5],['Ca',3.6],['Na',2.8],['K',2.6],['Mg',2.1],['Khác',1.5]];return [['Nguyên tố',D[v.k][0]],['Phần trăm khối lượng','≈ '+so(D[v.k][1],1)+'%'],['O + Si','≈ 74,3%']]},
 gv:G('Nêu được sơ lược về thành phần hoá học của vỏ Trái Đất; nêu được các nguồn tài nguyên và sự cần thiết khai thác hợp lí.',['Hai nguyên tố nào chiếm nhiều nhất trong vỏ Trái Đất?','Kim loại nào phổ biến nhất trong vỏ Trái Đất?','Vì sao tài nguyên khoáng sản cần khai thác tiết kiệm?','Kể tên một số khoáng sản ở Việt Nam.'],['Bước 1: Quan sát biểu đồ, xếp thứ tự nguyên tố.','Bước 2: Chọn từng nguyên tố, đọc %.','Bước 3: Liên hệ khoáng vật chứa các nguyên tố.','Bước 4: Thảo luận khai thác bền vững.'],['Nguyên tố chiếm nhiều nhất? (Oxygen)','Kim loại phổ biến nhất trong vỏ Trái Đất? (Aluminium)'])});

them({id:'m2khtn_9_davoi',lop:[9],bai:'Bài 34',ten:'Nung đá vôi sản xuất vôi sống',
 mota:'Kéo khối lượng đá vôi, hàm lượng CaCO₃ và hiệu suất. CaCO₃ → CaO + CO₂ (nhiệt độ cao). Cứ 100 tấn CaCO₃ tạo 56 tấn CaO và 44 tấn CO₂. Khí CO₂ thải ra góp phần gây hiệu ứng nhà kính.',kt:[640,300],
 tham:{m:{min:1,max:100,buoc:1,mac:10,ten:'Đá vôi',dv:'tấn'},p:{min:60,max:100,buoc:5,mac:90,ten:'Hàm lượng CaCO₃',dv:'%'},H:{min:50,max:100,buoc:5,mac:85,ten:'Hiệu suất',dv:'%'}},
 ve:(v)=>{const c=v.m*v.p/100*v.H/100;let s=T(320,24,'CaCO₃ → CaO + CO₂↑ (t° cao)',{c:16,dam:1,m:'#6a1b9a'});
  s+=PG([[90,270],[110,90],[210,90],[230,270]],'#d7ccc8','#5d4037',2.5)+R(130,60,60,30,'#8d6e63','#5d4037',2,1.5);for(let i=0;i<12;i++)s+=R(115+((i*23)%90),110+((i*37)%120),14,10,'#f5f5f5','#9e9e9e',2,1);s+=MUI(160,60,160,30,'#9e9e9e',2)+T(170,36,'CO₂',{a:'start',c:12});s+=T(160,290,'lò nung vôi',{c:12});
  s+=R(280,60,330,210,'#f5f9ff','#90a4ae',10,1.2);[['m(CaCO₃) phản ứng = '+v.m+' × '+v.p+'% × '+v.H+'%',so(c,2)+' tấn'],['m(CaO) = m(CaCO₃) × 56 : 100',so(c*0.56,3)+' tấn'],['m(CO₂) = m(CaCO₃) × 44 : 100',so(c*0.44,3)+' tấn']].forEach((q,i)=>{s+=T(296,92+i*60,q[0],{a:'start',c:12,m:'#455a64'})+T(296,114+i*60,q[1],{a:'start',c:16,dam:1,m:i===1?'#2e7d32':i===2?'#c62828':'#000'})});return s},
 so:v=>{const c=v.m*v.p/100*v.H/100;return [['CaCO₃ phản ứng',so(c,2)+' tấn'],['Vôi sống CaO',so(c*0.56,3)+' tấn'],['CO₂ thải ra',so(c*0.44,3)+' tấn']]},
 gv:G('Nêu được quá trình khai thác đá vôi, ứng dụng của đá vôi; tính toán lượng vôi sống thu được.',['Phản ứng nung vôi thuộc loại phản ứng gì?','Từ 10 tấn đá vôi 90% CaCO₃, H = 85% thu được bao nhiêu tấn vôi sống?','Lò nung vôi ảnh hưởng thế nào đến môi trường?','Kể ứng dụng của đá vôi, vôi sống.'],['Bước 1: Viết phương trình nung vôi.','Bước 2: Tính với số liệu mặc định.','Bước 3: Đổi số liệu, HS tự tính.','Bước 4: Thảo luận tác động môi trường.'],['Nung 100 kg CaCO₃ (H = 100%) được bao nhiêu kg CaO? (56 kg)','Khí thải của lò nung vôi? (CO₂)'])});

them({id:'m2khtn_9_nhakinh',lop:[9],bai:'Bài 35',ten:'Khí CO₂ và hiệu ứng nhà kính',
 mota:'Kéo nồng độ CO₂ trong khí quyển rồi bấm Chạy. Ánh sáng Mặt Trời làm nóng mặt đất; mặt đất phát bức xạ nhiệt, một phần bị khí nhà kính (CO₂, CH₄…) giữ lại. CO₂ càng nhiều, nhiệt bị giữ lại càng nhiều, Trái Đất ấm lên (mô hình định tính, số liệu ước lượng).',kt:[640,330],hoatHinh:true,
 tham:{c:{min:280,max:800,buoc:20,mac:420,ten:'Nồng độ CO₂',dv:'ppm'}},
 ve:(v,st,t)=>{let s=R(0,0,640,330,'#e3f2fd','none',0,0)+R(0,260,640,70,'#a5d6a7','none',0,0)+C(60,40,26,'#fff176','#f9a825',2);const p=(v.c-280)/520;
  s+=R(0,70,640,40,'rgba(158,158,158,'+(0.1+0.4*p)+')','none',0,0)+T(560,94,'lớp khí nhà kính',{c:11,m:'#424242'});
  for(let i=0;i<4;i++){const u=((t*0.5+i/4)%1);s+=MUI(90+i*110,30+u*0.0,90+i*110+60*u,30+230*u,'#f9a825',2)}
  for(let i=0;i<6;i++){const u=((t*0.4+i/6)%1),x=120+i*80;const giu=i/6<0.3+0.6*p;if(u<0.5)s+=P(`M${x} ${260-u*300} q5 -6 0 -12 q-5 -6 0 -12`,'none','#e53935',2);else if(giu)s+=P(`M${x+10} ${110+(u-0.5)*300} q5 6 0 12 q-5 6 0 12`,'none','#e53935',2);else s+=P(`M${x} ${110-(u-0.5)*200} q5 -6 0 -12`,'none','#ef9a9a',2)}
  const dT=2*Math.log2(v.c/280);s+=R(430,150,190,90,'#fff','#90a4ae',10,1)+T(525,176,'Nhiệt độ tăng ước lượng',{c:12})+T(525,206,'+'+so(dT,1)+' °C',{c:22,dam:1,m:'#c62828'})+T(525,228,'so với thời tiền công nghiệp',{c:10.5,m:'#607d8b'});return s},
 so:v=>[['CO₂',v.c+' ppm'],['So với 280 ppm','gấp '+so(v.c/280,2)+' lần'],['Ấm lên (ước lượng)','+'+so(2*Math.log2(v.c/280),1)+' °C']],
 gv:G('Nêu được nguồn carbon, chu trình carbon; giải thích được hiệu ứng nhà kính, sự ấm lên toàn cầu và biện pháp giảm thiểu.',['Khí nhà kính giữ lại loại bức xạ nào?','Hoạt động nào của con người làm tăng CO₂?','Trái Đất ấm lên gây ra hậu quả gì?','Em có thể làm gì để giảm phát thải CO₂?'],['Bước 1: Chạy ở 280 ppm, mô tả đường đi của năng lượng.','Bước 2: Tăng CO₂, quan sát nhiệt bị giữ lại.','Bước 3: Thảo luận nguồn phát thải.','Bước 4: Đề xuất hành động giảm phát thải.'],['Khí nhà kính chủ yếu? (CO₂, CH₄…)','Một biện pháp giảm CO₂? (Trồng rừng, tiết kiệm năng lượng, dùng năng lượng tái tạo)'])});

const BS={A:'T',T:'A',G:'C',C:'G'},PM={A:'U',T:'A',G:'C',C:'G'};
const CODON=(()=>{const B='UCAG',A='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG',T3={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr','*':'KT',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly'};const o={};let k=0;for(const x of B)for(const y of B)for(const z of B)o[x+y+z]=T3[A[k++]];return o})();
const MNU={A:'#ef5350',T:'#42a5f5',U:'#ab47bc',G:'#66bb6a',C:'#ffa726'};
const taoMach=n=>{const k='ATGC';let s='';for(let i=0;i<n;i++)s+=k[Math.floor(Math.random()*4)];return s};
them({id:'m2khtn_9_adn',lop:[9],bai:'Bài 38',ten:'Cấu trúc DNA và nguyên tắc bổ sung',
 mota:'Bấm “Tạo mạch mới” để có một mạch DNA ngẫu nhiên; mạch còn lại được xây dựng theo nguyên tắc bổ sung: A liên kết với T, G liên kết với C. Mỗi cặp nucleotide dài khoảng 3,4 Å; chiều dài đoạn gene L = (N : 2) × 3,4 Å.',kt:[640,300],
 trangthai:()=>({m:'ATGCCGTAATCG',hien:true}),
 ve:(v,st)=>{let s='';const n=st.m.length,w=Math.min(46,560/n),x0=320-n*w/2;s+=T(320,26,'Mạch 1 (5′ → 3′) và mạch 2 bổ sung',{c:14,dam:1});
  for(let i=0;i<n;i++){const a=st.m[i],b=BS[a],x=x0+i*w+w/2;s+=R(x-w/2+2,60,w-4,40,MNU[a],'#fff',4,1)+T(x,86,a,{c:16,dam:1,m:'#fff'})+L(x,100,x,140,'#9e9e9e',1.5,a==='A'||a==='T'?'':'3 2');if(st.hien)s+=R(x-w/2+2,140,w-4,40,MNU[b],'#fff',4,1)+T(x,166,b,{c:16,dam:1,m:'#fff'});else s+=R(x-w/2+2,140,w-4,40,'#fafafa','#bdbdbd',4,1)+T(x,166,'?',{c:16,m:'#9e9e9e'})}
  const N=2*n,A=[...st.m].filter(c=>c==='A'||c==='T').length;s+=T(320,214,'N = '+N+' nucleotide;  A = T = '+A+';  G = C = '+(n-A),{c:14,dam:1})+T(320,240,'L = (N : 2) × 3,4 = '+so(n*3.4,1)+' Å',{c:14,dam:1,m:'#1565c0'})+T(320,270,'A – T: 2 liên kết hydrogen (nét liền);  G – C: 3 liên kết hydrogen (nét đứt)',{c:11.5,m:'#607d8b'});return s},
 nut:[{ten:'Tạo mạch mới',lam:(v,st)=>{st.m=taoMach(12);st.hien=false}},{ten:'Ẩn/hiện mạch 2',lam:(v,st)=>{st.hien=!st.hien}},{ten:'Hiện đáp án',lam:(v,st)=>{st.hien=true}}],
 so:(v,st)=>{const A=[...st.m].filter(c=>c==='A'||c==='T').length,n=st.m.length;return [['Số nucleotide N',String(2*n)],['A = T',String(A)],['G = C',String(n-A)],['Chiều dài L',so(n*3.4,1)+' Å']]},
 gv:G('Nêu được cấu trúc DNA (hai mạch, các loại nucleotide); nguyên tắc bổ sung; tính được số nucleotide, chiều dài gene.',['Các loại nucleotide của DNA là gì?','Nguyên tắc bổ sung được thể hiện thế nào?','Biết mạch 1, xác định mạch 2 thế nào?','Vì sao trong DNA luôn có A = T, G = C?'],['Bước 1: Quan sát đoạn DNA mẫu.','Bước 2: Tạo mạch mới, ẩn mạch 2, HS tự viết mạch bổ sung.','Bước 3: Hiện đáp án, đối chiếu.','Bước 4: Tính N, L.'],['Mạch 1: ATGC, mạch 2? (TACG)','Đoạn DNA 20 cặp nucleotide dài bao nhiêu? (68 Å)'])});

them({id:'m2khtn_9_phienma',lop:[9],bai:'Bài 39',ten:'Phiên mã: từ gene tạo ra mRNA',
 mota:'Bấm Chạy: enzyme di chuyển dọc mạch khuôn của gene, tổng hợp mRNA theo nguyên tắc bổ sung: A (mạch khuôn) – U, T – A, G – C, C – G. mRNA có trình tự giống mạch bổ sung của gene, chỉ thay T bằng U.',kt:[640,300],hoatHinh:true,
 trangthai:()=>({k:0,m:'TACAAAGTACCT'}),buoc:(v,st,dt)=>{st.k=Math.min(st.m.length,st.k+dt*2.5)},
 nut:[{ten:'Gene mới',lam:(v,st)=>{st.m='TAC'+taoMach(9);st.k=0}}],
 ve:(v,st)=>{let s='';const n=st.m.length,w=44,x0=320-n*w/2,k=Math.floor(st.k);s+=T(320,26,'Mạch khuôn của gene (3′ → 5′) và mRNA được tổng hợp',{c:14,dam:1});
  for(let i=0;i<n;i++){const a=st.m[i],x=x0+i*w+w/2;s+=R(x-w/2+2,70,w-4,36,MNU[a],'#fff',4,1)+T(x,94,a,{c:15,dam:1,m:'#fff'});if(i<k){const b=PM[a];s+=R(x-w/2+2,150,w-4,36,MNU[b],'#fff',18,1)+T(x,174,b,{c:15,dam:1,m:'#fff'})}}
  const xe=x0+Math.min(st.k,n)*w;s+=EL(xe,128,30,58,'rgba(255,193,7,.25)','#f9a825',2)+T(xe,232,'enzyme',{c:11,m:'#f57f17'});
  s+=T(8,92,'gene',{a:'start',c:11})+T(8,172,'mRNA',{a:'start',c:11});const mr=[...st.m.slice(0,k)].map(c=>PM[c]).join('');s+=T(320,268,'mRNA: 5′– '+(mr||'…')+' –3′',{c:15,dam:1,m:'#6a1b9a'});return s},
 so:(v,st)=>[['Đã tổng hợp',Math.floor(st.k)+'/'+st.m.length+' nucleotide'],['Quy tắc','A–U, T–A, G–C, C–G'],['Số bộ ba (codon)',String(Math.floor(st.m.length/3))]],
 gv:G('Nêu được khái niệm phiên mã, nguyên tắc bổ sung trong phiên mã; phân biệt tái bản DNA và phiên mã.',['mRNA được tổng hợp dựa trên mạch nào của gene?','Trong phiên mã, A của mạch khuôn liên kết với nucleotide nào?','mRNA khác mạch bổ sung của gene ở điểm nào?','Ý nghĩa của phiên mã?'],['Bước 1: Chạy, HS đọc từng cặp bổ sung.','Bước 2: Tạo gene mới, HS tự viết mRNA trước.','Bước 3: So sánh với kết quả mô phỏng.','Bước 4: Phân biệt tái bản và phiên mã.'],['Mạch khuôn TAC → mRNA? (AUG)','Trong RNA, nucleotide nào thay cho T? (U)'])});

them({id:'m2khtn_9_dichma',lop:[9],bai:'Bài 40',ten:'Dịch mã: từ mRNA đến chuỗi amino acid',
 mota:'Bấm Chạy: ribosome trượt trên mRNA, đọc từng bộ ba (codon) từ codon mở đầu AUG; mỗi codon tương ứng một amino acid, đến codon kết thúc (UAA, UAG, UGA) thì dừng. Trình tự nucleotide trên mRNA quy định trình tự amino acid của chuỗi polypeptide.',kt:[640,300],hoatHinh:true,
 tham:{k:{min:0,max:2,buoc:1,mac:0,ten:'Đoạn mRNA (0–2)'}},
 trangthai:()=>({p:0}),khiDoi:(v,st)=>{st.p=0},buoc:(v,st,dt)=>{st.p=Math.min(7,st.p+dt*1.2)},
 ve:(v,st)=>{const m=DM9[v.k];let s=T(320,26,'mRNA: 5′– '+m.match(/.{3}/g).join(' ')+' –3′',{c:14,dam:1,m:'#6a1b9a'});const cd=m.match(/.{3}/g),w=80,x0=320-cd.length*w/2,k=Math.floor(st.p);
  cd.forEach((c,i)=>{const x=x0+i*w;s+=R(x+3,80,w-6,30,i<k?'#ede7f6':'#fafafa','#9575cd',6,1)+T(x+w/2,100,c,{c:14,dam:1})});
  const xr=x0+Math.min(k,cd.length-1)*w+w/2;s+=EL(xr,96,52,34,'rgba(129,199,132,.35)','#2e7d32',2)+T(xr,62,'ribosome',{c:11,m:'#2e7d32'});
  let dung=false;cd.slice(0,k).forEach((c,i)=>{if(dung)return;const a=CODON[c]||'?';if(a==='KT'){dung=true;return}s+=C(x0+i*w+w/2,170,22,MAU[i%10],'#fff',1.5)+T(x0+i*w+w/2,175,a,{c:12,dam:1,m:'#fff'});if(i>0)s+=L(x0+i*w+w/2-58,170,x0+i*w+w/2-22,170,'#455a64',2)});
  s+=T(320,230,dung?'Gặp codon kết thúc → dịch mã dừng, chuỗi polypeptide được giải phóng':'Ribosome đang đọc codon thứ '+(Math.min(k,cd.length-1)+1),{c:13.5,dam:1,m:dung?'#c62828':'#455a64'});
  s+=T(320,262,'Một số codon: AUG – Met (mở đầu); UUU – Phe; GGC – Gly; AAA – Lys; GAA – Glu; UGG – Trp; UAA – kết thúc',{c:10.5,m:'#607d8b'});return s},
 so:(v,st)=>{const cd=DM9[v.k].match(/.{3}/g);let aa=[];for(const c of cd.slice(0,Math.floor(st.p))){const a=CODON[c];if(a==='KT')break;aa.push(a)}return [['Số codon đã đọc',String(Math.min(Math.floor(st.p),cd.length))],['Chuỗi amino acid',aa.join('–')||'…'],['Số amino acid',String(aa.length)]]},
 gv:G('Nêu được khái niệm dịch mã, mã di truyền (bộ ba); nêu được mối quan hệ gene → mRNA → protein → tính trạng.',['Mỗi amino acid được mã hoá bởi mấy nucleotide?','Dịch mã bắt đầu và kết thúc ở codon nào?','Codon kết thúc có mã hoá amino acid không?','Vì sao nói gene quy định tính trạng thông qua protein?'],['Bước 1: Chia mRNA thành các bộ ba.','Bước 2: Chạy, HS tra bảng mã gọi tên amino acid.','Bước 3: Đổi đoạn mRNA, lặp lại.','Bước 4: Lập sơ đồ gene → mRNA → protein → tính trạng.'],['AUG mã hoá amino acid gì? (Met – mở đầu)','UAA có ý nghĩa gì? (Kết thúc dịch mã)'])});
const DM9=['AUGUUUGGCAAAGAAUAA','AUGGCUUGGCAUUCUUAG','AUGGAUUAUCGUGUUUGA'];

them({id:'m2khtn_9_dotbiengene',lop:[9],bai:'Bài 41',ten:'Các dạng đột biến gene (một cặp nucleotide)',
 mota:'Chọn dạng đột biến: thay thế, mất hoặc thêm một cặp nucleotide ở vị trí đã chọn. Quan sát mRNA và chuỗi amino acid trước và sau đột biến: đột biến thay thế có thể chỉ đổi 1 amino acid (hoặc không đổi), còn mất/thêm làm lệch khung đọc, thay đổi nhiều amino acid phía sau.',kt:[640,320],
 tham:{d:{min:0,max:2,buoc:1,mac:0,ten:'Dạng (0 thay, 1 mất, 2 thêm)'},vt:{min:4,max:12,buoc:1,mac:5,ten:'Vị trí nucleotide'}},
 ve:(v)=>{const goc='AUGUUUGGCAAAGAAUAA';let m=goc;const i=v.vt-1;if(v.d===0)m=goc.slice(0,i)+(goc[i]==='G'?'A':'G')+goc.slice(i+1);else if(v.d===1)m=goc.slice(0,i)+goc.slice(i+1);else m=goc.slice(0,i)+'G'+goc.slice(i);
  const dich=x=>{const r=[];for(let k=0;k+3<=x.length;k+=3){const a=CODON[x.slice(k,k+3)]||'?';if(a==='KT'){r.push('KT');break}r.push(a)}return r};
  let s=T(320,24,['Thay thế một cặp nucleotide','Mất một cặp nucleotide','Thêm một cặp nucleotide'][v.d]+' ở vị trí '+v.vt,{c:15,dam:1});
  const hang=(y,x,lb)=>{let q=T(20,y+20,lb,{a:'start',c:12,dam:1});for(let k=0;k<x.length;k++){const xx=110+k*27;const kh=x!==goc&&(v.d===0?k===i:k>=i);q+=R(xx,y,25,28,kh?'#ffcdd2':'#f5f5f5',k%3===2?'#9575cd':'#e0e0e0',3,1)+T(xx+12.5,y+19,x[k],{c:13,dam:1})}return q};
  s+=hang(50,goc,'mRNA gốc')+T(110,104,'Chuỗi aa: '+dich(goc).join(' – '),{a:'start',c:13,m:'#2e7d32',dam:1});
  s+=hang(140,m,'Sau đột biến')+T(110,194,'Chuỗi aa: '+dich(m).join(' – '),{a:'start',c:13,m:'#c62828',dam:1});
  const a1=dich(goc),a2=dich(m);let khac=0;for(let k=0;k<Math.max(a1.length,a2.length);k++)if(a1[k]!==a2[k])khac++;s+=T(320,250,'Số vị trí amino acid bị thay đổi: '+khac,{c:14,dam:1})+T(320,280,'(KT: codon kết thúc – dịch mã dừng)',{c:11,m:'#607d8b'});return s},
 so:v=>[['Dạng',['Thay thế','Mất','Thêm'][v.d]],['Lệch khung đọc',v.d===0?'Không':'Có'],['Vị trí',String(v.vt)]],
 gv:G('Nêu được khái niệm đột biến gene, các dạng đột biến điểm (mất, thêm, thay thế một cặp nucleotide) và hậu quả.',['Dạng đột biến nào gây lệch khung đọc?','Vì sao đột biến thay thế đôi khi không làm đổi amino acid?','Đột biến ở gần đầu gene hay cuối gene gây hậu quả lớn hơn (với mất/thêm)?','Nêu một số tác nhân gây đột biến.'],['Bước 1: Chọn thay thế, đổi vị trí, nhận xét.','Bước 2: Chọn mất, thêm, so sánh.','Bước 3: Lập bảng hậu quả các dạng.','Bước 4: Liên hệ phòng tránh tác nhân gây đột biến.'],['Mất 1 cặp nucleotide gây hậu quả gì? (Lệch khung đọc, thay đổi nhiều amino acid)','Đột biến gene là gì? (Biến đổi trong cấu trúc gene)'])});

them({id:'m2khtn_9_lienket',lop:[9],bai:'Bài 45',ten:'Di truyền liên kết: phép lai phân tích ở ruồi giấm',
 mota:'Lai ruồi đực F₁ thân xám, cánh dài (dị hợp hai cặp gene) với ruồi cái thân đen, cánh cụt. Nếu hai gene nằm trên hai NST khác nhau (phân li độc lập) thì đời con có 4 kiểu hình tỉ lệ 1 : 1 : 1 : 1; nếu hai gene cùng nằm trên một NST (liên kết hoàn toàn) thì chỉ có 2 kiểu hình tỉ lệ 1 : 1.',kt:[640,330],
 tham:{k:{min:0,max:1,buoc:1,mac:1,ten:'0 phân li độc lập, 1 liên kết'},n:{min:100,max:1000,buoc:100,mac:400,ten:'Số con',dv:''}},
 trangthai:()=>({d:null}),khiDoi:(v,st)=>{st.d=null},
 nut:[{ten:'Lai (ngẫu nhiên)',lam:(v,st)=>{const d=[0,0,0,0];for(let i=0;i<v.n;i++){const r=Math.random();if(v.k)d[r<0.5?0:3]++;else d[Math.floor(r*4)]++}st.d=d}}],
 ve:(v,st)=>{let s=T(320,24,'P: ♂ xám, dài (F₁) × ♀ đen, cụt',{c:15,dam:1});s+=T(320,48,v.k?'Hai gene cùng nằm trên một NST (liên kết hoàn toàn)':'Hai gene nằm trên hai cặp NST khác nhau',{c:13,m:'#6a1b9a'});
  const KH=['Xám, dài','Xám, cụt','Đen, dài','Đen, cụt'];const lt=v.k?[0.5,0,0,0.5]:[0.25,0.25,0.25,0.25];const d=st.d||lt.map(x=>x*v.n);
  KH.forEach((k,i)=>{const x=90+i*130,h=d[i]/v.n*300;s+=R(x,250-h,80,h,MAU[i],'none',4,0)+T(x+40,242-h,ns(d[i]),{c:13,dam:1})+T(x+40,300,k,{c:12.5,dam:1});
   s+=EL(x+40,272,16,10,i<2?'#bdbdbd':'#424242','#212121',1)+(i%2===0?EL(x+40,272,22,7,'rgba(227,242,253,.8)','#90a4ae',1):EL(x+48,272,8,5,'rgba(227,242,253,.8)','#90a4ae',1))});
  s+=T(320,318,st.d?'Kết quả lai thực tế (ngẫu nhiên)':'Tỉ lệ lí thuyết – bấm “Lai” để mô phỏng',{c:11.5,m:'#607d8b'});return s},
 so:(v,st)=>[['Tỉ lệ lí thuyết',v.k?'1 : 1 (2 kiểu hình)':'1 : 1 : 1 : 1'],['Kết quả',st.d?st.d.join(' : '):'chưa lai'],['Kết luận',v.k?'Gene liên kết di truyền cùng nhau':'Phân li độc lập']],
 gv:G('Nêu được khái niệm di truyền liên kết; phân biệt di truyền liên kết với phân li độc lập; nêu ý nghĩa.',['Vì sao liên kết hoàn toàn chỉ cho 2 kiểu hình?','Đối tượng thí nghiệm của Morgan là gì? Vì sao chọn đối tượng đó?','Di truyền liên kết có ý nghĩa gì trong chọn giống?','Số nhóm gene liên kết bằng gì?'],['Bước 1: Chọn phân li độc lập, bấm Lai, nhận xét tỉ lệ.','Bước 2: Chọn liên kết, bấm Lai, so sánh.','Bước 3: Giải thích bằng sự phân li của NST.','Bước 4: Liên hệ ứng dụng chọn giống.'],['Lai phân tích ruồi F₁ liên kết hoàn toàn cho tỉ lệ? (1 : 1)','Phân li độc lập cho tỉ lệ? (1 : 1 : 1 : 1)'])});

them({id:'m2khtn_9_dbnst',lop:[9],bai:'Bài 46',ten:'Đột biến cấu trúc nhiễm sắc thể',
 mota:'Chọn dạng đột biến cấu trúc NST và quan sát trình tự các đoạn (A–H, ● là tâm động): mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn (giữa hai NST không tương đồng). Đột biến cấu trúc NST thường gây hại cho sinh vật.',kt:[640,300],
 tham:{d:{min:0,max:3,buoc:1,mac:0,ten:'Dạng (0 mất, 1 lặp, 2 đảo, 3 chuyển)'}},
 ve:(v)=>{const goc='AB●CDEFGH',goc2='MN●OPQR';const sau=[['AB●CEFGH',goc2],['AB●CDEDEFGH',goc2],['AB●CFEDGH',goc2],['AB●CDEFQR','MN●OPGH']][v.d];
  const ve1=(chuoi,y,mau,lb)=>{let q=T(40,y+20,lb,{a:'start',c:12,dam:1});[...chuoi].forEach((c,i)=>{const x=150+i*40;if(c==='●')q+=C(x+18,y+14,9,'#37474f');else q+=R(x,y,36,28,mau(c),'#fff',8,1)+T(x+18,y+19,c,{c:14,dam:1,m:'#fff'})});return q};
  const m1=c=>'ABCDEFGH'.includes(c)?'#5c6bc0':'#ef6c00';
  let s=T(320,24,['Mất đoạn (mất đoạn D)','Lặp đoạn (đoạn DE lặp lại)','Đảo đoạn (đoạn DEF quay 180°)','Chuyển đoạn giữa hai NST không tương đồng'][v.d],{c:15,dam:1});
  s+=ve1(goc,60,m1,'NST 1 ban đầu')+ve1(goc2,100,m1,'NST 2 ban đầu')+MUI(320,140,320,170,'#455a64',2)+ve1(sau[0],180,m1,'NST 1 sau')+ve1(sau[1],220,m1,'NST 2 sau');
  s+=T(320,282,['Giảm số lượng gene trên NST','Tăng số lượng gene (đoạn lặp)','Thay đổi vị trí gene trên NST','Gene chuyển sang NST khác'][v.d],{c:13.5,dam:1,m:'#c62828'});return s},
 so:v=>[['Dạng',['Mất đoạn','Lặp đoạn','Đảo đoạn','Chuyển đoạn'][v.d]],['Số đoạn NST 1 sau','8 → '+[7,10,8,8][v.d]],['Hậu quả chung','Thường có hại']],
 gv:G('Nêu được khái niệm đột biến NST; phân biệt các dạng đột biến cấu trúc NST; nêu hậu quả.',['Dạng nào làm giảm số gene trên NST?','Đảo đoạn có làm thay đổi số gene không?','Chuyển đoạn khác các dạng còn lại ở điểm nào?','Kể một bệnh ở người do đột biến cấu trúc NST.'],['Bước 1: Lần lượt xem 4 dạng.','Bước 2: HS mô tả thay đổi trình tự đoạn.','Bước 3: Lập bảng so sánh.','Bước 4: Liên hệ tác hại, ý nghĩa.'],['ABCDEFGH → ABCFEDGH là dạng gì? (Đảo đoạn)','Mất đoạn làm số gene thay đổi thế nào? (Giảm)'])});

them({id:'m2khtn_9_mumau',lop:[9],bai:'Bài 47',ten:'Di truyền bệnh mù màu (gene trên NST X)',
 mota:'Chọn kiểu gene của mẹ và bố. Gene gây mù màu (đỏ – lục) là gene lặn a nằm trên NST X, không có alen trên Y. Ô Punnett cho thấy tỉ lệ con trai, con gái mắc bệnh; con trai chỉ có một NST X (nhận từ mẹ) nên chỉ cần một gene a là biểu hiện bệnh – vì vậy nam dễ mắc hơn nữ.',kt:[640,320],
 tham:{me:{min:0,max:2,buoc:1,mac:1,ten:'Mẹ (0 XᴬXᴬ, 1 XᴬXᵃ, 2 XᵃXᵃ)'},bo:{min:0,max:1,buoc:1,mac:0,ten:'Bố (0 XᴬY, 1 XᵃY)'}},
 ve:(v)=>{const me=[['A','A'],['A','a'],['a','a']][v.me],bo=[v.bo?'a':'A','Y'];let s=T(320,24,'Mẹ X'+(me[0]==='A'?'ᴬ':'ᵃ')+'X'+(me[1]==='A'?'ᴬ':'ᵃ')+'  ×  Bố '+(bo[0]==='A'?'Xᴬ':'Xᵃ')+'Y',{c:16,dam:1});
  const g=a=>a==='Y'?'Y':'X'+(a==='A'?'ᴬ':'ᵃ');const x0=170,y0=60,w=130,h=70;s+=T(x0-30,y0+h+h/2,'Mẹ',{c:12,dam:1})+T(x0+w*1.5+30,y0-6,'Bố',{c:12,dam:1});
  bo.forEach((b,j)=>{s+=R(x0+w*(j+1),y0,w,40,'#e3f2fd','#90a4ae',0,1)+T(x0+w*(j+1)+w/2,y0+26,g(b),{c:15,dam:1})});
  me.forEach((m,i)=>{s+=R(x0,y0+40+h*i,w,h,'#fce4ec','#90a4ae',0,1)+T(x0+w/2,y0+40+h*i+h/2+5,g(m),{c:15,dam:1});bo.forEach((b,j)=>{const trai=b==='Y',benh=trai?m==='a':(m==='a'&&b==='a'),mang=!trai&&!benh&&(m==='a'||b==='a');s+=R(x0+w*(j+1),y0+40+h*i,w,h,benh?'#ffcdd2':mang?'#fff9c4':'#e8f5e9','#90a4ae',0,1)+T(x0+w*(j+1)+w/2,y0+40+h*i+30,g(m)+g(b),{c:15,dam:1})+T(x0+w*(j+1)+w/2,y0+40+h*i+52,(trai?'con trai':'con gái')+(benh?' – mù màu':mang?' – mang gene':' – bình thường'),{c:11,m:benh?'#c62828':'#455a64'})})});
  return s},
 so:v=>{const me=[['A','A'],['A','a'],['a','a']][v.me],bo=v.bo?'a':'A';const trai=me.filter(m=>m==='a').length/2,gai=me.filter(m=>m==='a'&&bo==='a').length/2;return [['Con trai mù màu',so(trai*100,0)+'% số con trai'],['Con gái mù màu',so(gai*100,0)+'% số con gái'],['Con trai nhận X từ','Mẹ']]},
 gv:G('Nêu được một số bệnh, tật di truyền ở người; giải thích sự di truyền bệnh do gene trên NST giới tính (mù màu).',['Vì sao bệnh mù màu gặp ở nam nhiều hơn nữ?','Mẹ mang gene (XᴬXᵃ), bố bình thường: khả năng con trai mù màu?','Con gái mù màu khi nào?','Vì sao cần tư vấn di truyền trước khi kết hôn?'],['Bước 1: Nêu đặc điểm gene trên NST X.','Bước 2: Lần lượt thay kiểu gene bố mẹ, đọc ô Punnett.','Bước 3: Rút ra quy luật di truyền chéo.','Bước 4: Liên hệ tư vấn di truyền.'],['Mẹ XᴬXᵃ × bố XᴬY: tỉ lệ con trai mù màu? (50%)','Con trai nhận NST X từ ai? (Mẹ)'])});

them({id:'m2khtn_9_chonloc',lop:[9],bai:'Bài 49',ten:'Chọn lọc tự nhiên: bướm sáng và bướm tối',
 mota:'Bướm sống trên thân cây; chim ăn bướm dễ thấy hơn. Kéo màu thân cây (sáng – sạm khói) rồi bấm Chạy qua nhiều thế hệ: dạng bướm có màu ngụy trang tốt sống sót, sinh sản nhiều hơn nên tần số tăng dần. Đó là chọn lọc tự nhiên.',kt:[640,320],hoatHinh:true,
 tham:{c:{min:0,max:1,buoc:1,mac:1,ten:'Thân cây (0 sáng, 1 sạm khói)'},s:{min:0.1,max:0.5,buoc:0.1,mac:0.3,ten:'Áp lực chọn lọc'}},
 trangthai:()=>({p:0.1,g:0,d:[[0,0.1]],u:0}),khiDoi:(v,st)=>Object.assign(st,{p:0.1,g:0,d:[[0,0.1]],u:0}),
 buoc:(v,st,dt)=>{st.u+=dt*4;while(st.u>=1&&st.g<40){st.u-=1;const wt=v.c?1:1-v.s,ws=v.c?1-v.s:1;st.p=st.p*wt/(st.p*wt+(1-st.p)*ws);st.g++;st.d.push([st.g,st.p])}},
 ve:(v,st)=>{let s=R(20,40,200,250,v.c?'#5d4037':'#d7ccc8','#3e2723',4,2);for(let i=0;i<6;i++)s+=P(`M${30+i*32} 40 q8 120 -4 250`,'none',v.c?'#4e342e':'#bcaaa4',3);
  const nt=Math.round(st.p*20);for(let i=0;i<20;i++){const x=45+(i%5)*38,y=60+Math.floor(i/5)*55;const toi=i<nt;s+=EL(x-7,y,9,6,toi?'#263238':'#eceff1','#9e9e9e',0.8)+EL(x+7,y,9,6,toi?'#263238':'#eceff1','#9e9e9e',0.8)}
  const ax=K.truc({x0:0,x1:40,y0:0,y1:1,X:280,Y:40,W:320,H:220,bx:10,by:0.5,tx:'thế hệ',ty:'tần số bướm tối'});s+=ax.s;if(st.d.length>1)s+=K.gap(st.d.map(q=>[ax.px(q[0]),ax.py(q[1])]),{m:'#263238',w:2.4});
  s+=T(14,312,v.c?'Thân cây sạm khói: bướm tối khó bị phát hiện':'Thân cây sáng: bướm sáng khó bị phát hiện',{a:'start',c:11.5,dam:1});return s},
 so:(v,st)=>[['Thế hệ',String(st.g)],['Tần số bướm tối',so(st.p*100,1)+'%'],['Tần số bướm sáng',so((1-st.p)*100,1)+'%']],
 gv:G('Nêu được khái niệm tiến hoá, chọn lọc tự nhiên; giải thích được sự hình thành đặc điểm thích nghi qua chọn lọc tự nhiên.',['Vì sao bướm tối tăng dần khi thân cây bị sạm khói?','Nếu môi trường sạch trở lại, tần số bướm thay đổi thế nào?','Áp lực chọn lọc lớn thì tốc độ thay đổi ra sao?','Chọn lọc tự nhiên tác động lên đối tượng nào?'],['Bước 1: Chạy với thân cây sạm khói, quan sát đồ thị.','Bước 2: Đổi thân cây sáng, chạy lại.','Bước 3: Thay đổi áp lực chọn lọc, so sánh.','Bước 4: Rút ra vai trò của chọn lọc tự nhiên.'],['Kết quả của chọn lọc tự nhiên? (Sinh vật thích nghi với môi trường)','Ở môi trường sạch, dạng bướm nào chiếm ưu thế? (Bướm sáng)'])});

them({id:'m2khtn_9_dongthoigian',lop:[9],bai:'Bài 51',ten:'Sự phát sinh và phát triển của sự sống trên Trái Đất',
 mota:'Kéo mốc thời gian (triệu năm trước) để xem các sự kiện chính: sự sống xuất hiện trong nước dưới dạng đơn bào, sau đó xuất hiện sinh vật nhân thực, đa bào, sinh vật lên cạn, bò sát, thú, chim, thực vật có hoa và cuối cùng là loài người (số liệu gần đúng).',kt:[640,300],
 tham:{k:{min:0,max:7,buoc:1,mac:0,ten:'Mốc (0–7)'}},
 ve:(v)=>{const D=TG9;let s=T(320,24,'Khoảng '+D[v.k][1]+' trước: '+D[v.k][0],{c:15,dam:1,m:'#c62828'});const px=l=>40+(1-Math.log10(l)/Math.log10(4000))*560;
  s+=MUI(30,140,620,140,'#455a64',2);[4000,1000,100,10,1].forEach(l=>{s+=L(px(l),134,px(l),146,'#455a64',1.5)+T(px(l),164,ns(l)+' tr. năm',{c:10})});
  D.forEach((d,i)=>{const x=px(d[2]),on=i===v.k;s+=C(x,140,on?8:5,on?'#e53935':'#90a4ae','#fff',1.2);if(on)s+=L(x,130,x,80,'#e53935',1.5)+T(x,72,d[0],{c:12,dam:1,m:'#c62828',a:x>500?'end':x<140?'start':'middle'})});
  s+=R(60,190,520,90,'#f5f9ff','#90a4ae',10,1)+TN(320,216,D[v.k][3],70,{c:13});s+=T(320,184,'(thang thời gian logarit: mỗi vạch gấp 10 lần)',{c:10,m:'#607d8b'});return s},
 so:v=>[['Sự kiện',TG9[v.k][0]],['Thời điểm','≈ '+TG9[v.k][1]+' trước'],['Môi trường','Từ nước lên cạn dần']],
 gv:G('Mô tả được sơ lược sự phát sinh và phát triển của sự sống trên Trái Đất; nêu được loài người hình thành sau cùng.',['Sự sống đầu tiên xuất hiện ở môi trường nào?','Sinh vật nhân sơ hay nhân thực xuất hiện trước?','Thực vật hay động vật lên cạn trước?','Loài người xuất hiện cách đây khoảng bao lâu?'],['Bước 1: Kéo lần lượt các mốc, HS ghi sự kiện.','Bước 2: Nhận xét xu hướng từ đơn giản đến phức tạp.','Bước 3: Lập trục thời gian trong vở.','Bước 4: Thảo luận ý nghĩa bảo vệ sự sống.'],['Sinh vật đầu tiên có cấu tạo thế nào? (Đơn bào nhân sơ)','Loài người xuất hiện trước hay sau khủng long? (Sau)'])});
const TG9=[['Sinh vật nhân sơ đầu tiên','3 500 triệu năm',3500,'Sự sống xuất hiện trong nước dưới dạng tế bào nhân sơ đơn giản.'],['Sinh vật nhân thực','2 000 triệu năm',2000,'Xuất hiện tế bào nhân thực, có nhân và bào quan.'],['Sinh vật đa bào','600 triệu năm',600,'Xuất hiện sinh vật đa bào; sự sống vẫn chủ yếu ở biển.'],['Thực vật lên cạn','470 triệu năm',470,'Thực vật bắt đầu chiếm lĩnh đất liền.'],['Động vật có xương sống lên cạn','370 triệu năm',370,'Lưỡng cư xuất hiện; sau đó là bò sát.'],['Bò sát lớn (khủng long), thú đầu tiên','200 triệu năm',200,'Bò sát phát triển mạnh, xuất hiện thú và chim.'],['Thực vật có hoa phát triển','100 triệu năm',100,'Thực vật hạt kín phát triển mạnh.'],['Loài người hiện đại','0,3 triệu năm',1.5,'Loài người xuất hiện muộn nhất (khoảng 300 nghìn năm trước).']];
/* ===== BỔ SUNG SAU THẨM ĐỊNH: phủ thêm KHTN 8 Bài 43, 45; KHTN 9 Bài 36, 42, 48 ===== */
PL({id:'m2khtn_8_quanxa',lop:[8],bai:'Bài 43',ten:'Quần thể hay quần xã sinh vật?',
 mota:'Kéo mỗi ví dụ vào nhóm phù hợp. Quần thể gồm các cá thể cùng một loài; quần xã là tập hợp các quần thể thuộc nhiều loài khác nhau cùng sống trong một không gian và thời gian nhất định, gắn bó với nhau như một thể thống nhất.',
 nhom:['Quần thể sinh vật','Quần xã sinh vật'],
 muc:[['Các cây thông trong một đồi thông',0],['Đàn voi ở một vườn quốc gia',0],['Các con cá chép trong một ao',0],['Đàn chim cánh cụt trên một bãi băng',0],['Lúa, cỏ, ếch, sâu, chim… ở ruộng lúa',1],['Các loài sinh vật trong rừng ngập mặn',1],['Tôm, cá, rong, ốc trong một hồ',1],['Cây, thú, chim… trong rừng Cúc Phương',1]],
 gv:G('Phát biểu được khái niệm quần xã sinh vật; nêu được một số đặc trưng cơ bản của quần xã (độ đa dạng, loài ưu thế, loài đặc trưng).',['Quần thể và quần xã khác nhau ở điểm nào?','Kể tên các quần thể có trong một ruộng lúa.','Quần xã nào đa dạng hơn: rừng mưa nhiệt đới hay sa mạc? Vì sao?','Loài ưu thế trong quần xã ruộng lúa là loài nào?'],['Bước 1: Nhắc lại khái niệm quần thể.','Bước 2: HS xếp các ví dụ, bấm Kiểm tra.','Bước 3: Rút ra khái niệm quần xã; giới thiệu độ đa dạng, loài ưu thế, loài đặc trưng.','Bước 4: Thảo luận biện pháp bảo vệ đa dạng sinh học trong quần xã.'],['Các cây thông trong một đồi thông là quần thể hay quần xã? (Quần thể)','Loài ưu thế trong quần xã ruộng lúa? (Cây lúa)','Quần xã có số loài và số cá thể mỗi loài càng lớn thì độ đa dạng thế nào? (Càng cao)'])});
PL({id:'m2khtn_8_sinhquyen',lop:[8],bai:'Bài 45',ten:'Các khu sinh học trong sinh quyển',
 mota:'Kéo mỗi khu vực vào nhóm khu sinh học phù hợp. Sinh quyển gồm các khu sinh học trên cạn (đồng rêu hàn đới, rừng lá kim phương bắc, rừng ôn đới, rừng mưa nhiệt đới…), nước ngọt (nước đứng, nước chảy) và biển (vùng ven bờ, vùng khơi).',
 nhom:['Trên cạn','Nước ngọt','Biển'],
 muc:[['Đồng rêu hàn đới',0],['Rừng lá kim phương bắc',0],['Rừng ôn đới',0],['Rừng mưa nhiệt đới',0],['Ao, hồ, đầm (nước đứng)',1],['Sông, suối (nước chảy)',1],['Vùng ven bờ',2],['Vùng khơi',2]],
 gv:G('Nêu được khái niệm sinh quyển; nhận biết được các khu sinh học trên Trái Đất (trên cạn, nước ngọt, biển).',['Sinh quyển gồm những thành phần nào?','Yếu tố nào quyết định sự hình thành các khu sinh học trên cạn khác nhau?','Khu sinh học nước ngọt chia thành mấy nhóm?','Vì sao vùng ven bờ có sinh vật phong phú hơn vùng khơi?'],['Bước 1: Giới thiệu khái niệm sinh quyển.','Bước 2: HS xếp các khu vực vào ba nhóm khu sinh học.','Bước 3: Kiểm tra, giải thích theo khí hậu (nhiệt độ, độ ẩm).','Bước 4: Liên hệ các khu sinh học ở Việt Nam.'],['Rừng mưa nhiệt đới thuộc khu sinh học nào? (Trên cạn)','Sông, suối thuộc khu vực nước gì? (Nước chảy)','Khu sinh học biển chia theo chiều ngang thành? (Vùng ven bờ và vùng khơi)'])});
PL({id:'m2khtn_9_ditruyen',lop:[9],bai:'Bài 36',ten:'Hiện tượng di truyền hay biến dị?',
 mota:'Kéo mỗi hiện tượng vào nhóm phù hợp. Di truyền là hiện tượng truyền đạt các tính trạng của bố mẹ, tổ tiên cho các thế hệ con cháu; biến dị là hiện tượng con sinh ra có các đặc điểm khác nhau và khác bố mẹ. Cả hai do nhân tố di truyền (gene) quy định.',
 nhom:['Di truyền','Biến dị'],
 muc:[['Con có màu mắt giống mẹ',0],['Mèo con có bộ lông giống mèo mẹ',0],['Đậu vàng thuần chủng cho đời con hạt vàng',0],['Con có tóc xoăn giống bố',0],['Hai anh em ruột có màu tóc khác nhau',1],['Lợn con cùng lứa có màu lông khác nhau',1],['Con có nhóm máu khác cả bố và mẹ',1],['Cây con cho hoa màu khác cây mẹ',1]],
 gv:G('Nêu được khái niệm di truyền, biến dị; sử dụng được một số thuật ngữ, kí hiệu (tính trạng, tính trạng tương phản, kiểu hình, kiểu gene, allele, thuần chủng; P, F₁, F₂, G, ×).',['Di truyền là gì? Biến dị là gì?','Hãy tìm một đặc điểm em giống bố hoặc mẹ.','Vì sao anh chị em ruột không hoàn toàn giống nhau?','Thân cao và thân thấp ở đậu hà lan là hai tính trạng gì?'],['Bước 1: HS quan sát đặc điểm của bản thân và người thân.','Bước 2: Xếp các hiện tượng, bấm Kiểm tra.','Bước 3: Nêu khái niệm; giới thiệu thuật ngữ, kí hiệu.','Bước 4: Dùng kí hiệu viết sơ đồ lai thân cao × thân thấp.'],['Con sinh ra có đặc điểm khác bố mẹ là hiện tượng gì? (Biến dị)','Kí hiệu F₁ là gì? (Thế hệ con lai đời thứ nhất)','Hai trạng thái trái ngược của cùng một tính trạng gọi là gì? (Tính trạng tương phản)'])});
const NST9=[['Người',46],['Tinh tinh',48],['Chó',78],['Cà chua',24],['Ruồi giấm',8],['Đậu hà lan',14],['Ngô',20],['Lúa nước',24],['Bắp cải',18]];
them({id:'m2khtn_9_nst',lop:[9],bai:'Bài 42',ten:'Bộ NST lưỡng bội (2n) và đơn bội (n)',
 mota:'Kéo thanh trượt để chọn loài. Trong tế bào sinh dưỡng, NST tồn tại thành từng cặp tương đồng (cùng màu) tạo bộ NST lưỡng bội 2n; trong giao tử chỉ còn một chiếc của mỗi cặp – bộ NST đơn bội n. Mỗi loài có bộ NST đặc trưng về số lượng, hình dạng, cấu trúc; số lượng NST không phản ánh mức độ tiến hoá.',kt:[640,330],
 tham:{k:{min:0,max:8,buoc:1,mac:4,ten:'Loài (0 Người … 8 Bắp cải)'}},
 ve:(v)=>{const D=NST9[v.k]||NST9[0],n=D[1]/2;let s=T(320,24,D[0]+': 2n = '+D[1]+', n = '+n,{c:16,dam:1});
  const ve1=(cx,cy,R0,dem,cap)=>{let g=C(cx,cy,R0,'#fff8e1','#8d6e63',2)+C(cx,cy,R0*0.86,'none','#bcaaa4',1,'');const cot=Math.ceil(Math.sqrt(dem*1.3)),hang=Math.ceil(dem/cot),bw=Math.min(34,R0*1.4/cot),bh=Math.min(50,R0*1.3/hang);
   for(let i=0;i<dem;i++){const c=i%cot,h=Math.floor(i/cot),x=cx-(cot-1)*bw/2+c*bw,y=cy-(hang-1)*bh/2+h*bh,m=MAU[i%10],l=bh*0.7*(0.6+0.4*((i*37)%10)/10);
    if(cap){g+=R(x-bw*0.32,y-l/2,bw*0.22,l,m,'none',2,0)+R(x+bw*0.1,y-l/2,bw*0.22,l,m,'none',2,0)}else g+=R(x-bw*0.12,y-l/2,bw*0.24,l,m,'none',2,0)}return g};
  s+=ve1(160,165,110,n,true)+T(160,300,'Tế bào sinh dưỡng: '+n+' cặp tương đồng (2n = '+D[1]+')',{c:12.5,dam:1});
  s+=MUI(290,165,350,165,'#455a64',2)+T(320,150,'giảm phân',{c:11,m:'#455a64'});
  s+=ve1(480,165,80,n,false)+T(480,300,'Giao tử: '+n+' NST đơn lẻ (n = '+n+')',{c:12.5,dam:1});return s},
 so:v=>{const D=NST9[v.k]||NST9[0];return [['Loài',D[0]],['Tế bào sinh dưỡng (2n)',String(D[1])],['Giao tử (n)',String(D[1]/2)],['Số cặp tương đồng',String(D[1]/2)]]},
 gv:G('Nêu được khái niệm NST, bộ NST; phân biệt được bộ NST lưỡng bội và đơn bội, lấy được ví dụ; nêu được tính đặc trưng của bộ NST mỗi loài.',['Cặp NST tương đồng là gì?','Bộ NST lưỡng bội khác bộ NST đơn bội ở điểm nào?','Cà chua và lúa nước cùng có 2n = 24. Hai loài có chung một bộ NST không? Vì sao?','Loài có nhiều NST hơn có tiến hoá hơn không?'],['Bước 1: Chọn ruồi giấm (2n = 8), quan sát các cặp cùng màu.','Bước 2: Lần lượt chọn các loài, HS điền n vào bảng.','Bước 3: So sánh tế bào sinh dưỡng và giao tử.','Bước 4: Rút ra tính đặc trưng của bộ NST.'],['Người có 2n = 46, giao tử có bao nhiêu NST? (23)','Ruồi giấm có mấy cặp NST tương đồng? (4 cặp)','Bộ NST trong giao tử kí hiệu là gì? (n – đơn bội)'])});
SX({id:'m2khtn_9_congnghe',lop:[9],bai:'Bài 48',ten:'Quy trình tạo cây trồng biến đổi gene',
 mota:'Bấm các bước theo đúng trình tự tạo cây trồng biến đổi gene: tách gene đích → cài gene đích vào plasmid (thể truyền) tạo thể truyền tái tổ hợp → đưa vào tế bào cây, gene đích cài vào hệ gene → tạo cây biến đổi gene mang tính trạng mong muốn (ví dụ: ngô Bt kháng sâu, “lúa vàng” giàu β-carotene).',
 de:'Sắp xếp các bước tạo cây trồng biến đổi gene',
 ds:['Tách gene đích quy định tính trạng mong muốn','Cài gene đích vào plasmid (thể truyền)','Tạo thể truyền tái tổ hợp mang gene đích','Thể truyền đưa gene đích cài vào hệ gene tế bào cây','Nuôi cấy thành cây biến đổi gene mang tính trạng mới'],
 nn:['Tách gene đích','Cài vào plasmid','Thể truyền tái tổ hợp','Cài vào hệ gene cây','Cây biến đổi gene'],kl:'Gene đích → plasmid → thể truyền tái tổ hợp → hệ gene cây → cây biến đổi gene.',
 gv:G('Nêu được một số ứng dụng công nghệ di truyền trong nông nghiệp, y tế, pháp y, làm sạch môi trường, an toàn sinh học; nêu được một số vấn đề đạo đức sinh học.',['Thể truyền (vector) có vai trò gì?','Ngô Bt được chuyển gene có nguồn gốc từ đâu, nhờ đó có đặc điểm gì?','Kể một ứng dụng công nghệ di truyền trong y tế hoặc pháp y.','Vì sao cần đánh giá an toàn sinh học với sinh vật biến đổi gene?'],['Bước 1: Giới thiệu khái niệm gene đích, plasmid, thể truyền.','Bước 2: HS sắp xếp các bước, giải thích từng bước.','Bước 3: Kể tên sản phẩm biến đổi gene (ngô Bt, lúa vàng, đu đủ kháng virus).','Bước 4: Thảo luận vấn đề đạo đức sinh học, an toàn sinh học.'],['Plasmid đóng vai trò gì trong tạo cây biến đổi gene? (Thể truyền – vector)','Giống “lúa vàng” được chuyển gene tổng hợp chất gì? (β-carotene)','Bước đầu tiên của quy trình? (Tách gene đích)'])});

})();
