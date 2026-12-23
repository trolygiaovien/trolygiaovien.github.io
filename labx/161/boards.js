window.build161=function(T,root,num){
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
 const {base,patch,flora,flower}=V157;
 base(set,grain('#748836',1));
 const rock=mark(group(set,-.42,-.883,.038),'Mỏm đá','Những đường vân uốn quanh mỏm đá gợi bề mặt đá đã qua bao mùa mưa nắng.');
 const granite=texture((a,n)=>{let grad=a.createLinearGradient(0,0,0,n);grad.addColorStop(0,'#ad9f7d');grad.addColorStop(1,'#565b4b');a.fillStyle=grad;a.fillRect(0,0,n,n);
 for(let i=0;i<95;i++){let y=rand()*n;a.strokeStyle=i%2?'#30393533':'#f1efd638';a.lineWidth=rand()*5;a.beginPath();for(let k=0;k<=90;k++){let t=k/90;a.lineTo(n*t,y+18*sin(t*tau*2+y*.013)+7*sin(t*7*tau+y*.015))}a.stroke()}
 for(let i=0;i<16000;i++){a.fillStyle=i%3?'#21282629':'#eee4b138';a.fillRect(rand()*n,rand()*n,rand()*3,rand()*3)}});
 function stone(g,x,z,w,h,d){patch(g,23,15,(a,b)=>{let t=a*tau,r=(1-.39*b)*(1-b**10)**.33*(1+.116*sin(4*t+1.8*b)+.087*sin(7*t-.8*b));return [x+w*(r*cos(t)+.24*b),h*b,z+d*r*sin(t)]},granite)}
 stone(rock,0,0,.642,1.42,.458);stone(rock,-.525,-.142,.409,.853,.356);stone(rock,.45,.067,.415,.553,.341);
 for(let j=0;j<54;j++){let t=rand()*tau,r=rand();bud(rock,.798*cos(t),.046+r*.086,.54*sin(t),.144*r+.042,.073+r*.064,.127,j%4?granite:0x597138)}
 for(let j=0;j<16;j++){let t=j*2.4;flora(rock,.856*cos(t),.044,.606*sin(t),.163+rand()*.224,7)}
 batch(rock);
 const village=mark(group(set,1,-.872,-.388),'Nương và nhà','Mái nhà cùng nương cây gợi cuộc sống yên vui mà dân làng muốn giữ gìn.');
 for(let s of [-1,1])for(let z of [-.262,.262])rod(village,[s*.293,0,z],[s*.293,.794,z],.039,dark);
 box(village,0,.485,0,.715,.446,.612,light);box(village,0,.291,0,.78,.09,.683,wood);box(village,-.053,.468,.316,.236,.337,.027,dark);
 for(let s of [-1,1]){box(village,.233*s,.87,0,.696,.089,.894,0xac682c).rotation.z=-.749*s;
 for(let j=0;j<20;j++){let z=-.431+j*.045;rod(village,[0,1.142,z],[.518*s,.67,z],.028,j%3?light:wood)}}
 for(let i=0;i<3;i++)rod(village,[-.21,.092*i,.579-.071*i],[.117,.092*i,.579-.071*i],.025,wood);
 for(let i=0;i<19;i++){let x=rand()*.916-.451,z=rand()*.383+.897;flora(village,x,0,z,.199+rand()*.216,6)}
 batch(village);
 const bird=mark(group(set),'Chim rừng','Chim rừng ghé mỏm đá. Hãy tìm thêm trong truyện những điều thiên nhiên dành cho mỏm đá.');
 const wings=[];egg(bird,-.012,0,0,.242,.156,.122,0xf09c25).rotation.z=.321;egg(bird,.13,.124,0,.126,.121,.116,0x225960);
 rod(bird,[.218,.111,0],[.36,.083,0],.047,0x3b3026,.003);
 for(let s of [-1,1]){egg(bird,.168,.147,s*.107,.024,.025,.015,0x111f24);bud(bird,.171,.156,s*.121,.007,.007,.004,0xfffce1);
 let w=group(bird,-.012,.073,.077*s);wings.push([s,w]);for(let i=0;i<7;i++)egg(w,-.16+.047*i,.014*sin(i*.45),s*(.256-.016*i),.062,.022,.237-.014*i,i<4?0x163843:0x227575).rotation.y=s*(-.35+.055*i);
 for(let i=0;i<3;i++)egg(bird,-.26,-.048,s*.032*i,.184,.019,.036,0x1c535b).rotation.z=.274}
 const melody=mark(group(set),'Nốt nhạc','Các nốt nhạc là kí hiệu minh hoạ thêm cho tiếng hát của Nai Ngọc. Em hãy nói ước nguyện trong lời hát.');
 const tones=[];
 for(let j=0;j<4;j++){let k=group(melody),c=mat(j%2?0xf2a821:0xe07425,.32,.31);tones.push(k);egg(k,-.062,0,0,.091,.057,.036,c).rotation.z=.37;rod(k,[.009,0,0],[.009,.269,0],.017,c);tube(k,[[.009,.265,0],[.09,.228,0],[.107,.129,0]],.022,c,10)}
 return u=>{let flight=ease(1.67*u),arc=sin(P*flight);bird.position.set(-1.33+1.03*flight,.207+.422*flight+.405*arc,.11-.189*flight);bird.rotation.z=.23*cos(P*flight);
 for(let [s,w]of wings)w.rotation.x=s*(.97-.97*arc+.843*arc*sin(11*P*u));tones.forEach((k,i)=>{let f=ease((u-.275-i*.133)*3.19);k.scale.setScalar(.006+.994*f);k.position.set(.051+.326*i,.313+(.209+.086*i)*f+.124*sin(i+5*u),.278-.109*i);k.rotation.z=.152*sin(i+5*u)})}
};

scenes[2]=function(){
 const {patch}=V157,matting=texture((a,n)=>{a.fillStyle='#d3a45f';a.fillRect(0,0,n,n);for(let j=0;j<41;j++)for(let i=0;i<41;i++){a.fillStyle=(j+i)%2?'#b58246':'#eac585';a.fillRect(j*13,i*13,12,12);a.fillStyle='#6545273b';a.fillRect(j*13,i*13,(j+i)%2?2:12,(j+i)%2?12:2)}});
 rounded(set,0,-1,0,3.354,1.872,.123,.205,matting).rotation.x=-P/2;
 const mortar=mark(group(set,-.428,-.933,.02),'Cối giã gạo','Cối gỗ gợi một công việc nặng nhọc của mẹ. Hãy nói mẹ giã gạo để giúp ai.');
 const vessel=[[.004,0],[.418,.002],[.471,.04],[.473,.123],[.4,.188],[.376,.263],[.386,.44],[.511,.808],[.532,.879],[.512,.922],[.383,.926],[.356,.886],[.331,.766],[.285,.656],[.194,.582],[.001,.566]];
 mesh(mortar,new T.LatheGeometry(vessel.map(([x,y])=>new T.Vector2(x,y)),56),grain('#98502e'));
 for(let [y,r]of [[.1,.478],[.177,.42],[.752,.502],[.803,.519],[.909,.524]])ring(mortar,0,y,0,r,.014,y>.8?light:dark).rotation.x=P/2;
 const rice=grain('#f5e3bc',1);cylinder(mortar,0,.69,0,.293,.078,rice,.31);for(let i=0;i<141;i++){let q=i*2.4,r=.297*sqrt(rand());bud(mortar,r*cos(q),.73+.017*rand(),r*sin(q),.025,.012,.013,0xfff0c6).rotation.y=rand()*P}batch(mortar);
 const pestle=mark(group(set),'Chày gỗ','Chày nâng lên, hạ xuống. Em hãy đọc những câu thơ về công việc của mẹ theo nhịp nhẹ nhàng.');
 mesh(pestle,new T.LatheGeometry([[.001,0],[.1,.001],[.139,.065],[.133,.234],[.071,.482],[.064,.71],[.101,1.029],[.089,1.093],[.001,1.11]].map(a=>new T.Vector2(...a)),36),light);
 for(let i=0;i<4;i++)ring(pestle,0,.772+i*.042,0,.077+i*.005,.009,dark).rotation.x=P/2;
 const corn=mark(group(set,.943,-.918,.133),'Bắp ngô','Bắp ngô gợi nương rẫy và việc tỉa bắp. Lời ru vẫn theo con trong lúc mẹ làm việc.');
 for(let j=0;j<2;j++){
  let k=group(corn,j?.31:-.137,.219,j?.052:-.182);k.rotation.z=j?-.07:.42;k.rotation.x=j?.332:-.19;
  egg(k,0,.426,0,.157,.461,.157,0xd5851c);for(let i=0;i<16;i++){let y=i*.052,r=.16*(1-.29*(i/16)**2-.41*(i/16)**7);for(let n=0;n<15;n++){let t=(n+.17*(i%2))*tau/15;bud(k,r*cos(t),y, r*sin(t),.035,.035,.035,(i+n)%4?0xf3af27:0xffcc4d)}}
  for(let i=0;i<7;i++){let a=i*tau/7;patch(k,6,17,(b,t)=>{let r=.104+.127*sin(t*P)+.365*t*t,f=a+(b-.5)*1.34*(1-t**1.75);return [r*cos(f),-.16+.63*t+.182*sin(P*t),r*sin(f)]},[0x507031,0x89a24a,0xb3bc52][i%3])}
  batch(k)
 }
 const sash=mark(group(set,-1.18,-.782,.093),'Tấm vải địu','Tấm vải địu là hình ảnh gợi liên tưởng đến em bé trên lưng mẹ. Hoạ tiết do người dựng sáng tác.');
 const fabric=texture((a,n)=>{a.fillStyle='#242c43';a.fillRect(0,0,n,n);for(let i=0;i<8;i++){let x=i*68;a.fillStyle=i%2?'#b8342c':'#834338';a.fillRect(x,0,29,n);a.strokeStyle='#f6b344';a.lineWidth=3;a.strokeRect(x+4,0,21,n);for(let j=0;j<14;j++){a.save();a.translate(x+15,j*40);a.rotate(P/4);a.fillStyle='#ffe0a0';a.fillRect(-6,-6,12,12);a.restore()}}});
 for(let i=0;i<3;i++)rounded(sash,0,-.079+.086*i,0,.622,1.212,.083,.073,fabric).rotation.x=-P/2;
 for(let i=0;i<23;i++){let x=-.292+i*.026;rod(sash,[x,.105,.59],[x+.011,-.091,.735+.035*rand()],.009,i%2?0x962f28:0xdfad58)}
 const grains=[];for(let i=0;i<13;i++)grains.push(bud(set,0,0,0,.026,.012,.014,0xf6e0b0));
 return u=>{let t=u*P*3.5,q=.5+.5*cos(t);pestle.position.set(-.428+.163*q,-.241+.446*q,.018);pestle.rotation.z=-.154-.227*q;pestle.rotation.x=.066*sin(t);grains.forEach((p,i)=>{let a=(u*1.75+.5)%1,f=clamp(a*3.32);p.visible=f>0&&f<1;let h=.194+f*.128;p.position.set(-.428+h*cos(i*2.4),-.217+(.316+.12*sin(i))*sin(P*f),h*sin(i*2.4));p.rotation.z=t+i})}
};

scenes[3]=function(){
 const {patch}=V157;const tray=group(set,0,-.995,0);cylinder(tray,0,0,0,1.65,.133,wood,1.676,80).scale.z=.605;ring(tray,0,.065,0,1.637,.032,light).rotation.x=P/2;tray.children[1].scale.y=.6;
 const paddy=mark(group(set,-.982,-.921,-.121),'Bông lúa','Chùm hạt làm bông lúa trĩu xuống. Những ai đã góp công làm ra hạt gạo?');
 const honey=grain('#bf8535',1);for(let j=0;j<9;j++){
  let d=j*2.4,x=.148*cos(d),z=.227*sin(d),w=.28*cos(d)-.064,h=1.065+.437*rand();
  tube(paddy,[[x,0,z],[x*.321,.35,z*.592],[x+.127*w,h*.75,z],[x+w,h,z]],.013,0x839436,15);
  for(let i=0;i<3;i++)leaf(paddy,x*.72,.13+i*.19,z,.62-.078*i,.079,.683,j*2.43+i,0x87942c);
  let a=[x+w,h,z],b=[x+1.61*w,h+.118,z+.12*sin(d)],c=[x+w*2.12,h-.168,z+.133*sin(d)];
  tube(paddy,[a,b,c],.015,honey,12);
  let curve=new T.CatmullRomCurve3([v(...a),v(...b),v(...c)]);
  for(let n=0;n<18;n++){let q=curve.getPoint(n/18);for(let s of [-1,1]){let glume=bud(paddy,q.x+.024*s,q.y-.023,q.z+.033*s,.022,.049,.021,n%3?0xefab2f:0xfbd76d);glume.rotation.z=s*.65}}
 }
 for(let i=0;i<5;i++)ring(paddy,0,.23+i*.028,0,.185,.018,i%2?light:dark).rotation.x=P/2;batch(paddy);
 const bowl=mark(group(set,.42,-.923,.144),'Bát gạo','Các hạt gạo trắng trong bát gợi thành quả của biết bao ngày chăm lúa.');
 const glaze=mat(0xf3efe1,.29,.066),blue=mat(0x234d8c,.33);
 mesh(bowl,new T.LatheGeometry([[0,0],[.249,0],[.262,.059],[.23,.086],[.399,.145],[.562,.279],[.66,.475],[.682,.634],[.643,.644],[.608,.458],[.51,.302],[.364,.202],[.001,.142]].map(p=>new T.Vector2(...p)),68),glaze);
 for(let [h,r]of [[.038,.26],[.123,.359],[.502,.668],[.552,.677],[.628,.679]])ring(bowl,0,h,0,r,.011,blue).rotation.x=P/2;
 for(let j=0;j<19;j++){let t=j*tau/19;for(let n=0;n<3;n++){let q=t+(n-1)*.069;let petal=bud(bowl,.619*cos(q),.374-(n%2?0:.031),.619*sin(q),.022,.064,.022,n%2?0x19447a:0x4b86b9);petal.rotation.set(.413,q+P*.5,.22*(n-1),'YXZ')}}batch(bowl);
 const rice=group(bowl),white=grain('#f8e9c8',1);egg(rice,0,0,0,.637,.179,.637,white);
 for(let j=0;j<670;j++){let a=j*2.4,r=.624*sqrt(rand());bud(rice,r*cos(a),.179*sqrt(1-(r/.637)**2),r*sin(a),.036,.017,.015,j%3?0xfff4dc:0xebd7ad).rotation.y=rand()*P}batch(rice);
 const scoop=mark(group(set),'Muôi gỗ','Muôi rót gạo là liên tưởng mới. Vì sao tác giả nâng niu hạt gạo như hạt vàng?');
 egg(scoop,.213,0,0,.35,.093,.247,wood);egg(scoop,.188,.059,0,.31,.082,.207,white);rod(scoop,[.388,0,0],[1.027,.119,0],.071,wood,.052);egg(scoop,1.043,.125,0,.091,.052,.069,wood);
 const stream=[];for(let i=0;i<37;i++){let b=bud(set,0,0,0,.041,.016,.015,i%2?0xffeac5:0xf5e4c0);stream.push(b)}
 return u=>{let t=ease(3*u)*(1-ease(3.1*u-2.1)),d=ease((u-.19)*1.31);rice.position.y=.281+d*.342;rice.scale.setScalar(.724+.276*d);scoop.rotation.z=.172+.58*t;scoop.position.set(.52-.083*t,.406+.138*t,.013);scoop.children[1].scale.y=.001+.081*(1-d);
 stream.forEach((b,i)=>{let q=(u*3.21+i*.618)%1;b.visible=u>.134+i*.004&&u<.942-i*.003; b.position.set(.327+.078*sin(71*i+q)-q*.04,.493-.059*sin(i*17)-q*q*(1.039-.375*d),.049+.114*cos(i*29));b.rotation.z=12*q+i})}
};

scenes[4]=function(){
 const {patch,flower}=V157;
 const body=mark(group(set,0,-1.05,0),'Hộp màu thiên thanh','Màu xanh da trời gợi nhan đề câu chuyện và tình cảm học trò dành cho cô giáo.');
 const paper=grain('#5ebce4',1),lining=grain('#a1dbec',1),ribbon=grain('#f2a535',1),gold=mat(0xc79741,.33,.46);
 rounded(body,0,.031,0,2.076,1.358,.084,.076,paper).rotation.x=-P/2;
 for(let s of [-1,1]){
  rounded(body,0,.414,s*.64,2.069,.812,.076,.057,paper);
  rounded(body,0,.421,s*.589,1.916,.742,.018,.037,lining);
  box(body,s*.986,.427,0,.085,.787,1.253,paper);box(body,0,.419,s*.685,.249,.812,.018,ribbon);box(body,s*1.034,.41,0,.012,.823,.221,ribbon);
  box(body,s*.955,.815,0,.037,.018,1.22,gold);box(body,0,.82,s*.63,2.02,.021,.051,gold)
 }
 const lid=mark(group(body,0,.844,-.711),'Nơ lụa','Chiếc nơ và cách mở nắp là chi tiết minh hoạ thêm. Hãy đoán điều các bạn muốn nói với cô.');
 rounded(lid,0,.109,.703,2.194,1.456,.176,.073,paper).rotation.x=-P/2;
 for(let s of [-1,1]){box(lid,s*1.09,.092,.705,.028,.16,1.39,0x3496c1);box(lid,s*1.105,.106,.705,.02,.188,.236,ribbon)}
 box(lid,0,.109,1.442,.243,.181,.021,ribbon);box(lid,0,.211,.708,2.214,.017,.242,ribbon);box(lid,0,.218,.708,.251,.024,1.464,ribbon);
 for(let s of [-1,1]){
  patch(lid,46,11,(t,b)=>{let q=t*tau;return [s*(.1+.304*(1-cos(q))),.326+.194*sin(q)*(.53+.87*sin(P*t))+.107*(1-cos(q)),.694+.126*s*sin(q)+(b-.5)*(.15+.159*sin(P*t))]},ribbon);
  patch(lid,18,6,(t,b)=>[s*(.061+.449*t+.09*(b-.5)),.308+.052*sin(P*t)-.058*t,.72+.54*t+.171*(b-.5)+.052*t*abs(2*b-1)],ribbon)
 }
 egg(lid,0,.383,.702,.144,.136,.156,ribbon);
 const card=mark(group(body,0,.13,.085),'Thiệp tri ân','Tấm thiệp là ví dụ mới về kỉ vật. Điều gì khiến một món đồ nhỏ được giữ lại lâu dài?');
 const ivory=grain('#fff4d6',1);rounded(card,0,.445,0,1.594,.883,.04,.068,ivory);
 const face=texture((a,n)=>{a.fillStyle='#fff5d9';a.fillRect(0,0,n,n);a.strokeStyle='#be7a26';a.lineWidth=5;a.strokeRect(11,14,n-22,n-28);a.fillStyle='#19546b';a.textAlign='center';a.font='italic 700 67px Georgia';a.fillText('Cảm ơn cô!',256,240,430);a.strokeStyle='#409689';a.lineWidth=6;a.beginPath();a.moveTo(114,310);a.bezierCurveTo(236,355,321,263,391,327);a.stroke()},512);
 mesh(card,new T.PlaneGeometry(1.557,.847),face,0,.445,.032);
 for(let s of [-1,1])for(let j=0;j<3;j++){let k=flower(card,s*(.643-.066*j),.165+j*.112,.06,.079,j%2?0xd45544:0xec922d);k.rotation.x=-.14}
 for(let j=0;j<17;j++){let t=j*2.4;let f=flower(body,.855*cos(t),.713+.08*sin(8*j),.462*sin(t),.164,j%2?0xec6b57:0xfaf3d7);f.rotation.x=-.97}
 return u=>{let a=ease(u*1.72),b=ease((u-.45)*1.816);lid.rotation.x=-1.728*a;card.position.y=.109+.669*b;card.rotation.x=-.43+.54*b;card.rotation.z=-.147*b}
};

