/* mophong_plus.js – v15.9.148 NÂNG CẤP KHUNG MÔ PHỎNG cho giáo viên & học sinh
   • ⛶ Trình chiếu: toàn màn hình, hình to, chữ to – dùng khi chiếu lên bảng/TV.
   • 📋 Gợi ý dạy học: mục tiêu, câu hỏi gợi mở, các bước tổ chức, câu củng cố (trường gv của mô phỏng; chưa có thì gợi ý chung từ mô tả).
   • 🖨 Phiếu khám phá: in phiếu cho học sinh (hình đang hiển thị, bảng ghi số đo, câu hỏi, chỗ viết kết luận). */
(function(){'use strict';if(!window.TLGV_SIM||window.__mpPlus)return;window.__mpPlus=1;const S=window.TLGV_SIM;const goc=S.mo;
 const H=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const css=`#mp-modal.mpp-tc>div{max-width:none!important;width:100vw!important;height:100vh!important;max-height:none!important;border-radius:0!important;padding:14px 22px!important;font-size:18px}
#mp-modal.mpp-tc{padding:0!important}#mp-modal.mpp-tc .sim-ve svg{width:100%!important;max-height:calc(100vh - 260px);height:auto}#mp-modal.mpp-tc .sim-so{font-size:20px!important}#mp-modal.mpp-tc b{font-size:inherit}
#mp-modal.mpp-tc .sim-tt{font-size:16px}#mp-modal .mpp-nut{display:flex;gap:6px;flex-wrap:wrap;margin:2px 0 4px}#mp-modal .mpp-nut button{border:1px solid #c9dcd3;background:#f2f8f5;color:#14574a;border-radius:16px;padding:4px 11px;font-size:13px;cursor:pointer;font-weight:600}
#mp-modal .mpp-gv{display:none;background:#fff8e6;border:1px solid #f1e2b8;border-radius:10px;padding:8px 12px;margin:4px 0 8px;font-size:14px;line-height:1.45}#mp-modal .mpp-gv.mo{display:block}#mp-modal .mpp-gv h4{margin:6px 0 2px;font-size:14px;color:#7a5a00}#mp-modal .mpp-gv ol,#mp-modal .mpp-gv ul{margin:2px 0 4px 20px;padding:0}`;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 function gvCua(sm){if(sm.gv&&typeof sm.gv==='object')return sm.gv;
  const tham=Object.values(sm.tham||{}).map(q=>q.ten).filter(Boolean).map(x=>/^[A-ZĐÀ-Ỹ][a-zà-ỹ]/.test(x)?x[0].toLowerCase()+x.slice(1):x);
  return {muctieu:'Quan sát mô phỏng để hiểu: '+(sm.ten||''),hoi:[tham.length?'Khi thay đổi '+tham.slice(0,2).join(', ')+' thì điều gì trên hình thay đổi?':'Em quan sát thấy điều gì trên hình?','Số đo nào thay đổi, số đo nào giữ nguyên?','Em rút ra được kết luận gì?'],
   buoc:['Giáo viên giới thiệu mô phỏng, nêu nhiệm vụ quan sát.','Học sinh dự đoán trước khi thay đổi số liệu.','Thay đổi từng thanh trượt/kéo điểm, ghi lại số đo.','Học sinh so sánh với dự đoán và nêu kết luận.'],cungco:[]}}
 function veGV(sm){const g=gvCua(sm);const li=a=>(a||[]).map(x=>'<li>'+H(x)+'</li>').join('');
  return `${g.muctieu?'<h4>🎯 Mục tiêu</h4><div>'+H(g.muctieu)+'</div>':''}${(g.hoi||[]).length?'<h4>❓ Câu hỏi gợi mở</h4><ol>'+li(g.hoi)+'</ol>':''}${(g.buoc||[]).length?'<h4>🧭 Tổ chức hoạt động</h4><ol>'+li(g.buoc)+'</ol>':''}${(g.cungco||[]).length?'<h4>✅ Câu hỏi củng cố</h4><ol>'+li(g.cungco)+'</ol>':''}${sm.gv?'':'<div style="font-size:12px;color:#8a7a50">(Gợi ý chung – mô phỏng này chưa có kịch bản dạy học riêng.)</div>'}`}
 function inPhieu(sm,md){if(typeof ahLocked==='function'&&ahLocked())return;if(typeof chanTaiHangLoat==='function'&&!chanTaiHangLoat())return;const g=gvCua(sm);const _qt=window.TLGV_BV?TLGV_BV.qt():true;const svg=_qt?((md.querySelector('.sim-ve')||{}).innerHTML||''):'<div style="border:1px dashed #555;height:70mm;display:flex;align-items:flex-end;justify-content:center;font-style:italic;padding:4px">Em vẽ lại hình quan sát được trên mô phỏng</div>';
  const so=[...md.querySelectorAll('.sim-so>div')].map(d=>{const s=d.querySelectorAll('span,b');return [s[0]?s[0].textContent:'',s[1]?s[1].textContent:'']});
  const bo=(g.cungco||[]).map(x=>x.replace(/\s*\([^()]*\)\s*$/,''));
  const html=`<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Phiếu khám phá – ${H(sm.ten)}</title><style>body{font-family:"Times New Roman",serif;font-size:14pt;margin:18mm 16mm;color:#000}h1{font-size:17pt;text-align:center;margin:0 0 4px}.sub{text-align:center;font-style:italic;margin-bottom:10px}.hinh{text-align:center;margin:8px 0}.hinh svg{max-width:100%;height:auto;max-height:95mm}table{border-collapse:collapse;width:100%;margin:6px 0}td,th{border:1px solid #000;padding:4px 6px;text-align:left}.dong{border-bottom:1px dotted #555;height:22px}ol{margin:4px 0 4px 22px;padding:0}li{margin:5px 0}.hs{display:flex;gap:20px;margin-bottom:6px}.hs span{flex:1;border-bottom:1px dotted #555}@media print{.noprint{display:none}}</style></head><body>
<div class="noprint" style="text-align:right;margin-bottom:8px"><button onclick="print()">🖨 In phiếu</button></div>
<div class="hs"><span>Họ và tên:</span><span style="flex:.5">Lớp:</span></div>
<h1>PHIẾU KHÁM PHÁ</h1><div class="sub">${H(sm.ten)}${sm.bai?' – '+H(sm.bai):''}${sm.lop?' – Lớp '+H([].concat(sm.lop).join(', ')):''}</div>
${g.muctieu?'<p><b>Mục tiêu:</b> '+H(g.muctieu)+'</p>':''}<p><b>Nhiệm vụ:</b> ${H(sm.mota||'')}</p><div class="hinh">${svg}</div>
${so.length?'<p><b>1. Ghi lại kết quả quan sát</b> (thay đổi số liệu 3 lần):</p><table><tr><th>Lần</th>'+so.map(x=>'<th>'+H(x[0])+'</th>').join('')+'</tr>'+[1,2,3].map(i=>'<tr><td>'+i+'</td>'+so.map(()=>'<td>&nbsp;</td>').join('')+'</tr>').join('')+'</table>':''}
<p><b>${so.length?2:1}. Trả lời câu hỏi:</b></p><ol>${(g.hoi||[]).map(x=>'<li>'+H(x)+'<div class="dong"></div><div class="dong"></div></li>').join('')}</ol>
<p><b>${so.length?3:2}. Kết luận của em:</b></p><div class="dong"></div><div class="dong"></div><div class="dong"></div>
${bo.length?'<p><b>'+(so.length?4:3)+'. Vận dụng:</b></p><ol>'+bo.map(x=>'<li>'+H(x)+'<div class="dong"></div></li>').join('')+'</ol>':''}
</body></html>`;
  const w=window.open('','_blank');if(!w){alert('Trình duyệt chặn cửa sổ mới – hãy cho phép cửa sổ bật lên để in phiếu.');return}try{if(typeof chuanXuat==='function')chuanXuat('Phiếu mô phỏng '+((sm&&sm.ten)||''),'phieu_mophong').then(ok=>{if(!ok)try{w.close()}catch(_){}})}catch(_){}w.document.open();w.document.write(html);w.document.close()}
 S.mo=function(id,dat){const ok=goc.apply(this,arguments);if(!ok)return ok;try{const md=document.getElementById('mp-modal');const sm=S.DS.find(x=>x.id===id);if(!md||!sm)return ok;
  const hop=md.firstElementChild;const moTa=hop.children[1];const nut=document.createElement('div');nut.className='mpp-nut';
  nut.innerHTML='<button type="button" data-mpp="tc">⛶ Trình chiếu</button><button type="button" data-mpp="gv">📋 Gợi ý dạy học</button><button type="button" data-mpp="in">🖨 Phiếu khám phá</button>';
  const gv=document.createElement('div');gv.className='mpp-gv';gv.innerHTML=veGV(sm);
  hop.insertBefore(nut,moTa.nextSibling);hop.insertBefore(gv,nut.nextSibling);
  nut.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.getAttribute('data-mpp');
   if(k==='gv'){gv.classList.toggle('mo')}
   else if(k==='in'){inPhieu(sm,md)}
   else if(k==='tc'){const on=!md.classList.contains('mpp-tc');md.classList.toggle('mpp-tc',on);b.textContent=on?'⤡ Thu nhỏ':'⛶ Trình chiếu';try{if(on&&md.requestFullscreen)md.requestFullscreen().catch(()=>{});else if(!on&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(_){}}});
  document.addEventListener('fullscreenchange',function f(){if(!document.getElementById('mp-modal')){document.removeEventListener('fullscreenchange',f);return}if(!document.fullscreenElement&&md.classList.contains('mpp-tc')){md.classList.remove('mpp-tc');const b=nut.querySelector('[data-mpp="tc"]');if(b)b.textContent='⛶ Trình chiếu'}});
 }catch(e){}return ok};
})();
