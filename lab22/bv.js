/* v15.9.262 – BẢO VỆ MÔ PHỎNG MỞ RỘNG: chỉ xem trong ứng dụng Trợ lý Giáo viên.
   - Mở thẳng địa chỉ (không nằm trong ứng dụng) → không hiện mô phỏng.
   - Không tải phiếu, không tải ghi chú, không in, không chia sẻ; chặn chuột phải, kéo thả, Ctrl+S/P/U.
   Lưu ý: trang web tĩnh không thể chặn tuyệt đối việc xem mã nguồn; đây là lớp ngăn tải/cào thông thường. */
(function(){
 var trong=false;
 try{trong=window.top!==window.self&&window.parent.location.origin===location.origin&&(!!window.parent.document.getElementById('labm')||(window.top.location.origin===location.origin&&!!window.top.document.getElementById('labm')))}catch(e){trong=false}   /* v15.9.354: cho phép lồng trong Xưởng thực hành 3D (khung trên cùng vẫn phải là ứng dụng) */
 if(!trong){
  var chan=function(){document.documentElement.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Trợ lý Giáo viên</title></head><body style="margin:0;font:16px Arial,sans-serif;background:#0d1b2a;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:20px"><div>🔒 Mô phỏng chỉ xem trực tiếp trong ứng dụng <b>Trợ lý Giáo viên</b>.<br><br><a href="/" style="color:#7dd3fc">Mở trolygiaovienonline.vn</a></div></body>'};
  try{window.stop()}catch(e){}
  chan();document.addEventListener('DOMContentLoaded',chan);
  return}
 /* chặn mọi lệnh tải về (thẻ <a download>) và in */
 try{var goc=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.hasAttribute('download'))return;return goc.apply(this,arguments)}}catch(e){}
 try{window.print=function(){}}catch(e){}
 var css=document.createElement('style');
 css.textContent='#download14,#savevi,.plantlink,#full{display:none!important}@media print{body{display:none!important}}body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}textarea,input{-webkit-user-select:text;user-select:text}';
 (document.head||document.documentElement).appendChild(css);
 document.addEventListener('contextmenu',function(e){if(!(e.target&&/^(TEXTAREA|INPUT)$/.test(e.target.tagName)))e.preventDefault()},true);
 document.addEventListener('dragstart',function(e){e.preventDefault()},true);
 document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[download]');if(a){e.preventDefault();e.stopPropagation()}},true);
 document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase();
  if((e.ctrlKey||e.metaKey)&&['s','p','u'].indexOf(k)>=0){e.preventDefault();e.stopPropagation()}
  if(k==='f12'||((e.ctrlKey||e.metaKey)&&e.shiftKey&&['i','j','c'].indexOf(k)>=0)){e.preventDefault();e.stopPropagation()}},true);
 /* lời nhắc ghi chú: không còn "Tải về" */
 var sua=function(){var s=document.getElementById('savedvi');if(s&&/Tải về/.test(s.textContent))s.textContent='Ghi chú cá nhân lưu trên thiết bị này.'};
 try{new MutationObserver(sua).observe(document.documentElement,{childList:true,subtree:true,characterData:true})}catch(e){}
})();
