/* RUNG CHUÔNG VÀNG: đổi mục Trò chơi → Rung Chuông Vàng; chế độ cả lớp / cá nhân; thang câu hỏi; cứu trợ; chuông vàng */
(function(){'use strict';
 const $=s=>document.querySelector(s),es=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const GG=()=>{try{return window.dtxG&&window.dtxG()}catch(e){return null}};
 let R=null;/* trạng thái lượt chơi Rung chuông vàng */
 const CSS=`#t-tc .rcv-hero{display:flex;align-items:center;gap:16px;background:linear-gradient(135deg,#29507a,#3d6f96 60%,#c9a24e);color:#fff;border-radius:18px;padding:18px 22px;margin-bottom:12px;box-shadow:0 8px 22px rgba(41,80,122,.22)}
 #t-tc .rcv-hero .chuong{font-size:56px;line-height:1;filter:drop-shadow(0 4px 10px rgba(0,0,0,.25));animation:rcvLac 2.6s ease-in-out infinite;transform-origin:50% 10%}@keyframes rcvLac{0%,100%{transform:rotate(0)}10%{transform:rotate(14deg)}20%{transform:rotate(-12deg)}30%{transform:rotate(8deg)}40%{transform:rotate(0)}}
 #t-tc .rcv-hero h2{margin:0;color:#fff;font-size:26px;letter-spacing:.5px}#t-tc .rcv-hero p{margin:4px 0 0;opacity:.92}
 #t-tc .rcv-mode{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin:6px 0 10px}#t-tc .rcv-mode button{text-align:left;border:2px solid #dbe4ee;background:#f8fafc;border-radius:14px;padding:12px 14px;cursor:pointer}
 #t-tc .rcv-mode button.on{border-color:#c9a24e;background:#fffaf0;box-shadow:0 0 0 3px rgba(201,162,78,.2)}#t-tc .rcv-mode b{display:block;font-size:16px;color:#29507a}#t-tc .rcv-mode small{color:#64748b}
 #t-tc .rcv-lop{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;margin-bottom:6px}#t-tc #g-go{background:linear-gradient(135deg,#c9a24e,#b7863a);border:0;color:#fff;font-weight:900;font-size:18px;padding:12px 26px;border-radius:14px;box-shadow:0 4px 0 #8a6427}
 #game.rcv{background:linear-gradient(165deg,#1f3a5a 0%,#2b5375 55%,#386b88 100%)!important;padding-right:230px}
 #game.rcv .go div{background:linear-gradient(#24476e,#1d3b5c)!important;border-color:#c9a24e!important}#game.rcv .go div.sel{background:linear-gradient(#d8b56a,#c49a45)!important;color:#1f2937!important}
 #game.rcv .go div.ok{background:#4f9a68!important}#game.rcv .go div.wrong{background:#8c5a5a!important}
 #rcv-thang{position:fixed;right:18px;top:84px;bottom:84px;width:200px;z-index:51;display:flex;flex-direction:column;gap:3px;overflow:auto;background:rgba(10,25,45,.35);border:1px solid rgba(201,162,78,.45);border-radius:16px;padding:10px}
 #rcv-thang .tg{display:flex;justify-content:space-between;align-items:center;padding:4px 10px;border-radius:999px;font-weight:700;font-size:14px;color:#cbd5e1}#rcv-thang .tg.moc{color:#f3d98b}#rcv-thang .tg.nay{background:linear-gradient(90deg,#c9a24e,#e2c27c);color:#1f2937}#rcv-thang .tg.qua{color:#86efac}#rcv-thang .tg.qua::after{content:'✓'}
 #rcv-thang .bell{text-align:center;font-size:34px;margin-bottom:4px}#rcv-thang .tt{text-align:center;font-size:13px;color:#e2e8f0;margin-bottom:6px;line-height:1.4}#rcv-thang .tt b{color:#f3d98b;font-size:20px}
 #rcv-thang .nut{display:flex;gap:4px;justify-content:center;flex-wrap:wrap;margin:4px 0}#rcv-thang .nut button{border:0;border-radius:10px;padding:5px 9px;font-weight:800;cursor:pointer;background:#e2e8f0;color:#1f2937}#rcv-thang .nut .ct{background:#f3d98b}
 #game .rcv-loai{margin-top:8px;font-size:.75em;display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}#game .rcv-loai input{width:70px;font-size:1em;text-align:center;border-radius:10px;border:0;padding:4px}
 #game .rcv-win{text-align:center}#game .rcv-win .big{font-size:clamp(90px,18vw,200px);animation:rcvLac 1.2s ease-in-out infinite;transform-origin:50% 10%;display:inline-block}#game .rcv-win h2{color:#f3d98b;font-size:clamp(28px,5vw,56px);margin:8px 0}
 @media (max-width:900px){#game.rcv{padding-right:16px}#rcv-thang{position:static;width:auto;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;max-height:none;order:-1;flex-shrink:0;overflow:visible;gap:6px;padding:6px 10px}#rcv-thang .tg:not(.nay){display:none}#rcv-thang .tt{margin:0;display:flex;gap:6px;align-items:center}#rcv-thang .tt br{display:none}#rcv-thang .tt b{font-size:16px}#rcv-thang .nut{margin:0}#rcv-thang .tg{padding:2px 7px;font-size:12px}#rcv-thang .bell{font-size:22px;margin:0}}`;
 /* ---- âm thanh chuông ---- */
 function chuong(){try{[1319,1568,2093,1568,2093,2637].forEach((f,i)=>setTimeout(()=>{try{gTone(f,.45,'sine',.22)}catch(e){}},i*180))}catch(e){}}
 /* ---- nội dung: lọc trùng, xếp từ dễ đến khó ---- */
 function chuanBo(pool){let p=pool;try{if(window.dtxLocCau)p=window.dtxLocCau(pool)}catch(e){}const d=it=>String(it.q).length+it.mc.join('').length*.6+(it.img?40:0);
  const s=p.map(it=>[d(it)+Math.random()*25,it]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);return s}
 /* ---- thang câu hỏi ---- */
 function veThang(){const G=GG();let el=$('#rcv-thang');if(!R||!G||!G.q){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='rcv-thang';$('#game').appendChild(el)}
  const n=G.q.length,moc=k=>(k+1)%5===0||k===n-1,lop=R.mode==='lop';
  el.innerHTML=`<div class="bell">🔔</div>${lop?`<div class="tt">Thí sinh còn lại<br><b>${R.con}</b> / ${R.tong}</div><div class="nut"><button type="button" data-rcv="-">− 1</button><button type="button" data-rcv="+">+ 1</button>${R.cuu?'<button type="button" class="ct" data-rcv="cuu" title="Đưa các bạn bị loại trở lại sàn thi (1 lần)">🚑 Cứu trợ</button>':''}</div>`:`<div class="tt">${R.song?'Đang thi đấu':'Đã dừng'}<br>${R.cuu?'🚑 Còn 1 quyền cứu trợ':'Đã dùng cứu trợ'}</div>`}`+
   Array.from({length:n},(_,k)=>n-1-k).map(k=>`<div class="tg${moc(k)?' moc':''}${k===G.i?' nay':''}${k<G.i?' qua':''}"><span>Câu ${k+1}</span><span>${k===n-1?'🔔':moc(k)?'⭐':''}</span></div>`).join('');
  el.onclick=e=>{const b=e.target.closest('[data-rcv]');if(!b)return;const k=b.dataset.rcv;if(k==='-')R.con=Math.max(0,R.con-1);else if(k==='+')R.con=Math.min(R.tong,R.con+1);else if(k==='cuu'&&R.cuu){R.cuu=0;R.con=R.tong;try{chuong()}catch(e2){}}veThang()}}
 /* ---- bọc các hàm của trò chơi ---- */
 function boc(){const need=['gStart','gShow','gReveal','gNext','gExit','gTaoPool'];if(!need.every(k=>typeof window[k]==='function'))return false;if(window.gStart._rcv)return true;
  const gs=window.gStart;window.gStart=function(){const mode=(document.querySelector('#t-tc .rcv-mode .on')||{}).dataset?.m||'lop';const tong=Math.max(1,+(($('#rcv-ts')||{}).value)||30);
   const gp=window.gTaoPool;window.gTaoPool=function(){const a=[...arguments];const muon=a[3];a[3]=Math.max(+muon||15,60);const r=gp.apply(this,a);try{r.pool=chuanBo(r.pool).slice(0,+muon||15)}catch(e){}return r};
   try{gs.apply(this,arguments)}finally{window.gTaoPool=gp}const G=GG();if(!G||!G.q||!G.q.length||G.dt)return;
   R={mode,tong,con:tong,cuu:1,song:true};$('#game').classList.add('rcv');$('#gm-pv').textContent='🔔 Rung Chuông Vàng · '+(G.mon||'')+' '+(G.lop||'')+' · '+(G.pv||'');veThang()};window.gStart._rcv=1;
  const gsh=window.gShow;window.gShow=function(){const r=gsh.apply(this,arguments);try{if(R)veThang()}catch(e){}return r};
  const grv=window.gReveal;window.gReveal=function(picked){const G=GG();const r=grv.apply(this,arguments);try{if(R&&G&&!G.dt){const q=G.q[G.i],dung=picked>=0&&q.mc[picked]===q.right,kq=$('#gm-kq');
     if(R.mode==='lop'){try{clearInterval(G.nx);G.nx=null;const d=$('#gm-dem');if(d)d.textContent=''}catch(e){}if(kq)kq.insertAdjacentHTML('beforeend',`<div class="rcv-loai">Số bạn bị loại ở câu này: <input type="number" min="0" max="${R.con}" value="0" id="rcv-n"><button type="button" class="btn" id="rcv-ok">Cập nhật</button><span>Còn lại: <b id="rcv-con">${R.con}</b> bạn</span></div>`);
      const ok=$('#rcv-ok');if(ok)ok.onclick=()=>{const v=Math.max(0,Math.min(R.con,+($('#rcv-n').value)||0));R.con-=v;const c=$('#rcv-con');if(c)c.textContent=R.con;ok.disabled=true;ok.textContent='Đã cập nhật';veThang()}}
     else if(!dung){if(R.cuu){if(kq)kq.insertAdjacentHTML('beforeend',`<div class="rcv-loai">Em đã trả lời chưa đúng. <button type="button" class="btn" id="rcv-cuu">🚑 Dùng quyền cứu trợ để thi tiếp</button><button type="button" class="btn sec" id="rcv-dung">Dừng cuộc thi</button></div>`);
       const t=$('#gm-tiep');if(t)t.style.display='none';try{clearInterval(G.nx);G.nx=null;const d=$('#gm-dem');if(d)d.textContent=''}catch(e){}
       $('#rcv-cuu').onclick=()=>{R.cuu=0;veThang();window.gNext()};$('#rcv-dung').onclick=()=>ketThua(G)}
      else{try{clearInterval(G.nx);G.nx=null}catch(e){}const t=$('#gm-tiep');if(t){t.textContent='Xem kết quả ▶';t.onclick=()=>ketThua(G)}const d=$('#gm-dem');if(d)d.textContent=''}}}}catch(e){console.warn(e)}return r};
  const gnx=window.gNext;window.gNext=function(){const G=GG();if(R&&G&&!G.dt&&G.i>=G.q.length-1){gnx.apply(this,arguments);thang(G);return}return gnx.apply(this,arguments)};
  const gex=window.gExit;window.gExit=function(){R=null;const el=$('#rcv-thang');if(el)el.remove();$('#game').classList.remove('rcv');return gex.apply(this,arguments)};
  try{$('#g-go').onclick=()=>window.gStart();$('#gm-next').onclick=()=>window.gNext()}catch(e){}
  return true}
 function ketThua(G){R.song=false;try{clearInterval(G.t);G.t=null;clearInterval(G.nx);G.nx=null;bgStop()}catch(e){}$('#gm-o').innerHTML='';const kq=$('#gm-kq');kq.className='gkq hide';kq.innerHTML='';$('#gm-t').textContent='';
  $('#gm-q').innerHTML=`<div class="rcv-win"><div class="big" style="animation:none">🔕</div><h2>Em dừng lại ở câu ${G.i+1}/${G.q.length}</h2><p style="font-size:.6em">Đã vượt qua ${G.i} câu. Ôn lại kiến thức và thử sức lần nữa nhé!</p><button type="button" class="btn" onclick="gStart()">🔁 Thi lại</button> <button type="button" class="btn sec" onclick="gExit()">🏠 Thoát</button></div>`;veThang()}
 function thang(G){$('#gm-q').innerHTML=`<div class="rcv-win"><div class="big">🔔</div><h2>RUNG CHUÔNG VÀNG!</h2><p style="font-size:.6em">${R.mode==='lop'?`Chúc mừng <b>${R.con}</b> bạn đã trụ vững đến câu cuối cùng!`:'Chúc mừng em đã vượt qua tất cả '+G.q.length+' câu hỏi!'}</p><button type="button" class="btn" onclick="gStart()">🔁 Chơi lượt mới</button> <button type="button" class="btn sec" onclick="gExit()">🏠 Thoát</button></div>`;chuong();try{window.dtPhaoGiay&&dtPhaoGiay()}catch(e){}veThang()}
 /* ---- giao diện mục chuẩn bị ---- */
 function dungGD(){const sec=$('#t-tc');if(!sec)return false;if($('#t-tc .rcv-hero'))return true;const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  const card=sec.querySelector('.card'),h2=card&&card.querySelector('h2'),note=h2&&h2.nextElementSibling;if(!card)return false;
  if(h2)h2.remove();if(note&&note.classList.contains('note')){note.innerHTML='Câu hỏi hiện chữ to toàn màn hình, có nhạc nền, đọc câu hỏi, đồng hồ tự chạy. Phím tắt: <b>1–4</b> chọn đáp án · <b>Cách</b> tạm dừng/chạy giờ · <b>Enter</b> hiện đáp án · <b>→</b> câu tiếp · <b>Esc</b> thoát.'}
  card.insertAdjacentHTML('afterbegin',`<div class="rcv-hero"><div class="chuong">🔔</div><div><h2>Rung Chuông Vàng</h2><p>Trả lời đúng để ở lại sàn thi – bạn nào trụ vững tới câu cuối sẽ được rung chuông vàng! Câu hỏi bám đúng phần đang học, xếp từ dễ đến khó, không lặp câu giống nhau.</p></div></div>
   <div class="rcv-mode"><button type="button" class="on" data-m="lop"><b>👩‍🏫 Cả lớp cùng chơi</b><small>Giáo viên trình chiếu; học sinh ghi đáp án lên bảng con. Sau mỗi câu nhập số bạn bị loại, có 1 lần cứu trợ đưa các bạn trở lại.</small></button><button type="button" data-m="canhan"><b>🧒 Cá nhân tự chơi</b><small>Trả lời sai là dừng cuộc thi – được 1 quyền cứu trợ. Vượt qua câu cuối để rung chuông vàng.</small></button></div>
   <div class="rcv-lop" id="rcv-lopw"><label>Số thí sinh tham gia<input id="rcv-ts" type="number" min="1" max="200" value="30" style="width:110px"></label></div>`);
  card.querySelector('.rcv-mode').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;card.querySelectorAll('.rcv-mode button').forEach(x=>x.classList.toggle('on',x===b));$('#rcv-lopw').style.display=b.dataset.m==='lop'?'':'none';try{localStorage.setItem('rcvMode',b.dataset.m)}catch(_){}});
  try{const m=localStorage.getItem('rcvMode');if(m){const b=card.querySelector(`.rcv-mode [data-m="${m}"]`);b&&b.click()}}catch(_){}
  const go=$('#g-go');if(go)go.textContent='🔔 BẮT ĐẦU RUNG CHUÔNG VÀNG';
  const nb=document.querySelector('#nav button[data-t="tc"]');if(nb){nb.textContent='🔔 Rung Chuông Vàng';try{window.navXep&&navXep()}catch(e){}}return true}
 (function thu(n){let a=false,b=false;try{a=boc();b=dungGD()}catch(e){}if(!a||!b)setTimeout(()=>thu(n+1),n<60?500:2000)})(0);
 document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-t="tc"],[data-go="tc"]');if(b)setTimeout(()=>{try{boc();dungGD()}catch(_){}},120)},true);
})();
