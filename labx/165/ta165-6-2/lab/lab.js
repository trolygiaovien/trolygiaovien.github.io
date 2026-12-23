(()=>{
'use strict';
const $=id=>document.getElementById(id),data=window.LESSONS162,original=JSON.parse(JSON.stringify(data)),root=$('stage'),names=['Khởi động','Khám phá','Luyện tập','Tìm đúng','Vận dụng'],events=new Set();
let target=0;let d,k=0,i=0,run=null,studio=null,frame=-1,answered=false,dx=[],practice=0;
const btn=(label,fn,p,id)=>{let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;if(id)b.id=id;p.append(b);return b};
try{if(window.THREE)studio=window.Table162(root,(msg,label)=>picked(msg,label))}catch(err){console.warn('Dùng hình tĩnh khi thiếu WebGL')}
window.check162=()=>studio?.diagnose();if(!studio){['defaultV','angle','more','less','top'].forEach(id=>$(id).disabled=true);$('status').textContent='Ảnh từng lượt · Thiết bị chưa bật WebGL'}
const tell=loai=>{if(window.parent!==window)window.parent.postMessage({loai,ma:d.ma,b:d.steps[k].id},location.protocol==='file:'||location.origin==='null'?'*':location.origin)};
let context=null,voices=[],toneRun=0;
function quiet(){
 cancelAnimationFrame(toneRun);toneRun=0;
 voices.forEach(o=>{try{o.stop();o.disconnect()}catch{}});voices=[];
 if($('tone')){$('tone').textContent='▶ Nghe và xem dùi gõ';$('tone').setAttribute('aria-pressed','false')}
}
function music(area){
 const z=d;
 const button=btn('▶ Nghe và xem dùi gõ',async()=>{
  if(toneRun||voices.length){quiet();return}
  stop();
  try{
   context??=new AudioContext();await context.resume();
   if(d!==z||k!==1||!button.isConnected)return;
   const base=context.currentTime+.08;let t=base;
   for(let [hz,len]of d.notes){
    if(hz>0)for(let [ratio,vol,decay] of [[1,.135,.64],[3.99,.031,.21],[9.13,.013,.13]]){
     const o=context.createOscillator(),g=context.createGain();o.type='sine';o.frequency.value=hz*ratio;
     g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(vol,t+.0045);g.gain.exponentialRampToValueAtTime(.00001,t+Math.min(len+.038,decay));
     g.connect(context.destination);o.connect(g);o.start(t);o.stop(t+len+.042);voices.push(o)
    }
    t+=len
   }
   button.setAttribute('aria-pressed','true');button.textContent='Ⅱ Dừng nghe';seek(0);
   function tick(){
    let u=Math.max(0,Math.min(1,(context.currentTime-base)/(t-base))),j=Math.min(3,Math.floor(3*u+1e-8));
    while(i<j)seek(i+1);$('range').value=3*u;if(studio)studio.display(d,u);
    if(u>=1){quiet();return}toneRun=requestAnimationFrame(tick)
   }
   tick()
  }catch{quiet();setNote('Thiết bị chưa phát được mẫu âm. Em có thể quan sát từng thanh đàn.')}
 },area,'tone');button.setAttribute('aria-pressed','false');
 let hint=document.createElement('small');hint.textContent='Giai điệu luyện tập tự soạn · âm thanh tổng hợp. Chạy mẫu để xem chậm không tiếng.';area.append(hint)
}
let player=null;
function silence(){if(player){player.pause();player.removeAttribute('src');player.load();player=null}}
function listen(area){
 const a=d.audio,advice=document.createElement('small'),button=btn('▶ Nghe '+a.title,async()=>{
  if(player&&!player.paused){player.pause();return}
  if(!player)player=new Audio(a.file);
  player.volume=.5;const local=player;
  const reset=()=>{button.textContent='▶ Nghe '+a.title;button.setAttribute('aria-pressed','false')};
  local.onpause=reset;local.onended=reset;local.onplay=()=>{button.textContent='Ⅱ Dừng nghe';button.setAttribute('aria-pressed','true')};
  try{if(local.ended)local.currentTime=0;await local.play()}catch{if(local===player)advice.textContent='Chưa phát được âm thanh. Em vẫn có thể trả lời bằng cách quan sát.'}
 },area,'hear');
 button.setAttribute('aria-pressed','false');advice.textContent=a.note+' · '+a.artist+' · '+a.license;advice.style.cssText='display:block;margin:5px 0 12px;line-height:1.42;color:#405c5a';area.append(advice)
}
function stop(){quiet();cancelAnimationFrame(run);run=null;$('play').textContent='▶ Chạy mẫu';$('play').setAttribute('aria-pressed','false')}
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
 if(studio)studio.display(d,i/3);else{let img=document.createElement('img');img.src=window.art165[d.render][i];img.alt=d.frames[i];root.replaceChildren(img);$('marks').replaceChildren();for(let x of d.labels){let b=btn(x.name,()=>{picked(x.name+' · '+x.note,x.name);for(let e of $('marks').children)e.setAttribute('aria-pressed',String(e===b))},$('marks'))}}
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
 
 silence();stop();$('real').close();$('compare').close();$('work').classList.remove('fold');$('fold').textContent='Xem hình';$('teacher').open=false;dx=[];answered=false;practice=0;
 const st=d.steps[k];for(let op of $('book').options){if(op.dataset.n)op.textContent=op.dataset.n;else op.dataset.n=op.textContent}$('book').value=d.ma;$('title').textContent=d.display_title;
 $('meta').textContent=d.subject+' '+d.grade+'   /   '+d.scene.toUpperCase();$('source').textContent=d.subject+' '+d.grade+' · '+(d.volume?'Tập '+d.volume+' · ':'')+d.pageLabel+' · '+d.ma+(d.texture?' · Bề mặt thiên thể © Solar System Scope · CC BY 4.0':'');
 $('now').textContent=String(k+1).padStart(2,'0')+' / '+names[k].toUpperCase();$('mins').textContent=st.thoi_luong_phut+' phút';
 $('prompt').textContent=st.cau_hoi;$('prev').disabled=k===0;$('next').disabled=k===4;
 $('done').textContent=events.has(token())?'✓ Đã xong':'Xong bước';$('done').disabled=events.has(token())||k===1||k===2||k===3;
 $('nav').replaceChildren();d.steps.forEach((z,j)=>{const b=btn(names[j],()=>route(d,j),$('nav'));const n=document.createElement('span');n.textContent=String(j+1);b.prepend(n);if(k===j)b.setAttribute('aria-current','step')});
 const area=$('actions');area.replaceChildren();setNote('');
 function p(txt){let a=document.createElement('p');a.textContent=txt;area.append(a);return a}
 if(k===0){p('Em quan sát và chia sẻ với bạn. Sau đó chuyển sang Khám phá để kiểm tra.');$('done').textContent=events.has(token())?'✓ Đã xong':'Em đã dự đoán'}
 if(k===1){let l=p('');l.id='trail';l.className='state';p(d.context||'Chọn chi tiết để xem chú thích. Có thể đổi nhịp chạy ở mục Giáo viên.')}
 if(k===2){
  const q=d.quiz;
 if(true){
  $('title').textContent=d.subject+" · Lớp "+d.grade+ (d.unit?" · Unit "+d.unit:"")+" · Luyện tập";
  $('meta').textContent="TRẢ LỜI THEO NGỮ CẢNH";
  $('book').selectedOptions[0].textContent='Chọn bài · '+d.ma;
 }
  q.options.forEach((v,j)=>{let b=btn(String.fromCharCode(65+j)+'.  '+v,()=>{
    if(answered)return;practice++;
    if(j!==q.correct){b.classList.add('bad');setNote(q.hint||'Thử quan sát lại mô hình. Chi tiết nào giúp em loại lựa chọn này?');return}
    answered=true;b.classList.add('good');area.querySelectorAll('button').forEach(a=>a.disabled=true);setNote('Đúng rồi. '+q.why,true);$('done').disabled=events.has(token())
   },area);b.dataset.idx=j})
 }
 if(k===3){target=0;p(studio?'Chạm vào vật hoặc chọn nhãn dưới hình. Tìm đúng cả hai để hoàn thành.':'Chọn nhãn dưới hình. Tìm đúng cả hai để hoàn thành.');}
 if(k===1&&d.audio)listen(area);if(k===1&&d.notes)music(area);
 if(k===1)btn('So sánh hai mốc',compare,area,'compareBtn');
 if(k===1&&d.photo){
  const see=btn('',viewPhoto,area,'photo'),thumb=document.createElement('img'),label=document.createElement('span');
  thumb.src=d.photo.file;thumb.alt='';label.textContent='Ảnh thật · Mở rộng';
  const idea=document.createElement('small');idea.textContent=d.photo.question;label.append(idea);see.append(thumb,label)
 }
 if(k===4){
  const entry=document.createElement('textarea'),label=document.createElement('label');entry.id='idea';entry.maxLength=600;entry.rows=2;label.htmlFor='idea';label.textContent='Em có thể nói với bạn hoặc ghi lại ý của mình.';if(d.grade===1){p('Em hãy nói hoặc làm mẫu cùng thầy cô.')}else area.append(label,entry);
  $('done').textContent=events.has(token())?'✓ Đã xong':'Em đã trình bày';
  if(events.has(token()))setNote(d.apply.why,true)
 }
 $('marks').hidden=k===2&&!d.notes;$('deck').hidden=k!==1;$('range').max=d.frames.length-1;
 resetView();fill();seek([0,0,d.cover,d.cover,d.cover][k]);
 $('findCue').hidden=k!==3;if(k===3){cue();$('tip').textContent=''}
}
function cue(){
 const t=target<2?'Lượt '+(target+1)+'/2 · '+d.find[target].ask:'Đã tìm đúng cả hai chi tiết';
 $('findCue').textContent=t;$('note').textContent=t;
}
function picked(msg,label){
 if(!d)return;
 if(k===2&&!d.notes)return;if(k!==3||target>=2){$('tip').textContent=msg;return}
 const q=d.find[target];
 if(label!==q.label){$('tip').textContent='Chưa đúng. Em thử nhìn lại nhé.';setNote('Em vừa chọn “'+label+'”. Hãy thử một chi tiết khác.');return}
 target++;cue();$('tip').textContent='Đúng rồi! '+q.why;
 setNote(target===2?d.find.map(t=>t.why).join(' ')+' '+d.game.why:q.why,true);
 $('done').disabled=target!==2||events.has(token())
}
function compare(){
 player?.pause();stop();const pane=$('two'),a=d,arr=[];pane.replaceChildren();
 $('pairTask').textContent='Em nhận thấy điều gì thay đổi giữa hai mốc? Chỉ vào chi tiết làm căn cứ cho nhận xét của em.';
 const paint=()=>{for(let x of arr){
   let j=Number(x.sel.value);x.pic.src=window.art165[a.render][j];x.pic.alt=a.frames[j];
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
 stop();player?.pause();const a=d.photo,dlg=$('real'),im=dlg.querySelector('img');im.src=a.file;im.alt=a.alt;$('ask').textContent=a.question;$('credit').textContent=a.artist+' · '+a.license+' · Nguồn chi tiết trong photos.json';dlg.showModal()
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
 if(!rec||b&&!rec.steps.some(s=>s.id===b)){silence();stop();$('work').hidden=true;$('nav').hidden=true;$('source').textContent='';$('title').textContent='Không tìm thấy mã bài hoặc bước. Hãy chọn lại bài.';$('book').selectedIndex=-1;d=null;return}
 $('work').hidden=false;$('nav').hidden=false;route(rec,Math.max(0,rec.steps.findIndex(s=>s.id===b)))
}
$('book').replaceChildren(...data.map(x=>new Option('Lớp '+x.grade+' · '+x.display_title,x.ma)));$('book').onchange=()=>{location.hash=$('book').value+'&b='+data.find(a=>a.ma===$('book').value).steps[0].id};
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
window.refreshAtlas=()=>{if(studio&&d)studio.redraw()};document.addEventListener('visibilitychange',()=>{if(document.hidden){player?.pause();stop();}});window.addEventListener('hashchange',address);address();
})();
