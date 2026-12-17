/* v15.9.230: ✍️ LUYỆN VIẾT CHỮ – VỞ Ô LI (in ra cho học sinh tiểu học luyện viết)
   - Dòng kẻ như vở 4 ô li: dòng li 2 mm, dòng kẻ đậm mỗi 4 ô li (8 mm), đường dọc mỗi 8 mm.
   - Cỡ chữ theo mẫu chữ viết trong trường tiểu học (QĐ 31/2002/QĐ-BGDĐT): cỡ vừa – chữ thường cao 2 ô li (b, h, k, l, g, y cao 5 ô li);
     cỡ nhỏ – bằng một nửa. Phông chữ là chữ mẫu tham khảo, GV/PH hướng dẫn con viết theo mẫu chữ chuẩn.
   - Mỗi nội dung: 1 dòng chữ mẫu đậm → các dòng chữ mờ để tô → các dòng trống để tự viết.
   - Nội dung: nét cơ bản, bảng chữ cái, chữ hoa, chữ số, theo bài Tiếng Việt 1 (âm, vần), hoặc tự nhập từ/câu. */
(function(){
 const $=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const FONT={hp:{ten:'Chữ mẫu tiểu học (HP001 4 hàng)',css:'HP001 TLGV',w:'400'},tay:{ten:'Chữ viết tay khác (Dancing Script)',css:'Dancing Script',w:'500'},in:{ten:'Chữ in thường (dễ đọc)',css:'Mali',w:'500'}};
 const GF='https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500&family=Mali:wght@500&display=swap&subset=vietnamese';
 const U=2, W=184, PAGE_H=297, MX=13, MT=12;   /* ô li 2 mm; vùng kẻ 184 mm = 23 ô vuông 8 mm */
 const CHU='a ă â b c d đ e ê g h i k l m n o ô ơ p q r s t u ư v x y'.split(' ');
 const HOA='A Ă Â B C D Đ E Ê G H I K L M N O Ô Ơ P Q R S T U Ư V X Y'.split(' ');
 /* nét cơ bản – toạ độ theo ô li (gốc ở dòng kẻ chân chữ, trục y hướng lên là âm) */
 const NET=[['Nét ngang','M0,-1 H2.2',2.6],['Nét sổ thẳng','M0.3,-2 V0',0.8],['Nét xiên phải','M0,0 L1.4,-2',1.8],['Nét xiên trái','M0,-2 L1.4,0',1.8],
  ['Nét móc xuôi','M0.2,-2 V-0.6 Q0.2,0 0.8,0 Q1.2,0 1.4,-0.5',1.8],['Nét móc ngược','M0,-1.5 Q0.3,-2 0.8,-2 Q1.3,-2 1.3,-1.4 V0',1.7],
  ['Nét móc hai đầu','M0,-1.5 Q0.3,-2 0.65,-1.95 Q1,-1.85 1,-1.4 V-0.6 Q1,0 1.5,0 Q1.9,0 2.1,-0.5',2.5],
  ['Nét cong hở phải','M1.4,-1.7 Q1.1,-2.05 0.7,-2 Q0.05,-1.9 0.05,-1 Q0.05,0 0.8,0 Q1.2,0 1.5,-0.3',1.9],
  ['Nét cong hở trái','M0.1,-1.7 Q0.4,-2.05 0.8,-2 Q1.45,-1.9 1.45,-1 Q1.45,0 0.7,0 Q0.3,0 0,-0.3',1.9],
  ['Nét cong kín','M0.8,-2 A0.75,1 0 1,0 0.81,-2 Z',1.9],['Nét khuyết trên','M0.2,-1.8 Q1.05,-3 1.05,-4.2 Q1.05,-5 0.55,-5 Q0.05,-5 0.05,-4.2 V0',1.6],
  ['Nét khuyết dưới','M0.6,-2 V1.9 Q0.6,3 0.1,3 Q-0.35,3 -0.35,2.3 Q-0.35,1.3 0.9,0.5',1.6]];
 let fontOk=false;
 const HPURL=()=>new URL('hp001.woff2?v=1',location.href).href;
 const FF=()=>`@font-face{font-family:'HP001 TLGV';src:url('${HPURL()}') format('woff2');font-display:block}`;
 function napFont(){if(!document.getElementById('lv-hp')){const st=document.createElement('style');st.id='lv-hp';st.textContent=FF();document.head.appendChild(st)}if(document.getElementById('lv-gf'))return;const l=document.createElement('link');l.id='lv-gf';l.rel='stylesheet';l.href=GF;document.head.appendChild(l)}
 async function choFont(f){try{await document.fonts.load(FONT[f].w+' 40px "'+FONT[f].css+'"','aăâđêôơư');await document.fonts.ready}catch(e){}}
 /* đo chiều cao chữ x (để chữ thường cao đúng 2 ô li) */
 const _cv=document.createElement('canvas').getContext('2d');
 function ctx(f){_cv.font=FONT[f].w+' 100px "'+FONT[f].css+'", cursive';return _cv}
 function heSo(f){const c=ctx(f);const m=c.measureText('xxxx');const xh=m.actualBoundingBoxAscent||50;return 100/xh}   /* font-size = x-height × heSo */
 function rong(f,t,fs){const c=ctx(f);return c.measureText(t).width*fs/100}
 function tachBai(ten){const m=String(ten).match(/^Bài\s*\d+\s*:\s*(.+)$/);if(!m)return null;const t=m[1].trim();if(/ôn|kể|luyện|tập|chuyện|đọc/i.test(t))return null;
  const k=t.split(/\s+/).filter(Boolean);return k.length&&k.every(x=>x.length<=5)?k:null}
 function baiLop1(){const B=(typeof MUCLUC!=='undefined'&&MUCLUC['1|Tiếng Việt'])||[];const out=[];B.forEach(c=>(c[1]||[]).forEach(t=>{const k=tachBai(t);if(k)out.push([t,k])}));return out}
 function noiDung(){const loai=$('#lv-loai').value;
  if(loai==='net')return NET.map(n=>({net:n}));
  if(loai==='chu')return CHU.map(c=>({t:c}));
  if(loai==='hoa')return HOA.map(c=>({t:c}));
  if(loai==='so')return '0 1 2 3 4 5 6 7 8 9'.split(' ').map(c=>({t:c}));
  if(loai==='bai'){const b=baiLop1()[+$('#lv-bai').value||0];return b?b[1].map(c=>({t:c})):[]}
  return ($('#lv-tu').value||'').split('\n').map(s=>s.trim()).filter(Boolean).slice(0,40).map(t=>({t}))}
 /* vẽ 1 trang SVG (đơn vị mm) */
 /* v15.9.233: các DẠNG KẺ – P: số ô li giữa 2 dòng kẻ đậm; doc: khoảng cách đường dọc (mm) */
 const KE={'5li':{ten:'Vở 5 ô li (vở tập viết – mặc định)',P:5,doc:10},'4li':{ten:'Vở 4 ô li (lớp 1–3)',P:4,doc:8},
  'oly':{ten:'Giấy ô li vuông 2 mm',P:4,doc:2,docDam:8},'ngang':{ten:'Kẻ ngang 1 dòng (vở lớp 4–5)',P:4,doc:0,chiDam:1},
  'chan':{ten:'Chỉ dòng chân chữ (không ô li)',P:4,doc:0,chiChan:1}};
 const caoDong=o=>{const k=KE[o.ke]||KE['5li'];return o.co==='nho'||k.P<=2?k.P:2*k.P};
 function trang(rows,o,soTrang,tong){const k=KE[o.ke]||KE['5li'],cao=caoDong(o);   /* số ô li mỗi dòng viết */
  const H=PAGE_H-MT-12-22,soDong=Math.floor(H/(cao*U));const top=MT+22,gh=soDong*cao*U;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm" class="lv-trang">`;
  s+=`<text x="${MX}" y="${MT+5}" font-family="Inter,Arial,sans-serif" font-size="4.6" font-weight="700" fill="#1f2937">LUYỆN VIẾT CHỮ${o.tieuDe?' – '+E(o.tieuDe):''}</text>`;
  s+=`<text x="${MX}" y="${MT+11}" font-family="Inter,Arial,sans-serif" font-size="3.4" fill="#374151">Họ và tên: ${o.ten?E(o.ten):'…………………………………'}     Lớp: ${o.lop?E(o.lop):'………'}     Ngày: ……/……/………</text>`;
  s+=`<text x="${MX}" y="${MT+16.5}" font-family="Inter,Arial,sans-serif" font-size="2.6" fill="#6b7280">${o.co==='nho'?'Cỡ chữ nhỏ: chữ thường cao 1 ô li; chữ cao (b, h, k, l, g, y) 2,5 ô li.':'Cỡ chữ vừa: chữ thường cao 2 ô li; chữ cao (b, h, k, l, g, y) 5 ô li.'} Tô theo chữ mờ, rồi tự viết vào dòng trống. Ngồi thẳng, cầm bút đúng tư thế.</text>`;
  /* lưới */
  const nL=gh/U;if(!k.chiChan)for(let i=0;i<=nL;i++){const y=top+i*U,dam=i%k.P===0;if(k.chiDam&&!dam)continue;s+=`<line x1="${MX}" y1="${y}" x2="${MX+W}" y2="${y}" stroke="${dam?'#7aa7d9':'#c9dcf0'}" stroke-width="${dam?0.28:0.15}"/>`}
  if(k.doc)for(let x=0;x<=W+0.01;x+=k.doc)s+=`<line x1="${MX+x}" y1="${top}" x2="${MX+x}" y2="${top+gh}" stroke="${k.docDam&&Math.round(x)%k.docDam===0?'#a9c6e8':'#c9dcf0'}" stroke-width="${k.docDam&&Math.round(x)%k.docDam===0?0.2:0.12}"/>`;
  if(k.chiChan)for(let i=0;i<soDong;i++){const y=o.co==='nho'?top+(i+1)*cao*U:top+i*cao*U+k.P*U;s+=`<line x1="${MX}" y1="${y}" x2="${MX+W}" y2="${y}" stroke="#7aa7d9" stroke-width="0.3"/><line x1="${MX}" y1="${y-2*U*(o.co==='nho'?0.5:1)}" x2="${MX+W}" y2="${y-2*U*(o.co==='nho'?0.5:1)}" stroke="#c9dcf0" stroke-width="0.15" stroke-dasharray="1 1"/>`}
  s+=`<line x1="${MX+8}" y1="${top}" x2="${MX+8}" y2="${top+gh}" stroke="#e8a0a0" stroke-width="0.25"/>`;   /* lề */
  rows.slice(0,soDong).forEach((r,i)=>{const base=(o.co==='nho'||k.P<=2)?top+(i+1)*cao*U:top+i*cao*U+k.P*U;   /* chân chữ nằm trên dòng kẻ đậm */
   if(!r)return;const xh=(o.co==='nho'?1:2)*U;const mau=r.kieu==='mau',ink=mau?'#111827':'#a9b1bf';
   if(r.net){const sc=xh/2,w=(r.net[2]+1.2)*sc;let x=MX+8+3;const dash=mau?'':' stroke-dasharray="0.9 0.7"';
    while(x+w<MX+W){s+=`<path d="${r.net[1]}" transform="translate(${x.toFixed(2)},${base}) scale(${sc})" fill="none" stroke="${ink}" stroke-width="${(mau?0.55:0.45)/sc}" stroke-linecap="round" stroke-linejoin="round"${dash}/>`;x+=w}
    if(mau)s+=`<text x="${MX+W}" y="${base-xh*2.6}" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="2.4" fill="#6b7280">${E(r.net[0])}</text>`;return}
   const fs=xh*o.hs,t=r.t,w=rong(o.f,t,fs),gap=Math.max(4,xh*1.6);let x=MX+8+3;const dai=w>W-20;
   if(dai){s+=`<text x="${x}" y="${base}" font-family="'${FONT[o.f].css}',cursive" font-weight="${FONT[o.f].w}" font-size="${fs.toFixed(2)}" fill="${ink}" textLength="${Math.min(w,W-14).toFixed(1)}" lengthAdjust="spacingAndGlyphs">${E(t)}</text>`;return}
   while(x+w*1.06+1<MX+W){s+=`<text x="${x.toFixed(2)}" y="${base}" font-family="'${FONT[o.f].css}',cursive" font-weight="${FONT[o.f].w}" font-size="${fs.toFixed(2)}" fill="${ink}"${o.f==='hp'?` stroke="${ink}" stroke-width="${mau?0.16:0.1}" stroke-linejoin="round"`:''}>${E(t)}</text>`;x+=w+gap}});
  s+=`<text x="105" y="${PAGE_H-7}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="2.4" fill="#9ca3af">trolygiaovienonline.vn · Trang ${soTrang}/${tong}</text></svg>`;return s}
 function dung(){const o={f:$('#lv-font').value,co:$('#lv-co').value,ten:$('#lv-ten').value.trim(),lop:$('#lv-lop').value.trim(),nTo:+$('#lv-to').value,nTr:+$('#lv-tr').value,ke:$('#lv-ke').value};
  o.hs=heSo(o.f);const loai=$('#lv-loai').value;
  if(loai==='trong'){const n=Math.max(1,Math.min(10,+$('#lv-sotrang').value||1)),sd=Math.floor((PAGE_H-MT-12-22)/(caoDong(o)*U));o.tieuDe='Trang luyện viết';return {o,trang:Array.from({length:n},(_,i)=>trang(Array(sd).fill(null),o,i+1,n))}}
  const nd=noiDung();if(!nd.length)return {o,trang:[]};o.tieuDe=({net:'Các nét cơ bản',chu:'Bảng chữ cái',hoa:'Chữ hoa',so:'Chữ số',bai:(baiLop1()[+$('#lv-bai').value||0]||[''])[0],tu:'Từ và câu'})[loai];
  o.lap=!(loai==='tu'&&nd.some(x=>(x.t||'').length>12));
  const rows=[];nd.forEach(x=>{rows.push(Object.assign({kieu:'mau'},x));for(let i=0;i<o.nTo;i++)rows.push(Object.assign({kieu:'to'},x));for(let i=0;i<o.nTr;i++)rows.push(null)});
  const cao=caoDong(o),soDong=Math.floor((PAGE_H-MT-12-22)/(cao*U));
  /* không cắt 1 nội dung sang 2 trang khi còn đủ chỗ */
  const khoi=1+o.nTo+o.nTr,pages=[];let cur=[];for(let i=0;i<rows.length;i+=khoi){const b=rows.slice(i,i+khoi);if(cur.length+b.length>soDong&&cur.length){pages.push(cur);cur=[]}cur=cur.concat(b)}if(cur.length)pages.push(cur);
  /* trang cuối còn trống: thêm dòng trống để luyện thêm */
  return {o,trang:pages.map((p,i)=>trang(p,o,i+1,pages.length))}}
 async function ve(){napFont();const f=$('#lv-font').value;$('#lv-st').textContent='Đang chuẩn bị phông chữ…';await choFont(f);$('#lv-st').textContent='';
  const r=dung();const out=$('#lv-out');if(!r.trang.length){out.innerHTML='<p class="note">Chưa có nội dung. Hãy chọn loại bài hoặc nhập từ/câu (mỗi dòng một nội dung).</p>';return}
  out.innerHTML=r.trang.map(s=>`<div class="lv-pg">${s}</div>`).join('');$('#lv-st').textContent=`${r.trang.length} trang A4 – bấm “In / Lưu PDF” để in.`}
 async function inAn(){napFont();const f=$('#lv-font').value;await choFont(f);const r=dung();if(!r.trang.length){ve();return}
  /* v15.9.262: chống cào – cùng cơ chế với phiếu/đề: khoá tài khoản bị khoá, chặn tải dồn dập, hạn mức xuất/in của máy chủ, hạn mức trong ngày trên máy */
  const mien=typeof ahMien==='function'&&ahMien();
  if(!mien){if(typeof ahLocked==='function'&&ahLocked())return;if(typeof chanTaiHangLoat==='function'&&!chanTaiHangLoat())return;
   const lop=($('#lv-lop')||{}).value||'',bai=(($('#lv-bai')||{}).value||($('#lv-loai')||{}).value||'tu-do'),k='lv|'+lop+'|'+bai,hom=new Date().toLocaleDateString('en-CA');
   let o={};try{o=JSON.parse(localStorage.getItem('tlgv_lvlim')||'{}')}catch(e){}if(o._d!==hom)o={_d:hom};const tong=Object.keys(o).filter(x=>x!=='_d').reduce((s,x)=>s+o[x],0),MAXB=2,MAXN=10;
   if((o[k]||0)>=MAXB){alert('Mỗi bài luyện viết được in/lưu PDF tối đa '+MAXB+' lần mỗi ngày. Hãy thử lại vào ngày mai.');return}
   if(tong>=MAXN){alert('Hôm nay đã in/lưu đủ '+MAXN+' phiếu luyện viết. Hãy thử lại vào ngày mai.');return}
   if(typeof chuanXuat==='function'&&!(await chuanXuat('Luyện viết chữ lớp '+lop,'luyenviet')))return;
   o[k]=(o[k]||0)+1;try{localStorage.setItem('tlgv_lvlim',JSON.stringify(o))}catch(e){}}
  const ai=(()=>{try{const n=(typeof AU!=='undefined'&&AU&&AU.nd)||{};const sdt=n.sdt?String(n.sdt).replace(/^(\d{3})\d+(\d{3})$/,'$1****$2'):'';return [n.ten||'',sdt].filter(Boolean).join(' · ')}catch(e){return ''}})(),d0=new Date(),ngay=d0.getDate()+'/'+(d0.getMonth()+1)+'/'+d0.getFullYear();
  const dau=String('trolygiaovienonline.vn'+(ai?' · '+ai:'')+' · '+ngay).replace(/[&<>]/g,'');
  const fr=document.createElement('iframe');fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(fr);
  const d=fr.contentDocument;d.open();d.write(`<!doctype html><html><head><meta charset="utf-8"><title>Luyện viết chữ</title><link rel="stylesheet" href="${GF}"><style>${FF()}@page{size:A4;margin:0}html,body{margin:0;padding:0}.pg{position:relative;width:210mm;height:297mm;page-break-after:always;break-after:page;overflow:hidden}.pg:last-child{page-break-after:auto;break-after:auto}svg{display:block;width:210mm;height:297mm}.wm{position:absolute;left:0;right:0;bottom:3mm;text-align:center;font:8pt Arial,sans-serif;color:#9aa5b1}</style></head><body>${r.trang.map(s=>'<div class="pg">'+s+'<div class="wm">'+dau+'</div></div>').join('')}</body></html>`);d.close();
  const xong=()=>{try{fr.contentWindow.focus();fr.contentWindow.print()}catch(e){}setTimeout(()=>fr.remove(),60000)};
  try{await fr.contentDocument.fonts.load(FONT[f].w+' 40px "'+FONT[f].css+'"','aăâđ');await fr.contentDocument.fonts.ready}catch(e){}setTimeout(xong,300)}
 function dungTab(){if($('#t-lv'))return;const nb=$('#nav button[data-t="de"]')||$('#nav button[data-t="pbt"]');if(!nb)return;
  const st=document.createElement('style');st.textContent=`#t-lv .lv-sel{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px 12px;align-items:end}
#t-lv textarea{width:100%;min-height:70px}#t-lv .lv-pg{background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.12);margin:14px auto;max-width:210mm;border-radius:4px;overflow:hidden}
#t-lv .lv-pg svg{display:block;width:100%;height:auto}#t-lv #lv-out{background:#eef2f7;padding:6px;border-radius:10px;margin-top:10px}`;document.head.appendChild(st);
  const b=document.createElement('button');b.dataset.t='lv';b.textContent='✍️ Luyện viết chữ (ô li)';nb.parentNode.insertBefore(b,nb.nextSibling);
  const sec=document.createElement('section');sec.id='t-lv';sec.className='hide';
  const bl=baiLop1();
  sec.innerHTML=`<div class="card"><h2>✍️ Luyện viết chữ – vở ô li (in cho con luyện viết)</h2>
  <p class="note">Tạo phiếu luyện viết có <b>dòng kẻ ô li như vở 4 ô li</b> (khổ A4): mỗi nội dung có <b>1 dòng chữ mẫu</b>, các <b>dòng chữ mờ để tô</b> và <b>dòng trống để tự viết</b>. Cỡ chữ theo mẫu chữ viết trong trường tiểu học (cỡ vừa: chữ thường cao 2 ô li, chữ cao 5 ô li). Kiểu chữ mặc định là <b>chữ mẫu tiểu học HP001 (4 hàng)</b> – chữ viết thường đứng, nét đều; thầy cô, bố mẹ hướng dẫn con viết đúng điểm đặt bút, chiều cao và nét nối.</p>
  <div class="lv-sel">
   <label>Nội dung<select id="lv-loai"><option value="net">Các nét cơ bản (lớp 1)</option><option value="chu">Bảng chữ cái thường</option><option value="bai">Âm, vần theo bài – Tiếng Việt 1</option><option value="hoa">Chữ hoa (lớp 1–3)</option><option value="so">Chữ số 0–9</option><option value="tu">Từ, câu tự nhập</option><option value="trong">Trang kẻ trống (không chữ mẫu)</option></select></label>
   <label>Dạng kẻ<select id="lv-ke">${Object.keys(KE).map(k=>`<option value="${k}">${KE[k].ten}</option>`).join('')}</select></label>
   <label id="lv-stw" style="display:none">Số trang<select id="lv-sotrang"><option>1</option><option>2</option><option>3</option><option>5</option><option>10</option></select></label>
   <label id="lv-baiw" style="display:none">Bài (Tiếng Việt 1)<select id="lv-bai">${bl.map((b,i)=>`<option value="${i}">${E(b[0])}</option>`).join('')}</select></label>
   <label>Kiểu chữ<select id="lv-font">${Object.keys(FONT).map(k=>`<option value="${k}">${FONT[k].ten}</option>`).join('')}</select></label>
   <label>Cỡ chữ<select id="lv-co"><option value="vua">Cỡ vừa (lớp 1–2)</option><option value="nho">Cỡ nhỏ (lớp 2–5)</option></select></label>
   <label>Số dòng tô chữ mờ<select id="lv-to"><option>0</option><option>1</option><option selected>2</option><option>3</option></select></label>
   <label>Số dòng tự viết<select id="lv-tr"><option>0</option><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label>
   <label>Họ tên học sinh (không bắt buộc)<input id="lv-ten" maxlength="40" placeholder="Để trống để con tự ghi"></label>
   <label>Lớp<input id="lv-lop" maxlength="10" placeholder="VD: 1A"></label>
  </div>
  <label id="lv-tuw" style="display:none;margin-top:8px">Từ, câu cần luyện (mỗi dòng một nội dung)<textarea id="lv-tu" placeholder="VD:\nbà ba\nchú bé\nBé chơi đồ chơi."></textarea></label>
  <div class="btns" style="margin-top:10px"><button class="btn" id="lv-ve" type="button">👁️ Xem phiếu</button><button class="btn sec" id="lv-in" type="button">🖨️ In / Lưu PDF</button><span class="note" id="lv-st"></span></div>
  <div id="lv-out"></div></div>`;
  const ref=$('#t-de')||$('#t-pbt');(ref&&ref.parentNode?ref.parentNode:document.querySelector('main')).insertBefore(sec,ref?ref.nextSibling:null);
  b.onclick=()=>{document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x===b));
   try{$('#nav').classList.remove('mo');$('#nav-mat').classList.remove('mo');const tn=$('#nav-ten');if(tn)tn.textContent=b.textContent.trim()}catch(e){}
   document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('hide',s.id!=='t-lv'));try{store.set('tab','lv')}catch(e){}try{scrollTo(0,0)}catch(e){}if(!$('#lv-out').innerHTML)ve()};
  const doi=()=>{const l=$('#lv-loai').value;$('#lv-baiw').style.display=l==='bai'?'':'none';$('#lv-stw').style.display=l==='trong'?'':'none';$('#lv-tuw').style.display=l==='tu'?'block':'none';
   if(l==='net'||l==='bai'||l==='chu')$('#lv-co').value='vua';};
  $('#lv-loai').onchange=()=>{doi();ve()};['#lv-bai','#lv-font','#lv-co','#lv-to','#lv-tr','#lv-ke','#lv-sotrang'].forEach(s=>$(s).onchange=ve);
  $('#lv-ve').onclick=ve;$('#lv-in').onclick=inAn;
  try{window.navXep&&setTimeout(()=>navXep(),0)}catch(_){}
  try{if(/[?#&]t=lv(&|$)/.test(location.search+'&'+location.hash))setTimeout(()=>b.click(),300)}catch(e){}}
 window.tlgvLuyenViet={ve,dung,NET};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(dungTab,0));else setTimeout(dungTab,0);
})();
