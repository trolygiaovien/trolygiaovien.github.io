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
 
const clay='d67b51',grass='60b792',sand='e2bd78',sea='478bb8';
function slab(x,z,w,d,c,h=.2,y=-2){let old=out.length;box(x,y+h/2,z,w,h,d,c);if(y<=-2&&h<=.36&&pitch>=0)for(let k=old;k<out.length;k++)out[k].base=y< -2?-60:-40+12*h}
function land(c='528373'){slab(0,0,10,6,c,.3,-2.3)}
function drum(x,y,z,r,h,c,r2=r,m=20){F(m,j=>{let p=(k,b)=>[x+(b?r2:r)*cos(k*2*PI/m),y+b*h,z+(b?r2:r)*sin(k*2*PI/m)];quad([p(j,0),p(j+1,0),p(j+1,1),p(j,1)],c,.76+.18*sin(2*PI*j/m));quad([[x,y+h,z],p(j,1),p(j+1,1),[x,y+h,z]],c)})}
function roof(x,y,z,w,d,c=clay,h=.8){let p=(a,b)=>[x+a*w/2,y,z+b*d/2],u=(a,b)=>[x+a*w*.28,y+h,z+b*d*.08];for(let k of [-1,1]){quad([p(-1,k),p(1,k),u(1,k),u(-1,k)],c,k<0?.75:1);quad([p(k,-1),p(k,1),u(k,1),u(k,-1)],c,.68)}quad([u(-1,-1),u(-1,1),u(1,1),u(1,-1)],gold)}
function house(x,z,s=1,c=clay,y=-2){slab(x,z,2*s,1.65*s,sand,1.45*s,y);roof(x,y+1.45*s,z,2.55*s,2.1*s,c,.85*s);box(x,y+.56*s,z+.85*s,.56*s,1.12*s,.12*s,steel)}
function pine(x,z,h=2,y=-2){slab(x,z,.19,.19,rust,h*.64,y);drum(x,y+.35*h,z,.3*h,.75*h,grass,.02,8)}
function peak(x,z,h=3,r=2,c=grass){drum(x,-2,z,r,h,c,.09*r,8)}
function lake(x,z,w,d){slab(x,z,w,d,sea,.09)}
function boat(x,z,s=1){slab(x,z,2*s,.8*s,rust,.4*s,-1.84);box(x,-1.5+1*s,z,.08,2*s,.08,W);P([[x,-1.4],[x,-1.5+2*s],[x+s,-1.4]],Y,z)}
function tower(x,z,k,w=3,c=clay){F(k,j=>{let l=w*(1-.068*j);slab(x,z,l,l,c,.68,-2+.84*j);slab(x,z,l+.24,l+.24,sand,.16,-1.32+.84*j)})}
function field(x,z,w,d,k=5){slab(x,z,w,d,'8eac58',.15);F(k,j=>slab(x-w/2+w*(j+.5)/k,z,.08,d,Y,.23))}
function town(k,x=-3,z=0){F(k,j=>house(x+j%3*1.24,z+Math.floor(j/3)*1.55,.49,col[j%6]))}
function mist(x,y,z){F(3,j=>ball(x+j*.65-.65,y+.24*(j%2),z,.62,W))}
function ring(x,y,z,r,c){F(32,j=>{let p=(k,b)=>[x+(r+b)*cos(k*PI/16),y,z+(r+b)*sin(k*PI/16)];quad([p(j,0),p(j+1,0),p(j+1,.09),p(j,.09)],c)})}
function line3(a,b,c=Y,r=.07){let cnt=20;F(cnt,j=>{let q=a.map((u,k)=>u+(b[k]-u)*j/(cnt-1));box(...q,r*2,r*2,r*2,c)})}
function wall(x,z,w,h=1.4){slab(x,z,w,.42,D,h);F(Math.ceil(w),j=>slab(x-w/2+j+.36,z,.52,.44,W,.28,h-2))}
function lamp(x,z,h){drum(x,-2,z,.52,.38,I,.25);drum(x,-1.62,z,.2,h,W,.25);drum(x,-1.62+h,z,.3,.34,I,.76)}
function gate(x,z,h=2){F(2,j=>slab(x+j*2-1,z,.34,.38,rust,h));roof(x,h-2,z,3.1,1.4)}
function city(x,z,h,c=I){slab(x,z,1.15,1.1,c,h);F(Math.floor(h/.6),j=>box(x,-1.65+j*.6,z+.58,.8,.23,.08,Y))}
function note(s){S(s+' · '+n+'/6')}

function link(a,b,c=W,r=.05){let q=b.map((v,k)=>v-a[k]);let h=Math.hypot(...q);if(!h)return;let u=[-q[1],q[0],0],l=Math.hypot(...u);if(!l){u=[1,0,0];l=1}u=u.map(v=>v/l);let v=[-q[2]*u[1],q[2]*u[0],q[0]*u[1]-q[1]*u[0]].map(x=>x/h);let p=(a,j)=>a.map((x,k)=>x+r*(u[k]*cos(j*PI/3)+v[k]*sin(j*PI/3)));F(6,j=>quad([p(a,j),p(a,j+1),p(b,j+1),p(b,j)],c,.76+.18*sin(j)))}
function sph(p,r,c){ball(...p,r,c)}
function dot(x,y,c=Y){C(x,y,.16,c,.32)}
function axes(){R(-5,0,5,0,D,.03);R(0,-3,0,3,D,.03)}
function spring(a,b,y){F(28,j=>R(a+j*(b-a)/28,y+.34*sin(j*PI/2),a+(j+1)*(b-a)/28,y+.34*sin((j+1)*PI/2),I))}
function trail(f){F(i,j=>R(...f(j),...f(j+1),I,.04));dot(...f(i))}
function many(k,c=I){F(k,j=>C((j%8-3.5)*1.1,Math.floor(j/8)-2,.23,c))}
function pairAtoms(d,a=I,b=H){R(-d,0,d,0,W);C(-d,0,.7,a);C(d,0,.7,b)}
function cells(k,c=M){F(k,j=>{x=(j%5-2)*1.75;y=Math.floor(j/5)*1.7-2.5;B(x,y,1.65,1.62,c);C(x,y,.27,D,.4)})}
function globe(){C(0,0,2.86,I);arc(0,0,2.9,0,PI*2,W)}
function side(s){T(-3,3,s[0]);T(3,3,s[1])}

