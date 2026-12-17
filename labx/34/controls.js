cv.width=960;cv.height=690;
function stop(){run=false;$('play').textContent=phase?'▶ Tiếp tục':'▶ Chạy mẫu'}
function reset(){phase=0;stop();yaw=pitch=0;if(['L08-220','L09-215','L08-023','L01-364','L01-367','L01-374','L02-070','L06-144'].includes(L.code)){yaw=.52;pitch=.38}$('gap').value=0;$('layer').value=1;$('zoom').value=100;draw()}
function tick(now){if(!run)return;if(now<=last){requestAnimationFrame(tick);return}phase+=Math.min(100,now-last);last=now;let prevStep=$('layer').value;let r=Math.min(1,phase/((L.h+2)*1800));$('layer').value=Math.min(L.h,1+Math.floor(r*L.h));$('gap').value=65*Math.sin(Math.PI*r);if(prevStep!==$('layer').value)draw();if(r===1){phase=0;stop()}else requestAnimationFrame(tick)}
$('play').onclick=()=>{if(run)return stop();run=true;last=performance.now();$('play').textContent='Ⅱ Tạm dừng';requestAnimationFrame(tick)};
function adjust(){silence();phase=0;stop();draw()}
for(let id of ['layer','gap','zoom','reveal'])$(id).oninput=adjust;
$('up').onclick=()=>{yaw=0;pitch=Math.PI/2;adjust()};$('front').onclick=()=>{yaw=pitch=0;adjust()};$('reset').onclick=reset;
for(let [id,n] of [['left',-1],['right',1]])$(id).onclick=()=>{yaw+=n*.3;adjust()};
let drag;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};cv.onlostpointercapture=()=>drag=null;cv.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.012;pitch=Math.max(-1.57,Math.min(1.57,drag[3]+(e.clientY-drag[1])*.012));adjust()};
function speak(s){silence();audio.src='audio/'+L.id+s+'.mp3';audio.play().catch(()=>{$('saved').textContent='Không phát được âm thanh. Kiểm tra thư mục audio.'})}
$('voice').onclick=()=>speak('');$('end').onclick=()=>speak('_end');$('en').onclick=()=>speak('_en');$('mute').onclick=silence;
;(()=>{const query=new URLSearchParams(location.search);if(!lessons.some(l=>(!query.get('lop')||query.get('lop')==l.grade)&&(!query.get('mon')||query.get('mon')===l.subject.replace(/ \d+$/,'')))){document.querySelector('main').innerHTML='<section style="padding:30px"><h2>Không có bài khớp với lớp và môn đã chọn</h2><a href="DANH_MUC.html">Chọn lại trong danh mục</a></section>';return}const scope=l=>(!query.get('lop')||query.get('lop')==l.grade)&&(!query.get('mon')||query.get('mon')===l.subject.replace(/ \d+$/,''));
function filter(g,i){group=g;$('sel').replaceChildren();lessons.forEach((l,j)=>{if(scope(l)&&(!g||l.group===g))$('sel').add(new Option('Lớp '+l.grade+' · '+l.title+' · '+l.id,j))});for(let b of $('topics').children)b.className=b.dataset.g===g?'active':'';choose(i??+$('sel').value)}
for(let g of ['',...new Set(lessons.filter(scope).map(l=>l.group))]){let b=document.createElement('button');b.textContent=g||'Tất cả';b.dataset.g=g;b.onclick=()=>filter(g);$('topics').append(b)}
$('sel').onchange=()=>choose(+$('sel').value);
for(let [id,n] of [['prev',-1],['next',1]])$(id).onclick=()=>{let q=$('sel');q.selectedIndex=(q.selectedIndex+n+q.length)%q.length;choose(+q.value)};
for(let id of ['guess','area','memo'])$(id).oninput=()=>{try{localStorage.setItem('xr34-'+L.id+id,$(id).value)}catch{$('saved').textContent='Hãy tải phiếu để lưu.'}if(id!=='memo')$(id==='guess'?'response':'reply').textContent=''};
$('save').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([[L.id+' • '+L.title,$('question').textContent,$('challenge').textContent,$('log').innerText,$('pair').textContent,$('goal').textContent,'Dự đoán: '+$('guess').value,$('response').textContent,'Vận dụng: '+$('area').value,$('reply').textContent,'Ghi chú: '+$('memo').value].join('\n')],{type:'text/plain;charset=utf-8'}));a.download=L.id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
$('print').onclick=()=>print();$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
function hash(){let i=lessons.findIndex(l=>l.id===+location.hash.slice(1));if(i!==pos||!L)filter('',i>=0&&scope(lessons[i])?i:undefined)}
onhashchange=hash;hash()


})();