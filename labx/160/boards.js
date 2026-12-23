window.build160=function(T,root,num){
"use strict";
const {cos,sin,sqrt,pow,abs,max,min,PI:P}=Math,tau=P*2;
const v=(...a)=>new T.Vector3(...a),clamp=u=>min(1,max(0,u)),ease=u=>(u=clamp(u),u*u*(3-2*u));
const wave=t=>ease((6-abs(6-t)-.55)/4.05);
let seed=2379,rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const cached=new Map(),mat=(c,r=.69,m=0)=>{
 if(c?.isMaterial)return c;let idx=[c,r,m].join(' ');
 if(!cached.has(idx))cached.set(idx,new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:T.DoubleSide}));
 return cached.get(idx)
};
const group=(g,x=0,y=0,z=0)=>{let d=new T.Group();g.add(d);d.position.set(x,y,z);return d};
function mesh(g,geo,c,x=0,y=0,z=0){let d=new T.Mesh(geo,mat(c));d.position.set(x,y,z);g.add(d);return d}
const unitBox=new T.BoxGeometry(1,1,1),orb=new T.SphereGeometry(1,24,16),small=new T.SphereGeometry(1,9,6);
function shape(g,geo,x,y,z,w,h,d,c){let o=mesh(g,geo,c,x,y,z);o.scale.set(w,h,d);return o}
const box=(g,...p)=>shape(g,unitBox,...p),egg=(g,...p)=>shape(g,orb,...p),bud=(g,...p)=>shape(g,small,...p);
function cylinder(g,x,y,z,r,h,c,top=r,segments=36){return mesh(g,new T.CylinderGeometry(top,r,h,segments),c,x,y,z)}
function ring(g,x,y,z,r,d,c){return mesh(g,new T.TorusGeometry(r,d,9,54),c,x,y,z)}
function rod(g,a,b,r,c,top=r,n=12){let A=v(...a),B=v(...b),d=B.clone().sub(A);
 let o=cylinder(g,...A.lerp(B,.5).toArray(),r,d.length(),c,top,n);
 o.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());return o}
function tube(g,pts,r,c,n=24){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(x=>v(...x))),n,r,7,false),c)}
function rounded(g,x,y,z,w,h,d,r,c){
 const a=w/2-r,b=h/2-r,s=new T.Shape();
 s.moveTo(-a,-h/2);s.lineTo(a,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-b);s.lineTo(w/2,b);s.quadraticCurveTo(w/2,h/2,a,h/2);s.lineTo(-a,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,b);s.lineTo(-w/2,-b);s.quadraticCurveTo(-w/2,-h/2,-a,-h/2);
 return mesh(g,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.009,bevelThickness:.008,bevelSegments:3,curveSegments:6}).translate(0,0,-d/2),c,x,y,z)
}
function texture(fn,sz=512,r=.72){
 const c=document.createElement('canvas');c.width=c.height=sz;fn(c.getContext('2d'),sz);
 const map=new T.CanvasTexture(c);map.anisotropy=4;
 if(T.SRGBColorSpace)map.colorSpace=T.SRGBColorSpace;else map.encoding=T.sRGBEncoding;
 return new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:r})
}
function grain(base,kind=0){return texture((a,n)=>{
 a.fillStyle=base;a.fillRect(0,0,n,n);
 for(let i=0;i<(kind?20000:1050);i++){
  a.strokeStyle=rand()<.55?'rgba(36,12,4,'+(.035+rand()*.14)+')':'rgba(255,237,182,'+(.04+rand()*.17)+')';
  let x=rand()*n,y=rand()*n;a.beginPath();a.moveTo(x,y);
  if(kind)a.lineTo(x+rand()*3.5,y+rand()*2);else a.bezierCurveTo(x+.7,y+58,x+14*rand(),y+98,x+1,y+167);
  a.lineWidth=.5+rand()*1.3;a.stroke()
 }
 if(!kind)for(let i=0;i<13;i++){a.strokeStyle='#3015002f';a.strokeRect(.5+i*n/13,0,n/13,n)}
})}
const wood=grain('#a86a3e'),dark=grain('#744127'),light=grain('#d9ac72'),brass=mat(0xc38939,.32,.56),steel=mat(0x78969c,.36,.62);
function shade(g,x,y,z,w,d){
 let m=new T.MeshBasicMaterial({color:0x171424,transparent:true,opacity:.085,depthWrite:false});
 for(let i=0;i<5;i++)bud(g,x,y+.001*i,z,w*(1-i*.095),.002,d*(1-i*.095),m)
}
function board(g,w=3.1,h=1.84,y=-1,c=wood){
 let o=rounded(g,0,y-.072,0,w,h,.135,.116,c);o.rotation.x=-P/2;o.position.set(0,y-.141,0);
 let u=rounded(g,0,y-.139,0,w-.11,h-.11,.069,.082,dark);u.rotation.x=-P/2;u.position.set(0,y-.21,0);
}
function badge(g,x,y,z,w,h,word,color,bg,size=.66){
 let m=texture((a,n)=>{a.fillStyle=bg;a.fillRect(0,0,n,n);a.fillStyle=color;a.font='700 '+(n*size)+'px Arial';a.textAlign='center';a.textBaseline='middle';a.fillText(word,n/2,n*.53,n*.9)},256);
 return mesh(g,new T.PlaneGeometry(w,h),m,x,y,z)
}
const foliage=[0x518837,0x416d2b,0x759e3d,0x659742,0x97b843,0x325d26];
let leafGeo=new T.PlaneGeometry(1,1,5,8),p=leafGeo.attributes.position;
for(let i=0;i<p.count;i++){let a=p.getX(i),b=p.getY(i)+.5;p.setXYZ(i,a*pow(max(0,sin(P*b)),.72),b,.11*sin(P*b)-.12*abs(a)+.07*b*b)}
leafGeo.computeVertexNormals();
function leaf(g,x,y,z,l,w,tilt,axis,c){let u=shape(g,leafGeo,x,y,z,w,l,l*.65,c??foliage[Math.floor(6*rand())]);u.rotation.set(tilt,axis,0,'YXZ');return u}
function branch(g,a,b,r,c=dark){return rod(g,a,b,r,c,r*.43,9)}
function batch(g){
 let sets=new Map();
 for(let a of g.children.slice()){if(!a.isMesh||a.material.transparent||a.isInstancedMesh)continue;
 let k=a.geometry.uuid+'_'+a.material.uuid;
 if(!sets.has(k))sets.set(k,[]);sets.get(k).push(a)}
 for(let arr of sets.values())if(arr.length>=5){
  let m=new T.InstancedMesh(arr[0].geometry,arr[0].material,arr.length);
  arr.forEach((a,i)=>{a.updateMatrix();m.setMatrixAt(i,a.matrix);g.remove(a)});m.frustumCulled=false;g.add(m)}
}

function mark(g,word,explain){g.userData.topic=word;g.userData.note=explain;return g}

const set=group(root),scenes={};
// Xưởng 157. Tạo bề mặt tham số, vải căng, nhánh cây và mặt nước.
const V157=(()=>{
function patch(g,n,m,fn,c){
 const a=new T.PlaneGeometry(1,1,n,m),p=a.attributes.position;
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)p.setXYZ(j*(n+1)+i,...fn(i/n,j/m));
 a.computeVertexNormals();return mesh(g,a,c)
}
function base(g,color,y=-.91,d=2.04){
 let f=rounded(g,0,y-.09,0,3.58,d,.15,.21,dark);f.rotation.x=-P/2;
 let s=rounded(g,0,y,0,3.55,d-.03,.047,.2,color);s.rotation.x=-P/2;return s
}
function sea(g){
 let m=texture((a,n)=>{let c=a.createLinearGradient(0,0,35,n);c.addColorStop(0,'#13607a');c.addColorStop(.5,'#208998');c.addColorStop(1,'#65bdad');a.fillStyle=c;a.fillRect(0,0,n,n);for(let j=0;j<1800;j++){a.fillStyle=j%5?'#d2f8ec32':'#002f5227';a.fillRect(rand()*n,rand()*n,3+rand()*30,.35+rand()*1.6)}},512,.24);
 base(g,m);
 const water=patch(g,76,40,(a,b)=>{let x=a*2-1,z=b*2-1;return [x*(1.741-.07*pow(z,10)),-.855+.019*sin(x*18+z*21)+.012*sin(15*x-34*z)+.008*sin(59*x),z*(.97-.08*pow(x,14))]},m);
 const sp=group(g);for(let i=0;i<95;i++){let x=rand()*3.17-1.58,z=rand()*1.72-.86;bud(sp,x,-.828,z,.013+.054*rand(),.004,.006,0xd8faf2)}batch(sp);
 return u=>{sp.position.x=.06*sin(7*u);water.scale.y=1+.006*sin(18*u)}
}
function hull(g,w,h,d,paint){
 let layer=(a,b)=>{let x=a*2-1;return [x*w*(.44+.06*b),h*(b+.095*x*x),d*.5*(1-pow(abs(x),3.6))*pow(.08+b*.92,.52)]};
 for(let k of [-1,1]){
  patch(g,40,8,(a,b)=>{let [x,y,z]=layer(a,b);return [x,y,z*k]},paint);
  for(let f of [.26,.84,1])tube(g,Array.from({length:21},(_,i)=>{let [x,y,z]=layer(i/20,f);return [x,y,k*z]}),f===1?.012:.007,f===.26?0xac4128:brass,40);
 }
 patch(g,40,4,(a,b)=>{let [x,y,z]=layer(a,1);return [x,y,z*(2*b-1)]},light);
}
function flora(g,x,y,z,h,n=8){
 for(let j=0;j<n;j++){let a=j*2.4;leaf(g,x,y,z,h*(.58+.4*rand()),h*(.13+rand()*.22),.37+.89*rand(),a)}
}
function flower(g,x,y,z,r,c){const k=group(g,x,y,z);k.rotation.x=-.5-.68*rand();k.rotation.y=rand()-.5;
 for(let i=0;i<5;i++){let a=i*tau/5;let h=bud(k,r*cos(a)*.56,r*sin(a)*.56,0,r*.59,r*.4,.18*r,c);h.rotation.z=a}
 bud(k,0,0,.1*r,.32*r,.32*r,.27*r,0xecab20);batch(k);return k}
function pickets(g,n=15,x=-1.53,z=-.7){
 for(let y of [-.73,-.46])box(g,x+(n-1)*.11,y,z-.055,n*.22,.069,.059,dark);
 for(let j=0;j<n;j++){let a=x+j*.22;box(g,a,-.606,z,.153,.553,.06,light);cylinder(g,a,-.29,z,.107,.081,light,.005,4).rotation.y=P*.25;bud(g,a,-.46,z+.031,.014,.014,.008,steel)}
 batch(g)
}
function gull(g){
 const e=group(g),iv=0xf4f2e7,grey=0xb8c5cd,ink=0x25374b,wing=[];
 patch(e,34,24,(a,b)=>{let q=sin(a*P),w=pow(q,.68)*(.1+.14*a);return [-.65+1.13*a,.04+.085*a+sin(b*tau)*w*.97-.04*sin(P*a),cos(b*tau)*w]},iv);
 egg(e,.41,.21,0,.205,.179,.168,iv);rod(e,[.556,.21,0],[.811,.175,0],.062,0xe9a120,.022);rod(e,[.8,.18,0],[.79,.13,0],.025,0xb96324,.009);
 for(let s of [-1,1]){
  egg(e,.483,.257,.146*s,.032,.034,.014,ink);bud(e,.492,.265,.159*s,.008,.009,.005,0xffffff);
  let w=group(e,.055,.145,.115*s);wing.push([s,w]);
  patch(w,21,14,(a,b)=>{let width=(1-a*.8)*(.52+.21*sin(P*a));return [.108*sin(P*a)-.45*a*a+(b-.6)*width,.15*sin(a*P)+.053*sin(b*P)-.085*a*a,1.27*a*s]},grey);
  for(let j=0;j<13;j++){let t=j/13,r=.29*(1-.25*t),m=egg(w,-.25+.125*sin(P*t)-.325*t*t,.13*sin(t*P)-.041*t,t*1.26*s,r,.02,.079,j<9?iv:ink);m.rotation.y=s*(.125+.84*t*t)}
  for(let j=0;j<4;j++){let m=egg(e,-.623,.092,s*j*.053,.266,.025,.056,iv);m.rotation.y=.12*s*j;m.rotation.z=-.12}
 }
 return t=>{for(let [s,w]of wing)w.rotation.x=-s*(.09+.48*sin(t*4*P+.42)-.15*cos(t*3*P));e.rotation.x=.17*sin(8*t)}
}
return {patch,base,sea,hull,flora,flower,pickets,gull}
})();

scenes[1]=function(){
 const {patch,sea,flora,flower}=V157;
 const water=mark(group(set),'Suối trong','Những vệt sáng và chiếc lá trôi giúp em nhận ra chiều nước chảy.'),flow=sea(water);
 const bank=group(set),moss=grain('#7a9e41',1),pebble=grain('#a69776',1);
 for(let s of [-1,1]){
  let edge=x=>.39+.14*sin(x*3+.8)*s+.035*cos(7*x);
  patch(bank,58,12,(a,b)=>{let x=3.43*a-1.715;return [x,-.886+(.18+.07*cos(4*x+s))*pow(b,.44),s*(edge(x)*(.99-b)+b*(.95-.06*pow(x/1.72,14)))]},moss);
  for(let j=0;j<34;j++){let x=3.26*rand()-1.63,r=.04+.06*rand();bud(bank,x,-.82,s*(edge(x)+.01),r*1.46,r*.88,r,j%3?pebble:0x696952).rotation.y=rand()*P}
  for(let j=0;j<14;j++){let x=3.1*rand()-1.55;flora(bank,x,-.741,s*(.71+.14*rand()),.16+.09*rand(),7);if(j%3===0)flower(bank,x,-.6,s*.77,.065,0xfff0c4)}
 }
 batch(bank);
 const rush=mark(group(set,1.02,-.725,-.65),'Bông cỏ','Khi gió mạnh, cả khóm cỏ nghiêng về cùng một phía.');
 for(let i=0;i<13;i++){
  let x=rand()*.64-.32,z=rand()*.26-.13,h=.55+rand()*.71,d=.11*sin(i*1.3);
  tube(rush,[[x,0,z],[x+d*.22,h*.64,z],[x+d,h,z]],.009,0x6d8e37,8);
  for(let j=0;j<10;j++){let k=j/10;bud(rush,x+d+.047*k*d,h-.017+j*.018,z,.029*(1-k*.6),.052,.027,i%2?0xf6d992:0xc99e52).rotation.z=d-(-1)**j*.4}
  leaf(rush,x,.1,z,h*.68,.077,.42+rand()*.64,i*2.4);
 }
 batch(rush);
 const pin=mark(group(set,-.73,.34,-.51),'Chong chóng giấy','Đồ chơi được thêm vào cảnh để em có thể nhìn thấy tác động của gió.');
 rod(pin,[0,-1.11,-.12],[0,.06,-.12],.041,light,.035);rod(pin,[0,0,-.15],[0,0,.22],.022,brass);
 const wheel=group(pin),paper=['#e85032','#188e98','#ffba37','#3462aa'].map(c=>grain(c,1));
 for(let i=0;i<4;i++){
  const wing=group(wheel);wing.rotation.z=i*P/2;
  patch(wing,24,13,(a,b)=>{let r=.67*a,q=(1-b)*.72-b*.21;return [r*q*(1-.34*a),r*(1-.15*b),.145*b*sin(P*a)+.18*a*b]},paper[i]);
  patch(wing,24,10,(a,b)=>{let q=a*P;return [.32*a-.41*a*a+.26*b*sin(q),.66*a*(1-b)+.35*sin(q)*b,.08+.12*sin(q)+.089*b]},paper[i]);
 }
 cylinder(wheel,0,0,.16,.089,.083,brass).rotation.x=P/2;egg(wheel,0,0,.207,.067,.067,.039,0xfff3c7);
 const raft=group(water);leaf(raft,-.14,0,0,.27,.126,P/2,P/2,0xe99e37);rod(raft,[-.2,.003,0],[.12,.009,0],.005,0x996130);
 return u=>{flow(u);let gust=ease(u*1.5)*(1-.88*ease(3*u-2));wheel.rotation.z=-tau*(.048+2.21*ease(u)+.88*ease(2.29*u-0.77));rush.rotation.z=-.04-gust*(.59+.052*sin(26*u));raft.position.set(-1.45+2.9*u,-.80+.014*sin(12*u),.135*sin(3*(-1.45+2.9*u)+.8));raft.rotation.y=.38*sin(8*u)}
};

scenes[2]=function(){
 const {base,flora,pickets}=V157,bed=mark(group(set),'Luống đất','Những đường đất xới song song gợi công sức chuẩn bị chỗ trồng hoa.');
 base(bed,grain('#815335',1));pickets(set,15,-1.53,-.84);
 const soil=grain('#975e38',1);for(let j=0;j<3;j++){egg(bed,0,-.864,j*.53-.48,1.61,.119,.238,soil);for(let k=0;k<55;k++)bud(bed,3.08*rand()-1.54,-.78,j*.53-.48+rand()*.32-.16,.019+rand()*.03,.025,.035,k%2?0x613918:0xb77e50)}
 batch(bed);
 const basket=mark(group(set,1.31,-.87,.42),'Giỏ gom rác','Giỏ đan được thêm vào để hình dung lần dọn bãi của dân làng.');
 cylinder(basket,0,.215,0,.199,.43,dark,.28);for(let i=0;i<13;i++)ring(basket,0,.026+i*.034,0,.205+i*.0065,.018,i%2?wood:light).rotation.x=P/2;
 for(let j=0;j<12;j++){let a=j*P/6;rod(basket,[.206*cos(a),.008,.206*sin(a)],[.291*cos(a),.44,.291*sin(a)],.011,wood)}
 tube(basket,[[-.27,.41,0],[-.23,.65,0],[0,.735,0],[.23,.65,0],[.27,.41,0]],.021,wood);
 const rubbish=[],flowers=[],blooms=[0xe23575,0x912b88,0xf06b38,0xffe1b1],trash=group(set);
 for(let i=0;i<7;i++){
  let a=i*2.4,x=-1.29+.332*i,z=.25+.36*sin(a),k=group(trash);rubbish.push({k,x,z});
  if(i%2===0){
   cylinder(k,0,0,0,.085,.253,steel);cylinder(k,0,0,0,.087,.208,i%4===0?0xc4432c:0x247592);
   for(let s of [-1,1])ring(k,0,s*.126,0,.079,.008,steel).rotation.x=P/2
  }else{for(let j=0;j<7;j++)bud(k,rand()*.116-.058,rand()*.09-.045,rand()*.11-.055,.1,.067,.079,j%2?0xe4d7b9:0xffedd0).rotation.z=j;batch(k)}
 }
 const meadow=mark(group(set),'Cúc bách nhật','Các đầu hoa tròn, nhiều sắc màu gợi niềm vui khi đồng cỏ hồi sinh.');
 for(let i=0;i<21;i++){
  let row=Math.floor(i/7),x=-1.39+i%7*.418+.13*rand(),z=-.48+row*.53,h=1.56-.46*row+.18*rand(),k=group(meadow,x,-.788,z),a=.17*sin(i*7);
  if(row===2&&x>.92)continue;
  tube(k,[[0,0,0],[-.04,.58*h,.04],[a,h,0]],.015,0x437a2b,12);
  for(let j=0;j<6;j++){let y=h*(.1+.103*j);leaf(k,-.022+a*(j/7)**3,y,.022,.28-.012*j,.123,1.12-(j%2)*.31,j*2.57,0x428039)}
  const head=group(k,a,h,0),c=blooms[(i*7+row)%4];flowers.push({k,head,i});
  egg(head,0,0,0,.119,.143,.119,c);
  for(let j=0;j<55;j++){let y=j/27-1,r=.12*sqrt(max(0,1-y*y)),q=j*2.4;bud(head,r*cos(q),y*.143,r*sin(q),.026,.03,.027,j%8?c:0xffcf6a)}
  batch(head);batch(k);
 }
 return u=>{for(let {k,x,z}of rubbish){let a=ease((u-(x+1.3)*.058)*5.7);k.position.set(x+(1.31-x)*a,-.65+.132*a+1.02*sin(P*a),z+(.42-z)*a);k.rotation.set(.3,a*5,1.34+x*.46+tau*a);k.scale.setScalar(1-.55*a)}
  for(let {k,head,i}of flowers){let p=ease((u-.32-.05*sin(i))*1.73),b=ease((u-.64-.044*cos(i))*3.3);k.scale.setScalar(.002+.998*p);head.scale.setScalar(.034+.966*b);k.rotation.z=.042*sin(13*u+i)}
 }
};

