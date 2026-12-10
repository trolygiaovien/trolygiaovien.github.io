/* TLGV_SIM – nhóm m2kh (đợt MP2, Việc B): mô phỏng MỚI cho Khoa học 4–5 và Tự nhiên và Xã hội 1–3 (Kết nối tri thức).
   Tự biên soạn: thí nghiệm ảo, quan sát quá trình, kéo thả phân loại – gắn nhãn – sắp xếp trình tự, mô hình. Mỗi mô phỏng có trường gv (gợi ý dạy học). */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM,KK=S.K;
const KH='Khoa học',XH='Tự nhiên và Xã hội';
const so=(x,d)=>KK.so(x,d==null?1:d);
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const rd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const gt=(cx,cy,ang,inner,sc)=>`<g transform="translate(${(+cx).toFixed(1)},${(+cy).toFixed(1)}) rotate(${(+ang).toFixed(1)})${sc?' scale('+(+sc).toFixed(3)+')':''}">${inner}</g>`;
const op=(a,inner)=>`<g opacity="${cl(+a,0,1).toFixed(2)}">${inner}</g>`;
const mix=(c1,c2,f)=>{f=cl(f,0,1);const a=[1,3,5].map(i=>parseInt(c1.slice(i,i+2),16)),b=[1,3,5].map(i=>parseInt(c2.slice(i,i+2),16));return 'rgb('+a.map((x,i)=>Math.round(x+(b[i]-x)*f)).join(',')+')'};
const R=(K,x,y,w,h,o)=>K.hcn(x,y,Math.max(0,w),Math.max(0,h),o);
const P=(d,f,m,w)=>`<path d="${d}" fill="${f||'none'}" stroke="${m||'none'}" stroke-width="${w||1.5}"/>`;
const E=(cx,cy,rx,ry,f,m,w)=>`<ellipse cx="${(+cx).toFixed(1)}" cy="${(+cy).toFixed(1)}" rx="${Math.max(0,+rx).toFixed(1)}" ry="${Math.max(0,+ry).toFixed(1)}" fill="${f||'none'}" stroke="${m||'none'}" stroke-width="${w||1.5}"/>`;
const que=(x1,y1,x2,y2,m,w)=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${m}" stroke-width="${w}" stroke-linecap="round"/>`;
const G=(muctieu,hoi,buoc,cungco)=>({muctieu,hoi,buoc,cungco});
const ngh=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const them=o=>S.them(o);
/* ---------- hình vẽ dùng chung ---------- */
/* cây: x gốc, y mặt đất, h chiều cao, tuoi 0..1 (1 xanh tốt, 0 héo), la số lá mỗi bên */
const cay=(K,x,y,h,tuoi,o={})=>{tuoi=cl(tuoi,0,1);const xa=mix('#8d6e63','#43a047',tuoi),ng=(1-tuoi)*28*(o.huong||1),n=o.la||3;let s='';
 const tx=x+(o.nghieng||0)*h*0.35;s+=P(`M${x} ${y} Q ${x} ${y-h*0.6} ${tx} ${y-h}`,'none',mix('#a1887f','#558b2f',tuoi),3+h/45);
 for(let k=1;k<=n;k++){const f=k/(n+1),px=x+(tx-x)*f*f,py=y-h*f,L=8+h*0.16*(1-f*0.35);[-1,1].forEach(sd=>{const a=(sd<0?200:-20)+sd*ng*-1+(sd<0?-10:10);const ax=px+L*Math.cos(a*Math.PI/180),ay=py+L*Math.sin(a*Math.PI/180)+ (1-tuoi)*L*0.6;s+=P(`M${px.toFixed(1)} ${py.toFixed(1)} Q ${((px+ax)/2).toFixed(1)} ${(Math.min(py,ay)-6).toFixed(1)} ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${((px+ax)/2).toFixed(1)} ${(Math.max(py,ay)+4).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`,xa,mix('#6d4c41','#2e7d32',tuoi),1)})}
 if(o.hoa&&tuoi>0.75){for(let k=0;k<5;k++){const a=k*72*Math.PI/180;s+=K.tron(tx+6*Math.cos(a),y-h-4+6*Math.sin(a),4.5,{f:o.hoa,m:o.hoa,w:1})}s+=K.tron(tx,y-h-4,3,{f:'#fdd835',m:'#f9a825',w:1})}
 return s};
/* chậu cây */
const chau=(K,x,y,w)=>P(`M${x-w/2} ${y} L${x+w/2} ${y} L${x+w*0.38} ${y+w*0.62} L${x-w*0.38} ${y+w*0.62} Z`,'#d7845a','#8d4a2b',1.6)+R(K,x-w/2-3,y-4,w+6,8,{f:'#e0956c',m:'#8d4a2b',r:2});
/* người đơn giản (học sinh) */
const nguoi=(K,x,y,s,mau,o={})=>{s=s||1;const h=t=>t*s;let g='';g+=K.tron(x,y-h(62),h(10),{f:'#ffe0b2',m:'#8d6e63',w:1.2});g+=P(`M${x-h(11)} ${y-h(50)} L${x+h(11)} ${y-h(50)} L${x+h(9)} ${y-h(22)} L${x-h(9)} ${y-h(22)} Z`,mau||'#42a5f5','#1565c0',1.2);
 const ta=o.tay||0;g+=que(x-h(10),y-h(48),x-h(20),y-h(30)-ta*h(22),'#8d6e63',h(3.5))+que(x+h(10),y-h(48),x+h(20),y-h(30)-ta*h(22),'#8d6e63',h(3.5))+que(x-h(5),y-h(22),x-h(7),y,'#37474f',h(4))+que(x+h(5),y-h(22),x+h(7),y,'#37474f',h(4));return g};
const mtroi=(K,x,y,r,o={})=>{let s='';for(let k=0;k<12;k++){const a=k/12*2*Math.PI;s+=que(x+(r+4)*Math.cos(a),y+(r+4)*Math.sin(a),x+(r+11)*Math.cos(a),y+(r+11)*Math.sin(a),'#fbc02d',2.4)}return s+K.tron(x,y,r,{f:o.f||'#ffeb3b',m:'#f9a825',w:2})};
const may=(K,x,y,sc,mau)=>{mau=mau||'#fff';let s='';[[-22,6,15],[0,0,20],[22,6,15],[-9,-11,13],[11,-9,12]].forEach(([a,b,r])=>s+=K.tron(x+a*sc,y+b*sc,r*sc,{f:mau,m:mau,w:1}));return s};
const nhanBox=(K,x,y,t,o={})=>{const w=o.w||(t.length*6.6+14);return R(K,x-w/2,y-12,w,22,{f:o.f||'#fff',m:o.m||'#90a4ae',r:6,w:1.2})+K.chu(x,y+4,t,{c:o.c||12,dam:o.dam?1:0,m:o.mc||'#263238'})};
/* thanh đo ngang */
const thanh=(K,x,y,w,f,mau,nhan)=>R(K,x,y,w,12,{f:'#eceff1',m:'#90a4ae',r:3})+R(K,x,y,w*cl(f,0,1),12,{f:mau,m:'none',r:3})+(nhan?K.chu(x-6,y+10,nhan,{a:'end',c:11}):'');

/* ================= KHUÔN KÉO THẢ DÙNG CHUNG =================
   c: {id,mon,lop,bai,ten,mota,gv,kt:[W,H],the:[[chữ,nhóm]],vung:[{x,y,w,h,ten,g,mau,cap,chi:[x,y]}],khay:{x,y,w},cw,ch,nen:(K,v,st)=>svg,tren:(K,v,st,dung,n)=>svg,soThem:(st,dung,n)=>[[…]]}
   nhóm của thẻ (g) so với nhóm của vùng; thẻ g có thể là mảng nhiều nhóm hợp lệ. Thẻ tự "hút" vào ô trống của vùng khi kéo vào. */
const tach=(t,cs,cw)=>{t=String(t);if(t.length*cs*0.56<=cw-44)return [t];const w=t.split(' ');let best=[t],bd=1e9;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),d=Math.max(a.length,b.length);if(d<bd){bd=d;best=[a,b]}}return best};
function keoTha(c){const [W,H]=c.kt,the=c.the,n=the.length,cw=c.cw||146,cs=c.cs||12,dong=the.map(x=>tach(x[0],cs,cw)),ch=c.ch||(dong.some(d=>d.length>1)?40:28);
 const ord=the.map((_,i)=>i).sort((a,b)=>rd(a*7.3+c.id.length*1.7)-rd(b*7.3+c.id.length*1.7));
 const tr=c.khay||{x:8,y:8,w:W-16};const tc=Math.max(1,Math.floor((tr.w+6)/(cw+6)));
 const home=i=>{const k=ord.indexOf(i);return [tr.x+(k%tc)*(cw+6),tr.y+Math.floor(k/tc)*(ch+5)]};
 const hd=z=>z.cap===1?0:(z.ten?26:4),zc=z=>Math.max(1,Math.floor((z.w-6)/(cw+4)));
 const cap=z=>z.cap||zc(z)*Math.max(1,Math.floor((z.h-hd(z)-3)/(ch+4)));
 const slot=(zi,s)=>{const z=c.vung[zi];if(z.cap===1)return [z.x+(z.w-cw)/2,z.y+(z.h-ch)/2];const k=zc(z),pad=(z.w-k*(cw+4)+4)/2;return [z.x+pad+(s%k)*(cw+4),z.y+hd(z)+Math.floor(s/k)*(ch+4)]};
 const pos=(st,i)=>st.z[i]>=0?slot(st.z[i],st.s[i]):(st.p[i]||home(i));
 const hop=(i,zi)=>{const g=the[i][1],zg=c.vung[zi].g;return Array.isArray(g)?g.includes(zg):g===zg};
 const dem=st=>{let d=0,k=0;for(let i=0;i<n;i++){if(st.z[i]>=0){k++;if(hop(i,st.z[i]))d++}else if(the[i][1]===-1)d++}return [d,k]};
 const moi=()=>({z:Array(n).fill(-1),s:Array(n).fill(0),p:Array(n).fill(null),kt:false});
 const dat=(st,i,zi)=>{const used=new Set();st.z.forEach((q,j)=>{if(q===zi&&j!==i)used.add(st.s[j])});let s=0;while(used.has(s))s++;if(s<cap(c.vung[zi])){st.z[i]=zi;st.s[i]=s;st.p[i]=null;return true}return false};
 return {id:c.id,mon:c.mon,lop:c.lop,bai:c.bai,ten:c.ten,mota:c.mota,gv:c.gv,kt:c.kt,tham:c.tham,trangthai:moi,
  ve:(v,st,t,K)=>{let s=c.nen?c.nen(K,v,st):'';const [d,k]=dem(st);
   c.vung.forEach((z,zi)=>{if(z.an)return;if(z.cap===1){s+=`<rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="7" fill="${z.mau||'rgba(255,255,255,.75)'}" stroke="#78909c" stroke-width="1.3" stroke-dasharray="5 4"/>`;if(z.chi){const cx=z.x+z.w/2,cy=z.y+z.h/2,[px,py]=z.chi;const ex=px<z.x?z.x:px>z.x+z.w?z.x+z.w:cx,ey=py<z.y?z.y:py>z.y+z.h?z.y+z.h:cy;s+=K.duong(ex,ey,px,py,{m:'#455a64',w:1.2})+K.tron(px,py,3.2,{f:'#455a64',m:'#fff',w:1})}if(z.ten)s+=K.chu(z.x+z.w/2,z.y-4,z.ten,{c:11,m:'#546e7a',dam:1})}
    else{s+=R(K,z.x,z.y,z.w,z.h,{f:z.mau||'#f5f5f5',m:'#90a4ae',r:10,w:1.4});if(z.ten)s+=K.chu(z.x+z.w/2,z.y+18,z.ten,{c:13,dam:1,m:z.mc||'#37474f'})}});
   for(let i=0;i<n;i++){const [x,y]=pos(st,i);let f='#fffde7',m='#a1887f';if(st.kt&&st.z[i]>=0){if(hop(i,st.z[i])){f='#c8e6c9';m='#2e7d32'}else{f='#ffcdd2';m='#c62828'}}
    s+=R(K,x+1.5,y+2.5,cw,ch,{f:'rgba(0,0,0,.12)',m:'none',r:7})+R(K,x,y,cw,ch,{f,m,r:7,w:1.4})+(dong[i].length>1?K.chu(x+cw/2+5,y+ch/2-2,dong[i][0],{c:cs,m:'#212121'})+K.chu(x+cw/2+5,y+ch/2+cs-1,dong[i][1],{c:cs,m:'#212121'}):K.chu(x+cw/2+5,y+ch/2+cs*0.36,the[i][0],{c:cs,m:'#212121'}));
    if(st.kt&&st.z[i]>=0)s+=K.chu(x+cw-9,y+ch/2+5,hop(i,st.z[i])?'✓':'✗',{c:14,dam:1,m:hop(i,st.z[i])?'#2e7d32':'#c62828'})}
   if(c.tren)s+=c.tren(K,v,st,d,n,k);
   if(st.kt&&d===n)s+=R(K,8,H-32,240,26,{f:'#2e7d32',m:'none',r:13})+K.chu(128,H-14,'Đúng hết! Em làm rất tốt.',{c:13,dam:1,m:'#fff'});return s},
  diem:the.map((_,i)=>({id:'t'+i,vitri:(v,st)=>{const p=pos(st,i);return [p[0]+12,p[1]+ch/2]},
   keo:(v,st,x,y)=>{const zi=c.vung.findIndex(z=>x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h);if(zi>=0){if(st.z[i]===zi)return;if(dat(st,i,zi))return}st.z[i]=-1;st.p[i]=[cl(x-12,0,W-cw),cl(y-ch/2,0,H-ch)]}})),
  nut:[{ten:'Kiểm tra',lam:(v,st)=>{st.kt=true}},{ten:'Xếp lại',lam:(v,st)=>{const m=moi();Object.assign(st,m)}},
   {ten:'Xem đáp án',lam:(v,st)=>{Object.assign(st,moi());for(let i=0;i<n;i++){for(let zi=0;zi<c.vung.length;zi++)if(hop(i,zi)&&dat(st,i,zi))break}st.kt=true}}],
  so:(v,st)=>{const [d,k]=dem(st);return [['Đã xếp',k+' / '+n+' thẻ'],['Số thẻ đúng',st.kt?d+' / '+n:'bấm Kiểm tra'],['Nhận xét',!st.kt?'–':d===n?'Đúng hết':'Xem lại thẻ đỏ (✗)']].concat(c.soThem?c.soThem(st,d,n):[])}}}
/* phân loại vào các cột (nhóm) bên dưới khay thẻ */
function phanLoai(c){const nh=c.nhom,m=nh.length,W=640,bw0=(W-16-(m-1)*8)/m,ml=Math.max(...c.the.map(t=>String(t[0]).length)),cw=c.cw||Math.round(Math.min(bw0-8,Math.max(140,ml*12*0.56+46))),ch=c.ch||(c.the.some(t=>tach(t[0],c.cs||12,cw).length>1)?40:28);const tc=Math.max(1,Math.floor((W-16+6)/(cw+6))),rows=Math.ceil(c.the.length/tc);
 const top=8+rows*(ch+5)+8,bw=(W-16-(m-1)*8)/m,kc=Math.max(1,Math.floor((bw-6)/(cw+4)));const mx=Math.max(...nh.map((_,g)=>c.the.filter(t=>t[1]===g||(Array.isArray(t[1])&&t[1].includes(g))).length));
 const r2=Math.ceil((mx+1)/kc),bh=26+r2*(ch+4)+6,H=Math.min(420,Math.max(c.minH||0,top+bh+(c.duoi||40)));
 const col=['#e3f2fd','#fff3e0','#e8f5e9','#fce4ec','#ede7f6'];
 return keoTha(Object.assign({},c,{kt:[W,H],cw,ch,vung:nh.map((x,g)=>{const a=Array.isArray(x)?x:[x];return {x:8+g*(bw+8),y:top,w:bw,h:H-top-(c.duoi||40)+6,ten:a[0],mau:a[1]||col[g%5],g}})}))}
/* sắp xếp trình tự: ô đánh số theo hàng (vong: theo vòng tròn) */
function trinhTu(c){const n=c.buoc.length,cw=c.cw||136,ch=c.ch||(c.buoc.some(t=>tach(t,c.cs||12,cw).length>1)?40:30),W=640;let vung=[],H,nen0;
 const the=c.buoc.map((t,i)=>[t,i]);const tc=Math.max(1,Math.floor((W-16+6)/(cw+6))),rows=Math.ceil(n/tc),top=8+rows*(ch+5)+16;
 if(c.vong){const cx=W/2,R0=c.R||[220,95],cy=top+R0[1]+30;H=Math.min(420,cy+R0[1]+50);for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;vung.push({x:cx+R0[0]*Math.cos(a)-cw/2-4,y:cy+R0[1]*Math.sin(a)-ch/2-4,w:cw+8,h:ch+8,cap:1,g:i,ten:''})}
  nen0=K=>{let s='';for(let i=0;i<n;i++){const a1=-Math.PI/2+(i+0.5)*2*Math.PI/n;const x1=cx+(R0[0]-6)*Math.cos(a1-0.16),y1=cy+(R0[1]-6)*Math.sin(a1-0.16),x2=cx+(R0[0]-6)*Math.cos(a1+0.16),y2=cy+(R0[1]-6)*Math.sin(a1+0.16);s+=K.mui(x1,y1,x2,y2,'#78909c',2)}
   for(let i=0;i<n;i++){const z=vung[i];s+=K.tron(z.x+z.w/2,z.y-9,9,{f:'#5c6bc0',m:'#fff',w:1.5})+K.chu(z.x+z.w/2,z.y-5,String(i+1),{c:11,dam:1,m:'#fff'})}return s+(c.giua?c.giua(K,cx,cy):'')}}
 else{const pc=Math.min(n,c.cot||4),pr=Math.ceil(n/pc),gx=(W-16-pc*(cw+8))/(pc-1||1);H=Math.min(420,top+pr*(ch+48)+44);
  for(let i=0;i<n;i++){const r=Math.floor(i/pc),k=r%2?pc-1-(i%pc):i%pc;vung.push({x:8+k*(cw+8+gx),y:top+18+r*(ch+48),w:cw+8,h:ch+8,cap:1,g:i})}
  nen0=K=>{let s='';for(let i=0;i<n-1;i++){const a=vung[i],b=vung[i+1];if(a.y===b.y){const dir=b.x>a.x?1:-1;const x1=dir>0?a.x+a.w+2:a.x-2,x2=dir>0?b.x-2:b.x+b.w+2;s+=K.mui(x1,a.y+a.h/2,x2,b.y+b.h/2,'#78909c',2)}else s+=K.mui(a.x+a.w/2,a.y+a.h+2,b.x+b.w/2,b.y-2,'#78909c',2)}
   vung.forEach((z,i)=>s+=K.tron(z.x+z.w/2,z.y-9,9,{f:'#5c6bc0',m:'#fff',w:1.5})+K.chu(z.x+z.w/2,z.y-5,String(i+1),{c:11,dam:1,m:'#fff'}));return s}}
 return keoTha(Object.assign({},c,{kt:[W,H],cw,ch,the,vung,nen:(K,v,st)=>(c.nen?c.nen(K,v,st):'')+nen0(K)}))}
/* gắn nhãn lên hình: c.nhan=[[chữ, x tâm ô, y tâm ô, x điểm chỉ, y điểm chỉ]], c.hinh(K,v,st)=hình nền, c.khay={x,y,w}; thẻ thừa (gây nhiễu): c.nhieu=['…'] */
function ganNhan(c){const ml=Math.max(...c.nhan.map(t=>t[0].length).concat((c.nhieu||[]).map(t=>t.length))),cs=c.cs||12,cw=c.cw||Math.round(Math.max(110,ml*cs*0.56+46)),ch=c.ch||28;
 const the=c.nhan.map((t,i)=>[t[0],i]).concat((c.nhieu||[]).map(t=>[t,-1]));
 const vung=c.nhan.map((t,i)=>({x:t[1]-cw/2-4,y:t[2]-ch/2-4,w:cw+8,h:ch+8,cap:1,g:i,chi:t[3]!=null?[t[3],t[4]]:null}));
 return keoTha(Object.assign({},c,{cw,ch,the,vung,nen:(K,v,st)=>c.hinh(K,v,st)}))}

/* ======================= KHOA HỌC 4 ======================= */
/* Bài 1 – nước chảy từ cao xuống thấp, lan ra mọi phía */
them({id:'m2kh_k4_nuocchay',mon:KH,lop:[4],bai:'Bài 1',ten:'Nước chảy từ cao xuống thấp, lan ra mọi phía',
 mota:'Kéo thanh trượt để nghiêng khay rồi bấm Chạy: nước rót vào giữa khay. Khay nằm ngang – nước lan ra mọi phía; khay nghiêng – nước chảy về phía thấp hơn rồi tràn xuống cốc. Kết luận: nước chảy từ cao xuống thấp và lan ra mọi phía.',
 kt:[620,330],hoatHinh:true,tham:{g:{min:-15,max:15,buoc:1,mac:0,ten:'Độ nghiêng khay',dv:'°'}},
 trangthai:()=>({L:0,Rr:0,tr:0,trp:0,rot:0}),
 khiDoi:(v,st)=>{st.L=0;st.Rr=0;st.tr=0;st.trp=0;st.rot=0},
 buoc:(v,st,dt)=>{const a=v.g,len=230;st.rot=Math.min(st.rot+dt,6);if(st.rot>=6)return;const base=26,dn=base+5*Math.abs(a),up=Math.abs(a)<0.5?base:Math.max(0,base-9*Math.abs(a)),upMax=Math.abs(a)<0.5?len:70/(1+0.4*Math.abs(a));
  if(a>0){st.Rr=Math.min(len,st.Rr+dn*dt);st.L=Math.min(upMax,st.L+up*dt);if(st.Rr>=len)st.trp+=dt*12}else if(a<0){st.L=Math.min(len,st.L+dn*dt);st.Rr=Math.min(upMax,st.Rr+up*dt);if(st.L>=len)st.tr+=dt*12}else{st.L=Math.min(len,st.L+base*dt);st.Rr=Math.min(len,st.Rr+base*dt);if(st.L>=len){st.tr+=dt*5;st.trp+=dt*5}}},
 ve:(v,st,t,K)=>{const cx=310,cy=170,a=v.g*Math.PI/180,len=240;const px=d=>cx+d*Math.cos(a),py=d=>cy+d*Math.sin(a);let s='';
  s+=R(K,0,280,620,50,{f:'#d7ccc8',m:'none'})+P(`M${cx-20} 280 L${cx} ${cy+14} L${cx+20} 280 Z`,'#bcaaa4','#6d4c41',1.5);
  s+=`<g transform="rotate(${v.g} ${cx} ${cy})">`+R(K,cx-len,cy,2*len,10,{f:'#cfd8dc',m:'#546e7a',w:1.5})+que(cx-len,cy,cx-len,cy-14,'#546e7a',3)+que(cx+len,cy,cx+len,cy-14,'#546e7a',3)+'</g>';
  if(st.L>0||st.Rr>0){const th=7;s+=`<g transform="rotate(${v.g} ${cx} ${cy})">`+R(K,cx-st.L,cy-th,st.L+st.Rr,th,{f:'#4fc3f7',m:'#0288d1',w:1,r:3})+'</g>'}
  if(st.rot>0&&st.rot<6){s+=que(cx,60,cx,cy-8,'#29b6f6',5);s+=P(`M${cx-40} 30 L${cx-8} 30 L${cx+2} 58 L${cx-30} 58 Z`,'#e1f5fe','#0277bd',1.5)}
  s+=K.chu(cx-40,24,'Bình rót nước',{c:11,a:'end',m:'#0277bd'});
  /* cốc hứng hai đầu */
  [[-1,st.tr],[1,st.trp]].forEach(([sd,lv])=>{const x0=cx+sd*275,h=60,lvl=cl(lv/30,0,1)*h;s+=R(K,x0-22,282-h,44,h,{f:'rgba(255,255,255,.6)',m:'#607d8b',w:1.6})+R(K,x0-20,282-lvl,40,lvl,{f:'#4fc3f7',m:'none'});
   const ex=sd<0?px(-len):px(len),ey=sd<0?py(-len):py(len);if(lv>0&&st.rot<6)s+=que(ex,ey+4,x0,282-lvl,'#29b6f6',3)});
  s+=K.chu(310,308,v.g===0?'Khay nằm ngang: nước lan đều ra mọi phía':v.g>0?'Bên phải thấp hơn: nước chảy sang phải':'Bên trái thấp hơn: nước chảy sang trái',{c:14,dam:1,m:'#01579b'});
  s+=K.chu(cx-len+10,cy-30+ (v.g<0?-40:40)*Math.sin(Math.abs(a))*0, v.g<0?'thấp':v.g>0?'cao':'',{c:12,m:'#6d4c41'})+K.chu(cx+len-10,cy-30,v.g>0?'thấp':v.g<0?'cao':'',{c:12,m:'#6d4c41'});
  return s},
 so:(v,st)=>[['Độ nghiêng',so(v.g,0)+'°'],['Nước lan sang trái',so(st.L/24,1)+' ô'],['Nước lan sang phải',so(st.Rr/24,1)+' ô'],['Nước chảy về',v.g===0?'mọi phía':v.g>0?'phía phải (thấp)':'phía trái (thấp)']],
 gv:G('Quan sát thí nghiệm, nêu được tính chất: nước chảy từ cao xuống thấp và lan ra mọi phía.',['Khi khay nằm ngang, nước rót vào giữa khay sẽ lan ra như thế nào?','Khi nâng một đầu khay lên, nước chảy về phía nào?','Vì sao mái nhà thường làm dốc?','Nước mưa trên sân chảy về đâu? Vì sao?'],['Bước 1: Cho HS dự đoán trước khi bấm Chạy với khay nằm ngang (0°).','Bước 2: Chạy, quan sát nước lan đều hai phía; ghi số ô nước lan.','Bước 3: Nghiêng khay 10° rồi −10°, so sánh hướng nước chảy.','Bước 4: HS rút ra kết luận và liên hệ: mái nhà, máng nước, rãnh thoát nước.'],['Nước chảy theo hướng nào? (từ cao xuống thấp)','Đổ nước lên mặt bàn phẳng, nước sẽ thế nào? (lan ra mọi phía)'])});

/* Bài 1 – nước thấm qua một số vật */
const THAM=[['Khăn mặt',1],['Giấy ăn',1],['Vải bông',1],['Miếng bọt biển',1],['Đĩa sứ',0],['Túi ni lông',0],['Áo mưa',0],['Tấm kính',0]];
them({id:'m2kh_k4_thamnuoc',mon:KH,lop:[4],bai:'Bài 1',ten:'Thí nghiệm: nước thấm qua vật nào?',
 mota:'Kéo thanh trượt chọn vật đặt trên miệng cốc rồi bấm Chạy để rót nước. Vật cho nước thấm qua thì nước rơi xuống cốc; vật không thấm nước thì nước đọng lại rồi chảy tràn ra ngoài. Kết luận: nước thấm qua một số vật (khăn, giấy ăn, vải…).',
 kt:[620,330],hoatHinh:true,tham:{k:{min:1,max:8,buoc:1,mac:1,ten:'Vật thử (1–8)'}},
 trangthai:()=>({t:0,coc:0,tran:0,da:{}}),khiDoi:(v,st)=>{st.t=0;st.coc=0;st.tran=0},
 buoc:(v,st,dt)=>{const o=THAM[v.k-1];if(st.t>=4){st.da[v.k]=o[1];return}st.t+=dt;if(st.t<3){if(o[1])st.coc+=dt;else st.tran+=dt}},
 ve:(v,st,t,K)=>{const o=THAM[v.k-1];let s='';const cx=200;
  s+=R(K,0,290,620,40,{f:'#efebe9',m:'none'});
  s+=R(K,cx-55,170,110,120,{f:'rgba(227,242,253,.5)',m:'#78909c',w:2});const lv=cl(st.coc/3,0,1)*70;s+=R(K,cx-53,288-lv,106,lv,{f:'#4fc3f7',m:'none'});
  const mau=['#ffcc80','#fafafa','#e1bee7','#fff59d','#eceff1','rgba(200,230,255,.7)','#ffeb3b','rgba(220,240,255,.8)'][v.k-1];
  s+=R(K,cx-70,160,140,10,{f:mau,m:'#757575',w:1.4,r:3})+K.chu(cx-78,170,o[0],{a:'end',c:14,dam:1});
  if(st.t>0&&st.t<3){s+=que(cx,40,cx,158,'#29b6f6',4);s+=P(`M${cx-30} 20 L${cx+8} 20 L${cx+14} 40 L${cx-24} 40 Z`,'#e1f5fe','#0277bd',1.4);
   if(o[1]){for(let i=0;i<5;i++){const y=172+((t*120+i*24)%110);s+=E(cx-30+i*15,y,2.5,4,'#29b6f6')}}
   else{s+=E(cx,156,40+st.t*10,4,'#4fc3f7','#0288d1',1);for(let sd of[-1,1]){const y=162+((t*100)%110);s+=E(cx+sd*76,y,2.5,4,'#29b6f6')}}}
  if(!o[1]){const lt=cl(st.tran/3,0,1)*90;s+=E(cx,292,lt,6,'rgba(79,195,247,.6)')}
  /* bảng kết quả */
  s+=R(K,330,40,270,240,{f:'#fff',m:'#90a4ae',r:8})+K.chu(465,62,'Bảng ghi kết quả',{c:14,dam:1})+K.duong(340,72,590,72,{m:'#cfd8dc',w:1});
  THAM.forEach((q,i)=>{const y=92+i*24,r=st.da[i+1];s+=K.chu(345,y,q[0],{a:'start',c:12})+K.chu(585,y,r==null?'…':r?'thấm nước':'không thấm',{a:'end',c:12,dam:1,m:r==null?'#9e9e9e':r?'#1565c0':'#c62828'})});
  if(st.t>=3)s+=K.chu(cx,318,o[1]?'Nước thấm qua '+o[0].toLowerCase()+' xuống cốc.':'Nước không thấm qua '+o[0].toLowerCase()+', chảy tràn ra ngoài.',{c:13,dam:1,m:o[1]?'#1565c0':'#c62828'});
  return s},
 so:(v,st)=>{const o=THAM[v.k-1];return [['Vật đang thử',o[0]],['Nước trong cốc',so(cl(st.coc/3,0,1)*100,0)+'%'],['Kết quả',st.t>=3?(o[1]?'thấm nước':'không thấm nước'):'bấm Chạy'],['Đã thử',Object.keys(st.da).length+' / 8 vật']]},
 gv:G('Làm thí nghiệm ảo, chỉ ra được vật cho nước thấm qua và vật không cho nước thấm qua; nêu ứng dụng.',['Theo em, nước có thấm qua khăn mặt không? Qua đĩa sứ không?','Làm sao biết nước đã thấm qua vật?','Vì sao áo mưa làm bằng vật liệu không thấm nước?','Vì sao khăn lau nhà thường làm bằng vải bông?'],['Bước 1: Cho HS dự đoán kết quả từng vật, ghi vào vở.','Bước 2: Lần lượt chọn 8 vật, bấm Chạy, quan sát cốc hứng.','Bước 3: Đối chiếu bảng kết quả với dự đoán.','Bước 4: Rút ra kết luận và nêu ứng dụng (áo mưa, ô, khăn lau…).'],['Kể 2 vật thấm nước. (khăn mặt, giấy ăn…)','Vì sao làm ô (dù) bằng vải không thấm nước? (để che mưa không bị ướt)'])});

/* Bài 1 – nước hoà tan một số chất */
const TAN=[['Muối ăn',1,'#ffffff'],['Đường kính',1,'#fffde7'],['Bột ngọt (mì chính)',1,'#fafafa'],['Cát',0,'#e0b97a'],['Dầu ăn',2,'#fdd835'],['Sỏi nhỏ',0,'#9e9e9e'],['Mùn cưa',3,'#a1887f']];
them({id:'m2kh_k4_hoatan',mon:KH,lop:[4],bai:'Bài 1',ten:'Nước hoà tan một số chất',
 mota:'Chọn chất cho vào cốc nước rồi bấm Chạy để khuấy. Muối, đường, bột ngọt tan hết trong nước (không còn nhìn thấy hạt); cát, sỏi không tan, lắng xuống đáy; dầu ăn, mùn cưa không tan, nổi lên trên. Kết luận: nước hoà tan được một số chất.',
 kt:[620,330],hoatHinh:true,tham:{k:{min:1,max:7,buoc:1,mac:1,ten:'Chất (1–7)'}},
 trangthai:()=>({t:0,da:{}}),khiDoi:(v,st)=>{st.t=0},
 buoc:(v,st,dt)=>{st.t=Math.min(6,st.t+dt);if(st.t>=5)st.da[v.k]=TAN[v.k-1][1]},
 ve:(v,st,t,K)=>{const o=TAN[v.k-1],cx=170;let s=R(K,0,300,620,30,{f:'#efebe9',m:'none'});
  s+=R(K,cx-80,120,160,180,{f:'rgba(227,242,253,.45)',m:'#78909c',w:2});s+=R(K,cx-78,150,156,148,{f:'rgba(129,212,250,.45)',m:'none'});
  const f=cl(st.t/5,0,1),kh=st.t>0&&st.t<5;
  if(kh){const a=Math.sin(t*8)*30;s+=que(cx+a,90,cx+a*0.3,280,'#8d6e63',5)}
  for(let i=0;i<40;i++){const rx=rd(i+v.k*13),ry=rd(i*3+v.k);let x=cx-70+rx*140,y,r=o[1]===0?(v.k===6?5:2.2):2.2,a=1;
   if(o[1]===1){y=150+ry*140+(kh?Math.sin(t*6+i)*8:0);if(st.t===0)y=292-ry*8;a=1-f;if(st.t>0&&st.t<5)x+=Math.sin(t*5+i)*12}
   else if(o[1]===0){y=st.t>0&&st.t<5?150+ry*140:292-ry*10}
   else if(o[1]===2){y=st.t>0&&st.t<5?150+ry*140:153+ry*6;r=3.2}
   else{y=st.t>0&&st.t<5?150+ry*140:152+ry*8;r=2.6}
   if(a>0.02)s+=op(a,K.tron(x,y,r,{f:o[2],m:'#795548',w:0.6}))}
  if(o[1]===2&&!(st.t>0&&st.t<5)&&st.t>0)s+=R(K,cx-78,150,156,9,{f:'rgba(253,216,53,.85)',m:'none'});
  s+=K.chu(cx,110,o[0],{c:15,dam:1});
  const kq=st.t>=5?(o[1]===1?'Tan hết – không còn thấy hạt':o[1]===0?'Không tan – lắng xuống đáy':o[1]===2?'Không tan – nổi thành lớp trên mặt':'Không tan – nổi lên trên'):st.t>0?'Đang khuấy…':'Bấm Chạy để khuấy';
  s+=K.chu(cx,322,kq,{c:13,dam:1,m:o[1]===1?'#1565c0':'#6d4c41'});
  s+=R(K,350,40,250,230,{f:'#fff',m:'#90a4ae',r:8})+K.chu(475,62,'Chất nào tan trong nước?',{c:13,dam:1});
  TAN.forEach((q,i)=>{const y=90+i*25,r=st.da[i+1];s+=K.chu(362,y,q[0],{a:'start',c:12})+K.chu(590,y,r==null?'…':r===1?'tan':'không tan',{a:'end',c:12,dam:1,m:r==null?'#9e9e9e':r===1?'#1565c0':'#c62828'})});return s},
 so:(v,st)=>[['Chất',TAN[v.k-1][0]],['Thời gian khuấy',so(Math.min(st.t,5),1)+' s'],['Kết quả',st.t>=5?(TAN[v.k-1][1]===1?'tan':'không tan'):'…'],['Đã thử',Object.keys(st.da).length+' / 7 chất']],
 gv:G('Qua thí nghiệm khuấy chất trong nước, nêu được nước hoà tan một số chất (muối, đường…) và không hoà tan một số chất khác.',['Cho muối vào nước rồi khuấy, em còn nhìn thấy hạt muối không?','Cát có tan trong nước không? Cát nằm ở đâu?','Dầu ăn nổi hay chìm trong nước?','Kể tên một số chất tan trong nước mà em biết.'],['Bước 1: Chia lớp thành nhóm, mỗi nhóm dự đoán 7 chất.','Bước 2: Lần lượt chọn chất, bấm Chạy khuấy, quan sát.','Bước 3: Ghi kết quả vào bảng, so với dự đoán.','Bước 4: Kết luận; liên hệ pha nước muối, nước đường.'],['Muối ăn có tan trong nước không? (có)','Cát cho vào nước rồi khuấy thì thế nào? (không tan, lắng xuống đáy)'])});

/* Bài 2 – sự chuyển thể của nước */
them({id:'m2kh_k4_chuyenthe',mon:KH,lop:[4],bai:'Bài 2',ten:'Nước ở ba thể: rắn – lỏng – khí',
 mota:'Kéo thanh trượt nhiệt độ. Dưới 0 °C nước đông đặc thành đá (thể rắn); từ 0 °C đá nóng chảy thành nước (thể lỏng); nước bay hơi thành hơi nước (thể khí), sôi ở 100 °C. Hơi nước gặp đĩa lạnh ngưng tụ thành giọt nước.',
 kt:[620,360],hoatHinh:true,tham:{T:{min:-15,max:100,buoc:1,mac:25,ten:'Nhiệt độ',dv:'°C'}},
 ve:(v,st,t,K)=>{const T=v.T,cx=230;let s='';
  s+=R(K,cx-90,130,180,170,{f:'rgba(227,242,253,.4)',m:'#78909c',w:2});
  if(T<0){for(let i=0;i<6;i++){const x=cx-70+(i%3)*48,y=200+Math.floor(i/3)*48;s+=R(K,x,y+40-48,40,40,{f:'#e1f5fe',m:'#4fc3f7',w:2,r:4})+que(x+8,y,x+18,y-8,'#fff',2)}}
  else{const lv=T>=100?110:130;s+=R(K,cx-88,300-lv+ (T>=100?0:0),176,lv-2,{f:'#81d4fa',m:'none'});
   if(T<4){const f=T/4;for(let i=0;i<3;i++)s+=op(1-f,R(K,cx-60+i*45,190,32,32,{f:'#e1f5fe',m:'#4fc3f7',w:2,r:4}))}
   const nb=T>=100?26:Math.round(T/12);for(let i=0;i<nb;i++){const ph=((t*(T>=100?1.2:0.4)+rd(i))%1);const x=cx-75+rd(i+5)*150,y=T>=100?295-ph*110:180-ph*90;s+=T>=100?K.tron(x,y,3+rd(i)*3,{f:'rgba(255,255,255,.7)',m:'#0288d1',w:1}):op(0.7*(1-ph),K.tron(x+Math.sin(t*2+i)*6,y,4,{f:'rgba(255,255,255,.8)',m:'#b0bec5',w:1}))}
   if(T>=40){for(let i=0;i<10;i++){const ph=(t*0.6+rd(i+9))%1;s+=op((1-ph)*cl(T/100,0,1),P(`M${cx-60+i*13} ${125-ph*60} q 6 -8 0 -16 q -6 -8 0 -16`,'none','#b0bec5',2))}}}
  /* đĩa lạnh */
  const ng=T>=40;s+=E(cx,48,95,9,'#eceff1','#78909c',1.5)+K.chu(cx+110,52,'Đĩa lạnh',{a:'start',c:12});if(ng)for(let i=0;i<9;i++){const y=60+((t*30+i*9)%20)*(i%3===0?1:0);s+=E(cx-70+i*17,y,3,4,'#4fc3f7','#0288d1',0.8)}
  if(T>=100)s+=P(`M${cx-70} 330 L${cx-50} 305 L${cx-30} 330 Z M${cx-20} 330 L${cx} 300 L${cx+20} 330 Z M${cx+30} 330 L${cx+50} 305 L${cx+70} 330 Z`,'#ff7043','#e64a19',1);
  /* nhiệt kế */
  const tx=470,ty0=60,ty1=300,yT=ty1-(T+20)/(130)*(ty1-ty0);s+=R(K,tx-7,ty0,14,ty1-ty0,{f:'#fff',m:'#546e7a',r:7})+K.tron(tx,ty1+12,13,{f:'#e53935',m:'#b71c1c'})+R(K,tx-3,yT,6,ty1-yT+4,{f:'#e53935',m:'none'});
  [[-20],[0],[20],[40],[60],[80],[100]].forEach(([c])=>{const y=ty1-(c+20)/130*(ty1-ty0);s+=K.duong(tx+7,y,tx+14,y,{w:1})+K.chu(tx+18,y+4,c+' °C',{a:'start',c:11,dam:c===0||c===100?1:0})});
  const the=T<0?'THỂ RẮN (nước đá)':T>=100?'NƯỚC SÔI – bay hơi mạnh':'THỂ LỎNG (nước)';s+=nhanBox(K,cx,112,the,{w:230,c:15,dam:1,mc:T<0?'#0277bd':T>=100?'#d84315':'#01579b'})+K.chu(-99,-99,the,{c:15,dam:1,m:T<0?'#0277bd':T>=100?'#d84315':'#01579b'});
  s+=R(K,520,90,92,180,{f:'#fff',m:'#cfd8dc',r:6});[['Đông đặc','< 0 °C',T<0],['Nóng chảy','≥ 0 °C',T>=0&&T<6],['Bay hơi','mọi nhiệt độ',T>=0],['Sôi','100 °C',T>=100],['Ngưng tụ','gặp lạnh',ng]].forEach(([a,b,on],i)=>{s+=K.chu(566,112+i*34,a,{c:12,dam:1,m:on?'#c62828':'#9e9e9e'})+K.chu(566,126+i*34,b,{c:10,m:on?'#c62828':'#9e9e9e'})});
  return s},
 so:v=>[['Nhiệt độ',so(v.T,0)+' °C'],['Thể của nước',v.T<0?'rắn':'lỏng (bay hơi thành thể khí)'],['Quá trình chính',v.T<0?'đông đặc':v.T<6?'nóng chảy':v.T>=100?'sôi':'bay hơi'],['Trên đĩa lạnh',v.T>=40?'hơi nước ngưng tụ thành giọt':'ít hơi nước']],
 gv:G('Nêu được nước tồn tại ở ba thể; mô tả sự chuyển thể: nóng chảy, đông đặc, bay hơi, ngưng tụ.',['Ở nhiệt độ nào nước bắt đầu đông thành đá?','Khi đun, nước sôi ở bao nhiêu độ?','Vì sao nắp nồi có giọt nước đọng ở mặt trong?','Kể một hiện tượng bay hơi trong đời sống.'],['Bước 1: Đặt −10 °C, HS gọi tên thể của nước.','Bước 2: Tăng dần qua 0 °C, quan sát đá nóng chảy.','Bước 3: Tăng lên 100 °C, quan sát nước sôi và đĩa lạnh có giọt nước.','Bước 4: HS vẽ sơ đồ chuyển thể vào vở.'],['Nước đá → nước gọi là gì? (nóng chảy)','Hơi nước gặp lạnh → giọt nước gọi là gì? (ngưng tụ)'])});

/* Bài 3 – làm sạch nước bằng bình lọc */
them({id:'m2kh_k4_locnuoc',mon:KH,lop:[4],bai:'Bài 3',ten:'Làm sạch nước bằng bình lọc đơn giản',
 mota:'Chọn số lớp vật liệu lọc (sỏi, cát, than hoa) rồi bấm Chạy để rót nước đục. Càng nhiều lớp, nước chảy ra càng trong: sỏi giữ cặn to, cát giữ cặn nhỏ, than hoa khử mùi, màu. Nước sau lọc vẫn phải đun sôi để diệt vi khuẩn trước khi uống.',
 kt:[620,380],hoatHinh:true,tham:{n:{min:0,max:3,buoc:1,mac:3,ten:'Số lớp lọc'}},
 trangthai:()=>({t:0,ra:0}),khiDoi:(v,st)=>{st.t=0;st.ra=0},buoc:(v,st,dt)=>{st.t+=dt;if(st.t>0.8)st.ra=Math.min(1,st.ra+dt/6)},
 ve:(v,st,t,K)=>{const trong=[0.08,0.4,0.72,0.9][v.n],cx=200;let s='';
  s+=P(`M${cx-60} 60 L${cx+60} 60 L${cx+60} 250 L${cx+12} 290 L${cx-12} 290 L${cx-60} 250 Z`,'rgba(227,242,253,.4)','#546e7a',2);
  const lop=[['Sỏi','#9e9e9e',1],['Cát','#e0b97a',2],['Than hoa','#424242',3]];let y=250;
  lop.forEach(([ten,m,k])=>{if(v.n>=k){const h=44;y-=h;s+=R(K,cx-58,y,116,h,{f:m,m:'none'});for(let i=0;i<14;i++)s+=K.tron(cx-52+rd(i+k*20)*104,y+4+rd(i*2+k)*36,k===1?5:k===2?1.6:3.5,{f:k===3?'#212121':k===1?'#bdbdbd':'#c8a165',m:'none'});s+=K.chu(cx+70,y+26,ten,{a:'start',c:13,dam:1});s+=K.duong(cx+60,y+22,cx+68,y+22,{w:1})}});
  s+=R(K,cx-58,y-46,116,44,{f:mix('#8d6e63','#81d4fa',0.15),m:'none'})+K.chu(cx-70,y-20,'Nước đục',{a:'end',c:13,dam:1,m:'#6d4c41'});
  if(st.t>0&&st.ra<1){for(let i=0;i<4;i++){const yy=295+((t*90+i*20)%70);s+=E(cx,yy,3,4.5,mix('#8d6e63','#4fc3f7',trong))}}
  s+=R(K,cx-55,300,110,70,{f:'rgba(255,255,255,.6)',m:'#78909c',w:2});const lv=st.ra*60;s+=R(K,cx-53,368-lv,106,lv,{f:mix('#8d6e63','#b3e5fc',trong),m:'none'});
  /* so sánh */
  s+=R(K,380,60,220,230,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(490,82,'Độ trong của nước sau lọc',{c:13,dam:1});
  ['Không lọc','Sỏi','Sỏi + cát','Sỏi + cát + than hoa'].forEach((a,i)=>{const yy=110+i*44,f=[0.08,0.4,0.72,0.9][i];s+=K.chu(392,yy,a,{a:'start',c:12,dam:i===v.n?1:0,m:i===v.n?'#c62828':'#37474f'})+thanh(K,392,yy+6,190,f,mix('#8d6e63','#4fc3f7',f))});
  s+=K.chu(490,312,'Lọc xong vẫn phải đun sôi rồi mới uống!',{c:12,dam:1,m:'#c62828'});return s},
 so:(v,st)=>[['Số lớp lọc',String(v.n)],['Độ trong (ước lượng)',so([0.08,0.4,0.72,0.9][v.n]*100,0)+'%'],['Nước đã chảy ra',so(st.ra*100,0)+'%'],['Uống được ngay?','không – phải đun sôi']],
 gv:G('Mô tả được cách làm sạch nước bằng bình lọc đơn giản; biết nước lọc xong cần đun sôi trước khi uống.',['Vì sao cần làm sạch nước?','Lớp sỏi, lớp cát giữ lại những gì?','Than hoa có tác dụng gì trong bình lọc?','Nước sau khi lọc đã uống được ngay chưa? Vì sao?'],['Bước 1: Chạy với 0 lớp – quan sát nước vẫn đục.','Bước 2: Lần lượt thêm sỏi, cát, than hoa; so sánh độ trong.','Bước 3: Thảo luận vai trò từng lớp.','Bước 4: Nhấn mạnh: phải đun sôi để diệt vi khuẩn; liên hệ cách làm sạch nước ở gia đình.'],['Kể tên 3 lớp vật liệu lọc. (sỏi, cát, than hoa)','Muốn diệt vi khuẩn trong nước phải làm gì? (đun sôi)'])});

them(phanLoai({id:'m2kh_k4_baovenuoc',mon:KH,lop:[4],bai:'Bài 3',ten:'Việc làm bảo vệ hay gây ô nhiễm nguồn nước?',
 mota:'Kéo từng thẻ việc làm vào đúng cột rồi bấm Kiểm tra. Xả rác, nước thải, phun quá nhiều thuốc trừ sâu… làm ô nhiễm nguồn nước; thu gom rác, xử lí nước thải, giữ vệ sinh giếng… giúp bảo vệ nguồn nước.',
 nhom:[['Bảo vệ nguồn nước','#e3f2fd'],['Gây ô nhiễm nguồn nước','#fbe9e7']],cw:150,
 the:[['Vứt rác xuống ao, hồ',1],['Xả nước thải ra sông',1],['Phun quá nhiều thuốc trừ sâu',1],['Rửa chuồng trại ra kênh',1],['Đổ dầu thải xuống cống',1],['Thu gom rác đúng chỗ',0],['Xử lí nước thải nhà máy',0],['Xây nắp đậy giếng nước',0],['Vớt rác trên mặt hồ',0],['Làm nhà tiêu hợp vệ sinh',0]],
 gv:G('Phân biệt được việc làm bảo vệ và việc làm gây ô nhiễm nguồn nước; có ý thức bảo vệ nguồn nước.',['Nguồn nước bị ô nhiễm do đâu?','Nước bị ô nhiễm gây hại gì cho sức khoẻ?','Ở trường, em có thể làm gì để bảo vệ nguồn nước?'],['Bước 1: HS đọc từng thẻ, thảo luận nhóm đôi.','Bước 2: Lần lượt từng HS lên kéo thẻ vào cột.','Bước 3: Bấm Kiểm tra, sửa thẻ sai, giải thích.','Bước 4: Liên hệ việc làm ở gia đình, địa phương.'],['Vứt rác xuống ao gây hại gì? (làm ô nhiễm nước)','Nêu 1 việc em làm để bảo vệ nguồn nước. (thu gom rác…)'])}));

/* Bài 4 – không khí có ở đâu: úp cốc xuống nước */
them({id:'m2kh_k4_cocup',mon:KH,lop:[4],bai:'Bài 4',ten:'Không khí có ở đâu? Úp cốc xuống nước',
 mota:'Kéo thanh trượt để ấn cốc (có nhét giấy khô ở đáy) úp thẳng xuống chậu nước: nước chỉ vào được một ít, giấy vẫn khô vì trong cốc có không khí. Nghiêng cốc: bọt khí thoát ra, nước tràn vào làm ướt giấy. Kết luận: không khí có ở xung quanh ta, trong mọi chỗ rỗng.',
 kt:[620,360],hoatHinh:true,tham:{d:{min:0,max:100,buoc:5,mac:60,ten:'Độ sâu ấn cốc',dv:'%'},g:{min:0,max:60,buoc:5,mac:0,ten:'Góc nghiêng cốc',dv:'°'}},
 trangthai:()=>({kk:1}),khiDoi:(v,st)=>{if(v.g<20)st.kk=Math.max(st.kk,0.0001)},
 buoc:(v,st,dt)=>{if(v.g>=20&&v.d>10)st.kk=Math.max(0,st.kk-dt*0.25*(v.g/30))},
 ve:(v,st,t,K)=>{let s='';const mx=250,wy=150;s+=R(K,90,120,320,220,{f:'rgba(227,242,253,.35)',m:'#546e7a',w:2})+R(K,92,wy,316,188,{f:'#81d4fa',m:'none'});
  const H0=130,depth=v.d/100*150,top=wy-60+depth;const nen=1/(1+depth/200);const kkH=H0*nen*Math.max(st.kk,0);const nuocTrong=Math.max(0,(top+H0)-Math.max(wy,top+kkH));
  let g=R(K,-35,0,70,H0,{f:'rgba(255,255,255,.35)',m:'#455a64',w:2.5})+R(K,-33,2,66,Math.min(kkH,H0-2),{f:'rgba(255,255,255,.55)',m:'none'});
  if(nuocTrong>0)g+=R(K,-33,H0-nuocTrong,66,nuocTrong-1,{f:'#4fc3f7',m:'none'});
  const uot=st.kk<0.45;g+=R(K,-25,6,50,22,{f:uot?'#90caf9':'#fff9c4',m:'#8d6e63',w:1,r:3})+K.chu(0,22,uot?'ướt':'khô',{c:11,dam:1,m:uot?'#0d47a1':'#6d4c41'});
  s+=gt(mx,top,v.g,g);
  if(v.g>=20&&v.d>10&&st.kk>0)for(let i=0;i<6;i++){const ph=(t*0.9+i/6)%1;s+=K.tron(mx+30+v.g*0.8+Math.sin(i*2+t*3)*5,top+H0*0.5-ph*(top+H0*0.5-wy+6),3+ (i%3),{f:'rgba(255,255,255,.7)',m:'#0277bd',w:1})}
  s+=K.chu(250,40,'Trong cốc có không khí chiếm chỗ',{c:14,dam:1,m:'#37474f'});
  s+=R(K,430,70,175,200,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(518,92,'Quan sát',{c:13,dam:1});
  [['Không khí trong cốc',so(Math.max(st.kk,0)*100,0)+'%'],['Nước vào cốc',nuocTrong>0?'có':'chưa'],['Giấy',uot?'bị ướt':'vẫn khô'],['Bọt khí',v.g>=20&&v.d>10&&st.kk>0?'đang thoát ra':'không']].forEach(([a,b],i)=>s+=K.chu(442,120+i*40,a,{a:'start',c:12})+K.chu(442,136+i*40,b,{a:'start',c:13,dam:1,m:'#1565c0'}));
  return s},
 so:(v,st)=>[['Độ sâu',so(v.d,0)+'%'],['Góc nghiêng',so(v.g,0)+'°'],['Giấy trong cốc',st.kk<0.45?'ướt':'khô'],['Giải thích',st.kk<0.45?'không khí đã thoát ra':'không khí ngăn nước tràn vào']],
 gv:G('Qua thí nghiệm úp cốc, chứng minh được không khí có ở xung quanh ta và trong những chỗ rỗng của vật.',['Vì sao úp thẳng cốc xuống nước, giấy trong cốc vẫn khô?','Khi nghiêng cốc, em thấy gì nổi lên? Đó là gì?','Trong cốc "rỗng" thực ra có gì?','Kể những chỗ rỗng khác có không khí.'],['Bước 1: Ấn thẳng cốc (góc 0°) đến 100%, HS quan sát giấy.','Bước 2: Cho HS giải thích vì sao nước không tràn đầy cốc.','Bước 3: Nghiêng cốc 40°, bấm Chạy – quan sát bọt khí, giấy ướt.','Bước 4: Kết luận: không khí có ở mọi nơi, chiếm chỗ trong vật rỗng.'],['Bọt khí thoát ra khỏi cốc là gì? (không khí)','Úp thẳng cốc xuống nước, giấy ướt hay khô? (khô)'])});

/* Bài 4 – không khí bị nén lại, giãn ra */
them({id:'m2kh_k4_nenkhi',mon:KH,lop:[4],bai:'Bài 4',ten:'Không khí có thể bị nén lại và giãn ra',
 mota:'Bịt kín đầu bơm tiêm rồi kéo thanh trượt để đẩy hoặc kéo pít-tông. Đẩy vào: các hạt không khí bị dồn sát lại (bị nén); kéo ra: các hạt dàn xa nhau (giãn ra), không khí vẫn chiếm đầy ống. Ứng dụng: bơm xe đạp, bóng bay.',
 kt:[620,300],hoatHinh:true,tham:{x:{min:30,max:100,buoc:5,mac:60,ten:'Thể tích không khí',dv:'%'}},
 ve:(v,st,t,K)=>{const x0=60,L=380,xp=x0+L*v.x/100;let s='';s+=R(K,x0,110,L+20,80,{f:'rgba(227,242,253,.4)',m:'#455a64',w:2.5})+R(K,x0-16,138,16,24,{f:'#37474f',m:'none',r:3})+K.chu(x0-8,210,'đầu bịt kín',{c:11});
  const n=40;for(let i=0;i<n;i++){const fx=rd(i),fy=rd(i+40);const x=x0+6+fx*(xp-x0-12)+Math.sin(t*4+i)*2,y=118+fy*64+Math.cos(t*4+i*1.3)*2;s+=K.tron(x,y,3.2,{f:'#90caf9',m:'#1565c0',w:1})}
  s+=R(K,xp,112,12,76,{f:'#78909c',m:'#37474f'})+R(K,xp+12,144,140,12,{f:'#b0bec5',m:'#546e7a'})+R(K,xp+150,120,12,60,{f:'#78909c',m:'#37474f',r:3});
  const nen=v.x<60?'Không khí bị NÉN lại':v.x>60?'Không khí GIÃN ra':'Vị trí ban đầu';s+=K.chu(310,70,nen,{c:16,dam:1,m:v.x<60?'#c62828':v.x>60?'#1565c0':'#37474f'});
  if(v.x!==60)s+=K.mui(v.x<60?370:250,240,v.x<60?250:370,240,'#546e7a',2)+K.chu(310,264,v.x<60?'đẩy pít-tông vào':'kéo pít-tông ra',{c:12});
  return s},
 so:v=>[['Thể tích',so(v.x,0)+'% ống'],['Số hạt không khí','40 (không đổi)'],['Độ dày đặc (so với ban đầu)','×'+so(60/v.x,2)],['Kết luận',v.x<60?'bị nén':v.x>60?'giãn ra':'–']],
 gv:G('Nêu được không khí có thể bị nén lại hoặc giãn ra; vận dụng giải thích bơm xe, bóng bay.',['Khi đẩy pít-tông, số hạt không khí có thay đổi không?','Các hạt sắp xếp thế nào khi bị nén?','Vì sao bơm được hơi vào săm xe?','Khi kéo ra, không khí có chiếm đầy ống không?'],['Bước 1: HS quan sát vị trí ban đầu (60%).','Bước 2: Đẩy về 30%, nhận xét khoảng cách các hạt.','Bước 3: Kéo ra 100%, nhận xét.','Bước 4: Liên hệ bơm xe đạp, quả bóng.'],['Không khí có bị nén được không? (có)','Bơm xe đạp dùng tính chất gì của không khí? (bị nén)'])});

/* Bài 4 – thành phần của không khí */
them({id:'m2kh_k4_thanhphankk',mon:KH,lop:[4],bai:'Bài 4',ten:'Thành phần của không khí',
 mota:'Bấm "Lấy mẫu 100 hạt" để lấy ngẫu nhiên 100 hạt khí trong không khí và đếm. Lần nào cũng thấy khoảng 78 hạt ni-tơ, 21 hạt ô-xi, còn lại rất ít khí các-bô-níc và khí khác. Kết luận: không khí là hỗn hợp, ni-tơ và ô-xi là hai thành phần chính.',
 kt:[620,330],trangthai:()=>({m:[],n:0}),
 nut:[{ten:'Lấy mẫu 100 hạt',lam:(v,st)=>{const m=[];for(let i=0;i<100;i++){const r=Math.random();m.push(r<0.78?0:r<0.99?1:2)}st.m=m;st.n++}}],
 ve:(v,st,t,K)=>{let s='';const C=['#66bb6a','#42a5f5','#ffa726'],T=['Ni-tơ','Ô-xi','Khí các-bô-níc và khí khác'];
  /* biểu đồ tròn chuẩn */
  const cx=150,cy=165,r=110;let a0=-Math.PI/2;[[78,0],[21,1],[1,2]].forEach(([p,i])=>{const a1=a0+p/100*2*Math.PI,lg=p>50?1:0;s+=P(`M${cx} ${cy} L${(cx+r*Math.cos(a0)).toFixed(1)} ${(cy+r*Math.sin(a0)).toFixed(1)} A${r} ${r} 0 ${lg} 1 ${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)} Z`,C[i],'#fff',2);a0=a1});
  s+=K.chu(cx-15,cy+30,'78%',{c:20,dam:1,m:'#fff'})+K.chu(cx+70,cy-62,'21%',{c:15,dam:1,m:'#fff'})+K.chu(cx,32,'Thành phần không khí',{c:14,dam:1});
  T.forEach((a,i)=>s+=R(K,30,292+ (i>1?0:0)+ (i)*0,0,0,{})+K.hcn(20+i*150- (i===2?0:0),300,14,14,{f:C[i],m:'none'})+K.chu(40+i*150,312,a+(i===2?' (1%)':''),{a:'start',c:12}));
  /* mẫu 100 hạt */
  s+=R(K,320,30,280,250,{f:'#fff',m:'#cfd8dc',r:8});
  if(st.m.length){st.m.forEach((q,i)=>{const x=342+(i%10)*26,y=52+Math.floor(i/10)*22;s+=K.tron(x,y,8,{f:C[q],m:'#fff',w:1})});
   const d=[0,1,2].map(k=>st.m.filter(q=>q===k).length);s+=K.chu(460,272,'Đếm: '+d[0]+' ni-tơ, '+d[1]+' ô-xi, '+d[2]+' khí khác',{c:12,dam:1})}
  else s+=K.chu(460,160,'Bấm "Lấy mẫu 100 hạt"',{c:13,m:'#757575'});return s},
 so:(v,st)=>{const d=[0,1,2].map(k=>st.m.filter(q=>q===k).length);return [['Số lần lấy mẫu',String(st.n)],['Ni-tơ',st.m.length?d[0]+' / 100':'–'],['Ô-xi',st.m.length?d[1]+' / 100':'–'],['Khí các-bô-níc, khí khác',st.m.length?d[2]+' / 100':'–']]},
 gv:G('Kể được các thành phần của không khí: ni-tơ, ô-xi, khí các-bô-níc…; biết ni-tơ, ô-xi là hai thành phần chính.',['Không khí gồm những khí nào?','Khí nào chiếm nhiều nhất?','Vì sao mỗi lần lấy mẫu số hạt không giống hệt nhau nhưng gần bằng nhau?','Ngoài các khí, trong không khí còn có gì? (hơi nước, bụi…)'],['Bước 1: HS đọc biểu đồ tròn, nêu tỉ lệ.','Bước 2: Bấm lấy mẫu 3 lần, ghi số hạt mỗi loại.','Bước 3: So sánh với biểu đồ, rút ra kết luận.','Bước 4: Liên hệ: ô-xi cần cho sự thở và sự cháy (học ở Bài 5).'],['Hai thành phần chính của không khí là gì? (ni-tơ, ô-xi)','Khí nào chiếm khoảng 21%? (ô-xi)'])});

/* Bài 5 – nến cháy cần không khí */
them({id:'m2kh_k4_nenchay',mon:KH,lop:[4],bai:'Bài 5',ten:'Nến cháy cần không khí (ô-xi)',
 mota:'Kéo thanh trượt chọn dung tích cốc lớn rồi bấm Chạy: úp cốc nhỏ (0,25 lít) và cốc lớn lên hai ngọn nến giống nhau. Nến trong cốc nhỏ tắt trước; cốc càng lớn chứa càng nhiều không khí (ô-xi) nên nến cháy càng lâu. Kết luận: ô-xi trong không khí cần cho sự cháy.',
 kt:[620,340],hoatHinh:true,tham:{V:{min:0.5,max:2,buoc:0.25,mac:1,ten:'Dung tích cốc lớn',dv:'lít'}},
 trangthai:()=>({tt:0}),khiDoi:(v,st)=>{st.tt=0},buoc:(v,st,dt)=>{st.tt+=dt*4},
 ve:(v,st,t,K)=>{let s=R(K,0,290,620,50,{f:'#efebe9',m:'none'});const k=20;const cups=[[170,0.25],[440,v.V]];
  cups.forEach(([x,V],j)=>{const T=k*V,con=st.tt<T,f=con?Math.max(0.15,1-Math.pow(st.tt/T,3)):0;const hc=130+V*50,wc=70+V*30;
   s+=R(K,x-8,220,16,70,{f:'#fff8e1',m:'#bcaaa4'})+que(x,220,x,212,'#424242',2);
   if(con&&st.tt>0||st.tt===0){const ff=st.tt===0?1:f;s+=E(x,200-6*ff,6*ff+2,14*ff+3,'#ffb300','#ff6f00',1)+E(x,204-4*ff,3*ff+1,7*ff+1,'#fff59d')}else{for(let i=0;i<3;i++){const ph=(t*0.6+i/3)%1;s+=op(1-ph,K.tron(x+Math.sin(t*2+i)*4,205-ph*Math.min(50,hc-110),3+ph*4,{f:'#bdbdbd',m:'none'}))}}
   if(st.tt>0)s+=R(K,x-wc/2,290-hc,wc,hc,{f:'rgba(225,245,254,.35)',m:'#546e7a',w:2.2});
   s+=K.chu(x,315,'Cốc '+so(V,2)+' lít',{c:13,dam:1})+K.chu(x,333,st.tt===0?'chưa úp cốc':con?'đang cháy: '+so(st.tt,0)+' s':'tắt sau '+so(T,0)+' s',{c:12,m:con?'#e65100':'#455a64',dam:1})});
  s+=K.chu(310,30,'Cùng loại nến – chỉ khác lượng không khí trong cốc',{c:13,dam:1,m:'#37474f'});return s},
 so:(v,st)=>[['Cốc nhỏ 0,25 lít','cháy khoảng '+so(5,0)+' s'],['Cốc lớn '+so(v.V,2)+' lít','cháy khoảng '+so(20*v.V,0)+' s'],['Thời gian đã chạy',so(st.tt,0)+' s'],['Kết luận','càng nhiều không khí, nến cháy càng lâu']],
 gv:G('Nêu được vai trò của không khí (ô-xi) đối với sự cháy qua thí nghiệm úp cốc lên nến.',['Vì sao nến trong cốc nhỏ tắt trước?','Trong không khí, khí nào duy trì sự cháy?','Muốn dập tắt đám cháy nhỏ, người ta có thể làm gì? Vì sao?','Thời gian cháy thay đổi thế nào khi cốc lớn gấp đôi?'],['Bước 1: HS dự đoán nến nào tắt trước.','Bước 2: Bấm Chạy với cốc lớn 1 lít; ghi thời gian hai nến.','Bước 3: Đổi cốc lớn 2 lít, so sánh.','Bước 4: Kết luận và liên hệ cách dập lửa bằng chăn ướt, cát (ngăn không khí).'],['Khí nào cần cho sự cháy? (ô-xi)','Úp cốc lên nến, nến tắt vì sao? (hết ô-xi trong cốc)'])});

them(phanLoai({id:'m2kh_k4_baovekk',mon:KH,lop:[4],bai:'Bài 5',ten:'Bảo vệ bầu không khí trong lành',
 mota:'Kéo các thẻ vào cột phù hợp rồi bấm Kiểm tra. Khói xe, khói nhà máy, đốt rác, bụi… làm ô nhiễm không khí; trồng cây xanh, đi xe đạp, đi bộ, dùng phương tiện công cộng giúp bảo vệ bầu không khí.',
 nhom:[['Bảo vệ không khí','#e8f5e9'],['Gây ô nhiễm không khí','#fbe9e7']],
 the:[['Đốt rác thải',1],['Khói xe máy, ô tô',1],['Khói nhà máy chưa xử lí',1],['Đun bếp than tổ ong',1],['Chặt phá rừng',1],['Trồng nhiều cây xanh',0],['Đi bộ, đi xe đạp',0],['Đi xe buýt',0],['Tưới ẩm đường khi làm công trình',0],['Thu gom, phân loại rác',0]],
 gv:G('Phân biệt được nguyên nhân gây ô nhiễm và việc làm bảo vệ bầu không khí trong lành.',['Không khí bị ô nhiễm do đâu?','Không khí ô nhiễm gây hại gì cho sức khoẻ?','Vì sao trồng cây xanh giúp không khí trong lành?'],['Bước 1: Nhóm đôi đọc thẻ, dự đoán.','Bước 2: HS lên kéo thẻ.','Bước 3: Kiểm tra, giải thích thẻ sai.','Bước 4: Mỗi HS nêu 1 việc làm cụ thể.'],['Đốt rác có hại gì? (làm ô nhiễm không khí)','Kể 1 việc làm bảo vệ không khí. (trồng cây…)'])}));

/* Bài 6 – cấp gió */
const GIO=[0,1,6,12,20,29,39,50,62,75,89,103,118,134,150,167,184,202];
them({id:'m2kh_k4_capgio',mon:KH,lop:[4],bai:'Bài 6',ten:'Gió mạnh dần: từ lặng gió đến bão',
 mota:'Kéo thanh trượt cấp gió (0–17) rồi bấm Chạy, quan sát cây, lá cờ, mái nhà. Không khí chuyển động càng mạnh, gió càng lớn. Gió cấp 6–7 là áp thấp nhiệt đới; từ cấp 8 trở lên là bão, gây gãy cây, tốc mái, đổ nhà cửa.',
 kt:[620,360],hoatHinh:true,tham:{c:{min:0,max:17,buoc:1,mac:3,ten:'Cấp gió'}},
 ve:(v,st,t,K)=>{const c=v.c,f=c/17;let s=R(K,0,0,620,360,{f:mix('#bbdefb','#78909c',f),m:'none'})+R(K,0,290,620,70,{f:mix('#aed581','#827717',f*0.6),m:'none'});
  for(let i=0;i<4;i++){const x=((i*180+t*(10+c*18))%800)-100;s+=may(K,x,50+i%2*25,0.9,mix('#ffffff','#546e7a',f))}
  /* cây dừa */
  const sw=Math.sin(t*(1+c*0.25))*(1+c*0.4),be=Math.min(55,c*3.2)+sw,gay=c>=10;const bx=150;
  if(gay&&c>=12){s+=P(`M${bx} 290 L${bx+120} 282`,'none','#8d6e63',9)+K.chu(bx+60,272,'cây đổ',{c:12,dam:1,m:'#b71c1c'})}
  else{const tx=bx+be*1.3,ty=120;s+=P(`M${bx} 290 Q ${bx+be*0.2} 200 ${tx} ${ty}`,'none','#8d6e63',8);for(let k=0;k<6;k++){const a=(-160+k*28)+be*1.5;const L=50;s+=P(`M${tx} ${ty} q ${(L*0.5*Math.cos(a*Math.PI/180)).toFixed(1)} ${(L*0.5*Math.sin(a*Math.PI/180)-12).toFixed(1)} ${(L*Math.cos(a*Math.PI/180)).toFixed(1)} ${(L*Math.sin(a*Math.PI/180)+10).toFixed(1)}`,'none','#388e3c',5)}}
  /* cờ */
  const fx=320;s+=que(fx,290,fx,150,'#616161',3);const L=Math.min(1,0.15+c/8),wv=Math.sin(t*(2+c))*Math.min(8,1+c);s+=P(`M${fx} 155 Q ${fx+30*L} ${155+ (1-L)*30+wv} ${fx+60*L} ${158+(1-L)*44} L ${fx+60*L} ${188+(1-L)*44} Q ${fx+30*L} ${185+(1-L)*30-wv} ${fx} 190 Z`,'#e53935','#b71c1c',1);
  /* nhà */
  const hx=470;s+=R(K,hx,220,110,70,{f:'#fff3e0',m:'#6d4c41'})+R(K,hx+42,250,26,40,{f:'#8d6e63',m:'#5d4037'});const bay=c>=8;s+=P(`M${hx-10} 222 L${hx+55} 175 L${hx+120} 222 Z`,'#e57373','#b71c1c',1.5);
  if(bay)for(let i=0;i<Math.min(8,c-6);i++){const ph=(t*0.7+i/6)%1;s+=gt(hx+55+ph*200+i*5,180-ph*60+i*6,ph*720,R(K,-7,-4,14,8,{f:'#ef5350',m:'#b71c1c',w:1}))}
  /* khói/lá bay */
  for(let i=0;i<Math.round(c*1.5);i++){const ph=(t*(0.3+c*0.08)+rd(i))%1;s+=K.duong(ph*640-20,60+rd(i+3)*220,ph*640-20+8+c*2,60+rd(i+3)*220,{m:'rgba(255,255,255,.8)',w:1.5})}
  const ten=c===0?'Lặng gió':c<=3?'Gió nhẹ':c<=5?'Gió vừa':c<=7?'Gió mạnh – áp thấp nhiệt đới':c<=9?'Bão':c<=11?'Bão mạnh':c<=15?'Bão rất mạnh':'Siêu bão';
  s+=R(K,180,12,260,30,{f:'rgba(255,255,255,.85)',m:'none',r:8})+K.chu(310,33,'Cấp '+c+': '+ten,{c:16,dam:1,m:c>=8?'#b71c1c':'#263238'});return s},
 so:v=>{const c=v.c;return [['Cấp gió',String(c)],['Tốc độ gió (khoảng)',c===0?'dưới 1 km/h':c<17?GIO[c]+' – '+(GIO[c+1]-1)+' km/h':'từ 202 km/h'],['Gọi là',c<=5?'gió':c<=7?'áp thấp nhiệt đới':'bão'],['Mức nguy hiểm',c<=5?'thấp':c<=7?'cần đề phòng':'rất nguy hiểm']]},
 gv:G('Nhận biết gió mạnh hay nhẹ qua quan sát cây cối, đồ vật; biết bão là gió từ cấp 8 trở lên và tác hại của bão.',['Gió là gì? (không khí chuyển động)','Dựa vào đâu để biết gió mạnh hay nhẹ?','Gió từ cấp mấy được gọi là bão?','Bão gây ra những thiệt hại gì?'],['Bước 1: Đặt cấp 0–3, HS mô tả cây, cờ.','Bước 2: Tăng dần đến cấp 7, rồi cấp 8, 10, 12; quan sát mái nhà, cây.','Bước 3: HS lập bảng: cấp gió – dấu hiệu – mức nguy hiểm.','Bước 4: Liên hệ tin dự báo bão ở địa phương.'],['Bão là gió từ cấp mấy trở lên? (cấp 8)','Gió cấp 6–7 gọi là gì? (áp thấp nhiệt đới)'])});

/* Bài 6 – nguyên nhân gây ra gió */
them({id:'m2kh_k4_sinhragio',mon:KH,lop:[4],bai:'Bài 6',ten:'Vì sao có gió? Thí nghiệm hộp hai ống',
 mota:'Bật/tắt nến dưới ống A rồi bấm Chạy, đặt nén hương cháy ở miệng ống B. Khi nến cháy, không khí trong hộp phía nến nóng lên, nhẹ đi, bốc lên qua ống A; không khí lạnh từ ngoài tràn vào qua ống B kéo theo khói hương. Sự chênh lệch nóng – lạnh làm không khí chuyển động tạo thành gió.',
 kt:[620,340],hoatHinh:true,tham:{n:{min:0,max:1,buoc:1,mac:1,ten:'Nến (0 tắt / 1 cháy)'}},
 ve:(v,st,t,K)=>{let s='';const bx=110,by=120,bw=400,bh=170;s+=R(K,bx,by,bw,bh,{f:'rgba(236,239,241,.6)',m:'#455a64',w:2.5});
  const A=bx+300,B=bx+100;[[A,'A'],[B,'B']].forEach(([x,n])=>s+=R(K,x-18,by-70,36,72,{f:'rgba(255,255,255,.6)',m:'#455a64',w:2})+K.chu(x,by-78,'Ống '+n,{c:13,dam:1}));
  s+=R(K,A-8,by+bh-50,16,48,{f:'#fff8e1',m:'#bcaaa4'});if(v.n)s+=E(A,by+bh-62,6,13,'#ffb300','#ff6f00',1);
  s+=que(B-40,by-100,B-6,by-78,'#8d6e63',3)+K.tron(B-6,by-78,3,{f:'#ff7043',m:'none'})+K.chu(B-50,by-104,'hương',{c:11,a:'end'});
  for(let i=0;i<22;i++){const ph=(t*0.35+i/22)%1;let x,y;if(v.n){if(ph<0.25){x=B-6+Math.sin(i)*4;y=by-78+ph/0.25*90}else if(ph<0.7){const q=(ph-0.25)/0.45;x=B+q*(A-B);y=by+30+q*60+Math.sin(i*2)*20}else{const q=(ph-0.7)/0.3;x=A+Math.sin(t*3+i)*6;y=by+bh-70-q*(bh-70+110)}}else{x=B-6+Math.sin(t+i)*14*ph;y=by-78-ph*60}
   s+=op(0.75-0.4*ph,K.tron(x,y,5+ph*5,{f:'#bdbdbd',m:'none'}))}
  if(v.n){s+=K.mui(A+34,by-10,A+34,by-70,'#e53935',2.5)+K.chu(A+42,by-40,'khí nóng bốc lên',{a:'start',c:12,m:'#c62828',dam:1})+K.mui(B+30,by-70,B+30,by-10,'#1e88e5',2.5)+K.chu(B+38,by-40,'khí lạnh tràn vào',{a:'start',c:12,m:'#1565c0',dam:1})}
  s+=K.chu(310,320,v.n?'Khói hương bị hút vào ống B và thoát ra ở ống A → không khí chuyển động (có gió)':'Không có nến: khói hương bay lên thẳng, không bị hút vào hộp',{c:13,dam:1});return s},
 so:v=>[['Nến',v.n?'đang cháy':'tắt'],['Không khí ở ống A',v.n?'nóng, bốc lên':'đứng yên'],['Không khí ở ống B',v.n?'lạnh, tràn vào':'đứng yên'],['Có gió trong hộp?',v.n?'có':'không']],
 gv:G('Giải thích được nguyên nhân gây ra gió: sự chênh lệch nhiệt độ làm không khí chuyển động.',['Khói hương bay theo hướng nào khi nến cháy?','Không khí nóng nhẹ hơn hay nặng hơn không khí lạnh?','Ngoài trời, chỗ nào không khí nóng lên nhanh hơn?','Vì sao ban ngày có gió từ biển thổi vào đất liền?'],['Bước 1: Tắt nến (0), Chạy – quan sát khói.','Bước 2: Bật nến (1), Chạy – quan sát đường đi của khói.','Bước 3: HS mô tả bằng mũi tên trên vở.','Bước 4: Kết luận nguyên nhân gây ra gió.'],['Vì sao có gió? (do không khí chuyển động từ nơi lạnh đến nơi nóng)','Không khí nóng sẽ bốc lên hay chìm xuống? (bốc lên)'])});

them(phanLoai({id:'m2kh_k4_phongbao',mon:KH,lop:[4],bai:'Bài 6',ten:'Phòng chống bão: nên và không nên',
 mota:'Kéo từng thẻ vào cột "Nên làm" hoặc "Không nên làm" khi có bão rồi bấm Kiểm tra. Cần theo dõi bản tin dự báo, gia cố nhà, chuẩn bị đồ dùng thiết yếu, ở trong nhà an toàn; không ra ngoài, không đứng gần cây to, cột điện.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Theo dõi tin dự báo bão',0],['Chằng chống, gia cố nhà',0],['Chuẩn bị đèn pin, nước, đồ ăn',0],['Cắt điện khi nước ngập',0],['Sơ tán theo hướng dẫn',0],['Ra biển xem sóng lớn',1],['Trú dưới gốc cây to',1],['Đứng gần cột điện',1],['Đi tắm sông khi mưa bão',1],['Thả diều khi gió mạnh',1]],
 gv:G('Nêu được việc nên làm, không nên làm để phòng chống bão; có ý thức giữ an toàn.',['Khi nghe tin bão sắp đến, gia đình em chuẩn bị những gì?','Vì sao không được trú dưới gốc cây to khi bão?','Em cần làm gì khi đang ở trường mà có bão?'],['Bước 1: HS đọc thẻ, thảo luận nhóm.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra, giải thích.','Bước 4: Đóng vai: một bạn đọc tin bão, cả nhóm nói việc cần làm.'],['Khi có bão có nên ra biển không? (không)','Nêu 2 việc nên làm trước khi bão đến. (theo dõi dự báo, gia cố nhà)'])}));

/* Bài 8 – ánh sáng truyền thẳng */
them({id:'m2kh_k4_truyenthang',mon:KH,lop:[4],bai:'Bài 8',ten:'Ánh sáng truyền theo đường thẳng',
 mota:'Ba tấm bìa có lỗ nhỏ đặt giữa đèn pin và màn. Kéo thanh trượt để dịch tấm bìa ở giữa lên xuống. Chỉ khi ba lỗ thẳng hàng, ánh sáng mới đi qua tới màn. Kết luận: ánh sáng truyền theo đường thẳng.',
 kt:[620,300],tham:{d:{min:-40,max:40,buoc:5,mac:20,ten:'Dịch tấm bìa giữa',dv:'mm'}},
 ve:(v,st,t,K)=>{let s=R(K,0,0,620,300,{f:'#263238',m:'none'});const y=140,xs=[200,320,440],dy=[0,v.d,0];
  s+=R(K,40,y-18,70,36,{f:'#ffca28',m:'#f57f17',r:6})+P(`M110 ${y-22} L130 ${y-30} L130 ${y+30} L110 ${y+22} Z`,'#fff59d','#f9a825',1.5)+K.chu(75,y+44,'Đèn pin',{c:12,m:'#fff'});
  xs.forEach((x,i)=>{s+=R(K,x-5,40,10,200,{f:'#a1887f',m:'#5d4037'})+R(K,x-6,y+dy[i]-4,12,8,{f:'#263238',m:'none'})});
  s+=R(K,560,40,14,200,{f:'#eceff1',m:'#90a4ae'})+K.chu(567,262,'Màn',{c:12,m:'#fff'});
  const qua=v.d===0;let xe=xs[0];s+=`<polygon points="130,${y-6} 130,${y+6} 200,${y+3} 200,${y-3}" fill="rgba(255,245,157,.6)"/>`;
  if(qua){s+=`<polygon points="200,${y-3} 200,${y+3} 560,${y+3} 560,${y-3}" fill="rgba(255,245,157,.75)"/>`+K.tron(560,y,7,{f:'#fff59d',m:'#fff176'});xe=560}
  else{s+=`<polygon points="200,${y-3} 200,${y+3} 315,${y+3} 315,${y-3}" fill="rgba(255,245,157,.6)"/>`;xe=315}
  s+=K.chu(310,280,qua?'Ba lỗ thẳng hàng: ánh sáng tới được màn':'Lỗ giữa lệch: ánh sáng bị tấm bìa chặn lại',{c:14,dam:1,m:qua?'#fff176':'#ff8a65'});return s},
 so:v=>[['Độ lệch lỗ giữa',so(v.d,0)+' mm'],['Ba lỗ thẳng hàng?',v.d===0?'có':'không'],['Màn',v.d===0?'có vệt sáng':'tối'],['Kết luận','ánh sáng truyền thẳng']],
 gv:G('Qua thí nghiệm, nêu được ánh sáng truyền theo đường thẳng.',['Khi nào ánh sáng tới được màn?','Nếu ánh sáng đi được đường cong thì điều gì sẽ xảy ra?','Vì sao ta không nhìn thấy vật sau bức tường?'],['Bước 1: Để lệch 20 mm, HS quan sát màn tối.','Bước 2: Dịch dần về 0 mm, quan sát màn sáng.','Bước 3: HS giải thích, rút ra kết luận.','Bước 4: Liên hệ: tia nắng qua khe lá, đèn pha ô tô.'],['Ánh sáng truyền theo đường gì? (đường thẳng)','Lỗ giữa bị lệch thì màn sáng hay tối? (tối)'])});

/* Bài 8 – vật cho ánh sáng truyền qua / vật cản ánh sáng */
const VSANG=[['Tấm kính trong',1],['Tấm nhựa trong',1],['Cốc nước trong',1],['Túi ni lông trong',1],['Tấm nhựa đen',0],['Tấm bìa cứng',0],['Tấm gỗ',0],['Tấm sắt',0]];
them({id:'m2kh_k4_vatcansang',mon:KH,lop:[4],bai:'Bài 8',ten:'Vật cho ánh sáng truyền qua và vật cản ánh sáng',
 mota:'Chọn vật đặt giữa đèn pin và màn. Kính trong, nhựa trong, nước trong… cho ánh sáng truyền qua (màn sáng); nhựa đen, bìa, gỗ, sắt… cản ánh sáng (màn tối, phía sau vật có bóng).',
 kt:[620,300],tham:{k:{min:1,max:8,buoc:1,mac:1,ten:'Vật (1–8)'}},trangthai:()=>({da:{1:1}}),khiDoi:(v,st)=>{st.da[v.k]=VSANG[v.k-1][1]},
 ve:(v,st,t,K)=>{const o=VSANG[v.k-1];let s=R(K,0,0,620,300,{f:'#37474f',m:'none'});const y=130;
  s+=R(K,30,y-18,70,36,{f:'#ffca28',m:'#f57f17',r:6})+P(`M100 ${y-22} L118 ${y-30} L118 ${y+30} L100 ${y+22} Z`,'#fff59d','#f9a825',1.5);
  s+=`<polygon points="118,${y-28} 118,${y+28} 250,${y+55} 250,${y-55}" fill="rgba(255,245,157,.45)"/>`;
  const mau=['rgba(200,230,255,.5)','rgba(240,240,255,.55)','rgba(129,212,250,.6)','rgba(255,255,255,.4)','#212121','#a1887f','#8d6e63','#78909c'][v.k-1];s+=R(K,250,y-60,16,120,{f:mau,m:'#cfd8dc',w:1.4});
  if(o[1])s+=`<polygon points="266,${y-58} 266,${y+58} 400,${y+85} 400,${y-85}" fill="rgba(255,245,157,.38)"/>`;
  s+=R(K,400,30,18,200,{f:o[1]?'#fff9c4':'#546e7a',m:'#90a4ae'})+K.chu(409,250,'Màn',{c:12,m:'#fff'});
  s+=K.chu(258,y-72,o[0],{c:13,dam:1,m:'#fff'});
  s+=R(K,440,20,170,210,{f:'#fff',m:'none',r:8})+K.chu(525,40,'Kết quả',{c:13,dam:1});VSANG.forEach((q,i)=>{const r=st.da[i+1];s+=K.chu(448,62+i*21,q[0],{a:'start',c:11})+K.chu(604,62+i*21,r==null?'…':r?'cho qua':'cản',{a:'end',c:11,dam:1,m:r==null?'#9e9e9e':r?'#f57f17':'#37474f'})});
  s+=K.chu(220,285,o[1]?o[0]+' cho ánh sáng truyền qua':o[0]+' cản ánh sáng',{c:14,dam:1,m:o[1]?'#fff176':'#ff8a65'});return s},
 so:(v,st)=>[['Vật',VSANG[v.k-1][0]],['Màn',VSANG[v.k-1][1]?'sáng':'tối'],['Loại vật',VSANG[v.k-1][1]?'cho ánh sáng truyền qua':'cản ánh sáng'],['Đã thử',Object.keys(st.da).length+' / 8']],
 gv:G('Phân biệt được vật cho ánh sáng truyền qua và vật cản ánh sáng qua thí nghiệm.',['Làm thế nào biết vật cho ánh sáng truyền qua?','Vì sao cửa sổ thường lắp kính trong?','Vì sao rèm cửa thường làm bằng vải dày, sẫm màu?'],['Bước 1: HS dự đoán 8 vật.','Bước 2: Lần lượt chọn vật, quan sát màn.','Bước 3: Ghi bảng kết quả, so sánh dự đoán.','Bước 4: Liên hệ ứng dụng: cửa kính, rèm, ô che nắng.'],['Tấm bìa cứng cho ánh sáng truyền qua không? (không – cản ánh sáng)','Kể 2 vật cho ánh sáng truyền qua. (kính trong, nước trong)'])});

/* Bài 9 – cây hướng về phía ánh sáng */
them({id:'m2kh_k4_huongsang',mon:KH,lop:[4],bai:'Bài 9',ten:'Thực vật cần ánh sáng: cây mọc hướng về phía có ánh sáng',
 mota:'Đặt chậu cây trong hộp kín có một khe hở. Kéo thanh trượt chọn vị trí khe sáng (trái/trên/phải) rồi bấm Chạy để theo dõi các ngày. Ngọn cây mọc cong dần về phía có ánh sáng. Cây để trong tối hoàn toàn thì lá vàng úa, yếu dần.',
 kt:[620,340],hoatHinh:true,tham:{k:{min:0,max:3,buoc:1,mac:1,ten:'Khe sáng (0 tối, 1 trái, 2 trên, 3 phải)'}},
 trangthai:()=>({ng:0}),khiDoi:(v,st)=>{st.ng=0},buoc:(v,st,dt)=>{st.ng=Math.min(10,st.ng+dt*4)},
 ve:(v,st,t,K)=>{let s=R(K,0,0,620,340,{f:'#fffde7',m:'none'});const bx=170,by=60,bw=280,bh=240;s+=R(K,bx,by,bw,bh,{f:v.k?'#5d4037':'#3e2723',m:'#3e2723',w:3});
  const kx=v.k===1?bx:v.k===3?bx+bw:bx+bw/2,ky=v.k===2?by:by+60;if(v.k){s+=v.k===2?R(K,kx-20,by-3,40,8,{f:'#fff59d',m:'none'}):R(K,kx-4,ky-20,8,40,{f:'#fff59d',m:'none'});
   const tx=bx+bw/2,ty=by+bh-120;s+=`<polygon points="${v.k===2?(kx-20)+','+by+' '+(kx+20)+','+by:kx+','+(ky-20)+' '+kx+','+(ky+20)} ${tx+40},${ty+80} ${tx-40},${ty+80}" fill="rgba(255,245,157,.25)"/>`;
   s+=mtroi(K,v.k===1?60:v.k===3?560:310,v.k===2?30:110,18)}
  s+=chau(K,bx+bw/2,by+bh-40,60);const f=st.ng/10,ng=v.k===1?-1:v.k===3?1:0;const tuoi=v.k?1:Math.max(0.1,1-f*0.85);
  s+=cay(K,bx+bw/2,by+bh-42,50+st.ng*8*(v.k?1:0.7),tuoi,{nghieng:ng*f*0.9,la:3});
  s+=K.chu(310,330,st.ng<0.5?'Bấm Chạy để theo dõi cây qua các ngày':'Ngày thứ '+so(st.ng,0)+': '+(v.k?(v.k===2?'cây mọc thẳng lên phía khe sáng':'ngọn cây cong về phía khe sáng'):'cây trong tối: lá vàng, yếu dần'),{c:13,dam:1});return s},
 so:(v,st)=>[['Số ngày',so(st.ng,0)],['Khe sáng',['không có','bên trái','phía trên','bên phải'][v.k]],['Hướng mọc của ngọn',v.k?['','nghiêng sang trái','thẳng lên','nghiêng sang phải'][v.k]:'yếu, không phát triển'],['Màu lá',v.k?'xanh':'vàng dần']],
 gv:G('Nêu được vai trò của ánh sáng đối với thực vật: cây cần ánh sáng để sống, phát triển và mọc hướng về phía ánh sáng.',['Vì sao ngọn cây lại cong về phía khe hở?','Cây để trong tối lâu ngày sẽ thế nào?','Cây trồng trong nhà nên đặt ở đâu?','Vì sao cây trong rừng thường vươn cao?'],['Bước 1: Chọn khe trái, Chạy 10 ngày, HS mô tả.','Bước 2: Đổi khe phải, khe trên, so sánh.','Bước 3: Đặt 0 (tối hoàn toàn), quan sát lá.','Bước 4: Kết luận, liên hệ cách đặt chậu cây cảnh.'],['Cây mọc hướng về phía nào? (phía có ánh sáng)','Thiếu ánh sáng lá cây thế nào? (vàng úa, cây yếu)'])});

/* Bài 9 – mắt nhìn thấy vật khi có ánh sáng */
them({id:'m2kh_k4_mat',mon:KH,lop:[4],bai:'Bài 9',ten:'Vì sao mắt nhìn thấy vật?',
 mota:'Trong hộp kín có một quả táo. Bật/tắt đèn và mở/đóng lỗ nhìn. Mắt chỉ nhìn thấy quả táo khi có ánh sáng chiếu vào vật và ánh sáng từ vật truyền tới mắt.',
 kt:[620,300],hoatHinh:true,tham:{d:{min:0,max:1,buoc:1,mac:1,ten:'Đèn (0 tắt/1 bật)'},l:{min:0,max:1,buoc:1,mac:1,ten:'Lỗ nhìn (0 đóng/1 mở)'}},
 ve:(v,st,t,K)=>{let s='';const bx=150,by=50,bw=300,bh=200,ok=v.d&&v.l;s+=R(K,bx,by,bw,bh,{f:v.d?'#fff8e1':'#212121',m:'#4e342e',w:4});
  s+=K.tron(bx+bw/2,by+130,30,{f:v.d?'#e53935':'#311b1b',m:v.d?'#b71c1c':'#1b0000'})+que(bx+bw/2,by+100,bx+bw/2+6,by+88,v.d?'#6d4c41':'#222',3);
  s+=R(K,bx+bw/2-20,by+4,40,14,{f:'#9e9e9e',m:'#424242',r:3})+K.chu(bx+bw/2,by-8,'Bóng đèn',{c:11});if(v.d)s+=`<polygon points="${bx+bw/2-15},${by+18} ${bx+bw/2+15},${by+18} ${bx+bw/2+45},${by+100} ${bx+bw/2-45},${by+100}" fill="rgba(255,235,59,.35)"/>`;
  s+=R(K,bx+bw-3,by+110,8,30,{f:v.l?'#fff8e1':'#4e342e',m:'none'});
  /* mắt */
  const ex=540,ey=by+125;s+=E(ex,ey,30,16,'#fff','#37474f',2)+K.tron(ex-6,ey,9,{f:'#5d4037',m:'none'})+K.tron(ex-6,ey,4,{f:'#000',m:'none'});
  if(ok){for(let i=0;i<4;i++){const ph=(t*0.8+i/4)%1;s+=K.mui(bx+bw/2+32,ey,bx+bw/2+32+(ex-36-bx-bw/2-32)*Math.max(0.15,ph),ey,'#f9a825',2.5)}}
  s+=K.chu(310,285,ok?'Có ánh sáng chiếu vào quả táo và từ quả táo truyền tới mắt → nhìn thấy':!v.d?'Không có ánh sáng → không nhìn thấy quả táo':'Lỗ đóng: ánh sáng từ vật không tới được mắt → không nhìn thấy',{c:13,dam:1,m:ok?'#2e7d32':'#c62828'});return s},
 so:v=>[['Đèn',v.d?'bật':'tắt'],['Lỗ nhìn',v.l?'mở':'đóng'],['Nhìn thấy quả táo?',v.d&&v.l?'có':'không'],['Điều kiện','có ánh sáng từ vật tới mắt']],
 gv:G('Giải thích được mắt nhìn thấy vật khi có ánh sáng từ vật truyền vào mắt; nêu vai trò của ánh sáng với đời sống.',['Trong phòng tối hoàn toàn, em có nhìn thấy đồ vật không?','Đèn bật nhưng lỗ nhìn bị đóng, vì sao vẫn không thấy?','Cần những điều kiện gì để mắt nhìn thấy vật?'],['Bước 1: Tắt đèn, mở lỗ – HS nhận xét.','Bước 2: Bật đèn, đóng lỗ – nhận xét.','Bước 3: Bật đèn, mở lỗ – quan sát đường đi ánh sáng.','Bước 4: Kết luận; liên hệ đọc sách đủ ánh sáng để bảo vệ mắt.'],['Mắt nhìn thấy vật khi nào? (khi có ánh sáng từ vật truyền vào mắt)','Đọc sách nơi thiếu ánh sáng có hại gì? (mỏi mắt, hại mắt)'])});

/* Bài 10 – âm thanh do vật rung động */
them({id:'m2kh_k4_rungdong',mon:KH,lop:[4],bai:'Bài 10',ten:'Âm thanh do vật rung động phát ra',
 mota:'Rắc ít hạt gạo lên mặt trống. Kéo thanh trượt độ mạnh khi gõ rồi bấm Chạy. Mặt trống rung động làm hạt gạo nảy lên và phát ra âm thanh; gõ càng mạnh, mặt trống rung càng mạnh, hạt gạo nảy càng cao, âm thanh càng to. Đặt tay lên mặt trống, rung động dừng thì âm thanh tắt.',
 kt:[620,330],hoatHinh:true,tham:{m:{min:0,max:10,buoc:1,mac:5,ten:'Độ mạnh khi gõ'},tay:{min:0,max:1,buoc:1,mac:0,ten:'Tay đặt lên trống (0/1)'}},
 ve:(v,st,t,K)=>{const A=v.tay?0:v.m*Math.exp(-((t%2.5))*1.2);let s='';const cx=260,cy=190;
  s+=R(K,cx-120,cy,240,100,{f:'#e57373',m:'#b71c1c',w:2})+E(cx,cy+100,120,16,'#c62828','#b71c1c',2);for(let i=0;i<7;i++)s+=K.duong(cx-120+i*40,cy,cx-100+i*40,cy+100,{m:'#ffcdd2',w:1.5});
  const rung=Math.sin(t*40)*A*0.6;s+=E(cx,cy+rung*0.3,120,18,'#fff3e0','#8d6e63',2);
  for(let i=0;i<16;i++){const x=cx-90+rd(i)*180,ph=(t*3+rd(i+5))%1,h=A*9*Math.sin(Math.PI*ph);s+=E(x,cy-3-Math.max(0,h),3,1.8,'#fafafa','#9e9e9e',0.8)}
  if(!v.tay){const dt0=t%2.5;if(dt0<0.25)s+=gt(cx+90,cy-60,-30+dt0*120,que(0,0,60,0,'#6d4c41',6)+K.tron(0,0,8,{f:'#8d6e63',m:'none'}))}else s+=E(cx+40,cy-10,40,16,'#ffe0b2','#8d6e63',1.5)+K.chu(cx+40,cy-30,'tay',{c:11});
  for(let k=1;k<=3;k++){const r=k*30+((t*60)%30);s+=op(cl(A/10,0,1)*(1-r/120),P(`M${cx+140} ${cy-r*0.6} A ${r} ${r} 0 0 1 ${cx+140} ${cy+r*0.6}`,'none','#5c6bc0',2.5))}
  s+=thanh(K,450,80,140,A/10,'#5c6bc0')+K.chu(520,70,'Độ to của âm',{c:12,dam:1})+thanh(K,450,140,140,A/10,'#ef6c00')+K.chu(520,130,'Độ nảy của hạt gạo',{c:12,dam:1});
  s+=K.chu(310,318,v.tay?'Tay giữ mặt trống: không rung động → không còn âm thanh':A>0.3?'Mặt trống rung động → phát ra âm thanh':'Rung động tắt dần → âm thanh nhỏ dần',{c:13,dam:1});return s},
 so:(v,st,t)=>{const A=v.tay?0:v.m*Math.exp(-((t%2.5))*1.2);return [['Độ mạnh khi gõ',so(v.m,0)],['Mặt trống',A>0.3?'đang rung':'gần như đứng yên'],['Âm thanh',A>0.3?(v.m>=7?'to':v.m>=4?'vừa':'nhỏ'):'tắt'],['Kết luận','âm thanh do vật rung động phát ra']]},
 gv:G('Nêu được âm thanh do các vật rung động phát ra; rung động càng mạnh âm càng to.',['Vì sao hạt gạo nảy lên khi gõ trống?','Gõ mạnh và gõ nhẹ, âm thanh khác nhau thế nào?','Khi đặt tay lên mặt trống, âm thanh thay đổi ra sao?','Khi nói, bộ phận nào của cổ rung động?'],['Bước 1: Gõ độ mạnh 3, quan sát hạt gạo.','Bước 2: Tăng lên 9, so sánh độ nảy và độ to.','Bước 3: Đặt tay (1), nhận xét.','Bước 4: HS đặt tay lên cổ khi nói để cảm nhận rung động.'],['Âm thanh do đâu phát ra? (vật rung động)','Muốn trống kêu to hơn ta làm gì? (gõ mạnh hơn)'])});

/* Bài 10 – âm thanh yếu dần khi ra xa */
them({id:'m2kh_k4_amxa',mon:KH,lop:[4],bai:'Bài 10',ten:'Âm thanh nhỏ dần khi càng xa nguồn âm',
 mota:'Kéo bạn nhỏ (hoặc thanh trượt) ra xa chiếc loa đang phát nhạc. Càng xa nguồn âm, âm thanh nghe được càng nhỏ. Âm thanh lan truyền ra mọi phía và yếu dần trên đường truyền.',
 kt:[620,280],hoatHinh:true,tham:{d:{min:1,max:20,buoc:1,mac:4,ten:'Khoảng cách',dv:'m'}},
 ve:(v,st,t,K)=>{let s=R(K,0,220,620,60,{f:'#c5e1a5',m:'none'});const lx=60,px=lx+40+v.d*23;
  s+=R(K,lx-25,130,50,90,{f:'#455a64',m:'#263238',r:6})+K.tron(lx,160,14,{f:'#90a4ae',m:'#263238'})+K.tron(lx,198,9,{f:'#90a4ae',m:'#263238'});
  for(let k=0;k<8;k++){const r=((t*80+k*70)%560);s+=op(Math.max(0,1-r/560)*0.8,P(`M${lx+30} ${170-r*0.5} A ${r} ${r} 0 0 1 ${lx+30} ${170+r*0.5}`,'none','#7e57c2',2))}
  s+=nguoi(K,px,220,1.2,'#ef5350');const L=1/(v.d*v.d/4+1)*1;const db=Math.max(0,80-20*Math.log10(v.d));
  s+=K.chu(Math.min(px,540),120,'nghe: '+(v.d<=3?'rất to':v.d<=8?'to vừa':v.d<=14?'nhỏ':'rất nhỏ'),{c:13,dam:1,m:'#4527a0'});
  s+=K.duong(lx,250,px,250,{m:'#37474f',w:1})+K.chu((lx+px)/2,268,so(v.d,0)+' m',{c:12,dam:1});return s},
 diem:[{id:'n',vitri:v=>[100+v.d*23,165],keo:(v,st,x)=>{v.d=Math.round((x-100)/23)}}],
 so:v=>[['Khoảng cách',so(v.d,0)+' m'],['Mức âm (ước tính)',so(Math.max(0,80-20*Math.log10(v.d)),0)+' dB'],['Nghe được',v.d<=3?'rất to':v.d<=8?'to vừa':v.d<=14?'nhỏ':'rất nhỏ'],['Kết luận','càng xa nguồn âm, âm càng nhỏ']],
 gv:G('Nêu được âm thanh lan truyền ra mọi phía và nhỏ dần khi đi xa nguồn âm.',['Đứng gần loa và xa loa, em nghe thấy âm thanh khác nhau thế nào?','Vì sao khi gọi bạn ở xa, ta phải gọi to?','Âm thanh truyền đi theo những hướng nào?'],['Bước 1: Đặt 1 m, đọc mức âm.','Bước 2: Kéo ra 5 m, 10 m, 20 m, ghi kết quả.','Bước 3: HS nhận xét quy luật.','Bước 4: Liên hệ: loa phát thanh đặt trên cao, giữ khoảng cách với nguồn ồn.'],['Đi xa nguồn âm, âm thanh to lên hay nhỏ đi? (nhỏ đi)','Âm thanh lan truyền theo hướng nào? (ra mọi phía)'])});

/* Bài 11 – nhạc cụ từ chai nước */
them({id:'m2kh_k4_chainuoc',mon:KH,lop:[4],bai:'Bài 11',ten:'Làm nhạc cụ bằng chai nước',
 mota:'Năm chai giống nhau đựng lượng nước khác nhau. Kéo thanh trượt chọn cách tạo âm (gõ vào chai hay thổi vào miệng chai) rồi bấm từng chai (nút). Gõ: chai nhiều nước phát âm trầm hơn. Thổi: chai nhiều nước (cột không khí ngắn) phát âm cao hơn.',
 kt:[620,320],tham:{c:{min:0,max:1,buoc:1,mac:0,ten:'Cách tạo âm (0 gõ, 1 thổi)'}},trangthai:()=>({k:-1,n:0}),
 nut:[1,2,3,4,5].map(i=>({ten:'Chai '+i,lam:(v,st)=>{st.k=i-1;st.n++}})),
 ve:(v,st,t,K)=>{let s='';const lv=[0.15,0.3,0.45,0.6,0.75];
  lv.forEach((f,i)=>{const x=80+i*110,on=st.k===i;s+=P(`M${x-28} 270 L${x-28} 140 Q ${x-28} 110 ${x-10} 100 L${x-10} 70 L${x+10} 70 L${x+10} 100 Q ${x+28} 110 ${x+28} 140 L${x+28} 270 Z`,on?'rgba(255,241,118,.35)':'rgba(227,242,253,.5)','#546e7a',2);
   const h=f*170;s+=R(K,x-26,268-h,52,h,{f:['#ef9a9a','#ffcc80','#fff59d','#a5d6a7','#90caf9'][i],m:'none'});s+=K.chu(x,295,'Chai '+(i+1),{c:12,dam:1});
   const cao=v.c?i:4-i;s+=K.chu(x,312,['rất trầm','trầm','vừa','cao','rất cao'][cao],{c:11,m:'#5e35b1'})});
  if(st.k>=0){const x=80+st.k*110,cao=v.c?st.k:4-st.k;s+=v.c?K.mui(x,44,x,66,'#1e88e5',2)+K.chu(x+8,56,'thổi',{a:'start',c:11}):gt(x+40,200,-20,que(0,0,40,-10,'#6d4c41',4)+K.tron(0,0,5,{f:'#8d6e63',m:'none'}));
   const nn=3+cao*2;for(let i=0;i<nn;i++)s+=K.duong(380+i*(220/nn),8+(i%2?12:0),380+(i+1)*(220/nn),8+(i%2?0:12),{m:'#7e57c2',w:2});
   s+=K.chu(490,36,'Sóng âm: '+(cao>=3?'dày (âm cao)':cao<=1?'thưa (âm trầm)':'vừa'),{c:12,dam:1,m:'#5e35b1'})}
  s+=K.chu(20,24,v.c?'Thổi: rung động của cột không khí trong chai':'Gõ: rung động của chai và nước',{a:'start',c:13,dam:1});return s},
 so:(v,st)=>{const cao=st.k<0?-1:v.c?st.k:4-st.k;return [['Cách tạo âm',v.c?'thổi':'gõ'],['Chai vừa chơi',st.k<0?'–':'Chai '+(st.k+1)],['Độ cao của âm',cao<0?'–':['rất trầm','trầm','vừa','cao','rất cao'][cao]],['Quy luật',v.c?'nhiều nước → âm cao':'nhiều nước → âm trầm']]},
 gv:G('Làm được nhạc cụ đơn giản bằng chai nước; nhận biết âm cao, âm trầm phụ thuộc lượng nước.',['Khi gõ, chai nào phát âm trầm nhất?','Khi thổi, chai nào phát âm cao nhất?','Vì sao gõ và thổi lại cho kết quả ngược nhau?','Em có thể chơi bài hát nào với 5 chai?'],['Bước 1: Chọn gõ (0), bấm lần lượt chai 1→5, HS nghe – so sánh.','Bước 2: Chọn thổi (1), làm lại.','Bước 3: Thảo luận vật nào rung động trong từng cách.','Bước 4: Các nhóm làm bộ chai thật và biểu diễn.'],['Gõ vào chai nhiều nước, âm cao hay trầm? (trầm)','Thổi vào chai nhiều nước, âm cao hay trầm? (cao)'])});

/* Bài 11 – tiếng ồn và cách chống ồn */
them({id:'m2kh_k4_chongon',mon:KH,lop:[4],bai:'Bài 11',ten:'Tiếng ồn và cách chống ô nhiễm tiếng ồn',
 mota:'Nhà bạn nhỏ ở gần đường đông xe. Kéo thanh trượt để thêm hàng cây xanh, đóng cửa kính, treo rèm dày. Mỗi biện pháp làm giảm tiếng ồn lọt vào phòng. Tiếng ồn trên 70 dB kéo dài gây hại cho tai, gây mệt mỏi, mất tập trung.',
 kt:[620,320],hoatHinh:true,tham:{c:{min:0,max:3,buoc:1,mac:0,ten:'Số hàng cây'},k:{min:0,max:1,buoc:1,mac:0,ten:'Cửa kính đóng (0/1)'},r:{min:0,max:1,buoc:1,mac:0,ten:'Rèm dày (0/1)'}},
 ve:(v,st,t,K)=>{let s=R(K,0,250,240,70,{f:'#616161',m:'none'});for(let i=0;i<4;i++)s+=R(K,10+i*60,282,34,5,{f:'#fff',m:'none'});
  const xx=((t*120)%340)-80;s+=R(K,xx,225,70,30,{f:'#1e88e5',m:'#0d47a1',r:6})+K.tron(xx+15,257,8,{f:'#212121',m:'none'})+K.tron(xx+55,257,8,{f:'#212121',m:'none'});
  for(let i=0;i<v.c;i++)s+=cay(K,265+i*30,280,60,1,{la:3});
  s+=R(K,370,110,230,170,{f:'#fff3e0',m:'#6d4c41',w:3})+R(K,370,160,14,70,{f:v.k?'rgba(144,202,249,.7)':'#fff',m:'#1565c0'});if(v.r)s+=R(K,386,150,16,90,{f:'#8e24aa',m:'#4a148c'});
  s+=nguoi(K,500,270,1.1,'#66bb6a');const L=80-v.c*5-v.k*15-v.r*6;for(let k=0;k<6;k++){const r=((t*90+k*45)%270);s+=op((1-r/270)*cl((L-40)/50,0.1,1),P(`M${100+r} ${210-r*0.3} q 10 ${r*0.3} 0 ${r*0.6}`,'none','#e53935',2))}
  s+=K.chu(485,100,'Trong phòng: '+L+' dB',{c:14,dam:1,m:L>70?'#c62828':L>55?'#ef6c00':'#2e7d32'});s+=thanh(K,400,40,190,L/100,L>70?'#e53935':L>55?'#fb8c00':'#43a047')+K.chu(495,30,'Mức ồn',{c:12,dam:1});
  s+=K.chu(120,30,'Ngoài đường: 90 dB',{c:13,dam:1,m:'#c62828'});return s},
 so:v=>{const L=80-v.c*5-v.k*15-v.r*6;return [['Ngoài đường','90 dB'],['Trong phòng (ước tính)',L+' dB'],['Mức độ',L>70?'ồn, có hại':L>55?'hơi ồn':'yên tĩnh, dễ chịu'],['Đã giảm được',(90-L)+' dB']]},
 gv:G('Nêu được tác hại của tiếng ồn và một số biện pháp chống ô nhiễm tiếng ồn.',['Tiếng ồn ảnh hưởng thế nào đến sức khoẻ và học tập?','Biện pháp nào giảm tiếng ồn nhiều nhất?','Ở trường, có những nguồn tiếng ồn nào? Em làm gì để giảm?'],['Bước 1: Đặt mọi biện pháp = 0, đọc mức ồn trong phòng.','Bước 2: Thêm từng biện pháp, ghi mức giảm.','Bước 3: Kết hợp tất cả, so sánh.','Bước 4: Liên hệ: không mở loa to, nói nhỏ nơi công cộng.'],['Trồng cây xanh có giúp giảm tiếng ồn không? (có)','Kể 2 cách chống tiếng ồn. (đóng cửa kính, treo rèm…)'])});

/* Bài 12 – đo nhiệt độ bằng nhiệt kế */
const NK=[['Nước đá đang tan',0],['Nước máy',27],['Cơ thể người khoẻ mạnh',37],['Nước ấm pha sữa',40],['Nước nóng',70],['Nước sôi',100]];
them({id:'m2kh_k4_nhietke',mon:KH,lop:[4],bai:'Bài 12',ten:'Đo nhiệt độ bằng nhiệt kế',
 mota:'Chọn vật cần đo. Cột chất lỏng trong nhiệt kế dâng lên khi nóng, hạ xuống khi lạnh; đọc vạch ngang với đỉnh cột. Vật nóng hơn có nhiệt độ cao hơn. Nhiệt độ cơ thể người khoẻ mạnh khoảng 37 °C.',
 kt:[620,340],tham:{k:{min:1,max:6,buoc:1,mac:3,ten:'Vật đo (1–6)'}},
 ve:(v,st0,t,K)=>{const o=NK[v.k-1],st={T:o[1]};let s='';const tx=380,y0=40,y1=290,yy=c=>y1-(c+10)/120*(y1-y0);
  s+=R(K,tx-10,y0-10,20,y1-y0+20,{f:'#fff',m:'#546e7a',r:10})+K.tron(tx,y1+20,16,{f:'#e53935',m:'#b71c1c'})+R(K,tx-4,yy(st.T),8,y1+10-yy(st.T),{f:'#e53935',m:'none'});
  for(let c=-10;c<=110;c+=2){const y=yy(c),l=c%10===0;s+=K.duong(tx+10,y,tx+(l?24:16),y,{w:l?1.4:0.8});if(l)s+=K.chu(tx+28,y+4,c+' °C',{a:'start',c:11})}
  s+=K.duong(tx-30,yy(st.T),tx-6,yy(st.T),{m:'#1565c0',w:1.5})+K.chu(tx-34,yy(st.T)+4,so(st.T,0)+' °C',{a:'end',c:14,dam:1,m:'#1565c0'});
  if(v.k===3){s+=nguoi(K,145,300,2.2,'#4db6ac')+que(105,200,170,215,'#90a4ae',3)+K.chu(100,195,'đặt nhiệt kế ở nách',{a:'end',c:11})}else s+=R(K,60,150,170,140,{f:'rgba(227,242,253,.5)',m:'#78909c',w:2})+R(K,62,180,166,108,{f:mix('#bbdefb','#ef9a9a',o[1]/100),m:'none'});if(o[1]===0)for(let i=0;i<4;i++)s+=R(K,80+i*36,186,28,24,{f:'#e1f5fe',m:'#4fc3f7',r:3});
  if(o[1]>=70)for(let i=0;i<6;i++){const ph=(t*0.6+i/6)%1;s+=op(1-ph,P(`M${80+i*25} ${170-ph*50} q 6 -8 0 -16 q -6 -8 0 -16`,'none','#b0bec5',2))}
  s+=K.chu(145,140,o[0],{c:14,dam:1});return s},
 so:(v)=>[['Vật đo',NK[v.k-1][0]],['Nhiệt kế chỉ',so(NK[v.k-1][1],0)+' °C'],['So với cơ thể (37 °C)',NK[v.k-1][1]>37?'nóng hơn':NK[v.k-1][1]<37?'lạnh hơn':'bằng'],['Cách đọc','mắt nhìn ngang đỉnh cột']],
 gv:G('Sử dụng được nhiệt kế để đo nhiệt độ; so sánh vật nóng hơn, lạnh hơn.',['Khi đặt nhiệt kế vào nước nóng, cột chất lỏng thay đổi thế nào?','Đọc nhiệt độ ở vạch nào?','Nhiệt độ cơ thể người khoẻ mạnh là bao nhiêu?','Nhiệt độ nước đá đang tan là bao nhiêu?'],['Bước 1: GV hướng dẫn cách đọc nhiệt kế.','Bước 2: HS lần lượt đo 6 vật, ghi kết quả.','Bước 3: Sắp xếp các vật từ lạnh đến nóng.','Bước 4: Lưu ý an toàn khi làm thí nghiệm với nước nóng.'],['Cơ thể người khoẻ mạnh khoảng bao nhiêu độ? (37 °C)','Vật có nhiệt độ cao hơn thì nóng hơn hay lạnh hơn? (nóng hơn)'])});

/* Bài 13 – cốc giữ nhiệt: đồ thị nguội dần */
const COC=[['Cốc nhôm',0.06,'#90a4ae'],['Cốc sứ',0.04,'#eceff1'],['Cốc nhựa',0.03,'#ffcc80'],['Cốc xốp có nắp',0.01,'#fff']];
them({id:'m2kh_k4_giunhiet',mon:KH,lop:[4],bai:'Bài 13',ten:'Cốc nào giữ nước nóng lâu hơn?',
 mota:'Rót nước nóng 80 °C vào 4 cốc làm bằng vật liệu khác nhau rồi bấm Chạy, theo dõi đồ thị nhiệt độ theo thời gian (phòng 25 °C). Cốc kim loại dẫn nhiệt tốt nên nước nguội nhanh; cốc xốp dẫn nhiệt kém nên giữ nóng lâu. Ứng dụng: bình giữ nhiệt, hộp xốp, cán xoong bằng gỗ, nhựa.',
 kt:[620,340],hoatHinh:true,trangthai:()=>({p:0}),buoc:(v,st,dt)=>{st.p=Math.min(60,st.p+dt*8)},
 ve:(v,st,t,K)=>{const ax=K.truc({x0:0,x1:60,y0:20,y1:90,X:60,Y:30,W:400,H:250,bx:10,by:10,tx:'phút',ty:'°C'});let s=ax.s;
  COC.forEach(([ten,k,m],i)=>{const c=['#e53935','#8e24aa','#fb8c00','#1e88e5'][i];s+=K.ham(x=>x<=st.p?25+55*Math.exp(-k*x):NaN,ax,{m:c,w:2.5});const T=25+55*Math.exp(-k*st.p);s+=K.tron(ax.px(st.p),ax.py(T),4,{f:c,m:'#fff',w:1});
   s+=R(K,480,40+i*60,24,30,{f:m,m:'#546e7a',w:1.5})+K.chu(512,52+i*60,ten,{a:'start',c:12,dam:1,m:c})+K.chu(512,68+i*60,so(T,0)+' °C',{a:'start',c:12})});
  s+=K.duong(ax.px(0),ax.py(25),ax.px(60),ax.py(25),{m:'#9e9e9e',w:1,d:1})+K.chu(ax.px(58),ax.py(25)-5,'phòng 25 °C',{a:'end',c:10,m:'#757575'});return s},
 so:(v,st)=>COC.map(([ten,k])=>[ten+' sau '+so(st.p,0)+' phút',so(25+55*Math.exp(-k*st.p),0)+' °C']),
 gv:G('Vận dụng hiểu biết về vật dẫn nhiệt tốt, dẫn nhiệt kém để giải thích việc giữ nóng, giữ lạnh.',['Sau 20 phút, nước trong cốc nào nguội nhất? Vì sao?','Vì sao bình giữ nhiệt giữ nước nóng được lâu?','Muốn cầm cốc nước nóng không bị bỏng nên chọn cốc làm bằng gì?'],['Bước 1: HS dự đoán cốc nào giữ nóng lâu nhất.','Bước 2: Chạy, đọc nhiệt độ sau 10, 30, 60 phút.','Bước 3: Sắp xếp các vật liệu theo khả năng dẫn nhiệt.','Bước 4: Liên hệ: áo len, chăn bông, hộp xốp đựng kem.'],['Kim loại dẫn nhiệt tốt hay kém? (tốt)','Xốp dẫn nhiệt tốt hay kém? (kém – giữ nhiệt lâu)'])});

/* Bài 15 – thực vật cần gì để sống: thí nghiệm 2 chậu */
them({id:'m2kh_k4_caycangi',mon:KH,lop:[4],bai:'Bài 15',ten:'Thí nghiệm: thực vật cần gì để sống?',
 mota:'Chậu A được đủ ánh sáng, nước, không khí, chất khoáng. Kéo các thanh trượt để bớt một yếu tố ở chậu B rồi bấm Chạy theo dõi 20 ngày. Thiếu nước, ánh sáng, không khí hay chất khoáng, cây B đều yếu dần, kém phát triển. Kết luận: thực vật cần đủ ánh sáng, nước, không khí, chất khoáng và nhiệt độ thích hợp.',
 kt:[620,340],hoatHinh:true,tham:{as:{min:0,max:1,buoc:1,mac:0,ten:'B có ánh sáng'},nu:{min:0,max:1,buoc:1,mac:1,ten:'B được tưới nước'},kk:{min:0,max:1,buoc:1,mac:1,ten:'B có không khí'},ck:{min:0,max:1,buoc:1,mac:1,ten:'B có chất khoáng'}},
 trangthai:()=>({ng:0}),khiDoi:(v,st)=>{st.ng=0},buoc:(v,st,dt)=>{st.ng=Math.min(20,st.ng+dt*6)},
 ve:(v,st,t,K)=>{let s=R(K,0,0,620,340,{f:'#f1f8e9',m:'none'});const d=st.ng;
  const hB=()=>{let h=1;if(!v.nu)h-=d/8;if(!v.as)h-=d/16;if(!v.kk)h-=d/12;if(!v.ck)h-=d/30;return cl(h,0.05,1)};
  const caoA=50+d*5,caoB=50+d*5*(v.ck?1:0.55)*(v.as?1:0.8)*(v.nu?1:0.3)*(v.kk?1:0.5);
  [[160,'Chậu A (đủ điều kiện)',1,caoA,1],[460,'Chậu B',hB(),caoB,0]].forEach(([x,ten,h,cao,A])=>{
   const toi=!A&&!v.as;if(toi)s+=R(K,x-110,70,220,240,{f:'#3e2723',m:'#212121',r:8});
   if(!A&&!v.kk)s+=P(`M${x-60} 270 Q ${x-70} 80 ${x} 70 Q ${x+70} 80 ${x+60} 270`,'rgba(227,242,253,.45)','#78909c',2)+K.chu(x+70,110,'bọc kín',{a:'start',c:11,m:toi?'#fff':'#37474f'});
   s+=chau(K,x,270,70);if(!A&&!v.ck)s+=R(K,x-33,268,66,6,{f:'#bdbdbd',m:'none'})+K.chu(x,300,'sỏi rửa sạch',{c:10,m:'#fff'});
   s+=cay(K,x,268,Math.min(cao,170),h,{la:4,hoa:h>0.9&&d>15?'#ec407a':null});
   if(A||v.nu){if(st.ng>0&&(t%3)<0.6)for(let i=0;i<5;i++)s+=E(x-40+i*6,200+((t%3)*120)+i*3,1.6,3,'#29b6f6')}
   s+=K.chu(x,30,ten,{c:14,dam:1,m:'#33691e'})+K.chu(x,330,h>0.8?'xanh tốt':h>0.45?'kém phát triển':'héo úa',{c:13,dam:1,m:h>0.8?'#2e7d32':h>0.45?'#ef6c00':'#c62828'})});
  if(v.as||true)s+=mtroi(K,310,40,16);s+=K.chu(310,330,'Ngày '+so(d,0),{c:13,dam:1});return s},
 so:(v,st)=>{const thieu=[!v.as&&'ánh sáng',!v.nu&&'nước',!v.kk&&'không khí',!v.ck&&'chất khoáng'].filter(Boolean);return [['Số ngày',so(st.ng,0)],['Chậu B thiếu',thieu.length?thieu.join(', '):'không thiếu gì'],['Chậu A','xanh tốt, lớn nhanh'],['Kết luận','cây cần đủ các yếu tố để sống']]},
 gv:G('Nêu được thực vật cần ánh sáng, nước, không khí, chất khoáng và nhiệt độ thích hợp để sống và phát triển; biết cách làm thí nghiệm đối chứng.',['Vì sao phải có chậu A đủ điều kiện để so sánh?','Thiếu yếu tố nào thì cây héo nhanh nhất?','Cây trong chậu để trong tối có màu lá thế nào?','Ở nhà, em chăm sóc cây thế nào để cây tốt?'],['Bước 1: Giới thiệu thí nghiệm đối chứng: chỉ thay đổi một yếu tố ở chậu B.','Bước 2: Lần lượt bỏ ánh sáng, nước, không khí, chất khoáng; chạy 20 ngày mỗi lần.','Bước 3: Các nhóm ghi kết quả vào bảng.','Bước 4: Kết luận các yếu tố cần cho sự sống của thực vật.'],['Thực vật cần những yếu tố nào để sống? (ánh sáng, nước, không khí, chất khoáng, nhiệt độ thích hợp)','Không tưới nước, cây sẽ thế nào? (héo, chết)'])});

/* Bài 15 – sơ đồ trao đổi chất ở thực vật */
const hinhCay=(K)=>{let s=R(K,0,0,640,420,{f:'#f1f8e9',m:'none'})+R(K,0,300,640,120,{f:'#d7ccc8',m:'none'});s+=mtroi(K,600,120,18);
 s+=P('M320 300 Q 318 220 322 120','none','#6d4c41',9);for(let k=0;k<4;k++){const y=150+k*35;s+=P(`M321 ${y} q -45 -20 -70 6 q 35 18 70 -6`,'#66bb6a','#2e7d32',1.4)+P(`M321 ${y+12} q 45 -20 70 6 q -35 18 -70 -6`,'#66bb6a','#2e7d32',1.4)}
 s+=K.tron(322,110,22,{f:'#66bb6a',m:'#2e7d32'});[[-40,60],[-15,80],[10,85],[35,65],[-30,40],[25,45]].forEach(([dx,dy])=>s+=P(`M320 300 q ${dx/2} ${dy/2} ${dx} ${dy}`,'none','#8d6e63',2));
 s+=K.mui(150,175,240,175,'#1565c0',2.5)+K.mui(400,175,490,175,'#c62828',2.5)+K.mui(150,360,270,345,'#1565c0',2.5)+K.mui(150,250,240,240,'#1565c0',2.5)+K.mui(400,240,490,250,'#c62828',2.5);
 s+=K.chu(195,130,'LẤY VÀO',{c:13,dam:1,m:'#1565c0'})+K.chu(445,130,'THẢI RA',{c:13,dam:1,m:'#c62828'});return s};
them(ganNhan({id:'m2kh_k4_traodoitv',mon:KH,lop:[4],bai:'Bài 15',ten:'Sơ đồ trao đổi khí, nước, chất khoáng của thực vật',
 mota:'Kéo các thẻ vào đúng ô trên sơ đồ rồi bấm Kiểm tra. Thực vật lấy từ môi trường khí các-bô-níc, nước, chất khoáng; thải ra môi trường khí ô-xi, hơi nước (và khí các-bô-níc khi hô hấp).',
 kt:[640,420],khay:{x:8,y:8,w:624},hinh:hinhCay,cw:150,
 nhan:[['Khí các-bô-níc',85,190],['Khí ô-xi',560,190],['Nước',85,265],['Hơi nước',560,255],['Chất khoáng',85,358]],nhieu:['Thức ăn'],
 gv:G('Vẽ/điền được sơ đồ đơn giản về sự trao đổi khí, nước, chất khoáng của thực vật với môi trường.',['Cây lấy những gì từ không khí? Từ đất?','Cây thải ra môi trường những gì?','Vì sao trồng nhiều cây xanh thì không khí trong lành hơn?','Thẻ "Thức ăn" có đặt vào sơ đồ của cây không? Vì sao?'],['Bước 1: HS quan sát hình, nêu bộ phận lấy vào/thải ra.','Bước 2: Nhóm đôi kéo thẻ vào sơ đồ.','Bước 3: Kiểm tra, giải thích thẻ sai.','Bước 4: HS tự vẽ lại sơ đồ vào vở.'],['Cây lấy khí gì và thải khí gì khi có ánh sáng? (lấy khí các-bô-níc, thải khí ô-xi)','Cây lấy nước và chất khoáng từ đâu? (từ đất, qua rễ)'])}));

/* Bài 16 – sơ đồ trao đổi chất ở động vật */
const hinhTho=(K)=>{let s=R(K,0,0,640,420,{f:'#fff8e1',m:'none'})+R(K,0,330,640,90,{f:'#c5e1a5',m:'none'});const x=320,y=250;
 s+=E(x,y,80,52,'#eeeeee','#757575',2)+K.tron(x+78,y-40,32,{f:'#eeeeee',m:'#757575',w:2})+E(x+70,y-100,9,34,'#eeeeee','#757575',2)+E(x+92,y-96,9,34,'#eeeeee','#757575',2)+K.tron(x+90,y-46,4,{f:'#c2185b',m:'none'})+K.tron(x+108,y-34,3,{f:'#f48fb1',m:'none'});
 s+=E(x-60,y+42,18,10,'#e0e0e0','#757575',1.5)+E(x+40,y+46,18,10,'#e0e0e0','#757575',1.5)+K.tron(x-82,y-10,12,{f:'#fff',m:'#757575'});
 s+=K.mui(150,175,280,205,'#1565c0',2.5)+K.mui(150,255,240,250,'#1565c0',2.5)+K.mui(150,330,240,290,'#1565c0',2.5)+K.mui(420,210,490,190,'#c62828',2.5)+K.mui(400,280,490,275,'#c62828',2.5)+K.mui(260,300,330,365,'#c62828',2.5);
 s+=K.chu(150,140,'LẤY VÀO',{c:13,dam:1,m:'#1565c0'})+K.chu(560,140,'THẢI RA',{c:13,dam:1,m:'#c62828'});return s};
them(ganNhan({id:'m2kh_k4_traodoidv',mon:KH,lop:[4],bai:'Bài 16',ten:'Sơ đồ trao đổi khí, nước, thức ăn của động vật',
 mota:'Kéo các thẻ vào đúng ô trên sơ đồ con thỏ rồi bấm Kiểm tra. Động vật lấy từ môi trường thức ăn, nước, khí ô-xi; thải ra khí các-bô-níc, phân, nước tiểu.',
 kt:[640,420],khay:{x:8,y:8,w:624},hinh:hinhTho,cw:150,
 nhan:[['Khí ô-xi',85,175],['Nước',85,255],['Thức ăn',85,330],['Khí các-bô-níc',560,190],['Nước tiểu',560,275],['Phân',420,365]],nhieu:['Chất khoáng'],
 gv:G('Vẽ/điền được sơ đồ đơn giản về sự trao đổi khí, nước, thức ăn của động vật với môi trường; nêu được động vật cần thức ăn, nước, không khí, ánh sáng để sống.',['Động vật lấy những gì từ môi trường?','Động vật thải ra môi trường những gì?','So sánh với sơ đồ của thực vật: giống và khác nhau ở đâu?','Vì sao nuôi gà phải cho ăn, uống đủ và chuồng thoáng khí?'],['Bước 1: HS quan sát hình, nhắc lại yếu tố cần cho sự sống của động vật.','Bước 2: Kéo thẻ vào sơ đồ.','Bước 3: Kiểm tra, sửa sai; giải thích thẻ "Chất khoáng" (thừa).','Bước 4: So sánh với sơ đồ thực vật (Bài 15).'],['Động vật hít vào khí gì, thải ra khí gì? (hít khí ô-xi, thải khí các-bô-níc)','Kể 3 thứ động vật lấy vào. (thức ăn, nước, khí ô-xi)'])}));

them(phanLoai({id:'m2kh_k4_chamsoc',mon:KH,lop:[4],bai:'Bài 17',ten:'Chăm sóc cây trồng, vật nuôi đúng cách',
 mota:'Kéo từng thẻ vào cột "Nên làm" hoặc "Không nên làm" rồi bấm Kiểm tra. Cây trồng cần tưới nước, bón phân, đủ ánh sáng; vật nuôi cần thức ăn, nước uống sạch, chuồng trại sạch sẽ, thoáng mát, giữ ấm khi trời rét.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Tưới nước đều cho cây',0],['Bón phân vừa đủ',0],['Che chắn chuồng khi trời rét',0],['Cho vật nuôi uống nước sạch',0],['Dọn chuồng thường xuyên',0],['Tưới thật nhiều nước mỗi ngày',1],['Để cây trong phòng tối',1],['Cho vật nuôi ăn thức ăn ôi thiu',1],['Nhốt vật nuôi chật chội',1],['Phun thuốc trừ sâu bừa bãi',1]],
 gv:G('Vận dụng hiểu biết về nhu cầu sống của thực vật, động vật để chăm sóc cây trồng, vật nuôi đúng cách.',['Vì sao không nên tưới quá nhiều nước cho cây?','Mùa đông, cần làm gì để giữ ấm cho vật nuôi?','Em đã chăm sóc cây/con vật nào ở nhà?'],['Bước 1: HS đọc thẻ, thảo luận.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra và giải thích dựa vào nhu cầu sống.','Bước 4: Lập kế hoạch chăm sóc một cây hoặc vật nuôi ở nhà.'],['Vật nuôi cần gì để sống? (thức ăn, nước, không khí, ánh sáng)','Trời rét cần làm gì cho cây non? (che phủ, giữ ấm)'])}));

/* Bài 19 – bộ phận của nấm mũ */
const hinhNam=(K)=>{let s=R(K,0,0,640,360,{f:'#efebe9',m:'none'})+R(K,0,300,640,60,{f:'#a1887f',m:'none'});const x=330;
 s+=P(`M${x-18} 300 Q ${x-26} 240 ${x-14} 170 L ${x+14} 170 Q ${x+26} 240 ${x+18} 300 Z`,'#fff8e1','#8d6e63',2);
 s+=E(x,300,34,14,'#fbe9e7','#8d6e63',2)+P(`M${x-110} 170 Q ${x-100} 70 ${x} 64 Q ${x+100} 70 ${x+110} 170 Z`,'#a1887f','#5d4037',2);
 for(let i=0;i<8;i++)s+=K.duong(x-100+i*28,170,x-60+i*15,178,{m:'#d7ccc8',w:1.2});[[-50,110],[10,95],[55,125],[-15,135]].forEach(([dx,dy])=>s+=K.tron(x+dx,dy,7,{f:'#d7ccc8',m:'none'}));return s};
them(ganNhan({id:'m2kh_k4_bophannam',mon:KH,lop:[4],bai:'Bài 19',ten:'Các bộ phận của nấm mũ',
 mota:'Kéo tên bộ phận vào đúng ô chỉ trên hình nấm mũ rồi bấm Kiểm tra. Nấm mũ thường có mũ nấm, thân nấm và chân nấm. Nấm không có màu xanh như cây, không tự làm ra thức ăn.',
 kt:[640,360],khay:{x:8,y:8,w:624},hinh:hinhNam,
 nhan:[['Mũ nấm',120,110,250,115],['Thân nấm',530,230,345,230],['Chân nấm',120,300,300,300]],nhieu:['Rễ cây','Lá cây'],
 gv:G('Chỉ và nói được tên các bộ phận của nấm mũ; nêu được nấm có hình dạng, màu sắc, kích thước khác nhau.',['Nấm mũ gồm những bộ phận nào?','Nấm có rễ, lá như cây không?','Kể tên một số loại nấm em biết. Loại nào không có hình dạng như nấm mũ?'],['Bước 1: HS quan sát hình nấm, mô tả.','Bước 2: Kéo tên bộ phận vào ô.','Bước 3: Kiểm tra; giải thích vì sao "Rễ cây", "Lá cây" không dùng.','Bước 4: Quan sát nấm thật (nấm rơm, nấm hương) nếu có.'],['Phần trên cùng của nấm mũ gọi là gì? (mũ nấm)','Nấm có lá xanh không? (không)'])}));

/* Bài 20 – nấm men làm nở bột */
them({id:'m2kh_k4_nammen',mon:KH,lop:[4],bai:'Bài 20',ten:'Nấm men làm bột nở',
 mota:'Trộn bột mì với nấm men, một ít đường và nước ở nhiệt độ khác nhau. Kéo thanh trượt nhiệt độ rồi bấm Chạy. Nấm men hoạt động mạnh nhất ở khoảng 30–40 °C, sinh ra khí làm khối bột nở to, xốp; nước quá lạnh bột nở rất chậm, nước quá nóng (trên 60 °C) làm chết nấm men nên bột không nở.',
 kt:[620,330],hoatHinh:true,tham:{T:{min:5,max:80,buoc:5,mac:35,ten:'Nhiệt độ nước',dv:'°C'},men:{min:0,max:1,buoc:1,mac:1,ten:'Có nấm men (0/1)'}},
 trangthai:()=>({h:0,p:0}),khiDoi:(v,st)=>{st.h=0;st.p=0},
 buoc:(v,st,dt)=>{const T=v.T,r=!v.men||T>=60?0:Math.exp(-Math.pow((T-35)/12,2));st.p=Math.min(60,st.p+dt*20);st.h=Math.min(1.5,st.h+dt*20*r/40)},
 ve:(v,st,t,K)=>{let s=R(K,0,290,620,40,{f:'#efebe9',m:'none'});const cx=200,V=1+st.h;
  s+=P(`M${cx-110} 160 L${cx+110} 160 L${cx+90} 290 L${cx-90} 290 Z`,'#e3f2fd','#546e7a',2);
  const r=60*Math.sqrt(V);s+=E(cx,268-r*0.55,100*Math.min(1,0.75+0.15*V),r*0.65,'#fff3e0','#d7a86e',2);
  for(let i=0;i<Math.round(st.h*20);i++)s+=K.tron(cx-60+rd(i)*120,268-r*0.55-r*0.4+rd(i+4)*r*0.8,1.5+rd(i+2)*2,{f:'#fff',m:'#e0c097',w:0.8});
  s+=K.chu(cx,140,'Khối bột sau '+so(st.p,0)+' phút',{c:14,dam:1});
  s+=R(K,380,50,220,220,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(490,74,'Độ nở của bột',{c:13,dam:1});const ax=K.truc({x0:5,x1:80,y0:0,y1:1.1,X:405,Y:90,W:180,H:140,bx:25,by:0.5,tx:'°C',ty:' ',anSo:0});s+=ax.s;
  s+=K.ham(T=>T>=60?0:Math.exp(-Math.pow((T-35)/12,2)),ax,{m:'#ef6c00',w:2});s+=K.tron(ax.px(v.T),ax.py(!v.men||v.T>=60?0:Math.exp(-Math.pow((v.T-35)/12,2))),5,{f:'#c62828',m:'#fff'});
  s+=K.chu(310,320,!v.men?'Không có nấm men: bột không nở':v.T>=60?'Nước quá nóng: nấm men chết, bột không nở':v.T<20?'Nước lạnh: nấm men hoạt động yếu, bột nở chậm':'Nấm men sinh khí làm bột nở xốp',{c:13,dam:1,m:'#5d4037'});return s},
 so:(v,st)=>[['Nhiệt độ nước',so(v.T,0)+' °C'],['Thời gian ủ',so(st.p,0)+' phút'],['Thể tích bột',so((1+st.h)*100,0)+'% ban đầu'],['Nấm men',!v.men?'không có':v.T>=60?'bị chết':'đang hoạt động']],
 gv:G('Nêu được ích lợi của nấm men trong chế biến thực phẩm (làm bánh mì, bánh bao…) qua thí nghiệm ủ bột.',['Vì sao bột có nấm men lại nở to?','Nước ở nhiệt độ nào làm bột nở tốt nhất?','Vì sao không dùng nước sôi để nhào bột với nấm men?','Kể tên món ăn có dùng nấm men.'],['Bước 1: Chạy với 35 °C, có nấm men – quan sát.','Bước 2: Bỏ nấm men (0) – so sánh.','Bước 3: Thử 10 °C và 70 °C, đọc đồ thị.','Bước 4: Liên hệ cách làm bánh mì, bánh bao ở gia đình.'],['Bánh mì xốp nhờ loại nấm nào? (nấm men)','Nước quá nóng ảnh hưởng thế nào tới nấm men? (làm chết nấm men)'])});

/* Bài 21 – nấm mốc làm hỏng thực phẩm */
const BQ=[['Để ngoài, nơi ấm và ẩm',1],['Để ngoài, nơi khô thoáng',0.45],['Cất trong tủ lạnh',0.12],['Sấy khô, đóng gói kín',0.005]];
them({id:'m2kh_k4_mocthucpham',mon:KH,lop:[4],bai:'Bài 21',ten:'Nấm mốc làm hỏng thực phẩm',
 mota:'Chọn cách bảo quản lát bánh mì rồi kéo thanh trượt số ngày. Ở nơi ấm và ẩm, nấm mốc mọc nhanh, lan rộng làm bánh hỏng; để khô, lạnh hoặc sấy khô đóng gói kín thì nấm mốc phát triển rất chậm. Thực phẩm đã bị mốc thì phải bỏ, không được ăn.',
 kt:[620,320],tham:{c:{min:1,max:4,buoc:1,mac:1,ten:'Cách bảo quản (1–4)'},d:{min:0,max:14,buoc:1,mac:5,ten:'Số ngày',dv:'ngày'}},
 ve:(v,st,t,K)=>{const o=BQ[v.c-1],m=cl(o[1]*Math.max(0,v.d-1)/6,0,1);let s='';const cx=200,cy=170;
  s+=P(`M${cx-110} ${cy+90} L${cx-110} ${cy-40} Q ${cx-110} ${cy-110} ${cx-40} ${cy-110} Q ${cx} ${cy-140} ${cx+40} ${cy-110} Q ${cx+110} ${cy-110} ${cx+110} ${cy-40} L${cx+110} ${cy+90} Z`,'#ffe0b2','#bf8040',6);
  for(let i=0;i<30;i++)s+=E(cx-90+rd(i)*180,cy-80+rd(i+3)*160,2,1.2,'#f5cba7');
  const n=Math.round(m*40);for(let i=0;i<n;i++){const x=cx-90+rd(i*5+1)*180,y=cy-80+rd(i*5+2)*160,r=4+m*14*rd(i*5+3);s+=K.tron(x,y,r,{f:i%3?'#558b2f':'#455a64',m:'none'})+K.tron(x,y,r*0.5,{f:'#e8f5e9',m:'none'})}
  s+=K.chu(cx,300,o[0],{c:14,dam:1});
  s+=R(K,390,40,210,230,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(495,62,'Mức mốc sau '+v.d+' ngày',{c:13,dam:1});
  BQ.forEach((q,i)=>{const mm=cl(q[1]*Math.max(0,v.d-1)/6,0,1);s+=K.chu(400,92+i*44,q[0],{a:'start',c:11,dam:i===v.c-1?1:0,m:i===v.c-1?'#c62828':'#37474f'})+thanh(K,400,98+i*44,190,mm,mm>0.5?'#558b2f':'#9ccc65')});return s},
 so:v=>{const m=cl(BQ[v.c-1][1]*Math.max(0,v.d-1)/6,0,1);return [['Cách bảo quản',BQ[v.c-1][0]],['Số ngày',String(v.d)],['Mức mốc',so(m*100,0)+'%'],['Ăn được không?',m>0.02?'KHÔNG – đã mốc, phải bỏ':'chưa thấy mốc']]},
 gv:G('Nêu được nấm mốc gây hỏng thực phẩm; vận dụng cách bảo quản thực phẩm để hạn chế nấm mốc.',['Nấm mốc phát triển mạnh ở nơi như thế nào?','Vì sao bảo quản bánh trong tủ lạnh lâu bị mốc hơn?','Thực phẩm bị mốc một chỗ nhỏ có nên cắt bỏ chỗ đó rồi ăn không?','Ở nhà em bảo quản thực phẩm bằng những cách nào?'],['Bước 1: Chọn cách 1, tăng số ngày, quan sát.','Bước 2: So sánh 4 cách ở cùng ngày thứ 7.','Bước 3: HS rút ra điều kiện để nấm mốc phát triển.','Bước 4: Liên hệ cách bảo quản thực phẩm ở gia đình.'],['Nấm mốc thích môi trường thế nào? (ấm, ẩm)','Thực phẩm bị mốc có được ăn không? (không, phải bỏ)'])});

them(phanLoai({id:'m2kh_k4_nhomchat',mon:KH,lop:[4],bai:'Bài 23',ten:'Xếp thực phẩm vào bốn nhóm chất dinh dưỡng',
 mota:'Kéo mỗi thực phẩm vào nhóm chất dinh dưỡng mà nó chứa nhiều nhất rồi bấm Kiểm tra. Bốn nhóm: chất bột đường; chất đạm; chất béo; vi-ta-min và chất khoáng. Cần ăn phối hợp nhiều loại thức ăn để có đủ các chất.',
 nhom:[['Chất bột đường','#fff8e1'],['Chất đạm','#fce4ec'],['Chất béo','#fffde7'],['Vi-ta-min, chất khoáng','#e8f5e9']],
 the:[['Gạo',0],['Bánh mì',0],['Khoai lang',0],['Thịt lợn nạc',1],['Cá',1],['Trứng',1],['Đậu phụ',1],['Dầu ăn',2],['Mỡ lợn',2],['Lạc (đậu phộng)',2],['Rau cải',3],['Cam',3]],
 gv:G('Kể được tên bốn nhóm chất dinh dưỡng và nhận ra thực phẩm chứa nhiều chất nào; nêu được vai trò của các nhóm chất.',['Chất bột đường có vai trò gì với cơ thể?','Vì sao trẻ em cần ăn đủ chất đạm?','Rau, quả chín cung cấp những chất gì?','Bữa ăn hôm qua của em có đủ 4 nhóm chất không?'],['Bước 1: Nhắc tên 4 nhóm chất.','Bước 2: Nhóm 4 HS kéo 12 thẻ thực phẩm.','Bước 3: Kiểm tra; thảo luận thẻ dễ nhầm (lạc, đậu phụ).','Bước 4: HS kể bữa ăn của mình và xếp vào nhóm.'],['Cá, trứng thuộc nhóm chất nào? (chất đạm)','Dầu ăn thuộc nhóm nào? (chất béo)'])}));

/* Bài 24 – khẩu phần cân bằng theo tháp dinh dưỡng */
const TANG=[['Ngũ cốc, khoai củ','g',4,6,'#ffcc80'],['Rau','r',3,5,'#81c784'],['Quả chín','q',2,4,'#ffb74d'],['Thịt, cá, trứng, đậu','d',2,3,'#ef9a9a'],['Sữa và chế phẩm','s',1,2,'#b3e5fc'],['Dầu mỡ, đường, muối','b',0,1,'#fff59d']];
them({id:'m2kh_k4_thapdd',mon:KH,lop:[4],bai:'Bài 24',ten:'Xây khẩu phần ăn cân bằng theo tháp dinh dưỡng',
 mota:'Kéo các thanh trượt để chọn số phần ăn trong ngày cho từng nhóm thực phẩm. Tháp bên phải tô xanh khi nhóm đó vừa đủ, cam khi thiếu, đỏ khi thừa. Ăn uống cân bằng: ăn nhiều ngũ cốc, đủ rau và quả, vừa phải chất đạm, ít dầu mỡ, đường và hạn chế muối; uống đủ nước. (Số phần chỉ là gợi ý minh hoạ.)',
 kt:[620,360],tham:{g:{min:0,max:8,buoc:1,mac:7,ten:'Ngũ cốc, khoai',dv:'phần'},r:{min:0,max:6,buoc:1,mac:1,ten:'Rau',dv:'phần'},q:{min:0,max:5,buoc:1,mac:1,ten:'Quả chín',dv:'phần'},d:{min:0,max:5,buoc:1,mac:4,ten:'Thịt, cá, trứng, đậu',dv:'phần'},s:{min:0,max:3,buoc:1,mac:1,ten:'Sữa',dv:'phần'},b:{min:0,max:3,buoc:1,mac:2,ten:'Dầu mỡ, đường, muối',dv:'phần'}},
 ve:(v,st,t,K)=>{let s='';const cx=420,top=30,bot=330;
  const lv=[...TANG].reverse();const n=lv.length,hh=(bot-top)/n;
  lv.forEach((q,i)=>{const y0=top+i*hh,y1=y0+hh,w0=30+i/n*360,w1=30+(i+1)/n*360,x=v[q[1]];const ok=x>=q[2]&&x<=q[3],mau=ok?'#a5d6a7':x<q[2]?'#ffe0b2':'#ef9a9a';
   s+=P(`M${cx-w0/2} ${y0} L${cx+w0/2} ${y0} L${cx+w1/2} ${y1} L${cx-w1/2} ${y1} Z`,mau,'#fff',2)+K.chu(cx,y0+hh/2,q[0],{c:i<1?10:12,dam:1})+K.chu(cx,y0+hh/2+14,x+' phần ('+(ok?'vừa đủ':x<q[2]?'thiếu':'thừa')+')',{c:i<1?9:11,m:ok?'#1b5e20':x<q[2]?'#e65100':'#b71c1c'})});
  s+=K.chu(cx,bot+20,'Tháp dinh dưỡng (đáy: ăn nhiều – đỉnh: ăn ít)',{c:12,dam:1});
  /* đĩa ăn */
  s+=K.tron(120,170,100,{f:'#fafafa',m:'#90a4ae',w:3})+K.tron(120,170,78,{f:'#fff',m:'#cfd8dc',w:1});const tong=TANG.reduce((a,q)=>a+v[q[1]],0)||1;let a0=-Math.PI/2;
  TANG.forEach(q=>{const f=v[q[1]]/tong;if(f<=0)return;const a1=a0+f*2*Math.PI,lg=f>0.5?1:0;s+=P(`M120 170 L${(120+74*Math.cos(a0)).toFixed(1)} ${(170+74*Math.sin(a0)).toFixed(1)} A74 74 0 ${lg} 1 ${(120+74*Math.cos(a1)).toFixed(1)} ${(170+74*Math.sin(a1)).toFixed(1)} Z`,q[4],'#fff',1.5);a0=a1});
  s+=K.chu(120,288,'Tỉ lệ các nhóm trong khẩu phần',{c:12,dam:1});TANG.forEach((q,i)=>{const x=6+(i%2)*104,y=300+Math.floor(i/2)*18;s+=R(K,x,y,10,10,{f:q[4],m:'none'})+K.chu(x+13,y+9,q[0],{a:'start',c:9.5})});return s},
 so:v=>{const sai=TANG.filter(q=>v[q[1]]<q[2]||v[q[1]]>q[3]);return [['Nhóm vừa đủ',(6-sai.length)+' / 6'],['Cần ăn thêm',TANG.filter(q=>v[q[1]]<q[2]).map(q=>q[0]).join(', ')||'–'],['Cần bớt',TANG.filter(q=>v[q[1]]>q[3]).map(q=>q[0]).join(', ')||'–'],['Đánh giá',sai.length?'chưa cân bằng':'cân bằng, hợp lí']]},
 gv:G('Nêu được thế nào là ăn uống cân bằng, lành mạnh; đọc được tháp dinh dưỡng và lựa chọn khẩu phần hợp lí.',['Nhóm thực phẩm nào nằm ở đáy tháp? Vì sao?','Vì sao dầu mỡ, đường, muối ở đỉnh tháp?','Khẩu phần ban đầu đang thừa, thiếu nhóm nào?','Một ngày trẻ em nên uống khoảng bao nhiêu nước?'],['Bước 1: HS đọc tháp: tầng nào ăn nhiều, tầng nào ăn ít.','Bước 2: Phân tích khẩu phần mặc định (thừa đạm, thiếu rau, quả).','Bước 3: Nhóm điều chỉnh để cả tháp xanh.','Bước 4: Lên thực đơn một ngày cho bản thân.'],['Nên ăn ít nhóm thực phẩm nào? (dầu mỡ, đường, muối)','Ăn uống cân bằng là gì? (ăn đủ các nhóm chất với lượng hợp lí, đa dạng thực phẩm)'])});

/* Bài 25 – bệnh liên quan đến dinh dưỡng */
them(phanLoai({id:'m2kh_k4_benhdd',mon:KH,lop:[4],bai:'Bài 25',ten:'Bệnh liên quan đến dinh dưỡng: nguyên nhân và cách phòng',
 mota:'Kéo mỗi thẻ (nguyên nhân hoặc cách phòng tránh) vào đúng bệnh rồi bấm Kiểm tra. Thừa cân béo phì do ăn quá nhiều, ít vận động; suy dinh dưỡng thấp còi do ăn thiếu chất, nhất là chất đạm; thiếu máu thiếu sắt do ăn thiếu thức ăn chứa sắt.',
 nhom:[['Thừa cân, béo phì','#fff3e0'],['Suy dinh dưỡng thấp còi','#e3f2fd'],['Thiếu máu thiếu sắt','#fce4ec']],
 the:[['Ăn nhiều đồ ngọt, đồ chiên',0],['Ít vận động, xem ti vi lâu',0],['Hạn chế nước ngọt có ga',0],['Ăn thiếu chất đạm',1],['Bữa ăn ít, không đủ chất',1],['Ăn đủ bữa, đủ nhóm chất',1],['Thiếu thịt, gan, rau xanh đậm',2],['Ăn thịt bò, gan, trứng',2],['Da xanh xao, hay mệt',2]],
 gv:G('Kể được tên, dấu hiệu, nguyên nhân và cách phòng tránh một số bệnh liên quan đến dinh dưỡng.',['Vì sao ăn nhiều đồ ngọt, ít vận động dễ bị béo phì?','Dấu hiệu của trẻ bị suy dinh dưỡng thấp còi là gì?','Những thức ăn nào giàu chất sắt?','Em cần làm gì để phòng các bệnh này?'],['Bước 1: Giới thiệu 3 bệnh, dấu hiệu.','Bước 2: Nhóm 3 HS kéo thẻ.','Bước 3: Kiểm tra, phân tích thẻ sai.','Bước 4: Mỗi HS đặt 1 mục tiêu ăn uống, vận động.'],['Béo phì có thể do nguyên nhân nào? (ăn quá nhiều, ít vận động)','Thiếu sắt nên ăn thêm gì? (thịt bò, gan, trứng, rau xanh đậm)'])}));

them(phanLoai({id:'m2kh_k4_antoantp',mon:KH,lop:[4],bai:'Bài 26',ten:'Thực phẩm an toàn hay không an toàn?',
 mota:'Kéo từng thẻ vào cột phù hợp rồi bấm Kiểm tra. Thực phẩm an toàn: tươi, sạch, còn hạn sử dụng, có nguồn gốc rõ ràng, được nấu chín và bảo quản đúng cách. Không ăn thực phẩm ôi thiu, mốc, hết hạn, bao bì phồng, không rõ nguồn gốc.',
 nhom:[['An toàn','#e8f5e9'],['Không an toàn','#fbe9e7']],
 the:[['Rau tươi đã rửa sạch',0],['Thịt nấu chín kĩ',0],['Sữa còn hạn sử dụng',0],['Trái cây tươi, không dập',0],['Nước đã đun sôi',0],['Bánh mì bị mốc',1],['Hộp sữa bị phồng',1],['Thức ăn để qua đêm bị ôi',1],['Đồ ăn hết hạn sử dụng',1],['Kẹo không rõ nguồn gốc',1]],
 gv:G('Nêu được dấu hiệu của thực phẩm an toàn; biết lựa chọn, bảo quản thực phẩm an toàn.',['Khi mua đồ ăn đóng gói, em cần xem thông tin gì?','Vì sao không ăn thức ăn để qua đêm đã có mùi lạ?','Hộp sữa bị phồng nghĩa là gì?'],['Bước 1: HS đọc thẻ.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra; đọc mẫu hạn sử dụng trên bao bì.','Bước 4: Liên hệ thói quen ăn quà vặt trước cổng trường.'],['Thực phẩm an toàn cần có đặc điểm gì? (tươi, sạch, còn hạn, rõ nguồn gốc)','Bánh mì mốc có ăn được không? (không)'])}));

them(phanLoai({id:'m2kh_k4_duoinuoc',mon:KH,lop:[4],bai:'Bài 27',ten:'Phòng tránh đuối nước: nên và không nên',
 mota:'Kéo từng thẻ vào cột "Nên làm" hoặc "Không nên làm" rồi bấm Kiểm tra. Chỉ bơi ở nơi an toàn, có người lớn trông; khởi động trước khi bơi; không chơi gần ao, hồ, sông suối; khi thấy người đuối nước phải gọi người lớn, không tự nhảy xuống cứu.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Học bơi ở bể có người hướng dẫn',0],['Khởi động trước khi xuống nước',0],['Mặc áo phao khi đi thuyền',0],['Gọi người lớn khi thấy người đuối nước',0],['Đậy nắp bể, giếng nước',0],['Tắm sông một mình',1],['Chơi đùa sát mép ao, hồ',1],['Bơi ngay sau khi ăn no',1],['Tự nhảy xuống cứu bạn',1],['Lội qua suối khi nước lũ',1]],
 gv:G('Nêu được việc nên, không nên làm để phòng tránh đuối nước; có kĩ năng ứng xử an toàn.',['Những nơi nào có nguy cơ đuối nước?','Vì sao không được tự nhảy xuống cứu bạn khi mình chưa được tập huấn?','Khi thấy bạn bị đuối nước, em cần làm gì?'],['Bước 1: HS kể nơi có nguy cơ đuối nước.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra, phân tích tình huống.','Bước 4: Đóng vai xử lí tình huống: hô hoạn, ném phao, gọi người lớn.'],['Đi thuyền cần mặc gì? (áo phao)','Thấy người đuối nước em làm gì? (gọi to người lớn, ném vật nổi, không tự nhảy xuống)'])}));

/* Bài 29–30 – sắp xếp chuỗi thức ăn */
them(trinhTu({id:'m2kh_k4_xepchuoi',mon:KH,lop:[4],bai:'Bài 29',ten:'Sắp xếp chuỗi thức ăn',
 mota:'Kéo các sinh vật vào ô 1 → 4 theo thứ tự "thức ăn của" rồi bấm Kiểm tra. Chuỗi thức ăn luôn bắt đầu từ thực vật: cây lúa → chuột → rắn → đại bàng. Mũi tên chỉ: sinh vật đứng trước là thức ăn của sinh vật đứng sau.',
 buoc:['Cây lúa','Chuột','Rắn','Đại bàng'],cot:4,
 gv:G('Vẽ/sắp xếp được chuỗi thức ăn đơn giản; nhận ra chuỗi thức ăn bắt đầu từ thực vật.',['Con chuột ăn gì? Con gì ăn chuột?','Chuỗi thức ăn bắt đầu bằng sinh vật nào?','Nếu rắn bị bắt hết, số chuột sẽ thay đổi thế nào?'],['Bước 1: HS nêu thức ăn của từng con vật.','Bước 2: Kéo thẻ vào ô 1–4.','Bước 3: Kiểm tra; đọc chuỗi bằng lời ("… là thức ăn của …").','Bước 4: HS tự lập chuỗi khác (cỏ → châu chấu → ếch → rắn).'],['Sinh vật nào đứng đầu chuỗi thức ăn? (thực vật)','Mũi tên trong chuỗi thức ăn có nghĩa gì? (là thức ăn của)'])}));

/* Bài 30 – vai trò của thực vật trong chuỗi thức ăn */
them({id:'m2kh_k4_vaitrotv',mon:KH,lop:[4],bai:'Bài 30',ten:'Thực vật là nguồn thức ăn đầu tiên của chuỗi',
 mota:'Kéo thanh trượt diện tích đồng cỏ. Cỏ là thức ăn của thỏ, thỏ là thức ăn của cáo. Khi cỏ giảm, số thỏ và số cáo mà đồng cỏ nuôi được cũng giảm theo; không có thực vật thì cả chuỗi thức ăn không tồn tại. Vì vậy cần bảo vệ, trồng thêm cây xanh.',
 kt:[620,340],hoatHinh:true,tham:{c:{min:0,max:100,buoc:10,mac:100,ten:'Đồng cỏ còn lại',dv:'%'}},
 ve:(v,st,t,K)=>{const f=v.c/100,tho=Math.round(12*f),cao=Math.round(3*f);let s=R(K,0,0,620,340,{f:'#e3f2fd',m:'none'})+R(K,0,220,620,120,{f:mix('#d7ccc8','#aed581',f),m:'none'});
  for(let i=0;i<Math.round(60*f);i++){const x=10+rd(i)*600,y=230+rd(i+7)*100;s+=P(`M${x} ${y} l -3 -12 M${x} ${y} l 0 -15 M${x} ${y} l 3 -12`,'none','#388e3c',1.6)}
  for(let i=0;i<tho;i++){const x=40+rd(i+30)*540+Math.sin(t*2+i)*6,y=250+rd(i+40)*70;s+=E(x,y,12,8,'#eeeeee','#757575',1)+K.tron(x+11,y-6,6,{f:'#eeeeee',m:'#757575',w:1})+E(x+11,y-16,2.5,6,'#eeeeee','#757575',1)}
  for(let i=0;i<cao;i++){const x=120+i*170+Math.sin(t+i)*10,y=236;s+=E(x,y,20,10,'#ff8a65','#bf360c',1.2)+P(`M${x+16} ${y-6} l 14 -4 l -4 14 Z`,'#ff8a65','#bf360c',1)+P(`M${x-20} ${y} q -16 -2 -22 8`,'none','#ff8a65',5)}
  s+=nhanBox(K,310,30,'Cỏ  →  Thỏ  →  Cáo',{w:220,c:15,dam:1});
  s+=R(K,420,60,190,110,{f:'#fff',m:'#cfd8dc',r:8});[['Cỏ',f,'#66bb6a'],['Thỏ nuôi được',tho/12,'#9e9e9e'],['Cáo nuôi được',cao/3,'#ff7043']].forEach(([a,b,m],i)=>s+=K.chu(430,82+i*32,a,{a:'start',c:11})+thanh(K,520,72+i*32,80,b,m));
  if(v.c===0)s+=K.chu(310,180,'Không còn thực vật: thỏ và cáo không có thức ăn!',{c:15,dam:1,m:'#c62828'});return s},
 so:v=>{const f=v.c/100;return [['Đồng cỏ',so(v.c,0)+'%'],['Số thỏ nuôi được',String(Math.round(12*f))],['Số cáo nuôi được',String(Math.round(3*f))],['Vai trò thực vật','mắt xích đầu tiên, tạo thức ăn']]},
 gv:G('Nêu được vai trò của thực vật là nguồn thức ăn đầu tiên trong chuỗi thức ăn; có ý thức bảo vệ thực vật.',['Thỏ ăn gì? Cáo ăn gì?','Khi đồng cỏ giảm một nửa, số thỏ, số cáo thay đổi thế nào?','Vì sao nói thực vật là mắt xích đầu tiên của chuỗi thức ăn?','Chúng ta cần làm gì để bảo vệ thực vật?'],['Bước 1: Đọc chuỗi cỏ → thỏ → cáo.','Bước 2: Giảm đồng cỏ từ 100% xuống 50%, 0%; ghi số thỏ, cáo.','Bước 3: HS giải thích mối liên hệ.','Bước 4: Liên hệ phá rừng, cháy rừng; đề xuất việc làm bảo vệ cây xanh.'],['Nếu không có cỏ thì thỏ và cáo sẽ thế nào? (thiếu thức ăn, chết hoặc bỏ đi)','Sinh vật nào tự tạo ra thức ăn? (thực vật)'])});

/* ======================= KHOA HỌC 5 ======================= */
/* Bài 1 – thành phần của đất */
them({id:'m2kh_k5_thanhphandat',mon:KH,lop:[5],bai:'Bài 1',ten:'Thí nghiệm tìm hiểu thành phần của đất',
 mota:'Bấm Chạy: thả một cục đất khô vào cốc nước. Lúc đầu có bọt khí nổi lên – trong đất có không khí. Khuấy rồi để lắng: sỏi, cát lắng dưới đáy, đất mịn (sét) lắng phía trên, mùn và xác thực vật nổi lên mặt nước. Đất gồm chất khoáng, mùn, nước, không khí và sinh vật.',
 kt:[620,350],hoatHinh:true,trangthai:()=>({p:0}),buoc:(v,st,dt)=>{st.p=Math.min(12,st.p+dt*1.6)},
 ve:(v,st,t,K)=>{const p=st.p,cx=180;let s=R(K,0,320,620,30,{f:'#efebe9',m:'none'});
  s+=R(K,cx-90,100,180,220,{f:'rgba(227,242,253,.4)',m:'#546e7a',w:2.5});
  const duc=p<3?0:p<5?(p-3)/2:Math.max(0.1,1-(p-5)/5);s+=R(K,cx-88,130,176,188,{f:mix('#b3e5fc','#8d6e63',duc*0.85),m:'none'});
  if(p<3){const y=130+Math.min(p,1)*160;s+=E(cx,Math.min(y,285),34,24,'#795548','#4e342e',1.5);if(p>0.8)for(let i=0;i<10;i++){const ph=((t*1.2+rd(i))%1);s+=K.tron(cx-30+rd(i+2)*60,285-ph*150,2.5+rd(i)*3,{f:'rgba(255,255,255,.75)',m:'#0277bd',w:1})}}
  if(p>=3&&p<5){const a=Math.sin(t*9)*30;s+=que(cx+a,70,cx+a*0.3,300,'#8d6e63',5)}
  if(p>=5){const f=cl((p-5)/5,0,1);s+=R(K,cx-88,318-22*f,176,22*f,{f:'#9e9e9e',m:'none'});for(let i=0;i<Math.round(14*f);i++)s+=K.tron(cx-80+rd(i)*160,312-rd(i+1)*12*f,3+rd(i+2)*3,{f:'#bdbdbd',m:'#757575',w:0.8});
   s+=R(K,cx-88,318-22*f-26*f,176,26*f,{f:'#d7b98e',m:'none'});s+=R(K,cx-88,318-48*f-24*f,176,24*f,{f:'#a1887f',m:'none'});
   for(let i=0;i<Math.round(10*f);i++)s+=E(cx-75+rd(i+9)*150,132,6,2,'#5d4037');
   if(f>0.6){[['Mùn, xác thực vật (nổi)',134],['Đất sét mịn',318-60*f],['Cát',318-34*f],['Sỏi',318-10*f]].forEach(([a,y])=>s+=K.duong(cx+90,y,cx+108,y,{w:1})+K.chu(cx+112,y+4,a,{a:'start',c:12,dam:1}))}}
  s+=K.chu(cx,85,p<0.1?'Bấm Chạy để thả cục đất vào nước':p<3?'Có bọt khí nổi lên → trong đất có không khí':p<5?'Khuấy đều…':p<10?'Đang để lắng…':'Đất đã lắng thành các lớp',{c:13,dam:1});
  /* biểu đồ thành phần */
  const C=[['Chất khoáng',45,'#bcaaa4'],['Không khí',25,'#b3e5fc'],['Nước',25,'#4fc3f7'],['Mùn, sinh vật',5,'#5d4037']];let a0=-Math.PI/2;const px=500,py=175,r=80;
  C.forEach(([a,pc,m])=>{const a1=a0+pc/100*2*Math.PI,lg=pc>50?1:0;s+=P(`M${px} ${py} L${(px+r*Math.cos(a0)).toFixed(1)} ${(py+r*Math.sin(a0)).toFixed(1)} A${r} ${r} 0 ${lg} 1 ${(px+r*Math.cos(a1)).toFixed(1)} ${(py+r*Math.sin(a1)).toFixed(1)} Z`,m,'#fff',2);a0=a1});
  s+=K.chu(px,75,'Thành phần đất trồng (gần đúng)',{c:12,dam:1});C.forEach(([a,pc,m],i)=>s+=R(K,420,272+i*17,11,11,{f:m,m:'none'})+K.chu(436,282+i*17,a+' ~'+pc+'%',{a:'start',c:11}));return s},
 so:(v,st)=>[['Giai đoạn',st.p<0.1?'chưa bắt đầu':st.p<3?'thả đất vào nước':st.p<5?'khuấy':'để lắng'],['Bọt khí',st.p>0.8&&st.p<3?'có – trong đất có không khí':'–'],['Lớp lắng',st.p>=8?'sỏi, cát, sét; mùn nổi':'chưa rõ'],['Kết luận','đất gồm chất khoáng, mùn, nước, không khí, sinh vật']],
 gv:G('Nêu được thành phần của đất (chất khoáng, mùn, nước, không khí, sinh vật) qua thí nghiệm; nêu vai trò của đất với cây trồng.',['Vì sao có bọt khí nổi lên khi thả cục đất vào nước?','Sau khi để lắng, em thấy mấy lớp? Lớp nào ở dưới cùng?','Mùn được tạo ra từ đâu? Mùn có ích gì cho cây?','Đất cung cấp gì cho cây trồng?'],['Bước 1: HS dự đoán hiện tượng khi thả đất vào nước.','Bước 2: Chạy, dừng ở các giai đoạn để quan sát và giải thích.','Bước 3: Đọc biểu đồ thành phần đất.','Bước 4: Liên hệ vai trò của đất: giữ cây, cung cấp nước, chất khoáng.'],['Bọt khí chứng tỏ trong đất có gì? (không khí)','Kể 4 thành phần của đất. (chất khoáng, mùn, nước, không khí)'])});

/* Bài 2 – xói mòn đất */
them({id:'m2kh_k5_xoimon',mon:KH,lop:[5],bai:'Bài 2',ten:'Xói mòn đất: vì sao cần trồng cây phủ xanh đồi trọc?',
 mota:'Kéo thanh trượt độ dốc, độ che phủ của cây, lượng mưa rồi bấm Chạy. Nước mưa chảy trên sườn dốc cuốn trôi lớp đất mặt màu mỡ. Dốc càng lớn, mưa càng to, đất càng bị xói mòn mạnh; có cây che phủ thì rễ giữ đất, tán lá hạn chế nước mưa xối trực tiếp nên đất ít bị trôi.',
 kt:[620,340],hoatHinh:true,tham:{d:{min:5,max:35,buoc:5,mac:25,ten:'Độ dốc',dv:'°'},c:{min:0,max:100,buoc:10,mac:0,ten:'Cây che phủ',dv:'%'},m:{min:1,max:3,buoc:1,mac:2,ten:'Mưa (1 nhỏ – 3 to)'}},
 trangthai:()=>({dat:0}),khiDoi:(v,st)=>{st.dat=0},
 buoc:(v,st,dt)=>{st.dat+=dt*v.m*Math.sin(v.d*Math.PI/180)*(1-0.9*v.c/100)*6},
 ve:(v,st,t,K)=>{let s=R(K,0,0,620,340,{f:'#cfd8dc',m:'none'});const a=v.d*Math.PI/180,x0=90,y0=300,L=360,x1=x0+L*Math.cos(a),y1=y0-L*Math.sin(a);
  s+=P(`M${x0} ${y0} L${x1} ${y1} L${x1} ${y0} Z`,'#8d6e63','#5d4037',2)+P(`M${x0} ${y0} L${x1} ${y1} L${x1} ${y1+12} L${x0} ${y0+0}`,'#6d4c41','none');
  const n=Math.round(v.c/10*2);for(let i=0;i<n;i++){const f=(i+0.5)/n,x=x0+L*f*Math.cos(a),y=y0-L*f*Math.sin(a);s+=cay(K,x,y,26,1,{la:2})}
  for(let i=0;i<v.m*16;i++){const x=40+rd(i)*560,y=((t*260+rd(i+3)*340)%340);s+=K.duong(x,y,x-2,y+9,{m:'#1e88e5',w:1.3})}
  const duc=cl(v.m*Math.sin(a)*(1-0.9*v.c/100)/1.5,0,1);for(let i=0;i<8;i++){const ph=(t*0.5+i/8)%1,x=x1-ph*(x1-x0),y=y1+ph*(y0-y1)-3;s+=E(x,y,10,3,mix('#4fc3f7','#795548',duc))}
  s+=R(K,x0-35,y0,120,30,{f:'rgba(255,255,255,.4)',m:'#546e7a'})+R(K,x0-33,y0+28-Math.min(26,st.dat*0.8),116,Math.min(26,st.dat*0.8),{f:'#795548',m:'none'})+K.chu(x0+25,y0+44-50,'',{});
  s+=K.chu(x0+25,330,'Đất bị trôi xuống chân dốc',{c:11,dam:1});
  s+=R(K,440,20,170,90,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(525,42,'Mức xói mòn',{c:13,dam:1})+thanh(K,455,56,140,duc,duc>0.6?'#c62828':duc>0.3?'#fb8c00':'#43a047')+K.chu(525,96,duc>0.6?'mạnh':duc>0.3?'vừa':'yếu',{c:14,dam:1,m:duc>0.6?'#c62828':duc>0.3?'#ef6c00':'#2e7d32'});return s},
 so:(v,st)=>{const duc=cl(v.m*Math.sin(v.d*Math.PI/180)*(1-0.9*v.c/100)/1.5,0,1);return [['Độ dốc',v.d+'°'],['Cây che phủ',v.c+'%'],['Mức xói mòn (tương đối)',so(duc*100,0)+'%'],['Đất đã trôi',so(st.dat,1)+' đơn vị']]},
 gv:G('Giải thích được nguyên nhân gây xói mòn đất; nêu được biện pháp chống xói mòn (trồng cây, làm ruộng bậc thang…).',['Vì sao đất ở đồi trọc bị trôi nhiều hơn đất có rừng?','Độ dốc ảnh hưởng thế nào đến xói mòn?','Xói mòn làm đất trồng thay đổi ra sao?','Người dân vùng núi làm gì để chống xói mòn?'],['Bước 1: Che phủ 0%, mưa to, chạy – quan sát nước đục.','Bước 2: Tăng che phủ lên 80%, so sánh mức xói mòn.','Bước 3: Thay đổi độ dốc, nhận xét.','Bước 4: Liên hệ trồng rừng, ruộng bậc thang.'],['Nguyên nhân chính gây xói mòn đất? (nước mưa chảy, đất không được che phủ)','Biện pháp chống xói mòn? (trồng cây phủ xanh đồi trọc, làm ruộng bậc thang)'])});

them(phanLoai({id:'m2kh_k5_baovedat',mon:KH,lop:[5],bai:'Bài 2',ten:'Gây ô nhiễm đất hay bảo vệ môi trường đất?',
 mota:'Kéo các thẻ vào cột phù hợp rồi bấm Kiểm tra. Lạm dụng phân bón hoá học, thuốc trừ sâu, chôn lấp rác thải bừa bãi làm ô nhiễm đất; bón phân hữu cơ, phân loại rác, trồng cây giúp bảo vệ môi trường đất.',
 nhom:[['Bảo vệ môi trường đất','#e8f5e9'],['Gây ô nhiễm, thoái hoá đất','#fbe9e7']],
 the:[['Bón phân hữu cơ hoai mục',0],['Phân loại, xử lí rác thải',0],['Trồng cây phủ xanh đồi trọc',0],['Luân canh cây trồng',0],['Bón quá nhiều phân hoá học',1],['Lạm dụng thuốc trừ sâu',1],['Vứt pin, ắc quy xuống đất',1],['Đốt rừng làm nương rẫy',1],['Đổ nước thải chưa xử lí',1]],
 gv:G('Nêu được nguyên nhân gây ô nhiễm, xói mòn đất và biện pháp bảo vệ môi trường đất.',['Vì sao không nên vứt pin cũ xuống đất?','Bón phân hữu cơ có lợi gì cho đất?','Ở địa phương em, đất có bị ô nhiễm không? Do đâu?'],['Bước 1: HS đọc thẻ, thảo luận.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra, giải thích.','Bước 4: Đề xuất việc làm bảo vệ đất ở trường, ở nhà.'],['Kể 1 nguyên nhân gây ô nhiễm đất. (lạm dụng phân bón hoá học…)','Kể 1 việc làm bảo vệ đất. (phân loại rác, trồng cây…)'])}));

them(phanLoai({id:'m2kh_k5_honhopdd',mon:KH,lop:[5],bai:'Bài 3',ten:'Dung dịch hay hỗn hợp không phải dung dịch?',
 mota:'Kéo từng thẻ vào cột phù hợp rồi bấm Kiểm tra. Hỗn hợp gồm hai hay nhiều chất trộn lẫn, mỗi chất vẫn giữ tính chất của nó. Dung dịch là hỗn hợp chất lỏng với chất hoà tan trong đó, phân bố đều (nước muối, nước đường…); cát với nước, dầu với nước không tạo thành dung dịch.',
 nhom:[['Dung dịch','#e3f2fd'],['Hỗn hợp (không phải dung dịch)','#fff3e0']],
 the:[['Nước muối',0],['Nước đường',0],['Nước chanh pha đường',0],['Giấm ăn',0],['Cát trộn với nước',1],['Dầu ăn với nước',1],['Gạo lẫn sạn',1],['Muối tiêu (muối trộn tiêu)',1],['Bột mì khuấy với nước',1]],
 gv:G('Phân biệt được hỗn hợp và dung dịch qua ví dụ cụ thể.',['Hỗn hợp là gì? Dung dịch là gì?','Vì sao cát trộn với nước không phải là dung dịch?','Muối tiêu là hỗn hợp hay dung dịch?','Kể thêm một dung dịch em dùng hằng ngày.'],['Bước 1: Nhắc lại khái niệm hỗn hợp, dung dịch.','Bước 2: Nhóm đôi kéo thẻ.','Bước 3: Kiểm tra, giải thích thẻ dễ nhầm (bột mì, muối tiêu).','Bước 4: Thực hành pha nước muối, nước đường.'],['Nước đường là dung dịch hay không? (dung dịch)','Cát với nước có tạo thành dung dịch không? (không)'])}));

/* Bài 3 – tách các chất ra khỏi hỗn hợp */
const HH=[['Cát lẫn trong nước','#e0b97a',[1,1,0]],['Muối tan trong nước','#ffffff',[0,0,1]],['Dầu ăn lẫn với nước','#fdd835',[0,1,0]]],PP=['Lọc qua giấy lọc','Để lắng rồi gạn','Làm bay hơi (đun cạn)'];
them({id:'m2kh_k5_tachchat',mon:KH,lop:[5],bai:'Bài 3',ten:'Tách các chất ra khỏi hỗn hợp',
 mota:'Chọn hỗn hợp và cách tách rồi bấm Chạy. Cát trong nước: lọc hoặc để lắng đều tách được. Muối tan trong nước đi qua giấy lọc, chỉ tách được khi làm bay hơi nước (muối còn lại). Dầu ăn nổi trên nước: để lắng rồi gạn lớp dầu.',
 kt:[620,330],hoatHinh:true,tham:{h:{min:1,max:3,buoc:1,mac:2,ten:'Hỗn hợp (1–3)'},p:{min:1,max:3,buoc:1,mac:1,ten:'Cách tách (1–3)'}},
 trangthai:()=>({q:0}),khiDoi:(v,st)=>{st.q=0},buoc:(v,st,dt)=>{st.q=Math.min(1,st.q+dt/4)},
 ve:(v,st,t,K)=>{const h=HH[v.h-1],ok=h[2][v.p-1],q=st.q;let s=R(K,0,300,620,30,{f:'#efebe9',m:'none'});
  if(v.p===1){s+=P('M150 70 L250 70 L210 140 L210 175 L190 175 L190 140 Z','rgba(227,242,253,.5)','#546e7a',2)+P('M156 74 L244 74 L205 136 L195 136 Z','#fafafa','#bdbdbd',1);
   if(q<1)s+=op(1-q,P('M162 78 L238 78 L205 132 L195 132 Z',v.h===1?mix('#b3e5fc','#e0b97a',0.5):v.h===3?mix('#b3e5fc','#fdd835',0.5):'#b3e5fc','none'));if(v.h===1&&q>0)s+=P(`M${190-q*12} ${120-q*14} L${210+q*12} ${120-q*14} L205 132 L195 132 Z`,'#e0b97a','none');
   s+=R(K,150,200,100,100,{f:'rgba(227,242,253,.4)',m:'#546e7a',w:2})+R(K,152,298-q*60,96,q*60,{f:v.h===3?mix('#b3e5fc','#fdd835',0.5):'#b3e5fc',m:'none'});if(q>0&&q<1)for(let i=0;i<3;i++)s+=E(200,180+((t*70+i*12)%22),2.5,4,'#4fc3f7')}
  else if(v.p===2){s+=R(K,140,120,120,180,{f:'rgba(227,242,253,.4)',m:'#546e7a',w:2});const f=q;
   if(v.h===1){s+=R(K,142,160,116,138,{f:mix('#d7b98e','#b3e5fc',f),m:'none'})+R(K,142,298-20*f,116,20*f,{f:'#e0b97a',m:'none'})}
   else if(v.h===2)s+=R(K,142,160,116,138,{f:'#b3e5fc',m:'none'});
   else{s+=R(K,142,160+ (1-f)*0,116,138,{f:'#b3e5fc',m:'none'});for(let i=0;i<20;i++)s+=K.tron(150+rd(i)*100,(1-f)*(170+rd(i+3)*120)+f*(165+rd(i)*8),3,{f:'#fdd835',m:'none'});if(f>0.7)s+=R(K,142,160,116,14,{f:'#fdd835',m:'none'})}}
  else{s+=P('M130 220 Q 200 260 270 220 Z','#eceff1','#546e7a',2);const f=q;if(f<1)s+=E(200,226,62*(1-f*0.85),6*(1-f*0.5),v.h===3?'#fdd835':v.h===1?mix('#d7b98e','#b3e5fc',0.3):'#b3e5fc');
   for(let i=0;i<3;i++)s+=P(`M${170+i*30} 290 L${180+i*30} 260 L${190+i*30} 290 Z`,'#ff7043','#e64a19',1);for(let i=0;i<6*(1-f);i++){const ph=(t*0.6+i/6)%1;s+=op(1-ph,P(`M${160+i*16} ${205-ph*60} q 5 -7 0 -14 q -5 -7 0 -14`,'none','#b0bec5',2))}
   if(f>0.6){const c=v.h===2?'#fafafa':v.h===1?'#e0b97a':'#fbc02d';for(let i=0;i<24;i++)s+=K.tron(165+rd(i)*70,228+rd(i+5)*4,1.8,{f:c,m:'#9e9e9e',w:0.5})}}
  s+=K.chu(200,40,h[0]+' – '+PP[v.p-1],{c:13,dam:1});
  const kq=q===0?'Bấm Chạy để thực hiện':q<1?'Đang thực hiện…':v.h===1?(v.p===3?'Nước bay hơi hết, còn lại cát (mất nước)':'Tách được cát ra khỏi nước'):v.h===2?(v.p===3?'Nước bay hơi, còn lại muối → tách được muối':(v.p===1?'Muối tan, đi qua giấy lọc cùng nước → KHÔNG tách được':'Muối tan đều trong nước, không lắng xuống → KHÔNG tách được')):(v.p===2?'Dầu nổi lên trên, gạn lấy lớp dầu → tách được':v.p===1?'Dầu và nước cùng chảy qua giấy lọc → không tách được':'Nước bay hơi, dầu còn lại nhưng dễ cháy, không nên làm');
  s+=K.chu(200,322,kq,{c:12,dam:1,m:q<1?'#455a64':ok?'#2e7d32':'#c62828'});
  s+=R(K,400,30,210,240,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(505,52,'Cách tách phù hợp',{c:13,dam:1});HH.forEach((x,i)=>{s+=K.chu(412,82+i*66,x[0],{a:'start',c:12,dam:1});s+=K.chu(420,100+i*66,PP.filter((_,j)=>x[2][j]).join('; '),{a:'start',c:11,m:'#2e7d32'})});return s},
 so:(v,st)=>[['Hỗn hợp',HH[v.h-1][0]],['Cách tách',PP[v.p-1]],['Kết quả',st.q<1?'…':HH[v.h-1][2][v.p-1]?'tách được':'không phù hợp'],['Ghi nhớ','chọn cách tách theo tính chất của chất']],
 gv:G('Thực hiện được (ảo) việc tách chất ra khỏi hỗn hợp bằng lọc, lắng, làm bay hơi; giải thích lựa chọn dựa vào tính chất của chất.',['Vì sao lọc không tách được muối ra khỏi nước muối?','Muốn lấy lại muối từ nước muối ta làm thế nào?','Dầu ăn và nước: chất nào nổi lên trên?','Người làm muối ở đồng muối đã dùng cách nào?'],['Bước 1: Nhóm dự đoán cách tách cho từng hỗn hợp.','Bước 2: Thử lần lượt các cách, ghi kết quả.','Bước 3: Đối chiếu bảng "Cách tách phù hợp".','Bước 4: Liên hệ: lọc nước, làm muối, gạn dầu mỡ.'],['Tách cát khỏi nước bằng cách nào? (lọc hoặc để lắng)','Tách muối khỏi nước muối bằng cách nào? (làm bay hơi nước)'])});

them(phanLoai({id:'m2kh_k5_trangthai',mon:KH,lop:[5],bai:'Bài 4',ten:'Chất ở thể rắn, thể lỏng hay thể khí?',
 mota:'Kéo từng thẻ vào cột thể của chất ở nhiệt độ phòng rồi bấm Kiểm tra. Chất rắn có hình dạng xác định; chất lỏng không có hình dạng xác định, có hình dạng của vật chứa; chất khí không có hình dạng xác định, chiếm đầy vật chứa.',
 nhom:[['Thể rắn','#efebe9'],['Thể lỏng','#e3f2fd'],['Thể khí','#f3e5f5']],
 the:[['Sắt',0],['Đường kính',0],['Nước đá',0],['Gỗ',0],['Nước',1],['Dầu ăn',1],['Xăng',1],['Sữa',1],['Hơi nước',2],['Khí ô-xi',2],['Khí các-bô-níc',2]],
 gv:G('Nêu được đặc điểm của chất ở thể rắn, lỏng, khí; phân loại được một số chất theo thể.',['Chất rắn có hình dạng xác định không?','Vì sao nói chất lỏng có hình dạng của vật chứa?','Khí có chiếm đầy bình chứa không?','Nước có thể tồn tại ở những thể nào?'],['Bước 1: HS nêu đặc điểm từng thể.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra; thảo luận "nước đá", "hơi nước".','Bước 4: Nối với sự chuyển thể khi đun nóng, làm lạnh.'],['Dầu ăn ở thể nào? (lỏng)','Hơi nước ở thể nào? (khí)'])}));

them(phanLoai({id:'m2kh_k5_bienhoahoc',mon:KH,lop:[5],bai:'Bài 5',ten:'Biến đổi hoá học hay chỉ biến đổi trạng thái, hình dạng?',
 mota:'Kéo từng thẻ vào cột phù hợp rồi bấm Kiểm tra. Biến đổi hoá học tạo ra chất mới có tính chất khác chất ban đầu (đốt giấy, đinh sắt bị gỉ, cơm bị thiu…). Nước đá tan, xé giấy, hoà tan đường chỉ thay đổi trạng thái, hình dạng – không tạo ra chất mới.',
 nhom:[['Biến đổi hoá học (có chất mới)','#fff3e0'],['Không tạo ra chất mới','#e3f2fd']],
 the:[['Đốt cháy tờ giấy',0],['Đinh sắt bị gỉ',0],['Cơm để lâu bị thiu',0],['Đun đường đến khi cháy đen',0],['Đốt cháy củi',0],['Nước đá tan thành nước',1],['Xé nhỏ tờ giấy',1],['Hoà tan đường vào nước',1],['Cưa gỗ thành khúc',1],['Sáp nến bị nóng chảy',1]],
 gv:G('Phân biệt được biến đổi hoá học (tạo chất mới) với biến đổi trạng thái, hình dạng của chất.',['Dấu hiệu nào cho biết có chất mới tạo thành?','Đinh sắt bị gỉ có còn là sắt như ban đầu không?','Sáp nến nóng chảy rồi để nguội có trở lại như cũ không?'],['Bước 1: Ôn khái niệm biến đổi hoá học.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra, phân tích dấu hiệu (màu, mùi, chất mới).','Bước 4: Kể biến đổi hoá học trong nhà bếp.'],['Đốt giấy là biến đổi gì? (biến đổi hoá học)','Nước đá tan có tạo ra chất mới không? (không)'])}));

/* Bài 5 – đun nóng đường */
them({id:'m2kh_k5_dunduong',mon:KH,lop:[5],bai:'Bài 5',ten:'Đun nóng đường: từ nóng chảy đến tạo chất mới',
 mota:'Bấm Chạy để đun đường trong thìa. Lúc đầu đường nóng chảy thành chất lỏng (vẫn là đường – biến đổi trạng thái). Đun tiếp, đường chuyển dần màu vàng, nâu rồi đen, có mùi khét: đã tạo ra chất mới là than (biến đổi hoá học).',
 kt:[620,320],hoatHinh:true,trangthai:()=>({p:0}),buoc:(v,st,dt)=>{st.p=Math.min(10,st.p+dt*3)},
 ve:(v,st,t,K)=>{const p=st.p;let s='';s+=que(80,160,300,160,'#90a4ae',6)+E(360,162,60,22,'#cfd8dc','#607d8b',2);
  const mau=p<2?'#ffffff':p<4?'#fff8e1':p<6?mix('#ffe082','#a1887f',(p-4)/2):p<8?mix('#8d6e63','#3e2723',(p-6)/2):'#212121';
  if(p<2){for(let i=0;i<30;i++)s+=R(K,320+rd(i)*80,150+rd(i+3)*14,4,4,{f:'#fff',m:'#bdbdbd',w:0.6})}else s+=E(360,160,48,13,mau,'#5d4037',1);
  for(let i=0;i<3;i++)s+=P(`M${335+i*25} 240 L${345+i*25} ${200+4*Math.sin(t*8+i)} L${355+i*25} 240 Z`,'#ffb300','#ff6f00',1);s+=R(K,300,238,120,10,{f:'#616161',m:'none'});
  if(p>6)for(let i=0;i<5;i++){const ph=(t*0.6+i/5)%1;s+=op(1-ph,K.tron(340+i*10+Math.sin(t*2+i)*6,140-ph*70,5+ph*8,{f:'#9e9e9e',m:'none'}))}
  const gd=p<2?['Hạt đường trắng, khô','Chưa biến đổi','#455a64']:p<4?['Đường nóng chảy thành chất lỏng trong suốt','Biến đổi trạng thái (vẫn là đường)','#1565c0']:p<6?['Chuyển màu vàng, nâu, mùi thơm ngọt','Bắt đầu biến đổi hoá học','#ef6c00']:['Màu đen, mùi khét, bốc khói: tạo thành than','Biến đổi hoá học – có chất mới','#c62828'];
  s+=K.chu(310,40,gd[0],{c:15,dam:1})+nhanBox(K,310,72,gd[1],{w:330,c:13,dam:1,mc:gd[2]});
  s+=R(K,60,230,200,12,{f:'#eceff1',m:'#90a4ae',r:3})+R(K,60,230,200*p/10,12,{f:'#ff7043',m:'none',r:3})+K.chu(160,262,'Thời gian đun',{c:12});return s},
 so:(v,st)=>[['Màu',st.p<2?'trắng':st.p<4?'trong suốt':st.p<6?'vàng – nâu':'đen'],['Mùi',st.p<4?'không mùi':st.p<6?'thơm':'khét'],['Chất mới?',st.p<4?'chưa':'có'],['Loại biến đổi',st.p<2?'–':st.p<4?'trạng thái':'hoá học']],
 gv:G('Phân biệt biến đổi trạng thái và biến đổi hoá học qua quá trình đun nóng đường.',['Khi đường vừa chảy lỏng, nó có còn là đường không?','Dấu hiệu nào cho thấy có chất mới tạo thành?','Khi làm nước hàng (kho cá, kho thịt), người ta đã tạo ra biến đổi gì?'],['Bước 1: HS dự đoán điều xảy ra khi đun đường.','Bước 2: Chạy, dừng ở từng giai đoạn (màu, mùi).','Bước 3: Lập bảng: giai đoạn – dấu hiệu – loại biến đổi.','Bước 4: Lưu ý an toàn: không tự đun đường khi không có người lớn.'],['Đường nóng chảy là biến đổi gì? (biến đổi trạng thái)','Đường cháy đen là biến đổi gì? (biến đổi hoá học)'])});

them(phanLoai({id:'m2kh_k5_nguonnl',mon:KH,lop:[5],bai:'Bài 7',ten:'Hoạt động này dùng năng lượng từ đâu?',
 mota:'Kéo mỗi hoạt động, thiết bị vào nguồn năng lượng mà nó sử dụng rồi bấm Kiểm tra. Mọi hoạt động của con người, máy móc, sinh vật đều cần năng lượng: năng lượng mặt trời, gió, nước chảy, chất đốt, điện…',
 nhom:[['Mặt trời','#fffde7'],['Gió, nước chảy','#e3f2fd'],['Chất đốt','#fbe9e7'],['Điện','#ede7f6']],
 the:[['Phơi khô quần áo',0],['Cây xanh quang hợp',0],['Thuyền buồm chạy',1],['Cối xay gió quay',1],['Bè gỗ trôi xuôi dòng',1],['Xe máy chạy xăng',2],['Nấu cơm bằng bếp gas',2],['Đun nước bằng củi',2],['Quạt điện quay',3],['Bóng đèn điện sáng',3],['Máy bơm nước điện',3]],
 gv:G('Nêu được vai trò của năng lượng; nhận biết nguồn năng lượng được sử dụng trong các hoạt động.',['Vì sao nói mọi hoạt động đều cần năng lượng?','Con người lấy năng lượng để hoạt động từ đâu?','Kể hoạt động ở nhà em dùng năng lượng điện.'],['Bước 1: HS kể các nguồn năng lượng.','Bước 2: Nhóm 4 HS kéo thẻ.','Bước 3: Kiểm tra, thảo luận thẻ dễ nhầm.','Bước 4: Mở rộng: điện được tạo ra từ đâu (mặt trời, gió, nước, chất đốt).'],['Thuyền buồm dùng năng lượng gì? (gió)','Cây xanh dùng năng lượng gì để quang hợp? (ánh sáng mặt trời)'])}));

/* Bài 8 – tính điện năng tiêu thụ */
const TB=[['Bóng đèn LED',10,'l'],['Quạt điện',50,'q'],['Ti vi',100,'t'],['Nồi cơm điện',700,'n'],['Điều hoà',1000,'d']];
them({id:'m2kh_k5_tiendien',mon:KH,lop:[5],bai:'Bài 8',ten:'Dùng điện tiết kiệm: đồ dùng nào tốn điện?',
 mota:'Kéo thanh trượt số giờ dùng mỗi ngày của từng đồ dùng điện. Đồ dùng có công suất lớn (điều hoà, nồi cơm điện) dùng lâu sẽ tốn rất nhiều điện. Tắt thiết bị khi không dùng, đặt điều hoà ở 26 °C, tận dụng ánh sáng tự nhiên giúp tiết kiệm điện. (Giá điện minh hoạ 2 500 đồng/số điện.)',
 kt:[620,330],tham:{l:{min:0,max:12,buoc:1,mac:6,ten:'Bóng đèn LED 10 W',dv:'giờ'},q:{min:0,max:12,buoc:1,mac:8,ten:'Quạt điện 50 W',dv:'giờ'},t:{min:0,max:8,buoc:1,mac:4,ten:'Ti vi 100 W',dv:'giờ'},n:{min:0,max:3,buoc:0.5,mac:1,ten:'Nồi cơm điện 700 W',dv:'giờ'},d:{min:0,max:10,buoc:1,mac:4,ten:'Điều hoà 1000 W',dv:'giờ'}},
 ve:(v,st,t,K)=>{let s='';const kwh=TB.map(q=>q[1]*v[q[2]]/1000),tong=kwh.reduce((a,b)=>a+b,0),mx=Math.max(4,...kwh);
  s+=K.chu(310,26,'Điện năng tiêu thụ mỗi ngày (số điện = kWh)',{c:14,dam:1});
  TB.forEach((q,i)=>{const y=50+i*46,w=360*kwh[i]/mx;s+=K.chu(170,y+20,q[0]+' ('+q[1]+' W)',{a:'end',c:12,dam:1})+R(K,180,y+4,360,24,{f:'#eceff1',m:'none',r:4})+R(K,180,y+4,w,24,{f:['#ffd54f','#81d4fa','#9575cd','#ffb74d','#e57373'][i],m:'none',r:4})+K.chu(186+w,y+21,so(kwh[i],2)+' số',{a:'start',c:12})});
  s+=R(K,60,290,500,32,{f:'#e8f5e9',m:'#43a047',r:8})+K.chu(310,311,'Một ngày: '+so(tong,2)+' số  •  Một tháng (30 ngày): '+(Math.abs(tong*30-Math.round(tong*30))<1e-9?'':'≈ ')+so(tong*30,0)+' số ≈ '+ngh(Math.round(tong*30*2500/1000)*1000)+' đồng',{c:13,dam:1,m:'#1b5e20'});return s},
 so:v=>{const kwh=TB.map(q=>q[1]*v[q[2]]/1000),tong=kwh.reduce((a,b)=>a+b,0),i=kwh.indexOf(Math.max(...kwh));return [['Tổng mỗi ngày',so(tong,2)+' số điện'],['Mỗi tháng',so(tong*30,1)+' số điện'],['Tốn điện nhất',tong?TB[i][0]:'–'],['Cách tính','công suất (W) × số giờ : 1000']]},
 gv:G('Nêu được các việc làm sử dụng điện an toàn, tiết kiệm; nhận biết đồ dùng có công suất lớn tiêu thụ nhiều điện.',['Đồ dùng nào tiêu thụ nhiều điện nhất? Vì sao?','Giảm 2 giờ điều hoà mỗi ngày thì tiết kiệm được bao nhiêu số điện mỗi tháng?','Ở nhà em có thể tiết kiệm điện bằng cách nào?'],['Bước 1: Giải thích "số điện" (kWh) trên hoá đơn.','Bước 2: HS nhập thói quen dùng điện của gia đình mình.','Bước 3: Thử giảm giờ dùng, đọc số điện tiết kiệm được.','Bước 4: Lập "kế hoạch tiết kiệm điện" của gia đình.'],['Quạt 50 W dùng 10 giờ tốn mấy số điện? (0,5 số)','Kể 2 việc làm tiết kiệm điện. (tắt đèn khi ra khỏi phòng, rút phích cắm…)'])});

/* Bài 9 – mạch điện đơn giản */
them({id:'m2kh_k5_machdien',mon:KH,lop:[5],bai:'Bài 9',ten:'Mạch điện đơn giản: pin, dây dẫn, bóng đèn, công tắc',
 mota:'Đóng/mở công tắc, cắt một đoạn dây, thay số pin rồi bấm Chạy. Đèn chỉ sáng khi mạch kín: dòng điện đi từ cực dương của pin qua dây dẫn, bóng đèn, công tắc rồi về cực âm. Mạch hở (công tắc mở hoặc dây đứt) thì đèn tắt. Hai pin nối tiếp làm đèn sáng hơn.',
 kt:[620,330],hoatHinh:true,tham:{k:{min:0,max:1,buoc:1,mac:1,ten:'Công tắc (0 mở/1 đóng)'},d:{min:0,max:1,buoc:1,mac:0,ten:'Dây bị đứt (0/1)'},p:{min:1,max:2,buoc:1,mac:1,ten:'Số pin'}},
 ve:(v,st,t,K)=>{const kin=v.k&&!v.d,sang=kin?v.p/2:0;let s='';const pe=166+60*(v.p-1);
  s+=K.gap([[110,260],[100,260],[100,80],[300,80]],{w:3,m:'#455a64'})+K.gap([[340,80],[520,80],[520,140]],{w:3,m:'#455a64'});
  if(v.d)s+=K.gap([[520,200],[520,260],[440,260],[430,270]],{w:3,m:'#455a64'})+K.gap([[pe,260],[400,260],[410,250]],{w:3,m:'#455a64'})+K.chu(420,292,'dây đứt',{c:12,dam:1,m:'#c62828'});else s+=K.gap([[520,200],[520,260],[pe,260]],{w:3,m:'#455a64'});
  /* pin */
  for(let i=0;i<v.p;i++){const x=110+i*60;s+=R(K,x,246,50,28,{f:'#fdd835',m:'#f57f17',r:4})+R(K,x+50,254,6,12,{f:'#bdbdbd',m:'#757575'})+K.chu(x+44,265,'+',{c:13,dam:1})+K.chu(x+8,265,'−',{c:13,dam:1})}
  /* công tắc */
  s+=K.tron(300,80,4,{f:'#455a64'})+K.tron(340,80,4,{f:'#455a64'})+(v.k?K.duong(300,80,340,80,{w:4,m:'#6d4c41'}):K.duong(300,80,334,58,{w:4,m:'#6d4c41'}))+K.chu(320,48,'Công tắc '+(v.k?'đóng':'mở'),{c:12,dam:1});
  /* bóng đèn */
  if(sang>0)s+=K.tron(520,165,32+sang*18,{f:`rgba(255,241,118,${0.25+0.3*sang})`,m:'none'});s+=K.tron(520,160,22,{f:sang>0?mix('#fff59d','#ffeb3b',sang):'#eceff1',m:'#757575',w:2})+R(K,510,180,20,20,{f:'#9e9e9e',m:'#616161'})+P('M512 168 Q 516 150 520 168 Q 524 150 528 168','none','#5d4037',1.5);
  s+=K.chu(575,165,sang>0?(v.p===2?'sáng mạnh':'sáng'):'tắt',{a:'start',c:13,dam:1,m:sang>0?'#f57f17':'#757575'});
  if(kin){const path=[[pe,260],[520,260],[520,80],[100,80],[100,260],[110,260]];let Ls=[];let tot=0;for(let i=0;i<path.length-1;i++){const l=Math.hypot(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]);Ls.push(l);tot+=l}
   for(let k=0;k<18;k++){let d=((k/18)*tot+t*60*v.p)%tot,i=0;while(d>Ls[i]){d-=Ls[i];i++}const a=path[i],b=path[i+1],f=d/Ls[i];s+=K.tron(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,3,{f:'#ff7043',m:'none'})}}
  s+=K.chu(310,315,kin?'Mạch kín → có dòng điện → đèn sáng':'Mạch hở → không có dòng điện → đèn tắt',{c:14,dam:1,m:kin?'#2e7d32':'#c62828'});return s},
 so:v=>{const kin=v.k&&!v.d;return [['Mạch điện',kin?'kín':'hở'],['Dòng điện',kin?'có':'không'],['Bóng đèn',kin?(v.p===2?'sáng mạnh':'sáng'):'tắt'],['Số pin',String(v.p)]]},
 gv:G('Lắp được (ảo) mạch điện đơn giản; giải thích được mạch kín, mạch hở và vai trò của công tắc.',['Muốn đèn sáng, mạch điện cần những bộ phận nào?','Công tắc có tác dụng gì?','Vì sao dây bị đứt thì đèn tắt?','Dùng 2 pin thì đèn sáng thế nào?'],['Bước 1: Giới thiệu các bộ phận của mạch.','Bước 2: Đóng/mở công tắc, quan sát.','Bước 3: Làm đứt dây, tăng số pin; nhận xét.','Bước 4: HS vẽ sơ đồ mạch điện vào vở; lưu ý không thí nghiệm với điện lưới.'],['Mạch hở thì đèn sáng hay tắt? (tắt)','Bộ phận nào dùng để đóng, ngắt mạch điện? (công tắc)'])});

them(phanLoai({id:'m2kh_k5_chatdot',mon:KH,lop:[5],bai:'Bài 10',ten:'Chất đốt ở thể rắn, lỏng, khí',
 mota:'Kéo từng chất đốt vào cột thể của nó rồi bấm Kiểm tra. Chất đốt rắn: củi, than, rơm rạ…; lỏng: xăng, dầu hoả, dầu diesel…; khí: khí gas (khí hoá lỏng), khí sinh học (biogas). Sử dụng chất đốt cần an toàn, tiết kiệm, hạn chế ô nhiễm.',
 nhom:[['Thể rắn','#efebe9'],['Thể lỏng','#fff8e1'],['Thể khí','#e3f2fd']],
 the:[['Củi',0],['Than đá',0],['Rơm, rạ',0],['Than tổ ong',0],['Xăng',1],['Dầu hoả',1],['Dầu diesel',1],['Khí gas',2],['Khí sinh học (biogas)',2]],
 gv:G('Kể được tên một số chất đốt ở thể rắn, lỏng, khí; nêu được cách sử dụng chất đốt an toàn, tiết kiệm.',['Gia đình em dùng chất đốt gì để nấu ăn?','Khí sinh học được tạo ra từ đâu?','Sử dụng bếp gas cần chú ý gì để an toàn?'],['Bước 1: HS kể chất đốt đã biết.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra.','Bước 4: Thảo luận an toàn cháy nổ, khí than.'],['Xăng là chất đốt ở thể nào? (lỏng)','Khí gas là chất đốt ở thể nào? (khí)'])}));

/* Bài 10 – đun nước tiết kiệm chất đốt */
them({id:'m2kh_k5_dunnuoc',mon:KH,lop:[5],bai:'Bài 10',ten:'Đun nước tiết kiệm chất đốt',
 mota:'Chọn có đậy vung hay không, cỡ lửa vừa (vừa đáy nồi) hay to (tràn ra ngoài đáy) rồi bấm Chạy để đun 1 lít nước. Đậy vung và để lửa vừa đáy nồi giúp nước sôi nhanh hơn, tốn ít gas hơn; lửa tràn ra ngoài đáy nồi chỉ làm nóng không khí xung quanh, lãng phí chất đốt.',
 kt:[620,330],hoatHinh:true,tham:{vung:{min:0,max:1,buoc:1,mac:0,ten:'Đậy vung (0/1)'},lua:{min:1,max:2,buoc:1,mac:2,ten:'Cỡ lửa (1 vừa, 2 to tràn)'}},
 trangthai:()=>({T:25,ph:0,gas:0}),khiDoi:(v,st)=>{st.T=25;st.ph=0;st.gas=0},
 buoc:(v,st,dt)=>{if(st.T>=100)return;const q=v.lua===1?1:1.35,hs=v.lua===1?0.6:0.48,mat=v.vung?0.88:0.7;const dT=dt*2*q*hs*mat*24;st.T=Math.min(100,st.T+dT);st.ph+=dt*2;st.gas+=dt*2*q},
 ve:(v,st,t,K)=>{let s='';const cx=200;s+=R(K,cx-110,260,220,20,{f:'#424242',m:'none'});const w=v.lua===1?70:120;for(let i=0;i<7;i++){const x=cx-w+i*(2*w/6);s+=P(`M${x-10} 260 Q ${x} ${230-6*Math.sin(t*9+i)} ${x+10} 260 Z`,'#42a5f5','#1565c0',1)}
  s+=P(`M${cx-80} 150 L${cx+80} 150 L${cx+72} 250 L${cx-72} 250 Z`,'#b0bec5','#546e7a',2)+R(K,cx-76,170,152,78,{f:mix('#b3e5fc','#ef9a9a',(st.T-25)/75),m:'none'});
  if(v.vung)s+=P(`M${cx-86} 150 Q ${cx} 118 ${cx+86} 150 Z`,'#90a4ae','#455a64',2)+K.tron(cx,128,6,{f:'#455a64',m:'none'});
  else if(st.T>60)for(let i=0;i<6;i++){const ph=(t*0.7+i/6)%1;s+=op(1-ph,P(`M${cx-50+i*20} ${150-ph*60} q 6 -8 0 -16 q -6 -8 0 -16`,'none','#b0bec5',2))}
  if(st.T>=100)for(let i=0;i<10;i++)s+=K.tron(cx-60+rd(i)*120,180+((t*80+i*13)%60),3,{f:'#fff',m:'#0288d1',w:0.8});
  s+=K.chu(cx,40,st.T>=100?'Nước đã sôi sau '+so(st.ph,1)+' phút':'Nhiệt độ nước: '+so(st.T,0)+' °C',{c:15,dam:1,m:st.T>=100?'#c62828':'#37474f'});
  s+=R(K,380,50,220,220,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(490,72,'So sánh 4 cách đun',{c:13,dam:1});
  [[1,1],[1,0],[2,1],[2,0]].forEach(([l,vu],i)=>{const q=l===1?1:1.35,hs=l===1?0.6:0.48,mat=vu?0.88:0.7,tp=75/(q*hs*mat*24),gas=tp*q;s+=K.chu(392,100+i*42,(l===1?'Lửa vừa':'Lửa to tràn')+', '+(vu?'có vung':'không vung'),{a:'start',c:11,dam:l===v.lua&&vu===v.vung?1:0,m:l===v.lua&&vu===v.vung?'#c62828':'#37474f'})+K.chu(392,116+i*42,'sôi sau '+so(tp,1)+' phút – gas: '+so(gas,1)+' phần',{a:'start',c:11})});return s},
 so:(v,st)=>[['Đậy vung',v.vung?'có':'không'],['Cỡ lửa',v.lua===1?'vừa đáy nồi':'to, tràn ra ngoài'],['Thời gian',so(st.ph,1)+' phút'],['Gas đã dùng',so(st.gas,1)+' phần']],
 gv:G('Nêu được cách sử dụng chất đốt tiết kiệm khi đun nấu.',['Vì sao đậy vung giúp nước nhanh sôi hơn?','Lửa to tràn ra ngoài đáy nồi có làm nước sôi nhanh hơn nhiều không? Vì sao lãng phí?','Ở nhà em có thể tiết kiệm gas bằng cách nào?'],['Bước 1: HS dự đoán cách đun tiết kiệm nhất.','Bước 2: Chạy lần lượt 4 cách, ghi thời gian và lượng gas.','Bước 3: So sánh bảng, rút ra kết luận.','Bước 4: Liên hệ: tắt bếp khi xong, dùng nồi vừa cỡ lửa.'],['Đun nước có nên đậy vung không? (có, để đỡ mất nhiệt)','Lửa nên để thế nào? (vừa đáy nồi, không tràn ra ngoài)'])});

/* Bài 11 – pin mặt trời */
them({id:'m2kh_k5_pinmt',mon:KH,lop:[5],bai:'Bài 11',ten:'Pin mặt trời biến ánh sáng thành điện',
 mota:'Kéo thanh trượt độ cao của Mặt Trời và lượng mây. Tấm pin mặt trời nhận ánh sáng tạo ra điện làm quạt quay. Ánh sáng càng mạnh, chiếu càng thẳng góc vào tấm pin thì điện tạo ra càng nhiều; trời nhiều mây, điện giảm; ban đêm không tạo ra điện.',
 kt:[620,330],hoatHinh:true,tham:{g:{min:0,max:90,buoc:5,mac:60,ten:'Độ cao Mặt Trời',dv:'°'},m:{min:0,max:100,buoc:10,mac:0,ten:'Mây che',dv:'%'}},
 ve:(v,st,t,K)=>{const a=v.g*Math.PI/180,P0=Math.max(0,Math.sin(a+Math.PI/6))*(v.g>0?1:0)*(1-0.8*v.m/100);let s=R(K,0,0,620,330,{f:v.g<5?'#263238':mix('#90caf9','#b0bec5',v.m/100),m:'none'})+R(K,0,270,620,60,{f:'#8bc34a',m:'none'});
  const sx=310-230*Math.cos(a),sy=260-200*Math.sin(a);if(v.g>0)s+=mtroi(K,sx,sy,22);if(v.m>0)s+=may(K,sx+10,sy+10,0.8+v.m/80,'#eceff1');
  s+=gt(330,230,-30,R(K,-70,-6,140,12,{f:'#1a237e',m:'#90a4ae'})+[-50,-25,0,25,50].map(x=>K.duong(x,-6,x,6,{m:'#90a4ae',w:1})).join(''))+que(330,236,330,270,'#616161',4);
  if(P0>0.02)for(let i=0;i<4;i++)s+=K.mui(sx+i*6,sy+20,330-40+i*25,222-i*14,`rgba(255,213,79,${0.4+0.5*P0})`,2);
  s+=que(380,250,470,250,'#e53935',2)+que(470,250,470,200,'#e53935',2);const ang=(t*720*P0)%360;s+=gt(470,190,ang,[0,120,240].map(d=>`<ellipse cx="0" cy="-18" rx="7" ry="18" fill="#4fc3f7" stroke="#0277bd" stroke-width="1" transform="rotate(${d})"/>`).join('')+K.tron(0,0,5,{f:'#37474f',m:'none'}))+que(470,200,470,268,'#616161',4);
  s+=R(K,440,20,170,60,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(525,40,'Điện tạo ra',{c:12,dam:1})+thanh(K,455,52,140,P0,'#fbc02d');return s},
 so:v=>{const a=v.g*Math.PI/180,P0=Math.max(0,Math.sin(a+Math.PI/6))*(v.g>0?1:0)*(1-0.8*v.m/100);return [['Độ cao Mặt Trời',v.g+'°'],['Mây che',v.m+'%'],['Điện tạo ra (tương đối)',so(P0*100,0)+'%'],['Quạt',P0>0.5?'quay nhanh':P0>0.05?'quay chậm':'đứng yên']]},
 gv:G('Nêu được ví dụ sử dụng năng lượng mặt trời (pin mặt trời, phơi, sưởi…) và ưu điểm của nguồn năng lượng này.',['Vì sao buổi trưa pin tạo ra nhiều điện hơn buổi sáng sớm?','Trời nhiều mây ảnh hưởng thế nào?','Năng lượng mặt trời có ưu điểm gì so với chất đốt?','Kể nơi em thấy có lắp pin mặt trời.'],['Bước 1: Đặt Mặt Trời 10°, 45°, 90°; đọc lượng điện.','Bước 2: Tăng mây che, nhận xét.','Bước 3: Đặt 0° (ban đêm) – không có điện.','Bước 4: Thảo luận ưu điểm: sạch, không cạn kiệt.'],['Pin mặt trời biến năng lượng gì thành điện? (ánh sáng mặt trời)','Ban đêm pin mặt trời có tạo ra điện không? (không)'])});

/* Bài 11 – năng lượng gió, nước chảy */
them({id:'m2kh_k5_giunuoc',mon:KH,lop:[5],bai:'Bài 11',ten:'Năng lượng gió, nước chảy làm quay tua-bin phát điện',
 mota:'Chọn nguồn năng lượng (gió hoặc nước chảy) và kéo thanh trượt độ mạnh rồi bấm Chạy. Gió hay dòng nước chảy làm cánh quạt (tua-bin) quay, máy phát biến chuyển động quay thành điện làm sáng đèn. Gió càng mạnh, nước chảy càng mạnh thì tua-bin quay càng nhanh, điện càng nhiều.',
 kt:[620,330],hoatHinh:true,tham:{n:{min:1,max:2,buoc:1,mac:1,ten:'Nguồn (1 gió, 2 nước)'},m:{min:0,max:10,buoc:1,mac:6,ten:'Độ mạnh'}},
 trangthai:()=>({g:0}),buoc:(v,st,dt)=>{st.g+=dt*v.m*90},
 ve:(v,st,t,K)=>{const f=v.m/10;let s='';if(v.n===1){s+=R(K,0,0,620,330,{f:'#e3f2fd',m:'none'})+R(K,0,280,620,50,{f:'#aed581',m:'none'});for(let i=0;i<v.m*2;i++){const ph=(t*(0.4+f)+rd(i))%1;s+=K.duong(ph*620-60,40+rd(i+2)*200,ph*620-20,40+rd(i+2)*200,{m:'#90a4ae',w:1.5})}
   s+=P('M216 280 L224 110 L236 110 L244 280 Z','#eceff1','#90a4ae',1.5);s+=gt(230,105,st.g%360,[0,120,240].map(d=>`<path d="M0 0 L-8 -90 L6 -90 Z" fill="#fff" stroke="#78909c" stroke-width="1.2" transform="rotate(${d})"/>`).join('')+K.tron(0,0,8,{f:'#cfd8dc',m:'#607d8b'}))}
  else{s+=R(K,0,0,620,330,{f:'#e8f5e9',m:'none'})+P('M0 120 L180 120 L180 330 L0 330 Z','#8d6e63')+R(K,0,80,180,40,{f:'#4fc3f7',m:'none'});const hh=40+f*180;s+=R(K,180,120-0,40,180,{f:'#4fc3f7',m:'none'})+K.chu(90,70,'Hồ chứa nước',{c:12,dam:1});
   for(let i=0;i<v.m*2;i++){const ph=(t*(0.5+f)+rd(i))%1;s+=K.duong(190+rd(i)*20,120+ph*170,190+rd(i)*20,130+ph*170,{m:'#e1f5fe',w:1.5})}
   s+=gt(230,282,st.g%360,[0,60,120,180,240,300].map(d=>`<rect x="-6" y="-40" width="12" height="34" fill="#ffb74d" stroke="#e65100" stroke-width="1" transform="rotate(${d})"/>`).join('')+K.tron(0,0,8,{f:'#ffcc80',m:'#e65100'}))}
  s+=R(K,330,120,80,50,{f:'#90a4ae',m:'#455a64',r:6})+K.chu(370,150,'máy phát',{c:11,dam:1})+K.duong(238,v.n===1?105:282,330,145,{m:'#455a64',w:3});
  s+=que(410,145,500,145,'#e53935',2);if(f>0)s+=K.tron(520,140,26+f*20,{f:`rgba(255,241,118,${0.2+0.4*f})`,m:'none'});s+=K.tron(520,135,18,{f:f>0?mix('#fff9c4','#ffeb3b',f):'#eceff1',m:'#757575',w:2})+R(K,512,152,16,14,{f:'#9e9e9e',m:'#616161'});
  s+=K.chu(470,40,v.n===1?'Năng lượng gió':'Năng lượng nước chảy',{c:15,dam:1})+K.chu(470,62,'→ chuyển động quay → điện → ánh sáng',{c:12,m:'#455a64'});return s},
 so:v=>[['Nguồn',v.n===1?'gió':'nước chảy'],['Độ mạnh',String(v.m)],['Tua-bin',v.m===0?'đứng yên':v.m>6?'quay nhanh':'quay chậm'],['Đèn',v.m===0?'tắt':v.m>6?'sáng mạnh':'sáng yếu']],
 gv:G('Nêu được ví dụ sử dụng năng lượng gió, năng lượng nước chảy trong đời sống, sản xuất (phát điện, thuyền buồm, cối xay, bè trôi…).',['Vì sao cánh quạt gió quay được?','Nhà máy thuỷ điện cần hồ chứa nước ở trên cao để làm gì?','Gió yếu thì lượng điện thay đổi thế nào?','Nước ta có nhà máy thuỷ điện, điện gió nào em biết?'],['Bước 1: Chọn gió, thay đổi độ mạnh, quan sát đèn.','Bước 2: Chọn nước chảy, làm tương tự.','Bước 3: HS mô tả chuỗi chuyển hoá năng lượng.','Bước 4: Thảo luận ưu, nhược điểm của điện gió, thuỷ điện.'],['Tua-bin gió biến năng lượng gió thành gì? (điện)','Kể một ứng dụng của năng lượng nước chảy. (thuỷ điện, bè trôi, cọn nước)'])});

/* Bài 13 – cấu tạo hoa */
const hinhHoa=(K)=>{let s=R(K,0,0,640,400,{f:'#fffde7',m:'none'});const cx=320,cy=250;
 s+=que(cx,395,cx,cy+50,'#558b2f',8);s+=P(`M${cx-70} ${cy+40} Q ${cx-60} ${cy+70} ${cx} ${cy+55} Q ${cx+60} ${cy+70} ${cx+70} ${cy+40} Q ${cx} ${cy+46} ${cx-70} ${cy+40} Z`,'#7cb342','#33691e',1.5);
 [-1,1].forEach(sd=>s+=P(`M${cx} ${cy+40} Q ${cx+sd*150} ${cy+20} ${cx+sd*160} ${cy-100} Q ${cx+sd*90} ${cy-40} ${cx+sd*20} ${cy+30} Z`,'#f48fb1','#ad1457',1.5));
 s+=E(cx,cy+20,30,24,'#a5d6a7','#2e7d32',1.5)+P(`M${cx-6} ${cy+10} L${cx-5} ${cy-90} L${cx+5} ${cy-90} L${cx+6} ${cy+10} Z`,'#c5e1a5','#558b2f',1.2)+E(cx,cy-96,12,8,'#aed581','#558b2f',1.2);
 for(let i=0;i<3;i++)s+=E(cx-10+i*10,cy+22+ (i%2)*4,4,5,'#fff9c4','#9e9d24',1);
 [-1,1].forEach(sd=>{for(let k=0;k<2;k++){const x=cx+sd*(30+k*22),y=cy-60+k*18;s+=que(cx+sd*14,cy+20,x,y,'#f9a825',2)+E(x,y-6,6,10,'#ffb300','#e65100',1)}});return s};
them(ganNhan({id:'m2kh_k5_cautaohoa',mon:KH,lop:[5],bai:'Bài 13',ten:'Các bộ phận của hoa',
 mota:'Kéo tên bộ phận vào đúng ô chỉ trên hình hoa (hình cắt dọc) rồi bấm Kiểm tra. Hoa thường có cuống, đài, cánh hoa, nhị và nhuỵ. Nhị là cơ quan sinh sản đực (bao phấn chứa hạt phấn); nhuỵ là cơ quan sinh sản cái (đầu nhuỵ, vòi nhuỵ, bầu nhuỵ chứa noãn).',
 kt:[640,400],khay:{x:8,y:8,w:624},hinh:hinhHoa,
 nhan:[['Cánh hoa',90,150,190,185],['Nhị (bao phấn)',560,150,368,185],['Đầu nhuỵ',560,90,333,154],['Bầu nhuỵ',560,300,345,270],['Đài hoa',90,310,262,295],['Cuống hoa',440,370,325,370]],
 gv:G('Chỉ và nói được tên các bộ phận của hoa; xác định cơ quan sinh sản đực (nhị) và cái (nhuỵ).',['Hoa gồm những bộ phận nào?','Bộ phận nào chứa hạt phấn?','Bầu nhuỵ chứa gì? Sau này phát triển thành gì?','Hoa nào có cả nhị và nhuỵ?'],['Bước 1: HS quan sát hình cắt dọc của hoa.','Bước 2: Kéo nhãn vào ô.','Bước 3: Kiểm tra; GV chốt nhị – đực, nhuỵ – cái.','Bước 4: Quan sát hoa thật (hoa dâm bụt, hoa bưởi) nếu có.'],['Cơ quan sinh sản đực của hoa là gì? (nhị)','Cơ quan sinh sản cái của hoa là gì? (nhuỵ)'])}));

/* Bài 13 – thụ phấn, thụ tinh, tạo quả và hạt */
them({id:'m2kh_k5_thuphan',mon:KH,lop:[5],bai:'Bài 13',ten:'Từ hoa đến quả: thụ phấn, thụ tinh, tạo hạt',
 mota:'Bấm Chạy để xem: ong đậu vào hoa, mang hạt phấn từ nhị dính sang đầu nhuỵ (thụ phấn). Hạt phấn nảy mầm, kết hợp với noãn trong bầu nhuỵ (thụ tinh) tạo thành hợp tử, phát triển thành phôi. Bầu nhuỵ lớn dần thành quả, noãn phát triển thành hạt chứa phôi; cánh hoa héo rụng.',
 kt:[620,330],hoatHinh:true,trangthai:()=>({p:0}),buoc:(v,st,dt)=>{st.p=Math.min(10,st.p+dt*2.5)},
 ve:(v,st,t,K)=>{const p=st.p,cx=330,cy=210;let s=R(K,0,0,620,330,{f:'#f1f8e9',m:'none'});
  s+=que(cx,330,cx,cy+40,'#558b2f',7);const qua=cl((p-6)/4,0,1),canh=1-cl((p-5)/2,0,1);
  if(canh>0)[-1,1].forEach(sd=>s+=op(canh,P(`M${cx} ${cy+30} Q ${cx+sd*120} ${cy+10} ${cx+sd*120} ${cy-80} Q ${cx+sd*60} ${cy-30} ${cx+sd*15} ${cy+25} Z`,'#f48fb1','#ad1457',1.2)));
  const r=22+qua*48;s+=E(cx,cy+15-qua*10,r,r*0.85,mix('#a5d6a7','#ff9800',qua),'#2e7d32',1.5);
  const non=[[-8,cy+12],[0,cy+20],[8,cy+12]];non.forEach(([dx,y],i)=>{const hat=p>4.5;s+=E(cx+dx*(1+qua*1.8),y-qua*10+ (i===1?qua*8:0),3+qua*5,4+qua*6,hat?'#795548':'#fff9c4',hat?'#3e2723':'#9e9d24',1)});
  if(qua<0.6){s+=P(`M${cx-5} ${cy} L${cx-4} ${cy-80} L${cx+4} ${cy-80} L${cx+5} ${cy} Z`,'#c5e1a5','#558b2f',1)+E(cx,cy-86,10,7,'#aed581','#558b2f',1);[-1,1].forEach(sd=>s+=que(cx+sd*10,cy+5,cx+sd*44,cy-60,'#f9a825',2)+E(cx+sd*44,cy-66,5,9,'#ffb300','#e65100',1))}
  /* ong */
  if(p<3.2){const bx=p<1?100+p*180:p<2?280+ (p-1)*10:290+(p-2)*30,by=p<1?80+p*20:p<2?100-Math.sin((p-1)*Math.PI)*6:105;s+=E(bx,by,14,9,'#fdd835','#212121',1.2)+que(bx-6,by-8,bx-6,by+8,'#212121',2)+que(bx+2,by-8,bx+2,by+8,'#212121',2)+E(bx-4,by-14,8,5,'rgba(255,255,255,.8)','#90a4ae',1)+E(bx+6,by-14,8,5,'rgba(255,255,255,.8)','#90a4ae',1);for(let i=0;i<4;i++)s+=K.tron(bx-6+i*4,by+10,1.8,{f:'#ffb300',m:'none'})}
  if(p>=2&&p<4.5){for(let i=0;i<4;i++)s+=K.tron(cx-4+i*3,cy-92,1.8,{f:'#ffb300',m:'none'});if(p>3)s+=que(cx,cy-86,cx,cy-86+ (p-3)/1.5*90,'#ff7043',1.5)}
  const gd=p<2?'1. Ong bay tới hoa, hút mật':p<3.2?'2. Hạt phấn dính lên đầu nhuỵ: THỤ PHẤN':p<4.6?'3. Hạt phấn nảy mầm, kết hợp với noãn: THỤ TINH':p<6?'4. Hợp tử phát triển thành phôi; cánh hoa héo':'5. Bầu nhuỵ thành QUẢ, noãn thành HẠT';
  s+=nhanBox(K,310,30,gd,{w:440,c:14,dam:1,mc:'#4a148c'});return s},
 so:(v,st)=>[['Giai đoạn',st.p<2?'ong hút mật':st.p<3.2?'thụ phấn':st.p<4.6?'thụ tinh':st.p<6?'hình thành phôi':'tạo quả và hạt'],['Bầu nhuỵ','→ quả'],['Noãn','→ hạt (chứa phôi)'],['Vai trò của côn trùng','mang hạt phấn đến nhuỵ']],
 gv:G('Mô tả được sự thụ phấn, thụ tinh, hình thành hạt và quả ở thực vật có hoa.',['Thụ phấn là gì?','Ngoài côn trùng, hạt phấn còn được mang đi nhờ gì?','Sau thụ tinh, bầu nhuỵ và noãn phát triển thành gì?','Vì sao nhiều người nuôi ong trong vườn cây ăn quả?'],['Bước 1: Chạy toàn bộ, HS quan sát.','Bước 2: Chạy lại, dừng ở từng giai đoạn; HS gọi tên.','Bước 3: HS sắp xếp các giai đoạn vào sơ đồ.','Bước 4: Liên hệ thụ phấn nhờ gió (lúa, ngô) và nhờ con người.'],['Bầu nhuỵ phát triển thành gì? (quả)','Noãn phát triển thành gì? (hạt)'])});

/* Bài 14 – điều kiện nảy mầm của hạt và sự phát triển của cây con */
them({id:'m2kh_k5_naymam',mon:KH,lop:[5],bai:'Bài 14',ten:'Hạt nảy mầm cần những điều kiện gì?',
 mota:'Kéo các thanh trượt để cho hạt đậu có (1) hoặc không có (0) đủ nước (độ ẩm), không khí, nhiệt độ thích hợp rồi bấm Chạy theo dõi 10 ngày. Hạt chỉ nảy mầm khi đủ nước, không khí và nhiệt độ thích hợp: hạt trương lên, rễ mầm mọc trước, rồi thân mầm, lá mầm, lá thật – thành cây con.',
 kt:[620,330],hoatHinh:true,tham:{n:{min:0,max:1,buoc:1,mac:1,ten:'Đủ nước (ẩm)'},k:{min:0,max:1,buoc:1,mac:1,ten:'Có không khí'},t:{min:0,max:1,buoc:1,mac:1,ten:'Nhiệt độ thích hợp'}},
 trangthai:()=>({d:0}),khiDoi:(v,st)=>{st.d=0},buoc:(v,st,dt)=>{st.d=Math.min(10,st.d+dt*4)},
 ve:(v,st,t,K)=>{const ok=v.n&&v.k&&v.t,d=ok?st.d:Math.min(st.d,v.n?1.2:0)*0.5;let s=R(K,0,0,620,330,{f:'#fffde7',m:'none'});const cx=200,cy=250;
  s+=R(K,60,cy,280,60,{f:v.n?'#8d6e63':'#d7ccc8',m:'#5d4037'});if(!v.k)s+=R(K,60,cy-160,280,220,{f:'rgba(144,202,249,.25)',m:'#1565c0',w:2})+K.chu(200,cy-170,'ngập nước / không có không khí',{c:11,m:'#1565c0'});
  const tr=1+cl(d/1.5,0,1)*0.35;s+=E(cx,cy+12,16*tr,11*tr,'#f5deb3','#8d6e63',1.5);
  if(d>1.5){const rl=cl((d-1.5)/3,0,1)*45;s+=P(`M${cx} ${cy+20} q 4 ${rl/2} -2 ${rl}`,'none','#fafafa',3);for(let i=0;i<Math.round(rl/10);i++)s+=que(cx,cy+24+i*9,cx+ (i%2?8:-8),cy+30+i*9,'#eeeeee',1.2)}
  if(d>3){const h=cl((d-3)/4,0,1)*110;s+=P(`M${cx} ${cy+6} Q ${cx-6} ${cy-h*0.5} ${cx} ${cy-h}`,'none','#9ccc65',4);if(d>4.5){const f=cl((d-4.5)/2,0,1);s+=E(cx-12*f,cy-h+4,12*f,7*f,'#c5e1a5','#689f38',1)+E(cx+12*f,cy-h+4,12*f,7*f,'#c5e1a5','#689f38',1)}
   if(d>7){const f=cl((d-7)/3,0,1);[-1,1].forEach(sd=>s+=P(`M${cx} ${cy-h} q ${sd*20*f} ${-18*f} ${sd*36*f} ${-8*f} q ${-sd*16*f} ${14*f} ${-sd*36*f} ${8*f}`,'#66bb6a','#2e7d32',1))}}
  const gd=st.d===0?'Bấm Chạy để theo dõi':!ok?'Hạt không nảy mầm':d<1.5?'Hạt hút nước, trương lên':d<3?'Rễ mầm mọc ra':d<4.5?'Thân mầm vươn lên':d<7?'Hai lá mầm xoè ra':'Lá thật mọc – thành cây con';s+=nhanBox(K,200,30,gd,{w:300,c:14,dam:1,mc:ok?'#2e7d32':'#c62828'});
  s+=R(K,400,60,200,170,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(500,82,'Điều kiện',{c:13,dam:1});[['Nước (độ ẩm)',v.n],['Không khí',v.k],['Nhiệt độ thích hợp',v.t]].forEach(([a,b],i)=>s+=K.chu(412,112+i*30,a,{a:'start',c:12})+K.chu(588,112+i*30,b?'✓ có':'✗ không',{a:'end',c:12,dam:1,m:b?'#2e7d32':'#c62828'}));
  s+=K.chu(500,210,'Ngày '+so(st.d,0),{c:13,dam:1});return s},
 so:(v,st)=>[['Số ngày',so(st.d,0)],['Đủ điều kiện?',v.n&&v.k&&v.t?'đủ':'thiếu'],['Kết quả',v.n&&v.k&&v.t?(st.d>=7?'đã thành cây con':'đang nảy mầm'):'không nảy mầm'],['Bộ phận mọc trước','rễ mầm']],
 gv:G('Nêu được điều kiện để hạt nảy mầm và các giai đoạn phát triển của cây con từ hạt.',['Hạt nảy mầm cần những điều kiện gì?','Bộ phận nào của cây con mọc ra trước tiên?','Vì sao hạt ngâm quá lâu trong nước lại không nảy mầm?','Vì sao mùa đông lạnh, gieo hạt lâu nảy mầm?'],['Bước 1: Cho đủ 3 điều kiện, chạy 10 ngày; HS kể các giai đoạn.','Bước 2: Lần lượt bỏ từng điều kiện, quan sát.','Bước 3: Lập bảng kết quả.','Bước 4: HS gieo hạt đậu thật ở nhà, ghi nhật kí.'],['Hạt nảy mầm cần gì? (nước, không khí, nhiệt độ thích hợp)','Rễ mầm hay thân mầm mọc trước? (rễ mầm)'])});

them(phanLoai({id:'m2kh_k5_caymoc',mon:KH,lop:[5],bai:'Bài 14',ten:'Cây con mọc lên từ bộ phận nào của cây mẹ?',
 mota:'Kéo mỗi cây vào cột bộ phận có thể mọc thành cây con rồi bấm Kiểm tra. Cây con có thể mọc lên từ hạt, hoặc từ một số bộ phận của cây mẹ như thân, rễ, lá.',
 nhom:[['Từ hạt','#fff8e1'],['Từ thân (cành)','#e8f5e9'],['Từ rễ','#efebe9'],['Từ lá','#e3f2fd']],
 the:[['Cây đậu',0],['Cây ngô',0],['Cây bưởi',0],['Cây mía',1],['Cây sắn (khoai mì)',1],['Rau ngót',1],['Khoai lang (củ)',2],['Cây lá bỏng',3]],
 gv:G('Nêu được cây con có thể mọc lên từ hạt hoặc từ một số bộ phận của cây mẹ (thân, rễ, lá).',['Người ta trồng mía bằng bộ phận nào?','Cây lá bỏng mọc cây con ở đâu?','Trồng cây từ thân, rễ, lá có ưu điểm gì?'],['Bước 1: HS kể cách trồng các cây ở gia đình.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra, quan sát vật thật (đoạn mía, củ khoai lang, lá bỏng).','Bước 4: Thực hành giâm cành rau ngót.'],['Mía trồng bằng gì? (đoạn thân)','Cây lá bỏng mọc cây con từ đâu? (mép lá)'])}));

them(phanLoai({id:'m2kh_k5_detrungdecon',mon:KH,lop:[5],bai:'Bài 15',ten:'Động vật đẻ trứng hay đẻ con?',
 mota:'Kéo mỗi con vật vào cột phù hợp rồi bấm Kiểm tra. Có loài đẻ trứng (trứng nở thành con non), có loài đẻ con (con non phát triển trong bụng mẹ). Cá heo, cá voi, dơi sống dưới nước hoặc biết bay nhưng đều đẻ con.',
 nhom:[['Đẻ trứng','#fff8e1'],['Đẻ con','#fce4ec']],
 the:[['Gà',0],['Vịt',0],['Cá chép',0],['Ếch',0],['Rùa',0],['Bướm',0],['Chó',1],['Mèo',1],['Bò',1],['Cá heo',1],['Dơi',1],['Lợn',1]],
 gv:G('Phân biệt được động vật đẻ trứng và động vật đẻ con qua ví dụ.',['Con non của loài đẻ trứng phát triển ở đâu?','Cá heo sống dưới nước, đẻ trứng hay đẻ con?','Kể tên 3 con vật đẻ trứng, 3 con vật đẻ con.'],['Bước 1: HS kể con vật quen thuộc.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra, thảo luận cá heo, dơi.','Bước 4: Trò chơi: GV nói tên con vật, HS giơ thẻ Đẻ trứng/Đẻ con.'],['Gà đẻ trứng hay đẻ con? (đẻ trứng)','Dơi đẻ trứng hay đẻ con? (đẻ con)'])}));

/* Bài 16 – vòng đời */
const VD={1:['Ếch',['Trứng','Nòng nọc','Nòng nọc có chân','Ếch con','Ếch trưởng thành'],'#66bb6a'],2:['Bướm',['Trứng','Sâu (ấu trùng)','Nhộng','Bướm trưởng thành'],'#ab47bc'],3:['Muỗi',['Trứng','Ấu trùng (bọ gậy)','Nhộng (cung quăng)','Muỗi trưởng thành'],'#78909c'],4:['Gà',['Trứng','Gà con','Gà trưởng thành'],'#ff8f00']};
const veGd=(K,loai,i,x,y)=>{let s='';const c=VD[loai][2];
 if(i===0){for(let k=0;k<5;k++)s+=K.tron(x-14+ (k%3)*12,y-4+Math.floor(k/3)*10,loai===4?0:5,{f:'#fffde7',m:'#9e9d24',w:1});if(loai===4)s+=E(x,y,14,18,'#fff8e1','#bcaaa4',1.5);return s}
 const last=i===VD[loai][1].length-1;
 if(loai===1){if(i<=2){s+=E(x-4,y,11,8,'#455a64')+P(`M${x+6} ${y} q 14 -6 22 2`,'none','#455a64',3);if(i===2)s+=que(x+2,y+6,x+6,y+14,'#455a64',2)}else{const sc=last?1.3:0.8;s+=E(x,y,16*sc,10*sc,c,'#2e7d32',1.2)+K.tron(x-8*sc,y-8*sc,3,{f:'#fff',m:'#000',w:1})+K.tron(x+8*sc,y-8*sc,3,{f:'#fff',m:'#000',w:1})+que(x-12*sc,y+6,x-22*sc,y+12,'#2e7d32',3)+que(x+12*sc,y+6,x+22*sc,y+12,'#2e7d32',3)}}
 else if(loai===2){if(i===1){for(let k=0;k<6;k++)s+=K.tron(x-15+k*6,y,5,{f:'#9ccc65',m:'#558b2f',w:1})}else if(i===2)s+=E(x,y,8,16,'#a1887f','#5d4037',1.2);else{s+=E(x-10,y-6,12,10,'#ce93d8','#6a1b9a',1)+E(x+10,y-6,12,10,'#ce93d8','#6a1b9a',1)+E(x-8,y+8,8,7,'#e1bee7','#6a1b9a',1)+E(x+8,y+8,8,7,'#e1bee7','#6a1b9a',1)+que(x,y-12,x,y+12,'#4a148c',3)}}
 else if(loai===3){if(i===1)s+=P(`M${x-14} ${y-6} L${x+14} ${y+6}`,'none','#546e7a',3)+K.tron(x-14,y-6,3,{f:'#546e7a',m:'none'});else if(i===2)s+=P(`M${x-8} ${y-8} a 10 10 0 1 1 0 16`,'none','#546e7a',4);else s+=que(x-10,y,x+10,y,'#37474f',3)+E(x-2,y-7,9,3,'rgba(200,200,200,.8)','#90a4ae',1)+E(x+4,y-7,9,3,'rgba(200,200,200,.8)','#90a4ae',1)+que(x-8,y,x-14,y+8,'#37474f',1)+que(x+6,y,x+12,y+8,'#37474f',1)}
 else{const sc=last?1.4:0.8;s+=E(x,y,14*sc,11*sc,last?'#ffcc80':'#fff59d','#e65100',1.2)+K.tron(x+12*sc,y-9*sc,6*sc,{f:last?'#ffcc80':'#fff59d',m:'#e65100',w:1})+P(`M${x+17*sc} ${y-9*sc} l 5 2 l -5 2 Z`,'#ff6f00');if(last)s+=P(`M${x+8*sc} ${y-16*sc} q 4 -6 8 0`,'#e53935','#e53935',1)}
 return s};
them({id:'m2kh_k5_vongdoi',mon:KH,lop:[5],bai:'Bài 16',ten:'Vòng đời của một số động vật',
 mota:'Chọn con vật rồi bấm Chạy: con trỏ đi lần lượt qua các giai đoạn trong vòng đời. Ếch: trứng → nòng nọc → ếch con → ếch trưởng thành; bướm, muỗi: trứng → ấu trùng → nhộng → con trưởng thành; gà: trứng → gà con → gà trưởng thành. Ấu trùng, nhộng của muỗi sống trong nước, nên diệt nơi nước đọng để phòng bệnh.',
 kt:[620,360],hoatHinh:true,tham:{l:{min:1,max:4,buoc:1,mac:1,ten:'Con vật (1 ếch, 2 bướm, 3 muỗi, 4 gà)'}},
 ve:(v,st,t,K)=>{const D=VD[v.l],n=D[1].length,cx=310,cy=195,Rx=210,Ry=115;let s='';const k=Math.floor(t*0.8)%n;
  s+=E(cx,cy,Rx,Ry,'none','#cfd8dc',2);for(let i=0;i<n;i++){const a=-Math.PI/2+(i+0.5)*2*Math.PI/n;s+=K.mui(cx+Rx*Math.cos(a-0.12),cy+Ry*Math.sin(a-0.12),cx+Rx*Math.cos(a+0.12),cy+Ry*Math.sin(a+0.12),'#90a4ae',2)}
  for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n,x=cx+Rx*Math.cos(a),y=cy+Ry*Math.sin(a),on=i===k&&t>0;s+=K.tron(x,y,32,{f:on?'#fff9c4':'#fff',m:on?'#f57f17':'#90a4ae',w:on?3:1.5})+veGd(K,v.l,i,x,y);s+=K.chu(x,y+48,(i+1)+'. '+D[1][i],{c:12,dam:1,m:on?'#e65100':'#37474f'})}
  s+=K.chu(cx,cy+6,'Vòng đời của '+D[0].toLowerCase(),{c:16,dam:1,m:D[2]});return s},
 so:(v,st,t)=>{const D=VD[v.l],n=D[1].length,k=Math.floor(t*0.8)%n;return [['Con vật',D[0]],['Số giai đoạn',String(n)],['Đang xem',t>0?D[1][k]:'bấm Chạy'],['Con non giống bố mẹ?',v.l===4?'gần giống':'khác hẳn']]},
 gv:G('Vẽ/sắp xếp được sơ đồ vòng đời của một số động vật; vận dụng hiểu biết về vòng đời muỗi để phòng bệnh.',['Nòng nọc sống ở đâu? Thở bằng gì khác ếch trưởng thành?','Giai đoạn nào của bướm gây hại cho cây trồng?','Vì sao phải lật úp các vật chứa nước đọng?','Con non của gà và con non của ếch khác nhau thế nào?'],['Bước 1: Chọn ếch, Chạy, HS đọc tên từng giai đoạn.','Bước 2: Lần lượt xem bướm, muỗi, gà; so sánh số giai đoạn.','Bước 3: HS tự vẽ vòng đời một con vật.','Bước 4: Liên hệ diệt bọ gậy, bắt sâu bảo vệ rau.'],['Vòng đời bướm gồm những giai đoạn nào? (trứng – sâu – nhộng – bướm)','Ấu trùng muỗi sống ở đâu? (trong nước)'])});

them(trinhTu({id:'m2kh_k5_xepvongdoi',mon:KH,lop:[5],bai:'Bài 16',ten:'Sắp xếp vòng đời của ếch',
 mota:'Kéo các thẻ vào ô 1 → 5 theo đúng thứ tự trong vòng đời của ếch rồi bấm Kiểm tra. Ếch đẻ trứng dưới nước, trứng nở thành nòng nọc có đuôi, nòng nọc mọc chân, rụng đuôi thành ếch con rồi lớn lên thành ếch trưởng thành.',
 buoc:['Trứng','Nòng nọc','Nòng nọc có chân','Ếch con','Ếch trưởng thành'],vong:true,cw:140,R:[230,105],
 gv:G('Sắp xếp đúng các giai đoạn trong vòng đời của ếch.',['Ếch đẻ trứng ở đâu?','Nòng nọc khác ếch trưởng thành ở điểm nào?','Vì sao gọi là "vòng" đời?'],['Bước 1: HS quan sát thẻ.','Bước 2: Kéo vào ô theo vòng.','Bước 3: Kiểm tra, đọc lại vòng đời.','Bước 4: So sánh với vòng đời của gà.'],['Sau nòng nọc có chân là giai đoạn nào? (ếch con)','Vòng đời ếch bắt đầu từ đâu? (trứng)'])}));

/* Bài 18 – vi khuẩn sinh sản nhanh */
them({id:'m2kh_k5_vikhuan',mon:KH,lop:[5],bai:'Bài 18',ten:'Vi khuẩn sinh sôi nhanh như thế nào?',
 mota:'Chọn nhiệt độ bảo quản thức ăn rồi bấm Chạy. Vi khuẩn rất nhỏ, chỉ thấy qua kính hiển vi; ở nhiệt độ ấm (khoảng 30–40 °C) cứ khoảng 20–30 phút một vi khuẩn có thể phân chia thành hai, nên số lượng tăng rất nhanh làm thức ăn ôi thiu. Ở tủ lạnh, vi khuẩn sinh sản rất chậm; nấu sôi diệt được phần lớn vi khuẩn.',
 kt:[620,340],hoatHinh:true,tham:{T:{min:1,max:4,buoc:1,mac:3,ten:'Nơi để thức ăn (1–4)'}},
 trangthai:()=>({h:0}),khiDoi:(v,st)=>{st.h=0},buoc:(v,st,dt)=>{st.h=Math.min(6,st.h+dt*1.2)},
 ve:(v,st,t,K)=>{const td=[null,8,1.2,0.4,0][v.T],N=v.T===4?0:Math.round(Math.min(1e9,Math.pow(2,st.h/td)));let s='';
  s+=K.tron(150,170,120,{f:'#f1f8e9',m:'#546e7a',w:4})+K.chu(150,30,['','Tủ lạnh 4 °C','Phòng mát 20 °C','Nơi ấm 35 °C','Nấu sôi 100 °C'][v.T],{c:15,dam:1,m:'#c62828'})+K.chu(150,46,'(nhìn qua kính hiển vi)',{c:11});
  const ve=Math.min(N,90);for(let i=0;i<ve;i++){const r=105*Math.sqrt(rd(i)),a=rd(i+50)*6.283,x=150+r*Math.cos(a),y=170+r*Math.sin(a),g=rd(i+9)*180;s+=gt(x,y,g,`<rect x="-7" y="-3" width="14" height="6" rx="3" fill="#7cb342" stroke="#33691e" stroke-width="1"/>`)}
  if(v.T===4)s+=K.chu(150,175,'Vi khuẩn bị tiêu diệt',{c:13,dam:1,m:'#c62828'});
  const ax=K.truc({x0:0,x1:6,y0:0,y1:35000,X:350,Y:50,W:240,H:220,bx:1,by:5000,tx:'giờ',ty:'số vi khuẩn',anSo:0});s+=ax.s;
  [1,2,3].forEach(k=>{const tk=[null,8,1.2,0.4][k];s+=K.ham(x=>x<=st.h?Math.pow(2,x/tk):NaN,ax,{m:['','#1e88e5','#fb8c00','#e53935'][k],w:k===v.T?3:1.5})});
  s+=K.chu(470,300,'Số vi khuẩn sinh ra từ 1 vi khuẩn ban đầu',{c:11,m:'#546e7a'})+K.chu(470,318,'xanh: tủ lạnh – cam: phòng mát – đỏ: nơi ấm',{c:11,m:'#546e7a'});return s},
 so:(v,st)=>{const td=[null,8,1.2,0.4,0][v.T],N=v.T===4?0:Math.round(Math.pow(2,st.h/td));return [['Thời gian',so(st.h,1)+' giờ'],['Từ 1 vi khuẩn thành',v.T===4?'0 (bị diệt)':ngh(N)],['Thời gian nhân đôi',v.T===4?'–':so(td*60,0)+' phút'],['Thức ăn',v.T===3&&st.h>3?'dễ ôi thiu':v.T===1?'giữ được lâu hơn':'–']]},
 gv:G('Nêu được vi khuẩn có ở khắp nơi, rất nhỏ, sinh sản nhanh trong điều kiện thuận lợi; giải thích cách bảo quản thức ăn.',['Vì sao không nhìn thấy vi khuẩn bằng mắt thường?','Sau 4 giờ ở nhiệt độ ấm, từ 1 vi khuẩn sẽ thành bao nhiêu?','Vì sao bảo quản thức ăn trong tủ lạnh lâu hỏng hơn?','Vì sao nên ăn chín, uống sôi?'],['Bước 1: Chọn 35 °C, Chạy, đọc số vi khuẩn sau 2, 4, 6 giờ.','Bước 2: Chọn 4 °C, so sánh.','Bước 3: Chọn nấu sôi; thảo luận.','Bước 4: Liên hệ bảo quản thức ăn ở gia đình.'],['Vi khuẩn sinh sản nhanh ở nhiệt độ nào? (ấm, khoảng 30–40 °C)','Muốn diệt vi khuẩn trong thức ăn ta làm gì? (nấu chín, đun sôi)'])});

/* Bài 19 – làm sữa chua */
them({id:'m2kh_k5_suachua',mon:KH,lop:[5],bai:'Bài 19',ten:'Vi khuẩn có ích: làm sữa chua',
 mota:'Trộn sữa với một ít sữa chua làm men (có vi khuẩn có ích), chọn nhiệt độ ủ rồi bấm Chạy. Ở khoảng 40–45 °C vi khuẩn lên men tốt, sữa đông lại, có vị chua sau khoảng 6–8 giờ; ủ lạnh thì sữa rất lâu đông; quá nóng (trên 55 °C) vi khuẩn chết, sữa không thành sữa chua.',
 kt:[620,330],hoatHinh:true,tham:{T:{min:20,max:70,buoc:5,mac:45,ten:'Nhiệt độ ủ',dv:'°C'}},
 trangthai:()=>({h:0,d:0}),khiDoi:(v,st)=>{st.h=0;st.d=0},
 buoc:(v,st,dt)=>{const r=v.T>55?0:Math.exp(-Math.pow((v.T-43)/9,2));st.h=Math.min(12,st.h+dt*3);st.d=Math.min(1,st.d+dt*3*r/7)},
 ve:(v,st,t,K)=>{let s='';const f=st.d;[110,220,330].forEach(x=>{s+=P(`M${x-38} 150 L${x+38} 150 L${x+32} 260 L${x-32} 260 Z`,'rgba(227,242,253,.5)','#78909c',2)+R(K,x-35,170,70,88,{f:mix('#eceff1','#ffe0b2',f),m:'none'});if(f>0.5)s+=P(`M${x-34} 172 q 17 -6 34 0 t 34 0`,'none','#f5deb3',2)});
  s+=R(K,60,262,320,14,{f:'#ff8a65',m:'#bf360c',r:4})+K.chu(220,300,'Ủ ở '+v.T+' °C',{c:13,dam:1});
  s+=K.chu(220,120,f>=0.98?'Sữa đã đông, có vị chua: thành sữa chua':f>0.3?'Sữa đang đặc dần':v.T>55&&st.h>0?'Quá nóng: vi khuẩn chết, sữa không đông':st.h>0?'Sữa còn loãng':'Bấm Chạy để ủ',{c:14,dam:1,m:'#4e342e'});
  s+=R(K,420,60,180,210,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(510,82,'Theo dõi',{c:13,dam:1});[['Thời gian ủ',so(st.h,1)+' giờ'],['Độ đông, chua',so(f*100,0)+'%'],['Vi khuẩn',v.T>55?'bị chết':v.T<30?'hoạt động yếu':'hoạt động tốt']].forEach(([a,b],i)=>s+=K.chu(432,112+i*44,a,{a:'start',c:12})+K.chu(432,130+i*44,b,{a:'start',c:13,dam:1,m:'#1565c0'}));
  s+=thanh(K,432,228,150,f,'#ffb74d');return s},
 so:(v,st)=>[['Nhiệt độ ủ',v.T+' °C'],['Thời gian',so(st.h,1)+' giờ'],['Kết quả',st.d>=0.98?'thành sữa chua':v.T>55?'hỏng – vi khuẩn chết':'chưa xong'],['Vi khuẩn dùng','vi khuẩn lactic (có ích)']],
 gv:G('Nêu được ví dụ vi khuẩn có ích trong chế biến thực phẩm (làm sữa chua, muối dưa…); thực hành làm sữa chua.',['Vì sao phải cho thêm một ít sữa chua vào sữa?','Ủ ở nhiệt độ nào sữa chua nhanh đông nhất?','Vì sao không dùng nước quá nóng khi ủ?','Kể thêm món ăn có dùng vi khuẩn có ích.'],['Bước 1: Giới thiệu các bước làm sữa chua.','Bước 2: Ủ ở 45 °C, Chạy; ghi thời gian đông.','Bước 3: Thử 25 °C và 65 °C, so sánh.','Bước 4: Hướng dẫn HS làm sữa chua ở nhà cùng người lớn.'],['Sữa chua được làm nhờ gì? (vi khuẩn có ích – vi khuẩn lactic)','Nhiệt độ ủ thích hợp khoảng bao nhiêu? (khoảng 40–45 °C)'])});

/* Bài 20 – rửa tay đúng cách */
const RT=[['Không rửa tay',1],['Tráng nước lã 5 giây',0.7],['Rửa nước lã 20 giây',0.5],['Rửa xà phòng 10 giây',0.25],['Rửa xà phòng ít nhất 20 giây',0.05]];
them({id:'m2kh_k5_ruatay',mon:KH,lop:[5],bai:'Bài 20',ten:'Rửa tay đúng cách để phòng bệnh do vi khuẩn',
 mota:'Chọn cách rửa tay. Mỗi chấm xanh tượng trưng cho một nhóm vi khuẩn trên bàn tay. Rửa tay bằng xà phòng với nước sạch, xoa kĩ các kẽ ngón, mu bàn tay, đầu ngón tay ít nhất 20 giây loại bỏ được nhiều vi khuẩn nhất. Số liệu chỉ để minh hoạ.',
 kt:[620,320],tham:{c:{min:1,max:5,buoc:1,mac:1,ten:'Cách rửa (1–5)'}},
 ve:(v,st,t,K)=>{const f=RT[v.c-1][1];let s='';const hx=180,hy=190;
  s+=P(`M${hx-60} 300 L${hx-60} ${hy} Q ${hx-75} ${hy-40} ${hx-62} ${hy-60} L${hx-50} ${hy-30} L${hx-48} ${hy-120} Q ${hx-38} ${hy-132} ${hx-28} ${hy-120} L${hx-26} ${hy-50} L${hx-22} ${hy-140} Q ${hx-10} ${hy-152} ${hx+2} ${hy-140} L${hx+2} ${hy-50} L${hx+8} ${hy-132} Q ${hx+20} ${hy-142} ${hx+30} ${hy-130} L${hx+28} ${hy-46} L${hx+36} ${hy-110} Q ${hx+48} ${hy-118} ${hx+56} ${hy-104} L${hx+52} ${hy+10} L${hx+50} 300 Z`,'#ffe0b2','#8d6e63',2);
  const n=Math.round(60*f);for(let i=0;i<n;i++){const x=hx-48+rd(i*3)*92,y=hy-40+rd(i*3+1)*135;s+=K.tron(x,y,3,{f:'#43a047',m:'#1b5e20',w:0.6})}
  if(v.c>=4)for(let i=0;i<14;i++)s+=K.tron(hx-60+rd(i+90)*130,hy-140+rd(i+91)*230,4+rd(i)*5,{f:'rgba(255,255,255,.7)',m:'#90caf9',w:1});
  s+=K.chu(hx,30,RT[v.c-1][0],{c:14,dam:1});
  s+=R(K,360,40,240,250,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(480,62,'Vi khuẩn còn lại (minh hoạ)',{c:12,dam:1});RT.forEach((q,i)=>s+=K.chu(372,92+i*42,q[0],{a:'start',c:11,dam:i===v.c-1?1:0,m:i===v.c-1?'#c62828':'#37474f'})+thanh(K,372,98+i*42,210,q[1],q[1]>0.4?'#e53935':q[1]>0.1?'#fb8c00':'#43a047'));return s},
 so:v=>[['Cách rửa',RT[v.c-1][0]],['Vi khuẩn còn lại',so(RT[v.c-1][1]*100,0)+'%'],['Đánh giá',v.c===5?'đúng cách':'chưa đủ sạch'],['Khi nào cần rửa tay','trước khi ăn, sau khi đi vệ sinh']],
 gv:G('Thực hiện được rửa tay đúng cách; giải thích vì sao rửa tay giúp phòng bệnh do vi khuẩn (bệnh tả…).',['Vì sao chỉ tráng nước lã chưa đủ sạch?','Cần rửa tay vào những lúc nào?','Rửa tay bằng xà phòng cần ít nhất bao lâu?','Những vị trí nào trên tay hay bị bỏ sót?'],['Bước 1: So sánh 5 cách rửa trên mô phỏng.','Bước 2: HS nêu kết luận.','Bước 3: Thực hành 6 bước rửa tay tại bồn rửa.','Bước 4: Lập thói quen rửa tay trước khi ăn, sau khi đi vệ sinh.'],['Rửa tay bằng gì để sạch vi khuẩn? (xà phòng và nước sạch)','Rửa ít nhất bao nhiêu giây? (20 giây)'])});

them(phanLoai({id:'m2kh_k5_benhvk',mon:KH,lop:[5],bai:'Bài 20',ten:'Bệnh sâu răng, bệnh tả: nguyên nhân, dấu hiệu, phòng tránh',
 mota:'Kéo mỗi thẻ vào cột bệnh tương ứng rồi bấm Kiểm tra. Bệnh sâu răng và bệnh tả đều do vi khuẩn gây ra; có thể phòng tránh bằng giữ vệ sinh răng miệng, ăn chín uống sôi, rửa tay sạch.',
 nhom:[['Bệnh sâu răng','#e3f2fd'],['Bệnh tả','#fff3e0']],
 the:[['Ê buốt khi ăn đồ nóng, lạnh',0],['Răng có lỗ thủng, đổi màu',0],['Ăn nhiều đồ ngọt, không đánh răng',0],['Chải răng sau khi ăn, trước khi ngủ',0],['Nôn nhiều, đi ngoài liên tục',1],['Uống nước lã, ăn đồ sống bẩn',1],['Ăn chín, uống sôi',1],['Rửa tay bằng xà phòng trước khi ăn',1]],
 gv:G('Kể được tên, dấu hiệu, nguyên nhân và cách phòng tránh bệnh sâu răng, bệnh tả do vi khuẩn gây ra.',['Vì sao ăn nhiều đồ ngọt dễ bị sâu răng?','Bệnh tả lây qua đường nào?','Khi bị đi ngoài, nôn nhiều cần làm gì?'],['Bước 1: Giới thiệu hai bệnh.','Bước 2: Nhóm đôi kéo thẻ.','Bước 3: Kiểm tra, chốt cách phòng tránh.','Bước 4: HS cam kết chải răng và rửa tay đúng cách.'],['Bệnh tả do đâu gây ra? (vi khuẩn)','Phòng bệnh sâu răng bằng cách nào? (chải răng đúng cách, hạn chế đồ ngọt)'])}));

/* Bài 22 – sự phát triển của thai nhi */
const THAI=[[0,0,0],[4,0.4,0],[8,1.6,1],[12,6,14],[16,12,100],[20,25,300],[24,30,600],[28,37,1000],[32,42,1700],[36,47,2600],[40,50,3300]];
const thaiTai=w=>{for(let i=1;i<THAI.length;i++)if(w<=THAI[i][0]){const a=THAI[i-1],b=THAI[i],f=(w-a[0])/(b[0]-a[0]);return [a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]}return [50,3300]};
them({id:'m2kh_k5_thainhi',mon:KH,lop:[5],bai:'Bài 22',ten:'Cơ thể người được hình thành và phát triển trong bụng mẹ',
 mota:'Kéo thanh trượt số tuần. Trứng gặp tinh trùng tạo thành hợp tử (thụ tinh), hợp tử phát triển thành phôi rồi thành thai nhi trong bụng mẹ. Khoảng 9 tháng 10 ngày (khoảng 40 tuần), em bé dài khoảng 50 cm, nặng khoảng 3 kg thì được sinh ra. (Số đo là giá trị trung bình, mỗi em bé có thể khác.)',
 kt:[620,340],tham:{w:{min:0,max:40,buoc:1,mac:20,ten:'Tuần thai',dv:'tuần'}},
 ve:(v,st,t,K)=>{const [L,M]=thaiTai(v.w);let s='';const cx=200,cy=180;s+=K.tron(cx,cy,140,{f:'#fce4ec',m:'#f48fb1',w:3})+K.tron(cx,cy,118,{f:'#fff0f5',m:'#f8bbd0',w:1.5});
  if(v.w<2){s+=K.tron(cx,cy,22,{f:'#fff9c4',m:'#f9a825',w:1.5});for(let i=0;i<5;i++){const a=i*1.2;s+=K.tron(cx+60*Math.cos(a),cy+60*Math.sin(a),3,{f:'#90caf9',m:'none'})+que(cx+60*Math.cos(a),cy+60*Math.sin(a),cx+72*Math.cos(a),cy+72*Math.sin(a),'#90caf9',1.5)}s+=K.chu(cx,cy+140+20,'Trứng và tinh trùng → thụ tinh → hợp tử',{c:12,dam:1})}
  else{const sc=Math.max(0.12,L/50);s+=gt(cx,cy,0,E(10*sc*0,0,46*sc,70*sc,'#ffccbc','#d84315',1.5)+K.tron(0,-62*sc,30*sc,{f:'#ffccbc',m:'#d84315',w:1.5})+E(-24*sc,40*sc,12*sc,26*sc,'#ffccbc','#d84315',1.2)+E(22*sc,-8*sc,10*sc,22*sc,'#ffccbc','#d84315',1.2));s+=P(`M${cx} ${cy+10} Q ${cx+60} ${cy+60} ${cx+100} ${cy+70}`,'none','#ef9a9a',4)+K.chu(cx+112,cy+92,'dây rốn',{c:11})}
  const gd=v.w<2?'Hợp tử':v.w<9?'Phôi':v.w<40?'Thai nhi':'Em bé chào đời';s+=K.chu(cx,26,gd+(v.w>0?' – tuần '+v.w:''),{c:16,dam:1,m:'#ad1457'});
  s+=R(K,380,50,220,230,{f:'#fff',m:'#cfd8dc',r:8});[['Tuần thai',v.w+' tuần (≈ '+so(v.w/4.3,1)+' tháng)'],['Chiều dài (gần đúng)',v.w<2?'rất nhỏ':so(L,1)+' cm'],['Cân nặng (gần đúng)',v.w<8?'dưới 1 g':M>=1000?so(M/1000,1)+' kg':so(M,0)+' g'],['Giai đoạn',gd]].forEach(([a,b],i)=>s+=K.chu(392,78+i*50,a,{a:'start',c:12})+K.chu(392,98+i*50,b,{a:'start',c:14,dam:1,m:'#ad1457'}));return s},
 so:v=>{const [L,M]=thaiTai(v.w);return [['Tuần',String(v.w)],['Dài',v.w<2?'–':so(L,1)+' cm'],['Nặng',v.w<8?'< 1 g':M>=1000?so(M/1000,1)+' kg':so(M,0)+' g'],['Thời gian mang thai','khoảng 9 tháng 10 ngày']]},
 gv:G('Nêu được sự hình thành cơ thể người: trứng kết hợp với tinh trùng tạo hợp tử, phát triển thành phôi, thai nhi trong bụng mẹ; biết quan tâm, chăm sóc phụ nữ mang thai.',['Cơ thể người được hình thành từ đâu?','Thai nhi nhận thức ăn, ô-xi từ mẹ qua đâu?','Em bé thường được sinh ra sau khoảng bao lâu?','Em có thể làm gì để giúp đỡ phụ nữ mang thai?'],['Bước 1: Đặt tuần 0, giới thiệu thụ tinh.','Bước 2: Kéo dần đến tuần 8, 20, 40; HS đọc số đo.','Bước 3: Thảo luận vai trò của mẹ khi mang thai.','Bước 4: Liên hệ việc làm quan tâm phụ nữ mang thai trong gia đình.'],['Trứng kết hợp với tinh trùng gọi là gì? (sự thụ tinh)','Thai nhi phát triển trong bụng mẹ khoảng bao lâu? (khoảng 9 tháng 10 ngày)'])});

/* Bài 23 – các giai đoạn phát triển của con người */
them({id:'m2kh_k5_giaidoan',mon:KH,lop:[5],bai:'Bài 23',ten:'Các giai đoạn phát triển chính của con người',
 mota:'Kéo thanh trượt tuổi để xem người đó đang ở giai đoạn nào: tuổi ấu thơ (từ lúc mới sinh đến 9 tuổi), tuổi vị thành niên (từ 10 đến 19 tuổi), tuổi trưởng thành (từ 20 đến 60 tuổi), tuổi già (trên 60 tuổi). Tuổi dậy thì nằm ở giai đoạn đầu của tuổi vị thành niên.',
 kt:[620,320],tham:{a:{min:0,max:80,buoc:1,mac:11,ten:'Tuổi',dv:'tuổi'}},
 ve:(v,st,t,K)=>{const a=v.a,gd=a<=9?0:a<=19?1:a<=60?2:3,C=['#81d4fa','#a5d6a7','#ffcc80','#bcaaa4'],T=['Tuổi ấu thơ','Tuổi vị thành niên','Tuổi trưởng thành','Tuổi già'],TT=['0 – 9 tuổi','10 – 19 tuổi','20 – 60 tuổi','trên 60 tuổi'];let s='';
  const X=a=>40+a/80*540;[[0,9.5],[9.5,19.5],[19.5,60.5],[60.5,80]].forEach(([u,w],i)=>s+=R(K,X(u),250,X(w)-X(u),26,{f:C[i],m:'#fff',w:2})+K.chu((X(u)+X(w))/2,267,['Ấu thơ','Vị thành niên','Trưởng thành','Tuổi già'][i],{c:i<2?10:12,dam:1}));
  for(let k=0;k<=80;k+=10)s+=K.chu(X(k),294,String(k),{c:11});s+=P(`M${X(a)} 246 l -7 -12 l 14 0 Z`,'#c62828');
  const h=a<1?0.35:a<20?0.35+0.65*Math.min(1,a/18):a<60?1:1-0.06*(a-60)/20;s+=nguoi(K,X(a),236,1.9*h,C[gd]);if(a>=60)s+=que(X(a)+18,236-90*h,X(a)+24,236,'#6d4c41',3);
  s+=R(K,40,20,540,60,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(310,44,a+' tuổi: '+T[gd]+' ('+TT[gd]+')',{c:15,dam:1,m:'#37474f'});
  s+=K.chu(310,68,gd===0?'Lớn nhanh, cần sự chăm sóc của gia đình, bắt đầu đi học':gd===1?((a>=10&&a<=17)?'Có thể đang ở tuổi dậy thì: cơ thể thay đổi nhanh về thể chất và tinh thần':'Tiếp tục hoàn thiện về thể chất, tinh thần'):gd===2?'Cơ thể phát triển hoàn chỉnh, lao động, chăm sóc gia đình':'Sức khoẻ giảm dần, cần được quan tâm, chăm sóc',{c:12,m:'#455a64'});return s},
 so:v=>{const a=v.a,gd=a<=9?0:a<=19?1:a<=60?2:3;return [['Tuổi',a+' tuổi'],['Giai đoạn',['ấu thơ','vị thành niên','trưởng thành','tuổi già'][gd]],['Dậy thì?',a>=10&&a<=17?'có thể (nữ ~10–15, nam ~13–17)':'không'],['Thành viên gia đình gợi ý',['em bé, em nhỏ','anh chị tuổi teen','bố mẹ','ông bà'][gd]]]},
 gv:G('Nêu được các giai đoạn phát triển chính của con người và đặc điểm chính của mỗi giai đoạn; liên hệ với các thành viên trong gia đình.',['Em đang ở giai đoạn nào?','Tuổi dậy thì nằm trong giai đoạn nào?','Đặc điểm nổi bật của tuổi già là gì?','Mỗi người trong gia đình em đang ở giai đoạn nào?'],['Bước 1: HS kéo tuổi của chính mình.','Bước 2: Kéo đến tuổi của các thành viên trong gia đình.','Bước 3: HS lập bảng: giai đoạn – độ tuổi – đặc điểm.','Bước 4: Thảo luận cách quan tâm ông bà ở tuổi già.'],['Tuổi vị thành niên từ bao nhiêu đến bao nhiêu tuổi? (10 – 19 tuổi)','Người 65 tuổi ở giai đoạn nào? (tuổi già)'])});

them(phanLoai({id:'m2kh_k5_namnu',mon:KH,lop:[5],bai:'Bài 24',ten:'Đặc điểm sinh học và đặc điểm xã hội của nam, nữ',
 mota:'Kéo mỗi thẻ vào cột phù hợp rồi bấm Kiểm tra. Đặc điểm sinh học do cơ thể quy định (chỉ nam hoặc chỉ nữ có). Phần lớn công việc, sở thích, tính cách là đặc điểm xã hội – cả nam và nữ đều có thể làm, có thể có. Cần tôn trọng, đối xử bình đẳng với bạn khác giới.',
 nhom:[['Chỉ nữ có (sinh học)','#fce4ec'],['Chỉ nam có (sinh học)','#e3f2fd'],['Cả nam và nữ đều có thể','#e8f5e9']],
 the:[['Có thể mang thai, sinh con',0],['Có buồng trứng',0],['Có tinh hoàn',1],['Cơ thể tạo ra tinh trùng',1],['Nấu ăn',2],['Làm bác sĩ, kĩ sư',2],['Chăm sóc con cái',2],['Chơi bóng đá',2],['Dịu dàng, chu đáo',2]],
 gv:G('Phân biệt được đặc điểm sinh học và đặc điểm xã hội giữa nam và nữ; có thái độ tôn trọng, bình đẳng giới.',['Đặc điểm nào chỉ có ở nữ hoặc chỉ có ở nam?','Con trai có nên làm việc nhà, nấu ăn không?','Con gái có thể làm kĩ sư, phi công không?','Em đã đối xử bình đẳng với bạn khác giới như thế nào?'],['Bước 1: Giải thích "sinh học" và "xã hội".','Bước 2: Nhóm kéo thẻ.','Bước 3: Kiểm tra, thảo luận các thẻ cột 3.','Bước 4: Liên hệ chia sẻ việc nhà công bằng.'],['Nấu ăn là việc của ai? (cả nam và nữ)','Đặc điểm nào là sinh học? (do cơ thể quy định, VD: mang thai)'])}));

them(phanLoai({id:'m2kh_k5_dayth',mon:KH,lop:[5],bai:'Bài 25',ten:'Chăm sóc sức khoẻ tuổi dậy thì',
 mota:'Kéo mỗi việc làm vào cột "Nên làm" hoặc "Không nên làm" ở tuổi dậy thì rồi bấm Kiểm tra. Cần giữ vệ sinh cơ thể hằng ngày, ăn uống đủ chất, tập thể dục, ngủ đủ giấc, chia sẻ với người tin cậy; tránh thức khuya, dùng chất kích thích.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Tắm rửa, thay quần áo hằng ngày',0],['Ăn uống đủ chất, uống đủ nước',0],['Tập thể dục, chơi thể thao',0],['Ngủ đủ 9–10 giờ mỗi đêm',0],['Tâm sự với bố mẹ, thầy cô',0],['Thức khuya chơi trò chơi điện tử',1],['Hút thuốc lá, uống rượu bia',1],['Ăn nhiều đồ chiên, nước ngọt',1],['Nhịn ăn để giảm cân',1]],
 gv:G('Nêu được việc nên, không nên làm để chăm sóc, bảo vệ sức khoẻ thể chất và tinh thần ở tuổi dậy thì.',['Ở tuổi dậy thì cơ thể thay đổi thế nào?','Vì sao cần tắm rửa, thay quần áo hằng ngày?','Khi có điều băn khoăn, em có thể chia sẻ với ai?'],['Bước 1: HS nêu thay đổi ở tuổi dậy thì.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra, giải thích.','Bước 4: HS lập thời gian biểu chăm sóc bản thân.'],['Tuổi dậy thì cần ngủ bao lâu? (khoảng 9–10 giờ mỗi đêm)','Có nên nhịn ăn để giảm cân không? (không)'])}));

them(phanLoai({id:'m2kh_k5_xamhai',mon:KH,lop:[5],bai:'Bài 26',ten:'Phòng tránh bị xâm hại: tình huống an toàn và nguy cơ',
 mota:'Kéo mỗi thẻ vào cột phù hợp rồi bấm Kiểm tra. Cần tránh những tình huống có nguy cơ (đi một mình nơi vắng, nhận quà hay đi theo người lạ…). Khi thấy không an toàn, hãy nói "Không!", chạy đến nơi đông người và kể ngay với người lớn tin cậy.',
 nhom:[['Việc làm giữ an toàn','#e8f5e9'],['Tình huống có nguy cơ, cần tránh','#fbe9e7']],
 the:[['Đi học cùng bạn bè, đúng giờ',0],['Nhớ số điện thoại người thân',0],['Nói "Không!" khi bị chạm vào vùng riêng tư',0],['Kể với bố mẹ khi có người làm em sợ',0],['Đi một mình nơi vắng vẻ, tối',1],['Nhận quà, tiền của người lạ',1],['Lên xe khi người lạ rủ',1],['Mở cửa cho người lạ khi ở nhà một mình',1]],
 gv:G('Nêu được các tình huống có nguy cơ bị xâm hại và cách phòng tránh; biết tìm kiếm sự giúp đỡ của người tin cậy.',['Vì sao không nên nhận quà của người lạ?','Nếu có người chạm vào vùng riêng tư của em, em sẽ làm gì?','Người tin cậy của em là những ai?'],['Bước 1: Thảo luận "vùng riêng tư".','Bước 2: Nhóm kéo thẻ.','Bước 3: Kiểm tra; đóng vai nói "Không!", chạy đi, kể lại.','Bước 4: HS viết danh sách người tin cậy và số điện thoại (đường dây nóng 111).'],['Khi gặp người lạ rủ đi chơi em làm gì? (từ chối, báo người lớn)','Số điện thoại tổng đài bảo vệ trẻ em? (111)'])}));

them(phanLoai({id:'m2kh_k5_chucnangmt',mon:KH,lop:[5],bai:'Bài 28',ten:'Ba chức năng của môi trường đối với sinh vật',
 mota:'Kéo mỗi ví dụ vào đúng chức năng của môi trường rồi bấm Kiểm tra. Môi trường cung cấp chỗ ở, thức ăn, nước, không khí; chứa đựng và phân huỷ chất thải; bảo vệ sinh vật khỏi những tác động có hại từ bên ngoài.',
 nhom:[['Cung cấp nhu cầu sống','#e8f5e9'],['Chứa đựng chất thải','#fff3e0'],['Bảo vệ sinh vật','#e3f2fd']],
 the:[['Rừng cho hổ chỗ ở, thức ăn',0],['Đất cho cây nước, chất khoáng',0],['Không khí cho người hô hấp',0],['Lá rụng bị phân huỷ trong đất',1],['Đất tiếp nhận phân động vật',1],['Không khí nhận khí thải',1],['Bầu khí quyển che chắn tia nắng có hại',2],['Rừng ngập mặn chắn sóng',2],['Hang, tổ che chở con vật',2]],
 gv:G('Nêu được các chức năng của môi trường đối với sinh vật nói chung và con người nói riêng.',['Môi trường cung cấp cho con người những gì?','Điều gì xảy ra nếu môi trường không chứa đựng được chất thải?','Rừng bảo vệ con người như thế nào?'],['Bước 1: Nhắc lại 3 chức năng.','Bước 2: Nhóm kéo thẻ.','Bước 3: Kiểm tra, mỗi nhóm nêu thêm 1 ví dụ.','Bước 4: Liên hệ việc làm giúp môi trường thực hiện tốt chức năng.'],['Kể 3 chức năng của môi trường. (cung cấp, chứa đựng chất thải, bảo vệ)','Rừng ngập mặn chắn sóng thể hiện chức năng nào? (bảo vệ)'])}));

/* Bài 29 – tác động của con người tới môi trường */
them({id:'m2kh_k5_tacdong',mon:KH,lop:[5],bai:'Bài 29',ten:'Tác động của con người tới môi trường hồ nước',
 mota:'Kéo thanh trượt lượng rác, nước thải đổ xuống hồ và mức độ trồng cây, xử lí nước thải. Rác, nước thải làm nước hồ ô nhiễm, cá chết dần; trồng cây, thu gom rác, xử lí nước thải giúp môi trường hồi phục. Con người có thể làm môi trường xấu đi hoặc tốt lên.',
 kt:[620,340],hoatHinh:true,tham:{o:{min:0,max:10,buoc:1,mac:6,ten:'Rác, nước thải'},b:{min:0,max:10,buoc:1,mac:2,ten:'Trồng cây, xử lí'}},
 ve:(v,st,t,K)=>{const q=cl(0.5+ (v.b-v.o)*0.06,0,1);let s=R(K,0,0,620,340,{f:mix('#cfd8dc','#bbdefb',q),m:'none'})+R(K,0,120,620,220,{f:mix('#a1887f','#aed581',q),m:'none'});
  s+=E(310,240,240,80,mix('#6d4c41','#4fc3f7',q),mix('#4e342e','#0288d1',q),3);
  const ca=Math.round(10*q);for(let i=0;i<10;i++){const x=150+rd(i)*320+Math.sin(t+i)*14,y=220+rd(i+5)*50;if(i<ca)s+=E(x,y,12,6,'#ff8a65','#bf360c',1)+P(`M${x-12} ${y} l -8 -6 l 0 12 Z`,'#ff8a65');else s+=gt(x,y,180,E(0,0,10,4,'#bdbdbd','#757575',1))}
  for(let i=0;i<v.o;i++){const x=120+rd(i+20)*360,y=200+rd(i+21)*70;s+=R(K,x,y,12,8,{f:['#e53935','#fdd835','#9e9e9e'][i%3],m:'#424242',w:0.8})}
  if(v.o>0)s+=R(K,560,130,40,30,{f:'#78909c',m:'#37474f'})+K.chu(580,125,'ống xả',{c:10})+P(`M560 150 Q 540 170 ${540-v.o*4} 190`,'none','#6d4c41',2+v.o*0.6);
  for(let i=0;i<v.b;i++)s+=cay(K,i<5?30+i*22:270+(i-5)*22,150,40,q,{la:2});
  s+=R(K,20,20,230,80,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(135,42,'Chất lượng môi trường',{c:13,dam:1})+thanh(K,35,52,200,q,q>0.6?'#43a047':q>0.35?'#fb8c00':'#e53935')+K.chu(135,88,q>0.6?'tốt':q>0.35?'trung bình':'ô nhiễm',{c:14,dam:1,m:q>0.6?'#2e7d32':q>0.35?'#ef6c00':'#c62828'});return s},
 so:v=>{const q=cl(0.5+(v.b-v.o)*0.06,0,1);return [['Rác, nước thải',v.o+' / 10'],['Trồng cây, xử lí',v.b+' / 10'],['Số cá còn sống',Math.round(10*q)+' / 10'],['Môi trường',q>0.6?'tốt':q>0.35?'trung bình':'ô nhiễm']]},
 gv:G('Nêu được tác động tích cực và tiêu cực của con người đến môi trường; đề xuất biện pháp bảo vệ môi trường.',['Rác và nước thải ảnh hưởng thế nào đến cá trong hồ?','Những việc làm nào giúp hồ sạch trở lại?','Ở địa phương em có ao hồ bị ô nhiễm không? Vì sao?'],['Bước 1: Tăng rác, nước thải lên 10, quan sát.','Bước 2: Tăng trồng cây, xử lí; so sánh.','Bước 3: Phân loại tác động tích cực, tiêu cực.','Bước 4: Lập kế hoạch hành động bảo vệ môi trường ở trường.'],['Kể 1 tác động tiêu cực của con người tới môi trường. (xả rác, nước thải…)','Kể 1 biện pháp bảo vệ môi trường. (trồng cây, xử lí nước thải…)'])});

/* ======================= TỰ NHIÊN VÀ XÃ HỘI 1 ======================= */
them(phanLoai({id:'m2kh_x1_dodung',mon:XH,lop:[1],bai:'Bài 3',ten:'Đồ dùng này để ở phòng nào?',
 mota:'Kéo mỗi đồ dùng vào căn phòng thường đặt nó rồi bấm Kiểm tra. Mỗi phòng trong nhà có những đồ dùng phù hợp với công việc ở đó: phòng khách, phòng ngủ, bếp, phòng tắm.',
 nhom:[['Phòng khách','#fff3e0'],['Phòng ngủ','#e3f2fd'],['Bếp','#fce4ec'],['Phòng tắm','#e0f7fa']],
 the:[['Bộ bàn ghế',0],['Ti vi',0],['Giường',1],['Gối, chăn',1],['Tủ quần áo',1],['Nồi, chảo',2],['Bếp nấu',2],['Bát đĩa',2],['Vòi hoa sen',3],['Khăn tắm',3],['Bàn chải đánh răng',3]],
 gv:G('Kể được tên một số đồ dùng trong nhà và nơi đặt chúng; biết sắp xếp đồ dùng gọn gàng.',['Nhà em có những phòng nào?','Trong bếp nhà em có những đồ dùng gì?','Em làm gì để giữ đồ dùng trong nhà gọn gàng?'],['Bước 1: HS kể các phòng trong nhà.','Bước 2: Lần lượt HS lên kéo thẻ.','Bước 3: Kiểm tra, cả lớp nhận xét.','Bước 4: Giao việc: về nhà giúp bố mẹ sắp xếp một góc phòng.'],['Giường đặt ở phòng nào? (phòng ngủ)','Nồi, chảo để ở đâu? (bếp)'])}));

them(phanLoai({id:'m2kh_x1_antoan',mon:XH,lop:[1],bai:'Bài 4',ten:'An toàn khi sử dụng đồ dùng trong nhà',
 mota:'Kéo mỗi việc làm vào cột "An toàn" hoặc "Nguy hiểm" rồi bấm Kiểm tra. Không chạm tay vào ổ điện, không nghịch dao, kéo, diêm, bật lửa, không sờ vào nồi đang nóng; khi cần dùng đồ dễ gây nguy hiểm phải có người lớn giúp.',
 nhom:[['An toàn','#e8f5e9'],['Nguy hiểm','#fbe9e7']],
 the:[['Nhờ người lớn gọt hoa quả',0],['Lau khô tay trước khi cắm điện',0],['Cất kéo vào hộp sau khi dùng',0],['Tránh xa bếp đang đun',0],['Chọc que vào ổ điện',1],['Nghịch diêm, bật lửa',1],['Sờ vào nồi đang sôi',1],['Cầm kéo chạy nhảy',1]],
 gv:G('Nhận biết được việc làm an toàn và nguy hiểm khi sử dụng đồ dùng trong nhà; biết phòng tránh bị thương, bị bỏng, điện giật.',['Đồ dùng nào trong nhà có thể làm em bị đứt tay? Bị bỏng?','Vì sao không được chọc que vào ổ điện?','Khi bị đứt tay, em cần làm gì?'],['Bước 1: Quan sát thẻ, HS nói việc làm của bạn.','Bước 2: Kéo thẻ vào cột.','Bước 3: Kiểm tra, giải thích nguy hiểm.','Bước 4: Đóng vai: từ chối nghịch diêm, gọi người lớn.'],['Có nên nghịch diêm không? (không)','Muốn gọt hoa quả, em làm gì? (nhờ người lớn)'])}));

them(phanLoai({id:'m2kh_x1_truonghoc',mon:XH,lop:[1],bai:'Bài 7',ten:'Em đến đâu trong trường?',
 mota:'Kéo mỗi việc làm vào nơi phù hợp trong trường rồi bấm Kiểm tra. Trường học có lớp học, thư viện, phòng y tế, sân trường… mỗi nơi dùng cho những hoạt động khác nhau.',
 nhom:[['Lớp học','#fff8e1'],['Thư viện','#e3f2fd'],['Phòng y tế','#fce4ec'],['Sân trường','#e8f5e9']],
 the:[['Học bài, viết bài',0],['Nghe cô giảng',0],['Mượn sách',1],['Đọc truyện',1],['Bị đau bụng',2],['Bị ngã trầy chân',2],['Chào cờ',3],['Chơi nhảy dây',3]],
 gv:G('Kể được tên, vị trí, hoạt động diễn ra ở một số khu vực trong trường; biết đến đúng nơi khi cần.',['Trường em có những phòng nào?','Khi bị ốm ở trường, em đến đâu?','Muốn mượn sách, em đến đâu?'],['Bước 1: HS kể các khu vực trong trường.','Bước 2: Kéo thẻ vào nơi phù hợp.','Bước 3: Kiểm tra.','Bước 4: Tham quan thực tế một số phòng trong trường.'],['Bị ngã trầy chân, em đến đâu? (phòng y tế)','Muốn đọc truyện, em đến đâu? (thư viện)'])}));

them(phanLoai({id:'m2kh_x1_quangcanh',mon:XH,lop:[1],bai:'Bài 10',ten:'Quang cảnh nông thôn và thành phố',
 mota:'Kéo mỗi hình ảnh vào cột "Nông thôn" hoặc "Thành phố" rồi bấm Kiểm tra. Nông thôn thường có đồng ruộng, cây xanh, nhà thấp; thành phố có nhiều nhà cao tầng, đường phố đông người và xe cộ.',
 nhom:[['Nông thôn','#e8f5e9'],['Thành phố','#e3f2fd']],
 the:[['Cánh đồng lúa',0],['Trâu cày ruộng',0],['Ao cá, luỹ tre',0],['Đường làng',0],['Nhà cao tầng',1],['Đường phố đông xe',1],['Siêu thị lớn',1],['Đèn giao thông',1]],
 gv:G('Nêu được một số đặc điểm của quang cảnh nông thôn, thành phố; giới thiệu được nơi em sống.',['Nơi em sống là nông thôn hay thành phố?','Quang cảnh nơi em sống có gì đẹp?','Em làm gì để giữ quang cảnh nơi em sống sạch đẹp?'],['Bước 1: HS kể cảnh vật nơi mình sống.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra, so sánh nông thôn – thành phố.','Bước 4: Vẽ tranh quang cảnh nơi em sống.'],['Cánh đồng lúa thường có ở đâu? (nông thôn)','Nhà cao tầng thường có ở đâu? (thành phố)'])}));

them(phanLoai({id:'m2kh_x1_nghe',mon:XH,lop:[1],bai:'Bài 11',ten:'Con người nơi em sống làm những công việc gì?',
 mota:'Kéo mỗi việc làm vào đúng nghề rồi bấm Kiểm tra. Mỗi người làm một công việc khác nhau, đều có ích cho mọi người: bác sĩ khám chữa bệnh, giáo viên dạy học, nông dân trồng lúa, công an giữ trật tự.',
 nhom:[['Bác sĩ','#fce4ec'],['Giáo viên','#fff8e1'],['Nông dân','#e8f5e9'],['Công an','#e3f2fd']],
 the:[['Khám bệnh',0],['Tiêm phòng',0],['Dạy học',1],['Chấm bài',1],['Cấy lúa',2],['Chăn trâu, bò',2],['Giữ trật tự',3],['Hướng dẫn giao thông',3]],
 gv:G('Kể được một số công việc của người dân nơi em sống; biết quý trọng người lao động.',['Bố mẹ em làm nghề gì?','Công việc đó có ích gì cho mọi người?','Lớn lên em muốn làm nghề gì? Vì sao?'],['Bước 1: HS kể nghề của người thân.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Trò chơi đoán nghề qua động tác.'],['Ai khám bệnh cho mọi người? (bác sĩ)','Ai trồng lúa? (nông dân)'])}));

/* Bài 13 – đèn tín hiệu giao thông, sang đường an toàn */
them({id:'m2kh_x1_dengiaothong',mon:XH,lop:[1],bai:'Bài 13',ten:'Đèn tín hiệu giao thông: sang đường an toàn',
 mota:'Bấm Chạy để đèn giao thông đổi màu: đèn xanh – xe được đi; đèn vàng – xe đi chậm lại, chuẩn bị dừng; đèn đỏ – xe phải dừng. Bấm "Sang đường": bạn nhỏ chỉ sang đường an toàn khi đèn cho xe là màu đỏ (đèn cho người đi bộ màu xanh), đi trên vạch kẻ đường, có người lớn dắt tay.',
 kt:[620,340],hoatHinh:true,trangthai:()=>({sang:-1,kq:''}),
 nut:[{ten:'Sang đường',lam:(v,st)=>{st.sang=0;st.kq='?'}}],
 buoc:(v,st,dt,t)=>{if(st.sang>=0){if(st.kq==='?'){const c=(t%14);st.kq=c>=8?'an toàn':'nguy hiểm';if(st.kq!=='an toàn')st.sang=-1}if(st.sang>=0)st.sang=Math.min(1,st.sang+dt/3)}},
 ve:(v,st,t,K)=>{const c=t%14,den=c<6?'xanh':c<8?'vàng':'đỏ';let s=R(K,0,0,620,340,{f:'#e8f5e9',m:'none'})+R(K,0,150,620,120,{f:'#616161',m:'none'});
  for(let i=0;i<8;i++)s+=R(K,240,154+i*14.5,140,8,{f:'#fff',m:'none'});for(let i=0;i<10;i++)s+=R(K,10+i*62,208,34,4,{f:'#fdd835',m:'none'});
  /* đèn cho xe */
  s+=R(K,470,30,40,104,{f:'#263238',m:'#000',r:8})+que(490,134,490,150,'#455a64',5);[['đỏ','#e53935',48],['vàng','#fdd835',82],['xanh','#43a047',116]].forEach(([n,m,y])=>s+=K.tron(490,y,13,{f:den===n?m:'#455a64',m:'#000',w:1}));s+=K.chu(490,22,'Đèn cho xe',{c:11,dam:1});
  /* đèn cho người đi bộ */
  const db=den==='đỏ';s+=R(K,180,60,40,70,{f:'#263238',m:'#000',r:6})+que(200,130,200,150,'#455a64',4)+K.tron(200,80,10,{f:!db?'#e53935':'#455a64',m:'none'})+K.tron(200,110,10,{f:db?'#43a047':'#455a64',m:'none'})+K.chu(200,52,'Đèn đi bộ',{c:11,dam:1});
  /* xe */
  const xx=den==='xanh'?150+c*150:150;s+=R(K,xx,166,80,34,{f:'#1e88e5',m:'#0d47a1',r:8})+K.tron(xx+18,202,9,{f:'#212121',m:'none'})+K.tron(xx+62,202,9,{f:'#212121',m:'none'});
  /* bạn nhỏ */
  const py=st.sang<0?336:336-st.sang*200;s+=nguoi(K,300,py,0.85,'#ff7043')+nguoi(K,330,py,1.15,'#7e57c2',{tay:0.3});
  s+=R(K,20,20,140,44,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(90,40,'Đèn cho xe:',{c:12})+K.chu(90,58,den.toUpperCase(),{c:14,dam:1,m:den==='xanh'?'#2e7d32':den==='vàng'?'#f9a825':'#c62828'});
  if(st.kq&&st.kq!=='?')s+=nhanBox(K,490,305,st.kq==='an toàn'?'Xe dừng: sang đường an toàn!':'Xe đang đi: CHƯA sang, đứng chờ!',{w:230,c:13,dam:1,mc:st.kq==='an toàn'?'#2e7d32':'#c62828'});return s},
 so:(v,st,t)=>{const c=t%14,den=c<6?'xanh':c<8?'vàng':'đỏ';return [['Đèn cho xe',den],['Xe',den==='xanh'?'được đi':den==='vàng'?'chậm lại, chuẩn bị dừng':'dừng lại'],['Người đi bộ',den==='đỏ'?'được sang đường':'đứng chờ trên vỉa hè'],['Lần sang đường',st.kq&&st.kq!=='?'?st.kq:'–']]},
 gv:G('Nhận biết ý nghĩa của đèn tín hiệu giao thông; biết sang đường an toàn ở nơi có đèn tín hiệu, vạch kẻ đường.',['Đèn đỏ, đèn vàng, đèn xanh báo hiệu điều gì?','Khi nào người đi bộ được sang đường?','Vì sao phải đi trên vạch kẻ đường và có người lớn dắt tay?'],['Bước 1: Chạy, HS nói tên màu đèn và việc xe phải làm.','Bước 2: Bấm "Sang đường" khi đèn xe xanh – nhận xét.','Bước 3: Bấm khi đèn xe đỏ – nhận xét.','Bước 4: Thực hành trò chơi "Đèn xanh, đèn đỏ" trên sân.'],['Đèn đỏ thì xe phải làm gì? (dừng lại)','Người đi bộ sang đường ở đâu? (trên vạch kẻ đường)'])});

/* Bài 15 – các bộ phận của cây */
const hinhCay1=K=>{let s=R(K,0,0,640,400,{f:'#f1f8e9',m:'none'})+R(K,0,280,640,120,{f:'#bcaaa4',m:'none'});const x=320;
 s+=P(`M${x-8} 282 L${x-6} 120 L${x+6} 120 L${x+8} 282 Z`,'#8d6e63','#5d4037',1.5);[[-1,170],[1,200],[-1,230]].forEach(([sd,y])=>s+=P(`M${x} ${y} q ${sd*50} -30 ${sd*90} -10 q ${-sd*40} 30 ${-sd*90} 10`,'#66bb6a','#2e7d32',1.5));
 for(let k=0;k<5;k++){const a=k*72*Math.PI/180;s+=K.tron(x+12*Math.cos(a),104+12*Math.sin(a),9,{f:'#ef5350',m:'#c62828',w:1})}s+=K.tron(x,104,6,{f:'#fdd835',m:'#f9a825'});
 [[-40,70],[-15,95],[10,100],[40,72],[-28,50],[25,55]].forEach(([dx,dy])=>s+=P(`M${x} 282 q ${dx/2} ${dy/2} ${dx} ${dy}`,'none','#6d4c41',2.5));return s};
them(ganNhan({id:'m2kh_x1_bophancay',mon:XH,lop:[1],bai:'Bài 15',ten:'Các bộ phận của cây',
 mota:'Kéo tên bộ phận vào đúng ô chỉ trên hình cây rồi bấm Kiểm tra. Cây thường có rễ, thân, lá; nhiều cây có hoa, quả. Rễ ở dưới đất, thân mang lá và hoa.',
 kt:[640,400],khay:{x:8,y:8,w:624},hinh:hinhCay1,
 nhan:[['Hoa',130,100,308,104],['Lá',520,170,400,190],['Thân',130,230,314,240],['Rễ',520,340,345,330]],
 gv:G('Chỉ và nói được tên các bộ phận bên ngoài của cây: rễ, thân, lá, hoa (quả).',['Cây có những bộ phận nào?','Bộ phận nào nằm dưới đất?','Em thích cây nào? Cây đó có hoa, quả không?'],['Bước 1: HS quan sát hình cây.','Bước 2: Lần lượt HS kéo nhãn.','Bước 3: Kiểm tra, cả lớp đọc to tên bộ phận.','Bước 4: Quan sát cây thật ở sân trường, chỉ các bộ phận.'],['Bộ phận nào ở dưới đất? (rễ)','Kể tên 3 bộ phận của cây. (rễ, thân, lá)'])}));

them(phanLoai({id:'m2kh_x1_chamsoccay',mon:XH,lop:[1],bai:'Bài 16',ten:'Chăm sóc và bảo vệ cây trồng',
 mota:'Kéo mỗi việc làm vào cột "Nên làm" hoặc "Không nên làm" rồi bấm Kiểm tra. Cần tưới nước, nhổ cỏ, bắt sâu cho cây; không bẻ cành, hái hoa, giẫm lên thảm cỏ.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Tưới nước cho cây',0],['Nhổ cỏ dại',0],['Bắt sâu cho rau',0],['Rào cây non',0],['Bẻ cành cây',1],['Hái hoa ở công viên',1],['Giẫm lên thảm cỏ',1],['Khắc tên lên thân cây',1]],
 gv:G('Nêu được việc làm cần thiết để chăm sóc, bảo vệ cây; có ý thức không bẻ cành, hái hoa.',['Cây cần gì để lớn lên?','Vì sao không nên bẻ cành, hái hoa nơi công cộng?','Em đã chăm sóc cây nào?'],['Bước 1: HS kể việc chăm sóc cây ở nhà.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra, giải thích.','Bước 4: Nhận chăm sóc một chậu cây của lớp.'],['Có nên bẻ cành cây không? (không)','Kể 1 việc chăm sóc cây. (tưới nước…)'])}));

/* Bài 17 – các bộ phận của con vật */
const hinhGa=K=>{let s=R(K,0,0,640,380,{f:'#fffde7',m:'none'})+R(K,0,320,640,60,{f:'#c5e1a5',m:'none'});const x=320,y=220;
 s+=P(`M${x-110} ${y-40} Q ${x-160} ${y-110} ${x-120} ${y-130} Q ${x-100} ${y-80} ${x-80} ${y-60} Z`,'#5d4037','#3e2723',1.5);
 s+=E(x-10,y,110,70,'#ffcc80','#e65100',2)+P(`M${x-60} ${y-10} Q ${x} ${y+60} ${x+50} ${y-5} Q ${x} ${y+20} ${x-60} ${y-10} Z`,'#ffb74d','#e65100',1.5);
 s+=K.tron(x+100,y-90,36,{f:'#ffcc80',m:'#e65100',w:2})+P(`M${x+80} ${y-122} q 8 -20 16 -2 q 8 -20 16 0 q 8 -16 12 4`,'#e53935','#b71c1c',1.5)+P(`M${x+134} ${y-92} l 24 6 l -24 8 Z`,'#fbc02d','#f57f17',1.5)+K.tron(x+112,y-98,4,{f:'#000',m:'none'})+P(`M${x+118} ${y-66} q 6 16 -6 22 q -8 -10 0 -22`,'#e53935','#b71c1c',1);
 s+=que(x-20,y+66,x-26,y+110,'#f9a825',5)+que(x+20,y+66,x+26,y+110,'#f9a825',5)+P(`M${x-40} 318 L${x-26} ${y+110} L${x-12} 318`,'none','#f9a825',4)+P(`M${x+12} 318 L${x+26} ${y+110} L${x+40} 318`,'none','#f9a825',4);return s};
them(ganNhan({id:'m2kh_x1_bophanga',mon:XH,lop:[1],bai:'Bài 17',ten:'Các bộ phận của con vật: con gà',
 mota:'Kéo tên bộ phận vào đúng ô chỉ trên hình con gà rồi bấm Kiểm tra. Con vật thường có đầu, mình và bộ phận để di chuyển (chân, cánh, vây…). Gà có hai chân để đi, có cánh.',
 kt:[640,380],khay:{x:8,y:8,w:624},hinh:hinhGa,
 nhan:[['Đầu',560,110,440,128],['Mình',110,250,250,230],['Cánh',560,230,370,225],['Chân',110,316,300,300]],
 gv:G('Chỉ và nói được tên các bộ phận bên ngoài của con vật: đầu, mình, cơ quan di chuyển.',['Con gà có những bộ phận nào?','Gà di chuyển bằng bộ phận nào?','Con cá di chuyển bằng gì? Con chim di chuyển bằng gì?'],['Bước 1: HS quan sát con gà.','Bước 2: Kéo nhãn.','Bước 3: Kiểm tra, đọc to tên bộ phận.','Bước 4: So sánh với con cá, con chim.'],['Gà đi bằng gì? (chân)','Kể tên 3 bộ phận của con gà. (đầu, mình, chân)'])}));

them(phanLoai({id:'m2kh_x1_vatnuoi',mon:XH,lop:[1],bai:'Bài 18',ten:'Chăm sóc và bảo vệ vật nuôi',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Cần cho vật nuôi ăn, uống đủ, giữ chuồng sạch, tắm cho chó mèo; không trêu chọc, đánh đập vật nuôi; rửa tay sau khi chơi với vật nuôi.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Cho gà ăn',0],['Cho chó uống nước sạch',0],['Dọn chuồng sạch sẽ',0],['Rửa tay sau khi chơi với mèo',0],['Kéo đuôi mèo',1],['Đánh chó',1],['Trêu chọc khi chó đang ăn',1],['Bỏ đói vật nuôi',1]],
 gv:G('Nêu được việc làm chăm sóc, bảo vệ vật nuôi và giữ an toàn khi tiếp xúc với vật nuôi.',['Nhà em nuôi con vật gì? Em chăm sóc nó thế nào?','Vì sao không nên trêu chọc chó khi nó đang ăn?','Vì sao cần rửa tay sau khi chơi với vật nuôi?'],['Bước 1: HS kể về vật nuôi ở nhà.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra, giải thích.','Bước 4: Nhắc an toàn: phòng chó cắn, mèo cào.'],['Có nên kéo đuôi mèo không? (không)','Chơi với mèo xong cần làm gì? (rửa tay)'])}));

/* Bài 20 – cơ thể em */
const hinhNguoi=K=>{let s=R(K,0,0,640,400,{f:'#f3e5f5',m:'none'});const x=320;
 s+=K.tron(x,90,40,{f:'#ffe0b2',m:'#8d6e63',w:2})+P(`M${x-38} 80 Q ${x} 30 ${x+38} 80 Q ${x+20} 58 ${x-38} 80 Z`,'#5d4037')+K.tron(x-14,92,4,{f:'#000',m:'none'})+K.tron(x+14,92,4,{f:'#000',m:'none'})+P(`M${x-10} 108 q 10 8 20 0`,'none','#c62828',2);
 s+=R(K,x-12,128,24,16,{f:'#ffe0b2',m:'#8d6e63'})+P(`M${x-50} 144 L${x+50} 144 L${x+42} 260 L${x-42} 260 Z`,'#42a5f5','#1565c0',2);
 s+=que(x-50,150,x-100,250,'#ffe0b2',18)+que(x+50,150,x+100,250,'#ffe0b2',18)+R(K,x-42,258,84,30,{f:'#1a237e',m:'#0d47a1'})+que(x-22,288,x-26,380,'#ffe0b2',20)+que(x+22,288,x+26,380,'#ffe0b2',20);return s};
them(ganNhan({id:'m2kh_x1_cothe',mon:XH,lop:[1],bai:'Bài 20',ten:'Các bộ phận bên ngoài của cơ thể',
 mota:'Kéo tên bộ phận vào đúng ô chỉ trên hình bạn nhỏ rồi bấm Kiểm tra. Cơ thể người gồm ba phần: đầu, mình và tay, chân. Cổ nối đầu với mình.',
 kt:[640,400],khay:{x:8,y:8,w:624},hinh:hinhNguoi,
 nhan:[['Đầu',130,90,282,90],['Cổ',520,136,332,136],['Mình',520,210,362,210],['Tay',130,220,236,224],['Chân',520,340,346,340]],
 gv:G('Chỉ và nói được tên các bộ phận bên ngoài của cơ thể; biết giữ vệ sinh thân thể.',['Cơ thể em gồm mấy phần? Đó là những phần nào?','Tay giúp em làm những việc gì?','Em làm gì để giữ cơ thể sạch sẽ?'],['Bước 1: Trò chơi "Chỉ nhanh – nói đúng" theo hiệu lệnh.','Bước 2: Kéo nhãn trên hình.','Bước 3: Kiểm tra.','Bước 4: Hát và vận động bài hát về các bộ phận cơ thể.'],['Cơ thể gồm mấy phần? (ba phần: đầu, mình, tay chân)','Bộ phận nào nối đầu với mình? (cổ)'])}));

them(phanLoai({id:'m2kh_x1_giacquan',mon:XH,lop:[1],bai:'Bài 21',ten:'Em nhận biết bằng giác quan nào?',
 mota:'Kéo mỗi hoạt động vào giác quan giúp em nhận biết rồi bấm Kiểm tra. Mắt để nhìn, tai để nghe, mũi để ngửi, lưỡi để nếm, da để cảm nhận nóng, lạnh, mềm, cứng. Cần bảo vệ các giác quan.',
 nhom:[['Mắt','#e3f2fd'],['Tai','#fff3e0'],['Mũi','#e8f5e9'],['Lưỡi','#fce4ec'],['Da','#f3e5f5']],
 the:[['Nhìn cầu vồng',0],['Xem tranh',0],['Nghe chim hót',1],['Nghe tiếng còi xe',1],['Ngửi mùi hoa',2],['Ngửi mùi khét',2],['Nếm vị chua của chanh',3],['Biết kẹo ngọt',3],['Sờ thấy đá lạnh',4],['Sờ lông mèo mềm',4]],
 gv:G('Nêu được tên, chức năng của các giác quan; biết bảo vệ mắt, tai, mũi, lưỡi, da.',['Nhờ đâu em biết bông hoa có màu đỏ? Có mùi thơm?','Nếu bịt mắt lại, em có nhận ra đồ vật bằng cách nào?','Em làm gì để bảo vệ mắt và tai?'],['Bước 1: Trò chơi "Đoán đồ vật" bịt mắt.','Bước 2: Kéo thẻ vào giác quan.','Bước 3: Kiểm tra.','Bước 4: Thảo luận cách bảo vệ các giác quan.'],['Em nghe bằng gì? (tai)','Em biết đá lạnh nhờ gì? (da)'])}));

them(phanLoai({id:'m2kh_x1_anuong',mon:XH,lop:[1],bai:'Bài 22',ten:'Ăn, uống hằng ngày: nên ăn nhiều hay hạn chế?',
 mota:'Kéo mỗi món vào cột phù hợp rồi bấm Kiểm tra. Cần ăn đủ ba bữa với cơm, rau, thịt, cá, trứng, hoa quả, uống đủ nước, sữa; hạn chế đồ ngọt, nước có ga, đồ chiên rán, bim bim.',
 nhom:[['Nên ăn, uống đều đặn','#e8f5e9'],['Nên hạn chế','#fbe9e7']],
 the:[['Cơm',0],['Rau xanh',0],['Cá, trứng',0],['Hoa quả',0],['Sữa',0],['Nước đun sôi',0],['Kẹo',1],['Nước ngọt có ga',1],['Bim bim',1],['Đồ chiên rán',1]],
 gv:G('Nêu được tên các bữa ăn trong ngày, lợi ích của việc ăn uống đầy đủ; biết lựa chọn thức ăn có lợi cho sức khoẻ.',['Mỗi ngày em ăn mấy bữa?','Vì sao cần ăn nhiều rau, quả?','Vì sao không nên ăn nhiều kẹo?'],['Bước 1: HS kể bữa ăn ở nhà.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Lập "đĩa ăn của em" gồm cơm, rau, thịt/cá, quả.'],['Có nên uống nhiều nước ngọt có ga không? (không, nên hạn chế)','Mỗi ngày ăn mấy bữa chính? (ba bữa)'])}));

them(phanLoai({id:'m2kh_x1_vandong',mon:XH,lop:[1],bai:'Bài 23',ten:'Vận động và nghỉ ngơi',
 mota:'Kéo mỗi hoạt động vào cột "Vận động" hoặc "Nghỉ ngơi" rồi bấm Kiểm tra. Cần vận động vừa sức và nghỉ ngơi hợp lí để cơ thể khoẻ mạnh, học tập tốt.',
 nhom:[['Vận động','#fff3e0'],['Nghỉ ngơi','#e3f2fd']],
 the:[['Nhảy dây',0],['Đá bóng',0],['Bơi',0],['Tập thể dục',0],['Ngủ trưa',1],['Nghe nhạc nhẹ',1],['Đọc truyện',1],['Ngồi thư giãn',1]],
 gv:G('Kể được các hoạt động vận động và nghỉ ngơi có lợi; biết sắp xếp thời gian vận động, nghỉ ngơi hợp lí.',['Em thích vận động gì?','Sau khi chạy nhảy nhiều, em cần làm gì?','Vì sao cần ngủ đủ giấc?'],['Bước 1: HS kể hoạt động hằng ngày.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Lập thời gian biểu đơn giản một ngày.'],['Ngủ trưa là vận động hay nghỉ ngơi? (nghỉ ngơi)','Kể 1 hoạt động vận động. (nhảy dây…)'])}));

them(phanLoai({id:'m2kh_x1_tubaove',mon:XH,lop:[1],bai:'Bài 24',ten:'Tự bảo vệ mình',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Không ai được chạm vào vùng riêng tư của em. Khi gặp tình huống làm em sợ hãi, hãy nói "Không!", chạy đi và kể ngay với người lớn tin cậy.',
 nhom:[['Em nên làm','#e8f5e9'],['Em không nên làm','#fbe9e7']],
 the:[['Nói "Không!" khi bị chạm vào người',0],['Kể ngay với bố mẹ, thầy cô',0],['Đi chơi cùng bạn bè',0],['Nhận quà của người lạ',1],['Đi theo người lạ',1],['Giữ bí mật khi bị bắt nạt',1]],
 gv:G('Nhận biết vùng riêng tư của cơ thể; biết nói "Không!", tránh xa và kể với người lớn tin cậy khi gặp tình huống nguy hiểm.',['Những ai là người lớn em tin cậy?','Nếu người lạ cho kẹo và rủ đi chơi, em làm gì?','Vì sao không nên giữ bí mật khi bị bắt nạt?'],['Bước 1: GV giới thiệu vùng riêng tư bằng tranh phù hợp lứa tuổi.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Luyện nói "Không!", chạy đi, kể lại với người lớn.'],['Người lạ cho quà, em làm gì? (không nhận, báo người lớn)','Khi bị bắt nạt, em kể với ai? (bố mẹ, thầy cô)'])}));

/* Bài 26 – bầu trời ban ngày và ban đêm */
them({id:'m2kh_x1_bautroi',mon:XH,lop:[1],bai:'Bài 26',ten:'Bầu trời ban ngày và ban đêm',
 mota:'Kéo thanh trượt giờ trong ngày (hoặc bấm Chạy). Ban ngày có Mặt Trời chiếu sáng, bầu trời sáng, có mây; Mặt Trời mọc buổi sáng, lên cao buổi trưa, lặn buổi chiều. Ban đêm bầu trời tối, có thể nhìn thấy Mặt Trăng và các vì sao.',
 kt:[620,340],hoatHinh:true,tham:{h:{min:0,max:23,buoc:1,mac:9,ten:'Giờ',dv:'giờ'}},
 trangthai:()=>({f:0}),khiDoi:(v,st)=>{st.f=0},buoc:(v,st,dt)=>{st.f+=dt*2;while(st.f>=1){st.f-=1;v.h=(v.h+1)%24}},
 ve:(v,st,t,K)=>{const h=v.h+(st.f||0),ngay=h>=6&&h<18,f=ngay?Math.sin((h-6)/12*Math.PI):0;let s=R(K,0,0,620,340,{f:ngay?mix('#ffcc80','#64b5f6',Math.min(1,f*1.6)):'#1a237e',m:'none'})+R(K,0,260,620,80,{f:ngay?'#81c784':'#1b5e20',m:'none'});
  if(ngay){const a=(h-6)/12*Math.PI,x=310-250*Math.cos(a),y=250-190*Math.sin(a);s+=mtroi(K,x,y,24);s+=may(K,120+((t*10)%500),70,0.8)+may(K,420,100,0.6)}
  else{const hh=h>=18?h-18:h+6,a=hh/12*Math.PI,x=310-250*Math.cos(a),y=250-190*Math.sin(a);s+=K.tron(x,y,20,{f:'#fff9c4',m:'#fff59d'})+K.tron(x+9,y-6,17,{f:'#1a237e',m:'none'});for(let i=0;i<30;i++)s+=K.tron(rd(i)*620,rd(i+30)*230,1+rd(i+2)*1.6,{f:'#fff',m:'none'})}
  s+=R(K,240,200,60,60,{f:'#fff3e0',m:'#6d4c41'})+P('M230 200 L270 170 L310 200 Z','#e57373','#b71c1c',1.5)+R(K,262,230,16,30,{f:'#8d6e63',m:'none'})+R(K,248,212,12,12,{f:ngay?'#bbdefb':'#fff176',m:'#6d4c41',w:1});
  s+=nhanBox(K,310,300,(Math.floor(h)+' giờ – ')+(h<6?'ban đêm':h<11?'buổi sáng':h<13?'buổi trưa':h<18?'buổi chiều':'buổi tối, ban đêm'),{w:240,c:14,dam:1});return s},
 so:v=>{const h=v.h;return [['Giờ',Math.floor(h)+' giờ'],['Ban ngày hay đêm',h>=6&&h<18?'ban ngày':'ban đêm'],['Trên bầu trời có',h>=6&&h<18?'Mặt Trời, mây':'Mặt Trăng, các vì sao'],['Bầu trời',h>=6&&h<18?'sáng':'tối']]},
 gv:G('Nêu được đặc điểm của bầu trời ban ngày và ban đêm; biết Mặt Trời mọc buổi sáng, lặn buổi chiều.',['Ban ngày nhìn lên bầu trời, em thấy gì?','Ban đêm bầu trời có gì?','Buổi sáng Mặt Trời ở đâu? Buổi trưa Mặt Trời ở đâu?','Vì sao không được nhìn thẳng vào Mặt Trời?'],['Bước 1: Đặt 7 giờ, 12 giờ, 17 giờ; HS mô tả.','Bước 2: Đặt 21 giờ; HS mô tả bầu trời đêm.','Bước 3: Bấm Chạy để xem cả ngày.','Bước 4: Giao HS quan sát bầu trời ở nhà buổi tối, vẽ tranh.'],['Ban đêm có thể thấy gì trên bầu trời? (Mặt Trăng, các vì sao)','Mặt Trời mọc vào buổi nào? (buổi sáng)'])});

them(phanLoai({id:'m2kh_x1_thoitiet',mon:XH,lop:[1],bai:'Bài 27',ten:'Thời tiết thay đổi, mặc gì cho phù hợp?',
 mota:'Kéo mỗi đồ dùng, trang phục vào kiểu thời tiết phù hợp rồi bấm Kiểm tra. Trời nắng cần đội mũ, mặc áo mát; trời mưa cần áo mưa, ô; trời rét cần mặc áo ấm, quàng khăn, đi tất.',
 nhom:[['Trời nắng nóng','#fff8e1'],['Trời mưa','#e3f2fd'],['Trời rét','#ede7f6']],
 the:[['Mũ rộng vành',0],['Áo cộc tay mỏng',0],['Bình nước mát',0],['Áo mưa',1],['Ô (dù)',1],['Ủng',1],['Áo len',2],['Khăn quàng cổ',2],['Tất, găng tay',2]],
 gv:G('Nhận biết một số hiện tượng thời tiết (nắng, mưa, gió, nóng, rét); biết lựa chọn trang phục phù hợp với thời tiết.',['Hôm nay thời tiết thế nào?','Khi trời rét, em mặc gì?','Vì sao cần đội mũ khi trời nắng?'],['Bước 1: HS quan sát thời tiết ngoài cửa sổ.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Trò chơi "Mặc đồ theo thời tiết".'],['Trời mưa cần mang gì? (áo mưa, ô)','Trời rét mặc gì? (áo len, khăn quàng)'])}));

/* ======================= TỰ NHIÊN VÀ XÃ HỘI 2 ======================= */
them(phanLoai({id:'m2kh_x2_thehe',mon:XH,lop:[2],bai:'Bài 1',ten:'Các thế hệ trong gia đình',
 mota:'Gia đình bạn Nam có ba thế hệ cùng chung sống. Kéo mỗi thành viên vào đúng thế hệ rồi bấm Kiểm tra. Thế hệ thứ nhất: ông bà; thế hệ thứ hai: bố mẹ; thế hệ thứ ba: con (Nam và anh chị em của Nam).',
 nhom:[['Thế hệ thứ nhất','#efebe9'],['Thế hệ thứ hai','#e3f2fd'],['Thế hệ thứ ba','#fff8e1']],
 the:[['Ông nội',0],['Bà nội',0],['Bố',1],['Mẹ',1],['Nam',2],['Chị gái của Nam',2],['Em trai của Nam',2]],
 gv:G('Nêu được các thế hệ trong một gia đình; phân biệt gia đình hai thế hệ, ba thế hệ.',['Gia đình em có mấy thế hệ? Gồm những ai?','Ông bà là thế hệ thứ mấy?','Em làm gì để thể hiện sự kính trọng ông bà, bố mẹ?'],['Bước 1: Giới thiệu gia đình bạn Nam.','Bước 2: Kéo thẻ vào thế hệ.','Bước 3: Kiểm tra.','Bước 4: HS vẽ sơ đồ các thế hệ trong gia đình mình.'],['Bố mẹ là thế hệ thứ mấy? (thứ hai)','Gia đình có ông bà, bố mẹ, con là gia đình mấy thế hệ? (ba thế hệ)'])}));

them(phanLoai({id:'m2kh_x2_nghe',mon:XH,lop:[2],bai:'Bài 2',ten:'Nghề nghiệp và nơi làm việc',
 mota:'Kéo mỗi nghề vào nơi người làm nghề đó thường làm việc rồi bấm Kiểm tra. Mỗi nghề đều mang lại thu nhập cho gia đình và có ích cho xã hội.',
 nhom:[['Bệnh viện','#fce4ec'],['Trường học','#fff8e1'],['Cánh đồng','#e8f5e9'],['Nhà máy','#e3f2fd']],
 the:[['Bác sĩ',0],['Y tá',0],['Giáo viên',1],['Nhân viên thư viện',1],['Nông dân',2],['Kĩ sư nông nghiệp',2],['Công nhân',3],['Kĩ sư cơ khí',3]],
 gv:G('Nêu được tên nghề nghiệp, nơi làm việc của người lớn trong gia đình; biết ý nghĩa của các nghề.',['Bố mẹ em làm nghề gì? Làm việc ở đâu?','Nghề đó có ích gì cho xã hội?','Lớn lên em thích làm nghề gì?'],['Bước 1: HS kể nghề của người thân.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Phỏng vấn người thân về công việc.'],['Bác sĩ làm việc ở đâu? (bệnh viện)','Công nhân làm việc ở đâu? (nhà máy)'])}));

them(phanLoai({id:'m2kh_x2_ngodoc',mon:XH,lop:[2],bai:'Bài 3',ten:'Phòng tránh ngộ độc khi ở nhà',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Ngộ độc có thể do ăn thức ăn ôi thiu, uống nhầm thuốc, hoá chất, ngửi phải khí độc. Cần cất thuốc, chất tẩy rửa xa tầm tay trẻ em, có nhãn rõ ràng; ăn chín, uống sôi.',
 nhom:[['Có thể gây ngộ độc','#fbe9e7'],['Phòng tránh ngộ độc','#e8f5e9']],
 the:[['Ăn thức ăn ôi thiu',0],['Uống thuốc không theo chỉ dẫn',0],['Đựng nước tẩy rửa trong chai nước uống',0],['Đốt than sưởi trong phòng kín',0],['Cất thuốc lên cao, xa tầm tay trẻ',1],['Để hoá chất đúng chỗ, có nhãn',1],['Ăn chín, uống sôi',1],['Bỏ thức ăn có mùi lạ',1]],
 gv:G('Nêu được nguyên nhân có thể gây ngộ độc khi ở nhà và cách phòng tránh; biết xử lí khi bản thân hoặc người nhà bị ngộ độc.',['Những thứ nào ở nhà có thể gây ngộ độc?','Vì sao không được đựng chất tẩy rửa trong chai nước uống?','Khi bị đau bụng, nôn sau khi ăn, em cần làm gì?'],['Bước 1: HS kể đồ vật có thể gây ngộ độc.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Thực hành: gọi người lớn, gọi cấp cứu 115.'],['Có nên ăn thức ăn ôi thiu không? (không)','Thuốc cần cất ở đâu? (nơi cao, xa tầm tay trẻ em)'])}));

them(phanLoai({id:'m2kh_x2_nhasach',mon:XH,lop:[2],bai:'Bài 4',ten:'Giữ sạch nhà ở',
 mota:'Kéo mỗi việc làm vào cột "Nên làm" hoặc "Không nên làm" rồi bấm Kiểm tra. Nhà ở sạch sẽ giúp mọi người khoẻ mạnh, tránh bệnh tật; mỗi người cần góp sức giữ nhà cửa gọn gàng, sạch sẽ.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Quét nhà, lau bàn ghế',0],['Gấp chăn màn',0],['Đổ rác đúng nơi',0],['Xếp giày dép gọn gàng',0],['Vứt vỏ bánh ra sàn',1],['Để quần áo bừa bãi',1],['Vẽ bậy lên tường',1],['Để bát đĩa bẩn qua đêm',1]],
 gv:G('Nêu được sự cần thiết của việc giữ sạch nhà ở; làm được một số việc phù hợp để giữ sạch nhà ở.',['Vì sao cần giữ nhà ở sạch sẽ?','Em đã làm gì để giữ nhà sạch?','Ai trong gia đình em làm việc nhà nhiều nhất?'],['Bước 1: HS kể việc nhà đã làm.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Lập bảng phân công việc nhà trong tuần.'],['Có nên vứt rác ra sàn nhà không? (không)','Kể 2 việc giữ sạch nhà ở. (quét nhà, lau bàn…)'])}));

them(phanLoai({id:'m2kh_x2_antoantruong',mon:XH,lop:[2],bai:'Bài 8',ten:'Hoạt động an toàn và không an toàn ở trường',
 mota:'Kéo mỗi hoạt động vào cột phù hợp rồi bấm Kiểm tra. Ở trường cần chơi trò chơi an toàn; không trèo cây, trèo lan can, xô đẩy nhau, chạy nhảy trên cầu thang.',
 nhom:[['An toàn','#e8f5e9'],['Không an toàn','#fbe9e7']],
 the:[['Chơi đá cầu',0],['Nhảy dây',0],['Đọc sách ở thư viện',0],['Đi bên phải cầu thang',0],['Trèo cây',1],['Ngồi trên lan can',1],['Xô đẩy nhau',1],['Chạy nhảy trên cầu thang',1]],
 gv:G('Nhận biết được hoạt động an toàn, không an toàn ở trường; biết cách phòng tránh rủi ro.',['Những trò chơi nào có thể gây nguy hiểm?','Khi thấy bạn trèo lan can, em sẽ làm gì?','Khi bị thương ở trường, em cần báo cho ai?'],['Bước 1: HS kể trò chơi ở trường.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Lập "Nội quy vui chơi an toàn" của lớp.'],['Có nên trèo cây ở trường không? (không)','Đi cầu thang thế nào cho an toàn? (đi bên phải, không chạy nhảy)'])}));

them(phanLoai({id:'m2kh_x2_vesinhtruong',mon:XH,lop:[2],bai:'Bài 9',ten:'Giữ vệ sinh trường học',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Trường học sạch đẹp giúp học sinh khoẻ mạnh, học tập tốt. Cần bỏ rác đúng nơi, giữ nhà vệ sinh sạch, chăm sóc cây xanh.',
 nhom:[['Giữ vệ sinh trường học','#e8f5e9'],['Làm bẩn trường học','#fbe9e7']],
 the:[['Bỏ rác vào thùng',0],['Dội nước sau khi đi vệ sinh',0],['Tưới cây trong sân trường',0],['Lau bàn ghế lớp học',0],['Vứt giấy ra sân',1],['Viết bậy lên bàn',1],['Khạc nhổ bừa bãi',1],['Bẻ cành cây',1]],
 gv:G('Nêu được việc cần làm để giữ vệ sinh trường học và lợi ích của việc đó.',['Trường học sạch đẹp có lợi gì?','Em đã làm gì để giữ lớp học sạch?','Nếu thấy bạn vứt rác bừa bãi, em làm gì?'],['Bước 1: Quan sát thực tế sân trường.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Tổ chức tổng vệ sinh lớp học.'],['Rác cần bỏ ở đâu? (thùng rác)','Có nên viết bậy lên bàn không? (không)'])}));

/* Bài 11–12 – mua bán hàng hoá */
const HANG=[['Bút chì',3000],['Quyển vở',7000],['Thước kẻ',4000],['Cục tẩy',2000],['Hộp bút màu',9000]];
them({id:'m2kh_x2_muaban',mon:XH,lop:[2],bai:'Bài 12',ten:'Thực hành mua bán hàng hoá',
 mota:'Bấm "Món khác" để chọn món hàng, rồi bấm các tờ tiền để trả. Khi số tiền đưa bằng hoặc nhiều hơn giá, người bán trả lại tiền thừa. Khi mua hàng cần hỏi giá, trả đủ tiền, kiểm tra lại hàng và tiền thừa; nói lời cảm ơn.',
 kt:[620,330],trangthai:()=>({k:0,tra:0,to:[]}),
 nut:[{ten:'Món khác',lam:(v,st)=>{st.k=(st.k+1)%HANG.length;st.tra=0;st.to=[]}},{ten:'1 000 đồng',lam:(v,st)=>{st.tra+=1000;st.to.push(1000)}},{ten:'2 000 đồng',lam:(v,st)=>{st.tra+=2000;st.to.push(2000)}},{ten:'5 000 đồng',lam:(v,st)=>{st.tra+=5000;st.to.push(5000)}},{ten:'10 000 đồng',lam:(v,st)=>{st.tra+=10000;st.to.push(10000)}},{ten:'Lấy lại tiền',lam:(v,st)=>{st.tra=0;st.to=[]}}],
 ve:(v,st,t,K)=>{const [ten,gia]=HANG[st.k];const d=x=>ngh(x)+' đồng';let s=R(K,0,0,620,330,{f:'#fff8e1',m:'none'});
  s+=R(K,30,30,260,200,{f:'#ffe0b2',m:'#8d6e63',r:10})+R(K,30,30,260,36,{f:'#ef6c00',m:'none',r:10})+K.chu(160,54,'CỬA HÀNG VĂN PHÒNG PHẨM',{c:12,dam:1,m:'#fff'});
  HANG.forEach((h,i)=>{const on=i===st.k;s+=R(K,42,76+i*29,236,24,{f:on?'#fff59d':'#fff',m:on?'#f57f17':'#cfd8dc',r:5})+K.chu(52,93+i*29,h[0],{a:'start',c:13,dam:on?1:0})+K.chu(268,93+i*29,d(h[1]),{a:'end',c:13,dam:1,m:'#c62828'})});
  s+=nguoi(K,330,230,1.4,'#42a5f5')+nguoi(K,560,230,1.5,'#ef5350');s+=K.chu(330,250,'Người bán',{c:12,dam:1})+K.chu(560,250,'Em (người mua)',{c:12,dam:1});
  const C={1000:'#bcaaa4',2000:'#a1887f',5000:'#90caf9',10000:'#a5d6a7'};st.to.slice(-8).forEach((x,i)=>{s+=R(K,380+(i%4)*56,60+Math.floor(i/4)*34,50,26,{f:C[x],m:'#5d4037',r:3})+K.chu(405+(i%4)*56,78+Math.floor(i/4)*34,String(x/1000)+'k',{c:11,dam:1})});
  const thua=st.tra-gia;s+=R(K,20,262,580,58,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(36,284,'Mua: '+ten+' – giá '+d(gia),{a:'start',c:14,dam:1})+K.chu(36,308,'Em đã đưa: '+d(st.tra),{a:'start',c:13});
  s+=K.chu(584,296,st.tra===0?'Hãy bấm tờ tiền để trả':thua<0?'Còn thiếu '+d(-thua):thua===0?'Đủ tiền – không có tiền thừa':'Tiền thừa nhận lại: '+d(thua),{a:'end',c:14,dam:1,m:thua<0?'#c62828':'#2e7d32'});return s},
 so:(v,st)=>{const [ten,gia]=HANG[st.k],th=st.tra-gia;return [['Món hàng',ten],['Giá',ngh(gia)+' đồng'],['Đã đưa',ngh(st.tra)+' đồng'],['Kết quả',st.tra===0?'–':th<0?'còn thiếu':th===0?'vừa đủ':'trả lại '+ngh(th)+' đồng']]},
 gv:G('Thực hành mua bán hàng hoá: hỏi giá, trả tiền, nhận tiền thừa; biết lựa chọn hàng hoá cần thiết, giao tiếp lịch sự.',['Muốn mua một quyển vở, em cần hỏi người bán điều gì?','Quyển vở giá 7 000 đồng, em đưa tờ 10 000 đồng thì được trả lại bao nhiêu?','Khi nhận hàng và tiền thừa, em cần làm gì?','Vì sao cần lựa chọn mua những thứ thật sự cần thiết?'],['Bước 1: GV đóng vai người bán, HS mua thử.','Bước 2: Nhóm đôi luân phiên mua 3 món, tính tiền thừa.','Bước 3: Kiểm tra bằng mô phỏng.','Bước 4: Liên hệ hoạt động mua bán ở chợ, siêu thị nơi em sống.'],['Bút chì giá 3 000 đồng, đưa 5 000 đồng thì được trả lại bao nhiêu? (2 000 đồng)','Mua hàng xong cần nói gì? (cảm ơn)'])});

them(phanLoai({id:'m2kh_x2_phuongtien',mon:XH,lop:[2],bai:'Bài 13',ten:'Phương tiện giao thông đi trên loại đường nào?',
 mota:'Kéo mỗi phương tiện vào loại đường giao thông của nó rồi bấm Kiểm tra. Có đường bộ, đường sắt, đường thuỷ và đường hàng không; mỗi loại đường có những phương tiện riêng.',
 nhom:[['Đường bộ','#efebe9'],['Đường sắt','#eceff1'],['Đường thuỷ','#e3f2fd'],['Đường hàng không','#ede7f6']],
 the:[['Xe máy',0],['Ô tô',0],['Xe đạp',0],['Tàu hoả',1],['Tàu điện trên cao',1],['Thuyền',2],['Ca nô',2],['Tàu thuỷ',2],['Máy bay',3],['Trực thăng',3]],
 gv:G('Kể được tên các loại đường giao thông và phương tiện đi trên mỗi loại đường.',['Có những loại đường giao thông nào?','Gia đình em thường đi bằng phương tiện gì?','Ở địa phương em có loại đường giao thông nào?'],['Bước 1: HS kể phương tiện đã đi.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Liên hệ an toàn khi đi các phương tiện.'],['Tàu hoả đi trên đường nào? (đường sắt)','Ca nô đi trên đường nào? (đường thuỷ)'])}));

/* Bài 13 – biển báo giao thông */
const BB=[['Cấm người đi bộ',0],['Cấm xe đạp',0],['Trẻ em',1],['Đường người đi bộ cắt ngang',1],['Nơi đỗ xe',2],['Điểm dừng xe buýt',2]],NBB=['Biển báo cấm','Biển báo nguy hiểm','Biển báo chỉ dẫn'];
const nguoiDi=(K,x,y,s,m)=>K.tron(x,y-22*s,4*s,{f:m,m:'none'})+que(x,y-17*s,x-2*s,y-4*s,m,3*s)+que(x-2*s,y-4*s,x-8*s,y+8*s,m,2.5*s)+que(x-2*s,y-4*s,x+5*s,y+8*s,m,2.5*s)+que(x,y-14*s,x-7*s,y-6*s,m,2.2*s)+que(x,y-14*s,x+6*s,y-8*s,m,2.2*s);
const veBien=(K,k,x,y)=>{let s='';const o=BB[k][1];
 if(o===0){s+=K.tron(x,y,60,{f:'#fff',m:'#d32f2f',w:12});s+=k===0?nguoiDi(K,x,y+10,2,'#212121'):K.tron(x-18,y+14,12,{f:'none',m:'#212121',w:4})+K.tron(x+18,y+14,12,{f:'none',m:'#212121',w:4})+que(x-18,y+14,x,y-6,'#212121',4)+que(x,y-6,x+18,y+14,'#212121',4)+que(x-4,y-12,x+6,y-12,'#212121',4);s+=que(x-40,y-40,x+40,y+40,'#d32f2f',9)}
 else if(o===1){s+=K.da([[x,y-62],[x+68,y+52],[x-68,y+52]],{f:'#ffeb3b',m:'#d32f2f',w:9});s+=k===2?nguoiDi(K,x-12,y+30,1.6,'#212121')+nguoiDi(K,x+14,y+34,1.2,'#212121'):nguoiDi(K,x,y+30,1.8,'#212121')+[0,1,2].map(i=>R(K,x-30+i*22,y+38,14,5,{f:'#212121',m:'none'})).join('')}
 else{s+=R(K,x-58,y-58,116,116,{f:'#1565c0',m:'#fff',w:4,r:8});s+=k===4?K.chu(x,y+28,'P',{c:76,dam:1,m:'#fff'}):R(K,x-34,y-20,68,34,{f:'#fff',m:'none',r:6})+K.tron(x-20,y+18,7,{f:'#fff',m:'none'})+K.tron(x+20,y+18,7,{f:'#fff',m:'none'})+R(K,x-28,y-14,16,12,{f:'#1565c0',m:'none'})+R(K,x-6,y-14,16,12,{f:'#1565c0',m:'none'})+R(K,x+16,y-14,12,12,{f:'#1565c0',m:'none'})}
 return s};
them({id:'m2kh_x2_bienbao',mon:XH,lop:[2],bai:'Bài 13',ten:'Nhận biết biển báo giao thông',
 mota:'Kéo thanh trượt để xem từng biển báo, rồi bấm nút nhóm em cho là đúng. Biển báo cấm: hình tròn, viền đỏ, nền trắng. Biển báo nguy hiểm: hình tam giác, viền đỏ, nền vàng. Biển báo chỉ dẫn: hình vuông hoặc chữ nhật, nền xanh.',
 kt:[620,320],tham:{k:{min:1,max:6,buoc:1,mac:1,ten:'Biển số (1–6)'}},trangthai:()=>({tl:{},dung:0}),khiDoi:(v,st)=>{},
 nut:NBB.map((n,j)=>({ten:n,lam:(v,st)=>{st.tl[v.k]=j}})),
 ve:(v,st,t,K)=>{const k=v.k-1,o=BB[k][1];let s=R(K,0,0,620,320,{f:'#eceff1',m:'none'})+que(160,230,160,310,'#78909c',8)+veBien(K,k,160,150);
  s+=K.chu(160,40,'Biển số '+v.k+': '+BB[k][0],{c:14,dam:1});const tl=st.tl[v.k];
  s+=R(K,320,40,280,130,{f:'#fff',m:'#cfd8dc',r:8});if(tl==null)s+=K.chu(460,100,'Biển này thuộc nhóm nào?',{c:14,dam:1})+K.chu(460,124,'Bấm một trong ba nút bên dưới',{c:12,m:'#757575'});
  else{const ok=tl===o;s+=K.chu(460,80,ok?'✓ Đúng rồi!':'✗ Chưa đúng',{c:18,dam:1,m:ok?'#2e7d32':'#c62828'})+K.chu(460,110,'Đây là '+NBB[o].toLowerCase(),{c:13,dam:1})+K.chu(460,134,['hình tròn, viền đỏ, nền trắng','hình tam giác, viền đỏ, nền vàng','hình vuông, nền xanh'][o],{c:12,m:'#455a64'})}
  const n=Object.keys(st.tl).length,d=Object.keys(st.tl).filter(x=>st.tl[x]===BB[x-1][1]).length;s+=R(K,320,190,280,100,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(460,214,'Đã trả lời: '+n+' / 6 biển',{c:13})+K.chu(460,240,'Trả lời đúng: '+d,{c:15,dam:1,m:'#1565c0'});
  for(let i=0;i<6;i++){const x=i+1,c=st.tl[x]==null?'#cfd8dc':st.tl[x]===BB[i][1]?'#43a047':'#e53935';s+=K.tron(370+i*36,268,10,{f:c,m:'#fff',w:2})+K.chu(370+i*36,272,String(x),{c:10,dam:1,m:'#fff'})}return s},
 so:(v,st)=>{const n=Object.keys(st.tl).length,d=Object.keys(st.tl).filter(x=>st.tl[x]===BB[x-1][1]).length;return [['Biển đang xem',BB[v.k-1][0]],['Thuộc nhóm',st.tl[v.k]==null?'?':NBB[BB[v.k-1][1]]],['Đã trả lời',n+' / 6'],['Trả lời đúng',String(d)]]},
 gv:G('Nhận biết, phân loại được biển báo cấm, biển báo nguy hiểm, biển báo chỉ dẫn qua hình dạng, màu sắc; nêu ý nghĩa một số biển báo.',['Biển báo cấm có hình dạng, màu sắc thế nào?','Gặp biển báo "Trẻ em", người lái xe cần làm gì?','Trên đường đến trường em thấy biển báo nào?'],['Bước 1: GV giới thiệu 3 nhóm biển báo.','Bước 2: HS lần lượt xem 6 biển và chọn nhóm.','Bước 3: Xem kết quả, giải thích dựa vào hình dạng, màu sắc.','Bước 4: Vẽ một biển báo em thường gặp.'],['Biển hình tam giác, viền đỏ, nền vàng là biển gì? (biển báo nguy hiểm)','Biển chữ P trên nền xanh có nghĩa gì? (nơi đỗ xe)'])});

them(phanLoai({id:'m2kh_x2_thamgiagt',mon:XH,lop:[2],bai:'Bài 14',ten:'Tham gia giao thông an toàn',
 mota:'Kéo mỗi hành vi vào cột "Đúng" hoặc "Sai" rồi bấm Kiểm tra. Khi đi xe máy phải đội mũ bảo hiểm; đi ô tô phải thắt dây an toàn; đi bộ trên vỉa hè; không thò đầu, tay ra ngoài cửa sổ xe.',
 nhom:[['Đúng','#e8f5e9'],['Sai','#fbe9e7']],
 the:[['Đội mũ bảo hiểm khi ngồi xe máy',0],['Thắt dây an toàn khi đi ô tô',0],['Đi bộ trên vỉa hè',0],['Mặc áo phao khi đi thuyền',0],['Thò đầu ra ngoài cửa sổ xe buýt',1],['Đứng trên xe máy đang chạy',1],['Chơi đùa dưới lòng đường',1],['Chạy qua đường không nhìn',1]],
 gv:G('Nêu được quy định khi đi trên một số phương tiện giao thông; có ý thức tuân thủ.',['Vì sao phải đội mũ bảo hiểm khi ngồi sau xe máy?','Khi đi xe buýt, em cần lưu ý gì?','Em đã nhắc người thân thực hiện an toàn giao thông thế nào?'],['Bước 1: HS kể cách đi đến trường.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Thực hành đội mũ bảo hiểm đúng cách.'],['Ngồi xe máy cần đội gì? (mũ bảo hiểm)','Có nên thò tay ra cửa sổ xe không? (không)'])}));

them(phanLoai({id:'m2kh_x2_noisongtv',mon:XH,lop:[2],bai:'Bài 16',ten:'Thực vật sống ở đâu?',
 mota:'Kéo mỗi cây vào nơi sống của nó rồi bấm Kiểm tra. Thực vật có thể sống trên cạn hoặc dưới nước.',
 nhom:[['Sống trên cạn','#f1f8e9'],['Sống dưới nước','#e3f2fd']],
 the:[['Cây bàng',0],['Cây xương rồng',0],['Cây thông',0],['Cây cam',0],['Cây sen',1],['Cây súng',1],['Bèo tây',1],['Rong',1]],
 gv:G('Nêu được tên và nơi sống của một số thực vật: trên cạn, dưới nước.',['Kể tên cây sống trên cạn mà em biết.','Cây sen sống ở đâu?','Vì sao cây xương rồng sống được ở nơi khô hạn?'],['Bước 1: HS kể cây quen thuộc.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Quan sát cây trong vườn trường.'],['Cây súng sống ở đâu? (dưới nước)','Cây thông sống ở đâu? (trên cạn)'])}));

them(phanLoai({id:'m2kh_x2_noisongdv',mon:XH,lop:[2],bai:'Bài 17',ten:'Động vật sống ở đâu?',
 mota:'Kéo mỗi con vật vào nơi sống của nó rồi bấm Kiểm tra. Động vật có thể sống trên cạn, dưới nước hoặc vừa sống trên cạn vừa sống dưới nước.',
 nhom:[['Trên cạn','#f1f8e9'],['Dưới nước','#e3f2fd'],['Vừa trên cạn vừa dưới nước','#fff3e0']],
 the:[['Con hổ',0],['Con gà',0],['Con voi',0],['Cá vàng',1],['Con tôm',1],['Con mực',1],['Con ếch',2],['Con rùa',2],['Con cua',2]],
 gv:G('Nêu được tên và nơi sống của một số động vật: trên cạn, dưới nước, vừa trên cạn vừa dưới nước.',['Con cá có sống được trên cạn không? Vì sao?','Kể tên con vật vừa sống trên cạn vừa sống dưới nước.','Em có thể làm gì để bảo vệ nơi sống của động vật?'],['Bước 1: HS kể con vật quen thuộc.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Trò chơi đoán con vật theo nơi sống.'],['Con ếch sống ở đâu? (vừa trên cạn vừa dưới nước)','Con mực sống ở đâu? (dưới nước)'])}));

them(phanLoai({id:'m2kh_x2_baovemt',mon:XH,lop:[2],bai:'Bài 18',ten:'Bảo vệ môi trường sống của thực vật và động vật',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Chặt phá rừng, săn bắt động vật, xả rác làm môi trường sống bị huỷ hoại; trồng cây, không săn bắt, giữ sạch nguồn nước giúp bảo vệ môi trường sống.',
 nhom:[['Bảo vệ môi trường sống','#e8f5e9'],['Làm hại môi trường sống','#fbe9e7']],
 the:[['Trồng cây gây rừng',0],['Thả cá con về sông',0],['Nhặt rác ở bãi biển',0],['Không bắt chim non',0],['Chặt phá rừng',1],['Đốt rừng',1],['Săn bắt động vật hoang dã',1],['Vứt rác xuống sông',1]],
 gv:G('Nêu được việc làm phá huỷ và việc làm bảo vệ môi trường sống của thực vật, động vật; có ý thức bảo vệ.',['Điều gì xảy ra với động vật khi rừng bị chặt phá?','Em đã làm gì để bảo vệ cây xanh, con vật?','Vì sao không nên bắt chim non?'],['Bước 1: Quan sát thẻ.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Làm tranh cổ động bảo vệ môi trường.'],['Đốt rừng có hại gì? (phá huỷ nơi sống của động, thực vật)','Kể 1 việc bảo vệ môi trường sống. (trồng cây…)'])}));

/* Bài 21 – cơ quan vận động: xương và cơ cánh tay */
them({id:'m2kh_x2_covandong',mon:XH,lop:[2],bai:'Bài 21',ten:'Xương và cơ giúp cánh tay cử động',
 mota:'Kéo thanh trượt (hoặc kéo điểm ở bàn tay) để gập, duỗi cánh tay. Khi gập tay, cơ ở mặt trước cánh tay co lại – ngắn và to ra; khi duỗi tay, cơ đó duỗi ra – dài và mỏng hơn. Nhờ xương và cơ phối hợp, cơ thể cử động được.',
 kt:[620,340],tham:{g:{min:0,max:140,buoc:5,mac:60,ten:'Góc gập khuỷu tay',dv:'°'}},
 ve:(v,st,t,K)=>{const sx=200,sy=70,ex=200,ey=220,a=(90-v.g)*Math.PI/180,L=150,hx=ex+L*Math.cos(a),hy=ey+L*Math.sin(a);let s='';
  s+=P(`M${sx-38} ${sy-20} Q ${sx} ${sy-40} ${sx+38} ${sy-20} L${sx+30} ${sy+10} L${sx-30} ${sy+10} Z`,'#ffe0b2','#8d6e63',1.5);
  s+=op(0.55,que(sx,sy+6,ex,ey,'#ffe0b2',62)+que(ex,ey,hx,hy,'#ffe0b2',46))+que(sx,sy,ex,ey,'#eceff1',14)+que(sx,sy,ex,ey,'#bdbdbd',2)+que(ex,ey,hx,hy,'#eceff1',12)+K.tron(ex,ey,10,{f:'#e0e0e0',m:'#757575'});
  const f=v.g/140,day=22+f*16,ax=ex+40*Math.cos(a),ay=ey+40*Math.sin(a);s+=P(`M${sx+6} ${sy+10} Q ${sx+day+16} ${(sy+ey)/2} ${ax+6*Math.sin(a)} ${ay-6*Math.cos(a)}`,'none','#e57373',day*0.9);
  s+=P(`M${sx-8} ${sy+10} Q ${sx-14-(1-f)*10} ${(sy+ey)/2} ${ex-6} ${ey+4}`,'none','#ef9a9a',10-f*4);
  s+=K.tron(hx,hy,18,{f:'#ffe0b2',m:'#8d6e63'});
  s+=K.duong(sx+day*0.6+20,(sy+ey)/2-20,360,80,{m:'#c62828',w:1})+K.chu(364,76,'Cơ (mặt trước)',{a:'start',c:12,dam:1,m:'#c62828'})+K.chu(364,94,f>0.3?'co lại: ngắn, to ra':'duỗi ra: dài, mỏng',{a:'start',c:12,m:'#c62828'});
  s+=K.chu(sx-60,(sy+ey)/2,'Xương',{a:'end',c:12,dam:1,m:'#455a64'})+K.duong(sx-56,(sy+ey)/2-4,sx-8,(sy+ey)/2,{w:1})+K.chu(ex-24,ey+30,'Khớp khuỷu tay',{a:'end',c:12,dam:1,m:'#455a64'});
  s+=nhanBox(K,460,300,v.g<15?'Tay duỗi thẳng':v.g>100?'Tay gập nhiều':'Tay đang gập',{w:200,c:14,dam:1});return s},
 diem:[{id:'b',vitri:v=>{const a=(90-v.g)*Math.PI/180;return [200+150*Math.cos(a),220+150*Math.sin(a)]},keo:(v,st,x,y)=>{let a=Math.atan2(y-220,x-200)*180/Math.PI;v.g=Math.round(cl(90-a,0,140)/5)*5}}],
 so:v=>[['Góc gập',v.g+'°'],['Cơ mặt trước',v.g>40?'co lại (ngắn, to)':'duỗi ra (dài, mỏng)'],['Bộ phận phối hợp','xương, cơ, khớp'],['Kết luận','nhờ cơ co, duỗi mà xương cử động']],
 gv:G('Chỉ và nói được tên một số xương, cơ, khớp; nêu được nhờ có cơ quan vận động mà cơ thể cử động được.',['Khi gập tay, cơ ở mặt trước cánh tay thay đổi thế nào?','Nếu không có xương, cơ thể sẽ ra sao?','Cơ quan vận động gồm những bộ phận nào?'],['Bước 1: HS tự gập tay, sờ bắp tay cảm nhận.','Bước 2: Kéo thanh trượt/điểm bàn tay, quan sát cơ.','Bước 3: Gọi tên xương, cơ, khớp.','Bước 4: Liên hệ vận động hằng ngày.'],['Gập tay thì cơ mặt trước co hay duỗi? (co lại)','Cơ quan vận động gồm gì? (xương, cơ, khớp)'])});

them(phanLoai({id:'m2kh_x2_tuthe',mon:XH,lop:[2],bai:'Bài 22',ten:'Chăm sóc, bảo vệ cơ quan vận động',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Ngồi học đúng tư thế, mang cặp bằng hai quai, ăn uống đủ chất, tập thể dục giúp xương và cơ phát triển tốt; mang vác quá nặng, ngồi cong lưng dễ làm cong vẹo cột sống.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Ngồi học thẳng lưng',0],['Đeo cặp bằng hai quai',0],['Uống sữa, ăn đủ chất',0],['Tập thể dục buổi sáng',0],['Ngồi cong lưng khi viết',1],['Mang vác vật quá nặng',1],['Xách cặp nặng một bên',1],['Nằm bò khi đọc sách',1]],
 gv:G('Nêu được việc nên, không nên làm để bảo vệ cơ quan vận động; thực hiện tư thế đúng khi ngồi học, mang cặp.',['Ngồi học thế nào là đúng tư thế?','Vì sao không nên xách cặp nặng một bên?','Thức ăn nào giúp xương chắc khoẻ?'],['Bước 1: HS thực hành tư thế ngồi.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Thi "Ai ngồi đúng tư thế".'],['Đeo cặp thế nào? (bằng hai quai)','Có nên ngồi cong lưng không? (không)'])}));

/* Bài 23 – cơ quan hô hấp, nhịp thở */
them({id:'m2kh_x2_hohap',mon:XH,lop:[2],bai:'Bài 23',ten:'Cơ quan hô hấp: hít vào, thở ra',
 mota:'Chọn hoạt động rồi bấm Chạy. Không khí đi vào qua mũi, khí quản, phế quản vào hai lá phổi (hít vào – lồng ngực phồng lên) rồi đi ra theo đường ngược lại (thở ra – lồng ngực xẹp xuống). Khi chạy nhảy, ta thở nhanh và sâu hơn lúc ngồi yên.',
 kt:[620,360],hoatHinh:true,tham:{h:{min:1,max:3,buoc:1,mac:1,ten:'Hoạt động (1 ngồi yên, 2 đi bộ, 3 chạy)'}},trangthai:()=>({ph:0,n:0}),khiDoi:(v,st)=>{st.n=0},
 buoc:(v,st,dt)=>{const r=[0,20,28,40][v.h]/60;const p0=st.ph;st.ph+=dt*r;if(Math.floor(st.ph)>Math.floor(p0))st.n++},
 ve:(v,st,t,K)=>{const ph=st.ph%1,hit=ph<0.5,f=hit?ph*2:2-ph*2,cx=230;let s=R(K,0,0,620,360,{f:'#f3e5f5',m:'none'});
  s+=P(`M${cx-120} 170 Q ${cx-130-f*12} 260 ${cx-100} 340 L${cx+100} 340 Q ${cx+130+f*12} 260 ${cx+120} 170 Q ${cx} 140 ${cx-120} 170 Z`,'#ffe0b2','#8d6e63',2);
  s+=K.tron(cx,70,46,{f:'#ffe0b2',m:'#8d6e63',w:2})+P(`M${cx+42} 66 q 16 6 4 18`,'#ffccbc','#8d6e63',1.5);
  s+=que(cx,108,cx,190,'#90caf9',10)+K.chu(cx+16,145,'Khí quản',{a:'start',c:12,dam:1});s+=que(cx,190,cx-34,215,'#90caf9',7)+que(cx,190,cx+34,215,'#90caf9',7)+K.duong(cx-70,170,cx-24,204,{w:1})+K.chu(cx-74,168,'Phế quản',{a:'end',c:12,dam:1});
  const sc=0.85+0.25*f;[-1,1].forEach(sd=>s+=E(cx+sd*58,262,44*sc,66*sc,'#f48fb1','#ad1457',2));s+=K.chu(cx-58,266,'Phổi',{c:13,dam:1,m:'#fff'})+K.chu(cx+58,266,'Phổi',{c:13,dam:1,m:'#fff'});
  s+=K.chu(cx+74,60,'Mũi',{a:'start',c:12,dam:1});for(let i=0;i<4;i++){const q=((t*1.5+i/4)%1);const x=cx+90+ (hit?(1-q):q)*80;s+=op(0.8,K.tron(x,72,4,{f:hit?'#64b5f6':'#bdbdbd',m:'none'}))}
  s+=K.mui(hit?cx+170:cx+60,96,hit?cx+60:cx+170,96,hit?'#1e88e5':'#757575',2.5)+K.chu(cx+115,116,hit?'HÍT VÀO':'THỞ RA',{c:13,dam:1,m:hit?'#1565c0':'#616161'});
  s+=R(K,420,150,185,170,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(512,174,['','Ngồi yên','Đi bộ','Chạy'][v.h],{c:14,dam:1})+K.chu(512,206,'Nhịp thở khoảng',{c:12})+K.chu(512,232,[0,20,28,40][v.h]+' lần/phút',{c:18,dam:1,m:'#c62828'})+K.chu(512,266,'Đã đếm: '+st.n+' lần thở',{c:13})+K.chu(512,292,'Lồng ngực: '+(hit?'phồng lên':'xẹp xuống'),{c:12,m:'#455a64'});return s},
 so:(v,st)=>[['Hoạt động',['','ngồi yên','đi bộ','chạy'][v.h]],['Nhịp thở (gần đúng)',[0,20,28,40][v.h]+' lần/phút'],['Đang',(st.ph%1)<0.5?'hít vào':'thở ra'],['Số lần thở đã đếm',String(st.n)]],
 gv:G('Chỉ và nói được tên các bộ phận chính của cơ quan hô hấp; mô tả đường đi của không khí khi hít vào, thở ra.',['Không khí đi vào phổi qua những bộ phận nào?','Khi hít vào, lồng ngực thay đổi thế nào?','Vì sao sau khi chạy ta thở nhanh hơn?','Vì sao nên thở bằng mũi?'],['Bước 1: HS đặt tay lên ngực, hít thở sâu.','Bước 2: Chạy mô phỏng, gọi tên các bộ phận.','Bước 3: Đổi hoạt động, so sánh nhịp thở.','Bước 4: HS đếm nhịp thở của mình trong 1 phút trước và sau khi nhảy tại chỗ.'],['Cơ quan hô hấp gồm những bộ phận nào? (mũi, khí quản, phế quản, phổi)','Chạy nhanh thì thở nhanh hay chậm? (nhanh hơn)'])});

them(phanLoai({id:'m2kh_x2_baovehohap',mon:XH,lop:[2],bai:'Bài 24',ten:'Chăm sóc, bảo vệ cơ quan hô hấp',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Cần đeo khẩu trang nơi bụi bẩn, giữ ấm cổ ngực khi trời lạnh, vệ sinh mũi họng, tránh khói thuốc lá, khói bụi.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Đeo khẩu trang khi ra đường',0],['Giữ ấm cổ khi trời lạnh',0],['Súc miệng bằng nước muối',0],['Trồng cây xanh quanh nhà',0],['Ngồi gần người hút thuốc',1],['Chơi nơi nhiều khói bụi',1],['Uống nhiều nước đá',1],['Ngoáy mũi bằng vật nhọn',1]],
 gv:G('Nêu được việc nên, không nên làm để bảo vệ cơ quan hô hấp; biết phòng tránh bệnh đường hô hấp.',['Vì sao cần đeo khẩu trang khi ra đường?','Khói thuốc lá có hại gì cho người hít phải?','Em làm gì khi trời trở lạnh?'],['Bước 1: HS kể việc làm hằng ngày.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Thực hành đeo khẩu trang đúng cách.'],['Khi ra đường bụi cần làm gì? (đeo khẩu trang)','Có nên ngồi gần người hút thuốc không? (không)'])}));

/* Bài 25 – cơ quan bài tiết nước tiểu */
them({id:'m2kh_x2_baitiet',mon:XH,lop:[2],bai:'Bài 25',ten:'Cơ quan bài tiết nước tiểu hoạt động thế nào?',
 mota:'Kéo thanh trượt lượng nước uống mỗi ngày rồi bấm Chạy. Hai quả thận lọc máu tạo thành nước tiểu; nước tiểu theo hai ống dẫn xuống bóng đái, bóng đái đầy thì thải ra ngoài qua ống đái. Uống đủ nước, nước tiểu có màu vàng nhạt; uống ít nước, nước tiểu vàng đậm.',
 kt:[620,350],hoatHinh:true,tham:{n:{min:0.5,max:2,buoc:0.25,mac:1.25,ten:'Nước uống mỗi ngày',dv:'lít'}},trangthai:()=>({b:0,lan:0}),khiDoi:(v,st)=>{st.b=0;st.lan=0},
 buoc:(v,st,dt)=>{st.b+=dt*v.n*0.35;if(st.b>=1){st.b=0;st.lan++}},
 ve:(v,st,t,K)=>{const cx=220,mau=mix('#fff59d','#ef6c00',cl((1.5-v.n)/1,0,1));let s=R(K,0,0,620,350,{f:'#fff',m:'none'});
  s+=P(`M${cx-130} 40 Q ${cx-150} 200 ${cx-110} 340 L${cx+110} 340 Q ${cx+150} 200 ${cx+130} 40 Z`,'#fff3e0','#d7ccc8',2);
  [-1,1].forEach(sd=>{s+=P(`M${cx+sd*70} 80 q ${sd*36} 10 ${sd*30} 50 q ${-sd*6} 30 ${-sd*30} 30 q ${sd*12} -30 0 -80 Z`,'#c62828','#7f0000',1.5)+E(cx+sd*78,120,24,40,'#e57373','#b71c1c',2);s+=P(`M${cx+sd*62} 140 Q ${cx+sd*50} 200 ${cx+sd*22} 250`,'none','#ffcc80',6)});
  const bh=40+st.b*30;s+=E(cx,272,36+st.b*10,bh*0.6,mau,'#e65100',2)+que(cx,300,cx,338,'#ffcc80',6);
  for(let i=0;i<6;i++){const q=(t*0.8+i/6)%1;[-1,1].forEach(sd=>{const x=cx+sd*(62-q*40),y=140+q*110;s+=K.tron(x,y,3,{f:mau,m:'#e65100',w:0.6})})}
  s+=K.chu(cx-118,96,'Thận',{a:'end',c:13,dam:1})+K.chu(cx+118,96,'Thận',{a:'start',c:13,dam:1})+K.chu(cx+60,200,'Ống dẫn nước tiểu',{a:'start',c:12,dam:1})+K.chu(cx+52,275,'Bóng đái',{a:'start',c:13,dam:1})+K.chu(cx+14,334,'Ống đái',{a:'start',c:12,dam:1});
  s+=R(K,420,60,185,200,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(512,84,'Nước uống: '+so(v.n,2)+' lít',{c:13,dam:1})+K.chu(512,114,'Màu nước tiểu',{c:12})+R(K,472,124,80,26,{f:mau,m:'#e65100',r:6})+K.chu(512,174,v.n>=1.25?'Uống đủ nước':v.n>=1?'Hơi ít nước':'Uống quá ít nước!',{c:14,dam:1,m:v.n>=1.25?'#2e7d32':'#c62828'})+K.chu(512,206,'Bóng đái đầy: '+so(st.b*100,0)+'%',{c:12})+K.chu(512,232,'Số lần đi tiểu: '+st.lan,{c:12});return s},
 so:(v,st)=>[['Nước uống',so(v.n,2)+' lít/ngày'],['Màu nước tiểu',v.n>=1.25?'vàng nhạt':v.n>=1?'vàng':'vàng đậm'],['Bóng đái',so(st.b*100,0)+'%'],['Lời khuyên','uống đủ nước, không nhịn tiểu']],
 gv:G('Chỉ và nói được tên các bộ phận chính của cơ quan bài tiết nước tiểu; nêu chức năng của thận và đường đi của nước tiểu.',['Thận có chức năng gì?','Nước tiểu đi từ thận ra ngoài qua những bộ phận nào?','Vì sao uống ít nước thì nước tiểu vàng đậm?','Vì sao không nên nhịn tiểu lâu?'],['Bước 1: HS gọi tên các bộ phận trên hình.','Bước 2: Chạy, mô tả đường đi của nước tiểu.','Bước 3: Thay đổi lượng nước uống, nhận xét màu nước tiểu.','Bước 4: Liên hệ thói quen uống nước của em.'],['Bộ phận nào lọc máu tạo thành nước tiểu? (thận)','Nước tiểu được chứa ở đâu? (bóng đái)'])});

them(phanLoai({id:'m2kh_x2_baovebaitiet',mon:XH,lop:[2],bai:'Bài 26',ten:'Chăm sóc, bảo vệ cơ quan bài tiết nước tiểu',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Cần uống đủ nước, không nhịn tiểu, ăn uống hợp lí (ít mặn), vệ sinh cơ thể hằng ngày.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Uống đủ nước mỗi ngày',0],['Đi vệ sinh khi buồn tiểu',0],['Tắm rửa, thay đồ lót hằng ngày',0],['Ăn nhiều rau, quả',0],['Nhịn tiểu lâu',1],['Ăn quá mặn',1],['Uống nhiều nước ngọt có ga',1],['Cả ngày uống rất ít nước',1]],
 gv:G('Nêu được việc nên, không nên làm để bảo vệ cơ quan bài tiết nước tiểu.',['Vì sao cần uống đủ nước?','Nhịn tiểu lâu có hại gì?','Mỗi ngày em uống khoảng bao nhiêu cốc nước?'],['Bước 1: HS kể thói quen uống nước.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Lập bảng theo dõi uống nước trong tuần.'],['Có nên nhịn tiểu không? (không)','Có nên ăn quá mặn không? (không)'])}));

/* Bài 28 – các mùa trong năm */
const MB=['đông','xuân','xuân','xuân','hè','hè','hè','thu','thu','thu','đông','đông'];
them({id:'m2kh_x2_cacmua',mon:XH,lop:[2],bai:'Bài 28',ten:'Các mùa trong năm',
 mota:'Kéo thanh trượt tháng và chọn nơi. Nhiều nơi có bốn mùa: xuân, hè, thu, đông (như miền Bắc nước ta); có nơi chỉ có hai mùa: mùa mưa và mùa khô (như miền Nam nước ta). Mỗi mùa có đặc điểm thời tiết khác nhau, cần mặc trang phục phù hợp.',
 kt:[620,330],hoatHinh:true,tham:{m:{min:1,max:12,buoc:1,mac:6,ten:'Tháng'},n:{min:1,max:2,buoc:1,mac:1,ten:'Nơi (1 miền Bắc, 2 miền Nam)'}},
 ve:(v,st,t,K)=>{const mua=v.n===1?MB[v.m-1]:(v.m>=5&&v.m<=11?'mưa':'khô');const C={xuân:['#e8f5e9','#a5d6a7'],hè:['#fff59d','#8bc34a'],thu:['#ffe0b2','#c5a35a'],đông:['#cfd8dc','#9e9e9e'],mưa:['#90a4ae','#66bb6a'],khô:['#fff59d','#d7b98e']}[mua];
  let s=R(K,0,0,620,330,{f:C[0],m:'none'})+R(K,0,240,620,90,{f:C[1],m:'none'});
  if(mua==='hè'||mua==='khô')s+=mtroi(K,520,60,30);if(mua==='xuân'){s+=may(K,480,60,0.8,'#eceff1');for(let i=0;i<30;i++){const y=(t*60+rd(i)*240)%240;s+=K.duong(rd(i+3)*620,y,rd(i+3)*620-1,y+4,{m:'#90a4ae',w:1})}}
  if(mua==='mưa'){s+=may(K,200,60,1.2,'#78909c')+may(K,460,70,1.1,'#78909c');for(let i=0;i<60;i++){const y=(t*300+rd(i)*240)%240;s+=K.duong(rd(i+3)*620,y,rd(i+3)*620-3,y+12,{m:'#1e88e5',w:1.4})}}
  if(mua==='thu'||mua==='đông')s+=may(K,420,70,0.9,mua==='đông'?'#b0bec5':'#fff');
  const tuoi=mua==='đông'?0.25:mua==='thu'?0.55:1;s+=cay(K,120,245,120,tuoi,{la:4,hoa:mua==='xuân'?'#f48fb1':null});if(mua==='thu')for(let i=0;i<6;i++){const q=(t*0.3+i/6)%1;s+=E(110+i*12+Math.sin(t*2+i)*15,130+q*110,5,3,'#ff9800','#e65100',1)}
  s+=nguoi(K,330,250,1.6,mua==='đông'?'#5d4037':mua==='mưa'?'#ffeb3b':'#4fc3f7');if(mua==='đông')s+=que(320,152,345,152,'#d32f2f',6);if(mua==='mưa')s+=P('M290 140 Q 330 100 370 140 Z','#ffeb3b','#f57f17',1.5);if(mua==='hè'||mua==='khô')s+=E(330,152,24,6,'#ffcc80','#e65100',1);
  const tm={xuân:'ấm áp, có mưa phùn, cây cối đâm chồi nảy lộc',hè:'nắng nóng, có mưa rào',thu:'mát mẻ, lá vàng rơi',đông:'lạnh, có gió rét',mưa:'mưa nhiều, ẩm ướt',khô:'ít mưa, nắng nhiều'}[mua];
  s+=R(K,400,140,205,92,{f:'rgba(255,255,255,.9)',m:'#cfd8dc',r:8})+K.chu(502,166,'Tháng '+v.m+' – '+(v.n===1?'miền Bắc':'miền Nam'),{c:12})+K.chu(502,192,'Mùa '+mua,{c:18,dam:1,m:'#4a148c'})+K.chu(502,216,tm,{c:10,m:'#37474f'});return s},
 so:v=>{const mua=v.n===1?MB[v.m-1]:(v.m>=5&&v.m<=11?'mưa':'khô');return [['Nơi',v.n===1?'miền Bắc (4 mùa)':'miền Nam (2 mùa)'],['Tháng',String(v.m)],['Mùa',mua],['Trang phục',{xuân:'áo dài tay mỏng',hè:'áo cộc, mũ',thu:'áo dài tay',đông:'áo ấm, khăn',mưa:'áo mưa, ô',khô:'áo mát, mũ'}[mua]]]},
 gv:G('Nêu được tên và đặc điểm các mùa trong năm (bốn mùa hoặc hai mùa); lựa chọn trang phục phù hợp với mùa.',['Nơi em sống có những mùa nào?','Mùa đông ở miền Bắc có đặc điểm gì?','Miền Nam có mấy mùa? Đó là những mùa nào?','Mùa hè em mặc gì?'],['Bước 1: Chọn miền Bắc, kéo tháng 1 → 12, HS gọi tên mùa.','Bước 2: Chọn miền Nam, làm tương tự.','Bước 3: So sánh hai miền.','Bước 4: HS làm bộ sưu tập tranh "Các mùa ở địa phương em".'],['Miền Bắc có mấy mùa? (bốn mùa: xuân, hè, thu, đông)','Miền Nam có những mùa nào? (mùa mưa và mùa khô)'])});

them(phanLoai({id:'m2kh_x2_thientai',mon:XH,lop:[2],bai:'Bài 29',ten:'Một số thiên tai thường gặp',
 mota:'Kéo mỗi dấu hiệu, thiệt hại vào đúng loại thiên tai rồi bấm Kiểm tra. Bão, lũ lụt, giông sét, hạn hán… có thể gây thiệt hại về người, nhà cửa, cây trồng, vật nuôi.',
 nhom:[['Bão','#e3f2fd'],['Lũ lụt','#e0f7fa'],['Giông sét','#ede7f6'],['Hạn hán','#fff8e1']],
 the:[['Gió rất mạnh, mưa to',0],['Tốc mái nhà, đổ cây',0],['Nước sông dâng cao',1],['Ngập nhà cửa, ruộng vườn',1],['Sấm chớp, mưa rào',2],['Sét đánh gây cháy',2],['Lâu ngày không mưa',3],['Đất nứt nẻ, cây khô héo',3]],
 gv:G('Nêu được tên, dấu hiệu và một số thiệt hại do thiên tai gây ra.',['Địa phương em thường xảy ra thiên tai nào?','Lũ lụt gây ra những thiệt hại gì?','Hạn hán khác lũ lụt ở điểm nào?'],['Bước 1: HS kể thiên tai đã nghe, đã thấy.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Xem bản tin thời tiết, nhận biết cảnh báo thiên tai.'],['Lâu ngày không mưa gây ra thiên tai gì? (hạn hán)','Sấm chớp kèm mưa rào là hiện tượng gì? (giông sét)'])}));

them(phanLoai({id:'m2kh_x2_ungpho',mon:XH,lop:[2],bai:'Bài 30',ten:'Ứng phó với thiên tai',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Khi có giông sét: vào nhà, không trú dưới gốc cây, tránh xa vật bằng kim loại. Khi có lũ: theo dõi tin tức, sơ tán khi cần, không lội qua dòng nước chảy xiết.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Lắng nghe thông tin về thiên tai',0],['Vào nhà khi có giông sét',0],['Sơ tán theo hướng dẫn',0],['Chuẩn bị đèn pin, nước uống',0],['Trú dưới gốc cây khi có sét',1],['Lội qua dòng nước lũ',1],['Tắm mưa khi có sấm chớp',1],['Đứng gần cột điện khi bão',1]],
 gv:G('Nêu được cách ứng phó, giảm nhẹ rủi ro khi có thiên tai; thực hành luyện tập ứng phó.',['Khi có giông sét, em nên trú ở đâu?','Vì sao không được lội qua dòng nước lũ?','Gia đình em chuẩn bị gì trước mùa mưa bão?'],['Bước 1: Ôn các loại thiên tai.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Diễn tập tình huống sơ tán khi có lũ.'],['Có giông sét có nên trú dưới gốc cây không? (không)','Khi có lũ cần làm gì? (theo dõi tin tức, sơ tán theo hướng dẫn)'])}));

/* ======================= TỰ NHIÊN VÀ XÃ HỘI 3 ======================= */
them(phanLoai({id:'m2kh_x3_honoi',mon:XH,lop:[3],bai:'Bài 1',ten:'Họ nội và họ ngoại',
 mota:'Kéo mỗi người thân vào cột "Họ nội" (bên bố) hoặc "Họ ngoại" (bên mẹ) rồi bấm Kiểm tra. Họ nội gồm ông bà sinh ra bố và anh chị em ruột của bố cùng các con của họ; họ ngoại gồm ông bà sinh ra mẹ và anh chị em ruột của mẹ cùng các con của họ.',
 nhom:[['Họ nội (bên bố)','#e3f2fd'],['Họ ngoại (bên mẹ)','#fce4ec']],
 the:[['Ông nội',0],['Bà nội',0],['Chú (em trai của bố)',0],['Cô (em gái của bố)',0],['Ông ngoại',1],['Bà ngoại',1],['Cậu (em trai của mẹ)',1],['Dì (em gái của mẹ)',1]],
 gv:G('Giới thiệu được các thành viên trong họ nội, họ ngoại; biết cách xưng hô phù hợp.',['Họ nội là những người có quan hệ thế nào với em?','Em trai của mẹ, em gọi là gì?','Gia đình em thường làm gì vào ngày kỉ niệm, ngày giỗ?'],['Bước 1: HS kể tên người thân bên bố, bên mẹ.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra, luyện cách xưng hô.','Bước 4: Vẽ sơ đồ họ hàng của em.'],['Em gái của bố gọi là gì? (cô)','Ông ngoại thuộc họ nào? (họ ngoại)'])}));

them(phanLoai({id:'m2kh_x3_hoahoan',mon:XH,lop:[3],bai:'Bài 2',ten:'Phòng tránh hoả hoạn khi ở nhà',
 mota:'Kéo mỗi thẻ vào cột phù hợp rồi bấm Kiểm tra. Nghịch lửa, để đồ dễ cháy gần bếp, dùng điện quá tải… có thể gây cháy. Khi có cháy: bình tĩnh, hô to báo cho mọi người, gọi 114, dùng khăn ướt bịt mũi, cúi thấp người theo lối thoát hiểm.',
 nhom:[['Có thể gây cháy','#fbe9e7'],['Phòng cháy, thoát hiểm an toàn','#e8f5e9']],
 the:[['Nghịch diêm, bật lửa',0],['Để xăng, giấy gần bếp',0],['Cắm nhiều thiết bị vào một ổ điện',0],['Đốt vàng mã trong nhà không trông coi',0],['Tắt bếp khi nấu xong',1],['Gọi cứu hoả 114',1],['Bịt mũi bằng khăn ướt',1],['Cúi thấp người khi thoát ra',1]],
 gv:G('Nêu được nguyên nhân gây cháy và cách phòng cháy khi ở nhà; biết cách ứng xử khi có cháy.',['Những đồ vật nào trong nhà dễ gây cháy?','Vì sao khi thoát khỏi đám cháy cần cúi thấp người?','Số điện thoại gọi cứu hoả là gì?'],['Bước 1: HS kể vật dễ cháy trong nhà.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Diễn tập thoát hiểm khi có cháy.'],['Số gọi cứu hoả là bao nhiêu? (114)','Thoát khỏi đám khói cần làm gì? (bịt mũi bằng khăn ướt, cúi thấp người)'])}));

them(phanLoai({id:'m2kh_x3_vesinhnha',mon:XH,lop:[3],bai:'Bài 3',ten:'Vệ sinh xung quanh nhà',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Giữ vệ sinh xung quanh nhà giúp phòng bệnh (sốt xuất huyết, tiêu chảy…). Cần phát quang bụi rậm, khơi thông cống rãnh, đổ rác đúng nơi, lật úp vật chứa nước đọng.',
 nhom:[['Giữ vệ sinh','#e8f5e9'],['Làm ô nhiễm','#fbe9e7']],
 the:[['Phát quang bụi rậm',0],['Khơi thông cống rãnh',0],['Lật úp lốp xe, chum vại cũ',0],['Thu gom rác vào thùng',0],['Vứt rác ra ngõ',1],['Để nước đọng trong chum vỡ',1],['Thả rông vật nuôi',1],['Đổ nước thải ra đường',1]],
 gv:G('Nêu được sự cần thiết và việc làm phù hợp để giữ vệ sinh xung quanh nhà ở.',['Vì sao phải lật úp vật chứa nước đọng?','Xung quanh nhà em có sạch sẽ không?','Em có thể làm gì để giữ vệ sinh xung quanh nhà?'],['Bước 1: HS quan sát ảnh xung quanh nhà.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Lập kế hoạch dọn vệ sinh cùng gia đình.'],['Nước đọng là nơi sinh sản của con gì? (muỗi)','Kể 1 việc giữ vệ sinh xung quanh nhà. (thu gom rác…)'])}));

them(phanLoai({id:'m2kh_x3_truong',mon:XH,lop:[3],bai:'Bài 7',ten:'Giữ an toàn và vệ sinh ở trường',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Ở trường cần giữ an toàn khi vui chơi, đi lại; giữ vệ sinh lớp học, nhà vệ sinh, sân trường.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Xếp hàng khi lên xuống cầu thang',0],['Rửa tay trước khi ăn',0],['Lau bảng, quét lớp',0],['Báo thầy cô khi thấy chỗ hỏng',0],['Đuổi nhau trong lớp',1],['Leo lên bàn ghế',1],['Viết bẩn lên tường',1],['Dùng nhà vệ sinh không dội nước',1]],
 gv:G('Nêu được việc làm giữ an toàn và vệ sinh ở trường; thực hiện được việc làm phù hợp.',['Những tình huống nào ở trường có thể gây nguy hiểm?','Khi phát hiện ổ điện hỏng ở lớp, em làm gì?','Lớp em đã giữ vệ sinh thế nào?'],['Bước 1: HS kể tình huống ở trường.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Phân công trực nhật lớp.'],['Có nên leo lên bàn ghế không? (không)','Trước khi ăn cần làm gì? (rửa tay)'])}));

them(phanLoai({id:'m2kh_x3_nongnghiep',mon:XH,lop:[3],bai:'Bài 9',ten:'Hoạt động sản xuất nông nghiệp',
 mota:'Kéo mỗi hoạt động vào đúng nhóm rồi bấm Kiểm tra. Sản xuất nông nghiệp gồm: trồng trọt; chăn nuôi; trồng, bảo vệ, khai thác rừng; nuôi và đánh bắt thuỷ, hải sản.',
 nhom:[['Trồng trọt','#f1f8e9'],['Chăn nuôi','#fff3e0'],['Lâm nghiệp (rừng)','#e8f5e9'],['Thuỷ, hải sản','#e3f2fd']],
 the:[['Cấy lúa',0],['Trồng rau',0],['Nuôi lợn',1],['Nuôi gà',1],['Trồng rừng',2],['Bảo vệ rừng',2],['Nuôi tôm',3],['Đánh bắt cá biển',3]],
 gv:G('Kể được tên một số hoạt động sản xuất nông nghiệp và sản phẩm; liên hệ địa phương.',['Ở địa phương em có hoạt động nông nghiệp nào?','Sản phẩm của trồng trọt là gì?','Vì sao cần trồng và bảo vệ rừng?'],['Bước 1: HS kể hoạt động nông nghiệp đã biết.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Giới thiệu đặc sản nông nghiệp của địa phương.'],['Nuôi tôm thuộc nhóm nào? (nuôi trồng thuỷ, hải sản)','Trồng rau thuộc nhóm nào? (trồng trọt)'])}));

them(phanLoai({id:'m2kh_x3_thucong',mon:XH,lop:[3],bai:'Bài 10',ten:'Sản xuất thủ công và công nghiệp',
 mota:'Kéo mỗi hoạt động vào cột phù hợp rồi bấm Kiểm tra. Sản xuất thủ công chủ yếu làm bằng tay với dụng cụ đơn giản (đan, dệt, làm nón, nặn gốm…); sản xuất công nghiệp dùng máy móc ở nhà máy, xí nghiệp, sản xuất nhiều sản phẩm.',
 nhom:[['Thủ công','#fff8e1'],['Công nghiệp','#e3f2fd']],
 the:[['Đan rổ, rá bằng tre',0],['Làm nón lá',0],['Dệt thổ cẩm',0],['Thêu tranh',0],['Lắp ráp ô tô',1],['Sản xuất điện',1],['Khai thác than',1],['Đóng hộp thực phẩm',1]],
 gv:G('Phân biệt được hoạt động sản xuất thủ công và công nghiệp; nêu lợi ích của các hoạt động đó.',['Sản phẩm thủ công nào nổi tiếng ở địa phương em?','Sản xuất công nghiệp khác thủ công ở điểm nào?','Vì sao cần giữ gìn các làng nghề thủ công?'],['Bước 1: HS kể sản phẩm thủ công, công nghiệp.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Sưu tầm tranh ảnh làng nghề.'],['Làm nón lá là sản xuất gì? (thủ công)','Lắp ráp ô tô là sản xuất gì? (công nghiệp)'])}));

them(phanLoai({id:'m2kh_x3_re',mon:XH,lop:[3],bai:'Bài 13',ten:'Rễ cọc và rễ chùm',
 mota:'Kéo mỗi cây vào cột kiểu rễ của nó rồi bấm Kiểm tra. Rễ cọc có một rễ chính to, dài và nhiều rễ con mọc ra; rễ chùm gồm nhiều rễ mọc đều nhau thành chùm.',
 nhom:[['Rễ cọc','#efebe9'],['Rễ chùm','#fff8e1']],
 the:[['Cây đậu',0],['Cây cải',0],['Cây bưởi',0],['Cây hoa hồng',0],['Cây lúa',1],['Cây ngô',1],['Cây hành',1],['Cây tre',1]],
 gv:G('Phân biệt được rễ cọc và rễ chùm qua quan sát vật thật hoặc tranh.',['Rễ cọc có đặc điểm gì?','Rễ chùm khác rễ cọc ở điểm nào?','Kể tên cây có rễ chùm ở nhà em.'],['Bước 1: Quan sát rễ cây thật (cây cải, cây hành).','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: HS vẽ rễ cọc, rễ chùm vào vở.'],['Cây lúa có rễ gì? (rễ chùm)','Cây đậu có rễ gì? (rễ cọc)'])}));

them(phanLoai({id:'m2kh_x3_than',mon:XH,lop:[3],bai:'Bài 13',ten:'Thân đứng, thân leo, thân bò',
 mota:'Kéo mỗi cây vào cột kiểu thân của nó rồi bấm Kiểm tra. Có cây thân mọc đứng; có cây thân leo bám vào giàn, cây khác; có cây thân bò lan trên mặt đất.',
 nhom:[['Thân đứng','#f1f8e9'],['Thân leo','#e8f5e9'],['Thân bò','#fff8e1']],
 the:[['Cây bàng',0],['Cây ngô',0],['Cây phượng',0],['Cây mướp',1],['Cây trầu không',1],['Cây hoa giấy',1],['Rau má',2],['Cây khoai lang',2],['Cây bí ngô',2]],
 gv:G('Phân biệt được một số loại thân cây theo cách mọc: thân đứng, thân leo, thân bò.',['Thân cây mướp mọc thế nào?','Vì sao rau má được gọi là thân bò?','Kể tên cây thân đứng ở sân trường.'],['Bước 1: Quan sát cây thật, tranh ảnh.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Phân loại cây trong vườn trường.'],['Cây mướp có thân gì? (thân leo)','Rau má có thân gì? (thân bò)'])}));

/* Bài 14 – chức năng của rễ, thân, lá */
them({id:'m2kh_x3_chucnangcay',mon:XH,lop:[3],bai:'Bài 14',ten:'Chức năng của rễ, thân, lá',
 mota:'Bấm Chạy và chọn ban ngày/ban đêm. Rễ hút nước và chất khoáng từ đất; thân vận chuyển nước, chất khoáng lên lá và chất nuôi cây đi khắp cây; lá thoát hơi nước. Ban ngày có ánh sáng, lá quang hợp: lấy khí các-bô-níc, thải khí ô-xi. Lá luôn hô hấp: lấy khí ô-xi, thải khí các-bô-níc.',
 kt:[620,360],hoatHinh:true,tham:{n:{min:0,max:1,buoc:1,mac:1,ten:'Thời gian (1 ngày, 0 đêm)'}},
 ve:(v,st,t,K)=>{let s=R(K,0,0,620,360,{f:v.n?'#e3f2fd':'#263238',m:'none'})+R(K,0,270,620,90,{f:'#8d6e63',m:'none'});const x=260;
  if(v.n)s+=mtroi(K,560,50,22);else s+=K.tron(560,50,18,{f:'#fff9c4',m:'none'})+K.tron(568,44,15,{f:'#263238',m:'none'});
  s+=P(`M${x-7} 272 L${x-5} 100 L${x+5} 100 L${x+7} 272 Z`,'#8d6e63','#5d4037',1.5);[[-1,130],[1,160],[-1,190],[1,215]].forEach(([sd,y])=>s+=P(`M${x} ${y} q ${sd*55} -30 ${sd*95} -8 q ${-sd*40} 30 ${-sd*95} 8`,'#66bb6a','#2e7d32',1.5));
  [[-50,60],[-20,80],[15,85],[48,62],[-35,40],[30,45]].forEach(([dx,dy])=>s+=P(`M${x} 272 q ${dx/2} ${dy/2} ${dx} ${dy}`,'none','#fff3e0',2.5));
  for(let i=0;i<8;i++){const q=(t*0.45+i/8)%1;const y=330-q*230;s+=K.tron(x+(y>272?Math.sin(i)*30*(330-y)/58:0),y,3.2,{f:'#29b6f6',m:'#fff',w:0.8})}
  s+=K.chu(x+60,320,'Rễ hút nước, chất khoáng',{a:'start',c:12,dam:1,m:'#fff'})+K.chu(x-20,250,'Thân vận chuyển',{a:'end',c:12,dam:1,m:v.n?'#37474f':'#fff'});
  for(let i=0;i<4;i++){const q=(t*0.5+i/4)%1;s+=op(1-q,P(`M${x+110+i*8} ${150-q*50} q 5 -6 0 -12 q -5 -6 0 -12`,'none','#90caf9',2))}s+=K.chu(x+150,92,'Thoát hơi nước',{a:'start',c:12,dam:1,m:'#1e88e5'});
  const vao=v.n?'các-bô-níc':'ô-xi',ra=v.n?'ô-xi':'các-bô-níc';s+=K.mui(x-200,150,x-110,150,'#43a047',2.5)+K.chu(x-200,140,'Khí '+vao+' vào lá',{a:'start',c:12,dam:1,m:v.n?'#2e7d32':'#a5d6a7'});
  s+=K.mui(x-110,200,x-200,200,'#ef6c00',2.5)+K.chu(x-200,222,'Khí '+ra+' ra',{a:'start',c:12,dam:1,m:v.n?'#e65100':'#ffcc80'});
  s+=nhanBox(K,430,250,v.n?'Ban ngày: lá quang hợp (và hô hấp)':'Ban đêm: lá chỉ hô hấp',{w:290,c:13,dam:1});return s},
 so:v=>[['Rễ','hút nước, chất khoáng'],['Thân','vận chuyển các chất, nâng đỡ tán lá'],['Lá (ban ngày)','quang hợp, hô hấp, thoát hơi nước'],['Đang xem',v.n?'ban ngày':'ban đêm']],
 gv:G('Trình bày được chức năng của rễ, thân, lá đối với đời sống của cây (hút, vận chuyển, quang hợp, hô hấp, thoát hơi nước).',['Rễ cây có chức năng gì?','Nước từ rễ lên lá nhờ bộ phận nào?','Ban ngày lá cây lấy vào khí gì và thải ra khí gì?','Vì sao không nên để nhiều cây xanh trong phòng ngủ đóng kín vào ban đêm?'],['Bước 1: Chạy ở chế độ ban ngày, HS theo dõi đường đi của nước.','Bước 2: Gọi tên chức năng từng bộ phận.','Bước 3: Chuyển sang ban đêm, so sánh khí vào – ra.','Bước 4: Liên hệ: tưới cây, trồng cây xanh.'],['Rễ hút những gì? (nước, chất khoáng)','Ban ngày lá thải ra khí gì? (khí ô-xi)'])});

them(phanLoai({id:'m2kh_x3_lopphu',mon:XH,lop:[3],bai:'Bài 15',ten:'Lớp che phủ cơ thể của động vật',
 mota:'Kéo mỗi con vật vào cột lớp che phủ cơ thể của nó rồi bấm Kiểm tra. Cơ thể động vật thường được che phủ bởi lông vũ, lông mao, vảy hoặc da; một số con có vỏ cứng (mai). Lớp che phủ giúp bảo vệ cơ thể.',
 nhom:[['Lông vũ','#fff8e1'],['Lông mao','#efebe9'],['Vảy','#e3f2fd'],['Da trần hoặc vỏ cứng','#e8f5e9']],
 the:[['Con gà',0],['Con vịt',0],['Con chó',1],['Con thỏ',1],['Cá chép',2],['Con rắn',2],['Con ếch',3],['Con cua',3]],
 gv:G('Nêu được đặc điểm lớp che phủ cơ thể của một số động vật và chức năng bảo vệ của nó.',['Gà được che phủ bởi gì?','Lông mao khác lông vũ thế nào?','Lớp che phủ giúp gì cho con vật?'],['Bước 1: Quan sát tranh/vật thật (lông gà, vảy cá).','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Mở rộng: cơ quan di chuyển (chân, cánh, vây).'],['Cá chép được che phủ bởi gì? (vảy)','Con thỏ có lông gì? (lông mao)'])}));

them(phanLoai({id:'m2kh_x3_sudunghopli',mon:XH,lop:[3],bai:'Bài 16',ten:'Sử dụng hợp lí thực vật và động vật',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Cần sử dụng thực vật, động vật hợp lí: khai thác có kế hoạch, trồng lại rừng, không săn bắt động vật quý hiếm, không lãng phí thức ăn.',
 nhom:[['Hợp lí','#e8f5e9'],['Không hợp lí','#fbe9e7']],
 the:[['Khai thác gỗ rồi trồng lại rừng',0],['Ăn hết suất cơm, không bỏ thừa',0],['Đánh bắt cá đúng mùa',0],['Tái sử dụng giấy, đồ gỗ',0],['Săn bắt động vật quý hiếm',1],['Dùng điện đánh bắt cá',1],['Chặt cây non làm củi',1],['Mua đồ làm từ ngà voi',1]],
 gv:G('Nêu được việc làm sử dụng hợp lí và chưa hợp lí thực vật, động vật; có ý thức bảo vệ.',['Vì sao không được săn bắt động vật quý hiếm?','Dùng điện đánh bắt cá có hại gì?','Em có thể tiết kiệm giấy bằng cách nào?'],['Bước 1: HS kể sản phẩm từ thực vật, động vật.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Làm áp phích "Sử dụng hợp lí thực vật, động vật".'],['Dùng điện đánh cá là hợp lí hay không? (không hợp lí)','Kể 1 việc làm hợp lí. (trồng lại rừng…)'])}));

/* Bài 18 – cơ quan tiêu hoá */
const TH=[['Miệng','nhai, nghiền nhỏ thức ăn, trộn với nước bọt',[300,62]],['Thực quản','đưa thức ăn xuống dạ dày',[300,140]],['Dạ dày','co bóp, nhào trộn thức ăn',[340,200]],['Ruột non','tiêu hoá tiếp và hấp thụ chất dinh dưỡng vào máu',[300,265]],['Ruột già','hấp thụ nước, tạo thành phân',[250,290]],['Hậu môn','thải phân ra ngoài',[300,345]]];
them({id:'m2kh_x3_tieuhoa',mon:XH,lop:[3],bai:'Bài 18',ten:'Đường đi của thức ăn trong ống tiêu hoá',
 mota:'Bấm Chạy để theo dõi miếng thức ăn đi qua các bộ phận của ống tiêu hoá: miệng → thực quản → dạ dày → ruột non → ruột già → hậu môn. Các tuyến tiêu hoá (tuyến nước bọt, gan, tuỵ) tiết dịch giúp tiêu hoá thức ăn.',
 kt:[620,370],hoatHinh:true,
 ve:(v,st,t,K)=>{let s=R(K,0,0,620,370,{f:'#fff8e1',m:'none'});const k=Math.floor(t/1.3)%6,q=(t/1.3)%1;
  s+=P('M200 110 Q 170 240 200 360 L400 360 Q 430 240 400 110 Q 300 80 200 110 Z','#ffe0b2','#d7ccc8',2)+K.tron(300,55,48,{f:'#ffe0b2',m:'#d7ccc8',w:2});
  s+=E(300,70,16,7,'#e57373','#c62828',1.5)+que(300,78,300,170,'#ef9a9a',10)+P('M300 170 Q 380 160 370 215 Q 350 245 300 228 Q 285 200 300 170 Z','#f48fb1','#ad1457',2);
  s+=P('M245 255 L245 312 L355 312 L355 255','none','#ce93d8',16)+P('M268 270 q 18 -12 32 0 t 32 0 M268 292 q 18 -12 32 0 t 32 0','none','#f8bbd0',9)+que(300,312,300,350,'#ce93d8',8);
  s+=P('M250 160 Q 290 150 300 175 Q 270 200 240 190 Z','#8d6e63','#4e342e',1.5)+E(330,240,20,7,'#ffcc80','#e65100',1);
  /* nhãn */
  const L=[['Miệng',150,62,286,70],['Thực quản',150,130,295,130],['Gan',150,185,255,175],['Dạ dày',470,190,372,200],['Tuỵ',470,240,348,240],['Ruột non',470,285,330,280],['Ruột già',150,285,248,285],['Hậu môn',470,345,302,345]];
  L.forEach(([a,x,y,px,py])=>{const on=TH[k][0]===a;s+=K.duong(x+(x<300?40:-40),y-4,px,py,{m:'#78909c',w:1})+K.chu(x,y,a,{c:13,dam:1,m:on?'#c62828':'#37474f'})});
  if(t>0){const a=TH[k][2],b=TH[(k+1)%6][2],p=k<5?[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]:a;s+=K.tron(p[0],p[1],8,{f:'#ffeb3b',m:'#f57f17',w:2})}
  s+=R(K,20,8,580,26,{f:'rgba(255,255,255,.9)',m:'#cfd8dc',r:6})+K.chu(310,26,t>0?(k+1)+'. '+TH[k][0]+': '+TH[k][1]:'Bấm Chạy để theo dõi thức ăn',{c:13,dam:1,m:'#4a148c'});return s},
 so:(v,st,t)=>{const k=Math.floor(t/1.3)%6;return [['Thức ăn đang ở',t>0?TH[k][0]:'–'],['Nhiệm vụ',t>0?TH[k][1]:'–'],['Ống tiêu hoá','miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn'],['Tuyến tiêu hoá','tuyến nước bọt, gan, tuỵ']]},
 gv:G('Chỉ và nói được tên các bộ phận chính của cơ quan tiêu hoá; nêu đường đi của thức ăn trong ống tiêu hoá.',['Thức ăn được nhai, nghiền nhỏ ở đâu?','Chất dinh dưỡng được hấp thụ vào máu chủ yếu ở bộ phận nào?','Ruột già có chức năng gì?','Vì sao cần nhai kĩ khi ăn?'],['Bước 1: HS quan sát hình, gọi tên các bộ phận.','Bước 2: Chạy, dừng ở từng bộ phận, nêu nhiệm vụ.','Bước 3: Làm bài sắp xếp đường đi của thức ăn (mô phỏng kế tiếp).','Bước 4: Liên hệ thói quen ăn uống.'],['Thức ăn đi từ dạ dày xuống đâu? (ruột non)','Kể tên 3 tuyến tiêu hoá. (tuyến nước bọt, gan, tuỵ)'])});

them(trinhTu({id:'m2kh_x3_xeptieuhoa',mon:XH,lop:[3],bai:'Bài 18',ten:'Sắp xếp đường đi của thức ăn',
 mota:'Kéo các bộ phận vào ô 1 → 6 theo đúng đường đi của thức ăn trong ống tiêu hoá rồi bấm Kiểm tra: miệng → thực quản → dạ dày → ruột non → ruột già → hậu môn.',
 buoc:['Miệng','Thực quản','Dạ dày','Ruột non','Ruột già','Hậu môn'],cot:3,cw:150,
 gv:G('Sắp xếp đúng thứ tự các bộ phận của ống tiêu hoá theo đường đi của thức ăn.',['Thức ăn đi vào cơ thể qua đâu?','Sau thực quản là bộ phận nào?','Bộ phận cuối cùng của ống tiêu hoá là gì?'],['Bước 1: HS nhớ lại đường đi của thức ăn.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Đọc to chuỗi đường đi.'],['Sau dạ dày là bộ phận nào? (ruột non)','Ruột già nối với bộ phận nào? (hậu môn)'])}));

them(phanLoai({id:'m2kh_x3_baovetieuhoa',mon:XH,lop:[3],bai:'Bài 19',ten:'Chăm sóc, bảo vệ cơ quan tiêu hoá',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Cần ăn chậm, nhai kĩ, ăn đúng bữa, ăn chín uống sôi, không chạy nhảy ngay sau khi ăn, đi vệ sinh đúng giờ.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Ăn chậm, nhai kĩ',0],['Ăn đúng bữa',0],['Rửa tay trước khi ăn',0],['Đi vệ sinh đúng giờ',0],['Chạy nhảy ngay sau khi ăn',1],['Bỏ bữa sáng',1],['Ăn quá nhiều đồ cay, nóng',1],['Ăn rau sống chưa rửa sạch',1]],
 gv:G('Nêu được việc nên, không nên làm để bảo vệ cơ quan tiêu hoá; có thói quen ăn uống lành mạnh.',['Vì sao cần ăn chậm, nhai kĩ?','Vì sao không nên chạy nhảy ngay sau khi ăn?','Bỏ bữa sáng có hại gì?'],['Bước 1: HS kể thói quen ăn uống.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Lập thời gian biểu ăn uống hợp lí.'],['Có nên bỏ bữa sáng không? (không)','Ăn xong có nên chạy nhảy ngay không? (không)'])}));

/* Bài 20 – cơ quan tuần hoàn, nhịp tim */
them({id:'m2kh_x3_tuanhoan',mon:XH,lop:[3],bai:'Bài 20',ten:'Tim và mạch máu: nhịp tim khi nghỉ và khi vận động',
 mota:'Chọn hoạt động rồi bấm Chạy. Tim co bóp liên tục, đẩy máu đi khắp cơ thể theo các mạch máu rồi máu lại trở về tim. Khi vận động mạnh, tim đập nhanh hơn để đưa nhiều máu (mang ô-xi, chất dinh dưỡng) đến các bộ phận. Có thể đếm nhịp tim bằng cách đặt ngón tay lên cổ tay.',
 kt:[620,360],hoatHinh:true,tham:{h:{min:1,max:3,buoc:1,mac:1,ten:'Hoạt động (1 nghỉ, 2 đi bộ, 3 chạy)'}},trangthai:()=>({ph:0,n:0}),khiDoi:(v,st)=>{st.n=0},
 buoc:(v,st,dt)=>{const r=[0,85,105,135][v.h]/60;const p0=st.ph;st.ph+=dt*r;if(Math.floor(st.ph)>Math.floor(p0))st.n++},
 ve:(v,st,t,K)=>{const ph=st.ph%1,co=ph<0.3?Math.sin(ph/0.3*Math.PI):0,cx=220,cy=190;let s=R(K,0,0,620,360,{f:'#fff',m:'none'});
  s+=K.tron(cx,46,30,{f:'#ffe0b2',m:'#d7ccc8',w:2})+P(`M${cx-70} 80 L${cx+70} 80 L${cx+60} 250 L${cx-60} 250 Z`,'#ffe0b2','#d7ccc8',2)+que(cx-70,86,cx-110,230,'#ffe0b2',22)+que(cx+70,86,cx+110,230,'#ffe0b2',22)+que(cx-30,250,cx-36,350,'#ffe0b2',26)+que(cx+30,250,cx+36,350,'#ffe0b2',26);
  const loops=[[[cx,150],[cx-10,90],[cx,40],[cx+10,90],[cx,150]],[[cx,150],[cx-60,120],[cx-108,226],[cx-50,190],[cx,150]],[[cx,150],[cx+60,120],[cx+108,226],[cx+50,190],[cx,150]],[[cx,150],[cx-20,250],[cx-36,340],[cx-10,250],[cx,150]],[[cx,150],[cx+20,250],[cx+36,340],[cx+10,250],[cx,150]]];
  loops.forEach(L=>{s+=K.gap(L.slice(0,3),{m:'#e53935',w:2.5})+K.gap(L.slice(2),{m:'#1e88e5',w:2.5})});
  const sp=[0,85,105,135][v.h]/85;loops.forEach((L,j)=>{for(let k=0;k<3;k++){const q=((t*0.35*sp+k/3+j*0.13)%1)*4,i=Math.floor(q),f=q-i;const a=L[i],b=L[i+1];s+=K.tron(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,3.2,{f:i<2?'#c62828':'#1565c0',m:'none'})}});
  const sc=1+0.18*co;s+=gt(cx,150,0,P('M0 18 C -30 -2 -28 -26 -12 -26 C -4 -26 0 -18 0 -14 C 0 -18 4 -26 12 -26 C 28 -26 30 -2 0 18 Z','#d32f2f','#7f0000',1.5),sc);
  s+=K.duong(cx+26,140,cx+150,110,{w:1})+K.chu(cx+154,114,'Tim',{a:'start',c:13,dam:1})+K.duong(cx+80,180,cx+150,170,{w:1})+K.chu(cx+154,174,'Mạch máu',{a:'start',c:13,dam:1});
  s+=R(K,420,200,185,140,{f:'#fff',m:'#cfd8dc',r:8})+K.chu(512,224,['','Nghỉ ngơi','Đi bộ','Chạy'][v.h],{c:14,dam:1})+K.chu(512,252,'Nhịp tim khoảng',{c:12})+K.chu(512,280,[0,85,105,135][v.h]+' lần/phút',{c:18,dam:1,m:'#c62828'})+K.chu(512,310,'Đã đếm: '+st.n+' nhịp',{c:13});return s},
 so:(v,st)=>[['Hoạt động',['','nghỉ ngơi','đi bộ','chạy'][v.h]],['Nhịp tim (gần đúng)',[0,85,105,135][v.h]+' lần/phút'],['Số nhịp đã đếm',String(st.n)],['Cơ quan tuần hoàn','tim và các mạch máu']],
 gv:G('Chỉ và nói được tên các bộ phận chính của cơ quan tuần hoàn; nhận biết nhịp tim thay đổi khi nghỉ ngơi và vận động.',['Cơ quan tuần hoàn gồm những bộ phận nào?','Khi chạy, nhịp tim thay đổi thế nào? Vì sao?','Làm thế nào để đếm nhịp tim của mình?'],['Bước 1: Chạy ở chế độ nghỉ, HS đếm số nhịp trong 15 giây.','Bước 2: Đổi sang chạy, so sánh.','Bước 3: HS tự đếm mạch ở cổ tay trước và sau khi nhảy tại chỗ 1 phút.','Bước 4: Rút ra kết luận, liên hệ vận động vừa sức.'],['Cơ quan tuần hoàn gồm gì? (tim và các mạch máu)','Vận động mạnh thì tim đập nhanh hay chậm? (nhanh hơn)'])});

them(phanLoai({id:'m2kh_x3_baovetuanhoan',mon:XH,lop:[3],bai:'Bài 21',ten:'Chăm sóc, bảo vệ cơ quan tuần hoàn',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Vận động vừa sức, ăn uống lành mạnh, sống vui vẻ giúp tim và mạch máu khoẻ; vận động quá sức, ăn mặn, nhiều mỡ, giận dữ, căng thẳng có hại cho tim mạch.',
 nhom:[['Có lợi cho tim mạch','#e8f5e9'],['Có hại cho tim mạch','#fbe9e7']],
 the:[['Tập thể dục vừa sức',0],['Ăn nhiều rau, quả',0],['Sống vui vẻ, thân thiện',0],['Ngủ đủ giấc',0],['Chạy nhảy quá sức',1],['Ăn mặn, nhiều mỡ',1],['Thường xuyên tức giận',1],['Mặc quần áo quá chật',1]],
 gv:G('Nêu được việc nên, không nên làm để bảo vệ cơ quan tuần hoàn.',['Vì sao không nên vận động quá sức?','Thức ăn nào tốt cho tim mạch?','Vì sao cần sống vui vẻ?'],['Bước 1: HS kể hoạt động hằng ngày.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Lập kế hoạch vận động vừa sức.'],['Ăn quá mặn có lợi cho tim không? (không)','Kể 1 việc có lợi cho tim mạch. (tập thể dục vừa sức…)'])}));

/* Bài 22 – cơ quan thần kinh: phản xạ rụt tay */
them({id:'m2kh_x3_thankinh',mon:XH,lop:[3],bai:'Bài 22',ten:'Cơ quan thần kinh điều khiển cơ thể',
 mota:'Bấm nút "Chạm vào cốc nóng" rồi bấm Chạy. Da tay cảm nhận nóng, tín hiệu theo dây thần kinh truyền về tuỷ sống và não; tuỷ sống phát lệnh theo dây thần kinh đến cơ tay làm tay rụt lại ngay. Cơ quan thần kinh gồm não, tuỷ sống và các dây thần kinh, điều khiển mọi hoạt động của cơ thể.',
 kt:[620,360],hoatHinh:true,trangthai:()=>({p:-1}),nut:[{ten:'Chạm vào cốc nóng',lam:(v,st)=>{st.p=0}}],buoc:(v,st,dt)=>{if(st.p>=0)st.p=Math.min(3,st.p+dt)},
 ve:(v,st,t,K)=>{let s=R(K,0,0,620,360,{f:'#f3e5f5',m:'none'});const cx=220;
  s+=K.tron(cx,60,40,{f:'#ffe0b2',m:'#d7ccc8',w:2})+P(`M${cx-55} 100 L${cx+55} 100 L${cx+45} 320 L${cx-45} 320 Z`,'#ffe0b2','#d7ccc8',2);
  s+=E(cx,52,28,22,'#f8bbd0','#ad1457',1.5)+K.chu(cx-60,48,'Não',{a:'end',c:13,dam:1})+que(cx,74,cx,300,'#ffb74d',6)+K.chu(cx-60,200,'Tuỷ sống',{a:'end',c:13,dam:1});
  const p=st.p,rut=p>=2?Math.min(1,(p-2)*2):0;const hx=cx+190-rut*70,hy=230-rut*30;
  s+=que(cx+50,120,cx+120,200,'#ffe0b2',20)+que(cx+120,200,hx,hy,'#ffe0b2',18)+K.tron(hx,hy,13,{f:'#ffe0b2',m:'#d7ccc8'});
  s+=P(`M${cx} 150 Q ${cx+80} 140 ${cx+120} 200 Q ${cx+150} 220 ${hx} ${hy}`,'none','#ffb74d',2.5)+K.chu(cx+92,130,'Dây thần kinh',{a:'start',c:12,dam:1});
  s+=R(K,cx+205,215,40,52,{f:'#fff',m:'#78909c',w:2})+R(K,cx+207,228,36,37,{f:'#ef9a9a',m:'none'});for(let i=0;i<3;i++){const q=(t*0.7+i/3)%1;s+=op(1-q,P(`M${cx+213+i*10} ${212-q*30} q 4 -6 0 -12 q -4 -6 0 -12`,'none','#e57373',2))}
  const path=[[hx,hy],[cx+150,220],[cx+120,200],[cx+80,140],[cx,150]];const ptAt=f=>{const n=path.length-1,q=f*n,i=Math.min(n-1,Math.floor(q)),u=q-i;return [path[i][0]+(path[i+1][0]-path[i][0])*u,path[i][1]+(path[i+1][1]-path[i][1])*u]};
  if(p>=0&&p<1){const [x,y]=ptAt(p);s+=K.tron(x,y,7,{f:'#ffeb3b',m:'#f57f17',w:2})}else if(p>=1&&p<2){const [x,y]=ptAt(1-(p-1));s+=K.tron(x,y,7,{f:'#4fc3f7',m:'#0277bd',w:2})}
  const gd=p<0?'Bấm "Chạm vào cốc nóng" rồi bấm Chạy':p<1?'1. Da cảm nhận nóng → tín hiệu truyền về tuỷ sống':p<2?'2. Tuỷ sống phát lệnh theo dây thần kinh đến cơ tay':'3. Cơ tay co lại: tay rụt ra khỏi cốc nóng';s+=nhanBox(K,310,345,gd,{w:440,c:13,dam:1,mc:'#4a148c'});return s},
 so:(v,st)=>[['Giai đoạn',st.p<0?'chưa chạm':st.p<1?'tín hiệu đi về':st.p<2?'lệnh đi ra':'tay rụt lại'],['Thời gian thực','chỉ trong nháy mắt'],['Cơ quan thần kinh','não, tuỷ sống, dây thần kinh'],['Vai trò','điều khiển, phối hợp mọi hoạt động']],
 gv:G('Chỉ và nói được tên các bộ phận chính của cơ quan thần kinh; nêu chức năng điều khiển của cơ quan thần kinh qua ví dụ.',['Khi chạm vào vật nóng, tay em làm gì?','Bộ phận nào nhận tín hiệu và ra lệnh cho tay?','Nếu dây thần kinh ở tay bị tổn thương thì sao?'],['Bước 1: HS gọi tên não, tuỷ sống, dây thần kinh.','Bước 2: Bấm chạm cốc nóng, Chạy, dừng ở từng giai đoạn.','Bước 3: Thực hành trò chơi phản xạ nhanh (bắt thước rơi).','Bước 4: Liên hệ bảo vệ đầu và cột sống.'],['Cơ quan thần kinh gồm những bộ phận nào? (não, tuỷ sống, dây thần kinh)','Chạm vật nóng tay rụt lại là nhờ cơ quan nào điều khiển? (cơ quan thần kinh)'])});

them(phanLoai({id:'m2kh_x3_baovethankinh',mon:XH,lop:[3],bai:'Bài 23',ten:'Chăm sóc, bảo vệ cơ quan thần kinh',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Ngủ đủ giấc, học tập và vui chơi hợp lí, ăn uống đủ chất, đội mũ bảo hiểm giúp bảo vệ cơ quan thần kinh; thức khuya, dùng điện thoại quá lâu, lo lắng căng thẳng có hại.',
 nhom:[['Có lợi','#e8f5e9'],['Có hại','#fbe9e7']],
 the:[['Ngủ đủ 9–10 giờ',0],['Học xen kẽ nghỉ ngơi',0],['Đội mũ bảo hiểm khi đi xe',0],['Vui chơi, đọc sách',0],['Thức khuya xem điện thoại',1],['Chơi trò chơi điện tử nhiều giờ',1],['Lo lắng, sợ hãi kéo dài',1],['Uống cà phê, nước tăng lực',1]],
 gv:G('Nêu được việc nên, không nên làm để bảo vệ cơ quan thần kinh; biết lập thời gian biểu hợp lí.',['Vì sao cần ngủ đủ giấc?','Dùng điện thoại quá lâu có hại gì?','Khi lo lắng, em có thể chia sẻ với ai?'],['Bước 1: HS kể thời gian ngủ của mình.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Lập thời gian biểu một ngày.'],['Có nên thức khuya không? (không)','Kể 1 việc có lợi cho cơ quan thần kinh. (ngủ đủ giấc…)'])}));

them(phanLoai({id:'m2kh_x3_chatcohai',mon:XH,lop:[3],bai:'Bài 24',ten:'Chất và hoạt động có hại cho sức khoẻ',
 mota:'Kéo mỗi thẻ vào cột phù hợp rồi bấm Kiểm tra. Thuốc lá, rượu bia, ma tuý là các chất có hại cho sức khoẻ, đặc biệt là cơ quan thần kinh; chơi trò chơi điện tử quá lâu cũng có hại. Cần nói "Không" với các chất gây nghiện.',
 nhom:[['Có hại cho sức khoẻ','#fbe9e7'],['Có lợi cho sức khoẻ','#e8f5e9']],
 the:[['Hút thuốc lá',0],['Uống rượu bia',0],['Ma tuý',0],['Ngồi xem ti vi cả ngày',0],['Uống sữa',1],['Chơi thể thao',1],['Đọc sách',1],['Ăn hoa quả',1]],
 gv:G('Nêu được một số chất và hoạt động có hại cho cơ quan thần kinh, sức khoẻ; có kĩ năng từ chối.',['Khói thuốc lá có hại gì?','Nếu có người rủ em hút thử thuốc lá, em sẽ làm gì?','Vì sao không nên ngồi xem ti vi cả ngày?'],['Bước 1: HS thu thập thông tin về các chất có hại.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Đóng vai từ chối lời mời sử dụng chất có hại.'],['Rượu bia có hại không? (có hại)','Khi bị rủ hút thuốc em làm gì? (nói "Không", tránh xa)'])}));

/* Bài 26 – xác định các phương */
them({id:'m2kh_x3_phuong',mon:XH,lop:[3],bai:'Bài 26',ten:'Xác định phương dựa vào Mặt Trời',
 mota:'Kéo thanh trượt giờ trong ngày. Mặt Trời mọc ở phương đông, lặn ở phương tây. Buổi sáng, đứng dang tay: tay phải chỉ phía Mặt Trời mọc (đông), tay trái chỉ phía Mặt Trời lặn (tây), trước mặt là phương bắc, sau lưng là phương nam. La bàn có đầu kim màu đỏ luôn chỉ phương bắc.',
 kt:[620,360],tham:{h:{min:6,max:18,buoc:1,mac:7,ten:'Giờ',dv:'giờ'}},
 ve:(v,st,t,K)=>{const a=(v.h-6)/12*Math.PI;let s=R(K,0,0,620,360,{f:mix('#ffe0b2','#bbdefb',Math.sin(a)),m:'none'})+R(K,0,250,620,110,{f:'#c5e1a5',m:'none'});
  const sx=310+260*Math.cos(a),sy=240-180*Math.sin(a);s+=mtroi(K,sx,sy,20);
  s+=K.chu(590,284,'ĐÔNG →',{a:'end',c:15,dam:1,m:'#c62828'})+K.chu(30,284,'← TÂY',{a:'start',c:15,dam:1,m:'#1565c0'})+K.chu(310,196,'BẮC (trước mặt)',{c:13,dam:1,m:'#2e7d32'})+K.chu(310,345,'NAM (sau lưng)',{c:13,dam:1,m:'#6d4c41'});
  /* người nhìn từ phía sau, dang tay */
  const x=310,y=320;s+=K.tron(x,y-92,16,{f:'#5d4037',m:'#3e2723'})+R(K,x-20,y-76,40,50,{f:'#42a5f5',m:'#1565c0',r:6})+que(x-20,y-70,x-80,y-70,'#ffb74d',8)+que(x+20,y-70,x+80,y-70,'#ffb74d',8)+que(x-10,y-26,x-12,y,'#37474f',9)+que(x+10,y-26,x+12,y,'#37474f',9);
  s+=K.chu(x+88,y-80,'tay phải',{a:'start',c:11})+K.chu(x-88,y-80,'tay trái',{a:'end',c:11});
  /* la bàn */
  const cx=540,cy=70;s+=K.tron(cx,cy,42,{f:'#fff',m:'#455a64',w:3});[['B',0,-30],['N',0,34],['Đ',32,4],['T',-32,4]].forEach(([c,dx,dy])=>s+=K.chu(cx+dx,cy+dy,c,{c:12,dam:1}));s+=P(`M${cx} ${cy-26} L${cx+6} ${cy} L${cx-6} ${cy} Z`,'#e53935')+P(`M${cx} ${cy+26} L${cx+6} ${cy} L${cx-6} ${cy} Z`,'#90a4ae')+K.chu(cx,cy+60,'La bàn',{c:11,dam:1});
  s+=nhanBox(K,140,30,v.h+' giờ: '+(v.h<11?'Mặt Trời ở phía đông':v.h<=13?'Mặt Trời lên cao':'Mặt Trời ở phía tây'),{w:250,c:13,dam:1});return s},
 so:v=>[['Giờ',v.h+' giờ'],['Mặt Trời ở phía',v.h<11?'đông':v.h<=13?'trên cao (giữa trời)':'tây'],['Mặt Trời mọc / lặn','đông / tây'],['Kim đỏ la bàn chỉ','phương bắc']],
 gv:G('Xác định được các phương chính (đông, tây, nam, bắc) dựa vào phương Mặt Trời mọc, lặn hoặc la bàn.',['Mặt Trời mọc ở phương nào? Lặn ở phương nào?','Buổi sáng, đứng giang tay phải về phía Mặt Trời mọc thì trước mặt là phương nào?','Đầu kim màu đỏ của la bàn chỉ phương nào?'],['Bước 1: Kéo giờ từ 6 đến 18, HS mô tả vị trí Mặt Trời.','Bước 2: HS làm theo bạn nhỏ: dang tay, xác định 4 phương.','Bước 3: Giới thiệu la bàn.','Bước 4: Thực hành xác định phương ngoài sân trường.'],['Mặt Trời lặn ở phương nào? (phương tây)','Tay phải chỉ đông thì sau lưng là phương nào? (phương nam)'])});

/* Bài 27 – các đới khí hậu */
them({id:'m2kh_x3_doikhihau',mon:XH,lop:[3],bai:'Bài 27',ten:'Trái Đất và các đới khí hậu',
 mota:'Kéo điểm đỏ lên xuống trên quả địa cầu (hoặc dùng thanh trượt). Trái Đất có các đới khí hậu: đới nóng (hai bên đường xích đạo), đới ôn hoà và đới lạnh (gần hai cực) ở mỗi bán cầu. Càng gần xích đạo càng nóng, càng gần hai cực càng lạnh. Việt Nam nằm ở đới nóng.',
 kt:[620,360],tham:{d:{min:-90,max:90,buoc:1,mac:16,ten:'Vĩ độ (âm: bán cầu Nam)',dv:'°'}},
 ve:(v,st,t,K)=>{const cx=200,cy=180,Rr=150,Y=d=>cy-Rr*Math.sin(d*Math.PI/180),Xw=d=>Rr*Math.cos(d*Math.PI/180);let s=R(K,0,0,620,360,{f:'#0d1b2a',m:'none'});
  const band=(d1,d2,m)=>{let pts=[];for(let d=d1;d<=d2;d+=2)pts.push([cx+Xw(d),Y(d)]);for(let d=d2;d>=d1;d-=2)pts.push([cx-Xw(d),Y(d)]);return K.da(pts,{f:m,m:'none'})};
  s+=band(66.5,90,'#e3f2fd')+band(23.5,66.5,'#a5d6a7')+band(-23.5,23.5,'#ffcc80')+band(-66.5,-23.5,'#a5d6a7')+band(-90,-66.5,'#e3f2fd');
  s+=K.tron(cx,cy,Rr,{f:'none',m:'#90caf9',w:2})+K.duong(cx-Rr,cy,cx+Rr,cy,{m:'#d32f2f',w:1.5,d:1})+K.chu(cx-Rr+12,cy-6,'Xích đạo',{a:'start',c:11,dam:1,m:'#b71c1c'});
  [['Đới lạnh',78],['Đới ôn hoà',45],['Đới nóng',0],['Đới ôn hoà',-45],['Đới lạnh',-78]].forEach(([a,d])=>s+=K.chu(cx,Y(d)+4,a,{c:12,dam:1,m:'#263238'}));
  s+=P(`M${cx+30} ${Y(23)} l 10 4 l 4 14 l -6 12 l 4 10 l -8 6 l -4 -14 l 2 -10 Z`,'#c62828','#fff',1)+K.chu(cx+60,Y(16),'Việt Nam',{a:'start',c:12,dam:1,m:'#4a148c'});
  const zx=cx-Xw(v.d)*0.6,zy=Y(v.d);s+=K.tron(zx,zy,7,{f:'#e53935',m:'#fff',w:2});
  const z=Math.abs(v.d)<=23.5?0:Math.abs(v.d)<=66.5?1:2,T=['Đới nóng','Đới ôn hoà','Đới lạnh'][z],D=['Nóng quanh năm, nhiều nơi có rừng rậm hoặc hoang mạc','Có bốn mùa rõ rệt: xuân, hạ, thu, đông','Lạnh giá quanh năm, có băng tuyết'][z];
  s+=R(K,390,90,215,150,{f:'#fff',m:'#90a4ae',r:8})+K.chu(497,118,'Vĩ độ '+Math.abs(v.d)+'° '+(v.d>0?'Bắc':v.d<0?'Nam':''),{c:13})+K.chu(497,150,T,{c:20,dam:1,m:['#e65100','#2e7d32','#1565c0'][z]});
  const w=D.split(', ');s+=K.chu(497,182,w[0]+(w.length>1?',':''),{c:11})+K.chu(497,200,w.slice(1).join(', '),{c:11});return s},
 diem:[{id:'p',vitri:v=>{const cx=200,cy=180,Rr=150;return [cx-Rr*Math.cos(v.d*Math.PI/180)*0.6,cy-Rr*Math.sin(v.d*Math.PI/180)]},keo:(v,st,x,y)=>{v.d=Math.round(Math.asin(cl((180-y)/150,-1,1))*180/Math.PI)}}],
 so:v=>{const z=Math.abs(v.d)<=23.5?0:Math.abs(v.d)<=66.5?1:2;return [['Vị trí',Math.abs(v.d)+'° '+(v.d>0?'Bắc':v.d<0?'Nam':'(xích đạo)')],['Đới khí hậu',['đới nóng','đới ôn hoà','đới lạnh'][z]],['Việt Nam','đới nóng'],['Số đới mỗi bán cầu','3 (nóng, ôn hoà, lạnh)']]},
 gv:G('Chỉ được vị trí các đới khí hậu trên quả địa cầu; nêu đặc điểm chính của từng đới; biết Việt Nam nằm ở đới nóng.',['Trên Trái Đất có những đới khí hậu nào?','Đới nào nằm hai bên đường xích đạo?','Việt Nam nằm ở đới khí hậu nào?','Con người ở đới lạnh thường làm gì?'],['Bước 1: Kéo điểm từ xích đạo lên cực Bắc, HS gọi tên các đới.','Bước 2: Làm tương tự ở bán cầu Nam, nhận xét tính đối xứng.','Bước 3: Chỉ vị trí Việt Nam.','Bước 4: Vẽ, tô màu sơ đồ các đới khí hậu.'],['Đới nào lạnh giá quanh năm? (đới lạnh)','Nước ta thuộc đới nào? (đới nóng)'])});

/* Bài 28 – các dạng địa hình */
const hinhDiaHinh=K=>{let s=R(K,0,0,640,420,{f:'#e3f2fd',m:'none'});
 s+=P('M0 330 L0 200 L60 120 L100 170 L140 100 L190 190 L230 230 L300 300 L640 300 L640 330 Z','#8d6e63','#5d4037',1.5);
 s+=P('M60 120 L70 140 L50 140 Z M140 100 L152 125 L128 125 Z','#fff','none');
 s+=P('M230 230 Q 260 190 290 230 Q 320 200 350 240 L350 300 L230 300 Z','#9ccc65','#558b2f',1.5);
 s+=P('M360 300 L380 180 L470 180 L490 300 Z','#d4a373','#8d6e63',1.5);
 s+=R(K,0,300,640,120,{f:'#aed581',m:'none'})+P('M420 420 Q 400 360 330 330 Q 260 312 160 300','none','#4fc3f7',12)+E(250,370,40,14,'#4fc3f7','#0288d1',1.5)+P('M520 300 L640 300 L640 420 L470 420 Q 500 360 520 300 Z','#29b6f6','#0277bd',1.5);return s};
them(ganNhan({id:'m2kh_x3_diahinh',mon:XH,lop:[3],bai:'Bài 28',ten:'Bề mặt Trái Đất: các dạng địa hình',
 mota:'Kéo tên dạng địa hình vào đúng ô chỉ trên hình rồi bấm Kiểm tra. Núi cao, dốc, đỉnh thường nhọn; đồi thấp hơn núi, đỉnh tương đối tròn, sườn thoải; cao nguyên cao, bề mặt tương đối bằng phẳng; đồng bằng thấp, bằng phẳng. Ngoài ra còn có sông, hồ, biển.',
 kt:[640,420],khay:{x:8,y:8,w:624},hinh:hinhDiaHinh,
 nhan:[['Núi',80,90,100,150],['Đồi',290,150,290,220],['Cao nguyên',470,130,425,182],['Đồng bằng',80,336,60,310],['Sông',360,385,330,333],['Hồ',190,350,218,368],['Biển',570,380,590,340]],
 gv:G('Chỉ và mô tả được một số dạng địa hình: núi, đồi, cao nguyên, đồng bằng, sông, hồ, biển.',['Núi khác đồi ở điểm nào?','Cao nguyên và đồng bằng giống, khác nhau thế nào?','Nơi em sống có dạng địa hình nào?','Bề mặt Trái Đất phần lớn là lục địa hay đại dương?'],['Bước 1: HS quan sát hình, mô tả độ cao, độ dốc.','Bước 2: Kéo nhãn.','Bước 3: Kiểm tra, lập bảng so sánh núi – đồi, cao nguyên – đồng bằng.','Bước 4: Liên hệ địa hình địa phương.'],['Dạng địa hình thấp, bằng phẳng gọi là gì? (đồng bằng)','Dạng địa hình cao, đỉnh nhọn, sườn dốc là gì? (núi)'])}));

/* Bài 29 – Mặt Trời, Trái Đất, Mặt Trăng */
them({id:'m2kh_x3_mattroi',mon:XH,lop:[3],bai:'Bài 29',ten:'Mặt Trời, Trái Đất, Mặt Trăng chuyển động thế nào?',
 mota:'Bấm Chạy. Trái Đất vừa tự quay quanh mình nó, vừa chuyển động quanh Mặt Trời; Mặt Trăng chuyển động quanh Trái Đất. Nửa Trái Đất được Mặt Trời chiếu sáng là ban ngày, nửa còn lại là ban đêm; Trái Đất tự quay nên có ngày và đêm luân phiên. (Hình vẽ không theo đúng tỉ lệ kích thước, khoảng cách.)',
 kt:[620,380],hoatHinh:true,
 ve:(v,st,t,K)=>{let s=R(K,0,0,620,380,{f:'#0b1026',m:'none'});for(let i=0;i<40;i++)s+=K.tron(rd(i)*620,rd(i+40)*380,0.6+rd(i+2),{f:'#fff',m:'none'});
  const sx=310,sy=190;s+=E(sx,sy,240,140,'none','#37474f',1.2);for(let r=50;r>30;r-=5)s+=K.tron(sx,sy,r,{f:`rgba(255,193,7,${0.06})`,m:'none'});s+=K.tron(sx,sy,30,{f:'#ffca28',m:'#ffb300',w:2})+K.chu(sx,sy+50,'Mặt Trời',{c:12,dam:1,m:'#ffe082'});
  const a=t*0.25,ex=sx+240*Math.cos(a),ey=sy+140*Math.sin(a);const huong=Math.atan2(sy-ey,sx-ex);
  s+=K.tron(ex,ey,20,{f:'#1565c0',m:'#90caf9',w:1.5});const d=huong*180/Math.PI;s+=`<path d="M${(ex+20*Math.cos(huong+Math.PI/2)).toFixed(1)} ${(ey+20*Math.sin(huong+Math.PI/2)).toFixed(1)} A20 20 0 0 1 ${(ex+20*Math.cos(huong-Math.PI/2)).toFixed(1)} ${(ey+20*Math.sin(huong-Math.PI/2)).toFixed(1)} Z" fill="rgba(0,0,0,.55)"/>`;
  const rot=t*3,px=ex+14*Math.cos(rot),py=ey+14*Math.sin(rot);const ngay=Math.cos(rot-huong)>0;s+=K.tron(px,py,3.5,{f:'#e53935',m:'#fff',w:1});
  s+=K.chu(ex,ey-28,'Trái Đất',{c:12,dam:1,m:'#90caf9'});const ma=t*1.6,mx=ex+44*Math.cos(ma),my=ey+44*Math.sin(ma);s+=K.tron(ex,ey,44,{f:'none',m:'#546e7a',w:0.8,d:1})+K.tron(mx,my,7,{f:'#e0e0e0',m:'#9e9e9e',w:1});
  s+=R(K,10,10,300,64,{f:'rgba(255,255,255,.9)',m:'none',r:8})+K.chu(20,32,'Điểm đỏ trên Trái Đất đang là:',{a:'start',c:12})+K.chu(20,58,ngay?'BAN NGÀY (phía được chiếu sáng)':'BAN ĐÊM (phía không được chiếu sáng)',{a:'start',c:13,dam:1,m:ngay?'#ef6c00':'#283593'});return s},
 so:(v,st,t)=>{const a=t*0.25,ex=310+240*Math.cos(a),ey=190+140*Math.sin(a),h=Math.atan2(190-ey,310-ex),rot=t*3;return [['Điểm đỏ đang là',Math.cos(rot-h)>0?'ban ngày':'ban đêm'],['Trái Đất','tự quay quanh mình và quay quanh Mặt Trời'],['Mặt Trăng','quay quanh Trái Đất'],['Vì sao có ngày, đêm?','Trái Đất tự quay quanh mình nó']]},
 gv:G('Nêu được Mặt Trời, Trái Đất, Mặt Trăng chuyển động thế nào; giải thích được hiện tượng ngày và đêm.',['Trái Đất chuyển động như thế nào?','Mặt Trăng chuyển động quanh thiên thể nào?','Vì sao có ngày và đêm luân phiên?','Khi Việt Nam là ban ngày thì phía bên kia Trái Đất là gì?'],['Bước 1: Chạy chậm (×0,5), HS mô tả chuyển động của từng thiên thể.','Bước 2: Theo dõi điểm đỏ, đếm số lần ngày – đêm.','Bước 3: Thực hành mô hình bằng quả bóng và đèn pin.','Bước 4: Kết luận về ngày và đêm.'],['Trái Đất chuyển động quanh thiên thể nào? (Mặt Trời)','Vì sao có ngày và đêm? (do Trái Đất tự quay quanh mình nó)'])});

/* ===== Bổ sung các bài TNXH nặng về xã hội (phân loại kéo thả) ===== */
them(phanLoai({id:'m2kh_x1_giadinh',mon:XH,lop:[1],bai:'Bài 1',ten:'Yêu thương, chia sẻ trong gia đình',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Các thành viên trong gia đình yêu thương, quan tâm, chia sẻ với nhau; em có thể giúp đỡ bố mẹ những việc vừa sức.',
 nhom:[['Thể hiện yêu thương, chia sẻ','#e8f5e9'],['Chưa nên làm','#fbe9e7']],
 the:[['Lấy nước mời ông bà',0],['Giúp mẹ nhặt rau',0],['Chơi cùng em nhỏ',0],['Hỏi thăm khi bố mệt',0],['Tranh đồ chơi với em',1],['Không chào khi đi học về',1],['Làm nũng, đòi quà',1],['Bày đồ chơi bừa bãi',1]],
 gv:G('Giới thiệu được các thành viên trong gia đình; nêu được việc làm thể hiện sự yêu thương, quan tâm, chia sẻ.',['Gia đình em gồm những ai?','Em đã làm gì để giúp đỡ bố mẹ?','Khi ông bà ốm, em làm gì?'],['Bước 1: HS kể về gia đình mình.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Nhận một việc nhà vừa sức để làm trong tuần.'],['Có nên tranh đồ chơi với em không? (không)','Kể 1 việc em giúp bố mẹ. (nhặt rau, quét nhà…)'])}));

them(phanLoai({id:'m2kh_x1_ngoinha',mon:XH,lop:[1],bai:'Bài 2',ten:'Các loại nhà ở',
 mota:'Kéo mỗi kiểu nhà vào nơi thường thấy rồi bấm Kiểm tra. Có nhiều loại nhà ở khác nhau tuỳ theo nơi sống: nhà chung cư, nhà nhiều tầng ở thành phố; nhà mái ngói có sân vườn ở nông thôn; nhà sàn ở vùng núi; nhà nổi ở vùng sông nước.',
 nhom:[['Thành phố','#e3f2fd'],['Nông thôn','#e8f5e9'],['Vùng núi','#efebe9'],['Vùng sông nước','#e0f7fa']],
 the:[['Nhà chung cư',0],['Nhà phố nhiều tầng',0],['Nhà mái ngói, sân vườn',1],['Nhà có ao, vườn cây',1],['Nhà sàn',2],['Nhà trình tường',2],['Nhà nổi trên sông',3],['Nhà bè',3]],
 gv:G('Nói được địa chỉ, đặc điểm ngôi nhà của em; nhận biết các loại nhà ở khác nhau.',['Nhà em là loại nhà nào?','Nhà sàn thường có ở đâu?','Em làm gì để giữ nhà cửa sạch sẽ, gọn gàng?'],['Bước 1: HS giới thiệu ngôi nhà và địa chỉ nhà mình.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Vẽ ngôi nhà của em.'],['Nhà sàn thường có ở đâu? (vùng núi)','Nhà chung cư thường có ở đâu? (thành phố)'])}));

them(phanLoai({id:'m2kh_x1_lophoc',mon:XH,lop:[1],bai:'Bài 6',ten:'Đồ dùng trong lớp học',
 mota:'Kéo mỗi đồ dùng vào cột phù hợp rồi bấm Kiểm tra. Lớp học có đồ dùng chung (bảng, bàn ghế, quạt…) và đồ dùng học tập của mỗi bạn (bút, vở, thước…). Cần giữ gìn đồ dùng cẩn thận.',
 nhom:[['Đồ dùng chung của lớp','#e3f2fd'],['Đồ dùng học tập của em','#fff8e1']],
 the:[['Bảng lớp',0],['Bàn ghế',0],['Quạt trần',0],['Tủ sách lớp',0],['Bút chì',1],['Vở',1],['Thước kẻ',1],['Cặp sách',1]],
 gv:G('Kể được tên đồ dùng trong lớp học và đồ dùng học tập; biết giữ gìn đồ dùng.',['Lớp học của em có những đồ dùng gì?','Đồ dùng học tập của em gồm những gì?','Em giữ gìn đồ dùng thế nào?'],['Bước 1: HS quan sát lớp học.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Sắp xếp đồ dùng gọn gàng.'],['Bảng lớp là đồ dùng của ai? (chung của lớp)','Kể 2 đồ dùng học tập. (bút, vở…)'])}));

them(phanLoai({id:'m2kh_x1_vuiotruong',mon:XH,lop:[1],bai:'Bài 8',ten:'Cùng vui ở trường – chơi an toàn',
 mota:'Kéo mỗi trò chơi, việc làm vào cột phù hợp rồi bấm Kiểm tra. Ở trường có nhiều hoạt động vui; cần chọn trò chơi an toàn, đoàn kết với bạn.',
 nhom:[['An toàn, nên làm','#e8f5e9'],['Nguy hiểm, không nên','#fbe9e7']],
 the:[['Kéo co',0],['Nhảy dây',0],['Bịt mắt bắt dê',0],['Múa hát cùng bạn',0],['Trèo lên cột cờ',1],['Đuổi nhau trên cầu thang',1],['Ném đá vào nhau',1],['Đu cành cây',1]],
 gv:G('Kể được một số hoạt động vui chơi ở trường; biết chọn trò chơi an toàn.',['Ở trường em thích chơi trò gì?','Trò chơi nào có thể gây nguy hiểm?','Khi bạn bị ngã, em làm gì?'],['Bước 1: HS kể trò chơi ở trường.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Chơi một trò chơi an toàn cùng cả lớp.'],['Có nên trèo lên cột cờ không? (không)','Kể 1 trò chơi an toàn. (nhảy dây…)'])}));

them(phanLoai({id:'m2kh_x1_tet',mon:XH,lop:[1],bai:'Bài 12',ten:'Vui đón Tết',
 mota:'Kéo mỗi hoạt động vào cột phù hợp rồi bấm Kiểm tra. Trước Tết, mọi người dọn dẹp, trang trí nhà cửa, gói bánh chưng; trong ngày Tết, con cháu chúc Tết ông bà, đi thăm họ hàng, nhận lì xì.',
 nhom:[['Chuẩn bị đón Tết','#fff3e0'],['Trong những ngày Tết','#fce4ec']],
 the:[['Dọn dẹp nhà cửa',0],['Gói bánh chưng',0],['Mua cành đào, chậu quất',0],['Trang trí nhà cửa',0],['Chúc Tết ông bà',1],['Đi thăm họ hàng',1],['Mừng tuổi (lì xì)',1],['Đi chúc Tết thầy cô',1]],
 gv:G('Kể được một số hoạt động chuẩn bị đón Tết và trong ngày Tết của gia đình, cộng đồng.',['Gia đình em chuẩn bị gì để đón Tết?','Ngày Tết em thường làm gì?','Em thích nhất điều gì trong ngày Tết?'],['Bước 1: HS kể về Tết ở gia đình mình.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Tập nói lời chúc Tết ông bà.'],['Gói bánh chưng là việc làm lúc nào? (chuẩn bị đón Tết)','Ngày Tết em làm gì với ông bà? (chúc Tết)'])}));

them(phanLoai({id:'m2kh_x2_giusach',mon:XH,lop:[2],bai:'Bài 7',ten:'Ngày hội đọc sách: giữ gìn sách',
 mota:'Kéo mỗi việc làm vào cột phù hợp rồi bấm Kiểm tra. Sách là người bạn tốt; khi đọc sách, mượn sách cần giữ gìn cẩn thận, trả đúng hẹn, xếp lại ngăn nắp.',
 nhom:[['Nên làm','#e8f5e9'],['Không nên làm','#fbe9e7']],
 the:[['Bọc sách cẩn thận',0],['Trả sách đúng hẹn',0],['Xếp sách lại vào giá',0],['Chia sẻ sách hay với bạn',0],['Gập mép sách đánh dấu',1],['Vẽ bậy vào sách',1],['Xé trang sách',1],['Vừa ăn vừa đọc sách',1]],
 gv:G('Kể được hoạt động trong ngày hội đọc sách; biết giữ gìn, chia sẻ sách.',['Em thích đọc loại sách nào?','Vì sao cần giữ gìn sách?','Em có thể làm gì để góp sách cho thư viện lớp?'],['Bước 1: HS giới thiệu cuốn sách yêu thích.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Tổ chức góc trao đổi sách của lớp.'],['Có nên gập mép sách không? (không)','Mượn sách cần làm gì? (giữ gìn, trả đúng hẹn)'])}));

them(phanLoai({id:'m2kh_x2_tvdv',mon:XH,lop:[2],bai:'Bài 19',ten:'Thực vật và động vật quanh em',
 mota:'Kéo mỗi sinh vật vào cột "Thực vật" hoặc "Động vật" rồi bấm Kiểm tra. Quanh em có rất nhiều thực vật và động vật, chúng sống ở nhiều nơi khác nhau; em cần quan sát, tìm hiểu và bảo vệ chúng.',
 nhom:[['Thực vật','#f1f8e9'],['Động vật','#fff3e0']],
 the:[['Cây hoa hồng',0],['Cây rau muống',0],['Cây phượng',0],['Cây lúa',0],['Con bướm',1],['Con giun đất',1],['Con chim sẻ',1],['Con ốc sên',1]],
 gv:G('Quan sát, ghi chép được tên, nơi sống của thực vật, động vật quanh em; phân biệt thực vật và động vật.',['Trong vườn trường có những cây gì, con gì?','Chúng sống ở đâu?','Em cần làm gì khi quan sát để giữ an toàn?'],['Bước 1: Đi quan sát vườn trường (hoặc tranh).','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra.','Bước 4: Hoàn thành phiếu quan sát: tên – nơi sống.'],['Con giun đất là thực vật hay động vật? (động vật)','Cây lúa là thực vật hay động vật? (thực vật)'])}));

them(phanLoai({id:'m2kh_x3_ditich',mon:XH,lop:[3],bai:'Bài 11',ten:'Di tích lịch sử – văn hoá và cảnh quan thiên nhiên',
 mota:'Kéo mỗi địa danh vào cột phù hợp rồi bấm Kiểm tra. Di tích lịch sử – văn hoá do con người xây dựng, gắn với lịch sử, văn hoá dân tộc; cảnh quan thiên nhiên do tự nhiên tạo nên. Cần giữ gìn, bảo vệ di tích và cảnh quan.',
 nhom:[['Di tích lịch sử – văn hoá','#fff3e0'],['Cảnh quan thiên nhiên','#e8f5e9']],
 the:[['Văn Miếu – Quốc Tử Giám',0],['Đền Hùng',0],['Cố đô Huế',0],['Hoàng thành Thăng Long',0],['Vịnh Hạ Long',1],['Động Phong Nha',1],['Hồ Ba Bể',1],['Thác Bản Giốc',1]],
 gv:G('Giới thiệu được một số di tích lịch sử – văn hoá, cảnh quan thiên nhiên; có ý thức giữ gìn, bảo vệ.',['Ở địa phương em có di tích hoặc cảnh đẹp nào?','Di tích lịch sử – văn hoá khác cảnh quan thiên nhiên ở điểm nào?','Khi tham quan, em cần làm gì để giữ gìn di tích, cảnh quan?'],['Bước 1: HS kể nơi đã đến tham quan.','Bước 2: Kéo thẻ.','Bước 3: Kiểm tra, giới thiệu ngắn từng địa danh.','Bước 4: Làm bưu thiếp giới thiệu một địa danh ở địa phương.'],['Vịnh Hạ Long là di tích hay cảnh quan thiên nhiên? (cảnh quan thiên nhiên)','Kể 1 di tích lịch sử – văn hoá. (Văn Miếu – Quốc Tử Giám…)'])}));
})();
