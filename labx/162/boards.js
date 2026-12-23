window.build162=function(T,root,num){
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