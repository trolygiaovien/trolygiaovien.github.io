window.build163=function(T,root,num){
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