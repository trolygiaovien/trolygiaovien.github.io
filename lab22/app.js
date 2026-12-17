'use strict';
const el=id=>document.getElementById(id), canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const nav=document.querySelector('nav'),params=new URLSearchParams(location.search);
let lesson,s,q,attempt,helped,elapsed,previous=0,drag,done;
const preferred={transpose16:"b",solar:'planet',box:'fold',circuit:'closed',fractions:'num',water:'stage',molecules:'kind',blood:'loop',clock:'minute',line:'x',fall:'tick',slice:'pct',sectors:'parts',gears:'deg',energy:'pos',refract:'angle',cell:'focus',rainfall:'month',motion:'t',states:'step',binarysearch:'step',harmonic:'phase',mirror:'angle',vectors:'angle',dice:'seed',shadow:'a',globe:'lon',change:'qty',discount:'pct',lever:'dl',spring:'force',solution:'sugar',ramp:'h',helix:'turn',echo:'d',beat:'bpm'};
let running=false,paused=false,field,startValue,phase=0,first=[],snap=[],prediction='',autoLast=0;
function candidates(){
 return lesson.fields.filter(([id,n,lo])=>!['play','speed','slow','labels','show','pitch'].includes(id)&&(typeof lo!=='boolean'||id==='closed'))
}
function statusRun(){
 el('run14').textContent=running?'Ⅱ Tạm dừng':paused?'▶ Tiếp tục':'▶ Trình chiếu';
 el('run14').setAttribute('aria-pressed',String(running))
}
function halt14(keep=true){if(keep&&lesson.words20)en20.pause();
 if(running&&'play' in s){s.play=false;sync()}
 paused=keep&&(running||paused);running=false;statusRun()
}
let score21=[],stamp21='';
function refresh21(reset=false){
 let enabled=!!lesson.paint21;
 el('choose21').hidden=!enabled;
 let stamp=lesson.id+'-'+s.a;
 if(reset){score21=[];stamp21=''}
 if(stamp21!==stamp){el('cards21').replaceChildren();el('feedback21').textContent='';stamp21=stamp}
 el('choose21').disabled=enabled&&s.a>=6;
 el('marks21').textContent=enabled&&score21.length?'Chọn hình · Đúng lần đầu '+score21.filter(Boolean).length+'/'+score21.filter(z=>z!==undefined).length:''
}
function challenge21(){
 halt14(false);en20.pause();el('stopvi').click();
 let root=el('cards21'),m=s.a+1,L=lesson;
 if(!L.paint21||m>6)return;
 el('reply19').replaceChildren();root.replaceChildren();el('feedback21').textContent='Chọn hình ở bước '+m+'. '+L.goal;
 let correct=Math.floor(Math.random()*3),variants=[0,1,2];[variants[0],variants[correct]]=[variants[correct],variants[0]];
 variants.forEach((alt,index)=>{
 let b=button(root,'',()=>{
 if(L!==lesson||s.a!==m-1)return;
 score21[m-2]??=alt===0;
 change18(1);
 el('feedback21').textContent=(alt===0?'Đúng! ':'Em chọn '+String.fromCharCode(65+index)+'. Đáp án là '+String.fromCharCode(65+correct)+'. ')+L.words20[m-1][1]+' '+L.goal;
 });
 let pic=document.createElement('canvas');pic.width=720;pic.height=472;
 let g=pic.getContext('2d');g.scale(.8,.8);L.paint21(g,m,s,alt);
 b.append(pic);b.append('Hình '+String.fromCharCode(65+index))
 })
}
el('choose21').onclick=challenge21;

const en20=new Audio();let key20='',listening20=false,log20=[];
function show20(){
 let active=!!lesson.words20;el('panel20').hidden=!active;
 if(!active)return;
 let key=lesson.id+'_'+s.a;
 if(key!==key20){en20.pause();key20=key;listening20=false;el('listen20').hidden=true;el('listen20').replaceChildren();el('state20').textContent=''}
 let [e,v]=lesson.words20[s.a-1];el('line20').textContent=e;el('line20').hidden=listening20;el('vi20').textContent=v;el('vi20').hidden=listening20||!el('translate20').checked;
 el('msg20').textContent=log20.length?'Lần đầu đúng '+log20.filter(Boolean).length+' / '+log20.filter(x=>x!==undefined).length:''
}
function play20(){
 el('stopvi').click();en20.pause();en20.src='audio/'+key20+'.mp3';en20.playbackRate=+el('ratevi').value;
 en20.play().catch(e=>{if(e.name!=='AbortError')el('state20').textContent='Không mở được âm thanh. Kiểm tra thư mục audio.'})
}
function init20(){
 en20.pause();key20='';log20=[];listening20=false;el('listen20').hidden=true;show20()
}
el('translate20').onchange=show20;
el('hear20').onclick=()=>{halt14(false);play20()};
el('practice20').onclick=()=>{
 halt14(false);let r=el('listen20');r.replaceChildren();r.hidden=false;listening20=true;el('reply19').replaceChildren();
 let [opts,k]=lesson.listen20(s.a);let p=document.createElement('strong');p.textContent='Nghe rồi chọn nghĩa đúng';r.append(p);
 opts.forEach((v,n)=>button(r,v,()=>{log20[s.a-1]??=n===k;if(n!==k){el('state20').textContent='Chưa đúng. Nghe lại rồi thử lần nữa.';show20();play20();return}
 r.hidden=true;listening20=false;el('state20').textContent='Đúng! '+v;draw()}));
 el('state20').textContent='';draw();play20()
};
el('close20').onclick=()=>{listening20=false;el('listen20').hidden=true;el('state20').textContent='';en20.pause();draw()};
document.addEventListener('click',e=>{if(['readvi','end15','stopvi','try19'].includes(e.target.id))en20.pause();if(lesson.words20&&['readvi','end15'].includes(e.target.id))halt14(false)},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)en20.pause()});