scenes[3]=function(){
 const {base,flora,flower,patch}=V157;
 base(set,grain('#8bac57',1));let hill=mark(group(set),'Triền núi','Các lớp đồi và cụm cây gợi những miền đất ngựa con muốn khám phá.');
 for(let i=0;i<5;i++){let x=i*.655-1.31;patch(hill,30,12,(a,b)=>{let q=cos(b*P/2);return [x+.463*q*cos(a*tau),-.884+(.4+.56*abs(sin(i+.15)))*sin(b*P/2),-.58+.37*q*sin(a*tau)]},[0x51856c,0x54806c,0x6c9860,0x47685a,0x6e933e][i])}
 for(let i=0;i<12;i++){let x=-.77+.195*i,z=-.55+rand()*.13,h=.41+.64*rand();rod(hill,[x,-.85,z],[x,h-.87,z],.03,dark);for(let j=0;j<3;j++)cylinder(hill,x,-.84+h*(.53+.199*j),z,h*(.22-j*.043),h*.5,[0x214d3c,0x2b6450,0x377853][j],.005,11)}
 const home=mark(group(set,-1.28,-.87,-.44),'Mái nhà','Mái nhà là hình ảnh gợi nhớ mẹ trong hành trình tưởng tượng này.');
 box(home,0,.297,0,.59,.594,.55,grain('#f6d89c',1));
 for(let s of [-1,1]){box(home,s*.176,.686,0,.49,.061,.686,0xa43928).rotation.z=-s*.674;for(let i=0;i<8;i++)rod(home,[0,.844,i*.088-.31],[s*.376,.554,i*.088-.31],.023,0xd35a32)}
 for(let z of [-.272,.272]){let cap=cylinder(home,0,.653,z,.184,.025,light,.184,3);cap.rotation.x=P/2;cap.scale.x=1.76}
 box(home,-.126,.198,.286,.181,.4,.035,dark);box(home,.14,.331,.283,.176,.17,.038,0xffb32a);box(home,.14,.331,.31,.016,.17,.008,dark);box(home,.14,.331,.31,.178,.015,.008,dark);
 const pony=mark(group(set),'Ngựa con','Ngựa con phi đi rồi quay về, gợi nỗi nhớ mẹ của bạn nhỏ tuổi Ngựa.');
 const coat=grain('#b4562d',1),mane=grain('#47291f'),cream=0xffe6bf,hoof=0x39231e,legs=[];
 egg(pony,-.06,0,0,.526,.276,.225,coat);egg(pony,-.345,.024,0,.296,.29,.256,coat);egg(pony,.275,.03,0,.274,.306,.225,coat);
 let neck=group(pony,.31,.085,0);
 egg(neck,.117,.226,0,.211,.394,.183,coat).rotation.z=-.456;
 egg(neck,.32,.514,0,.226,.213,.178,coat);egg(neck,.459,.428,0,.225,.148,.144,coat).rotation.z=-.54;
 egg(neck,.579,.362,0,.134,.124,.129,0xce875c);egg(neck,.501,.559,0,.125,.035,.049,cream).rotation.z=-.91;
 for(let s of [-1,1]){
  let ear=egg(neck,.238,.731,s*.102,.061,.134,.045,coat);ear.rotation.z=.21;ear.rotation.x=.28*s;
  egg(neck,.259,.749,s*.124,.031,.09,.025,0x70351f).rotation.z=.18;
  egg(neck,.402,.556,s*.161,.043,.051,.02,hoof);bud(neck,.415,.574,s*.179,.011,.012,.009,0xffffff);
  egg(neck,.638,.39,s*.101,.027,.02,.013,hoof);
  tube(neck,[[.691,.323,.073*s],[.633,.301,.111*s],[.555,.307,.114*s]],.006,hoof,8)
 }
 for(let i=0;i<11;i++)egg(neck,.15-.024*i,.631-.047*i,.016*sin(i),.071,.163,.108,mane).rotation.z=.92;
 for(let j=0;j<4;j++){
  let f=j<2?1:-1,s=j%2?1:-1,k=group(pony,f*.354,-.07,.155*s),joint=group(k,.048*f,-.36,0);
  egg(k,0,-.119,0,.106,.2,.091,coat);rod(k,[0,-.122,0],[f*.048,-.36,0],.08,coat,.046);egg(joint,0,0,0,.061,.066,.057,coat);
  rod(joint,[0,0,0],[0,-.201,0],.05,coat,.038);rod(joint,[0,-.2,0],[0,-.299,0],.042,cream,.052);
  cylinder(joint,.017,-.315,0,.073,.092,hoof,.056,12);legs.push([k,joint,f,s]);
 }
 const tail=group(pony,-.544,.123,0);
 for(let i=0;i<9;i++)tube(tail,[[0,.019,.009*i-.042],[-.217,.061,.06*cos(i)],[-.356,-.15,.06*sin(i)],[-.5+.032*cos(i),-.329+.069*sin(i),.067*cos(i)]],.034,mane,14);
 batch(neck);
 for(let j=0;j<16;j++){let x=rand()*3.24-1.62;flora(set,x,-.882,.824,.148,4);flower(set,x,-.771,.824,.049,0xfffcdb)}
 batch(set);
 return u=>{let q=tau*3.54*u,turn=ease(5*u-2.85);pony.scale.setScalar(.805);pony.position.set(-.48+1.32*ease(u*1.6)-1.54*ease(2.98*u-1.98),-.255+.073*abs(sin(q)),.275+.084*sin(u*P));pony.rotation.y=-P*turn-.124*cos(u*tau);pony.rotation.z=.046*sin(q);neck.rotation.z=.073*cos(q);tail.rotation.z=-.36+.29*sin(q+.32);for(let [k,t,f,s]of legs){let a=q+.62*s+(f<0?P:0);k.rotation.z=.56*sin(a);t.rotation.z=-f*(.22+.61*max(0,cos(a)))}}
};

scenes[4]=function(){
 const {sea,flora,patch}=V157,river=mark(group(set),'Dòng nước','Nhìn những gợn tròn loang xa sau khi trái bần rớt xuống.'),flow=sea(river);
 const tree=mark(group(set,-1.1,-.84,-.33),'Cây bần','Thân cây nghiêng ra bến, cành thấp vươn trên dòng nước.');
 const bark=grain('#59402f'),bank=grain('#736349',1);
 egg(tree,-.092,-.011,0,.594,.208,.64,bank);
 for(let j=0;j<13;j++){let a=j*2.4,r=.35+rand()*.19;rod(tree,[r*cos(a),.018,r*sin(a)],[r*cos(a),.233+rand()*.133,r*sin(a)],.024,bark,.006)}
 for(let j=0;j<8;j++){let a=j*P/4;tube(tree,[[0,.45,0],[.16*cos(a),.29,.16*sin(a)],[.487*cos(a),.093,.487*sin(a)]],.041,bark,10)}
 rod(tree,[0,.093,0],[.12,.709,-.04],.152,bark,.118);
 rod(tree,[.12,.709,-.04],[.457,1.25,0],.118,bark,.069);
 rod(tree,[.457,1.25,0],[1.21,1.45,0],.075,bark,.028);
 for(let j=0;j<17;j++){
  let x=-.36+1.996*rand(),y=1.34+.46*rand(),z=.82*rand()-.41;
  branch(tree,[.14+.69*max(0,x),x<.3?.79:1.28,0],[x,y,z],.039,bark);
  for(let i=0;i<27;i++){let a=i*2.4;leaf(tree,x+.07*cos(a),y+.106*rand(),z+.07*sin(a),.201+.165*rand(),.129,1.01+1.11*rand(),a,[0x487c3b,0x618e3e,0x2f6637,0x7e9b36][j%4])}
 }
 batch(tree);
 const drop=mark(group(set),'Trái bần','Quả tròn hơi dẹt với đài xanh xoè ra. “Trái” và “quả” cùng gọi một sự vật.');
 function fruit(k){egg(k,0,0,0,.164,.126,.164,grain('#95af45',1));rod(k,[0,.112,0],[0,.199,0],.022,0x73662c,.015);
 for(let i=0;i<6;i++)leaf(k,0,.134,0,.199,.09,1.47,i*P/3,0x36592a);batch(k)}
 fruit(drop);for(let i=0;i<3;i++){let k=group(tree,-.1+i*.414,1.252+.127*(i%2),.23);k.scale.setScalar(.76);fruit(k)}
 const pier=mark(group(set,1.179,-.62,-.26),'Cầu ván','Bến nhỏ trong mô hình gợi một nơi tụ họp bên sông.');
 for(let i=0;i<9;i++){let z=-.59+.136*i;box(pier,0,0,z,.798,.063,.125,i%2?light:wood);for(let s of [-1,1])bud(pier,s*.29,.032,z,.013,.006,.013,steel)}
 for(let s of [-1,1]){box(pier,s*.286,-.082,0,.081,.11,1.27,dark);for(let z of [-.536,.51]){cylinder(pier,s*.357,-.028,z,.059,.553,dark);for(let i=0;i<4;i++)ring(pier,s*.357,.115+i*.021,z,.061,.012,light).rotation.x=P/2}}
 batch(pier);
 const ripple=group(river,.11,-.793,.279),loops=[],spray=[];
 for(let i=0;i<3;i++){let r=ring(ripple,0,0,0,.45,.009,0xc8f3df);r.rotation.x=P/2;loops.push(r)}
 for(let j=0;j<12;j++)spray.push(egg(ripple,0,0,0,.016,.041,.016,mat(0x94e6db,.2,.11)));
 return u=>{flow(u);let f=clamp((u-.21)/.427),a=clamp((u-.637)/.363);drop.position.set(.11+.425*ease(a),.411-1.151*f*f-.112*sin(a*P*2)*Math.exp(-a*2),.035+.244*f+.111*a);drop.rotation.set(.46*a,.4*u,.16*sin(11*u)+a*1.6);for(let i=0;i<3;i++){let w=clamp((a-.119*i)*1.4);loops[i].visible=w>0&&w<1;loops[i].scale.setScalar(.24+1.21*w)}
 spray.forEach((o,i)=>{let t=clamp(a*(1.9+.41*sin(i)));o.visible=t>0&&t<1;o.position.set(.44*cos(i*2.4)*t,.361*sin(P*t),.39*sin(i*2.4)*t);o.scale.y=.041*(1-t)})}
};

scenes[5]=function(){
 const {patch}=V157;
 const book=mark(group(set),'Trang vở','Quyển vở gợi lớp học của cô và các bạn khiếm thính. Mô hình dùng hình ảnh để chia sẻ điều quan sát được.');
 const paper=grain('#f4ebce',1),cover=grain('#1e6872',1);
 for(let s of [-1,1]){
  rounded(book,.771*s,-1,0,1.516,1.76,.102,.087,cover).rotation.x=-P/2;
  for(let i=0;i<5;i++)rounded(book,.744*s,-.932+.022*i,0,1.45,1.677,.012,.075,i%2?paper:0xe9d3af).rotation.x=-P/2;
  for(let i=0;i<13;i++)box(book,s*.767,-.826,i*.119-.711,1.283,.003,.005,0x9ebec6)
 }
 for(let i=0;i<12;i++)ring(book,0,-.91,i*.134-.729,.105,.012,brass);batch(book);
 const mound=mark(group(set),'Hạt đậu','Khi mầm lớn dần, hai nửa hạt tách ra. Đây là hình ảnh liên tưởng từ nhan đề bài thơ.');
 const bean=grain('#b95536',1),shell=grain('#eed288',1),soil=grain('#724532',1);
 egg(mound,-.13,-.811,-.03,.734,.152,.55,soil);
 for(let i=0;i<115;i++){let a=rand()*tau,r=sqrt(rand());bud(mound,-.13+.729*r*cos(a),-.667-.097*r*r,.543*r*sin(a),.073,.044,.065,i%2?soil:0x966645)}
 batch(mound);
 const halves=[];
 for(let s of [-1,1]){const k=group(mound,-.13,-.64,0);halves.push([s,k]);egg(k,s*.174,.265,0,.24,.332,.286,bean);egg(k,s*.102,.268,0,.172,.293,.265,shell);egg(k,s*.088,.187,.254,.079,.104,.018,0xffedb2).rotation.z=s*.33}
 const seedling=mark(group(set,-.13,-.689,-.02),'Đôi lá mới','Theo dõi hai lá mở ra. Em có thể kể lại từng thay đổi bằng lời nói, chữ viết hoặc cách giao tiếp phù hợp với bạn.');
 tube(seedling,[[0,0,0],[-.056,.59,.018],[.043,1.13,.05],[.011,1.467,.003]],.036,0x68a233);
 const leaves=[];
 for(let s of [-1,1]){let k=group(seedling,.015,1.409,0);leaves.push([s,k]);let fn=(t,f)=>{let q=pow(max(0,sin(P*t)),.74);return [s*.825*t,.246*sin(3*t)+.027*t-.139*abs(f)*q,.33*q*f]};
 patch(k,28,18,(t,b)=>fn(t,2*b-1),grain(s===1?'#659a28':'#49863c',1));
 tube(k,Array.from({length:17},(_,i)=>fn(i/16,0)),.012,0xb7d564);
 for(let j=1;j<7;j++)for(let h of [-1,1])tube(k,[fn(j*.11,0),fn(j*.11+.09,h*.53),fn(j*.11+.145,h*.89)],.005,0xaac853,8)}
 const pencil=group(book,1.207,-.744,.15);pencil.rotation.x=P/2;pencil.rotation.z=.3;
 cylinder(pencil,0,0,0,.066,1.231,0xdf8c21,.066,6);cylinder(pencil,0,.718,0,.065,.224,light,.006,6);cylinder(pencil,0,.81,0,.018,.058,0x32363b,.001);cylinder(pencil,0,-.585,0,.071,.113,steel);cylinder(pencil,0,-.693,0,.065,.105,0xc85445);
 return u=>{let split=ease(2.61*u),height=ease(1.69*(u-.142)),open=ease((u-.58)*2.4);
 for(let [s,k]of halves){k.rotation.z=-s*(.026+.99*split);k.position.y=-.608+.182*split}
 seedling.scale.set(.36+.64*height,.06+.94*height,.36+.64*height);
 for(let [s,k]of leaves){k.rotation.z=s*(1.26-1.36*open);k.rotation.x=.22*s+.14;k.scale.setScalar(.086+.31*height+.604*open)}
 }
};

scenes[6]=function(){
 const {base}=V157;
 base(set,texture((a,n)=>{for(let i=0;i<10;i++){a.fillStyle=i%2?'#328051':'#398957';a.fillRect(i*n/10,0,n/10+1,n)}
 for(let j=0;j<16000;j++){a.fillStyle=j%2?'#f4ebbd31':'#002d253d';a.fillRect(rand()*n,rand()*n,.8,rand()*4)}
 a.strokeStyle='#edf4cb';a.lineWidth=3;a.strokeRect(16,20,480,472);a.strokeRect(382,76,114,360);a.beginPath();a.moveTo(202,20);a.lineTo(202,492);a.stroke();a.beginPath();a.ellipse(202,256,63,112,0,0,tau);a.stroke()}));
 const goal=mark(group(set,1.305,-.881,-.167),'Khung thành','Hãy quan sát hướng bóng sau đường chuyền của hai đồng đội.');
 const net=grain('#f6f3da',1);for(let s of [-1,1]){rod(goal,[0,0,s*.637],[0,.805,s*.637],.037,net);rod(goal,[.377,0,s*.637],[0,.805,s*.637],.022,steel);rod(goal,[0,0,s*.637],[.377,0,s*.637],.024,steel)}
 rod(goal,[0,.805,-.637],[0,.805,.637],.037,net);
 for(let i=0;i<=14;i++){let z=-.637+1.274*i/14;rod(goal,[.377,0,z],[0,.805,z],.006,0xd4e2d7)}
 for(let i=0;i<10;i++){let t=i/10;rod(goal,[.377*t,.805*(1-t),-.637],[.377*t,.805*(1-t),.637],.006,0xf4f3df)}
 const boots=mark(group(set),'Hai chiếc giày','Hai màu giày đại diện cho hai bạn ở hai vị trí khác nhau trên sân.'),shoes=[];
 for(let j=0;j<2;j++){let k=group(boots,j?-.183:-1.307,-.869,j?.539:-.401),d=group(k),paint=grain(j?'#e59b1e':'#155197',1);shoes.push(k);
 egg(d,.043,.079,0,.348,.068,.158,0x172234);egg(d,.098,.15,0,.312,.124,.152,paint);egg(d,-.141,.179,0,.161,.181,.155,paint);
 egg(d,-.153,.311,0,.132,.051,.116,0xd8e5da);egg(d,-.15,.33,0,.1,.037,.083,0x182636);
 for(let i=0;i<4;i++){let x=i*.055-.063;rod(d,[x,.274-x*.19,-.091],[x+.035,.272-x*.19,.092],.011,0xf3f1cd);rod(d,[x,.275-x*.19,.091],[x+.035,.272-x*.19,-.092],.01,0xf3f1cd)}
 for(let s of [-1,1])for(let i=0;i<3;i++){let x=i*.06-.087;rod(d,[x,.116,s*.152],[x+.065,.222,s*.135],.013,0xffebcd)}
 d.rotation.y=j?.413:-.79
 }
 const ball=mark(group(set),'Quả bóng','Bóng đổi hướng sau khi đến chân bạn mang giày vàng. Hãy tìm động từ diễn tả hai lần đá.');
 const black=0x18202e,r=.177;egg(ball,0,0,0,r,r,r,0xfff6da);
 const pts=[],g=(1+sqrt(5))/2;
 for(let i of [-1,1])for(let j of [-1,1])pts.push(v(0,i,j*g).normalize(),v(i,j*g,0).normalize(),v(j*g,0,i).normalize());
 pts.forEach((a,i)=>{let others=pts.filter(b=>a.dot(b)>.4&&a.dot(b)<.9),x=others[0].clone().addScaledVector(a,-a.dot(others[0])).normalize(),y=v().crossVectors(a,x);
 let pent=others.map(b=>a.clone().lerp(b,1/3).normalize()).sort((b,c)=>Math.atan2(b.dot(y),b.dot(x))-Math.atan2(c.dot(y),c.dot(x)));
 for(let j=0;j<5;j++){let b=pent[j],c=pent[(j+1)%5];V157.patch(ball,4,3,(t,f)=>a.clone().lerp(b.clone().lerp(c,t),f).setLength(.18).toArray(),black)}
 for(let b of others)if(pts.indexOf(b)>i)tube(ball,[.333,.5,.667].map(t=>a.clone().lerp(b,t).setLength(.178).toArray()),.0024,black,6)
 });
 return u=>{let a=ease((u-.064)*1.9),b=ease((u-.637)*2.767);ball.position.set(-.913+1.035*a+1.286*b,-.701+.057*sin(P*a)+.269*sin(P*b),-.051+.365*a-.524*b);ball.rotation.set(1.93*a-2.9*b,0,-5.843*a-7.261*b);shoes.forEach((k,i)=>{let kick=Math.exp(-((u-(i?.653:.114))**2)/.0034);k.rotation.z=.355*kick;k.position.x=(i?-.27:-1.382)+.106*kick;k.position.y=-.869+.086*kick})}
};