scenes[5]=function(){
 const {base,patch,flora}=V157;
 base(set,grain('#b7906d',1),-.91,1.787);
 const porch=mark(group(set,.27,-.885,-.662),'Bậc cửa','Khung cửa là bối cảnh gợi liên tưởng cho hoạt động kể chuyện. Hãy đoán tâm trạng của người nhận hoa.');
 const blue=grain('#276d73'),linen=grain('#f2d8a4',1),tile=grain('#b5704f',1);
 for(let j=0;j<3;j++)for(let i=0;i<7;i++)box(porch,-1.728+i*.487,.019,(j+.5)*.477,.47,.058,.454,(i+j)%2?tile:0xd0996c);
 for(let s of [-1,1]){box(porch,s*.752,.955,0,.158,1.91,.185,linen);box(porch,s*.711,.955,.094,.039,1.894,.046,light)}
 box(porch,0,1.918,0,1.742,.133,.264,linen);box(porch,0,.081,0,1.701,.124,.386,light);
 const door=mark(group(porch,.68,.115,0),'Cánh cửa','Cửa mở ra trong tình huống giả định. Nếu là người mang hoa đến, em sẽ mở lời thế nào?');
 rounded(door,-.683,.863,0,1.354,1.732,.084,.037,blue);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){let x=-.352-.647*i,y=.446+j*.852;rounded(door,x,y,.046,.554,.723,.039,.042,0x1d575b);rounded(door,x,y,.071,.472,.633,.037,.035,blue)}
 cylinder(door,-1.202,.82,.102,.09,.107,brass).rotation.x=P/2;egg(door,-1.202,.82,.189,.082,.082,.065,brass);
 box(door,-.685,1.425,.121,.389,.098,.052,brass);box(door,-.685,1.428,.151,.308,.036,.014,0x393635);
 const pot=group(porch,-1.435,.059,.271);cylinder(pot,0,.198,0,.201,.397,wood,.282);ring(pot,0,.387,0,.276,.034,light).rotation.x=P/2;
 for(let j=0;j<3;j++)flora(pot,0,.384,0,.716,11);batch(pot);
 const basket=mark(group(set),'Giỏ hoa tháng Năm','Giỏ hoa trong cảnh được đan bằng các nan xen kẽ. Em hãy dùng nó để nói về một tình bạn biết sẻ chia.');
 const reeds=grain('#d49d52'),cord=grain('#97582b');
 cylinder(basket,0,.208,0,.336,.397,cord,.461,48);
 for(let j=0;j<16;j++){let t=j/15;patch(basket,160,3,(a,b)=>{let q=tau*a,r=.346+.121*t+.009*sin(q*16+j*P);return [r*cos(q),.017+.377*t+.023*b,r*sin(q)]},j%2?light:reeds)}
 for(let j=0;j<32;j++){let a=tau*j/32;rod(basket,[.342*cos(a),.02,.342*sin(a)],[.461*cos(a),.424,.461*sin(a)],.011,cord)}
 for(let h of [0,.025]){ring(basket,0,.414+h,0,.471,.021,reeds).rotation.x=P/2;tube(basket,Array.from({length:27},(_,i)=>[.465*cos(i*P/26),.421+h+.792*sin(i*P/26),-.024]),.023,h?wood:light,35)}
 const bouquet=mark(group(basket,0,.379,0),'Hoa nhiều sắc','Mỗi bông hoa có một vẻ riêng. Hãy nghĩ xem Xu-di có thể nói gì để tôn trọng tình bạn của người khác.');
 for(let i=0;i<16;i++){let a=i*2.4,r=.422*sqrt(i/16),x=r*cos(a),z=r*sin(a),y=.529-.746*r+.091*rand(),c=[0xcc3c4f,0xfaca43,0xffeed5,0xbf598c][i%4];rod(bouquet,[0,-.17,0],[x,y,z],.013,0x477029);let k=group(bouquet,x,y,z);k.rotation.set(-.714+.42*rand(),a*.092,.2*i);
 for(let j=0;j<12;j++){let t=j*tau/12;egg(k,.083*cos(t),.083*sin(t),.024,.084,.04,.032,c).rotation.z=t}
 for(let j=0;j<16;j++){let t=j*2.4,d=.049*sqrt(j/16);bud(k,d*cos(t),d*sin(t),.063,.019,.019,.023,0xc77b16)}
 batch(k);leaf(bouquet,x,.031,z,.375,.127,.456+rand()*.904,a)}batch(bouquet);
 return u=>{let a=ease(3*u),b=ease((u-.273)*2.291),h=ease(3.03*u-2.03);door.rotation.y=-1.06*b;
 basket.position.set(-.955+1.053*a+.168*h,-.821+.129*(1-a)+.537*h,.393-.179*a+.092*h);basket.rotation.y=-.441+.674*u;basket.rotation.z=-.167*(1-a)+.105*h}
};

scenes[6]=function(){
 const {sea,hull,patch}=V157;
 const ocean=mark(group(set),'Biển khơi','Những dải sóng gợi nơi bố đứng gác. Hãy tìm một từ trong bài thơ cho thấy công việc trên biển rất khẩn trương.'),flow=sea(ocean);
 const navy=grain('#35576d',1),hullpaint=grain('#759098',1),ivory=0xf5f0db;
 const ship=mark(group(set),'Tàu tuần tra','Con tàu là hình ảnh liên tưởng về công việc của người bố làm lính biển.');
 hull(ship,1.942,.419,.685,hullpaint);
 for(let s of [-1,1]){tube(ship,[[-.891,.219,s*.091],[-.51,.207,s*.261],[.043,.207,s*.281],[.474,.217,s*.273],[.884,.231,s*.092]],.021,0xe6dfbf);
 for(let i=0;i<7;i++){let x=(i-3)*.207,z=(1-pow(abs(x/.971),3.6))*.32*s;rod(ship,[x,.429,z],[x,.584,z],.008,steel)}
 tube(ship,Array.from({length:7},(_,i)=>{let x=(i-3)*.207;return [x,.583,(1-pow(abs(x/.971),3.6))*.32*s]}),.008,steel)}
 rounded(ship,-.072,.576,0,.896,.286,.454,.031,ivory);rounded(ship,.102,.835,0,.526,.269,.428,.034,hullpaint);
 box(ship,.098,.978,0,.616,.047,.508,ivory);cylinder(ship,-.355,.838,0,.111,.347,navy);cylinder(ship,-.355,1.009,0,.115,.075,0xb24834);
 for(let s of [-1,1]){for(let i=0;i<4;i++)rounded(ship,-.113+i*.145,.857,s*.224,.097,.113,.019,.011,0x18405c);
 for(let i=0;i<6;i++){let x=-.429+i*.142;egg(ship,x,.605,.232*s,.043,.043,.013,navy)}}
 for(let i=0;i<2;i++)box(ship,.374,.851,(i-.5)*.179,.024,.111,.132,navy);
 const dish=mark(group(ship,.116,1.354,0),'Ăng-ten ra-đa','Ăng-ten xoay tượng trưng cho việc rà quét. Trong thư, người bố còn có nét tính cách nào khác?');
 rod(ship,[.114,.974,0],[.114,1.386,0],.023,steel);
 for(let s of [-1,1])rod(ship,[.114+s*.143,.987,0],[.114,1.32,0],.012,steel);
 patch(dish,32,14,(a,b)=>[.227*b*cos(tau*a),.162*b*sin(tau*a),.077*b*b],ivory);
 ring(dish,0,0,.077,.225,.011,steel).scale.y=.727;
 rod(dish,[0,0,0],[0,0,.155],.011,navy);egg(dish,0,0,.165,.033,.026,.024,0xef7834);
 const mail=mark(group(set,-.853,-.744,.548),'Thư của bố','Thư là cầu nối giữa bố ngoài biển và con ở nhà. Nét chữ cùng hình trái tim là minh hoạ mới.');
 mail.rotation.x=-.217;mail.rotation.y=.23;const paper=grain('#f8e6bb',1);
 rounded(mail,0,.44,-.03,1.285,.838,.055,.044,paper);
 const flap=group(mail,0,.862,-.056);
 function fold(g,a,b,c,paint){patch(g,6,8,(t,q)=>a.map((h,i)=>h*(1-q)+(b[i]*(1-t)+c[i]*t)*q),paint)}
 fold(flap,[0,-.662,.028],[-.638,0,0],[.638,0,0],0xe4c384);
 const letter=group(mail);rounded(letter,0,.373,0,1.108,.742,.021,.039,0xfffae8);
 for(let i=0;i<5;i++){let w=i===4?.431:.81+.074*sin(i);tube(letter,Array.from({length:18},(_,j)=>[-.439+w*j/17,.521-.079*i+.012*sin(j*3.9+i),.017]),.008,0x456e82,29)}
 for(let s of [-1,1])egg(letter,s*.034,.636,.025,.047,.082,.012,0xc73832).rotation.z=-s*.643;
 for(let s of [-1,1])fold(mail,[.059*s,.308,.094],[s*.64,.842,.026],[s*.64,.018,.026],0xf5d99f);
 fold(mail,[0,.566,.099],[-.64,.01,.043],[.64,.01,.043],0xffebc6);
 for(let i=0;i<10;i++)box(mail,-.574+i*.127,.052,.055,.081,.021,.012,i%2?0xb74430:0x285e82).rotation.z=.19;
 return u=>{flow(u);ship.position.set(.414+.263*u,-.916+.021*sin(14*u),-.212-.146*u);ship.rotation.set(.054*sin(17*u),-.13-.17*u,.035*cos(17*u));dish.rotation.y=.14+tau*1.39*u;flap.rotation.x=-.51-2.548*ease(u*2.4);letter.position.y=.086+.615*ease(1.91*u-.872);letter.rotation.z=-.087*ease(1.91*u-.872)}
};

scenes[7]=function(){
 const {sea,hull,patch}=V157,flow=sea(set),red=grain('#bb4324',1),yellow=grain('#d99933',1);
 const sun=mark(group(set),'Mặt trời','Mặt trời lặn rồi lại lên gợi một chuyến ra khơi từ chiều tối đến rạng đông.');
 egg(sun,0,0,0,.363,.363,.09,mat(0xff8d26,.52));
 for(let i=0;i<4;i++)tube(sun,Array.from({length:10},(_,j)=>{let t=-1+2*j/9,r=.342-i*.021;return [r*t,-.038-.056*i,.092-.037*t*t]}),.012,0xffc354);
 const fleet=mark(group(set),'Cánh buồm','Gió làm buồm căng phồng. Từ hình ảnh đoàn thuyền, em hình dung khí thế ra khơi thế nào?');
 const boats=[];
 for(let i=0;i<3;i++){
  let k=group(fleet);boats.push(k);hull(k,1.791,.364,.645,i===0?0x246465:0x85472c);rod(k,[-.018,.36,0],[-.018,1.884,0],.024,wood,.014);
  const sail=group(k,0,.436,0);
  for(let s of [-1,1]){
   const fn=(a,b)=>{let w=(.643+.133*s)*(1-b*.813);return [s*(.048+a*w),b*(1.278-.091*s)+.18*a*b+.028*a,.151*sin(P*a)*(.92-.5*b)+.051*a]};
   patch(sail,26,21,fn,i===0?(s===1?yellow:red):i===1?0xf4d49d:0xc56836);
   for(let j=0;j<7;j++)tube(sail,Array.from({length:9},(_,n)=>fn(n/8,j/6)),.008,0x83401c,14);
   rod(k,[s*.841,.41,0],[0,1.871,0],.006,light);
  }
  for(let j=0;j<6;j++){let x=-.51+j*.183;box(k,x,.372,0,.082,.026,.464,wood)}
  for(let j=0;j<4;j++){let x=-.46+j*.25;ring(k,x,.272,.303,.059,.015,0x322d27)}
  k.scale.setScalar([.837,.508,.423][i])
 }
 const catchNet=mark(group(boats[0],.028,.449,.221),'Mẻ lưới','Lưới võng xuống dưới sức nặng của cá. Tìm một chi tiết thơ gợi sức vóc người kéo lưới.');
 const cord=mat(0xdec197,.68),silver=mat(0x7ab7bd,.264,.26);
 function line(t,b){let q=t*2-1,r=.54*(1-.46*b);return [q*r,-b*.721-.146*(1-q*q),.091+.389*b+.139*sin(b*P)*(1-q*q)]}
 for(let j=0;j<16;j++)tube(catchNet,Array.from({length:10},(_,n)=>line(j/15,n/9)),.007,cord,14);
 for(let j=0;j<10;j++)tube(catchNet,Array.from({length:14},(_,n)=>line(n/13,j/9)),.008,j%3?cord:wood,18);
 for(let j=0;j<7;j++){let k=group(catchNet,(j%3-1)*.213,-.391-.148*Math.floor(j/3),.351+.072*Math.floor(j/3));k.rotation.z=.487*sin(j*3);k.rotation.y=j%2?P:0;
 egg(k,0,0,0,.164,.069,.051,silver);rod(k,[-.114,0,0],[-.222,0,0],.015,0x306d80,.074,3);for(let s of [-1,1])egg(k,.104,.014,.038*s,.014,.016,.009,0x182f37)}
 return u=>{flow(u);let d=ease(3.4*u),dawn=ease(3*u-2),lift=ease((u-.427)*3.336);
 sun.position.set(-.856+1.794*ease(u),-.206-.713*d+.964*dawn,-.71);sun.scale.setScalar(1-d*.994+.994*dawn);
 boats.forEach((k,i)=>{let x=[-.28,1.167,-1.212][i];k.position.set(x+.346*sin(P*(1.29*u-.201*i))*(i===0?1:.28),-.906+.031*sin(i+12*u),[.039,-.424,-.488][i]);k.rotation.y=[-.192,.18,-.141][i]-.093*cos(u*7+i);k.rotation.z=.047*sin(i*2.3+14*u)});
 catchNet.rotation.x=-.494*lift;catchNet.position.y=.452+.194*lift;catchNet.position.z=.172+.05*lift;catchNet.scale.y=.552-.111*lift}
};

scenes[8]=function(){
 const {base,patch,flora,flower}=V157;
 const earth=grain('#795434',1),ash=grain('#443e3a',1),char=grain('#423126'),roof=grain('#9e3525'),barnwood=grain('#ad6c3f');
 base(set,earth);
 const stump=mark(group(set,-1.002,-.887,.212),'Gốc cây cháy','Màu sẫm và cành gãy gợi mất mát sau đám cháy. Vì sao bắt đầu lại là việc khó với Mát?');
 for(let j=0;j<38;j++){let t=rand()*tau,r=.558*sqrt(rand());bud(stump,r*cos(t),.01,r*sin(t),.123,.035,.103,j%2?ash:0x665549)}
 for(let k=0;k<8;k++){let t=k*P/4;rod(stump,[.088*cos(t),.242,.088*sin(t)],[.416*cos(t),.052,.414*sin(t)],.104,char,.026)}
 cylinder(stump,0,.328,0,.217,.63,char,.149,15);cylinder(stump,0,.652,0,.144,.023,0x816249,.111,12);
 for(let j=0;j<7;j++){let a=tau*j/7;rod(stump,[.128*cos(a),.611,.128*sin(a)],[.153*cos(a),.68+.12*rand(),.153*sin(a)],.039,char,.005)}
 rod(stump,[.013,.314,0],[.303,.662,.053],.093,char,.041);
 batch(stump);
 const fence=mark(group(set),'Hàng rào','Các đoạn rào được dựng lại trong cảnh minh hoạ. Hãy nêu một việc Mát thực sự làm trong bài đọc.');
 const posts=[];
 for(let i=0;i<8;i++){let k=group(fence,-1.56+i*.268,-.886,-.649);posts.push(k);box(k,0,.271,0,.183,.561,.074,light);cylinder(k,0,.595,0,.11,.116,light,.003,4).rotation.y=P/4;if(i!==7)for(let y of [.106,.363])box(k,.131,y,-.059,.277,.082,.039,wood);for(let y of [.106,.363])egg(k,0,y,.041,.014,.014,.008,steel)}
 const house=group(set,1.099,-.875,-.493);
 box(house,0,.433,0,.844,.866,.668,barnwood);
 for(let s of [-1,1]){box(house,s*.242,1.028,0,.634,.065,.803,roof).rotation.z=-s*.637;
  for(let i=0;i<8;i++){let z=-.362+i*.104;rod(house,[0,1.254,z],[s*.517,.846,z],.019,0xc05537)}
  let x=s*.209;box(house,x,.374,.353,.382,.694,.059,dark);
  for(let a of [-1,1])rod(house,[x-.168,.378-.295*a,.396],[x+.168,.378+.295*a,.396],.022,light);
  box(house,.406*s,.433,.348,.038,.891,.045,light)}
 for(let s of [-1,1])patch(house,6,8,(a,b)=>[(a-.5)*.861*(1-b),.865+.336*b,s*.335],wood);
 const grove=mark(group(set),'Chồi xanh','Những tán cây lớn dần tượng trưng cho quyết tâm khôi phục trang trại và giữ lời hứa của Mát.');
 const trees=[],leafMat=[0x42713b,0x2e643d,0x699534,0x91b840,0x558335];
 for(let j=0;j<10;j++){
  let x=[-1.414,-.817,-.158,.399,-.428,.159,.741,1.368,-1.381,.994][j],z=[-.352,-.433,-.336,-.327,.181,.281,.322,.323,.687,.699][j],tree=group(grove,x,-.864,z),h=[1.32,1.06,1.481,.977,.816,.615,.861,.66,.53,.516][j];trees.push([tree,h,j]);
  cylinder(tree,0,.322,0,.057,.707,wood,.021,11);
  for(let i=0;i<8;i++){let a=i*2.4,y=.424+.065*i,r=.183*(1-i*.079);branch(tree,[0,y-.14,0],[r*cos(a),y,r*sin(a)],.015);
   for(let q=0;q<17;q++){let t=q*2.4,k=r*(.36+rand());bud(tree,r*cos(a)+k*.729*cos(t),y+.145*rand(),r*sin(a)+k*.729*sin(t),.068,.092,.069,leafMat[(i+j)%5]).rotation.z=t}}
  batch(tree);flora(grove,x,-.875,z,.189,6)
 }
 batch(grove);
 const green=group(set,0,-.867,0);for(let i=0;i<190;i++){let x=3.14*rand()-1.57,z=1.624*rand()-.812;bud(green,x,.017,z,.143,.032,.099,i%3?0x667e3e:0x799746)}batch(green);
 return u=>{let f=ease((u-.122)*1.67);posts.forEach((k,i)=>k.rotation.x=(1-ease((u-i*.038)*3.75))*(1.17+.166*cos(i)));house.scale.y=.171+.829*f;
 for(let [k,h,i]of trees){let a=ease((u-.291-.137*(i%4)/3)*1.701);k.scale.setScalar(.012+h*a)}
 green.scale.setScalar(.001+.998*ease((u-.418)*1.79));green.scale.y=.782;stump.rotation.y=.143}
};