const say19=new Audio();
function reset19(){say19.pause();el('try19').hidden=!lesson.future;el('say19').hidden=!lesson.id.match(/^lab19_(09[1-9]|100)$/);el('reply19').replaceChildren()}
function setup14(){
 reset19();init20();refresh21(true);el('modes22').hidden=!lesson.compare22;el('graph22').checked=false;el('table22').checked=false;el('data22').hidden=true;
 el('steps18').hidden=!/^lab(?:1[89]|2[01234])_/.test(lesson.id);
 running=paused=false;first=[];snap=[];phase=0;prediction='';
 el('predict14').value='';el('result14').replaceChildren();el('obs14').replaceChildren();
 const list=candidates(),menu=el('field14');menu.replaceChildren();
 for(const [id,name] of list)menu.add(new Option(id==='closed'?'Công tắc':name.split('|')[0],id));
 menu.value=/^lab(?:1[89]|2[01234])_/.test(lesson.id)?'a':preferred[lesson.id]||list.find(f=>f[0]==='yaw')?.[0]||list[0][0];
 if(menu.selectedIndex<0)menu.selectedIndex=0;
 field=list[menu.selectedIndex];statusRun();el('guide14').textContent='Dự đoán trước khi chạy. Có thể kéo thanh trượt để tự điều khiển.';
}
function end14(){
 if(/^lab(?:1[89]|2[01234])_/.test(lesson.id)&&field[0]==='a')return field[3];
 if(field[0]==='a'&&/^lab17_06[1-9]$|^lab17_070$/.test(lesson.id))return 10;
 if(field[0]==='a'&&['spinEarth','meridian','latitudeArc','orbitSat','planetYear','minuteSweep','wheelTurns','forest16','pond16','reserve16','habitat16','flock16','waterPlant16','cleanup16','oscX16','oscV16','oscA16','oscK16','oscP16','cycleCount16'].includes(lesson.id))return 10;
 const [id,n,lo,hi]=field;
 if(lesson.id==='fall'&&id==='tick')return Math.ceil(10*Math.sqrt(2*s.height/(s.gravity?9.81:10)));
 return ({sort:'step',binarysearch:'step',motion:'t'})[lesson.id]===id?hi:null
}
function launch14(){
 if(running){halt14();return}
 if(!paused){phase=0;if(end14()!=null&&s[field[0]]>=end14())s[field[0]]=field[2];startValue=s[field[0]]}
 if('play' in s)s.play=true;
 autoLast=performance.now();running=true;paused=false;statusRun();sync();if(lesson.words20&&field[0]==="a"&&el("auto20").checked)play20()
}
function advance14(dt){
 const [id,name,lo,hi,init,unit='']=field,choices=Array.isArray(lo)?lo:typeof lo==='boolean'?['Mở','Đóng']:null;
 if(lesson.words20&&!en20.paused&&el("auto20").checked&&field[0]==="a")return;phase+=dt*Number(el('speed14').value);
 let v;
 if(choices){
 const i=(Number(startValue)+Math.floor(phase/3000))%choices.length;
 v=typeof lo==='boolean'?Boolean(i):i
 }else if(end14()!=null){
 v=Math.min(end14(),startValue+Math.floor(phase*Math.max(1,end14()-lo)/(/^lab(?:1[89]|2[01234])_/.test(lesson.id)?Math.min(20000,Math.max(3000,(end14()-lo)*1250)):10000)));
 if(v===end14())halt14(false)
 }else if(id==='yaw')v=Math.floor((startValue+phase*360/24000)%360);
 else{
 let span=hi-lo,step=Math.max(10000,Math.min(20000,span*750)),t=(phase/step+(startValue-lo)/span)%2;
 v=Math.round(lo+span*(1-Math.abs(t-1)))
 }
 if(s[id]!==v){
 s[id]=v;sync();if(lesson.words20&&id==="a"&&el("auto20").checked)play20();
 if(choices||['piano','chord'].includes(lesson.id))el('in-'+id)?.dispatchEvent(new Event('change',{bubbles:true}))
 }
 el('guide14').textContent=(id==='closed'?'Công tắc':name)+' · '+(choices?choices[Number(v)]:v+unit)
}
function take14(){
 const f=lesson.fields.map(([id,n,lo,h,d,u=''])=>typeof lo==='boolean'?n.split('|')[s[id]?0:1]:n+' '+(Array.isArray(lo)?lo[s[id]]:s[id]+u));
 snap.push(f.join(' · ')+' — '+Array.from(el('metrics').children,x=>x.textContent).join(' / '));
 if(snap.length>2)snap.shift();
 el('obs14').replaceChildren();snap.forEach((v,i)=>{let p=document.createElement('p');p.textContent=(i?'B · ':'A · ')+v;el('obs14').append(p)})
}
function results14(){
 let n=first.filter((x,i)=>x===lesson.quiz[i][2]).length;
 return ['Đúng lần đầu · '+n+'/'+lesson.quiz.length+'   |   Đã trả lời '+first.length+' câu',...first.map((x,i)=>{let [prompt,a,k,r]=lesson.quiz[i];return (x===k?'✓ ':'Cần ôn · ')+prompt+' — '+a[x]+(x===k||i===q&&!done?'':' • '+r)})].join('\n')
}
function export14(){
 let a=document.createElement('a');a.download=lesson.id+'-phieu-hoc.txt';
 let txt=[lesson.name,lesson.goal,...(lesson.split24?['Tự chia · '+el('out24').textContent,el('reply24').textContent]:[]),...(lesson.compare22?['Số liệu đã quan sát',...lesson.words20.slice(0,s.a).map(x=>x[1]+' Chênh lệch '+x[3]+' '+x[2][2]+'.')]:[]),...(lesson.paint21?['Chọn hình lần đầu · '+[2,3,4,5,6].map(n=>'Bước '+n+' '+(score21[n-2]==null?'chưa làm':score21[n-2]?'đúng':'cần ôn')).join(' / ')]:[]),'Dự đoán — '+el('predict14').value,...snap.map((x,i)=>(i?'B · ':'A · ')+x),'Ghi chú — '+el('memovi').value,...(lesson.words20?['Luyện nghe lần đầu · '+lesson.words20.map((f,i)=>'Bước '+(i+1)+' '+(log20[i]==null?'chưa làm':log20[i]?'đúng':'cần ôn')).join(' / ')]:[]),results14()].join('\n\n');
 a.href=URL.createObjectURL(new Blob(['\ufeff'+txt],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
el('run14').onclick=launch14;
function change18(n){
 halt14(false);el('field14').value='a';field=candidates()[0];s.a=Math.max(field[2],Math.min(field[3],s.a+n));sync();el('guide14').textContent='Bước '+s.a+' / '+field[3]
}
el('prev18').onclick=()=>change18(-1);el('next18').onclick=()=>change18(1);
el('field14').onchange=()=>{halt14(false);field=candidates()[el('field14').selectedIndex];el('guide14').textContent='Nhấn Trình chiếu để chạy thông số vừa chọn.'};
el('again14').onclick=()=>{halt14(false);elapsed=0;const [id,n,lo]=field;s[id]=Array.isArray(lo)?0:lo;launch14()};
el('snap14').onclick=take14;el('download14').onclick=export14;
for(const event of ['pointerdown','input','click'])el('controls').addEventListener(event,()=>halt14(false),true);
canvas.addEventListener('pointerdown',()=>halt14(false),true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt14()});


function button(parent,label,action){
 const b=document.createElement('button'); b.textContent=label;b.onclick=action;parent.append(b);return b;
}
function report(type,extra={}){
 const detail={type,lesson:lesson.id,version:1,...extra};
 window.dispatchEvent(new CustomEvent('lab-event',{detail}));
 const origin=params.get('parentOrigin');
 if(parent!==window&&origin&&/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(origin))parent.postMessage({channel:'tlgv-lab',...detail},origin);
}
function controls(){
 const root=el('controls');root.replaceChildren();
 for(const [id,name,lo,hi,initial,unit=''] of lesson.fields){
  if(typeof lo==='boolean'){
   const b=button(root,'',()=>{s[id]=!s[id];sync();});b.id='btn-'+id;b.dataset.name=name;continue;
  }
  const label=document.createElement('label');label.innerHTML='<div class="row">'+name+'<output id="out-'+id+'"></output></div>';
  const input=document.createElement(Array.isArray(lo)?'select':'input');input.id='in-'+id;input.setAttribute('aria-label',name);
  if(Array.isArray(lo))lo.forEach((v,i)=>input.add(new Option(v,i)));
  else{input.type='range';input.min=lo;input.max=hi}
  input.oninput=e=>{if(e&&e.isTrusted&&running)halt14(true);s[id]=+input.value;sync()};label.append(input);root.append(label);
 }
 sync();
}
function sync(){
 for(const [id,name,lo,hi,initial,unit=''] of lesson.fields){
  if(typeof lo==='boolean'){
   const b=el('btn-'+id);b.textContent=name.split('|')[s[id]?1:0];b.setAttribute('aria-pressed',String(s[id]));continue
  }
  el('in-'+id).value=s[id];el('out-'+id).textContent=Array.isArray(lo)?'':s[id]+unit;el('out-'+id).hidden=Array.isArray(lo);
 }
 draw();
}
function quiz(){
 const [question,options,correct,reason]=lesson.quiz[q];attempt=0;done=false;
 el('question').textContent=(q+1)+'/'+lesson.quiz.length+' · '+question;
 el('response').textContent='';el('answers').replaceChildren();el('next').hidden=true;
 options.forEach((v,i)=>button(el('answers'),v,()=>{
  if(done)return;first[q]??=i;attempt++;done=i===correct;
  const r=el('response');r.className=done?'ok':'';
  r.textContent=done?'Chính xác! '+reason:'Thử lại nhé. '+(lesson.tips?.[q]||lesson.hint);
  report('answer',{question:q+1,choice:i,correct:done,attempt,helped:helped||attempt>1});
  if(done){el('answers').children[i].classList.add('active');el('next').hidden=false;el('next').textContent=q===lesson.quiz.length-1?'Luyện lại từ đầu':'Câu tiếp theo →';if(q===lesson.quiz.length-1){el('result14').textContent=results14();report('finished')}}
 }));
}
function openLesson(l){
 lesson=l;s={};elapsed=0;drag=null;helped=false;q=0;
 for(const [id,name,lo,hi,v] of l.fields)s[id]=typeof lo==='boolean'?lo:v;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches&&'play'in s)s.play=false;
 for(const b of nav.children)b.setAttribute('aria-pressed',String(b.dataset.key===l.id));
 document.querySelector('h1').textContent=l.title;el('subject').textContent=l.subject;
 for(const k of ['goal','caption','hint'])el(k).textContent=l[k];
 canvas.className='yaw'in s?'drag':'';document.querySelector('details').open=false;
 controls();setup14();quiz();report('opened');
}
function draw(){
 ctx.clearRect(0,0,900,590);show20();refresh21();let metrics=lesson.draw(s,elapsed);show22();if(lesson.future){el('try19').disabled=s.a>=lesson.fields[0][3];say19.pause();el('reply19').replaceChildren()}if(/^lab(?:1[89]|2[01234])_/.test(lesson.id)){el('prev18').disabled=s.a<=lesson.fields[0][2];el('next18').disabled=s.a>=lesson.fields[0][3]}
 let html=metrics.map(v=>'<span>'+v+'</span>').join('');
 if(el('metrics').innerHTML!==html){el('metrics').innerHTML=html;canvas.setAttribute('aria-label',lesson.title+'. '+metrics.join('. '))}
}
function tick(now){
 if(now-previous>=33){if(running&&!document.hidden){advance14(Math.min(130,now-autoLast));autoLast=now}if(s.play&&!document.hidden){elapsed+=Math.min((now-previous)/1000,.08)*(s.speed||1)*(s.slow ? .2 : 1);draw()}previous=now}
 requestAnimationFrame(tick)
}
canvas.onpointerdown=e=>{if('yaw'in s){canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,s.yaw,s.pitch]}};
canvas.onpointermove=e=>{if(!drag)return;s.yaw=Math.round((drag[2]+(e.clientX-drag[0])*.65+3600)%360);s.pitch=Math.max(5,Math.min(90,Math.round(drag[3]+(e.clientY-drag[1])*.4)));sync()};
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>drag=null;
el('next').onclick=()=>{q=(q+1)%lesson.quiz.length;if(!q){first=[];el('result14').replaceChildren()}quiz()};
el('reset').onclick=()=>openLesson(lesson);
document.querySelector('details').ontoggle=e=>{if(e.target.open)helped=true};
el('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{el('full').textContent='Dùng F11 để phóng to'}};
document.onfullscreenchange=()=>el('full').textContent=document.fullscreenElement?'Thu nhỏ':'Toàn màn hình';
lessons.forEach(l=>button(nav,l.name,()=>openLesson(l)).dataset.key=l.id);
nav.style.display=params.get('embed')==='1'?'none':'';
openLesson(lessons.find(l=>l.id===params.get('lesson'))||lessons[0]);requestAnimationFrame(tick);
if(params.get('embed')!=='1'){
 const grades=l=>l.subject.match(/\d+/g)||[],bar=document.createElement('div'),sel=document.createElement('select'),count=document.createElement('span');
 bar.className='filter';sel.setAttribute('aria-label','Lọc theo lớp');sel.add(new Option('Tất cả các lớp',''));
 for(let n of [...new Set(lessons.flatMap(grades))].sort((a,b)=>a-b))sel.add(new Option('Lớp '+n,n));
 count.setAttribute('role','status');bar.append(sel,count);nav.before(bar);

 const search=document.createElement('input'),norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
 search.type='search';search.placeholder='Tìm bài, ví dụ: dong ho';search.setAttribute('aria-label','Tìm bài học');bar.insertBefore(search,count);
 const subject=document.createElement('select');subject.id='subjectFilter';subject.setAttribute('aria-label','Lọc theo môn');
 const subjects=l=>[l.subject.split(' · ')[0],...(l.id==='solar'?['ĐỊA LÍ']:l.id==='circuit'?['KHOA HỌC TỰ NHIÊN']:[])];
 subject.add(new Option('Tất cả các môn',''));
 for(let item of [...new Set(lessons.flatMap(subjects))].sort((a,b)=>a.localeCompare(b,'vi')))subject.add(new Option(item,item));
 bar.insertBefore(subject,search);
 let found=[];
 function filter(){
 const words=norm(search.value.trim()).split(/\s+/);
 found=lessons.filter((l,i)=>{let value=norm([l.name,l.subject,l.title,l.goal].join(' ')),ok=(!subject.value||(subjects(l).includes(subject.value)&&(!sel.value||!['solar','circuit'].includes(l.id)||subjects(l)[grades(l).indexOf(sel.value)]===subject.value)))&&(!sel.value||grades(l).includes(sel.value))&&words.every(w=>value.includes(w));nav.children[i].hidden=!ok;return ok});
 const score=l=>norm(l.name).includes(norm(search.value.trim()))?0:1;found.sort((a,b)=>score(a)-score(b));for(const b of nav.children)b.style.order=score(lessons.find(l=>l.id===b.dataset.key));count.textContent=found.length?found.length+' bài thực hành':'Không tìm thấy bài. Thử đổi lớp hoặc từ khóa.';
 }
 search.oninput=filter;search.onkeydown=e=>{if(e.key==='Enter'&&found.length)openLesson(found[0])};
 subject.onchange=sel.onchange=()=>{filter();if(found.length&&!found.includes(lesson))openLesson(found[0])};filter()
}

;(()=>{
const panel=document.createElement('div');
panel.className='soundbar';
panel.innerHTML='<button id="audioOn" aria-pressed="false">Bật âm thanh</button><label>Âm lượng <input type="range" min="0" max="100" value="35" id="volume"><output id="level">35%</output></label><button id="hear">Nghe minh họa</button><small id="audioNote"></small>';
canvas.after(panel);
let ac,bus,on=false,last=-1,beat=-1;
const toggle=el('audioOn'),volume=el('volume');
function stop(){if(bus){bus.disconnect();bus=null}beat=-1}
function reset(){stop();if(ac&&on){bus=ac.createGain();bus.gain.value=volume.value/100;bus.connect(ac.destination)}}
function tone(hz,d=.14,delay=0,amp=.19,end=hz,type='sine'){
 if(!on||!bus||document.hidden)return;
 const t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();
 o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.006);if(['duration','beats','chord','piano'].includes(lesson.id)&&d>.2)g.gain.setValueAtTime(amp,t+d-.055);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g).connect(bus);o.start(t);o.stop(t+d+.01)
}
function drops(n){for(let i=0;i<n;i++)tone(410+(i*127)%410,.107,i*.054,.09,1050+i*13)}
function pulse(){tone(138,.18,0,.42,59);tone(116,.14,.21,.32,65)}
const notes={freq:"Âm quy ước có tần số 180 + 45 × f (Hz) để nghe được.",piano:'Nghe nốt ứng với phím đang chọn.',beat:'Nghe hai ô nhịp, phách đầu cao hơn.',chord:'Chọn phát đồng thời hoặc rải nốt.',duration:'Nghe một ô nhịp 4/4.',beats:'Hai âm phát cùng lúc. Bắt đầu ở âm lượng thấp.',blood:'Nhịp tim minh họa, không dùng đo nhịp.',pendulum:'Một tiếng gõ khi con lắc đổi chiều.',water:'Tiếng giọt nước thay đổi theo mức mưa.',wave:'Tần số được nhân 180 để nghe được. Biên độ điều chỉnh độ lớn.',spring:'Lò xo càng cứng, tiếng rung minh họa càng cao.',circuit:'Tiếng công tắc và tín hiệu khi mạch kín có dòng điện.',dice:'Tiếng xúc xắc lăn mô phỏng.',clock:'Hai tiếng tích tắc minh họa.',array:'Mỗi hàng là một tiếng gõ.',share:'Mỗi bạn là một tiếng gõ.',layers:'Mỗi tầng là một nốt.',float:'Tiếng nước khi vật thay đổi vị trí.',mix:'Tiếng rót nước minh họa.',pressure:'Độ sâu tăng, âm minh họa trầm hơn.'};
function note(){el('audioNote').textContent=notes[lesson.id]||'Âm quy ước theo giá trị điều khiển. Thử kéo thanh trượt để nghe sự thay đổi.'}
function demo(id){
 if(!on||document.hidden)return;
 reset();let l=lesson.id;
 if(l.startsWith('lab17_')){
 let i=Number(l.slice(-3))-1,a=s.a,b=s.b||1;
 if(i>=10&&i<16){let hz=[20*a*2**b,500*a/b,850*(2*a-1)/b,1700*a/b,50*a*b,100*b/a][i-10];
 while(hz>2000)hz/=2;while(hz<80)hz*=2;tone(hz,.52,0,.1);el('audioNote').textContent='Âm nghe thử '+Math.round(hz*100)/100+' Hz · dịch quãng tám nếu ngoài dải 80–2000 Hz.';return}
 if(i===16||i===17){for(let k=0;k<a;k++)tone(k?480:720,.055,k*(i===16?3/b:b/10/a),.09);return}
 return tone(220+22*a,.13,0,.1)
 }
 if(l==='piano')return tone(440*2**(([0,2,4,5,7,9,11,12][s.note]-9)/12),1.4,0,.26);
 if(l==='beat'){for(let i=0;i<2*s.beats;i++)tone(i%s.beats?610:940,.12,i*60/s.bpm,.22);return}
 if(l==='chord'){[0,s.minor?3:4,7].forEach((n,i)=>tone(440*2**((n-9)/12),1.9,s.arp?i*.42:0,.13));return}
 if(l==='duration'){let n=2**s.unit,d=240/s.bpm/n;for(let i=0;i<n;i++)tone(392,d*.95,d*i,.21);return}
 if(l==='beats'){for(let f of [s.hz,s.hz+s.diff])tone(f,4,0,.135);return}
 if(l==='freq')return tone(180+45*s.a/s.b,.7);if(l==='pairs'||l==='join'){for(let i=0;i<Math.min(20,l==='join'?s.a+s.b:Math.floor(s.a/2));i++)tone(380+20*i,.09,i*.13);if((l==='join'?s.a+s.b:Math.floor(s.a/2))===0)tone(220);return}if(l==='echo'){tone(650,.08);tone(650,.08,s.d/170,.11);return}if(l==='ten'){for(let j=0;j<s.n;j++)tone(330+j*32,.12,j*.155,.14);if(!s.n)tone(220);return}if(l==='rainfall')return drops(1+Math.floor(s.rain/20));
 if(l==='gears'){for(let i=0;i<5;i++)tone(680,.055,i*.065,.18,145,'triangle');return}
 if(l==='lungs')return tone(155,.6,0,.16,180+s.air*2);
 if(l==='energy')return tone(210,.5,0,.17,210+42*(10-Math.abs(s.pos)));
 if(l==='balance')return tone(s.a*2===s.c&&s.b*2===s.c*3?740:285,.32);
 if(l==='blood')return pulse();
 if(l==='pendulum'||l==='clock'){tone(970,.07,0,.24,380,'triangle');if(l==='clock')tone(710,.08,.32,.22,310,'triangle');return}
 if(l==='water'){if(s.rain&&[0,3].includes(s.stage))drops(3*s.rain);else tone(310,.42,0,.12,s.stage===1?740:210);return}
 if(l==='wave')return tone(180*s.freq,.82,0,.035*s.amp);
 if(l==='spring')return tone(240*Math.sqrt(s.stiff/100),.78,0,.22,160*Math.sqrt(s.stiff/100),'triangle');
 if(l==='pressure')return tone(600-40*s.depth,.44);
 if(l==='circuit'){tone(850,.055,0,.29,130,'triangle');if(s.closed&&(s.parallel||s.b))tone(490,.24,.08);return}
 if(l==='dice'){for(let i=0;i<9;i++)tone(510+i%3*201,.065,.013*i*i,.23,180,'triangle');return}
 if(l==='mix'||l==='float')return drops(12);
 if(['array','share','layers'].includes(l)){let n=l==='array'?(s.flip?s.cols:s.rows):l==='share'?s.m:s.levels;for(let i=0;i<n;i++)tone(340+i*36,.16,i*.18,.22,285+i*36,'triangle');return}
 const field=lesson.fields.find(f=>f[0]===id)||lesson.fields[0],v=s[field[0]],lo=field[2],ratio=typeof lo==='boolean'?Number(v):Array.isArray(lo)?v/Math.max(1,lo.length-1):(v-lo)/(field[3]-lo);
 tone(260*2**(1.65*ratio),.32,0,.17);
}
async function enable(value){
 on=value;stop();
 if(on)try{ac??=new AudioContext();await ac.resume();if(!on)return;reset();demo()}catch{on=false;el('audioNote').textContent='Trình duyệt không mở được âm thanh. Hãy thử lại.'}
 toggle.textContent=on?'Tắt âm thanh':'Bật âm thanh';toggle.setAttribute('aria-pressed',String(on))
}
toggle.onclick=()=>enable(!on);el('hear').onclick=()=>on?demo():enable(true);
volume.oninput=()=>{el('level').textContent=volume.value+'%';if(bus)bus.gain.setTargetAtTime(volume.value/100,ac.currentTime,.009)};
volume.onchange=()=>{if(on)demo()};
el('controls').addEventListener('input',e=>{if(performance.now()-last<95)return;last=performance.now();demo(e.target.id.slice(3))});
el('controls').addEventListener('change',e=>demo(e.target.id.slice(3)));
el('controls').addEventListener('click',e=>{if(e.target.tagName==='BUTTON'){if(e.target.id==='btn-play'&&!s.play)stop();else demo(e.target.id.slice(4))}});
window.addEventListener('lab-event',({detail:d})=>{
 if(d.type==='opened'){reset();note()}
 if(d.type==='answer'&&on){reset();if(d.correct){tone(523);tone(659,.17,.11);tone(784,.26,.22)}else tone(360,.24,0,.15,260)}
});
document.addEventListener('visibilitychange',reset);
function rhythm(){
 if(on&&bus&&s.play&&!document.hidden){
 const l=lesson.id,period=l==='pendulum'?Math.PI*Math.sqrt(s.length/100/(s.place?1.62:9.81)):l==='blood'?1:l==='water'?1.3:0;
 if(period){let b=Math.floor(elapsed/period);if(beat!==b){if(beat>=0){if(l==='blood')pulse();else if(l==='pendulum')tone(970,.07,0,.24,380,'triangle');else if(s.rain&&[0,3].includes(s.stage))drops(s.rain*3)}beat=b}}
 }
 requestAnimationFrame(rhythm)
}
note();rhythm()
})();

