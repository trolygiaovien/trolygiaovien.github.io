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

const scenes=[()=>{C(-3,1,.8,Y);F(i,j=>B(j-1,-1, .85,2,M));S(i+' giờ · '+40*i+' Wh')},
()=>{plot([0,.1,.2,.3,.4,.5],0,.5);T(3,1,i+' V');S(fmt(i/10)+' A')},
()=>{F(n,j=>R(-4,j-2.5,4,j-2.5,rust,.12));F(i,j=>R(j%2?-4:4,j-2.5,j%2?-4:4,j-1.5,rust,.12));S(n+' đoạn nối tiếp')},
()=>{F(2,j=>{y=j?1.4:-1.4;R(-3,0,-2,y,I);R(-2,y,2,y,I);R(2,y,3,0,I);F(j+2,k=>C(-2+3*t+.4*k,y,.13,Y,.2))});S('Hai nhánh 2 A và 3 A · '+n)},
()=>{B(-3,0,2,1,H);B(1,0,4,1,I);F(n,j=>C(j-3,1.5,.25,j<2?H:I));S('Nguồn '+n+' V · phần xanh '+fmt(n*2/3)+' V')},
()=>{x=i*PI/3;F(2,j=>C(-2+(j?1:-1)*cos(x),sin(x),.51,j?H:I));coil(2,0,5);meter(sin(x));S(60*i+'°')},
()=>{coil(-2,1,6);coil(2,1,6);x=[0,1,1,1,0,0][i];B(-2,-1,1,.52,x?Y:D);meter([0,1,0,0,-1,0][i]);F(i,k=>B(k-2,3,.7,.28,[D,Y,M,M,H][k]));S(['Ngắt','Đóng','Duy trì','Ổn định','Ngắt lại','Nghỉ'][i])},
()=>{mag([-4,-3,-1,-1,-2,-4][i],1);coil(2,1,5);meter([0,.5,1,0,-.5,-1][i]);S(['Nghỉ','Tiến','Tiến nhanh','Dừng','Lùi','Lùi nhanh'][i])},
()=>{lens(2);x=.4+.2*i;y=2/(2-x);A(-x,0,-x,.8,M);A(-x*y,0,-x*y,.8*y,H);dash(-x*y,.8*y,0,0);S('Độ phóng đại '+fmt(y))},
()=>{x=-3+1.2*i;R(-5,0,5,0,W);B(x,0,.14,5,I);A(-5,0,-5,.7,M);B(5,0,.1,6,W);R(-5,.7,x,.7,Y);R(x,.7,5,.7*(1-(5-x)/1.6),Y);R(-5,.7,5,-.7*(5-x)/(5+x),M);S(i===0||i===5?'Ảnh rõ':'Màn chưa ở mặt phẳng ảnh')},
()=>{lens(2);x=2.5-i;A(-5,x,5,-x,Y);T(0,-.42,'O');S('Tia qua O · '+n)},
()=>{arc(0,0,3,-PI/2,PI/2,M);R(0,3,-3*t,0,W);R(0,-3,-3*t,0,W);S('Độ kéo tương đối '+fmt(t))},
()=>{B(0,-2,7,2,rust,-.5);x=1.4-1.6*t;B(0,x-1.3,.16,2.6,W);B(0,x,.8,.14,I);B(0,x+.65+.6*(1-t),2,1,D);S('Độ lún tăng · '+n)},
()=>{cart(-4+1.3*i,1);B(0,-1,n*n/4,.65,Y);S('Vật 2 kg · '+n+' m/s · '+n*n+' J')},
()=>{B(1,0,.5,6,D);B(-1.7,-2.5+i/2,4.9,i+.01,I);A(2,-2.5,2,-2.5+i);S('1 kg ở cao '+i+' m · '+10*i+' J')},
()=>{x=[1,0,-1,-2,-1,0][i];R(-4,0,0,Math.min(0,x),M);R(0,Math.min(0,x),4,0,M);person(0,x);if(i!==3)A(2,x+.8,2,x+(i<3?-.55:2.15),Y);S(['Rơi','Chạm','Lún','Đổi chiều','Đi lên','Rời bạt'][i])},
()=>{poly([[-4,-2],[4,-2],[4,1],[-4,1]],D);B(0,1,3,.4,'15364b',.2);R(-1.5,1,1.5,3-2*t,Y,.09,.52);C(3,-2,.66,i===5?Y:D);B(-2,-2,2,.72,M);S(i===5?'Mạch kín':'Khe hở '+fmt(2-2*t))},
()=>{R(-5,-1,5,-1,W);B(0,-1,3,.7,rust);F(2,j=>{x=j?2:-2;R(0,2,x,2,I);R(x,2,x,2-3*t,I)});C(0,2,.65,Y);T(0,2,'V');S('Nối hai đầu đo · '+n)},
()=>{tank(0,0,5,5);coil(0,-1,7);B(0,1.4,3,1,D);T(0,1.4,5*n+' J');F(n,j=>A(j-2.5,-.3,j-2.5,.6,H));S(n+' giây')},
()=>{B(-3,0,2.5,1.6,M);B(-1.6,0,.35,.74,Y);R(1,-.7,1,.7,W);R(2,-.7-t,2,.7+t,W);T(2,2,'+');T(1,2,'−');S('Pin và ký hiệu · '+n)},
()=>{poly([[-4,-2],[4,-2],[4,2],[-4,2]],I);B(0,-2,3,1,D);T(-1,-2,'+');T(1,-2,'−');x=[-2,-4,-2,2,4,2][i];C(x,[-2,0,2,2,0,-2][i],.23,Y,.6);S('Theo chiều quy ước · '+n)},
()=>{R(-5,0,5,0,I);C(-2,0,.72,W);T(-2,0,'A');C(2,0,.72,Y);C(-5+2*i,0,.2,H,.9);S('Một nhánh duy nhất · '+n)},
()=>{R(-4,0,4,0,I,.16);C(-4,0,.25,Y);x=-4+1.5*i;A(x,2,x,.2,H);S(fmt(i/10)+' m · '+fmt(.4*i)+' N·m')},
()=>{B(0,0,7,.42,rust,0,3);C(-3.5,0,.31,Y);x=PI*t/2;A(3,0,3-3*cos(x),3*sin(x),M,.5);S('Góc với cánh cửa '+i*18+'°')},
()=>{B(0,-2,9,2,rust,-.7);B(0,-1/n,n,1.8,I);A(0,3,0,1,H);S('Lực 60 N · '+n+' m² · '+fmt(60/n)+' Pa')},
()=>{tank(-1,0,5,5);B(-1,2.5,5,.15,W);B(-1,-1,4.8,2.8,I,-.5);R(0,-2,0,3,W);R(0,3,4,3,W);C(Math.max(0,9*t-5),Math.min(3,-2+9*t),.2,M,.3);S('Dòng nước · '+n)},
()=>{x=1.5-1.5*t;R(0,3,x,0,M,.14);R(x,0,0,-3,M,.14);A(-4,0,-.3,0,Y);A(4,0,3-2.7*t,0,I);S('Chênh áp tương đối '+fmt(1-t))},
()=>{C(0,0,1.5,I);F(n,j=>{x=j*PI/3;A(3*cos(x),3*sin(x),1.6*cos(x),1.6*sin(x),Y)});S(n+' hướng minh họa')},
()=>{B(0,0,4,4,I);B(0,-2.1,5,.14,W);F(n,j=>A(j-2.5,-3.6,j-2.5,-2.3,Y));S('Mặt dưới thẻ · '+n)},
()=>{B(-3,-1-t,1,3-2*t,I);B(2,-1.5+t/4,4,2+t/2,I);B(-3,.5-2*t,1,.2,W);B(2,-.5+t/2,4,.2,W);B(0,-2.5,6,.25,I);S('Nhỏ xuống '+fmt(2*t)+' · lớn lên '+fmt(t/2))},
()=>{arc(0,0,2.3,0,PI*2,I);F(8,j=>{x=j*PI/4;A(.4*cos(x),.4*sin(x),(.9+1.3*t)*cos(x),(.9+1.3*t)*sin(x),Y)});S('Tăng áp đồng đều · '+n)},
()=>{tank(0,0,7,7);B(0,.8-1.6*t,3,1.5,I);A(0,2.4,0,1.6-1.6*t,H);A(0,-1.45-2.95*t,0,-1.6*t,Y);S('Hộp chìm hoàn toàn · '+n)},
()=>{B(0,-1,8,4,I,-1);B(-2,-1.5+1.9*t,2,2,Y);B(2,-1.5-t*.5,2,2,D);T(-2,2,'800');T(2,2,'1200');S('Hai vật cùng thể tích · '+n)},
()=>{P([[-3,0],[0,1.7],[3,0],[0,-1.7]],I);P([[-3,0],[-4,1],[-4,-1]],I);C(0,0,.34+.72*t,Y,.3);C(2,.2,.15,D,.25);S('Bong bóng khí · '+n)},
()=>{y=-.3+2*t;C(0,y,1.55,H);B(0,y-2.3,1,.6,rust);F(2,j=>R(j-.5,y-2,j*2-1,y-1,W));A(2,y-1,2,y+1,Y);S('Khí cầu lên cao · '+n)},
()=>{F(n,j=>F(4,k=>box(j-2.5,k%2-.5,Math.floor(k/2)-.5,.97,.97,.97,rust)));S(4*n+' cm³ · kéo để xoay')},
()=>{B(0,0,.25,5,W);F(2,j=>{x=j?2:-2;B(x,0,3.5,4,j?I:H);T(x,0,40+(j?-1:1)*(25-5*i)+' °C')});F(5-i,j=>A(-1,j-2,1,j-2,Y,.4));S('Chênh lệch '+(50-10*i)+' °C')},
()=>{box(-3,0,0,1,1,1,I);x=Math.cbrt(n);box(2,0,0,x,x,x,Y);T(-3,2,'6 g');T(2,2,'6 g');S('Vật vàng '+n+' cm³ · '+fmt(6/n)+' g/cm³')},
()=>{tank(0,0,5,6);F(40,j=>B(j%5-2,((j*13)%40%8-3.5)*.65*(1-t)+(Math.floor(j/5)-3.5)*.65*t,.94,.62,j>=25?Y:I));S('Tách lớp · '+n)},
()=>{C(-3,0,1,I);T(-3,-2,'Glucose');C(1,0,.8,I);C(4-1.4*t,0,.8,Y);R(1,0,4-1.4*t,0,W);T(2.5,-2,'Saccharose');S('Mô hình đơn vị cấu tạo · '+n)},
()=>{F(2,j=>{x=(j?1:-1)*(1+2*t);C(x,0,.95,j?Y:I);T(x,-1.6,j?'Fructose':'Glucose')});if(i<2)R(-1,0,1,0,W);molecule(0,3-2*t);S('Sơ đồ thủy phân · '+n)},
()=>{C(0,0,1.45,Y);F(n*2,j=>{x=j*PI/6;R(1.25*cos(x),1.25*sin(x),2.6*cos(x),2.6*sin(x),W);C(2.6*cos(x),2.6*sin(x),.22,I)});T(0,3.6,'Chất béo + kiềm → glycerol + xà phòng');S('Sau xà phòng hóa · '+2*n+' phân tử minh họa')},
()=>{C(-2,0,.8,D);C(-.35,0,.8,D);R(-2,0,2,0,W);C(1.25,0,.68,H);C(1.93, .64,.33,W);F(5,j=>C([-3,-2,-2,-.35,-.35][j],[0,1,-1,1,-1][j],.32,W));A(-3+i,2.7,1.25,1);S('C₂H₅OH · tìm nhóm OH '+n)},
()=>{chain(n,false);S('C'+n+'H'+(2*n+2))},
()=>{chain(3,true);F(n,j=>C([-2,-2,0,2,2,1.35][j],[-1.5,.2,1.5,-1.5,.2,-1.8][j],.18,W));S(n+' H đã đánh dấu')},
()=>{F(4,j=>{x=j*2-3;y=j===0||j===3?1:0;C(x,y,.44,I);T(x,y,j+1)});R(-3,1,-1,0,W);R(1,0,3,1,W);R(-1,0,1,0,Y);R(-1,-.22,-1+2*t,-.22,Y);S('Khung 4 C · '+n)},
()=>{C(0,0,.63,D);F(4,j=>{x=j%2?1:-1;y=j<2?1:-1;z=x*y;C(x*(1+t),y*(1+t),.4,W,z*(1+t));F(12,k=>C(x*k*(1+t)/12,y*k*(1+t)/12,.08,I,z*k*(1+t)/12))});S('CH₄ · xoay quan sát '+n)},
()=>{F(6,j=>{B(0,j-2.5,3,.9,col[j]);R(1.5,j-2.5,3,j-2.5,j===i?W:D)});A(-3,i-2.5,-1.6,i-2.5);S('Càng lên càng mát · tầng '+n)},
()=>{F(25,j=>{x=(j-12)*.27;y=2-.21*x*x;B(x,-1.5+(y+3)/2-1.5,.28,y+3,I);B(x,(y-.65)/2,.28,y+.65,'532f28',.2);if(y>1)B(x,(y+1)/2,.28,y-1,Y,.4);B(x,y,.28,.27,D,.5)});A(-4,2-i*.8,-.5,2-i*.8,W,.8);S(['Đá chắn','Khí','Dầu','Dầu','Đới chuyển tiếp','Nước'][i])},
()=>{tank(0,0,4,6);B(0,3,4,.12,W);B(0,-1-.24*i,3.8,4-.48*i,I);F(12,j=>C(j%4-.0-1.5,2.6-Math.floor(j/4)*(.57+.17*i),.1,Y));S('Mặt chất lỏng hạ · '+n)},
()=>{C(-2,0,1.6,rust);C(-3,1.2,.84,rust);C(3-4*t,-1,.68,Y);C(2.5-4*t,-.6,.4,Y);T(-2,2.5,'Mẹ');S('Con tiến lại gần mẹ · '+n)},
()=>{C(0,0,.65,Y);x=cos(i*PI/5);F(2,j=>{y=j?1:-1;P([[0,0],[4*y,2*x],[2*y,2*x-1]],I)});A(0,1,0,3,M);S('Pha vỗ cánh '+n)},
()=>{F(n,j=>F(6,k=>B(k*1.32-3.5+j%2*.6,j*.85-2,1.28,1.12,j%2?M:I,j*.1)));S(n+' hàng vảy chồng nhau')},
()=>{C(-1,0,1,M);R(-1,0,4-5*t,0,I,.23);F(2,j=>{x=j?1:-1;R(-.5,0,1,2*t*x,M,.16);if(i>2)R(-1,0,-2,x*t,M,.13)});S('Đuôi còn '+(100-20*i)+'% minh họa')},
()=>{C(0,0,2,I);F(4,j=>R(-.6+j*.3,-1,-.6+j*.3,1,H,.1,2));B(2.5*t,0,2,2.5,M,2.3);S('Mở để quan sát mang · '+n)},
()=>{P([[-5,0],[-1,2],[5,1],[5,-1],[-1,-2]],I);C(-3,.45,.2,D);F(5,j=>R(j*.6-1,-.8,j*.6-1,1,j<i?H:D,.09,.3));S('Đã chỉ '+i+' khe ở một bên')},
()=>{R(-4,1,0,0,rust,.2);C(0,0,.34,Y);x=t*PI/2;R(0,0,3*cos(x),-3*sin(x),M,.2);S('Gập '+i*18+'°')},
()=>{x=-2+4*t;C(x,1,1.4,rust);F(15,j=>C(x-1.8+j*.29,-.46+.09*sin(j-i),.28,M));R(-5,-.8,5,-.8,W);S('Sóng co chân · '+n)},
()=>{F(17,j=>C(j*.48-4+t,.25*sin(j*.6-i),.32+.09*cos(j*.6-i),rust));S('Đợt co dọc thân · '+n)},
()=>{F(16,j=>C(j*.46-3.5,0,.2+.62*sin(PI*j/15),Y));arc(-3.5+i*1.4,0,.2+.62*sin(i*PI/5),0,2*PI,H);S('Vị trí lát cắt '+n)},
()=>{F(16,j=>box((j-7.5)*.48,.24*sin(j*.4+i),0,.5,.26,1+2*sin(PI*j/15),M));S('Nhìn từ trên để thấy bản rộng · '+n)},
()=>{arc(0,0,.8,0,2*PI,M);F(n*2,j=>{x=j*PI/6;R(.8*cos(x),.8*sin(x),3*cos(x),3*sin(x),I,.12)});S('Nhìn từ miệng · '+n)},
()=>{C(-1,0,1.7,M);C(3,0,.32,Y);F(2,j=>F(10,k=>C(-1+4.3*t*k/9,(j?1:-1)*sin(k*.29),.43,M)));S('Vươn tới hạt thức ăn · '+n)},
()=>{F(36,j=>{x=j*PI/18;R(3*cos(x),1.5*sin(x),3.45*cos(x)+.26*sin(j-i),1.94*sin(x),M)});F(7,j=>C(j*.56-1.7,0,1.42,I));S('Lông bơi · nhịp '+n)},
()=>{arc(0,0,3,0,2*PI,I);F(n*6,j=>{x=j*PI/18;R(.6*cos(x),.6*sin(x),2.8*cos(x),2.8*sin(x),M,.03)});S('Hoa văn tỏa tia · '+n)},
()=>{arc(0,0,2.6,0,2*PI,W);arc(0,0,2,0,PI*1.6,M);C(0,0,.6,I);F(n,j=>A(-4,j-2.5,-2,j*.5-1,Y));S('Ánh sáng tới tế bào · '+n)},
()=>{R(-5,0,5,0,rust);plant(0,0,3.4);F(n,j=>R(0,0,j-2.5,-2.6,Y));T(-3,2,'Chồi');T(3,-2,'Rễ');S('Phân nhánh rễ · '+n)},
()=>{R(0,3,0,.5,W,.16);F(2,j=>{x=j?2:-2;C(x,-1.4,1.6,I);R(0,.5,x,-1.4,W,.15,1.7)});C(2*t,3-4.4*t,.19,Y,2);S('Đường khí minh họa · '+n)},
()=>{B(-2,1.6,3,1.6,rust);C(-1,.4,.43,M);R(-1,0,1,-2,W);C(-1+2*t,-2*t,.14,Y,.3);T(-2,1.6,'Gan');T(2,-2,'Tá tràng');S('Đường mật · '+n)},
()=>{plant(0,-3,4);flower(0,1,1.6-t);C(0,1,.2+t,M,1);F(i,j=>C(j*.29-.6,1,.09,Y,2.3));S('Mặt cắt quả non · '+n)},
()=>{F(18,j=>{x=(j%6-2.5)*(1.7-.38*t);y=Math.floor(j/6)*1.4-1.4;B(x,y,1.3,1.36,I);C(x,y,.24,D,.24)});S('Khoảng hở thu nhỏ · '+n)},
()=>{B(0,0,1,6,rust);F(n,j=>F(2,k=>R(0,j-2.5,(k?1:-1)*2.5,j-2.3,M)));C(3-2.4*t,0,.18,I);S(n*2+' lông hút minh họa')},
()=>{C(0,0,.85,H);F(2,j=>{x=(j?1:-1)*52.25*PI/180;R(0,0,2*sin(x),2*cos(x),W,.12);C(2*sin(x),2*cos(x),.46,W)});arc(0,0,1.4,.659,.659+1.824*t,Y);S('Góc quét '+fmt(104.5*t)+'°')},
()=>{C(0,0,.9+1.2*t,rust);F(6,j=>C((3-t)*cos(j*PI/3),(3-t)*sin(j*PI/3),.18,I));S('Trương nước · '+n)},
()=>{tank(0,0,6,6);plant(-1,-2.8,3);sun(4,2);F(n,j=>C(-1+.25*sin(j),.45+.4*j,.13,I));S(n+' bọt minh họa')},
()=>{F(4,j=>tree((j-1.5)*(1+t*1.9),-2.5,4));sun(0,3);S('Khoảng cách '+fmt(1+1.9*t))},
()=>{plot([1,3,6,8,5,1],0,8);sun(3,1);S('Mô hình giả định · '+(10+7*i)+' °C')},
()=>{F(2,j=>C((j?1:-1)*(2.6-t),0,1.55,M));F(5-i,j=>C(.15*sin(j),j-2,.14,I));S('Khe hẹp dần · '+n)},
()=>{arc(-1.5,0,2,0,PI*2,I);B(1.7,0,1.8,5,H);C(-1.5+3.2*t,0,.21,Y,.4);T(-2,2.6,'Phế nang');T(2,3,'Máu');S('O₂ đi vào máu · '+n)},
()=>{F(4,j=>{y=j*1.4-2;A(-4,y,4,y,I);A(4,y+.5,-4,y+.5,H);C(-4+8*t,y,.14,Y);C(4-8*t,y+.5,.14,W)});S('Xanh nước · đỏ máu · '+n)},
()=>{B(0,0,8,.5,rust);B(0,.42,8,.24,I);R(-4,-1,4,-1,H,.15);F(6,j=>C(j-2.5,2-3*t,.13,Y));S('Qua lớp ẩm · '+n)},
()=>{tank(0,0,4,4);B(0,-.6,3.8,2.6,I);C(-4+3*t,2.5-2*t,.18,Y);C(1+3*t,-1-1.5*t,.18,Y,.4);S('Hai dòng bằng nhau · '+n)},
()=>{F(6-i,j=>{C(j-2.7,1,.2,I);C(j-2.3,1,.2,I)});F(i,j=>B(j-2,-1,.7,.7,Y));T(0,2.4,'O₂ ít dần trong hệ kín');S('Vàng biểu thị năng lượng · '+n)},
()=>{poly([[-4,1],[3,1],[3,-1],[-4,-1]],I);B(3,0,1.2,4,W);C([-4,-1,3,3,-1,-4][i],i<3?1:-1,.26,Y,.3);T(3,2.6,'Tủy sống');S(i<3?'Đường cảm giác':'Đường vận động')},
()=>{C(0,2,.95,I);B(0,-.9,.4,4,M);F(n,j=>R(0,.8-j*.6,j%2?3:-3,.3-j*.6,W));S('Nhánh ngoại biên '+n)},
()=>{F(2,j=>{x=j?1:-1;R(-4,x*1.6,4,x*1.6,H,.13);R(0,x*1.6,1.25*sin(t*PI),x*1.35*sin(t*PI),W,.12)});C(-3+6*t,0,.29,Y);S('Máu đi qua van · '+n)},
()=>{R(-3,0,0,0,W,.18);x=2.9*cos(2*t);y=2.9*sin(2*t);R(0,0,x,y,W,.18);R(-2.7,.5,x*.4,y*.4,H,.18+.12*t);C(0,0,.32,I);S('Gấp khuỷu · '+n)},
()=>{F(12,j=>{x=j*.7-4.2;R(x,-2,x+.35,-2+4*t,M);R(x+.35,-2+4*t,x+.7,-2,M)});S('Chiều cao nếp gấp '+fmt(4*t))},
()=>{F(2,j=>{x=j?2:-2;C(x,2,.8,rust);R(x,2,0,-2,Y);C(x*(1-t),2-4*t,.18,I,.9)});C(0,-2,.8,M);S('Từ thận tới bàng quang · '+n)},
()=>{B(0,0,9,4,rust,-1);F(15,j=>C((j%5-2)*1.5+t-.5,Math.floor(j/5)-1,j===3?.45:j===7?.14:.33,j===3?W:j===7?Y:H));S('Đỏ hồng cầu · trắng bạch cầu · '+n)},
()=>{B(-2+t,0,.5,5,I);F(2,j=>{C(-2+t,j*2-1,.29,Y,.3);T(-1+t,j*2-1,j?'A':'B')});B(2-t,0,.5,5,H);S('Hai vị trí A và B · '+n)},
()=>{B(-3+2*t,0,.7,4,I);B(3-2*t,0,.7,2,H);T(-3+2*t,0,'X');T(3-2*t,0,'Y');S('Minh họa tổ hợp XY · '+n)},
()=>{y=-1.8+.72*i;F(2,j=>{x=j?1:-1;R(x,3,0,y,I,.19);R(0,y,x,-3,I,.19)});C(0,y,.35,Y);S('So sánh dạng '+n)},
()=>{F(n,j=>F(2,k=>B(j*1.6-4+k*.5,0,.34,4-j*.43,k?H:I)));S(n+' cặp · '+2*n+' chiếc')},
()=>{F(2,j=>F(i<2?1:j&&i>3?4:2,k=>C(j*5-3+k%2*1.6,Math.floor(k/2)*1.8-.8,.9-.06*i,j?I:M)));T(-2,2.6,'Nguyên phân');T(2,2.6,'Giảm phân');S('So sánh · '+n)},
()=>{F(6,j=>{x=j*1.5-3.75;B(x,1,1.3,1,I);T(x,1,'ATGCCA'[j]);if(j<n){B(x,-1,1.3,1,M);T(x,-1,'UACGGU'[j])}});S('RNA dài '+n+' đơn vị')},
()=>{F(6,j=>F(2,k=>{x=j*1.4-3.5;y=(k?1:-1)*(j<n?2:.5);B(x,y,1.25,.8,I);if(j<n)B(x,y*.54,1.25,.8,Y)}));S('Xanh cũ · vàng mới · '+n)},
()=>{F(6,j=>{x=j*1.5-3.75;B(x,0,1.27,2,j===i?Y:I);T(x,.45,j===i?'G':'A');T(x,-.45,j===i?'C':'T')});S('Vị trí thay thế '+n)},
()=>{F(6,j=>C((j-2.5)*(1.66-.55*t),0,.61,I));F(42,j=>C((j-21)*(.24-.08*t),.67*sin(j*.9),.09,Y,.68*cos(j*.9)));S('Mức cuộn minh họa '+n)},
()=>{F(24,j=>{x=j*.34-4;y=sin(j*.42+t);F(2,k=>C(x,1.5+(k?y:-y),.14,k?I:M,cos(j*.42+t)*(k?1:-1)));C(x,-1.7+.6*y,.14,Y)});S('Trên DNA · dưới RNA · '+n)},
()=>{F(2,j=>B(j*8-4,0,1.1,2,I));R(-3.5,0,0,-2+2*t,Y);R(0,-2+2*t,3.5,0,Y);S('Độ võng '+fmt(2-2*t))},
()=>{B(-4,0,.7,2,Y);F(4,j=>arc(-4,0,j+1,-.75,.75,I));person(-2+6*t,-1);S('Khoảng cách '+fmt(2+6*t)+' m')},
()=>{B(0,0,9,.6,D);F(18,j=>C(j*.5-4.25+.12*sin(j-i),0,.15,I,.45));A(-4+8*t,1,-4+8*t,.35,Y);S('Rung truyền trong thép · '+n)},
()=>{wave(1.6*cos(i*PI/3),.5,0);F(2,j=>B(j*8-4,0,.32,2,rust));if(i!==0&&i!==3)A(0,1.6*cos(i*PI/3),0,1.6*cos(i*PI/3)-sin(i*PI/3),Y);S('Dây cố định hai đầu · '+n)},
()=>{C(0,-2.7,.5,H);B(0,-2.5+i*.5,.28,.25+i,H);F(6,j=>T(1,j-2.5,10*j));A(-2,i-2.5,-.4,i-2.5);S(i*10+' °C')},
()=>{tank(0,0,6,3);B(0,-1.6,6,.28,W);F(n,j=>A(j-2.5,-2.9,j-2.5,.1,H));S('Qua đáy kim loại · '+n)},
()=>{F(2,j=>{x=j*5-2.5;tank(x,0,3,4);if(j)B(x,0,3.9,4.4,rust,-.5);B(x,-.35,2.8,3,H);T(x,0,80-i*(j?2:6)+' °C')});F(2,k=>{x=k*5-2.5;y=80-i*(k?2:6);B(x-1,-1.8+y*.021,.2,y*.042,Y,.35)});S('Dữ liệu giả định · '+i+' phút')},
()=>{B(0,-1,8,.6,rust);F(17,j=>R(j*.46-3.7,-.7,j*.46-3.5,.2+t*2,W));F(n,j=>C(j-2.5,0,.13,I));S('Lông dựng cao · '+n)},
()=>{C(0,-1,.69,I);C(4,1,.43,W);sun(-4,2);R(-4,2,-4+4*Math.min(1,t*2),2-3*Math.min(1,2*t),Y);if(i>2)R(0,-1,4*(t*2-1),-1+2*(t*2-1),Y);S('Đường đi ánh sáng · '+n)},
()=>{C(-4,0,.5,Y);C(4,0,.36,W);B(0,3-3*t,.6,3,rust);R(-4,0,i<3?4:-.3,0,Y);S(i<3?'Chưa chắn':'Đã chắn sáng')},
()=>{C(0,2,.56,Y);B(0,-2,8,.32,W);F(n,j=>R(0,2,j*1.4-3.5,-1.8,Y));S(n+' tia tới trang sách')},
()=>{tank(0,-1,6,4);B(0,-1.6-.1*i,5.8,2.7-.2*i,I);F(n,j=>C(j-2.5,.18+.49*(i-j),.13,W));S('Hơi nước được đánh dấu · '+n)},
()=>{F(30,j=>{x=j%6-2.5;y=Math.floor(j/6)-2;B(x+.14*sin(j)*(1-t),y+.12*cos(j)*(1-t),.78,.78,j<i*6?W:I)});S('Phần rắn màu trắng · '+i*20+'%')},
()=>{F(2,k=>{x=k*5-2.5;tank(x,0,4,5);T(x,3,k?'Cát':'Đường');F(16,j=>C(x+j%4-.0-1.5,-2+Math.floor(j/4)*(.32+(k?1-t:t)),.1,k?rust:Y))});S('Theo dõi hạt minh họa · '+n)},
()=>{F(2,j=>{x=j*5-2.5;B(x,0,4,1,j?D:W);C(x,j?Math.max(.8,3-3*t):3-3*t,.25,I,.3);T(x,-1.5,j?'Nhựa':'Bông')});S('Giọt nước · '+n)},
()=>{R(-4,2,4,-2,W,.16);F(4,j=>C(-4+7*t+j*.36,2.36-3.5*t-j*.18,.18,I));S('Trên máng · '+n)},
()=>{tank(0,0,6,5);B(0,-2.4+.4*n,5.8,.8*n,I,-.7);C(0,0,.55,Y);R(-4,0,4,0,W,.035,.7);S('Mực nước '+n)},
()=>{F(7-n,j=>B(-2,j*.65-2,2,.49,M));F(n,j=>C(2,j*.65-2,.24,Y));T(-2,2.5,'Lá');T(2,2.5,'Sâu');S('Kịch bản minh họa '+n)},
()=>{B(0,-2,8,2,rust,-.5);plant(0,-1,4);R(0,-1,3,-2,Y);C(3-3*t,-2+t,.22,I,.4);S('Khoáng hòa tan · '+n)},
()=>{sun(-3,2);plant(0,-2,4);A(-2,2,0,1,Y);A(3,0,1,0,I);F(n,j=>C(j*.5-1.25,-2.6,.16,M));S('Chất hữu cơ tạo thành · '+n)},
()=>{plant(0,-2,4);if(i<3)sun(3,2);else C(3,2,.5,W);A(-4,-1,0,-1,I);if(i<3)A(0,1,-4,1,Y);C(-4+4*(i%3)/2,-1,.16,W,.32);S(i<3?'Đủ sáng · hai quá trình · '+n:'Tối · hô hấp · '+n)},
()=>{P([[-4,0],[0,3],[4,0],[0,-3]],M);R(-4,0,4,0,W,.1,.3);F(n,j=>R(j-3,0,j-2,j%2?1.3:-1.3,Y,.05,.3));S(n+' nhánh gân')},
()=>{R(0,-3,0,3,M,.1);F(6,j=>R(0,j*.77-1,(j%2?1:-1)*2,j*.77-2.2*t,M,.18));S('Thiếu nước tăng · '+n)},
()=>{F(2,j=>{y=j*3-2;R(-5,y,5,y,j?rust:W,.1);cart(-4+(j?4:8)*(2*t-t*t),y+.6)});S('Trên nhám · dưới trơn · '+n)},
()=>{x=-3+6*t;B(x,0,2,2,rust);R(-5,-1,5,-1,W);A(x,-.9,x-2,-.9,H,.4);A(x,1.5,x+2,1.5,I);S('Đỏ là ma sát · '+n)},
()=>{arc(0,0,3,0,PI*2,W);F(60,j=>C(2.8*sin(j*PI/30),2.8*cos(j*PI/30),.045,I));A(0,0,2.6*sin(t*2*PI),2.6*cos(t*2*PI),Y);S(i*12+' giây · tua nhanh')},
()=>{B(0,-2,6,1,D);tank(0,0,4,3);F(Math.max(0,i-1),j=>C(j-.0-1.5,-1,.42,Y));T(0,-2,(i?50*(i-1):80)+' g');B(2,-2,.55,.36,i?M:H,.32);S(i===0?'Hộp rỗng':i===1?'Trừ bì':'Thêm quả')},
()=>{arc(0,-1,3,0,PI);F(11,j=>T(-3.5*cos(j*PI/10),-1+3.5*sin(j*PI/10),j*50));A(0,-1,-2.8*cos(t*PI),-1+2.8*sin(t*PI),H);S(i*100+' g')},
()=>{R(-4,-1,0,-1,D);R(0,-1,3,2,D);x=i*1.4-4;C(x,Math.max(0,x)-1,.4,I);A(0,-3,0,-1,H);S('Trước và sau tác động · '+n)},
()=>{x=(i-2.5)*1.4;sun(x,3-.13*x*x);R(0,-1,0,1,W,.14);R(0,-1,-x,-1,D,.15);S('Bóng đối diện nguồn sáng · '+n)},
()=>{sun(-3,0);x=1+2*t;y=2-4*t;C(x,y,.35,W);F(5,j=>R(x,y,x+2,y+.4*y+(j-2)*.13,I));S('Hướng đuôi ion · '+n)},
()=>{F(7,j=>C([-4,-3,-2,-1,-1,0,0][j],[0,.4,0,-.4,-1.2,-1.2,-.4][j],.12,W));R(0,-1.2,0,-.4+4*t,I);C(0,3.6,.2,Y);S(i+' lần khoảng cách hai sao · sơ đồ')},
()=>{mag(-2,0);B(4-4*t,0,.6,1,W);A(3-3*t,1,-.5,1,Y);S('Vật sắt tiến gần · '+n)},
()=>{B(0,0,1,1,D);A(0,0,4,0,Y,.3);A(0,0,-i*.5,0,I,.3);A(0,-2,(8-i)*.5,-2,M);S('8 N trừ '+i+' N')},
()=>{R(-4,0,4,0,M,.13);F(6,j=>{x=j*1.25-3.4;R(x,0,x+1,2,M,.36);if(j<n)C(x+.6,1.2,.17,rust,.42)});S('Quan sát mặt dưới · '+n)},
()=>{B(0,-1,8,2,M);F(n,j=>plant(j*1.35-3.4,0,.6+.25*j));S(n+' chồi ven mép lá')},
()=>{F(2,j=>C((j?1:-1)*(1+1.4*t),0,1.45,Y));plant(0,-1,2);S('Tách hai nửa · '+n)},
()=>{arc(0,0,3,0,PI*2,I);x=t*PI;R(-3*sin(x),-3*cos(x),3*sin(x),3*cos(x),D);A(0,-2,0,2,H);S('Vỏ quay '+180*t+'°')},
()=>{mag(0,0);F(n,j=>F(2,k=>F(22,u=>{let f=v=>[(1.25+.05*j)*cos(v*PI/22),(k?1:-1)*(.7+.45*j)*sin(v*PI/22)];R(...f(u),...f(u+1),I,.025)})));S('Đường sức ngoài nam châm · '+n)},
()=>{R(-5,0,5,0,rust,.12);x=[0,.5,1,0,-.5,-1][i];A(0,-2,2*sin(x),-2+2*cos(x),H);if(x)A(-3*Math.sign(x),1,3*Math.sign(x),1,I);B(-4,-2,.64,.64,i<3?M:H);T(-4,-2,i<3?'+':'−');S('Độ lệch tương đối '+fmt(x))},
()=>{mag(-4+2.65*t,0);mag(4-2.65*t,0);A(-3,2,-1,2,Y);A(3,2,1,2,Y);S('Khoảng hở '+fmt(5.52-5.3*t))},
()=>{F(11,j=>R(-5,j*.5-2.5,Math.abs(j-5)<=5-i?5:0,j*.5-2.5,Y));F(2,j=>B(0,(j?1:-1)*(3-.25*i),.3,.55+.5*i,D));S(11-2*i+' tia qua khe')},
()=>{F(5,j=>A(-4,j-2,4,(j-2)*[1.7,1.35,1,.7,.35,0][i],Y));S(i<2?'Phân kì':i===2?'Song song':'Hội tụ')},
()=>{tank(0,0,7,6);B(0,3,7,.1,W);C(0,0,.76,Y);F((5-i)*6,j=>C(3*cos(j),2.5*sin(j*4),.09,I));S('Số hạt minh họa '+(5-i)*6)},
()=>{B(0,0,10,6,I,-.5);C(-3,0,.35,Y);F(n,j=>arc(-3,0,1+j,-.43,.43,W));S('Mặt sóng '+n)},
()=>{axis(5,0,10);x=i*1.6-4;C(x,1,.56,M);C(x+.63,1,.22,Y);S(i+' giây · '+10*i+' cm')},
()=>{F(2,j=>{x=-4+(j?3:5)*i*.32;y=j?1.5:-1.5;arc(x-.6,y,.48,0,PI*2,I);arc(x+.6,y,.48,0,PI*2,I);R(x-.6,y,x+.6,y,Y)});S('Khoảng cách '+2*i+' m')},
()=>{cart(-4+4*t,1);cart(4-4*t,-1);S('Còn '+(100-20*i)+' m')},
()=>{tank(0,0,8,5);F(2,j=>B(j*6-3,0,.36,4,D));F(10,j=>{x=j%2?1:-1;C(x*(.4+2*t),Math.floor(j/2)-2,.25,j%2?I:H)});S('Hai nhóm ion chuyển động ngược chiều · '+n)},
()=>{C(0,0,.44,H);F(2,j=>arc(0,0,1.2+1.55*j,0,2*PI,D));F(10,j=>{x=j<2?PI*j:j*PI/4;y=j<2?1.2:2.75;C(y*cos(x+t),y*sin(x+t),.15,Y)});S('Sơ đồ lớp 2 và 8 · '+n)},
()=>{F(3,j=>{x=(j-1)*3+(j===1?3*t:j===2?-3*t:0);y=j===1?2.5*sin(t*PI):0;B(x,y,2,2,col[j]);T(x,y,[34,43,39][j])});S('Xếp từ bé đến lớn · '+n)},
()=>{F(2,j=>{x=j*5-2.5;B(x-1.5,0,.6,4,I);F(j?9:6,k=>C(x+k%3*.68,Math.floor(k/3)-1,.26,j&&k>5?Y:M));T(x,-2.8,j?19:16)});R(-4+i*1.6,-2,-4+i*1.6,2,W);S('Một chục mỗi bên · '+n)},
()=>{B(0,0,6,4,I);F(n,j=>C(j%3*1.8-1.8,Math.floor(j/3)*2-1,.44,D,.4));S(n+' chấm')},
()=>{grid(5,2,j=>j<i?Y:M);S(i+' vàng và '+(10-i)+' xanh')},
()=>{F(10,j=>R(-4+j*.22,-2,-4+j*.22,2,I,.085));B(-3,0,2.5,.4,H,.2);F(8-i,j=>R(j*.6-.3,-2,j*.6-.3,2,Y,.1));S('18 − '+i+' = '+(18-i))},
()=>{clock(7+i,0,0);sun(i-2.5,2.5+t);S((7+i)+' giờ')},
()=>{F(3+i,j=>B(j-3.5,0,.76,3,j<3?I:Y));S(3+i+' chục')},
()=>{axis(8);pencil(-2-2*t,1,6,Y);S('Đầu bút tại '+fmt(2-2*t))},
()=>{axis(8);C(-4+i,1,.42,rust);C(-4.4+i,1.5,.38,Y);C(4,.8,.25,rust);S('Còn '+(8-i)+' bước')},
()=>{B(0,0,8,2,D);pencil(-4,3-3*t,9,Y);R(4,-2,4,3,H);S('Hộp dài 8 cm · '+n)},
()=>{R(-5,-2,5,-2,W);F(3,j=>person(j*3-3,-2,[1.15,1.83,1.4][j]));R(-5,3-i*.16,5,3-i*.16,Y);S('Hạ thanh đo · '+n)},
()=>{B(0,1,8,.75,I);B(2-3*t,-1,6,.75,Y);R(-4,-2,-4,2,W);S('Dải xanh 8 · vàng 6')},
()=>{grid(5,4,j=>j<10?I:j<10+n?Y:D);S('10 + '+n+' = '+(10+n))},
()=>{F(n,j=>{x=[0,0,2,-2,0,0][j];y=[0,0,0,0,2,-2][j];z=[-2,2,0,0,0,0][j];box(x,y,z,x?.1:4,y?.1:4,z?.1:4,col[j])});S(n+' mặt · kéo để xem')},
()=>{F(2,j=>{x=j*5-2.5;tank(x,-1,4,3);T(x,-3,j?'Hộp':'Bóng')});C(-2.5,2.4-3.3*t,.61,Y);box(2.5,2.4-3.3*t,0,1.2,1.2,1.2,I);S('Cất đồ · '+n)},
()=>{F(n,j=>box(0,Math.floor(j/3)*1.7-.85,j%3*1.7-1.7,1.62,1.62,1.62,col[j]));S(n+' khối · xoay sang bên')},
()=>{C(-4,0,.85,H);C(4,0,.85,I);C(0,2.6-2.6*t,.85,Y);S('Đưa về cùng hàng · '+n)},
()=>{F(3,j=>{x=-4+j*2.2+3*t;cart(x,0);T(x,1,3-j)});A(-2,2,2,2,Y);S('Tàu sang phải · '+n)},
()=>{B(-1,0,6,.3,rust);dash(2,0,5,0,W);C(3,2.5-i,.39,Y);S(i<3?'Trên':'Dưới')},
()=>{box(0,0,0,2+4*t,2,2,I);S('Dài '+fmt(2+4*t)+' · rộng 2 · cao 2')},
()=>{F(n,j=>{x=j*1.58-4;C(x,1,.51,I);F(2,k=>R(x+k*.42-.21,.6,x+k*.42-.21,-.65,Y))});S(2*n+' chân')},
()=>{F(2,j=>{x=j*5-2.5;arc(x,0,2,0,2*PI,W);F(i,k=>C(x+cos(k*PI*.4),sin(k*PI*.4),.32,Y))});F(10-2*i,j=>C(j-4.5,3,.26,rust));S(i+' bánh mỗi đĩa')},
()=>{R(-3,-2,3,-2,W);R(3,-2,2,2,W);R(2,2,-2,2,W);R(-2,2,-2-t,2-4*t,Y);S(i===5?'Đã khép kín':'Đang nối cạnh cuối')},
()=>{B(0,-1,4,3,I);B(0,-1.5,1.2,2,rust,.28);x=2-1.5*t;P([[-2.5,x],[2.5,x],[0,x+2]],Y);S('Ghép mái · '+n)},
()=>{F(n,j=>tree(j*1.7-4.25,-1.5,2.5));R(-5,-1.5,5,-1.5,rust);S(n+' cây · '+i+' khoảng')},
()=>{R(-5,-1,5,1,W);C(-4,-.8,.24,I);C(4,.8,.24,I);C(0,3-3*t,.24,Y);S(i===5?'Thẳng hàng':'Điểm vàng chưa nằm trên thước')},
()=>{F(30,j=>R(j*.3-4.5,2*(1-t)*sin(j*PI/30),j*.3-4.2,2*(1-t)*sin((j+1)*PI/30),M));S('Kéo căng · '+n)},
()=>{R(-3,0,3,0,Y);dash(3,0,5,0,I);T(-3,-.6,'A');T(3,-.6,'B');C(i*1.6-3,0,.24,H);S(i<4?'Trên AB':'Ngoài AB')},
()=>{B(-1,-1,4,.52,rust);F(2,j=>B(j*4-3,-2,.5,2,D));B(-4.5+i*1.5,0,3,.95,M);S('Quan sát đuôi tàu · '+n)},
()=>{B(0,-2,7,.5,D);F(i,j=>box(j<3?j*1.8-1.8:(j-3)*1.8-.9,j<3?-1:.6,0,1.7,1.52,1.7,col[j]));S(i+' thùng')},
()=>{path([[-4,-2],[0,-2],[4,-2],[4,2],[0,2],[-4,2],[-4,-2]]);flower(0,0,.7);S(2*n+' m rào')},
()=>{axis(10);B(-2.4+.4*i,1,.8*i+.03,.6,I);S('Từ 2 tới '+(2+i))},
()=>{B(0,0,10,6,I,-.5);F(n,j=>box(j*1.5-3.75,0,0,1.43,3,.4,rust));S(n+' tấm')},
()=>{B(0,2,4,1.25,I);T(0,2,'10 000');F(i,j=>{B(j*2-4,-1,1.82,1.1,M);T(j*2-4,-1,'2 000')});S(i*2000+' đồng')},
()=>{F(i,j=>pencil(-3,j-2.5,6,col[j]));B(0,2.8,6,1.05,rust);T(0,2.8,(20-3*i)+' 000 đồng');S('Còn '+(20-3*i)+' nghìn đồng')},
()=>{F(2,j=>B(-4+j*1.8,0,1.6,1.6,I));F(4,j=>B(j*.48,0,.3,2,Y));F(n,j=>C(3+j%2,Math.floor(j/2)-1,.21,M));S('200 + 40 + '+n)},
()=>{digits(['520','502','250','052','025','205'][i]);S('Sắp xếp '+n)},
()=>{axis(10);F(2*i,j=>B(j*.8-3.6,.8,.76,.46,j%2?Y:M));S(i*2+' dm')},
()=>{tank(0,0,9,6);F(8,j=>C(j%4*2-3,Math.floor(j/4)*2-1,.37,Y));B(-4+3*t,-1,5.4,1.5,D,.75);S('Tám con trong bể · '+n)},
()=>{axis(10);F(i,j=>arc(-3.2+j*1.6,0,.8,0,PI,I));C(-4+1.6*i,.18,.22,Y);S('Vị trí '+2*i)},
()=>{F(2,j=>{x=j*5-2.5;tank(x,0,3,5);B(x,-2.4+.45*(j?i:5),2.8,.9*(j?i:5)+.01,I);T(x,3,(j?i:5)+' L')});S('Thêm vào xô phải · '+i)},
()=>{C(-4+3*t,0,1.1,Y);F(24,j=>quad([[j,-1],[j,1],[j+1,1],[j+1,-1]].map(([a,b])=>[2+1.2*cos(a*PI/12),b*1.7,1.2*sin(a*PI/12)]),I));F(2,j=>F(24,k=>{let p=a=>[2+1.2*cos(a*PI/12),j?1.7:-1.7,1.2*sin(a*PI/12)];quad([[2,j?1.7:-1.7,0],p(k),p(k+1),p(k+1)],M)}));S('Bóng lăn · trụ đứng · '+n)},
()=>{x=1-t;R(-3,-x,3,x,W);C(-3,1-x,.94,rust);F(i,j=>B(2+j*.5,.4+x,.46,.7,I));P([[-.7,-2],[.7,-2],[0,0]],Y);S(i+' quả 1 kg')},
()=>{F(14,j=>{x=j%7*1.4-4.2;y=1-Math.floor(j/7)*2;B(x,y,1.3,1.7,j===0||j===7?Y:D);T(x,y,j+3)});A(-4.2,2.8,-4.2,2.1-2*t,M,.3);S('Hai ngày cùng cột · '+n)},
()=>{F(6,j=>{B(j*1.6-4,0,1.45,2,j===i?Y:D);T(j*1.6-4,0,j<5?26+j:1)});S(i<5?'Tháng 4 · ngày '+(26+i):'Tháng 5 · ngày 1')},
()=>{x=[[-3,-2],[-2,-2],[-1,-2],[-1,-.5],[-1,1],[1,1],[3,1]];path(x);S([1,2,3.5,5,7,9][i]+' cm')},
()=>{poly([[-3,-2],[3,-2],[3-2*t,2],[-3,2-t]],M);C(3-2*t,2,.22,Y);S('Bốn cạnh · '+n)},
()=>{clock(9,i*3,0);arc(0,0,2.4,PI/2-i*PI/10,PI/2,Y);S('9 giờ '+3*i+' phút')},
()=>{axis(5);x=[0,1,2,3,2,1][i];C(x*1.6-4,1,.49,rust);R(-4,.3,-4+1.6*Math.min(i,3),.3,Y);if(i>3)R(.8,.6,x*1.6-4,.6,M);S('Đã bò '+i+' cm')},
()=>{R(-4,-1,4,1,I);T(-4,-1.6,'A');T(4,1.6,'B');C(-4+8*t,-1+2*t,.2,Y);S('Từ A đến B · '+n)}];observation="";scenes[g]();return out}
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
 try{for(let k of ['memo','guess'])$(k).value=localStorage.getItem('xr34-'+L.id+k)||''}catch{}
 $('check').onclick=()=>set('response',!$('guess').value?'Em hãy chọn một đáp án.':($('guess').value===L.yes?'Đúng rồi. ':'Em thử xem lại. ')+L.why)
 $('picks').replaceChildren();for(let k=1;k<=6;k++){let b=document.createElement('button');b.textContent='Bước '+k;b.onclick=()=>{$('layer').value=k;adjust()};$('picks').append(b)}
 set('challenge','Tìm bước có hình giống mẫu dưới đây. Chọn bước trên mô hình rồi đối chiếu.');target=2+L.id%5;preview=true;yaw=pitch=0;if(['L01-364','L01-367','L01-374','L02-070','L06-144','L08-220','L09-215','L08-023'].includes(L.code)){yaw=.52;pitch=.38}$('zoom').value=100;$('layer').value=target;draw();let c=document.createElement('canvas');c.width=480;c.height=345;c.getContext('2d').drawImage(cv,0,0,480,345);$('sample').src=c.toDataURL('image/webp');preview=false;reset();if(["L08-220","L09-215","L08-023","L01-364","L01-367","L01-374","L02-070","L06-144"].includes(L.code)){yaw=.52;pitch=.38;draw()}
 $('verify').onclick=()=>{stop();$('area').value=record();set('reply',+$('layer').value===target||cvMatches(c)?'Đúng hình mẫu. '+record():'Chưa khớp ở bước '+$('layer').value+'. Hãy nhìn chính diện rồi thử lại.')}
}
function cvMatches(c){let a=yaw,b=pitch,z=$('zoom').value;yaw=pitch=0;$('zoom').value=100;preview=true;draw();let d=c.cloneNode();d.getContext('2d').drawImage(cv,0,0,480,345);let ok=d.toDataURL()===c.toDataURL();preview=false;yaw=a;pitch=b;$('zoom').value=z;draw();return ok}
