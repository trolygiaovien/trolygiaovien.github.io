/* omr.js – Chấm phiếu tô trắc nghiệm bằng camera hoặc ảnh chụp (Trợ lý Giáo viên, tự viết – v15.9.343).
   Ảnh chỉ xử lý ngay trên máy, không gửi đi đâu. Đọc mã QR bằng thư viện jsQR (Apache License 2.0, tệp omr_jsqr.js). */
(function(){
'use strict';
const G=window.OMR_G;if(!G)return;
const L='ABCD';
/* ---------------- xử lý ảnh ---------------- */
function xam(id){const d=id.data,n=id.width*id.height,g=new Uint8ClampedArray(n);for(let i=0,j=0;i<n;i++,j+=4)g[i]=(d[j]*77+d[j+1]*150+d[j+2]*29)>>8;return g}
/* tìm 4 ô vuông đen ở góc (ảnh xám đã thu nhỏ) */
function timGoc(g,w,h){
 const n=w*h,I=new Float64Array((w+1)*(h+1));
 for(let y=0;y<h;y++){let s=0;for(let x=0;x<w;x++){s+=g[y*w+x];I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+s}}
 const r=Math.max(7,Math.round(Math.min(w,h)/14)),m=new Uint8Array(n);
 for(let y=0;y<h;y++){const y0=Math.max(0,y-r),y1=Math.min(h,y+r+1);for(let x=0;x<w;x++){const x0=Math.max(0,x-r),x1=Math.min(w,x+r+1);
  const s=I[y1*(w+1)+x1]-I[y0*(w+1)+x1]-I[y1*(w+1)+x0]+I[y0*(w+1)+x0],mean=s/((y1-y0)*(x1-x0));if(g[y*w+x]<mean*0.72&&g[y*w+x]<150)m[y*w+x]=1}}
 const lab=new Int32Array(n),st=[],q=new Int32Array(n);let id=0;
 const mn=Math.min(w,h),smin=Math.max(5,mn*0.012),smax=mn*0.11;
 for(let p=0;p<n;p++){if(!m[p]||lab[p])continue;id++;let qh=0,qt=0;q[qt++]=p;lab[p]=id;let c=0,sx=0,sy=0,x0=1e9,x1=-1,y0=1e9,y1=-1;
  while(qh<qt){const v=q[qh++],x=v%w,y=(v-x)/w;c++;sx+=x;sy+=y;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
   if(x>0&&m[v-1]&&!lab[v-1]){lab[v-1]=id;q[qt++]=v-1}if(x<w-1&&m[v+1]&&!lab[v+1]){lab[v+1]=id;q[qt++]=v+1}
   if(y>0&&m[v-w]&&!lab[v-w]){lab[v-w]=id;q[qt++]=v-w}if(y<h-1&&m[v+w]&&!lab[v+w]){lab[v+w]=id;q[qt++]=v+w}}
  const bw=x1-x0+1,bh=y1-y0+1;if(bw<smin||bh<smin||bw>smax||bh>smax)continue;const ar=bw/bh;if(ar<0.55||ar>1.8)continue;const fill=c/(bw*bh);if(fill<0.8)continue;
  st.push({x:sx/c,y:sy/c,s:Math.sqrt(c)})}
 if(st.length<4)return null;
 /* mỗi góc: ứng viên cực trị; các ô góc phải gần cùng cỡ */
 const pick=f=>st.reduce((a,b)=>f(b)>f(a)?b:a);
 const tl=pick(p=>-p.x-p.y),tr=pick(p=>p.x-p.y),bl=pick(p=>p.y-p.x),br=pick(p=>p.x+p.y);
 const S=[tl,tr,bl,br];if(new Set(S).size<4)return null;
 const sm=S.map(p=>p.s),mx=Math.max(...sm),mi=Math.min(...sm);if(mi<mx*0.45)return null;
 const ar=Math.abs(((tr.x-tl.x)*(bl.y-tl.y)-(tr.y-tl.y)*(bl.x-tl.x)));if(ar<n*0.08)return null;
 /* tỉ lệ cạnh gần đúng của phiếu (140:230) */
 const dw=Math.hypot(tr.x-tl.x,tr.y-tl.y),dh=Math.hypot(bl.x-tl.x,bl.y-tl.y),k=dh/dw,k0=(G.C[2][1]-G.C[0][1])/(G.C[1][0]-G.C[0][0]);if(k<k0*0.6||k>k0*1.6)return null;
 return S}
/* ma trận chiếu mm → điểm ảnh */
function homog(src,dst){/* src: [[x,y]] mm, dst: [[u,v]] px; trả hàm f(x,y)->[u,v] */
 const A=[],b=[];for(let i=0;i<4;i++){const [x,y]=src[i],[u,v]=dst[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)}
 for(let c=0;c<8;c++){let p=c;for(let r=c+1;r<8;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];[b[c],b[p]]=[b[p],b[c]];
  for(let r=0;r<8;r++){if(r===c)continue;const f=A[r][c]/A[c][c];for(let k=c;k<8;k++)A[r][k]-=f*A[c][k];b[r]-=f*b[c]}}
 const h=b.map((v,i)=>v/A[i][i]);return (x,y)=>{const z=h[6]*x+h[7]*y+1;return [(h[0]*x+h[1]*y+h[2])/z,(h[3]*x+h[4]*y+h[5])/z]}}
function lay(g,w,h,u,v){const x=Math.max(0,Math.min(w-1.001,u)),y=Math.max(0,Math.min(h-1.001,v)),x0=x|0,y0=y|0,fx=x-x0,fy=y-y0,i=y0*w+x0;
 return g[i]*(1-fx)*(1-fy)+g[i+1]*fx*(1-fy)+g[i+w]*(1-fx)*fy+g[i+w+1]*fx*fy}
function trungBinhTron(F,g,w,h,cx,cy,r){let s=0,c=0;for(let a=-r;a<=r+1e-9;a+=r/3)for(let b=-r;b<=r+1e-9;b+=r/3){if(a*a+b*b>r*r)continue;const [u,v]=F(cx+a,cy+b);s+=lay(g,w,h,u,v);c++}return s/c}
/* ---------------- đọc một ảnh ---------------- */
function docAnh(nguon,opt){/* nguon: canvas/img/video; trả {ok,loi,qr,stt,ans,mucDo,F,...} */
 opt=opt||{};const W0=nguon.videoWidth||nguon.naturalWidth||nguon.width,H0=nguon.videoHeight||nguon.naturalHeight||nguon.height;if(!W0||!H0)return {ok:false,loi:'Chưa có hình.'};
 const cv=document.createElement('canvas');cv.width=W0;cv.height=H0;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(nguon,0,0,W0,H0);
 const full=cx.getImageData(0,0,W0,H0),g=xam(full);
 const sc=Math.min(1,900/Math.max(W0,H0)),w=Math.max(1,Math.round(W0*sc)),h=Math.max(1,Math.round(H0*sc));
 const c2=document.createElement('canvas');c2.width=w;c2.height=h;const x2=c2.getContext('2d',{willReadFrequently:true});x2.drawImage(cv,0,0,w,h);const gs=xam(x2.getImageData(0,0,w,h));
 const S=timGoc(gs,w,h);
 if(!S){const qr=docQRthang(full);return {ok:false,loi:'Chưa thấy đủ 4 ô vuông đen ở góc phiếu.',qrTho:qr}}
 const F=homog(G.C,S.map(p=>[p.x/sc,p.y/sc]));
 /* mã QR: dựng lại vùng QR thẳng góc */
 const Q=G.QR,N=Q[2]+4,R=10,qc=document.createElement('canvas');qc.width=qc.height=N*R;const qx=qc.getContext('2d');const qi=qx.createImageData(N*R,N*R);
 for(let y=0;y<N*R;y++)for(let x=0;x<N*R;x++){const [u,v]=F(Q[0]-2+x/R,Q[1]-2+y/R);const val=lay(g,W0,H0,u,v),k=(y*N*R+x)*4;qi.data[k]=qi.data[k+1]=qi.data[k+2]=val;qi.data[k+3]=255}
 let qr=null;try{const r=window.jsQR&&jsQR(qi.data,N*R,N*R,{inversionAttempts:'dontInvert'});qr=r&&r.data}catch(_){}
 if(!qr)qr=docQRthang(full);
 /* trắng / đen tham chiếu */
 const den=G.C.map(([x,y])=>trungBinhTron(F,g,W0,H0,x,y,G.MK*0.25)).reduce((a,b)=>a+b)/4;
 const mau=[];for(let y=44;y<G.H-14;y+=3.1)for(let x=31;x<G.W-5;x+=2.9){const [u,v]=F(x,y);mau.push(lay(g,W0,H0,u,v))}mau.sort((a,b)=>a-b);const trang=mau[Math.floor(mau.length*0.9)];
 const dd=v=>Math.max(0,Math.min(1,(trang-v)/Math.max(30,trang-den)));
 const chon=arr=>{/* arr: độ đậm từng ô → chỉ số | -1 trống | -2 tô nhiều */
  const s=arr.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]),a=s[0],b=s[1]||[0,-1],med=s.length>2?s[Math.floor(s.length/2)][0]:b[0];
  if(a[0]>=0.42&&b[0]>=0.42&&a[0]-b[0]<0.2)return -2;
  if(a[0]>=0.42||(a[0]>=0.3&&a[0]-med>=0.22))return a[1];return -1};
 const info=parseQR(qr);const cnt=info?info.cnt:null;
 const nC=cnt?cnt.length:G.MAX,ans=[],md=[];
 for(let i=0;i<nC;i++){const k=cnt?Math.max(0,Math.min(4,cnt[i])):4;if(!k){ans.push(-1);md.push([]);continue}const v=[];for(let j=0;j<k;j++){const p=omrPos(i,j);v.push(dd(trungBinhTron(F,g,W0,H0,p.x,p.y,G.R*0.62)))}md.push(v);ans.push(chon(v))}
 const so=G.STT.x.map(x=>{const v=[];for(let d=0;d<10;d++)v.push(dd(trungBinhTron(F,g,W0,H0,x,G.STT.y0+d*G.STT.dy,G.R*0.62)));return chon(v)});
 let stt=null;if(so[1]>=0)stt=(so[0]>=0?so[0]:0)*10+so[1];else if(so[0]>=0)stt=so[0]*10;
 return {ok:!!info,loi:info?'':(qr&&/^TLGVK1\|/.test(qr)?'':'Không đọc được mã QR của phiếu – để phiếu phẳng, đủ sáng, rồi chụp lại.'),qr,info,ans,md,stt,sttLoi:so.some(x=>x===-2),F,W0,H0,g,anh:cv}}