;(()=>{
const ui=document.createElement('div');
ui.className='cosmos';
ui.innerHTML='<button id="cosmicPlay" aria-pressed="false">♫ Bật nhạc vũ trụ</button><label>Nhạc nền <input id="cosmicVol" type="range" min="0" max="100" value="32"><output id="cosmicPct">32%</output></label><span id="cosmicName"></span><small>Nhạc sáng tác để minh họa. Chọn hành tinh để đổi giai điệu.</small>';
canvas.after(ui);
const btn=el('cosmicPlay'),slider=el('cosmicVol'),themes=['Ánh bình minh','Mây vàng','Hành tinh xanh','Cát đỏ','Dải mây','Vành sáng','Băng ngọc','Biển sao'];
let audio,master,timer,playing=false,voices=new Set(),step=0,next=0;
function paint(){
 ui.hidden=lesson.id!=='solar';
 btn.textContent=playing?'Ⅱ Tắt nhạc vũ trụ':'♫ Bật nhạc vũ trụ';
 btn.setAttribute('aria-pressed',String(playing));
 if(!ui.hidden)el('cosmicName').textContent=planets[s.planet]+' · '+themes[s.planet]
}
function sound(n,t,len,attack,amp,pan,detune=0){
 const o=audio.createOscillator(),g=audio.createGain(),p=audio.createStereoPanner();
 o.frequency.value=440*2**((n-69)/12);o.detune.value=detune;
 p.pan.setValueAtTime(pan,t);p.pan.linearRampToValueAtTime(-pan*.48,t+len);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+attack);g.gain.exponentialRampToValueAtTime(.00005,t+len);
 o.connect(g).connect(p).connect(master);voices.add(o);o.onended=()=>voices.delete(o);o.start(t);o.stop(t+len+.02)
}
function schedule(){
 if(!master)return;
 if(next<audio.currentTime-.5)next=audio.currentTime+.04;
 while(next<audio.currentTime+.55){
 const i=s.planet,root=[50,45,38,40,33,36,43,31][i],scale=[0,2,4,7,9,12,14,16,19],j=step%8;
 if(j===0||j===4){
 const chord=[[0,7,14,16],[5,12,16,21],[9,16,19,26],[7,14,19,21]][Math.floor(step/4)%4];
 chord.forEach((v,k)=>{let n=root+v; sound(n,next,13,step===0?.65:2.25,.115/(1+.28*k),.16*(k-2));sound(n+12,next+.08,11,1.8,.032,k%2?.55:-.55,4.5)})
 }
 if(j!==3&&j!==6){
 const n=root+24+scale[(step*(i%3+2)+i+Math.floor(step/8))%9],p=.6*Math.sin(step*1.9+i);
 sound(n,next,3.7,.035,.073,p);sound(n+12,next,1.9,.018,.018,-p,2);
 sound(n,next+.46,3,.075,.027,-p);sound(n,next+.92,2.4,.09,.011,p)
 }
 next+=[1.02,1.32,1.44,1.19,1.75,1.56,1.63,1.89][i];step++
 }
}
function hush(){
 clearInterval(timer);
 if(!master)return;
 const old=master,t=audio.currentTime;master=null;
 old.gain.cancelScheduledValues(t);old.gain.setTargetAtTime(0,t,.035);
 for(const v of voices)v.stop(t+.22);voices.clear();setTimeout(()=>old.disconnect(),300)
}
function start(){
 hush();paint();if(!playing||ui.hidden||document.hidden||!audio)return;
 master=audio.createGain();master.gain.value=slider.value/100;master.connect(audio.destination);
 next=audio.currentTime+.035;step=0;schedule();timer=setInterval(schedule,240)
}
btn.onclick=async()=>{
 if(playing){playing=false;hush();paint();return}
 try{audio??=new AudioContext();await audio.resume();playing=lesson.id==='solar';start()}
 catch{playing=false;paint();el('cosmicName').textContent='Không thể phát nhạc trong trình duyệt này.'}
};
slider.oninput=()=>{el('cosmicPct').textContent=slider.value+'%';if(master)master.gain.setTargetAtTime(slider.value/100,audio.currentTime,.015)};
el('controls').addEventListener('input',e=>{if(e.target.id==='in-planet')start()});
window.addEventListener('lab-event',e=>{if(e.detail.type==='opened'){if(lesson.id!=='solar')playing=false;start()}});
document.addEventListener('visibilitychange',start);
window.addEventListener('pagehide',hush);paint()
})();

