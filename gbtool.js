/* v15.9.309 – THANH CÔNG CỤ SOẠN THẢO cho "Bản sửa" trong Giỏ bài (kiểu Word/Excel + hình 2D, 3D, mô phỏng)
   - Trang chủ: phông, cỡ chữ, đậm/nghiêng/gạch, chỉ số trên/dưới, màu chữ, tô nền, căn lề, danh sách, thụt lề, giãn dòng, tìm & thay
   - Chèn: kí hiệu toán, phân số, dòng kẻ chấm, giấy ô li (4/5 ô li), ô vuông, khung, đường kẻ, ngắt trang
   - Bảng (kiểu Excel): chèn bảng, thêm/xoá hàng cột, gộp ô, tô màu ô, công thức =SUM(B2:B5), =B2*C2… và "Tính lại"
   - Hình 2D: thư viện hình minh hoạ theo mã (đồng hồ, phân số, hình học, biểu đồ, tia số, toạ độ…) + bảng vẽ tự do
   - Hình 3D: hộp chữ nhật, lập phương, lăng trụ tam giác, chóp, trụ, nón, cầu – nhập kích thước, nhãn đỉnh, nét khuất đứt
   - Mô phỏng: chèn nút mở mô phỏng đúng môn/lớp (chỉ mở trong ứng dụng, không xuất file mô phỏng)
   Mọi hình chèn vào đều SỬA LẠI ĐƯỢC: bấm đúp vào hình. Hình là SVG tự vẽ – in và xuất Word được. */
(function(){'use strict';
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=(s,r)=>(r||document).querySelector(s);
let R=null;
const ND=()=>document.querySelector('#gio-modal.gio-full .nd[contenteditable="true"]');
document.addEventListener('selectionchange',()=>{const n=ND(),s=getSelection();if(n&&s&&s.rangeCount&&n.contains(s.anchorNode))R=s.getRangeAt(0).cloneRange()});
function phucHoi(){const n=ND();if(!n)return null;n.focus();if(R&&n.contains(R.startContainer)){const s=getSelection();s.removeAllRanges();s.addRange(R)}return n}
const doi=()=>{const m=$('#gio-modal');if(m)m._doi=1};
function lenh(c,v){if(!phucHoi())return;try{document.execCommand('styleWithCSS',false,true)}catch(e){}document.execCommand(c,false,v==null?null:v);doi()}
function chenNode(el){const n=phucHoi();if(!n)return;const s=getSelection();if(s.rangeCount&&n.contains(s.anchorNode)){const r=s.getRangeAt(0);r.deleteContents();r.insertNode(el);const sp=document.createTextNode('\u00a0');el.after(sp);r.setStartAfter(sp);r.collapse(true);s.removeAllRanges();s.addRange(r)}else n.appendChild(el);doi()}
function chenHTML(h){const t=document.createElement('div');t.innerHTML=h;const f=document.createDocumentFragment();let cuoi=null;while(t.firstChild){cuoi=t.firstChild;f.appendChild(cuoi)}
 const n=phucHoi();if(!n)return;const s=getSelection();if(s.rangeCount&&n.contains(s.anchorNode)){const r=s.getRangeAt(0);r.deleteContents();r.insertNode(f);if(cuoi){r.setStartAfter(cuoi);r.collapse(true);s.removeAllRanges();s.addRange(r)}}else n.appendChild(f);doi()}
/* bọc vùng chọn bằng thẻ có kiểu riêng (cỡ chữ pt, giãn dòng…) */
function bocKieu(st){const n=phucHoi();if(!n)return;const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0);if(r.collapsed)return;
 try{document.execCommand('styleWithCSS',false,true)}catch(e){}document.execCommand('fontSize',false,'7');
 n.querySelectorAll('span[style*="xxx-large"]').forEach(x=>{x.style.fontSize='';Object.assign(x.style,st)});n.querySelectorAll('font[size="7"]').forEach(x=>{const sp=document.createElement('span');Object.assign(sp.style,st);sp.innerHTML=x.innerHTML;x.replaceWith(sp)});doi()}
function khoiChon(){const n=ND();if(!n||!R)return [];const B='P,DIV,LI,TD,TH,H1,H2,H3,H4,BLOCKQUOTE';const out=[];
 n.querySelectorAll(B.toLowerCase()).forEach(el=>{if(el.querySelector(B.toLowerCase().split(',').join(',')))return;try{if(R.intersectsNode(el))out.push(el)}catch(e){}});
 if(!out.length){let e=R.startContainer;e=e.nodeType===1?e:e.parentElement;const b=e&&e.closest(B.toLowerCase());if(b&&n.contains(b))out.push(b)}return out}
/* ---------------- hộp thoại ---------------- */
function hop(tieuDe,html,onOK,rong){const cu=$('#gb-hop');if(cu)cu.remove();const d=document.createElement('div');d.id='gb-hop';
 d.innerHTML=`<div class="gbh" style="width:min(${rong||560}px,96vw)"><div class="gbh-t"><b>${tieuDe}</b><button type="button" data-x>✕</button></div><div class="gbh-n">${html}</div>${onOK?'<div class="gbh-c"><button type="button" class="btn sec" data-x>Huỷ</button><button type="button" class="btn" data-ok>Chèn</button></div>':''}</div>`;
 document.body.appendChild(d);d.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>d.remove());const ok=d.querySelector('[data-ok]');if(ok)ok.onclick=()=>{if(onOK(d)!==false)d.remove()};return d}
const so=(v,d)=>{const x=parseFloat(String(v).replace(',','.'));return isFinite(x)?x:d};
/* ================= KÍ HIỆU & CHÈN ================= */
const KH=['×','÷','·','±','−','=','≠','≈','<','>','≤','≥','∞','√','∛','π','°','′','″','²','³','½','⅓','¼','¾','%','‰','∠','⊥','∥','△','□','○','◇','→','←','↔','⇒','⇔','∈','∉','⊂','∪','∩','∅','ℕ','ℤ','ℚ','ℝ','α','β','γ','Δ','Ω','µ','λ','≡','…','•','✓','✗','☐','★','♪'];
function hopKiHieu(){const d=hop('Ω Chèn kí hiệu',`<div class="gb-kh">${KH.map(k=>`<button type="button" data-k="${E(k)}">${E(k)}</button>`).join('')}</div>`);d.querySelectorAll('[data-k]').forEach(b=>b.onmousedown=e=>{e.preventDefault();chenHTML(E(b.dataset.k))})}
function hopPhanSo(){hop('½ Chèn phân số',`<label>Tử số <input id="gb-tu" value="1"></label><label>Mẫu số <input id="gb-mau" value="2"></label><label>Phần nguyên (hỗn số, có thể để trống) <input id="gb-ng" value=""></label>`,d=>{const t=E($('#gb-tu',d).value),m=E($('#gb-mau',d).value),g=E($('#gb-ng',d).value.trim());
 chenHTML(`${g?g:''}<span class="gb-ps" contenteditable="false" style="display:inline-block;vertical-align:middle;text-align:center;line-height:1.1;margin:0 2px"><span style="display:block;border-bottom:1px solid currentColor;padding:0 3px">${t}</span><span style="display:block;padding:0 3px">${m}</span></span>&nbsp;`)})}
function hopDongKe(){hop('┈ Chèn dòng kẻ chấm',`<label>Số dòng <input id="gb-sd" type="number" value="3" min="1" max="40"></label>`,d=>{const n=Math.max(1,Math.min(40,+$('#gb-sd',d).value||3));chenHTML('<p style="margin:0;line-height:26pt">'+Array(n).fill('…………………………………………………………………………………………………').join('<br>')+'</p><p></p>')})}
function hopOLi(){hop('▦ Chèn giấy ô li',`<label>Loại vở <select id="gb-ol"><option value="4">Vở 4 ô li</option><option value="5">Vở 5 ô li</option></select></label><label>Số dòng <input id="gb-on" type="number" value="6" min="1" max="30"></label><p class="note">Khổ chuẩn: mỗi dòng cao 1 cm, ô vuông lớn 1 cm × 1 cm, nét đậm đầu dòng, các ô li kẻ chấm.</p>`,d=>{const o=$('#gb-ol',d).value,n=Math.max(1,Math.min(30,+$('#gb-on',d).value||6));
 if(typeof window.oLi==='function'){const s=document.getElementById('d-oli');const cu=s?s.value:null;if(s)s.value=o;const h=window.oLi(n,o==='5'?1:4);if(s)s.value=cu;chenHTML(h+'<p></p>')}})}
/* ================= BẢNG KIỂU EXCEL ================= */
const KIEU_O='border:1px solid #000;padding:4px 6px;min-width:40px;vertical-align:top';
function oHienTai(){if(!R)return null;let e=R.startContainer;e=e.nodeType===1?e:e.parentElement;const c=e&&e.closest('td,th');return c&&ND()&&ND().contains(c)?c:null}
function hopBang(){hop('▦ Chèn bảng',`<label>Số hàng <input id="gb-h" type="number" value="3" min="1" max="60"></label><label>Số cột <input id="gb-c" type="number" value="3" min="1" max="20"></label><label class="chk" style="flex-direction:row;gap:6px"><input type="checkbox" id="gb-td" checked style="width:auto"> Hàng đầu là tiêu đề (in đậm, tô nền)</label>`,d=>{const h=Math.max(1,+$('#gb-h',d).value||3),c=Math.max(1,+$('#gb-c',d).value||3),td=$('#gb-td',d).checked;
 let s='<table class="gb-bang" style="border-collapse:collapse;width:100%;margin:6px 0">';for(let i=0;i<h;i++){s+='<tr>'+Array.from({length:c},()=>i===0&&td?`<th style="${KIEU_O};background:#eef5f3;text-align:center">&nbsp;</th>`:`<td style="${KIEU_O}">&nbsp;</td>`).join('')+'</tr>'}chenHTML(s+'</table><p></p>')})}