function docQRthang(full){try{if(!window.jsQR)return null;const W=full.width,H=full.height,s=Math.min(1,1000/Math.max(W,H));let d=full.data,w=W,h=H;
 if(s<1){const c=document.createElement('canvas');w=Math.round(W*s);h=Math.round(H*s);c.width=w;c.height=h;const t=document.createElement('canvas');t.width=W;t.height=H;t.getContext('2d').putImageData(full,0,0);c.getContext('2d').drawImage(t,0,0,w,h);d=c.getContext('2d').getImageData(0,0,w,h).data}
 const r=jsQR(d,w,h);return r&&r.data}catch(_){return null}}
function parseQR(t){const m=/^TLGV1\|([A-Za-z0-9]+)\|([0-9]+)\|([0-4]+)$/.exec(String(t||''));if(!m)return null;return {id:m[1],ma:+m[2],cnt:m[3].split('').map(Number)}}
function parseKhoa(t){const p=String(t||'').split('|');if(p[0]!=='TLGVK1'||p.length<5)return null;const k={};p.slice(4).join('|').split(';').forEach(s=>{const [ma,a,o]=s.split(':');if(ma!=null&&a)k[+ma]={a,o:o?o.split('.').map(Number):[]}});return {id:p[1],d:+p[2]||0,t:p[3],k}}
/* ảnh xem lại: phiếu nắn thẳng + đánh dấu */
function anhXemLai(R,key){const s=2.4,W=Math.round(G.W*s),H=Math.round(G.H*s),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),im=x.createImageData(W,H);
 for(let y=0;y<H;y++)for(let X=0;X<W;X++){const [u,v]=R.F(X/s,y/s),val=lay(R.g,R.W0,R.H0,u,v),k=(y*W+X)*4;im.data[k]=im.data[k+1]=im.data[k+2]=val;im.data[k+3]=255}
 x.putImageData(im,0,0);x.lineWidth=2;
 R.ans.forEach((a,i)=>{const dung=key?L.indexOf(key[i]):-1;if(dung>=0){const p=omrPos(i,dung);x.strokeStyle='#16a34a';x.beginPath();x.arc(p.x*s,p.y*s,G.R*s+2,0,7);x.stroke()}
  if(a>=0&&a!==dung){const p=omrPos(i,a);x.strokeStyle='#dc2626';x.beginPath();x.moveTo((p.x-2.4)*s,(p.y-2.4)*s);x.lineTo((p.x+2.4)*s,(p.y+2.4)*s);x.moveTo((p.x+2.4)*s,(p.y-2.4)*s);x.lineTo((p.x-2.4)*s,(p.y+2.4)*s);x.stroke()}
  if(a===-2){const p=omrPos(i,0);x.fillStyle='rgba(234,88,12,.25)';x.fillRect((p.x-3)*s,(p.y-3)*s,(G.A.dx*3+6)*s,6*s)}});
 return c.toDataURL('image/jpeg',0.72)}