;(()=>{function reveal56(){const b=nav.querySelector('[aria-pressed=true]');if(!b||b.hidden||!nav.clientHeight)return;const y=b.getBoundingClientRect().top-nav.getBoundingClientRect().top;if(y<0||y+b.offsetHeight>nav.clientHeight)nav.scrollTop+=y-nav.clientHeight/2+b.offsetHeight/2}
window.addEventListener('lab-event',e=>{if(e.detail.type==='opened')reveal56()});reveal56()})();



;(()=>{
function keyAt(e){
 if(lesson.id!=='piano')return -1;
 const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*900/r.width,y=(e.clientY-r.top)*590/r.height;
 if(x<74||x>822||y<138||y>423||y<302&&[0,1,3,4,5].some(i=>x>=141+i*94&&x<=190+i*94))return -1;
 return Math.floor((x-74)/94)
}
canvas.addEventListener('click',e=>{let k=keyAt(e);if(k<0)return;s.note=k;sync();el('hear').click()});
canvas.addEventListener('pointermove',e=>canvas.style.cursor=keyAt(e)>=0?'pointer':'');
window.addEventListener('lab-event',e=>{if(e.detail.type==='opened')canvas.style.cursor=''})
})();

;(()=>{
const box=document.createElement('div');
box.className='coach';
box.innerHTML='<div class="narr"><button id="readvi">▶ Nghe lời dẫn</button><button id="stopvi">Dừng</button><select aria-label="Tốc độ giọng đọc" id="ratevi"><option value=".8">0,8×</option><option selected value="1">1×</option><option value="1.2">1,2×</option></select><button id="notesvi">Ghi chú</button></div><span id="voiceStatus" role="status"></span><div hidden id="padvi"><strong>Điều cần chú ý</strong><p id="tipvi"></p><label>Ghi chú của em<textarea id="memovi" rows="3" maxlength="4000" placeholder="Em dự đoán gì? Kết quả ra sao?"></textarea></label><button id="snapshotvi">Chèn số liệu hiện tại</button> <button id="savevi">Tải ghi chú</button><p id="savedvi"></p></div>';
canvas.before(box);
const finishVoice=new Audio();
const endBtn=button(el('result14').parentNode,'▶ Nghe kết luận',()=>{stop();finishVoice.playbackRate=+el('ratevi').value;finishVoice.currentTime=0;finishVoice.play().catch(()=>state.textContent='Kiểm tra thư mục audio.')});
endBtn.hidden=true;endBtn.id='end15';
window.addEventListener('lab-event',e=>{if(e.detail.type==='finished'&&lesson.hasEnd){endBtn.hidden=false;finishVoice.src='audio/'+lesson.id+'_end.mp3'}});
function stopEnd(){finishVoice.pause();endBtn.hidden=true}
el('next').addEventListener('click',stopEnd);
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishVoice.pause()});
const audio=new Audio(),mem=el('memovi'),state=el('voiceStatus'),read=el('readvi'),pad=el('padvi'),cache=new Map();
let key='';
function stop(){audio.pause();audio.currentTime=0;read.textContent='▶ Nghe lời dẫn';state.textContent=''}
function load(){stopEnd();stop();key='tlgv:note:'+lesson.id;audio.src='audio/'+lesson.id+'.mp3';audio.preload='none';pad.hidden=true;el('notesvi').setAttribute('aria-expanded','false');el('tipvi').textContent=lesson.caption+' '+lesson.hint;try{mem.value=cache.get(key)??localStorage.getItem(key)??''}catch{mem.value=cache.get(key)||''}el('savedvi').textContent='Ghi chú cá nhân trên thiết bị này. Tải về để giữ bản riêng.'}
read.onclick=async()=>{finishVoice.pause();if(!audio.paused){audio.pause();read.textContent='▶ Đọc tiếp';return}audio.playbackRate=+el('ratevi').value;try{await audio.play();read.textContent='Ⅱ Tạm dừng';state.textContent=''}catch(e){if(e.name!=='AbortError')state.textContent='Cần giữ thư mục audio cạnh tệp HTML để nghe lời dẫn.'}};
audio.onended=stop;el('stopvi').onclick=()=>{finishVoice.pause();stop()};el('ratevi').onchange=()=>audio.playbackRate=+el('ratevi').value;
el('notesvi').onclick=()=>{pad.hidden=!pad.hidden;el('notesvi').setAttribute('aria-expanded',String(!pad.hidden))};
mem.oninput=()=>{cache.set(key,mem.value);try{localStorage.setItem(key,mem.value);el('savedvi').textContent='Đã lưu trên trình duyệt này.'}catch{el('savedvi').textContent='Chỉ lưu tạm. Hãy tải ghi chú trước khi đóng.'}};
el('snapshotvi').onclick=()=>{mem.value+=(mem.value?'\n':'')+Array.from(el('metrics').children,e=>e.textContent).join(' • ');mem.oninput()};
el('savevi').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+lesson.name+'\n'+mem.value],{type:'text/plain;charset=utf-8'}));a.download=lesson.id+'-ghi-chu.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
window.addEventListener('lab-event',e=>{if(e.detail.type==='opened')load()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});load();
const link=document.createElement('a');link.href='MO_THUC_VAT.html';link.textContent='Bài mẫu • Khám phá mô thực vật ↗';link.className='plantlink';if(params.get('embed')!=='1')document.querySelector('header').append(link)
})();

