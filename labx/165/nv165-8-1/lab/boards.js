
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
const k=d.model,a=d.args,V=V157,ink=0x183c48,lightBlue=0x3c8ea1,iv=0xffefca,clay=0xa84729,red=0xb53527,gold=0xf7bc44,green=0x3c8050;
const M=i=>mark(group(set),a.labels[i],a.notes[i]),A=M(0),B=M(1),C=M(2),seat=(g,x,y,z)=>{g.position.set(x,y,z);return g};
const stage=(col=light)=>V.base(set,col),lathe=(g,pts,c)=>mesh(g,new T.LatheGeometry(pts.map(x=>new T.Vector2(...x)),48),c,0,0,0);
const band=(g,y,r,c,t=.013)=>ring(g,0,y,0,r,t,c).rotation.x=P/2;
const darken=(g,s)=>g.scale.setScalar(s);
const mountain=(g,x,z,h,col)=>V.patch(g,32,16,(a,b)=>{let f=a*tau,r=(1-b)*(.72+.095*cos(5*f)+.035*sin(9*f));return [x+r*cos(f)-.12*b,-.84+h*b*.98+h*.055*cos(f*4)*sin(P*b),z+r*.7*sin(f)]},col);
function ribbon(g,x,y,z,l,col,s=.13){tube(g,Array.from({length:20},(_,j)=>[x+l*j/19,y+.027*sin(j*.65),z+s*sin(j*.22)]),.017,col)}
function star(g,x,y,z,r,c){let sh=new T.Shape();for(let i=0;i<10;i++){let t=i*.2*P,l=i%2?.4*r:r;sh[i?'lineTo':'moveTo'](l*sin(t),l*cos(t))}sh.closePath();return mesh(g,new T.ExtrudeGeometry(sh,{depth:.018,bevelEnabled:false}),c,x,y,z)}
function roof(g,x,y,z,w,col){
 for(let f of [-1,1]){let l=group(g,x,y,z);l.rotation.x=f*.46;box(l,0,0,f*w*.17,w,.052,w*.36,col);for(let j=-8;j<=8;j++)rod(l,[j*w/17,.028,0],[j*w/17,.028,f*w*.35],.016,clay)}
}
function fern(g,x,z,h){V.flora(g,x,-.86,z,h,9)}
if(k==='jar'||k==='bowl'){
 stage();seat(A,-.34,-.68,0);seat(B,-.34,-.88,0);seat(C,1.11,-.88,.08);
 const isJar=k==='jar';let vase=isJar?[[.01,0],[.32,0],[.31,.08],[.53,.29],[.6,.55],[.58,.79],[.49,.98],[.26,1.1],[.23,1.31],[.32,1.37],[.32,1.42],[.25,1.42],[.19,1.32],[.18,1.15],[.4,1.01]]:[[0,.02],[.27,.02],[.29,.1],[.51,.17],[.69,.42],[.78,.7],[.81,.73],[.81,.77],[.72,.76],[.59,.34],[.32,.15],[0,.15]];
 lathe(A,vase,isJar?grain('#b7603c',1):mat(0x286860,.3));for(let [y,r] of isJar?[[.31,.54],[.76,.59],[.81,.574],[1.38,.31]]:[[.15,.465],[.55,.74],[.7,.78]])band(A,y,r,brass);
 for(let j=0;j<24;j++){let t=j*tau/24,r=isJar?.596:.693;bud(A,r*sin(t),isJar?.56:.435,r*cos(t),.038,.057,.038,j%2?iv:gold)}
 cylinder(B,0,.072,0,.73,.14,dark);cylinder(B,0,.17,0,.82,.06,wood);band(B,.17,.816,brass);for(let i=-2;i<3;i++)box(B,i*.18,.204,0,.008,.002,1.1,dark);
 if(isJar){cylinder(C,0,.24,0,.213,.48,ink,.27);band(C,.45,.264,brass);for(let j=0;j<5;j++)rod(C,[-.12+j*.05,.12,.02],[-.3+j*.145,1.14+.12*sin(j),.02],.025,j%2?wood:light)}
 else{for(let i=0;i<2;i++)rod(C,[.14,-.004,.56-i*.1],[.14,.15,-.76-i*.1],.023,wood,.04);for(let j=0;j<195;j++){let t=j*2.4,r=.655*sqrt(j/195);bud(A,r*sin(t),.7+.19*(1-r*r*2),r*cos(t),.05,.033,.042,iv)}batch(A)}
 return u=>{A.rotation.y=B.rotation.y=4.86*u}
}
if(k==='canal'){
 stage(0xa2ab52);let water=mat(0x318aaa,.22);box(A,-1.16,-.84,0,.72,.12,1.93,water);box(A,-.07,-.84,0,1.73,.12,.19,water);
 for(let i=0;i<4;i++)for(let f of [-1,1]){let x=-.48+i*.57;box(B,x,-.823,f*.484,.46,.108,.64,grain('#946940'));for(let j=0;j<5;j++){let y=group(B,x-.174+j*.086,-.76,f*(.32+.24*(j%2)));V.flora(y,0,0,0,.21,.0+4)}}
 for(let f of [-1,1])box(set,-.79,-.43,f*.15,.09,.91,.07,dark);box(set,-.79,.03,0,.096,.08,.44,dark);
 seat(C,-.79,-.6,0);box(C,0,0,0,.085,.42,.27,wood);rod(C,[0,.15,0],[0,.59,0],.023,brass);ring(C,0,.62,0,.1,.02,brass);
 for(let i=0;i<32;i++)bud(A,-1.44+.55*rand(),-.776,-.9+1.8*rand(),.011,.007,.063,0xbdebec);
 let flow=group(A,-.8,-.767,0);box(flow,1.15,0,0,2.3,.037,.175,0x87d4d0);
 for(let i=0;i<4;i++)box(flow,.32+i*.57,0,0,.057,.033,1.58,0x6abdc6);
 return u=>{C.position.y=-.6+.32*ease(u*2);flow.scale.x=.02+.98*ease((u-.05)/.95)}
}
if(k==='ship'){
 const sea=V.sea(C);let boat=group(set);boat.add(A,B);V.hull(A,2.12,.38,.62,grain('#80482b'));rod(A,[0,.36,0],[0,1.74,0],.026,dark,.019);
 for(let f of [-1,1]){V.patch(B,18,14,(x,y)=>[f*(.04+x*(f===1?.71:.83))*(1-y*.95),.54+y*(f===1?1.13:.88)+.07*x*(1-y),.13*sin(x*P)*sin((y+.1)*P*.83)],f===1?iv:0xbd592b);rod(B,[f*.04,.53,0],[f*.83,.61,0],.013,brass)}
 let bird=group(set,1,.37,-.53),flap=V.gull(bird);darken(bird,.32);
 return u=>{sea(u);boat.position.set(-.56+1.12*u,-.87+.019*sin(u*8),.08);boat.rotation.z=.038*sin(u*9);bird.position.x=1.27-1.6*u;flap(u)}
}
if(k==='map'){
 stage(0xb0b673);box(set,.44,-.847,0,.58,.038,1.96,lightBlue);box(A,-1.28,-.56,.46,.47,.6,.44,iv);roof(A,-1.28,-.19,.46,.66,clay);box(A,-1.28,-.68,.695,.19,.35,.021,dark);
 for(let i=0;i<11;i++)box(B,.02+i*.086,-.79,-.2,.079,.103,.41,wood);for(let f of [-1,1]){for(let i=0;i<4;i++)box(B,.013+i*.29,-.63,-.2+f*.211,.039,.34,.039,dark);box(B,.45,-.48,-.2+f*.211,.98,.035,.035,wood)}
 for(let i=0;i<8;i++)fern(set,-1.48+.4*i,-.66,.31);
 let pts=[[-1.23,.744],[-.49,.745],[-.49,-.2],[1.21,-.2]];
 for(let j=0;j<3;j++){let [x,z]=pts[j],[X,Z]=pts[j+1];rod(set,[x,-.86,z],[X,-.86,Z],.043,iv)}
 rod(C,[0,0,0],[0,.37,0],.018,brass);egg(C,0,.42,0,.126,.146,.126,red);
 return u=>{let j=min(2,Math.floor(u*3)),[x,z]=pts[j],[X,Z]=pts[j+1],v=u*3-j;C.position.set(x+(X-x)*v,-.716,z+(Z-z)*v)}
}
if(k==='wall'||k==='tower'){
 stage(0x918e59);let tower=k==='tower';seat(A,0,-.88,0);
 for(let j=0;j<(tower?7:1);j++){let r=1.13-j*.12,y=j===0?0:.84+(j-1)*.126,h=j===0?.8:.113;box(A,0,y+h/2,0,r,h,r*.72,j%2?0x914229:0xad5734);box(A,0,y+h,0,r+.09,.055,r*.72+.07,0xb97446);if(j===0)for(let f of [-1,1])for(let i=0;i<2;i++)box(A,f*(.35+.14*i),.39,.43,.088,.78,.088,0xc37047)}
 if(tower)cylinder(A,0,1.67,0,.17,.24,clay,.024,8);else{box(A,0,1.004,0,1,.43,.74,0xd0a277);roof(A,0,1.46,0,1.35,dark)}
 seat(B,0,-.883,.47);box(B,0,.285,0,.392,.58,.047,0x482d2b);for(let f of [-1,1])box(B,f*.236,.31,0,.075,.62,.1,0xebad77);
 for(let i=0;i<4;i++)box(B,0,.05+i*.066,.4-i*.088,.74-i*.063,.071,.19,0xa9704c);
 if(tower){for(let s of [-1,1]){fern(C,s*1.27,.4,.4);for(let i=0;i<4;i++)box(C,s*(.88+i*.18),-.76,-.17,.164,.25-.04*i,.57,0xc77452)}}
 else for(let s of [-1,1]){box(C,s*1.1,-.6,-.22,1.05,.55,.45,0xaf8c6a);for(let j=0;j<5;j++)box(C,s*(.675+j*.209),-.267,-.04,.12,.17,.094,0xd6ae80)}
 let lightbar=new T.PointLight(0xffdf9f,2,3);set.add(lightbar);let stake=group(set);cylinder(stake,0,-.86,0,.068,.033,brass);
 return u=>{let x=-1.25+2.5*u;lightbar.position.set(x,.29,.97);stake.position.set(x,0,.796);A.position.y=-.88+.28*u}
}
if(k==='wheel'){
 stage();seat(A,-.72,.03,0);for(let r of [.626,.698])ring(A,0,0,0,r,.039,r>.66?steel:ink);
 for(let i=0;i<10;i++)rod(A,[0,0,0],[.625*cos(i*.2*P),.625*sin(i*.2*P),0],.027,brass);
 rod(A,[0,0,-.245],[0,0,.08],.101,steel);rod(A,[.36,0,0],[.36,0,.196],.054,red);
 box(set,-.72,-.424,-.18,.18,.97,.14,dark);box(set,1.01,-.61,.09,.97,.54,.43,wood);rod(set,[.61,.03,.18],[1.56,.03,.18],.262,new T.MeshStandardMaterial({color:0x73949b,transparent:true,opacity:.31,depthWrite:false}));
 for(let x of [.61,1.56])ring(set,x,.03,.18,.263,.027,brass).rotation.y=P/2;
 rod(C,[0,0,0],[.584,0,0],.044,steel);rod(C,[.52,0,0],[.62,0,0],.226,brass);
 rod(B,[0,0,0],[1.23,0,0],.044,brass);for(let x of [0,1.23])rod(B,[x,0,-.039],[x,0,.039],.075,steel);
 return u=>{let t=u*5.42,x=-.72+.36*cos(t),y=.36*sin(t);A.rotation.z=t;B.position.set(x,.03+y,.18);B.rotation.z=-Math.asin(y/1.23);C.position.set(x+sqrt(1.23**2-y**2),.03,.18)}
}if(k==='plant'||k==='bamboo'||k==='forest'){
 stage(0x93904c);for(let f of [-1,1]){for(let i=0;i<3;i++)fern(C,f*(.78+.27*i),.4*sin(3*i+.3),.29+.1*rand());V.flower(C,f*1.3,-.69,.31,.13,iv)}
 if(k==='bamboo'){
 for(let j=0;j<6;j++){let b=group(A,-.82+.295*j,-.88,-.13);b.rotation.z=(2.5-j)*.104;let n=5+j%3;for(let i=0;i<n;i++){cylinder(b,0,.135+i*.266,0,.046,.263,0x598539,.04);cylinder(b,0,.26+i*.266,0,.053,.027,0x96b245)}
 for(let s of [-1,1]){let e=group(B,-.82+.295*j,-.88,-.13);e.rotation.z=b.rotation.z;branch(e,[0,n*.266-.42,0],[s*.33,n*.266-.04,.02],.022,green);for(let i=0;i<5;i++)leaf(e,s*(.06+.05*i),n*.266-.39+.059*i,.02,.29,.067,.94+.46*rand(),s*1.4)}}
 }else{
 for(let j of k==='plant'?[0]:[-.97,-.34,.55,1.12]){
 let h=j===0?1.51:1.12+rand()*.48;let stem=group(A,j,-.87,j*-.21);
 if(j===0){cylinder(stem,0,.16,0,.34,.32,clay,.45);band(stem,.3,.448,0xc37a4a,.041);cylinder(stem,0,.305,0,.395,.04,dark)}
 branch(stem,[0,0,0],[0,h,0],j===0?.035:.092,j===0?green:dark);
 for(let i=0;i<8;i++){let t=2.4*i,y=h-.19-.056*i,x=j+.33*cos(t),z=.345*sin(t)-.21*j;branch(stem,[0,y,0],[x-j,y+.2,z+.21*j],.023,green);
 if(j===0){leaf(B,x,y-.71,z,.37,.17,1.17,t);V.flower(B,x,y-.59,z,.124,i%2?gold:0xd97460)}
 else egg(B,x,y-.65,z,.25,.276,.202,foliage[i%6])}
 if(j===0){V.flower(B,0,h-.71,0,.231,gold);leaf(B,0,h-.875,0,.29,.18,.52,-1.44)}
 }}
 if(k==='forest'){let bird=group(set),flap=V.gull(bird);darken(bird,.27);return u=>{bird.position.set(-1.33+2.66*u,.37+.37*sin(P*u),.49);flap(u)}}
 if(k==='plant')return u=>{B.scale.setScalar(.48+.52*u);B.position.y=-.33*(1-u)};
 return u=>{for(let g of [A,B]){g.rotation.z=-.155+.31*u;g.position.x=-.88*sin(g.rotation.z)}}
}
if(k==='lamp'||k==='stars'){
 stage(ink);let sky=k==='stars';rounded(C,0,.042,-.71,3.27,1.83,.065,.14,0x132444);
 for(let j=0;j<66;j++)bud(C,-1.54+3.05*rand(),-.62+rand()*1.49,-.66,.016,.016,.016,iv);batch(C);
 if(sky){for(let j=0;j<4;j++)mountain(B,-1.11+.71*j,.12,.42+.32*rand(),j%2?0x1d4954:0x2b5d64);star(A,0,0,0,.135,0xf8c443);egg(B,1.03,.565,-.53,.214,.214,.214,iv);
 return u=>{A.position.set(-1.29+2.46*u,.06+.595*sin(P*u),-.21);A.rotation.z=u*1.19}}
 seat(A,-.27,-.87,.07);lathe(A,[[0,0],[.41,0],[.37,.15],[.28,.22],[.14,.25],[.1,.4]],brass);
 let glass=new T.MeshPhysicalMaterial({color:0xffedb3,roughness:.2,transparent:true,opacity:.23,depthWrite:false});
 lathe(A,[[.19,.315],[.284,.46],[.28,.62],[.135,.97],[.17,1.27]],glass);band(A,1.267,.17,brass);
 for(let i=0;i<4;i++){let y=.37+.152*i;box(C,.89,y-.98,.09,.92,.141,.52,i%2?0x1f6658:0x8c4042);box(C,.89,y-.98,.097,.915,.08,.527,iv)}
 seat(B,-.27,-.474,.07);let flame=new T.MeshBasicMaterial({color:0xffbf3e});egg(B,0,.14,0,.094,.198,.087,flame);let gl=new T.PointLight(0xff9825,1,3);B.add(gl);gl.position.set(0,.12,.3);
 return u=>{B.scale.setScalar(.1+1.09*u);gl.intensity=.04+1.44*u}
}
if(k==='flag'){
 stage(0x80a355);rod(A,[-1.1,-.9,0],[-1.1,1.0,0],.035,wood);egg(A,-1.1,1,0,.066,.08,.066,brass);
 seat(B,-1.07,.8,.014);let flag=V.patch(B,36,14,(i,j)=>[i*1.83,-j*.9,0],mat(0xbe3426));let p=flag.geometry.attributes.position;
 for(let x of [-1.45,1.06,1.33])fern(C,x,.35,.35);cylinder(C,-1.1,-.818,0,.23,.145,steel,.178);
 return u=>{B.position.y=.097+.76*u;for(let i=0;i<p.count;i++){let x=p.getX(i);p.setZ(i,.117*x*sin(5*x-9*u+.56*p.getY(i)))}p.needsUpdate=true;flag.geometry.computeVertexNormals()}
}
if(k==='scale'){
 stage();cylinder(A,0,-.82,0,.395,.14,ink,.325);cylinder(A,0,-.176,0,.059,1.37,brass,.041);egg(A,0,.59,0,.092,.092,.087,brass);let beam=group(set,0,.5,0);box(beam,0,0,0,2.18,.065,.073,brass);
 for(let f of [-1,1]){let g=f===-1?B:C;
 for(let j=0;j<3;j++){let t=j*tau/3;rod(g,[0,0,0],[.428*sin(t),-.832,.428*cos(t)],.009,brass)}
 let pan=group(g,0,-.96,0);lathe(pan,[[0,0],[.19,.022],[.42,.107],[.446,.152]],brass);band(pan,.15,.445,ink);cylinder(g,0,-.812,0,.16,.245,f===-1?ink:clay,.111);band(g,-.713,.121,gold)}
 return u=>{let t=.195-.371*u;beam.rotation.z=t;B.position.set(-1.03*cos(t),.5-1.03*sin(t),0);C.position.set(1.03*cos(t),.5+1.03*sin(t),0)}
}
if(k==='mic'){
 stage();seat(A,-.79,-.075,.01);seat(B,-.79,-.875,.01);cylinder(B,0,.085,0,.434,.157,ink,.38);cylinder(B,0,.431,0,.052,.676,brass);
 rounded(A,0,.25,0,.65,.924,.431,.22,steel);rounded(A,0,.25,.231,.549,.764,.039,.187,ink);
 for(let i=0;i<10;i++)box(A,0,-.048+i*.066,.272,.45-.007*(i-4.5)**2,.024,.018,brass);for(let f of [-1,1]){rod(B,[f*.391,.744,0],[f*.391,1.061,0],.034,ink);rod(B,[0,.74,0],[f*.393,.74,0],.034,ink);rod(B,[f*.31,1.054,0],[f*.436,1.054,0],.068,brass)}
 seat(C,.726,-.416,0);rounded(C,0,0,0,1.185,.875,.54,.088,dark);rounded(C,0,0,.29,1.02,.661,.037,.069,iv);
 for(let j=0;j<17;j++){let t=(j-8)*.113;rod(C,[.506*sin(t),-.239+.506*cos(t),.318],[.44*sin(t),-.239+.44*cos(t),.318],.012,j>13?red:ink)}
 let needle=group(C,0,-.239,.338);rod(needle,[0,0,0],[0,.468,0],.021,red,.005);bud(needle,0,0,0,.047,.047,.03,ink);
 return u=>{needle.rotation.z=.88-1.73*u}
}
if(k==='book'||k==='type'||k==='beat'){
 stage();const book=k==='book',beat=k==='beat';
 if(book){
 for(let f of [-1,1]){
 let g=f===-1?A:B;box(g,.784*f,-.78,0,1.53,.1,1.73,f===1?0x135556:0x903e33);
 for(let j=0;j<9;j++)V.patch(g,24,4,(t,h)=>[f*(.029+t*1.455),-.635+.021*j+.089*sin(P*t)-.015*t,(h-.5)*1.582],j%2?0xe1cc9a:iv);
 for(let j=0;j<10;j++){let z=-.536+j*.119;tube(g,Array.from({length:11},(_,i)=>{let u=.123+.066*i*(j%3?.999:.71);return [f*(.029+u*1.455),-.452+.089*sin(P*u)-.015*u,z]}),.009,ink)}
 }
 ring(C,0,0,0,.326,.032,brass).rotation.x=P/2;rod(C,[.232,0,.22],[.63,.002,.583],.048,dark,.073);let lens=mat(0x81bdcc).clone();lens.transparent=true;lens.opacity=.23;egg(C,0,0,0,.323,.054,.323,lens);
 return u=>{C.position.set(-1.045+1.883*u,-.21,.134*sin(6*u))}
 }
 if(beat){
 let words=a.words,n=words.length,s=2.94/n;for(let j of [-1,1])box(C,0,-.72,.31*j,3.07,.29,.123,dark);
 for(let i=0;i<n;i++){let x=(i-(n-1)/2)*s,g=i<n/2?A:B;box(g,x,-.519,0,s*.94,.142,1.5-i*.044,i%2?wood:light);
 for(let f of [-1,1])cylinder(g,x,-.437,.319*f,.034,.022,brass);
 badge(g,x,-.437,0,.92*s,.263,words[i],'#fff0d3','#134a4f',.53).rotation.x=-P/2}
 let tap=group(C);rod(tap,[0,0,0],[.12,.563,-.58],.026,wood);bud(tap,0,0,0,.107,.107,.107,red);
 return u=>{tap.position.set((u-.5)*s*(n-1),-.287+.208*abs(sin(P*u*(n-1))),.198)}
 }
 let t=group(B);for(let i=0;i<3;i++){let x=(i-1)*1.054,g=[A,t,C][i];rounded(g,x,-.318,-.025,.992,1.026,.347,.072,[ink,clay,0x307468][i]);badge(g,x,-.316,.164,.934,.454,a.parts[i],'#fff4da',['#153c49','#ad482b','#2e7567'][i],.53);for(let f of [-1,1])bud(g,x+.379*f,-.704,.155,.035,.035,.014,brass)}
 return u=>{t.position.y=.603*u;t.rotation.y=.26*sin(P*u)}
}
throw Error('Mô hình chưa được khai báo '+k);
})()};