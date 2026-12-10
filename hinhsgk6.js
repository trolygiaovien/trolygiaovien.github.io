/* hinhsgk6.js – 46 bộ vẽ hình minh họa diễn giải Toán 6 (tự vẽ theo dạng hình SGK), nạp sau hinhanh.js */
/* ============================================================
   dg_a.js — BỘ VẼ HÌNH SGK TOÁN 6 (tự vẽ lại DẠNG hình bằng SVG sơ đồ, không chép ảnh/câu chữ của sách)
   Nạp SAU hinhanh.js. Mỗi bộ vẽ đăng kí qua window.TLGV_DANGKY('<tên>', (p,K)=>'<svg…>').
   Tham số: p là mảng các đoạn sau "<tên>:" (tách bằng ':'), có thể có '|' bên trong một đoạn.

   CHUẨN VIẾT PHÂN SỐ DÙNG CHUNG (window.TLGV_PS) — mọi bộ vẽ trong tệp này đều qua đây:
     • gạch phân số nằm ngang, tử và mẫu canh giữa, cùng cỡ chữ; số dài viết tách lớp như SGK (1 000);
     • phân số có tử âm (a ∈ ℤ) viết dấu "−" (U+2212) ở TỬ:  "-3/4"  → −3 trên 4  (SGK 6: −3/4; 5/−8);
     • SỐ ĐỐI của phân số viết dấu "−" TRƯỚC gạch phân số: "-(17/10)" → − 17/10 (SGK 6 tập 2 tr.29),
       hoặc thêm tùy chọn :truoc để mọi phân số âm viết dấu trước gạch (cách viết số hữu tỉ lớp 7 trở lên);
     • mẫu âm chỉ hiện khi đề viết rõ (5/-8);
     • hỗn số "4 3/5" (hoặc 4_3/5): phần nguyên to hơn, ngang tầm gạch phân số; hỗn số âm: dấu "−" trước phần nguyên;
     • đọc: "a phần b", số âm đọc "âm …", hỗn số đọc "<phần nguyên> <phân số>" (SGK: "một một phần hai").
     API: TLGV_PS.dong(x,y,chuỗi,{f,c,truoc}) → {s,w,tren,duoi}  (dòng toán: phân số, hỗn số, a^n, {nhóm}, [[tô xanh]], [r:tô đỏ], ô ?)
          TLGV_PS.ps(x,y,tử,mẫu,f,màu,truoc) → {s,w,…} ; TLGV_PS.doc('5/-8') → 'năm phần âm tám' ; TLGV_PS.so(x,thậpphân)
   ============================================================ */
(function(){
'use strict';
if(typeof window==='undefined'||typeof window.TLGV_DANGKY!=='function')return;
const DK=window.TLGV_DANGKY;
const TR='−';
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const R=x=>Math.round(x*10)/10;
const S=p=>Array.isArray(p)?p.join(':'):String(p==null?'':p);
const XANH='#1565c0',XANH2='#1e88e5',DO='#e53935',LUC='#2e7d32',CAM='#ef6c00',TIM='#6a1b9a',VANG='#fff59d',VIENV='#f9a825',XAM='#546e7a';
const MAU={r:DO,b:XANH2,g:LUC,o:CAM,t:TIM,k:'#000'};
const PAL=[XANH2,DO,LUC,CAM,TIM];
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));

/* ---------- số kiểu Việt Nam ---------- */
function soVN(s){s=String(s==null?'':s).trim().replace(/[−–]/g,'-').replace(/\s+/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');return /^[-+]?\d{1,15}(\.\d{1,8})?$/.test(s)?+s:NaN}
const nhom=i=>String(i).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
function vn(x,dec){if(!isFinite(x)||Math.abs(x)>=1e15)return '?';const am=x<0;x=Math.abs(x);const s=dec==null?String(+x.toFixed(8)):x.toFixed(dec);if(/e/.test(s))return '?';const [i,d]=s.split('.');return (am&&/[1-9]/.test(s)?TR:'')+nhom(i)+(d?','+d:'')}
function tuyChon(arr){const o={};arr.forEach(x=>{x=String(x).trim();if(!x)return;const i=x.indexOf('=');if(i>0)o[x.slice(0,i).trim().toLowerCase()]=x.slice(i+1).trim();else o[x.toLowerCase()]=true});return o}

/* ---------- đo chữ (Arial, đơn vị em) ---------- */
const CW={' ':.278,',':.278,'.':.278,':':.278,';':.278,'+':.584,'−':.584,'-':.333,'=':.584,'×':.584,'·':.333,'(':.333,')':.333,'[':.278,']':.278,'?':.556,'<':.584,'>':.584,'≤':.584,'≥':.584,'…':1,'←':1,'→':1,'%':.889,'/':.278,'|':.26,'!':.278,'"':.355,'“':.333,'”':.333,"'":.191,'∈':.71,'∉':.71,'∩':.71,'∪':.71,'≠':.584,'≈':.584,'°':.4,'²':.333,'³':.333,'ℕ':.72,'ℤ':.72};
(function(){const L='a556b556c500d556e556f278g556h556i222j222k500l222m833n556o556p556q556r333s500t278u556v500w722x500y500z500A667B667C722D722E667F611G778H722I278J500K667L556M833N722O778P667Q778R722S667T611U722V667W944X667Y667Z611';for(let i=0;i<L.length;i+=4)CW[L[i]]=+L.substr(i+1,3)/1000})();
function rong(s,f,dam){let w=0;for(let ch of String(s)){if(CW[ch]==null){const b=ch.normalize('NFD')[0];ch=b==='đ'?'d':b==='Đ'?'D':b}w+=CW[ch]!=null?CW[ch]:(/\d/.test(ch)?.556:.6)}return w*f*(dam?1.07:1)}

/* ---------- mảnh SVG ---------- */
function tx(x,y,s,o){o=o||{};const f=o.f||13;return `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a||'middle'}" font-size="${R(f)}" fill="${o.c||'#000'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic" font-family="Times New Roman, serif"':''}>${E(s)}</text>`}
const net=(x1,y1,x2,y2,c,w,d)=>`<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c||'#000'}" stroke-width="${w||1.5}"${d?' stroke-dasharray="'+(d===true?'5 4':d)+'"':''}/>`;
function mui(x1,y1,x2,y2,c,w,d){c=c||'#000';w=w||1.5;const a=Math.atan2(y2-y1,x2-x1),h=6+w*1.6,bx=x2-h*.7*Math.cos(a),by=y2-h*.7*Math.sin(a);
 return net(x1,y1,bx,by,c,w,d)+`<polygon points="${R(x2)},${R(y2)} ${R(x2-h*Math.cos(a-.42))},${R(y2-h*Math.sin(a-.42))} ${R(x2-h*Math.cos(a+.42))},${R(y2-h*Math.sin(a+.42))}" fill="${c}"/>`}
const hoi=(cx,cy,w,h,f)=>`<rect x="${R(cx-w/2)}" y="${R(cy-h/2)}" width="${R(w)}" height="${R(h)}" rx="3" fill="${VANG}" stroke="${VIENV}" stroke-width="1.5"/>`+tx(cx,cy+(f||13)*.36,'?',{f:f||13,b:1,c:'#e65100'});
const tron=(x,y,r,f,s,w,d)=>`<circle cx="${R(x)}" cy="${R(y)}" r="${R(r)}" fill="${f||'none'}" stroke="${s||'#000'}" stroke-width="${w||1.5}"${d?' stroke-dasharray="4 3"':''}/>`;
const sv=(K,W,H,b)=>K.svg(Math.ceil(W),Math.ceil(H),b);
function catDong(s,f,maxW){const w=String(s).split(/\s+/),out=[];let c='';w.forEach(t=>{const n=c?c+' '+t:t;if(c&&rong(n,f)>maxW){out.push(c);c=t}else c=n});if(c)out.push(c);return out.slice(0,5)}

/* ============ DÒNG TOÁN & PHÂN SỐ (chuẩn dùng chung) ============ */
const NUM='(?:[-−]?(?:\\d+(?:,\\d+)?|[A-Za-z]|\\?)|\\{[^{}]*\\})';
const RE_HON=new RegExp('^([-−]?)(\\d{1,6}|\\{[^{}]*\\}|\\?)[ _]('+NUM+')\\/('+NUM+')');
const RE_DOI=new RegExp('^[-−]\\((' +NUM+')\\/('+NUM+')\\)');
const RE_PS=new RegExp('^('+NUM+')\\/('+NUM+')');
const CHU=/[A-Za-zÀ-ỹ]/;
const bo=s=>{s=String(s);if(s[0]==='{'&&s[s.length-1]==='}')return s.slice(1,-1);s=s.replace(/^-/,TR);return /^[−]?\d{4,}$/.test(s)?s.replace(/\d+/,nhom):s};
function tach(str){str=String(str).replace(/\*/g,'·').replace(/ {2,}/g,' ');const out=[],mau=[],mo=[];let i=0;const cur=()=>mau.length?mau[mau.length-1]:null;
 while(i<str.length&&out.length<160){const ch=str[i],rest=str.slice(i),lb=i>0?str[i-1]:'';const dauOK=!/[\dA-Za-z)\]}]/.test(lb);
  if(ch==='['){if(rest[1]==='['){mau.push(XANH2);mo.push(2);i+=2;continue}const m=/^\[([rbgotk]):/.exec(rest);if(m){mau.push(MAU[m[1]]);mo.push(1);i+=3;continue}}
  if(ch===']'&&mo.length){const k=mo[mo.length-1];if(k===1||rest[1]===']'){mau.pop();mo.pop();i+=k;continue}}
  if(!/[\d,]/.test(lb)&&!CHU.test(lb)){let m;
   if(dauOK&&(m=RE_DOI.exec(rest))){out.push({k:'f',n:bo(m[1]),d:bo(m[2]),c:cur(),truoc:'doi'});i+=m[0].length;continue}
   m=RE_HON.exec(rest);if(m&&(!m[1]||dauOK)&&!/^[-−]/.test(m[3])){out.push({k:'m',sg:m[1]?TR:'',q:bo(m[2]),n:bo(m[3]),d:bo(m[4]),c:cur()});i+=m[0].length;continue}
   m=RE_PS.exec(rest);if(m&&(!/^[-−]/.test(m[1])||dauOK)){out.push({k:'f',n:bo(m[1]),d:bo(m[2]),c:cur()});i+=m[0].length;continue}}
  if(ch==='^'){const m=/^\^(\{[^{}]*\}|[-−]?[0-9A-Za-z]+)/.exec(rest);if(m){out.push({k:'sup',s:bo(m[1]),c:cur()});i+=m[0].length;continue}}
  if(ch==='?'){out.push({k:'q'});i++;continue}
  if(/[A-Za-z]/.test(ch)&&!CHU.test(lb)&&!CHU.test(str[i+1]||'')){out.push({k:'v',s:ch,c:cur()});i++;continue}
  const t=ch==='-'?TR:ch,l=out[out.length-1];if(l&&l.k==='t'&&l.c===cur())l.s+=t;else out.push({k:'t',s:t,c:cur()});i++}
 out.forEach(p=>{if(p.k==='t')p.s=p.s.replace(/(^|[^\d,])(\d{4,})(?![\d])/g,(a,b,c)=>b+nhom(c))});return out}
/* vẽ một dòng toán, y = đường chân chữ */
function veDong(x,y,str,o){o=o||{};const f=o.f||16,c0=o.c||'#000';let cx=x,s='',tren=f*.8,duoi=f*.26;
 for(const p of tach(str)){const c=p.c||c0;
  if(p.k==='t'){const m=/^( *)(.*?)( *)$/.exec(p.s);cx+=rong(m[1],f);if(m[2]){s+=tx(cx,y,m[2],{f,a:'start',c,b:o.b});cx+=rong(m[2],f,o.b)}cx+=rong(m[3],f)}
  else if(p.k==='v'){const fi=f*1.12;s+=tx(cx+f*.03,y,p.s,{f:fi,a:'start',c,i:1,b:o.b});cx+=rong(p.s,fi)*.9+f*.1}
  else if(p.k==='sup'){const r=veDong(cx+f*.03,y-f*.42,p.s,{f:f*.62,c});s+=r.s;cx=r.x+f*.06;tren=Math.max(tren,f*1.08)}
  else if(p.k==='q'){s+=hoi(cx+f*.47,y-f*.34,f*.85,f*1.1,f*.8);cx+=f*.98;tren=Math.max(tren,f*.95)}
  else if(p.k==='f'){const r=psVe(cx,y,p.n,p.d,f,c,p.truoc||o.truoc);s+=r.s;cx+=r.w;tren=Math.max(tren,r.tren);duoi=Math.max(duoi,r.duoi)}
  else if(p.k==='m'){const r=honVe(cx,y,p.sg,p.q,p.n,p.d,f,c);s+=r.s;cx+=r.w;tren=Math.max(tren,r.tren);duoi=Math.max(duoi,r.duoi)}}
 return {s,w:cx-x,x:cx,tren,duoi}}
const doRong=(str,f)=>veDong(0,0,str,{f}).w;
/* phân số: dấu âm ở tử (mặc định, như SGK 6) hoặc trước gạch (truoc) */
function psVe(x,y,n,d,f,c,truoc){c=c||'#000';n=String(n);d=String(d);let s='',x0=x;
 if(truoc==='doi'){}else if(truoc&&/^[-−]/.test(n)&&!/^[-−]/.test(d))n=n.slice(1);else truoc=0;
 if(truoc){s+=tx(x+f*.04,y,TR,{f,a:'start',c});x0+=rong(TR,f)+f*.16}
 const fn=f*.94,wn=doRong(n,fn),wd=doRong(d,fn),L=Math.max(wn,wd)+f*.38,xb=x0+f*.1,cx=xb+L/2,bar=y-f*.32,qn=/\?/.test(n)?fn*.26:0,qd=/\?/.test(d)?fn*.2:0,yn=bar-f*.22-qn,yd=bar+f*.88+qd;
 s+=net(xb,bar,xb+L,bar,c,Math.max(1.1,f/15))+veDong(cx-wn/2,yn,n,{f:fn,c}).s+veDong(cx-wd/2,yd,d,{f:fn,c}).s;
 return {s,w:xb-x+L+f*.12,tren:f*1.5+qn,duoi:f*.95+qd,bar,cx,yn,yd,xb,L}}
/* hỗn số: phần nguyên to, ngang tầm gạch phân số */
function honVe(x,y,sg,q,n,d,f,c){let s='',cx=x;if(sg){s+=tx(cx+f*.04,y,TR,{f,a:'start',c});cx+=rong(TR,f)+f*.12}
 const fq=f*1.22,r0=veDong(cx,y+f*.07,q,{f:fq,c});s+=r0.s;const xq=(cx+r0.x)/2;cx=r0.x+f*.02;const r=psVe(cx,y,n,d,f,c);s+=r.s;
 return {s,w:cx+r.w-x,tren:r.tren,duoi:r.duoi,xq,xf:r.cx,bar:r.bar,yn:r.yn,yd:r.yd}}
/* đọc số, đọc phân số */
const CS=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
function doc3(n,du){const t=Math.floor(n/100),c=Math.floor(n/10)%10,u=n%10,r=[];if(du||t>0)r.push(CS[t],'trăm');
 if(c===0){if(u>0&&(du||t>0))r.push('linh')}else if(c===1)r.push('mười');else r.push(CS[c],'mươi');
 if(u>0){if(u===1&&c>1)r.push('mốt');else if(u===4&&c>1)r.push('tư');else if(u===5&&c>0)r.push('lăm');else r.push(CS[u])}return r.join(' ')}
function docSo(n){n=Math.floor(Math.abs(n));if(n===0)return 'không';if(n>=1e15)return String(n);const D=['','nghìn','triệu','tỉ','nghìn tỉ'],g=[];while(n>0){g.push(n%1000);n=Math.floor(n/1000)}
 const r=[];for(let i=g.length-1;i>=0;i--){if(g[i]===0)continue;r.push(doc3(g[i],i<g.length-1)+(D[i]?' '+D[i]:''))}return r.join(' ')}
function docTP(s){s=String(s).trim().replace(/\s/g,'');let am='';if(/^[-−]/.test(s)){am='âm ';s=s.slice(1)}
 if(/^\d{1,15}$/.test(s))return am+docSo(+s);const m=/^(\d{1,12}),(\d{1,6})$/.exec(s);
 if(m)return am+docSo(+m[1])+' phẩy '+(m[2].length<=3&&m[2][0]!=='0'?docSo(+m[2]):m[2].split('').map(d=>CS[+d]).join(' '));return am+s}
function docPS(tok){tok=String(tok).trim();let m=/^([-−]?)(\d+)[ _](\d+)\/(\d+)$/.exec(tok);
 if(m)return (m[1]?'âm ':'')+docSo(+m[2])+' '+docTP(m[3])+' phần '+docTP(m[4]);
 m=/^[-−]\(([^/()]+)\/([^/()]+)\)$/.exec(tok);if(m)return 'âm '+docTP(m[1])+' phần '+docTP(m[2]);
 m=/^([^/]+)\/([^/]+)$/.exec(tok);if(m)return docTP(m[1])+' phần '+docTP(m[2]);return docTP(tok)}
window.TLGV_PS={dong:veDong,ps:psVe,hon:honVe,doc:docPS,docSo,so:vn,rong,doRong};

/* ============ TRỤC SỐ dùng chung ============ */
function veTruc(K,o){const X=v=>o.L+(v-o.mn)*o.u;let s='';const x0=o.tia&&o.mn===0?X(0):X(o.mn)-o.u*.6,x1=X(o.mx)+o.u*.75;
 s+=mui(x0,o.Y,x1,o.Y,'#000',1.6);
 for(let v=o.mn;v<=o.mx;v++){const x=X(v);s+=net(x,o.Y-5,x,o.Y+5,'#000',1.4);
  if(o.an&&o.an.has(v))s+=hoi(x,o.Y+16,18,18);else if(!o.hien||o.hien.has(v))s+=tx(x,o.Y+21,vn(v),{f:13})}
 if(o.goc&&o.mn<=0&&o.mx>=0)s+=K.T(X(0)-2,o.Y-9,'O');return {s,X,x0,x1}}
function dsSo(str,lim){return String(str||'').split(',').map(x=>soVN(x)).filter(isFinite).slice(0,lim||40)}

/* @img:s6_trucso:<min>:<max>[:hien=<giá trị,…|all>][:diem=<Tên>@<giá trị>,…][:an=<giá trị,…>][:tia|truc][:doc]
   — tia số (gốc O, không mũi tên trái) / trục số (số âm viết "−"), ≤ 20 khoảng; hien = chỉ ghi số ở các vạch này; an = vạch có ô '?';
     diem = điểm tô đậm có tên phía trên; doc = trục thẳng đứng (số bên trái, tên điểm bên phải) */
DK('s6_trucso',(p,K)=>{const a=S(p).split(':');let mn=Math.round(soVN(a[0])),mx=Math.round(soVN(a[1]));
 if(!isFinite(mn)||!isFinite(mx)||mx<=mn||Math.abs(mn)>9999||Math.abs(mx)>9999)return '';if(mx-mn>20)mx=mn+20;
 const o=tuyChon(a.slice(2));const hien=o.hien&&o.hien!=='all'&&o.hien!==true?new Set(dsSo(o.hien).map(Math.round)):null;
 const an=new Set(o.an&&o.an!==true?dsSo(o.an).map(Math.round):[]);
 const diem=String(o.diem&&o.diem!==true?o.diem:'').split(',').map(x=>x.split('@')).filter(x=>x.length===2&&x[0].trim()&&isFinite(soVN(x[1]))).map(x=>[x[0].trim().slice(0,4),soVN(x[1])]).filter(x=>x[1]>=mn&&x[1]<=mx).slice(0,10);
 const tia=o.tia?true:o.truc?false:mn>=0;const coO=!diem.some(d=>d[1]===0);
 if(o.doc){const n=mx-mn,u=kep(Math.floor(400/(n+1.4)),22,40),X0=70,top=24+u*.75,Y=v=>top+(mx-v)*u;let s='';
  const y0=tia&&mn===0?Y(0):Y(mn)+u*.6;s+=mui(X0,y0,X0,Y(mx)-u*.75,'#000',1.6);
  for(let v=mn;v<=mx;v++){const y=Y(v);s+=net(X0-5,y,X0+5,y,'#000',1.4);if(an.has(v))s+=hoi(X0-22,y,18,18);else if(!hien||hien.has(v))s+=tx(X0-10,y+4.5,vn(v),{f:13,a:'end'})}
  if(coO&&mn<=0&&mx>=0)s+=K.T(X0+9,Y(0)+5,'O','start');
  diem.forEach(([t,v])=>{const y=Y(v);s+=tron(X0,y,3.6,XANH,XANH,1)+K.T(X0+10,y+5,t,'start')});
  return sv(K,X0+70,y0+16,s)}
 const n=mx-mn,u=kep(Math.floor(540/(n+1.4)),26,50),L=30+(tia&&mn===0?6:u*.6),Y=diem.length?46:40;
 const t=veTruc(K,{mn,mx,u,L,Y,tia,hien,an,goc:coO});let s=t.s;
 diem.forEach(([nm,v])=>{const x=t.X(v);s+=tron(x,Y,3.8,XANH,XANH,1)+K.T(x,Y-11,nm)});
 return sv(K,t.x1+16,Y+34,s)});

/* @img:s6_tsbuoc:<min>:<max>:<điểm đầu>:<±b1>,<±b2>,…[:kq|kq=?][:ten=O,A,B][:n]
   — minh họa phép cộng/trừ bằng các mũi tên nối tiếp trên trục số (≤5 bước, |b| ≤ 20): mũi sau cao hơn, vạch đứt chiếu xuống trục,
     nhãn độ dài; kq = mũi tên kết quả phía dưới (kq=? để ô trống); ten = tên điểm đầu và sau mỗi bước;
     n = trong tập ℕ: tia số gốc O, mũi tên đi qua bên trái gốc vẽ nét đứt (phép trừ không thực hiện được) */
DK('s6_tsbuoc',(p,K)=>{const a=S(p).split(':');let mn=Math.round(soVN(a[0])),mx=Math.round(soVN(a[1]));const st=Math.round(soVN(a[2]));
 const bs=String(a[3]||'').split(',').map(x=>Math.round(soVN(x))).slice(0,5);
 if(![mn,mx,st].every(isFinite)||!bs.length||bs.some(b=>!isFinite(b)||b===0||Math.abs(b)>20)||Math.abs(st)>999)return '';
 const o=tuyChon(a.slice(4)),nN=!!o.n,pos=[st];bs.forEach(b=>pos.push(pos[pos.length-1]+b));
 if(nN){if(st<0)return '';mn=0}else mn=Math.min(mn,...pos);mx=Math.max(mx,...pos);
 if(mx<=mn||mx-mn>24)return '';const ext=nN?Math.max(0,-Math.min(...pos)):0;
 const u=kep(Math.floor(540/(mx-mn+1.4+ext)),24,46),tia=nN||(mn>=0&&!o.truc),L=30+ext*u+(tia&&mn===0?6:u*.6),lv=bs.length,Y=34+22*lv+10;
 const ten=o.ten&&o.ten!==true?String(o.ten).split(',').map(x=>x.trim().slice(0,3)).slice(0,6):[];
 const t=veTruc(K,{mn,mx,u,L,Y,tia,goc:!ten.length});let s='',ve='';const X=t.X;
 bs.forEach((b,i)=>{const c=PAL[i%5],ya=Y-26-22*i,x1=X(pos[i]),x2=X(pos[i+1]),d=nN&&Math.min(pos[i],pos[i+1])<0;
  ve+=net(x1,ya,x1,Y,c,1,'3 3')+net(x2,ya,x2,Y,c,1,'3 3');
  s+=mui(x1,ya,x2,ya,c,2,d)+tx((x1+x2)/2,ya-5,String(Math.abs(b)),{f:12,c,b:1})});
 ten.forEach((nm,i)=>{if(i<pos.length&&nm)s+=K.T(X(pos[i])+4,Y-8,nm,'start')});
 let H=Y+34;const fin=pos[pos.length-1];
 if(o.kq&&fin!==st&&!(nN&&fin<0)){const yr=Y+40;s+=net(X(fin),Y+28,X(fin),yr,TIM,1,'3 3')+net(X(st),Y+28,X(st),yr,TIM,1,'3 3')+mui(X(st),yr,X(fin),yr,TIM,2);
  s+=o.kq==='?'?hoi((X(st)+X(fin))/2,yr+15,20,18):tx((X(st)+X(fin))/2,yr+18,vn(fin),{f:13,c:TIM,b:1});H=yr+28}
 return sv(K,t.x1+16,H,ve+t.s+s)});

/* @img:s6_thanhphan:<biểu thức, các thành phần cách nhau |>:<nhãn1>|<nhãn2>|…[:tren=<chỉ số,…>][:khoanh=<chỉ số,…>]
   — mũi tên từ nhãn chỉ vào thành phần. Số nhãn = số thành phần thì gán lần lượt (nhãn rỗng = không ghi);
     ít hơn thì chỉ gán cho các thành phần không phải dấu phép tính. Thành phần "^n" là số mũ của thành phần trước.
     Chỉ số (tren, khoanh) đếm theo thứ tự thành phần, kể cả dấu, từ 1. VD: a|+|b|=|c:Số hạng|Số hạng|Tổng ; a|^n:Cơ số|Số mũ:tren=2 */
DK('s6_thanhphan',(p,K)=>{let a=S(p).split(':');const op=[];while(a.length>2&&/^(tren|khoanh)=/.test(a[a.length-1]))op.unshift(a.pop());
 if(a.length<2)return '';const nh=a.pop(),parts=a.join(':').split('|').map(x=>x.trim()).filter(x=>x!=='').slice(0,12),labs=nh.split('|').map(x=>x.trim().slice(0,24)).slice(0,12);
 if(!parts.length)return '';const o=tuyChon(op),OPS=/^([-+−×·:=<>≤≥x*]|\.\.\.|…|\(|\))$/;let lab=parts.map(()=>'');
 if(labs.length===parts.length)lab=labs;else{let j=0;parts.forEach((pt,i)=>{if(!OPS.test(pt)&&j<labs.length)lab[i]=labs[j++]})}
 const tren=new Set(dsSo(o.tren).map(v=>v-1)),kh=new Set(dsSo(o.khoanh).map(v=>v-1));
 const f=24,fl=12.5,ws=parts.map(pt=>doRong(pt,f)),xs=[];let x=20;const lw=lab.map(l=>l?rong(l,fl)+8:0);
 x=16;
 parts.forEach((pt,i)=>{const sup=/^\^/.test(pt),sl=sup?ws[i]:Math.max(ws[i],lw[i]+4);if(i>0&&!sup)x+=f*.3;xs.push(x+(/^\^/.test(parts[i+1]||'')?sl-ws[i]:(sl-ws[i])/2));x+=sl});
 const W=Math.max(x,...parts.map((_,i)=>xs[i]+ws[i]/2+lw[i]/2))+16,coT=parts.some((_,i)=>lab[i]&&tren.has(i)),y0=(coT?62:14)+f,coD=parts.some((_,i)=>lab[i]&&!tren.has(i));
 let nen='',s='',yM=y0+f*.6;
 parts.forEach((pt,i)=>{const sup=/^\^/.test(pt),c=lab[i]&&!OPS.test(pt)?XANH:'#000',r=veDong(xs[i],y0,pt,{f,c}),cx=xs[i]+ws[i]/2;
  if(kh.has(i))nen+=tron(cx,y0-f*.36,Math.max(ws[i],f*.7)/2+6,'#ffe082',VIENV,1.5);s+=r.s;
  if(!lab[i])return;const top=sup?y0-f*1.12:y0-r.tren+2,bot=y0+(r.duoi>f*.4?r.duoi:f*.18)+3;
  if(tren.has(i)){s+=mui(cx,top-26,cx,top-3,XAM,1.3)+tx(cx,top-31,lab[i],{f:fl,c:DO})}
  else{s+=mui(cx,bot+24,cx,bot+2,XAM,1.3)+tx(cx,bot+39,lab[i],{f:fl,c:DO});yM=Math.max(yM,bot+39)}});
 return sv(K,W,yM+12,nen+s)});

/* @img:s6_ngoac:<cụm1>|<cụm2>|…:<nhãn1>|<nhãn2>|…[:tren]
   — ngoặc nhọn dưới (tren: trên) từng cụm có nhãn; cụm và nhãn viết như dòng toán (a^n, phân số, [[tô màu]]).
     VD: a^n =|a · a · … · a:|n thừa số ;  3 + 5 + 8 + 1|= 17:tổng các chữ số|chia hết cho 9 */
DK('s6_ngoac',(p,K)=>{let a=S(p).split(':');const up=a.length>2&&a[a.length-1].trim()==='tren';if(up)a.pop();if(a.length<2)return '';
 const nh=a.pop().split('|').map(x=>x.trim().slice(0,30)),cs=a.join(':').split('|').map(x=>x.trim()).filter(Boolean).slice(0,8);if(!cs.length)return '';
 const f=24,fl=14;let x=20;const ws=cs.map(c=>doRong(c,f)),lw=cs.map((c,i)=>nh[i]?doRong(nh[i],fl):0),xs=[];
 cs.forEach((c,i)=>{const need=Math.max(0,lw[i]-ws[i])/2;if(i>0)x+=f*.35;x+=need;xs.push(x);x+=ws[i]+need});
 const lt=nh.map(t=>t?veDong(0,0,t,{f:fl}):{tren:0,duoi:0}),mT=Math.max(...lt.map(r=>r.tren)),mD=Math.max(...lt.map(r=>r.duoi));
 const y0=(up?36+mT+mD:16)+f*1.05;let s='',yM=y0+f*.4;
 cs.forEach((c,i)=>{const r=veDong(xs[i],y0,c,{f});s+=r.s;if(!nh[i])return;const x1=xs[i]+1,x2=xs[i]+ws[i]-1,m=(x1+x2)/2,q=Math.min(8,(x2-x1)/4),h=12,sg=up?-1:1,yb=up?y0-r.tren-2:y0+Math.max(r.duoi,f*.22)+3;
  s+=`<path d="M${R(x1)} ${R(yb)} q0 ${sg*h/2} ${R(q)} ${sg*h/2} L${R(m-q)} ${R(yb+sg*h/2)} q${R(q)} 0 ${R(q)} ${sg*h/2} q0 ${-sg*h/2} ${R(q)} ${-sg*h/2} L${R(x2-q)} ${R(yb+sg*h/2)} q${R(q)} 0 ${R(q)} ${-sg*h/2}" fill="none" stroke="${DO}" stroke-width="1.4"/>`;
  const rl=lt[i],yl=up?yb-h-5-rl.duoi:yb+h+rl.tren+2;s+=veDong(m-rl.w/2,yl,nh[i],{f:fl,c:'#000'}).s;if(!up)yM=Math.max(yM,yl+rl.duoi)});
 return sv(K,x+20,yM+12,s)});

/* @img:s6_loigiai:<dòng1>=><chú thích1>|<dòng2>=><chú thích2>|…
   — các dòng biến đổi căn theo dấu '=' đầu tiên (dòng bắt đầu bằng '=' viết thẳng cột), bên phải "← chú thích" màu xanh;
     [[số]] = tô màu xanh số được đổi chỗ, [r:…] tô đỏ, [g:…] xanh lá ([ ] đơn là ngoặc vuông thường); hỗ trợ phân số, lũy thừa. Tối đa 8 dòng.
     VD: 66 + 289 + 134 + 311 = 66 + [[134]] + [[289]] + 311=>Tính chất giao hoán|= (66 + 134) + (289 + 311)=>Tính chất kết hợp|= 200 + 600|= 800 */
DK('s6_loigiai',(p,K)=>{const ls=S(p).split('|').map(x=>x.trim()).filter(Boolean).slice(0,8);if(!ls.length)return '';
 const f=17,fc=13;const L=ls.map(l=>{const k=l.indexOf('=>'),ex=(k>=0?l.slice(0,k):l).trim().slice(0,160),cm=k>=0?l.slice(k+2).trim().slice(0,60):'';
  let d=0,j=-1;for(let i=0;i<ex.length;i++){const ch=ex[i];if(ch==='{')d++;else if(ch==='}')d--;else if(ch==='='&&d===0){j=i;break}}
  return {tr:j>=0?ex.slice(0,j).trim():ex,ph:j>=0?ex.slice(j+1).trim():null,cm}});
 const co=L.some(l=>l.ph!==null),wt=Math.max(0,...L.map(l=>l.ph!==null?doRong(l.tr,f):0)),xe=20+wt+(wt?f*.35:0);let s='',y=8,xmax=0;const rows=[];
 L.forEach(l=>{let r1,r2;if(co&&l.ph!==null){const wl=doRong(l.tr,f);r1=veDong(xe-wl-(wt?f*.35:0),0,l.tr,{f});r2=veDong(xe+rong('=',f)+f*.35,0,l.ph,{f})}else{r1=veDong(20,0,l.tr,{f});r2=null}
  const tr=Math.max(r1.tren,r2?r2.tren:0),du=Math.max(r1.duoi,r2?r2.duoi:0);y+=tr+6;rows.push({l,y,r1,r2});xmax=Math.max(xmax,r2?r2.x:r1.x);y+=du+6});
 const xc=xmax+26;let W=xc;
 rows.forEach(({l,y,r1,r2})=>{const g=`<g transform="translate(0,${R(y)})">`;s+=g+r1.s+(r2?tx(xe,0,'=',{f,a:'start'})+r2.s:'')+'</g>';
  if(l.cm){s+=mui(xc+22,y-f*.3,xc,y-f*.3,XANH2,1.3)+tx(xc+28,y-f*.3+fc*.36,l.cm,{f:fc,a:'start',c:XANH2});W=Math.max(W,xc+28+rong(l.cm,fc)+16)}});
 return sv(K,Math.max(W,xmax+20),y+6,s)});

/* @img:s6_dattinh:<cong|tru|nhan|chia>:<a>:<b>[:an][:chuthich]
   — đặt tính dọc (mỗi chữ số một ô, thẳng cột; số thập phân căn thẳng dấu phẩy, tự thêm 0).
     nhan: tích riêng lùi cột (bỏ hàng ứng với chữ số 0), chuthich ghi "← 738 × 8 = 5 904";
     chia: kiểu Việt Nam (tích, gạch, hạ chữ số, số dư cuối); chia số thập phân thì đưa số chia về số tự nhiên và chia tiếp ≤ 3 chữ số thập phân;
     an: thương/kết quả là ô '?'. Giới hạn: a ≤ 9 chữ số, b ≤ 5 chữ số (chia: phần nguyên số bị chia ≥ số chia). */
function soDT(s){s=String(s==null?'':s).trim().replace(/\s+/g,'').replace(/\./g,',');const m=/^(\d{1,9})(?:,(\d{1,4}))?$/.exec(s);if(!m)return null;return {i:m[1].replace(/^0+(?=\d)/,''),d:m[2]||''}}
function oSo(xr,y,str,cw,f,c,dau){/* đặt chuỗi chữ số (có thể có ',') sao cho chữ số cuối ở ô kết thúc tại xr */let s='';const ds=str.replace(/,/g,'');let k=ds.length;let i=0;
 for(const ch of str){if(ch===','){s+=tx(xr-k*cw+1,y+2,',',{f,c});continue}k--;s+=tx(xr-k*cw-cw/2,y,ch,{f,c,b:dau});i++}return s}
DK('s6_dattinh',(p,K)=>{const a=S(p).split(':');const lo=String(a[0]||'').trim(),A=soDT(a[1]),B=soDT(a[2]),o=tuyChon(a.slice(3));if(!A||!B||!/^(cong|tru|nhan|chia)$/.test(lo))return '';
 const cw=17,f=19,rh=28;let s='';
 const ketQua=(xr,y,str)=>o.an?hoi(xr-str.replace(/,/g,'').length*cw/2,y-f*.34,Math.max(26,str.replace(/,/g,'').length*cw),f*1.15,f*.8):oSo(xr,y,str,cw,f,'#000');
 if(lo==='cong'||lo==='tru'){const dec=Math.max(A.d.length,B.d.length),ia=BigInt(A.i+A.d.padEnd(dec,'0')),ib=BigInt(B.i+B.d.padEnd(dec,'0'));if(lo==='tru'&&ia<ib)return '';
  const r=lo==='cong'?ia+ib:ia-ib,fm=v=>{let t=v.toString().padStart(dec+1,'0');return dec?t.slice(0,-dec)+','+t.slice(-dec):t};
  const sa=fm(ia),sb=fm(ib),sr=fm(r),n=Math.max(...[sa,sb,sr].map(t=>t.replace(/,/g,'').length)),xr=40+n*cw+12,y0=34,y1=y0+rh,y2=y1+rh+8;
  s+=oSo(xr,y0,sa,cw,f)+oSo(xr,y1,sb,cw,f)+tx(xr-n*cw-12,(y0+y1)/2+4,lo==='cong'?'+':TR,{f})+net(xr-n*cw-18,y1+9,xr+4,y1+9,'#000',1.5)+ketQua(xr,y2,sr);
  return sv(K,xr+24,y2+16,s)}
 if(lo==='nhan'){const sA=A.i+A.d,sB=B.i+B.d,dec=A.d.length+B.d.length;if(sB.length>4)return '';
  const P=BigInt(sA)*BigInt(sB);let sp=P.toString().padStart(dec+1,'0');if(dec)sp=sp.slice(0,-dec)+','+sp.slice(-dec);
  const fa=A.d?A.i+','+A.d:A.i,fb=B.d?B.i+','+B.d:B.i,rows=[];for(let j=0;j<sB.length;j++){const dg=+sB[sB.length-1-j];if(dg)rows.push({j,dg,v:(BigInt(sA)*BigInt(dg)).toString()})}
  const nhieu=rows.length>1,n=Math.max(fa.replace(',','').length,fb.replace(',','').length,sp.replace(',','').length,...rows.map(r=>r.v.length+r.j)),xr=40+n*cw+12;let y=34;
  s+=oSo(xr,y,fa,cw,f);y+=rh;s+=oSo(xr,y,fb,cw,f)+tx(xr-Math.max(fa.replace(',','').length,fb.replace(',','').length)*cw-12,y-rh/2+4,'×',{f});s+=net(xr-n*cw-18,y+9,xr+4,y+9,'#000',1.5);y+=rh+8;let W=xr+24;
  if(nhieu){rows.forEach(r=>{const x2=xr-r.j*cw;s+=o.an?hoi(x2-r.v.length*cw/2,y-f*.34,r.v.length*cw,f*1.15,f*.8):oSo(x2,y,r.v,cw,f);
    if(o.chuthich){const t=`${nhom(sA)} × ${r.dg} = ${o.an?'?':nhom(r.v)}`;s+=mui(xr+50,y-6,xr+14,y-6,XANH2,1.2)+tx(xr+56,y-1,t,{f:13,a:'start',c:XANH2});W=Math.max(W,xr+60+rong(t,13)+10)}y+=rh});
   s+=net(xr-n*cw-18,y-rh+9,xr+4,y-rh+9,'#000',1.5);y+=8}
  s+=ketQua(xr,y,sp);return sv(K,W,y+16,s)}
 /* chia */
 const db=B.d.length;let dd=A.i+A.d,dDec=A.d.length-db;if(dDec<0){dd+='0'.repeat(-dDec);dDec=0}
 let intLen=dd.length-dDec;while(intLen>1&&dd[0]==='0'){dd=dd.slice(1);intLen--}
 const Bv=+(B.i+B.d);if(!(Bv>0)||String(Bv).length>5)return '';const digs=dd.split('').map(Number),nd=digs.length;
 if(+dd.slice(0,intLen)<Bv)return '';const laTP=!!(A.d||B.d);
 let k=0,cur=0;while(k<intLen){cur=cur*10+digs[k];k++;if(cur>=Bv)break}let pos=k-1,q='';const st=[];
 for(let g=0;g<40;g++){const qd=Math.floor(cur/Bv),pr=qd*Bv,rem=cur-pr;if(pos===intLen&&q.length)q+=',';q+=qd;st.push({cur,pos,qd,pr,rem});
  let nx;if(pos+1<nd)nx=digs[pos+1];else if(laTP&&rem>0&&pos+1-intLen<3)nx=0;else break;pos++;cur=rem*10+nx}
 const Rw=[];st.forEach((t,i)=>{if(i>0){if(st[i-1].qd===0&&i-1>0)Rw.pop();Rw.push({t:String(t.cur),e:t.pos})}if(t.qd>0)Rw.push({t:String(t.pr),e:t.pos,g:1})});
 const ls=st[st.length-1];if(ls.qd>0)Rw.push({t:String(ls.rem),e:ls.pos});
 const fdd=dDec?dd.slice(0,intLen)+','+dd.slice(intLen):dd,nc=Math.max(nd,...Rw.map(r=>r.e+1)),X0=30,y0=(db?58:34);
 const xr0=X0+nd*cw;s+=oSo(xr0,y0,fdd,cw,f);
 const xd=X0+nc*cw+18,sb=String(Bv),wq=Math.max(sb.length,q.replace(/,/g,'').length)*cw;
 s+=net(xd-9,y0-f,xd-9,y0+rh+8,'#000',1.5)+net(xd-9,y0+8,xd+wq+8,y0+8,'#000',1.5)+oSo(xd+sb.length*cw,y0,sb,cw,f);
 const qr=xd+q.replace(/,/g,'').length*cw;s+=o.an?hoi(xd+wq/2,y0+rh-f*.34,Math.max(30,wq),f*1.15,f*.8):oSo(qr,y0+rh,q,cw,f,DO,1);
 let y=y0;if(!o.an)Rw.forEach(r=>{y+=rh;const xr=X0+(r.e+1)*cw;s+=oSo(xr,y,r.t,cw,f);if(r.g)s+=net(xr-r.t.length*cw-3,y+8,xr+3,y+8,'#000',1.3)});
 let W=Math.max(xd+wq+24,X0+nc*cw+20);
 if(db){const t=`${vn(+(A.i+'.'+(A.d||'0')))} : ${vn(+(B.i+'.'+B.d))} = ${nhom(dd.slice(0,intLen))}${dDec?','+dd.slice(intLen):''} : ${nhom(sb)}`;s+=tx(X0-10,20,t,{f:13,a:'start',c:XANH2});W=Math.max(W,X0+rong(t,13)+10)}
 if(o.chuthich&&!o.an){const qq=q.replace(/^(\d+)/,m=>nhom(m)),t=`Vậy ${vn(+(A.i+'.'+(A.d||'0')))} : ${vn(+(B.i+'.'+(B.d||'0')))} = ${qq}`+(!laTP&&ls.rem>0?` (dư ${nhom(ls.rem)})`:'')+'.';y+=rh+8;s+=tx(X0-10,y,t,{f:14,a:'start'});W=Math.max(W,X0+rong(t,14)+10)}
 return sv(K,W,Math.max(y,y0+rh)+16,s)});

/* @img:s6_chamvuong:<n1>,<n2>,…[:tamgiac] — mảng chấm n×n (n ≤ 10, ≤ 6 mảng), nhãn n² bên dưới (số chính phương);
   tamgiac: chấm xếp tam giác 1, 2, …, n hàng, nhãn là tổng số chấm */
DK('s6_chamvuong',(p,K)=>{const a=S(p).split(':'),ns=dsSo(a[0],6).map(Math.round).filter(n=>n>=1&&n<=10),tg=a.slice(1).some(x=>x.trim()==='tamgiac');if(!ns.length)return '';
 const d=11,r=3.2,gap=30;let x=24,s='';const H=Math.max(...ns)*d;const yb=20+H;
 ns.forEach((n,k)=>{const w=n*d;for(let i=0;i<n;i++){const m=tg?i+1:n;for(let j=0;j<m;j++){const cx=tg?x+(n-m)*d/2+j*d+d/2:x+j*d+d/2,cy=yb-(n-i)*d+d/2;s+=tron(cx,cy,r,PAL[k%5],'none',0)}}
  const lab=tg?String(n*(n+1)/2):n+'^2',lw=doRong(lab,15);s+=veDong(x+w/2-lw/2,yb+26,lab,{f:15}).s;x+=Math.max(w,lw)+gap});
 return sv(K,x-gap+24,yb+38,s)});

/* @img:s6_venn:<A>=<pt,…>[:<B>=<pt,…>][:chung=<pt,…>][:ngoai=<pt,…>][:giao=<nhãn|?>]
   — biểu đồ Ven một tập / hai tập giao nhau; phần tử là chấm + nhãn rải đều trong từng vùng; giao: tô vùng chung, ghi nhãn ('?' = ô trống).
     Mỗi vùng ≤ 12 phần tử, nhãn ≤ 6 kí tự. */
DK('s6_venn',(p,K)=>{const a=S(p).split(':').map(x=>x.trim()).filter(Boolean);const tap=[],o={};
 a.forEach(x=>{const i=x.indexOf('=');if(i<=0)return;const k=x.slice(0,i).trim(),v=x.slice(i+1).split(',').map(t=>t.trim().slice(0,6)).filter(Boolean).slice(0,12);
  if(/^(chung|ngoai|giao)$/i.test(k))o[k.toLowerCase()]=k.toLowerCase()==='giao'?x.slice(i+1).trim().slice(0,12):v;else if(tap.length<2)tap.push({t:k.slice(0,6),v})});
 if(!tap.length)return '';const two=tap.length===2,chung=two?(o.chung||[]):[],ngoai=o.ngoai||[];if(two&&chung.length)tap.forEach(t=>{t.v=t.v.filter(e=>!chung.includes(e))});
 const lw=Math.max(14,...[...tap[0].v,...(two?tap[1].v:[]),...chung].map(t=>rong(t,13)))+12;
 let rx=two?100:110,ry=two?66:62,g=null;
 for(let lan=0;lan<8;lan++){const cy=ry+34,ax=two?40+rx:40+rx,bx=ax+rx*1.12;g={cy,ax,bx,rx,ry};
  const inE=(x,y,cx,mx,my)=>((x-cx)/(rx+mx))**2+((y-cy)/(ry+my))**2<=1;const cand=[[],[],[]],dx=lw+6,dy=24;
  for(let y=cy-ry+16;y<=cy+ry-10;y+=dy)for(let x=(two?ax-rx:ax-rx)+14;x<=(two?bx+rx:ax+rx)-10;x+=dx){
   const L=x-lw/2+4,Rr=x+lw/2-2,okA=inE(L,y,ax,-8,-10)&&inE(Rr,y,ax,-8,-10)&&inE(x,y-12,ax,-6,-6);
   if(!two){if(okA)cand[0].push([x,y]);continue}
   const okB=inE(L,y,bx,-8,-10)&&inE(Rr,y,bx,-8,-10)&&inE(x,y-12,bx,-6,-6),ngB=!inE(L,y,bx,8,8)&&!inE(Rr,y,bx,8,8),ngA=!inE(L,y,ax,8,8)&&!inE(Rr,y,ax,8,8);
   if(okA&&ngB)cand[0].push([x,y]);else if(okA&&okB)cand[1].push([x,y]);else if(okB&&ngA)cand[2].push([x,y])}
  if(cand[0].length>=tap[0].v.length&&(!two||cand[1].length>=chung.length&&cand[2].length>=tap[1].v.length)){g.cand=cand;break}g=null;rx*=1.14;ry*=1.1}
 if(!g)return '';const {cy,ax,bx}=g;let s='',nen='';
 const rai=(ds,cd,c)=>{ds.forEach((t,i)=>{const [x,y]=cd[Math.floor((i+.5)*cd.length/ds.length)];s+=tron(x+rong(t,13)/2+5,y-4,2.6,c,'none',0)+tx(x-1,y,t,{f:13,a:'middle'})})};
 const elip=(cx,f,c)=>`<ellipse cx="${R(cx)}" cy="${R(cy)}" rx="${R(rx)}" ry="${R(ry)}" fill="${f}"${f==='none'?'':' fill-opacity=".55"'} stroke="${c}" stroke-width="${f==='none'?1.8:0}"/>`;
 nen+=elip(ax,'#e3f2fd','none');let vien=elip(ax,'none',XANH);
 if(two){nen+=elip(bx,'#fce4ec','none');vien+=elip(bx,'none',DO);
  if(o.giao||chung.length){const xm=(ax+bx)/2,yy=ry*Math.sqrt(Math.max(0,1-((xm-ax)/rx)**2));nen+=`<path d="M${R(xm)} ${R(cy-yy)} A${R(rx)} ${R(ry)} 0 0 1 ${R(xm)} ${R(cy+yy)} A${R(rx)} ${R(ry)} 0 0 1 ${R(xm)} ${R(cy-yy)}Z" fill="${VANG}" stroke="none"/>`}}nen+=vien;
 rai(tap[0].v,g.cand[0],XANH);if(two){rai(chung,g.cand[1],TIM);rai(tap[1].v,g.cand[2],DO)}
 s+=K.T(ax-rx*.72-6,cy-ry*.72-2,tap[0].t,'end','font-weight="bold"');if(two)s+=K.T(bx+rx*.72+6,cy-ry*.72-2,tap[1].t,'start','font-weight="bold"');
 let W=(two?bx:ax)+rx+30,H=cy+ry+16;
 if(two&&o.giao){const xm=(ax+bx)/2;s+=net(xm,cy+ry*.55,xm,cy+ry+14,VIENV,1.2);s+=o.giao==='?'?hoi(xm,cy+ry+25,24,20):tx(xm,cy+ry+30,o.giao,{f:14,b:1,c:'#e65100'});H=cy+ry+42}
 ngoai.forEach((t,i)=>{const x=W+4,y=cy-ry+20+i*26;s+=tron(x+rong(t,13)/2+5,y-4,2.6,'#000','none',0)+tx(x,y,t,{f:13})});if(ngoai.length)W+=Math.max(...ngoai.map(t=>rong(t,13)))+30;
 return sv(K,W,Math.max(H,cy-ry+20+ngoai.length*26),nen+s)});

/* @img:s6_lophang:<số>[:an=<vị trí,…>] — bảng lớp – hàng tự tách từ số (≤ 12 chữ số phần nguyên, ≤ 4 chữ số thập phân);
   hàng trên gộp ô theo lớp (Đơn vị, Nghìn, Triệu, Tỉ; "Phần thập phân"), tô màu theo lớp; an = các ô chữ số (đếm từ trái, từ 1) thành '?'.
   Số âm: bảng chỉ ghi các chữ số của số đối, dấu "−" ghi ở dòng tiêu đề. */
DK('s6_lophang',(p,K)=>{const a=S(p).split(':');let t=String(a[0]||'').trim().replace(/[\s.]/g,'');const am=/^[-−]/.test(t);t=t.replace(/^[-−+]/,'');
 const m=/^(\d{1,12})(?:,(\d{1,4}))?$/.exec(t);if(!m)return '';const ip=m[1].replace(/^0+(?=\d)/,''),dp=m[2]||'',o=tuyChon(a.slice(1)),an=new Set(dsSo(o.an).map(v=>v-1));
 const LOP=['Đơn vị','Nghìn','Triệu','Tỉ'],HANG=[['Đơn vị','Chục','Trăm'],['Nghìn','Chục nghìn','Trăm nghìn'],['Triệu','Chục triệu','Trăm triệu'],['Tỉ','Chục tỉ','Trăm tỉ']],TP=['Phần mười','Phần trăm','Phần nghìn','Phần chục nghìn'];
 const NEN=['#e3f2fd','#fff3e0','#f3e5f5','#e8f5e9'],NTP='#fce4ec';const cols=[];
 for(let k=ip.length-1;k>=0;k--)cols.push({h:HANG[Math.floor(k/3)][k%3],l:Math.floor(k/3),d:ip[ip.length-1-k]});
 for(let k=0;k<dp.length;k++)cols.push({h:TP[k],l:-1,d:dp[k]});
 const cw=dp?(ip.length+dp.length<=3?70:54):50,x0=8,w0=62,yA=dp||am?30:8,r1=26,r2=40,r3=30;let s='',x=x0+w0;
 const o_=(x,y,w,h,f)=>`<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${f}" stroke="${XANH}" stroke-width="1.2"/>`;
 s+=o_(x0,yA,w0,r1,'#eceff1')+o_(x0,yA+r1,w0,r2,'#eceff1')+o_(x0,yA+r1+r2,w0,r3,'#eceff1')+tx(x0+w0/2,yA+18,dp?'Phần':'Lớp',{f:13,b:1})+tx(x0+w0/2,yA+r1+25,'Hàng',{f:13,b:1})+tx(x0+w0/2,yA+r1+r2+20,'Chữ số',{f:13,b:1});
 const nhomK=c=>dp?(c.l<0?-1:0):c.l;let i=0;while(i<cols.length){let j=i;while(j<cols.length&&nhomK(cols[j])===nhomK(cols[i]))j++;const w=(j-i)*cw,nen=cols[i].l<0?NTP:dp?'#e3f2fd':NEN[cols[i].l];
  const ten=cols[i].l<0?'Phần thập phân':dp?'Phần nguyên':LOP[cols[i].l];
  s+=o_(x,yA,w,r1,nen)+tx(x+w/2,yA+18,rong(ten,12,1)>w-6?ten.replace('Phần n','N').replace('Phần t','T'):ten,{f:12,b:1});
  for(let k=i;k<j;k++){const xc=x+(k-i)*cw,h=cols[k].h==='Phần chục nghìn'?'Phần chục|nghìn':cols[k].h.replace(' ','|'),ws=h.split('|'),l1=cols[k].h==='Đơn vị'?'Đơn vị':ws[0],l2=cols[k].h==='Đơn vị'?'':ws.slice(1).join(' '),nc=cols[k].l<0?NTP:NEN[cols[k].l];
   s+=o_(xc,yA+r1,cw,r2,nc)+o_(xc,yA+r1+r2,cw,r3,'#fff');
   if(l2)s+=tx(xc+cw/2,yA+r1+17,l1,{f:11.5})+tx(xc+cw/2,yA+r1+32,l2,{f:11.5});else s+=tx(xc+cw/2,yA+r1+25,cols[k].h,{f:11.5});
   s+=an.has(k)?hoi(xc+cw/2,yA+r1+r2+r3/2,20,20):tx(xc+cw/2,yA+r1+r2+21,cols[k].d,{f:16,b:1})}
  x+=w;i=j}
 if(dp){const xs=x0+w0+(ip.length)*cw;s+=net(xs,yA-4,xs,yA+r1+r2+r3+4,DO,2.2)}
 if(dp||am)s+=tx(x0,20,'Số: '+(am?TR:'')+nhom(ip)+(dp?','+dp:''),{f:14,a:'start',b:1});
 return sv(K,x+10,yA+r1+r2+r3+10,s)});

/* @img:s6_lama:<từ>:<đến>[:an=<hang1|hang2|ngaunhien>] — bảng đối chiếu chữ số La Mã – số tương ứng (1…100, ≤ 30 cột, 10 cột mỗi khối);
   hang1 = ẩn dòng La Mã, hang2 = ẩn dòng số, ngaunhien = mỗi cột ẩn một ô (cố định theo tham số) */
function laMa(n){const V=[[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';V.forEach(([v,t])=>{while(n>=v){s+=t;n-=v}});return s}
DK('s6_lama',(p,K)=>{const a=S(p).split(':');let t1=Math.round(soVN(a[0])),t2=Math.round(soVN(a[1]));if(!isFinite(t1)||!isFinite(t2))return '';if(t2<t1)[t1,t2]=[t2,t1];t1=kep(t1,1,100);t2=kep(t2,t1,Math.min(100,t1+29));
 const o=tuyChon(a.slice(2)),an=String(o.an||'');let sd=t1*31+t2*17;const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};
 const cs=[];for(let n=t1;n<=t2;n++)cs.push(n);const cw=Math.max(42,...cs.map(n=>rong(laMa(n),15)+14)),w0=92,rh=30;let s='',y=10;
 for(let b=0;b<cs.length;b+=10){const bl=cs.slice(b,b+10);s+=`<rect x="10" y="${y}" width="${w0}" height="${rh*2}" fill="#e3f2fd" stroke="${XANH}" stroke-width="1.2"/>`+net(10,y+rh,10+w0,y+rh,XANH,1.2)+tx(10+w0/2,y+19,'Số La Mã',{f:13,b:1})+tx(10+w0/2,y+rh+19,'Giá trị',{f:13,b:1});
  bl.forEach((n,i)=>{const x=10+w0+i*cw;let h1=an==='hang1',h2=an==='hang2';if(an==='ngaunhien'){if(rnd()<.5)h1=true;else h2=true}
   s+=`<rect x="${R(x)}" y="${y}" width="${R(cw)}" height="${rh*2}" fill="#fff" stroke="${XANH}" stroke-width="1.2"/>`+net(x,y+rh,x+cw,y+rh,XANH,1.2);
   s+=h1?hoi(x+cw/2,y+rh/2,20,20):tx(x+cw/2,y+20,laMa(n),{f:15,b:1,c:DO});s+=h2?hoi(x+cw/2,y+rh*1.5,20,20):tx(x+cw/2,y+rh+20,String(n),{f:15})});y+=rh*2+12}
 return sv(K,10+w0+Math.min(10,cs.length)*cw+12,y,s)});

/* ---- phân tích ra thừa số nguyên tố ---- */
const laNT=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const ucNT=n=>{for(let i=2;i*i<=n;i++)if(n%i===0)return i;return n};
/* @img:s6_caytsnt:<số>[:tach=<a×b>,…][:an=<chỉ số nút,…>][:nhan]
   — sơ đồ cây (4 ≤ số ≤ 100 000, hợp số, ≤ 10 thừa số): mặc định tách ước nguyên tố nhỏ nhất × phần còn lại (như Hình 2.1);
     tach = cách tách cho trước, áp lần lượt cho các hợp số theo thứ tự duyệt (gốc, nhánh trái, nhánh phải) — vd tach=4×6,2×2,2×3;
     lá nguyên tố tô vàng, hợp số viền trắng; an = nút (đánh số theo thứ tự duyệt, gốc là 1) thành '?'; nhan = chú thích "Số nguyên tố/Hợp số" hai bên */
DK('s6_caytsnt',(p,K)=>{const a=S(p).split(':');const N=Math.round(soVN(a[0]));if(!(N>=4&&N<=100000)||laNT(N))return '';const o=tuyChon(a.slice(1));
 const tq=String(o.tach&&o.tach!==true?o.tach:'').split(',').map(x=>x.split(/[×x*.·]/).map(Number)).filter(x=>x.length===2&&x[0]>1&&x[1]>1);let id=0;
 const dung=v=>{const nd={v,id:++id};if(laNT(v)||id>40)return nd;let t=null;if(tq.length&&tq[0][0]*tq[0][1]===v)t=tq.shift();if(!t){const q=ucNT(v);t=[q,v/q]}nd.k=[dung(t[0]),dung(t[1])];return nd};
 const goc=dung(N);let la=0,sau=0;const ds=[];const xep=(nd,d)=>{nd.d=d;sau=Math.max(sau,d);ds.push(nd);if(nd.k){xep(nd.k[0],d+1);xep(nd.k[1],d+1);nd.x=(nd.k[0].x+nd.k[1].x)/2}else nd.x=la++};xep(goc,0);
 if(la>10)return '';const an=new Set(dsSo(o.an).map(Math.round)),ux=50,uy=50,r=15,coN=!!o.nhan,L=coN?118:24,x=v=>L+r+6+v*ux,y=d=>26+d*uy;let s='',nen='';
 ds.forEach(nd=>{if(nd.k)nd.k.forEach(c=>{nen+=net(x(nd.x),y(nd.d)+r,x(c.x),y(c.d)-r,'#455a64',1.4)});if(nd.k)nen+=tx((x(nd.k[0].x)+x(nd.k[1].x))/2,y(nd.d+1)+5,'×',{f:15})});
 ds.forEach(nd=>{const cx=x(nd.x),cy=y(nd.d),t=String(nd.v),rr=Math.max(r,rong(t,14,1)/2+5);
  if(an.has(nd.id))s+=tron(cx,cy,rr,'#fff',XANH2,1.5,1)+tx(cx,cy+5,'?',{f:15,b:1,c:XANH2});
  else s+=(nd.k?tron(cx,cy,rr,'#fff','#455a64',1.5):tron(cx,cy,rr,'#fbc02d','#f57f17',1.5))+tx(cx,cy+5,t,{f:14,b:1})});
 let W=x(la-1)+r+24;
 if(coN){for(let d=1;d<=sau;d++){const lv=ds.filter(n=>n.d===d).sort((p,q)=>p.x-q.x),tr=lv[0],ph=lv[lv.length-1],cy=y(d);
   if(tr&&!an.has(tr.id)){const lb=tr.k?'Hợp số':'Số nguyên tố';s+=mui(10+rong(lb,11.5)+4,cy,x(tr.x)-Math.max(r,rong(String(tr.v),14,1)/2+5)-3,cy,XANH2,1.1)+tx(8,cy+4,lb,{f:11.5,a:'start',c:XANH2})}
   if(ph&&ph!==tr&&!an.has(ph.id)){const lb=ph.k?'Hợp số':'Số nguyên tố',x2=x(la-1)+r+34;s+=mui(x2,cy,x(ph.x)+Math.max(r,rong(String(ph.v),14,1)/2+5)+3,cy,XANH2,1.1)+tx(x2+4,cy+4,lb,{f:11.5,a:'start',c:XANH2});W=Math.max(W,x2+rong(lb,11.5)+14)}}}
 return sv(K,W,y(sau)+r+12,nen+s)});

/* @img:s6_cottsnt:<số>[:an=<chỉ số ô,…>][:chuthich]
   — sơ đồ cột: cột trái là số cần phân tích và các thương, cột phải là ước nguyên tố nhỏ nhất, kết thúc bằng 1 (4 ≤ số ≤ 1 000 000);
     ô đánh số theo từng dòng trái → phải từ 1 (ô '?'); chuthich: ghi phép chia bên trái và "← p là ước nguyên tố nhỏ nhất của n" bên phải */
DK('s6_cottsnt',(p,K)=>{const a=S(p).split(':');const N=Math.round(soVN(a[0]));if(!(N>=2&&N<=1000000))return '';const o=tuyChon(a.slice(1)),an=new Set(dsSo(o.an).map(Math.round));
 const rows=[];let v=N;while(v>1&&rows.length<20){const q=ucNT(v);rows.push([v,q]);v/=q}rows.push([1,null]);const ct=!!o.chuthich,f=15,rh=28;
 const wl=Math.max(...rows.map(r=>rong(String(r[0]),f,1))),cl=ct?Math.max(...rows.slice(1).map((r,i)=>rong(`${rows[i][0]} : ${rows[i][1]} = ${r[0]}`,12.5)))+34:0,xL=16+cl+wl+6,xv=xL+10;let s='',W=xv+40;
 rows.forEach((r,i)=>{const y=22+i*rh,id1=2*i+1,id2=2*i+2;
  s+=an.has(id1)?tron(xL-wl/2,y-5,11,'#fff',XANH2,1.4,1)+tx(xL-wl/2,y,'?',{f,c:XANH2,b:1}):tx(xL,y,String(r[0]),{f,a:'end',c:ct&&i>0?XANH:'#000'});
  if(r[1]!=null){const cx=xv+14;if(an.has(id2))s+=tron(cx,y-5,11,'#fff',XANH2,1.4,1)+tx(cx,y,'?',{f,c:XANH2,b:1});else s+=(ct?tron(cx,y-5,11,'#fbc02d','#f57f17',1.2):'')+tx(cx,y,String(r[1]),{f,b:ct?1:0});
   if(ct){const t=`${r[1]} là ước nguyên tố nhỏ nhất của ${r[0]}`;s+=mui(cx+44,y-5,cx+15,y-5,XANH2,1.1)+tx(cx+50,y,t,{f:12.5,a:'start',c:XANH2});W=Math.max(W,cx+56+rong(t,12.5)+10)}}
  if(ct&&i>0){const t=`${rows[i-1][0]} : ${rows[i-1][1]} = ${r[0]}`;s+=tx(16,y-1,t,{f:12.5,a:'start',c:XAM})+mui(16+rong(t,12.5)+4,y-5,xL-wl-4,y-5,XAM,1)}});
 s+=net(xv,6,xv,22+(rows.length-1)*rh+6,'#000',1.6);return sv(K,W,22+(rows.length-1)*rh+16,s)});

/* @img:s6_phanso:<a/b | n a/b | -(a/b)>[;…][:chuthich][:doc][:truoc]
   — CHUẨN hiển thị phân số / hỗn số (≤ 8, cách nhau ';'): gạch ngang, tử mẫu canh giữa; "-3/4" dấu ở tử (như SGK 6), "-(3/4)" dấu trước gạch
     (số đối), truoc = mọi phân số âm viết dấu trước gạch; hỗn số "4 3/5" (hoặc 4_3/5) phần nguyên to ngang tầm gạch;
     chuthich: mũi tên "tử số", "mẫu số" (hỗn số: "phần nguyên", "phần phân số"); doc: dòng "Đọc là: …" dưới mỗi số */
DK('s6_phanso',(p,K)=>{const a=S(p).split(':'),o=tuyChon(a.slice(1));const src=String(a[0]||'');
 const HON=/^[-−]?\d{1,6}[ _]\d{1,6}\/\d{1,6}$/,PS=/^[-−]?(\d{1,7}(,\d{1,4})?|[a-zA-Z]|\?)\/[-−]?(\d{1,7}(,\d{1,4})?|[a-zA-Z]|\?)$/,DOI=/^[-−]\((\d{1,7}(,\d{1,4})?|[a-zA-Z])\/(\d{1,7}|[a-zA-Z])\)$/,NG=/^[-−]?\d{1,7}$/;
 const hop=t=>HON.test(t)||PS.test(t)||DOI.test(t)||NG.test(t);
 let ds=src.split(';').map(x=>x.trim()).filter(Boolean);if(ds.length===1&&!hop(ds[0])&&ds[0].includes(','))ds=ds[0].split(',').map(x=>x.trim()).filter(Boolean);
 ds=ds.slice(0,8);if(!ds.length||!ds.every(hop))return '';const f=24,ct=!!o.chuthich,dc=!!o.doc,tru=!!o.truoc;
 const coHon=ds.some(t=>HON.test(t)),top=14+(ct&&coHon?34:0)+f*1.5,y=top;let x=20,s='';const fd=13;
 ds.forEach(t=>{const hon=HON.test(t),r0=veDong(0,0,t,{f,truoc:tru}),docT=dc?'Đọc là: '+docPS(t.replace('_',' ')):'',wd=dc?rong(docT,fd):0;
  const an=ct&&!hon&&!NG.test(t)?rong('mẫu số',12.5)+40:0,wc=Math.max(r0.w+an,wd),x0=x+(wc-r0.w-an)/2;
  if(ct&&!NG.test(t))s+=`<rect x="${R(x0-6)}" y="${R(y-f*1.45)}" width="${R(r0.w+10)}" height="${R(f*2.45)}" rx="10" fill="#e3f2fd"/>`;
  const r=veDong(x0,y,t,{f,truoc:tru,c:ct?DO:'#000'});s+=r.s;
  if(ct&&!NG.test(t)){if(hon){const m=/^([-−]?)(\d+)[ _](\d+)\/(\d+)$/.exec(t),h=honVe(x0,y,m[1]?TR:'',m[2],m[3],m[4],f,DO);
     s+=mui(h.xq-8,y-f*1.5-20,h.xq,y-f*.95,XAM,1.2)+tx(h.xq-2,y-f*1.5-24,'phần nguyên',{f:12.5,a:'end',c:XANH2})+mui(h.xf+8,y-f*1.5-20,h.xf,y-f*1.4,XAM,1.2)+tx(h.xf+2,y-f*1.5-24,'phần phân số',{f:12.5,a:'start',c:XANH2})}
   else{const pr=tach(t)[0];if(pr&&pr.k==='f'){const q=psVe(x0,y,pr.n,pr.d,f,DO,pr.truoc||tru),xe=x0+r0.w+4;s+=mui(xe+30,q.yn-f*.33,xe+2,q.yn-f*.33,XAM,1.2)+tx(xe+34,q.yn-f*.33+4.5,'tử số',{f:12.5,a:'start',c:XANH2})+mui(xe+30,q.yd-f*.33,xe+2,q.yd-f*.33,XAM,1.2)+tx(xe+34,q.yd-f*.33+4.5,'mẫu số',{f:12.5,a:'start',c:XANH2})}}}
  if(dc)s+=tx(x+wc/2,y+f*1.05+20,docT,{f:fd});x+=wc+34});
 return sv(K,x-14,y+f*1.05+(dc?30:12),s)});

/* @img:s6_psbang:<a/b>=<c/d>=…[:k=<k1>,<k2>,…|k=?]
   — dãy phân số bằng nhau (2–5), cung mũi tên trên nối tử với tử, dưới nối mẫu với mẫu, ghi "× k" hoặc ": k";
     k tự tính khi bỏ trống; k=? (hoặc phần tử '?', ':?') để ô trống; có thể ghi rõ: k=×2,:4 */
DK('s6_psbang',(p,K)=>{let a=S(p).split(':');const ik=a.findIndex((x,i)=>i>0&&/^k=/.test(x.trim()));let tail=[];if(ik>0){tail=[a.slice(ik).join(':')];a=a.slice(0,ik)}
 const fr=a.join(':').split('=').map(x=>x.trim()).filter(Boolean).slice(0,5);if(fr.length<2)return '';const M=fr.map(t=>/^([-−]?\d{1,5})\/([-−]?\d{1,5})$/.exec(t));if(M.some(m=>!m))return '';
 const N=M.map(m=>[soVN(m[1]),soVN(m[2])]);const o=tuyChon(tail),kk=String(o.k||'').split(',').map(x=>x.trim());
 const he=i=>{const [a1,b1]=N[i],[a2,b2]=N[i+1];let e=kk.length===1&&kk[0]==='?'?'?':(kk[i]||'');let op='',v='';const m=/^([x×*:])?\s*(\d{1,4}|\?)?$/.exec(e)||[];op=m[1]?(m[1]===':'?':':'×'):'';v=m[2]||'';
  if(!op){op=Math.abs(a2)>=Math.abs(a1)?'×':':'}if(!v){const r=op==='×'?a2/a1:a1/a2;v=Number.isInteger(r)&&r>0?String(r):'?'}return [op,v]};
 const f=24;let x=24,s='';const ys=96,P=[];
 fr.forEach((t,i)=>{if(i>0){s+=tx(x+f*.5,ys,'=',{f});x+=f*1.6}const q=psVe(x,ys,N[i][0]<0?TR+Math.abs(N[i][0]):N[i][0],N[i][1]<0?TR+Math.abs(N[i][1]):N[i][1],f,'#000');s+=q.s;P.push(q);x+=q.w+f*.4});
 for(let i=0;i+1<P.length;i++){const [op,v]=he(i);[[P[i].yn-f*.85,-1],[P[i].yd+f*.3,1]].forEach(([y0,sg])=>{const x1=P[i].cx+6,x2=P[i+1].cx-6,xm=(x1+x2)/2,yc=y0+sg*44,yk=y0+sg*22;
   const t=x2-xm,dy=y0-yc,ang=Math.atan2(dy,t);s+=`<path d="M${R(x1)} ${R(y0)} Q${R(xm)} ${R(yc)} ${R(x2)} ${R(y0)}" fill="none" stroke="${XAM}" stroke-width="1.5"/>`;
   const h=9;s+=`<polygon points="${R(x2)},${R(y0)} ${R(x2-h*Math.cos(ang-.4))},${R(y0-h*Math.sin(ang-.4))} ${R(x2-h*Math.cos(ang+.4))},${R(y0-h*Math.sin(ang+.4))}" fill="${XAM}"/>`;
   const yl=yk+sg*14;if(v==='?')s+=tx(xm-10,yl+5,op,{f:15,b:1})+hoi(xm+8,yl,18,20);else s+=tx(xm,yl+5,op+' '+v,{f:15,b:1,c:DO})})}
 return sv(K,x+10,ys+f+70,s)});

/* @img:s6_hinhps:<hcn|vuong|tron>:<hàng>x<cột>=<số ô tô>,…[:nhan=ps|?|0]
   — các hình cùng cỡ chia phần bằng nhau (≤ 6 hình, ≤ 12×12 ô; hình tròn ≤ 24 phần, viết "1x8=3" hoặc "8=3"),
     tô số phần, dưới mỗi hình ghi phân số (nhan=? ô trống, nhan=0 không ghi) và a), b), c)… khi có nhiều hình */
DK('s6_hinhps',(p,K)=>{const a=S(p).split(':');const lo=String(a[0]||'').trim();if(!/^(hcn|vuong|tron)$/.test(lo))return '';
 let ds=[];const op=[];a.slice(1).forEach(x=>{if(/^nhan=/.test(x.trim()))op.push(x);else ds=ds.concat(x.split(','))});
 ds=ds.map(x=>/^\s*(?:(\d{1,2})\s*[x×]\s*)?(\d{1,2})\s*=\s*(\d{1,3})\s*$/.exec(x)).filter(Boolean).map(m=>{const h=m[1]?+m[1]:1,c=+m[2];return {h,c,n:h*c,k:+m[3]}}).filter(d=>d.h>=1&&d.c>=1&&d.h<=12&&d.c<=12&&d.k<=d.n&&(lo!=='tron'||d.n<=24)).slice(0,6);
 if(!ds.length)return '';const nh=String(tuyChon(op).nhan||'ps'),Wf=lo==='hcn'?132:lo==='vuong'?90:92,Hf=lo==='hcn'?66:lo==='vuong'?90:92,gap=36,top=14;let x=24,s='';const T0='#90caf9',VI=XANH;
 ds.forEach((d,i)=>{if(lo==='tron'){const cx=x+Wf/2,cy=top+Hf/2,r=Wf/2;for(let j=0;j<d.n;j++){const a1=-Math.PI/2+j*2*Math.PI/d.n,a2=a1+2*Math.PI/d.n;
    s+=d.n===1?tron(cx,cy,r,j<d.k?T0:'#fff',VI,1.5):`<path d="M${R(cx)} ${R(cy)} L${R(cx+r*Math.cos(a1))} ${R(cy+r*Math.sin(a1))} A${R(r)} ${R(r)} 0 0 1 ${R(cx+r*Math.cos(a2))} ${R(cy+r*Math.sin(a2))}Z" fill="${j<d.k?T0:'#fff'}" stroke="${VI}" stroke-width="1.3"/>`}s+=tron(cx,cy,r,'none',VI,1.8)}
  else{const cw=Wf/d.c,ch=Hf/d.h;for(let j=0;j<d.n;j++){const rr=Math.floor(j/d.c),cc=j%d.c;s+=`<rect x="${R(x+cc*cw)}" y="${R(top+rr*ch)}" width="${R(cw)}" height="${R(ch)}" fill="${j<d.k?T0:'#fff'}" stroke="${VI}" stroke-width="1.2"/>`}
   s+=`<rect x="${R(x)}" y="${top}" width="${Wf}" height="${Hf}" fill="none" stroke="${VI}" stroke-width="2"/>`}
  const cx=x+Wf/2,yl=top+Hf+40;if(nh==='?')s+=hoi(cx,yl-8,22,26);else if(nh!=='0'){const t=d.k+'/'+d.n,w=doRong(t,18);s+=veDong(cx-w/2,yl,t,{f:18}).s}
  if(ds.length>1)s+=tx(cx,yl+(nh==='0'?-14:34),String.fromCharCode(97+i)+')',{f:13});x+=Wf+gap});
 return sv(K,x-gap+24,top+Hf+(nh==='0'?(ds.length>1?36:14):(ds.length>1?82:62)),s)});

/* @img:s6_honso:<a>/<b>[:nguoc][:an]  |  @img:s6_honso:<q> <r>/<b>:nguoc[:an]
   — đổi phân số > 1 ra hỗn số: phép chia có dư (dư, thương) → a/b = q + r/b = q r/b, nhãn "phần nguyên", "phần phân số";
     nguoc: hỗn số → phân số q r/b = (q · b + r)/b = a/b, tô màu các số được lấy; an: các số kết quả là ô '?'. a, b ≤ 99 999. */
DK('s6_honso',(p,K)=>{const a=S(p).split(':'),o=tuyChon(a.slice(1)),t=String(a[0]||'').trim();let q,r,b;
 let m=/^(\d{1,5})[ _](\d{1,5})\/(\d{1,5})$/.exec(t);if(m){q=+m[1];r=+m[2];b=+m[3];if(!(b>0&&r<b&&r>0&&q>0))return ''}
 else{m=/^(\d{1,5})\/(\d{1,5})$/.exec(t);if(!m)return '';const A=+m[1];b=+m[2];if(!(b>0)||A<=b||A%b===0)return '';q=Math.floor(A/b);r=A%b}
 const A=q*b+r,an=!!o.an;let s='';
 if(o.nguoc){const f=26,y=58;const e1=`{[r:${q}]} {[g:${r}]}/{[b:${b}]}`,e2=`{[r:${q}] · [b:${b}] + [g:${r}]}/{[b:${b}]}`,e3=an?`?/${b}`:`${A}/${b}`;
  const r1=veDong(20,y,e1,{f});s+=r1.s;let x=r1.x+f*.4;s+=tx(x+f*.3,y,'=',{f});x+=f*1.1;const r2=veDong(x,y,e2,{f});s+=r2.s;x=r2.x+f*.4;s+=tx(x+f*.3,y,'=',{f});x+=f*1.1;const r3=veDong(x,y,e3,{f});s+=r3.s;
  return sv(K,r3.x+20,y+f*1.1,s)}
 const f=22,cw=13,y1=86,y2=y1+28,sa=String(A),sbb=String(b),xa=24+Math.max(sa.length*cw,30),xv=xa+8;
 s+=tx(xa,y1,sa,{f:18,a:'end'})+net(xv,y1-18,xv,y2+8,'#000',1.5)+net(xv,y1+7,xv+Math.max(sbb.length,String(q).length)*cw+12,y1+7,'#000',1.5)+tx(xv+7,y1,sbb,{f:18,a:'start'});
 const xr=xa-String(r).length*cw/2,xq=xv+7+String(q).length*cw/2;
 s+=an?hoi(xr,y2-6,18,20)+hoi(xq,y2-6,18,20):tx(xa,y2,String(r),{f:18,a:'end',c:LUC,b:1})+tx(xv+7,y2,String(q),{f:18,a:'start',c:DO,b:1});
 s+=mui(xr,y2+30,xr,y2+10,XAM,1.1)+tx(xr+4,y2+44,'dư',{f:12.5,a:'end',c:LUC})+mui(xq,y2+30,xq,y2+10,XAM,1.1)+tx(xq-4,y2+44,'thương',{f:12.5,a:'start',c:DO});
 let x=xv+Math.max(sbb.length,String(q).length)*cw+30;const yL=(y1+y2)/2-10+f*.32;s+=mui(x,yL-f*.32,x+40,yL-f*.32,DO,2.2);x+=56;
 const qs=an?'?':String(q),rs=an?'?':String(r);let rr=veDong(x,yL,`${A}/${b}`,{f});s+=rr.s;x=rr.x+f*.35;s+=tx(x,yL,'=',{f,a:'start'});x+=rong('=',f)+f*.35;
 const xqc=x+(an?f*.49:rong(qs,f)/2);rr=veDong(x,yL,an?'?':`[r:${q}]`,{f});s+=rr.s;x=rr.x+f*.35;s+=tx(x,yL,'+',{f,a:'start'});x+=rong('+',f)+f*.35;
 const p2=psVe(x,yL,an?'?':`[g:${r}]`,String(b),f,'#000');s+=p2.s;const xfc=p2.cx;x+=p2.w+f*.3;s+=tx(x,yL,'=',{f,a:'start'});x+=rong('=',f)+f*.35;
 rr=veDong(x,yL,an?`? ?/${b}`:`{[r:${q}]} {[g:${r}]}/${b}`,{f});s+=rr.s;x=rr.x;
 const yt=yL-f*1.5-8;s+=mui(xqc,yt-16,xqc,yL-f*.9,XAM,1.1)+tx(xqc+4,yt-20,'phần nguyên',{f:12.5,a:'end',c:DO})+mui(xfc,yt-16,xfc,yt+2,XAM,1.1)+tx(xfc-4,yt-20,'phần phân số',{f:12.5,a:'start',c:LUC});
 return sv(K,Math.max(x,xfc+70)+20,y2+52,s)});

/* @img:s6_lamtron:<số>:<hàng>[:an] — sơ đồ quy tắc làm tròn: hàng = trieu|tramnghin|chucnghin|nghin|tram|chuc|donvi|phanmuoi|phantram|phannghin;
   đánh dấu chữ số hàng làm tròn (đỏ), đường cắt đứt, so sánh chữ số ngay sau với 5 ("giữ nguyên"/"tăng 1 đơn vị"), phần bị bỏ/thay bởi 0, kết quả
   (an: kết quả là ô '?'). Số âm: làm tròn số đối rồi đặt dấu "−". ≤ 15 chữ số. */
DK('s6_lamtron',(p,K)=>{const a=S(p).split(':');let t=String(a[0]||'').trim().replace(/\s/g,'');const am=/^[-−]/.test(t);t=t.replace(/^[-−+]/,'');if(/^\d+\.\d+$/.test(t))t=t.replace('.',',');
 const m=/^(\d{1,12})(?:,(\d{1,6}))?$/.exec(t);if(!m)return '';const ip=m[1].replace(/^0+(?=\d)/,''),dp=m[2]||'',D=ip+dp;if(D.length>15)return '';
 const HG={trieu:6,tramnghin:5,chucnghin:4,nghin:3,tram:2,chuc:1,donvi:0,phanmuoi:-1,phantram:-2,phannghin:-3},TEN={trieu:'triệu',tramnghin:'trăm nghìn',chucnghin:'chục nghìn',nghin:'nghìn',tram:'trăm',chuc:'chục',donvi:'đơn vị',phanmuoi:'phần mười',phantram:'phần trăm',phannghin:'phần nghìn'};
 const hk=String(a[1]||'').trim().toLowerCase();if(!(hk in HG))return '';const e=HG[hk],pos=ip.length-1-e;if(pos<0||pos>=D.length-1)return '';
 const nx=+D[pos+1],len=nx>=5;let g=D.slice(0,pos+1);if(len){const ar=g.split('').map(Number);let i=ar.length-1;while(i>=0){if(ar[i]<9){ar[i]++;break}ar[i]=0;i--}if(i<0)ar.unshift(1);g=ar.join('')}
 let kq;if(e>=0)kq=nhom((g+'0'.repeat(e)).replace(/^0+(?=\d)/,''));else{const k=-e;kq=nhom(g.slice(0,g.length-k).replace(/^0+(?=\d)/,'')||'0')+','+g.slice(-k)}kq=(am?TR:'')+kq;
 const f=32,ch=[];if(am)ch.push({c:TR});nhom(ip).split('').forEach(c=>ch.push({c,d:c!==' '}));if(dp){ch.push({c:','});dp.split('').forEach(c=>ch.push({c,d:1}))}
 let x=40,k=-1;const yb=92;let s='',nen='';ch.forEach(c=>{c.x=x;c.w=rong(c.c,f,1);if(c.d)c.i=++k;x+=c.w});const xe=x;
 const cR=ch.find(c=>c.i===pos),cN=ch.find(c=>c.i===pos+1),last=ch[ch.length-1];const xcut=cR.x+cR.w+(cN.x-(cR.x+cR.w))/2;
 nen+=`<rect x="${R(cN.x-3)}" y="${yb-f*.82}" width="${R(xe-cN.x+6)}" height="${R(f*1.02)}" rx="4" fill="#eceff1"/>`;
 ch.forEach(c=>{s+=tx(c.x,yb,c.c,{f,a:'start',b:1,c:c===cR?DO:(c.i>pos?'#78909c':'#000')})});
 s+=net(xcut,yb-f-8,xcut,yb+12,DO,1.8,'5 4');
 const xr=cR.x+cR.w/2,xn=cN.x+cN.w/2;const th='Hàng làm tròn ('+TEN[hk]+')';s+=tx(Math.max(xr,rong(th,13)/2+8),24,th,{f:13,c:DO})+mui(xr,30,xr,yb-f*.78,DO,1.3);
 s+=mui(xn,yb+40,xn,yb+8,XANH2,1.3)+tx(xn+4,yb+56,`${nx} ${nx>5?'>':nx<5?'<':'='} 5`,{f:14,b:1,c:XANH2});
 const lb=len?'Tăng 1 đơn vị':'Giữ nguyên';s+=`<path d="M${R(xr)} ${yb+8} V${yb+64} H${R(Math.min(24,xr-20))}" fill="none" stroke="${DO}" stroke-width="1.3"/>`+tx(Math.min(24,xr-20),yb+80,lb,{f:13.5,a:'start',b:1,c:DO});
 const note=e<0?'Bỏ đi các chữ số sau hàng làm tròn.':e===0&&dp?'Bỏ đi phần thập phân.':(dp?'Thay các chữ số phần nguyên sau hàng làm tròn bởi chữ số 0, bỏ phần thập phân.':'Thay các chữ số sau hàng làm tròn bởi chữ số 0.');
 const nl=catDong(note,12.5,190),xn2=xe+40;s+=mui(xn2-6,yb-f*.3,xe+6,yb-f*.3,XAM,1.2);nl.forEach((l,i)=>{s+=tx(xn2,yb-f*.3+4+(i-(nl.length-1)/2)*16,l,{f:12.5,a:'start',c:XAM})});
 const yk=yb+112;s+=tx(24,yk,'Kết quả: ',{f:15,a:'start'});s+=an_(a)?hoi(24+rong('Kết quả: ',15)+30,yk-5,56,22):tx(24+rong('Kết quả: ',15),yk,kq,{f:16,a:'start',b:1,c:DO});
 return sv(K,Math.max(xn2+200,24+rong('Kết quả: '+kq,16)+30),yk+14,nen+s)});
function an_(a){return a.slice(2).some(x=>String(x).trim()==='an')}
})();
;
/* ============================================================
   dg_b1.js — BỘ VẼ HÌNH PHẲNG SGK TOÁN 6 (chương IV–V: hình phẳng trong thực tiễn, tính đối xứng)
   Học DẠNG hình của SGK, tự vẽ lại bằng SVG sơ đồ (không chép ảnh, nhân vật, câu chữ của sách).
   Nạp SAU hinhanh.js. Mỗi bộ vẽ đăng kí qua window.TLGV_DANGKY('<tên>', (p,K)=>'<svg…>');
   p là mảng các đoạn tham số sau "@img:<tên>:" (đã tách theo ':').
   QUY CHUẨN: tên điểm in nghiêng (Times); số kiểu Việt Nam (dấu phẩy thập phân — trong tham số
   nên viết số thập phân bằng dấu chấm: 2.5 → hiện "2,5"); mọi chữ đều qua ESC.
   Màu (tham số to=… / @màu): do, xanh, vang, luc, cam, hong, tim, xam, nau, lam hoặc mã #rgb/#rrggbb.
   ============================================================ */
(function(){
'use strict';
if(typeof window==='undefined'||typeof window.TLGV_DANGKY!=='function')return;
const DK=window.TLGV_DANGKY;
/* ---------- tiện ích dùng chung ---------- */
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const f=x=>String(Math.round(x*10)/10);
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));
const SVG=(K,w,h,b)=>K.svg(Math.ceil(w),Math.ceil(h),b);
const num=s=>{s=String(s==null?'':s).trim().replace(/−/g,'-').replace(/\s/g,'');if(/^-?\d+,\d+$/.test(s))s=s.replace(',','.');if(!/^-?\d+(\.\d+)?$/.test(s))return NaN;return +s};
const soDau=s=>{const m=/^\s*(\d+(?:[.,]\d+)?)/.exec(String(s||''));return m?num(m[1]):NaN};
const XANH='#1e88e5',XANHD='#1565c0',DO='#e53935',CAM='#fb8c00',LUC='#43a047',HONG='#ec407a',VANG='#fff59d';
const MAU={do:'#ef9a9a',xanh:'#90caf9',vang:'#fff176',luc:'#a5d6a7',cam:'#ffcc80',hong:'#f8bbd0',tim:'#ce93d8',xam:'#cfd8dc',nau:'#bcaaa4',lam:'#80deea'};
const MAUD={do:'#e53935',xanh:'#1e88e5',vang:'#fdd835',luc:'#43a047',cam:'#fb8c00',hong:'#ec407a',tim:'#8e24aa',xam:'#78909c',nau:'#8d6e63',lam:'#00acc1'};
const mau=(t,d,dam)=>{t=String(t==null?'':t).trim().toLowerCase();if((dam?MAUD:MAU)[t])return (dam?MAUD:MAU)[t];if(/^#[0-9a-f]{3}([0-9a-f]{3})?$/.test(t))return t;return d};
/* bề rộng chữ ước lượng (Arial) */
const TW=(s,c=13)=>{let w=0;for(const ch of String(s))w+=/\s/.test(ch)?.28:/[MWmw]/.test(ch)?.85:/[A-ZĐÔÂ]/.test(ch)?.68:/[ilj.,:;'!|()]/.test(ch)?.28:/[−+=<>×·]/.test(ch)?.6:.56;return w*c};
const TX=(x,y,s,o={})=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||13}" fill="${o.m||'#000'}"${o.b?' font-weight="bold"':''}${o.r?` transform="rotate(${f(o.r)} ${f(x)} ${f(y)})"`:''}>${E(s)}</text>`;
/* tên điểm, tên đường: in nghiêng kiểu Times */
const NM=(x,y,s,a='middle',m='#000',c=15)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" font-size="${c}" fill="${m}" font-family="Times New Roman, serif" font-style="italic">${E(s)}</text>`;
const L=(x1,y1,x2,y2,m='#000',w=1.6,d)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${m}" stroke-width="${w}"${d?` stroke-dasharray="${d===true?'5 4':d}"`:''}/>`;
const LP=(P,Q,m,w,d)=>L(P[0],P[1],Q[0],Q[1],m,w,d);
const MUI=(x1,y1,x2,y2,m='#000',w=1.3,d,h=7)=>{const a=Math.atan2(y2-y1,x2-x1);return L(x1,y1,x2-Math.cos(a)*h*.6,y2-Math.sin(a)*h*.6,m,w,d)+`<polygon points="${f(x2)},${f(y2)} ${f(x2-h*Math.cos(a-.4))},${f(y2-h*Math.sin(a-.4))} ${f(x2-h*Math.cos(a+.4))},${f(y2-h*Math.sin(a+.4))}" fill="${m}"/>`};
const POLY=(P,fill='none',st='#000',w=1.8,ex='')=>`<polygon points="${P.map(q=>f(q[0])+','+f(q[1])).join(' ')}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"${ex?' '+ex:''}/>`;
const PL=(P,st='#000',w=1.8,d)=>`<polyline points="${P.map(q=>f(q[0])+','+f(q[1])).join(' ')}" fill="none" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"${d?` stroke-dasharray="${d===true?'5 4':d}"`:''}/>`;
const DOT=(x,y,m='#000',r=2.6)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${m}"/>`;
const HOI=(cx,cy,w=22,h=20)=>`<rect x="${f(cx-w/2)}" y="${f(cy-h/2)}" width="${f(w)}" height="${f(h)}" rx="3" fill="${VANG}" stroke="#f9a825" stroke-width="1.4"/>`+TX(cx,cy+5,'?',{c:14,b:1,m:'#e65100'});
const SO=i=>String.fromCharCode(0x2460+i);/* ① ② ③ … */
/* vectơ */
const cong=(a,b)=>[a[0]+b[0],a[1]+b[1]],tru=(a,b)=>[a[0]-b[0],a[1]-b[1]],nhan=(a,k)=>[a[0]*k,a[1]*k],dai=a=>Math.hypot(a[0],a[1]);
const donvi=a=>{const d=dai(a)||1;return [a[0]/d,a[1]/d]};
const giua=(a,b,t=.5)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const trongTam=P=>[P.reduce((s,q)=>s+q[0],0)/P.length,P.reduce((s,q)=>s+q[1],0)/P.length];
const giao=(P1,P2,P3,P4)=>{const d=(P1[0]-P2[0])*(P3[1]-P4[1])-(P1[1]-P2[1])*(P3[0]-P4[0]);if(Math.abs(d)<1e-9)return null;const a=P1[0]*P2[1]-P1[1]*P2[0],b=P3[0]*P4[1]-P3[1]*P4[0];return [(a*(P3[0]-P4[0])-(P1[0]-P2[0])*b)/d,(a*(P3[1]-P4[1])-(P1[1]-P2[1])*b)/d]};
/* chân đường vuông góc từ P xuống đường thẳng AB; trả [điểm, tham số t] */
const chan=(P,A,B)=>{const u=tru(B,A),t=((P[0]-A[0])*u[0]+(P[1]-A[1])*u[1])/(u[0]*u[0]+u[1]*u[1]);return [cong(A,nhan(u,t)),t]};
const bbox=P=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P.forEach(q=>{x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])});return [x0,y0,x1,y1]};
/* kí hiệu góc vuông tại V */
const gocVuong=(V,P1,P2,s=10,m='#000')=>{const u=donvi(tru(P1,V)),v=donvi(tru(P2,V));const a=cong(V,nhan(u,s)),b=cong(a,nhan(v,s)),c=cong(V,nhan(v,s));return `<path d="M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])} L${f(c[0])} ${f(c[1])}" fill="none" stroke="${m}" stroke-width="1.2"/>`};
/* cung đánh dấu góc tại V (góc nhỏ hơn 180°) */
const cungGoc=(V,P1,P2,r=16,m='#000',w=1.3,k=1)=>{const a1=Math.atan2(P1[1]-V[1],P1[0]-V[0]),a2=Math.atan2(P2[1]-V[1],P2[0]-V[0]);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<=-Math.PI)d+=2*Math.PI;const sw=d>0?1:0;let s='';
 for(let i=0;i<k;i++){const rr=r+i*4,A=[V[0]+rr*Math.cos(a1),V[1]+rr*Math.sin(a1)],B=[V[0]+rr*Math.cos(a2),V[1]+rr*Math.sin(a2)];s+=`<path d="M${f(A[0])} ${f(A[1])} A${f(rr)} ${f(rr)} 0 0 ${sw} ${f(B[0])} ${f(B[1])}" fill="none" stroke="${m}" stroke-width="${w}"/>`}return s};
const phanGiac=(V,P1,P2)=>donvi(cong(donvi(tru(P1,V)),donvi(tru(P2,V))));
const laVuong=(V,P1,P2)=>{const u=donvi(tru(P1,V)),v=donvi(tru(P2,V));return Math.abs(u[0]*v[0]+u[1]*v[1])<.02};
/* vạch đánh dấu cạnh bằng nhau */
const vach=(P,Q,n=1,m='#000')=>{if(n<1)return '';const M=giua(P,Q),u=donvi(tru(Q,P)),v=[-u[1],u[0]];let s='';for(let i=0;i<n;i++){const c=cong(M,nhan(u,(i-(n-1)/2)*4));s+=LP(cong(c,nhan(v,5)),cong(c,nhan(v,-5)),m,1.3)}return s};
/* tên đỉnh đặt phía ngoài, theo hướng từ tâm C ra đỉnh P */
const tenDinh=(P,C,t,d=12,m)=>{const u=donvi(tru(P,C)),x=P[0]+u[0]*d,y=P[1]+u[1]*d+5+(u[1]>.3?2:0);return NM(x,y,t,u[0]>.38?'start':u[0]<-.38?'end':'middle',m)};
/* nhãn số đo/chữ: số thập phân dấu phẩy, '-' đầu thành '−' */
const vnN=s=>String(s==null?'':s).trim().slice(0,18).replace(/(\d)\.(\d)/g,'$1,$2').replace(/^-(?=\d)/,'−');
/* nhãn cạnh: đặt ở trung điểm, lệch ra ngoài hình (xa tâm C); chữ cái đơn in nghiêng */
const nhanCanh=(P,Q,C,t,d=13,m='#000')=>{if(!t)return '';const M=giua(P,Q),u=donvi(tru(Q,P));let v=[-u[1],u[0]];if((M[0]-C[0])*v[0]+(M[1]-C[1])*v[1]<0)v=nhan(v,-1);
 const x=M[0]+v[0]*d,y=M[1]+v[1]*d+(v[1]>.3?6:v[1]<-.3?0:4.5),a=v[0]>.4?'start':v[0]<-.4?'end':'middle';
 if(t==='?')return HOI(x+(a==='start'?11:a==='end'?-11:0),y-5);return /^[a-z][′']?$/.test(t)?NM(x,y,t,a,m,16):TX(x,y,t,{a,c:13,m})};
/* tùy chọn khoa=giatri hoặc cờ */
const tc=arr=>{const o={};arr.forEach(x=>{x=String(x).trim();if(!x)return;const i=x.indexOf('=');if(i>0)o[x.slice(0,i).trim().toLowerCase()]=x.slice(i+1).trim();else o[x.toLowerCase()]=true});return o};
/* tách tên đỉnh: "ABCD" hoặc "A,B,C,D" (cho phép A', A1) */
const tenDS=(s,n)=>{s=String(s==null?'':s).trim();if(!s)return null;const a=s.includes(',')?s.split(',').map(x=>x.trim()):(s.match(/[A-Za-z][′'’]?\d?/g)||[]);if(a.length!==n||a.some(x=>!/^[A-Za-z][′'’]?\d?$/.test(x)))return null;return a};
/* mũi tên cong (gập giấy, chiều quay) */
const CUNG=(x1,y1,x2,y2,b,m='#d81b60',w=1.6)=>{const M=[(x1+x2)/2,(y1+y2)/2],u=donvi([x2-x1,y2-y1]),C=[M[0]-u[1]*b,M[1]+u[0]*b],a=Math.atan2(y2-C[1],x2-C[0]),h=7;
 return `<path d="M${f(x1)} ${f(y1)} Q${f(C[0])} ${f(C[1])} ${f(x2-Math.cos(a)*3)} ${f(y2-Math.sin(a)*3)}" fill="none" stroke="${m}" stroke-width="${w}"/><polygon points="${f(x2)},${f(y2)} ${f(x2-h*Math.cos(a-.42))},${f(y2-h*Math.sin(a-.42))} ${f(x2-h*Math.cos(a+.42))},${f(y2-h*Math.sin(a+.42))}" fill="${m}"/>`};
/* cái kéo nhỏ tại (x,y), mũi kéo hướng theo góc g (độ) */
const KEO=(x,y,g=0)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})"><line x1="-6" y1="-3.5" x2="11" y2="1.2" stroke="#546e7a" stroke-width="1.8"/><line x1="-6" y1="3.5" x2="11" y2="-1.2" stroke="#546e7a" stroke-width="1.8"/><circle cx="-9.5" cy="-4.5" r="3.6" fill="#fff" stroke="#00897b" stroke-width="1.6"/><circle cx="-9.5" cy="4.5" r="3.6" fill="#fff" stroke="#00897b" stroke-width="1.6"/></g>`;
/* ê ke cách điệu (màu cam, có lỗ tam giác bên trong) — tam giác ba đỉnh P */
const EKE=P=>{const C=trongTam(P),Q=P.map(q=>giua(C,q,.45));const d=a=>'M'+a.map(q=>f(q[0])+' '+f(q[1])).join(' L')+' Z';return `<path d="${d(P)} ${d(Q)}" fill="#fb8c00" fill-opacity=".82" fill-rule="evenodd" stroke="#e65100" stroke-width="1"/>`};
/* thước thẳng có vạch cm dưới đoạn từ x0 tới x1 (u px mỗi cm) */
const THUOC=(x0,y,n,u)=>{let s=`<rect x="${f(x0-8)}" y="${f(y)}" width="${f(n*u+16)}" height="16" fill="#fff8e1" stroke="#a1887f" stroke-width="1"/>`;for(let i=0;i<=n*2;i++){const x=x0+i*u/2;s+=L(x,y,x,y+(i%2?4:7),'#6d4c41',.9)}if(u>=16)for(let i=0;i<=n;i++)s+=TX(x0+i*u,y+14,String(i),{c:7,m:'#6d4c41'});return s};
/* lưới ô vuông */
const LUOI=(x0,y0,nc,nr,c,m='#80cbc4')=>{let s='';for(let i=0;i<=nc;i++)s+=L(x0+i*c,y0,x0+i*c,y0+nr*c,m,.8);for(let j=0;j<=nr;j++)s+=L(x0,y0+j*c,x0+nc*c,y0+j*c,m,.8);return s};
const NHOM=(x,y,s)=>`<g transform="translate(${f(x)} ${f(y)})">${s}</g>`;

/* ============================================================
   @img:s6_yeuto:<vuong|hcn|thoi|hbh|thangcan|tgdeu|lucgiac>:<yếu tố,…>
   — Chú thích yếu tố của hình bằng nhãn xanh + mũi tên (kiểu H4.3a, 4.8a, 4.10a, 4.12a, 4.13a).
     Yếu tố: dinh, canh, goc, cheo, canhdoi, canhke, gocdoi (tứ giác), daylon, daynho, canhben, haicanhben,
     gockelon, gockenho, haigockelon, haigockenho (thang cân), cheochinh, cheophu (lục giác), tam (điểm O), tatca.
     Một nhãn trỏ tới tối đa 2 đối tượng (cặp: mũi tên nét đứt). Viết <yếu tố>=? để thay nhãn bằng ô '?',
     hoặc <yếu tố>=<chữ> để đổi nhãn (≤ 22 kí tự). Góc vuông vẽ kí hiệu vuông, góc khác vẽ cung.
   ============================================================ */
const YT={
 vuong:{P:[[0,0],[150,0],[150,150],[0,150]],dinh:0,canh:[3,0],goc:3,cheo:[0,2],canhdoi:[[0,1,.86],[2,3,.14]],canhke:[[3,0],[2,3]],gocdoi:[1,3]},
 hcn:{P:[[0,0],[230,0],[230,125],[0,125]],dinh:0,canh:[0,1],goc:3,cheo:[0,2],canhdoi:[[0,1,.88],[2,3,.12]],canhke:[[1,2],[2,3]],gocdoi:[1,3]},
 thoi:{P:[[130,0],[260,72],[130,144],[0,72]],dinh:0,canh:[3,0],goc:1,cheo:[3,1],canhdoi:[[0,1],[2,3]],canhke:[[3,0],[0,1]],gocdoi:[1,3]},
 hbh:{P:[[62,0],[272,0],[210,120],[0,120]],dinh:1,canh:[0,1],goc:3,cheo:[0,2],canhdoi:[[1,2],[3,0]],canhke:[[3,0],[0,1]],gocdoi:[3,1]},
 thangcan:{P:[[62,0],[192,0],[254,112],[0,112]],dinh:0,canh:[1,2],goc:3,cheo:[0,2],daynho:[0,1],daylon:[2,3],canhben:[1,2],haicanhben:[[3,0],[1,2]],gockenho:0,gockelon:2,haigockelon:[2,3],haigockenho:[0,1]},
 tgdeu:{P:[[95,0],[190,165],[0,165]],dinh:0,canh:[2,0],goc:2},
 lucgiac:{P:[[48,0],[144,0],[192,83],[144,166],[48,166],[0,83]],dinh:0,canh:[1,2],goc:4,cheochinh:[0,3],cheophu:[0,2]}};
const YT_NHAN={dinh:'Đỉnh',canh:'Cạnh',goc:'Góc',cheo:'Đường chéo',canhdoi:'Hai cạnh đối',canhke:'Hai cạnh kề',gocdoi:'Hai góc đối',daylon:'Đáy lớn',daynho:'Đáy nhỏ',canhben:'Cạnh bên',haicanhben:'Hai cạnh bên',gockelon:'Góc kề đáy lớn',gockenho:'Góc kề đáy nhỏ',haigockelon:'Hai góc kề đáy lớn',haigockenho:'Hai góc kề đáy nhỏ',cheochinh:'Đường chéo chính',cheophu:'Đường chéo phụ'};
DK('s6_yeuto',(p,K)=>{const loai=String(p[0]||'').trim().toLowerCase(),D=YT[loai];if(!D)return '';
 const MX=140,MY=64,P=D.P.map(q=>[q[0]+MX,q[1]+MY]),n=P.length,C=trongTam(P),[x0,y0,x1,y1]=bbox(P);
 let ds=String(p.slice(1).join(':')||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,10);
 if(!ds.length||ds.some(x=>x.toLowerCase()==='tatca'))ds=Object.keys(YT_NHAN).filter(k=>D[k]!=null&&!/^hai(canhben|gocke)/.test(k)&&!(loai==='thangcan'&&/^(canh|goc)$/.test(k))).concat(ds.filter(x=>/^tam$/i.test(x)));
 let coTam=false;const yt=[],da=new Set();
 ds.forEach(t=>{const i=t.indexOf('=');const k=(i>0?t.slice(0,i):t).trim().toLowerCase();if(k==='tam'){coTam=true;return}if(D[k]==null||YT_NHAN[k]==null||da.has(k))return;da.add(k);
  const nh=i>0?t.slice(i+1).trim().slice(0,22):YT_NHAN[k];yt.push({k,nh:nh||YT_NHAN[k]})});
 if(!yt.length&&!coTam)return '';
 let ve='',dau='';const dichC=[],cheoVe=new Set();
 const diemCanh=(s,t=.5)=>giua(P[s[0]],P[s[1]],t);
 const goc=(i,k2)=>{const V=P[i],A=P[(i+n-1)%n],B=P[(i+1)%n],b=phanGiac(V,A,B);if(laVuong(V,A,B)){dau+=gocVuong(V,A,B,11,'#000');return cong(V,nhan(b,11*1.41))}dau+=cungGoc(V,A,B,17,XANHD,1.4,k2||1);return cong(V,nhan(b,17))};
 yt.forEach(e=>{const k=e.k,v=D[k];let T=[];
  if(k==='dinh'){const u=donvi(tru(P[v],C));T=[cong(P[v],nhan(u,3))]}
  else if(/^(canh|daylon|daynho|canhben)$/.test(k))T=[diemCanh(v,.5)];
  else if(k==='canhke'){const c=v[0].filter(x=>v[1].includes(x))[0];T=v.map(sd=>{const o2=sd[0]===c?sd[1]:sd[0];return giua(P[c],P[o2],.32)})}
  else if(k==='canhdoi'||k==='haicanhben')T=[diemCanh(v[0],v[0][2]!=null?v[0][2]:.62),diemCanh(v[1],v[1][2]!=null?v[1][2]:k==='canhdoi'?.62:.4)];
  else if(k==='goc'||k==='gockenho'||k==='gockelon')T=[goc(v)];
  else if(k==='gocdoi'||k==='haigockelon'||k==='haigockenho')T=[goc(v[0],2),goc(v[1],2)];
  else if(k==='cheo'||k==='cheophu'){cheoVe.add(v[0]+'-'+v[1]);T=[giua(P[v[0]],P[v[1]],.62)]}
  else if(k==='cheochinh'){[[0,3],[1,4],[2,5]].forEach(d=>cheoVe.add(d[0]+'-'+d[1]+'d'));T=[giua(P[0],P[3],.3)]}
  e.T=T;dichC.push(T)});
 /* vẽ đường chéo trước (dưới nhãn) */
 cheoVe.forEach(c=>{const d=/d$/.test(c),[a,b]=c.replace(/d$/,'').split('-').map(Number);ve+=LP(P[a],P[b],'#000',d?1.3:1.6,d?'5 4':null)});
 if(coTam){ve+=DOT(C[0],C[1],'#000',2.6)+NM(C[0]+5,C[1]-6,'O','start')}
 /* đặt nhãn: thử nhiều vị trí quanh hình, chọn chỗ mũi tên ngắn, ít cắt qua hình và không chồng nhãn khác */
 const trongDG=(q)=>{let c=false;for(let i=0,j=n-1;i<n;j=i++){const a=P[i],b=P[j];if(((a[1]>q[1])!==(b[1]>q[1]))&&(q[0]<(b[0]-a[0])*(q[1]-a[1])/(b[1]-a[1])+a[0]))c=!c}return c};
 const kcCanh=q=>{let d=1e9;for(let i=0;i<n;i++){const A=P[i],B=P[(i+1)%n],[H,t]=chan(q,A,B),Z=t<0?A:t>1?B:H;d=Math.min(d,dai(tru(q,Z)))}return d};
 const catNhau=(a,b,c,d)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
 const hop=[],muiDS=[];let s='',mx0=x0,my0=y0,mx1=x1,my1=y1;
 yt.forEach(e=>{const T=e.T;if(!T.length)return;const w=e.nh==='?'?24:TW(e.nh,13)+2,h=17;let best=null,bd=1e9;
  for(let yy=y0-46;yy<=y1+46;yy+=8)for(let xx=x0-w-60;xx<=x1+60;xx+=8){const bx=[xx,yy,xx+w,yy+h];
   const mau9=[[bx[0],bx[1]],[bx[2],bx[1]],[bx[0],bx[3]],[bx[2],bx[3]],[(bx[0]+bx[2])/2,(bx[1]+bx[3])/2],[(bx[0]+bx[2])/2,bx[1]],[(bx[0]+bx[2])/2,bx[3]]];
   if(mau9.some(q=>trongDG(q)||kcCanh(q)<9))continue;
   if(hop.some(o2=>bx[0]<o2[2]+6&&bx[2]>o2[0]-6&&bx[1]<o2[3]+4&&bx[3]>o2[1]-4))continue;
   if(coTam&&C[0]>bx[0]-8&&C[0]<bx[2]+20&&C[1]>bx[1]-8&&C[1]<bx[3]+8)continue;
   let sc=0;const seg=[];
   T.forEach(t=>{const sx=kep(t[0],bx[0],bx[2]),sy=kep(t[1],bx[1],bx[3]),L2=Math.hypot(t[0]-sx,t[1]-sy);sc+=L2+(L2<24?60:0);let tr=0;for(let k=1;k<10;k++){const q=giua([sx,sy],t,k/10);if(trongDG(q))tr++;if(k<8&&kcCanh(q)<4)sc+=30}sc+=tr*L2/10*2.5;seg.push([[sx,sy],t]);
    muiDS.forEach(m=>{if(catNhau([sx,sy],t,m[0],m[1]))sc+=70});hop.forEach(o2=>{for(let k=1;k<10;k++){const q=giua([sx,sy],t,k/10);if(q[0]>o2[0]-2&&q[0]<o2[2]+2&&q[1]>o2[1]-2&&q[1]<o2[3]+2){sc+=80;break}}})});
   if(T.length===2&&seg.length===2&&catNhau(seg[0][0],seg[0][1],seg[1][0],seg[1][1]))sc+=50;
   if(sc<bd){bd=sc;best={bx,seg}}}
  if(!best)return;const bx=best.bx;hop.push(bx);mx0=Math.min(mx0,bx[0]);my0=Math.min(my0,bx[1]);mx1=Math.max(mx1,bx[2]);my1=Math.max(my1,bx[3]);
  s+=e.nh==='?'?HOI((bx[0]+bx[2])/2,(bx[1]+bx[3])/2,24,20):TX((bx[0]+bx[2])/2,bx[3]-4,e.nh,{c:13,m:XANH});
  best.seg.forEach(([S0,t])=>{const dx=t[0]-S0[0],dy=t[1]-S0[1],dd=Math.hypot(dx,dy)||1;muiDS.push([S0,t]);
   s+=MUI(S0[0]+dx/dd*2,S0[1]+dy/dd*2,t[0]-dx/dd*2,t[1]-dy/dd*2,XANH,1.2,T.length>1?'4 3':null,7)})});
 const hinh=POLY(P,'none','#000',1.9);
 return SVG(K,mx1-mx0+28,my1-my0+28,NHOM(14-mx0,14-my0,hinh+ve+dau+s))});

/* ============================================================
   @img:s6_tugiac:<vuong|hcn|thoi|hbh|thangcan|thang|thangvuong>:<ABCD>[:xep=<bl|br|tr|tl>][:kim]
                  [:cheo=1|2][:giao=<O>][:cao=<nhãn>][:canh=<nhãn,…>][:to=<màu>][:kyhieu]
   — Tứ giác đặc biệt có tên đỉnh. Tên đỉnh đặt lần lượt từ góc 'xep' (mặc định bl = dưới trái;
     hình thoi: l = trái, b = dưới, r = phải, t = trên) ngược chiều kim đồng hồ (kim: cùng chiều kim
     đồng hồ — như H4.3b, 4.8b, 4.12b). canh = nhãn các cạnh theo thứ tự tên (AB, BC, CD, DA), để trống
     để bỏ qua, '?' là ô trống; nhãn số (VD 12 m, 2.5 cm) được dùng để vẽ đúng tỉ lệ (hcn, hbh, thang).
     cheo=1 vẽ đường chéo thứ nhất (đỉnh 1–3), cheo=2 vẽ cả hai; giao=O ghi tên giao điểm hai đường chéo.
     cao=h (hoặc số đo) vẽ đường cao nét đứt có kí hiệu vuông góc. kyhieu = kí hiệu góc vuông, cạnh bằng nhau.
   ============================================================ */
DK('s6_tugiac',(p,K)=>{const loai=String(p[0]||'').trim().toLowerCase();
 if(!/^(vuong|hcn|thoi|hbh|thangcan|thang|thangvuong)$/.test(loai))return '';
 const o=tc(p.slice(2)),ten=tenDS(p[1]||'ABCD',4)||['A','B','C','D'];
 const XEP=loai==='thoi'?{l:0,b:1,r:2,t:3,bl:0,br:1,tr:2,tl:3}:{bl:0,br:1,tr:2,tl:3};
 const st=XEP[String(o.xep||'').toLowerCase()]||0,chieu=o.kim?-1:1,vt=i=>((st+chieu*i)%4+4)%4;/* vị trí của tên thứ i */
 const canh=(o.canh&&o.canh!==true?String(o.canh).split(','):[]).slice(0,4).map(vnN);
 /* số đo theo vị trí cạnh: đáy dưới (0-1), trên (2-3), phải (1-2), trái (3-0) */
 const SD={};canh.forEach((t,i)=>{const a=vt(i),b=vt((i+1)%4),k=[a,b].sort().join('');SD[k]=soDau(t)});
 const nb=SD['01'],nt=SD['23'],nr=SD['12'],nl=SD['03'],ncao=o.cao&&o.cao!==true?soDau(o.cao):NaN,ok=x=>isFinite(x)&&x>0;
 let V;/* vị trí theo thứ tự [BL,BR,TR,TL] (thoi: [L,B,R,T]), y hướng xuống */
 if(loai==='vuong'){const a=4;V=[[0,a],[a,a],[a,0],[0,0]]}
 else if(loai==='hcn'){let w=ok(nb)?nb:ok(nt)?nt:NaN,h=ok(nl)?nl:ok(nr)?nr:NaN;if(!ok(w)&&!ok(h)){w=6;h=3.6}else if(!ok(w))w=h*1.6;else if(!ok(h))h=w*.6;h=kep(h,w*.25,w*1.6);V=[[0,h],[w,h],[w,0],[0,0]]}
 else if(loai==='thoi'){const d1=6,d2=3.6;V=[[0,d2/2],[d1/2,d2],[d1,d2/2],[d1/2,0]]}
 else if(loai==='hbh'){let a=ok(nb)?nb:ok(nt)?nt:NaN,b=ok(nl)?nl:ok(nr)?nr:NaN,h=ncao,off;if(!ok(a))a=ok(b)?b*1.5:ok(h)?h*1.7:6;
  if(ok(b)&&ok(h)&&b>h)off=Math.sqrt(b*b-h*h);else if(ok(b)){off=b*.5;h=b*.866}else if(ok(h))off=a*.3;else{h=a*.53;off=a*.3}
  h=kep(h,a*.25,a*1.3);off=kep(off,0,a*.8);V=[[0,h],[a,h],[a+off,0],[off,0]]}
 else{let big=ok(nb)?nb:7,sm=ok(nt)?nt:big*.57;if(sm>=big*.95)sm=big*.57;let h=ncao;const ben=loai==='thangcan'?(ok(nr)?nr:nl):NaN;
  if(!ok(h))h=ok(ben)&&ben>(big-sm)/2?Math.sqrt(ben*ben-((big-sm)/2)**2):big*.42;h=kep(h,big*.2,big*1.1);
  const off=loai==='thangcan'?(big-sm)/2:loai==='thangvuong'?0:(big-sm)*.28;V=[[0,h],[big,h],[off+sm,0],[off,0]]}
 const [ux0,uy0,ux1,uy1]=bbox(V),sc=Math.min(260/(ux1-ux0),165/(uy1-uy0)),PAD=44,PX=Math.max(PAD,26+Math.max(0,...canh.map(t=>TW(t,13)),o.cao&&o.cao!==true?TW(vnN(o.cao),13):0));
 V=V.map(q=>[(q[0]-ux0)*sc+PX,(q[1]-uy0)*sc+PAD-4]);
 const Q=[0,1,2,3].map(i=>V[vt(i)]),C=trongTam(V);let nen='',s='',nh='';
 const to=mau(o.to,null);nen+=POLY(V,to||'none','#000',1.9,to?'fill-opacity=".75"':'');
 /* đường cao */
 if(o.cao){const lab=vnN(o.cao===true?'h':o.cao);let tu=3,canhDay=[0,1];if(loai==='thangvuong')tu=2;
  if(loai==='thoi'){tu=3;const c1=chan(V[3],V[0],V[1]),c2=chan(V[3],V[1],V[2]);canhDay=c1[1]>.05&&c1[1]<.95?[0,1]:[1,2];if(!(c2[1]>.05&&c2[1]<.95)&&!(c1[1]>.05&&c1[1]<.95))canhDay=[0,1]}
  if(loai==='vuong'||loai==='hcn'){s+=nhanCanh(V[0],V[3],C,lab,13)}
  else{const T=V[tu],[H,t]=chan(T,V[canhDay[0]],V[canhDay[1]]);
   if(t<0||t>1){const E2=t<0?V[canhDay[0]]:V[canhDay[1]];s+=LP(E2,H,'#000',1.2,'4 3')}
   s+=LP(T,H,'#000',1.4,'5 4')+gocVuong(H,T,dai(tru(V[canhDay[1]],H))>2?V[canhDay[1]]:V[canhDay[0]],9);
   const M=giua(T,H);const side=(C[0]>=M[0]?1:-1);let nv=donvi([-(H[1]-T[1]),H[0]-T[0]]);if(nv[0]*side<0)nv=nhan(nv,-1);const lx=M[0]+nv[0]*7,ly=M[1]+nv[1]*7;
   s+=/^[a-z][′']?$/.test(lab)?NM(lx,ly+5,lab,side>0?'start':'end','#000',16):TX(lx,ly+5,lab,{a:side>0?'start':'end'})}}
 /* đường chéo, giao điểm */
 let nc=o.cheo==='1'?1:o.cheo==='2'||o.cheo===true?2:0;if(o.giao&&nc<2)nc=2;
 if(nc>=1)s+=LP(Q[0],Q[2],'#000',1.4);if(nc>=2)s+=LP(Q[1],Q[3],'#000',1.4);
 if(o.giao){const I=giao(Q[0],Q[2],Q[1],Q[3]),g=tenDS(o.giao===true?'O':o.giao,1);if(I){s+=DOT(I[0],I[1],'#000',2.4);if(g){const gs=Q.map(q=>Math.atan2(q[1]-I[1],q[0]-I[0])).sort((x,y)=>x-y);let bg=-1,ga=0;gs.forEach((x,i)=>{const y=i<3?gs[i+1]:gs[0]+2*Math.PI;if(y-x>bg){bg=y-x;ga=(x+y)/2}});nh+=NM(I[0]+Math.cos(ga)*14,I[1]+Math.sin(ga)*14+5,g[0],'middle')}}}
 /* kí hiệu */
 const vuongTai=[];if(loai==='thangvuong')vuongTai.push(0,3);if(o.kyhieu&&(loai==='vuong'||loai==='hcn'))vuongTai.push(0,1,2,3);
 vuongTai.forEach(i=>{s+=gocVuong(V[i],V[(i+3)%4],V[(i+1)%4],10)});
 if(o.kyhieu){const VC={vuong:[1,1,1,1],thoi:[1,1,1,1],hcn:[1,2,1,2],hbh:[1,2,1,2],thangcan:[0,1,0,1]}[loai]||[0,0,0,0];
  [0,1,2,3].forEach(i=>{s+=vach(V[i],V[(i+1)%4],VC[i])})}
 /* nhãn cạnh, tên đỉnh */
 canh.forEach((t,i)=>{s+=nhanCanh(Q[i],Q[(i+1)%4],C,t,13)});
 Q.forEach((q,i)=>{nh+=tenDinh(q,C,ten[i],11)});
 const [bx0,by0,bx1,by1]=bbox(V);
 return SVG(K,bx1+PX,by1+PAD-6,nen+s+nh)});

/* ============================================================
   @img:s6_dgdeu:<3|6>:<tên đỉnh>[:bd=<tl|tr|r|br|bl|l>][:tam][:cheo=chinh|tatca][:chia=<n>]
                 [:doan=<XY,…>][:do=<XY>@<nhãn>;…][:to=<màu>|xenke]
   — Tam giác đều (đỉnh 1 ở trên, 2 dưới trái, 3 dưới phải — như H4.2) hoặc lục giác đều đáy nằm ngang
     (tên đỉnh đặt theo chiều kim đồng hồ bắt đầu từ vị trí bd, mặc định tl = trên trái như H4.5; bd=l như H4.6).
     tam: tâm O. cheo=chinh: ba đường chéo chính nét đứt; cheo=tatca: mọi đường chéo (H4.6, bài 4.12).
     chia=n: tam giác đều chia n tầng (n ≤ 8, như bài 4.29); lục giác: chia=6 (hoặc 1) = 6 tam giác đều từ tâm (H4.4b),
     chia=2..4 = mỗi tam giác lại chia n tầng. doan: vẽ thêm đoạn nối hai điểm (đỉnh hoặc O);
     do: đoạn có nhãn số đo (VD do=OA@6 cm;BF@10.4 cm như bài 4.33). to=xenke: tô xen kẽ các tam giác nhỏ.
   ============================================================ */
DK('s6_dgdeu',(p,K)=>{const loai=String(p[0]||'').trim();if(loai!=='3'&&loai!=='6')return '';const n=+loai,o=tc(p.slice(2));
 const ten=tenDS(p[1]||(n===3?'ABC':'ABCDEF'),n)||(n===3?['A','B','C']:['A','B','C','D','E','F']);
 const PAD=40;let V;
 if(n===3){const a=220,h=a*Math.sqrt(3)/2;V=[[PAD+a/2,PAD],[PAD,PAD+h],[PAD+a,PAD+h]]}
 else{const R=112,cx=PAD+R,cy=PAD+R*Math.sqrt(3)/2,G={tl:-120,tr:-60,r:0,br:60,bl:120,l:180},g0=G[String(o.bd||'tl').toLowerCase()];const b=g0==null?-120:g0;
  V=[0,1,2,3,4,5].map(i=>{const a=(b+60*i)*Math.PI/180;return [cx+R*Math.cos(a),cy+R*Math.sin(a)]})}
 const C=trongTam(V),toMau=o.to&&o.to!==true&&o.to!=='xenke'?mau(o.to,null):null,xenke=o.to==='xenke',MX=mau('xanh'),MV=mau('vang');
 let nen=POLY(V,toMau||'#fff','none',0,toMau?'fill-opacity=".8"':''),s='',nh='';
 /* chia lưới tam giác: tam giác (A,B,C) chia k tầng */
 const chiaTG=(A,B,Cc,k,w=1.3)=>{let r='';for(let i=1;i<k;i++){const t=i/k;r+=LP(giua(A,B,t),giua(A,Cc,t),'#000',w)+LP(giua(B,A,t),giua(B,Cc,t),'#000',w)+LP(giua(Cc,A,t),giua(Cc,B,t),'#000',w)}return r};
 const toXK=(A,B,Cc,k)=>{let r='';const pt=(i,j)=>cong(A,cong(nhan(tru(B,A),(i-j)/k),nhan(tru(Cc,A),j/k)));/* hàng i (0..k), vị trí j */
  for(let i=0;i<k;i++)for(let j=0;j<=i;j++){r+=POLY([pt(i,j),pt(i+1,j),pt(i+1,j+1)],MX,'none',0);if(j<i)r+=POLY([pt(i,j),pt(i,j+1),pt(i+1,j+1)],MV,'none',0)}return r};
 let k=Math.round(num(o.chia));
 if(n===3){k=isFinite(k)?kep(k,1,8):1;if(xenke)nen+=toXK(V[0],V[1],V[2],k);s+=chiaTG(V[0],V[1],V[2],k)}
 else{if(o.chia!=null){k=k===6||k===1||!isFinite(k)?1:kep(k,1,4);for(let i=0;i<6;i++){if(xenke)nen+=k===1?POLY([C,V[i],V[(i+1)%6]],i%2?MV:MX,'none',0):toXK(C,V[i],V[(i+1)%6],k);s+=LP(C,V[i],'#000',1.3);s+=chiaTG(C,V[i],V[(i+1)%6],k,1.1)}}
  if(o.cheo==='tatca'){for(let i=0;i<6;i++)for(let j=i+2;j<6;j++){if(i===0&&j===5)continue;s+=LP(V[i],V[j],'#000',j-i===3?1.2:.9)}}
  else if(o.cheo==='chinh'||o.cheo===true){for(let i=0;i<3;i++)s+=LP(V[i],V[i+3],'#000',1.3,o.chia!=null?null:'5 4')}}
 /* điểm có tên: đỉnh + O */
 const DIEM={};ten.forEach((t,i)=>{DIEM[t]=V[i]});const coTam=!!(o.tam||(n===6&&o.cheo==='tatca'));DIEM.O=C;
 const tachCap=t=>{const m=String(t).trim().match(/[A-Za-z][′'’]?\d?/g);return m&&m.length===2&&DIEM[m[0]]&&DIEM[m[1]]?[DIEM[m[0]],DIEM[m[1]]]:null};
 let dungO=coTam;
 String(o.doan&&o.doan!==true?o.doan:'').split(',').slice(0,8).forEach(t=>{const c=tachCap(t);if(c){s+=LP(c[0],c[1],'#000',1.5);if(/O/.test(t))dungO=true}});
 const daDat=[],doDS=String(o.do&&o.do!==true?o.do:'').split(';').slice(0,6),segDo=doDS.map(t=>{const i=t.indexOf('@');return i<0?null:tachCap(t.slice(0,i))}).filter(Boolean);
 doDS.forEach(t=>{const i=t.indexOf('@');if(i<0)return;const c=segDo.find(sg=>{const z=tachCap(t.slice(0,i));return z&&z[0]===sg[0]&&z[1]===sg[1]});if(!c)return;if(/O/.test(t.slice(0,i)))dungO=true;
  s+=LP(c[0],c[1],XANHD,1.8);const lab=vnN(t.slice(i+1));if(!lab)return;let M=giua(c[0],c[1]);for(const tt of [.5,.3,.7,.2,.8]){const q=giua(c[0],c[1],tt);if(!segDo.some(sg=>sg!==c&&dai(tru(chan(q,sg[0],sg[1])[0],q))<22&&chan(q,sg[0],sg[1])[1]>-.1&&chan(q,sg[0],sg[1])[1]<1.1)){M=q;break}}let u=donvi(tru(c[1],c[0])),v=[-u[1],u[0]];const trongV=q=>{let c2=false;for(let i=0,j=V.length-1;i<V.length;j=i++){const a2=V[i],b2=V[j];if(((a2[1]>q[1])!==(b2[1]>q[1]))&&(q[0]<(b2[0]-a2[0])*(q[1]-a2[1])/(b2[1]-a2[1])+a2[0]))c2=!c2}return c2};
  const i1=trongV(cong(M,nhan(v,22))),i2=trongV(cong(M,nhan(v,-22))),canhNgoai=i1!==i2&&!trongV(cong(M,nhan(v,2)))!==!trongV(cong(M,nhan(v,-2)));if(canhNgoai?i1:((i2&&!i1)||(i1===i2&&v[1]>0)))v=nhan(v,-1);
  const wl=TW(lab,12),dat=(M,v)=>{const an=v[0]>.5?'start':v[0]<-.5?'end':'middle',x=M[0]+v[0]*9,y=M[1]+v[1]*9+(v[1]>.5?10:v[1]<-.5?0:4),xl=an==='start'?x:an==='end'?x-wl:x-wl/2;return {an,x,y,r:[xl-2,y-11,xl+wl+2,y+3]}};
  const chong=r=>daDat.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]);let L0=dat(M,v);
  if(chong(L0.r)){let tim=null;for(const tt of [.5,.35,.65,.22,.78])for(const vv of [v,nhan(v,-1)]){const z=dat(giua(c[0],c[1],tt),vv);if(!tim&&!chong(z.r))tim=z}if(tim)L0=tim}
  daDat.push(L0.r);s+=`<rect x="${f(L0.r[0])}" y="${f(L0.r[1])}" width="${f(wl+4)}" height="14" fill="#fff" fill-opacity=".85"/>`+TX(L0.x,L0.y,lab,{c:12,m:XANHD,a:L0.an})});
 if(dungO){s+=DOT(C[0],C[1],'#000',2.6);nh+=NM(C[0]+4,C[1]+17,'O','start')}
 s+=POLY(V,'none','#000',2);V.forEach((q,i)=>{nh+=tenDinh(q,C,ten[i],12)});
 const [x0,y0,x1,y1]=bbox(V);return SVG(K,x1+PAD,y1+PAD-4,nen+s+nh)});

/* ============================================================
   @img:s6_dungthuoc:<tgdeu|vuong|hcn|thoi|hbh>:<a>[:<b>][:dv=cm][:goc=<độ>][:ten=<ABCD>]
   — Dải các bước vẽ hình bằng thước thẳng và ê ke (①②③④, như Thực hành SGK tr.78, 79, 84, 85, 87):
     tgdeu: AB = a → góc BAx = 60° (ê ke) → góc ABy = 60°, Ax cắt By tại C → tam giác đều ABC.
     vuong/hcn: AB = a → vuông góc tại A lấy AD = b → vuông góc tại B lấy BC = b → nối CD.
     thoi: AB = a → BC = a → đường qua C song song AB, qua A song song BC cắt nhau tại D → ABCD.
     hbh: AB = a, BC = b (góc ABC = 180° − goc) → hai đường song song → ABCD.
     a, b ∈ (0; 15]; goc (góc tại A của hbh/thoi) 30°–150°, mặc định 60°.
   ============================================================ */
DK('s6_dungthuoc',(p,K)=>{const loai=String(p[0]||'').trim().toLowerCase();if(!/^(tgdeu|vuong|hcn|thoi|hbh)$/.test(loai))return '';
 const a=num(p[1]);if(!(a>0&&a<=15))return '';const o=tc(p.slice(3).concat(isFinite(num(p[2]))?[]:[p[2]||'']));let b=num(p[2]);
 if(!(b>0&&b<=15))b=loai==='vuong'||loai==='thoi'||loai==='tgdeu'?a:Math.round(a*6)/10;if(loai==='vuong'||loai==='thoi')b=a;
 const dv=String(o.dv&&o.dv!==true?o.dv:'cm').slice(0,4),nd=x=>vnN(String(+x.toFixed(2)))+' '+dv;
 const ten=tenDS(o.ten||(loai==='tgdeu'?'ABC':'ABCD'),loai==='tgdeu'?3:4)||(loai==='tgdeu'?['A','B','C']:['A','B','C','D']);
 const g=kep(isFinite(num(o.goc))?num(o.goc):60,30,150)*Math.PI/180;
 /* tỉ lệ px/đơn vị */
 let ex,ey;if(loai==='tgdeu'){ex=a;ey=a*.87}else if(loai==='vuong'||loai==='hcn'){ex=a;ey=b}else if(loai==='thoi'){ex=2*a*Math.cos(g/2);ey=2*a*Math.sin(g/2)}else{ex=a+Math.abs(b*Math.cos(g));ey=b*Math.sin(g)}
 const u=Math.min(40,130/ex,120/ey);
 const A=[0,0],B=[a*u,0];const ds=[];/* mỗi bước: {s, pts} */
 const nm=(P,t,dx,dy,an='middle')=>NM(P[0]+dx,P[1]+dy,t,an);
 const nhanDoan=(P,Q,t,phia=-1)=>{const M=giua(P,Q),uu=donvi(tru(Q,P));let v=[-uu[1],uu[0]];if(v[1]*phia<0)v=nhan(v,-1);let r=Math.atan2(uu[1],uu[0])*180/Math.PI;if(r>90)r-=180;if(r<-90)r+=180;
  return TX(M[0]+v[0]*9,M[1]+v[1]*9+(Math.abs(r)<1?(phia<0?0:7):3),t,{c:12,r:Math.abs(r)<1?0:r})};
 const doan=(P,Q,w=1.8)=>LP(P,Q,'#000',w);
 const tia=(P,dir,len,t)=>{const E2=cong(P,nhan(dir,len));return LP(P,E2,'#000',1.4)+(t?NM(E2[0]+dir[0]*8+(dir[0]>=0?4:-4),E2[1]+dir[1]*8+4,t,'middle'):'')};
 const buoc1=(t)=>{let s=doan(A,B)+nm(A,ten[0],-4,4,'end')+nm(B,ten[1],4,4,'start')+DOT(A[0],A[1])+DOT(B[0],B[1]);return {s,pts:[A,B,[0,-14],[B[0],8]]}};
 if(loai==='tgdeu'){const h=a*u*Math.sqrt(3)/2,Cp=[a*u/2,-h],d1=[.5,-.866],d2=[-.5,-.866],len=a*u*1.32;
  const s1=buoc1();s1.s+=THUOC(0,8,Math.ceil(a),u)+nhanDoan(A,B,nd(a),-1);s1.pts.push([-8,26],[Math.ceil(a)*u+8,26]);ds.push(s1);
  const l1=Math.min(a*u*.62,58),ek1=EKE([A,[l1,0],[l1,-l1*Math.sqrt(3)]]);
  ds.push({s:ek1+doan(A,B)+tia(A,d1,len,'x')+nm(A,ten[0],-4,4,'end')+nm(B,ten[1],4,4,'start')+nhanDoan(A,B,nd(a),1),pts:[A,B,cong(A,nhan(d1,len+14)),[l1,-l1*1.74],[0,16]]});
  const ek2=EKE([B,[B[0]-l1,0],[B[0]-l1,-l1*Math.sqrt(3)]]);
  ds.push({s:ek2+doan(A,B)+tia(A,d1,len,'x')+tia(B,d2,len,'y')+DOT(Cp[0],Cp[1])+nm(Cp,ten[2],10,2,'start')+nm(A,ten[0],-4,4,'end')+nm(B,ten[1],4,4,'start')+nhanDoan(A,B,nd(a),1),pts:[A,B,cong(A,nhan(d1,len+14)),cong(B,nhan(d2,len+14)),[0,16]]});
  ds.push({s:POLY([A,B,Cp],'none','#000',1.8)+nm(A,ten[0],-4,4,'end')+nm(B,ten[1],4,4,'start')+nm(Cp,ten[2],0,-7)+nhanDoan(A,B,nd(a),1),pts:[A,B,[Cp[0],Cp[1]-20],[0,16]]})}
 else if(loai==='vuong'||loai==='hcn'){const D=[0,-b*u],Cp=[a*u,-b*u],ext=18;
  const s1=buoc1();s1.s+=THUOC(0,8,Math.ceil(a),u)+nhanDoan(A,B,nd(a),-1);s1.pts.push([-8,26],[Math.ceil(a)*u+8,26]);ds.push(s1);
  const l1=Math.min(a*u*.6,52),l2=b*u+26;
  ds.push({s:EKE([A,[l1,0],[0,-l2]])+doan(A,B)+LP(A,[0,-b*u-ext],'#000',1.4)+DOT(D[0],D[1])+nm(D,ten[3],-5,b*u<26?-5:4,'end')+TX(b*u<26?-20:-7,-b*u/2+4,nd(b),{a:'end',c:12})+nm(A,ten[0],-4,14,'end')+nm(B,ten[1],4,14,'start'),pts:[A,B,[0,-l2-4],[-TW(nd(b),12)-26,0],[0,16]]});
  ds.push({s:EKE([B,[B[0]-l1,0],[B[0],-l2]])+doan(A,B)+doan(A,D)+LP(B,[a*u,-b*u-ext],'#000',1.4)+DOT(Cp[0],Cp[1])+nm(Cp,ten[2],5,b*u<26?-5:4,'start')+nm(D,ten[3],-5,b*u<26?-5:4,'end')+nm(A,ten[0],-4,14,'end')+nm(B,ten[1],4,14,'start')+nhanDoanX(B,Cp,nd(b)),pts:[A,B,[B[0],-l2-4],[B[0]+44,0],[-14,0],[0,16]]});
  ds.push({s:POLY([A,B,Cp,D],'none','#000',1.8)+nm(A,ten[0],-4,14,'end')+nm(B,ten[1],4,14,'start')+nm(Cp,ten[2],4,-4,'start')+nm(D,ten[3],-4,-4,'end'),pts:[A,B,Cp,D,[-14,16],[B[0]+14,-b*u-16]]})}
 else{let Bp,Cp,D,dAB,dBC;
  if(loai==='thoi'){dAB=[Math.cos(g/2),-Math.sin(g/2)];dBC=[Math.cos(g/2),Math.sin(g/2)];Bp=nhan(dAB,a*u);Cp=cong(Bp,nhan(dBC,a*u));D=nhan(dBC,a*u)}
  else{dAB=[1,0];dBC=[-Math.cos(g),-Math.sin(g)];/* góc A = g: C = B + b(cos g, −sin g) */dBC=[Math.cos(g),-Math.sin(g)];Bp=[a*u,0];Cp=cong(Bp,nhan(dBC,b*u));D=nhan(dBC,b*u)}
  const nA=nm(A,ten[0],-6,6,'end'),nB=loai==='thoi'?nm(Bp,ten[1],0,-8):nm(Bp,ten[1],5,14,'start'),nC=loai==='thoi'?nm(Cp,ten[2],7,5,'start'):nm(Cp,ten[2],6,0,'start'),nD=loai==='thoi'?nm(D,ten[3],0,18):nm(D,ten[3],-4,-6,'end');
  const ab=doan(A,Bp)+DOT(A[0],A[1])+DOT(Bp[0],Bp[1]),lAB=nhanDoan(A,Bp,nd(a),loai==='thoi'?-1:1),lBC=nhanDoan(Bp,Cp,nd(loai==='thoi'?a:b),loai==='thoi'?-1:1);
  ds.push({s:ab+nA+nB+lAB,pts:[A,Bp,[0,18],[Bp[0],Bp[1]-18]]});
  const kBC=cong(Cp,nhan(dBC,14));
  ds.push({s:ab+LP(Bp,kBC,'#000',1.4)+DOT(Cp[0],Cp[1])+nA+nB+nC+lAB+lBC,pts:[A,Bp,kBC,[0,18],[Cp[0]+16,Cp[1]]]});
  const LA=b=>[cong(A,nhan(dBC,-14)),cong(D,nhan(dBC,b))],LC=[cong(Cp,nhan(dAB,14)),cong(D,nhan(dAB,-20))];const l1=LA(20);
  ds.push({s:ab+LP(Bp,Cp,'#000',1.8)+LP(l1[0],l1[1],'#000',1.4)+LP(LC[0],LC[1],'#000',1.4)+DOT(D[0],D[1])+DOT(Cp[0],Cp[1])+nA+nB+nC+nD,pts:[A,Bp,Cp,D,l1[0],l1[1],LC[0],LC[1],[D[0],D[1]+18],[Cp[0]+16,Cp[1]]]});
  ds.push({s:POLY([A,Bp,Cp,D],'none','#000',1.8)+nA+nB+nC+nD,pts:[A,Bp,Cp,D,[D[0],D[1]+18],[Cp[0]+16,Cp[1]],[-16,0]]})}
 /* nhãn BC cho hcn/vuông (đặt bên phải) */
 function nhanDoanX(P,Q,t){const M=giua(P,Q);return TX(M[0]+8,M[1]+4,t,{a:'start',c:12})}
 /* dàn trang: căn theo đường AB */
 let x=18,top=1e9,bot=-1e9;const BX=ds.map(d=>bbox(d.pts));BX.forEach(q=>{top=Math.min(top,q[1]);bot=Math.max(bot,q[3])});
 const y0=24-top;let s='';
 ds.forEach((d,i)=>{const q=BX[i],w=q[2]-q[0];s+=NHOM(x-q[0]+12,y0,d.s)+TX(x+12+w/2,y0+bot+30,SO(i),{c:16,m:LUC});x+=w+48});
 return SVG(K,x-14,y0+bot+40,s)});

/* ============================================================
   @img:s6_gapcat:<vuong|tgdeu|thoi|thangcan|sao4|hoa4|chu=<chữ>>[:buoc=<n>][:to=<màu>]
   — Các bước gấp – cắt giấy (①②③…): khung giấy, nếp gấp nét đứt, mũi tên cong chiều gấp,
     đường cắt đỏ, cái kéo, hình nhận được khi mở ra.
     vuong: cắt hình vuông từ tờ giấy hình chữ nhật; tgdeu: tam giác đều (gấp đôi, cắt chéo 30°);
     thoi: gấp đôi hai lần, cắt nối hai cạnh góc vuông; thangcan: gấp đôi, cắt nối hai cạnh đối;
     sao4: ngôi sao 4 cánh; hoa4: bông hoa 4 cánh (gấp hai lần, cắt cung tròn);
     chu=<chữ>: cắt chữ in hoa có trục đối xứng — trục đứng: A H I M O T U V W X Y, trục ngang: B C D E K.
     buoc=n: chỉ hiện n bước đầu, bước sau là ô '?' (VD câu hỏi "mở ra được hình gì?").
   ============================================================ */
/* chữ cái khối trên lưới 6 × 10 (vòng ngoài + lỗ) */
const elip=(cx,cy,rx,ry,k=28)=>Array.from({length:k},(_,i)=>{const t=i/k*2*Math.PI;return [cx+rx*Math.cos(t),cy+ry*Math.sin(t)]});
const CHU={
 A:{t:'d',r:[[[2.2,0],[3.8,0],[6,10],[4.4,10],[3.9,7.5],[2.1,7.5],[1.6,10],[0,10]],[[3,2.5],[3.6,6],[2.4,6]]]},
 H:{t:'d',r:[[[0,0],[1.6,0],[1.6,4.2],[4.4,4.2],[4.4,0],[6,0],[6,10],[4.4,10],[4.4,5.8],[1.6,5.8],[1.6,10],[0,10]]]},
 I:{t:'d',r:[[[0.6,0],[5.4,0],[5.4,1.6],[3.8,1.6],[3.8,8.4],[5.4,8.4],[5.4,10],[0.6,10],[0.6,8.4],[2.2,8.4],[2.2,1.6],[0.6,1.6]]]},
 M:{t:'d',r:[[[0,0],[1.6,0],[3,4],[4.4,0],[6,0],[6,10],[4.6,10],[4.6,3.6],[3.6,6.6],[2.4,6.6],[1.4,3.6],[1.4,10],[0,10]]]},
 O:{t:'d',r:[elip(3,5,3,5),elip(3,5,1.4,3.3)]},
 T:{t:'d',r:[[[0,0],[6,0],[6,1.6],[3.8,1.6],[3.8,10],[2.2,10],[2.2,1.6],[0,1.6]]]},
 U:{t:'d',r:[[[0,0],[1.6,0],[1.6,8.4],[4.4,8.4],[4.4,0],[6,0],[6,10],[0,10]]]},
 V:{t:'d',r:[[[0,0],[1.6,0],[3,7.2],[4.4,0],[6,0],[3.9,10],[2.1,10]]]},
 W:{t:'d',r:[[[0,0],[1.4,0],[1.9,6.6],[2.6,2.5],[3.4,2.5],[4.1,6.6],[4.6,0],[6,0],[5,10],[3.7,10],[3,6.2],[2.3,10],[1,10]]]},
 X:{t:'d',r:[[[0,0],[1.8,0],[3,3.4],[4.2,0],[6,0],[3.9,5],[6,10],[4.2,10],[3,6.6],[1.8,10],[0,10],[2.1,5]]]},
 Y:{t:'d',r:[[[0,0],[1.8,0],[3,3.6],[4.2,0],[6,0],[3.8,5.6],[3.8,10],[2.2,10],[2.2,5.6]]]},
 B:{t:'n',r:[[[0,0],[4.4,0],[5.8,1.1],[5.8,3.9],[4.8,5],[5.8,6.1],[5.8,8.9],[4.4,10],[0,10]],[[1.6,1.6],[4.1,1.6],[4.1,4.2],[1.6,4.2]],[[1.6,5.8],[4.1,5.8],[4.1,8.4],[1.6,8.4]]]},
 C:{t:'n',r:[[[0,0],[6,0],[6,1.6],[1.6,1.6],[1.6,8.4],[6,8.4],[6,10],[0,10]]]},
 D:{t:'n',r:[[[0,0],[4,0],[6,2],[6,8],[4,10],[0,10]],[[1.6,1.6],[3.4,1.6],[4.4,2.6],[4.4,7.4],[3.4,8.4],[1.6,8.4]]]},
 E:{t:'n',r:[[[0,0],[6,0],[6,1.6],[1.6,1.6],[1.6,4.2],[5,4.2],[5,5.8],[1.6,5.8],[1.6,8.4],[6,8.4],[6,10],[0,10]]]},
 K:{t:'n',r:[[[0,0],[1.6,0],[1.6,4],[4.2,0],[6,0],[2.9,5],[6,10],[4.2,10],[1.6,6],[1.6,10],[0,10]]]}};
/* cắt đa giác theo nửa mặt phẳng giu(q) ≥ 0 (Sutherland–Hodgman) */
const catNua=(P,gt,cat)=>{const out=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],va=gt(a),vb=gt(b);if(va>=0)out.push(a);if((va>=0)!==(vb>=0))out.push(cat(a,b))}return out};
const duongCat=(R,sx,sy,ox,oy,laTruc)=>R.filter(r=>r.length>2).map(r=>r.map((a,i)=>{const b=r[(i+1)%r.length];return laTruc(a)&&laTruc(b)?'':'M'+f(ox+a[0]*sx)+' '+f(oy+a[1]*sy)+' L'+f(ox+b[0]*sx)+' '+f(oy+b[1]*sy)}).join(' ')).join(' ');
const duongD=(R,sx,sy,ox,oy)=>R.filter(r=>r.length>2).map(r=>'M'+r.map(q=>f(ox+q[0]*sx)+' '+f(oy+q[1]*sy)).join(' L')+' Z').join(' ');
DK('s6_gapcat',(p,K)=>{const lo=String(p[0]||'').trim();const o=tc(p.slice(1));let chu=null;
 const mc=/^chu=([A-Za-z])$/i.exec(lo);if(mc){chu=mc[1].toUpperCase();if(!CHU[chu])return ''}else if(!/^(vuong|tgdeu|thoi|thangcan|sao4|hoa4)$/.test(lo))return '';
 const vangG=lo==='vuong'||lo==='hoa4';const G1=mau(o.to,vangG?'#fff9c4':'#b3e5fc'),G2=o.to?mau(o.to,null,true):(vangG?'#fdd835':'#4fc3f7');
 const NET='#455a64',rect=(x,y,w,h,fl=G1)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fl}" stroke="${NET}" stroke-width="1.3"/>`;
 const gap=(x1,y1,x2,y2)=>L(x1,y1,x2,y2,'#37474f',1.2,'5 4'),cat=(P)=>PL(P,DO,2,'5 3');
 const B=[];/* mỗi bước {s,w,h} */
 if(lo==='vuong'){const W=112,H=76;
  B.push({s:rect(0,0,W,H),w:W,h:H});
  B.push({s:rect(H,0,W-H,H)+POLY([[0,0],[0,H],[H,H]],'#fffde7',NET,1.2)+POLY([[0,0],[H,0],[H,H]],G2,NET,1.3)+CUNG(14,30,44,58,-14)+cat([[H,-8],[H,H+8]])+KEO(H,H+16,-90),w:W,h:H+26});
  B.push({s:rect(0,0,H,H)+gap(0,0,H,H),w:H,h:H})}
 else if(lo==='tgdeu'){const W=84,H=100,h=W*Math.sqrt(3)/2;
  B.push({s:rect(0,0,W,H)+gap(W/2,-6,W/2,H+6)+CUNG(W*.2,-4,W*.8,-4,14),w:W,h:H});
  B.push({s:rect(0,0,W/2,H,G2)+L(0,0,0,H,'#37474f',2.2)+cat([[0,4],[W/2,4+h],[0,4+h]])+KEO(W/2+6,4+h+4,200),w:W/2+18,h:H});
  B.push({s:POLY([[W/2,0],[W,h],[0,h]],G1,NET,1.4)+gap(W/2,0,W/2,h),w:W,h:h})}
 else if(lo==='thoi'){const W=112,H=72;
  B.push({s:rect(0,0,W,H)+gap(W/2,-6,W/2,H+6)+CUNG(W*.22,-4,W*.78,-4,14),w:W,h:H});
  B.push({s:rect(0,0,W/2,H,G2)+L(0,0,0,H,'#37474f',2.2)+gap(-6,H/2,W/2+6,H/2)+CUNG(W/2+8,H*.8,W/2+8,H*.2,-12),w:W/2+24,h:H});
  B.push({s:rect(0,0,W/2,H/2,G2)+L(0,0,0,H/2,'#37474f',2.2)+L(0,0,W/2,0,'#37474f',2.2)+cat([[0,H/2-8],[W/2-10,0]])+KEO(W/2-4,-8,150),w:W/2+8,h:H/2});
  B.push({s:POLY([[0,0],[W/2-10,0],[0,H/2-8]],G2,NET,1.3),w:W/2-10,h:H/2-8});
  const a=W/2-10,b=H/2-8;B.push({s:POLY([[0,b],[a,0],[2*a,b],[a,2*b]],G2,NET,1.4)+gap(0,b,2*a,b)+gap(a,0,a,2*b),w:2*a,h:2*b})}
 else if(lo==='thangcan'){const W=112,H=78,t=18,d=46;
  B.push({s:rect(0,0,W,H)+gap(W/2,-6,W/2,H+6)+CUNG(W*.22,-4,W*.78,-4,14),w:W,h:H});
  B.push({s:rect(0,0,W/2,H,G2)+L(0,0,0,H,'#37474f',2.2),w:W/2,h:H});
  B.push({s:rect(0,0,W/2,H,G2)+L(0,0,0,H,'#37474f',2.2)+cat([[t,-6],[d,H+6]])+KEO(d+3,H+14,-110),w:W/2+8,h:H+22});
  B.push({s:POLY([[d-t,0],[d+t,0],[2*d,H],[0,H]],G2,NET,1.4)+gap(d,-4,d,H+4),w:2*d,h:H})}
 else if(lo==='sao4'||lo==='hoa4'){const S=88,h=S/2;
  B.push({s:rect(0,0,S,S)+gap(h,-6,h,S+6)+gap(-6,h,S+6,h)+CUNG(S*.18,-5,S*.82,-5,14)+CUNG(S+5,S*.82,S+5,S*.18,14),w:S+12,h:S});
  let duong;if(lo==='sao4'){const r=h-3,q=13;duong=th=>[[0,r],[q,q],[r,0]]}
  else{duong=()=>{const P=[];for(let i=0;i<=24;i++){const t=i/24*Math.PI/2,r=27+13*Math.abs(Math.sin(2*t));P.push([r*Math.sin(t),r*Math.cos(t)])}return P}}
  const Pq=duong(),toan=[];for(let k=0;k<4;k++)Pq.forEach(q=>{const sx=k===0||k===3?1:-1,sy=k<2?1:-1;toan.push([q[0]*sx,q[1]*sy])});
  /* sắp các điểm theo góc để thành viền khép kín */
  const vien=toan.map(q=>[q,Math.atan2(q[1],q[0])]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
  B.push({s:rect(0,0,h,h,G2)+L(0,0,h,0,'#37474f',2.2)+L(0,0,0,h,'#37474f',2.2)+DOT(0,0,'#000',2)+cat(Pq)+KEO(h+4,h-2,135),w:h+14,h:h+8});
  B.push({s:POLY(vien.map(q=>[q[0]+h,q[1]+h]),G2,NET,1.4)+gap(h,-4,h,S+4)+gap(-4,h,S+4,h)+DOT(h,h,'#000',2)+NM(h+4,h-5,'O','start','#000',13),w:S,h:S})}
 else{/* cắt chữ */const D=CHU[chu],dung=D.t==='d',k=9,lw=6*k,lh=10*k,m=8,W=lw+2*m,H=lh+2*m;
  const nuaR=D.r.map(r=>dung?catNua(r,q=>3-q[0],(a,b)=>{const t=(3-a[0])/(b[0]-a[0]);return [3,a[1]+t*(b[1]-a[1])]}):catNua(r,q=>5-q[1],(a,b)=>{const t=(5-a[1])/(b[1]-a[1]);return [a[0]+t*(b[0]-a[0]),5]}));
  const laTruc=dung?q=>Math.abs(q[0]-3)<1e-9:q=>Math.abs(q[1]-5)<1e-9,nuaVe=`<path d="${duongD(nuaR,k,k,m,m)}" fill="${G2}" fill-rule="evenodd" stroke="none"/><path d="${duongCat(nuaR,k,k,m,m,laTruc)}" fill="none" stroke="${DO}" stroke-width="1.8" stroke-dasharray="5 3"/>`;
  B.push({s:rect(0,0,W,H)+(dung?gap(W/2,-6,W/2,H+6):gap(-6,H/2,W+6,H/2)),w:W,h:H});
  if(dung){B.push({s:rect(0,0,W/2,H,G2)+L(W/2,0,W/2,H,'#37474f',2.2)+rect(W/2,0,7,H,'#e1f5fe')+CUNG(W/2+9,-4,W/2-14,-6,-10)+CUNG(W/2+9,H+4,W/2-14,H+6,10),w:W/2+12,h:H});
   B.push({s:rect(0,0,W/2,H,'#e1f5fe')+L(W/2,0,W/2,H,'#37474f',2.2)+nuaVe+KEO(-8,H-8,-60),w:W/2,h:H})}
  else{B.push({s:rect(0,0,W,H/2,G2)+L(0,H/2,W,H/2,'#37474f',2.2)+rect(0,H/2,W,7,'#e1f5fe')+CUNG(-4,H/2+9,-6,H/2-14,10)+CUNG(W+4,H/2+9,W+6,H/2-14,-10),w:W+8,h:H/2+8});
   B.push({s:rect(0,0,W,H/2,'#e1f5fe')+L(0,H/2,W,H/2,'#37474f',2.2)+nuaVe+KEO(W+6,10,200),w:W+10,h:H/2})}
  B.push({s:`<path d="${duongD(D.r,k,k,m,m)}" fill="${G2}" fill-rule="evenodd" stroke="${NET}" stroke-width="1.3"/>`+(dung?gap(W/2,0,W/2,H):gap(0,H/2,W,H/2)),w:W,h:H})}
 /* chỉ hiện n bước đầu */
 const nb=Math.round(num(o.buoc));let ds=B;if(isFinite(nb)&&nb>=1&&nb<B.length){ds=B.slice(0,nb);ds.push({s:HOI(28,32,44,46).replace(/font-size="14"/,'font-size="26"').replace(/y="37"/,'y="41"'),w:56,h:64})}
 const Hm=Math.max(...ds.map(b=>b.h)),T=26;let x=18,s='';
 ds.forEach((b,i)=>{if(i){s+=MUI(x-2,T+Hm/2,x+24,T+Hm/2,HONG,2.4,null,9);x+=36}s+=NHOM(x,T+(Hm-b.h)/2,b.s)+TX(x+b.w/2,T+Hm+30,SO(i),{c:16,m:LUC});x+=b.w+14});
 return SVG(K,x+10,T+Hm+40,s)});

/* ============================================================
   @img:s6_giayo:<cột>x<hàng>:<loại>=<x,y;x,y;…>@<màu>|…[:truc=<x1,y1,x2,y2>[@tên]][:O=<x,y>][:ten=<…>][:diem=<x,y;…>]
   — Hình vẽ trên giấy kẻ ô vuông (≤ 30 × 24 ô). Gốc tọa độ ở góc DƯỚI TRÁI, x sang phải, y lên trên;
     tọa độ là nút lưới (cho phép .5). Loại: pol = đa giác (tô màu nếu có @màu, viền đen),
     gk = đường gấp khúc (@màu là màu nét), c = đường tròn x,y,r (@màu tô nhạt). Tối đa 8 hình, mỗi hình ≤ 30 đỉnh.
     truc = trục đối xứng màu đỏ có tên d (đứng/ngang/chéo, @tên để đổi tên); O = điểm O (tâm đối xứng);
     ten = "ABCD" (gán lần lượt cho các đỉnh của hình đầu tiên) hoặc "A@x,y;B@x,y" (đặt tên tại nút).
   ============================================================ */
const toaDoDS=s=>String(s||'').split(';').map(t=>t.split(',').map(num)).filter(q=>q.length>=2&&isFinite(q[0])&&isFinite(q[1]));
DK('s6_giayo',(p,K)=>{const m=/^(\d{1,2})x(\d{1,2})$/i.exec(String(p[0]||'').trim());if(!m)return '';const nc=+m[1],nr=+m[2];if(nc<2||nr<2||nc>30||nr>24)return '';
 const o=tc(p.slice(2)),c=Math.max(12,Math.min(26,520/nc,400/nr)),PAD=22,X=x=>PAD+x*c,Y=y=>PAD+(nr-y)*c;
 const trong=q=>q[0]>=0&&q[0]<=nc&&q[1]>=0&&q[1]<=nr;
 const items=String(p[1]||'').split('|').slice(0,8).map(t=>{const mm=/^\s*(pol|gk|c)\s*=\s*([^@]*)(?:@(.*))?$/i.exec(t);if(!mm)return null;const k=mm[1].toLowerCase(),q=toaDoDS(mm[2]);const cl=mm[3]!=null?mm[3].trim():'';
  if(k==='c'){const v=String(mm[2]).split(/[;,]/).map(num);if(v.length<3||!v.every(isFinite)||!(v[2]>0)||v[0]-v[2]<0||v[0]+v[2]>nc||v[1]-v[2]<0||v[1]+v[2]>nr)return null;return {k,v,cl}}
  if(q.length<2||q.length>30||!q.every(trong))return null;return {k,q,cl}}).filter(Boolean);
 let s=LUOI(PAD,PAD,nc,nr,c),nen='',ve='',nh='';
 items.forEach(it=>{if(it.k==='c'){const fl=it.cl&&it.cl!=='none'?mau(it.cl,'none'):'none';ve+=`<circle cx="${f(X(it.v[0]))}" cy="${f(Y(it.v[1]))}" r="${f(it.v[2]*c)}" fill="${fl}" fill-opacity=".6" stroke="#000" stroke-width="1.8"/>`;return}
  const P=it.q.map(q=>[X(q[0]),Y(q[1])]);
  if(it.k==='pol'){const fl=it.cl&&it.cl!=='none'?mau(it.cl,'none',true):'none';nen+=POLY(P,fl,'#000',2,fl!=='none'?'fill-opacity=".72"':'')}
  else ve+=PL(P,it.cl?mau(it.cl,'#000',true):'#000',2.4)});
 if(o.truc&&o.truc!==true){const [tq,tt]=String(o.truc).split('@'),v=String(tq).split(',').map(num);if(v.length===4&&v.every(isFinite)&&trong(v)&&trong(v.slice(2))&&(v[0]!==v[2]||v[1]!==v[3])){
  const P1=[X(v[0]),Y(v[1])],P2=[X(v[2]),Y(v[3])],u=donvi(tru(P2,P1));ve+=LP(P1,P2,DO,2);const tn=tenDS(tt||'d',1);if(tn){const Q=cong(P2,nhan(u,-c*.1));nh+=NM(Q[0]+(Math.abs(u[0])<.3?8:0),Q[1]+(Math.abs(u[0])<.3?6:-7)+(u[1]>.3?0:0),tn[0],'start','#000',16)}}}
 if(o.o&&o.o!==true){const v=String(o.o).split(',').map(num);if(v.length===2&&v.every(isFinite)&&trong(v)){nh+=DOT(X(v[0]),Y(v[1]),'#000',3)+NM(X(v[0])+5,Y(v[1])-6,'O','start')}}
 if(o.diem&&o.diem!==true)toaDoDS(o.diem).slice(0,20).filter(trong).forEach(q=>{nh+=DOT(X(q[0]),Y(q[1]),'#000',2.8)});
 if(o.ten&&o.ten!==true){const t=String(o.ten);
  if(t.includes('@'))t.split(';').slice(0,26).forEach(x=>{const i=x.indexOf('@'),n1=tenDS(x.slice(0,i),1),v=x.slice(i+1).split(',').map(num);if(!n1||v.length!==2||!v.every(isFinite)||!trong(v))return;
   const P=[X(v[0]),Y(v[1])],ct=items.find(it=>it.q&&it.q.some(q=>q[0]===v[0]&&q[1]===v[1]));const C=ct?trongTam(ct.q.map(q=>[X(q[0]),Y(q[1])])):[P[0]-1,P[1]+1];nh+=DOT(P[0],P[1],XANHD,2.2)+tenDinh(P,C,n1[0],10,XANHD)});
  else{const it=items.find(x=>x.q);if(it){const ds=t.includes(',')?t.split(',').map(x=>x.trim()):(t.match(/[A-Za-z][′'’]?\d?/g)||[]);const P=it.q.map(q=>[X(q[0]),Y(q[1])]),C=trongTam(P);
   ds.slice(0,P.length).forEach((n1,i)=>{if(/^[A-Za-z][′'’]?\d?$/.test(n1))nh+=DOT(P[i][0],P[i][1],XANHD,2.2)+tenDinh(P[i],C,n1,10,XANHD)})}}}
 if(!items.length&&!o.truc&&!o.o)return '';
 return SVG(K,X(nc)+PAD,Y(0)+PAD,s+nen+ve+nh)});

/* ============================================================
   @img:s6_catghep:<hbh_hcn|thoi_hcn|tg_hbh>:<đáy>:<cao>[:so]
   — Cắt – ghép hình trên giấy kẻ ô (như HĐ1 tr.92, HĐ3 tr.93): hình trước → mũi tên → hình sau,
     mảnh cắt rời tô xanh, đánh số mảnh.
     hbh_hcn: hình bình hành đáy a ô, cao h ô — cắt theo đường cao, ghép thành hình chữ nhật a × h;
     thoi_hcn: hình thoi có hai đường chéo a (ngang) và h (đứng) ô — cắt theo hai đường chéo, ghép thành
     hình chữ nhật (a/2) × h (diện tích bằng nửa tích hai đường chéo);
     tg_hbh: tam giác đáy a, cao h — cắt theo đường trung bình, ghép thành hình bình hành đáy a, cao h/2.
     a: 2–12, h: 2–10 (thoi_hcn: a, h chẵn). so: ghi số ô của đáy, chiều cao dưới mỗi hình.
   ============================================================ */
DK('s6_catghep',(p,K)=>{const lo=String(p[0]||'').trim().toLowerCase(),a=Math.round(num(p[1])),h=Math.round(num(p[2]));if(!/^(hbh_hcn|thoi_hcn|tg_hbh)$/.test(lo))return '';
 if(!(a>=2&&a<=12&&h>=2&&h<=10))return '';if(lo==='thoi_hcn'&&(a%2||h%2))return '';const o=tc(p.slice(3));
 const c=Math.min(22,300/(a+6)),VIEN=XANHD,TO='#b3e5fc';const pn=[];/* {nc,nr,s(fn P→px)} */
 const soO=(t,x,y,i)=>`<rect x="${f(x-7)}" y="${f(y-8)}" width="14" height="15" fill="#fff" stroke="${VIEN}" stroke-width=".8"/>`+TX(x,y+4,String(i),{c:11,m:VIEN,b:1});
 const PX=(q,ox,oy)=>[ox+q[0]*c,oy+q[1]*c];
 const hinh=(P,fl,ox,oy,w=2.2,d)=>POLY(P.map(q=>PX(q,ox,oy)),fl,VIEN,w,d?'stroke-dasharray="5 4"':'');
 const net=(P,Q,ox,oy,d=true)=>LP(PX(P,ox,oy),PX(Q,ox,oy),VIEN,1.6,d?'5 4':null);
 const ghi=(P,i,ox,oy)=>{const G=trongTam(P);const q=PX(G,ox,oy);return soO('',q[0],q[1],i)};
 if(lo==='hbh_hcn'){const k=Math.max(1,Math.min(4,Math.round(a/3),a-1)),nc=a+k+2,nr=h+2;
  const TL=[1+k,1],TR=[1+k+a,1],BR=[1+a,1+h],BL=[1,1+h],F=[1+k,1+h],m1=[BL,F,TL];
  pn.push({nc,nr,f:(ox,oy)=>hinh(m1,TO,ox,oy,0)+hinh([TL,TR,BR,BL],'none',ox,oy)+net(TL,F,ox,oy)+ghi(m1,1,ox,oy)+ghi([TL,TR,BR,F],2,ox,oy),cd:[a,h]});
  const m1b=[[1+a,1+h],[1+a+k,1+h],[1+a+k,1]];
  pn.push({nc,nr,f:(ox,oy)=>hinh(m1b,TO,ox,oy,0)+hinh([TL,[1+k+a,1],[1+k+a,1+h],F],'none',ox,oy)+net([1+a,1+h],TR,ox,oy,false).replace(/stroke-width="1.6"/,'stroke-width="1.6"')+ghi(m1b,1,ox,oy)+ghi([TL,TR,BR,F],2,ox,oy),cd:[a,h]})}
 else if(lo==='thoi_hcn'){const nc=a+2,nr=h+2,Lq=[1,1+h/2],T=[1+a/2,1],R=[1+a,1+h/2],Bq=[1+a/2,1+h],O=[1+a/2,1+h/2],m1=[Lq,T,O],m2=[Lq,O,Bq];
  pn.push({nc,nr,f:(ox,oy)=>hinh([Lq,T,R,Bq],'none',ox,oy),cd:[a,h]});
  pn.push({nc,nr,f:(ox,oy)=>hinh(m1,TO,ox,oy,0)+hinh(m2,TO,ox,oy,0)+hinh([Lq,T,R,Bq],'none',ox,oy)+net(Lq,R,ox,oy)+net(T,Bq,ox,oy)+ghi(m1,1,ox,oy)+ghi(m2,2,ox,oy),cd:[a,h]});
  const nc3=a/2+2,r1=[[1,1+h],[1+a/2,1+h/2],[1+a/2,1+h]],r2=[[1,1],[1+a/2,1],[1+a/2,1+h/2]];
  pn.push({nc:nc3,nr,f:(ox,oy)=>hinh(r1,TO,ox,oy,0)+hinh(r2,TO,ox,oy,0)+hinh([[1,1],[1+a/2,1],[1+a/2,1+h],[1,1+h]],'none',ox,oy)+hinh([[1,1],[1+a/2,1+h/2],[1,1+h]],'none',ox,oy,1.6)+ghi(r1,1,ox,oy)+ghi(r2,2,ox,oy),cd:[a/2,h]})}
 else{const pA=Math.min(a,2*Math.round(a/6)),A=[1+pA,1],Bq=[1,1+h],Cq=[1+a,1+h],M=giua(A,Bq),N=giua(A,Cq),M2=[2*N[0]-M[0],2*N[1]-M[1]],nc=Math.ceil(Math.max(1+a,M2[0],1+pA))+1,nr=h+2;
  pn.push({nc,nr,f:(ox,oy)=>hinh([A,M,N],TO,ox,oy,0)+hinh([A,Bq,Cq],'none',ox,oy)+net(M,N,ox,oy)+ghi([A,M,N],1,ox,oy)+ghi([M,Bq,Cq,N],2,ox,oy),cd:[a,h]});
  pn.push({nc,nr,f:(ox,oy)=>hinh([N,Cq,M2],TO,ox,oy,0)+hinh([M,Bq,Cq,M2],'none',ox,oy)+net(N,Cq,ox,oy,false)+net(M,N,ox,oy)+ghi([N,Cq,M2],1,ox,oy)+ghi([M,Bq,Cq,N],2,ox,oy),cd:[a,h/2]})}
 const nrM=Math.max(...pn.map(q=>q.nr));let x=16,s='';const y0=14;
 pn.forEach((q,i)=>{if(i){s+=MUI(x+4,y0+nrM*c/2,x+44,y0+nrM*c/2,XANHD,3.2,null,11);x+=56}const oy=y0+(nrM-q.nr)*c/2;s+=LUOI(x,oy,q.nc,q.nr,c)+q.f(x,oy);
  if(o.so)s+=TX(x+q.nc*c/2,y0+nrM*c+18,`đáy ${String(q.cd[0]).replace('.',',')} ô, cao ${String(q.cd[1]).replace('.',',')} ô`,{c:12,m:'#37474f'});x+=q.nc*c});
 return SVG(K,x+16,y0+nrM*c+(o.so?28:14),s)});
})();
;
/* ============================================================
   dg_b2.js — BỘ VẼ HÌNH HỌC TRỰC QUAN TOÁN 6 (chương IV–V: chu vi, diện tích, đối xứng, lát nền, khai triển)
   Học DẠNG hình SGK, tự vẽ lại bằng SVG sơ đồ (không chép ảnh/câu chữ của sách).
   Nạp SAU hinhanh.js. Mỗi bộ vẽ đăng kí qua window.TLGV_DANGKY(tên, (p,K)=>'<svg…>').
   p là mảng các đoạn tham số (chuỗi sau "@img:<tên>:" đã tách theo ':').
   QUY CHUẨN CHUNG:
   - Số kiểu Việt Nam: dấu phẩy thập phân, khoảng trắng tách nghìn (1 200 mm; 8,4 m).
     Trong tham số, số thập phân viết bằng dấu chấm (2.5) vì dấu phẩy là dấu ngăn cách.
   - Kích thước "20" ghi "20 m"; "20?" vẫn vẽ theo 20 nhưng ghi "?" (câu hỏi); "20-" vẽ nhưng không ghi.
   - Tên điểm, chữ kí hiệu (a, b, h, m, d, O, A) in nghiêng; phân số trong công thức viết dọc.
   - Màu: do, xanh, xanhnhat, vang, luc, lucnhat, cam, hong, tim, den, nau, xam, trang hoặc mã #rgb/#rrggbb.
   Ngoài ra xuất window.TLGV_S6B2 = {dx(tên) → {truc, tam, bac}, lapPhuong(ô) → true/false, dtBacThang(chuỗi)}
   để bộ sinh câu hỏi lấy ĐÁP ÁN đúng khớp với hình.
   ============================================================ */
(function(){
'use strict';
if(typeof window==='undefined'||typeof window.TLGV_DANGKY!=='function')return;
const DK=window.TLGV_DANGKY;
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const f=x=>{const r=Math.round(x*10)/10;return String(Object.is(r,-0)?0:r)};
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));
const RAD=Math.PI/180;
const SVG=(w,h,b)=>{w=Math.ceil(w);h=Math.ceil(h);return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Arial, sans-serif" font-size="14"><rect width="${w}" height="${h}" fill="#fff"/>${b}</svg>`};
const TW=(s,c=14)=>{let w=0;for(const ch of String(s))w+=/\s/.test(ch)?.3:/[MWmw]/.test(ch)?.85:/[A-ZĐÔÂ]/.test(ch)?.68:/[ilj.,:;'!|()]/.test(ch)?.3:/[−+=<>×·]/.test(ch)?.6:.56;return w*c};
const TX=(x,y,s,o={})=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${f(o.c||14)}" fill="${o.m||'#000'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic"':''}${o.r!=null?` transform="rotate(${f(o.r)} ${f(x)} ${f(y)})"`:''}>${E(s)}</text>`;
const NM=(x,y,s,a='middle',m='#000',c=16)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" font-size="${f(c)}" fill="${m}" font-family="Times New Roman, serif" font-style="italic">${E(s)}</text>`;
const L=(x1,y1,x2,y2,m='#000',w=1.6,ex='')=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${m}" stroke-width="${w}"${ex?' '+ex:''}/>`;
const NET='stroke-dasharray="5 4"',CHAM='stroke-dasharray="2 3"';
const MUI=(x1,y1,x2,y2,m='#000',w=1.4,h=8)=>{const a=Math.atan2(y2-y1,x2-x1);return L(x1,y1,x2-Math.cos(a)*h*.6,y2-Math.sin(a)*h*.6,m,w)+`<polygon points="${f(x2)},${f(y2)} ${f(x2-h*Math.cos(a-.38))},${f(y2-h*Math.sin(a-.38))} ${f(x2-h*Math.cos(a+.38))},${f(y2-h*Math.sin(a+.38))}" fill="${m}"/>`};
const MUI2=(x1,y1,x2,y2,m='#000',w=1.2,h=7)=>{const mx=(x1+x2)/2,my=(y1+y2)/2;return MUI(mx,my,x1,y1,m,w,h)+MUI(mx,my,x2,y2,m,w,h)};
const DOT=(x,y,m='#000',r=3)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${m}"/>`;
const PG=(pts,fill='none',st='#000',w=1.6,ex='')=>`<polygon points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"${ex?' '+ex:''}/>`;
const HCN=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
/* dấu góc vuông tại (x,y), hai hướng đơn vị (u1,u2) */
const VG=(x,y,u1,u2,s=8,m='#000')=>`<polyline points="${f(x+u1[0]*s)},${f(y+u1[1]*s)} ${f(x+u1[0]*s+u2[0]*s)},${f(y+u1[1]*s+u2[1]*s)} ${f(x+u2[0]*s)},${f(y+u2[1]*s)}" fill="none" stroke="${m}" stroke-width="1.1"/>`;
const MAU={do:'#e53935',xanh:'#29b6f6',xanhdam:'#1e88e5',xanhnhat:'#bbdefb',vang:'#fdd835',luc:'#66bb6a',lucnhat:'#c8e6c9',cam:'#fb8c00',hong:'#f8bbd0',tim:'#8e24aa',den:'#424242',nau:'#8d6e63',xam:'#bdbdbd',trang:'#ffffff'};
const mau=(t,d)=>{t=String(t||'').trim().toLowerCase();return MAU[t]||(/^#[0-9a-f]{3}([0-9a-f]{3})?$/.test(t)?t:d)};
const soN=s=>{s=String(s==null?'':s).trim().replace(',','.');return /^\d{1,5}(\.\d{1,3})?$/.test(s)?+s:NaN};
const vn=x=>{if(!isFinite(x))return '?';const s=String(Math.round(x*1000)/1000);const [i,d]=s.split('.');return i.replace(/\B(?=(\d{3})+(?!\d))/g,' ')+(d?','+d:'')};
const DV=s=>/^(mm|cm|dm|m|km)$/.test(String(s||''))?String(s):'';
const tuyChon=arr=>{const o={_:[]};arr.forEach(x=>{x=String(x).trim();if(!x)return;const m=/^([a-z]+)=(.*)$/.exec(x);if(m)o[m[1]]=m[2];else if(/^[a-z_]+$/.test(x))o[x]=true;else o._.push(x)});return o};
/* kích thước: "20" | "20?" (ghi ?) | "20-" (không ghi) */
const KT=t=>{const m=/^\s*(\d{1,5}(?:[.,]\d{1,3})?)\s*([?-]?)\s*$/.exec(String(t==null?'':t));if(!m)return null;const v=+m[1].replace(',','.');if(!(v>0))return null;return {v,nh:m[2]==='?'?'?':m[2]==='-'?'':vn(v)}};
const NH=(k,dv)=>!k||k.nh===''?'':k.nh==='?'?'?':k.nh+(dv?' '+dv:'');
/* dòng công thức: chữ cái đơn in nghiêng, "1/2" viết dọc; y = đường chân chữ, neo trái */
function CT(x,y,str,c=15,m='#000'){let s='',cx=x;const tk=String(str).match(/\d+\/\d+|[A-Za-z]|\d+(?:,\d+)?|[^A-Za-z\d]+/g)||[];
 tk.forEach(t=>{if(/^\d+\/\d+$/.test(t)){const [a,b]=t.split('/'),cc=c*.86,w=Math.max(TW(a,cc),TW(b,cc))+4;s+=TX(cx+w/2,y-c*.48,a,{c:cc,m})+L(cx,y-c*.3,cx+w,y-c*.3,m,1.1)+TX(cx+w/2,y+c*.62,b,{c:cc,m});cx+=w+2}
  else if(/^[A-Za-z]$/.test(t)){s+=NM(cx,y,t,'start',m,c+2);cx+=TW(t,c+2)*.82+1.5}
  else{s+=`<text x="${f(cx)}" y="${f(y)}" font-size="${c}" fill="${m}" xml:space="preserve">${E(t)}</text>`;cx+=TW(t,c)}});
 return {s,w:cx-x}}
const ctRong=(str,c)=>CT(0,0,str,c).w;

/* ============================================================
   @img:s6_congthuc:<vuong|hcn|thang|hbh|thoi|tg>,…[:cv|dt][:ghichu=0]
   — Thẻ công thức chu vi (C) – diện tích (S) kiểu khung SGK: hình nhỏ có nhãn chữ cạnh (a, b, c, d, h, m),
     đường cao nét đứt có dấu góc vuông, hình thoi có HCN bao nét đứt ghi hai đường chéo a, b.
     Ghép 1–5 thẻ trên một hàng. cv = chỉ công thức chu vi, dt = chỉ diện tích; ghichu=0 ẩn dòng chú thích.
   ============================================================ */
 const THE={
  vuong:{ten:'Hình vuông',C:'C = 4a',S:'S = a²',ve:(cx,cy)=>{const a=58;return PG(HCN(cx-a/2,cy-a/2,a,a),'#f8bbd0','#d81b60',1.6)+NM(cx-a/2-7,cy+5,'a','end')}},
  hcn:{ten:'Hình chữ nhật',C:'C = 2(a + b)',S:'S = ab',ve:(cx,cy)=>{const w=104,h=54;return PG(HCN(cx-w/2,cy-h/2,w,h),'#bbdefb','#1e88e5',1.6)+NM(cx-w/2-7,cy+5,'a','end')+NM(cx,cy+h/2+17,'b')}},
  thang:{ten:'Hình thang',C:'C = a + b + c + d',S:'S = 1/2(a + b)h',ve:(cx,cy)=>{const y1=cy-30,y2=cy+30,P=[[cx-34,y1],[cx+26,y1],[cx+62,y2],[cx-62,y2]],xh=cx-14;
   return PG(P,'#fff','#000',1.6)+L(xh,y1,xh,y2,'#000',1.2,NET)+VG(xh,y2,[1,0],[0,-1],7)+NM(xh+5,cy+4,'h','start',undefined,15)+NM(cx-4,y1-6,'a')+NM(cx,y2+17,'b')+NM(cx-52,cy-2,'c','end')+NM(cx+48,cy-2,'d','start')}},
  hbh:{ten:'Hình bình hành',C:'C = 2(a + b)',S:'S = ah',ve:(cx,cy)=>{const y1=cy-30,y2=cy+30,P=[[cx-28,y1],[cx+62,y1],[cx+28,y2],[cx-62,y2]],xh=cx-28;
   return PG(P,'#c8e6c9','#2e7d32',1.6)+L(xh,y1,xh,y2,'#000',1.2,NET)+VG(xh,y2,[1,0],[0,-1],7)+NM(xh+5,cy+4,'h','start',undefined,15)+NM(cx-17,y2+17,'a')+NM(cx-50,cy-2,'b','end')}},
  thoi:{ten:'Hình thoi',C:'C = 4m',S:'S = 1/2ab',ve:(cx,cy)=>{const a=56,b=30,P=[[cx-a,cy],[cx,cy-b],[cx+a,cy],[cx,cy+b]];
   return PG(HCN(cx-a,cy-b,2*a,2*b),'none','#1e88e5',1.1,NET)+PG(P,'#fff','#000',1.6)+L(cx-a,cy,cx+a,cy,'#000',1.1)+L(cx,cy-b,cx,cy+b,'#000',1.1)+NM(cx-a/2-6,cy-b/2-5,'m','end',undefined,15)
    +MUI2(cx-a,cy+b+8,cx+a,cy+b+8,'#1e88e5')+NM(cx,cy+b+23,'a')+MUI2(cx+a+9,cy-b,cx+a+9,cy+b,'#1e88e5')+NM(cx+a+15,cy+5,'b','start')}},
  tg:{ten:'Hình tam giác',C:'C = a + b + c',S:'S = 1/2ah',ve:(cx,cy)=>{const y1=cy-32,y2=cy+30,P=[[cx-12,y1],[cx+56,y2],[cx-56,y2]];
   return PG(P,'#ffe0b2','#ef6c00',1.6)+L(cx-12,y1,cx-12,y2,'#000',1.2,NET)+VG(cx-12,y2,[1,0],[0,-1],7)+NM(cx-7,cy+6,'h','start',undefined,15)+NM(cx,y2+17,'a')+NM(cx-38,cy-4,'b','end')+NM(cx+26,cy-4,'c','start')}}};
 DK('s6_congthuc',(p)=>{const o=tuyChon(p.slice(1));const ds=String(p[0]||'').split(',').map(x=>x.trim().toLowerCase()).filter(x=>THE[x]).slice(0,5);if(!ds.length)return '';
  const coC=!o.dt||o.cv,coS=!o.cv||o.dt;const cw=178,top=14,shH=118;let s='';
  const dongH=t=>/\//.test(t)?36:26;let hMax=0;
  ds.forEach((k,i)=>{const T=THE[k],x0=16+i*cw,cx=x0+cw/2;s+=T.ve(cx,top+shH/2+2);let y=top+shH+18;
   s+=TX(cx,y,T.ten,{c:14,i:1});y+=10;
   [coC?T.C:null,coS?T.S:null].filter(Boolean).forEach(t=>{const h=dongH(t);y+=h-(/\//.test(t)?6:4);const w=ctRong(t,15);s+=CT(cx-w/2,y,t,15).s;y+=/\//.test(t)?8:0});
   hMax=Math.max(hMax,y)});
  const W=32+ds.length*cw,Hp=hMax+14;
  let bg=`<rect x="6" y="4" width="${W-12}" height="${f(Hp-4)}" rx="12" fill="#fff8d6" stroke="#f3d27a" stroke-width="1.2"/>`;
  for(let i=1;i<ds.length;i++)bg+=L(16+i*cw,top+10,16+i*cw,Hp-12,'#e0c46c',1);
  let H=Hp+6;if(o.ghichu!=='0'){const t='(Kí hiệu C là chu vi, S là diện tích của hình)';s+=TX(W-14,H+12,coC&&coS?t:coC?'(Kí hiệu C là chu vi của hình)':'(Kí hiệu S là diện tích của hình)',{a:'end',c:12,i:1});H+=22}
  return SVG(W,H,bg+s)});

/* ============================================================
   @img:s6_hinhghep:<kiểu>:… — hình ghép / khoét có ghi kích thước (thêm :dv=<cm|m|…> , mặc định m)
   • hcn_thang:<đáy nhỏ>:<cao thang>:<dài HCN>:<rộng HCN> — hình thang cân đặt trên HCN (đáy lớn = dài HCN),
       mũi tên đo chiều cao phần thang ở bên trái (SGK tr.91 LT1③).
   • khoet:<ngoài>:<trong>[:vt=day|giua][:to=<màu>] — hình lớn chứa hình nhỏ, phần còn lại tô màu.
       ngoài = hcn,<dài>,<rộng> | vuong,<cạnh> | thang,<đáy lớn>,<đáy nhỏ>,<cao> ; trong = hcn,<rộng>,<cao> | vuong,<cạnh>
   • thoi_trong:<dài>:<rộng>:<k 1–6>[:canh|canh=?][:to=<màu>] — HCN chứa k hình thoi đỉnh ở trung điểm các cạnh ô;
       canh = ghi độ dài cạnh hình thoi (tự tính √((dài/2k)²+(rộng/2)²)).
   • matbang:<Tên>,<x>,<y>,<rộng>,<cao>;…[:kt] — mặt bằng chia phòng (gốc trên trái, đơn vị dv), ghi "a × b" trong phòng;
       kt = ghi tổng chiều dài, chiều rộng bên ngoài. Tối đa 8 phòng.
   • bacthang:<p6,x3,…> — đa giác có các cạnh vuông góc, đi lần lượt p(phải) t(trái) l(lên) x(xuống) + độ dài;
       hậu tố ? ghi "?", - không ghi; tự khép nếu điểm cuối thẳng hàng với điểm đầu.
   Mọi kích thước ghi "20?" để ghi '?', "20-" để không ghi.
   ============================================================ */
 const TO_NEN='#c8e6c9',TO_VIEN='#2e7d32';
 function hcnThang(a,dv){const b=KT(a[0]),h=KT(a[1]),D=KT(a[2]),R=KT(a[3]);if(!b||!h||!D||!R||b.v>=D.v)return '';
  const k=Math.min(360/D.v,240/(h.v+R.v)),Dp=D.v*k,bp=b.v*k,hp=Math.max(h.v*k,24),Rp=Math.max(R.v*k,24);if((h.v+R.v)*k<40||Dp<60)return '';
  const lw=Math.max(TW(NH(h,dv),13),TW(NH(R,dv),13));const x0=Math.max(70,lw+44),y0=30,yJ=y0+hp,yB=yJ+Rp,tl=x0+(Dp-bp)/2;
  let s=PG([[tl,y0],[tl+bp,y0],[x0+Dp,yJ],[x0,yJ]],'#fff3e0','none',0)+PG(HCN(x0,yJ,Dp,Rp),'#e3f2fd','none',0);
  s+=PG([[tl,y0],[tl+bp,y0],[x0+Dp,yJ],[x0+Dp,yB],[x0,yB],[x0,yJ]],'none','#000',1.8)+L(x0,yJ,x0+Dp,yJ,'#000',1.2,CHAM);
  s+=L(tl,y0,x0-30,y0,'#000',1,CHAM)+MUI2(x0-22,y0,x0-22,yJ)+TX(x0-28,(y0+yJ)/2+5,NH(h,dv),{a:'end',c:13});
  s+=TX(x0-8,(yJ+yB)/2+5,NH(R,dv),{a:'end',c:13})+TX(tl+bp/2,y0-8,NH(b,dv),{c:13})+TX(x0+Dp/2,yB+18,NH(D,dv),{c:13});
  return SVG(x0+Dp+30,yB+30,s)}
 function khoet(a,o,dv){const ng=String(a[0]||'').split(','),tr=String(a[1]||'').split(',');const to=mau(o.to,TO_NEN);
  const loai=ng[0],li=tr[0];let Wu,Hu,B,bb,hh;
  if(loai==='hcn'){B=KT(ng[1]);hh=KT(ng[2]);if(!B||!hh)return '';Wu=B.v;Hu=hh.v}
  else if(loai==='vuong'){B=KT(ng[1]);if(!B)return '';hh=B;Wu=Hu=B.v}
  else if(loai==='thang'){B=KT(ng[1]);bb=KT(ng[2]);hh=KT(ng[3]);if(!B||!bb||!hh||bb.v>=B.v)return '';Wu=B.v;Hu=hh.v}else return '';
  let iw,ih;if(li==='hcn'){iw=KT(tr[1]);ih=KT(tr[2])}else if(li==='vuong'){iw=KT(tr[1]);ih=iw}else return '';if(!iw||!ih)return '';
  const vt=o.vt==='giua'||o.vt==='day'?o.vt:(loai==='thang'?'day':'giua');
  const yfbTop=vt==='day'?ih.v:(Hu+ih.v)/2,rongTai=y=>loai==='thang'?B.v-(B.v-bb.v)*y/Hu:Wu;
  if(ih.v>=Hu||iw.v>=rongTai(yfbTop)-1e-9)return '';
  const k=Math.min(380/Wu,230/Hu),Wp=Wu*k,Hp=Hu*k,y0=34;if(Wp<50||Hp<40)return '';
  const wl=NH(iw,dv),hl=NH(ih,dv),iwp=Math.max(iw.v*k,12),ihp=Math.max(ih.v*k,12),ix0=(Wp-iwp)/2;
  /* hình nhỏ (sau khi nới cỡ tối thiểu) vẫn phải nằm trong hình lớn */
  if(ihp>Hp-4)return '';{const yTop=vt==='day'?ihp:(Hp+ihp)/2,rong=loai==='thang'?Wp-(Wp-bb.v*k)*yTop/Hp:Wp;if(iwp>rong-4)return ''}
  const tlx=loai==='thang'?(Wp-bb.v*k)/2:0,ngoaiCao=loai==='thang'&&ix0<tlx+TW(NH(hh,dv),13)+14;
  const x0=Math.max(64,TW(NH(hh,dv),13)+(ngoaiCao?40:24));let P;
  if(loai==='thang'){const bp=bb.v*k,tl=x0+(Wp-bp)/2;P=[[tl,y0],[tl+bp,y0],[x0+Wp,y0+Hp],[x0,y0+Hp]]}else P=HCN(x0,y0,Wp,Hp);
  const ix=x0+ix0,iy=vt==='day'?y0+Hp-ihp:y0+(Hp-ihp)/2;
  let s=PG(P,to,TO_VIEN,1.8)+PG(HCN(ix,iy,iwp,ihp),'#fff','#000',1.6);
  if(loai==='thang'){const tl=P[0][0];s+=TX((P[0][0]+P[1][0])/2,y0-8,NH(bb,dv),{c:13});
   if(ngoaiCao)s+=L(tl,y0,x0-30,y0,'#000',1,CHAM)+MUI2(x0-22,y0,x0-22,y0+Hp)+TX(x0-28,y0+Hp/2+5,NH(hh,dv),{a:'end',c:13});
   else s+=L(tl,y0,tl,y0+Hp,'#000',1.1,NET)+VG(tl,y0+Hp,[1,0],[0,-1],7)+TX(tl+5,y0+Hp/2+5,NH(hh,dv),{a:'start',c:13})}
  else s+=TX(x0+Wp/2,y0-8,NH(B,dv),{c:13})+TX(x0-8,y0+Hp/2+5,NH(hh,dv),{a:'end',c:13});
  if(loai==='thang'){s+=MUI2(x0,y0+Hp+12,x0+Wp,y0+Hp+12)+`<rect x="${f(x0+Wp/2-TW(NH(B,dv),13)/2-4)}" y="${f(y0+Hp+4)}" width="${f(TW(NH(B,dv),13)+8)}" height="16" fill="#fff"/>`+TX(x0+Wp/2,y0+Hp+17,NH(B,dv),{c:13})}
  /* nhãn hình nhỏ: ghi bên trong nếu đủ chỗ, không thì ghi sát bên ngoài (trên và phải) */
  if(iwp>=Math.max(TW(wl,12),TW(hl,12))*2+12&&ihp>=44)s+=TX(ix+iwp/2,iy+15,wl,{c:12})+TX(ix+iwp-4,iy+ihp/2+5,hl,{a:'end',c:12});
  else s+=TX(ix+iwp/2,iy-5,wl,{c:12})+TX(ix+iwp+4,iy+ihp/2+4,hl,{a:'start',c:12});
  return SVG(x0+Wp+30,y0+Hp+(loai==='thang'?30:24),s)}
 function thoiTrong(a,o,dv){const D=KT(a[0]),R=KT(a[1]),n=parseInt(a[2],10);if(!D||!R||!(n>=1&&n<=6))return '';
  const k=Math.min(400/D.v,230/R.v),Dp=D.v*k,Rp=R.v*k,x0=Math.max(56,TW(NH(R,dv),13)+20),y0=32,cw=Dp/n,to=o.to?mau(o.to,'none'):'none';if(Rp<30||cw<20)return '';let Hx=0;
  let s=PG(HCN(x0,y0,Dp,Rp),'#fff','#000',1.8);
  for(let i=0;i<n;i++){const xl=x0+i*cw;s+=PG([[xl+cw/2,y0],[xl+cw,y0+Rp/2],[xl+cw/2,y0+Rp],[xl,y0+Rp/2]],to,'#000',1.5)}
  s+=TX(x0+Dp/2,y0-9,NH(D,dv),{c:13,m:'#1565c0'})+TX(x0-8,y0+Rp/2+5,NH(R,dv),{a:'end',c:13,m:'#1565c0'});
  if(o.canh){const c=Math.hypot(D.v/(2*n),R.v/2),r=Math.round(c*100)/100,t=o.canh==='?'?'?':(Math.abs(c-r)<1e-9?'':'≈ ')+vn(r)+(dv?' '+dv:'');
   const ang=Math.atan2(-Rp/2,cw/2)/RAD,mx=x0+cw/4,my=y0+Rp/4,nl=Math.hypot(cw/2,Rp/2),px=-Rp/2/nl,py=-cw/2/nl;
   if(TW(t,12)+10<=nl)s+=TX(mx+px*5,my+py*5,t,{c:12,m:'#1565c0',r:ang});
   else{s+=TX(x0+Dp/2,y0+Rp+20,'Cạnh hình thoi: '+t,{c:12,m:'#1565c0'});Hx=18}}
  return SVG(x0+Dp+24,y0+Rp+22+Hx,s)}
 function matBang(a,o,dv){const ds=String(a[0]||'').split(';').map(x=>x.split(',').map(y=>y.trim())).filter(x=>x.length===5).slice(0,8);if(!ds.length)return '';
  const R=[];for(const d of ds){const [t,x,y,w,h]=[d[0],soN(d[1]),soN(d[2]),soN(d[3]),soN(d[4])];if(!(x>=0&&y>=0&&w>0&&h>0)||t.length>28)return '';R.push({t,x,y,w,h})}
  const Wu=Math.max(...R.map(r=>r.x+r.w)),Hu=Math.max(...R.map(r=>r.y+r.h)),k=Math.min(440/Wu,280/Hu),x0=o.kt?52:18,y0=o.kt?32:16;if(Wu*k<60||Hu*k<40)return '';let s='';
  R.forEach(r=>{const X=x0+r.x*k,Y=y0+r.y*k,W=r.w*k,H=r.h*k;s+=PG(HCN(X,Y,W,H),'#fff','#000',1.8);
   const kt=vn(Math.min(r.w,r.h))+' × '+vn(Math.max(r.w,r.h));let c=13;while(c>9&&Math.max(TW(r.t,c),TW(kt,c))>W-6)c--;
   const ten=TW(r.t,c)>W-6?(()=>{let z=[...r.t];while(z.length>1&&TW(z.join('')+'…',c)>W-6)z.pop();return z.join('')+'…'})():r.t;
   if(W<26||H<14){}else if(H>=2.3*c+6)s+=TX(X+W/2,Y+H/2-2,ten,{c,m:'#2e7d32'})+TX(X+W/2,Y+H/2+c+1,kt,{c,m:'#2e7d32'});else s+=TX(X+W/2,Y+H/2+c*.36,ten+' '+kt,{c:Math.min(c,10),m:'#2e7d32'})});
  if(o.kt)s+=MUI2(x0,y0-14,x0+Wu*k,y0-14,'#555')+`<rect x="${f(x0+Wu*k/2-24)}" y="${f(y0-23)}" width="48" height="16" fill="#fff"/>`+TX(x0+Wu*k/2,y0-10,vn(Wu)+(dv?' '+dv:''),{c:13})
   +MUI2(x0-14,y0,x0-14,y0+Hu*k,'#555')+TX(x0-20,y0+Hu*k/2+5,vn(Hu)+(dv?' '+dv:''),{c:13,a:'middle',r:-90});
  return SVG(x0+Wu*k+18,y0+Hu*k+18,s)}
 /* đa giác bậc thang: trả {P (đơn vị), nh: nhãn từng cạnh} hoặc null */
 function bacPath(str){const tk=String(str||'').split(',').map(x=>x.trim()).filter(Boolean);if(tk.length<3||tk.length>20)return null;
  let x=0,y=0;const P=[[0,0]],nh=[];for(const t of tk){const m=/^([ptlx])(\d{1,4}(?:\.\d{1,2})?)([?-]?)$/.exec(t);if(!m)return null;const v=+m[2];if(!(v>0))return null;
   if(m[1]==='p')x+=v;else if(m[1]==='t')x-=v;else if(m[1]==='l')y-=v;else y+=v;P.push([x,y]);nh.push(m[3]==='?'?'?':m[3]==='-'?'':vn(v))}
  const e=(a,b)=>Math.abs(a-b)<1e-9;if(e(x,0)&&e(y,0))P.pop();else if(e(x,0)||e(y,0))nh.push('');else return null;
  const n=P.length;let A=0;for(let i=0;i<n;i++){const [a,b]=P[i],[c,d]=P[(i+1)%n];A+=a*d-c*b}
  /* các cạnh không được cắt nhau */
  for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;const [p1,p2]=[P[i],P[(i+1)%n]],[q1,q2]=[P[j],P[(j+1)%n]];
   const ox=Math.max(Math.min(p1[0],p2[0]),Math.min(q1[0],q2[0]))<=Math.min(Math.max(p1[0],p2[0]),Math.max(q1[0],q2[0]))+1e-9,oy=Math.max(Math.min(p1[1],p2[1]),Math.min(q1[1],q2[1]))<=Math.min(Math.max(p1[1],p2[1]),Math.max(q1[1],q2[1]))+1e-9;if(ox&&oy)return null}
  if(Math.abs(A)<1e-9)return null;return {P,nh,dt:Math.abs(A)/2,cv:P.reduce((t,p,i)=>t+Math.hypot(P[(i+1)%n][0]-p[0],P[(i+1)%n][1]-p[1]),0)}}
 function bacThang(a,o,dv){const B=bacPath(a[0]);if(!B)return '';const xs=B.P.map(p=>p[0]),ys=B.P.map(p=>p[1]),mx=Math.min(...xs),my=Math.min(...ys),Wu=Math.max(...xs)-mx,Hu=Math.max(...ys)-my;
  const k=Math.min(400/Wu,250/Hu),x0=56,y0=30,Q=B.P.map(p=>[x0+(p[0]-mx)*k,y0+(p[1]-my)*k]);
  /* cạnh quá ngắn so với hình → nhãn chồng nhau: từ chối */
  if(Q.some((p,i)=>{const q=Q[(i+1)%Q.length];return Math.hypot(q[0]-p[0],q[1]-p[1])<14}))return '';const to=o.to?mau(o.to,'none'):'#fff';
  const trong=(x,y)=>{let c=false;for(let i=0,j=Q.length-1;i<Q.length;j=i++){const [xi,yi]=Q[i],[xj,yj]=Q[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
  let s=PG(Q,to,'#000',1.8);
  Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length],t=B.nh[i];if(!t)return;const mxp=(p[0]+q[0])/2,myp=(p[1]+q[1])/2,ngang=Math.abs(p[1]-q[1])<1e-6;
   let nx=ngang?0:1,ny=ngang?1:0;if(trong(mxp+nx*4,myp+ny*4)){nx=-nx;ny=-ny}const lab=t==='?'?'?':t+(dv?' '+dv:'');
   if(ngang)s+=TX(mxp,myp+(ny>0?16:-6),lab,{c:13});else s+=TX(mxp+(nx>0?6:-6),myp+5,lab,{c:13,a:nx>0?'start':'end'})});
  return SVG(x0+Wu*k+60,y0+Hu*k+30,s)}
 DK('s6_hinhghep',(p)=>{const kieu=p[0],o=tuyChon(p.slice(1)),dv=o.dv==null?'m':DV(o.dv),a=o._;
  if(kieu==='hcn_thang')return hcnThang(a,dv);if(kieu==='khoet')return khoet(a,o,dv);if(kieu==='thoi_trong')return thoiTrong(a,o,dv);
  if(kieu==='matbang')return matBang(a,o,dv);if(kieu==='bacthang')return bacThang(a,o,dv);return ''});

/* ============================================================
   @img:s6_vuon:<dài>:<rộng>:<vien|chuthap|khong>:<rộng lối>[:cong=<tỉ lệ, vd 1/3>][:dv=m][:an=dai,rong,loi]
   — Mảnh vườn HCN có lối đi: vien = lối đi viền sát bốn cạnh (thuộc đất vườn), chuthap = hai lối đi chữ thập
     qua giữa vườn; phần trồng cây tô xanh nhạt. khong = chỉ có hàng rào. cong = cổng ở cạnh dưới (nét chấm)
     dài bằng <tỉ lệ> × chiều dài. an = ẩn nhãn (dài, rộng, lối). Kích thước có thể ghi "25?" để hỏi.
     Diện tích trồng: vien (d−2w)(r−2w); chuthap (d−w)(r−w). Hàng rào có cổng: 2(d+r) − cổng.
   ============================================================ */
 DK('s6_vuon',(p)=>{const D=KT(p[0]),R=KT(p[1]),kieu=p[2],o=tuyChon(p.slice(4)),dv=o.dv==null?'m':DV(o.dv);if(!D||!R||!/^(vien|chuthap|khong)$/.test(kieu||''))return '';
  const w=kieu==='khong'?{v:0,nh:''}:KT(p[3]);if(!w)return '';const an=new Set(String(o.an||'').split(','));
  if(kieu==='vien'&&w.v*2>=Math.min(D.v,R.v))return '';if(kieu==='chuthap'&&w.v>=Math.min(D.v,R.v)/2)return '';
  const k=Math.min(380/D.v,250/R.v),Dp=D.v*k,Rp=R.v*k,x0=Math.max(56,TW(NH(R,dv),13)+22),y0=34;if(Dp<60||Rp<60)return '';let wp=w.v*k;if(kieu!=='khong')wp=Math.max(wp,7);
  const TRONG='#cfe8fb',VT='#7cb7e6';let s='';
  if(kieu==='vien'){s+=PG(HCN(x0,y0,Dp,Rp),'#fff','#000',1.8)+PG(HCN(x0+wp,y0+wp,Dp-2*wp,Rp-2*wp),TRONG,VT,1.2);
   if(!an.has('loi')){const t=NH(w,dv),xa=x0+wp+16,ya=y0+wp+16;s+=L(xa,y0,xa,y0+wp,'#555',1)+L(xa-3,y0,xa+3,y0,'#555',1)+L(xa-3,y0+wp,xa+3,y0+wp,'#555',1)+TX(xa+5,y0+wp+11,t,{a:'start',c:10.5})
    +L(x0,ya,x0+wp,ya,'#555',1)+L(x0,ya-3,x0,ya+3,'#555',1)+L(x0+wp,ya-3,x0+wp,ya+3,'#555',1)+TX(x0+wp+2,ya+12,t,{a:'start',c:10.5})}}
  else if(kieu==='chuthap'){const a=(Dp-wp)/2,b=(Rp-wp)/2;s+=PG(HCN(x0,y0,Dp,Rp),'#fff','#000',1.8);
   [[x0,y0],[x0+a+wp,y0],[x0,y0+b+wp],[x0+a+wp,y0+b+wp]].forEach(([x,y])=>{s+=PG(HCN(x+2,y+2,a-4,b-4),TRONG,VT,1.2)});
   if(!an.has('loi'))s+=`<rect x="${f(x0+Dp/2-TW(NH(w,dv),12)/2-3)}" y="${f(y0+Rp/2-8)}" width="${f(TW(NH(w,dv),12)+6)}" height="16" fill="#fff"/>`+TX(x0+Dp/2,y0+Rp/2+4.5,NH(w,dv),{c:12})}
  else s+=PG(HCN(x0,y0,Dp,Rp),'#fff','#000',1.8);
  let yB=y0+Rp+22;
  if(o.cong){const m=/^(\d{1,3})(?:\/(\d{1,3}))?$/.exec(String(o.cong).replace(/\s/g,''));let t=m?(+m[1])/(m[2]?+m[2]:1):soN(o.cong);if(!(t>0&&t<1))t=0;
   if(t>0){const g=Dp*t,xe=Math.min(x0+Dp-8,x0+Dp*.9),xs=Math.max(x0+4,xe-g);s+=L(xs,y0+Rp,xe,y0+Rp,'#fff',3)+L(xs,y0+Rp,xe,y0+Rp,'#000',2.2,'stroke-dasharray="1.5 3.5" stroke-linecap="round"')+TX((xs+xe)/2,y0+Rp+15,'cổng',{c:11,m:'#555'});yB+=4}}
  if(!an.has('dai'))s+=TX(x0+Dp/2,y0-9,NH(D,dv),{c:13,m:'#1565c0'});
  if(!an.has('rong'))s+=TX(x0-8,y0+Rp/2+5,NH(R,dv),{a:'end',c:13,m:'#1565c0'});
  return SVG(x0+Dp+24,yB,s)});

/* ============================================================
   @img:s6_doixung:<hình,…>[:truc=0|1|tatca][:tam][:to=<màu>][:ten][:nhan=0]
   — Hình xét đối xứng (1–8 hình, ≤ 5 hình một hàng), nhãn a), b), … dưới mỗi hình (ten = ghi tên hình).
     truc=1 vẽ một trục (nét đứt, nhãn d), truc=tatca vẽ mọi trục; tam = đánh dấu tâm O (và đường chéo nét đứt
     với đa giác) — chỉ với hình có tâm đối xứng. to = tô lại màu chính.
     Thư viện: chữ in hoa A–Z, chữ số 0 8 (một chữ) hoặc một từ in hoa 2–6 chữ (SOS, VTV…);
     sao3…sao8, chongchong2…chongchong6, traitim, canhdieu, co3, co4, matcuoi, quat, muitenhinh,
     biển báo: camvao, cam, camdung, muiten, canhbao, haichieu, vongxuyen, covn;
     hình phẳng: tgdeu, vuong, hcn, thoi, hbh, lucgiac, thangcan, ngugiac, tron, doanthang.
     Số trục / có tâm hay không: window.TLGV_S6B2.dx('<hình>') → {truc, tam}.
   ============================================================ */
 const LV=new Set('AHIMOTUVWXY08'),LH=new Set('BCDEHIKOX08'),LC=new Set('HINOSXZ08');
 const sao=(n,R,r,m,st)=>{const P=[];for(let i=0;i<2*n;i++){const a=(-90+i*180/n)*RAD,rr=i%2?r:R;P.push([rr*Math.cos(a),rr*Math.sin(a)])}return PG(P,m,st||'none',st?1.4:0)};
 const dg=(n,R,a0)=>{const P=[];for(let i=0;i<n;i++){const a=(a0+i*360/n)*RAD;P.push([R*Math.cos(a),R*Math.sin(a)])}return P};
 const la=(rot,m)=>`<g transform="rotate(${rot})"><path d="M0,0 C-22,-8 -28,-32 -14,-36 C-5,-38 0,-31 0,-26 C0,-31 5,-38 14,-36 C28,-32 22,-8 0,0 Z" fill="${m}" stroke="#2e7d32" stroke-width="1.2"/></g>`;
 const canh=(n,m)=>{let s='';for(let i=0;i<n;i++)s+=`<g transform="rotate(${f(i*360/n)})"><path d="M0,0 L44,-11 C47,6 32,20 9,15 Z" fill="${m}" stroke="#b71c1c" stroke-width="1.1"/></g>`;return s+`<circle r="6" fill="#fff" stroke="#b71c1c" stroke-width="1.5"/>`};
 const BIEN_TG=`<polygon points="0,-44 47,37 -47,37" fill="#fdd835" stroke="#e53935" stroke-width="7" stroke-linejoin="round"/>`;
 const HINH={
  tgdeu:{ten:'Tam giác đều',ax:[90,30,150],tam:0,bac:3,ve:m=>PG(dg(3,48,-90),m||'#81d4fa','#0277bd')},
  vuong:{ten:'Hình vuông',ax:[0,90,45,135],tam:1,bac:4,cheo:[[-38,-38,38,38],[-38,38,38,-38]],ve:m=>PG(HCN(-38,-38,76,76),m||'#fff59d','#f9a825')},
  hcn:{ten:'Hình chữ nhật',ax:[0,90],tam:1,bac:2,cheo:[[-48,-30,48,30],[-48,30,48,-30]],ve:m=>PG(HCN(-48,-30,96,60),m||'#c5e1a5','#558b2f')},
  thoi:{ten:'Hình thoi',ax:[0,90],tam:1,bac:2,cheo:[[-50,0,50,0],[0,-32,0,32]],ve:m=>PG([[-50,0],[0,-32],[50,0],[0,32]],m||'#4fc3f7','#0277bd')},
  hbh:{ten:'Hình bình hành',ax:[],tam:1,bac:2,cheo:[[-50,28,50,-28],[-22,-28,22,28]],ve:m=>PG([[-22,-28],[50,-28],[22,28],[-50,28]],m||'#ff7043','#d84315')},
  lucgiac:{ten:'Lục giác đều',ax:[0,30,60,90,120,150],tam:1,bac:6,cheo:[0,60,120].map(a=>[46*Math.cos(a*RAD),46*Math.sin(a*RAD),-46*Math.cos(a*RAD),-46*Math.sin(a*RAD)]),ve:m=>PG(dg(6,46,0),m||'#f48fb1','#c2185b')},
  thangcan:{ten:'Hình thang cân',ax:[90],tam:0,bac:1,ve:m=>PG([[-26,-26],[26,-26],[48,26],[-48,26]],m||'#fff59d','#f9a825')},
  ngugiac:{ten:'Ngũ giác đều',ax:[90,162,54,126,18],tam:0,bac:5,ve:m=>PG(dg(5,46,-90),m||'#ce93d8','#7b1fa2')},
  tron:{ten:'Hình tròn',ax:[0,45,90,135],truc:Infinity,tam:1,bac:Infinity,ve:m=>`<circle r="44" fill="${m||'#66bb6a'}" stroke="#2e7d32" stroke-width="1.6"/>`},
  doanthang:{ten:'Đoạn thẳng',ax:[90,0],tam:1,bac:2,ve:()=>L(-46,0,46,0,'#000',2.2)+DOT(-46,0,'#000',3.2)+DOT(46,0,'#000',3.2)+NM(-46,-9,'A')+NM(46,-9,'B')},
  traitim:{ten:'Trái tim',ax:[90],tam:0,bac:1,ve:m=>`<path d="M0,42 C-30,18 -50,0 -46,-20 C-42,-40 -14,-44 0,-22 C14,-44 42,-40 46,-20 C50,0 30,18 0,42 Z" fill="${m||'#f8bbd0'}" stroke="#c2185b" stroke-width="1.5"/>`},
  canhdieu:{ten:'Cánh diều',ax:[90],tam:0,bac:1,ve:m=>PG([[0,-46],[34,-14],[0,46],[-34,-14]],m||'#8bc34a','#33691e')},
  co3:{ten:'Cỏ ba lá',ax:[90],tam:0,bac:1,ve:m=>`<g transform="translate(0,-8)"><path d="M0,0 L0,50" stroke="#2e7d32" stroke-width="5" stroke-linecap="round"/>`+la(0,m||'#66bb6a')+la(120,m||'#66bb6a')+la(240,m||'#66bb6a')+`</g>`},
  co4:{ten:'Cỏ bốn lá',ax:[0,90,45,135],tam:1,bac:4,ve:m=>la(0,m||'#66bb6a')+la(90,m||'#66bb6a')+la(180,m||'#66bb6a')+la(270,m||'#66bb6a')},
  matcuoi:{ten:'Mặt cười',ax:[90],tam:0,bac:1,ve:m=>`<circle r="44" fill="${m||'#ffee58'}" stroke="#f9a825" stroke-width="2"/><ellipse cx="-15" cy="-12" rx="5" ry="8" fill="#5d4037"/><ellipse cx="15" cy="-12" rx="5" ry="8" fill="#5d4037"/><path d="M-24,10 Q0,36 24,10" fill="none" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>`},
  quat:{ten:'Cánh quạt',ax:[0,90,45,135],tam:1,bac:4,ve:m=>[45,135,225,315].map(a=>`<g transform="rotate(${a})"><rect x="8" y="-8" width="40" height="16" rx="8" fill="${m||'#ffb74d'}" stroke="#e65100" stroke-width="1.5"/></g>`).join('')+`<circle r="11" fill="${m||'#ffb74d'}" stroke="#e65100" stroke-width="1.5"/>`},
  muitenhinh:{ten:'Mũi tên',ax:[0],tam:0,bac:1,ve:m=>PG([[-46,-12],[12,-12],[12,-28],[46,0],[12,28],[12,12],[-46,12]],m||'#a5d6a7','#2e7d32')},
  camvao:{ten:'Cấm đi ngược chiều',ax:[0,90],tam:1,bac:2,ve:m=>`<circle r="44" fill="${m||'#e53935'}"/><rect x="-31" y="-8" width="62" height="16" fill="#fff"/>`},
  cam:{ten:'Biển cấm',ax:[45,135],tam:1,bac:2,ve:m=>`<circle r="39" fill="#fff" stroke="${m||'#e53935'}" stroke-width="9"/>`+L(-27,-27,27,27,m||'#e53935',9)},
  camdung:{ten:'Cấm dừng và đỗ xe',ax:[0,90,45,135],tam:1,bac:4,ve:m=>`<circle r="40" fill="${m||'#1e88e5'}" stroke="#e53935" stroke-width="8"/>`+L(-27,-27,27,27,'#e53935',8)+L(-27,27,27,-27,'#e53935',8)},
  muiten:{ten:'Hướng đi phải theo',ax:[0],tam:0,bac:1,ve:m=>`<circle r="44" fill="${m||'#1e88e5'}"/>`+PG([[-28,-7],[6,-7],[6,-20],[29,0],[6,20],[6,7],[-28,7]],'#fff','none',0)},
  canhbao:{ten:'Biển nguy hiểm',ax:[90],tam:0,bac:1,ve:()=>BIEN_TG+`<rect x="-4" y="-16" width="8" height="30" rx="3" fill="#212121"/><circle cy="24" r="4.5" fill="#212121"/>`},
  haichieu:{ten:'Đường hai chiều',ax:[],tam:0,bac:1,ve:()=>BIEN_TG+MUI(-9,-14,-9,26,'#212121',4,12)+MUI(9,26,9,-14,'#212121',4,12)},
  vongxuyen:{ten:'Nơi giao nhau vòng xuyến',ax:[],tam:0,bac:3,ve:m=>{let s=`<circle r="44" fill="${m||'#1e88e5'}"/>`;for(let i=0;i<3;i++){const a0=(i*120-80)*RAD,a1=(i*120+5)*RAD,r=25,P=a=>[r*Math.cos(a),r*Math.sin(a)];const [x0,y0]=P(a0),[x1,y1]=P(a1);
   s+=`<path d="M${f(x0)},${f(y0)} A${r},${r} 0 0 1 ${f(x1)},${f(y1)}" fill="none" stroke="#fff" stroke-width="7"/>`;const t=[-Math.sin(a1),Math.cos(a1)],h=13,b=[x1+t[0]*h,y1+t[1]*h],nx=Math.cos(a1),ny=Math.sin(a1);s+=PG([[b[0],b[1]],[x1+nx*9,y1+ny*9],[x1-nx*9,y1-ny*9]],'#fff','none',0)}return s}},
  covn:{ten:'Lá cờ',ax:[90],tam:0,bac:1,ve:m=>PG(HCN(-48,-32,96,64),m||'#e53935','none',0)+`<g transform="translate(0,2)">`+sao(5,20,8,'#ffeb3b')+`</g>`}};
 for(let n=3;n<=8;n++)HINH['sao'+n]={ten:'Ngôi sao '+n+' cánh',ax:Array.from({length:n},(_,i)=>90+i*180/n),tam:n%2===0?1:0,bac:n,ve:m=>sao(n,46,n===4?15:n===3?14:19,m||'#e53935','#b71c1c')};
 for(let n=2;n<=6;n++)HINH['chongchong'+n]={ten:'Chong chóng '+['','','hai','ba','bốn','năm','sáu'][n]+' cánh',ax:[],tam:n%2===0?1:0,bac:n,ve:m=>canh(n,m||'#ef5350')};
 const chuDX=w=>{const a=[...w],pal=a.join('')===a.slice().reverse().join('');if(a.length===1){const c=a[0];return {truc:(LV.has(c)?1:0)+(LH.has(c)?1:0),tam:LC.has(c)?1:0,ax:[...(LV.has(c)?[90]:[]),...(LH.has(c)?[0]:[])]}}
  const v=pal&&a.every(c=>LV.has(c)),h=a.every(c=>LH.has(c)),t=pal&&a.every(c=>LC.has(c));return {truc:(v?1:0)+(h?1:0),tam:t?1:0,ax:[...(v?[90]:[]),...(h?[0]:[])]}};
 const dxTra=k=>{k=String(k||'').trim();if(HINH[k]){const h=HINH[k];return {ten:h.ten,truc:h.truc!=null?h.truc:h.ax.length,tam:!!h.tam,bac:h.bac}}
  if(/^[A-Z0-9]{1,6}$/.test(k)){const r=chuDX(k);return {ten:k,truc:r.truc,tam:!!r.tam,bac:r.tam?2:1}}return null};
 DK('s6_doixung',(p)=>{const o=tuyChon(p.slice(1));const ds=String(p[0]||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,8);if(!ds.length)return '';
  for(const k of ds)if(!HINH[k]&&!/^[A-Z]{1,6}$|^[08]$/.test(k))return '';
  const tc=o.truc==='tatca'?2:o.truc==='1'?1:0,m=o.to?mau(o.to,null):null,toanChu=ds.every(k=>!HINH[k]),coNhan=o.nhan!=='0'&&ds.length>1&&!toanChu||o.ten;
  const o2=o.ten?20:0,cells=ds.map((k,idx)=>{if(HINH[k])return {k,idx,w:Math.max(132,o.ten?TW('a) '+HINH[k].ten,13)+14:0)};const c=k.length===1?92:Math.max(46,Math.min(80,300/k.length));return {k,idx,w:Math.max(TW(k,c)*1.18+34,o.ten?TW('a) '+k,13)+14:0),c}});
  /* xuống hàng theo số ô (≤ 5 hình, ≤ 8 chữ) và theo bề rộng (≤ 740 px) */
  const perRow=toanChu?8:5,rows=[];{let r=[],w=0;cells.forEach(c=>{if(r.length&&(r.length>=perRow||w+c.w+8>740)){rows.push(r);r=[];w=0}r.push(c);w+=c.w+8});if(r.length)rows.push(r)}
  const ch=128+(coNhan?24:0);let s='',W=0;
  rows.forEach((r,ri)=>{let x=14;r.forEach((c,ci)=>{const cx=x+c.w/2,cy=14+ri*ch+62,idx=c.idx;let ax=[],tam=0,cheo=null,g='';
    if(HINH[c.k]){const h=HINH[c.k];g=h.ve(m);ax=h.ax;tam=h.tam;cheo=h.cheo}
    else{const r2=chuDX(c.k);ax=r2.ax;tam=r2.tam;g=`<text x="0" y="${f(c.c*.358)}" text-anchor="middle" font-size="${f(c.c)}" font-weight="bold" fill="${m||'#1e88e5'}">${E(c.k)}</text>`}
    s+=`<g transform="translate(${f(cx)},${f(cy)})">`+g;
    const Lx=HINH[c.k]?58:c.w/2-9;
    const veTruc=(a,nh)=>{const ca=Math.cos(a*RAD),sa=Math.sin(a*RAD),Ld=a===0?Lx:58;let t=L(-Ld*ca,-Ld*sa,Ld*ca,Ld*sa,'#d32f2f',1.5,NET);
     if(nh){const e=sa>0.01||(Math.abs(sa)<=0.01&&ca<0)?-1:1;t+=NM(e*Ld*ca+(Math.abs(sa)>0.5?8:4),e*Ld*sa+(Math.abs(sa)>0.5?6:-5),'d','start','#d32f2f',15)}return t};
    if(tc===1&&ax.length)s+=veTruc(ax[0],1);else if(tc===2)ax.forEach((a,i)=>{s+=veTruc(a,ax.length===1)});
    if(o.tam&&tam){if(cheo)cheo.forEach(q=>{s+=L(q[0],q[1],q[2],q[3],'#fff',1.4,'stroke-dasharray="4 3"')+L(q[0],q[1],q[2],q[3],'#37474f',1,'stroke-dasharray="4 3"')});
     s+=`<circle r="3.6" fill="#fdd835" stroke="#000" stroke-width="1.2"/>`+NM(7,16,'O','start','#000',15)}
    s+='</g>';
    if(coNhan){const nh=o.nhan==='0'?'':String.fromCharCode(97+idx)+')';const t=o.ten?(nh?nh+' ':'')+(HINH[c.k]?HINH[c.k].ten:c.k):nh;s+=TX(cx,14+ri*ch+62+62+(o.ten?4:2),t,{c:13})}
    x+=c.w+8});W=Math.max(W,x+6)});
  return SVG(W,14+rows.length*ch+(coNhan?0:6)+o2*0,s)});

/* ============================================================
   @img:s6_quay:<hình,…>:<góc,…>[:bang]
   — Quay hình quanh điểm O (góc là số độ, dương = theo chiều kim đồng hồ, âm = ngược chiều; 0 = vị trí đầu).
     Mỗi ô: hình gốc viền xanh mờ, hình sau khi quay tô màu, cung mũi tên chiều quay, điểm A đi theo hình.
     Hình: hinh2canh (chong chóng hai cánh), chongchong3, chongchong4, tron_A (hình tròn có điểm A), tgdeu, vuong, hbh.
     bang = dạng bảng hai hàng "Hình lúc đầu" / "Hình sau khi quay" (H5.7). Tối đa 5 ô (hình × góc).
     Hình có "chồng khít" với vị trí đầu không: window.TLGV_S6B2.quay('<hình>', góc) → true/false.
   ============================================================ */
 const QH={
  hinh2canh:{ten:'Chong chóng hai cánh',bac:2,A:[-10,-56],ve:(m,st)=>PG([[0,0],[-10,-56],[10,-56]],m,st,1.8)+PG([[0,0],[-10,56],[10,56]],m,st,1.8)},
  chongchong3:{ten:'Chong chóng ba cánh',bac:3,A:[44,-11],ve:(m,st)=>canhQ(3,m,st)},
  chongchong4:{ten:'Chong chóng bốn cánh',bac:4,A:[44,-11],ve:(m,st)=>canhQ(4,m,st)},
  tron_A:{ten:'Hình tròn',bac:Infinity,A:[-48,0],ve:(m,st)=>`<circle r="48" fill="${m}" stroke="${st}" stroke-width="1.8"/>`},
  tgdeu:{ten:'Tam giác đều',bac:3,A:dg(3,52,-90)[0],ve:(m,st)=>PG(dg(3,52,-90),m,st,1.8)},
  vuong:{ten:'Hình vuông',bac:4,A:[-38,-38],ve:(m,st)=>PG(HCN(-38,-38,76,76),m,st,1.8)},
  hbh:{ten:'Hình bình hành',bac:2,A:[-54,30],ve:(m,st)=>PG([[-22,-30],[54,-30],[22,30],[-54,30]],m,st,1.8)}};
 function canhQ(n,m,st){let s='';for(let i=0;i<n;i++)s+=`<g transform="rotate(${f(i*360/n)})"><path d="M0,0 L44,-11 C47,6 32,20 9,15 Z" fill="${m}" stroke="${st}" stroke-width="1.6"/></g>`;return s}
 const quayKhit=(k,g)=>{const h=QH[k];if(!h||!isFinite(g))return false;if(h.bac===Infinity)return true;const b=360/h.bac,r=((g%b)+b)%b;return r<1e-9||b-r<1e-9};
 const capQ=g=>g===0?'Vị trí ban đầu':Math.abs(g)===180?'Quay nửa vòng':Math.abs(g)===360?'Quay một vòng':'Quay '+Math.abs(g)+'°';
 function cung(cx,cy,R,a0,g,m='#333',d=''){if(!g)return '';const P=a=>[cx+R*Math.cos(a*RAD),cy+R*Math.sin(a*RAD)];let s='';const seg=Math.abs(g)>=359?2:1;
  for(let i=0;i<seg;i++){const s0=a0+g*i/seg,s1=a0+g*(i+1)/seg,[x0,y0]=P(s0),[x1,y1]=P(s1);s+=`<path d="M${f(x0)},${f(y0)} A${R},${R} 0 ${Math.abs(s1-s0)>180?1:0} ${g>0?1:0} ${f(x1)},${f(y1)}" fill="none" stroke="${m}" stroke-width="1.6"${d?' '+d:''}/>`}
  const ae=(a0+g)*RAD,[xe,ye]=P(a0+g),sg=g>0?1:-1,t=[-Math.sin(ae)*sg,Math.cos(ae)*sg],nx=Math.cos(ae),ny=Math.sin(ae),h=10;
  return s+PG([[xe+t[0]*h*.6,ye+t[1]*h*.6],[xe-t[0]*h*.5+nx*5,ye-t[1]*h*.5+ny*5],[xe-t[0]*h*.5-nx*5,ye-t[1]*h*.5-ny*5]],m,'none',0)}
 function oQuay(k,g,cx,cy,o){const h=QH[k],m=o.m||'#e53935',st=o.st||'#b71c1c';let s='';
  if(o.goc)s+=`<g transform="translate(${f(cx)},${f(cy)})" opacity=".6">`+h.ve('none','#1e88e5')+`</g>`;
  s+=`<g transform="translate(${f(cx)},${f(cy)}) rotate(${f(g)})">`+h.ve(m,st)+`</g>`;
  if(o.goc&&g)s+=`<g transform="translate(${f(cx)},${f(cy)})">`+h.ve('none','#1e88e5').replace(/stroke-width="1.8"/g,'stroke-width="1.6" stroke-dasharray="5 3"')+`</g>`;
  /* bán kính cung đủ xa để không đè chữ A (chữ A đặt cách điểm A 13 px ra ngoài) */
  if(g)s+=cung(cx,cy,Math.max(70,Math.round(Math.hypot(h.A[0],h.A[1])+22)),-60,g,'#333',o.cham?'stroke-dasharray="3 3"':'');
  const c=Math.cos(g*RAD),sn=Math.sin(g*RAD),[ax,ay]=h.A,X=cx+ax*c-ay*sn,Y=cy+ax*sn+ay*c,d=Math.hypot(X-cx,Y-cy)||1;
  s+=DOT(X,Y,'#000',2.8)+NM(X+(X-cx)/d*13,Y+(Y-cy)/d*13+5,'A','middle','#000',15);
  s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="3.4" fill="#fdd835" stroke="#000" stroke-width="1.1"/>`+NM(cx+7,cy+15,'O','start','#000',15);return s}
 DK('s6_quay',(p)=>{const o=tuyChon(p.slice(2));const hs=String(p[0]||'').split(',').map(x=>x.trim()).filter(Boolean);if(!hs.length||hs.some(k=>!QH[k]))return '';
  const gs=String(p[1]==null||p[1]===''?'180':p[1]).split(',').map(x=>x.trim());if(gs.some(x=>!/^-?\d{1,3}$/.test(x)))return '';const G=gs.map(Number);if(G.some(g=>Math.abs(g)>360))return '';
  const items=[];hs.forEach(k=>G.forEach(g=>items.push({k,g})));if(items.length>5)return '';const nhieuHinh=hs.length>1;
  /* chú thích 2 dòng: dòng 1 = tên hình (nhiều hình) hoặc góc quay; dòng 2 = góc quay (nhiều hình và nhiều góc) và chiều quay */
  const cap1=(it,i)=>nhieuHinh?String.fromCharCode(97+i)+') '+QH[it.k].ten:capQ(it.g);
  const cap2=(it,day)=>{const a=nhieuHinh&&G.length>1?capQ(it.g).toLowerCase():'',b=it.g<0?(day?'ngược chiều kim đồng hồ':'ngược chiều'):'';return a&&b?a+', '+b:a||(b?'('+b+')':'')};
  const co2=items.some(it=>cap2(it,1));
  const cw=200;let s='';
  if(!o.bang){items.forEach((it,i)=>{const cx=14+i*cw+cw/2,cy=104;s+=oQuay(it.k,it.g,cx,cy,{goc:it.g!==0});
    const t=cap1(it,i),t2=cap2(it,1);s+=TX(cx,212,t,{c:13,i:!nhieuHinh});if(t2)s+=TX(cx,228,t2,{c:TW(t2,11)>cw-10?10:11,m:'#555'})});
   return SVG(28+items.length*cw,co2?238:222,s)}
  const hw=120,x0=14+hw,rh=170,y1=14,y2=y1+rh+30;
  let bg=`<rect x="6" y="6" width="${f(x0+items.length*cw+2)}" height="${f(y2+rh+44+(co2?16:0))}" rx="12" fill="#fff8d6"/>`;
  const cgChung=G.length===1;const hd2=['Hình sau khi','quay '+(cgChung?(Math.abs(G[0])===180?'nửa vòng':Math.abs(G[0])===360?'một vòng':Math.abs(G[0])+'°'):'')];
  s+=TX(14+hw/2-4,y1+rh/2+5,'Hình lúc đầu',{c:13,b:1})+TX(14+hw/2-4,y2+rh/2-4,hd2[0],{c:13,b:1})+TX(14+hw/2-4,y2+rh/2+13,hd2[1],{c:13,b:1});
  items.forEach((it,i)=>{const xl=x0+i*cw,cx=xl+cw/2;bg+=`<rect x="${f(xl+4)}" y="${y1}" width="${cw-8}" height="${rh+rh+30+14}" rx="10" fill="#fff"/>`;
   s+=oQuay(it.k,0,cx,y1+rh/2+4,{})+MUI(cx,y1+rh-2,cx,y2+8,'#000',2,10)+oQuay(it.k,it.g,cx,y2+rh/2+8,{cham:1});
   const t=cap1(it,i),t2=cap2(it,0);s+=TX(cx,y2+rh+34,t,{c:12});if(t2)s+=TX(cx,y2+rh+50,t2,{c:11,m:'#555'})});
  return SVG(x0+items.length*cw+14,y2+rh+56+(co2?16:0),bg+s)});

/* ============================================================
   @img:s6_latnen:<tg|vuong|lucgiac|lucgiac_tg|vuong_tg|diem_thoi>:<màu1>,<màu2>[:<số mẫu 2–10>]
   — Mẫu lát kín mặt phẳng bằng đa giác đều, hai màu xen kẽ (viền trắng như gạch lát):
     tg = tam giác đều (màu1 hướng lên, màu2 hướng xuống); vuong = bàn cờ; lucgiac = tổ ong (màu2 rải đều);
     lucgiac_tg = lục giác đều + tam giác đều; vuong_tg = hàng hình vuông xen hàng tam giác đều;
     diem_thoi = đường diềm hình thoi trong dải HCN (thoi màu1, tam giác ở mép màu2).
     <số mẫu> = số viên theo chiều ngang (mặc định 5).
   ============================================================ */
 DK('s6_latnen',(p)=>{const kieu=p[0],ms=String(p[1]||'').split(','),c1=mau(ms[0],'#4fc3f7'),c2=mau(ms[1],'#f8bbd0'),n=kep(parseInt(p[2],10)||5,2,10);
  const T3=Math.sqrt(3);let s='',W=0,H=0;const pg=(P,c)=>{const tr=/^#f{3}(f{3})?$/i.test(c);s+=PG(P,c,tr?'#bdbdbd':'#fff',tr?1.2:1.8)};
  if(kieu==='vuong'){const a=Math.min(44,380/n),r=kep(Math.round(n*.75),2,5);for(let j=0;j<r;j++)for(let i=0;i<n;i++)pg(HCN(16+i*a,16+j*a,a,a),(i+j)%2?c2:c1);W=32+n*a;H=32+r*a}
  else if(kieu==='tg'){const a=Math.min(66,400/(n/2+.5)),h=a*T3/2,r=Math.max(2,Math.min(4,Math.floor(240/h)));
   for(let j=0;j<r;j++)for(let i=0;i<n;i++){const up=(i+j)%2===0,x=16+i*a/2,y=16+j*h;pg(up?[[x,y+h],[x+a/2,y],[x+a,y+h]]:[[x,y],[x+a,y],[x+a/2,y+h]],up?c1:c2)}W=32+(n+1)*a/2;H=32+r*h}
  else if(kieu==='lucgiac'){const R=Math.min(30,380/(n*T3+T3/2)),dx=R*T3,dy=R*1.5,r=Math.max(2,Math.min(4,Math.floor((240-R/2)/dy)));
   for(let j=0;j<r;j++)for(let i=0;i<n;i++){const cx=16+dx/2+i*dx+(j%2?dx/2:0),cy=16+R+j*dy,q=i-Math.floor(j/2);pg(dg(6,R,-90).map(([x,y])=>[cx+x,cy+y]),((q-j)%3+3)%3===0?c2:c1)}
   W=32+n*dx+dx/2;H=32+2*R+(r-1)*dy}
  else if(kieu==='lucgiac_tg'){const t=Math.min(28,400/(n*2+1)),hh=t*T3/2,cols=2*n+1,rows=6,X0=16,X1=16+cols*t,Y0=16,Y1=16+rows*hh;
   const P=(i,j)=>[16+i*t+j*t/2,16+(rows-j)*hh],laTam=(i,j)=>((i%2)+2)%2===0&&((j%2)+2)%2===0,tg=[],lg=[];
   for(let j=-1;j<=rows;j++)for(let i=-rows-2;i<=cols+2;i++){
    [[[i,j],[i+1,j],[i,j+1]],[[i+1,j],[i,j+1],[i+1,j+1]]].forEach(T=>{if(T.some(([a,b])=>laTam(a,b)))return;const Q=T.map(([a,b])=>P(a,b)),cx=(Q[0][0]+Q[1][0]+Q[2][0])/3,cy=(Q[0][1]+Q[1][1]+Q[2][1])/3;if(cx>=X0&&cx<=X1&&cy>=Y0&&cy<=Y1)tg.push(Q)});
    if(laTam(i,j)){const [cx,cy]=P(i,j);if(cx>=X0&&cx<=X1&&cy>=Y0&&cy<=Y1)lg.push(dg(6,t,0).map(([x,y])=>[cx+x,cy+y]))}}
   const all=tg.concat(lg).flat(),mx=Math.min(...all.map(q=>q[0])),my=Math.min(...all.map(q=>q[1])),Mx=Math.max(...all.map(q=>q[0])),My=Math.max(...all.map(q=>q[1])),sh=Q=>Q.map(([x,y])=>[x-mx+12,y-my+12]);
   tg.forEach(Q=>pg(sh(Q),c2));lg.forEach(Q=>pg(sh(Q),c1));W=Mx-mx+24;H=My-my+24}
  else if(kieu==='vuong_tg'){const a=Math.min(44,380/(n+.5)),h=a*T3/2,X1=16+n*a+a/2+0.01;let y=16;
   const ok=Q=>Q.every(([x])=>x>=16-0.01&&x<=X1);
   for(let j=0;j<5;j++){const oA=(Math.floor(j/2)%2)*a/2,oB=a/2-oA;
    if(j%2===0){for(let i=0;i<n;i++)pg(HCN(16+oA+i*a,y,a,a),c1);y+=a}
    else{for(let i=-1;i<=n;i++){const d=[[16+oA+i*a,y],[16+oA+(i+1)*a,y],[16+oA+i*a+a/2,y+h]],u=[[16+oB+i*a,y+h],[16+oB+(i+1)*a,y+h],[16+oB+i*a+a/2,y]];if(ok(d))pg(d,c2);if(ok(u))pg(u,c2)}y+=h}}
   W=32+n*a+a/2;H=y+16}
  else if(kieu==='diem_thoi'){const a=Math.min(70,440/n),h=Math.min(46,a*.62),x0=16,y0=16;
   for(let i=0;i<n;i++){const xl=x0+i*a;s+=PG([[xl+a/2,y0],[xl+a,y0+h/2],[xl+a/2,y0+h],[xl,y0+h/2]],c1,'#333',1.4)}
   for(let i=0;i<=n;i++){const xm=x0+i*a,xl=Math.max(x0,xm-a/2),xr=Math.min(x0+n*a,xm+a/2);
    s+=PG([[xl,y0],[xr,y0],[xm,y0+h/2]].map(q=>q),c2,'#333',1.4).replace(/<polygon/,'<polygon')+PG([[xl,y0+h],[xr,y0+h],[xm,y0+h/2]],c2,'#333',1.4)}
   s+=PG(HCN(x0,y0,n*a,h),'none','#333',2);W=32+n*a;H=32+h}
  else return '';
  return SVG(W,H,s)});

/* ============================================================
   @img:s6_khaitrien:<ô x,y;x,y;…>[|<mẫu 2>|…][:to=<thứ tự ô>]   — hình khai triển (chỉ vẽ các ô có mặt):
     mỗi ô là "cột,hàng" (số nguyên 0–7); ô có dấu * (vd 3,1*) hoặc to=<thứ tự ô từ 1> tô đậm (nắp hộp).
     Nhiều mẫu cách '|' → nhãn a), b)… (câu "mẫu nào gấp được hình lập phương"): window.TLGV_S6B2.lapPhuong('x,y;…').
   @img:s6_khaitrien:tang=<r>x<s>,<r>x<s>,…   — khối lập phương nhỏ xếp tầng (bậc thang), chiếu xiên;
     liệt kê từ tầng TRÊN CÙNG xuống, mỗi tầng r hàng (sâu) × s khối (ngang), các tầng thẳng mép phải – mép sau.
     r, s ≤ 10; tối đa 8 tầng. Số khối = Σ r·s.
   ============================================================ */
 const tachO=str=>{const out=[];for(const t of String(str||'').split(';')){const m=/^\s*(\d)\s*,\s*(\d)\s*(\*?)\s*$/.exec(t);if(!m)return null;out.push({x:+m[1],y:+m[2],to:!!m[3]})}return out.length&&out.length<=12?out:null};
 const lapPhuong=str=>{const C=Array.isArray(str)?str:tachO(str);if(!C||C.length!==6)return false;const key=c=>c.x+','+c.y,ma=new Map(C.map((c,i)=>[key(c),i]));if(ma.size!==6)return false;
  /* lăn khối: [đáy,nắp,bắc,nam,đông,tây] */
  const roll={E:s=>[s[4],s[5],s[2],s[3],s[1],s[0]],W:s=>[s[5],s[4],s[2],s[3],s[0],s[1]],N:s=>[s[2],s[3],s[1],s[0],s[4],s[5]],S:s=>[s[3],s[2],s[0],s[1],s[4],s[5]]};
  const st=new Map([[0,[0,1,2,3,4,5]]]),q=[0];while(q.length){const i=q.shift(),c=C[i];[['E',1,0],['W',-1,0],['N',0,-1],['S',0,1]].forEach(([d,dx,dy])=>{const j=ma.get((c.x+dx)+','+(c.y+dy));if(j!=null&&!st.has(j)){st.set(j,roll[d](st.get(i)));q.push(j)}})}
  if(st.size!==6)return false;return new Set([...st.values()].map(s=>s[0])).size===6};
 DK('s6_khaitrien',(p)=>{const o=tuyChon(p.slice(1));
  if(/^tang=/.test(p[0]||'')){const ds=p[0].slice(5).split(',').map(x=>/^(\d{1,2})x(\d{1,2})$/.exec(x.trim()));if(!ds.length||ds.length>8||ds.some(m=>!m))return '';
   const T=ds.map(m=>({r:+m[1],s:+m[2]})).reverse();if(T.some(t=>t.r<1||t.r>10||t.s<1||t.s>10)||T.reduce((z,t)=>z+t.r*t.s,0)>300)return '';
   const Rm=Math.max(...T.map(t=>t.r)),Sm=Math.max(...T.map(t=>t.s)),u=Math.max(11,Math.min(26,300/(Sm+Rm*.6),220/(T.length+Rm*.6))),dx=u*.6*Math.cos(40*RAD),dy=-u*.6*Math.sin(40*RAD);
   const x0=16,yb=16+T.length*u-dy*Rm,P=(x,y,z)=>[x0+x*u+z*dx,yb-y*u+z*dy];let s='';
   const F='#bbdefb',FT='#e3f2fd',FR='#90caf9',ST='#1e88e5';
   for(let z=Rm-1;z>=0;z--)for(let y=0;y<T.length;y++){const t=T[y];if(z<Rm-t.r)continue;for(let x=Sm-t.s;x<Sm;x++){
    const A=P(x,y,z),B=P(x+1,y,z),C=P(x+1,y+1,z),D=P(x,y+1,z),D2=P(x,y+1,z+1),C2=P(x+1,y+1,z+1),B2=P(x+1,y,z+1);
    s+=PG([D,C,C2,D2],FT,ST,1)+PG([B,B2,C2,C],FR,ST,1)+PG([A,B,C,D],F,ST,1)}}
   const [wx]=P(Sm,0,Rm);return SVG(wx+16,yb+16,s)}
  const mauS=String(p[0]||'').split('|').slice(0,6).map(tachO);if(!mauS.length||mauS.some(m=>!m))return '';const toI=parseInt(o.to,10);
  const u=Math.max(22,Math.min(36,mauS.length>2?26:34));let s='',x=16,Hm=0;const nhan=mauS.length>1;
  const Hmax=Math.max(...mauS.map(C=>Math.max(...C.map(c=>c.y))-Math.min(...C.map(c=>c.y))+1))*u;
  mauS.forEach((C,i)=>{const mx=Math.min(...C.map(c=>c.x)),my=Math.min(...C.map(c=>c.y)),Wc=Math.max(...C.map(c=>c.x))-mx+1,Hc=Math.max(...C.map(c=>c.y))-my+1;
   C.forEach((c,j)=>{const to=c.to||toI===j+1;s+=PG(HCN(x+(c.x-mx)*u,16+(c.y-my)*u,u,u),to?'#90caf9':'#e3f2fd','#64b5f6',1.6)});
   if(nhan)s+=TX(x+Wc*u/2,16+Hmax+20,String.fromCharCode(97+i)+')',{c:13});Hm=Math.max(Hm,Hc*u);x+=Wc*u+(nhan?34:0)});
  return SVG(x+(nhan?-18:16),16+Hm+(nhan?32:16),s)});

 window.TLGV_S6B2={dx:dxTra,quay:quayKhit,lapPhuong,dtBacThang:s=>{const b=bacPath(s);return b?{dt:b.dt,cv:b.cv}:null}};
})();
;
/* ============================================================
   dg_c.js — BỘ VẼ BỔ SUNG CHO TOÁN 6 (học DẠNG hình SGK, tự vẽ lại bằng SVG sơ đồ)
   Nạp SAU hinhanh.js. Mỗi bộ vẽ đăng kí qua window.TLGV_DANGKY(tên, (p,K)=>'<svg…>').
   p là mảng các đoạn tham số (chuỗi sau "@img:<tên>:" đã tách theo ':').
   QUY CHUẨN CHUNG:
   - Số kiểu Việt Nam: dấu phẩy thập phân, khoảng trắng tách nghìn (1 975; 5 904), dấu trừ "−".
   - Phân số luôn viết DỌC: tử – gạch ngang – mẫu; "-3/4" → tử −3, mẫu 4; "2 1/3" → hỗn số.
     Trong tham số, số thập phân nên viết bằng dấu chấm (2.5) khi dấu phẩy là dấu ngăn cách.
   - Góc có dấu mũ (xÔy); tên điểm, tên đường thẳng in nghiêng.
   ============================================================ */
(function(){
 if(typeof window==='undefined'||typeof window.TLGV_DANGKY!=='function')return;
 const DK=window.TLGV_DANGKY;
 /* ---------- tiện ích dùng chung ---------- */
 const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const f=x=>{const r=(Math.round(x*10)/10);return String(r)};
 const kep=(x,a,b)=>Math.max(a,Math.min(b,x));
 const SVG=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w)}" height="${Math.ceil(h)}" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" font-family="Arial, sans-serif" font-size="14"><rect width="${Math.ceil(w)}" height="${Math.ceil(h)}" fill="#fff"/>${b}</svg>`;
 /* đọc số: chấp nhận −, dấu phẩy hoặc chấm thập phân, khoảng trắng nghìn */
 const num=s=>{s=String(s==null?'':s).trim().replace(/−/g,'-').replace(/\s/g,'');if(/^-?\d+,\d+$/.test(s))s=s.replace(',','.');if(!/^-?\d+(\.\d+)?$/.test(s))return NaN;return +s};
 /* đọc giá trị có thể là phân số p/q */
 const giaTri=s=>{s=String(s).trim().replace(/−/g,'-');const m=s.match(/^(-?\d+(?:[.,]\d+)?)\s*\/\s*(-?\d+(?:[.,]\d+)?)$/);if(m){const a=num(m[1]),b=num(m[2]);return b?a/b:NaN}return num(s)};
 /* định dạng số kiểu Việt Nam (giữ nguyên nếu không phải số) */
 const vn=s=>{const t=String(s==null?'':s).trim();const m=t.replace(/−/g,'-').replace(/(\d)\s+(?=\d{3}\b)/g,'$1').match(/^([+-]?)(\d+)(?:[.,](\d+))?$/);
  if(!m)return t.replace(/(^|[\s(=<>+:·×])-(?=\d)/g,'$1−');let i=m[2].length>1?m[2].replace(/^0+(?=\d)/,''):m[2];if(i.length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (m[1]==='-'?'−':m[1])+i+(m[3]!=null?','+m[3]:'')};
 const soVN=(x,d=2)=>{if(!isFinite(x))return '?';let r=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(r.includes('.'))r=r.replace(/\.?0+$/,'');if(r==='-0')r='0';return vn(r)};
 /* bề rộng chữ ước lượng */
 const TW=(s,c=14)=>{let w=0;for(const ch of String(s))w+=/\s/.test(ch)?.3:/[MWmw]/.test(ch)?.85:/[A-ZĐÔÂ]/.test(ch)?.68:/[ilj.,:;'!|()]/.test(ch)?.3:/[−+=<>×·]/.test(ch)?.6:.56;return w*c};
 const PT=/^([A-Z]{1,3}[′'’]?\d?|[a-z]\d?)$/;
 /* chữ thường */
 const TX=(x,y,s,o={})=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||14}" fill="${o.m||'#000'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic"':''}${o.r!=null?` transform="rotate(${f(o.r)} ${f(x)} ${f(y)})"`:''}>${E(s)}</text>`;
 /* tên điểm/đường: in nghiêng Times */
 const NM=(x,y,s,a='middle',m='#000',c=16)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" font-size="${c}" fill="${m}" font-family="Times New Roman, serif" font-style="italic">${E(s)}</text>`;
 /* chú thích có chữ cái toán học in nghiêng (a // b, xÔy = 60°, AB = 4 cm) */
 const CAP=(x,y,s,o={})=>{const tk=String(s).split(/(\s+)/);const it=t=>/^[A-Za-z]?[A-Za-zÂÊÎÔÛĈĜĤĴŜŴŶẐ̂]{1,3}[′']?$/.test(t)&&!/^(cm|mm|km|dm|m|kg|g|l|ml|h)$/.test(t);
  return `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" font-size="${o.c||14}" fill="${o.m||'#000'}">${tk.map(t=>it(t)?`<tspan font-family="Times New Roman, serif" font-style="italic" font-size="${(o.c||14)+2}">${E(t)}</tspan>`:E(t)).join('')}</text>`};
 const MU=c=>({'A':'Â','E':'Ê','I':'Î','O':'Ô','U':'Û','C':'Ĉ','G':'Ĝ','H':'Ĥ','J':'Ĵ','S':'Ŝ','W':'Ŵ','Y':'Ŷ','Z':'Ẑ'})[c]||(c+'̂');
 const tenGoc=t=>{t=String(t||'');const a=[...t];return a.length===3?a[0]+MU(a[1])+a[2]:a.length===1?MU(a[0]):t};
 const L=(x1,y1,x2,y2,m='#000',w=1.6,ex='')=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${m}" stroke-width="${w}"${ex?' '+ex:''}/>`;
 const MUI=(x1,y1,x2,y2,m='#000',w=1.4,h=8)=>{const a=Math.atan2(y2-y1,x2-x1);return L(x1,y1,x2-Math.cos(a)*h*.6,y2-Math.sin(a)*h*.6,m,w)+`<polygon points="${f(x2)},${f(y2)} ${f(x2-h*Math.cos(a-.38))},${f(y2-h*Math.sin(a-.38))} ${f(x2-h*Math.cos(a+.38))},${f(y2-h*Math.sin(a+.38))}" fill="${m}"/>`};
 const DOT=(x,y,m='#000',r=3)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${m}"/>`;
 /* tách danh sách "Tên=giá trị,…" mà giá trị có thể chứa dấu phẩy thập phân */
 const tachDS=s=>String(s||'').split(/,(?=[^,=@]*[=@])/).map(x=>x.trim()).filter(Boolean);
 const MAU={do:'#e53935',xanh:'#1e88e5',vang:'#fdd835',luc:'#43a047',cam:'#fb8c00',hong:'#ec407a',tim:'#8e24aa',den:'#424242',nau:'#8d6e63',xam:'#9e9e9e'};
 const mau=(t,d)=>MAU[String(t||'').trim()]||d;
 /* ---------- PHÂN SỐ DỌC (dùng chung mọi bộ vẽ) ----------
    oSo(cx,cy,chuỗi,{c,m,b}) → {s,w,h}; cy là đường giữa (với phân số là gạch ngang).
    Nhận: "3/4", "-3/4" (tử âm), "3/-4" (mẫu âm), "2 1/3" (hỗn số), "-2 1/3", "k/20", số thường, chữ. */
 const RE_PS=/^([+−-]?\s*(?:\d+(?:[.,]\d+)?|[a-zA-Z]))\s*\/\s*([−-]?\s*(?:\d+(?:[.,]\d+)?|[a-zA-Z]))$/;
 const RE_HS=/^([−-]?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/;
 const laPS=s=>RE_PS.test(String(s).trim())||RE_HS.test(String(s).trim());
 function oSo(cx,cy,s,o={}){s=String(s==null?'':s).trim();const c=o.c||14,m=o.m||'#000';
  const chu=(x,y,t,a='middle')=>/^[a-zA-Z]$/.test(t)?NM(x,y,t,a,m,c+2):TX(x,y,t,{a,c,m,b:o.b});
  const ps=(x,tu,mau)=>{const a=vn(tu.replace(/\s/g,'')),b=vn(mau.replace(/\s/g,'')),w=Math.max(TW(a,c),TW(b,c))+6;return {s:chu(x+w/2,cy-4,a)+L(x,cy,x+w,cy,m,1.2)+chu(x+w/2,cy+c+1,b),w}};
  let h=RE_HS.exec(s);if(h){const sg=h[1]?'−':'',nguyen=sg+vn(h[2]),wn=TW(nguyen,c)+2,q=ps(0,h[3],h[4]),w=wn+q.w,x0=cx-w/2;const q2=ps(x0+wn,h[3],h[4]);return {s:TX(x0,cy+c*.36,nguyen,{a:'start',c,m,b:o.b})+q2.s,w,h:2*c+10}}
  h=RE_PS.exec(s);if(h){const q=ps(0,h[1],h[2]);const q2=ps(cx-q.w/2,h[1],h[2]);return {s:q2.s,w:q.w,h:2*c+10}}
  const t=vn(s);return {s:chu(cx,cy+c*.36,t),w:TW(t,c),h:c+6}}
 const rongSo=(s,c=14)=>oSo(0,0,s,{c}).w;
 /* cắt chữ quá bề rộng cho phép, thêm '…' */
 const catChu=(t,maxW,c=14)=>{t=String(t);if(TW(t,c)<=maxW)return t;const a=[...t];while(a.length>1&&TW(a.join('')+'…',c)>maxW)a.pop();return a.join('').trimEnd()+'…'};
 /* biểu tượng (dùng cho biểu đồ tranh, mê cung) — tâm (x,y), cỡ k (~26) */
 function ICON(t,x,y,k=26,m){const r=k/2;switch(t){
  case 'bong':{let s=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="#000" stroke-width="1.3"/>`;const p=[];for(let i=0;i<5;i++){const a=(-90+72*i)*Math.PI/180;p.push([x+r*.38*Math.cos(a),y+r*.38*Math.sin(a)])}
   s+=`<polygon points="${p.map(q=>f(q[0])+','+f(q[1])).join(' ')}" fill="${m||'#000'}"/>`;p.forEach(q=>{const a=Math.atan2(q[1]-y,q[0]-x);s+=L(q[0],q[1],x+r*Math.cos(a),y+r*Math.sin(a),'#000',1)});return s}
  case 'ao':return `<path d="M${f(x-r*.35)} ${f(y-r*.85)} L${f(x-r)} ${f(y-r*.5)} L${f(x-r*.75)} ${f(y-r*.05)} L${f(x-r*.55)} ${f(y-r*.2)} L${f(x-r*.55)} ${f(y+r*.9)} L${f(x+r*.55)} ${f(y+r*.9)} L${f(x+r*.55)} ${f(y-r*.2)} L${f(x+r*.75)} ${f(y-r*.05)} L${f(x+r)} ${f(y-r*.5)} L${f(x+r*.35)} ${f(y-r*.85)} Q${f(x)} ${f(y-r*.45)} ${f(x-r*.35)} ${f(y-r*.85)} Z" fill="${m||'#fff'}" stroke="#1565c0" stroke-width="1.3"/>`;
  case 'hoa':{let s='';for(let i=0;i<5;i++){const a=(-90+72*i)*Math.PI/180;s+=`<circle cx="${f(x+r*.5*Math.cos(a))}" cy="${f(y+r*.5*Math.sin(a))}" r="${f(r*.42)}" fill="${m||'#ec407a'}"/>`}return s+`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r*.3)}" fill="#fdd835"/>`}
  case 'mat':return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r*.92)}" fill="${m||'#fff59d'}" stroke="#333" stroke-width="1.3"/><circle cx="${f(x-r*.32)}" cy="${f(y-r*.22)}" r="${f(r*.1)}" fill="#333"/><circle cx="${f(x+r*.32)}" cy="${f(y-r*.22)}" r="${f(r*.1)}" fill="#333"/><path d="M${f(x-r*.45)} ${f(y+r*.15)} Q${f(x)} ${f(y+r*.6)} ${f(x+r*.45)} ${f(y+r*.15)}" fill="none" stroke="#333" stroke-width="1.3"/>`;
  case 'oto':return `<path d="M${f(x-r)} ${f(y+r*.3)} L${f(x-r)} ${f(y-r*.05)} L${f(x-r*.55)} ${f(y-r*.1)} L${f(x-r*.3)} ${f(y-r*.55)} L${f(x+r*.4)} ${f(y-r*.55)} L${f(x+r*.65)} ${f(y-r*.1)} L${f(x+r)} ${f(y-r*.05)} L${f(x+r)} ${f(y+r*.3)} Z" fill="${m||'#ef5350'}" stroke="#333" stroke-width="1.1"/><circle cx="${f(x-r*.5)}" cy="${f(y+r*.38)}" r="${f(r*.22)}" fill="#333"/><circle cx="${f(x+r*.5)}" cy="${f(y+r*.38)}" r="${f(r*.22)}" fill="#333"/>`;
  case 'thu':return `<rect x="${f(x-r)}" y="${f(y-r*.62)}" width="${f(2*r)}" height="${f(1.24*r)}" fill="${m||'#fff'}" stroke="#1565c0" stroke-width="1.3"/><path d="M${f(x-r)} ${f(y-r*.62)} L${f(x)} ${f(y+r*.1)} L${f(x+r)} ${f(y-r*.62)}" fill="none" stroke="#1565c0" stroke-width="1.3"/>`;
  case 'nguoi':return `<circle cx="${f(x)}" cy="${f(y-r*.55)}" r="${f(r*.32)}" fill="#ffcc80" stroke="#333"/><path d="M${f(x-r*.5)} ${f(y+r*.9)} L${f(x-r*.42)} ${f(y-r*.12)} Q${f(x)} ${f(y-r*.3)} ${f(x+r*.42)} ${f(y-r*.12)} L${f(x+r*.5)} ${f(y+r*.9)} Z" fill="${m||'#ec407a'}" stroke="#333"/>`;
  case 'co':return L(x-r*.45,y+r*.9,x-r*.45,y-r*.9,'#333',2)+`<polygon points="${f(x-r*.45)},${f(y-r*.9)} ${f(x+r*.75)},${f(y-r*.5)} ${f(x-r*.45)},${f(y-r*.1)}" fill="${m||'#e53935'}"/>`;
  default:{const p=[];for(let i=0;i<10;i++){const rr=i%2?r*.42:r,a=(i*36-90)*Math.PI/180;p.push(f(x+rr*Math.cos(a))+','+f(y+rr*Math.sin(a)))}return `<polygon points="${p.join(' ')}" fill="${m||'#fdd835'}" stroke="#f9a825" stroke-width="1.2"/>`}}}
 const ICONS=['bong','ao','hoa','mat','oto','thu','sao'];
 /* đọc tuỳ chọn dạng khoa=giatri hoặc cờ */
 const tuyChon=(arr,khoa,co)=>{const o={},con=[];arr.forEach(x=>{x=String(x);const m=x.match(/^([a-z]+)=(.*)$/);if(m&&khoa.includes(m[1]))o[m[1]]=m[2];else if(co.includes(x))o[x]=1;else con.push(x)});o._=con;return o};

 /* ============================================================
   @img:s6_bang:<ô|ô|…>;<ô|ô|…>;…[:tieude=<chuỗi>][:mau=<dòng,…>][:ngang]
   — Bảng điền/bảng thống kê kiểu SGK: hàng 1 và cột 1 là tiêu đề (nền xanh lá nhạt).
     Ô '?' tô vàng; ô '<' gộp với ô bên trái; ô "A\B" là ô gạch chéo (A góc dưới trái, B góc trên phải);
     ô phân số "3/4" viết dọc; số âm dùng '−'. tieude = hàng tiêu đề gộp cả bảng; mau = số thứ tự dòng mẫu (tô xanh);
     ngang = chỉ cột đầu là tiêu đề (bảng ngang kiểu a | 1 | 2 …). Tối đa 14 dòng × 12 cột.
   ============================================================ */
 DK('s6_bang',(p)=>{const o=tuyChon(p.slice(1),['tieude','mau'],['ngang']);const data=[p[0]||''].concat(o._).join(':');
  let R=data.split(';').filter(r=>r!=='').slice(0,14).map(r=>r.split('|').slice(0,12).map(x=>x.trim()));if(!R.length)return '';
  const nc=Math.max(...R.map(r=>r.length));R=R.map(r=>r.concat(Array(nc-r.length).fill('')));
  const mauDong=new Set(String(o.mau||'').split(',').map(x=>parseInt(x,10)).filter(x=>x>0));
  const c=14,cw=Array(nc).fill(42);
  R.forEach(r=>r.forEach((v,j)=>{if(v==='<')return;let w;if(v.includes('\\')){const [a,b]=v.split('\\');w=Math.max(TW(a,13),TW(b,13))*1.35+24}else w=rongSo(v,c)+20;cw[j]=Math.max(cw[j],Math.min(w,260))}));
  const rh=R.map(r=>r.some(v=>v.includes('\\'))?50:r.some(laPS)?50:32);
  const X=[16];cw.forEach(w=>X.push(X[X.length-1]+w));const Wt=X[nc]-16;
  const tdH=o.tieude?32:0;let y=14+tdH;const BD='#43a047';let s='';
  if(o.tieude){s+=`<rect x="16" y="14" width="${f(Wt)}" height="${tdH}" fill="#a5d6a7" stroke="${BD}" stroke-width="1.2"/>`+TX(16+Wt/2,14+tdH/2+5,o.tieude,{b:1,c:14})}
  R.forEach((r,i)=>{const h=rh[i];let j=0;while(j<nc){let k=j+1;while(k<nc&&r[k]==='<')k++;const v=r[j]==='<'?'':r[j],x=X[j],w=X[k]-X[j];
    const td=(!o.ngang&&i===0&&R.length>1)||(j===0&&nc>1),q=v==='?';
    const fill=q?'#fff59d':mauDong.has(i+1)?'#e3f2fd':td?'#e8f5e9':'#fff';
    s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${h}" fill="${fill}" stroke="${BD}" stroke-width="1.2"/>`;
    if(v.includes('\\')){const [a,b]=v.split('\\');s+=L(x,y,x+w,y+h,BD,1)+TX(x+6,y+h-7,a,{a:'start',c:13})+TX(x+w-6,y+15,b,{a:'end',c:13})}
    else if(q)s+=TX(x+w/2,y+h/2+6,'?',{c:17,b:1,m:'#1565c0'});
    else s+=oSo(x+w/2,y+h/2,laPS(v)?v:catChu(v,w-10,c),{c}).s;
    j=k}y+=h});
  return SVG(Wt+32,y+14,s)});

 /* ============================================================
   @img:s6_thapso:<tong|tich>:<hàng đáy>|<hàng trên>|…|<đỉnh>[:tron]
   — Tháp số: mỗi ô bằng tổng/tích hai ô kề dưới. Hàng viết từ ĐÁY lên, ô cách ',' (số thập phân dùng '.').
     Ô đã cho tô hồng (tròn: xanh nhạt), ô '?' hoặc rỗng để trắng. Hàng đáy 2–7 ô, mỗi hàng trên ít hơn 1 ô.
   ============================================================ */
 DK('s6_thapso',(p)=>{const loai=p[0];if(!/^(tong|tich)$/.test(loai))return '';let a=p.slice(1);const tron=a[a.length-1]==='tron';if(tron)a=a.slice(0,-1);
  const H=a.join(':').split('|').map(r=>r.split(',').map(x=>x.trim()));const n=H[0].length;if(n<2||n>7||H.length!==n)return '';for(let i=0;i<n;i++)if(H[i].length!==n-i)return '';
  const all=H.flat(),coPS=all.some(laPS);let S=Math.max(coPS?54:44,...all.map(v=>rongSo(v,15)+16));S=Math.min(S,90);
  let s='';const cho=v=>v!==''&&v!=='?';
  if(!tron){const W=n*S+40,Ht=n*S+30,yb=Ht-15;
   H.forEach((r,i)=>r.forEach((v,j)=>{const x=20+i*S/2+j*S,y=yb-(i+1)*S;s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(S)}" height="${f(S)}" fill="${cho(v)?'#f8bbd0':'#fff'}" stroke="#ad1457" stroke-width="1.4"/>`+(cho(v)?oSo(x+S/2,y+S/2,v,{c:15}).s:TX(x+S/2,y+S/2+6,'?',{c:17,b:1,m:'#1565c0'}))}));
   return SVG(W,Ht,s)}
  const rr=S/2,dx=S*1.25,dy=S*1.15,W=(n-1)*dx+S+40,Ht=(n-1)*dy+S+30,cx=(i,j)=>20+rr+(i*dx/2)+j*dx,cy=i=>Ht-15-rr-i*dy;
  for(let i=1;i<n;i++)for(let j=0;j<n-i;j++){s+=L(cx(i,j),cy(i),cx(i-1,j),cy(i-1),'#000',1.4)+L(cx(i,j),cy(i),cx(i-1,j+1),cy(i-1),'#000',1.4)}
  H.forEach((r,i)=>r.forEach((v,j)=>{s+=`<circle cx="${f(cx(i,j))}" cy="${f(cy(i))}" r="${f(rr)}" fill="${cho(v)?'#b3e5fc':'#fff'}" stroke="#0277bd" stroke-width="1.6"/>`+(cho(v)?oSo(cx(i,j),cy(i),v,{c:15}).s:TX(cx(i,j),cy(i)+6,'?',{c:17,b:1,m:'#1565c0'}))}));
  return SVG(W,Ht,s)});

 /* ============================================================
   @img:s6_mecung:<nut|o>:<hàng>x<cột>:<giá trị,…>:<ô đầu>:<ô đích>[:giai=<ô,ô,…>][:loc=<nt|hs|c2|c3|c5|c9|c2h3|c2va3|chan|le>]
   — Mê cung số. nut: các nút tròn nối đường ngang–dọc; o: bảng ô vuông. Ô đánh số 1.. theo hàng.
     Ô đầu có hình người, ô đích có lá cờ. giai=… tô đường đi cho trước; hoặc loc=… (kèm cờ 'giai')
     tự tìm đường qua các ô kề cạnh có số thoả điều kiện (nt: số nguyên tố, c3: chia hết cho 3, c2h3: chia hết cho 2 hoặc 3…).
     Tối đa 8 hàng × 10 cột.
   ============================================================ */
 const laNT=n=>{if(!Number.isInteger(n)||n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
 const LOC={nt:laNT,hs:n=>Number.isInteger(n)&&n>3&&!laNT(n),c2:n=>Number.isInteger(n)&&n%2===0,c3:n=>Number.isInteger(n)&&n%3===0,c5:n=>Number.isInteger(n)&&n%5===0,c9:n=>Number.isInteger(n)&&n%9===0,
  c2h3:n=>Number.isInteger(n)&&(n%2===0||n%3===0),c2va3:n=>Number.isInteger(n)&&n%6===0,chan:n=>Number.isInteger(n)&&n%2===0,le:n=>Number.isInteger(n)&&Math.abs(n%2)===1};
 DK('s6_mecung',(p)=>{const kieu=p[0];if(!/^(nut|o)$/.test(kieu))return '';const m=String(p[1]||'').match(/^(\d+)x(\d+)$/);if(!m)return '';const nr=+m[1],nc=+m[2];if(nr<1||nc<2||nr>8||nc>10)return '';
  const V=String(p[2]||'').split(',').map(x=>x.trim()).slice(0,nr*nc);while(V.length<nr*nc)V.push('');
  const st=parseInt(p[3],10)-1,dc=parseInt(p[4],10)-1;if(!(st>=0&&st<nr*nc&&dc>=0&&dc<nr*nc&&st!==dc))return '';
  const o=tuyChon(p.slice(5),['giai','loc'],['giai']);let duong=[];
  if(typeof o.giai==='string'&&o.giai!=='1'&&o.giai!==''){duong=o.giai.split(',').map(x=>parseInt(x,10)-1).filter(x=>x>=0&&x<nr*nc)}
  else if(o.giai&&o.loc&&LOC[o.loc]){const ok=i=>i===st||i===dc||LOC[o.loc](num(V[i]));const tr=new Array(nr*nc).fill(-2);tr[st]=-1;const q=[st];
   while(q.length){const u=q.shift();if(u===dc)break;const r=Math.floor(u/nc),c=u%nc;[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([a,b])=>{if(a<0||b<0||a>=nr||b>=nc)return;const v=a*nc+b;if(tr[v]!==-2||!ok(v))return;tr[v]=u;q.push(v)})}
   if(tr[dc]!==-2){let u=dc;while(u!==-1){duong.unshift(u);u=tr[u]}}}
  const tren=new Set(duong);const canh=new Set();for(let i=1;i<duong.length;i++){const a=Math.min(duong[i-1],duong[i]),b=Math.max(duong[i-1],duong[i]);canh.add(a+'-'+b)}
  const coPS=V.some(laPS),ww=Math.max(...V.map(v=>rongSo(v,13)));let s='';
  const nhan=(i,x,y)=>i===st?ICON('nguoi',x,y,28):i===dc?ICON('co',x,y,28):V[i]===''?'':oSo(x,y,V[i],{c:13,m:kieu==='nut'?'#0d47a1':'#000',b:kieu==='nut'}).s;
  if(kieu==='nut'){const rx=Math.max(17,ww/2+7),ry=coPS?22:17,dx=Math.max(78,2*rx+34),dy=coPS?74:64,X=j=>24+rx+j*dx,Y=i=>24+ry+i*dy,W=X(nc-1)+rx+24,Ht=Y(nr-1)+ry+24;
   for(let i=0;i<nr;i++)for(let j=0;j<nc;j++){const u=i*nc+j;if(j<nc-1){const on=canh.has(u+'-'+(u+1));s+=L(X(j),Y(i),X(j+1),Y(i),on?'#2e7d32':'#ef6c00',on?7:5)}if(i<nr-1){const on=canh.has(u+'-'+(u+nc));s+=L(X(j),Y(i),X(j),Y(i+1),on?'#2e7d32':'#ef6c00',on?7:5)}}
   for(let i=0;i<nr;i++)for(let j=0;j<nc;j++){const u=i*nc+j;s+=`<ellipse cx="${f(X(j))}" cy="${f(Y(i))}" rx="${f(rx)}" ry="${ry}" fill="${tren.has(u)&&u!==st&&u!==dc?'#fff59d':'#fff'}" stroke="#1e88e5" stroke-width="2"/>`+nhan(u,X(j),Y(i))}
   return SVG(W,Ht,s)}
  const cw=Math.max(54,ww+16),ch=coPS?50:34,W=cw*nc+32,Ht=ch*nr+32;
  for(let i=0;i<nr;i++)for(let j=0;j<nc;j++){const u=i*nc+j,x=16+j*cw,y=16+i*ch;s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(cw)}" height="${ch}" fill="${tren.has(u)?'#fff59d':(u===st||u===dc)?'#e3f2fd':'#fff'}" stroke="#555" stroke-width="1"/>`+nhan(u,x+cw/2,y+ch/2)}
  s+=`<rect x="16" y="16" width="${f(cw*nc)}" height="${ch*nr}" fill="none" stroke="#c62828" stroke-width="3"/>`;
  return SVG(W,Ht,s)});

 /* ============================================================
   @img:s6_ohop:<nha|hop|maphuong>:<nhóm>=<giá trị,…>|…
   — nha: các ngôi nhà mái nhọn ghi tên nhóm và các phần tử ("Số nguyên tố=11,…|Hợp số=10,…").
     hop: các hộp đựng thẻ số, tên hộp ghi dưới ("A=6,-1,-3|B=5,-4,3"; tên rỗng: "=6,-1,-3").
     maphuong: bảng n×n, hàng cách '|', ô cách ',' (vd "a,-2,-1|-4,b,c|d,e,g"); hậu tố '*' tô nền ô.
     Tối đa 5 nhà/hộp, 8 thẻ mỗi hộp; bảng tối đa 7×7.
   ============================================================ */
 DK('s6_ohop',(p)=>{const k=p[0],d=p.slice(1).join(':');let s='';const NEN=['#fff59d','#f8bbd0','#c8e6c9','#bbdefb','#ffe0b2'],VIEN=['#f9a825','#ad1457','#2e7d32','#1565c0','#e65100'];
  if(k==='maphuong'){const R=d.split('|').slice(0,7).map(r=>r.split(',').slice(0,7).map(x=>x.trim()));const nc=Math.max(...R.map(r=>r.length));if(!R.length||nc<1)return '';
   const coPS=R.flat().some(v=>laPS(v.replace(/\*$/,''))),S=Math.max(coPS?52:44,...R.flat().map(v=>rongSo(v.replace(/\*$/,''),15)+14));
   R.forEach((r,i)=>{for(let j=0;j<nc;j++){const v=r[j]||'',t=v.replace(/\*$/,''),x=16+j*S,y=16+i*S;s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(S)}" height="${f(S)}" fill="${v.endsWith('*')?'#bbdefb':'#fff'}" stroke="#1e88e5" stroke-width="1.6"/>`+(t==='?'?TX(x+S/2,y+S/2+6,'?',{c:17,b:1,m:'#1565c0'}):oSo(x+S/2,y+S/2,t,{c:15}).s)}});
   return SVG(nc*S+32,R.length*S+32,s)}
  const G=d.split('|').slice(0,5).map(g=>{const i=g.indexOf('=');return i<0?[g.trim(),[]]:[g.slice(0,i).trim(),g.slice(i+1).split(',').map(x=>x.trim()).filter(x=>x!=='').slice(0,8)]});if(!G.length)return '';
  if(k==='nha'){let x=16;const yR=16,hR=34,hB=64;G.forEach(([ten,ds],i)=>{const nd=ds.map(v=>v==='...'||v==='…'?'…':vn(v)).join('; ');const w=Math.max(120,TW(ten,14)+28,TW(nd,14)+28);
    s+=`<polygon points="${f(x)},${yR+hR} ${f(x+w/2)},${yR} ${f(x+w)},${yR+hR} ${f(x+w-8)},${yR+hR} ${f(x+w-8)},${yR+hR+hB} ${f(x+8)},${yR+hR+hB} ${f(x+8)},${yR+hR}" fill="${NEN[i]}" stroke="${VIEN[i]}" stroke-width="1.8"/>`+TX(x+w/2,yR+hR+22,ten,{c:14,b:1})+(nd?TX(x+w/2,yR+hR+46,nd,{c:14}):'');x+=w+24});
   return SVG(x-8,yR+hR+hB+16,s)}
  if(k==='hop'){let x=16;const yT=14,cH=G.some(g=>g[1].some(laPS))?58:44,bH=40;G.forEach(([ten,ds],i)=>{const cw=Math.max(34,...ds.map(v=>rongSo(v,15)+12)),w=Math.max(80,ds.length*(cw+4)+20,TW(ten,14)+16),yB=yT+cH-14;
    ds.forEach((v,j)=>{const cx=x+12+j*(cw+4);s+=`<rect x="${f(cx)}" y="${yT}" width="${f(cw)}" height="${cH}" rx="3" fill="${NEN[(j+i)%5]}" stroke="#555" stroke-width="1"/>`+oSo(cx+cw/2,yT+(laPS(v)?20:15),v,{c:15,b:!laPS(v)}).s});
    s+=`<polygon points="${f(x)},${yB} ${f(x+w)},${yB} ${f(x+w-8)},${yB+bH} ${f(x+8)},${yB+bH}" fill="#e0e0e0" stroke="#616161" stroke-width="1.5"/>`+L(x,yB,x+w,yB,'#616161',2)+(ten?TX(x+w/2,yB+bH+20,ten,{c:14}):'');x+=w+22});
   return SVG(x-6,yT+cH-14+bH+30,s)}
  return ''});

 /* ============================================================
   @img:s6_nhietke:<giá trị,…>[:<min>:<max>]
   — Dãy nhiệt kế đứng (tối đa 6), thang °C có số âm, cột đỏ đúng mức. Giá trị kèm '?' → ghi "? °C" dưới nhiệt kế;
     kèm '!' → ghi số đo dưới nhiệt kế; mặc định chỉ ghi a), b)… Khoảng thang mặc định −30…50 (tự nới để chứa giá trị).
   @img:s6_nhietke:docao:<độ cao đỉnh>:<độ sâu>[:diem=<Tên>@<giá trị>,…][:dv=<m|km>]
   — Sơ đồ độ cao so với mực nước biển: núi (độ cao dương), rãnh/đáy biển (độ cao âm), trục đứng gốc 0 ở mực nước biển.
   ============================================================ */
 DK('s6_nhietke',(p)=>{let s='';
  if(p[0]==='docao'){const o=tuyChon(p.slice(3),['diem','dv'],[]);const h=Math.abs(num(p[1])||0),d=Math.abs(num(p[2])||0),dv=o.dv&&/^(m|km|cm)$/.test(o.dv)?o.dv:'m';
   const D=tachDS(o.diem).slice(0,4).map(x=>{const i=x.lastIndexOf('@');return i<0?null:[x.slice(0,i).trim(),num(x.slice(i+1))]}).filter(x=>x&&isFinite(x[1]));
   const M=Math.max(h,d,...D.map(x=>Math.abs(x[1])),1),sc=v=>v===0?0:Math.max(22,120*Math.abs(v)/M)*Math.sign(v);
   const ax=110,y0=40+Math.max(sc(h),...D.map(x=>sc(x[1])),20)+20,yd=y0+Math.max(-sc(-d),...D.map(x=>-sc(x[1])),20),Ht=yd+50,W=560;
   const yh=y0-sc(h),yt=y0+Math.abs(sc(d));
   const pt=[];const g=(x)=>{/* mặt đất: núi 140..300, rãnh 330..500 */
    if(x<140)return y0;if(x<=300){const t=(x-140)/160;return y0-(y0-yh)*Math.pow(Math.sin(Math.PI*t),1.6)}if(x<330)return y0+12*Math.pow(Math.sin(Math.PI/2*(x-300)/30),2);if(x<=500){const t=(x-330)/170;return y0+12+(yt-y0-12)*Math.pow(Math.sin(Math.PI*t),1.3)}return y0+12};
   for(let x=ax;x<=W-20;x+=4)pt.push([x,g(x)]);
   s+=`<rect x="${ax}" y="${f(y0)}" width="${W-20-ax}" height="${f(Ht-20-y0)}" fill="#bbdefb"/>`;
   s+=`<polygon points="${pt.map(q=>f(q[0])+','+f(q[1])).join(' ')} ${W-20},${f(Ht-20)} ${ax},${f(Ht-20)}" fill="#d7ccc8" stroke="#6d4c41" stroke-width="1.6"/>`;
   s+=L(ax,y0,W-20,y0,'#0d47a1',1.6,'stroke-dasharray="7 4"')+TX(W-22,y0-6,'Mực nước biển',{a:'end',c:12,m:'#0d47a1'});
   s+=MUI(ax,Ht-14,ax,22,'#000',1.5)+TX(ax+6,26,'Độ cao dương',{a:'start',c:12})+TX(ax+6,Ht-16,'Độ cao âm',{a:'start',c:12})+TX(ax-8,y0+5,'0',{a:'end',c:13});
   const daGhi=[];const muc=(y,x,nh,v)=>{const trung=daGhi.some(q=>Math.abs(q-y)<14);daGhi.push(y);return L(ax-4,y,x,y,'#c62828',1.2,'stroke-dasharray="4 3"')+(trung?'':TX(ax-8,y+5,vn(soVN(v,3))+' '+dv,{a:'end',c:13}))};
   if(h)s+=muc(yh,220,'',h);if(d)s+=muc(yt,415,'',-d);
   D.forEach(([t,v],i)=>{const x=440+i*24,y=y0-sc(v);s+=muc(y,x,'',v)+DOT(x,y,'#c62828',4)+NM(x+7,y-6,t,'start','#c62828')});
   return SVG(W,Ht,s)}
  const V=String(p[0]||'').split(',').slice(0,6).map(x=>{x=x.trim();const t=/[?!]$/.test(x)?x.slice(-1):'';return [num(x.replace(/[?!]$/,'')),t]});if(!V.length||V.some(v=>!isFinite(v[0])))return '';
  let mn=isFinite(num(p[1]))?num(p[1]):-30,mx=isFinite(num(p[2]))?num(p[2]):50;mn=Math.min(mn,Math.floor(Math.min(...V.map(v=>v[0]))/10)*10);mx=Math.max(mx,Math.ceil(Math.max(...V.map(v=>v[0]))/10)*10);
  if(mx-mn>200||mx<=mn)return '';const span=mx-mn,Hs=240,yT=34,yB=yT+Hs,Y=v=>yB-(v-mn)/span*Hs,nho=span<=40?1:span<=100?5:10,lon=span<=30?5:span<=100?10:20,dw=110;
  V.forEach(([v,t],i)=>{const cx=70+i*dw;s+=`<rect x="${cx-7}" y="${yT-12}" width="14" height="${Hs+24}" rx="7" fill="#fff" stroke="#555" stroke-width="1.4"/><circle cx="${cx}" cy="${yB+24}" r="12" fill="#e53935" stroke="#555" stroke-width="1.4"/><rect x="${cx-4}" y="${f(Y(v))}" width="8" height="${f(yB+16-Y(v))}" fill="#e53935"/>`;
   for(let u=Math.ceil(mn/nho)*nho;u<=mx;u+=nho){const y=Y(u),big=u%lon===0;s+=L(cx-9-(big?10:5),y,cx-9,y,'#333',big?1.2:.8);if(big)s+=TX(cx-22,y+4,vn(String(u)),{a:'end',c:10})}
   s+=TX(cx+12,yT-4,'°C',{a:'start',c:12})+TX(cx,yB+56,String.fromCharCode(97+i)+')',{c:13});
   if(t==='?')s+=TX(cx+32,Y(v)+4,'? °C',{a:'start',c:13,b:1,m:'#1565c0'});if(t==='!')s+=TX(cx+32,Y(v)+4,vn(soVN(v,1))+' °C',{a:'start',c:13,b:1})});
  return SVG(70+(V.length-1)*dw+80,yB+66,s)});

 /* ============================================================
   @img:s6_btranh:<icon>:<k>:<Tên>=<số biểu tượng>,…[:dv=<đơn vị>][:loai=<icon>=<màu>[=<tên>],…]
   — Biểu đồ tranh: icon = bong|ao|hoa|mat|oto|thu|sao; k = số ứng với mỗi biểu tượng.
     Số biểu tượng có thể lẻ (2.5 → 2 và nửa biểu tượng); '?' hoặc rỗng → hàng trống để HS vẽ.
     Nhiều loại trong một hàng: "Tên=2+3" kèm loai=… (mỗi loại một biểu tượng/màu, chú giải theo tên). Tối đa 8 hàng, 12 biểu tượng/hàng.
   ============================================================ */
 DK('s6_btranh',(p)=>{const ic=ICONS.includes(p[0])?p[0]:'sao',k=String(p[1]||'1').trim();if(!(giaTri(k)>0))return '';const o=tuyChon(p.slice(3),['dv','loai'],[]);
  const LO=o.loai?o.loai.split(',').slice(0,4).map(x=>{const a=x.split('=');return {i:ICONS.includes(a[0])?a[0]:ic,m:mau(a[1],null),t:a[2]||''}}):[{i:ic,m:null,t:''}];
  const it=tachDS(p[2]).slice(0,8).map(x=>{const i=x.indexOf('=');return [x.slice(0,i<0?x.length:i).trim(),i<0?'':x.slice(i+1).trim()]});if(!it.length)return '';
  const cnt=v=>v===''||v==='?'?null:v.split('+').map(num).map(z=>isFinite(z)?kep(z,0,12):0);
  const tong=it.map(([,v])=>{const c=cnt(v);return c?c.reduce((a,b)=>a+Math.ceil(b),0):0});if(tong.some(t=>t>12))return '';
  const c0=Math.max(84,...it.map(x=>TW(x[0],14)+24)),sz=26,step=31,c1=Math.max(180,Math.max(...tong)*step+24),rh=38,x0=16,y0=14;let s='';
  it.forEach(([ten,v],r)=>{const y=y0+r*rh;s+=`<rect x="${x0}" y="${y}" width="${f(c0)}" height="${rh}" fill="#fff" stroke="#26a69a" stroke-width="1.4"/><rect x="${f(x0+c0)}" y="${y}" width="${f(c1)}" height="${rh}" fill="#fff" stroke="#26a69a" stroke-width="1.4"/>`+TX(x0+c0/2,y+rh/2+5,ten,{c:14});
   const c=cnt(v);if(!c)return;let x=x0+c0+12+sz/2;c.forEach((z,t)=>{const lo=LO[Math.min(t,LO.length-1)];const nguyen=Math.floor(z+1e-9),le=z-nguyen;
    for(let q=0;q<nguyen;q++){s+=ICON(lo.i,x,y+rh/2,sz,lo.m);x+=step}
    if(le>1e-6){s+=ICON(lo.i,x,y+rh/2,sz,lo.m)+`<rect x="${f(x-sz/2+sz*le)}" y="${f(y+rh/2-sz/2-1)}" width="${f(sz*(1-le)+1.5)}" height="${sz+2}" fill="#fff"/>`;x+=step}})});
  let y=y0+it.length*rh+24;const chu='ứng với '+vn(k)+(o.dv?' '+o.dv:'')+')';
  if(LO.length===1||LO.every(l=>!l.t)){s+=TX(x0,y,'(Mỗi',{a:'start',c:13,i:1})+ICON(LO[0].i,x0+50,y-5,20,LO[0].m)+TX(x0+66,y,chu,{a:'start',c:13,i:1});y+=10}
  else{s+=TX(x0,y,'(Mỗi biểu tượng '+chu,{a:'start',c:13,i:1});LO.forEach(l=>{y+=26;s+=ICON(l.i,x0+12,y-5,20,l.m)+TX(x0+28,y,l.t,{a:'start',c:13})});y+=8}
  return SVG(Math.max(x0+c0+c1+16,x0+66+TW(chu,13)+16),y+8,s)});

 /* ============================================================
   @img:s6_gachdem:<gach|o|tick>:<Nhãn>=<số>,…[:cot=<tiêu đề 1>|<tiêu đề 2>]
   — Bảng kiểm đếm: gach = vạch thẳng nhóm 5 (vạch thứ năm gạch chéo); o = ô vuông gạch chéo; tick = dấu ✓. Số 0–40, tối đa 8 dòng.
   @img:s6_gachdem:phieu:<tiêu đề>|<câu hỏi>|<lựa chọn,…>[|<câu hỏi>|<lựa chọn,…>]
   — Phiếu hỏi (tối đa 3 câu), mỗi lựa chọn có ô □ để đánh dấu.
   ============================================================ */
 DK('s6_gachdem',(p)=>{const k=p[0];let s='';
  if(k==='phieu'){const a=p.slice(1).join(':').split('|').map(x=>x.trim());const td=a[0]||'PHIẾU HỎI';const Q=[];for(let i=1;i+1<a.length&&Q.length<3;i+=2)Q.push([a[i],a[i+1].split(',').map(x=>x.trim()).filter(Boolean).slice(0,6)]);if(!Q.length)return '';
   let W=Math.max(320,TW(td,16)+60,...Q.map(q=>TW(q[0],14)+60),...Q.map(q=>TW(q[1].join('     '),14)+q[1].length*24+60));W=Math.min(W,640);let y=44;let b=TX(W/2,y,td,{c:16,b:1,m:'#1565c0'});
   Q.forEach(([cau,ls],i)=>{y+=30;b+=TX(36,y,(Q.length>1?(i+1)+'. ':'')+cau,{a:'start',c:14});y+=28;let x=48;ls.forEach(l=>{const w=TW(l,14)+46;if(x+w>W-20){x=48;y+=28}b+=`<rect x="${x}" y="${y-13}" width="15" height="15" fill="#fff" stroke="#333" stroke-width="1.3"/>`+TX(x+22,y,l,{a:'start',c:14});x+=w})});
   y+=26;return SVG(W,y+12,`<rect x="12" y="12" width="${W-24}" height="${y-12}" rx="8" fill="#fffde7" stroke="#f9a825" stroke-width="1.6"/>`+b)}
  if(!/^(gach|o|tick)$/.test(k))return '';const o=tuyChon(p.slice(2),['cot'],[]);const it=tachDS(p[1]).slice(0,8).map(x=>{const i=x.lastIndexOf('=');return [x.slice(0,i).trim(),kep(Math.round(num(x.slice(i+1))||0),0,40)]}).filter(x=>x[0]!=='');if(!it.length)return '';
  const rong=n=>k==='gach'?Math.floor(n/5)*42+(n%5)*7:n*(k==='o'?18:17);
  const c0=Math.max(90,...it.map(x=>TW(x[0],14)+24)),c1=Math.max(150,...it.map(x=>rong(x[1])+28)),rh=32,x0=16;let y=14;const BD='#26a69a';
  if(o.cot){const [h1,h2]=o.cot.split('|');s+=`<rect x="${x0}" y="${y}" width="${f(c0)}" height="${rh}" fill="#e0f2f1" stroke="${BD}" stroke-width="1.3"/><rect x="${f(x0+c0)}" y="${y}" width="${f(c1)}" height="${rh}" fill="#e0f2f1" stroke="${BD}" stroke-width="1.3"/>`+TX(x0+c0/2,y+21,h1||'',{c:14,b:1})+TX(x0+c0+c1/2,y+21,h2||'',{c:14,b:1});y+=rh}
  it.forEach(([t,n])=>{s+=`<rect x="${x0}" y="${y}" width="${f(c0)}" height="${rh}" fill="#fff" stroke="${BD}" stroke-width="1.3"/><rect x="${f(x0+c0)}" y="${y}" width="${f(c1)}" height="${rh}" fill="#fff" stroke="${BD}" stroke-width="1.3"/>`+TX(x0+10,y+21,t,{a:'start',c:14});
   let x=x0+c0+14;const yt=y+7,yb=y+rh-7;
   if(k==='gach'){for(let g=0;g<n;g+=5){const m=Math.min(5,n-g);for(let q=0;q<Math.min(4,m);q++)s+=L(x+q*7,yt,x+q*7,yb,'#000',1.6);if(m===5)s+=L(x-4,yb-2,x+26,yt+2,'#000',1.6);x+=m===5?42:m*7}}
   else if(k==='o'){for(let q=0;q<n;q++){s+=`<rect x="${x}" y="${y+9}" width="14" height="14" fill="#fff" stroke="#333" stroke-width="1.1"/>`+L(x,y+23,x+14,y+9,'#333',1.1);x+=18}}
   else{for(let q=0;q<n;q++){s+=`<path d="M${x} ${y+16} L${x+4} ${y+22} L${x+12} ${y+9}" fill="none" stroke="#2e7d32" stroke-width="2"/>`;x+=17}}
   y+=rh});
  return SVG(x0+c0+c1+16,y+14,s)});

 /* ============================================================
   @img:s6_quat:<Tên>=<phần>,…[:pt][:kim=<ô>]
   — pt: biểu đồ hình quạt tròn theo %, nhãn % trên quạt, chú giải tên bên phải.
     Không pt: vòng quay chia ô theo tỉ lệ phần, tên ghi trên ô, ô cùng tên cùng màu, trên 12 ô thì chữ xoay theo bán kính;
     mũi tên cố định ở đỉnh; kim=<số thứ tự ô hoặc tên> vẽ kim từ tâm chỉ vào ô đó. 2–24 ô.
   ============================================================ */
 DK('s6_quat',(p)=>{const o=tuyChon(p.slice(1),['kim'],['pt']);const it=tachDS(p[0]).slice(0,24).map(x=>{const i=x.lastIndexOf('=');return i<0?[x.trim(),1]:[x.slice(0,i).trim(),giaTri(x.slice(i+1))]});
  if(it.length<2||it.some(x=>!(x[1]>0)))return '';const tong=it.reduce((a,b)=>a+b[1],0);
  const PAL=['#42a5f5','#ef5350','#ffee58','#66bb6a','#ab47bc','#ffa726','#26c6da','#ec407a','#8d6e63','#d4e157','#5c6bc0','#bdbdbd'];
  const ten=[...new Set(it.map(x=>x[0]))],cl=t=>PAL[ten.indexOf(t)%PAL.length];
  const r=120,cx=r+30,cy=r+40;let s='',a0=-90;const P=(a,rr)=>[cx+rr*Math.cos(a*Math.PI/180),cy+rr*Math.sin(a*Math.PI/180)];const mid=[];
  it.forEach(([t,v])=>{const da=v/tong*360,a1=a0+da,[x1,y1]=P(a0,r),[x2,y2]=P(a1,r);
   s+=it.length===1?'':`<path d="M${f(cx)} ${f(cy)} L${f(x1)} ${f(y1)} A${r} ${r} 0 ${da>180?1:0} 1 ${f(x2)} ${f(y2)} Z" fill="${cl(t)}" stroke="#fff" stroke-width="1.6"/>`;mid.push([a0+da/2,da]);a0=a1});
  s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#455a64" stroke-width="1.6"/>`;
  if(o.pt){let ly=cy-it.length*13+10;const lx=cx+r+30;let W=lx;
   it.forEach(([t,v],i)=>{const pc=v/tong*100,[a,da]=mid[i],nh=soVN(pc,1)+'%';if(da>=22){const [x,y]=P(a,r*.62);s+=TX(x,y+5,nh,{c:14,b:1})}else{const [x1,y1]=P(a,r),[x2,y2]=P(a,r+16);s+=L(x1,y1,x2,y2,'#333',1)+TX(x2+(Math.cos(a*Math.PI/180)>=0?4:-4),y2+5,nh,{a:Math.cos(a*Math.PI/180)>=0?'start':'end',c:13,b:1})}});
   ten.forEach((t,i)=>{const y=ly+i*26;s+=`<rect x="${lx}" y="${y-12}" width="16" height="16" fill="${cl(t)}" stroke="#455a64" stroke-width=".8"/>`+TX(lx+24,y+1,t,{a:'start',c:14});W=Math.max(W,lx+30+TW(t,14))});
   return SVG(W+16,Math.max(cy+r+24,ly+ten.length*26),s)}
  const xoay=it.length>12;it.forEach(([t],i)=>{const [a,da]=mid[i];const rr=xoay?r*.6:r*.62,[x,y]=P(a,rr);let ro=a;if(Math.cos(a*Math.PI/180)<0)ro=a+180;
   const cho=xoay?r*.72:Math.max(30,Math.min(r*1.1,2*r*.62*Math.sin(Math.min(da,180)*Math.PI/360))),c=kep(Math.min(xoay?11:14,cho/Math.max(TW(t,1),.1)),7,14);s+=xoay?TX(x,y+4,t,{c,r:ro,b:1}):TX(x,y+5,t,{c,b:1})});
  s+=`<circle cx="${cx}" cy="${cy}" r="9" fill="#fff" stroke="#455a64" stroke-width="1.5"/>`+`<polygon points="${cx},${cy-r+14} ${cx-10},${cy-r-14} ${cx+10},${cy-r-14}" fill="#c62828"/>`;
  if(o.kim){let i=parseInt(o.kim,10)-1;if(!(i>=0&&i<it.length))i=it.findIndex(x=>x[0]===o.kim);if(i>=0){const [x,y]=P(mid[i][0],r*.42);s+=MUI(cx,cy,x,y,'#263238',3,12)}}
  return SVG(2*cx,cy+r+20,s)});

 /* ============================================================
   @img:s6_thangkn:[moc=<p/q>,…][:diem=<Tên>@<p/q>,…]
   — Thang khả năng từ 0 đến 1: ngoặc "Có thể xảy ra", chú thích "Không xảy ra" (ở 0) và "Luôn xảy ra" (ở 1),
     các mốc phân số viết dọc dưới đoạn thẳng, các sự kiện đánh dấu bằng tam giác màu kèm tên. Tối đa 6 mốc, 5 điểm.
   ============================================================ */
 DK('s6_thangkn',(p)=>{const o=tuyChon(p,['moc','diem'],[]);const x0=110,x1=470,yL=128,X=v=>x0+(x1-x0)*v;let s='';
  const moc=String(o.moc||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,6).filter(m=>{const v=giaTri(m);return v>0&&v<1}).sort((a,b)=>giaTri(a)-giaTri(b)).filter((()=>{let tr=-1;return m=>{const v=giaTri(m);if((x1-x0)*v<26||(x1-x0)*(1-v)<26||(tr>=0&&(x1-x0)*(v-tr)<30))return false;tr=v;return true}})());
  const D=tachDS(o.diem).slice(0,5).map(x=>{const i=x.lastIndexOf('@');return i<0?null:[x.slice(0,i).trim(),giaTri(x.slice(i+1))]}).filter(x=>x&&x[1]>=0&&x[1]<=1);
  const yB=D.length?44:84;s+=`<path d="M${X(0)+2} ${yB+10} Q${X(0)+2} ${yB} ${X(0)+14} ${yB} L${(x0+x1)/2-8} ${yB} Q${(x0+x1)/2} ${yB} ${(x0+x1)/2} ${yB-8} Q${(x0+x1)/2} ${yB} ${(x0+x1)/2+8} ${yB} L${X(1)-14} ${yB} Q${X(1)-2} ${yB} ${X(1)-2} ${yB+10}" fill="none" stroke="#1565c0" stroke-width="1.6"/>`+TX((x0+x1)/2,yB-14,'Có thể xảy ra',{c:13,m:'#1565c0'});
  s+=L(x0,yL,x1,yL,'#000',2)+L(x0,yL-9,x0,yL+9,'#000',2)+L(x1,yL-9,x1,yL+9,'#000',2)+TX(x0,yL+28,'0',{c:15})+TX(x1,yL+28,'1',{c:15});
  moc.forEach(m=>{const x=X(giaTri(m));s+=L(x,yL-6,x,yL+6,'#000',1.6)+oSo(x,yL+30,m,{c:13}).s});
  const NH=[];D.forEach(([t,v],i)=>{const x=X(v),c=['#e53935','#43a047','#fb8c00','#8e24aa','#00897b'][i];s+=`<polygon points="${f(x)},${yL-3} ${f(x-7)},${yL-16} ${f(x+7)},${yL-16}" fill="${c}"/>`;const g=NH.find(q=>Math.abs(q.x-x)<16);if(g){g.t.push(t);g.c='#424242'}else NH.push({x,t:[t],c})});
  NH.forEach(q=>{const t=q.t.join(', ');s+=q.t.every(z=>PT.test(z))?NM(q.x,yL-22,t,'middle',q.c):TX(q.x,yL-22,t,{c:13,m:q.c,b:1})});
  s+=`<path d="M${x0-50} ${yL+60} L${x0-50} ${yL+14} L${x0-6} ${yL+14}" fill="none" stroke="#1565c0" stroke-width="1.3"/><polygon points="${x0-4},${yL+14} ${x0-12},${yL+10} ${x0-12},${yL+18}" fill="#1565c0"/>`+TX(x0-50,yL+78,'Không xảy ra',{c:13});
  s+=`<path d="M${x1+50} ${yL+60} L${x1+50} ${yL+14} L${x1+6} ${yL+14}" fill="none" stroke="#1565c0" stroke-width="1.3"/><polygon points="${x1+4},${yL+14} ${x1+12},${yL+10} ${x1+12},${yL+18}" fill="#1565c0"/>`+TX(x1+50,yL+78,'Luôn xảy ra',{c:13});
  return SVG(x1+110,yL+92,s)});

 /* ============================================================
   @img:s6_hinhdiem:<dt|tia|doan>:<điểm[@vị trí],…>[:ten=<d|xy>][:ngoai=<Tên>@<tren|duoi>,…][:kt=<A-B>=<nhãn>][:to=<A-B>,…][:bang=<A-B>,…][:goc=<Tên>]
   — dt: đường thẳng qua các điểm (ten=d ghi tên ở đầu phải; ten=xy ghi x, y ở hai đầu).
     tia: tia gốc là điểm đầu đi qua các điểm sau; tia + goc=<O> + ten=xy: hai tia đối Ox, Oy tô hai màu, tên tia trong ô màu.
     doan: đoạn thẳng nối điểm đầu và cuối. Vị trí sau '@' (số), bỏ trống thì cách đều.
     ngoai: điểm không thuộc đường; kt: mũi tên hai đầu dưới đoạn A-B ghi nhãn; to: tô màu đoạn; bang: gạch kí hiệu đoạn bằng nhau.
   @img:s6_hinhdiem:khung:<ss|cn|tr,…> — các khung: hai đường thẳng song song / cắt nhau / trùng nhau kèm chú thích.
   ============================================================ */
 DK('s6_hinhdiem',(p)=>{const k=p[0];let s='';
  if(k==='khung'){const ds=String(p[1]||'ss,cn,tr').split(',').filter(x=>/^(ss|cn|tr)$/.test(x)).slice(0,3);if(!ds.length)return '';const w=230,h=170;
   ds.forEach((t,i)=>{const x=10+i*w;s+=`<rect x="${x}" y="10" width="${w-10}" height="${h}" rx="6" fill="#fff" stroke="#90a4ae"/>`;
    if(t==='ss'){s+=L(x+20,95,x+200,45,'#000',1.6)+L(x+20,125,x+200,75,'#000',1.6)+NM(x+24,86,'a','start')+NM(x+24,145,'b','start')+CAP(x+(w-10)/2,158,'a // b',{c:13})}
    if(t==='cn'){s+=L(x+20,50,x+200,120,'#000',1.6)+L(x+20,120,x+200,50,'#000',1.6)+DOT(x+110,85)+NM(x+110,74,'P')+NM(x+24,44,'a','start')+NM(x+24,140,'b','start')+CAP(x+(w-10)/2,158,'a cắt b tại P',{c:13})}
    if(t==='tr'){s+=L(x+20,120,x+200,50,'#000',1.6);[[60,'A'],[110,'B'],[160,'C']].forEach(([u,n])=>{const y=120-(u-20)*70/180;s+=DOT(x+u,y)+NM(x+u-2,y-10,n)});s+=CAP(x+(w-10)/2,158,'AB và BC trùng nhau',{c:13})}});
   return SVG(ds.length*w+10,h+20,s)}
  if(!/^(dt|tia|doan)$/.test(k))return '';const o=tuyChon(p.slice(2),['ten','ngoai','kt','to','bang','goc'],[]);
  let D=String(p[1]||'').split(/,(?=\s*[^\d\s.])/).map(x=>x.trim()).filter(Boolean).slice(0,8).map((x,i)=>{const a=x.split('@');return [a[0].trim(),a.length>1?num(a[1]):i]});
  if(!D.length||D.some(d=>!isFinite(d[1])||!d[0]))return '';D=D.slice().sort((a,b)=>a[1]-b[1]);if(k==='tia'&&!o.goc){/* tia: gốc là điểm đầu theo thứ tự nhập */}
  const mn=D[0][1],mx=D[D.length-1][1],sp=mx-mn||1,xa=k==='doan'?70:110,xb=k==='doan'?470:430,X=v=>D.length===1?270:xa+(v-mn)/sp*(xb-xa),yL=80;
  const P={};D.forEach(([n,v])=>P[n]=X(v));const W=540;
  const ten=o.ten||'';
  if(k==='dt'){s+=L(30,yL,W-30,yL,'#000',1.8);if(ten.length===2&&ten!==ten.toUpperCase()){s+=NM(30,yL-10,ten[0],'start')+NM(W-30,yL-10,ten[1],'end')}else if(ten)s+=NM(W-34,yL-10,ten,'end')}
  if(k==='doan')s+=L(P[D[0][0]],yL,P[D[D.length-1][0]],yL,'#000',1.8);
  if(k==='tia'){const g=o.goc&&P[o.goc]!=null?o.goc:D[0][0],xg=P[g];
   if(o.goc){const c1='#e53935',c2='#1e88e5';s+=L(30,yL,xg,yL,c1,2.4)+L(xg,yL,W-30,yL,c2,2.4);const tn=ten.length===2?ten:'xy';
    [[46,tn[0],c1],[W-46,tn[1],c2]].forEach(([x,n,c])=>{s+=`<rect x="${x-11}" y="${yL-34}" width="22" height="22" rx="3" fill="${c}"/>`+NM(x,yL-17,n,'middle','#fff')})}
   else{s+=L(xg,yL,W-30,yL,'#000',1.8);if(ten)s+=NM(W-30,yL-10,ten.length===2?ten[1]:ten,'end')}}
  String(o.to||'').split(',').map(x=>x.split('-')).forEach(([a,b])=>{if(P[a]!=null&&P[b]!=null)s+=L(P[a],yL,P[b],yL,'#e53935',3.4)});
  String(o.bang||'').split(',').map(x=>x.split('-')).forEach(([a,b])=>{if(P[a]!=null&&P[b]!=null){const m=(P[a]+P[b])/2;s+=L(m-3,yL-7,m+3,yL+7,'#000',1.4)}});
  D.forEach(([n])=>{s+=DOT(P[n],yL,'#000',3.4)+NM(P[n],yL-12,n)});
  let yMax=yL+20;
  if(o.kt){const m=o.kt.match(/^(.+?)-(.+?)=(.*)$/);if(m&&P[m[1]]!=null&&P[m[2]]!=null){const a=Math.min(P[m[1]],P[m[2]]),b=Math.max(P[m[1]],P[m[2]]),y=yL+26;s+=L(a,yL+6,a,y+6,'#555',1)+L(b,yL+6,b,y+6,'#555',1)+MUI((a+b)/2,y,a,y,'#1565c0',1.3,7)+MUI((a+b)/2,y,b,y,'#1565c0',1.3,7)+TX((a+b)/2,y+20,vn(m[3]),{c:13,m:'#1565c0'});yMax=y+30}}
  if(o.ngoai){tachDS(o.ngoai).slice(0,3).forEach((x,i)=>{const a=x.split('@'),n=a[0].trim(),duoi=a[1]==='duoi',xx=(D.length>1?(P[D[0][0]]+P[D[1][0]])/2:200)+40+i*60,yy=duoi?yL+40:yL-40;s+=DOT(xx,yy,'#000',3.4)+NM(xx+8,yy-6,n,'start');if(duoi)yMax=Math.max(yMax,yy+20)})}
  return SVG(W,yMax+10,s)});

 /* ============================================================
   @img:s6_goc:<độ>[:ten=<xOy>][:cung=<n>[g]][:diem=<Tên>@<trong|ngoai>,…][:chuthich][:anso]
   — Góc đỉnh O, tia đầu nằm ngang. ten: 3 chữ (tia – đỉnh – tia). cung=n vẽ n cung, thêm 'g' để có gạch trên cung.
     180° vẽ góc bẹt (cung nửa tròn). diem: điểm trong/ngoài góc. chuthich: mũi tên chú thích "Đỉnh", "Cạnh".
     Mặc định ghi số đo và dòng "xÔy = …°" dưới hình; anso ẩn số đo.
   @img:s6_goc:loai — dãy góc nhọn, vuông, tù, bẹt với đường mốc 90° nét đứt và dòng bất đẳng thức.
   ============================================================ */
 const veGoc=(O,d,R,o)=>{/* trả các phần tử góc với đỉnh O=[x,y], tia 1 nằm ngang sang phải */
  const a=d*Math.PI/180,X=[O[0]+R,O[1]],Y=[O[0]+R*Math.cos(a),O[1]-R*Math.sin(a)];let s=L(O[0],O[1],X[0],X[1],'#000',1.8)+L(O[0],O[1],Y[0],Y[1],'#000',1.8);
  const n=kep(o.cung||1,0,3);for(let i=0;i<n;i++){const r=24+i*6;if(d===90&&o.vuong){continue}s+=`<path d="M${f(O[0]+r)} ${f(O[1])} A${r} ${r} 0 0 0 ${f(O[0]+r*Math.cos(a))} ${f(O[1]-r*Math.sin(a))}" fill="none" stroke="#c62828" stroke-width="1.4"/>`}
  if(d===90&&o.vuong)s+=`<polyline points="${O[0]+14},${O[1]} ${O[0]+14},${O[1]-14} ${O[0]},${O[1]-14}" fill="none" stroke="#c62828" stroke-width="1.4"/>`;
  if(o.gach&&n){const r=24+(n-1)*3,b=a/2;s+=L(O[0]+(r-5)*Math.cos(b),O[1]-(r-5)*Math.sin(b),O[0]+(r+11)*Math.cos(b),O[1]-(r+11)*Math.sin(b),'#c62828',1.4)}
  return {s,X,Y}};
 DK('s6_goc',(p)=>{let s='';
  if(p[0]==='loai'){const ds=[[55,'Góc nhọn','0° < xÔy < 90°',40],[90,'Góc vuông','xÔy = 90°',50],[130,'Góc tù','90° < xÔy < 180°',110],[180,'Góc bẹt','xÔy = 180°',115]],w=230,R=100;
   ds.forEach(([d,t,bd,ox],i)=>{const x=i*w,O=[x+ox,140];if(d!==90)s+=L(O[0],O[1],O[0],O[1]-R,'#90a4ae',1.2,'stroke-dasharray="5 4"');
    const g=d===180?{s:L(O[0]-95,O[1],O[0]+95,O[1],'#000',1.8)+`<path d="M${O[0]+22} ${O[1]} A22 22 0 0 0 ${O[0]-22} ${O[1]}" fill="none" stroke="#c62828" stroke-width="1.4"/>`,X:[O[0]+95,O[1]],Y:[O[0]-95,O[1]]}:veGoc(O,d,R,{cung:1,vuong:1});
    s+=g.s+NM(g.X[0]-4,g.X[1]+20,'x')+(d===180?NM(g.Y[0]+4,g.Y[1]+20,'y'):NM(g.Y[0]+(d>90?-10:10),g.Y[1]+4,'y'))+NM(O[0],O[1]+22,'O')+TX(x+w/2,O[1]+52,t,{c:14,b:1})+CAP(x+w/2,O[1]+76,bd,{c:14})});
   return SVG(4*w,236,s)}
  const d=num(p[0]);if(!(d>0&&d<=180))return '';const o=tuyChon(p.slice(1),['ten','cung','diem'],['chuthich','anso']);
  const tn=[...String(o.ten||'xOy')];if(tn.length!==3)return '';const cm=String(o.cung||'1').match(/^(\d)(g?)$/)||['','1',''];
  const D=o.diem?tachDS(o.diem).slice(0,3).map(x=>{const a=x.split('@');return [a[0].trim(),a[1]==='ngoai']}):[];const coNgoai=D.some(x=>x[1]);
  const R=170,rad=d*Math.PI/180;let O,g,W;
  if(d===180){O=[R+40,(D.some(x=>!x[1])||o.chuthich?120:60)];W=2*R+80;g={s:L(O[0]-R,O[1],O[0]+R,O[1],'#000',1.8),X:[O[0]+R,O[1]],Y:[O[0]-R,O[1]]};for(let i=0;i<+cm[1];i++){const r=24+i*6;g.s+=`<path d="M${O[0]+r} ${O[1]} A${r} ${r} 0 0 0 ${O[0]-r} ${O[1]}" fill="none" stroke="#c62828" stroke-width="1.4"/>`}}
  else{O=[40+Math.max(0,-R*Math.cos(rad)),36+R*Math.sin(rad)+(d<20?16:0)];W=O[0]+R+40;g=veGoc(O,d,R,{cung:+cm[1],gach:cm[2]==='g',vuong:d===90})}
  s+=g.s+NM(g.X[0]-6,g.X[1]+22,tn[0])+(d===180?NM(g.Y[0]+6,g.Y[1]+22,tn[2]):NM(g.Y[0]+(Math.cos(rad)<-.2?-12:12),g.Y[1]+4,tn[2]))+NM(O[0]-(d===180?0:4),O[1]+22,tn[1]);
  if(!o.anso&&d<180){const b=rad/2,rr=d===90?34:54;s+=TX(O[0]+rr*Math.cos(b)+8,O[1]-rr*Math.sin(b)+5,vn(String(d))+'°',{c:13,m:'#c62828'})}
  D.forEach(([n,ng],i)=>{let px,py;if(d===180){px=O[0]+30+i*40;py=ng?O[1]+46:O[1]-60}else if(ng){px=O[0]+R*.45+i*34;py=O[1]+42}else{const r=R*.6+i*22;px=O[0]+r*Math.cos(rad/2);py=O[1]-r*Math.sin(rad/2)}
   s+=DOT(px,py,'#1565c0',3.4)+NM(px+8,py-6,n,'start','#1565c0')});
  let H=O[1]+34;if(coNgoai)H+=36;
  if(o.chuthich){let cx,cy,p1,p2;if(d===180){cx=O[0]+20;cy=O[1]-78;p1=[O[0]-R*.55,O[1]-3];p2=[O[0]+R*.55,O[1]-3]}else{cx=O[0]+R*1.02*Math.cos(rad/2);cy=Math.max(20,O[1]-R*1.02*Math.sin(rad/2));if(d>100){cx=O[0]+R*.55;cy=Math.max(20,O[1]-R*.75*Math.sin(rad))}p1=[O[0]+R*.7*Math.cos(rad)+3,O[1]-R*.7*Math.sin(rad)];p2=[O[0]+R*.7,O[1]-3]}
   s+=TX(cx,cy,'Cạnh',{c:13,m:'#c62828',b:1})+MUI(cx-4,cy+4,p1[0],p1[1],'#c62828',1.1,7)+MUI(cx+4,cy+4,p2[0],p2[1],'#c62828',1.1,7);
   const ex=O[0]+(d===180?-70:34),ey=O[1]+(coNgoai?84:50);s+=TX(ex,ey,'Đỉnh',{c:13,m:'#c62828',b:1})+MUI(ex-(d===180?-14:14),ey-12,O[0]+(d===180?-3:2),O[1]+5,'#c62828',1.1,7);H=Math.max(H,ey+6)}
  if(!o.anso){H+=16;s+=CAP(W/2,H,tenGoc(tn.join(''))+' = '+vn(String(d))+'°',{c:15});H+=6}
  return SVG(W,H+10,s)});

 /* ============================================================
   @img:s6_thuocdo:goc:<độ>[:trai|phai][:ten=<mOn>][:anso]
   — Thước đo góc nửa tròn (vạch 1°, 5°, 10°; hai dãy số ngược chiều), tâm ở đỉnh O; tia gốc nằm ngang sang phải (phai, mặc định) hoặc sang trái (trai).
     Tia cần đọc tô xanh; dòng "mÔn = …°" dưới hình (anso: ẩn).
   @img:s6_thuocdo:thang:<độ dài mm>[:<nối mm>][:ten=AB][:trungdiem]
   — Thước thẳng vạch mm đặt dưới đoạn thẳng (≤ 300 mm). <nối mm>: thước chỉ dài <nối> mm, đo hai lần và cộng (AB = AM + MB).
     trungdiem: đánh dấu trung điểm M và ghi AM = MB.
   ============================================================ */
 DK('s6_thuocdo',(p)=>{let s='';
  if(p[0]==='goc'){const d=num(p[1]);if(!(d>=0&&d<=180))return '';const o=tuyChon(p.slice(2),['ten'],['trai','phai','anso']);const tn=[...String(o.ten||'xOy')];if(tn.length!==3)return '';
   const R=170,cx=240,cy=230,W=480,P=(a,r)=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)];
   s+=`<path d="M${cx-R} ${cy} A${R} ${R} 0 0 1 ${cx+R} ${cy} Z" fill="#e3f2fd" fill-opacity=".75" stroke="#1565c0" stroke-width="1.4"/><path d="M${cx-R+44} ${cy} A${R-44} ${R-44} 0 0 1 ${cx+R-44} ${cy}" fill="none" stroke="#90caf9" stroke-width="1"/>`;
   for(let a=0;a<=180;a++){const l=a%10===0?14:a%5===0?9:5,[x1,y1]=P(a,R),[x2,y2]=P(a,R-l);s+=L(x1,y1,x2,y2,'#0d47a1',a%10===0?1:.6);
    if(a%10===0){const [x3,y3]=P(a,R-24),[x4,y4]=P(a,R-38);s+=TX(x3,y3+3,String(180-a),{c:9,m:'#0d47a1',r:90-a})+TX(x4,y4+3,String(a),{c:9,m:'#c62828',r:90-a})}}
   s+=`<circle cx="${cx}" cy="${cy}" r="2.5" fill="#000"/>`;const goc=o.trai?180:0,b=o.trai?180-d:d,[gx,gy]=P(goc,R+40),[bx,by]=P(b,R+40);
   s+=L(cx,cy,gx,gy,'#000',1.8)+L(cx,cy,bx,by,'#1e88e5',2.4)+NM(gx+(o.trai?4:-4),gy+18,tn[0],o.trai?'start':'end')+NM(bx+(Math.cos(b*Math.PI/180)>=0?8:-8),by+(by<30?14:0),tn[2],Math.cos(b*Math.PI/180)>=0?'start':'end')+NM(cx,cy+20,tn[1]);
   let H=cy+28;if(!o.anso){H+=22;s+=CAP(W/2,H,tenGoc(tn.join(''))+' = '+vn(String(d))+'°',{c:15})}return SVG(W,H+12,s)}
  if(p[0]!=='thang')return '';const Lm=num(p[1]);if(!(Lm>0&&Lm<=300))return '';const o=tuyChon(p.slice(2),['ten'],['trungdiem']);const nm=o._.length?num(o._[0]):NaN;const noi=isFinite(nm)&&nm>0&&nm<Lm?nm:0;
  const tn=[...String(o.ten||'AB')];if(tn.length!==2)return '';const k=Math.min(4,560/(Lm+12)),x0=30,yS=50,ruler=(xs,mm,y)=>{const w=mm*k+16;let r=`<rect x="${f(xs-8)}" y="${y}" width="${f(w)}" height="46" rx="3" fill="#ffe0b2" stroke="#bf8040" stroke-width="1.2"/>`;
    for(let u=0;u<=mm;u++){const x=xs+u*k,l=u%10===0?16:u%5===0?11:6;if(k<1.6&&u%10&&u%5)continue;r+=L(x,y,x,y+l,'#5d4037',u%10===0?1:.6);if(u%10===0)r+=TX(x,y+30,String(u/10),{c:11,m:'#3e2723'})}return r+(k*10>=34?TX(xs+7,y+30,'cm',{a:'start',c:9,m:'#3e2723'}):'')};
  const xA=x0+8,xB=xA+Lm*k;
  if(noi){s+=ruler(xA,noi,yS+12)+ruler(xA+noi*k,Math.ceil((Lm-noi)/10)*10,yS+62).replace(/<rect/,'<rect fill-opacity=".9"');const xM=xA+noi*k;
   s+=L(xA,yS,xB,yS,'#000',2)+DOT(xA,yS)+DOT(xM,yS)+DOT(xB,yS)+NM(xA,yS-10,tn[0])+NM(xM,yS-10,'M')+NM(xB,yS-10,tn[1])+L(xA,yS,xA,yS+12,'#1565c0',1,'stroke-dasharray="3 2"')+L(xM,yS,xM,yS+62,'#1565c0',1,'stroke-dasharray="3 2"')+L(xB,yS,xB,yS+62,'#1565c0',1,'stroke-dasharray="3 2"');
   const a=soVN(noi/10,1),b=soVN((Lm-noi)/10,1),c=soVN(Lm/10,1);s+=CAP(x0,yS+142,`${tn.join('')} = ${tn[0]}M + M${tn[1]} = ${a} + ${b} = ${c} (cm)`,{a:'start',c:14});return SVG(Math.max(xB+40,x0+420),yS+156,s)}
  s+=ruler(xA,Math.ceil(Lm/10)*10,yS+8)+L(xA,yS,xB,yS,'#000',2)+DOT(xA,yS)+DOT(xB,yS)+NM(xA,yS-10,tn[0])+NM(xB,yS-10,tn[1]);let H=yS+70;
  if(o.trungdiem){const xM=(xA+xB)/2;s+=DOT(xM,yS,'#c62828')+NM(xM,yS-10,'M','middle','#c62828')+L((xA+xM)/2-3,yS-6,(xA+xM)/2+3,yS+6,'#000',1.4)+L((xM+xB)/2-3,yS-6,(xM+xB)/2+3,yS+6,'#000',1.4);H+=24;s+=CAP(x0,H,`${tn[0]}M = M${tn[1]} = ${soVN(Lm/20,2)} cm`,{a:'start',c:14})}
  else{H+=24;s+=CAP(x0,H,`Đoạn thẳng ${tn.join('')} dài ${vn(String(Lm))} mm`,{a:'start',c:14})}
  return SVG(Math.max(xA+Math.ceil(Lm/10)*10*k+40,340),H+14,s)});

 /* ============================================================
   @img:s6_luoidiem:<cột>x<hàng>:<Tên>@<x,y>,…[:doan=<A-B>,…][:dt=<A-B>,…]
   — Giấy kẻ ô (tối đa 14 × 10 ô), điểm nằm ở nút lưới: x tính từ trái, y tính từ trên (0 … số ô).
     doan: nối đoạn thẳng; dt: đường thẳng qua hai điểm, kéo dài tới mép lưới.
   ============================================================ */
 DK('s6_luoidiem',(p)=>{const m=String(p[0]||'').match(/^(\d+)x(\d+)$/);if(!m)return '';const nc=+m[1],nr=+m[2];if(nc<1||nr<1||nc>14||nr>10)return '';
  const o=tuyChon(p.slice(2),['doan','dt'],[]);const S=32,x0=24,y0=24,X=v=>x0+v*S,Y=v=>y0+v*S;const P={};
  String(p[1]||'').split(/,(?=\s*[^\d\s.-])/).slice(0,12).forEach(t=>{const mm=t.trim().match(/^(.+?)@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/);if(mm){const a=kep(+mm[2],0,nc),b=kep(+mm[3],0,nr);P[mm[1].trim()]=[a,b]}});
  if(!Object.keys(P).length)return '';let s='';
  for(let i=0;i<=nc;i++)s+=L(X(i),Y(0),X(i),Y(nr),'#b3e5fc',1);for(let j=0;j<=nr;j++)s+=L(X(0),Y(j),X(nc),Y(j),'#b3e5fc',1);
  String(o.dt||'').split(',').map(x=>x.split('-')).forEach(([a,b])=>{if(!P[a]||!P[b])return;const [x1,y1]=P[a],[x2,y2]=P[b];if(x1===x2&&y1===y2)return;
   /* kéo dài tới mép lưới */let t0=-1e9,t1=1e9;const dx=x2-x1,dy=y2-y1;[[dx,x1,0,nc],[dy,y1,0,nr]].forEach(([d,q,lo,hi])=>{if(Math.abs(d)<1e-9)return;let ta=(lo-q)/d,tb=(hi-q)/d;if(ta>tb)[ta,tb]=[tb,ta];t0=Math.max(t0,ta);t1=Math.min(t1,tb)});
   s+=L(X(x1+dx*t0),Y(y1+dy*t0),X(x1+dx*t1),Y(y1+dy*t1),'#1565c0',1.8)});
  String(o.doan||'').split(',').map(x=>x.split('-')).forEach(([a,b])=>{if(P[a]&&P[b])s+=L(X(P[a][0]),Y(P[a][1]),X(P[b][0]),Y(P[b][1]),'#000',2)});
  Object.keys(P).forEach(n=>{const [a,b]=P[n];s+=DOT(X(a),Y(b),'#c62828',3.8)+`<rect x="${f(X(a)+4)}" y="${f(Y(b)-21)}" width="${f(TW(n,16)+4)}" height="17" fill="#fff" fill-opacity=".85"/>`+NM(X(a)+6,Y(b)-7,n,'start')});
  return SVG(X(nc)+24,Y(nr)+24,s)});
})();
;