function bangOp(op){const c=oHienTai();if(!c){alert('Hãy bấm chọn một ô trong bảng trước.');return}const tr=c.parentElement,tb=c.closest('table'),ci=[...tr.children].indexOf(c);
 const oMoi=m=>{const x=document.createElement(m&&m.tagName==='TH'?'th':'td');x.setAttribute('style',(m&&m.getAttribute('style'))||KIEU_O);x.innerHTML='&nbsp;';return x};
 if(op==='hTren'||op==='hDuoi'){const n=document.createElement('tr');[...tr.children].forEach(x=>{const y=oMoi(null);if(x.colSpan>1)y.colSpan=x.colSpan;n.appendChild(y)});op==='hTren'?tr.before(n):tr.after(n)}
 else if(op==='cTrai'||op==='cPhai'){[...tb.rows].forEach(r=>{const x=r.children[Math.min(ci,r.children.length-1)];const y=oMoi(x);if(!x)r.appendChild(y);else op==='cTrai'?x.before(y):x.after(y)})}
 else if(op==='xH'){if(tb.rows.length<=1)tb.remove();else tr.remove()}
 else if(op==='xC'){[...tb.rows].forEach(r=>{const x=r.children[ci];if(x)x.remove()});if(!tb.rows[0]||!tb.rows[0].children.length)tb.remove()}
 else if(op==='gop'){const n=c.nextElementSibling;if(!n)return;c.colSpan=(c.colSpan||1)+(n.colSpan||1);c.innerHTML+=(n.textContent.trim()?' '+n.innerHTML:'');n.remove()}
 else if(op==='tach'){if((c.colSpan||1)>1){const k=c.colSpan;c.colSpan=1;for(let i=1;i<k;i++)c.after(oMoi(c))}}
 else if(op==='xB'){if(confirm('Xoá cả bảng này?'))tb.remove()}
 else if(op==='vien'){const co=tb.dataset.khongvien!=='1';tb.dataset.khongvien=co?'1':'0';tb.querySelectorAll('td,th').forEach(x=>x.style.border=co?'1px dashed #ccc':'1px solid #000')}
 else if(op==='giua'){c.style.textAlign=c.style.textAlign==='center'?'':'center';c.style.verticalAlign='middle'}
 doi()}
/* công thức ô: A1, B2… (cột chữ cái, hàng số trong bảng hiện tại); SUM/AVERAGE/MIN/MAX/COUNT(A1:B3) */
const soO=t=>{t=String(t||'').replace(/\s|\u00a0/g,'');if(!t)return 0;if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t))t=t.replace(/\./g,'').replace(',','.');else t=t.replace(',','.');const x=parseFloat(t);return isFinite(x)?x:0};
const hienSo=x=>{if(!isFinite(x))return '#LỖI';const r=Math.round(x*1e6)/1e6;return r.toLocaleString('vi-VN',{maximumFractionDigits:6})};
function luoi(tb){const G=[];[...tb.rows].forEach((r,i)=>{G[i]=G[i]||[];let j=0;[...r.cells].forEach(c=>{while(G[i][j])j++;for(let a=0;a<(c.rowSpan||1);a++)for(let b=0;b<(c.colSpan||1);b++){G[i+a]=G[i+a]||[];G[i+a][j+b]=c}j+=(c.colSpan||1)})});return G}
function tinhBang(tb){const G=luoi(tb),dang=new Set();
 const giaTri=(ref)=>{const m=ref.match(/^([A-Z]+)(\d+)$/);if(!m)return 0;let col=0;for(const ch of m[1])col=col*26+(ch.charCodeAt(0)-64);const c=(G[+m[2]-1]||[])[col-1];if(!c)return 0;if(c.dataset.ct)return tinhO(c);return soO(c.textContent)};
 const tinhO=c=>{if(dang.has(c))return NaN;dang.add(c);let f=String(c.dataset.ct||'').trim().replace(/^=/,'').toUpperCase();
  f=f.replace(/(SUM|AVERAGE|MIN|MAX|COUNT)\(([A-Z]+\d+):([A-Z]+\d+)\)/g,(_,fn,a,b)=>{const p=x=>{const m=x.match(/^([A-Z]+)(\d+)$/);let col=0;for(const ch of m[1])col=col*26+(ch.charCodeAt(0)-64);return [col,+m[2]]};const [c1,r1]=p(a),[c2,r2]=p(b);const v=[];for(let r=Math.min(r1,r2);r<=Math.max(r1,r2);r++)for(let k=Math.min(c1,c2);k<=Math.max(c1,c2);k++)v.push(giaTri(String.fromCharCode(64+k)+r));
   const s=v.reduce((x,y)=>x+y,0);return '('+(fn==='SUM'?s:fn==='AVERAGE'?(v.length?s/v.length:0):fn==='MIN'?Math.min(...v):fn==='MAX'?Math.max(...v):v.length)+')'});
  f=f.replace(/\b([A-Z]+\d+)\b/g,(_,r)=>'('+giaTri(r)+')').replace(/×/g,'*').replace(/[÷:]/g,'/').replace(/,/g,'.');
  let v=NaN;if(/^[\d+\-*/().\s eE]+$/.test(f)){try{v=Function('"use strict";return ('+f+')')()}catch(e){}}dang.delete(c);return v};
 tb.querySelectorAll('[data-ct]').forEach(c=>{c.textContent=hienSo(tinhO(c));c.title='Công thức: '+c.dataset.ct});doi()}
function hopCongThuc(){const c=oHienTai();if(!c){alert('Hãy bấm chọn ô cần đặt công thức.');return}
 hop('fx Công thức cho ô',`<p class="note">Cột đặt tên A, B, C…; hàng 1, 2, 3… (tính cả hàng tiêu đề). Ví dụ: <b>=SUM(B2:B5)</b>, <b>=AVERAGE(C2:C6)</b>, <b>=B2*C2</b>, <b>=MAX(B2:D2)</b>, <b>=(B2+C2)/2</b>. Để trống để bỏ công thức.</p><label>Công thức <input id="gb-ct" value="${E(c.dataset.ct||'=')}"></label>`,d=>{const v=$('#gb-ct',d).value.trim();if(!v||v==='='){delete c.dataset.ct;c.title=''}else c.dataset.ct=v.startsWith('=')?v:'='+v;tinhBang(c.closest('table'))})}
function tinhTatCa(){const n=ND();if(!n)return;n.querySelectorAll('table').forEach(t=>{if(t.querySelector('[data-ct]'))tinhBang(t)})}
function toMauO(v){const c=oHienTai();if(!c){alert('Hãy bấm chọn ô trong bảng.');return}c.style.background=v;doi()}
/* ================= HÌNH 2D THEO MÃ (thư viện hinhanh.js) ================= */
const MAU2D=[['Đồng hồ 3 giờ 30','dongho:3:30'],['Phân số 3/4 (hình tròn)','phanso:3:4'],['Phân số 2/5 (thanh)','phanso:2:5:thanh'],['Đếm 7 quả táo','dem:tao:7'],['Tờ tiền','tien:10000,5000'],['Góc 60°','goc:60'],['Hình chữ nhật 6 × 4 cm','hcn:6:4:cm'],['Hình vuông cạnh 5 cm','vuong:5:cm'],['Tam giác đáy 6, cao 4','tamgiac:6:4:cm'],['Hình thang','thang:8:5:4:cm'],['Hình tròn đường kính 6','tron:6:cm'],['Hình bình hành','hbh:6:4:cm'],['Hình thoi','thoi:5:cm'],['Tam giác ABC có nhãn cạnh','tgl:A:B:C:AB=5 cm:BC=6 cm:CA=4 cm'],['Tứ giác ABCD (hình thang)','tugiac:thang:A:B:C:D'],['Biểu đồ cột','bieudo:cot:Thứ hai=12,Thứ ba=15,Thứ tư=9'],['Biểu đồ tranh','bieudo:tranh:Lan=4,Mai=6,Hoa=3'],['Bảng số liệu','bang:Tên;Số|Lan;5|Hùng;7'],['Tia số 0 – 10','truc:0:10:3,7'],['Thước và đoạn 7 cm','thuoc:7'],['Hệ trục toạ độ','toado:A(1,2),B(3,-1)'],['Đồ thị y = 2x + 1','dothi:2:1'],['Hai đường song song','songsong'],['Hai đường vuông góc','vuonggoc'],['Phương hướng','phuonghuong'],['Nhiệt kế 25°','nhietke:25'],['Sơ đồ các bước','chuoi:Đọc đề>Tóm tắt>?>Trả lời'],['Sơ đồ khối thuật toán','sodokhoi:B:Bắt đầu|N:Nhập a, b|X:Tính a + b|D:Kết thúc']];
function veMa(ma){try{const h=window.anhTheoMa&&window.anhTheoMa('@img:'+ma);return h||''}catch(e){return ''}}
function boc2D(ma){const h=veMa(ma);if(!h)return null;const s=document.createElement('span');s.className='gb-hinh';s.contentEditable='false';s.dataset.ma=ma;s.setAttribute('style','display:inline-block;max-width:100%;vertical-align:middle;margin:4px');s.title='Bấm đúp để sửa hình';s.innerHTML=h;return s}
function hop2D(el){const ds=(window.DS_HINH||[]).slice().sort();const vat=(window.DS_VAT||[]).slice().sort();
 const d=hop('🖼 Hình minh hoạ 2D',`<div class="gb-2d"><div class="gb-2dl"><b>Mẫu nhanh</b>${MAU2D.map(m=>`<button type="button" data-ma="${E(m[1])}">${E(m[0])}</button>`).join('')}</div>
  <div class="gb-2dr"><label>Mã hình (sửa số liệu, nhãn trực tiếp) <input id="gb-ma" value="${E(el?el.dataset.ma:MAU2D[0][1])}"></label>
  <label>Tất cả loại hình <select id="gb-loai"><option value="">— chọn —</option>${ds.map(k=>`<option>${E(k)}</option>`).join('')}</select></label>
  <label>Vật để đếm <select id="gb-vat"><option value="">— chọn —</option>${vat.map(k=>`<option>${E(k)}</option>`).join('')}</select></label>
  <div id="gb-xem" class="gb-xem"></div></div></div>`,dd=>{const ma=$('#gb-ma',dd).value.trim();const s=boc2D(ma);if(!s){alert('Mã hình chưa đúng – xem mẫu bên trái.');return false}if(el){el.replaceWith(s);doi()}else chenNode(s)},860);
 const xem=()=>{const h=veMa($('#gb-ma',d).value.trim());$('#gb-xem',d).innerHTML=h||'<p class="note">Chưa vẽ được – kiểm tra lại mã.</p>'};
 d.querySelectorAll('[data-ma]').forEach(b=>b.onclick=()=>{$('#gb-ma',d).value=b.dataset.ma;xem()});$('#gb-ma',d).oninput=xem;
 $('#gb-loai',d).onchange=e=>{if(e.target.value){$('#gb-ma',d).value=e.target.value;xem()}};$('#gb-vat',d).onchange=e=>{if(e.target.value){$('#gb-ma',d).value='dem:'+e.target.value+':5';xem()}};xem()}