window.OMR_CORE={docAnh,parseQR,parseKhoa,anhXemLai,timGoc,homog};

/* ---------------- giao diện ---------------- */
const $=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEYS=()=>{try{return JSON.parse(localStorage.getItem('tlgv_omrKeys')||'{}')}catch(_){return {}}};
const KQ=id=>{try{return JSON.parse(localStorage.getItem('tlgv_omrKQ_'+id)||'[]')}catch(_){return []}};
const luuKQ=(id,a)=>{try{localStorage.setItem('tlgv_omrKQ_'+id,JSON.stringify(a))}catch(_){}};
let cur=null,vid=null,luong=null,chay=false,lanCuoi='',dem=0,anhKQ={};
function dsHS(){try{const v=typeof store!=='undefined'?store.get('ds',''):JSON.parse(localStorage.getItem('tlgv_ds')||'""');return String(v||'').split('\n').map(x=>x.trim()).filter(Boolean)}catch(_){return []}}
function bip(ok){try{const a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),gn=a.createGain();o.frequency.value=ok?880:300;gn.gain.value=0.08;o.connect(gn);gn.connect(a.destination);o.start();o.stop(a.currentTime+(ok?0.12:0.25));setTimeout(()=>a.close(),400)}catch(_){}}
function veKhoa(){const ks=KEYS(),ids=Object.keys(ks).sort((a,b)=>(ks[b].ts||0)-(ks[a].ts||0));const s=$('#omr-khoa');if(!s)return;
 s.innerHTML=ids.length?ids.map(id=>`<option value="${E(id)}">${E(ks[id].t||id)} · ${Object.keys(ks[id].k||{}).length} mã đề · ${new Date(ks[id].ts||Date.now()).toLocaleDateString('vi-VN')}</option>`).join(''):'<option value="">— Chưa có khóa chấm —</option>';
 if(cur&&ks[cur])s.value=cur;else{cur=ids[0]||null}veKQ()}
