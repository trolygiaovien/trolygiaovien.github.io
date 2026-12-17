const $=id=>document.getElementById(id),cv=$('cv'),ctx=cv.getContext('2d'),audio=new Audio(),palette=['#4fd2bd','#ffc36a','#90b8ff','#f78e89','#ba99ec','#91d380','#5dd1e9'];
let L,yaw,pitch,run=false,phase=0,last=0,group='',pos=0;
function faces(){
 const n=+$('layer').value,g=$('gap').value*.013,scale=$('zoom').value/100/Math.hypot(L.w,L.z,L.h+(L.h-1)*g),out=[];
 for(let [x,y,z] of L.V){
 if(y>=n)continue;
 let o=[x-(L.w-1)/2,(y-(L.h-1)/2)*(1+g),z-(L.z-1)/2];
 for(let k=0;k<3;k++)for(let sign of [-1,1]){
 let pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{let a=o.slice();a[k]+=.476*sign;a[(k+1)%3]+=.476*u;a[(k+2)%3]+=.476*v;return a.map(v=>v*scale)});
 let rgb=palette[y].slice(1).match(/../g).map(c=>Math.round(parseInt(c,16)*[.73,sign>0?1:.58,.89][k]));
 out.push({pts,rgb,k,sign})
 }}
 return out
}
function draw(){
 let W=cv.width,H=cv.height,ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch),m=H*.88;
 const proj=([x,y,z])=>[W/2+m*(x*ca-z*sa),H/2-m*(y*cb-(x*sa+z*ca)*sb),y*sb+(x*sa+z*ca)*cb];
 ctx.clearRect(0,0,W,H);
 let list=faces().filter(f=>f.sign*[sa*cb,sb,ca*cb][f.k]>1e-7).map(f=>{let q=f.pts.map(proj);return {q,c:'rgb('+f.rgb.join(',')+')',d:q.reduce((s,p)=>s+p[2],0)}});
 for(let {q,c} of list.sort((a,b)=>a.d-b.d)){ctx.beginPath();q.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='#082539';ctx.lineWidth=1.3;ctx.stroke()}
 ctx.font='bold 20px system-ui';ctx.fillStyle='#e6ffff';ctx.fillText('Tầng 1–'+$('layer').value+' / '+L.h,22,35);ctx.font='17px system-ui';ctx.fillText('Kéo để xoay • Mỗi khối 1 cm³',22,H-18);
 let t=+$('layer').value;
 $('level').textContent=t;$('numbers').hidden=!$('reveal').checked;
 if($('reveal').checked) L.areas.slice(0,t).forEach((n,i)=>{ctx.fillStyle=palette[i];ctx.fillRect(W-155,25+(t-1-i)*31,15,15);ctx.fillText('T'+(i+1)+' · '+n+' khối',W-132,39+(t-1-i)*31)});
 $('status').textContent='Tầng '+t+' có '+L.areas[t-1]+' khối. Đang hiện '+L.areas.slice(0,t).reduce((a,b)=>a+b)+' khối.';
 $('line').textContent=L.lines[t-1];
}
cv.width=960;cv.height=690;
function stop(){run=false;$('play').textContent=phase?'▶ Tiếp tục':'▶ Chạy mẫu'}
function reset(){phase=0;stop();yaw=.62;pitch=.46;$('gap').value=0;$('layer').value=L.h;$('zoom').value=100;draw()}
function tick(now){if(!run)return;phase+=Math.min(100,now-last);last=now;let r=Math.min(1,phase/((L.h+2)*1800));yaw=.62+r*2*Math.PI;pitch=.46+.28*Math.sin(Math.PI*r);$('layer').value=Math.min(L.h,1+Math.floor(r*(L.h+2)));$('gap').value=65*Math.sin(Math.PI*r);draw();if(r===1){phase=0;stop()}else requestAnimationFrame(tick)}
$('play').onclick=()=>{if(run)return stop();run=true;last=performance.now();$('play').textContent='Ⅱ Tạm dừng';requestAnimationFrame(tick)};
function adjust(){phase=0;stop();draw()}
for(let id of ['layer','gap','zoom','reveal'])$(id).oninput=adjust;
$('up').onclick=()=>{yaw=0;pitch=Math.PI/2;adjust()};$('front').onclick=()=>{yaw=pitch=0;adjust()};$('reset').onclick=reset;
for(let [id,n] of [['left',-1],['right',1]])$(id).onclick=()=>{yaw+=n*.3;adjust()};
let drag;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};cv.onlostpointercapture=()=>drag=null;cv.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.012;pitch=Math.max(-1.57,Math.min(1.57,drag[3]+(e.clientY-drag[1])*.012));adjust()};
function speak(s){audio.src='audio/'+L.id+s+'.mp3';audio.play().catch(()=>{$('saved').textContent='Không phát được âm thanh. Kiểm tra thư mục audio.'})}
$('voice').onclick=()=>speak('');$('end').onclick=()=>speak('_end');$('en').onclick=()=>speak('_en'+$('layer').value);$('mute').onclick=()=>audio.pause();
function choose(index){
 audio.pause();pos=index;L=lessons[pos];$('sel').value=pos;location.hash=L.id;
 $('name').textContent=L.title;$('goal').textContent='Khung bao rộng '+L.w+' cm, sâu '+L.z+' cm và cao '+L.h+' cm.';$('tip').textContent=L.tip;
 $('layer').max=L.h;$('answer').open=$('reveal').checked=false;
 for(let id of ['guess','area','memo']){$(id).value='';try{$(id).value=localStorage.getItem('xr25-'+L.id+id)||''}catch{}}
 $('response').textContent=$('reply').textContent='';
 let n=L.V.length,pairs=(6*n-L.faces)/2;
 $('why').textContent='Số khối từ đáy lên là '+L.areas.join(' + ')+' = '+n+'. Thể tích '+n+' cm³. Có '+pairs+' cặp khối chung mặt. Mỗi cặp che hai mặt nên diện tích ngoài là 6 × '+n+' − 2 × '+pairs+' = '+L.faces+' cm².';
 reset()
}
function filter(g,i){group=g;$('sel').replaceChildren();lessons.forEach((l,j)=>{if(!g||l.group===g)$('sel').add(new Option(l.id+' · '+l.title,j))});for(let b of $('topics').children)b.className=b.dataset.g===g?'active':'';choose(i??+$('sel').value)}
for(let g of ['',...new Set(lessons.map(l=>l.group))]){let b=document.createElement('button');b.textContent=g||'Tất cả';b.dataset.g=g;b.onclick=()=>filter(g);$('topics').append(b)}
$('sel').onchange=()=>choose(+$('sel').value);
for(let [id,n] of [['prev',-1],['next',1]])$(id).onclick=()=>{let q=$('sel');q.selectedIndex=(q.selectedIndex+n+q.length)%q.length;choose(+q.value)};
for(let id of ['guess','area','memo'])$(id).oninput=()=>{try{localStorage.setItem('xr25-'+L.id+id,$(id).value)}catch{$('saved').textContent='Hãy tải phiếu để lưu.'}if(id!=='memo')$(id==='guess'?'response':'reply').textContent=''};
$('check').onclick=()=>{$('response').textContent=!$('guess').value?'Nhập số khối.':+$('guess').value===L.V.length?'Đúng! Mỗi khối chiếm 1 cm³.':+$('guess').value<L.V.length?'Còn thiếu. Thử tách các tầng để tìm khối khuất.':'Đếm thừa. Kiểm tra phần rỗng và các tầng đã đếm.'};
$('verify').onclick=()=>{$('reply').textContent=!$('area').value?'Nhập diện tích.':+$('area').value===L.faces?'Chính xác!':+$('area').value>L.faces?'Hai mặt chạm nhau không thuộc bề mặt ngoài.':'Kiểm tra mặt đáy và những vách bị che.'};
$('save').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([[L.id+' • '+L.title,$('goal').textContent,'Dự đoán số khối: '+$('guess').value,$('response').textContent,'Diện tích (cm²): '+$('area').value,$('reply').textContent,'Ghi chú: '+$('memo').value].join('\n')],{type:'text/plain;charset=utf-8'}));a.download=L.id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
$('print').onclick=()=>print();$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
function hash(){let i=lessons.findIndex(l=>l.id===+location.hash.slice(1));if(i!==pos||!L)filter('',Math.max(0,i))}
onhashchange=hash;hash()