/* ================= HÌNH 3D (phép chiếu song song kiểu SGK, nét khuất đứt) ================= */
const K3={hop:['Hình hộp chữ nhật',['Dài',6],['Rộng',3],['Cao',4]],lp:['Hình lập phương',['Cạnh',4]],lt:['Lăng trụ đứng tam giác',['Cạnh đáy',5],['Chiều cao đáy',3],['Cao lăng trụ',5]],chop:['Hình chóp tứ giác đều',['Cạnh đáy',5],['Chiều cao',5]],chop3:['Hình chóp tam giác đều',['Cạnh đáy',5],['Chiều cao',5]],tru:['Hình trụ',['Bán kính đáy',2.5],['Chiều cao',5]],non:['Hình nón',['Bán kính đáy',2.5],['Chiều cao',5]],cau:['Hình cầu',['Bán kính',3]],cut:['Hình nón cụt',['Bán kính đáy lớn',3],['Bán kính đáy nhỏ',1.5],['Chiều cao',4]]};
function ve3D(o){const k=o.k,p=o.p||[],dv=o.dv||'',nhan=o.nhan,ten=String(o.ten||'').split(/[,\s]+/).filter(Boolean),kt=o.kt;
 const W=320,H=260,S=24,goc=Math.PI/4,lui=0.5;const pr=(x,y,z)=>[x*S+y*S*lui*Math.cos(goc),-(z*S)-y*S*lui*Math.sin(goc)];
 let L=[],T=[],Pt=[];const ln=(a,b,an)=>L.push([pr(...a),pr(...b),an]);const tx=(pt,t,dx,dy)=>T.push([pr(...pt),t,dx||0,dy||0]);const dinh=(pt,t,dx,dy)=>{if(t)Pt.push([pr(...pt),t,dx,dy])};
 const sv=(x)=>x+(dv?' '+dv:'');let el=[];
 if(k==='hop'||k==='lp'){const a=so(p[0],4),b=k==='lp'?a:so(p[1],3),c=k==='lp'?a:so(p[2],4);
  const A=[0,0,0],B=[a,0,0],C=[a,b,0],D=[0,b,0],A1=[0,0,c],B1=[a,0,c],C1=[a,b,c],D1=[0,b,c];
  [[A,B],[B,C],[A,A1],[B,B1],[C,C1],[A1,B1],[B1,C1],[C1,D1],[D1,A1]].forEach(e=>ln(e[0],e[1]));[[A,D],[D,C],[D,D1]].forEach(e=>ln(e[0],e[1],1));
  if(kt){tx([a/2,0,0],sv(p[0]),0,16);if(k==='hop'){tx([a,b/2,0],sv(p[1]),14,10);tx([0,0,c/2],sv(p[2]),-26,4)}}
  const N=ten.length>=8?ten:['A','B','C','D','A′','B′','C′','D′'];if(nhan){[[A,-12,14],[B,6,14],[C,8,6],[D,-14,-2],[A1,-14,-2],[B1,-16,-6],[C1,6,-6],[D1,-12,-6]].forEach((q,i)=>dinh(q[0],N[i],q[1],q[2]))}}
 else if(k==='lt'){const a=so(p[0],5),h=so(p[1],3),c=so(p[2],5);const A=[0,0,0],B=[a,0,0],C=[a/2,h/ (lui*2.2)*0+2.4,0];C[1]=Math.max(1.5,h*0.9);const A1=[0,0,c],B1=[a,0,c],C1=[C[0],C[1],c];
  [[A,B],[B,C],[A,A1],[B,B1],[A1,B1],[B1,C1],[C1,A1],[C,C1]].forEach(e=>ln(e[0],e[1]));ln(A,C,1);
  if(kt){tx([a/2,0,0],sv(p[0]),0,16);tx([a,0,c/2],sv(p[2]),12,4)}const N=ten.length>=6?ten:['A','B','C','A′','B′','C′'];if(nhan)[[A,-12,14],[B,6,14],[C,6,4],[A1,-14,-2],[B1,6,-4],[C1,4,-8]].forEach((q,i)=>dinh(q[0],N[i],q[1],q[2]))}
 else if(k==='chop'||k==='chop3'){const a=so(p[0],5),h=so(p[1],5);let day;if(k==='chop')day=[[0,0,0],[a,0,0],[a,a,0],[0,a,0]];else day=[[0,0,0],[a,0,0],[a/2,a*0.87,0]];
  const cx=day.reduce((s,v)=>s+v[0],0)/day.length,cy=day.reduce((s,v)=>s+v[1],0)/day.length,Sd=[cx,cy,h];
  if(k==='chop'){ln(day[0],day[1]);ln(day[1],day[2]);ln(day[2],day[3],1);ln(day[3],day[0],1);[0,1,2].forEach(i=>ln(Sd,day[i]));ln(Sd,day[3],1)}else{ln(day[0],day[1]);ln(day[1],day[2]);ln(day[2],day[0],1);ln(Sd,day[0]);ln(Sd,day[1]);ln(Sd,day[2])}
  if(o.duongcao){ln(Sd,[cx,cy,0],1);dinh([cx,cy,0],'O',4,12)}if(kt){tx([a/2,0,0],sv(p[0]),0,16)}const N=ten.length?ten:(k==='chop'?['S','A','B','C','D']:['S','A','B','C']);if(nhan){dinh(Sd,N[0],-4,-8);day.forEach((v,i)=>dinh(v,N[i+1],[-12,6,8,-16][i]||6,[14,14,6,-7][i]||6))}}
 else if(k==='tru'||k==='non'||k==='cut'){const r=so(p[0],2.5),h=k==='cut'?so(p[2],4):so(p[1],5),r2=k==='cut'?so(p[1],1.5):0;const cx=r*S+10,rx=r*S,ry=r*S*0.32,y0=0;
  const toSv=(x,y)=>[x,y];el.push({e:`<path d="M${-rx},0 A${rx},${ry} 0 0 0 ${rx},0" fill="none" stroke="#000" stroke-width="1.6"/>`},{e:`<path d="M${-rx},0 A${rx},${ry} 0 0 1 ${rx},0" fill="none" stroke="#000" stroke-width="1.3" stroke-dasharray="5 4"/>`});
  const hy=-h*S;if(k==='tru'){el.push({e:`<ellipse cx="0" cy="${hy}" rx="${rx}" ry="${ry}" fill="none" stroke="#000" stroke-width="1.6"/>`},{e:`<line x1="${-rx}" y1="0" x2="${-rx}" y2="${hy}" stroke="#000" stroke-width="1.6"/><line x1="${rx}" y1="0" x2="${rx}" y2="${hy}" stroke="#000" stroke-width="1.6"/>`})}
  else if(k==='non'){el.push({e:`<line x1="${-rx}" y1="0" x2="0" y2="${hy}" stroke="#000" stroke-width="1.6"/><line x1="${rx}" y1="0" x2="0" y2="${hy}" stroke="#000" stroke-width="1.6"/>`})}
  else{const rx2=r2*S,ry2=rx2*0.32;el.push({e:`<ellipse cx="0" cy="${hy}" rx="${rx2}" ry="${ry2}" fill="none" stroke="#000" stroke-width="1.6"/><line x1="${-rx}" y1="0" x2="${-rx2}" y2="${hy}" stroke="#000" stroke-width="1.6"/><line x1="${rx}" y1="0" x2="${rx2}" y2="${hy}" stroke="#000" stroke-width="1.6"/>`})}
  el.push({e:`<line x1="0" y1="0" x2="${rx}" y2="0" stroke="#000" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="0" y1="0" x2="0" y2="${hy}" stroke="#000" stroke-width="1.2" stroke-dasharray="5 4"/><circle cx="0" cy="0" r="2" fill="#000"/>`});
  if(kt){el.push({e:`<text x="${rx/2}" y="16" font-size="13" text-anchor="middle">${E(sv(p[0]))}</text><text x="6" y="${hy/2}" font-size="13">${E(sv(k==='cut'?p[2]:p[1]))}</text>`})}
  if(nhan)el.push({e:`<text x="-14" y="14" font-size="14" font-style="italic">${E(ten[0]||'O')}</text>${k==='non'?`<text x="4" y="${hy-6}" font-size="14" font-style="italic">${E(ten[1]||'S')}</text>`:`<text x="6" y="${hy-4}" font-size="14" font-style="italic">${E(ten[1]||'O′')}</text>`}`});
  const w=2*rx+60,hh=-hy+ry+40;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-rx-30} ${hy-ry-20} ${w} ${hh}" width="${Math.min(360,w*1.1)}" style="max-width:100%" font-family="Times New Roman">${el.map(z=>z.e).join('')}</svg>`}
 else if(k==='cau'){const r=so(p[0],3)*S;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-r-30} ${-r-20} ${2*r+60} ${2*r+40}" width="${Math.min(320,2*r+70)}" font-family="Times New Roman"><circle cx="0" cy="0" r="${r}" fill="none" stroke="#000" stroke-width="1.6"/><path d="M${-r},0 A${r},${r*0.3} 0 0 0 ${r},0" fill="none" stroke="#000" stroke-width="1.4"/><path d="M${-r},0 A${r},${r*0.3} 0 0 1 ${r},0" fill="none" stroke="#000" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="0" y1="0" x2="${r}" y2="0" stroke="#000" stroke-width="1.2"/><circle r="2" fill="#000"/>${nhan?`<text x="-14" y="-6" font-size="14" font-style="italic">${E(ten[0]||'O')}</text>`:''}${kt?`<text x="${r/2}" y="-6" font-size="13" text-anchor="middle">${E(sv(p[0]))}</text>`:''}</svg>`}
 const xs=[],ys=[];L.forEach(l=>{xs.push(l[0][0],l[1][0]);ys.push(l[0][1],l[1][1])});const x0=Math.min(...xs)-30,y0=Math.min(...ys)-24,w=Math.max(...xs)-x0+30,h=Math.max(...ys)-y0+28;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" width="${Math.min(380,w*1.15)}" style="max-width:100%" font-family="Times New Roman">${L.map(l=>`<line x1="${l[0][0].toFixed(1)}" y1="${l[0][1].toFixed(1)}" x2="${l[1][0].toFixed(1)}" y2="${l[1][1].toFixed(1)}" stroke="#000" stroke-width="${l[2]?1.2:1.6}"${l[2]?' stroke-dasharray="5 4"':''}/>`).join('')}${T.map(t=>`<text x="${(t[0][0]+t[2]).toFixed(1)}" y="${(t[0][1]+t[3]).toFixed(1)}" font-size="13" text-anchor="middle">${E(t[1])}</text>`).join('')}${Pt.map(t=>`<text x="${(t[0][0]+t[2]).toFixed(1)}" y="${(t[0][1]+t[3]).toFixed(1)}" font-size="14" font-style="italic">${E(t[1])}</text>`).join('')}</svg>`}
function boc3D(o){const s=document.createElement('span');s.className='gb-3d';s.contentEditable='false';s.dataset.k3=JSON.stringify(o);s.title='Bấm đúp để sửa hình';s.setAttribute('style','display:inline-block;max-width:100%;vertical-align:middle;margin:4px');s.innerHTML=ve3D(o);return s}
function hop3D(el){let o=el?JSON.parse(el.dataset.k3||'{}'):{k:'hop',p:[6,3,4],dv:'cm',nhan:true,kt:true,ten:''};
 const d=hop('🧊 Hình khối 3D',`<div class="gb-2d"><div class="gb-2dl"><b>Loại hình</b>${Object.keys(K3).map(k=>`<button type="button" data-k="${k}">${K3[k][0]}</button>`).join('')}</div><div class="gb-2dr"><div id="gb-ts"></div>
  <label>Đơn vị <input id="gb-dv" value="${E(o.dv||'')}" placeholder="cm, dm, m…"></label><label class="chk" style="flex-direction:row;gap:6px"><input type="checkbox" id="gb-kt" ${o.kt?'checked':''} style="width:auto"> Ghi kích thước</label>
  <label class="chk" style="flex-direction:row;gap:6px"><input type="checkbox" id="gb-nh" ${o.nhan?'checked':''} style="width:auto"> Ghi tên đỉnh</label><label>Tên đỉnh (cách nhau dấu phẩy, để trống = mặc định) <input id="gb-ten" value="${E(o.ten||'')}"></label>
  <label class="chk" style="flex-direction:row;gap:6px"><input type="checkbox" id="gb-dc" ${o.duongcao?'checked':''} style="width:auto"> Vẽ đường cao (hình chóp)</label><div id="gb-xem" class="gb-xem"></div></div></div>`,dd=>{const s=boc3D(doc());if(el){el.replaceWith(s);doi()}else chenNode(s)},860);
 const ts=()=>{$('#gb-ts',d).innerHTML=K3[o.k].slice(1).map((t,i)=>`<label>${t[0]} <input data-p="${i}" value="${E(o.p&&o.p[i]!=null?o.p[i]:t[1])}"></label>`).join('');d.querySelectorAll('[data-p]').forEach(x=>x.oninput=xem)};
 const doc=()=>({k:o.k,p:[...d.querySelectorAll('[data-p]')].map(x=>x.value.trim()),dv:$('#gb-dv',d).value.trim(),kt:$('#gb-kt',d).checked,nhan:$('#gb-nh',d).checked,ten:$('#gb-ten',d).value.trim(),duongcao:$('#gb-dc',d).checked});
 const xem=()=>{try{$('#gb-xem',d).innerHTML=ve3D(doc())}catch(e){$('#gb-xem',d).textContent='Chưa vẽ được: '+e.message}};
 d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{o={...doc(),k:b.dataset.k,p:K3[b.dataset.k].slice(1).map(t=>t[1])};ts();xem()});['gb-dv','gb-ten'].forEach(i=>$('#'+i,d).oninput=xem);['gb-kt','gb-nh','gb-dc'].forEach(i=>$('#'+i,d).onchange=xem);ts();xem()}