function chamDiem(key,ma,ans){const k=key.k[ma]||key.k[Object.keys(key.k)[0]];if(!k)return null;let dung=0,tong=0;const ct=[];
 for(let i=0;i<k.a.length;i++){const d=k.a[i];if(!L.includes(d)){ct.push('·');continue}tong++;const a=ans[i];if(a>=0&&L[a]===d){dung++;ct.push('✓')}else ct.push(a===-2?'*':a>=0?L[a]:'–')}
 return {dung,tong,ct,diem:key.d?Math.round(dung*key.d*100)/100:null,k}}
function themKQ(R){const ks=KEYS(),key=ks[R.info.id];if(!key){thongBao(`Phiếu mã <b>${E(R.info.id)}</b> chưa có khóa chấm trên máy này. Hãy quét <b>mã khóa chấm</b> in ở trang Đáp án (hoặc mở đề đã tạo trên máy này).`,'loi');bip(false);return false}
 if(cur!==R.info.id){cur=R.info.id;const s=$('#omr-khoa');if(s)s.value=cur}
 const c=chamDiem(key,R.info.ma,R.ans);if(!c){thongBao('Không tìm thấy đáp án cho mã đề '+R.info.ma,'loi');return false}
 const ds=dsHS(),ten=R.stt?ds[R.stt-1]||'':'';const arr=KQ(cur);const row={stt:R.stt,ten,ma:R.info.ma,ans:R.ans.map(a=>a>=0?L[a]:a===-2?'*':'-').join(''),dung:c.dung,tong:c.tong,diem:c.diem,t:Date.now(),canh:R.sttLoi?'Số thứ tự tô chưa rõ':''};
 const i=arr.findIndex(x=>x.stt!=null&&x.stt===row.stt&&x.ma===row.ma);if(i>=0)arr[i]=row;else arr.push(row);luuKQ(cur,arr);
 try{anhKQ[cur+'|'+row.stt+'|'+row.ma]=anhXemLai(R,c.k.a)}catch(_){}
 thongBao(`✅ Đã chấm: ${row.stt!=null?'STT '+String(row.stt).padStart(2,'0'):'<b>chưa tô STT</b>'}${ten?' – '+E(ten):''} · mã đề ${row.ma||'—'} · <b>${c.dung}/${c.tong}</b> câu đúng${c.diem!=null?' · '+String(c.diem).replace('.',',')+' điểm':''}${i>=0?' (đã thay kết quả cũ)':''}`,'ok');bip(true);veKQ();return true}
