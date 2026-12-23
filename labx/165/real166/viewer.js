(()=>{
'use strict';
const base=new URL('.',document.currentScript.src).href;
const wild=new Set('tiger elephant zebra monkey peacock horse fox rabbit cat dog tiger-cub deer white-dove parrot'.split(' '));
const angles={elephant:-1.02,tiger:-1.06,horse:-1.23,zebra:-1.1,fox:-1.12,cat:-.48,dog:-.88,rabbit:-.66,peacock:.10,monkey:-.6,'tiger-cub':-.36,deer:-1.2,bike:-1.16,car:-.93,bus:-.96,train:-.95,van:-.96,tree:-.54,clock:.03,phone:-.18,shirt:-.11,shorts:-.12,boy:-.21,girl:-.21,man:-.22,woman:-.24,farmer:-.24,teacher:-.18,doctor:-.2,robot:-.18,shoe:-.95,paint:-.22};
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x)),cache=new Map(),wait=new Map();
window.real166=(key,obj)=>{cache.set(key,obj);if(cache.size>8)cache.delete(cache.keys().next().value);let cb=wait.get(key);if(cb)cb.resolve(obj);wait.delete(key)};
function source(key){
 if(cache.has(key))return Promise.resolve(cache.get(key));
 if(wait.has(key))return wait.get(key).promise;
 let r={},s=document.createElement('script');r.promise=new Promise((resolve,reject)=>{r.resolve=resolve;r.reject=reject});
 wait.set(key,r);s.src=base+'assets/'+key+'.js';s.onload=()=>s.remove();s.onerror=()=>{wait.delete(key);r.reject(new Error(key+' chưa tải được'));s.remove()};document.head.append(s);return r.promise
}
function unpack(x,C=Uint8Array){let t=atob(x),a=new Uint8Array(t.length);for(let i=0;i<t.length;i++)a[i]=t.charCodeAt(i);return new C(a.buffer)}
function arr([a,b,s]){return Float32Array.from(unpack(s,Uint16Array),x=>x*b+a)}
function mapTexture(url,col){
 return new Promise((resolve,reject)=>{new THREE.TextureLoader().load(url,t=>{t.flipY=false;if(col)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;resolve(t)},undefined,reject)})
}
const isMade=k=>/^(square|yogurt|jelly|pencil|n8|n11|n13|n15)$/.test(k);
function craft(k){
 const T=THREE,o=new T.Group(),pi=Math.PI;
 function make(g,c,extra={}){let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.52,...extra}));o.add(m);return m}
 function lathe(list,c,extra){return make(new T.LatheGeometry(list.map(([x,y])=>new T.Vector2(x,y)),96),c,extra)}
 if(k==='jelly'){
 let g=new T.LatheGeometry([[0,0],[.71,0],[.73,.03],[.72,.1],[.54,.68],[.52,.73],[.47,.76],[0,.76]].map(v=>new T.Vector2(...v)),160),a=g.attributes.position;
 for(let i=0;i<a.count;i++){let x=a.getX(i),z=a.getZ(i),f=1+.075*Math.cos(12*Math.atan2(z,x));a.setXYZ(i,x*f,a.getY(i),z*f)}g.computeVertexNormals();make(g,0xc01b30,{roughness:.15,emissive:0x440611,transparent:true,opacity:.92});lathe([[0,-.06],[.79,-.06],[.96,-.01],[.96,.015],[.87,.016],[.78,0],[0,0]],0xfaf6ed)
 }else if(k==='yogurt'){
 lathe([[0,0],[.535,0],[.57,.03],[.695,.94],[.74,.94],[.74,.99],[.68,.99],[.545,.048],[0,.05]],0xf8fbff);
 lathe([[.586,.148],[.677,.81],[.681,.84],[.585,.15]],0x2b8ca2);
 let g=new T.SphereGeometry(.664,80,30);g.scale(1,.10,1);let m=make(g,0xfff9e8,{roughness:.27});m.position.y=.936;
 let c=new T.CatmullRomCurve3(Array.from({length:105},(_,j)=>{let a=j*.18,r=.51*(1-j/110);return new T.Vector3(r*Math.sin(a),.98+j*.0008,r*Math.cos(a))}));make(new T.TubeGeometry(c,160,.035,12),0xfffaec);
 }else if(k==='pencil'){
 let shaft=make(new T.CylinderGeometry(.065,.065,1.62,6),0xf4b21f);let tip=make(new T.CylinderGeometry(.014,.066,.185,24),0xe9c89a);tip.position.y=.901;let lead=make(new T.ConeGeometry(.016,.065,24),0x232530);lead.position.y=1.023;
 let eraser=make(new T.CylinderGeometry(.063,.061,.096,32),0xdf8379);eraser.position.y=-.956;
 for(let j=0;j<9;j++){let ring=make(new T.CylinderGeometry(.068,.068,.012,32),j%3?0xb6bdc8:0x858d91,{metalness:.35});ring.position.y=-.81-.012*j}
 o.rotation.z=-1.27;
 }else if(k==='square'){let h=new T.Shape();h.moveTo(-1,-1);h.lineTo(1,-1);h.lineTo(1,1);h.lineTo(-1,1);h.closePath();make(new T.ExtrudeGeometry(h,{depth:.07,bevelThickness:.018,bevelSize:.018,bevelSegments:5}),0x147f88)
 }else{
 let c=document.createElement('canvas');c.width=768;c.height=768;let g=c.getContext('2d');g.fillStyle='#faf4dc';g.fillRect(0,0,768,768);g.strokeStyle='#c59645';g.lineWidth=16;g.strokeRect(24,24,720,720);g.fillStyle='#073c3c';g.font='bold 480px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(k.slice(1),384,410);
 let tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;let a=make(new T.BoxGeometry(1.45,1.45,.08),0xf0c78b);let side=new T.MeshStandardMaterial({map:tx});a.material=[a.material,a.material,a.material,a.material,side,side]
 }return o
}
function plumage(m){
 const T=THREE,group=new T.Group(),g=m.geometry,a=g.attributes.position,ix=g.index.array,ri=[];
 // Retain the body and train base. Replace the flat fan with individually curved upper tail coverts.
 for(let i=0;i<ix.length;i+=3){
  let f=0;for(let j=0;j<3;j++){
   let idx=ix[i+j],x=Math.abs(a.getX(idx)),y=a.getY(idx),z=a.getZ(idx);
   if(y>-.073||x>.154&&y>-.605||z<.136&&z>-.008&&y>-.57&&(x>.105||y>-.21))f++
  }if(f<2)ri.push(ix[i],ix[i+1],ix[i+2])
 }
 let body=new T.BufferGeometry();for(let key of ['position','normal','uv'])body.setAttribute(key,g.getAttribute(key));body.setIndex(ri);m.geometry=body;group.add(m);
 let s=654311;const rnd=()=>((s=(1664525*s+1013904223)>>>0)/4294967296);
 let can=document.createElement('canvas');can.width=196;can.height=1536;const c=can.getContext('2d');
 let col=['#476a35','#717539','#0e684a','#8b9543','#238067','#144d3b','#427c4c','#448056','#89662a','#ac9243'];
 for(let i=0;i<660;i++){
  let t=i/660,y=1516-t*1365,r=(.19+.78*Math.pow(t,.9))*(.63+rnd()*.4);
  for(let side of [-1,1]){const dx=side*93*r,dy=102+85*t+rnd()*35;
   c.strokeStyle=col[Math.floor(rnd()*col.length)];c.lineWidth=.6+rnd()*2.3;c.globalAlpha=.53+rnd()*.44;
   c.beginPath();c.moveTo(98,y);c.bezierCurveTo(98+dx*.4,y-dy*.27,98+dx*1.39,y-dy*.72,98+dx*.84,y-dy);c.stroke()
  }
 }
 c.globalAlpha=1;let l=c.createLinearGradient(93,0,103,0);l.addColorStop(0,'#3c5b32');l.addColorStop(.55,'#e5ca70');l.addColorStop(1,'#867841');c.fillStyle=l;c.beginPath();c.moveTo(92,1536);c.lineTo(98,97);c.lineTo(104,1536);c.fill();
 for(let [x,y,rx,ry,color] of [[98,93,62,85,'#2f6949'],[98,93,57,81,'#359471'],[98,96,52,72,'#998132'],[98,98,49,67,'#bd9243'],[98,97,41,55,'#6a6b2a'],[98,103,38,49,'#277b67'],[98,103,33,40,'#1d9b98'],[98,105,26,30,'#0c4b89'],[98,108,21,24,'#081741']]){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()
 }
 const tx=new T.CanvasTexture(can);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
 const pos=[],uv=[],ix2=[],color=[];
 for(let layer=0;layer<6;layer++){
  let n=[36,32,27,22,16,11][layer];
  for(let j=0;j<n;j++){
   let ang=((j+.5+(layer%2?.19:0))/n-.5)*3.03+(rnd()-.5)*.029,cs=Math.cos(ang),sn=Math.sin(ang),r=1.39-layer*.174+(rnd()-.5)*.089;
   const offset=pos.length/3,tint=new T.Color().setRGB(.84+rnd()*.22,.84+rnd()*.28,.82+rnd()*.22),len=(r+.025)*(1-.315*sn*sn);
   for(let b=0;b<=14;b++){
    let q=b/14;
    for(let side of [-1,1]){
     const rr=q*len,wid=side*(.086-.006*layer)*(.83+q*.17);
     pos.push(sn*rr+wid*cs,-.51+cs*rr-wid*sn,.022+layer*.031-.038*q*q+.017*Math.sin(q*Math.PI)+.027*sn*sn);
     uv.push((side+1)/2,q);color.push(tint.r,tint.g,tint.b)
    }
    if(b){let v=offset+b*2;ix2.push(v-2,v-1,v,v-1,v+1,v)}
   }
  }
 }
 let h=new T.BufferGeometry();for(let [nn,value,n]of [['position',pos,3],['uv',uv,2],['color',color,3]])h.setAttribute(nn,new T.Float32BufferAttribute(value,n));h.setIndex(ix2);h.computeVertexNormals();
 const train=new T.Mesh(h,new T.MeshStandardMaterial({map:tx,side:T.DoubleSide,alphaTest:.22,roughness:.58,vertexColors:true,alphaToCoverage:true}));group.add(train);return group
}
async function model(k){
 if(isMade(k))return craft(k);
 const T=THREE,raw=await source(k),a=new T.BufferGeometry();
 a.setAttribute('position',new T.BufferAttribute(arr(raw.pt),3));a.setAttribute('normal',new T.BufferAttribute(unpack(raw.n,Int8Array),3,true));a.setAttribute('uv',new T.BufferAttribute(arr(raw.uv),2));a.setIndex(new T.BufferAttribute(unpack(raw.ix,Uint16Array),1));
 let [map,norm,mr]=await Promise.all([mapTexture(raw.c,true),raw.normal?mapTexture(raw.normal):null,raw.mr?mapTexture(raw.mr):null]);
 let mat=new T.MeshStandardMaterial({map,normalMap:norm,roughnessMap:mr,roughness:.95,metalness:0,side:T.DoubleSide,normalScale:new T.Vector2(.65,.65)});
 let m=new T.Mesh(a,mat);
 if(k==='peacock')return plumage(m);
 if(k==='shoe'){let dupe=m.clone();m.position.x=-.42;dupe.position.x=.42;dupe.rotation.y=.19;let grp=new T.Group();grp.add(m,dupe);return grp}
 return m
}
function release(object){if(!object)return;object.traverse(n=>{n.geometry?.dispose();for(const mat of [].concat(n.material||[])){for(const t of ['map','normalMap','roughnessMap'])mat[t]?.dispose();mat.dispose()}})}
window.View166=(el,when)=>{
 const T=THREE,gl=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'}),canvas=gl.domElement;
 el.append(canvas);canvas.tabIndex=0;canvas.setAttribute('aria-label','Mô hình 3D. Dùng các phím mũi tên để xoay, phím cộng và trừ để thu phóng.');gl.outputColorSpace=T.SRGBColorSpace;gl.setPixelRatio(Math.min(devicePixelRatio||1,1.65));gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.setClearColor(0,0);
 const S=new T.Scene(),C=new T.PerspectiveCamera(29,1,.05,110);let light=new T.HemisphereLight(0xfffcf3,0xddd4ca,1.73),sun=new T.DirectionalLight(0xfff3dd,2.02),rim=new T.DirectionalLight(0xe9f6ff,1.15);
 sun.position.set(-3.4,6,4.2);rim.position.set(5,3.5,-4);S.add(light,sun,rim);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-2.95,right:2.95,top:3.25,bottom:-2.6,near:.5,far:18});sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.006;sun.shadow.bias=-.00024;sun.shadow.radius=2;
 const group=new T.Group();S.add(group);
 let mat=new T.MeshStandardMaterial({color:0xf1ead8,roughness:1}),floor=new T.Mesh(new T.PlaneGeometry(46,46),mat);floor.rotation.x=-Math.PI/2;floor.position.y=-.006;floor.receiveShadow=true;S.add(floor);
 const shadow=new T.Mesh(new T.PlaneGeometry(46,46),new T.ShadowMaterial({opacity:.24}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-.005;shadow.receiveShadow=true;S.add(shadow);
 const pad=document.createElement('canvas');pad.width=pad.height=256;let gg=pad.getContext('2d'),rad=gg.createRadialGradient(128,128,0,128,128,128);rad.addColorStop(0,'rgba(30,21,7,.36)');rad.addColorStop(.5,'rgba(30,21,7,.2)');rad.addColorStop(1,'rgba(30,21,7,0)');gg.fillStyle=rad;gg.fillRect(0,0,256,256);
 const ao=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(pad),transparent:true,depthWrite:false}));ao.rotation.x=-Math.PI/2;ao.position.y=-.001;group.add(ao);
 let tex=null;
 const grass=new T.TextureLoader().load(window.GRASS166||base+'assets/grass_path_2.webp',()=>draw());grass.colorSpace=T.SRGBColorSpace;grass.wrapS=grass.wrapT=T.RepeatWrapping;grass.repeat.set(12,12);grass.anisotropy=6;
 mat.transparent=true;
 mat.onBeforeCompile=sh=>{sh.vertexShader='varying vec3 stagePos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstagePos = (modelMatrix*vec4(position,1.0)).xyz;');sh.fragmentShader='varying vec3 stagePos;\n'+sh.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a*=1.0-smoothstep(1.34,3.2,length(stagePos.xz));\n#include <opaque_fragment>').replace('#include <output_fragment>','diffuseColor.a*=1.0-smoothstep(1.34,3.2,length(stagePos.xz));\n#include <output_fragment>')};
 let key='',gen=0,obj=null,Y=.12,X=0,zoom=1,H=1,L=2,W=1,mid=0,auto=false,raf=0,angle=0,env='',pa=0,drawn=false,pan=0;
 function draw(){
  if(!obj)return;
  let width=Math.max(2,el.clientWidth),height=Math.max(2,el.clientHeight);if(canvas.clientWidth!==width||canvas.clientHeight!==height||!drawn){gl.setSize(width,height,false);drawn=true}
  C.aspect=width/height;C.updateProjectionMatrix();group.rotation.y=X;
  let air=wild.has(key),rad=Math.max(Math.hypot(W,L)/Math.max(.72,C.aspect),H);
  let span=Math.max(H*1.17+.10,Math.hypot(W,L)*1.08/C.aspect,(H*.48+Math.hypot(W,L)*.52)*1.09),r=(span/2/Math.tan(C.fov*Math.PI/360)+.37)/zoom;
  let goal=mid+pan;C.position.set(0,goal+Math.sin(Y)*r,Math.cos(Y)*r);C.lookAt(0,goal,0);
  floor.visible=air&&Y>-.01;shadow.visible=!air&&Y>-.01;
  ao.visible=Y>-.01&&!['sun','moon','cloud','planet','rainbow','kite'].includes(key);
  el.style.setProperty('--tilt',Math.round(52+Y*45)+'%');gl.render(S,C);
 }
 function resize(){drawn=false;draw()}
 const observer=new ResizeObserver(resize);observer.observe(el);
 function setView(v){
  if(v==='reset'){Y=wild.has(key)?.105:.19;X=angles[key]??-.46;zoom=1;pan=0}
  if(v==='front'){X=0;Y=.062;zoom=1;pan=0}
  if(v==='side'){X=-Math.PI/2;Y=.075;zoom=1;pan=0}
  if(v==='top'){Y=1.39;zoom=.86;pan=0}
  if(v==='plus'||v==='minus')zoom=clamp(zoom*(v==='plus'?1.19:1/1.19),.65,3.75);
  if(v==='head'){zoom=1.5;pan=H*.14}
  draw()
 }
 function spin(v){auto=v;cancelAnimationFrame(raf);if(v){let was=performance.now();function tick(t){X+=Math.min(70,t-was)*.00038;was=t;draw();if(auto)raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick)}}
 async function show(k){
  let stamp=++gen;spin(false);if(key===k&&obj){canvas.style.opacity='1';setView('reset');return}
  canvas.style.opacity='0';let next=await model(k);if(stamp!==gen){release(next);return}
  if(obj){group.remove(obj);release(obj)}obj=new T.Group();obj.add(next);key=k;
  next.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true}});
  let box=new T.Box3().setFromObject(next),size=box.getSize(new T.Vector3()),ctr=box.getCenter(new T.Vector3()),sc=2/Math.max(size.x,size.y,size.z);
  obj.scale.setScalar(sc);next.position.sub(new T.Vector3(ctr.x,box.min.y,ctr.z));group.add(obj);W=size.x*sc;H=size.y*sc;L=size.z*sc;mid=H*.50;
  ao.scale.set(Math.max(.33,W*1.54),Math.max(.33,L*1.34),1);
  mat.map=grass;mat.color.set(0xdcd7aa);mat.needsUpdate=true;
  const nat=wild.has(k),pet=['dog','cat','rabbit','horse'].includes(k);env=nat?(pet?'meadow_2':['zebra','elephant','deer'].includes(k)?'mpumalanga_veld':'nature_reserve_forest'):'';
  el.dataset.env=env;el.style.setProperty('--habitat',env?'url("'+base+'assets/'+env+'.webp")':'none');
  el.dataset.key=k;canvas.style.opacity='1';setView('reset');when?.(k)
 }
 let points=new Map(),pinch=null;function pos(e){return{x:e.clientX,y:e.clientY}}
 function gap(){let [a,b]=points.values();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):null}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,pos(e));pinch=gap();spin(false);el.dispatchEvent(new Event('halt'))};
 canvas.onpointermove=e=>{let old=points.get(e.pointerId);if(!old)return;points.set(e.pointerId,pos(e));if(points.size>1){let v=gap();if(pinch&&v)zoom=clamp(zoom*v/pinch,.65,3.75);pinch=v}
 else if(e.shiftKey){pan=clamp(pan+(e.clientY-old.y)*.004,-H*.45,H*.45)}
 else{X+=(e.clientX-old.x)*.009;Y=clamp(Y+(e.clientY-old.y)*.006,-.48,1.43)}draw()};
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{points.delete(e.pointerId);pinch=gap()};
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.00135),.65,3.75);draw()},{passive:false});
 canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(e.key))return;e.preventDefault();if(e.key.startsWith('Arrow')){X+=e.key==='ArrowLeft'?-.18:e.key==='ArrowRight'?.18:0;Y=clamp(Y+(e.key==='ArrowUp'?.1:e.key==='ArrowDown'?-.1:0),-.48,1.43);draw()}else setView(e.key==='Home'?'reset':e.key==='-'?'minus':'plus')};
 return {show,view:setView,spin,stop:()=>{++gen;spin(false)},resize,info:()=>({key,zoom,yaw:X,pitch:Y,triangles:gl.info.render.triangles,auto}),snapshot(){let c=document.createElement('canvas');c.width=700;c.height=520;let ctx=c.getContext('2d');ctx.drawImage(canvas,0,0,700,520);return c.toDataURL('image/webp',.87)}}
}
})();