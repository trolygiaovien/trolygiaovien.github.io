/* v15.9.205: BÀI GIẢNG TƯƠNG TÁC THEO CẢNH (tự thiết kế – nội dung, hình vẽ do hệ thống tự soạn theo SGK Kết nối tri thức)
   Mỗi bài = chuỗi cảnh: Khám phá → Hoạt động 1…n → Ghi nhớ → Luyện tập, có bạn nhỏ dẫn dắt, phản hồi từng bước, sao thưởng.
   Kiểu hoạt động: keo (kéo điểm tới đích), cap (chọn cặp trên hình), nhieu (chọn nhiều rồi Kiểm tra), tim (tìm trong tranh), ghinho, luyentap.
   Thêm bài mới: TLGV_BGTT.them({id,ten,mon,lop,bai,thoiGian,muctieu:[...],canh:[...]}) */
(function(){'use strict';
 const DS=[];const ESC=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const st=document.createElement('style');st.textContent=`
#bgtt{position:fixed;inset:0;z-index:10050;background:rgba(9,30,28,.72);display:flex;align-items:center;justify-content:center;padding:10px}
#bgtt .bg-k{background:#fff;border-radius:18px;width:min(1080px,100%);max-height:98vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.4)}
#bgtt:fullscreen{padding:0}#bgtt:fullscreen .bg-k{width:100%;height:100vh;max-height:none;border-radius:0}
#bgtt .bg-dau{display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:3px solid #0f766e;background:linear-gradient(90deg,#f0fdfa,#fff)}
#bgtt .bg-dau .bg-mon{font-size:11px;font-weight:800;color:#0f766e;letter-spacing:.08em;text-transform:uppercase}#bgtt .bg-dau h3{margin:0;font-size:19px;color:#134e4a}
#bgtt .bg-dau .bg-nut{margin-left:auto;display:flex;gap:6px}#bgtt .bg-dau button{border:1.5px solid #cbd5e1;background:#fff;border-radius:10px;padding:6px 12px;font-weight:700;cursor:pointer;font-size:13px}
#bgtt .bg-sao{font-weight:800;color:#b45309;background:#fef3c7;border-radius:999px;padding:4px 10px;font-size:13px}
#bgtt .bg-san{position:relative;flex:1;min-height:0;overflow:auto;background:linear-gradient(#f8fafc 1px,transparent 1px) 0 0/22px 22px,linear-gradient(90deg,#f1f5f9 1px,#fbfdfd 1px) 0 0/22px 22px;padding:12px 14px 10px}
#bgtt .bg-tieude{text-align:center;margin:0 auto 8px;max-width:640px;background:#fff;border:2px solid #0f766e;border-radius:14px;padding:6px 14px;font-weight:800;font-size:16.5px;color:#134e4a;box-shadow:0 3px 0 #0f766e33}
#bgtt .bg-vung{display:flex;gap:12px;align-items:flex-start}
#bgtt .bg-ban{flex:0 0 150px;display:flex;flex-direction:column;align-items:center;gap:6px}#bgtt .bg-av{font-size:64px;line-height:1;filter:drop-shadow(0 6px 6px rgba(0,0,0,.18))}
#bgtt .bg-loi{background:#fff;border:2px solid #134e4a;border-radius:14px;padding:8px 10px;font-weight:700;font-size:14px;color:#1f2d2b;position:relative}
#bgtt .bg-loi:after{content:'';position:absolute;left:50%;bottom:-9px;width:14px;height:14px;background:#fff;border-right:2px solid #134e4a;border-bottom:2px solid #134e4a;transform:translateX(-50%) rotate(45deg)}
#bgtt .bg-hinh{flex:1;min-width:0;text-align:center}#bgtt .bg-hinh svg{max-width:100%;height:auto;touch-action:none;user-select:none}
#bgtt .bg-pb{margin:8px auto 0;max-width:640px;border-radius:12px;padding:8px 12px;font-weight:700;font-size:14.5px;text-align:center;display:none}
#bgtt .bg-pb.on{display:block}#bgtt .bg-pb.tot{background:#dcfce7;color:#14532d;border:1.5px solid #86efac}#bgtt .bg-pb.sai{background:#fee2e2;color:#7f1d1d;border:1.5px solid #fca5a5}#bgtt .bg-pb.tt{background:#fef9c3;color:#713f12;border:1.5px solid #fde047}
#bgtt .bg-phan{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:0 0 6px}#bgtt .bg-phan button{border:1.5px solid #0f766e;background:#fff;color:#0f766e;border-radius:10px;padding:5px 12px;font-weight:700;cursor:pointer}#bgtt .bg-phan button.on{background:#0f766e;color:#fff}#bgtt .bg-phan button.xong:after{content:' ✓'}
#bgtt .bg-o{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:4px 0 8px}#bgtt .bg-o span{min-width:92px;border:2px dashed #94a3b8;border-radius:10px;padding:4px 10px;font-weight:800;color:#64748b;background:#fff}#bgtt .bg-o span.ok{border-style:solid;border-color:#16a34a;color:#166534;background:#dcfce7}
#bgtt .bg-cd{display:flex;gap:8px;justify-content:center;margin-top:8px}#bgtt .bg-cd button{border:0;border-radius:10px;padding:8px 16px;font-weight:800;cursor:pointer;background:#0f766e;color:#fff;box-shadow:0 3px 0 #0b4f49}#bgtt .bg-cd button.phu{background:#fff;color:#0f766e;border:1.5px solid #0f766e;box-shadow:none}
#bgtt [data-sel]{cursor:pointer}#bgtt [data-sel]:hover .vien{stroke:#f59e0b}#bgtt .chon .vien{stroke:#f59e0b!important;stroke-width:6!important}#bgtt .dung .vien{stroke:#16a34a!important;stroke-width:6!important}#bgtt .rung{animation:bgRung .4s}
@keyframes bgRung{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
#bgtt .bg-chan{display:flex;align-items:center;gap:6px;padding:8px 12px;border-top:1px solid #e2e8f0;background:#fff;overflow-x:auto}
#bgtt .bg-chan .bg-b{border:1.5px solid #cbd5e1;background:#fff;border-radius:999px;padding:5px 12px 5px 6px;font-weight:700;font-size:13px;white-space:nowrap;cursor:pointer;display:flex;align-items:center;gap:6px;color:#334155}
#bgtt .bg-chan .bg-b i{font-style:normal;width:22px;height:22px;border-radius:50%;background:#e2e8f0;display:flex;align-items:center;justify-content:center;font-size:12px}
#bgtt .bg-chan .bg-b.on{background:#134e4a;color:#fff;border-color:#134e4a}#bgtt .bg-chan .bg-b.on i{background:#fff;color:#134e4a}#bgtt .bg-chan .bg-b.xong i{background:#22c55e;color:#fff}
#bgtt .bg-chan .bg-dh{margin-left:auto;display:flex;gap:6px}#bgtt .bg-chan .bg-dh button{border:1.5px solid #134e4a;border-radius:10px;padding:6px 14px;font-weight:800;cursor:pointer;background:#fff;color:#134e4a}#bgtt .bg-chan .bg-dh .tiep{background:#134e4a;color:#fff}
#bgtt .bg-the{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;max-width:820px;margin:0 auto}#bgtt .bg-the>div{background:#fff;border:2px solid #fca5a5;border-radius:14px;padding:10px;box-shadow:0 4px 0 #fecaca}#bgtt .bg-the b{color:#b91c1c}
#bgtt .bg-vd{max-width:820px;margin:10px auto 0;background:#fef3c7;border-radius:12px;padding:8px 12px;font-weight:600;color:#78350f}
#bgtt .bg-lt{max-width:760px;margin:0 auto}#bgtt .bg-c{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:8px 10px;margin:8px 0}#bgtt .bg-c .q{font-weight:700;margin-bottom:6px}
#bgtt .bg-c .o{display:grid;grid-template-columns:1fr 1fr;gap:6px}#bgtt .bg-c .o button{text-align:left;border:1.5px solid #cbd5e1;background:#fff;border-radius:10px;padding:7px 10px;cursor:pointer;font-size:14px}#bgtt .bg-c .o button.ok{background:#dcfce7;border-color:#16a34a}#bgtt .bg-c .o button.sai{background:#fee2e2;border-color:#dc2626}
#bgtt .bg-het{text-align:center;padding:20px}#bgtt .bg-het .lon{font-size:54px}#bgtt .bg-het h2{color:#134e4a;margin:6px 0}
@media (max-width:700px){#bgtt .bg-chan{flex-wrap:wrap}#bgtt .bg-chan .bg-dh{width:100%;justify-content:space-between;margin-left:0}#bgtt .bg-chan .bg-dh button{flex:1}#bgtt .bg-dau{flex-wrap:wrap}#bgtt .bg-dau .bg-nut{margin-left:0}#bgtt .bg-san{padding:8px}}
@media (max-width:700px){#bgtt .bg-vung{flex-direction:column;align-items:stretch}#bgtt .bg-ban{flex-direction:row;flex-basis:auto}#bgtt .bg-av{font-size:42px}#bgtt .bg-loi:after{display:none}#bgtt .bg-c .o{grid-template-columns:1fr}}`;
 document.head.appendChild(st);
 /* ---------- tiện ích vẽ ---------- */
 const L=(x1,y1,x2,y2,m,w,ex)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${m||'#334155'}" stroke-width="${w||3}" stroke-linecap="round" ${ex||''}/>`;
 const T=(x,y,s,o)=>`<text x="${x}" y="${y}" font-size="${(o&&o.fs)||17}" font-weight="700" fill="${(o&&o.m)||'#1e293b'}" text-anchor="${(o&&o.a)||'middle'}" font-family="Arial">${s}</text>`;
 const D=(x,y,r,m)=>`<circle cx="${x}" cy="${y}" r="${r||4}" fill="${m||'#1e293b'}"/>`;
 /* đoạn chọn được: nét hiện + vùng bấm rộng */
 const S=(id,x1,y1,x2,y2,m)=>`<g data-sel="${id}">${L(x1,y1,x2,y2,'transparent',22)}${L(x1,y1,x2,y2,m||'#334155',4,'class="vien"')}</g>`;
 /* ---------- mở bài ---------- */
 function mo(id){const B=DS.find(x=>x.id===id);if(!B)return false;const cu=document.getElementById('bgtt');if(cu)cu.remove();
  const md=document.createElement('div');md.id='bgtt';md.className='noprint';const t0=Date.now();let k=0,sao=0;const xong=new Set();
  md.innerHTML=`<div class="bg-k"><div class="bg-dau"><div><div class="bg-mon">${ESC(B.mon)} ${ESC(B.lop)} · ${ESC(B.bai||'')}</div><h3>${ESC(B.ten)}</h3></div><span class="bg-nut"><span class="bg-sao">⭐ 0</span><button type="button" data-a="doc" title="Đọc to">🔊</button><button type="button" data-a="fs">⛶ Trình chiếu</button><button type="button" data-a="dong">✕ Đóng</button></span></div><div class="bg-san"></div><div class="bg-chan"></div></div>`;
  document.body.appendChild(md);const san=md.querySelector('.bg-san'),chan=md.querySelector('.bg-chan');
  const veChan=()=>{chan.innerHTML=B.canh.map((c,i)=>`<button type="button" class="bg-b${i===k?' on':''}${xong.has(i)?' xong':''}" data-k="${i}"><i>${xong.has(i)?'✓':i+1}</i>${ESC(c.nhan||c.loai)}</button>`).join('')+`<span class="bg-dh"><button type="button" data-a="truoc">Trước</button><button type="button" class="tiep" data-a="tiep">${k<B.canh.length-1?'Tiếp ›':'Kết thúc'}</button></span>`;const on=chan.querySelector('.on');on&&on.scrollIntoView({block:'nearest',inline:'center'})};
  const thuong=n=>{sao+=n;md.querySelector('.bg-sao').textContent='⭐ '+sao;try{typeof sndRight==='function'&&sndRight()}catch(e){}};
  const hoanThanh=()=>{if(!xong.has(k)){xong.add(k);thuong(1)}veChan()};
  const loi=s=>{const e=san.querySelector('.bg-loi');if(e)e.innerHTML=s};
  const pb=(s,kieu)=>{const e=san.querySelector('.bg-pb');if(!e)return;e.className='bg-pb on '+(kieu||'tt');e.innerHTML=s};
  const khung=(c,hinh,duoi)=>`${c.tieuDe?`<div class="bg-tieude">${c.tieuDe}</div>`:''}<div class="bg-vung"><div class="bg-ban"><div class="bg-loi">${c.loi||''}</div><div class="bg-av">${B.ban||'👧'}</div></div><div class="bg-hinh">${hinh}</div></div><div class="bg-pb"></div>${duoi||''}`;
  function canh(i){k=i;const c=B.canh[i];veChan();try{speechSynthesis.cancel()}catch(e){}
   (LOAI[c.loai]||LOAI.ghinho)(c)}
  const LOAI={
   /* kéo các nút tới đích (theo trục x hoặc y) */
   keo(c){const p={};c.nut.forEach(n=>p[n.id]=n.truc==='y'?n.y:n.x);const W=c.W||700,H=c.H||330;
    const ve=()=>{let s=c.ve(p);c.nut.forEach(n=>{const x=n.truc==='y'?n.x:p[n.id],y=n.truc==='y'?p[n.id]:n.y,dat=Math.abs(p[n.id]-n.dich)<8;s+=`<circle data-n="${n.id}" cx="${x}" cy="${y}" r="11" fill="${dat?'#22c55e':'#fde047'}" stroke="#a16207" stroke-width="3" style="cursor:grab"/>`});return s};
    san.innerHTML=khung(c,`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${ve()}</svg>`);const g=san.querySelector('svg');let keo=null;
    const ve2=()=>{g.innerHTML=ve();const d=c.nut.filter(n=>Math.abs(p[n.id]-n.dich)<8).length;if(d===c.nut.length){loi(c.xong);pb(c.ketLuan||c.xong,'tot');hoanThanh()}else if(d)pb(c.tienDo?c.tienDo(d,c.nut.length):('Đã xong '+d+'/'+c.nut.length+'.'),'tt')};
    const toaDo=e=>{const r=g.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
    g.addEventListener('pointerdown',e=>{const id=e.target.getAttribute&&e.target.getAttribute('data-n');if(!id)return;keo=c.nut.find(n=>n.id===id);try{g.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
    g.addEventListener('pointermove',e=>{if(!keo)return;const [x,y]=toaDo(e),v=keo.truc==='y'?y:x;const lo=Math.min(keo.dich,keo.truc==='y'?keo.y:keo.x),hi=Math.max(keo.dich,keo.truc==='y'?keo.y:keo.x);p[keo.id]=Math.max(lo,Math.min(hi,v));ve2()});
    const tha=()=>{keo=null};g.addEventListener('pointerup',tha);g.addEventListener('pointercancel',tha)},
   /* chọn cặp: bấm lần lượt 2 đoạn; đúng thì điền vào ô */
   cap(c){let pi=0;const tt=c.phan.map(()=>({tim:[]}));
    const ve=()=>{const P=c.phan[pi],T0=tt[pi];san.innerHTML=khung(c,`${c.phan.length>1?`<div class="bg-phan">${c.phan.map((x,j)=>`<button type="button" data-p="${j}" class="${j===pi?'on':''} ${tt[j].tim.length>=x.dung.length?'xong':''}">${ESC(x.nhan)}</button>`).join('')}</div>`:''}<div class="bg-o">${P.dung.map((d,j)=>`<span class="${T0.tim[j]?'ok':''}">${T0.tim[j]?ESC(T0.tim[j].join(' '+(c.ki||'//')+' ')):'… '+(c.ki||'//')+' …'}</span>`).join('')}</div><svg viewBox="0 0 ${P.W||600} ${P.H||300}" width="${P.W||600}" height="${P.H||300}">${P.ve()}</svg>`);
     const g=san.querySelector('svg');T0.tim.forEach(cp=>cp.forEach(id=>{const e=g.querySelector(`[data-sel="${id}"]`);e&&e.classList.add('dung')}));let chon=[];
     san.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{pi=+b.dataset.p;ve()});
     g.addEventListener('click',e=>{const el=e.target.closest('[data-sel]');if(!el)return;const id=el.getAttribute('data-sel');if(chon.includes(id)){chon=chon.filter(x=>x!==id);el.classList.remove('chon');return}chon.push(id);el.classList.add('chon');
      if(chon.length<2)return;const key=[...chon].sort().join('|'),j=P.dung.findIndex(d=>[...d].sort().join('|')===key);
      if(j>=0&&!T0.tim.some(x=>[...x].sort().join('|')===key)){T0.tim[j]=P.dung[j];thuong(0);const all=tt.every((t,q)=>t.tim.filter(Boolean).length>=c.phan[q].dung.length);if(T0.tim.filter(Boolean).length>=P.dung.length){if(all){ve();loi(c.xong);pb(c.ketLuan||c.xong,'tot');hoanThanh()}else{ve();pb('✅ Đúng rồi! Xong phần này – em chọn tiếp phần còn lại nhé.','tot')}}else{ve();pb('✅ Đúng! '+P.dung[j].join(' '+(c.ki||'//')+' ')+'. Tìm tiếp cặp nữa nhé.','tot')}}
      else{g.querySelectorAll('.chon').forEach(x=>{x.classList.remove('chon');x.classList.add('rung');setTimeout(()=>x.classList.remove('rung'),400)});pb(j>=0?'Cặp này em tìm được rồi, tìm cặp khác nhé.':(c.saiLoi||'Hai cạnh này chưa đúng. Em quan sát lại nhé!'),'sai')}chon=[]})};ve()},
   /* chọn nhiều rồi Kiểm tra */
   nhieu(c){const W=c.W||600,H=c.H||300;san.innerHTML=khung(c,`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${c.ve()}</svg>`,`<div class="bg-cd"><button type="button" data-a="kt">Kiểm tra</button><button type="button" class="phu" data-a="bo">Bỏ chọn</button></div>`);
    const g=san.querySelector('svg');g.addEventListener('click',e=>{const el=e.target.closest('[data-sel]');if(el)el.classList.toggle('chon')});
    san.querySelector('[data-a="bo"]').onclick=()=>g.querySelectorAll('.chon').forEach(x=>x.classList.remove('chon'));
    san.querySelector('[data-a="kt"]').onclick=()=>{const ch=[...g.querySelectorAll('.chon')].map(x=>x.getAttribute('data-sel')).sort().join('|');if(!ch)return pb('Em chưa chọn cạnh nào.','tt');
     if(ch===[...c.dung].sort().join('|')){g.querySelectorAll('.chon').forEach(x=>{x.classList.remove('chon');x.classList.add('dung')});loi(c.xong);pb(c.ketLuan||c.xong,'tot');hoanThanh()}else pb(c.saiLoi||'Chưa đúng, em xem lại nhé.','sai')}},
   /* tìm trong tranh */
   tim(c){const W=c.W||760,H=c.H||400,thay=new Set();san.innerHTML=khung(c,`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${c.ve()}</svg>`);const g=san.querySelector('svg');pb('Đã tìm được 0/'+c.dung.length+' vị trí.','tt');
    g.addEventListener('click',e=>{const el=e.target.closest('[data-sel]');if(!el)return;const id=el.getAttribute('data-sel');
     if(c.dung.includes(id)){if(thay.has(id))return;thay.add(id);el.classList.add('dung');pb('✅ '+(c.giai&&c.giai[id]||'Đúng rồi!')+' — đã tìm '+thay.size+'/'+c.dung.length+'.','tot');thuong(0);if(thay.size===c.dung.length){loi(c.xong);hoanThanh();pb('🎉 '+c.xong,'tot')}}
     else{el.classList.add('rung');setTimeout(()=>el.classList.remove('rung'),400);pb('🤔 '+(c.giai&&c.giai[id]||'Chỗ này chưa đúng, em thử chỗ khác nhé.'),'sai')}})},
   ghinho(c){san.innerHTML=`${c.tieuDe?`<div class="bg-tieude">${c.tieuDe}</div>`:''}<div class="bg-the">${c.the.map((t,i)=>`<div><div style="font-weight:800;color:#b91c1c">${i+1}</div><div style="text-align:center">${t.hinh?`<svg viewBox="0 0 260 110" width="260" height="110">${t.hinh}</svg>`:''}</div><div style="text-align:center;font-weight:700">${t.chu}</div></div>`).join('')}</div>${c.viDu?`<div class="bg-vd">💡 ${c.viDu}</div>`:''}`;hoanThanh()},
   luyentap(c){san.innerHTML='<div class="bg-tieude">✏️ Luyện tập</div><div class="bg-lt"><p class="note">⏳ Đang lấy câu hỏi của bài…</p></div>';const lt=san.querySelector('.bg-lt');let lan=0;
    const lay=()=>{let Q=[];try{Q=(window.mpCauHoiBai?mpCauHoiBai(B.lop,B.mon,B.bai,c.so||5):[])}catch(e){}if(!Q.length&&lan++<2)return setTimeout(lay,1500);if(!Q.length){lt.innerHTML='<p class="note">Chưa có câu luyện tập trong kho cho bài này.</p>';hoanThanh();return}
     const KQ=[];lt.innerHTML=Q.map((q,i)=>`<div class="bg-c" data-i="${i}"><div class="q">Câu ${i+1}. ${ESC(q.q)}</div>${q.img?'<div style="text-align:center">'+q.img+'</div>':''}<div class="o">${q.mc.map((o,j)=>`<button type="button" data-j="${j}">${'ABCD'[j]}. ${ESC(o)}</button>`).join('')}</div><div class="fb"></div></div>`).join('')+'<div class="bg-tong"></div>';
     lt.querySelectorAll('.bg-c').forEach(cc=>cc.querySelectorAll('.o button').forEach(b=>b.onclick=()=>{if(cc.dataset.x)return;cc.dataset.x=1;const q=Q[+cc.dataset.i],ok=q.mc[+b.dataset.j]===q.right;KQ[+cc.dataset.i]=ok;cc.querySelectorAll('.o button').forEach((x,j)=>{if(q.mc[j]===q.right)x.classList.add('ok');else if(x===b)x.classList.add('sai')});cc.querySelector('.fb').innerHTML=ok?'✅ Chính xác!':'❌ Đáp án: <b>'+ESC(q.right)+'</b>';try{ok?sndRight():sndWrong()}catch(e){}if(ok)thuong(1);
      if(KQ.filter(x=>x!==undefined).length===Q.length){const d=KQ.filter(Boolean).length,diem=Math.round(d/Q.length*100)/10;lt.querySelector('.bg-tong').innerHTML=`<div class="bg-pb on tot" style="display:block">🏁 Em đúng ${d}/${Q.length} câu · ${String(diem).replace('.',',')} điểm</div>`;hoanThanh();
       try{const tag=window.conTag?conTag(B.lop):{};const h=store.get('ltHist',[])||[];h.unshift(Object.assign({t:Date.now(),lop:+B.lop,mon:B.mon,loai:'bgtt',cd:'Bài giảng: '+B.ten,n:Q.length,dung:d,diem,ct:Q.map((q,i)=>({cd:q._cd||B.ten,ok:KQ[i]?'y':'n'}))},tag));store.set('ltHist',h.slice(0,300))}catch(e){}}}))};lay()}};
  function ketThuc(){const phut=Math.max(1,Math.round((Date.now()-t0)/60000));chan.querySelectorAll('.bg-b').forEach(b=>b.classList.remove('on'));
   san.innerHTML=`<div class="bg-het"><div class="lon">🏆</div><h2>Hoàn thành bài: ${ESC(B.ten)}</h2><p>Em đã làm <b>${xong.size}/${B.canh.length}</b> hoạt động · nhận <b>⭐ ${sao}</b> sao · khoảng ${phut} phút.</p>${B.muctieu?`<p>🎯 Em đã: ${B.muctieu.map(ESC).join('; ')}.</p>`:''}<div class="bg-cd"><button type="button" data-a="lai">🔁 Học lại từ đầu</button><button type="button" class="phu" data-a="dong">Đóng</button></div></div>`;try{typeof dtPhaoGiay==='function'&&dtPhaoGiay()}catch(e){}}
  md.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-k]');if(!b){if(e.target===md){}return}
   if(b.dataset.k!=null){canh(+b.dataset.k);return}const a=b.dataset.a;
   if(a==='dong'){try{document.fullscreenElement&&document.exitFullscreen()}catch(_){}try{speechSynthesis.cancel()}catch(_){}md.remove()}
   else if(a==='fs'){try{document.fullscreenElement?document.exitFullscreen():md.requestFullscreen()}catch(_){}}
   else if(a==='tiep'){if(k<B.canh.length-1)canh(k+1);else ketThuc()}else if(a==='truoc'){if(k>0)canh(k-1)}
   else if(a==='lai'){xong.clear();sao=0;md.querySelector('.bg-sao').textContent='⭐ 0';canh(0)}
   else if(a==='doc'){const c=B.canh[k],t=String((c.tieuDe||'')+'. '+(c.loi||'')).replace(/<[^>]+>/g,' ');try{if(typeof docSongNgu==='function')docSongNgu(t);else{const u=new SpeechSynthesisUtterance(t);u.lang='vi-VN';speechSynthesis.cancel();speechSynthesis.speak(u)}}catch(_){}}});
  canh(0);return true}
 /* ======================= NỘI DUNG BÀI (tự soạn) ======================= */
 /* hình chữ nhật dùng chung */
 const HCN=(o)=>{const [ax,ay,bx,cy]=o||[180,70,420,230];return {A:[ax,ay],B:[bx,ay],C:[bx,cy],D:[ax,cy]}};
 /* tranh "góc phố" tự vẽ: các đồ vật có thể chọn */
 function tranh(){const s=[];s.push(`<rect width="760" height="400" fill="#e0f2fe"/><rect y="300" width="760" height="100" fill="#bbf7d0"/><circle cx="690" cy="60" r="32" fill="#fde047"/>`);
  /* nhà mái tam giác */
  s.push(`<g data-sel="mai"><polygon points="40,170 130,95 220,170" fill="#fca5a5" stroke="#7f1d1d" stroke-width="3" class="vien"/></g><rect x="55" y="170" width="150" height="130" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>`);
  /* cửa sổ có chữ thập */
  s.push(`<g data-sel="cuaso"><rect x="85" y="195" width="70" height="60" fill="#bae6fd" stroke="#1e3a8a" stroke-width="4" class="vien"/><line x1="120" y1="195" x2="120" y2="255" stroke="#1e3a8a" stroke-width="4" class="vien"/><line x1="85" y1="225" x2="155" y2="225" stroke="#1e3a8a" stroke-width="4" class="vien"/></g>`);
  /* thang dựa tường */
  s.push(`<g data-sel="thang"><line x1="250" y1="300" x2="250" y2="140" stroke="#78350f" stroke-width="6" class="vien"/><line x1="290" y1="300" x2="290" y2="140" stroke="#78350f" stroke-width="6" class="vien"/>${[160,190,220,250,280].map(y=>`<line x1="250" y1="${y}" x2="290" y2="${y}" stroke="#78350f" stroke-width="4"/>`).join('')}<rect x="240" y="135" width="60" height="170" fill="transparent"/></g>`);
  /* đường ray */
  s.push(`<g data-sel="ray"><rect x="320" y="330" width="440" height="50" fill="transparent"/><line x1="320" y1="340" x2="760" y2="340" stroke="#475569" stroke-width="5" class="vien"/><line x1="320" y1="370" x2="760" y2="370" stroke="#475569" stroke-width="5" class="vien"/>${[340,380,420,460,500,540,580,620,660,700,740].map(x=>`<line x1="${x}" y1="334" x2="${x}" y2="376" stroke="#a16207" stroke-width="5"/>`).join('')}</g>`);
  /* đồng hồ */
  s.push(`<g data-sel="dongho"><circle cx="390" cy="150" r="40" fill="#fff" stroke="#334155" stroke-width="4" class="vien"/><line x1="390" y1="150" x2="390" y2="122" stroke="#334155" stroke-width="4"/><line x1="390" y1="150" x2="412" y2="160" stroke="#334155" stroke-width="4"/></g>`);
  /* diều */
  s.push(`<g data-sel="dieu"><polygon points="560,40 600,90 560,160 520,90" fill="#f9a8d4" stroke="#9d174d" stroke-width="3" class="vien"/><path d="M560 160 q10 30 -10 60 q-20 30 0 60" fill="none" stroke="#9d174d" stroke-width="2"/></g>`);
  /* ê ke */
  s.push(`<g data-sel="eke"><polygon points="470,200 470,290 560,290" fill="#fef9c3" stroke="#a16207" stroke-width="4" class="vien"/><rect x="470" y="276" width="14" height="14" fill="none" stroke="#a16207" stroke-width="2"/></g>`);
  /* biển chữ thập (ngã tư) */
  s.push(`<g data-sel="bien"><line x1="660" y1="300" x2="660" y2="210" stroke="#64748b" stroke-width="5"/><rect x="620" y="150" width="80" height="60" rx="8" fill="#2563eb" stroke="#1e3a8a" stroke-width="3" class="vien"/><line x1="660" y1="158" x2="660" y2="202" stroke="#fff" stroke-width="7"/><line x1="628" y1="180" x2="692" y2="180" stroke="#fff" stroke-width="7"/></g>`);
  return s.join('')}
 DS.push({id:'bg_t4_b29',ten:'Hai đường thẳng song song',mon:'Toán',lop:4,bai:'Bài 29',thoiGian:35,ban:'👧',muctieu:['nhận biết được hai đường thẳng song song','tìm được các cặp cạnh song song trên hình và trong đời sống'],
  canh:[
   {loai:'keo',nhan:'Khám phá',tieuDe:'Từ hình chữ nhật đến hai đường thẳng song song',loi:'Em kéo các nút tròn ở hai đầu cạnh AB và DC ra tới mép hình nhé!',W:700,H:300,
    nut:[{id:'a',x:200,y:80,dich:20},{id:'b',x:480,y:80,dich:680},{id:'d',x:200,y:220,dich:20},{id:'c',x:480,y:220,dich:680}],
    ve:p=>`<rect x="200" y="80" width="280" height="140" fill="#ecfeff" stroke="#0f766e" stroke-width="3"/>${L(p.a,80,p.b,80,'#dc2626',4)}${L(p.d,220,p.c,220,'#dc2626',4)}${D(200,80)}${D(480,80)}${D(200,220)}${D(480,220)}${T(196,66,'A')}${T(486,66,'B')}${T(486,246,'C')}${T(196,246,'D')}`+(p.a<28&&p.b>672&&p.d<28&&p.c>672?T(350,152,'⟵ không bao giờ gặp nhau ⟶',{fs:16,m:'#b91c1c'}):''),
    tienDo:(d,n)=>'Đã kéo xong '+d+'/'+n+' đầu. Kéo tiếp các nút tròn còn lại tới tận mép hình nhé!',
    xong:'Tuyệt vời! Kéo dài mãi hai cạnh AB và DC vẫn không gặp nhau.',ketLuan:'🎉 Kéo dài hai cạnh đối diện AB và DC của hình chữ nhật, ta được <b>hai đường thẳng song song</b> với nhau: AB // DC.'},
   {loai:'cap',nhan:'Hoạt động 1',tieuDe:'Chọn cặp cạnh song song',loi:'Em bấm lần lượt vào hai cạnh song song với nhau.',ki:'//',
    phan:[{nhan:'a) Hình chữ nhật ABCD',dung:[['AB','DC'],['AD','BC']],ve:()=>{const P=HCN();return `<rect x="180" y="70" width="240" height="160" fill="#f0fdfa"/>${S('AB',180,70,420,70)}${S('BC',420,70,420,230)}${S('DC',180,230,420,230)}${S('AD',180,70,180,230)}${T(170,60,'A')}${T(430,60,'B')}${T(430,252,'C')}${T(170,252,'D')}`}},
          {nhan:'b) Hình vuông MNPQ',dung:[['MN','QP'],['MQ','NP']],ve:()=>`<rect x="220" y="60" width="170" height="170" fill="#fef9c3"/>${S('MN',220,60,390,60)}${S('NP',390,60,390,230)}${S('QP',220,230,390,230)}${S('MQ',220,60,220,230)}${T(208,52,'M')}${T(402,52,'N')}${T(402,252,'P')}${T(208,252,'Q')}`}],
    xong:'Em giỏi quá! Hình chữ nhật và hình vuông đều có 2 cặp cạnh song song.',ketLuan:'🎉 Hình chữ nhật ABCD: AB // DC, AD // BC. Hình vuông MNPQ: MN // QP, MQ // NP.'},
   {loai:'nhieu',nhan:'Hoạt động 2',tieuDe:'Cạnh MN song song với những cạnh nào?',loi:'Đoạn MN màu xanh chia hình chữ nhật thành hai phần. Em chọn các cạnh song song với MN rồi bấm Kiểm tra.',dung:['AD','BC'],
    ve:()=>`<rect x="150" y="60" width="300" height="170" fill="#f8fafc"/>${S('AB',150,60,450,60)}${S('BC',450,60,450,230)}${S('DC',150,230,450,230)}${S('AD',150,60,150,230)}${L(300,60,300,230,'#2563eb',5)}${D(300,60,5,'#2563eb')}${D(300,230,5,'#2563eb')}${T(140,50,'A')}${T(300,48,'M')}${T(460,50,'B')}${T(460,252,'C')}${T(300,256,'N')}${T(140,252,'D')}`,
    saiLoi:'Chưa đúng. Gợi ý: cạnh song song với MN phải "cùng hướng" với MN và không bao giờ cắt MN.',xong:'Chính xác! MN // AD và MN // BC.',ketLuan:'🎉 Cạnh MN song song với cạnh AD và cạnh BC.'},
   {loai:'tim',nhan:'Hoạt động 3',tieuDe:'Tìm hai đường thẳng song song trong tranh',loi:'Trong tranh có 3 vị trí có hai đường thẳng song song. Em tìm và bấm vào cả 3 vị trí nhé!',dung:['thang','ray','cuaso'],ve:tranh,
    giai:{thang:'Hai thanh dọc của cái thang song song với nhau.',ray:'Hai thanh ray tàu hỏa song song với nhau.',cuaso:'Hai cạnh đối diện của khung cửa sổ song song với nhau.',mai:'Hai cạnh mái nhà gặp nhau ở đỉnh nên không song song.',dongho:'Mặt đồng hồ là hình tròn, kim đồng hồ không song song.',dieu:'Các cạnh của cánh diều cắt nhau nên không song song.',eke:'Ê ke có hai cạnh vuông góc, không phải song song.',bien:'Hai vạch trên biển cắt nhau (vuông góc), không song song.'},
    xong:'Em đã tìm đủ 3 vị trí có hai đường thẳng song song!'},
   {loai:'ghinho',nhan:'Ghi nhớ',tieuDe:'Hai đường thẳng song song',
    the:[{hinh:`${L(70,30,190,30,'#dc2626',3)}${L(70,80,190,80,'#dc2626',3)}<rect x="100" y="30" width="60" height="50" fill="none" stroke="#334155" stroke-width="2"/>${L(20,30,240,30,'#dc2626',2,'stroke-dasharray="6 5"')}${L(20,80,240,80,'#dc2626',2,'stroke-dasharray="6 5"')}`,chu:'Kéo dài <b>hai cạnh đối diện</b> của hình chữ nhật ta được <b>hai đường thẳng song song</b> với nhau.'},
         {hinh:`${L(20,35,240,35,'#dc2626',3)}${L(20,80,240,80,'#dc2626',3)}${T(130,64,'⟵ không gặp nhau ⟶',{fs:13,m:'#334155'})}`,chu:'Hai đường thẳng song song với nhau <b>không bao giờ cắt nhau</b>.'}],
    viDu:'Ví dụ quanh em: hai ray tàu hỏa, hai mép bảng, hai mép thước kẻ, hai cạnh đối diện của mặt bàn.'},
   {loai:'luyentap',nhan:'Luyện tập',so:5}]});
 DS.push({id:'bg_t4_b27',ten:'Hai đường thẳng vuông góc',mon:'Toán',lop:4,bai:'Bài 27',thoiGian:35,ban:'👦',muctieu:['nhận biết được hai đường thẳng vuông góc','tìm được các cặp cạnh vuông góc trên hình và trong đời sống'],
  canh:[
   {loai:'keo',nhan:'Khám phá',tieuDe:'Từ hình chữ nhật đến hai đường thẳng vuông góc',loi:'Em kéo nút tròn để kéo dài cạnh DC sang phải và cạnh BC xuống dưới nhé!',W:700,H:330,
    nut:[{id:'c',x:452,y:200,dich:660},{id:'b',x:430,y:222,truc:'y',dich:315}],
    ve:p=>`<rect x="190" y="60" width="240" height="140" fill="#ecfeff" stroke="#0f766e" stroke-width="3"/>${L(190,200,p.c,200,'#dc2626',4)}${L(430,60,430,p.b,'#2563eb',4)}${T(180,50,'A')}${T(440,50,'B')}${T(404,226,'C',{a:'end'})}${T(180,224,'D')}`+(p.c>652&&p.b>307?`<rect x="430" y="200" width="18" height="18" fill="none" stroke="#16a34a" stroke-width="2.5"/><rect x="412" y="182" width="18" height="18" fill="none" stroke="#16a34a" stroke-width="2.5"/><rect x="430" y="182" width="18" height="18" fill="none" stroke="#16a34a" stroke-width="2.5"/><rect x="412" y="200" width="18" height="18" fill="none" stroke="#16a34a" stroke-width="2.5"/>${T(560,270,'4 góc vuông chung đỉnh C',{fs:15,m:'#166534'})}`:''),
    tienDo:()=>'Đã kéo xong 1/2. Kéo tiếp nút còn lại nhé!',xong:'Đúng rồi! Hai đường thẳng DC và BC cắt nhau tạo thành 4 góc vuông.',ketLuan:'🎉 Kéo dài hai cạnh DC và BC của hình chữ nhật ta được <b>hai đường thẳng vuông góc</b> với nhau. Chúng tạo thành 4 góc vuông có chung đỉnh C.'},
   {loai:'cap',nhan:'Hoạt động 1',tieuDe:'Chọn cặp cạnh vuông góc',loi:'Em bấm lần lượt vào hai cạnh vuông góc với nhau. Dùng ê ke trong đầu để kiểm tra nhé!',ki:'⊥',
    phan:[{nhan:'a) Hình chữ nhật ABCD',dung:[['AB','AD'],['AB','BC'],['BC','DC'],['AD','DC']],ve:()=>`<rect x="180" y="70" width="240" height="160" fill="#f0fdfa"/>${S('AB',180,70,420,70)}${S('BC',420,70,420,230)}${S('DC',180,230,420,230)}${S('AD',180,70,180,230)}${T(170,60,'A')}${T(430,60,'B')}${T(430,252,'C')}${T(170,252,'D')}`},
          {nhan:'b) Hình tam giác EGH',dung:[['EG','EH']],ve:()=>`<polygon points="200,60 200,240 440,240" fill="#fef9c3"/>${S('EG',200,60,200,240)}${S('EH',200,240,440,240)}${S('GH',200,60,440,240)}<rect x="200" y="222" width="18" height="18" fill="none" stroke="#a16207" stroke-width="2"/>${T(188,52,'G')}${T(188,262,'E')}${T(452,262,'H')}`}],
    saiLoi:'Hai cạnh này không tạo thành góc vuông. Em thử cặp khác nhé!',xong:'Xuất sắc! Em đã tìm đủ các cặp cạnh vuông góc.',ketLuan:'🎉 Hình chữ nhật có 4 cặp cạnh vuông góc: AB ⊥ AD, AB ⊥ BC, BC ⊥ DC, AD ⊥ DC. Tam giác EGH: EG ⊥ EH.'},
   {loai:'nhieu',nhan:'Hoạt động 2',tieuDe:'Những cạnh nào vuông góc với cạnh AD?',loi:'Em chọn các cạnh vuông góc với cạnh AD rồi bấm Kiểm tra.',dung:['AB','DC'],
    ve:()=>`<polygon points="160,60 380,60 470,240 160,240" fill="#f8fafc"/>${S('AB',160,60,380,60)}${S('BC',380,60,470,240)}${S('DC',160,240,470,240)}${L(160,60,160,240,'#2563eb',5)}<rect x="160" y="60" width="16" height="16" fill="none" stroke="#64748b" stroke-width="2"/><rect x="160" y="224" width="16" height="16" fill="none" stroke="#64748b" stroke-width="2"/>${T(148,52,'A')}${T(390,52,'B')}${T(482,262,'C')}${T(148,262,'D')}`,
    saiLoi:'Chưa đúng. Gợi ý: cạnh vuông góc với AD tạo với AD một góc vuông (như góc của ê ke).',xong:'Chính xác! AB ⊥ AD và DC ⊥ AD.',ketLuan:'🎉 Cạnh AB và cạnh DC cùng vuông góc với cạnh AD.'},
   {loai:'tim',nhan:'Hoạt động 3',tieuDe:'Tìm hai đường thẳng vuông góc trong tranh',loi:'Trong tranh có 3 vị trí có hai đường thẳng vuông góc. Em tìm và bấm vào cả 3 vị trí nhé!',dung:['cuaso','eke','bien'],ve:tranh,
    giai:{cuaso:'Hai thanh chữ thập của cửa sổ vuông góc với nhau.',eke:'Hai cạnh góc vuông của ê ke vuông góc với nhau.',bien:'Hai vạch trắng trên biển vuông góc với nhau.',thang:'Hai thanh dọc của thang song song, không vuông góc.',ray:'Hai thanh ray song song với nhau.',mai:'Hai cạnh mái nhà không tạo góc vuông.',dongho:'Lúc này hai kim đồng hồ không tạo góc vuông.',dieu:'Các cạnh cánh diều không tạo góc vuông.'},
    xong:'Em đã tìm đủ 3 vị trí có hai đường thẳng vuông góc!'},
   {loai:'ghinho',nhan:'Ghi nhớ',tieuDe:'Hai đường thẳng vuông góc',
    the:[{hinh:`${L(30,80,230,80,'#dc2626',3)}${L(130,10,130,105,'#2563eb',3)}<rect x="130" y="62" width="18" height="18" fill="none" stroke="#16a34a" stroke-width="2"/>`,chu:'Hai đường thẳng vuông góc với nhau tạo thành <b>4 góc vuông</b> có chung đỉnh.'},
         {hinh:`<polygon points="80,15 80,100 200,100" fill="#fef9c3" stroke="#a16207" stroke-width="3"/><rect x="80" y="84" width="16" height="16" fill="none" stroke="#a16207" stroke-width="2"/>`,chu:'Dùng <b>ê ke</b> để kiểm tra hai đường thẳng có vuông góc với nhau hay không.'}],
    viDu:'Ví dụ quanh em: hai mép kề nhau của trang vở, của bảng; khung cửa sổ; hai cạnh góc vuông của ê ke.'},
   {loai:'luyentap',nhan:'Luyện tập',so:5}]});
 window.TLGV_BGTT={DS,mo,them(b){if(!b||!b.id||!Array.isArray(b.canh)||DS.some(x=>x.id===b.id))return false;DS.push(b);return true},L,T,D,S};
})();
