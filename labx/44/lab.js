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
function terrain(x,h,c){box(x,-2+h/2,0,.99,h,2.5,c)}
function fish(x,y){P([[x-.4,y],[x-1,y+.45],[x-1,y-.45]],Y);C(x,y,.54,M);C(x+.22,y+.14,.085,D,.63)}
function house(x,y){B(x,y,1.7,1.5,rust);P([[x-1,y+.75],[x,y+1.45],[x+1,y+.75]],H);B(x,y-.31,.45,.85,D,.3)}
const scenes=[()=>{F(24,k=>ball(k%6-2.5,Math.floor(k/6)-1.5,0,.47,rust));F(n*2,k=>C(k%4-2,1-Math.floor(k/4),.18,I,.45));S(n*2+' giọt nước minh họa')},
()=>{tank(0,0,5,4);B(0,-2+.29*n,4.9,.58*n,I);A(-4,2,-2,1,M);A(2,-1,4,-1,W)},
()=>{river();cloud(0,2);F(6,k=>C(k-2.5,-1.5+t*3,.13,I))},
()=>{box(-3,0,0,2,2,2,D);R(-3,-1,3,-1,W);cart(-2+t*4,-.45);B(4,0,1.8,4,I)},
()=>{B(-2.5,-1.5,4,1,I);B(2,-1,5,2,rust);cloud(-3+6*t,1.8);tree(3,0,1.4)},
()=>{bars([22,26,19,24,23,28].slice(0,n),.14);S('Nhiệt độ ví dụ trong '+n+' ngày · °C')},
()=>{F(8,k=>terrain(k-3.5,[4,4,4.4,3,2,1,1,.65][k],k===7?I:M));C(i-2.5,[2.4,2.8,1.5,.5,-.5,-.5][i],.18,Y,1.8)},
()=>{B(0,0,7,4,M);B(3,0,3,4,I,.3);F(n,k=>P([[-4,k*.68-2],[-4,k*.68-1.3],[1-k%2,k*.68-1.7]],rust,.4))},
()=>{B(0,-1.7,9,1,M);B(0,-1.35+.17*n,4,.34*n,I,.3);for(let s of [-1,1])B(2.3*s,-.3,.56,2.7,rust,.4)},
()=>{river();F(24,k=>ball((k%8-3.5)*.8,-1.45+.22*Math.floor(k/8)+(1-t)*(.5+sin(k)),.45,.12,rust))},
()=>{F(9,k=>{x=k*.9-3.6;y=1.7-.17*x*x;B(x,-1.5+y/2,.91,2+y,rust);if(k<=n)C(x,y-.35,.45,M)})},
()=>{river(t);x=-3+6*t;B(x,-1,2,.5,rust);R(x,-1,x,2,W);P([[x,2],[x,-.45],[x+1.2,-.45]],Y)},
()=>{B(-3,0,1,5,I);F(n,k=>B(-.3,k*.8-2,4.6,.23,I));F(5,k=>B(3,k-2,1.7,.85,M))},
()=>{sun(0,0);arc(0,0,2.5,0,2*PI,D);ball(2.5*cos(i),2.5*sin(i),0,.28,I)},
()=>{F(10,k=>person(k*.72-3.3,-1,.56));F(i,k=>C(k-2,1.5,.21,Y));S('Mỗi người vẽ tượng trưng 10 dân · mỗi chấm thêm 1 dân · tổng '+(100+i))},
()=>{B(0,0,6,4,D);F(n*3,k=>C(k%6-2.5,Math.floor(k/6)-1,.2,Y,.4));S('Diện tích 3 km² · '+n+' người/km²')},
()=>{F(4,k=>B(0,k-1.5,7,.95,[D,rust,M,I][k]));F(n,k=>C(1+.38*cos(k),-.5+.35*sin(k),.18,Y,.5))},
()=>{R(-4,0,4,0,I,.21);for(let s of [-1,1]){R(-3,2*s,0,0,I,.09);C(-3+4*t,2*s*Math.max(0,1-1.34*t),.14,Y,.4)}},
()=>{P([[-4,-2],[0,2.5],[4,-2]],D);C(-4+4*t,-2+4.5*t,.19,H,.3);S(i*400+' m · '+fmt(28-2.4*i)+' °C')},
()=>{B(-2,0,4,4,I);B(2,0,4,4,M);F(3,k=>A(-2*cos(PI*t),k-1,2*cos(PI*t),k-1+.55*sin(PI*t),W,.4))},
()=>{x=9+i;B(-4+x/6,0,x/3,1.4,Y);B(x/6,0,(24-x)/3,1.4,D);S(x+' giờ sáng · '+(24-x)+' giờ đêm')},
()=>{for(let s of [-1,1])R(s*2,2.5,s*1.4,-2.5,I,.2);F(n,k=>B(0,k*.65-1.65,2,.5,M))},
()=>{F(9,k=>terrain(k-4,1.6+.09*sin(k),M));cart(-3+6*t,.3)},
()=>{F(9,k=>terrain(k-4,k<2||k>6?1:3.6,M));A(-2.6,-1,-2.6,-.9+2.5*t,Y,1.5)},
()=>{B(0,0,6,4,rust);F(n,k=>{x=k%3*1.6-1.6;y=Math.floor(k/3)*1.6-.7;P([[x-.45,y+.45],[x+.46,y+.45],[x,y-.54]],D,.4)})},
()=>{F(6,k=>B(k-2.5,0,.94,4,rust));F(n,k=>B(0,k*.65-1.65,6,.49,Y,.3))},
()=>{P([[-4,-2],[0,2],[4,-2]],D);R(0,-2,0,-1.9+4*t,H,.16,.45);if(i===5)R(0,2,2,0,H,.13,.4)},
()=>{R(-4,1,4,1,M);dash(0,-1,0,1);C(0,-1,.18,H);C(0,1,.18,Y);arc(0,-1,.4*n,0,PI,I)},
()=>{R(-3,2,3,-2,rust,.26);F(5,k=>C(-3+5*t+k*.24,2.3-3.33*t-k*.16,.16,I,.4))},
()=>{for(let s of [-1,1]){A(2*s,2*s,2*s,-2*s,s===1?I:H);C(2*s,(2-4*t)*s,.22,Y,.3)}A(-2,2,2,2,W);A(2,-2,-2,-2,W)},
()=>{B(-2,0,3,1.4,M);T(-2,0,'5 000');B(3-t,0,2.5,1.2,Y);T(3-t,0,'1 000')},
()=>{R(-3,-1,0,2);R(0,2,3,-1);C(-3+6*t,2-Math.abs(6*t-3),.2,H)},
()=>{row(2,1,Y);row(2+i,-1,M);T(-4,1,'42');T(-4,-1,42+i)},
()=>{B(0,0,4,5,D);T(0,1.7,['0','2','25','25 +','25 + 7','32'][i]);F(12,k=>{x=k%3-1;y=.65-Math.floor(k/3)*.75;B(x,y,.89,.65,[null,1,4,9,6,11][i]===k?Y:I,.35);T(x,y,'123456789+0='[k])})},
()=>{bars([3,3+i],.55)},
()=>{B(0,0,6,4,I);poly([[-3,-2],[3,-2],[3,2],[-3,2]],Y);flower(0,0,.25+t)},
()=>{grid(6,6,k=>k<6*n?col[Math.floor(k/12)]:D);S(6*n+' ô đã tô · mỗi màu đủ nhóm 12 ô khi kết thúc')},
()=>{R(-4,0,4,0);F(6,k=>T(k*1.4-3.5,-.5,10*(k+1)));C(i*1.4-3.5,.4,.28,Y)},
()=>{F(n,k=>box(0,k*.43-1,0,3,.34,3,col[k]));T(0,2.4,n*100)},
()=>{B(0,-1,7,.3,D);F(8-i,k=>box(k*.8-2.8,-.42,0,.73,.75,.75,M));T(0,1.3,(8-i)+' kg')},
()=>{arc(-2,0,1.42,0,2*PI,I);poly([[1,-1],[3,-1],[2,1]],M);C(-2+1.42*cos(i),1.42*sin(i),.18,Y)},
()=>{box(2,0,0,3,3,3,D);box(-3+5*t,0,2,1.3,1.3,1.3,Y)},
()=>{F(3,k=>tank(k*2.6-2.6,0,2,3));F(n,k=>C(k%3*2.6-2.6,-1+Math.floor(k/3),.39,col[k]))},
()=>{B(0,-2,7,.1,D);F(i*2,k=>B(k%5*1.3-2.6,Math.floor(k/5)*1.3-.65,1,1,Y));T(0,2.2,i*20000)},
()=>{F(3,k=>{T(k*2-2,2.4,2*k+2);B(k*2-2,-2+t*(k+1)*.6,1.4,.02+t*(k+1)*1.2,col[k])})},
()=>{F(6,k=>{x=k-2.5;C(x,1.6*t,.32,col[k]);B(x,-1.6*t,.59,.59,col[5-k])})},
()=>{R(3,-2,3,2,W);C(-3+6*t,1,.45,H);B(-3+3*t,-1,.8,.8,I)},
()=>{for(let s of [-1,1]){x=s*(1-2*t);y=s*sin(PI*t);B(x,y,1.45,1.55,s<0?I:Y);T(x,y,s<0?2:7)}},
()=>{river();B(2,-1,4,.5,D);F(6,k=>box(k<i?1+k%3:-4+k%2,k<i?-.32+Math.floor(k/3):Math.floor(k/2)-1,0,.82,.82,.82,col[k]))},
()=>{clock(7,12*i);T(0,-2.7,12*i+" phút đã qua")},
()=>{F(n,k=>{x=k*1.42-3.55;B(x,0,1,.86,rust);F(5,j=>B(x+j*.21-.42,.68,.15,.69,rust))});S(n+' nhóm · '+n*5+' ngón')},
()=>{grid(4,3,k=>k<n*2?M:D);T(0,3,'3 × 4')},
()=>{F(6,k=>{x=k%3-1;y=Math.floor(k/3)-.5;C(1.6*(x*cos(t*PI/2)-y*sin(t*PI/2)),1.6*(x*sin(t*PI/2)+y*cos(t*PI/2)),.38,col[k])})},
()=>{F(25,k=>C(k%5*1.35-2.7,k<i*5?Math.floor(k/5)*.72-2:2.1+.12*Math.floor(k/5),.21,col[k%5]))},
()=>{let a=[0,1,2,1,0,-1];F(n,k=>{C(k-2.5,a[k],.14,Y);if(k)R(k-3.5,a[k-1],k-2.5,a[k],I)})},
()=>{x=1.5+2*t;poly([[-x,0],[0,2],[x,0],[0,-2]],M);R(-x,0,x,0,Y);R(0,-2,0,2,W)},
()=>{poly([[-3,-1],[1,-1],[1+2*t,1],[-3+2*t,1]],I);dash(0,-1,0,1,Y)},
()=>{row(2,1.5,H);row(3,0,Y);row(i,-1.5,M)},
()=>{F(10,k=>C((k%5-2)*1.3,Math.floor(k/5)*1.4-.7,.41,k<10-i?M:D))},
()=>{P([[-3,-2],[3,-2],[3,2]],M);P([[-3,-2],[-3,2],[3,2]],I,-t*2);R(-3,-2,3,2,Y);C(-3+6*t,-2+4*t,.11,W)},
()=>{tank(0,0,2.8,4);B(0,-2+.3*n,2.7,.6*n,W);T(0,2.6,'milk')},
()=>{B(0,-1,8,3,I,-1);fish(-3+6*t,-1);T(0,1.7,'lake')},
()=>{fish(-2,0);F(n,k=>B(.5+k*.45,0,.33,1.7+.3*sin(k),Y));T(0,2,'fish and chips')},
()=>{B(0,-1,6,.35,rust);for(let s of [-1,1])B(2.4*s,-1.9,.32,1.7,rust);B(-2+3*t,-.6,2,.32,Y);P([[-1+3*t,-.76],[-1+3*t,-.44],[-.58+3*t,-.6]],W)},
()=>{B(-1,-.7,2.5,1,Y);for(let s of [-2,0])B(s,-1.8,.3,1.5,Y);B(0,.45+t*.55,.55,1.8+1.1*t,Y);C(.24,1.36+1.1*t,.46,Y);F(n,k=>C(-2+k*.35,-.7,.14,rust,.35))},
()=>{F(3,k=>{x=k*2-2;y=1.7*(1-t);C(x,y,.68,H);R(x,y+.58,x+.28,y+1,M)});B(0,-.85,6,.3,rust)},
()=>{tree(1,-2.3,5);C(-3+3.4*t,-1.65,.52,H,.78)},
()=>{R(0,-2.5,0,0,M);F(n,k=>C(1.1*cos(k*PI/3),1.1*sin(k*PI/3),.62,Y));C(0,0,.55,rust,.5)},
()=>{house(2,0);person(-3+4*t,-1,.8)},
()=>{x=-3+4.5*t;B(x,0,3,1.7,Y);for(let s of [-1,1]){C(x+s,-.9,.32,D);B(x+s*.74,.27,.92,.63,I,.4)}R(3,-1,3,2,W);T(3,2.45,'BUS')},
()=>{R(2,-2,2,1.7,W);R(2,1.7,4,1.7,W);R(4,1.7,4,-2,W);C(-3+6*t,-1.5+1.5*sin(t*PI),.37,Y)},
()=>{F(3,k=>{x=k*1.9-4+3*t;B(x,0,1.7,1,col[k]);for(let s of [-1,1])C(x+.5*s,-.64,.23,W)});R(-5,-.9,5,-.9,D)},
()=>{B(3.4,0,.28,5,D);person(-3,-1);x=i<=3?-3+2*i:3-3*(i-3);arc(x,0,.36,i<3?-1.2:PI-1.2,i<3?1.2:PI+1.2,i<3?I:Y);A(x,1.14,x+(i<3?.85:-.85),1.14,i<3?I:Y);T(0,2,i<3?'Âm tới':i===3?'Phản xạ ở vách':'Âm trở về')},
()=>{C(0,0,.24,H);arc(0,0,2,0,2*PI,D);x=2*cos(i);y=2*sin(i);A(x,y,x-.8*sin(i),y+.8*cos(i),Y)},
()=>{arc(0,1.9,.55,0,2*PI,I);for(let s of [-1,1]){y=-.5+s*(3*t-1.5);R(.55*s,1.9,.55*s,y,W);B(.55*s,y,.8,.8,s<0?H:Y)}},
()=>{B(0,1,.3,1.4,I);B(0,-1,.3,1.4,rust);R(-4,1,-3+7*t,1,Y,.3);R(-4,-1,Math.min(-.15,-3+7*t),-1,Y)},
()=>{tank(0,0,5,4);B(0,-.4,4.94,3.1,I);F(15,k=>C((k%5-2)*(.3+.63*t),-1.65+Math.floor(k/5)*(.18+t),.1,W,.4))},
()=>{x=-3+6*t;B(x,0,.58,4,I);T(x,.9,'A');T(x,.25,'B');dash(-3,-2.5,3,-2.5)},
()=>{R(0,-2.5,0,2.5,I);R(-5,0,4,0,D);A(-4,0,-4,2,M);R(-4,2,0,2,Y);R(0,2,2.4*t,2-3.2*t,Y);R(-4,2,-4+6.4*t,2-3.2*t,W);C(1.5,0,.11,H);if(i===5){A(2.4,0,2.4,-1.2,H);T(2.4,-1.7,"Ảnh thật")}},
()=>{for(let s of [-1,1])R(s*(1+t),2,-s*(1+t),-2,I,.23);C(0,0,.35,Y,.4)},
()=>{tank(0,0,7,5);F(12,k=>{x=k%4*1.7-2.5;y=Math.floor(k/4)*1.5-1.5;C(x,y,.15,M);A(x,y,x+(.4+t)*cos(k),y+(.4+t)*sin(k),I)})},
()=>{C(-3,0,.55,Y);F(4,k=>arc(-3,0,.8+k+t,-.65,.65,I));R(2,-2,2+.34*sin(i),2,M,.12)},
()=>{arc(0,0,2.8,0,2*PI,D);for(let s of [-1,1])for(let v of [-1,1])R(s*(.48+1.4*t)+v*.29,.85,s*(.48+1.4*t)-v*.29,-.85,s<0?H:I,.09)},
()=>{for(let s of [-1,1]){x=s*(.3+1.7*t);arc(x,0,1.8,0,2*PI,D);for(let v of [-1,1])R(x,v*.7,x+s*.48,v*.3,v<0?I:H,.13)}},
()=>{B(0,-1.5,8,.5,rust);F(n*3,k=>{x=k*.41-3.6;R(x,-1.3,x,-.4+.22*sin(k),M);C(x,-.4+.22*sin(k),.16,Y)})},
()=>{for(let s of [-1,1]){x=s*(2.8-2*t);C(x,0,.76,H);T(x,0,'O')}},
()=>{R(0,-2,0,2,I);x=1+.5*i;B(x,0,.14,4,W);F(5,k=>{y=k-2;R(-4,y,0,y,Y);R(0,y,x,y*(1-x/3),Y)})},
()=>{for(let s of [-1,1]){C(s*(.45+1.15*t),0,.39,H);for(let v of [-1,1])C(s*(3.6-1.42*t),v*.39,.25,W)}T(0,2,'2H₂ + O₂ → 2H₂O')},
()=>{tank(0,0,5,3);R(-2.5,1.5,2.5,1.5,W);F(8,k=>C((k%4-1.5)*(1.25-.54*t),k<4?.7-.45*t:-.7+.45*t,.24,k<4?Y:I));T(0,-2.2,'100 g')},
()=>{P([[-3,-2],[0,2.5],[3,-2]],D);x=-3+3*t;y=-2+4.5*t;C(x,y,.2,Y,.5);A(x,y+1.6-t,x,y+.22,I,.45)},
()=>{tank(0,0,5,5);B(0,-2+.35*i,4.95,1+.7*i,I);F(12,k=>C(k%4-1.5,-2.3+Math.floor(k/4)*(.3+.32*i),.11,Y,.4))},
()=>{B(0,-1.5,8,.8,rust);B(0,-1,1+n*.8,.25,Y);person(0,-.87);F(n,k=>A(k*.72-i*.36,-1,k*.72-i*.36,-1-.8/n,I,.4))},
()=>{for(let s of [-1,1]){x=s*1.67*t;C(x,0,1.45-.34*t,M);C(x,0,.35,D,1.6)}},
()=>{C(-1,0,.57,Y);R(-1,0,3,0,M);F(n,k=>R(-1,0,-1+1.76*cos(1.5+k*.65),1.76*sin(1.5+k*.65),I))},
()=>{R(-4,-2,4,-2,W);C(-1,2-3.6*t*t,.4,Y);B(2,-2+2*(1-t*t),.8,.02+4*(1-t*t),M)},
()=>{F(n,k=>{x=k*1.3-3.25;y=sin(k);C(x,y,.42,col[k]);T(x,y,'AUGCUA'[k]);if(k)R(x-1.3,sin(k-1),x,y,W)})},
()=>{for(let s of [-1,1])B(3*s,0,1.2,1.5,I);R(-3,0,3,0,W);C(-2.5+5*t,0,.19,Y)},
()=>{C(0,0,1,I);arc(0,0,2.6,0,2*PI,D);C(2.6*cos(i),2.6*sin(i),.32,W)},
()=>{grid(10,10,k=>k<Math.round(100*t)?k<78?M:k<99?I:Y:D);T(0,3.35,'N₂ xanh ngọc · O₂ xanh lam')},
()=>{sun(-3.5,0);C(3,0,.8,I);C(.3,2.35-2.35*t,.32,W);dash(-3,0,3,0,Y)},
()=>{F(60,k=>{let f=u=>[-4+8*u,1.4*sin(3*PI*u)*cos(i)];R(...f(k/60),...f((k+1)/60),I)});F(4,k=>C(-4+8*k/3,0,.11,Y))},
()=>{x=4*t;A(-2,-1.5,-2,1.5,I);A(-2,-1.5,-2+x,-1.5,M);A(-2,-1.5,-2+x,1.5,Y);S('Hợp lực '+fmt(Math.hypot(3,x))+' N')},
()=>{B(0,0,1.4,2.4,D);B(3,0,.18,5,W);F(9,k=>{y=(k-4)*.54;R(-4,y,Math.min(-3+6*t,Math.abs(y)<1.2&&k!==4?-.7:3),y,I)})},
()=>{B(0,1,4,.22,D);F(7,k=>{x=k-3;R(x,2.8,x,Math.max(2.3-4*t,Math.abs(x)<=2?1.2:-2),'bba4ff')});person(0,-1.8,.89)},
()=>{arc(0,0,2,0,2*PI,D);x=2*cos(i);y=2*sin(i);C(x,y,.19,Y);A(x,y,x-sin(i),y+cos(i),M);A(x,y,.42*x,.42*y,H)},
()=>{R(-3,2,3,-2,W);F(n,k=>C(-3+6*(k/5)**2,2.35-4*(k/5)**2,.17,k===i?Y:D));S('Dấu vị trí sau các khoảng thời gian bằng nhau')},
()=>{x=-3+6*t;B(x,-1,1.8,.16,Y);for(let s of [-1,1])C(x+.63*s,-1.24,.18,I);person(x,-.92);F(n,k=>C(-3+k*1.2,-1.8,.11,W))},
()=>{let a=.82*cos(PI*t),u=(1-cos(a))/(1-cos(.82));x=3.4*sin(a);y=2-3.4*cos(a);R(0,2,x,y,W);C(x,y,.27,Y);B(-3+3*u,-2.5,6*u+.001,.28,I);B(3*u,-2.5,6*(1-u)+.001,.28,H);S('Thế năng '+fmt(100*u)+'% · động năng '+fmt(100-100*u)+'%')},
()=>{for(let s of [-1,1]){B(s*1.3,0,.24,5,D);F(n,k=>{C(s*1.3,k*.78-1.95,.27,s<0?H:I,.38);T(s*1.3,k*.78-1.95,s<0?'+':'−')})}},
()=>{P([[-1.6,-1.6],[0,1.8],[1.6,-1.6]],D);R(-4,0,.85,0,W,.08,.3);F(n,k=>R(.85,0,4,-.45-k*.43,col[k],.052,.4))},
()=>{C(0,0,.68,D);T(0,0,'C');F(4,k=>{let a=PI*k/2;x=(2.6-t)*cos(a);y=(2.6-t)*sin(a);R(0,0,x,y,W);C(x,y,.33,I);T(x,y,'H')})},
()=>{T(-1.5,0,'CH₃–CH₂');R(-.55,0,.44,0,W);B(2.65-1.45*t,0,1.25,.95,M);T(2.65-1.45*t,0,'OH')},
()=>{B(-1.5,-2+n*.35,1.7,.7*n,H);B(1.5,-2+n*.35*29/64,1.7,.7*n*29/64,I);T(-1.5,2.7,'SO₂');T(1.5,2.7,'Không khí');S('Cùng thể tích · tỉ số khối lượng xấp xỉ 64 trên 29')},
()=>{B(-2,0,2,1,D);B(2,0,2,1,I);R(-2,0,2,0,Y);R(2,0,2,2,M);R(2,2,-2,2,M);R(-2,2,-2,0,M);C(2-4*t,2,.19,Y);T(-2,-1,'Tổng hợp');T(2,-1,'Tách')},
()=>{F(3,k=>B(k*2.2-2.2,0,2,2,D));F(n,k=>{x=k%3*2.2-2.2+(k<3?-.32:.32);y=k<3?.68:-.68;A(x,-y,x,y,Y,.4)});S('Phân lớp p · '+n+' electron theo thứ tự điền minh họa')},
()=>{F(2,k=>{x=k*4-2;F(6,j=>C(x+.76*cos(j*PI/3),.76*sin(j*PI/3),.24,H));F(6+2*k,j=>C(x+1.4*cos(j*2*PI/(6+2*k)+t),1.4*sin(j*2*PI/(6+2*k)+t),.22,I));T(x,-2,'C-'+(12+k*2))})},
()=>{arc(0,0,2.5,0,2*PI,I);C(0,0,.8/(n*n),Y);T(0,-3,'Thu nhỏ hạt nhân · không đúng tỉ lệ')},
()=>{tank(0,0,7,5);F(12,k=>{x=(k%4-1.5)*(.8+t);y=(Math.floor(k/4)-1)*(.8+1.1*t);C(x,y,.37,k%2?I:H);T(x,y,k%2?'−':'+')})},
()=>{F(3,k=>F(n,j=>{x=j*1.28-3.2;y=k*1.43-1.43;C(x,y,.42,M);if(j)R(x-1.28,y,x,y,W);if(k)dash(x,y-.45,x,y-.98,Y)}))},
()=>{for(let s of [-1,1]){C(s,0,.51,D);T(s,0,'C');C(s*(.34+.66*t),2.5-1.38*t,.26,W)}R(-1,0,1,0,M);if(i<5)R(-1,-.23,1,-.23,M);T(0,-1.8,'Chỉ vẽ hai H được thêm vào')},
()=>{x=-3+5*t;C(x,0,.62,I);C(x+.5,.5,.32,Y);P([[x+.7,.5],[x+1.14,.35],[x+.7,.26]],H);F(5,k=>C(2+k*.3,-.4+.22*sin(k),.1,Y))},
()=>{arc(0,0,2.25,0,2*PI,D);F(n,k=>C(2.25*cos(k),2.25*sin(k),.2,Y));C(0,0,.52,M)},
()=>{C(0,0,2.4,W);C(0,0,1.78,M,1);C(0,0,1.25-.89*t,D,2.7);F(n,k=>A(-4,k*.55-1.5,-2.7,k*.55-1.5,Y))},
()=>{arc(0,0,2,0,2*PI,I);C(2*cos(t*PI*2),2*sin(t*PI*2),.26,Y);T(0,0,["4 C + 2 C","6 C","5 C","4 C","4 C","Tái tạo 4 C"][i]);F(i,k=>C(k*.5-1,-2.7,.1,M))},
()=>{B(-2,0,3.5,4,M);B(-2,0,3.1,3.6,I,.3);C(2,0,1.68,I);for(let s of [-1,1])C(2*s,.5,.44,D,2);F(n,k=>C(-3+k%3,Math.floor(k/3)*1.8-1,.17,M,.6))},
()=>{F(6,k=>C((k-2.5)*.82+(k<3?-t:t),k<3?t:-t,.37,M));S('Mỗi hạt biểu diễn một carbon · tổng số luôn bằng 6')},
()=>{B(0,1.6,7,.58,rust);F(6,k=>{R(k-2.5,1.4,k-2.5,.55,I);C(k-2.5,-2+2.5*t,.17,Y)})},
()=>{F(4,k=>{x=(k%2?1:-1)*(2.5-1.6*t);y=(k<2?1:-1)*(1.95-1.12*t);F(6,j=>ball(x+.48*sin(j),y+.48*cos(j),.38*sin(2*j),.45,col[k]))})},
()=>{let f=u=>[1.35*cos(u),u*.19-2.4,1.35*sin(u)];F(15*n,k=>beam(f(k*.28),f((k+1)*.28),Y))},
()=>{R(0,-1.5,0,1.5,M);for(let s of [-1,1])arc(s*.87,0,.87,0,2*PI,I);arc(0,-1.8,.52,0,2*PI,I);C(0,2.9-t,.32,Y);T(0,-2.9,'Bộ ba đối mã')}];observation="";scenes[g]();if(!observation)observation='Mốc '+n+' / 6 · '+L.title;return out}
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
 try{for(let k of ['memo','guess'])$(k).value=localStorage.getItem('xr44-'+L.id+k)||''}catch{}
 $('check').onclick=()=>set('response',!$('guess').value?'Em hãy chọn một đáp án.':($('guess').value===L.yes?'Đúng rồi. ':'Em thử xem lại. ')+L.why)
 $('picks').replaceChildren();for(let k=1;k<=6;k++){let b=document.createElement('button');b.textContent='Bước '+k;b.onclick=()=>{$('layer').value=k;adjust()};$('picks').append(b)}
 set('challenge','Tìm bước có hình giống mẫu dưới đây. Chọn bước trên mô hình rồi đối chiếu.');target=2+L.id%5;preview=true;yaw=[0,3,6,10,22,23,32,39,54,55].includes(L.g)?.42:0;pitch=yaw?.44:0;$('zoom').value=100;$('layer').value=target;draw();let c=document.createElement('canvas');c.width=480;c.height=345;c.getContext('2d').drawImage(cv,0,0,480,345);$('sample').src=c.toDataURL('image/webp');preview=false;reset();yaw=[0,3,6,10,22,23,32,39,54,55].includes(L.g)?.42:0;pitch=yaw?.44:0;
 $('verify').onclick=()=>{stop();$('area').value=record();set('reply',+$('layer').value===target||cvMatches(c)?'Đúng hình mẫu. '+record():'Chưa khớp ở bước '+$('layer').value+'. Hãy nhìn chính diện rồi thử lại.')}
}
function cvMatches(c){let a=yaw,b=pitch,z=$('zoom').value;yaw=[0,3,6,10,22,23,32,39,54,55].includes(L.g)?.42:0;pitch=yaw?.44:0;$('zoom').value=100;preview=true;draw();let d=c.cloneNode();d.getContext('2d').drawImage(cv,0,0,480,345);let ok=d.toDataURL()===c.toDataURL();preview=false;yaw=a;pitch=b;$('zoom').value=z;draw();return ok}
