let observation="",preview=false;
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
 let i=+$('layer').value-1,g=L.g,t=i/5;
 function ball(x,y,z,r,c){let P=(a,b)=>[x+r*Math.cos(a)*Math.cos(b),y+r*Math.sin(b),z+r*Math.sin(a)*Math.cos(b)];for(let j=0;j<8;j++)for(let k=0;k<6;k++){let a=j*Math.PI/4,b=k*Math.PI/6-1.5708;quad([[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>P(a+u*Math.PI/4,b+v*Math.PI/6)),c,.63+k*.07)}}
let x,y,z,n=i+1;const PI=Math.PI,{sin,cos}=Math,Y=gold,M=mint,I=ice,H=red,W=white,D=steel,rust='de965c',col=[H,Y,'6bdd94',M,I,'bc91ff'];
const F=(n,f)=>Array.from({length:n},(_,j)=>f(j)),S=a=>observation=String(a),B=(x,y,w,h,c,z=0,d=.24)=>box(x,y,z,w,h,d,c),C=(x,y,r,c,z=0)=>ball(x,y,z,r,c),R=(x,y,u,v,c=gold,r=.055,z=0)=>rod(x,y,u,v,c,r,z),A=(x,y,u,v,c=gold,z=0)=>arrow(x,y,u,v,c,z),T=(x,y,a,z=0)=>tag(String(a),x,y,z);
function P(p,c,z=0){for(let k=2;k<p.length;k++)quad([p[0],p[k-1],p[k],p[k]].map(([x,y,h])=>[x,y,h??z]),c)}
function poly(p,c){p.forEach(([x,y],j)=>R(x,y,...p[(j+1)%p.length],c))}
function arc(x,y,r,a,b,c=W){let u=a;F(40,j=>{let v=a+(b-a)*(j+1)/40;R(x+r*cos(u),y+r*sin(u),x+r*cos(v),y+r*sin(v),c,.032);u=v})}
function dash(x,y,u,v,c=D){F(16,j=>R(x+(u-x)*j/16,y+(v-y)*j/16,x+(u-x)*(j+.5)/16,y+(v-y)*(j+.5)/16,c,.025))}
function tank(x,y,w,h){for(let s of [-1,1])R(x+s*w/2,y-h/2,x+s*w/2,y+h/2,W);R(x-w/2,y-h/2,x+w/2,y-h/2,W)}
function grid(a,b,f){let l=Math.min(8.2/a,5.9/b,1.65);F(a*b,j=>B((j%a-(a-1)/2)*l,((b-1)/2-Math.floor(j/a))*l,l*.91,l*.91,f(j)))}
function lens(f=2.6){R(-5.6,0,5.6,0,D);for(let s of [-1,1]){A(0,0,0,3*s,I);C(f*s,0,.1,W);T(f*s,-.35,s<0?'F':'F′')}}
function opt(u,f){lens(f);let v=u*f/(u-f),h=-1.05*v/u;A(-u,0,-u,1.05,M);A(v,0,v,h,H);R(-u,1.05,0,1.05);R(0,1.05,v,h);R(-u,1.05,v,h,W)}
function mag(x,y){for(let s of [-1,1]){B(x+s*.62,y,1.24,.83,s<0?H:I);T(x+s*.62,y,s<0?'N':'S')}}
function coil(x,y,k){F(k,j=>F(18,a=>{let p=a*PI/9,q=p+PI/9,u=x+(j-(k-1)/2)*.41;quad([[p,-1],[p,1],[q,1],[q,-1]].map(([v,s])=>[u+s*.075+.12*cos(v),y+sin(v),cos(v)]),rust)}))}
function loop(x,y,w,a){for(let s of [-1,1]){B(x+s*w*cos(a),y,.1,2.8,Y,s*w*sin(a));F(2,k=>quad([[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>[x+u*w*cos(a),y+s*1.35+v*.06,u*w*sin(a)+k*.04]),Y))}}
function meter(v){arc(0,-2.8,1.1,.3,PI-.3);A(0,-2.8,sin(v),-2.8+cos(v),H);T(-1.35,-2.5,'−');T(1.35,-2.5,'+')}
function clock(h,m,x=0,r=false){arc(x,0,1.95,0,2*PI);F(12,j=>T(x+1.63*sin(j*PI/6),1.63*cos(j*PI/6),r?'XII I II III IV V VI VII VIII IX X XI'.split(' ')[j]:j||12));let a=(h+m/60)*PI/6,b=m*PI/30;R(x,0,x+.89*sin(a),.89*cos(a),M,.1);R(x,0,x+1.34*sin(b),1.34*cos(b),Y,.052,.2)}
function wave(a,k,p){let f=j=>a*sin(j/60*PI*k+p);F(120,j=>R(j/15-4,f(j),(j+1)/15-4,f(j+1),M))}
function fan(x,y,r,a,k,c=M){R(x,y,x,y-2.6,D,.12,-.3);F(k,j=>{let b=a+2*PI*j/k;P([[x,y],[x+r*cos(b),y+r*sin(b)],[x+.8*r*cos(b+.32),y+.8*r*sin(b+.32)]],c)});C(x,y,.18,Y)}
function cart(x,y){B(x,y,1.55,.56,M);for(let s of [-1,1])C(x+s*.5,y-.35,.23,W,.1)}
function plot(v,a,b){R(-4.35,-2,1.55,-2,W);R(-4.35,-2,-4.35,2.5,W);let f=j=>4*(v[j]-a)/(b-a)-2;F(n,j=>{let x=-4.35+j*1.15;if(j)R(x-1.15,f(j-1),x,f(j),M);C(x,f(j),.09,Y);T(x,f(j)+.4,v[j])})}
function molecule(x,y){C(x,y,.41,H);for(let s of [-1,1])C(x+s*.45,y-.32,.22,W)}
function chain(k,d){F(k,j=>{let x=(j-(k-1)/2)*1.34,y=j%2-.5;C(x,y,.38,I);if(j){R(x,y,x-1.34,-y);if(d&&j===1)R(x,y-.23,x-1.34,-y-.23)}});T(0,-2,'Khung carbon') }
function cycle(a){let p=j=>[3.5*sin(j*PI/3),2.46*cos(j*PI/3)];F(6,j=>{let [x,y]=p(j),[u,v]=p(j+1);A(x,y,x+.75*(u-x),y+.75*(v-y),j===i?Y:D);B(x,y,2.36,.78,j===i?M:D,.25);T(x,y,a[j])})}
function plant(x,y,h,b=0){F(10,j=>{let t=j/10,u=t+.1;R(x+b*t*t,y+h*t,x+b*u*u,y+h*u,'6bdd94',.072);if(j%2)R(x+b*t*t,y+h*t,x+b*t*t+(j%4-2)*.59,y+h*t+.35,M,.14)})}
function stack(x,k,c){F(k,j=>B(x,-2.65+j*.48,.93,.445,c,0,.9))}
function pencil(x,y,l,c){B(x+l/2,y,l,.24,c);P([[x+l-.3,y+.12],[x+l,y],[x+l-.3,y-.12]],W,.2)}
function person(x,y,s=1){C(x,y+2*s,.31*s,Y);R(x,y+s,x,y+1.7*s,M,.15*s);for(let v of [-1,1]){R(x,y+s,x+.32*v*s,y,W);R(x,y+1.6*s,x+.5*v*s,y+s,M)}}
function axis(k,a=0,b=1){R(-4,0,4,0,W);F(k+1,j=>{let x=-4+8*j/k;R(x,0,x,-.18,W);T(x,-.5,a+j*b)})}
function week(k){F(7,j=>{B(j*1.4-4.2,0,1.27,1.4,j===k?M:D);T(j*1.4-4.2,0,j===6?'CN':'T'+(j+2))})}
function tens(k,x){F(k,j=>B(x-1.15+Math.floor(j/10)*.54,j%10*.35-1.6,.45,.31,j<k-k%10?M:Y))}
function digits(k){let a=String(k);F(a.length,j=>{let x=(j-(a.length-1)/2)*1.2;B(x,0,1.1,1.65,col[j%6]);T(x,0,a[j])})}
function wedge(a,b,r,c){let p=v=>[r*sin(v),r*cos(v)];F(16,j=>P([[0,0],p(a+(b-a)*j/16),p(a+(b-a)*(j+1)/16)],c))}
function sectors(k,r){F(k,j=>wedge(2*PI*j/k,2*PI*(j+1)/k,r,j%2?M:Y))}
function pie(f){wedge(0,f*2*PI,2.7,M);wedge(f*2*PI,2*PI,2.7,D)}
function polygon(k,r){poly(F(k,j=>[r*sin(j*2*PI/k),r*cos(j*2*PI/k)]),M)}

const scenes=[()=>{lens();x=1+.8*i;B(x,0,.13,5,W);F(5,j=>{y=j-2;R(-5,y,0,y);R(0,y,x,y*(1-x/2.6))});S('Màn cách kính '+fmt(x)+' cm')},
()=>{x=5-.65*i;opt(x,1.25);S('Vật cách kính '+fmt(x)+' cm')},
()=>{lens(2);A(-4,0,-4,1.4);F(3,j=>{if(i<j)return;let h=[1.4,0,-1.4][j];R(-4,1.4,0,h,col[j]);R(0,h,4,-1.4,col[j])});if(i>2)A(4,0,4,-1.4,M);S(['Song song','Qua tâm','Qua tiêu điểm','Ảnh đảo','Đối chiếu','Ba tia đồng quy'][i]);if(i>3)C(4,-1.4,.09*i,W)},
()=>{P([[-3,-2],[0,2.5],[3,-2]],D);R(-5,.3,-1.47,.3,W);F(n,j=>{R(-1.47,.3,1.95,-.42-j*.07,col[j]);R(1.95,-.42-j*.07,5,-.82-j*.54,col[j])});S(n+' tia màu minh họa')},
()=>{lens(2);x=.4+i*.2;y=x*2/(2-x);A(-x,0,-x,.8);A(-y,0,-y,.8*y/x,M);R(-x,.8,0,.8);R(0,.8,4,-.8);dash(-y,.8*y/x,0,.8);S('Phóng đại '+fmt(y/x)+' lần')},
()=>{F(31,j=>{let u=j/15-1;B(-2.6,2.7*u,(1.1+.18*i)*(1.2-u*u),.19,I);B(2.6,2.7*u,.38+u*u*(1+.19*i),.19,M)});T(-2.6,-3.5,'Hội tụ');T(2.6,-3.5,'Phân kì');S('Mức cong '+n)},
()=>{lens(1.5);A(-3,0,-3,2);if(i)R(-3,2,0,2);if(i>1)R(0,2,3,-2);if(i>2)R(-3,2,3,-2,M);if(i>3)C(3,-2,.15,W);if(i>4)A(3,0,3,-2,H);S('Bước dựng '+n)},
()=>{R(-4,-2,3,-2,I,.16);R(3,-2,3,3,I,.16);x=-.45+i*.26;A(x-3,1,x,-2);A(x,-2,3,1-x,M);A(3,1-x,1.5,2.5-x,H);S('Dịch điểm tới '+fmt(i*.36))},
()=>{x=(i-2)*.115;R(-4*cos(x),-4*sin(x),4*cos(x),4*sin(x),I,.14);dash(0,0,-3*sin(x),3*cos(x));A(-3,3,0,0);A(0,0,4*cos(PI/4+2*x),4*sin(PI/4+2*x),M);S('Gương nghiêng '+fmt(x*180/PI)+'°')},
()=>{F(6,j=>{let u=j*1.5-3.75,a=.08*i*(j%2?1:-1);R(u-.75,-1-.75*Math.tan(a),u+.75,-1+.75*Math.tan(a),I,.12);A(u,2,u,-1);A(u,-1,u-1.8*sin(2*a),-1+1.8*cos(2*a),M)});S('Độ gồ ghề '+i)},
()=>{x=2.6-.45*i;F(2,j=>B(0,(j?1:-1)*(3+x)/2,.2,3-x,I));F(11,j=>{y=(j-5)*.47;R(-5,y,Math.abs(y)<x?5:-.15,y,Y,.025)});S('Bề rộng khe '+fmt(2*x))},
()=>{x=1-i*.56;y=6.3/(x+4.5);C(-4.5,0,.25,Y);B(x,0,.23,1.4,W);B(4.5,0,.24,6,I);B(4.4,0,.3,2*y,D);F(2,j=>R(-4.5,0,4.4,j?y:-y));S('Chiều cao bóng '+fmt(2*y))},
()=>{x=4.1-.63*i;R(-5,-2,5,-2,I,.1);person(-1,-2,1);B(-1+x/2,-1.85,x,.16,D);R(-1-x,2.6,-1+x,-2);C(-1-x,2.6,.28,Y);S('Độ dài bóng '+fmt(x))},
()=>{x=(i+.5)*PI/3;mag(-4,0);mag(4,0);loop(0,0,1.65,x);meter(sin(x));S('Góc quay '+(30+i*60)+'°')},
()=>{x=[1,1.6,2.2,2.2,1.6,1][i];F(15,j=>C(j%5-2,Math.floor(j/5)-1,.07,I));loop(0,0,x,0);meter([0,1,1,0,-1,-1][i]);S(['Giữ','Mở','Mở tiếp','Giữ rộng','Thu','Thu tiếp'][i])},
()=>{x=i*PI/3;R(-2,0,-2+1.65*cos(x),1.65*sin(x),H,.31);R(-2,0,-2-1.65*cos(x),-1.65*sin(x),I,.31);coil(2,0,5);meter(sin(x));S('Góc '+i*60+'°')},
()=>{x=[0,1,2,2,1,0][i];coil(-2,0,5);coil(2,0,5);B(-2,-2,x+.1,.25,H);meter([0,1,1,0,-1,-1][i]);S('Dòng sơ cấp '+x+' A')},
()=>{coil(1,0,6);x=[-4,-2,1,1,-2,-4][i];mag(x,0);meter([0,1,.6,0,-.6,-1][i]);S(['Xa','Tiến','Đưa vào','Dừng','Rút','Rút tiếp'][i])},
()=>{R(-4,0,-4+n*1.35,0,H,.16);B(-4,-1.4,n*0+.2,.5,W);T(0,1,'Dây đồng chất');S(n+' m · '+n*2+' Ω')},
()=>{B(-3,0,1.1,3,I);B(0,-2+n*.35,1.4,.7*n,Y);C(3,0,.33+.14*n,Y);T(-3,2,'6 V');S(n+' A · '+6*n+' W')},
()=>{clock(0,i*10,-2);F(i,j=>B(1+j*.65,0,.51,2,M));S(i*10+' phút · '+10*i+' Wh ở 60 W')},
()=>{F(2,j=>{let u=j?2:-2;C(u,0,.9,j||i<3?Y:D);T(u,-1.8,j?'12 V · 24 W':'12 V · 12 W')});B(0,2.3,n,.17,M);S('Đếm '+n+' giây · '+(i<3?'Hai bóng bật':'Bóng trái tắt'))},
()=>{B(0,-1,3,.8,H);F(2,j=>{let u=j?2:-2;R(u,-1,u,1.5,I);R(u,1.5,0,1.5,I);R(u,-1,u*.7,-1)});C(0,1.5,.85,D);T(0,1.5,'V',1);S('Điện áp '+n+' V');A(0,1.5,(i-2)*.24,2.1,M,1)},
()=>{coil(-2,-1,6);x=i<3?i*.32:(5-i)*.32;R(-4,1.6,1,1.6-x,W,.11);B(1,.85,.25,.23,M);C(3,1,.65,x>.5?Y:D);T(-2,-2.7,i<3?'Đang hút':'Đang nhả');A(-1,2.5,-1,i<3?1.9:3.1,M);S(x>.5?'Đóng tiếp điểm':'Khe hở '+fmt(.64-x))},
()=>{coil(-2,-1,4);x=[0,1,2,1,.3,0][i];R(-4,1,x,1-x*.5,W);C(x,1-x*.5,.33,H);C(3.42,0,1.1,Y);B(-2,-2.55,1.5,.32,i<3||i===5?M:D);T(-2,-3.1,i<3||i===5?'Có dòng điện':'Ngắt dòng');if(i===2)arc(3.42,0,1.4,-1,1,Y);S(['Hút','Búa đi tới','Gõ','Nhả','Trở về','Khép mạch'][i])},
()=>{B(0,-1,8,.4,I);x=(5-i)*.25;F(2,j=>B(j*4-2,-.4,.4,1,H));R(-2,0,-2+4*cos(x),4*sin(x),Y,.14);S(i===5?'Đóng':'Góc mở '+fmt(180*x/PI)+'°')},
()=>{mag(-2,1);coil(2,1,5);B(-2,.15,.45,.8,W);x=[-2,-1,.1,.1,-1,-2][i];B(2,x,.45,.8,W);T(2,-3,i===0?'Ban đầu':i===5?'Đã rơi':i===4?'Đang rơi':i===1?'Đang hút':i===2?'Vừa chạm':'Giữ vật');if(i===1||i===4)A(3,-1,3,i===1?0:-2,Y);B(2,2.6,1.5,.32,i>0&&i<4?M:D);S(i===1||i===2||i===3?'Có điện':'Ngắt điện')},
()=>{C(0,0,2.3,D);R(0,-3,0,3,W,.04,2.5);R(-.65,-3,.65,3,H,.07,2.6);arc(0,0,3.4,0,n*PI/3,M);S('Quan sát cung '+60*n+'°')},
()=>{mag(0,0);x=PI*(1-i/5);arc(0,0,2,0,PI,I);A(2*cos(x),2*sin(x),2*cos(x)+sin(x),2*sin(x)-cos(x));S('Kim thử vị trí '+n)},
()=>{wave(n*.38,3,0);B(-4.5,0,.2,n*.76,H);S('Biên độ '+n+' đơn vị')},
()=>{B(-3,-.65,2,1.2,D);x=2.8*Math.pow(-.68,i);F(24,j=>R(-2+j/4,x*(j/24)**2,-2+(j+1)/4,x*((j+1)/24)**2,W,.075));S('Độ lệch '+fmt(x)+' cm')},
()=>{B(0,-.45,9,.6,D);wave(2*cos(i*PI/5),.5,0);F(2,j=>C(j*8-4,0,.14,H));S('Pha '+i*36+'°')},
()=>{B(0,0,9,1,rust);F(6,j=>C(3-j,0,.23,j===i?Y:D,.65));R(-4,1,3-i,1,M,.1);S('Chiều dài hữu hiệu '+(7-i)+' phần')},
()=>{F(30,j=>{let u=j-4-i*4;B(-4.35+j*.3-.24*Math.tanh(u),0,.08,1.6,j===14?Y:I)});S('Vùng nén dịch sang phải · '+n)},
()=>{F(3,j=>arc(0,0,.35+j+i*.26,0,2*PI,I));C(2,.32*sin(i*2),.25,H);S('Tâm phát cố định · '+n)},
()=>{B(-5,0,.5,3,H);F(75,j=>B(j%25*.36-4+.32*sin(j%25*.75-i),Math.floor(j/25)-1,.09,.33,j===37?Y:M));S('Theo dõi hạt vàng · '+n)},
()=>{F(3,j=>fan(j*3.45-3.45,0,1.46,i*.43+j,3));S('Rôto quay '+fmt(i*.43)+' rad')},
()=>{R(-5,-2,5,-2,I);F(n,j=>C(j*1.65-4,-1.6+(j%2?0:4*.68**(j/2)),.4,j===i?Y:D));S('Mốc '+n)},
()=>{x=[-.85,-.45,0,.45,.85,0][i];R(-2,3,2,3,I,.12);R(0,3,4*sin(x),3-4*cos(x));C(4*sin(x),3-4*cos(x),.52,H);if(i===2||i===5)A(0,-2,i===2?1.4:-1.4,-2,M);S('Lệch '+fmt(180*x/PI)+'°')},
()=>{x=i*1.4-3.5;arc(x,0,1,0,2*PI,M);R(x,0,x+cos(i*1.4),-sin(i*1.4));R(-5,-1,5,-1,W);S('Tâm đi '+fmt(i*1.4)+' cm')},
()=>{F(n,j=>C(j*1.6-4,-2+1.9*j-.3*j*j,j===i?.35:.09,Y));B(4,0,1.55,.11,H);B(4.87,.53,.12,2,W);S('Thời điểm '+i)},
()=>{R(-4,-2,4,-2,I);B(-2,-1.5+i,1,1,H);B(2,-2+n*.41,1,n*.82,M);S('Tâm cao '+fmt(.5+i)+' m')},
()=>{cart(-4+i,-1);A(-4+i,0,-4+i+n*.63,0);B(0,2,n*n*.23,.5,M);S(n+' m/s · Vật 2 kg · '+n*n+' J')},
()=>{cart(-4+Math.min(i,2)*1.5,1);cart(-4+i*1.5,-1.5);T(0,2.3,'Hãm mạnh');T(0,-2.8,'Hãm yếu');S('So các mốc đường đi · '+n)},
()=>{x=Math.max(0,i-3);B(x,0,2,2,I);R(-5,-1,5,-1,W);A(x,1.4,x+n*.48,1.4);A(x,-1.45,x-(i<4?n:3)*.48,-1.45,H);S(i<4?'Còn đứng yên':'Đang trượt')},
()=>{B(0,0,1.2,1.2,I);A(-.6,0,-2.7,0,H);A(.6,0,.6+.7*n,0,M);S('Hợp lực có dấu '+(n-3)+' N')},
()=>{mag(-2,0);B(4-i*.86,0,1.7,.18,W);B(4.8-i*.86,0,.12,.66,I);S('Khe hở thu nhỏ · '+n)},
()=>{x=[0,1,2,3,2,0][i];B(0,0,2+x*.5,4-x,M);F(2,j=>B(0,(j?1:-1)*(2.2-x*.5),5,.3,I));A(0,3,0,i<3?2.45:3.55,Y);T(2,3,i<3?'Nén':'Thả');S('Độ nén '+x+' cm')},
()=>{R(-5,-1,5,-1,W);F(6,j=>T(j*1.6-4,-1.5,j*3));cart(-4+i*1.6,-.42);S(i+' s · '+i*3+' m')},
()=>{R(4,-2,4,2,W);C(-4+Math.min(8,2*i),1,.45,Y);C(-4+1.6*i,-1,.45,M);S('Sau '+i+' giây')},
()=>{C(-3,0,1,Y);F(5,j=>R(-2,j*.35-.7,-1+n*.72,j*.6-1.2,H));B(3.5,0,.32,3.5,I);S('Tia tới tấm hấp thụ · '+n)},
()=>{tank(0,0,6,5);B(-1.7,-2.8,2,.3,H);F(12,j=>{x=j*PI/6-i*.25;C(2*cos(x),1.8*sin(x),.16,cos(x)<0?H:I)});S('Đỏ đi lên · Xanh đi xuống '+n)},
()=>{F(12,j=>B(j*.72-4,0,.7,.85,j<2*n?H:I));C(-4.8,0,.5,Y);S('Vùng nóng lan tới đoạn '+2*n)},
()=>{tank(-2,0,3,4);B(-2,-.5,2.8,2.9,I);B(2,-2+n*.4,.65,n*.8,H);S('Tăng '+n+' °C · '+4200*n+' J')},
()=>{C(0,-1.8,1.23,H);B(0,1,.35,5,W);B(0,-1+n*.36,.2,n*.72,H,.28);F(6,j=>R(.25,j*.72-1,.7,j*.72-1,I));S('Vạch '+n)},
()=>{plot([-4,-2,0,0,0,2],-4,2);B(3,0,1.7,2.8-.42*i,I);S([-4,-2,0,0,0,2][i]+' °C')},
()=>{F(3,j=>{x=j*3.55-3.55;tank(x,0,3,4);F(12,k=>C(x+(k%4-1.5)*(.48+j*.1)+j*.08*sin(k+i),j===2?1.6*cos(i+k*2):Math.floor(k/4)*.5-1.62+j*.16*sin(i+k),.13,col[j]));T(x,-2.7,['Rắn','Lỏng','Khí'][j])});S('Cùng số hạt · '+n)},
()=>{tank(0,0,3.5,4);B(0,-.45,3.2,2.9,I);F(2*n,j=>C(j%2?1.94:-1.94,1.56-Math.floor(j/2)*.58,.13,M));S('Giọt đọng bên ngoài · '+n)},
()=>{grid(10,10,j=>j<Math.min(21,n*4)?M:D);S(Math.min(21,n*4)+' ô đã tô · Mốc cuối 21%')},
()=>{F(5,j=>B(0,j-2,8,.94,j===i?W:col[j]));S(['Đối lưu','Bình lưu','Trung lưu','Nhiệt','Ngoại quyển','Sơ đồ không theo tỉ lệ'][i])},
()=>{tank(0,-1.65,3,2);R(-2,2,0,0,W);R(2,2,0,0,W);F(8,j=>C(.15*(j-3.5),1.25-i*.08,.11,rust));B(0,-2.5+Math.min(n,6-n)*.25,2.6,.5*Math.min(n,6-n)+.03,I);if(i===5)F(5,j=>B(j*.4-.8,-2.38,.27,.27,W));S(['Hỗn hợp','Lọc','Thu dịch','Bay hơi','Cô đặc','Tinh thể'][i])},
()=>{tank(0,0,4,5);B(0,-1,3.8,2.7,I);F(18,j=>C(j%6*.56-1.4,.62+Math.floor(j/6)*.48-(5-i)*.54*Math.abs(sin(j)),.23,Y));S('Giọt dầu vàng nổi dần · '+n)},
()=>{tank(0,0,5,5);B(0,-.2,4.85,4,I,-1);F(12,j=>C((j%6-2.5)*.68,-2+Math.floor(j/6)*.55,.35,rust));F(6,j=>C(j*.59-1.55,-1.2+((i+j*.3)%6)*.53,.13,W));S('Bọt đi lên · '+n)},
()=>{B(0,0,7,.68,I);B(-3.5,0,.24,1.6,W);F(i*5,j=>C(-3+j%11*.59,.24*sin(j*4),.16,rust,.47));S('Mức gỉ minh họa '+i)},
()=>{tank(0,0,4,6);R(-2,3,2,3,I);B(0,-1.64,1,2.7,W);if(i<5)C(0,.35,.68-i*.11,Y);F(12-i*2,j=>C(1.55*cos(j),2.5*sin(j),.1,M));S(i===5?'Nến tắt':'Oxygen giảm · '+n)},
()=>{B(0,-1,7,.25,I);F(12,j=>B(j*.5-2.8,-.54,.47,.66-i*.05,[W,W,Y,rust,'995333','633727'][i]));S(['Tinh thể','Nhận nhiệt','Vàng nhạt','Nâu','Nâu sẫm','Biến đổi mạnh'][i])},
()=>{F(6,j=>B(j*.61-4.4,(j<i?.7:-.7),.56,1.3,W));B(2,0,3,2-i*.29,D);F(n,j=>C(1+j*.4,i*.4,.13,I));S('Trái: giấy vụn · Phải: tro và khí '+n)},
()=>{tank(0,0,6,5);R(-3,2.5,3,2.5,W);F(12,j=>C(j%6-.0-2.5,j<6?-1.5:(-.8+i*.55),.22,j%2?M:Y));S('Hệ kín · 12 hạt mô hình · '+n)},
()=>{F(6,j=>{let u=j<4?-3+Math.floor(j/2)*1.4+j%2*.55:2+(j-4)*.8,v=(j%2?2:-2)+(j<4?(j<2?-.58:.58):0);C(u+(v-u)*t,j<4?t*.5:0,j<4?.26:.42,j<4?W:H)});S('Trắng H · Đỏ O · '+n)},
()=>{tank(0,0,5,5);B(0,-.5,4.6,3.7,I,-1);F(16,j=>C((j%4-1.5)*(.35+t),-2+t*(Math.floor(j/4)+.24),.13,W));S('Chấm trắng là đường · '+n)},
()=>{B(0,0,8,1,I);B(-4+.036*t,0,.072*t+.001,1,H,.6);T(0,1.4,'100 g dung dịch');S('Muối '+fmt(.9*t)+' g · Nước '+fmt(100-.9*t)+' g')},
()=>{tank(0,0,5,5);F(3*n,j=>C(j<12?(j%4-1.5)*1.13:(j-14.5)*.62,j<12?1.5-Math.floor(j/4)*1.2:-2.2,.18,j<12?M:Y));S('Đã tan '+Math.min(12,3*n)+' · Dư '+Math.max(0,3*n-12))},
()=>{F(6,j=>B(j*1.35-3.36,-2,1.3,.72,col[j]));B(0,1,.8,4,W);B(0,-.43,.81,1.13,col[i],.48);S('pH '+[2,4,6,7,9,12][i])},
()=>{F(3,j=>{B(j*3-3,-1,2,1.8,rust);B(j*3-3,.4,.46,i>=j?2:.4,col[j]);T(j*3-3,2,i>=j?'pH '+(5+j):'?')});A(-3+i*1.2,3.5,-3+i*1.2,2.7);S('Đối chiếu ba mẫu · '+n)},
()=>{x=n;F(x*x,j=>B((j%x-(x-1)/2)*6/x,(Math.floor(j/x)-(x-1)/2)*6/x,4/x,4/x,M,0,1));S(x*x+' khối · Tổng thể tích 16 cm³')},
()=>{tank(0,0,6,5);F(5*n,j=>C(j%6-.0-2.5,Math.floor(j/6)-2,.18,j%2?H:I));S(5*n+' hạt trong cùng thể tích')},
()=>{F(n*6,j=>{for(let h of [2,4]){let v=k=>-1+h*sin(k*PI/36);R(j/4-4.5,v(j),(j+1)/4-4.5,v(j+1),h===2?M:H)}});S('Tiến trình '+Math.round(n/6*100)+'%')},
()=>{tank(0,0,8,5);F(12,j=>{x=j%4*1.7-3;y=Math.floor(j/4)*1.6-1.6;C(x,y,.16,I);R(x,y,x+n*.19,y+.2,H)});S('Mũi tên tốc độ · Mức '+n)},
()=>{C(0,0,.5,H);arc(0,0,2.7,0,2*PI,I);C(2.7*cos(n*PI/3),2.7*sin(n*PI/3),.24,Y);S('Một electron · Vị trí minh họa '+n)},
()=>{x=3-2*t;F(2,j=>{y=j?x:-x;C(y,0,.43,H);arc(y,0,1.32,0,2*PI,I);C(y*(1-t),j?.32:-.32,.16,Y,.58)});S('Hai tâm cách '+fmt(2*x)+' đơn vị')},
()=>{F(n*6,j=>{let a=j%3,b=Math.floor(j/3)%3,c=Math.floor(j/9);C((a-1)*1.4,(b-1)*1.4,(a+b+c)%2?.36:.55,(a+b+c)%2?Y:M,(c-1.5)*1.4)});S('Vàng Na⁺ · Xanh Cl⁻ · '+6*n+' vị trí')},
()=>{F(n,j=>{x=(j%3-1)*3;y=j<3?1.2:-1.2;C(x-.5,y,.35,Y);C(x+.5,y,.59,H)});S(n+' Mg²⁺ · '+n+' O²⁻ · Tổng điện tích 0')},
()=>{F(n,j=>{x=j%3*3-3;y=j<3?1:-1;C(x-.44,y,.48,H);C(x+.44,y,.48,H)});S(n+' phân tử O₂ · '+2*n+' nguyên tử')},
()=>{F(n,j=>molecule(j%3*3-3,j<3?1.4:-1.4));S(n+' H₂O · '+3*n+' nguyên tử')},
()=>{F(6,j=>{x=j%3*3-3;y=j<3?1.3:-1.3;if(j<i)molecule(x,y);else{C(x-.37,y,.4,H);C(x+.37,y,.4,H)}});S(i+' H₂O · '+(6-i)+' O₂')},
()=>{chain(n,false);S('C: '+n+' · H: '+(2*n+2))},
()=>{chain(n+1,true);S('Một nối đôi · '+(n+1)+' C · '+2*(n+1)+' H')},
()=>{F(2*n,j=>{x=j*.79-4.4;y=j%2?.4:-.4;if(j)R(x-.79,-y,x,y,W);C(x,y,.29,col[Math.floor(j/2)])});S(n+' mắt xích minh họa')},
()=>{x=1+2*t;arc(-x,0,1,0,2*PI,Y);arc(x,0,1,0,2*PI,M);if(!i)R(-1,0,1,0,W);T(0,2,'H₂O');S('Sơ đồ tách hai đơn vị · '+n)},
()=>{F(n*4,j=>C(j%6*1.25-3,Math.floor(j/6)*1.25-2,.38,j%6?M:Y));S('Xanh: methane · Mẫu '+4*n+' hạt')},
()=>{cycle(['N₂','Cố định','Đạm đất','Cây','Phân giải','Trả N₂']);S('Sơ đồ giản lược · '+n)},
()=>{cycle(['CO₂','Quang hợp','Cây','Động vật','Hô hấp','CO₂']);S('Đường đi của carbon · '+n)},
()=>{C(-4,3,.55,Y);plant(0,-2.7,4.4,-2.4*t);S('Độ cong tăng · '+n)},
()=>{B(0,-1.6,9,3.6,rust,-1);B(3,-1.6,2.5,3.55,I,-.6);plant(0,.2,2.4,0);F(n,j=>R(j*j*.075,-.49*j,(j+1)**2*.075,-.49*(j+1),W));S('Rễ dài dần · '+n)},
()=>{F(2,j=>tank(j?2.35:-2.35,0,4,5));plant(-2.35,-2.5,4,0);F(i*2,j=>C(-4+j%5*.8,2-.34*Math.floor(j/5),.12,I));T(2.35,0,'Đối chứng');S('Quan sát '+n)},
()=>{plant(0,-2.5,5,0);R(0,-2.5,0,-2.5+n*.78,I,.1,.44);B(0,-2.85,2,.75,I);S('Mực dấu màu '+n)},
()=>{F(2,j=>{x=j?2:-2;B(x,-1.4,3,.5,j?I:W);C(x,-.85,.36,rust)});if(i)plant(2,-.8,i*.69,.2);T(-2,-2.4,'Khô');T(2,-2.4,'Ẩm');S('Giai đoạn '+n)},
()=>{tank(0,0,5,6);plant(0,-3,3,.3);C(4,2,.63,Y);F(n,j=>C(.35*sin(j),.2+j*.43,.13,I));S('Bọt minh họa '+n)},
()=>{x=.3+i*.18;F(2,j=>F(15,k=>{y=k*.36-2.5;C((j?1:-1)*(.44+x*cos(y*.6)),y,.38,M)}));A(0,-2,0,2,I);S('Khe mở mức '+n)},
()=>{R(-3,-2,-3,1,M);R(3,-2,3,1,M);C(-3,1,.48,Y);C(3,1,.42,H);C(-3+6*t,1.36+1.44*sin(PI*t),.17,Y);T(-3,-2.7,'Bao phấn');T(3,-2.7,'Đầu nhụy');S('Phấn di chuyển · '+n)},
()=>{F(3,j=>stack(j*3-3,Math.min(n,[3,6,4][j]),col[j]));S('Xếp lớp '+n)},
()=>{B(-2,-2+1.2*(1-t),1.9,2,Y);B(2,-1.5,2,3,M);B(-2,-3+.6*(1-t),2.3,1.2*(1-t)+.02,D);R(-4,-3,4,-3,W);S('Hạ bục · '+n)},
()=>{F(2,j=>F(j?7:5,k=>C(k*.94-3,j*2-1+(1-t)*sin(k),.47,j?Y:M)));S('Duỗi thẳng · '+n)},
()=>{pencil(-4+3*(1-t),1,5,Y);pencil(-4,-1,7,M);R(-4,-2,-4,2,W);S('Căn bút · '+n)},
()=>{B(0,1,6,.8,Y);F(n,j=>B(j-2.5,0,.98,.7,M));S(n+' ô đã đặt')},
()=>{clock(6+i,0,0);S('Sau '+i+' giờ từ 6 giờ')},
()=>{F(n,j=>C(j*1.45-3.6,0,.61,[H,Y,M][j%3]));S('Vị trí '+n)},
()=>{F(10,j=>R(-4+j*.31,-1.6,-4+j*.31,1.6,Y,.09));B(-2.6,0,3.2,.4,H,.15);F(i,j=>R(j*.61,-1.6,j*.61,1.6,M,.09));S('1 chục và '+i+' đơn vị')},
()=>{poly([[-4,-2],[0,2],[4,-2]],W);R(0,2,0,2-.8*i,Y);S('Kẻ đoạn chia · '+n)},
()=>{B(-2,-1,2,2,Y,0,2);C(1+.56*i,-1,1,M);R(-5,-2,5,-2,W);S('Bóng dịch chuyển · '+n)},
()=>{F(3,j=>{x=(j-1)*3+([2,-1,-1][j])*3*t;y=j===0?2*sin(PI*t):0;B(x,y,2,1.5,col[j]);T(x,y,[35,12,24][j],.52)});S('Đổi vị trí · '+n)},
()=>{R(-4,-1,4,-1,M);R(-4,-1,0,2,Y);R(0,2,4,-1,Y);C(8*t-4,-1,.23,M);C(8*t-4,-1+6*Math.min(t,1-t),.23,Y);S('So hai lộ trình '+n)},
()=>{week((4+i)%7);S(['Thứ Sáu','Thứ Bảy','Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư'][i])},
()=>{axis(10);C(-4+i*1.6,1,.38,Y);A(-4+i*1.6,.72,-4+i*1.6,.1);S('Nhảy '+i+' lần')},
()=>{grid(3,2,j=>j<n?M:D);S('Đã tô '+n+' ô')},
()=>{F(9,j=>B((j%3-1)*1.4+(j===8?3*(1-t):0),(Math.floor(j/3)-1)*1.4,1.38,1.38,j===8?Y:I));S('Đưa ô về góc · '+n)},
()=>{week(i);F(7,j=>T(j*1.4-4.2,-1.55,8+j));S('Ngày '+(8+i))},
()=>{F(6,j=>{B(0,2.5-j,2,.94,j===i?Y:D);T(0,2.5-j,7+j*10,.55)});S('Hàng '+n)},
()=>{F(5,j=>T(j*2-4,0,47+j));B(0,2.6*t,1.6,1.2,H,.56);S('Mở ô bí mật · '+n)},
()=>{grid(10,10,j=>j<20*i?M:D);S(2*i+' chục')},
()=>{F(7,j=>{x=j*1.32-4;y=j<i?1:-1;B(x,y,.27,.84,W);C(x,y+.41,.49,H)});S('Đã hái '+i+' cây')},
()=>{tens(25,-2.5);tens(42,2.5);R(-4+i*1.5,-2,-4+i*1.5,2,H);S('Quan sát cột '+n)},
()=>{F(n,j=>{x=j*1.55-4;B(x,0,1.5,1.4,I);T(x,0,j+27,.46);C(x,-.91,.24,Y)});S(n+' toa')},
()=>{F(4,j=>C(-3+j*.82,0,.38,M));arc(3,0,1.42,0,n*PI/3,Y);T(3,0,'0');S('Khoanh nhóm rỗng · '+n)},
()=>{F(7,j=>C(j*1.28-3.84,j<i?1:-1,.48,j<i?Y:I));S(i+' và '+(7-i))},
()=>{B(0,0,6,5,D,-.62);F(n,j=>C((j%2-.5)*2,Math.floor(j/2)*1.53-1.53,.63,rust));S('Bánh thứ '+n)},
()=>{F(10,j=>B((j-4.5)*(.5+.45*(1-t)),0,.48,5,j%2?I:M));S('Khép các thanh · '+n)},
()=>{F(3,j=>T(3*j-3,0,j+299));A(-3+6*t,2,-3+6*t,.5);S('Dò từ trái sang phải · '+n)},
()=>{R(-4,0,4,0,W);F(5,j=>{R(j*2-4,-.2,j*2-4,.2,M);if(j<n)T(j*2-4,-.7,5*j)});C(-4+8*t,.6,.17,Y);S('Tia số · '+n)},
()=>{F(8,j=>B((j%2-.5)*1.6,(Math.floor(j/2)%2-.5)*(1.6+2*t),1.55,1.55,j<4?M:Y,j<4?-.82:.82,1.55));S('Tách hai tầng · '+n)},
()=>{F(3,j=>{x=(j-1)*(1.4+t*2);B(x,0,1.35,1.7,col[j]);T(x,0,[3,0,5][j],.5);if(i>2)T(x,-1.7,[300,0,5][j])});S('Tách chữ số · '+n)},
()=>{F(2,j=>{B(-4,1-j*2,.1,1.5,W);let u=(40-j)*.2*t;B(-4+u/2,1-j*2,u+.01,.7,j?I:Y)});S('So độ dài hai thanh · '+n)},
()=>{F(n,j=>{B(j*1.6-4,0,1.35,1.4,j%2?M:H);T(j*1.6-4,0,5*(j+1),.5)});S('Bội thứ '+n)},
()=>{F(n,j=>F(2,k=>B(j*1.55-4,k*1.6-.8,1.05,1.4,k?Y:M,0,.7)));S(n+' đôi')},
()=>{F(8,j=>{x=j%4*1.4-2.1;y=Math.floor(j/4)*1.4-.7;C(x*cos(t*PI/2)-y*sin(t*PI/2),x*sin(t*PI/2)+y*cos(t*PI/2),.53,I)});S('Quay '+i*18+'°')},
()=>{F(5,j=>T(j*1.7-3.4,0,['2','×','5','=','10'][j]));A(-3.4+6.8*t,2,-3.4+6.8*t,.5);S('Tìm tên thành phần · '+n)},
()=>{F(15,j=>C(j%5*.73-1.46+(Math.floor(j/5)-1)*2.8*(1-t),(Math.floor(j/5)-1)*1.6*t,.26,col[Math.floor(j/5)]));S('Xếp thành ba hàng · '+n)},
()=>{F(20,j=>C((j%5-2)*.75,(Math.floor(j/5)-1.5)*(.68+t),.28,col[Math.floor(j/5)]));S('Tách nhóm năm · '+n)},
()=>{F(2,j=>{tank(j?2.5:-2.5,0,4.3,3);F(i,k=>C((j?2.5:-2.5)+(k-2)*.72,-.85,.34,Y))});S('Đã chia '+2*i+' quả')},
()=>{grid(5,3,j=>j<i*3?Y:M);T(0,3.5,'15 : 5 = 3');S('Đánh dấu '+3*i+' ô')},
()=>{F(12,j=>T(cos(j*PI/6)*3,sin(j*PI/6)*3,j+1));x=(9+i)*PI/6;A(0,0,2.4*cos(x),2.4*sin(x));S('Tháng '+((9+i)%12+1))},
()=>{poly([[-3,-2],[3,-2],[2+t,2],[-2+2*t,1]],M);S('Đổi hình, giữ bốn cạnh · '+n)},
()=>{F(4,j=>T(j*2.6-3.9,j%2?2.2:-2.2,'ABCD'[j]));F(3,j=>R(j*2.6-3.9,j%2?1.5:-1.5,j*2.6-1.3,j%2?-1.5:1.5,j===(i<3?i:5-i)?Y:I));let h=i<3?i:5-i;let u=h*2.6-3.9,v=h%2?1.5:-1.5;if(i<3)A(u,v,u+2.6,-v,Y,.22);else A(u+2.6,-v,u,v,Y,.22);S('Đọc '+(i<3?'xuôi':'ngược')+' · '+n)},
()=>{R(-4,-1,-1,-1,Y);R(-1,-1,-1+4*sin(t*PI/2),-1+4*cos(t*PI/2),M);S('Duỗi góc · '+n)},
()=>{clock(3,i*3,0);S('Sau '+3*i+' phút')},
()=>{clock(8,i*5,-2.6);clock(20,i*5,2.6);S('8 giờ và 20 giờ cùng thêm '+5*i+' phút')},
()=>{R(-4,0,4,0,M);C(-4,0,.32,Y);C(4,0,.32,Y);C(0,3-3*t,.33,H);S('Dịch điểm đỏ · '+n)},
()=>{F(2,j=>poly([[-3+3*j,-2],[3*j,-2],[3*j,2],[-3+3*j,2]],j?Y:M));R(-3,2.45,-3+6*t,2.45,W);S('Dò đường bao · '+n)},
()=>{axis(10);R(-2.4,1,-2.4+4.8*t,1,Y,.16);S('Vạch đầu 2 · Vạch cuối '+fmt(2+6*t))},
()=>{axis(10);C(-3.2,.7,.18,Y);R(-3.2,.7,-3.2+i*.8,.7,M);C(-3.2+i*.8,.7,.17,H);S('Đã vẽ '+i+' cm')},
()=>{tank(0,0,4,5);B(0,-2.47+i*.47,3.8,.94*i+.02,I);S(i*200+' mL')},
()=>{B(-4,-1,2,3,M);B(4,-1,2,3,M);B(-3+n*.5,.8,n,.45,Y);S('Cầu dài '+n+' m')},
()=>{F(4,j=>{T(j*2-3,1,'3900'[j]);T(j*2-3,-1,'4010'[j])});A(-3+6*t,2.8,-3+6*t,1.55);S('Dò từ hàng cao · '+n)},
()=>{B(0,-1,7,.33,I);x=PI*t;R(0,-.8,3*cos(x),-.8+3*sin(x),Y,.13);T(1.6*cos(x),.2+3*sin(x),i<3?35:36);S('Lật tờ · '+n)},
()=>{F(4,j=>{x=(j-1.5)*(1.5+1.15*t);T(x,1,'4213'[j]);T(x,-1,[4000,200,10,3][j]);R(x,.6,x,-.6,col[j])});S('Tách theo hàng · '+n)},
()=>{digits(9995+i);S('Thêm '+i+' đơn vị')},
()=>{R(-1,1,0,-1,Y);R(0,-1,1,1,Y);R(2-4*t,-1,2-4*t,1,I);S(i===0?'VI':i===5?'IV':'Đưa I sang trái · '+n)},
()=>{clock(7+i,0,0,true);S(['VII','VIII','IX','X','XI','XII'][i])},
()=>{F(12,j=>B((j%4-1.5)*.45+((j%3)-1)*3*t,Math.floor(j/4)*.75-1,.36,.63,col[j%3]));S('Một thanh là một chục · '+n)},
()=>{B(0,1,8,.54,I);F(4,j=>B(j*2-3,-1+(j%2)*t,1.94,.52,Y));S('Đưa đoạn chuẩn tới gần · '+n)},
()=>{F(4,j=>F(5,k=>C((k-2)*1.05,(j-1.5)*(.68+.65*t),.29,k<2?M:Y)));S('Bốn nhóm (2 + 3) · '+n)},
()=>{F(4,j=>{x=j*2.6-3.9;y=(2+j)*.72*t;tank(x,0,2,4);B(x,-1.96+y/2,1.86,y+.02,I);T(x,2.7,(100+50*j)*t)});S('Mức rót '+i*20+'%')},
()=>{F(10,j=>B((j%5-2)*1.16+(j<i?.51:0),Math.floor(j/5)*1.1-1+(j<i?3:0),1,1,j<i?Y:I));S('Đã lấy '+i*100+' g')},
()=>{F(3,j=>F((3-j)**2,k=>C((k%(3-j)-1+j*.5)*1.45,-2+j*(1.03+1.17*t),.72,col[j],(Math.floor(k/(3-j))-1+j*.5)*1.45)));S('Tách lớp '+n)},
()=>{F(11,j=>R((j-5)*(.31+.49*t),0,(j-5)*(.31+.49*t),j%5?1:1.8,W));T(0,-1,'1 cm');S('Phóng to thước · '+n)},
()=>{F(2,j=>{x=j?2:-2;y=25+j*(2+i);B(x,-2+y*.073,.65,y*.146,j?H:I);T(x,3,y+' °C')});S('Đo lần '+n)},
()=>{tank(0,0,4,5);B(0,-1.5,3.75,1.8,Y);B(0,-.56+1.3*t,3.75,2.6*t+.01,I);S('Thêm '+60*i+' mL')},
()=>{F(2,j=>R(-5,j*2-2,5,j*2,W));x=8*t-4;R(x,.2*x-1,x-.385,.2*x+.923,Y);S('Trượt đoạn vuông góc · '+n)},
()=>{x=.35+t*.435;y=4*cos(x);z=4*sin(x);poly([[-y,0],[0,z],[y,0],[0,-z]],M);dash(-y,0,y,0);dash(0,z,0,-z);S('Cạnh luôn bằng 4 · '+n)},
()=>{F(14,j=>B(j<10?(j%5-2)*.68-2:2+(j-11.5)*.67,j<10?(Math.floor(j/5)-.5)*(.7+t):0,.59,.6,j<10?I:Y));if(i===5)T(-2,2,'1 chục');S('Gom 10 ô xanh · '+n)},
()=>{T(-3,0,38);T(0,2*t,27);T(3-4*t,0,62);R(-3,-.7,3-4*t,-.7,Y);S(i===5?'38 + 62 = 100 · Còn cộng 27':'Đưa 62 về cạnh 38 · '+n)},
()=>{axis(10,300,10);A(1.6+2.4*t,2,1.6+2.4*t,.4);S('Từ 370 về mốc gần hơn · '+n)},
()=>{F(3,j=>{T(j*3-3,1,5);B(j*3-3,-1,.56+(.1+t)*(2-j),.6,col[j]);T(j*3-3,-2,[500,50,5][j])});S('So các hàng · '+n)},
()=>{grid(6,4,j=>j%6===i?rust:M);S('Lối đi ở cột '+n)},
()=>{x=n*PI/6;R(0,-1,4,-1,W);R(0,-1,4*cos(x),-1+4*sin(x),Y);arc(0,-1,2,0,x,M);S(30*n+'°')},
()=>{clock(0,i*.5,0);A(0,0,0,i%2?-1.6:1.6,H,.5);S(30*i+' giây')},
()=>{F(12,j=>B((j%4-1.5)*(1-t)+(j%6-2.5)*t,(Math.floor(j/4)-1)*(1-t)+(Math.floor(j/6)-.5)*t,.92,.92,col[j%4],sin(PI*t)*(j%3),.3));S('Ghép từ 3 × 4 sang 2 × 6 · '+n)},
()=>{grid(10,10,j=>j%10<2*i?I:M);T(0,3.7,'1 dm × 1 dm');S('Đã kiểm '+i*20+' cm²')},
()=>{F(2,j=>{y=(2-.1*j)*n*.4;B(j*4-2,-2.6+y/2,2,y,j?Y:I);T(j*4-2,3,j?'1900 g':'2 kg')});S('Cùng tỉ lệ cột · '+n)},
()=>{F(10,j=>B((j%5-2)*1.33,(Math.floor(j/5)-.5)*(1.22+t*2),1.19,1.19,Y,0,1.2));S('Tách các kiện 1 tạ · '+n)},
()=>{P([[-3,-2],[0,-2],[0,2],[-3,2]],I);quad([[0,-2,0],[3*cos(PI*t),-2,3*sin(PI*t)],[3*cos(PI*t),2,3*sin(PI*t)],[0,2,0]].map(([a,b,c])=>[a,b,c+.03]),Y);S('Gấp '+180*t+'°')},
()=>{B(0,-1,6,3,M,0,1.8);y=2-1.5*t;P([[-3,y],[3,y],[0,y+2]],H);B(0,-1.6,1.25,1.85,rust,1);S('Hạ mái · '+n)},
()=>{sectors(2*n,2.9);S(2*n+' phần bằng nhau')},
()=>{x=-3.14+6.28*t;arc(x,0,1,0,2*PI,M);R(x,0,x-sin(2*PI*t),-cos(2*PI*t),Y);R(-3.14,-1,x,-1,H);S(fmt(31.4*t)+' cm')},
()=>{arc(0,0,3,0,n*PI/3,I);R(0,0,3*cos(n*PI/3),3*sin(n*PI/3),Y);C(0,0,.14,H);S('Đã vẽ '+60*n+'°')},
()=>{grid(10,1,j=>j<n?Y:D);S(n+' phần mười')},
()=>{P([[-5,-1.5],[1,-1.5],[-1,1.5],[-5,1.5]],I);x=1-t;P([[1+x,-1.5],[5+x,-1.5],[5+x,1.5],[-1+x,1.5]],Y);S('Ghép hai nửa · '+n)},
()=>{poly([[-4,-2],[4,-2],[1+2*t,2],[-2+2*t,2]],M);dash(0,-2,0,2);S('Dịch đáy trên · '+n)},
()=>{P([[-4,-1.5],[4,-1.5],[-3,1.5]],M);x=1-t;P([[4+x,-1.5],[5+x,1.5],[-3+x,1.5]],Y);S('Ghép theo đường chéo · '+n)},
()=>{x=-4+6*t;poly([[-2,-1],[4,-1],[x,2]],I);dash(-4,-1,-2,-1);R(x,-1,x,2,Y);S('Chân cao tại x = '+fmt(x))},
()=>{R(0,-3,0,3,W);x=n*.68;C(-x,1,.28,M);C(x,1,.28,Y);dash(-x,1,x,1);S('Cách trục '+fmt(x))},
()=>{x=n*.52;R(-x,-x*.65,x,x*.65,W);C(0,0,.18,H);C(x,x*.65,.29,M);C(-x,-x*.65,.29,Y);S('Hai đầu rời tâm · '+n)},
()=>{fan(0,0,3,0,3,D);fan(0,0,3,t*PI,3,Y);S(i*36+'°')},
()=>{fan(0,0,3,0,2,D);fan(0,0,3,t*PI,2,M);S(i*36+'°')},
()=>{polygon(n+2,2.8);C(0,0,.15,H);S(n+2+' cạnh')},
()=>{pie(n/8);S(fmt(n*12.5)+'%')},
()=>{x=[1,2,4,7,9,10][i];plant(3,-2,x*.49,.15);plot([1,2,4,7,9,10],0,10);S('Ngày '+n+' · '+x+' cm')},
()=>{F(2,j=>{y=(95+5*j-i*18)/(100-i*18)*5;B(j*3-1.5,-2.5+y/2,1.9,y,j?I:Y);T(j*3-1.5,3,95+5*j)});S('Gốc hiển thị '+i*18)},
()=>{F(n,j=>{x=j*1.7-4.25;F(2,k=>{y=1+(j*3+k*2)%5;B(x+k*.62,-2.6+y/2,.57,y,k?I:Y);T(x+k*.62,y-2.22,y)})});S(n+' tháng')},
()=>{x=3*t-1.5;poly([[-3,-2],[3,-2],[3+x,2],[-3+x,2]],M);R(0,-2,0,2,Y);S('Đáy 6 · Cao 4 · Dịch '+fmt(x))}];observation="";scenes[g]();return out}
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
function set(id,v){$(id).textContent=v}
function refresh(){
 if(preview)return;
 let j=+$('layer').value;set('level',j+'/6');set('status',observation);$('numbers').hidden=!$('reveal').checked;
 ctx.fillStyle='#96f6e2';ctx.font='bold 29px system-ui';ctx.fillText(observation,480,50,910);
 Array.from($('picks').children).forEach((b,k)=>b.className=k===j-1?'active':'');
}
function record(){return 'Bước '+$('layer').value+' • '+observation}
function capture(k){pair[k]=record();showPair()}
function showPair(){set('pair',pair.map((v,j)=>'AB'[j]+'  '+(v||'…')).join('\n'))}
$('capA').onclick=()=>capture(0);$('capB').onclick=()=>capture(1);$('clear').onclick=()=>{pair.fill(null);showPair()}
$('mark').onclick=()=>{logs.add(record());set('log',[...logs].join(' / '))}
let target;
function choose(j){if(!Number.isInteger(j)||!lessons[j])return;
 silence();pos=j;L=lessons[j];$('sel').value=j;if(location.hash!=='#'+L.id)location.hash=L.id;
 set('grade','Lớp '+L.grade+' • '+L.subject+' • '+L.code);set('name',L.title);set('goal','Bài đối chiếu • '+L.ref);set('question',L.question);set('why',L.why);set('line',L.english);set('tip','Chạy mẫu hoặc chọn từng bước. Lưu A và B để so sánh. Kéo hình để đổi góc nhìn.');
 $('layer').max=6;$('answer').open=$('reveal').checked=false;$('clear').click();logs.clear();for(let k of ['log','reply','response','memo','area']){$(k).value='';set(k,'')}
 $('guess').replaceChildren(new Option('Chọn dự đoán',''));for(let s of (L.id%2?[L.yes,L.no]:[L.no,L.yes]))$('guess').add(new Option(s,s));
 try{for(let k of ['memo','guess'])$(k).value=localStorage.getItem('xr31-'+L.id+k)||''}catch{}
 $('check').onclick=()=>set('response',!$('guess').value?'Em hãy chọn một đáp án.':($('guess').value===L.yes?'Đúng rồi. ':'Em thử xem lại. ')+L.why)
 $('picks').replaceChildren();for(let k=1;k<=6;k++){let b=document.createElement('button');b.textContent='Bước '+k;b.onclick=()=>{$('layer').value=k;adjust()};$('picks').append(b)}
 set('challenge','Tìm bước có hình giống mẫu dưới đây. Chọn bước trên mô hình rồi đối chiếu.');target=2+L.id%5;preview=true;yaw=pitch=0;$('zoom').value=100;$('layer').value=target;draw();let c=document.createElement('canvas');c.width=480;c.height=345;c.getContext('2d').drawImage(cv,0,0,480,345);$('sample').src=c.toDataURL('image/webp');preview=false;reset();
 $('verify').onclick=()=>{stop();$('area').value=record();set('reply',+$('layer').value===target||cvMatches(c)?'Đúng hình mẫu. '+record():'Chưa khớp ở bước '+$('layer').value+'. Hãy nhìn chính diện rồi thử lại.')}
}
function cvMatches(c){let a=yaw,b=pitch,z=$('zoom').value;yaw=pitch=0;$('zoom').value=100;preview=true;draw();let d=c.cloneNode();d.getContext('2d').drawImage(cv,0,0,480,345);let ok=d.toDataURL()===c.toDataURL();preview=false;yaw=a;pitch=b;$('zoom').value=z;draw();return ok}
