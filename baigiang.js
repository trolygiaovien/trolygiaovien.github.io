/* v15.9.150 – GIÁO ÁN ĐIỆN TỬ (.pptx) tương tác: hình vẽ minh hoạ tự vẽ (không chép tranh SGK/mẫu có bản quyền),
   khởi động – mục tiêu – khám phá – luyện tập – vận dụng – dặn dò; câu trắc nghiệm bấm chọn A/B/C/D → trang phản hồi
   Đúng/Chưa đúng có âm thanh, chuyển cảnh mờ dần; lời giảng GV nằm ở Ghi chú. Liên kết "Giáo án điện tử" trong KHBD. */
(function(){
 if(window.TLGV_BG)return;
 const $=s=>document.querySelector(s),F='Arial',sach=t=>String(t==null?'':t).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
 const cat=(t,n)=>{t=sach(t);return t.length>n?t.slice(0,n-1)+'…':t};
 const soBai=t=>{const m=String(t||'').match(/Bài\s*(\d+)/i);return m?+m[1]:null};
 const laQT=()=>{try{return typeof laAdmin==='function'&&!!laAdmin()}catch(e){return false}};
 const laPH=()=>{try{return typeof laPhuHuynh==='function'&&laPhuHuynh()}catch(e){return false}};
 const napPptx=()=>window.PptxGenJS?Promise.resolve(window.PptxGenJS):(window._pptxP||(window._pptxP=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js';s.onload=()=>res(window.PptxGenJS);s.onerror=()=>{window._pptxP=null;rej(new Error('Không tải được thư viện PowerPoint (kiểm tra mạng).'))};document.head.appendChild(s)})));

 /* ---------- âm thanh tự tổng hợp (WAV) ---------- */
 function wav(notes,vol){const R=22050;let n=0;notes.forEach(x=>n+=Math.round(R*x[1]));const b=new DataView(new ArrayBuffer(44+n*2));
  const w=(o,s)=>{for(let i=0;i<s.length;i++)b.setUint8(o+i,s.charCodeAt(i))};w(0,'RIFF');b.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,R,true);b.setUint32(28,R*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,n*2,true);
  let o=44;notes.forEach(([f,d,kieu])=>{const m=Math.round(R*d);for(let i=0;i<m;i++){const t=i/R,env=Math.min(1,i/(R*0.01))*Math.exp(-3*t/d);let v=kieu==='buzz'?(Math.sin(2*Math.PI*f*t)>0?1:-1)*0.35:Math.sin(2*Math.PI*f*t)+0.3*Math.sin(4*Math.PI*f*t);b.setInt16(o,Math.max(-1,Math.min(1,v*env*(vol||0.5)))*32767,true);o+=2}});
  return new Uint8Array(b.buffer)}
 const AM={dung:()=>wav([[784,.12],[988,.12],[1175,.12],[1568,.35]],.45),sai:()=>wav([[220,.18,'buzz'],[165,.3,'buzz']],.4),chuc:()=>wav([[523,.1],[659,.1],[784,.1],[1047,.15],[784,.1],[1047,.4]],.45)};

 /* ---------- SVG → PNG ---------- */
 function svgPng(html,W){return new Promise(res=>{try{const s=String(html||'');const m=s.match(/<svg[\s\S]*?<\/svg>/i);if(!m){const im=s.match(/src="(data:image\/(png|jpeg);base64,[^"]+)"/);return res(im?{d:im[1]}:null)}
   let svg=m[0];if(!/xmlns=/.test(svg))svg=svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
   const vb=(svg.match(/viewBox="([\d.\s-]+)"/)||[])[1];let w=+((svg.match(/\swidth="([\d.]+)/)||[])[1])||0,h=+((svg.match(/\sheight="([\d.]+)/)||[])[1])||0;if((!w||!h)&&vb){const a=vb.trim().split(/\s+/).map(Number);w=a[2];h=a[3]}if(!w||!h){w=300;h=200}
   const k=(W||900)/w,img=new Image();img.onload=()=>{try{const c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);res({d:c.toDataURL('image/png'),r:h/w})}catch(e){res(null)}};img.onerror=()=>res(null);
   img.src='data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(svg)))}catch(e){res(null)}})}

 /* ---------- dữ liệu bài ---------- */
 const DUNG=new Set('một số các và của cho với trong theo những được bài em học tập luyện ôn thực hành trải nghiệm sử dụng phần tiết chủ đề'.split(' '));
 function ndKhop(l,m,ten){let nd=[];try{nd=noiDung(l,m)||[]}catch(e){return[]}const n=soBai(ten);
  try{const ids=(typeof BAITOAN!=='undefined'&&BAITOAN[l]&&n!=null&&BAITOAN[l]['Bài '+n])||null;if(m==='Toán'&&ids&&ids.length){const r=nd.filter(x=>x.s&&ids.includes(x.s.id));if(r.length)return r}}catch(e){}
  const kw=String(ten).replace(/^Bài\s*\d+[.:]?\s*/i,'').toLowerCase().split(/[\s,.;:()–-]+/).filter(w=>w.length>1&&!DUNG.has(w));if(!kw.length)return[];
  const can=Math.max(1,Math.ceil(kw.length*0.6));return nd.filter(x=>{const t=String(x.ten||'').toLowerCase();return kw.filter(w=>t.includes(w)).length>=can})}
 async function layGA(l,m,ten){if(laPH()||typeof gaLay!=='function')return null;let ds=null;try{ds=await gaLay(m,l)}catch(e){}if(!Array.isArray(ds)||!ds.length)return null;
  const n=soBai(ten),t=String(ten).toLowerCase().trim();return ds.find(g=>String(g.bai||'').toLowerCase().trim()===t)||(n!=null?ds.find(g=>soBai(g.bai)===n):null)||null}
 function dsMP(l,m,ten){const r=[],n=soBai(ten);if(n==null)return r;
  /* v15.9.269: mô phỏng mở rộng & BÀI HỌC 3D của đúng bài SGK (đồng bộ với mục Mô phỏng) – bài học 3D xếp đầu */
  const g3=[],g2=[];try{(window._LAB||[]).forEach(x=>{if((!window.labOk||labOk(x))&&x.bai&&soBai(x.bai)===n&&(x.g||[]).some(([mm,ll])=>mm===m&&+ll===+l)){const la3=String(x.id).indexOf('bh_')===0;(la3?g3:g2).push({k:'g',i:x.id,ten:(la3?'🧊 Bài học 3D: ':'🔬 ')+x.ten,mota:x.muc||x.de||'',anh:x.anh||''})}})}catch(e){}
  g3.forEach(y=>r.push(y));
  if(m==='Toán'&&window.TLGV_MP)TLGV_MP.thuVien.forEach((x,i)=>{if(String(x[2])===String(l)&&soBai(x[3])===n)r.push({k:'h',i,ten:x[0],mota:x[4]||''})});
  if(window.TLGV_SIM)TLGV_SIM.DS.forEach(x=>{if(x.mon===m&&String(x.lop)===String(l)&&soBai(x.bai)===n)r.push({k:'s',i:x.id,ten:x.ten,mota:x.mota||''})});g2.slice(0,2).forEach(y=>r.push(y));return r}
 const URL_APP='https://trolygiaovienonline.vn/';

 /* ---------- dựng bài giảng ---------- */
 /* ảnh chụp hình mô phỏng (để chèn vào slide) */
 async function anhSim(y){if(y.k==='g'){if(!y.anh)return null;try{const b=await fetch(y.anh).then(r=>r.blob());const d=await new Promise(o=>{const f=new FileReader();f.onload=()=>o(f.result);f.readAsDataURL(b)});const im=new Image();im.src=d;await im.decode();return {d,r:im.height/im.width}}catch(e){return null}}
  let svg='';window.__bvIm=1;try{if(y.k==='s'&&window.TLGV_SIM)TLGV_SIM.mo(y.i);else if(y.k==='h'&&window.TLGV_MP){const x=TLGV_MP.thuVien[+y.i];if(x)TLGV_MP.mo(x[1],x[0],x[4])}
   const md=document.getElementById('mp-modal');if(md){md.style.visibility='hidden';const g=md.querySelector('.sim-ve svg')||md.querySelector('svg');svg=g?g.outerHTML:'';md.remove()}}catch(e){}
  window.__bvIm=0;return svg?await svgPng(svg,1000):null}
 /* dữ liệu + kế hoạch trang dùng chung cho PowerPoint và trình chiếu trong ứng dụng */
 async function duLieu(l,m,ten){
   const g=await layGA(l,m,ten);
   let cau=[];const nd=ndKhop(l,m,ten);try{if(typeof cauTu==='function')cau=(cauTu(nd,12,'chuan')||[]).filter(x=>x&&x.q)}catch(e){}
   if(!cau.length)try{nd.filter(x=>x.kind==='gen'&&x.s).slice(0,8).forEach(x=>{try{const it=genItem(x.s,true)||genItem(x.s,false);if(it&&it.q)cau.push(it)}catch(e){}})}catch(e){}
   const mc=cau.filter(x=>Array.isArray(x.mc)&&x.mc.length>=2&&x.mc.length<=4&&x.mc.includes(x.right)),tl=cau.filter(x=>!(Array.isArray(x.mc)&&x.mc.length>=2));
   const kd=mc.slice(0,3),lt=mc.slice(3,9),tl2=tl.slice(0,3);
   for(const it of kd.concat(lt,tl2)){const src=it.img||(typeof minhHoa==='function'?minhHoa(it.q,m,true):'');it._h=src?await svgPng(src,900):null}
   const S=(typeof store!=='undefined'&&store.get('cfg',{}))||{};if(!window._LAB&&window.labNap){try{await labNap()}catch(e){}}const mps=dsMP(l,m,ten);for(const y of mps.slice(0,3)){try{y._h=await anhSim(y)}catch(e){}}
   const yc=g?(g.yccd||[]):nd.slice(0,5).map(x=>sach(String(x.ten||'').replace(/^Nâng cao – /,'')));
   const kp=[];if(g)(g.tiet||[]).forEach(t=>(t.hoat_dong||[]).forEach(h=>{if(/khám phá|hình thành|kiến thức mới/i.test(h.ten||''))kp.push(h)}));
   const chot=g?[].concat(...(g.tiet||[]).map(t=>(t.hoat_dong||[]).map(h=>h.chot).filter(Boolean))):nd.map(x=>x.s&&x.s.yc).filter(Boolean).slice(0,4);
   const hook=g?[].concat(...(g.tiet||[]).map(t=>(t.hoat_dong||[]).filter(h=>/khởi động|mở đầu/i.test(h.ten||'')))).find(h=>(h.buoc||[]).length):null;
   const vd=g?[].concat(...(g.tiet||[]).map(t=>(t.hoat_dong||[]).filter(h=>/vận dụng|trải nghiệm/i.test(h.ten||'')))):[];

   /* --- kế hoạch trang (để tính số trang cho liên kết) --- */
   const plan=[];const add=x=>{plan.push(x);return plan.length};
   add({k:'bia'});if(hook)add({k:'hook',h:hook});
   if(kd.length){add({k:'muc',t:'Khởi động',c:'EF6C00',sub:'Trò chơi: Ai nhanh – Ai đúng'});kd.forEach((it,i)=>{const q=add({k:'quiz',it,n:i+1,tag:'Khởi động'});it._q=q;it._d=add({k:'fb',ok:1,it,hide:1});it._s=add({k:'fb',ok:0,it,hide:1})})}
   add({k:'yc',ds:yc});
   add({k:'muc',t:'Khám phá',c:'7B1FA2',sub:ten});
   if(kp.length)kp.forEach(h=>add({k:'hd',h}));else if(chot.length)add({k:'chot',ds:chot});
   if(mps.length)add({k:'mp',ds:mps.slice(0,4)});
   if(lt.length||tl2.length){add({k:'muc',t:'Luyện tập',c:'2E7D32',sub:'Bấm vào đáp án em chọn'});
    lt.forEach((it,i)=>{const q=add({k:'quiz',it,n:i+1,tag:'Luyện tập'});it._q=q;it._d=add({k:'fb',ok:1,it,hide:1});it._s=add({k:'fb',ok:0,it,hide:1})});
    tl2.forEach((it,i)=>{it._q=add({k:'tl',it,n:lt.length+i+1});it._a=add({k:'tlda',it,hide:1})})}
   add({k:'muc',t:'Vận dụng',c:'00838F',sub:'Liên hệ thực tế'});add({k:'vd',hd:vd[0]||null});
   add({k:'dando'});const KET=add({k:'ket'});
   /* trang kế tiếp (không ẩn) sau trang n */
   const tiep=n=>{for(let i=n;i<plan.length;i++)if(!plan[i].hide)return i+1;return KET};

   return {g,kd,lt,tl2,S,mps,yc,kp,chot,vd,plan,KET,tiep,hook}}
 async function tai(o){const st=o.st||{textContent:''};const {lop:l,mon:m,ten}=o;
  try{if(!ten){st.textContent='Hãy chọn bài trước.';return}
   if(!laQT())return trinhChieu(o);   /* chỉ quản trị được tải .pptx; người dùng khác xem trực tiếp trong ứng dụng */
   if(typeof ccSk==='function'&&!(await ccSk('xuat',m,l,'Bài giảng điện tử '+ten)))return;
   st.textContent='⏳ Đang dựng bài giảng điện tử…';
   const [P,D]=await Promise.all([napPptx(),duLieu(l,m,ten)]);const {g,kd,lt,tl2,S,mps,plan,KET,tiep}=D;
   /* --- dựng --- */
   const p=new P();p.layout='LAYOUT_WIDE';p.title=ten;p.author=S.gv||'Trợ lý Giáo viên';p.company='trolygiaovienonline.vn';
   const NEN='E3F2FD',XANH='0D47A1',W=13.33,H=7.5;
   const co=(s,y0)=>{const cl=['E53935','FDD835','43A047','1E88E5','FB8C00','8E24AA'];for(let i=0;i<22;i++){const x=i*0.62;s.addShape(p.ShapeType.triangle,{x:x+0.05,y:y0,w:0.5,h:0.42,rotate:180,fill:{color:cl[i%6]},line:{color:cl[i%6]}})}
    s.addShape(p.ShapeType.line,{x:0,y:y0,w:W,h:0,line:{color:'795548',width:1.5}})};
   const may=(s,x,y,k)=>{k=k||1;[[0,0.25,1.1,0.6],[0.45,0,1,0.8],[0.95,0.22,1,0.62]].forEach(a=>s.addShape(p.ShapeType.ellipse,{x:x+a[0]*k,y:y+a[1]*k,w:a[2]*k,h:a[3]*k,fill:{color:'FFFFFF'},line:{color:'FFFFFF'}}))};
   const troi=(s,x,y)=>{s.addShape(p.ShapeType.ellipse,{x,y,w:1.1,h:1.1,fill:{color:'FFD54F'},line:{color:'FFB300',width:2}});s.addText('☺',{x,y:y+0.05,w:1.1,h:1,fontSize:40,color:'F57F17',align:'center',fontFace:F})};
   const nen=(s,kieu)=>{s.background={color:NEN};for(let i=0;i<9;i++)for(let j=0;j<5;j++)s.addShape(p.ShapeType.ellipse,{x:0.4+i*1.5+(j%2)*0.75,y:0.9+j*1.4,w:0.09,h:0.09,fill:{color:'BBDEFB'},line:{color:'BBDEFB'}});
    if(kieu!=='tron'){co(s,0);troi(s,11.9,0.55);may(s,0.2,6.3,0.9);may(s,10.9,6.4,0.8)}};
   const khung=(s,x,y,w,h)=>s.addShape(p.ShapeType.roundRect,{x,y,w,h,rectRadius:0.25,fill:{color:'FFFFFF'},line:{color:'64B5F6',width:2.5,dashType:'dash'},shadow:{type:'outer',blur:6,offset:2,angle:90,color:'90CAF9',opacity:0.5}});
   const tieuDe=(s,t,c)=>s.addText(t,{x:0.6,y:0.65,w:11.2,h:0.8,fontSize:30,bold:true,color:c||XANH,fontFace:F,fit:'shrink'});
   const chan=s=>s.addText(`${m} ${l} · ${cat(ten,60)}`,{x:0.4,y:7.05,w:9,h:0.35,fontSize:10,color:'90A4AE',fontFace:F});
   const nut=(s,t,sl,x,y,c)=>{s.addText(t,{x,y,w:2.6,h:0.6,shape:p.ShapeType.roundRect,rectRadius:0.3,fill:{color:c||'1565C0'},color:'FFFFFF',bold:true,fontSize:16,align:'center',fontFace:F,hyperlink:{slide:sl}})};
   const TRONG=(()=>{const c=document.createElement('canvas');c.width=c.height=4;return c.toDataURL('image/png')})();
   const bam=(s,x,y,w,h,sl)=>s.addImage({data:TRONG,x,y,w,h,hyperlink:{slide:sl,tooltip:'Bấm để chọn'}});
   const AUD={};/* số trang → loại âm thanh */
   for(let n=1;n<=plan.length;n++){const x=plan[n-1];const s=p.addSlide();
    if(x.k==='bia'){nen(s);khung(s,1.2,1.2,10.9,4.9);s.addText(m.toUpperCase(),{x:1.2,y:1.5,w:10.9,h:0.8,fontSize:34,bold:true,color:'E53935',align:'center',fontFace:F,outline:{size:1,color:'FFFFFF'}});
     s.addText(cat(ten,90),{x:1.6,y:2.35,w:10.1,h:1.9,fontSize:40,bold:true,color:'1565C0',align:'center',valign:'middle',fontFace:F,fit:'shrink'});
     s.addText(`Lớp ${l}`+(S.truong?` · ${S.truong}`:''),{x:1.6,y:4.4,w:10.1,h:0.5,fontSize:18,color:'455A64',align:'center',fontFace:F});
     if(S.gv)s.addText('Giáo viên: '+S.gv,{x:1.6,y:4.95,w:10.1,h:0.5,fontSize:18,color:'455A64',align:'center',fontFace:F});
     s.addNotes('Chào cả lớp. Hôm nay chúng ta học '+ten+'.');}
    else if(x.k==='muc'){nen(s);s.addText(x.t,{x:0.8,y:2.1,w:11.7,h:2,fontSize:72,bold:true,italic:true,color:x.c,align:'center',fontFace:F,outline:{size:3,color:'FFFFFF'},shadow:{type:'outer',blur:4,offset:3,angle:45,color:'1565C0',opacity:0.4}});
     if(x.sub)s.addText(cat(x.sub,80),{x:1.5,y:4.2,w:10.3,h:0.7,fontSize:22,color:'37474F',align:'center',fontFace:F,fit:'shrink'})}
    else if(x.k==='yc'){nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'🎯 Yêu cầu cần đạt','E53935');
     s.addText((x.ds.length?x.ds:['Nắm được kiến thức trọng tâm của bài và vận dụng giải bài tập.']).slice(0,6).map(t=>({text:cat(t,200),options:{bullet:true,breakLine:true}})),{x:1.0,y:1.55,w:11.3,h:4.9,fontSize:22,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:10,fit:'shrink'})}
    else if(x.k==='hd'){const h=x.h;nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'🔍 '+cat(h.ten,70),'7B1FA2');
     const hs=(h.buoc||[]).map(b=>b.hs||b.gv).filter(Boolean).slice(0,5);
     s.addText(hs.length?hs.map(t=>({text:cat(t,180),options:{bullet:{code:'25B8'},breakLine:true}})):[{text:cat(h.muc_tieu||'',200)}],{x:1.0,y:1.55,w:11.3,h:h.chot?3.4:4.9,fontSize:20,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:8,fit:'shrink'});
     if(h.chot)s.addText('📌 '+cat(h.chot,260),{x:1.0,y:5.05,w:11.3,h:1.45,fontSize:20,bold:true,color:XANH,fill:{color:'FFF8E1'},line:{color:'FFB300',width:2},fontFace:F,valign:'middle',margin:10,fit:'shrink'});
     s.addNotes((h.buoc||[]).map((b,i)=>`${i+1}. GV: ${b.gv||''}\n   HS: ${b.hs||''}`).join('\n'))}
    else if(x.k==='hook'){const h=x.h;nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'💭 Em có biết?','EF6C00');
     s.addText((h.buoc||[]).map(b=>b.gv||b.hs).filter(Boolean).slice(0,4).map(t=>({text:cat(t,200),options:{bullet:{code:'2753'},breakLine:true}})),{x:1.0,y:1.6,w:11.3,h:4.8,fontSize:22,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:10,fit:'shrink'});
     s.addNotes((h.buoc||[]).map((b,i)=>`${i+1}. GV: ${b.gv||''}\n   HS: ${b.hs||''}`).join('\n'))}
    else if(x.k==='chot'){nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'📌 Ghi nhớ','7B1FA2');
     s.addText(x.ds.slice(0,5).map(t=>({text:cat(t,220),options:{bullet:true,breakLine:true}})),{x:1.0,y:1.6,w:11.3,h:4.8,fontSize:22,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:10,fit:'shrink'})}
    else if(x.k==='mp'){nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'🧪 Khám phá với mô phỏng','2E7D32');
     const _a=x.ds.find(y=>y._h);if(_a){let hw=4.2,hh=hw*(_a._h.r||0.6);if(hh>3.6){hh=3.6;hw=hh/(_a._h.r||0.6)}s.addImage({data:_a._h.d,x:8.2+(4.2-hw)/2,y:1.6,w:hw,h:hh})}
     x.ds.forEach((y,i)=>{const yy=1.65+i*1.25;s.addText('▶ '+cat(y.ten,70),{x:1.0,y:yy,w:_a?7.0:11.3,h:0.5,fontSize:22,bold:true,color:'1565C0',fontFace:F,hyperlink:{url:URL_APP+'?mp='+encodeURIComponent(y.k+':'+y.i),tooltip:'Mở mô phỏng trên Trợ lý Giáo viên'}});s.addText(cat(y.mota,170),{x:1.35,y:yy+0.5,w:_a?6.7:10.9,h:0.65,fontSize:15,color:'546E7A',fontFace:F,valign:'top'})});
     s.addText([{text:'Cách dùng: ',options:{bold:true}},{text:'bấm tên mô phỏng để mở trên trolygiaovienonline.vn → cho HS dự đoán trước → thay đổi dữ liệu (kéo, trượt) → quan sát kết quả → rút ra nhận xét, kết luận.'}],{x:1.0,y:5.45,w:11.3,h:0.95,fontSize:16,color:'2E7D32',fill:{color:'E8F5E9'},fontFace:F,valign:'middle',margin:8});
     s.addNotes('Bấm vào tên mô phỏng để mở trên trolygiaovienonline.vn (cần đăng nhập). Cho HS dự đoán, thay đổi dữ liệu, quan sát và rút ra nhận xét.')}
    else if(x.k==='quiz'){const it=x.it;nen(s,'tron');const cl=['E53935','1E88E5','43A047','FB8C00'];
     s.addText(`${x.tag} · Câu ${x.n}`,{x:0.4,y:0.25,w:3.2,h:0.5,shape:p.ShapeType.roundRect,rectRadius:0.25,fill:{color:x.tag==='Khởi động'?'EF6C00':'2E7D32'},color:'FFFFFF',bold:true,fontSize:15,align:'center',fontFace:F});
     const coHinh=!!it._h;const qw=coHinh?7.4:12.3;
     s.addText(cat(it.q,320),{x:0.5,y:0.9,w:qw,h:coHinh?2.6:1.9,fontSize:24,bold:true,color:'263238',fill:{color:'FFF8E1'},line:{color:'FFCC80',width:1.5},fontFace:F,valign:'middle',margin:12,fit:'shrink'});
     if(coHinh){let hw=4.6,hh=hw*(it._h.r||0.65);if(hh>2.6){hh=2.6;hw=hh/(it._h.r||0.65)}s.addImage({data:it._h.d,x:8.2+(4.6-hw)/2,y:0.9,w:hw,h:hh})}
     const y0=coHinh?3.75:3.05,bh=0.78;
     it.mc.forEach((o,j)=>{const y=y0+j*(bh+0.18),ok=o===it.right;
      s.addShape(p.ShapeType.roundRect,{x:1.0,y,w:11.3,h:bh,rectRadius:0.39,fill:{color:'263238'},line:{color:'FFFFFF',width:2}});
      s.addText('ABCD'[j],{x:1.05,y:y+0.06,w:bh-0.12,h:bh-0.12,shape:p.ShapeType.ellipse,fill:{color:cl[j]},color:'FFFFFF',bold:true,fontSize:22,align:'center',valign:'middle',fontFace:F});
      s.addText(cat(o,110),{x:1.9,y,w:10.2,h:bh,fontSize:22,color:'FFFFFF',fontFace:F,valign:'middle',align:'center',fit:'shrink'});
      bam(s,1.0,y,11.3,bh,ok?it._d:it._s)});
     s.addText('Bấm vào đáp án em chọn',{x:8.5,y:7.0,w:4.5,h:0.35,fontSize:11,italic:true,color:'78909C',align:'right',fontFace:F});
     s.addNotes('Đáp án: '+('ABCD'[it.mc.indexOf(it.right)]||'')+'. '+sach(it.right)+(it.g?'\nLời giải: '+sach(it.g):''))}
    else if(x.k==='fb'){const it=x.it;if(x.ok){s.background={color:'E8F5E9'};AUD[n]='dung';
      s.addText('🎉 Đúng rồi!',{x:0.5,y:0.9,w:12.3,h:1.4,fontSize:60,bold:true,color:'2E7D32',align:'center',fontFace:F,outline:{size:2,color:'FFFFFF'}});
      s.addText('Đáp án: '+cat(it.right,120),{x:1,y:2.6,w:11.3,h:0.8,fontSize:26,bold:true,color:'1B5E20',align:'center',fontFace:F,fit:'shrink'});
      if(it.g)s.addText(cat(it.g,330),{x:1,y:3.5,w:11.3,h:2.2,fontSize:19,color:'37474F',fill:{color:'FFFFFF'},line:{color:'A5D6A7',width:1.5},fontFace:F,valign:'top',margin:10,fit:'shrink'});
      nut(s,'Tiếp tục ➜',tiep(it._s),5.36,6.1,'2E7D32')}
     else{s.background={color:'FFEBEE'};AUD[n]='sai';
      s.addText('🤔 Chưa đúng rồi!',{x:0.5,y:1.6,w:12.3,h:1.4,fontSize:56,bold:true,color:'C62828',align:'center',fontFace:F,outline:{size:2,color:'FFFFFF'}});
      s.addText('Em đọc lại đề, suy nghĩ thêm và chọn lại nhé!',{x:1,y:3.3,w:11.3,h:0.8,fontSize:26,color:'5D4037',align:'center',fontFace:F});
      nut(s,'↺ Chọn lại',it._q,5.36,4.8,'C62828')}}
    else if(x.k==='tl'){const it=x.it;nen(s,'tron');s.addText(`Luyện tập · Bài ${x.n}`,{x:0.4,y:0.25,w:3.2,h:0.5,shape:p.ShapeType.roundRect,rectRadius:0.25,fill:{color:'2E7D32'},color:'FFFFFF',bold:true,fontSize:15,align:'center',fontFace:F});
     const coHinh=!!it._h;khung(s,0.5,0.95,12.3,5.4);s.addText(cat(it.q,420),{x:0.8,y:1.15,w:coHinh?7:11.7,h:4.9,fontSize:24,color:'263238',fontFace:F,valign:'top',fit:'shrink'});
     if(coHinh){let hw=4.6,hh=hw*(it._h.r||0.65);if(hh>4.6){hh=4.6;hw=hh/(it._h.r||0.65)}s.addImage({data:it._h.d,x:8.0,y:1.2,w:hw,h:hh})}
     nut(s,'👀 Xem đáp án',it._a,10.0,6.5,'EF6C00');s.addNotes('Đáp án: '+sach(it.a))}
    else if(x.k==='tlda'){const it=x.it;s.background={color:'FFF8E1'};AUD[n]='chuc';tieuDe(s,'✅ Đáp án','2E7D32');
     s.addText(cat(it.a,500)+(it.g?'\n\n'+cat(it.g,400):''),{x:0.8,y:1.6,w:11.7,h:4.6,fontSize:24,color:'263238',fill:{color:'FFFFFF'},line:{color:'FFCC80',width:1.5},fontFace:F,valign:'top',margin:12,fit:'shrink'});
     nut(s,'Tiếp tục ➜',tiep(n),5.36,6.4,'2E7D32')}
    else if(x.k==='vd'){nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'🌱 Vận dụng','00838F');const h=x.hd;
     const ds=h?(h.buoc||[]).map(b=>b.hs||b.gv).filter(Boolean).slice(0,4):['Em hãy tìm trong cuộc sống quanh em những ví dụ liên quan đến bài học “'+cat(ten,60)+'”.','Chia sẻ với bạn bên cạnh và với người thân.'];
     s.addText(ds.map(t=>({text:cat(t,200),options:{bullet:{code:'2605'},breakLine:true}})),{x:1.0,y:1.6,w:11.3,h:(h&&h.chot)?3.3:4.8,fontSize:22,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:10,fit:'shrink'});
     if(h&&h.chot)s.addText('📌 '+cat(h.chot,240),{x:1.0,y:5.05,w:11.3,h:1.4,fontSize:20,bold:true,color:XANH,fill:{color:'E0F7FA'},fontFace:F,valign:'middle',margin:10,fit:'shrink'})}
    else if(x.k==='dando'){nen(s);khung(s,2.2,1.4,8.9,4.7);s.addText('Dặn dò',{x:2.2,y:1.6,w:8.9,h:1.2,fontSize:54,bold:true,italic:true,color:'1E88E5',align:'center',fontFace:F,outline:{size:2,color:'FFFFFF'}});
     s.addText([{text:'Ôn lại bài vừa học',options:{bullet:true,breakLine:true}},{text:'Hoàn thành bài tập trong vở',options:{bullet:true,breakLine:true}},{text:'Chuẩn bị bài tiếp theo',options:{bullet:true}}],{x:3.4,y:3.0,w:6.5,h:2.6,fontSize:26,bold:true,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:8})}
    else if(x.k==='ket'){nen(s);AUD[n]='chuc';s.addText('Chúc các em học tốt!',{x:0.8,y:2.2,w:11.7,h:2.2,fontSize:66,bold:true,italic:true,color:'E53935',align:'center',fontFace:F,outline:{size:3,color:'FFFFFF'},shadow:{type:'outer',blur:4,offset:3,angle:45,color:'C62828',opacity:0.35}})}
    if(x.k!=='fb'&&x.k!=='tlda'&&x.k!=='muc'&&x.k!=='ket')chan(s)}

   /* --- hậu xử lí: chuyển cảnh, âm thanh, ẩn trang phản hồi --- */
   const blob=await p.write({outputType:'blob'});const z=await JSZip.loadAsync(blob);
   const ct=await z.file('[Content_Types].xml').async('string');if(!/Extension="wav"/i.test(ct))z.file('[Content_Types].xml',ct.replace('<Default ','<Default Extension="wav" ContentType="audio/wav"/><Default '));
   const daCo={};
   for(let n=1;n<=plan.length;n++){const f=`ppt/slides/slide${n}.xml`,fr=`ppt/slides/_rels/slide${n}.xml.rels`;let x=await z.file(f).async('string');
    let tr='<p:transition spd="med"><p:fade/>';
    if(AUD[n]){const ten2='tlgv_'+AUD[n]+'.wav';if(!daCo[ten2]){z.file('ppt/media/'+ten2,AM[AUD[n]]());daCo[ten2]=1}
     let r=await z.file(fr).async('string');const id='rIdAm'+n;r=r.replace('</Relationships>',`<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/audio" Target="../media/${ten2}"/></Relationships>`);z.file(fr,r);
     tr+=`<p:sndAc><p:stSnd><p:snd r:embed="${id}" name="${ten2}"/></p:stSnd></p:sndAc>`}
    tr+='</p:transition>';
    if(!/xmlns:r=/.test(x.slice(0,600)))x=x.replace('<p:sld ','<p:sld xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ');
    x=/<\/p:clrMapOvr>/.test(x)?x.replace('</p:clrMapOvr>','</p:clrMapOvr>'+tr):x.replace('</p:sld>',tr+'</p:sld>');
    if(plan[n-1].hide)x=x.replace('<p:sld ','<p:sld show="0" ');
    z.file(f,x)}
   const out=await z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.presentationml.presentation'});
   const a=document.createElement('a');a.href=URL.createObjectURL(out);a.download=(cat(ten,60).replace(/[\\/:*?"<>|]/g,'')||'giao-an-dien-tu')+'.pptx';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
   const nq=kd.length+lt.length;st.textContent=`✅ Đã tải bài giảng điện tử (${plan.filter(x=>!x.hide).length} trang trình chiếu${nq?`, ${nq} câu trắc nghiệm bấm chọn có âm thanh Đúng/Chưa đúng`:''}${g?', nội dung theo giáo án soạn sẵn':''}). Mở bằng PowerPoint và trình chiếu (F5); lời giảng nằm ở phần Ghi chú.`;
   return true}
  catch(e){st.textContent='⚠️ '+(e&&e.message||e);console.warn(e)}}

 /* ---------- TRÌNH CHIẾU TRONG ỨNG DỤNG (không tải về) ---------- */
 const HX=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 async function trinhChieu(o){const st=o.st||{textContent:''};const {lop:l,mon:m,ten}=o;
  try{if(!ten){st.textContent='Hãy chọn bài trước.';return}
   if(!window.TLGV_BV){st.textContent='⚠️ Chưa tải xong bộ trình chiếu, thử lại sau giây lát.';return}
   st.textContent='⏳ Đang dựng bài giảng…';const D=await duLieu(l,m,ten);const {g,S,plan}=D;
   const tt=t=>HX(cat(t,400)),bl=(a,ic)=>'<ul class="ds">'+a.map(x=>`<li><span>${ic||'•'}</span>${tt(x)}</li>`).join('')+'</ul>';
   const nenCo='<div class="co"></div><div class="troi">☺</div><div class="may m1"></div><div class="may m2"></div>';
   const sl=[];
   plan.forEach(x=>{if(x.hide)return;let h='';
    if(x.k==='bia')h=`${nenCo}<div class="khung bia"><div class="mon">${HX(m.toUpperCase())}</div><h1>${tt(ten)}</h1><div class="sub">Lớp ${l}${S.truong?' · '+HX(S.truong):''}</div>${S.gv?`<div class="sub">Giáo viên: ${HX(S.gv)}</div>`:''}</div>`;
    else if(x.k==='muc'){h=`${nenCo}<div class="muc" style="color:#${x.c}">${HX(x.t)}</div><div class="sub c">${tt(x.t==='Luyện tập'?'Rung chuông vàng · mỗi câu 20 giây':x.t==='Khởi động'?'Trò chơi: Hộp quà bí mật':(x.sub||''))}</div>`;
     if(x.t==='Khởi động'&&D.kd.length){sl.push(`<section class="sl" data-k="muc">${h}</section>`);h='';
      sl.push(`<section class="sl" data-k="hop">${nenCo}<div class="khung"><h2 style="color:#EF6C00">🎁 Hộp quà bí mật</h2><div class="sub">Chọn một hộp quà – trả lời đúng câu hỏi trong hộp để nhận quà!</div><div class="hops">${D.kd.map((_,j)=>`<button class="hopq" data-hop="${j}"><span>🎁</span><b>Hộp ${j+1}</b></button>`).join('')}</div></div></section>`)}}
    else if(x.k==='hook'){const hd=x.h;h=`${nenCo}<div class="khung"><h2 style="color:#EF6C00">💭 Em có biết?</h2>${bl((hd.buoc||[]).map(b=>b.gv||b.hs).filter(Boolean).slice(0,4),'❓')}</div>`}
    else if(x.k==='yc')h=`${nenCo}<div class="khung"><h2 style="color:#E53935">🎯 Yêu cầu cần đạt</h2>${bl((x.ds.length?x.ds:['Nắm được kiến thức trọng tâm của bài và vận dụng giải bài tập.']).slice(0,6))}</div>`;
    else if(x.k==='hd'){const hd=x.h;const hs=(hd.buoc||[]).map(b=>b.hs||b.gv).filter(Boolean).slice(0,5);h=`${nenCo}<div class="khung"><h2 style="color:#7B1FA2">🔍 ${tt(hd.ten)}</h2>${bl(hs.length?hs:[hd.muc_tieu||''],'▸')}${hd.chot?`<div class="chot">📌 ${tt(hd.chot)}</div>`:''}</div>`}
    else if(x.k==='chot')h=`${nenCo}<div class="khung"><h2 style="color:#7B1FA2">📌 Ghi nhớ</h2>${bl(x.ds.slice(0,5))}</div>`;
    else if(x.k==='mp'){const _a=x.ds.find(y=>y._h);h=`${nenCo}<div class="khung"><h2 style="color:#2E7D32">🧪 Khám phá với mô phỏng</h2>${_a?`<img class="anhmp" src="${_a._h.d}" alt="">`:''}${x.ds.map(y=>`<div class="mpi"><button class="mpmo" data-mp="${y.k}:${HX(String(y.i))}">▶ ${tt(y.ten)}</button><div>${tt(y.mota)}</div></div>`).join('')}<div class="chot xanh"><b>Cách dùng:</b> bấm tên mô phỏng để mở ngay trên bài giảng → HS dự đoán → thay đổi dữ liệu → quan sát → rút ra kết luận.</div></div>`}
    else if(x.k==='quiz'){const it=x.it;const cl=['#E53935','#1E88E5','#43A047','#FB8C00'];
     h=`${x.tag==='Luyện tập'?'<div class="tg"><i></i></div><div class="het">⏰ Hết giờ!</div>':''}<div class="tag" style="background:${x.tag==='Khởi động'?'#EF6C00':'#2E7D32'}">${HX(x.tag)} · Câu ${x.n}</div><div class="qbox${it._h?'':' rong'}"><div class="qq">${tt(it.q)}</div>${it._h?`<img src="${it._h.d}" alt="">`:''}</div>
      <div class="opts">${it.mc.map((op,j)=>`<button class="op" data-ok="${op===it.right?1:0}"><i style="background:${cl[j]}">${'ABCD'[j]}</i><span>${tt(op)}</span></button>`).join('')}</div>
      <div class="fb ok"><div class="lon">🎉 Đúng rồi!</div><div>Đáp án: <b>${tt(it.right)}</b></div>${it.g?`<div class="lg">${tt(it.g)}</div>`:''}<button class="nx">Tiếp tục ➜</button></div>
      <div class="fb sai"><div class="lon">🤔 Chưa đúng rồi!</div><div>Em đọc lại đề, suy nghĩ thêm và chọn lại nhé!</div><button class="lai">↺ Chọn lại</button></div>`}
    else if(x.k==='tl'){const it=x.it;h=`<div class="tag" style="background:#2E7D32">Luyện tập · Bài ${x.n}</div><div class="qbox${it._h?'':' rong'}"><div class="qq">${tt(it.q)}</div>${it._h?`<img src="${it._h.d}" alt="">`:''}</div><button class="xem">🎁 Mở hộp quà xem đáp án</button><div class="fb ok da"><div class="lon">✅ Đáp án</div><div>${tt(it.a)}</div>${it.g?`<div class="lg">${tt(it.g)}</div>`:''}<button class="nx">Tiếp tục ➜</button></div>`}
    else if(x.k==='vd'){const hd=x.hd;const ds=hd?(hd.buoc||[]).map(b=>b.hs||b.gv).filter(Boolean).slice(0,4):['Em hãy tìm trong cuộc sống quanh em những ví dụ liên quan đến bài học “'+cat(ten,60)+'”.','Chia sẻ với bạn bên cạnh và với người thân.'];h=`${nenCo}<div class="khung"><h2 style="color:#00838F">🌱 Vận dụng</h2>${bl(ds,'★')}${hd&&hd.chot?`<div class="chot">📌 ${tt(hd.chot)}</div>`:''}</div>`}
    else if(x.k==='dando'){sl.push(`<section class="sl" data-k="tongket">${nenCo}<div class="khung hep" style="text-align:center"><div class="muc nho" style="color:#2E7D32">🏆 Tổng kết</div><div class="lon2"><b id="tkd">0</b> / <b id="tks">0</b></div><div class="sub">câu trả lời đúng ngay lần đầu</div><div class="sao" id="tksao"></div></div></section>`);h=`${nenCo}<div class="khung hep"><div class="muc nho" style="color:#1E88E5">Dặn dò</div>${bl(['Ôn lại bài vừa học','Hoàn thành bài tập trong vở','Chuẩn bị bài tiếp theo'])}</div>`}
    else if(x.k==='ket')h=`${nenCo}<div class="muc" style="color:#E53935">Chúc các em học tốt!</div>`;
    const LN=(()=>{try{const gvb=hd=>(hd&&hd.buoc||[]).map(b=>b.gv).filter(Boolean);
     if(x.k==='bia')return 'Ổn định lớp. Giới thiệu bài: “'+ten+'”. Nêu ngắn gọn em sẽ học được gì và vì sao bài học có ích.';
     if(x.k==='muc')return x.t==='Khởi động'?'Tổ chức trò chơi khởi động (2–3 phút): mời học sinh chọn hộp quà, trả lời câu ôn bài cũ; khen ngợi, dẫn dắt vào bài mới.':x.t==='Luyện tập'?'Chuyển sang luyện tập: mỗi câu 20 giây; học sinh giơ bảng/thẻ đáp án; mời 1–2 em giải thích cách làm trước khi mở đáp án.':x.t==='Vận dụng'?'Liên hệ thực tế: gợi ý tình huống gần gũi, khuyến khích học sinh tự nêu ví dụ.':'Chuyển hoạt động: '+x.t+'.';
     if(x.k==='hook')return 'Đặt câu hỏi gợi mở, cho học sinh suy nghĩ 30 giây rồi chia sẻ; chưa vội kết luận đúng/sai. '+gvb(x.h).slice(0,3).join(' ');
     if(x.k==='yc')return 'Đọc yêu cầu cần đạt cùng học sinh; nhấn mạnh 1–2 yêu cầu trọng tâm sẽ kiểm tra cuối giờ.';
     if(x.k==='hd'){const g=gvb(x.h);return (x.h.muc_tieu?'Mục tiêu hoạt động: '+x.h.muc_tieu+'. ':'')+(g.length?'Giáo viên: '+g.join(' → '):'Hướng dẫn học sinh làm việc cá nhân/cặp đôi, quan sát và hỗ trợ.')+(x.h.chot?' Chốt: '+x.h.chot:'')}
     if(x.k==='chot')return 'Cho học sinh đọc to phần ghi nhớ; kiểm tra nhanh bằng 1 câu hỏi miệng.';
     if(x.k==='mp')return 'Trình chiếu mô phỏng: yêu cầu học sinh DỰ ĐOÁN trước, sau đó thay đổi thông số để kiểm chứng; hỏi “Điều gì thay đổi? Điều gì giữ nguyên? Vì sao?”; chốt kiến thức từ quan sát.';
     if(x.k==='quiz'){const it=x.it;return 'Đọc câu hỏi, cho học sinh suy nghĩ'+(x.tag==='Luyện tập'?' 20 giây':'')+'. Đáp án: '+it.right+'.'+(it.g?' Giải thích: '+it.g:'')}
     if(x.k==='tl'){const it=x.it;return 'Cho học sinh làm vào vở/bảng con, gọi 1 em trình bày. Đáp án: '+(it.a||it.right||'')+(it.g?'. Hướng dẫn: '+it.g:'')}
     if(x.k==='vd')return 'Giao nhiệm vụ vận dụng: '+gvb(x.hd).slice(0,3).join(' ')+' Khuyến khích học sinh chia sẻ ở nhà với người thân.';
     if(x.k==='ket')return 'Nhận xét tiết học, tuyên dương; dặn dò chuẩn bị bài sau.';return ''}catch(e){return ''}})();
    if(h)sl.push(`<section class="sl${x.k==='quiz'||x.k==='tl'?' trang':''}" data-k="${x.k}"${x.k==='quiz'&&x.tag==='Khởi động'?' data-kd="1"':''}${x.k==='quiz'&&x.tag==='Luyện tập'?' data-tg="20"':''}>${h}${LN?`<div class="ln"><b>🗣 Lời giảng gợi ý</b><div>${HX(cat(LN,900))}</div></div>`:''}</section>`)});
   const css=`*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;font-family:Arial,sans-serif;background:#000;-webkit-user-select:none;user-select:none}
   .deck{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}.sl{position:absolute;width:min(100vw,177.7vh);height:min(56.25vw,100vh);background:#E3F2FD radial-gradient(#BBDEFB 1.2px,transparent 1.3px) 0 0/48px 48px;opacity:0;transition:opacity .5s;pointer-events:none;overflow:hidden;font-size:min(2.2vw,3.9vh)}.sl.on{opacity:1;pointer-events:auto}
   .co{position:absolute;left:0;right:0;top:0;height:6%;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='40'%3E%3Cpath d='M0 0h20L10 30z' fill='%23E53935'/%3E%3Cpath d='M20 0h20L30 30z' fill='%23FDD835'/%3E%3Cpath d='M40 0h20L50 30z' fill='%2343A047'/%3E%3Cpath d='M60 0h20L70 30z' fill='%231E88E5'/%3E%3Cpath d='M80 0h20L90 30z' fill='%23FB8C00'/%3E%3Cpath d='M100 0h20L110 30z' fill='%238E24AA'/%3E%3C/svg%3E") repeat-x 0 0/auto 100%;border-top:3px solid #795548}
   .troi{position:absolute;right:3%;top:7%;width:8%;aspect-ratio:1;border-radius:50%;background:#FFD54F;border:3px solid #FFB300;display:flex;align-items:center;justify-content:center;font-size:2.2em;color:#F57F17}
   .may{position:absolute;width:10%;height:7%;background:#fff;border-radius:50px;box-shadow:2.5em -0.8em 0 .3em #fff}.m1{left:2%;bottom:5%}.m2{right:10%;bottom:4%}
   .khung{position:absolute;left:5%;right:5%;top:15%;bottom:8%;background:#fff;border:3px dashed #64B5F6;border-radius:26px;padding:3% 4%;box-shadow:0 6px 18px rgba(30,136,229,.18);overflow:auto}.khung.hep{left:18%;right:18%}
   .khung.bia{top:14%;bottom:16%;left:9%;right:9%;text-align:center;display:flex;flex-direction:column;justify-content:center}.bia .mon{color:#E53935;font-weight:bold;font-size:1.7em}.bia h1{color:#1565C0;font-size:2.3em;margin:.4em 0}
   .sub{color:#455A64;font-size:.95em;margin:.2em 0}.sub.c{position:absolute;top:62%;left:0;right:0;text-align:center}
   .muc{position:absolute;left:0;right:0;top:30%;text-align:center;font-size:4.2em;font-weight:bold;font-style:italic;-webkit-text-stroke:3px #fff;paint-order:stroke;text-shadow:4px 4px 0 rgba(21,101,192,.35)}.muc.nho{position:static;font-size:2.4em}
   h2{margin:0 0 .6em;font-size:1.5em}.ds{list-style:none;padding:0;margin:0}.ds li{display:flex;gap:.6em;margin:.45em 0;line-height:1.35}.ds li span{color:#1E88E5}
   .chot{margin-top:.8em;padding:.6em .9em;background:#FFF8E1;border:2px solid #FFB300;border-radius:14px;font-weight:bold;color:#0D47A1}.chot.xanh{background:#E8F5E9;border-color:#A5D6A7;color:#2E7D32;font-weight:normal}
   .mpi{margin:.5em 0}.mpi div{font-size:.75em;color:#546E7A;margin-left:1.2em}
   .tag{position:absolute;left:2%;top:3%;color:#fff;font-weight:bold;border-radius:30px;padding:.3em 1.1em;font-size:.8em}
   .qbox{position:absolute;left:3%;right:3%;top:11%;height:36%;background:#FFF8E1;border:2px solid #FFCC80;border-radius:14px;display:flex;align-items:center;gap:3%;padding:1.5% 2%}.qq{flex:1;font-weight:bold;font-size:1.15em;line-height:1.35;color:#263238}.qbox img{height:100%;max-width:42%;object-fit:contain;background:#fff;border-radius:8px}
   .opts{position:absolute;left:7%;right:7%;top:51%;bottom:4%;display:flex;flex-direction:column;justify-content:space-around}
   .op{display:flex;align-items:center;gap:1em;background:#263238;color:#fff;border:3px solid #fff;border-radius:50px;padding:.35em .5em;font-size:1.05em;cursor:pointer;text-align:left;font-family:inherit}.op:hover{background:#37474F}.op i{font-style:normal;width:1.9em;height:1.9em;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;flex:none}.op span{flex:1;text-align:center}
   .op.dung{background:#2E7D32}.op.sai{background:#C62828}
   .fb{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:.6em;padding:6%;font-size:1.1em;z-index:3}.fb.on{display:flex}.fb.ok{background:rgba(232,245,233,.97)}.fb.sai{background:rgba(255,235,238,.97)}.fb .lon{font-size:2.6em;font-weight:bold;color:#2E7D32}.fb.sai .lon{color:#C62828}.lg{background:#fff;border:2px solid #A5D6A7;border-radius:12px;padding:.6em 1em;max-width:85%;font-size:.85em;text-align:left}
   .fb button,.xem{font:inherit;font-weight:bold;color:#fff;background:#2E7D32;border:0;border-radius:40px;padding:.4em 1.4em;cursor:pointer}.fb.sai button{background:#C62828}.xem{position:absolute;right:4%;bottom:5%;background:#EF6C00}.fb.da{background:rgba(255,248,225,.98)}.fb.da .lon{color:#2E7D32}
   .hops{display:flex;gap:4%;justify-content:center;margin-top:5%}.hopq{font:inherit;border:0;background:#fff3e0;border:3px solid #FFB74D;border-radius:22px;width:22%;padding:3% 0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:.3em;transition:transform .2s}.hopq:hover{transform:scale(1.06) rotate(-2deg)}.hopq span{font-size:3.2em}.hopq.mo{opacity:.45;filter:grayscale(1)}.hopq.mo span:after{content:'✔';font-size:.5em;color:#2E7D32}
   .tg{position:absolute;left:0;right:0;top:0;height:1.3%;background:#ffe0b2;z-index:2}.tg i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#43A047,#FDD835,#E53935);transition:width 1s linear}.het{position:absolute;right:3%;top:2.5%;background:#C62828;color:#fff;font-weight:bold;border-radius:20px;padding:.2em .8em;display:none;z-index:2}.het.on{display:block;animation:rung .4s 3}@keyframes rung{0%,100%{transform:rotate(0)}25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}
   .anhmp{float:right;width:42%;max-height:70%;object-fit:contain;margin:0 0 .5em 1em;border-radius:12px;border:2px solid #A5D6A7;background:#fff}.lon2{font-size:3.4em;color:#1565C0;margin:.2em 0}.sao{font-size:2.4em;letter-spacing:.1em}
   .mpmo{font:inherit;cursor:pointer;border:2px solid #A5D6A7;background:#E8F5E9;color:#1B5E20;border-radius:12px;padding:.25em .7em;font-weight:bold;text-align:left}.mpmo:hover{background:#C8E6C9}
   .mpdd{position:fixed;top:10px;right:12px;z-index:9;text-align:right}.mpdd #mpnut{border:0;border-radius:20px;padding:6px 14px;background:#2E7D32;color:#fff;font-weight:bold;cursor:pointer}.mpds{display:none;flex-direction:column;gap:6px;margin-top:6px;background:#fff;padding:8px;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.25);max-width:46vw;font-size:14px}.mpdd.mo .mpds{display:flex}
   .nav{position:fixed;bottom:10px;right:12px;display:flex;gap:6px;z-index:9}.nav button{width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.85);font-size:20px;cursor:pointer}.so{position:fixed;bottom:18px;left:14px;color:#fff;font-size:13px;opacity:.7;z-index:9}
   .ln{display:none;position:absolute;left:2%;right:2%;bottom:9%;max-height:38%;overflow:auto;background:rgba(255,253,231,.97);border:2px solid #FBC02D;border-radius:14px;padding:.5em .9em;font-size:.62em;line-height:1.45;color:#3E2723;z-index:6;text-align:left}.ln b{color:#E65100}body.gn .ln{display:block}
   .gnut{position:fixed;bottom:10px;left:70px;z-index:9;border:0;border-radius:20px;padding:8px 14px;background:#FBC02D;color:#3E2723;font-weight:bold;cursor:pointer}
   @media print{body{display:none!important}}`;
   const js=`(function(){var S=[].slice.call(document.querySelectorAll('.sl')),i=0,so=document.getElementById('so');
    var KD=[].slice.call(document.querySelectorAll('.sl[data-kd]')),HOP=document.querySelector('.sl[data-k=hop]'),T=null,DA={},dung=0,tong=0;
    function dem(s){clearInterval(T);var g=+s.dataset.tg;if(!g||s.dataset.xong)return;var bar=s.querySelector('.tg i'),con=g;bar.style.width='100%';T=setInterval(function(){con--;bar.style.width=(con/g*100)+'%';if(con<=0){clearInterval(T);s.querySelector('.het').classList.add('on');am([[1568,.25],[1175,.25],[1568,.25],[1175,.4]])}},1000)}
    function show(n){i=Math.max(0,Math.min(S.length-1,n));S.forEach(function(s,k){s.classList.toggle('on',k===i)});so.textContent=(i+1)+' / '+S.length;var s=S[i];
     if(s.dataset.k==='tongket'){document.getElementById('tkd').textContent=dung;document.getElementById('tks').textContent=tong;var r=tong?dung/tong:0;document.getElementById('tksao').textContent=r>=.8?'⭐⭐⭐':r>=.5?'⭐⭐':'⭐';if(r>=.5)am([[523,.1],[659,.1],[784,.1],[1047,.35]])}
     if(s.dataset.kd&&HOP){/* bỏ qua câu khởi động khi bấm chuyển trang thường */}
     dem(s)}
    function sau(){var s=S[i];if(s&&s.dataset.k==='hop'){show(S.indexOf(KD[KD.length-1])+1);return}if(s&&s.dataset.kd){var con=document.querySelectorAll('.hopq:not(.mo)').length;show(con?S.indexOf(HOP):S.indexOf(KD[KD.length-1])+1);return}show(i+1)}
    var AC;function am(ns,kieu){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime;ns.forEach(function(n){var o=AC.createOscillator(),g=AC.createGain();o.type=kieu||'sine';o.frequency.value=n[0];g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+n[1]);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+n[1]+.02);t+=n[1]*.85})}catch(e){}}
    var DUNG=[[784,.13],[988,.13],[1175,.13],[1568,.4]],SAI=[[220,.2],[165,.35]];
    document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.id==='mpnut'){b.parentNode.classList.toggle('mo');return}if(b.classList.contains('mpmo')){var p=b.dataset.mp.split(':');parent.postMessage({t:'tlgv-mp',k:p[0],i:p.slice(1).join(':')},'*');var dd=document.querySelector('.mpdd');if(dd)dd.classList.remove('mo');return}var s=b.closest('.sl');
     if(b.classList.contains('hopq')){b.classList.add('mo');show(S.indexOf(KD[+b.dataset.hop]));return}
     if(b.classList.contains('op')){var ok=b.dataset.ok==='1';var id=S.indexOf(s);if(!(id in DA)){DA[id]=ok;tong++;if(ok)dung++}if(ok){s.dataset.xong=1;clearInterval(T)}b.classList.add(ok?'dung':'sai');am(ok?DUNG:SAI,ok?'sine':'square');setTimeout(function(){s.querySelector(ok?'.fb.ok':'.fb.sai').classList.add('on')},450);return}
     if(b.classList.contains('lai')){b.closest('.fb').classList.remove('on');[].forEach.call(s.querySelectorAll('.op'),function(x){x.classList.remove('sai','dung')});return}
     if(b.classList.contains('xem')){s.querySelector('.fb').classList.add('on');am(DUNG);return}
     if(b.classList.contains('nx')){sau();return}
     if(b.id==='truoc')show(i-1);if(b.id==='sau')sau()});
    document.addEventListener('keydown',function(e){var k=e.key;if(k==='n'||k==='N'){document.body.classList.toggle('gn');return}if((e.ctrlKey||e.metaKey)&&/^[spu]$/i.test(k)){e.preventDefault();return}if(k==='ArrowRight'||k==='PageDown'||k===' ')sau();else if(k==='ArrowLeft'||k==='PageUp')show(i-1);else if(k==='Home')show(0);else if(k==='End')show(S.length-1)});
    document.addEventListener('contextmenu',function(e){e.preventDefault()});document.addEventListener('dragstart',function(e){e.preventDefault()});show(0)})();`;
   const doc=`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style></head><body><div class="deck">${sl.join('')}</div><div class="so" id="so"></div><button class="gnut" id="gnut" onclick="document.body.classList.toggle('gn')" title="Bật/tắt lời giảng gợi ý (phím N) – chỉ giáo viên xem, nên tắt khi chiếu cho học sinh">🗣 Lời giảng</button>${D.mps.length?`<div class="mpdd"><button id="mpnut" title="Mô phỏng của bài">🧪 Mô phỏng</button><div class="mpds">${D.mps.map(y=>`<button class="mpmo" data-mp="${y.k}:${HX(String(y.i))}">▶ ${tt(y.ten)}</button>`).join('')}</div></div>`:''}<div class="nav"><button id="truoc">‹</button><button id="sau">›</button></div><script>${js}<\/script></body></html>`;
   TLGV_BV.xemHTML(doc,'Bài giảng điện tử – '+cat(ten,60));
   st.textContent=`▶ Đang trình chiếu bài giảng điện tử (${sl.length} trang) ngay trên ứng dụng. Dùng phím ← → hoặc nút ‹ › để chuyển trang; bấm đáp án để học sinh nghe âm thanh Đúng/Chưa đúng.`;return true}
  catch(e){st.textContent='⚠️ '+(e&&e.message||e);console.warn(e)}}
 /* ---------- nút trong Soạn bài ---------- */
 function nutSoan(){const k=$('#k-slide');if(!k||$('#k-gadt'))return;const b=document.createElement('button');b.className='btn';b.id='k-gadt';b.style.background='#c43e1c';b.textContent='📊 Bài giảng điện tử (tương tác)';b.title='Bài giảng điện tử tương tác dạy trên lớp: khởi động trò chơi, yêu cầu cần đạt, hoạt động khám phá theo kế hoạch bài dạy, mô phỏng, câu hỏi bấm chọn có âm thanh Đúng/Sai, tổng kết sao.';k.parentNode.insertBefore(b,k.nextSibling);
  const thamSo=()=>({lop:+$('#k-lop').value,mon:$('#k-mon').value,ten:(($('#k-bai')||{}).value||'').trim(),st:$('#k-st')});
  b.onclick=()=>trinhChieu(thamSo());
  const d=document.createElement('button');d.className='btn sec';d.id='k-gadt-dl';d.textContent='⬇ .pptx (quản trị)';d.style.display='none';b.parentNode.insertBefore(d,b.nextSibling);d.onclick=()=>tai(thamSo());
  const hien=()=>{d.style.display=laQT()?'':'none'};hien();setInterval(hien,5000)}
 /* ---------- liên kết sâu: ?gadt=lop|mon|ci.bi  ·  ?mp=k:id ---------- */
 function lienKet(){let u;try{u=new URL(location.href)}catch(e){return}const ga=u.searchParams.get('gadt'),mp=u.searchParams.get('mp');if(!ga&&!mp)return;
  const xoa=()=>{try{u.searchParams.delete('gadt');u.searchParams.delete('mp');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash)}catch(e){}};
  if(mp){let n=0;const t=setInterval(()=>{if(++n>40)return clearInterval(t);const [k,i]=mp.split(':');if(k==='s'&&window.TLGV_SIM&&TLGV_SIM.DS.length){clearInterval(t);xoa();TLGV_SIM.mo(i)}else if(k==='h'&&window.TLGV_MP){clearInterval(t);xoa();const x=TLGV_MP.thuVien[+i];if(x)TLGV_MP.mo(x[1],x[0],x[4])}},500);return}
  const [l,m,v,tenB]=ga.split('|');const can=(+l>=6)?'thcs':'th';try{if(localStorage.getItem('tlgv_cap')!==can){localStorage.setItem('tlgv_cap',can);store.set('lop',String(l));location.reload();return}}catch(e){}
  setTimeout(()=>{xoa();const nb=$('#nav button[data-t="ai"]');if(!nb)return;nb.click();const set=(id,val)=>{const s=document.getElementById(id);if(s&&[...s.options].some(o=>o.value==val||o.text==val)){s.value=val;s.dispatchEvent(new Event('change'))}};
   set('k-lop',l);set('k-mon',m);set('k-baisgk',v);const go=$('#k-go');if(go)go.click();
   const st=$('#k-st');if(st)st.insertAdjacentHTML('afterend','<div id="k-gadt-mo" class="note" style="margin:8px 0;padding:8px 12px;border:2px solid #c43e1c;border-radius:10px;background:#fff3e0">📊 <b>Bài giảng điện tử của bài này:</b> <button class="btn" type="button" id="k-gadt-mo-b">▶ Trình chiếu giáo án điện tử</button> </div>');
   const mo=()=>{if(tenB)trinhChieu({lop:+l,mon:m,ten:tenB,st:$('#k-st')||{}});else{const g=document.getElementById('k-gadt');if(g)g.click()}};const bb=document.getElementById('k-gadt-mo-b');if(bb)bb.onclick=mo;if(tenB)setTimeout(mo,800)},1500)}
 /* link dùng trong KHBD */
 window.TLGV_BG={tai,trinhChieu,dsMP,linkBai:(l,m,v,ten)=>URL_APP+'?gadt='+encodeURIComponent([l,m,v].concat(ten?[ten]:[]).join('|'))};
 const khoi=()=>{nutSoan();setTimeout(lienKet,2500)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',khoi);else khoi();
})();