;el('try19').onclick=()=>{
 halt14(false);let r=el('reply19'),n=s.a+1,[label,options,k]=lesson.future(n);r.replaceChildren();
 let p=document.createElement('p');p.textContent='Bước '+n+' · '+label+' sẽ là gì?';r.append(p);
 options.forEach((option,z)=>button(r,option,()=>{change18(1);r.textContent=(z===k?'Đúng! ':'Em chọn '+option+'. ')+label+' ở bước '+n+' là '+options[k]+'. Hãy đối chiếu với hình.'}))
};
el('say19').onclick=()=>{halt14(false);el('stopvi').click();say19.src='audio/'+lesson.id+'_'+s.a+'.mp3';say19.playbackRate=+el('ratevi').value;say19.play().catch(()=>el('reply19').textContent='Hãy kiểm tra thư mục audio.')};
for(let id of ['stopvi','readvi','end15'])el(id).addEventListener('click',()=>say19.pause());
document.addEventListener('visibilitychange',()=>{if(document.hidden)say19.pause()});

function show22(){setup24();
let panel=el('goal23');panel.hidden=!lesson.target;
if(lesson.target){
 let m=lesson.target,[x,y,u]=lesson.words20[s.a-1][2];
 panel.innerHTML='<b>Mục tiêu · '+m+' '+u+'</b>　Lượt '+s.a+' / 6<div>'+[x,y].map((v,k)=>'<span><strong>'+(k?'B':'A')+'</strong> · '+(v>=m?'Đạt từ lượt '+lesson.hits[k]:'Còn thiếu '+(m-v)+' '+u)+'<progress aria-label="Tiến độ '+(k?'B':'A')+'" value="'+Math.min(m,v)+'" max="'+m+'"></progress></span>').join('')+'</div>'
}

 let table=el('data22');
 table.hidden=!(lesson.compare22&&el('table22').checked);
 if(table.hidden)return;
 let key=lesson.id+'-'+s.a;if(table.dataset.key===key)return;
 table.dataset.key=key;let u=lesson.words20[0][2][2];
 table.innerHTML='<caption>Đơn vị · '+u+'</caption><thead><tr><th>Bước</th><th>A</th><th>B</th><th>So sánh</th><th>Chênh lệch</th></tr></thead><tbody>'+lesson.words20.slice(0,s.a).map(([e,v,[a,b]],i)=>'<tr><td>'+(i+1)+'</td><td>'+a+'</td><td>'+b+'</td><td>'+(a===b?'A = B':a>b?'A &gt; B':'A &lt; B')+'</td><td>'+Math.abs(a-b)+'</td></tr>').join('')+'</tbody>'
}
el('graph22').onchange=draw;el('table22').onchange=show22;