scenes[9]=function(){
 const rice=mark(group(set),'Sàng gạo','Sàng nhẹ làm hạt gạo xô đi, giúp tách phần nhẹ lẫn trong gạo.'),pot=mark(group(set),'Nồi cơm treo','Quai nồi móc vào đầu cần để người dự thi vừa đi vừa nấu.'),flame=mark(group(set),'Bó đuốc','Ngọn lửa phải theo sát đáy nồi đang đung đưa.'),flag=mark(group(set),'Cờ hội','Những lá cờ nhiều màu gợi không khí ngày hội.');
 const {base,patch}=V157,terracotta=grain('#af6c45',1),ash=grain('#493b35',1),bamboo=grain('#cc9851'),russet=grain('#853b26',1);
 base(set,terracotta);
 for(let i=0;i<7;i++){let z=-.87+i*.279;box(set,0,-.873,z,3.317,.016,.011,0x864631);for(let j=0;j<5;j++)box(set,-1.28+j*.619+.266*(i%2),-.873,z+.14,.009,.016,.263,0x864631)}
 batch(set);let banners=[];
 for(let s of [-1,1]){cylinder(flag,s*1.488,.02,-.729,.022,1.812,bamboo);egg(flag,1.488*s,.961,-.729,.044,.077,.044,brass);
  for(let j=0;j<3;j++)cylinder(flag,1.488*s,-.82+.057*j,-.729,.126-.021*j,.06,dark)}
 tube(flag,[[-1.49,.85,-.73],[0,.645,-.74],[1.49,.85,-.73]],.009,dark);
 for(let j=0;j<11;j++){let x=(j-5)*.264,o=group(flag,x,.645+.205*pow(x/1.49,2),-.725);banners.push(o);
  patch(o,10,12,(a,b)=>[(a-.5)*.207*(1-b),-.273*b,.028*sin(5*a+4*b)*b],[0x9c2830,0xe8a32d,0x1c7070,0x28467d][j%4])}
 let sieve=group(rice,-.959,-.37,.048),beans=group(sieve),weave=texture((a,n)=>{a.fillStyle='#d1a25d';a.fillRect(0,0,n,n);for(let i=0;i<32;i++)for(let j=0;j<32;j++){a.fillStyle=(i+j)%2?'#ad7338':'#ecd290';a.fillRect(i*16,j*16,15,14)}});
 for(let k=0;k<2;k++){let g=k?group(rice,-.93,-.867,.114):sieve,r=k?.485:.569;
  patch(g,67,16,(a,b)=>[r*b*cos(a*tau),.143*pow(b,3),r*b*sin(a*tau)],weave);
  for(let i=0;i<3;i++)ring(g,0,.138-.016*i,0,r-.015*i,.013,i?bamboo:dark).rotation.x=P/2;
  for(let j=0;j<33;j++){let t=j*tau/33;bud(g,r*cos(t),.129,r*sin(t),.016,.024,.013,0xf1da99)}
  if(k)for(let j=0;j<117;j++){let t=rand()*tau,r=.397*sqrt(rand());bud(g,r*cos(t),.068+.027*rand(),r*sin(t),.023,.01,.012,0xae7231).rotation.y=rand()*P}
  batch(g)}
 for(let i=0;i<248;i++){let t=rand()*tau,r=.427*sqrt(rand());let q=bud(beans,r*cos(t),.048+.123*pow(r/.569,3)+rand()*.029,r*sin(t),.024,.009,.011,i%4?0xffedc0:0xedcc8a);q.rotation.y=rand()*P}batch(beans);
 let hanger=group(pot,1.417,-.789,-.29);cylinder(hanger,0,0,0,.154,.16,dark,.118);
 tube(hanger,[[0,0,0],[-.122,.736,.031],[-.3,1.488,.139],[-.551,1.662,.22],[-.85,1.586,.337]],.033,bamboo);
 for(let j=0;j<4;j++)ring(hanger,-.84+.018*j,1.586+.006*j,.337-.008*j,.037,.006,dark).rotation.y=P/2;
 let vessel=group(pot,.567,.797,.047),iron=mat(0x46403b,.46,.45);
 tube(vessel,[[0,.015,0],[0,-.12,0],[.076,-.154,0],[.076,-.239,0],[0,-.267,0],[-.036,-.224,0]],.013,iron);
 tube(vessel,[[-.431,-.637,0],[-.324,-.361,0],[0,-.251,0],[.324,-.361,0],[.431,-.637,0]],.015,iron);
 for(let s of [-1,1])ring(vessel,s*.421,-.616,0,.052,.014,ash);
 let lathe=(g,lines,c)=>mesh(g,new T.LatheGeometry(lines.map(([x,y])=>new T.Vector2(x,y)),64),c);
 lathe(vessel,[[.01,-.972],[.191,-.958],[.331,-.902],[.426,-.793],[.458,-.692],[.44,-.602],[.362,-.564],[.361,-.52],[.401,-.506],[.399,-.479],[.339,-.481],[.323,-.519],[.338,-.663]],ash);
 for(let j=0;j<4;j++)ring(vessel,0,-.595+.019*j,0,.431-.023*j,.009,russet).rotation.x=P/2;
 egg(vessel,0,-.531,0,.341,.063,.34,0xffedc1);
 for(let j=0;j<170;j++){let t=rand()*tau,r=.325*sqrt(rand());bud(vessel,r*cos(t),-.47-.04*pow(r/.325,2),r*sin(t),.022,.01,.013,0xfff5d6).rotation.y=rand()*P}batch(vessel);
 let cover=group(vessel,0,-.472,-.373);lathe(cover,[[.005,.112],[.168,.095],[.365,.027],[.402,.018],[.413,.003],[.378,-.018],[.185,.058],[.005,.082]],russet).position.z=.373;
 cylinder(cover,0,.138,.373,.047,.074,ash,.071);
 let fire=group(flame,.514,-.576,.127),tongues=[],steam=[];
 for(let i=0;i<11;i++)rod(fire,[.812+.028*cos(i),-.152+.031*sin(i),.586+.011*i],[-.104+.123*cos(i),.086+.022*sin(i),.038*sin(i)],.031,i%2?wood:dark,.02);
 for(let j=0;j<4;j++)ring(fire,.635+j*.026,-.085-j*.005,.485+.02*j,.082,.01,0xd6ac6a).rotation.y=.9;
 for(let i=0;i<21;i++){let t=rand()*tau,r=.206*sqrt(rand()),o=group(fire,r*cos(t)-.034,.045,r*sin(t));tongues.push(o);
  let m=new T.MeshStandardMaterial({color:i%3?0xff8f14:0xffcf44,emissive:i%3?0xef3510:0xf39010,emissiveIntensity:.67,side:T.DoubleSide});
  patch(o,12,12,(a,b)=>{let w=.066*pow(sin(P*b),.597)*(1-.49*b);return [w*cos(a*tau)+.062*b*b,.352*b,w*sin(a*tau)]},m)}
 let glow=new T.PointLight(0xff8224,1,1.16);fire.add(glow);glow.position.y=.191;
 let vapor=new T.MeshStandardMaterial({color:0xfff8e9,transparent:true,opacity:.28,depthWrite:false});for(let i=0;i<13;i++)steam.push(egg(vessel,0,0,0,.061,.089,.059,vapor));
 return u=>{let t=26*u,p=ease((u-.05)/.287),q=ease((u-.681)/.319),sw=.11*sin(14*u)*(1-q);
  banners.forEach((o,i)=>o.rotation.x=.23+.29*sin(8*u+i));sieve.position.x=-.963+.105*sin(t)*(1-q);sieve.rotation.set(.181+.073*cos(t),0,.126*sin(t)*(1-q));beans.position.x=.037*cos(t)*(1-q);
  vessel.rotation.z=sw;fire.position.x=.495+sw;cover.rotation.x=-q*1.078;
  tongues.forEach((o,i)=>{o.scale.y=.031+p*(1-q*.82)*(.892+.281*sin(34*u+i));o.rotation.z=.171*sin(29*u+i)});glow.intensity=(.025+p*.94)*(1-.91*q);
  steam.forEach((o,i)=>{let k=(u*2+i/13)%1;o.position.set(.2*cos(i*2.4)+.061*sin(k*7),-.451+.47*k,.134+.094*sin(i));o.scale.setScalar(.001+(.028+.068*k)*sin(k*P)*ease((u-.39)/.44))})}
};
scenes[10]=function(){
 const tree=mark(group(set),'Thân chè cổ thụ','Thân cây sần sùi, nhiều nhánh gợi tuổi đời lâu năm.'),tips=mark(group(set),'Búp chè Tà Xùa','Búp non màu xanh sáng nổi bật trên nền lá già.'),pot=mark(group(set),'Ấm trà','Ấm trà gợi sản vật mà Thào A Sùng tự hào giới thiệu.'),cup=mark(group(set),'Chén trà','Màu nước trà giúp em liên tưởng đến hương vị chè quê hương.');
 const {base,patch}=V157,bark=grain('#65422e'),lichen=grain('#809350',1),green=grain('#43803e',1),darkLeaf=grain('#155441',1),newLeaf=grain('#b6ce55',1);
 base(set,grain('#8c9b59',1));let baseX=-.883;
 egg(tree,baseX,-.837,.006,.861,.22,.786,lichen);
 for(let i=0;i<9;i++){let t=i*tau/9;let pts=Array.from({length:9},(_,k)=>{let b=k/8;return [baseX+(.18+.515*b)*cos(t+.245*b),-.489-.353*sqrt(b),(.17+.479*b)*sin(t+.245*b)]});tube(tree,pts,.044,bark)}
 patch(tree,48,36,(a,b)=>{let r=(.127+.17*pow(1-b,5))*(1+.17*sin(tau*a*9+5*b)+.106*cos(16*a*P-2*b));return [baseX+.124*sin(7*b)+r*cos(a*tau),-.665+1.176*b,r*sin(a*tau)]},bark);
 for(let j=0;j<29;j++){let b=rand()*.81,a=P*rand();bud(tree,baseX+.124*sin(b*7)+.147*cos(a),-.668+1.176*b,.154*sin(a),.038,.054,.029,lichen)}
 let growing=[];for(let i=0;i<10;i++){
  let t=i*2.4,b=.442+.049*i,l=.478+.168*sin(i),x=baseX+l*cos(t),y=.19+.63*(i/10)+.07*sin(4*t),z=.48*sin(t);
  let mid=[baseX+.32*cos(t),y-.232,.261*sin(t)];branch(tree,[baseX+.124*sin(7*b),-.665+1.176*b,0],mid,.075,bark);branch(tree,mid,[x,y,z],.043,bark);
  for(let j=0;j<13;j++){let a=j*2.4,p=j/15,u=x+.107*cos(a),h=y-.197*p,w=z+.074*sin(a);leaf(tree,u,h,w,.239+rand()*.171,.106+rand()*.068,1.09+.987*rand(),a,j%2?green:darkLeaf)}
  let g=group(tips,x,y,z);g.rotation.y=t;growing.push(g);rod(g,[0,-.024,0],[0,.212,0],.012,0x8aac37,.005);
  for(let j=0;j<3;j++){
   let o=group(g,0,.042+.058*j,0);o.rotation.y=j*2.9;o.rotation.x=1.02-j*.382;
   let f=(a,b)=>[(a-.5)*.103*pow(sin(P*b),.66)*(1+.04*sin(44*b)),b*.228,.031*sin(P*b)-.047*abs(a-.5)*sin(P*b)];
   patch(o,10,28,f,newLeaf);tube(o,[[0,0,0],[0,.114,.031],[0,.228,0]],.003,0xe0e88b)
  }
 }
 batch(tree);
 let tray=group(set,.803,-.826,.261);rounded(tray,0,0,0,1.578,1.033,.093,.096,dark).rotation.x=-P/2;
 for(let j=0;j<21;j++)box(tray,-.722+.072*j,.054,0,.053,.024,.889,wood);batch(tray);
 let glaze=mat(0xe4ebd8,.19,.1),jade=mat(0x146967,.26,.15),tea=mat(0xb37817,.22);
 let spout=group(pot),Y=-.752;cup.position.set(.45,Y,.433);
 let turn=(g,pts,c)=>mesh(g,new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),60),c);
 turn(cup,[[.073,0],[.106,.012],[.105,.044],[.179,.091],[.21,.187],[.214,.222],[.197,.224],[.186,.171],[.152,.104],[.065,.063],[0,.063]],glaze);
 for(let j of [.191,.213])ring(cup,0,j,0,.213,.005,jade).rotation.x=P/2;
 let drink=cylinder(cup,0,.062,0,.19,.009,tea);let steam=[];
 for(let i=0;i<4;i++){let m=new T.MeshStandardMaterial({color:0xfff8dc,transparent:true,opacity:.385,depthWrite:false});steam.push(tube(cup,Array.from({length:15},(_,k)=>[.037*sin(.5*k+i)+.086*cos(i*2),k*.022,.04*sin(i)]),.008,m))}
 egg(spout,0,.208,0,.317,.248,.304,jade);cylinder(spout,0,.021,0,.172,.047,glaze);egg(spout,0,.432,0,.206,.048,.204,glaze);egg(spout,0,.494,0,.05,.042,.05,jade);
 for(let s of [-1,1])ring(spout,0,.366+s*.012,0,.243-s*.012,.007,brass).rotation.x=P/2;
 tube(spout,[[.215,.346,0],[.405,.412,0],[.493,.253,0],[.423,.093,0],[.234,.101,0]],.036,jade);
 let path=[[-.217,.152,0],[-.357,.172,0],[-.452,.348,0],[-.531,.419,0]];
 for(let j=0;j<3;j++)rod(spout,path[j],path[j+1],.083-j*.017,jade,.066-j*.017,28);
 let pour=group(cup);cylinder(pour,0,.5,0,.011,1,tea,.016);
 return u=>{let p=ease((u-.152)/.331)-ease((u-.703)/.297),tilt=.715*p,f=ease((u-.475)/.36);
  growing.forEach((o,i)=>{let h=ease((u+.13-.027*i)/.504);o.scale.setScalar(.353+.647*h);o.rotation.z=.103*sin(i+u*8)});
  spout.rotation.z=tilt;let x=.45+.531*cos(tilt)+.419*sin(tilt);spout.position.set(x,Y+.632*p,.012+.421*p);
  let y=.632*p-.531*sin(tilt)+.419*cos(tilt),h=.083+.113*f;drink.position.y=h;drink.scale.set(.57+.43*f,1,.57+.43*f);
  pour.position.y=h;pour.scale.y=max(.001,y-h);pour.scale.x=pour.scale.z=ease((p-.87)/.13);pour.visible=p>.87;
  steam.forEach((o,i)=>{o.position.y=h;o.rotation.y=3*u+i;o.scale.y=(.007+.93*f)*(.88+.15*sin(8*u+i))})}
};
scenes[11]=function(){
 const paddy=mark(group(set),'Bông lúa nếp','Hạt lúa đầy dần làm bông cong xuống.'),mortar=mark(group(set),'Cối và chày','Nhịp chày gợi công sức người làm cốm.'),tray=mark(group(set),'Sàng tre','Động tác sàng sảy giúp tách vỏ trấu khỏi hạt cốm.'),lotus=mark(group(set),'Gói cốm','Màu xanh của cốm và lá gợi thức quà mùa thu Hà Nội.');
 const {base,patch}=V157;let oak=grain('#75472a'),grainM=grain('#c5c64f',1),jade=grain('#769d31',1),stone=grain('#806c5c',1),green=grain('#5b9141',1);
 base(set,grain('#c7a367'));let stalks=[];
 egg(paddy,-1.203,-.873,-.266,.514,.087,.599,jade);
 for(let i=0;i<9;i++){
  let t=2.4*i,x=-1.171+.155*cos(t),y=.287+.43*rand(),z=-.264+.372*sin(t),q=group(paddy,x,-.814,z);stalks.push(q);
  let pts=[[0,0,0],[.024,.487,0],[-.068,.923,0],[.038,y+.832,0]];tube(q,pts,.012,0xa3a437);
  for(let j=0;j<5;j++)leaf(q,0,.077+.162*j,0,.468+rand()*.216,.056+rand()*.061,.387+.591*rand(),j*2.4+t,j%2?green:jade);
  let b=group(q,.038,y+.832,0);b.rotation.y=.77*sin(t);
  let curve=f=>[.414*f,.074*sin(f*P)-.25*f*f,.026*sin(6*f)];tube(b,Array.from({length:16},(_,k)=>curve(k/15)),.008,0xa1a33e);
  for(let j=1;j<=13;j++)for(let s of [-1,1]){
   let [X,Y,Z]=curve(j/14);let o=bud(b,X+.023,Y-.039,Z+.024*s,.021,.064,.018,j%3?grainM:0xd4b84f);o.rotation.z=.96-.051*j;o.rotation.x=s*.38}
  batch(b)
 }
 let turn=(g,pts,c)=>mesh(g,new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),58),c);
 mortar.position.set(-.234,-.878,-.057);
 turn(mortar,[[0,.004],[.291,.004],[.316,.058],[.293,.174],[.318,.43],[.346,.506],[.34,.565],[.248,.565],[.223,.503],[.209,.33],[.114,.206],[0,.195]],stone);
 for(let j of [.082,.491])ring(mortar,0,j,0,j>.3?.341:.311,.012,oak).rotation.x=P/2;
 egg(mortar,0,.423,0,.225,.06,.221,grainM);let pestle=group(mortar);
 turn(pestle,[[0,0],[.093,.011],[.107,.067],[.071,.257],[.054,.787],[.08,.855],[.066,.899],[0,.923]],oak);
 for(let j=0;j<3;j++)ring(pestle,0,.718+.021*j,0,.062,.007,light).rotation.x=P/2;
 let sifter=group(tray,.882,-.324,-.297),bits=group(sifter),stray=[];
 patch(sifter,64,14,(a,b)=>[.547*b*cos(tau*a),.153*pow(b,4),.482*b*sin(tau*a)],light);
 for(let i=0;i<12;i++){let r=(i+1)/12;let o=ring(sifter,0,.153*pow(r,4),0,.547*r,i===11?.018:.005,i%2?wood:0xae763a);o.rotation.x=P/2;o.scale.y=.881}
 for(let i=0;i<36;i++){let t=tau*i/36;rod(sifter,[.477*cos(t),.088,.421*sin(t)],[.547*cos(t),.16,.482*sin(t)],.007,dark)}
 for(let j=0;j<221;j++){let a=rand()*tau,r=sqrt(rand());let o=bud(bits,.47*r*cos(a),.036+.092*pow(r,4)+.029*rand(),.386*r*sin(a),.028,.008,.014,j%3?0xb3c651:0x8eac37);o.rotation.y=rand()*P}batch(bits);
 for(let j=0;j<19;j++){let k=bud(sifter,0,0,0,.029,.006,.011,0xdeae54);stray.push(k)}
 let plate=group(lotus,.838,-.822,.458);egg(plate,0,0,0,.675,.057,.383,wood);
 let bigLeaf=group(plate),flakes=group(plate),fold=[];
 for(let s of [-1,1]){let o=group(bigLeaf);fold.push([o,s]);let f=(a,b)=>{let t=P*(a-.5);let r=b*(1+.059*cos(12*t));return [s*.617*cos(t)*r,.051+.067*r*r+.032*sin(8*t)*r*r,.381*sin(t)*r]};
  patch(o,62,15,f,green);for(let j=0;j<11;j++)tube(o,Array.from({length:11},(_,k)=>f(j/10,k/10)),.004,0x95b44e)}
 for(let j=0;j<514;j++){let a=rand()*tau,r=sqrt(rand()),o=bud(flakes,r*.396*cos(a),.096+.139*(1-r*r)+.029*rand(),r*.244*sin(a),.028,.007,.014,[0xadce5b,0x8cb048,0xc9d965][j%3]);o.rotation.y=tau*rand();o.rotation.z=(rand()-.5)*.646}batch(flakes);
 return u=>{let p=ease((u-.093)/.177)-ease((u-.478)/.141),s=ease((u-.338)/.183)-ease((u-.763)/.177),f=ease((u-.683)/.302);
  stalks.forEach((o,i)=>{o.rotation.z=.094*sin(u*9+i*.28)-.054;o.rotation.x=.072*cos(i+u*7)});
  pestle.position.y=.765-p*(.164+.176*cos(18*P*u));pestle.rotation.z=-.09-.147*(1-p);
  sifter.position.set(.882+.104*s*sin(u*36),-.324+.152*s,-.297+.177*s);sifter.rotation.set(.172+.142*s*cos(u*36),0,.107*s*sin(u*36));bits.position.x=.043*s*cos(36*u);
  stray.forEach((o,i)=>{let a=(i/19+3*u)%1;o.position.set(.356*sin(i*2)+.216*a,.093+.32*sin(P*a),.223*cos(i));o.rotation.y=11*a;o.visible=s>.14;o.scale.y=.006*s});
  fold.forEach(([o,j])=>o.rotation.z=j*(.993-.947*f));flakes.scale.set(.562+.438*f,.75+.25*f,.91+.09*f)}
};
scenes[12]=function(){
 const frame=mark(group(set),'Khung dệt minh hoạ','Hai trục gỗ giữ các sợi dọc căng đều.'),shuttle=mark(group(set),'Thoi và sợi ngang','Thoi mang sợi ngang qua khoảng trống giữa hai lớp sợi dọc.'),fabric=mark(group(set),'Nền thổ cẩm','Các dải chỉ nhiều màu làm nổi bật nền vải sẫm.'),dance=mark(group(set),'Dáng múa bằng hạt cườm','Hình cách điệu lấy cảm hứng từ tư thế dang tay trong điệu múa da dá.');
 const {base,patch}=V157;let post=grain('#894f2c'),indigo=grain('#202438',1),red=grain('#ab2b32',1),ivory=mat(0xfff6dc,.29,.08),flax=0xd6ae72;
 base(set,wood,-.91,1.682);
 for(let s of [-1,1]){
  let x=s*1.364;rounded(frame,x,-.812,0,.278,1.369,.122,.049,post).rotation.x=-P/2;
  box(frame,x,.018,-.238,.141,1.744,.153,post).rotation.x=-.383;
  rod(frame,[x,-.786,-.588],[x,.338,-.369],.048,light);rod(frame,[x,-.791,.505],[x,.201,-.32],.052,wood);
  for(let z of [-.604,.554])cylinder(frame,x,-.726,z,.034,.083,brass)
 }
 for(let [y,z] of [[.852,-.566],[-.646,.117]]){
  rod(frame,[-1.57,y,z],[1.57,y,z],.102,light,.102,36);
  for(let s of [-1,1]){rod(frame,[1.227*s,y,z],[1.306*s,y,z],.139,dark,.139,28);rod(frame,[1.453*s,y,z],[1.529*s,y,z],.129,brass,.129,24);egg(frame,1.574*s,y,z,.071,.095,.095,post)}
 }
 let bed=group(fabric,0,-.638,.199);bed.rotation.x=-.429;let warp=[],row=[],bands=group(bed);
 let beaded=group(dance);beaded.position.copy(bed.position);beaded.rotation.copy(bed.rotation);
 for(let j=0;j<83;j++){let x=(j-41)*.0285;let o=rod(bed,[x,0,-.019],[x,1.671,-.019],.0069,j%4?0xc5a372:flax,.0069,6);warp.push(o)}
 const lo=-1.17,hi=1.17;
 box(bands,0,.5,0,2.34,1,.016,indigo);
 for(let s of [-1,1])for(let j=0;j<4;j++)box(bands,(1.137-j*.039)*s,.5,.013,.031,1,.01,[red,0xe2ac45,0x286d65,red][j]);
 for(let j=0;j<10;j++){let y=[.031,.068,.102,.136,.198,.818,.856,.881,.925,.961][j];box(bands,0,y,.012,2.326,.016,.013,[red,0xd48228,0xe2b87e][j%3])}
 for(let i=0;i<4;i++){
  let x=(i-1.5)*.477;
  let bead=(a,b,c=ivory)=>{let o=bud(beaded,x+a*.032,.661+b*.037,.037,.018,.019,.015,c);row.push([o,.661+b*.037])};
  for(let j=-1;j<2;j++)for(let k=4;k<7;k++)if(abs(j)+abs(k-5)<2)bead(j,k);
  for(let k=0;k<4;k++)bead(0,k,k===2?0xffb730:ivory);
  for(let s of [-1,1]){
   for(let j=1;j<6;j++)bead(s*j,2+abs(j-3),ivory);
   bead(s*5,5);bead(s*5,6);bead(s*6,6);
   for(let j=1;j<=5;j++){bead(s*Math.ceil(j*.69),-j);if(j>2)bead(s*(Math.ceil(j*.69)-1),-j,0xd54b30)}
   for(let j=0;j<3;j++)bead(s*2,-6-j);
   bead(s*3,-8);bead(s*4,-8)
  }
 }
 for(let j=0;j<19;j++){let x=(j-9)*.109;let o=box(beaded,x,.245,.026,.058,.058,.011,j%2?0xd69229:red);o.rotation.z=P/4;row.push([o,.245])}
 for(let j=0;j<21;j++){let x=(j-10)*.098;for(let k=0;k<2;k++){let h=1.064+.102*k,o=box(beaded,x,h,.027,.062,.062,.009,k===j%2?0xd69525:red);o.rotation.z=P/4;row.push([o,h])}}  let tool=group(shuttle);tool.position.copy(bed.position);tool.rotation.copy(bed.rotation);let boat=group(tool),reed=group(tool);
 patch(boat,48,10,(a,b)=>{let x=a*2-1,w=.093*pow(1-abs(x),.46);return [.381*x,w*sin(b*tau),w*cos(b*tau)]},post);
 rod(boat,[-.18,0,.073],[.18,0,.073],.043,red,.043,24);for(let s of [-1,1])rod(boat,[.18*s,0,.073],[.22*s,0,.073],.054,light);
 let thread=box(tool,0,0,0,1,.011,.012,red);
 box(reed,0,0,.034,2.49,.063,.079,dark);for(let j=0;j<41;j++)box(reed,(j-20)*.057,0,.091,.012,.117,.012,brass);batch(reed);
 return u=>{let f=ease(u),top=.193+1.245*f,t=u*5*P,dx=-.924*cos(t),edge=sin(t)>=0?lo:hi;
  bands.scale.y=top;row.forEach(([o,y])=>{o.visible=y<=top-.012});
  warp.forEach((o,i)=>o.position.z=-.019+(i%2?1:-1)*.032*sin(t));
  boat.position.set(dx,top+.057,.123);reed.position.y=top+.141+.058*abs(sin(t));thread.position.set((dx+edge)/2,top+.024,.058);thread.scale.x=abs(edge-dx)}
};
scenes[13]=function(){
 const rack=mark(group(set),'Giá tre','Khung đỡ nghiêng giữ các ống tre ở những độ cao khác nhau.'),pipes=mark(group(set),'Dãy ống tre','Các ống dài ngắn khác nhau được xếp thành dãy.'),cord=mark(group(set),'Dây buộc','Dây nối hai bên giữ các ống tre trên giá.'),sticks=mark(group(set),'Đôi dùi gõ','Đầu dùi chạm vào ống rồi bật lên. Hãy tưởng tượng âm thanh qua lời văn.');
 const {base,patch}=V157,reed=grain('#d59b4c'),gold=grain('#eaba62'),lacquer=grain('#713f27'),green=grain('#648044',1),rattan=grain('#976334');
 base(set,green,-.91,1.873);let beams=[],beaters=[];
 for(let s of [-1,1]){
  let A=[1.219*s,-.823,.706],B=[.63*s,.91,-.577],C=[.71*s,-.831,-.742];
  rod(rack,A,B,.043,lacquer,.038,18);rod(rack,C,B,.048,reed,.04,18);rod(rack,A,C,.041,lacquer);
  for(let [x,y,z]of [A,C])egg(rack,x,y,z,.095,.072,.118,lacquer);
  for(let i=0;i<4;i++)ring(rack,.635*s,.746+i*.026,-.592,.057,.009,rattan).rotation.x=.087;
  let points=Array.from({length:12},(_,j)=>[s*(1.104-.0524*j),-.679+.141*j,.657-.114*j]);tube(cord,points,.014,dark)
 }
 rod(rack,[-.781,.867,-.581],[.781,.867,-.581],.049,gold,.049,24);rod(rack,[-1.188,-.751,.518],[1.188,-.751,.518],.052,lacquer,.052,24);
 for(let i=0;i<11;i++){
  let y=-.641+.138*i,z=.666-.114*i,w=1.271-.061*i,r=.087-.0015*i,o=group(pipes,0,y,z);beams.push(o);
  let f=(a,b,inner)=>{let t=tau*b,R=r-(inner?.011:0),end=w-.194*max(0,sin(t)+.019)*(.97-.026*i);return [-w+(end+w)*a,R*sin(t),R*cos(t)]};
  patch(o,24,32,(a,b)=>f(a,b,false),i%3?reed:gold);
  patch(o,12,32,(a,b)=>f(a,b,true),rattan);
  for(let end of [0,1])patch(o,32,2,(a,b)=>{let p=f(end,a,false),q=f(end,a,true);return p.map((x,k)=>x*(1-b)+q[k]*b)},gold);
  rod(o,[-w,0,0],[-w+.022,0,0],r*.953,lacquer,r*.953,24);
  for(let s of [-1,1]){let a=s*(1.104-.0524*i);
   ring(o,a,0,0,r+.002,.009,dark).rotation.y=P/2;
   ring(o,a-.017*s,0,0,r+.003,.008,rattan).rotation.y=P/2;
   ring(o,s*(w*.69),0,0,r+.001,.005,rattan).rotation.y=P/2}
 }
 for(let s of [-1,1]){
  let g=group(sticks);beaters.push([s,g]);rod(g,[0,0,0],[s*.525,.224,.488],.012,reed,.024,18);
  rod(g,[s*.405,.173,.377],[s*.551,.235,.515],.029,lacquer,.034,18);
  egg(g,0,0,0,.063,.052,.062,0x533224);
  for(let j=0;j<6;j++){let p=.793+j*.039;rod(g,[s*.525*p,.224*p,.488*p],[s*.525*(p+.014),.224*(p+.014),.488*(p+.014)],.032,brass)}
 }
 let side=group(rack);for(let j=0;j<20;j++){let s=j%2?1:-1;V157.flora(side,s*(1.169+rand()*.42),-.883,.319-rand()*1.085,.163+.273*rand(),7)}batch(side);
 return u=>{let count=6*u;beams.forEach((o,i)=>{let moment=[1,4,7,9,6,3,0].indexOf(i),k=count-moment;let wobble=moment>=0&&k>=0&&k<1?.022*sin(k*22)*pow(1-k,3):0;o.rotation.z=wobble;o.position.y=-.641+.138*i+wobble*.5});
  let notes=[1,4,7,9,6,3,0,5,8];for(let [s,g]of beaters){
   let phase=s<0?count:count-1,n=Math.floor(phase/2),t=phase*.5-n,first=max(0,n*2+(s>0?1:0)),a=notes[first],b=notes[max(0,n*2+(s>0?3:2))],k=a+(b-a)*ease(t),rise=sin(P*t);
   g.position.set(s*(.287+.035*cos(t*P)), -.641+.138*k+.101-.0015*k+.294*rise,.666-.114*k+.086+.064*rise);g.rotation.z=s*(.085+.145*rise)}
 }
};
scenes[14]=function(){
 const field=mark(group(set),'Bông súng','Cánh hoa hồng xoè trên mặt nước, cạnh những chiếc lá tròn.'),fish=mark(group(set),'Cá lòng tong','Đàn cá nhỏ lách qua những cuống lá sát mặt nước.'),boat=mark(group(set),'Ghe máy','Ghe rẽ nước, gợi nhịp sống tấp nập trên đường về thăm ông.'),waves=mark(group(set),'Sóng nước','Những làn sóng lan rộng khiến lá súng bồng bềnh.');
 const {patch,hull,sea,flora}=V157,water=sea(set),soil=grain('#7d793e',1),moss=grain('#537934',1),olive=grain('#8ca33e',1);
 let banks=group(set);
 for(let j=0;j<24;j++){let x=-1.521+j*.132,z=-.743+.066*sin(x*4);egg(banks,x,-.819,z,.237,.112+rand()*.113,.189,soil);flora(banks,x,-.734,z,.276+.339*rand(),8)}
 for(let i=0;i<12;i++){let x=1.37*rand()-1.5,z=-.797+rand()*.176,y=.397+.452*rand();
  let t=group(banks,x,-.739,z);t.rotation.z=-.113+.248*rand();rod(t,[0,0,0],[.022,y,0],.008,olive,.005);egg(t,.022,y,0,.02,.11,.019,0x984927);
  leaf(t,0,.028,0,.607,.056,.39,rand()*tau,moss)}
 batch(banks);let hut=group(banks,1.001,-.667,-.696);hut.rotation.y=-.191;for(let s of [-1,1])for(let j of [-1,1])rod(hut,[s*.306,-.143,j*.178],[s*.306,.602,j*.178],.024,dark);box(hut,0,.254,0,.839,.043,.487,wood);box(hut,0,.467,0,.709,.394,.379,light);box(hut,-.091,.442,.195,.147,.328,.021,dark);for(let s of [-1,1]){box(hut,.225*s,.501,.205,.115,.137,.019,0x37645f);box(hut,0,.74,.141*s,.923,.052,.361,grain('#9a533b')).rotation.x=s*.565;for(let i=0;i<15;i++)rod(hut,[-.439+i*.062,.861,0],[-.439+i*.062,.666,.297*s],.009,0xc07351)}for(let j=0;j<4;j++)box(hut,-.091,.24-.061*j,.293+.05*j,.211,.022,.071,wood);let pads=[];
 for(let [x,z,r,b]of [[-1.333,.355,.327,1],[-.921,.672,.319,1],[-1.379,.771,.211,0],[-.52,.617,.261,0],[.365,.716,.245,0],[.828,.641,.311,1],[1.341,.361,.333,1],[1.359,.796,.231,0]]){
  let o=group(field,x,-.794,z);pads.push([o,x,z]);let start=rand()*tau;
  let surface=(a,b)=>{let t=start+a*(tau-.381),R=r*b*(1+.032*sin(19*t));return [R*cos(t),.014*b*b+.01*sin(t*7)*b*b,.776*R*sin(t)]};
  patch(o,54,12,surface,b?moss:olive);
  for(let k=0;k<12;k++)tube(o,Array.from({length:9},(_,j)=>surface(k/11,j/8)),.0026,0xbcc660,10);
  if(b){
   let lily=group(o,-.043,0,-.057);lily.scale.setScalar(.83+r*.79);tube(lily,[[0,0,0],[.011,.111,0],[-.019,.235,.02]],.011,0x729143);
   for(let j=0;j<24;j++){let a=j*2.4,k=j/24,petal=group(lily,-.019,.224,.02);petal.rotation.y=a;petal.rotation.x=1.161-.92*k;
    patch(petal,6,12,(p,t)=>[(p-.5)*(.09-.031*k)*pow(sin(t*P),.72),t*(.181-.061*k),.031*sin(t*P)-.021*abs(p-.5)],j<9?0xc13f74:j<17?0xf478a3:0xffc2dc)}
   egg(lily,-.019,.288,.02,.053,.036,.051,0xfac337)
  }
 }
 let school=[];for(let i=0;i<6;i++){let g=group(fish),tail=group(g,-.098,0,0);school.push([g,tail]);
  egg(g,0,0,0,.119,.027,.036,mat(0xa6cabc,.29,.36));egg(g,.012,.016,0,.094,.014,.031,0x436b62);
  for(let s of [-1,1]){bud(g,.073,.01,.028*s,.009,.009,.007,0x172e2d);egg(tail,-.028,0,s*.018,.049,.009,.019,0xe79045).rotation.y=.51*s}
 }
 let motor=group(boat);hull(motor,1.238,.197,.401,grain('#915738'));let cobalt=grain('#216273',1);
 for(let s of [-1,1]){tube(motor,[[-.61,.215,0],[-.43,.214,s*.156],[.033,.197,s*.201],[.44,.21,s*.151],[.61,.217,0]],.017,cobalt);for(let j=0;j<2;j++)rod(motor,[-.314+j*.442,.186,.133*s],[-.314+j*.442,.528,.133*s],.011,dark)}
 patch(motor,12,20,(a,b)=>[-.417+.682*a,.524+.101*sin(P*b),.461*(b-.5)],cobalt);
 for(let k=0;k<8;k++)tube(motor,Array.from({length:9},(_,j)=>[-.413+k*.095,.531+.101*sin(P*j/8),.46*(j/8-.5)]),.006,0xf3d68c);
 rounded(motor,-.436,.306,0,.142,.141,.176,.021,steel);tube(motor,[[-.474,.359,0],[-.513,.455,0],[-.57,.455,0]],.016,steel);
 for(let j=0;j<3;j++)for(let k=0;k<2;k++)cylinder(motor,.243+.104*j,.247,(k-.5)*.128,.051,.107,light,.061,14);
 let rider=group(motor,-.201,.198,.048);cylinder(rider,0,.108,0,.068,.184,0xd59a2f,.051);egg(rider,.012,.242,0,.066,.073,.064,0xbb774e);cylinder(rider,.012,.318,0,.131,.088,light,.005,24);for(let s of [-1,1])tube(rider,[[0,.169,s*.042],[.055,.11,s*.077],[.118,.149,s*.052]],.021,0xeab34e);for(let s of [-1,1])for(let j=0;j<4;j++)tube(waves,Array.from({length:13},(_,k)=>[-.172-.07*k-.038*j,0,s*(.145+.019*k+.039*j+.016*sin(.83*k))]),.008,0xeefff4);
 return u=>{water(u);let x=-.856+1.724*ease(u),t=18*u;motor.position.set(x,-.855+.014*cos(t),-.224+.061*sin(4*u));motor.rotation.set(.061*cos(t),-.14+.27*u,.038+.026*sin(t));waves.position.copy(motor.position);waves.position.y=-.813;waves.scale.x=.382+.452*sin(P*u);
  for(let [o,X,z]of pads){let q=11*(X-x),a=.027+.081*Math.exp(-pow(q/6,2));o.position.y=-.795+.017*sin(q);o.rotation.set(.082+.61*a*sin(q),.1*sin(t+X),a*cos(q))}
  school.forEach(([g,tail],i)=>{g.position.set(-.79+.22*i+.61*u,-.808+.009*sin(i+t),.243+.086*sin(i*3+t*.36));g.rotation.y=.225*sin(i*3+t*.36);tail.rotation.y=.67*sin(t*2+i)})}
};
scenes[15]=function(){
 const floor=mark(group(set),'Ván đáy','Một tấm ván dài, thuôn dần ở hai đầu, làm đáy xuồng.'),boards=mark(group(set),'Hai ván be','Hai bên thành xuồng ghép từ hai tấm ván be.'),boat=mark(group(set),'Mái chèo','Lưỡi chèo gạt nước giúp xuồng tiến về phía trước.'),cargo=mark(group(set),'Sản vật trên xuồng','Những giỏ quả gợi cảnh xuồng chở hàng đến chợ nổi.');
 const {sea,patch}=V157,water=sea(set),base=grain('#8c4a2c'),plank=grain('#a45a30'),trim=grain('#563525'),bamboo=grain('#c5924c'),oar=grain('#b67a3c');
 let parts=[floor,boards,boat,cargo],sides=[],ribs=group(floor),goods=group(cargo);
 let curve=a=>{let q=2*a-1;return {q,x:1.474*q,y:.135*pow(abs(q),3.7),w:.328*(1-pow(abs(q),2.24))+.009}};
 const keel=(a,b)=>{let {x,y,w}=curve(a);return [x,y,(2*b-1)*w]};
 for(let s of [0,1])patch(floor,64,8,(a,b)=>{let [x,y,z]=keel(a,b);return [x,y-.047*s,z]},base);
 for(let s of [-1,1]){
  patch(floor,55,2,(a,b)=>{let {x,y,w}=curve(a);return [x,y-b*.047,w*s]},trim);
  let g=group(boards);sides.push([g,s]);
  const shape=(a,b,k=0)=>{let {q,x,y,w}=curve(a);return [x+.034*b*q,y+.31*b+.064*b*pow(abs(q),3),s*(w*(1+.443*b)+.016*k)]};
  for(let k of [0,1])patch(g,76,9,(a,b)=>shape(a,b,k),plank);
  for(let t of [0,1])patch(g,74,3,(a,b)=>shape(a,t,b),trim);
  for(let j of [0,.79,1])tube(g,Array.from({length:43},(_,i)=>shape(i/42,j,1)),j===1?.018:.009,j===.79?0xe7af59:trim,66);
  for(let j=1;j<=14;j++){let [x,y,z]=shape(j/15,.623,1.03);bud(g,x,y,z,.013,.013,.013,brass)}
  for(let j=1;j<6;j++){let a=j/6;rod(g,shape(a,.06),shape(a,.95),.021,trim)}
  batch(g)
 }
 for(let j=0;j<3;j++){let a=[.21,.446,.79][j],{x,y,w}=curve(a);rounded(ribs,x,y+.238,0,.173,2.52*w,.035,.016,light).rotation.x=-P/2;
  box(ribs,x,y+.041,0,.067,.062,1.96*w,trim)}
 for(let [x,z,r,c]of [[.192,.126,.215,0xd79027],[.222,-.234,.16,0x7eab43],[.601,.007,.18,0xcb5634],[-.443,-.065,.208,0xc7b132]]){
  let basket=group(goods,x,.034,z);cylinder(basket,0,.125,0,r*.74,.251,bamboo,r,24);
  for(let j=0;j<7;j++)ring(basket,0,.021+j*.038,0,r*(.76+.039*j),.008,j%2?light:wood).rotation.x=P/2;
  for(let j=0;j<17;j++){let a=tau*j/17;rod(basket,[r*.732*cos(a),.005,r*.732*sin(a)],[r*cos(a),.242,r*sin(a)],.005,0xe6bc78)}
  for(let j=0;j<14;j++){let a=2.4*j,q=sqrt(j/14),x=r*.759*q*cos(a),z=r*.759*q*sin(a),y=.248+.123*(1-q*q);
   egg(basket,x,y,z,r*.29,r*.291,r*.274,c);leaf(basket,x,y+.039,z,.078,.047,.937,a,0x467637)}
  batch(basket)
 }
 let paddle=group(boat,-.704,.53,.46);rod(paddle,[0,-.516,0],[0,.704,0],.022,oar,.018);
 egg(paddle,0,.714,0,.063,.029,.027,trim);
 patch(paddle,24,18,(a,b)=>{let r=.081*pow(sin(b*P*.84+.38),.622);return [r*cos(tau*a),-.416-.412*b,.023*sin(tau*a)]},oar);
 for(let j=0;j<3;j++)ring(paddle,0,-.382+.025*j,0,.024,.006,trim).rotation.x=P/2;
 let ripple=[];
 for(let j=0;j<3;j++){let o=ring(boat,-.893,.053,.657,.167,.007,0xe8f6df);o.rotation.x=P/2;ripple.push(o)}
 let flowers=group(set,1.49,-.866,-.619);
 for(let j=0;j<5;j++){let t=2.4*j,l=.497+.139*j,dx=.207*cos(t)-.22;let path=Array.from({length:13},(_,k)=>{let b=k/12;return [dx*b*b,l*b,.236*sin(t)*b]});
  tube(flowers,path,.012,0x52723a);for(let k=3;k<12;k++){let [x,y,z]=path[k];leaf(flowers,x,y,z,.113,.055,1.03,2.4*k,0x4a8437);
   if(k>6)for(let i=0;i<3;i++)bud(flowers,x+.054*cos(k*2+i),y-.023,z+.063*sin(k*2+i),.027,.056,.028,i%2?0xffdf32:0xf1b421).rotation.z=-.51+i*.427}}
 batch(flowers);
 return u=>{water(u);let f=ease(u/.527),load=ease((u-.421)/.275),t=18*(u-.667),stroke=ease((u-.645)/.355);
  for(let g of parts){g.position.set(-.173+.306*stroke,-.801+.024*sin(12*u),-.071);g.rotation.set(.046*sin(11*u),-.134+.192*stroke,.014*cos(16*u))}
  sides.forEach(([o,s])=>{o.position.set(0,.468*(1-f),s*.451*(1-f));o.rotation.x=s*.214*(1-f)});
  ribs.position.y=.552*(1-f);goods.position.y=(1-load)*.67;goods.scale.setScalar(.001+.999*load);
  paddle.position.set(-.664,.548+.137*cos(t)*load,.447);paddle.rotation.set(-.344,-.13,1.21*(1-load)+.628*sin(t)*load);
  ripple.forEach((o,i)=>{let k=(u*2.9+i/3)%1;o.position.x=-.68+.402*sin(t);o.scale.setScalar(.001+load*(.3+.74*k));o.scale.y*=.642})}
};
scenes[16]=function(){
 const trees=mark(group(set),'Tán đước','Những tán cây xanh nối tiếp nhau gợi sức sống của rừng ngập mặn.'),roots=mark(group(set),'Rễ chống','Rễ đước toả từ thân xuống bùn, giúp cây đứng vững.'),mud=mark(group(set),'Bãi bồi','Khi nước rút, bùn ướt cùng nhiều dấu vết sinh vật lộ ra.'),crab=mark(group(set),'Chú còng','Dáng còng chạy ngang là một chi tiết liên tưởng thêm về bãi bồi.');
 const {patch,sea}=V157,tide=group(set),water=sea(tide),silt=grain('#856248',1),wet=grain('#65513f',1),bark=grain('#74513a'),bark2=grain('#8a5932'),green=grain('#3f783a',1),lime=grain('#739434',1);
 let bank=(x,z)=>-.809+.254*ease((.714-z+.141*sin(3*x))/.986)+.025*sin(6*x+4*z)+.019*sin(14*z-2*x);
 patch(mud,94,55,(a,b)=>{let x=3.364*(a-.5),z=1.794*(b-.5);return [x,bank(x,z),z]},silt);
 for(let s of [-1,1])for(let i=0;i<2;i++)patch(mud,58,4,(a,b)=>{let x=i?1.682*s:3.364*(a-.5),z=i?1.794*(a-.5):.897*s;return [x,-.884+b*(bank(x,z)+.884),z]},wet);
 let detail=group(mud);
 for(let j=0;j<135;j++){let x=rand()*3.093-1.547,z=rand()*1.507-.727;bud(detail,x,bank(x,z),z,.023+.059*rand(),.014,.021+rand()*.027,j%2?wet:0xaa8962)}
 for(let j=0;j<83;j++){let x=rand()*3.03-1.53,z=rand()*.717-.44;bud(detail,x,bank(x,z)+.052,z,.017,.054+.096*rand(),.016,bark)}
 batch(detail);
 let foliageG=[];
 for(let [x,z,h,r]of [[-1.039,-.219,1.418,.626],[.966,-.238,1.353,.648],[.214,-.581,1.187,.504],[-.436,-.613,1.086,.376],[1.401,-.657,1.114,.314]]){
  let y=bank(x,z),lean=rand()*.119-.056;let point=b=>[x+.076*sin(b*7)+lean*b,y+h*b,z+.044*sin(b*6)];
  let trunk=Array.from({length:14},(_,i)=>point(.173+.827*i/13));tube(trees,trunk,.065,bark);
  for(let j=0;j<10;j++){
   let t=j*2.4,d=r*(.52+.41*rand()),dx=cos(t)*d,dz=sin(t)*d,b=.265+rand()*.18;
   let [a,c,e]=point(b),X=x+dx,Z=max(-.839,z+dz),end=bank(X,Z)-.056;
   let path=[[a,c,e],[a+.33*dx,c-.079,e+.25*dz],[x+.822*dx,end+.178,z+.793*(Z-z)],[X,end,Z]];
   tube(roots,path,.031+rand()*.013,j%2?bark:bark2);
   if(j%2===0)tube(roots,[path[1],[x+.636*dx-.115,end+.147,z+.647*(Z-z)],[X-.115,end,Z+.079]],.018,bark)
  }
  let crown=group(trees,...point(.72));foliageG.push(crown);
  for(let j=0;j<10;j++){
   let t=j*2.4,d=(.215+.157*rand())*h,dx=d*cos(t),dz=d*sin(t),dy=.329+.138*sin(1.5*j)-.193*d;
   branch(crown,[0,-.078,0],[dx,dy,dz],.034,bark);bud(crown,dx,dy,dz,.193,.122,.165,j%2?green:lime);
   for(let i=0;i<13;i++){let a=i*2.4;leaf(crown,dx+.119*cos(a),dy+.052*sin(a),dz+.117*sin(a),.134+.095*rand(),.075+.045*rand(),.63+rand()*1.683,a,i%3?green:lime)}
  }batch(crown)
 }
 let legs=[],claws=[];egg(crab,0,.091,0,.132,.077,.104,0xc35c31);egg(crab,0,.065,.038,.123,.051,.081,0xe8b36f);
 for(let s of [-1,1]){
  rod(crab,[s*.048,.116,.06],[s*.068,.165,.078],.013,0xc46732);egg(crab,s*.068,.167,.078,.018,.023,.02,0x231e26);
  for(let i=0;i<4;i++){let g=group(crab,.075*s,.064,(i-1.5)*.046);legs.push([g,s,i]);
   rod(g,[0,0,0],[.091*s,.027,.027*(i-1)],.014,0xba5128);rod(g,[.091*s,.027,.027*(i-1)],[.149*s,-.064,.056*(i-1)],.015,0xd58e4f,.003)}
  let hand=group(crab,.087*s,.071,.079);claws.push([hand,s]);hand.scale.setScalar(s===1?1.22:.76);rod(hand,[0,0,0],[.071*s,.064,.056],.021,0xe38c39);
  egg(hand,.089*s,.098,.067,.063,.053,.043,0xef913a);for(let i of [-1,1])egg(hand,(.089+i*.036)*s,.148,.066,.016,.061,.019,0xf5bc70).rotation.z=.28*i*s
 }
 return u=>{water(u);let f=ease(u),t=u*31;let waterLevel=.337-.266*f+.016*sin(t*.41);tide.children[2].position.y=waterLevel;tide.children[3].position.y=waterLevel;
  let x=-.674+1.334*ease((u-.19)/.787),z=.407+.105*sin(4*u);crab.position.set(x,bank(x,z)+.009*abs(sin(t)),z);crab.rotation.y=.187*sin(5*u);
  for(let [o,s,i]of legs)o.rotation.z=s*.213*sin(t+i*P*.97);for(let [o,s]of claws)o.rotation.z=s*(.162+.36*sin(11*u+s));
  foliageG.forEach((o,i)=>{o.rotation.z=.049*sin(9*u+i*.695);o.rotation.x=.036*cos(8*u+i)})}
};