scenes[7]=function(){
 const casework=mark(group(set),'Máy ghi âm','Kiểu máy băng cối là một cách minh hoạ mới cho ý tưởng lưu giọng nói cả lớp của Loan.');
 const navy=grain('#244757',1),silver=mat(0xd7d5c3,.35,.54),black=0x152831;
 rounded(casework,0,-.011,0,2.946,1.912,.685,.14,wood);
 rounded(casework,0,0,.337,2.815,1.794,.061,.11,navy);
 rounded(casework,0,-.505,.384,2.692,.689,.038,.073,0xc5b993);
 for(let s of [-1,1]){rounded(casework,s*1.055,-1.01,0,.39,.105,.491,.04,black);
 for(let j of [-1,1]){egg(casework,1.331*s,.799*j,.397,.034,.034,.014,silver);box(casework,1.331*s,.799*j,.411,.044,.007,.005,black).rotation.z=.55}}
 for(let i=0;i<13;i++)rounded(casework,-1.23+i*.07,-.508,.411,.026,.407,.012,.011,black);
 let reels=[],spools=mark(group(set),'Hai cuộn băng','Một bên nhả băng, bên kia cuốn lại. Em hãy kể điều thay đổi từ trái sang phải.');
 for(let s of [-1,1]){
  const k=group(spools,s*.675,.346,.409),r=group(k,0,0,.135);reels.push([s,r,k]);
  cylinder(k,0,0,.071,.496,.107,0x522f21).rotation.x=P/2;
  for(let f of [.012,.131])ring(r,0,0,f-.084,.489,.021,silver);
  for(let i=0;i<5;i++){let arm=group(r);arm.rotation.z=i*tau/5;
   rounded(arm,0,.27,.028,.117,.412,.021,.052,silver);rod(arm,[0,.126,.051],[0,.392,.051],.008,steel)}
  cylinder(r,0,0,.042,.152,.064,silver).rotation.x=P/2;
  cylinder(r,0,0,.097,.088,.076,black).rotation.x=P/2;
  for(let i=0;i<3;i++)egg(r,.044*cos(i*tau/3),.044*sin(i*tau/3),.14,.017,.017,.012,brass);
 }
 const meter=mark(group(set,0,-.484,.446),'Kim chỉ mức','Kim chuyển động tượng trưng cho tín hiệu giọng nói. Mô hình không thu hay phát âm thanh.');
 rounded(meter,0,0,0,.713,.427,.034,.058,black);rounded(meter,0,0,.03,.644,.363,.026,.039,0xffe6ab);
 for(let i=0;i<=20;i++){let a=-.86+i*.086,o=box(meter,.301*sin(a),-.172+.301*cos(a),.057,.009,i%5?.037:.069,.009,i<16?black:0xb03225);o.rotation.z=-a}
 const needle=group(meter,0,-.146,.067);rod(needle,[0,0,0],[0,.29,0],.012,0xb83921,.005);egg(needle,0,0,.006,.046,.045,.018,black);
 const button=mark(group(set,.984,-.496,.443),'Nút ghi','Chỉ nhấn nút khi bạn đã đồng ý cho ghi âm và biết bản ghi sẽ được dùng vào việc gì.');
 cylinder(button,0,0,.019,.196,.095,black).rotation.x=P/2;const red=cylinder(button,0,0,.094,.147,.101,mat(0xd53525,.26));red.rotation.x=P/2;
 for(let s of [-1,1]){cylinder(casework,s*.298,-.107,.463,.058,.151,steel).rotation.x=P/2}
 const belt=[-1,1].map(s=>rod(casework,[s*1.03,.02,.49],[s*.298,-.132,.49],.011,0x402c23));
 box(casework,0,-.131,.49,.629,.018,.021,0x422d23);
 return u=>{let f=ease((u-.156)*1.319),rec=ease(u*6)*(1-ease(6*u-5));red.position.z=.096-.056*rec;needle.rotation.z=.84-rec*(1.03+.323*sin(27*u)+.249*cos(35*u));
 reels.forEach(([s,r,k],i)=>{let rad=.334+s*.248*(f-.5);r.rotation.z=-tau*f*(1.41-s*.233*(f-1));let tape=k.children[1];tape.scale.set(rad/.496,1,rad/.496);
 let a=v(s*.298,-.131,.49),b=v(s*.675,.346-rad,.49),w=b.clone().sub(a),rodObj=belt[i];rodObj.position.copy(a.lerp(b,.5));rodObj.scale.y=w.length()/.747;rodObj.quaternion.setFromUnitVectors(v(0,1,0),w.normalize())})}
};

scenes[8]=function(){
 const {base,patch,flower}=V157;
 const ground=mark(group(set),'Miệng hố','Vành đá tím và các tinh thể là cảnh quan tưởng tượng của một hành tinh xa.');
 base(ground,grain('#5a536f',1));const rock=grain('#756781',1);
 for(let i=0;i<14;i++){let x=rand()*3.08-1.54,z=rand()*1.55-.77,r=.059+.127*rand();egg(ground,x,-.88,z,r,.019,r,0x322e46);ring(ground,x,-.865,z,r,.021,rock).rotation.x=P/2}
 for(let j=0;j<8;j++){let x=j*.431-1.565;for(let i=0;i<5;i++){let r=.044+.062*rand(),h=.14+rand()*.56;let p=group(ground,x+rand()*.18,-.874,-.712+rand()*.15);p.rotation.z=rand()-.5;let c=[0x5378a2,0x379da1,0xa48aba][i%3];cylinder(p,0,h*.4,0,r,h*.804,c,r,5);cylinder(p,0,h*.893,0,r,.199*h,0x85d6d2,.001,5)}}
 const rocket=mark(group(set),'Tàu thám hiểm','Tàu trong mô hình hạ dần xuống mặt đất. Hãy tìm trong bài đọc nguyên nhân tàu phải hạ cánh.');
 const front=grain('#f5eacb',1),red=grain('#c94331',1),darkblue=mat(0x214066,.31,.43),glass=mat(0x167a98,.2,.33);
 patch(rocket,44,28,(a,b)=>{let r=(.208+.132*sin(P*pow(b,.81)))*(1-b**4);return [r*cos(tau*a),.179+b*1.205,r*sin(tau*a)]},front);
 cylinder(rocket,0,.238,0,.219,.129,red,.275);cylinder(rocket,0,.144,0,.172,.123,steel,.134);ring(rocket,0,.835,.303,.153,.034,brass);egg(rocket,0,.835,.304,.142,.142,.048,glass);egg(rocket,-.043,.875,.348,.027,.044,.006,0xbce8ef).rotation.z=-.51;
 for(let i=0;i<8;i++)bud(rocket,.151*cos(i*P/4),.835+.151*sin(i*P/4),.337,.011,.011,.008,steel);
 cylinder(rocket,0,1.266,0,.208,.26,red,.009);
 for(let i=0;i<3;i++){let k=group(rocket);k.rotation.y=i*tau/3+P;let sh=new T.Shape();sh.moveTo(.16,.25);sh.lineTo(.258,.602);sh.quadraticCurveTo(.519,.498,.479,.024);sh.lineTo(.39,.028);sh.lineTo(.16,.25);mesh(k,new T.ExtrudeGeometry(sh,{depth:.061,bevelSegments:3,bevelSize:.012,bevelThickness:.012}),red,0,0,-.03);egg(k,.433,.015,0,.099,.028,.08,darkblue)}
 const bot=mark(group(set,.674,-.872,-.034),'Người máy','Thử xưng “tôi” và giới thiệu cảnh vật ở đây với khách từ Trái Đất.');
 for(let s of [-1,1]){egg(bot,s*.167,.093,0,.162,.095,.203,darkblue);rod(bot,[s*.158,.12,0],[s*.135,.374,0],.073,steel)}
 rounded(bot,0,.492,0,.532,.462,.356,.124,0x2b9192);ring(bot,0,.497,.198,.114,.017,brass);egg(bot,0,.497,.198,.092,.092,.025,0xffac24);
 const head=group(bot,0,.976,0);rounded(head,0,0,0,.716,.454,.403,.15,front);rounded(head,0,0,.204,.609,.344,.042,.118,darkblue);
 for(let s of [-1,1]){egg(head,s*.133,.022,.239,.049,.069,.017,0x65f6df);cylinder(head,s*.375,0,0,.105,.049,brass).rotation.z=P/2}
 tube(head,[[-.072,-.074,.238],[0,-.107,.238],[.076,-.074,.238]],.01,0x91f7de,8);rod(head,[0,.219,0],[0,.396,0],.018,steel);egg(head,0,.406,0,.058,.058,.058,red);
 const arm=group(bot,-.263,.604,0);for(let sign of [-1,1]){let limb=sign<0?arm:group(bot,.267,.596,0);rod(limb,[0,0,0],[sign*.21,-.217,0],.072,steel);egg(limb,sign*.2,-.214,0,.102,.102,.102,brass);rod(limb,[sign*.21,-.217,0],[sign*.235,-.386,.145],.061,0x138186);egg(limb,sign*.235,-.386,.159,.088,.103,.09,darkblue)}
 const sprout=mark(group(set,1.362,-.88,.53),'Bông hoa quê nhà','Chi tiết liên tưởng mới này gợi điều giản dị trên Trái Đất mà người đi xa có thể nhớ.');
 cylinder(sprout,0,.144,0,.128,.289,wood,.211);ring(sprout,0,.284,0,.203,.026,light).rotation.x=P/2;
 const bloom=group(sprout,0,.294,0);rod(bloom,[0,0,0],[0,.577,0],.016,0x39813a);for(let i=0;i<5;i++)leaf(bloom,0,i*.079,0,.256,.14,1.24,2.4*i);flower(bloom,0,.58,0,.216,0xfef0b9).rotation.x=-.32;
 return u=>{let land=ease(u*1.65),greet=ease((u-.256)*2.45);rocket.position.set(-1.15+.405*land,-.014-.86*land,.124);rocket.rotation.z=-.294*(1-land);head.rotation.y=-.59+.89*ease(3*u-2);arm.rotation.z=-1.8*greet+.269*sin(29*u)*greet;bloom.scale.setScalar(.035+.965*ease(3*u-1.996))}
};


