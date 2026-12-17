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

const scenes=[()=>{B(0,-2,6,1,rust);B(0,2,7,.14,I);F(10,j=>{x=j*.56-2.5;C(x,j<2*i?1.8:-1.55+((i+j)%4)*.65,.12,I)});S(2*i+' giọt đọng trên kính')},
()=>{F(7,j=>B((j%4-1.5)*1.2,Math.floor(j/4)-1,1.08,.92,j<n?H:D,0,1));F(n,j=>A(j-2.5,2,j-2.5,.7,I));S('Không khí đến bề mặt · '+n)},
()=>{x=1.4+t*1.6;arc(0,0,x,0,2*PI,I);C(0,-x*.16,x*.72,Y);C(0,x*.64,x*.22,M);T(0,-.6,'Noãn hoàng');A(-4,2,-x*.86,x*.5);T(-4,2.5,'Lớp bao');S('Phóng to minh họa ×'+n)},
()=>{F(3,j=>{x=3.5*j-3.5;plant(x,-2,[.8,2.4,4][j]);T(x,-2.7,['Rêu','Dương xỉ','Cam'][j]);if(j===1&&i>=2)F(4,k=>C(x+.14*k,k*.14-.54,.075,rust));if(j===2&&i>=4)C(x,1.6,.45,'ff9833')});x=Math.floor(i/2)*3.5-3.5;A(x,3.3,x,2.55-i%2*.24,Y);S(['Rêu','Thảm rêu thấp','Dương xỉ','Túi bào tử','Cây cam','Quả có hạt'][i])},
()=>{x=-3+i;F(9,j=>C(x+j*.19-.8,0,.65-.024*(j-4)**2,M));C(x,0,.24,I,.62);C(x+.7,.17,.1,H,.45);F(24,j=>R(x+1+j*.08,.35*sin(j*.3+i),x+1.08+j*.08,.35*sin(j*.3+.3+i),Y,.035));T(x,1,'Nhân');T(x+2,-1,'Roi');S('Đường bơi · '+n)},
()=>{F(12,j=>{x=(j%3-1)*3.1;y=(Math.floor(j/3)-1.5)*1.37;B(x,y,3,1.29,j===i?Y:M);B(x,y,2.82,1.12,D,.18);C(x-.98,y,.21,I,.39)});A(i%3*3.1-4.08,Math.floor(i/3)*1.37-.94,i%3*3.1-4.08,Math.floor(i/3)*1.37-1.77,Y,.7);S('Tìm nhân ở ô '+n)},
()=>{F(2,j=>{x=5*j-2.5;T(x,2,j?'Muối':'Đường');B(x,-1.4,4,.18,D);F(12,k=>B(x+k%4*.7-1.05,Math.floor(k/4)*.52-1,.58,.45,j?W:[W,'ffefb3',Y,rust,'934e30','462f2d'][i]));F(n,k=>A(x-1.5+k*.6,-2.7,x-1.5+k*.6,-1.7,H))});S('Cùng thời gian nhận nhiệt · '+n)},
()=>{tank(0,0,5,6);B(0,1.9,.3,3,rust);F(8,j=>C(2*cos(j*.78),2.4*sin(j*.78),.14,I));P([[-.28,-.06],[0,.65+n*.28],[.28,-.06]],Y,.45);C(0,.15,.28+i*.065,H,.16);S('Tàn đỏ sáng dần · '+n)},
()=>{F(6,j=>B(-4.6+j*.7,0,.61,2.4,j<i?D:I));F(6-i,j=>A(-1.1-j*.7,2.7,-1.1-j*.7,1.4,Y));R(-3,-1.4,3,-1.4,W);fan(3,0,1.8,2*t-t*t,4);S(6-i+' dải nhận sáng')},
()=>{B(0,-1.75,8,2.8,rust,-.6);C(0,-.45,.43,Y);if(i)R(0,-.56,-.3*t,-.56-2.25*t,W);if(i>1)plant(0,-.34,(i-1)*.83,.25);S(['Hạt','Rễ nhú','Chồi nhú','Thân vươn','Lá mở','Cây non'][i])},
()=>{tank(0,0,7,5);B(0,2.5,7,.16,W);F(6,j=>C(j-2.5,-2,.38,Y));F(15,j=>C(j%5*1.25-2.5,Math.floor(j/5)*1.1-.7,.23,j<i*2?H:I));T(-2,3.1,'Xanh • O₂');T(2,3.1,'Đỏ • CO₂');S('Tỉ lệ khí minh họa · '+n)},
()=>{F(17,j=>B((j-8)*.46,0,.47,1+3.4*cos((j-8)*.18),Math.abs(j-8)<=2?(i<3?D:'dbc67b'):j<4*(i-2)?'6853ad':i>=3?'dbc67b':'57c77c'));R(-4.5,0,4,0,W,.035,.3);S(['Che giữa lá','Chiếu sáng','Bỏ tấm che ở bước sau','Thử iodine','Quan sát vùng đổi màu','Đối chiếu dải giữa'][i])},
()=>{B(0,0,9,5,'344654',-.5);F(24,j=>C((j%6-2.5)*1.38,(Math.floor(j/6)-1.5)*1.16,.25,(j*7)%24<8+3*i?'405365':W));S('Thế hệ '+n+' · '+(8+i*3)+'/24 cá thể tối màu')},
()=>{tank(0,0,5,5);B(0,-1,4.8,2.9,'477993',-.3);F(12,j=>B(0,3.4-j*.31-t*1.7,1,.31,3.4-j*.31-t*1.7<.45?'5ba8ff':'c298ee'));S('Vạch tiếp xúc · '+n)},
()=>{tank(0,0,7,5);F(n*5,j=>C((j%6-2.5)*1.02+.2*sin(i+j),Math.floor(j/6)-1.92+.14*cos(i+j),.2,j%2?I:H));S(5*n+' hạt trong cùng thể tích')},
()=>{F(2,k=>{x=k*5-2.5;tank(x,0,4,5);T(x,3,k?'CaCO₃':'NaCl');F(15,j=>C(x+(j%5-2)*.68,-2.18+Math.floor(j/5)*.36+(k?0:t*(1.2+2.3*(j%3)/2)),.16,k?W:j%2?Y:I))});S('Quan sát phần đáy · '+n)},
()=>{tank(0,0,7,5);F(10,j=>{x=j%5*1.2-2.4;y=Math.floor(j/5)*1.8;if(j<2*i)B(x,-2.15+.45*Math.floor(j/5),.52,.4,W);else{C(x-.26,y,.18,I);C(x+.26,y,.18,Y)}});T(0,3,'Ag⁺ + Cl⁻ → AgCl ↓');S(2*i+' cụm kết tủa minh họa')},
()=>{B(0,-1.8,9,1.5,rust);F(15,j=>{B((j-7)*.62,1,.58,.8,j<5?H:j<7?Y:j===7?M:I);T((j-7)*.62,1,j)});x=4+.4*i;A((x-7)*.62,2.7,(x-7)*.62,1.5);S('pH minh họa '+fmt(x))},
()=>{tank(0,0,5,5);B(0,-.75,4.8,3.4,['bedde0','a7d4ed','82c7f2','60b7fa','429dec','2781da'][i],-.4);F(15-3*i,j=>B(j%5*.76-1.52,-2.2+Math.floor(j/5)*.4,.51,.34,'202735'));T(0,2,'CuO + H₂SO₄ → CuSO₄ + H₂O');S('CuO còn lại · '+(15-3*i)+' phần')},
()=>{tank(0,0,6,5);R(-4,3,-2,-1.8,I,.1);F(6,j=>C(-2+.22*sin(j),-1.8+j*.54,.12,I));F(i*9,j=>C(1.5+1.15*cos(2*j)-j%3,-1.95+j%9*.43,.11,W));S('CO₂ chưa dư · '+n)},
()=>{tank(0,0,7,4);F(2,j=>B(j*8-4,1.6,1,.28,D));B(0,-2+.1*(5-i),6.8,.2*(5-i)+.01,W);F(4*i,j=>C(2.9*sin(j*5),-1+j%5*.52,.115,I));S('Cặn còn '+(5-i)+'/5')},
()=>{tank(-1,0,5,5);B(-1,-.75,4.8,3.3,col[5-i]);B(3,0,.36,5,W);B(3,-2+2*t,.21,.4+4*t,H,.23);C(3,-2.5,.43,H);T(3,3,'Nhiệt độ');S('Minh họa nguy cơ tỏa nhiệt · '+n)},
()=>{F(2,j=>{x=4*j-2;T(x,2,j?'Dung dịch HCl':'Nước trung tính');F(10,k=>B(x,-2+k*.35,1.4,.35,j&&k<2*i?H:'ad89de'))});S('Đối chứng bằng nước · '+n)},
()=>{C(0,0,.86,M);T(0,0,'CO₃²⁻');F(2,j=>{x=(j?1:-1)*(1.56+2.4*t);C(x,0,.58,Y);T(x,0,'Na⁺')});F(6,j=>C((2+t)*cos(j*PI/3+.45),(2+t)*sin(j*PI/3+.45),.16,I));S('Điện tích tổng +2 − 2 = 0')},
()=>{F(6,j=>{x=(j-2.5)*1.26;y=1.65-t*3;C(x*(1-t)+(Math.floor(j/2)-1)*2.55*t+(j%2-.5)*t,y,.24,W)});F(3,j=>C((j-1)*2.55,-1.85,.36,H));T(0,3,'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O');S('Theo dấu riêng 6 H · '+n)},
()=>{F(8,j=>box((j%2-.5)*(2+2*t),(Math.floor(j/2)%2-.5)*(2+2*t),(Math.floor(j/4)-.5)*(2+2*t),1.99,1.99,1.99,col[j%6]));S(i?'Xoay để nhìn 8 khối nhỏ':'Khối ban đầu · cạnh 4')},
()=>{T(-3,2.6,'Acid + alcohol');T(3,2.6,'Ester + nước');A(-1,.55,1,.55);A(1,-.55,-1,-.55,M);F(6,j=>{x=j<[0,1,2,3,4,3][i]?3:-3;y=j*.76-2;B(x-.5,y,.8,.51,x>0?M:Y);C(x+.5,y,.23,x>0?I:H)});S(['Ban đầu','Tạo ester','Chiều thuận','Tiếp tục','Có sản phẩm','Minh họa chiều nghịch'][i])},
()=>{B(0,-2,7,.8,D);T(0,-2,810-i*2+' g');tank(0,0,5,3);F(10-2*i,j=>B((j-4.5)*.47,-1.2,.42,.42,W));T(0,2.4,'Nồi khô • cân sau mỗi lần');S('Cặn đã mất '+i*2+' g')},
()=>{F(20,j=>{x=(j%5-2)*2;y=(Math.floor(j/5)-1.5)*1.35;B(x,y,.82,.51,M);C(x+.48+(j===7?.62*t:0),y,.19,Y)});T(0,3.2,'CH₃COOH ⇌ H⁺ + CH₃COO⁻');S('Một phân tử phân li · không theo tỉ lệ')},
()=>{tank(0,0,4,6);F(2,j=>{x=j*3.66-1.83;F(i*3,k=>B(x,-2.75+k*.35,.24,.33,W));F(15-3*i,k=>C(x*.58,-2.55+.35*k,.1,I))});S('Ag⁺ → Ag · '+3*i+' dải mỗi bên')},
()=>{F(2,j=>{x=j*5-2.5;B(x,-1.6,2.75,1,M);T(x,-1.6,'C₂H₅O');C(x*(1-t)+(j-.5)*.7*t,-.7+3*t,.35,W);C(x+1.4*(1-t),1-1.65*t,.44,Y);T(x+1.4*(1-t),1-1.65*t,'Na')});S(i===5?'Hai H tạo H₂':'Theo dõi H của nhóm OH · '+n)},
()=>{tank(0,1,5,3);B(0,.65,4.85,2.1,I,-.2);P([[-.76,-2.65],[0,-.72],[.76,-2.65]],H);F(n,j=>A(-2+j*.8,-1.6,-2+j*.8,.1,Y,.36));T(0,1,'Nước');S('Nhiệt truyền lên trên · '+n)},
()=>{R(-1,0,1,0,W);if(i<3)R(-1,-.24,1,-.24,W);F(2,j=>{x=j?1:-1;C(x,0,.47,D);T(x,0,'C');C(x*(.43+.57*t),3-1.8*t,.4,rust);T(x*(.43+.57*t),3-1.8*t,'Br');if(i>=3)R(x,0,x,3-1.8*t,W);F(2,k=>{R(x,0,x*(1.4+k),-1,W);C(x*(1.4+k),-1,.23,W)})});S(i<3?'C=C và Br₂':'Br–CH₂–CH₂–Br')},
()=>{T(0,3,'2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O');F(26,j=>{x=(Math.floor(j/2)-6)*.74+(j%2-.5)*.31;y=1.5;C(x,y-t*(j<16?2:3.7),.145,j<16?Y:I)});T(0,-3,'Vàng • O trong CO₂     Xanh • O trong H₂O');S('Theo dấu 26 nguyên tử O · '+n)},
()=>{x=i*PI/3;R(-4,1,4,1,D);F(60,j=>R(j/7.5-4,1+1.45*sin(j*PI/30),(j+1)/7.5-4,1+1.45*sin((j+1)*PI/30),M));C(-4+i*8/6,1+1.45*sin(x),.21,Y);meter(sin(x));S('Góc pha '+60*i+'° · '+(Math.abs(sin(x))<.01?'Qua zero':sin(x)>0?'Chiều dương':'Chiều âm'))}];observation="";scenes[g]();return out}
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
 set('grade','Lớp '+L.grade+' • '+L.subject+' • '+L.code);set('name',L.title);set('goal','Bài đối chiếu • '+L.ref);set('question',L.question);set('why',L.why);set('line',L.english);set('tip','Mô hình minh họa, không tự làm thí nghiệm. Chạy mẫu hoặc chọn từng bước. Lưu A và B để so sánh. Kéo hình để đổi góc nhìn.');
 $('layer').max=6;$('answer').open=$('reveal').checked=false;$('clear').click();logs.clear();for(let k of ['log','reply','response','memo','area']){$(k).value='';set(k,'')}
 $('guess').replaceChildren(new Option('Chọn dự đoán',''));for(let s of (L.id%2?[L.yes,L.no]:[L.no,L.yes]))$('guess').add(new Option(s,s));
 try{for(let k of ['memo','guess'])$(k).value=localStorage.getItem('xr32-'+L.id+k)||''}catch{}
 $('check').onclick=()=>set('response',!$('guess').value?'Em hãy chọn một đáp án.':($('guess').value===L.yes?'Đúng rồi. ':'Em thử xem lại. ')+L.why)
 $('picks').replaceChildren();for(let k=1;k<=6;k++){let b=document.createElement('button');b.textContent='Bước '+k;b.onclick=()=>{$('layer').value=k;adjust()};$('picks').append(b)}
 set('challenge','Tìm bước có hình giống mẫu dưới đây. Chọn bước trên mô hình rồi đối chiếu.');target=2+L.id%5;preview=true;yaw=pitch=0;$('zoom').value=100;$('layer').value=target;draw();let c=document.createElement('canvas');c.width=480;c.height=345;c.getContext('2d').drawImage(cv,0,0,480,345);$('sample').src=c.toDataURL('image/webp');preview=false;reset();if(L.code==="L08-234"){yaw=.52;pitch=.38;draw()}
 $('verify').onclick=()=>{stop();$('area').value=record();set('reply',+$('layer').value===target||cvMatches(c)?'Đúng hình mẫu. '+record():'Chưa khớp ở bước '+$('layer').value+'. Hãy nhìn chính diện rồi thử lại.')}
}
function cvMatches(c){let a=yaw,b=pitch,z=$('zoom').value;yaw=pitch=0;$('zoom').value=100;preview=true;draw();let d=c.cloneNode();d.getContext('2d').drawImage(cv,0,0,480,345);let ok=d.toDataURL()===c.toDataURL();preview=false;yaw=a;pitch=b;$('zoom').value=z;draw();return ok}
