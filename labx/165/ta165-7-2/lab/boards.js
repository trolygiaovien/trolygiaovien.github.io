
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
const gold=brass,bl=0x166ba1,rd=0xd94134,gn=0x2c8869,y=0xffc349,iv=0xfff2dd,ink=0x273949,milk=0xf9fcfe,orange=0xf19a3f,pk=0xef8c85,lt=0xb8dce6;
function artefact(g,key){
 const B=(...a)=>box(g,...a),E=(...a)=>egg(g,...a),C=(...a)=>cylinder(g,...a),R=(...a)=>rod(g,...a),D=(...a)=>rounded(g,...a),L=(...a)=>ring(g,...a),flat=(x,a,z,r,wire,hue)=>{let k=L(x,a,z,r,wire,hue);k.rotation.x=P/2;return k};
 const txt=(x,a,z,w,h,text,c='#ffedbf',b='#114b50')=>badge(g,x,a,z,w,h,text,c,b);
 function wheel(x,a,z,r){L(x,a,z,r,.026,ink);L(x,a,z,r-.025,.01,steel);E(x,a,z,.034,.034,.034,steel);for(let i=0;i<8;i++)R([x,a,z],[x+r*cos(i*P/4),a+r*sin(i*P/4),z],.005,steel)}
 function plate(){C(0,.038,0,.365,.052,lt,.46);C(0,.072,0,.458,.018,iv);flat(0,.079,0,.44,.015,bl)}
 function bow(a,b,c){tube(g,[[a,b,c],[a+.1,b+.074,c],[a+.16,b,c],[a+.09,b-.07,c],[a,b,c]],.018,rd)}
 switch(key){
 case 'pizza':case 'pasta':plate();if(key=='pizza'){C(0,.132,0,.408,.06,0xd48b4f);C(0,.166,0,.368,.019,0xeeb742);flat(0,.155,0,.385,.027,0xe0a85f);for(let j=0;j<7;j++){let x=.258*cos(j*tau/7),z=.258*sin(j*tau/7);C(x,.188,z,.075,.02,rd);C(x,.201,z,.045,.01,pk);leaf(g,x,.201,z,.119,.08,1.2,j*2,gn)}C(0,.19,0,.083,.016,rd)}else{for(let i=0;i<19;i++){let f=i*2; tube(g,Array.from({length:10},(_,n)=>[(.268-.005*i)*cos(f+.5*n),.115+.011*i+.009*sin(n+f),(.26-.003*i)*sin(f+.53*n)]),.018,0xf8c95b,18)}for(let i=0;i<8;i++)E(.13*cos(i),.31,.13*sin(i),.083,.035,.068,i%3?rd:gn)}
 g.rotation.x=.38;break;
 case 'popcorn':C(0,.31,0,.245,.58,iv,.33);for(let i=0;i<12;i++)R([.244*cos(i*P/6),.031,.244*sin(i*P/6)],[.323*cos(i*P/6),.6,.323*sin(i*P/6)],.03,rd,.041);flat(0,.61,0,.33,.022,rd);for(let i=0;i<52;i++){let r=.27*sqrt(rand());bud(g,r*cos(2.4*i),.75-r*r*1.8+.055*rand(),r*sin(2.4*i),.087,.084,.082,i%2?iv:0xffdc8d)}batch(g);break;
 case 'kite':{
 let h=group(g,0,.625,0);h.rotation.z=-.27;let pts=[[0,.37,0],[.34,.06,0],[0,-.45,0],[-.34,.06,0]];for(let i=0;i<4;i++){mesh(h,new T.BufferGeometry().setFromPoints([v(0,.06,.018),v(...pts[i]),v(...pts[(i+1)%4])]),[rd,bl,y,gn][i],0,0,0).geometry.computeVertexNormals();rod(h,[0,.06,.03],pts[i],.012,dark)}
 tube(g,[[-.115,.195,0],[-.23,.155,0],[-.25,.091,.06],[-.43,.04,.06]],.011,rd);bow(-.35,.071,.04);break}
 case 'bike':{
 for(let x of [-.296,.296])wheel(x,.187,0,.161);
 const a=[-.296,.187,.01],b=[-.075,.215,.01],c=[-.13,.47,.01],q=[.182,.49,.01],e=[.296,.187,.01];
 for(let pair of [[a,b],[a,c],[b,c],[b,q],[q,c],[e,q],[q,[.15,.594,.01]]])R(...pair,.018,gn);
 L(-.075,.215,.035,.054,.013,steel);R([.12,.605,.02],[.23,.605,.02],.021,ink);E(-.132,.49,0,.102,.029,.049,ink);R([-.075,.215,.044],[.012,.17,.058],.012,steel);B(.016,.17,.059,.069,.021,.044,ink);break}
 case 'ball':E(0,.348,0,.343,.343,.343,orange);for(let i=0;i<3;i++){let l=L(0,.348,0,.343,.008,ink);l.rotation.set(.21+i*P/2,i*1.03,.41)}break;
 case 'boat':case 'river':case 'sand':case 'shell':{
 if(key=='shell'){for(let i=-6;i<=6;i++){let a=i*.17;E(.222*sin(a),.33*cos(a),0,.069,.32,.095,i%2?pk:iv).rotation.z=-a}E(0,.08,0,.169,.065,.099,orange);break}
 if(key=='sand'){C(0,.034,0,.44,.068,0xe5bc75);C(0,.206,0,.27,.311,0xe3ae67,.22);for(let i=0;i<7;i++)C(.165*cos(i*tau/7),.392,.165*sin(i*tau/7),.043,.09,0xe3ae67);C(0,.506,0,.085,.286,0xf2cc95,.062);R([0,.665,0],[0,.919,0],.008,ink);B(.068,.868,0,.145,.083,.01,rd);break}
 E(0,.071,0,.47,.071,.321,bl);if(key=='river'){for(let s of [-1,1]){E(s*.294,.135,0,.165,.096,.33,gn);for(let i=0;i<4;i++)E(s*(.18+i*.042),.205,-.18+i*.119,.075,.052,.065,i%2?steel:light)}g.rotation.x=.55;break}
 C(0,.22,0,.204,.199,rd,.335).scale.z=.51;R([0,.30,0],[0,1,0],.017,dark);for(let s of [-1,1])mesh(g,new T.BufferGeometry().setFromPoints([v(.025*s,.372,0),v(.32*s,.372,0),v(.025*s,s<0?.915:.729,0)]),s<0?iv:y,0,0,0).geometry.computeVertexNormals();break}
 case 'rainbow':for(let i=0;i<6;i++)mesh(g,new T.TorusGeometry(.437-.043*i,.023,9,50,P),[rd,orange,y,gn,bl,0x8058a2][i],0,.122,0);for(let s of [-1,1])for(let j=-1;j<2;j++)E(s*.34+j*.072,.092+(j?0:.048),.01,.105,.086,.1,iv);break;
 case 'tree':case 'flower':case 'plant':case 'rose':{
 let flower=key=='flower'||key=='rose';if(key!='tree'){C(0,.145,0,.151,.29,0xb76a44,.211);flat(0,.288,0,.209,.025,0xe19163);C(0,.284,0,.18,.011,dark)}
 for(let i=0;i<3;i++){let x=(i-1)*.22,b=.915-.135*abs(i-1);R([0,key=='tree'?0:.284,0],[x,b-.05,0],key=='tree'?.068:.017,key=='tree'?dark:gn,.012);
 if(flower){for(let j=0;j<7;j++)E(x+.086*sin(j*tau/7),b+.086*cos(j*tau/7),.031,.05,.067,.033,key=='rose'?rd:pk).rotation.z=-j*tau/7;E(x,b,.059,.062,.062,.052,y)}
 else if(key=='tree'){E(x,b-.063,0,.222,.24,.22,foliage[i]);E(x+.04,b-.165,.101,.12,.134,.12,foliage[i+2])}
 for(let j=0;j<4;j++)leaf(g,x*.58,.43+j*.074,.01,.23,.123,1.18,j*1.93+i*.35)
 }break}
 case 'square':case 'n11':case 'n13':case 'n15':case 'n8':case 'n9':case 'n12':case 'n10':case 'sign':{
 D(0,.381,.001,.743,.738,.127,.056,key=='square'?gn:bl);if(key=='square'){D(0,.377,.065,.566,.564,.033,.025,lt);for(let s of [-1,1])for(let j of [-1,1])E(s*.296,.381+j*.296,.093,.035,.035,.023,y)}else txt(0,.38,.072,.639,.653,key.slice(1),'#fffafa','#166ba1');break}
 case 'pencil':case 'pen':case 'brush':case 'paint':{
 C(0,.194,0,.159,.382,0x196275,.191);flat(0,.384,0,.192,.014,y);
 for(let i=0;i<4;i++){let x=(i-1.5)*.065,z=i%2?.07:-.04,b=.78+(i%3)*.077,r=[rd,y,bl,gn][i];R([x,.16,z],[x*2,b,z],.039,r,.039,6);R([x*2,b,z],[x*2.2,b+.098,z],.039,light,.011);E(x*2.2,b+.098,z,.012,.023,.012,ink)}
 break}
 case 'book':case 'books':case 'notebook':case 'diary':case 'story':{
 for(let i=0;i<3;i++){let a=group(g,0,i*.155+.085,0);a.rotation.y=(i-1)*.135;let c=[bl,rd,gn][i];box(a,0,0,0,.686,.101,.479,iv);for(let s of [-1,1])box(a,0,s*.062,0,.744,.025,.52,c);rod(a,[-.349,0,-.238],[-.349,0,.238],.066,c);box(a,.08,0,.253,.06,.015,.14,y)}
 break}
 case 'box':case 'gift':case 'parcel':case 'bin':{
 let c=key=='bin'?gn:key=='gift'?rd:wood;D(0,.298,0,.617,.586,.54,.031,c);D(0,.618,0,.664,.077,.568,.027,key=='gift'?rd:c);if(key=='gift'){B(0,.337,0,.091,.667,.6,y);B(0,.335,0,.68,.664,.079,y);for(let s of [-1,1])L(s*.118,.742,0,.107,.023,y).scale.y=.65}else if(key=='bin'){txt(0,.383,.282,.433,.162,'PAPER');for(let s of [-1,1])E(s*.252,.057,0,.055,.055,.076,ink)}else for(let i=0;i<3;i++)B(0,.133+.166*i,.274,.595,.011,.01,dark);break}
 case 'jam':case 'juice':case 'yogurt':case 'jelly':case 'water':case 'milk':case 'tea':case 'bottle':case 'jar':{
 let c=({jam:rd,juice:orange,jelly:pk,yogurt:iv,water:lt,milk:iv,tea:0xbe7646})[key]||lt;
 C(0,.323,0,.229,.636,c,.248);flat(0,.648,0,.242,.014,iv);if(['jam','jar','yogurt'].includes(key)){C(0,.674,0,.265,.05,rd);for(let i=0;i<16;i++)C(.258*cos(i*P/8),.676,.258*sin(i*P/8),.009,.044,pk)}
 if(['water','milk','bottle'].includes(key)){C(0,.721,0,.234,.153,c,.096);C(0,.828,0,.107,.072,bl)}
 if(['juice','tea'].includes(key))R([.06,.448,0],[.176,.95,0],.019,rd);
 C(0,.321,0,.244,.215,iv);E(0,.322,.243,.081,.074,.016,key=='jam'?rd:gn);leaf(g,.03,.369,.245,.092,.05,.89,.67,gn);break}
 case 'van':case 'car':case 'bus':case 'train':{
 let high=key!='car';D(0,.271,0,.856,.256,.414,.082,rd);D(-.046,high?.457:.401,0,.635,high?.41:.273,.391,.05,key=='bus'?y:iv);
 for(let i=0;i<3;i++)for(let s of [-1,1])D(-.24+i*.197,high?.503:.458,s*.203,.164,high?.184:.121,.009,.021,ink);
 for(let s of [-1,1])for(let j of [-1,1]){E(s*.252,.124,j*.213,.122,.122,.06,ink);E(s*.252,.124,j*.268,.068,.068,.013,steel);E(s*.421,.239,j*.151,.019,.039,.035,y)}
 if(key=='train'){for(let j of [-1,1])B(0,.022,j*.216,.942,.028,.044,steel);R([-.123,.65,0],[.018,.787,0],.011,ink);R([.018,.787,0],[.121,.654,0],.011,ink);R([-.087,.795,0],[.11,.795,0],.013,ink)}g.rotation.y=-.36;break}
 case 'house':case 'school':case 'shop':case 'hospital':case 'museum':case 'hotel':case 'library':case 'office':case 'factory':case 'cinema':{
 let c=key=='house'?iv:key=='hospital'?lt:0xdeac65;
 B(0,.334,0,.69,.659,.483,c);B(0,.204,.248,.174,.402,.028,gn);E(.045,.202,.274,.019,.019,.014,gold);
 for(let s of [-1,1]){B(s*.214,.26,.245,.148,.189,.031,milk);B(s*.214,.26,.268,.125,.163,.021,bl);B(s*.214,.26,.284,.01,.16,.013,iv)}
 if(key=='school'){txt(0,.51,.258,.573,.116,'SCHOOL')}if(key=='house'||key=='school'){for(let s of [-1,1])B(s*.21,.736,0,.516,.052,.586,rd).rotation.z=-s*.49;E(0,.652,.251,.069,.069,.024,bl)}else{B(0,.69,0,.779,.078,.544,gn);if(key=='hospital'){B(0,.509,.253,.172,.044,.033,rd);B(0,.509,.253,.044,.172,.033,rd)}else txt(0,.521,.252,.622,.14,key.toUpperCase())}break}
 case 'yam':case 'grapes':case 'apple':case 'fruit':case 'orange':case 'rice':case 'bowl':case 'salad':{
 C(0,.135,0,.192,.26,iv,.385);flat(0,.262,0,.381,.017,gn);
 if(key=='grapes')for(let i=0;i<23;i++){let r=.24*sqrt(rand());E(r*sin(2.4*i),.584-r+.05*rand(),r*cos(2.4*i),.093,.098,.093,0x70498a)}
 else if(key=='rice'||key=='bowl'||key=='salad'){E(0,.26,0,.342,.139,.342,key=='salad'?gn:iv);for(let i=0;i<52;i++){let r=.319*sqrt(rand());bud(g,r*sin(i*2.4),.404-.98*r*r,r*cos(i*2.4),.038,.018,.024,key=='salad'?[gn,rd,y][i%3]:milk)}batch(g)}
 else for(let i=0;i<3;i++){let x=.158*cos(i*tau/3),z=.158*sin(i*tau/3);if(key=='yam')E(x,.43,z,.116,.264,.117,0x965734).rotation.z=i*.79;else{E(x,.406,z,.157,.154,.151,key=='orange'?orange:rd);R([x,.526,z],[x+.042,.618,z],.014,dark);leaf(g,x,.559,z,.131,.078,.94,i*1.81)}}break}
 case 'yoyo':for(let s of [-1,1]){E(0,.277,s*.081,.277,.277,.096,bl);E(0,.277,s*.16,.12,.12,.022,y)}tube(g,[[0,.28,0],[.29,.219,0],[.285,.05,.12],[.21,.025,.249],[.04,.02,.265]],.011,iv);g.rotation.y=.62;break;
 case 'fox':case 'zebra':case 'horse':case 'cat':case 'dog':case 'rabbit':case 'tiger':case 'bear':case 'elephant':{
 let c=({fox:orange,cat:0xf1b65d,zebra:iv,horse:0x97552c,rabbit:iv,dog:0xc28442,tiger:orange,bear:0x855333,elephant:0x92a3ab})[key],long=key=='zebra'||key=='horse',big=key=='elephant',stripes=key=='zebra'||key=='tiger';
 E(-.068,.372,0,.338,.206,.177,c);
 for(let s of [-1,1])for(let j of [-1,1]){let x=-.064+s*.207,z=j*.093;R([x,.307,z],[x,.043,z],big?.079:.057,c,long?.029:.045);E(x+.013,.044,z,.069,.044,.052,long?ink:c)}
 if(stripes)for(let j=0;j<6;j++){let x=-.287+j*.072,r=sqrt(1-((x+.068)/.338)**2);E(x,.38,0,.026,.211*r,.181*r,ink)}
 let a=long?.754:.619;E(.211,a-.145,0,.12,long?.268:.158,.116,c).rotation.z=-.36;E(.299,a,0,.177,.175,.172,c);
 for(let s of [-1,1]){E(.24,a+(big?.01:.129),.121*s,big?.101:.055,big?.166:key=='rabbit'?.204:.098,big?.115:.051,c).rotation.z=.243;E(.385,a+.043,.144*s,.025,.025,.022,ink)}
 E(.43,a-.058,0,.126,.083,.116,long?ink:iv);E(.535,a-.036,0,.024,.021,.03,ink);
 if(big)tube(g,[[.434,a,0],[.53,a-.13,0],[.51,.241,.061],[.604,.233,.091]],.067,c);
 if(key=='fox')E(-.383,.464,0,.094,.212,.117,orange).rotation.z=.689;else tube(g,[[-.327,.39,0],[-.478,.343,0],[-.514,.19,.08]],.023,long?ink:c);
 g.rotation.y=-.52;g.scale.setScalar(.875);break}
 case 'cake':C(0,.178,0,.386,.339,0xca884e);C(0,.364,0,.399,.074,iv);flat(0,.185,0,.385,.021,iv);for(let i=0;i<8;i++)E(.301*cos(i*P/4),.435,.301*sin(i*P/4),.059,.055,.059,rd);C(0,.537,0,.028,.267,bl);E(0,.736,0,.036,.062,.036,orange);break;
 case 'table':case 'desk':case 'chair':case 'bed':{
 let bed=key=='bed',h=bed?.286:.442;
 for(let s of[-1,1])for(let j of[-1,1])B(s*.304,h/2,j*.167,.048,h,.047,dark);
 B(0,h,0,.775,.059,.462,wood);
 if(key=='chair')D(0,.673,-.181,.69,.42,.05,.045,wood);
 if(bed){D(0,.389,0,.728,.144,.446,.043,iv);D(.133,.471,0,.466,.036,.441,.015,gn);E(-.238,.486,0,.102,.048,.169,milk);B(-.37,.398,0,.042,.376,.465,dark)}
 if(key=='desk')B(0,.345,0,.557,.114,.335,light);break}
 case 'shirt':case 'shorts':case 'shoe':{
 if(key=='shoe'){for(let s of [-1,1]){let z=s*.135;E(0,.105,z,.339,.104,.131,iv);E(-.054,.198,z,.294,.147,.127,bl);E(-.178,.304,z,.117,.049,.085,ink);for(let j=0;j<4;j++)R([-.028+.046*j,.348-.018*j,z-.084],[-.028+.046*j,.348-.018*j,z+.084],.016,iv)}g.rotation.y=.52}
 else if(key=='shorts'){B(0,.381,0,.592,.235,.121,gn);for(let s of[-1,1])B(s*.168,.154,0,.27,.28,.124,gn).rotation.z=s*.112;B(0,.482,0,.601,.069,.14,ink)}
 else{D(0,.362,0,.434,.711,.086,.049,bl);for(let s of[-1,1]){D(s*.292,.551,0,.217,.326,.081,.042,bl).rotation.z=s*.62;B(s*.357,.433,.011,.217,.047,.086,y).rotation.z=s*.62}E(0,.702,.054,.092,.081,.022,iv);for(let i=0;i<3;i++)E(0,.556-i*.112,.058,.016,.016,.016,y)}
 break}
 case 'tent':for(let s of[-1,1])B(s*.217,.363,0,.836,.033,.619,gn).rotation.z=-s*1.04;
 for(let j of [-1,1]){for(let s of [-1,1])R([s*.43,.018,j*.325],[0,.731,j*.325],.018,dark);mesh(g,new T.BufferGeometry().setFromPoints([v(-.392,.024,j*.294),v(-.065,.024,j*.294),v(0,.708,j*.294)]),y,0,0,0).geometry.computeVertexNormals()}break;
 case 'kettle':E(0,.283,0,.292,.267,.243,bl);C(0,.537,0,.167,.031,steel);E(0,.58,0,.058,.045,.057,dark);R([.152,.257,0],[.392,.529,0],.095,bl,.055);L(-.244,.319,0,.161,.023,dark);break;
 case 'blanket':for(let i=0;i<3;i++){D(0,i*.128+.083,0,.684,.116,.487,.046,i%2?lt:bl);B(-.175,i*.128+.087,0,.072,.13,.517,iv)}break;
 case 'girl':case 'boy':case 'teacher':case 'doctor':case 'farmer':case 'cook':case 'friend':case 'woman':case 'man':{
 let adult=!['girl','boy','friend'].includes(key),hair=key=='woman'||key=='girl',skin=0xdba174,coat=['doctor','cook'].includes(key)?iv:hair?rd:gn;
 for(let s of[-1,1]){R([.093*s,.108,0],[.081*s,.384,0],.067,ink);E(.093*s,.063,.028,.078,.059,.109,dark);R([s*.133,.555,0],[s*.219,.364,.033],.055,coat);E(s*.223,.34,.033,.05,.061,.051,skin)}
 D(0,.475,0,.286,.327,.187,.065,coat);E(0,.765,.014,.184,.194,.173,skin);E(0,.854,-.027,.199,.142,.17,ink);
 for(let s of [-1,1]){E(.069*s,.775,.174,.014,.018,.011,ink);if(hair)E(s*.166,.718,-.057,.05,.146,.081,ink)}
 tube(g,[[-.049,.701,.172],[0,.687,.18],[.049,.701,.172]],.007,0x8e413b);
 if(key=='teacher'){D(-.189,.424,.111,.175,.183,.033,.011,rd);B(-.178,.419,.137,.123,.022,.014,iv)}if(key=='doctor'){B(.065,.544,.103,.078,.023,.015,rd);B(.065,.544,.103,.024,.083,.014,rd)}
 if(key=='cook'){C(0,.976,0,.192,.157,iv);E(0,1.058,0,.242,.092,.214,iv)}
 if(key=='farmer')C(0,.959,0,.318,.183,light,.025);
 if(!adult)g.scale.setScalar(.87);break}
 case 'clock':case 'medal':{
 let medal=key=='medal';if(medal)for(let s of [-1,1])B(s*.133,.645,0,.113,.555,.042,rd).rotation.z=-s*.548;
 let a=medal?.309:.415,r=medal?.288:.38;R([0,a,-.08],[0,a,0],r,medal?gold:bl);L(0,a,.012,r,.023,medal?y:gn);R([0,a,0],[0,a,.014],r*.929,medal?y:iv);
 if(medal)txt(0,a,.02,.199,.301,'1','#8e522d','#ffc649');else{for(let i=0;i<12;i++)E(.316*cos(i*P/6),a+.316*sin(i*P/6),.021,.018,.018,.014,ink);R([0,a,.05],[0,a+.27,.05],.012,ink);R([0,a,.05],[0,a-.184,.05],.023,rd);E(0,a,.05,.031,.031,.019,gold)}
 break}
case 'calendar':D(0,.34,0,.737,.647,.17,.042,iv);B(0,.583,0,.739,.163,.191,rd);for(let i=0;i<7;i++){L(-.29+i*.098,.677,.023,.049,.011,steel).rotation.y=P/2;for(let j=0;j<4;j++)B(-.29+i*.098,.121+.1*j,.091,.066,.066,.009,i>4?pk:lt)}break;
case 'camera':D(0,.311,0,.771,.502,.31,.059,ink);B(0,.556,0,.716,.046,.289,steel);D(0,.604,0,.27,.108,.19,.026,ink);for(let i=0;i<3;i++)R([0,.311,.154+i*.072],[0,.311,.22+i*.072],.215-i*.028,[steel,ink,bl][i]);L(0,.311,.37,.158,.018,ink);E(.073,.389,.369,.035,.031,.011,lt);C(.25,.602,0,.066,.047,rd);break;
case 'cloud':case 'sun':case 'leaf':case 'globe':{
 let a=.456;if(key=='leaf'){R([-.226,.029,0],[.176,.791,0],.014,gn);leaf(g,-.231,.022,.01,.886,.435,0,0,gn).rotation.z=-.514;break}
 if(key=='cloud'){for(let i=-1;i<2;i++)E(i*.199,.22+(i?0:.108),0,.221,.223,.18,lt);break}
 E(0,a,0,key=='sun'?.287:.341,key=='sun'?.287:.341,key=='sun'?.287:.341,key=='sun'?y:bl);
 if(key=='sun')for(let i=0;i<12;i++)R([.314*cos(i*P/6),a+.314*sin(i*P/6),0],[.437*cos(i*P/6),a+.437*sin(i*P/6),0],.023,orange);
 else{C(0,.042,0,.181,.063,dark);L(0,a,0,.393,.017,gold);for(let i=-2;i<3;i++){L(0,a,0,.343,.004,lt).rotation.y=i*.61;flat(0,a+.123*i,0,sqrt(.343**2-(.123*i)**2),.004,lt)}R([-.12,.068,0],[.146,.856,0],.015,gold)}break}
case 'tv':case 'phone':case 'laptop':{
 if(key=='tv'){D(0,.441,0,.881,.536,.086,.043,ink);D(0,.443,.049,.804,.453,.009,.024,bl);for(let s of[-1,1])R([.27*s,.179,0],[.313*s,.018,.084],.023,steel);E(.175,.505,.079,.095,.095,.012,y);E(0,.298,.086,.385,.073,.009,gn);break}
 if(key=='laptop'){D(0,.33,-.164,.8,.53,.052,.023,ink);B(0,.33,-.127,.706,.437,.014,bl);B(0,.055,.059,.827,.064,.476,steel);for(let i=-4;i<5;i++)for(let j=0;j<3;j++)B(.076*i,.095,-.096+.072*j,.063,.014,.056,ink);B(0,.092,.207,.252,.01,.124,lt)}
 else{D(0,.441,0,.438,.859,.065,.034,ink);D(0,.45,.039,.392,.756,.011,.03,bl);for(let i=-1;i<2;i++)for(let j=0;j<3;j++)D(i*.113,.31+j*.119,.057,.079,.082,.01,.014,[y,iv,gn,pk][(i+1+j)%4]);B(0,.801,.064,.13,.013,.01,ink)}break}
case 'robot':{
 D(0,.423,0,.446,.359,.295,.074,lt);D(0,.771,0,.537,.296,.29,.066,iv);D(0,.793,.15,.432,.167,.023,.051,ink);C(0,.958,0,.016,.127,steel);E(0,1.034,0,.039,.039,.039,rd);
 for(let s of[-1,1]){E(.115*s,.791,.177,.032,.042,.022,0x57decc);E(.223*s,.449,0,.063,.065,.08,steel);R([.238*s,.45,0],[.356*s,.265,.042],.048,bl);E(.367*s,.249,.046,.082,.085,.082,iv);R([.113*s,.278,0],[.113*s,.064,0],.067,ink);E(.114*s,.076,.055,.121,.079,.146,steel)}
 for(let i=0;i<3;i++)B(-.072+i*.069,.422,.159,.041,.086,.017,[rd,y,gn][i]);break}
case 'guitar':{
 let a=group(g);a.rotation.z=-.352;a.position.set(-.126,.103,0);for(let [b,r] of [[.104,.218],[.332,.161]])egg(a,0,b,0,r,r,.069,wood);
 box(a,0,.659,0,.083,.613,.052,dark);rounded(a,0,.964,0,.124,.196,.061,.017,wood);
 egg(a,0,.244,.072,.074,.074,.012,ink);ring(a,0,.244,.09,.08,.009,brass);box(a,0,.099,.071,.133,.021,.021,ink);for(let i=0;i<5;i++)rod(a,[(i-2)*.013,.101,.089],[(i-2)*.012,.984,.05],.003,iv);for(let i=0;i<6;i++)box(a,0,.5+i*.048,.046,.08,.008,.011,steel);break}
case 'lamp':C(0,.049,0,.222,.091,bl);R([0,.08,0],[0,.632,0],.023,gold);E(0,.623,0,.121,.122,.121,iv);C(0,.754,0,.312,.353,y,.174);flat(0,.574,0,.308,.011,brass);break;
case 'moon':case 'planet':{E(0,.389,0,.359,.359,.359,key=='moon'?0xcccecc:0xbe785c);if(key=='moon'){for(let i=0;i<10;i++){let r=.256*sqrt(rand()),x=r*cos(i*2.4),b=r*sin(i*2.4);E(x,b+.389,sqrt(.359**2-r*r),.05,.045,.011,0x929796)}}else L(0,.389,0,.467,.036,y).rotation.set(1.2,.06,.23);break}
case 'mountain':case 'island':{E(0,.067,0,.491,.066,.34,bl);for(let i=0;i<3;i++){let a=.6-.147*(i%2);C((i-1)*.207,.079+a/2,(i%2)*.127,.231,a,foliage[i],.02,9);if(key=='mountain')C((i-1)*.207,.079+a-.053,(i%2)*.127,.071,.13,iv,.006,9)}break}
case 'bridge':{E(0,.069,0,.479,.064,.34,bl);for(let s of[-1,1]){B(.309*s,.413,0,.063,.743,.091,rd);for(let j of[-1,1])R([s*.305,.764,0],[s*.321+j*.156,.313,0],.011,steel)}B(0,.308,0,.945,.056,.198,dark);tube(g,[[-.31,.773,0],[0,.523,0],[.31,.773,0]],.013,steel);for(let i=-3;i<=3;i++)B(i*.069,.439+.03*abs(i),0,.012,.248+.061*abs(i),.012,steel);break}
case 'vase':C(0,.235,0,.151,.43,bl,.296);C(0,.563,0,.296,.229,bl,.146);C(0,.748,0,.144,.153,bl,.164);flat(0,.818,0,.162,.024,iv);for(let i=0;i<4;i++)flat(0,.331+i*.031,0,.261+i*.01,.009,iv);break;
case 'umbrella':R([0,.196,0],[0,.924,0],.024,dark);tube(g,[[0,.236,0],[0,.091,0],[-.091,.044,0],[-.156,.137,0]],.022,dark);mesh(g,new T.SphereGeometry(.431,20,8,0,tau,0,P/2),rd,0,.611,0).scale.y=.633;break;
case 'guitarbody':break;
case 'letter':{D(0,.309,0,.801,.517,.079,.021,iv);for(let sign of [-1,1]){R([sign*.392,.559,.051],[0,.279,.057],.009,0xb49669);R([sign*.392,.069,.05],[sign*.073,.326,.052],.008,0xb49669)}E(0,.284,.061,.077,.077,.016,rd);break}
// NEXT
 default:throw new Error('No artefact '+key)
 }}
const trio=d.args.items.map(([key,label,note],i)=>{
 const h=mark(group(set),label,note),model=group(h,0,.118,0);
 cylinder(h,0,.063,0,.502,.098,dark,.481);cylinder(h,0,.116,0,.486,.031,light);ring(h,0,.11,0,.486,.008,brass).rotation.x=P/2;
 artefact(model,key);
 return h
});
for(let i=0;i<3;i++){let x=(i-1)*1.131;cylinder(set,x,-.916,0,.485,.27,0x214849);cylinder(set,x,-.791,0,.488,.039,brass);cylinder(set,x,-.972,0,.501,.047,dark)}
return function(u){for(let i=0;i<3;i++){
 let a=ease(1-abs(3*u-(i+1))),o=trio[i];
 o.position.set((i-1)*1.131,-.778+.393*a,.037+.148*a);
 o.rotation.y=(1-i)*.17+.245*sin(P*u*2+i*.38)-.23*a;
 let rodX=set.children[3+i*3];rodX.scale.y=1+1.46*a;rodX.position.y=-.916+.196*a;
 }}
})()};