function setup24(){
 const box=el('lab24');box.hidden=!lesson.split24;if(box.dataset.id===lesson.id)return;box.dataset.id=lesson.id;box.open=false;if(box.hidden)return;
 const slider=el('move24'),[a,b,u]=lesson.words20[0][2],[c,d]=lesson.words20[1][2],A=2*a-c,B=2*b-d,sign=A>B?1:-1,from=sign>0?'A':'B',to=sign>0?'B':'A',total=A+B;
 el('task24').textContent='A có '+A+', B có '+B+' '+u+'. Chuyển từ '+from+' sang '+to+' để chênh lệch nhỏ nhất. Tìm lượng chuyển ít nhất nếu có hai cách.';
 slider.max=Math.max(A,B);slider.value=0;
 const calc=check=>{let n=+slider.value,x=A-n*sign,y=B+n*sign,gap=Math.abs(x-y),best=Math.floor(Math.abs(A-B)/2);
 el('bar24').firstElementChild.style.width=(100*x/total)+'%';
 el('out24').textContent='Chuyển '+n+' '+u+' · A = '+x+' · B = '+y+' · Tổng = '+total+' · Chênh lệch = '+gap;
 el('reply24').textContent=!check?'':n===best?'Đúng! '+(total%2?'Tổng lẻ nên hai phần nguyên gần nhất hơn kém nhau 1.':'Hai phần bằng nhau, mỗi phần là '+x+' '+u+'.'):gap===total%2?'Đã gần đều nhất. Thử chuyển ít hơn một đơn vị.':n<best?'Chuyển thêm. Mỗi đơn vị chuyển làm bên cho giảm 1 và bên nhận tăng 1.':'Đã chuyển quá nhiều. Thử giảm lượng chuyển.'};
 slider.oninput=()=>calc(false);el('try24').onclick=()=>calc(true);el('zero24').onclick=()=>{slider.value=0;calc(false)};calc(false);
}