scenes[9]=function(){
 const peaks=mark(group(set),'Khe núi','Hai sườn núi cao mở ra một khoảng trời ở giữa.'),rice=mark(group(set),'Những vạt nương','Các thửa nương ôm theo triền núi thành từng bậc.'),folk=mark(group(set),'Người đeo gùi','Dáng người lên nương gợi nhịp sống cần cù ở vùng cao.'),mist=mark(group(set),'Làn mây','Mây trôi ngang sườn núi, khi che, khi để lộ cây rừng.');
 const {base,patch,flora}=V157, moss=grain('#547c55',1),rock=grain('#486669',1),clay=grain('#ac6c37',1),corn=grain('#b8ba46',1);
 base(set,grain('#879642',1));
 for(let [x,z,h,w,d,c] of [[-.25,-.81,1.2,.62,.18,0x729590],[.47,-.81,1.42,.52,.18,0x658882],[-1.1,-.49,1.95,.67,.52,rock],[1.1,-.49,1.82,.69,.5,rock],[-1.46,-.11,1.5,.32,.42,moss],[1.48,-.16,1.41,.31,.38,moss]]){
  let side=x<0?-1:1;
  patch(peaks,56,29,(a,b)=>{let t=a*tau,l=pow(1-b,.54)*(.91+.08*sin(t*7+3*b)+.057*cos(11*t-2*b)+.035*sin(21*t+b)),k=.034*sin(b*21+t*2);
   return [x+w*l*cos(t)+side*w*.26*b+k,-.89+h*b+.038*sin(t*4)*l,z+d*l*sin(t)]},c);
  for(let j=0;j<20;j++){let t=rand()*P,b=rand()*.73+.12,l=pow(1-b,.54),xx=x+w*l*cos(t)+side*w*.26*b;
   let y=-.89+h*b,zz=z+d*l*sin(t);
   if(Math.abs(xx)<1.69){bud(peaks,xx,y,zz,.076,.07,.066,foliage[j%4]);if(j%3===0)cylinder(peaks,xx,y+.08,zz,.063,.19,0x254f3b,.003,8)}
  }
 }
 batch(peaks);
 for(let k=0;k<5;k++){
  let w=1.67-k*.185,y=-.83+.125*k,l=.84-k*.128;
  let point=(t,r,h)=>[-.29*k*.47+w*cos(t)*r,y+h,-.09+l*sin(t)*r+.08*sin(4*t)*r];
  patch(rice,66,6,(a,b)=>point(a*tau,b,0),k%2?corn:0xbac956);
  patch(rice,66,3,(a,b)=>point(a*tau,1,-.135*b),clay);
  tube(rice,Array.from({length:45},(_,i)=>point(i*P/22,.993,.005)),.017,0x849345,85);
  for(let j=0;j<50;j++){let a=(j+.5)*P/50;let [x,h,z]=point(a,.89,.012);if(k===3&&a<1.85)continue;for(let r of [-1,1])bud(rice,x,h,z,.012,.03+rand()*.031,.012,r<0?0xeaca5e:0x829533).rotation.z=.49*r}
 }
 batch(rice);
 let home=group(rice,-.94,-.33,-.07);home.rotation.y=.32;
 for(let i of [-1,1])for(let j of [-1,1])rod(home,[i*.19,-.014,j*.13],[i*.19,.31,j*.13],.015,dark);
 box(home,0,.2,0,.44,.23,.32,light);box(home,.05,.19,.167,.11,.18,.01,dark);
 for(let i of [-1,1]){box(home,0,.37,.108*i,.54,.038,.29,wood).rotation.x=i*.58;for(let j=0;j<14;j++)rod(home,[-.26+.04*j,.455,0],[-.26+.04*j,.302,.235*i],.009,0xcd9e65)}
 let person=group(folk),legs=[];
 for(let j of [-1,1]){let foot=group(person,0,.173,.04*j);legs.push([j,foot]);rod(foot,[0,0,0],[0,-.14,0],.029,0x20385b);egg(foot,.018,-.146,0,.054,.022,.031,dark)}
 cylinder(person,0,.255,0,.085,.174,0x205787,.055);cylinder(person,0,.216,0,.083,.027,0xee6452,.079);
 egg(person,.017,.396,0,.072,.087,.071,0xc88a59);egg(person,.005,.445,0,.079,.056,.078,0x252134);
 cylinder(person,.013,.447,0,.081,.041,0xc83832,.075);bud(person,.079,.461,.05,.049,.04,.04,0xffb733);
 for(let s of [-1,1]){bud(person,.066,.405,.049*s,.009,.009,.007,0x26202b);tube(person,[[0,.31,.053*s],[.034,.252,.091*s],[.065,.309,.077*s]],.022,0x245685);bud(person,.065,.31,.077*s,.024,.024,.024,0xe2a16b)}
 cylinder(person,-.115,.265,0,.058,.22,light,.09);for(let j=0;j<6;j++)ring(person,-.115,.172+j*.039,0,.061+.0058*j,.005,dark).rotation.x=P/2;
 flora(person,-.12,.35,0,.116,9);
 let clouds=[];for(let i=0;i<3;i++){let g=group(mist),c=new T.MeshStandardMaterial({color:0xf2f6f2,transparent:true,opacity:.36,depthWrite:false});clouds.push([g,c]);
 for(let j=0;j<8;j++)egg(g,j*.122-.45,.045*sin(2*j),.06*cos(j),.244,.065+.068*rand(),.12,c)}
 return u=>{let a=1.79-.93*u,ang=2.4*P*u;person.position.set(-.411+1.112*cos(a),-.449+.018*abs(sin(ang*2)),-.09+.455*sin(a)+.078*sin(4*a));person.rotation.y=-.12+.53*u;for(let [j,g] of legs)g.rotation.z=j*.48*sin(ang*2);
 clouds.forEach(([g,c],i)=>{g.position.set((i-1)*.84+(u-.5)*(i===1?1.47:.69),.25+.24*i+.106*sin(5*u+i),.155-.215*i);c.opacity=.46-.24*u+.06*sin(5*u+i)})}
};
scenes[10]=function(){
 const grove=mark(group(set),'Xóm nấm','Những chiếc mũ nấm thấp sát nhau gợi mái nhà của người tí hon.'),tree=mark(group(set),'Gốc cây','Gốc cây lớn giúp em hình dung những cây nấm nhỏ đến mức nào.'),squirrel=mark(group(set),'Chú sóc','Dáng nhảy thoăn thoắt khiến khu rừng thêm sống động.'),gold=mark(group(set),'Lá vàng','Màu vàng lặp lại trên cành cây và mặt đất.');
 const {patch,base,flora}=V157; base(set,grain('#88763c',1));let bark=grain('#66422f'),soil=grain('#738235',1),nut=grain('#ac5728',1),ivory=grain('#f1d7a6',1);
 for(let [x,z,w,h] of [[-1.37,-.48,.24,1.81],[1.23,-.57,.3,1.98],[.65,-.75,.12,1.52]]){
  patch(tree,43,19,(a,b)=>{let t=a*tau,r=w*(.56+.67*pow(1-b,6)+.07*cos(13*t+sin(8*b)));return [x+r*cos(t)+.095*sin(4*b),-.9+h*b,z+r*sin(t)]},bark);
  for(let k=0;k<5;k++){let a=P*k/4;let dx=cos(a),dz=sin(a);tube(tree,[[x,-.43,z],[x+w*dx,-.711,z+w*dz],[x+.5*dx,-.856,z+.45*dz]],.065,bark)}
  for(let i=0;i<2;i++){let xx=x>0?x-.42-i*.22:x+.41+.19*i;branch(tree,[x,.37+.2*i,z],[xx,.85+.13*i,z+.055],.086,bark);
   for(let j=0;j<21;j++)leaf(gold,xx+rand()*.4-.2,.85+.13*i+.16*rand(),z+.25*rand(),.19,.11,1.2+rand()*1.74,rand()*tau,[0xc49726,0x96933b,0xe9b642][j%3])}
 }
 for(let j=0;j<76;j++){let x=3.1*rand()-1.56,z=1.65*rand()-.86;bud(tree,x,-.807,z,.107+rand()*.13,.075+rand()*.065,.12,soil);leaf(gold,x,-.723,z,.09+rand()*.165,.105,P*.52,tau*rand(),j%3?0xe0a137:0xf9c653)}
 for(let i=0;i<13;i++)flora(tree,rand()*2.99-1.5,-.776,rand()*1.43-.67,.195+rand()*.17);
 batch(tree);batch(gold);
 const caps=[grain('#bc4826',1),grain('#e88a2a',1),grain('#bc6b32',1)];
 for(let [x,z,s,k] of [[-.88,.12,1.08,0],[-1.31,.43,.52,1],[-.46,.5,.69,2],[-.99,.68,.467,2],[-.2,-.27,.64,1],[.13,.16,.43,0],[.93,.56,.52,1],[1.39,.29,.67,0]]){
  let g=group(grove,x,-.776,z);g.scale.setScalar(s);g.rotation.z=rand()*.32-.16;
  patch(g,32,16,(a,b)=>{let r=.126-.064*sin(P*b)+.009*cos(a*17*P)*sin(P*b);return [r*cos(tau*a)+.018*sin(P*b),.558*b,r*sin(tau*a)]},ivory);
  egg(g,0,.51,0,.342,.072,.342,ivory);for(let j=0;j<22;j++){let t=tau*j/22;bud(g,.212*cos(t),.463,.212*sin(t),.122,.017,.013,0xf9e9bf).rotation.y=-t}
  patch(g,48,17,(a,b)=>{let t=a*tau,r=.359*cos(b*P/2)*(1+.021*sin(5*t));return [r*cos(t),.51+.234*sin(b*P/2)+.016*sin(4*t)*(1-b),r*sin(t)]},caps[k]);
  for(let j=0;j<18;j++){let a=rand()*tau,r=.32*sqrt(rand()),y=.511+.234*sqrt(1-pow(r/.359,2));bud(g,r*cos(a),y,r*sin(a),.021,.019,.024,0xffdaa1)}
  batch(g)
 }
 let log=group(tree,.635,-.49,-.257);log.rotation.z=.11;rod(log,[-.78,0,0],[.87,0,0],.176,bark,.193,28);
 for(let i=0;i<11;i++)bud(log,rand()*1.45-.71,.142,.047,.136,.05,.105,soil);batch(log);
 let body=group(squirrel),tail=group(body,-.168,.126,0),paws=[];
 tube(tail,[[0,0,0],[-.21,.107,.02],[-.302,.35,.019],[-.206,.495,0],[-.076,.444,0]],.082,nut);
 for(let i=0;i<19;i++){let a=P*i/18;egg(tail,-.13-.177*sin(a),.13+.348*(1-cos(a))*.5,.004,.104,.112,.096,i%4?nut:0xbe642e)}
 egg(body,0,.17,0,.241,.15,.116,nut);egg(body,.068,.12,.031,.156,.102,.099,0xf3cf9e);egg(body,.198,.292,0,.143,.131,.115,nut);egg(body,.289,.253,0,.097,.065,.079,0xf7d7a5);bud(body,.375,.267,0,.022,.019,.023,0x282021);
 for(let s of [-1,1]){egg(body,.15,.405,.063*s,.042,.077,.031,nut).rotation.z=.31;egg(body,.243,.32,s*.104,.026,.029,.016,0x241f25);bud(body,.248,.331,s*.119,.007,.008,.004,0xffffff);
 for(let i of [-1,1]){let o=group(body,.117*i,.14,.074*s);paws.push([i,s,o]);egg(o,0,-.046,0,i===1?.045:.086,.087,.045,nut);egg(o,.047,-.125,0,.072,.031,.03,nut)}}
 let drift=[];for(let i=0;i<7;i++){let o=leaf(gold,0,0,0,.172,.103,1,1,i%2?0xf2ba39:0xe98924);drift.push(o)}
 return u=>{let t=2*P*u,h=sin(t)*sin(t);squirrel.position.set(-.012+1.252*u,-.395+.15*u+.42*h,-.219+.044*sin(t));body.rotation.z=.21*sin(t*2);tail.rotation.z=.14+.35*sin(t*2-.6);
 for(let [i,s,o]of paws)o.rotation.z=i*(.13+h*.92)+s*.08;drift.forEach((o,i)=>{let f=clamp(1.36*u-.063*i);o.position.set(-1.43+i*.448+.179*sin(8*f+i),.95-1.63*f,.37+.32*sin(i+f*3));o.rotation.set(1.57+1.08*(1-f)*sin(8*f+i),i+6*f,0,'YXZ')})}
};
scenes[11]=function(){
 const wall=mark(group(set),'Vòm hang','Mặt cắt minh hoạ cho thấy khoảng trống lớn trong lòng đá.'),sky=mark(group(set),'Giếng trời','Ánh sáng đi qua chỗ hở trên trần hang.'),garden=mark(group(set),'Vạt rừng trong hang','Cây cối đón ánh sáng dưới giếng trời, gợi hệ sinh thái đặc biệt.'),pool=mark(group(set),'Dòng nước ngầm','Vệt sáng và vòng nước giúp ta hình dung lòng hang sâu.');
 const {base,patch,flora}=V157,shale=grain('#65594d',1),stone=grain('#827563',1),mica=grain('#9c9376',1),moss=grain('#547333',1);
 base(set,shale);
 for(let j=0;j<3;j++)patch(wall,74,30,(a,b)=>{let q=a*P,rr=1+.033*sin(13*q+3*b)+.015*sin(29*q-2*b);return [1.52*cos(q)*rr,-.91+1.82*b,-.95*sin(q)*rr+j*.062+.068*sin(q*17+3*b)+.025*sin(b*29+q*13)]},[shale,stone,shale][j]);
 const gap=(t,b)=>{let co=cos(t),si=sin(t),x=.32+.44*co*(1+.11*sin(4*t)),z=-.187+.37*si;
 let ox=1.6*Math.sign(co)*pow(abs(co),.54),oz=si<0?-.89*sqrt(-si):.32*si+.1;
 return [x*(1-b)+ox*b,.941+.046*cos(7*t+2*b)+.038*sin(5*t)+.032*sin(17*t+b),z*(1-b)+oz*b]};
 patch(wall,96,13,(a,b)=>gap(a*tau,b),mica);
 for(let j=0;j<2;j++)patch(wall,96,8,(a,b)=>{let [x,y,z]=gap(a*tau,j);return [x+.013*cos(a*98+4*b),y-(.185+.064*sin(33*a+1))*b,z+.012*sin(84*a-6*b)]},stone);
 patch(wall,96,13,(a,b)=>{let [x,y,z]=gap(a*tau,b);return [x,y-.185-.064*sin(33*a+1),z]},shale);
 for(let s of [-1,1])for(let j=0;j<19;j++){
  let x=s*(1.35+.18*rand()),z=.52-.081*j;
  let r=.18+rand()*.087;
  patch(wall,12,19,(a,b)=>{let t=a*tau,d=(r+.06*cos(b*7)+.02*cos(b*28+7*t))*(1+.19*sin(4*t));return [x+d*cos(t),-.89+b*(1.7+.08*cos(t)),z+d*sin(t)]},j%3?shale:stone)
 }
 for(let j=0;j<42;j++){let x=-1.43+j*.069,z=-.29+rand()*.53;if(x>-.19&&x<.76)continue;
  let l=.06+pow(rand(),3)*.51;cylinder(wall,x,.812-l*.5,z,.009,l,.5<rand()?stone:mica,.056+rand()*.04,9)}
 for(let i=0;i<62;i++){let a=rand()*P;bud(wall,1.32*cos(a),-.728,-.77*sin(a)+.078,.08+rand()*.22,.092+rand()*.18,.16,i%2?stone:shale)}
 batch(wall);
 const blue=grain('#226b6b',1);blue.roughness=.21;
 patch(pool,70,22,(a,b)=>{let x=a*2-1;return [1.69*x,-.786+.006*sin(x*49+b*9)+.004*cos(x*77-b*15),.916-.084*pow(x,8)-b*(1.15+.19*sin(5*x))]},blue);
 for(let j=0;j<49;j++)bud(pool,rand()*2.4-1.22,-.777,.37+rand()*.51,.029+rand()*.11,.003,.005,0x6fb4a7);batch(pool);
 egg(garden,.281,-.718,-.178,.742,.254,.609,moss);
 for(let j=0;j<19;j++){let a=j*2.4,r=sqrt(j/19),x=.26+.601*r*cos(a),z=-.143+.39*r*sin(a),y=-.496-.106*r*r,h=.29+.6*rand()*(1-r*.43);
  branch(garden,[x,y-.08,z],[x+.034,y+h,z],.033);
  for(let k=0;k<7;k++){let t=k*2.4;bud(garden,x+.086*cos(t),y+h-.034*k,z+.093*sin(t),.127,.101,.114,foliage[(j+k)%6])}
 }
 for(let i=0;i<15;i++)flora(garden,-.38+.1*i,-.673,.231+.063*sin(i),.226);batch(garden);
 const beamMat=new T.MeshBasicMaterial({color:0xfff3ad,opacity:.1,transparent:true,depthWrite:false,side:T.DoubleSide}),shafts=[];
 for(let j=0;j<6;j++){let o=group(sky,.303+.22*cos(j*2.4),.84,-.169+.17*sin(j*2.4));cylinder(o,0,-.738,0,.194,1.476,beamMat,.085,24);shafts.push(o)}
 const glow=new T.PointLight(0xffeda1,1,2.35);sky.add(glow);
 const drop=egg(pool,0,0,0,.018,.036,.018,0xaadeda),rings=[];
 for(let i=0;i<3;i++){let o=ring(pool,-.817,-.769,.46,.157,.005,0xa7e3db);o.rotation.x=-P/2;rings.push(o)}
 return u=>{let f=ease(u),k=clamp((u-.23)*2.6),spread=ease((u-.61)/.36);shafts.forEach((o,i)=>{o.rotation.z=-.46+.63*f+.039*sin(i+u*6);o.rotation.x=-.16;});beamMat.opacity=.04+.074*f;
  glow.position.set(-.344+f*.99,.163,.106);glow.intensity=.32+f*1.06;
  drop.position.set(-.817,.47-1.24*k*k,.46);drop.visible=k<1;rings.forEach((o,i)=>{let r=spread*(1.64-.48*i);o.visible=r>.005;o.scale.setScalar(max(.001,r))})}
};
scenes[12]=function(){
 const stone=mark(group(set),'Khối đảo cao','Vách đá cao, chân đảo hẹp gợi dáng sừng sững.'),isles=mark(group(set),'Cụm đảo nhỏ','Những hòn đảo nhấp nhô, quây quần với nhau.'),ship=mark(group(set),'Thuyền buồm','Từ thuyền nhìn ra, các đảo đá lần lượt hiện lên.'),wake=mark(group(set),'Vệt sóng','Sóng loang ra sau đuôi thuyền đang rẽ nước.');
 const {sea,hull,patch}=V157,water=sea(set),limestone=grain('#867f6f',1),shadow=grain('#536662',1),moss=grain('#527134',1);
 for(let [x,z,h,w,d,slant]of [[-1.13,-.36,1.83,.43,.38,-.155],[-.65,-.65,1.29,.34,.271,-.059],[-1.52,-.075,.717,.195,.3,.027],[.028,-.76,.631,.28,.183,.04],[.569,-.53,.98,.258,.222,.079],[1.056,-.47,1.468,.367,.347,.11],[1.465,-.2,1.148,.235,.381,.01],[.655,-.196,.637,.177,.188,-.005]]){
  let g=h>1.45?stone:isles,fn=(t,b)=>{let r=(.65+.345*sin(P*pow(b,.617))-.14*pow(b,7))*(.934+.109*cos(7*t+b*4)+.049*sin(19*t-2*b)+.058*cos(15*b+2*t));return [x+slant*b+r*w*cos(t),-.894+h*b+.039*sin(5*t+b*3)*b,z+d*r*sin(t)]};
  patch(g,72,33,(a,b)=>fn(a*tau,b),h>1.4?limestone:shadow);
  for(let j=0;j<11;j++){let t=j*P/10+.024;let pts=Array.from({length:12},(_,k)=>fn(t,.076+.082*k));tube(g,pts,.007+.012*rand(),j%3?shadow:limestone)}
  egg(g,x+slant,-.897+h,z,.64*w,.102,.7*d,moss);
  for(let j=0;j<45;j++){let a=rand()*tau,b=rand()<.63?.87+.135*rand():.18+rand()*.72;let [X,Y,Z]=fn(a,b);bud(g,X,Y,Z,w*(.106+.124*rand()),h*.046,d*.225,foliage[j%4])}
 }
 batch(stone);batch(isles);
 let boat=group(ship);hull(boat,1.27,.193,.403,wood);
 rounded(boat,-.126,.299,0,.487,.157,.285,.03,light);
 for(let s of [-1,1])for(let j=0;j<5;j++)box(boat,-.317+j*.096,.305,.148*s,.068,.078,.012,0x23404a);
 rounded(boat,-.126,.398,0,.551,.041,.34,.019,dark);let sails=[];
 for(let i=0;i<2;i++){
  let x=i?-.35:.194,b=i?.464:.373,h=i?.538:.934,w=i?.36:.5;
  rod(boat,[x,.18,0],[x,b+h+.057,0],.016,dark,.009);rod(boat,[x,b+h+.036,0],[i?-.613:.61,.211,0],.004,dark);
  let o=group(boat,x,b,0);sails.push(o);
  let sail=grain(i?'#bf4e2b':'#e58435',1);
  let pt=(a,t)=>[w*((a-.46)*(1-.36*t)-.19*t*t),h*t+.044*a*t,.092*sin(a*P)*sin(t*2.36+.62)];
  patch(o,20,18,pt,sail);
  for(let j=0;j<7;j++)tube(o,Array.from({length:9},(_,k)=>pt(k/8,j/6)),.007,0xffc773);
  for(let j of [0,1])tube(o,Array.from({length:9},(_,k)=>pt(j,k/8)),.008,0x873923)
 }
 for(let s of [-1,1])for(let j=0;j<3;j++){tube(wake,Array.from({length:12},(_,k)=>[-.27-.061*k-.034*j,.004,.153*s+s*(k*.022+.022*j+.022*sin(k*.6))]),.009,0xe1faf1)}
 return u=>{water(u);let f=ease(u),r=sin(u*P);
  boat.position.set(-.82+1.69*f,-.85+.016*sin(12*u),.475+.089*r);boat.rotation.set(.055*sin(15*u),-.24+.49*u,.029*cos(12*u));wake.position.copy(boat.position);wake.position.y=-.818;wake.rotation.y=boat.rotation.y;wake.scale.x=.26+.59*r;
  sails.forEach((o,i)=>{o.scale.y=.486+.514*ease(2.45*u-.16*i);o.rotation.y=-.16+.19*sin(7*u+i)})}
};
scenes[13]=function(){
 const branchG=mark(group(set),'Cành cây mùa đông','Vỏ cành sẫm màu, trên mắt cành đã có một chồi nhỏ.'),budG=mark(group(set),'Vảy chồi','Lớp vảy bao ngoài hé dần, để lộ màu xanh bên trong.'),leaves=mark(group(set),'Mầm non','Lá non từ từ mở ra như em bé vươn vai thức giấc.'),old=mark(group(set),'Chiếc lá úa','Chiếc lá cũ gợi bước chuyển từ mùa đông sang mùa xuân.');
 const {base,patch}=V157, bark=grain('#69412d'),streak=grain('#90633e'),spot=grain('#998449',1);
 base(set,grain('#7c6c4c',1),-.91,1.63);
 for(let j=0;j<72;j++){let x=3.18*rand()-1.59,z=1.15*rand()-.55;bud(branchG,x,-.841,z,.155,.091,.124,j%2?spot:0x91804b);if(j%3===0)leaf(branchG,x,-.76,z,.216,.11,1.5,rand()*tau,0xbe8239)}
 batch(branchG);
 const knot=(a)=>[-1.48+2.875*a,-.828+1.197*a-.113*sin(2*P*a)+.04*sin(4*P*a),-.13+.106*sin(7*a)];
 patch(branchG,46,64,(a,b)=>{let [x,y,z]=knot(b),t=tau*a,r=(.193-.139*b)*(1+.085*sin(15*t+6*b)+.064*cos(5*t-8*b));return [x-.28*r*cos(t),y+r*cos(t),z+r*sin(t)]},bark);
 for(let j=0;j<15;j++){let t=P*j/15;let pts=Array.from({length:21},(_,i)=>{let b=i/20,[x,y,z]=knot(b),r=(.193-.139*b)*(1+.069*sin(15*t+6*b));return [x-.28*r*cos(t),y+r*cos(t),z+r*sin(t)]});tube(branchG,pts,.006,j%3?streak:dark,48)}
 for(let [a,s,l]of [[.18,-1,.7],[.3,1,.35],[.66,-1,.29],[.82,1,.42],[.93,-1,.302]]){let [x,y,z]=knot(a);let p=[x+s*l*.34,y+l*.61,z-.082],q=[x+s*l*.59,y+l,z-.066];branch(branchG,[x,y,z],p,.057,bark);branch(branchG,p,q,.033,bark);egg(branchG,...q,.036,.08,.04,streak).rotation.z=-s*.43}
 let tip=knot(.512);branch(branchG,tip,[.03,.065,-.049],.089,bark);
 let sheath=[],sprout=[],stem=group(leaves,.03,.034,-.049);budG.position.copy(stem.position);
 for(let j=0;j<7;j++){let a=j*tau/7,o=group(budG);o.rotation.y=a;let k=group(o);sheath.push(k);
  patch(k,10,18,(s,t)=>[.184*(s-.5)*pow(sin(t*P),.61),t*.372,.127*sin(P*t)+.034*t-.104*pow(s-.5,2)*sin(P*t)],j%2?0x954e2e:0xab6a34);
  tube(k,Array.from({length:11},(_,i)=>[0,.0372*i,.127*sin(P*i/10)+.0034*i]),.004,0xe8a64e)}
 const green=[grain('#81b52e',1),grain('#528d2c',1),grain('#a0c63d',1)];
 cylinder(stem,0,.248,0,.036,.496,0x6a9228,.014);
 for(let j=0;j<5;j++){let o=group(stem,0,.136+j*.083,0);o.rotation.y=[-1.16,1.32,-2.03,2.14,.06][j];let blade=group(o);sprout.push(blade);
  let L=.91-.074*j,W=.516-.046*j,f=(a,b)=>[W*(a-.5)*pow(max(0,sin(P*b)),.74)*(1+.026*sin(b*P*23)),L*b,.165*sin(P*b)+.034*b-.178*abs(a-.5)*sin(P*b)];
  patch(blade,20,32,f,green[j%3]);tube(blade,Array.from({length:18},(_,i)=>f(.5,i/17)),.008,0xe0e38e);
  for(let i=1;i<9;i++)for(let s of [-1,1])tube(blade,Array.from({length:6},(_,k)=>f(.5+s*.087*k,i*.095+.03*k)),.0029,0xb3cd56,9)
 }
 let gold=group(old);let oldPt=knot(.28);branch(branchG,oldPt,[-.845,.144,-.04],.043,bark);
 patch(gold,16,24,(s,t)=>[(s-.5)*.474*pow(sin(P*t),.72),t*.647,.086*sin(P*t)-.068*abs(s-.5)],grain('#c8862c',1));tube(gold,[[0,0,0],[0,.3,.087],[0,.65,0]],.008,0xf8c345);
 for(let j=0;j<5;j++)for(let s of [-1,1])rod(gold,[0,.102+.081*j,.087*sin(P*(.157+.125*j))],[s*.177,.25+j*.069,.049],.004,0xe3a23a);
 return u=>{let f=ease((u-.12)/.82),fall=ease(u*1.71);sheath.forEach((o,i)=>o.rotation.x=(1.21+.1*cos(i))*ease((u-.14)/.58));stem.scale.setScalar(.232+.768*f);
  sprout.forEach((o,i)=>{let p=ease((u-.22-i*.056)/.553);o.scale.set(.12+.88*p,.57+.43*p,.16+.84*p);o.rotation.x=.02+p*(1.21-.232*i);o.rotation.z=.048*sin(i+u*11)*p});
  gold.position.set(-.845-.281*fall+.13*sin(fall*P*2),.144-.878*fall,-.04+.28*fall);gold.rotation.set(-.23+1.8*fall,.22+fall*1.74,.92+fall*2.3,'YZX')}
};
scenes[14]=function(){
 const rock=mark(group(set),'Sườn núi cắt dọc','Các dải màu cho thấy những lớp vật liệu chồng lên nhau.'),magma=mark(group(set),'Mác-ma','Đá nóng chảy còn ở dưới mặt đất được gọi là mác-ma.'),rim=mark(group(set),'Miệng núi lửa','Đây là chỗ vật liệu nóng phun ra ngoài.'),flow=mark(group(set),'Dung nham','Mác-ma trào lên bề mặt được gọi là dung nham.');
 const {base,patch}=V157;
 let cinder=grain('#574944',1),grey=grain('#766056',1),brown=grain('#915943',1),jet=grain('#473f40',1),hot=new T.MeshStandardMaterial({color:0xff5422,emissive:0xee2800,emissiveIntensity:.67,side:T.DoubleSide}),gold=new T.MeshStandardMaterial({color:0xffb52a,emissive:0xff6300,emissiveIntensity:.82,side:T.DoubleSide});
 base(set,jet);
 let A=.64,B=tau-.64;
 const slope=(t,b)=>{let r=.233+1.256*pow(1-b,1.39)+(.033*cos(12*t+2*b)+.026*sin(t*23)+.014*cos(17*t+4*b))*(1-.61*b);return [r*sin(t),-.618+1.208*b+.04*sin(t*7+b*2)*b+.014*cos(21*t),r*.607*cos(t)]};
 let colors=[jet,brown,cinder,grey,cinder,brown,jet,grey,brown,cinder];
 for(let j=0;j<10;j++){
  let c=colors[j];
  patch(rock,108,5,(a,b)=>slope(A+(B-A)*a,(j+b)/10),c);
  for(let t of [A,B])patch(rock,6,4,(a,b)=>{let [x,y,z]=slope(t,(j+b)/10);return [x*a+Math.sign(x)*.077*(1-a),y,z*a+.043*(1-a)]},c)
 }
 for(let s of [-1,1]){box(rock,.813*s,-.748,0,1.378,.294,1.376,cinder);for(let j=0;j<3;j++)box(rock,.813*s,-.839+j*.093,.694,1.38,.038,.024,colors[j+2])}
 egg(magma,0,-.755,.691,.527,.124,.092,hot);egg(magma,-.056,-.752,.756,.29,.079,.037,gold);
 patch(rim,80,6,(a,b)=>{let [x,y,z]=slope(A+(B-A)*a,1);return [x*(1-.56*b),y-.115*b,z*(1-.56*b)]},jet);
 for(let j=0;j<32;j++){let [x,y,z]=slope(A+(B-A)*j/31,1);bud(rim,x,y,z,.043,.039,.043,cinder)}
 batch(rim);
 let column=group(magma,0,-.76,.009);cylinder(column,0,.676,0,.095,1.352,hot,.077);tube(column,[[0,0,.686],[0,.061,.37],[0,.136,.081],[0,.709,.078],[-.012,1.33,.058]],.028,gold);
 let lava=group(rim,0,.574,0);egg(lava,0,0,0,.196,.056,.12,hot);
 let streams=[],spray=[];
 for(let j=0;j<3;j++){
  let t=[1.13,1.87,5.22][j],line=Array.from({length:60},(_,k)=>{let f=k/59,a=t+.136*sin(f*8)+.049*sin(16*f),[x,y,z]=slope(a,1-f);return [(x+.012*sin(a))*min(1,.65+14*f),y+.031,(z+.012*cos(a))*min(1,.65+14*f)]});
  for(let n=0;n<2;n++){let o=tube(flow,line.map(([x,y,z])=>[x,y+.039*n,z]),n?.017:.052,n?gold:hot,80);streams.push([o,j])}
 }
 let puffs=[];let smokeMat=new T.MeshStandardMaterial({color:0x8b857f,transparent:true,opacity:.36,depthWrite:false});
 for(let i=0;i<25;i++){let o=bud(flow,0,0,0,.02,.025,.023,i%2?gold:hot);spray.push([o,tau*rand(),rand()])}
 for(let j=0;j<13;j++)puffs.push(egg(rim,0,0,0,.1,.09,.107,smokeMat));
 for(let i=0;i<46;i++){let s=i%2?-1:1;bud(rock,s*(.73+rand()*.83),-.59,.23+rand()*.63,.024+rand()*.09,.053,.065,i%2?jet:grey)}batch(rock);
 return u=>{let rise=ease(u/.589),out=ease((u-.539)/.153),p=ease((u-.621)/.373);column.scale.y=.043+.957*rise;lava.scale.setScalar(.001+.999*out);
  for(let [o,j]of streams){let h=clamp((u-.57-.046*j)*2.95);o.geometry.setDrawRange(0,42*Math.floor(h*80));o.visible=h>.008}
  for(let [o,a,k] of spray){let f=(k+u*2)%1,r=(.12+.438*f)*out;o.position.set(cos(a)*r,.599+1.62*f*(1-f)-.093*f,sin(a)*r*.58);o.visible=out>.01;o.scale.setScalar((.014+.015*k)*out*(1-.56*p))}
  puffs.forEach((o,i)=>{let f=(i/13+u*1.36)%1;o.position.set(-.035+.28*f+.095*sin(i*3),.612+.49*f,-.101+.059*cos(i));o.scale.setScalar(.001+(.035+.133*f)*ease((u-.27)/.34)*sin(P*f))})}
};
scenes[15]=function(){
 const sun=mark(group(set),'Vầng mặt trời','Một vành đỏ dần hiện tròn như chiếc mâm đồng.'),hill=mark(group(set),'Đường đỉnh đồi','Đỉnh đồi che một phần mặt trời lúc mới mọc.'),mist=mark(group(set),'Dải sương','Sương mỏng bay là là, gợi liên tưởng đến khăn voan.'),birds=mark(group(set),'Đàn chim','Những cánh chim gợi không khí rộn ràng của buổi sớm.');
 const {base,patch,flora}=V157;let darkGrass=grain('#25604a',1),brightGrass=grain('#87a332',1),middle=grain('#3b8051',1);
 base(set,darkGrass);
 let profile=(x,i)=>[.151+.058*sin(3*x+.5)+.024*cos(6*x),-.12+.224*sin(2.5*x-1.5),-.43+.19*cos(3*x+2),-.712+.074*sin(4*x)][i];
 for(let i=0;i<4;i++){
  let z=-.491+i*.392;let pt=(a,b)=>{let x=(a-.5)*3.34;return [x,-.89+(profile(x,i)+.89)*pow(max(0,1-pow(2*b-1,2)),.75),z+.284*(2*b-1)]};
  patch(hill,76,25,pt,[darkGrass,middle,brightGrass,middle][i]);
  for(let s of [0,1])patch(hill,20,6,(a,b)=>{let [x,y,Z]=pt(s,a);return [x,-.886+b*(y+.886),Z]},darkGrass);
  if(i<3)for(let j=0;j<21;j++){let x=(j-10)*.154,h=.055+rand()*.1,y=profile(x,i);
   if(i===0&&abs(x)<.62)continue;bud(hill,x,y,z,.088,h,.077,i===0?0x234e41:foliage[j%4])}
 }
 for(let s of [-1,1]){
  let x=1.399*s;branch(hill,[x,-.766,.26],[x-.141*s,.269,.258],.064);
  for(let j=0;j<7;j++){let a=j*2.4,y=.032+.067*j,dx=x+.314*cos(a)-.087*s,z=.243+.18*sin(a);branch(hill,[x-.087*s,y-.236,.261],[dx,y,z],.026);for(let k=0;k<8;k++)bud(hill,dx+.112*cos(k*2.4),y+.097*rand(),z+.119*sin(k*2.4),.134,.108,.104,foliage[(k+j)%5])}
 }
 for(let i=0;i<26;i++){let x=rand()*3.12-1.56;flora(hill,x,-.772,.605+rand()*.279,.208+rand()*.189,6)}
 for(let i=0;i<13;i++)V157.flower(hill,rand()*2.75-1.36,-.579+rand()*.105,.755,.052+rand()*.03,i%2?0xffb738:0xffe59e);
 batch(hill);
 let disc=group(sun),red=new T.MeshStandardMaterial({color:0xff5330,emissive:0xff3e10,emissiveIntensity:.53,roughness:.82});
 egg(disc,0,0,0,.381,.381,.073,red);
 for(let i=0;i<5;i++){let m=new T.MeshBasicMaterial({color:0xffb335,transparent:true,opacity:.116-.017*i,depthWrite:false});egg(disc,0,0,-.061-i*.008,.409+.046*i,.409+.046*i,.043,m)}
 let lightSun=new T.PointLight(0xff9d42,1,3.3);disc.add(lightSun);lightSun.position.z=.43;
 let fog=[];for(let i=0;i<4;i++){let m=new T.MeshStandardMaterial({color:0xf5ecd8,transparent:true,opacity:.31,depthWrite:false}),g=group(mist);fog.push([g,m]);for(let j=0;j<7;j++)egg(g,j*.131-.4,.016*sin(j*2),.05*sin(j),.21+.11*rand(),.046+.052*rand(),.096,m)}
 let flock=[];
 for(let i=0;i<3;i++){
  let o=group(birds);o.scale.setScalar(.11+i*.021);let w=[];
  egg(o,0,0,0,.495,.136,.144,0x254251);egg(o,.347,.106,0,.174,.154,.14,0x254251);rod(o,[.473,.1,0],[.678,.079,0],.057,0xe28e34,.004);
  for(let s of [-1,1]){let k=group(o,0,.073,.064*s);w.push([k,s]);patch(k,16,10,(a,b)=>[.112-.44*a*a+(b-.5)*(.557-.475*a),.224*sin(P*a)+.042*sin(P*b),s*a],0x293e48);egg(o,-.54,.038,.074*s,.31,.028,.071,0x254251).rotation.y=s*.237}
  flock.push([o,w])
 }
 return u=>{let f=ease(u);disc.position.set(-.268+.41*f,-.24+1.007*u,-.823);red.emissiveIntensity=.37+.29*f;lightSun.intensity=.165+1.82*f;
  fog.forEach(([o,m],i)=>{o.position.set(-1.07+i*.624+.323*f,.017-.124*i+.05*sin(i+6*u),-.345+.26*i);m.opacity=.302-.241*f});
  flock.forEach(([o,w],i)=>{o.position.set(-1.29+1.986*u+.244*i,.21+i*.14+.27*sin(P*u)+.12*u,.314-.126*i);o.rotation.y=-.28;for(let [k,s]of w)k.rotation.x=-s*(.31+.682*sin(23*u+i*2))})}
};
scenes[16]=function(){
 const sand=mark(group(set),'Sống cát','Những gợn cát nối nhau gợi sự mênh mông của sa mạc.'),camel=mark(group(set),'Lạc đà một bướu','Chiếc cổ cong và bước chân khoan thai làm nổi bật dáng lạc đà.'),sky=mark(group(set),'Vòm sao','Dưới trời sao bao la, người ta cảm thấy mình nhỏ bé.'),dawn=mark(group(set),'Bình minh','Một vành sáng nhô dần lên phía sau đồi cát.');
 const {patch,base}=V157,amber=grain('#d58c47',1),top=grain('#eeb261',1),ochre=grain('#c27b3d',1),wool=grain('#ad662e',1),cream=grain('#e6ae6a',1);
 base(set,amber);
 let dune=(x,z)=>-.736+.061*sin(3*x+2*z)+.049*cos(6*z-x)+.64*Math.exp(-pow((z+.626)/.316,2))*(.79+.32*cos(3*x+1))+.14*Math.exp(-pow((z-.81)/.208,2))*(1+.5*sin(x*3));
 patch(sand,112,72,(a,b)=>{let x=(a-.5)*3.41,z=(b-.5)*1.866;return [x,dune(x,z),z]},top);
 for(let s of [-1,1])for(let j=0;j<2;j++)patch(sand,75,6,(a,b)=>{let x=j?s*1.705:(a-.5)*3.41,z=j?(a-.5)*1.866:s*.933;return [x,-.888+b*(dune(x,z)+.888),z]},amber);
 for(let j=0;j<16;j++){let z=-.83+j*.107;let pts=Array.from({length:45},(_,k)=>{let x=(k/44-.5)*3.29,Z=z+.034*sin(4*x+j*.17);return [x,dune(x,Z)+.004,Z]});tube(sand,pts,.005,j%3?amber:0xffcb77,64)}
 let skyM=texture((a,n)=>{let g=a.createLinearGradient(0,n,0,0);g.addColorStop(0,'#203353');g.addColorStop(.5,'#4e587c');g.addColorStop(.83,'#dc8967');g.addColorStop(1,'#faca73');a.fillStyle=g;a.fillRect(0,0,n,n)});
 patch(sky,56,20,(a,b)=>{let x=(a-.5)*3.36;return [x,-.735+b*(1.82-.167*x*x),-.946+.066*x*x]},skyM);
 let stars=[];for(let i=0;i<72;i++){let x=rand()*3.12-1.56,y=.069+rand()*(.942-.17*x*x);let o=group(sky,x,y,-.921+.066*x*x);stars.push(o);let c=0xffe7a2;
  bud(o,0,0,0,.009,.009,.009,c);if(i%7===0)for(let j=0;j<2;j++)bud(o,0,0,0,j?.037:.008,j?.008:.045,.006,c)}
 let solar=new T.MeshStandardMaterial({color:0xffba44,emissive:0xff7624,emissiveIntensity:.72});egg(dawn,0,0,0,.226,.226,.038,solar);let glint=new T.PointLight(0xffa449,0,2.61);dawn.add(glint);glint.position.z=.15;
 let animal=group(camel),body=group(animal),head=group(body,.539,.968,0);let legs=[];
 egg(body,0,.609,0,.416,.244,.161,wool);egg(body,-.079,.772,0,.236,.238,.146,wool);
 patch(body,28,18,(a,b)=>{let r=.14-.063*b;return [.247+.291*sin(b*1.45)+r*cos(a*tau)*(.63+b*.37),.57+.444*b-.108*sin(P*b),r*sin(a*tau)]},wool);
 egg(head,.043,.036,0,.132,.102,.089,wool);egg(head,.142,.006,0,.113,.059,.072,cream);egg(head,.158,-.025,0,.091,.032,.071,cream);
 for(let s of [-1,1]){egg(head,-.026,.127,s*.054,.029,.063,.026,wool).rotation.z=.49;egg(head,.074,.069,.082*s,.018,.018,.01,0x282125);bud(head,.081,.075,.092*s,.005,.006,.004,0xffffdd);bud(head,.21,.021,.049*s,.013,.009,.006,0x44241a);
  tube(head,[[.224,-.016,.045*s],[.17,-.014,.068*s],[.093,-.02,.075*s]],.004,0x67321a);
  tube(head,[[-.036,.085,.055*s],[.095,-.018,.091*s],[.164,.048,.052*s]],.01,0x96322a);
  for(let i of [-1,1]){let thigh=group(animal,.245*i,.583,.093*s),shin=group(thigh,0,-.282,0),foot=group(shin,0,-.261,0);legs.push({i,s,thigh,shin,foot});
   rod(thigh,[0,0,0],[0,-.282,0],.09,wool,.038);egg(thigh,0,-.262,0,.051,.062,.049,wool);rod(shin,[0,0,0],[0,-.261,0],.037,cream,.024);egg(foot,.012,-.018,0,.066,.036,.042,0x5c3921)}
 }
 let tail=group(body,-.357,.661,0);tube(tail,[[0,0,0],[-.093,-.139,0],[-.105,-.353,0]],.013,ochre);egg(tail,-.108,-.327,0,.036,.084,.034,dark);
 let rug=texture((a,n)=>{a.fillStyle='#a23230';a.fillRect(0,0,n,n);for(let j=0;j<16;j++){a.fillStyle=['#e3ad50','#963725','#127672','#561e2a'][j%4];a.fillRect(0,32*j,n,j%2?13:24)}});
 patch(body,31,35,(a,b)=>[(a-.5)*.427-.063,.553+.47*pow(sin(P*b),1.14)-.081*pow(a-.5,2),-.202*cos(P*b)],rug);
 for(let s of [-1,1]){rounded(body,-.076,.609,.196*s,.254,.184,.09,.027,light);for(let j of [-1,1])box(body,-.072+.076*j,.609,.245*s,.031,.182,.014,dark);box(body,-.076,.65,.253*s,.25,.022,.012,0xb23328)}
 return u=>{let f=ease((u-.354)/.646),x=-.861+1.47*u,z=.121+.082*sin(P*u),t=5*P*u;
  animal.position.set(x,dune(x,z)+.012+.021*abs(sin(t)),z);animal.rotation.y=-.118;body.rotation.z=.021*sin(t);tail.rotation.x=.42*sin(t);head.rotation.z=-.064+.085*sin(t+.3);
  for(let {i,s,thigh,shin,foot} of legs){let a=t+(s===1?P:0)+.29*i,b=.23*sin(a),c=.387*max(0,cos(a));thigh.rotation.z=b+c*.46;shin.rotation.z=-c;foot.rotation.z=-b+c*.54}
  stars.forEach((o,i)=>o.scale.setScalar(max(.003,(.91+.246*sin(9*u+i))*(1-f))));dawn.position.set(1.117,-.643+1.169*ease((u-.461)/.539),-.831);
  glint.intensity=1.47*f;skyM.color.setRGB(.42+.58*f,.54+.46*f,.79+.21*f);top.color.setRGB(.52+.48*f,.59+.41*f,.87+.13*f)}
};