function thongBao(h,loai){const b=$('#omr-tb');if(!b)return;b.innerHTML=h;b.className='omr-tb '+(loai||'')}
function veKQ(){const o=$('#omr-kq');if(!o)return;const ks=KEYS(),key=cur&&ks[cur];if(!key){o.innerHTML='<p class="note">Chưa chọn khóa chấm.</p>';return}
 const arr=KQ(cur).sort((a,b)=>(a.stt==null?999:a.stt)-(b.stt==null?999:b.stt));
 let h=`<p class="note">Đã chấm <b>${arr.length}</b> phiếu${arr.length?` · điểm trung bình phần trắc nghiệm: <b>${(arr.reduce((s,r)=>s+(r.diem!=null?r.diem:r.dung),0)/arr.length).toFixed(2).replace('.',',')}</b>${key.d?'':' câu đúng'}`:''}.</p>`;
 if(arr.length){h+=`<div style="overflow:auto"><table class="omr-bang"><tr><th>STT</th><th>Họ và tên</th><th>Mã đề</th><th>Đúng</th><th>Điểm TN</th><th>Bài làm (✓ đúng · chữ cái = em chọn sai · – bỏ trống · * tô nhiều)</th><th></th></tr>`+arr.map((r,i)=>{const c=chamDiem(key,r.ma,r.ans.split('').map(x=>x==='*'?-2:L.indexOf(x)));const k2=cur+'|'+r.stt+'|'+r.ma;
  return `<tr><td>${r.stt!=null?String(r.stt).padStart(2,'0'):'<b style="color:#c2410c">?</b>'}</td><td>${E(r.ten)}${r.canh?`<br><small style="color:#c2410c">${E(r.canh)}</small>`:''}</td><td>${r.ma||'—'}</td><td><b>${r.dung}/${r.tong}</b></td><td>${r.diem!=null?String(r.diem).replace('.',','):''}</td><td style="font-family:monospace;letter-spacing:1px;white-space:nowrap">${c?c.ct.map((x,j)=>`<span title="Câu ${j+1}" style="color:${x==='✓'?'#16a34a':x==='·'?'#94a3b8':'#dc2626'}">${x}</span>`).join(''):''}</td><td style="white-space:nowrap">${anhKQ[k2]?`<button class="btn sec" data-omr-xem="${E(k2)}" style="padding:3px 8px">🖼</button>`:''}<button class="btn sec" data-omr-xoa="${i}" style="padding:3px 8px">✕</button></td></tr>`}).join('')+'</table></div>';
  /* thống kê từng câu theo đề gốc */
  const tk={};arr.forEach(r=>{const k=key.k[r.ma]||key.k[Object.keys(key.k)[0]];if(!k)return;for(let i=0;i<k.a.length;i++){if(!L.includes(k.a[i]))continue;const g=(k.o&&k.o.length===k.a.length?k.o[i]:i);tk[g]=tk[g]||[0,0];tk[g][1]++;if(r.ans[i]===k.a[i])tk[g][0]++}});
  const ks2=Object.keys(tk).map(Number).sort((a,b)=>a-b);if(ks2.length)h+=`<h3 style="margin:14px 0 6px">Tỉ lệ làm đúng từng câu (theo thứ tự câu của đề gốc)</h3><div class="omr-tk">`+ks2.map(g=>{const [d,t]=tk[g],p=Math.round(d*100/t);return `<div title="Câu ${g+1}: ${d}/${t} em đúng"><span>Câu ${g+1}</span><i style="width:${p}%;background:${p>=70?'#16a34a':p>=40?'#f59e0b':'#dc2626'}"></i><b>${p}%</b></div>`}).join('')+'</div><p class="note">Câu tô đỏ (dưới 40% làm đúng) nên giảng lại hoặc xem lại cách hỏi.</p>'}
 o.innerHTML=h}
async function batCam(){if(chay)return dungCam();const v=$('#omr-video');try{luong=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false})}catch(e){thongBao('Không mở được camera: '+E(e.message||e)+'. Có thể chọn ảnh chụp phiếu thay cho camera.','loi');return}
 v.srcObject=luong;await v.play().catch(()=>{});chay=true;$('#omr-cam').textContent='⏹ Tắt camera';$('#omr-vung').classList.remove('hide');thongBao('Đưa phiếu vào khung, giữ thẳng và đủ sáng – thấy đủ 4 ô vuông đen là máy tự chấm.','');vongQuet()}
function dungCam(){chay=false;try{luong&&luong.getTracks().forEach(t=>t.stop())}catch(_){}luong=null;const b=$('#omr-cam');if(b)b.textContent='📷 Mở camera chấm';const z=$('#omr-vung');if(z)z.classList.add('hide')}
let cho=0;
function vongQuet(){if(!chay)return;const v=$('#omr-video');if(!v||!document.body.contains(v)){dungCam();return}
 if(Date.now()<cho||!v.videoWidth){setTimeout(vongQuet,250);return}
 let R=null;try{R=docAnh(v)}catch(e){}
 const kh=$('#omr-khung');if(kh)kh.classList.toggle('thay',!!(R&&R.F));
 if(R&&R.qrTho&&/^TLGVK1\|/.test(R.qrTho))nhanKhoa(R.qrTho);
 else if(R&&R.qr&&/^TLGVK1\|/.test(R.qr))nhanKhoa(R.qr);
 else if(R&&R.ok){const sig=R.info.id+'|'+R.info.ma+'|'+R.stt+'|'+R.ans.join(',');if(sig===lanCuoi){dem++;if(dem>=1){if(themKQ(R)){cho=Date.now()+1800;lanCuoi='';dem=0;flash()}}}else{lanCuoi=sig;dem=0}}
 else if(R&&R.F&&R.loi)thongBao(R.loi,'');
 setTimeout(vongQuet,180)}
