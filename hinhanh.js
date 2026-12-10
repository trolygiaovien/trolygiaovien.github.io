/* ============================================================
   THƯ VIỆN HÌNH MINH HỌA THEO MÃ (imageId) — gắn trực tiếp vào câu hỏi
   Cách dùng trong ngân hàng: thêm phần tử cuối '@img:<loại>:<tham số>' vào mảng câu hỏi.
     TN: [mức,'câu','ĐÚNG','sai','sai','sai','@img:dem:tao:7']
     TL: [mức,'câu','đáp án','@img:dongho:3:30']
   Mọi hình là SVG tự vẽ (in Word/PDF được, không phụ thuộc mạng, không dùng ảnh có bản quyền).
   Các loại:
     dem:<vật>:<n>[:<n2>]        đếm vật (tao, cam, hoa, sao, bong, que, khoi, buom, ca, chim, but, sach, keo, trung, la, xe, chuoi, nam)
     dongho:<giờ>:<phút>          mặt đồng hồ kim
     phanso:<tử>:<mẫu>[:thanh]    phân số bằng hình tròn (mặc định) hoặc thanh
     tien:<mệnh giá,...>          tờ tiền mô phỏng (học tập)
     goc:<độ> | hcn:<d>:<r>[:đv] | vuong:<c>[:đv] | tamgiac:<đáy>:<cao>[:đv] | thang:<a>:<b>:<h>[:đv] | tron:<đk>[:đv] | hbh:<a>:<b>[:đv] | thoi:<c>[:đv]
     tgl:<A>:<B>:<C>[:AB=..:BC=..:CA=..]   tam giác có nhãn đỉnh (+ nhãn cạnh)
     hinh3d:lapphuong|hophcn|tru|non|cau|chop
     bieudo:cot:<Nhãn=giá trị,...>   biểu đồ cột
     bieudo:tranh:<Nhãn=n,...>       biểu đồ tranh (mỗi ★ = 1)
     bang:<ô;ô|ô;ô>                  bảng số liệu (hàng cách |, ô cách ;)
     truc:<từ>:<đến>[:<điểm đánh dấu>]  tia số
     thuoc:<cm>                      thước kẻ và đoạn thẳng dài <cm> cm
     toado:<A(x,y),B(x,y)>           hệ trục tọa độ với điểm
     dothi:<a>:<b>                   đồ thị y = ax + b
     songsong | vuonggoc | phuonghuong | nhietke:<độ>
     chuoi:<bước>><bước>>…           sơ đồ các bước (ô '?' để HS điền)
     sodokhoi:<B:..|N:..|X:..|D:..:<i Đúng>|X:..:>i>  sơ đồ khối thuật toán
     tugiac:<hcn|vuong|hbh|thoi|thang>:A:B:C:D   tứ giác có nhãn đỉnh
     ILLUS:<khóa>                    hình có sẵn trong thư viện ILLUS (cothe, chuoithucan, vongnuoc, bando, ...)
   ============================================================ */
(function(){
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const ESC=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const svg=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Arial, sans-serif" font-size="13"><rect width="${w}" height="${h}" fill="#fff"/>${b}</svg>`;
 const PT=/^([A-Z]{1,3}[′'’]?|[a-z])$/;/* v15.9.121: tên điểm, tên đường thẳng in nghiêng kiểu Times như sách/đề chuẩn */
 let _KHONGNGHIENG=false;/* hình ngôn ngữ (Tiếng Việt, Tiếng Anh, Tin) không in nghiêng chữ cái đơn */
 const T=(x,y,t,a='middle',ex='')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="#000" ${!_KHONGNGHIENG&&PT.test(String(t))&&!/font-style/.test(ex)?'font-style="italic" font-family="Times New Roman, serif" font-size="15" ':''}${ex}>${ESC(t)}</text>`;
 const Ln=(x1,y1,x2,y2,ex='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="2" ${ex}/>`;
 /* ---- vật để đếm (kích thước ~36px) ---- */
 const OBJ={
  tao:(x,y)=>`<circle cx="${x}" cy="${y+2}" r="14" fill="#e53935"/><path d="M${x} ${y-12} q4 -8 10 -8" stroke="#2e7d32" stroke-width="3" fill="none"/><ellipse cx="${x+6}" cy="${y-9}" rx="6" ry="3" fill="#43a047"/>`,
  cam:(x,y)=>`<circle cx="${x}" cy="${y+2}" r="14" fill="#fb8c00"/><ellipse cx="${x+4}" cy="${y-11}" rx="6" ry="3" fill="#43a047"/>`,
  hoa:(x,y)=>[0,72,144,216,288].map(a=>`<ellipse cx="${x+10*Math.cos(a*Math.PI/180)}" cy="${y+10*Math.sin(a*Math.PI/180)}" rx="7" ry="5" fill="#ec407a" transform="rotate(${a} ${x+10*Math.cos(a*Math.PI/180)} ${y+10*Math.sin(a*Math.PI/180)})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="5" fill="#fdd835"/>`,
  sao:(x,y)=>{const p=[];for(let i=0;i<10;i++){const r=i%2?6:15,a=(i*36-90)*Math.PI/180;p.push((x+r*Math.cos(a)).toFixed(1)+','+(y+r*Math.sin(a)).toFixed(1))}return `<polygon points="${p.join(' ')}" fill="#fdd835" stroke="#f9a825" stroke-width="1.5"/>`},
  bong:(x,y)=>`<circle cx="${x}" cy="${y}" r="14" fill="#42a5f5" stroke="#1565c0" stroke-width="2"/><path d="M${x-14} ${y} q14 -10 28 0 M${x-14} ${y} q14 10 28 0" stroke="#fff" stroke-width="2" fill="none"/>`,
  que:(x,y)=>`<rect x="${x-3}" y="${y-16}" width="6" height="32" rx="2" fill="#8d6e63"/>`,
  khoi:(x,y)=>`<rect x="${x-13}" y="${y-8}" width="22" height="22" fill="#ff8a65" stroke="#bf360c" stroke-width="1.5"/><polygon points="${x-13},${y-8} ${x-6},${y-15} ${x+16},${y-15} ${x+9},${y-8}" fill="#ffab91" stroke="#bf360c" stroke-width="1.5"/><polygon points="${x+9},${y-8} ${x+16},${y-15} ${x+16},${y+7} ${x+9},${y+14}" fill="#d84315" stroke="#bf360c" stroke-width="1.5"/>`,
  buom:(x,y)=>`<ellipse cx="${x-9}" cy="${y-4}" rx="9" ry="12" fill="#ab47bc"/><ellipse cx="${x+9}" cy="${y-4}" rx="9" ry="12" fill="#ab47bc"/><ellipse cx="${x-7}" cy="${y+8}" rx="6" ry="7" fill="#ce93d8"/><ellipse cx="${x+7}" cy="${y+8}" rx="6" ry="7" fill="#ce93d8"/><rect x="${x-2}" y="${y-10}" width="4" height="22" rx="2" fill="#4a148c"/>`,
  ca:(x,y)=>`<ellipse cx="${x-2}" cy="${y}" rx="14" ry="8" fill="#29b6f6"/><polygon points="${x+10},${y} ${x+20},${y-8} ${x+20},${y+8}" fill="#0288d1"/><circle cx="${x-9}" cy="${y-2}" r="2" fill="#000"/>`,
  chim:(x,y)=>`<ellipse cx="${x}" cy="${y+2}" rx="12" ry="8" fill="#ffca28"/><circle cx="${x+9}" cy="${y-5}" r="6" fill="#ffca28"/><polygon points="${x+14},${y-5} ${x+21},${y-3} ${x+14},${y-1}" fill="#ef6c00"/><circle cx="${x+10}" cy="${y-6}" r="1.5" fill="#000"/><path d="M${x-6} ${y} q-4 -8 4 -8" fill="#f9a825"/>`,
  but:(x,y)=>`<rect x="${x-4}" y="${y-16}" width="8" height="26" fill="#ffee58" stroke="#f9a825"/><polygon points="${x-4},${y+10} ${x+4},${y+10} ${x},${y+18}" fill="#ffe0b2" stroke="#f9a825"/><rect x="${x-4}" y="${y-16}" width="8" height="4" fill="#ef5350"/>`,
  sach:(x,y)=>`<rect x="${x-13}" y="${y-10}" width="26" height="22" rx="2" fill="#5c6bc0"/><rect x="${x-10}" y="${y-7}" width="20" height="16" fill="#e8eaf6"/><line x1="${x-7}" y1="${y-3}" x2="${x+7}" y2="${y-3}" stroke="#9fa8da"/><line x1="${x-7}" y1="${y+2}" x2="${x+7}" y2="${y+2}" stroke="#9fa8da"/>`,
  keo:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="7" fill="#f06292"/><polygon points="${x-10},${y} ${x-18},${y-6} ${x-18},${y+6}" fill="#f8bbd0"/><polygon points="${x+10},${y} ${x+18},${y-6} ${x+18},${y+6}" fill="#f8bbd0"/>`,
  trung:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="14" fill="#fff3e0" stroke="#bcaaa4" stroke-width="1.5"/>`,
  la:(x,y)=>`<path d="M${x-14} ${y+10} q0 -26 28 -24 q-2 26 -28 24z" fill="#66bb6a" stroke="#2e7d32"/><line x1="${x-12}" y1="${y+8}" x2="${x+10}" y2="${y-10}" stroke="#2e7d32"/>`,
  xe:(x,y)=>`<rect x="${x-16}" y="${y-4}" width="32" height="12" rx="3" fill="#ef5350"/><rect x="${x-9}" y="${y-12}" width="18" height="9" rx="2" fill="#ffcdd2"/><circle cx="${x-9}" cy="${y+10}" r="4" fill="#333"/><circle cx="${x+9}" cy="${y+10}" r="4" fill="#333"/>`,
  chuoi:(x,y)=>`<path d="M${x-14} ${y-8} q14 24 28 0" stroke="#fdd835" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  nam:(x,y)=>`<ellipse cx="${x}" cy="${y-5}" rx="15" ry="10" fill="#ef5350"/><circle cx="${x-6}" cy="${y-7}" r="2.5" fill="#fff"/><circle cx="${x+5}" cy="${y-9}" r="2.5" fill="#fff"/><rect x="${x-5}" y="${y-2}" width="10" height="14" rx="3" fill="#fff8e1" stroke="#d7ccc8"/>`
 };
 function dem(obj,n,n2){const f=own(OBJ,obj)?OBJ[obj]:OBJ.sao;n=Math.max(0,Math.min(30,+n||0));if(n2!=null)n2=Math.max(0,Math.min(30,+n2||0));const groups=(n2!=null)?[n,n2]:[n];const per=Math.min(5,Math.max(...groups,1));const rowsOf=g=>Math.ceil(g/per);
  let w=per*40+30,h=0;const parts=[];let gy=22;
  groups.forEach((g,gi)=>{const rows=rowsOf(g);for(let i=0;i<g;i++){const r=Math.floor(i/per),c=i%per;parts.push(f(28+c*40,gy+r*40))}if(groups.length>1&&gi<groups.length-1){const yy=gy+rows*40-10;parts.push(`<line x1="20" y1="${yy}" x2="${w-20}" y2="${yy}" stroke="#999" stroke-dasharray="6 4"/>`);}gy+=rows*40+(groups.length>1?8:0);});
  h=gy;return svg(w,h,parts.join(''))}
 function dongho(hh,mm){let t='';for(let i=1;i<=12;i++){const a=(i*30-90)*Math.PI/180;t+=T(80+52*Math.cos(a),84+52*Math.sin(a),String(i))}
  const am=(mm*6-90)*Math.PI/180,ah=((hh%12)*30+mm*0.5-90)*Math.PI/180;
  return svg(160,160,`<circle cx="80" cy="80" r="70" fill="none" stroke="#000" stroke-width="3"/>`+t+`<line x1="80" y1="80" x2="${80+34*Math.cos(ah)}" y2="${80+34*Math.sin(ah)}" stroke="#000" stroke-width="5" stroke-linecap="round"/><line x1="80" y1="80" x2="${80+56*Math.cos(am)}" y2="${80+56*Math.sin(am)}" stroke="#000" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="80" r="4"/>`)}
 function phanso(tu,mau,thanh){tu=+tu;mau=+mau;if(thanh){const W=240,x0=20;let b='';for(let i=0;i<mau;i++)b+=`<rect x="${x0+i*(W/mau)}" y="30" width="${W/mau}" height="50" fill="${i<tu?'#64b5f6':'#fff'}" stroke="#000" stroke-width="2"/>`;return svg(280,100,b)}
  let b='';for(let i=0;i<mau;i++){const a1=(i*360/mau-90)*Math.PI/180,a2=((i+1)*360/mau-90)*Math.PI/180;const x1=100+60*Math.cos(a1),y1=75+60*Math.sin(a1),x2=100+60*Math.cos(a2),y2=75+60*Math.sin(a2);b+=`<path d="M100 75 L${x1} ${y1} A60 60 0 ${360/mau>180?1:0} 1 ${x2} ${y2} Z" fill="${i<tu?'#64b5f6':'#fff'}" stroke="#000" stroke-width="2"/>`}
  return svg(200,150,b)}
 function tien(list){const vals=String(list).split(',').map(x=>+String(x).replace(/\D/g,'')).filter(Boolean);const col={500:'#ef9a9a',1000:'#a5d6a7',2000:'#bcaaa4',5000:'#80cbc4',10000:'#ffe082',20000:'#90caf9',50000:'#f48fb1',100000:'#a5d6a7',200000:'#ffab91',500000:'#80deea'};
  const per=3;let b='';vals.forEach((v,i)=>{const r=Math.floor(i/per),c=i%per,x=15+c*120,y=15+r*62;b+=`<rect x="${x}" y="${y}" width="110" height="50" rx="5" fill="${col[v]||'#eee'}" stroke="#555"/><text x="${x+55}" y="${y+22}" text-anchor="middle" font-size="12" fill="#333">VIỆT NAM</text><text x="${x+55}" y="${y+42}" text-anchor="middle" font-size="15" font-weight="700" fill="#000">${v.toLocaleString('vi-VN')} đ</text>`});
  return svg(15+Math.min(vals.length,per)*120+5,15+Math.ceil(vals.length/per)*62,b)}
 function goc(d){d=+d;if(d===180)return svg(240,70,Ln(20,45,220,45)+`<circle cx="120" cy="45" r="3"/><path d="M100 45 A20 20 0 0 1 140 45" fill="none" stroke="#000" stroke-width="2"/>`);
  const vx=d>90?150:40,vy=115,r=d*Math.PI/180,x2=vx+120*Math.cos(r),y2=vy-120*Math.sin(r);
  const mark=d===90?`<path d="M${vx+16} ${vy} L${vx+16} ${vy-16} L${vx} ${vy-16}" fill="none" stroke="#000" stroke-width="2"/>`:`<path d="M${vx+22} ${vy} A22 22 0 0 0 ${vx+22*Math.cos(r)} ${vy-22*Math.sin(r)}" fill="none" stroke="#000" stroke-width="2"/>`;
  return svg(240,130,Ln(vx,vy,Math.min(vx+150,230),vy)+Ln(vx,vy,x2,y2)+mark+`<circle cx="${vx}" cy="${vy}" r="3"/>`)}
 function hcn(w,h,lw,lh,ten){w=+w;h=+h;const s=Math.min(170/w,90/h),W=w*s,H=h*s,x=30,y=22;
  return svg(W+90,H+55,`<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="none" stroke="#000" stroke-width="2"/>`+(lw?T(x+W/2,y+H+18,lw):'')+(lh?T(x+W+8,y+H/2+4,lh,'start'):'')+(ten?T(x-10,y-4,ten[0])+T(x+W+10,y-4,ten[1])+T(x+W+10,y+H+14,ten[2])+T(x-10,y+H+14,ten[3]):''))}
 function tamgiac(d,h,ld,lh){d=+d;h=+h;const s=Math.min(180/d,90/h),D=d*s,H=h*s,x=25,y=15,ax=x+D*0.35;
  return svg(D+60,H+45,`<polygon points="${x},${y+H} ${x+D},${y+H} ${ax},${y}" fill="none" stroke="#000" stroke-width="2"/>`+Ln(ax,y,ax,y+H,'stroke-dasharray="5 4" stroke-width="1.5"')+`<path d="M${ax} ${y+H-10} h10 v10" fill="none" stroke="#000"/>`+T(x+D/2,y+H+18,ld)+T(ax+6,y+H/2,lh,'start'))}
 function thang(a,b,h,la,lb,lh){a=+a;b=+b;h=+h;const s=Math.min(180/a,90/h),A=a*s,B=b*s,H=h*s,x=25,y=20,bx=x+(A-B)*0.3;
  return svg(A+60,H+55,`<polygon points="${x},${y+H} ${x+A},${y+H} ${bx+B},${y} ${bx},${y}" fill="none" stroke="#000" stroke-width="2"/>`+Ln(bx,y,bx,y+H,'stroke-dasharray="5 4" stroke-width="1.5"')+T(x+A/2,y+H+18,la)+T(bx+B/2,y-6,lb)+T(bx+6,y+H/2+4,lh,'start'))}
 function tron(lbl,ban){return svg(200,150,`<circle cx="100" cy="75" r="60" fill="none" stroke="#000" stroke-width="2"/><circle cx="100" cy="75" r="3"/>`+(ban?Ln(100,75,160,75):Ln(40,75,160,75))+T(ban?130:100,68,lbl)+T(96,92,'O','end'))}
 function hbh(a,b,la,lb){a=+a;b=+b;const s=Math.min(140/(a+b*0.5),80/(b*0.87)),A=a*s,dx=b*s*0.5,H=b*s*0.87,x=25,y=20;
  return svg(A+dx+80,H+50,`<polygon points="${x},${y+H} ${x+A},${y+H} ${x+A+dx},${y} ${x+dx},${y}" fill="none" stroke="#000" stroke-width="2"/>`+(la?T(x+A/2,y+H+18,la):'')+(lb?T(x+A+dx/2+10,y+H/2+4,lb,'start'):''))}
 function thoi(la){return svg(200,140,`<polygon points="100,15 170,70 100,125 30,70" fill="none" stroke="#000" stroke-width="2"/>`+T(150,38,la,'start'))}
 function tgl(A,B,C,sides){/* v15.9.121: 'V=X' → tam giác vuông tại đỉnh X (có kí hiệu góc vuông) */
  const vm=(sides||[]).map(s=>String(s).match(/^V=(\w)$/)).find(Boolean),V=vm?vm[1]:'';sides=(sides||[]).filter(s=>!/^V=/.test(s));
  let pa=[30,120],pb=[200,120],pc=[90,20];if(V===A){pa=[40,125];pb=[210,125];pc=[40,20]}else if(V===B){pa=[30,125];pb=[200,125];pc=[200,20]}else if(V===C){pa=[30,125];pb=[210,125];pc=[86,30]}
  const P={[A]:pa,[B]:pb,[C]:pc};let b=`<polygon points="${pa.join(',')} ${pb.join(',')} ${pc.join(',')}" fill="none" stroke="#000" stroke-width="2"/>`+T(pa[0]-10,pa[1]+14,A)+T(pb[0]+10,pb[1]+14,B)+T(pc[0],pc[1]-7,C);
  if(V&&P[V]){const o=P[V],q=[pa,pb,pc].filter(x=>x!==o);const u=q.map(x=>{const d=Math.hypot(x[0]-o[0],x[1]-o[1]);return[(x[0]-o[0])/d*11,(x[1]-o[1])/d*11]});b+=`<path d="M${o[0]+u[0][0]} ${o[1]+u[0][1]} L${o[0]+u[0][0]+u[1][0]} ${o[1]+u[0][1]+u[1][1]} L${o[0]+u[1][0]} ${o[1]+u[1][1]}" fill="none" stroke="#000" stroke-width="1.3"/>`}
  const gx=(pa[0]+pb[0]+pc[0])/3,gy=(pa[1]+pb[1]+pc[1])/3;(sides||[]).forEach(s=>{const m=String(s).match(/^(\w)(\w)=(.+)$/);if(!m)return;const p=P[m[1]],q=P[m[2]];if(!p||!q)return;const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;let nx=-(q[1]-p[1]),ny=q[0]-p[0];const d=Math.hypot(nx,ny)||1;nx/=d;ny/=d;if(nx*(mx-gx)+ny*(my-gy)<0){nx=-nx;ny=-ny}const lx=mx+nx*12,ly=my+ny*12;b+=T(lx.toFixed(1),(ly+(ny>0.3?10:ny<-0.3?-2:4)).toFixed(1),m[3],nx>0.3?'start':nx<-0.3?'end':'middle')});
  return svg(240,150,b)}
 function hinh3d(k){
  if(k==='lapphuong')return svg(180,160,`<rect x="40" y="60" width="80" height="80" fill="#e3f2fd" stroke="#000" stroke-width="2"/><polygon points="40,60 80,25 160,25 120,60" fill="#bbdefb" stroke="#000" stroke-width="2"/><polygon points="120,60 160,25 160,105 120,140" fill="#90caf9" stroke="#000" stroke-width="2"/>`);
  if(k==='hophcn')return svg(220,150,`<rect x="30" y="60" width="120" height="70" fill="#fff3e0" stroke="#000" stroke-width="2"/><polygon points="30,60 70,25 190,25 150,60" fill="#ffe0b2" stroke="#000" stroke-width="2"/><polygon points="150,60 190,25 190,95 150,130" fill="#ffcc80" stroke="#000" stroke-width="2"/>`);
  if(k==='tru')return svg(160,170,`<ellipse cx="80" cy="140" rx="50" ry="16" fill="#c8e6c9" stroke="#000" stroke-width="2"/><rect x="30" y="40" width="100" height="100" fill="#e8f5e9" stroke="none"/><line x1="30" y1="40" x2="30" y2="140" stroke="#000" stroke-width="2"/><line x1="130" y1="40" x2="130" y2="140" stroke="#000" stroke-width="2"/><ellipse cx="80" cy="40" rx="50" ry="16" fill="#a5d6a7" stroke="#000" stroke-width="2"/>`);
  if(k==='non')return svg(160,170,`<ellipse cx="80" cy="140" rx="50" ry="16" fill="#f8bbd0" stroke="#000" stroke-width="2"/><polygon points="30,140 130,140 80,20" fill="#fce4ec" stroke="#000" stroke-width="2"/><ellipse cx="80" cy="140" rx="50" ry="16" fill="none" stroke="#000" stroke-width="2"/>`);
  if(k==='cau')return svg(160,160,`<circle cx="80" cy="80" r="60" fill="#e1f5fe" stroke="#000" stroke-width="2"/><ellipse cx="80" cy="80" rx="60" ry="18" fill="none" stroke="#000" stroke-dasharray="5 4"/>`);
  if(k==='chop')return svg(180,160,`<polygon points="30,130 150,130 110,100" fill="#fff9c4" stroke="#000" stroke-width="2"/><polygon points="30,130 90,20 150,130" fill="#fff59d" stroke="#000" stroke-width="2"/><line x1="90" y1="20" x2="110" y2="100" stroke="#000" stroke-width="2"/>`);
  return ''}
 function bieudoCot(spec){const items=String(spec).split(',').map(s=>s.split('=')).filter(x=>x.length===2).map(([k,v])=>[k.trim(),+v]);if(!items.length)return '';
  const mx=Math.max(...items.map(x=>x[1]),1),sp=Math.max(60,Math.max(...items.map(x=>x[0].length))*7.5+14),W=60+items.length*sp,H=170,bw=Math.min(36,sp-16);let b=Ln(45,20,45,140)+Ln(45,140,W-10,140);
  const st0=Math.pow(10,Math.floor(Math.log10(mx/4||1))),st=[1,2,2.5,5,10].map(m=>m*st0).find(z=>mx/z<=5&&(z>=1||true))||st0*10,top=Math.ceil(mx/st)*st,fm=v=>{let a=String(Math.round(v*100)/100).replace('.',',');const [i0,d0]=a.split(',');return (i0.length>=4?i0.replace(/\B(?=(\d{3})+(?!\d))/g,' '):i0)+(d0?','+d0:'')};
  for(let v=0;v<=top+1e-9;v+=st){const y=140-100*v/top;b+=T(40,y+4,fm(v),'end')+Ln(42,y,45,y)}
  items.forEach(([k,v],i)=>{const x=60+i*sp+(sp-bw)/2-8,h=100*v/top;b+=`<rect x="${x}" y="${140-h}" width="${bw}" height="${h}" fill="#64b5f6" stroke="#1565c0"/>`+T(x+bw/2,158,k)+T(x+bw/2,136-h,fm(v))});
  const dx=Math.max(0,fm(top).length*7.2-30);return svg(Math.round(W+dx),H,`<g transform="translate(${dx.toFixed(1)},0)">${b}</g>`)}
 function bieudoTranh(spec){const items=String(spec).split(',').map(s=>s.split('=')).filter(x=>x.length===2).map(([k,v])=>[k.trim(),+v]);if(!items.length)return '';
  const mx=Math.max(...items.map(x=>x[1]),1),lw=Math.max(...items.map(x=>x[0].length))*8+16,W=lw+30+mx*26,H=20+items.length*36;let b='';
  items.forEach(([k,v],i)=>{const y=30+i*36;b+=T(lw,y+5,k,'end');for(let j=0;j<v;j++)b+=OBJ.sao(lw+28+j*26,y)});
  return svg(W,H,b)}
 function bang(spec){const rows=String(spec).split('|').map(r=>r.split(';'));const nc=Math.max(...rows.map(r=>r.length));const cws=[];for(let j=0;j<nc;j++){let mx=4;rows.forEach(r=>{mx=Math.max(mx,String(r[j]||'').length)});cws.push(Math.max(60,Math.min(260,mx*7.5+18)))}const xs=[0];cws.forEach(w=>xs.push(xs[xs.length-1]+w));
  /* v15.9.119: ô dài tự xuống dòng (trước đây chữ tràn sang ô bên) */
  const LN=rows.map(r=>{const o=[];for(let j=0;j<nc;j++){const c=String(r[j]||'');const n=Math.max(4,Math.floor((cws[j]-12)/7));o.push(c.length*7.5+18>cws[j]?wrap(c,n):[c])}return o});const rh=LN.map(o=>Math.max(28,Math.max(...o.map(l=>l.length))*16+12));const ys=[0];rh.forEach(h=>ys.push(ys[ys.length-1]+h));const W=xs[nc]+2,H=ys[rows.length]+2;let b='';
  rows.forEach((r,i)=>{for(let j=0;j<nc;j++){b+=`<rect x="${1+xs[j]}" y="${1+ys[i]}" width="${cws[j]}" height="${rh[i]}" fill="${i===0?'#e3f2fd':'#fff'}" stroke="#000"/>`+LN[i][j].map((l,k)=>T(1+xs[j]+cws[j]/2,1+ys[i]+rh[i]/2+5+(k-(LN[i][j].length-1)/2)*16,l,'middle',i===0?'font-weight="700"':'')).join('')}});
  return svg(W,H,b)}
 function truc(a,b,marks){a=+a;b=+b;const n=Math.max(1,b-a),sp=Math.max(36,String(b).length*9+10),W=40+n*sp;let s=Ln(20,40,W-10,40)+`<polygon points="${W-10},40 ${W-18},35 ${W-18},45" fill="#000"/>`;
  for(let i=0;i<=n;i++){const x=20+i*sp;s+=Ln(x,35,x,45)+T(x,62,String(a+i))}
  (marks?String(marks).split(','):[]).forEach(m=>{const v=+m;if(v>=a&&v<=b)s+=`<circle cx="${20+(v-a)*sp}" cy="40" r="5" fill="#e53935"/>`});
  return svg(W,75,s)}
 function thuoc(cm){cm=+cm;const W=40+10*32;let s=`<rect x="20" y="40" width="${10*32}" height="40" fill="#fff8e1" stroke="#000"/>`;
  for(let i=0;i<=100;i++){const x=20+i*3.2,h=i%10===0?16:i%5===0?10:5;s+=`<line x1="${x}" y1="40" x2="${x}" y2="${40+h}" stroke="#000" stroke-width="1"/>`;if(i%10===0)s+=T(x,74,String(i/10))}
  s+=`<line x1="20" y1="24" x2="${20+cm*32}" y2="24" stroke="#1565c0" stroke-width="4"/><line x1="20" y1="16" x2="20" y2="32" stroke="#1565c0" stroke-width="2"/><line x1="${20+cm*32}" y1="16" x2="${20+cm*32}" y2="32" stroke="#1565c0" stroke-width="2"/>`;
  return svg(W,90,s)}
 function toado(spec){const pts=[...String(spec).matchAll(/([A-Z])\((-?\d+),(-?\d+)\)/g)].map(m=>[m[1],+m[2],+m[3]]);const R=Math.min(10,Math.max(5,...pts.map(p=>Math.max(Math.abs(p[1]),Math.abs(p[2]))))),u=Math.round(110/R),cx=140,cy=140;let s='';   /* tự mở rộng trục khi điểm vượt ±5 (tối đa ±10) */
  for(let i=-R;i<=R;i++){s+=`<line x1="${cx+i*u}" y1="${cy-R*u}" x2="${cx+i*u}" y2="${cy+R*u}" stroke="#eee"/><line x1="${cx-R*u}" y1="${cy+i*u}" x2="${cx+R*u}" y2="${cy+i*u}" stroke="#eee"/>`;if(i&&i!==R)s+=T(cx+i*u,cy+14,String(i),'middle','font-size="10"')+T(cx-6,cy-i*u+4,String(i),'end','font-size="10"')}
  s+=Ln(cx-R*u,cy,cx+R*u+8,cy)+Ln(cx,cy+R*u,cx,cy-R*u-8)+`<polygon points="${cx+R*u+8},${cy} ${cx+R*u},${cy-4} ${cx+R*u},${cy+4}"/><polygon points="${cx},${cy-R*u-8} ${cx-4},${cy-R*u} ${cx+4},${cy-R*u}"/>`+T(cx+R*u+4,cy+16,'x')+T(cx+12,cy-R*u-2,'y')+T(cx-6,cy+14,'O','end');
  pts.forEach(([n,x,y])=>{s+=`<circle cx="${cx+x*u}" cy="${cy-y*u}" r="4" fill="#e53935"/>`+T(cx+x*u+8,cy-y*u-6,n,'start','font-weight="700"')});
  return svg(280,280,s)}
 function dothi(a,b){a=+a;b=+b;const R=5,u=22,cx=140,cy=140;let s=toado('').replace(/<\/svg>$/,'');const pts=[];for(let x=-R;x<=R;x+=0.5){const y=a*x+b;if(y>=-R&&y<=R)pts.push((cx+x*u)+','+(cy-y*u))}
  s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="#1565c0" stroke-width="2.5"/>`+T(cx+R*u-60,cy-R*u+14,`y = ${a===1?'':a===-1?'-':a}x${b?(b>0?' + '+b:' – '+(-b)):''}`,'start','fill="#1565c0" font-weight="700"');
  return s+'</svg>'}
 function songsong(){return svg(240,120,Ln(20,40,220,40)+Ln(20,85,220,85)+T(228,44,'a','start')+T(228,89,'b','start')+`<path d="M110 32 l8 8 l-8 8 M110 77 l8 8 l-8 8" fill="none" stroke="#000" stroke-width="2"/>`)}
 function vuonggoc(){return svg(220,140,Ln(20,110,200,110)+Ln(110,20,110,110)+`<path d="M110 94 h16 v16" fill="none" stroke="#000" stroke-width="2"/>`+T(206,114,'a','start')+T(114,18,'b','start'))}
 function phuonghuong(){return svg(240,210,`<circle cx="120" cy="105" r="78" fill="#f5f5f5" stroke="#000" stroke-width="2"/><polygon points="120,37 130,105 120,100 110,105" fill="#e53935"/><polygon points="120,173 130,105 120,110 110,105" fill="#999"/><polygon points="52,105 120,95 115,105 120,115" fill="#999"/><polygon points="188,105 120,95 125,105 120,115" fill="#999"/>`+T(120,20,'Bắc')+T(120,202,'Nam')+T(36,109,'Tây','end')+T(204,109,'Đông','start'))}
 function nhietke(deg){deg=+deg;const base=152,y=base-deg*1.3;return svg(100,185,`<rect x="35" y="18" width="20" height="140" rx="10" fill="#fff" stroke="#000" stroke-width="2"/><rect x="41" y="${y}" width="8" height="${base-y}" fill="#e53935"/><circle cx="45" cy="160" r="12" fill="#e53935"/>`+[0,20,40,60,80,100].map(v=>`<line x1="55" y1="${base-v*1.3}" x2="62" y2="${base-v*1.3}" stroke="#000"/>`+T(66,base+4-v*1.3,String(v)+'°C','start','font-size="10"')).join(''))}
 /* ---- v15.9.119: hình mới ---- */
 /* gói chữ dài thành nhiều dòng */
 const wrap=(s,n)=>{const w=String(s).split(/\s+/);const L=[];let c='';for(const x of w){if((c+' '+x).trim().length>n&&c){L.push(c);c=x}else c=(c+' '+x).trim()}if(c)L.push(c);return L.length?L:['']};
 const TL=(x,y,lines,ex='')=>lines.map((l,i)=>T(x,y+(i-(lines.length-1)/2)*15+4,l,'middle',ex)).join('');
 const MUI=`<defs><marker id="mt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#333"/></marker></defs>`;
 const AR=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#333" stroke-width="2" marker-end="url(#mt)"/>`;
 /* chuoi:<bước>><bước>>…  — sơ đồ các bước nối bằng mũi tên (3 ô mỗi hàng, ô "?" để HS điền) */
 function chuoi(spec){const st=String(spec).split('>').map(s=>s.trim()).filter(Boolean).slice(0,10);const per=3,bw=150,bh=56,gx=40,gy=34;const rows=Math.ceil(st.length/per);const W=per*bw+(per-1)*gx+20,H=rows*bh+(rows-1)*gy+20;let b=MUI;
  const pos=i=>{const r=Math.floor(i/per),c=i%per;return[10+c*(bw+gx),10+r*(bh+gy)]};
  st.forEach((s,i)=>{const[x,y]=pos(i);const q=s==='?';b+=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="8" fill="${q?'#fff8e1':'#e8f4f0'}" stroke="${q?'#f9a825':'#1f6f5c'}" stroke-width="2" ${q?'stroke-dasharray="6 4"':''}/>`+TL(x+bw/2,y+bh/2,q?['?']:wrap(s,20),q?'font-size="22" font-weight="bold"':'');
   if(i<st.length-1){const[x2,y2]=pos(i+1);if(y2===y)b+=AR(x+bw,y+bh/2,x2,y2+bh/2);else b+=`<path d="M${x+bw/2} ${y+bh} V${y+bh+gy/2} H${x2+bw/2}" fill="none" stroke="#333" stroke-width="2"/>`+AR(x2+bw/2,y+bh+gy/2,x2+bw/2,y2)}});
  return svg(W,H,b)}
 /* sodokhoi:<khối>|<khối>…  khối = B:chữ (bắt đầu/kết thúc) | N:chữ (nhập/xuất) | X:chữ (xử lí) | D:chữ:<chỉ số khi Đúng> (Sai đi xuống) ; thêm :><chỉ số> sau khối X/N để quay lại khối đó */
 function sodokhoi(spec){const K=String(spec).split('|').slice(0,12).map(s=>{const p=s.split(':');return{t:p[0],c:p[1]||'',d:p.slice(2).find(x=>/^\d+$/.test(x)),l:(p.slice(2).find(x=>/^>\d+$/.test(x))||'').slice(1)}});
  const cx=170,bw=200,bh=44,gap=30,W=460;const Y=i=>20+i*(bh+gap);const H=Y(K.length)+10;let b=MUI;let side=0,ls=0;
  K.forEach((k,i)=>{const y=Y(i),lines=wrap(k.c,26);
   if(k.t==='B')b+=`<ellipse cx="${cx}" cy="${y+bh/2}" rx="${bw/2-10}" ry="${bh/2}" fill="#e3f2fd" stroke="#1565c0" stroke-width="2"/>`;
   else if(k.t==='N')b+=`<polygon points="${cx-bw/2+14},${y} ${cx+bw/2+6},${y} ${cx+bw/2-14},${y+bh} ${cx-bw/2-6},${y+bh}" fill="#f3e5f5" stroke="#6a1b9a" stroke-width="2"/>`;
   else if(k.t==='D')b+=`<polygon points="${cx},${y-6} ${cx+bw/2+10},${y+bh/2} ${cx},${y+bh+6} ${cx-bw/2-10},${y+bh/2}" fill="#fff8e1" stroke="#f9a825" stroke-width="2"/>`;
   else b+=`<rect x="${cx-bw/2}" y="${y}" width="${bw}" height="${bh}" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/>`;
   b+=TL(cx,y+bh/2,lines,'font-size="12"');
   const last=i===K.length-1,stop=k.t==='B'&&i>0;
   if(!last&&!stop&&!k.l)b+=AR(cx,y+bh+(k.t==='D'?6:0),cx,Y(i+1)-(K[i+1].t==='D'?6:0))+(k.t==='D'?T(cx+16,y+bh+20,'Sai','start','font-size="12" fill="#c62828"'):'');
   if(k.t==='D'&&k.d!=null&&K[+k.d]){side++;const xr=cx+bw/2+10+side*28,ty=Y(+k.d)+bh/2;b+=`<path d="M${cx+bw/2+10} ${y+bh/2} H${xr} V${ty}" fill="none" stroke="#333" stroke-width="2"/>`+AR(xr,ty,cx+bw/2+2,ty)+T(cx+bw/2+16,y+bh/2-6,'Đúng','start','font-size="12" fill="#2e7d32"')}
   if(k.l&&K[+k.l]){ls++;const xl=cx-bw/2-10-ls*22,ty=Y(+k.l)+bh/2;b+=`<path d="M${cx-bw/2} ${y+bh/2} H${xl} V${ty}" fill="none" stroke="#333" stroke-width="2"/>`+AR(xl,ty,cx-bw/2-12,ty)}});
  return svg(W,H,b)}
 /* tugiac:<hcn|vuong|hbh|thoi|thang>:<A>:<B>:<C>:<D>  tứ giác có nhãn đỉnh (A trên trái, theo chiều kim đồng hồ) */
 function tugiac(loai,A,B,C,D){const P={hcn:[[40,30],[240,30],[240,140],[40,140]],vuong:[[60,20],[180,20],[180,140],[60,140]],hbh:[[80,30],[260,30],[220,140],[40,140]],thoi:[[150,15],[250,85],[150,155],[50,85]],thang:[[90,30],[210,30],[260,140],[40,140]]}[loai]||[[40,30],[240,30],[240,140],[40,140]];
  const L=[A,B,C,D].map(x=>String(x||'').slice(0,3));const cxm=P.reduce((s,p)=>s+p[0],0)/4,cym=P.reduce((s,p)=>s+p[1],0)/4;
  let b=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#000" stroke-width="1.6"/>`;
  P.forEach((p,i)=>{const dx=p[0]-cxm,dy=p[1]-cym,n=Math.hypot(dx,dy)||1;b+=T(p[0]+dx/n*16,p[1]+dy/n*16+5,L[i],'middle','')});
  if(loai==='hcn'||loai==='vuong')P.forEach((p,i)=>{const q=P[(i+1)%4],r=P[(i+3)%4];const u=[(q[0]-p[0])/Math.hypot(q[0]-p[0],q[1]-p[1])*10,(q[1]-p[1])/Math.hypot(q[0]-p[0],q[1]-p[1])*10],v=[(r[0]-p[0])/Math.hypot(r[0]-p[0],r[1]-p[1])*10,(r[1]-p[1])/Math.hypot(r[0]-p[0],r[1]-p[1])*10];b+=`<path d="M${p[0]+u[0]} ${p[1]+u[1]} L${p[0]+u[0]+v[0]} ${p[1]+u[1]+v[1]} L${p[0]+v[0]} ${p[1]+v[1]}" fill="none" stroke="#000" stroke-width="1.5"/>`});
  return svg(300,175,b)}
 /* v15.9.123: hình VẬT (hinhvat.js, nạp riêng) + các bộ sinh mới (cấu tạo tiếng, trục thời gian, khối lệnh, sơ đồ đoạn thẳng, vòng đời, mạch điện…) */
 const VATB=new Proxy({},{has:(t,k)=>!!(window.TLGV_VAT&&own(window.TLGV_VAT,k)),get:(t,k)=>(window.TLGV_VAT||{})[k]});
 const VAT=(id,x,y,s)=>{const b=(window.TLGV_VAT&&own(window.TLGV_VAT,id))?window.TLGV_VAT[id]:'';if(!b)return '';const k=(s||80)/100;return `<g transform="translate(${(x-50*k).toFixed(1)} ${(y-50*k).toFixed(1)}) scale(${k.toFixed(3)})">${b}</g>`};
 const coVat=id=>!!(window.TLGV_VAT&&own(window.TLGV_VAT,id));
 const wrapN=(s,n)=>wrap(s,n);

 /* ---- bộ sinh: tv ---- */
 /* ===== gen/tv.js — bộ sinh hình môn Tiếng Việt (lớp 1–3) =====
   Cú pháp cuối cùng:
   1) motieng:<tiếng>:<âm đầu>:<vần>[:<thanh>]
        Mô hình cấu tạo tiếng lớp 1: ô tiếng ở trên; dưới là ô âm đầu | ô vần; dấu thanh vẽ trên ô vần
        (huyền, sắc, hỏi, ngã) hoặc dưới ô vần (nặng); thanh ngang không có dấu.
        <thanh> = ngang|huyen|huyền|sac|sắc|hoi|hỏi|nga|ngã|nang|nặng|?  — bỏ trống thì tự nhận từ chữ <tiếng>.
        Bất kì ô nào là '?' → ô trống viền đứt tô vàng (HS điền). Âm đầu rỗng (vd tiếng 'an') → ô âm đầu để trống trắng.
        vd  @img:motieng:bà:b:a:huyền   @img:motieng:an::an   @img:motieng:mẹ:m:?:nặng   @img:motieng:?:c:a:?
   2) thechu:<thẻ1>|<thẻ2>|...[:so]
        Dãy thẻ chữ/từ rời bo góc (tối đa 16 thẻ, tự xuống hàng); ':so' ở cuối → đánh số nhỏ 1,2,3… trên mỗi thẻ.
        Thẻ '?' → thẻ trống tô vàng. vd  @img:thechu:mẹ|em|yêu|?:so
   3) maucau:<nhãn hỏi>=<nội dung>|<nhãn hỏi>=<nội dung>|...
        Sơ đồ mẫu câu: các khối màu nối nhau, nhãn câu hỏi (Ai?, Làm gì?, Là gì?, Thế nào?…) ở phía trên.
        Nội dung '?' → khối trống tô vàng; phần tử không có '=' → khối không nhãn (vd dấu câu).
        vd  @img:maucau:Ai?=Bạn Lan|Làm gì?=?
   4) hoithoai:<Tên>=<lời>|<Tên>=<lời>|...
        Hội thoại 2–3 nhân vật (tối đa 4 lượt lời): mặt cười hình tròn + tên, mỗi lượt một bóng lời nói,
        xen kẽ trái/phải theo nhân vật. Lời '?' → bóng trống tô vàng. vd  @img:hoithoai:Lan=Chào bạn!|Minh=?
   ============================================================ */
 const tv_tw=(s,fs,bold)=>{let w=0;for(const ch of String(s).normalize('NFC')){const c=ch.normalize('NFD')[0];if(/[mwMW]/.test(c))w+=0.86;else if(/[A-Z]/.test(c))w+=0.70;else if(/[ijlĩ.,;:!'|]/.test(c)||c==='ı')w+=0.30;else if(/[ftr ]/.test(c))w+=0.36;else if(/[0-9]/.test(c))w+=0.56;else if(c==='?')w+=0.56;else w+=0.57}return w*fs*(bold?1.08:1)};
 const tv_Q=s=>String(s).trim()==='?';
 const tv_wrapW=(s,maxW,fs,bold)=>{const ws=String(s).split(/\s+/).filter(Boolean);const L=[];let c='';for(const x of ws){const t=(c+' '+x).trim();if(c&&tv_tw(t,fs,bold)>maxW){L.push(c);c=x}else c=t}if(c)L.push(c);return L.length?L:['']};
 const tv_box=(x,y,w,h,fill,stroke,q,rx)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx==null?8:rx}" fill="${q?'#fff8e1':fill}" stroke="${q?'#f9a825':stroke}" stroke-width="2"${q?' stroke-dasharray="6 4"':''}/>`;
 const tv_qmark=(x,y,fs)=>T(x,y,'?','middle',`font-size="${fs}" font-weight="bold" fill="#f57f17"`);

 /* ---------- 1) mô hình tiếng ---------- */
 const tv_THANH={ngang:'ngang',huyen:'huyền','huyền':'huyền',sac:'sắc','sắc':'sắc',hoi:'hỏi','hỏi':'hỏi',nga:'ngã','ngã':'ngã',nang:'nặng','nặng':'nặng','?':'?'};
 const tv_thanhTu=s=>{const d=String(s).normalize('NFD');if(/̀/.test(d))return 'huyền';if(/́/.test(d))return 'sắc';if(/̉/.test(d))return 'hỏi';if(/̃/.test(d))return 'ngã';if(/̣/.test(d))return 'nặng';return 'ngang'};
 const tv_dau=(th,cx,cy)=>{const S='stroke="#c62828" stroke-width="3.5" stroke-linecap="round" fill="none"';
  if(th==='sắc')return `<line x1="${cx-6}" y1="${cy+7}" x2="${cx+6}" y2="${cy-7}" ${S}/>`;
  if(th==='huyền')return `<line x1="${cx-6}" y1="${cy-7}" x2="${cx+6}" y2="${cy+7}" ${S}/>`;
  if(th==='hỏi')return `<path d="M${cx-6} ${cy-5} Q${cx-4} ${cy-11} ${cx+1} ${cy-10} Q${cx+7} ${cy-8} ${cx+4} ${cy-2} Q${cx+1} ${cy+1} ${cx} ${cy+3} L${cx} ${cy+8}" ${S}/>`;
  if(th==='ngã')return `<path d="M${cx-10} ${cy+3} Q${cx-6} ${cy-6} ${cx-1} ${cy} Q${cx+4} ${cy+6} ${cx+10} ${cy-3}" ${S}/>`;
  if(th==='nặng')return `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#c62828"/>`;
  return ''};
 function tv_motieng(p){if(!Array.isArray(p)||p.length<3)return '';const ti=String(p[0]).trim(),ad=String(p[1]).trim(),va=String(p[2]).trim();
  if(!ti||!va||ti.length>12||ad.length>5||va.length>8)return '';
  let th=p.length>3&&String(p[3]).trim()!==''?tv_THANH[String(p[3]).trim().toLowerCase()]:(tv_Q(ti)?'ngang':tv_thanhTu(ti));if(!th)return '';
  const fs=28,cw=Math.max(86,tv_tw(ad,fs,1)+30,tv_tw(va,fs,1)+30),tw=2*cw,W=tw+120,x0=30;
  const yT=14,hT=58,yA=yT+hT+44,hA=58,H=yA+hA+52;let b='';
  /* ô tiếng */
  b+=tv_box(x0,yT,tw,hT,'#e3f2fd','#1565c0',tv_Q(ti),10)+(tv_Q(ti)?tv_qmark(x0+tw/2,yT+hT/2+10,fs):T(x0+tw/2,yT+hT/2+10,ti,'middle',`font-size="${fs}" font-weight="bold" fill="#0d47a1"`));
  /* nhánh nối */
  b+=Ln(x0+tw/2,yT+hT,x0+tw/2,yT+hT+12,'stroke="#607d8b"')+Ln(x0+cw/2,yT+hT+12,x0+cw*1.5,yT+hT+12,'stroke="#607d8b"')+Ln(x0+cw/2,yT+hT+12,x0+cw/2,yA,'stroke="#607d8b"')+Ln(x0+cw*1.5,yT+hT+12,x0+cw*1.5,yA,'stroke="#607d8b"');
  /* ô âm đầu (rỗng → trắng) */
  b+=tv_box(x0,yA,cw,hA,ad===''?'#fff':'#e8f5e9','#2e7d32',tv_Q(ad),0)+(tv_Q(ad)?tv_qmark(x0+cw/2,yA+hA/2+10,fs):T(x0+cw/2,yA+hA/2+10,ad,'middle',`font-size="${fs}" font-weight="bold" fill="#1b5e20"`));
  /* ô vần */
  b+=tv_box(x0+cw,yA,cw,hA,'#fce4ec','#ad1457',tv_Q(va),0)+(tv_Q(va)?tv_qmark(x0+cw*1.5,yA+hA/2+10,fs):T(x0+cw*1.5,yA+hA/2+10,va,'middle',`font-size="${fs}" font-weight="bold" fill="#880e4f"`));
  /* dấu thanh: trên ô vần (huyền, sắc, hỏi, ngã), dưới ô vần (nặng) */
  const vx=x0+cw*1.5;
  if(th==='?')b+=tv_box(vx+12,yA-30,26,26,'#fff','#f9a825',true,5)+tv_qmark(vx+25,yA-10,17);
  else if(th==='nặng')b+=tv_dau(th,vx,yA+hA+10);
  else if(th!=='ngang')b+=tv_dau(th,vx+24,yA-16);
  /* nhãn */
  const lb=`font-size="13" fill="#455a64"`,ly=H-12;
  b+=T(x0+cw/2,ly,'âm đầu','middle',lb)+T(vx,ly,'vần','middle',lb);
  b+=T(x0+tw+8,th==='nặng'?yA+hA+14:yA-16,'thanh '+th,'start',`font-size="13" fill="#c62828"`);
  return svg(W,H,b)}

 /* ---------- 2) thẻ chữ ---------- */
 function tv_thechu(p){if(!Array.isArray(p))return '';let s=p.join(':'),so=false;if(/:so\s*$/.test(s)){so=true;s=s.replace(/:so\s*$/,'')}
  const C=s.split('|').map(x=>x.trim()).filter(x=>x!=='').slice(0,16);if(!C.length)return '';
  const fs=22,h=50,gap=14,maxW=600,pal=[['#e3f2fd','#1565c0'],['#e8f5e9','#2e7d32'],['#fce4ec','#ad1457'],['#f3e5f5','#6a1b9a'],['#fff3e0','#e65100'],['#e0f7fa','#00838f']];
  const items=C.map(t=>{const lines=tv_Q(t)?['?']:tv_wrapW(t,240,fs,1);const w=Math.max(56,Math.max(...lines.map(l=>tv_tw(l,fs,1)))+30);return{t,lines,w:Math.min(w,maxW)}});
  const top=so?14:6;let x=10,y=top,rowH=0,rowsArr=[[]];const L=[];
  for(const it of items){const hh=Math.max(h,it.lines.length*26+20);if(x+it.w>maxW+10&&x>10){x=10;y+=rowH+gap+(so?8:0);rowH=0}it.x=x;it.y=y;it.h=hh;rowH=Math.max(rowH,hh);x+=it.w+gap;L.push(it)}
  let Wd=Math.max(...L.map(i=>i.x+i.w))+10;const Hd=y+rowH+10;let b='';
  L.forEach((it,i)=>{const q=tv_Q(it.t),c=pal[i%pal.length];b+=tv_box(it.x,it.y,it.w,it.h,c[0],c[1],q,12);
   if(q)b+=tv_qmark(it.x+it.w/2,it.y+it.h/2+9,26);else it.lines.forEach((l,k)=>{b+=T(it.x+it.w/2,it.y+it.h/2+8+(k-(it.lines.length-1)/2)*26,l,'middle',`font-size="${fs}" font-weight="bold" fill="#212121"`)});
   if(so)b+=`<circle cx="${it.x+10}" cy="${it.y}" r="10" fill="${c[1]}"/>`+T(it.x+10,it.y+4,String(i+1),'middle','font-size="12" font-weight="bold" fill="#fff"')});
  return svg(Math.ceil(Wd),Math.ceil(Hd),b)}

 /* ---------- 3) mẫu câu ---------- */
 function tv_maucau(p){if(!Array.isArray(p))return '';const s=p.join(':');
  const K=s.split('|').map(x=>x.trim()).filter(Boolean).slice(0,6).map(x=>{const i=x.indexOf('=');return i<0?{n:'',c:x}:{n:x.slice(0,i).trim(),c:x.slice(i+1).trim()}}).filter(k=>k.c!==''||k.n!=='');
  if(!K.length)return '';K.forEach(k=>{if(k.c==='')k.c='?'});
  const fs=18,pal=[['#bbdefb','#1565c0'],['#c8e6c9','#2e7d32'],['#ffe0b2','#e65100'],['#e1bee7','#6a1b9a'],['#b2ebf2','#00838f'],['#f8bbd0','#ad1457']];
  const maxW=600;K.forEach(k=>{const short=k.n===''&&k.c.length<=2&&!tv_Q(k.c);k.short=short;k.lines=tv_Q(k.c)?['?']:tv_wrapW(k.c,200,fs,1);
   k.w=short?34:Math.max(90,tv_tw(k.n,14,1)+20,Math.max(...k.lines.map(l=>tv_tw(l,fs,1)))+28)});
  const lh=24,bh=Math.max(50,Math.max(...K.map(k=>k.lines.length))*lh+22),rowH=bh+36;let x=10,y=30;
  K.forEach(k=>{if(x+k.w>maxW+10&&x>10){x=10;y+=rowH}k.x=x;k.y=y;x+=k.w+(k.short?4:10)});
  const W=Math.ceil(Math.max(...K.map(k=>k.x+k.w))+10),Hd=y+bh+12;let b='',ci=0;
  K.forEach(k=>{const q=tv_Q(k.c);if(k.short){b+=T(k.x+k.w/2,k.y+bh/2+9,k.c,'middle',`font-size="26" font-weight="bold" fill="#212121"`);return}
   const c=pal[ci++%pal.length];b+=tv_box(k.x,k.y,k.w,bh,c[0],c[1],q,8);
   if(k.n)b+=`<rect x="${(k.x+8).toFixed(1)}" y="${k.y-26}" width="${(k.w-16).toFixed(1)}" height="22" rx="11" fill="#fff" stroke="${c[1]}" stroke-width="1.5"/>`+T(k.x+k.w/2,k.y-10,k.n,'middle',`font-size="14" font-weight="bold" fill="${c[1]}"`);
   if(q)b+=tv_qmark(k.x+k.w/2,k.y+bh/2+9,26);else k.lines.forEach((l,i)=>{b+=T(k.x+k.w/2,k.y+bh/2+7+(i-(k.lines.length-1)/2)*lh,l,'middle',`font-size="${fs}" font-weight="bold" fill="#212121"`)})});
  return svg(W,Hd,b)}

 /* ---------- 4) hội thoại ---------- */
 function tv_hoithoai(p){if(!Array.isArray(p))return '';const s=p.join(':');
  const K=s.split('|').map(x=>x.trim()).filter(Boolean).slice(0,4).map(x=>{const i=x.indexOf('=');return i<0?null:{n:x.slice(0,i).trim(),c:x.slice(i+1).trim()||'?'}}).filter(k=>k&&k.n);
  if(!K.length)return '';const names=[];K.forEach(k=>{if(names.indexOf(k.n)<0)names.push(k.n)});if(names.length>3)return '';
  const FC=[['#ffe082','#f57f17'],['#90caf9','#1565c0'],['#a5d6a7','#2e7d32']];
  const W=560,fr=26,fs=16,lh=21,bwMax=360;let y=12,b='';
  K.forEach((k,i)=>{const ni=names.indexOf(k.n),left=names.length===1?true:(ni%2===0);const q=tv_Q(k.c);
   const lines=q?['?']:tv_wrapW(k.c,bwMax-28,fs,0).slice(0,5);const bw=q?120:Math.max(80,Math.max(...lines.map(l=>tv_tw(l,fs,0)))+30);const bh=Math.max(46,lines.length*lh+22);
   const nmLines=tv_wrapW(k.n,84,13,1).slice(0,2);const rowH=Math.max(bh,2*fr+12+nmLines.length*15)+14;
   const fx=left?44:W-44,fy=y+fr+2;const f=FC[ni%3];
   /* mặt cười */
   b+=`<circle cx="${fx}" cy="${fy}" r="${fr}" fill="${f[0]}" stroke="${f[1]}" stroke-width="2"/><circle cx="${fx-9}" cy="${fy-6}" r="3" fill="#333"/><circle cx="${fx+9}" cy="${fy-6}" r="3" fill="#333"/><path d="M${fx-11} ${fy+6} Q${fx} ${fy+17} ${fx+11} ${fy+6}" stroke="#333" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="${fx-15}" cy="${fy+5}" r="3.5" fill="#ef9a9a" opacity="0.8"/><circle cx="${fx+15}" cy="${fy+5}" r="3.5" fill="#ef9a9a" opacity="0.8"/>`;
   nmLines.forEach((l,j)=>{b+=T(fx,fy+fr+16+j*15,l,'middle','font-size="13" font-weight="bold" fill="#37474f"')});
   /* bóng lời */
   const bx=left?fx+fr+22:fx-fr-22-bw,by=y;const st=q?'#f9a825':f[1],fl=q?'#fff8e1':'#fff';
   const ty=Math.min(by+bh-10,fy);const tail=left?`${bx+1},${ty-8} ${bx-14},${ty+2} ${bx+1},${ty+6}`:`${bx+bw-1},${ty-8} ${bx+bw+14},${ty+2} ${bx+bw-1},${ty+6}`;
   b+=`<rect x="${bx.toFixed(1)}" y="${by}" width="${bw.toFixed(1)}" height="${bh}" rx="14" fill="${fl}" stroke="${st}" stroke-width="2"${q?' stroke-dasharray="6 4"':''}/>`;
   b+=`<polygon points="${tail}" fill="${fl}" stroke="${st}" stroke-width="2" stroke-linejoin="round"/>`+`<line x1="${left?bx+1:bx+bw-1}" y1="${ty-6}" x2="${left?bx+1:bx+bw-1}" y2="${ty+4}" stroke="${fl}" stroke-width="3"/>`;
   if(q)b+=tv_qmark(bx+bw/2,by+bh/2+9,26);else lines.forEach((l,j)=>{b+=T(bx+bw/2,by+bh/2+6+(j-(lines.length-1)/2)*lh,l,'middle',`font-size="${fs}" fill="#212121"`)});
   y+=rowH});
  return svg(W,Math.ceil(y),b)}
 // DANG_KY: motieng:p=>tv_motieng(p)
 // DANG_KY: thechu:p=>tv_thechu(p)
 // DANG_KY: maucau:p=>tv_maucau(p)
 // DANG_KY: hoithoai:p=>tv_hoithoai(p)


 /* ---- bộ sinh: ls ---- */
 /* ==================== BỘ SINH LỊCH SỬ – ĐỊA LÍ (gen/ls.js) ====================
   Cú pháp cuối cùng (tham số có thể chứa ':' trong nhãn sẽ được nối lại rồi tách theo luật riêng):

   1) trucnam  – trục thời gian ngang, mốc theo tỉ lệ, nhãn xen kẽ trên/dưới
      @img:trucnam:<năm>=<nhãn>,<năm>=<nhãn>,...[:khoang[=i-j]]
        <năm>  : 1945 | -938 | 938 TCN | 938TCN | 179 SCN | TK XV | thế kỉ X | TK III TCN | ?
                 (thế kỉ đặt ở giữa thế kỉ: TK XV ≈ 1450; mốc năm '?' đặt giữa hai mốc kề nó theo thứ tự viết)
        <nhãn> : chữ ngắn; '?' → ô trống để HS điền.  Tối đa 10 mốc.
        :khoang       → vẽ ngoặc "? năm" giữa mốc đầu và mốc cuối
        :khoang=2-3   → ngoặc "? năm" giữa mốc thứ 2 và thứ 3 (đếm từ 1 theo thứ tự viết)
   2) bdduong  – biểu đồ đường gấp khúc có chấm và giá trị
      @img:bdduong:<Nhãn=giá trị>,<Nhãn=giá trị>,...[:<đơn vị>]
        giá trị số thập phân dấu chấm (2.4), hiển thị dấu phẩy (2,4); giá trị '?' → ô "?" (không nối đường qua đó). 2–12 điểm.
   3) bdtron   – biểu đồ tròn có % và chú giải
      @img:bdtron:<Nhãn=%>,<Nhãn=%>,...
        % số thập phân dấu chấm; một mục '?' → lấy phần còn lại (100 − tổng các mục khác) và ghi "?". 1–8 mục.
   4) huong    – sơ đồ vị trí tương đối 8 hướng + hoa gió (không phải bản đồ)
      @img:huong:<Tâm>:<hướng>=<Tên>,<hướng>=<Tên>,...
        <hướng>: B N D T DB TB DN TN (nhận cả Đ, ĐB, ĐN, chữ thường, hoặc chữ đầy đủ: bac, nam, dong, tay,
                 dongbac, taybac, dongnam, taynam, "Đông Bắc"...). <Tâm>/<Tên> '?' → ô trống. Hai tên cùng hướng ghép một ô.
   ============================================================================== */
 const ls_W7=s=>String(s).length*7.2;
 const ls_num=s=>{s=String(s==null?'':s).trim();if(!/^[-+]?\d+(\.\d+)?$/.test(s))return NaN;return +s};
 const ls_fmt=v=>{if(!isFinite(v))return '?';let r=Math.round(v*100)/100;let s=String(Math.abs(r));let [a,b]=s.split('.');if(a.length>=4)a=a.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (r<0?'−':'')+a+(b?','+b:'')};
 const ls_cut=(s,n)=>{s=String(s);return s.length>n?s.slice(0,n-1)+'…':s};
 const ls_wrapN=(s,n,maxL)=>{let L=wrap(s,n).map(x=>x.length>n?ls_cut(x,n):x);if(L.length>maxL){L=L.slice(0,maxL);L[maxL-1]=ls_cut(L[maxL-1]+'…',n)}return L};
 const ls_q=(x,y,w,h,fs)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#fff8e1" stroke="#f9a825" stroke-width="2" stroke-dasharray="5 3"/>`+T(x+w/2,y+h/2+(fs||16)*0.36,'?','middle',`font-size="${fs||16}" font-weight="bold" fill="#e65100"`);
 const ls_ticks=(lo,hi)=>{if(!(hi>lo)){hi=lo+1}const raw=(hi-lo)/5,p=Math.pow(10,Math.floor(Math.log10(raw))),f=raw/p,st=(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p;const a=Math.floor(lo/st+1e-9)*st,b=Math.ceil(hi/st-1e-9)*st;const t=[];for(let v=a;v<=b+st*1e-6;v+=st)t.push(Math.round(v*1e6)/1e6);return t};
 /* ---------- trucnam ---------- */
 const ls_LAMA=s=>{s=String(s).toUpperCase();if(!/^[IVXLC]+$/.test(s))return NaN;const m={I:1,V:5,X:10,L:50,C:100};let r=0;for(let i=0;i<s.length;i++){const a=m[s[i]],b=m[s[i+1]]||0;r+=a<b?-a:a}return r};
 function ls_nam(s){s=String(s||'').trim().replace(/\s+/g,' ');if(s==='?')return{q:true,t:'?'};
  let m=s.match(/^(?:TK|THẾ KỈ|THẾ KỶ|THE KI|thế kỉ|thế kỷ|Thế kỉ|Thế kỷ|tk)\.?\s*([IVXLCivxlc]+|\d+)\s*(TCN|tcn|SCN|scn)?$/);
  if(m){const n=/^\d+$/.test(m[1])?+m[1]:ls_LAMA(m[1]);if(!(n>=1&&n<=30))return null;const tcn=/tcn/i.test(m[2]||'');const R=/^\d+$/.test(m[1])?m[1]:m[1].toUpperCase();return{v:tcn?-((n-1)*100+50):(n-1)*100+50,t:'TK '+R+(tcn?' TCN':'')}}
  m=s.match(/^([-−]?)(\d{1,5})\s*(TCN|tcn|SCN|scn|CN)?$/);if(!m)return null;let v=+m[2];if(m[1]||/tcn/i.test(m[3]||''))v=-v;if(v===0)return null;
  return{v,t:v<0?(-v)+' TCN':String(v)}}
 function ls_trucnam(p){const raw=p.join(':');let parts=raw.split(':'),kh=null;
  if(parts.length>1&&/^\s*khoang/i.test(parts[parts.length-1])){const k=parts.pop().trim();const mm=k.match(/=(\d+)\s*-\s*(\d+)/);kh=mm?[+mm[1]-1,+mm[2]-1]:'all'}
  const items=parts.join(':').split(',').map(s=>{const i=s.indexOf('=');if(i<0)return null;const y=ls_nam(s.slice(0,i));const l=s.slice(i+1).trim();return y?{y,l}:null}).filter(Boolean).slice(0,10);
  if(!items.length)return '';const kn=items.filter(o=>!o.y.q).map(o=>o.y.v);if(!kn.length&&items.length<2)return '';
  const W=620,x0=46,x1=W-46;let lo=kn.length?Math.min(...kn):0,hi=kn.length?Math.max(...kn):1;if(hi===lo){lo-=1;hi+=1}
  const X=v=>x0+(v-lo)/(hi-lo)*(x1-x0);
  items.forEach((o,i)=>{if(!o.y.q)o.x=X(o.y.v)});
  if(!kn.length)items.forEach((o,i)=>{o.x=x0+i*(x1-x0)/Math.max(1,items.length-1)});
  items.forEach((o,i)=>{if(o.x!=null)return;let a=i-1;while(a>=0&&items[a].y.q)a--;let b=i+1;while(b<items.length&&items[b].y.q)b++;
   const xa=a>=0?items[a].x:null,xb=b<items.length?X(items[b].y.v):null;
   if(xa!=null&&xb!=null)o.x=xa+(xb-xa)*(i-a)/(b-a);else if(xa!=null)o.x=Math.min(W-14,xa+50*(i-a));else o.x=Math.max(14,xb-50*(b-i))});
  const ord=items.map((o,i)=>i).sort((a,b)=>items[a].x-items[b].x||a-b);
  /* hộp nhãn */
  const nPer=Math.ceil(ord.length/2),avail=(W-12)/nPer-8,cn=Math.max(8,Math.min(17,Math.floor((avail-14)/7.2)));
  items.forEach(o=>{o.q=o.l==='?';o.L=o.q?[]:ls_wrapN(o.l,cn,3);const w=Math.max(ls_W7(o.y.t)+6,...o.L.map(ls_W7));o.w=Math.min(avail,Math.max(54,w+14));o.h=o.q?18+30:18+o.L.length*15+6});
  const sides=[[],[]];ord.forEach((i,k)=>sides[k%2].push(items[i]));
  sides.forEach(S=>{S.forEach(o=>{o.bx=o.x});for(let k=0;k<S.length;k++){const lw=k?S[k-1].bx+S[k-1].w/2+8:6;o2(S[k]);function o2(o){o.bx=Math.max(o.bx,lw+o.w/2)}}
   for(let k=S.length-1;k>=0;k--){const rw=k<S.length-1?S[k+1].bx-S[k+1].w/2-8:W-6;S[k].bx=Math.min(S[k].bx,rw-S[k].w/2)}
   for(let k=0;k<S.length;k++){const lw=k?S[k-1].bx+S[k-1].w/2+8:6;S[k].bx=Math.max(S[k].bx,lw+S[k].w/2)}});
  const hU=Math.max(0,...sides[0].map(o=>o.h)),hD=Math.max(0,...sides[1].map(o=>o.h)),gap=34;
  const kbr=kh&&items.length>=2;const ay=10+hU+gap,H=ay+gap+hD+10+(kbr?40:0);
  const col=['#1565c0','#c62828','#2e7d32','#6a1b9a','#ef6c00','#00838f','#ad1457','#4e342e','#283593','#558b2f'];
  let b=`<line x1="14" y1="${ay}" x2="${W-14}" y2="${ay}" stroke="#455a64" stroke-width="4" stroke-linecap="round"/><polygon points="${W-4},${ay} ${W-16},${ay-7} ${W-16},${ay+7}" fill="#455a64"/>`;
  if(lo<0&&hi>0){const xc=X(0);b+=`<line x1="${xc}" y1="${ay-7}" x2="${xc}" y2="${ay+7}" stroke="#90a4ae" stroke-width="2"/>`}
  let lab='';
  sides.forEach((S,si)=>S.forEach(o=>{const c=col[items.indexOf(o)%col.length];const by=si===0?ay-gap-o.h:ay+gap,ey=si===0?by+o.h:by;
   b+=`<line x1="${o.x}" y1="${ay}" x2="${o.bx}" y2="${ey}" stroke="${c}" stroke-width="1.5"/>`;
   lab+=`<rect x="${o.bx-o.w/2}" y="${by}" width="${o.w}" height="${o.h}" rx="6" fill="#fff" stroke="${c}" stroke-width="1.8"/>`;
   lab+=o.y.q?ls_q(o.bx-17,by+3,34,17,13):T(o.bx,by+15,o.y.t,'middle',`font-weight="bold" fill="${c}"`);
   if(o.q)lab+=ls_q(o.bx-16,by+21,32,24,17);else o.L.forEach((l,k)=>{lab+=T(o.bx,by+33+k*15,l,'middle','font-size="12.5"')})}));
  items.forEach((o,i)=>{b+=`<circle cx="${o.x}" cy="${ay}" r="6" fill="${o.y.q?'#fff8e1':col[i%col.length]}" stroke="${o.y.q?'#f9a825':'#fff'}" stroke-width="2"/>`});
  if(kbr){let [i,j]=kh==='all'?[0,items.length-1]:kh;if(items[i]&&items[j]&&i!==j){let xa=items[i].x,xb=items[j].x;if(xa>xb)[xa,xb]=[xb,xa];const yb=H-34;
   b+=`<path d="M${xa} ${yb-8} V${yb} H${xb} V${yb-8}" fill="none" stroke="#e65100" stroke-width="2"/>`;const mx=(xa+xb)/2;b+=`<rect x="${mx-34}" y="${yb+4}" width="68" height="22" rx="5" fill="#fff8e1" stroke="#f9a825" stroke-width="2" stroke-dasharray="5 3"/>`+T(mx,yb+20,'? năm','middle','font-weight="bold" fill="#e65100"');
   b+=`<line x1="${xa}" y1="${ay+8}" x2="${xa}" y2="${yb-8}" stroke="#ffb74d" stroke-dasharray="3 3"/><line x1="${xb}" y1="${ay+8}" x2="${xb}" y2="${yb-8}" stroke="#ffb74d" stroke-dasharray="3 3"/>`}}
  return svg(W,H,b+lab)}
 /* ---------- bdduong ---------- */
 function ls_bdduong(p){let parts=p.join(':').split(':'),dv='';if(parts.length>1&&parts[parts.length-1].indexOf('=')<0)dv=parts.pop().trim();
  const it=parts.join(':').split(',').map(s=>{const i=s.lastIndexOf('=');if(i<1)return null;const k=s.slice(0,i).trim(),vs=s.slice(i+1).trim();const q=vs==='?';const v=ls_num(vs);if(!k||(!q&&isNaN(v)))return null;return{k,v:q?null:v,q}}).filter(Boolean).slice(0,12);
  const vals=it.filter(o=>!o.q).map(o=>o.v);if(it.length<2||!vals.length)return '';
  let mn=Math.min(...vals),mx=Math.max(...vals);if(mn>=0&&(mn<=mx*0.9||mx===mn))mn=0;else if(mx===mn){mn-=1;mx+=1}else{const d=(mx-mn)*0.15;mn-=d;if(mn<0&&Math.min(...vals)>=0)mn=0}
  if(mx<=0)mx=mx===0&&mn===0?1:Math.max(0,mx);const tk=ls_ticks(mn,mx);const tlo=tk[0],thi=tk[tk.length-1];
  const yw=Math.max(...tk.map(v=>ls_W7(ls_fmt(v))))+14,xL=yw+8;const n=it.length;const maxK=Math.max(...it.map(o=>ls_W7(o.k)));
  const sp=Math.max(52,Math.min((640-xL-20)/n,Math.max(60,maxK+16)));const W=Math.round(xL+n*sp+16);const cn=Math.max(4,Math.floor((sp-8)/7.2));
  const LB=it.map(o=>ls_wrapN(o.k,cn,2));const nl=Math.max(...LB.map(l=>l.length));const top=dv?52:34,ph=170,bot=top+ph,H=bot+14+nl*15+6;
  const Y=v=>bot-(v-tlo)/(thi-tlo)*ph,Xc=i=>xL+sp*(i+0.5);
  let b='';if(dv)b+=T(8,18,'Đơn vị: '+ls_cut(dv,40),'start','font-size="12" fill="#37474f" font-style="italic"');
  tk.forEach(v=>{const y=Y(v);b+=`<line x1="${xL}" y1="${y}" x2="${W-10}" y2="${y}" stroke="${v===0?'#90a4ae':'#e0e0e0'}" stroke-width="1"/>`+T(xL-6,y+4,ls_fmt(v),'end','font-size="12" fill="#455a64"')});
  b+=Ln(xL,top-10,xL,bot,'stroke="#455a64" stroke-width="1.5"')+Ln(xL,bot,W-10,bot,'stroke="#455a64" stroke-width="1.5"');
  it.forEach((o,i)=>{b+=Ln(Xc(i),bot,Xc(i),bot+5,'stroke="#455a64" stroke-width="1.5"');LB[i].forEach((l,k)=>{b+=T(Xc(i),bot+19+k*15,l,'middle','font-size="12.5"')})});
  let seg=[],segs=[];it.forEach((o,i)=>{if(o.q){if(seg.length)segs.push(seg);seg=[]}else seg.push(Xc(i).toFixed(1)+','+Y(o.v).toFixed(1))});if(seg.length)segs.push(seg);
  segs.forEach(s=>{if(s.length>1)b+=`<polyline points="${s.join(' ')}" fill="none" stroke="#1e88e5" stroke-width="3" stroke-linejoin="round"/>`});
  it.forEach((o,i)=>{const x=Xc(i);if(o.q){b+=`<line x1="${x}" y1="${top}" x2="${x}" y2="${bot}" stroke="#ffb74d" stroke-dasharray="4 4"/>`+ls_q(x-16,top+ph/2-13,32,26,17);return}
   const y=Y(o.v);const prev=it[i-1]&&!it[i-1].q?Y(it[i-1].v):null,next=it[i+1]&&!it[i+1].q?Y(it[i+1].v):null;
   let above=true;if(prev!=null&&next!=null&&y>prev&&y>next)above=false;if(y-18<top-22)above=false;if(!above&&y+20>bot-2)above=true;
   b+=`<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#1e88e5" stroke-width="3"/>`+T(x,above?y-10:y+19,ls_fmt(o.v),'middle','font-size="12.5" font-weight="bold" fill="#0d47a1"')});
  return svg(W,H,b)}
 /* ---------- bdtron ---------- */
 function ls_bdtron(p){const it=p.join(':').split(',').map(s=>{const i=s.lastIndexOf('=');if(i<1)return null;const k=s.slice(0,i).trim(),vs=s.slice(i+1).trim().replace(/%$/,'');const q=vs==='?';const v=ls_num(vs);if(!k||(!q&&(isNaN(v)||v<0)))return null;return{k,v:q?null:v,q}}).filter(Boolean).slice(0,8);
  if(!it.length)return '';let nq=0;it.forEach(o=>{if(o.q){if(nq++)o.v=0}});const sk=it.reduce((s,o)=>s+(o.q?0:o.v),0);
  it.forEach(o=>{if(o.q&&o.v==null)o.v=Math.max(0,100-sk)});const tot=it.reduce((s,o)=>s+o.v,0);if(!(tot>0))return '';
  const col=['#42a5f5','#ef5350','#66bb6a','#ffca28','#ab47bc','#26c6da','#ff7043','#8d6e63'];
  const cx=140,cy=130,R=100;const LG=it.map(o=>ls_wrapN(o.k,22,2));const lh=LG.map(l=>Math.max(28,l.length*15+12));const lgH=lh.reduce((a,c)=>a+c,0);
  const H=Math.max(260,lgH+40);const cyy=H/2;const W=290+Math.min(200,Math.max(...LG.map(l=>Math.max(...l.map(ls_W7))))+110);
  let b='',lab='',a=-Math.PI/2;
  it.forEach((o,i)=>{const f=o.v/tot,a2=a+f*2*Math.PI,c=col[i%col.length];
   if(f>=0.9999)b+=`<circle cx="${cx}" cy="${cyy}" r="${R}" fill="${c}" stroke="#fff" stroke-width="2"/>`;
   else if(f>0)b+=`<path d="M${cx} ${cyy} L${(cx+R*Math.cos(a)).toFixed(1)} ${(cyy+R*Math.sin(a)).toFixed(1)} A${R} ${R} 0 ${f>0.5?1:0} 1 ${(cx+R*Math.cos(a2)).toFixed(1)} ${(cyy+R*Math.sin(a2)).toFixed(1)} Z" fill="${c}" stroke="#fff" stroke-width="2"/>`;
   const am=(a+a2)/2,txt=o.q?'?':ls_fmt(o.v)+'%';
   if(f>=0.07){const r=f>=0.9999?0:R*0.62,x=cx+r*Math.cos(am),y=cyy+r*Math.sin(am);lab+=o.q?ls_q(x-16,y-13,32,26,17):T(x,y+5,txt,'middle','font-size="14" font-weight="bold" fill="#fff" stroke="#00000055" stroke-width="0.6"')}
   a=a2});
  let ly=(H-lgH)/2;const lx=270,LGW=Math.max(...LG.map(l=>Math.max(...l.map(ls_W7))));
  it.forEach((o,i)=>{const h=lh[i],c=col[i%col.length];const tw=Math.max(...LG[i].map(ls_W7)),last=LG[i][LG[i].length-1],ty=ly+h/2+5+((LG[i].length-1)/2)*15;
   lab+=`<rect x="${lx}" y="${ly+h/2-8}" width="16" height="16" rx="3" fill="${c}"/>`+LG[i].map((l,k)=>T(lx+24,ly+h/2+5+(k-(LG[i].length-1)/2)*15,l,'start','font-size="13"')).join('');
   const vx=lx+24+LGW+16;lab+=o.q?ls_q(vx,ty-15,26,20,14):T(vx,ty,ls_fmt(o.v)+'%','start','font-size="13" font-weight="bold" fill="#37474f"');ly+=h});
  return svg(Math.round(W),Math.round(H),b+lab)}
 /* ---------- huong ---------- */
 const ls_HU={B:[0,-1],N:[0,1],D:[1,0],T:[-1,0],DB:[1,-1],TB:[-1,-1],DN:[1,1],TN:[-1,1]};
 const ls_huongKey=s=>{let k=String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[đĐ]/g,'d').toUpperCase().replace(/[^A-Z]/g,'');
  const M={BAC:'B',NAM:'N',DONG:'D',TAY:'T',DONGBAC:'DB',TAYBAC:'TB',DONGNAM:'DN',TAYNAM:'TN',BD:'DB',BT:'TB',ND:'DN',NT:'TN',PHIABAC:'B',PHIANAM:'N',PHIADONG:'D',PHIATAY:'T'};if(own(M,k))k=M[k];if(k.startsWith('PHIA')&&own(M,k.slice(4)))k=M[k.slice(4)];return own(ls_HU,k)?k:''};
 function ls_huong(p){const tam=String(p[0]||'').trim();if(!tam)return '';const G={};
  p.slice(1).join(':').split(',').forEach(s=>{const i=s.indexOf('=');if(i<0)return;const k=ls_huongKey(s.slice(0,i)),v=s.slice(i+1).trim();if(!k||!v)return;(G[k]=G[k]||[]).push(v)});
  if(!Object.keys(G).length)return '';
  const cw=150,ch=64,gx=26,gy=26,ox=12,oy=12,W=3*cw+2*gx+ox*2+128,H=3*ch+2*gy+oy*2;
  const C=(dx,dy)=>[ox+(dx+1)*(cw+gx)+cw/2,oy+(dy+1)*(ch+gy)+ch/2];const[mx,my]=C(0,0);
  let ln='',bx='';
  const box=(cx,cy,names,main)=>{const q=names.length===1&&names[0]==='?';const x=cx-cw/2,y=cy-ch/2;
   if(q)return ls_q(x,y,cw,ch,24);
   let L=[];names.forEach(n=>{L=L.concat(n==='?'?['?']:ls_wrapN(n,19,names.length>1?1:3))});L=L.slice(0,3);
   return `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="8" fill="${main?'#ffe0b2':'#e3f2fd'}" stroke="${main?'#e65100':'#1565c0'}" stroke-width="${main?2.5:1.8}"/>`+TL(cx,cy,L,main?'font-weight="bold" font-size="14"':'font-size="13"')};
  Object.keys(G).forEach(k=>{const[dx,dy]=ls_HU[k];const[x,y]=C(dx,dy);
   const ex=mx+dx*(cw/2),ey=my+dy*(ch/2),sx=x-dx*(cw/2),sy=y-dy*(ch/2);ln+=`<line x1="${ex}" y1="${ey}" x2="${sx}" y2="${sy}" stroke="#90a4ae" stroke-width="2" stroke-dasharray="5 4"/>`;bx+=box(x,y,G[k],false)});
  bx+=tam==='?'?box(mx,my,['?'],true):box(mx,my,[tam],true);
  /* hoa gió */
  const rx=W-66,ry=H/2,r1=42,r2=13;let rose=`<circle cx="${rx}" cy="${ry}" r="${r1+4}" fill="#fafafa" stroke="#b0bec5" stroke-width="1.5"/>`;
  for(let i=0;i<8;i++){const a=(i*45-90)*Math.PI/180,L=i%2?r1*0.62:r1,w=i%2?6:9,al=a-Math.PI/2;const tx=rx+L*Math.cos(a),ty=ry+L*Math.sin(a),px=rx+w*Math.cos(al),py=ry+w*Math.sin(al),qx=rx-w*Math.cos(al),qy=ry-w*Math.sin(al);
   const fc=i===0?'#e53935':(i%2?'#b0bec5':'#546e7a');rose+=`<polygon points="${tx.toFixed(1)},${ty.toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)} ${rx},${ry} ${qx.toFixed(1)},${qy.toFixed(1)}" fill="${fc}" stroke="#fff" stroke-width="0.8"/>`}
  rose+=`<circle cx="${rx}" cy="${ry}" r="3" fill="#fff" stroke="#546e7a"/>`;
  rose+=T(rx,ry-r1-10,'B','middle','font-weight="bold" fill="#c62828" font-size="14"')+T(rx,ry+r1+21,'N','middle','font-weight="bold" font-size="14"')+T(rx+r1+9,ry+5,'Đ','start','font-weight="bold" font-size="14"')+T(rx-r1-9,ry+5,'T','end','font-weight="bold" font-size="14"');
  return svg(W,H,ln+bx+rose)}
 // DANG_KY: trucnam:p=>ls_trucnam(p)
 // DANG_KY: bdduong:p=>ls_bdduong(p)
 // DANG_KY: bdtron:p=>ls_bdtron(p)
 // DANG_KY: huong:p=>ls_huong(p)


 /* ---- bộ sinh: icon ---- */
 /* ===== gen/icon.js — bộ sinh hình dạng thẻ/biểu tượng (TNXH, KH, ĐĐ, an toàn giao thông) =====
   Cú pháp cuối cùng (mọi tham số '?' → ô trống viền đứt tô vàng để HS điền):
   1) thetu:<id1>,<id2>,..[:<nhãn1>,<nhãn2>,..]
        Hàng 1–4 thẻ tranh. Hình lấy từ VAT(id) (hoặc vài hình nhỏ dựng sẵn: co, la, sau, ech, ran, tho, ca, chim, chuotcon);
        thiếu hình → in tên id trong thẻ. Không có nhãn → dưới thẻ ghi A, B, C, D; có nhãn → ghi nhãn.
        id '?' → thẻ '?'; nhãn '?' → ô '?'.  vd  @img:thetu:meo,chuot,xedap,?   @img:thetu:meo,chuot:Con mèo,?
   2) nenkhong:<id>=<dung|sai|?>[=<nhãn>],...
        Hàng 1–4 thẻ tranh có huy hiệu góc phải: ✓ xanh (nên/đúng), ✗ đỏ (không nên/sai), ? vàng (HS chọn).
        Giá trị nhận: dung/đúng/nen/nên/d/1 ; sai/khong/không/khongnen/s/0/x ; ?   (nhãn tùy chọn ghi dưới thẻ)
        vd  @img:nenkhong:voinuocruatay=dung=Rửa tay,thungrac=?,odien=sai=Chọc ổ điện
   3) chuoithucan:<sv1>><sv2>>...      (2–8 sinh vật; mỗi sv = tên tiếng Việt | id VAT | Tên=id)
        Chuỗi thức ăn: ô sinh vật (hình nếu có + tên chữ) nối mũi tên →; mũi tên nghĩa là "bị ăn bởi"
        (Cỏ → Thỏ: cỏ bị thỏ ăn). ≤5 ô một hàng, nhiều hơn xuống hàng. vd  @img:chuoithucan:Cỏ>Thỏ>?
   4) bienbao:<nhóm>:<kí hiệu>[:<nhãn>]
        Biển báo đường bộ Việt Nam (QCVN 41) dạng hình học tự vẽ:
          cam      – tròn, viền đỏ, nền trắng, hình đen + vạch chéo đỏ (riêng cam:dungxe = nền xanh, viền đỏ, chéo X đỏ: Cấm dừng và đỗ xe)
          nguyhiem – tam giác viền đỏ, nền vàng, hình đen
          hieulenh – tròn nền xanh, hình trắng
          chidan   – vuông nền xanh, hình trắng (chidan:nguoidibo = tam giác trắng có người đi trên vạch kẻ)
        Kí hiệu: nguoidibo, xedap, truonghoc (trẻ em), dungxe (P / cấm dừng đỗ), reTrai, rePhai, cambop (còi),
          boi (người bơi), haihoa|lua (ngọn lửa – hỏa hoạn), ? (dấu hỏi trong biển).
        Không ghi nhãn → tự ghi tên biển chuẩn; nhãn '-' → không ghi; nhãn '?' → ô '?'; nhóm '?' → ô '?' thay cả biển.
        vd  @img:bienbao:cam:nguoidibo   @img:bienbao:nguyhiem:truonghoc:?   @img:bienbao:chidan:dungxe
   ============================================================ */
 const icon_tw=(s,fs,bold)=>{let w=0;for(const ch of String(s).normalize('NFC')){const c=ch.normalize('NFD')[0];if(/[mwMW]/.test(c))w+=0.86;else if(/[A-Z]/.test(c))w+=0.70;else if(/[ijl.,;:!'|]/.test(c))w+=0.30;else if(/[ftr ]/.test(c))w+=0.36;else if(/[0-9?]/.test(c))w+=0.56;else w+=0.57}return w*fs*(bold?1.08:1)};
 const icon_wrapW=(s,maxW,fs,bold)=>{const ws=String(s).split(/\s+/).filter(Boolean);const L=[];let c='';for(let x of ws){while(icon_tw(x,fs,bold)>maxW&&x.length>3){let k=x.length-1;while(k>1&&icon_tw(x.slice(0,k),fs,bold)>maxW)k--;if(c){L.push(c);c=''}L.push(x.slice(0,k));x=x.slice(k)}const t=(c+' '+x).trim();if(c&&icon_tw(t,fs,bold)>maxW){L.push(c);c=x}else c=t}if(c)L.push(c);return L.length?L:['']};
 const icon_Q=s=>String(s==null?'':s).trim()==='?';
 const icon_qbox=(x,y,w,h,fs)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="8" fill="#fff8e1" stroke="#f9a825" stroke-width="2" stroke-dasharray="6 4"/>`+T((x+w/2).toFixed(1),(y+h/2+fs*0.36).toFixed(1),'?','middle',`font-size="${fs}" font-weight="bold" fill="#f57f17"`);
 /* nhiều dòng chữ (tối đa maxL dòng, cắt '…'), căn giữa quanh cy */
 const icon_lines=(cx,cy,s,maxW,fs,maxL,ex)=>{let L=icon_wrapW(s,maxW,fs,/bold/.test(ex||''));if(L.length>maxL){L=L.slice(0,maxL);L[maxL-1]=L[maxL-1].replace(/.$/,'…')}const lh=fs*1.2;return L.map((l,i)=>T(cx.toFixed(1),(cy+(i-(L.length-1)/2)*lh+fs*0.36).toFixed(1),l,'middle',`font-size="${fs}" ${ex||''}`)).join('')};
 /* ---- vài hình nhỏ dựng sẵn (khung 100×100) cho sinh vật hay gặp ---- */
 const icon_MINI={
  co:`<g stroke="#2e7d32" stroke-width="2" fill="#66bb6a"><path d="M14 88 Q20 50 12 26 Q30 52 30 88Z"/><path d="M28 88 Q34 40 40 12 Q46 46 44 88Z"/><path d="M42 88 Q50 46 66 22 Q60 56 58 88Z"/><path d="M56 88 Q66 56 86 40 Q74 64 74 88Z"/><path d="M70 88 Q80 62 92 58 Q86 72 88 88Z"/></g><rect x="8" y="86" width="84" height="6" rx="3" fill="#8d6e63"/>`,
  la:`<path d="M14 84 Q10 30 84 14 Q90 82 14 84Z" fill="#66bb6a" stroke="#2e7d32" stroke-width="2.5"/><path d="M14 84 L72 28 M40 58 L36 40 M40 58 L58 60 M56 42 L54 30 M56 42 L70 44" stroke="#2e7d32" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  sau:`<g fill="#9ccc65" stroke="#558b2f" stroke-width="2"><circle cx="20" cy="62" r="11"/><circle cx="36" cy="56" r="12"/><circle cx="53" cy="54" r="12"/><circle cx="70" cy="58" r="12"/></g><circle cx="84" cy="52" r="13" fill="#7cb342" stroke="#33691e" stroke-width="2"/><circle cx="88" cy="48" r="2.6" fill="#000"/><path d="M82 39 L78 28 M90 40 L94 30" stroke="#33691e" stroke-width="2" stroke-linecap="round"/><g stroke="#558b2f" stroke-width="2.5" stroke-linecap="round"><path d="M22 72 V78 M38 67 V75 M55 65 V73 M72 69 V77"/></g>`,
  ech:`<ellipse cx="50" cy="62" rx="34" ry="22" fill="#66bb6a" stroke="#2e7d32" stroke-width="2.5"/><circle cx="34" cy="38" r="11" fill="#66bb6a" stroke="#2e7d32" stroke-width="2.5"/><circle cx="66" cy="38" r="11" fill="#66bb6a" stroke="#2e7d32" stroke-width="2.5"/><circle cx="34" cy="37" r="6" fill="#fff"/><circle cx="66" cy="37" r="6" fill="#fff"/><circle cx="35" cy="38" r="3" fill="#000"/><circle cx="65" cy="38" r="3" fill="#000"/><path d="M36 64 Q50 74 64 64" stroke="#1b5e20" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M18 76 Q8 86 20 88 L34 84 M82 76 Q92 86 80 88 L66 84" fill="#81c784" stroke="#2e7d32" stroke-width="2.5"/>`,
  ran:`<path d="M14 78 Q30 92 46 78 Q60 64 72 74 Q84 84 90 70" stroke="#2e7d32" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M14 78 Q30 92 46 78 Q60 64 72 74 Q84 84 90 70" stroke="#9ccc65" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M14 78 Q6 56 22 40 Q34 30 44 38" stroke="#2e7d32" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M14 78 Q6 56 22 40 Q34 30 44 38" stroke="#9ccc65" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="38" rx="12" ry="9" fill="#9ccc65" stroke="#2e7d32" stroke-width="2.5"/><circle cx="53" cy="35" r="2.4" fill="#000"/><path d="M62 39 L70 39 M70 39 L74 36 M70 39 L74 42" stroke="#d32f2f" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  tho:`<ellipse cx="38" cy="22" rx="7" ry="18" fill="#eeeeee" stroke="#757575" stroke-width="2"/><ellipse cx="56" cy="22" rx="7" ry="18" fill="#eeeeee" stroke="#757575" stroke-width="2"/><ellipse cx="38" cy="24" rx="3" ry="11" fill="#f8bbd0"/><ellipse cx="56" cy="24" rx="3" ry="11" fill="#f8bbd0"/><ellipse cx="54" cy="70" rx="30" ry="22" fill="#eeeeee" stroke="#757575" stroke-width="2"/><circle cx="47" cy="48" r="17" fill="#f5f5f5" stroke="#757575" stroke-width="2"/><circle cx="41" cy="46" r="2.6" fill="#000"/><circle cx="54" cy="46" r="2.6" fill="#000"/><ellipse cx="47" cy="54" rx="3" ry="2" fill="#ec407a"/><circle cx="84" cy="68" r="7" fill="#fff" stroke="#757575" stroke-width="2"/><ellipse cx="38" cy="90" rx="10" ry="4" fill="#e0e0e0" stroke="#757575" stroke-width="1.5"/><ellipse cx="66" cy="90" rx="10" ry="4" fill="#e0e0e0" stroke="#757575" stroke-width="1.5"/>`,
  ca:`<ellipse cx="44" cy="50" rx="34" ry="20" fill="#29b6f6" stroke="#0277bd" stroke-width="2.5"/><polygon points="74,50 94,30 94,70" fill="#0288d1" stroke="#0277bd" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="46" r="4" fill="#fff"/><circle cx="23" cy="46" r="2.2" fill="#000"/><path d="M40 34 Q48 50 40 66" stroke="#0277bd" stroke-width="2" fill="none"/><path d="M38 30 Q50 18 62 32" fill="#0288d1" stroke="#0277bd" stroke-width="2"/>`,
  chuotcon:`<path d="M80 66 Q96 70 92 84 Q88 94 74 90" stroke="#ec407a" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="54" cy="64" rx="30" ry="20" fill="#9e9e9e" stroke="#616161" stroke-width="2.5"/><path d="M30 56 Q10 62 8 70 Q24 76 34 72Z" fill="#9e9e9e" stroke="#616161" stroke-width="2.5" stroke-linejoin="round"/><circle cx="36" cy="44" r="11" fill="#bdbdbd" stroke="#616161" stroke-width="2.5"/><circle cx="36" cy="44" r="5.5" fill="#f8bbd0"/><circle cx="22" cy="62" r="2.6" fill="#000"/><circle cx="8" cy="70" r="3" fill="#ec407a"/><path d="M12 72 L2 76 M12 68 L2 66" stroke="#616161" stroke-width="1.5"/><ellipse cx="42" cy="84" rx="7" ry="3.5" fill="#f8bbd0" stroke="#616161" stroke-width="1.5"/><ellipse cx="66" cy="84" rx="7" ry="3.5" fill="#f8bbd0" stroke="#616161" stroke-width="1.5"/>`,
  chim:`<ellipse cx="46" cy="58" rx="30" ry="20" fill="#ffca28" stroke="#f57f17" stroke-width="2.5"/><circle cx="72" cy="38" r="15" fill="#ffca28" stroke="#f57f17" stroke-width="2.5"/><polygon points="85,36 98,41 85,45" fill="#ef6c00"/><circle cx="76" cy="35" r="3" fill="#000"/><path d="M30 52 Q40 30 60 52 Q44 58 30 52Z" fill="#f9a825" stroke="#f57f17" stroke-width="2"/><path d="M18 56 L4 48 L8 64Z" fill="#f9a825" stroke="#f57f17" stroke-width="2"/><path d="M42 76 V88 M54 76 V88" stroke="#ef6c00" stroke-width="3" stroke-linecap="round"/>`
 };
 /* tên tiếng Việt (chữ thường, có dấu) → id hình; tránh trùng không dấu (vd lúa ≠ lửa) */
 const icon_TEN={'cỏ':'co','cỏ xanh':'co','lá':'la','lá cây':'la','cây':'la','cây xanh':'la','sâu':'sau','sâu rau':'sau','con sâu':'sau','ếch':'ech','con ếch':'ech','nhái':'ech','rắn':'ran','con rắn':'ran','thỏ':'tho','con thỏ':'tho','cá':'ca','con cá':'ca','cá nhỏ':'ca','chim':'chim','chim sâu':'chim','con chim':'chim','chuột':'chuotcon','con chuột':'chuotcon','chuột đồng':'chuotcon','mèo':'meo','con mèo':'meo','gà':'gatrong','con gà':'gatrong','lúa':'bonglua','cây lúa':'bonglua','thóc':'bonglua'};
 const icon_TENID={co:'Cỏ',la:'Lá cây',sau:'Sâu',ech:'Ếch',ran:'Rắn',tho:'Thỏ',ca:'Cá',chim:'Chim',chuotcon:'Chuột',meo:'Mèo',gatrong:'Gà',bonglua:'Lúa',traubo:'Trâu, bò'};
 const icon_coHinh=id=>!!id&&(coVat(id)||own(icon_MINI,id));
 const icon_hinh=(id,x,y,s)=>{if(!id)return '';if(coVat(id))return VAT(id,x,y,s);if(own(icon_MINI,id)){const k=s/100;return `<g transform="translate(${(x-50*k).toFixed(1)} ${(y-50*k).toFixed(1)}) scale(${k.toFixed(3)})">${icon_MINI[id]}</g>`}return ''};
 /* ô hình: hình nếu có, không thì in tên id */
 const icon_oHinh=(id,cx,cy,s)=>{if(icon_Q(id))return icon_qbox(cx-s*0.42,cy-s*0.42,s*0.84,s*0.84,Math.round(s*0.4));const h=icon_hinh(id,cx,cy,s);if(h)return h;const t=String(id).replace(/[_-]+/g,' ');return `<rect x="${(cx-s*0.45).toFixed(1)}" y="${(cy-s*0.3).toFixed(1)}" width="${(s*0.9).toFixed(1)}" height="${(s*0.6).toFixed(1)}" rx="6" fill="#f5f5f5" stroke="#bdbdbd" stroke-dasharray="4 3"/>`+icon_lines(cx,cy,t,s*0.82,12,3,'fill="#616161"')};

 /* ---------- 1) thẻ tranh ---------- */
 function icon_thetu(p){const s=p.join(':');const i0=s.indexOf(':');const a=(i0<0?s:s.slice(0,i0)),b=(i0<0?null:s.slice(i0+1));
  const ids=a.split(',').map(x=>x.trim()).filter(Boolean).slice(0,4);if(!ids.length)return '';
  const nh=b!=null&&b.trim()!==''?b.split(',').map(x=>x.trim()):null;
  const n=ids.length,cw=140,ih=118,lh=44,gap=14,W=n*cw+(n-1)*gap+24,H=ih+lh+24;let o='';
  ids.forEach((id,i)=>{const x=12+i*(cw+gap),y=12,cx=x+cw/2;
   o+=`<rect x="${x}" y="${y}" width="${cw}" height="${ih+lh}" rx="10" fill="#fff" stroke="#78909c" stroke-width="2"/><line x1="${x}" y1="${y+ih}" x2="${x+cw}" y2="${y+ih}" stroke="#cfd8dc" stroke-width="1.5"/>`;
   o+=icon_oHinh(id,cx,y+ih/2+2,104);
   const L=nh?(nh[i]!=null&&nh[i]!==''?nh[i]:''):String.fromCharCode(65+i);
   if(icon_Q(L))o+=icon_qbox(cx-24,y+ih+6,48,lh-12,20);
   else if(!nh)o+=`<circle cx="${cx}" cy="${y+ih+lh/2}" r="15" fill="#1565c0"/>`+T(cx,y+ih+lh/2+6,L,'middle','font-size="17" font-weight="bold" fill="#fff"');
   else if(L)o+=icon_lines(cx,y+ih+lh/2,L,cw-12,14,2,'font-weight="bold"');});
  return svg(W,H,o)}

 /* ---------- 2) nên / không nên ---------- */
 const icon_GT=v=>{const t=String(v==null?'':v).trim().toLowerCase();if(t==='?')return 'q';if(/^(dung|đúng|nen|nên|d|1|true|co|có|ok|v|✓)$/.test(t))return 'd';if(/^(sai|khong|không|khongnen|không nên|s|0|false|x|✗)$/.test(t))return 's';return 'q'};
 function icon_nenkhong(p){const it=p.join(':').split(',').map(x=>x.trim()).filter(Boolean).slice(0,4).map(x=>{const q=x.split('=');return{id:q[0].trim(),g:icon_GT(q[1]),nh:q.slice(2).join('=').trim()}}).filter(x=>x.id);if(!it.length)return '';
  const n=it.length,cw=140,ih=118,anyL=it.some(x=>x.nh),lh=anyL?44:0,gap=14,W=n*cw+(n-1)*gap+24,H=ih+lh+30;let o='';
  const C={d:['#2e7d32','#e8f5e9'],s:['#c62828','#ffebee'],q:['#f9a825','#fff8e1']};
  it.forEach((t,i)=>{const x=12+i*(cw+gap),y=18,cx=x+cw/2,c=C[t.g];
   o+=`<rect x="${x}" y="${y}" width="${cw}" height="${ih+lh}" rx="10" fill="${c[1]}" stroke="${c[0]}" stroke-width="2.5"${t.g==='q'?' stroke-dasharray="7 4"':''}/>`;
   o+=`<rect x="${x+8}" y="${y+8}" width="${cw-16}" height="${ih-12}" rx="8" fill="#fff"/>`;
   o+=icon_oHinh(t.id,cx,y+ih/2+2,100);
   if(lh)o+=icon_Q(t.nh)?icon_qbox(cx-24,y+ih+4,48,lh-10,20):(t.nh?icon_lines(cx,y+ih+lh/2,t.nh,cw-12,13,2,'font-weight="bold"'):'');
   const bx=x+cw-10,by=y+6;o+=`<circle cx="${bx}" cy="${by}" r="17" fill="${c[0]}" stroke="#fff" stroke-width="3"/>`;
   if(t.g==='d')o+=`<path d="M${bx-8} ${by} L${bx-2} ${by+7} L${bx+9} ${by-7}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
   else if(t.g==='s')o+=`<path d="M${bx-7} ${by-7} L${bx+7} ${by+7} M${bx+7} ${by-7} L${bx-7} ${by+7}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
   else o+=T(bx,by+7,'?','middle','font-size="20" font-weight="bold" fill="#fff"');});
  return svg(W+6,H,o)}

 /* ---------- 3) chuỗi thức ăn ---------- */
 const icon_svTach=raw=>{let s=String(raw).trim(),ten=s,id='';const e=s.indexOf('=');if(e>0){ten=s.slice(0,e).trim();id=s.slice(e+1).trim()}
  if(icon_Q(ten))return{q:true};const k=ten.normalize('NFC').toLowerCase().replace(/\s+/g,' ');
  if(!id){if(own(icon_TEN,k))id=icon_TEN[k];else if(/^[a-z0-9_]+$/.test(ten)&&icon_coHinh(ten)){id=ten;ten=own(icon_TENID,ten)?icon_TENID[ten]:ten}}
  else if(e>0&&!ten)ten=own(icon_TENID,id)?icon_TENID[id]:id;
  return{ten:ten.replace(/_/g,' '),id:icon_coHinh(id)?id:''}};
 function icon_chuoithucan(p){const st=p.join(':').split('>').map(s=>s.trim()).filter(Boolean).slice(0,8).map(icon_svTach);if(st.length<2)return '';
  const n=st.length,per=n<=5?n:Math.ceil(n/2),bw=96,bh=124,gx=30,gy=40,rows=Math.ceil(n/per);const W=per*bw+(per-1)*gx+24,H=rows*bh+(rows-1)*gy+24+26;let o=MUI;
  const pos=i=>{const r=Math.floor(i/per),c=i%per;return[12+c*(bw+gx),12+r*(bh+gy)]};
  st.forEach((s,i)=>{const[x,y]=pos(i),cx=x+bw/2;
   if(s.q)o+=icon_qbox(x,y,bw,bh,40);
   else{o+=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="#f1f8e9" stroke="#558b2f" stroke-width="2"/>`;
    if(s.id){o+=`<rect x="${x+6}" y="${y+6}" width="${bw-12}" height="78" rx="7" fill="#fff"/>`+icon_hinh(s.id,cx,y+45,74)+icon_lines(cx,y+104,s.ten,bw-10,13,2,'font-weight="bold"')}
    else o+=icon_lines(cx,y+bh/2,s.ten,bw-12,15,4,'font-weight="bold"');}
   if(i<n-1){const[x2,y2]=pos(i+1);if(y2===y)o+=AR(x+bw+2,y+bh/2,x2-2,y2+bh/2);else o+=`<path d="M${cx} ${y+bh} V${y+bh+gy/2} H${x2+bw/2}" fill="none" stroke="#333" stroke-width="2"/>`+AR(x2+bw/2,y+bh+gy/2,x2+bw/2,y2-2)}});
  {const lx=Math.max(W,250)/2-112;o+=AR(lx,H-14,lx+30,H-14)+T(lx+38,H-10,': “bị ăn bởi” (A → B: A bị B ăn)','start','font-size="12" fill="#555" font-style="italic"')}
  return svg(Math.max(W,250),H,o)}

 /* ---------- 4) biển báo ---------- */
 /* kí hiệu vẽ trong khung 100×100 với màu c */
 const icon_KH={
  nguoidibo:c=>`<circle cx="56" cy="15" r="9" fill="${c}"/><g stroke="${c}" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M54 30 L47 58" stroke-width="12"/><path d="M52 34 L38 46 L32 58" stroke-width="7"/><path d="M54 34 L64 46 L74 50" stroke-width="7"/><path d="M47 58 L38 74 L28 88" stroke-width="8"/><path d="M48 58 L60 72 L64 90" stroke-width="8"/></g>`,
  xedap:c=>`<g stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="66" r="17" stroke-width="5"/><circle cx="76" cy="66" r="17" stroke-width="5"/><path d="M24 66 L40 42 L66 42 L76 66 M40 42 L50 66 L24 66 M50 66 L66 42 M34 34 L46 34 M40 34 L40 42 M66 42 L62 28 L72 28" stroke-width="5"/></g><circle cx="50" cy="66" r="4" fill="${c}"/>`,
  truonghoc:c=>`<circle cx="34" cy="16" r="9" fill="${c}"/><circle cx="68" cy="34" r="8" fill="${c}"/><rect x="18" y="30" width="12" height="20" rx="3" fill="${c}"/><g stroke="${c}" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M36 30 L34 60" stroke-width="12"/><path d="M34 60 L26 76 L20 90 M35 60 L42 76 L44 90" stroke-width="8"/><path d="M38 36 L50 48 L58 50" stroke-width="6"/><path d="M68 46 L68 68" stroke-width="10"/><path d="M68 68 L62 80 L60 90 M69 68 L74 80 L78 90" stroke-width="7"/><path d="M66 50 L58 50 M70 50 L80 60" stroke-width="6"/></g>`,
  dungxe:c=>`<text x="50" y="76" text-anchor="middle" font-size="72" font-weight="bold" fill="${c}">P</text>`,
  reTrai:c=>`<path d="M62 90 V52 Q62 40 50 40 H40" stroke="${c}" stroke-width="13" fill="none"/><polygon points="14,40 42,18 42,62" fill="${c}"/>`,
  rePhai:c=>`<g transform="translate(100 0) scale(-1 1)">${icon_KH.reTrai(c)}</g>`,
  congTrai:c=>`<path d="M60 92 V62 Q60 44 42 36" stroke="${c}" stroke-width="12" fill="none"/><polygon points="20,26 50,20 38,50" fill="${c}"/>`,
  congPhai:c=>`<g transform="translate(100 0) scale(-1 1)">${icon_KH.congTrai(c)}</g>`,
  cambop:c=>`<g fill="${c}"><rect x="12" y="42" width="16" height="16" rx="3"/><polygon points="28,44 28,56 78,80 78,20"/><ellipse cx="80" cy="50" rx="7" ry="31"/></g>`,
  boi:c=>`<circle cx="26" cy="42" r="9" fill="${c}"/><g stroke="${c}" stroke-linecap="round" fill="none"><path d="M38 52 L76 56" stroke-width="10"/><path d="M42 48 Q56 22 80 36" stroke-width="7"/><path d="M76 56 L92 50" stroke-width="7"/><path d="M6 72 q11 -9 22 0 t22 0 t22 0 t22 0" stroke-width="5"/><path d="M6 88 q11 -9 22 0 t22 0 t22 0 t22 0" stroke-width="5"/></g>`,
  lua:c=>`<path d="M50 6 C62 30 82 42 78 66 C75 86 62 94 50 94 C36 94 22 85 22 64 C22 50 32 42 36 28 C42 42 46 46 50 48 C46 36 44 22 50 6Z" fill="${c}"/>`,
  hoi:c=>`<text x="50" y="80" text-anchor="middle" font-size="80" font-weight="bold" fill="${c}">?</text>`
 };
 const icon_KHA={nguoidibo:'nguoidibo',nguoi:'nguoidibo',dibo:'nguoidibo',xedap:'xedap',truonghoc:'truonghoc',treem:'truonghoc',trecon:'truonghoc',dungxe:'dungxe',doxe:'dungxe',p:'dungxe',retrai:'reTrai',rephai:'rePhai',cambop:'cambop',coi:'cambop',bopcoi:'cambop',boi:'boi',haihoa:'lua',lua:'lua',hoahoan:'lua','?':'hoi'};
 const icon_TENBB={
  cam:{nguoidibo:'Cấm người đi bộ',xedap:'Cấm xe đạp',reTrai:'Cấm rẽ trái',rePhai:'Cấm rẽ phải',cambop:'Cấm sử dụng còi',dungxe:'Cấm dừng xe và đỗ xe',boi:'Cấm bơi',lua:'Cấm lửa',_:'Biển báo cấm'},
  nguyhiem:{nguoidibo:'Đường người đi bộ cắt ngang',xedap:'Đường người đi xe đạp cắt ngang',truonghoc:'Trẻ em',reTrai:'Chỗ ngoặt nguy hiểm vòng bên trái',rePhai:'Chỗ ngoặt nguy hiểm vòng bên phải',lua:'Nguy hiểm cháy nổ',_:'Biển báo nguy hiểm'},
  hieulenh:{nguoidibo:'Đường dành cho người đi bộ',xedap:'Đường dành cho xe thô sơ',reTrai:'Hướng đi phải theo: rẽ trái',rePhai:'Hướng đi phải theo: rẽ phải',_:'Biển hiệu lệnh'},
  chidan:{nguoidibo:'Đường người đi bộ sang ngang',dungxe:'Nơi đỗ xe',_:'Biển chỉ dẫn'}};
 const icon_NHOM={cam:'cam',bienbaocam:'cam',nguyhiem:'nguyhiem',canhbao:'nguyhiem',hieulenh:'hieulenh',chidan:'chidan'};
 const icon_khG=(f,s,cx,cy)=>`<g transform="translate(${(cx-50*s).toFixed(1)} ${(cy-50*s).toFixed(1)}) scale(${s})">${f}</g>`;
 /* biển cỡ S (px), tâm cx,cy */
 function icon_bien(nhom,kh,cx,cy,S){const k=S/100;let b='';
  if(nhom==='cam'){
   if(kh==='dungxe')b=`<circle cx="50" cy="50" r="45" fill="#1565c0" stroke="#d50000" stroke-width="10"/><path d="M21 21 L79 79 M79 21 L21 79" stroke="#d50000" stroke-width="9"/>`;
   else b=`<circle cx="50" cy="50" r="45" fill="#fff" stroke="#d50000" stroke-width="10"/>`+icon_khG(icon_KH[kh]('#111'),0.56,50,50)+(kh==='hoi'?'':`<line x1="21" y1="21" x2="79" y2="79" stroke="#d50000" stroke-width="9"/>`);
  }else if(nhom==='nguyhiem'){const f=kh==='reTrai'?icon_KH.congTrai:kh==='rePhai'?icon_KH.congPhai:icon_KH[kh];
   b=`<polygon points="50,7 95,88 5,88" fill="#ffd600" stroke="#d50000" stroke-width="9" stroke-linejoin="round"/>`+icon_khG(f('#111'),0.44,50,62);
  }else if(nhom==='hieulenh'){b=`<circle cx="50" cy="50" r="47" fill="#1565c0" stroke="#fff" stroke-width="3"/><circle cx="50" cy="50" r="49" fill="none" stroke="#0d47a1" stroke-width="1"/>`+icon_khG(icon_KH[kh]('#fff'),0.62,50,50);
  }else{b=`<rect x="3" y="3" width="94" height="94" rx="8" fill="#1565c0" stroke="#fff" stroke-width="3"/><rect x="1" y="1" width="98" height="98" rx="9" fill="none" stroke="#0d47a1" stroke-width="1"/>`;
   if(kh==='nguoidibo')b+=`<polygon points="50,12 88,82 12,82" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><g fill="#111"><rect x="26" y="72" width="8" height="7"/><rect x="38" y="72" width="8" height="7"/><rect x="50" y="72" width="8" height="7"/><rect x="62" y="72" width="8" height="7"/></g>`+icon_khG(icon_KH.nguoidibo('#111'),0.4,50,50);
   else b+=icon_khG(icon_KH[kh]('#fff'),0.68,50,50);}
  return `<g transform="translate(${(cx-50*k).toFixed(1)} ${(cy-50*k).toFixed(1)}) scale(${k.toFixed(3)})">${b}</g>`}
 function icon_bienbao(p){const nRaw=String(p[0]||'').trim(),kRaw=String(p[1]||'').trim(),lb=p.length>2?p.slice(2).join(':').trim():null;
  const W=220,S=140,top=14;let o='';
  const nhom=own(icon_NHOM,nRaw.toLowerCase())?icon_NHOM[nRaw.toLowerCase()]:null;
  if(!nhom&&!icon_Q(nRaw))return '';
  const kk=kRaw.toLowerCase();const kh=own(icon_KHA,kk)?icon_KHA[kk]:(icon_Q(kRaw)?'hoi':null);if(!kh&&!icon_Q(nRaw))return '';
  if(icon_Q(nRaw))o+=icon_qbox(W/2-S/2,top,S,S,56);else o+=icon_bien(nhom,kh,W/2,top+S/2,S);
  const ten=lb!=null?lb:(nhom&&kh!=='hoi'?(own(icon_TENBB[nhom],kh)?icon_TENBB[nhom][kh]:icon_TENBB[nhom]._):'');
  let H=top+S+12;
  if(ten==='-'||ten===''){H+=0}
  else if(icon_Q(ten)){o+=icon_qbox(W/2-60,H,120,34,22);H+=46}
  else{const L=icon_wrapW(ten,W-20,15,true).slice(0,3);o+=icon_lines(W/2,H+L.length*9,L.join(' '),W-20,15,3,'font-weight="bold"');H+=L.length*18+14}
  return svg(W,H,o)}

 // DANG_KY: thetu:p=>icon_thetu(p)
 // DANG_KY: nenkhong:p=>icon_nenkhong(p)
 // DANG_KY: chuoithucan:p=>icon_chuoithucan(p)
 // DANG_KY: bienbao:p=>icon_bienbao(p)


 /* ---- bộ sinh: cx ---- */
 /* ===== gen/cx.js — bộ sinh hình: cảm xúc, thời tiết, giai đoạn phát triển, tờ lịch =====
   Cú pháp cuối cùng (mọi mục '?' → ô/nhãn trống viền đứt tô vàng có dấu '?'):
   1) camxuc:<mục>,<mục>,...[:an]
        <mục> = <cảm xúc>[=<nhãn riêng>]; <cảm xúc> = vui|buon|gian|so|lo|ngac|xauho|tuhao (gõ có dấu cũng được:
        buồn, giận, sợ, lo lắng, ngạc nhiên, xấu hổ, tự hào) hoặc '?' (mặt trống có dấu ?).
        Nhãn mặc định: Vui, Buồn, Tức giận, Sợ hãi, Lo lắng, Ngạc nhiên, Xấu hổ, Tự hào. '=?' → nhãn là ô '?'.
        Tham số thứ hai 'an' (hoặc 'khong') → ẩn mọi nhãn. Tối đa 10 mặt, 5 mặt/hàng.
        vd  @img:camxuc:vui,buon,gian   @img:camxuc:ngac=?,so,?   @img:camxuc:lo,xauho,tuhao:an
   2) thoitiet:<mục>,<mục>,...[:an]
        <mục> = <loại>[=<nhãn riêng>]; <loại> = nang|may|mua|gio|giong|bao|lanh|tuyet hoặc '?'.
        Nhãn mặc định: Nắng, Nhiều mây, Mưa, Gió, Dông, Bão, Lạnh, Tuyết. Tối đa 10 ô, 5 ô/hàng. ':an' ẩn nhãn.
        vd  @img:thoitiet:nang,mua,gio   @img:thoitiet:giong=?,bao,tuyet,lanh
   3) giaidoan:[<chỉ số>|?=<chỉ số>|?][,...]
        Dải 5 giai đoạn: 1 Sơ sinh, 2 Ấu thơ, 3 Vị thành niên (dậy thì), 4 Trưởng thành, 5 Tuổi già.
        '<n>' → tô nổi giai đoạn n; '?=<n>' → tô nổi giai đoạn n và thay nhãn bằng ô '?'; '?' một mình → tất cả nhãn là '?';
        bỏ trống hoặc 0 → không tô. Có thể ghép nhiều mục bằng dấu phẩy.
        vd  @img:giaidoan:3   @img:giaidoan:?=5   @img:giaidoan:?   @img:giaidoan
   4) lich:<tháng>:<thứ của ngày 1>:<số ngày>[:<ngày>,<ngày>,...[:<năm>]]
        <tháng> 1..12 hoặc '?' (tiêu đề "THÁNG ?"); <thứ của ngày 1> = 2..7 (Thứ Hai..Thứ Bảy), 8 = Chủ nhật;
        <số ngày> 28..31 (phải hợp với tháng: tháng 2 ≤ 29, tháng 4/6/9/11 ≤ 30).
        <ngày>: 'n' → khoanh đỏ ngày n; '?=n' → ô ngày n để trống có '?' và khoanh đỏ. <năm> tuỳ chọn (ghi ở tiêu đề).
        Có <năm> (4 chữ số) và <tháng> là số → thứ của ngày 1 và số ngày được TỰ TÍNH theo lịch thật (bỏ qua giá trị nhập).
        Lưới 7 cột Thứ Hai…Chủ nhật, cột Chủ nhật chữ đỏ.
        vd  @img:lich:5:6:31:1,19   @img:lich:2:8:28:?=14   @img:lich:9:3:30:2:2026
   ============================================================ */
 const cx_tw=(s,fs,bold)=>{let w=0;for(const ch of String(s).normalize('NFC')){const c=ch.normalize('NFD')[0];if(/[mwMW]/.test(c))w+=0.86;else if(/[A-Z]/.test(c))w+=0.70;else if(/[ijl.,;:!'|()]/.test(c))w+=0.32;else if(/[ftr ]/.test(c))w+=0.36;else w+=0.57}return w*fs*(bold?1.08:1)};
 const cx_Q=s=>String(s==null?'':s).trim()==='?';
 const cx_n=v=>Math.round(v*10)/10;
 const cx_wrapW=(s,maxW,fs,bold)=>{const ws=String(s).split(/\s+/).filter(Boolean);const L=[];let c='';for(const x of ws){const t=(c+' '+x).trim();if(c&&cx_tw(t,fs,bold)>maxW){L.push(c);c=x}else c=t}if(c)L.push(c);return (L.length?L:['']).slice(0,3).map(l=>{let t=l;while(t.length>1&&cx_tw(t,fs,bold)>maxW)t=t.slice(0,-1);return t})};
 /* nhãn dưới ô: chữ (tự xuống dòng) hoặc ô '?' */
 const cx_nhan=(x,y,s,maxW,fs,ex)=>{fs=fs||14;if(cx_Q(s))return `<rect x="${cx_n(x-22)}" y="${cx_n(y-fs)}" width="44" height="${fs+10}" rx="6" fill="#fff8e1" stroke="#f9a825" stroke-width="2" stroke-dasharray="5 3"/>`+T(x,y+2,'?','middle',`font-size="${fs+2}" font-weight="bold" fill="#f57f17"`);
  const L=cx_wrapW(s,maxW,fs,true);return L.map((l,i)=>T(x,y+i*(fs+3),l,'middle',`font-size="${fs}" font-weight="bold" ${ex||''}`)).join('')};
 const cx_oQ=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff8e1" stroke="#f9a825" stroke-width="2.5" stroke-dasharray="7 4"/>`+T(x,y+r*0.42,'?','middle',`font-size="${Math.round(r*1.2)}" font-weight="bold" fill="#f57f17"`);
 const cx_bo=s=>String(s==null?'':s).trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/\s+/g,'');
 /* tách danh sách mục '<khóa>[=<nhãn>]' */
 const cx_muc=(chuoi,MAP,max)=>String(chuoi||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,max).map(x=>{const i=x.indexOf('=');const k=i<0?x:x.slice(0,i),nh=i<0?null:x.slice(i+1).trim();if(cx_Q(k))return {k:'?',nh:nh==null?'?':nh};const kk=MAP[cx_bo(k)];return kk?{k:kk,nh:nh}:null}).filter(Boolean);
 /* lưới ô có nhãn dùng chung cho camxuc / thoitiet */
 const cx_luoi=(items,ve,TEN,an,cw,ch)=>{if(!items.length)return '';const per=Math.min(5,items.length),rows=Math.ceil(items.length/per);const lh=an?0:44;const W=per*cw+20,H=rows*(ch+lh)+16;let b='';
  items.forEach((it,i)=>{const r=Math.floor(i/per),c=i%per;const x=10+c*cw+cw/2,y=8+r*(ch+lh)+ch/2;b+=it.k==='?'?cx_oQ(x,y,ch*0.36):ve(it.k,x,y);if(!an)b+=cx_nhan(x,8+r*(ch+lh)+ch+18,it.nh!=null&&it.nh!==''?it.nh:TEN[it.k],cw-8,14)});return svg(W,H,b)};

 /* ---------- 1) cảm xúc ---------- */
 const cx_CX_MAP={vui:'vui',buon:'buon',gian:'gian',tucgian:'gian',so:'so',sohai:'so',lo:'lo',lolang:'lo',ngac:'ngac',ngacnhien:'ngac',xauho:'xauho',tuhao:'tuhao'};
 const cx_CX_TEN={vui:'Vui',buon:'Buồn',gian:'Tức giận',so:'Sợ hãi',lo:'Lo lắng',ngac:'Ngạc nhiên',xauho:'Xấu hổ',tuhao:'Tự hào'};
 const cx_mat=(k,x,y)=>{const D='#4e342e',sk=`stroke="${D}" stroke-width="3" fill="none" stroke-linecap="round"`;
  const mat=(f,s)=>`<circle cx="0" cy="0" r="34" fill="${f||'#ffd54f'}" stroke="${s||'#f9a825'}" stroke-width="2"/>`;
  const mo=`<ellipse cx="-12" cy="-6" rx="3.6" ry="5" fill="${D}"/><ellipse cx="12" cy="-6" rx="3.6" ry="5" fill="${D}"/>`;
  const ma=`<ellipse cx="-20" cy="8" rx="6" ry="3.5" fill="#ff8a80" opacity="0.7"/><ellipse cx="20" cy="8" rx="6" ry="3.5" fill="#ff8a80" opacity="0.7"/>`;
  const maylo=`<path d="M-20 -16 L-7 -21" ${sk}/><path d="M20 -16 L7 -21" ${sk}/>`;
  const giot=(gx,gy,c)=>`<path d="M${gx} ${gy-7} q6 8 0 12 q-6 -4 0 -12z" fill="${c||'#4fc3f7'}" stroke="#0288d1" stroke-width="1"/>`;
  let b='';
  if(k==='vui')b=mat()+mo+ma+`<path d="M-17 7 Q0 30 17 7 Q0 13 -17 7Z" fill="${D}"/><path d="M-8 18 Q0 23 8 18 Q0 16 -8 18Z" fill="#ef5350"/>`;
  else if(k==='buon')b=mat()+maylo+mo+`<path d="M-12 21 Q0 10 12 21" ${sk}/>`+giot(-13,8);
  else if(k==='gian')b=mat('#ff8a65','#d84315')+`<path d="M-21 -20 L-6 -12" ${sk} stroke-width="3.5"/><path d="M21 -20 L6 -12" ${sk} stroke-width="3.5"/>`+`<ellipse cx="-12" cy="-4" rx="3.6" ry="4" fill="${D}"/><ellipse cx="12" cy="-4" rx="3.6" ry="4" fill="${D}"/>`+`<path d="M-13 20 Q0 10 13 20" ${sk} stroke-width="3.5"/>`+`<path d="M22 -36 l4 6 M30 -32 l-6 4 M34 -24 l-7 1" stroke="#d32f2f" stroke-width="2.5" stroke-linecap="round"/>`;
  else if(k==='so')b=mat('#fff176','#f9a825')+`<path d="M-10 -32 v8 M0 -34 v8 M10 -32 v8" stroke="#7986cb" stroke-width="2.5" stroke-linecap="round"/>`+`<path d="M-20 -17 Q-13 -23 -6 -18" ${sk}/><path d="M20 -17 Q13 -23 6 -18" ${sk}/>`+`<circle cx="-12" cy="-6" r="6" fill="#fff" stroke="${D}" stroke-width="1.5"/><circle cx="12" cy="-6" r="6" fill="#fff" stroke="${D}" stroke-width="1.5"/><circle cx="-12" cy="-6" r="2.4" fill="${D}"/><circle cx="12" cy="-6" r="2.4" fill="${D}"/>`+`<rect x="-12" y="11" width="24" height="11" rx="4" fill="#fff" stroke="${D}" stroke-width="2"/><path d="M-6 11 v11 M0 11 v11 M6 11 v11" stroke="${D}" stroke-width="1.2"/>`+giot(27,-6);
  else if(k==='lo')b=mat()+maylo+mo+`<path d="M-13 18 q3.25 -5 6.5 0 t6.5 0 t6.5 0 t6.5 0" ${sk}/>`+giot(25,-18);
  else if(k==='ngac')b=mat()+`<path d="M-20 -21 Q-13 -29 -6 -22" ${sk}/><path d="M20 -21 Q13 -29 6 -22" ${sk}/>`+`<circle cx="-12" cy="-7" r="5.5" fill="${D}"/><circle cx="12" cy="-7" r="5.5" fill="${D}"/><circle cx="-10.5" cy="-9" r="1.8" fill="#fff"/><circle cx="13.5" cy="-9" r="1.8" fill="#fff"/>`+`<ellipse cx="0" cy="16" rx="6.5" ry="8.5" fill="${D}"/>`;
  else if(k==='xauho')b=mat()+`<path d="M-17 -5 Q-12 0 -7 -5" ${sk}/><path d="M17 -5 Q12 0 7 -5" ${sk}/>`+`<ellipse cx="-19" cy="8" rx="8.5" ry="5" fill="#ff5252" opacity="0.55"/><ellipse cx="19" cy="8" rx="8.5" ry="5" fill="#ff5252" opacity="0.55"/>`+`<path d="M-23 5 l-3 6 M-18 5 l-3 6 M-13 5 l-3 6 M15 5 l-3 6 M20 5 l-3 6 M25 5 l-3 6" stroke="#d32f2f" stroke-width="1.3"/>`+`<path d="M-6 19 q3 -3 6 0 t6 0" ${sk} stroke-width="2.5"/>`;
  else if(k==='tuhao')b=mat()+`<path d="M-20 -19 Q-13 -24 -6 -20" ${sk}/><path d="M20 -19 Q13 -24 6 -20" ${sk}/>`+`<path d="M-17 -6 Q-12 -12 -7 -6" ${sk}/><path d="M17 -6 Q12 -12 7 -6" ${sk}/>`+ma+`<path d="M-15 9 Q0 23 15 9" ${sk}/>`+`<polygon points="30,-40 32.6,-33.6 39.5,-33.1 34.2,-28.6 35.9,-21.9 30,-25.6 24.1,-21.9 25.8,-28.6 20.5,-33.1 27.4,-33.6" fill="#ffca28" stroke="#f57f17" stroke-width="1.5"/>`;
  else return '';
  return `<g transform="translate(${x} ${y})">${b}</g>`};
 function cx_camxuc(p){const items=cx_muc(p[0],cx_CX_MAP,10);const an=/^(an|ẩn|khong|không)$/i.test(String(p[1]||'').trim());return cx_luoi(items,cx_mat,cx_CX_TEN,an,110,92)}

 /* ---------- 2) thời tiết ---------- */
 const cx_TT_MAP={nang:'nang',may:'may',nhieumay:'may',comay:'may',mua:'mua',gio:'gio',giong:'giong',dong:'giong',bao:'bao',lanh:'lanh',tuyet:'tuyet'};
 const cx_TT_TEN={nang:'Nắng',may:'Nhiều mây',mua:'Mưa',gio:'Gió',giong:'Dông',bao:'Bão',lanh:'Lạnh',tuyet:'Tuyết'};
 const cx_may=(x,y,s,f,st)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-30 12 A11 11 0 0 1 -23 -7 A16 16 0 0 1 5 -17 A14 14 0 0 1 27 -3 A10 10 0 0 1 30 12 Z" fill="${f}" stroke="${st}" stroke-width="${cx_n(2.2/s)}" stroke-linejoin="round"/>`;
 const cx_bong=(x,y,r,c)=>{let b='';for(let i=0;i<3;i++){const a=i*Math.PI/3,dx=r*Math.cos(a),dy=r*Math.sin(a);b+=`<line x1="${cx_n(x-dx)}" y1="${cx_n(y-dy)}" x2="${cx_n(x+dx)}" y2="${cx_n(y+dy)}"/>`}for(let i=0;i<6;i++){const a=i*Math.PI/3,mx=x+r*0.6*Math.cos(a),my=y+r*0.6*Math.sin(a);for(const d of [-1,1]){const a2=a+d*0.9;b+=`<line x1="${cx_n(mx)}" y1="${cx_n(my)}" x2="${cx_n(mx+r*0.38*Math.cos(a2))}" y2="${cx_n(my+r*0.38*Math.sin(a2))}"/>`}}return `<g stroke="${c||'#1e88e5'}" stroke-width="2" stroke-linecap="round">${b}</g>`};
 const cx_troi=(x,y,r)=>{let b='';for(let i=0;i<8;i++){const a=i*Math.PI/4;b+=`<line x1="${cx_n(x+(r+5)*Math.cos(a))}" y1="${cx_n(y+(r+5)*Math.sin(a))}" x2="${cx_n(x+(r+14)*Math.cos(a))}" y2="${cx_n(y+(r+14)*Math.sin(a))}"/>`}return `<g stroke="#ffa000" stroke-width="4" stroke-linecap="round">${b}</g><circle cx="${x}" cy="${y}" r="${r}" fill="#ffca28" stroke="#f57f17" stroke-width="2"/>`};
 const cx_hat=(pts,c)=>`<g stroke="${c||'#1e88e5'}" stroke-width="3" stroke-linecap="round">`+pts.map(q=>`<line x1="${q[0]}" y1="${q[1]}" x2="${q[0]-4}" y2="${q[1]+10}"/>`).join('')+'</g>';
 const cx_tt=(k,x,y)=>{let b='';
  if(k==='nang')b=cx_troi(0,0,20);
  else if(k==='may')b=cx_may(12,-10,0.8,'#b0bec5','#607d8b')+cx_may(-4,8,1,'#eceff1','#78909c');
  else if(k==='mua')b=cx_may(0,-12,1.1,'#90a4ae','#546e7a')+cx_hat([[-20,10],[-6,14],[8,10],[22,14],[-13,26],[1,30],[15,26]]);
  else if(k==='gio')b=`<g fill="none" stroke="#29b6f6" stroke-width="5" stroke-linecap="round"><path d="M-40 -14 H10 a10 10 0 1 0 -10 -10"/><path d="M-40 2 H26 a10 10 0 1 1 -10 10"/><path d="M-32 18 H2 a8 8 0 1 1 -8 8"/></g><path d="M28 -30 q14 -2 14 12 q-14 2 -14 -12z" fill="#66bb6a" stroke="#2e7d32" stroke-width="1.5"/><path d="M24 -2 q12 -6 16 6 q-12 6 -16 -6z" fill="#9ccc65" stroke="#558b2f" stroke-width="1.5"/>`;
  else if(k==='giong')b=cx_may(0,-14,1.15,'#607d8b','#37474f')+`<polygon points="4,-2 -12,22 -1,22 -8,42 14,12 3,12 12,-2" fill="#ffeb3b" stroke="#f9a825" stroke-width="2" stroke-linejoin="round"/>`+cx_hat([[-24,8],[-18,24],[26,8],[22,24]]);
  else if(k==='bao'){let a='';for(let j=0;j<3;j++){const pts=[];for(let i=0;i<=24;i++){const t=i/24*1.9*Math.PI,r=7+t*4.6,an=t+j*2*Math.PI/3;pts.push(cx_n(r*Math.cos(an))+','+cx_n(r*Math.sin(an)))}a+=`<polyline points="${pts.join(' ')}" fill="none" stroke="#3949ab" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`}b=`<circle cx="0" cy="0" r="38" fill="#e8eaf6"/>`+a+`<circle cx="0" cy="0" r="7" fill="#fff" stroke="#3949ab" stroke-width="3"/>`}
  else if(k==='lanh')b=`<rect x="-22" y="-38" width="14" height="58" rx="7" fill="#fff" stroke="#546e7a" stroke-width="2"/><rect x="-18" y="2" width="6" height="22" fill="#1e88e5"/><circle cx="-15" cy="28" r="11" fill="#1e88e5" stroke="#546e7a" stroke-width="2"/>`+`<g stroke="#546e7a" stroke-width="1.5">${[-30,-22,-14,-6,2,10].map(t=>`<line x1="-8" y1="${t}" x2="-3" y2="${t}"/>`).join('')}</g>`+cx_bong(20,-16,13,'#29b6f6')+`<g fill="none" stroke="#81d4fa" stroke-width="3" stroke-linecap="round"><path d="M4 12 q8 -5 16 0 t16 0"/><path d="M4 24 q8 -5 16 0 t16 0"/></g>`;
  else if(k==='tuyet')b=cx_may(0,-18,1,'#e3f2fd','#64b5f6')+cx_bong(-16,12,8)+cx_bong(12,8,7)+cx_bong(-2,28,7)+`<path d="M-40 42 Q-22 32 -4 40 Q16 32 40 42 Z" fill="#fff" stroke="#90caf9" stroke-width="2"/>`;
  else return '';
  return `<g transform="translate(${x} ${y})">${b}</g>`};
 function cx_thoitiet(p){const items=cx_muc(p[0],cx_TT_MAP,10);const an=/^(an|ẩn|khong|không)$/i.test(String(p[1]||'').trim());return cx_luoi(items,cx_tt,cx_TT_TEN,an,116,100)}

 /* ---------- 3) giai đoạn phát triển của con người ---------- */
 const cx_GD_TEN=['Sơ sinh','Ấu thơ','Vị thành niên (dậy thì)','Trưởng thành','Tuổi già'];
 const cx_nguoi=(x,G,h,o)=>{const hr=h*(o.dau||0.13),skin='#ffcc80',sks='#e0a060';const hy=G-h+hr;const ty=hy+hr+1,hip=G-h*0.46,tw=h*0.27,lw=h*0.085;let b='';
  /* chân */b+=`<rect x="${cx_n(x-tw/2+1)}" y="${cx_n(hip-2)}" width="${cx_n(lw)}" height="${cx_n(G-hip+2)}" rx="2" fill="${o.quan}"/><rect x="${cx_n(x+tw/2-1-lw)}" y="${cx_n(hip-2)}" width="${cx_n(lw)}" height="${cx_n(G-hip+2)}" rx="2" fill="${o.quan}"/>`;
  b+=`<ellipse cx="${cx_n(x-tw/2+1+lw/2-1)}" cy="${cx_n(G)}" rx="${cx_n(lw*0.8)}" ry="2.5" fill="#5d4037"/><ellipse cx="${cx_n(x+tw/2-1-lw/2+1)}" cy="${cx_n(G)}" rx="${cx_n(lw*0.8)}" ry="2.5" fill="#5d4037"/>`;
  /* tay */b+=`<path d="M${cx_n(x-tw/2)} ${cx_n(ty+4)} L${cx_n(x-tw/2-h*0.05)} ${cx_n(hip+h*0.04)} M${cx_n(x+tw/2)} ${cx_n(ty+4)} L${cx_n(x+tw/2+h*0.05)} ${cx_n(hip+h*0.04)}" stroke="${o.ao}" stroke-width="${cx_n(lw*0.95)}" stroke-linecap="round"/>`;
  b+=`<circle cx="${cx_n(x-tw/2-h*0.05)}" cy="${cx_n(hip+h*0.05)}" r="${cx_n(lw*0.5)}" fill="${skin}"/><circle cx="${cx_n(x+tw/2+h*0.05)}" cy="${cx_n(hip+h*0.05)}" r="${cx_n(lw*0.5)}" fill="${skin}"/>`;
  /* thân */b+=`<rect x="${cx_n(x-tw/2)}" y="${cx_n(ty)}" width="${cx_n(tw)}" height="${cx_n(hip-ty+2)}" rx="${cx_n(tw*0.3)}" fill="${o.ao}" stroke="${o.aos}" stroke-width="1.5"/>`;
  if(o.gay)b+=`<path d="M${cx_n(x+tw/2+h*0.05)} ${cx_n(hip+h*0.05)} L${cx_n(x+tw/2+h*0.1)} ${cx_n(G)} M${cx_n(x+tw/2+h*0.05)} ${cx_n(hip+h*0.05)} q0 -6 -5 -6" stroke="#6d4c41" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  /* đầu */b+=`<circle cx="${x}" cy="${cx_n(hy)}" r="${cx_n(hr)}" fill="${skin}" stroke="${sks}" stroke-width="1.2"/>`;
  b+=`<path d="M${cx_n(x-hr)} ${cx_n(hy)} A${cx_n(hr)} ${cx_n(hr)} 0 0 1 ${cx_n(x+hr)} ${cx_n(hy)} Q${x} ${cx_n(hy-hr*0.45)} ${cx_n(x-hr)} ${cx_n(hy)}Z" fill="${o.toc}"/>`;
  b+=`<circle cx="${cx_n(x-hr*0.35)}" cy="${cx_n(hy+hr*0.1)}" r="${cx_n(Math.max(1.2,hr*0.1))}" fill="#3e2723"/><circle cx="${cx_n(x+hr*0.35)}" cy="${cx_n(hy+hr*0.1)}" r="${cx_n(Math.max(1.2,hr*0.1))}" fill="#3e2723"/><path d="M${cx_n(x-hr*0.3)} ${cx_n(hy+hr*0.45)} Q${x} ${cx_n(hy+hr*0.7)} ${cx_n(x+hr*0.3)} ${cx_n(hy+hr*0.45)}" stroke="#bf360c" stroke-width="1.3" fill="none"/>`;
  if(o.kinh)b+=`<g fill="none" stroke="#37474f" stroke-width="1.2"><circle cx="${cx_n(x-hr*0.35)}" cy="${cx_n(hy+hr*0.1)}" r="${cx_n(hr*0.28)}"/><circle cx="${cx_n(x+hr*0.35)}" cy="${cx_n(hy+hr*0.1)}" r="${cx_n(hr*0.28)}"/><line x1="${cx_n(x-hr*0.07)}" y1="${cx_n(hy+hr*0.1)}" x2="${cx_n(x+hr*0.07)}" y2="${cx_n(hy+hr*0.1)}"/></g>`;
  return b};
 const cx_sosinh=(x,G)=>`<ellipse cx="${x}" cy="${G-3}" rx="34" ry="4" fill="#e0e0e0"/>`+`<path d="M${x-26} ${G-6} Q${x-28} ${G-26} ${x-8} ${G-26} L${x+18} ${G-24} Q${x+26} ${G-16} ${x+18} ${G-6} Z" fill="#81d4fa" stroke="#0288d1" stroke-width="1.5"/><path d="M${x-6} ${G-25} q4 9 0 18 M${x+6} ${G-25} q4 9 0 18" stroke="#4fc3f7" stroke-width="1.5" fill="none"/>`+`<circle cx="${x-20}" cy="${G-21}" r="11" fill="#ffcc80" stroke="#e0a060" stroke-width="1.2"/><path d="M${x-28} ${G-26} q8 -9 16 -1" stroke="#6d4c41" stroke-width="2" fill="none"/><path d="M${x-24} ${G-20} q2 2 4 0 M${x-18} ${G-20} q2 2 4 0" stroke="#3e2723" stroke-width="1.2" fill="none"/><circle cx="${x-20}" cy="${G-15}" r="1.6" fill="#e57373"/>`;
 function cx_giaidoan(p){const s=String(p.join(':')||'').trim();const to={},hoi={};let tatQ=false;
  s.split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>{if(x==='?'){tatQ=true;return}let m=x.match(/^\?\s*=\s*(\d)$/);if(m){const i=+m[1];if(i>=1&&i<=5){to[i]=1;hoi[i]=1}return}m=x.match(/^(\d)$/);if(m){const i=+m[1];if(i>=1&&i<=5)to[i]=1}});
  const cw=112,W=5*cw+20,G=148,H=226;let b=MUI;
  const ND=[null,{h:58,dau:0.2,ao:'#ffb74d',aos:'#ef6c00',quan:'#1e88e5',toc:'#5d4037'},{h:86,dau:0.15,ao:'#66bb6a',aos:'#2e7d32',quan:'#37474f',toc:'#3e2723'},{h:104,dau:0.13,ao:'#5c6bc0',aos:'#283593',quan:'#455a64',toc:'#212121'},{h:98,dau:0.135,ao:'#bcaaa4',aos:'#6d4c41',quan:'#5d4037',toc:'#e0e0e0',kinh:1,gay:1}];
  for(let i=1;i<=5;i++){const x=10+(i-1)*cw+cw/2;if(to[i])b+=`<rect x="${x-cw/2+3}" y="6" width="${cw-6}" height="${H-12}" rx="10" fill="#e3f2fd" stroke="#1e88e5" stroke-width="2.5"/>`;
   b+=`<ellipse cx="${x}" cy="${G}" rx="40" ry="4" fill="#eeeeee"/>`;
   b+=i===1?cx_sosinh(x,G):cx_nguoi(x,G,ND[i-1].h,ND[i-1]);
   b+=T(x,26,String(i),'middle',`font-size="13" font-weight="bold" fill="${to[i]?'#1565c0':'#9e9e9e'}"`)}
  b+=AR(24,G+14,W-20,G+14);
  for(let i=1;i<=5;i++){const x=10+(i-1)*cw+cw/2;b+=cx_nhan(x,G+40,(tatQ||hoi[i])?'?':cx_GD_TEN[i-1],cw-14,13,to[i]?'fill="#0d47a1"':'')}
  return svg(W,H,b)}

 /* ---------- 4) tờ lịch tháng ---------- */
 function cx_lich(p){const th=String(p[0]==null?'':p[0]).trim(),q=cx_Q(th);const t=q?0:parseInt(th,10);if(!q&&!(t>=1&&t<=12&&/^\d+$/.test(th)))return '';
  let d1=parseInt(p[1],10),N=parseInt(p[2],10);if(!(d1>=2&&d1<=8)||!(N>=28&&N<=31))return '';
  if(t===2&&N>29)return '';if([4,6,9,11].indexOf(t)>=0&&N>30)return '';if([1,3,5,7,8,10,12].indexOf(t)>=0&&N!==31)return '';
  const kh={},hoi={};String(p[3]||'').split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>{let m=x.match(/^\?\s*=\s*(\d{1,2})$/);if(m){const d=+m[1];if(d>=1&&d<=N){kh[d]=1;hoi[d]=1}return}m=x.match(/^(\d{1,2})$/);if(m){const d=+m[1];if(d>=1&&d<=N)kh[d]=1}});
  const nam=/^\d{4}$/.test(String(p[4]||'').trim())?String(p[4]).trim():'';
  if(nam&&t){const y=+nam,d=new Date(Date.UTC(y,t-1,1)).getUTCDay();d1=d===0?8:d+1;N=new Date(Date.UTC(y,t,0)).getUTCDate();Object.keys(kh).forEach(k=>{if(+k>N){delete kh[k];delete hoi[k]}})}
  const off=d1-2,rows=Math.ceil((off+N)/7),cw=64,chh=42,x0=12,W=7*cw+24,yT=10,yH=58,yG=80,H=yG+rows*chh+12;
  let b=`<rect x="${x0-4}" y="${yT-4}" width="${7*cw+8}" height="${H-yT}" rx="10" fill="#fff" stroke="#b71c1c" stroke-width="2"/>`;
  b+=`<rect x="${x0-4}" y="${yT-4}" width="${7*cw+8}" height="46" rx="10" fill="#e53935"/><rect x="${x0-4}" y="${yT+26}" width="${7*cw+8}" height="16" fill="#e53935"/>`;
  const tA='THÁNG ',tB=nam?' NĂM '+nam:'',FS='font-size="22" font-weight="bold" fill="#fff"';
  if(!q)b+=T(W/2,yT+27,tA+t+tB,'middle',FS);
  else{const wA=cx_tw(tA,22,true),wB=cx_tw(tB,22,true),x1=W/2-(wA+30+wB)/2;b+=T(x1,yT+27,tA,'start',FS)+`<rect x="${cx_n(x1+wA)}" y="${yT+3}" width="30" height="30" rx="5" fill="#fff8e1" stroke="#f9a825" stroke-width="2" stroke-dasharray="4 3"/>`+T(x1+wA+15,yT+26,'?','middle','font-size="20" font-weight="bold" fill="#f57f17"')+(tB?T(x1+wA+34,yT+27,tB,'start',FS):'')}
  const TH=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
  b+=`<rect x="${x0}" y="${yH-12}" width="${7*cw}" height="30" fill="#ffebee"/>`;
  TH.forEach((s,i)=>{b+=T(x0+i*cw+cw/2,yH+8,s,'middle',`font-size="12.5" font-weight="bold" fill="${i===6?'#c62828':'#37474f'}"`)});
  for(let r=0;r<=rows;r++)b+=`<line x1="${x0}" y1="${yG+r*chh}" x2="${x0+7*cw}" y2="${yG+r*chh}" stroke="#bdbdbd" stroke-width="1"/>`;
  for(let c=0;c<=7;c++)b+=`<line x1="${x0+c*cw}" y1="${yG}" x2="${x0+c*cw}" y2="${yG+rows*chh}" stroke="#bdbdbd" stroke-width="1"/>`;
  for(let d=1;d<=N;d++){const k=off+d-1,r=Math.floor(k/7),c=k%7,x=x0+c*cw+cw/2,y=yG+r*chh+chh/2;
   if(hoi[d])b+=`<rect x="${x-14}" y="${y-13}" width="28" height="26" rx="5" fill="#fff8e1" stroke="#f9a825" stroke-width="2" stroke-dasharray="4 3"/>`+T(x,y+6,'?','middle','font-size="17" font-weight="bold" fill="#f57f17"');
   else b+=T(x,y+6,String(d),'middle',`font-size="17" font-weight="${kh[d]?'bold':'normal'}" fill="${c===6?'#c62828':'#212121'}"`);
   if(kh[d])b+=`<circle cx="${x}" cy="${y}" r="18" fill="none" stroke="#e53935" stroke-width="3"/>`}
  return svg(W,H,b)}

 // DANG_KY: camxuc:p=>cx_camxuc(p)
 // DANG_KY: thoitiet:p=>cx_thoitiet(p)
 // DANG_KY: giaidoan:p=>cx_giaidoan(p)
 // DANG_KY: lich:p=>cx_lich(p)


 /* ---- bộ sinh: toan ---- */
 /* ===== gen/toan.js — bộ sinh hình môn Toán (tiểu học) =====
   Cú pháp cuối cùng:
   1) sodo:<Tên>=<số phần>[:<nhãn>];<Tên>=<số phần>[:<nhãn>];...[;tong=<nhãn>][;hieu=<nhãn>]
        Sơ đồ đoạn thẳng giải toán có lời văn (1–4 đại lượng, mỗi đại lượng 1–20 phần bằng nhau).
        Mỗi đại lượng một đoạn chia vạch đều; <nhãn> ghi trong ngoặc phía trên đoạn (bỏ trống → không ngoặc).
        tong=<nhãn> → ngoặc lớn dọc bên phải bao tất cả các đoạn; hieu=<nhãn> → ngoặc trên phần chênh lệch
        giữa đoạn dài nhất và đoạn ngắn nhất (vẽ ở hàng đoạn ngắn, có vạch đứt gióng xuống/lên).
        Nhãn '?' → ô vàng có dấu ?. Không dùng ';' trong nhãn.
        vd  @img:sodo:Lan=3:24 quyển;Hoa=1:?;tong=?      @img:sodo:Bố=4:?;Con=1:?;hieu=27 tuổi
   2) hangso:<số>[:<tên hàng tô>]
        Bảng phân tích hàng: mỗi chữ số một ô, dưới tên hàng; số nguyên tới 12 chữ số (hàng đơn vị → trăm tỉ),
        phần thập phân tới 3 chữ số (phần mười, phần trăm, phần nghìn). Dấu thập phân là ',' (dấu '.' và
        khoảng trắng coi là dấu ngăn lớp, bị bỏ). Số nguyên ≥4 chữ số có thêm hàng "Lớp …"; số thập phân có
        hàng "Phần nguyên | Phần thập phân". Chữ số '?' → ô vàng. <tên hàng tô> có/không dấu, vd trăm, chuc nghin,
        phan-muoi → cột đó tô cam.  vd  @img:hangso:3 507 264:nghìn   @img:hangso:12,375:phần trăm   @img:hangso:4?8
   3) theso:<c>,<c>,...
        Hàng thẻ chữ số vuông bo góc chữ to (tối đa 16 thẻ, mỗi thẻ ≤3 kí tự, quá 8 thẻ tự xuống hàng).
        Thẻ '?' → thẻ vàng viền đứt.  vd  @img:theso:3,0,5,8   @img:theso:2,+,?,=,7
   4) binhchia:<dung tích>:<mức>[:l|ml]
        Ca/bình có vạch chia, mực nước xanh, số ghi ở vạch chính. Đơn vị mặc định l. Số thập phân viết 0,5 hoặc 0.5.
        <mức> = số → nước tới mức đó, có mũi tên ghi giá trị;  '?<số>' (vd ?3) → nước tới mức đó, ô ghi "? l";
        '?' → bình rỗng kèm ô "? l".  vd  @img:binhchia:5:3:l   @img:binhchia:1000:?600:ml   @img:binhchia:2:1,5
   ============================================================ */
 const toan_tw=(s,fs,bold)=>{let w=0;for(const ch of String(s).normalize('NFC')){const c=ch.normalize('NFD')[0];if(/[mwMW]/.test(c))w+=0.86;else if(/[A-Z]/.test(c))w+=0.70;else if(/[ijl.,;:!'|]/.test(c))w+=0.30;else if(/[ftr ]/.test(c))w+=0.36;else if(/[0-9?]/.test(c))w+=0.56;else w+=0.57}return w*fs*(bold?1.08:1)};
 const toan_Q=s=>String(s).trim()==='?';
 const toan_f=n=>(+n).toFixed(1).replace(/\.0$/,'');
 const toan_khongdau=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().replace(/[^a-z]/g,'');
 const toan_so=s=>{s=String(s).trim().replace(',','.');return /^\d+(\.\d+)?$/.test(s)?+s:NaN};
 const toan_vn=n=>{const r=Math.round(n*1000)/1000;return String(r).replace('.',',')};
 /* ngoặc nhọn ngang từ x1→x2 tại y, đỉnh chĩa theo d (-1 lên, 1 xuống) */
 const toan_ngoacN=(x1,x2,y,d,col)=>{const h=9,r=Math.min(8,(x2-x1)/4),m=(x1+x2)/2,yh=y+d*h/2,yt=y+d*h;
  return `<path d="M${toan_f(x1)} ${y} Q${toan_f(x1)} ${toan_f(yh)} ${toan_f(x1+r)} ${toan_f(yh)} L${toan_f(m-r)} ${toan_f(yh)} Q${toan_f(m)} ${toan_f(yh)} ${toan_f(m)} ${toan_f(yt)} Q${toan_f(m)} ${toan_f(yh)} ${toan_f(m+r)} ${toan_f(yh)} L${toan_f(x2-r)} ${toan_f(yh)} Q${toan_f(x2)} ${toan_f(yh)} ${toan_f(x2)} ${y}" fill="none" stroke="${col}" stroke-width="1.8"/>`};
 /* ngoặc nhọn dọc từ y1→y2 tại x, đỉnh chĩa sang phải */
 const toan_ngoacD=(x,y1,y2,col)=>{const w=12,r=Math.min(10,(y2-y1)/4),m=(y1+y2)/2,xh=x+w/2,xt=x+w;
  return `<path d="M${x} ${toan_f(y1)} Q${toan_f(xh)} ${toan_f(y1)} ${toan_f(xh)} ${toan_f(y1+r)} L${toan_f(xh)} ${toan_f(m-r)} Q${toan_f(xh)} ${toan_f(m)} ${toan_f(xt)} ${toan_f(m)} Q${toan_f(xh)} ${toan_f(m)} ${toan_f(xh)} ${toan_f(m+r)} L${toan_f(xh)} ${toan_f(y2-r)} Q${toan_f(xh)} ${toan_f(y2)} ${x} ${toan_f(y2)}" fill="none" stroke="${col}" stroke-width="2"/>`};
 /* nhãn: '?' → ô vàng; ngược lại chữ đậm. anchor middle/start */
 const toan_nhan=(x,y,s,col,a)=>{a=a||'middle';if(toan_Q(s)){const bx=a==='start'?x:x-13;return `<rect x="${toan_f(bx)}" y="${toan_f(y-17)}" width="26" height="22" rx="4" fill="#fff8e1" stroke="#f9a825" stroke-width="2" stroke-dasharray="4 3"/>`+T(bx+13,y-1,'?','middle','font-size="16" font-weight="bold" fill="#f57f17"')}
  return T(x,y,s,a,`font-size="14" font-weight="bold" fill="${col}"`)};
 const toan_nhanW=s=>toan_Q(s)?26:toan_tw(s,14,1);

 /* ---------- 1) sơ đồ đoạn thẳng ---------- */
 function toan_sodo(p){if(!Array.isArray(p))return '';const segs=p.join(':').split(';').map(s=>s.trim()).filter(Boolean);if(!segs.length)return '';
  const R=[];let tong=null,hieu=null;
  for(const sg of segs){const i=sg.indexOf('=');if(i<1)return '';const ten=sg.slice(0,i).trim(),rest=sg.slice(i+1);
   const kd=toan_khongdau(ten);if(kd==='tong'){tong=rest.trim();continue}if(kd==='hieu'){hieu=rest.trim();continue}
   const j=rest.indexOf(':');const nS=(j<0?rest:rest.slice(0,j)).trim(),lb=j<0?'':rest.slice(j+1).trim();
   if(!/^\d+$/.test(nS))return '';const n=+nS;if(n<1||n>20||ten.length>14||lb.length>24)return '';R.push({ten,n,lb})}
  if(!R.length||R.length>4)return '';if(tong!==null&&(tong===''||tong.length>24))tong=null;if(hieu!==null&&(hieu===''||hieu.length>24))hieu=null;
  const P=Math.max(...R.map(r=>r.n)),nameW=Math.max(...R.map(r=>toan_tw(r.ten+':',15,1))),x0=Math.round(16+nameW+12);
  const rightM=tong!==null?24+toan_nhanW(tong)+14:24;
  const u=Math.max(14,Math.min(52,(620-x0-rightM)/P));
  const ends=R.map(r=>x0+r.n*u);
  let minLbl=0;R.forEach(r=>{if(r.lb)minLbl=Math.max(minLbl,toan_nhanW(r.lb)+10)});
  const W=Math.round(Math.max(x0+P*u+rightM,x0+minLbl+20));
  const COL=[['#bbdefb','#1565c0'],['#ffcdd2','#c62828'],['#c8e6c9','#2e7d32'],['#ffe0b2','#e65100']];
  const rowH=72,top=10,bh=16;const by=i=>top+44+i*rowH;const H=top+R.length*rowH+8;
  let b='';
  /* hiệu */
  let iL=-1,iS=-1;if(hieu!==null&&R.length>=2){iL=0;iS=0;R.forEach((r,i)=>{if(r.n>R[iL].n)iL=i;if(r.n<R[iS].n)iS=i});if(R[iL].n===R[iS].n){iL=-1;iS=-1}}
  R.forEach((r,i)=>{const y=by(i),[fl,st]=COL[i%4],xe=ends[i];
   b+=T(16,y+bh/2+5,r.ten+':','start',`font-size="15" font-weight="bold" fill="#263238"`);
   b+=`<rect x="${x0}" y="${y}" width="${toan_f(r.n*u)}" height="${bh}" fill="${fl}" stroke="${st}" stroke-width="2"/>`;
   for(let k=0;k<=r.n;k++){const x=toan_f(x0+k*u);b+=`<line x1="${x}" y1="${y-5}" x2="${x}" y2="${y+bh+5}" stroke="${st}" stroke-width="2"/>`}
   if(r.lb){b+=toan_ngoacN(x0,xe,y-8,-1,st);let lx=(x0+xe)/2;const lw=toan_nhanW(r.lb);lx=Math.max(lx,x0+lw/2);b+=toan_nhan(lx,y-23,r.lb,st)}});
  if(iL>=0){const yS=by(iS),yL=by(iL),xs=ends[iS],xl=ends[iL];
   b+=`<line x1="${toan_f(xl)}" y1="${toan_f(iS<iL?yS-14:yL+bh+5)}" x2="${toan_f(xl)}" y2="${toan_f(iS<iL?yL-5:yS+bh)}" stroke="#6a1b9a" stroke-width="1.5" stroke-dasharray="5 4"/>`;
   b+=`<line x1="${toan_f(xs)}" y1="${yS+bh/2}" x2="${toan_f(xl)}" y2="${yS+bh/2}" stroke="#6a1b9a" stroke-width="1.5" stroke-dasharray="2 4"/>`;
   b+=toan_ngoacN(xs,xl,yS-8,-1,'#6a1b9a');b+=toan_nhan((xs+xl)/2,yS-23,hieu,'#6a1b9a')}
  const Hh=H;
  if(tong!==null){const xb=Math.max(...ends)+12,y1=by(0)-4,y2=by(R.length-1)+bh+4;b+=toan_ngoacD(xb,y1,y2,'#4527a0');b+=toan_nhan(xb+18,(y1+y2)/2+6,tong,'#4527a0','start')}
  return svg(W,Hh,b)}

 /* ---------- 2) bảng phân tích hàng ---------- */
 const toan_HANG=['đơn vị','chục','trăm','nghìn','chục nghìn','trăm nghìn','triệu','chục triệu','trăm triệu','tỉ','chục tỉ','trăm tỉ'];
 const toan_HANGTP=['phần mười','phần trăm','phần nghìn'];
 const toan_LOP=['Lớp đơn vị','Lớp nghìn','Lớp triệu','Lớp tỉ'];
 function toan_hangso(p){if(!Array.isArray(p)||!p.length)return '';let s=String(p[0]).replace(/[.\s]/g,'');const parts=s.split(',');if(parts.length>2)return '';
  let [ip,dp]=[parts[0],parts.length>1?parts[1]:null];if(!/^[0-9?]{1,12}$/.test(ip))return '';if(dp!==null&&!/^[0-9?]{1,3}$/.test(dp))return '';
  if(ip.length>1&&ip[0]==='0')ip=ip.replace(/^0+(?=.)/,'');
  const tk=p.length>1?toan_khongdau(p.slice(1).join(':')):'';
  const cols=[];for(let i=ip.length-1;i>=0;i--)cols.push({ten:toan_HANG[i],c:ip[ip.length-1-i],lop:Math.floor(i/3),tp:false});
  if(dp!==null)for(let i=0;i<dp.length;i++)cols.push({ten:toan_HANGTP[i],c:dp[i],tp:true});
  const n=cols.length,cw=Math.max(46,Math.min(64,600/n)),x0=14;
  const showLop=dp===null&&ip.length>=4,showTP=dp!==null;const hTop=(showLop||showTP)?28:0;
  const yT=40,yH=yT+hTop,hH=46,yC=yH+hH,hC=56,W=Math.round(x0*2+n*cw),H=yC+hC+14;
  /* tiêu đề: số viết có ngăn lớp */
  let num='';for(let i=0;i<ip.length;i++){num+=ip[i];const r=ip.length-1-i;if(r>0&&r%3===0)num+=' '}if(dp!==null)num+=','+dp;
  let b=T(W/2,26,'Số: '+num,'middle','font-size="17" font-weight="bold" fill="#0d47a1"');
  const LC=['#e3f2fd','#e8f5e9','#fce4ec','#ede7f6'];
  if(showLop){let i=0;while(i<n){const l=cols[i].lop;let j=i;while(j<n&&cols[j].lop===l)j++;const x=x0+i*cw,w=(j-i)*cw;b+=`<rect x="${toan_f(x)}" y="${yT}" width="${toan_f(w)}" height="${hTop}" fill="${LC[l%4]}" stroke="#455a64" stroke-width="1.5"/>`+T(x+w/2,yT+19,(j-i)*cw<70?toan_LOP[l].replace('Lớp ','Lớp '):toan_LOP[l],'middle',`font-size="${w<90?11:13}" font-weight="bold" fill="#37474f"`);i=j}}
  if(showTP){const ni=ip.length,nd=n-ni;b+=`<rect x="${x0}" y="${yT}" width="${toan_f(ni*cw)}" height="${hTop}" fill="#e3f2fd" stroke="#455a64" stroke-width="1.5"/>`+T(x0+ni*cw/2,yT+19,ni*cw<84?'P. nguyên':'Phần nguyên','middle',`font-size="${ni*cw<84?11:13}" font-weight="bold" fill="#37474f"`);
   b+=`<rect x="${toan_f(x0+ni*cw)}" y="${yT}" width="${toan_f(nd*cw)}" height="${hTop}" fill="#fff3e0" stroke="#455a64" stroke-width="1.5"/>`+T(x0+ni*cw+nd*cw/2,yT+19,nd*cw<110?'P. thập phân':'Phần thập phân','middle',`font-size="${nd*cw<110?11:13}" font-weight="bold" fill="#37474f"`)}
  cols.forEach((c,i)=>{const x=x0+i*cw,hl=tk&&toan_khongdau(c.ten)===tk,q=c.c==='?';
   b+=`<rect x="${toan_f(x)}" y="${yH}" width="${toan_f(cw)}" height="${hH}" fill="${hl?'#ffcc80':(c.tp?'#fff8e1':'#eceff1')}" stroke="#455a64" stroke-width="1.5"/>`;
   const ws=c.ten.split(' ');const fsz=cw<52?11:12;const tx=s=>s.charAt(0).toUpperCase()+s.slice(1);
   if(ws.length===1)b+=T(x+cw/2,yH+hH/2+5,tx(c.ten),'middle',`font-size="${fsz}" font-weight="bold" fill="#263238"`);
   else b+=T(x+cw/2,yH+19,tx(ws[0]),'middle',`font-size="${fsz}" font-weight="bold" fill="#263238"`)+T(x+cw/2,yH+35,ws.slice(1).join(' '),'middle',`font-size="${fsz}" font-weight="bold" fill="#263238"`);
   b+=`<rect x="${toan_f(x)}" y="${yC}" width="${toan_f(cw)}" height="${hC}" fill="${q?'#fff8e1':(hl?'#ffe0b2':'#fff')}" stroke="#455a64" stroke-width="1.5"/>`;
   b+=T(x+cw/2,yC+hC/2+11,c.c,'middle',`font-size="30" font-weight="bold" fill="${q?'#f57f17':(hl?'#e65100':'#1a237e')}"`)});
  cols.forEach((c,i)=>{if(tk&&toan_khongdau(c.ten)===tk){const x=x0+i*cw;b+=`<rect x="${toan_f(x)}" y="${yH}" width="${toan_f(cw)}" height="${hH+hC}" fill="none" stroke="#e65100" stroke-width="3.5"/>`}});
  if(dp!==null){const xc=x0+ip.length*cw;b+=`<circle cx="${toan_f(xc)}" cy="${yC+hC-10}" r="4.5" fill="#c62828"/>`}
  b+=`<rect x="${x0}" y="${yT}" width="${toan_f(n*cw)}" height="${yC+hC-yT}" fill="none" stroke="#263238" stroke-width="2"/>`;
  return svg(W,H,b)}

 /* ---------- 3) thẻ chữ số ---------- */
 function toan_theso(p){if(!Array.isArray(p))return '';const L=p.join(':').split(',').map(s=>s.trim()).filter(s=>s!=='');if(!L.length||L.length>16||L.some(s=>s.length>3))return '';
  const per=Math.min(8,L.length),rows=Math.ceil(L.length/per),mxl=Math.max(...L.map(s=>s.length));
  const cw=mxl>=3?82:(mxl===2?68:60),ch=70,g=12,W=per*cw+(per-1)*g+28,H=rows*ch+(rows-1)*g+28;
  const C=[['#e3f2fd','#1565c0'],['#fce4ec','#ad1457'],['#e8f5e9','#2e7d32'],['#fff3e0','#e65100'],['#ede7f6','#4527a0']];
  let b='';L.forEach((s,i)=>{const r=Math.floor(i/per),c=i%per,x=14+c*(cw+g),y=14+r*(ch+g),q=toan_Q(s);const [fl,st]=C[i%5];
   b+=`<rect x="${x+3}" y="${y+4}" width="${cw}" height="${ch}" rx="12" fill="#cfd8dc"/>`;
   b+=`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="12" fill="${q?'#fff8e1':fl}" stroke="${q?'#f9a825':st}" stroke-width="2.5"${q?' stroke-dasharray="7 4"':''}/>`;
   const fs=s.length>=3?30:40;b+=T(x+cw/2,y+ch/2+fs*0.36,s,'middle',`font-size="${fs}" font-weight="bold" fill="${q?'#f57f17':st}"`)});
  return svg(W,H,b)}

 /* ---------- 4) ca/bình có vạch chia ---------- */
 function toan_binhchia(p){if(!Array.isArray(p)||p.length<2)return '';const cap=toan_so(p[0]);if(!(cap>0)||cap>10000)return '';
  let ms=String(p[1]).trim(),hoi=false,lv=null;if(ms==='?'){hoi=true}else{if(ms[0]==='?'){hoi=true;ms=ms.slice(1)}lv=toan_so(ms);if(isNaN(lv)||lv<0||lv>cap+1e-9)return ''}
  const dv=p.length>2&&String(p[2]).trim().toLowerCase()==='ml'?'ml':'l';
  const ST=[0.1,0.2,0.25,0.5,1,2,5,10,20,25,50,100,200,250,500,1000,2000,2500,5000];
  const isM=(a,s)=>Math.abs(a/s-Math.round(a/s))<1e-6;
  const chon=ok=>{let best=null,bs=1e9;for(const s of ST){const n=cap/s;if(n<2||n>10||!isM(cap,s)||!ok(s))continue;const sc=Math.abs(n-6)+(/25/.test(String(s))?0.5:0);if(sc<bs){bs=sc;best=s}}return best||ST.find(s=>cap/s<=10&&isM(cap,s)&&ok(s))};
  let step=chon(s=>lv===null||isM(lv,s));
  let minor=null;if(!step){step=chon(()=>true);if(!step)return '';minor=ST.slice().reverse().find(s=>s<step&&isM(step,s)&&cap/s<=40&&(lv===null||isM(lv,s)));if(!minor)minor=ST.slice().reverse().find(s=>s<step&&isM(step,s)&&cap/s<=40)}
  if(!minor){const m=step/2;if(cap/m<=20)minor=m}
  const nM=Math.round(cap/step);const hGr=Math.max(150,Math.min(260,nM*30));
  const lblW=Math.max(toan_tw(toan_vn(cap)+' '+dv,13,1),toan_tw(toan_vn(step)+' '+dv,13,1))+10;
  const x0=Math.round(16+lblW),bw=110,yTop=46,yBot=yTop+hGr,yZero=yBot,Y=v=>yZero-(v/cap)*hGr;
  const W=Math.round(x0+bw+40+130),H=yBot+40;
  let b='';
  /* tay cầm + thân ca */
  b+=`<path d="M${x0+bw} ${yTop+26} Q${x0+bw+40} ${yTop+26} ${x0+bw+40} ${yTop+70} L${x0+bw+40} ${yTop+Math.min(hGr-30,130)} Q${x0+bw+40} ${yTop+Math.min(hGr-30,130)+30} ${x0+bw} ${yTop+Math.min(hGr-30,130)+30}" fill="none" stroke="#90a4ae" stroke-width="9" stroke-linecap="round"/>`;
  const body=`M${x0-8} ${yTop-22} L${x0} ${yTop-12} L${x0} ${yBot} Q${x0} ${yBot+12} ${x0+12} ${yBot+12} L${x0+bw-12} ${yBot+12} Q${x0+bw} ${yBot+12} ${x0+bw} ${yBot} L${x0+bw} ${yTop-22} Z`;
  b+=`<path d="${body}" fill="#f5fbff" stroke="#78909c" stroke-width="2.5" stroke-linejoin="round"/>`;
  /* nước */
  if(lv!==null&&lv>0){const yw=Y(lv);b+=`<path d="M${x0+1.2} ${toan_f(yw)} L${x0+bw-1.2} ${toan_f(yw)} L${x0+bw-1.2} ${yBot} Q${x0+bw-1.2} ${yBot+10.8} ${x0+bw-12} ${yBot+10.8} L${x0+12} ${yBot+10.8} Q${x0+1.2} ${yBot+10.8} ${x0+1.2} ${yBot} Z" fill="#4fc3f7" fill-opacity="0.85"/>`+`<line x1="${x0+1.2}" y1="${toan_f(yw)}" x2="${x0+bw-1.2}" y2="${toan_f(yw)}" stroke="#0277bd" stroke-width="2.5"/>`}
  /* vạch chia */
  if(minor){const nm=Math.round(cap/minor);for(let k=1;k<nm;k++){const v=k*minor;if(isM(v,step))continue;const y=toan_f(Y(v));b+=`<line x1="${x0}" y1="${y}" x2="${x0+14}" y2="${y}" stroke="#37474f" stroke-width="1.5"/>`}}
  for(let k=1;k<=nM;k++){const v=k*step,y=Y(v);b+=`<line x1="${x0}" y1="${toan_f(y)}" x2="${x0+28}" y2="${toan_f(y)}" stroke="#263238" stroke-width="2.5"/>`+T(x0-6,y+5,toan_vn(v)+' '+dv,'end','font-size="13" font-weight="bold" fill="#263238"')}
  b+=T(x0-6,yZero+5,'0','end','font-size="13" fill="#546e7a"');
  /* mũi tên + nhãn mực nước */
  const ax=x0+bw+52,yA=lv!==null?Y(lv):yTop+hGr/2;
  b+=`<line x1="${ax}" y1="${toan_f(yA)}" x2="${x0+bw+8}" y2="${toan_f(yA)}" stroke="#c62828" stroke-width="2"/><polygon points="${x0+bw+3},${toan_f(yA)} ${x0+bw+13},${toan_f(yA-5)} ${x0+bw+13},${toan_f(yA+5)}" fill="#c62828"/>`;
  if(hoi)b+=`<rect x="${ax+4}" y="${toan_f(yA-16)}" width="62" height="30" rx="5" fill="#fff8e1" stroke="#f9a825" stroke-width="2" stroke-dasharray="5 3"/>`+T(ax+35,yA+6,'? '+dv,'middle','font-size="17" font-weight="bold" fill="#f57f17"');
  else b+=T(ax+6,yA+6,toan_vn(lv)+' '+dv,'start','font-size="17" font-weight="bold" fill="#c62828"');
  b+=T(x0+bw/2,H-8,'Ca '+toan_vn(cap)+' '+dv,'middle','font-size="13" fill="#455a64"');
  return svg(W,H,b)}

 // DANG_KY: sodo:p=>toan_sodo(p)
 // DANG_KY: hangso:p=>toan_hangso(p)
 // DANG_KY: theso:p=>toan_theso(p)
 // DANG_KY: binhchia:p=>toan_binhchia(p)


 /* ---- bộ sinh: tin ---- */
 /* ===== gen/tin.js — bộ sinh hình môn Tin học & Công nghệ (tiểu học) =====
   Cú pháp cuối cùng (spec tối đa 400 kí tự; mọi '?' → ô trống viền đứt tô vàng để HS điền):
   1) khoilenh:<dòng>|<dòng>|...
        Chồng khối lệnh lập trình trực quan dạng mảnh ghép (màu chung chung, không logo).
        Dòng 'E:<chữ>'  khối sự kiện (mũ)                vd E:khi bấm cờ
             'L:<chữ>{' khối lặp bao các lệnh con         vd L:lặp lại 4 lần{
             'N:<chữ>{' khối nếu bao các lệnh con          vd N:nếu chạm cạnh thì{
             'K:<chữ>{' nhánh 'nếu không' — đứng ngay sau '}' của khối N sẽ ghép thành khối nếu…thì…nếu không
             '}'        đóng khối bao gần nhất (thiếu '}' thì tự đóng ở cuối)
             còn lại là lệnh thường; màu tự nhận theo từ khoá, hoặc ghi tiền tố nhóm:
             M: chuyển động (xanh dương)  H: hiển thị (tím)  A: âm thanh (hồng)  C: cảm biến (xanh nhạt)
             B: biến (cam đậm)  P: bút vẽ (xanh lục)  T: phép toán (lục nhạt)  X: điều khiển (cam: chờ, dừng…)
        Trong chữ: số đứng riêng, '?' đứng riêng, hoặc '(...)' → ô nhập trắng bầu dục. Dòng chỉ là '?' → khối trống '?'.
        vd @img:khoilenh:E:khi bấm cờ|L:lặp lại 4 lần{|di chuyển 100 bước|xoay ? độ|}
   2) banphim:<phím,phím,...>[:hangcoso|:ngon]
        Bàn phím giản lược: hàng Esc/F1–F12, hàng số, Q…P, A…L, Z…M, hàng phím cách (+ cụm mũi tên). Gờ nổi ở F, J.
        Phím nêu được tô cam. Tên phím: chữ/số/dấu (A, F, J, 1, ;, /), Enter, Space|cach, Shift, Backspace|xoa,
        Tab, Caps|CapsLock, Ctrl, Alt, Esc, F1..F12, Len|Xuong|Trai|Phai (mũi tên). '?<phím>' → phím đó tô vàng, nhãn thay bằng '?'.
        ':hangcoso' tô xanh hàng cơ sở A S D F J K L ;   ':ngon' tô màu vùng phím theo ngón tay + chú thích.
        Danh sách phím có thể để trống: @img:banphim::ngon
        vd @img:banphim:Enter,Space   @img:banphim:F,J:hangcoso   @img:banphim:?Shift
   3) cuaso:<tiêu đề>:<thẻ1,thẻ2,...>:<mục tô,...>
        Khung cửa sổ phần mềm chung: thanh tiêu đề + 3 nút (thu nhỏ, phóng to, đóng), dải thẻ, dải lệnh, vùng làm việc, thanh trạng thái.
        <tiêu đề> = chữ bất kì, hoặc mẫu: vanban | trinhchieu | dohoa | thumuc (tự có tiêu đề, thẻ, nút, vùng làm việc phù hợp).
        <thẻ> bỏ trống → thẻ mặc định của mẫu. Thẻ '?' → thẻ trống '?'.
        <mục tô> (cách nhau ','): tên thẻ | 'Thẻ>Nút' (mở thẻ đó và tô nút trên dải lệnh) | tên nút (B, I, U, cantrai, cangiua,
          canphai, canđeu, but, tay, to mau, chu, hinh… hoặc chữ bất kì) | dong | phongto | thunho | tieude | vunglamviec | thanhcuon | trangthai.
          Thêm '=<nhãn>' → gắn số/nhãn đỏ chỉ vào mục đó (vd dong=1). Nút '?' → nút trống '?'.
        vd @img:cuaso:trinhchieu:Trang đầu,Chèn,Chuyển trang:Chuyển trang>Xem trước
   4) caythumuc:<Gốc>(<Con1>(<Cháu>,<tep.txt>),<Con2>)
        Cây thư mục thụt mức, nối bằng đường gấp khúc. Có con hoặc không có đuôi → thư mục vàng; tên có đuôi (.txt, .docx, .png…) → tệp trắng.
        Gốc dạng 'D:' / 'Ổ D:' → biểu tượng ổ đĩa. Tên '?' → ô trống '?'. Tối đa 40 mục, 6 mức.
        vd @img:caythumuc:D:(Học tập(Lop4A(bai1.docx,?),Ảnh),Trò chơi)
   ============================================================ */
 const tin_tw=(s,fs,bold)=>{let w=0;for(const ch of String(s).normalize('NFC')){const c=ch.normalize('NFD')[0];if(/[mwMW]/.test(c))w+=0.86;else if(/[A-Z]/.test(c))w+=0.70;else if(/[ijlĩ.,;:!'|]/.test(c)||c==='ı')w+=0.30;else if(/[ftr ()\[\]]/.test(c))w+=0.36;else if(/[0-9]/.test(c))w+=0.56;else if(c==='?')w+=0.56;else w+=0.57}return w*fs*(bold?1.08:1)};
 const tin_Q=s=>String(s).trim()==='?';
 const tin_kd=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().replace(/[\s_\-]+/g,'');
 const tin_f=n=>(+n).toFixed(1);
 const tin_T=(x,y,t,a,ex)=>{ex=ex||'';return `<text x="${x}" y="${y}" text-anchor="${a||'middle'}"${/\bfill=/.test(ex)?'':' fill="#000"'} ${ex}>${ESC(t)}</text>`}; /* như T nhưng không trùng thuộc tính fill */
 const tin_ln=(x1,y1,x2,y2,ex)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${ex||'stroke="#000" stroke-width="2"'}/>`; /* không trùng thuộc tính stroke */
 const tin_qbox=(x,y,w,h,rx)=>`<rect x="${tin_f(x)}" y="${tin_f(y)}" width="${tin_f(w)}" height="${tin_f(h)}" rx="${rx==null?6:rx}" fill="#fff8e1" stroke="#f9a825" stroke-width="2" stroke-dasharray="6 4"/>`;
 const tin_qm=(x,y,fs)=>tin_T(tin_f(x),tin_f(y),'?','middle',`font-size="${fs}" font-weight="bold" fill="#f57f17"`);
 const tin_cut=(s,n)=>{s=String(s);return s.length>n?s.slice(0,n-1)+'…':s};
 /* thu nhỏ khi rộng quá 640 */
 const tin_fit=(W,H,b)=>{W=Math.ceil(W);H=Math.ceil(H);if(W<=640)return svg(W,H,b);const k=640/W;return svg(640,Math.ceil(H*k),`<g transform="scale(${k.toFixed(4)})">${b}</g>`)};

 /* ---------- 1) khối lệnh ---------- */
 const tin_NHOM={E:['#ffbf00','#c79400','#fff'],X:['#ffab19','#cf8b17','#fff'],M:['#4c97ff','#3373cc','#fff'],H:['#9966ff','#774dcb','#fff'],A:['#cf63cf','#bd42bd','#fff'],
  C:['#5cb1d6','#2e8eb8','#fff'],B:['#ff8c1a','#db6e00','#fff'],P:['#0fbd8c','#0b8e69','#fff'],T:['#59c059','#389438','#fff']};
 const tin_doanNhom=t=>{const k=' '+String(t).toLowerCase()+' ';
  if(/(lặp|nếu|chờ|đợi|dừng|bản sao|mãi mãi|cho đến khi)/.test(k))return 'X';
  if(/(đặt x|đặt y|thay đổi x|thay đổi y|tọa độ|toạ độ|di chuyển|xoay|quay|đi tới|đi đến|lướt|bước|hướng|nảy|tiến|lùi|rẽ)/.test(k))return 'M';
  if(/(bút|vẽ|đóng dấu|xóa tất cả|xoá tất cả|nét)/.test(k))return 'P';
  if(/(biến|đặt .* thành|thay đổi .* một lượng|danh sách)/.test(k))return 'B';
  if(/(âm thanh|phát |nốt|âm lượng|nhạc|kêu|tiếng)/.test(k))return 'A';
  if(/(hỏi|chạm|phím|chuột|bấm giờ|khoảng cách|trả lời)/.test(k))return 'C';
  if(/(nói|nghĩ|hiện|ẩn|trang phục|phông nền|kích thước|hiệu ứng|màu)/.test(k))return 'H';
  if(/( cộng | trừ | nhân | chia |ngẫu nhiên| [+\-*\/<>=] )/.test(k))return 'T';
  return 'M'};
 const tin_tok=s=>{const out=[];const re=/\(([^)]*)\)|\[([^\]]*)\]/g;let i=0,m;const plain=t=>{t.split(/\s+/).filter(Boolean).forEach(w=>{if(w==='?'||/^-?\d+([.,]\d+)?$/.test(w))out.push({k:'s',v:w});else{const l=out[out.length-1];if(l&&l.k==='w')l.v+=' '+w;else out.push({k:'w',v:w})}})};
  while((m=re.exec(s))){plain(s.slice(i,m.index));out.push({k:'s',v:(m[1]!=null?m[1]:m[2]).trim()||' '});i=re.lastIndex}plain(s.slice(i));return out};
 const tin_lblW=tk=>{let w=10;tk.forEach(t=>{w+=(t.k==='w'?tin_tw(t.v,13,1):Math.max(26,tin_tw(t.v,12,0)+16))+5});return w+7};
 const tin_lbl=(x,cy,tk,tc)=>{let b='',cx=x+10;tk.forEach(t=>{if(t.k==='w'){b+=tin_T(tin_f(cx),tin_f(cy+4.5),t.v,'start',`font-size="13" font-weight="bold" fill="${tc}"`);cx+=tin_tw(t.v,13,1)+5}
   else{const w=Math.max(26,tin_tw(t.v,12,0)+16),q=tin_Q(t.v);b+=`<rect x="${tin_f(cx)}" y="${tin_f(cy-10)}" width="${tin_f(w)}" height="20" rx="10" fill="${q?'#fff59d':'#fff'}" stroke="${q?'#f57f17':'rgba(0,0,0,0.25)'}" stroke-width="${q?1.5:1}"/>`+tin_T(tin_f(cx+w/2),tin_f(cy+4.5),t.v,'middle',`font-size="12" ${q?'font-weight="bold" fill="#e65100"':'fill="#333"'}`);cx+=w+5}});return b};
 const tin_np=(x,y)=>`H${tin_f(x+10)} l4 5 H${tin_f(x+26)} l4 -5`; /* khấc trên (trái → phải) */
 const tin_bp=(x,y)=>`H${tin_f(x+30)} l-4 5 H${tin_f(x+14)} l-4 -5`; /* mấu dưới (phải → trái) */
 function tin_khoilenh(p){if(!Array.isArray(p))return '';const s=p.join(':');const L=s.split('|').map(x=>x.trim()).filter(Boolean).slice(0,30);if(!L.length)return '';
  const root=[];const st=[root];let n=0;
  for(let ln of L){while(ln[0]==='}'){if(st.length>1)st.pop();ln=ln.slice(1).trim()}if(!ln)continue;
   let open=false;if(/\{\s*$/.test(ln)){open=true;ln=ln.replace(/\{\s*$/,'').trim();if(!ln)continue}
   const m=ln.match(/^([A-Za-z]):(.*)$/);let t=m?m[1].toUpperCase():'',tx=(m?m[2]:ln).trim();if(tx==='')tx=t==='K'?'nếu không':'?';
   const cur=st[st.length-1];if(++n>30)break;
   if(t==='K'){const last=cur[cur.length-1];if(last&&last.t==='N'&&!last.els){last.els=[];last.etx=tx;if(st.length<7)st.push(last.els);continue}t='N'}
   const g=t==='E'?'E':(t==='L'||t==='N')?'X':own(tin_NHOM,t)?t:tin_doanNhom(tx);
   const nd={t:t==='E'?'E':(t==='L'||t==='N')?t:'S',tx,g,tk:tin_tok(tx)};if(nd.t==='S'&&open)nd.t='L';
   cur.push(nd);if(nd.t==='L'||nd.t==='N'){nd.kids=[];if(st.length<7)st.push(nd.kids)}}
  if(!root.length)return '';
  const BH=36,ARM=22,MID=30;let maxX=0,b='';
  const lay=(list,x,y)=>{list.forEach((nd,i)=>{const q=tin_Q(nd.tx),c=tin_NHOM[nd.g]||tin_NHOM.M,fill=q?'#fff8e1':c[0],stk=q?'#f9a825':c[1],dash=q?' stroke-dasharray="6 4"':'';
    const w=Math.max(nd.t==='E'?130:(nd.kids?150:110),q?90:tin_lblW(nd.tk),nd.els?tin_lblW(tin_tok(nd.etx)):0);maxX=Math.max(maxX,x+w);
    const top=(i===0&&list===root&&nd.t!=='E')||nd.t!=='E';
    if(nd.t==='E'){const by=y+14;b+=`<path d="M${tin_f(x)} ${tin_f(by)} Q${tin_f(x+42)} ${tin_f(y-10)} ${tin_f(x+84)} ${tin_f(by)} H${tin_f(x+w)} V${tin_f(by+BH)} ${tin_bp(x)} H${tin_f(x)} Z" fill="${fill}" stroke="${stk}" stroke-width="1.5"${dash}/>`;
     b+=q?tin_qm(x+w/2,by+BH/2+7,20):tin_lbl(x,by+BH/2,nd.tk,c[2]);y=by+BH;return}
    if(!nd.kids){b+=`<path d="M${tin_f(x)} ${tin_f(y)} ${tin_np(x)} H${tin_f(x+w)} V${tin_f(y+BH)} ${tin_bp(x)} H${tin_f(x)} Z" fill="${fill}" stroke="${stk}" stroke-width="1.5"${dash}/>`;
     b+=q?tin_qm(x+w/2,y+BH/2+7,20):tin_lbl(x,y+BH/2,nd.tk,c[2]);y+=BH;return}
    /* khối bao: vẽ khung trước, con sau */
    const xi=x+16,y1=y+BH;const ph=[];let tmpB=b;b='';const y2=lay(nd.kids,xi,y1+(nd.kids.length?0:0))||y1;const kidsB=b;b=tmpB;
    const in1=Math.max(nd.kids.length?y2-y1:24,24);let d=`M${tin_f(x)} ${tin_f(y)} ${tin_np(x)} H${tin_f(x+w)} V${tin_f(y1)} ${tin_bp(xi)} H${tin_f(xi)} V${tin_f(y1+in1)}`;
    let yy=y1+in1,elsB='',ym=0;
    if(nd.els){ym=yy;d+=` ${tin_np(xi)} H${tin_f(x+w)} V${tin_f(yy+MID)} ${tin_bp(xi)} H${tin_f(xi)}`;const e1=yy+MID;tmpB=b;b='';const e2=lay(nd.els,xi,e1)||e1;elsB=b;b=tmpB;const in2=Math.max(nd.els.length?e2-e1:24,24);yy=e1+in2;d+=` V${tin_f(yy)}`}
    const mai=/mãi mãi/.test(nd.tx);d+=` ${tin_np(xi)} H${tin_f(x+w)} V${tin_f(yy+ARM)} ${mai?'':tin_bp(x)} H${tin_f(x)} Z`; /* lặp mãi mãi: không có mấu dưới */
    b+=`<path d="${d}" fill="${fill}" stroke="${stk}" stroke-width="1.5"${dash}/>`+(q?tin_qm(x+w/2,y+BH/2+7,20):tin_lbl(x,y+BH/2,nd.tk,c[2]));
    if(nd.els)b+=tin_Q(nd.etx)?tin_qm(x+60,ym+MID/2+7,20):tin_lbl(x,ym+MID/2,tin_tok(nd.etx),c[2]);
    b+=kidsB+elsB;y=yy+ARM});return y};
  const y0=root[0].t==='E'?14:12;const yEnd=lay(root,14,y0);
  return tin_fit(maxX+20,yEnd+16,b)}

 /* ---------- 2) bàn phím ---------- */
 const tin_KB=(()=>{const R=[];const row=(y,h,list)=>{let x=0;list.forEach(k=>{if(k.g){x+=k.g;return}R.push({x,y,w:k.w||1,h,id:k.id,l:k.l,s:k.s,r:y});x+=k.w||1})};
  const ch=(s)=>s.split(' ').map(c=>{const pr=c.length===2?[c[1],c[0]]:[c,''];return{id:pr[0].toLowerCase(),l:pr[0].toUpperCase(),s:pr[1]}});
  row(0,0.72,[{id:'esc',l:'Esc',w:1.2},{g:0.3},...[1,2,3,4,5,6,7,8,9,10,11,12].map((i)=>({id:'f'+i,l:'F'+i,w:(15-1.5)/12}))]);
  row(0.85,1,[...ch('~` !1 @2 #3 $4 %5 ^6 &7 *8 (9 )0 _- +='),{id:'backspace',l:'Backspace',w:2}]);
  row(1.85,1,[{id:'tab',l:'Tab',w:1.5},...ch('q w e r t y u i o p {[ }] |\\'),]);R[R.length-1].w=1.5;
  row(2.85,1,[{id:'caps',l:'Caps Lock',w:1.75},...ch('a s d f g h j k l :; "\''),{id:'enter',l:'Enter',w:2.25}]);
  row(3.85,1,[{id:'shift',l:'Shift',w:2.25},...ch('z x c v b n m <, >. ?/'),{id:'shift',l:'Shift',w:2.75}]);
  row(4.85,1,[{id:'ctrl',l:'Ctrl',w:1.5},{id:'alt',l:'Alt',w:1.5},{id:'space',l:'',w:9},{id:'alt',l:'Alt',w:1.5},{id:'ctrl',l:'Ctrl',w:1.5}]);
  R.push({x:16.25,y:3.85,w:1,h:1,id:'up',l:'↑',s:''});[['left','←'],['down','↓'],['right','→']].forEach((a,i)=>R.push({x:15.25+i,y:4.85,w:1,h:1,id:a[0],l:a[1],s:''}));
  R.forEach(k=>{if(k.l.length===1&&/[A-Z]/.test(k.l)){}});return R})();
 const tin_KAL={enter:'enter',xuongdong:'enter',return:'enter',space:'space',spacebar:'space',cach:'space',phimcach:'space',dautach:'space',khoangtrang:'space',
  shift:'shift',backspace:'backspace',xoa:'backspace',xoalui:'backspace',bs:'backspace',tab:'tab',caps:'caps',capslock:'caps',ctrl:'ctrl',control:'ctrl',alt:'alt',esc:'esc',escape:'esc',
  up:'up',len:'up','↑':'up',down:'down',xuong:'down','↓':'down',left:'left',trai:'left','←':'left',right:'right',phai:'right','→':'right'};
 const tin_kid=t=>{const raw=String(t).trim();if(!raw)return null;if(raw.length===1){const c=raw.toLowerCase();const k=tin_KB.find(k=>k.id===c||k.s===raw);return k?k.id:null}
  const n=tin_kd(raw);if(own(tin_KAL,n))return tin_KAL[n];if(/^f([1-9]|1[0-2])$/.test(n))return n;return null};
 const tin_FINGER=(()=>{const m={};const set=(s,f)=>s.split(' ').forEach(c=>{m[c]=f});
  set('` 1 q a z tab caps shift ctrl 0 - = p [ ] \\ ; \' / enter backspace',0);set('2 w s x 9 o l .',1);set('3 e d c 8 i k ,',2);set('4 5 r t f g v b 6 7 y u h j n m',3);set('space',4);return m})();
 const tin_FC=[['#f8bbd0','#ad1457','Ngón út'],['#d1c4e9','#4527a0','Ngón áp út'],['#c8e6c9','#2e7d32','Ngón giữa'],['#fff59d','#f57f17','Ngón trỏ'],['#b2ebf2','#00838f','Ngón cái']];
 function tin_banphim(p){if(!Array.isArray(p))return '';let mode='';const ps=p.slice();if(ps.length>1&&/^(hangcoso|ngon)$/.test(tin_kd(ps[ps.length-1]))){mode=tin_kd(ps.pop())}
  const list=ps.join(':').split(',').map(x=>x.trim()).filter(Boolean).slice(0,30);const HL={},QK={};let bad=0;
  list.forEach(t=>{let q=false;if(t.length>1&&t[0]==='?'){q=true;t=t.slice(1)}const id=tin_kid(t);if(!id){bad++;return}(q?QK:HL)[id]=1});
  if(!mode&&list.length&&bad===list.length)return '';
  const u=33,X0=12,Y0=12,gap=3;const HOME={a:1,s:1,d:1,f:1,j:1,k:1,l:1,';':1};let b='';
  const W=X0*2+18.25*u,Hk=Y0+5.85*u;
  b+=`<rect x="${X0-6}" y="${Y0-6}" width="${tin_f(18.25*u+12-gap)}" height="${tin_f(5.85*u+12-gap)}" rx="10" fill="#eceff1" stroke="#90a4ae" stroke-width="1.5"/>`;
  tin_KB.forEach(k=>{const x=X0+k.x*u,y=Y0+k.y*u,w=k.w*u-gap,h=k.h*u-gap;let fill='#fff',stk='#90a4ae',tc='#263238',sw=1.2;
   if(mode==='hangcoso'&&HOME[k.id]){fill='#c8e6c9';stk='#2e7d32'}
   if(mode==='ngon'&&own(tin_FINGER,k.id)){const f=tin_FC[tin_FINGER[k.id]];fill=f[0];stk=f[1]}
   if(mode==='ngon'&&!own(tin_FINGER,k.id)){fill='#f5f5f5'}
   const hl=HL[k.id],q=QK[k.id];
   if(hl){fill='#ff9800';stk='#bf360c';tc='#fff';sw=2.5}
   if(q){b+=tin_qbox(x,y,w,h,5)+tin_qm(x+w/2,y+h/2+6,17);return}
   b+=`<rect x="${tin_f(x)}" y="${tin_f(y)}" width="${tin_f(w)}" height="${tin_f(h)}" rx="5" fill="${fill}" stroke="${stk}" stroke-width="${sw}"/>`;
   const fw=hl?'font-weight="bold" ':'';
   if(k.s){b+=tin_T(tin_f(x+w/2),tin_f(y+12),k.s,'middle',`font-size="10" ${fw}fill="${tc}"`)+tin_T(tin_f(x+w/2),tin_f(y+h-6),k.l,'middle',`font-size="12" ${fw}fill="${tc}"`)}
   else if(k.l){const fs=k.l.length>3?10:(k.r===0?10:13);b+=tin_T(tin_f(x+(k.l.length>3?6:w/2)),tin_f(y+h/2+(fs/2.6)),k.l,k.l.length>3?'start':'middle',`font-size="${fs}" ${hl?'font-weight="bold" ':''}fill="${tc}"`)}
   if(k.id==='f'||k.id==='j')b+=tin_ln(tin_f(x+w/2-5),tin_f(y+h-4),tin_f(x+w/2+5),tin_f(y+h-4),`stroke="${hl?'#fff':'#455a64'}" stroke-width="2" stroke-linecap="round"`);
   if(k.id==='space'&&hl)b+=tin_T(tin_f(x+w/2),tin_f(y+h/2+4),'Space','middle',`font-size="12" font-weight="bold" fill="#fff"`)});
  let H=Hk+10;
  if(mode==='ngon'){/* vạch chia tay trái | tay phải */const xb=[6,6.5,6.75,7.25].map(v=>tin_f(X0+v*u-gap/2));b+=`<path d="M${xb[0]} ${tin_f(Y0+0.85*u-2)} V${tin_f(Y0+1.85*u-2)} H${xb[1]} V${tin_f(Y0+2.85*u-2)} H${xb[2]} V${tin_f(Y0+3.85*u-2)} H${xb[3]} V${tin_f(Y0+4.85*u-2)}" fill="none" stroke="#d32f2f" stroke-width="2" stroke-dasharray="5 3"/>`;
   b+=tin_T(X0+3*u,H+12,'Tay trái','middle','font-size="13" font-weight="bold" fill="#d32f2f"')+tin_T(X0+10.5*u,H+12,'Tay phải','middle','font-size="13" font-weight="bold" fill="#d32f2f"');
   let lx=X0;const ly=H+26;tin_FC.forEach(f=>{b+=`<rect x="${tin_f(lx)}" y="${ly}" width="18" height="14" rx="3" fill="${f[0]}" stroke="${f[1]}"/>`+tin_T(tin_f(lx+23),ly+12,f[2],'start','font-size="13" fill="#263238"');lx+=28+tin_tw(f[2],13,0)+18});H=ly+24}
  else if(mode==='hangcoso'){b+=`<rect x="${X0}" y="${tin_f(H+2)}" width="18" height="14" rx="3" fill="#c8e6c9" stroke="#2e7d32"/>`+tin_T(X0+24,H+14,'Hàng phím cơ sở (gờ nổi ở phím F và J)','start','font-size="13" fill="#263238"');H+=24}
  return svg(Math.ceil(W),Math.ceil(H),b)}

 /* ---------- 3) cửa sổ phần mềm ---------- */
 const tin_MAU={
  vanban:{t:'Tài liệu 1 - Soạn thảo văn bản',tabs:['Tệp','Trang chủ','Chèn','Bố cục','Xem'],btn:['Arial|f','12|s','B','I','U','cantrai','cangiua','canphai','canđeu'],ws:'vb'},
  trinhchieu:{t:'Bài trình chiếu 1 - Trình chiếu',tabs:['Tệp','Trang đầu','Chèn','Thiết kế','Chuyển trang','Hiệu ứng','Trình chiếu'],btn:['Trang mới','B','I','U','cangiua'],ws:'tc'},
  dohoa:{t:'Không tên - Vẽ tranh',tabs:['Tệp','Trang chủ','Xem'],btn:['chon','but','tay','tomau','chu','hinh','mau'],ws:'dh'},
  thumuc:{t:'Học tập - Quản lí tệp',tabs:['Tệp','Trang chủ','Chia sẻ','Xem'],btn:['Mới','Sao chép','Dán','Xóa','Đổi tên'],ws:'tm'}};
 const tin_BTNN={b:'B',i:'I',u:'U',indam:'B',innghieng:'I',gachchan:'U',cantrai:'cantrai',cangiua:'cangiua',canphai:'canphai',canđeu:'canđeu',candeu:'canđeu',canhaibien:'canđeu',
  but:'but',butchi:'but',tay:'tay',tay_:'tay',cuc_tay:'tay',cuctay:'tay',tomau:'tomau',dotmau:'tomau',chu:'chu',hinh:'hinh',chon:'chon',mau:'mau',bangmau:'mau'};
 const tin_icon=(k,cx,cy,c)=>{const S=`stroke="${c}" stroke-width="2" stroke-linecap="round"`;
  if(k==='B'||k==='I'||k==='U')return tin_T(tin_f(cx),tin_f(cy+6),k,'middle',`font-size="16" fill="${c}" font-family="Times New Roman, serif" ${k==='B'?'font-weight="bold"':k==='I'?'font-style="italic"':'text-decoration="underline"'}`)+(k==='U'?tin_ln(tin_f(cx-5),tin_f(cy+9),tin_f(cx+5),tin_f(cy+9),`stroke="${c}" stroke-width="1.5"`):'');
  if(/^can/.test(k)){const L=[[16,10],[16,12],[16,8],[16,14]];let s='';[16,10,16,10].forEach((w,i)=>{const ww=k==='canđeu'?16:w;const x1=k==='cantrai'||k==='canđeu'?cx-8:k==='canphai'?cx+8-ww:cx-ww/2;s+=tin_ln(tin_f(x1),tin_f(cy-7+i*4.7),tin_f(x1+ww),tin_f(cy-7+i*4.7),S)});return s}
  if(k==='but')return `<path d="M${cx-7} ${cy+8} L${cx-5} ${cy+2} L${cx+5} ${cy-8} L${cx+8} ${cy-5} L${cx-2} ${cy+5} Z" fill="#ffca28" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`;
  if(k==='tay')return `<path d="M${cx-9} ${cy+3} L${cx} ${cy-6} L${cx+8} ${cy+2} L${cx+1} ${cy+9} H${cx-3} Z" fill="#f48fb1" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`+tin_ln(cx-4,cy-2,cx+4,cy+6,`stroke="${c}" stroke-width="1.2"`);
  if(k==='tomau')return `<path d="M${cx-8} ${cy-1} L${cx-1} ${cy-8} L${cx+6} ${cy-1} L${cx-1} ${cy+6} Z" fill="#90caf9" stroke="${c}" stroke-width="1.5"/><path d="M${cx+7} ${cy+2} q2 4 0 6 q-2 -2 0 -6" fill="#1e88e5"/>`;
  if(k==='chu')return tin_T(cx,cy+6,'A','middle',`font-size="17" font-weight="bold" fill="${c}"`);
  if(k==='hinh')return `<rect x="${cx-9}" y="${cy-4}" width="10" height="10" fill="none" stroke="${c}" stroke-width="1.6"/><circle cx="${cx+4}" cy="${cy-2}" r="5" fill="none" stroke="${c}" stroke-width="1.6"/>`;
  if(k==='chon')return `<rect x="${cx-8}" y="${cy-7}" width="16" height="14" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="3 2"/>`;
  if(k==='mau')return ['#e53935','#fdd835','#43a047','#1e88e5'].map((f,i)=>`<rect x="${cx-9+(i%2)*10}" y="${cy-9+Math.floor(i/2)*10}" width="8" height="8" fill="${f}" stroke="#555" stroke-width="0.6"/>`).join('');
  return ''};
 function tin_cuaso(p){if(!Array.isArray(p)||!p.length)return '';
  const tieu=String(p[0]||'').trim(),mk=tin_kd(tieu),M=own(tin_MAU,mk)?tin_MAU[mk]:null;
  let tabs=String(p[1]||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,8);if(!tabs.length)tabs=M?M.tabs.slice():['Tệp','Trang chủ','Chèn','Xem'];
  const hls=p.slice(2).join(':').split(',').map(x=>x.trim()).filter(Boolean).slice(0,8).map(x=>{const i=x.lastIndexOf('=');return i>0?{v:x.slice(0,i).trim(),n:x.slice(i+1).trim()}:{v:x,n:''}});
  const title=tin_Q(tieu)?'?':(M?M.t:(tieu||'Cửa sổ'));
  const W=600,TH=34,TBH=30,RBH=44,SBH=22,WSH=200,H0=10;const yT=H0,yTab=yT+TH,yR=yTab+TBH,yW=yR+RBH,yS=yW+WSH,Hc=yS+SBH;
  /* xác định thẻ mở, nút tô */
  let act=-1;const hlTab={},hlBtn=[],hlPart={},lab=[];const tabIdx=v=>tabs.findIndex(t=>tin_kd(t)===tin_kd(v));
  hls.forEach(h=>{const v=h.v;if(v.indexOf('>')>0){const a=v.split('>');let ti=tabIdx(a[0]);if(ti<0&&tabs.length<8){tabs.push(a[0].trim());ti=tabs.length-1}if(ti>=0)act=ti;const bn=a.slice(1).join('>').trim()||'?';hlBtn.push({b:bn,n:h.n});return}
   const kv=tin_kd(v);const PART={dong:'dong',x:'dong','×':'dong',close:'dong',phongto:'phongto',max:'phongto','□':'phongto',thunho:'thunho',min:'thunho','–':'thunho',tieude:'tieude',thanhtieude:'tieude',vunglamviec:'vunglamviec',thanhcuon:'thanhcuon',trangthai:'trangthai',thanhtrangthai:'trangthai',dailenh:'dailenh',thanhthe:'thanhthe',daithe:'thanhthe'};
   if(own(PART,kv)){hlPart[PART[kv]]=h.n||true;return}
   const ti=tabIdx(v);if(ti>=0&&!tin_Q(v)){hlTab[ti]=h.n||true;if(act<0)act=ti;return}
   hlBtn.push({b:v,n:h.n})});
  if(act<0)act=Math.min(1,tabs.length-1);
  let btns=(M?M.btn:['Mới','Mở','Lưu','In']).slice();
  hlBtn.forEach(h=>{const key=own(tin_BTNN,tin_kd(h.b))?tin_BTNN[tin_kd(h.b)]:(tin_Q(h.b)?'?':h.b);h.k=key;if(!btns.some(x=>x.split('|')[0]===key))btns.push(key)});
  btns=btns.slice(0,12);
  const HL='#e53935';let b='';const labels=[];
  b+=`<rect x="10" y="${yT}" width="${W-20}" height="${Hc-yT}" rx="8" fill="#fff" stroke="#546e7a" stroke-width="2"/>`;
  /* thanh tiêu đề */
  b+=`<path d="M10 ${yT+TH} V${yT+8} Q10 ${yT} 18 ${yT} H${W-18} Q${W-10} ${yT} ${W-10} ${yT+8} V${yT+TH} Z" fill="${hlPart.tieude?'#fff59d':'#cfd8dc'}" stroke="${hlPart.tieude?HL:'none'}" stroke-width="2.5"/>`;
  b+=`<rect x="20" y="${yT+9}" width="16" height="16" rx="3" fill="#78909c"/><rect x="23" y="${yT+12}" width="10" height="2" fill="#fff"/><rect x="23" y="${yT+16}" width="10" height="2" fill="#fff"/><rect x="23" y="${yT+20}" width="7" height="2" fill="#fff"/>`;
  if(tin_Q(tieu))b+=tin_qbox(W/2-40,yT+6,80,22,5)+tin_qm(W/2,yT+23,17);else b+=tin_T(W/2,yT+22,tin_cut(title,52),'middle','font-size="13" font-weight="bold" fill="#263238"');
  if(hlPart.tieude&&hlPart.tieude!==true)labels.push([60,yT+TH/2,hlPart.tieude]);
  [['thunho',W-118],['phongto',W-82],['dong',W-46]].forEach(([k,x])=>{const h=hlPart[k];const bx=x,by=yT+4,bw=34,bh=TH-8;
   b+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="4" fill="${h?'#fff59d':(k==='dong'?'#ef9a9a':'#eceff1')}" stroke="${h?HL:'#90a4ae'}" stroke-width="${h?2.5:1}"/>`;
   const cx=bx+bw/2,cy=by+bh/2,S='stroke="#263238" stroke-width="2"';
   b+=k==='thunho'?tin_ln(cx-6,cy+4,cx+6,cy+4,S):k==='phongto'?`<rect x="${cx-6}" y="${cy-6}" width="12" height="11" fill="none" ${S}/>`:tin_ln(cx-5,cy-5,cx+5,cy+5,S)+tin_ln(cx+5,cy-5,cx-5,cy+5,S);
   if(h&&h!==true)labels.push([cx,by+bh+12,h])});
  /* dải thẻ */
  b+=`<rect x="11" y="${yTab}" width="${W-22}" height="${TBH}" fill="${hlPart.thanhthe?'#fff9c4':'#eceff1'}"/>`;
  let tx=18;const tfs=13;tabs.forEach((t,i)=>{const q=tin_Q(t);let lbl=tin_cut(t,16);let w=q?44:tin_tw(lbl,tfs,i===act)+20;if(tx+w>W-18)return;const h=hlTab[i];
   if(q)b+=tin_qbox(tx,yTab+4,w,TBH-4,4)+tin_qm(tx+w/2,yTab+TBH-7,16);
   else{if(i===act||h)b+=`<path d="M${tf(tx)} ${yTab+TBH} V${yTab+7} Q${tf(tx)} ${yTab+3} ${tf(tx+4)} ${yTab+3} H${tf(tx+w-4)} Q${tf(tx+w)} ${yTab+3} ${tf(tx+w)} ${yTab+7} V${yTab+TBH}" fill="${h?'#fff59d':'#fff'}" stroke="${h?HL:'#b0bec5'}" stroke-width="${h?2.5:1}"/>`;
    b+=tin_T(tf(tx+w/2),yTab+21,lbl,'middle',`font-size="${tfs}" ${i===act?'font-weight="bold" fill="#1565c0"':'fill="#37474f"'}`)}
   if(h&&h!==true)labels.push([tx+w/2,yTab-2,h]);tx+=w+4});
  function tf(v){return tin_f(v)}
  /* dải lệnh */
  b+=`<rect x="11" y="${yR}" width="${W-22}" height="${RBH}" fill="${hlPart.dailenh?'#fff9c4':'#fff'}" stroke="${hlPart.dailenh?HL:'none'}" stroke-width="2"/>`+tin_ln(11,yR+RBH,W-11,yR+RBH,'stroke="#b0bec5" stroke-width="1"');
  let bx=20;btns.forEach(raw=>{const [k,kind]=raw.split('|');const ic=['B','I','U','cantrai','cangiua','canphai','canđeu','but','tay','tomau','chu','hinh','chon','mau'].indexOf(k)>=0;const q=tin_Q(k);
   const lbl=tin_cut(k,18);let w=q?40:ic?32:kind==='f'?84:kind==='s'?36:tin_tw(lbl,12,0)+18;if(bx+w>W-20)return;const hh=hlBtn.find(h=>h.k===k);const by=yR+7,bh=RBH-14;
   if(q){b+=tin_qbox(bx,by,w,bh,4)+tin_qm(bx+w/2,by+bh/2+6,16)}
   else{b+=`<rect x="${tf(bx)}" y="${by}" width="${tf(w)}" height="${bh}" rx="4" fill="${hh?'#fff59d':(kind?'#fff':'#f5f7f8')}" stroke="${hh?HL:'#b0bec5'}" stroke-width="${hh?2.5:1}"/>`;
    b+=ic?tin_icon(k,bx+w/2,by+bh/2,'#263238'):tin_T(tf(kind==='f'?bx+8:bx+w/2),by+bh/2+4.5,lbl,kind==='f'?'start':'middle','font-size="12" fill="#263238"')+(kind==='f'?`<path d="M${tf(bx+w-14)} ${by+bh/2-2} l4 4 l4 -4" fill="none" stroke="#546e7a" stroke-width="1.5"/>`:'')}
   if(hh&&hh.n)labels.push([bx+w/2,by+bh+12,hh.n]);bx+=w+(ic&&k!=='U'&&k!=='canđeu'?4:10)});
  /* vùng làm việc */
  const wx=11,wy=yW,ww=W-22-16,wh=WSH;const ws=M?M.ws:'';const vlv=hlPart.vunglamviec;
  b+=`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="${vlv?'#fffde7':(ws==='vb'||ws==='tc'?'#e0e4e7':'#fff')}"/>`;
  if(ws==='vb'){b+=`<rect x="${wx+110}" y="${wy+12}" width="${ww-220}" height="${wh-12}" fill="#fff" stroke="#b0bec5"/>`;for(let i=0;i<8;i++){const w2=i%4===3?160:ww-280;b+=`<rect x="${wx+140}" y="${wy+32+i*18}" width="${w2}" height="6" rx="3" fill="#cfd8dc"/>`}}
  else if(ws==='tc'){for(let i=0;i<3;i++)b+=`<rect x="${wx+12}" y="${wy+12+i*62}" width="84" height="52" fill="#fff" stroke="${i===0?'#1565c0':'#b0bec5'}" stroke-width="${i===0?2:1}"/>`+tin_T(wx+6,wy+24+i*62,String(i+1),'middle','font-size="10" fill="#546e7a"');
   b+=`<rect x="${wx+140}" y="${wy+16}" width="${ww-200}" height="${wh-32}" fill="#fff" stroke="#b0bec5"/><rect x="${wx+180}" y="${wy+46}" width="${ww-280}" height="34" fill="none" stroke="#90a4ae" stroke-dasharray="5 3"/>`+tin_T(wx+140+(ww-200)/2,wy+68,'Nhấn để thêm tiêu đề','middle','font-size="13" fill="#78909c"')+`<rect x="${wx+180}" y="${wy+96}" width="${ww-280}" height="60" fill="none" stroke="#90a4ae" stroke-dasharray="5 3"/>`}
  else if(ws==='dh'){b+=`<rect x="${wx+20}" y="${wy+14}" width="${ww-40}" height="${wh-28}" fill="#fff" stroke="#b0bec5"/><path d="M${wx+80} ${wy+140} q40 -80 90 -30 t90 -20" fill="none" stroke="#1e88e5" stroke-width="3"/><circle cx="${wx+380}" cy="${wy+80}" r="30" fill="#ffe082" stroke="#f9a825" stroke-width="2"/>`}
  else if(ws==='tm'){[['Ảnh',0],['Bài tập',0],['Nhạc',0],['bai1.docx',1],['ghichu.txt',1]].forEach(([n,f],i)=>{const cx=wx+50+i*100,cy=wy+60;b+=f?tin_fileIc(cx-14,cy-18,28):tin_folderIc(cx-18,cy-14,36);b+=tin_T(cx,cy+34,n,'middle','font-size="12" fill="#263238"')})}
  if(vlv){b+=`<rect x="${wx+2}" y="${wy+2}" width="${ww-4}" height="${wh-4}" fill="none" stroke="${HL}" stroke-width="2.5" stroke-dasharray="8 4"/>`;if(vlv!==true)labels.push([wx+ww/2,wy+wh/2,vlv])}
  /* thanh cuộn */
  const tc=hlPart.thanhcuon;b+=`<rect x="${W-27}" y="${wy}" width="16" height="${wh}" fill="${tc?'#fff59d':'#eceff1'}" stroke="${tc?HL:'#cfd8dc'}" stroke-width="${tc?2.5:1}"/><rect x="${W-24}" y="${wy+20}" width="10" height="50" rx="5" fill="#90a4ae"/><path d="M${W-23} ${wy+12} l4 -5 l4 5 Z M${W-23} ${wy+wh-12} l4 5 l4 -5 Z" fill="#78909c"/>`;
  if(tc&&tc!==true)labels.push([W-40,wy+wh/2,tc]);
  /* thanh trạng thái */
  const tt=hlPart.trangthai;b+=`<path d="M11 ${yS} H${W-11} V${Hc-8} Q${W-11} ${Hc-1} ${W-18} ${Hc-1} H18 Q11 ${Hc-1} 11 ${Hc-8} Z" fill="${tt?'#fff59d':'#eceff1'}" stroke="${tt?HL:'none'}" stroke-width="2.5"/>`+tin_T(22,yS+15,ws==='tc'?'Trang 1/3':ws==='tm'?'5 mục':'Trang 1/1','start','font-size="11" fill="#546e7a"')+tin_T(W-22,yS+15,'100%','end','font-size="11" fill="#546e7a"');
  if(tt&&tt!==true)labels.push([W/2,yS+SBH/2,tt]);
  /* nhãn đỏ */
  labels.forEach(([x,y,n])=>{const s=tin_cut(n,4),r=Math.max(10,tin_tw(s,12,1)/2+5);b+=`<circle cx="${tf(x)}" cy="${tf(y)}" r="${tf(r)}" fill="${HL}" stroke="#fff" stroke-width="2"/>`+tin_T(tf(x),tf(y+4.5),s,'middle','font-size="12" font-weight="bold" fill="#fff"')});
  b+=`<rect x="10" y="${yT}" width="${W-20}" height="${Hc-yT}" rx="8" fill="none" stroke="#546e7a" stroke-width="2"/>`;
  return svg(W,Hc+10,b)}

 /* ---------- 4) cây thư mục ---------- */
 const tin_folderIc=(x,y,s)=>{const k=s/36;const P=(a,c)=>tin_f(x+a*k)+' '+tin_f(y+c*k);return `<path d="M${P(0,4)} Q${P(0,0)} ${P(4,0)} L${P(13,0)} L${P(17,5)} L${P(32,5)} Q${P(36,5)} ${P(36,9)} L${P(36,26)} Q${P(36,28)} ${P(34,28)} L${P(2,28)} Q${P(0,28)} ${P(0,26)} Z" fill="#ffca28" stroke="#c49000" stroke-width="1.5"/><path d="M${P(0,10)} L${P(36,10)}" stroke="#e0a800" stroke-width="1.2"/>`};
 const tin_fileIc=(x,y,s)=>{const k=s/28;const P=(a,c)=>tin_f(x+a*k)+' '+tin_f(y+c*k);return `<path d="M${P(2,0)} L${P(18,0)} L${P(26,8)} L${P(26,34)} L${P(2,34)} Z" fill="#fff" stroke="#607d8b" stroke-width="1.5" stroke-linejoin="round"/><path d="M${P(18,0)} L${P(18,8)} L${P(26,8)}" fill="#eceff1" stroke="#607d8b" stroke-width="1.2" stroke-linejoin="round"/>`+[14,19,24,29].map(c=>`<line x1="${tin_f(x+6*k)}" y1="${tin_f(y+c*k)}" x2="${tin_f(x+22*k)}" y2="${tin_f(y+c*k)}" stroke="#b0bec5" stroke-width="1.2"/>`).join('')};
 const tin_driveIc=(x,y,s)=>{const k=s/36;return `<rect x="${tin_f(x)}" y="${tin_f(y+6*k)}" width="${tin_f(36*k)}" height="${tin_f(18*k)}" rx="3" fill="#cfd8dc" stroke="#546e7a" stroke-width="1.5"/><rect x="${tin_f(x+4*k)}" y="${tin_f(y+17*k)}" width="${tin_f(18*k)}" height="${tin_f(3*k)}" fill="#90a4ae"/><circle cx="${tin_f(x+30*k)}" cy="${tin_f(y+18*k)}" r="${tin_f(2*k)}" fill="#43a047"/>`};
 function tin_caythumuc(p){if(!Array.isArray(p))return '';const s=p.join(':').trim();if(!s)return '';let i=0,cnt=0,ok=true;
  const node=d=>{let n='';while(i<s.length&&'(),'.indexOf(s[i])<0)n+=s[i++];n=n.trim();const nd={n,k:[],d};if(++cnt>40){ok=false;return nd}
   if(s[i]==='('){i++;if(d>=5){ok=false;return nd}while(i<s.length&&s[i]!==')'){if(s[i]===','){i++;continue}nd.k.push(node(d+1));if(!ok)return nd}if(s[i]===')')i++;else ok=false}return nd};
  const root=node(0);if(!ok||i<s.length||!root.n)return '';
  const rows=[];const walk=nd=>{rows.push(nd);nd.k.forEach(walk)};walk(root);
  const RH=34,IND=32,X0=14,Y0=10,IC=30;let maxX=0,b='';
  rows.forEach((nd,r)=>{nd.r=r;nd.x=X0+nd.d*IND;nd.y=Y0+r*RH});
  /* đường nối */
  rows.forEach(nd=>{if(!nd.k.length)return;const lx=nd.x+IC/2-1,last=nd.k[nd.k.length-1];b+=`<path d="M${lx} ${nd.y+RH/2+10} V${last.y+RH/2}" fill="none" stroke="#90a4ae" stroke-width="1.5"/>`;nd.k.forEach(c=>{b+=tin_ln(lx,c.y+RH/2,c.x-2,c.y+RH/2,'stroke="#90a4ae" stroke-width="1.5"')})});
  rows.forEach(nd=>{const isFile=!nd.k.length&&/\.[A-Za-z0-9]{1,5}$/.test(nd.n)&&!/^[^.]*:$/.test(nd.n);const isDrive=nd.d===0&&/^(ổ\s*(đĩa)?\s*)?[A-Za-z]:$/i.test(nd.n);const cy=nd.y+RH/2;
   b+=isDrive?tin_driveIc(nd.x,cy-15,IC):isFile?tin_fileIc(nd.x+5,cy-15,IC*0.72):tin_folderIc(nd.x,cy-11,IC);
   const tx=nd.x+IC+8,q=tin_Q(nd.n);
   if(q){b+=tin_qbox(tx,cy-12,44,24,5)+tin_qm(tx+22,cy+6,17);maxX=Math.max(maxX,tx+44)}
   else{const lbl=tin_cut(nd.n,34);const fw=nd.k.length?1:0;b+=tin_T(tx,cy+5,lbl,'start',`font-size="14" ${fw?'font-weight="bold" ':''}fill="#263238"`);maxX=Math.max(maxX,tx+tin_tw(lbl,14,fw))}});
  return tin_fit(maxX+16,Y0+rows.length*RH+8,b)}

 // DANG_KY: khoilenh:p=>tin_khoilenh(p)
 // DANG_KY: banphim:p=>tin_banphim(p)
 // DANG_KY: cuaso:p=>tin_cuaso(p)
 // DANG_KY: caythumuc:p=>tin_caythumuc(p)


 /* ---- bộ sinh: kh ---- */
 /* ===== gen/kh.js — bộ sinh hình Khoa học: chuyển thể, vòng đời, mạch điện, bộ phận của cây =====
   Cú pháp cuối cùng (mọi tham số '?' → ô trống viền đứt tô vàng có dấu '?' để HS điền):
   1) chuyenthe[:<từ>><đến>[:<tên quá trình>|?]]   hoặc   chuyenthe:tatca[:?]
        <từ>,<đến> = ran|long|khi (nhận cả: rắn, lỏng, khí, da/đá, nuoc/nước, hoi/hơi).
        Ba ô: Thể rắn (nước đá: hạt xếp sát, trật tự) – Thể lỏng (nước: hạt gần nhau, lộn xộn) – Thể khí (hơi nước: hạt thưa).
        Mũi tên của quá trình được tô màu (đỏ = nóng lên, xanh = lạnh đi) và ghi tên mặc định:
          ran>long Nóng chảy · long>ran Đông đặc · long>khi Bay hơi · khi>long Ngưng tụ · ran>khi Thăng hoa · khi>ran Ngưng kết.
        Tham số 3: '?' → ô '?' thay tên; chữ khác → ghi chữ đó. Không có tham số → chỉ ba ô.
        'tatca' → cả 4 mũi tên (nóng chảy, đông đặc, bay hơi, ngưng tụ); 'tatca:?' → 4 mũi tên, tên đều là '?'.
        vd  @img:chuyenthe:ran>long   @img:chuyenthe:long>khi:?   @img:chuyenthe:tatca
   2) vongdoi:<loài>[:<chỉ số ẩn>[,<chỉ số ẩn>...]]
        <loài> = ech | buom | ga | muoi | gian | cay  (nhận cả có dấu: ếch, bướm, gà, muỗi, gián, cây)
          ech : Trứng → Nòng nọc → Ếch con → Ếch trưởng thành
          buom: Trứng → Sâu → Nhộng → Bướm
          ga  : Trứng → Gà con → Gà trưởng thành
          muoi: Trứng → Bọ gậy → Quăng → Muỗi
          gian: Trứng → Gián con → Gián trưởng thành
          cay : Hạt → Cây con → Cây trưởng thành → Hoa → Quả
        Vòng tròn theo chiều kim đồng hồ, bắt đầu ở đỉnh (giai đoạn 1). <chỉ số ẩn> đếm từ 1: thẻ đó thành '?' (ẩn cả hình lẫn tên).
        vd  @img:vongdoi:ech   @img:vongdoi:buom:3   @img:vongdoi:cay:2,4
   3) machdien:<kin|ho|?>[:vat=<tên vật>][:an]
        Mạch thật: pin, dây dẫn, bóng đèn; có công tắc gạt: kin = công tắc đóng, đèn sáng vàng có tia; ho = công tắc mở, đèn tắt.
        vat=<tên> → bỏ công tắc, chỗ hở có hai kẹp và vật thử nằm nối hai kẹp (tên vật ghi dưới):
          kin = vật dẫn điện (đèn sáng), ho = vật cách điện (đèn tắt), ? = đèn có dấu '?' (HS đoán).
          Vật có hình: đinh sắt, kẹp giấy/ghim, đồng xu, chìa khóa, thìa (inox), dây đồng, dây thép, giấy nhôm,
          bút chì, thước nhựa, que gỗ/đũa, cục tẩy, tờ giấy, mảnh vải, thanh thủy tinh, dây chun/cao su; tên khác → hộp xám ghi tên.
        an → không ghi tên các bộ phận (Pin, Bóng đèn, Công tắc, Dây dẫn).
        vd  @img:machdien:kin   @img:machdien:ho   @img:machdien:?:vat=đinh sắt   @img:machdien:ho:vat=thước nhựa:an
   4) caybophan:<re|than|la|hoa|qua|tatca>[:recoc|rechum][:?]
        Sơ đồ cây có Rễ, Thân, Lá, Hoa, Quả, đường chỉ nhãn bên phải.
        Bộ phận được hỏi được tô nền vàng; thêm ':?' → nhãn bộ phận đó là ô '?' (tatca:? → mọi nhãn là '?').
        recoc (mặc định): rễ cọc, lá gân hình mạng, hoa 5 cánh; rechum: rễ chùm, lá dài gân song song, hoa 6 cánh.
        vd  @img:caybophan:la   @img:caybophan:re:rechum:?   @img:caybophan:tatca:?
   ============================================================ */
 const kh_n=v=>Math.round(v*10)/10;
 const kh_Q=s=>String(s==null?'':s).trim()==='?';
 const kh_bo=s=>String(s==null?'':s).trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/\s+/g,'');
 const kh_tw=(s,fs,bold)=>{let w=0;for(const ch of String(s).normalize('NFC')){const c=ch.normalize('NFD')[0];if(/[mwMW]/.test(c))w+=0.86;else if(/[A-Z]/.test(c))w+=0.70;else if(/[ijl.,;:!'|()]/.test(c))w+=0.32;else if(/[ftr ]/.test(c))w+=0.36;else w+=0.57}return w*fs*(bold?1.08:1)};
 const kh_wrapW=(s,maxW,fs,bold,maxL)=>{const ws=String(s).split(/\s+/).filter(Boolean);let L=[];let c='';for(const x of ws){const t=(c+' '+x).trim();if(c&&kh_tw(t,fs,bold)>maxW){L.push(c);c=x}else c=t}if(c)L.push(c);if(!L.length)L=[''];L=L.slice(0,maxL||3);return L.map(l=>{let t=l;if(kh_tw(t,fs,bold)<=maxW)return t;while(t.length>1&&kh_tw(t+'…',fs,bold)>maxW)t=t.slice(0,-1);return t+'…'})};
 /* ô '?' (chữ nhật viền đứt vàng), tâm (x,y) */
 const kh_qbox=(x,y,w,h,fs)=>`<rect x="${kh_n(x-w/2)}" y="${kh_n(y-h/2)}" width="${w}" height="${h}" rx="7" fill="#fff8e1" stroke="#f9a825" stroke-width="2" stroke-dasharray="6 3"/>`+T(kh_n(x),kh_n(y+fs*0.36),'?','middle',`font-size="${fs}" font-weight="bold" fill="#f57f17"`);
 /* marker mũi tên màu riêng (id có tiền tố kh_) */
 const kh_MK=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="${c}"/></marker>`;
 const kh_g=(x,y,b,s)=>`<g transform="translate(${kh_n(x)} ${kh_n(y)})${s&&s!==1?` scale(${s})`:''}">${b}</g>`;

 /* ================= 1) CHUYỂN THỂ ================= */
 const kh_THE={ran:'ran',the_ran:'ran',da:'ran',nuocda:'ran',bang:'ran',long:'long',nuoc:'long',khi:'khi',hoi:'khi',hoinuoc:'khi'};
 const kh_QT={'ran>long':'Nóng chảy','long>ran':'Đông đặc','long>khi':'Bay hơi','khi>long':'Ngưng tụ','ran>khi':'Thăng hoa','khi>ran':'Ngưng kết'};
 const kh_THE_I={ran:0,long:1,khi:2};
 const kh_THE_TEN=[['Thể rắn','(nước đá)'],['Thể lỏng','(nước)'],['Thể khí','(hơi nước)']];
 const kh_hatnuoc=(x,y,r)=>`<circle cx="${kh_n(x)}" cy="${kh_n(y)}" r="${r}" fill="#42a5f5" stroke="#1565c0" stroke-width="1.2"/><circle cx="${kh_n(x-r*0.35)}" cy="${kh_n(y-r*0.35)}" r="${kh_n(r*0.3)}" fill="#e3f2fd"/>`;
 const kh_veThe=(i,cx,cy)=>{let b='';
  if(i===0){b+=`<rect x="${cx-44}" y="${cy-44}" width="88" height="88" rx="7" fill="#e1f5fe" stroke="#4fc3f7" stroke-width="2"/><path d="M${cx-38} ${cy-36} l14 0 M${cx-38} ${cy-36} l0 14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
   for(let r=0;r<5;r++)for(let c=0;c<5;c++)b+=kh_hatnuoc(cx-32+c*16,cy-32+r*16,7.6)}
  else if(i===1){b+=`<path d="M${cx-46} ${cy-46} L${cx-42} ${cy+42} Q${cx-42} ${cy+48} ${cx-36} ${cy+48} L${cx+36} ${cy+48} Q${cx+42} ${cy+48} ${cx+42} ${cy+42} L${cx+46} ${cy-46}" fill="none" stroke="#78909c" stroke-width="2.5" stroke-linejoin="round"/>`+
   `<path d="M${cx-44.3} ${cy-10} Q${cx-22} ${cy-14} ${cx} ${cy-10} T${cx+44.3} ${cy-10} L${cx+42} ${cy+42} Q${cx+42} ${cy+46} ${cx+36} ${cy+46} L${cx-36} ${cy+46} Q${cx-40} ${cy+46} ${cx-40.3} ${cy+42}Z" fill="#bbdefb"/>`;
   const P=[[-33,0],[-17,-2],[-1,1],[15,-1],[32,2],[-27,15],[-11,13],[6,16],[22,13],[35,18],[-34,31],[-18,30],[-2,32],[14,29],[30,33]];
   P.forEach((q,k)=>{if(k===8)return;b+=kh_hatnuoc(cx+q[0],cy+q[1],7.4)})}
  else{b+=`<rect x="${cx-58}" y="${cy-46}" width="116" height="94" rx="10" fill="#f3f8fd" stroke="#b0bec5" stroke-width="1.5" stroke-dasharray="5 4"/>`;
   const P=[[-38,-30,1],[12,-34,-1],[40,-8,1],[-14,-4,-1],[-40,22,1],[18,24,-1],[44,34,1]];
   P.forEach(q=>{const x=cx+q[0],y=cy+q[1];b+=`<path d="M${x-q[2]*12} ${y+5} l${q[2]*-9} 4 M${x-q[2]*12} ${y-3} l${q[2]*-7} -3" stroke="#90caf9" stroke-width="2" stroke-linecap="round"/>`+kh_hatnuoc(x,y,7.4)})}
  return b};
 function kh_chuyenthe(p){const s0=String(p[0]==null?'':p[0]).trim();const ds=[];
  const ten=p.slice(1).join(':').trim();
  if(/^(tatca|tất cả|tat ca|ca|all)$/i.test(s0)||kh_bo(s0)==='tatca'){const q=kh_Q(ten);['ran>long','long>ran','long>khi','khi>long'].forEach(k=>ds.push({k,nh:q?'?':kh_QT[k]}))}
  else if(s0){const m=s0.split('>');if(m.length!==2)return '';const a=kh_THE[kh_bo(m[0])],c=kh_THE[kh_bo(m[1])];if(!a||!c||a===c)return '';const k=a+'>'+c;ds.push({k,nh:ten?(kh_Q(ten)?'?':ten.slice(0,24)):kh_QT[k]})}
  const bw=156,bh=150,gap=52,mx=16;const X=i=>mx+i*(bw+gap)+bw/2;
  const top=ds.some(d=>kh_THE_I[d.k.split('>')[0]]<kh_THE_I[d.k.split('>')[1]]),bot=ds.some(d=>kh_THE_I[d.k.split('>')[0]]>kh_THE_I[d.k.split('>')[1]]);
  const xa=ds.some(d=>Math.abs(kh_THE_I[d.k.split('>')[0]]-kh_THE_I[d.k.split('>')[1]])===2);
  const y0=top?(xa?100:84):14,W=mx*2+bw*3+gap*2,H=y0+bh+(bot?(xa?100:84):14);
  let b=`<defs>${kh_MK('kh_mr','#e53935')}${kh_MK('kh_mb','#1e88e5')}</defs>`;
  for(let i=0;i<3;i++){const cx=X(i);b+=`<rect x="${cx-bw/2}" y="${y0}" width="${bw}" height="${bh}" rx="12" fill="#fafcff" stroke="#90a4ae" stroke-width="2"/>`+T(cx,y0+21,kh_THE_TEN[i][0],'middle','font-size="15" font-weight="bold" fill="#263238"')+T(cx,y0+38,kh_THE_TEN[i][1],'middle','font-size="12" fill="#546e7a"')+kh_veThe(i,cx,y0+94)}
  ds.forEach(d=>{const [a,c]=d.k.split('>').map(x=>kh_THE_I[x]);const len=Math.abs(c-a),up=c>a,col=up?'#e53935':'#1e88e5';
   const x1=X(a)+(up?1:-1)*(len===2?24:34),x2=X(c)-(up?1:-1)*(len===2?24:34);
   const y=up?y0-4:y0+bh+4,dy=(len===2?72:56)*(up?-1:1),apex=y+dy*0.75;
   b+=`<path d="M${x1} ${y} C${x1} ${y+dy} ${x2} ${y+dy} ${x2} ${y}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" marker-end="url(#${up?'kh_mr':'kh_mb'})"/>`;
   const lx=(x1+x2)/2,ly=up?apex-12:apex+12;
   b+=kh_Q(d.nh)?kh_qbox(lx,ly,58,26,18):`<rect x="${kh_n(lx-kh_tw(d.nh,15,true)/2-6)}" y="${kh_n(ly-12)}" width="${kh_n(kh_tw(d.nh,15,true)+12)}" height="24" rx="6" fill="#fff" stroke="${col}" stroke-width="1.5"/>`+T(lx,ly+5,d.nh,'middle',`font-size="15" font-weight="bold" fill="${up?'#c62828':'#1565c0'}"`)});
  return svg(W,H,b)}

 /* ================= 2) VÒNG ĐỜI ================= */
 const kh_ech=(s,duoi)=>kh_g(0,0,(duoi?`<path d="M-14 6 Q-30 8 -34 -2" stroke="#558b2f" stroke-width="5" fill="none" stroke-linecap="round"/>`:'')+
  `<path d="M-12 8 q-14 4 -12 12 h10" fill="#7cb342" stroke="#33691e" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 8 q14 4 12 12 h-10" fill="#7cb342" stroke="#33691e" stroke-width="1.8" stroke-linejoin="round"/>`+
  `<ellipse cx="0" cy="2" rx="18" ry="13" fill="#8bc34a" stroke="#33691e" stroke-width="2"/><circle cx="-8" cy="-10" r="6" fill="#8bc34a" stroke="#33691e" stroke-width="2"/><circle cx="8" cy="-10" r="6" fill="#8bc34a" stroke="#33691e" stroke-width="2"/>`+
  `<circle cx="-8" cy="-10" r="2.6" fill="#1b1b1b"/><circle cx="8" cy="-10" r="2.6" fill="#1b1b1b"/><path d="M-7 2 Q0 7 7 2" stroke="#33691e" stroke-width="1.5" fill="none"/><path d="M-6 14 v6 M6 14 v6" stroke="#33691e" stroke-width="3" stroke-linecap="round"/>`+
  `<ellipse cx="-6" cy="5" rx="2.5" ry="1.8" fill="#558b2f"/><ellipse cx="5" cy="9" rx="2" ry="1.5" fill="#558b2f"/>`,s);
 const kh_canh=(f,st)=>`<g fill="${f}" stroke="${st}" stroke-width="1.8"><path d="M0 -4 Q-30 -30 -32 -8 Q-30 4 0 2Z"/><path d="M0 -4 Q30 -30 32 -8 Q30 4 0 2Z"/><path d="M0 2 Q-24 6 -22 20 Q-10 24 0 6Z"/><path d="M0 2 Q24 6 22 20 Q10 24 0 6Z"/></g>`;
 const kh_GD={
  trungech:()=>{let b='';[[-14,-6],[0,-10],[14,-6],[-8,6],[8,6],[-20,8],[20,8],[0,18]].forEach(q=>{b+=`<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="#e0f2f1" stroke="#80cbc4" stroke-width="1.5"/><circle cx="${q[0]}" cy="${q[1]}" r="3.4" fill="#263238"/>`});return `<path d="M-34 24 Q0 16 34 24" stroke="#4fc3f7" stroke-width="2" fill="none"/>`+b},
  nongnoc:()=>`<path d="M2 0 Q16 -10 26 -2 Q34 4 40 -4" stroke="#455a64" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M2 0 Q16 -12 26 -2 Q32 4 38 -6" stroke="#90a4ae" stroke-width="1.5" fill="none"/><ellipse cx="-10" cy="0" rx="15" ry="11" fill="#37474f" stroke="#263238" stroke-width="1.5"/><circle cx="-16" cy="-4" r="2.6" fill="#fff"/><circle cx="-16" cy="-4" r="1.2" fill="#000"/><path d="M-36 18 Q0 12 36 18" stroke="#4fc3f7" stroke-width="2" fill="none"/>`,
  echcon:()=>kh_g(6,4,kh_ech(0.9,true)),
  echtt:()=>kh_g(0,2,kh_ech(1.25,false)),
  trungbuom:()=>{let b=`<path d="M-34 14 Q-10 -26 34 -14 Q22 28 -34 14Z" fill="#81c784" stroke="#2e7d32" stroke-width="2"/><path d="M-34 14 L26 -10" stroke="#2e7d32" stroke-width="1.5"/>`;[[-8,0],[0,-4],[8,2],[-2,8],[6,10]].forEach(q=>{b+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="3.2" ry="4" fill="#fff59d" stroke="#f9a825" stroke-width="1.2"/>`});return b},
  sau:()=>{let b='';[[-28,6],[-18,2],[-8,0],[2,0],[12,2],[22,4]].forEach((q,i)=>{b+=`<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="#9ccc65" stroke="#558b2f" stroke-width="1.6"/><path d="M${q[0]-3} ${q[1]+8} l-1 5 M${q[0]+3} ${q[1]+8} l1 5" stroke="#33691e" stroke-width="1.5"/><circle cx="${q[0]}" cy="${q[1]-3}" r="1.6" fill="#fdd835"/>`});
   return `<path d="M-38 20 H38" stroke="#8d6e63" stroke-width="4" stroke-linecap="round"/>`+b+`<circle cx="32" cy="0" r="9" fill="#7cb342" stroke="#33691e" stroke-width="1.6"/><circle cx="35" cy="-2" r="1.8" fill="#000"/><path d="M30 -8 l-3 -7 M35 -8 l3 -7" stroke="#33691e" stroke-width="1.5"/>`},
  nhong:()=>`<path d="M-34 -28 H34" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/><path d="M0 -26 v6" stroke="#6d4c41" stroke-width="2"/><path d="M0 -20 Q14 -14 12 4 Q10 20 0 30 Q-10 20 -12 4 Q-14 -14 0 -20Z" fill="#aed581" stroke="#558b2f" stroke-width="2"/><path d="M-9 -6 Q0 -2 9 -6 M-10 6 Q0 10 10 6 M-7 17 Q0 20 7 17" stroke="#558b2f" stroke-width="1.3" fill="none"/><circle cx="-4" cy="-12" r="1.4" fill="#fdd835"/><circle cx="4" cy="-12" r="1.4" fill="#fdd835"/>`,
  buom:()=>kh_g(0,2,kh_canh('#ffb74d','#e65100')+`<circle cx="-20" cy="-12" r="3.5" fill="#fff"/><circle cx="20" cy="-12" r="3.5" fill="#fff"/><ellipse cx="0" cy="2" rx="3.5" ry="16" fill="#4e342e"/><circle cx="0" cy="-15" r="4" fill="#4e342e"/><path d="M-1 -18 q-6 -10 -12 -10 M1 -18 q6 -10 12 -10" stroke="#4e342e" stroke-width="1.5" fill="none"/>`,1.05),
  trungga:()=>`<ellipse cx="0" cy="8" rx="30" ry="6" fill="#d7ccc8"/><ellipse cx="0" cy="-4" rx="17" ry="22" fill="#fff3e0" stroke="#a1887f" stroke-width="2"/><ellipse cx="-6" cy="-12" rx="4" ry="7" fill="#fff" opacity="0.8"/>`,
  gacon:()=>`<path d="M-4 20 v8 M4 20 v8 M-4 28 h-5 M4 28 h5" stroke="#ef6c00" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="-2" cy="8" rx="18" ry="15" fill="#ffee58" stroke="#f9a825" stroke-width="2"/><path d="M-14 6 Q-6 0 0 10" stroke="#f9a825" stroke-width="1.8" fill="#fff176"/><circle cx="12" cy="-10" r="11" fill="#ffee58" stroke="#f9a825" stroke-width="2"/><polygon points="22,-11 31,-8 22,-5" fill="#ef6c00"/><circle cx="15" cy="-12" r="2" fill="#000"/>`,
  gatt:()=>`<path d="M-4 18 v14 M8 18 v14 M-4 32 h-6 M8 32 h6" stroke="#ef6c00" stroke-width="2.6" stroke-linecap="round"/><path d="M-22 4 Q-40 -20 -30 -30 Q-26 -14 -16 -8Z" fill="#5d4037" stroke="#3e2723" stroke-width="1.5"/><path d="M-20 0 Q-36 -10 -38 -24 Q-24 -14 -14 -6Z" fill="#8d6e63" stroke="#3e2723" stroke-width="1.5"/><ellipse cx="0" cy="6" rx="24" ry="16" fill="#a1887f" stroke="#5d4037" stroke-width="2"/><path d="M-12 4 Q0 -4 10 8 Q0 14 -12 4Z" fill="#8d6e63" stroke="#5d4037" stroke-width="1.4"/><path d="M14 -6 Q14 -24 22 -26 Q30 -24 26 -8Z" fill="#a1887f" stroke="#5d4037" stroke-width="2"/><path d="M17 -27 q2 -7 5 -2 q3 -6 5 0 q3 -3 3 3 Z" fill="#e53935" stroke="#b71c1c" stroke-width="1"/><polygon points="28,-22 36,-19 28,-16" fill="#ffa000"/><path d="M27 -15 q2 6 -2 7 q-3 -2 -1 -7Z" fill="#e53935"/><circle cx="23" cy="-21" r="1.8" fill="#000"/>`,
  trungmuoi:()=>{let b=`<rect x="-36" y="-2" width="72" height="30" fill="#e1f5fe"/><path d="M-36 -2 H36" stroke="#29b6f6" stroke-width="2.5"/>`;for(let i=0;i<7;i++)for(let j=0;j<2;j++)b+=`<ellipse cx="${-15+i*5+j*2.5}" cy="${-4-j*2}" rx="2" ry="4" fill="#4e342e" stroke="#212121" stroke-width="0.6"/>`;return b},
  bogay:()=>`<rect x="-36" y="-26" width="72" height="54" fill="#e1f5fe"/><path d="M-36 -26 H36" stroke="#29b6f6" stroke-width="2.5"/><path d="M4 -26 L2 -14" stroke="#4e342e" stroke-width="2.5"/><path d="M2 -14 Q-2 2 0 16" stroke="#5d4037" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-3 -8 h7 M-4 -1 h7 M-4 6 h7 M-3 12 h7" stroke="#8d6e63" stroke-width="1.2"/><circle cx="0" cy="20" r="5" fill="#3e2723"/><path d="M-4 23 l-4 4 M4 23 l4 4" stroke="#3e2723" stroke-width="1.2"/><path d="M-2 -6 l-6 -2 M4 0 l6 -2 M-3 8 l-6 1 M4 10 l6 1" stroke="#6d4c41" stroke-width="1"/>`,
  quang:()=>`<rect x="-36" y="-26" width="72" height="54" fill="#e1f5fe"/><path d="M-36 -26 H36" stroke="#29b6f6" stroke-width="2.5"/><path d="M-4 -12 l-3 -14 M4 -12 l3 -14" stroke="#4e342e" stroke-width="2.2"/><path d="M-12 0 Q-12 -14 2 -14 Q16 -12 14 2 Q12 10 4 12 Q8 18 2 24 Q-4 28 -8 22" fill="#6d4c41" stroke="#3e2723" stroke-width="1.8"/><path d="M-8 22 l-4 2 l2 -5Z" fill="#3e2723"/><circle cx="6" cy="-6" r="2" fill="#000"/>`,
  muoi:()=>`<path d="M-4 4 L-22 -8 L-30 4 M-2 6 L-14 14 L-26 24 M2 6 L8 16 L20 26 M4 4 L20 6 L30 18 M0 4 L-6 18 L-12 30 M2 4 L14 16 L28 30" stroke="#424242" stroke-width="1.3" fill="none"/>`+
   `<path d="M-2 -2 Q-24 -30 -32 -20 Q-28 -8 -2 0Z" fill="#e3f2fd" stroke="#90a4ae" stroke-width="1.3" opacity="0.95"/><path d="M2 -2 Q24 -30 32 -20 Q28 -8 2 0Z" fill="#e3f2fd" stroke="#90a4ae" stroke-width="1.3" opacity="0.95"/>`+
   `<ellipse cx="0" cy="2" rx="5" ry="4.5" fill="#616161"/><path d="M0 6 Q-2 18 2 30" stroke="#424242" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M-1.5 12 h3 M-1.5 18 h3 M-1 24 h3" stroke="#bdbdbd" stroke-width="1"/><circle cx="0" cy="-5" r="3.6" fill="#424242"/><path d="M0 -8 L-2 -26" stroke="#424242" stroke-width="1.3"/><path d="M-2 -7 q-6 -4 -8 -10 M2 -7 q6 -4 8 -10" stroke="#424242" stroke-width="1" fill="none"/>`,
  trunggian:()=>`<rect x="-24" y="-11" width="48" height="22" rx="10" fill="#8d6e63" stroke="#4e342e" stroke-width="2"/><path d="M-24 -1 H24" stroke="#5d4037" stroke-width="1.2"/>${[-14,-7,0,7,14].map(x=>`<path d="M${x} -10 v20" stroke="#5d4037" stroke-width="1.1"/>`).join('')}<path d="M-20 -11 q20 -6 40 0" stroke="#a1887f" stroke-width="2" fill="none"/>`,
  giancon:()=>kh_g(0,0,`<path d="M-8 -4 l-10 -6 M-8 2 l-12 2 M-6 6 l-10 10 M8 -4 l10 -6 M8 2 l12 2 M6 6 l10 10" stroke="#6d4c41" stroke-width="1.6" fill="none"/><ellipse cx="0" cy="2" rx="9" ry="14" fill="#bcaaa4" stroke="#6d4c41" stroke-width="1.8"/><path d="M-8 -2 h16 M-8 4 h16 M-7 10 h14" stroke="#8d6e63" stroke-width="1.1"/><ellipse cx="0" cy="-13" rx="6" ry="4.5" fill="#a1887f" stroke="#6d4c41" stroke-width="1.5"/><path d="M-3 -16 Q-10 -28 -18 -30 M3 -16 Q10 -28 18 -30" stroke="#6d4c41" stroke-width="1.2" fill="none"/>`,1.15),
  giantt:()=>kh_g(0,2,`<path d="M-8 -6 l-14 -8 M-9 2 l-16 3 M-7 8 l-12 14 M8 -6 l14 -8 M9 2 l16 3 M7 8 l12 14" stroke="#4e342e" stroke-width="2" fill="none"/><ellipse cx="0" cy="4" rx="12" ry="20" fill="#795548" stroke="#3e2723" stroke-width="2"/><path d="M0 -12 V22" stroke="#3e2723" stroke-width="1.3"/><path d="M-11 -6 Q0 -12 11 -6" stroke="#a1887f" stroke-width="1.5" fill="none"/><ellipse cx="0" cy="-17" rx="8" ry="6" fill="#a1887f" stroke="#3e2723" stroke-width="1.6"/><path d="M-4 -21 Q-12 -34 -26 -36 M4 -21 Q12 -34 26 -36" stroke="#3e2723" stroke-width="1.3" fill="none"/>`,1.05),
  hat:()=>`<path d="M-34 14 H34 V26 H-34Z" fill="#a1887f"/><path d="M-34 14 H34" stroke="#6d4c41" stroke-width="2"/><path d="M-14 4 Q-16 -14 2 -14 Q18 -14 16 2 Q14 12 0 12 Q-12 12 -14 4Z" fill="#c68b59" stroke="#6d4c41" stroke-width="2"/><path d="M-4 -4 Q2 0 0 6" stroke="#6d4c41" stroke-width="1.5" fill="none"/>`,
  caycon:()=>`<path d="M-34 14 H34 V26 H-34Z" fill="#a1887f"/><path d="M-34 14 H34" stroke="#6d4c41" stroke-width="2"/><path d="M0 14 V-10" stroke="#558b2f" stroke-width="3.5" stroke-linecap="round"/><path d="M0 -6 Q-22 -22 -24 -6 Q-12 0 0 -6Z" fill="#8bc34a" stroke="#33691e" stroke-width="1.8"/><path d="M0 -10 Q20 -28 24 -12 Q12 -4 0 -10Z" fill="#8bc34a" stroke="#33691e" stroke-width="1.8"/><path d="M0 14 l-6 8 M0 14 l5 9 M0 14 v10" stroke="#8d6e63" stroke-width="1.5"/>`,
  caytt:()=>`<path d="M-34 22 H34 V28 H-34Z" fill="#a1887f"/><path d="M-3 22 L-2 -6 L2 -6 L3 22Z" fill="#8d6e63" stroke="#5d4037" stroke-width="1.5"/><path d="M0 4 l-10 -8 M0 0 l9 -7" stroke="#5d4037" stroke-width="2.5"/><circle cx="0" cy="-20" r="17" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/><circle cx="-15" cy="-8" r="12" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/><circle cx="15" cy="-8" r="12" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/><circle cx="0" cy="-10" r="12" fill="#66bb6a"/>`,
  hoa:()=>{let b='';for(let i=0;i<5;i++){const a=(i*72-90)*Math.PI/180;b+=`<ellipse cx="${kh_n(13*Math.cos(a))}" cy="${kh_n(-12+13*Math.sin(a))}" rx="10" ry="7" fill="#f48fb1" stroke="#c2185b" stroke-width="1.5" transform="rotate(${i*72-90} ${kh_n(13*Math.cos(a))} ${kh_n(-12+13*Math.sin(a))})"/>`}
   return `<path d="M0 30 V-4" stroke="#558b2f" stroke-width="3.5"/><path d="M0 18 Q-20 4 -24 16 Q-12 24 0 18Z" fill="#8bc34a" stroke="#33691e" stroke-width="1.6"/><path d="M0 10 Q20 -2 24 10 Q12 18 0 10Z" fill="#8bc34a" stroke="#33691e" stroke-width="1.6"/>`+b+`<circle cx="0" cy="-12" r="6" fill="#fdd835" stroke="#f9a825" stroke-width="1.5"/>`},
  qua:()=>`<path d="M-12 -18 q0 -8 6 -10" stroke="#5d4037" stroke-width="2.5" fill="none"/><path d="M-10 -20 q8 -10 16 -4 q-8 6 -16 4Z" fill="#66bb6a" stroke="#2e7d32" stroke-width="1.3"/><circle cx="-12" cy="2" r="18" fill="#e53935" stroke="#b71c1c" stroke-width="2"/><ellipse cx="-18" cy="-4" rx="4" ry="6" fill="#ef9a9a"/>`+
   `<path d="M10 22 A18 18 0 0 1 10 -14 Z" fill="#ef5350" stroke="#b71c1c" stroke-width="2" transform="translate(16 0)"/><path d="M26 18 A14 14 0 0 1 26 -10 Z" fill="#ffcdd2"/>${[[22,-2],[20,6],[22,12],[23,-8]].map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="2" ry="3" fill="#fff59d" stroke="#f9a825" stroke-width="0.8"/>`).join('')}`
 };
 const kh_VD={
  ech:{ten:'ếch',mau:['#e8f5e9','#66bb6a'],gd:[['trungech','Trứng'],['nongnoc','Nòng nọc'],['echcon','Ếch con'],['echtt','Ếch trưởng thành']]},
  buom:{ten:'bướm',mau:['#fff3e0','#ffa726'],gd:[['trungbuom','Trứng'],['sau','Sâu'],['nhong','Nhộng'],['buom','Bướm']]},
  ga:{ten:'gà',mau:['#fffde7','#fbc02d'],gd:[['trungga','Trứng'],['gacon','Gà con'],['gatt','Gà trưởng thành']]},
  muoi:{ten:'muỗi',mau:['#e3f2fd','#64b5f6'],gd:[['trungmuoi','Trứng'],['bogay','Bọ gậy'],['quang','Quăng'],['muoi','Muỗi']]},
  gian:{ten:'gián',mau:['#efebe9','#a1887f'],gd:[['trunggian','Trứng'],['giancon','Gián con'],['giantt','Gián trưởng thành']]},
  cay:{ten:'cây',mau:['#f1f8e9','#8bc34a'],gd:[['hat','Hạt'],['caycon','Cây con'],['caytt','Cây trưởng thành'],['hoa','Hoa'],['qua','Quả']]}
 };
 const kh_VD_MAP={ech:'ech',conech:'ech',buom:'buom',conbuom:'buom',buomcai:'buom',ga:'ga',conga:'ga',muoi:'muoi',conmuoi:'muoi',gian:'gian',congian:'gian',cay:'cay',caycoqua:'cay',thucvat:'cay',caycohoa:'cay'};
 function kh_vongdoi(p){const k=kh_VD_MAP[kh_bo(p[0])];if(!k)return '';const L=kh_VD[k],n=L.gd.length;
  const an={};String(p[1]==null?'':p[1]).split(',').forEach(x=>{const i=parseInt(String(x).trim(),10);if(i>=1&&i<=n)an[i]=1});
  const R=n===3?118:n===4?138:156,cw=112,ch=116,mg=18,W=2*R+cw+2*mg,H=2*R+ch+2*mg,C=[W/2,H/2];
  const ang=i=>(-90+i*360/n)*Math.PI/180,pos=i=>[C[0]+R*Math.cos(ang(i)),C[1]+R*Math.sin(ang(i))];
  const inCard=(x,y,i,pad)=>{const q=pos(i);return Math.abs(x-q[0])<cw/2+pad&&Math.abs(y-q[1])<ch/2+pad};
  let b=`<defs>${kh_MK('kh_mv','#455a64')}</defs>`;
  for(let i=0;i<n;i++){const j=(i+1)%n;let t1=ang(i),t2=ang(j);if(t2<=t1)t2+=2*Math.PI;
   while(t1<t2&&inCard(C[0]+R*Math.cos(t1),C[1]+R*Math.sin(t1),i,6))t1+=0.01;
   while(t2>t1&&inCard(C[0]+R*Math.cos(t2),C[1]+R*Math.sin(t2),j,10))t2-=0.01;
   if(t2-t1<0.05)continue;
   b+=`<path d="M${kh_n(C[0]+R*Math.cos(t1))} ${kh_n(C[1]+R*Math.sin(t1))} A${R} ${R} 0 0 1 ${kh_n(C[0]+R*Math.cos(t2))} ${kh_n(C[1]+R*Math.sin(t2))}" fill="none" stroke="#455a64" stroke-width="3.5" stroke-linecap="round" marker-end="url(#kh_mv)"/>`}
  L.gd.forEach((g,i)=>{const [x,y]=pos(i),q=!!an[i+1];
   b+=`<rect x="${kh_n(x-cw/2)}" y="${kh_n(y-ch/2)}" width="${cw}" height="${ch}" rx="12" fill="${q?'#fff8e1':L.mau[0]}" stroke="${q?'#f9a825':L.mau[1]}" stroke-width="2.2" ${q?'stroke-dasharray="7 4"':''}/>`;
   b+=`<circle cx="${kh_n(x-cw/2+13)}" cy="${kh_n(y-ch/2+13)}" r="9" fill="${q?'#f9a825':L.mau[1]}"/>`+T(kh_n(x-cw/2+13),kh_n(y-ch/2+17.5),String(i+1),'middle','font-size="12" font-weight="bold" fill="#fff"');
   if(q)b+=T(kh_n(x),kh_n(y+2),'?','middle','font-size="44" font-weight="bold" fill="#f57f17"')+kh_qbox(x,y+40,50,24,17);
   else{b+=kh_g(x,y-12,kh_GD[g[0]]());const LL=kh_wrapW(g[1],cw-10,13,true,2);LL.forEach((l,m)=>{b+=T(kh_n(x),kh_n(y+(LL.length===1?44:37)+m*15),l,'middle','font-size="13" font-weight="bold" fill="#263238"')})}});
  b+=T(kh_n(C[0]),kh_n(C[1]-4),'Vòng đời','middle','font-size="15" font-weight="bold" fill="#37474f"')+T(kh_n(C[0]),kh_n(C[1]+14),'của '+L.ten,'middle','font-size="15" font-weight="bold" fill="#37474f"');
  return svg(Math.round(W),Math.round(H),b)}

 /* ================= 3) MẠCH ĐIỆN ================= */
 /* vật thử: [tên chuẩn, hàm vẽ (tâm 0,0, dài ~76 nằm ngang)] */
 const kh_VT={
  dinh:()=>`<path d="M-34 -3 H26 L36 0 L26 3 H-34Z" fill="#b0bec5" stroke="#546e7a" stroke-width="1.5"/><rect x="-38" y="-8" width="5" height="16" rx="1.5" fill="#90a4ae" stroke="#546e7a" stroke-width="1.5"/>`,
  ghim:()=>`<path d="M-30 6 H24 A6 6 0 0 0 24 -6 H-26 A4.5 4.5 0 0 0 -26 3 H18" fill="none" stroke="#78909c" stroke-width="2.6" stroke-linecap="round"/>`,
  dongxu:()=>`<rect x="-36" y="-3" width="72" height="6" fill="none"/><circle cx="0" cy="0" r="17" fill="#ffca28" stroke="#c49000" stroke-width="2"/><circle cx="0" cy="0" r="12" fill="none" stroke="#c49000" stroke-width="1.2"/><path d="M-36 0 H-17 M17 0 H36" stroke="#c49000" stroke-width="0"/>`,
  chiakhoa:()=>`<circle cx="-24" cy="0" r="11" fill="#ffd54f" stroke="#c49000" stroke-width="2"/><circle cx="-24" cy="0" r="4" fill="#fff" stroke="#c49000" stroke-width="1.5"/><path d="M-13 -3 H34 V3 H28 V9 H24 V3 H18 V8 H14 V3 H-13Z" fill="#ffd54f" stroke="#c49000" stroke-width="1.5" stroke-linejoin="round"/>`,
  thia:()=>`<ellipse cx="22" cy="0" rx="15" ry="9" fill="#cfd8dc" stroke="#607d8b" stroke-width="1.8"/><path d="M-36 -2.5 Q-10 -3 7 -1.5 V1.5 Q-10 3 -36 2.5Z" fill="#cfd8dc" stroke="#607d8b" stroke-width="1.5"/><ellipse cx="18" cy="-3" rx="5" ry="2.5" fill="#fff" opacity="0.8"/>`,
  daydong:()=>`<path d="M-36 0 q6 -8 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" stroke="#d84315" stroke-width="3" fill="none"/><path d="M-36 0 q6 -8 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" stroke="#ffab91" stroke-width="1" fill="none"/>`,
  daythep:()=>`<path d="M-36 0 q6 -8 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" stroke="#607d8b" stroke-width="3" fill="none"/><path d="M-36 0 q6 -8 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" stroke="#cfd8dc" stroke-width="1" fill="none"/>`,
  nhom:()=>`<path d="M-34 -8 L-14 -11 L4 -7 L22 -11 L34 -7 L32 8 L14 11 L-6 7 L-22 10 L-35 7Z" fill="#e0e0e0" stroke="#9e9e9e" stroke-width="1.5" stroke-linejoin="round"/><path d="M-20 -6 l10 10 M2 -5 l8 9 M18 -6 l6 10" stroke="#fff" stroke-width="1.5"/>`,
  buchi:()=>`<path d="M-26 -5 H24 L36 0 L24 5 H-26Z" fill="#ffca28" stroke="#ef6c00" stroke-width="1.5" stroke-linejoin="round"/><path d="M24 -5 L36 0 L24 5Z" fill="#ffe0b2" stroke="#ef6c00" stroke-width="1.2"/><path d="M32 -1.6 L36 0 L32 1.6Z" fill="#424242"/><rect x="-36" y="-5" width="10" height="10" rx="2" fill="#f48fb1" stroke="#c2185b" stroke-width="1.2"/>`,
  thuocnhua:()=>`<rect x="-38" y="-8" width="76" height="16" rx="2" fill="#80deea" fill-opacity="0.85" stroke="#00838f" stroke-width="1.5"/>${Array.from({length:15},(_,i)=>`<path d="M${-34+i*5} -8 v${i%5===0?7:4}" stroke="#006064" stroke-width="1"/>`).join('')}`,
  go:()=>`<rect x="-38" y="-6" width="76" height="12" rx="3" fill="#d7a86e" stroke="#8d6e63" stroke-width="1.5"/><path d="M-30 -2 Q-10 -4 6 -1 T34 -2 M-26 3 Q-6 1 14 3" stroke="#a1887f" stroke-width="1" fill="none"/>`,
  tay:()=>`<rect x="-36" y="-3" width="72" height="6" fill="none"/><rect x="-18" y="-11" width="36" height="22" rx="4" fill="#f8bbd0" stroke="#c2185b" stroke-width="1.8"/><rect x="-18" y="-11" width="14" height="22" rx="4" fill="#90caf9" stroke="#1565c0" stroke-width="1.8"/>`,
  giay:()=>`<path d="M-36 -10 H30 L36 -4 V10 H-36Z" fill="#fff" stroke="#9e9e9e" stroke-width="1.5"/><path d="M-30 -4 H24 M-30 1 H26 M-30 6 H18" stroke="#90caf9" stroke-width="1"/>`,
  vai:()=>`<path d="M-36 -9 Q-18 -13 0 -9 T36 -9 V9 Q18 13 0 9 T-36 9Z" fill="#ce93d8" stroke="#7b1fa2" stroke-width="1.5"/><path d="M-30 -4 H30 M-30 4 H30" stroke="#e1bee7" stroke-width="2" stroke-dasharray="4 3"/>`,
  thuytinh:()=>`<rect x="-38" y="-5" width="76" height="10" rx="5" fill="#e0f7fa" fill-opacity="0.9" stroke="#4dd0e1" stroke-width="1.5"/><path d="M-30 -2 H28" stroke="#fff" stroke-width="2"/>`,
  caosu:()=>`<ellipse cx="0" cy="0" rx="36" ry="8" fill="none" stroke="#ef6c00" stroke-width="4"/>`,
  khac:()=>`<rect x="-36" y="-10" width="72" height="20" rx="6" fill="#cfd8dc" stroke="#607d8b" stroke-width="1.5"/>`
 };
 const kh_VT_MAP={dinh:'dinh',dinhsat:'dinh',caidinh:'dinh',dinhthep:'dinh',kepgiay:'ghim',ghim:'ghim',ghimgiay:'ghim',kepgiaykimloai:'ghim',dongxu:'dongxu',xu:'dongxu',dongxukimloai:'dongxu',chiakhoa:'chiakhoa',chiakhoasat:'chiakhoa',thia:'thia',thiainox:'thia',thiasat:'thia',thiakimloai:'thia',daydong:'daydong',dong:'daydong',soidong:'daydong',daydien:'daydong',daythep:'daythep',thep:'daythep',daysat:'daythep',sat:'daythep',giaynhom:'nhom',nhom:'nhom',lanhom:'nhom',buchi:'buchi',butchi:'buchi',thuocnhua:'thuocnhua',nhua:'thuocnhua',thuockenhua:'thuocnhua',quego:'go',go:'go',thuocgo:'go',dua:'go',duago:'go',duatre:'go',tamgo:'go',tay:'tay',cuctay:'tay',taybutchi:'tay',giay:'giay',togiay:'giay',manhgiay:'giay',vai:'vai',manhvai:'vai',thuytinh:'thuytinh',thanhthuytinh:'thuytinh',ongthuytinh:'thuytinh',caosu:'caosu',daychun:'caosu',daythun:'caosu',chun:'caosu'};
 const kh_VT_HW={dongxu:17,tay:18,ghim:32,chiakhoa:35,dinh:37,buchi:37,caosu:37,khac:36};
 const kh_pin=(x,y)=>`<rect x="${x-40}" y="${y-15}" width="74" height="30" rx="5" fill="#424242" stroke="#212121" stroke-width="2"/><rect x="${x+10}" y="${y-15}" width="24" height="30" rx="4" fill="#fbc02d" stroke="#212121" stroke-width="2"/><rect x="${x+34}" y="${y-6}" width="7" height="12" rx="2" fill="#bdbdbd" stroke="#616161" stroke-width="1.5"/><rect x="${x-44}" y="${y-10}" width="4" height="20" fill="#bdbdbd" stroke="#616161" stroke-width="1"/>`+
  `<path d="M${x-36} ${y-10} H${x+6}" stroke="#757575" stroke-width="2" opacity="0.6"/>`+T(x+22,y+6,'+','middle','font-size="17" font-weight="bold" fill="#212121"')+T(x-26,y+5,'–','middle','font-size="16" font-weight="bold" fill="#fff"');
 const kh_den=(x,y,sang,hoi)=>{let b='';
  if(sang){for(let i=0;i<9;i++){const a=(-180+i*22.5)*Math.PI/180;b+=`<line x1="${kh_n(x+31*Math.cos(a))}" y1="${kh_n(y-6+31*Math.sin(a))}" x2="${kh_n(x+45*Math.cos(a))}" y2="${kh_n(y-6+45*Math.sin(a))}" stroke="#ffb300" stroke-width="3.5" stroke-linecap="round"/>`}
   b+=`<circle cx="${x}" cy="${y-6}" r="30" fill="#fff59d" opacity="0.55"/>`}
  b+=`<path d="M${x-9} ${y+16} Q${x-22} ${y+4} ${x-22} ${y-8} A22 22 0 1 1 ${x+22} ${y-8} Q${x+22} ${y+4} ${x+9} ${y+16}Z" fill="${sang?'#ffee58':'#eceff1'}" stroke="${sang?'#f9a825':'#90a4ae'}" stroke-width="2"/>`;
  b+=`<path d="M${x-5} ${y+16} L${x-6} ${y-4} M${x+5} ${y+16} L${x+6} ${y-4}" stroke="#78909c" stroke-width="1.4"/><path d="M${x-6} ${y-4} q2 -6 4 0 t4 0 t4 0" stroke="${sang?'#e65100':'#616161'}" stroke-width="${sang?2.6:1.8}" fill="none"/>`;
  if(!sang)b+=`<path d="M${x-12} ${y-20} q4 -6 10 -7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  b+=`<rect x="${x-10}" y="${y+16}" width="20" height="16" fill="#b0bec5" stroke="#607d8b" stroke-width="1.5"/><path d="M${x-10} ${y+21} h20 M${x-10} ${y+26} h20" stroke="#78909c" stroke-width="1.2"/>`;
  b+=`<rect x="${x-26}" y="${y+32}" width="52" height="12" rx="3" fill="#8d6e63" stroke="#4e342e" stroke-width="1.5"/>`;
  if(hoi)b+=kh_qbox(x+44,y-30,34,30,22);
  return b};
 const kh_dau=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#cfd8dc" stroke="#455a64" stroke-width="1.5"/>`;
 const kh_congtac=(x1,x2,y,dong)=>{const L=x2-x1;let b=`<rect x="${x1-12}" y="${y-2}" width="${L+24}" height="14" rx="3" fill="#a1887f" stroke="#5d4037" stroke-width="1.5"/>`;
  b+=`<rect x="${x1-4}" y="${y-8}" width="8" height="10" fill="#b0bec5" stroke="#455a64" stroke-width="1.2"/><path d="M${x2-5} ${y+2} V${y-10} M${x2+5} ${y+2} V${y-10}" stroke="#455a64" stroke-width="2.5"/>`;
  const a=dong?0:-38*Math.PI/180,ex=x1+(L+8)*Math.cos(a),ey=y-4+(L+8)*Math.sin(a);
  b+=`<line x1="${x1}" y1="${y-4}" x2="${kh_n(ex)}" y2="${kh_n(ey)}" stroke="#78909c" stroke-width="5" stroke-linecap="round"/><line x1="${kh_n(x1+(L-2)*Math.cos(a))}" y1="${kh_n(y-4+(L-2)*Math.sin(a))}" x2="${kh_n(x1+(L+18)*Math.cos(a))}" y2="${kh_n(y-4+(L+18)*Math.sin(a))}" stroke="#d32f2f" stroke-width="8" stroke-linecap="round"/><circle cx="${x1}" cy="${y-4}" r="4" fill="#455a64"/>`;
  return b};
 const kh_kep=(x,y,huong,mau)=>{const d=huong;return `<path d="M${x} ${y-2} l${d*16} -5 l0 4 l${d*-10} 3 Z M${x} ${y+2} l${d*16} 5 l0 -4 l${d*-10} -3 Z" fill="${mau}" stroke="#263238" stroke-width="1"/><rect x="${x-d*14}" y="${y-5}" width="14" height="10" rx="2" fill="${mau}" stroke="#263238" stroke-width="1" transform="translate(${d>0?0:-14} 0)"/>`};
 function kh_machdien(p){const st=kh_bo(p[0]);const tt=st==='kin'||st==='dong'||st==='sang'?'kin':st==='ho'||st==='mo'||st==='tat'?'ho':st==='?'?'?':null;if(!tt)return '';
  let vat=null,an=false;p.slice(1).forEach(x=>{const s=String(x).trim();const m=s.match(/^vat\s*=\s*(.+)$/i)||s.match(/^vật\s*=\s*(.+)$/i);if(m){const t=m[1].trim().slice(0,30);if(t)vat=t}else if(/^(an|ẩn|khongnhan)$/i.test(s))an=true});
  const sang=tt==='kin',W=470,H=an?262:300;const L=60,R=410,Tp=112,B=232,bx=200,sx1=300,sx2=346;
  const day=(d,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="1.2" stroke-linejoin="round" opacity="0.35"/>`;
  let b='';
  /* dây: (+) pin → phải → lên → trái tới công tắc/vật; công tắc → bóng; bóng → trái → xuống → (–) pin */
  const px=235,py=B;
  const vk=vat?(kh_VT_MAP[kh_bo(vat)]||'khac'):null,hw=vk?(kh_VT_HW[vk]||37):0,vc=(sx1+sx2)/2,kl=vc-hw-13,kr=vc+hw+13;
  const g1=vat?kr+14:sx2+6,g2=vat?kl-14:sx1-6;
  b+=day(`M${px+41} ${py} H${R} V${Tp} H${g1}`,'#d32f2f');
  b+=day(`M${g2} ${Tp} H${bx+10}`,'#37474f');
  b+=day(`M${bx-10} ${Tp} H${L} V${B} H${px-44}`,'#1565c0');
  b+=kh_pin(px,py);
  b+=kh_den(bx,Tp-36,sang,tt==='?');
  if(vat){const k=vk;b+=kh_kep(kl,Tp,1,'#1565c0')+kh_kep(kr,Tp,-1,'#d32f2f');b+=kh_g((sx1+sx2)/2,Tp,kh_VT[k]());
   if(k==='khac'){const LL=kh_wrapW(vat,66,11,true,1);b+=T((sx1+sx2)/2,Tp+4,LL[0],'middle','font-size="11" font-weight="bold" fill="#263238"')}
   const LL=kh_wrapW(vat,150,14,true,2);LL.forEach((l,i)=>{b+=T((sx1+sx2)/2,Tp+38+i*17,l,'middle','font-size="14" font-weight="bold" fill="#4a148c"')});
   b+=`<path d="M${(sx1+sx2)/2} ${Tp+12} V${Tp+22}" stroke="#7b1fa2" stroke-width="1.5"/>`}
  else{b+=kh_dau(sx1-6,Tp)+kh_dau(sx2+6,Tp);b+=kh_congtac(sx1,sx2,Tp+6,tt==='kin')}
  if(!an){const nh=(x,y,t,a)=>T(x,y,t,a||'middle','font-size="13" fill="#37474f" font-weight="bold"');
   b+=nh(px,B+38,'Pin')+nh(bx-52,Tp-50,'Bóng đèn','end')+nh(L+8,(Tp+B)/2+4,'Dây dẫn','start');
   if(!vat)b+=nh((sx1+sx2)/2,Tp+38,'Công tắc')}
  return svg(W,H,b)}

 /* ================= 4) BỘ PHẬN CỦA CÂY ================= */
 const kh_BP=['hoa','qua','la','than','re'];
 const kh_BP_TEN={hoa:'Hoa',qua:'Quả',la:'Lá',than:'Thân',re:'Rễ'};
 const kh_BP_MAP={re:'re',than:'than',la:'la',hoa:'hoa',qua:'qua',tatca:'tatca',ca:'tatca',all:'tatca'};
 const kh_la=(x,y,a,chum)=>chum?`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0 Q30 -9 74 -2 Q32 7 0 0Z" fill="#7cb342" stroke="#33691e" stroke-width="1.8"/><path d="M4 -1 Q34 -5 66 -2 M4 1 Q34 1 62 0 M6 -2.5 Q30 -7 56 -4" stroke="#c5e1a5" stroke-width="1" fill="none"/></g>`
  :`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0 Q18 -20 46 -4 Q20 18 0 0Z" fill="#7cb342" stroke="#33691e" stroke-width="1.8"/><path d="M0 0 L40 -4 M14 -2 l6 -8 M14 -2 l7 6 M26 -3 l6 -7 M26 -3 l6 6" stroke="#33691e" stroke-width="1.1" fill="none"/></g>`;
 function kh_caybophan(p){const hoi=kh_BP_MAP[kh_bo(p[0])];if(!hoi)return '';let chum=false,q=false;
  p.slice(1).forEach(x=>{const s=kh_bo(x);if(s==='rechum'||s==='chum')chum=true;else if(s==='recoc'||s==='coc')chum=false;else if(s==='?')q=true});
  const W=460,H=420,G=262,sx=180;let b='';
  /* đất */
  b+=`<rect x="20" y="${G}" width="300" height="${H-G-14}" rx="8" fill="#efebe9"/><path d="M20 ${G} H320" stroke="#795548" stroke-width="3"/>`;
  [[40,300],[90,350],[260,290],[290,370],[60,390],[230,395],[140,385]].forEach(d=>{b+=`<circle cx="${d[0]}" cy="${d[1]}" r="2.5" fill="#bcaaa4"/>`});
  /* tô nền bộ phận hỏi */
  const HL={hoa:`<circle cx="${sx}" cy="66" r="34"/>`,qua:`<circle cx="236" cy="150" r="27"/>`,la:`<ellipse cx="${chum?218:206}" cy="${chum?224:211}" rx="${chum?44:32}" ry="${chum?14:19}" transform="rotate(${chum?-10:-20} ${chum?218:206} ${chum?224:211})"/>`,than:`<rect x="${sx-17}" y="176" width="34" height="86" rx="14"/>`,re:`<ellipse cx="${sx}" cy="${G+62}" rx="${chum?80:76}" ry="62"/>`};
  if(hoi!=='tatca')b+=`<g fill="#fff176" stroke="#fbc02d" stroke-width="2" stroke-dasharray="5 3" opacity="0.9">${HL[hoi]}</g>`;
  /* rễ */
  if(chum){const RT=[[-60,40],[-44,70],[-26,92],[-8,104],[10,104],[28,92],[46,70],[62,40],[-16,82],[18,84]];RT.forEach(r=>{b+=`<path d="M${sx} ${G+2} Q${sx+r[0]*0.4} ${G+r[1]*0.5} ${sx+r[0]} ${G+r[1]}" stroke="#a1887f" stroke-width="3" fill="none" stroke-linecap="round"/>`})}
  else{b+=`<path d="M${sx-5} ${G} Q${sx-4} ${G+60} ${sx} ${G+118} Q${sx+4} ${G+60} ${sx+5} ${G}Z" fill="#bcaaa4" stroke="#8d6e63" stroke-width="2"/>`;
   [[18,-46,30],[18,48,26],[44,-40,58],[44,40,62],[70,-30,84],[72,30,88],[92,-18,104],[94,18,106]].forEach(r=>{b+=`<path d="M${sx} ${G+r[0]} Q${sx+r[1]*0.5} ${G+r[0]+4} ${sx+r[1]} ${G+r[2]}" stroke="#a1887f" stroke-width="2" fill="none" stroke-linecap="round"/>`})}
  /* thân + cành */
  b+=`<path d="M${sx-6} ${G+2} L${sx-4} 86 L${sx+4} 86 L${sx+6} ${G+2}Z" fill="#689f38" stroke="#33691e" stroke-width="2"/>`;
  b+=`<path d="M${sx+2} 170 Q${sx+30} 150 236 128" stroke="#558b2f" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  /* lá */
  if(chum)b+=kh_la(sx-2,214,-160,1)+kh_la(sx+2,236,-18,1)+kh_la(sx-2,160,-200,1)+kh_la(sx+2,126,-30,1)+kh_la(sx-2,104,-140,1);
  else b+=kh_la(sx-3,196,-160,0)+kh_la(sx+3,222,-20,0)+kh_la(sx-3,150,-195,0)+kh_la(sx+3,112,-35,0)+kh_la(sx-3,106,-140,0)+kh_la(220,140,-80,0);
  /* quả */
  b+=`<path d="M236 128 v6" stroke="#558b2f" stroke-width="3"/><circle cx="236" cy="152" r="17" fill="#e53935" stroke="#b71c1c" stroke-width="2"/><path d="M229 136 l7 4 l7 -4 l-3 6 h-8z" fill="#558b2f"/><ellipse cx="230" cy="147" rx="4" ry="6" fill="#ef9a9a"/>`;
  /* hoa */
  const nc=chum?6:5;for(let i=0;i<nc;i++){const a=i*360/nc-90,r=a*Math.PI/180,x=sx+15*Math.cos(r),y=66+15*Math.sin(r);b+=`<ellipse cx="${kh_n(x)}" cy="${kh_n(y)}" rx="13" ry="${chum?6.5:9}" fill="${chum?'#fff176':'#f48fb1'}" stroke="${chum?'#f9a825':'#c2185b'}" stroke-width="1.6" transform="rotate(${a} ${kh_n(x)} ${kh_n(y)})"/>`}
  b+=`<circle cx="${sx}" cy="66" r="7" fill="${chum?'#ff8f00':'#fdd835'}" stroke="${chum?'#e65100':'#f9a825'}" stroke-width="1.5"/>`;
  /* nhãn */
  const DIEM={hoa:[sx+22,62,66],qua:[252,150,148],la:[chum?222:210,chum?224:210,202],than:[sx+6,250,250],re:[sx+30,G+70,G+64]};
  const lx=356;
  kh_BP.forEach(k=>{const d=DIEM[k],dd=(k===hoi||hoi==='tatca');const ly=d[2];
   b+=Ln(d[0],d[1],lx-4,ly,'stroke="#546e7a" stroke-width="1.5"');
   b+=`<circle cx="${d[0]}" cy="${d[1]}" r="3" fill="#37474f"/>`;
   if(dd&&q)b+=kh_qbox(lx+42,ly,84,28,18);
   else b+=`<rect x="${lx}" y="${ly-14}" width="84" height="28" rx="7" fill="${k===hoi?'#fff176':'#f1f8e9'}" stroke="${k===hoi?'#f9a825':'#8bc34a'}" stroke-width="${k===hoi?2.4:1.6}"/>`+T(lx+42,ly+5,kh_BP_TEN[k],'middle','font-size="15" font-weight="bold" fill="#263238"')});
  return svg(W,H,b)}
 // DANG_KY: chuyenthe:p=>kh_chuyenthe(p)
 // DANG_KY: vongdoi:p=>kh_vongdoi(p)
 // DANG_KY: machdien:p=>kh_machdien(p)
 // DANG_KY: caybophan:p=>kh_caybophan(p)

 /* ---- v15.9.123: hình bài tập Toán lớp 1–2 kiểu SGK ---- */
 const T12_ON=(x,y,w,h,t,q,ex)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${q?'#fff8e1':'#fff'}" stroke="${q?'#f9a825':'#1f4e79'}" stroke-width="2" ${q?'stroke-dasharray="5 3"':''}/>`+T(x+w/2,y+h/2+7,t,'middle',`font-size="20" font-weight="bold" fill="${q?'#e65100':'#1f4e79'}"${ex||''}`);
 /* tachgop:<tổng>:<phần1>:<phần2> — sơ đồ tách – gộp số (ô '?' để điền) */
 function t12_tachgop(p){const v=p.slice(0,3).map(x=>String(x||'').trim().slice(0,4));if(v.some(x=>!x))return '';let b='';
  b+=`<line x1="70" y1="70" x2="170" y2="35" stroke="#333" stroke-width="2"/><line x1="70" y1="70" x2="170" y2="105" stroke="#333" stroke-width="2"/>`;
  b+=T12_ON(30,50,60,40,v[0],v[0]==='?')+T12_ON(160,15,60,40,v[1],v[1]==='?')+T12_ON(160,85,60,40,v[2],v[2]==='?');return svg(250,140,b)}
 /* dayso:<a>,<b>,...  — dãy ô số (ô '?' hoặc '…' để điền); tối đa 12 ô, tự xuống hàng sau 8 ô */
 function t12_dayso(p){const a=p.join(':').split(',').map(x=>x.trim()).filter(x=>x!=='').slice(0,12);if(a.length<2)return '';const per=Math.min(8,a.length),w=52,g=10;let b='';
  a.forEach((x,i)=>{const r=Math.floor(i/per),c=i%per;b+=T12_ON(10+c*(w+g),10+r*56,w,42,x==='…'?'…':x,x==='?'||x==='…')});return svg(20+per*(w+g)-g,10+Math.ceil(a.length/per)*56,b)}
 /* vatso:<lo|tui|xe|the|qua>:<s1>,<s2>,... — các vật mang số (lọ, túi, ô tô, tấm thẻ, quả bóng) */
 const T12_V={
  lo:(x,y,c)=>`<rect x="${x-20}" y="${y-36}" width="40" height="10" rx="3" fill="#e0b46b" stroke="#8d6e63"/><path d="M${x-22} ${y-26} h44 v6 q8 6 8 18 v50 q0 10 -10 10 h-40 q-10 0 -10 -10 v-50 q0 -12 8 -18z" fill="#fff" stroke="#5d8aa8" stroke-width="2"/>`,
  tui:(x,y,c)=>`<path d="M${x-12} ${y-34} q12 8 24 0 l-4 10 q22 10 22 40 q0 22 -28 22 q-28 0 -28 -22 q0 -30 22 -40z" fill="#e3f2fd" stroke="#1e88e5" stroke-width="2"/>`,
  xe:(x,y,c)=>`<rect x="${x-40}" y="${y-14}" width="80" height="34" rx="8" fill="${c}" stroke="#333" stroke-width="1.5"/><path d="M${x-26} ${y-14} l10 -16 h32 l10 16z" fill="${c}" stroke="#333" stroke-width="1.5"/><rect x="${x-14}" y="${y-26}" width="12" height="10" fill="#bbdefb"/><rect x="${x+2}" y="${y-26}" width="12" height="10" fill="#bbdefb"/><circle cx="${x-24}" cy="${y+22}" r="8" fill="#333"/><circle cx="${x+24}" cy="${y+22}" r="8" fill="#333"/><circle cx="${x-24}" cy="${y+22}" r="3" fill="#ccc"/><circle cx="${x+24}" cy="${y+22}" r="3" fill="#ccc"/>`,
  the:(x,y,c)=>`<rect x="${x-26}" y="${y-30}" width="52" height="56" rx="6" fill="#fffde7" stroke="#f9a825" stroke-width="2"/>`,
  qua:(x,y,c)=>`<circle cx="${x}" cy="${y}" r="27" fill="${c}" stroke="#333" stroke-width="1.5"/><path d="M${x} ${y-27} q4 -10 12 -12" stroke="#2e7d32" stroke-width="3" fill="none"/>`};
 const T12_MAU=['#ffeb3b','#ff8a65','#81c784','#64b5f6','#f48fb1','#ba68c8'];
 function t12_vatso(p){const k=own(T12_V,p[0])?p[0]:'the';const a=String(p.slice(1).join(':')).split(',').map(x=>x.trim()).filter(Boolean).slice(0,6);if(!a.length)return '';const w=k==='xe'?100:76;let b='';
  a.forEach((x,i)=>{const cx=10+w/2+i*w,cy=k==='xe'?60:k==='lo'?66:58;b+=T12_V[k](cx,cy,T12_MAU[i%T12_MAU.length])+T(cx,(k==='lo'?cy+22:cy+8),x,'middle',`font-size="${k==='xe'?20:22}" font-weight="bold" fill="${x==='?'?'#e65100':'#1f4e79'}"`)});
  return svg(20+a.length*w,k==='xe'?100:k==='lo'?128:108,b)}
 /* chuc:<túi|bó>:<số túi 10>[:<số lẻ>] — túi 10 quả / bó 10 que tính và que lẻ (đếm theo chục) */
 function t12_chuc(p){const k=p[0]==='bo'?'bo':'tui',n=Math.max(0,Math.min(10,+p[1]||0)),l=Math.max(0,Math.min(9,+p[2]||0));if(!n&&!l)return '';let b='',x=12;
  for(let i=0;i<n;i++){if(k==='tui'){b+=T12_V.tui(x+30,46,'')+T(x+30,58,'10','middle','font-size="13" font-weight="bold" fill="#1565c0"');x+=62}else{for(let j=0;j<10;j++)b+=`<rect x="${x+j*3.2}" y="14" width="3" height="60" fill="#ffb74d" stroke="#e65100" stroke-width=".5"/>`;b+=`<rect x="${x-2}" y="38" width="36" height="7" rx="2" fill="#e53935"/>`;x+=46}}
  for(let j=0;j<l;j++){b+=k==='tui'?`<circle cx="${x+12}" cy="52" r="10" fill="#e53935" stroke="#b71c1c"/>`:`<rect x="${x+4}" y="14" width="4" height="60" fill="#ffb74d" stroke="#e65100" stroke-width=".5"/>`;x+=k==='tui'?24:12}
  return svg(Math.max(120,x+12),90,b)}
 /* luoi:<số hàng>:<số cột>:<ô tô màu, đánh số từ 1 theo hàng, cách ,> — lưới ô vuông để đếm */
 function t12_luoi(p){const r=Math.max(1,Math.min(6,+p[0]||0)),c=Math.max(1,Math.min(8,+p[1]||0)),on=new Set(String(p[2]||'').split(',').map(x=>+x));const s=38;let b='';
  for(let i=0;i<r;i++)for(let j=0;j<c;j++){const id=i*c+j+1;b+=`<rect x="${12+j*s}" y="${12+i*s}" width="${s}" height="${s}" fill="${on.has(id)?'#7cb342':'#fff'}" stroke="#558b2f" stroke-width="2"/>`}
  return svg(24+c*s,24+r*s,b)}
 /* ---- v15.9.124: cây cao – thấp, bút chì & thước, hàng cây cách đều, khối hộp – khối lập phương, xếp khối thành chữ, quy luật ---- */
 const T12_CM={do:'#e53935',vang:'#fdd835',xanh:'#29b6f6',luc:'#7cb342',cam:'#fb8c00',hong:'#ec407a',tim:'#8e24aa'};
 const T12_TOI=(c,k)=>{const n=parseInt(c.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.round(r*k);g=Math.round(g*k);b=Math.round(b*k);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)};
 /* hộp chữ nhật nghiêng (mặt trước + nóc + hông) – góc dưới trái mặt trước tại (x,y) */
 const T12_HOP=(x,y,w,h,d,c)=>{const dx=d*0.6,dy=d*0.5;return `<polygon points="${x},${y-h} ${x+dx},${y-h-dy} ${x+w+dx},${y-h-dy} ${x+w},${y-h}" fill="${T12_TOI(c,1.15>1?1:1)}" stroke="#333" stroke-width="1.2" style=""/>`.replace(' style=""','')+`<polygon points="${x+w},${y} ${x+w},${y-h} ${x+w+dx},${y-h-dy} ${x+w+dx},${y-dy}" fill="${T12_TOI(c,0.78)}" stroke="#333" stroke-width="1.2"/><rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}" stroke="#333" stroke-width="1.2"/>`};
 const T12_TRU=(x,y,w,h,c)=>{const rx=w/2,ry=w/7,cx=x+rx;return `<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}" stroke="none"/><path d="M${x} ${y-h} V${y} A${rx} ${ry} 0 0 0 ${x+w} ${y} V${y-h}" fill="${c}" stroke="#333" stroke-width="1.2"/><ellipse cx="${cx}" cy="${y-h}" rx="${rx}" ry="${ry}" fill="${T12_TOI(c,1)}" stroke="#333" stroke-width="1.2"/>`};
 /* caycao:<chiều cao 1>,<chiều cao 2>,… (đơn vị tương đối 1–10) — hàng cây có nhãn A, B, C, D */
 function t12_caycao(p){const a=String(p[0]||'').split(',').map(Number).filter(x=>x>0).slice(0,5);if(a.length<2)return '';const mx=Math.max(...a),u=110/mx,W=90;let b=`<line x1="10" y1="140" x2="${20+a.length*W}" y2="140" stroke="#888" stroke-width="2"/>`;const mau=['#7cb342','#43a047','#f9a825','#e57373','#4db6ac'];
  a.forEach((v,i)=>{const cx=15+W/2+i*W,H=v*u,tr=Math.max(10,H*0.32),cr=Math.min(34,Math.max(9,H*0.36));b+=`<rect x="${cx-3.5}" y="${140-tr}" width="7" height="${tr}" fill="#8d6e63"/>`;const top=140-H;if(i%3===1)b+=`<polygon points="${cx},${top} ${cx+cr},${140-tr} ${cx-cr},${140-tr}" fill="${mau[i%5]}" stroke="#2e7d32"/>`;else b+=`<ellipse cx="${cx}" cy="${top+(H-tr)/2}" rx="${cr}" ry="${(H-tr)/2}" fill="${mau[i%5]}" stroke="#2e7d32"/>`;b+=T(cx,160,'ABCDE'[i],'middle','font-size="16" font-weight="bold" fill="#1565c0"')});
  return svg(30+a.length*W,170,b)}
 /* butchi:<dài cm>,<dài cm>,…[:thuoc] — bút chì xếp thẳng đầu ở vạch 0 của thước (1 cm = 34 px), nhãn A, B, C… */
 function t12_butchi(p){const a=String(p[0]||'').split(',').map(Number).filter(x=>x>0&&x<=15).slice(0,5);if(!a.length)return '';const u=34,x0=30,mx=Math.max(14,Math.ceil(Math.max(...a))+1);let b='',y=24;
  a.forEach((L,i)=>{const W=L*u;b+=`<polygon points="${x0},${y+9} ${x0+22},${y} ${x0+22},${y+18}" fill="#ffe0b2" stroke="#8d6e63"/><polygon points="${x0},${y+9} ${x0+7},${y+6.3} ${x0+7},${y+11.7}" fill="#555"/><rect x="${x0+22}" y="${y}" width="${W-22-12}" height="18" fill="#ffd54f" stroke="#c49000"/><line x1="${x0+22}" y1="${y+6}" x2="${x0+W-12}" y2="${y+6}" stroke="#e0a800"/><line x1="${x0+22}" y1="${y+12}" x2="${x0+W-12}" y2="${y+12}" stroke="#e0a800"/><rect x="${x0+W-12}" y="${y}" width="5" height="18" fill="#e64a19"/><rect x="${x0+W-7}" y="${y}" width="7" height="18" rx="3" fill="#43a047"/>`+T(x0+W+14,y+15,'ABCDE'[i],'start','font-size="16" font-weight="bold" fill="#1565c0"');y+=36});
  b+=`<rect x="${x0-14}" y="${y}" width="${mx*u+28}" height="34" rx="4" fill="#f8bbd0" stroke="#ad1457"/>`;for(let c=0;c<=mx;c++){const x=x0+c*u;b+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+12}" stroke="#333" stroke-width="1.3"/>`+T(x,y+27,c===0?'0 cm':String(c),'middle','font-size="11"');if(c<mx)b+=`<line x1="${x+u/2}" y1="${y}" x2="${x+u/2}" y2="${y+7}" stroke="#333"/>`}
  return svg(x0+mx*u+40,y+44,b)}
 /* hangcay:<số cây>:<Tên>=<vị trí 1..n>,… — hàng cây trồng cách đều, các bạn đứng cạnh gốc cây */
 function t12_hangcay(p){const n=Math.max(3,Math.min(12,+p[0]||0)),ds=String(p.slice(1).join(':')).split(',').map(x=>x.split('=')).filter(x=>x.length===2&&+x[1]>=1&&+x[1]<=n).slice(0,4);const W=52;let b=`<line x1="10" y1="120" x2="${20+n*W}" y2="120" stroke="#8d6e63" stroke-width="2"/>`;const mau=['#ef6c00','#5e35b1','#00897b','#c2185b'];
  for(let i=0;i<n;i++){const cx=15+W/2+i*W;b+=`<rect x="${cx-3}" y="78" width="6" height="42" fill="#8d6e63"/><polygon points="${cx},18 ${cx+20},84 ${cx-20},84" fill="#81c784" stroke="#388e3c"/>`}
  ds.forEach(([t,v],k)=>{const cx=15+W/2+(+v-1)*W;b+=`<circle cx="${cx}" cy="104" r="10" fill="${mau[k]}" stroke="#333"/>`+T(cx,145,String(t).slice(0,8),'middle',`font-size="13" font-weight="bold" fill="${mau[k]}"`)});
  return svg(30+n*W,155,b)}
 /* khoi3d:<lp|hcn|tru|cau>[-màu],… — hàng khối có nhãn A, B, C… (lp = khối lập phương, hcn = khối hộp chữ nhật) */
 function t12_khoi3d(p){const a=String(p.join(':')).split(',').map(s=>s.trim().split('-')).filter(x=>['lp','hcn','tru','cau'].includes(x[0])).slice(0,5);if(!a.length)return '';const W=110;let b='';
  a.forEach(([k,m],i)=>{const c=T12_CM[m]||['#8bc34a','#ffb74d','#fff176','#f06292','#64b5f6'][i%5],x=20+i*W,y=130;
   if(k==='lp')b+=T12_HOP(x+8,y,62,62,36,c);else if(k==='hcn')b+=(i%2?T12_HOP(x,y,84,40,30,c):T12_HOP(x+14,y,48,90,30,c));else if(k==='tru')b+=T12_TRU(x+14,y-8,58,80,c);else b+=`<circle cx="${x+44}" cy="${y-40}" r="38" fill="${c}" stroke="#333"/><ellipse cx="${x+30}" cy="${y-54}" rx="10" ry="6" fill="#fff" opacity=".5"/>`;
   b+=T(x+44,y+26,'ABCDE'[i],'middle','font-size="16" font-weight="bold" fill="#1565c0"')});return svg(20+a.length*W,166,b)}
 /* chukhoi:<L|T|U|H|C|E|I|O>,… — chữ cái xếp bằng các khối lập phương nhỏ */
 const T12_CHU={L:['10','10','11'],T:['111','010','010'],U:['101','101','111'],H:['101','111','101'],C:['11','10','11'],I:['1','1','1'],E:['11','11','11'].map((r,i)=>i===1?'11':r),O:['111','101','111']};
 function t12_chukhoi(p){const a=String(p[0]||'').split(',').map(s=>s.trim().toUpperCase()).filter(s=>own(T12_CHU,s)).slice(0,5);if(!a.length)return '';const s=30,dx=s*0.45,dy=s*0.4;let b='',X=20;
  for(const ch of a){const g=T12_CHU[ch],cols=Math.max(...g.map(r=>r.length));for(let r=g.length-1;r>=0;r--)for(let c=0;c<cols;c++)if(g[r][c]==='1'){const x=X+c*s,y=30+dy+(r+1)*s;b+=`<polygon points="${x},${y-s} ${x+dx},${y-s-dy} ${x+s+dx},${y-s-dy} ${x+s},${y-s}" fill="#fff59d" stroke="#555"/><polygon points="${x+s},${y} ${x+s},${y-s} ${x+s+dx},${y-s-dy} ${x+s+dx},${y-dy}" fill="#c0a000" stroke="#555"/><rect x="${x}" y="${y-s}" width="${s}" height="${s}" fill="#ffee58" stroke="#555"/>`}
   b+=T(X+cols*s/2,30+dy+3*s+26,ch,'middle','font-size="16" font-weight="bold" fill="#1565c0"');X+=cols*s+dx+34}
  return svg(X,30+dy+3*s+36,b)}
 /* quyluat:<khối-màu>,…,?,… — dãy khối theo quy luật, '?' là vị trí cần tìm (khối: lp | hcn) */
 function t12_quyluat(p){const a=String(p.join(':')).split(',').map(s=>s.trim()).slice(0,12);if(a.length<3)return '';let b='',x=12;
  for(const it of a){if(it==='?'){b+=T(x+22,78,'?','middle','font-size="30" font-weight="bold" fill="#1565c0"');x+=50;continue}const [k,m]=it.split('-');const c=T12_CM[m]||'#e0e0e0';if(k==='hcn'){b+=T12_HOP(x,96,52,30,20,c);x+=78}else{b+=T12_HOP(x,96,32,32,20,c);x+=58}}
  return svg(x+10,112,b)}
 /* ==== v15.9.125: DẠNG HÌNH THEO ĐỀ KIỂM TRA 2025–2026 (CV 7991) & ĐỀ VÀO 10 NĂM 2026 ==== */
 const D6=(v,d=1)=>(+v).toFixed(d).replace(/\.0+$/,'');
 /* @img:bdcot:<tên trục đứng>:<Dãy1|Dãy2>:<Nhãn=a|b,…>[:<tên trục ngang>] — biểu đồ cột đơn/cột kép, có lưới, số trên đầu cột, chú giải */
 function bt_bdcot(p){const yt=p[0]||'',ss=String(p[1]||'').split('|').filter(Boolean),it=String(p[2]||'').split(',').map(s=>s.split('=')).filter(x=>x.length===2).map(([k,v])=>[k.trim(),v.split('|').map(Number)]);
  const ns=Math.max(1,Math.min(3,ss.length||1));if(!it.length||it.some(x=>x[1].length<ns||x[1].slice(0,ns).some(v=>!isFinite(v)||v<0)))return '';
  const mx=Math.max(...it.flatMap(x=>x[1].slice(0,ns)),1);const st=[1,2,5,10,20,25,50,100,200,250,500,1000,2000,5000,10000].find(s=>mx/s<=6)||Math.ceil(mx/6);const top=Math.ceil(mx/st)*st;
  const bw=ns===1?34:Math.min(26,60/ns),gw=Math.max(ns*bw+22,Math.max(...it.map(x=>x[0].length))*7+12),L=58,W=L+it.length*gw+20,H=230+(ns>1?24:0),y0=190,hh=150,Y=v=>y0-hh*v/top;
  const MAU=[['#64b5f6','#1565c0'],['#ffb74d','#e65100'],['#81c784','#2e7d32']];
  let b=`<line x1="${L}" y1="${y0}" x2="${W-8}" y2="${y0}" stroke="#000" stroke-width="1.5"/><line x1="${L}" y1="${y0}" x2="${L}" y2="${Y(top)-14}" stroke="#000" stroke-width="1.5"/><polygon points="${L},${Y(top)-20} ${L-4},${Y(top)-11} ${L+4},${Y(top)-11}"/>`;
  for(let v=0;v<=top;v+=st){const y=Y(v);if(v)b+=`<line x1="${L}" y1="${y}" x2="${W-8}" y2="${y}" stroke="#ddd" stroke-dasharray="3 3"/>`;b+=`<line x1="${L-3}" y1="${y}" x2="${L}" y2="${y}" stroke="#000"/>`+T(L-6,y+4,D6(v,2),'end','font-size="11"')}
  b+=T(L+4,Y(top)-22,yt,'start','font-size="12" font-style="italic"');if(p[3])b+=T(W-8,y0+34,p[3],'end','font-size="12" font-style="italic"');
  it.forEach(([k,vs],i)=>{const x0=L+i*gw+(gw-ns*bw)/2;for(let s=0;s<ns;s++){const v=vs[s],x=x0+s*bw,y=Y(v);b+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw-2}" height="${(y0-y).toFixed(1)}" fill="${MAU[s][0]}" stroke="${MAU[s][1]}"/>`+T((x+bw/2-1).toFixed(1),(y-4).toFixed(1),D6(v,2),'middle','font-size="11"')}b+=T((L+i*gw+gw/2).toFixed(1),y0+16,k,'middle','font-size="12"')});
  if(ns>1){let lx=L;ss.slice(0,ns).forEach((n,s)=>{b+=`<rect x="${lx}" y="${H-18}" width="14" height="10" fill="${MAU[s][0]}" stroke="${MAU[s][1]}"/>`+T(lx+18,H-9,n,'start','font-size="12"');lx+=26+n.length*7})}
  return svg(Math.round(W),H,b)}
 /* @img:can:dia:<trái>:<phải>[:bang|trai|phai] (mỗi bên: vật cách nhau '+'; 'qc 1kg' = quả cân) | @img:can:dongho:<số chỉ>:<tối đa>:<đơn vị> */
 function bt_can(p){if(p[0]==='dongho'){const v=+p[1],mx=+p[2]||5,u=p[3]||'kg';if(!(v>=0&&v<=mx))return '';const cx=110,cy=118,R=70;let b=`<rect x="30" y="40" width="160" height="170" rx="22" fill="#eceff1" stroke="#000" stroke-width="2"/><rect x="40" y="18" width="140" height="22" rx="4" fill="#cfd8dc" stroke="#000" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="${R+6}" fill="#fff" stroke="#000" stroke-width="1.5"/>`;
   const nb=mx<=10?mx*(mx<=5?10:5):20,a=t=>(-90+330*t)*Math.PI/180;for(let k=0;k<=nb;k++){const t=k/nb,lg=k%(nb/mx>=5?(nb/mx):1)===0,r1=lg?R-12:R-6;b+=`<line x1="${(cx+R*Math.cos(a(t))).toFixed(1)}" y1="${(cy+R*Math.sin(a(t))).toFixed(1)}" x2="${(cx+r1*Math.cos(a(t))).toFixed(1)}" y2="${(cy+r1*Math.sin(a(t))).toFixed(1)}" stroke="#000" stroke-width="${lg?1.6:0.8}"/>`}
   const sb=mx<=10?1:mx/10;for(let v2=0;v2<=mx+1e-9;v2+=sb){const t=v2/mx;b+=T((cx+(R-24)*Math.cos(a(t))).toFixed(1),(cy+(R-24)*Math.sin(a(t))+4).toFixed(1),D6(v2,1),'middle','font-size="12"')}
   const t=v/mx;b+=`<line x1="${cx}" y1="${cy}" x2="${(cx+(R-8)*Math.cos(a(t))).toFixed(1)}" y2="${(cy+(R-8)*Math.sin(a(t))).toFixed(1)}" stroke="#c62828" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="5" fill="#c62828"/>`+T(cx,cy+34,u,'middle','font-size="13" font-weight="bold"');return svg(220,226,b)}
  const side=s=>String(s||'').split('+').map(x=>x.trim()).filter(Boolean).slice(0,4);const Lf=side(p[1]),Rt=side(p[2]);if(!Lf.length&&!Rt.length)return '';const lech=p[3]==='trai'?1:p[3]==='phai'?-1:0,ang=lech*7*Math.PI/180;
  const cx=170,cy=70,arm=110,lx=cx-arm*Math.cos(ang),ly=cy+arm*Math.sin(ang),rx=cx+arm*Math.cos(ang),ry=cy-arm*Math.sin(ang);
  let b=`<path d="M${cx-48} 230 L${cx+48} 230 L${cx+12} 210 L${cx+8} ${cy} L${cx-8} ${cy} L${cx-12} 210 Z" fill="#b0bec5" stroke="#000" stroke-width="1.5"/><line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#000" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="6" fill="#fff" stroke="#000" stroke-width="2"/><path d="M${cx} ${cy-6} l-5 -16 h10 z" fill="#c62828"/>`;
  const pan=(x,y,its)=>{let s=`<line x1="${x}" y1="${y}" x2="${x-40}" y2="${y+70}" stroke="#555"/><line x1="${x}" y1="${y}" x2="${x+40}" y2="${y+70}" stroke="#555"/><path d="M${x-55} ${y+70} Q${x} ${y+92} ${x+55} ${y+70} Z" fill="#cfd8dc" stroke="#000" stroke-width="1.5"/>`;
   const w=its.map(t=>/^qc\s/.test(t)?40:Math.max(36,t.length*7+10)),tw=w.reduce((a2,c)=>a2+c,0)+(its.length-1)*3;let xx=x-tw/2;
   its.forEach((t,i)=>{const ww=w[i];if(/^qc\s/.test(t)){const lb=t.slice(3);s+=`<path d="M${xx+6} ${y+70} L${xx+ww-6} ${y+70} L${xx+ww-11} ${y+42} L${xx+11} ${y+42} Z" fill="#78909c" stroke="#000"/><rect x="${xx+ww/2-5}" y="${y+35}" width="10" height="7" fill="#78909c" stroke="#000"/>`+T(xx+ww/2,y+62,lb,'middle','font-size="11" fill="#fff" font-weight="bold"')}else s+=`<rect x="${xx}" y="${y+40}" width="${ww}" height="30" rx="8" fill="#fff3e0" stroke="#e65100"/>`+T(xx+ww/2,y+60,t,'middle','font-size="12"');xx+=ww+3});return s};
  b+=pan(lx,ly,Lf)+pan(rx,ry,Rt);return svg(340,240,b)}
 /* @img:xs:xucxac:<1..6,…> | xs:xu:<S|N,…> | xs:the:<nhãn,…> | xs:vong:<nhãn,…>[:<ô kim chỉ>] | xs:tui:<màu=số,…> (đỏ, xanh, vàng, trắng, đen, tím) | xs:cay:<A|B>:<C|D> (sơ đồ cây 2 bước) */
 function bt_xs(p){const k=p[0],L=String(p[1]||'').split(',').map(s=>s.trim()).filter(Boolean).slice(0,12);if(!L.length)return '';let b='';
  if(k==='xucxac'){const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};if(L.some(v=>!P[v]))return '';
   L.forEach((v,i)=>{const x=14+i*70,y=14;b+=`<rect x="${x}" y="${y}" width="56" height="56" rx="9" fill="#fff" stroke="#000" stroke-width="2"/>`+P[v].map(([a,c])=>`<circle cx="${x+28+a*15}" cy="${y+28+c*15}" r="5" fill="${v==1?'#c62828':'#000'}"/>`).join('')});return svg(14+L.length*70,84,b)}
  if(k==='xu'){if(L.some(v=>!/^[SN]$/.test(v)))return '';L.forEach((v,i)=>{const x=44+i*80;b+=`<circle cx="${x}" cy="44" r="32" fill="#ffd54f" stroke="#b28704" stroke-width="2.5"/><circle cx="${x}" cy="44" r="25" fill="none" stroke="#b28704"/>`+T(x,51,v==='S'?'S':'N','middle','font-size="20" font-weight="bold" font-style="normal" font-family="Arial"')+T(x,92,v==='S'?'Sấp':'Ngửa','middle','font-size="12"')});return svg(8+L.length*80,100,b)}
  if(k==='the'){L.forEach((v,i)=>{const x=10+i*58;b+=`<rect x="${x}" y="10" width="48" height="66" rx="6" fill="#e3f2fd" stroke="#1565c0" stroke-width="2"/>`+T(x+24,50,v,'middle',`font-size="${v.length>2?14:22}" font-weight="bold" font-style="normal" font-family="Arial"`)});return svg(20+L.length*58-10,86,b)}
  if(k==='vong'){const n=L.length;if(n<2)return '';const cx=110,cy=110,R=90,C=['#ef9a9a','#90caf9','#a5d6a7','#fff59d','#ce93d8','#ffcc80','#80deea','#f48fb1'];
   L.forEach((v,i)=>{const a0=(-90+360*i/n)*Math.PI/180,a1=(-90+360*(i+1)/n)*Math.PI/180,am=(a0+a1)/2;b+=`<path d="M${cx} ${cy} L${(cx+R*Math.cos(a0)).toFixed(1)} ${(cy+R*Math.sin(a0)).toFixed(1)} A${R} ${R} 0 0 1 ${(cx+R*Math.cos(a1)).toFixed(1)} ${(cy+R*Math.sin(a1)).toFixed(1)} Z" fill="${C[i%8]}" stroke="#000" stroke-width="1.5"/>`+T((cx+R*0.72*Math.cos(am)).toFixed(1),(cy+R*0.72*Math.sin(am)+5).toFixed(1),v,'middle',`font-size="${v.length>3?12:16}" font-weight="bold" font-style="normal" font-family="Arial"`)});
   const kc=+p[2],am=isFinite(kc)&&kc>=1&&kc<=n?(-90+360*(kc-0.5)/n)*Math.PI/180:-Math.PI/2+0.35;b+=`<line x1="${cx}" y1="${cy}" x2="${(cx+38*Math.cos(am)).toFixed(1)}" y2="${(cy+38*Math.sin(am)).toFixed(1)}" stroke="#000" stroke-width="4"/><polygon points="${(cx+50*Math.cos(am)).toFixed(1)},${(cy+50*Math.sin(am)).toFixed(1)} ${(cx+34*Math.cos(am+0.3)).toFixed(1)},${(cy+34*Math.sin(am+0.3)).toFixed(1)} ${(cx+34*Math.cos(am-0.3)).toFixed(1)},${(cy+34*Math.sin(am-0.3)).toFixed(1)}"/><circle cx="${cx}" cy="${cy}" r="7" fill="#000"/>`;return svg(220,220,b)}
  if(k==='tui'){const M={'đỏ':'#e53935','xanh':'#1e88e5','vàng':'#fdd835','trắng':'#fff','đen':'#212121','tím':'#8e24aa','cam':'#fb8c00','hồng':'#f06292'};const bl=[];for(const e of L){const [c,n]=e.split('=');if(!M[c]||!(+n>=1&&+n<=12))return '';for(let j=0;j<+n;j++)bl.push(M[c])}if(bl.length>24)return '';
   const per=Math.min(6,Math.ceil(Math.sqrt(bl.length*1.6))),rows=Math.ceil(bl.length/per),W=Math.max(170,per*30+60),H=rows*30+80;b+=`<path d="M20 50 Q${W/2} 30 ${W-20} 50 L${W-34} ${H-12} Q${W/2} ${H+4} 34 ${H-12} Z" fill="#efebe9" stroke="#5d4037" stroke-width="2"/><path d="M${W/2-26} 44 q26 -40 52 0" fill="none" stroke="#5d4037" stroke-width="3"/>`;
   bl.forEach((c,i)=>{const r=Math.floor(i/per),cI=i%per,n2=Math.min(per,bl.length-r*per);b+=`<circle cx="${(W/2+(cI-(n2-1)/2)*30).toFixed(1)}" cy="${70+r*30}" r="12" fill="${c}" stroke="#000" stroke-width="1.2"/>`});return svg(W,H+6,b)}
  if(k==='cay'){const A=String(p[1]||'').split('|').filter(Boolean).slice(0,4),B=String(p[2]||'').split('|').filter(Boolean).slice(0,4);if(!A.length||!B.length)return '';const n=A.length*B.length,H=Math.max(120,n*24+20),W=300;
   A.forEach((a,i)=>{const ya=H*(i+0.5)/A.length;b+=`<line x1="22" y1="${H/2}" x2="118" y2="${ya}" stroke="#000"/>`+T(130,ya+5,a,'middle','font-size="14" font-weight="bold"');B.forEach((c,j)=>{const yb=H*((i*B.length+j)+0.5)/n;b+=`<line x1="144" y1="${ya}" x2="228" y2="${yb}" stroke="#000"/>`+T(240,yb+5,c,'middle','font-size="14" font-weight="bold"')+T(296,yb+5,'('+a+'; '+c+')','end','font-size="11" fill="#555"')})});b+=`<circle cx="18" cy="${H/2}" r="4" fill="#000"/>`;return svg(W+60,H,b)}
  return ''}
 /* @img:tt:<loại>:cao=<nhãn>;xa=<nhãn>;goc=<số độ>;… — mô hình thực tế góc nâng/góc hạ (loại: cot|cay|toa|thap|thang|bong|ha|maybay|caotruot)
    nhãn có thể là số kèm đơn vị hoặc '?'; goc là số đo dùng để dựng đúng tỉ lệ và ghi α nếu 'gocnhan=α' */
 function bt_tt(p){const k=p[0],O={};String(p[1]||'').split(';').forEach(e=>{const i=e.indexOf('=');if(i>0)O[e.slice(0,i).trim()]=e.slice(i+1).trim()});
  const g=+O.goc;if(!(g>5&&g<85))return '';const gl=O.gocnhan||(g+'°'),r=g*Math.PI/180;let b='',W=360,H=250;const Xg=40,Yg=210;const ar=(x,y,a0,a1,R)=>{const p0=[x+R*Math.cos(a0),y-R*Math.sin(a0)],p1=[x+R*Math.cos(a1),y-R*Math.sin(a1)];return `<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${R} ${R} 0 0 0 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="#000" stroke-width="1.3"/>`};
  const goc=(x,y,a0,a1,R)=>ar(x,y,a0,a1,R)+T((x+(R+14)*Math.cos((a0+a1)/2)).toFixed(1),(y-(R+14)*Math.sin((a0+a1)/2)+5).toFixed(1),gl,'middle','font-size="13"');
  const vu=(x,y,dx,dy)=>`<path d="M${x+dx*10} ${y} L${x+dx*10} ${y-dy*10} L${x} ${y-dy*10}" fill="none" stroke="#000" stroke-width="1.2"/>`;
  const dat=`<line x1="10" y1="${Yg}" x2="${W-10}" y2="${Yg}" stroke="#000" stroke-width="2"/>`+Array.from({length:17},(_,i)=>`<line x1="${16+i*20}" y1="${Yg}" x2="${8+i*20}" y2="${Yg+7}" stroke="#777"/>`).join('');
  if(['cot','cay','toa','thap','bong'].includes(k)){let d=240,h=d*Math.tan(r);if(h>170){h=170;d=h/Math.tan(r)}const xA=W-60-d<20?20:W-70-d,xB=xA+d,yT=Yg-h;
   let ob='';if(k==='cot')ob=`<line x1="${xB}" y1="${Yg}" x2="${xB}" y2="${yT}" stroke="#555" stroke-width="4"/><path d="M${xB} ${yT} l30 8 l-30 8 z" fill="#e53935"/>`;
   else if(k==='cay'||k==='bong')ob=`<rect x="${xB-5}" y="${Yg-h*0.45}" width="10" height="${h*0.45}" fill="#795548"/><ellipse cx="${xB}" cy="${yT+h*0.3}" rx="${Math.max(22,h*0.22)}" ry="${h*0.3}" fill="#66bb6a" stroke="#2e7d32"/>`;
   else if(k==='toa')ob=`<rect x="${xB}" y="${yT}" width="46" height="${h}" fill="#cfd8dc" stroke="#000" stroke-width="1.5"/>`+Array.from({length:Math.floor(h/26)},(_,i)=>`<rect x="${xB+8}" y="${yT+8+i*26}" width="11" height="14" fill="#90caf9"/><rect x="${xB+27}" y="${yT+8+i*26}" width="11" height="14" fill="#90caf9"/>`).join('');
   else ob=`<path d="M${xB-14} ${Yg} L${xB-5} ${yT} L${xB+5} ${yT} L${xB+14} ${Yg} Z" fill="#eceff1" stroke="#000" stroke-width="1.5"/>`;
   b=dat+ob+`<line x1="${xA}" y1="${Yg}" x2="${xB}" y2="${yT}" stroke="${k==='bong'?'#f9a825':'#000'}" stroke-width="1.6" stroke-dasharray="${k==='bong'?'':'6 4'}"/>`+`<line x1="${xB}" y1="${Yg}" x2="${xB}" y2="${yT}" stroke="#000" stroke-width="1.2" stroke-dasharray="${k==='toa'?'':'2 0'}"/>`+vu(xB,Yg,-1,1)+goc(xA,Yg,0,r,30);
   if(k==='bong')b+=`<circle cx="${xA-24}" cy="${Yg-d*Math.tan(r)-40<20?30:Yg-(d+30)*Math.tan(r)}" r="14" fill="#fdd835" stroke="#f9a825"/>`+`<line x1="${xA}" y1="${Yg+3}" x2="${xB}" y2="${Yg+3}" stroke="#424242" stroke-width="5" opacity=".55"/>`;
   if(O.cao)b+=T(xB+(k==='toa'?52:k==='cot'?36:k==='thap'?20:Math.max(22,h*0.22)+8),(Yg+yT)/2+5,O.cao,'start','font-size="13"');if(O.xa)b+=T((xA+xB)/2,Yg+26,O.xa,'middle','font-size="13"');if(O.ngam)b+=T((xA+xB)/2-10,(Yg+yT)/2-8,O.ngam,'end','font-size="13"');
   if(O.A)b+=T(xA,Yg+20,O.A);if(O.B)b+=T(xB+12,Yg+20,O.B);if(O.C)b+=T(xB-14,yT-2,O.C);return svg(W,H,b)}
  if(k==='thang'){let L=220;const h=L*Math.sin(r),d=L*Math.cos(r),xw=W-80,xA=xw-d,yT=Yg-h;b=dat+`<rect x="${xw}" y="${Yg-200}" width="24" height="200" fill="#d7ccc8" stroke="#000" stroke-width="1.5"/>`;
   const n=Math.floor(L/22),ox=-6*Math.sin(r),oy=-6*Math.cos(r);b+=`<line x1="${xA+ox}" y1="${Yg+oy}" x2="${xw+ox}" y2="${yT+oy}" stroke="#8d6e63" stroke-width="3"/><line x1="${xA-ox}" y1="${Yg-oy}" x2="${xw-ox}" y2="${yT-oy}" stroke="#8d6e63" stroke-width="3"/>`;
   for(let i=1;i<n;i++){const t=i/n,x=xA+d*t,y=Yg-h*t;b+=`<line x1="${(x+ox).toFixed(1)}" y1="${(y+oy).toFixed(1)}" x2="${(x-ox).toFixed(1)}" y2="${(y-oy).toFixed(1)}" stroke="#8d6e63" stroke-width="2"/>`}
   b+=vu(xw,Yg,-1,1)+goc(xA,Yg,0,r,30);if(O.dai)b+=T((xA+xw)/2-14,(Yg+yT)/2-6,O.dai,'end','font-size="13"');if(O.cao)b+=T(xw+30,(Yg+yT)/2+5,O.cao,'start','font-size="13"');if(O.xa)b+=T((xA+xw)/2,Yg+26,O.xa,'middle','font-size="13"');return svg(W,H,b)}
  if(k==='ha'||k==='maybay'){let d=230,h=d*Math.tan(r);if(h>150){h=150;d=h/Math.tan(r)}const xT=80,yT=Yg-h,xB=xT+d;b=k==='ha'?`<path d="M10 ${Yg} Q${W/2} ${Yg-6} ${W-10} ${Yg}" fill="none" stroke="#1e88e5" stroke-width="2"/><rect x="10" y="${Yg}" width="${W-20}" height="16" fill="#e3f2fd"/><path d="M${xT-16} ${Yg} L${xT-8} ${yT} L${xT+8} ${yT} L${xT+16} ${Yg} Z" fill="#eceff1" stroke="#000" stroke-width="1.5"/><path d="M${xB-20} ${Yg-8} L${xB+20} ${Yg-8} L${xB+12} ${Yg} L${xB-12} ${Yg} Z" fill="#8d6e63" stroke="#000"/><line x1="${xB}" y1="${Yg-8}" x2="${xB}" y2="${Yg-34}" stroke="#000"/><path d="M${xB} ${Yg-34} l16 18 h-16 z" fill="#fff" stroke="#000"/>`
   :dat+`<path d="M${xT-22} ${yT} l40 -4 l8 -10 l4 0 l-2 12 l14 2 l0 4 l-14 2 l2 12 l-4 0 l-8 -10 l-40 -4 z" fill="#90a4ae" stroke="#000"/>`;
   b+=`<line x1="${xT}" y1="${yT}" x2="${xB+40}" y2="${yT}" stroke="#000" stroke-width="1.2" stroke-dasharray="6 4"/><line x1="${xT}" y1="${yT}" x2="${xB}" y2="${Yg}" stroke="#000" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="${xT}" y1="${yT}" x2="${xT}" y2="${Yg}" stroke="#000" stroke-width="1.2"/>`+vu(xT,Yg,1,1)+ar(xT,yT,-r,0,34)+T((xT+50*Math.cos(r/2)).toFixed(1),(yT+50*Math.sin(r/2)+5).toFixed(1),gl,'start','font-size="13"');
   if(O.cao)b+=T(xT-(k==='ha'?20:8),(Yg+yT)/2+5,O.cao,'end','font-size="13"');if(O.xa)b+=T((xT+xB)/2,Yg+(k==='ha'?32:26),O.xa,'middle','font-size="13"');return svg(W,H+(k==='ha'?14:0),b)}
  if(k==='caotruot'){let L=200;const h=L*Math.sin(r),d=L*Math.cos(r),xT=60,yT=Yg-h,xE=xT+d;b=dat+`<line x1="${xT}" y1="${yT}" x2="${xE}" y2="${Yg}" stroke="#e53935" stroke-width="5"/><line x1="${xT}" y1="${yT}" x2="${xT}" y2="${Yg}" stroke="#555" stroke-width="3"/><rect x="${xT-26}" y="${yT-4}" width="26" height="6" fill="#555"/>`+vu(xT,Yg,1,1)+ar(xE,Yg,Math.PI-r,Math.PI,30)+T((xE-48*Math.cos(r/2)).toFixed(1),(Yg-48*Math.sin(r/2)+5).toFixed(1),gl,'end','font-size="13"');
   if(O.dai)b+=T((xT+xE)/2+14,(Yg+yT)/2-8,O.dai,'start','font-size="13"');if(O.cao)b+=T(xT-8,(Yg+yT)/2+5,O.cao,'end','font-size="13"');if(O.xa)b+=T((xT+xE)/2,Yg+26,O.xa,'middle','font-size="13"');return svg(W,H,b)}
  return ''}
 /* ==== v15.9.125: BIỂU THỨC TOÁN HỌC AN TOÀN (không dùng eval) – để hình dựng theo công thức: số, + − * / ^, ngoặc, sqrt, sin/cos/tan (độ), abs, pi, biến #a=… ==== */
 function bt_ev(str,V){const s=String(str).replace(/\s+/g,'').replace(/−/g,'-').replace(/×/g,'*').replace(/:/g,'/').replace(/,/g,'.');let i=0;
  const num=()=>{const m=s.slice(i).match(/^\d+(\.\d+)?/);if(!m)throw 0;i+=m[0].length;return +m[0]};
  const F={sqrt:Math.sqrt,abs:Math.abs,round:Math.round,floor:Math.floor,ceil:Math.ceil,sign:Math.sign,log:Math.log10,ln:Math.log,exp:Math.exp,sin:x=>Math.sin(x*Math.PI/180),cos:x=>Math.cos(x*Math.PI/180),tan:x=>Math.tan(x*Math.PI/180),asin:x=>Math.asin(x)*180/Math.PI,acos:x=>Math.acos(x)*180/Math.PI,atan:x=>Math.atan(x)*180/Math.PI};
  const atom=()=>{if(s[i]==='('){i++;const v=add();if(s[i]!==')')throw 0;i++;return v}if(s[i]==='-'){i++;return -pw()}if(s[i]==='+'){i++;return pw()}
   const m=s.slice(i).match(/^[a-zA-Z_][a-zA-Z0-9_]*/);if(m){i+=m[0].length;const n=m[0];if(n==='pi')return Math.PI;if(own(F,n)){if(s[i]!=='(')throw 0;i++;const v=add();if(s[i]!==')')throw 0;i++;return F[n](v)}if(V&&own(V,n))return V[n];throw 0}return num()};
  const pw=()=>{let b=atom();if(s[i]==='^'){i++;const e=pw();b=Math.pow(b,e)}return b};
  const mul=()=>{let v=pw();for(;;){if(s[i]==='*'){i++;v*=pw()}else if(s[i]==='/'){i++;v/=pw()}else if(s[i]&&/[a-zA-Z(]/.test(s[i])&&/[\d)]/.test(s[i-1]||'')){v*=pw()}else return v}};
  const add=()=>{let v=mul();for(;;){if(s[i]==='+'){i++;v+=mul()}else if(s[i]==='-'){i++;v-=mul()}else return v}};
  try{const v=add();if(i!==s.length||!isFinite(v))return NaN;return v}catch(e){return NaN}}
 /* @img:ham:<f1>;<f2>…:<xmin>:<xmax>[:giao] — đồ thị hàm số y = f(x) trên hệ trục Oxy (lưới, vạch chia, tên hàm); 'giao' đánh dấu giao điểm của f1, f2 */
 function bt_ham(p){const fs=String(p[0]||'').split(';').map(x=>x.trim()).filter(Boolean).slice(0,3);let x0=bt_ev(p[1]||-4),x1=bt_ev(p[2]||4);if(!fs.length||!(x1>x0))return '';
  const N=160,curves=fs.map(f=>{const pts=[];for(let k=0;k<=N;k++){const x=x0+(x1-x0)*k/N,y=bt_ev(f,{x});if(isFinite(y))pts.push([x,y])}return pts});if(curves.some(c=>c.length<2))return '';
  let ys=curves.flat().map(q=>q[1]);let y0=Math.min(0,...ys),y1=Math.max(0,...ys);y0=Math.max(y0,-12);y1=Math.min(y1,12);if(y1-y0<2){y1+=1;y0-=1}
  const X0=Math.min(0,x0),X1=Math.max(0,x1),u=Math.max(22,Math.min(30,Math.min(380/(X1-X0+1),320/(y1-y0+1)))),M=26,W=(X1-X0+1)*u+2*M,H=(y1-y0+1)*u+2*M;const tx=x=>M+(x-X0+0.5)*u,ty=y=>M+(y1-y+0.5)*u;
  let b='';for(let x=Math.ceil(X0);x<=Math.floor(X1);x++)b+=`<line x1="${tx(x)}" y1="${ty(y1+0.4)}" x2="${tx(x)}" y2="${ty(y0-0.4)}" stroke="#e3e3e3"/>`;for(let y=Math.ceil(y0);y<=Math.floor(y1);y++)b+=`<line x1="${tx(X0-0.4)}" y1="${ty(y)}" x2="${tx(X1+0.4)}" y2="${ty(y)}" stroke="#e3e3e3"/>`;
  b+=`<line x1="${tx(X0-0.45)}" y1="${ty(0)}" x2="${tx(X1+0.45)}" y2="${ty(0)}" stroke="#000" stroke-width="1.4"/><polygon points="${tx(X1+0.45)},${ty(0)} ${tx(X1+0.45)-8},${ty(0)-4} ${tx(X1+0.45)-8},${ty(0)+4}"/><line x1="${tx(0)}" y1="${ty(y0-0.45)}" x2="${tx(0)}" y2="${ty(y1+0.45)}" stroke="#000" stroke-width="1.4"/><polygon points="${tx(0)},${ty(y1+0.45)} ${tx(0)-4},${ty(y1+0.45)+8} ${tx(0)+4},${ty(y1+0.45)+8}"/>`+T(tx(X1+0.45)-2,ty(0)+16,'x')+T(tx(0)+9,ty(y1+0.45)+8,'y','start')+T(tx(0)-9,ty(0)+15,'O');
  for(let x=Math.ceil(X0);x<=Math.floor(X1);x++)if(x)b+=`<line x1="${tx(x)}" y1="${ty(0)-3}" x2="${tx(x)}" y2="${ty(0)+3}" stroke="#000"/>`+T(tx(x),ty(0)+15,String(x).replace('-','−'),'middle','font-size="11"');
  for(let y=Math.ceil(y0);y<=Math.floor(y1);y++)if(y)b+=`<line x1="${tx(0)-3}" y1="${ty(y)}" x2="${tx(0)+3}" y2="${ty(y)}" stroke="#000"/>`+T(tx(0)-7,ty(y)+4,String(y).replace('-','−'),'end','font-size="11"');
  const MAU=['#1565c0','#c62828','#2e7d32'];
  curves.forEach((c,k)=>{let d='',pen=false;c.forEach(q=>{if(q[1]<y0-0.45||q[1]>y1+0.45){pen=false;return}d+=(pen?'L':'M')+tx(q[0]).toFixed(1)+' '+ty(q[1]).toFixed(1)+' ';pen=true});b+=`<path d="${d}" fill="none" stroke="${MAU[k]}" stroke-width="2"/>`;const lq=c.filter(q=>q[1]>=y0&&q[1]<=y1).slice(-1)[0];if(lq)b+=T(Math.min(W-6,tx(lq[0])+4),ty(lq[1])-6,'y = '+fs[k].replace(/\*/g,'').replace(/\^2/g,'²').replace(/\^3/g,'³').replace(/-/g,'−').replace(/(\d)\.(\d)/g,'$1,$2'),'end',`font-size="12" fill="${MAU[k]}" stroke="#fff" stroke-width="3" paint-order="stroke"`)});
  for(const o of p.slice(3))if(/^diem=/.test(o))o.slice(5).split(',').forEach(xs=>{const x=bt_ev(xs),y=bt_ev(fs[0],{x});if(!isFinite(x)||!isFinite(y)||y<y0-0.45||y>y1+0.45)return;b+=`<path d="M${tx(x).toFixed(1)} ${ty(0).toFixed(1)} V${ty(y).toFixed(1)} H${tx(0).toFixed(1)}" fill="none" stroke="#000" stroke-dasharray="4 3"/><circle cx="${tx(x).toFixed(1)}" cy="${ty(y).toFixed(1)}" r="3.2" fill="#000"/>`});
  if(p.slice(3).includes('giao')&&fs.length>=2){for(let k=0;k<N;k++){const a=curves[0][k],a2=curves[0][k+1],c=curves[1][k],c2=curves[1][k+1];if(!a||!a2||!c||!c2)continue;const d1=a[1]-c[1],d2=a2[1]-c2[1];if(d1===0||d1*d2<0){const t=d1===0?0:d1/(d1-d2),x=a[0]+(a2[0]-a[0])*t,y=a[1]+(a2[1]-a[1])*t;b+=`<circle cx="${tx(x).toFixed(1)}" cy="${ty(y).toFixed(1)}" r="3.2" fill="#000"/>`}}}
  return svg(Math.round(W),Math.round(H),b)}
 /* ==== v15.9.125: ĐỘNG CƠ ĐỒ HOẠ HÌNH HỌC – dựng điểm bằng thuật toán (tam giác theo 3 cạnh, chân đường vuông góc, trung điểm, giao điểm, tâm đường tròn ngoại/nội tiếp, trọng tâm…), tự co giãn khung, tự đặt nhãn ra ngoài; hình không gian chiếu xiên, tự tìm cạnh khuất (nét đứt) ==== */
 const DH={
  sub:(a,b)=>[a[0]-b[0],a[1]-b[1]],add:(a,b)=>[a[0]+b[0],a[1]+b[1]],mul:(a,k)=>[a[0]*k,a[1]*k],len:a=>Math.hypot(a[0],a[1]),
  unit:a=>{const l=Math.hypot(a[0],a[1])||1;return[a[0]/l,a[1]/l]},rot:(a,t)=>[a[0]*Math.cos(t)-a[1]*Math.sin(t),a[0]*Math.sin(t)+a[1]*Math.cos(t)],
  x2:(a,b,c,d)=>{const r=DH.sub(b,a),s=DH.sub(d,c),den=r[0]*s[1]-r[1]*s[0];if(Math.abs(den)<1e-9)return null;const t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/den;return DH.add(a,DH.mul(r,t))},
  foot:(p,a,b)=>{const ab=DH.sub(b,a),t=((p[0]-a[0])*ab[0]+(p[1]-a[1])*ab[1])/((ab[0]**2+ab[1]**2)||1);return DH.add(a,DH.mul(ab,t))},
  cc:(a,b,c)=>{const d=2*(a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1]));if(Math.abs(d)<1e-9)return null;const A=a[0]**2+a[1]**2,B=b[0]**2+b[1]**2,C=c[0]**2+c[1]**2;return[(A*(b[1]-c[1])+B*(c[1]-a[1])+C*(a[1]-b[1]))/d,(A*(c[0]-b[0])+B*(a[0]-c[0])+C*(b[0]-a[0]))/d]},
  ic:(a,b,c)=>{const la=DH.len(DH.sub(b,c)),lb=DH.len(DH.sub(a,c)),lc=DH.len(DH.sub(a,b)),s=la+lb+lc;return[(la*a[0]+lb*b[0]+lc*c[0])/s,(la*a[1]+lb*b[1]+lc*c[1])/s]}
 };
 /* @img:hh:<lệnh>;<lệnh>;…  Lệnh dựng điểm (toạ độ toán học, y hướng lên):
    #a=biểu thức (biến) | P x y (được dùng biểu thức: sqrt(5^2-3^2), 4*cos(30)…) | P ang A B độ d (từ đỉnh B quay tia BA một góc 'độ' ngược chiều kim đồng hồ, lấy điểm cách B một đoạn d) | P tri A B b a (AP=b, BP=a, P bên trái AB) | P pol A d độ | P mid A B | P foot X A B | P on A B t | P x2 A B C D | P cc A B C | P ic A B C | P cen A B C | P oc O r độ | P tt O r T 1|2 (tiếp điểm của tiếp tuyến kẻ từ T tới đường tròn (O; r)) | P tv X A B (tịnh tiến X theo vectơ AB) | P sym X A (đối xứng X qua A)
    Lệnh vẽ (bắt đầu bằng !): !ln A B [tên] (đường thẳng kéo dài) | !ray O A [tên] (tia) | !pa A B n (mũi tên song song) | !cung O A B (tô đậm cung nhỏ AB) | !txt P chữ | !s A-B B-C (nét liền) | !d A-H (nét đứt) | !c O r | !co O A (đường tròn tâm O qua A) | !r H A B (góc vuông tại H) | !a A B C n [chữ] (góc ABC, n cung) | !t A B n (n gạch bằng nhau trên AB) | !l A B chữ (ghi độ dài) | !dot P | !an A B (ẩn nhãn) */
 function dh_hh(p,opt){opt=opt||{};const KEO=opt.keo||{},TU=[];const src=p.join(':').slice(0,600);const P={},hide=new Set(),dr=[];let ok=true;const g=n=>{if(!own(P,n))ok=false;return P[n]||[0,0]};
  const VB={};const N_=x=>{const v=bt_ev(x,VB);if(!isFinite(v))ok=false;return v};
  for(const st of src.split(';').map(s=>s.trim()).filter(Boolean)){if(st[0]==='#'){const m=st.slice(1).match(/^([a-zA-Z_]\w*)=(.+)$/);if(m){const v=bt_ev(m[2],VB);if(isFinite(v))VB[m[1]]=v;else ok=false}continue}const t=st.split(/\s+/);
   if(t[0][0]==='!'){dr.push(t);if(t[0]==='!an')t.slice(1).forEach(x=>hide.add(x));continue}
   const n=t[0],k=t[1];let v=null;
   if(t.length===3&&isFinite(bt_ev(k,VB))&&isFinite(bt_ev(t[2],VB))){v=own(KEO,n)?KEO[n].slice():[N_(k),N_(t[2])];TU.push(n)}
   else if(k==='on'&&own(KEO,n)&&t.length===5){const A=g(t[2]),B=g(t[3]),q=KEO[n],d=DH.sub(B,A),L2=d[0]*d[0]+d[1]*d[1]||1;let tt=((q[0]-A[0])*d[0]+(q[1]-A[1])*d[1])/L2;if(!/^\(?đt/.test(t[5]||''))tt=Math.max(0,Math.min(1,tt));v=DH.add(A,DH.mul(d,tt));TU.push(n)}
   else if(k==='oc'&&own(KEO,n)){const O=g(t[2]),q=KEO[n],r=N_(t[3]),a=Math.atan2(q[1]-O[1],q[0]-O[0]);v=[O[0]+r*Math.cos(a),O[1]+r*Math.sin(a)];TU.push(n)}
   else if(k==='tri'){const A=g(t[2]),B=g(t[3]),b=N_(t[4]),a=N_(t[5]),c=DH.len(DH.sub(B,A));const x=(b*b-a*a+c*c)/(2*c),h=Math.sqrt(Math.max(0,b*b-x*x)),u=DH.unit(DH.sub(B,A));v=DH.add(DH.add(A,DH.mul(u,x)),DH.mul([-u[1],u[0]],h))}
   else if(k==='pol'){v=DH.add(g(t[2]),[N_(t[3])*Math.cos(N_(t[4])*Math.PI/180),N_(t[3])*Math.sin(N_(t[4])*Math.PI/180)])}
   else if(k==='mid'){const A=g(t[2]),B=g(t[3]);v=[(A[0]+B[0])/2,(A[1]+B[1])/2]}
   else if(k==='foot')v=DH.foot(g(t[2]),g(t[3]),g(t[4]));
   else if(k==='on'){const A=g(t[2]),B=g(t[3]);v=DH.add(A,DH.mul(DH.sub(B,A),N_(t[4])));TU.push(n)}
   else if(k==='x2')v=DH.x2(g(t[2]),g(t[3]),g(t[4]),g(t[5]));
   else if(k==='cc')v=DH.cc(g(t[2]),g(t[3]),g(t[4]));
   else if(k==='ic')v=DH.ic(g(t[2]),g(t[3]),g(t[4]));
   else if(k==='cen'){const A=g(t[2]),B=g(t[3]),C=g(t[4]);v=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3]}
   else if(k==='oc'){v=DH.add(g(t[2]),[N_(t[3])*Math.cos(N_(t[4])*Math.PI/180),N_(t[3])*Math.sin(N_(t[4])*Math.PI/180)]);TU.push(n)}
   else if(k==='ang'){const A=g(t[2]),B=g(t[3]),a0=Math.atan2(A[1]-B[1],A[0]-B[0])+N_(t[4])*Math.PI/180,d=N_(t[5]);v=[B[0]+d*Math.cos(a0),B[1]+d*Math.sin(a0)]}
   else if(k==='tv'){const X=g(t[2]),A=g(t[3]),B=g(t[4]);v=[X[0]+B[0]-A[0],X[1]+B[1]-A[1]]}
   else if(k==='tt'){const O=g(t[2]),r=N_(t[3]),Tp=g(t[4]),d=DH.len(DH.sub(Tp,O));if(!(d>r))return '';const a0=Math.atan2(Tp[1]-O[1],Tp[0]-O[0]),be=Math.acos(r/d)*(t[5]==='2'?-1:1);v=[O[0]+r*Math.cos(a0+be),O[1]+r*Math.sin(a0+be)]}
   else if(k==='sym'){const X=g(t[2]),A=g(t[3]);v=[2*A[0]-X[0],2*A[1]-X[1]]}
   if(!v||!isFinite(v[0])||!isFinite(v[1]))return '';P[n]=v}
  if(!ok||!Object.keys(P).length)return '';
  /* khung: điểm + đường tròn */
  const pts=Object.values(P).slice();const circ=[];dr.forEach(d=>{if(d[0]==='!c'&&own(P,d[1])){const r=bt_ev(d[2],VB);circ.push([P[d[1]],r])}if(d[0]==='!co'&&own(P,d[1])&&own(P,d[2])){circ.push([P[d[1]],DH.len(DH.sub(P[d[2]],P[d[1]]))])}});
  circ.forEach(([c,r])=>{pts.push([c[0]-r,c[1]-r],[c[0]+r,c[1]+r])});
  const EXT={};dr.forEach(d=>{if((d[0]==='!ln'||d[0]==='!ray')&&own(P,d[1])&&own(P,d[2])){const A=P[d[1]],B=P[d[2]],u=DH.unit(DH.sub(B,A)),L=DH.len(DH.sub(B,A)),e=Math.max(L*0.3,0.8);const p1=d[0]==='!ln'?DH.sub(A,DH.mul(u,e)):A,p2=DH.add(B,DH.mul(u,e)),p3=DH.add(B,DH.mul(u,e*1.35));EXT[d[1]+'|'+d[2]]=[p1,p2,p3];pts.push(p1,p3)}});
  let x0=Math.min(...pts.map(q=>q[0])),x1=Math.max(...pts.map(q=>q[0])),y0=Math.min(...pts.map(q=>q[1])),y1=Math.max(...pts.map(q=>q[1]));const W0=300,H0=220,sc=Math.min(W0/Math.max(1e-6,x1-x0),H0/Math.max(1e-6,y1-y0));let s=isFinite(sc)?Math.min(sc,80):40;if(opt.khung){[x0,x1,y0,y1,s]=opt.khung}
  const EX=[0,0];const M=32;let W=(x1-x0)*s+2*M;const H=(y1-y0)*s+2*M;const X=q=>[M+(q[0]-x0)*s,M+(y1-q[1])*s];const S={};for(const n in P)S[n]=X(P[n]);
  const gc=[0,0];const nn=Object.keys(S);nn.forEach(n=>{gc[0]+=S[n][0]/nn.length;gc[1]+=S[n][1]/nn.length});
  let b='';const seg=(a,c,ex)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${c[0].toFixed(1)}" y2="${c[1].toFixed(1)}" stroke="#000" stroke-width="1.6" ${ex||''}/>`;
  const pr=x=>{const m=String(x).split('-');return m.length===2&&own(S,m[0])&&own(S,m[1])?[S[m[0]],S[m[1]]]:null};
  for(const d of dr){const c=d[0];
   if(c==='!s'||c==='!d')d.slice(1).forEach(x=>{const q=pr(x);if(q)b+=seg(q[0],q[1],c==='!d'?'stroke-dasharray="5 4" stroke-width="1.3"':'')});
   else if((c==='!c'||c==='!co')&&own(S,d[1])){const r=c==='!c'?bt_ev(d[2],VB)*s:(own(S,d[2])?DH.len(DH.sub(S[d[2]],S[d[1]])):0);if(r>0)b+=`<circle cx="${S[d[1]][0].toFixed(1)}" cy="${S[d[1]][1].toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="#000" stroke-width="1.6"/>`}
   else if(c==='!r'&&own(S,d[1])&&own(S,d[2])&&own(S,d[3])){const o=S[d[1]],u=DH.mul(DH.unit(DH.sub(S[d[2]],o)),9),v=DH.mul(DH.unit(DH.sub(S[d[3]],o)),9);b+=`<path d="M${(o[0]+u[0]).toFixed(1)} ${(o[1]+u[1]).toFixed(1)} L${(o[0]+u[0]+v[0]).toFixed(1)} ${(o[1]+u[1]+v[1]).toFixed(1)} L${(o[0]+v[0]).toFixed(1)} ${(o[1]+v[1]).toFixed(1)}" fill="none" stroke="#000" stroke-width="1.2"/>`}
   else if(c==='!a'&&own(S,d[1])&&own(S,d[2])&&own(S,d[3])){const o=S[d[2]],a1=Math.atan2(S[d[1]][1]-o[1],S[d[1]][0]-o[0]),a2=Math.atan2(S[d[3]][1]-o[1],S[d[3]][0]-o[0]);let da=a2-a1;while(da<=-Math.PI)da+=2*Math.PI;while(da>Math.PI)da-=2*Math.PI;const n=Math.max(1,Math.min(3,+d[4]||1));
    for(let i=0;i<n;i++){const r=16+i*4,p1=[o[0]+r*Math.cos(a1),o[1]+r*Math.sin(a1)],p2=[o[0]+r*Math.cos(a1+da),o[1]+r*Math.sin(a1+da)];b+=`<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A${r} ${r} 0 0 ${da>0?1:0} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" fill="none" stroke="#000" stroke-width="1.1"/>`}
    if(d[5]){const am=a1+da/2,r=30+n*4;b+=T((o[0]+r*Math.cos(am)).toFixed(1),(o[1]+r*Math.sin(am)+4).toFixed(1),d.slice(5).join(' '),'middle','font-size="12"')}}
   else if(c==='!t'&&own(S,d[1])&&own(S,d[2])){const a=S[d[1]],e=S[d[2]],m=[(a[0]+e[0])/2,(a[1]+e[1])/2],u=DH.unit(DH.sub(e,a)),nv=[-u[1],u[0]],n=Math.max(1,Math.min(3,+d[3]||1));for(let i=0;i<n;i++){const o=DH.add(m,DH.mul(u,(i-(n-1)/2)*4));b+=seg(DH.add(o,DH.mul(nv,5)),DH.sub(o,DH.mul(nv,5)),'stroke-width="1.3"')}}
   else if(c==='!l'&&own(S,d[1])&&own(S,d[2])){const a=S[d[1]],e=S[d[2]],m=[(a[0]+e[0])/2,(a[1]+e[1])/2],u=DH.unit(DH.sub(e,a));let nv=[-u[1],u[0]];if((m[0]-gc[0])*nv[0]+(m[1]-gc[1])*nv[1]<0)nv=DH.mul(nv,-1);const q=DH.add(m,DH.mul(nv,13));{const tx_=d.slice(3).join(' '),an=Math.abs(nv[0])>.5?(nv[0]>0?'start':'end'):'middle',w_=tx_.length*7.2;const l_=an==='start'?q[0]:an==='end'?q[0]-w_:q[0]-w_/2;EX[0]=Math.min(EX[0],l_-4);EX[1]=Math.max(EX[1],l_+w_+4);b+=T(q[0].toFixed(1),(q[1]+4).toFixed(1),tx_,an,'font-size="13"')}}
   else if((c==='!ln'||c==='!ray')&&EXT[d[1]+'|'+d[2]]){const [m1,m2,m3]=EXT[d[1]+'|'+d[2]].map(X);b+=seg(m1,m2);if(d[3])b+=T(m3[0].toFixed(1),(m3[1]+5).toFixed(1),d[3],'middle','font-style="italic" font-family="Times New Roman, serif" font-size="15"')}
   else if(c==='!pa'&&own(S,d[1])&&own(S,d[2])){const a=S[d[1]],e=S[d[2]],m=[(a[0]+e[0])/2,(a[1]+e[1])/2],u=DH.unit(DH.sub(e,a)),nv=[-u[1],u[0]],n=Math.max(1,Math.min(3,+d[3]||1));for(let i=0;i<n;i++){const o=DH.add(m,DH.mul(u,(i-(n-1)/2)*6+3));b+=`<path d="M${(o[0]-u[0]*6+nv[0]*5).toFixed(1)} ${(o[1]-u[1]*6+nv[1]*5).toFixed(1)} L${o[0].toFixed(1)} ${o[1].toFixed(1)} L${(o[0]-u[0]*6-nv[0]*5).toFixed(1)} ${(o[1]-u[1]*6-nv[1]*5).toFixed(1)}" fill="none" stroke="#000" stroke-width="1.4"/>`}}
   else if(c==='!quat'&&own(S,d[1])&&own(S,d[2])&&own(S,d[3])){const o=S[d[1]],a=S[d[2]],e=S[d[3]],r=DH.len(DH.sub(a,o));const a1=Math.atan2(a[1]-o[1],a[0]-o[0]),a2=Math.atan2(e[1]-o[1],e[0]-o[0]);let da=a1-a2;while(da<0)da+=2*Math.PI;b=`<path d="M${o[0].toFixed(1)} ${o[1].toFixed(1)} L${a[0].toFixed(1)} ${a[1].toFixed(1)} A${r.toFixed(1)} ${r.toFixed(1)} 0 ${da>Math.PI?1:0} 0 ${e[0].toFixed(1)} ${e[1].toFixed(1)} Z" fill="#bbdefb" stroke="none"/>`+b}
   else if(c==='!cung'&&own(S,d[1])&&own(S,d[2])&&own(S,d[3])){const o=S[d[1]],a=S[d[2]],e=S[d[3]],r=DH.len(DH.sub(a,o));const a1=Math.atan2(a[1]-o[1],a[0]-o[0]),a2=Math.atan2(e[1]-o[1],e[0]-o[0]);let da=a2-a1;while(da<=-Math.PI)da+=2*Math.PI;while(da>Math.PI)da-=2*Math.PI;b+=`<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${da>0?1:0} ${e[0].toFixed(1)} ${e[1].toFixed(1)}" fill="none" stroke="#000" stroke-width="3.2"/>`}
   else if(c==='!txt'&&own(S,d[1])){const q=S[d[1]];b+=T((q[0]+8).toFixed(1),(q[1]-8).toFixed(1),d.slice(2).join(' '),'start','font-size="13"')}
   else if(c==='!dot'&&own(S,d[1]))b+=`<circle cx="${S[d[1]][0].toFixed(1)}" cy="${S[d[1]][1].toFixed(1)}" r="2.6" fill="#000"/>`}
  /* nhãn điểm: đẩy ra xa trọng tâm, tránh nét gần nhất */
  nn.forEach(n=>{if(hide.has(n)||n[0]==='_')return;const q=S[n];let v=DH.sub(q,gc);if(DH.len(v)<1)v=[0,-1];v=DH.unit(v);const L=DH.add(q,DH.mul(v,14));b+=T(L[0].toFixed(1),(L[1]+5).toFixed(1),n,'middle')});
  {const dl=Math.max(0,-EX[0]),dr_=Math.max(0,EX[1]-W);if(!opt.khung&&(dl||dr_)){b=`<g transform="translate(${dl.toFixed(1)},0)">${b}</g>`;W+=dl+dr_}}
  if(opt.out){Object.assign(opt.out,{P,S,TU,VB,dr,khung:[x0,x1,y0,y1,s],M,dl:opt.khung?0:Math.max(0,-EX[0]),W,H})}
  return svg(Math.round(W),Math.round(H),b)}
 /* @img:kg:<loại>:<kích thước…>:<tên đỉnh> — hình không gian chiếu xiên (góc 45°, hệ số 0,5), cạnh khuất tự vẽ nét đứt
    hop:a:b:c:ABCD.EFGH (đáy ABCD, nắp EFGH, A trước-trái) | lt3:a:h:ABC.DEF (lăng trụ đứng đáy tam giác đều) | chop4:a:h:S.ABCD (chóp tứ giác đều, vẽ đường cao SO) | chop3:a:h:S.ABC (chóp tam giác đều) | tru:r:h | non:r:h | cau:r
    thêm :cao để vẽ đường cao (chóp) ; :ten=0 để ẩn tên đỉnh */
 function dh_kg(p){const k=p[0],q=p.slice(1);const F=0.5,ca=Math.cos(Math.PI/4)*F,sa=Math.sin(Math.PI/4)*F;const pj=v=>[v[0]+ca*v[1],v[2]+sa*v[1]];const VD=[-ca,1,-sa];
  const nums=q.filter(x=>/^\d+(\.\d+)?$/.test(x)).map(Number),ten=(q.find(x=>/[A-Z]/.test(x)&&!/=/.test(x))||'').replace(/[.\s]/g,''),coCao=q.includes('cao');
  let V=[],Fc=[],nm=[];
  if(k==='hop'){const [a,b,c]=[nums[0]||4,nums[1]||3,nums[2]||2];V=[[0,0,0],[a,0,0],[a,b,0],[0,b,0],[0,0,c],[a,0,c],[a,b,c],[0,b,c]];Fc=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]];nm=(ten.match(/[A-Z][′']?/g)||[]).slice(0,8)}
  else if(k==='lt3'){const a=nums[0]||4,h=nums[1]||5,t=a*Math.sqrt(3)/2;V=[[0,0,0],[a,0,0],[a/2,t,0],[0,0,h],[a,0,h],[a/2,t,h]];Fc=[[0,1,2],[3,5,4],[0,3,4,1],[1,4,5,2],[2,5,3,0]];nm=(ten.match(/[A-Z][′']?/g)||[]).slice(0,6)}
  else if(k==='chop4'||k==='chop3'){const a=nums[0]||4,h=nums[1]||5;if(k==='chop4'){V=[[0,0,0],[a,0,0],[a,a,0],[0,a,0],[a/2,a/2,h]];Fc=[[0,1,2,3].reverse(),[0,1,4],[1,2,4],[2,3,4],[3,0,4]]}else{const t=a*Math.sqrt(3)/2;V=[[0,0,0],[a,0,0],[a/2,t,0],[a/2,t/3,h]];Fc=[[0,1,2].reverse(),[0,1,3],[1,2,3],[2,0,3]]}
   const ls=(ten.match(/[A-Z][′']?/g)||[]);nm=ls.length?ls.slice(1).concat([ls[0]]):[]}
  else if(k==='tru'||k==='non'||k==='cau'){const r=nums[0]||3,h=nums[1]||5,s=30,R=r*s,ry=R*0.32,H=h*s,cx=R+30,by=(k==='cau'?R:H)+40;let b='';
   if(k==='cau'){const cy=R+24;b+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#000" stroke-width="1.6"/><path d="M${cx-R} ${cy} A${R} ${ry} 0 0 0 ${cx+R} ${cy}" fill="none" stroke="#000" stroke-width="1.4"/><path d="M${cx-R} ${cy} A${R} ${ry} 0 0 1 ${cx+R} ${cy}" fill="none" stroke="#000" stroke-dasharray="5 4"/>`+Ln(cx,cy,cx+R,cy,'stroke-width="1.3"')+`<circle cx="${cx}" cy="${cy}" r="2.5"/>`+T(cx+R/2,cy-6,'r')+T(cx-8,cy+16,'O');return svg(2*cx,2*R+48,b)}
   b+=`<path d="M${cx-R} ${by} A${R} ${ry} 0 0 0 ${cx+R} ${by}" fill="none" stroke="#000" stroke-width="1.6"/><path d="M${cx-R} ${by} A${R} ${ry} 0 0 1 ${cx+R} ${by}" fill="none" stroke="#000" stroke-dasharray="5 4"/>`;
   if(k==='tru')b+=`<ellipse cx="${cx}" cy="${by-H}" rx="${R}" ry="${ry}" fill="none" stroke="#000" stroke-width="1.6"/>`+Ln(cx-R,by,cx-R,by-H,'stroke-width="1.6"')+Ln(cx+R,by,cx+R,by-H,'stroke-width="1.6"')+Ln(cx,by,cx,by-H,'stroke-dasharray="5 4" stroke-width="1.2"');
   else b+=Ln(cx-R,by,cx,by-H,'stroke-width="1.6"')+Ln(cx+R,by,cx,by-H,'stroke-width="1.6"')+Ln(cx,by,cx,by-H,'stroke-dasharray="5 4" stroke-width="1.2"')+`<path d="M${cx} ${by-10} h10 v10" fill="none" stroke="#000"/>`;
   b+=Ln(cx,by,cx+R,by,'stroke-dasharray="5 4" stroke-width="1.2"')+`<circle cx="${cx}" cy="${by}" r="2.5"/>`+T(cx+R/2,by-5,'r')+T(cx-14,by-H/2,'h')+T(cx-8,by+16,'O');return svg(2*cx,by+ry+24,b)}
  else return '';
  /* chiếu + tìm mặt thấy/khuất */
  const n3=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];return[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]};
  const ctr=V.reduce((s,v)=>[s[0]+v[0]/V.length,s[1]+v[1]/V.length,s[2]+v[2]/V.length],[0,0,0]);
  const vis=Fc.map(f=>{let nr=n3(V[f[0]],V[f[1]],V[f[2]]);const fc=f.reduce((s,i)=>[s[0]+V[i][0]/f.length,s[1]+V[i][1]/f.length,s[2]+V[i][2]/f.length],[0,0,0]);if(nr[0]*(fc[0]-ctr[0])+nr[1]*(fc[1]-ctr[1])+nr[2]*(fc[2]-ctr[2])<0)nr=nr.map(x=>-x);return nr[0]*VD[0]+nr[1]*VD[1]+nr[2]*VD[2]<-1e-9});
  const E=new Map();Fc.forEach((f,fi)=>f.forEach((a,i)=>{const b2=f[(i+1)%f.length],key=Math.min(a,b2)+'-'+Math.max(a,b2);if(!E.has(key))E.set(key,[]);E.get(key).push(fi)}));
  const P2=V.map(pj);const xs=P2.map(p=>p[0]),ys=P2.map(p=>p[1]);const mnx=Math.min(...xs),mxx=Math.max(...xs),mny=Math.min(...ys),mxy=Math.max(...ys);const s=Math.min(260/(mxx-mnx||1),200/(mxy-mny||1)),M=30;const S=P2.map(p=>[M+(p[0]-mnx)*s,M+(mxy-p[1])*s]);
  let b='';for(const [key,fs] of E){const [i,j]=key.split('-').map(Number);const shown=fs.some(f=>vis[f]);b+=`<line x1="${S[i][0].toFixed(1)}" y1="${S[i][1].toFixed(1)}" x2="${S[j][0].toFixed(1)}" y2="${S[j][1].toFixed(1)}" stroke="#000" stroke-width="${shown?1.7:1.2}" ${shown?'':'stroke-dasharray="5 4"'}/>`}
  if(coCao&&(k==='chop4'||k==='chop3')){const ap=V[V.length-1],o=[ap[0],ap[1],0],O=pj(o),So=[M+(O[0]-mnx)*s,M+(mxy-O[1])*s],St=S[S.length-1];b+=`<line x1="${St[0].toFixed(1)}" y1="${St[1].toFixed(1)}" x2="${So[0].toFixed(1)}" y2="${So[1].toFixed(1)}" stroke="#000" stroke-dasharray="5 4"/><circle cx="${So[0].toFixed(1)}" cy="${So[1].toFixed(1)}" r="2.3"/>`+T(So[0]+10,So[1]+14,'O')}
  const gx=S.reduce((s,p)=>s+p[0]/S.length,0),gy=S.reduce((s,p)=>s+p[1]/S.length,0);
  if(!q.includes('ten=0'))nm.forEach((t,i)=>{if(!S[i]||!t)return;let v=[S[i][0]-gx,S[i][1]-gy];const l=Math.hypot(v[0],v[1])||1;b+=T((S[i][0]+v[0]/l*14).toFixed(1),(S[i][1]+v[1]/l*14+5).toFixed(1),t)});
  return svg(Math.round((mxx-mnx)*s+2*M),Math.round((mxy-mny)*s+2*M),b)}
 const H={
  dem:p=>dem(p[0],+p[1]||1,p[2]!=null?+p[2]:null),dongho:p=>dongho(+p[0]||12,+p[1]||0),phanso:p=>phanso(p[0],p[1],p[2]==='thanh'),tien:p=>tien(p.join(',')),
  goc:p=>goc(p[0]),hcn:p=>hcn(p[0],p[1],p[0]+' '+(p[2]||'cm'),p[1]+' '+(p[2]||'cm')),vuong:p=>hcn(1,1,p[0]+' '+(p[1]||'cm'),''),tamgiac:p=>tamgiac(p[0],p[1],p[0]+' '+(p[2]||'cm'),p[1]+' '+(p[2]||'cm')),
  thang:p=>thang(p[0],p[1],p[2],p[0]+' '+(p[3]||'cm'),p[1]+' '+(p[3]||'cm'),p[2]+' '+(p[3]||'cm')),tron:p=>tron(p[0]+' '+(p[1]||'cm'),false),hbh:p=>hbh(p[0],p[1],p[0]+' '+(p[2]||'cm'),p[1]+' '+(p[2]||'cm')),thoi:p=>thoi(p[0]+' '+(p[1]||'cm')),
  tgl:p=>tgl(p[0]||'A',p[1]||'B',p[2]||'C',p.slice(3)),hinh3d:p=>hinh3d(p[0]),bieudo:p=>p[0]==='tranh'?bieudoTranh(p.slice(1).join(':')):bieudoCot(p.slice(1).join(':')),
  bang:p=>bang(p.join(':')),truc:p=>truc(p[0]||0,p[1]||10,p[2]),thuoc:p=>thuoc(p[0]||5),toado:p=>toado(p.join(':')),dothi:p=>dothi(p[0]||1,p[1]||0),
  songsong:()=>songsong(),vuonggoc:()=>vuonggoc(),phuonghuong:()=>phuonghuong(),nhietke:p=>nhietke(p[0]||25),
  chuoi:p=>chuoi(p.join(':')),sodokhoi:p=>sodokhoi(p.join(':')),tugiac:p=>tugiac(p[0],p[1],p[2],p[3],p[4]),
  vat:p=>coVat(p[0])?svg(150,150,VAT(p[0],75,75,140)):'',
  motieng:p=>tv_motieng(p),
  thechu:p=>tv_thechu(p),
  maucau:p=>tv_maucau(p),
  hoithoai:p=>tv_hoithoai(p),
  trucnam:p=>ls_trucnam(p),
  bdduong:p=>ls_bdduong(p),
  bdtron:p=>ls_bdtron(p),
  huong:p=>ls_huong(p),
  thetu:p=>icon_thetu(p),
  nenkhong:p=>icon_nenkhong(p),
  chuoithucan:p=>icon_chuoithucan(p),
  bienbao:p=>icon_bienbao(p),
  camxuc:p=>cx_camxuc(p),
  thoitiet:p=>cx_thoitiet(p),
  giaidoan:p=>cx_giaidoan(p),
  lich:p=>cx_lich(p),
  sodo:p=>toan_sodo(p),
  hangso:p=>toan_hangso(p),
  theso:p=>toan_theso(p),
  binhchia:p=>toan_binhchia(p),
  khoilenh:p=>tin_khoilenh(p),
  banphim:p=>tin_banphim(p),
  cuaso:p=>tin_cuaso(p),
  caythumuc:p=>tin_caythumuc(p),
  chuyenthe:p=>kh_chuyenthe(p),
  vongdoi:p=>kh_vongdoi(p),
  machdien:p=>kh_machdien(p),
  caybophan:p=>kh_caybophan(p),
  tachgop:p=>t12_tachgop(p),dayso:p=>t12_dayso(p),vatso:p=>t12_vatso(p),chuc:p=>t12_chuc(p),luoi:p=>t12_luoi(p),
  caycao:p=>t12_caycao(p),butchi:p=>t12_butchi(p),hangcay:p=>t12_hangcay(p),khoi3d:p=>t12_khoi3d(p),chukhoi:p=>t12_chukhoi(p),quyluat:p=>t12_quyluat(p),
  hh:p=>dh_hh(p),ham:p=>bt_ham(p),bdcot:p=>bt_bdcot(p),can:p=>bt_can(p),xs:p=>bt_xs(p),tt:p=>bt_tt(p),kg:p=>dh_kg(p),
  ILLUS:p=>(typeof ILLUS!=='undefined'&&own(ILLUS,p[0])&&typeof ILLUS[p[0]]==='string')?ILLUS[p[0]]:''
 };
 /* ==== v15.9.125: MÔ PHỎNG HÌNH HỌC ĐỘNG – kéo thả điểm tự do, mọi điểm dựng (trung điểm, chân đường cao, tâm nội/ngoại tiếp, giao điểm…) và số đo tự tính lại theo công thức ==== */
 const MP_THUVIEN=[
  ['Đường tròn nội tiếp tam giác','A 0.5 4;B -1.5 0;C 5 1;I ic A B C;D foot I B C;E foot I C A;F foot I A B;!s A-B B-C C-A;!d A-I B-I C-I;!co I D;!s I-D I-E I-F;!r D I C;!r E I A;!r F I B;!dot I'],
  ['Đường tròn ngoại tiếp tam giác','A 1 4;B -1.5 0;C 5 0.5;O cc A B C;M mid B C;N mid C A;P mid A B;!s A-B B-C C-A;!co O A;!d O-M O-N O-P;!r M O C;!r N O A;!r P O B;!dot O'],
  ['Ba đường trung tuyến – trọng tâm','A 1 4.5;B -1.5 0;C 5 0;M mid B C;N mid C A;P mid A B;G cen A B C;!s A-B B-C C-A;!d A-M B-N C-P;!t B M 1;!t M C 1;!t C N 2;!t N A 2;!t A P 3;!t P B 3;!dot G'],
  ['Ba đường cao – trực tâm','A 1 4.5;B -1.5 0;C 5 0;D foot A B C;E foot B C A;F foot C A B;H x2 A D B E;!s A-B B-C C-A;!d A-D B-E C-F;!r D A C;!r E B A;!r F C B;!dot H'],
  ['Định lí Pythagore','A 0 0;B 4 0;C 0 3;!s A-B B-C C-A;!r A B C'],
  ['Định lí Thalès (MN // BC)','A 1 4;B -1.5 0;C 5 0;M on A B 0.4;Q tv M B C;N x2 M Q A C;!an Q;!s A-M M-B B-C C-N N-A M-N;!pa M N 1;!pa B C 1;!tg A B C;!tile A-M A-B;!tile A-N A-C;!tile M-N B-C'],
  ['Góc nội tiếp – góc ở tâm','O 0 0;A oc O 3 200;B oc O 3 -20;C oc O 3 100;!co O A;!s C-A C-B;!d O-A O-B;!a A C B 1;!a A O B 2;!dot O'],
  ['Hai tiếp tuyến cắt nhau','#R=2.5;O 0 0;M 0 6;A tt O R M 1;B tt O R M 2;!c O R;!s M-A M-B;!d O-A O-B O-M;!r A O M;!r B O M;!dot O']
 ];
 function mp_dodai(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
 function mp_goc(A,B,C){const u=[A[0]-B[0],A[1]-B[1]],v=[C[0]-B[0],C[1]-B[1]];const c=(u[0]*v[0]+u[1]*v[1])/((Math.hypot(...u)*Math.hypot(...v))||1);return Math.acos(Math.max(-1,Math.min(1,c)))*180/Math.PI}
 const mp_so=(v,d=2)=>(+v).toFixed(d).replace(/\.?0+$/,'').replace('.',',');
 window.TLGV_MP={thuVien:MP_THUVIEN,
  coTheKeo(spec){try{spec=String(spec||'').replace(/^@img:/,'');if(!/^hh:/.test(spec))return false;const o={};dh_hh(spec.slice(3).split(':'),{out:o});return !!(o.TU&&o.TU.length)}catch(e){return false}},
  mo(spec,tieuDe){spec=String(spec||'').replace(/^@img:/,'').replace(/^hh:/,'');const old=document.getElementById('mp-modal');if(old)old.remove();
   const md=document.createElement('div');md.id='mp-modal';md.className='noprint';md.setAttribute('style','position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:10px');
   md.innerHTML=`<div style="background:#fff;border-radius:14px;max-width:760px;width:100%;max-height:96vh;overflow:auto;padding:14px 16px;font-family:Arial,sans-serif"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:18px" class="mp-td"></b><span style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><select class="mp-tv" style="max-width:240px;width:auto;display:inline-block"><option value="">— Thư viện mô phỏng —</option>${MP_THUVIEN.map((x,i)=>`<option value="${i}">${ESC(x[0])}</option>`).join('')}</select> <label style="display:inline-flex;align-items:center;gap:4px;margin:0 8px 0 0;font-size:13px;font-weight:normal;width:auto"><input type="checkbox" class="mp-np" checked style="width:auto;margin:0"> Nét phụ</label><label style="display:inline-flex;align-items:center;gap:4px;margin:0 8px 0 0;font-size:13px;font-weight:normal;width:auto"><input type="checkbox" class="mp-kh" checked style="width:auto;margin:0"> Kí hiệu</label> <button type="button" class="mp-dl">Đặt lại</button> <button type="button" class="mp-x">Đóng</button></span></div><div style="font-size:13px;color:#555;margin:6px 0">Kéo các điểm có vòng tròn xanh để thay đổi hình; các điểm dựng và số đo tự tính lại.</div><div class="mp-ve" style="touch-action:none;user-select:none;border-radius:10px;background-color:#fafafa;background-image:linear-gradient(#eee 1px,transparent 1px),linear-gradient(90deg,#eee 1px,transparent 1px);background-size:24px 24px;text-align:center"></div><div class="mp-so" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-top:10px;font-size:14px"></div></div>`;
   document.body.appendChild(md);const ve=md.querySelector('.mp-ve'),so=md.querySelector('.mp-so');let p,khung,keo,o,keoN=null;
   const nap=(sp,td)=>{p=String(sp).split(':');md.querySelector('.mp-td').textContent=td||'Mô phỏng hình học';const o0={};if(!dh_hh(p,{out:o0}))return false;const [x0,x1,y0,y1]=o0.khung,dx=(x1-x0)||1,dy=(y1-y0)||1,pad=Math.max(dx,dy)*0.28;const X0=x0-pad,X1=x1+pad,Y0=y0-pad,Y1=y1+pad,sc=Math.min(600/(X1-X0),400/(Y1-Y0));khung=[X0,X1,Y0,Y1,sc];keo={};o0.TU.forEach(n=>keo[n]=o0.P[n].slice());return true};
   const loc=()=>{const np=md.querySelector('.mp-np').checked,kh=md.querySelector('.mp-kh').checked;if(np&&kh)return p;return p.join(':').split(';').filter(x=>{const c=x.trim().split(/\s+/)[0];if(!np&&(c==='!d'))return false;if(!kh&&/^!(r|t|pa|a)$/.test(c))return false;return true}).join(';').split(':')};
   const ve_=()=>{o={};const sv=dh_hh(loc(),{khung,keo,out:o});if(!sv)return;ve.innerHTML=sv;const g=ve.querySelector('svg');g.style.maxWidth='100%';g.style.height='auto';g.querySelector('rect').setAttribute('fill','transparent');
    let hd='';o.TU.forEach(n=>{const q=o.S[n];if(!q)return;hd+=`<circle data-n="${ESC(n)}" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="11" fill="rgba(30,136,229,.22)" stroke="#1e88e5" stroke-width="2" style="cursor:grab"/>`});g.querySelector('rect').insertAdjacentHTML('afterend',hd);
    const P=o.P,ds=[],seen=new Set();o.dr.forEach(d=>{if(d[0]==='!s'||d[0]==='!d')d.slice(1).forEach(x=>{const m=x.split('-');if(m.length===2&&P[m[0]]&&P[m[1]]){const k=[...m].sort().join('');if(!seen.has(k)){seen.add(k);ds.push([m.join(''),mp_so(mp_dodai(P[m[0]],P[m[1]]))])}}});
     if(d[0]==='!a'&&P[d[1]]&&P[d[2]]&&P[d[3]])ds.push(['∠'+d[1]+d[2]+d[3],mp_so(mp_goc(P[d[1]],P[d[2]],P[d[3]]),1)+'°']);
     if(d[0]==='!co'&&P[d[1]]&&P[d[2]])ds.push(['Bán kính '+d[1]+d[2],mp_so(mp_dodai(P[d[1]],P[d[2]]))]);if(d[0]==='!c'&&P[d[1]])ds.push(['Bán kính (tâm '+d[1]+')',mp_so(bt_ev(d[2],o.VB))])});
    let v=null;const tgx=o.dr.find(d=>d[0]==='!tg');if(tgx)v=tgx.slice(1,4);else{const sg=new Set();o.dr.forEach(d=>{if(d[0]==='!s')d.slice(1).forEach(x=>{const m=x.split('-');if(m.length===2)sg.add([...m].sort().join('-'))})});const nm=[...new Set([...sg].join('-').split('-'))];const co=(x,y)=>sg.has([x,y].sort().join('-'));
     outer:for(let i=0;i<nm.length;i++)for(let j=i+1;j<nm.length;j++)for(let k=j+1;k<nm.length;k++){const [x,y,z]=[nm[i],nm[j],nm[k]];if(co(x,y)&&co(y,z)&&co(x,z)&&P[x]&&P[y]&&P[z]){v=[x,y,z];break outer}}}
    o.dr.forEach(d=>{if(d[0]==='!tile'){const m1=String(d[1]||'').split('-'),m2=String(d[2]||'').split('-');if(m1.length===2&&m2.length===2&&P[m1[0]]&&P[m1[1]]&&P[m2[0]]&&P[m2[1]]){const l2=mp_dodai(P[m2[0]],P[m2[1]]);if(l2>1e-9)ds.push([m1.join('')+' : '+m2.join(''),mp_so(mp_dodai(P[m1[0]],P[m1[1]])/l2,3)])}}});
    if(v){if(new Set(v).size===3&&v.every(n=>P[n])){const [A,B,C]=v.map(n=>P[n]);ds.push(['Diện tích △'+v.join(''),mp_so(Math.abs((B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]))/2)]);ds.push(['∠'+v[1]+v[0]+v[2],mp_so(mp_goc(B,A,C),1)+'°'],['∠'+v[0]+v[1]+v[2],mp_so(mp_goc(A,B,C),1)+'°'],['∠'+v[0]+v[2]+v[1],mp_so(mp_goc(A,C,B),1)+'°'])}}
    const uniq=[],sk=new Set();ds.forEach(x=>{if(!sk.has(x[0])){sk.add(x[0]);uniq.push(x)}});so.innerHTML=uniq.slice(0,18).map(([k,v])=>`<div style="background:#f3f6fb;border-radius:8px;padding:6px 10px;display:flex;justify-content:space-between;gap:6px"><span style="color:#555">${ESC(k)}</span><b>${ESC(v)}</b></div>`).join('')};
   const toaDo=e=>{const g=ve.querySelector('svg'),r=g.getBoundingClientRect(),W=+g.getAttribute('width'),Hh=+g.getAttribute('height'),sx=(e.clientX-r.left)*W/r.width,sy=(e.clientY-r.top)*Hh/r.height;const [x0,,,y1,s]=o.khung;return [x0+(sx-o.M)/s,y1-(sy-o.M)/s]};
   ve.addEventListener('pointerdown',e=>{const n=e.target&&e.target.getAttribute&&e.target.getAttribute('data-n');if(!n)return;keoN=n;try{ve.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
   ve.addEventListener('pointermove',e=>{if(!keoN)return;const q=toaDo(e);if(!isFinite(q[0])||!isFinite(q[1]))return;const [X0,X1,Y0,Y1]=khung,mg=(X1-X0)*0.03;q[0]=Math.max(X0+mg,Math.min(X1-mg,q[0]));q[1]=Math.max(Y0+mg,Math.min(Y1-mg,q[1]));const cu=keo[keoN];keo[keoN]=q;const o1={};if(!dh_hh(p,{khung,keo,out:o1})){keo[keoN]=cu;return}ve_()});
   const tha=()=>{keoN=null};ve.addEventListener('pointerup',tha);ve.addEventListener('pointercancel',tha);
   md.querySelectorAll('.mp-np,.mp-kh').forEach(x=>x.onchange=ve_);
   md.querySelector('.mp-x').onclick=()=>md.remove();md.addEventListener('click',e=>{if(e.target===md)md.remove()});
   let goc=[spec,tieuDe];md.querySelector('.mp-dl').onclick=()=>{if(nap(goc[0],goc[1]))ve_()};
   md.querySelector('.mp-tv').onchange=e=>{const x=MP_THUVIEN[+e.target.value];if(x){goc=[x[1],x[0]];if(nap(x[1],x[0]))ve_()}};
   if(!spec)spec=MP_THUVIEN[0][1],goc=[spec,MP_THUVIEN[0][0]];if(nap(goc[0],goc[1]))ve_();else{md.remove();return false}return true}};
 /* ==== v15.9.125: MẪU ĐỘNG (TLGV_MD) – câu hỏi theo công thức + hình mô phỏng; GV kéo hình/kéo thanh trượt để đổi số liệu ngay trên đề; xác nhận đề → cố định ====
   Mẫu: {id,mon,lop:[..],bai,ten,muc,loai:'tn'|'tl',tham:{a:{min,max,buoc,mac,ten,dv}},dk:['biểu thức>0',…],bien:{c:'biểu thức'},
         hinh:'@img:…{a}…',keo:{C:{x:'a'}|{y:'b'}|{kc:'O',p:'r'}|{goc:'B,C',p:'g'}},de:'… {a} …',dap:'biểu thức'|dapTxt:'chuỗi',dv:' cm',ls:2,sai:['biểu thức',…],g:'lời giải {…}'} */
 const MD_DS=[],MD_REG={};
 const md_so=(x,ls)=>{if(!isFinite(x))return '?';const d=ls==null?2:ls;let r=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(r.includes('.'))r=r.replace(/\.?0+$/,'');if(r==='-0')r='0';return r.replace('.',',').replace(/^-/,'−')};
 const md_tinh=(tp,v)=>{const V=Object.assign({},v);for(const k in (tp.bien||{})){const x=bt_ev(tp.bien[k],V);V[k]=x}return V};
 const md_dien=(s,V,ls)=>String(s||'').replace(/\{([^{}|]+)(?:\|(\d))?\}/g,(m,e,d)=>{const x=bt_ev(e,V);return isFinite(x)?md_so(x,d!=null?+d:ls):m});
 const md_hop=(tp,v)=>{for(const k in tp.tham){const t=tp.tham[k],x=v[k];if(!(x>=t.min-1e-9&&x<=t.max+1e-9))return false}const V=md_tinh(tp,v);for(const e of (tp.dk||[])){const x=bt_ev(e,V);if(!(x>0))return false}if(tp.dap&&!isFinite(bt_ev(tp.dap,V)))return false;return true};
 const md_buoc=(t,x)=>{const b=t.buoc||1;let y=Math.round((x-t.min)/b)*b+t.min;y=Math.max(t.min,Math.min(t.max,y));return +y.toFixed(6)};
 const md_ngau=tp=>{for(let n=0;n<400;n++){const v={};for(const k in tp.tham){const t=tp.tham[k],b=t.buoc||1,m=Math.floor((t.max-t.min)/b+1e-9);v[k]=+(t.min+b*Math.floor(Math.random()*(m+1))).toFixed(6)}if(md_hop(tp,v))return v}const v={};for(const k in tp.tham)v[k]=tp.tham[k].mac;return md_hop(tp,v)?v:null};
 function md_sinh(tp,v,k){if(!v)v=md_ngau(tp);if(!v||!md_hop(tp,v))return null;const V=md_tinh(tp,v),ls=tp.ls==null?2:tp.ls;
  const q=md_dien(tp.de,V,ls);let a,opts=null;if(tp.dap){const x=bt_ev(tp.dap,V);a=md_so(x,ls)+(tp.dv||'');const S=new Set([a]);opts=[a];
   for(const e of (tp.sai||[])){const y=bt_ev(e,V);if(!isFinite(y)||(x>0&&y<=0))continue;const s=md_so(y,ls)+(tp.dv||'');if(!S.has(s)){S.add(s);opts.push(s)}}
   for(const d of [1,-1,2,-2,0.5,-0.5,3,10,-10]){if(opts.length>=4)break;const y=x+d*(Math.abs(x)>=20?Math.max(1,Math.round(Math.abs(x)/10)):1);if(y<0&&x>=0)continue;const s=md_so(y,ls)+(tp.dv||'');if(!S.has(s)){S.add(s);opts.push(s)}}
   if(opts.length<4)opts=null}else a=md_dien(tp.dapTxt,V,ls);
  const sp=tp.hinh?md_dien(tp.hinh,V,4).replace(/−/g,'-').replace(/(\d),(\d)/g,'$1.$2'):'';const img=sp?(window.anhTheoMa(sp)||''):'';if(tp.hinh&&!img)return null;
  const key=k||('md'+Math.random().toString(36).slice(2,9));const it={q,a,img,imgId:sp,md:{id:tp.id,v:Object.assign({},v),k:key},dang:'mau_dong',...(opts?{opts}:{}),...(tp.g?{g:md_dien(tp.g,V,ls)}:{})};MD_REG[key]=it;return it}
 /* Trình sửa ngay trên đề: host = khối câu hỏi; xong(itMoi) khi bấm Xong */
 function md_sua(it,host,xong,huy){const tp=MD_DS.find(x=>x.id===(it.md&&it.md.id));if(!tp)return false;let v=Object.assign({},it.md.v),khung=null,o={},keoN=null,cur=null;
  const box=document.createElement('div');box.className='noprint mdsua';box.setAttribute('style','border:2px solid #1e88e5;border-radius:10px;padding:10px;margin:6px 0;background:#f7fbff;font-family:Arial,sans-serif');
  box.innerHTML=`<div style="font-weight:bold;color:#0d47a1;margin-bottom:6px">⚙ Chỉnh hình & số liệu – kéo điểm xanh trên hình hoặc kéo thanh trượt; đề, đáp án và phương án tự tính lại</div><div class="md-xem" style="margin-bottom:6px"></div><div class="md-ve" style="touch-action:none;user-select:none;text-align:center;background-color:#fff;background-image:linear-gradient(#eef2f7 1px,transparent 1px),linear-gradient(90deg,#eef2f7 1px,transparent 1px);background-size:20px 20px;border-radius:8px"></div><div class="md-tt" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px 14px;margin:8px 0"></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="md-ok" style="background:#2e7d32;color:#fff;border:0;border-radius:6px;padding:6px 14px">✔ Xong</button><button type="button" class="md-nn">↺ Số liệu ngẫu nhiên</button><button type="button" class="md-huy">✖ Hủy</button><span class="md-tb" style="color:#c62828;font-size:13px;align-self:center"></span></div>`;
  host.style.display='none';host.parentNode.insertBefore(box,host.nextSibling);const ve=box.querySelector('.md-ve'),tt=box.querySelector('.md-tt'),xem=box.querySelector('.md-xem'),tb=box.querySelector('.md-tb');
  const laHH=/^@img:hh:/.test(tp.hinh||'')&&tp.keo;
  tt.innerHTML=Object.keys(tp.tham).map(k=>{const t=tp.tham[k];return `<div style="display:flex !important;align-items:center;gap:6px;font-size:13px;margin:0;min-width:0"><span style="min-width:70px;white-space:nowrap">${ESC(t.ten||k)}</span><input type="range" data-k="${ESC(k)}" min="${t.min}" max="${t.max}" step="${t.buoc||1}" value="${v[k]}" style="flex:1 1 auto !important;width:auto !important;min-width:60px;margin:0 !important"><input type="number" data-k="${ESC(k)}" min="${t.min}" max="${t.max}" step="${t.buoc||1}" value="${v[k]}" style="width:64px !important;flex:0 0 64px !important;margin:0 !important;padding:2px 4px !important"><span style="min-width:18px">${ESC(t.dv||'')}</span></div>`}).join('');
  const capNhat=()=>{tt.querySelectorAll('input').forEach(x=>{const k=x.getAttribute('data-k');if(document.activeElement!==x)x.value=v[k]})};
  const ve_=()=>{const n=md_sinh(tp,v,it.md.k+'_x');if(!n){tb.textContent='Số liệu này không hợp lệ (vi phạm điều kiện của bài) – hãy chọn giá trị khác.';return false}tb.textContent='';cur=n;
   xem.innerHTML=`<div style="font-size:15px">${ESC(n.q)}</div><div style="font-size:13px;color:#2e7d32;margin-top:3px">Đáp án: <b>${ESC(n.a)}</b>${n.opts?' · Phương án: '+n.opts.map(ESC).join(' | '):''}</div>`;
   if(laHH){const p=n.imgId.replace(/^@img:hh:/,'').split(':');if(!khung){const o0={};dh_hh(p,{out:o0});const [x0,x1,y0,y1]=o0.khung,dx=(x1-x0)||1,dy=(y1-y0)||1;
     let X0=x0,X1=x1,Y0=y0,Y1=y1;for(const k in tp.tham){/* khung đủ chứa giá trị lớn nhất */}const pad=Math.max(dx,dy)*0.6;X0-=pad;X1+=pad;Y0-=pad;Y1+=pad;khung=[X0,X1,Y0,Y1,Math.min(520/(X1-X0),340/(Y1-Y0))]}
    o={};const sv=dh_hh(p,{khung,out:o});ve.innerHTML=sv;const g=ve.querySelector('svg');if(g){g.style.maxWidth='100%';g.style.height='auto';g.querySelector('rect').setAttribute('fill','transparent');let hd='';for(const nm in tp.keo){const q=o.S[nm];if(q)hd+=`<circle data-n="${ESC(nm)}" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="11" fill="rgba(30,136,229,.25)" stroke="#1e88e5" stroke-width="2" style="cursor:grab"/>`}g.querySelector('rect').insertAdjacentHTML('afterend',hd)}}
   else ve.innerHTML=n.img||'';return true};
  const dat=(k,x)=>{const t=tp.tham[k];if(!t||!isFinite(x))return;const y=md_buoc(t,x);if(y===v[k])return;const cu=v[k];v[k]=y;if(!md_hop(tp,v)){v[k]=cu;tb.textContent='Giá trị '+md_so(y)+' làm bài không hợp lệ.';return}ve_();capNhat()};
  tt.addEventListener('input',e=>{const k=e.target.getAttribute('data-k');if(k)dat(k,+e.target.value)});
  const toaDo=e=>{const g=ve.querySelector('svg'),r=g.getBoundingClientRect(),W=+g.getAttribute('width'),Hh=+g.getAttribute('height'),sx=(e.clientX-r.left)*W/r.width,sy=(e.clientY-r.top)*Hh/r.height;const [x0,,,y1,s]=o.khung;return [x0+(sx-o.M)/s,y1-(sy-o.M)/s]};
  ve.addEventListener('pointerdown',e=>{const n=e.target&&e.target.getAttribute&&e.target.getAttribute('data-n');if(!n)return;keoN=n;try{ve.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  ve.addEventListener('pointermove',e=>{if(!keoN||!o.P)return;const m=toaDo(e),b=tp.keo[keoN];if(!b)return;
   if(b.x)dat(b.x,(m[0]-(b.b||0))/(b.k||1));if(b.y)dat(b.y,(m[1]-(b.b||0))/(b.k||1));
   if(b.kc&&o.P[b.kc])dat(b.p,Math.hypot(m[0]-o.P[b.kc][0],m[1]-o.P[b.kc][1])/(b.k||1));
   if(b.goc){const [B,C]=b.goc.split(',');if(o.P[B]&&o.P[C]){let a=(Math.atan2(m[1]-o.P[B][1],m[0]-o.P[B][0])-Math.atan2(o.P[C][1]-o.P[B][1],o.P[C][0]-o.P[B][0]))*180/Math.PI;a=((a%360)+360)%360;if(b.cw)a=360-a;dat(b.p,a)}}});
  const tha=()=>{keoN=null};ve.addEventListener('pointerup',tha);ve.addEventListener('pointercancel',tha);
  const dong=()=>{box.remove();host.style.display=''};
  box.querySelector('.md-huy').onclick=()=>{dong();if(huy)huy()};
  box.querySelector('.md-nn').onclick=()=>{const w=md_ngau(tp);if(w){v=w;ve_();capNhat()}};
  box.querySelector('.md-ok').onclick=()=>{if(!cur)return;const n=md_sinh(tp,v,it.md.k);if(!n)return;dong();xong(n)};
  if(!ve_()){dong();return false}return true}
 window.TLGV_MD={DS:MD_DS,REG:MD_REG,so:md_so,ev:(e,V)=>bt_ev(e,V),
  them(tp){if(!tp||!tp.id||MD_DS.some(x=>x.id===tp.id))return false;MD_DS.push(tp);return true},
  cho(lop,mon){return MD_DS.filter(tp=>(Array.isArray(tp.mon)?tp.mon:[tp.mon]).includes(mon)&&(Array.isArray(tp.lop)?tp.lop:[tp.lop]).includes(+lop))},
  sinh:md_sinh,sua:md_sua,hop:md_hop,ngau:md_ngau};
 /* đăng kí hàm vẽ bổ sung từ tệp ngoài (vẫn qua lớp lọc an toàn của anhTheoMa) */
 window.TLGV_DANGKY=(k,f)=>{if(!/^[a-z][a-z0-9_]{1,20}$/.test(k)||own(H,k))return false;H[k]=p=>{try{return f(p,{svg,T,Ln,ESC,ev:bt_ev,so:md_so})}catch(e){return ''}};return true};
 window.anhTheoMa=function(spec){try{spec=String(spec||'').replace(/^@img:/,'');if(spec.length>600)return '';const p=spec.split(':');const k=p.shift();if(!own(H,k))return '';_KHONGNGHIENG=/^(motieng|thechu|maucau|hoithoai|thetu|banphim|cuaso|caythumuc|khoilenh|chuyenthe|camxuc|thoitiet|lich|bienbao|huong|nenkhong)$/.test(k);let r;try{r=H[k](p)}finally{_KHONGNGHIENG=false}if(typeof r!=='string'||!/^<svg/.test(r))return '';/* lớp bảo vệ cuối: SVG chỉ do hàm vẽ sinh ra, vẫn loại mọi mã thực thi nếu lọt */if(/<script|<foreignObject|<iframe|javascript:|\son[a-z]+\s*=|<use\b|xlink:href|<a\b/i.test(r))return '';const OK=/^(svg|rect|circle|ellipse|line|polyline|polygon|path|text|tspan|g|defs|linearGradient|stop|marker)$/i;const tags=r.match(/<\/?([a-zA-Z][a-zA-Z0-9]*)/g)||[];for(const t of tags){if(!OK.test(t.replace(/^<\/?/,'')))return ''}return r}catch(e){return ''}};
 window.DS_HINH=Object.keys(H);
 window.DS_VAT=Object.keys(OBJ);
})();
