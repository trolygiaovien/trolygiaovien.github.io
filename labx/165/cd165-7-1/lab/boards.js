window.orig162=function(T,root,num){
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

function TN162(){
 function panel(k,x,y,z,w,d,h,c=light){let p=rounded(k,x,y,z,w,d,h,min(.077,w*.15,d*.15),c);p.rotation.x=-P/2;return p}
 function foot(k,x,y,z,w,d,h,c=dark){for(let a of [-1,1])for(let b of [-1,1])rod(k,[x+a*w/2,y,z+b*d/2],[x+a*w*.467,y+h,z+b*d*.467],.043,c,.053)}
 function page(k,w,d,c){panel(k,0,.014,0,w,d,.017,c);panel(k,0,.081,0,w,d,.017,c);panel(k,0,.046,0,w-.019,d-.026,.045,0xffeac5);box(k,-w/2,.048,0,.022,.077,d,c);for(let a of [-1,1])box(k,-w/2-.011,.049,a*d*.31,.009,.068,.021,brass)}
 function pot(k,x,y,z,s=1){let p=group(k,x,y,z);p.scale.setScalar(s);cylinder(p,0,.146,0,.143,.289,wood,.207);ring(p,0,.281,0,.201,.021,light).rotation.x=P/2;cylinder(p,0,.291,0,.182,.013,dark);V157.flora(p,0,.3,0,.568,18);batch(p);return p}
 function cup(k,x,y,z,c,s=1){let p=group(k,x,y,z);p.scale.setScalar(s);mesh(p,new T.LatheGeometry([[0,0],[.109,.001],[.13,.043],[.139,.291],[.123,.291],[.111,.053],[0,.03]].map(a=>new T.Vector2(...a)),36),c);ring(p,.14,.156,0,.079,.021,c);ring(p,0,.261,0,.139,.008,0xffecb8).rotation.x=P/2;return p}
 function pencil(k,x,y,z,c){let p=group(k,x,y,z);cylinder(p,0,.461,0,.036,.915,c,.036,6);cylinder(p,0,.97,0,.036,.11,light,.005,6);cylinder(p,0,1.018,0,.011,.034,0x292833,.001);cylinder(p,0,.052,0,.038,.059,steel);cylinder(p,0,.002,0,.036,.045,0xcf6b54);return p}
 return {panel,foot,page,pot,cup,pencil}
}
scenes[1]=function(){
 const {panel,foot,cup}=TN162(),table=group(set);panel(table,0,-.562,0,3.252,1.85,.119,wood);foot(table,0,-1.073,0,2.789,1.391,.475);
 const cloth=grain('#3b8793',1);panel(table,0,-.482,0,2.715,1.828,.015,cloth);
 for(let i of [-1,1])for(let j=0;j<3;j++)box(table,i*(1.235+j*.037),-.462,0,.014,.006,1.763,0xf2d394);
 const fruit=mark(group(set,-.684,-.459,-.152),'Đĩa quả','Chia phần cho cả nhà là một cách quan tâm đến người thân.');
 mesh(fruit,new T.LatheGeometry([[0,.025],[.294,.019],[.53,.083],[.613,.161],[.608,.19],[.479,.136],[.255,.074],[0,.074]].map(a=>new T.Vector2(...a)),58),mat(0xffefd3,.25));
 ring(fruit,0,.177,0,.608,.014,0x2f77a5).rotation.x=P/2;
 const apples=[];
 for(let i=0;i<6;i++){let k=group(fruit),a=i*tau/5;apples.push([k,i===5?0:.304*cos(a),i===5?0:.304*sin(a),i]);
 let coat=i%3===0?0xe8a51e:i%2?0xa9b836:0xc9412d;
 for(let s of [-1,1])egg(k,s*.041,.016,0,.139,.161,.158,coat);rod(k,[0,.127,0],[.029,.23,0],.015,dark,.01);leaf(k,.017,.194,0,.128,.06,1.183,a,0x367334)}
 const jar=mark(group(set,.658,-.454,-.449),'Bình nước','Người lớn có thể rót nước, em có thể giúp đặt cốc nhẹ lên bàn.');
 const glaze=mat(0x1d6577,.27);mesh(jar,new T.LatheGeometry([[0,0],[.223,.001],[.267,.054],[.281,.37],[.191,.748],[.168,.803],[.189,.837],[.162,.815],[.139,.742]].map(a=>new T.Vector2(...a)),46),glaze);
 tube(jar,[[.164,.713,0],[.413,.702,0],[.451,.447,0],[.269,.229,0]],.04,glaze);for(let h of [.127,.147,.166])ring(jar,0,h,0,.276,.009,0xd69d37).rotation.x=P/2;
 cylinder(jar,0,.856,0,.213,.062,light,.206);egg(jar,0,.924,0,.068,.048,.068,wood);
 const mugs=mark(group(set),'Ba chiếc cốc','Những chiếc cốc nhẹ đã được đặt ngay ngắn, xa mép bàn.');let arr=[0xb94033,0xf5a924,0x56703e].map(c=>cup(mugs,0,0,0,c,1.324));
 return u=>{apples.forEach(([k,x,z,i])=>{let a=i===5?ease(3.8*u):1;k.position.set(x-.425*(1-a),i===5?.21+.323*a+.513*sin(P*a):.265,z+.705*(1-a));k.rotation.y=i*.78+a});arr.forEach((k,i)=>{let a=ease((u-.201-i*.191)*2.544);k.position.set(.086+.478*i+.421*(1-a),-.46+.248*sin(a*P),.332+.355*(1-a));k.rotation.y=.17+.86*(1-a)})}
};
scenes[2]=function(){
 const {panel,foot,pot}=TN162();panel(set,0,-.999,0,3.409,1.653,.135,wood);
 const home=mark(group(set),'Mái ngói','Ngôi nhà mẫu có một tầng, mái ngói và hai phòng cạnh nhau.');let walls=grain('#e8c482',1);
 for(let x of [-1.45,0,1.45])box(home,x,-.306,-.095,.081,1.23,1.217,walls);
 box(home,0,-.305,-.7,2.891,1.238,.098,walls);box(home,0,.314,-.093,3.11,.091,1.38,dark);
 for(let s of [-1,1]){V157.patch(home,9,9,(a,b)=>[(a-.5)*3.065*(1-b),.347+.641*b,-.097+.631*s],light);
 for(let i=0;i<12;i++){let z=i*.13-.819;rod(home,[0,1.023,z],[1.643*s,.319,z],.087,i%3?0xb2442a:0xc45931,.089,12)}}
 rod(home,[0,1.041,-.86],[0,1.041,.682],.077,0x7c3224);
 const living=mark(group(set,-.753,-.915,-.229),'Phòng khách','Ghế dài và bàn nhỏ là nơi người nhà ngồi trò chuyện, đón khách.');
 rounded(living,0,.357,-.207,1.004,.52,.184,.107,0x17645f);rounded(living,0,.189,.017,1.061,.222,.558,.08,0x2c8b81);
 for(let s of [-1,1])rounded(living,s*.47,.314,.037,.142,.293,.566,.062,0x29786e);
 panel(living,0,.229,.614,.688,.307,.058);foot(living,0,0,.614,.526,.167,.195);pot(living,0,.26,.607,.413);
 const bedroom=mark(group(set,.739,-.91,-.056),'Phòng ngủ','Giường có gối ở đầu nằm và chăn phủ ở cuối giường.');
 panel(bedroom,0,.187,0,.864,1.001,.268,wood);panel(bedroom,0,.366,0,.866,1.01,.15,0xfff0d7);
 panel(bedroom,0,.472,-.31,.581,.29,.092,0xfffaf0);panel(bedroom,0,.474,.203,.871,.599,.082,grain('#6ea8c3',1));
 for(let i=0;i<4;i++)box(bedroom,0,.528,.109+.09*i,.838,.006,.019,0xf4ebbf);
 const doors=[];for(let s of [-1,1]){
  let k=group(set,s*1.49,-.303,.56);doors.push([k,s]);let x=-s*.732;
  rounded(k,x,0,0,1.452,1.188,.064,.038,0xf0d594);
  rounded(k,x,.113,.051,.826,.523,.032,.051,wood);box(k,x,.115,.079,.747,.445,.036,0x609ca9);
  box(k,x,.114,.109,.037,.449,.045,light);box(k,x,.114,.109,.767,.036,.039,light);box(k,x,-.173,.123,.94,.047,.193,wood);
  for(let i=0;i<4;i++)V157.flower(k,x-.32+.203*i,-.1,.183,.085,i%2?0xfef0ca:0xcf4c42)
 }
 return u=>{for(let [k,s]of doors){let a=ease((u-(s+1)*.145)*1.456);k.rotation.y=s*1.61*a}}
};
scenes[3]=function(){
 const {panel,page,pot}=TN162(),shelf=mark(group(set,-.422,-1.061,-.363),'Giá sách','Các quyển sách xếp cạnh nhau, gáy quay ra ngoài để dễ tìm.');
 const ivory=grain('#f1d49b',1);for(let y of [.114,.839,1.619])panel(shelf,0,y,0,2.146,.796,.09,ivory);
 for(let s of [-1,1])rounded(shelf,1.012*s,.855,0,.106,1.548,.776,.039,wood);box(shelf,0,.836,-.351,1.951,1.456,.061,dark);
 pot(shelf,-.693,1.678,0,.606);
 const books=mark(group(set),'Ba quyển vở','Cất vở thẳng nếp giúp vở không bị quăn góc.');const moving=[];
 for(let i=0;i<9;i++){let k=group(i<3?books:set);page(k,.511,.401,[0xa7362f,0xe1a428,0x3d8497,0x6c7744][i%4]);
 if(i<3)moving.push([k,i]);else{k.rotation.set(P/2,0,P/2,'YXZ');k.position.set(-1.595+.12*i,.034,-.307)}}
 const bin=mark(group(set,.893,-1.061,.16),'Hộp đồ chơi','Xếp khối gỗ vào hộp để đồ chơi không vương trên lối đi.');
 panel(bin,0,.072,0,.931,.749,.089,wood);for(let s of [-1,1]){rounded(bin,0,.234,.347*s,.936,.319,.061,.061,0x26787a);box(bin,s*.437,.241,0,.058,.289,.66,0x205f67)}rounded(bin,0,.286,.384,.28,.069,.012,.034,0x16414a);
 let toys=[];for(let i=0;i<5;i++){let t=group(set);toys.push([t,i]);rounded(t,0,0,0,.237,.232,.241,.033,[0xe26843,0xe1b02c,0x4279a3,0x7fa140,0xd14c35][i]);egg(t,0,0,.133,.062,.062,.008,0xffe5ad)}
 return u=>{for(let [k,i]of moving){let a=ease((u-.066*i)*2.19);k.rotation.set(P*.5*a,0,P*.5*a,'YXZ');k.position.set(-1.108+i*.034+.653*a,-1.051+i*.096+(.034+1.051-i*.096)*a+.421*sin(P*a),.607-.891*a);k.position.x+=i*.085*a}
 for(let [k,i]of toys){let a=ease((u-.321-i*.065)*2.39);k.position.set(-.591+.373*i+a*(1.272+(i%3)*.229-.373*i),-.941+(.145+.232*Math.floor(i/3))*a+.783*sin(P*a),.742-a*(.683-.139*(i%2)));k.rotation.y=(1-a)*i*.57}
 bin.position.x=.917-1.025*ease((u-.82)*5.5556);
 let slide=1.025*ease((u-.82)*5.5556);bin.position.z=.16-.446*slide;for(let [k]of toys){k.position.x-=slide;k.position.z-=.446*slide}}
};

scenes[4]=function(){
 const {panel}=TN162(),pad=group(set);panel(pad,-.818,-1.004,-.124,1.832,1.758,.121,grain('#5c9095',1));
 const iron=mark(group(set,-.693,-.924,0),'Bàn là','Mặt đế có thể còn nóng dù người lớn vừa rút điện. Em đứng xa và nhờ người lớn cất.');
 const arc=new T.Shape();arc.moveTo(.568,-.395);arc.bezierCurveTo(-.27,-.387,-.625,-.205,-.788,0);arc.bezierCurveTo(-.625,.205,-.27,.387,.568,.395);arc.quadraticCurveTo(.665,.011,.568,-.395);
 for(let [h,d,c,s]of [[.033,.061,steel,1],[.134,.127,0x17394f,.986],[.262,.116,0x21788b,.879]]){let o=mesh(iron,new T.ExtrudeGeometry(arc,{depth:d,bevelSize:.018,bevelThickness:.021,bevelSegments:3}),c,0,h,0);o.rotation.x=-P/2;o.scale.set(s,s,1)}
 tube(iron,[[-.457,.324,0],[-.264,.615,0],[.383,.637,0],[.479,.563,0],[.473,.251,0]],.103,0xf3ece0);
 cylinder(iron,.061,.421,0,.151,.083,dark);for(let j=0;j<15;j++)bud(iron,.061+.142*cos(tau*j/15),.45,.142*sin(tau*j/15),.009,.016,.009,light);batch(iron);
 // The heel is flat and has two non-slip contact strips. The lead exits on the side.
 rounded(iron,.649,.344,0,.693,.622,.052,.083,0x204753).rotation.y=P/2;
 for(let s of [-1,1])box(iron,.692,.344,s*.263,.021,.512,.081,0x192e32);
 tube(iron,[[.501,.402,-.075],[.553,.391,-.263],[.553,.277,-.455],[.368,.131,-.466],[.142,.108,-.451]],.023,0x394041);
 const cloth=mark(group(set,-.736,-.843,.026),'Khăn vải','Em có thể giúp gấp khăn sạch, nguội ở chỗ khác, xa nơi là đồ.');
 const towel=grain('#d77f3a',1);for(let j=0;j<3;j++)panel(cloth,0,j*.078,0,.931,.702,.059,towel);
 for(let j=0;j<3;j++)box(cloth,.274+.056*j,.193,0,.021,.008,.667,0xffda80);
 const tool=mark(group(set,.904,-1.012,.016),'Kéo thủ công','Hai lưỡi kéo có thể làm đứt tay. Dùng kéo phù hợp khi có người lớn hướng dẫn.');
 tool.rotation.y=-.339;let arms=[];
 for(let s of [-1,1]){let k=group(tool,0,.017*s,0);arms.push([s,k]);let cutting=new T.Shape();cutting.moveTo(-.043,-.076);cutting.lineTo(.614,-.034);cutting.quadraticCurveTo(.731,-.028,.713,.024);cutting.lineTo(0,.053);cutting.lineTo(-.351,.048);cutting.lineTo(-.35,-.031);
 let blade=mesh(k,new T.ExtrudeGeometry(cutting,{depth:.022,bevelSize:.007,bevelThickness:.005}),steel);blade.rotation.x=P/2;
 rod(k,[-.109,0,0],[-.36,0,s*.175],.061,0x267278);let r=ring(k,-.493,0,s*.178,.163,.046,0x246f79);r.rotation.x=P/2;r.scale.x=1.222}
 cylinder(tool,0,.043,0,.054,.097,brass);box(tool,0,.095,0,.077,.006,.012,dark).rotation.y=.84;
 return u=>{const lift=ease(3*u),away=ease(3*u-1),fold=ease(3*u-2);
 for(let [s,k]of arms)k.rotation.y=s*(.492-.47*lift);tool.position.set(.917+.04*lift,-1.0022+.104*sin(P*lift),-.242-.247*lift);
 const angle=away*P/2,floor=-.9355;
 iron.position.set(-.818-.473*away,floor+.7025*sin(angle)-.012*cos(angle)+.119*sin(P*away),.216-.655*away);iron.rotation.z=-angle;
 cloth.position.set(1.111-.395*fold,-1.0415+.183*sin(P*fold),.726-.139*fold);cloth.rotation.y=-.119*(1-fold)}
};
scenes[5]=function(){
 const {panel,cup,pot,foot}=TN162();
 panel(set,0,-.994,0,3.474,1.881,.124,grain('#cfac80'));
 const sleep=mark(group(set,-.927,-.918,-.168),'Chỗ ngủ','Đặt gối ở đầu giường để người nhà nghỉ ngơi.');
 panel(sleep,0,.228,0,1.241,1.387,.224,wood);panel(sleep,0,.388,0,1.226,1.383,.15,0xffedcf);rounded(sleep,0,.458,-.694,1.284,.904,.084,.134,dark);
 for(let i of [-1,1]){cylinder(sleep,.604*i,.54,-.676,.052,1.088,wood);egg(sleep,.604*i,1.119,-.676,.083,.077,.083,light)}
 const blanket=group(sleep,0,.493,.172);panel(blanket,0,0,0,1.262,.847,.081,grain('#4e859f',1));for(let i=0;i<8;i++)box(blanket,-.519+i*.146,.051,0,.024,.006,.813,i%2?0xb8d0ce:0xedc57f);
 const pillow=mark(group(set),'Gối mềm','Gối và chăn cần được giữ sạch, gọn. Em có thể tự đặt lại gối.');
 panel(pillow,0,0,0,.863,.366,.164,grain('#fff0cb',1));for(let s of [-1,1])tube(pillow,[[s*.299,.091,-.169],[s*.302,.098,0],[s*.299,.091,.169]],.013,0xd99244);
 const eat=mark(group(set,.801,-.92,-.198),'Bàn ăn','Bát và cốc được đặt trên bàn sạch để chuẩn bị cho bữa ăn.');
 panel(eat,0,.657,0,1.422,1.055,.094,light);foot(eat,0,0,0,1.199,.877,.618);pot(eat,.402,.722,-.256,.61);
 for(let s of [-1,1]){let k=group(eat,.296*s,.722,.119);mesh(k,new T.LatheGeometry([[0,0],[.104,0],[.122,.038],[.201,.118],[.214,.207],[.191,.207],[.178,.134],[.078,.063],[0,.053]].map(a=>new T.Vector2(...a))),0xffffe2);ring(k,0,.19,0,.213,.008,0x346796).rotation.x=P/2}
 const mug=cup(set,0,0,0,0xb9492d,1.248);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);pillow.position.set(.448-1.397*a,-.807+.463*a+.607*sin(a*P),.652-1.274*a);pillow.rotation.y=-.242*(1-a);
 mug.position.set(.999-.587*b,-.916+.714*b+.307*sin(P*b),.636-1.076*b);blanket.rotation.y=.288*(1-c);blanket.position.z=.214+.124*(1-c)}
};
scenes[6]=function(){
 const {panel,foot,page,pot}=TN162();panel(set,0,-1.015,0,3.478,1.943,.093,light);
 const blackboard=mark(group(set,-.204,.334,-.737),'Bảng lớp','Thầy cô viết lên bảng để cả lớp cùng xem. Giữ mặt bảng sạch để dễ đọc.');
 rounded(blackboard,0,0,0,2.767,1.237,.118,.077,wood);rounded(blackboard,0,0,.069,2.617,1.089,.033,.038,grain('#215047',1));
 for(let s of [-1,1])rod(blackboard,[s*1.05,-1.285,-.04],[s*1.05,-.5,-.04],.051,dark);panel(blackboard,0,-.588,.138,2.69,.24,.048,wood);
 const chalk=group(blackboard);for(let i=0;i<3;i++){let x=-.914+i*.869;badge(chalk,x,0,.095,.633,.514,['a','b','c'][i],'#fff3d7','#215047',.911)}
 const eraser=mark(group(blackboard),'Dụng cụ lau bảng','Em có thể giúp lau phần bảng vừa tầm khi cô giáo nhờ. Không trèo lên ghế.');
 rounded(eraser,0,0,.144,.342,.556,.074,.045,dark);rounded(eraser,0,0,.198,.36,.568,.048,.048,0xe4af56);
 const desk=mark(group(set,.07,-.96,.263),'Bàn học','Đặt sách vở gọn trên bàn và cất ghế sau khi học.');
 panel(desk,0,.608,0,1.752,.632,.096,light);foot(desk,0,0,0,1.52,.467,.568);box(desk,0,.481,0,1.605,.162,.414,wood);
 for(let s of [-1,1]){let k=group(desk,s*.457,.682,0);page(k,.441,.367,s<0?0x3c7993:0xb64b37);k.rotation.y=.117*s}
 const chair=group(desk,0,0,.564);panel(chair,0,.312,0,.745,.431,.066,0x518990);foot(chair,0,0,0,.596,.336,.281);for(let s of [-1,1])rod(chair,[s*.293,.286,.159],[s*.293,.715,.212],.03,dark);rounded(chair,0,.664,.202,.721,.172,.059,.046,0x4e797b);
 pot(set,1.32,-.957,-.497,1.063);
 return u=>{let t=ease(u*.999);eraser.position.set(-1.109+2.254*t,.024*sin(16*u),0);eraser.rotation.z=.096*cos(u*11);chalk.children.forEach((o,i)=>{let a=ease((t-.019-.385*i)*5.03);o.scale.x=1-.999*a;o.position.x=-.914+i*.869+.264*a});chair.position.z=.598-.186*ease(3*u-2)}
};

scenes[7]=function(){
 const {panel,pot}=TN162();panel(set,0,-1.011,0,3.494,1.961,.116,grain('#ca955c'));
 const library=mark(group(set,-.801,-.927,-.454),'Thư viện','Em đọc, mượn và trả sách ở đây. Nhân viên thư viện có thể giúp em tìm sách.');
 const nurse=mark(group(set,.807,-.927,-.454),'Phòng y tế','Khi thấy mệt, em báo thầy cô để được người lớn đưa đến đây.');
 for(let [r,c,w]of [[library,0xd4bf8e,'Thư viện'],[nurse,0x86b6b8,'Y tế']]){
  rounded(r,0,.833,-.345,1.598,1.656,.096,.06,c);panel(r,0,1.653,.007,1.662,.919,.061,0x986037);
  for(let s of [-1,1])box(r,.771*s,.815,-.038,.056,1.645,.72,light);
  rounded(r,0,1.469,.359,1.413,.303,.061,.031,0x205566);badge(r,0,1.47,.409,1.386,.259,w,'#fff5d2','#205566',.678)
 }
 for(let j=0;j<4;j++)panel(library,0,.083+.397*j,-.037,1.428,.482,.052,wood);
 for(let j=0;j<3;j++)for(let i=0;i<11;i++){let h=.201+rand()*.123,x=-.622+i*.121,y=.114+.397*j;box(library,x,y+h*.5,-.025,.104,h,.325,[0x1e6880,0xd49127,0x9b4338,0x537337][(j+i)%4]);box(library,x,y+.065,.142,.077,.013,.013,0xf1d9a6)}
 batch(library);
 for(let i of [-1,1])for(let j of [-1,1])cylinder(nurse,i*.578,.195,.223+j*.253,.029,.387,steel);
 panel(nurse,0,.42,.208,1.32,.639,.12,0x426367);panel(nurse,0,.533,.208,1.283,.61,.11,0xe7f4ed);panel(nurse,.471,.628,.219,.261,.556,.084,0xfffcf3);
 rounded(nurse,0,.968,-.18,.826,.566,.192,.032,0xfcf0d4);for(let i=0;i<2;i++)box(nurse,0,.965,-.069,.096,.348,.019,0x3a8273).rotation.z=i*P/2;
 const cart=mark(group(set),'Xe chở sách','Đưa sách về đúng nơi để các bạn khác cùng đọc.');let wheels=[];
 for(let s of [-1,1]){let d=group(cart,.279*s,.092,.167);wheels.push(d);cylinder(d,0,0,0,.095,.062,dark).rotation.x=P/2;rod(d,[-.073,0,.032],[.073,0,.032],.009,brass);rod(cart,[s*.36,.125,0],[s*.36,.561,0],.019,steel)}
 for(let y of [.141,.452])panel(cart,0,y,0,.787,.392,.047,0x428c8a);for(let i=0;i<5;i++)box(cart,-.211+i*.104,.302,.019,.086,.246,.228,[0xc18f33,0xbb4738,0x355d81][i%3]);
 return u=>{cart.position.set(1.204-2.33*ease(u),-.954,.626);for(let d of wheels)d.rotation.z=24.52*ease(u)}
};
scenes[8]=function(){
 const {panel,pot}=TN162();panel(set,0,-1.005,0,3.522,1.944,.127,grain('#669783',1));
 const stairs=mark(group(set,-1.502,-.925,-.362),'Cầu thang','Đây là lối đi. Không chạy nhảy hoặc trượt trên tay vịn.');
 for(let i=0;i<5;i++){let h=.166*(i+1);box(stairs,.178*i,h*.5,0,.182,h,.915,light);box(stairs,.178*i,h,0,.188,.023,.933,wood)}
 for(let s of [-1,1]){for(let i=0;i<5;i++)rod(stairs,[.178*i,.167*(i+1),s*.411],[.178*i,.571+.167*i,s*.411],.018,steel);
 rod(stairs,[-.056,.519,s*.411],[.793,1.31,s*.411],.04,0x8f4226)}
 const court=mark(group(set,.53,-.921,.011),'Sân chơi','Chọn chỗ bằng phẳng, xa lối đi và chờ đến lượt mình chơi.');
 for(let s of [-1,1]){box(court,.969*s,0,0,.023,.006,1.63,0xfff3d8);box(court,0,0,s*.818,1.969,.007,.026,0xfff3d8);cylinder(court,0,.322,.612*s,.023,.656,dark);cylinder(court,0,.028,.612*s,.088,.046,steel)}
 for(let j=0;j<14;j++)rod(court,[0,.178,-.611+.094*j],[0,.637,-.611+.094*j],.006,0xefe3cc);for(let i=0;i<8;i++)rod(court,[0,.179+i*.066,-.614],[0,.179+i*.066,.614],i===7?.017:.006,0xfff6df);
 const racket=mark(group(set),'Vợt cầu lông','Trước khi vung vợt, nhìn quanh để không va vào bạn.');
 ring(racket,0,0,0,.254,.021,0xc0402c).scale.y=1.227;for(let i=-4;i<=4;i++){let d=.049*i,r=sqrt(.254**2-d*d);rod(racket,[d,-1.209*r,0],[d,1.209*r,0],.005,0xf5ddb0);rod(racket,[-r,d*1.21,0],[r,d*1.21,0],.005,0xffe6b4)}
 rod(racket,[0,-.305,0],[0,-.709,0],.018,steel);rod(racket,[0,-.514,0],[0,-.784,0],.034,dark,.043);
 const shuttle=mark(group(set),'Quả cầu','Theo dõi quả cầu bay qua lưới. Dừng chơi nếu có người đi vào sân.');
 egg(shuttle,0,-.042,0,.058,.068,.058,0xffecbc);ring(shuttle,0,.004,0,.051,.012,0xba3f24).rotation.x=P/2;
 for(let i=0;i<13;i++){let k=group(shuttle);k.rotation.y=tau*i/13;rod(k,[.039,.003,0],[.128,.218,0],.005,0xfff3e4);egg(k,.113,.177,0,.011,.083,.038,0xfdf7d3).rotation.z=-.372}
 return u=>{let a=ease((u-.207)*1.274);shuttle.position.set(-.163+1.494*a,-.331+.883*sin(P*a)-.474*a,.09+.2*a);shuttle.rotation.z=-.106+2.002*sin(P*a);
 racket.position.set(-.192-.041*a,-.285+.146*sin(6*u),.332);racket.rotation.set(-.25,.474,-1.28-.848*ease(u*2.73))}
};
scenes[9]=function(){
 const {pencil,panel}=TN162();panel(set,0,-1.016,0,3.395,1.648,.101,light);
 const core=mark(group(set,-.484,-.946,.06),'Ống giấy','Chọn lõi giấy sạch và khô. Nhờ người lớn chuẩn bị phần cần cắt.');
 const card=grain('#bd9161',1);mesh(core,new T.LatheGeometry([[.382,0],[.382,.96],[.339,.96],[.339,.032],[.382,.032]].map(a=>new T.Vector2(...a)),46),card);cylinder(core,0,.027,0,.474,.057,wood);
 const wrap=mark(group(core),'Giấy trang trí','Bọc một lớp giấy màu bên ngoài, giữ miệng ống thông thoáng.');
 const paper=texture((a,n)=>{a.fillStyle='#247989';a.fillRect(0,0,n,n);for(let y of [18,440]){a.fillStyle='#f8be4c';a.fillRect(0,y,n,41)}for(let j=0;j<3;j++)for(let i=0;i<7;i++){a.beginPath();a.arc(i*79+j%2*31,133+j*119,25,0,tau);a.fillStyle=j%2?'#e79944':'#fff6c8';a.fill()}});
 const sleeve=V157.patch(wrap,64,10,(a,b)=>[.385*cos(a*tau),.068+.889*b,.385*sin(a*tau)],paper);
 const pens=mark(group(set),'Bút chì màu','Cất bút gọn vào ống, để đầu nhọn quay xuống.');const items=[];
 for(let j=0;j<7;j++)items.push(pencil(pens,0,0,0,[0xc63c2e,0xefae30,0x477340,0x174e92,0x854286,0x458e8d,0xdf7733][j]));
 const glue=mark(group(set,1.088,-.945,-.302),'Hồ dán','Dùng hồ dán dành cho học sinh và đậy nắp khi xong.');
 cylinder(glue,0,.318,0,.168,.633,0xf9efd5);cylinder(glue,0,.321,0,.171,.379,0xd77e29);cylinder(glue,0,.686,0,.185,.204,0xbe422b);
 for(let i=0;i<18;i++)rod(glue,[.185*cos(i*tau/18),.604,.185*sin(i*tau/18)],[.185*cos(i*tau/18),.774,.185*sin(i*tau/18)],.006,0x923b26);
 return u=>{let f=.063+.937*ease(2.83*u),p=sleeve.geometry.attributes.position;for(let j=0;j<=10;j++)for(let i=0;i<=64;i++){let a=tau*f*i/64-.21;p.setXYZ(j*65+i,.387*cos(a),.067+.0889*j,.387*sin(a))}p.needsUpdate=true;sleeve.geometry.computeVertexNormals();sleeve.geometry.computeBoundingBox();sleeve.geometry.computeBoundingSphere();
 items.forEach((k,i)=>{let a=ease((u-.28-.054*i)*2.507),q=i*2.4;let x=.257+.127*i;k.position.set(x+(-.486+.221*cos(q)-x)*a,-.905+1.411*a+.708*sin(P*a),.711-.606*a+.18*a*sin(q));k.rotation.set(-1.568-1.57*a+.141*a*sin(q),0,.185*a*cos(q));k.scale.setScalar(1.308+.061*cos(q))})}
};


const H162=(()=>{
 function car(g,col){
  const wheels=[],glass=mat(0x234152,.18,.29);
  rounded(g,0,.246,0,1.071,.236,.437,.091,col);rounded(g,-.065,.398,0,.664,.257,.39,.095,col);
  for(let s of [-1,1]){
   rounded(g,.092,.429,.199*s,.253,.136,.011,.032,glass);rounded(g,-.219,.429,.199*s,.264,.136,.011,.032,glass);
   for(let j of [-1,1]){
    let w=group(g,.342*j,.137,s*.211);wheels.push(w);
    ring(w,0,0,0,.099,.039,0x28272a);rod(w,[0,0,-.042],[0,0,.042],.081,steel);
    for(let k=0;k<5;k++){let t=k*tau/5;box(w,.041*cos(t),.041*sin(t),.044*s,.049,.012,.008,0xb7c7c6).rotation.z=t}
    egg(g,j*.524,.271,s*.152,.021,.038,.058,j>0?0xffdf86:0xb22d20)
   }
   box(g,-.061+.33*s,.423,0,.019,.135,.342,glass)
  }
  rounded(g,.537,.186,0,.032,.049,.363,.014,steel);
  return d=>wheels.forEach(w=>w.rotation.z=-d/.138)
 }
 function tree(g,x,y,z,h){
  let o=group(g,x,y,z);o.scale.setScalar(h);
  branch(o,[0,0,0],[.018,.81,0],.07,dark);
  for(let i=0;i<6;i++){let t=i*2.4,X=.217*cos(t),Y=.651+.055*i,Z=.181*sin(t);branch(o,[0,.342+i*.035,0],[X,Y,Z],.035);for(let j=0;j<7;j++)bud(o,X+.092*cos(j*2.4),Y+.067*sin(4*j+i),Z+.097*sin(j*2.4),.137,.154,.136,foliage[(j+i)%4])}
  batch(o)
 }
 function person(g,h,col,cap){
  let head=group(g,0,.832,0),arms=[],legs=[],skin=mat(0xd49364,.77);g.scale.setScalar(h);
  cylinder(g,0,.529,0,.147,.331,col,.108);egg(g,0,.677,0,.139,.055,.084,col);cylinder(g,0,.721,0,.051,.083,skin);
  egg(head,0,.028,0,.148,.166,.141,skin);egg(head,0,.089,-.023,.153,.123,.149,0x362720);egg(head,0,.016,.134,.022,.021,.013,skin);
  tube(head,[[-.03,-.025,.13],[0,-.033,.133],[.03,-.025,.13]],.005,0x803929);
  for(let s of [-1,1]){
   egg(head,s*.14,.035,0,.024,.032,.022,skin);egg(head,s*.057,.05,.129,.014,.019,.009,0x21212b);bud(head,s*.054,.056,.136,.004,.005,.003,0xffffff);
   let a=group(g,s*.122,.655,.003);arms.push(a);rod(a,[0,0,0],[s*.033,-.141,.026],.047,col,.042);rod(a,[s*.033,-.141,.026],[s*.042,-.249,.065],.036,skin,.029);egg(a,s*.042,-.258,.068,.034,.044,.034,skin);
   let l=group(g,s*.071,.396,0);legs.push(l);rod(l,[0,0,0],[0,-.335,0],.065,0x263c59,.049);egg(l,0,-.343,.029,.062,.049,.096,0x302f39);egg(l,0,-.371,.029,.064,.021,.097,0xe6d7b6)
  }
  if(cap){egg(head,0,.141,0,.173,.107,.156,cap);egg(head,0,.107,.056,.19,.019,.179,cap);box(head,0,.198,0,.032,.092,.227,cap)}
  return {head,arms,legs,walk:(t,k=1)=>{for(let s of [0,1]){legs[s].rotation.x=k*.552*sin(t+P*s);arms[s].rotation.x=k*.392*sin(t+P*(1-s))}}}
 }
 return {tree,person,car}
})();
scenes[10]=function(){
 const village=mark(group(set),'Nhà mái ngói','Trước ngôi nhà thấp có một khoảng ruộng.'),rice=mark(group(set),'Ruộng lúa','Lúa mọc thành hàng. Người nông dân chăm lúa trên đồng.'),city=mark(group(set),'Nhà cao tầng','Nhiều tầng có cửa sổ xếp thành hàng.'),car=mark(group(set),'Ô tô','Ô tô đang đi trên đường phố.');
 V157.base(set,grain('#8aa74d',1));let roof=grain('#b35034'),wall=grain('#f4d599',1),sky=mat(0x39758b,.23,.18);
 let house=group(village,-1.03,-.868,-.488);house.rotation.y=.143;
 box(house,0,.298,0,.914,.596,.567,wall);box(house,0,.245,.286,.192,.443,.026,dark);
 for(let s of [-1,1]){box(house,.308*s,.34,.292,.177,.201,.024,0x246958);box(house,0,.711,s*.179,1.055,.038,.441,roof).rotation.x=.583*s;
  for(let j=0;j<19;j++)rod(house,[-.504+.056*j,.851,0],[-.504+.056*j,.597,s*.362],.018,roof)}
 H162.tree(village,-.322,-.87,-.46,.932);
 let stalks=[];for(let i=0;i<8;i++){let g=group(rice,-1.526+i*.195,-.861,.072);stalks.push(g);
  for(let k=0;k<5;k++){let z=.161*k,h=.221+.094*rand();for(let s of [-1,1])leaf(g,0,0,z,h,.064,.515,s*1.62,0x729133);
   rod(g,[0,0,z],[0,h,z],.008,0x938f26);for(let j=0;j<6;j++)bud(g,j*.014,h+.028*sin(P*j/5)-j*j*.002,z,.015,.029,.014,0xf4bb3c).rotation.z=.83-j*.112}
  batch(g)}
 for(let [x,h,w,c] of [[.471,1.34,.681,0xe7a96d],[1.193,1.869,.638,0xcacfbf]]){
  let f=group(city,x,-.855,-.453);box(f,0,h/2,0,w,h,.614,c);box(f,0,h,0,w+.062,.068,.663,0x596e75);
  for(let i=0;i<Math.floor((h-.251)/.246);i++)for(let j=-1;j<2;j++){box(f,.184*j,.449+.246*i,.312,.134,.155,.014,sky);box(f,.184*j,.367+.246*i,.336,.157,.016,.067,0xf9edcc)}
  box(f,0,.141,.313,.251,.298,.021,sky);for(let j=0;j<4;j++)box(f,w*.506,.488+.216*j,0,.019,.13,.314,sky);batch(f)
 }
 box(set,.852,-.84,.441,1.638,.061,.824,grain('#555f62',1));for(let i=0;i<5;i++)box(set,.227+i*.323,-.806,.443,.152,.008,.024,0xfaf1c7);
 let vehicle=group(car);vehicle.scale.setScalar(.555);let wheel=H162.car(vehicle,0xc94229);
 return u=>{let d=.936*u;vehicle.position.set(.368+d,-.808,.639);wheel(d/.555);stalks.forEach((o,i)=>o.rotation.z=-.208+.148*sin(8*u-.773*i))}
};
scenes[11]=function(){
 const block=mark(group(set),'Tường gạch','Người thợ xếp gạch, xây tường để làm nhà.'),crane=mark(group(set),'Cần cẩu','Cần cẩu giúp nâng vật nặng trên công trường.'),worker=mark(group(set),'Chú công nhân','Chú đội mũ bảo hộ, đứng ngoài chỗ cẩu đang hạ hàng.'),load=mark(group(set),'Kiện gạch','Những viên gạch được xếp trên một tấm kê để vận chuyển.');
 V157.base(set,grain('#bc995f',1));let brick=grain('#b65837',1),sand=grain('#d88650',1),yellow=mat(0xeca823,.5,.08),metal=mat(0x455864,.43,.37);
 for(let j=0;j<6;j++)for(let i=0;i<5;i++)rounded(block,-1.478+.262*i+.117*(j%2),-.769+j*.152,-.521,.233,.121,.199,.018,(j+i)%3?brick:sand);
 for(let j=1;j<6;j++)box(block,-.881,-.849+.152*j,-.52,1.306,.018,.181,0xc3b5a2);
 let tower=group(crane,1.245,-.861,-.176);rounded(tower,0,.09,0,.565,.187,.579,.041,metal);
 for(let s of [-1,1])for(let j of [-1,1])rod(tower,[.137*s,.146,.137*j],[.137*s,1.713,.137*j],.026,yellow);
 for(let j=0;j<5;j++)for(let s of [-1,1])rod(tower,[s*.134,.195+j*.292,.137],[-s*.134,.486+j*.292,.137],.016,yellow);
 let girder=group(tower,0,1.657,.287);for(let y of [0,.212])box(girder,-.65,y,0,2.091,.046,.149,yellow);
 for(let j=0;j<9;j++)rod(girder,[-1.695+.228*j,.216*(j%2),0],[-1.467+.228*j,.216*(1-j%2),0],.019,yellow);
 rounded(tower,0,1.375,0,.445,.341,.416,.035,yellow);rounded(tower,0,1.4,.213,.381,.21,.016,.021,0x2d5061);
 let man=group(worker,-1.076,-.866,.458);man.rotation.y=.449;let p=H162.person(man,1.201,0xe37b21,0xf2b331);
 for(let y of [.475,.579])cylinder(man,0,y,0,.145-(y-.475)*.11,.027,0xffdb70);
 let cart=group(crane);rounded(cart,0,0,0,.293,.114,.251,.025,metal);let line=cylinder(crane,0,0,0,.011,1,metal);
 box(load,0,.042,0,.781,.082,.479,wood);
 for(let j=0;j<2;j++)for(let i=-1;i<2;i++)for(let k of [-1,1])box(load,.23*i,.152+j*.118,.101*k,.22,.111,.188,j?brick:sand);
 for(let j of [-1,1])for(let k of [-1,1])rod(load,[.352*j,.036,.201*k],[0,.479,0],.009,metal);
 ring(load,0,.52,0,.048,.012,steel);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2),x=.618-.573*b,y=-.865+.841*(a-c);
  load.position.set(x,y,.111);cart.position.set(x,.743,.111);line.position.set(x,(.692+y+.568)/2,.111);line.scale.y=.692-y-.568;p.head.rotation.y=.38+.253*b;p.head.rotation.x=-.228*(a-c);p.arms[1].rotation.x=-.18-.817*(a-c)}
};
scenes[12]=function(){
 const leaves=mark(group(set),'Lá dong','Lá rộng, xanh, dùng để gói bánh chưng.'),filling=mark(group(set),'Gạo và nhân bánh','Gạo nếp bọc lấy phần nhân đậu xanh và thịt.'),ties=mark(group(set),'Lạt buộc bánh','Lạt giúp giữ chặt lá quanh bánh.'),flowers=mark(group(set),'Cành đào','Nhiều gia đình trang trí nhà bằng hoa đào khi Tết đến.');
 V157.base(set,grain('#ad7544'),-.91,2.04);let green=grain('#356c30'),pale=grain('#658834'),porcelain=mat(0x24716c,.23,.1);
 let center=group(set,-.4,-.848,.052);rounded(center,0,0,0,1.921,1.772,.052,.113,light).rotation.x=-P/2;
 for(let o of [leaves,filling,ties])o.position.set(-.4,-.804,.052);
 rounded(leaves,0,.154,0,1.037,1.044,.275,.053,green).rotation.x=-P/2;
 let flaps=[];
 for(let i=0;i<4;i++){
  let h=group(leaves);h.rotation.y=i*P/2;let g=group(h,0,.297,.513);flaps.push(g);
  V157.patch(g,26,25,(a,b)=>[(a-.5)*(1.04-.065*b),.024*sin(P*b)+b*.016,.782*b],i%2?green:pale);
  for(let j=-3;j<=3;j++)tube(g,Array.from({length:9},(_,k)=>[j*.133+.021*sin(k*.395),.027*sin(k*P/8)+k*.002+.003,k*.0977]),j===0?.007:.003,j===0?0xa1b04a:0x89a341)
 }
 rounded(filling,0,.3,0,.94,.943,.024,.042,0xfff1cb).rotation.x=-P/2;
 for(let i=0;i<361;i++){let x=rand()*.903-.451,z=rand()*.903-.451,r=max(abs(x),abs(z));let o=bud(filling,x,.322+.009*rand(),z,.024,.009,.012,r<.268?0xe9b634:0xfff6da);o.rotation.y=rand()*P}
 for(let j=0;j<5;j++)rounded(filling,-.136+j*.065,.342,.016*sin(j),.047,.187,.019,.016,j%2?0xcc855e:0xf1b99c).rotation.x=-P/2;
 batch(filling);
 let bands=[];for(let i=0;i<4;i++){let g=group(ties);bands.push(g);g.rotation.y=i*P/2;
  for(let [Y,Z,h,d]of [[.37,0,.009,1.081],[.184,.531,.363,.012],[.184,-.531,.363,.012]])box(g,.207,Y,Z,.044,h,d,0xf6d49c)}
 let vase=group(flowers,1.163,-.878,-.321);
 mesh(vase,new T.LatheGeometry([[.104,0],[.148,.044],[.224,.253],[.219,.369],[.111,.521],[.096,.619],[.141,.644],[.145,.676],[.104,.676]].map(a=>new T.Vector2(...a)),38),porcelain);
 for(let i=0;i<3;i++)ring(vase,0,.279+i*.031,0,.225,.006,brass).rotation.x=P/2;
 for(let j=0;j<6;j++){let end=[.401*cos(j*2.4),1.282+.551*rand(),.304*sin(j*2.4)];branch(vase,[0,.574,0],end,.022);
  for(let k=0;k<4;k++){let t=.531+.134*k,X=end[0]*t,Y=.57+(end[1]-.57)*t,Z=end[2]*t;let a=[X+.157*cos(k*3+j),Y+.074,Z+.111*sin(k+j)];branch(vase,[X,Y,Z],a,.009);V157.flower(vase,...a,.066,k%2?0xf18d9d:0xe2536c);leaf(vase,...a,.103,.043,.987,2.4*j)}}
 return u=>{flaps.forEach((o,i)=>{let t=ease(5*u-i*.751);o.rotation.x=-.801-2.34*t;o.position.y=.296+.058*t+.003*i});bands.forEach((o,i)=>{let f=ease((u-.666-i*.042)*5.1);o.scale.x=max(.001,f);o.visible=f>.001});filling.visible=u<.666}
};
scenes[13]=function(){
 const family=mark(group(set),'Hai người đi bộ','Bạn nhỏ nắm tay người lớn. Cả hai cùng quan sát trước khi sang đường.'),cross=mark(group(set),'Vạch qua đường','Các vạch trắng chỉ nơi người đi bộ sang đường.'),car=mark(group(set),'Xe đang tới','Xe phải dừng trước vạch dừng khi đèn chuyển đỏ.'),signal=mark(group(set),'Đèn cho người đi bộ','Hình người màu đỏ báo dừng. Khi hình người màu xanh sáng, vẫn cần quan sát trước khi đi.');
 V157.base(set,grain('#424e56',1));
 for(let k of [-1,1]){box(set,0,-.815,k*.79,3.352,.141,.365,0xb3b1a3);for(let j=0;j<13;j++)box(set,-1.533+.255*j,-.736,k*.79,.247,.022,.352,0xcccbbf)}
 for(let j=0;j<7;j++)box(cross,.448,-.871,-.533+j*.177,.779,.013,.093,0xfffbe8);
 box(set,-.089,-.871,0,.054,.014,1.192,0xfffbe8);
 let carbody=group(car);carbody.scale.setScalar(.816);let wheels=H162.car(carbody,0x236e95);
 cylinder(signal,1.338,-.083,-.791,.032,1.286,steel);cylinder(signal,1.338,-.697,-.791,.117,.078,steel);
 rounded(signal,1.338,.482,-.786,.414,.798,.183,.076,0x172936);let lights=[];
 for(let i=0;i<2;i++){
  let y=.668-.379*i,m=new T.MeshStandardMaterial({color:0x293938,emissive:i?0x16ce66:0xf72713});
  lights.push(m);rod(signal,[1.338,y,-.702],[1.338,y,-.676],.163,0x0d1821);let b=group(signal,1.338,y,-.64);
  egg(b,0,.091,0,.035,.035,.019,m);rod(b,[0,.043,0],[0,-.039,0],.022,m);
  for(let s of [-1,1]){rod(b,[0,-.028,0],[s*(i?.077:.029),-.117,0],.014,m);rod(b,[0,.041,0],[s*.066,i?.009*s:-.036,0],.012,m)}
 }
 let adult=group(family,.177,0,0),child=group(family,.591,0,0),p=H162.person(adult,1.051,0x24716e),q=H162.person(child,.721,0xe57d2c);
 p.arms[1].scale.y=1.194;q.arms[0].rotation.z=-1.54;
 let backpack=rounded(child,0,.533,-.133,.262,.298,.113,.046,0xa9392c);
 H162.tree(set,-1.283,-.731,-.791,.81);
 return u=>{let carF=ease(3.39*u),go=ease((u-.494)/.502),step=sin(go*P),t=tau*3.12*go;
  carbody.position.set(-1.251+.627*carF,-.872,.182);wheels(.627*carF/.816);lights.forEach((m,j)=>m.emissiveIntensity=(u>=.367)===(j===1)?1.23:.031);
  let y=-.726-.149*ease(go*9)+.149*ease((go-.881)*8.5);
  family.position.set(0,y+.013*abs(sin(t))*step,-.782+go*1.573);p.walk(t,step);q.walk(t,step);
  p.head.rotation.y=q.head.rotation.y=.83*sin(11*u)*(1-go);p.arms[1].rotation.set(-.073,0,.036);q.arms[0].rotation.set(-.182,0,-.837);
  q.arms[0].scale.y=.931}
};
scenes[14]=function(){
 const worker=mark(group(set),'Cô lao công','Cô quét và gom lá để lối đi sạch sẽ.'),broom=mark(group(set),'Chổi quét lá','Cán dài và bó chổi xoè rộng giúp gom lá khô.'),bin=mark(group(set),'Thùng rác','Bỏ rác đúng chỗ là một cách giúp người quét đường.'),park=mark(group(set),'Lối đi trong công viên','Em đi trên lối lát gạch, tránh giẫm lên cỏ và hoa.');
 V157.base(set,grain('#84a646',1));for(let j=0;j<4;j++)for(let i=0;i<10;i++)box(park,-1.483+i*.322,-.857,-.051+.26*j,.314,.056,.248,(i+j)%2?0xcaad83:0xd8ba91);
 H162.tree(park,-1.252,-.868,-.558,1.469);for(let i=0;i<13;i++){let x=-.935+.153*i;V157.flora(park,x,-.861,-.396,.172+.14*rand(),6);if(i%2===0)V157.flower(park,x,-.666,-.41,.077,i%3?0xf9ba35:0xf3785f)}batch(park);
 let seat=group(park,.374,-.868,-.606);for(let s of [-1,1]){rod(seat,[.376*s,0,0],[.376*s,.652,0],.027,steel);rod(seat,[.376*s,0,.258],[.376*s,.337,.258],.027,steel)}
 for(let j=0;j<3;j++){box(seat,0,.39+.091*j,.017,1.058,.073,.027,wood);box(seat,0,.311,.037+.089*j,1.058,.026,.081,wood)}
 bin.position.set(1.311,-.827,.11);let teal=mat(0x176456,.54);
 rounded(bin,0,.352,0,.482,.641,.389,.061,teal);rounded(bin,0,.68,0,.543,.078,.443,.038,0x399079);
 for(let s of [-1,1])rod(bin,[s*.205,.087,-.116],[s*.257,.087,-.116],.083,0x252c2c);
 rounded(bin,0,.499,.203,.328,.124,.019,.035,0x1b3032);for(let j=0;j<5;j++)box(bin,-.146+j*.073,.234,.202,.022,.212,.009,0x428f78);
 let person=H162.person(worker,1.419,0x27658b,0xf5a625);worker.position.set(-.551,-.819,.061);
 for(let y of [.434,.583])cylinder(worker,0,y,0,.147-.15*(y-.434),.032,0xfec334);
 broom.position.set(-.423,.034,.318);rod(broom,[0,.459,0],[0,-.665,0],.025,light);
 for(let i=-14;i<=14;i++){let q=i/14;rod(broom,[q*.043,-.536,.007*sin(i)],[q*.208,-.902+.052*q*q,.085+.011*cos(i)],.012,i%2?0x976233:0x664529,.009)}
 for(let j=0;j<4;j++)ring(broom,0,-.498-.02*j,0,.055,.009,0x8e3423).rotation.x=P/2;
 let litter=mark(group(set),'Lá rụng','Sau mỗi lượt quét, lá được gom dần về cùng một chỗ.'),bits=[];
 for(let i=0;i<31;i++){let x=-.604+rand()*.962,z=.281+rand()*.336;let o=leaf(litter,x,-.816,z,.087+.075*rand(),.081,1.521,tau*rand(),[0xe7a13c,0x9f5228,0xa17d26][i%3]);bits.push([o,x,z])}
 return u=>{let p=ease(.98*u),q=.5-.5*cos(6*P*u),x=-.531+.69*p+.168*q;
  broom.position.x=x;broom.position.y=.062+.072*max(0,-sin(6*P*u));broom.rotation.z=.079+.206*q;
  worker.position.x=-.667+.538*p;person.head.rotation.x=.346;person.head.rotation.y=.49;
  person.walk(p*P*4,.192);person.arms[0].rotation.set(-1.033,0,.724);person.arms[1].rotation.set(-.791,0,-.246+.296*q);
  for(let [o,X,Z]of bits){let f=ease((u-.197*(X+.61))*1.376);o.position.set(X*(1-f)+(.477+.112*sin(3*X+Z*69))*f,-.817+.026*f*(1+sin(X*66)),Z*(1-f)+(.432+.119*cos(Z*112))*f);o.rotation.x=1.532+.104*f*sin(35*X)}}
};
scenes[15]=function(){
 const roots=mark(group(set),'Rễ cây','Rễ bám trong đất. Mặt cắt giúp em nhìn thấy phần thường bị đất che.'),stem=mark(group(set),'Thân cây','Thân vươn lên từ gốc, mang các cành, lá, hoa và quả.'),leaves=mark(group(set),'Lá cà chua','Nhiều lá nhỏ có mép răng cưa mọc dọc theo một cuống chung.'),bloom=mark(group(set),'Hoa vàng','Hoa cà chua nhỏ, cánh màu vàng.'),fruit=mark(group(set),'Quả cà chua','Quả lớn dần, từ xanh chuyển sang đỏ khi chín.');
 let soil=grain('#724833',1),green=grain('#4a8635',1),lightGreen=grain('#72a037',1),base=grain('#b2613a',1),rootCol=0xf1ce94;
 V157.base(set,base,-.91,1.44);let {patch}=V157;
 for(let s of [1]){patch(set,42,15,(a,b)=>{let t=a*P;return [s*(.782+.276*b)*cos(t),-.884+.482*b,-(.489+.143*b)*sin(t)]},base);}
 patch(set,56,12,(a,b)=>[(2*a-1)*(.782+.276*b),-.882+.478*b,.002+.009*sin(37*a)*cos(13*b)],soil);
 patch(set,45,17,(a,b)=>[1.058*b*cos(a*P),-.398,-.632*b*sin(a*P)],soil);
 for(let j=0;j<65;j++){let x=(rand()-.5)*1.518,y=-.846+.391*rand();bud(set,x,y,.021,.019+rand()*.038,.012,.009,j%2?0x976445:0x583023)}
 batch(set);
 for(let j=0;j<13;j++){let s=j%2?1:-1,l=(.19+.536*rand())*s,y=.209+.197*rand(),k=[];for(let i=0;i<9;i++){let t=i/8;k.push([l*t+.028*sin(10*t+j)*t,-.378-y*sqrt(t)+.023*sin(7*t+j),.04])}tube(roots,k,.012,rootCol);
  for(let i of [2,4,6]){let [x,Y,z]=k[i];tube(roots,[[x,Y,z],[x+.062*s,Y-.045,z],[x+.148*s,Y-.075,z]],.005,rootCol)}}
 let stalk=group(stem,0,-.394,0),tops=group(leaves,0,-.394,0),shoot=group(bloom,0,-.394,0),cluster=group(fruit,0,-.394,0);
 const b=t=>[.067*sin(t*7),1.401*t,.041*cos(t*4)];tube(stalk,Array.from({length:22},(_,i)=>b(i/21)),.034,green);
 for(let j=0;j<9;j++){
  let t=.218+j*.088,a=j*2.4,x=(j%2?-.864:.797)*(1-.406*t),z=.356*sin(a),base=b(t);
  let pos=k=>[base[0]+k*x,base[1]+.19*k+.103*sin(k*P),base[2]+k*z];
  tube(stalk,Array.from({length:10},(_,k)=>pos(k/9)),.014,green);
  for(let i=1;i<=6;i++){let g=group(tops,...pos(.139*i));g.rotation.y=(x>0?1:-1)*P*.5+(i%2?.951:-.904);g.rotation.x=1.156+.163*i;
   patch(g,10,24,(a,t)=>[(a-.5)*.163*pow(sin(P*t),.72)*(1+.147*sin(t*P*11)),t*.286,.055*sin(P*t)-.057*abs(a-.5)],i%2?green:lightGreen);
   tube(g,[[0,0,0],[0,.145,.055],[0,.286,0]],.003,0xabb856)}
 }
 let tomatoes=[];
 for(let [x,y,z,r]of [[.416,.693,.293,.233],[.799,.85,.129,.196],[-.552,.498,.143,.211]]){
  let g=group(cluster,x,y,z),m=new T.MeshStandardMaterial({color:0x99b83c,roughness:.414});tomatoes.push([g,m]);
  tube(stalk,[b((y+.279)/1.4),[x*.746,y+.343,z*.776],[x,y+r*.66,z]],.017,green);
  egg(g,0,0,0,r,r*.894,r,m);for(let k=0;k<5;k++)leaf(g,0,.841*r,0,r*.71,r*.28,1.756,k*tau/5,0x37672d)
 }
 for(let j=0;j<5;j++){let x=-.321-.126*j,y=1.342-.064*j+.086*sin(j),z=.234;rod(shoot,b(.879),[x,y,z],.013,green);V157.flower(shoot,x,y,z,.099,0xfbd13a)}
 return u=>{let f=ease(u*1.76);for(let o of [stalk,tops,shoot,cluster])o.scale.set(.731+.269*f,.668+.332*f,.739+.261*f);
  shoot.scale.multiplyScalar(.989+.011*sin(12*u));tomatoes.forEach(([g,m],j)=>{let p=ease((u-.201-j*.037)*1.747);g.scale.setScalar(.117+.883*p);g.position.y=[.693,.85,.498][j]+(1-p)*.143;m.color.set(0x81a333).lerp(new T.Color(0xd83f20),ease((u-.537-j*.039)*2.65))})}
};
scenes[16]=function(){
 const pot=mark(group(set),'Chậu trồng cây','Đất trong chậu giữ nước cho cây. Lỗ thoát ở đáy giúp nước thừa chảy ra.'),flower=mark(group(set),'Cây hoa','Thân và lá được nâng đỡ nhẹ nhàng, không bẻ cành hay ngắt hoa.'),can=mark(group(set),'Bình tưới','Đầu vòi có nhiều lỗ nhỏ để nước rơi nhẹ.'),soil=mark(group(set),'Đất quanh gốc','Tưới nhẹ vào đất quanh gốc, dừng khi đất đủ ẩm.');
 V157.base(set,grain('#b3905b'),-.91,1.84);
 let clay=grain('#b95d39',1),green=grain('#427537',1),earth=grain('#a47044',1),teal=mat(0x297f83,.32,.19);
 function turn(g,pts,c){return mesh(g,new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),54),c)}
 pot.position.set(-.638,-.867,.002);
 turn(pot,[[.259,0],[.422,.011],[.547,.551],[.592,.556],[.595,.654],[.516,.67],[.503,.493],[.406,.047]],clay);
 for(let j of [.12,.492,.611])ring(pot,0,j,0,j>.55?.595:.423+j*.23,.011,0xe9b879).rotation.x=P/2;
 for(let j=0;j<17;j++){let t=j*tau/17;bud(pot,.487*cos(t),.329,.487*sin(t),.036,.057,.036,0xefbe77)}batch(pot);
 egg(soil,-.638,-.265,.002,.529,.111,.522,earth);let plants=[];
 for(let j=0;j<4;j++){
  let s=group(flower,-.823+.213*cos(2.4*j),-.201,.186*sin(2.4*j)),h=.773+.103*j;
  plants.push(s);tube(s,[[0,0,0],[.034,h*.46,.043],[.036,h,0]],.014,green);
  for(let k=0;k<8;k++)leaf(s,0,.059+k*.061,0,.255,.142,.788+rand()*.854,k*2.4,green);
  let top=group(s,.036,h,0);top.rotation.x=-.494;
  for(let k=0;k<14;k++){let t=tau*k/14;egg(top,.103*cos(t),.103*sin(t),0,.097,.034,.025,j%2?0xffb329:0xf6df83).rotation.z=t}
  egg(top,0,0,.024,.073,.073,.033,0x8b4c21);for(let k=0;k<14;k++)bud(top,.047*cos(k*2.4),.047*sin(k*2.4),.053,.012,.012,.008,0xde8c28)
 }
 let vessel=group(can,.873,-.86,.011);
 turn(vessel,[[0,0],[.371,.017],[.384,.456],[.334,.58],[.262,.634],[.232,.629],[.228,.56]],teal);
 for(let y of [.056,.464,.617])ring(vessel,0,y,0,y>.58?.288:.381,.012,0x9acbcc).rotation.x=P/2;
 tube(vessel,[[.286,.137,0],[.544,.147,0],[.681,.396,0],[.573,.629,0],[.27,.578,0]],.044,teal);
 tube(vessel,[[-.277,.576,0],[-.208,.866,0],[.199,.892,0],[.31,.59,0]],.032,teal);
 rod(vessel,[-.308,.139,0],[-.877,.617,0],.105,teal,.039);
 rod(vessel,[-.871,.616,0],[-1.005,.674,0],.046,brass,.131);rod(vessel,[-1.009,.674,0],[-1.035,.684,0],.128,steel,.119);
 let drops=[];for(let i=0;i<49;i++){let o=bud(can,0,0,0,.014,.034,.014,mat(0x5fbfdc,.154,.074));drops.push([o,rand()])}
 let spout=v(-1.035,.684,0);
 return u=>{let f=ease(3*u)-ease(3*u-2),q=ease(1.56*u-.138);
  vessel.rotation.z=.592*f;vessel.position.set(.804+.115*f,-.862+1.082*f,.117+.059*f);
  let a=spout.clone().applyEuler(vessel.rotation).add(vessel.position);
  for(let [o,k]of drops){let t=(u*4.153+k)%1;o.visible=f>.894&&u-.211>t*.141&&u<.786+t*.099;o.position.set(a.x-.161*t+.087*cos(44*k),a.y+(-.188-a.y)*t*t,a.z+.084*sin(33*k));o.rotation.z=-.34*(1-t)}
  earth.color.setRGB(1-.51*q,1-.56*q,1-.518*q);plants.forEach((p,j)=>p.rotation.z=.25*cos(1.9*j+.53)+.157*(1-q)*sin(j+.8)+.034*sin(u*7+j))}
};
scenes[17]=function(){
 const pond=mark(group(set),'Bờ ao','Vịt có thể đi trên bờ và bơi trong ao.'),body=mark(group(set),'Đầu và thân vịt','Vịt có mỏ dẹt, cổ dài và thân phủ lông vũ.'),legs=mark(group(set),'Chân vịt','Màng giữa các ngón giúp bàn chân đẩy nước khi vịt bơi.'),bug=mark(group(set),'Chuồn chuồn','Hai đôi cánh mỏng giúp chuồn chuồn bay.');
 const {sea,patch,flora}=V157,water=sea(set),feather=grain('#f0e9d6',1),sand=grain('#9e8b49',1),bill=mat(0xec8d24,.43);
 egg(pond,-1.259,-.831,-.12,.529,.165,.883,sand);
 for(let i=0;i<18;i++){let x=-1.653+rand()*.773,z=rand()*.517-.904;flora(pond,x,-.787,z,.263+.378*rand())}batch(pond);
 let head=group(body,.233,.262,0);
 egg(body,-.089,.039,0,.514,.264,.293,feather);
 for(let s of [-1,1]){egg(body,-.18,.103,s*.211,.321,.144,.127,0xdacfb8).rotation.z=-.18;for(let j=0;j<9;j++)egg(body,-.436+j*.042,.118-.013*j,s*.297,.148,.031,.039,feather).rotation.z=-.224+.086*j}
 for(let i=0;i<6;i++)egg(body,-.571,.193,.038*(i-2.5),.188,.042,.057,feather).rotation.z=-.342;
 tube(head,[[-.067,-.133,0],[.048,.072,0],[.042,.228,0],[.132,.286,0]],.137,feather);egg(head,.147,.344,0,.213,.183,.186,feather);
 egg(head,.366,.303,0,.213,.052,.118,bill);egg(head,.383,.268,0,.181,.031,.108,0xcc6517);
 for(let s of [-1,1]){egg(head,.221,.386,.162*s,.031,.034,.016,0x262029);bud(head,.229,.398,s*.178,.008,.009,.004,0xffffff);bud(head,.343,.345,s*.063,.023,.008,.012,0x724327)}
 let feet=[];
 for(let s of [-1,1]){
  let o=group(legs,-.071,-.061,s*.129),foot=group(o,-.043,-.232,0);feet.push([s,o,foot]);
  rod(o,[0,0,0],[-.043,-.232,0],.032,bill);
  patch(foot,20,9,(a,b)=>[b*(.218+.019*sin(5*P*a)),-.021*b+.013*sin(3*P*a)*b,.274*(a-.5)*b],bill);
  for(let i of [-1,0,1])rod(foot,[0,0,0],[.231-.039*abs(i),-.021,i*.134],.015,bill,.009)
 }
 let wings=[];for(let j=0;j<12;j++)bud(bug,-.041*j,0,0,.035,.043-.002*j,.044-.002*j,j%2?0x277571:0x2daba0);
 egg(bug,.052,.003,0,.093,.076,.074,0x225559);
 let film=new T.MeshStandardMaterial({color:0xabe4d9,transparent:true,opacity:.641,roughness:.28,side:T.DoubleSide});
 for(let s of [-1,1]){egg(bug,.093,.012,s*.056,.046,.058,.041,0x327368);for(let j=0;j<3;j++)rod(bug,[-.041*j,-.013,0],[.032-.086*j,-.121,.066*s],.006,0x243b35);
  for(let j of [0,1]){let o=group(bug,-.046-.075*j,.026,0);wings.push([o,s]);o.rotation.y=s*(.254-.642*j);
   egg(o,0,.012,.238*s,.089,.013,.246,film);rod(o,[0,0,0],[.031,.012,.46*s],.005,0x4c7b76);for(let k=1;k<6;k++)rod(o,[.023,.012,.069*k*s],[-.061,.014,(.069*k+.039)*s],.0024,0x527768)}
 }
 let rings=[];for(let j=0;j<3;j++){let q=ring(pond,0,-.821,0,.455+.11*j,.006,0xd8f4db);q.rotation.x=P/2;rings.push(q)}
 return u=>{water(u);let x=-.583+1.432*u,y=-.59+.037*sin(12*u),z=.137+.075*sin(5*u);body.position.set(x,y,z);legs.position.set(x,y,z);head.rotation.z=.104*sin(u*13);body.rotation.z=.051*cos(13*u);
  for(let [s,o,f]of feet){o.rotation.z=-.191+.783*s*sin(14*u);f.rotation.z=.479*s*cos(14*u)}
  bug.position.set(-.283+1.352*u,.635+.177*sin(7*u),-.21+.393*cos(5*u));bug.rotation.y=-.44+.63*sin(4*u);for(let [o,s]of wings)o.rotation.x=-s*(.357+.62*sin(44*u));rings.forEach((o,i)=>{o.position.x=x-.12;o.position.z=z;o.scale.set(1+.031*sin(12*u+i),.611,1)})}
};


const baTN=(()=>{
 const lathe=(g,x,y,z,profile,m,n=44)=>mesh(g,new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),n),m,x,y,z);
 function plate(g,x,y,z,r,m){let a=group(g,x,y,z);lathe(a,0,0,0,[[0,.021],[.48,.021],[.65,.042],[.93,.167],[1,.183],[1,.215],[.87,.194],[.624,.101],[0,.079]],m);a.scale.setScalar(r);return a}
 function bowl(g,r,m,color){let b=group(g);b.scale.setScalar(r);lathe(b,0,0,0,[[0,0],[.44,0],[.48,.09],[.73,.215],[.93,.534],[1,.775],[.928,.795],[.836,.556],[.637,.327],[.46,.214],[0,.206]],m);for(let y of [.624,.716])ring(b,0,y,0,.827+.217*y,.021,color).rotation.x=P/2;return b}
 function desk(g,r=1.64,z=.633){cylinder(g,0,-1.004,0,r,.119,dark,r,72).scale.z=z;cylinder(g,0,-.926,0,r*.982,.043,light,r*.982,72).scale.z=z;ring(g,0,-.944,0,r*.985,.014,brass).scale.y=z;g.children[g.children.length-1].rotation.x=P/2}
 const link=(m,A,B,r=1,h=1)=>{let a=v(...A),b=v(...B),d=b.clone().sub(a);m.position.copy(a.lerp(b,.5));m.quaternion.setFromUnitVectors(v(0,1,0),d.clone().normalize());m.scale.set(r,d.length(),h);return m};
 function twine(g,pts,r,col,pieces=33){const c=new T.CatmullRomCurve3(pts.map(a=>v(...a)));let o=mesh(g,new T.TubeGeometry(c,pieces,r,10,false),col);return {o,c}}
 function droplet(g,c,r,n=1){let a=group(g);egg(a,0,0,0,r,r*n,r,c);return a}
 return {lathe,plate,bowl,desk,link,twine,droplet}
})();
scenes[18]=function(){
 const pen=mark(group(set),'Chỗ ở','Chỗ ở của thỏ cần sạch và khô.'),bunny=mark(group(set,.52,-.855,-.137),'Thỏ con','Quan sát nhẹ nhàng. Không kéo tai hoặc đuôi thỏ.'),hay=mark(group(set,-.885,-.854,.015),'Giỏ cỏ khô','Thỏ cần thức ăn phù hợp với mình.'),water=mark(group(set,.059,-.867,.494),'Bát nước','Nhờ người lớn giúp thay nước sạch cho thỏ.');
 V157.base(pen,grain('#ba964e',1));V157.pickets(pen,15);for(let i=0;i<115;i++){let o=box(pen,rand()*3.24-1.62,-.871,.78*rand()*2-.78,.024,.009,.076+.144*rand(),i%3?0xe3bb66:0xcd9838);o.rotation.y=rand()*P}batch(pen);
 let f=grain('#f2dfbf',1),brown=grain('#b27951',1),pink=0xd5877a;
 egg(bunny,.255,.408,-.051,.666,.431,.401,f);egg(bunny,.538,.344,-.022,.392,.34,.434,brown);egg(bunny,.933,.398,.034,.172,.167,.165,f);
 for(let k of [-1,1]){egg(bunny,.404,.113,k*.269,.308,.105,.131,f);egg(bunny,-.291,.124,k*.192,.227,.116,.106,f);egg(bunny,-.215,.289,k*.194,.112,.25,.116,f).rotation.z=-.18}
 let h=group(bunny,-.337,.646,.027),ears=[];h.rotation.y=-.71;
 egg(h,0,.01,.013,.381,.351,.319,f);
 for(let k of [-1,1]){
  let ear=group(h,.172*k,.238,-.035);ears.push([k,ear]);egg(ear,0,.328,0,.116,.408,.078,k===1?brown:f);egg(ear,0,.339,.046,.075,.331,.045,pink);
  egg(h,k*.218,.056,.231,.057,.072,.049,0x281d18);egg(h,k*.203,.084,.272,.014,.019,.013,0xffffef);
  egg(h,.091*k,-.106,.294,.123,.096,.091,f);
  for(let i=-1;i<=1;i++)tube(h,[[.079*k,-.086,.363],[.291*k,-.086+.038*i,.393],[.442*k,-.093+.068*i,.362]],.003,0x684b3a,9)
 }
 egg(h,0,-.061,.384,.044,.031,.024,pink);
 for(let i=0;i<8;i++)ring(hay,0,.034+i*.038,0,.307+.013*i,.024,i%2?light:wood).rotation.x=P/2;
 for(let j=0;j<18;j++){let q=tau*j/18;rod(hay,[.289*cos(q),0,.289*sin(q)],[.405*cos(q),.311,.405*sin(q)],.013,dark)}
 for(let j=0;j<73;j++){let q=j*2.4,r=.116+.231*rand();box(hay,r*cos(q),.343+rand()*.095,r*sin(q),.018,.415+.249*rand(),.017,[0xbb872e,0xb99639,0xdaaa43,0x8b7829][j%4]).rotation.set(.463*rand(),q,.977*rand()-.413)}batch(hay);
 baTN.bowl(water,.363,0x297582,0xe5e0bd);let pool=cylinder(water,0,.099,0,.311,.021,mat(0x65bccc,.22));let ripple=ring(water,0,.226,0,.127,.009,0xc9f9f8);ripple.rotation.x=P/2;
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);hay.position.x=-1.249+.364*a;pool.position.y=.114+.122*b;pool.scale.set(.56+.44*b,1,.56+.44*b);ripple.visible=b>.95;ripple.position.y=.249;ripple.scale.setScalar(.69+.37*sin(12*u));h.rotation.set(.12+.97*c,-.71+.43*c,.107*sin(8*u),'YXZ');h.position.y=.672-.19*c;for(let[k,e]of ears)e.rotation.z=-k*(.139+.101*a+.14*sin(8*u+k))}
};
scenes[19]=function(){
 const dirt=mark(group(set),'Đất trồng','Rễ cây hút nước từ đất.'),plant=mark(group(set,-.682,-.805,-.093),'Thân và lá','Thân đỡ lá và hoa. Lá giúp cây tạo thức ăn.'),sun=mark(group(plant,0,1.378,0),'Hoa hướng dương','Những cánh màu vàng xếp quanh phần giữa sẫm màu.'),bug=mark(group(set),'Bướm','Bướm có sáu chân, hai râu và hai đôi cánh.');
 baTN.desk(dirt,1.65,.54);egg(dirt,-.56,-.848,0,.91,.127,.646,grain('#785130',1));
 for(let i=0;i<31;i++){let x=-1.32+rand()*2.65,z=rand()*.953-.46;V157.flora(dirt,x,-.878,z,.147+rand()*.218,6);if(i%4===1)V157.flower(dirt,x,-.667,z,.101,i%2?0xfff1da:0xcf6334)}batch(dirt);
 tube(plant,[[0,0,0],[.07,.46,.02],[-.02,1.01,-.049],[0,1.403,0]],.045,0x4b7432);
 for(let i=0;i<5;i++){let k=i%2?1:-1,y=.163+.145*i;let l=group(plant,.02,y,0);l.rotation.y=k*1.348;let F=(a,b)=>[(a-.5)*.451*pow(sin(P*b),.77),.079*sin(P*b)+.084*b-.092*b*b+.043*abs(2*a-1),.62*b];V157.patch(l,9,19,F,foliage[i]);tube(l,Array.from({length:16},(_,n)=>F(.5,n/15)),.007,0xa2b754)}
 egg(sun,0,0,0,.327,.327,.147,grain('#714128',1));for(let j=0;j<102;j++){let q=j*2.4,r=.292*sqrt(j/102);bud(sun,r*cos(q),r*sin(q),.144*sqrt(1-(r/.327)**2),.025,.026,.023,j%3?0x9f6026:0xc08934)}
 const petals=[];for(let i=0;i<28;i++){let a=group(sun);a.rotation.z=tau*i/28;let p=group(a,0,.223,-.026);petals.push(p);V157.patch(p,8,14,(x,y)=>[(x-.5)*.145*pow(sin(y*P),.656),.387*y,.091*sin(P*y)-.049*abs(x-.5)],i%2?0xf9b62c:0xf6cb32)}batch(sun);
 let wings=[];egg(bug,0,0,0,.056,.253,.061,0x38291e);egg(bug,0,.242,0,.078,.072,.057,0x322025);
 for(let k of [-1,1]){
  let a=group(bug);wings.push([k,a]);tube(bug,[[0,.261,0],[.058*k,.351,.012],[.141*k,.401,.05]],.007,0x39271b);
  for(let j=-1;j<=1;j++)tube(bug,[[0,j*.074,0],[.085*k,.066*j,-.035],[.143*k,.117*j,-.078]],.006,0x30221e);
  for(let j of [1,-1]){let w=group(a);w.rotation.z=k*j*.57;let l=j===1?.316:.254;
   egg(w,k*l,0,0,l,.207,.028,0x2c2628);egg(w,k*l,0,.013,l*.82,.163,.023,j===1?0xe96e1e:0xf3a735);
   for(let i=-2;i<=2;i++){let q=i*.47;bud(w,k*l*(1+.897*cos(q)),.184*sin(q),.023,.018,.019,.012,0xffedc1);rod(w,[0,0,.043],[k*l*(1+.761*cos(q)),.146*sin(q),.035],.006,0x39251f)}
  }
 }
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);for(let [i,p] of petals.entries())p.rotation.x=(1.12-.99*a)+.083*cos(i);bug.position.set(1.051-.255*a-.698*b-.446*c,-.31+.48*a+.461*b-.097*c,.349-.135*c);bug.rotation.z=.32+.736*c;bug.scale.setScalar(.77);for(let [k,w]of wings)w.rotation.y=k*(.43+.396*cos(u*P*9))}
};
scenes[20]=function(){
 const sleeve=mark(group(set,0,-1.07,0),'Cổ tay','Cổ tay nối bàn tay với cẳng tay.'),hand=mark(group(sleeve,0,.322,0),'Lòng bàn tay','Lòng bàn tay giúp đỡ và giữ đồ vật.'),digits=mark(group(hand),'Bốn ngón tay','Các ngón có thể co lại và duỗi ra.'),thumb=mark(group(hand,-.34,.278,.071),'Ngón cái','Ngón cái có thể đưa về phía các ngón còn lại.'),ball=mark(group(set),'Quả bóng vải','Bàn tay có thể nắm vật nhỏ, nhẹ và mềm.');
 const tan=grain('#df966d',1),flesh=mat(0xe7a57c,.69),crease=0xb97352,knit=grain('#286979',1);
 cylinder(sleeve,0,.146,0,.354,.291,knit,.326,44).scale.z=.691;cylinder(sleeve,0,.289,0,.352,.105,0x254f62).scale.z=.714;
 for(let i=0;i<31;i++){let a=i*tau/31;rod(sleeve,[.352*cos(a),.246,.251*sin(a)],[.352*cos(a),.338,.251*sin(a)],.011,0x418392)}
 let profile=[[.27,.158],[.312,.18],[.423,.196],[.468,.18],[.468,.17],[.451,.151],[.403,.123],[.263,.072],[.022,.012]];
 V157.patch(hand,48,48,(a,b)=>{let t=b*7.999,j=Math.floor(t),r=profile[j][0]+(profile[j+1][0]-profile[j][0])*(t-j),d=profile[j][1]+(profile[j+1][1]-profile[j][1])*(t-j);return [r*sin(tau*a),-.031+.952*b,d*cos(tau*a)]},tan);
 egg(hand,-.226,.345,.088,.225,.273,.146,flesh).rotation.z=.316;
 for(let pts of [[[-.304,.57,.134],[-.118,.544,.18],[.116,.55,.171],[.347,.628,.109]],[[-.342,.544,.139],[-.173,.392,.227],[-.103,.213,.184],[-.108,.127,.176]],[[-.117,.093,.181],[.035,.105,.187],[.178,.097,.155]]])tube(hand,pts,.005,crease);
 let joints=[];function finger(parent,width,lengths){let root=group(parent),pieces=[],g=root;
 for(let i=0;i<lengths.length;i++){let w=width*(1-i*.062),h=lengths[i];egg(g,0,0,0,w,w*.93,w*.901,flesh);cylinder(g,0,h*.5,0,w,h,flesh,w*.934,23).scale.z=.898;egg(g,0,h,0,w*.935,w*.99,w*.841,flesh);
  tube(g,[[-.67*w,.012,.668*w],[0,.006,.912*w],[.67*w,.012,.668*w]],.004,crease,7);
  if(i===lengths.length-1)egg(g,0,h-.024,-.84*w,.674*w,.096,.019,0xf1c49e);
  pieces.push(g);g=group(g,0,h,0)
 }return {root,pieces}}
 for(let i=0;i<4;i++){let r=[.103,.104,.096,.081][i],l=[.941,1.03,.955,.746][i],f=finger(digits,r,[.349*l,.236*l,.165*l]);f.root.position.set(-.304+.207*i,.764+[0,.032,.008,-.059][i],.013);joints.push(f)}
 let tf=finger(thumb,.127,[.322,.241]);tf.root.rotation.z=.876;
 const cloth=grain('#b7422d',1);egg(ball,0,0,0,.359,.359,.359,cloth);for(let i=0;i<3;i++)ring(ball,0,0,0,.358,.007,0xecc880).rotation.y=i*P/3;
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);ball.position.set(.979-.939*a,-.182+.033*b,.546-.014*c);ball.rotation.z=1.373*a+.139*b;
  for(let[i,f]of joints.entries()){let t=b*(1-.043*i);f.root.rotation.z=(1.5-i)*(.154-.125*b);f.root.rotation.x=.044+.795*t;f.pieces[1].rotation.x=.042+1.134*t;f.pieces[2].rotation.x=.093+.767*t}
  thumb.rotation.y=.326+1.371*c;thumb.rotation.x=.035+.346*c;tf.pieces[1].rotation.x=.128+.794*c
 }
};

scenes[21]=function(){
 const bell=mark(group(set,-1.011,-.884,-.125),'Chuông nhỏ','Tai giúp em nghe tiếng chuông. Bản ghi chuông trường là một ví dụ về âm thanh.'),cloth=mark(group(set),'Khăn mềm','Da giúp em cảm nhận bề mặt mềm hay thô.'),apple=mark(group(set,-.033,-.459,.234),'Quả táo','Mắt nhìn thấy màu vỏ, lưỡi giúp nhận ra vị khi ăn táo sạch.'),flower=mark(group(set,.947,-.895,-.16),'Bình hoa','Mũi giúp em ngửi. Chỉ ngửi hoa quen khi người lớn đồng ý.');
 baTN.desk(cloth,1.622,.6);
 V157.patch(cloth,66,29,(a,b)=>[(a-.5)*1.33,-.858+.022*sin(34*a+b*5)+.017*sin(b*18),1.136*(b-.383)],grain('#338783',1));
 for(let i=0;i<33;i++)rod(cloth,[-.644+.04*i,-.856,.691],[-.634+.04*i,-.895,.819+.021*sin(i)],.008,i%2?0xe2d2a7:0x44797c);
 let top=group(bell,0,1.453,0),shell=group(top,0,-.425,0),clapper=group(shell);
 baTN.lathe(shell,0,0,0,[[.033,.003],[.148,-.047],[.228,-.145],[.246,-.348],[.309,-.537],[.404,-.615],[.394,-.664],[.362,-.637],[.276,-.537],[.198,-.341],[.152,-.124],[.013,-.047]],brass);
 ring(shell,0,-.617,0,.401,.017,brass).rotation.x=P/2;
 cylinder(top,0,-.209,0,.06,.448,dark,.062);egg(top,0,0,0,.104,.136,.105,wood);rod(clapper,[0,-.09,0],[0,-.662,0],.021,steel);egg(clapper,0,-.676,0,.085,.094,.085,brass);
 let red=grain('#cf3a25',1);V157.patch(apple,53,31,(a,b)=>{let h=cos(P*b),r=.427*sin(P*b)*(1+.149*h+.042*cos(5*tau*a));return [r*cos(a*tau),.452*h-.118*pow(max(0,h),9)+.078*pow(max(0,-h),9),r*sin(tau*a)]},red);
 tube(apple,[[0,.323,0],[-.028,.486,0],[-.077,.553,.005]],.021,dark);leaf(apple,-.028,.472,0,.295,.173,.997,1.495,0x507232);
 let glaze=mat(0x1b7371,.26);baTN.lathe(flower,0,0,0,[[.11,0],[.181,.032],[.243,.326],[.215,.434],[.113,.535],[.101,.683],[.139,.747],[.11,.759],[.079,.699],[.074,.582]],glaze);
 for(let y of [.281,.321,.717])ring(flower,0,y,0,y>.5?.124:.241,.011,brass).rotation.x=P/2;
 let petals=[];for(let i=0;i<3;i++){
  let x=[-.255,.052,.303][i],y=[1.249,1.546,1.211][i],z=[.079,-.131,.094][i];tube(flower,[[0,.617,0],[x*.25,.968,z*.254],[x,y,z]],.017,0x427335);
  leaf(flower,x*.21,.833,.047,.397,.14,.834,i%2?1.65:-1.658);let bloom=group(flower,x,y,z);bloom.rotation.x=.772;
  for(let j=0;j<11;j++){let q=group(bloom);q.rotation.y=j*tau/11;let o=egg(q,0,.102,0,.058,.121,.039,i===1?0xc14254:0xffba4c);o.geometry=o.geometry.clone().translate(0,.79,0);o.position.y=.029;petals.push(o)}
  egg(bloom,0,.048,0,.076,.078,.076,0x92491f)
 }
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);top.rotation.z=.297*sin(10*u)*(1-b)+.197*a;clapper.rotation.z=-.368*sin(11*u);for(let [i,p] of petals.entries())p.rotation.x=.263+1.055*b+.118*sin(i*2);apple.rotation.y=1.445*c;apple.position.x=-.052+.107*c;apple.rotation.z=-.427*c}
};
scenes[22]=function(){
 const tray=mark(group(set),'Khay ăn','Khay sạch giúp sắp xếp bữa ăn gọn gàng.'),rice=mark(group(set,-.919,-.866,-.047),'Bát cơm','Cơm là món ăn quen thuộc trong nhiều gia đình.'),veg=mark(group(set,.323,-.857,.189),'Đĩa rau và trứng','Ăn nhiều loại thức ăn để cơ thể có đủ chất.'),cup=mark(group(set,1.181,-.871,-.362),'Cốc nước','Chọn nước uống sạch.'),cover=mark(group(set,.323,-.753,.189),'Lồng bàn','Đậy thức ăn để tránh ruồi và bụi.');
 V157.base(tray,grain('#ba793d'),-.91,1.963);let ivory=mat(0xf7eee0,.32),teal=0x216b76;
 baTN.bowl(rice,.561,ivory,teal);egg(rice,0,.401,0,.51,.194,.51,0xfff5d7);
 for(let i=0;i<398;i++){let r=.505*sqrt(rand()),q=i*2.4;bud(rice,r*cos(q),.406+.196*sqrt(1-(r/.515)**2),r*sin(q),.032,.014,.014,i%3?0xfff4d6:0xe8d7b0).rotation.y=q}batch(rice);
 baTN.plate(veg,0,0,0,.721,ivory);
 for(let i=0;i<18;i++){let a=i*2.4,r=.26+.229*rand();let m=leaf(veg,-.057,.118+.057*rand(),-.04,r,.198,1.104,a);m.rotation.x=1.313-.076*(i%3)}
 for(let k of [-1,1]){let a=group(veg,k*.191,.249,.206);a.rotation.y=.22*k;egg(a,0,0,0,.161,.078,.223,ivory);egg(a,0,.057,.018,.089,.047,.093,0xf4ad25)}
 for(let i=0;i<5;i++){let q=i*.633;egg(veg,.39*cos(q),.213,-.312*sin(q)-.077,.084,.079,.091,0xd54523)}
 let glass=new T.MeshStandardMaterial({color:0x99d7db,transparent:true,opacity:.29,roughness:.15,side:T.DoubleSide,depthWrite:false});
 baTN.lathe(cup,0,0,0,[[0,0],[.224,0],[.272,.781],[.258,.79],[.21,.063],[0,.063]],glass);ring(cup,0,.78,0,.262,.013,0xa3c8ce).rotation.x=P/2;
 let drink=cylinder(cup,0,.101,0,.211,1,mat(0x61afc7,.23),.249);
 for(let j=0;j<16;j++){let t=j/16*1.48;ring(cover,0,.673*sin(t),0,.727*cos(t),.015,j%2?wood:light).rotation.x=P/2}
 for(let j=0;j<32;j++){let q=j*tau/32;tube(cover,Array.from({length:14},(_,i)=>{let t=P*i/26;return [.725*cos(t)*sin(q),.674*sin(t),.725*cos(t)*cos(q)]}),.013,light,16)}
 ring(cover,0,.762,0,.102,.023,wood);egg(cover,0,.666,0,.104,.036,.104,wood);
 for(let k of [0,1])rod(tray,[-1.443,-.836,.601+.083*k],[-.081,-.836,.736+.083*k],.028,dark,.016);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);cover.position.set(.323-.407*b,-.753+.752*a+.256*b,.189-.578*b);cover.rotation.x=-.932*b;drink.scale.y=.075+.532*c;drink.position.y=.058+drink.scale.y*.5}
};
scenes[23]=function(){
 const bike=mark(group(set,-.221,-.92,.006),'Xe đạp tập','Đạp xe là một cách vận động. Tập vừa sức và có người lớn hướng dẫn.'),wheel=mark(group(bike,.621,.586,0),'Bánh xe','Bánh quay nhanh rồi chậm dần khi người tập dừng lại.'),pedals=mark(group(bike,-.291,.519,0),'Bàn đạp','Chân đẩy hai bàn đạp lần lượt.'),bottle=mark(group(set,1.208,-.877,.251),'Bình nước','Sau vận động, em nghỉ và uống nước sạch.');
 V157.base(set,grain('#6c8983',1),-.91,1.61);
 const blue=mat(0x146370,.37,.28),black=0x202f39,red=0xcb5037;
 for(let x of [-.954,.634]){
  rod(bike,[x,.107,-.398],[x,.107,.398],.054,steel);for(let k of [-1,1])rod(bike,[x,.107,.299*k],[x,.107,.443*k],.082,black)
 }
 for(let [a,b]of [[[-.954,.106,0],[-.255,.51,0]],[[-.954,.126,0],[.643,.131,0]],[[-.261,.489,0],[-.573,1.286,0]],[[-.461,.913,0],[.421,1.017,0]],[[.634,.123,-.139],[.315,1.323,-.144]],[[-.265,.494,-.139],[.36,1.18,-.144]]])rod(bike,a,b,.056,blue);
 rod(bike,[-.57,1.244,0],[-.611,1.417,0],.042,steel);egg(bike,-.63,1.434,0,.288,.072,.174,black);egg(bike,-.639,1.412,0,.307,.052,.176,red);
 tube(bike,[[.315,1.303,-.144],[.309,1.468,-.073],[.477,1.569,0]],.034,steel);
 rod(bike,[.473,1.564,-.381],[.473,1.564,.38],.042,steel);
 for(let k of [-1,1])tube(bike,[[.473,1.564,.213*k],[.473,1.564,.371*k],[.231,1.596,.38*k],[.132,1.729,.38*k]],.048,black);
 ring(wheel,0,0,0,.424,.043,black);ring(wheel,0,0,.032,.389,.023,red);
 for(let j=0;j<12;j++){let q=j*tau/12;rod(wheel,[0,0,0],[.401*cos(q),.401*sin(q),0],.013,steel)}
 egg(wheel,0,0,0,.107,.107,.064,blue);egg(wheel,0,.378,.054,.042,.044,.024,0xffdf84);
 cylinder(pedals,0,0,0,.179,.153,red).rotation.x=P/2;let foot=[];
 for(let k of [-1,1]){rod(pedals,[0,0,.091*k],[.277*k,0,.222*k],.034,steel);let p=group(pedals,.277*k,0,.299*k);foot.push(p);rounded(p,0,0,0,.188,.053,.148,.018,black)}
 let cap=group(bottle,0,.759,0);
 baTN.lathe(bottle,0,0,0,[[0,0],[.154,0],[.184,.061],[.181,.606],[.13,.7],[.128,.779]],red);
 for(let y of [.17,.23,.581])ring(bottle,0,y,0,.179,.009,0xffd684).rotation.x=P/2;
 cylinder(cap,0,.016,0,.148,.122,black);cylinder(cap,0,.105,0,.068,.084,steel);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2),turn=-(1.4*a+2.26*b+.23*c)*P;wheel.rotation.z=turn*1.57;pedals.rotation.z=turn;for(let p of foot)p.rotation.z=-turn;cap.position.y=.759+.214*c;cap.rotation.y=4*c}
};

scenes[24]=function(){
 const body=mark(group(set,0,-1.071,.041),'Máy điện thoại','Đây là máy tập gọi, không gọi thật.'),pad=mark(group(body,.37,.515,.075),'Bàn phím','Ấn phím mang số cần gọi.'),screen=mark(group(body,.37,.607,-.579),'Ô hiện số','Kiểm tra các chữ số đã bấm trước khi gọi.'),receiver=mark(group(body,-.932,.571,.047),'Ống nghe','Nói rõ chuyện xảy ra và nơi em đang ở để người lớn giúp em.');
 const shell=mat(0x165866,.29,.1),iv=mat(0xf4e6c5,.33),black=0x142e35;
 rounded(body,0,.242,0,2.563,1.93,.433,.221,shell).rotation.x=-P/2;
 rounded(body,0,.449,0,2.484,1.804,.057,.184,0x227981).rotation.x=-P/2;
 for(let k of [-1,1]){rounded(body,-.86,.499,k*.61,.673,.472,.117,.111,black).rotation.x=-P/2;
  let end=group(receiver,0,.056,k*.684);cylinder(end,0,.044,0,.287,.289,iv,.236);ring(end,0,-.079,0,.278,.014,brass).rotation.x=P/2;
  for(let j=0;j<13;j++)bud(end,.136*sin(j*tau/13),-.106,.136*cos(j*tau/13),.022,.009,.022,black);batch(end)
 }
 tube(receiver,[[0,.099,-.65],[0,.231,-.434],[0,.264,0],[0,.231,.434],[0,.099,.65]],.116,iv);
 let cord=tube(body,Array.from({length:214},(_,i)=>{let t=i/213;return [-1.143-.452*sin(t*P)+.057*cos(121*t),.272+.302*t+.051*sin(121*t),-.623+1.353*t]}),.019,black,260);
 rounded(screen,0,-.029,0,1.296,.414,.196,.069,black).rotation.x=-P/2;
 let nums=[];for(let i=0;i<3;i++){let m=badge(screen,-.249+i*.251,.077,0,.207,.316,'1','#bceee0','#142e35',.89);m.rotation.x=-P/2;nums.push(m)}
 let keys=[];for(let i=0;i<12;i++){let k=group(pad,(i%3-1)*.425,0,-.229+Math.floor(i/3)*.284);keys.push(k);
  rounded(k,0,.032,0,.372,.228,.104,.047,i?iv:0xf1aa3f).rotation.x=-P/2;
  badge(k,0,.097,0,.23,.19,'123456789*0#'[i],'#102e3d',i?'#f4e6c5':'#f1aa3f',.867).rotation.x=-P/2}
 return u=>{let a=ease(3*u);receiver.position.set(-.932-.284*a,.571+.487*a,.047);receiver.rotation.z=.273*a;cord.scale.y=1+.876*a;cord.position.y=-.143*a;
  let t=u*3;keys[0].position.y=-.048*pow(sin(P*t),2);nums.forEach((m,i)=>m.visible=t>=i+.497)}
};
scenes[25]=function(){
 const basin=mark(group(set,0,-1.057,0),'Chậu rửa','Rửa tay với nước sạch và xà phòng.'),tap=mark(group(basin,0,.479,-.614),'Vòi nước','Khoá vòi khi không cần dùng nước.'),soap=mark(group(basin,-1.176,.476,-.139),'Chai xà phòng','Dùng xà phòng để rửa tay.'),brush=mark(group(basin,1.132,.478,-.177),'Bàn chải răng','Mỗi người dùng bàn chải riêng của mình.'),towel=mark(group(basin,-1.148,.471,.48),'Khăn sạch','Dùng khăn sạch để lau khô tay.');
 const china=mat(0xf5f0db,.21),green=mat(0x16827c,.29),orange=mat(0xdd7137,.34),silver=mat(0x8da7aa,.24,.63);
 rounded(basin,0,.236,0,3.173,1.643,.442,.223,green).rotation.x=-P/2;
 rounded(basin,0,.453,0,3.218,1.704,.051,.219,china).rotation.x=-P/2;
 let sink=baTN.lathe(basin,0,.493,.062,[[0,.001],[.315,.021],[.545,.087],[.78,.328],[.86,.337],[.869,.304],[.77,.089],[.671,.004]],china);sink.scale.z=.784;
 cylinder(basin,0,.522,.062,.123,.016,silver);for(let i=0;i<9;i++)bud(basin,.069*cos(tau*i/9),.533,.062+.069*sin(tau*i/9),.014,.005,.014,0x233032);
 tube(tap,[[0,.002,0],[0,.71,0],[0,1.024,.067],[0,1.113,.338],[0,1.022,.597],[0,.843,.668]],.058,silver);
 for(let y of [.051,.264])cylinder(tap,0,y,0,.092,.096,silver);
 let lever=group(tap,0,.306,0);rod(lever,[0,0,0],[.351,.054,0],.033,green,.052);cylinder(tap,0,.849,.669,.077,.086,silver);
 let flow=cylinder(tap,0,.406,.668,.036,.773,mat(0x59bbcf,.22));let bubbles=[];
 for(let i=0;i<17;i++){let q=i*2.4;let m=bud(tap,.137*cos(q),.089,.668+.127*sin(q),.019,.025,.018,0x7bcdd8);bubbles.push(m)}
 baTN.lathe(soap,0,0,0,[[0,.013],[.179,.013],[.22,.089],[.219,.546],[.197,.674],[.096,.741],[.089,.799]],orange);
 cylinder(soap,0,.814,0,.096,.089,china);let pump=group(soap,0,.834,0);cylinder(pump,0,.073,0,.048,.177,silver);rounded(pump,.098,.171,0,.371,.074,.094,.032,china);egg(soap,0,.397,.206,.129,.143,.025,china);
 baTN.lathe(brush,0,0,0,[[0,.014],[.159,.014],[.212,.088],[.224,.489],[.197,.493],[.182,.104],[0,.078]],green);
 let handle=group(brush,0,.129,0);rounded(handle,0,.558,0,.091,1.036,.078,.042,0x2b6495);rounded(handle,0,1.163,0,.122,.331,.083,.052,0x2b6495);for(let j=0;j<9;j++)for(let i=-1;i<=1;i++)box(handle,.034*i,1.045+j*.029,.078,.031,.026,.101,i?china:0x60bcb7);batch(handle);
 let cloth=grain('#c49741',1);for(let i=0;i<3;i++)rounded(towel,0,.047+.082*i,0,.524,.411,.069,.064,cloth).rotation.x=-P/2;
 for(let j=0;j<2;j++)box(towel,.149+j*.055,.254,0,.023,.012,.397,0xeee5bd);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2),f=a-c;flow.scale.x=flow.scale.z=.001+.999*f;lever.rotation.y=.976*f;pump.position.y=.834-.106*(b-c);handle.rotation.z=-.217-.189*c;handle.position.y=.129+.241*c;
  bubbles.forEach((p,i)=>{p.scale.y=.025*f;p.visible=f>.2;p.position.y=.066+.116*abs(sin(12*u+i))})}
};


scenes[26]=function(){
 const ground=mark(group(set),'Mái nhà','Cùng một mái nhà, em có thể nhìn thấy những bầu trời rất khác nhau qua các buổi trong ngày.');
 V157.base(ground,grain('#617d42',1),-.913,1.89);
 const sky=mark(group(set,0,.082,-.736),'Bầu trời','Màu trời trong mô hình thay đổi theo buổi. Có những ngày, mây che khuất cả Mặt Trời.');
 let dawn=new T.MeshBasicMaterial({color:0x73c5de}),sheet=rounded(sky,0,0,0,3.487,1.983,.072,.164,dawn);
 const moon=mark(group(set),'Mặt Trăng','Mặt Trăng có lúc trông tròn, có lúc trông khuyết. Đôi khi em còn thấy trăng vào ban ngày.');
 let tex=new T.Texture(window.astro.moon);tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
 if(!tex.image.complete)tex.image.addEventListener('load',()=>tex.needsUpdate=true);
 mesh(moon,new T.SphereGeometry(.259,64,38),new T.MeshBasicMaterial({map:tex,color:0xfff3d5})).rotation.y=-P/2;
 let sun=mark(group(set),'Mặt Trời','Mặt Trời chiếu sáng và sưởi ấm. Em không được nhìn thẳng vào Mặt Trời.');
 egg(sun,0,0,0,.211,.211,.211,new T.MeshBasicMaterial({color:0xffdd71}));
 let stars=mark(group(set),'Các vì sao','Khi trời tối và quang mây, em thường nhìn thấy nhiều ngôi sao hơn.');
 let glow=new T.MeshBasicMaterial({color:0xfffbe1,transparent:true,depthWrite:false});for(let i=0;i<70;i++){
  let x=rand()*3.12-1.56,y=rand()*1.092-.184,s=.005+rand()*.011;bud(stars,x,y,-.673,s,s,.006,glow)
 }
 let clouds=group(set);let cotton=mat(0xf7f8ec).clone();
 for(let j=0;j<2;j++)for(let i=0;i<6;i++)egg(clouds,-1.31+j*1.224+i*.118,.609-.286*j+.071*sin(i*1.34),-.43,.13+.066*rand(),.077+.069*rand(),.065,cotton);
 let hills=mat(0x4e804f).clone();
 for(let i=0;i<5;i++)egg(ground,-1.32+i*.657,-.769,-.36,.407,.518+.113*cos(5*i),.322,hills);
 let house=group(ground,-.577,-.872,.189);box(house,0,.34,0,.893,.668,.739,grain('#d7ad73',1));box(house,.174,.25,.383,.208,.48,.048,dark);
 const pane=new T.MeshBasicMaterial({color:0x57909c});box(house,-.203,.359,.382,.289,.267,.034,pane);
 for(let j of [-1,1]){rod(house,[-.202+j*.143,.224,.417],[-.202+j*.143,.492,.417],.021,light);let f=box(house,0,.751,j*.224,1.072,.077,.592,0x9b482a);f.rotation.x=.533*j;
 for(let i=0;i<19;i++)rod(house,[-.512+i*.057,.927,0],[-.512+i*.057,.635,j*.493],.022,0xb24e2b)}
 box(house,-.203,.349,.411,.312,.023,.019,wood);box(house,-.203,.349,.411,.02,.28,.023,wood);batch(house);
 let garden=group(ground,.606,-.874,.258);rod(garden,[0,0,0],[.021,.708,0],.071,dark,.033);for(let i=0;i<9;i++){
  let a=i*2.4,r=i*.034;branch(garden,[.02,.406,0],[r*sin(a),.768-r,r*cos(a)],.028);egg(garden,r*sin(a),.848-r,.213*cos(a),.217,.217,.193,i%2?0x345e37:0x548032)}
 for(let i=0;i<11;i++){let x=.103+.123*i;box(ground,x,-.745,.692,.087,.269,.03,light);cylinder(ground,x,-.589,.692,.047,.063,wood,0,4)}
 box(ground,.719,-.758,.664,1.41,.072,.042,wood);batch(ground);
 return u=>{let a=ease(u*3),b=ease(u*3-1),c=ease(u*3-2);
  dawn.color.set(0xffc995).lerp(new T.Color(0x65b6e7),a).lerp(new T.Color(0xe9906c),b).lerp(new T.Color(0x07204a),c);
  sun.position.set(-1.24+2.53*min(1,u*1.39),-.132+1.017*sin(4.411*u)-.407*ease(9*u-5.67),-.609);sun.visible=u<.758;sun.scale.setScalar(1);
  glow.opacity=c;moon.position.set(-1.32+.28*c,.128+.481*c,-.406);moon.scale.setScalar(max(.001,c));clouds.position.x=.472*u;cotton.color.set(0xfff9e6).lerp(new T.Color(0x485978),c);
  pane.color.set(0x57858a).lerp(new T.Color(0xffd066),b);hills.color.set(0x49754b).lerp(new T.Color(0x193344),c)
 }
};
scenes[27]=function(){
 V157.base(set,grain('#96876a',1));const pole=mark(group(set,-1.191,-.872,-.352),'Chong chóng','Gió có thể làm chong chóng quay. Khi trời lặng gió, nó có thể đứng yên.');
 cylinder(pole,0,.699,0,.029,1.433,wood);cylinder(pole,0,.044,0,.16,.081,steel);let fan=group(pole,0,1.34,.025);
 for(let i=0;i<4;i++){let c=group(fan);c.rotation.z=P/2*i;V157.patch(c,15,8,(a,b)=>[.429*a,.411*a*b,.142*sin(b*P)*a+.047*b], [0xb74437,0xe3a326,0x307e91,0x33845d][i])}egg(fan,0,0,.074,.065,.065,.049,brass);
 const umbrella=mark(group(set,.39,-.833,.143),'Ô che mưa','Dùng ô khi mưa nhẹ ở nơi an toàn. Khi có giông sét, hãy cùng người lớn vào nhà kiên cố.');
 tube(umbrella,[[.193,.235,0],[.168,.091,0],[.048,.086,0],[0,.208,0],[0,.345,0]],.024,dark);
 rod(umbrella,[0,.339,0],[0,1.766,0],.017,steel);let canopy=group(umbrella,0,1.691,0);cylinder(umbrella,0,1.76,0,.033,.091,brass);
 for(let j=0;j<10;j++){let patch=(a,b)=>{let t=tau*(j+a)/10,r=b*.942;return [r*cos(t),-.44*pow(b,1.78)+.063*sin(P*a)*b,r*sin(t)]};
  V157.patch(canopy,8,12,patch,j%2?0x177d87:0xffc767);tube(canopy,Array.from({length:10},(_,i)=>patch(0,i/9)),.009,0x304b57,14);
  let pos=patch(0,1);bud(canopy,...pos,.025,.024,.023,brass)}
 let rain=mark(group(set),'Hạt mưa','Những vệt nước rơi và vũng nước lớn dần cho thấy trời đang mưa.');
 let drops=[];for(let i=0;i<68;i++){let x=-1.49+rand()*3.07,z=rand()*1.64-.85;let o=rod(rain,[0,0,0],[.019,.092,0],.006,0x5095bb);drops.push([o,x,z,rand()])}
 let pool=mark(group(set,.063,-.867,.464),'Vũng nước','Mặt sân ướt có thể trơn. Em đi chậm và tránh chạy nhảy ở đó.');
 egg(pool,0,0,0,.752,.009,.369,mat(0x668fa0,.28));for(let i=0;i<3;i++)ring(pool,i*.205-.26,.014,.08*cos(i),.075+.032*i,.006,0xc7f5ff).rotation.x=P/2;
 return u=>{fan.rotation.z=-12*ease((u-.096)/.904);let t=ease(3*u-1);canopy.scale.set(.135+.865*t,3.064-2.064*t,.135+.865*t);pool.scale.setScalar(.011+.99*ease(2.51*u-1.49));
 drops.forEach(([o,x,z,a])=>{let y=1.069-1.803*((u*4.56+a)%1);o.position.set(x+.156*y,y,z);let inside=(o.position.x-.39)**2+(z-.143)**2;o.visible=t>.66&&a<(u-.512)*2.33&&(inside>1.013||y>.944-.414*inside)})}
};
scenes[28]=function(){
 const mat0=grain('#5e7f75',1);V157.base(set,mat0);
 let hat=mark(group(set,-.945,-.817,.07),'Mũ rộng vành','Mũ rộng vành giúp che nắng cho đầu và mặt.');let canvas=grain('#edbb60',1);cylinder(hat,0,.031,0,.678,.064,canvas,.661,64);
 cylinder(hat,0,.25,0,.421,.41,canvas,.332,64);egg(hat,0,.449,0,.334,.049,.334,canvas);cylinder(hat,0,.142,0,.426,.121,0x146e70,.398,64);ring(hat,0,.043,0,.651,.018,0x945132).rotation.x=P/2;
 let boots=mark(group(set,.904,-.847,.015),'Đôi ủng','Ủng giúp chân bớt ướt khi đi dưới mưa nhẹ. Không lội vào chỗ nước ngập.');let blue=mat(0x267485,.26,.05);
 for(let j of [-1,1]){let b=group(boots,j*.265,0,0);b.rotation.y=.24+j*.15;
  cylinder(b,0,.48,-.102,.18,.758,blue,.215);egg(b,0,.191,.082,.194,.158,.401,blue);egg(b,0,.082,.088,.207,.076,.428,0x223a38);
  cylinder(b,0,.861,-.102,.221,.073,0xf1a530);cylinder(b,0,.902,-.102,.174,.012,0x16262d);for(let i=0;i<6;i++)box(b,0,.05,-.202+.1*i,.301,.044,.056,0x24372c);
  for(let i=0;i<4;i++)bud(b,.112*cos(P/2*i),.671+.084*sin(P/2*i),.077,.027,.027,.025,0xeee4b6)}
 let diary=mark(group(set,-.07,.259,-.684),'Sổ thời tiết','Mỗi trang ghi một lần quan sát. Nhiều lần ghi giúp em so sánh các ngày.');
 rounded(diary,0,0,0,1.36,1.504,.091,.111,dark);rounded(diary,0,-.03,.068,1.232,1.32,.042,.077,0xfff3d8);for(let i=-3;i<=3;i++){let r=ring(diary,.147*i,.626,.043,.118,.014,brass);r.rotation.y=1.39}
 let day=group(diary,0,.111,.145),rain=group(diary,0,.07,.16);
 egg(day,0,0,0,.205,.205,.045,0xe89821);for(let i=0;i<10;i++){let a=i*tau/10;rod(day,[.261*cos(a),.261*sin(a),0],[.389*cos(a),.389*sin(a),0],.022,0xebac37)}
 for(let j=-1;j<=1;j++){egg(rain,.206*j,.16-.074*abs(j),0,.191,.179,.071,0x708e9c);egg(rain,.187*j,-.171+.054*j,0,.052,.116,.025,0x388cbb).rotation.z=-.207}
 let label1=badge(diary,0,-.414,.16,.81,.226,'NẮNG','#624313','#fff3d8',.82),label2=badge(diary,0,-.414,.16,.75,.226,'MƯA','#1f5067','#fff3d8',.82);
 return u=>{let a=ease(3*u)-ease(3*u-1),b=ease(3*u-2);hat.position.y=-.817+.627*a;hat.rotation.z=-.29*a;boots.position.y=-.847+.379*b;day.visible=label1.visible=u<.5;rain.visible=label2.visible=u>=.5;diary.rotation.y=.45*sin(tau*u)}
};
return scenes[num]();
};
window.orig163=function(T,root,num){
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

function TN163(){
 function plank(g,x,y,z,w,d,h,c=wood){let o=rounded(g,x,y,z,w,d,h,min(.07,w*.217,d*.205),c);o.rotation.x=-P/2;return o}
 function vase(g,x,y,z,s,c=0xd28b45){let k=group(g,x,y,z);k.scale.setScalar(s);cylinder(k,0,.165,0,.164,.329,c,.227);ring(k,0,.314,0,.229,.022,c).rotation.x=P/2;cylinder(k,0,.333,0,.201,.014,dark);V157.flora(k,0,.328,0,.502,16);batch(k);return k}
 function apple(k,x,y,z,m,r=.173){let p=group(k,x,y,z);for(let s of [-1,1])egg(p,s*r*.265,0,0,r*.78,r*.931,r*.881,m);rod(p,[0,r*.724,0],[.02,r*1.36,0],r*.081,dark,.009);leaf(p,.013,r*1.067,0,r*.812,r*.46,1.218,1.311,0x47753b);return p}
 function bottle(k,c,cap,txt){mesh(k,new T.LatheGeometry([[.003,.007],[.158,.006],[.184,.041],[.184,.524],[.166,.596],[.075,.698],[.075,.782],[0,.788]].map(a=>new T.Vector2(...a)),42),c);cylinder(k,0,.778,0,.094,.111,cap);for(let i=0;i<18;i++)rod(k,[.096*cos(i*tau/18),.746,.096*sin(i*tau/18)],[.096*cos(i*tau/18),.814,.096*sin(i*tau/18)],.005,cap);cylinder(k,0,.342,0,.187,.265,0xfff0ca);badge(k,0,.352,.193,.289,.183,txt,'#193a51','#fff0ca',.544)}
 return {plank,vase,apple,bottle}
}
scenes[1]=function(){
 const {plank}=TN163(),rack=group(set);plank(rack,0,-.994,0,3.344,1.521,.138,wood);
 const pairs=[],colors=[grain('#933432',1),grain('#306878',1),grain('#d28a1b',1)];
 for(let i=0;i<3;i++){
  let x=[-1.065,.029,1.098][i],y=[.248,-.256,-.76][i],s=1-i*.107;
  let k=mark(group(set,x,0,0),['Dép của bà','Dép của mẹ','Dép của An'][i],['Bà là mẹ của mẹ An. Trong gia đình này bà thuộc thế hệ thứ nhất.','Mẹ An là con của bà và là mẹ của An.','An thuộc thế hệ thứ ba. Anh, chị hoặc em của An thuộc cùng thế hệ với An.'][i]);pairs.push([k,i,y]);
  for(let f of [-1,1]){let post=box(rack,x+f*.388,(y-.967)/2,-.239,.067,y+.932,.564,wood);pairs.at(-1).push(post)}
  plank(k,0,0,0,1.042,1.168,.096,light);rounded(k,0,.018,.59,.674,.227,.027,.046,0x244452);badge(k,0,.021,.62,.608,.19,['Bà','Mẹ','An'][i],'#fff4db','#244452',.81);
  for(let j of [-1,1]){
   let shoe=group(k,j*.229,.063,.031);shoe.rotation.y=j*.118;shoe.scale.setScalar(s);
   egg(shoe,0,.04,0,.19,.057,.497,0xd4a05a);egg(shoe,0,.073,-.014,.176,.05,.477,0xffdeb1);
   V157.patch(shoe,25,18,(a,b)=>{let q=(a-.5)*P;return [.182*sin(q)*(.91+.09*b),.086+.194*cos(q)*(.915+.085*b),-.308+.356*b+.068*cos(q)*sin(b*P)]},colors[i]);
   for(let b of [0,1])tube(shoe,Array.from({length:17},(_,n)=>{let q=(n/16-.5)*P;return [.18*sin(q)*(.91+.09*b),.087+.194*cos(q)*(.915+.085*b),-.308+.356*b]}),.01,0xffcf73);
   for(let t=0;t<5;t++){let q=t*P*.4;bud(shoe,.057*cos(q),.29,-.058+.052*sin(q),.026,.014,.027,0xfff2cb)}
   bud(shoe,0,.296,-.054,.026,.014,.026,0xffa82f);batch(shoe)
  }
 }
 return u=>{for(let [k,i,y,...posts]of pairs){let a=ease((u-i*.172)*1.552),h=-.811+(y+.811)*a;k.position.y=h;for(let p of posts){p.position.y=(h-.958)/2;p.scale.y=h+.92}}}
};
scenes[2]=function(){
 const {plank}=TN163();const base=group(set);plank(base,0,-.948,0,3.275,1.72,.218,wood);plank(base,-.093,-.82,0,2.891,1.258,.092,0x243c46);
 const machine=mark(group(set),'Máy may','Người thợ may dùng máy nối các mảnh vải để làm quần áo hoặc đồ dùng.');
 const paint=mat(0x1f4e55,.327,.264),gold=mat(0xda9834,.34,.42);
 rounded(machine,.727,-.251,-.117,.59,1.151,.638,.198,paint);rounded(machine,-.023,.359,-.107,2.162,.528,.634,.219,paint);rounded(machine,-.854,.128,-.089,.503,.911,.631,.146,paint);
 tube(machine,[[.937,-.636,.214],[.921,.232,.222],[.713,.456,.22],[-.798,.456,.225],[-.98,.32,.231],[-.96,-.204,.231]],.012,gold,42);
 for(let i=0;i<11;i++){let a=i*tau/11;egg(machine,-.85+.113*cos(a),.052+.113*sin(a),.238,.051,.02,.008,gold).rotation.z=a}
 egg(machine,-.85,.052,.241,.044,.044,.011,gold);
 cylinder(machine,.394,.853,-.082,.027,.452,steel);cylinder(machine,.394,.823,-.082,.114,.299,0xb43529);
 for(let i of [-1,1])cylinder(machine,.394,.822+i*.15,-.082,.143,.036,light);
 tube(machine,[[.386,.91,.038],[-.714,.684,.097],[-.826,.544,.271],[-.857,-.312,.241],[-.836,-.586,.135]],.006,0xc43723);
 const wheel=mark(group(set,1.169,.344,-.095),'Bánh quay','Khi bánh quay, kim chuyển động lên xuống. Đây là máy của người lớn.');
 rod(machine,[.938,.344,-.095],[1.299,.344,-.095],.086,steel);ring(wheel,0,0,0,.385,.054,gold).rotation.y=P/2;
 for(let i=0;i<6;i++){let a=i*tau/6;rod(wheel,[0,0,0],[0,.371*cos(a),.371*sin(a)],.021,steel)}rod(wheel,[0,.317,0],[.203,.317,0],.035,dark);
 const needle=group(machine,-.84,-.359,.143);cylinder(needle,0,0,0,.044,.394,steel);cylinder(needle,0,-.27,0,.012,.168,steel,.017);
 const cloth=mark(group(set,-.799,-.745,.084),'Mảnh vải','Từng mũi chỉ nối nhau thành đường may. Em chỉ quan sát mô hình từ xa.');
 const fabric=grain('#e7ad55',1);plank(cloth,0,0,0,.917,1.15,.029,fabric);for(let j of [-1,1])for(let i=0;i<5;i++)box(cloth,j*(.282+.031*i),.027,0,.013,.008,1.143,i%2?0x387275:0xc65935);
 let stitches=[];for(let i=0;i<23;i++)stitches.push(rod(cloth,[-.04,.028,.521-i*.041],[-.04,.028,.495-i*.041],.008,0xab3228));
 return u=>{wheel.rotation.x=tau*3.74*u;needle.position.y=-.308-.089*cos(wheel.rotation.x);cloth.position.z=-.375+.882*u;stitches.forEach((k,i)=>k.visible=i<=22*u)}
};
scenes[3]=function(){
 const {plank,apple,bottle}=TN163();plank(set,0,-.987,0,3.45,1.875,.154,light);
 const plate=mark(group(set,-.763,-.891,.008),'Đĩa trái cây','Đồ ăn tốt cần được giữ sạch, che đậy và bảo quản đúng cách.');
 cylinder(plate,0,.063,0,.533,.096,0xfaf0da,.686,58);ring(plate,0,.122,0,.672,.022,0x368e92).rotation.x=P/2;
 for(let i=0;i<5;i++){let a=i*tau/5;apple(plate,.318*cos(a),.299,.318*sin(a),i%2?0xb53b27:0x83a536)}
 const cover=mark(group(set,-.763,.24,.008),'Lồng bàn','Lồng bàn ngăn ruồi đậu vào thức ăn. Thức ăn đã mốc vẫn phải bỏ.');
 for(let i=0;i<28;i++){let a=tau*i/28;tube(cover,Array.from({length:11},(_,j)=>{let t=j*P/20;return [.713*cos(t)*cos(a),.737*sin(t),.713*cos(t)*sin(a)]}),.007,0x2a7580,15)}
 for(let i=0;i<18;i++){let a=i*P/36;ring(cover,0,.737*sin(a),0,.713*cos(a),i%5?.006:.013,0x5f9e92).rotation.x=P/2}
 egg(cover,0,.772,0,.094,.076,.094,wood);
 const old=mark(group(set,.914,-.887,.393),'Bánh có đốm mốc','Thấy đốm mốc, em không nếm hay ngửi sát. Hãy báo người lớn.');
 plank(old,0,.026,0,1.184,.696,.023,0xa96038);let bread=grain('#e7bc77',1);for(let i=0;i<2;i++){
 let k=group(old,-.251+.48*i,.133,.005);plank(k,0,0,0,.475,.536,.093,0xbe7231);plank(k,0,.052,0,.426,.487,.024,bread);for(let j=0;j<27;j++){let t=j*2.4,r=.105*sqrt(rand());bud(k,r*cos(t)+.019,.081,r*sin(t)-.037,.044,.016,.037,[0x748754,0x305c51,0xabc4a1][j%3])}batch(k)}
 const milk=mark(group(set,1.022,-.89,-.382),'Chai sữa','Nhờ người lớn kiểm tra hạn sử dụng và cách bảo quản trước khi uống.');bottle(milk,0xffefce,0x286e89,'Sữa');milk.scale.setScalar(1.397);
 return u=>{cover.position.y=.228-1.075*ease(u);milk.rotation.y=-1.184*(1-ease(3*u-1));old.position.x=.941-.163*ease(u*3);old.rotation.y=-.281*ease(3*u-2)}
};

scenes[4]=function(){
 const {plank,vase}=TN163();
 plank(set,0,-1.004,0,3.511,1.981,.112,dark);
 for(let i=0;i<6;i++)for(let j=0;j<3;j++)box(set,-1.446+i*.577,-.921,-.645+.645*j,.568,.063,.636,(i+j)%2?0xc6b294:0xe3d6ae);
 vase(set,1.27,-.887,-.634,1.456,0x9d4927);
 const broom=mark(group(set),'Chổi quét nhà','Quét từng đường từ phần xa về phía chỗ gom rác. Tránh vung cán vào người khác.');
 rod(broom,[-.254,.376,0],[-.582,1.76,0],.033,wood,.052);tube(broom,[[-.592,1.714,0],[-.645,1.866,0],[-.594,1.87,0],[-.556,1.735,0]],.018,dark,14);
 for(let i=0;i<47;i++){let q=(i-23)/23;tube(broom,[[-.264,.453,.066*q],[-.197,.257,.134*q],[.067+.04*rand(),.025+.035*q*q,.443*q]],.012,i%4?light:0x8a5427,10)}
 for(let j=0;j<6;j++)rod(broom,[-.292+.014*j,.403-.023*j,-.108-.008*j],[-.292+.014*j,.403-.023*j,.108+.008*j],.018,j%2?0x326b70:0x288082);
 const pan=mark(group(set,1.017,-.884,.214),'Hót rác','Hứng rác đã gom để mang đến thùng, tránh làm rác vương trở lại.');
 const green=mat(0x176567,.473);plank(pan,0,.016,0,.691,.871,.023,green);for(let s of [-1,1])V157.patch(pan,10,5,(a,b)=>[-.34+.69*a,.033+b*(.031+.201*a),s*.431],green);
 box(pan,.329,.137,0,.047,.227,.886,green);rod(pan,[.333,.061,0],[.513,.762,0],.028,steel);rod(pan,[.474,.641,0],[.544,.903,0],.041,green);
 const dirt=mark(group(set),'Vụn lá khô','Gom các vụn lá và giấy khô sạch. Nếu gặp vật lạ hoặc sắc nhọn, em báo người lớn.');
 let bits=[];for(let i=0;i<30;i++){let x=-.994+rand()*1.47,z=-.168+.687*rand(),k=group(dirt);bits.push([k,x,z]);bud(k,0,0,0,.045+.026*rand(),.017,.025,[0x864a27,0xd28b31,0x5e7637][i%3]).rotation.y=i*2.4}
 return u=>{let t=ease(u),s=-1.226+2.161*t;broom.position.set(s,-.884,.162+.05*sin(9*u));broom.rotation.z=.071*sin(6*u);
 pan.rotation.z=.124*ease(6*u-5);
 for(let [k,x,z]of bits){let a=max(x,s+.094);k.position.set(a,-.859+.052*ease((a-.591)*6),z+(.214-z)*.243*t);k.rotation.y=(a-x)*5}}
};
scenes[5]=function(){
 const {plank,apple,bottle}=TN163();
 plank(set,0,-.997,0,3.374,1.755,.133,grain('#be9760'));
 const bag=mark(group(set,-.753,-.902,.024),'Hộp đồ ăn','Chỉ xếp đồ ăn phù hợp vào hộp sạch. Hỏi người lớn trước khi lấy thức ăn.');
 const lunch=grain('#26726d',1);plank(bag,0,.061,0,1.448,1.082,.1,lunch);
 for(let s of [-1,1]){rounded(bag,0,.277,.512*s,1.443,.497,.066,.083,lunch);box(bag,.676*s,.278,0,.083,.488,1.047,lunch)}
 box(bag,-.211,.249,0,.036,.401,.974,0x85b39c);
 const lid=group(bag,0,.531,-.555);plank(lid,0,0,.546,1.497,1.116,.093,0xf2a539);plank(lid,0,.053,.546,1.321,.864,.054,0xffca6b);
 rounded(bag,0,.373,.566,.398,.171,.038,.049,0xf7cc79);
 const snacks=mark(group(set),'Táo sạch','Em có thể cùng người thân chuẩn bị trái cây đã rửa sạch cho bữa phụ.');
 const fruits=[apple(snacks,0,0,0,0xb63629,.195),apple(snacks,0,0,0,0x87a737,.181)];
 for(let i=0;i<3;i++)plank(bag,.247,.149+i*.115,.013,.591,.625,.085,i%2?0xca8239:0xffdea7);
 const med=mark(group(set,.964,-.919,-.144),'Tủ thuốc','Người lớn cất thuốc trong tủ riêng có khoá, ngoài tầm tay trẻ. Mô hình thu nhỏ chỉ giúp so sánh hai nơi cất.');
 rounded(med,0,.845,-.231,1.012,1.671,.186,.087,light);for(let s of [-1,1])box(med,s*.477,.842,0,.061,1.591,.597,wood);
 for(let h of [.079,.835,1.602])plank(med,0,h,0,1.028,.612,.068,wood);
 let vial=group(med,0,.872,.074);bottle(vial,0x863e25,0xd7d6c7,'Thuốc');vial.scale.setScalar(.795);
 for(let i=0;i<3;i++)rounded(med,-.28+.275*i,.422,.035,.257,.587,.313,.027,[0x437984,0xecd196,0xbc6b45][i]);
 const door=group(med,.492,.813,.324);rounded(door,-.486,0,0,.978,1.591,.091,.06,0xe1ede3);
 for(let i=0;i<2;i++)box(door,-.49,.293,.059,.138,.494,.031,0x248674).rotation.z=i*P/2;
 cylinder(door,-.827,-.139,.076,.071,.076,brass).rotation.x=P/2;box(door,-.828,-.133,.118,.016,.063,.008,dark);
 return u=>{door.rotation.y=-1.42*(1-ease(2.841*u));lid.rotation.x=-1.662*(1-ease(3.31*u-2.31));fruits.forEach((k,i)=>{let a=ease((u-.172-.172*i)*3.013);k.position.set(.146-1.36*a,-.723+.192*a+.794*sin(P*a),.327+.328*i+a*(-.548-.328*i+.467*i));k.rotation.z=.346*sin(tau*a)})}
};
scenes[6]=function(){
 const {plank,vase}=TN163();
 plank(set,0,-.999,0,3.441,1.764,.138,grain('#ae7e54'));
 const drum=mark(group(set,-.201,-.021,.062),'Trống trường','Tiếng trống khai giảng báo hiệu năm học mới bắt đầu. Mô hình chỉ minh hoạ động tác đánh trống.');
 const scarlet=grain('#a4311f'),hide=grain('#ecc483',1);
 for(let i=0;i<27;i++)V157.patch(drum,4,16,(a,b)=>{let t=(i+.987*a)*tau/27,r=.59+.122*sin(P*b);return [r*cos(t),r*sin(t),-.537+b*1.074]},i%4?scarlet:0x752922);
 for(let s of [-1,1]){cylinder(drum,0,0,.534*s,.603,.046,hide).rotation.x=P/2;ring(drum,0,0,.512*s,.594,.032,dark);ring(drum,0,0,.278*s,.678,.018,brass);
 for(let i=0;i<32;i++){let q=i*P/16;bud(drum,.551*cos(q),.551*sin(q),s*.563,.015,.015,.01,0x683b1f)}}
 for(let j=0;j<3;j++)ring(drum,0,0,.564,.386+.034*j,.005,0xbf713b);batch(drum);
 for(let s of [-1,1])for(let t of [-1,1])rod(set,[-.201+.53*s,-.89,.348*t],[-.201-.44*s,-.416,.348*t],.06,wood);
 const mallet=mark(group(set),'Dùi trống','Người được phân công dùng dùi gõ lên mặt trống. Học sinh đứng tại chỗ của lớp.');
 rod(mallet,[0,0,0],[.913,.351,.251],.053,light,.044);egg(mallet,0,0,0,.109,.099,.127,dark);for(let i=0;i<5;i++)rod(mallet,[.647+.028*i,.248+.011*i,.176+.008*i],[.674+.028*i,.259+.011*i,.185+.008*i],.057,i%2?0x952c21:0xf2be54);
 const flowers=mark(group(set,-1.258,-.915,-.038),'Chậu hoa đón bạn','Góc hoa góp phần làm sân trường tươi vui trong ngày đón các em lớp Một.');
 vase(flowers,0,0,0,1.158,0x2b7872);for(let i=0;i<9;i++){let x=.272*sin(2.4*i),y=.829+.39*rand(),z=.168*cos(i*2.4);rod(flowers,[0,.346,0],[x,y,z],.012,0x518047);V157.flower(flowers,x,y,z,.136,i%3?0xf7b51f:0xe35337)}
 for(let s of [-1,1])rod(set,[s*1.456,-.889,-.68],[s*1.456,1.093,-.68],.023,brass);
 tube(set,[[-1.456,1.042,-.676],[0,.829,-.68],[1.456,1.042,-.676]],.009,dark);
 const flags=[];for(let j=0;j<11;j++){let x=-1.286+j*.257;let k=group(set,x,.832+.097*x*x,-.68);V157.patch(k,5,6,(a,b)=>[(a-.5)*.219*(1-b),-.227*b,.048*sin(a*P)*b],[0xc23c23,0xf6b434,0x258691][j%3]);flags.push(k)}
 return u=>{let v=ease(3*u)*(1-ease(3.08*u-1.013));let strike=v*(.5-.5*cos(P*3*u));mallet.position.set(.388-.509*strike,.272-.239*strike,1.036-.292*strike);mallet.rotation.z=.155+.166*sin(4*u)+.178*u;flags.forEach((k,i)=>k.rotation.x=.339*sin(11*u+i*.747));drum.scale.z=1-.013*strike}
};

scenes[7]=function(){
 const {plank}=TN163(),display=mark(group(set),'Giá trưng bày','Giá xoay giúp nhiều bạn nhìn thấy bìa sách và chọn cuốn mình thích.');
 cylinder(display,0,-.994,0,.861,.152,dark,.762,64);cylinder(display,0,-.86,0,.168,.148,brass);
 const spin=group(display,0,-.766,0);cylinder(spin,0,0,0,1.241,.119,light,1.247,64);ring(spin,0,0,0,1.236,.022,brass).rotation.x=P/2;
 cylinder(spin,0,.679,0,.063,1.335,wood);egg(spin,0,1.451,0,.106,.123,.106,brass);
 const labels=['Mây','Hạt nhỏ','Cá vàng'],books=[];
 for(let i=0;i<3;i++){
  let rack=group(spin);rack.rotation.y=-i*tau/3;
  let k=mark(group(rack,0,.719,.661),['Sách Mây','Sách Hạt nhỏ','Sách Cá vàng'][i],['Bìa xanh và đám mây giúp em dự đoán chủ đề bầu trời.','Bìa có cây mầm gợi một hành trình từ hạt thành cây.','Bìa có chú cá bơi gợi thế giới dưới nước.'][i]);books.push(k);
  let color=['#32618c','#346b4e','#a24b34'][i],m=grain(color,1);
  for(let s of [-1,1])rounded(k,0,0,.083*s,.931,1.265,.026,.039,m);
  rounded(k,0,0,0,.896,1.196,.137,.024,0xf9e7bc);cylinder(k,-.448,0,0,.098,1.237,m);
  badge(k,0,.362,.11,.788,.259,labels[i],'#ffefb9',color,.747);
  if(!i){for(let j=0;j<3;j++)egg(k,-.204+.183*j,-.053+(j%2)*.091,.126,.168,.113,.041,0xfff7dd);for(let j=0;j<4;j++)rod(k,[-.265+j*.135,-.241,.114],[-.304+j*.135,-.372,.12],.016,0x99d8ed)}
  if(i===1){rod(k,[0,-.406,.143],[0,.031,.143],.019,0xc0e261);for(let s of [-1,1])egg(k,.118*s,-.093+.052*s,.149,.185,.073,.039,0xbddd5b).rotation.z=.51*s;egg(k,0,-.398,.154,.103,.072,.048,0xe3944c)}
  if(i===2){egg(k,-.041,-.113,.141,.26,.169,.063,0xffb227);rod(k,[.125,-.114,.139],[.317,-.109,.139],.017,0xf49521,.153,3);egg(k,-.168,-.065,.201,.027,.028,.014,0x263842)}
  box(rack,0,.074,.796,1.047,.096,.078,wood);box(rack,0,.611,.448,.68,1.024,.062,wood).rotation.x=.103;
 }
 const donation=mark(group(set,1.163,-1.059,.541),'Hộp góp sách','Chọn sách còn nguyên và được gia đình đồng ý cho tặng. Đặt sách sạch vào hộp.');
 plank(donation,0,.048,0,.888,.767,.083,wood);for(let s of [-1,1]){box(donation,s*.419,.282,0,.046,.547,.739,wood);box(donation,0,.278,s*.356,.841,.521,.051,light)}
 badge(donation,0,.281,.389,.733,.244,'Góp sách','#194559','#f8e3a9',.633);
 for(let i=0;i<6;i++)rounded(donation,-.302+.117*i,.406,0,.107,.748,.491,.023,[0x264970,0x9d523b,0x2c826e][i%3]);
 return u=>{spin.rotation.y=tau*ease(u)*.66666;books.forEach((k,i)=>{let a=cos(spin.rotation.y-i*tau/3);k.rotation.x=-.102-.092*a;k.position.y=.74+.129*max(a,0)})}
};
scenes[8]=function(){
 const {plank}=TN163();plank(set,0,-.983,0,3.47,1.953,.164,0x316f82);
 const pool=mark(group(set,-.613,-.842,-.035),'Bể bơi','Chỉ đến bể bơi khi được phép và có người lớn có trách nhiệm giám sát.');
 const water=texture((a,n)=>{a.fillStyle='#318fa9';a.fillRect(0,0,n,n);for(let j=0;j<700;j++){a.fillStyle='#9beee03e';a.fillRect(n*rand(),n*rand(),rand()*58,1+rand()*3)}},256,.21);
 const waves=V157.patch(pool,45,28,(a,b)=>[(a-.5)*1.907,.014*sin(29*a+21*b),1.46*(b-.5)],water);
 for(let j=0;j<3;j++)for(let i=0;i<18;i++)bud(pool,-.897+i*.104,.017,-.39+.39*j,.047,.024,.027,(i%3)?0xf4f5dd:0xda5436);batch(pool);
 for(let s of [-1,1]){box(pool,0,0,s*.801,2.089,.129,.124,0xe8dfc6);box(pool,1.014*s,0,0,.132,.121,1.646,0xe8dfc6)}
 const ladder=mark(group(pool,-.619,.066,-.631),'Thang bể bơi','Lối lên xuống bể dành cho người được phép bơi. Không đùa nghịch ở đây.');
 for(let s of [-1,1])tube(ladder,[[s*.18,0,-.143],[s*.18,.36,-.143],[s*.18,.424,.03],[s*.18,.282,.176],[s*.18,-.097,.176]],.021,steel);
 for(let j=0;j<3;j++)rod(ladder,[-.18,.051+j*.09,.17],[.18,.051+j*.09,.17],.014,steel);
 for(let i=0;i<8;i++)for(let j=0;j<5;j++)box(set,.543+j*.23,-.834,-.763+i*.211,.222,.159,.206,(i+j)%2?0xe2b77c:0xf0cf9d);
 const gate=mark(group(set,.439,-.737,-.754),'Cổng chắn','Cổng khép báo hiệu em phải dừng lại ở ngoài, không trèo qua hoặc tự mở.');
 for(let i=0;i<9;i++)rod(gate,[0,.014,i*.177],[0,.788,i*.177],.019,0x204c63);
 for(let y of [.059,.768])rod(gate,[0,y,-.017],[0,y,1.455],.029,0x205d6e);
 const buoy=mark(group(set,1.036,.027,-.656),'Phao tròn','Phao là dụng cụ hỗ trợ cứu hộ. Có phao vẫn cần người lớn giám sát.');
 rod(buoy,[0,-.833,-.072],[0,.475,-.071],.028,steel);ring(buoy,0,0,0,.323,.088,0xe5682a);
 for(let j=0;j<4;j++)mesh(buoy,new T.TorusGeometry(.326,.092,11,17,.365),0xfff6de).rotation.z=.61+j*P/2;
 const ball=group(set);egg(ball,0,0,0,.176,.176,.176,0xe5b42d);for(let i of [-1,1])ring(ball,0,.064*i,0,.163,.011,0x29768e).rotation.x=P/2;
 return u=>{let a=ease(u*1.623),b=ease((u-.268)*1.364);gate.rotation.y=1.049*(1-a);ball.position.set(1.361-.552*sin(P*b),-.562+.121*abs(sin(P*b*2)),.189+.469*b);ball.rotation.z=4*a;waves.position.y=.014*sin(13*u)}
};
scenes[9]=function(){
 const {plank}=TN163();plank(set,0,-1.008,0,3.427,1.938,.122,grain('#c39b6b',1));
 const bed=mark(group(set,-.461,-.933,-.306),'Bồn hoa','Nhặt giấy sạch rơi bên ngoài bồn, không giẫm lên hoa. Báo thầy cô nếu thấy mảnh sắc nhọn.');
 plank(bed,0,.139,0,2.119,.861,.251,wood);plank(bed,0,.269,0,2.059,.774,.036,grain('#6a4635',1));
 for(let s of [-1,1])for(let i=0;i<9;i++)rounded(bed,-.928+i*.231,.164,.417*s,.207,.307,.056,.029,i%2?0xa54e2d:0xc37345);
 const stems=[];for(let i=0;i<12;i++){let x=-.877+.158*i,k=group(bed,x,.276,(i%2?1:-1)*.183),h=.397+.383*rand();stems.push([k,i]);rod(k,[0,0,0],[0,h,0],.013,0x488439);V157.flora(k,0,0,0,.494,6);V157.flower(k,0,h,0,.153,[0xe24a35,0xf8b731,0xffe9bd][i%3]).rotation.x=-.322;batch(k)}
 const bin=mark(group(set,1.153,-.935,-.211),'Thùng rác','Bỏ giấy vụn vào nơi quy định để sân không còn rác bay.');
 cylinder(bin,0,.382,0,.296,.766,0x267568,.374,32);for(let i=0;i<14;i++){let a=i*tau/14;rod(bin,[.296*cos(a),.043,.296*sin(a)],[.373*cos(a),.752,.373*sin(a)],.009,0x348875)}
 cylinder(bin,0,.771,0,.347,.012,0x152f31);ring(bin,0,.764,0,.369,.026,0x1d4f43).rotation.x=P/2;
 const lid=group(bin,0,.789,-.384);cylinder(lid,0,0,.384,.414,.053,0x3d9a68);rod(lid,[-.114,.059,.385],[.114,.059,.385],.029,0x124d49);
 const tongs=mark(group(set),'Kẹp gắp rác','Dùng dụng cụ vừa tay khi có thầy cô hướng dẫn. Đeo găng tay và rửa tay sau khi dọn.');
 const jaws=[];for(let s of [-1,1]){let k=group(tongs);jaws.push([k,s]);rod(k,[0,.754,0],[s*.083,.014,0],.014,steel);rounded(k,s*.078,.053,0,.054,.109,.14,.017,0xe7a222);rod(k,[0,.751,0],[s*.056,.598,0],.031,0x155368)}
 const paper=group(set);for(let i=0;i<12;i++)bud(paper,.049*sin(i),.044*sin(2.4*i),.089*cos(i),.089,.048,.073,i%2?0xfef2cb:0xe2c88e).rotation.z=i;batch(paper);
 return u=>{let a=ease((u-.141)*1.545),b=ease((u-.787)*4.7);lid.rotation.x=-1.837*ease(3*u)*(1-ease(6*u-5));
 let x=-.836+1.981*a,y=-.823+.943*a+.623*sin(a*P),z=.611-.798*a;paper.position.set(x,y-.547*b,z);paper.rotation.z=a*3;paper.visible=b<.55;
 tongs.position.set(x,y+.332*(1-ease(u*6))+.396*b,z);for(let [k,s]of jaws)k.rotation.z=s*(.219*(1-ease(7*u))+.244*b);stems.forEach(([k,i])=>k.rotation.z=.048*sin(i+8*u))}
};


scenes[10]=function(){
 const books=mark(group(set),'Quầy sách','Một góc trưng bày sách trong ngày hội đọc ở trường.'),page=mark(group(set),'Cuốn sách mở','Lật từng trang bằng tay sạch để sách dùng được lâu.'),basket=mark(group(set),'Hộp gom giấy','Giấy vụn sạch được gom riêng theo hướng dẫn của trường.'),plant=mark(group(set),'Chậu cây','Cây đặt gọn bên quầy giúp góc đọc thêm xanh.');
 V157.base(set,wood);let cloth=grain('#275c68',1),paper=grain('#fff1cf',1),ink=0x204d58;
 let shelf=group(books,-.204,-.863,-.572);
 for(let i of [0,.766,1.132])box(shelf,0,i,0,2.501,.069,.542,light);
 for(let s of [-1,1])box(shelf,1.198*s,.572,0,.074,1.166,.537,dark);
 rounded(shelf,0,1.423,-.022,2.387,.411,.05,.076,cloth);badge(shelf,0,1.423,.019,2.215,.304,'NGÀY HỘI ĐỌC SÁCH','#ffe98e','#275c68',.685);
 for(let i=0;i<14;i++){let h=.413+.264*rand(),x=-1.062+.162*i,c=[0xae493b,0x286364,0xde9437,0x3b527a][i%4];rounded(shelf,x,.046+h*.5,0,.127,h,.425,.024,c);
  for(let j of [.092,.137,h-.037])box(shelf,x,j,.219,.113,.016,.008,0xf4cf7d)}
 for(let j=0;j<3;j++){let b=group(shelf,-.732+.728*j,.9,0);b.rotation.z=.021*(j-1);for(let k=0;k<3;k++)box(b,0,-.061+.087*k,0,.661,.076,.431,[cloth,0xb55c33,0xd49c3a][(j+k)%3])}batch(shelf);
 page.position.set(-.423,-.804,.416);page.rotation.y=.076;
 for(let s of [-1,1]){let side=group(page);side.rotation.z=.063*s;rounded(side,.533*s,0,0,1.066,.913,.061,.034,cloth).rotation.x=-P/2;
  for(let i=0;i<6;i++)box(side,.514*s,.05+.018*i,0,.994,.016,.854,paper);
  for(let i=0;i<7;i++)box(side,.499*s,.157,-.306+.099*i,.76-.074*(i%3),.006,.012,0x866e50)}
 let flip=group(page,0,.16,0);
 V157.patch(flip,34,22,(a,b)=>[a*.992,.009+.058*sin(P*a),.846*(b-.5)],paper);
 for(let j=0;j<8;j++)tube(flip,Array.from({length:10},(_,k)=>{let x=.091+k*.083;return [x,.012+.058*sin(P*x/.992),-.318+j*.092]}),.005,ink);
 for(let j=0;j<5;j++)V157.flower(plant,1.391+.181*cos(2.4*j),-.13+.119*sin(2.4*j),-.469+.126*sin(j),.093,j%2?0xe3843a:0xf9c764);
 cylinder(plant,1.409,-.667,-.474,.174,.397,0x99523d,.259);ring(plant,1.409,-.47,-.474,.251,.027,0xc97849).rotation.x=P/2;
 for(let i=0;i<18;i++)leaf(plant,1.408,-.469,-.473,.357+rand()*.277,.113,.272+.645*rand(),i*2.4);batch(plant);
 basket.position.set(1.183,-.878,.433);
 for(let j=0;j<2;j++)ring(basket,0,.027+.484*j,0,.242+.079*j,.025,0x24585c).rotation.x=P/2;
 for(let i=0;i<24;i++){let t=tau*i/24;rod(basket,[.241*cos(t),.029,.241*sin(t)],[.319*cos(t+.171),.502,.319*sin(t+.171)],.013,0x3a8079)}
 cylinder(basket,0,.034,0,.242,.034,ink);let scrap=group(basket);
 for(let i=0;i<5;i++)bud(scrap,.033*cos(2*i),.021*sin(i),.034*sin(i*2),.081,.061,.073,paper).rotation.z=2*i;
 return u=>{let f=ease((u-.369)/.612);flip.rotation.z=.061+(P-.127)*ease(u*1.842);scrap.position.set(-.711+.711*f,.125+.067*f+.873*sin(P*f),.061);scrap.rotation.z=5*f}
};
scenes[11]=function(){
 const shop=mark(group(set),'Kệ đồ dùng','Quan sát nhãn giá trước khi chọn món cần mua.'),book=mark(group(set),'Vở ô li','Vở dùng để viết bài. Kiểm tra số vở còn lại trước khi mua.'),pencil=mark(group(set),'Bút chì','Bút chì dùng để viết, vẽ và làm bài tập.'),bag=mark(group(set),'Giỏ mua hàng','Chọn đồ cần dùng trước, tránh mua thêm vì thấy đẹp.'),toy=mark(group(set),'Ô tô đồ chơi','Đồ chơi có thể để sau nếu em cần mua đồ học tập.');
 V157.base(set,grain('#b88558'));let jade=mat(0x267069,.426),yellow=mat(0xf4b439,.36),rubber=mat(0x30323c,.79);
 let counter=group(shop,-.432,-.863,-.349);
 for(let j of [0,.392])rounded(counter,0,j,0,2.269,.082,.901,.033,light);
 for(let j of [-1,1])box(counter,j*1.074,.211,0,.063,.409,.811,wood);
 rounded(counter,0,.832,-.438,2.269,1.272,.061,.074,wood);
 for(let j=0;j<3;j++){let x=-.745+.742*j;rounded(counter,x,.259,.471,.669,.286,.03,.035,jade);badge(counter,x,.259,.496,.621,.221,['6 000 đ','3 000 đ','15 000 đ'][j],'#fffad9','#226861',.719)}
 for(let j=0;j<3;j++){let x=-1.189+.049*j,z=-.632+.113*j;rounded(shop,x,.052,z,.493,.902,.079,.023,j%2?0xbf5337:0x325986);box(shop,x,.127,z+.047,.275,.146,.014,0xffefca)}
 let notebook=group(book);rounded(notebook,0,0,0,.484,.904,.064,.027,0x307bb0);box(notebook,-.177,0,.036,.031,.893,.017,0x163c5d);rounded(notebook,.03,.123,.036,.271,.213,.008,.026,0xfff2ce);badge(notebook,.029,.128,.054,.246,.137,'VỞ','#274559','#fff2ce',.77);
 let cup=group(shop,-.455,-.428,-.314);cylinder(cup,0,.184,0,.18,.364,jade,.211);
 for(let i=0;i<9;i++){let x=.091*cos(i*2.4),z=.101*sin(i*2.4);rod(cup,[x,.064,z],[x*1.6,.754+.12*sin(i),z*1.6],.031,[0xd7892b,0xb83d22,0x176154][i%3],.031,6)}
 let pen=group(pencil);cylinder(pen,0,0,0,.061,.827,yellow,.061,6);cylinder(pen,0,.465,0,.062,.11,light,.019,6);cylinder(pen,0,.535,0,.02,.035,0x32333b,.003);cylinder(pen,0,-.442,0,.063,.061,steel);cylinder(pen,0,-.504,0,.061,.069,0xdf7868);
 toy.position.set(.323,-.416,-.285);
 rounded(toy,0,.15,0,.609,.186,.332,.052,0x9c3a29);rounded(toy,-.038,.276,0,.367,.17,.305,.055,0xe49633);
 for(let s of [-1,1]){box(toy,-.052,.28,.155*s,.264,.106,.014,0x334e5d);for(let j of [-1,1]){ring(toy,j*.186,.096,.159*s,.072,.026,rubber);rod(toy,[j*.186,.096,.13*s],[j*.186,.096,.187*s],.047,steel)}}
 bag.position.set(1.077,-.851,.446);
 rounded(bag,0,.056,0,1.139,.095,.748,.038,jade);
 for(let j of [-1,1]){rounded(bag,0,.487,.357*j,1.164,.087,.049,.027,jade);box(bag,.549*j,.477,0,.062,.091,.729,jade);
  for(let i=0;i<13;i++)box(bag,.083*(i-6),.269,.348*j,.041,.411,.031,0x438d7e);for(let i=0;i<7;i++)box(bag,j*.531,.269,.091*(i-3),.034,.417,.047,0x438d7e);
  tube(bag,[[-.524,.497,.29*j],[-.419,.686,.463*j],[.411,.686,.463*j],[.522,.497,.29*j]],.027,0xedaa3a)}
 batch(bag);
 return u=>{let p=ease((u-.081)/.452),q=ease((u-.479)/.493);
  notebook.position.set(-1.11+2.013*p,.048-.348*p+.614*sin(P*p),-.143+.496*p);notebook.rotation.z=-.084+.219*p;
  pen.position.set(-.337+1.667*q,.134-.326*q+.592*sin(P*q),-.067+.584*q);pen.rotation.z=-.195-.132*q}
};
scenes[12]=function(){
 const scale=mark(group(set),'Cân đĩa','Cân giúp so sánh sức nặng. Đây là cân minh hoạ, không dùng để đo khối lượng thật.'),apples=mark(group(set),'Táo đỏ','Táo ở quầy giả định này bán theo từng quả.'),price=mark(group(set),'Bảng giá','Mỗi quả táo có giá 4 000 đồng trong trò chơi mua bán.'),money=mark(group(set),'Phiếu mua hàng','Các phiếu dùng để đóng vai trả tiền và nhận lại tiền thừa.');
 V157.base(set,wood);let blue=mat(0x2c7068,.376,.224),ivory=mat(0xfaefce,.564),red=grain('#b83425',1),appleList=[];
 scale.position.set(-.856,-.879,-.143);
 rounded(scale,0,.084,0,1.155,.158,.849,.047,blue);rounded(scale,0,.466,0,.906,.704,.55,.128,blue);
 rod(scale,[0,.486,.264],[0,.486,.33],.387,ivory);ring(scale,0,.486,.335,.388,.022,brass);
 for(let j=-14;j<=14;j++){let t=j*.158;box(scale,.328*sin(t),.486+.328*cos(t),.34,.011,j%4?.035:.077,.014,0x344e4b).rotation.z=-t}
 let hand=group(scale,0,.486,.365);rod(hand,[0,-.041,0],[0,.263,0],.027,0xc84926,.006);egg(scale,0,.486,.386,.041,.041,.025,brass);
 let pan=group(scale);cylinder(pan,0,-.125,0,.092,.312,steel);mesh(pan,new T.LatheGeometry([[.005,0],[.283,.013],[.503,.063],[.613,.175],[.613,.192],[.588,.174],[.449,.079],[.213,.031],[0,.026]].map(a=>new T.Vector2(...a)),52),steel);
 let crate=group(apples,.783,-.858,-.374);
 for(let j=0;j<6;j++)box(crate,-.562+.223*j,.031,0,.215,.046,.659,light);
 for(let s of [-1,1]){for(let j=0;j<3;j++){box(crate,0,.072+.106*j,.339*s,1.428,.081,.037,wood);box(crate,.693*s,.072+.106*j,0,.044,.081,.654,wood)}}
 for(let i=0;i<7;i++){
  let x=.273+.331*(i%4)+.065*Math.floor(i/4),z=i<4?-.541:-.194,g=group(apples,x,-.581,z);appleList.push([g,x,z]);
  V157.patch(g,32,26,(a,b)=>{let t=tau*a,r=.174*pow(sin(P*b),.67)*(1+.029*cos(5*t))*(.888+.19*b);return [r*cos(t),-.149*cos(P*b)+.034*cos(P*2*b)*sin(P*b),r*sin(t)]},red);
  rod(g,[0,.116,0],[.017,.215,.011],.012,dark);leaf(g,.013,.179,.014,.143,.073,1.249,.861+2*i,0x64893c)
 }
 price.position.set(.894,.306,-.673);rod(price,[0,-.986,0],[0,.131,0],.032,dark);rounded(price,0,.125,0,1.251,.629,.05,.073,0x205958);badge(price,0,.266,.037,1.042,.197,'1 QUẢ TÁO','#ffe4a0','#205958',.782);badge(price,0,.024,.037,1.048,.249,'4 000 đ','#fff9d6','#205958',.828);
 let tags=[];for(let i=0;i<2;i++){let g=group(money);tags.push(g);let c=i?0xc97a33:0x345e94;rounded(g,0,0,0,.846,.442,.033,.051,c);badge(g,0,.095,.024,.741,.136,i?'TRẢ LẠI':'PHIẾU MUA','#ffefd2',i?'#c97a33':'#345e94',.71);badge(g,0,-.075,.024,.749,.171,i?'2 000 đ':'10 000 đ','#ffffee',i?'#c97a33':'#345e94',.839)}
 return u=>{let load=0;for(let j=0;j<2;j++){let f=ease(3*u-j);load+=ease((f-.811)/.189);let [g,x,z]=appleList[4+j];g.position.set(x*(1-f)+(-1.059+.379*j)*f,-.581+.975*f+.643*sin(P*f)-.036*load,z*(1-f)-.143*f)}
  pan.position.y=1.115-.036*load;hand.rotation.z=-.758*load;let q=ease(3*u-2);
  tags[0].position.set(.512,-.606+.341*q,.632-.108*q);tags[1].position.set(1.255,-.557,.647);tags[1].scale.setScalar(.001+.999*q);tags.forEach(g=>g.rotation.x=-.334)}
};
scenes[13]=function(){
 const bridge=mark(group(set),'Đường sắt','Hai thanh ray chạy song song trên cầu, bên dưới là những thanh tà vẹt.'),train=mark(group(set),'Tàu hoả','Bánh tàu lăn trên đường ray. Tàu chở người hoặc hàng hoá.'),river=mark(group(set),'Đường thuỷ','Lòng sông tạo lối đi cho thuyền.'),boat=mark(group(set),'Thuyền chở hàng','Hàng được xếp vào khoang để chở theo đường thuỷ.');
 let water=V157.sea(river),iron=mat(0x44767b,.4,.349),granite=grain('#8b8f83',1);
 for(let s of [-1,1]){let x=1.353*s;
  box(bridge,x,-.41,-.398,.302,.951,.621,granite);box(bridge,x,.081,-.398,.423,.105,.751,granite);box(bridge,x,-.746,-.398,.469,.188,.752,granite);
  for(let j=0;j<4;j++)box(bridge,x,-.122-j*.141,-.078,.319,.029,.036,0xbfb9a0)}
 box(bridge,0,.148,-.398,3.41,.086,.801,iron);
 for(let j=0;j<21;j++)box(bridge,-1.568+.157*j,.216,-.398,.079,.05,.669,wood);
 for(let s of [-1,1]){box(bridge,0,.259,-.398+.183*s,3.419,.047,.052,steel);box(bridge,0,.073,-.398+.348*s,3.403,.071,.062,iron);box(bridge,0,-.121,-.398+.348*s,3.403,.053,.062,iron);
  for(let j=0;j<16;j++)rod(bridge,[-1.669+.209*j,j%2?.059:-.104,-.398+.348*s],[-1.46+.209*j,j%2?-.104:.059,-.398+.348*s],.024,iron)}
 batch(bridge);let wheels=[];
 for(let j of [0,1]){let car=group(train,.417-.859*j,0,0);
  rounded(car,0,.351,0,.814,.389,.462,.059,j?0xe3d4b5:0xc64330);rounded(car,0,.569,0,.817,.061,.478,.029,0x324958);box(car,0,.167,0,.751,.053,.429,0x20343d);
  for(let s of [-1,1]){box(car,0,.237,.237*s,.804,.047,.014,j?0x246883:0xe7b332);
   for(let i=0;i<4;i++)rounded(car,-.277+.184*i,.421,s*.232,.132,.143,.014,.017,0x224959);
   for(let k of [-1,1]){let w=group(car,k*.253,.081,s*.184);wheels.push(w);rod(w,[0,0,-.029],[0,0,.029],.084,0x2c3237);ring(w,0,0,.03*s,.059,.009,steel);rod(w,[0,-.056,.033*s],[0,.056,.033*s],.009,steel)}
   if(j===0)egg(car,.407,.288,s*.124,.014,.031,.036,0xffedb3)}
  if(j===0)box(car,.411,.421,0,.02,.148,.366,0x243e46)
 }
 let skiff=group(boat);V157.hull(skiff,1.337,.257,.478,grain('#387d72'));
 for(let j of [-1,1]){box(skiff,.202,.358,.123*j,.332,.242,.026,0xeaaf4c);box(skiff,.202,.391,.139*j,.217,.102,.019,0x243f55)}
 rounded(skiff,.201,.501,0,.422,.059,.367,.025,0xe3d6ad);cylinder(skiff,.281,.593,0,.043,.164,0x393b3c);
 for(let j=0;j<3;j++)for(let k of [-1,1]){let g=group(skiff,-.387+.142*j,.346,.089*k);box(g,0,0,0,.132,.177,.166,light);box(g,0,0,.085*k,.023,.189,.014,wood)}
 return u=>{water(u);let t=ease(u);train.position.set(-.786+1.583*t,.281,-.398);wheels.forEach(w=>w.rotation.z=-1.583*t/.084);skiff.position.set(.907-1.801*u,-.858+.014*sin(18*u),.519+.074*sin(P*u));skiff.rotation.set(.056*sin(15*u),.129-.224*u,-.024*sin(13*u))}
};
scenes[14]=function(){
 const bus=mark(group(set),'Xe buýt','Xe giảm tốc rồi dừng hẳn ở bến trước khi mở cửa.'),door=mark(group(set),'Cửa lên xe','Đợi xe dừng và cửa mở, nhường người xuống rồi mới lên lần lượt.'),queue=mark(group(set),'Hàng người chờ','Các bạn đứng trên vỉa hè, cách mép đường và không chen lấn.'),stop=mark(group(set),'Cột bến','Nơi có biển bến xe buýt là chỗ để chờ xe.');
 V157.base(set,grain('#565d5e',1));let teal=mat(0x1b807b,.366,.124),windows=mat(0x213c51,.247,.19);
 box(set,0,-.822,.603,3.396,.148,.702,grain('#babbaf',1));for(let j=0;j<15;j++)box(set,-1.575+.224*j,-.742,.343,.207,.026,.158,j%2?0xe5c551:0xffefa4);
 bus.position.z=-.314;
 rounded(bus,0,.354,0,2.161,.417,.684,.091,teal);rounded(bus,0,.794,0,2.146,.571,.681,.085,0xf5d79a);rounded(bus,0,1.102,0,2.167,.096,.691,.048,teal);
 for(let s of [-1,1]){for(let j=0;j<4;j++)rounded(bus,-.832+.311*j,.801,.344*s,.259,.364,.02,.034,windows);
  box(bus,-.351,.469,.348*s,1.293,.071,.031,0xe6ac37);
  box(bus,1.067*s,.804,0,.035,.385,.55,windows);egg(bus,1.064,.329,.229*s,.031,.071,.056,0xffeea7)}
 let tires=[];for(let s of [-1,1])for(let j of [-1,1]){let o=group(bus,j*.748,.195,s*.343);tires.push(o);ring(o,0,0,0,.142,.052,0x23262a);rod(o,[0,0,-.051],[0,0,.051],.103,steel);for(let k=0;k<6;k++)bud(o,.069*cos(k*P/3),.069*sin(k*P/3),.056*s,.014,.014,.01,0x304153)}
 let entry=group(door,.488,.569,.363);rounded(entry,0,0,0,.438,.857,.024,.028,0x243744);
 for(let j=0;j<2;j++)box(entry,0,-.398+.083*j,.047-j*.011,.417,.032,.086,0xeadeab);
 let doors=[];for(let j of [-1,1]){let o=group(entry);doors.push([o,j]);rounded(o,0,0,.076,.192,.806,.022,.017,teal);box(o,0,.124,.094,.153,.467,.017,windows);box(o,0,-.264,.097,.154,.048,.018,0xffc353)}
 let walkers=[];for(let j=0;j<2;j++){
  let g=group(queue);g.scale.setScalar(.761+.074*j);walkers.push(g);let c=j?0x446897:0xc45230;
  cylinder(g,0,.47,0,.121,.316,c,.099);egg(g,0,.762,0,.146,.16,.149,0xd49366);egg(g,0,.824,.024,.158,.118,.149,0x382c29);
  rounded(g,0,.469,.097,.213,.256,.143,.039,j?0xd8a133:0x287b6c);
  for(let s of [-1,1]){rod(g,[.069*s,.347,0],[.069*s,.044,0],.048,0x233a57);egg(g,s*.069,.039,-.029,.057,.042,.092,dark);rod(g,[.091*s,.594,0],[.154*s,.354,-.072],.036,c);bud(g,.154*s,.341,-.073,.04,.038,.041,0xd59468)}
 }
 stop.position.set(-1.377,-.738,.732);cylinder(stop,0,.783,0,.029,1.566,steel);cylinder(stop,0,.036,0,.136,.067,dark);rounded(stop,0,1.381,0,.484,.571,.043,.043,0x275782);
 rounded(stop,0,1.388,.033,.333,.374,.014,.025,0xfbedd4);rounded(stop,0,1.414,.054,.238,.24,.014,.024,0x153f5d);box(stop,0,1.46,.073,.176,.076,.01,0xf9f7dc);
 for(let s of [-1,1]){bud(stop,s*.069,1.337,.074,.019,.019,.009,0xfaffef);box(stop,.066*s,1.272,.056,.051,.074,.016,0x243f5a)}
 return u=>{let f=ease(3*u),q=ease(3*u-1),p=ease(3*u-2);
  bus.position.set(-.607+1.071*f,-.878,-.314);door.position.copy(bus.position);tires.forEach(o=>o.rotation.z=-1.071*f/.195);
  doors.forEach(([o,j])=>o.position.x=j*(.106+.192*q));walkers.forEach((o,i)=>{let h=i?.217*p:p;o.position.set(.757-.473*i+.199*h,-.733+.016*sin(h*P*2),.635+.06*i-.361*h);o.rotation.y=-.547+.51*h})}
};
scenes[15]=function(){
 const van=mark(group(set),'Xe giao hàng','Xe tải chở rau từ nơi trồng tới điểm bán.'),leafy=mark(group(set),'Rổ rau tươi','Lá còn căng, nguyên vẹn. Em vẫn cần xem kĩ chất lượng và hỏi giá trước khi mua.'),wilt=mark(group(set),'Rổ rau héo','Lá mềm, rũ xuống và đã ngả vàng. Em nên cân nhắc độ tươi trước khi mua.'),stall=mark(group(set),'Sạp rau','Nơi người bán bày hàng để khách xem và chọn.');
 V157.base(set,grain('#a3a096',1));let green=grain('#498c39',1),yellow=grain('#b19b43',1),mint=mat(0x46766c,.444,.167),glass=mat(0x1f4556,.24,.12);
 let stand=group(stall,.817,-.865,.218);
 rounded(stand,0,.455,0,1.619,.09,.885,.046,wood);for(let s of [-1,1])for(let k of [-1,1])box(stand,s*.678,.206,.338*k,.061,.43,.064,dark);
 for(let s of [-1,1])rod(stand,[.713*s,.42,-.331],[.713*s,1.723,-.331],.029,steel);
 for(let i=0;i<10;i++){
  let x=-.842+.17*i,c=i%2?0xf1d59b:0xb54831;
  V157.patch(stand,5,18,(a,b)=>[x+.17*a,1.764-.236*b*b,-.583+1.117*b],c);
  V157.patch(stand,12,4,(a,b)=>[x+.17*a,1.531-b*(.093+.056*sin(a*P)),.534],c)}
 for(let [g,idx] of [[leafy,0],[wilt,1]]){
  cylinder(g,0,.085,0,.277,.171,light,.339,38);for(let j=0;j<5;j++)ring(g,0,.026+.038*j,0,.286+.013*j,.008,wood).rotation.x=P/2;
  for(let j=0;j<5;j++){let a=j*2.4,x=.156*cos(a),z=.15*sin(a);
   for(let k=0;k<8;k++){let t=k*2.4+a;let o=group(g,x,.148,z);o.rotation.y=t;o.rotation.x=idx?1.224+rand()*.283:.347+rand()*.623;
    V157.patch(o,10,18,(a,b)=>[(a-.5)*.165*pow(sin(P*b),.59)*(1+.074*sin(29*b)),b*(idx?.255:.383),.048*sin(P*b)+.014*cos(11*a)*b+(idx?.135*b*b:0)],idx?yellow:green);
    tube(o,[[0,0,0],[0,.112,.049],[0,idx?.231:.32,idx?.124:.027]],.005,idx?0xd2bf75:0xc1d16f)
   }}
 }
 wilt.position.set(1.213,-.364,.173);
 let tires=[];
 rounded(van,0,.209,0,1.476,.174,.618,.047,mint);rounded(van,-.484,.536,0,.524,.631,.607,.09,0xd08932);rounded(van,-.469,.904,0,.548,.071,.653,.032,mint);
 for(let s of [-1,1]){rounded(van,-.508,.665,.309*s,.365,.284,.011,.034,glass);box(van,.255,.373,.314*s,.934,.239,.053,wood);egg(van,-.742,.38,.209*s,.024,.045,.058,0xffeca3);
  for(let j of [-1,1]){let g=group(van,j*.487,.171,.326*s);tires.push(g);ring(g,0,0,0,.126,.044,0x272928);rod(g,[0,0,-.036],[0,0,.036],.084,steel);box(g,0,0,.044*s,.126,.024,.01,0x283f41)}}
 box(van,-.748,.68,0,.014,.242,.49,glass);
 return u=>{let f=ease(3*u),p=ease((u-.368)/.469);let x=-.762-.201*f;
  van.position.set(x,-.856,-.23+.227*f);tires.forEach(o=>o.rotation.z=.201*f/.17);
  leafy.position.set((x+.258)*(1-p)+.423*p,-.566+.201*p+.651*sin(P*p),van.position.z*(1-p)+.171*p)}
};
scenes[16]=function(){
 const bank=mark(group(set),'Luống đất','Đất bên bờ cao hơn mặt nước. Đây là nơi cây ngô mọc.'),corn=mark(group(set),'Cây ngô','Rễ ngô bám trong đất trên cạn. Cây cần nước nhưng không nên để gốc ngập lâu.'),float=mark(group(set),'Bèo tây','Cuống lá phồng giúp bèo nổi và trôi trên mặt nước.'),roots=mark(group(set),'Rễ bèo','Chùm rễ nhỏ buông xuống nước bên dưới cụm lá nổi.');
 const {base,patch}=V157,earth=grain('#8f5b3a',1),moss=grain('#849645',1),maize=grain('#598735',1),herb=grain('#3f8d41',1),lightG=grain('#83aa44',1);
 base(set,grain('#436b66',1),-.91,1.911);
 let waterMat=new T.MeshStandardMaterial({color:0x279eaa,transparent:true,opacity:.301,roughness:.21,depthWrite:false,side:T.DoubleSide});
 patch(set,60,32,(a,b)=>[-.453+2.127*a,-.254+.009*sin(31*a+41*b)+.01*sin(57*a-23*b),1.686*(b-.5)],waterMat);
 for(let s of [-1,1])box(set,.613,-.568,.837*s,2.113,.617,.012,waterMat);
 box(set,1.672,-.569,0,.014,.621,1.679,waterMat);
 for(let i=0;i<65;i++){let x=rand()*1.948-.353,z=rand()*1.494-.754;bud(set,x,-.852,z,.097,.041,.064,i%2?0xb9a47f:0x817468)}
 batch(set);
 let edge=b=>-.352+.064*sin(11*b)+.045*cos(6*b);
 patch(bank,42,24,(a,b)=>[-1.648+(1.648+edge(b))*a,-.092+.064*sin(4*a)*sin(8*b),1.711*(b-.5)],moss);
 patch(bank,36,12,(a,b)=>[edge(a)+.116*b,-.092+.064*sin(4)*sin(8*a)-.796*b,1.711*(a-.5)],earth);
 for(let s of [-1,1])patch(bank,42,14,(a,b)=>[-1.648+(1.648+edge(s<0?0:1))*a,-.092-.794*b,.854*s],earth);
 box(bank,-1.639,-.484,0,.031,.795,1.708,earth);
 let sprigs=[];
 for(let j=0;j<3;j++){let g=group(corn,-1.352+.341*j,-.111,-.273+.239*j);sprigs.push(g);let h=.871+.221*(j===1?1:0);
  rod(g,[0,0,0],[0,h,0],.029,0x80a03f,.014);
  for(let k=0;k<8;k++){let o=group(g,0,.084+k*h*.096,0);o.rotation.y=(k%2?1.428:-1.272)+.414*sin(j*2+k);
   let f=(a,b)=>[(a-.5)*.161*pow(sin(P*b),.629),(.251+.024*k)*sin(2.992*b)+.031*b,.407*b+.036*sin(P*a)];
   patch(o,10,24,f,k%2?maize:0x79a135);tube(o,Array.from({length:12},(_,i)=>f(.5,i/11)),.004,0xadbd57)}
  for(let k=0;k<7;k++)rod(g,[0,h-.056,0],[.087*cos(k*2.4),h+.102+.041*sin(k*2),.084*sin(k*2.4)],.009,0xcaa753,.005)
 }
 let tussles=[];
 for(let j=0;j<2;j++){let g=group(float),r=group(roots);tussles.push([g,r]);
  for(let i=0;i<8;i++){
   let a=i*2.4,t=.454+.585*(i%3)/2,o=group(g);o.rotation.y=a;o.rotation.x=t;
   egg(o,0,.187,0,.074,.157,.078,lightG);rod(o,[0,.247,0],[0,.368,0],.031,herb,.019);
   patch(o,26,22,(a,b)=>{let u=a*tau;return [.185*b*cos(u),.355+.166*b*(1+sin(u)),.147*b*sin(u)+.082*b*b]},herb);
   for(let k=-1;k<2;k++)tube(o,[[0,.365,-.04],[k*.039,.469,-.009],[k*.103,.594,.124]],.003,0x8cbe65)
  }
  for(let i=0;i<31;i++){let a=2.4*i,L=.319+.211*rand();let pts=Array.from({length:10},(_,k)=>[.096*cos(a)+k*.009*cos(a+.611)+.023*sin(.867*k+i),-.009-k*L/9,.093*sin(a)+.011*k*sin(a)]);tube(r,pts,.005,i%2?0x482d3c:0x553d37,14)}
 }
 return u=>{tussles.forEach(([g,r],j)=>{let x=.158+.681*j+.269*u,z=.237-.467*j+.086*sin(5*u+j);g.position.set(x,-.245+.017*sin(8*u+j),z);r.position.copy(g.position);g.rotation.y=.489*u+j;g.rotation.z=.043*sin(8*u+j);r.rotation.z=.112*sin(u*8-1+j)});sprigs.forEach((g,j)=>g.rotation.z=.053*sin(8*u+j))}
};
scenes[17]=function(){
 const rock=mark(group(set),'Bờ đá','Ếch có thể nghỉ trên bờ ẩm và xuống ao bơi.'),frog=mark(group(set),'Ếch đồng','Ếch trưởng thành sống được cả ở trên cạn và dưới nước.'),fish=mark(group(set),'Cá trong ao','Cá sống dưới nước, dùng vây để bơi.'),plant=mark(group(set),'Cây ven bờ','Bụi cây tạo chỗ ẩn cho các con vật nhỏ ở bờ ao.');
 const {base,patch,flora}=V157,granite=grain('#7e7b66',1),grass=grain('#607d35',1),green=grain('#669637',1),cream=0xe5d099;
 base(set,grain('#347f82',1));
 let water=new T.MeshStandardMaterial({color:0x69cede,transparent:true,opacity:.236,roughness:.216,side:T.DoubleSide,depthWrite:false});
 patch(set,90,42,(a,b)=>[(a-.5)*3.387,-.276+.016*sin(a*31+7*b)+.008*cos(b*29-a*15),1.832*(b-.5)],water);
 for(let s of [-1,1]){box(set,0,-.58,.916*s,3.382,.607,.014,water);box(set,1.691*s,-.58,0,.014,.607,1.829,water)}
 egg(rock,-1.111,-.487,.031,.641,.546,.774,granite);for(let i=0;i<39;i++)bud(rock,rand()*3.177-1.583,-.839,rand()*1.596-.797,.092+.11*rand(),.104,.114,i%2?granite:0x947553);batch(rock);
 for(let j=0;j<18;j++){let x=-1.321+.427*rand(),z=-.448+.247*rand();flora(plant,x,-.174,z,.387+.399*rand())}batch(plant);
 let body=group(frog),legs=[],feet=[];
 egg(body,-.095,.183,0,.301,.177,.216,green);egg(body,.041,.121,0,.246,.106,.196,cream);
 egg(body,.183,.254,0,.224,.16,.231,green);egg(body,.251,.228,0,.181,.084,.218,cream);
 for(let s of [-1,1]){
  egg(body,.247,.367,.139*s,.097,.093,.083,green);egg(body,.287,.38,.188*s,.066,.073,.061,0xd1ac3b);egg(body,.312,.393,.223*s,.043,.021,.038,0x192827);
  bud(body,.329,.403,.249*s,.011,.009,.009,0xffffff);bud(body,.381,.294,.067*s,.013,.009,.011,0x192a1f);
  tube(body,[[.418,.241,0],[.381,.232,.127*s],[.245,.228,.217*s],[.133,.254,.219*s]],.006,0x523621);
  let thigh=group(body,-.22,.154,.143*s),shin=group(thigh,.191,.015,.127*s),foot=group(shin,-.247,-.121,.031*s);legs.push([thigh,shin]);feet.push(foot);
  egg(thigh,.079,.026,.052*s,.155,.102,.099,green).rotation.y=-.487*s;
  rod(shin,[0,0,0],[-.247,-.121,.031*s],.057,green,.027);
  for(let i=-1;i<=1;i++){rod(foot,[0,0,0],[.177+.031*cos(i),-.021,.076*i],.017,green,.009);bud(foot,.177+.031*cos(i),-.021,.076*i,.021,.009,.019,0x90a84c)}
  let arm=group(body,.123,.162,.157*s);feet.push(arm);tube(arm,[[0,0,0],[.055,-.071,s*.089],[.149,-.141,s*.086]],.028,green);
  for(let j=-1;j<2;j++)rod(arm,[.144,-.138,s*.089],[.244,-.141,s*.089+.053*j],.011,green,.006)
 }
 for(let i=0;i<18;i++){let a=i*2.4,x=-.114+.154*cos(a),z=.139*sin(a);bud(body,x,.305+.01*sin(4*i),z,.031,.015,.027,grass)}
 let fin=group(fish,-.267,0,0);egg(fish,0,0,0,.315,.137,.099,0xef9039);
 for(let s of [-1,1]){
  egg(fish,.19,.037,.079*s,.041,.042,.016,0xffd997);egg(fish,.201,.036,.096*s,.018,.022,.009,0x253436);
  egg(fin,-.081,s*.05,0,.135,.053,.023,0xcd5528).rotation.z=-s*.43;
  egg(fish,-.012,-.024,.097*s,.096,.02,.057,0xc84c27).rotation.y=.427*s;
  for(let i=0;i<5;i++)for(let k=-1;k<=1;k++){let x=-.166+.063*i+.012*k,y=.048*k,z=.097*sqrt(max(0,1-pow(x/.315,2)-pow(y/.137,2)));bud(fish,x,y,z*s,.031,.021,.007,0xffb54f)}
 }batch(fish);
 let ripples=[];for(let i=0;i<3;i++){let r=ring(set,.573,-.248,.119,.297,.007,0xcaf3ec);r.rotation.x=P/2;ripples.push(r)}
 return u=>{let k=ease((u-.148)/.548),h=sin(P*k),swim=ease((u-.703)/.297);
  frog.position.set(-1.047+1.624*k+.38*swim,.046-.414*k+.601*h,.019+.171*k);body.rotation.z=.306*sin(k*tau)-.03;legs.forEach(([a,b])=>{a.rotation.z=-2.342*h-.421*swim;b.rotation.z=2.036*h+.515*swim});feet.forEach((o,i)=>o.rotation.z=i%2?.316*h:-1.984*h-.357*swim);
  fish.position.set(-.257+1.453*u,-.597+.071*sin(u*6),.599+.079*cos(u*7));fin.rotation.y=.669*sin(25*u);fish.rotation.y=.208*sin(9*u);
  ripples.forEach((o,j)=>{let p=ease((u-.566)/.432);o.scale.setScalar(.002+p*(2.396-.513*j));o.visible=p>.015})}
};


const baTN=(()=>{
 function lathe(g,x,y,z,profile,m,n=44){return mesh(g,new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),n),m,x,y,z)}
 function base(x=0,r=1.06,h=1.13){let g=group(set,x,-1.071,-.104);for(let [y,t,l,m]of [[.043,1,.085,dark],[.089,.98,.019,brass],[.122,.947,.058,0x264c55]])cylinder(g,0,y,0,r*t,l,m,r*t,64).scale.z=.56;rod(g,[0,.135,-.209],[0,h,-.209],.028,steel);rod(g,[0,h,-.209],[0,h,.098],.027,brass);return g}
 function spindle(g,A,B,r,m){let a=group(g);V157.patch(a,26,18,(u,t)=>[r*sin(u*tau)*pow(sin(P*t),.63),t-.5,r*cos(u*tau)*pow(sin(P*t),.63)],m);
  for(let j=0;j<11;j++){let q=j*tau/11;tube(a,Array.from({length:12},(_,i)=>{let t=.026+.946*i/11,s=(r+.001)*pow(sin(P*t),.63);return [s*sin(q),t-.5,s*cos(q)]}),.003,0xe98569,17)}
  let move=(p,q,w=1)=>{let x=v(...p),y=v(...q),d=y.clone().sub(x);a.position.copy(x.lerp(y,.5));a.scale.set(w,d.length(),w);a.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())};move(A,B);return move}
 function path(g,pts,r,c,n=38){let curve=new T.CatmullRomCurve3(pts.map(a=>v(...a)));let o=mesh(g,new T.TubeGeometry(curve,n,r,9,false),c);return {curve,o}}
 function trail(g,pts,col,r=.038,n=5){let c=new T.CatmullRomCurve3(pts.map(p=>v(...p))),dots=Array.from({length:n},()=>egg(g,0,0,0,r,r,r,col));return (u,interval=.064)=>{dots.forEach((m,i)=>{let q=u-interval*i;m.visible=q>=0&&q<=1;m.position.copy(c.getPointAt(clamp(q)))})}}
 return {lathe,base,spindle,path,trail}
})();
scenes[18]=function(){
 const pond=mark(group(set),'Ao nhỏ','Nước và bờ ao là nơi sống của nhiều cây và con vật.'),weed=mark(group(set),'Khóm lau','Lau mọc ven nước. Khi dọn rác không giẫm lên cây.'),trash=mark(group(set,-.193,-.738,.148),'Chai nhựa bỏ đi','Rác nhựa làm bẩn nơi sống của cây và động vật.'),net=mark(group(set),'Vợt vớt rác','Người lớn dùng vợt lấy rác trên mặt nước. Em không tự ra sát bờ.'),bin=mark(group(set,1.145,-.817,-.101),'Thùng thu gom','Rác được đưa vào nơi thu gom phù hợp.');
 let water=V157.sea(pond),glass=mat(0x8ecccc,.22,.08),reeds=grain('#775026',1);egg(weed,-1.209,-.839,-.356,.549,.151,.547,grain('#7e953b',1));
 for(let j=0;j<13;j++){let x=-1.16+.263*sin(j*2.4),z=-.432+.279*cos(j*2.4),h=.53+.744*rand();rod(weed,[x,-.761,z],[x+.092,h-.748,z],.013,0x658136,.008);egg(weed,x+.096,h-.709,z,.043,.169,.041,reeds).rotation.z=-.06;V157.flora(weed,x,-.732,z,.673,4)}batch(weed);
 let b=group(trash);b.rotation.z=-1.264;baTN.lathe(b,0,0,0,[[0,-.33],[.111,-.327],[.13,-.294],[.125,.107],[.115,.16],[.066,.218],[.054,.286]],glass);
 for(let y of [-.25,-.218,.13])ring(b,0,y,0,.125,.008,0x529099).rotation.x=P/2;
 cylinder(b,0,-.03,0,.13,.168,0xe9bb5d);cylinder(b,0,.286,0,.064,.071,0xb32d2e);
 let rim=group(net);ring(rim,0,0,0,.39,.022,steel).rotation.x=P/2;
 for(let i=-4;i<=4;i++){let a=i*.076,d=sqrt(.39*.39-a*a);
 for(let k=0;k<2;k++)tube(rim,Array.from({length:10},(_,j)=>{let x=d*(2*j/9-1);return k?[x,-.084*(1-x*x/(d*d)),a]:[a,-.082*(1-x*x/(d*d)),x]}),.005,0xe2d8bb,10)}
 rod(rim,[-.389,0,0],[-.922,.587,-.094],.034,steel);rod(rim,[-.922,.587,-.094],[-1.092,.751,-.117],.053,0x12716e);
 egg(pond,1.14,-.828,-.107,.607,.104,.672,0x99855f);
 baTN.lathe(bin,0,0,0,[[0,.011],[.326,.012],[.393,.77],[.387,.806],[.339,.806],[.278,.09],[0,.069]],0x216957);
 for(let y of [.067,.759])ring(bin,0,y,0,y>.3?.392:.342,.021,0x94b45a).rotation.x=P/2;
 let lid=group(bin,0,.793,-.369);cylinder(lid,0,.026,.369,.421,.071,0x88a841);rounded(lid,0,.092,.369,.195,.075,.072,.026,0x28644b);
 return u=>{water(u);let a=ease(u*3),c=ease(3*u-1),d=ease(3*u-2);lid.rotation.x=-1.911*(a-ease(8*u-7));rim.position.set(-.396+.203*a+1.342*c,-.856+.883*a+.395*c,.144-.227*c);rim.rotation.x=-1.198*d;
  trash.position.set(-.193+1.342*c,-.738+.888*a+.385*c-.988*d,.148-.226*c);trash.rotation.z=1.377*d}
};
scenes[19]=function(){
 const patch=mark(group(set),'Bồn đất','Đất dưới tán lá là nơi quan sát các con vật nhỏ trên cạn.'),plant=mark(group(set,-.84,-.796,-.112),'Cây dương xỉ','Tán lá xẻ nhỏ che một phần mặt đất.'),snail=mark(group(set,.383,-.769,.16),'Ốc sên','Ốc sên có vỏ cuộn và bò trên nền ẩm.'),lens=mark(group(set),'Kính lúp','Đưa kính lại gần vật muốn xem. Không nhìn thẳng Mặt Trời qua kính.');
 V157.base(patch,grain('#74503a',1),-.91,1.81);egg(patch,-.137,-.861,-.047,1.473,.083,.712,grain('#946b46',1));
 let green=grain('#62883e',1);for(let j=0;j<9;j++){let f=group(plant);f.rotation.y=j*2.4;
  let h=.624+.726*rand(),w=.541+.287*rand(),F=t=>[.019*sin(8*t),h*sin(t*1.92),w*(t*t)];
  tube(f,Array.from({length:16},(_,k)=>F(k/15)),.012,0x6b9437,18);
  for(let k=1;k<13;k++)for(let s of [-1,1]){let t=.22+.766*k/13,l=.214*sin(t*P*.863)+.023,p=leaf(f,...F(t),l,l*.376,1.056,s*1.21,j%2?green:0x426d38);p.rotation.z=-s*.421}batch(f)}
 for(let i=0;i<86;i++){let x=3.156*rand()-1.578,z=.627*rand()*2-.627;bud(patch,x,-.817,z,.044+.073*rand(),.033,.062,i%3?0x8b7654:0xa1a05b)}batch(patch);
 const brown=grain('#815639',1);egg(snail,0,.113,0,.493,.123,.165,0x97803c);egg(snail,.361,.183,0,.136,.183,.131,0xa18944);
 egg(snail,-.068,.332,0,.292,.303,.234,brown);
 tube(snail,Array.from({length:90},(_,i)=>{let a=i*.19,r=.011+.262*i/89;return [-.073+r*cos(a),.335+r*sin(a),.232*sqrt(1-(r/.294)**2)]}),.021,0xd6a058,106);
 for(let s of [-1,1]){tube(snail,[[.364,.266,.068*s],[.446,.371,.094*s],[.464,.481,.101*s]],.013,0x97803c);egg(snail,.464,.481,.101*s,.028,.029,.029,0x272722)}
 let pane=new T.MeshStandardMaterial({color:0xb5dfdd,transparent:true,opacity:.168,depthWrite:false});cylinder(lens,0,0,0,.461,.021,pane).rotation.x=P/2;
 for(let z of [-.017,.017])ring(lens,0,0,z,.461,.026,z<0?steel:brass);
 rod(lens,[.322,-.33,0],[.45,-.475,0],.043,brass);rod(lens,[.426,-.456,0],[.796,-.829,0],.069,dark,.094);egg(lens,.786,-.827,0,.098,.086,.087,brass);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);lens.position.set(-.879+.352*a+.798*b+.578*c,.571-.21*a-.511*b+.32*c,.664);lens.rotation.z=.554+.23*c;snail.position.x=.089+.171*a+.16*b+.288*c;snail.scale.x=1+.059*sin(u*6*P)}
};
scenes[20]=function(){
 const bank=mark(group(set),'Bờ cỏ','Cỏ ở trên cạn, sát mép nước.'),lily=mark(group(set,.77,-.804,-.196),'Cây súng','Cây súng sống dưới nước, lá nổi trên mặt nước.'),frog=mark(group(set),'Ếch trưởng thành','Ếch có thể hoạt động trên cạn và dưới nước.'),fish=mark(group(set),'Cá nhỏ','Cá bơi trong nước nhờ cử động thân và vây.');
 let pond=group(set),water=V157.sea(pond),skin=grain('#668532',1);
 for(let i=0;i<3;i++)egg(bank,-1.339+.18*i,-.799,.173-i*.187,.592,.192,.735-.071*i,grain(['#897245','#829244','#74923b'][i],1));
 for(let j=0;j<27;j++)V157.flora(bank,-1.51+.584*rand(),-.666,.698*rand()-.678,.28+.34*rand(),5);batch(bank);
 for(let j=0;j<6;j++){let x=.559*cos(j*2.4),z=.379*sin(j*2.4);let p=cylinder(lily,x,.012,z,.246,.019,0x398454,.251,35);p.scale.z=.858;
  for(let i=0;i<7;i++)rod(lily,[x,.025,z],[x+.219*cos(i*tau/7),.028,z+.199*sin(i*tau/7)],.005,0x7fb55d)}
 let flower=group(lily,.254,.14,-.056);rod(lily,[.254,0,-.056],[.254,.181,-.056],.019,0x698236);
 let petals=[];for(let i=0;i<22;i++){let a=group(flower);a.rotation.y=i*2.4;let t=group(a);petals.push(t);V157.patch(t,9,12,(a,b)=>[(a-.5)*.131*pow(sin(b*P),.625),.319*b,.076*sin(b*P)],i%2?0xe7809b:0xf6c0c5)}
 egg(flower,0,.116,0,.107,.105,.107,0xe6b13b);
 egg(frog,0,.183,0,.324,.208,.233,skin);egg(frog,.202,.21,0,.244,.189,.241,skin);egg(frog,.271,.154,0,.183,.101,.227,0xe1cf7c);
 for(let k of [-1,1]){egg(frog,.27,.342,.147*k,.088,.089,.067,0xacc041);egg(frog,.311,.36,.188*k,.052,.056,.037,0x292617);bud(frog,.333,.38,.21*k,.014,.016,.014,0xffffff);egg(frog,-.186,.136,k*.209,.211,.129,.097,skin);
  tube(frog,[[.177,.212,k*.146],[.099,.068,.245*k],[.271,.032,.266*k]],.039,skin);for(let j=-1;j<=1;j++)rod(frog,[.231,.039,.262*k],[.336,.028,.262*k+j*.06],.018,0x8e9b48,.007)}
 egg(fish,0,0,0,.294,.148,.092,0xe67023);let tail=group(fish,-.236,0,0);for(let k of [-1,1]){egg(tail,-.09,.052*k,0,.143,.047,.027,0xc04f22).rotation.z=-k*.51;egg(fish,.187,.046,.068*k,.026,.026,.016,0x241913)}egg(fish,0,.111,0,.123,.062,.024,0xd1551c);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);water(u);frog.position.set(-.846+.741*a+.33*b+.261*c,-.607+.666*sin(P*a)-.32*a+.188*b,.211-.316*b);frog.rotation.z=.31*sin(a*tau);fish.position.set(-.321+1.634*u,-.815+.032*sin(11*u),.721-.085*sin(P*u));tail.rotation.y=.688*sin(32*u);petals.forEach((m,i)=>m.rotation.x=.148+(.97-.071*(i%5))*c)}
};

scenes[21]=function(){
 const upper=mark(group(set),'Xương cánh tay','Xương cánh tay nối vùng vai với khuỷu tay.'),elbow=mark(group(set,-.067,-.322,0),'Khớp khuỷu tay','Khớp nối các xương và cho phép cẳng tay gập, duỗi.'),fore=mark(group(elbow),'Hai xương cẳng tay','Cẳng tay có xương quay và xương trụ.'),muscle=mark(group(elbow),'Cơ ở phía trước cánh tay','Khi gập khuỷu, cơ này co ngắn, phần bụng cơ phồng lên.'),tendon=mark(group(elbow),'Gân cơ','Gân nối cơ với xương, truyền lực kéo của cơ.');
 baTN.base(-.067,.807,.741);
 for(let m of [fore,muscle,tendon]){set.add(m);m.position.copy(elbow.position)}
 let ivory=grain('#eed8b6',1),white=0xffe4bf,red=grain('#b14436',1),cord=0xf0ccb0;
 const bone=(g,A,B,r)=>{let a=v(...A),b=v(...B);let m=group(g,...A);let vel=b.clone().sub(a),h=vel.length();m.quaternion.setFromUnitVectors(v(0,1,0),vel.normalize());baTN.lathe(m,0,0,0,[[.43*r,0],[r*1.28,h*.039],[r*1.18,h*.119],[.736*r,h*.239],[.591*r,h*.562],[r*.713,h*.753],[1.13*r,h*.91],[1.241*r,h*.973],[.42*r,h]],ivory,31);return m};
 bone(upper,[-1.292,.473,0],[-.068,-.323,0],.132);egg(upper,-1.29,.483,-.009,.197,.187,.175,white);
 for(let k of [-1,1]){egg(elbow,0,0,.078*k,.154,.148,.112,ivory);egg(elbow,.016,-.006,.137*k,.129,.119,.074,0xc9d9d2)}
 bone(fore,[.057,-.087,-.041],[1.265,-.068,-.033],.074);bone(fore,[.167,.077,.014],[1.304,.092,.027],.085);egg(fore,.124,.069,.017,.082,.075,.092,white);
 tube(fore,[[.178,-.069,-.038],[.033,-.132,-.035],[-.079,-.097,-.019],[-.128,.012,-.015]],.064,ivory);
 for(let i=0;i<7;i++)egg(fore,1.369+.097*(i%2),-.106+.076*Math.floor(i/2),0,.052,.047,.057,white);
 let A=[-1.044,.946,.088],bicep=baTN.spindle(muscle,A,[-.027,.22,.11],.147,red),front=rod(tendon,[-1.287,.856,.009],A,.035,cord),lower=rod(tendon,[0,0,0],[0,1,0],.039,cord);
 let back=group(upper,-.067,-.322,0);baTN.spindle(back,[-1.26,.614,-.073],[-.176,-.071,-.057],.141,grain('#94322d',1));
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2),t=.46*a+.54*b-.809*c,q=-.349+1.91*t;fore.rotation.z=q;
  let tip=v(.311,.082,.057).applyAxisAngle(v(0,0,1),q),m=v(-.078,.231,.093).lerp(v(-.287,.392,.1),t);bicep(A,m.toArray(),1+.42*t);
  let d=tip.clone().sub(m);lower.position.copy(m.clone().lerp(tip,.5));lower.scale.y=d.length();lower.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())
 }
};
scenes[22]=function(){
 const bag=mark(group(set,-.4,-.91,0),'Ba lô','Mang những thứ cần dùng để cặp không quá nặng.'),left=mark(group(bag,-.432,1.348,.267),'Quai bên trái hình','Đeo cả hai quai giúp chia đều sức nặng lên hai vai.'),right=mark(group(bag,.432,1.348,.267),'Quai bên phải hình','Chỉnh độ dài hai quai cho vừa người.'),books=mark(group(set),'Sách để lại','Chỉ mang sách vở cần cho buổi học.'),base=group(set);
 V157.base(base,grain('#a97d51'),-.91,1.88);
 const teal=grain('#176574',1),gold=grain('#da8a31',1),navy=grain('#223c4a',1),edge=0x7ab6ad;
 rounded(bag,0,.674,-.033,1.477,1.322,.573,.287,teal);
 for(let j=0;j<4;j++)rounded(bag,0,.354+.251*j,.268,1.225,.205,.09,.091,navy);
 for(let k of [-1,1]){rounded(bag,k*.761,.364,-.047,.202,.554,.477,.077,gold);rounded(bag,k*.749,.598,-.042,.239,.087,.512,.029,navy)}
 tube(bag,[[-.204,1.279,-.041],[-.167,1.503,-.064],[0,1.561,-.055],[.167,1.503,-.064],[.204,1.279,-.041]],.048,navy);
 for(let [k,g] of [[-1,left],[1,right]]){
  let F=(a,b)=>[k*(.175*sin(b*P)-.113*b)+.216*(a-.5),-1.047*b,.41*pow(sin(P*b),.583)+.01+.036*sin(P*a)];
  V157.patch(g,12,29,F,gold);for(let s of [.036,.964])tube(g,Array.from({length:23},(_,i)=>F(s,i/22)),.014,edge,34);
  let m=group(g,...F(.5,.826));m.rotation.x=.58;rounded(m,0,0,.025,.254,.126,.051,.026,navy);box(m,0,0,.061,.183,.055,.022,brass);
  tube(g,[F(.5,.903),[.026*k,-1.116,.129],[k*.178,-1.169,.037]],.042,navy)
 }
 for(let j=0;j<3;j++){let p=group(books,0,.078+.154*j,0);p.rotation.y=.08*j;
  for(let k of [-1,1])rounded(p,0,.067*k,0,.853,1.054,.028,.036,[0xb34931,0x2a7065,0xc89131][j]).rotation.x=-P/2;
  box(p,0,0,0,.794,.112,1.025,0xeddabe);rod(p,[-.404,0,-.513],[-.404,0,.513],.073,[0xb34931,0x2a7065,0xc89131][j])
 }
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);bag.rotation.z=.139*(1-b);bag.position.y=-.873+.082*(1-b);left.scale.y=1.01+.159*(1-c);right.rotation.z=.735*(1-b);right.scale.y=.79+.211*c;
  books.position.set(.167+1.028*a,-.865+.867*sin(P*a),-.147+.21*a);books.scale.setScalar(.063+.937*a)}
};
scenes[23]=function(){
 const tr=mark(group(set,0,.535,.016),'Khí quản','Ống dẫn khí có các vòng sụn nâng đỡ.'),bran=mark(group(set),'Phế quản','Hai nhánh chính từ khí quản đưa không khí vào hai phổi.'),lung=mark(group(set,0,.372,0),'Hai lá phổi','Khi hít vào, phổi nở ra. Khi thở ra, phổi nhỏ lại.'),dia=mark(group(set,0,-.691,0),'Cơ hoành','Khi hít vào, cơ hoành hạ xuống. Khi thở ra, cơ hoành lại nâng lên.'),air=mark(group(set),'Đường đi của khí','Các chấm sáng minh hoạ chiều chuyển động của không khí.');
 baTN.base(0,1.224,1.116);
 let pink=grain('#d5857c',1),coral=grain('#c96862',1),white=0xf2d1b7;
 cylinder(tr,0,.156,0,.104,.714,0xcb937f,.098);for(let i=0;i<11;i++)ring(tr,0,-.171+i*.061,0,.106,.012,white).rotation.x=P/2;
 baTN.lathe(tr,0,.457,0,[[.103,0],[.151,.071],[.111,.138],[.091,.174]],0xe4b29f);
 let arrows=[];for(let k of [-1,1]){
  const F=(a,b)=>{let q=a*tau,w=b<.33?sqrt(max(0,1-pow(1-b/.33,2))):b<=.844?1:sqrt(max(0,1-pow((b-.844)/.156,2)));
   let r=(.354+.222*b)*w,t=b<.844?b/.922:.9154+.0846*sin((b-.844)*P/.312),inner=pow(max(0,-cos(q)),3);
   let notch=(k>0?.175:.046)*Math.exp(-pow((b-.677)/.209,2))*inner*w;
   return [k*(.473+.202*b+r*cos(q)+notch),.428-1.404*t-.139*b*w*cos(q)+.076*pow(b,9),(.291+.109*b)*w*sin(q)-.047]};
  V157.patch(lung,57,43,F,k>0?pink:coral);
  for(let j=0;j<(k<0?2:1);j++)tube(lung,Array.from({length:30},(_,i)=>{let s=i/29,q=.017+.464*s,t=j===1?.451+.033*s:.663-.247*s+.07*cos(P*s);let [x,y,z]=F(q,t);return[x,y,z+.006]}),.009,0x994f52,44);
  const main=[[0,.308,.044],[.137*k,.166,.104],[.293*k,.087,.229],[.514*k,.003,.308]];
  tube(bran,main,.069,0xe9b9a1);
  for(let j=0;j<7;j++){let curve=new T.CatmullRomCurve3(main.map(p=>v(...p))),q=(j+.44)/7,pt=curve.getPointAt(q);let t=ring(bran,...pt.toArray(),.07,.009,white);t.quaternion.setFromUnitVectors(v(0,0,1),curve.getTangentAt(q))}
  for(let j=-1;j<=1;j++){
   let p=[.701*k,.013+j*.216,.326];tube(bran,[main[3],[.555*k,.105*j,.322],p,[.853*k,j*.327-.092,.251]],.029,white);
   for(let s of [-1,1])branch(bran,p,[.91*k,.241*j+.126*s,.217],.022,0xefad91)
  }
  arrows.push(baTN.trail(air,[[0,1.086,.161],[0,.357,.161],[.189*k,.173,.218],[.511*k,.015,.394],[.855*k,-.205,.329]],0xffeb8d,.044,4))
 }
 V157.patch(dia,48,20,(a,b)=>{let x=2*a-1,z=2*b-1;return [x*1.229,.196*(1-x*x)-.12*z*z-.069,.432*z*sqrt(1-x*x)]},grain('#a54741',1));
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2),t=.355*a+.645*b-.886*c;lung.scale.set(.94+.086*t,.893+.151*t,.961+.109*t);
  dia.position.y=-.684-.167*t;dia.scale.y=1-.411*t;for(let move of arrows)move(.074+.418*a+.507*b-.964*c,.077)}
};

scenes[24]=function(){
 const face=mark(group(set),'Mũi nhìn nghiêng','Mặt cắt đã phóng to để thấy đường đi của không khí qua mũi.'),cav=mark(group(set),'Khoang mũi','Lớp lót ấm và ẩm giúp làm ấm, làm ẩm không khí.'),hairs=mark(group(set),'Lông mũi','Lông ở cửa mũi giữ lại một phần bụi lớn.'),out=mark(group(set),'Đường xuống họng','Không khí qua mũi rồi tiếp tục xuống họng.'),moving=mark(group(set),'Không khí và bụi','Chấm xanh gợi đường không khí. Các hạt nâu tượng trưng cho bụi.');
 baTN.base(.1,1.234,1.044);let skin=grain('#dda081',1),warm=grain('#c77465',1);
 function layer(g,start,arcs,z,h,m){let s=new T.Shape();s.moveTo(...start);for(let pts of arcs)s.bezierCurveTo(...pts);s.closePath();return mesh(g,new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.023,bevelSegments:4,bevelSize:.024,curveSegments:18}),m,0,0,z)}
 layer(face,[-.485,1.059],[[-.662,.854,-.516,.747,-.71,.54],[-.937,.268,-1.49,.068,-1.422,-.124],[-1.413,-.351,-1.189,-.326,-.973,-.249],[-.832,-.211,-.93,-.431,-.847,-.513],[-.943,-.572,-.924,-.699,-.783,-.697],[-.505,-.685,-.126,-.631,.134,-.806],[.394,-.899,1.035,-.812,1.12,-.523],[1.204,.018,1.018,.762,.702,.928],[.385,1.091,-.113,1.031,-.485,1.059]],-.205,.269,skin);
 layer(cav,[-1.211,-.193],[[-1.024,.111,-.686,.049,-.482,.426],[-.231,.829,.474,.857,.699,.502],[.852,.256,.831,-.228,.87,-.594],[.834,-.771,.652,-.776,.56,-.591],[.489,-.125,.397,-.138,.053,-.178],[-.478,-.211,-.712,-.084,-1.119,-.231],[-1.182,-.28,-1.239,-.235,-1.211,-.193]],.078,.047,0x893c3c);
 for(let j=0;j<3;j++){let a=group(cav,.398,.022+j*.198,.168);let w=1.019-.234*j;
  tube(a,[[.056,.037,0],[-.152,.045,.016],[-w*.66,.017,.027],[-w,.005,0]],.069,warm,34);egg(a,-w,.004,.001,.118,.071,.068,0xdb8c76)}
 for(let i=0;i<12;i++){let x=-1.131+i*.027;let h=.062+.089*rand();tube(hairs,[[x,-.211,.161],[x+.017,-.161,.183],[x+.021*sin(i),-.208+h,.184]],.007,0x48362a,8)}
 tube(out,[[.516,.424,.162],[.668,.17,.163],[.697,-.157,.16],[.739,-.578,.161]],.055,0xd6846b);
 let path=[[-1.596,-.597,.236],[-1.244,-.291,.211],[-.934,-.108,.219],[-.435,.158,.258],[.211,.131,.258],[.644,.065,.255],[.748,-.284,.238],[.751,-.695,.206]],go=baTN.trail(moving,path,0x7adddf,.039,6),bits=[];
 for(let j=0;j<7;j++)bits.push(bud(moving,0,0,0,.033,.029,.025,0x7e5529));
 return u=>{let a=ease(u*3),b=ease(3*u-1),c=ease(3*u-2);go(.132+.205*a+.291*b+.371*c,.063);bits.forEach((o,i)=>o.position.set(-1.665+.088*(i%3)+(.571+.021*i)*a,-.481-.081*(i%3)+(.361+.031*sin(5*i)+.061*(i%3))*a,.246+.023*sin(i)))}
};
scenes[25]=function(){
 const kidneys=mark(group(set),'Hai quả thận','Thận lọc máu, loại bớt nước và chất thải để tạo nước tiểu.'),duct=mark(group(set),'Hai ống dẫn nước tiểu','Mỗi ống nối một quả thận với bóng đái.'),bladder=mark(group(set,0,-.458,.037),'Bóng đái','Bóng đái còn gọi là bàng quang, chứa nước tiểu trước khi đi tiểu.'),exit=mark(group(set),'Ống đái','Nước tiểu từ bóng đái đi theo ống này ra ngoài.'),vessels=mark(group(set),'Mạch máu','Máu đến thận và rời thận qua các mạch máu.');
 baTN.base(0,1.142,.776);let red=grain('#a5463b',1),maroon=mat(0x953c35,.47),cream=mat(0xefd199,.4),flows=[];
 for(let k of [-1,1]){
  let h=k<0?.517:.629,x=.733*k;
  let g=group(kidneys,x,h,0);g.rotation.z=-k*.117;
  V157.patch(g,58,45,(a,b)=>{let t=b*P,u=tau*a,y=cos(t),s=sin(t),r=.326*s*(1+.048*y),dent=.197*Math.exp(-y*y*9.4)*pow(max(0,-cos(u)),3);return[k*(r*cos(u)+dent),.448*y,.22*s*sin(u)]},red);
  tube(g,[[k*.182,.327,.104],[k*.255,.154,.131],[k*.282,-.101,.099],[k*.192,-.316,.083]],.012,maroon);
  egg(g,-.166*k,-.009,.023,.108,.143,.079,cream);
  let p=[[k*.575,h+.011,.029],[k*.442,h-.117,.089],[k*.443,.143,.089],[k*.36,-.116,.136],[k*.196,-.378,.117]];
  tube(duct,p,.043,cream);let points=p.map(([x,y,z])=>[x,y,z+.041]);flows.push(baTN.trail(duct,points,0xf79518,.032,3));
  let col=k<0?0x4a6a95:0xb53430;
  cylinder(vessels,k*.072,.606,-.098,.055,.936,col);
  for(let j=0;j<2;j++)tube(vessels,[[.071*(j?1:-1),h+.087-.111*j,-.096],[k*.279,h+.076-.098*j,-.018],[k*.627,h+.071-.089*j,.013]],.039,j?0xbb3f37:0x455e83)
 }
 let sac=group(bladder,0,-.212,0),m=new T.MeshStandardMaterial({color:0xd98474,transparent:true,opacity:.57,roughness:.38,side:T.DoubleSide,depthWrite:false});
 V157.patch(sac,46,28,(a,b)=>{let y=cos(b*P),r=(.348+.051*y)*sin(b*P);return[r*cos(a*tau),.281*(1+y),r*.691*sin(a*tau)]},m);
 let fluid=egg(sac,0,.208,0,.291,.177,.191,0xf7ba44);
 for(let i=-2;i<=2;i++)tube(sac,Array.from({length:11},(_,j)=>{let t=j*.253+.357,q=i*.506,r=(.351+.051*cos(t))*sin(t);return [r*sin(q),.281*(1+cos(t)),.697*r*cos(q)]}),.006,0xc87862,14);
 let gate=[[0,-.62,.041],[0,-.718,.039],[.018,-.799,.12],[.023,-.866,.176]];tube(exit,gate,.043,cream);let empty=baTN.trail(exit,gate.map(([x,y,z])=>[x,y,z+.049]),0xeb9722,.029,3);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2),q=.111+.293*a+.596*b-.911*c;for(let f of flows)f(.073+.664*a+.534*b,.094);sac.scale.set(.784+.216*q,.637+.363*q,.75+.25*q);fluid.scale.set(.212+.089*q,.043+.157*q,.135+.053*q);fluid.position.y=.069+.169*q;empty(-.218+1.118*c,.201)}
};
scenes[26]=function(){
 const desk=mark(group(set),'Góc học tập','Dành thời gian uống nước và đi vệ sinh khi cần.'),jar=mark(group(set),'Bình nước','Dùng nước uống sạch. Không cần đợi tới lúc rất khát.'),cup=mark(group(set,.206,-.881,.241),'Cốc uống nước','Uống đủ nước trong ngày giúp cơ quan bài tiết làm việc bình thường.'),clock=mark(group(set,1.157,-.354,-.337),'Đồng hồ','Đồng hồ gợi thời gian trong ngày, không quy định giờ uống nước.');
 V157.base(desk,grain('#ba854e'),-.91,1.811);const jade=mat(0x176a70,.31),ivory=mat(0xffedc4,.34),sky=mat(0x4fadb9,.29),clear=new T.MeshStandardMaterial({color:0xa9dce3,transparent:true,opacity:.274,depthWrite:false,side:T.DoubleSide});
 baTN.lathe(cup,0,0,0,[[.001,0],[.246,0],[.299,.679],[.278,.699],[.236,.061],[.002,.06]],clear);
 for(let y of [.059,.68])ring(cup,0,y,0,y>.4?.293:.248,.012,jade).rotation.x=P/2;
 let water=cylinder(cup,0,.08,0,.221,1,sky,.266),stream=cylinder(cup,0,1,0,.019,1,sky);
 let pitcher=group(jar,-.944,-.87,.011);
 baTN.lathe(pitcher,0,0,0,[[0,.004],[.329,.004],[.394,.075],[.406,.636],[.331,.813],[.313,1.074],[.359,1.169],[.314,1.173],[.277,.984],[.323,.71],[.34,.116],[0,.094]],jade);
 for(let y of [.133,.174,.609,1.112])ring(pitcher,0,y,0,y>1?.339:.402,.014,brass).rotation.x=P/2;
 tube(pitcher,[[-.271,.952,0],[-.553,.969,0],[-.693,.687,0],[-.603,.361,0],[-.361,.29,0]],.063,jade);
 V157.patch(pitcher,20,12,(a,b)=>[.29+.236*a,1.037+.131*a+.126*pow(2*b-1,2),.157*(2*b-1)*(1-.706*a)],jade);
 for(let k of [-1,1])rod(clock,[k*.228,-.252,0],[k*.337,-.517,.041],.041,dark);
 cylinder(clock,0,0,0,.443,.202,0xb45234).rotation.x=P/2;cylinder(clock,0,0,.112,.398,.03,ivory).rotation.x=P/2;ring(clock,0,0,.136,.411,.028,brass);
 for(let i=0;i<12;i++){let q=i*tau/12;box(clock,.341*sin(q),.341*cos(q),.136,.019,.066,.012,jade).rotation.z=-q}
 let a1=group(clock),a2=group(clock);box(a1,0,.113,.15,.034,.241,.019,jade);box(a2,0,.146,.166,.021,.288,.016,dark);egg(clock,0,0,.19,.051,.051,.027,brass);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2),q=a-c,r=-.869*q;pitcher.rotation.z=r;
 let x=.206-.526*cos(r)+1.168*sin(r);pitcher.position.set(-.982+(x+.982)*q,-.873+.965*q,.011+.23*q);
 let y=pitcher.position.y+.526*sin(r)+1.168*cos(r)+.881,h=.091+.469*b;water.position.y=.051+h*.5;water.scale.y=h;
 stream.visible=q>.942;stream.scale.y=max(.021,y-h-.051);stream.position.y=h+.051+stream.scale.y*.5;a1.rotation.z=-1.042-.283*u;a2.rotation.z=-4.2*u}
};
scenes[27]=function(){
 const rack=mark(group(set),'Giá thí nghiệm','Dụng cụ minh hoạ để so sánh nhịp chậm và nhịp nhanh.'),lung=mark(group(set),'Hai bóng mềm','Hai bóng tượng trưng cho phổi. Một lần phồng rồi xẹp gợi một nhịp thở.'),membrane=mark(group(set),'Màng kéo','Kéo màng xuống làm không khí vào bóng. Màng gợi vai trò cơ hoành.'),timer=mark(group(set,1.044,-.042,.092),'Đồng hồ bấm giờ','Dùng cùng một khoảng thời gian khi so sánh nhịp thở lúc nghỉ với sau vận động.');
 V157.base(rack,grain('#916543'),-.912,1.682);let x=-.519,r=.718,navy=mat(0x20576c,.31,.25),rose=mat(0xcd635a,.45),glass=new T.MeshStandardMaterial({color:0xa7d9e2,transparent:true,opacity:.13,depthWrite:false,roughness:.23,side:T.DoubleSide});
 for(let k of [-1,1]){rod(rack,[x+.769*k,-.876,0],[x+.769*k,.318,0],.042,steel);rod(rack,[x+.769*k,.256,0],[x+.629*k,.256,0],.049,navy)}
 baTN.lathe(rack,x,-.417,0,[[r,0],[r,.916],[r*.972,1.046],[.621,1.188],[.343,1.327],[.176,1.336],[.167,1.442]],glass);
 for(let y of [-.417,.267])ring(rack,x,y,0,r,.024,navy).rotation.x=P/2;
 cylinder(rack,x,1.031,0,.213,.106,navy);cylinder(rack,x,.871,0,.044,.604,0xe2c18e);
 const sacs=[];for(let k of [-1,1]){
  tube(rack,[[x,.612,0],[x+.161*k,.554,0],[x+.274*k,.385,0]],.036,0xe2c18e);
  let p=group(lung,x+.274*k,.399,0);sacs.push(p);baTN.lathe(p,0,0,0,[[.037,.018],[.039,-.058],[.147,-.116],[.217,-.226],[.244,-.404],[.199,-.557],[.106,-.619],[.001,-.644]],rose);
  cylinder(p,0,-.002,0,.056,.051,0x923f42)
 }
 let seal=group(membrane,x,-.421,0);
 V157.patch(seal,48,18,(a,b)=>[r*b*cos(tau*a),-.297*(1-b*b),r*b*sin(tau*a)],0x4b9b97);
 let knob=group(membrane,x,-.753,0);cylinder(knob,0,0,0,.108,.098,brass);
 rod(timer,[0,-.809,-.136],[0,0,-.136],.058,dark);
 cylinder(timer,0,0,0,.531,.176,navy).rotation.x=P/2;cylinder(timer,0,0,.104,.464,.05,0xfff4d9).rotation.x=P/2;
 ring(timer,0,0,.116,.487,.026,brass);cylinder(timer,0,.548,0,.061,.131,brass);
 for(let i=0;i<60;i++){let q=i*tau/60;box(timer,.399*sin(q),.399*cos(q),.14,.011,i%5?.022:.071,.011,i%5?navy:dark).rotation.z=-q}batch(timer);
 let hand=group(timer);box(hand,0,.157,.16,.018,.402,.013,0xc54625);egg(hand,0,0,.179,.038,.038,.027,brass);
 return u=>{let t=u<.5?u*2:1+(u-.5)*6,b=.5-.5*cos(t*tau);for(let p of sacs)p.scale.set(.547+.449*b,.667+.333*b,.58+.42*b);seal.scale.y=.146+.854*b;knob.position.y=-.448-.297*seal.scale.y;hand.rotation.z=-5.73*u}
};


scenes[28]=function(){
 const tree=mark(group(set),'Thân và cành','Thân cây vẫn đứng ở đó qua bốn mùa. Mùa đông, ta nhìn rõ các cành hơn.'),canopy=mark(group(set),'Tán lá','Cây rụng lá trong ví dụ này có lá non vào xuân, tán xanh vào hè và lá đổi màu vào thu.'),flowers=mark(group(set),'Hoa đầu xuân','Những bông hoa hồng nhạt nở cạnh lá non trên cây minh hoạ.'),seat=mark(group(set),'Ghế trong vườn','Chiếc ghế luôn ở cùng một chỗ, giúp em so sánh tán cây và bóng mát qua các mùa.');
 const {patch,base,flora}=V157,bark=grain('#6a432c'),ridge=grain('#905e3b'),meadow=grain('#abc060',1),cedar=grain('#ac5731'),black=mat(0x384843,.49,.26);
 base(set,meadow);
 const path=t=>[-.31+.061*sin(t*6)-.124*t,-.862+1.644*t,-.119+.069*sin(7*t)];
 patch(tree,52,38,(a,b)=>{let [x,y,z]=path(b),t=tau*a,r=(.103+.189*pow(1-b,6)-.073*b)*(1+.114*sin(15*t+b*6)+.049*cos(7*t-8*b));return [x+r*cos(t),y,z+r*sin(t)]},bark);
 for(let j=0;j<7;j++){let t=tau*j/7;let pts=Array.from({length:10},(_,i)=>{let b=i/9;return [-.324+(.132+.434*b)*cos(t+.34*b),-.571-.305*sqrt(b),-.11+(.093+.366*b)*sin(t+.34*b)]});tube(tree,pts,.041,bark)}
 for(let i=0;i<8;i++){let a=P*i/7;tube(tree,Array.from({length:11},(_,j)=>{let b=j/13,[x,y,z]=path(b),r=.103+.189*pow(1-b,6)-.073*b;return [x+r*cos(a+.118*sin(j)),y,z+r*sin(a+.118*sin(j))]}),.005,ridge)}
 let colors=Array.from({length:4},()=>grain('#fffde9',1)),fallColors=[0xd78120,0xbb4324,0xf5bd2b,0xd86f24],leafList=[],blooms=[];
 for(let i=0;i<13;i++){
  let a=i*2.4,b=.334+.046*i,[x,y,z]=path(b),r=(1.253-.05*i)*(.96+.106*sin(i*4));
  let start=[x,y,z],elbow=[x+.36*r*cos(a),y+.157+.083*sin(i),z+.216*r*sin(a)],end=[x+.921*r*cos(a),.432+.029*i+.116*cos(i*3),z+.603*r*sin(a)];
  branch(tree,start,elbow,.061-.0015*i,bark);branch(tree,elbow,end,.033,bark);
  for(let j=0;j<4;j++){
   let t=i*1.327+j*2.4,f=.259+.243*j,basePoint=end.map((q,k)=>q*f+elbow[k]*(1-f)),q=[basePoint[0]+.213*cos(t),basePoint[1]+.129+.077*cos(t*2),basePoint[2]+.182*sin(t)];
   branch(tree,basePoint,q,.016,bark);if(j%2===0)blooms.push(V157.flower(flowers,...q,.079,j?0xf2a2a3:0xffd3c3));
   for(let k=0;k<5;k++){
    let axis=t+k*1.263,l=.119+.128*rand(),tilt=.341+1.719*rand(),c=(i+j+k)%4;
    let o=leaf(canopy,...q,l,.091+.073*rand(),tilt,axis,colors[c]);
    let fall=.451+.359*rand(),X=max(-1.604,min(1.532,q[0]+(rand()-.41)*1.248)),Z=max(-.824,min(.841,q[2]+(rand()-.22)*1.227));
    if(X>.303&&X<1.519&&Z>-.253&&Z<.409)Z=.48+.264*rand();
    leafList.push({o,q,l,axis,tilt,fall,X,Z,w:o.scale.x})
   }
  }
 }
 let grassPatch=group(set);for(let j=0;j<17;j++)flora(grassPatch,-1.564+3.047*rand(),-.873,-.798+.171*rand(),.157+.076*rand(),6);batch(grassPatch);
 seat.position.set(.963,-.858,.069);seat.rotation.y=-.144;
 for(let s of [-1,1]){tube(seat,[[s*.379,0,.207],[s*.379,.268,.185],[s*.379,.294,-.123],[s*.379,.626,-.189]],.02,black);
  rod(seat,[s*.379,0,-.177],[s*.379,.314,-.126],.021,black);for(let j=0;j<3;j++)bud(seat,s*.379,.367+j*.102,-.109-j*.016,.012,.012,.007,brass)}
 for(let j=0;j<3;j++){box(seat,0,.307,.137-.106*j,1.076,.038,.096,cedar);box(seat,0,.373+.102*j,-.137-.015*j,1.079,.088,.039,cedar).rotation.x=-.148}
 return u=>{let summer=ease(3*u),autumn=ease(3*u-1),winter=ease(3*u-2);
  meadow.color.setRGB(1-.112*winter,1-.245*autumn,.941-.269*autumn+.182*winter);
  colors.forEach((m,i)=>m.color.set([0x91b53c,0x7da739,0x91b148,0xb8ca56][i]).lerp(new T.Color([0x527d30,0x37732e,0x649033,0x80a036][i]),summer).lerp(new T.Color(fallColors[i]),autumn));
  blooms.forEach((o,i)=>o.scale.setScalar(max(.001,1-ease((u-.026*i/26)*4.54))));
  leafList.forEach(({o,q,l,axis,tilt,fall,X,Z,w},i)=>{let t=clamp((u-fall)/.171),f=ease(t),scale=.423+.577*summer;
   o.scale.set(w*scale,l*scale,l*.65*scale);o.position.set(q[0]*(1-f)+X*f+.104*sin(P*t*3),q[1]*(1-f)+(-.844+.011*sin(i*4))*f,q[2]*(1-f)+Z*f+.093*sin(P*t*2));
   o.rotation.set(tilt*(1-f)+1.553*f+.12*sin(9*u+i)*(1-f)+.593*sin(4*P*t),axis+tau*t,0,'YXZ')})
 }
};
scenes[29]=function(){
 const house=mark(group(set),'Ngôi nhà','Nước lũ dâng có thể tràn vào nhà và làm hỏng đồ đạc.'),steps=mark(group(set),'Bậc lên nhà','Số bậc còn nhìn thấy giảm khi nước dâng lên.'),post=mark(group(set),'Cọc sọc màu','Cọc cố định trong mô hình để so sánh mực nước. Những sọc màu không phải số đo thực tế.'),water=mark(group(set),'Nước lũ','Nước đục có thể che hố sâu và vật cản. Không ra ngoài để xem hoặc lội qua nước lũ.');
 const {base,patch}=V157,clay=grain('#9a6041',1),tiles=grain('#ae4f30',1),plaster=grain('#e5c89b',1),slate=grain('#91887a',1),paint=grain('#416867'),white=mat(0xf8ecca,.644);
 base(set,grain('#7b724a',1));
 house.position.set(.483,-.877,-.438);
 box(house,0,.334,0,1.823,.739,.858,slate);box(house,0,.741,0,1.925,.085,.971,0xd2bd92);box(house,0,1.173,0,1.778,.795,.837,plaster);
 for(let j=0;j<5;j++)box(house,0,.085+.131*j,.435,1.826,.012,.009,0x665d53);
 for(let s of [-1,1]){box(house,s*.837,1.179,.436,.062,.833,.055,light);
  let x=s*.584;box(house,x,1.223,.433,.318,.449,.026,dark);box(house,x,1.226,.451,.267,.394,.028,0x274c5a);
  for(let i=0;i<4;i++)box(house,x-.103+.069*i,1.221,.471,.014,.386,.019,light);box(house,x,1.215,.477,.272,.021,.012,light);
  box(house,x,.991,.469,.358,.052,.091,0xd9b77c);
  box(house,.141*s,1.131,.451,.259,.707,.056,paint);box(house,.289*s,1.131,.458,.041,.732,.081,dark);egg(house,.048*s,1.106,.487,.018,.018,.018,brass);
  for(let k=0;k<2;k++)box(house,s*.141,.956+k*.341,.483,.201,.276,.021,0x305856);
  let h=group(house,0,1.888,0);h.rotation.x=s*.511;box(h,0,0,.316*s,2.086,.061,.659,tiles);
  for(let i=0;i<29;i++)rod(h,[-1.028+i*.073,.03,0],[-1.028+i*.073,.03,.645*s],.022,i%3?tiles:clay)
 }
 rod(house,[-1.089,1.909,0],[1.089,1.909,0],.047,tiles);
 box(house,0,1.53,.432,1.811,.083,.061,dark);batch(house);
 for(let j=0;j<5;j++){let y=-.871+(j+1)*.147;box(steps,.483,(-.874+y)/2,.761-.155*j,.874+(4-j)*.042,.874+y,.161,slate);
  box(steps,.483,y+.006,.754-.155*j,.913+(4-j)*.042,.026,.176,0xd9c7a4)}
 let x=-1.113,z=.274;post.position.set(x,-.871,z);cylinder(post,0,.091,0,.175,.171,dark,.141,16);
 for(let i=0;i<11;i++){cylinder(post,0,.224+.128*i,0,.081,.128,i%2?white:0xc43f27);if(i%2===0)ring(post,0,.286+.128*i,0,.081,.004,0x9d3c25).rotation.x=P/2}
 cylinder(post,0,1.603,0,.105,.104,0xb64a34,.019);
 let flood=texture((a,n)=>{a.fillStyle='#977347';a.fillRect(0,0,n,n);for(let i=0;i<2500;i++){a.fillStyle=i%3?'#edd59240':'#60443050';a.fillRect(rand()*n,rand()*n,4+42*rand(),.321+1.461*rand())}},512,.239);
 let surface=patch(water,72,40,(a,b)=>[(a-.5)*3.398,0,(b-.5)*1.864],flood),pp=surface.geometry.attributes.position;
 let walls=group(water,0,-.876,0);for(let s of [-1,1]){box(walls,0,.5,s*.932,3.398,1,.008,0x906c42);box(walls,s*1.699,.5,0,.009,1,1.861,0x99744c)}
 let ripple=[];for(let i=0;i<4;i++){let g=ring(water,x,0,z,.13+.078*i,.006,0xe8d49a);g.rotation.x=P/2;ripple.push(g)}
 let scraps=[];for(let i=0;i<17;i++){let o=leaf(water,0,0,0,.077+.116*rand(),.071,1.44,2.4*i,i%2?0xbe983c:0x8c892a);scraps.push([o,rand(),rand()])}
 return u=>{let h=-.85+.824*ease(u);walls.scale.y=h+.876;
  for(let i=0;i<pp.count;i++){let X=pp.getX(i),Z=pp.getZ(i),w=.012*sin(11*X+24*Z+12*u)+.009*sin(17*X-14*Z+17*u)+.006*cos(37*X-28*Z-19*u);pp.setY(i,h+w)}
  pp.needsUpdate=true;surface.geometry.computeVertexNormals();surface.geometry.computeBoundingSphere();surface.geometry.computeBoundingBox();
  ripple.forEach((o,i)=>{o.position.y=h+.021;o.scale.set(.894+.087*sin(u*13+i),.772+.081*sin(u*13+i),1)});
  for(let [o,a,b]of scraps){o.position.set(-1.544+1.204*a+.393*u,h+.023,-.678+1.381*b+.079*sin(6*u+33*a));o.rotation.y=u*5+a*8}
 }
};
scenes[30]=function(){
 const house=mark(group(set),'Nhà kiên cố','Mặt trước được mở trong mô hình để thấy bên trong nhà. Khi có dông sét, ở trong nhà kiên cố, tránh xa cửa ra vào và cửa sổ.'),family=mark(group(set),'Hai mẹ con','Bạn nhỏ ở trong nhà cùng mẹ, không ra xem mưa hay chạm vào thiết bị cắm điện.'),radio=mark(group(set),'Đài dùng pin','Cùng người lớn theo dõi thông báo thời tiết và hướng dẫn an toàn qua đài dùng pin.'),tree=mark(group(set),'Cây ngoài trời','Không đứng trú dưới cây khi có dông sét.'),sky=mark(group(set),'Mây dông','Khi nghe tiếng sấm, cần tìm nơi trú an toàn ngay, không chờ mưa lớn.');
 const {base,patch,flora}=V157,brick=grain('#a05636',1),wall=grain('#d5c7a3',1),floor=grain('#ba8756'),moss=grain('#66924c',1),blue=grain('#357277',1),peach=mat(0xd19367,.733);
 base(set,moss,-.91,1.977);
 house.position.set(-.649,-.876,-.093);
 rounded(house,0,.093,0,1.919,.182,1.556,.037,floor);
 box(house,0,.799,-.713,1.898,1.277,.107,wall);
 for(let s of [-1,1]){
  box(house,.898*s,.809,0,.092,1.292,1.451,wall);box(house,.898*s,.818,.731,.104,1.295,.043,light);
  let x=.478*s;box(house,x,1.645,0,1.117,.076,1.626,brick).rotation.z=-.416*s;
  for(let i=0;i<20;i++)rod(house,[0,1.913,-.78+.081*i],[s*1.016,1.464,-.78+.081*i],.026,i%3?brick:0xd08047)
 }
 rod(house,[0,1.926,-.861],[0,1.926,.858],.048,dark);
 patch(house,26,6,(a,b)=>[(a-.5)*1.834,1.437+.401*(1-abs(2*a-1))*b,-.729],wall);
 box(house,0,1.429,.735,1.959,.087,.123,light);
 let rug=rounded(house,0,.194,.126,1.419,.921,.015,.149,blue);rug.rotation.x=-P/2;
 let sofa=group(house,-.273,.202,-.196);rounded(sofa,0,.136,0,1.109,.214,.542,.075,0xbe7836);rounded(sofa,0,.394,-.227,1.103,.522,.16,.077,0xd09951);
 for(let s of [-1,1])rounded(sofa,.491*s,.297,0,.109,.211,.476,.046,0xd89b51);
 let people=[];
 function person(x,z,size,c,child){
  let g=group(family,x,-.454,z);g.scale.setScalar(size);g.rotation.y=.317;
  let head=group(g,0,.556,0);people.push(head);
  cylinder(g,0,.211,0,.163,.371,c,.119);egg(g,0,.371,0,.141,.059,.098,c);cylinder(g,0,.419,0,.054,.088,peach);
  egg(head,0,.042,0,.166,.181,.151,peach);egg(head,0,.102,-.041,.17,.154,.142,0x342626);egg(head,-.058,.171,.062,.121,.046,.089,0x342626).rotation.z=.29;
  if(!child)egg(head,0,.136,-.16,.116,.114,.096,0x302227);
  egg(head,0,.031,.147,.019,.022,.014,peach);tube(head,[[-.034,-.01,.141],[0,-.017,.144],[.034,-.01,.141]],.004,0x8b422a);
  for(let s of [-1,1]){
   egg(head,s*.062,.069,.137,.014,.019,.009,0x1b2230);bud(head,s*.06,.074,.144,.005,.006,.004,0xffffff);egg(head,s*.154,.043,0,.023,.035,.024,peach);
   tube(g,[[s*.106,.351,0],[s*.174,.178,.074],[s*.092,.142,.184]],.041,c);egg(g,s*.086,.138,.195,.041,.033,.047,peach);
   tube(g,[[s*.077,.061,.036],[s*.091,.041,.202],[s*.094,-.183,.229]],.056,0x334559);egg(g,s*.094,-.191,.258,.062,.042,.096,0x554235)
  }
 }
 person(-1.134,-.243,1.031,0xa44132,false);person(-.662,-.172,.827,0xe7b32c,true);
 let stand=group(house,.524,.186,.263);for(let s of [-1,1])for(let j of [-1,1])box(stand,s*.199,.159,j*.132,.037,.327,.039,dark);rounded(stand,0,.326,0,.564,.077,.43,.034,light);
 radio.position.set(-.125,-.317,.184);radio.rotation.y=-.196;rounded(radio,0,.186,0,.501,.344,.223,.061,0x2a444c);
 rounded(radio,-.086,.179,.124,.251,.233,.013,.029,0x172c33);
 for(let i=0;i<8;i++)box(radio,-.087,.092+.025*i,.139,.208,.009,.011,0xa7b5a1);
 rounded(radio,.139,.23,.126,.131,.093,.011,.019,0xe8ca87);let dial=box(radio,.109,.23,.144,.009,.073,.007,0xa93125);
 for(let j of [0,1])rod(radio,[.102+.077*j,.107,.113],[.102+.077*j,.107,.169],.031,brass);
 tube(radio,[[-.164,.351,0],[-.161,.456,0],[.156,.456,0],[.16,.351,0]],.018,0x22353c);
 let crown=group(tree,1.141,-.157,-.182);
 branch(tree,[1.115,-.867,-.191],[1.147,.119,-.19],.081,dark);
 for(let j=0;j<9;j++){let t=j*2.4,x=.218*cos(t),z=.193*sin(t),h=.169+.067*sin(j*4);branch(crown,[0,-.176,0],[x,h,z],.03,dark);
  for(let i=0;i<8;i++)bud(crown,x+.124*cos(2.4*i),h+.058*sin(i),z+.104*sin(2.4*i),.131,.125,.116,foliage[(i+j)%5])}batch(crown);
 for(let i=0;i<13;i++)flora(tree,.584+rand()*.915,-.86,rand()*.94-.406,.221+.119*rand(),6);batch(tree);
 let clouds=group(sky),grey=mat(0x718194),rain=[],fork=group(sky),flash=new T.MeshBasicMaterial({color:0xffea8a});
 for(let i=0;i<15;i++)egg(clouds,(i%5)*.171-.334,.087*sin(i*2),.129*cos(i*.973),.246,.139+rand()*.073,.2,grey);
 let bolt=[[1.297,.711,.18],[1.074,.42,.226],[1.233,.444,.242],[.931,.066,.298]];
 for(let i=0;i<3;i++){let a=bolt[i],b=bolt[i+1];rod(fork,a,b,.029,flash,i===2?.003:.023,6)}
 for(let i=0;i<59;i++){let o=rod(sky,[0,0,0],[.023,.123,0],.005,0x568dae,.003,6);rain.push([o,rand(),rand(),rand()])}
 return u=>{let dark=ease(2.262*u),f=ease((u-.146)/.376),clear=ease(3*u-2);
  clouds.position.set(1.277-.219*dark+.17*clear,.812+.065*cos(6*u),-.213);grey.color.set(0x8e9ba1).lerp(new T.Color(0x445567),dark-.294*clear);
  crown.rotation.z=.123*sin(17*u)*f;fork.visible=u>.243&&u<.797;fork.scale.y=.87+.13*ease(6*u-1);
  dial.position.x=.093+.081*ease((u-.075)/.387);people.forEach((o,j)=>{o.rotation.y=j?-.997*ease(3*u)+1.288*ease(3*u-1):.27*ease(3*u);o.rotation.x=.061+.128*ease(3*u-1)});
  for(let [o,x,y,z]of rain){let t=(u*2.729+y)%1;o.position.set(.674+.988*x-.17*t,.664-1.437*t,.81*z-.444);o.scale.y=.034+f*(1-.402*clear);o.visible=f>.032}
 }
};
scenes[31]=function(){
 const rack=mark(group(set),'Giá treo','Hai thanh trượt lần lượt đưa từng bộ trang phục ra phía trước để so sánh.'),summer=mark(group(set),'Áo cộc tay','Áo mỏng, thoáng, tay ngắn phù hợp với ngày nóng.'),winter=mark(group(set),'Áo khoác ấm','Áo dày, tay dài, cổ cao giúp giữ ấm khi trời rét.'),hat=mark(group(set),'Mũ rộng vành','Vành mũ giúp che nắng cho đầu và mặt.'),wool=mark(group(set),'Mũ len','Mũ len giữ ấm đầu khi trời lạnh.');
 const {base,patch}=V157;
 base(set,grain('#b68456'),-.91,1.851);let post=grain('#81502e'),brushed=mat(0x819592,.422,.527),yellow=grain('#f2b944',1),mint=grain('#187778',1),ivory=grain('#f4e7bf',1),band=grain('#c85831',1),darkT=grain('#145059',1);
 for(let s of [-1,1]){
  let x=1.521*s;rounded(rack,x,-.812,-.174,.264,1.179,.079,.051,post).rotation.x=-P/2;
  cylinder(rack,x,.015,-.618,.044,1.782,post);cylinder(rack,x,.91,-.618,.072,.061,brass);egg(rack,x,.982,-.618,.064,.077,.064,light);
  rod(rack,[x,-.761,.334],[x,-.418,-.618],.025,brass);
  let X=.724*s;rod(rack,[X,.857,-.652],[X,.857,.336],.024,brushed);egg(rack,X,.857,.352,.042,.041,.036,brass)
 }
 rod(rack,[-1.579,.857,-.626],[1.579,.857,-.626],.049,post);
 let zip,fronts=[];
 for(let [g,isWinter]of [[summer,false],[winter,true]]){
  let color=isWinter?mint:yellow,h=isWinter?.971:.829;
  tube(g,[[0,.506,0],[0,.637,0],[.106,.758,0],[.058,.872,0],[-.042,.887,0],[-.094,.818,0]],.016,brushed,38);
  tube(g,[[-.452,.356,0],[0,.543,0],[.452,.356,0],[0,.329,0],[-.452,.356,0]],.029,light);
  const body=(a,t)=>{
   let b=a*tau,neck=ease((t-.845)/.155),r=(.383-.059*sin(t*P)+.042*pow(t,6)-.267*neck);
   let folds=isWinter?.026*sin(10*t*P):.017*sin(b*9+.48*cos(t*4))*(1-t);
   return [(r+folds)*cos(b),.523-h*(1-t)-.065*neck*max(0,sin(b)),(.157+.025*cos(2*P*t)+folds-.041*neck)*sin(b)]
  };
  patch(g,72,47,body,color);
  let rows=isWinter?[.018,.192,.39,.591,.79]:[.026,.251,.322];
  for(let r of rows)patch(g,64,3,(a,t)=>{let [x,y,z]=body(a,r+t*(isWinter?.013:.044));return [x*1.006,y,z*1.019]},isWinter?darkT:ivory);
  patch(g,48,8,(a,t)=>{let [x,y,z]=body(a,1);return [x*(1+.077*t),y+t*(isWinter?.137:.054),z*(1+.082*t)]},isWinter?darkT:0xe68532);
  for(let s of [-1,1]){
   let sleeve=group(g,s*.32,.383,0);sleeve.rotation.z=s*(isWinter?.207:.773);
   let fn=(a,t)=>{let v=a*tau,r=(.142-.048*t+(isWinter?.012*sin(7*t*P):0));return [r*cos(v),-(isWinter?.812:.397)*t+.047*cos(v)*s*(1-t),r*sin(v)]};
   patch(sleeve,36,32,fn,color);
   patch(sleeve,36,5,(a,t)=>{let [x,y,z]=fn(a,.876+.123*t);return [x*1.028,y,z*1.028]},isWinter?darkT:0xe68532);
   if(isWinter){
    let pocket=rounded(g,.216*s,-.182,.148,.172,.167,.015,.036,darkT);pocket.rotation.z=-s*.152;
    let layer=group(g);fronts.push([s,layer]);tube(layer,Array.from({length:34},(_,i)=>{let [x,y,z]=body(.25,.033+.965*i/33);return [.018*s,y,z+.013]}),.009,0xe4c497,40)
   }
  }
  if(isWinter){zip=group(g);rounded(zip,0,0,0,.056,.069,.023,.014,brass);ring(zip,0,-.059,.024,.023,.007,brass);zip.userData.line=body}
  else{
   let chest=group(g,.179,.248,.149);for(let i=0;i<8;i++){let t=i*P/4;bud(chest,.055*cos(t),.055*sin(t),0,.041,.022,.012,ivory).rotation.z=t}
   egg(chest,0,0,.011,.034,.034,.013,0xc34b2a);batch(chest)
  }
 }
 hat.position.set(-.766,-.802,.424);wool.position.set(.859,-.853,.411);
 egg(hat,0,.026,0,.464,.052,.407,light);egg(hat,0,.087,0,.293,.191,.277,light);cylinder(hat,0,.129,0,.293,.081,band,.271);
 for(let i=0;i<6;i++){let r=.312+.024*i;let o=ring(hat,0,.071-.005*i,0,r,.006,wood);o.rotation.x=P/2;o.scale.y=.871}
 let knit=grain('#ad4835',1);egg(wool,0,.087,0,.281,.265,.271,knit);cylinder(wool,0,.061,0,.292,.122,ivory,.281);egg(wool,0,.356,0,.076,.072,.076,ivory);
 for(let j=0;j<32;j++){let t=tau*j/32;rod(wool,[.291*cos(t),.003,.291*sin(t)],[.279*cos(t),.119,.279*sin(t)],.008,0xe2b970);
  tube(wool,Array.from({length:10},(_,k)=>{let a=.139+.147*k;return [.28*cos(t)*cos(a),.087+.267*sin(a),.269*sin(t)*cos(a)]}),.005,0xc76946)}
 return u=>{let f=ease(3*u)-ease(3*u-1),q=ease(3*u-1)-ease(3*u-2),z=ease((u-.656)/.34);
  summer.position.set(-.724,0,-.516+.828*f);winter.position.set(.724,0,-.516+.807*q);
  hat.position.z=.428+.126*f;wool.position.z=.411+.152*q;
  let [,Y,Z]=zip.userData.line(.25,.048+.923*z);zip.position.set(0,Y,Z+.052);
  for(let [s,g]of fronts)g.rotation.z=s*.042*(1-z)}
};

return scenes[num]();
};
window.orig164=function(T,root,num){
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

function TN164(){
 function deck(k,x,y,z,w,d,c,h=.082){let p=rounded(k,x,y,z,w,d,h,min(.091,d*.18,w*.16),c);p.rotation.x=-P/2;return p}
 function note(g,x,y,z,w,h,t,c='#fff2cf',bg='#195570'){rounded(g,x,y,z,w,h,.038,.029,bg);badge(g,x,y,z+.029,w-.029,h-.026,t,c,bg,.659)}
 function barrier(k,x,z){for(let y of [.21,.424])box(k,x,y,z,.962,.073,.051,wood);for(let j=0;j<5;j++){box(k,x-.437+j*.218,.253,z+.053,.123,.514,.057,light);cylinder(k,x-.437+j*.218,.545,z+.053,.086,.069,light,.004,4).rotation.y=P/4}}
 function clothPanel(k,x,y,z,w,h,c){return V157.patch(k,45,24,(a,b)=>[x+w*(a-.5),y+h*(b-.5)+.022*sin(7*P*a),z+.047*cos(11*P*a)*(.63+.37*b)],c)}
 function bouquet(g,x,y,z,s){let k=group(g,x,y,z);k.scale.setScalar(s);cylinder(k,0,.146,0,.151,.293,wood,.199);ring(k,0,.284,0,.204,.024,light).rotation.x=P/2;V157.flora(k,0,.284,0,.547,16);for(let j=0;j<7;j++){let a=j*2.4,h=.487+rand()*.252,x=.18*cos(a),z=.181*sin(a);rod(k,[0,.26,0],[x,h,z],.009,0x46733d);V157.flower(k,x,h,z,.098,j%2?0xe05946:0xffdd7a)}batch(k);return k}
 return {deck,note,barrier,clothPanel,bouquet}
}
scenes[1]=function(){
 const {deck,note}=TN164();deck(set,0,-.989,0,3.433,1.78,wood,.154);deck(set,0,-.886,0,3.207,1.632,grain('#f1d8a1',1),.026);
 const cake=mark(group(set,0,-.847,.184),'Bánh sinh nhật','Hôm nay cả nhà mừng sinh nhật của An. Hãy kể một điều đã thay đổi từ sinh nhật năm trước.');
 cylinder(cake,0,.043,0,.719,.075,0x3c7882,.746,58);
 const layers=[];for(let i=0;i<2;i++){let k=group(cake,0,.1+i*.421,0),r=.632-.196*i;layers.push(k);cylinder(k,0,.19,0,r,.39,i?0xf3c78b:0xe7946a,r,64);cylinder(k,0,.205,0,r+.006,.057,0xffefcf,r+.006,58);cylinder(k,0,.385,0,r+.018,.073,0xfff0cf,r+.019,64);
 for(let j=0;j<47;j++){let t=j*tau/47;bud(k,r*cos(t),.369,r*sin(t),.054,.08+.052*sin(j*2.4),.048,0xfff0cf)}
 for(let j=0;j<14;j++){let t=j*tau/14;egg(k,(r-.063)*cos(t),.445,(r-.063)*sin(t),.056,.049,.056,j%2?0xd34c37:0xa12936)}batch(k)}
 const top=group(cake,0,.894,0);rod(top,[0,.016,0],[0,.46,0],.014,wood);note(top,0,.482,0,.733,.288,'Mừng An');
 const presents=[];for(let s of [-1,1]){let k=mark(group(set),s<0?'Quà của bà nội':'Quà của bà ngoại',s<0?'Bà nội là mẹ của bố An. Bà thuộc họ nội của An.':'Bà ngoại là mẹ của mẹ An. Bà thuộc họ ngoại của An.');presents.push([k,s]);let color=grain(s<0?'#a34443':'#267480',1);
 rounded(k,0,.322,0,.733,.635,.705,.073,color);deck(k,0,.679,0,.806,.782,color,.102);box(k,0,.352,.356,.117,.679,.018,0xf2bb56);box(k,0,.738,0,.136,.029,.782,0xf2bb56);
 for(let t of [-1,1]){let b=ring(k,.109*t,.823,0,.116,.023,0xe7a438);b.scale.set(1.015,.617,1);b.rotation.z=.473*t}
 note(k,0,.347,.395,.614,.213,s<0?'Bà nội':'Bà ngoại','#542e1d','#fff3d3')}
 return u=>{let p=ease(3*u);layers[1].position.y=.52+.476*(1-p);layers[1].rotation.y=1.233*(1-p);top.position.y=.895+.476*(1-p);for(let [k,s]of presents){let a=ease(3*u-(s<0?1:2));k.position.set(s*(1.204+.074*(1-a)),-.849+.118*sin(P*a),-.456+.674*a);k.rotation.y=-s*.933*(1-a)}}
};
scenes[2]=function(){
 const {deck,note}=TN164();deck(set,0,-.996,0,3.419,1.896,grain('#9f9384',1),.144);
 rounded(set,0,.014,-.832,3.199,1.867,.116,.077,grain('#ddd2ae',1));deck(set,-.841,.279,-.43,1.566,.799,wood,.103);
 const stairs=mark(group(set,-1.427,-.909,.346),'Cầu thang bộ','Trong tình huống giả định, thang bộ và lối ra ngoài đều thông thoáng. Đi theo chỉ dẫn thoát nạn.');
 const lights=[];for(let i=0;i<8;i++){let x=i*.171,h=.145*(i+1);box(stairs,x,h*.5,0,.178,h,.793,0xb4b8ac);box(stairs,x,h,.002,.176,.016,.806,0xf4dba1);
 let m=new T.MeshStandardMaterial({color:0x49826a});box(stairs,x,h-.049,.404,.161,.043,.025,m);lights.push([m,stairs.children.at(-1)]);
 if(!(i%2))rod(stairs,[x,h,.366],[x,h+.346,.366],.017,steel)}
 rod(stairs,[-.093,.418,.366],[1.348,1.625,.366],.032,wood);note(stairs,.544,1.564,-1.023,1.272,.289,'Thang bộ','#fbf4dc','#187157');
 const lift=mark(group(set,.891,-.911,-.652),'Thang máy','Khi có cháy, không vào thang máy dù cửa đang mở.');
 rounded(lift,0,.698,0,1.143,1.397,.171,.062,0x365158);
 const panels=[];for(let s of [-1,1]){let k=group(lift,.321*s,.681,.116);panels.push([k,s]);rounded(k,0,0,0,.493,1.277,.057,.027,steel);box(k,s*.174,0,.048,.016,1.175,.013,0xb1c2b7)}
 note(lift,0,1.554,0,1.201,.272,'Thang máy','#fff1d2','#683e34');for(let i of [-1,1])box(lift,0,.72,.202,.074,.678,.024,0xc13824).rotation.z=i*.764;
 const alarm=mark(group(set,.175,.652,-.499),'Đèn báo cháy','Khi phát hiện cháy, hô báo động và nhanh chóng thoát theo lối an toàn. Gọi 114 từ nơi an toàn.');
 cylinder(alarm,0,0,0,.12,.091,steel);let red=new T.MeshStandardMaterial({color:0xcf3723,emissive:0xe44421});egg(alarm,0,.112,0,.114,.134,.114,red);
 const exit=mark(group(set,-1.655,-.981,.844),'Lối ra ngoài','Ra nơi tập kết an toàn và không quay lại lấy đồ.');note(exit,.507,.254,.026,.907,.296,'Lối ra','#fff4de','#27785f');
 return u=>{red.emissiveIntensity=.231+.496*ease(u*4)+.11*sin(9*u);for(let [k,s]of panels)k.position.x=s*(.256+.201*(1-ease(3*u)));lights.forEach(([m,k],i)=>{let a=ease(9*u-7+i);k.scale.y=.035+.069*a;k.scale.z=.021+.024*a;m.color.setRGB(.033+.071*a,.119+.584*a,.104+.164*a)})}
};
scenes[3]=function(){
 const {deck,barrier,bouquet}=TN164();deck(set,0,-.997,0,3.497,1.947,grain('#ae926d',1),.139);
 for(let i=0;i<3;i++)barrier(group(set,0,-.927,0),-1.023+i*1.03,-.739);
 bouquet(set,-1.249,-.907,-.436,1.349);
 const drain=mark(group(set,-.74,-.905,.329),'Miệng thoát nước','Lá che kín khe thoát có thể khiến nước ứ lại. Báo người lớn khi thấy cống tắc.');
 deck(drain,0,.024,0,1.357,.752,0x263a3c,.022);for(let j=0;j<12;j++)box(drain,-.612+j*.111,.079,0,.064,.062,.696,steel);
 for(let s of [-1,1])box(drain,0,.073,.367*s,1.421,.104,.083,dark);
 const leaves=mark(group(drain),'Lá rụng','Vụn lá đã được người lớn gom khỏi miệng cống, không bị đẩy xuống dưới.');
 const litter=[];for(let i=0;i<29;i++){let k=group(leaves,-.452+.879*rand(),.126+.034*rand(),.41*rand()-.23);leaf(k,0,0,0,.213,.102,1.45,i*2.4,[0xa9612a,0xc88b31,0x7c7132][i%3]);litter.push([k,k.position.clone(),i])}
 const pail=mark(group(set,.957,-.909,.051),'Xô đọng nước','Cất úp xô sau khi đã đổ hết nước vào đúng chỗ để nước mưa không đọng lại.');
 const plastic=grain('#367e88',1);mesh(pail,new T.LatheGeometry([[0,0],[.292,0],[.394,.707],[.403,.749],[.372,.753],[.364,.706],[.266,.041],[0,.042]].map(a=>new T.Vector2(...a)),50),plastic);
 ring(pail,0,.714,0,.397,.018,0x95c1bb).rotation.x=P/2;tube(pail,Array.from({length:21},(_,i)=>[.414*cos(P*i/20),.609-.367*sin(P*i/20),.354*sin(P*i/20)]),.018,steel,24);
 const blue=mat(0x3c9fb2,.227,.117),water=cylinder(pail,0,.307,0,.276,.59,blue,.344);
 const pool=V157.patch(drain,26,19,(a,b)=>[(a-.5)*1.33,.139+.011*sin(12*a+17*b),.744*(b-.5)],new T.MeshStandardMaterial({color:0x479cb4,transparent:true,opacity:.59,roughness:.24}));
 const drops=[];for(let j=0;j<23;j++)drops.push(bud(set,0,0,0,.014,.068,.015,blue));
 return u=>{let f=ease(2.716*u);litter.forEach(([k,start,i])=>{let q=ease((u-i*.004)*4.633);k.position.copy(start).add(v(-.177*q,.592*sin(P*q),-.453*q));k.scale.setScalar(1-.999*ease(2*q-1))});
 pool.scale.set(1-.999*f,1,1-.999*f);let a=ease((u-.314)*1.455);pail.rotation.z=P*a;pail.position.set(.957-.213*sin(P*a),-.907+.762*a+.431*sin(P*a),.048);water.scale.y=1-.999*ease(2.61*a);water.position.y=.029+.284*water.scale.y;water.visible=a<.384;
 drops.forEach((k,i)=>{let t=(17.83*u+i*.614)%1;k.visible=a>.274&&a<.715;k.position.set(pail.position.x-.683*sin(P*a)-.372*t+.062*cos(i),.114+.26*cos(P*a)-1.038*t,.059+.133*sin(i))})}
};

scenes[4]=function(){
 const {deck,note}=TN164();
 deck(set,0,-.926,0,3.453,1.846,grain('#b89469',1),.272);
 const cooker=mark(group(set,-.795,-.761,.064),'Bếp nấu','Bếp phải cách xa giấy và vải dễ cháy. Chỉ người lớn sắp xếp, kiểm tra và sử dụng bếp.');
 deck(cooker,0,.125,0,1.373,1.195,steel,.212);deck(cooker,0,.252,0,1.341,1.177,0x243c40,.032);
 for(let i=0;i<4;i++)ring(cooker,0,.276,-.053,.306+.041*i,.009,0xa9bfbc).rotation.x=P/2;
 for(let s of [-1,1]){cylinder(cooker,s*.339,.128,.643,.091,.116,0x293a3e).rotation.x=P/2;box(cooker,s*.339,.172,.713,.013,.047,.007,0xfef9d8)}
 const pan=group(cooker,0,.3,-.061);cylinder(pan,0,.193,0,.358,.388,0x9e392b,.383);ring(pan,0,.396,0,.381,.018,steel).rotation.x=P/2;
 for(let s of [-1,1])tube(pan,[[s*.344,.308,-.116],[s*.509,.322,-.128],[s*.533,.319,.122],[s*.366,.293,.127]],.034,dark);
 const lid=group(pan);egg(lid,0,0,0,.389,.107,.389,steel);cylinder(lid,0,.133,0,.058,.092,dark,.072);
 const tea=mark(group(set),'Khăn bếp','Khăn vải dùng để lau. Hãy nhờ người lớn cất khăn xa bếp và chỗ nóng.');
 let cotton=grain('#f5e4b3',1);
 for(let i=0;i<3;i++)deck(tea,0,.049+i*.071,0,.628,.733,cotton,.066);
 for(let i of [-1,1])for(let j=0;j<3;j++)box(tea,i*(.223+.027*j),.239,0,.019,.008,.69,0x247778);
 const shelf=mark(group(set,1.073,-.768,-.037),'Kệ đồ khô','Kệ ở phía xa bếp để đồ dùng được cất gọn. Nhớ cất giấy và vải tránh nguồn nhiệt.');
 for(let i of [-1,1])box(shelf,i*.493,.601,0,.068,1.199,1.021,wood);
 for(let h of [.057,.621,1.19])deck(shelf,0,h,0,1.098,1.089,light);
 const stack=mark(group(set),'Giấy gói','Giấy dễ bắt lửa. Phân loại giấy sạch để người lớn mang đi tái sử dụng.');
 for(let i=0;i<7;i++){let x=deck(stack,0,.025+.03*i,0,.698,.617,i%3?0xc08b52:0xe8c391,.018);x.rotation.y=.042*sin(i)}
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);tea.position.set(.086+.989*a,-.766+.72*a+.267*sin(P*a),.341-.409*a);stack.position.set(.083+.994*b,-.764+.121*b+.172*sin(P*b),-.418+.39*b);lid.position.y=.939-.521*c;lid.rotation.z=-.152*(1-c)}
};
scenes[5]=function(){
 const {deck,note,barrier}=TN164();deck(set,0,-1.001,0,3.538,1.99,grain('#99ad6b',1),.136);
 const booth=mark(group(set,.138,-.931,-.519),'Gian đổi cây','Học sinh mang giấy đã phân loại tới điểm tiếp nhận của trường. Cây được trao lại để cùng chăm sóc.');
 for(let s of [-1,1]){rod(booth,[s*1.246,0,0],[s*1.246,1.908,0],.044,wood);cylinder(booth,s*1.246,.06,0,.115,.126,dark)}
 note(booth,0,1.542,.024,2.295,.389,'Đổi giấy lấy cây','#ffe5ac','#195d54');
 for(let j=0;j<15;j++){let x=-1.252+j*.178,c=j%2?0xf3ce87:0x3d906f;let k=box(booth,x,1.933,-.056,.177,.056,.956,c);k.rotation.x=.197;egg(booth,x,1.827,.417,.089,.106,.044,c)}
 const box1=mark(group(set,-.912,-.918,.015),'Khay nhận giấy','Chỉ góp giấy khô, sạch và được phép mang đi. Không tự nhặt đồ bẩn hoặc vật sắc.');
 deck(box1,0,.059,0,1.238,1.049,wood,.112);for(let s of [-1,1]){box(box1,.567*s,.247,0,.087,.426,1.03,wood);box(box1,0,.219,.474*s,1.184,.366,.073,light)}
 note(box1,0,.248,.526,.855,.232,'Giấy cũ');
 const bundles=[];
 for(let j=0;j<3;j++){let k=group(box1);bundles.push(k);for(let i=0;i<9;i++)deck(k,.018*sin(i),.052+.017*i,0,.841,.71,i%2?0xf7eac9:0xd7ba84,.008);
 for(let s of [-1,1])box(k,s*.22,.098,0,.034,.215,.746,0x985333)}
 const green=mark(group(set),'Cây đổi từ giấy','Mỗi cây cần người cùng chăm sóc. Hãy phân công tưới và theo dõi lá sau ngày hội.');
 const plant=group(green);cylinder(plant,0,.213,0,.196,.421,0x9d512d,.267);ring(plant,0,.413,0,.262,.036,0xc57842).rotation.x=P/2;cylinder(plant,0,.424,0,.232,.013,dark);
 tube(plant,[[0,.428,0],[.052,.948,0],[-.04,1.439,.028]],.024,0x46713c);
 const leaves=[];for(let i=0;i<17;i++){let a=i*2.4,y=.536+.051*i;let q=leaf(plant,.044*sin(y*3),y,.02,.419-.006*i,.199,.996,a);leaves.push([q,i])}
 return u=>{for(let i=0;i<3;i++){let t=ease(3.25*u-.839*i);bundles[i].position.set(.396*(1-t),.198+.196*i+.372*sin(P*t)+.086*(1-t),.366*(1-t));bundles[i].rotation.y=.521*(1-t)}
 let f=ease((u-.436)*1.78);green.position.set(1.231-.457*f,-.908+.063*sin(f*P),-.168+.599*f);green.rotation.y=.938*f;leaves.forEach(([q,i])=>q.rotation.x=.779+.229*f+.12*sin(i+u*8))}
};
scenes[6]=function(){
 const {deck,note,clothPanel}=TN164();
 const cabinet=mark(group(set),'Tủ truyền thống','Quan sát hiện vật, đọc chú thích và hỏi thầy cô để kiểm tra thông tin về trường.');
 deck(cabinet,0,-.971,0,3.412,1.324,dark,.186);deck(cabinet,0,1.016,0,3.413,1.311,wood,.138);
 for(let s of [-1,1])box(cabinet,s*1.585,.056,0,.118,1.866,1.147,wood);
 rounded(cabinet,0,.027,-.54,3.131,1.866,.101,.022,grain('#365366',1));
 const trophy=mark(group(set,-.64,-.854,.027),'Cúp thể thao','Cúp là đầu mối để hỏi về môn thi, năm thi, đội tham gia và thành tích. Đây là hiện vật giả định.');
 const gold=mat(0xd9a247,.294,.65);deck(trophy,0,.109,0,.906,.703,dark,.206);note(trophy,0,.12,.376,.746,.165,'Thể thao','#48322c','#e8b757');
 mesh(trophy,new T.LatheGeometry([[.002,.204],[.262,.205],[.271,.26],[.151,.317],[.074,.483],[.09,.601],[.214,.674],[.318,.784],[.397,1.039],[.425,1.354],[.394,1.362],[.365,1.079],[.296,.801],[.073,.689],[.002,.684]].map(p=>new T.Vector2(...p)),64),gold);
 ring(trophy,0,1.35,0,.412,.026,gold).rotation.x=P/2;
 for(let s of [-1,1])tube(trophy,[[s*.413,1.267,0],[s*.603,1.332,0],[s*.651,1.187,0],[s*.565,.963,0],[s*.321,.843,0]],.041,gold);
 for(let j=0;j<5;j++){let a=j*tau/5+P/2;rod(trophy,[0,1.068,.405],[.142*cos(a),1.068+.142*sin(a),.405],.066,0xffcd5c,.003,5)}
 const medal=mark(group(set,.716,.156,-.175),'Huy chương','Đọc chữ trên dải trưng bày trước khi hỏi về thành tích, không đoán chỉ dựa vào màu kim loại.');
 for(let s of [-1,1])box(medal,s*.152,.241,0,.132,.79,.04,s<0?0xd1462a:0x275c93).rotation.z=-.374*s;
 cylinder(medal,0,-.385,.025,.318,.095,gold,.318,58).rotation.x=P/2;ring(medal,0,-.384,.083,.274,.017,0xf1c475);
 tube(medal,[[-.126,-.444,.092],[-.043,-.308,.092],[.063,-.292,.092],[.145,-.389,.092]],.023,0xffda7c,12);
 note(medal,0,-.817,.113,.943,.193,'Văn nghệ','#fff1c1','#892d26');
 const curtains=[];for(let s of [-1,1]){let k=group(set,s*1.566,.051,.526);curtains.push([s,k]);clothPanel(k,-.776*s,0,0,1.563,1.815,grain('#99322c',1));for(let j=0;j<9;j++)ring(k,-s*(.052+j*.182),.878,0,.031,.009,brass)}
 return u=>{let a=ease(1.254*u);for(let [s,k]of curtains)k.scale.x=.995-.906*a;trophy.rotation.y=-.572*(1-ease(2*u-.834));medal.rotation.z=.188*sin(16*u)*(1-u)}
};

scenes[7]=function(){
 const {deck,note}=TN164();
 deck(set,0,-1.009,0,3.447,1.978,dark,.112);
 for(let i=0;i<7;i++)for(let j=0;j<4;j++)box(set,-1.462+.487*i,-.916,-.729+.489*j,.479,.068,.473,(i+j)%2?0xd4c7ac:0xeee0c3);
 rounded(set,0,-.301,-.824,3.324,1.224,.136,.062,grain('#b9c7ad',1));
 const wash=mark(group(set,-1.07,-.899,-.277),'Bồn rửa','Quan sát sàn gần bồn rửa từ chỗ khô. Nếu thấy rò nước, em nhớ báo vị trí cho người phụ trách.');
 cylinder(wash,0,.451,0,.164,.868,0xe6ede3,.137);
 mesh(wash,new T.LatheGeometry([[.001,.708],[.229,.741],[.419,.823],[.474,.989],[.431,1.019],[.331,.892],[.077,.823],[0,.806]].map(a=>new T.Vector2(...a)),47),mat(0xf3f3de,.3)).scale.z=.792;
 tube(wash,[[0,.966,-.321],[0,1.272,-.321],[0,1.348,-.167],[0,1.213,.015]],.033,steel);
 rod(wash,[-.15,1.148,-.32],[.147,1.148,-.32],.028,steel);
 const wet=mark(group(set,-.392,-.87,.337),'Vũng nước','Nước đọng trên nền nhẵn dễ làm trượt chân. Tránh bước vào và báo ngay cho thầy cô.');
 let blue=mat(0x62a7b2,.184,.088);for(let i=0;i<8;i++)egg(wet,.475*cos(i*2.4),0,.183*sin(i*2.4),.326,.016,.199,blue);egg(wet,0,0,0,.617,.017,.358,blue);
 const warning=mark(group(set,1.214,-.878,.213),'Biển cảnh báo','Khi có cảnh báo, chọn lối khô khác và làm theo hướng dẫn. Cần kiểm tra lại nền sau khi lau.');
 for(let s of [-1,1]){let k=group(warning,0,.938,0);k.rotation.x=-s*.283;rounded(k,0,-.467,0,.59,.942,.06,.074,0xf6b429);
 for(let y of [-.319,-.371,-.423])box(k,0,y,.039*s,.392,.029,.012,0x241c13);note(k,0,-.661,.055*s,.527,.182,'Sàn ướt','#301f14','#ffc762')}
 const mop=mark(group(set),'Cây lau sàn','Trong tình huống này nhân viên vệ sinh đặt biển trước rồi mới lau. Học sinh quan sát từ ngoài khu vực ướt.');
 rounded(mop,0,.041,0,.526,.096,.72,.044,0x32726d);for(let i=0;i<21;i++){let z=-.321+i*.032;rod(mop,[-.301,.011,z],[.306,.011,z],.014,0xece9cf)}
 rod(mop,[0,.07,0],[.727,1.673,-.138],.028,steel);rod(mop,[.647,1.495,-.12],[.785,1.814,-.151],.041,0x19685c);batch(mop);
 return u=>{let a=ease(3*u),b=ease((u-.314)*1.502);warning.position.set(1.262-.344*a,-.878+.158*sin(P*a),-.194+.515*a);warning.rotation.y=-.581*(1-a);mop.position.set(.411-1.523*b,-.866+.319*(1-a),.331);mop.rotation.y=.118*sin(16*u);wet.scale.set(1-.999*b,1,1-.999*b);wet.position.x=-.392-.702*b}
};
scenes[8]=function(){
 const {deck,note}=TN164();
 deck(set,0,-.998,0,3.454,1.873,grain('#c7b089',1),.132);
 const passage=mark(group(set,-.896,-.92,-.644),'Lối ra vào','Thùng đồ chắn lối có thể khiến người đi qua vấp ngã. Cần giữ đường đi thông thoáng khi tổ chức hoạt động.');
 for(let s of [-1,1]){box(passage,.674*s,.946,0,.108,1.894,.159,wood);box(passage,s*.574,.008,.735,.044,.016,1.412,0xffdf82)}
 box(passage,0,1.864,0,1.449,.132,.256,wood);note(passage,0,1.856,.152,.879,.215,'Lối đi','#fff1d8','#275873');
 const table=mark(group(set,.809,-.901,-.316),'Điểm tiếp nhận','Kê bàn sát bên lối đi để người đến góp đồ không đứng chắn cửa.');
 deck(table,0,.653,0,1.427,.903,light,.117);for(let s of [-1,1])for(let t of [-1,1])box(table,.563*s,.32,t*.349,.082,.633,.083,wood);
 note(table,0,.477,.438,1.31,.243,'Đồ chơi tặng bạn','#fff1bc','#954327');
 const toys=mark(group(set),'Thùng quà','Nhờ người lớn chuyển cả thùng. Các bạn kiểm tra từng món đồ sạch, còn nguyên trước khi tặng.');
 deck(toys,0,.053,0,1.042,.757,wood,.089);
 for(let s of [-1,1]){box(toys,.478*s,.279,0,.079,.511,.719,light);for(let j=0;j<3;j++)box(toys,0,.154+j*.151,.354*s,1.016,.126,.048,wood)}
 let colors=[0x295285,0xeca939,0xc43a2a];for(let i=0;i<4;i++){let x=-.37+i*.157;rounded(toys,x,.423,-.038,.143,.592,.444,.028,colors[i%3]);box(toys,x,.571,.191,.104,.02,.014,0xffe7bf)}
 const bear=mark(group(toys,.244,.569,.091),'Gấu bông','Đồ chơi vải phải sạch, không rách và không có chi tiết lỏng dễ rơi.');let fur=grain('#c98648',1);
 egg(bear,0,-.137,0,.179,.227,.158,fur);egg(bear,0,.109,0,.211,.183,.165,fur);
 for(let s of [-1,1]){egg(bear,s*.143,.239,0,.085,.087,.045,fur);egg(bear,s*.141,.239,.043,.052,.052,.026,0xf8d09a);egg(bear,s*.07,.144,.153,.022,.024,.014,0x37261e);egg(bear,s*.181,-.073,.032,.075,.147,.073,fur).rotation.z=.431*s}
 egg(bear,0,.056,.148,.084,.066,.041,0xffdb9f);egg(bear,0,.086,.181,.027,.019,.018,0x271f1e);
 const door=group(passage,-.629,.858,.049);rounded(door,.631,0,0,1.227,1.693,.068,.041,0x457f77);rounded(door,.631,.23,.05,.913,.806,.036,.041,0x93bdc0);for(let i=0;i<3;i++)box(door,.337+i*.292,.228,.072,.028,.782,.021,0xf3e8c7);egg(door,1.052,-.224,.093,.061,.063,.049,brass);
 return u=>{let a=ease(2.663*u),b=ease((u-.241)*1.849),c=ease(3.92*u-2.92);toys.position.set(-.876+1.65*b,-.913+.987*a-.242*ease(5.22*u-3.99),.281-.579*b);toys.rotation.y=.173*sin(P*b);door.rotation.y=-1.452*c}
};
scenes[9]=function(){
 const {deck,barrier}=TN164();
 deck(set,0,-.996,0,3.489,1.926,grain('#769448',1),.138);
 const plot=mark(group(set,-.931,-.915,-.101),'Luống ngô','Trồng trọt cho bắp ngô, rau củ và nhiều sản phẩm khác. Chỉ thu hoạch khi cây đã đến độ.');
 const soil=grain('#724832',1),corn=[];
 for(let j=0;j<3;j++)egg(plot,-.426+j*.426,.028,0,.212,.114,.764,soil);
 for(let i=0;i<6;i++){let x=(i%3-1)*.426,z=i<3?-.331:.181,k=group(plot,x,.061,z),h=i<3?1.327:.816;corn.push([k,h,i]);
 rod(k,[0,0,0],[0,1.043,0],.025,0x567935,.012);
 for(let n=0;n<8;n++)leaf(k,0,.076+.093*n,0,.34+.141*rand(),.097,.926+.423*rand(),n*2.392,0x5c8e32);
 let ear=group(k,.094,.479,0);ear.rotation.z=-.326;egg(ear,0,.142,0,.079,.222,.076,0xf3aa21);
 for(let n=0;n<10;n++)for(let j=0;j<9;j++){let a=j*tau/9,r=.068*(1-.366*(n/9)**3);bud(ear,r*cos(a),.033*n,r*sin(a),.019,.022,.021,j%2?0xffc834:0xedaf23)}batch(ear);
 for(let j=0;j<5;j++){rod(k,[0,.981,0],[.091*cos(j*2.4),1.17+.06*sin(j),.06*sin(j*2.4)],.008,0xe6bf68,.003)}
 batch(k)}
 const pond=mark(group(set,1.018,-.858,.046),'Ao nuôi cá','Nuôi thuỷ sản cung cấp cá làm thực phẩm. Em quan sát mô hình, không tự đến gần mép ao.');
 egg(pond,0,0,0,.663,.092,.844,mat(0x307e8b,.207));for(let j=0;j<29;j++){let a=tau*j/29;bud(pond,.657*cos(a),.032,.832*sin(a),.094,.094,.11,j%2?0x908771:0x99835f)}batch(pond);
 const fish=[];for(let i=0;i<3;i++){let k=group(pond);fish.push([k,i]);egg(k,0,0,0,.149,.069,.07,i%2?0xe7a835:0xe06933);rod(k,[-.087,0,0],[-.213,0,0],.013,0xcf682b,.072,3);egg(k,.081,.051,.017,.016,.014,.013,0x232e2a)}
 const basket=mark(group(set,-.007,-.92,.528),'Giỏ thu hoạch','Ngô thu hoạch được có thể làm thực phẩm. Chỉ lấy vừa đủ ăn để không lãng phí.');
 cylinder(basket,0,.196,0,.268,.381,wood,.361);for(let j=0;j<12;j++)ring(basket,0,.028+.033*j,0,.28+.008*j,.017,j%2?light:wood).rotation.x=P/2;
 const fruit=[];for(let i=0;i<3;i++){let k=group(basket);fruit.push([k,i]);egg(k,0,.152,0,.096,.226,.093,0xf6b427);for(let j=0;j<5;j++)leaf(k,0,-.035,0,.263,.107,.482,j*2.4,0x97a542)}
 return u=>{for(let [k,h,i]of corn)k.scale.setScalar(h*(.498+.502*ease(u*1.694-.032*i)));for(let [k,i]of fish){let a=tau*u+i*tau/3;k.position.set(.361*cos(a),.091,.483*sin(a));k.rotation.y=-a-P/2}
 for(let [k,i]of fruit){let a=ease((u-.448-.122*i)*3.17);k.scale.setScalar(.021+.979*a);k.rotation.z=-.606+.502*i;k.position.set((i-1)*.145,.273+.278*sin(P*a),.041*cos(i))}}
};


scenes[10]=function(){
 const wheel=mark(group(set),'Bàn xoay gốm','Bàn xoay giúp người thợ tạo hình đều quanh thân bình.'),clay=mark(group(set),'Bình đất','Người thợ dùng tay tạo hình đất mềm. Sau đó bình còn cần được làm khô và nung.'),line=mark(group(set),'Băng chuyền','Trong nhà máy, băng chuyền đưa sản phẩm qua các vị trí làm việc.'),bottles=mark(group(set),'Chai trên dây chuyền','Các chai cùng dạng đi qua máy đóng nắp.');
 V157.base(set,grain('#bd9a73'));let earth=grain('#b76842',1),blue=mat(0x307479,.38,.29),jade=mat(0x3f9285,.3,.17),gold=mat(0xf1b13a,.423,.092);
 wheel.position.set(-.858,-.858,.041);clay.position.set(-.858,-.427,.041);
 cylinder(wheel,0,.044,0,.652,.089,dark);cylinder(wheel,0,.213,0,.308,.292,wood,.24);
 let disc=group(wheel,0,.358,0);cylinder(disc,0,0,0,.709,.113,light);for(let i=0;i<6;i++)ring(disc,0,.061,0,.367+i*.059,.006,wood).rotation.x=P/2;
 for(let i=0;i<5;i++)box(disc,.609*cos(i*tau/5),.064,.609*sin(i*tau/5),.136,.009,.015,dark).rotation.y=-i*tau/5;
 let claySurface=V157.patch(clay,68,52,(a,b)=>[cos(a*tau),b,sin(a*tau)],earth),attr=claySurface.geometry.attributes.position;
 let contact=group(wheel),fingers=[];
 egg(contact,-.165,0,0,.166,.111,.133,0xc8875b);rod(contact,[-.303,.093,0],[-.162,0,0],.087,0xce9162,.085);
 for(let i=0;i<4;i++){let o=group(contact,-.081,-.013-.027*i,.038+.037*i);fingers.push(o);rod(o,[0,0,0],[.107,.059,.073],.026,0xd99262);egg(o,.111,.064,.075,.034,.026,.028,0xbb754d)}
 egg(contact,-.043,.093,-.058,.098,.041,.036,0xe0a275).rotation.z=.241;
 line.position.set(.871,-.87,.02);bottles.position.copy(line.position);
 for(let s of [-1,1]){for(let j of [-1,1])box(line,.633*s,.283,.208*j,.082,.564,.104,steel);
  rounded(line,0,.527,.278*s,1.571,.191,.073,.041,blue);box(line,0,.772,.274*s,1.55,.037,.036,steel)}
 for(let i=0;i<13;i++)rod(line,[-.699+i*.116,.587,-.264],[-.699+i*.116,.587,.264],.046,steel);
 box(line,0,.608,0,1.502,.066,.466,0x303d43);rounded(line,.008,1.169,-.344,.338,1.285,.195,.067,blue);rounded(line,0,1.764,-.07,.508,.267,.731,.062,jade);
 let press=group(line,0,1.618,0);cylinder(press,0,-.144,0,.057,.289,steel);cylinder(press,0,-.286,0,.122,.099,0xb6462b);
 let jars=[];for(let i=0;i<4;i++){
  let o=group(bottles),lid=group(o,0,.552,0);jars.push([o,lid]);
  mesh(o,new T.LatheGeometry([[0,0],[.103,.009],[.125,.042],[.123,.332],[.111,.389],[.071,.441],[.055,.497],[.055,.561],[.047,.561],[.047,.498]].map(a=>new T.Vector2(...a)),40),jade);
  cylinder(o,0,.207,0,.126,.166,[0xf4df9b,0xdf9732,0xa9cbbb,0xeecfa7][i]);for(let k of [-1,1])ring(o,0,.207+k*.071,0,.127,.007,0xcb692e).rotation.x=P/2;
  cylinder(lid,0,.028,0,.069,.056,gold);for(let j=0;j<9;j++)box(lid,.068*cos(j*tau/9),.033,.068*sin(j*tau/9),.011,.036,.011,0xe58d24);batch(lid)
 }
 return u=>{let f=ease(u),spin=u*P*5;
  disc.rotation.y=clay.rotation.y=spin;
  let shape=(a,b)=>{let t=a*tau,y=b<.5?2*b:b<.545?1:(1-b)/.455,inner=b>.545?.047:b>.5?.047*(b-.5)/.045:0,r0=.321+.162*sin(P*y)-.064*y,r1=.242+.223*pow(sin(P*y),1.2)-.122*Math.exp(-pow((y-.842)/.173,2))+.042*pow(y,9),r=r0*(1-f)+r1*f-inner+.004*sin(143*y);
   return [r*cos(t),y*(.463+.699*f)+inner*.322,r*sin(t)]};
  for(let j=0;j<=52;j++)for(let i=0;i<=68;i++)attr.setXYZ(j*69+i,...shape(i/68,j/52));attr.needsUpdate=true;claySurface.geometry.computeVertexNormals();claySurface.geometry.computeBoundingSphere();claySurface.geometry.computeBoundingBox();
  let v=.257+.639*f,[r,h]=shape(0,v*.5);contact.position.set(-r-.017,.415+h,.026);contact.rotation.z=.101*sin(14*u);
  let t=u*3,k=min(2,Math.floor(t)),phase=t-k,progress=k+ease(phase*1.657),push=sin(P*clamp((phase-.573)/.427));
  press.position.y=1.618-.085*push;
  jars.forEach(([o,lid],i)=>{let x=(progress-i)*.413;o.position.set(min(.67,max(-.67,x)),.645,0);o.visible=abs(x)<.709;lid.visible=x>=-.003;lid.position.y=.555})}
};
scenes[11]=function(){
 const gate=mark(group(set),'Cổng thành','Các lối vòm dưới chân thành gợi kiến trúc của Kinh thành Huế.'),roof=mark(group(set),'Lầu trên cổng','Mái ngói nhiều tầng và hàng cột là những chi tiết do con người làm nên.'),rail=mark(group(set),'Dây giới hạn','Khi tham quan, chỉ đi trong phần lối mở cho khách.'),visitor=mark(group(set),'Khách tham quan','Bạn nhỏ dừng trước dây giới hạn để quan sát, không trèo lên di tích.');
 const {base,patch,flora}=V157;
 base(set,grain('#b0a687',1));let stone=grain('#817769',1),tile=grain('#987443'),brick=grain('#a7623d',1),red=grain('#8c3527'),gold=grain('#c69133',1),green=grain('#366858',1);
 box(gate,0,-.52,-.419,3.236,.696,.789,stone);box(gate,0,-.195,-.411,3.354,.095,.859,light);
 for(let j=0;j<6;j++)box(gate,0,-.817+j*.111,-.017,3.228,.008,.009,0x61594f);
 for(let i=-1;i<2;i++){let x=i*.679,h=i===0?.42:.336,r=i===0?.202:.161;
  box(gate,x,-.871+h/2,.008,2*r,h,.032,0x372b28);rod(gate,[x,-.871+h,.002],[x,-.871+h,.026],r,0x372b28);
  for(let j=0;j<11;j++){let t=P*(j+.5)/11;box(gate,x+(r+.032)*cos(t),-.871+h+(r+.032)*sin(t),.039,.061,.057,.081,i?0xa9a088:0xc59a63).rotation.z=t}
  for(let s of [-1,1])for(let j=0;j<4;j++)box(gate,x+s*(r+.032),-.876+h*(j+.52)/4,.027,.064,h*.216,.074,0xb3a189)
 }
 for(let s of [-1,1]){box(gate,1.381*s,-.527,.134,.465,.673,.569,stone);box(gate,1.381*s,-.191,.134,.489,.082,.587,light);
  for(let j=0;j<10;j++)flora(gate,s*(1.285+rand()*.277),-.863,.485+rand()*.209,.238+rand()*.197,7)}
 batch(gate);
 for(let j=0;j<23;j++)box(roof,-1.523+.139*j,-.061,-.032,.033,.195,.032,0xcbad80);
 box(roof,0,.042,-.032,3.13,.049,.057,light);
 function pavilion(x,y,z,w,d,h,c){
  let g=group(roof,x,y,z);for(let j of [-1,1])for(let k of [-1,1])cylinder(g,j*w*.349,h*.462,k*d*.303,.034,h*.978,red);
  box(g,0,.115,0,w*.718,.246,d*.591,red);for(let i=0;i<6;i++)box(g,(i-2.5)*w*.108,.149,.302*d,w*.068,.175,.021,i%2?0xb97135:0x6d352e);
  box(g,0,h-.024,0,w*.891,.059,d*.797,red);
  for(let j=0;j<4;j++){let o=group(g,0,h,0);o.rotation.y=j*P/2;
   let side=j%2,pt=(a,b)=>{let t=2*a-1;return [t*(b*(side?d:w)*.57+(1-b)*(side?0:w*.212)),.259*pow(1-b,1.621)+.094*t*t*b*b,(side?w:d)*.57*b+(side?w*.212:0)*(1-b)]};
   patch(o,24,12,pt,c);
   for(let i=0;i<10;i++)tube(o,Array.from({length:9},(_,k)=>pt(i/9,k/8)),.009,c,12);
   tube(o,Array.from({length:17},(_,k)=>pt(k/16,1)),.017,tile)
  }
  rod(g,[-w*.262,h+.26,0],[w*.262,h+.26,0],.026,light)
 }
 for(let s of [-1,1])pavilion(.991*s,-.141,-.286,.866,.777,.439,green);
 pavilion(0,-.135,-.293,1.037,.937,.541,gold);pavilion(0,.459,-.293,.803,.739,.281,gold);
 for(let i=0;i<5;i++){let x=-1.573+.767*i;cylinder(rail,x,-.666,.423,.018,.427,brass);cylinder(rail,x,-.842,.423,.067,.041,dark);egg(rail,x,-.441,.423,.036,.036,.036,brass);if(i<4)tube(rail,[[x,-.467,.423],[x+.381,-.55,.423],[x+.767,-.467,.423]],.013,0xbd321d)}
 let head=group(visitor,0,.485,0),legs=[];
 cylinder(visitor,0,.296,0,.094,.223,0x347d89,.083);rounded(visitor,0,.314,.077,.161,.178,.088,.022,0xc68b34);
 egg(head,0,0,0,.112,.126,.111,0xcd915d);egg(head,0,.042,.027,.117,.109,.107,0x2d2220);
 cylinder(head,0,.084,0,.158,.022,light);egg(head,0,.111,0,.114,.079,.106,light);
 for(let s of [-1,1]){let g=group(visitor,s*.049,.211,0);legs.push([g,s]);rod(g,[0,0,0],[0,-.17,0],.039,0x263d53);egg(g,0,-.182,-.016,.047,.031,.063,dark);
  rod(visitor,[s*.086,.368,0],[s*.125,.224,-.028],.028,0x367785);bud(visitor,.125*s,.217,-.029,.03,.026,.031,0xeaad78)}
 return u=>{let f=ease(u*1.537),t=tau*f*1.76;visitor.position.set(-.985+.956*f,-.873+.019*abs(sin(t))*(1-f),.817-.128*f);visitor.rotation.y=-1.186*(1-f);head.rotation.y=.687*sin(9*u);head.rotation.x=.362*ease(3*u-2);for(let [g,s]of legs)g.rotation.x=s*.536*sin(t)*(1-f*f)}
};
scenes[12]=function(){
 const windowG=mark(group(set),'Cửa sổ','Mở rèm vào ban ngày có thể giúp phòng đủ sáng mà không cần bật đèn.'),lamp=mark(group(set),'Đèn bàn','Khi không cần ánh sáng đèn, ta tắt đèn để tiết kiệm điện.'),fan=mark(group(set),'Quạt điện','Tắt quạt khi mọi người rời phòng để tránh lãng phí điện.'),basket=mark(group(set),'Giỏ tre đựng quả','Quả là sản phẩm trồng trọt. Giỏ đan bằng tay là sản phẩm thủ công.');
 V157.base(set,wood);
 let navy=mat(0x285967,.43,.129),spokes=mat(0x617c77,.36,.37),cream=grain('#efe3bf',1);
 windowG.position.set(-.19,.201,-.794);
 rounded(windowG,0,0,0,2.478,1.46,.153,.083,dark);
 let sky=texture((a,n)=>{let g=a.createLinearGradient(0,0,0,n);g.addColorStop(0,'#79b7cd');g.addColorStop(1,'#ffe9b2');a.fillStyle=g;a.fillRect(0,0,n,n);a.fillStyle='#799645';for(let i=0;i<6;i++){a.beginPath();a.arc(n*i*.22,n,n*(.26+.149*sin(i)),0,tau);a.fill()}});
 mesh(windowG,new T.PlaneGeometry(2.316,1.311),sky,0,0,.081);
 for(let x of [-.611,0,.611])box(windowG,x,0,.109,.031,1.346,.042,light);box(windowG,0,.129,.105,2.326,.037,.053,light);rod(windowG,[-1.441,.81,.127],[1.441,.81,.127],.028,brass);
 let curtains=[];
 for(let s of [-1,1]){let o=group(windowG,1.238*s,.793,.117);curtains.push(o);V157.patch(o,64,24,(a,b)=>[-s*a*1.251,-1.641*b+.021*sin(tau*a*5)*b,.081*sin(11*P*a)+.047*b],grain('#be5a3e',1));
  for(let j=0;j<9;j++)ring(o,-1.243*s*j/8,-.014,0,.049,.009,brass).rotation.y=P/2}
 lamp.position.set(-1.194,-.857,.065);
 cylinder(lamp,0,.056,0,.302,.087,navy,.262);tube(lamp,[[0,.061,0],[-.136,.78,-.101],[.06,1.147,-.043],[.374,1.036,.031]],.033,brass);
 cylinder(lamp,.374,.962,.03,.293,.269,navy,.111);let bulb=new T.MeshStandardMaterial({color:0xffefd1,emissive:0xffc158});
 egg(lamp,.371,.811,.023,.116,.098,.116,bulb);let lightBulb=new T.PointLight(0xffd181,1.2,1.61);lamp.add(lightBulb);lightBulb.position.set(.343,.663,.067);
 fan.position.set(1.127,-.862,.059);egg(fan,0,.065,0,.391,.071,.287,navy);cylinder(fan,0,.429,0,.066,.784,navy,.041);
 let hub=group(fan,0,.882,0),rotor=group(hub);
 for(let j=0;j<4;j++){let o=group(rotor);o.rotation.z=j*P/2;
  V157.patch(o,20,18,(a,b)=>[.102*sin(P*b)+.272*(a-.5)*pow(sin(P*b),.51),.067+.383*b,.047*sin(a*P)-.093*a],0x398e83)}
 for(let j=1;j<6;j++)ring(hub,0,0,.131-.004*j*j,.097*j,.009,spokes);
 for(let j=0;j<17;j++){let a=tau*j/17;tube(hub,[[0,0,.131],[.289*cos(a),.289*sin(a),.084],[.489*cos(a),.489*sin(a),.03]],.006,spokes)}
 rod(hub,[0,0,-.153],[0,0,.147],.089,navy);egg(hub,0,0,.153,.057,.057,.021,brass);
 basket.position.set(-.126,-.854,.437);
 cylinder(basket,0,.111,0,.341,.222,light,.485);
 for(let j=0;j<8;j++)ring(basket,0,j*.032,0,.341+.02*j,.012,wood).rotation.x=P/2;
 for(let j=0;j<24;j++){let t=tau*j/24;rod(basket,[.341*cos(t),0,.341*sin(t)],[.481*cos(t+.143),.226,.481*sin(t+.143)],.011,light)}
 for(let j=0;j<12;j++){let a=2.4*j,r=.334*sqrt(j/12),x=r*cos(a),z=r*sin(a),y=.452-.149*(j/12);egg(basket,x,y,z,.126,.119,.122,j%2?0xe89122:0xc64b2d);leaf(basket,x,y+.101,z,.089,.044,.939,a)}
 batch(basket);
 return u=>{let f=ease(3*u),q=ease(3*u-1),stop=clamp((u-.665)/.335);curtains.forEach(o=>o.scale.x=1-.825*f);lightBulb.intensity=1.462*(1-q);bulb.emissiveIntensity=1.32*(1-q);
  rotor.rotation.z=23*(min(u,.665)+.335*(stop-.5*stop*stop))}
};
scenes[13]=function(){
 const tap=mark(group(set),'Rễ cọc của rau dền','Một rễ chính lớn, dài và nhiều rễ con mọc ra từ rễ chính.'),fibrous=mark(group(set),'Rễ chùm của lúa','Nhiều rễ có độ lớn gần nhau cùng mọc từ gốc thân thành chùm.'),herb=mark(group(set),'Cây rau dền','Thân thảo và phiến lá rộng. Em có thể nhìn rõ cuống và gân lá.'),rice=mark(group(set),'Cây lúa','Lá lúa dài, hẹp, có các gân chạy gần song song.');
 const {base,patch}=V157,earth=grain('#785537',1),darkR=grain('#923846',1),red=grain('#93384b',1),pink=0xd88686,green=grain('#5c9538',1),pale=0xf4db9b;
 base(set,grain('#c29865'),-.91,1.48);let covers=[],leaves=[];
 for(let s of [-1,1]){let x=s*.823;
  rounded(set,x,-.471,-.327,1.464,.843,.257,.053,earth);
  for(let i of [-1,1])box(set,x+.706*i,-.464,-.019,.051,.821,.593,wood);
  let front=group(set,x,-.864,.277);covers.push(front);rounded(front,0,.411,0,1.366,.792,.064,.024,earth);
  for(let i=0;i<44;i++)bud(front,rand()*1.259-.624,.062+rand()*.685,.042,.013+rand()*.047,.017,.013,i%2?0x966845:0x5a402d);batch(front)
 }
 let primary=t=>[-.825+.058*sin(t*6)-.011*t,-.026-.784*t,-.011+.02*sin(t*8)];
 patch(tap,26,38,(a,b)=>{let [x,y,z]=primary(b),r=.061*pow(1-b,.638)+.004;return [x+r*cos(tau*a),y,z+r*sin(tau*a)]},0xf2c682);
 for(let j=0;j<17;j++){let t=.069+.044*j,[x,y,z]=primary(t),s=j%2?-1:1,d=(.459-.29*t)*(.671+.279*rand());
  let path=Array.from({length:9},(_,k)=>{let b=k/8;return [x+s*d*b,y-(.104+.127*t)*b+.019*sin(9*b+j),z+.071*b]});
  tube(tap,path,.011,pale);for(let k of [3,6]){let [X,Y,Z]=path[k];tube(tap,[[X,Y,Z],[X+s*.049,Y-.068,Z],[X+s*.085,Y-.096,Z+.019]],.004,pale)}}
 for(let j=0;j<33;j++){let t=j*2.4,s=cos(t),L=.482+.311*rand(),R=.216+.374*rand();
  let path=Array.from({length:17},(_,k)=>{let b=k/16;return [.823+s*(.057+R*pow(b,.812))+.036*sin(11*b+t),-.039-L*b,.066*sin(t)+.043*sin(8*b+t)]});
  tube(fibrous,path,.009+.003*rand(),j%2?pale:0xead09c,26);
  for(let k of [6,9,13]){let [x,y,z]=path[k];rod(fibrous,[x,y,z],[x+.041*cos(k*j),y-.049,z+.018],.003,pale,.001)}
 }
 rod(herb,[-.825,-.058,0],[-.74,.955,0],.034,darkR,.016);
 for(let j=0;j<9;j++){let y=.109+j*.093,x=-.825+.081*y,s=j%2?-1:1,z=.079*sin(2.4*j),T=j%2?.188:.177;
  rod(herb,[x,y,0],[x+s*T,y+.071,z],.011,pink);let g=group(herb,x+s*T,y+.071,z);g.rotation.y=s*1.293;g.rotation.x=.617+.59*rand();leaves.push(g);
  let f=(a,b)=>[.281*(a-.5)*pow(sin(P*b),.713),(.411-.013*j)*b,.133*sin(P*b)-.109*abs(a-.5)*sin(P*b)];
  patch(g,20,26,f,j%3?red:0x88354a);tube(g,Array.from({length:13},(_,k)=>f(.5,k/12)),.005,pink);
  for(let i=1;i<5;i++)for(let side of [-1,1])tube(g,Array.from({length:5},(_,k)=>f(.5+side*.102*k,i*.147+.044*k)),.0026,pink,8)
 }
 for(let i=0;i<17;i++){let t=i*2.4,g=group(rice,.827+.093*cos(t),-.037,.091*sin(t)),h=.633+rand()*.612;g.rotation.y=t;
  let f=(a,b)=>[(a-.5)*.082*(1-b*b),h*b-.234*pow(b,4),.071*b+.38*b*b+.011*sin(a*P)];
  patch(g,8,28,f,i%2?green:0x86ad3b);tube(g,Array.from({length:15},(_,k)=>f(.5,k/14)),.003,0xc7d372,18)}
 return u=>{covers[0].scale.y=1-.976*ease(3*u);covers[1].scale.y=1-.976*ease(3*u-1);rice.rotation.z=.037*sin(8*u);leaves.forEach((g,i)=>g.rotation.z=.061*sin(i+8*u))}
};
scenes[14]=function(){
 const jar=mark(group(set),'Cốc nước','Đầu cành đã cắt được ngâm trong nước.'),stem=mark(group(set),'Thân cành hoa','Nước đi qua các mạch trong thân đến lá và hoa.'),petals=mark(group(set),'Bông hoa','Khi được bổ sung nước, cành hoa hơi héo có thể tươi trở lại.'),leaves=mark(group(set),'Lá trên cành','Thân vừa nâng đỡ vừa vận chuyển nước đến lá.'),drops=mark(group(set),'Dấu chỉ đường nước','Các chấm xanh là kí hiệu minh hoạ cho đường nước đi trong thân.');
 const {base,patch}=V157;
 base(set,grain('#bf9c66'),-.91,1.641);let glass=new T.MeshStandardMaterial({color:0xb5e1dc,transparent:true,opacity:.244,roughness:.186,depthWrite:false,side:T.DoubleSide}),water=new T.MeshStandardMaterial({color:0x61bfda,transparent:true,opacity:.407,roughness:.131,depthWrite:false,side:T.DoubleSide}),green=grain('#517839',1),pink=grain('#db5443',1),gold=grain('#dd9225',1);
 jar.position.set(-.197,-.856,0);let turn=(g,pts,c)=>mesh(g,new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),60),c);
 turn(jar,[[0,0],[.46,0],[.494,.028],[.513,.123],[.548,.781],[.517,.793],[.487,.113],[.459,.063],[0,.058]],glass);
 for(let j of [.043,.79])ring(jar,0,j,0,j<.1?.487:.537,.014,0x9bc3bb).rotation.x=P/2;
 cylinder(jar,0,.329,0,.479,.537,water,.51,48);ring(jar,0,.602,0,.504,.011,0x87d0d8).rotation.x=P/2;
 for(let i=0;i<27;i++)bud(jar,.396*cos(2.4*i),.084,.281*sin(2.4*i),.077,.043,.063,i%2?0xc9b694:0x9d9482);
 let bouquet=[],dots=[];
 for(let j=0;j<3;j++){
  let s=[-1,1,1][j],dx=[-.661,.767,.238][j],h=[1.299,1.269,1.471][j],z=[-.103,.007,-.162][j];
  let line=(t,f)=>[-.219+dx*t*.614+s*(.134+.344*(1-f))*pow(t,3),-.648+t*h-.433*(1-f)*pow(t,5),z*t+.056*sin(6*t+j)];
  let stalk=patch(stem,12,38,(a,b)=>line(b,0),green),head=group(petals),blade=[];bouquet.push([line,stalk,head,blade,s]);
  for(let k=0;k<3;k++){let o=group(leaves);blade.push(o);o.rotation.y=(k%2?1:-1)*s*1.377;
   let pt=(a,b)=>[(a-.5)*.239*pow(sin(P*b),.774),b*.441,.119*sin(P*b)-.072*abs(a-.5)];
   patch(o,12,18,pt,k%2?green:0x659b3c);tube(o,Array.from({length:12},(_,k)=>pt(.5,k/11)),.005,0xabbf64)}
  for(let k=0;k<18;k++){let a=k*tau/18,g=group(head);g.rotation.z=a;
   patch(g,10,16,(p,t)=>[(p-.5)*.126*pow(sin(t*P),.592),.043+t*.249,.072*sin(t*P)+.042*t-.072*abs(p-.5)],j===1?gold:k%3?pink:0xf07851)}
  egg(head,0,0,.041,.107,.107,.056,0x8c461f);
  for(let k=0;k<45;k++){let a=k*2.4,r=.091*sqrt(k/45);bud(head,r*cos(a),r*sin(a),.096-.031*k/45,.015,.015,.013,0xf4c544)}batch(head);
  for(let k=0;k<6;k++){let d=bud(drops,0,0,0,.021,.032,.021,0x1c86c9);dots.push([d,line,k])}
 }
 return u=>{let f=ease((u-.156)/.844);
  bouquet.forEach(([line,o,h,b,s],j)=>{let attr=o.geometry.attributes.position;
   for(let i=0;i<=38;i++){let [x,y,z]=line(i/38,f);for(let k=0;k<=12;k++){let a=tau*k/12;attr.setXYZ(i*13+k,x+.021*cos(a),y,z+.021*sin(a))}}
   attr.needsUpdate=true;o.geometry.computeVertexNormals();o.geometry.computeBoundingSphere();o.geometry.computeBoundingBox();h.position.set(...line(1,f));h.rotation.set(-.742+.981*(1-f),.257*s,-s*(.097+.64*(1-f)));
   b.forEach((g,k)=>{g.position.set(...line(.486+k*.141,f));g.rotation.x=1.941-.989*f+.094*k})});
  dots.forEach(([o,path,k])=>{let t=(u*1.577+k/6)%1,[x,y,z]=path(t,f);o.position.set(x,y,z+.032);o.visible=t<1.884*u&&u<.949})}
};
scenes[15]=function(){
 const bird=mark(group(set),'Chim bồ câu','Cơ thể chim phủ lông vũ. Lông giúp bảo vệ cơ thể và giữ ấm.'),wings=mark(group(set),'Đôi cánh','Cánh mang những lông dài, xoè ra và đập khi chim bay.'),shell=mark(group(set),'Mai rùa','Chiếc mai cứng che chở thân rùa.'),tortoise=mark(group(set),'Đầu và chân rùa','Rùa cạn chống bốn chân xuống đất và bước đi.');
 const {base,patch,flora}=V157;let grass=grain('#82984a',1),scale=grain('#8f8a46',1),ochre=grain('#a88444',1),blue=grain('#8299a4',1),charcoal=grain('#3d5267',1);
 base(set,grass);
 for(let j=0;j<27;j++){let x=rand()*3.133-1.557,z=-.826+rand()*.383;flora(set,x,-.859,z,.169+.192*rand(),7);if(j%4===0)V157.flower(set,x,-.653,z,.063,j%3?0xf2ce42:0xf6dfda)}batch(set);
 let body=group(bird),neck=group(body,.229,.068,0);
 egg(body,-.047,.018,0,.364,.188,.179,blue);egg(body,.115,.044,0,.187,.198,.19,0x93a5aa);
 egg(neck,.014,.11,0,.128,.198,.133,0x296960);egg(neck,.046,.238,0,.151,.142,.137,charcoal);
 rod(neck,[.155,.234,0],[.337,.191,0],.054,0x404042,.005);egg(neck,.19,.248,0,.054,.034,.037,0xe5dac7);
 for(let s of [-1,1]){
  egg(neck,.103,.269,s*.128,.031,.03,.014,0xff9444);egg(neck,.105,.271,s*.14,.017,.017,.009,0x202022);
  for(let j=0;j<4;j++){let o=egg(body,-.419,.063,s*.039*j,.269,.022,.039,j%2?charcoal:blue);o.rotation.y=.069*s*j;o.rotation.z=-.121}
  rod(body,[-.072,-.113,.053*s],[-.127,-.237,.066*s],.013,0xbd5946);
  for(let j=-1;j<=1;j++)rod(body,[-.127,-.237,.066*s],[-.011,-.246,.066*s+.041*j],.009,0xb15348)
 }
 let wingPairs=[];for(let s of [-1,1]){
  let o=group(wings,.028,.103,.097*s);wingPairs.push([o,s]);
  patch(o,26,13,(a,b)=>[-.057-.285*a*a+.114*sin(P*a)+(b-.5)*(.673-.348*a),.089*sin(P*b)+.076*sin(a*P),a*.856*s],blue);
  for(let i=0;i<16;i++){let t=i/15,q=egg(o,-.197-.134*t*t+.062*sin(5*t),.074*sin(P*t),t*.791*s,.216+.087*t,.024,.058,i<9?0x647988:0x3c5065);q.rotation.y=s*(.065+.889*t*t)}
  for(let i=0;i<9;i++){let t=i/9;egg(o,-.096+.123*sin(P*t)-.12*t,.079+.065*sin(t*P),t*.76*s,.168,.031,.07,blue).rotation.y=s*.176}
 }
 let sh=group(shell),limbs=[];egg(sh,0,.24,0,.458,.268,.34,0x514a2c);
 function dome(a,b){let t=tau*a;return [.458*sin(P*b/2)*cos(t),.239+.274*cos(P*b/2),.339*sin(P*b/2)*sin(t)]}
 for(let j=0;j<3;j++)for(let k=0;k<12;k++){
  let u0=(k+.487*(j%2))/12;
  patch(sh,8,8,(a,b)=>dome(u0+.077*a,.018+j*.324+.299*b),j===2?ochre:(k+j)%2?scale:0x736930)}
 let rim=ring(sh,0,.227,0,.453,.029,ochre);rim.rotation.x=P/2;rim.scale.y=.742;
 egg(tortoise,.391,.198,0,.215,.093,.104,scale);egg(tortoise,.563,.239,0,.144,.124,.118,scale);
 for(let s of [-1,1]){egg(tortoise,.617,.274,.098*s,.023,.028,.016,0x28281d);
  tube(tortoise,[[.691,.214,0],[.659,.209,.073*s],[.587,.19,.099*s]],.005,0x43391e);
  for(let j of [-1,1]){let g=group(tortoise,.233*j,.177,.206*s);limbs.push([g,j*s]);rod(g,[0,0,0],[.043*j,-.124,.088*s],.077,scale,.052);egg(g,.066*j,-.137,.086*s,.094,.046,.068,scale);
   for(let k=-1;k<2;k++)bud(g,.145*j,-.157,.088*s+.033*k,.024,.014,.013,0xe5c389)}
 }
 return u=>{let x=-.928+1.766*u,z=-.111+.152*sin(5*u),y=.045+.486*sin(P*u);
  for(let o of [bird,wings]){o.position.set(x,y,z);o.rotation.set(.151*sin(u*7),-.479+.268*u,.129*cos(P*u))}
  for(let [o,s]of wingPairs)o.rotation.x=-s*(.238+.691*sin(u*P*5.25));neck.rotation.z=.113*sin(11*u);
  for(let o of [tortoise,shell]){o.position.set(-.431+.943*u,-.86+.012*abs(sin(u*13)),.396);o.rotation.y=-.151}
  shell.rotation.x=.039*sin(13*u);for(let [g,s]of limbs)g.rotation.z=.458*s*sin(13*u)}
};
scenes[16]=function(){
 const pot=mark(group(set),'Nồi canh','Nấu đủ cho gia đình và giữ lại phần chưa dùng để người lớn bảo quản phù hợp.'),vegetables=mark(group(set),'Rau củ','Cà rốt và rau xanh là thức ăn có nguồn gốc thực vật.'),eggs=mark(group(set),'Trứng gà','Trứng là một loại thực phẩm có nguồn gốc động vật.'),ladle=mark(group(set),'Muôi múc canh','Mỗi lần múc một phần vừa ăn, khi cần có thể lấy thêm.'),bowl=mark(group(set),'Bát ăn','Lấy vừa đủ vào bát giúp tránh để thừa và phải bỏ thức ăn.');
 const {base,patch}=V157,teal=mat(0x255e62,.294,.108),inside=mat(0xe8ddbe,.333),china=mat(0xeaf0dc,.21),soup=mat(0xd29a37,.286),orange=grain('#e88629',1),greens=grain('#598537',1);
 base(set,grain('#bb925d'));let turn=(g,pts,c)=>mesh(g,new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),54),c);
 pot.position.set(-.799,-.868,-.102);vegetables.position.copy(pot.position);eggs.position.copy(pot.position);
 cylinder(pot,0,.034,0,.653,.065,dark);turn(pot,[[0,.052],[.449,.052],[.581,.142],[.629,.327],[.627,.686],[.663,.711],[.661,.747],[.602,.752],[.602,.298]],teal);
 ring(pot,0,.75,0,.631,.017,steel).rotation.x=P/2;ring(pot,0,.201,0,.604,.009,brass).rotation.x=P/2;
 for(let s of [-1,1])tube(pot,[[s*.599,.617,-.176],[s*.825,.652,-.121],[s*.847,.65,.107],[s*.601,.612,.177]],.051,teal);
 let stock=cylinder(pot,0,.595,0,.601,.041,soup),food=[];
 function carrot(g,x,y,z,r){let h=group(g,x,y,z);cylinder(h,0,0,0,r,.047,orange);cylinder(h,0,.026,0,r*.609,.003,0xf5a83e);for(let k=0;k<7;k++){let t=k*tau/7;bud(h,.072*cos(t)*r/.098,.024,.072*sin(t)*r/.098,.014,.004,.011,0xef9831)}batch(h);return h}
 function half(g,x,y,z){let h=group(g,x,y,z);egg(h,0,0,0,.13,.061,.177,0xfff1ca);egg(h,0,.052,.024,.087,.034,.094,0xf5b426);h.rotation.x=.22;return h}
 for(let i=0;i<10;i++){let t=i*2.4,r=.262+.189*rand(),x=r*cos(t),z=r*sin(t);
  if(i===1||i===4)food.push(half(eggs,x,.631,z));else if(i%2)food.push(carrot(vegetables,x,.637,z,.091));else {let g=group(vegetables,x,.638,z);food.push(g);for(let k=0;k<4;k++)leaf(g,0,0,0,.166,.099,1.446,t+k*1.499,greens)}}
 bowl.position.set(.966,-.864,.286);turn(bowl,[[.166,0],[.222,.009],[.217,.052],[.356,.117],[.493,.258],[.575,.469],[.558,.494],[.526,.474],[.441,.265],[.302,.146],[.166,.096],[0,.092]],china);
 for(let j=0;j<2;j++)ring(bowl,0,.398+.043*j,0,.549+.017*j,.009,teal).rotation.x=P/2;
 let portion=group(bowl);cylinder(portion,0,.265,0,.38,.03,soup);carrot(portion,-.109,.288,.034,.102);half(portion,.117,.299,-.016);for(let k=0;k<4;k++)leaf(portion,0,.29,-.147,.14,.066,1.411,tau*k/4,greens);
 let spoon=group(ladle);turn(spoon,[[.003,-.116],[.096,-.09],[.152,-.047],[.183,.014],[.191,.045],[.179,.051],[.143,-.021],[.081,-.068],[0,-.084]],steel);
 tube(spoon,[[.152,.009,0],[.287,.231,-.011],[.497,.817,-.153],[.54,.97,-.185]],.027,steel);rod(spoon,[.45,.672,-.112],[.574,1.046,-.206],.051,dark);
 let fill=group(spoon);cylinder(fill,0,.004,0,.162,.045,soup);carrot(fill,0,.049,0,.072);leaf(fill,-.069,.039,-.044,.131,.078,1.553,1.5,greens);
 let stream=group(ladle);cylinder(stream,0,-.5,0,.027,1,soup,.037);let spill=carrot(ladle,0,0,0,.079);
 return u=>{let lift=ease(u*3),move=ease(3*u-1),tilt=ease((u-.664)/.236),f=ease((u-.731)/.238);
  spoon.position.set(-.682+1.638*move,-.238+.439*lift-.129*move,.003+.251*move);spoon.rotation.z=1.15*tilt;
  fill.scale.setScalar(max(.003,1-f));portion.scale.setScalar(.006+.994*f);stock.position.y=.595-.034*lift;food.forEach((o,i)=>o.position.y=.634-.034*lift+.008*sin(9*u+i));
  stream.position.set(.953-.163*cos(1.15*tilt),spoon.position.y-.164*sin(1.15*tilt),.254);stream.scale.y=.592+.027*tilt-.116*f;stream.scale.x=stream.scale.z=.004+sin(f*P);stream.visible=f>.004&&f<.998;spill.visible=f>.116&&f<.93;spill.position.set(.873,.049-.623*f,.288);spill.rotation.x=4*f}
};
scenes[17]=function(){
 const plant=mark(group(set),'Thân và lá bí','Thân bí bò trên đất, các lá lớn nhận ánh sáng để tạo chất dinh dưỡng.'),flower=mark(group(set),'Hoa bí','Hoa là cơ quan sinh sản của cây. Hoa cái có thể phát triển thành quả sau khi được thụ phấn và thụ tinh.'),fruit=mark(group(set),'Quả bí','Bên trong quả có hạt. Ta dùng bí làm thức ăn.'),insect=mark(group(set),'Ong mật','Ong có sáu chân và hai đôi cánh. Chân giúp đậu, cánh giúp bay.'),wings=mark(group(set),'Cánh ong','Cánh mỏng đập nhanh khi ong bay từ nơi này sang nơi khác.');
 const {base,patch}=V157,grass=grain('#84923d',1),green=grain('#467435',1),stalk=grain('#66823e'),yellow=grain('#eca225',1),gold=grain('#e8b136',1),black=grain('#362a25',1);
 base(set,grain('#855f39',1));for(let j=0;j<78;j++)bud(set,3.055*rand()-1.527,-.846,1.574*rand()-.777,.136,.072,.121,j%2?grass:0x997747);batch(set);
 let vine=Array.from({length:28},(_,i)=>[-1.487+.109*i,-.716+.048*sin(i*.678),.051+.337*sin(i*.377)]);tube(plant,vine,.044,stalk,48);
 let blades=[];
 for(let i=0;i<7;i++){
  let p=vine[2+i*4],q=[p[0]+.111*cos(i),-.486+.152*sin(i),-.283+.153*sin(3*i)];tube(plant,[p,[(p[0]+q[0])*.5,q[1]-.126,q[2]+.051],q],.023,stalk);
  let o=group(plant,...q);o.rotation.y=i*2.4;blades.push(o);
  let at=(a,b)=>{let t=tau*a,r=b*(.293+.073*cos(5*t)+.009*sin(43*t));return [r*sin(t),.082*b-.031*b*b+.061*cos(5*t)*b,.157*b+r*cos(t)]};
  patch(o,61,15,at,green);for(let j=0;j<5;j++)tube(o,Array.from({length:8},(_,k)=>at(j/5,k/7)),.005,0x94ad50)
 }
 let pumpkin=group(fruit,-.862,-.417,.387);for(let j=0;j<12;j++){let a=j*tau/12;
  egg(pumpkin,.226*cos(a),0,.219*sin(a),.263,.372,.178,j%2?yellow:0xd78624).rotation.y=-a}
 tube(pumpkin,[[0,.284,0],[.044,.441,.018],[.145,.492,.026]],.054,stalk);
 let petalGroups=[];let center=[.657,.24,.105];
 tube(plant,[[.516,-.734,.15],[.619,-.359,.067],[.552,.073,.018],center],.044,stalk);
 egg(flower,.614,.125,.061,.11,.152,.108,0x547d36);
 let blossom=group(flower,...center);blossom.rotation.x=.431;
 for(let j=0;j<5;j++){let o=group(blossom);o.rotation.y=j*tau/5;let b=group(o);petalGroups.push(b);
  patch(b,28,25,(a,t)=>{let w=.036+.521*pow(sin(t*P*.891),.811);return [(a-.5)*w,.484*t+.024*cos(a*5*P)*t*t,.136*sin(t*P*.81)+.134*pow(t,3)+.106*abs(a-.5)]},j%2?gold:yellow);
  for(let m=-1;m<=1;m++)tube(b,[[0,.02,.018],[.103*m,.23,.15],[.146*m,.443,.223]],.004,0xffcc5e)}
 for(let j=0;j<8;j++){let x=.067*cos(j*2.4),z=.067*sin(j*2.4);rod(blossom,[0,.022,0],[x,.266,z],.009,0xe89a23);egg(blossom,x,.273,z,.026,.051,.024,0xf37912)}
 let fang=group(insect),veins=[],film=new T.MeshStandardMaterial({color:0xc8ece9,transparent:true,opacity:.611,depthWrite:false,side:T.DoubleSide,roughness:.281});
 egg(fang,0,0,0,.132,.112,.121,black);egg(fang,.153,-.008,0,.091,.087,.102,black);
 patch(fang,44,28,(a,b)=>[-.451+.387*b,.119*pow(sin(P*b),.613)*cos(a*tau),.116*pow(sin(P*b),.613)*sin(a*tau)],gold);
 for(let j of [.197,.397,.621,.844]){let r=.121*pow(sin(P*j),.613);rod(fang,[-.467+.387*j,0,0],[-.429+.387*j,0,0],r,black,r,24)}
 for(let s of [-1,1]){egg(fang,.174,.016,s*.081,.052,.061,.039,0x161f2a);tube(fang,[[.205,.029,s*.049],[.257,.127,s*.046],[.323,.144,s*.091]],.007,black);
  for(let j=0;j<3;j++){let x=-.063+j*.084;let k=group(fang,x,-.052,s*.053);tube(k,[[0,0,0],[(j-1)*.101,-.064,.102*s],[(j-1)*.128,-.169,.127*s]],.011,black);if(j===0)egg(k,-.103,-.101,.111*s,.026,.04,.021,0xffb625)}
  for(let j=0;j<2;j++){let o=group(wings,-.041-j*.048,.083,.049*s);veins.push([s,o]);o.rotation.y=-s*(.338+.548*j);o.scale.setScalar(1-.28*j);
   egg(o,0,0,s*.232,.118,.018,.244,film);for(let k of [-1,0,1])tube(o,[[0,.007,0],[.078*k,.014,.227*s],[.044*k,.009,.422*s]],.004,0x70694c)}
 }
 return u=>{let f=ease(u),k=ease(u*2);for(let o of [insect,wings]){o.position.set(-.887+1.543*f,.49+.144*sin(P*u)+.181*f,.417-.163*f);o.rotation.set(.181*sin(u*7),-.159-.087*cos(6*u),-.136*f)}
  for(let [s,o]of veins)o.rotation.x=-s*(.432+.657*sin(u*58)*(1-.84*ease(6*u-5)));petalGroups.forEach((o,i)=>o.rotation.x=.121+.656*k+.033*sin(u*7+i));blades.forEach((o,i)=>o.rotation.x=.357+.129*sin(i+u*8))}
};


const baTN=(()=>{
 function lathe(g,x,y,z,profile,m,n=44){return mesh(g,new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),n),m,x,y,z)}
 function base(x=0,r=1.06,h=1.13){let g=group(set,x,-1.071,-.104);for(let [y,t,l,m]of [[.043,1,.085,dark],[.089,.98,.019,brass],[.122,.947,.058,0x264c55]])cylinder(g,0,y,0,r*t,l,m,r*t,64).scale.z=.56;rod(g,[0,.135,-.209],[0,h,-.209],.028,steel);rod(g,[0,h,-.209],[0,h,.098],.027,brass);return g}
 function spindle(g,A,B,r,m){let a=group(g);V157.patch(a,26,18,(u,t)=>[r*sin(u*tau)*pow(sin(P*t),.63),t-.5,r*cos(u*tau)*pow(sin(P*t),.63)],m);
  for(let j=0;j<11;j++){let q=j*tau/11;tube(a,Array.from({length:12},(_,i)=>{let t=.026+.946*i/11,s=(r+.001)*pow(sin(P*t),.63);return [s*sin(q),t-.5,s*cos(q)]}),.003,0xe98569,17)}
  let move=(p,q,w=1)=>{let x=v(...p),y=v(...q),d=y.clone().sub(x);a.position.copy(x.lerp(y,.5));a.scale.set(w,d.length(),w);a.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())};move(A,B);return move}
 function path(g,pts,r,c,n=38){let curve=new T.CatmullRomCurve3(pts.map(a=>v(...a)));let o=mesh(g,new T.TubeGeometry(curve,n,r,9,false),c);return {curve,o}}
 function trail(g,pts,col,r=.038,n=5){let c=new T.CatmullRomCurve3(pts.map(p=>v(...p))),dots=Array.from({length:n},()=>egg(g,0,0,0,r,r,r,col));return (u,interval=.064)=>{dots.forEach((m,i)=>{let q=u-interval*i;m.visible=q>=0&&q<=1;m.position.copy(c.getPointAt(clamp(q)))})}}
 return {lathe,base,spindle,path,trail}
})();
scenes[18]=function(){
 const mouth=mark(group(set),'Miệng và thực quản','Răng nghiền nhỏ thức ăn. Thức ăn đã nuốt đi theo thực quản xuống dạ dày.'),stomach=mark(group(set),'Dạ dày','Dạ dày co bóp, trộn thức ăn với dịch tiêu hoá.'),smallB=mark(group(set),'Ruột non','Ruột non tiếp tục tiêu hoá và hấp thụ phần lớn chất dinh dưỡng.'),colon=mark(group(set),'Ruột già','Ruột già hấp thụ thêm nước. Chất cặn bã tạo thành phân và được thải qua hậu môn.'),glands=mark(group(set),'Gan, túi mật và tuỵ','Gan tạo mật, túi mật chứa mật. Tuỵ tiết dịch giúp tiêu hoá. Thức ăn không đi xuyên qua các cơ quan này.');
 baTN.base(0,1.054,1.292);
 const pale=grain('#d99880',1),coral=grain('#c67163',1),pink=mat(0xde8b7a,.5),purple=0xa54746,beige=0xffebc6;
 egg(mouth,-.062,1.034,0,.269,.126,.147,0x91383a);egg(mouth,-.064,.991,.106,.191,.046,.066,0xd16462);
 for(let k of [-1,1]){tube(mouth,Array.from({length:17},(_,i)=>{let t=P*i/16;return [-.062+.26*cos(t),1.04+k*(.066*sin(t)+.027*abs(sin(2*t))),.115+.023*sin(t)]}),.024,0xb4514d,26);for(let i=0;i<5;i++)rounded(mouth,-.061+k*(.019+.04*i),1.069-.012*i/5,.141,.031,.037,.013,.01,beige)}
 let es=[[-.069,.993,.008],[-.018,.856,-.026],[.009,.652,-.017],[.107,.459,.034],[.194,.389,.042]];tube(mouth,es,.064,pale);
 const shape=(g,a,arcs,z,m,r)=>{let s=new T.Shape();s.moveTo(...a);for(let q of arcs)s.bezierCurveTo(...q);s.closePath();return mesh(g,new T.ExtrudeGeometry(s,{depth:.086,bevelThickness:r,bevelSize:r*.666,bevelSegments:6,curveSegments:16}),m,0,0,z)};
 shape(stomach,[.13,.421],[[.306,.344,.252,.566,.474,.518],[.742,.469,.602,.086,.437,.038],[.239,-.056,.071,.198,-.054,.098],[-.114,.167,-.071,.256,.024,.26],[.266,.224,.191,.361,.13,.421]],.013,coral,.067);
 for(let i=0;i<5;i++)tube(stomach,[[.445+.023*i,.449-.027*i,.171],[.384+.027*i,.287-.022*i,.173],[.254+.047*i,.206-.018*i,.164]],.005,0xe4947a,17);
 shape(glands,[-.766,.342],[[-.745,.613,-.414,.637,-.167,.59],[-.011,.558,.068,.478,.137,.409],[.01,.263,-.328,.231,-.526,.123],[-.72,.022,-.806,.153,-.766,.342]],.019,grain('#8e3e32',1),.071);
 egg(glands,-.33,.184,.193,.047,.1,.041,0x69823d).rotation.z=-.49;
 tube(glands,[[-.306,.224,.154],[-.248,.19,.164],[-.162,.051,.094]],.014,0x778b41);
 for(let i=0;i<13;i++){let t=i/12;egg(glands,-.122+.629*t,.047+.116*t,.006,.099-.039*t,.056+.014*sin(23*t),.063,0xe6ae57)}
 const intestine=[[-.046,.152,.067],[-.209,.111,.062],[-.203,-.024,.057],[.227,-.095,.063],[.464,-.159,.068],[.293,-.224,.052],[-.369,-.165,.087],[-.487,-.249,.108],[-.31,-.31,.124],[.283,-.302,.105],[.446,-.356,.099],[.237,-.418,.125],[-.301,-.392,.139],[-.463,-.459,.111],[-.212,-.537,.092],[.388,-.502,.071],[.446,-.591,.077],[.142,-.647,.087],[-.321,-.622,.099],[-.584,-.536,.062]];
 tube(smallB,intestine,.059,pale,172);
 const large=[[-.61,-.562,.104],[-.656,-.374,.127],[-.652,-.158,.106],[-.604,.029,.167],[-.268,-.026,.196],[.103,-.055,.197],[.607,-.005,.185],[.664,-.2,.151],[.641,-.517,.112],[.536,-.693,.123],[.207,-.753,.14],[.063,-.732,.092],[0,-.837,.083],[0,-.914,.134]];
 let big=baTN.path(colon,large,.078,pink,116),coil=big.curve;
 for(let i=0;i<45;i++){let t=.011+i*.021,m=egg(colon,...coil.getPointAt(t).toArray(),.094,.079,.089,i%4?pink:0xd78070);m.quaternion.setFromUnitVectors(v(0,1,0),coil.getTangentAt(t))}
 tube(colon,[[-.609,-.569,.081],[-.626,-.684,.059],[-.74,-.729,.067]],.021,coral);batch(colon);
 let dye=mat(0xffdd64,.29);dye.emissive.setRGB(.313,.11,.008);let a=baTN.trail(mouth,[[-.066,1.03,.211],[-.038,.835,.061],[.018,.681,.061],[.174,.421,.183],[.409,.371,.2],[.345,.19,.206],[-.043,.152,.178]],dye,.036,3),b=baTN.trail(smallB,intestine.map(([x,y,z])=>[x,y,z+.071]),dye,.036,5),c=baTN.trail(colon,large.map(([x,y,z])=>[x,y,z+.101]),dye,.036,5);
 return u=>{a(u*3.874,.093);b((u-.264)*2.462,.018);c((u-.671)*3.038,.029);stomach.scale.set(1-.041*sin(P*u*8),1+.027*sin(P*u*8),1);smallB.scale.y=1+.011*sin(17*u)}
};
scenes[19]=function(){
 const bottom=mark(group(set,0,-.591,0),'Hàm dưới','Hàm dưới chuyển động khi nhai.'),upper=mark(group(set,0,.011,-.52),'Hàm trên','Hai hàm răng phối hợp để cắn và nghiền thức ăn.'),incisors=mark(group(bottom),'Răng cửa','Răng cửa ở phía trước, có cạnh để cắn thức ăn.'),molars=mark(group(bottom),'Răng hàm','Răng hàm có mặt nhai rộng với các múi nhỏ để nghiền thức ăn.'),food=mark(group(set,-.816,-.176,.028),'Miếng thức ăn','Hãy ăn chậm và nhai kĩ trước khi nuốt.');
 let ivory=mat(0xfff1d5,.306),gum=grain('#c16060',1),chew=0xe68c34;
 let plinth=group(set,0,-1.011,0);rounded(plinth,0,.009,0,2.813,1.848,.112,.229,dark).rotation.x=-P/2;rounded(plinth,0,.084,0,2.69,1.73,.045,.226,0x204e58).rotation.x=-P/2;
 for(let k of [-1,1]){let g=k===1?upper:bottom;let z0=k===1?.52:0;
  let offset=k===1?.42:-.121;
  let gumline=t=>[1.01*sin(t),offset+.036*cos(2*t),z0-.758+1.442*cos(t)];
  tube(g,Array.from({length:33},(_,i)=>gumline(-1.51+i*3.02/32)),.227,gum,70);
  for(let j=0;j<14;j++){let t=(j-6.5)*.213,h=abs(j-6.5);let[x,y,z]=gumline(t);
   let p=group(k===1?upper:h<2.1?incisors:h>3?molars:bottom,x,y-.224*k,z);
   p.rotation.y=t;p.rotation.z=k>0?P:0;
   if(h>3){rounded(p,0,.037,0,.246,.214,.247,.068,ivory);for(let s of [-1,1])for(let a of [-1,1])egg(p,.061*s,.134,a*.062,.077,.061,.082,ivory)}
   else if(h<2)rounded(p,0,.058,0,.176,.271,.119,.048,ivory);
   else{egg(p,0,.047,0,.11,.164,.089,ivory);egg(p,0,.166,0,.059,.068,.067,ivory)}
  }
 }
 for(let k of [-1,1]){rod(set,[k*.926,-.87,-.698],[k*.926,.498,-.698],.054,steel);cylinder(set,k*.932,.421,-.66,.107,.199,brass).rotation.z=P/2}
 let bits=[];for(let j=0;j<17;j++){let q=j*2.4;let p=egg(food,0,0,0,.072,.054,.059,j%2?chew:0xf1b84f);bits.push([p,q])}
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2),contact=.5-.5*cos(u*5*P);
  bottom.rotation.x=.221*(1-contact);bottom.position.set(0,-.521+.159*contact,.024*sin(u*P*5));food.position.set(-.257-.637*a,-.249+.11*contact,-.001+.663*(1-a));food.rotation.y=.189*b;
  for(let [m,q]of bits){m.position.set(.097*sin(q)*(1+.476*b),.031*cos(3.23*q)*(1-c),.133*cos(q)*(1+.613*c));m.scale.set(.076-.032*c,.065-.031*contact-.016*c,.066-.025*b)}}
};

scenes[20]=function(){
 const heart=mark(group(set,-.697,-.054,.013),'Tim','Tim co bóp, đẩy máu vào động mạch. Hình dạng bên ngoài được giản lược.'),art=mark(group(set),'Động mạch','Động mạch đưa máu rời tim. Hình chỉ minh hoạ đường tới một vùng mô của cơ thể.'),cap=mark(group(set),'Mao mạch','Mạch rất nhỏ nối đường động mạch với đường tĩnh mạch. Tại đây diễn ra trao đổi với các tế bào.'),vein=mark(group(set),'Tĩnh mạch','Tĩnh mạch đưa máu trở về tim.'),signal=mark(group(set),'Dấu chỉ chiều','Những điểm sáng mô tả chiều đi của máu. Máu thật có màu đỏ.');
 baTN.base(-.701,.86,1.025);baTN.base(.946,.68,.902);
 let muscle=grain('#983b34',1),outer=grain('#b55043',1),red=mat(0xcb4335,.42),deep=mat(0x782d41,.44),tissue=grain('#c88c74',1),gold=0xe8a85d;
 V157.patch(heart,68,42,(a,b)=>{let t=tau*a,y=cos(P*b),r=pow(max(0,sin(P*b)),.783)*(.527+.138*y);return [.206*b*b-.066*y+r*cos(t),-.086+.629*y-.109*b*cos(t),.745*r*sin(t)]},muscle);
 egg(heart,-.289,.146,.096,.274,.293,.237,outer);egg(heart,.289,.198,-.017,.225,.231,.227,outer);
 V157.patch(heart,41,31,(a,b)=>{let t=a*tau,s=sin(b*P);return [-.185+.335*b+.324*s*cos(t),.229-.808*b+.059*s*cos(t),.259+.169*s*sin(t)-.152*b*b]},outer);
 tube(heart,[[.184,-.643,.198],[.221,-.418,.332],[.183,-.191,.383],[.133,.028,.368],[.257,.189,.183]],.024,gold,38);
 for(let i=0;i<8;i++){
  let h=.079*i,t=.08*i+.092;let p=[[.169,-.494+h,.302+.063*sin(4*h)],[.057-.041*sin(i),-.431+h,.341+.06*sin(4*h)],[-.193,-.347+h,.382-.199*abs(.3-h)]];
  if(i%2)p[2]=[.371,-.382+h,.207];tube(heart,p,.009+i%3*.003,i%2?0x79343a:0xe39b65,19)
 }
 let out=[[-.704,.083,.224],[-.765,.414,.112],[-.701,.689,.079],[-.516,.808,.044],[-.278,.751,.062],[-.121,.567,.089],[.202,.523,.098],[.64,.519,.052],[.968,.379,.064]];
 baTN.path(art,out,.075,red,75);
 for(let i=0;i<3;i++)tube(art,[out[2+i],[out[2+i][0]+.007,.865,.048],[out[2+i][0]+.06,.99-.061*i,.034]],.039,red);
 tube(heart,[[-.184,.014,.266],[-.089,.366,.289],[.149,.459,.211],[.481,.427,.068]],.084,deep);tube(heart,[[.035,.378,.256],[-.273,.388,.102],[-.512,.409,.028]],.065,deep);
 tube(heart,[[-.336,.176,.024],[-.413,.324,.042],[-.421,.711,.041]],.079,deep);
 let back=[[.997,-.396,.051],[.722,-.524,.073],[.146,-.669,.078],[-.203,-.807,.111],[-.812,-.818,.092],[-1.189,-.633,.071],[-1.149,-.302,.058],[-1.068,.063,.105]];
 baTN.path(vein,back,.068,deep,78);
 let routes=[];for(let j=-3;j<=3;j++){
  let pts=Array.from({length:19},(_,i)=>{let t=i/18,q=t*P;return [.984+.017*t+.173*j*sin(q)+.047*sin(5*q+j)*sin(q),.381-.779*t,.059+.076*sin(j*2+t*P)]});
  tube(cap,pts.slice(0,10),.017,red,24);tube(cap,pts.slice(9),.017,deep,24);
  if(j!==3)for(let i of [4,9,14]){let[x,y,z]=pts[i];tube(cap,[[x,y,z],[x+.079,y+.022,z],[x+.161,y,z-.015]],.011,0x9c4140,8)}
  if(j%2===0)routes.push(baTN.trail(signal,pts.map(([x,y,z])=>[x,y,z+.028]),0xffc969,.03,4))
 }
 for(let i=0;i<51;i++){let a=i*2.4,r=sqrt(i/51);let x=.991+.594*r*cos(a),y=.352*r*sin(a);egg(cap,x,y,-.039,.069,.047,.027,tissue);bud(cap,x+.011,y,-.017,.021,.016,.013,0x975555)}batch(cap);
 let A=baTN.trail(signal,out.map(([x,y,z])=>[x,y,z+.089]),0xffde7d,.038,5),B=baTN.trail(signal,back.map(([x,y,z])=>[x,y,z+.083]),0xffde7d,.038,5);
 return u=>{let p=pow(.5+.5*sin(8*u*P),3);heart.scale.set(1-.057*p,1-.061*p,1-.039*p);A(.012+3*u,.034);routes.forEach((m,i)=>m(3*u-.968+.024*i,.056));B(3*u-2,.032)}
};
scenes[21]=function(){
 const shoe=mark(group(set,-.217,-.784,-.062),'Thân giày','Chọn giày vừa chân, không bó chặt bàn chân.'),sole=mark(group(set,-.217,-.783,-.062),'Đế giày','Mặt đế có rãnh giúp tăng độ bám.'),cord=mark(group(set,-.217,-.784,-.062),'Dây giày','Nới dây khi giày bó chặt. Buộc gọn lại trước khi đi.'),ball=mark(group(set,1.043,-.367,-.369),'Bóng tập','Chơi thể thao vừa sức, xen kẽ nghỉ ngơi.');
 V157.base(set,grain('#789a78',1),-.91,1.98);let navy=grain('#164c5b',1),meshM=grain('#3b8285',1),cream=0xf3dfbf,gold=0xe49331;
 let F=(t,a)=>{let x=-1.246+2.407*t,w=pow(sin(P*t),.315)*(.427+.104*t+.073*cos(3*t*P)),h=(.417+.296*(1-t)+.136*cos(P*(t-.269)*1.51))*(1-.264*t);
  return[x,.013+h*pow(max(0,sin(a*P)),.727)*pow(sin(t*P),.168),w*cos(a*P)]};
 V157.patch(shoe,64,42,F,meshM);
 V157.patch(sole,58,26,(t,a)=>{let[x,y,z]=F(t,a);return[x,-.061+.061*cos(t*P*2),z*1.037]},cream);
 for(let s of [-1,1]){
  for(let [y,r,m]of [[-.034,.069,cream],[-.098,.029,navy],[.065,.021,gold]])tube(sole,Array.from({length:47},(_,i)=>{let t=i/46,[x,h,z]=F(t,s>0?0:1);return[x,y+.042*cos(t*tau),z]}),r,m,64);
  for(let j=0;j<3;j++){let coords=Array.from({length:9},(_,i)=>{let t=.19+.061*j+.129*i/8,[x,y,z]=F(t,s>0?.03+.236*i/8:.97-.236*i/8);return [x,y+.017,z+.018*s]});tube(shoe,coords,.023,cream)}
 }
 for(let j=0;j<21;j++){let t=(j+.5)/21,w=abs(F(t,0)[2]);rounded(sole,-1.246+2.407*t,-.109+.054*cos(t*tau),0,.075,.053,1.92*w,.019,navy)}
 let throat=group(shoe,-.761,.53,0);throat.rotation.z=.116;egg(throat,0,0,0,.396,.177,.321,navy);
 let collar=ring(throat,0,.137,0,.299,.056,gold);collar.rotation.x=P/2;collar.scale.set(1.23,.774,1);egg(throat,0,.131,0,.338,.039,.206,0x182632);
 let loops=[];for(let s of [-1,1])for(let j=0;j<5;j++){
  let t=.344+.071*j,z=s>0?.355:.645,v0=F(t,z),v1=F(t+.063,1-z);
  let a=ring(shoe,v0[0],v0[1]+.011,v0[2],.036,.009,brass);a.rotation.x=-P/2;
  let curve=baTN.path(cord,[[v0[0],v0[1]+.015,v0[2]],[(v0[0]+v1[0])*.5,F(t+.031,.5)[1]+.047,0],[v1[0],v1[1]+.01,v1[2]]],.018,cream,16);loops.push(curve.o)
 }
 let bow=group(cord,-.413,.791,0);
 for(let s of [-1,1]){
  tube(bow,[[0,0,0],[-.072,.057,.167*s],[.027,.081,.318*s],[.106,.024,.179*s],[0,0,0]],.019,cream);tube(bow,[[0,0,0],[.064,.054,.112*s],[.241,-.057,.149*s]],.019,cream)
 }
 egg(bow,0,0,0,.068,.053,.055,cream);
 egg(ball,0,0,0,.528,.528,.528,grain('#c9652d',1));
 for(let j=0;j<3;j++)ring(ball,0,0,0,.528,.009,0x442d22).rotation.y=j*P/3;
 ring(ball,0,0,0,.528,.011,0x442d22).rotation.x=P/2;
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);shoe.scale.z=.894+.106*a;cord.scale.z=.865+.151*a-.016*b;bow.scale.set(.084+.916*b,.358+.642*b,.1+.9*b);bow.position.y=.744+.061*a;ball.position.set(1.041+.121*c,-.348,-.371+.542*c);ball.rotation.z=-.843*c;ball.rotation.x=1.55*c}
};

scenes[22]=function(){
 const brain=mark(group(set,-.379,.542,-.013),'Não','Não nằm trong hộp sọ, điều khiển suy nghĩ và nhiều hoạt động của cơ thể.'),cord=mark(group(set,-.378,-.037,0),'Tuỷ sống','Tuỷ sống nằm trong cột sống. Nhiều tín hiệu đi qua tuỷ sống giữa não và cơ thể.'),nerves=mark(group(set),'Dây thần kinh','Các dây thần kinh truyền tín hiệu đến và đi từ não, tuỷ sống.'),muscle=mark(group(set,1.084,-.318,.173),'Cơ nhận tín hiệu','Trong ví dụ này, não điều khiển một cử động có chủ ý.'),flow=mark(group(set),'Tín hiệu điều khiển','Những chấm sáng chỉ thứ tự truyền tín hiệu, không phải các hạt thật.');
 baTN.base(-.378,1.144,.967);
 let rose=grain('#d99588',1),ridge=mat(0xe4a597,.56),pale=mat(0xf4d898,.45),rust=mat(0xad584d,.61);
 for(let s of [-1,1]){
  let p=group(brain,s*.264,.119,0);p.rotation.z=-s*.079;
  let F=(q,t)=>{let x=cos(q)*sin(t),y=cos(t),z=sin(q)*sin(t),r=1+.026*sin(16*x+5*cos(7*y))+.021*cos(21*z+7*x)*sin(12*y);return [.364*x*r,.412*y*r-.086*pow(max(0,s*x),2),.49*z*r]};
  V157.patch(p,84,56,(a,b)=>F(a*tau,b*P),rose);
  for(let j=0;j<11;j++){let q=j*tau/11;
   tube(p,Array.from({length:36},(_,i)=>{let t=.208+i*.077;return F(q+(.123+.022*j)*sin(9*t+j)+.061*cos(17*t+j*3.32),t)}),.029+.009*sin(j*2),j%3?ridge:0xd99182,52)}
  for(let j=0;j<9;j++){let z=j*.064-.287;let lob=egg(brain,s*.216,-.213,z,.231-.56*z*z,.131-.207*z*z,.062,rust);lob.rotation.z=s*.169}
  for(let j=0;j<8;j++)tube(brain,[[.02*s,-.177+j*.017,.244],[.192*s,-.211+j*.015,.301],[.376*s,-.222+j*.017,.197]],.011,0xd1907c)
 }
 tube(cord,[[0,.488,.042],[0,.259,.016],[0,.008,.008],[.006,-.264,-.016],[0,-.724,.04]],.058,pale);
 egg(cord,0,.341,.062,.123,.217,.135,0xeeb48c);
 for(let j=0;j<9;j++)for(let k of [-1,1]){
  let y=.155-.097*j,h=.454+.226*sin(j*.773+.363),x=-.378;
  let pts=[[x,y,0],[x+.124*k,y-.043,.002],[x+k*.209,y+.015,.033],[x+k*h,y-.114,.044]];
  tube(nerves,pts,.014,pale);for(let t of [-1,1])tube(nerves,[pts[3],[x+k*(h+.106),y-.141+.076*t,.056],[x+k*(h+.175),y-.183+.102*t,.042]],.007,0xe9c67a,11)
 }
 let course=[[-.093,.795,.476],[-.236,.547,.457],[-.356,.325,.343],[-.378,.146,.136],[-.378,-.223,.09],[-.243,-.237,.087],[.178,-.236,.087],[.561,-.28,.145],[.987,-.267,.185]];
 tube(nerves,course.slice(4),.027,0xdbac4e,42);let lightUp=baTN.trail(flow,course.map(([x,y,z])=>[x,y,z+.058]),0xffed66,.043,4);
 let tissue=baTN.spindle(muscle,[-.136,.519,0],[.112,-.528,0],.209,grain('#ac392e',1));
 for(let k of [-1,1])rod(muscle,[-.134*k,.519*k,0],[-.144*k,.599*k,0],.041,0xffeacc);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);lightUp(.072+.39*a+.346*b+.191*c,.049);tissue([-.136,.519,0],[.112,-.528+.211*c,0],1+.305*c);muscle.children[1].position.y=-.559+.211*c}
};
scenes[23]=function(){
 const room=mark(group(set),'Phòng ngủ','Một góc nghỉ ngơi yên tĩnh gợi thời gian dành cho giấc ngủ.'),clock=mark(group(set,-1.221,-.201,.002),'Đồng hồ','Giờ trên đồng hồ là ví dụ để tập xây dựng thời gian biểu.'),game=mark(group(set,-1.229,-.786,.566),'Máy chơi trò chơi','Dừng chơi đúng giờ để có thời gian nghỉ và ngủ.'),bed=mark(group(set,.412,-.859,.063),'Giường ngủ','Ngủ đủ giúp em tỉnh táo khi học.'),lamp=mark(group(set,-.842,-.381,-.366),'Đèn ngủ','Khi đến giờ ngủ, em cất trò chơi và giảm ánh sáng.');
 V157.base(room,grain('#9b6c4c'),-.91,1.987);
 const cloth=grain('#277586',1),linen=grain('#f3ddb6',1),darkBlue=mat(0x25385c,.47),orange=0xc5682b;
 for(let k of [-1,1]){rounded(bed,k*1.018,k>0?.498:.313,0,.107,k>0?.996:.624,1.393,.043,wood);for(let z of [-.646,.646])egg(bed,k*1.023,k>0?1.023:.653,z,.074,.078,.073,brass)}
 rounded(bed,0,.193,0,2.109,.234,1.353,.067,dark);rounded(bed,0,.383,0,1.936,.247,1.324,.093,linen);
 for(let k of [-1,1])egg(bed,.695,.579,.299*k,.297,.143,.324,linen).rotation.z=.26;
 let blanket=group(bed,-.979,.549,.005);
 V157.patch(blanket,48,44,(u,t)=>{let z=(2*t-1)*.777;return [1.47*u,.019+.029*sin(5*u+14*t)-.333*pow(abs(z/.777),12),z]},cloth);
 for(let j=0;j<9;j++)tube(blanket,Array.from({length:25},(_,i)=>{let u=.083+.1*j,t=i/24,z=(2*t-1)*.777;return[1.47*u,.024+.029*sin(5*u+14*t)-.333*pow(abs(z/.777),12),z]}),.007,j%3?0x83bbad:0xf4b953,29);
 rounded(room,-1.147,-.639,-.196,.897,.46,.72,.069,wood);rounded(room,-1.147,-.389,-.196,.952,.067,.767,.028,light);
 for(let j=0;j<2;j++){rounded(room,-1.15,-.534-.184*j,.18,.787,.141,.039,.027,dark);egg(room,-1.148,-.536-.184*j,.217,.041,.042,.037,brass)}
 cylinder(clock,0,.081,0,.258,.137,orange).rotation.x=P/2;cylinder(clock,0,.081,.077,.219,.027,linen).rotation.x=P/2;
 for(let j=0;j<12;j++){let q=j*P/6;box(clock,.18*sin(q),.081+.18*cos(q),.091,.012,.032,.009,darkBlue).rotation.z=-q}
 let short=group(clock,0,.081,.093),long=group(clock,0,.081,.095);box(short,0,.057,0,.019,.123,.01,darkBlue);box(long,0,.076,0,.01,.159,.012,darkBlue);
 for(let k of [-1,1]){egg(clock,k*.162,.328,0,.127,.064,.077,orange).rotation.z=-k*.409;rod(clock,[.115*k,-.082,0],[.199*k,-.161,0],.021,brass)}
 cylinder(lamp,0,.059,0,.169,.06,brass);cylinder(lamp,0,.428,0,.035,.714,brass);let shadeM=grain('#e9b462',1);
 cylinder(lamp,0,.856,0,.321,.355,shadeM,.18);ring(lamp,0,.681,0,.32,.014,brass).rotation.x=P/2;
 let glowLight=new T.PointLight(0xffb048,.46,2);lamp.add(glowLight);glowLight.position.y=.594;
 game.rotation.x=-1.147;rounded(game,0,0,0,.724,.374,.104,.077,darkBlue);let face=mat(0x298199,.34).clone();rounded(game,0,0,.061,.409,.296,.013,.042,face);let icons=group(game);
 for(let j=0;j<9;j++){let h=.018+.014*(j%4);box(icons,-.16+.039*j,-.067+h*.5,.081,.032,h,.009,j%2?0xf1a524:0x7ab094)}
 for(let k of [-1,1])cylinder(game,.286*k,0,.071,.055,.031,k>0?orange:0x76b9c2).rotation.x=P/2;
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);short.rotation.z=-P*(8+u)/6;long.rotation.z=-tau*u;face.color.setRGB(.015+.04*(1-a),.025+.38*(1-a),.04+.466*(1-a));icons.visible=a<.85;game.position.x=-1.179-.097*a;blanket.scale.x=.635+.365*b;shadeM.emissive.setRGB(.743*(1-c),.411*(1-c),.062*(1-c));glowLight.intensity=.493*(1-c)}
};

scenes[24]=function(){
 const books=mark(group(set,-1.277,-.872,-.161),'Góc đọc sách','Đọc sách có nguồn rõ ràng. Ghi tên sách và trang có thông tin em sử dụng.'),mic=mark(group(set,1.283,-.865,.06),'Mi-crô phỏng vấn','Hỏi thầy cô, nhân viên y tế hoặc bố mẹ. Chỉ ghi âm khi người trả lời đồng ý.'),card=mark(group(set,-.043,-.659,.226),'Phiếu ghi chép','Ghi tên hoạt động, tác hại, cách phòng tránh và nguồn tin.'),stand=mark(group(set,0,-.88,0),'Kẹp phiếu','Sắp xếp phiếu giúp em đối chiếu thông tin trước khi trình bày.');
 V157.base(set,grain('#b68546'),-.91,1.503);
 const green=grain('#25665c',1),blue=grain('#2b4563',1),ivory=grain('#ffe9b3',1),gold=0xf4ca77,ink=mat(0x183a47,.26,.38);
 for(let j=0;j<4;j++){let h=[1.365,1.224,1.553,1.175][j],w=.158,g=group(books,-.273+j*.182,h/2,0);let m=[blue,0xb45a35,green,0xbb8533][j];
  box(g,0,0,-.023,w*.89,h-.049,.548,ivory);for(let k of [-1,1])rounded(g,w*.486*k,0,0,.029,h,.658,.014,m);cylinder(g,0,0,.293,w*.58,h,m);
  for(let y of [-h*.401,-h*.359,h*.33,h*.377])cylinder(g,0,y,.293,.094,.021,gold);
  for(let i=-1;i<=1;i++)box(g,0,.069*i,.384,.089,.018,.006,0xf2d694)}
 cylinder(mic,0,.051,0,.323,.102,ink);cylinder(mic,0,.113,0,.199,.046,brass);cylinder(mic,0,.374,0,.039,.529,steel);
 let holder=group(mic,0,.922,0);tube(mic,[[-.264,.937,0],[-.254,.657,0],[0,.557,0],[.254,.657,0],[.264,.937,0]],.027,brass);
 for(let k of [-1,1])rod(mic,[k*.18,.931,0],[k*.31,.931,0],.053,ink);
 rounded(holder,0,.089,0,.402,.709,.318,.175,ink);
 for(let i=0;i<10;i++)rounded(holder,0,.054+i*.037,.169,.318-.004*i,.013,.022,.006,steel);
 let rec=mat(0xca3d27,.3).clone();egg(holder,0,-.113,.17,.028,.028,.018,rec);
 rounded(stand,0,.084,.228,1.791,.145,.522,.039,dark);rounded(stand,0,.161,.291,1.74,.069,.112,.019,brass);
 rounded(card,0,.666,0,1.656,1.373,.059,.054,green);rounded(card,0,.666,.044,1.574,1.288,.026,.037,ivory);
 rounded(card,0,1.316,.074,.463,.114,.061,.034,brass);egg(card,0,1.319,.113,.027,.027,.012,steel);
 const labels=[];
 for(let [j,t]of ['Chơi điện tử quá lâu','Dễ ngủ muộn','Dừng chơi đúng giờ','Theo lời cô giáo'].entries()){
  let a=group(card,0,1.087-j*.259,.074);let b=badge(a,0,0,.004,1.389,.199,t,j===0?'#a33523':'#1b4854','#ffedc6',.668);labels.push(a);box(card,0,.961-j*.259,.072,1.398,.006,.004,0xc5a36a)
 }
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);holder.rotation.x=.513*a-.413*c;rec.emissive.setRGB(.825*(a-c),.047,0);card.rotation.x=-.124+.085*c;
  labels.forEach((x,i)=>{x.scale.x=.002+.998*[1,a,b,c][i];x.visible=i===0||x.scale.x>.015});books.rotation.y=.086*(1-b)}
};
scenes[25]=function(){
 const lunch=mark(group(set,-.652,-.86,.011),'Hộp bữa phụ','Chọn thức ăn sạch và đa dạng. Ăn đúng bữa và nhai kĩ.'),pear=mark(group(set),'Quả lê','Trái cây sạch là một lựa chọn cho bữa phụ.'),water=mark(group(set),'Nước uống','Nước sạch giúp em bổ sung nước cho cơ thể.'),snack=mark(group(set,1.134,-.876,-.321),'Khoai chiên','Món chiên nhiều dầu, muối là món cần hạn chế.'),soda=mark(group(set,1.292,-.876,.412),'Nước ngọt','Không nên thường xuyên dùng nước ngọt thay nước uống sạch.'),lid=group(lunch,0,.36,-.608);
 V157.base(set,grain('#b98a56'),-.91,2.036);let teal=mat(0x226e6a,.34),ice=mat(0xc6dace,.34),gold=mat(0xe69b3b,.4),lightBlue=mat(0x5f9dba,.24,.16);
 rounded(lunch,0,.042,0,1.807,1.264,.075,.122,teal).rotation.x=-P/2;
 for(let k of [-1,1]){rounded(lunch,0,.214,.582*k,1.794,.318,.097,.051,teal);rounded(lunch,.847*k,.214,0,.099,.318,1.137,.046,teal)}
 box(lunch,.084,.209,0,.048,.269,1.102,ice);
 rounded(lid,0,.03,.611,1.82,1.256,.079,.107,ice).rotation.x=-P/2;
 rounded(lid,0,-.019,.611,1.581,1.049,.039,.089,teal).rotation.x=-P/2;
 for(let k of [-1,1])rounded(lid,.509*k,.041,1.261,.369,.092,.047,.026,gold);
 let fruit=grain('#b7b044',1);V157.patch(pear,47,28,(a,b)=>{let t=b*P,r=.346*sin(t)*(1-.37*cos(t)+.067*sin(4*t));return[r*cos(a*tau),.441*cos(t),r*sin(a*tau)]},fruit);
 tube(pear,[[0,.417,0],[.025,.539,.009],[.085,.6,0]],.022,dark);leaf(pear,.025,.469,.002,.27,.178,1.004,1.492,0x568638);
 for(let j=0;j<38;j++){let q=j*2.4,b=.27+.594*rand(),t=b*P,r=.346*sin(t)*(1-.37*cos(t)+.067*sin(4*t));bud(pear,r*cos(q),.44*cos(t),r*sin(q),.007,.008,.007,0x977d35)}batch(pear);
 baTN.lathe(water,0,0,0,[[0,.001],[.173,.001],[.213,.058],[.212,.647],[.139,.73],[.142,.862]],lightBlue);
 cylinder(water,0,.864,0,.159,.106,teal);ring(water,0,.947,0,.088,.016,teal);
 for(let y of [.118,.568,.611])ring(water,0,y,0,.212,.01,ice).rotation.x=P/2;
 let drop=new T.Shape();drop.moveTo(0,.501);drop.bezierCurveTo(-.033,.435,-.199,.309,0,.258);drop.bezierCurveTo(.199,.309,.033,.435,0,.501);mesh(water,new T.ShapeGeometry(drop),ice,0,0,.22);
 baTN.lathe(snack,0,0,0,[[0,0],[.211,.014],[.316,.478],[.299,.483],[.184,.084],[0,.063]],0xb4462b,30);ring(snack,0,.416,0,.306,.016,0xffd278).rotation.x=P/2;
 for(let j=0;j<21;j++){let q=j*2.4,r=.212*sqrt(j/21);let stick=rounded(snack,r*cos(q),.509+rand()*.076,r*sin(q),.069,.463+rand()*.216,.069,.017,j%2?0xe29327:0xedb640);stick.rotation.set(.367*sin(q),q,.271*cos(q))}
 baTN.lathe(soda,0,0,0,[[.01,.001],[.161,.001],[.207,.059],[.208,.616],[.173,.681],[.17,.704]],0xb04b38);
 for(let y of [.011,.701])ring(soda,0,y,0,.169,.016,steel).rotation.x=P/2;cylinder(soda,0,.697,0,.164,.018,steel);
 let tab=ring(soda,.017,.714,0,.064,.013,brass);tab.rotation.x=P/2;tab.scale.x=.567;
 for(let j=0;j<3;j++)tube(soda,Array.from({length:38},(_,i)=>{let t=tau*i/37;return [.211*sin(t),.245+.084*j+.059*sin(2*t),.211*cos(t)]}),.013,j%2?0xeec74c:0xf5deb0,47);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);lid.rotation.x=-1.662*a;
  pear.position.set(.448-1.447*b,-.398+.147*b+.808*sin(P*b),-.246+.277*b);pear.rotation.z=.032+.226*b;water.position.set(.649-.846*c,-.875+.118*c+.813*sin(P*c),.517-.468*c);water.rotation.y=-.641+.679*c}
};


scenes[26]=function(){
 let base=mark(group(set,0,-.649,0),'La bàn','Đặt la bàn nằm ngang, tránh xa vật sắt và nam châm. Đợi kim ổn định rồi đọc hướng theo mặt số.');
 let rim=mat(0xab7337,.3,.56);cylinder(base,0,-.191,0,1.107,.366,rim,1.065,96);
 for(let r of [1.067,1.018,.965])ring(base,0,.028,0,r,.031,rim).rotation.x=P/2;
 cylinder(base,0,-.016,0,.974,.072,0xf4e8c4,.974,96);
 let compass=texture((a,n)=>{
  a.fillStyle='#fff4d6';a.fillRect(0,0,n,n);a.translate(n*.5,n*.5);
  for(let j=0;j<120;j++){a.save();a.rotate(tau*j/120);a.fillStyle=j%30?'#47331e':'#ac331b';a.fillRect(-1.5,-n*.488,3,j%5===0?32:14);a.restore()}
  for(let i=0;i<8;i++){a.save();a.rotate(tau*i/8);a.fillStyle=i%2?'#cbb581':'#877649';a.beginPath();a.moveTo(0,-n*(i%2?.254:.344));a.lineTo(-n*.043,0);a.lineTo(0,n*.048);a.fill();a.fillStyle=i%2?'#f3d796':'#dac380';a.beginPath();a.moveTo(0,-n*(i%2?.254:.344));a.lineTo(n*.045,0);a.lineTo(0,n*.048);a.fill();a.restore()}
  a.font='bold 92px Arial';a.textAlign='center';a.textBaseline='middle';for(let i=0;i<4;i++){a.fillStyle=i===0?'#a42e1d':'#173e42';a.fillText('NESW'[i],n*.382*sin(P*i/2),-n*.382*cos(P*i/2))}
 },896);
 let plate=mesh(base,new T.CircleGeometry(.973,112),compass,0,.029,0);plate.rotation.x=-P/2;
 let needle=mark(group(base,0,.079,0),'Đầu kim đỏ','Đầu đỏ của kim đã ổn định chỉ hướng bắc từ. Trong bài tập ta coi đây là hướng bắc.');
 for(let k of [-1,1]){
  let c=k<0?0xba321e:0x244957,r=group(needle);if(k>0)r.rotation.y=P;
  V157.patch(r,2,2,(a,b)=>[(a-.5)*.222*(1-b),.035*(1-abs(a*2-1))*(1-b),-.663*b],c)
 }
 cylinder(needle,0,.043,0,.071,.083,brass);egg(needle,0,.104,0,.071,.054,.071,rim);
 let sun=mark(group(set),'Mặt Trời','Mặt Trời thường mọc về phía đông và lặn về phía tây. Quan sát hình, không nhìn trực tiếp vào Mặt Trời.');
 egg(sun,0,0,0,.205,.205,.205,new T.MeshBasicMaterial({color:0xffbe34}));for(let i=0;i<14;i++){let a=i*tau/14;rod(sun,[.231*cos(a),.231*sin(a),0],[.304*cos(a),.304*sin(a),0],.014,0xd88b19)}
 for(let j of [-1,1]){let g=mark(group(set,j*1.429,-.763,-.125),j===1?'Phía đông':'Phía tây',j===1?'Chữ E là hướng đông. Khi quay mặt về hướng bắc, phía đông ở tay phải.':'Chữ W là hướng tây. Khi quay mặt về hướng bắc, phía tây ở tay trái.');
  box(g,0,0,0,.599,.276,.067,wood);cylinder(g,0,-.183,0,.034,.242,wood);badge(g,0,0,.046,.579,.25,j<0?'TÂY':'ĐÔNG','#fff2d8','#24534b',.805).rotation.x=-.02;
  cylinder(g,0,-.279,0,.137,.07,dark)}
 return u=>{let a=P*u;sun.position.set(1.429*cos(a),-.162+.922*sin(a),-.564-.158*sin(a));needle.rotation.y=.28*Math.exp(-12*u)*cos(34*u)}
};
function atlas164(g,id,r,lit=false){
 let image=window.astro[id],map=new T.Texture(image);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6;
 if(image.complete)map.needsUpdate=true;else image.addEventListener('load',()=>map.needsUpdate=true);
 let material=lit?new T.ShaderMaterial({uniforms:{skin:{value:map},sun:{value:v(1,0,0)}},vertexShader:'varying vec2 vuv; varying vec3 n; void main(){vuv=uv;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D skin; uniform vec3 sun; varying vec2 vuv; varying vec3 n; void main(){float q=dot(normalize(n),normalize(sun));float s=.055+max(0.,q)*.61+.47*smoothstep(-.065,.085,q);gl_FragColor=vec4(texture2D(skin,vuv).rgb*s,1.);\\n#include <colorspace_fragment>\\n}'.replaceAll('\\n','\n')}):new T.MeshStandardMaterial({map,roughness:.81});
 const globe=mesh(g,new T.SphereGeometry(r,112,72),material);
 if(id==='earth_daymap'){
  let outer=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.FrontSide,blending:T.AdditiveBlending,vertexShader:'varying float a;void main(){vec3 N=normalize(normalMatrix*normal);a=pow(1.-max(0.,N.z),4.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.26,.65,1.,a*.73);}'});
  mesh(g,new T.SphereGeometry(r*1.012,92,60),outer).castShadow=false
 }
 return globe
}
scenes[27]=function(){
 let globe=group(set);globe.rotation.z=-.153;let shell=group(globe);atlas164(shell,'earth_daymap',1);
 let border=mark(group(globe),'Xích đạo','Vĩ tuyến 0° chia Trái Đất thành bán cầu Bắc và bán cầu Nam.');
 ring(border,0,0,0,1.023,.012,0xffdf72).rotation.x=P/2;
 for(let k of [-1,1]){let t=mark(group(globe,0,k*1.104,0),k>0?'Cực Bắc':'Cực Nam',k>0?'Điểm tận cùng ở phía bắc trên trục quay.':'Điểm tận cùng ở phía nam trên trục quay.');
  rod(t,[0,-.115*k,0],[0,.051*k,0],.014,steel);egg(t,0,.038*k,0,.046,.046,.046,k>0?0xec7453:0xb2d1ff)}
 let zones=[];
 function zone(lo,hi,key,tint,note,delay){
  let tag=mark(group(globe),key,note),m=new T.MeshBasicMaterial({color:tint,side:T.FrontSide,opacity:.06,transparent:true,depthWrite:false});
  mesh(tag,new T.SphereGeometry(1.017,112,42,0,tau,(90-hi)*P/180,(hi-lo)*P/180),m);zones.push({m,delay})
 }
 zone(-23.44,23.44,'Đới nóng',0xff9000,'Nằm giữa hai chí tuyến, nhìn chung nhận nhiều ánh sáng và nhiệt quanh năm.',0);
 for(let k of [-1,1]){
  let n=k<0?'nam':'bắc';
  zone(k>0?23.44:-66.56,k>0?66.56:-23.44,'Đới ôn hoà '+n,0x6bde6c,'Nằm giữa đới nóng và đới lạnh. Nhiều nơi có bốn mùa rõ rệt.',1);
  zone(k>0?66.56:-90,k>0?90:-66.56,'Đới lạnh '+n,0xc3f1ff,'Ở gần cực, khí hậu rất lạnh, nhiều nơi có băng tuyết.',2);
  for(let deg of [23.44,66.56]){let a=deg*P/180;ring(globe,0,1.023*k*sin(a),0,1.023*cos(a),.006,0xfffcce).rotation.x=P/2}
 }
 return u=>{shell.rotation.y=-P/2-1.554+u*1.895;zones.forEach(({m,delay})=>m.opacity=.013+.388*ease(3*u-delay))}
};
scenes[28]=function(){
 let g=group(set);atlas164(g,'earth_daymap',1.105);let earth=group(g);
 function site(label,lat,lon,kind,detail){
  const a=lat*P/180,b=lon*P/180,r=1.124,p=v(r*cos(a)*cos(b),r*sin(a),-r*cos(a)*sin(b));
  let pt=mark(group(earth,...p.toArray()),label,detail);
  let rad=kind===2?.012:kind===1?.034:.028;
  egg(pt,0,0,0,rad,rad,rad,new T.MeshBasicMaterial({color:[0xffbe4d,0x41cdff,0xff7c67][kind]}));
  let rim=ring(pt,0,0,0,rad*1.46,rad*.18,new T.MeshBasicMaterial({color:0xfffce3}));rim.quaternion.setFromUnitVectors(v(0,0,1),p.clone().normalize());
  pt.userData.face=()=>{pt.updateWorldMatrix(true,false);let z=pt.getWorldPosition(v());return {yaw:Math.atan2(z.x,z.z),pitch:Math.atan2(z.y,Math.hypot(z.x,z.z))}}
 }
 site('Châu Á',44,93,0,'Việt Nam thuộc châu Á. Vùng biển nước ta nằm ở Biển Đông, thuộc Thái Bình Dương.');
 site('Châu Âu',51,21,0,'Châu Âu và châu Á nằm trên cùng lục địa Á – Âu.');
 site('Châu Phi',6,20,0,'Đường Xích đạo đi qua châu Phi. Đại Tây Dương ở phía tây châu lục này.');
 site('Châu Mỹ',4,-66,0,'Theo cách gọi trong bài, châu Mỹ gồm cả phần Bắc Mỹ và Nam Mỹ.');
 site('Châu Đại Dương',-24,134,0,'Châu Đại Dương có lục địa Ô-xtrây-li-a và nhiều đảo, quần đảo.');
 site('Châu Nam Cực',-82,42,0,'Châu Nam Cực nằm quanh cực Nam, bề mặt phần lớn phủ băng.');
 site('Thái Bình Dương',3,-149,1,'Đại dương rộng nhất, nằm giữa châu Á, châu Đại Dương và châu Mỹ.');
 site('Đại Tây Dương',13,-37,1,'Nằm giữa châu Mỹ với châu Âu và châu Phi.');
 site('Ấn Độ Dương',-17,76,1,'Nằm về phía nam châu Á, giữa châu Phi và châu Đại Dương.');
 site('Bắc Băng Dương',82,-158,1,'Vùng nước bao quanh cực Bắc. Bài này dùng cách chia bốn đại dương của sách.');
 site('Biển Đông',13.7,115.77,2,'Biển ở phía đông Việt Nam, thuộc Thái Bình Dương. Các điểm chỉ vị trí gần đúng, không phải đường biên giới.');
 site('Hoàng Sa',16.58,112,2,'Quần đảo Hoàng Sa của Việt Nam nằm ở Biển Đông.');
 site('Trường Sa',9.74,114.2,2,'Quần đảo Trường Sa của Việt Nam nằm ở Biển Đông.');
 return u=>{g.rotation.y=-P/2-1.69+5.84*u}
};
scenes[29]=function(){
 let sun=mark(group(set),'Mặt Trời','Ngôi sao cung cấp ánh sáng cho Trái Đất và Mặt Trăng. Kích thước, quỹ đạo và thời gian đã được điều chỉnh để dễ quan sát.');
 const plasma=texture((a,n)=>{a.fillStyle='#ffb22d';a.fillRect(0,0,n,n);for(let i=0;i<22000;i++){a.fillStyle=['#fffec584','#fff0a650','#f6600b72','#ffdb5899'][i%4];a.fillRect(rand()*n,rand()*n,rand()*7,rand()*5)}},512);
 mesh(sun,new T.SphereGeometry(.317,72,48),new T.MeshBasicMaterial({map:plasma.map}));
 for(let j=0;j<8;j++)mesh(sun,new T.SphereGeometry(.326+j*.013,48,24),new T.MeshBasicMaterial({color:0xff7c0d,transparent:true,opacity:.065-j*.007,blending:T.AdditiveBlending,depthWrite:false}));
 let track=(owner,r,color,w=.004)=>{let a=ring(owner,0,0,0,r,w,new T.MeshBasicMaterial({color}));a.rotation.x=P/2;return a};
 let planets=[];for(let [i,r,n,c]of [[0,.546,'Sao Thuỷ',0xb8a89a],[1,.833,'Sao Kim',0xd9a459]]){
  let group0=mark(group(set),n,'Hành tinh thứ '+(i?'hai':'nhất')+' tính từ Mặt Trời.');track(set,r,0x596678,.0024);egg(group0,0,0,0,i?.065:.043,i?.065:.043,i?.065:.043,c);planets.push([group0,r])}
 let e=group(set),tilt=group(e);tilt.rotation.z=-.409;
 let planet=mark(group(tilt),'Trái Đất','Hành tinh thứ ba tính từ Mặt Trời vừa tự quay, vừa chuyển động quanh Mặt Trời.');let earth=atlas164(planet,'earth_daymap',.188,true);
 for(let k of [-1,1])rod(tilt,[0,k*.193,0],[0,k*.265,0],.005,0xf4fcff);
 let path=mark(group(set),'Quỹ đạo Trái Đất','Nhìn từ phía cực Bắc, Trái Đất đi quanh Mặt Trời ngược chiều kim đồng hồ. Chọn Nhìn trên để theo dõi.');track(path,1.36,0xd9ab55,.004);
 const arrow=(owner,r,t,c,size)=>rod(owner,[r*cos(t-.045),0,-r*sin(t-.045)],[r*cos(t+.028),0,-r*sin(t+.028)],size,c,0,18);
 for(let i=0;i<4;i++)arrow(path,1.36,i*P/2+.61,0xf7cf76,.035);
 let orbit=mark(group(e),'Quỹ đạo Mặt Trăng','Mặt Trăng là vệ tinh tự nhiên của Trái Đất. Quỹ đạo tròn là cách minh hoạ giản lược.');
 track(orbit,.426,0x84cae3,.0035);arrow(orbit,.426,1.4,0x90dbfe,.019);
 let moon=mark(group(e),'Mặt Trăng','Mặt Trăng chuyển động quanh Trái Đất và nhận ánh sáng từ Mặt Trời.');let satellite=atlas164(moon,'moon',.063,true);
 return u=>{let a=-.429+u*4.38,b=.613+u*11.777;e.position.set(1.36*cos(a),0,-1.36*sin(a));earth.rotation.y=-3.28+u*16.3;earth.material.uniforms.sun.value.copy(e.position).negate().normalize();moon.position.set(.426*cos(b),0,-.426*sin(b));satellite.rotation.y=b+P;satellite.material.uniforms.sun.value.copy(e.position).add(moon.position).normalize().negate();
  planets.forEach(([p,r],j)=>{let t=1.781+j*1.38+u*(j?6.98:18.2);p.position.set(r*cos(t),0,-r*sin(t))})}
};
scenes[30]=function(){
 let ground=grain('#7d9f49',1);V157.base(set,ground,-.904,2.284);let ridge=mark(group(set),'Vùng núi','Địa hình nhô cao, sườn dốc. Núi ở phía bắc con đường trong mô hình này.');
 let rocks=grain('#8c805f',1),green=grain('#5d793b',1);
 for(let i=0;i<5;i++){let x=-1.386+i*.431,h=[.618,1.23,.953,.631,.429][i];V157.patch(ridge,40,19,(a,b)=>{let t=a*tau,r=.437*(1-b)**.754*(1+.1*sin(7*t+2*b)+.071*sin(12*t));return [x+r*cos(t)+.098*b*sin(i),-.884+b*h,-.609+r*sin(t)]},i===1||i===2?rocks:green)}
 const lake=mark(group(set),'Mặt hồ','Mặt nước nằm ở vùng thấp, về phía đông đường mòn. Em có thể so sánh với sườn núi ở phía bắc.');
 egg(lake,1.175,-.871,.315,.443,.041,.664,mat(0x248b9d,.19));for(let j=0;j<14;j++)egg(lake,1.181+.222*sin(j*4),-.832,.346+.382*cos(2*j),.052,.003,.009,0xb8e6d9);
 let post=mark(group(set,-.208,-.851,.064),'Biển chỉ hướng','Chữ B là bắc, N là nam, Đ là đông, T là tây trên biển tiếng Việt này. Đọc hướng theo biển khi xoay mô hình.');
 cylinder(post,0,.341,0,.029,.682,wood);for(let i=0;i<4;i++){let g=group(post,0,.641-.056*(i%2),0);g.rotation.y=-i*P/2;
  let z=box(g,0,0,-.264,.159,.048,.551,0x164942);let s=badge(g,0,.031,-.427,.129,.133,'BĐNT'[i],'#fff9cf','#164942',.89);s.rotation.x=-P/2;s.rotation.z=i*P/2;
  let shape=new T.Shape();shape.moveTo(-.137,0);shape.lineTo(.137,0);shape.lineTo(0,.161);shape.closePath();mesh(g,new T.ExtrudeGeometry(shape,{depth:.041,bevelEnabled:false}),brass,0,-.018,-.519).rotation.x=-P/2
 }
 let way=mark(group(set),'Đường mòn','Đường màu cát chạy từ tây sang đông rồi rẽ về phía nam.');
 box(way,-.501,-.849,.379,2.133,.017,.187,0xe2bf7c);box(way,.503,-.847,.671,.182,.021,.739,0xe2bf7c);
 for(let j=0;j<9;j++){let x=-1.42+j*.197;egg(way,x,-.821,.397+.025*sin(3*j),.065,.013,.043,0xad8656)}
 let flag=mark(group(set),'Cờ hành trình','Cờ đánh dấu vị trí đang xét. Tên phương không đổi khi em đổi góc nhìn.');
 cylinder(flag,0,.214,0,.013,.441,0x472a21);cylinder(flag,0,.043,0,.073,.078,brass);V157.patch(flag,15,7,(a,b)=>[.25*a,.436-.155*b+.018*sin(a*6),.038*sin(a*6)*a],0xca3820);
 for(let i=0;i<5;i++){let x=-1.427+.221*i;cylinder(set,x,-.737,.858,.023,.291,dark);for(let j=0;j<3;j++)cylinder(set,x,-.614+.083*j,.858,.146-j*.022,.267,foliage[i],.009,14)}
 return u=>{let x=-1.42+1.916*min(1,u*1.5),z=.383+.576*ease(u*3-2);flag.position.set(x,-.801,z);flag.rotation.y=.184*sin(8*u)}
};
return scenes[num]();
};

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
const n=+d.model;
if(n<400)return window['orig'+(161+Math.floor(n/100))](T,root,n%100);
const label=(x,y,z,a,b)=>mark(group(set,x,y,z),a,b),navy=0x194d56,ivory=0xffefcd,moss=0x418773,ochre=0xe7aa43,wine=0xbc5139;
const base=()=>V157.base(set,wood,-.913,1.55);
const plank=(g,x,y,z,w,h,d,c)=>{let a=rounded(g,x,y,z,w,d,h,.059,c);a.rotation.x=-P/2;return a};
if(n===401){
 let post=label(-1.09,-1.08,0,'Cột cờ','Cột đứng thẳng, có dây chạy dọc thân để kéo cờ.'),flag=label(-1.045,-.5,0,'Quốc kì','Cờ đỏ, ở giữa có ngôi sao vàng năm cánh.'),star=mark(group(flag),'Ngôi sao','Ngôi sao vàng có một cánh hướng thẳng lên trên.');
 for(let i=0;i<3;i++)plank(post,.11,.065+i*.12,.03,.98-.18*i,.12,.85-i*.135,i==2?0xc5a885:0x9c9483);
 cylinder(post,0,1.44,0,.04,2.22,steel,.03);egg(post,0,2.58,0,.069,.069,.069,brass);
 for(let i of [-1,1])cylinder(post,i*.044,1.47,0,.006,2.06,ivory);
 let cloth=texture((a,s)=>{a.fillStyle='#d70c17';a.fillRect(0,0,s,s);for(let i=0;i<s;i+=2){a.fillStyle=i%4?'#e7313019':'#46000019';a.fillRect(0,i,s,1)}},512);
 const geo=new T.PlaneGeometry(1,1,54,24),surface=mesh(flag,geo,cloth,0,0,0),pt=geo.attributes.position;
 let shapeStar=new T.Shape();
 for(let i=0;i<10;i++){let r=i%2?.1719:.45,a=P/2+i*P/5;shapeStar[i?'lineTo':'moveTo'](r*cos(a),r*sin(a))}shapeStar.closePath();
 const gold=mesh(star,new T.ShapeGeometry(shapeStar),0xffd103,0,0,0),q=gold.geometry.attributes.position;
 const starXY=Array.from({length:q.count},(_,i)=>[q.getX(i),q.getY(i)]);
 // Put the star on the fabric itself. The separate hit target stays transparent.
 let ctx=cloth.map.image.getContext('2d');ctx.beginPath();for(let i=0;i<10;i++){let r=i%2?.1719:.45,a=P/2+i*P/5;ctx[i?'lineTo':'moveTo'](256+512*r*cos(a)/2.25,256-512*r*sin(a)/1.5)}ctx.closePath();ctx.fillStyle='#ffdf08';ctx.fill();cloth.map.needsUpdate=true;
 gold.material=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide});star.position.set(1.125,0,.052);
 return u=>{flag.position.y=.09+ease(u)*.55;for(let i=0;i<pt.count;i++){let a=(i%55)/54,b=1-Math.floor(i/55)/24;pt.setXYZ(i,2.25*a,1.5*(b-.5)-.043*a*a+.018*a*sin(a*11-u*6),.085*a*sin(a*9-u*7)+.022*a*sin(b*5+a*7-u*8))}pt.needsUpdate=true;geo.computeVertexNormals();star.position.z=.044*sin(4.5-u*7)+.022}
}
if(n===402){
 base();let chips=[];
 for(let i=-1;i<2;i++){
  let j=i+1,g=label(1.16*i,-.31,0,['Vui','Buồn','Bực mình'][j],['Khoé miệng cong lên. Hãy hỏi bạn để hiểu bạn đang thấy thế nào.','Khoé miệng trễ xuống là một dấu hiệu có thể gặp khi buồn.','Đôi mày nhíu lại. Một nét mặt chưa đủ để kết luận cảm xúc.'][j]);
  let face=group(g);egg(face,0,0,0,.497,.502,.30,[ochre,0x6994a8,0xdd754c][j]);cylinder(g,0,-.52,0,.273,.071,brass);
  for(let sign of [-1,1]){egg(face,.176*sign,.067,.28,.035,.061,.029,0x251b20);egg(face,.18*sign,.088,.305,.009,.011,.008,ivory);let brow=egg(face,.182*sign,.193,.258,.094,.021,.021,0x582b2b);brow.rotation.z=sign*[.04,-.37,.45][j];egg(face,.292*sign,-.046,.246,.073,.033,.015,0xffb791)}
  tube(face,Array.from({length:18},(_,k)=>{let t=k/8.5-1;return[t*.18,[-.192+.1*t*t,-.113-.075*t*t,-.131+.024*t][j],.283-.018*t*t]}),.017,0x562e2c);chips.push(face)
 }
 return u=>chips.forEach((a,i)=>{let w=Math.pow(max(0,1-abs(u*3-i)),2);a.position.y=.42*w;a.rotation.y=.22*cos(i*2+u*4);a.rotation.x=-.21*w})
}
if(n===403){
 base();let bank=label(-.57,-.09,0,'Ống tiết kiệm','Giữ lại một phần tiền cho mục tiêu sắp tới.'),fund=label(1.02,-.82,0,'Khay chi tiêu','Tách khoản chi dự kiến ra để dễ theo dõi.'),coin=label(0,0,0,'Đồng mô hình','Mỗi đồng là một phần tiền giả định trong bài, không phải tiền lưu hành.');
 const ceramic=mat(0x429b87,.31,.07);
 egg(bank,0,0,0,.785,.586,.48,ceramic);
 for(let s of [-1,1]){for(let j of [-1,1])cylinder(bank,.432*s,-.546,j*.193,.118,.287,ceramic,.129);let ear=egg(bank,s*.38,.424,.16,.116,.25,.084,ceramic);ear.rotation.z=-s*.49;egg(bank,.265*s,.11,.451,.043,.052,.027,0x0f2132)}
 egg(bank,0,-.069,.463,.208,.137,.087,0x91ceab);for(let s of [-1,1])egg(bank,.083*s,-.068,.544,.027,.039,.012,navy);
 box(bank,0,.581,0,.375,.012,.05,navy);
 cylinder(fund,0,.043,0,.52,.068,0xbb8451,.57);ring(fund,0,.093,0,.52,.033,brass).rotation.x=P/2;
 function token(g,x,y,z){let a=group(g,x,y,z);cylinder(a,0,0,0,.175,.038,brass);ring(a,0,.02,0,.149,.009,ochre).rotation.x=P/2;cylinder(a,0,.018,0,.095,.009,ochre,.095,9);return a}
 for(let i=0;i<4;i++)token(fund,.128,.115+i*.044,.017);
 const k=token(coin,0,0,0);return u=>{let a=ease(min(1,1.45*u));coin.position.set(.85-1.42*a,-.71+1.6*a+.57*sin(P*a)-.64*ease((u-.69)/.31),.126*(1-a));k.rotation.x=a*P/2;k.rotation.z=u*3;coin.visible=u<.988}
}
if(n===404||n===405){
 base();let paper=label(.09,-.22,-.06,n===404?'Kế hoạch':'Thiệp viết tay',n===404?'Xếp việc cần làm theo thứ tự, dành chỗ đánh dấu kết quả.':'Ghi một điều cụ thể em muốn gửi tới người nhận.');
 rounded(paper,0,0,0,2.12,1.29,.115,.09,navy);rounded(paper,0,.018,.07,1.95,1.16,.02,.06,0xfff5d9);
 let clip=label(.1,.424,.065,'Kẹp giấy','Chiếc kẹp giúp giữ các tờ giấy theo thứ tự.');rounded(clip,0,0,0,.5,.165,.057,.035,brass);ring(clip,0,.077,0,.084,.02,steel);
 let pencil=label(0,0,0,'Bút chì','Dùng để ghi lại ý tưởng và điều chỉnh sau khi thử.');
 rod(pencil,[0,.111,0],[0,.97,0],.054,ochre,.054,6);rod(pencil,[0,.025,0],[0,.13,0],.009,light,.053);rod(pencil,[0,0,0],[0,.04,0],.006,navy,.016);cylinder(pencil,0,1,0,.057,.061,steel);cylinder(pencil,0,1.074,0,.052,.091,0xe58573);pencil.rotation.z=-.62;
 let checks=[];for(let i=0;i<3;i++){let y=.277-i*.29;box(paper,.11,y-.067,.089,1.28,.009,.007,0xd1b999);
 if(n===404){rounded(paper,-.743,y,.09,.16,.16,.018,.028,0xb1d6c4);checks.push(tube(paper,[[-.80,y,.114],[-.746,y-.046,.114],[-.674,y+.07,.114]],.017,navy));badge(paper,.065,y+.013,.101,1.22,.19,(d.args.rows||['Chuẩn bị','Thực hiện','Kiểm tra'])[i],'#244250','#fff5d9',.86)}
 else{let o=group(paper,-.744,y,.11);let t=Array.from({length:23},(_,k)=>[k*.061,.032*sin(k*1.68)*cos(k*.44)+.016*sin(k*.83),.008]);tube(o,t,.011,navy);checks.push(o)}}
 for(let i=0;i<5;i++)egg(paper,.761+.077*cos(i*tau/5),-.42+.077*sin(i*tau/5),.104,.051,.054,.021,wine);egg(paper,.761,-.42,.12,.044,.044,.024,ochre);
 return u=>{let pos=3*u;checks.forEach((o,i)=>{o.visible=pos>i;o.scale.x=max(.001,ease(pos-i))});pencil.position.set(-.66+(n===405?1.34*ease(pos%1):0),.062-min(2,Math.floor(pos))*.29,.108);if(u>.986)pencil.position.set(1.19,-.816,.31)}
}
if(n===406){
 let f=label(-.32,.033,0,'Khung đèn','Các nan uốn cong tạo dáng cho chiếc đèn lồng.'),c=label(-.32,.033,0,'Giấy màu','Lớp giấy mỏng giúp khuếch tán ánh sáng.'),z=label(-.32,.033,0,'Tua trang trí','Những sợi mềm rủ xuống dưới đáy lồng đèn.');
 cylinder(set,1,-1.008,0,.43,.14,wood);rod(set,[1,-1,0],[1,1.38,0],.04,dark);rod(set,[-.42,1.35,0],[1.12,1.35,0],.047,wood);
 cylinder(set,-.32,1.065,0,.012,.58,brass);
 let k=mat(0xbc2d18,.55,.03).clone();egg(c,0,0,0,.805,.732,.805,k);
 for(let i=0;i<14;i++){let a=i*tau/14;tube(f,Array.from({length:21},(_,j)=>{let t=j/20*P;return [.817*cos(a)*sin(t),.745*cos(t),.817*sin(a)*sin(t)]}),.012,ochre)}
 for(let s of [-1,1])cylinder(f,0,.72*s,0,.29,.117,brass);for(let i=-5;i<=5;i++)rod(z,[0,-.754,0],[i*.016,-1.02,0],.012,wine);
 return u=>{k.emissive.setHex(0xff7b18);k.emissiveIntensity=ease(u)*.71;f.rotation.y=.75*u;z.rotation.z=.068*sin(7*u)}
}
throw Error('Không tìm thấy mô hình '+d.model);
})()};