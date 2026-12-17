const pair=[null,null];const $=id=>document.getElementById(id),cv=$('cv'),ctx=cv.getContext('2d'),audio=new Audio(),fmt=n=>Number(n.toFixed(2)).toLocaleString('vi-VN',{useGrouping:false,maximumFractionDigits:2});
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
 const blue='41b9ed',dark='163348',rust='e99d65';
 function scaleBase(x,y,v){box(x,y,0,4.2,.9,2.9,steel);box(x,y+.53,0,3.9,.16,2.8,ice);box(x,y,1.47,2.65,.7,.12,dark);tag(v+' g',x,y,1.6)}
 function graph(x,y,w,h,vals,max,c){rod(x,y,x+w,y,ice,.025);rod(x,y,x,y+h,ice,.025);vals.forEach((v,j)=>{let X=x+w*j/(max-1),Y=y+h*v;ball(X,Y,0,.09,c);if(j)rod(X-w/(max-1),y+h*vals[j-1],X,Y,c,.036)})}
 if(g===0){
 let r=[4,5,8,9,6,4][i],len=1.47*16/(r*r);
 for(let s of [-1,1]){let x=s*r/2;ball(x,0,0,s<0?1:.54,s<0?blue:gold);arrow(x,1.45,x-s*len,1.45,mint);tag(s<0?'A':'B',x,-1.54)}
 rod(-r/2,-2.4,r/2,-2.4,ice,.025);tag('Khoảng cách · '+r+' đơn vị',0,-3.05);tag('Hai lực hút',0,2.42)
 }else if(g===1){
 let v=[0,1,2,2,-2,0][i],H=i>=3?3:1.5,x=[-2,-1,0,1,0,0][i],dir=Math.sign(v);
 box(0,-2.35,0,10,.14,3.1,blue);for(let s of [-1,1])box(5*s,-.3,0,.12,4,3,ice);
 box(x,0,0,.28,H,2.15,gold);rod(x,0,x,2.7,white,.09);
 if(v){arrow(x,2.7,x+v,2.7,mint);arrow(x,0,x-dir*v*v*H*.26,0,red,1.26);tag('Vận tốc',x+v,3.35);tag('Lực cản',x-dir*1.55,-.64,1)}
 tag('Tốc độ '+Math.abs(v)+' m/s · Diện tích '+(H===3?'2S':'S'),0,-3.18)
 }else if(g===2){
 function cart(y,x,k){box(0,y-.74,0,10,.13,1.3,ice);box(-4.8,y,0,.22,1.6,1.3,steel);
 let end=Math.min(-.9,x-.98);for(let j=0;j<75;j++){let X=n=>-4.7+(end+4.7)*n/75,Y=n=>y+.28*Math.sin(n*.75);rod(X(j),Y(j),X(j+1),Y(j+1),gold,.045)}
 box(x,y,0,1.92,.59,1.2,k===2?red:mint);for(let s of [-1,1])ball(x+s*.64,y-.43,.49,.25,dark);
 if(x>0)arrow(x-.6,y+.73,x-.6+k,y+.73,gold);tag(k===2?'Lần 2':'Lần 1',-3.5,y+1.1)}
 if(i===5){cart(1.4,1.4,1);cart(-1.4,2.8,2)}else cart(0,[.08,-.92,1.4,-1.92,2.8][i],i>=3?2:1)
 }else if(g===3){
 box(0,0,0,8.7,.36,.83,ice);box(0,-1.5,0,.4,2.85,.75,steel);box(0,-3,0,3,.18,2,steel);ball(0,0,.55,.27,gold);
 let x=[1.7,3.4,-3.4,3.4,3.4,0][i],s=i===3?-1:1;
 if(i===4)arrow(4,0,1,0,red,.56);else arrow(x,2.55*s,x,s*.26,red,.56);
 tag('10 N',i===4?3:x, i===4?1:s*3.12);
 tag('Trục O',-1,-.8);tag('d = '+[10,20,20,20,0,0][i]+' cm',0,3.95)
 }else if(g===4){
 if(i===5){scaleBase(0,-1.4,150);box(0,0,0,1.65,1.65,1.65,gold);tag('Vật cần cân',0,1.7)}
 else{let dy=[0,1,.46,-.46,0][i];rod(-3,-dy,3,dy,ice,.12);box(0,-1.4,0,.52,3,.8,steel);box(0,-3,0,3,.26,2,steel);ball(0,0,.41,.26,mint);
 for(let s of [-1,1]){let y=s*dy,x=s*3;box(x,y,0,2.7,.16,2,white);if(i&&s<0)box(x,y+.84,0,1.5,1.5,1.5,gold);if(s>0&&i>=2)for(let j=0;j<(i===2?1:2);j++)box(x-.55+j*1.1,y+.08+(i===4&&j?.315:.5),0,.91,i===4&&j?.63:1,.95,red);tag(s<0?(i?'Vật':'Đĩa trái'):['0 g','0 g','100 g','200 g','100 + 50 g'][i],x,y+2.12)}}
 }else if(g===5){
 const colors=[ice,steel,rust],names=['Nhôm','Sắt','Đồng'],m=[27,78,89];
 if(i<4){scaleBase(0,-1.7,m[i-1]||0);if(i){box(0,-.1,0,2,2,2,colors[i-1]);tag(names[i-1]+' · 10 cm³',0,1.95)}}
 else for(let j=0;j<3;j++){let x=(j-1)*3.35,h=j===0&&i===5?3.16:2;box(x,-1+h/2,0,h,h,h,colors[j]);tag(names[j]+' · '+(h>2?40:10)+' cm³',x,2.95);tag((h>2?108:m[j])+' g',x,-1.8)}
 }else if(g===6){
 if(i===5){graph(-3.25,-2.4,6.4,4.8,[0,1/3,2/3,1],4,mint);for(let j=0;j<4;j++){tag(10*j,-3.25+j*6.4/3,-2.94);tag(78*j,-3.93,-2.4+1.6*j)}tag('Khối lượng (g)',-2.9,3.31);tag('Thể tích (cm³)',2,-3.68)}
 else for(let j=0;j<3;j++){let x=3.3*(j-1);if(i<3&&i!==j||i===3&&j===2)continue;
 for(let k=0;k<=j;k++)box(x,-1.55+k*1.14,0,1.9,1.12,1.76,ice);tag('ABC'[j]+' · '+(j+1)*10+' cm³',x,2.65);tag((j+1)*78+' g',x,-2.83)}
 }else if(g===7){
 let v=[0,50,100,100,100,150][i],y=-2+v*.028;
 scaleBase(0,-2.66,i>=4?v:v+80);for(let s of [-1,1])box(1.32*s,.35,0,.08,4.8,2.3,white);
 if(v)box(0,(y-2)/2,0,2.56,y+2,2.15,blue);for(let j=0;j<=15;j++){let Y=-2+j*.28;rod(1.31,Y,j%5?1.54:1.92,Y,white,.025,1.22);if(!(j%5))tag(j*10,2.41,Y,1.2)}
 if(i===3){rod(-4,y,1.2,y,gold,.035,1.25);tag('Tầm mắt',-3.2,y+.6)}
 tag(i>=4?'Đã trừ bì':'Cả bình và nước',0,3.5);tag('mL',2.42,2.96)
 }else if(g===8){
 let v=[60,45,30,30,45,60][i],x=-4+v/10;
 box(-4,0,0,.15,3.45,2,ice);for(let s of [-1,1])box(0,s*1.7,0,8,.1,2,ice);
 box(x,0,0,.22,3.28,1.95,gold);box((5+x)/2,0,0,5-x,.32,.4,steel);box(5,0,0,.22,2.46,.9,gold);
 for(let j=0;j<18;j++){let X=-3.8+(v/10-.42)*(.5+.48*Math.sin(1.72*j+t*(1+j%4*.24)));box(X,1.38*Math.cos(j*2.32+t),.66*Math.sin(j+t),.18,.18,.18,mint)}
 tag(v+' mL',-1,2.67);tag('18 hạt tượng trưng · Nhiệt độ không đổi',0,-2.64)
 }else{
 let y=[0,.0,0,0,0,-.53][i];
 for(let s of [-1,1])box(-3+s*1.37,0,0,.08,4.4,1.7,ice);box(-3,-2.2,0,2.83,.13,1.8,ice);
 box(-3,-.74+y/2,0,2.64,2.9+y,1.5,blue);box(-3,-2.61,0,3.25,.53,2,red);
 if(i>=4)for(let k=0;k<10;k++)ball(-4+k%5*.51,-1.98+(k*.71+t)% (2.58+y),.91,.105,white);
 let temps=[20,40,60,80,100,100];graph(-.45,-2.2,5,4.6,temps.slice(0,i+1).map(n=>n/100),6,gold);
 for(let j=0;j<=5;j++){tag(j,-.45+j,-2.73);tag(j*20,-.97,-2.2+j*.92)}
 tag('Thời gian (phút)',2,-3.43);tag('Nhiệt độ (°C)',1,3.17);tag(temps[i]+' °C',-3,2.97)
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
function silence(){audio.pause()}
const drills=[["Hai vật ở cách nhau 4 đơn vị. Đưa khoảng cách lên 8 đơn vị, tăng mấy lần?", "2", "Lấy khoảng cách sau chia khoảng cách ban đầu.", "8 : 4 = 2 lần."], ["Ở bước 2, đi đều 1 m/s trong 6 giây thì tấm đi được mấy mét?", "6", "Quãng đường bằng tốc độ nhân thời gian.", "1 × 6 = 6 m."], ["Lần một nén 1 cm, lần hai nén 2 cm. Độ nén tăng thêm bao nhiêu cm?", "1", "Tìm hiệu hai độ nén, không tính tỉ số.", "2 − 1 = 1 cm."], ["Lực 10 N vuông góc, cánh tay đòn 20 cm. Mômen bằng bao nhiêu N·m?", "2", "Đổi 20 cm sang mét rồi nhân với lực.", "10 × 0,2 = 2 N·m."], ["Vật 150 g. Đã có quả cân 100 g. Cần thêm bao nhiêu gam?", "50", "Lấy khối lượng vật trừ khối lượng quả cân đã đặt.", "150 − 100 = 50 g."], ["Với cùng 10 cm³, đồng nặng hơn nhôm bao nhiêu gam?", "62", "Đọc hai số đo đồng và nhôm ở cùng thể tích.", "89 − 27 = 62 g."], ["Một thỏi sắt cùng loại có thể tích 15 cm³. Khối lượng là bao nhiêu gam?", "117", "Tính tỉ số m/V của thỏi A rồi nhân với 15.", "7,8 × 15 = 117 g."], ["Cả bình 130 g, bình rỗng 80 g, thể tích nước 50 mL. Tính khối lượng riêng theo g/mL.", "1", "Trừ bì trước. Sau đó chia khối lượng nước cho thể tích.", "(130 − 80) : 50 = 1 g/mL."], ["Khí ban đầu 60 mL ở 100 kPa, giữ nhiệt độ không đổi. Khi còn 30 mL, áp suất tuyệt đối là bao nhiêu kPa?", "200", "Với khí lí tưởng trong bài, tích áp suất và thể tích không đổi.", "100 × 60 : 30 = 200 kPa."], ["Trong khoảng từ phút 2 đến phút 4, nhiệt độ tăng thêm bao nhiêu độ C?", "40", "Đọc hai điểm ở phút 2 và 4 rồi lấy hiệu.", "100 − 60 = 40 °C."]];const results=[["Khoảng cách 4 · Lực lớn nhất", "Khoảng cách 5 · Lực giảm", "Khoảng cách 8 · Lực còn một phần tư ban đầu", "Khoảng cách 9 · Lực nhỏ nhất", "Khoảng cách 6 · Lực tăng trở lại", "Hai lực bằng nhau về độ lớn"], ["Không có lực cản do chuyển động", "Lực cản sang trái", "Lực cản tăng", "Lực cản lớn hơn với tấm rộng", "Lực cản sang phải", "Tốc độ bằng không"], ["Lò xo ở chiều dài tự nhiên", "Nén 1 đơn vị", "Xe nhận năng lượng", "Nén 2 đơn vị", "Xe rời lò xo nhanh hơn", "Lần 2 xe đi xa hơn trong cùng thời gian"], ["1 N·m · Thuận chiều kim đồng hồ", "2 N·m · Thuận chiều kim đồng hồ", "2 N·m · Ngược chiều kim đồng hồ", "2 N·m · Ngược chiều kim đồng hồ", "0 N·m · Giá lực qua trục", "0 N·m · Lực đặt tại trục"], ["Hai đĩa ngang nhau", "Đĩa trái thấp", "Vật nặng hơn 100 g", "Vật nhẹ hơn 200 g", "Vật có khối lượng 150 g", "Cân điện tử chỉ 150 g"], ["0 g", "Nhôm · 27 g", "Sắt · 78 g", "Đồng · 89 g", "Đồng nặng nhất khi cùng thể tích", "40 cm³ nhôm nặng hơn 10 cm³ đồng"], ["78 g và 10 cm³", "156 g và 20 cm³", "234 g và 30 cm³", "A + B có cùng khối lượng và thể tích với C", "Cả ba cùng 7,8 g/cm³", "Đường thẳng qua gốc tọa độ"], ["80 g là khối lượng bình", "130 g gồm cả bình", "180 g gồm cả bình", "Mặt nước ở 100 mL", "100 mL nước nặng 100 g", "150 mL nước nặng 150 g"], ["60 mL · 100 kPa", "45 mL · Khoảng 133,3 kPa", "30 mL · 200 kPa", "Số hạt không đổi", "45 mL · Khoảng 133,3 kPa", "60 mL · 100 kPa"], ["20 °C", "40 °C", "60 °C", "80 °C", "100 °C · Bắt đầu sôi", "100 °C · Nước lỏng giảm"]];
function refresh(){
 let i=+$('layer').value-1;ctx.fillStyle='#86f1d9';ctx.fillText(L.steps[i],480,46);
 $('level').textContent=(i+1)+'/6';$('numbers').hidden=!$('reveal').checked;$('status').textContent=results[L.g][i];
 ctx.fillText($('numbers').hidden?'Kéo để xoay • Sơ đồ minh họa':$('status').textContent,480,H0-24);
 if($('picks').dataset.key!==L.id+'-'+i){$('picks').dataset.key=L.id+'-'+i;Array.from($('picks').children).forEach((b,j)=>b.className=i===j?'primary':'');$('heard').textContent='';}
}
const H0=690;
function choose(index){
 silence();pos=index;L=lessons[pos];$('sel').value=pos;location.hash=L.id;clearPair();logs.clear();$('log').textContent='';
 $('grade').textContent=('KHTN '+L.grade)+' • '+L.code;$('name').textContent=L.title;$('goal').textContent=L.tip;$('tip').textContent=['Chiều dài mũi tên cho biết độ lớn tương đối. Mở rộng: khoảng cách gấp đôi, lực còn một phần tư.','Xanh là vận tốc, đỏ là lực cản. Chỉ so sánh định tính.','So sánh sau cùng một thời gian tính từ lúc xe rời lò xo. Mũi tên biểu thị vận tốc.','Bấm Chính diện. Đổi cm sang m trước khi tính.','Chỉ đọc tổng khối lượng quả cân khi hai đĩa cân bằng.','Dùng số liệu của mô hình. Kích thước chỉ minh họa.','Trên đồ thị, trục ngang là thể tích và trục đứng là khối lượng.','Vạch 10 mL. Bước 5 và 6 đã trừ bì 80 g.','Mở rộng với khí lí tưởng. Áp suất tuyệt đối ban đầu 100 kPa. Hạt vẽ tượng trưng.','Nhiệt độ sôi phụ thuộc áp suất. Không dùng thời gian mô phỏng để dự báo lúc nước sôi thật.'][L.g];
 $('task').textContent=drills[L.g][0];$('num').value='';$('feedback').textContent='';
 $('listen').hidden=true;$('line').textContent=L.english;$('layer').max=6;$('answer').open=$('reveal').checked=false;
 $('picks').replaceChildren();L.steps.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>{$('layer').value=i+1;adjust();};$('picks').append(b)});
 L.questions.forEach(([q,...answers],j)=>{let f=$(j?'area':'guess');$(j?'challenge':'question').textContent=q;f.replaceChildren(new Option('Chọn câu trả lời',''));let k=(index+j*2)%3;[answers[0],answers[k]]=[answers[k],answers[0]];answers.forEach(s=>f.add(new Option(s,s)))});
 for(let id of ['guess','area','memo']){$(id).value='';try{$(id).value=localStorage.getItem('xr30-'+L.id+id)||''}catch{}}
 $('response').textContent=$('reply').textContent='';$('why').textContent=L.why;reset()
}
$('mark').onclick=()=>{let i=+$('layer').value-1;logs.add(L.steps[i]+' → '+results[L.g][i]);$('log').innerText=[...logs].join('\n')};
const hints=["So sánh độ dài hai mũi tên khi hai tâm xa nhau.", "So chiều chuyển động với chiều mũi tên đỏ.", "So sánh xe khi vừa rời lò xo ở hai lần thả.", "Đo khoảng cách vuông góc từ trục đến đường tác dụng lực.", "Bên có khối lượng lớn hơn sẽ hạ xuống.", "Trước khi so sánh, hai mẫu có cùng thể tích không?", "Tính m chia V thay vì lấy V chia m.", "Hãy bỏ phần khối lượng bình rỗng.", "Phân biệt số hạt và khoảng cách giữa các hạt.", "So sánh độ cao hai điểm cuối trên đồ thị."];
for(let [id,f,msg,j] of [['check','guess','response',0],['verify','area','reply',1]])$(id).onclick=()=>{$(msg).textContent=!$(f).value?'Hãy chọn một đáp án.':$(f).value===L.questions[j][1]?'Chính xác! '+L.why:'Thử lại. '+hints[L.g]};
setInterval(()=>{if(L&&L.g>=8&&!run&&!document.hidden)draw()},75);


