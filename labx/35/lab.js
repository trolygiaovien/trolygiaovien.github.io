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

const scenes=[()=>{land();lake(0,2,10,1.5);wall(0,.5,8);F(n,j=>house(j%3*2.5-2.5,-1-Math.floor(j/3)*1.4,.62));note('Sông và thành')},
()=>{land();slab(0,-1,6,2,rust,.8);F(n,j=>slab(j%3*2-2,1+Math.floor(j/3),1.4,.6,Y,.48));note('Sân khấu và khán giả')},
()=>{land();F(n,j=>F(2,k=>drum(j*1.3-3.25,-2,k*2-1,.18,3,H)));roof(0,1,0,8.5,4,Y);note('Quan sát kết cấu đỡ mái')},
()=>{land();F(n+1,j=>drum(0,-2+j*.77,0,1.9-.14*j,.7,clay,1.84-.14*j,8));S(n+1+' tầng')},
()=>{land();gate(0,0,2.3);slab(0,0,3,2,rust,.22,.8);house(0,0,.82,Y,1);B(0,-.9,1,.25+n*.2,W,.5);note('Bảng niêm yết')},
()=>{land();house(-2,0,1.45);F(n,j=>slab(2,j-2.5,1.5,.84,W));note('Lát đường tham quan')},
()=>{land();x=1+t;F(4,j=>slab(j%2*3-1.5,Math.floor(j/2)*2-1,.28,.28,rust,x));slab(0,0,4,3,Y,.18,x-2);house(0,0,1.35,rust,x-1.82);note('Khoảng dưới sàn')},
()=>{land(sea);boat(-3+6*t,-1);boat(-3+5*t,1);slab(4,0,.12,5,W);note('Hai đội về đích')},
()=>{land();lake(-3,0,2.4,6);field(1,0,5,5);F(n,j=>slab(-1.7+j*.89,0,.88,.4,sea,.3));note('Dẫn nước vào đồng')},
()=>{land(sand);house(0,-1.5,1.35);F(n,j=>{x=j*PI/3;drum(2*cos(x),-2,1+sin(x),.25,.9,col[j])});note('Sân hội')},
()=>{land();house(0,-1,1.45);slab(0,1.6,6,2,clay);F(n,j=>slab(j-2.5,1.6,.84,1.5,Y,.28));note('Phơi thóc trên sân')},
()=>{land();drum(0,-2,0,1.6,.7,D,1.25);ball(0,-1.7,1.65,.42,D);slab(0,0,2,.46,W,3.5,-1.3);F(n,j=>B(j*.27-.68,.45,.12,2,D,.27));note('Cột chữ tượng trưng')},
()=>{C(-3,0,1.3,rust);R(-3,0,4,0,sand,.2);R(-3,.3,4,.3,W,.03,.3);C(-2+i,.3,.16,Y,.5);note('Từ bầu tới cần đàn')},
()=>{land(sand);F(n,j=>{x=j%3*3-3;z=Math.floor(j/3)*3-1.5;roof(x,-.6,z,2.5,2,col[j]);slab(x,z,1.9,1,rust,.7)});note('Bố trí gian hàng')},
()=>{drum(0,-2,0,2.8,1.2,rust,2);drum(0,-.8,0,2,1.3,rust,3);F(n,j=>ring(0,.57,0,.45+j*.44,Y));note('Chọn Nhìn từ trên')},
()=>{land();F(4,j=>slab(j%2*3-1.5,Math.floor(j/2)*2-1,.5,.5,W,2.2));slab(0,0,4,3,rust,2,.2);roof(0,2.2,0,5,4);F(36,j=>R(.74*cos(j*PI/18),1.2+.74*sin(j*PI/18),.74*cos((j+1)*PI/18),1.2+.74*sin((j+1)*PI/18),Y,.043,1.6));F(n,j=>C(.67*cos(j*PI/3),1.2+.67*sin(j*PI/3),.09,Y,1.6));note('Cửa gác')},
()=>{land();tower(0,0,n,3.5);B(0,-1.2,1,1.6,D,1.9);note('Thân và tầng mái')},
()=>{land();F(n,j=>peak(3.6*cos(j*PI/3),2.2*sin(j*PI/3),2.6,1.45));field(0,0,3,2);note('Đồi bao quanh đồng bằng')},
()=>{land();peak(-2,-1,3,2);house(1,0,.65);F(n,j=>pine(j-3,1.5,1.5+j*.15));note('Rừng núi Bắc Trung Bộ')},
()=>{land();field(-2,0,4,4);F(n,j=>pine(1+j%2*2,Math.floor(j/2)*2-2));house(0,-1,.65);note('Vùng đồi và ruộng')},
()=>{B(0,0,6,5,sand);F(n,j=>B(2.2-j*.87,0,.16,3.6,rust,.2));R(-3,2.6,3,2.6,Y,.17);note('Văn bản tượng trưng')},
()=>{land();F(6,j=>peak((j%2?1:-1)*3,Math.floor(j/2)*2-2,3.4,2));slab(0,-2.5+i,1,.6,Y);note('Đi qua thung lũng')},
()=>{land();drum(0,-2,0,4,1.6,grass,2.9);F(4,j=>{x=j%2*2-1;z=Math.floor(j/2)*2-1;slab(x,z,1.22,1.22,clay,.9+(j===0?1.5:.35)*t,-.4)});note('Tháp chính và tháp phụ')},
()=>{F(n,j=>slab(0,0,7-j*.46,5-j*.35,j%2?rust:clay,.43,-2+j*.43));note('Các gờ đế')},
()=>{land();tower(-3,-1,4,1.8);tower(2,-1,5,2.5);F(n,j=>slab(j*1.2-3.5,1.8,1,.75,sand));note('Lối tham quan minh họa')},
()=>{land();slab(0,-2,4,1.5,rust,1);F(n,j=>F(7,k=>drum(k-3,-2,j*.65-1,.15,.6,col[j],.14,6)));note('Quảng trường minh họa')},
()=>{land();peak(-2,-1,4,3,D);B(-2,-1,1.5,2,'243949',1.2);F(n,j=>lake(j-2.5,2+.4*sin(j),1.2,1));note('Suối bên núi')},
()=>{arc(0,0,2.7,0,PI*2,H);F(n,j=>F(2,k=>C((k?1:-1)*2.5*sin(.45+j*.37),-2.5*cos(.45+j*.37),.24,Y)));S('Chi tiết bông lúa · '+n)},
()=>{land(sea);x=-3+6*t;slab(x,0,3.4,1.5,rust,.7);slab(x,0,.5,.5,D,1.6);mist(x-.6,.3,0);note('Tàu hơi nước minh họa')},
()=>{land(rust);slab(0,0,10,6,sea,2.6-2*t);F(12,j=>drum(j%4*2-3,-2,Math.floor(j/4)*2-2,.16,2.1,rust,.04,8));note('Nước rút')},
()=>{land(sand);F(n,j=>{x=j%3*3-3;z=Math.floor(j/3)*2.5-1;slab(x,z,1.8,1,rust,.68);slab(x,z,1,.72,W,.06,-1.31)});note('Bàn thi minh họa')},
()=>{land(D);F(n,j=>{x=j%3*3-3;z=Math.floor(j/3)*3-1.5;slab(x,z,2,1.8,W,.8);drum(x,-1.2,z,.5,.5+.14*j,col[j],.3)});note('Bệ trưng bày')},
()=>{land();lake(0,0,10,3);house(-2,-2,.58);house(3,-2,.55);boat(-4+8*t,0,.72);note('Từ bến tới bến')},
()=>{F(6,j=>slab(0,0,7,4,j%2?rust:sand,.63,-2+j*.64));drum(0,-1+4*t,0,.82,1,clay,.52);note('Tách lớp minh họa')},
()=>{land();field(0,0,8,5,8);F(n,j=>slab(j*1.2-3,0,.25,4,Y,.7));note('Các luống lúa')},
()=>{land();F(n,j=>ring(0,-1.65,0,1+Math.floor(j/2)*.88+j%2*.15,j%2?I:sand));note('Vòng thành và hào quy ước')},
()=>{box(0,0,0,7,2,3,clay);F(n,j=>B(j-2.5,0,.42,1,rust,1.55));note('Dấu chữ quy ước')},
()=>{slab(0,0,7,4,D,1);slab(0,0,7.5,4.5,W,.4,-1);F(n,j=>drum(j-2.5,-.6,0,.42,.15,D,.36));note('Khối và phù điêu minh họa')},
()=>{land();ring(0,-1.87,0,3.9,I);F(4,j=>tower(j%2*4-2,Math.floor(j/2)*3-1.5,3,1.3,sand));tower(0,0,n,1.8,sand);note('Tháp giữa và bốn tháp góc')},
()=>{land();F(4+2*i,j=>{x=3.3-.16*j;slab(0,0,x,x,j<2?D:clay,.35,-2+j*.4);slab(0,0,x+.2,x+.2,W,.05,-1.65+j*.4)});S(4+2*i+' tầng')},
()=>{drum(0,-2,0,2.3,1.3,Y);drum(0,-.7+2*t,0,2.4,.36,Y);F(10,j=>ball(1.45*cos(j*PI/5),-.3+2*t,1.45*sin(j*PI/5),.5,sand));note('Tách nắp khỏi thân')},
()=>{drum(0,-2,0,1.5,3.5,W,2.6);F(n,j=>ball(2*cos(j*PI/3),-.3,2*sin(j*PI/3),.46,rust));note('Họa tiết quanh thân')},
()=>{x=[1.3,1.8,2,2,1.9,1.3,1.38];F(n,j=>drum(0,-2+j*.75,0,x[j],.75,sand,x[j+1]));note('Từ đáy lên miệng')},
()=>{land();gate(0,0,3);F(n,j=>slab(0,j-2.5,1.6,.85,W));note('Đường qua cổng')},
()=>{F(32,j=>{let p=(k,r)=>{let a=k*PI/16;if(r===1)r/=Math.max(Math.abs(cos(a)),Math.abs(sin(a)));return [r*cos(a),r*sin(a),0]};quad([p(j,1),p(j,3),p(j+1,3),p(j+1,1)],sand)});poly([[-1,-1],[1,-1],[1,1],[-1,1]],Y);arc(0,0,3.1,0,n*PI/3,W);note('Đường viền và lỗ giữa')},
()=>{drum(0,-2,0,1.6,.55,D);drum(0,-1.45,0,.8,4.2,W,.8,8);F(n,j=>B(0,j*.56-1,1,.13,D,.86));note('Hàng chữ minh họa')},
()=>{lamp(0,0,1+n*.45);ring(0,-1.57,0,.45,Y);note('Chân, thân và đĩa đèn')},
()=>{land();wall(-3,0,4);wall(3,0,4);slab(0,0,2,.38,W,1.6*(1-t)+.01);town(3,-3,-2);note('Mở lối qua tường')},
()=>{drum(0,-2,0,.51,4.1,I);drum(0,2.1,0,.51,.9,W,.04);F(4,j=>R(0,.4,(j%2?1:-1)*(1+t*2),j<2?1.4:-.6,Y));note('Thân dài và ăng ten')},
()=>{C(-1,0,1.45,W);F(4,j=>R(-1,0,1+3*t,(j-1.5)*1.35,I,.05,j%2-.5));note('Bốn ăng ten')},
()=>{land();peak(-2,0,3,2);lake(3,0,2,6);F(n,j=>pine(j%2-.5,Math.floor(j/2)*2-2,1.8));note('Phủ xanh sườn dốc')},
()=>{land(sand);lake(4,0,2,6);F(8,j=>ball(j%4*1.3-3,-1.5,Math.floor(j/4)*2-1,.59,sand));C(-1,2-3.9*t,.2,I);note('Giọt nước qua khe')},
()=>{land();peak(-3,0,4,2);lake(4,0,2,6);F(n,j=>lake(j-2,.5*sin(j),1.2,1));note('Từ tây sang đông')},
()=>{land();peak(0,0,3.6,3);mist(-4+3*t,.5+2*t,0);F(n,j=>R(-3+j*.45,1,-3+j*.45,0,I));note('Gió ẩm từ trái')},
()=>{land();lake(3,0,4,6);field(0,0,1.8,5);F(n,j=>peak(-3,j-2.5,2+j*.3,1.5));note('Núi • đồng bằng • biển')},
()=>{land(sand);lake(-4,0,2,6);F(6,j=>slab(j%3*2.5-1.8,Math.floor(j/3)*2.6-1.3,2.3,2.35,j<n?W:I));note('Ô kết tinh màu trắng')},
()=>{land();lake(4,0,2,6);peak(-3,0,4,2);town(n,-.6,-1);note('Cụm dân cư minh họa')},
()=>{land();lake(0,0,3,6);F(n,j=>pine(-2,j-2.5,1.35));field(3.5,0,2,5);note('Cây bảo vệ bờ')},
()=>{land();F(10,j=>slab(j-4.5,sin(j*.6),1.15,2.1,j<1+i*2?rust:sea));note('Dòng phù sa')},
()=>{land();town(3,-4,-1);town(n,.8,-1);slab(0,0,.15,6,W);note('Mỗi nhà tượng trưng cùng số người')},
()=>{land();F(12,j=>pine(j%4*2.3-3.5,Math.floor(j/4)*2-2,.8+((j+i)%6)*.49));note('Các lô khác độ tuổi')},
()=>{land();lake(0,0,10,1.7);F(n,j=>F(2,k=>pine(j*1.6-4,k?2:-2,1.6+j%3*.6)));note('Rừng hai bờ sông')},
()=>{land();F(3,j=>{peak(-3.3,j*2-2,4,1.6);peak(3.6,j*2-2,1.6,1.3,sand)});C(-4+8*t,3,.18,Y);note('Lát cắt tây sang đông')},
()=>{land(sand);F(4,j=>peak(j*2.3-3,-1,1,1.6,sand));lake(0,1,2,1);F(n,j=>pine(1.7*cos(j*PI/3),1+sin(j*PI/3),1.18));note('Ốc đảo')},
()=>{land(sea);slab(-3,0,4,6,grass,.35);F(n,j=>slab(j-.6,0,1,1.7,grass,.35));note('Phần đất nối với lục địa')},
()=>{land();peak(-3,-1,4,2);peak(-3,2,2,1.5);lake(4,0,1,6);town(n,-.5,-1.4);note('Cư trú gần dòng nước')},
()=>{land();F(n,j=>drum(0,-2+j*.88,0,3-.44*j,.88,[grass,grass,'86ac62',sand,D,W][j],2.56-.44*j));note('Đai cao quy ước')},
()=>{land();F(Math.min(n,5),j=>drum(j*1.72-3.5,-2,[0,1,-1,.5,0][j],.96,.2,I));if(i===5)lake(4,0,2,.5);note('Cụm hồ và cửa thoát quy ước')},
()=>{land();F(3,j=>peak(-3,j*2-2,3,1.7));mist(1,.2,-2.4+4.8*t);note('Khối khí di chuyển')},
()=>{land(sea);slab(-3,0,4,6,sand,.32);F(n,j=>{pine(-1,j-2.5,1.8);R(-1,-1,-.35,-1.8,rust,.08,j-2.5)});note('Đai rừng ven bờ')},
()=>{land();F(8,j=>slab(j-3.5,0,1,5,sand,.4+j*.3));slab(0,0,10,6,sea,.2+2*t);note('Mực nước giả định')},
()=>{land();lake(3,0,4,6);F(3,j=>{x=i<3?1:-1;y=j-1;A(-3*x,y,3*x,y,I)});mist((i%3-1)*2,2,0);note(i<3?'Hướng gió A':'Hướng gió B')},
()=>{land();lake(0,0,2+5*t,6);house(-4,1,.6);slab(4,0,.3,6,rust,1);note('Diện tích ngập giả định')},
()=>{land(sea);slab(-3.8,0,2.4,6,grass,.5);drum(2,-2,0,1.45,.76,grass,1.22);boat(-1,-2.5+i,.7);note('Qua vùng nước giữa đảo và bờ')},
()=>{F(5,j=>slab(0,0,8,4,j===2?D:j%2?sand:rust,.67,-2+.67*j));F(n,j=>B(j-2.5,-.32,.8,.3,Y,2.1));note('Mặt cắt vỉa màu vàng')},
()=>{land(sand);F(2,j=>F(4,k=>pine(j*8-4,k*1.35-2)));F(n,j=>slab(j-2.5,0,1,1.6,grass));note('Khép khoảng trống giữa hai rừng')},
()=>{land();lake(-2.5,0,5,2);lake(2.5,0,5,2-1.5*t);slab(0,1.5,.3+t,3,sea,.25);field(2,2,3,1);note('Chuyển một phần nước tưới')},
()=>{land(sand);lake(3,0,4,6);house(-3,0,.9);mist(3-5*t,2,0);F(n,j=>R(3-5*t+j*.2,1,3-5*t+j*.2,0,I));note('Mây dông tới gần')},
()=>{land();lake(-4,0,2,6);field(1,0,7,5);F(n,j=>slab(.25,j*.82-2,7,.25,sea,.32));note('Kênh nhánh')},
()=>{land();slab(0,0,7,4,W,2);F(n,j=>slab(j-2.5,0,.89,3,I,.16,.02));sun(-3,2.4);note('Lắp tấm thu trên mái')},
()=>{land();peak(0,0,5,3,D);ring(0,-1.7+4*t,0,3-2.3*t,Y);note('Vành sinh cảnh')},
()=>{land();slab(-2,0,5,4,sand,1.4);slab(-2,0,5,4,rust,1.2-.99*t,-.6);slab(3,0,3,4,rust,.1+t);note('Vật liệu dịch xuống vùng thấp')},
()=>{land();slab(0,0,6,4,I,3-2.5*t);F(2,j=>slab(j*6-3,0,.38,5,D,3));S('Trữ lượng mẫu '+(60-10*i)+' phần')},
()=>{F(6,j=>slab(j*1.45-3.6,0,1.1,1,I,j===0?1+4*t:1-.8*t));note('Tổng không đổi')},
()=>{F(n,j=>city(j*1.6-4,0,[2,2.6,2.3,3.5,3.3,4.1][j],H));note('Chuỗi chỉ số giả định')},
()=>{F(6,j=>slab(0,j===i?1:0,7,4,[D,D,rust,clay,sand,grass][j],.6,-2+j*.62));note('Tách tầng đất')},
()=>{slab(0,0,7,4,D,2);slab(0,0,7,4,'604436',.18*n,0);F(n,j=>B(j-2.5,1.35,.8,.18,Y));note('Vật chất hữu cơ')},
()=>{land(sea);F(n,j=>drum(-3+j*.8,-2,0,1.5-j*.1,.34,sand));note('Bãi bồi mở rộng')},
()=>{F(6,j=>slab(j*1.4-3.5,0,1.37,4,j<n?clay:sand,2));note('Dải đỏ vàng')},
()=>{land(rust);F(6,j=>{x=j*1.4-3.5;slab(x,0,1.4,5,j<n?grass:D,j<n?1.2:.4);if(j<n)pine(x,0,1.6,-.8)});note('Hoàn thổ')},
()=>{slab(0,0,8,4,sea,2.8-2*t);drum(0,-2,0,.4,4,W);A(1,2,1,.8-2*t,Y);note('Mực nước quanh giếng')},
()=>{land();slab(-2,0,5,4,I,.4+2*t);slab(.8,0,.5,5,D,3);lake(3,0,4,1);note('Tạm trữ nước')},
()=>{land();lake(-3,0,4,1);F(n,j=>line3([-1,-1.72,0],[4,-1.72,j-2.5],I,.17));note('Minh họa phân lưu')},
()=>{land();lake(2,0,6,1);F(3,j=>{line3([-4,-1.7,j*2-2],[-1,-1.7,0],I,.14);ball(-4+3*t,-1.4,(j*2-2)*(1-t),.16,Y)});note('Các dòng hợp lại')},
()=>{land();peak(0,0,4,2.8);mist(-3,2,0);C(4*t,2.7-3*t,.34,H);note('Sườn khuất gió')},
()=>{land();F(3,j=>slab(j*4-4,0,.23,.23,W,3));F(n,j=>B(j*1.4-3.5,1.3,.78,.14,Y));note('Truyền tín hiệu')},
()=>{land();lake(0,0,5,6);F(n,j=>slab(j*1.4-3.5,0,1.38,1.4,W,.27,-1));note('Lắp nhịp cầu')},
()=>{land(sea);slab(-3,0,4,6,D,.5);boat(1,0,1.6);F(n,j=>slab(j%3-4,Math.floor(j/3)*2-1,.85,1.5,col[j],.8,-1.5));note('Hàng lên bến')},
()=>{land(D);F(6,j=>city(j%3*2.5-2.5,Math.floor(j/3)*2.5-1,j<n?4:.86,col[j]));note('Nâng tầng công trình')},
()=>{land();peak(-3,0,4,2);slab(-2,0,3,2,I,2);slab(0,0,.5,4,D,3);fan(2,-1,1.1,i*.4,4);note("Nước qua tua bin")},
()=>{tank(0,-1.6,4,2);plant(0,-.6,3);F(n,j=>C(1.5,2-j*.5,.13,I));note('Nước tới gốc')},
()=>{C(0,0,1.4,I);P([[-1,0],[-3,1+t],[-3,-1+t]],Y);C(.7,.3,.15,D,1.3);note('Đuôi cá')},
()=>{tree(-2,-2,3+t*2);plant(2,-2,2);note('So sánh thân')},
()=>{tank(0,0,5,3);B(0,-1.4+.2*n,4.8,.4*n,I);note('Đổ nước vào bát')},
()=>{C(-3,0,.64,Y);F(n,j=>arc(-3,0,1+j,-.5,.5,I));T(4,0,'Tai');note('Chuông rung')},
()=>{person(-4+Math.min(i,4)*1.6,-2);if(i===5)C(3,1,.19,Y);B(3,-1.9,2,.3,rust);S(i<4?'Đang chạy':'Dừng nghỉ')},
()=>{C(0,0,2,W);C(-2.5+5*t,0,2,'18364a',2.2);note('Minh họa phần sáng')},
()=>{sun(0,1);mist(-4+4*t,1,1.5);R(-5,-2,5,-2,M);note('Mây đi qua')},
()=>{person(0,-2);arc(0,.6,2,0,PI,I);R(0,.6,0,-1,W);F(n,j=>C(j-2.5,3.25-.2*cos(j),.12,I));note('Mưa phía trên ô')},
()=>{sun(-2,2);mist(4-6*t,2,1);if(i>2)F(i,j=>R(j-4,1,j-4,0,I));note('Từ nắng đến mưa')},
()=>{flower(-3,0,1);F(n,j=>C(-2+j*.8,.3*sin(j),.11,Y));T(3,0,'Mũi');note('Hương hoa')},
()=>{tank(3,0,3,3);F(5,j=>B(j<i?2+j*.48:j-4,j<i?-.6:1,.4,.48,col[j]));S('Còn '+(5-i)+' mẩu trên sân')},
()=>{person(-4,-2);F(n,j=>plant(j*.98-2,-2,1+j*.38));note('Khu vườn')},
()=>{C(0,-1,.55,Y);F(2,j=>R(0,3,(j?1:-1)*(2-1.45*t),-1,W,.12));note('Khép kẹp')},
()=>{tank(0,-1,5,2);B(0,2-2*t,5.5,.26,I);C(0,-1,.55,Y);note('Đậy nắp hộp')},
()=>{F(n,j=>arc(j%3*3-3,Math.floor(j/3)*3-1.5,1,0,2*PI,W));note('Bát trên bàn')},
()=>{R(-4,0,4,0,M,.2);F(n,j=>P([[j-3,0],[j-2.5,0],[j-2.5,1]],Y));note('Tìm gai nhọn')},
()=>{tree(-3,-2,3);B(-2,-2,4,.4,M);F(n,j=>B(1+j*.67,-2+.36*j,.61,1+j*.72,I));note('So sánh cảnh quan')},
()=>{B(0,-2,8,1,I);F(n,j=>C(j*1.2-3,-2,.14,Y));tree(-4,-1.5,3);note('Cây bên ao')},
()=>{B(0,-2,10,2,D);B(0,.2,10,.4,W);person(-4+8*t,.45,.85);cart(1,-2);note('Đi trên phần đường riêng')},
()=>{B(3,1,1.1,3,D);F(3,j=>C(3,2-j,.36,j===0?H:D,.4));cart(-4+5*t,-1);R(2,-2,2,-.5,W);note('Dừng trước vạch')},
()=>{person(-3+4*t,-1.5);B(0,0,4,3,I,1);C(-1,-1.4,.5,D,1.4);C(1,-1.4,.5,D,1.4);note('Khuất sau xe')},
()=>{R(-3,-3,3,3,rust,.15);F(n,j=>flower(j-2.5,j-2.5,.45));note('Hoa nở')},
()=>{B(0,-2,9,.4,D);B(0,-2+.32*i,9,.64*i+.03,I,.4);T(0,2,'Không đi vào vùng ngập');note('Nước dâng')},
()=>{R(0,3,0,0,W,.2);C(0,0,.35,Y);R(0,0,-2*sin(t*PI/2),-2*cos(t*PI/2),W,.2);note('Gập gối')},
()=>{river(i);F(5-i,j=>B(j*1.5-3,-1.5,.7,.51,W));S('Rác còn lại '+(5-i))},
()=>{river(i);P([[-4+6*t,-1],[-2+6*t,-1],[-3+6*t,-2]],rust);cart(2,1);note('Thuyền và xe')},
()=>{B(0,-1,5,1,D);F(n,j=>C(j*.78-2,0,.35,Y));T(0,-1,100*n+' g');note('Mỗi quả giả định 100 g')},
()=>{B(0,-2.6,8,1,rust);B(0,-.6,8,3,I,-.45);R(0,-2,0,-2+4*t,M,.12);flower(0,-2+4*t,.48);note('Từ đáy lên mặt nước')},
()=>{B(2,.3,4,.25,rust);B(-1,-1.8+t,2,.25,I);R(-1,-1.7+t,-1.8+.8*t,.7+t,W,.16);C(-1.8+.8*t,1.2+t,.45,Y);note('Điều chỉnh ghế')},
()=>{tank(0,-1,5,3);B(0,2-3*t,1.7,.6,I);C(.9,2-3*t,.38,Y);note('Xếp đèn pin')},
()=>{F(2,j=>R(j*2-1,-3,j*2-1,3,D,.16));x=PI*(1-t)/2;R(-3,-1,-3+6*cos(x),-1+4*sin(x),H,.17);note('Thanh chắn hạ')},
()=>{F(7,j=>B(j*1.35-4,-1,.82,2,W));person(-4+8*t,-1.8,.8);C(4,2,.38,M);note('Vạch qua đường')},
()=>{F(n,j=>mist(j*.58-3,.28*j,0));person(4,-2);note('Vùng có khói')},
()=>{F(2,j=>C(j*3-1.5,0,.85+.6*t,I));A(0,3,0,1,Y);note('Hít vào')},
()=>{person(0,-2,1.8);B(0,.45,.6+.24*i,1.4,I,.55);note('Áo khoác')},
()=>{B(0,0,5,6,W);F(n,j=>{B(.4,2.4-j,3,.16,D,.2);C(-1.8,2.4-j,.13,M,.3)});note('Đánh dấu từng mục')},
()=>{tank(0,0,3,4);B(0,-.5,2.8,2.8,I);B(0,3.5-1.5*t,3.2,.33,Y);note('Đóng nắp bình')},
()=>{tree(-3,-1,3.8);B(1,-2,7,2,I,-.5);C(-1+5*t,-2,.35,Y);note('Cá dưới ao')},
()=>{sun(-4,0);C(1,0,.8,I);arc(1,0,2,0,2*PI,D);C(1+2*cos(i*PI/3),2*sin(i*PI/3),.31,W);note('Quỹ đạo quy ước')},
()=>{sun(-4,0);wedge(0,PI,2.5,D);wedge(PI,2*PI,2.5,I);F(2,j=>C(2.2*cos(j*PI+i*.5),2.2*sin(j*PI+i*.5),.19,j?Y:H,.3));note('Hai vị trí đối diện')},
()=>{clock(7+i,0,0);S(['Ăn sáng','Học','Nghỉ ngắn','Học','Vận động','Ăn trưa'][i])},
()=>{arc(0,0,3,0,2*PI,Y);F(2,j=>C(j*2-1,.8,.23,W));F(16,j=>R(j*.2-1.6,-1+(1-2*t)*sin(j*PI/16),j*.2-1.4,-1+(1-2*t)*sin((j+1)*PI/16),M));note('Khóe miệng đổi vị trí')},
()=>{F(n,j=>box(0,j*.42-1.3,0,5,.17,4,W));S(n+' tờ có '+2*n+' mặt')},
()=>{R(-5,-1,5,-1,M);sun(3-t,-1+3*t);T(3,-2,'Đông');note('Bình minh')},
()=>{R(-3,0,3,0,W);R(0,-3,0,3,W);T(0,3.5,'Bắc');T(4,0,'Đông');T(-4,0,'Tây');T(0,-3.4,'Nam');A(0,0,2.8*sin(t*PI/2),2.8*cos(t*PI/2),Y);note('Quay phải')},
()=>{P([[-5,-2],[-3,3],[-1,-2]],M);P([[0,-2],[2,0],[5,-2]],Y);R(-5,-2+i,5,-2+i,W);note('So chiều cao')},
()=>{grid(10,10,j=>j<Math.round(71*t)?I:M);S(Math.round(71*t)+' ô nước trong 100 ô')},
()=>{R(-2,2,-2,-3,Y,.18);F(n,j=>{R(-2,1-j*.5,-2+(j%2?1:-1),-j*.56,Y);R(2,2,j*.7+.25,-2.6,I)});note('Trái rễ cọc · phải rễ chùm')},
()=>{wedge(0,2*PI,3,Y);wedge(0,2*PI,1.8,rust);F(n*3,j=>C(1.23*cos(j*.35),1.23*sin(j*.35),.18,D,.3));note('Hạt trong khoang')},
()=>{box(-2,1,0,2,2,2,Y);B(2,0,2*t+.01,2*t+.01,I);note('Khối và dấu in')},
()=>{F(10,j=>B(Math.floor(j/2)*1.8-3.6,(j%2-.5)*(4-2.7*t),.67,1,col[Math.floor(j/2)]));note('Đưa các cặp lại gần')},
()=>{R(-5,-1,5,-1,rust);F(7,j=>C(j*1.36-4,j<4?-.5:3-3.5*t,.37,j<4?I:Y));note('Chim về cành')},
()=>{F(i,j=>B(j-3,0,.72,3,I));F(3,j=>C(3,j-1,.24,Y));S(10*i+3+' đơn vị')},
()=>{B(-2,0,4,2,I);quad([[0,-1,0],[4*cos(t*PI),-1,4*sin(t*PI)],[4*cos(t*PI),1,4*sin(t*PI)],[0,1,0]],Y);note('Nếp giữa')},
()=>{F(3,j=>{C(j*3-3,0,.16,Y);T(j*3-3,-.6,'ABC'[j])});R(-3,0,3,0,I);arc(0,0,3,0,PI*t,M);note('Đánh dấu hai đầu AC')},
()=>{F(6,j=>C(3*cos(j*PI/3),3*sin(j*PI/3),.15,Y));F(n,j=>R(3*cos(j*PI/3),3*sin(j*PI/3),3*cos((j+1)*PI/3),3*sin((j+1)*PI/3),I));note('Nối điểm')},
()=>{river(i);x=-4+8*t;R(x,1,x-.7,1.6,W);R(x,1,x+.7,1.6,W);S(2*i+' m')},
()=>{R(-4,0,4,0,W);F(i*4,j=>B(j*.4-3.8,.5,.36,.7,j<10?M:Y));S(40*i+' cm')},
()=>{R(-4,-1,2,-1,I);R(2,-1,2,3,M);C(Math.min(2,-4+2*i),-1+2*Math.max(0,i-3),.22,Y);S(i+' km')},
()=>{B(0,0,7,3,M);T(0,0,'5 000 đồng');A(-2+i*.8,2,-2+i*.8,.6,Y);note('Mệnh giá mô phỏng')},
()=>{R(-4,0,2,0,I,.14);R(2,2-2*t,3.5,2-2*t,Y,.14);T(-1,-.6,'20 cm');T(3,2.6-2*t,'5 cm');note('Ghép đầu dây')},
()=>{F(3,j=>tank(j*3-3,-1,2.7,3));F(12,j=>C((j%3)*3-3+(Math.floor(j/3)%2-.5),2.6-3.5*t-Math.floor(j/6),.35,H));note('Ba giỏ')},
()=>{digits(397+i);note('Đếm tiếp')},
()=>{F(2,k=>F(3,j=>{x=j*2-2;B(x,k*2-1,1.7,1.5,j===Math.floor(i/2)?Y:D);T(x,k*2-1,(k?'592':'601')[j])}));A(Math.floor(i/2)*2-2,i%2?2.8:-2.8,Math.floor(i/2)*2-2,i%2?1.8:-1.8,M);note('Quan sát từng hàng')},
()=>{x=-4+8*t;arc(x,0,1,0,PI*2,I);R(x,0,x+sin(8*t),cos(8*t),Y);R(-5,-1,5,-1,W);note('Nhìn từ đầu trụ')},
()=>{F(3,j=>B(j-4,0,.72,3,M));F(8+i,j=>C(j%5*.73-.7,Math.floor(j/5)-1,.23,j<8?I:Y));S('28 + '+(10+i))},
()=>{F(n,j=>F(j+1,k=>box(k-j/2,2.5-j,0,.94,.94,.94,col[j])));S(n*(n+1)/2+' khối')},
()=>{F(6,j=>{x=(j%3-1)*2;y=(j<3?-1:1)*1.6*t+(1-t)*(j%2?1:-1);if(j<3)C(x,y,.61,col[j]);else B(x,y,1,1,col[j])});note('Tròn và vuông')},
()=>{F(2,j=>{x=j*5-2.5;tank(x,0,j?4:2,j?3:6);y=(j?2.8:5.6)*t;B(x,(j?-1.4:-2.8)+y/2,j?3.8:1.9,y+.01,I)});S(i*200+' mL mỗi bình')},
()=>{P([[-1,-2],[1,-2],[0,0]],W);R(-4,2*t,4,-2*t,Y);C(-3,.6+1.5*t,.53,I);C(3,1-1.5*t,.94,H);note('Bên đỏ nặng hơn')},
()=>{F(10,j=>B(j-4.5,0,.87,3.5,j<2*i?M:rust));S(2*i+' thanh đã sơn')},
()=>{F(n,j=>poly(F(6,k=>[2*cos(j*PI/3)+cos(k*PI/3+PI/6),2*sin(j*PI/3)+sin(k*PI/3+PI/6)]),Y));note('Quan sát từng ô')},
()=>{B(-4+8*t,1,1.2,1.3,I);F(10-2*i,j=>C(4-j*.8,-1,.25,Y));S('Đã nhặt '+2*i)},
()=>{digits(4020+i);S('4 nghìn · 2 chục · '+i+' đơn vị')},
()=>{grid(5,2,j=>D);F(2*i,j=>{x=(j%5-2)*1.64;y=(.5-Math.floor(j/5))*1.64;B(x,y,1.52,1.52,M,.28);T(x,y,'1000')});S(i*2000+' đơn vị')},
()=>{T(-2,0,'X');T(0,0,'I');T(3-t,0,'V');R(-.4,-.8,3.5-t,-.8,Y);note('Nhóm IV')},
()=>{F(n,j=>{B(j*1.6-4,0,1.4,2,I);T(j*1.6-4,0,'20')});S('Chưa chia '+(125-20*n))},
()=>{B(0,-2,6,.8,D);B(-1.5,-.5,2,2,M);B(1.5,2-2.5*t,2,2,Y);T(-1.5,-.5,'250 g');T(1.5,2-2.5*t,'350 g');note('Đặt gói thứ hai')},
()=>{bars([18,22+2*i],.15);note('Nhiệt độ °C')},
()=>{F(n,j=>{B(-1,j-2.5,5,.82,I);T(-1,j-2.5,100);B(2.5,j-2.5,1,.82,Y);T(2.5,j-2.5,5)});S(n+' nhóm 105')},
()=>{pencil(-4,1,7,Y);F(n*2,j=>R(-4+j*.62,-.6,-4+j*.62,0,W));note('Từng vạch nhỏ')},
()=>{grid(10,6,j=>j<20?H:j<20+i?Y:I);S('60 − (20 + '+i+')')},
()=>{F(6,j=>{x=j*1.5-3.75;B(x,0,1.36,1.8,j<3?M:I);T(x,0,'125304'[j])});A(3.75-1.5*i,2.5,3.75-1.5*i,1);note('Từ phải sang trái')},
()=>{grid(10,10,j=>j<20*i?M:D);S(i*20+' dm²')},
()=>{F(10,j=>B(j-4.5,0,.9,2,j<i?I:D));S(i*100+' kg')},
()=>{x=PI/4+t*.34;y=3.8*cos(x);z=3.8*sin(x);poly([[y,0],[0,z],[-y,0],[0,-z]],I);note('Giữ nguyên cạnh')},
()=>{x=3*cos(.25+t*PI/3);y=3*sin(.25+t*PI/3);poly([[-3,-1],[1,-1],[1+x,-1+y],[-3+x,-1+y]],Y);C(-3+x,-1+y,.19,H);note('Thanh liên kết')},
()=>{wedge(0,n*PI/3,3,Y);F(n,j=>R(0,0,3*sin(j*PI/3),3*cos(j*PI/3),D));S(n+' phần trên 6')},
()=>{arc(0,0,3,0,PI*2,I);polygon(3+i,3);S(3+i+' cạnh')},
()=>{F(n,j=>B([0,0,0,0,-1.6,1.6][j],[-2.4,-.8,.8,2.4,-.8,-.8][j],1.54,1.54,col[j]));note('Mạng chữ thập')},
()=>{C(0,0,.7,Y);F(n,j=>C(1.7*cos(j*PI/3),1.7*sin(j*PI/3),.79,H));note('Ghép cánh')},
()=>{arc(0,0,1.5,0,PI*2,W);arc(0,0,1.5+1.5*t,0,PI*2,Y);S('Tỉ số diện tích '+fmt((1+t)**2))},
()=>{poly([[-4,-2],[4,-2],[2,2],[-2,2]],W);R(-4,-2,-4+8*t,-2,Y);R(-2,2,-2+4*t,2,Y);note('Hai đáy vàng')},
()=>{net();R(-2,-1,-2,2,M);R(-2,-1,2,-1,M);R(-2,2,-2+4*t,2-3*t,Y);note('Nối cạnh huyền')},
()=>{B(0,0,8,6,rust);B(0,0,8-2*t,6-2*t,M,.3);S('Viền '+fmt(t)+' m')},
()=>{C(0,0,.16,Y);R(0,0,3,0,I);A(0,0,3*cos(t*PI),3*sin(t*PI),M);S(180*t+'°')},
()=>{wedge(0,.8*PI,3,I);wedge(.8*PI,1.5*PI,3,Y);wedge(1.5*PI,(1.5+.5*t)*PI,3,M);S('Nhóm xanh lá '+5*i+'%')},
()=>{plot([2,4,7,6,3,1],0,8);note('Giá trị theo thời gian')},
()=>{grid(6,6,j=>j%6<n&&Math.floor(j/6)===j%6?Y:col[Math.floor(j/6)]);F(n,j=>C(j*.98-2.45,2.45-j*.98,.16,W,.34));note('Mỗi hàng là một lớp')}];observation="";scenes[g]();return out}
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
 set('grade','Lớp '+L.grade+' • '+L.subject+' • '+L.code);set('name',L.title);set('goal',(L.g<100?'Sa bàn minh họa, không theo tỉ lệ. ':'')+L.english);set('question','Điền vào chỗ trống. '+L.question);set('why',L.why);set('line',L.english);set('tip','Chạy mẫu hoặc chọn từng bước. Lưu A và B để so sánh. Kéo hình để đổi góc nhìn.');
 $('layer').max=6;$('answer').open=$('reveal').checked=false;$('clear').click();logs.clear();for(let k of ['log','reply','response','memo','area']){$(k).value='';set(k,'')}
 $('guess').replaceChildren(new Option('Chọn dự đoán',''));for(let s of (L.id%2?[L.yes,L.no]:[L.no,L.yes]))$('guess').add(new Option(s,s));
 try{for(let k of ['memo','guess'])$(k).value=localStorage.getItem('xr35-'+L.id+k)||''}catch{}
 $('check').onclick=()=>set('response',!$('guess').value?'Em hãy chọn một đáp án.':($('guess').value===L.yes?'Đúng rồi. ':'Em thử xem lại. ')+L.why)
 $('picks').replaceChildren();for(let k=1;k<=6;k++){let b=document.createElement('button');b.textContent='Bước '+k;b.onclick=()=>{$('layer').value=k;adjust()};$('picks').append(b)}
 set('challenge','Tìm bước có hình giống mẫu dưới đây. Chọn bước trên mô hình rồi đối chiếu.');target=2+L.id%5;preview=true;yaw=pitch=0;if(L.g<100){yaw=.32;pitch=.32}$('zoom').value=100;$('layer').value=target;draw();let c=document.createElement('canvas');c.width=480;c.height=345;c.getContext('2d').drawImage(cv,0,0,480,345);$('sample').src=c.toDataURL('image/webp');preview=false;reset();if(L.g<100){yaw=.32;pitch=.32;draw()}
 $('verify').onclick=()=>{stop();$('area').value=record();set('reply',+$('layer').value===target||cvMatches(c)?'Đúng hình mẫu. '+record():'Chưa khớp ở bước '+$('layer').value+'. Hãy nhìn chính diện rồi thử lại.')}
}
function cvMatches(c){let a=yaw,b=pitch,z=$('zoom').value;yaw=pitch=0;if(L.g<100){yaw=.32;pitch=.32}$('zoom').value=100;preview=true;draw();let d=c.cloneNode();d.getContext('2d').drawImage(cv,0,0,480,345);let ok=d.toDataURL()===c.toDataURL();preview=false;yaw=a;pitch=b;$('zoom').value=z;draw();return ok}
