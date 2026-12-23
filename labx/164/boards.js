window.build164=function(T,root,num){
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