scenes[17]=function(){
 const court=mark(group(set),'Sân lát gạch','Mô hình lắp ghép gợi một góc sân di tích. Các hình trang trí đều được sáng tạo mới.'),tortoise=mark(group(set,0,-.761,.105),'Rùa đá','Hình rùa bằng đá làm bệ đỡ bia. Em hãy quan sát phần mai và bốn chân.'),stone=mark(group(tortoise,0,.317,-.087),'Bia tiến sĩ','Bia ghi danh người đỗ đạt, cho thấy người xưa trân trọng việc học và người tài.'),roof=mark(group(set,0,.712,-.064),'Mái che','Mô hình mái ngói nhắc em về việc bảo vệ những chứng tích lâu đời.');
 const tile=grain('#b56343',1),rock=grain('#888777',1),shale=grain('#575f59',1),ochre=grain('#784027'),sand=grain('#c2af92',1);
 V157.base(court,dark,-.91,1.914);
 for(let i=0;i<12;i++)for(let j=0;j<6;j++)box(court,-1.54+i*.28,-.867,-.75+j*.3,.274,.061,.292,(i+j)%4?tile:0xb96c4d);
 rounded(court,0,-.81,0,1.869,1.495,.084,.118,rock).rotation.x=-P/2;
 for(let k of [-1,1])for(let z of [-.546,.441]){
  let x=k*1.048;
  cylinder(court,x,-.78,z,.139,.127,shale,.111,8);cylinder(court,x,-.68,z,.11,.083,sand,.098,12);
  cylinder(court,x,.001,z,.073,1.366,ochre,.061);
  for(let y of [-.591,.542,.617])cylinder(court,x,y,z,.084,.037,brass);
  box(court,x,.622,z,.231,.124,.161,dark);
  rod(court,[x,.349,z],[x-k*.266,.642,z],.042,ochre,.055)
 }
 for(let k of [-1,1]){
  let x=k*1.464;
  cylinder(court,x,-.684,.112,.148,.296,0x416666,.209);ring(court,x,-.529,.112,.204,.018,brass).rotation.x=P/2;
  for(let i=0;i<16;i++){let a=i*2.4;leaf(court,x,-.539,.11,.323+.273*rand(),.134,.27+.973*rand(),a)}
 }
 batch(court);
 egg(tortoise,0,.159,0,.677,.213,.457,rock);egg(tortoise,0,.212,-.015,.593,.164,.389,shale);
 for(let k of [-1,1]){
  for(let i of [-1,1]){egg(tortoise,k*.456,.072,i*.287,.192,.067,.141,rock);for(let j=-1;j<=1;j++)bud(tortoise,k*.481+j*.066,.05,i*.393,.039,.041,.053,shale)}
  egg(tortoise,.102*k,.17,.619,.041,.037,.053,shale);egg(tortoise,k*.117,.177,.651,.019,.022,.027,0x222827)
 }
 egg(tortoise,0,.134,.502,.14,.125,.237,rock);egg(tortoise,0,.137,.644,.151,.118,.155,rock);
 tube(tortoise,[[-.116,.129,.734],[0,.114,.794],[.116,.129,.734]],.007,shale);
 for(let i=-3;i<=3;i++)for(let s of [-1,1]){let x=i*.132;bud(tortoise,x,.313-.128*x*x,s*(.226-.19*x*x),.092,.036,.087,rock)}
 batch(tortoise);
 rounded(stone,0,.075,0,1.122,.139,.373,.055,shale);rounded(stone,0,.48,0,.947,.824,.183,.067,rock);
 rounded(stone,0,.522,.099,.766,.661,.025,.022,shale);egg(stone,0,.879,0,.466,.201,.086,rock);
 for(let i=-4;i<=4;i++)for(let j=0;j<11;j++){
  let x=i*.074,y=.261+.048*j;
  box(stone,x,y,.118,.034,.007,.004,0xa59d81);box(stone,x+.006*sin(i*2+j),y+.004,.119,.006,.027,.005,0xb6ad8b)
 }
 for(let i=0;i<10;i++){let q=i*P/5;egg(stone,.064*cos(q),.933+.064*sin(q),.089,.048,.016,.015,shale).rotation.z=q}
 egg(stone,0,.933,.095,.035,.035,.015,sand);batch(stone);
 for(let k of [-1,1]){
  box(roof,0,0,k*.498,2.609,.104,.145,ochre);
  const F=(a,b)=>{let x=(a*2-1)*(1.26+.191*b);return [x,.397-.457*b+.111*b*b+.105*pow(abs(x/1.45),6),k*b*.834]};
  V157.patch(roof,34,11,F,tile);
  for(let i=0;i<=32;i++)tube(roof,Array.from({length:9},(_,j)=>F(i/32,j/8)),.021,i%3?0x98452a:0xad5337,10);
  tube(roof,Array.from({length:27},(_,j)=>F(j/26,1)),.036,ochre,38);
  tube(roof,[[k*1.11,.397,0],[k*1.284,.45,0],[k*1.372,.563,0]],.048,shale);
 }
 rod(roof,[-1.262,.404,0],[1.262,.404,0],.063,shale,.063,24);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);tortoise.scale.set(.58+.42*a,.26+.74*a,.58+.42*a);stone.scale.y=.009+.991*b;roof.scale.set(.049+.951*c,.107+.893*c,.073+.927*c);roof.visible=u>2/3}
};
scenes[18]=function(){
 const bench=mark(group(set,0,-1.068,.013),'Sập gỗ','Sập là đồ dùng có mặt phẳng rộng, thường làm bằng gỗ, dùng để ngồi hoặc nằm.'),basket=mark(group(bench,-.532,.585,.078),'Giỏ đào','Giỏ quà do người biên soạn tưởng tượng, gợi lòng biết ơn thầy cô.'),fruit=mark(group(basket),'Trái đào','Mỗi trái đào có một rãnh nhỏ, cuống ngắn và lá thuôn.'),books=mark(group(bench,.911,.594,-.061),'Sách cũ','Những trang sách gợi bài học vỡ lòng, bài học đầu tiên khi mới đi học.');
 const lacquer=grain('#743920'),bark=grain('#4c281d'),cane=grain('#ce9551'),line=0x936235,ivory=grain('#f1d5a4',1);
 for(let s of [-1,1])for(let t of [-1,1]){
  let x=1.283*s,z=.551*t;rod(bench,[x,.063,z],[x,.479,z],.086,lacquer,.129,8);
  egg(bench,x,.063,z,.129,.064,.119,bark);rounded(bench,x,.389,z,.235,.133,.194,.036,bark)
 }
 rounded(bench,0,.488,0,3.015,1.473,.18,.102,lacquer).rotation.x=-P/2;
 rounded(bench,0,.566,0,3.053,1.501,.035,.07,wood).rotation.x=-P/2;
 for(let k of [-1,1]){
  rounded(bench,0,.358,.606*k,2.633,.176,.088,.032,bark);
  for(let i=-7;i<=7;i++){let a=box(bench,i*.158,.363,k*.656,.074,.074,.012,brass);a.rotation.z=P/4}
  rod(bench,[-1.413,.487,k*.743],[1.413,.487,k*.743],.013,brass)
 }
 batch(bench);
 for(let i=0;i<10;i++){let y=.029+i*.033;ring(basket,0,y,0,.489+.219*sqrt(i/9),.023,i%2?cane:light).rotation.x=P/2}
 cylinder(basket,0,.031,0,.495,.055,cane);
 for(let j=0;j<32;j++){let q=j*tau/32;let pts=Array.from({length:10},(_,i)=>{let r=.489+.219*sqrt(i/9)+.019*(i%2?1:-1);return [r*cos(q),.029+.033*i,r*sin(q)]});tube(basket,pts,.013,line,16)}
 ring(basket,0,.355,0,.709,.038,wood).rotation.x=P/2;
 for(let k of [-1,1])tube(basket,Array.from({length:27},(_,i)=>[.685*cos(i*P/26),.319+.835*sin(i*P/26),-.147+.032*k]),.028,k>0?wood:cane,40);
 const peach=texture((c,n)=>{let g=c.createLinearGradient(40,0,400,n);g.addColorStop(0,'#b93632');g.addColorStop(.4,'#f47950');g.addColorStop(.69,'#ffba61');g.addColorStop(1,'#f9ce82');c.fillStyle=g;c.fillRect(0,0,n,n);for(let j=0;j<6500;j++){c.fillStyle=j%2?'#bd463333':'#fff3c854';c.fillRect(n*rand(),n*rand(),2.5,1.6)}});
 const arr=[];
 for(let [i,[x,y,z]]of [[-.27,.292,-.221],[.246,.298,-.228],[-.244,.312,.238],[.241,.318,.244],[.02,.65,.037]].entries()){
  let f=group(fruit,x,y,z);f.rotation.y=-.739+i*.351;f.rotation.z=.156*sin(4*i);
  V157.patch(f,44,32,(a,b)=>{let q=tau*a,t=P*b,l=cos(t),r=.267*sin(t)*(1-.088*l)*(1-.109*pow(max(0,cos(q)),24));return [r*sin(q),.267*l-.064*pow(max(0,l),15),r*cos(q)]},peach);
  rod(f,[0,.177,0],[.026,.303,0],.017,dark,.01);let l=leaf(f,.015,.25,0,.26,.118,1.477,i%2?1.52:-1.65,0x4e792e);l.rotation.z=.24;
  arr.push({f,x,y,z})
 }
 for(let j=0;j<3;j++){
  let g=group(books,0,.081+j*.157,.031*j);g.rotation.y=[.19,-.068,.076][j];
  let shade=[0x683a2b,0x3e655f,0x243e51][j];box(g,0,0,0,.782,.117,.964,ivory);
  for(let k of [-1,1])rounded(g,0,k*.067,0,.828,.989,.019,.031,shade).rotation.x=-P/2;
  rod(g,[-.403,0,-.491],[-.403,0,.491],.074,shade);
  for(let i=-2;i<=2;i++)tube(g,[[-.429,-.073,i*.163],[-.48,0,i*.163],[-.427,.078,i*.163],[-.311,.079,i*.163]],.009,ivory)
 }
 const card=mark(group(books,0,.473,.045),'Thiệp cảm ơn','Em hãy nghĩ một lời chúc có cả việc thầy cô đã làm và tình cảm của em.');
 rounded(card,0,.026,0,.694,.441,.02,.032,ivory).rotation.x=-P/2;
 badge(card,0,.051,0,.628,.328,'Tri ân','#8a3325','#f1d5a4',.48).rotation.x=-P/2;
 return u=>{let a=ease(u*3),b=ease(3*u-1),c=ease(3*u-2);
  for(let [i,{f,x,y,z}]of arr.entries()){let t=i<3?1:i===3?a:b;f.scale.setScalar(.012+.988*t);f.position.set(x+.363*(1-t),y+.312*sin(P*t),z+.171*(1-t))}
  card.position.set(.219*(1-c),.473+.309*sin(P*c),.045+.223*(1-c));card.scale.setScalar(.019+.981*c);card.rotation.y=.426-.476*c
 }
};
scenes[19]=function(){
 const pot=mark(group(set,-.454,-1.063,.008),'Chậu cây','Mô hình một cây tưởng tượng gợi tình yêu cây cỏ quê hương. Em chỉ nên quan sát cây lạ.'),stem=mark(group(pot,0,.601,0),'Thân cây','Thân vươn lên, các cuống lá toả ra nhiều hướng.'),blades=mark(group(stem),'Lá cây','Em hãy tìm phiến lá và gân lá. Trong “lá cây”, từ “lá” được dùng theo nghĩa gốc.'),bloom=mark(group(stem,.011,1.039,0),'Cụm hoa','Cánh hoa mở quanh nhuỵ là chi tiết gợi tả cho một câu văn mới.'),letter=mark(group(set,1.022,-1.067,.093),'Lá thư','Trong “lá thư”, từ “lá” được dùng theo nghĩa chuyển, gợi hình dáng mỏng và phẳng của tờ giấy.');
 const clay=grain('#b15f38',1),slip=mat(0x236966,.28),soil=grain('#523629',1),stalk=0x386636,leafM=grain('#4d863c',1),vein=0xa9bd59,paper=grain('#f6e7c5',1);
 mesh(pot,new T.LatheGeometry([[.006,.018],[.382,.018],[.396,.044],[.391,.086],[.42,.09],[.564,.559],[.591,.565],[.593,.662],[.537,.669],[.527,.587],[.389,.165],[.003,.164]].map(a=>new T.Vector2(...a)),60),clay);
 cylinder(pot,0,.361,0,.464,.199,slip,.538);
 for(let [y,r]of [[.092,.419],[.268,.471],[.453,.534],[.566,.588],[.658,.583]])ring(pot,0,y,0,r,.012,brass).rotation.x=P/2;
 for(let i=0;i<28;i++){let q=i*tau/28;let a=group(pot,.505*sin(q),.36,.505*cos(q));a.rotation.y=q;a.rotation.x=.31;box(a,0,0,0,.066,.066,.016,0xe6c88d).rotation.z=P/4}
 cylinder(pot,0,.589,0,.536,.05,soil);
 for(let i=0;i<73;i++){let q=rand()*tau,r=.483*sqrt(rand());bud(pot,r*cos(q),.61,r*sin(q),.029+.033*rand(),.01+.023*rand(),.032,i%3?0x62412b:0x9a6945)}
 tube(stem,[[0,0,0],[-.056,.28,.014],[.076,.58,-.027],[.007,1.079,0]],.028,stalk);
 let rows=[],petals=[];
 for(let i=0;i<9;i++){
  let h=.185+.086*i,l=.693-.035*i,q=i*2.4+1.57,branch=group(blades,-.046*cos((h-.21)*8),h,0);branch.rotation.y=q;
  let blade=group(branch,0,.066,.119),wid=.319-i*.011;
  rod(branch,[0,0,0],[0,.066,.131],.016,stalk,.009);
  let F=(a,b)=>{let t=(b*2-1),s=sin(a*P);return [t*wid*.5*pow(max(0,s),.82)*(1+.039*sin(a*87)),.108*s-.092*a*a+.045*abs(t)*s+.019*sin(8*a)*t,l*a]};
  V157.patch(blade,27,10,F,i%3?leafM:0x70973c);
  tube(blade,Array.from({length:16},(_,k)=>{let [x,y,z]=F(k/15,.5);return [x,y+.005,z]}),.006,vein,21);
  for(let k of [-1,1])for(let j=0;j<5;j++){let a=.093+.14*j;let pts=Array.from({length:5},(_,n)=>{let [x,y,z]=F(a+n*.041,.5+k*.113*n);return [x,y+.004,z]});tube(blade,pts,.0026,vein,6)}
  rows.push([branch,blade])
 }
 for(let j=0;j<12;j++){let a=group(bloom);a.rotation.y=tau*j/12;let b=group(a,0,.048,0);petals.push(b);
  V157.patch(b,13,15,(u,v)=>[(u-.5)*.148*pow(sin(v*P),.58),v*.236,.058*sin(P*v)+.044*abs(u-.5)],j%2?0xcf5371:0xf48c93)}
 egg(bloom,0,.102,0,.092,.102,.091,0xeaa923);
 for(let j=0;j<31;j++){let q=j*2.4;bud(bloom,.084*cos(q),.106+.068*rand(),.084*sin(q),.016,.018,.016,0xffdc64)}
 batch(bloom);batch(pot);
 for(let [y,m]of [[.031,dark],[.078,wood]])rounded(letter,0,y,0,.95,1.038,.043,.064,m).rotation.x=-P/2;
 const env=group(letter,0,.116,.153);env.rotation.x=-.319;
 rounded(env,0,.254,0,.869,.527,.027,.021,paper);
 for(let k of [-1,1]){rod(env,[k*.427,.50,.026],[0,.174,.026],.007,0xab8048);rod(env,[k*.427,0,.026],[.116*k,.246,.026],.006,0xab8048)}
 cylinder(env,0,.191,.039,.073,.018,0x9b3428).rotation.x=P/2;ring(env,0,.191,.05,.053,.007,brass);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);stem.scale.y=.204+.656*a+.14*b;
  for(let [i,[g,l]]of rows.entries()){let t=ease((u*3-.552-i*.078)*1.67);g.scale.setScalar(.099+.901*t);l.rotation.x=-1.36+(.96+.43*cos(i*4))*t}
  bloom.scale.setScalar(.08+.397*b+.523*c);for(let [i,p]of petals.entries())p.rotation.x=.194+(1.175+.136*(i%2))*c
 }
};
scenes[20]=function(){
 const base=mark(group(set,0,-1.071,0),'Bàn trưng bày','Bàn xoay gợi ba công việc của Nguyễn Đình Chiểu. Những đồ vật tượng trưng được dựng mới.'),spin=group(base,0,.257,0);
 const lacquer=grain('#693620'),tone=grain('#276560',1),ivory=grain('#f6e5bd',1),brown=grain('#a86743',1),glaze=mat(0x397779,.25),ink=mat(0x172931,.24);
 for(let [y,r,h,c]of [[.054,1.281,.103,lacquer],[.119,1.243,.029,brass],[.169,1.138,.069,dark],[.214,.831,.045,steel]])cylinder(base,0,y,0,r,h,c,r,64);
 cylinder(spin,0,.044,0,1.395,.112,lacquer,1.39,64);cylinder(spin,0,.116,0,1.356,.041,tone,1.356,64);
 for(let r of [1.301,1.358])ring(spin,0,.136,0,r,.012,brass).rotation.x=P/2;
 for(let j=0;j<45;j++){let a=j*tau/45;bud(spin,1.387*cos(a),.047,1.387*sin(a),.021,.021,.021,brass)}batch(spin);
 let pads=[];
 for(let i=0;i<3;i++){
  let p=group(spin);p.rotation.y=i*tau/3;let a=group(p,0,.153,.746);pads.push(a);
  cylinder(a,0,.058,0,.544,.12,dark,.51,40);cylinder(a,0,.129,0,.515,.034,brass);cylinder(a,0,.166,0,.482,.052,light);
  let name=['Thầy giáo','Thầy thuốc','Nhà thơ'][i];
  rounded(a,0,.075,.511,.772,.207,.049,.046,brass);
  badge(a,0,.075,.552,.72,.168,name,'#ffe9b5','#254440',.614)
 }
 let book=mark(group(pads[0],0,.204,-.071),'Cuốn sách','Sách gợi hình ảnh người thầy dạy chữ, dạy đạo làm người.'),jars=mark(group(pads[1],0,.195,0),'Bình gốm','Bình gốm tượng trưng cho công việc của người thầy thuốc hết lòng vì dân.'),brush=mark(group(pads[2],0,.196,.013),'Bút lông','Bút lông gợi sự nghiệp thơ văn và tấm lòng yêu nước, thương dân của nhà thơ.');
 for(let k of [-1,1]){
  let page=group(book,0,.043,.264);page.rotation.x=-.916;page.rotation.z=-k*.122;
  rounded(page,k*.235,.021,0,.463,.756,.049,.038,tone).rotation.x=-P/2;
  for(let j=0;j<5;j++)box(page,k*.228,.056+.012*j,0,.426,.015,.699,ivory);
  V157.patch(page,20,6,(a,b)=>[k*(.003+.435*a),.124+.055*sin(a*P),.69*(b-.5)],ivory);
  for(let j=0;j<7;j++)tube(page,Array.from({length:11},(_,i)=>{let a=.116+i*.069;return [k*(.003+.435*a),.128+.055*sin(a*P),-.244+.074*j]}),.005,0x735236,14)
 }
 rod(book,[0,0,-.254],[0,.389,.018],.036,dark);
 for(let [x,z,s]of [[-.169,-.077,1],[.201,.111,.717]]){
  let a=group(jars,x,0,z);a.scale.setScalar(s);
  mesh(a,new T.LatheGeometry([[.132,0],[.169,.036],[.184,.277],[.216,.397],[.19,.483],[.109,.509],[.112,.573]].map(k=>new T.Vector2(...k)),38),glaze);
  for(let [h,r]of [[.071,.172],[.341,.199],[.434,.211],[.55,.12]])ring(a,0,h,0,r,.009,brass).rotation.x=P/2;
  cylinder(a,0,.594,0,.132,.076,brown,.149);egg(a,0,.647,0,.069,.05,.069,brass);
  for(let i=0;i<9;i++){let q=i*tau/9;let t=group(a,.183*cos(q),.221,.183*sin(q));t.rotation.y=P/2-q;egg(t,0,0,0,.034,.078,.013,ivory).rotation.z=.432}
 }
 cylinder(brush,-.066,.213,-.05,.177,.425,ink,.216);for(let y of [.056,.349,.424])ring(brush,-.066,y,-.05,.179+.089*y,.012,brass).rotation.x=P/2;
 for(let i=-1;i<=1;i++){let a=group(brush,-.07+.092*i,.364,-.052);a.rotation.z=-.236*i;a.rotation.x=.147*i;
  cylinder(a,0,.296,0,.029,.543,i===0?lacquer:light,.025);cylinder(a,0,.587,0,.043,.074,brass);
  mesh(a,new T.LatheGeometry([[.038,.612],[.049,.691],[.021,.771],[.002,.821]].map(a=>new T.Vector2(...a)),22),i?ink:ivory)}
 cylinder(brush,.184,.058,.192,.162,.104,ink,.148);ring(brush,.184,.119,.192,.124,.015,steel).rotation.x=P/2;
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);spin.rotation.y=.94*(1-a)-tau*(b+c)/3;
  pads[0].position.y=.153+.093*(a-b);pads[1].position.y=.153+.093*(b-c);pads[2].position.y=.153+.093*c}
};
scenes[21]=function(){
 const river=mark(group(set),'Dòng sông','Bối cảnh giả định để em quan sát hai sự việc và diễn đạt bằng một câu ghép.'),animate=V157.sea(river),pier=mark(group(set),'Trụ cầu','Mô hình cầu nâng gợi liên tưởng đến nghề kĩ sư cầu cống được nhắc đến trong bài.'),deck=mark(group(set),'Nhịp cầu nâng','Mỗi nửa mặt cầu quay quanh một trục đặt trên trụ.'),boat=mark(group(set,0,-.816,-.633),'Thuyền nhỏ','Khi cầu mở, con thuyền đi qua khoảng trống giữa hai nhịp.');
 const spans=[],iron=mat(0x29586a,.39,.37),ochre=mat(0xc65c32,.36,.24),cement=grain('#918e7d',1),road=grain('#536068',1);
 for(let k of [-1,1]){
  let p=group(pier,k*1.16,-.843,0);
  for(let [y,w,h,d,m]of [[.055,.628,.121,1.125,cement],[.294,.411,.459,.803,cement],[.545,.559,.106,1.009,iron]])rounded(p,0,y,0,w,h,d,.039,m);
  box(p,.367*k,.609,0,.478,.114,.807,road);
  for(let s of [-1,1]){
   let x=.234*k,z=.412*s;
   box(p,x,.992,z,.131,.772,.12,iron);box(p,x,1.372,z,.182,.091,.181,ochre);
   for(let y of [.72,1.247])box(p,x,y,z,.147,.062,.134,brass);
   rod(p,[x,.658,z],[-.104*k,.658,z],.06,ochre);
   rod(p,[x,1.162,z],[.482*k,.683,z],.031,iron);
   for(let i=0;i<4;i++)bud(p,x,1.023+i*.071,z+.063*s,.016,.016,.015,brass)
  }
  box(p,.234*k,1.32,0,.137,.093,.919,iron);
  let b=group(deck,k*1.116,-.193,0);spans.push({b,k});
  box(b,-.55*k,0,0,1.115,.104,.747,road);rod(b,[0,0,-.523],[0,0,.523],.073,brass);
  for(let i=0;i<5;i++)box(b,-k*(.122+i*.217),.056,0,.113,.009,.019,0xffe6ac);
  for(let s of [-1,1]){
   let z=s*.369;
   for(let y of [.059,.296])box(b,-.545*k,y,z,1.087,.044,.042,ochre);
   for(let j=0;j<6;j++){
    let x=-.215*k*j;box(b,x,.181,z,.028,.239,.033,iron);
    if(j<5)rod(b,[x,j%2?.29:.066,z],[x-.215*k,j%2?.066:.29,z],.014,ochre)
   }
   cylinder(b,0,0,.538*s,.116,.04,iron,.116,24).rotation.x=P/2;
   cylinder(b,0,0,.567*s,.064,.022,brass,.064,6).rotation.x=P/2
  }
  batch(b);batch(p)
 }
 boat.rotation.y=-P/2;V157.hull(boat,.851,.183,.341,grain('#ab472d',1));
 rounded(boat,-.086,.299,0,.324,.221,.296,.04,0xffe5b0);rounded(boat,-.089,.427,0,.403,.047,.366,.019,iron);
 for(let s of [-1,1])for(let j=0;j<2;j++)rounded(boat,-.156+.141*j,.327,.151*s,.097,.085,.013,.014,0x264b5b);
 for(let z of [-.062,.062])box(boat,.08,.327,z,.017,.091,.099,0x244e5c);
 cylinder(boat,-.125,.504,0,.049,.133,ochre);cylinder(boat,-.125,.57,0,.058,.034,iron);
 rod(boat,[.145,.191,0],[.145,.734,0],.011,dark);
 V157.patch(boat,13,7,(a,b)=>[.143-.213*a,.733-.119*(1-a)*b-.035*a,.023*sin(7*a)],0xe38f23);
 for(let k of [-1,1]){ring(boat,-.141,.24,.157*k,.062,.016,0xf9db90);tube(boat,[[-.426,.038,k*.052],[-.518,.037,k*.109],[-.62,.036,k*.123]],.012,0xe6f9e5)}
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);animate(.28*a+.45*b+.27*c);for(let {k,b}of spans)b.rotation.z=-k*1.105*(a-c);boat.position.z=-.773+.061*a+1.431*b+.119*c;boat.rotation.x=.046*sin(tau*u)}
};
scenes[22]=function(){
 const yard=mark(group(set),'Sân nhà','Khoảng sân nhỏ gợi khung cảnh làng quê trong một tình huống đón khách tưởng tượng.'),home=mark(group(set,-.382,-.847,-.246),'Mái nhà đơn sơ','Vách đất, cánh cửa gỗ và mái rạ tạo vẻ mộc mạc của ngôi nhà.'),doors=mark(group(home),'Cửa đón khách','Hai cánh cửa mở rộng gợi niềm vui của dân làng khi bộ đội trở về.'),tray=mark(group(set,.42,-.829,.502),'Mâm cơm','Mâm cơm được dọn ra sân, gợi tình cảm thân thiết giữa dân làng và bộ đội.'),bamboo=mark(group(set,1.232,-.87,-.469),'Bụi tre','Lá tre xao động gợi không khí xôn xao, rộn ràng.');
 const soil=grain('#b89661',1),thatch=grain('#bb873d'),wall=grain('#dab67a',1),reed=grain('#75813d'),bowl=mat(0xf6efda,.29),green=0x23615c,leaves=[],panels=[];
 V157.base(yard,soil,-.91,2.052);
 for(let i=0;i<92;i++){let x=rand()*3.22-1.61,z=rand()*1.72-.86;bud(yard,x,-.876,z,.021+rand()*.038,.015,.027,i%4?0xb4935d:0x987746)}
 for(let j=0;j<16;j++){let x=j<8?-1.564+.182*j:1.429+rand()*.212,z=j<8?.718+.174*rand():rand()*1.455-.746;V157.flora(yard,x,-.864,z,.133+.172*rand(),5);if(j%2===0)V157.flower(yard,x,-.706,z,.064,j%4?0xe68b31:0xdc5134)}
 batch(yard);
 rounded(home,0,.018,0,2.092,.131,1.15,.073,0x95816b);box(home,0,.103,.613,.934,.092,.283,wood);
 box(home,0,.578,-.435,1.886,1.091,.088,wall);box(home,0,.99,.384,1.83,.196,.091,wall);
 for(let k of [-1,1]){
  box(home,.657*k,.562,.382,.546,.946,.074,wall);box(home,.897*k,.582,-.02,.114,1,.837,wall);
  for(let x of [.381,.916])cylinder(home,x*k,.601,.457,.053,1.133,dark);
  let p=group(doors,.361*k,.112,.439);panels.push([k,p]);
  for(let i=0;i<4;i++)box(p,-k*(.047+i*.088),.391,0,.085,.777,.05,wood);
  for(let y of [.121,.637])box(p,-k*.177,y,.033,.345,.052,.026,dark);
  ring(p,-k*.28,.411,.049,.037,.008,brass);
  rounded(home,.661*k,.61,.435,.342,.33,.028,.02,dark);box(home,k*.661,.61,.458,.291,.288,.019,0x483529);
  for(let j=-1;j<=1;j++)box(home,k*.661+j*.069,.61,.476,.022,.304,.026,light);
  let q=group(home,0,1.483,0);q.rotation.x=k*.552;
  box(q,0,0,k*.423,2.299,.128,.86,thatch);
  for(let i=0;i<55;i++){let x=(i-27)*.042;let o=box(q,x,.061,k*.431,.041,.043+.019*rand(),.852+.119*rand(),[0xae763b,0xc08e49,0xdfaf62][i%3]);o.rotation.y=.031*sin(i*5)}
  batch(q);
  let sh=new T.Shape();sh.moveTo(-.471,0);sh.lineTo(.471,0);sh.lineTo(0,.331);sh.closePath();mesh(home,new T.ExtrudeGeometry(sh,{depth:.026,bevelEnabled:false}),wood,k*.91,1.114,0).rotation.y=P/2
 }
 rod(home,[-1.173,1.52,0],[1.171,1.52,0],.077,wood);
 box(home,0,1.045,.481,2.141,.109,.089,dark);
 const lamp=mat(0xffc166,.36).clone();egg(home,0,.684,-.326,.139,.187,.123,lamp);rod(home,[0,.816,-.34],[0,1.125,-.341],.009,brass);
 for(let j=0;j<5;j++){
  let a=group(bamboo,.137*cos(j*2.4),0,.215*sin(j*2.4));a.rotation.z=.168*sin(j*2.4);let h=.255+.147*rand();
  for(let i=0;i<5;i++){cylinder(a,0,h*(i+.5),0,.039,h,reed,.037,12);cylinder(a,0,h*i,0,.046,.025,0x566630,.044,12)}
  for(let i=0;i<4;i++){let p=group(a,0,h*(2+i*.721),0);p.rotation.y=i*2.34+j;leaves.push(p);rod(p,[0,0,0],[.246,.084,0],.014,reed,.006);for(let k=0;k<6;k++)leaf(p,.113+.026*k,.041+.007*k,0,.251,.076,1.137+rand()*.931,k%2?1.048:2.056)}
 }
 cylinder(tray,0,.046,0,.531,.07,wood,.582);ring(tray,0,.088,0,.576,.019,brass).rotation.x=P/2;
 for(let i=0;i<4;i++){let q=tau*i/4+.38,x=.341*cos(q),z=.341*sin(q);
  mesh(tray,new T.LatheGeometry([[.054,.081],[.056,.108],[.107,.123],[.134,.176],[.144,.218],[.142,.241],[.128,.237],[.121,.203],[.048,.126]].map(a=>new T.Vector2(...a)),25),bowl,x,0,z);
  ring(tray,x,.229,z,.144,.009,green).rotation.x=P/2;egg(tray,x,.219,z,.129,.067,.129,0xfff9db);
  for(let j=0;j<25;j++){let r=.111*rand(),t=j*2.4;bud(tray,x+r*cos(t),.282-r*r*2.37,z+r*sin(t),.017,.009,.011,0xfffcf2)}
 }
 cylinder(tray,0,.097,0,.145,.026,bowl,.174);for(let i=0;i<15;i++){let q=i*2.4;bud(tray,.102*cos(q),.145+.036*rand(),.102*sin(q),.037,.041,.051,i%4?0x6a902d:0xc65721)}
 batch(tray);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2);for(let [k,o]of panels)o.rotation.y=k*1.385*a;
  lamp.emissive.setRGB(.95*a,.41*a,.09*a);
  tray.position.set(.941-.391*b,-.841+.145*sin(b*P),.257+.178*b);tray.rotation.y=-.321*b;
  for(let [i,p]of leaves.entries())p.rotation.z=.098*sin(u*7+i)+.234*c;bamboo.rotation.z=.045*a-.126*c;tray.scale.setScalar(.071+.929*b);
  tray.position.x+=.122*c;tray.rotation.y+=.28*c
 }
};
scenes[23]=function(){
 const foot=mark(group(set),'Nền nhà','Mô hình lắp ghép minh hoạ ngôi nhà lớn lên qua từng giai đoạn.'),frame=mark(group(set,0,-.794,-.085),'Trụ bê tông','Các trụ vững chãi ở góc nhà gợi cho em hình ảnh nào?'),wall=mark(group(frame),'Tường gạch','Những hàng gạch xếp so le dần bao quanh ô cửa.'),scaffold=mark(group(set,-.94,-.87,.576),'Giàn giáo','Khung đỡ có sàn cho thợ làm việc trên cao. Em chỉ quan sát công trình từ nơi an toàn.'),pail=mark(group(set,1.337,-.789,.692),'Xô vữa','Xô nhỏ được kéo lên bằng dây qua ròng rọc, gợi không khí lao động.');
 const brick=[grain('#b55738',1),0xc45d38,0xad482d,0xd77b51],mix=grain('#b8b2a3',1),metal=mat(0x405e64,.38,.54),dust=grain('#c4a57e',1),layers=[],floor=group(frame),hoist=group(frame,1.35,0,.778);
 V157.base(foot,dust,-.913,2.013);
 rounded(foot,0,-.843,-.086,2.433,1.203,.095,.057,mix).rotation.x=-P/2;
 for(let k of [-1,1])for(let z of [-.483,.483]){
  let x=k*1.103;box(frame,x,.686,z,.182,1.372,.179,mix);
  for(let sx of [-1,1])for(let sz of [-1,1])rod(frame,[x+sx*.049,1.32,z+sz*.053],[x+sx*.049,1.613,z+sz*.053],.009,steel)
 }
 for(let j=0;j<12;j++){
  let p=group(wall,0,.056+j*.11,0);layers.push(p);
  for(let k of [-1,1]){
   for(let i=0;i<9;i++){
    let x=-.918+i*.229+(j%2?.056:-.056);
    if(k>0&&(x<-.145&&x>-.764&&j<9||x>.197&&x<.863&&j>=4&&j<9))continue;
    if(k<0&&(x>-.461&&x<.47&&j>=4&&j<10))continue;
    box(p,x,0,.48*k,.222,.102,.146,brick[(i+j*5+(k===1?2:0))%4])
   }
   for(let i=0;i<4;i++)box(p,1.103*k,0,-.307+.201*i+.022*(j%2),.156,.102,.196,brick[(i+j)%4])
  }batch(p)
 }
 for(let j=0;j<2;j++){let g=group(floor,0,1.363+j*.088,0);box(g,0,0,0,2.437,.086,1.223,j?mix:0x928c81)}
 box(floor,.514,.434,.535,.763,.062,.23,mix);box(floor,-.446,1.004,.517,.884,.081,.179,mix);
 for(let i=0;i<4;i++)for(let k of [-1,1]){let x=-.546+i*.358,z=k*.147;
  cylinder(scaffold,x,.767,z,.021,1.54,metal,.021,12);cylinder(scaffold,x,.027,z,.064,.045,steel);
  for(let y of [.446,.896,1.34])cylinder(scaffold,x,y,z,.034,.057,brass,.034,12)
 }
 for(let j=0;j<3;j++){
  let y=.448+j*.449;box(scaffold,-.011,y,0,1.257,.049,.344,wood);
  for(let k of [-1,1])rod(scaffold,[-.546*k,y-.43,.158],[.528*k,y,.158],.012,steel)
 }
 for(let i=0;i<5;i++)box(scaffold,-.366,.124+i*.159,.149,.334,.024,.042,light);batch(scaffold);
 rod(hoist,[-.328,.018,-.341],[-.328,1.72,-.341],.037,metal);
 rod(hoist,[-.328,1.694,-.341],[.057,1.694,.031],.036,metal);
 rod(hoist,[-.328,1.303,-.341],[-.067,1.694,-.083],.023,metal);
 let disc=group(hoist,0,1.64,0);cylinder(disc,0,0,0,.082,.046,brass).rotation.x=P/2;
 for(let i=0;i<4;i++){let q=i*P/2;bud(disc,.057*sin(q),.057*cos(q),.026,.012,.012,.007,metal)}
 const rope=cylinder(hoist,-.078,.838,0,.008,1,dark);
 mesh(pail,new T.LatheGeometry([[.006,.002],[.102,.003],[.145,.238],[.126,.239],[.092,.024],[.004,.024]].map(k=>new T.Vector2(...k)),32),metal);
 cylinder(pail,0,.212,0,.128,.023,mix);ring(pail,0,.239,0,.139,.009,steel).rotation.x=P/2;
 tube(pail,[[-.137,.212,0],[-.094,.34,0],[0,.379,0],[.094,.34,0],[.137,.212,0]],.008,steel);
 for(let j=0;j<3;j++)for(let i=0;i<4-j;i++)box(foot,.01+i*.231+j*.113,-.827+j*.099,.783,.222,.094,.143,brick[(i+j)%4]);
 for(let i=0;i<55;i++){let x=rand()*3.21-1.605,z=rand()*1.785-.89;bud(foot,x,-.875,z,.018+.023*rand(),.009,.026,i%3?0x998668:0xd4bc8c)}batch(foot);
 return u=>{let a=ease(u*3),b=ease(3*u-1),c=ease(3*u-2);frame.scale.y=.132+.868*a;scaffold.scale.y=.074+.926*b;
  for(let j=0;j<12;j++){let t=ease((u*3-1-j*.113)*2.5);layers[j].scale.y=.003+.997*t;layers[j].visible=t>.005}
  floor.visible=c>.32;floor.scale.y=.804+.196*c;
  let h=a*(.216*b+.821*c);pail.position.set(1.272,-.787+h,.693);let len=1.64*frame.scale.y-.386-h;rope.visible=len>0;rope.scale.y=max(.001,len/frame.scale.y);rope.position.y=1.64-.5*rope.scale.y;disc.rotation.z=-11.9*h
 }
};
scenes[24]=function(){
 const frame=mark(group(set,0,-1.065,0),'Khung cửi','Khung dệt gỗ là hình ảnh liên tưởng đến đôi tay khéo léo của con người Việt Nam.'),warp=mark(group(frame),'Sợi dọc','Hai lớp sợi dọc tách ra để chừa lối cho con thoi đi qua.'),shuttle=mark(group(frame,-1.051,1.176,.112),'Con thoi','Con thoi mang sợi ngang qua khoảng hở giữa hai lớp sợi dọc.'),reed=mark(group(frame,0,1.141,.014),'Lược dệt','Lược tiến về phía tấm vải, dồn sợi ngang sát vào hàng đã dệt.'),cloth=mark(group(frame,0,1.152,.619),'Tấm thổ cẩm','Hoa văn hình thoi được sáng tạo riêng. Khung cửi minh hoạ nghĩa gốc của từ “dệt”.');
 const maple=grain('#ae6531'),walnut=grain('#603721'),silk=[0xbe482e,0xf7ba61,0x216363,0xebdfab],metal=mat(0x766144,.38,.55),shafts=[],weft=[],d=.632;
 for(let k of [-1,1]){
  for(let s of [-1,1]){
   let x=1.202*k,z=s*.623;
   rounded(frame,x,.61,z,.174,1.211,.184,.024,maple);box(frame,x,.066,z,.213,.127,.221,walnut);box(frame,x,1.226,z,.206,.076,.229,walnut);
   cylinder(frame,x,1.287,z,.056,.051,brass);
   rod(frame,[x,.262,z],[x,.754,.023*s],.036,walnut)
  }
  for(let h of [.226,1.006])box(frame,k*1.201,h,0,.139,.143,1.388,maple);
  box(frame,0,.224,.627*k,2.42,.141,.121,walnut);
  box(frame,1.192*k,1.362,-.209,.137,.883,.128,maple);
  rod(frame,[1.19*k,1.696,-.209],[1.2*k,1.117,-.613],.045,walnut);
  let a=group(frame,0,1.225,-.217+.081*k);shafts.push([k,a]);
  for(let h of [-.244,.244])box(a,0,h,0,2.136,.043,.061,walnut);
  for(let j=0;j<24;j++){let x=-.954+j*.081+.02*k;box(a,x,0,0,.006,.458,.006,0xe1cc93)}
  batch(a)
 }
 box(frame,0,1.806,-.208,2.564,.146,.173,walnut);
 for(let i=0;i<3;i++)box(frame,0,1.804,-.111,2.378-i*.037,.009,.012,i%2?0xc87637:brass).position.y=1.804+.028*(i-1);
 for(let s of [-1,1]){
  rod(frame,[-1.415,1.047,d*s],[1.41,1.047,d*s],.108,maple,.108,36);rod(frame,[-1.05,1.047,d*s],[1.05,1.047,d*s],.117,s>0?walnut:0xf2d899,.117,36);
  for(let k of [-1,1])rod(frame,[1.318*k,1.047,d*s],[1.395*k,1.047,d*s],.136,metal,.137,28)
 }
 const crank=group(frame,1.405,1.047,d);box(crank,0,-.142,0,.059,.352,.064,brass);
 rod(crank,[0,-.298,0],[.199,-.298,0],.044,walnut);
 for(let i=0;i<48;i++){
  let k=i%2?1:-1,x=-.954+i*.0405;

  for(let j=0;j<2;j++){let m=cylinder(warp,0,0,0,.009,1,silk[(i+Math.floor(i/7))%4],.009,6);weft.push([m,k,x,j])}
 }
 for(let k of [-1,1])box(reed,0,k*.182,0,2.104,.062,.064,maple);
 for(let i=0;i<48;i++)box(reed,-.967+i*.041,.006,0,.007,.369,.011,metal);
 for(let k of [-1,1]){box(reed,k*1.065,0,0,.073,.436,.081,walnut);rod(reed,[k*1.064,.213,0],[k*1.109,.412,-.037],.026,brass)}
 batch(reed);
 V157.patch(shuttle,38,18,(a,b)=>{let t=sin(P*a),x=.741*(a-.5);return [x,.053*sin(b*tau)*t,.093*cos(b*tau)*pow(t,.639)]},walnut);
 egg(shuttle,0,.032,0,.198,.026,.062,0x412817);rod(shuttle,[-.133,.052,0],[.133,.052,0],.037,0xd65a30,.037,18);
 for(let i=-4;i<=4;i++)ring(shuttle,.028*i,.053,0,.037,.004,0xf58a43).rotation.y=P/2;
 const loom=texture((c,n)=>{c.fillStyle='#165255';c.fillRect(0,0,n,n);
  for(let j=0;j<64;j++)for(let i=0;i<128;i++){
   let q=(i%32)-15.5,p=(j%32)-15.5,a=abs(q)+abs(p),color=a<4?'#ffe4a4':a<8?'#bd4227':a<10?'#efb649':a<13?'#953720':a<15?'#ffe4a4':a>25?'#d76b3a':null;
   if(i<6||i>121)color=['#d27b2a','#ffd890','#953520'][i%3];if(j%32<2)color='#e49742';
   if(color){c.fillStyle=color;c.fillRect(i*4,j*8,4,8)}}
  for(let i=0;i<n;i++){c.fillStyle=i%2?'#ffedbb24':'#071b211c';c.fillRect(i,0,1,n);c.fillRect(0,i,n,1)}
 });
 V157.patch(cloth,48,7,(a,b)=>[(a-.5)*1.959,.012,-.268+.267*b],loom);
 V157.patch(cloth,42,16,(a,b)=>[(a-.5)*1.959,-.111+.122*cos(b*P*.5),.122*sin(b*P*.5)],loom);
 let fall=group(cloth,0,-.111,.122);
 V157.patch(fall,58,29,(a,b)=>[(a-.5)*1.959,-b*.859,.027*b*(sin(a*26)+.59*sin(35*a+3*b))],loom);
 for(let j=0;j<53;j++){let a=j/52,x=(a-.5)*1.959,z=.027*(sin(a*26)+.59*sin(35*a+3));rod(fall,[x,-.859,z],[x+.012*sin(j),-.946-.034*cos(j),z+.013],.009,silk[j%4],.006,6)}
 let thread=rod(frame,[-.952,1.18,.117],[.952,1.18,.117],.009,0xc44529);
 return u=>{let a=ease(3*u),b=ease(3*u-1),c=ease(3*u-2),open=.19+.81*a-1.58*c;
  for(let [k,h]of shafts)h.position.y=1.198+.157*k*open;
  for(let [m,k,x,j]of weft){
   let m1=v(x,1.198+.157*k*open,-.217+.081*k),low=v(x,1.161,-.632),high=v(x,1.151,.362),A=j?m1:low,B=j?high:m1,delta=B.clone().sub(A);
   m.position.copy(A.clone().lerp(B,.5));m.scale.y=delta.length();m.quaternion.setFromUnitVectors(v(0,1,0),delta.normalize())
  }
  shuttle.position.x=-1.311+2.62*b;shuttle.position.y=1.166+.023*sin(b*P);
  thread.position.x=-.952+.952*b;thread.scale.y=max(.001,b);thread.position.z=.117+.214*c;reed.position.z=-.047+.315*c;
  fall.scale.y=.534+.466*c;crank.rotation.x=-1.369*c
 }
};