/* ================= BẢNG VẼ TỰ DO (SVG, sửa lại được) ================= */
function veHinhSVG(sh,w,h,luoiO){const nk=s=>`stroke="${s.c||'#000'}" stroke-width="${s.w||2}"${s.dash?' stroke-dasharray="6 5"':''} fill="${s.f||'none'}"`;
 const mui=(s)=>{const a=Math.atan2(s.y2-s.y1,s.x2-s.x1),L=10+(s.w||2)*2;return `<path d="M${s.x2},${s.y2} L${s.x2-L*Math.cos(a-0.4)},${s.y2-L*Math.sin(a-0.4)} L${s.x2-L*Math.cos(a+0.4)},${s.y2-L*Math.sin(a+0.4)} Z" fill="${s.c||'#000'}"/>`};
 const g=luoiO?`<defs><pattern id="gbl" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#c9d6d2" stroke-width="1"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#gbl)"/>`:'';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%" font-family="Times New Roman">${g}${sh.map(s=>{
  if(s.t==='line'||s.t==='arrow')return `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" ${nk(s)}/>`+(s.t==='arrow'?mui(s):'');
  if(s.t==='rect')return `<rect x="${Math.min(s.x1,s.x2)}" y="${Math.min(s.y1,s.y2)}" width="${Math.abs(s.x2-s.x1)}" height="${Math.abs(s.y2-s.y1)}" ${nk(s)}/>`;
  if(s.t==='ell')return `<ellipse cx="${(s.x1+s.x2)/2}" cy="${(s.y1+s.y2)/2}" rx="${Math.abs(s.x2-s.x1)/2}" ry="${Math.abs(s.y2-s.y1)/2}" ${nk(s)}/>`;
  if(s.t==='tri')return `<polygon points="${(s.x1+s.x2)/2},${Math.min(s.y1,s.y2)} ${Math.max(s.x1,s.x2)},${Math.max(s.y1,s.y2)} ${Math.min(s.x1,s.x2)},${Math.max(s.y1,s.y2)}" ${nk(s)} stroke-linejoin="round"/>`;
  if(s.t==='poly')return `<polygon points="${s.pts.map(p=>p.join(',')).join(' ')}" ${nk(s)} stroke-linejoin="round"/>`;
  if(s.t==='free')return `<polyline points="${s.pts.map(p=>p.join(',')).join(' ')}" ${nk({...s,f:'none'})} stroke-linecap="round" stroke-linejoin="round"/>`;
  if(s.t==='pt')return `<circle cx="${s.x1}" cy="${s.y1}" r="3" fill="${s.c||'#000'}"/><text x="${s.x1+6}" y="${s.y1-6}" font-size="16" font-style="italic" fill="${s.c||'#000'}">${E(s.txt||'')}</text>`;
  if(s.t==='vat'){const v=(window.TLGV_VAT||{})[s.k]||'';return `<svg x="${s.x1}" y="${s.y1}" width="${s.sz}" height="${s.sz}" viewBox="0 0 100 100">${v}</svg>`+(s.txt?`<text x="${s.x1+s.sz/2}" y="${s.y1+s.sz+14}" font-size="13" text-anchor="middle">${E(s.txt)}</text>`:'')}
  if(s.t==='text')return `<text x="${s.x1}" y="${s.y1}" font-size="${s.fs||16}" fill="${s.c||'#000'}">${E(s.txt||'')}</text>`;return ''}).join('')}</svg>`}
function bocVe(d,nen){const s=document.createElement('span');s.className='gb-ve';s.contentEditable='false';s.dataset.ve=JSON.stringify(d);if(nen)s.dataset.nen=nen;s.title='Bấm đúp để sửa hình';s.setAttribute('style','display:inline-block;max-width:100%;vertical-align:middle;margin:4px');
 let h=veHinhSVG(d.sh,d.w,d.h,false);if(nen){try{const t=document.createElement('div');t.innerHTML=nen;const g=t.querySelector('svg');g.setAttribute('width',d.w);g.setAttribute('height',d.h);g.setAttribute('x',0);g.setAttribute('y',0);g.removeAttribute('style');h=h.replace(/(<svg[^>]*>)/,'$1'+g.outerHTML)}catch(e){}}s.innerHTML=h;return s}
const hop0=s=>s.t==='vat'?[s.x1,s.y1,s.x1+s.sz,s.y1+s.sz]:s.pts?[Math.min(...s.pts.map(p=>p[0])),Math.min(...s.pts.map(p=>p[1])),Math.max(...s.pts.map(p=>p[0])),Math.max(...s.pts.map(p=>p[1]))]:(s.x2==null?[s.x1-4,s.y1-18,s.x1+Math.max(30,String(s.txt||'').length*9),s.y1+4]:[Math.min(s.x1,s.x2),Math.min(s.y1,s.y2),Math.max(s.x1,s.x2),Math.max(s.y1,s.y2)]);
function hopVe(el,moVat){let D=el?JSON.parse(el.dataset.ve||'{}'):{w:560,h:320,sh:[]};D.sh=D.sh||[];const lichSu=[];let cong='line',mau='#000000',day=2,dut=false,to='none',luoiBat=true,dang=null,chon=-1;
 let vatK='',vatSz=70;
 const CONG=[['chon','↖ Chọn/di chuyển'],['line','╱ Đoạn thẳng'],['arrow','→ Mũi tên'],['rect','▭ Chữ nhật'],['ell','◯ Tròn/elip'],['tri','△ Tam giác'],['poly','⬠ Đa giác'],['free','✎ Bút tự do'],['pt','• Điểm + tên'],['text','A Chữ']];
 const d=hop('✏️ Bảng vẽ hình',`<div class="gb-vtb">${CONG.map(c=>`<button type="button" data-c="${c[0]}">${c[1]}</button>`).join('')}<label>Màu <input type="color" id="gb-vm" value="#000000"></label><label>Nét <select id="gb-vd"><option>1</option><option selected>2</option><option>3</option><option>5</option></select></label><label class="chk" style="flex-direction:row;gap:4px"><input type="checkbox" id="gb-vdt" style="width:auto"> Nét đứt</label><label>Tô <select id="gb-vt"><option value="none">Không</option><option value="#fde68a">Vàng</option><option value="#bfdbfe">Xanh</option><option value="#fecaca">Đỏ</option><option value="#bbf7d0">Lục</option><option value="#e5e7eb">Xám</option></select></label><label class="chk" style="flex-direction:row;gap:4px"><input type="checkbox" id="gb-vl" checked style="width:auto"> Lưới (bắt điểm)</label><button type="button" data-a="xoa">🗑 Xoá hình chọn</button><button type="button" data-a="hoan">↶ Hoàn tác</button><button type="button" data-a="het">Xoá hết</button></div>
  <details class="gb-vat"${moVat?' open':''}><summary>🧩 Chi tiết mẫu (đồ vật, cây, con vật, dụng cụ…) – chọn rồi bấm vào bảng để đặt</summary><div style="display:flex;gap:8px;align-items:center;margin:6px 0"><input id="gb-vtim" placeholder="Tìm chi tiết…" style="flex:1"><label style="flex-direction:row!important;align-items:center;gap:4px">Cỡ <select id="gb-vsz"><option>40</option><option selected>70</option><option>100</option><option>140</option></select></label></div><div id="gb-vds" class="gb-vds"></div></details><div class="gb-vk"><svg id="gb-vs" width="${D.w}" height="${D.h}" style="background:#fff;border:1px solid #9ca3af;touch-action:none;max-width:100%"></svg></div><p class="note">Đa giác: bấm từng đỉnh, bấm đúp để kết thúc. Chọn/di chuyển: kéo hình để dời, phím Delete để xoá.</p>`,()=>{const nen=el&&el.dataset.nen;if(!D.sh.length&&!nen){alert('Chưa vẽ gì.');return false}const s=bocVe(D,nen);if(el){el.replaceWith(s);doi()}else chenNode(s)},Math.min(960,D.w+60));
 const sv=$('#gb-vs',d);const ve=()=>{sv.innerHTML=veHinhSVG(D.sh.concat(dang?[dang]:[]),D.w,D.h,luoiBat).replace(/^<svg[^>]*>|<\/svg>$/g,'')+(chon>=0&&D.sh[chon]?(()=>{const b=hop0(D.sh[chon]);return `<rect x="${b[0]-5}" y="${b[1]-5}" width="${b[2]-b[0]+10}" height="${b[3]-b[1]+10}" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>`})():'')};
 const diem=e=>{const r=sv.getBoundingClientRect(),k=D.w/r.width;let x=(e.clientX-r.left)*k,y=(e.clientY-r.top)*k;if(luoiBat&&cong!=='free'){x=Math.round(x/10)*10;y=Math.round(y/10)*10}return [Math.round(x),Math.round(y)]};
 const luu=()=>lichSu.push(JSON.stringify(D.sh));
 const trung=(s,x,y)=>{const bx=hop0(s);return x>=bx[0]-6&&x<=bx[2]+6&&y>=bx[1]-6&&y<=bx[3]+6};
 let keo=null;
 sv.onpointerdown=e=>{const [x,y]=diem(e);sv.setPointerCapture(e.pointerId);
  if(cong==='chon'){chon=-1;for(let i=D.sh.length-1;i>=0;i--)if(trung(D.sh[i],x,y)){chon=i;break}if(chon>=0){luu();keo={x,y}}ve();return}
  if(cong==='vat'&&vatK){luu();const nh=prompt('Ghi chú dưới chi tiết (có thể để trống):','');D.sh.push({t:'vat',k:vatK,x1:x-vatSz/2,y1:y-vatSz/2,sz:vatSz,txt:nh||''});ve();doi();return}
  if(cong==='poly'){if(!dang){luu();dang={t:'poly',pts:[[x,y]],c:mau,w:day,dash:dut,f:to}}else dang.pts.push([x,y]);ve();return}
  if(cong==='text'||cong==='pt'){const t=prompt(cong==='pt'?'Tên điểm (VD: A):':'Nội dung chữ:',cong==='pt'?'A':'');if(t==null)return;luu();D.sh.push({t:cong,x1:x,y1:y,txt:t,c:mau,fs:16});ve();doi();return}
  luu();dang=cong==='free'?{t:'free',pts:[[x,y]],c:mau,w:day,dash:dut}:{t:cong,x1:x,y1:y,x2:x,y2:y,c:mau,w:day,dash:dut,f:to}};
 sv.onpointermove=e=>{const [x,y]=diem(e);if(keo&&chon>=0){const s=D.sh[chon],dx=x-keo.x,dy=y-keo.y;if(s.pts)s.pts=s.pts.map(p=>[p[0]+dx,p[1]+dy]);else{s.x1+=dx;s.y1+=dy;if(s.x2!=null){s.x2+=dx;s.y2+=dy}}keo={x,y};ve();return}
  if(!dang||dang.t==='poly')return;if(dang.t==='free')dang.pts.push([x,y]);else{dang.x2=x;dang.y2=y}ve()};
 sv.onpointerup=()=>{if(keo){keo=null;doi();return}if(dang&&dang.t!=='poly'){if(dang.t==='free'?dang.pts.length>1:(Math.abs(dang.x2-dang.x1)+Math.abs(dang.y2-dang.y1)>4))D.sh.push(dang);else lichSu.pop();dang=null;ve()}};
 sv.ondblclick=()=>{if(dang&&dang.t==='poly'){if(dang.pts.length>2)D.sh.push(dang);dang=null;ve()}};
 d.addEventListener('keydown',e=>{if(e.key==='Delete'&&chon>=0){luu();D.sh.splice(chon,1);chon=-1;ve()}});d.tabIndex=-1;
 d.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cong=b.dataset.c;d.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('on',x===b));if(dang&&dang.t==='poly'){if(dang.pts.length>2)D.sh.push(dang);dang=null}chon=-1;ve()});
 d.querySelector('[data-c="line"]').classList.add('on');
 $('#gb-vm',d).oninput=e=>{mau=e.target.value;if(chon>=0){D.sh[chon].c=mau;ve()}};$('#gb-vd',d).onchange=e=>{day=+e.target.value;if(chon>=0){D.sh[chon].w=day;ve()}};$('#gb-vdt',d).onchange=e=>{dut=e.target.checked;if(chon>=0){D.sh[chon].dash=dut;ve()}};$('#gb-vt',d).onchange=e=>{to=e.target.value;if(chon>=0){D.sh[chon].f=to;ve()}};$('#gb-vl',d).onchange=e=>{luoiBat=e.target.checked;ve()};
 {const V=window.TLGV_VAT||{},ks=Object.keys(V).sort();const veDS=()=>{const q=$('#gb-vtim',d).value.trim().toLowerCase();$('#gb-vds',d).innerHTML=ks.filter(k=>!q||k.toLowerCase().includes(q)).slice(0,400).map(k=>`<button type="button" data-vk="${E(k)}" title="${E(k)}"${k===vatK?' class="on"':''}><svg viewBox="0 0 100 100" width="38" height="38">${V[k]}</svg><small>${E(k)}</small></button>`).join('')||'<p class="note">Không có chi tiết phù hợp.</p>';d.querySelectorAll('[data-vk]').forEach(b=>b.onclick=()=>{vatK=b.dataset.vk;cong='vat';d.querySelectorAll('[data-c]').forEach(x=>x.classList.remove('on'));d.querySelectorAll('[data-vk]').forEach(x=>x.classList.toggle('on',x===b))})};$('#gb-vtim',d).oninput=veDS;$('#gb-vsz',d).onchange=e=>{vatSz=+e.target.value;if(chon>=0&&D.sh[chon].t==='vat'){D.sh[chon].sz=vatSz;ve()}};veDS()}
 d.querySelector('[data-a="xoa"]').onclick=()=>{if(chon>=0){luu();D.sh.splice(chon,1);chon=-1;ve()}};d.querySelector('[data-a="hoan"]').onclick=()=>{if(lichSu.length){D.sh=JSON.parse(lichSu.pop());chon=-1;ve()}};d.querySelector('[data-a="het"]').onclick=()=>{if(D.sh.length&&confirm('Xoá hết hình đã vẽ?')){luu();D.sh=[];ve()}};ve()}
/* ================= MÔ PHỎNG theo môn/lớp ================= */
let DSL=null;async function dsLab(){if(DSL)return DSL;try{const r=await fetch('labx/ds.json');DSL=await r.json()}catch(e){DSL=[]}return DSL}
/* chụp hình đang hiển thị của mô phỏng (gồm cả khung con cùng nguồn; WebGL chụp ngay sau lượt vẽ) */
function dsKhung(w,ox,oy,out){out=out||[];try{const d=w.document;out.push({w,ox,oy});d.querySelectorAll('iframe').forEach(f=>{try{const r=f.getBoundingClientRect();if(f.contentWindow&&f.contentWindow.document)dsKhung(f.contentWindow,ox+r.left,oy+r.top,out)}catch(e){}})}catch(e){}return out}
function chupKhung(fr){return new Promise(res=>{const goc=fr.getBoundingClientRect(),K=dsKhung(fr.contentWindow,0,0);const W=Math.round(goc.width),H=Math.round(goc.height),k=Math.min(2,1600/Math.max(W,1));
 const c=document.createElement('canvas');c.width=Math.round(W*k);c.height=Math.round(H*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);let cho=0,xong=false;
 const ve=(cv,o)=>{try{const r=cv.getBoundingClientRect();if(r.width<20||r.height<20)return;const st=o.w.getComputedStyle(cv);if(st.display==='none'||st.visibility==='hidden')return;g.drawImage(cv,(o.ox+r.left)*k,(o.oy+r.top)*k,r.width*k,r.height*k)}catch(e){}};
 let ket=()=>{if(xong)return;xong=true;res(c)};
 K.forEach(o=>{const cvs=[...o.w.document.querySelectorAll('canvas')];cvs.forEach(cv=>{let gl=null;try{gl=cv.getContext('webgl2')||cv.getContext('webgl')}catch(e){}
  if(gl&&o.w.requestAnimationFrame){cho++;let lan=0;
   /* bắt đúng lượt vẽ kế tiếp của mô phỏng */
   const cu=o.w.requestAnimationFrame;o.w.requestAnimationFrame=function(cb){return cu.call(o.w,t=>{cb(t);if(!lan){lan=1;ve(cv,o);o.w.requestAnimationFrame=cu;if(--cho<=0)ket()}})};
   setTimeout(()=>{if(!lan){lan=1;ve(cv,o);o.w.requestAnimationFrame=cu;if(--cho<=0)ket()}},700)}
  else ve(cv,o)})});
 /* ảnh/SVG trong trang mô phỏng (không có canvas) */
 K.forEach(o=>{o.w.document.querySelectorAll('img').forEach(im=>{try{const r=im.getBoundingClientRect();if(r.width>40&&r.height>40&&im.complete)g.drawImage(im,(o.ox+r.left)*k,(o.oy+r.top)*k,r.width*k,r.height*k)}catch(e){}})});
 /* hình SVG trong trang mô phỏng (nhãn, sơ đồ) – vẽ đè sau canvas */
 const svgs=[];K.forEach(o=>o.w.document.querySelectorAll('svg').forEach(sv=>{try{const r=sv.getBoundingClientRect();if(r.width<30||r.height<30||sv.parentElement.closest('svg'))return;const st=o.w.getComputedStyle(sv);if(st.display==='none'||st.visibility==='hidden')return;const cl=sv.cloneNode(true);cl.setAttribute('xmlns','http://www.w3.org/2000/svg');cl.setAttribute('width',r.width);cl.setAttribute('height',r.height);svgs.push(new Promise(ok=>{const im=new Image();im.onload=()=>{ok([im,o.ox+r.left,o.oy+r.top,r.width,r.height])};im.onerror=()=>ok(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(cl.outerHTML)}))}catch(e){}}));
 const ketCu=ket;ket=()=>{Promise.all(svgs).then(a=>{a.forEach(x=>{if(x)try{g.drawImage(x[0],x[1]*k,x[2]*k,x[3]*k,x[4]*k)}catch(e){}});ketCu()})};
 if(!cho)setTimeout(ket,50)})}
function anhTrang(c){let px=0;try{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=0;i<d.length;i+=400)if(d[i]<245||d[i+1]<245||d[i+2]<245)px++}catch(e){return false}return px<5}
async function hopMoPhong(){const m=$('#gio-modal');const lop=+(m&&m.dataset.l)||0,mon=(m&&m.dataset.m)||'';const L=(await dsLab()).filter(x=>x&&x.kd!==0&&!x.an&&Array.isArray(x.g)&&x.src);
 const d=hop('🧪 Mô phỏng',`<div class="gbr-tabs"><button type="button" class="gbt on" data-mt="kho">📚 Kho mô phỏng</button><button type="button" class="gbt" data-mt="ve">✏️ Tự vẽ mô phỏng</button></div>
  <div data-mp="kho"><div class="row" style="gap:8px"><label>Lớp <select id="gb-ml">${[1,2,3,4,5,6,7,8,9].map(l=>`<option ${l===lop?'selected':''}>${l}</option>`).join('')}</select></label><label>Môn <select id="gb-mm"></select></label><label style="flex:1">Tìm <input id="gb-mt" placeholder="tên bài, từ khoá…"></label></div>
   <div id="gb-mds" class="gb-mds"></div>
   <div id="gb-mxem" hidden><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px"><button type="button" class="btn sec" id="gb-mlai">← Danh sách</button><b id="gb-mten" style="flex:1"></b><button type="button" class="btn" id="gb-mchup">📸 Dùng hình đang hiển thị</button></div>
    <iframe id="gb-mfr" style="width:100%;height:min(62vh,560px);border:1px solid #cbd5e1;border-radius:8px;background:#fff" allow="fullscreen"></iframe>
    <p class="note">Thao tác trong mô phỏng tới bước/hình cần dùng (xoay, chọn số liệu…), rồi bấm <b>📸 Dùng hình đang hiển thị</b> – hình được ghi thẳng vào bài đang sửa.</p></div></div>
  <div data-mp="ve" hidden><p class="note">Vẽ mô phỏng bằng các chi tiết mẫu (đồ vật, cây, con vật, dụng cụ, linh kiện…) kết hợp đường, mũi tên, hình khối, chữ. Bấm <b>Chèn</b> để ghi hình vào bài; bấm đúp vào hình trong bài để sửa tiếp.</p><button type="button" class="btn" id="gb-mve">✏️ Mở bảng vẽ mô phỏng</button></div>`,null,980);
 d.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>{d.querySelectorAll('[data-mt]').forEach(x=>x.classList.toggle('on',x===b));d.querySelectorAll('[data-mp]').forEach(x=>x.hidden=x.dataset.mp!==b.dataset.mt)});
 $('#gb-mve',d).onclick=()=>{d.remove();hopVe(null,true)};
 const monCua=l=>[...new Set(L.flatMap(x=>x.g.filter(g=>+g[1]===+l).map(g=>g[0])))].sort();
 const nap=()=>{const l=+$('#gb-ml',d).value,ms=monCua(l),cu=$('#gb-mm',d).value||mon;$('#gb-mm',d).innerHTML=ms.map(x=>`<option ${x===cu?'selected':''}>${E(x)}</option>`).join('');loc()};
 /* mô phỏng chỉ chạy khi nằm trong ứng dụng (cần khung #labm ở trang chính) → đặt khung giữ chỗ ẩn trong lúc xem, gỡ khi đóng */
 const giuCho=()=>{let g=document.getElementById('labm');if(!g){g=document.createElement('div');g.id='labm';g.dataset.gb='1';g.style.display='none';document.body.appendChild(g)}const t=setInterval(()=>{if(!document.getElementById('gb-mfr')||$('#gb-mxem',d).hidden){clearInterval(t);const h=document.getElementById('labm');if(h&&h.dataset.gb)h.remove()}},1000)};
 const mo=x=>{giuCho();$('#gb-mds',d).hidden=true;d.querySelector('[data-mp="kho"] .row').hidden=true;$('#gb-mxem',d).hidden=false;$('#gb-mten',d).textContent=(x.bai&&!String(x.ten).includes(x.bai)?x.bai+' – ':'')+x.ten;$('#gb-mfr',d).src=x.src};
 $('#gb-mlai',d).onclick=()=>{$('#gb-mfr',d).src='about:blank';$('#gb-mxem',d).hidden=true;$('#gb-mds',d).hidden=false;d.querySelector('[data-mp="kho"] .row').hidden=false};
 $('#gb-mchup',d).onclick=async()=>{const b=$('#gb-mchup',d);b.disabled=true;b.textContent='⏳ Đang chụp…';try{const c=await chupKhung($('#gb-mfr',d));if(anhTrang(c)){alert('Chưa lấy được hình (mô phỏng chưa hiện xong hoặc hình nằm ngoài khung vẽ). Thao tác thêm rồi bấm lại.');return}
   const im=document.createElement('img');im.src=c.width*c.height>1.6e6?c.toDataURL('image/jpeg',0.9):c.toDataURL('image/png');im.alt=$('#gb-mten',d).textContent;im.setAttribute('style','max-width:100%;width:14cm;height:auto;display:block;margin:6px auto');d.remove();chenNode(im)}
  finally{b.disabled=false;b.textContent='📸 Dùng hình đang hiển thị'}};
 const loc=()=>{const l=+$('#gb-ml',d).value,mn=$('#gb-mm',d).value,q=$('#gb-mt',d).value.trim().toLowerCase();const ds=L.filter(x=>x.g.some(g=>g[0]===mn&&+g[1]===l)&&(!q||(x.ten+' '+(x.bai||'')+' '+(x.de||'')).toLowerCase().includes(q))).slice(0,150);
  $('#gb-mds',d).innerHTML=ds.length?ds.map(x=>`<button type="button" data-id="${E(x.id)}"><b>${E(x.bai||'')}</b> ${E(x.ten)}<br><small>${E(x.de||x.muc||'').slice(0,110)}</small></button>`).join(''):'<p class="note">Chưa có mô phỏng cho lựa chọn này – dùng thẻ "Tự vẽ mô phỏng".</p>';
  d.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>mo(L.find(y=>y.id===b.dataset.id)))};
 $('#gb-ml',d).onchange=nap;$('#gb-mm',d).onchange=loc;$('#gb-mt',d).oninput=loc;nap()}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.gb-mp[data-lab]');if(!t)return;const ed=t.closest('[contenteditable="true"]');if(ed&&!e.ctrlKey){return}if(typeof window.moLab==='function'){e.preventDefault();window.moLab(t.dataset.lab)}});
/* ================= TÌM & THAY ================= */
function hopTimThay(){hop('🔎 Tìm và thay',`<label>Tìm <input id="gb-tim"></label><label>Thay bằng <input id="gb-thay"></label><label class="chk" style="flex-direction:row;gap:6px"><input type="checkbox" id="gb-hoa" style="width:auto"> Phân biệt hoa/thường</label><p class="note" id="gb-tkq"></p>`,d=>{const a=$('#gb-tim',d).value;if(!a)return false;const b=$('#gb-thay',d).value,hoa=$('#gb-hoa',d).checked;const n=ND();let dem=0;
 const re=new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),hoa?'g':'gi');const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);const ds=[];while(w.nextNode())ds.push(w.currentNode);ds.forEach(t=>{const v=t.nodeValue.replace(re,()=>{dem++;return b});if(dem)t.nodeValue=v});$('#gb-tkq',d).textContent='Đã thay '+dem+' chỗ.';doi();return false})}
/* ================= THANH CÔNG CỤ ================= */
const TAB={nha:'Trang chủ',chen:'Chèn',bang:'Bảng',h2:'Hình 2D',h3:'Hình 3D',mp:'Mô phỏng'};
function nut(a,t,tt){return `<button type="button" class="gbb" data-a="${a}" title="${E(tt||'')}">${t}</button>`}
function nhom(t,h){return `<div class="gbg">${h}<div class="gbgt">${t}</div></div>`}
function thanh(){return `<div class="gbr-tabs">${Object.keys(TAB).map((k,i)=>`<button type="button" class="gbt${i?'':' on'}" data-tab="${k}">${TAB[k]}</button>`).join('')}</div>
 <div class="gbr-p" data-p="nha">${nhom('Phông chữ',`<select data-s="font"><option value="Times New Roman">Times New Roman</option><option value="Arial">Arial</option><option value="Tahoma">Tahoma</option><option value="Calibri">Calibri</option></select><select data-s="co">${[10,11,12,13,14,15,16,18,20,24,28,32].map(x=>`<option value="${x}" ${x===14?'selected':''}>${x}</option>`).join('')}</select><br>${nut('bold','<b>B</b>','Đậm (Ctrl+B)')}${nut('italic','<i>I</i>','Nghiêng')}${nut('underline','<u>U</u>','Gạch chân')}${nut('strikeThrough','<s>S</s>','Gạch ngang')}${nut('superscript','x²','Chỉ số trên')}${nut('subscript','x₂','Chỉ số dưới')}<label class="gbm" title="Màu chữ">A<input type="color" data-s="mau" value="#c62828"></label><label class="gbm" title="Tô nền chữ">🖍<input type="color" data-s="nen" value="#fff59d"></label>${nut('removeFormat','⌫','Xoá định dạng')}`)}
  ${nhom('Đoạn văn',`${nut('justifyLeft','⯇≡','Căn trái')}${nut('justifyCenter','≡','Căn giữa')}${nut('justifyRight','≡⯈','Căn phải')}${nut('justifyFull','☰','Căn đều hai bên')}<br>${nut('insertUnorderedList','• ≡','Danh sách chấm')}${nut('insertOrderedList','1. ≡','Danh sách số')}${nut('outdent','⇤','Giảm thụt lề')}${nut('indent','⇥','Tăng thụt lề')}<select data-s="gian" title="Giãn dòng"><option value="">Giãn dòng</option><option>1</option><option>1.15</option><option>1.3</option><option>1.5</option><option>2</option></select>`)}
  ${nhom('Sửa',`${nut('undo','↶','Hoàn tác')}${nut('redo','↷','Làm lại')}<br>${nut('timthay','🔎 Tìm & thay')}`)}</div>
 <div class="gbr-p" data-p="chen" hidden>${nhom('Kí hiệu',`${nut('kihieu','Ω Kí hiệu')}${nut('phanso','½ Phân số')}`)}${nhom('Chỗ làm bài',`${nut('dongke','┈ Dòng kẻ chấm')}${nut('oli','▦ Giấy ô li')}${nut('ovuong','☐ Ô trống')}`)}${nhom('Bố cục',`${nut('khung','▢ Khung chữ')}${nut('hr','― Đường kẻ')}${nut('ngat','⤓ Ngắt trang')}`)}${nhom('Ảnh',`${nut('anh','🖼 Ảnh từ máy')}`)}</div>
 <div class="gbr-p" data-p="bang" hidden>${nhom('Bảng',`${nut('bang','▦ Chèn bảng')}${nut('xB','✕ Xoá bảng')}${nut('vien','▣ Viền')}`)}${nhom('Hàng – cột',`${nut('hTren','↥ Hàng trên')}${nut('hDuoi','↧ Hàng dưới')}${nut('xH','− Hàng')}<br>${nut('cTrai','↤ Cột trái')}${nut('cPhai','↦ Cột phải')}${nut('xC','− Cột')}`)}${nhom('Ô',`${nut('gop','⇹ Gộp ô phải')}${nut('tach','⇼ Tách ô')}${nut('giuaO','⊡ Căn giữa ô')}<label class="gbm" title="Tô màu ô">🎨<input type="color" data-s="toO" value="#eef5f3"></label>`)}${nhom('Tính toán (kiểu Excel)',`${nut('fx','fx Công thức')}${nut('tinh','⟳ Tính lại')}`)}</div>
 <div class="gbr-p" data-p="h2" hidden>${nhom('Hình 2D',`${nut('thuvien','🖼 Thư viện hình (đồng hồ, phân số, hình học, biểu đồ, toạ độ…)')}${nut('ve','✏️ Bảng vẽ tự do')}`)}<span class="note" style="align-self:center">Bấm đúp vào hình đã chèn để sửa.</span></div>
 <div class="gbr-p" data-p="h3" hidden>${nhom('Hình khối',Object.keys(K3).map(k=>nut('k3:'+k,K3[k][0])).join(''))}<span class="note" style="align-self:center">Nhập kích thước, nhãn đỉnh; nét khuất vẽ đứt. Bấm đúp để sửa.</span></div>
 <div class="gbr-p" data-p="mp" hidden>${nhom('Kho mô phỏng',`${nut('mophong','🧪 Mô phỏng theo môn, lớp')}${nut('vemp','✏️ Tự vẽ mô phỏng')}`)}<span class="note" style="align-self:center">Chọn mô phỏng có sẵn rồi chụp hình vào bài, hoặc tự vẽ mô phỏng – hình ghi thẳng vào bài.</span></div>`}
function lam(a){
 const ex=['bold','italic','underline','strikeThrough','superscript','subscript','removeFormat','justifyLeft','justifyCenter','justifyRight','justifyFull','insertUnorderedList','insertOrderedList','outdent','indent','undo','redo'];
 if(ex.includes(a))return lenh(a);
 if(a.startsWith('k3:')){const k=a.slice(3);const p=K3[k].slice(1).map(t=>t[1]);hop3D(null);setTimeout(()=>{const b=document.querySelector('#gb-hop [data-k="'+k+'"]');if(b)b.click()},0);return}
 switch(a){case'timthay':return hopTimThay();case'kihieu':return hopKiHieu();case'phanso':return hopPhanSo();case'dongke':return hopDongKe();case'oli':return hopOLi();
  case'ovuong':return chenHTML('<span style="display:inline-block;width:22px;height:22px;border:1.5px solid #000;vertical-align:middle;margin:0 3px"></span>&nbsp;');
  case'khung':return chenHTML('<div style="border:1.5px solid #000;padding:8px 12px;margin:6px 0;border-radius:2px">Nội dung trong khung</div><p></p>');
  case'hr':return chenHTML('<hr style="border:0;border-top:1px solid #000;margin:8px 0"><p></p>');
  case'ngat':return chenHTML('<div class="pb" style="page-break-before:always;border-top:1px dashed #94a3b8;margin:10px 0;height:0" title="Ngắt trang"></div><p></p>');
  case'anh':{const i=document.querySelector('#gio-modal input[data-m="anh"]');if(i)i.click();return}
  case'bang':return hopBang();case'fx':return hopCongThuc();case'tinh':return tinhTatCa();case'giuaO':return bangOp('giua');
  case'thuvien':return hop2D(null);case've':return hopVe(null);case'mophong':return hopMoPhong();case'vemp':return hopVe(null,true)}
 if(['hTren','hDuoi','cTrai','cPhai','xH','xC','gop','tach','xB','vien'].includes(a))return bangOp(a)}
function gan(m){if(!m||m.querySelector('.gb-ribbon'))return;const nd=m.querySelector('.nd[contenteditable="true"]');if(!nd)return;const tb=m.querySelector('.tb');const r=document.createElement('div');r.className='gb-ribbon';r.innerHTML=thanh();tb.after(r);
 r.addEventListener('mousedown',e=>{if(e.target.closest('button.gbb,button.gbt'))e.preventDefault()});
 r.querySelectorAll('.gbt').forEach(b=>b.onclick=()=>{r.querySelectorAll('.gbt').forEach(x=>x.classList.toggle('on',x===b));r.querySelectorAll('.gbr-p').forEach(p=>p.hidden=p.dataset.p!==b.dataset.tab)});
 r.querySelectorAll('.gbb').forEach(b=>b.onclick=()=>lam(b.dataset.a));
 r.querySelector('[data-s="font"]').onchange=e=>lenh('fontName',e.target.value);
 r.querySelector('[data-s="co"]').onchange=e=>bocKieu({fontSize:e.target.value+'pt'});
 r.querySelector('[data-s="mau"]').oninput=e=>lenh('foreColor',e.target.value);
 r.querySelector('[data-s="nen"]').oninput=e=>lenh('hiliteColor',e.target.value);
 r.querySelector('[data-s="gian"]').onchange=e=>{const v=e.target.value;if(v){phucHoi();khoiChon().forEach(b=>b.style.lineHeight=v);doi()}e.target.value=''};
 r.querySelector('[data-s="toO"]').oninput=e=>toMauO(e.target.value);
 /* bấm đúp vào hình để sửa */
 nd.addEventListener('dblclick',e=>{const h=e.target.closest&&e.target.closest('.gb-hinh,.gb-3d,.gb-ve,[data-ma-img]');if(!h)return;e.preventDefault();if(h.classList.contains('gb-3d'))hop3D(h);else if(h.classList.contains('gb-ve'))hopVe(h);else hop2D(h)});
 /* hình có sẵn trong đề (SVG không có dữ liệu sửa) → cho vẽ lại bằng bảng vẽ: bấm đúp lên SVG */
 nd.addEventListener('dblclick',e=>{if(e.defaultPrevented)return;const sv=e.target.closest&&e.target.closest('svg');if(!sv||sv.closest('.gb-hinh,.gb-3d,.gb-ve'))return;if(!confirm('Hình này có sẵn trong đề. Mở bảng vẽ để vẽ thêm lên trên (giữ hình gốc làm nền)?'))return;
  const w=Math.round(sv.getBoundingClientRect().width)||480,h=Math.round(sv.getBoundingClientRect().height)||300;const wrap=document.createElement('span');wrap.className='gb-ve';wrap.contentEditable='false';wrap.dataset.ve=JSON.stringify({w,h,sh:[]});
  const goc=sv.outerHTML;wrap.dataset.nen=goc;sv.replaceWith(wrap);wrap.innerHTML=goc;hopVeNen(wrap)});
}
/* vẽ chồng lên hình có sẵn */
function hopVeNen(wrap){hopVe(wrap);setTimeout(()=>{const s=$('#gb-vs');if(s&&wrap.dataset.nen){s.style.backgroundImage='url("data:image/svg+xml;utf8,'+encodeURIComponent(wrap.dataset.nen)+'")';s.style.backgroundSize='100% 100%'}},0)}
new MutationObserver(()=>{const m=document.getElementById('gio-modal');if(m&&m.classList.contains('gio-full'))gan(m)}).observe(document.body,{childList:true});
/* CSS */
const st=document.createElement('style');st.textContent=`
.gb-ribbon{background:#f8fafc;border-bottom:1px solid #d6e2de;padding:0 8px 4px;font-family:Inter,system-ui,sans-serif}
.gbr-tabs{display:flex;gap:2px;padding-top:4px}.gbt{border:0;background:none;padding:5px 12px;font-weight:600;font-size:13px;color:#475569;border-radius:8px 8px 0 0;cursor:pointer}.gbt.on{background:#fff;color:#0f766e;box-shadow:0 -2px 0 #0f766e inset}
.gbr-p[hidden]{display:none!important}.gbr-p{display:flex;flex-wrap:wrap;gap:6px;background:#fff;border:1px solid #e2e8f0;border-radius:0 8px 8px 8px;padding:6px}
.gbg{display:flex;flex-direction:column;justify-content:space-between;border-right:1px solid #e2e8f0;padding:0 8px 0 2px}.gbg:last-child{border-right:0}.gbg>br{display:none}
.gbg{display:block}.gbgt{font-size:10.5px;color:#94a3b8;text-align:center;margin-top:3px}
.gbb{border:1px solid transparent;background:none;padding:3px 7px;margin:1px;border-radius:6px;font-size:13px;cursor:pointer;min-width:28px;color:#1f2937}.gbb:hover{background:#ecfdf5;border-color:#99d5c9}
.gb-ribbon select{padding:3px 4px;font-size:12.5px;border:1px solid #cbd5e1;border-radius:6px;margin:1px;width:auto;min-width:0}
.gbm{display:inline-flex;align-items:center;gap:2px;font-weight:700;font-size:13px;padding:0 4px;margin:1px;cursor:pointer;flex-direction:row;min-width:0}.gbm input{width:22px;height:20px;padding:0;border:0;background:none}
#gb-hop [hidden]{display:none!important}#gb-hop{position:fixed;inset:0;z-index:10060;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;padding:10px}
#gb-hop .gbh{background:#fff;border-radius:14px;max-height:94vh;display:flex;flex-direction:column;box-shadow:0 20px 50px rgba(0,0,0,.3)}
#gb-hop .gbh-t{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid #e2e8f0}#gb-hop .gbh-t button{border:0;background:none;font-size:18px;cursor:pointer}
#gb-hop .gbh-n{padding:12px 14px;overflow:auto;display:flex;flex-direction:column;gap:8px}#gb-hop label{display:flex;flex-direction:column;gap:3px;font-size:13px}#gb-hop input:not([type=checkbox]):not([type=color]),#gb-hop select{padding:6px 8px;border:1px solid #cbd5e1;border-radius:8px}
#gb-hop .gbh-c{display:flex;justify-content:flex-end;gap:8px;padding:10px 14px;border-top:1px solid #e2e8f0}
.gb-kh{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:4px}.gb-kh button{font-size:18px;padding:6px 0;border:1px solid #e2e8f0;background:#fff;border-radius:6px;cursor:pointer;font-family:"Times New Roman",serif}.gb-kh button:hover{background:#ecfdf5}
.gb-2d{display:grid;grid-template-columns:240px 1fr;gap:12px}.gb-2dl{display:flex;flex-direction:column;gap:3px;max-height:62vh;overflow:auto}.gb-2dl button{text-align:left;border:1px solid #e2e8f0;background:#fff;border-radius:6px;padding:5px 8px;cursor:pointer;font-size:12.5px}.gb-2dl button:hover{background:#ecfdf5}
.gb-2dr{display:flex;flex-direction:column;gap:8px}.gb-xem{border:1px dashed #cbd5e1;border-radius:8px;min-height:180px;display:flex;align-items:center;justify-content:center;padding:8px;background:#fff}.gb-xem svg{max-width:100%;height:auto;max-height:300px}
@media(max-width:700px){.gb-2d{grid-template-columns:1fr}}
.gb-vtb{display:flex;flex-wrap:wrap;gap:4px;align-items:center}.gb-vtb button{border:1px solid #e2e8f0;background:#fff;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:12.5px}.gb-vtb button.on{background:#0f766e;color:#fff;border-color:#0f766e}.gb-vtb label{flex-direction:row!important;align-items:center}
.gb-vk{overflow:auto;text-align:center}.gb-vat summary{cursor:pointer;font-weight:600;font-size:13px}.gb-vds{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:4px;max-height:180px;overflow:auto}.gb-vds button{border:1px solid #e2e8f0;background:#fff;border-radius:6px;padding:2px;cursor:pointer;display:flex;flex-direction:column;align-items:center}.gb-vds button.on{border-color:#0f766e;background:#ecfdf5}.gb-vds small{font-size:10px;color:#64748b;max-width:66px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gb-mds{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px;max-height:55vh;overflow:auto}.gb-mds button{text-align:left;border:1px solid #e0e7ff;background:#f8faff;border-radius:8px;padding:6px 8px;cursor:pointer;font-size:12.5px}.gb-mds button:hover{background:#eef2ff}
.nd .gb-hinh,.nd .gb-3d,.nd .gb-ve{cursor:pointer}.nd[contenteditable="true"] .gb-hinh:hover,.nd[contenteditable="true"] .gb-3d:hover,.nd[contenteditable="true"] .gb-ve:hover{outline:2px dashed #14b8a6;outline-offset:2px}
@media print{.gb-mp{display:none!important}}`;document.head.appendChild(st);
window.TLGV_GBTOOL={ve3D,veHinhSVG,tinhBang,chupKhung,anhTrang};
})();
