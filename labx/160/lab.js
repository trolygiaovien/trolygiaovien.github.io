(()=>{
'use strict';
const $=id=>document.getElementById(id),data=window.LESSONS160,original=JSON.parse(JSON.stringify(data)),root=$('stage'),names=['Khởi động','Khám phá','Luyện tập','Xếp thẻ','Vận dụng'],events=new Set();
let d,k=0,i=0,run=null,studio=null,frame=-1,answered=false,dx=[],practice=0;
const btn=(label,fn,p,id)=>{let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;if(id)b.id=id;p.append(b);return b};
try{if(window.THREE)studio=window.Table160(root,msg=>$('tip').textContent=msg)}catch(err){console.warn('Dùng hình tĩnh khi thiếu WebGL')}
window.check160=()=>studio?.diagnose();if(!studio){['defaultV','angle','more','less','top'].forEach(id=>$(id).disabled=true);$('status').textContent='Ảnh từng lượt · Thiết bị chưa bật WebGL'}
const tell=loai=>{if(window.parent!==window)window.parent.postMessage({loai,ma:d.ma,b:d.steps[k].id},location.protocol==='file:'||location.origin==='null'?'*':location.origin)};
function stop(){cancelAnimationFrame(run);run=null;$('play').textContent='▶ Chạy mẫu';$('play').setAttribute('aria-pressed','false')}
function setNote(t,ok=false){$('result').hidden=!t;$('result').textContent=t||'';$('result').classList.toggle('correct',ok)}
function seek(n){
 const last=d.frames.length-1;i=Math.max(0,Math.min(last,Math.round(+n||0)));
 $('range').value=i;$('count').textContent=(i+1)+' / '+(last+1);$('back').disabled=i===0;$('forward').disabled=i===last;
 $('tip').textContent='';$('line').value=d.frames[i];$('note').textContent=k===0?'Quan sát hình rồi nói dự đoán của em.':k===1?d.frames[i]:'Hình gợi nhớ từ phần Khám phá. Đọc câu hỏi mới cùng thầy cô.';
 if(k===1){dx[i]=true;$('trail').textContent='Đã xem '+dx.filter(Boolean).length+'/'+d.frames.length+' lượt.';$('done').disabled=events.has(token())||dx.filter(Boolean).length<d.frames.length}
 const verse=$('verse');if(verse){verse.replaceChildren();for(let j=0;j<=i;j++){
 const line=document.createElement('span');line.textContent=d.labels[j];
 if(j===i)line.setAttribute('aria-current','true');verse.append(line)
 }}
 if(studio)studio.display(d,i/3);else{let img=document.createElement('img');img.src='frames/'+d.ma+'-'+i+'.jpg';img.alt=d.frames[i];root.replaceChildren(img);$('marks').replaceChildren()}
 frame=i;
}
function go(n){stop();seek(n);}
function token(){return d.ma+'&b='+d.steps[k].id}
function resetView(){if(studio)studio.view('reset')}
function fill(){
 $('word').value=d.steps[k].cau_hoi;$('sol').value=k===2?d.quiz.why:k===3?d.game.why:d.apply.why;
 $('modelanswer').hidden=k<2;$('instruct').hidden=k!==1;
}
function complete(){
 if($('done').disabled||events.has(token()))return;
 events.add(token());$('done').textContent='✓ Đã xong';$('done').disabled=true;tell('xong')
}
function show(){
 
 stop();$('real').close();$('compare').close();$('work').classList.remove('fold');$('fold').textContent='Xem hình';$('teacher').open=false;dx=[];answered=false;practice=0;
 const st=d.steps[k];$('book').value=d.ma;$('title').textContent=d.display_title;
 $('meta').textContent='TIẾNG VIỆT '+d.grade+'   /   '+d.scene.toUpperCase();$('source').textContent='Tiếng Việt '+d.grade+' · '+(d.volume?'Tập '+d.volume+' · ':'')+d.pageLabel+' · '+d.ma;
 $('now').textContent=String(k+1).padStart(2,'0')+' / '+names[k].toUpperCase();$('mins').textContent=st.thoi_luong_phut+' phút';
 $('prompt').textContent=st.cau_hoi;$('prev').disabled=k===0;$('next').disabled=k===4;
 $('done').textContent=events.has(token())?'✓ Đã xong':'Xong bước';$('done').disabled=events.has(token())||k===1||k===2||k===3;
 $('nav').replaceChildren();d.steps.forEach((z,j)=>{const b=btn(names[j],()=>route(d,j),$('nav'));const n=document.createElement('span');n.textContent=String(j+1);b.prepend(n);if(k===j)b.setAttribute('aria-current','step')});
 const area=$('actions');area.replaceChildren();setNote('');
 function p(txt){let a=document.createElement('p');a.textContent=txt;area.append(a);return a}
 if(k===0){p('Em quan sát và chia sẻ với bạn. Sau đó chuyển sang Khám phá để kiểm tra.');$('done').textContent=events.has(token())?'✓ Đã xong':'Em đã dự đoán'}
 if(k===1){if(['dream','noon','bye'].includes(d.kind)){let t=p('');t.id='verse';t.setAttribute('aria-label','Thơ luyện đọc tự soạn')}let l=p('');l.id='trail';l.className='state';p('Chạm vào vật hoặc nhãn để đọc chú thích. Trong mục Giáo viên, chọn chạy chậm hoặc dừng ở từng mốc.')}
 if(k===2){
  const q=d.quiz;
  q.options.forEach((v,j)=>{let b=btn(String.fromCharCode(65+j)+'.  '+v,()=>{
    if(answered)return;practice++;
    if(j!==q.correct){b.classList.add('bad');setNote('Em đọc lại đề cùng thầy cô rồi thử chọn lại nhé.');return}
    answered=true;b.classList.add('good');area.querySelectorAll('button').forEach(a=>a.disabled=true);setNote('Đúng rồi. '+q.why,true);$('done').disabled=events.has(token())
   },area);b.dataset.idx=j})
 }
 if(k===3)tiles(area);
 if(k===1)btn('So sánh hai mốc',compare,area,'compareBtn');
 if(k===1&&d.photo){
  const see=btn('',viewPhoto,area,'photo'),thumb=document.createElement('img'),label=document.createElement('span');
  thumb.src=d.photo.file;thumb.alt='';label.textContent='Ảnh thật · Mở rộng';
  const idea=document.createElement('small');idea.textContent=d.photo.question;label.append(idea);see.append(thumb,label)
 }
 if(k===4){
  const entry=document.createElement('textarea'),label=document.createElement('label');entry.id='idea';entry.maxLength=600;entry.rows=2;label.htmlFor='idea';label.textContent='Em nói với bạn hoặc viết câu trả lời.';area.append(label,entry);
  $('done').textContent=events.has(token())?'✓ Đã xong':'Em đã trình bày';
  if(events.has(token()))setNote(d.apply.why,true)
 }
 $('deck').hidden=k!==1;$('range').max=d.frames.length-1;
 resetView();fill();seek(0);
}
function tiles(area){
 const g=d.game,picked=[],box=document.createElement('section');box.id='game';
 const strip=document.createElement('output'),bank=document.createElement('div'),foot=document.createElement('div');strip.id='strip';bank.id='bank';strip.setAttribute('aria-label','Dòng em vừa ghép');bank.setAttribute('aria-label','Thẻ để chọn');box.append(strip,bank,foot);area.append(box);
 const cards=g.tiles.map((v,j)=>({v,j})),idx=1+[...d.ma].reduce((a,c)=>a+c.charCodeAt(0),0)%(cards.length-1);
 const order=cards.slice(idx).concat(cards.slice(0,idx));if(order.length>3)[order[0],order[2]]=[order[2],order[0]];
 let hand=order.map(a=>btn(a.v,()=>{if(!picked.includes(a)){picked.push(a);refresh()}},bank));
 const undo=btn('Bỏ thẻ cuối',()=>{picked.pop();refresh()},foot,'undo'),reset=btn('Xếp lại',()=>{picked.length=0;refresh()},foot,'again');
 function refresh(){
  let full=picked.length===cards.length,win=full&&picked.every((c,j)=>c.v===g.tiles[j]);
  strip.textContent=picked.length?picked.map(c=>c.v).join(g.join):'Chọn thẻ đầu tiên';
  strip.classList.toggle('ready',!!picked.length);hand.forEach((b,n)=>b.disabled=picked.includes(order[n]));
  undo.disabled=reset.disabled=!picked.length;$('done').disabled=!win||events.has(token());
  if(win)setNote('Đúng rồi! '+g.why,true);
  else if(full){const i=picked.findIndex((c,j)=>c.j!==j);setNote('Thử lại từ thẻ thứ '+(i+1)+'. Em có thể bỏ thẻ cuối hoặc xếp lại.')}
  else setNote('');
 }
 refresh()
}
function compare(){
 stop();const pane=$('two'),a=d,arr=[];pane.replaceChildren();
 $('pairTask').textContent='Em nhận thấy điều gì thay đổi giữa hai mốc? Chỉ vào chi tiết làm căn cứ cho nhận xét của em.';
 const paint=()=>{for(let x of arr){
   let j=Number(x.sel.value);x.pic.src='frames/'+a.ma+'-'+j+'.jpg';x.pic.alt=a.frames[j];
   x.caption.textContent=a.frames[j];x.caption.hidden=!$('hints').checked;
 }};
 for(let side of [0,1]){
  const box=document.createElement('section'),sel=document.createElement('select'),pic=new Image(),caption=document.createElement('p');
  for(let j=0;j<4;j++)sel.add(new Option('Mốc '+(j+1),String(j)));
  sel.setAttribute('aria-label',side?'Mốc thứ hai':'Mốc thứ nhất');
  sel.value=String(side?i||3:0);box.append(sel,pic,caption);pane.append(box);arr.push({sel,pic,caption});
  sel.onchange=()=>{let other=arr[1-side].sel;if(other.value===sel.value)other.value=String((+sel.value+(side?3:1))%4);paint()};
 }
 $('hints').onchange=paint;paint();$('compare').showModal()
}
$('closePair').onclick=()=>$('compare').close();
function viewPhoto(){
 stop();const a=d.photo,dlg=$('real'),im=dlg.querySelector('img');im.src=a.file;im.alt=a.alt;$('ask').textContent=a.question;$('credit').textContent=a.artist+' · '+a.license+' · Nguồn chi tiết trong photos.json';dlg.showModal()
}
$('dismiss').onclick=()=>$('real').close();

function route(rec,step,fresh=false){
 if(!rec)return;let active=rec.ma+'&b='+rec.steps[step].id;
 if(d===rec&&k===step&&!fresh)return;
 d=rec;k=step;
 if(location.hash.slice(1)!==active)history.replaceState(null,'','#'+active);
 show();tell('buoc')
}
function address(){
 let [id,...qs]=location.hash.slice(1).split('&'),rec=id?data.find(a=>a.ma===id):data[0],b=new URLSearchParams(qs.join('&')).get('b');
 if(!rec||b&&!rec.steps.some(s=>s.id===b)){stop();$('work').hidden=true;$('nav').hidden=true;$('source').textContent='';$('title').textContent='Không tìm thấy mã bài hoặc bước. Hãy chọn lại bài.';$('book').selectedIndex=-1;d=null;return}
 $('work').hidden=false;$('nav').hidden=false;route(rec,Math.max(0,rec.steps.findIndex(s=>s.id===b)))
}
$('book').replaceChildren(...data.map(x=>new Option('Tiếng Việt '+x.grade+' · '+x.display_title,x.ma)));$('book').onchange=()=>{location.hash=$('book').value+'&b='+data.find(a=>a.ma===$('book').value).steps[0].id};
$('done').onclick=()=>{if(k===4)setNote(d.apply.why,true);complete()};
$('prev').onclick=()=>{if(k>0)route(d,k-1)};$('next').onclick=()=>{if(k<4)route(d,k+1)};
$('range').oninput=e=>{let t=Math.max(0,Math.min(3,+e.target.value||0));stop();if(i!==Math.round(t))seek(t);$('range').value=t;if(studio)studio.display(d,t/3)};$('back').onclick=()=>go(i-1);$('forward').onclick=()=>go(i+1);
$('play').onclick=()=>{
 if(run){stop();return}
 if(+$('range').value>=3)seek(0);
 $('play').textContent='Ⅱ Tạm dừng';$('play').setAttribute('aria-pressed','true');
 const left=+($('range').value),pace=+$('pacing').value,last=pace?d.frames.length-1:Math.min(d.frames.length-1,Math.floor(left+.001)+1);let start=performance.now(),prev=0;
 function play(t){
  if(k!==1){stop();return}
  const n=Math.min(last,left+Math.max(0,t-start)/(4300*(pace||1)));
  if(t-prev>35||n===last){prev=t;let j=Math.min(last,Math.floor(n+1e-8));if(j!==i)seek(j);
    $('range').value=n;if(studio)studio.display(d,n/3);
    if(n===last){stop();if(!pace&&last<d.frames.length-1)$('play').textContent='▶ Tiếp tục';return}}
  run=requestAnimationFrame(play)
 }
 run=requestAnimationFrame(play);
};
$('pacing').onchange=stop;
$('fold').onclick=()=>{let hide=$('work').classList.toggle('fold');$('fold').textContent=hide?'Câu hỏi':'Xem hình'};
$('home').onclick=()=>{events.delete(token());show()};
btn('Làm lại',$('home').onclick,document.querySelector('.foot'),'homeMobile');
for(let [id,a] of Object.entries({defaultV:'reset',angle:'angle',top:'top',more:'plus',less:'minus'}))$(id).onclick=()=>studio?.view(a);
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('main').requestFullscreen()}catch{$('status').textContent='Khung bài đang giới hạn toàn màn hình. Dùng Xem hình để thu bảng câu hỏi.'}};
$('teacher').ontoggle=()=>{if($('teacher').open)stop()};
$('save').onclick=()=>{
 const value=$('word').value.trim();
 if(!value||k===1&&!$('line').value.trim()||k>=2&&!$('sol').value.trim())return;
 d.steps[k].cau_hoi=value;if(k===1)d.frames[i]=$('line').value.trim();if(k>=2)(k===2?d.quiz:k===3?d.game:d.apply).why=$('sol').value.trim();
 const keep=i;events.delete(token());show();if(k===1)seek(keep)
};
$('restore').onclick=()=>{const old=original.find(x=>x.ma===d.ma);d.steps[k]=structuredClone(old.steps[k]);if(k===1)d.frames=old.frames.slice();if(k===2)d.quiz=structuredClone(old.quiz);if(k===3)d.game=structuredClone(old.game);if(k===4)d.apply=structuredClone(old.apply);events.delete(token());show()};
$('peek').onclick=()=>{setNote(k===2?d.quiz.why:k===3?d.game.why:k===4?d.apply.why:d.frames.at(-1));$('teacher').open=false};
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();}});window.addEventListener('hashchange',address);address();
})();