scenes[17]=function(){
 const mail=mark(group(set,-.31,-.89,.05),'Phong bì','Các nếp gấp ôm lấy lá thư. Lật nắp lên để đọc lời nhắn mới.'),paper=grain('#f1d6a0',1),ivory=grain('#fff4d6',1),red=mat(0xb93727,.36),blue=0x235371;
 const back=group(mail),flap=mark(group(mail,0,1.01,.093),'Dấu sáp','Con dấu hình hoa giữ nắp thư. Đây là chi tiết trang trí của mô hình.'),note=mark(group(mail,0,.047,.023),'Lời nhắn','Ba cụm từ trên giấy tóm lược lời khuyên trong bài, không phải lời trích.'),ink=mark(group(set,1.18,-1.07,.34),'Bút và mực','Em có thể dùng bút ghi vào sổ tay một từ mới và câu ví dụ.');
 const w=1.12;
 function tri(g,a,b,c,z,m){let h=new T.Shape();h.moveTo(...a);h.lineTo(...b);h.lineTo(...c);h.closePath();return mesh(g,new T.ExtrudeGeometry(h,{depth:.012,bevelEnabled:false}),m,0,0,z)}
 rounded(back,0,.51,-.053,2.25,1.02,.048,.04,paper);
 for(let k of [-1,1]){
  tri(back,[w*k,.01],[w*k,1.018],[-.07*k,.434],.066,paper);
  rod(back,[w*k,1.018,.08],[-.07*k,.434,.08],.008,0xc89a64);
  let p=group(back,k*.79,-.103,0);
  rounded(p,0,0,0,.32,.145,.64,.042,dark);box(p,0,-.056,0,.337,.038,.663,brass);
  rod(p,[0,-.06,-.22],[0,.54,-.084],.054,wood)
 }
 tri(back,[-w,.017],[0,.672],[w,.017],.083,ivory);
 box(back,0,.072,.086,2.25,.135,.02,ivory);
 for(let i=0;i<31;i++)box(back,-1.069+.0714*i,.05,.1,.036,.066,.007,i%2?blue:red).rotation.z=-.39;
 batch(back);
 tri(flap,[-w,0],[w,0],[0,-.68],.012,grain('#eac791',1));
 for(let k of [-1,1])rod(flap,[k*w,0,.025],[0,-.682,.025],.012,0xb9854f);
 let seal=group(flap,0,-.55,.027);
 cylinder(seal,0,0,.018,.145,.035,red,.139,36).rotation.x=P/2;
 ring(seal,0,0,.038,.116,.009,0xe0663f);
 for(let i=0;i<7;i++){let a=i*tau/7;egg(seal,.052*cos(a),.052*sin(a),.042,.045,.019,.009,brass).rotation.z=a}
 egg(seal,0,0,.045,.026,.026,.011,brass);
 rounded(note,0,.438,0,1.95,.865,.018,.026,ivory);
 const writing=texture((c,n)=>{
  c.fillStyle='#fff4d6';c.fillRect(0,0,n,n);
  c.strokeStyle='#ac8d56';c.lineWidth=3;c.strokeRect(9,12,n-18,n-24);
  c.save();c.scale(1,2.23);c.textAlign='center';c.fillStyle='#9c3527';c.font='bold italic 38px Georgia';c.fillText('Ngày tựu trường',256,53);
  for(let [i,t] of ['Chăm học','Nghe thầy','Yêu bạn'].entries()){c.fillStyle='#194660';c.font='italic bold 35px Georgia';c.fillText(t,256,101+40*i)}c.restore()
 });
 mesh(note,new T.PlaneGeometry(1.91,.834),writing,0,.438,.024);
 const glass=mat(0x14364a,.18,.28);rounded(ink,0,.177,0,.459,.327,.43,.106,glass);
 for(let y of [.05,.297,.381]){cylinder(ink,0,y,0,y===.381?.165:.214,.042,brass);cylinder(ink,0,y+.024,0,.151,.04,glass)}
 ring(ink,0,.432,0,.148,.015,brass).rotation.x=P/2;
 let pen=group(ink,0,.38,0);pen.rotation.z=-.256;
 cylinder(pen,0,.594,0,.049,1.096,mat(0x193d43,.19),.069);
 for(let y of [.15,.21,.87,.91,1.14])cylinder(pen,0,y,0,.069,.022,brass);
 egg(pen,0,1.16,0,.064,.069,.064,brass);rod(pen,[0,1.11,.067],[0,.91,.08],.012,brass);
 return u=>{flap.rotation.x=-P*ease(3*u)*1.294;note.position.y=.047+.683*ease(u*3-1)+.304*ease(u*3-2);note.rotation.z=-.048*ease(3*u-2);note.position.x=.08*ease(3*u-2)}
};
scenes[18]=function(){
 const lamp=mark(group(set,-1.12,-1.071,-.4),'Đèn đọc sách','Ánh sáng hướng xuống cuốn sổ, gợi một buổi tự học.'),shelf=mark(group(set,1.09,-1.068,-.38),'Chồng sách','Nhiều cuốn sách gợi việc mở rộng hiểu biết bằng cách tự đọc.'),pad=mark(group(set,-.1,-.967,.31),'Sổ từ ngữ','Ba từ đều bắt đầu bằng tiếng “chính” nhưng có nghĩa khác nhau.'),lens=mark(group(set),'Kính lúp','Vành kính lần lượt dừng ở từng từ để em thử giải nghĩa.');
 const jade=mat(0x146254,.24,.22),tan=grain('#f3dca6',1),leather=grain('#83482b',1),trim=mat(0xe4b559,.31,.61);
 for(let [y,r,h] of [[.036,.339,.068],[.088,.277,.055],[.135,.154,.058],[.209,.09,.107]])cylinder(lamp,0,y,0,r,h,y===.088?jade:brass,r*.93);
 tube(lamp,[[0,.176,0],[0,1.25,0],[.079,1.47,.026],[.252,1.59,.055],[.495,1.59,.103]],.045,brass);
 for(let y of [.314,.999,1.055])cylinder(lamp,0,y,0,.062,.041,jade);
 let cap=group(lamp,.52,1.59,.105);
 const geo=new T.LatheGeometry([[.056,.04],[.097,.029],[.12,-.078],[.225,-.128],[.316,-.22],[.37,-.347],[.37,-.372],[.348,-.372],[.315,-.274],[.2,-.154],[.075,-.101]].map(a=>new T.Vector2(...a)),48);
 mesh(cap,geo,jade);ring(cap,0,-.369,0,.361,.013,trim).rotation.x=P/2;
 cylinder(cap,0,.04,0,.087,.08,brass);let bulb=mat(0xffe7a4,.21).clone();egg(cap,0,-.28,0,.108,.153,.108,bulb);
 let cord=group(cap,-.14,-.18,.21);rod(cord,[0,0,0],[0,-.48,0],.007,trim);egg(cord,0,-.503,0,.035,.061,.035,trim);
 for(let i=0;i<4;i++){
  let b=group(shelf,.045*sin(i*2),.116+i*.233,0),m=[jade,leather,0x284b6a,0xb05a39][i];b.rotation.y=.13*sin(i*5+1);
  for(let s of [-1,1])rounded(b,0,s*.099,0,1.02,.71,.027,.04,m).rotation.x=-P/2;
  box(b,.012,0,-.024,.954,.173,.635,tan);rod(b,[-.5,0,.316],[.5,0,.316],.107,m,.107,28);
  for(let x of [-.424,-.37,.37,.424])rod(b,[x,0,.316],[x+.021,0,.316],.11,trim,.11,28);
 }
 rounded(pad,0,-.078,0,1.98,1.14,.039,.053,leather).rotation.x=-P/2;
 box(pad,0,-.029,0,1.911,.065,1.067,tan);
 const lines=texture((c,n)=>{c.fillStyle='#fff6dc';c.fillRect(0,0,n,n);c.strokeStyle='#8ab8bf';c.lineWidth=1.5;
 for(let i=1;i<15;i++){c.beginPath();c.moveTo(0,i*36);c.lineTo(n,i*36);c.stroke()}c.save();c.scale(1,1.8);c.font='bold 38px Georgia';c.fillStyle='#173b50';['chính khách','chính phủ','chính khoá'].forEach((t,i)=>c.fillText(t,109,71+i*80));c.restore()});
 mesh(pad,new T.PlaneGeometry(1.894,1.05),lines,0,.009,0).rotation.x=-P/2;
 for(let i=0;i<12;i++)ring(pad,-.896,.007,-.465+.083*i,.069,.011,brass);
 const pane=new T.MeshStandardMaterial({color:0x9be5ea,roughness:.12,transparent:true,opacity:.13,depthWrite:false});
 cylinder(lens,0,0,0,.26,.017,pane);for(let y of [0,.027])ring(lens,0,y,0,.267,.019,trim).rotation.x=P/2;
 rod(lens,[.264,0,0],[.392,0,0],.041,brass);rod(lens,[.37,0,0],[.891,0,0],.056,dark,.074,22);egg(lens,.887,0,0,.065,.075,.075,brass);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);cap.rotation.z=.13+.343*a;cap.rotation.x=-.37*a;cord.rotation.z=-cap.rotation.z;bulb.emissive.setRGB(.92*a,.57*a,.19*a);lens.position.set(-.79+.54*a,-.79+.05*sin(3*P*u),.12-.099*a+.294*b+.295*c);lens.rotation.y=-.17-.14*a+.25*c}
};
scenes[19]=function(){
 const boxG=mark(group(set,0,-.905,0),'Va li','Va li là hình ảnh liên tưởng đến những chuyến đi và trải nghiệm mới.'),lid=group(boxG,0,.15,-.74),land=mark(group(boxG,0,.118,0),'Dòng suối','Con suối uốn cong gợi một cảnh có thể quan sát khi đi xa.'),tower=mark(group(land,-.66,0,-.097),'Cối xay gió','Cánh quạt quay gợi ý cho em tưởng tượng ra một câu chuyện.'),mill=group(tower,0,.812,.283),hedge=mark(group(land,1.02,0,-.2),'Rặng cây','Hãy tìm một chi tiết ở rặng cây để đưa vào câu chuyện em tự nghĩ.');
 const trunk=grain('#96502d',1),strap=grain('#573521',1),turf=grain('#7c993e',1),linen=grain('#f3ddae',1),roof=grain('#a43e26',1);
 for(let [g,y,h] of [[boxG,0,.29],[lid,.067,.12]]){
  let a=group(g,0,y,g===lid?.74:0);
  rounded(a,0,0,0,3.13,1.48,h,.14,trunk).rotation.x=-P/2;
  for(let k of [-1,1]){
   box(a,k*.946,0,0,.15,h+.025,1.491,strap);
   for(let s of [-1,1]){egg(a,k*1.438,0,s*.635,.141,h*.53,.12,brass);box(a,k*.946,0,s*.745,.167,h*.77,.035,brass)}
  }
 }
 for(let k of [-1,1]){rounded(boxG,.496*k,0,.752,.157,.177,.03,.033,brass);egg(boxG,.496*k,0,.778,.038,.031,.018,strap)}
 tube(boxG,[[-.327,0,.767],[-.298,-.006,.947],[.004,-.006,.977],[.298,-.006,.947],[.327,0,.767]],.044,dark);
 let sky=texture((c,n)=>{let gd=c.createLinearGradient(0,0,0,n);gd.addColorStop(0,'#4a94b9');gd.addColorStop(1,'#ffecbb');c.fillStyle=gd;c.fillRect(0,0,n,n);c.fillStyle='#ffeea6';c.beginPath();c.ellipse(383,133,43,91,0,0,tau);c.fill();
 for(let i=0;i<3;i++){c.fillStyle=['#5b9096','#407e79','#285d58'][i];c.beginPath();c.moveTo(0,n);for(let x=0;x<=n;x+=2)c.lineTo(x,328+56*i-49*cos(x*.029+i)-36*sin(x*.048+i));c.lineTo(n,n);c.fill()}});
 mesh(lid,new T.PlaneGeometry(2.88,1.299),sky,0,-.009,.742).rotation.x=P/2;
 rounded(land,0,.055,0,2.88,1.304,.069,.123,turf).rotation.x=-P/2;
 V157.patch(land,32,6,(a,b)=>[.286+.201*sin(a*5.42)+(b-.45)*(.191+.21*a),.101+.005*sin(a*26+b*7),1.293*(a-.5)],mat(0x3897a1,.36));
 for(let i=0;i<12;i++){let q=i/11;box(land,-.242+q*.714,.143+.076*sin(q*P),.359,.06,.042,.304,light).rotation.z=.31*cos(q*P)}
 for(let k of [-1,1])tube(land,[[-.245,.242,.359+k*.147],[.085,.33,.359+k*.147],[.463,.242,.359+k*.147]],.012,dark);
 for(let j=0;j<4;j++)for(let k of [-1,1])rod(land,[-.24+j*.234,.15,.359+k*.147],[-.24+j*.234,.24+.082*sin(j*P/3),.359+k*.147],.015,dark);
 cylinder(tower,0,.505,0,.321,.82,linen,.215,28);cylinder(tower,0,1.048,0,.31,.341,roof,.015,32);
 for(let y of [.147,.889])cylinder(tower,0,y,0,y>.3?.243:.336,.041,wood);
 rounded(tower,0,.27,.304,.134,.284,.023,.059,dark);egg(tower,.04,.263,.323,.016,.017,.013,brass);
 rod(tower,[0,.812,.146],[0,.812,.323],.061,dark);
 for(let i=0;i<4;i++){let f=group(mill);f.rotation.z=i*P/2;box(f,0,.297,0,.031,.603,.034,dark);
  V157.patch(f,7,9,(a,b)=>[a*(.066+b*.092),.105+.468*b,.025*sin(P*a)],linen);
  for(let j=0;j<6;j++)box(f,.033+j*.009,.105+j*.094,.014,.072+.018*j,.012,.012,wood)
 }
 egg(mill,0,0,.052,.082,.082,.045,brass);
 for(let i=0;i<5;i++){let x=.257*cos(i*2.4),z=.33*sin(i*2.4),h=.414+.436*rand();branch(hedge,[x,.074,z],[x,h,z],.054);
 for(let j=0;j<3;j++)cylinder(hedge,x,h*.59+j*.143,z,.193-j*.032,.363,foliage[(i+j)%5],.006,12)}
 for(let i=0;i<41;i++){let x=rand()*2.54-1.27,z=rand()*1.01-.5;if(abs(x-.3)<.42||abs(x+.66)<.35)continue;V157.flora(land,x,.094,z,.145,4);if(i%2===1)V157.flower(land,x,.187,z,.043,0xffd457)}
 batch(land);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);lid.rotation.x=-1.59*a;land.scale.y=.028+.972*a;tower.scale.y=.26+.74*b;tower.position.y=.073*(1-b);hedge.scale.y=.62+.38*b;mill.rotation.z=.189+.49*b+3.49*c}
};
scenes[20]=function(){
 const platter=mark(group(set,-1.02,-1.071,.083),'Bàn xoay','Vật mẫu đổi hướng khi bàn xoay chuyển động. Hãy so sánh phần nhọn và phần tròn.'),pivot=group(platter,0,.194,0),model=mark(group(pivot,0,.431,0),'Quả trứng','Một đầu thon hơn đầu kia. Chi tiết này giúp em nhận ra sự khác biệt giữa các góc nhìn.'),stand=mark(group(set,.564,-1.072,-.144),'Giá vẽ','Hai chân gỗ và thanh đỡ giữ mặt giấy nghiêng về phía người quan sát.'),page=group(stand,0,.999,.107),lead=mark(group(page),'Bút chì','Đầu chì lần theo đường bao rồi thêm các nét đậm nhạt.'),ivory=grain('#fff3d8',1),umber=grain('#ca8750',1);
 for(let [y,r,h,m] of [[.037,.668,.068,dark],[.095,.596,.064,brass],[.156,.638,.06,wood]])cylinder(platter,0,y,0,r,h,m);
 for(let i=0;i<36;i++){let a=i*P/18;box(pivot,.585*sin(a),0,.585*cos(a),.014,.009,i%3?.039:.082,brass).rotation.y=a}
 for(let k of [-1,1])rod(pivot,[0,.026,k*.242],[0,.12,k*.224],.056,brass);
 ring(pivot,0,.108,0,.24,.029,brass).rotation.x=P/2;
 V157.patch(model,54,40,(a,b)=>{let co=cos(b*P),r=.365*sin(b*P)*(1-.16*co);return [.507*co,r*cos(a*tau),r*sin(a*tau)]},umber);
 model.rotation.z=.205;lead.scale.setScalar(.76);
 for(let k of [-1,1]){rod(stand,[k*.738,.016,.165],[k*.42,1.867,-.114],.061,wood,.055);rod(stand,[k*.521,.069,-.573],[k*.42,1.671,-.109],.052,dark)}
 rounded(stand,0,.365,.233,1.775,.101,.157,.026,wood);page.rotation.x=-.145;
 rounded(page,0,.024,-.042,1.647,1.291,.077,.045,dark);
 rounded(page,0,.028,.009,1.557,1.214,.015,.019,ivory);rounded(page,0,.614,.03,.349,.094,.055,.016,brass);egg(page,0,.616,.068,.042,.039,.022,steel);
 let point=t=>{let a=t*tau,x=.569*cos(a),y=.396*sin(a)*(1-.18*cos(a));return [x*cos(.19)-y*sin(.19),.036+x*sin(.19)+y*cos(.19),.031]};
 let paths=[],graphite=0x46433f;
 function track(pts,r,n){let o=tube(page,pts,r,graphite,n);paths.push({o,pts,n:o.geometry.index.count,curve:new T.CatmullRomCurve3(pts.map(a=>v(...a)))})}
 track(Array.from({length:65},(_,i)=>point(i/64)),.008,108);
 for(let i=0;i<21;i++){let t=.521+i*.0214,[x,y]=point(t),h=.019+.115*sin((i+1)*P/22);track([[x,y,.032],[x-h*.197,y+.495*h,.032],[x-.51*h,y+h,.032]],.0045,7)}
 rod(lead,[0,0,0],[.048,.038,.031],.004,graphite,.015,8);rod(lead,[.048,.038,.031],[.148,.117,.096],.015,light,.042,8);
 rod(lead,[.148,.117,.096],[.769,.607,.501],.043,0xd7961c,.043,6);
 rod(lead,[.769,.607,.501],[.822,.649,.536],.044,steel,.044,10);rod(lead,[.822,.649,.536],[.879,.693,.573],.04,0xc66c5d,.04);
 return u=>{let a=ease(u*3),b=ease(3*u-1),c=ease(3*u-2);pivot.rotation.y=1.23*(1-a);
  for(let [j,p]of paths.entries()){let f=j===0?b:clamp(c*21-j+1);p.o.geometry.setDrawRange(0,Math.floor(f*p.n/3)*3)}
  let ix=c===0?0:min(21,1+Math.floor(c*21));lead.position.copy(paths[ix].curve.getPointAt(ix?clamp(21*c-ix+1):b));lead.position.z+=.09*(1-a);lead.rotation.z=.115*sin(u*tau)
 }
};
scenes[21]=function(){
 const book=mark(group(set,0,-1.063,0),'Sách nổi','Mô hình tưởng tượng cảnh biển dựng lên từ hai trang giấy.'),waves=mark(group(book,0,.214,0),'Sóng giấy','Các lớp sóng cong lần lượt nhô lên khỏi trang sách.'),ship=mark(group(book,-.671,.25,.038),'Thuyền buồm','Chiếc thuyền gợi ước mơ được đi xa và khám phá những điều mới.'),sky=mark(group(book,0,.23,-.542),'Cầu vồng','Bảy dải màu gợi vẻ kì diệu mà trí tưởng tượng đem đến cho người đọc.');
 const cover=grain('#1c595e',1),paper=grain('#ffefcd',1),cloth=grain('#fcdb91',1),arcs=[];
 for(let k of [-1,1]){
  let p=group(book,k*.767,0,0);
  rounded(p,0,.042,0,1.53,1.812,.059,.073,cover).rotation.x=-P/2;
  for(let i=0;i<5;i++)rounded(p,0,.09+.024*i,0,1.447,1.71-i*.007,.016,.039,i%2?0xe2c78f:paper).rotation.x=-P/2;
  V157.patch(p,26,10,(a,b)=>[k*(a*1.481-.763),.201+.068*sin(P*a),1.653*(b-.5)],paper);
  for(let i=0;i<4;i++)tube(p,Array.from({length:15},(_,j)=>{let a=.104+j*.053;return [k*(a*1.481-.763),.204+.068*sin(P*a),.579+.054*i]}),.005,0xc39964);
 }
 rod(book,[0,.1,-.883],[0,.1,.882],.096,cover);box(book,.036,.188,.761,.127,.012,.554,0xb3382c);
 for(let i=0;i<4;i++){
  let w=group(waves,0,0,.464-.199*i);
  V157.patch(w,74,5,(a,b)=>{let x=(a-.5)*(2.77-i*.07);return [x,b*(.173+.046*i+.054*sin(16*x+i*2)),.027*sin(x*5+b*3)]},[0x74c1bd,0x288490,0x305b86,0x3a9898][i]);
  let pts=Array.from({length:49},(_,j)=>{let x=(j/48-.5)*(2.77-i*.07);return [x,.173+.046*i+.054*sin(16*x+i*2),.027*sin(x*5+3)]});
  tube(w,pts,.012,0xe4fcf1,78)
 }
 V157.hull(ship,1.39,.238,.373,grain('#aa472a',1));
 const mast=group(ship,0,.244,0);rod(mast,[0,0,0],[0,.911,0],.021,dark,.012);
 for(let s of [-1,1])V157.patch(mast,12,18,(a,b)=>[s*(.018+(.461+.046*s)*(1-b)*a),.057+b*(.751-.049*s)+.054*a*(1-b),.051+.148*sin(a*P)*(1-b)],s<0?cloth:paper);
 V157.patch(mast,15,4,(a,b)=>[-a*.337,.916-(1-a)*b*.164-.057*a,.046*sin(7*a)],0xc03a2e);
 for(let i=0;i<7;i++){
  let r=1.321-i*.064,m=[0xd94838,0xec8629,0xf0bf37,0x7ba448,0x3b9dbe,0x415ba0,0x804f94][i];
  let arc=tube(sky,Array.from({length:49},(_,j)=>[-r*cos(j*P/48),r*sin(j*P/48),0]),.035,m,84);arcs.push(arc)
 }
 for(let k of [-1,1])for(let j=0;j<4;j++)egg(sky,k*(.984+j*.132),.097+(j%2)*.08,.017,.187,.155,.095,0xfff9e7);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);
  waves.scale.y=.021+.979*a;ship.position.set(-.66+.33*b+.639*c,.236+.223*a+.045*sin(3*P*u),.041);ship.scale.y=.041+.959*a;ship.rotation.z=.053*sin(tau*u);mast.scale.y=.016+.984*b;
  for(let q of arcs)q.geometry.setDrawRange(0,Math.floor(84*c)*42);sky.scale.y=.017+.983*a
 }
};
scenes[22]=function(){
 const chest=mark(group(set,0,-1.066,0),'Rương gỗ','Rương là đồ đựng có nắp. Rương truyện gợi một kỉ niệm đọc sách thời thơ ấu.'),lid=mark(group(chest,0,.805,-.576),'Nắp rương','Hai bản lề giữ nắp cong khi nắp được nhấc lên.'),stock=mark(group(chest,0,.126,.018),'Kho truyện','Các cuốn sách gợi những câu chuyện người thân kể và niềm thích thú khi tự đọc.'),volume=mark(group(stock,0,.474,0),'Cuốn truyện','Cuốn sách mở ra như một lời mời em bước vào thế giới tưởng tượng.');
 const w=1.277,r=.571,band=mat(0x584226,.32,.52),oak=grain('#94502b'),inside=grain('#4f3024',1),paper=grain('#ffedca',1);
 rounded(chest,0,.062,0,2.671,1.218,.092,.056,dark).rotation.x=-P/2;
 for(let s of [-1,1]){
  for(let j=0;j<4;j++){box(chest,0,.181+j*.171,s*.562,2.573,.163,.085,oak);box(chest,s*1.253,.181+j*.171,0,.085,.163,1.071,oak)}
  for(let x of [-.893,.893]){box(chest,x,.422,s*.619,.139,.771,.029,band);for(let i=0;i<5;i++)bud(chest,x,.147+.149*i,s*.641,.027,.027,.014,brass)}
  for(let y of [.107,.772])box(chest,0,y,s*.615,2.623,.067,.043,dark);
  ring(chest,s*1.319,.446,0,.138,.025,brass).rotation.y=P/2;
  rod(chest,[s*.76,.797,-.613],[s*1.013,.797,-.613],.049,brass);
  let side=new T.Shape();side.absarc(0,0,r,0,P,false);side.closePath();let end=mesh(lid,new T.ExtrudeGeometry(side,{depth:.025,bevelEnabled:false}),dark,s*w,0,r);end.rotation.y=P/2
 }
 for(let j=0;j<12;j++){let a=(j+.5)*P/12;box(lid,0,r*sin(a),r*(1-cos(a)),2.554,.047,.147,oak).rotation.x=a-P/2}
 for(let x of [-.89,.89]){
  V157.patch(lid,5,42,(a,b)=>[x+(a-.5)*.142,.604*sin(P*b),r-.604*cos(P*b)],band);
  for(let j=0;j<8;j++){let q=(j+.5)*P/8;bud(lid,x,.609*sin(q),r-.609*cos(q),.025,.024,.024,brass)}
 }
 rounded(lid,0,-.106,1.204,.277,.337,.048,.043,brass);egg(lid,0,-.123,1.235,.047,.058,.015,band);
 rounded(chest,0,.594,.635,.387,.265,.033,.031,band);batch(chest);batch(lid);
 for(let k of [-1,1])for(let i=0;i<3;i++){let b=group(stock,k*.532,.073+i*.149,0);b.rotation.y=.064*sin(i*7+k);let m=[0x246761,0xad4535,0x243c5b,0xbe812f][i+(k>0?1:0)];
  for(let s of [-1,1])rounded(b,0,.061*s,0,.976,.805,.018,.024,m).rotation.x=-P/2;
  box(b,0,0,-.009,.924,.108,.744,paper);rod(b,[-.472,0,.373],[.472,0,.373],.073,m,.073,18);
  for(let x of [-.332,-.269,.269,.332])box(b,x,0,.444,.017,.088,.011,brass)
 }
 let front=group(volume,-.509,.109,0);
 for(let k of [0,1]){let b=k?front:volume;let x=k?.509:0;
  rounded(b,x,k?.049:0,0,1.03,.843,.029,.027,0x205c66).rotation.x=-P/2;
  box(b,x,k?.009:.055,0,.989,k?.062:.08,.798,paper);
  if(!k){for(let i=0;i<6;i++)box(b,0,.1,-.282+i*.093,.735-(i===5?.305:0),.004,.014,0x906844)}
  else{for(let i=0;i<8;i++){let q=i*P/4;let pet=egg(b,.509+.144*sin(q),-.028,.144*cos(q),.061,.011,.127,i%2?0xb7472c:0xd5a02e);pet.rotation.y=q}egg(b,.509,-.028,0,.091,.016,.091,0x8d4123)}
 }
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);lid.rotation.x=-1.765*a;stock.position.y=.125+.218*b;volume.position.set(.396*c,.47+.413*b,.036+.287*c);volume.rotation.x=.49*c;front.rotation.z=2.49*c}
};
scenes[23]=function(){
 const bed=mark(group(set,-.025,-1.063,0),'Bàn máy in','Máy in thu nhỏ minh hoạ cho việc in sách. Đây là mô hình tưởng tượng.'),wheel=mark(group(bed,-.864,1.105,.653),'Bánh đà','Tay quay làm bánh đà xoay, đưa bàn ép xuống rồi nâng lên.'),press=mark(group(bed,-.737,0,0),'Bàn ép','Khi bàn ép nhấc lên, bìa mới in theo khay trượt ra ngoài.'),tray=mark(group(bed,-.74,.335,0),'Bìa sách mẫu','Tên sách và tên tác giả trên bìa đều được đặt riêng cho ví dụ này.');
 const teal=mat(0x175454,.36,.42),body=grain('#17625f',1),cream=grain('#ffeeca',1),metal=mat(0x303b3c,.32,.62);
 rounded(bed,0,.104,0,3.272,1.297,.177,.106,wood).rotation.x=-P/2;
 for(let k of [-1,1]){
  box(bed,.002,.246,.435*k,3.169,.089,.085,metal);box(bed,.002,.295,.435*k,3.141,.025,.044,brass);
  let x=-.749+.706*k;
  rounded(bed,x,.957,-.524,.158,1.546,.213,.068,teal);
  for(let y of [.305,1.535])rounded(bed,x,y,-.523,.249,.124,.274,.028,brass);
  rod(bed,[x,.29,-.426],[x,.89,-.383],.055,steel);
  for(let z of [-.449,.439]){box(bed,1.398*k,.049,z,.326,.082,.228,dark)}
 }
 rounded(bed,-.747,1.667,-.217,1.637,.236,.754,.078,teal);
 cylinder(bed,-.747,1.818,-.127,.134,.128,brass);
 rod(bed,[-.864,1.105,-.526],[-.864,1.105,.729],.078,metal);
 ring(wheel,0,0,0,.528,.061,teal);ring(wheel,0,0,.049,.528,.018,brass);
 for(let i=0;i<8;i++){let q=i*P/4;rod(wheel,[0,0,0],[.513*sin(q),.513*cos(q),0],.037,teal,.024)}
 cylinder(wheel,0,0,.026,.124,.141,brass).rotation.x=P/2;cylinder(wheel,0,0,.108,.082,.032,metal,.082,6).rotation.x=P/2;
 rod(wheel,[.401,-.327,.021],[.401,-.327,.227],.043,brass);egg(wheel,.401,-.327,.234,.07,.07,.133,dark);
 rounded(press,0,.039,0,1.287,1.078,.075,.053,body).rotation.x=-P/2;
 rounded(press,0,-.027,0,1.166,.976,.042,.045,metal).rotation.x=-P/2;
 for(let x of [-.361,.361]){cylinder(press,x,.458,-.117,.067,.813,steel);cylinder(press,x,.135,-.117,.108,.113,brass)}
 rounded(tray,0,0,0,1.398,1.137,.055,.054,teal).rotation.x=-P/2;
 box(tray,0,.062,0,1.135,.058,.966,cream);box(tray,0,.092,0,1.13,.009,.96,0xffefca);
 const stamp=texture((c,n)=>{
  c.fillStyle='#145366';c.fillRect(0,0,n,n);c.strokeStyle='#efd592';c.lineWidth=4;c.strokeRect(15,15,n-30,n-30);
  c.fillStyle='#ffedbb';c.textAlign='center';c.font='bold 50px Georgia';c.fillText('Hạt mưa đi xa',256,97,448);c.font='italic 34px Georgia';c.fillText('Lam',256,150);
  c.fillStyle='#7bd2cb';c.beginPath();c.moveTo(256,183);c.bezierCurveTo(221,245,124,354,256,361);c.bezierCurveTo(383,356,289,251,256,183);c.fill();
  for(let j=0;j<3;j++){c.beginPath();c.ellipse(256,383,71+j*47,13+j*12,0,0,tau);c.stroke()}
  c.fillStyle='#fff2c4';c.font='bold 28px Arial';c.fillText('TÁI BẢN',256,480)
 });
 let print=mesh(tray,new T.PlaneGeometry(1.131,.962),stamp,0,.101,0);print.rotation.x=-P/2;
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);wheel.rotation.z=-P*(a+b);press.position.y=1.006-.517*(a-b);print.visible=u>=1/3;tray.position.x=-.74+1.565*c;tray.rotation.z=.025*sin(P*c)}
};
scenes[24]=function(){
 const base=mark(group(set,0,-1.068,-.081),'Đế mô hình','Đồ vật tưởng tượng cho một buổi gia đình cùng chia sẻ điều mới học.'),sun=mark(group(base,0,1.068,0),'Mặt Trời','Quả cầu vàng ở giữa giúp em theo dõi đường đi của quả cầu xanh.'),arm=group(base,0,.395,0),earth=mark(group(arm,1.001,.498,0),'Trái Đất','Quả cầu xanh chuyển động quanh tâm của mô hình.'),lunar=group(arm,1.001,.319,0),moon=mark(group(lunar,.397,.199,0),'Mặt Trăng','Quả cầu nhỏ chuyển động quanh quả cầu xanh. Kích thước và chuyển động đều chỉ để minh hoạ.'),cups=mark(group(base,0,0,0),'Tách trà','Ba tách trà gợi cảnh người thân ngồi bên nhau trò chuyện sau bữa tối.');
 const enamel=mat(0xe9e2c9,.23),trim=mat(0xb4772f,.24,.68),blue=mat(0x176283,.21,.2),navy=mat(0x1f4143,.28,.3);
 for(let [r,h,y,c] of [[.807,.095,.055,dark],[.737,.047,.121,brass],[.711,.085,.18,wood],[.679,.023,.23,navy],[.212,.122,.291,brass],[.142,.368,.46,navy],[.074,.56,.684,brass]])cylinder(base,0,y,0,r,h,c);
 for(let j=0;j<48;j++){let a=tau*j/48;box(base,.601*sin(a),.248,.601*cos(a),.013,.008,j%4?.046:.124,brass).rotation.y=a}batch(base);
 for(let r of [.422,.672])ring(base,0,.253,0,r,.009,trim).rotation.x=P/2;
 let fire=texture((c,n)=>{c.fillStyle='#ef9525';c.fillRect(0,0,n,n);for(let i=0;i<8000;i++){c.fillStyle=i%3?'#ffdb5c88':'#ef682c7d';c.fillRect(rand()*n,rand()*n,rand()*21,rand()*8)}});
 fire.emissive.setRGB(.265,.066,.007);egg(sun,0,0,0,.391,.391,.391,fire);
 for(let j=0;j<18;j++){let q=j*tau/18;let r=group(sun);r.rotation.z=q;rod(r,[0,.396,0],[0,.463+.045*(j%2),0],.032,brass,.006)}
 rod(arm,[0,0,0],[1.004,0,0],.046,brass);cylinder(arm,0,0,0,.184,.111,trim);cylinder(arm,1.001,.188,0,.046,.39,brass);
 for(let [x,y] of [[1,.006],[1,.299]])cylinder(arm,x,y,0,.093,.083,navy);
 egg(earth,0,0,0,.225,.225,.225,blue);for(let a of [-.59,0,.59])ring(earth,0,.225*sin(a),0,.225*cos(a),.007,0x80c8cd).rotation.x=P/2;
 for(let i=0;i<5;i++)ring(earth,0,0,0,.227,.004,trim).rotation.y=i*P/5;
 rod(earth,[0,-.263,0],[0,.284,0],.014,brass);earth.rotation.z=-.36;
 rod(lunar,[0,0,0],[.397,0,0],.021,brass);rod(lunar,[.397,0,0],[.397,.177,0],.014,brass);egg(moon,0,0,0,.097,.097,.097,grain('#ded4b7',1));
 for(let [x,z,a] of [[-1.179,.49,.24],[1.23,.447,2.86],[-1.133,-.544,1.42]]){
  const cup=group(cups,x,0,z);cup.rotation.y=a;
  cylinder(cup,0,.026,0,.276,.042,enamel,.306);ring(cup,0,.049,0,.263,.009,blue).rotation.x=P/2;
  mesh(cup,new T.LatheGeometry([[.08,.052],[.104,.058],[.116,.088],[.168,.141],[.193,.264],[.175,.263],[.129,.159],[.082,.114]].map(a=>new T.Vector2(...a)),32),enamel);
  ring(cup,0,.264,0,.188,.008,brass).rotation.x=P/2;cylinder(cup,0,.232,0,.169,.01,0x874521);
  tube(cup,[[.171,.223,0],[.264,.226,0],[.28,.163,0],[.22,.114,0],[.14,.121,0]],.019,enamel)
 }
 return u=>{let a=ease(u*3),b=ease(3*u-1),c=ease(3*u-2);arm.rotation.y=-.228-.96*a-1.42*b-.79*c;earth.rotation.y=5.65*u;sun.rotation.z=.287*u;lunar.rotation.y=1.57-2.13*a-3.42*b-2.24*c}
};


