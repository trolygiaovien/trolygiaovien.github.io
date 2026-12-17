const $=id=>document.getElementById(id),cv=$('cv'),ctx=cv.getContext('2d'),audio=new Audio(),fmt=n=>Number(n.toFixed(2)).toLocaleString('vi-VN',{useGrouping:false,maximumFractionDigits:2});
let L,yaw,pitch,run=false,phase=0,last=0,group='',pos=0,labels=[],logs=new Set();
function faces(){
 let out=[],scale=$('zoom').value/100/12;labels=[];
 const rgb=c=>c.match(/../g).map(s=>parseInt(s,16)),gold='ffd273',mint='5ce3ca',ice='94caff',red='ff9283',steel='547992',white='dfebfa';
 function quad(q,c,b=1){out.push({pts:q.map(p=>p.map(x=>x*scale)),rgb:rgb(c).map(x=>Math.round(x*b))})}
 function box(x,y,z,w,h,d,c){for(let k=0;k<3;k++)for(let sign of [-1,1])quad([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{let a=[0,0,0];a[k]=sign;a[(k+1)%3]=u;a[(k+2)%3]=v;return a.map((n,j)=>[x,y,z][j]+n*[w,h,d][j]/2)}),c,[.72,1,.9][k])}
 function rod(x,y,X,Y,c,r=.055,z=0){let a=Math.atan2(Y-y,X-x),dx=-r*Math.sin(a),dy=r*Math.cos(a);
 let P=(u,v)=>[[x+u*dx,y+u*dy,z+v*r],[X+u*dx,Y+u*dy,z+v*r]];
 for(let s of [-1,1]){quad([...P(s,-1),...P(s,1).reverse()],c,.86);quad([...P(-1,s),...P(1,s).reverse()],c)}}
 function arrow(x,y,X,Y,c,z=0){rod(x,y,X,Y,c,.065,z);let a=Math.atan2(Y-y,X-x);for(let v of [-.48,.48])rod(X,Y,X-.37*Math.cos(a+v),Y-.37*Math.sin(a+v),c,.065,z)}
 function tag(t,x,y,z=0){labels.push([t,[x*scale,y*scale,z*scale]])}
 let i=+$('layer').value-1,g=L.g,t=performance.now()/1000;
 function ball(x,y,z,r,c){let P=(a,b)=>[x+r*Math.cos(a)*Math.cos(b),y+r*Math.sin(b),z+r*Math.sin(a)*Math.cos(b)];for(let j=0;j<12;j++)for(let k=0;k<8;k++){let a=j*Math.PI/6,b=k*Math.PI/8-1.5708;quad([[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>P(a+u*Math.PI/6,b+v*Math.PI/8)),c,.63+k*.05)}}
 function cyl(x,y,z,r,h,c){for(let j=0;j<24;j++){let a=j*Math.PI/12,b=a+Math.PI/12;let P=(m,n)=>[x+r*Math.cos(m),y+n*h/2,z+r*Math.sin(m)];quad([P(a,-1),P(a,1),P(b,1),P(b,-1)],c,.75+.2*Math.sin(a));quad([P(a,1),P(b,1),[x,y+h/2,z],[x,y+h/2,z]],c)}}
 function eye(x,y){ball(x,y,0,.43,white);ball(x-.32,y,.14,.19,steel);tag('Mắt',x,y+.86)}
 function lamp(x,y,on=true){box(x-.32,y,0,.92,.56,.6,steel);ball(x+.12,y,0,.32,on?gold:ice)}
 function book(on){for(let v of [-1,1]){box(v*1.25,-1.65,0,2.5,.2,2.7,red);box(v*1.25,-1.49,0,2.4,.15,2.55,on(v)?gold:white);for(let n=-2;n<=2;n++)box(v*1.25,-1.39,n*.39,1.7,.024,.045,steel)}}
 if(g===0){
 let y=[-2.4,-1.2,0,1.2,2.4,0][i];lamp(-4,0);box(4,0,0,.14,6.5,2.8,steel);arrow(-3.8,0,3.87,y,gold);ball(3.87,y,0,.18,mint);tag('Đèn',-4,.85);tag('Màn',4,3.8)
 }else if(g===1){
 lamp(-4.4,0);let end=4.2;
 for(let j=0;j<3;j++){let x=-2+j*2,y=[[0,0,0],[1,0,0],[0,-1,0],[0,0,1],[0,1,-1],[0,0,0]][i][j];
 if(y)end=Math.min(end,x-.12);for(let s of [-1,1]){box(x,y+s*1.17,0,.14,1.7,2.8,ice);box(x,y,s*.86,.14,.64,1.08,ice)}
 tag('Bìa '+(j+1),x,y+2.5)}
 box(4.35,0,0,.15,5,2.8,steel);rod(-4.2,0,end,0,gold,.065);ball(end,0,0,.14,gold)
 }else if(g===2){
 let on=i>0&&i!==4,see=on&&i!==2;box(0,-1.65,0,5,.18,3.6,steel);box(0,.15,-1.8,5,3.6,.14,steel);
 for(let s of [-1,1])for(let u of [-1,1])box(s*2.5,-.78+u*1.3,0,.16,1.75,3.6,steel);
 lamp(-4.4,-.78,i!==0);eye(4.4,-.78);ball(0,-.78,0,.76,on?red:steel);
 if(i===4||i===2)box(i===4?-2.5:2.5,-.78,0,.25,1,3.6,red);
 if(i)rod(-4.2,-.78,on?-.75:-2.7,-.78,gold);if(on)arrow(.75,-.78,see?3.9:2.3,-.78,mint);
 tag('Hộp cắt bổ',0,3.3);tag('Viên bi',0,-2.5)
 }else if(g===3){
 lamp(-4,1.8,i>0);eye(4,1.8);book(()=>i>0&&i!==2);
 if(i)arrow(-3.8,1.8,i===2?-2:0,i===2?.3:-1.33,gold);
 if(i>0&&i!==2)arrow(0,-1.33,i===4?1.9:3.6,i===4?.25:1.63,mint);
 if(i===2||i===4)box(i===2?-2:2,.27,0,.21,2,2,red);tag('Trang sách',0,-2.45);tag('Đèn pin',-4,2.65)
 }else if(g===4){
 let on=i!==0&&i!==4;box(-3.5,-1.65,0,1.7,.26,1.8,steel);rod(-3.5,-1.55,-3.5,2.4,ice,.12);rod(-3.5,2.4,0,2.4,ice,.12);cyl(0,2.16,0,.84,.54,red);ball(0,1.79,0,.38,on?gold:steel);
 let lit=v=>on&&(i>=3||v===(i===1?-1:1));book(lit);for(let v of [-1,1])if(lit(v))for(let a of [.5,1.25,2])rod(0,1.55,a*v,-1.35,gold,.028);tag('Bóng đèn',0,3.05);tag('Giấy',0,-2.5)
 }else if(g===5){
 for(let s of [-1,1]){for(let u of [-1,1])rod(s*3.15,u*.62,s*4.7,u*1.12,ice,.12);box(s*3.15,0,0,.17,1.34,1.3,mint)}
 let Y=x=>(i===0?-1.65*(1-x*x/10):0)+.095*Math.sin(7*x-7*t)*(i===0?.25:(i===2||i===4)&&x>0?0:1);
 for(let n=0;n<64;n++){let x=(n-32)*.1;if(i===4&&Math.abs(x)<.46)continue;rod(x,Y(x),x+.1,Y(x+.1),gold,.038)}
 if(i===2)box(0,0,0,.45,1.3,.6,red);tag('Cốc phát',-4,1.8);tag('Cốc nhận',4,1.8)
 }else if(g===6){
 let x=-4+[1,2,3,4,2,1][i]*2;box(-4,0,0,1.2,2.6,1.2,steel);ball(-3.42,0,0,.54,gold);ball(x,.35,0,.56,ice);box(x,-.73,0,.85,1.1,.68,mint);
 for(let m=0;m<4;m++){let r=.6+m*1.8+(t*1.6)%1.8;for(let n=-7;n<7;n++){let a=n*.045;rod(-3.5+r*Math.cos(a),r*Math.sin(a),-3.5+r*Math.cos(a+.045),r*Math.sin(a+.045),mint,.022)}}
 tag('Loa',-4,2);tag('Người nghe',x,-2)
 }else if(g===7){
 for(let s of [-1,1]){box(4.5*s,0,0,.7,2,1.6,steel);box(s*4,0,0,.2,1.5,1.4,gold)}
 if(i!==3){let mode=[0,1,2,3,1,0][i];for(let n=0;n<19;n++)for(let m=-1;m<=1;m++){if(!mode&&n%2)continue;let x=(n-9)*.4+.1*Math.sin(t*5-n*.6);box(x,m*.42,0,mode===2?.34:.2,mode===2?.35:.2,.3,[white,ice,mint][mode])}}
 tag('Phát',-4.4,1.7);tag('Thu',4.4,1.7);tag(i===3?'Không có hạt':'Dao động chậm',0,-1.7)
 }else if(g===8){
 let y=[0,.16,.46,.08,0,.32][i]*Math.sin(10*t);cyl(0,-.9,0,2.4,2.1,red);cyl(0,.18+y,0,2.45,.14,gold);
 for(let n=-2;n<=2;n++)ball(n*.63,.42+y+Math.abs(y)*(1+n*n*.25),0,.14,white);
 if(i===4)box(0,.55,0,1,.6,.9,ice);else rod(1.2,1.3+y,3.3,2.8+y,ice,.11);tag('Màng trống',-2,1.7);tag('Thân trống',0,-2.8)
 }else{
 let Y=x=>1.3*Math.sin(2*Math.PI*(i+1)*x/144);rod(-4,0,4,0,steel,.029);rod(-4,-1.8,-4,1.9,ice,.028);
 for(let n=0;n<144;n++)rod(-4+n/18,Y(n),-4+(n+1)/18,Y(n+1),mint,.043);
 tag('0 s',-4,-2.25);tag('0,01 s',4,-2.25);tag('Biến thiên áp suất',0,2.45);
 box(-4.7+.13*Math.sin((i+1)*t*3),0,0,.17,1.75,1,gold)
 }
 return out
}
function draw(){
 let W=cv.width,H=cv.height,ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch),m=H*1.09;
 const proj=([x,y,z])=>[W/2+m*(x*ca-z*sa),H/2-m*(y*cb-(x*sa+z*ca)*sb),y*sb+(x*sa+z*ca)*cb];
 ctx.clearRect(0,0,W,H);
 let list=faces().map(f=>{let q=f.pts.map(proj);return {q,c:'rgb('+f.rgb.join(',')+')',d:q.reduce((s,p)=>s+p[2],0)}});
 for(let {q,c} of list.sort((a,b)=>a.d-b.d)){ctx.beginPath();q.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=c;ctx.fill()}
 ctx.font='bold 23px system-ui';ctx.textAlign='center';ctx.lineWidth=7;ctx.strokeStyle='#102d42';ctx.fillStyle='#f0ffff';
 for(let [t,v] of labels){let [x,y]=proj(v);ctx.strokeText(t,x,y);ctx.fillText(t,x,y)}
refresh()}
let ac,osc;
function silence(){audio.pause();if(osc){try{osc.stop()}catch{}osc=null}}
function sound(){
 silence();let i=+$('layer').value-1,g=L.g;
 let volume=[ [.18,1,.09,1,0,1],[1,.5,1/3,.25,.5,1],[1,1,1,0,1,1],[0,.45,1,.15,0,.8],[1,1,1,1,1,1]][g-5][i];
 $('heard').textContent=volume?'Âm minh họa • '+L.steps[i]:'Không có tín hiệu trong mô hình.';
 if(!volume)return;
 ac??=new AudioContext();ac.resume();osc=ac.createOscillator();let gain=ac.createGain(),t=ac.currentTime;
 osc.type=g===5?'triangle':'sine';osc.frequency.value=g===9?100*(i+1):g===8?170:330;
 if(g===8)osc.frequency.exponentialRampToValueAtTime(82,t+.23);
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.085*volume,t+.02);gain.gain.setValueAtTime(.085*volume,t+(g===8?.025:.75));gain.gain.exponentialRampToValueAtTime(.0001,t+1);
 osc.connect(gain).connect(ac.destination);osc.start();osc.stop(t+1.05)
}
$('sound').onclick=sound;
const results=[
 ['Vệt ở thấp','Vệt dưới tâm','Vệt ở tâm','Vệt trên tâm','Vệt ở cao','Vệt ở tâm'],
 ['Tới màn','Dừng ở bìa 1','Dừng ở bìa 2','Dừng ở bìa 3','Dừng ở bìa 2','Tới màn'],
 ['Bi chưa được chiếu sáng','Nhìn thấy bi','Ánh sáng không đến mắt','Nhìn thấy bi','Bi không nhận ánh sáng','Nhìn thấy bi'],
 ['Chưa đọc được','Đủ hai chặng','Sách không nhận ánh sáng','Đủ hai chặng','Tia tán xạ bị chặn','Đủ hai chặng'],
 ['Không trang nào được chiếu','Trang trái nhận sáng','Trang phải nhận sáng','Cả hai nhận sáng','Không có nguồn đang bật','Cả hai nhận sáng'],
 ['Rung truyền yếu','Rung truyền rõ','Rung bị giảm','Rung truyền rõ','Đường truyền bị ngắt','Rung truyền rõ'],
 ['Nghe rõ ở gần','Âm nhỏ hơn ở 1 m','Âm nhỏ hơn ở 2 m','Nhỏ nhất trong bốn vị trí','Âm to hơn ở 4 m','Âm to nhất trong bốn vị trí'],
 ['Khí truyền âm','Chất lỏng truyền âm','Chất rắn truyền âm','Không truyền âm','Chất lỏng truyền âm','Khí truyền âm'],
 ['Màng đứng yên','Màng rung nhẹ','Hạt nhảy cao hơn','Màng rung yếu','Dao động bị chặn','Màng rung trở lại'],
 Array.from({length:6},(_,i)=>(i+1)+' chu kỳ trong 0,01 s')
];
function refresh(){
 let i=+$('layer').value-1;ctx.fillStyle='#86f1d9';ctx.fillText(L.steps[i],480,46);
 $('level').textContent=(i+1)+'/6';$('numbers').hidden=!$('reveal').checked;$('status').textContent=results[L.g][i];
 ctx.fillText($('numbers').hidden?'Kéo để xoay • Sơ đồ minh họa':$('status').textContent,480,H0-24);
 if($('picks').dataset.key!==L.id+'-'+i){$('picks').dataset.key=L.id+'-'+i;Array.from($('picks').children).forEach((b,j)=>b.className=i===j?'primary':'');$('heard').textContent='';if(run&&L.g>=5&&$('auto').checked)sound()}
}
const H0=690;
function choose(index){
 silence();pos=index;L=lessons[pos];$('sel').value=pos;location.hash=L.id;logs.clear();$('log').textContent='';
 $('grade').textContent=(L.grade===4?'KHOA HỌC 4':'KHTN 7')+' • '+L.code;$('name').textContent=L.title;$('goal').textContent=L.tip;$('tip').textContent=L.g>=5?'Âm tổng hợp minh họa, dao động làm chậm. Thử từng trạng thái và bấm Nghe thử ở mức âm lượng nhỏ.':'Đường màu biểu diễn tia sáng trong mô hình. Chọn Chính diện để so sánh đường truyền.';
 $('listen').hidden=L.g<5;$('line').textContent=L.english;$('layer').max=6;$('answer').open=$('reveal').checked=false;
 $('picks').replaceChildren();L.steps.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>{$('layer').value=i+1;adjust();if(L.g>=5&&$('auto').checked)sound()};$('picks').append(b)});
 L.questions.forEach(([q,...answers],j)=>{let f=$(j?'area':'guess');$(j?'challenge':'question').textContent=q;f.replaceChildren(new Option('Chọn câu trả lời',''));let k=(index+j*2)%3;[answers[0],answers[k]]=[answers[k],answers[0]];answers.forEach(s=>f.add(new Option(s,s)))});
 for(let id of ['guess','area','memo']){$(id).value='';try{$(id).value=localStorage.getItem('xr27-'+L.id+id)||''}catch{}}
 $('response').textContent=$('reply').textContent='';$('why').textContent=L.why;reset()
}
$('mark').onclick=()=>{let i=+$('layer').value-1;logs.add(L.steps[i]+' → '+results[L.g][i]);$('log').innerText=[...logs].join('\n')};
const hints=['Hãy so sánh vệt sáng với trục của đèn.','Tìm lỗ đầu tiên lệch khỏi tia.','Kiểm tra riêng cửa lấy sáng và cửa nhìn.','Theo dõi tia màu xanh đi về đâu.','Tắt đèn và xem trang giấy có tự sáng không.','Thử giữ dây rồi thả tay.','Giữ nguyên tần số và chỉ thay vị trí.','Tìm các hạt có thể truyền dao động.','Chú ý hạt trên mặt trống khi giữ màng.','Đếm số chu kỳ rồi chia cho 0,01 giây.'];
for(let [id,f,msg,j] of [['check','guess','response',0],['verify','area','reply',1]])$(id).onclick=()=>{$(msg).textContent=!$(f).value?'Hãy chọn một đáp án.':$(f).value===L.questions[j][1]?'Chính xác! '+L.why:'Thử lại. '+hints[L.g]};
setInterval(()=>{if(L&&L.g>=5&&!run&&!document.hidden)draw()},75);
