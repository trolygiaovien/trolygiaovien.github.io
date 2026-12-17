/* v15.9.236: 📐 MÁY VẼ MÔ PHỎNG TRỰC QUAN (kiểu bảng thông minh)
   - Tự nhận diện trong đề: hàm số y = …, phương trình / tìm x, phân số, phép tính, hình học (chữ nhật, vuông, tròn, tam giác,
     thang, bình hành, thoi, hộp chữ nhật, lập phương), phần trăm, toạ độ điểm.
   - Câu nhận diện được → nút "📐 Mô phỏng trực quan"; bấm mở bảng mô phỏng: hình động, thanh trượt đổi số liệu, bút vẽ/tô/tẩy như bảng thông minh,
     toàn màn hình, "Hiện kết quả" (ẩn mặc định để học sinh tự làm).
   - Gắn vào: Luyện tập (sau khi chấm, hoặc ngay khi tự luyện không tính giờ / không phải bài giao), Slide & Bài giảng điện tử, Bài học ở nhà,
     và mục riêng "📐 Máy vẽ mô phỏng" để giáo viên gõ đề bất kì. */
(function(){
 /* ================= NHẬN DIỆN (hàm thuần – cũng được nhúng vào slide) ================= */
 const CORE=`(function(){
 function so(t){t=String(t).replace(/\\s/g,'');if(/^\\d{1,3}(\\.\\d{3})+$/.test(t))t=t.replace(/\\./g,'');t=t.replace(',','.');var v=parseFloat(t);return isFinite(v)?v:null}
 function chuan(e){return String(e).replace(/[−–]/g,'-').replace(/[×·]/g,'*').replace(/÷/g,':').replace(/²/g,'^2').replace(/³/g,'^3').replace(/\\s+/g,' ').trim()}
 function bieuThuc(e){e=chuan(e).replace(/(\\d),(\\d)/g,'$1.$2').replace(/:/g,'/').replace(/\\s/g,'');
  e=e.replace(/(\\d)(x|\\()/g,'$1*$2').replace(/(x|\\))(\\d|x|\\()/g,'$1*$2');
  for(var k=0;k<3&&/\\^/.test(e);k++)e=e.replace(/(\\d+\\.?\\d*|x|\\([^()]*\\))\\^(\\d+)/g,'Math.pow($1,$2)');
  if(/\\^/.test(e)||!/^[0-9x+\\-*/().,]+$/.test(e.replace(/Math\\.pow/g,''))||!/x/.test(e))return null;try{var f=new Function('x','return '+e);var t=f(1.234);if(typeof t!=='number')return null;return {e:e,f:f}}catch(_){return null}}
 function nhanDien(q,lop){q=String(q||'');var Q=chuan(q).replace(/tìm\\s*x\\s*[,:.]?\\s*(?:biết\\s*:?)?/gi,' '),out=[],lc=q.toLowerCase();lop=+lop||0;
  /* toạ độ điểm A(2; 3) */
  var pts=[],m,re=/([A-Z])\\s*\\(\\s*(-?\\d+(?:[.,]\\d+)?)\\s*[;,]\\s*(-?\\d+(?:[.,]\\d+)?)\\s*\\)/g;while((m=re.exec(Q))&&pts.length<8)pts.push([m[1],so(m[2]),so(m[3])]);
  /* hàm số y = … */
  m=Q.match(/(?:^|[^a-zA-Z])(?:y|f\\s*\\(\\s*x\\s*\\))\\s*=\\s*([0-9x+\\-*/:^().,\\s]+)/);
  if(m){var ex=m[1].trim().replace(/[.,;]+$/,'').trim(),b=bieuThuc(ex);if(b)out.push({k:'ham',ex:ex,pts:pts})}
  if(pts.length&&!out.length)out.push({k:'diem',pts:pts});
  /* phương trình / tìm x (không có y) */
  if(!out.some(function(o){return o.k==='ham'})&&!/(?:^|[^a-z])y\\s*=/.test(Q)){m=Q.match(/([0-9x+\\-*/:^().,\\s]*x[0-9x+\\-*/:^().,\\s]*)=\\s*([0-9x+\\-*/:^().,\\s]+)/)||Q.match(/([0-9+\\-*/:^().,\\s]+)=\\s*([0-9+\\-*/:^().,\\s]*x[0-9x+\\-*/:^().,\\s]*)/);
   if(m){var L=m[1].trim(),R=m[2].replace(/[.,]\\s*$/,'').trim();if(/x/.test(L+R)&&/\\d/.test(L+R)){var bl=bieuThuc(L.indexOf('x')>=0?L:'0*x+'+L),br=bieuThuc(R.indexOf('x')>=0?R:'0*x+'+R);if(bl&&br)out.push({k:'pt',L:L,R:R})}}}
  /* phân số */
  var ps=[],re2=/(?:^|[^\\d/])(\\d{1,3})\\s*\\/\\s*(\\d{1,3})(?![\\d/])/g;while((m=re2.exec(Q))&&ps.length<4){var t1=+m[1],m1=+m[2];if(m1>=2&&m1<=30&&t1<=m1*3)ps.push([t1,m1])}
  if(ps.length&&!out.some(function(o){return o.k==='pt'||o.k==='ham'})){var op=(Q.match(/\\d\\s*\\/\\s*\\d+\\s*([+\\-*:])\\s*\\d+\\s*\\//)||[])[1]||'';out.push({k:'ps',ds:ps,op:op})}
  /* phần trăm */
  m=Q.match(/(\\d+(?:[.,]\\d+)?)\\s*%/);if(m){var p=so(m[1]);if(p>0&&p<=300){var nn=(Q.replace(m[0],'').match(/(\\d{1,3}(?:\\.\\d{3})+|\\d+)/)||[])[1];out.push({k:'pct',p:p,n:nn?so(nn):null})}}
  /* hình học */
  function lay(rx){var r=Q.match(rx);return r?so(r[1]):null}
  var dv=(Q.match(/\\d\\s*(km|dm|cm|mm|m)\\b/)||[])[1]||'';
  var dai=lay(/chiều dài[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),rong=lay(/chiều rộng[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),cao=lay(/chiều cao[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),
      canh=lay(/cạnh[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),bk=lay(/bán kính[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),dk=lay(/đường kính[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),
      dl=lay(/đáy lớn[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),db=lay(/đáy (?:bé|nhỏ)[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),day=lay(/(?:độ dài )?đáy(?! lớn| bé| nhỏ)[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),
      c1=lay(/đường chéo[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),c2=(function(){var r=Q.match(/đường chéo[^0-9]{0,20}\\d+(?:[.,]\\d+)?[^0-9]{1,40}?(\\d+(?:[.,]\\d+)?)/);return r?so(r[1]):null})();
  var H=null;
  if(/hình hộp chữ nhật/.test(lc)&&dai&&rong)H={loai:'hop',a:dai,b:rong,c:cao||Math.min(dai,rong)};
  else if(/hình lập phương/.test(lc)&&canh)H={loai:'lp',a:canh};
  else if(/hình thang/.test(lc)&&dl&&db)H={loai:'thang',a:dl,b:db,h:cao||Math.round((dl+db)/3)};
  else if(/hình thoi/.test(lc)&&c1&&c2)H={loai:'thoi',a:c1,b:c2};
  else if(/hình bình hành/.test(lc)&&(day||dai)&&cao)H={loai:'bh',a:day||dai,h:cao};
  else if(/tam giác/.test(lc)&&day&&cao)H={loai:'tg',a:day,h:cao};
  else if(/hình tròn|đường tròn/.test(lc)&&(bk||dk))H={loai:'tron',r:bk||dk/2};
  else if(/hình vuông/.test(lc)&&canh)H={loai:'vuong',a:canh};
  else if(/(hình chữ nhật|mảnh vườn|thửa ruộng|sân|mảnh đất|tấm|khu đất|nền nhà|bức tường)/.test(lc)&&dai&&rong)H={loai:'cn',a:dai,b:rong};
  if(H){H.k='hinh';H.dv=dv;H.hoi=/thể tích/.test(lc)?'tt':/diện tích xung quanh/.test(lc)?'xq':/diện tích toàn phần/.test(lc)?'tp':/chu vi/.test(lc)?'cv':/diện tích/.test(lc)?'dt':'';out.push(H)}
  /* phép tính số (khi chưa có mô hình nào) */
  if(!out.length){m=Q.match(/(?:^|[^\\d.,])(\\d{1,3}(?:[. ]\\d{3})+|\\d+(?:,\\d+)?)\\s*([+\\-*:])\\s*(\\d{1,3}(?:[. ]\\d{3})+|\\d+(?:,\\d+)?)(?![\\d,])/);
   if(m&&!/tỉ lệ[^0-9]{0,4}$/i.test(Q.slice(0,m.index+m[0].indexOf(m[1])))){var a=so(m[1]),c=so(m[3]),o=m[2];if(a!=null&&c!=null&&Number.isInteger(a)&&Number.isInteger(c)&&a<=100000&&c<=100000&&!(o===':'&&c===0))out.push({k:'tinh',a:a,o:o,b:c})}}
  return out}
 return {nhanDien:nhanDien,bieuThuc:bieuThuc,so:so}})()`;
 const ND=new Function('return '+CORE)();
 window.tlgvMayVe={nhanDien:ND.nhanDien};
 const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const fmt=v=>{if(v==null||!isFinite(v))return '–';const r=Math.round(v*1000)/1000;return String(r).replace('.',',')};
 const TEN={ham:'📈 Đồ thị hàm số',diem:'📍 Điểm trên mặt phẳng toạ độ',pt:'⚖️ Phương trình / tìm x',ps:'🍰 Mô hình phân số',pct:'💯 Mô hình phần trăm',hinh:'📐 Hình vẽ',tinh:'🔢 Mô hình phép tính'};
 /* ================= VẼ ================= */
 const C={bg:'#0b2233',grid:'rgba(255,255,255,.08)',axis:'rgba(255,255,255,.55)',ink:'#e8f1f8',mint:'#5eead4',gold:'#fbbf24',pink:'#f472b6',sky:'#60a5fa',red:'#f87171',mute:'#94a3b8'};
 function nen(g,W,H){g.fillStyle=C.bg;g.fillRect(0,0,W,H)}
 function chu(g,t,x,y,c=C.ink,z=18,al='center',w=600){g.font='600 '+z+'px Inter,Segoe UI,Arial';g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y)}
 function heTruc(g,W,H,v){const X=x=>(x-v.x0)/(v.x1-v.x0)*W,Y=y=>H-(y-v.y0)/(v.y1-v.y0)*H;
  const st=(a,b)=>{const r=(b-a)/10,p=Math.pow(10,Math.floor(Math.log10(r))),m=r/p;return (m<1.5?1:m<3.5?2:m<7.5?5:10)*p};
  const sx=st(v.x0,v.x1),sy=st(v.y0,v.y1);g.lineWidth=1;g.strokeStyle=C.grid;
  for(let x=Math.ceil(v.x0/sx)*sx;x<=v.x1;x+=sx){g.beginPath();g.moveTo(X(x),0);g.lineTo(X(x),H);g.stroke()}
  for(let y=Math.ceil(v.y0/sy)*sy;y<=v.y1;y+=sy){g.beginPath();g.moveTo(0,Y(y));g.lineTo(W,Y(y));g.stroke()}
  g.strokeStyle=C.axis;g.lineWidth=1.6;g.beginPath();g.moveTo(0,Y(0));g.lineTo(W,Y(0));g.moveTo(X(0),0);g.lineTo(X(0),H);g.stroke();
  for(let x=Math.ceil(v.x0/sx)*sx;x<=v.x1;x+=sx)if(Math.abs(x)>1e-9)chu(g,fmt(x),X(x),Math.min(H-10,Math.max(10,Y(0)+14)),C.mute,12);
  for(let y=Math.ceil(v.y0/sy)*sy;y<=v.y1;y+=sy)if(Math.abs(y)>1e-9)chu(g,fmt(y),Math.min(W-14,Math.max(14,X(0)-16)),Y(y),C.mute,12);
  chu(g,'x',W-10,Y(0)-12,C.ink,15);chu(g,'y',X(0)+12,12,C.ink,15);chu(g,'O',X(0)-10,Y(0)+12,C.mute,12);return {X,Y}}
 function duong(g,f,v,T,c,w=3){g.strokeStyle=c;g.lineWidth=w;g.beginPath();let on=false;const n=600;for(let i=0;i<=n;i++){const x=v.x0+(v.x1-v.x0)*i/n,y=f(x);if(!isFinite(y)||Math.abs(y)>1e6){on=false;continue}const px=T.X(x),py=T.Y(y);if(py<-2000||py>4000){on=false;continue}on?g.lineTo(px,py):g.moveTo(px,py);on=true}g.stroke()}
 function diem(g,T,x,y,c,ten){g.fillStyle=c;g.beginPath();g.arc(T.X(x),T.Y(y),6,0,7);g.fill();if(ten)chu(g,ten,T.X(x)+10,T.Y(y)-14,c,15,'left')}
 /* ---- dựng mô hình theo loại: trả về {ctrl:[...], ve(g,W,H,s), kq(s)} ---- */
 function dung(sp){
  if(sp.k==='ham'){const b=ND.bieuThuc(sp.ex);let e=b.e;const lin=e.match(/^(-?\d*\.?\d*)\*?x([+\-]\d+\.?\d*)?$/),qd=e.match(/^(-?\d*\.?\d*)\*?Math\.pow\(x,2\)([+\-]\d*\.?\d*\*?x)?([+\-]\d+\.?\d*)?$/);
   let ctrl=[],F;
   if(lin){const a0=lin[1]===''?1:lin[1]==='-'?-1:+lin[1],b0=+(lin[2]||0);ctrl=[{id:'a',ten:'Hệ số a',min:-10,max:10,step:.5,val:a0},{id:'b',ten:'Hệ số b',min:-20,max:20,step:1,val:b0}];F=s=>x=>s.a*x+s.b}
   else if(qd&&!qd[2]){const a0=qd[1]===''?1:qd[1]==='-'?-1:+qd[1],c0=+(qd[3]||0);ctrl=[{id:'a',ten:'Hệ số a',min:-5,max:5,step:.25,val:a0},{id:'c',ten:'Số hạng c',min:-10,max:10,step:1,val:c0}];F=s=>x=>s.a*x*x+s.c}
   else F=()=>b.f;
   ctrl.push({id:'zm',ten:'Thu phóng',min:2,max:40,step:1,val:8},{id:'tx',ten:'Dò điểm x =',min:-10,max:10,step:.5,val:1});
   const hs=a=>a===1?'':a===-1?'−':fmt(a).replace('-','−'),dd=v=>v===0?'':v<0?' − '+fmt(-v):' + '+fmt(v),ten=s=>lin?`y = ${s.a===0?'':hs(s.a)+'x'}${s.a===0?fmt(s.b):dd(s.b)}`:qd&&!qd[2]?`y = ${s.a===0?'':hs(s.a)+'x²'}${s.a===0?fmt(s.c):dd(s.c)}`:'y = '+sp.ex;
   return {ctrl,ve(g,W,H,s){nen(g,W,H);const z=s.zm,v={x0:-z,x1:z,y0:-z*H/W,y1:z*H/W};const T=heTruc(g,W,H,v),f=F(s);duong(g,f,v,T,C.mint,3.2);
     (sp.pts||[]).forEach(p=>diem(g,T,p[1],p[2],Math.abs(f(p[1])-p[2])<1e-6?C.gold:C.red,p[0]+'('+fmt(p[1])+'; '+fmt(p[2])+')'));
     const yx=f(s.tx);if(isFinite(yx)){g.setLineDash([5,5]);g.strokeStyle=C.gold;g.lineWidth=1.4;g.beginPath();g.moveTo(T.X(s.tx),T.Y(0));g.lineTo(T.X(s.tx),T.Y(yx));g.lineTo(T.X(0),T.Y(yx));g.stroke();g.setLineDash([]);diem(g,T,s.tx,yx,C.gold,(sp.pts||[]).some(p=>Math.abs(p[1]-s.tx)<1e-9&&Math.abs(p[2]-yx)<1e-9)?'':'('+fmt(s.tx)+'; '+fmt(yx)+')')}
     chu(g,ten(s),16,24,C.mint,20,'left')},
    kq(s){const f=F(s);let t=ten(s)+'. ';if(lin){t+=`Cắt trục tung tại (0; ${fmt(s.b)})`+(s.a?`, cắt trục hoành tại (${fmt(-s.b/s.a)}; 0)`:'')+`. Hệ số góc a = ${fmt(s.a)}: ${s.a>0?'đồ thị đi lên (hàm đồng biến)':s.a<0?'đồ thị đi xuống (hàm nghịch biến)':'đường thẳng song song trục hoành'}.`}
     else if(qd&&!qd[2])t+=`Parabol đỉnh (0; ${fmt(s.c)}), ${s.a>0?'bề lõm quay lên':'bề lõm quay xuống'}; trục đối xứng là trục tung.`;
     (sp.pts||[]).forEach(p=>{t+=` Điểm ${p[0]}(${fmt(p[1])}; ${fmt(p[2])}) ${Math.abs(f(p[1])-p[2])<1e-6?'THUỘC':'KHÔNG thuộc'} đồ thị (vì f(${fmt(p[1])}) = ${fmt(f(p[1]))}).`});return t}}}
  if(sp.k==='diem')return {ctrl:[{id:'zm',ten:'Thu phóng',min:2,max:30,step:1,val:Math.max(4,Math.ceil(Math.max(...sp.pts.map(p=>Math.max(Math.abs(p[1]),Math.abs(p[2]))))+1))}],
   ve(g,W,H,s){nen(g,W,H);const z=s.zm,v={x0:-z,x1:z,y0:-z*H/W,y1:z*H/W};const T=heTruc(g,W,H,v);
    if(sp.pts.length>=3){g.strokeStyle=C.sky;g.lineWidth=2;g.beginPath();sp.pts.forEach((p,i)=>i?g.lineTo(T.X(p[1]),T.Y(p[2])):g.moveTo(T.X(p[1]),T.Y(p[2])));g.closePath();g.stroke()}
    sp.pts.forEach((p,i)=>{g.setLineDash([4,4]);g.strokeStyle='rgba(251,191,36,.6)';g.lineWidth=1;g.beginPath();g.moveTo(T.X(p[1]),T.Y(0));g.lineTo(T.X(p[1]),T.Y(p[2]));g.lineTo(T.X(0),T.Y(p[2]));g.stroke();g.setLineDash([]);diem(g,T,p[1],p[2],[C.gold,C.mint,C.pink,C.sky][i%4],p[0]+'('+fmt(p[1])+'; '+fmt(p[2])+')')})},
   kq(){return 'Hoành độ đọc trên trục Ox (ngang), tung độ đọc trên trục Oy (dọc). '+sp.pts.map(p=>p[0]+' nằm ở góc phần tư '+(p[1]>0&&p[2]>0?'I':p[1]<0&&p[2]>0?'II':p[1]<0&&p[2]<0?'III':p[1]>0&&p[2]<0?'IV':'– (trên trục)')).join('; ')+'.'}};
  if(sp.k==='pt'){sp=Object.assign({},sp,{L:sp.L.replace(/\*/g,'×').replace(/\//g,':'),R:sp.R.replace(/\*/g,'×').replace(/\//g,':'),L0:sp.L,R0:sp.R});const bl=ND.bieuThuc(sp.L0.includes('x')?sp.L0:'0*x+'+sp.L0),br=ND.bieuThuc(sp.R0.includes('x')?sp.R0:'0*x+'+sp.R0);
   const fl=bl.f,fr=br.f,g0=fl(0)-fr(0),g1=fl(1)-fr(1),lin=Math.abs((fl(2)-fr(2))-2*g1+g0)<1e-9&&Math.abs(g1-g0)>1e-12,nghiem=lin?-g0/(g1-g0):null;
   return {ctrl:[{id:'tx',ten:'Thử x =',min:Math.floor(Math.min(-10,(nghiem||0)-15)),max:Math.ceil(Math.max(10,(nghiem||0)+15)),step:Math.abs(nghiem||0)>40?1:.5,val:0}],
    ve(g,W,H,s){nen(g,W,H);const a=fl(s.tx),b=fr(s.tx),lech=a-b;
     /* cái cân: hai đĩa = hai vế */
     const cx=W/2,cy=H*.42,ang=Math.max(-.35,Math.min(.35,Math.atan(lech/(Math.abs(a)+Math.abs(b)+1))*1.4));
     g.save();g.translate(cx,cy);g.fillStyle='#64748b';g.beginPath();g.moveTo(-26,H*.38);g.lineTo(26,H*.38);g.lineTo(0,0);g.fill();g.rotate(ang);g.strokeStyle=C.ink;g.lineWidth=6;g.beginPath();g.moveTo(-W*.32,0);g.lineTo(W*.32,0);g.stroke();
     [[-W*.32,a,sp.L,C.mint],[W*.32,b,sp.R,C.gold]].forEach(([x,val,lab,c])=>{g.save();g.translate(x,0);g.rotate(-ang);g.strokeStyle=C.mute;g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(-60,70);g.moveTo(0,0);g.lineTo(60,70);g.stroke();
      g.fillStyle=c;g.beginPath();g.ellipse(0,74,80,12,0,0,7);g.fill();chu(g,lab,0,110,c,20);chu(g,'= '+fmt(val),0,140,C.ink,22);g.restore()});g.restore();
     chu(g,'Thử x = '+fmt(s.tx),W/2,30,C.ink,22);chu(g,Math.abs(lech)<1e-9?'⚖️ Hai vế BẰNG NHAU – x = '+fmt(s.tx)+' là nghiệm!':(lech>0?'Vế trái lớn hơn vế phải '+fmt(lech):'Vế trái nhỏ hơn vế phải '+fmt(-lech))+' → thử giá trị khác',W/2,H-26,Math.abs(lech)<1e-9?C.mint:C.gold,19)},
    kq(){return nghiem==null?'Kéo thanh "Thử x" để tìm giá trị làm hai vế bằng nhau.':`Hai vế bằng nhau khi x = ${fmt(nghiem)}. Thử lại: ${sp.L} = ${fmt(fl(nghiem))} và ${sp.R} = ${fmt(fr(nghiem))}.`}}}
  if(sp.k==='ps'){const ds=sp.ds;const lcm=(a,b)=>{const g=(x,y)=>y?g(y,x%y):x;return a/g(a,b)*b},M=ds.reduce((m,[,b])=>lcm(m,b),1);
   return {ctrl:[{id:'qd',ten:'Quy đồng mẫu số (0 = tắt, 1 = bật)',min:0,max:1,step:1,val:0},{id:'kieu',ten:'Kiểu mô hình (0 = thanh, 1 = hình tròn)',min:0,max:1,step:1,val:0}],
    ve(g,W,H,s){nen(g,W,H);const n=ds.length,cols=[C.mint,C.gold,C.pink,C.sky];
     ds.forEach(([t,m],i)=>{const k=s.qd&&M<=60?M/m:1,T=t*k,Mm=m*k,c=cols[i%4];const nguyen=Math.ceil(t/m)||1;
      if(s.kieu){const r=Math.min(W/(n*2.6*nguyen),H*.3),y=H*.45;for(let w=0;w<nguyen;w++){const cx=W*(i+.5)/n-(nguyen-1)*r*1.15+w*r*2.3;for(let j=0;j<Mm;j++){const a0=-Math.PI/2+j*2*Math.PI/Mm,a1=a0+2*Math.PI/Mm,on=w*Mm+j<T;g.beginPath();g.moveTo(cx,y);g.arc(cx,y,r,a0,a1);g.closePath();g.fillStyle=on?c:'#173a52';g.fill();g.strokeStyle=C.bg;g.lineWidth=2;g.stroke()}}
       chu(g,t+'/'+m+(k>1?'  =  '+T+'/'+Mm:''),W*(i+.5)/n,y+r+34,c,22)}
      else{const bw=W*.8,x0=W*.1,h=Math.min(46,H/(n*2.4)),y=40+i*(h+52);for(let w=0;w<nguyen;w++){const yy=y+w*(h+8);for(let j=0;j<Mm;j++){const on=w*Mm+j<T;g.fillStyle=on?c:'#173a52';g.fillRect(x0+j*bw/Mm+1,yy,bw/Mm-2,h)}}
       chu(g,t+'/'+m+(k>1?' = '+T+'/'+Mm:''),x0,y-14,c,20,'left');chu(g,'1 đơn vị',x0+bw,y-14,C.mute,13,'right')}});
     if(s.qd&&M>60)chu(g,'Mẫu số chung quá lớn để vẽ – hãy quy đồng trên giấy.',W/2,H-20,C.gold,16)},
    kq(){const v=ds.map(([t,m])=>t/m);let r='Giá trị: '+ds.map(([t,m],i)=>t+'/'+m+' ≈ '+fmt(v[i])).join('; ')+'. Mẫu số chung nhỏ nhất: '+M+'.';
     if(ds.length===2){const [a,b]=ds,A=a[0]*M/a[1],B=b[0]*M/b[1];r+=` Quy đồng: ${A}/${M} và ${B}/${M}.`;if(sp.op==='+')r+=` Tổng = ${A+B}/${M}.`;else if(sp.op==='-')r+=` Hiệu = ${A-B}/${M}.`;else r+=` So sánh: ${a[0]}/${a[1]} ${A>B?'>':A<B?'<':'='} ${b[0]}/${b[1]}.`}return r}}}
  if(sp.k==='pct')return {ctrl:[{id:'p',ten:'Phần trăm (%)',min:0,max:100,step:1,val:Math.min(100,sp.p)}],
   ve(g,W,H,s){nen(g,W,H);const sz=Math.min(W*.5,H*.82)/10,x0=W*.06,y0=(H-sz*10)/2;for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;g.fillStyle=i<s.p?C.mint:'#173a52';g.fillRect(x0+c*sz+1,y0+r*sz+1,sz-2,sz-2)}
    chu(g,fmt(s.p)+'% = '+fmt(s.p)+'/100',x0+sz*10+30,H*.35,C.mint,26,'left');if(sp.n!=null)chu(g,fmt(s.p)+'% của '+fmt(sp.n),x0+sz*10+30,H*.5,C.ink,22,'left');chu(g,'Mỗi ô = 1%',x0+sz*10+30,H*.65,C.mute,16,'left')},
   kq(s){return sp.n!=null?`${fmt(s.p)}% của ${fmt(sp.n)} = ${fmt(sp.n)} × ${fmt(s.p)} : 100 = ${fmt(sp.n*s.p/100)}.`:`${fmt(s.p)}% nghĩa là ${fmt(s.p)} phần trong 100 phần bằng nhau.`}};
  if(sp.k==='tinh'){const {a,o,b}=sp,kqv=o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:a/b;
   return {ctrl:[{id:'buoc',ten:'Bước minh hoạ',min:0,max:2,step:1,val:0}],
    ve(g,W,H,s){nen(g,W,H);const sym={'+':'+','-':'−','*':'×',':':':'}[o];chu(g,fmt(a)+' '+sym+' '+fmt(b)+' = '+(s.buoc>=2?fmt(Math.round(kqv*1000)/1000):'?'),W/2,30,C.ink,26);
     if((o==='+'||o==='-')&&Math.max(a,b,Math.abs(kqv))<=100){/* tia số */const mx=Math.max(a,b,kqv,10),x0=40,x1=W-40,Xp=v=>x0+(x1-x0)*v/mx,y=H*.62;g.strokeStyle=C.ink;g.lineWidth=2;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();
      const st=mx<=20?1:mx<=50?5:10;for(let v=0;v<=mx;v+=st){g.beginPath();g.moveTo(Xp(v),y-7);g.lineTo(Xp(v),y+7);g.stroke();chu(g,String(v),Xp(v),y+22,C.mute,13)}
      diem(g,{X:Xp,Y:()=>y},a,0,C.mint,'');chu(g,fmt(a),Xp(a),y-24,C.mint,16);
      if(s.buoc>=1){const d=o==='+'?b:-b,n=Math.min(Math.abs(d),20),step=d/n;for(let k=0;k<n;k++){const u=a+step*k,v=u+step;g.strokeStyle=C.gold;g.lineWidth=2;g.beginPath();const mxp=(Xp(u)+Xp(v))/2,r=Math.abs(Xp(v)-Xp(u))/2;g.arc(mxp,y,r,Math.PI,0,step<0);g.stroke()}chu(g,(o==='+'?'nhảy thêm ':'lùi lại ')+fmt(b),(Xp(a)+Xp(kqv))/2,y-70,C.gold,17)}
      if(s.buoc>=2)diem(g,{X:Xp,Y:()=>y},kqv,0,C.pink,'')}
     else if(o==='*'&&a<=12&&b<=12){/* mảng a hàng × b cột */const sz=Math.min((W-80)/b,(H-110)/a,44),x0=(W-sz*b)/2,y0=70;for(let r=0;r<a;r++)for(let c=0;c<b;c++){const on=s.buoc>=1||r===0;g.fillStyle=on?(r%2?C.mint:C.sky):'#173a52';g.beginPath();g.arc(x0+c*sz+sz/2,y0+r*sz+sz/2,sz*.38,0,7);g.fill()}
      chu(g,fmt(a)+' hàng, mỗi hàng '+fmt(b)+' chấm',W/2,H-18,C.mute,16)}
     else if(o===':'&&a<=60&&b<=10&&b>0){/* chia đều thành b nhóm */const q=Math.floor(a/b),du=a%b,cw=(W-40)/b;for(let k=0;k<b;k++){g.strokeStyle=C.mute;g.lineWidth=2;g.strokeRect(20+k*cw+4,70,cw-8,H-130);chu(g,'Nhóm '+(k+1),20+k*cw+cw/2,H-44,C.mute,13)}
      for(let i=0;i<a;i++){const grp=s.buoc>=1?(i<q*b?i%b:-1):-1,idx=s.buoc>=1?Math.floor(i/b):i;let x,y;if(grp>=0){x=20+grp*cw+cw/2+((idx%3)-1)*16;y=95+Math.floor(idx/3)*18}else{x=40+(i%30)*((W-80)/30);y=s.buoc>=1?H-70:H*.5+Math.floor(i/30)*18}g.fillStyle=grp>=0?C.mint:C.gold;g.beginPath();g.arc(x,y,6,0,7);g.fill()}
      if(s.buoc>=1&&du)chu(g,'Dư '+du,W-60,H-70,C.gold,16)}
     else{/* số lớn: khối trăm – chục – đơn vị */const hang=v=>{const t=Math.floor(v/1000),h=Math.floor(v%1000/100),c=Math.floor(v%100/10),d=Math.round(v%10);return [t,h,c,d]};
      [[a,C.mint,H*.3],[b,C.gold,H*.55]].forEach(([v,c,y])=>{const p=hang(v);let x=40;chu(g,fmt(v),20,y,c,18,'left');x=140;
       ['nghìn','trăm','chục','đơn vị'].forEach((tn,i)=>{chu(g,p[i]+' '+tn,x,y,c,17,'left');x+=(W-160)/4})});chu(g,'Đặt tính: thẳng cột nghìn – trăm – chục – đơn vị, tính từ phải sang trái.',W/2,H*.8,C.mute,15)}},
    kq(){return `${fmt(a)} ${{'+':'+','-':'−','*':'×',':':':'}[o]} ${fmt(b)} = ${o===':'&&a%b?Math.floor(a/b)+' (dư '+(a%b)+')':fmt(Math.round(kqv*1000)/1000)}.`}}}
  if(sp.k==='hinh'){const d=sp.dv?' '+sp.dv:'',d2=sp.dv?' '+sp.dv+'²':'',d3=sp.dv?' '+sp.dv+'³':'';
   if(sp.loai==='hop'||sp.loai==='lp'){const A=sp.a,B=sp.loai==='lp'?sp.a:sp.b,Cc=sp.loai==='lp'?sp.a:sp.c;
    return {ctrl:[{id:'xoay',ten:'Xoay',min:0,max:360,step:5,val:35},{id:'ng',ten:'Góc nhìn',min:5,max:80,step:5,val:25},{id:'mo',ten:'Chia khối lập phương đơn vị (0/1)',min:0,max:1,step:1,val:0}],
     ve(g,W,H,s){nen(g,W,H);const sc=Math.min(W,H)*.42/Math.max(A,B,Cc),ay=s.xoay*Math.PI/180,ax=s.ng*Math.PI/180;
      const P=(x,y,z)=>{x-=A/2;y-=Cc/2;z-=B/2;const X1=x*Math.cos(ay)-z*Math.sin(ay),Z1=x*Math.sin(ay)+z*Math.cos(ay),Y1=y*Math.cos(ax)-Z1*Math.sin(ax);return [W/2+X1*sc,H*.55-Y1*sc]};
      const v=[[0,0,0],[A,0,0],[A,0,B],[0,0,B],[0,Cc,0],[A,Cc,0],[A,Cc,B],[0,Cc,B]].map(p=>P(...p)),e=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
      g.fillStyle='rgba(94,234,212,.16)';g.beginPath();[4,5,6,7].forEach((k,i)=>i?g.lineTo(...v[k]):g.moveTo(...v[k]));g.fill();
      g.strokeStyle=C.mint;g.lineWidth=2.4;e.forEach(([i,j])=>{g.beginPath();g.moveTo(...v[i]);g.lineTo(...v[j]);g.stroke()});
      if(s.mo>0&&Math.max(A,B,Cc)<=20&&[A,B,Cc].every(Number.isInteger)){g.strokeStyle='rgba(94,234,212,.35)';g.lineWidth=1;const L=(p,q)=>{g.beginPath();g.moveTo(...P(...p));g.lineTo(...P(...q));g.stroke()};for(let i=1;i<A;i++){L([i,0,0],[i,Cc,0]);L([i,Cc,0],[i,Cc,B]);L([i,0,B],[i,Cc,B]);L([i,0,0],[i,0,B])}for(let k=1;k<B;k++){L([0,Cc,k],[A,Cc,k]);L([A,0,k],[A,Cc,k]);L([0,0,k],[0,Cc,k]);L([0,0,k],[A,0,k])}for(let j=1;j<Cc;j++){L([0,j,0],[A,j,0]);L([A,j,0],[A,j,B]);L([0,j,B],[A,j,B]);L([0,j,0],[0,j,B])}chu(g,'Mỗi ô là 1 khối lập phương 1'+d3+' – đếm số khối theo từng lớp',W/2,H-20,C.gold,16)}
      chu(g,'dài '+fmt(A)+d,(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2+20,C.gold,16);chu(g,'rộng '+fmt(B)+d,(v[1][0]+v[2][0])/2+30,(v[1][1]+v[2][1])/2+10,C.gold,16);chu(g,'cao '+fmt(Cc)+d,(v[0][0]+v[4][0])/2-44,(v[0][1]+v[4][1])/2,C.gold,16)},
     kq(){const xq=2*(A+B)*Cc,tp=xq+2*A*B,V=A*B*Cc;return `Diện tích xung quanh = (${fmt(A)} + ${fmt(B)}) × 2 × ${fmt(Cc)} = ${fmt(xq)}${d2}. Diện tích toàn phần = ${fmt(xq)} + 2 × ${fmt(A)} × ${fmt(B)} = ${fmt(tp)}${d2}. Thể tích = ${fmt(A)} × ${fmt(B)} × ${fmt(Cc)} = ${fmt(V)}${d3}.`}}}
   const ctrl=[{id:'luoi',ten:'Lưới ô vuông đơn vị (0/1)',min:0,max:1,step:1,val:0}];
   return {ctrl,ve(g,W,H,s){nen(g,W,H);const L=sp.loai;let pts=[],w=0,h=0,lab=[];
     if(L==='cn'||L==='vuong'){w=sp.a;h=L==='vuong'?sp.a:sp.b;pts=[[0,0],[w,0],[w,h],[0,h]];lab=[['dài '+fmt(w)+d,w/2,-.6],[(L==='vuong'?'cạnh ':'rộng ')+fmt(h)+d,w+.2,h/2,'left']]}
     else if(L==='tg'){w=sp.a;h=sp.h;const t=w*.35;pts=[[0,0],[w,0],[t,h]];lab=[['đáy '+fmt(w)+d,w/2,-.6],['cao '+fmt(h)+d,t+.3,h/2,'left']]}
     else if(L==='thang'){w=sp.a;h=sp.h;const o=(sp.a-sp.b)/2;pts=[[0,0],[w,0],[o+sp.b,h],[o,h]];lab=[['đáy lớn '+fmt(sp.a)+d,w/2,-.6],['đáy bé '+fmt(sp.b)+d,w/2,h+.6],['cao '+fmt(h)+d,o+.2,h/2,'left']]}
     else if(L==='bh'){w=sp.a;h=sp.h;const o=h*.5;pts=[[0,0],[w,0],[w+o,h],[o,h]];w+=o;lab=[['đáy '+fmt(sp.a)+d,sp.a/2,-.6],['cao '+fmt(h)+d,o+.2,h/2,'left']]}
     else if(L==='thoi'){w=sp.a;h=sp.b;pts=[[0,h/2],[w/2,0],[w,h/2],[w/2,h]];lab=[['chéo '+fmt(sp.a)+d,w/2,h/2+.6],['chéo '+fmt(sp.b)+d,w/2+.2,h*.25,'left']]}
     else if(L==='tron'){w=h=sp.r*2}
     const sc=Math.min((W-230)/w,(H-110)/h),ox=(W-w*sc)/2-40,oy=H-55,P=(x,y)=>[ox+x*sc,oy-y*sc];
     if(s.luoi&&sc>=6&&w*h<=900){g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1;for(let x=0;x<=w+1e-9;x++){g.beginPath();g.moveTo(...P(x,0));g.lineTo(...P(x,h));g.stroke()}for(let y=0;y<=h+1e-9;y++){g.beginPath();g.moveTo(...P(0,y));g.lineTo(...P(w,y));g.stroke()}}
     if(L==='tron'){const [cx,cy]=P(sp.r,sp.r);g.fillStyle='rgba(94,234,212,.18)';g.strokeStyle=C.mint;g.lineWidth=3;g.beginPath();g.arc(cx,cy,sp.r*sc,0,7);g.fill();g.stroke();g.strokeStyle=C.gold;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+sp.r*sc,cy);g.stroke();chu(g,'r = '+fmt(sp.r)+d,cx+sp.r*sc/2,cy-16,C.gold,17);diem(g,{X:()=>cx,Y:()=>cy},0,0,C.gold,'O')}
     else{g.fillStyle='rgba(94,234,212,.18)';g.strokeStyle=C.mint;g.lineWidth=3;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...P(...p)):g.moveTo(...P(...p)));g.closePath();g.fill();g.stroke();
      if(L==='tg'||L==='thang'||L==='bh'){const x=L==='tg'?w*.35:L==='thang'?(sp.a-sp.b)/2:h*.5;g.setLineDash([6,5]);g.strokeStyle=C.gold;g.lineWidth=2;g.beginPath();g.moveTo(...P(x,0));g.lineTo(...P(x,h));g.stroke();g.setLineDash([])}
      if(L==='thoi'){g.setLineDash([6,5]);g.strokeStyle=C.gold;g.lineWidth=2;g.beginPath();g.moveTo(...P(0,h/2));g.lineTo(...P(w,h/2));g.moveTo(...P(w/2,0));g.lineTo(...P(w/2,h));g.stroke();g.setLineDash([])}
      lab.forEach(([t,x,y,al])=>{const [px,py]=P(x,y);chu(g,t,px+(al==='left'?6:0),py,C.gold,17,al||'center')})}},
    kq(){const a=sp.a,b=sp.b,L=sp.loai;let t='';
     if(L==='cn')t=`Chu vi = (${fmt(a)} + ${fmt(b)}) × 2 = ${fmt((a+b)*2)}${d}. Diện tích = ${fmt(a)} × ${fmt(b)} = ${fmt(a*b)}${d2}.`;
     else if(L==='vuong')t=`Chu vi = ${fmt(a)} × 4 = ${fmt(a*4)}${d}. Diện tích = ${fmt(a)} × ${fmt(a)} = ${fmt(a*a)}${d2}.`;
     else if(L==='tg')t=`Diện tích = ${fmt(a)} × ${fmt(sp.h)} : 2 = ${fmt(a*sp.h/2)}${d2}.`;
     else if(L==='thang')t=`Diện tích = (${fmt(a)} + ${fmt(b)}) × ${fmt(sp.h)} : 2 = ${fmt((a+b)*sp.h/2)}${d2}.`;
     else if(L==='bh')t=`Diện tích = ${fmt(a)} × ${fmt(sp.h)} = ${fmt(a*sp.h)}${d2}.`;
     else if(L==='thoi')t=`Diện tích = ${fmt(a)} × ${fmt(b)} : 2 = ${fmt(a*b/2)}${d2}.`;
     else if(L==='tron')t=`Chu vi = ${fmt(sp.r*2)} × 3,14 = ${fmt(sp.r*2*3.14)}${d}. Diện tích = ${fmt(sp.r)} × ${fmt(sp.r)} × 3,14 = ${fmt(sp.r*sp.r*3.14)}${d2}.`;
     return t}}}
  return null}
 /* ================= BẢNG MÔ PHỎNG ================= */
 let css=false;
 function napCSS(){if(css)return;css=true;const s=document.createElement('style');s.textContent=`
#mv-modal{position:fixed;inset:0;z-index:100000;background:rgba(4,16,26,.72);display:flex;align-items:center;justify-content:center;padding:10px}
#mv-modal .mv-box{background:#f8fafc;border-radius:16px;width:min(1180px,100%);height:min(780px,100%);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.4)}
#mv-modal .mv-top{display:flex;gap:8px;align-items:center;padding:8px 12px;background:#0f766e;color:#fff;flex-wrap:wrap}
#mv-modal .mv-top b{flex:1;font-size:16px;min-width:180px}#mv-modal button{font:600 14px Inter,system-ui,sans-serif;border-radius:9px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;padding:6px 10px;cursor:pointer}
#mv-modal .mv-top button{background:rgba(255,255,255,.14);color:#fff;border-color:rgba(255,255,255,.35)}#mv-modal .mv-top button.on{background:#fbbf24;color:#111;border-color:#fbbf24}
#mv-modal .mv-de{padding:8px 14px;font-size:15px;color:#0f172a;background:#ecfdf5;border-bottom:1px solid #d1fae5;max-height:70px;overflow:auto}
#mv-modal .mv-main{flex:1;display:flex;min-height:0}#mv-modal .mv-cv{flex:1;position:relative;min-width:0;background:#0b2233}
#mv-modal .mv-cv canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#mv-modal .mv-side{width:300px;padding:12px;overflow:auto;border-left:1px solid #e2e8f0;display:flex;flex-direction:column;gap:10px}
#mv-modal .mv-side label{font-size:13.5px;color:#334155;display:block}#mv-modal .mv-side .v{float:right;font-weight:700;color:#0f766e}
#mv-modal .mv-tools{display:flex;flex-wrap:wrap;gap:6px}#mv-modal .mv-tools button.on{background:#0f766e;color:#fff}
#mv-modal .mv-kq{background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:8px 10px;font-size:14px;line-height:1.5}
#mv-modal .mv-tab{display:flex;gap:6px;flex-wrap:wrap}#mv-modal .mv-tab button.on{background:#0f766e;color:#fff}
#mv-modal .mau{width:22px;height:22px;border-radius:50%;padding:0;border:2px solid #fff;box-shadow:0 0 0 1px #94a3b8}
@media (max-width:760px){#mv-modal .mv-main{flex-direction:column}#mv-modal .mv-side{width:auto;max-height:42%;border-left:0;border-top:1px solid #e2e8f0}}
.mv-nut{margin:4px 6px 4px 0;font:600 13px Inter,system-ui,sans-serif;border-radius:999px;border:1px solid #0f766e;background:#ecfdf5;color:#0f766e;padding:4px 11px;cursor:pointer}.mv-nut:hover{background:#0f766e;color:#fff}
@media print{.mv-nut{display:none!important}}`;document.head.appendChild(s)}
 function mo(text,opt){opt=opt||{};napCSS();const lop=opt.lop||((window.ltMeta&&ltMeta()||{}).lop)||'';const ds=ND.nhanDien(text,lop).map(sp=>({sp,m:dung(sp)})).filter(x=>x.m);
  if(!ds.length){alert('Chưa nhận diện được dữ kiện để vẽ mô phỏng cho câu này.\nMáy vẽ hiểu: hàm số y = …, phương trình/tìm x, phân số, phần trăm, phép tính, toạ độ điểm và các hình (chữ nhật, vuông, tròn, tam giác, thang, bình hành, thoi, hộp chữ nhật, lập phương).');return}
  try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
  const cu=document.getElementById('mv-modal');if(cu)cu.remove();const bv=document.getElementById('bv-xem');if(bv)bv.style.visibility='hidden';
  const o=document.createElement('div');o.id='mv-modal';o.innerHTML=`<div class="mv-box"><div class="mv-top"><b>📐 Bảng mô phỏng trực quan</b><button data-a="kq">👁 Hiện kết quả</button><button data-a="fs">⛶ Toàn màn hình</button><button data-a="dong">✕ Đóng</button></div>
   <div class="mv-de"></div><div class="mv-main"><div class="mv-cv"><canvas class="c1"></canvas><canvas class="c2"></canvas></div>
   <div class="mv-side"><div class="mv-tab"></div><div class="mv-ctrl"></div>
    <div><b style="font-size:13.5px">✏️ Bảng viết</b><div class="mv-tools" style="margin-top:6px"><button data-t="chuot" class="on">🖐 Xem</button><button data-t="but">✏️ Bút</button><button data-t="da">🖍 Dạ quang</button><button data-t="tay">🧽 Tẩy</button><button data-t="xoa">🗑 Xoá nét</button></div>
     <div class="mv-tools" style="margin-top:6px">${['#fbbf24','#f472b6','#5eead4','#ffffff','#f87171','#60a5fa'].map((c,i)=>`<button class="mau" data-c="${c}" style="background:${c}" title="Màu bút"></button>`).join('')}</div></div>
    <div class="mv-kq" hidden></div><small style="color:#64748b">Kéo thanh trượt (hoặc bấm − / +) để đổi số liệu và quan sát. Học sinh nên tự làm trước, sau đó mới bấm “Hiện kết quả”.</small></div></div></div>`;
  document.body.appendChild(o);o.querySelector('.mv-de').textContent=String(text).slice(0,400);
  const c1=o.querySelector('.c1'),c2=o.querySelector('.c2'),g=c1.getContext('2d'),g2=c2.getContext('2d'),kqB=o.querySelector('.mv-kq');let cur=0,st={},hienKQ=false,tool='chuot',mau='#fbbf24';
  const tab=o.querySelector('.mv-tab');tab.innerHTML=ds.length>1?ds.map((x,i)=>`<button data-i="${i}" class="${i?'':'on'}">${TEN[x.sp.k]||x.sp.k}</button>`).join(''):`<b style="font-size:14px;color:#0f766e">${TEN[ds[0].sp.k]||''}</b>`;
  function kichThuoc(){const r=c1.parentNode.getBoundingClientRect(),dp=Math.min(2,window.devicePixelRatio||1);[c1,c2].forEach(c=>{const old=c===c2?g2.getImageData(0,0,c2.width||1,c2.height||1):null;c.width=Math.max(10,r.width*dp);c.height=Math.max(10,r.height*dp);if(old)try{g2.putImageData(old,0,0)}catch(e){}});g.setTransform(dp,0,0,dp,0,0);g2.setTransform(1,0,0,1,0,0);ve()}
  function ve(){const r=c1.parentNode.getBoundingClientRect();try{ds[cur].m.ve(g,r.width,r.height,st)}catch(e){nen(g,r.width,r.height);chu(g,'Không vẽ được với số liệu này',r.width/2,r.height/2,C.red,18)}kqB.hidden=!hienKQ;if(hienKQ)try{kqB.textContent='✅ '+ds[cur].m.kq(st)}catch(e){}}
  function chon(i){cur=i;st={};const m=ds[i].m;tab.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
   const box=o.querySelector('.mv-ctrl');box.innerHTML=m.ctrl.map(c=>{st[c.id]=c.val;return `<label>${E(c.ten)} <span class="v" data-v="${c.id}">${fmt(c.val)}</span><input type="range" data-id="${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}" style="width:100%"></label>`}).join('');
   box.querySelectorAll('input').forEach(inp=>inp.addEventListener('input',()=>{st[inp.dataset.id]=+inp.value;box.querySelector(`[data-v="${inp.dataset.id}"]`).textContent=fmt(+inp.value);ve()}));g2.clearRect(0,0,c2.width,c2.height);ve()}
  tab.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b)chon(+b.dataset.i)});
  /* bảng viết */
  let ve2=false,last=null;const toaDo=e=>{const r=c2.getBoundingClientRect();return [(e.clientX-r.left)*c2.width/r.width,(e.clientY-r.top)*c2.height/r.height]};
  c2.addEventListener('pointerdown',e=>{if(tool==='chuot')return;ve2=true;last=toaDo(e);c2.setPointerCapture(e.pointerId)});
  c2.addEventListener('pointermove',e=>{if(!ve2)return;const p=toaDo(e),dp=c2.width/c2.getBoundingClientRect().width;g2.lineCap='round';g2.lineJoin='round';
   if(tool==='tay'){g2.globalCompositeOperation='destination-out';g2.lineWidth=26*dp}else{g2.globalCompositeOperation='source-over';g2.strokeStyle=mau;g2.globalAlpha=tool==='da'?.35:1;g2.lineWidth=(tool==='da'?18:3.5)*dp}
   g2.beginPath();g2.moveTo(...last);g2.lineTo(...p);g2.stroke();g2.globalAlpha=1;last=p});
  ['pointerup','pointercancel'].forEach(ev=>c2.addEventListener(ev,()=>{ve2=false}));
  o.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){if(t.dataset.t==='xoa'){g2.clearRect(0,0,c2.width,c2.height);return}tool=t.dataset.t;o.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b===t));c2.style.pointerEvents=tool==='chuot'?'none':'auto';c2.style.cursor=tool==='chuot'?'default':'crosshair';return}
   const c=e.target.closest('[data-c]');if(c){mau=c.dataset.c;if(tool==='chuot'||tool==='tay'){tool='but';o.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t==='but'));c2.style.pointerEvents='auto';c2.style.cursor='crosshair'}return}
   const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='dong')dong();else if(a.dataset.a==='kq'){hienKQ=!hienKQ;a.classList.toggle('on',hienKQ);a.textContent=hienKQ?'🙈 Ẩn kết quả':'👁 Hiện kết quả';ve()}else{try{document.fullscreenElement?document.exitFullscreen():o.requestFullscreen()}catch(_){}}});
  c2.style.pointerEvents='none';
  const ro=new ResizeObserver(()=>kichThuoc());ro.observe(c1.parentNode);
  const esc=e=>{if(e.key==='Escape')dong()};document.addEventListener('keydown',esc);
  function dong(){try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}ro.disconnect();document.removeEventListener('keydown',esc);o.remove();if(bv)bv.style.visibility=''}
  chon(0);setTimeout(kichThuoc,30)}
 window.tlgvMayVe.mo=mo;
 /* ================= GẮN NÚT ================= */
 const nut=(t)=>`<button type="button" class="mv-nut noprint" data-mv="${E(t)}" title="Mở bảng mô phỏng trực quan cho câu này">📐 Mô phỏng trực quan</button>`;
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mv]');if(!b)return;e.preventDefault();mo(b.dataset.mv)});
 /* Luyện tập: tự luyện không tính giờ → hiện ngay; bài giao/tính giờ → chỉ sau khi chấm */
 function ganLT(){const qz=window.ltQZ&&ltQZ();if(!qz)return;const m=(window.ltMeta&&ltMeta())||{};napCSS();
  document.querySelectorAll('#lt-quiz .lt-q[data-i]').forEach(box=>{if(box.querySelector('.mv-nut'))return;const it=qz[+box.dataset.i];if(!it)return;
   const daCham=!!box.dataset.ok;if((m.giao||m.tmr)&&!daCham)return;const q=String(it.q||'');if(!ND.nhanDien(q,m.lop).some(sp=>dung(sp)))return;
   const head=box.firstElementChild;(head||box).insertAdjacentHTML('beforeend',' '+nut(q))})}
 let hen=0;new MutationObserver(()=>{clearTimeout(hen);hen=setTimeout(ganLT,150)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-ok']});
 /* Slide / bài giảng / học ở nhà (khung trình chiếu chạy riêng): nhúng nhận diện + nút gửi yêu cầu ra ngoài */
 function chenSlide(doc){const sc=`<style>.mv-nut{margin:10px auto 0;display:inline-block;font:700 18px Inter,system-ui,sans-serif;border-radius:999px;border:2px solid #0f766e;background:#ecfdf5;color:#0f766e;padding:6px 16px;cursor:pointer}.mv-nut:hover{background:#0f766e;color:#fff}@media print{.mv-nut{display:none}}</style><script>(function(){var ND=${CORE};
  function gan(){var ds=document.querySelectorAll('.qq,.vd-de,.lt-de,[data-mvq]');for(var i=0;i<ds.length;i++){var el=ds[i];if(el._mv)continue;el._mv=1;var t=el.getAttribute('data-mvq')||el.textContent;if(!ND.nhanDien(t).length)continue;var b=document.createElement('button');b.type='button';b.className='mv-nut';b.textContent='📐 Mô phỏng trực quan';b.setAttribute('data-t',t);b.onclick=function(e){e.stopPropagation();parent.postMessage({tlgvMayVe:this.getAttribute('data-t')},'*')};el.parentNode.insertBefore(b,el.nextSibling)}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',gan);else gan();setTimeout(gan,800)})();<\/script>`;return String(doc).replace(/<\/body>/i,sc+'</body>')}
 window.addEventListener('message',e=>{const t=e.data&&e.data.tlgvMayVe;if(typeof t==='string')mo(t)});
 function boc(){const B=window.TLGV_BV;if(!B||B._mv)return!!B;const goc=B.xemHTML;B.xemHTML=function(doc,td){return goc.call(this,chenSlide(doc),td)};B._mv=1;return true}
 (function thu(n){if(!boc()&&n<60)setTimeout(()=>thu(n+1),500)})(0);
 /* ================= MỤC RIÊNG: MÁY VẼ MÔ PHỎNG (giáo viên gõ đề bất kì) ================= */
 function dungTab(){if(document.getElementById('t-mv'))return;const nb=document.querySelector('#nav button[data-t="mp"]');if(!nb)return;napCSS();
  const b=document.createElement('button');b.dataset.t='mv';b.textContent='📐 Máy vẽ mô phỏng';nb.parentNode.insertBefore(b,nb.nextSibling);
  const sec=document.createElement('section');sec.id='t-mv';sec.className='hide';
  const VD=['y = 2x + 1','y = -x² + 4 và điểm A(1; 3)','Tìm x: x + 35 = 82','3x - 5 = 2x + 4','So sánh 2/3 và 3/4','1/2 + 1/3 = ?','Một mảnh vườn hình chữ nhật có chiều dài 12 m, chiều rộng 8 m. Tính chu vi và diện tích.','Hình thang có đáy lớn 10 cm, đáy bé 6 cm, chiều cao 4 cm.','Hình tròn có bán kính 5 cm.','Hình hộp chữ nhật có chiều dài 6 cm, chiều rộng 4 cm, chiều cao 3 cm. Tính thể tích.','25% của 80 là bao nhiêu?','47 + 38 = ?','6 × 4 = ?','17 : 5 = ?','Vẽ các điểm A(2; 3), B(-1; 2), C(-2; -1).'];
  sec.innerHTML=`<div class="card"><h2>📐 Máy vẽ mô phỏng trực quan</h2><p class="note">Gõ hoặc dán một câu hỏi/đề bài – máy tự nhận diện <b>hàm số, phương trình (tìm x), phân số, phần trăm, phép tính, toạ độ điểm, hình học phẳng và hình khối</b> rồi vẽ mô phỏng có thanh trượt đổi số liệu, bút viết/tô như bảng thông minh. Nút “📐 Mô phỏng trực quan” cũng tự xuất hiện ở các câu phù hợp trong <b>Luyện tập</b>, <b>Slide trình chiếu</b>, <b>Bài giảng điện tử</b> và <b>Bài học ở nhà</b>.</p>
   <textarea id="mv-in" rows="3" style="width:100%" placeholder="VD: y = 2x + 1   ·   Tìm x: x + 35 = 82   ·   Hình chữ nhật có chiều dài 12 m, chiều rộng 8 m"></textarea>
   <div class="btns" style="margin-top:8px"><button class="btn" id="mv-go" type="button">📐 Vẽ mô phỏng</button><span class="note" id="mv-st"></span></div>
   <p class="note" style="margin-top:10px"><b>Ví dụ nhanh:</b></p><div id="mv-vd">${VD.map(v=>`<button type="button" class="mv-nut" data-vd="${E(v)}">${E(v.length>48?v.slice(0,46)+'…':v)}</button>`).join('')}</div></div>`;
  const ref=document.getElementById('t-mp');(ref&&ref.parentNode?ref.parentNode:document.querySelector('main')).insertBefore(sec,ref?ref.nextSibling:null);
  b.onclick=()=>{document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x===b));try{document.getElementById('nav').classList.remove('mo');document.getElementById('nav-mat').classList.remove('mo');const tn=document.getElementById('nav-ten');if(tn)tn.textContent=b.textContent.trim()}catch(e){}
   document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('hide',s.id!=='t-mv'));try{store.set('tab','mv')}catch(e){}try{scrollTo(0,0)}catch(e){}};
  const go=()=>{const t=document.getElementById('mv-in').value.trim();if(!t){document.getElementById('mv-st').textContent='Hãy gõ một câu hỏi.';return}const n=ND.nhanDien(t).filter(sp=>dung(sp)).length;document.getElementById('mv-st').textContent=n?'':'Chưa nhận diện được – xem các ví dụ bên dưới.';if(n)mo(t)};
  document.getElementById('mv-go').onclick=go;document.getElementById('mv-vd').addEventListener('click',e=>{const x=e.target.closest('[data-vd]');if(!x)return;document.getElementById('mv-in').value=x.dataset.vd;go()});
  try{window.navXep&&setTimeout(()=>navXep(),0)}catch(_){}try{if(store.get('tab')==='mv')setTimeout(()=>b.click(),300)}catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(dungTab,0));else setTimeout(dungTab,0);
})();
