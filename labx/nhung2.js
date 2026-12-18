/* v15.9.290 – Mô phỏng Công nghệ (ChatGPT dựng, Claude ghép): chỉ xem trong ứng dụng Trợ lý Giáo viên.
   Mở thẳng địa chỉ → không hiện. Không in, không tải, không chia sẻ, không AR/VR; chặn chuột phải, kéo thả, Ctrl+S/P/U.
   Khác nhung.js: giữ nút "Ghi kết quả"/"Tiếp theo" (phiếu chỉ ghi trên màn hình, trong phiên). Cho phép trạm con lồng trong một mô phỏng. */
(function(){
 var trong=false,A=null;
 try{A=window.top;trong=window.top!==window.self&&A.location.origin===location.origin&&!!A.document.getElementById('labm')&&window.parent.location.origin===location.origin}catch(e){trong=false}
 if(!trong){
  var chan=function(){document.documentElement.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Trợ lý Giáo viên</title></head><body style="margin:0;font:16px Arial,sans-serif;background:#0d1b2a;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:20px"><div>🔒 Mô phỏng chỉ xem trực tiếp trong ứng dụng <b>Trợ lý Giáo viên</b>.<br><br><a href="/" style="color:#7dd3fc">Mở trolygiaovienonline.vn</a></div></body>'};
  try{window.stop()}catch(e){}
  chan();document.addEventListener('DOMContentLoaded',chan);return}
 /* trạm con lồng trong mô phỏng: chuyển quyền nạp dữ liệu kho từ ứng dụng xuống khung này */
 try{['tlgvLabSrc','tlgvKhoTok','TLGV_CFG'].forEach(function(k){if(A[k]&&!window[k])window[k]=A[k]})}catch(e){}
 try{var goc=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.hasAttribute('download'))return;return goc.apply(this,arguments)}}catch(e){}
 try{window.print=function(){}}catch(e){}
 try{if(navigator.share)navigator.share=function(){return Promise.reject(new Error('khong chia se'))}}catch(e){}
 try{var u=URL.createObjectURL;URL.createObjectURL=function(o){if(o&&o.type&&/csv|octet|zip|pdf|text\/plain|json/i.test(o.type))throw new Error('khong tai');return u.apply(URL,arguments)}}catch(e){}
 var css=document.createElement('style');
 css.textContent=[
  '#print,#paper,#ar,#vr,#xrnote,[onclick*="print"],a[download]{display:none!important}',
  '@media print{body{display:none!important}}',
  'body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}textarea,input,select{-webkit-user-select:text;user-select:text}',
  'canvas{touch-action:none}'
 ].join('');
 (document.head||document.documentElement).appendChild(css);
 document.addEventListener('contextmenu',function(e){if(!(e.target&&/^(TEXTAREA|INPUT)$/.test(e.target.tagName)))e.preventDefault()},true);
 document.addEventListener('dragstart',function(e){e.preventDefault()},true);
 document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[download],#print,#paper,[onclick*="print"]');if(a){e.preventDefault();e.stopImmediatePropagation()}
  var l=e.target&&e.target.closest&&e.target.closest('a[href^="http"]');if(l){l.target='_blank';l.rel='noopener noreferrer'}},true);
 document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase();
  if((e.ctrlKey||e.metaKey)&&['s','p','u'].indexOf(k)>=0){e.preventDefault();e.stopPropagation()}
  if(k==='f12'||((e.ctrlKey||e.metaKey)&&e.shiftKey&&['i','j','c'].indexOf(k)>=0)){e.preventDefault();e.stopPropagation()}},true);
})();