function beam(a,b,c){let v=a.map((x,k)=>b[k]-x),m=Math.hypot(...v);if(!m)return;let u=Math.hypot(v[0],v[1]),p=u?[-v[1]/u,v[0]/u,0]:[1,0,0],q=v.map((_,k)=>(v[(k+1)%3]*p[(k+2)%3]-v[(k+2)%3]*p[(k+1)%3])/m),pt=(x,j)=>x.map((y,k)=>y+.049*(p[k]*cos(j*PI/3)+q[k]*sin(j*PI/3)));F(6,j=>quad([pt(a,j),pt(b,j),pt(b,j+1),pt(a,j+1)],c,.8+.03*j))}

function row(a,y,c){F(a,k=>C((k-(a-1)/2)*.95,y,.32,c))}
function bundles(a,b){F(a,k=>{F(10,j=>B(k*.72-3.4,j*.32-1.45,.56,.29,M))});F(b,k=>B(2+k%3*.54,1-Math.floor(k/3)*.58,.46,.46,Y))}
function ruler(m,j,u){R(-3,-1,3,-1,W);F(m+1,k=>{x=-3+k*6/m;R(x,-1,x,-1.3,W);T(x,-1.7,k*u)});R(-3,-.65,-3+j*6/m,-.65,M,.11)}
function seq(a,b,n){F(a.length,k=>{x=k*1.2-3;B(x,1,1,1,I);T(x,1,a[k]);if(k<n){B(x,-1,1,1,M);T(x,-1,b[k]);R(x,-.4,x,.4,W)}})}
const scenes=[()=>{R(-3,0,3,0);C(-3,0,.18,I);C(3,0,.18,I);C(0,2-2*t,.2,H)},
()=>{B(0,1.5,3,1,M);T(0,1.5,'10 000');F(i,k=>{B(k*1.8-3.6,-1,1.65,.9,I);T(k*1.8-3.6,-1,'2 000')})},
()=>{B(0,1,6,.32,rust);for(let s of [-1,1])B(2.6*s,-.4,.28,2.8,rust);ruler(5,i,20)},
()=>{ruler(5,i,20);T(0,1,fmt(t)+' m')},
()=>{row(n,1,H);row(4,-1,I);T(0,0,n===4?'=':n>4?'>':'<')},
()=>{bundles(3,n)},
()=>{ruler(7,7,1);B(-3+12/7+3*i/7,0,6*i/7+.02,.3,Y);T(0,1,'Bắt đầu ở 2')},
()=>{x=-3+6*t;R(-5,-1,5,-1);arc(x,0,1,0,2*PI);R(x,0,x+sin(6*t),cos(6*t),M);dash(-3,0,3,0)},
()=>{box(2,-.6,0,1.6,1.6,1.6,Y);ball(-2+sin(i),-.6,2*cos(i),.8,M);box(0,-1.55,0,8,.3,6,D)},
()=>{F(24,k=>{let a=k*PI/12,b=a+PI/12,f=(u,y)=>[1.55*cos(u),y,1.55*sin(u)];quad([f(a,-1),f(b,-1),f(b,1),f(a,1)],I);for(let s of [-1,1]){y=s*(1+t);quad([[0,y,0],f(a,y),f(b,y),[0,y,0]],Y)}})},
()=>{row(4,1,Y);row(6,-1+t*1.35,M);T(0,-2,'4 + 6')},
()=>{F(3,k=>{x=(k-1)*2+(k===0?4:k===2?-4:0)*t;B(x,k===1?0:(k-1)*sin(PI*t),1.5,1.3,col[k]);T(x,k===1?0:(k-1)*sin(PI*t),[81,28,18][k])})},
()=>{x=28+i;bundles(Math.floor(x/10),x%10);T(0,2.6,'28 + '+i)},
()=>{let a=1-t;R(-3,-a,3,a);B(0,-1.2,.3,2.4,D);B(-3,.65-a,1.3,1.3,M);F(n,k=>C(2.45+k%3*.55,a+.32+.55*Math.floor(k/3),.26,Y))},
()=>{F(n,k=>{let p=[0,0,0],d=[2,2,2];p[k%3]=k<3?1:-1;d[k%3]=.04;box(...p,...d,col[k])})},
()=>{bundles(i===5?3:2,1+i);T(0,2.55,i===5?'21 + 15':'21 + '+i)},
()=>{bundles(6-i,4)},
()=>{T(0,1,'1'+'0'.repeat(n));F(n+1,k=>B(k-3,-.55,.85,.82,k===0?Y:D))},
()=>{F(60,k=>{x=k%10-.0-4.5;y=2.5-Math.floor(k/10);T(x,y,k+1);if(k===3+i*10)B(x,y,.9,.83,H)})},
()=>{grid(4,3,k=>k===3?Y:D);C((Math.min(3,i)-1.5)*1.65,(Math.max(0,i-3)-1)*1.65,.38,M,.4)},
()=>{F(n,k=>box(k%3*1.7-1.7,Math.floor(k/3)*1.5-1,0,1.5,1.42,1.4,rust));T(0,2,n+' × 2 kg')},
()=>{B(-1,-.5,1,3,M);B(1,-2+n*.38,1,n*.76,Y);R(-3,-2,3,-2)},
()=>{F(3,k=>{let w=[3,5,7][k];B(-3.5+w/2+(1-t)*(2-k),1.5-k*1.5,w,.58,[H,Y,M][k])});dash(-3.5,-2.4,-3.5,2.4)},
()=>{F(4,k=>{B(k*1.6-2.4,0,1.45,2,k===i%4?Y:D);C(i-2.5,-1.6,.1,M);T(k*1.6-2.4,0,String(995+i).padStart(4,'0')[k])})},
()=>{F(3,k=>{B((k-1)*(1.8+t),0,1.7,1.5,col[k]);T((k-1)*(1.8+t),0,[300,20,5][k])});T(0,2,'325')},
()=>{F(30,k=>C(k%6*1.3-3.25,Math.floor(k/6)-2,.23,k%6<n?col[k%6]:D))},
()=>{F(7,k=>{B(k*1.3-3.9,0,0+1.2,1.8,k===i?H:D);T(k*1.3-3.9,0,k+12)})},
()=>{arc(0,0,2.4,0,2*PI);F(n,k=>T(1.86*sin((k+1)*PI/6),1.86*cos((k+1)*PI/6),['I','II','III','IV','V','VI'][k]));A(0,0,1.3*sin(n*PI/6),1.3*cos(n*PI/6))},
()=>{grid(4,3,k=>k<7+i?M:D)},
()=>{F(7,k=>{let a=k*2*PI/7;C(3*sin(a),2*cos(a),.5,k===i?Y:D);T(3*sin(a),2*cos(a),k===6?'CN':'T'+(k+2))})},
()=>{arc(0,0,2.6,0,2*PI);F(12,k=>T(2.22*sin(k*PI/6),2.22*cos(k*PI/6),k||12));A(0,0,0,1.9,I);A(0,0,1.43*sin(n*PI/6),1.43*cos(n*PI/6),Y)},
()=>{ruler(6,6,1);C(-2,0,.23,M);C(-2+i,0,.23,H)},
()=>{F(n,k=>box(k%3*1.5-1.5,Math.floor(k/3)*1.5-.75,0,1.43,1.43,1.43,col[k]))},
()=>{F(60,k=>{let f=j=>[2.55*cos(j*PI/30),2.55*sin(j*PI/30)];P([[0,0],f(k),f(k+1)],k<10*n?(k<30?M:Y):D)});F(6,k=>R(0,0,2.55*cos(k*PI/3),2.55*sin(k*PI/3),W,.02))},
()=>{R(-4,0,4,0);F(6,k=>T(3.5-k*1.4,-.6,35-k*3));C(3.5-i*1.4,.3,.22,H)},
()=>{R(-4,0,4,0);R(0,-.5-2*t,0,.5+2*t,M);R(0,.45,.45,.45,W);R(.45,.45,.45,0,W)},
()=>{box(0,0,0,2,2,2,D);ball(1.6*sin(PI*t),0,1.6*cos(PI*t),.4,Y)},
()=>{clock(3,60*t);T(0,2.5,60*t+' phút')},
()=>{clock(24*t,0);T(0,-2.6,fmt(24*t)+' giờ đã qua')},
()=>{box(0,0,0,2+4*t,2,2,M)},
()=>{F(10,k=>{B(k-4.5,0,.9,1,k===5?H:D);T(k-4.5,0,k===5&&i<5?'?':k+1)});C(i-4.5,1,.25,Y)},
()=>{x=1-t;P([[-2-x,-1],[-2-x,1],[2-x,1]],I);P([[-2+x,-1],[2+x,-1],[2+x,1]],Y)},
()=>{B(-1.5,0,3,3,I);x=3*cos(PI*t);z=3*sin(PI*t)+.2;quad([[0,-1.5,.2],[x,-1.5,z],[x,1.5,z],[0,1.5,.2]],Y)},
()=>{ruler(10,i*2,1);T(0,1,i*2+' mm')},
()=>{R(0,-2,0,2,D,.2);R(0,-2,0,-1+3*t,H,.11,.3);C(0,-2,.35,H);T(1.5,-1+3*t,20+2*i+' °C')},
()=>{B(0,0,6,3,M);F(n,k=>B(k-.0-2.5,0,.5,2.7,'31764e'));poly([[-3,-1.5],[3,-1.5],[3,1.5],[-3,1.5]],W)},
()=>{poly([[0,2],[2,.5],[0,-2.6],[-2,.5]],M);R(0,2,0,-2.6);R(-2,.5,2,.5+1.4*(1-t),H)},
()=>{tank(0,0,3,4);B(0,-2+i*.35,2.9,.7*i+.001,I);F(5,k=>T(2.4,-1.3+.7*k,100*(k+1)));T(0,2.6,100*i+' ml')},
()=>{for(let s of [-1,1])R(-4,s,4,s,W);F(n,k=>B(k*1.4-3.5,0,.22,2.6,rust,-.3))},
()=>{let a=t*PI;poly([[-2,-1],[2,-1],[2,1],[-2,1]].map(([x,y])=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]),M);C(0,0,.14,Y);C(2*cos(a)-sin(a),2*sin(a)+cos(a),.18,H)},
()=>{B(0,1,8,.7,rust);B(0,-1,8,.65,H);F(6,k=>C(k-2.5,1-2*t,.14,I,.3))},
()=>{coil(0,0,7);mag(-3.2+.55*cos(i),0);A(0,-2,2.5*sin(i+.4),-2,Y)},
()=>{B(-1,0,2,1.3,D);T(-1,0,'CH₃');x=3-1.6*t;B(x,0,2.4,1.3,H);T(x,0,'COOH')},
()=>{R(-3,-2,-3,2.6);R(-3,-2,4,-2);R(-3,-2,-3+n,-2+.65*n,M);C(-3+n,-2+.65*n,.18,H);T(0,2.7,n+' V · '+fmt(n/2)+' A')},
()=>{for(let s of [-1,1]){R(-3,s,3,s,D);C(2,s,.36,s===1&&i>2?D:Y);C(-3+t*4,s,.12,s===1&&i>2?D:W,.4)}R(-3,-1,-3,1);R(3,-1,3,1)},
()=>{B(0,0,5,.72,D);coil(0,0,9);F(4,k=>B(3.9-1.2*t,k*.32-.5,.55,.12,W))},
()=>{T(-2,0,'CH₃–CH₂');T(0,0,'OH');x=4-2.4*t;C(x,0,.4,H);C(x+.4,.3,.22,W);C(x+.4,-.3,.22,W);dash(.4,0,x-.45,0,I)},
()=>{cart(-1+4*t,0);R(-4,-.6,4,-.6);F(12,k=>R(-4+k*(2+2*t)/12,k%2*.45,-4+(k+1)*(2+2*t)/12,(k+1)%2*.45,Y))},
()=>{plant(-1,-2,4-t,2*t);F(6-i,k=>C(k*.46-1.6,-2.5,.15,I))},
()=>{C(0,0,.57,Y);for(let s of [-1,1])P([[0,0],[3*s,1.9*cos(i)],[1.3*s,-.8]],I);C(.48,.47,.28,W)},
()=>{x=-2+4*t;F(24,k=>{let a=k*PI/12;R(x+1.5*cos(a),.8*sin(a),x+1.9*cos(a)+.15*sin(i+k),1.1*sin(a),M)});C(x,0,.46,Y)},
()=>{C(0,0,.64,D);T(0,0,'C');for(let s of [-1,1]){x=s*(3-1.7*t);C(x,0,.58,H);T(x,0,'O')}},
()=>{seq('ATGCCA','UACGGU',n)},
()=>{F(15,k=>B((k-7)*.6,0,.56,.8,k<7?H:k===7?M:I));T((i+1)*.6,1,8+i);A((i+1)*.6,1.9,(i+1)*.6,1.35)},
()=>{R(0,-2.5,0,2.5,W);x=1+2*t;A(-x,-1,-x,1,Y);A(x,-1,x,1,I);dash(-x,-1,x,-1)},
()=>{R(-4,-1.6,4,-1.6,W);dash(0,-1.6,0,2.7);x=.6+3*t;A(-x,2,0,-1.6,Y);A(0,-1.6,x,2,M)},
()=>{wave(.3+n*.33,3,0)},
()=>{B(0,-1.4,8,2.8,I,-1);B(0,1-2*t,2,2,rust);A(0,-2.6,0,-2.5+2*t,Y,.5)},
()=>{arc(0,0,2.4,0,2*PI);C(-.6,0,.74,'bd9bef');F(n,k=>C(1.73*sin(k),1.73*cos(k),.26,M))},
()=>{F(5,k=>{B(k-2,0,.8,5,k<3?I:M);if(k<3)C(k-2,-2+4*t,.19,W,.3)});T(-1,2.95,'Mạch gỗ')},
()=>{F(12,k=>{x=k%4-1.5;y=Math.floor(k/4)-1;C(x+(k%2?1:-1)*2*(1-t),y,.32,k%2?Y:I)})},
()=>{tank(0,0,4,3);F(i,k=>B(0,-1.22+.55*k,3.7,.51,M));T(0,-2.2,100+i*100+' g')},
()=>{arc(0,0,2,0,2*PI);A(0,0,1.7*sin(t*PI*2),1.7*cos(t*PI*2),H);T(0,-2.6,12*i+' s')},
()=>{for(let s of [-1,1]){B(s*1.6,-2+n*.32,.58,n*.64,s<0?I:Y);T(s*1.6,2.5,s<0?i*10+' °C':fmt(273.15+i*10)+' K')}},
()=>{R(0,-2.6,0,2.6,M);F(6,k=>{for(let s of [-1,1])R(0,k*.77-2,s*(2-1.8*t),k*.77-2+t*.72,M,.17)})},
()=>{plant(0,-2,3);flower(0,1,.93-.85*t);C(0,1,.2+.56*t,H,.85)},
()=>{B(0,0,6,2.6,M);B(0,0,1.5,2.6,D,.3);for(let s of [-1,1])B(1.88*s,0,2.16,2.5*t+.01,'483981',.32)},
()=>{R(0,-2.6,0,2.6,I,.13);F(5,k=>{y=k-2;R(-4,y,0,y,Y);R(0,y,3*t,y*(1-t),M)});T(3,-.5,'F')},
()=>{tank(0,-.5,4,3.5);B(0,-.95,3.9,2.5,I);B(0,2-1.8*t,.6,2.5,'9664be',.3);B(0,.82-1*t,.61,1.6*t+.01,H,.5)},
()=>{x=1.35+2*t;mag(x,0);B(-x,0,2.48,.83,I);B(-x+.62,0,1.24,.84,H,.3);T(-x+.62,0,'N');T(-x-.62,0,'S')},
()=>{B(-3,0,.5,3,D);F(30,k=>{let f=u=>[-3+6*u,2*cos(i*2.6)*(1-.85*t)*u*u];R(...f(k/30),...f((k+1)/30),I,.09)})},
()=>{B(-3,0,1.8,1,D);P([[-2.1,-.42],[-2.1,.42],[1+3*t,1+t],[1+3*t,-1-t]],Y)},
()=>{F(18,k=>{x=(k%6-2.5)*(1.5-.5*t);y=(Math.floor(k/6)-1)*(1.85-.85*t);B(x,y,.95,.94,M);C(x,y,.2,D,.3)})},
()=>{F(5,k=>arc(0,0,.48+k*.49,0,PI*2,k<i?M:D));T(0,3,['Tế bào','Mô','Cơ quan','Hệ cơ quan','Cơ thể','Từ nhỏ tới lớn'][i])},
()=>{for(let s of [-1,1]){B(0,s,7,.6,D);x=n*(s<0?.32:1.08);B(-3.5+x/2,s,x,.6,H,.3);T(0,s*1.7,s<0?'Gỗ':'Đồng')}},
()=>{R(-4,0,0,0);for(let s of [-1,1]){R(0,0,3,s*2,M);T(3.5,s*2,s<0?'2 A':'3 A');C(3*t,2*s*t,.14,Y)}T(-3,.6,'? A')},
()=>{R(-4,0,4,0);B(-2,0,1,.8,M);B(1,0,2,.8,H);T(-2,1,'2 V');T(1,1,'4 V');C(-4+8*t,0,.18,Y,.35)},
()=>{arc(0,0,2.3,0,2*PI,I);R(1.6,-1.6,3,-3,D,.2);x=.3+t;R(-x,-x,0,x,Y);R(0,x,x,-x,Y);R(-x/2,0,x/2,0,Y)},
()=>{F(n,k=>B(Math.floor(k/2)*2-2+k%2*.5,0,.32,3.8-Math.floor(k/2),k%2?I:H))},
()=>{for(let s of [-1,1])B(s*2,0,3.35,.9,M);F(5,k=>C(.16*sin(k),-2.4+k*.36+3.4*t,.13,I))},
()=>{B(0,0,2,4.6,M);C(.5,2-4*t,.2,Y,.4);C(-.5,-2+4*t,.2,I,.4);T(0,2.85,'Lá');T(0,-2.8,'Rễ')},
()=>{C(0,0,1.5+.05*i,['67b56c','a6bf56','d4ab41','ea9242','ed7141','db4e39'][i]);F(8,k=>C(.92*cos(k*.785),.92*sin(k*.785),.12,Y,2))},
()=>{R(0,-2.6,0,2.6,M);F(6,k=>{for(let s of [-1,1]){R(0,k*.76-2,s*1.9,k*.76-1.45,M,.24);if(k<n)C(s,k*.76-1.73,.13,rust,.4)}})},
()=>{box(0,0,0,.3,.7+n*.55,2,I);A(0,0,-.5-n*.5,0,H,.4);A(0,1,3,1,Y,.4)},
()=>{tank(0,0,4,5);B(0,-1,3.85,2.9,I);B(0,.85,3.85,.8,Y);F(15,k=>C(k%5*.64-1.3,(-2+Math.floor(k/5))*(1-t)+.87*t,.13,Y,.35))},
()=>{poly([[-1,1],[-3,1],[-3,-1],[3,-1],[3,1],[1,1]],D);R(-1,1,1,1+1.5*(1-t),M);C(0,-1,.54,i===5?Y:D);B(-3,0,.54,1,H)},
()=>{tank(0,1,4,2);F(n,k=>C(k*.54-1.4,-.6,.27,H));F(3,k=>A(k-1,-1.8,k-1,-.9,Y))},
()=>{B(0,0,5,.54,D);B(-2.6,0,.2,1.35,D);F(i*5,k=>C(2*sin(7*k),.2*cos(k),.13,rust,.38))},
()=>{tank(0,0,5,4);F(25,k=>C((k%5-2)*.75+.29*t*sin(k),-1.6+Math.floor(k/5)*(.78-.33*t)+.13*t*cos(k),.21,I))},
()=>{C(0,0,.55,rust);R(0,0,.6*t,-2*t,W,.1);if(i>1)plant(0,0,.58*(i-1))},
()=>{flower(0,0,1.4-t);F(5,k=>ball(.55*cos(k*1.26),.55*sin(k*1.26),1,.08+.18*t,Y))},
()=>{river(t*7);fan(0,0,2.3,-i*.7,8,Y);A(-4,-2,-2,-2,W)},
()=>{B(-2,-.4,3,2.5,rust);P([[-4,.85],[-2,2.3],[0,.85]],Y);tank(2,-1,2,1);B(2,-1.45+t*.4,1.93,.8*t+.02,I)},
()=>{B(3,0,4,5,I);person(-2,-1);F(n,k=>B(.45,k*.86-2.15,.6,.18,rust));R(.45,-2.5,.45,2.5,W)},
()=>{tank(0,0,4,4);F(n*3,k=>box(k%3-1,Math.floor(k/3)*.6-1.66,0,.93,.54,.8,col[k%6]))},
()=>{F(3,k=>tree(k-1,-2,3.6));A(-4,1,-2,1,I);A(2,1,4-1.5*t,1,I);F(n,k=>C(-4+.32*k,0,.09,W))},
()=>{tree(0,-2.6,5);F(n,k=>R(-.6,1-.07*k,.6,1-.07*k,rust,.055,1.8));C(0,1.2,.24,W,1.85)},
()=>{person(0,-2,1+.14*i);R(-2,-2,-2,2.6,W);F(6,k=>R(-2,-2+k*.8,-1.6,-2+k*.8,I))},
()=>{B(0,0,5-t,2-t,rust);F(6-i,k=>C(k*.68-1.7,0,.16,I,.4));A(0,1.1,0,2.3,W)},
()=>{sun(-3,2);plant(1,-2,3);C(-2.3+3*t,1.6-1.25*t,.16,Y)},
()=>{plant(0,-2,3.8);T(-4+3*t,1,'O₂');T(1+3*t,-1,'CO₂');C(3,2,.48,W);C(-4+3*t,.5,.1,I)},
()=>{F(30,k=>{let f=u=>[-3+u*(6-3*t),.5*sin(PI*u)];R(...f(k/30),...f((k+1)/30),Y)});C(-3,0,.15,W);C(3-3*t,0,.15,W)},
()=>{for(let s of [-1,1]){tank(2*s,0,2.35,3);B(2*s,-.35,2.15,2.2,H);T(2*s,2,80-i*(s<0?6:2)+' °C')}for(let s of [-1,1])B(2+s*1.36,0,.28,3,I);C(-2,1.1-2*t,.17,Y,.6)},
()=>{F(3,k=>{for(let s of [-1,1])B((k-1)*2,1.35*s+(k===1?1.6*(1-t):0),.24,2.35,D)});R(-4,0,i===5?4:0,0,Y)},
()=>{y=1+2*t;sun(-2,y);R(-4,-1,4,-1,W);R(0,-1,0,0,M,.14);R(0,-1,2/y,-1,D,.14);dash(-2,y,2/y,-1,Y)},
()=>{river();x=-3+6*t;cloud(x,2);tree(3,-1,2);if(i>2)F(5,k=>R(x-1+.44*k,1,x-1+.44*k,1-.55*(i-2),I))},
()=>{sun(-1,1);cloud(1-t,.8);F(i,k=>R(k*.5-1,-.1,k*.5-1.3,-1.2,I))},
()=>{R(-2,-2,-2,2,W);F(6,k=>R(-2+k*.6*t,2-k*.57*(1-t),-2+(k+1)*.6*t,2-(k+1)*.57*(1-t),k%2?H:W,.27-.024*k))},
()=>{T(-3,0,'Lá cây');T(0,0,'Sâu');T(3,0,'Chim');A(-2.2,0,-.7,0);A(.7,0,2.2,0);C(-3+6*t,1,.23,M)},
()=>{tank(0,0,4,5);y=2-2.4*t;B(0,y,3.9,.2,D);F(16,k=>C(k%4-1.5,-2.3+(Math.floor(k/4)+.25)*(y+2.3)/4,.12,I))},
()=>{B(0,-1.5,8,3,I,-1);y=2.7-2*t;B(0,y,3,.2,W);for(let s of [-1,1])B(s*1.5,y-1.2,.15,2.4,W);B(0,y-1,2.84,1.9,D)},
()=>{flower(-2,0,.95);flower(2,0,.95);ball(-2+4*t,1.8*sin(PI*t),1,.18,Y)},
()=>{fan(0,.4,2.35,i*.66,3,W);F(3,k=>A(-4,k-1,-3+t,k-1,I))},
()=>{if(i<3)sun(-3,2);B(0,0,3,1,D);F(i<3?n:6-i,k=>B(k-.98,0,.87,.84,M));C(3,1,.64,i<3?D:Y)},
()=>{F(15,k=>C(k%5*1.3-2.6,Math.floor(k/5)*1.3-1.3,.61,rust));F(n,k=>C(k%3*1.3-1.95,Math.floor(k/3)*1.3-.65,.22,I))},
()=>{P([[-2,0],[0,.53],[2,0],[0,-.1]],W);A(0,0,-.6-2*t,0,H);A(0,0,0,.8+1.8*t,M);T(0,2.98,'Lực nâng')},
()=>{for(let s of [-1,1]){C(s*3,0,.33,I);R(s*3,0,s*3,-2,D)}x=-3+6*t;arc(x,0,.6,-1.4,1.4,Y);T(0,1.6,i*2+' ms')},
()=>{R(-4,-1,4,-1);x=1+t*2;box(0,-1+1.5/x,0,x,3/x,1,M);A(0,-1,-2,-1,H,.6)},
()=>{for(let s of [-1,1]){x=s*(3.7-t);C(x,0,.6,s<0?H:I);T(x,0,s<0?'+':'−');A(x-s*.7,0,x-s*(1+t),0,Y)}},
()=>{R(-4,-1,4,-1,W);arc(0,0,1,0,2*PI,I);R(0,0,sin(i),cos(i),I);A(0,-.9,2,-.9,M);A(0,-1.4,-2,-1.4,H)},
()=>{B(0,1,1.55,1.55,M);A(0,1,0,1-.56*n,Y,.4);T(2,1,n+' kg');T(2,-1,10*n+' N')},
()=>{x=1+2*t;for(let s of [-1,1])A(0,0,s*x,1.4,I);A(0,0,0,-2.8,H);C(0,0,.24,Y)},
()=>{wave(.84,2,0);R(-3,1.5,-3+4*t,1.5,Y);T(-1,2.1,fmt(4*t)+' m')},
()=>{F(80,k=>{let f=u=>[-4+8*u,sin(n*PI*u)];R(...f(k/80),...f((k+1)/80),M)});F(n+1,k=>C(-4+8*k/n,0,.1,Y))},
()=>{B(0,0,1,1,W);A(0,0,-2.1,0,H,.4);A(0,0,.7*n,0,M,.4);T(0,1.6,'← 3 N     '+n+' N →')},
()=>{x=-2+4*t;cart(x,0);for(let s of [-1,1])A(x,.7,x+1.6*s,.7,s<0?Y:I)},
()=>{A(-3,1,0,1,M);A(0,1,i,1,Y);A(-3,-1,i,-1,W);T(0,-1.6,3+i+' N')},
()=>{A(-2,-1,2,-1,M);A(2,-1,0,2,Y);A(0,2,-2*t,2-3*t,H)},
()=>{R(-3,-2,-3,2,W);C(-3,1,.23,H);F(3,k=>arc(-3,1,.45+.73*k+t,-1.1,.67,I))},
()=>{C(-2,0,1,H);B(3,0,.4,3,I);F(4,k=>A(-.7,k*.55-.84,.1+2.5*t,k*.55-.84,Y))},
()=>{wave(1,n,0);T(0,2,n+' chu kì trên cùng đoạn')},
()=>{x=-3+6*sin(PI*t);cart(x,0);R(-4,-.65,4,-.65);T(-3,-1.3,'Gốc')},
()=>{R(0,0,0,2.7,W);C(0,0,.41,I);for(let s of [-1,1])A(0,0,0,s*(1+.25*i),s>0?M:H,.55)},
()=>{cart(-3+6*t*t,1);cart(-3+3*t*t,-1);B(-3+3*t*t,-.5,1,.42,rust)},
()=>{for(let s of [-1,1]){x=s*(1.4+t);B(x,0,2,.76,I);R(0,0,x,0,Y);T(x,1,n+' N')}},
()=>{mag(-3+t,0);B(3-t,0,2,.75,D);A(-1,1,-.2,1,H);A(1,1,.2,1,M)},
()=>{x=3.7*sin(.63*cos(PI*t));y=2.2-3.7*cos(.63*cos(PI*t));for(let s of [-1,1])beam([0,2.2,s*.65],[x,y,s*.65],I);box(x,y,0,.85,.2,1.5,rust)},
()=>{x=3*sin(.7*t);y=2-3*cos(.7*t);R(0,2,x,y);C(x,y,.31,H);A(x,y,x+2*t,y,I);A(x,y,x,y-1.3,W)},
()=>{R(-4,0,4,0,W,.14);P([[-.5,-1],[0,0],[.5,-1]],I);A(n*.62,2,n*.62,0,H);T(0,-2,n+' N·m')},
()=>{F(5,k=>{let a=k===0?Math.min(0,t-.5):k===4?Math.max(0,t-.5):0;x=k-2+3*sin(a);y=2-3*cos(a);R(k-2,2,x,y,W);C(x,y,.5,I)})},
()=>{tank(0,0,5,4);B(0,-.3,4.9,3.3,I);F(24,k=>C(2*sin(k),-1.4+t*2.4*(1+cos(k))/2,.14,rust,.3))},
()=>{tank(0,.7,3,3);B(0,-.78+.7*(1-t),2.9,1.4*(1-t)+.01,I);B(0,1.16-1.4*t,2.9,1,Y);B(0,-2.45+.5*t,2,1*t+.01,I)},
()=>{F(3,k=>C(k*1.3-1.3,0,.51,k<2?D:H));F(n,k=>C(k*.79-1.96,1.3,.24,W));T(0,-1.6,'2 C · '+n+' H · 1 O')},
()=>{T(0,2,'C₂H₆O');F(3,k=>{C(k*1.4-1.4,.75,.52,k===2?H:D);C(k*1.4-1.4,-.3-1.5*t,.52,k===1?H:D)});T(0,-2.8,'Khung C và O')},
()=>{x=3-2*t;C(-x,0,.72,M);C(x,0,1.14,I);T(-x,0,'Na⁺');T(x,0,'Cl⁻')},
()=>{for(let s of [-1,1]){x=s*(2.85-2*t);arc(x,0,1.25,0,2*PI,I);T(x,0,'H');C(x-s*.85,s*.19,.11,Y)}},
()=>{F(3,k=>{x=k*3-3;for(let s of [-1,1])C(x,s*(.4+.19*k)+t*.7,.4+.19*k,col[k]);T(x,-2,['Cl₂','Br₂','I₂'][k]);B(x,2,.46+.4*k,.17+.14*t,Y)})},
()=>{C(-2,0,.53,H);C(-1.3,0,.25,W);C(-2.3,.7,.25,W);x=3-2*t;C(x,0,.53,H);C(x+.43,.61,.25,W);C(x+.43,-.61,.25,W);dash(-1,0,x-.55,0,Y)},
()=>{tank(0,0,4,4);B(0,-.4,3.94,3,['98becf','82beda','58b3dd','419fd4','378cd4','2680c7'][i]);F(5-i,k=>C(k*.53-1,-1.61,.24,'222832',.4))},
()=>{C(0,0,.6,Y);F(4,k=>{x=1.42*cos(k*PI/2);y=1.42*sin(k*PI/2);R(0,0,x,y,W);C(x,y,.43,H);if(k%2===0)C(x*(2-.45*t),0,.24,W)})},
()=>{P([[-4,-2],[-.6,.63],[.6,.63],[4,-2]],rust);F(n,k=>C(.26*sin(k)+t*k*.34,.9+k*.37,.25,D));T(-2,2,'SO₂')},
()=>{F(12,k=>{x=k%4*.85-3.8;y=Math.floor(k/4)-1;C(x,y,.27,Y);C(x+5.3+t*y*.55,y,.27,Y)})},
()=>{R(-4,-2,4,-2,D);T(-3+2*t,1,'NH₃');T(3-2*t,1,'HCl');F(i*4,k=>C(.7*sin(k*7),-.6+.78*cos(k),.18,W))},
()=>{tank(0,0,4,5);tank(0,0,3,4);B(0,-.8,2.92,2.3,I);F(n,k=>C(.56*sin(k),.52+.42*k,.09,W))},
()=>{C(0,0,.36,H);for(let r of [1,2.4]){arc(0,0,r,0,2*PI,D);let m=r===1?2:5;F(m,k=>C(r*cos(k*2*PI/m+t),r*sin(k*2*PI/m+t),.15,Y))}},
()=>{B(0,0,3.5,3.5,D);A(-.7,-1,-.7,1,Y,.3);A(.7,1,.7,1-2*t,I,.3)},
()=>{arc(0,0,2.6,0,2*PI,I);F(12,k=>C((2-1.7*t)*sin(k*2),(2-1.7*t)*cos(k*2),.18,H));T(0,-3,'Minh họa sự tập trung khối lượng')},
()=>{F(8,k=>C(k%4*.7-3,Math.floor(k/4)*.7,.28,H));F(10,k=>C(k%5*.7+.5,Math.floor(k/5)*.7,.28,k>=8?Y:I));T(0,-1.4,'8 p + 10 n');R(-3,-.8,-3+6*t,-.8,Y)},
()=>{row(6,.6,H);row(n,-.6,I);T(0,2,'A = 6 + '+n)},
()=>{B(0,-1.5,8,1,D);arc(0,-1,2.4,0,PI,I);C(0,-.9+1.6*t,.26,rust);T(0,.9+1.1*t,'Fe²⁺');C(2*t,-1.4,.12,Y,.4)},
()=>{A(-3,1,3,1,M);A(3,-1,-3,-1,Y);C(-3+6*t,1,.23,W);C(3-6*t,-1,.23,W)},
()=>{C(0,0,.5,I);F(3,k=>{x=1.7*cos(k*2*PI/3);y=1.7*sin(k*2*PI/3);R(0,0,x,y);C(x,y,.46,H)});C(3.6-1.16*t,0,.28,W)},
()=>{row(6,1,H);row(6,-1,H);F(n,k=>C(k*.95-2.375,0,.2,I));T(0,2,"6 proton ở mỗi hàng đỏ")},
()=>{F(n,k=>{C(k*1.4-3.5,0,.56,col[k]);T(k*1.4-3.5,0,['Gly','Ala','Ser','Val','Leu','Gly'][k])})},
()=>{for(let s of [-1,1]){C(s,0,.47,D);R(-1,s*.15,1,s*.15,Y);for(let v of [-1,1]){x=s*(2.8-.8*t);R(s,0,x,v*1.2,W);C(x,v*1.2,.27,W)}}},
()=>{for(let s of [-1,1])C(s*1.15,0,.66+.47*t,H);R(0,2.5,0,.5,W);A(0,3,0,1.3,I)},
()=>{for(let s of [-1,1]){C(1.6*s,1.4,.62,rust);R(1.6*s,1.4,0,-1.4,I);C(1.6*s*(1-t),1.4-2.8*t,.13,Y,.7)}C(0,-1.55,.63,M)},
()=>{F(6,k=>B(k-2.5,-1.5,.65,1.5,W));person(-4+1.5*t,-.6,.78);B(3,1,.85,2,D);C(3,1.48,.29,H,.35)},
()=>{B(0,1.35,3,1,I);T(0,1.35,'10 000');F(i,k=>{B(k*1.8-3.6,-1,1.64,.86,Y);T(k*1.8-3.6,-1,'1 000')})},
()=>{person(0,-2,1.7);R(.85,.72,0,1.4,I);C(.85*(1-t),.72+.68*t,.15,H,.75)},
()=>{R(0,2,0,-.6,I,.25);C(.55,-1,.91,rust);C(0,2-2.9*t,.19,Y,1);T(2.6,-1,'Dạ dày')},
()=>{C(-2.5,1.3,.73,W);F(4*n,k=>C(3.9*sin(k*7.1),2.5*cos(k*2.48),.08,Y))},
()=>{arc(0,0,2.3,0,2*PI);T(0,2.8,'Bắc');T(0,-2.8,'Nam');x=1.8*sin(1.6*(1-t));y=1.8*cos(1.6*(1-t));A(0,0,x,y,H);R(0,0,-x,-y,W)},
()=>{sun(-3.4+6.8*t,-1+3*sin(PI*t));R(-4,-1.65,4,-1.65,M);T(-3,-2.25,'Đông');T(3,-2.25,'Tây')},
()=>{T(0,2.6,'Bắc');T(0,-2.6,'Nam');T(-3,0,'Tây');T(3,0,'Đông');A(0,0,2*sin((1-t)*PI),2*cos((1-t)*PI),Y)},
()=>{F(6,k=>B(k*1.3-3.25,-2+.35*k,1.26,.5+.7*k,rust));B(0,-2.4+.31*n,8,.62*n,I,.4)},
()=>{river();F(5-i,k=>B(k-2,-2.3,.54,.25,H,.3));tank(3,0,2,2);F(i,k=>B(3,-.8+.32*k,.68,.28,H))},
()=>{C(0,0,2.45,I);F(n,k=>R(-2.2,-.85+.34*k,2.2,-.85+.34*k,Y,.15,2.6));T(0,0,'Xích đạo')},
()=>{P([[-1,0],[-3,1],[-3,-1]],I);F(6,k=>F(3,j=>C(k*.52-1,j*.55-.55,.39,k<n?M:D)));C(2.2,0,.78,I);C(2.44,.22,.13,D,.8)},
()=>{C(0,0,1.15,rust);for(let s of [-1,1]){F(4,k=>{R(.8*s,.6-k*.45,2*s,1-k*.65,H);R(2*s,1-k*.65,(2.46+.24*sin(i+k))*s,.35-k*.65,H)});R(.5*s,.7,1.6*s,2,Y);C(1.6*s,2,.36,Y)}},
()=>{R(0,-2.6,0,2.6,W);F(3*n,k=>{for(let s of [-1,1])R(0,-1.6+.2*k,s*(1.4-.003*k*k),-.85+.2*k,I,.075)})},
()=>{B(0,0,7,.65+.23*sin(i*1.9),H);F(5,k=>C((k*1.4+t*5)%7-3.5,0,.14,W,.6))},
()=>{person(0,-2,1.7);C(0,1.4,.33,H,.64);R(.85,.72,1.65,.4+1.4*t,Y)},
()=>{plant(0,-2,3);sun(3,2);F(n,k=>C(2.5-.4*k,1.55-.2*k,.11,Y));C(.3,-.4,.34,H,.3)},
()=>{B(0,-1.5,7,2.6,rust,-.4);plant(0,-.2,2.7);F(n,k=>R(0,-.2,(k-2.5)*.79,-1.9+.4*sin(k),W))},
()=>{tree(-2,-2,3.5);R(2,-2,2,2.6,rust,.12);F(8*n,k=>{let f=j=>[2+.47*cos(j*.37),-2+j*.09,.47*sin(j*.37)];beam(f(k),f(k+1),M)})},
()=>{P([[0,-2.4],[-2,.4],[0,2.6],[2,.4]],M);R(0,-2.6,0,2.5,W,.05,.25);F(n,k=>{for(let s of [-1,1])R(0,-1.6+k*.62,s*(1.63-.32*Math.abs(k-2)),k*.62-.84,W,.04,.25)})},
()=>{F(n,k=>C(1.24*cos(k*PI/3),1.24*sin(k*PI/3),.76,H));C(0,0,.66,Y,.64)},
()=>{F(n,k=>{x=3.3*cos(k*PI/3);y=2.47*sin(k*PI/3);R(0,0,x,y,col[k]);B(x,y,1.65,.76,col[k]);T(x,y,k+1)});B(0,0,2,.84,D);T(0,0,'Chủ đề')},
()=>{F(40,k=>{let f=u=>[-4+8*u,-1-u+(4-2*t)*sin(PI*u)];R(...f(k/40),...f((k+1)/40),M)});T(0,3,'Năng lượng')}];observation="";scenes[g]();if(!observation)observation='Mốc '+n+' / 6 · '+L.title;return out}
function draw(){
 let W=cv.width,H=cv.height,ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch),m=H*1.09;
 const proj=([x,y,z])=>[W/2+m*(x*ca-z*sa),H/2-m*(y*cb-(x*sa+z*ca)*sb),y*sb+(x*sa+z*ca)*cb];
 ctx.clearRect(0,0,W,H);
 let list=faces().map(f=>{let q=f.pts.map(proj);return {q,c:'rgb('+f.rgb.join(',')+')',d:q.reduce((s,p)=>s+p[2],0)+(f.base||0)}});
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
 set('grade','Lớp '+L.grade+' • '+L.group+' • '+L.code);set('name',L.title);set('goal',L.english+' · Hình minh họa quy ước, không dùng để đo thực tế.');set('question','Điền vào chỗ trống. '+L.question);set('why',L.why);set('line',L.english);set('tip','Chạy mẫu hoặc chọn từng bước. Lưu A và B để so sánh. Kéo hình để đổi góc nhìn.');
 $('layer').max=6;$('answer').open=$('reveal').checked=false;$('clear').click();logs.clear();for(let k of ['log','reply','response','memo','area']){$(k).value='';set(k,'')}
 $('guess').replaceChildren(new Option('Chọn dự đoán',''));for(let s of (L.id%2?[L.yes,L.no]:[L.no,L.yes]))$('guess').add(new Option(s,s));
 try{for(let k of ['memo','guess'])$(k).value=localStorage.getItem('xr43-'+L.id+k)||''}catch{}
 $('check').onclick=()=>set('response',!$('guess').value?'Em hãy chọn một đáp án.':($('guess').value===L.yes?'Đúng rồi. ':'Em thử xem lại. ')+L.why)
 $('picks').replaceChildren();for(let k=1;k<=6;k++){let b=document.createElement('button');b.textContent='Bước '+k;b.onclick=()=>{$('layer').value=k;adjust()};$('picks').append(b)}
 set('challenge','Tìm bước có hình giống mẫu dưới đây. Chọn bước trên mô hình rồi đối chiếu.');target=2+L.id%5;preview=true;yaw=[8,9,14,32,36,39,42,79,124].includes(L.g)?.42:0;pitch=yaw?.44:0;$('zoom').value=100;$('layer').value=target;draw();let c=document.createElement('canvas');c.width=480;c.height=345;c.getContext('2d').drawImage(cv,0,0,480,345);$('sample').src=c.toDataURL('image/webp');preview=false;reset();yaw=[8,9,14,32,36,39,42,79,124].includes(L.g)?.42:0;pitch=yaw?.44:0;
 $('verify').onclick=()=>{stop();$('area').value=record();set('reply',+$('layer').value===target||cvMatches(c)?'Đúng hình mẫu. '+record():'Chưa khớp ở bước '+$('layer').value+'. Hãy nhìn chính diện rồi thử lại.')}
}
function cvMatches(c){let a=yaw,b=pitch,z=$('zoom').value;yaw=[8,9,14,32,36,39,42,79,124].includes(L.g)?.42:0;pitch=yaw?.44:0;$('zoom').value=100;preview=true;draw();let d=c.cloneNode();d.getContext('2d').drawImage(cv,0,0,480,345);let ok=d.toDataURL()===c.toDataURL();preview=false;yaw=a;pitch=b;$('zoom').value=z;draw();return ok}
