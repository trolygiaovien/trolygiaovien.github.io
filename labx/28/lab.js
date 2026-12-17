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
 function cyl(x,y,z,r,h,c){for(let j=0;j<24;j++){let a=j*Math.PI/12,b=a+Math.PI/12;let P=(m,n)=>[x+r*Math.cos(m),y+n*h/2,z+r*Math.sin(m)];quad([P(a,-1),P(a,1),P(b,1),P(b,-1)],c,.75+.2*Math.sin(a));quad([P(a,1),P(b,1),[x,y+h/2,z],[x,y+h/2,z]],c)}}
 const water='40b4ee',wet='2078bd',brown='ad754c',dark='253a56';
 function cup(x,y,w,h,level,c=water){
 box(x,y,0,w,.09,w,steel);
 for(let s of [-1,1]){box(x+s*w/2,y+h/2,0,.055,h,w,ice);box(x,y+h,s*w/2,w,.045,.045,ice)}
 if(level)box(x,y+level/2,0,w-.1,level,w-.1,c)
 }
 if(g===0){
 let n=[0,12,20,26,38,38][i];
 box(-2,0,0,1.9,6.6,.38,white);cyl(-2.45,-.04,.32,.14,5.5,steel);ball(-2.45,-2.69,.34,.31,red);
 box(-2.45,-2.5+n/16,.49,.16,.125*n+.08,.09,red);
 for(let j=0;j<=20;j++){let y=-2.5+j*.25;rod(-2.2,y,j%5?-1.94:-1.65,y,steel,.025,.37);if(!(j%5))tag(j*2,-1.37,y,.44)}
 box(2,.5,0,2.6,1.65,.75,mint);box(2,.5,.42,2.3,1.13,.13,dark);cyl(2,-1.5,0,.12,2.45,ice);
 tag(i===0?'°C':n+' °C',2,.5,.57);tag('Điện tử',2,1.9);tag('Cột chất lỏng',-2,-3.75)
 }else if(g===1){
 let n=[60,60,51,45,41,40][i],x=i?1.6:2.6;
 box(-x,0,0,3.2,2.8,2.4,['ff8062','ff8062','fc9e69','e5af88','d4ba9f','bfc1b1'][i]);box(x,0,0,3.2,2.8,2.4,['56c8ed','56c8ed','7bcad7','a7c8c8','b7c4bb','bfc1b1'][i]);
 tag('A · '+n+' °C',-x,2.2);tag('B · '+(80-n)+' °C',x,2.2);
 if(i&&i<5)arrow(-1.7,0,1.7,0,gold,2.1);tag(!i?'Chưa tiếp xúc':i===5?'Cân bằng':'Nhiệt truyền từ A sang B',0,-2.35)
 }else if(g===2){
 for(let j=-1;j<=1;j++){cup(3.6*j,-1.65,2.75,2.6,1.72,[water,mint,red][1+j]);tag(j===0&&i<5?'Chậu giữa':[16,26,36][j+1]+' °C',3.6*j,-2.45)}
 for(let s of [-1,1]){let x=(i>=3?.75:3.6)*s,y=i===0||i===1&&s===1?1.9:.65;box(x,y,0,.85,1,.36,gold);for(let m=-1;m<=1;m++)box(x+m*.3,y-.8,.1,.23,.82,.28,gold);rod(x,y,x+s*1.25,y+1.4,gold,.21);if(i===4)tag(s<0?'Ấm hơn':'Mát hơn',2.55*s,2.8)}
 if(i===5){box(0,1,1,.26,2.6,.2,white);tag('26 °C',0,3)}
 }else if(g===3){
 for(let s of [-1,1]){let x=2.55*s;cup(x,-2.2,3.7,4.3,0);box(x,-.75,-1.63,3.6,2.8,.1,water);tag(s<0?'A · Muối':'B · Cát',x,-3);
 if(i===2)rod(x-.8,-1.65,x+1,2.9,ice,.11);
 if(i&&!(i>=3&&s<0&&i!==5))for(let j=0;j<22;j++){let y=i===1?1.25+j%5*.24:i>=4&&s>0?-2+j%2*.2:-1.8+(j*13%22)*.103;box(x+1.45*Math.sin(j*5),y,.45*Math.cos(j),.17,.17,.17,s>0?gold:white)}
 }tag(i===5?'Chấm trắng tượng trưng chất tan':'Cùng lượng nước',0,3.45)
 }else if(g===4){
 for(let s of [-1,1]){let x=s*2.55;box(x,-.35,0,4,.25,3.3,s<0?white:mint);tag(s<0?'Bông':'Nhựa kín',x,-2.35);if(i){if(i<3||s>0)ball(x,[0,2.1,.54,.15,.15,.15][i],0,.36,water);else cyl(x,-.19,0,.38+(i-3)*.32,.12,wet)}
 if(i>=4&&s<0)box(x,-.49,0,1,.08,1,wet)}
 }else if(g===5){
 let s=i<3?1:-1,x=[-3.4,0,4.5][i%3]*s;
 for(let j=0;j<36;j++){let u=-4.375+j*.25;box(u,.8-s*u*.29,0,.26,.15,1.4,ice)}
 for(let k of [-1,1])cup(4.5*k,-3,1.9,2.25,k===s&&i%3===2?.72:0);
 if(i%3!==2)ball(x,1.15-s*x*.29,0,.32,water);arrow(-2*s,2.6,2*s,1.44,gold);tag('Máng nghiêng',0,3.4)
 }else if(g===6){
 let w=[2,2.5,3,4,2.5,2][i],h=16/(w*w);
 cup(0,-2.4,w+.1,5,h);tag('Đáy '+fmt(w)+' × '+fmt(w)+' cm',0,-3.5);tag('16 cm³',0,3.35);tag('h ≈ '+fmt(h)+' cm',3.7,h-2.4);rod(w/2,h-2.4,2.6,h-2.4,gold,.028)
 }else if(g===7){
 cup(0,-2.35,4.4,3.8,[0,.45,1.2,.8,.5,0][i]);if(i<2||i===5)for(let x of [-1,1])for(let z of [-1,1])box(x*.9,-1.44,z*.9,1.7,i===1?1.2:1.7,1.7,ice);
 if(i===3||i===4)for(let n=0;n<16;n++){let y=-1.15+(n*1.13+t*.6)%3.25;box(Math.sin(n*3.5)*1.58,y,Math.cos(n),.11,.11,.11,white)}
 if(i===4){box(0,2.25,0,5,.22,4.6,mint);for(let n=-2;n<=2;n++)ball(n*.8,1.92,.24,.18,water)}
 tag(['Thể rắn','Rắn và lỏng','Thể lỏng','Hơi nước (ký hiệu)','Nắp lạnh','Thể rắn'][i],0,3.2)
 }else{
 let rad=Math.PI/180,angle=(g===8?-100:-75)+60*i;
 const earth=(lon,lat,r=2.85)=>[.9-r*Math.cos(lon*rad)*Math.cos(lat*rad),r*Math.sin(lat*rad),r*Math.sin(lon*rad)*Math.cos(lat*rad)];
 for(let j=0;j<36;j++)for(let k=-9;k<9;k++){let a=j*10+angle,b=k*10;
 let lit=Math.cos((a+5)*rad)>0;quad([[0,0],[1,0],[1,1],[0,1]].map(([x,y])=>earth(a+x*10,b+y*10)),k===0?mint:water,(lit?1:.25)*((j+k)%2?.93:1))}
 rod(.9,-3.4,.9,3.4,white,.035);ball(-4.55,0,0,.76,gold);for(let j of [-1,0,1])arrow(-3.85,j,-2.45,j,gold);tag('Mặt Trời',-4.45,1.77);
 for(let [lo,la,c,label] of g===8?[[106,21,red,'HN'],[0,51.5,gold,'LĐ'],[-77,39,white,'WS']]:[[0,0,red,'A']]){let p=earth(lo+angle,la,3);ball(...p,.18,c);if(p[0]*Math.sin(yaw)+(p[2]*Math.cos(yaw))>0)tag(label,p[0],p[1]+.47,p[2])}
 tag('Trục quay',.9,3.94)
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
const results=[["Bầu chứa và cột đo", "12 °C", "20 °C", "26 °C", "38 °C", "Cả hai cùng chỉ 38 °C"], ["Chưa trao đổi qua tiếp xúc", "Chênh lệch 40 °C", "Chênh lệch 22 °C", "Chênh lệch 10 °C", "Chênh lệch 2 °C", "Cùng 40 °C"], ["Chậu ngoài ở 16 và 36 °C", "Tay trái quen với nước mát", "Tay phải quen với nước ấm", "Hai tay ở cùng một chậu", "Cảm giác có thể khác nhau", "Chậu giữa ở 26 °C"], ["Nước ở cả hai cốc", "Hai chất được thêm vào", "Cát phân tán khi khuấy", "Muối tan, cát còn hạt", "Cát lắng xuống đáy", "Chất tan vẫn ở trong dung dịch"], ["Chưa có nước", "Cùng lượng nước", "Nước chạm hai mẫu", "Vải hút nước", "Mặt dưới vải ẩm", "Nước còn đọng trên nhựa"], ["Đầu phải thấp", "Nước chảy về phải", "Cốc phải có nước", "Đầu trái thấp", "Nước chảy về trái", "Cốc trái có nước"], ["Cột nước cao 4 cm", "Cột nước cao 2,56 cm", "Cột nước cao khoảng 1,78 cm", "Cột nước cao 1 cm", "Thể tích vẫn là 16 cm³", "Trở lại độ cao 4 cm"], ["Nước ở thể rắn", "Đá nhận nhiệt", "Nước ở thể lỏng", "Chấm trắng minh họa hơi nước", "Hơi nước tạo giọt trên nắp lạnh", "Nước mất nhiệt và đông đặc"], ["HN ngày · LĐ đêm · WS đêm", "HN ngày · LĐ ngày · WS đêm", "HN đêm · LĐ ngày · WS ngày", "HN đêm · LĐ ngày · WS ngày", "HN đêm · LĐ đêm · WS ngày", "HN ngày · LĐ đêm · WS đêm"], ["A vừa vào vùng sáng", "A ở vùng sáng", "A vẫn nhận ánh sáng", "A vào vùng tối", "A ở vùng tối", "A chưa được chiếu sáng"]];
function refresh(){
 let i=+$('layer').value-1;ctx.fillStyle='#86f1d9';ctx.fillText(L.steps[i],480,46);
 $('level').textContent=(i+1)+'/6';$('numbers').hidden=!$('reveal').checked;$('status').textContent=results[L.g][i];
 ctx.fillText($('numbers').hidden?'Kéo để xoay • Sơ đồ minh họa':$('status').textContent,480,H0-24);
 if($('picks').dataset.key!==L.id+'-'+i){$('picks').dataset.key=L.id+'-'+i;Array.from($('picks').children).forEach((b,j)=>b.className=i===j?'primary':'');$('heard').textContent='';}
}
const H0=690;
function choose(index){
 silence();pos=index;L=lessons[pos];$('sel').value=pos;location.hash=L.id;clearPair();logs.clear();$('log').textContent='';
 $('grade').textContent=(L.grade===4?'KHOA HỌC 4':'TNXH 3')+' • '+L.code;$('name').textContent=L.title;$('goal').textContent=L.tip;$('tip').textContent=['Mỗi vạch nhỏ cách nhau 2 °C. Bấm Chính diện để đọc.','Hai khối cách nhiệt với môi trường. So sánh số đo từng mốc.','Hình bàn tay chỉ mang tính minh họa, không cần thử bằng nước nóng.','Quan sát ở mặt trước. Chấm trắng cuối bài chỉ là ký hiệu.','Nghiêng mô hình để quan sát mặt dưới của mẫu vải.','Mỗi chiều nghiêng là một lần thử mới.','Thể tích = diện tích đáy × chiều cao. Kích thước tính theo lòng bình.','Chấm trắng biểu diễn hơi nước. Hình không theo tỉ lệ khối lượng.','HN đỏ · Hà Nội. LĐ vàng · Luân Đôn. WS trắng · Oa-sinh-tơn. Xoay để tìm các điểm khuất. Không dùng để đọc giờ địa phương.','Điểm A màu đỏ. Xoay để tìm A khi bị khuất. Nửa sáng hướng về phía Mặt Trời.'][L.g];
 $('listen').hidden=true;$('line').textContent=L.english;$('layer').max=6;$('answer').open=$('reveal').checked=false;
 $('picks').replaceChildren();L.steps.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>{$('layer').value=i+1;adjust();};$('picks').append(b)});
 L.questions.forEach(([q,...answers],j)=>{let f=$(j?'area':'guess');$(j?'challenge':'question').textContent=q;f.replaceChildren(new Option('Chọn câu trả lời',''));let k=(index+j*2)%3;[answers[0],answers[k]]=[answers[k],answers[0]];answers.forEach(s=>f.add(new Option(s,s)))});
 for(let id of ['guess','area','memo']){$(id).value='';try{$(id).value=localStorage.getItem('xr28-'+L.id+id)||''}catch{}}
 $('response').textContent=$('reply').textContent='';$('why').textContent=L.why;reset()
}
$('mark').onclick=()=>{let i=+$('layer').value-1;logs.add(L.steps[i]+' → '+results[L.g][i]);$('log').innerText=[...logs].join('\n')};
const hints=["Đếm khoảng giữa các vạch, không đếm số vạch.", "So sánh nhiệt độ A và B trước và sau tiếp xúc.", "Hai tay có cùng nhiệt độ ban đầu không?", "Hãy bật phần phóng to và xem đáy cốc B.", "Phân biệt giọt đọng trên mặt với vết ẩm ở dưới.", "Tìm đầu thấp hơn ở từng lần thử.", "Nhân diện tích đáy với chiều cao cột nước.", "Xác định thể trước và sau khi thay đổi.", "Xoay hình tìm chấm đỏ và nửa tối.", "So vị trí A với hướng chiếu sáng từ bên trái."];
for(let [id,f,msg,j] of [['check','guess','response',0],['verify','area','reply',1]])$(id).onclick=()=>{$(msg).textContent=!$(f).value?'Hãy chọn một đáp án.':$(f).value===L.questions[j][1]?'Chính xác! '+L.why:'Thử lại. '+hints[L.g]};
setInterval(()=>{if(L&&L.g===7&&!run&&!document.hidden)draw()},75);


