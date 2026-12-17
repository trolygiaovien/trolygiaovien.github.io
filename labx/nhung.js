/* v15.9.262 – Mô phỏng mở rộng (Xưởng khám phá): chỉ xem trong ứng dụng Trợ lý Giáo viên.
   Mở thẳng địa chỉ → không hiện. Không tải phiếu, không in, không chia sẻ, không AR/VR; chặn chuột phải, kéo thả, Ctrl+S/P/U. */
(function(){
 var trong=false;
 try{trong=window.top!==window.self&&window.parent.location.origin===location.origin&&!!window.parent.document.getElementById('labm')}catch(e){trong=false}
 if(!trong){
  var chan=function(){document.documentElement.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Trợ lý Giáo viên</title></head><body style="margin:0;font:16px Arial,sans-serif;background:#0d1b2a;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:20px"><div>🔒 Mô phỏng chỉ xem trực tiếp trong ứng dụng <b>Trợ lý Giáo viên</b>.<br><br><a href="/" style="color:#7dd3fc">Mở trolygiaovienonline.vn</a></div></body>'};
  try{window.stop()}catch(e){}
  chan();document.addEventListener('DOMContentLoaded',chan);return}
 try{var goc=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.hasAttribute('download'))return;return goc.apply(this,arguments)}}catch(e){}
 try{window.print=function(){}}catch(e){}
 var css=document.createElement('style');
 css.textContent=[
  'main>a,header,details:has(#topics),#topics,#sel,#save,#print,#full,#ar,#vr,#xrnote,#goal{display:none!important}',(/\/(25|26)\//.test(location.pathname)?'':'#prev,#next{display:none!important}'),
  'main{padding:10px!important;max-width:none!important}article{margin-top:0!important}',
  '@media print{body{display:none!important}}',
  'body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}textarea,input,select{-webkit-user-select:text;user-select:text}',
  'canvas{touch-action:none}'
 ].join('');
 (document.head||document.documentElement).appendChild(css);
 document.addEventListener('contextmenu',function(e){if(!(e.target&&/^(TEXTAREA|INPUT)$/.test(e.target.tagName)))e.preventDefault()},true);
 document.addEventListener('dragstart',function(e){e.preventDefault()},true);
 document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[download],#save,#print');if(a){e.preventDefault();e.stopImmediatePropagation()}},true);
 document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase();
  if((e.ctrlKey||e.metaKey)&&['s','p','u'].indexOf(k)>=0){e.preventDefault();e.stopPropagation()}
  if(k==='f12'||((e.ctrlKey||e.metaKey)&&e.shiftKey&&['i','j','c'].indexOf(k)>=0)){e.preventDefault();e.stopPropagation()}},true);
 var sua=function(){var s=document.getElementById('saved');if(s&&/tải phiếu|Tải phiếu|tải về/i.test(s.textContent))s.textContent='Ghi chú lưu trên thiết bị này.'};
 document.addEventListener('DOMContentLoaded',function(){sua();try{new MutationObserver(sua).observe(document.getElementById('saved')||document.body,{childList:true,characterData:true,subtree:true})}catch(e){}
  /* hiện dòng chữ nhỏ ghi lớp – môn ở trên tên bài (vì đã ẩn danh sách) */});
})();
