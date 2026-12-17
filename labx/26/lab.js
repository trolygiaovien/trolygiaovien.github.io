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
 let [a,b]=L.f[+$('layer').value-1],{p,g}=L;
 if(g===0){
 box(0,-1.2,0,9,.18,2.4,ice);let x=4*Math.sin(a*Math.PI/180),y=4*Math.cos(a*Math.PI/180)-1;
 for(let i=0;i<10;i++)rod(0,i*.48-1,0,i*.48-.75,white,.018);
 arrow(-x,y,0,-1,gold);arrow(0,-1,x,y,mint);tag('Tới',-x-.5,y+.4);tag('Phản xạ',x+.65,y+.4);tag('Gương',0,-2)
 }else if(g===1){
 box(0,-2,0,.15,.24,3.4,ice);for(let z of [-1.6,1.6])box(0,0,z,.12,4,.1,ice);
 let x=a/5;for(let i of [-1,1]){arrow(i*x,-1.6,i*x,1,i<0?gold:mint);tag(i<0?'Vật':'Ảnh ảo',i*x,1.65)}
 for(let i=0;i<12;i++)rod(-x+i*x/6,-1.8,-x+(i+.5)*x/6,-1.8,white,.025);tag('Gương',0,-2.7)
 }else if(g===2){
 box(0,0,0,9,.28,.7,ice);box(-2.8,-1,0,.5,2,.7,steel);box(-2.8,-2,0,2,.25,1.5,steel);let x=-2.8+a*10;
 arrow(x,2+p*.1,x,.22,red);rod(-2.8,-.7,x,-.7,gold);tag('Trục',-2.8,.7);tag(p+' N',x+.55,2.45+p*.1);tag(fmt(a)+' m',(x-2.8)/2,-1.2)
 }else if(g===3){
 box(0,-1.3,0,8,.3,3,steel);box(0,0,0,a,2,2,gold);for(let i=0;i<=a;i++)box(i-a/2,1.02,0,.025,.025,2,steel);tag(a+' cm',0,1.65);tag('2 cm',a/2+.85,0);tag('Gỗ',0,-2.1)
 }else if(g===4){
 let w=Math.sqrt(a);box(0,-1.25,0,9,.32,8,steel);box(0,-.55,0,w,1,w,gold);
 arrow(0,2+p*.09,0,.1,red);tag(p+' N',1,2.4);tag(a+' cm²',0,-2.1,3)
 }else if(g===5){
 let y=1.5-3*a/p;box(0,y,0,2.4,3,2.4,gold);box(0,-3.35,0,7,.16,4,steel);
 for(let z of [-2,2]){box(0,0,z,7,.07,.06,ice);for(let x of [-3.5,3.5])box(x,-1.4,z,.08,4,.08,ice)}
 for(let x of [-3.5,3.5])box(x,0,0,.07,.07,4,ice);
 if(a)arrow(2.25,-2.8,2.25,-2.8+3.6*a/p,mint);
 tag('Mặt nước',-3,.55);tag('Phần chìm '+fmt(a)+' cm³',0,-3.95);if(a)tag('Lực đẩy',3,1.45)
 }else if(g<9){
 const R=(x,y,t)=>{box(x,y,0,1.8,.62,.65,gold);for(let i of [-.55,0,.55])box(x+i,y,0,.09,.65,.67,red);tag(t+' Ω',x,y+.83)};
 for(let x of [-4,4])rod(x,-2,x,1.65,ice);
 rod(-4,-2,-.25,-2,ice);rod(.25,-2,4,-2,ice);rod(-.25,-2.65,-.25,-1.35,red,.09);rod(.25,-2.35,.25,-1.65,white,.09);
 tag(g===8?a+' V':'Nguồn',0,-3);rod(-4,1.65,4,1.65,ice);
 if(g===6){R(-1.85,1.65,p);R(1.85,1.65,a)}else{R(0,1.65,p);if(g===7){rod(-4,-.28,4,-.28,ice);R(0,-.28,a)}}
 if(g===8){arrow(-3.5,.25,-3.5,.25+a*.2,mint);tag('I',-3,.5)}
 }else{
 let u=a/p,v=b/p,h=.95;rod(-5,0,5,0,white,.024);for(let i of [-1,1]){arrow(0,0,0,3*i,ice);box(i,0,0,.1,.14,.12,red);tag(i<0?'F':'F′',i,-.42)}
 arrow(-u,0,-u,h,gold);arrow(v,0,v,-v*h/u,mint);
 rod(-u,h,0,h,gold,.031);rod(0,h,v,-v*h/u,gold,.031);rod(-u,h,v,-v*h/u,red,.031);tag('Vật',-u,h+.55);tag('Ảnh',v,-v*h/u-.6)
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
 let i=+$('layer').value-1,[a,b]=L.f[i];$('level').textContent=(i+1)+'/6';ctx.fillStyle='#86f1d9';ctx.fillText(L.x+' · '+fmt(a)+' '+L.u,480,42);
 $('numbers').hidden=!$('reveal').checked;$('status').textContent=L.y+' ≈ '+fmt(b)+' '+L.v;
 ctx.fillText($('numbers').hidden?'Kéo để xoay · Hình minh họa':$('status').textContent,480,H-24)
}
function choose(index){
 audio.pause();pos=index;L=lessons[pos];$('sel').value=pos;location.hash=L.id;logs.clear();$('log').textContent='';
 $('grade').textContent='KHTN '+L.grade+' • THÍ NGHIỆM '+L.id;$('name').textContent=L.group;$('goal').textContent=L.extra;$('tip').textContent=L.tip;$('line').textContent=L.english;
 $('layer').max=6;$('answer').open=$('reveal').checked=false;
 for(let id of ['guess','area','memo']){$(id).value='';try{$(id).value=localStorage.getItem('xr26-'+L.id+id)||''}catch{}}
 $('response').textContent=$('reply').textContent='';
 const question=i=>L.x+' = '+fmt(L.f[i][0])+' '+L.u+'. '+L.y+' bằng bao nhiêu '+L.v+'? Làm tròn đến hai chữ số thập phân nếu cần.';
 $('question').textContent=question(L.k);$('challenge').textContent=question(1);
 $('why').textContent=L.why+' '+[L.k,1].map(i=>fmt(L.f[i][0])+' '+L.u+' → '+fmt(L.f[i][1])+' '+L.v).join(' • ');
 reset();$('layer').value=1;draw()
}
$('mark').onclick=()=>{let [x,y]=L.f[$('layer').value-1];logs.add(fmt(x)+' '+L.u+' → '+fmt(y)+' '+L.v);$('log').innerText=[...logs].join('\n')};
for(let [id,field,msg] of [['check','guess','response'],['verify','area','reply']])$(id).onclick=()=>{
 let s=$(field).value.trim().replace(',','.'),n=Number(s),[a,b]=L.f[field==='guess'?L.k:1];
 $(msg).textContent=!s||!Number.isFinite(n)?'Nhập một số.':Math.abs(n-b)<.00500001?'Chính xác! '+L.why:
 [Math.abs(n-(90-a))<.01?'Em vừa đo từ mặt gương. Hãy đo từ pháp tuyến.':'So sánh hai góc với pháp tuyến.','Em đã tính cả hai phía của gương chưa?','Dùng khoảng cách vuông góc tính bằng mét.','Kiểm tra diện tích đáy 2 × 2.','Đổi cm² sang m² trước khi chia.','Chỉ tính phần chìm, không lấy cả thể tích khi vật chưa chìm hết.','Kết quả phải lớn hơn từng điện trở.','Kết quả phải nhỏ hơn từng điện trở.','Dùng I = U/R, không nhân U với R.','Kiểm tra mẫu số là khoảng cách vật trừ tiêu cự.'][L.g]
}