scenes[25]=function(){
 V157.base(set,grain('#46765a',1));let post=mark(group(set,0,-.866,0),'Sân chơi chung','Quả bóng và vòng hoa là hình ảnh minh hoạ cho sự gắn bó giữa các bạn nhỏ.');
 for(let j=0;j<3;j++)cylinder(post,0,.064+.087*j,0,.59-.086*j,.113,j%2?brass:dark);cylinder(post,0,.31,0,.116,.18,brass);
 let ball=mark(group(set,0,.204,0),'Quả bóng xanh','Vật gợi liên tưởng trong bài thơ. Đây là một quả bóng đồ chơi, không phải bản đồ địa lí.');
 egg(ball,0,0,0,.745,.745,.745,mat(0x2788af,.31,.06));
 for(let i=0;i<6;i++){let g=group(ball);g.rotation.y=i*tau/6;V157.patch(g,15,40,(a,b)=>{let t=(b-.5)*P,k=(a-.5)*.67+.362*sin(2*t);return [.748*cos(t)*sin(k),.748*sin(t),.748*cos(t)*cos(k)]},i%2?0x87d4dc:0x319fbf)}
 let flowers=mark(group(set),'Vòng hoa nhiều màu','Các bông hoa khác màu cùng đứng trong một vòng, gợi ý về sự bình đẳng và tình bạn.');let bunch=[];
 for(let j=0;j<16;j++){
  let a=j*tau/16,x=1.303*cos(a),z=.654*sin(a),g=group(flowers,x,-.878,z),col=[0xffca48,0xf57647,0xfff3cc,0xf0919b][j%4];bunch.push(g);
  let h=.28+.09*cos(a*2);rod(g,[0,0,0],[0,h,0],.014,0x356437);for(let k of [-1,1])leaf(g,0,.04,0,.22,.09,1.17,k*P/2,0x6f9d43);
  let bloom=group(g,0,h,0);bloom.rotation.x=-.59;for(let i=0;i<7;i++){let q=i*tau/7;egg(bloom,.084*sin(q),.084*cos(q),0,.053,.092,.029,col).rotation.z=-q}egg(bloom,0,0,.028,.068,.068,.04,0xce7622);batch(bloom)
 }
 let wings=mark(group(set),'Đôi cánh trắng','Đôi cánh trắng giúp em tìm trong bài thơ hình ảnh gợi ước mong hoà bình.');let feathers=[];
 for(let j of [-1,1]){let g=group(wings);feathers.push(g);for(let i=0;i<6;i++){let t=egg(g,j*(.244-i*.019),.14-i*.051,-.016*i,.306-.022*i,.06,.03,0xfff9e3);t.rotation.z=j*(.42-i*.07)}}
 return u=>{ball.rotation.set(.26,3.72*u,.306);wings.position.set(-1.05+2.18*u,.943+.168*sin(2*P*u),.514);feathers.forEach((t,i)=>t.rotation.z=(2*i-1)*(.205+.409*sin(14*u)));bunch.forEach((g,i)=>g.scale.setScalar(.052+.948*ease((u-i*.045)*3.8)))}
};
scenes[26]=function(){
 let stand=mark(group(set),'Giá treo','Giá gỗ là cách trưng bày do xưởng đề xuất. Những nếp gấp gợi tâm nguyện của các bạn nhỏ trong câu chuyện.');
 for(let j of [-1,1]){cylinder(stand,1.515*j,-1,0,.228,.162,dark);cylinder(stand,j*1.515,.03,0,.038,1.941,wood);egg(stand,j*1.515,1.019,0,.082,.082,.082,brass)}
 rod(stand,[-1.62,.93,0],[1.62,.93,0],.045,dark);
 let paper=[0xc83736,0x2c839b,0xdf9325,0x528354,0xac5f85],arr=[];
 function tri(g,p,q,r,m){let t=new T.BufferGeometry();t.setAttribute('position',new T.Float32BufferAttribute([...p,...q,...r],3));t.computeVertexNormals();mesh(g,t,m)}
 for(let i=0;i<5;i++){
  let x=[0,-.967,.927,-.821,.83][i],y=[-.061,.342,.335,-.59,-.59][i],s=[1.105,.627,.624,.65,.644][i];let node=group(set,x,y,0);
  let g=mark(group(node),i?['','Biếc','Vàng','Xanh lá','Tím'][i]+' · hạc giấy':'Hạc giấy đỏ',i?'Một con hạc bên những con hạc khác gợi sự sẻ chia. Số hạc ở đây chỉ để minh hoạ.':'Quan sát mỏ gập xuống, cổ vươn và hai cánh mở từ cùng một tờ giấy.');
  const m=grain('#'+paper[i].toString(16).padStart(6,'0'),1),l=m.clone();l.color.setScalar(.687);let A=[-.322,0,0],B=[.324,0,0],C=[0,.254,0],D=[0,-.129,0];
  let wings=[];for(let k of [-1,1]){
   let H=[0,.009,.207*k],L=[-.103,.031,k*.073],R=[.106,.031,k*.073];
   tri(g,A,C,H,m);tri(g,H,C,B,l);tri(g,A,D,H,l);tri(g,D,H,B,m);
   let wing=group(g);wings.push(wing);let tip=[-.242,.485,k*.815],a=[-.28,0,0],b=[.26,0,0],h=[.079,.058,.267*k];tri(wing,a,h,tip,m);tri(wing,b,h,tip,l);tri(wing,a,b,h,m);
   tri(g,A,[-.814,.49,0],L,m);tri(g,L,[-.814,.49,0],[-.234,.128,0],l);
   let N=[.432,.558,0],M=[.519,.501,.039*k];tri(g,R,B,N,m);tri(g,B,N,M,l);tri(g,N,M,[.655,.322,0],m)
  }
  rod(node,[0,.242*s,0],[0,.939-y,0],.0038,0x856d57);
  arr.push({g,node,s,wings,i})
 }
 return u=>arr.forEach(({g,node,s,wings,i})=>{node.visible=!i||u>(i-.82)/5;g.scale.setScalar(i?s*(.155+.845*ease((u-(i-.82)/5)*6)):s);g.rotation.y=-.526+.363*sin(5*u+i*1.7);wings.forEach((wing,j)=>wing.rotation.x=(2*j-1)*.19*(1-u))})
};
scenes[27]=function(){
 let track=mark(group(set),'Đường ray','Cảnh tượng trưng cho những chuyến tàu giúp các em rời nơi nguy hiểm. Đây không phải bản sao của một đoàn tàu lịch sử.');
 V157.base(track,grain('#817669',1),-.904,1.885);
 for(let i=0;i<22;i++)box(track,-1.67+i*.159,-.864,.15,.091,.065,.894,dark);
 for(let j of [-1,1])box(track,0,-.803,.15+j*.253,3.53,.089,.053,steel);batch(track);
 let train=group(set,0,-.515,.151);let engine=mark(group(train,.54,0,0),'Đầu máy','Tìm trong bài điểm xuất phát và nơi đến của những chuyến đi.');let wheels=[],steam=[];
 const paint=mat(0x13514a,.41,.24),iron=mat(0x212829,.353,.483);
 box(engine,0,.097,0,1.282,.096,.634,0x762d1e);rod(engine,[-.25,.446,0],[.564,.446,0],.319,paint);
 for(let i=0;i<6;i++)rod(engine,[-.23+i*.157,.446,0],[-.205+i*.157,.446,0],.327,i===5?iron:brass);
 rod(engine,[.552,.445,0],[.627,.445,0],.284,iron);rod(engine,[.626,.445,0],[.658,.445,0],.112,brass);
 cylinder(engine,.36,.893,0,.081,.375,iron,.139);cylinder(engine,.36,1.086,0,.161,.063,brass);
 box(engine,-.434,.518,0,.442,.754,.641,paint);box(engine,-.438,.951,0,.562,.098,.779,iron);
 for(let j of [-1,1]){box(engine,-.439,.653,j*.328,.295,.337,.023,brass);box(engine,-.439,.653,j*.348,.238,.285,.018,0x172634)}
 let wagon=mark(group(train,-.74,0,0),'Toa khách','Việc thu xếp người đón và nơi ở cho trẻ em cũng là một phần của hành trình cứu giúp.');
 box(wagon,0,.41,0,1.131,.683,.636,grain('#723f26'));rounded(wagon,0,.805,0,1.208,.119,.72,.054,iron);
 for(let j of [-1,1])for(let i=-2;i<3;i++){let x=i*.214;box(wagon,x,.529,.324*j,.188,.29,.018,brass);box(wagon,x,.529,.341*j,.164,.233,.018,0x283935);box(wagon,x,.599,.353*j,.165,.017,.031,wood)}
 for(let i=0;i<5;i++)for(let k of [-1,1]){let g=group(train,[-1.117,-.39,.182,.59,.999][i],-.052,k*.255);wheels.push(g);ring(g,0,0,0,.179,.028,iron);for(let j=0;j<5;j++){let a=j*P/5;rod(g,[-.171*cos(a),-.171*sin(a),0],[.171*cos(a),.171*sin(a),0],.017,steel)}rod(g,[0,0,-.081],[0,0,.081],.058,brass)}
 let smoke=mark(group(engine,.36,1.119,0),'Hơi nước','Làn hơi mờ dần giúp theo dõi chuyển động của mô hình. Hãy tìm mốc thời gian trong văn bản, thay vì đoán từ hình.');
 for(let i=0;i<8;i++){let m=new T.MeshStandardMaterial({color:0xfef5e8,transparent:true,opacity:.535,depthWrite:false});steam.push(egg(smoke,0,0,0,.098,.082,.087,m))}
 let case0=mark(group(set,-1.061,-.665,.831),'Chiếc va li','Hãy hình dung một bạn nhỏ mang theo vật gì khi phải rời xa nhà.');
 rounded(case0,0,0,0,.598,.395,.187,.05,0x80452a);for(let j of [-1,1])box(case0,.187*j,0,0,.048,.418,.217,0x3b2318);tube(case0,[[-.087,.2,0],[-.061,.281,0],[.061,.281,0],[.087,.2,0]],.02,brass);
 return u=>{train.position.x=-.383+.811*u;wheels.forEach(g=>g.rotation.z=-u*.811/.201);steam.forEach((m,i)=>{let k=(.1+i*.125+u*1.73)%1;m.position.set(-k*.78,.604*k+.035*sin(i),.082*sin(4*i));m.scale.setScalar(.091+.113*k);m.material.opacity=.62*(1-k)})}
};
scenes[28]=function(){
 V157.base(set,0x263844,-.929,2.1);let night=mark(group(set),'Phố lúc lên đèn','Mỗi cụm cửa sổ minh hoạ một phần điện chiếu sáng. Số cửa không đại diện cho điện năng đo được.');
 let windows=[];for(let j=0;j<6;j++){let x=(j-2.5)*.543,h=[1.25,1.745,1.403,1.914,1.131,1.54][j],z=j%2?-.421:-.15,g=group(night,x,-.88,z);
 box(g,0,h/2,0,.487,h,.562,j%2?0x26364e:0x325062);box(g,0,h,0,.531,.051,.61,0x172335);box(g,.069,h+.068,0,.254,.093,.27,steel);
 let win=new T.MeshBasicMaterial({color:0xffdf86});windows.push(win);
 for(let i=0;i<Math.floor(h/.194);i++)for(let k=-1;k<=1;k++){
  box(g,k*.138,.133+i*.182,.286,.083,.107,.015,(i+j+k)%6===0?0x203441:win);box(g,.247,.133+i*.182,k*.164,.012,.113,.088,win)}
 batch(g)}
 let safe=mark(group(set),'Chiếu sáng cần thiết','Đèn phục vụ an toàn giao thông vẫn được giữ sáng. Chỉ tắt thiết bị không cần thiết khi an toàn.');
 box(safe,0,-.878,.61,3.36,.049,.616,0x465159);let lit=new T.MeshBasicMaterial({color:0xffeead});
 for(let i=-5;i<=5;i++)box(safe,i*.294,-.849,.592,.18,.004,.027,0xf5f4cd);
 for(let i of [-1.46,-.47,.527,1.46]){cylinder(safe,i,-.584,.299,.018,.554,steel);rod(safe,[i,-.307,.299],[i,-.292,.497],.018,steel);egg(safe,i,-.31,.503,.081,.037,.066,lit);egg(safe,i,-.283,.503,.087,.021,.074,steel)}
 let clock=mark(group(set,.822,.442,.659),'Một giờ tượng trưng','Kim phút quay trọn một vòng, kim giờ dịch một khoảng giữa hai số. Thời gian trong cảnh được rút ngắn.');
 rod(clock,[0,0,-.07],[0,0,.018],.483,brass);rod(clock,[0,0,.018],[0,0,.057],.442,0xfff0cb);ring(clock,0,0,.062,.424,.012,0x543829);
 for(let i=0;i<60;i++){let m=i%5===0,t=tau*i/60;box(clock,.368*sin(t),.368*cos(t),.063,m?.019:.008,m?.065:.022,.007,0x313336).rotation.z=-t}
 let minute=group(clock),hour=group(clock);box(minute,0,.136,.082,.018,.361,.019,0xc53c21);box(hour,0,.102,.103,.039,.254,.018,0x142e39);egg(clock,0,0,.129,.034,.034,.025,brass);batch(clock);
 return u=>{minute.rotation.z=-tau*(.5+u);hour.rotation.z=-P*(8.5+u)/6;windows.forEach((m,i)=>m.color.copy(new T.Color(0xfed175)).lerp(new T.Color(0x0c1d2c),ease(5*u-i*.359)))}
};
scenes[29]=function(){
 const old=mark(group(set,-.799,-.226,-.105),'Máy cầm tay đời đầu','Thân máy dày và ăng-ten dài giúp hình dung sự khác biệt. Mô hình không tái tạo chính xác một dòng máy.');old.rotation.y=.297;
 const shell=grain('#c7c0a9',1);rounded(old,0,0,0,.701,1.598,.536,.076,shell);rounded(old,0,.548,.318,.688,.491,.182,.083,shell);rounded(old,0,-.62,.313,.686,.351,.167,.054,shell);
 for(let j=-4;j<5;j++){box(old,j*.057,.54,.418,.018,.219,.02,0x252c29);box(old,j*.052,-.618,.41,.017,.149,.02,0x363c33)}
 rod(old,[-.202,.777,0],[-.202,1.54,0],.044,0x24272a,.026);cylinder(old,-.202,.821,0,.071,.136,steel);egg(old,-.202,1.543,0,.029,.044,.029,0x1a1a1a);
 const pads=mark(group(old),'Bàn phím nổi','Từng phím là một chi tiết có thể ấn. So sánh cách nhập số trên hai kiểu máy.');let btns=[];
 for(let i=0;i<12;i++){let x=i%3*.156-.156,y=.209-.167*Math.floor(i/3);let b=group(pads,x,y,.307);btns.push(b);rounded(b,0,0,0,.111,.108,.055,.012,0x24282c);badge(b,0,0,.037,.089,.087,'123456789*0#'[i],'#f9f5dc','#24282c',.89)}
 let phone=mark(group(set,.683,-.176,0),'Màn hình cảm ứng','Nhiều tác vụ như xem ảnh hay tra cứu có thể dùng chung màn hình.');phone.rotation.y=-.26;
 rounded(phone,0,0,0,.925,1.775,.108,.135,steel);rounded(phone,0,0,.058,.904,1.746,.03,.124,0x11191f);
 let glass=texture((a,n)=>{let r=a.createLinearGradient(0,0,n,n);r.addColorStop(0,'#163448');r.addColorStop(.61,'#126369');r.addColorStop(1,'#43a893');a.fillStyle=r;a.fillRect(0,0,n,n)},256,.2);rounded(phone,0,-.019,.081,.823,1.548,.011,.089,glass);
 egg(phone,0,.822,.086,.037,.037,.018,0x32434c);box(phone,-.461,.342,.001,.034,.254,.043,steel);
 let ui=mark(group(phone,0,0,.109),'Biểu tượng','Các hình gợi một số chức năng. Khi dùng điện thoại, cần giữ riêng thông tin cá nhân.');
 for(let i=0;i<6;i++){let g=group(ui,(i%3-1)*.241,.299-.282*Math.floor(i/3),0);rounded(g,0,0,0,.155,.155,.01,.034,[0xdba850,0x3187af,0xd05957,0x8b75b6,0x369c69,0xd97b46][i]);if(i%2)ring(g,0,0,.018,.044,.011,0xffffff);else{box(g,0,0,.018,.115,.086,.009,0xfffffb);box(g,0,.01,.026,.064,.011,.011,0x285362)}}
 let line=group(phone,0,-.389,.122);ring(line,0,0,0,.119,.016,0xc0ffd8);for(let k of [-1,1])rod(line,[.049*k,-.038*k,0],[k*.041,-.01*k,0],.013,0xfeffff);rod(line,[-.041,.029,0],[.041,-.029,0],.011,0xffffff);
 return u=>{btns.forEach((g,i)=>g.position.z=.307-(i===Math.floor(u*6)?.039:0));phone.rotation.y=-.41+.65*u;line.scale.setScalar(.78+.37*ease(4*u-2));ui.position.y=.195*ease(3*u-1)}
};
scenes[30]=function(){
 V157.base(set,grain('#d4ae73',1));let walls=mark(group(set),'Mặt đứng che nắng','Phần mái vươn ra che bớt ánh nắng. Đây là một góc phố minh hoạ ý tưởng, không phải bản sao Mát-xđa.');
 let roof=mark(group(set),'Tấm pin mặt trời','Các ô màu xanh minh hoạ nơi thu nhận ánh sáng để tạo điện. Mô hình không tính công suất.');let shade1=mark(group(set),'Lối đi có bóng mát','Khoảng trống giữa hai công trình gợi câu hỏi về sự lưu thông của không khí.');
 box(shade1,0,-.855,.479,3.361,.044,.633,0xc2b4a1);
 for(let j of [-1,1]){let g=group(walls,j*.911,-.842,-.384);box(g,0,.562,0,1.164,1.125,.927,grain('#cd8446'));
 for(let l=0;l<3;l++){let y=.179+.353*l;for(let n=0;n<5;n++){let x=(n-2)*.211;box(g,x,y,.468,.183,.238,.019,0x244754);for(let k=0;k<4;k++)box(g,x,y+.034*k,.546,.213,.014,.156,0xf6d999).rotation.x=-.196}
 box(g,0,y+.148,0,1.254,.04,1.199,0xf4d7a6)}
 let r=group(roof,j*.911,.429,-.364);r.rotation.x=.179;box(r,0,0,0,1.411,.061,1.132,steel);for(let x=0;x<9;x++)for(let z=0;z<6;z++)box(r,-.598+x*.149,.041,-.442+.176*z,.139,.035,.163,(x+z)%2?0x1b4663:0x163e61);
 for(let k of [-1,1])cylinder(g,k*.561,.62,0,.025,1.202,brass);batch(g);batch(r)}
 let car=mark(group(set,0,-.737,.557),'Xe chạy điện','Một cách đi lại làm giảm khí thải trực tiếp trên đường. Nguồn điện và cách tạo điện vẫn rất quan trọng.');let wheels=[];
 rounded(car,0,.082,0,.781,.201,.325,.093,0xf2f1de);rounded(car,0,.194,0,.567,.244,.303,.114,0x163b44);box(car,0,.223,.153,.025,.213,.016,0xebdfd3);
 for(let j of [-1,1])for(let k of [-1,1]){let wheel=group(car,j*.226,-.016,k*.161);wheels.push(wheel);rod(wheel,[0,0,-.026],[0,0,.026],.076,0x172327);rod(wheel,[0,0,-.031],[0,0,.031],.051,steel);box(wheel,0,0,k*.035,.012,.089,.009,0xe8e0bd)}
 let sun=mark(group(set),'Mặt Trời','Quan sát hướng nắng minh hoạ và các mái che. Không suy ra nhiệt độ thực từ màu của mô hình.');egg(sun,0,0,0,.191,.191,.191,new T.MeshBasicMaterial({color:0xffb62e}));for(let i=0;i<14;i++){let a=i*tau/14;rod(sun,[.21*cos(a),.21*sin(a),0],[.271*cos(a),.271*sin(a),0],.012,0xfcb531)}
 let pergola=group(shade1,0,-.843,-.202);for(let i=-3;i<=3;i++)box(pergola,0,.765,i*.13,.644,.042,.072,wood);
 for(let j of [-1,1])cylinder(pergola,j*.267,.383,.293,.023,.768,wood);
 return u=>{sun.position.set(-1.19+2.38*u,.89+.161*sin(P*u),-.687);car.position.x=-1.201+2.402*u;wheels.forEach(t=>t.rotation.z=-2.402*u/.076)}
};

return scenes[num]();
};