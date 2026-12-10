/* v15.9.150 – GIÁO ÁN ĐIỆN TỬ (.pptx) tương tác: hình vẽ minh hoạ tự vẽ (không chép tranh SGK/mẫu có bản quyền),
   khởi động – mục tiêu – khám phá – luyện tập – vận dụng – dặn dò; câu trắc nghiệm bấm chọn A/B/C/D → trang phản hồi
   Đúng/Chưa đúng có âm thanh, chuyển cảnh mờ dần; lời giảng GV nằm ở Ghi chú. Liên kết "Giáo án điện tử" trong KHBD. */
(function(){
 if(window.TLGV_BG)return;
 const $=s=>document.querySelector(s),F='Arial',sach=t=>String(t==null?'':t).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
 const cat=(t,n)=>{t=sach(t);return t.length>n?t.slice(0,n-1)+'…':t};
 const soBai=t=>{const m=String(t||'').match(/Bài\s*(\d+)/i);return m?+m[1]:null};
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
  if(m==='Toán'&&window.TLGV_MP)TLGV_MP.thuVien.forEach((x,i)=>{if(String(x[2])===String(l)&&soBai(x[3])===n)r.push({k:'h',i,ten:x[0],mota:x[4]||''})});
  if(window.TLGV_SIM)TLGV_SIM.DS.forEach(x=>{if(x.mon===m&&String(x.lop)===String(l)&&soBai(x.bai)===n)r.push({k:'s',i:x.id,ten:x.ten,mota:x.mota||''})});return r}
 const URL_APP='https://trolygiaovienonline.vn/';

 /* ---------- dựng bài giảng ---------- */
 async function tai(o){const st=o.st||{textContent:''};const {lop:l,mon:m,ten}=o;
  try{if(!ten){st.textContent='Hãy chọn bài trước.';return}
   if(typeof ccSk==='function'&&!(await ccSk('xuat',m,l,'Giáo án điện tử '+ten)))return;
   st.textContent='⏳ Đang dựng giáo án điện tử…';
   const [P,g]=await Promise.all([napPptx(),layGA(l,m,ten)]);
   let cau=[];const nd=ndKhop(l,m,ten);try{if(typeof cauTu==='function')cau=(cauTu(nd,12,'chuan')||[]).filter(x=>x&&x.q)}catch(e){}
   if(!cau.length)try{nd.filter(x=>x.kind==='gen'&&x.s).slice(0,8).forEach(x=>{try{const it=genItem(x.s,true)||genItem(x.s,false);if(it&&it.q)cau.push(it)}catch(e){}})}catch(e){}
   const mc=cau.filter(x=>Array.isArray(x.mc)&&x.mc.length>=2&&x.mc.length<=4&&x.mc.includes(x.right)),tl=cau.filter(x=>!(Array.isArray(x.mc)&&x.mc.length>=2));
   const kd=mc.slice(0,2),lt=mc.slice(2,8),tl2=tl.slice(0,2);
   for(const it of kd.concat(lt,tl2)){const src=it.img||(typeof minhHoa==='function'?minhHoa(it.q,m,true):'');it._h=src?await svgPng(src,900):null}
   const S=(typeof store!=='undefined'&&store.get('cfg',{}))||{};const mps=dsMP(l,m,ten);
   const yc=g?(g.yccd||[]):nd.slice(0,5).map(x=>sach(String(x.ten||'').replace(/^Nâng cao – /,'')));
   const kp=[];if(g)(g.tiet||[]).forEach(t=>(t.hoat_dong||[]).forEach(h=>{if(/khám phá|hình thành|kiến thức mới/i.test(h.ten||''))kp.push(h)}));
   const chot=g?[].concat(...(g.tiet||[]).map(t=>(t.hoat_dong||[]).map(h=>h.chot).filter(Boolean))):nd.map(x=>x.s&&x.s.yc).filter(Boolean).slice(0,4);
   const vd=g?[].concat(...(g.tiet||[]).map(t=>(t.hoat_dong||[]).filter(h=>/vận dụng|trải nghiệm/i.test(h.ten||'')))):[];

   /* --- kế hoạch trang (để tính số trang cho liên kết) --- */
   const plan=[];const add=x=>{plan.push(x);return plan.length};
   add({k:'bia'});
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
    else if(x.k==='chot'){nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'📌 Ghi nhớ','7B1FA2');
     s.addText(x.ds.slice(0,5).map(t=>({text:cat(t,220),options:{bullet:true,breakLine:true}})),{x:1.0,y:1.6,w:11.3,h:4.8,fontSize:22,color:'263238',fontFace:F,valign:'top',paraSpaceAfter:10,fit:'shrink'})}
    else if(x.k==='mp'){nen(s);khung(s,0.6,1.3,12.1,5.4);tieuDe(s,'🧪 Khám phá với mô phỏng','2E7D32');
     x.ds.forEach((y,i)=>{const yy=1.65+i*1.25;s.addText('▶ '+cat(y.ten,70),{x:1.0,y:yy,w:11.3,h:0.5,fontSize:22,bold:true,color:'1565C0',fontFace:F,hyperlink:{url:URL_APP+'?mp='+encodeURIComponent(y.k+':'+y.i),tooltip:'Mở mô phỏng trên Trợ lý Giáo viên'}});s.addText(cat(y.mota,170),{x:1.35,y:yy+0.5,w:10.9,h:0.65,fontSize:15,color:'546E7A',fontFace:F,valign:'top'})});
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
   const nq=kd.length+lt.length;st.textContent=`✅ Đã tải giáo án điện tử (${plan.filter(x=>!x.hide).length} trang trình chiếu${nq?`, ${nq} câu trắc nghiệm bấm chọn có âm thanh Đúng/Chưa đúng`:''}${g?', nội dung theo giáo án soạn sẵn':''}). Mở bằng PowerPoint và trình chiếu (F5); lời giảng nằm ở phần Ghi chú.`;
   return true}
  catch(e){st.textContent='⚠️ '+(e&&e.message||e);console.warn(e)}}

 /* ---------- nút trong Soạn bài ---------- */
 function nutSoan(){const k=$('#k-slide');if(!k||$('#k-gadt'))return;const b=document.createElement('button');b.className='btn';b.id='k-gadt';b.style.background='#c43e1c';b.textContent='📊 Giáo án điện tử (.pptx)';k.parentNode.insertBefore(b,k.nextSibling);
  b.onclick=()=>{const ten=(($('#k-bai')||{}).value||'').trim();tai({lop:+$('#k-lop').value,mon:$('#k-mon').value,ten,st:$('#k-st')})}}
 /* ---------- liên kết sâu: ?gadt=lop|mon|ci.bi  ·  ?mp=k:id ---------- */
 function lienKet(){let u;try{u=new URL(location.href)}catch(e){return}const ga=u.searchParams.get('gadt'),mp=u.searchParams.get('mp');if(!ga&&!mp)return;
  const xoa=()=>{try{u.searchParams.delete('gadt');u.searchParams.delete('mp');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash)}catch(e){}};
  if(mp){let n=0;const t=setInterval(()=>{if(++n>40)return clearInterval(t);const [k,i]=mp.split(':');if(k==='s'&&window.TLGV_SIM&&TLGV_SIM.DS.length){clearInterval(t);xoa();TLGV_SIM.mo(i)}else if(k==='h'&&window.TLGV_MP){clearInterval(t);xoa();const x=TLGV_MP.thuVien[+i];if(x)TLGV_MP.mo(x[1],x[0],x[4])}},500);return}
  const [l,m,v]=ga.split('|');const can=(+l>=6)?'thcs':'th';try{if(localStorage.getItem('tlgv_cap')!==can){localStorage.setItem('tlgv_cap',can);store.set('lop',String(l));location.reload();return}}catch(e){}
  setTimeout(()=>{xoa();const nb=$('#nav button[data-t="ai"]');if(!nb)return;nb.click();const set=(id,val)=>{const s=document.getElementById(id);if(s&&[...s.options].some(o=>o.value==val||o.text==val)){s.value=val;s.dispatchEvent(new Event('change'))}};
   set('k-lop',l);set('k-mon',m);set('k-baisgk',v);const go=$('#k-go');if(go)go.click();
   const st=$('#k-st');if(st)st.insertAdjacentHTML('afterend','<div id="k-gadt-mo" class="note" style="margin:8px 0;padding:8px 12px;border:2px solid #c43e1c;border-radius:10px;background:#fff3e0">📊 <b>Giáo án điện tử của bài này:</b> <button class="btn" type="button" onclick="document.getElementById(\'k-slide\').click()">▶ Trình chiếu ngay</button> <button class="btn sec" type="button" onclick="document.getElementById(\'k-gadt\').click()">⬇ Tải PowerPoint</button></div>')},1500)}
 /* link dùng trong KHBD */
 window.TLGV_BG={tai,linkBai:(l,m,v)=>URL_APP+'?gadt='+encodeURIComponent([l,m,v].join('|'))};
 const khoi=()=>{nutSoan();setTimeout(lienKet,2500)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',khoi);else khoi();
})();