function flash(){const k=$('#omr-khung');if(!k)return;k.classList.add('xong');setTimeout(()=>k.classList.remove('xong'),700)}
function nhanKhoa(t){const k=parseKhoa(t);if(!k)return false;const ks=KEYS();const moi=!ks[k.id];window.omrLuuKhoa(k);cur=k.id;veKhoa();if(moi){thongBao(`🔑 Đã nhận khóa chấm <b>${E(k.t||k.id)}</b> (${Object.keys(k.k).length} mã đề). Giờ đưa từng phiếu của học sinh vào camera.`,'ok');bip(true);cho=Date.now()+1500}return true}
async function chonAnh(files){let ok=0,loi=0;for(const f of files){const url=URL.createObjectURL(f);try{const im=await new Promise((a,b)=>{const i=new Image();i.onload=()=>a(i);i.onerror=b;i.src=url});const R=docAnh(im);
  if(R.qr&&/^TLGVK1\|/.test(R.qr)||R.qrTho&&/^TLGVK1\|/.test(R.qrTho)){nhanKhoa(R.qr||R.qrTho);continue}
  if(R.ok){if(themKQ(R))ok++;else loi++}else{loi++;thongBao(`Ảnh “${E(f.name)}”: ${E(R.loi||'không chấm được')}`,'loi')}}catch(e){loi++}finally{URL.revokeObjectURL(url)}}
 if(files.length>1)thongBao(`Đã chấm <b>${ok}</b>/${files.length} ảnh${loi?` · ${loi} ảnh cần chụp lại`:''}.`,loi?'loi':'ok')}
