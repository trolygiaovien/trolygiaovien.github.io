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
 const copper='ee9464',dark='25465a',north='ff6259',south='519bf5';
 function bar(x,y,w,d=1){
 for(let s of [-1,1]){box(x+s*w/4,y,0,w/2,.96,.98,s===d?north:south);tag(s===d?'N':'S',x+s*w/4,y,.58)}
 }
 function needle(x,y,angle,len=1.65,z=.35){
 let X=Math.sin(angle)*len,Y=Math.cos(angle)*len;
 arrow(x,y,x+X,y+Y,north,z);arrow(x,y,x-X,y-Y,ice,z);
 ball(x,y,z+.05,.14,gold);tag('N',x+X*1.22,y+Y*1.22,z+.15)
 }
 function compass(x,angle){
 for(let j=0;j<48;j++){let a=j*Math.PI/24,b=a+Math.PI/24;
 let P=v=>[x+2.65*Math.sin(v),2.65*Math.cos(v),-.17];quad([[x,0,-.17],P(a),P(b),[x,0,-.17]],dark);
 rod(...P(a).slice(0,2),...P(b).slice(0,2),mint,.033,-.1);
 if(j%2===0)rod(x+2.35*Math.sin(a),2.35*Math.cos(a),x+2.6*Math.sin(a),2.6*Math.cos(a),white,.022)}
 for(let [n,u,v] of [['Bắc',0,3.13],['Nam',0,-3.13],['Tây',-3.13,0],['Đông',3.18,0]])tag(n,x+u,v);
 needle(x,0,angle)
 }
 function field(x,y){let u=0,v=0;for(let s of [-1,1]){let dx=x+1.72*s,r=Math.pow(dx*dx+y*y,1.5);u+=s*dx/r;v+=s*y/r}return Math.atan2(u,v)}
 if(g<2){
 let lit=(g===0?[1,3,5]:[1,3,5]).includes(i);
 for(let s of [-1,1]){
 rod(1.25*s,-2.05,4*s,-2.05,ice,.085);
 if(s===-1){rod(-4,-2.05,-4,-.34,ice,.085);rod(-4,.44,-4,1.65,ice,.085)}else if(g===0&&i===2&&s===1){rod(4,-2.05,4,-.45,ice,.085);rod(4,.45,4,1.65,ice,.085);tag('Đứt dây',4.35,0)}
 else rod(s*4,-2.05,s*4,1.65,ice,.085);
 rod(4*s,1.65,1.15*s,1.65,ice,.085);ball(s*1.15,1.65,0,.15,white)
 }
 box(0,-2.05,0,2.5,.9,.85,steel);box(-1,-2.05,0,.53,.91,.88,red);tag('+   PIN   −',0,-2.05,.56);
 if(!g){rod(-1.15,1.65,i===0?.65:1.15,i===0?2.7:1.65,copper,.115);tag('Công tắc',0,3.24)}
 else{if(i)box(0,1.65,0,2.32,.47,.56,[steel,copper,mint,white,dark,steel][i]);tag('Khe thử',0,2.6)}
 let x=-4,y=.05;if(g||i!==4)box(x,y,0,.55,.85,.6,steel);
 if(g||i!==4){ball(x,y,.2,.59,lit?gold:steel);if(lit)for(let j=0;j<8;j++){let a=j*Math.PI/4;rod(x+.75*Math.sin(a),y+.75*Math.cos(a),x+1*Math.sin(a),y+1*Math.cos(a),gold,.039,.4)}}
 tag(!g&&i===4?'Đã tháo bóng':'Bóng đèn',-2.52,0);tag('Mạch pin mô phỏng',0,-3.25)
 }else if(g===2){
 bar(-2.4,0,3.7);let x=[3,.02,2.6,2.6,.26,2.6][i];
 if(i===4){for(let s of [-1,1])rod(x-.7,.24*s,x+.7,.24*s,white,.07);for(let s of [-1,1])rod(x+.7*s,-.24,x+.7*s,.24,white,.07)}
 else if(i<2){box(x+.55,0,0,1.94,.18,.19,white);box(x+1.52,0,0,.13,.74,.4,white)}
 else box(x,0,0,2,.7,.7,[0,0,copper,'b78150',0,white][i]);
 tag('Nam châm',-2.4,1.28);tag(['Sắt','Sắt','Đồng','Gỗ','Thép','Nhôm'][i],x+.33,-1.26)
 }else if(g===3){
 let n=[4,4,6,8,10,10][i],live=i>0&&i<5;
 box(0,.7,0,6,.78,.8,steel);
 for(let j=0;j<n*14;j++){let a=j*Math.PI/7,b=(j+1)*Math.PI/7,pt=(t,d)=>[-2.2+4.4*t/(2*Math.PI*n),.7+(.7+d)*Math.cos(t),(.7+d)*Math.sin(t)];quad([pt(a,-.065),pt(a,.065),pt(b,.065),pt(b,-.065)],live?gold:copper)}
 for(let s of [-1,1]){rod(s*2.2,1.4,s*3.4,2.65,copper);rod(s*3.4,2.65,s*.9,2.65,copper)}
 box(0,2.65,0,1.8,.63,.65,live?mint:steel);tag(live?'Có dòng điện':'Ngắt dòng',0,3.6);
 for(let j=0;j<5;j++){let x=-2.3+j*1.16,y=j<(live?n/2:0)?-.49:-2.28;
 for(let s of [-1,1]){rod(x+.18*s,y-.48,x+.18*s,y+.48,white,.046);rod(x-.18,y+.48*s,x+.18,y+.48*s,white,.046)}}
 tag('Số kẹp chỉ minh họa',0,-3.35)
 }else if(g===4){
 if(i)bar(0,0,4,-1);
 for(let j=-10;j<=10;j++)for(let k=-6;k<=6;k++){let x=j*.45,y=k*.46;if(Math.abs(y)<.77&&Math.abs(x)<2.3||i===2&&y<0||i===3&&y>0)continue;
 let a=!i||i===1?Math.sin(j*75+k*22)*4:field(x,y),u=.16*Math.sin(a),v=.16*Math.cos(a);rod(x-u,y-v,x+u,y+v,mint,.025)}
 if(i===5){out.splice(0,12);labels=[];bar(0,0,4,1)}
 tag('Mạt sắt • nhìn chính diện',0,3.64)
 }else if(g===5){
 compass(-.7,[0,.47,.98,0,-.98,-.47][i]);rod(-.7,-3.7,-.7,3.7,copper,.094,1);
 if(![0,3].includes(i)){let s=i<3?-1:1;arrow(-.7,-1.3*s,-.7,1.3*s,gold,1.17)}
 tag('Dây phía trên kim',2.87,-2.4)
 }else if(g===6)compass(0,[1.43,.72,-.42,.21,-.09,0][i]);
 else if(g===7){
 let x=[2.4,1.57,2.4,3.5,2.4,3.5][i];bar(-1.55,0,3,i<4?1:-1);bar(x,0,3,i<2||i>=4?1:-1);
 rod(-4.7,-.88,5,-.88,steel,.085);if(i%2)arrow(2.4,1.32,x,1.32,gold);tag('Cố định',-1.55,-1.67);tag('Trượt',x,-1.67)
 }else if(g===8){
 bar(0,0,4,-1);let [x,y]=[[-3.66,0],[-2,2],[0,2],[2,2],[3.66,0],[0,-2]][i];needle(x,y,field(x,y),.89);tag('Kim thử',0,3.48)
 }else{
 compass(-1.52,[0,-.19,-1.17,1.17,.19,0][i]);if(i&&i!==5)bar(i===1||i===4?4.28:3.14,0,2.1,i<=2?-1:1)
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
const results=[["Mạch hở, đèn tắt", "Mạch kín, đèn sáng", "Dây đứt, đèn tắt", "Mạch kín, đèn sáng", "Thiếu bóng, mạch hở", "Đèn sáng trở lại"], ["Mạch hở", "Đồng dẫn điện", "Nhựa khô cách điện", "Nhôm dẫn điện", "Cao su khô cách điện", "Thép dẫn điện"], ["Chưa thấy dịch chuyển", "Đinh bị hút", "Không thấy hút rõ", "Không thấy hút rõ", "Kẹp thép bị hút", "Không thấy hút rõ"], ["Không giữ kẹp", "Giữ được kẹp", "Sức hút tăng", "Giữ thêm kẹp", "Mạnh nhất trong mô hình", "Kẹp rơi xuống"], ["Mạt chưa định hướng", "Chưa gõ nhẹ tấm đỡ", "Hướng mạt phía trên", "Hướng mạt phía dưới", "Hình từ phổ", "Đổi cực, dạng từ phổ không đổi"], ["Kim hướng Bắc", "Kim lệch phải", "Góc lệch lớn hơn", "Kim trở lại", "Kim lệch trái", "Góc lệch nhỏ hơn"], ["Kim bị giữ", "Quay về gần Bắc", "Lệch sang trái", "Lệch phải ít hơn", "Góc lệch giảm", "Kim gần hướng Bắc Nam"], ["N đối diện S", "Hai thanh hút nhau", "N đối diện N", "Hai thanh đẩy nhau", "S đối diện S", "Hai thanh đẩy nhau"], ["Đầu Bắc chỉ ra xa N", "Chỉ chếch lên", "Từ trái sang phải", "Chỉ chếch xuống", "Chỉ về S", "Từ trái sang phải"], ["Kim chỉ Bắc", "Lệch nhẹ", "Lệch mạnh", "Đổi phía lệch", "Lệch ít hơn", "Gần hướng Bắc ban đầu"]];
function refresh(){
 let i=+$('layer').value-1;ctx.fillStyle='#86f1d9';ctx.fillText(L.steps[i],480,46);
 $('level').textContent=(i+1)+'/6';$('numbers').hidden=!$('reveal').checked;$('status').textContent=results[L.g][i];
 ctx.fillText($('numbers').hidden?'Kéo để xoay • Sơ đồ minh họa':$('status').textContent,480,H0-24);
 if($('picks').dataset.key!==L.id+'-'+i){$('picks').dataset.key=L.id+'-'+i;Array.from($('picks').children).forEach((b,j)=>b.className=i===j?'primary':'');$('heard').textContent='';}
}
const H0=690;
function choose(index){
 silence();pos=index;L=lessons[pos];$('sel').value=pos;location.hash=L.id;clearPair();logs.clear();$('log').textContent='';
 $('grade').textContent=(L.grade===5?'KHOA HỌC 5':'KHTN 7')+' • '+L.code;$('name').textContent=L.title;$('goal').textContent=L.tip;$('tip').textContent=L.g<2?'Chỉ dùng mô phỏng pin. Đèn giả định còn tốt. So sánh khi đường dẫn kín và hở.':L.g===3?'Dòng điện và chiều dài cuộn không đổi khi thay số vòng. Số kẹp minh họa, không phải số đo.':L.g===4?'Chọn chính diện. Các nét thể hiện hướng mạt sau khi gõ nhẹ tấm đỡ. N là cực Bắc, S là cực Nam.':'Đỏ là cực Bắc (N), xanh là cực Nam (S). Chọn Chính diện để so sánh hướng trong cùng góc nhìn.';
 $('listen').hidden=true;$('line').textContent=L.english;$('layer').max=6;$('answer').open=$('reveal').checked=false;
 $('picks').replaceChildren();L.steps.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>{$('layer').value=i+1;adjust();};$('picks').append(b)});
 L.questions.forEach(([q,...answers],j)=>{let f=$(j?'area':'guess');$(j?'challenge':'question').textContent=q;f.replaceChildren(new Option('Chọn câu trả lời',''));let k=(index+j*2)%3;[answers[0],answers[k]]=[answers[k],answers[0]];answers.forEach(s=>f.add(new Option(s,s)))});
 for(let id of ['guess','area','memo']){$(id).value='';try{$(id).value=localStorage.getItem('xr29-'+L.id+id)||''}catch{}}
 $('response').textContent=$('reply').textContent='';$('why').textContent=L.why;reset()
}
$('mark').onclick=()=>{let i=+$('layer').value-1;logs.add(L.steps[i]+' → '+results[L.g][i]);$('log').innerText=[...logs].join('\n')};
const hints=["Lần theo dây từ cực dương qua bóng rồi về cực âm.", "So sánh khi khe trống và khi đặt từng vật vào khe.", "So sánh sắt và đồng ở gần nam châm.", "So sánh khi giữ nguyên dòng điện và đổi số vòng.", "Hãy xem từ phổ trước và sau khi đảo cực.", "So sánh chiều mũi tên dòng điện và phía kim lệch.", "Phân biệt vị trí bị giữ với vị trí ổn định sau khi thả.", "Chỉ đọc tên hai cực ở sát khe giữa.", "Theo dõi đầu N màu đỏ của kim nhỏ, không phải thanh lớn.", "So sánh khi có và không có nam châm bên cạnh."];
for(let [id,f,msg,j] of [['check','guess','response',0],['verify','area','reply',1]])$(id).onclick=()=>{$(msg).textContent=!$(f).value?'Hãy chọn một đáp án.':$(f).value===L.questions[j][1]?'Chính xác! '+L.why:'Thử lại. '+hints[L.g]};
setInterval(()=>{if(L&&L.g===7&&!run&&!document.hidden)draw()},75);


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
