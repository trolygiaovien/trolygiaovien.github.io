
window.build162=function(T,root,d){
'use strict';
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
const set=group(root);return (function(){
const A=d.args;
if(d.model==='dan-thanh'){
 const floor=group(set,0,-.83,0),frame=mark(group(floor),'Hộp cộng hưởng','Thùng gỗ rỗng phía dưới góp phần làm âm nghe rõ hơn.'),lo=mark(group(floor),'Thanh Đô thấp','Thanh dài nhất, phát âm Đô thấp của mẫu.'),hi=mark(group(floor),'Thanh Đô cao','Thanh ngắn nhất, cao hơn Đô thấp một quãng tám.'),stick=mark(group(floor),'Dùi gõ','Đầu dùi chạm vào thanh rồi nảy lên để thanh rung tự do.');
 const alphabet=['Đô','Rê','Mi','Fa','Sol','La','Si','Đô'],rainbow=[0xaa3930,0xca6125,0xe49d2b,0x609444,0x248982,0x275f98,0x675092,0xa23552],bars=[];
 for(let sign of [-1,1]){
  for(let side of [-1,1]){cylinder(frame,1.31*sign,-.12,.43*side,.12,.23,dark);cylinder(frame,1.31*sign,-.227,.43*side,.122,.034,0x2b2731)}
  rod(frame,[-1.53,.36,.61*sign],[1.53,.36,.305*sign],.051,dark);
  let s=box(frame,0,.17,.485*sign,3.17,.36,.089,wood);s.rotation.y=sign*.102
  box(frame,sign*1.53,.18,0,.092,.37,sign===1?.67:1.28,wood);
 }
 for(let j=0;j<8;j++){
  let x=(j-3.5)*.41,L=1.78*Math.pow(2,-[0,2,4,5,7,9,11,12][j]/24);
  let g=group(j===0?lo:j===7?hi:floor,x,.48,0),bar=rounded(g,0,0,0,.374,L,.089,.039,mat(rainbow[j],.46,.18));bar.rotation.x=-P/2;
  let text=badge(g,0,.055,.396*L,.263,.163,alphabet[j],'#fffdfa','#212934',.72);text.rotation.x=-P/2;
  for(let s of [-1,1]){
   cylinder(g,0,.065,.277*L*s,.033,.036,brass);
   cylinder(g,0,.055,.277*L*s,.057,.017,0x302821)
  }
  let h=cylinder(g,0,.058,0,.119,.01,0xffe37e);h.visible=false;bars.push([g,h])
 }
 egg(stick,0,0,0,.123,.117,.123,grain('#ebd2a1',1));rod(stick,[0,.009,-.04],[0,.46,-.955],.034,light);rod(stick,[0,.34,-.72],[0,.51,-1.04],.05,0x403342);
 const cursor=mark(group(floor),'Mốc thời gian','Chấm đi từ trái qua phải theo thời gian câu nhạc, độc lập với cao độ.');
 rod(frame,[-1.337,.331,.879],[1.337,.331,.879],.024,dark);dotMark();function dotMark(){egg(cursor,0,.331,.879,.06,.051,.061,0xf5cb42)}
 return u=>{cursor.position.x=2.674*u-1.337;
  let k=0;while(k<A.ticks.length-1&&u+1e-6>=A.ticks[k+1])k++;
  const a=A.keys[k],b=A.keys[Math.min(k+1,A.keys.length-1)],f=clamp((u-A.ticks[k])/((A.ticks[k+1]??1)-A.ticks[k])),q=ease((f-.38)/.62);
  stick.position.set((a+(b-a)*q-3.5)*.41,.655+.32*sin(P*f),0);
  bars.forEach(([g,h],j)=>{h.visible=j===a;g.rotation.x=j===a?.026*sin(f*18)*Math.exp(-4*f):0});
 }
}
if(d.model==='phu-dieu'){
 const {kind:t,col:k,variant:idx}=A,[B,R,Y,G,S]=[[0xf4e6cb,0xc94332,0xf2ae30,0x568459,0x266d93],[0xffeddb,0xa4375c,0xf49c3b,0x489f8a,0x23446b],[0xdfebec,0xcc513b,0xf7c956,0x33776e,0x3e5597],[0xf4dbaa,0xab502f,0xd69943,0x427059,0x394653]][k],K=0x332a2a,I=0xfff5e6,brick=0x843e2d;
 const stand=mark(group(set),'Bàn xoay','Xoay tác phẩm để đối chiếu các mảng và độ nhô trên nền.'),pl=group(set,0,.012,0),back=group(pl,0,0,-.11);
 cylinder(stand,0,-.987,0,.78,.16,wood);cylinder(stand,0,-.903,0,.69,.032,brass);
 cylinder(stand,0,-.805,0,.093,.19,dark);
 for(let x of [-.89,.89])rod(pl,[x,-.81,-.18],[x,.78,-.18],.053,wood);
 rounded(back,0,0,0,2.63,1.68,.103,.082,dark);rounded(back,0,0,.073,2.52,1.56,.04,.047,grain('#f7eccf',1));rounded(back,0,0,.101,2.448,1.485,.014,.04,B);box(pl,0,-.817,.025,2.82,.085,.47,wood);
 const [a,b]=d.find.map(f=>mark(group(pl),f.label,f.why)),c=group(pl),bl=(g,x,y,z,w,h,r,col)=>egg(g,x,y,z,w,h,r,col),ball=(g,x,y,z,r,col)=>bl(g,x,y,z,r,r,r,col),rect=(g,x,y,z,w,h,d,col,r=.025)=>rounded(g,x,y,z,w,h,d,r,col),
 stroke=(g,ps,col,r=.018,z=.088)=>{for(let j=1;j<ps.length;j++)rod(g,[...ps[j-1],z],[...ps[j],z],r,col)},poly=(g,ps,col,z=.04,dep=.04)=>{
 let s=new T.Shape(ps.map(([x,y])=>new T.Vector2(x,y)));s.closePath();return mesh(g,new T.ExtrudeGeometry(s,{depth:dep,bevelSize:.007,bevelSegments:2,bevelThickness:.007}),col,0,0,z)
 };
 let arm;
 if(t==='dot'||t==='flower'){
  let n=t==='dot'?11+idx%4:6+idx%4;
  for(let j=0;j<n;j++){let a1=j*tau/n,x=.44*cos(a1),y=.44*sin(a1);bl(a,x,y,.094,t==='dot'?.089:.25,t==='dot'?.089:.171,.067,[R,S,G,Y][j%4]).rotation.z=a1}
  ball(b,0,0,.105,.208,Y);for(let j=0;j<11;j++)ball(b,.139*cos(j*tau/11),.139*sin(j*tau/11),.253,.019,brick);
 }else if(t==='book'){
  rect(a,0,0,.09,1.05,1.29,.15,S);rect(a,.047,.004,.175,.96,1.24,.032,I);rect(a,.015,0,.216,1.023,1.28,.035,G);rect(a,-.424,0,.252,.1,1.26,.023,S);
  rect(b,.062,.293,.255,.64,.31,.023,I);for(let j=-1;j<=1;j++)rect(b,.05,.29+j*.069,.276,j===1?.27:.45,.02,.01,S,.004);
  for(let j=0;j<8;j++)bl(a,.052+.159*cos(j*P/4),-.241+.159*sin(j*P/4),.258,.126,.061,.036,R).rotation.z=j*P/4;ball(a,.052,-.241,.264,.09,Y)
 }else if(t==='line'){
  stroke(a,[[-.99,.15],[-.73,.52],[-.45,.15],[-.19,.52],[.1,.15],[.39,.52],[.66,.15],[.98,.52]],R,.04);
  tube(b,Array.from({length:36},(_,j)=>[j/17.5-1,-.086+.137*sin(j*P/9),.102]),.046,S,55);rod(c,[-1,-.505,.102],[1,-.505,.102],.039,G)
 }else if(t==='house'){
  rect(a,0,-.18,.123,1.36,.82,.193,I);rect(a,-.249,-.287,.228,.34,.589,.043,wood);ball(a,-.162,-.324,.264,.024,brass);
  rect(a,.345,-.132,.23,.342,.338,.04,S);for(let i=0;i<2;i++)box(a,.345,-.132,.253,i?.346:.024,i?.024:.34,.03,I);
  poly(b,[[-.87,.239],[0,.666],[.87,.239]],R,.03,.206);stroke(b,[[-.87,.24],[0,.666],[.87,.24]],brick,.035,.247);
 }else if(t==='block'){
  let h=idx===33?0x183c98:S;
  rect(a,-.48,-.064,.182,.691,.754,.32,idx===33?0xcc3025:R,.021);ball(b,.49,-.168,.21,.36,idx===33?0xffda19:Y);cylinder(c,.08,.296,.16,.178,.47,h).rotation.z=-.43
 }else if(t==='fruit'){
  bl(c,.04,-.47,.188,.915,.123,.235,I);bl(c,-.52,-.157,.194,.294,.263,.25,Y);for(let j of [-1,1])bl(a,.167+.131*j,-.006,.268,.353,.392,.282,R).rotation.z=j*.118;
  rod(b,[.16,.24,.277],[.078,.55,.296],.029,dark);bl(b,.311,.465,.289,.248,.107,.069,G).rotation.z=.262
 }else if(t==='face'){
  bl(a,0,0,.144,.49,.599,.135,0xd5966d);for(let m of [-1,1]){bl(a,.167*m,.072,.268,.041,.052,.031,K);bl(a,.479*m,-.03,.127,.079,.129,.064,0xd5966d);bl(a,.183*m,.178,.267,.087,.019,.02,dark).rotation.z=m*.11}
  for(let j=0;j<=8;j++){let r=.183+j*.337;bl(a,.476*cos(r),.45*sin(r)+.098,.233,.119,.093,.077,k===3?0x8b8190:K)}
  bl(a,0,-.035,.283,.047,.071,.045,0xbc7d52);tube(b,[[-.158,-.193,.286],[0,-.244,.281],[.158,-.193,.286]],.022,brick)
 }else if(t==='pot'){
  const curve=[[.04,-.57],[.298,-.57],[.291,-.51],[.447,-.31],[.469,-.101],[.367,.115],[.211,.331],[.21,.448],[.262,.477],[.251,.51],[.192,.51],[.178,.382]];
  let jar=mesh(a,new T.LatheGeometry(curve.map(z=>new T.Vector2(...z)),56),mat(R,.39),0,0,.262);jar.scale.z=.58;
  for(let [y,r]of [[-.316,.458],[-.191,.469],[.076,.399]])ring(a,0,y,.262,r,.017,Y).rotation.x=P/2;
  let edge=ring(b,0,.51,.262,.241,.038,brass);edge.rotation.x=P/2;edge.scale.y=.62;
  for(let j=-3;j<=3;j++)ball(a,.442*sin(j*.38),-.066,.27+.27*cos(j*.38),.049,I)
 }else if(t==='boat'){
  poly(a,[[-.99,-.197],[-.709,-.453],[.598,-.453],[.991,-.197]],wood,.05,.082);rod(a,[0,-.193,.119],[0,.663,.119],.022,dark);
  poly(b,[[.04,-.118],[.04,.56],[.706,-.118]],R,.087,.044);poly(b,[[-.047,-.118],[-.047,.487],[-.533,-.118]],I,.082,.044);
  for(let l=0;l<2;l++)tube(c,Array.from({length:26},(_,j)=>[j*.08-1,-.52-.104*l+.038*sin(j*.84+l),.171]),.029,S,39)
 }else if(t==='tree'){
  rod(a,[0,-.596,.132],[.061,.36,.132],.099,wood,.045);
  for(let j=-2;j<=2;j++){rod(a,[0,-.29,.13],[.253*j,.281-abs(j)*.071,.13],.045,dark,.017);bl(b,.244*j,.343-.117*abs(j),.138+(2-abs(j))*.058,.303,.314,.149,[G,0x628d48,0x89a741,0x5a8335,G][j+2])}
 }else if(t==='bowl'){
  bl(c,0,-.32,.147,1.036,.3,.247,wood);
  for(let j of [-1,1]){cylinder(c,.609*j,-.016,.16,.136,.251,I,.241);cylinder(c,.609*j,.111,.16,.203,.02,0x9a633d)}
  cylinder(a,-.06,-.108,.434,.171,.335,I,.374);ring(a,-.06,.068,.434,.373,.024,S).rotation.x=P/2;bl(a,-.06,.071,.43,.344,.092,.327,0xfdf6d9);
  for(let j of [-1,1])rod(b,[-.671,-.453+j*.039,.464],[.756,-.335+j*.036,.525],.019,dark,.029)
 }else if(t==='bird'){
  poly(a,[[-.384,.03],[-.9,.25],[-.81,-.16]],S);bl(a,0,-.02,.139,.535,.333,.119,k===2?I:Y);bl(a,.395,.177,.172,.24,.243,.132,k===2?I:Y);ball(a,.446,.247,.292,.044,K);poly(b,[[.6,.218],[.864,.102],[.596,.065]],R,.12,.072);
  bl(a,-.203,.134,.248,.394,.151,.06,k===2?0xc4e6e4:G).rotation.z=-.534;for(let j of [-1,1])rod(a,[.136*j,-.278,.16],[j*.141,-.531,.16],.021,K)
 }else if(t==='textile'){
  rect(a,0,0,.068,2.074,.985,.071,G);
  for(let n of [-1,1])for(let k1=0;k1<3;k1++)box(a,0,n*(.324+k1*.053),.118,2.064,.022,.021,k1===1?Y:I);
  for(let i=-2;i<=2;i++){let x=.394*i;poly(b,[[x-.186,0],[x,.27],[x+.186,0],[x,-.27]],i%2?Y:R,.126,.028);rect(b,x,0,.166,.131,.131,.019,I,.004).rotation.z=P/4}
 }else if(t==='hill'){
  bl(c,.674,.386,.086,.165,.165,.034,Y);poly(a,[[-1.13,-.273],[-.571,.516],[-.187,.101],[.147,.617],[.867,-.311]],S,.06,.055);
  poly(b,[[-1.136,-.54],[-1.136,-.297],[-.384,-.03],[.075,-.253],[.674,.167],[1.13,-.176],[1.13,-.54]],G,.144,.06)
 }else if(t==='traffic'){
  rect(a,0,0,.122,.48,1.325,.181,K,.075);for(let j=0;j<3;j++){let g=j?a:b;ball(g,0,.405-.405*j,.215,.164,[0xe93d23,0xa88039,0x347352][j]);ring(g,0,.405-.405*j,.235,.172,.019,steel)}
 }else if(t==='lotus'){
  for(let j=-3;j<=3;j++){let ang=j*.421,dot=j===0?b:a;bl(dot,.528*sin(ang),-.454+.528*cos(ang),.28-.054*abs(j),.192,.531,.078,k===3?wood:j%2?R:0xeb847c).rotation.z=-ang}
  bl(a,0,-.473,.199,.681,.105,.135,k===3?dark:G)
 }else if(t==='kite'){
  poly(a,[[-.384,.212],[.102,.65],[.593,.212],[.102,-.282]],S);poly(a,[[.102,.65],[.593,.212],[.102,-.282]],R,.091,.046);stroke(a,[[-.392,.212],[.603,.212]],light,.019,.152);rod(a,[.101,.659,.15],[.101,-.288,.15],.018,dark);
  tube(b,[[.102,-.276,.138],[-.026,-.488,.132],[-.35,-.452,.127],[-.724,-.619,.118]],.025,K)
 }else if(t==='shield'){
  poly(a,[[-.51,.53],[.51,.53],[.451,-.211],[0,-.65],[-.451,-.211]],wood,.02,.087);ring(a,0,.026,.124,.352,.031,brass);
  for(let j=0;j<8;j++)ball(a,.298*cos(j*P/4),.026+.298*sin(j*P/4),.121,.031,brass);bl(b,0,.026,.112,.19,.19,.139,brass)
 }else if(t==='arch'){
  for(let x of [-.535,.535]){rect(a,x,-.253,.128,.191,.724,.162,wood);rect(a,x,.084,.128,.312,.103,.197,Y);rect(a,x,-.541,.128,.334,.164,.197,dark)}
  for(let i=0;i<13;i++){let t1=P*(i+.5)/13;box(b,.536*cos(t1),.067+.536*sin(t1),.128,.195,.119,.167,i%2?wood:light).rotation.z=t1}
 }else if(t==='bus'){
  rect(a,0,0,.143,1.996,.767,.173,R,.089);for(let j of [-1,1]){bl(a,.636*j,-.374,.161,.181,.181,.127,K);ball(a,.636*j,-.374,.249,.088,steel)}
  for(let j=-2;j<=2;j++)rect(b,.357*j,.128,.244,.296,.317,.04,0x2a5565);rect(a,0,-.166,.236,1.914,.06,.032,Y)
 }else if(t==='puppet'){
  bl(a,0,.388,.154,.245,.242,.12,Y);for(let j of [-1,1]){ball(a,.081*j,.429,.272,.026,K);rod(a,[j*.079,-.273,.144],[j*.119,-.566,.15],.066,dark)}
  rect(a,0,-.068,.139,.45,.536,.162,R,.076);arm=group(b,.236,.116,.187);rod(arm,[0,0,0],[.194,-.468,0],.061,wood);ball(arm,.194,-.468,0,.087,Y);ball(arm,0,0,.042,.075,brass);
  rod(a,[-.23,.12,.181],[-.453,-.233,.209],.063,wood);ball(a,-.453,-.233,.209,.084,Y)
 }
 return u=>{pl.rotation.y=-.43+.99*ease(u);b.position.z=.024+.084*sin(P*u);if(arm)arm.rotation.z=u*1.86}
}
const sport=d.model,kind=A.kind,id=A.variant;
if(A.labels){
 const [one,two]=A.labels.map(([label,text])=>mark(group(set),label,text)),stage=group(set),blue=0x205678,red=0xc74436,white=0xfffae4,gold=0xffbf24,black=0x1d2934,green=0x2c7b54,L=-.869,fld=(col=0x297a76)=>V157.base(stage,col),
 dot=(g,x,y,z,r,c)=>egg(g,x,y,z,r,r,r,c),line=(g,x,z,w,h,c=white)=>box(g,x,L,z,w,.013,h,c),
 cone=(g,x,z)=>{box(g,x,L+.023,z,.221,.04,.219,0xcd5b19);cylinder(g,x,L+.152,z,.099,.275,0xf2702d,.035);cylinder(g,x,L+.166,z,.069,.046,white,.059)},
 flag=(g,x,y,z)=>{cylinder(g,x,y+.31,z,.016,.61,steel);box(g,x+.092,y+.539,z,.173,.121,.025,red)},
 dir=(g,c=gold)=>{let sh=new T.Shape([[-.16,-.09],[0,-.09],[0,-.167],[.222,0],[0,.167],[0,.09],[-.16,.09]].map(a=>new T.Vector2(...a)));sh.closePath();mesh(g,new T.ExtrudeGeometry(sh,{depth:.052,bevelSize:.009,bevelThickness:.01,bevelSegments:3}),c,0,.019,0).rotation.x=-P/2},
 move=(a,b,u)=>a+(b-a)*u;
 if(sport==='doi-hinh'){
  fld();cone(two,1.453,.682);cone(mark(group(stage),'Mốc đối diện','Cùng cọc kia, mốc này giúp phân biệt hai phía sân.'),-1.46,-.682);
  let chars=[],poses=[];
  for(let j=0;j<6;j++){
   let o=group(j?stage:one),g=group(o,0,0,0);chars.push(g);
   cylinder(g,0,.045,0,.117,.075,black,.131);cylinder(g,0,.172,0,.084,.232,j?blue:red,.117);dot(g,0,.35,0,.088,0xe5a97a);egg(g,0,.396,-.008,.092,.068,.091,black);egg(g,0,.409,.075,.07,.016,.068,j?blue:red);
   let h=j-2.5,ang=j*P/3-P/2,cx=Math.cos(ang),sz=Math.sin(ang),start=[h*.445,(j%2?.21:-.24)],end=[h*.45,0],r=1.08;
   if(kind==='row')end=[0,h*.327];
   if(kind==='stand'||kind==='turn'){start=[(j%3-1)*.573,j<3?-.351:.351];end=start}
   if(kind==='rowcircle'||kind==='linecircle'){start=kind==='rowcircle'?[0,h*.327]:[h*.45,0];end=[.864*cx,.783*sz]}
   if(kind==='rows'){start=[0,h*.318];end=[(j%3-1)*.702,j<3?-.45:.45]}
   if(kind==='lines'){start=[h*.49,0];end=[(j%3-1)*.791,j<3?-.41:.41]}
   if(kind==='rings'){start=[.881*cx,.779*sz];let a=(j%3)*tau/3-P/2;end=[(j<3?-.784:.784)+.47*cos(a),.467*sin(a)]}
   poses.push([start,end])
  }
  return u=>{chars.forEach((o,j)=>{let [s,t]=poses[j],q=ease(u);o.position.set(move(s[0],t[0],q),L+.008,move(s[1],t[1],q));o.rotation.y=kind==='turn'?q*P*.5:0;o.rotation.z=kind==='stand'?(j%2?1:-1)*u*.153:0;if(kind==='stand')o.position.x+=u*(j%2?1:-1)*.046})}
 }
 if(sport==='co-the'){
  let base=group(stage);cylinder(base,0,-1.011,0,.67,.117,dark);cylinder(base,0,-.947,0,.655,.022,0x1b605e);
  let trunk=group(one,0,-.078,0),head=group(trunk,0,.551,0),arms=[],legs=[],gear=mark(group(set),'Dụng cụ hoặc đế','Dùng làm mốc quan sát vùng hoạt động.');
  let joint=(g,x,y,z,r)=>dot(g,x,y,z,r,brass);
  egg(trunk,0,.038,0,.181,.145,.122,blue);cylinder(trunk,0,.267,0,.121,.365,wood,.191);egg(trunk,0,.396,0,.236,.132,.127,light);cylinder(trunk,0,.51,0,.066,.115,brass);egg(head,0,.139,0,.118,.151,.13,light);egg(head,0,.119,.123,.027,.03,.036,wood);
  for(let s of [-1,1]){
   let arm=group(trunk,s*.223,.408,0),leg=group(s<0?two:stage,s*.096,-.073,0);arms.push(arm);legs.push(leg);
   joint(arm,0,0,0,.072);rod(arm,[0,-.041,0],[0,-.281,0],.063,light,.051);joint(arm,0,-.294,0,.05);rod(arm,[0,-.311,0],[0,-.542,0],.054,wood,.037);egg(arm,0,-.574,0,.052,.076,.048,light);
   joint(leg,0,0,0,.079);rod(leg,[0,-.069,0],[0,-.387,0],.082,wood,.056);let knee=group(leg,0,-.403,0);leg.userData.knee=knee;joint(knee,0,0,0,.062);rod(knee,[0,-.025,0],[0,-.37,0],.065,light,.042);egg(knee,0,-.404,.049,.068,.053,.128,blue);
  }
  ring(gear,0,-.93,0,.563,.011,brass).rotation.x=P/2;
  let tool=group(gear,0,0,.58);
  if(kind==='ring')ring(tool,0,0,0,.277,.024,red);
  if(kind==='stick')rod(tool,[-.677,0,0],[.677,0,0],.027,red);
  if(kind==='rope')tube(tool,Array.from({length:29},(_,i)=>[.424*cos(P*i/28),-.88*sin(P*i/28),0]),.016,red,64);
  return u=>{let s=sin(.91*P*u),x=sin(1.89*P*u),j=kind==='rope'?.158*s:0;
   one.position.y=j;head.rotation.y=kind==='head'?.69*x:0;trunk.rotation.z=kind==='bend'?.39*x:0;
   arms.forEach((a,i)=>{let sign=i===0?-1:1,g=legs[i],stroke=sign*x;
    a.rotation.z=sign*(kind==='balance'?1.524:kind==='arms'||kind==='breathe'?.118+s*2.045:kind==='rope'?.35:.131);
    a.rotation.x=['march','walk','pair'].includes(kind)?stroke*.6:0;
    if(kind==='stick'||kind==='ring'){let z=.74+.859*s;a.rotation.x=-z;a.rotation.z=sign*.107;tool.position.set(0,.33-.572*cos(z),.572*sin(z))}
    if(kind==='rope'){tool.position.set(0,-.2+j,0);tool.rotation.x=tau*u}
    let amount=kind==='balance'||kind==='step'?(i===1?s:0):['march','walk','pair'].includes(kind)?max(0,stroke):0;
    g.position.y=-.073+j;g.rotation.x=-amount*.876;g.userData.knee.rotation.x=amount*1.226
   })
  }
 }
 if(sport==='dung-cu'){
  fld(0x438270);mark(stage,'Khu tập','Mặt sân riêng cho dụng cụ và vùng đệm. Không để vật lạ trên đường tập.');let rack=kind==='rack';box(one,0,-.79,0,2.486,.128,1.255,blue);
  for(let i=-1;i<2;i++){let m=rounded(one,i*.756,-.692,0,.746,1.192,.076,.05,0x5797a7);m.rotation.x=-P/2}
  if(rack){for(let x of [-.563,.563])rod(stage,[x,-.68,-.419],[x,1,-.419],.055,wood);for(let i=0;i<6;i++)rod(stage,[-.563,-.44+.248*i,-.419],[.563,-.44+.248*i,-.419],.037,light)}
  for(let j of [-1,1]){cone(two,0,.203*j);rod(two,[0,-.837,.203*j],[0,-.513,.203*j],.02,red)}
  box(two,0,-.537,0,.03,.099,.474,red);box(two,0,-.537,0,.033,.107,.146,white);
  return u=>{two.position.x=.106+1.403*ease(u);two.position.y=min(.253,1.661*(1-u))}
 }
 if(sport==='bua-an'){
  fld(light);cylinder(one,1.042,-.469,-.075,.219,.753,blue);cylinder(one,1.042,-.056,-.075,.219,.128,blue,.123);cylinder(one,1.042,.061,-.075,.146,.106,brass);cylinder(one,1.042,-.421,-.075,.22,.283,0x53a5a3);
  cylinder(two,-.318,-.804,0,.562,.108,white,.737);ring(two,-.318,-.746,0,.717,.038,blue).rotation.x=P/2;egg(two,-.53,-.634,.032,.287,.196,.258,white);
  for(let j=0;j<11;j++){let z=j*.06-.37;dot(two,-.04+.085*sin(j),-.649,z,.107,j%2?green:0x81b443)}
  const pear=mark(group(set),'Phần quả','Ví dụ một món quả trong bữa ăn.');egg(pear,0,0,0,.163,.179,.163,0xc53b2f);rod(pear,[0,.139,0],[.035,.207,0],.016,dark);leaf(pear,.031,.177,0,.166,.116,.923,P/2);
  return u=>{pear.position.set(-1.41+.99*u,-.685+.387*sin(P*u)+.141*u,.407)}
 }
 if(sport==='lan-boi'){
  const tank=['air','rise'].includes(kind),water=tank?(()=>{}):V157.sea(stage);if(tank){fld(0x367b95);let aqua=new T.MeshPhysicalMaterial({color:0x54d5ee,transparent:true,opacity:.28,depthWrite:false,roughness:.16});box(stage,0,-.287,0,3.43,1.163,1.648,aqua);box(stage,0,.281,0,3.413,.03,1.618,aqua);}for(let z of [-.693,.693]){for(let j=0;j<25;j++)rod(two,[j*.132-1.65,-.807,z],[j*.132-1.527,-.807,z],.048,j%4<2?0xfbfbeb:0xde432c)}
  for(let z of [-.283,.283])tube(one,[[-1.279,-.89,z],[-1.307,-.431,z],[-1.441,-.301,z],[-1.617,-.328,z],[-1.673,-.826,z]],.035,steel);
  for(let y of [-.681,-.509])rod(one,[-1.303,y,-.283],[-1.303,y,.283],.028,steel)
  let floats=mark(group(set),'Dấu quan sát','Kí hiệu hướng hoặc vị trí trên làn, không phải người bơi thật.'),bubbles=[],limbs=[];
  if(kind==='water'){ring(floats,0,0,0,.263,.073,red).rotation.x=P/2;for(let i=0;i<4;i++){let m=box(floats,.262*sin(i*P/2),0,.262*cos(i*P/2),.104,.148,.139,white);m.rotation.y=i*P/2}}
  else if(kind==='air'){for(let j=0;j<13;j++)bubbles.push(dot(floats,.37*sin(j*3.9),0,.318*cos(j*1.9),.029+.012*(j%3),0xd7f5f9))}
  else if(kind==='rise'){dir(floats);floats.rotation.z=1.53}
  else{dir(floats);if(['kick','sweep','crawl','frog','swim'].includes(kind))for(let side of [-1,1]){let g=group(floats,-.136,.026,.112*side);rod(g,[0,0,0],[-.353,0,0],.026,white,.037);egg(g,-.373,0,0,.097,.039,.057,red);limbs.push(g)}}
  return u=>{water(u);if(tank){one.position.y=1.047;two.position.y=1.078;}floats.position.set(kind==='air'||kind==='rise'?.197:kind==='water'?-.663+1.366*u:-.663+1.902*u,kind==='rise'?-.804+u*.871:-.777+.035*sin(7*u),0);bubbles.forEach((o,j)=>{o.position.y=.037+((u*.892+j*.357)%1)*.96});
   limbs.forEach((g,j)=>{let sign=j?1:-1;g.rotation.y=sign*(kind==='frog'||kind==='sweep'?.158+.8*sin(P*u):.282);if(kind==='crawl')g.rotation.y+=P*2*u+j*P;if(kind==='kick'||kind==='swim')g.rotation.z=.281*sin(4*P*u+j*P)})}
 }

 if(sport==='san-tap'){
  fld(0xa9533d);line(two,-1.32,0,.051,1.31);for(let j of [-1,1])line(stage,0,.746*j,3.425,.03);
  let limits=mark(group(stage),'Vùng đích','Khu vực kết thúc hoặc chuyển hướng trong sa bàn.');
  function path(u){
   let f=kind==='fast'?u*u:u,x=-1.31+2.638*f,z=0,y=0;
   if(kind==='zig')z=.478*(2/P)*Math.asin(sin(3*P*u));
   if(kind==='slalom')z=.421*sin(tau*u);
   if(kind==='side')z=.537*(2*u-1);
   if(kind==='right'||kind==='left'){let s=kind==='right'?1:-1;x=u<.5?u*2.08-1.31:-.27+.56*sin((u-.5)*P);z=u<.5?0:s*.57*(1-cos((u-.5)*P))}
   if(kind==='back'){x=u<.333?u*4-1.31:u>.667?(1-u)*4-1.31:.02+.66*sin((u-.333)*3*P);z=u<.333?-.463:u>.667?.463:-.463*cos((u-.333)*3*P)}
   if(kind==='hurdle')y=.49*abs(sin(tau*u));
   if(kind==='far'||kind==='high')y=(kind==='far'?.689:1.286)*4*u*(1-u);
   return [x,L+.04+y,z]
  }
  for(let j=0;j<31;j++){let [x,y,z]=path(j/30);dot(stage,x,y-.021,z,.018,white)}
  let end=path(1);line(limits,end[0],end[2],.189,.343,0xc5d46b);
  if(['slalom','zig','hurdle'].includes(kind))for(let j of [-.65,.65]){
   if(kind==='hurdle')box(limits,j,-.764,0,.11,.195,.627,0xffbe45);else cone(limits,j,0)
  }
  if(kind==='high'){for(let z of [-.561,.561])rod(limits,[0,L,z],[0,.295,z],.031,steel);rod(limits,[0,.125,-.566],[0,.125,.566],.021,gold)}
  if(kind==='far')box(limits,1.241,-.867,0,.749,.03,1.192,light);
  dir(one);return u=>{let a=path(max(0,u-.01)),b=path(min(1,u+.01));one.position.set(...path(u));one.rotation.y=-Math.atan2(b[2]-a[2],b[0]-a[0])}
 }
 if(sport==='duong-bong'){
  let net=kind==='shuttle',goal=kind==='goal',hoop=kind==='hoop'||kind==='drive',sh=net||kind==='feather';
  fld(goal?green:sh?0x326c75:0xcb8e52);for(let j of [-1,1]){line(two,0,.791*j,3.201,.025);line(two,1.585*j,0,.026,1.593)}
  line(stage,0,0,.016,1.49);
  const m=mark(group(stage),hoop?'Vành rổ':net?'Lưới cầu lông':goal?'Khung thành':'Mốc đón',hoop?'Bóng cần lọt qua từ phía trên.':net?'Đường cầu cần vượt qua mép lưới.':goal?'Cổng giới hạn bởi cột và xà ngang.':'Dùng để ước lượng hướng hoặc độ cao khi quan sát.');
  if(net){
   for(let z of [-.843,.843])rod(m,[0,L,z],[0,.243,z],.031,white);
   for(let j=0;j<26;j++)rod(m,[0,-.15,j*.064-.8],[0,.214,j*.064-.8],.006,black);
   for(let j=0;j<=7;j++)rod(m,[0,j*.051-.15,-.826],[0,j*.051-.15,.826],j===7?.017:.006,j===7?white:black)
  }else if(hoop){
   rod(m,[1.592,L,0],[1.592,.703,0],.053,steel);rectPlate(m);
   function rectPlate(g){box(g,1.525,.542,0,.062,.611,1.032,white);for(let j of [-1,1])box(g,1.483,.515,.232*j,.012,.326,.024,red);for(let y of [.361,.666])box(g,1.483,y,0,.021,.024,.485,red)}
   let ringX=1.181;ring(m,ringX,.331,0,.263,.027,red).rotation.x=P/2;
   for(let j=0;j<12;j++){let h=j*P/6;for(let t of [-1,1])rod(m,[ringX+.257*cos(h),.31,.257*sin(h)],[ringX+.164*cos(h+.418*t),-.051,.164*sin(h+.418*t)],.006,white)}
  }else if(goal){
   for(let z of [-.565,.565]){rod(m,[1.124,L,z],[1.124,.047,z],.037,white);rod(m,[1.124,.047,z],[1.553,L,z],.026,steel)}
   rod(m,[1.124,.049,-.57],[1.124,.049,.57],.035,white);line(m,1.124,0,.039,1.154);
   for(let z=-.56;z<.57;z+=.079)rod(m,[1.135,.049,z],[1.565,L,z],.006,white)
  }else{cone(m,1.392,-.53);flag(m,1.392,L,-.53)}
  let rad=kind==='spin'?.53:hoop?.114:kind==='throw'?.091:.132;
  if(sh){
   dot(one,0,0,0,.065,kind==='feather'?0xe9672d:white);
   for(let j=0;j<10;j++){let h=j*P/5;rod(one,[.023*cos(h),.024,.023*sin(h)],[.122*cos(h),.319,.122*sin(h)],.009,white,.013);egg(one,.104*cos(h),.257,.104*sin(h),.038,.096,.034,j%2?white:0xcadcdc)}
   ring(one,0,.31,0,.121,.009,white).rotation.x=P/2
  }else{
   let sphere=dot(one,0,0,0,rad,grain(goal?'#f5f1da':'#cf6628',1));
   if(goal){for(let j=0;j<10;j++){let h=j*.628,r=.119,ay=j%2?.059:-.059;let o=cylinder(one,r*.91*cos(h),ay,r*.91*sin(h),.043,.011,black,.043,5);o.quaternion.setFromUnitVectors(v(0,1,0),o.position.clone().normalize())}}
   else for(let j=0;j<4;j++){let line=ring(one,0,0,0,rad,.021*rad,black);if(j===0)line.rotation.x=P/2;else line.rotation.y=j*P/3}
  }
  function path(u){
   let x=-1.339+2.603*u,y=L+rad,z=0;
   if(kind==='spin'){x=0;y=-.141}
   if(kind==='pass'||kind==='overhead'){y=(kind==='pass'?-.231:.38)+.187*4*u*(1-u)}
   if(kind==='bank')y+=.734*(2*abs(u-.5))*(2-2*abs(u-.5));
   if(kind==='toss'||kind==='movetoss'||kind==='feather'){if(kind!=='movetoss')x=.012;y=-.455+1.217*4*u*(1-u)}
   if(kind==='bounce'||kind==='cross'){let n=kind==='bounce'?2:3,q=(u*n+.5)%1;y+=.896*4*q*(1-q);if(kind==='cross')z=.466*cos(P*u*3)}
   if(kind==='throw')y+=.697*(1-u)+.899*4*u*(1-u);
   if(kind==='goal'){x=-1.272+2.61*u;z=(id%2?.54:-.51)*(1-u)}
   if(kind==='shuttle'){y=-.183+1.03*4*u*(1-u)}
   if(hoop){let f=kind==='drive'?.26:0,q=(u-f)/(1-f);x=move(-1.311,1.211,u);if(q<0){let h=(u/f+.5)%1;y+=.587*4*h*(1-h)}else{let v=q*1.118;y=.33+.779*(1-v)*(3.46*v-.65);x=move(-1.311,1.202,f+(1-f)*min(1,v))}}
   return [x,y,z]
  }
  if(kind!=='spin')for(let k=0;k<=24;k++)dot(stage,...path(k/24),.015,gold);
  return u=>{one.position.set(...path(u));if(sh){let a=path(max(0,u-.005)),b=path(min(1,u+.005));one.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0])+P/2}else one.rotation.z=kind==='goal'?-2.61*u/rad:kind==='spin'?-2.36*u:-3.323*u}
 }
}

throw Error("Unknown arts model "+d.model);

})()};