(()=>{
'use strict';
const data=window.LESSONS162,asset=new URL('.',document.currentScript.src).href,cr=window.credits166,$=s=>document.getElementById(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const ico=(path)=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85">'+path+'</svg>';
const cube=ico('<path d="M2 6.5 12 1l10 5.5v11L12 23 2 17.5zm0 0L12 12l10-5.5M12 12v11"/>'),cam=ico('<rect x="2" y="6" width="20" height="15" rx="3"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13.5" r="4"/>'),fs=ico('<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>');
const reset=ico('<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>'),spinIcon=ico('<path d="M18 6c3 1 5 3 5 6 0 4-5 7-11 7S1 16 1 12s5-7 11-7l-3-3m3 3L9 8"/>');
$('lesson').innerHTML=`<header><div class="brand">`+cube+`</div><div class="title"><small id="sub"></small><h1 id="title"></h1></div><select aria-label="Chọn bài học" id="book"></select><button id="fs" title="Toàn màn hình" aria-label="Toàn màn hình">`+fs+`</button></header>
<nav id="steps" aria-label="Các bước học"></nav>
<div id="grid"><section id="left"><div class="bar"><div id="modes"><button id="real">`+cam+` Ảnh thật</button><button id="shape">`+cube+` Mô hình 3D</button></div><button id="play">▶ Trình chiếu</button></div>
<div id="stage"><div id="scene"></div><div id="photo" hidden><div id="mount"><img id="picture" alt="Hình quan sát"><div id="pins"></div></div></div>
<div id="pending" hidden>Đang dựng hình…</div><div id="deck" hidden><button id="spin" aria-label="Tự xoay" title="Tự xoay">`+spinIcon+`</button><button data-view="plus" aria-label="Phóng to">+</button><button data-view="minus" aria-label="Thu nhỏ">−</button><button data-view="reset" title="Góc ban đầu" aria-label="Góc ban đầu">`+reset+`</button></div></div>
<div id="legend"></div><div id="strip"></div></section>
<aside><div class="eyebrow"><strong id="phase"></strong><span id="duration"></span></div><h2 id="task"></h2><div id="focus"></div><div id="actions"></div><div id="feed" role="status" aria-live="polite"></div><div id="nav"><button id="back">← Trước</button><span id="count"></span><button id="next">Tiếp →</button></div>
<details id="edit"><summary>Điều chỉnh cho tiết học</summary><label for="ask">Câu hỏi ở bước này</label><textarea rows="3" id="ask"></textarea><label for="talk">Lời dẫn của giáo viên</label><textarea id="talk" rows="3"></textarea><label for="explainTxt">Lời giải hoặc ý chốt khi hoàn thành</label><textarea id="explainTxt" rows="3"></textarea><label for="pace">Thời gian xem mỗi hình</label><select id="pace"><option value="5200">5 giây</option><option value="8000">8 giây</option><option value="12000">12 giây</option></select><label for="min">Thời lượng bước (phút)</label><input type="number" min="1" max="6" id="min" step="1"><button id="save">Áp dụng</button><p id="saveMsg"></p></details></aside></div>
<footer><button id="again">`+reset+` Học lại</button><details id="credit"><summary>Nguồn học liệu</summary><div id="source"></div></details></footer>`;
const quizId='ta165-l3-0232',memo=new Map,progress=new Map;
let d,idx=0,pos=0,mode='',state,items,viewer=null,spin=false,auto=0,rev=0,pin=-1,failure=false;
function tell(loai){if(parent!==window)parent.postMessage({loai,ma:d.ma,b:d.steps[idx].id},location.protocol==='file:'||location.origin==='null'?'*':location.origin)}
function text(id,v){$(id).textContent=v}
function done(){if(!state.done.has(idx)){state.done.add(idx);tell('xong');tabs()}$('next').classList.add('primary')}
function message(s,bad=false){text('feed',s);$('feed').className=bad?'bad':''}
function mk(id,fn){$(id).onclick=fn}
function playOff(){clearInterval(auto);auto=0;text('play','▶ Trình chiếu');$('play').ariaPressed='false'}
function rotate(v){spin=v;viewer?.spin(v);$('spin').ariaPressed=String(v)}
function pause(){playOff();rotate(false)}
function defaultEnd(){return [d.goal,d.ma===quizId?'Hỏi “What can you see?” và dùng “I can see…” để trả lời. Chọn an trước elephant.':d.goal,d.quiz.why,d.game.why,d.apply.why][idx]}
function endNote(){return memo.get(d.ma+'|'+idx)?.end||defaultEnd()}
function current(){return items[pos][0]}
function thumb(k){return asset+(cr.photos[k]?.file||'still/'+k+'.webp')}
function guessed(){return idx==1||idx==4||idx==3&&state.found===d.find.length}
function tabs(){
 $('steps').innerHTML=d.steps.map((v,i)=>`<button data-goto="`+i+`" aria-current="`+(i==idx?'step':'false')+`"><b>`+(state.done.has(i)?'✓':i+1)+`</b>`+esc(v.ten)+`</button>`).join('');
 $('steps').querySelectorAll('button').forEach(b=>b.onclick=()=>go(+b.dataset.goto));
 const b=$('steps').children[idx];if(b.offsetLeft+b.offsetWidth>$('steps').scrollLeft+$('steps').clientWidth||b.offsetLeft<$('steps').scrollLeft)$('steps').scrollLeft=b.offsetLeft-10
}
function strip(){
 $('strip').innerHTML=items.map(([k,name],i)=>`<button data-pos="`+i+`" aria-label="`+(guessed()?esc(name):'Hình '+(i+1))+`" aria-pressed="`+(i===pos)+`"><img alt="" src="`+thumb(k)+`"><span>`+(guessed()?esc(name):i+1)+`</span></button>`).join('');
 for(const b of $('strip').children)b.onclick=()=>{pause();pick(+b.dataset.pos,true)};
}
function credit(k){
 let a=cr.photos[k],m=cr.models[k];text('source',[
 a?'Ảnh Wikimedia Commons · '+a.author+' · '+a.license+'\n'+decodeURI(a.source)+'\n'+a.license_url:'',
 m?'Mô hình minh họa · Mint · CC0 1.0 · đã tối ưu cho trình duyệt\n'+m: k==='bulbul'?'Chào mào được quan sát bằng ảnh chụp.':'Mô hình hình học do nhóm học liệu dựng.',
 $('scene').dataset.env&&mode==='model'?'Nền và mặt đất · Poly Haven · CC0 1.0\nhttps://polyhaven.com/a/'+$('scene').dataset.env+' · https://polyhaven.com/a/grass_path_2':'',
 'Ảnh và mô hình được chọn riêng để so sánh đặc điểm. Tỉ lệ giữa các hình không dùng để đo.'].filter(Boolean).join('\n'))
}
function imageFit(){
 let im=$('picture');if(!im.naturalWidth||$('photo').hidden)return;
 const s=Math.min($('photo').clientWidth/im.naturalWidth,$('photo').clientHeight/im.naturalHeight);
 $('mount').style.width=im.naturalWidth*s+'px';$('mount').style.height=im.naturalHeight*s+'px'
}
new ResizeObserver(imageFit).observe($('photo'));$('picture').onload=imageFit;
function legend(){
 const p=cr.photos[current()];$('pins').innerHTML='';
 if(mode==='photo'&&p&&idx===1){
 const pins=Object.entries(p.hotspots_pct_xy);
 $('legend').innerHTML=pins.map(([word],i)=>'<button data-id="'+i+'" aria-pressed="'+(pin===i)+'">'+esc(word)+'</button>').join('');
 $('legend').querySelectorAll('button').forEach(b=>b.onclick=()=>{pause();pin=+b.dataset.id;legend()});
 if(pins[pin]){const [x,y]=pins[pin][1];$('pins').innerHTML='<i style="left:'+x+'%;top:'+y+'%"></i>'}
 }else if(mode==='model'){
 $('legend').innerHTML='<small>Kéo để xoay · Cuộn để phóng</small><div><button data-v="front">Trước</button><button data-v="side">Bên</button><button data-v="top">Trên</button></div>';
 $('legend').querySelectorAll('button').forEach(b=>b.onclick=()=>{pause();viewer.view(b.dataset.v)})
 }else text('legend',mode==='flat'?'Hình tĩnh minh họa · Thiết bị chưa hiển thị được 3D':idx===0?'Quan sát ảnh và thử đoán tên trước khi mở nhãn.':idx===3?'Chọn hình bên dưới theo gợi ý.':'Ảnh chụp thực tế')
}
async function media(kind){
 let turn=++rev,k=current(),p=cr.photos[k],only=k==='bulbul';pin=-1;rotate(false);viewer?.stop();
 mode=only?'photo':(kind==='photo'&&p?'photo':failure?(p?'photo':'flat'):'model');
 $('real').hidden=!p;$('shape').hidden=only;$('shape').disabled=failure;$('shape').ariaPressed=String(mode==='model');$('real').ariaPressed=String(mode==='photo');
 $('scene').hidden=mode!=='model';$('photo').hidden=mode==='model';$('deck').hidden=mode!=='model';$('pending').hidden=mode!=='model';
 $('picture').alt=guessed()?items[pos][1]:'Hình quan sát '+(pos+1);$('credit').open=false;
 legend();credit(k);
 if(mode!=='model'){
  $('picture').src=mode==='flat'?asset+'still/'+k+'.webp':thumb(k);
  $('photo').style.setProperty('--bg','url("'+$('picture').src+'")');imageFit();return
 }
 try{
  if(!viewer)viewer=View166($('scene'));
  await viewer.show(k);if(turn!==rev)return;viewer.resize();$('pending').hidden=true;credit(k)
 }catch(er){if(turn!==rev)return;failure=true;media('flat')}
}
function explain(){
 let box=$('focus');box.replaceChildren();
 let note=(v,c='')=>{let a=document.createElement('p');a.textContent=v;a.className=c;box.append(a)};
 if(idx===0){note(d.ma===quizId?'Thử gọi tên bằng tiếng Anh. Sau đó, chọn một hình khác và nói xem em nhận ra con vật ấy nhờ đâu.':'Chọn hình để quan sát. Nói dự đoán của em trước khi mở nhãn ở bước Khám phá.')}
 if(idx===1){note(items[pos][1],'word');note(items[pos][2]);if(d.examples)note(d.examples[pos],'example');note('Đã quan sát '+state.seen.size+'/'+items.length+' hình','seen')}
 if(idx===3&&state.found<d.find.length){note('Lượt '+(state.found+1)+' / '+d.find.length,'seen');note(d.find[state.found].ask,'target')}
 if(idx===4&&d.examples)note(d.examples[pos],'example');
 let custom=memo.get(d.ma+'|'+idx);if(custom?.talk)note(custom.talk,'teacher')
}
function pick(i,manual=false){
 if(i<0||i>=items.length)return;pos=i;
 if(idx===3&&manual&&state.found<d.find.length){
 const target=d.find[state.found];if(items[pos][1]===target.label){
 state.found++;message(target.why+(state.found===d.find.length?' '+endNote():''));if(state.found===d.find.length)done()
 }else message('Hãy đối chiếu lại đặc điểm trong lời gợi ý rồi thử hình khác.',true)
 }
 const kind=idx===0||idx===3?'photo':idx===1&&manual&&mode==='photo'?'photo':'model';
 if(idx===1)state.seen.add(i);
 strip();explain();media(kind);
 if(idx===1&&!$('confirm').disabled&&state.seen.size===items.length)text('confirm','Đã quan sát đủ · Chốt ý')
}
function route(){
 pause();let [ma,...q]=location.hash.slice(1).split('&'),b=new URLSearchParams(q.join('&')).get('b');
 const row=ma?data.find(x=>x.ma===ma):data[0];
 if(!row||row.revision!=='166'||b&&!row.steps.some(x=>x.id===b)){
  $('grid').hidden=true;$('steps').hidden=true;text('title','Chưa tìm thấy bài hoặc bước này');text('sub','Chọn lại bài trong danh sách');$('book').selectedIndex=-1;$('again').hidden=true;return
 }
 $('again').hidden=$('steps').hidden=$('grid').hidden=false;
 d=row;idx=Math.max(0,d.steps.findIndex(x=>x.id===b));items=d.args.items;
 if(!progress.has(ma||d.ma))progress.set(d.ma,{done:new Set,seen:new Set,found:0});
 state=progress.get(d.ma);if(idx===3)state.found=0;
 $('book').value=d.ma;document.title=d.display_title+' · '+d.subject+' '+d.grade;
 text('sub',d.subject+' '+d.grade+'  /  '+d.scene);text('title',d.display_title);
 text('phase','0'+(idx+1)+'  /  '+d.steps[idx].ten);text('count',(idx+1)+' / '+d.steps.length);
 const s=d.steps[idx],custom=memo.get(d.ma+'|'+idx);text('task',custom?.q||s.cau_hoi);text('duration',(custom?.min||s.thoi_luong_phut)+' phút');message('');
 $('back').disabled=idx===0;text('next',idx===4?'Học lại ↺':'Tiếp →');$('next').className=state.done.has(idx)?'primary':'';
 $('ask').value=$('task').textContent;$('min').value=custom?.min||s.thoi_luong_phut;$('talk').value=custom?.talk||'';$('explainTxt').value=endNote();$('pace').value=custom?.pace||'5200';$('edit').open=false;text('saveMsg','');
 $('play').hidden=idx===2||idx===3;$('actions').replaceChildren();
 if(idx===2){
  d.quiz.options.forEach((opt,i)=>{let b=document.createElement('button');b.className='option';b.innerHTML='<b>'+String.fromCharCode(65+i)+'</b>'+esc(opt);
  b.onclick=()=>{let right=i===d.quiz.correct;b.classList.add(right?'correct':'wrong');message(right?endNote():'Em đọc lại câu hỏi và thử một lựa chọn khác nhé.',!right);if(right){done();for(let k of $('actions').children)k.disabled=true}};$('actions').append(b)})
 }else if(idx!==3){
  $('actions').innerHTML='<button class="primary" id="confirm">'+['Em đã dự đoán','Chốt quan sát','','','Xem gợi ý trả lời'][idx]+'</button>';
  mk('confirm',()=>{
   pause();
   if(idx===1&&state.seen.size<items.length){message('Em còn '+(items.length-state.seen.size)+' hình chưa quan sát. Chọn các hình còn lại hoặc bấm Trình chiếu.');return}
   if(idx===4&&!$('confirm').dataset.ready){message(endNote());text('confirm','Em đã thực hành');$('confirm').dataset.ready='1';return}
   done();$('confirm').disabled=true;text('confirm','✓ Đã hoàn thành');
   if(idx===0&&!memo.get(d.ma+'|'+idx)?.end)go(1);else if(idx<2)message(endNote())
  });
 }
 tabs();mode='';pick(d.ma===quizId&&idx===2?1:d.ma===quizId&&idx===3?2:0);tell('buoc')
}
function go(i){if(i<0||i>=d.steps.length)return;let h='#'+d.ma+'&b='+d.steps[i].id;if(location.hash===h)route();else location.hash=h}
$('book').replaceChildren(...data.map(x=>new Option('Lớp '+x.grade+' · '+x.display_title,x.ma)));$('book').onchange=()=>location.hash=$('book').value+'&b=b1';
mk('save',()=>{const v=Number($('min').value),q=$('ask').value.trim(),k=d.ma+'|'+idx,total=d.steps.reduce((a,s,i)=>a+(i===idx?v:memo.get(d.ma+'|'+i)?.min||s.thoi_luong_phut),0);
 if(!q||!Number.isInteger(v)||v<1||total>10){text('saveMsg','Điền câu hỏi và số phút nguyên dương. Cả bài tối đa 10 phút.');return}
 pause();let ev=$('explainTxt').value.trim();memo.set(k,{q,pace:$('pace').value,end:ev&&ev!==defaultEnd()?ev:'',talk:$('talk').value.trim(),min:v});text('task',q);text('duration',v+' phút');text('saveMsg','Đã áp dụng cho phiên này · '+total+' phút.');explain()});
mk('back',()=>go(idx-1));mk('next',()=>idx===4?$('again').click():go(idx+1));mk('again',()=>{if(d){progress.delete(d.ma);go(0)}});
mk('fs',async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{message('Khung nhúng chưa cho phép toàn màn hình.')}});
mk('real',()=>{pause();media('photo')});mk('shape',()=>{pause();media('model')});mk('spin',()=>{playOff();rotate(!spin)});
$('deck').querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{pause();viewer?.view(b.dataset.view)});
mk('play',()=>{if(auto){pause();return}let count=0;function show(){pick((pos+1)%items.length);count++;if(count===items.length)playOff()}auto=setInterval(show,Number(memo.get(d.ma+'|'+idx)?.pace||5200));text('play','Ⅱ Tạm dừng');$('play').ariaPressed='true'});
$('scene').addEventListener('halt',pause);window.addEventListener('hashchange',route);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});route()
})();