scenes[25]=function(){
 const water=V157.sea(set),g=group(set,-.73,.334,.12);g.rotation.z=-.98;
 const body=mark(group(g),'Bầu đàn','Thân đàn ba-la-lai-ca có dáng tam giác. Hãy đối chiếu hình dáng này với một nhạc cụ em biết.');
 const outline=new T.Shape();outline.moveTo(-.89,-.58);outline.lineTo(-.105,.63);outline.quadraticCurveTo(0,.68,.105,.63);outline.lineTo(.89,-.58);outline.quadraticCurveTo(.94,-.68,.8,-.68);outline.lineTo(-.8,-.68);outline.quadraticCurveTo(-.94,-.68,-.89,-.58);
 for(let [z,d,m] of [[-.25,.26,dark],[.012,.035,grain('#e3a54b')]])mesh(body,new T.ExtrudeGeometry(outline,{depth:d,bevelSize:.014,bevelThickness:.012,bevelSegments:3}),m,0,0,z);
 for(let k of [-1,1])rod(body,[.09*k,.59,.064],[.847*k,-.608,.064],.017,0x772e16);
 rod(body,[-.85,-.618,.064],[.85,-.618,.064],.019,0x652217);
 egg(body,0,-.015,.06,.12,.12,.008,0x251713);
 for(let r of [.127,.159,.173])ring(body,0,-.015,.068,r,.009,0x613318);
 for(let j=0;j<24;j++)bud(body,.144*cos(tau*j/24),-.015+.144*sin(tau*j/24),.07,.011,.011,.005,0xffedb6);
 for(let k of [-1,1])for(let j=0;j<5;j++){let x=k*(.35+.069*j),y=-.415-.024*j;egg(body,x,y,.067,.03,.065,.006,j%2?0x913723:0x4c5131).rotation.z=k*.8}
 batch(body);
 const neck=mark(group(g),'Cần đàn','Người chơi bấm dây ở những vị trí khác nhau trên cần đàn để thay đổi độ cao của âm.');
 rounded(neck,0,1.12,0,.194,1.58,.134,.04,0x442217);rounded(neck,0,1.03,.08,.185,1.43,.04,.018,0x251c19);
 for(let j=0;j<18;j++)box(neck,0,1.72-2.2*(1-pow(.944,j)),.108,.19,.01,.01,brass);
 rounded(neck,0,1.99,.012,.255,.48,.122,.08,wood);
 for(let j=-1;j<=1;j++){let y=1.99+j*.137;rod(neck,[-.14,y,.065],[.17,y,.065],.024,brass);egg(neck,.19,y,.065,.052,.042,.032,0xf7e7bf)}
 box(neck,0,-.42,.111,.39,.045,.097,0x442017);
 const strings=mark(group(g),'Ba dây','Chuyển động dây được phóng đại để quan sát. Hãy tìm từ ngữ gợi âm thanh trong bài thơ.');let wires=[];
 for(let j=-1;j<=1;j++){let x=.056*j;rod(strings,[x,-.64,.078],[x,-.418,.16],.005,brass);rod(strings,[x,1.71,.135],[.055,1.99+j*.137,.086],.005,brass);let a=group(strings,x,0,0);rod(a,[0,-.42,.16],[0,.645,.1465],.0057,0xffedc4);rod(a,[0,.645,.1465],[0,1.71,.133],.0057,0xffedc4);wires.push(a)}
 const moon=mark(group(set,0,0,-.77),'Vầng trăng','Ánh trăng và tiếng đàn gắn vẻ đẹp thiên nhiên với con người trên công trường.');
 egg(moon,0,0,0,.294,.294,.294,grain('#fff3cd',1));let glint=group(set);
 for(let j=0;j<14;j++)egg(glint,.1*sin(j*2),-.812,-.63+j*.107,.105+.08*rand(),.006,.022,0xffe8a1);
 return u=>{water(u);moon.position.x=-1.42+.55*u;moon.position.y=1.12+.28*sin(2*u);glint.position.x=moon.position.x;g.rotation.z=-.98+.11*ease(u);wires.forEach((w,i)=>w.children.forEach((o,b)=>{let q=(u*3-i);let a=.020*sin(q*47)*clamp(1-abs(q-.47));o.position.x=a*.5;o.quaternion.setFromUnitVectors(v(0,1,0),v(b?-a:a,1.065,-.0135).normalize());o.scale.y=sqrt(1+a*a/(1.065*1.065+.0135*.0135))}))}
};
scenes[26]=function(){
 const frame=mark(group(set,0,.06,-.8),'Khung cửa','Một cảnh gợi ý để kể chuyện trên chuyến tàu. Em hãy phân biệt cảnh nhìn thấy với điều do mình tưởng tượng.');
 let sky=texture((a,n)=>{let r=a.createLinearGradient(0,0,0,n);r.addColorStop(0,'#669bba');r.addColorStop(.58,'#fff2cb');r.addColorStop(1,'#91a953');a.fillStyle=r;a.fillRect(0,0,n,n)});
 rounded(frame,0,0,0,3.42,1.84,.18,.22,dark);rounded(frame,0,0,.101,3.24,1.68,.05,.16,brass);rounded(frame,0,0,.14,3.13,1.57,.03,.14,sky);
 const hills=mark(group(frame,0,0,.17),'Phong cảnh','Khi nhìn từ trong toa tàu, em thấy những vật bên đường như đang trôi về phía sau.');
 for(let i=0;i<10;i++){let x=(i%5-2)*.61;egg(hills,x,-.511,.025+Math.floor(i/5)*.08,.36,.33+rand()*.45,.07,i<5?0x658071:0x6f943f)}
 let trees=[];for(let j=0;j<6;j++){let t=group(hills);rod(t,[0,0,0],[0,.36,0],.019,dark);for(let i=0;i<3;i++)cylinder(t,0,.18+i*.107,0,.139-i*.023,.27,0x315e43,0);trees.push(t)}
 for(let i of [-1,1])rod(frame,[1.42*i,-.72,.36],[1.42*i,.72,.36],.035,brass);
 box(set,0,-.851,.07,3.46,.17,1.94,wood);
 const book=mark(group(set,-.34,-.695,.24),'Sổ tay','Cuốn sổ là gợi ý cho hoạt động viết. Một ý tưởng cần được phát triển và sửa nhiều lần.');book.rotation.y=-.13;
 for(let j of [-1,1]){
  let t=group(book);t.rotation.z=j*.052;box(t,.587*j,-.03,0,1.17,.078,1.22,0x1c584d);for(let i=0;i<5;i++)box(t,.562*j,.016+i*.016,0,1.115,.015,1.15,0xffefce);
  for(let i=0;i<9;i++)box(t,.536*j,.094,-.39+.101*i,.87,.002,.004,0xabbbce);batch(t)
 }
 const pen=mark(group(book),'Bút máy','Hãy biến một hình ảnh vụt đến thành câu mở đầu cho truyện của chính em.');
 rod(pen,[0,0,0],[.154,.174,-.125],.012,brass,.069);rod(pen,[.154,.174,-.125],[.746,.863,-.625],.068,0x182e3b,.055);for(let n of [.19,.65,.708])rod(pen,[n,n*1.15,-n*.845],[n+.026,(n+.026)*1.15,-(n+.026)*.845],.071,brass);
 let strokes=[];for(let i=0;i<3;i++)for(let j=0;j<5;j++){let x=-.97+j*.16,z=-.39+i*.101;strokes.push(tube(book,[[x,.098-.052*x,z],[x+.04,.096-.052*x,z-.032],[x+.08,.093-.052*x,z+.009],[x+.137,.091-.052*x,z]],.007,0x263e58))}
 cylinder(set,1.23,-.589,.21,.22,.33,0x122a3a,.19);cylinder(set,1.23,-.384,.21,.127,.087,brass);cylinder(set,1.23,-.338,.21,.088,.01,0x19242b);
 return u=>{trees.forEach((t,j)=>{let x=(j*.48+2.9-1.94*u)%2.9-1.45;t.position.set(x,-.72,.135);t.scale.setScalar(min(1,(1.45-abs(x))*8))});let k=min(14.999,15*u),x=-.97+(k%5)*.16;pen.position.set(x,.11-.052*x,-.39+Math.floor(k/5)*.101);strokes.forEach((s,j)=>s.visible=j<15*u)}
};
scenes[27]=function(){
 const block=mark(group(set,-.83,-.22,-.03),'Ván khắc','Mô hình dùng hoạ tiết hoa mới. Phần nổi của ván mang màu sang giấy.');block.rotation.x=-.58;
 const ink=mark(group(block),'Nét nổi','Nét trên ván và nét in trên giấy đối xứng nhau qua thao tác lật.');
 rounded(block,0,0,0,1.48,1.62,.165,.064,grain('#7e4727'));let black=0x30251e;
 function pattern(g,z,paint){
  tube(g,[[-.47,-.62,z],[-.095,-.29,z],[.06,.014,z],[.07,.18,z]],.024,black);
  for(let i=0;i<9;i++){let a=tau*i/9;let t=egg(g,.242*sin(a)+.07,.242*cos(a)+.196,z,.104,.211,.031,paint?0xb73923:black);t.rotation.z=-a;
   let k=egg(g,.242*sin(a)+.07,.242*cos(a)+.196,z+.016,.064,.158,.018,paint?0xe7632e:0x482d20);k.rotation.z=-a}
  egg(g,.07,.196,z+.032,.134,.134,.027,paint?0xf3af35:black);
  for(let j of [-1,1]){let x=j*.276-.097,y=-.334-j*.067;egg(g,x,y,z,.134,.243,.023,paint?0x457245:black).rotation.z=-j*1.12;rod(g,[x-.17*j,y-.085,z+.023],[x+.17*j,y+.085,z+.023],.009,paint?0xf5d796:0x9a6835)}
  for(let j of [-1,1])for(let d of [0,1]){box(g,.635*j*d,.703*j*(1-d),z, d?.021:1.29,d?1.417:.021,.024,black)}batch(g)
 }
 pattern(ink,.108,false);
 const arm=group(block,.757,0,.191),paper=mark(group(arm,.749,0,0),'Tờ giấy','Màu trắng điệp trên giấy gợi vẻ óng sáng. Hãy tìm cách tạo màu ấy trong bài đọc.');
 rounded(paper,0,0,0,1.465,1.615,.021,.027,grain('#fff0c7',1));
 let print=mark(group(paper),'Bản in','Thao tác lật cho thấy nét và màu. Các lượt in màu riêng được giản lược trong mô hình.');pattern(print,.024,true);print.scale.x=-1;
 const roller=mark(group(block),'Con lăn minh hoạ','Dụng cụ minh hoạ cho thao tác phủ màu trên phần nổi của ván.');rod(roller,[-.703,0,0],[.703,0,0],.088,0x39261b);for(let k of [-1,1])rod(roller,[k*.69,0,0],[k*.865,0,0],.041,light);
 return u=>{let a=ease(3*u-1),b=ease(3*u-2);roller.position.set(0,-.66+1.41*ease(3*u),.247+.8*a);roller.visible=u<.42;arm.rotation.y=-P*(a-b);print.visible=u>2/3+.002;print.position.z=.024;print.scale.z=.35;block.position.y=-.22+.09*pow(sin(P*(a-b)),2)}
};
scenes[28]=function(){
 V157.base(set,grain('#88522d'));let hats=[];
 for(let j of [-1,1]){
  let hat=mark(group(set,j*.829,.105,-.02),j<0?'Bên ngỏ lời':'Bên đáp lời','Nón quai thao gợi trang phục quan họ. Độ nghiêng của nón chỉ để theo dõi lượt hát.');hats.push(hat);
  let straw=grain(j<0?'#e0b270':'#e0bd89',1);cylinder(hat,0,0,0,.768,.14,straw,.766,72);
  for(let i=0;i<16;i++)ring(hat,0,.072,0,.172+.038*i,.0055,0xb18752).rotation.x=P/2;
  cylinder(hat,0,.089,0,.193,.042,0x926333,.167);for(let s of [-1,1])ring(hat,0,s*.071,0,.768,.019,0x4a291d).rotation.x=P/2;
  let cord=mark(group(hat),'Quai lụa '+(j<0?'đỏ':'xanh'),'Quan sát đường cong mềm của quai lụa, rồi tìm từ gợi cách luyến láy trong bài.');let color=j<0?0x98203c:0x12564f;
  for(let a of [-1,1]){tube(cord,[[a*.61,0,.35],[a*.62,-.32,.38],[a*.405,-.63,.46],[0,-.696,.51],[-a*.38,-.62,.42],[-a*.591,-.325,.393],[-a*.599,0,.31]],.016,color);egg(cord,a*.6,-.068,.332,.064,.088,.054,brass);
   for(let i=-5;i<=5;i++)rod(cord,[a*.6,-.123,.33],[a*.61+.012*i,-.43-.04*cos(i),.38+.018*sin(i)],.01,color)}
  cylinder(set,j*.83,-.857,-.21,.255,.069,dark);cylinder(set,j*.83,-.42,-.21,.037,.876,brass)
 }
 return u=>{for(let i=0;i<2;i++){let h=hats[i],j=i*2-1,q=ease(3*u-i)-ease(3*u-i-1);h.rotation.set(.353+.217*q,.056*j,-j*(.083+.1*cos(5*u)));h.position.y=.11+.173*q;h.position.x=j*(.84+.1*ease(u*3-2))}}
};
scenes[29]=function(){
 V157.base(set,grain('#49332a'),-.907,1.91);
 let g=mark(group(set,-.66,-.162,0),'Máy chiếu','Máy chiếu phim cuộn minh hoạ cho rạp phim xưa. Đây không phải thiết bị được nêu trong tờ quảng cáo.');
 const ink=mat(0x1d3439,.38,.48);rounded(g,0,0,0,1.49,.804,.74,.098,ink);
 for(let j of [-1,1]){cylinder(g,j*.52,-.562,.012,.104,.302,steel);rod(g,[j*.33,.248,0],[j*.466,.744,0],.084,ink)}
 let reels=[];for(let j of [-1,1]){
  let spool=mark(group(g,j*.46,.764,.071),j<0?'Cuộn cấp phim':'Cuộn thu phim','Hai cuộn quay để chuyển dải phim qua cửa chiếu. Em liên tưởng đến thể loại phim nào?');reels.push(spool);
  rod(spool,[0,0,-.19],[0,0,.128],.36,0x432c28);
  for(let z of [-.194,.15]){ring(spool,0,0,z,.422,.029,steel);ring(spool,0,0,z,.106,.023,brass);for(let i=0;i<6;i++){let a=tau*i/6;rod(spool,[.1*cos(a),.1*sin(a),z],[.412*cos(a),.412*sin(a),z],.036,steel)}}
  rod(spool,[0,0,-.26],[0,0,.223],.072,brass)
 }
 for(let j=0;j<14;j++)box(g,-.552+.039*j,.004,.376,.013,.45,.024,0x0e171a);batch(g);
 for(let x of [.214,.468])rod(g,[x,.016,.33],[x,.016,.426],.094,x>.4?0xb74c34:brass);
 for(let j=0;j<7;j++)rod(g,[.7+j*.06,0,0],[.755+j*.06,0,0],.216-(j%2)*.023,j%2?ink:brass);
 let beam=mark(group(g,1.12,0,0),'Chùm sáng','Vệt sáng đánh dấu lúc trình chiếu. Thời gian công chiếu phải đọc từ thông báo.');
 let cone=rod(beam,[0,0,0],[1.07,.045,0],.165,new T.MeshBasicMaterial({color:0xffdd74,transparent:true,opacity:.185,depthWrite:false,side:T.DoubleSide}),.571,36);
 let pass=mark(group(set,1.025,0,.212),'Vé minh hoạ','Giờ ghi trên vé là ví dụ mới để tập đọc thông tin, không phải giờ trong sách.');pass.rotation.y=-.23;pass.rotation.z=-.139;
 rounded(pass,0,0,0,1.207,.807,.043,.087,0x973733);rounded(pass,0,0,.033,1.115,.712,.02,.058,0xffdfa7);
 badge(pass,0,.15,.061,.88,.187,'SUẤT MẪU','#934427','#ffdfa7',.83);badge(pass,0,-.086,.062,.94,.259,'09:30','#243e42','#ffdfa7',.94);for(let k=-4;k<=4;k++)box(pass,k*.108,-.263,.057,.066,.014,.014,0xa96746);
 return u=>{reels.forEach((r,i)=>r.rotation.z=-u*(7+i*.5));cone.material.opacity=.021+.18*ease(u*4);pass.position.y=-.44+.828*ease(2*u-.45);pass.rotation.y=-.46+.3*u}
};
scenes[30]=function(){
 V157.base(set,grain('#bc8c61'));let rail=mark(group(set),'Thanh vịn','Thanh vịn gợi những giờ tập luyện bền bỉ của nghệ sĩ.');
 for(let j of [-1,1]){cylinder(rail,j*1.407,-.165,-.761,.047,1.435,steel);cylinder(rail,j*1.407,-.828,-.761,.148,.066,brass)}
 rod(rail,[-1.63,.553,-.761],[1.63,.553,-.761],.058,wood);
 let satin=mat(0xe6a394,.44,.107),lace=mat(0xffd9c5,.5,.08),shoes=[];
 for(let j of [-1,1]){
  let g=mark(group(set,j*.468,-.883,.679),j<0?'Giày bên trái':'Giày bên phải','Mũi giày có mặt tựa nhỏ. Đây là minh hoạ về phục trang, không dùng làm hướng dẫn tự tập.');let base=group(g);shoes.push(base);
  g.rotation.y=j*.29;
  function path(a,b){let z=-1.49*a,h=.371-.137*sin(P*a)+.107*a,w=(.246+.112*sin(P*(a+.15)))*(.785+.219*sin(P*a));return [w*cos(b),.022+h*(.51+.493*sin(b)),z]}
  V157.patch(base,42,26,(a,b)=>{let v=.94*ease((a-.228)*5)*ease((1-a)*10);return path(a,P/2+v+(tau-2*v)*b)},satin);
  for(let k of [-1,1])tube(base,Array.from({length:39},(_,i)=>{let a=i/38;return path(a,P/2+k*.94*ease((a-.228)*5)*ease((1-a)*10))}),.014,lace,46);
  egg(base,0,.06,-.711,.18,.041,.704,0xa76a4a);
  for(let q of [0,1]){let [w,y,z]=path(q,0);egg(base,0,y,z,w,y-.015,.024,satin)}
  egg(base,0,.145,-.906,.168,.047,.524,0x834436);
  for(let k of [-1,1]){
   V157.patch(base,40,2,(a,b)=>[k*(.203*cos(a*P*1.8)+.04*sin(8*a)),.205+.42*a+.083*sin(P*a)+.113*b,-.951+.221*sin(a*P*1.8)+.07*a],lace);
   tube(base,[[0,.312,-.342],[k*.162,.415,-.358],[k*.119,.39,-.47],[0,.313,-.357],[k*.051,.374,-.58]],.019,lace)
  }
 }
 return u=>{shoes.forEach((g,i)=>g.rotation.x=(.063+1.414*ease(u*1.6-.52*i))*(1-.195*ease(4*u-3)))}
};
scenes[31]=function(){
 const sea=V157.sea(set),granite=grain('#a3937a',1),roof=grain('#8e4630'),brick=0xa95232;
 let col=mark(group(set,0,-.863,-.148),'Cột đá','Liên Hoa Đài được đỡ trên một cột đá giữa hồ. Đây là mô hình lược giản, không theo tỉ lệ đo đạc.');
 cylinder(col,0,.363,0,.129,.748,granite);for(let r of [0,.514,.641])cylinder(col,0,r,0,.16,.056,granite);
 for(let i=0;i<8;i++)rod(col,[0,.437,0],[.511*sin(i*P/4),.718,.511*cos(i*P/4)],.048,dark);
 let hall=mark(group(set,0,-.148,-.148),'Liên Hoa Đài','Từ mặt hồ nhìn lên, tầng đài gỗ xoè rộng như một bông sen.');
 for(let y of [0,.055])box(hall,0,y,0,1.68,.062,1.4,dark);
 box(hall,0,.41,-.102,1.228,.665,.928,wood);
 for(let k of [-1,1]){
  for(let z of [-.546,.515])cylinder(hall,k*.674,.414,z,.049,.796,0x732b1f);
  for(let f=0;f<6;f++)box(hall,k*(.036+f*.096),.405,.384,.079,.558,.065,f<3?0x4f2115:0x9c4929);
  for(let i=0;i<7;i++){box(hall,k*.793,.188,-.58+i*.202,.025,.218,.031,dark);box(hall,k*(.263+i*.088),.188,.638,.033,.218,.034,dark)}
  box(hall,k*.793,.303,0,.057,.046,1.346,wood);box(hall,k*.538,.302,.638,.57,.044,.063,wood);
  egg(hall,k*.142,.439,.428,.017,.023,.024,brass)
 }batch(hall);
 let top=mark(group(hall,0,.724,0),'Mái ngói','Quan sát bốn góc mái cong. Hãy chọn từ ngữ làm nổi bật dáng mái này.');
 for(let j=0;j<4;j++){
  let o=group(top);o.rotation.y=P/2*j;
  let surface=(a,b)=>{let t=2*a-1;return [t*(b*.98+(j%2?0:.24)*(1-b)),.47*pow(1-b,1.6)+.168*t*t*b*b,b*(j%2?1.085:.842)+(j%2?.24:0)*(1-b)]};
  V157.patch(o,38,12,surface,roof);
  for(let h=0;h<=24;h++)tube(o,Array.from({length:8},(_,i)=>surface(h/24,i/7)),.016,h%3?brick:0x783b2c,10);
  tube(o,Array.from({length:18},(_,i)=>surface(i/17,1)),.035,granite);
  if(!(j%2))for(let k of [-1,1])tube(o,[[k*.21,.492,0],[k*.648,.196,.441],[k*.996,.184,.842],[k*1.129,.32,.891]],.045,granite)
 }
 rod(top,[-.371,.481,0],[.371,.481,0],.046,granite);
 let stair=mark(group(set),'Lối lên','Bậc thang dẫn từ bờ lên đài, không phải là một hàng cột đỡ đài.');
 for(let j=0;j<11;j++)box(stair,0,-.793+.071*j,1.403-.089*j,.486,.09,.118,granite);
 for(let j of [-1,1])rod(stair,[.222*j,-.642,1.428],[.222*j,.101,.524],.04,granite);
 for(let j=0;j<14;j++){let x=(j%2?1:-1)*(.55+rand()*.956),z=rand()*1.33-.51;egg(set,x,-.799,z,.117,.012,.11,0x477139);if(j%3===0)for(let h=0;h<6;h++){let a=h*P/3;egg(set,x+.035*sin(a),-.759,z+.035*cos(a),.025,.065,.028,0xffafb2).rotation.z=.6*sin(a)}}
 return u=>{sea(u);hall.position.y=-.148+.32*(ease(u*3)-ease(u*3-2));top.position.y=.724+.497*(ease(u*3-1)-ease(u*3-2))}
};
scenes[32]=function(){
 let sea=V157.sea(set);
 let hut=mark(group(set,0,-.842,-.579),'Thuỷ đình','Phần nhà ở phía sau là nơi người biểu diễn điều khiển rối nước.');
 for(let j of [-1,1])for(let z of [-.214,.231]){cylinder(hut,j*1.16,.599,z,.064,1.2,0x963023);cylinder(hut,j*1.16,1.144,z,.083,.094,brass)}
 let blind=mark(group(hut),'Bức mành','Mành tre che người điều khiển để người xem chú ý đến rối trên mặt nước.');for(let i=0;i<44;i++)box(blind,-1.097+.051*i,.566,.114,.047,1.134,.032,i%3===0?0xb48243:0xd09d54);
 for(let i=0;i<7;i++)box(blind,-1.026+i*.342,.566,.136,.008,1.134,.015,0x70472b);batch(blind);batch(hut);
 let screen=group(hut,0,1.207,.209);
 box(screen,0,0,0,2.66,.15,.196,0x932f29);for(let j of [-1,1])for(let i=0;i<28;i++){let x=(i-13.5)*.101;rod(screen,[x,.474,-.195],[x,.124+.135*pow(x/1.4,4),-.194+j*.596],.062,i%2?0x793b2c:0x954734)}
 rod(screen,[-1.409,.474,-.195],[1.409,.474,-.195],.075,0x653523);
 let fish=mark(group(set),'Cá gỗ','Rối cá là một ví dụ mới để thử đọc phân vai. Hình này không tái hiện nhân vật của vở kịch.');
 let red=mat(0xce4922,.278,.16);egg(fish,0,0,0,.526,.239,.189,red);
 for(let k of [-1,1]){egg(fish,.322,.08,k*.127,.064,.065,.045,0xffefcc);egg(fish,.335,.09,k*.167,.033,.039,.013,0x1b1515);for(let i=0;i<5;i++)for(let h=-1;h<2;h++){
  let x=-.323+i*.112+.028*h,z=k*.189*sqrt(max(.02,1-pow(x/.526,2)-pow(.091*h/.239,2)));egg(fish,x,.091*h,z,.063,.045,.012,0xffb345)}}
 let tail=group(fish,-.442,0,0);for(let k of [-1,1])egg(tail,-.132,.088*k,0,.227,.098,.036,red).rotation.z=-.501*k;
 egg(fish,-.049,.199,0,.159,.087,.032,brass);batch(fish);
 let stick=mark(group(set),'Sào điều khiển','Trong mô hình, sào nối với cá gỗ. Sào được nâng lên để em quan sát cơ cấu thường chìm dưới nước.');
 let guide=rod(stick,[0,0,0],[0,0,-1],.021,dark);
 return u=>{sea(u);fish.position.set(-.984+1.995*u,-.695+.123*sin(3*P*u)+.465*ease(3*u-2),.433+.174*sin(5*u));tail.rotation.y=.714*sin(u*22);fish.rotation.z=.234*cos(3*P*u);let a=fish.position.clone().add(v(-.145,-.166,0)),b=v(-1.16,-.928,-.802),d=b.clone().sub(a);guide.position.copy(a).lerp(b,.5);guide.scale.y=d.length();guide.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())}
};

return scenes[num]();
};