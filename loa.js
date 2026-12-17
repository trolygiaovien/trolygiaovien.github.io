/* v15.9.239: MỌI NÚT LOA (🔊 Đọc / Nghe) đều BẤM LẠI ĐỂ TẮT TIẾNG.
   - Bấm loa → đọc; trong lúc đang đọc nút đổi màu, hiện "🔇 Tắt"; bấm lần nữa → dừng ngay (giọng máy và tệp âm thanh).
   - Bấm loa khác khi đang đọc → dừng cái cũ, đọc cái mới. Áp dụng cả trong slide / bài giảng điện tử / bài học ở nhà. */
(function(){
 function LOA(){
  if(window.__loaOK)return;window.__loaOK=1;
  var laLoa=function(b){if(!b||!b.closest||b.closest('#nav'))return false;var t=(b.textContent||'').trim(),ti=b.getAttribute('title')||'';
   if(/🎤/.test(t)||b.getAttribute('data-t'))return false;return /🔊|🔈|🔉/.test(t)||/^(đọc|nghe)/i.test(ti)||(b.className||'').toString().indexOf('bdmp-doc')>=0};
  var AU=[];try{var op=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(AU.indexOf(this)<0)AU.push(this);return op.apply(this,arguments)}}catch(e){}
  var dangPhat=function(){try{if(speechSynthesis.speaking||speechSynthesis.pending)return true}catch(e){}for(var i=0;i<AU.length;i++){var a=AU[i];if(a.tagName!=='VIDEO'&&!a.paused&&!a.ended)return true}return false};
  var tat=function(){try{speechSynthesis.cancel()}catch(e){}AU.forEach(function(a){try{if(a.tagName!=='VIDEO')a.pause()}catch(e){}})};
  var st=document.createElement('style');st.textContent='.loa-on{background:#fee2e2!important;border-color:#ef4444!important;color:#b91c1c!important}.loa-on::after{content:" 🔇 Tắt";font-size:.85em;font-weight:700}';(document.head||document.documentElement).appendChild(st);
  var nut=null,tiGoc='';
  var dat=function(b,on){if(!b)return;if(on){if(!b.classList.contains('loa-on')){tiGoc=b.getAttribute('title')||'';b.setAttribute('title','Đang đọc – bấm để tắt tiếng')}b.classList.add('loa-on')}else{if(b.classList.contains('loa-on'))b.setAttribute('title',tiGoc);b.classList.remove('loa-on')}};
  document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('button,[role=button]');if(!laLoa(b))return;
   if(nut===b&&(dangPhat()||b.classList.contains('loa-on'))){e.preventDefault();e.stopImmediatePropagation();tat();dat(b,false);nut=null;return}
   if(dangPhat())tat();if(nut&&nut!==b)dat(nut,false);nut=b;var k=0;(function cho(){if(dangPhat())dat(b,true);else if(++k<12)setTimeout(cho,150)})()},true);
  setInterval(function(){if(nut&&nut.classList.contains('loa-on')&&!dangPhat()){dat(nut,false);nut=null}},500);
 }
 LOA();
 /* nhúng vào khung trình chiếu (slide, bài giảng điện tử, bài học ở nhà) */
 var SC='<script>('+LOA.toString()+')()<\/script>';
 function boc(){var B=window.TLGV_BV;if(!B)return false;if(B._loa)return true;var g=B.xemHTML;B.xemHTML=function(doc,td){return g.call(this,String(doc).replace(/<\/body>/i,SC+'</body>'),td)};B._loa=1;return true}
 (function thu(n){if(!boc()&&n<60)setTimeout(function(){thu(n+1)},500)})(0);
})();
