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
function digits(k){let a=String(k);F(a.length,j=>{let x=(j-(a.length-1)/2)*1.2;B(x,0,1.1,1.65,col[j%6]);let seg=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'][+a[j]];for(let l of seg){let [u,v,w,h]=[[0,.57,.64,.09],[.3,.29,.09,.55],[.3,-.29,.09,.55],[0,-.57,.64,.09],[-.3,-.29,.09,.55],[-.3,.29,.09,.55],[0,0,.64,.09]]['abcdefg'.indexOf(l)];B(x+u,v,w,h,'122e43',.2,.11)}})}
function wedge(a,b,r,c){let p=v=>[r*sin(v),r*cos(v)];F(16,j=>P([[0,0],p(a+(b-a)*j/16),p(a+(b-a)*(j+1)/16)],c))}
function sectors(k,r){F(k,j=>wedge(2*PI*j/k,2*PI*(j+1)/k,r,j%2?M:Y))}
function pie(f){wedge(0,f*2*PI,2.7,M);wedge(f*2*PI,2*PI,2.7,D)}
function polygon(k,r){poly(F(k,j=>[r*sin(j*2*PI/k),r*cos(j*2*PI/k)]),M)}

function net(){F(9,j=>R(j-4,-3,j-4,3,D,.017,-.1));F(7,j=>R(-4,j-3,4,j-3,D,.017,-.1))}
function path(p){F(n,j=>R(...p[j],...p[j+1],col[j],.09))}
function bars(v,k=1){F(v.length,j=>{let x=(j-(v.length-1)/2)*1.48,h=v[j]*k;B(x,-2.5+h/2,1.18,h+.001,col[j]);T(x,-2.1+h,v[j])})}
function river(a=0){B(0,-2.65,11,1.45,I);F(32,j=>R(j/3-5.4,-1.9+.14*sin(j+a),(j+1)/3-5.4,-1.9+.14*sin(j+1+a),M))}
function sun(x,y){C(x,y,.55,Y);F(8,j=>R(x+.7*sin(j*PI/4),y+.7*cos(j*PI/4),x+sin(j*PI/4),y+cos(j*PI/4),Y))}
function cloud(x,y){F(4,j=>C(x+j*.56-.85,y+.25*sin(j),.6,W))}
function tree(x,y,h){B(x,y+.32*h,.24,.65*h,rust);C(x,y+.7*h,h*.29,'5db878')}
function flower(x,y,r){F(6,j=>C(x+r*cos(j*PI/3),y+r*sin(j*PI/3),.54*r,H));C(x,y,.65*r,Y,.4)}
function stage(s){let a=s.split('/');T(0,-3.8,a[i]);S(a[i])}

const scenes=[()=>{wedge(0,n*PI/3,3,M);arc(0,0,3,0,2*PI);R(0,0,3,0);S(n+'/6 đĩa bán kính 3 cm')},
()=>{x=(2*t-1)*PI;R(-5,-1,5,-1,W);arc(x,0,1,0,2*PI,M);R(x,0,x-sin(2*PI*t),-cos(2*PI*t));S(fmt(2*PI*t)+' dm')},
()=>{x=n*PI/3;arc(0,0,2.6,0,x,M);R(0,0,2.6*cos(x),2.6*sin(x));C(0,0,.15,H);S('Bán kính 2,6 cm')},
()=>{poly([[-3,-3],[3,-3],[3,3],[-3,3]],Y);arc(0,0,n/2,0,2*PI,M);S('Đường kính '+n+' m')},
()=>{P([[-4,-2],[4,-2],[2,2],[-2,2]],D);R(0,-2,0,-2+4*t);T(0,2.5,'4 m');T(0,-2.6,'8 m');S('Đo cao '+fmt(4*t)+' m')},
()=>{net();path([[-4,-2],[0,-2],[4,-2],[2,2],[0,2],[-2,2],[-4,-2]]);S('Nối đoạn '+n)},
()=>{x=2*(1-t);P([[-2-x,-2],[2-x,-2],[-2-x,2]],M);P([[2+x,2],[2+x,-2],[-2+x,2]],Y);S('Khe ngang '+fmt(2*x))},
()=>{x=i-2.5;P([[-3,-2],[3,-2],[x,2]],D);R(x,-2,x,2,Y,.06,.2);dash(-4,2,4,2);S('Đáy 6 · cao 4 · diện tích 12')},
()=>{x=-1+i;poly([[-3,-2],[2,-2],[x,2]],I);dash(2,-2,5,-2);R(x,2,x,-2,Y);S(x>2?'Ngoài đoạn đáy':x===2?'Trùng đỉnh':'Trong đoạn đáy')},
()=>{x=t*PI/2;R(-2.5,-1,2.5,-1,I);R(-2.5,-1,-2.5+2*sin(x),-1+2*cos(x),Y);R(2.5,-1,2.5-3*sin(x),-1+3*cos(x),M);S(i===5?'Ba điểm thẳng hàng':'Hai đầu còn cách nhau')},
()=>{B(-2,0,4,5,M,0,.05);quad([[0,-2.5,.04],[4*cos(t*PI),-2.5,4*sin(t*PI)+.04],[4*cos(t*PI),2.5,4*sin(t*PI)+.04],[0,2.5,.04]],Y);S('Góc gập '+i*36+'°')},
()=>{poly([[-2,-2],[2,-2],[2,2],[-2,2]],M);x=i*PI/8;R(-3*cos(x),-3*sin(x),3*cos(x),3*sin(x),Y);S(i%2?'Không trùng khi gập':'Trùng khi gập')},
()=>{R(0,-3,0,3,W);F(2,j=>{x=j?1:-1;C(x*1.6,1,1.48,I);C(x,-1.25,.94,M);C(x*(1+t),1,.31,Y,1.55)});S('Khoảng cách tới trục '+fmt(1+t))},
()=>{net();R(3,2,-3*t,-2*t,Y);C(3,2,.18,I);C(-3*t,-2*t,.18,H);S('Điểm mới ('+fmt(-3*t)+'; '+fmt(-2*t)+')')},
()=>{poly([[-4,-2],[4,-2],[4,2],[-4,2]],I);F(2,j=>R(-4,j?2:-2,-4+8*t,(j?2:-2)*(1-2*t),Y));if(i>=3)C(0,0,.18,H);S('Vẽ '+20*i+'% đường chéo')},
()=>{polygon(3,3);poly(F(3,j=>[3*sin(j*2*PI/3+PI*t),3*cos(j*2*PI/3+PI*t)]),H);S(i*36+'°')},
()=>{x=2*t;poly([[-3-x,-2],[3-x,-2],[3+x,2],[-3+x,2]],M);R(-3-x,-2,3+x,2,Y);R(3-x,-2,-3+x,2,H);C(0,0,.14,W);S('Dịch mỗi đáy '+fmt(x))},
()=>{R(-4,-2,2,-2,Y);R(-2,2,4,2,Y);F(2,j=>R(j*6-4,-2,j*6-4+2*t,-2+4*t,M));S('Hoàn thành '+i*20+'% hai cạnh bên')},
()=>{poly([[-4,-2],[4,-2],[4,2],[-4,2]],D);x=4*t;poly([[-4,0],[0,2],[x,0],[0,-2]],M);S('Điểm bên phải cách tâm '+fmt(x))},
()=>{F(n,j=>{x=1.65*j-4.125;if(j%3===0)arc(x,0,.65,0,PI*2,I);else if(j%3===1)B(x,0,1.25,1.25,Y);else P([[x-.7,-.6],[x+.7,-.6],[x,.7]],M)});S(n+' hình')},
()=>{R(-4,-2,2,-2,W);R(-4,-2,-2,2,W);R(-2,2,-2+6*t,2,Y);R(2,-2,2+2*t,-2+4*t,I);if(i===5)T(4,2.5,'C');S('Dựng đỉnh C · '+n)},
()=>{R(-3,2,3,2,M);R(-3,-2,3,-2,M);arc(3,0,2,-PI/2,-PI/2+PI*t,Y);arc(-3,0,2,PI/2,PI/2+PI*t,Y);S('Mỗi cung '+i*36+'°')},
()=>{F(n,j=>B(j*1.7-4.25,0,.46,4.2,rust,-.3));F(2,j=>B(0,j*2.8-1.4,10,.2,I));S(n+' thanh tà vẹt')},
()=>{wedge(0,PI*2,2.7,rust);R(-2.7,0,2.7,0,W,.05,.2);x=t*PI/2;R(-2.7*cos(x),-2.7*sin(x),2.7*cos(x),2.7*sin(x),Y,.06,.2);S('Góc '+i*18+'°')},
()=>{poly([[0,3],[2,1],[0,-3],[-2,1]],M);R(0,-3,0,3,W);R(-2,1,2,1+t*2-2,Y);S(i===5?'Đã thẳng ngang':'Chỉnh thanh ngang · '+n)},
()=>{path([[-4,-2],[0,-2],[4,-2],[4,2],[0,2],[-4,2],[-4,-2]]);S('Nẹp đã đặt '+n*4+' dm')},
()=>{arc(0,0,2.7,0,PI*2);F(10,j=>{x=(j+i)*PI/5;R(0,0,2.7*sin(x),2.7*cos(x),D);B(2.7*sin(x),2.7*cos(x),.6,.44,j?I:H)});S('Ghế đỏ đi '+i+'/10 vòng')},
()=>{R(-4,2,1,2,I,.28);R(1,2,1,-2,I,.28);x=9*t;C(Math.min(1,x-4),2-Math.max(0,x-5),.24,Y,.45);S('Nước đi '+fmt(x)+' m')},
()=>{fan(0,0,2.9,t*PI/2,4);S('Quay '+18*i+'°')},
()=>{poly([[-2,-2],[3,-2],[-2,2]],D);R(-2,-2,4,-2,Y);x=PI*n/12;R(-2,-2,-2+5*cos(x),-2+5*sin(x),M);S(15*n+'°')},
()=>{net();F(n,j=>C(-3+Math.min(j+1,3),-2+Math.max(0,j-2),.24,M));S(n+' bước')},
()=>{R(-3,t,3,-t);T(-3,t+.5,4205);T(3,.5-t,4250);S(i===5?'4205 < 4250':'Đọc hai vế')},
()=>{digits([1428,1482,1842,8142,8412,8421][i]);S('Đổi chỗ · '+n)},
()=>{axis(5,970,10);A(-4+1.6*i,2,-4+1.6*i,.2);S(970+i*10)},
()=>{F(3,j=>B(j*2.4-2.4,1,2,2,I));F(n,j=>B(j-2.5,-1.7,.42,2,Y));S('3 trăm và '+n+' chục')},
()=>{digits(2997+i);S('Cách 3000 là '+Math.abs(i-3))},
()=>{R(-1,-2,1,2,M);R(1,-2,-1,2,M);R(3-6*t,-2,3-6*t,2,Y);S(i===5?'IX':i?'Di chuyển que I':'XI')},
()=>{F(3,j=>{stack(j*3-3,n,col[j]);T(j*3-3,1,7*n)});S('Còn '+(126-21*n)+' viên')},
()=>{B(0,1,9,.45,I);F(n,j=>B(j*1.5-3.75,-1,1.42,.45,Y));S(n+' đoạn 3 cm')},
()=>{F(2,j=>C(-4,j,.28,H));F(3*n,j=>C(-2+j%6,Math.floor(j/6),.26,M));S('2 + 3 × '+n)},
()=>{grid(6,5,j=>j%6<n?(j<12?Y:M):D);S(n+' nhóm có 5 ô')},
()=>{tank(0,0,6,3);F(5-i,j=>C(j-2,0,.46,Y));T(0,-2,350-60*i+' g');S('Đã lấy '+i+' bánh bằng nhau')},
()=>{plot([18,20,23,26,24,21],16,28);B(3,-2+( [18,20,23,26,24,21][i]-16)/5,.55,2*([18,20,23,26,24,21][i]-16)/5,H);S('Lần đo '+n)},
()=>{F(n,j=>{B(-2,j-2.5,4,.76,I);B(.45,j-2.5,.8,.76,Y);B(1,j-2.5,.12,.76,H)});S(100*n+' + '+20*n+' + '+3*n)},
()=>{axis(6,0,2);F(5,j=>C(-4+i*4/3+j*.27,.52+.2*sin(j),.17,M));S('Đoạn thứ '+n)},
()=>{F(n,j=>box(0,j*.53-1.5,0,6,.49,4,col[j]));S(2*n+' mm · kéo để xoay')},
()=>{tank(0,0,4,6);B(0,-2.9+.45*n,3.8,.9*n,I);F(6,j=>T(2.7,-2+.9*j,150*(j+1)));S(n+' ca')},
()=>{R(-5,-1,5,-1,W,.2);F(n,j=>{B(j*1.6-4,0,1.45,1.45,I);T(j*1.6-4,0,25)});S(n+' hộp')},
()=>{axis(5,0,50);cart(i*1.6-4,1);S('Đã đi '+50*i+' km')},
()=>{B(0,0,10,.9,D);F(n,j=>B(j*1.2-4.4,0,1.15,.9,Y,.3));S('Đã chi '+12*n+' nghìn')},
()=>{F(8,j=>B(j*1.2-4.2,1,.96,1,I));F(n,j=>B(j*1.2-4.2,-.45,.88,1.4,M));S('Đã ghép '+n+' bộ')},
()=>{F(8,j=>B(j*1.2-4.2,0,1,2,j<3?I:j<i+3?M:D));S('Tháng '+i+' · '+(3+i)+' triệu')},
()=>{x=[30,26,22,23,25,27][i];grid(6,5,j=>j<x?M:D);S(x+' khách')},
()=>{F(6,j=>{B(j*1.5-3.75,0,1.33,1.6,j===i?Y:D);T(j*1.5-3.75,0,'305042'[j])});S('Giá trị '+[300000,0,5000,0,40,2][i])},
()=>{x=(6-n)*.3;R(-4,-x,4,x,W);C(-3,1-x,.8,Y);T(-3,2.2-x,'Mèo');F(Math.floor(n/2),j=>{B(2+j,x+.5,.86,.82,I);T(2+j,x+.5,'2')});if(n%2)B(2+Math.floor(n/2),x+.25,.8,.4,M);S(n+' kg quả cân')},
()=>{grid(6,4,j=>j%6<n?(j+Math.floor(j/6))%2?I:M:D);S(4*n+' m²')},
()=>{grid(10,10,j=>j<60?I:j<60+5*i?Y:D);S(fmt(.6+.05*i))},
()=>{F(6,j=>{B(j*1.5-3.75,-1,1.31,1,j===i?Y:D);T(j*1.5-3.75,-1,'7×8+4='[j])});T(0,1,['7','7×','7×8','56 +','56 + 4','60'][i]);S('Phím '+n)},
()=>{digits([4,45,451,4518,451,4519][i]);S(['4','5','1','8','⌫','9'][i])},
()=>{grid(6,5,j=>j<n?Y:D);S('Diện tích cửa '+n+' m² trên 30 m²')},
()=>{F(18,j=>C((j%3-1)*3*t+(j%6-2.5)*(1-t),Math.floor(j/3)-2.5,.32,col[j%3]));S('Gom theo màu · '+n)},
()=>{grid(5,6,j=>j<5*n?j%5<2?I:Y:D);S(2*n+' xanh · '+3*n+' vàng')},
()=>{bars([2,1,2*n,n],.4);S('(2 + '+2*n+') : (1 + '+n+')')},
()=>{x=[2,3,4,5,3,4];F(n,j=>F(x[j],k=>C(j*1.5-3.75,k-2,.29,col[j])));S('Đã kiểm '+n+' hộ giả định')},
()=>{grid(10,6,j=>j>=10*n?D:j<15?Y:j<50?M:I);S('Mẫu giả định · vàng là nhóm nhỏ tuổi · '+n)},
()=>{wedge(0,PI/2,3,Y);arc(0,0,3,0,2*PI);x=t*PI/2;R(0,0,3*sin(x),3*cos(x),H,.08,.15);S(18*i+'°')},
()=>{F(2,k=>F(20*(k+1),j=>B((j%5-2)*.63+5*k-2.5,Math.floor(j/5)*.67-2.35,.55,.56,j<2*i?Y:D)));S(2*i+' ô vàng mỗi bên')},
()=>{F(n,j=>wedge(j*PI/3,(j+1)*PI/3,3,j<3?Y:j<5?M:I));S('Ghép '+n+'/6 vòng')},
()=>{grid(6,6,j=>j%6===i?Y:j<6?I:M);S('Chọn một bạn mỗi hàng · cột '+n)},
()=>{F(n,j=>{x=j*1.6-4;person(x,-2,1+j%3*.26);T(x,2,[7,18,3,9,30,1][j])});S('Số áo cầu thủ '+n)},
()=>{plot([1,2,3,8,9,10],0,10);S('Mốc '+n)},
()=>{plot([0,2,4,4,4,6],0,6);cart(3,-2+[0,2,4,4,4,6][i]*.6);S(i+' phút · '+[0,2,4,4,4,6][i]+' m')},
()=>{net();x=-3+4*t;y=-2+3*t;R(-3,-2,4,-2,W);R(-3,-2,-3,3,W);dash(x,-2,x,y,Y);dash(-3,y,x,y,Y);C(x,y,.18,H);S('('+fmt(4*t)+'; '+fmt(3*t)+')')},
()=>{bars([4,4,4,4,4,4+2*i],.34);y=-2.5+(4+i/3)*.34;R(-5,y,5,y,W,.04,.3);S('Trung bình '+fmt(4+i/3))},
()=>{bars([9,9+n],.3);dash(-3,.2,3,.2,W);S('Hiệu '+n)},
()=>{x=i*18;F(2,j=>{y=(98+2*j-x)*5/(100-x);B(j*4-2,y/2-2.5,2,y,j?Y:I);T(j*4-2,3,98+2*j)});S('Mốc dưới '+x)},
()=>{x=[1,3,2,4,3,5];F(6,j=>B(j*1.5-3.75,x[j]/2-2.5,1.1,x[j],D));F(i,j=>R(j*1.5-3.75,x[j]-2.5,j*1.5-2.25,x[j+1]-2.5,Y,.07,.24));S(i+' đoạn nối')},
()=>{F(n,j=>{B(j*1.6-4,0,1.25,1.8,M);B(j*1.6-4.42,0,.08,1.8,W,.2)});T(0,2,'1 hình = 5 quyển');S(n+' hình')},
()=>{x=[143,157,150,161,148,159];F(n,j=>{y=Math.floor((x[j]-140)/10);B(3*y-3,j-2.5,2.55,.8,col[y]);T(3*y-3,j-2.5,x[j])});S('Từ trái qua · 140, 150, 160 cm')},
()=>{F(n,j=>{B(1.5*j-3.75,0,1.23,2,j===3||j===0?Y:I);T(1.5*j-3.75,0,'ABCADE'[j])});S('Đã nhận '+n+' phiếu')},
()=>{F(2,j=>{x=j*4-2;y=40+(j?1:-1)*(20-4*i);tank(x,0,4,5);B(x,-.5,3.8,3.8,col[j?i:5-i]);T(x,0,y+' °C')});S('Hai lượng nước bằng nhau · '+n)},
()=>{F(2,j=>{y=j*2-1;F(12,k=>B(k*.7-3.85,y,.67,.55,k<(j?2*i:i*.5)?H:j?I:rust));T(0,y+.7,j?'Nhôm':'Gỗ')});S('Gia nhiệt từ trái · '+n)},
()=>{F(3,j=>{x=j*3-3;y=j===1?2-2*t:0;F(2,k=>B(x,y+(k?1:-1)*1.42,.23,2.4,D))});R(-5,0,i===5?5:0,0,Y);C(5,0,.26,i===5?Y:D);S('Độ lệch '+fmt(2-2*t))},
()=>{sun(4,2);plant(-2,-2.6,4.6,4*t);B(-2,-2.9,2,.5,rust);S('Hướng sáng · ngày '+n)},
()=>{R(-3,-3,-3,2,W);x=1.2+i*.7;P([[-3,2.6],[-3,1.4],[-3+x,.2+t*1.5],[-3+x,.65+t*1.5]],H);F(n,j=>A(-4+j,-2,-3+j,-2,I));S('Gió mạnh dần · '+n)},
()=>{F(60,j=>{x=j%20*.49-4.65;C(x+.21*sin(x*2-i),Math.floor(j/20)-1,.115,I)});B(-5.3+.16*sin(i),0,.23,3,Y);S('Màng loa và không khí · '+n)},
()=>{plant(-4,-2,3);F(4,j=>C(j*.35-.6,0,.24,M));C(4,0,.65,I);P([[4.5,0],[5,.2],[4.5,.3]],Y);F(3,j=>T(j*4-4,-2.6,['Cây','Sâu','Chim'][j]));A(-3,0,-1,0);A(1,0,3,0);C(-4+8*t,.75,.16,Y);S('Theo dấu năng lượng · '+n)},
()=>{B(-2.5,-2,5,2,I);B(2.5,-2,5,2,rust);x=i<3?1:-1;A(-3*x,0,3*x,0);A(3*x,0,3*x,2,H);A(3*x,2,-3*x,2,M);if(i<3)sun(i-3,3.4);else C(i-5,3.4,.52,W);S(i<3?'Ngày · biển bên trái':'Đêm · đất nguội nhanh')},
()=>{B(0,-.7,4,2,rust);plant(0,.3,2.7);F(5-i,j=>C(j*.6-1.2,-.8,.17,I,.3));F(i,j=>C(j*.45-1,-2.6,.17,I));S('Nước thoát · '+i+' giọt')},
()=>{person(-4+8*t,-1.4);R(-5,-1.5,5,-1.5,W);F(6-i,j=>B(j-2.5,2,.9,.51,Y));S('Mức dự trữ minh họa · '+(6-i))},
()=>{river(i);if(i<2)F(6,j=>C(j*.22,-1.75,.09,W));else if(i<4)F(7,j=>C(j*.18,-2.4+.26*sin(j+i),.12,Y));else if(i===4)C(0,-2.35,.38,rust);else{B(0,1,.2,1,D);F(2,j=>C(j-.5,1,.4,I))}S(['Trứng','Sắp nở','Bọ gậy','Ấu trùng lớn','Nhộng','Muỗi trưởng thành'][i])},
()=>{arc(0,0,2,PI*t,PI*2,W);C(0,-.3,.45+t,Y);C(.34,.28+t,.25+.48*t,Y);C(.52,.4+t,.09,D,.82);S(['Trứng','Phôi nhỏ','Phôi lớn','Hình thành gà con','Nứt vỏ','Nở'][i])},
()=>{if(!i)C(0,0,.3,W);else if(i<3)F(4*i,j=>C(j*.46-1.5,.21*sin(j),.33,M));else if(i===3)B(0,0,1,3,rust);else{F(4,j=>C((j%2?1:-1)*(i-3)*.72,Math.floor(j/2)*2-1,i===4?.6:1.1,col[j]));B(0,0,.35,3,W)}S(['Trứng','Sâu nhỏ','Sâu lớn','Nhộng','Xòe cánh','Bướm'][i])},
()=>{B(0,-1.7,10,2,rust,-.4);plant(-3,-.6,3);x=-3+Math.min(i,3)*2;R(-3,-.5,x,-.5,M);if(i>2){R(3,-.5,3,-.8-(i-3)*.7,W);plant(3,-.5,(i-2)*.83)}S('Thân bò · '+n)},
()=>{F(9,j=>C(j*.45-1.8,-1,.81-.025*(4-j)**2,'b45c85'));plant(.8,-.55,.15+3*t,.56*t);S('Chồi dài dần · '+n)},
()=>{R(0,3,0,1,M);flower(0,0,1.4*(1-t)+.08);C(0,0,.35+1.55*t,i<4?M:H,.8);S(['Hoa','Cánh héo','Đậu quả','Quả xanh','Đổi màu','Quả chín'][i])},
()=>{F(3,j=>{x=j*3.5-3.5;if(j!==1)F(2,k=>{R(x+k*1.6-.8,-1,x+k*1.6-.8,1,W);C(x+k*1.6-.8,1,.26,Y)});if(j)R(x,-1,x,1.5,M,.15);T(x,-2,['Nhị','Nhụy','Cả hai'][j])});A(Math.floor(i/2)*3.5-3.5,3,Math.floor(i/2)*3.5-3.5,2-i%2*.3);S('So sánh '+n)},
()=>{R(-3,-2,-3,1,W);B(-3,1,1,.58,Y);R(3,-2,3,1,M,.18);B(3,1,1,.43,M);C(-3+6*t,1.45+1.5*sin(t*PI),.17,Y);T(-3,-2.5,'Bao phấn');T(3,-2.5,'Đầu nhụy');S('Chuyển phấn · '+n)},
()=>{B(0,0,10,.6,M);B(0,-3,10,.6,I);F(n,j=>A(j*1.5-4,3,j*1.5-4,j===4?-2.65:.36,'c495ff'));S('Sơ đồ tia UV · không theo tỉ lệ '+n)},
()=>{B(-3,0,3,1.6,D);R(-1.5,.8,0,2,W);R(-1.5,-.8,0,-2,W);C(-.8,0,.43,Y);F(n,j=>R(0,j*.6-1.5,5,j*.6-1.5,Y));S('Chùm sáng · '+n)},
()=>{B(0,0,7,.58,W);B(-3.5,0,.26,1.7,I);F(i*5,j=>C(3*sin(j*13),.2*cos(j),.14,rust,.44));S('Vết gỉ sau mốc '+n)},
()=>{tank(0,0,8,5);B(0,2.5,8,.12,W);B(4*t,0,.1,5,Y);F(30,j=>C(-3.7+(3.52+3.9*t)*((j*13+i)%30)/29,2*sin(j+i),.105,I));S('Vách dịch '+i*20+'%')},
()=>{x=3+i;y=12/x;tank(0,0,x,5);B(0,-2.43+y/2,x-.12,y,I);S('Rộng '+x+' · cao '+fmt(y))},
()=>{F(36,j=>C(j%6-2.5+.09*sin(j+i),Math.floor(j/6)-2.5+.09*cos(j-i),.32,I));S('Pha dao động '+n)},
()=>{x=[1,2,4,6,6,6][i];B(0,-2+2/x,x,4/x,i>0&&i<5?Y:W);F(n,j=>C(j-2.5,-2.8,.13,i<3?H:I));S(['Sáp rắn','Nhận nhiệt','Chảy','Sáp lỏng','Nguội','Đông đặc'][i])},
()=>{arc(0,-1,1.6,0,PI*2,M);R(0,.6,0,2.6,M,.18);B(0,2.7,1.5,.38,M);F(3,j=>C(j-.95,-1,.28,Y));A(3,2.6-i*.78,.6,2.6-i*.78);S(['Đầu nhụy','Vòi nhụy','Vòi nhụy','Bầu','Noãn','Bầu nhụy'][i])},
()=>{R(0,-3,0,1,M,.11);F(2,j=>B((j?1:-1)*(.52+t),1,.98,2,rust));F(12,j=>C((j%4-1.5)*t,1+2*t*sin(j),.12,Y,.32));S('Độ mở '+i*20+'%')},
()=>{B(-3,0,4,4,I);B(-.6,0,.66,5,D);R(-2,1,2,-2,I,.25,.3);C(-2+4*t,1-3*t,.22,W,.7);fan(2,-1.7,1.45,i*.54,5);T(3,2,'Máy phát');S('Nước từ cao xuống thấp · '+n)},
()=>{sun(-3,2.8);B(0,-.7,7,3.8,'22303a');F(6,j=>R(-3+j*1.2,-2,-3+j*1.2,.6,j<n?H:I,.13,.3));S('Tấm thu nhận nhiệt · '+n)},
()=>{river(i);x=-3+6*t;P([[x-1.6,-1],[x+1.6,-1],[x+1,-2],[x-1,-2]],rust);R(x,-1,x,2.5,W);P([[x,2.5],[x+1.5,-.7],[x,-.7]],Y);A(x-2.4,1,x-.4,1,M);S('Hướng gió từ trái · '+n)},
()=>{B(0,0,10,6,I,-.4);P([[-5,3],[-4,2],[-1,1.7],[1,-2],[5,-2.4],[5,-3],[-5,-3]],rust);x=i*1.6-4;A(x,3,x,[2,1.9,1.5,-1.4,-2,-2.2][i]);S('Tuyến khảo sát '+n)},
()=>{F(6,j=>tree(j*1.6-4,-3,[3,4,5.9,2,4,3][j]));A(i*1.6-4,3.8,i*1.6-4,[0,1,2.9,-1,1,0][i]);S('Tia sáng trên tán '+n)},
()=>{x=[2,3,5,4,3,1];F(n,j=>B(j*1.6-4,x[j]/2-2.5,1.2,x[j],I));F(i,j=>R(j*1.6-4,j*.4,j*1.6-2.4,j*.4+.4,Y,.06,.3));S('Tháng '+n+' · '+x[i]*20+' mm · '+(20+2*i)+' °C giả định')},
()=>{F(18,j=>C(-4+j%3*.55+(j<6?6*t:0),Math.floor(j/3)-2.5,.15,I));A(-2,0,4,0);T(-3,3,'Áp cao');T(3,3,'Áp thấp');S('Dòng khí · '+n)},
()=>{R(-5,1,5,1,M);C(0,-1,.2,H);dash(0,-1,0,1,W);arc(0,-1,.54*n,0,PI*2,Y);T(0,1.6,'Tâm chấn');S('Mặt sóng số '+n)},
()=>{arc(0,0,3,0,2*PI,I);R(-3,0,3,0,W);F(n,j=>{x=2*sin(j*.47);C(x,j*.43,.14,H);C(-x,-j*.43,.14,H)});S('Từ xích đạo về hai phía · '+n)},
()=>{B(0,0,.54,6,rust);x=[1,2,4,5,3.5,1.5][i];B(0,-3+x/2,9,x,I,.4);F(6,j=>T(1,j-2.5,j+1));S('Mực nước giả định '+x+' m')},
()=>{wave(1.3,2,-i*PI/3);C(0,1.3*sin(-i*PI/3)+.37,.36,Y);dash(0,-3,0,3);S('Phao neo · '+n)},
()=>{tank(0,0,6,6);x=5-.6*i;B(0,-2.9+x/2,5.8,x,I,-.4);F(18,j=>C(j%6-2.5,-2.65+Math.floor(j/6)*x*.32,.11,Y));S('18 dấu muối · mức nước '+fmt(x))},
()=>{F(n*n,j=>B((j%n-(n-1)/2)*6/n,(Math.floor(j/n)-(n-1)/2)*5/n,5.7/n,4.7/n,rust,0,3/n));S(n*n+' mảnh minh họa')},
()=>{tank(0,0,6,6);B(0,-.5,5.9,4.8,I,-.55);F(12,j=>C(j%4*1.2-1.8,Math.floor(j/4)*.7-2.45,.43,rust));F(6,j=>C(j*.8-2,-1.7+t*3.35+.2*cos(j),.14,W,.56));S('Bọt khí nổi · '+n)},
()=>{F(6,j=>{B(0,2.5-j,7,.96,['694636','865436','b7804d','d19e65','9c8682',D][j]);T(0,2.5-j,['Hữu cơ','Đất mặt','Rửa trôi','Tích tụ','Đá mẹ phong hóa','Đá gốc'][j])});A(-5,2.5-i,-3.6,2.5-i);S('Phẫu diện mẫu · tầng '+n)},
()=>{R(-5,2,5,-3,rust,.25);F(5,j=>{x=-4+4*t+j*.94;B(x,.42-.5*x,.98,1.6,I,0,1.6)});C(-4+4*t,1.5-.5*(-4+4*t),.24,D);S('Mốc đá trên băng · '+n)},
()=>{B(0,-2.5,9,.8,D);F(32,j=>C(j%8-3.5,Math.floor(j/8)-1.5,.39,rust));F(7,j=>C(j-3,3-4.9*t,.13,I,.52));S('Nước thấm sâu · '+n)},
()=>{bars([60-6*i,4*i,2*i],.08);T(0,-3.2,'Hồ • Tưới • Sinh hoạt');S('Tổng 60 phần · '+n)},
()=>{R(-5,0,5,0,I,.23);R(-3,3,0,0,I,.19);R(-2,-3,0,0,I,.15);x=6*t-3;C(x,Math.max(0,-x),.22,Y,.35);A(3,0,5,0,W,.4);S('Đường nước về hạ lưu · '+n)},
()=>{F(2,j=>{x=j*5-2.5;R(x-2,0,x+2,-2,rust,.33);if(j)tree(x,-1,3);F(8,k=>C(x-1.75+k*.34+(j?.12:1.8)*t,.2-(k*.34+(j?.12:1.8)*t)/2,.1,Y,.5))});S('Trái đất trống · phải có cây · '+n)},
()=>{cloud(0,2.2);F(12,j=>C((j%6-2.5)*.55,2-4.5*t+.35*sin(j),.06+.12*t,I,.8));R(-5,-3,5,-3,M);S('Giọt nước lớn dần · '+n)},
()=>{P([[-5,-3],[0,3],[5,-3]],D);C(-5+i,-3+1.2*i,.2,Y,.4);T(3,2,fmt(27-.6*i)+' °C');S(i*100+' m')},
()=>{B(-3,-2,4,2,I);P([[-1,-3],[3,1],[5,-3]],rust);cloud(0,2.5);x=[-3,-3,0,3,1,-2][i];C(x,[-1,1,2.4,1,-1,-2][i],.26,Y,.9);S(['Biển','Bốc hơi','Mây','Mưa','Dòng chảy','Về biển'][i])},
()=>{arc(0,0,3,0,2*PI,W);F(5,j=>{y=3*sin([66.5,23.5,0,-23.5,-66.5][j]*PI/180);x=Math.sqrt(9-y*y);R(-x,y,x,y,j===2?Y:I)});C(0,2.9-1.16*i,.19,H);S(['Lạnh Bắc','Ôn Bắc','Nóng','Nóng','Ôn Nam','Lạnh Nam'][i])},
()=>{sun(-4,0);wedge(0,PI,2.5,D);wedge(PI,2*PI,2.5,I);x=-2.25*cos(i*PI/3);C(x,2.25*sin(i*PI/3),.2,Y,.3);S(x<0?'Ban ngày':'Ban đêm')},
()=>{sun(0,0);arc(0,0,2.85,0,2*PI,D);x=2.85*cos(i*PI/3);y=2.85*sin(i*PI/3);C(x,y,.56,I);R(x-.4,y-.91,x+.4,y+.91,W,.6);S('Tháng thứ '+(1+2*i)+' · sơ đồ')},
()=>{F(n,j=>box(0,-2.5+j*.92,0,7-j*1.13,.89,7-j*1.13,j%2?Y:rust));S('Lớp '+n+' · xoay xem mặt trên')},
()=>{B(0,0,10,6,Y,-.6);B(0,0,1.5,6,I);F(2,j=>B((j?1:-1)*(.8+.27*n),0,.54*n,6,M));S('Bãi bồi minh họa · '+n)},
()=>{F(6,j=>B(0,(j-2.5)*(.55+.2*t),8-3*t,.45+.2*t,j%2?H:rust,0,.6));S('Chiều dài tương đối '+fmt(8-3*t))},
()=>{F(5,j=>F(20,jj=>{x=jj*PI/10;y=.52+j*.58;B(y*cos(x),y*sin(x),.44,.44,j===4?I:j===3?Y:j===2?H:M,j*.05+(j===i?.82:0),.55)}));if(i<5)A(4.5,0,.8+.58*i,0,W,1.4);S(['Mô mềm phía trong','Mô mềm','Mô dẫn','Tầng sinh mạch','Biểu bì','Lát cắt giản lược'][i])},
()=>{F(6,j=>R(-5,j-2.5,j<n?5:0,j-2.5,Y));B(0,0,.32,6,I);B(0,.5*n,.36,6-n+.01,D,.24);S(n+' tia qua phần trong')},
()=>{B(0,0,.45,n*.85,I,0,2);F(n,j=>A(-4,j*.8-(n-1)*.4,-.5,j*.8-(n-1)*.4,M));A(.4,0,.4+n*.65,0,H);S('Bề rộng tương đối '+n)},
()=>{R(-5,-.65,5,-.65,W);C(-.6-Math.max(0,3-i),0,.6,Y);C(.6+Math.max(0,i-3),0,.6,I);S(i<3?'Trước va chạm':i===3?'Tiếp xúc':'Sau va chạm')},
()=>{C(-3,0,.78,M);F(5,j=>R(-3,0,-4.6,j-2,M));R(-3,0,4,0,I,.12);C(-3+7*t,0,.23,Y,.85);S('Tín hiệu trên sợi trục · '+n)},
()=>{F(14,j=>{C(-.25,j*.45-3,.18,I);C(.25,j*.45-3,.18,I)});C(-4+7*t,.45,.12,Y,.4);C(Math.min(-.9,-4+7*t),-1,.46,H);S('Vàng qua màng · đỏ bị giữ · '+n)},
()=>{arc(-2.6,0,1.9,0,2*PI,I);B(2.5,0,4,4,M);B(2.5,0,3.8-.22*t,3.8-.22*t,I,.25);F(2,j=>C(j*5-2.5,0,.55,H,.55));A(4.9,3,4.5,2-3*t);S('Viền xanh lá · thành tế bào '+n)},
()=>{arc(0,0,3.3,0,2*PI,M);arc(0,0,1.8,0,PI*n/3,Y);F(15,j=>C(j*.17-1.2,.46*sin(j),.1,I));S('Hoàn thiện vòng màng nhân · '+n)},
()=>{B(0,0,8,5,M);B(0,0,7.6,4.6,D,.2);B(0,0,5.8,2.7,I,.38);F(n,j=>{C(j-2.5,1.82,.28,'69cb63',.5);C(j-2.5,-1.82,.28,'69cb63',.5)});T(0,0,'Không bào');S('Tìm các lục lạp xanh · '+n)},
()=>{arc(-2,0,2,PI/2,1.5*PI,M);arc(2,0,2,-PI/2,PI/2,M);R(-2,2,2,2,M);R(-2,-2,2,-2,M);F(26,j=>C(1.5*cos(j*.25),sin(j*.5),.12,Y));A(-2+4*t,3,-1+2*t,1);S('Vùng nhân · '+n)},
()=>{F(n,j=>{B(j*1.65-4.12,0,1.42,1.2,col[j]);T(j*1.65-4.12,0,j+1)});S(['Tế bào cơ tim','Các tế bào cùng loại','Mô cơ tim','Tim','Hệ tuần hoàn','Cơ thể'][i])},
()=>{arc(0,0,.9+2*t,0,PI*2,M);C(0,0,.45+.26*t,I);R(0,0,.9+2*t,0,Y,.05,.8);S('Bán kính minh họa '+fmt(.9+2*t))},
()=>{x=2**i;F(x,j=>C((j%Math.min(x,8)-(Math.min(x,8)-1)/2)*1.14,(Math.floor(j/8)-(Math.ceil(x/8)-1)/2)*1.3,.45,M));S(i+' lần · '+x+' tế bào')},
()=>{R(-5,2,0,-2,W);C(-5+5*t,2.45-4*t,.36,Y);B(2,-2+2*(1-t),.9,4*(1-t)+.01,M);B(4,-2+2*t,.9,4*t+.01,H);T(2,-2.6,'Thế');T(4,-2.6,'Động');S('Tổng 100% · '+i*20+'% động năng')},
()=>{B(1.4*cos(i*PI),.48,5,.93,rust);B(-1.4*cos(i*PI),-.48,5,.93,rust);F(n,j=>A(j-2.5,1.35,j-2.5,2.4,H));S(n+' lượt xoa')},
()=>{x=2.3*sin(PI*t);F(24,j=>R(j/3-4,-x*sin(j*PI/24),(j+1)/3-4,-x*sin((j+1)*PI/24),M,.12));A(0,2,0,.3-x,Y);S('Độ võng '+fmt(x))},
()=>{B(0,-1,.85,3,W);P(F(21,j=>[2.6*cos(j*PI/20),.5+2*sin(j*PI/20)]),rust);F(n,j=>R(0,.5,j*.86-2.15,.15,I,.06,.3));S('Quan sát dưới mũ · '+n)},
()=>{R(0,-3,0,3,rust,.15);F(6,j=>{x=j%2?1:-1;y=Math.floor(j/2)*1.5-2;R(0,y,x*(1+t),y+1.4-t,rust,.27);if(j<n)C(x*.92,y+1,.28,Y,.4)});S('Vảy nón mở · '+n)},
()=>{F(2,j=>arc(j*4-2,0,2,0,2*PI,j?H:I));C(0,0,.45,H);T(-2,0,'Phổi');T(2,0,'Cơ thể');x=i*2*PI/3;C(i<3?-2+2*cos(x):2-2*cos(x),2*sin(x),.22,Y,.45);S(i<3?'Vòng nhỏ':'Vòng lớn')},
()=>{x=[[0,3],[0,1.4],[1,.5],[0,-.6],[-1,-1.6],[0,-3]];F(5,j=>R(...x[j],...x[j+1],rust,.23));C(1,.5,.77,rust);C(...x[i],.21,Y,.9);S(['Miệng','Thực quản','Dạ dày','Ruột non','Ruột già','Cuối ống tiêu hóa'][i])},
()=>{plant(0,-2.6,5.2);A(-1,-2.5,-1,2.5,I);A(1,2.5,1,-2.5,Y);C(-1,-2.5+i,.19,W,.3);C(1,2.5-i,.19,H,.3);S('Xanh nước · vàng đường · '+n)},
()=>{F(2,j=>B((j?1:-1)*2.4,0,4,1,M));F(n,j=>C(.22*sin(j),-.86-j*.4,.125,I));A(0,2,0,-1,W);S('Mặt cắt khí khổng · '+n)},
()=>{F(n,j=>{x=j%3*3-3;y=Math.floor(j/3)*3-1.5;if(j%2)molecule(x,y);else{C(x-.43,y,.4,H);C(x+.43,y,.4,H)}T(x,y+.85,j%2?'H₂O':'O₂')});S(n+' phân tử')},
()=>{F(2,j=>{x=(j?1:-1)*(3-1.7*t);arc(x,0,1.6,0,2*PI,I);C(x,0,.27,H);C(x*(1-t),j*.56-.28,.135,Y)});S('Hai đám mây electron tiến gần · '+n)},
()=>{plot([0,3,5,6,6,6],0,7);plant(3,-2,3);sun(3,2.5);S('Cường độ sáng tương đối '+i)},
()=>{F(n,j=>C(.8*cos(j*PI/3),.8*sin(j*PI/3),.39,H));T(0,-2,['H','He','Li','Be','B','C'][i]);S('Chỉ biểu diễn '+n+' proton')},
()=>{grid(10,10,j=>j<i*2?Y:I);S('Muối '+i*2+' g · nước '+(100-i*2)+' g')},
()=>{F(2,k=>F(30,j=>{let h=u=>(k?2:4)*sin(u*PI/30)-1-u/30;R(j*.3-4.5,h(j),j*.3-4.2,h(j+1),k?M:H)}));C(9*t-4.5,2*sin(t*PI)-1-t,.21,Y);S('Xanh có xúc tác · '+n)},
()=>{tank(0,0,6,6);B(0,-.3,5.9,5.3,I,-.45);C(0,2-i*.9,.22,Y);F(2,j=>A(0,2-i*.9,(j?1:-1)*n*.46,2-i*.9,H));S('Độ sâu tăng · '+n)}];observation="";scenes[g]();return out}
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
function choose(j){
 silence();pos=j;L=lessons[j];$('sel').value=j;if(location.hash!=='#'+L.id)location.hash=L.id;
 set('grade','Lớp '+L.grade+' • '+L.subject+' • '+L.code);set('name',L.title);set('goal',L.ref+' · '+L.english);set('question',L.question);set('why',L.why);set('line',L.english);set('tip','Chạy mẫu hoặc chọn từng bước. Lưu A và B để so sánh. Kéo hình để đổi góc nhìn.');
 $('layer').max=6;$('answer').open=$('reveal').checked=false;$('clear').click();logs.clear();for(let k of ['log','reply','response','memo','area']){$(k).value='';set(k,'')}
 $('guess').replaceChildren(new Option('Chọn dự đoán',''));for(let s of (L.id%2?[L.yes,L.no]:[L.no,L.yes]))$('guess').add(new Option(s,s));
 try{for(let k of ['memo','guess'])$(k).value=localStorage.getItem('xr33-'+L.id+k)||''}catch{}
 $('check').onclick=()=>set('response',!$('guess').value?'Em hãy chọn một đáp án.':($('guess').value===L.yes?'Đúng rồi. ':'Em thử xem lại. ')+L.why)
 $('picks').replaceChildren();for(let k=1;k<=6;k++){let b=document.createElement('button');b.textContent='Bước '+k;b.onclick=()=>{$('layer').value=k;adjust()};$('picks').append(b)}
 set('challenge','Tìm bước có hình giống mẫu dưới đây. Chọn bước trên mô hình rồi đối chiếu.');target=2+L.id%5;preview=true;yaw=pitch=0;$('zoom').value=100;$('layer').value=target;draw();let c=document.createElement('canvas');c.width=480;c.height=345;c.getContext('2d').drawImage(cv,0,0,480,345);$('sample').src=c.toDataURL('image/webp');preview=false;reset();if(["L03-094","L06-075","L06-197","L06-002"].includes(L.code)){yaw=.52;pitch=.38;draw()}
 $('verify').onclick=()=>{stop();$('area').value=record();set('reply',+$('layer').value===target||cvMatches(c)?'Đúng hình mẫu. '+record():'Chưa khớp ở bước '+$('layer').value+'. Hãy nhìn chính diện rồi thử lại.')}
}
function cvMatches(c){let a=yaw,b=pitch,z=$('zoom').value;yaw=pitch=0;$('zoom').value=100;preview=true;draw();let d=c.cloneNode();d.getContext('2d').drawImage(cv,0,0,480,345);let ok=d.toDataURL()===c.toDataURL();preview=false;yaw=a;pitch=b;$('zoom').value=z;draw();return ok}