function clearPair(){pair.fill(null);$('pair').textContent='Chọn hai trạng thái khác nhau rồi lưu lần A và B.'}
function capture(k){
 let i=+$('layer').value-1;pair[k]=i;
 let text=pair.map((x,j)=>(j?'B':'A')+' · '+(x===null?'Chưa lưu':L.steps[x]+' → '+results[L.g][x])).join('\n');
 if(pair.every(n=>n!==null)){
 let [a,b]=pair;
 text+='\n'+(a===b?'Hai lần trùng trạng thái. Chọn lại một lần khác.':hints[L.g])
 }
 $('pair').textContent=text;
}
$('capA').onclick=()=>capture(0);$('capB').onclick=()=>capture(1);$('clear').onclick=clearPair;

$('num').oninput=()=>$('feedback').textContent='';
$('solve').onclick=()=>{let str=$('num').value.trim().replace(',','.'),n=Number(str),[q,key,hint,reason]=drills[L.g];
 $('feedback').textContent=!str||!Number.isFinite(n)?'Nhập một số, không kèm đơn vị.':n===Number(key)?'Đúng! '+reason:L.g===3&&n===200?'Em đang tính bằng N·cm. Hãy đổi sang N·m.':L.g===7&&n===2.6?'Em đã tính cả bình. Hãy trừ 80 g rồi chia lại.':hint};
