/* v15.9.264 – NẠP DỮ LIỆU MÔ PHỎNG TỪ MÁY CHỦ KHO (chỉ người đã đăng nhập / dùng thử).
   Dữ liệu cảnh (@...) không còn để công khai trên web tĩnh; tải qua máy chủ kho kèm mã phiên của ứng dụng. */
(function(){var me=document.currentScript,ds=(me.getAttribute('data-ds')||'').split(',').filter(Boolean),v=me.getAttribute('data-v')||'1',P=window.parent,i=0;
 function loi(m){var d=document.createElement('div');d.style.cssText='padding:18px;margin:12px;border-radius:12px;font:16px Arial,sans-serif;background:#fff7e6;color:#7c2d12;border:1px solid #f0b27a;text-align:center';d.innerHTML=m;(document.body||document.documentElement).insertBefore(d,(document.body||document.documentElement).firstChild)}
 function chay(t){var s=document.createElement('script');s.textContent=t;document.body.appendChild(s)}
 function tiep(){if(i>=ds.length)return;var x=ds[i++];
  if(x.charAt(0)==='@'){var f=x.slice(1),src=null,tok='',base='';
   try{if(P.tlgvLabSrc)src=P.tlgvLabSrc(f);tok=P.tlgvKhoTok?P.tlgvKhoTok():'';base=String((P.TLGV_CFG||{}).KHO_URL||'').replace(/\/+$/,'')}catch(e){}
   var url=src||(base+'/lab?f='+encodeURIComponent(f)+'&v='+v);
   if(!src&&!tok){loi('🔒 Cần đăng nhập (hoặc bấm <b>Dùng thử</b>) để xem mô phỏng.');return}
   fetch(url,{headers:src?{}:{'x-tlgv-token':tok}}).then(function(r){if(r.status===401)throw new Error('dn');if(!r.ok)throw new Error('http '+r.status);return r.text()})
    .then(function(t){chay(t);tiep()})
    .catch(function(e){loi(e.message==='dn'?'🔒 Phiên đăng nhập đã hết – hãy đăng nhập lại để xem mô phỏng.':'Không tải được mô phỏng (mạng yếu hoặc máy chủ bận). Hãy đóng và mở lại.')});
  }else{var s=document.createElement('script');s.src=x;s.onload=tiep;s.onerror=function(){loi('Không tải được tệp mô phỏng – hãy mở lại.')};document.body.appendChild(s)}}
 if(document.body)tiep();else document.addEventListener('DOMContentLoaded',tiep)})();