function xuatCSV(){const ks=KEYS(),key=ks[cur];if(!key)return;const arr=KQ(cur).sort((a,b)=>(a.stt||999)-(b.stt||999));
 const rows=[['STT','Họ và tên','Mã đề','Số câu đúng','Tổng số câu','Điểm trắc nghiệm','Bài làm']].concat(arr.map(r=>[r.stt==null?'':r.stt,r.ten,r.ma,r.dung,r.tong,r.diem==null?'':String(r.diem).replace('.',','),r.ans]));
 const csv='\ufeff'+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=('ket-qua-cham-'+(key.t||cur)).replace(/[^\w\-]+/g,'-').slice(0,60)+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
/* tạo khóa thủ công + in phiếu trống (dùng cho đề giấy có sẵn) */
function taoThuCong(){const t=($('#omr-tt').value||'').trim()||'Bài kiểm tra',d=parseFloat(String($('#omr-td').value||'').replace(',','.'))||0;const dong=($('#omr-da').value||'').split('\n').map(s=>s.trim()).filter(Boolean);
 if(!dong.length){thongBao('Nhập đáp án: mỗi dòng một mã đề, ví dụ <code>101: ABCDA BCDAB</code> (hoặc chỉ <code>ABCD…</code> nếu một mã đề).','loi');return}
 const k={};for(const s of dong){const m=/^(\d+)\s*[:\-]\s*(.+)$/.exec(s);const ma=m?+m[1]:0,a=(m?m[2]:s).toUpperCase().replace(/[^ABCD]/g,'');if(!a.length)continue;if(a.length>G.MAX){thongBao('Tối đa '+G.MAX+' câu mỗi phiếu.','loi');return}k[ma]={a,o:[]}}
 if(!Object.keys(k).length){thongBao('Đáp án chỉ gồm các chữ A, B, C, D.','loi');return}
 const id='M'+Math.random().toString(36).slice(2,8).toUpperCase();window.omrLuuKhoa({id,t,d,k});cur=id;veKhoa();
 const so=parseInt($('#omr-sl').value,10)||1,lop=($('#omr-lop').value||'').trim();
 let h='';Object.entries(k).forEach(([ma,v])=>{for(let i=0;i<Math.max(1,Math.min(60,so));i++)h+=`<div style="page-break-after:always;padding:2mm 0">${omrSheetHTML({id,ma:+ma||0,cnt:v.a.split('').map(()=>4),tieuDe:t,lop})}</div>`});
 inPhieu(h,t);thongBao(`Đã tạo khóa chấm <b>${E(t)}</b> và mở bản in phiếu tô. Giữ máy này để chấm (hoặc quét khóa ở trang in kèm).`,'ok')}
async function inPhieu(body,t){const ks=KEYS(),k=ks[cur];const w=window.open('','_blank');if(!w){thongBao('Trình duyệt chặn cửa sổ in – hãy cho phép cửa sổ bật lên.','loi');return}
 const kh=k?`<div style="page-break-before:always;font:15px 'Times New Roman',serif;text-align:center;padding-top:20mm"><h3>MÃ KHÓA CHẤM – ${E(k.t)}</h3><p>Chỉ giáo viên giữ trang này. Trên máy hoặc điện thoại khác, mở mục <b>Chấm phiếu trắc nghiệm</b> rồi đưa mã này vào camera để nạp đáp án.</p><img data-omrqr="${E(omrKhoaText(k))}" style="width:60mm;height:60mm"></div>`:'';
 w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${E(t)}</title><style>@page{size:A4;margin:12mm}body{margin:0}</style></head><body>${body}${kh}</body></html>`);w.document.close();
 await window.omrDienQR(w.document);setTimeout(()=>{try{w.focus();w.print()}catch(_){}},400)}
function veGiaoDien(root){root.innerHTML=`<style>.omr-hd{margin-top:8px;padding:10px 12px;background:#f0fdfa;border:1px solid #99f6e4;border-radius:10px;font-size:14.5px;line-height:1.55}.omr-hd ol{margin:6px 0 0 20px;padding:0}.omr-hd ul{margin:4px 0 2px 18px;padding:0}.omr-hd code{background:#fff;border:1px solid #cbd5e1;border-radius:6px;padding:1px 6px;font-size:14px}</style>
<div class="card"><h2>📷 Chấm phiếu tô trắc nghiệm bằng camera</h2>
<p class="note">Chấm phần trắc nghiệm A–B–C–D trên <b>phiếu tô</b> do web in ra (tích <b>“Phiếu tô chấm bằng camera”</b> khi tạo đề, hoặc tạo phiếu cho đề giấy ở mục dưới). Ảnh chỉ xử lý ngay trên máy này, không gửi đi đâu; dùng được cả khi mất mạng sau khi đã mở trang.</p>
<div class="row" style="flex-wrap:wrap;align-items:flex-end;gap:8px">
 <label style="min-width:260px;flex:1">Khóa chấm (đề đã tạo)<select id="omr-khoa"></select></label>
 <button class="btn" id="omr-cam">📷 Mở camera chấm</button>
 <label class="btn sec" style="cursor:pointer;flex:0 0 auto;min-width:0">🖼 Chọn ảnh phiếu<input type="file" id="omr-file" accept="image/*" multiple style="display:none"></label>
 <button class="btn sec" id="omr-csv">📥 Xuất Excel (CSV)</button>
 <button class="btn sec" id="omr-xoaht">🗑 Xóa kết quả khóa này</button>
</div>
<div id="omr-tb" class="omr-tb">Chọn khóa chấm rồi mở camera. Phiếu mang mã QR nên máy tự nhận đúng đề, đúng mã đề.</div>
<div id="omr-vung" class="hide"><div id="omr-khung"><video id="omr-video" playsinline muted></video><div class="omr-g g1"></div><div class="omr-g g2"></div><div class="omr-g g3"></div><div class="omr-g g4"></div></div>
<p class="note" style="text-align:center">Giữ phiếu phẳng, đủ sáng, cả 4 ô vuông đen nằm trong khung. Khung chuyển xanh là đã thấy phiếu; nghe “bíp” là đã chấm xong một em.</p></div>
<div id="omr-kq"></div></div>
<div class="card"><details><summary><b>📝 Tạo phiếu tô cho đề giấy có sẵn (nhập đáp án tay)</b></summary>
<div class="omr-hd"><b>Dùng khi thầy cô đã có đề in sẵn</b> (tự soạn hoặc đề của trường) và muốn học sinh tô đáp án lên phiếu để máy chấm. Làm 4 bước:
<ol><li><b>Tên bài</b>: gõ tên để dễ tìm lại, ví dụ <i>Kiểm tra giữa kì I – Toán 6</i>. <b>Lớp</b>: ví dụ <i>6A</i> (in lên phiếu).</li>
<li><b>Điểm mỗi câu</b>: số điểm của 1 câu trắc nghiệm, ví dụ đề 12 câu × 0,25 điểm thì gõ <i>0,25</i>. Để trống thì máy chỉ đếm số câu đúng.</li>
<li><b>Đáp án</b>: gõ lần lượt chữ cái đáp án đúng của câu 1, câu 2, câu 3… (chỉ dùng A, B, C, D; có thể cách nhau bằng dấu cách cho dễ đọc, máy tự bỏ qua dấu cách).
 <ul><li>Đề <b>chỉ có một mã đề</b>: gõ một dòng, ví dụ <code>ABCDA BCDAB CD</code> → 12 câu: câu 1 đáp án A, câu 2 đáp án B, câu 3 đáp án C…</li>
 <li>Đề <b>có nhiều mã đề</b>: mỗi mã đề một dòng, đầu dòng ghi <b>số mã đề, dấu hai chấm</b>, rồi đến đáp án. Ví dụ:<br><code>101: ABCDA BCDAB CD</code><br><code>102: BADCC ABDAB DC</code></li></ul></li>
<li><b>Số bản in mỗi mã đề</b>: bằng số học sinh làm mã đề đó (tối đa 60). Bấm <b>Tạo khóa &amp; in phiếu tô</b> → máy lưu đáp án và mở trang in phiếu (trang cuối là <b>mã khóa chấm</b>, thầy cô giữ lại).</li></ol></div>
<div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px"><label style="flex:2;min-width:220px">1. Tên bài<input id="omr-tt" placeholder="Ví dụ: Kiểm tra giữa kì I – Toán 6"></label><label style="flex:0 0 110px">Lớp<input id="omr-lop" placeholder="Ví dụ: 6A"></label><label style="flex:0 0 150px">2. Điểm mỗi câu<input id="omr-td" placeholder="Ví dụ: 0,25"></label><label style="flex:0 0 170px">4. Số bản in mỗi mã đề<input id="omr-sl" type="number" min="1" max="60" value="1"></label></div>
<label style="display:block;margin-top:6px">3. Đáp án đúng (một mã đề: gõ một dòng · nhiều mã đề: mỗi dòng <b>số mã đề: đáp án</b>)<textarea id="omr-da" rows="4" placeholder="Một mã đề:   ABCDA BCDAB CD&#10;Nhiều mã đề: 101: ABCDA BCDAB CD&#10;             102: BADCC ABDAB DC"></textarea></label>
<div id="omr-xemtruoc" class="note" style="margin:4px 0 6px"></div>
<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" id="omr-tao">🖨 Tạo khóa &amp; in phiếu tô</button><button class="btn sec" id="omr-vd" type="button">✍ Điền thử ví dụ</button></div></details>
<p class="note" style="margin-top:8px">Mẹo chấm nhanh: xếp phiếu thành chồng, đặt điện thoại cố định phía trên, lần lượt rút từng phiếu. Học sinh tô <b>số thứ tự trong danh sách lớp</b> để máy ghép đúng tên (danh sách lấy từ lớp đang chọn ở mục Quản lý lớp học).</p></div>`;
 $('#omr-khoa').onchange=e=>{cur=e.target.value||null;veKQ()};$('#omr-cam').onclick=batCam;$('#omr-file').onchange=e=>{chonAnh([...e.target.files]);e.target.value=''};
 $('#omr-csv').onclick=xuatCSV;$('#omr-tao').onclick=taoThuCong;
 const xt=()=>{const o=$('#omr-xemtruoc');const dong=($('#omr-da').value||'').split('\n').map(x=>x.trim()).filter(Boolean);if(!dong.length){o.innerHTML='';return}
  o.innerHTML='Máy hiểu là: '+dong.map(s=>{const m=/^(\d+)\s*[:\-]\s*(.+)$/.exec(s);const ma=m?m[1]:'';const raw=(m?m[2]:s).toUpperCase();const a=raw.replace(/[^ABCD]/g,''),la=raw.replace(/[\sABCD,.;]/g,'');
   return `<div>• ${ma?'<b>Mã đề '+E(ma)+'</b>':'<b>Một mã đề</b>'}: <b>${a.length}</b> câu${a.length?' – '+a.split('').map((c,i)=>(i+1)+c).slice(0,12).join(', ')+(a.length>12?', …':''):''}${la?` <span style="color:#c2410c">· bỏ qua kí tự không hợp lệ: ${E(la.slice(0,10))}</span>`:''}${a.length>G.MAX?' <span style="color:#c2410c">· quá '+G.MAX+' câu</span>':''}</div>`}).join('')};
 $('#omr-da').addEventListener('input',xt);
 $('#omr-vd').onclick=()=>{$('#omr-tt').value='Kiểm tra giữa kì I – Toán 6';$('#omr-lop').value='6A';$('#omr-td').value='0,25';$('#omr-da').value='101: ABCDA BCDAB CD\n102: BADCC ABDAB DC';$('#omr-sl').value='1';xt()};
 $('#omr-xoaht').onclick=()=>{if(!cur)return;if(confirm('Xóa toàn bộ kết quả đã chấm của khóa này trên máy? (Không ảnh hưởng đề và phiếu)')){luuKQ(cur,[]);veKQ()}};
 root.addEventListener('click',e=>{const x=e.target.closest('[data-omr-xoa]');if(x){const arr=KQ(cur).sort((a,b)=>(a.stt==null?999:a.stt)-(b.stt==null?999:b.stt));arr.splice(+x.dataset.omrXoa,1);luuKQ(cur,arr);veKQ();return}
  const v=e.target.closest('[data-omr-xem]');if(v){const src=anhKQ[v.dataset.omrXem];if(!src)return;const m=document.createElement('div');m.className='omr-xem';m.innerHTML=`<div><img src="${src}"><p class="note">Vòng xanh: đáp án đúng · dấu đỏ: ô em tô sai · vạch cam: tô nhiều ô.</p><button class="btn">Đóng</button></div>`;m.onclick=()=>m.remove();document.body.appendChild(m)}});
 veKhoa()}
window.OMR_UI={mo(root){if(!root.dataset.omr){root.dataset.omr='1';veGiaoDien(root)}else veKhoa()},dung:dungCam};
})();