function clearPair(){pair.fill(null);$('pair').textContent='Chọn hai trạng thái khác nhau rồi lưu lần A và B.'}
function capture(k){
 let i=+$('layer').value-1;pair[k]=i;
 let text=pair.map((x,j)=>(j?'B':'A')+' · '+(x===null?'Chưa lưu':L.steps[x]+' → '+results[L.g][x])).join('\n');
 if(pair.every(n=>n!==null)){
 let [a,b]=pair;
 text+='\n'+(a===b?'Hai lần trùng trạng thái. Chọn lại một lần khác.':[
 'Chênh lệch số chỉ: '+Math.abs([0,12,20,26,38,38][b]-[0,12,20,26,38,38][a])+' °C.',
 'Chênh lệch nhiệt độ hai khối: '+[40,40,22,10,2,0][a]+' → '+[40,40,22,10,2,0][b]+' °C.',
 'Cảm giác có giống số đo của nhiệt kế không?',
 'Chất nào còn lắng dưới đáy cốc?',
 'Vết ướt ở bên trong hay nước còn đọng trên mặt?',
 'Đầu thấp của máng nằm về phía nào ở mỗi lần?',
 'Thể tích vẫn là 16 cm³. Đáy rộng hơn thì cột nước thấp hơn.',
 'Gọi tên trạng thái trước và sau khi trao đổi nhiệt.',
 'Tìm thủ đô đã chuyển từ ngày sang đêm hoặc ngược lại.',
 'Điểm A đang ở phía nào so với hướng chiếu sáng?'][L.g])
 }
 $('pair').textContent=text;
}
$('capA').onclick=()=>capture(0);$('capB').onclick=()=>capture(1);$('clear').onclick=clearPair;
