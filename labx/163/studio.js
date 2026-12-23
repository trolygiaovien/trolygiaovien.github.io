(()=>{
'use strict';
window.Table163=(host,notify)=>{
 const T=THREE,R=new T.WebGLRenderer({antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true}),cv=R.domElement,S=new T.Scene(),C=new T.OrthographicCamera(-2,2,1.3,-1.3,.1,70);
 R.outputColorSpace=T.SRGBColorSpace;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 cv.setAttribute('aria-label','Mô hình ba chiều, dùng phím mũi tên để xoay và phím cộng, trừ để thu phóng');cv.tabIndex=0;host.append(cv);
 const v=(...a)=>new T.Vector3(...a),p=Math.PI,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 let root,fn,rec,focus=null,zoom=1,yaw=0,pitch=.3,center=v(),width=4,H=2.5,poses=[],orient=0,marks=[],sel=null,current=0;
 S.background=new T.Color(0xe1e2d4);
 const amb=new T.HemisphereLight(0xfffcf1,0xdac6b6,1.48),key=new T.DirectionalLight(0xffefd7,2.08),rim=new T.DirectionalLight(0xe0efff,1.06);
 key.position.set(-3.3,6.2,4.8);rim.position.set(2.8,3.3,-3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
 Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.25,far:19});key.shadow.bias=-.00028;key.shadow.normalBias=.012;key.shadow.radius=3;S.add(amb,key,rim);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024;const g=canvas.getContext('2d');let rng=412,rand=()=>((rng=(Math.imul(1664525,rng)+1013904223)>>>0)/4294967296);
 for(let j=0;j<5;j++){
  let y=j*205,c=g.createLinearGradient(0,y,0,y+205);c.addColorStop(0,'#ccaf88');c.addColorStop(.03,['#e5ccaa','#e3c7a1','#eed4af','#e4cca9','#ebcda5'][j]);c.addColorStop(.84,['#e4c99e','#ebd2ac','#e7cfac','#efd6b4','#e7cfa7'][j]);c.addColorStop(.996,'#dfc49f');c.addColorStop(1,'#b09068');g.fillStyle=c;g.fillRect(0,y,1024,205);
  for(let k=0;k<275;k++){let yy=y+205*rand(),x=-120+rand()*1024;g.beginPath();g.moveTo(x,yy);g.bezierCurveTo(x+84,yy+2.1,x+210,yy-1.9,x+350*rand(),yy+.8);g.strokeStyle=k%2?'#70481d18':'#fff9ec2c';g.lineWidth=.3+rand();g.stroke()}
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.wrapT=map.wrapS=T.RepeatWrapping;map.repeat.set(6,6);map.anisotropy=8;
 const floor=new T.Mesh(new T.PlaneGeometry(38,38),new T.MeshStandardMaterial({map,color:0xfff8ec,roughness:.9}));floor.rotation.x=-p/2;floor.position.y=-1.081;floor.receiveShadow=true;S.add(floor);
 S.fog=new T.Fog(0xe7e6d9,10,18);
 function drop(){
  if(!root)return;S.remove(root);let gc=new Set();
  root.traverse(a=>{if(!a.isMesh&&!a.isLine&&!a.isPoints)return;gc.add(a.geometry);for(let m of [a.material].flat()){if(!m)continue;gc.add(m);for(let u of Object.values(m))if(u?.isTexture)gc.add(u)}if(a.isInstancedMesh)a.dispose?.()});
  gc.forEach(a=>a.dispose?.());R.renderLists.dispose()
 }
 function dimensions(){
  let aspect=host.clientWidth/Math.max(1,host.clientHeight);if(!aspect)return;
  let h=Math.max(H,width/aspect)/zoom;
  C.top=h/2;C.bottom=-C.top;C.right=h*aspect/2;C.left=-C.right;C.updateProjectionMatrix();
  C.position.copy(center).add(v(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(8));C.lookAt(center);C.updateMatrixWorld()
 }
 const pin=document.createElement('span');pin.className='pointer163';pin.hidden=true;pin.setAttribute('aria-hidden','true');host.style.position='relative';host.append(pin);
 function point(){
  pin.hidden=true;if(!sel)return;let visible=true;for(let x=sel;x;x=x.parent)if(!x.visible)visible=false;
  if(!visible)return;
  const box=new T.Box3().setFromObject(sel);if(box.isEmpty())return;const pos=box.getCenter(v()).project(C);
  if(![pos.x,pos.y].every(a=>Number.isFinite(a)&&Math.abs(a)<.971))return;
  pin.style.left=(50*(1+pos.x))+'%';pin.style.top=(50*(1-pos.y))+'%';pin.hidden=false;
 }
 function draw(){if(!root||!cv.clientWidth)return;dimensions();R.render(S,C);point()}
 function resize(){if(!host.clientWidth||!host.clientHeight)return;R.setSize(host.clientWidth,host.clientHeight,false);draw()}
 new ResizeObserver(resize).observe(host);
 function reset(){zoom=1;yaw=rec.yaw??0;pitch=rec.pitch??.25;if(rec._center)center.copy(rec._center);focus=null}
 function inspectBox(){
  const inv=new T.Matrix4(),mat=new T.Matrix4(),ib=new T.Matrix4(),all=new T.Box3(),b=new T.Box3();
  center.set(0,0,0);yaw=rec.yaw??0;pitch=rec.pitch??.25;dimensions();inv.copy(C.matrixWorldInverse);
  for(let u of [0,1/3,2/3,1]){
   fn(u);root.updateMatrixWorld(true);
   root.traverseVisible(a=>{
    if(!a.geometry||!a.geometry.attributes.position)return;
    const geo=a.geometry;geo.computeBoundingBox();const bb=geo.boundingBox;
    mat.multiplyMatrices(inv,a.matrixWorld);
    if(a.isInstancedMesh){let ix=new T.Matrix4();for(let i=0;i<a.count;i++){a.getMatrixAt(i,ib);ix.multiplyMatrices(mat,ib);all.union(b.copy(bb).applyMatrix4(ix))}}
    else all.union(b.copy(bb).applyMatrix4(mat))
   })
  }
  const size=all.getSize(v());if(!Number.isFinite(size.x)||size.x<.1)throw Error('Kích thước cảnh không hợp lệ '+rec.ma);
  let c=all.getCenter(v());c.z=-8;rec._center=c.applyMatrix4(C.matrixWorld);
  H=Math.max(1.57,size.y*1.09);width=Math.max(size.x*1.1,(rec.view||4)*.81);reset()
 }
 function pick(obj){
  if(!obj)return;sel=obj;point();notify(obj.userData.topic+' · '+obj.userData.note,obj.userData.topic);if(obj.userData.face){let a=obj.userData.face();yaw=a.yaw;pitch=clamp(a.pitch,-1.52,1.52);draw()}
  for(let b of document.querySelectorAll('#marks button'))b.setAttribute('aria-pressed',String(b.textContent===obj.userData.topic))
 }
 const woodBg=S.background,woodFog=S.fog;
 const space=document.createElement('canvas');space.width=1536;space.height=1024;const sky=space.getContext('2d'),shade=sky.createRadialGradient(850,420,0,850,420,1040);shade.addColorStop(0,'#122440');shade.addColorStop(.69,'#050c1d');shade.addColorStop(1,'#030610');sky.fillStyle=shade;sky.fillRect(0,0,1536,1024);
 for(let i=0;i<1760;i++){let a=rand(),x=rand()*1536,y=rand()*1024;sky.fillStyle=i%5?'#c6d7ff':'#ffe7bf';sky.globalAlpha=.21+rand()*.75;sky.beginPath();sky.arc(x,y,.28+a*a*1.06,0,6.29);sky.fill()}
 const skyMap=new T.CanvasTexture(space);skyMap.colorSpace=T.SRGBColorSpace;
 function setup(data){
  if(rec===data)return;
  sel=null;pin.hidden=true;drop();rec=data;floor.visible=!data.space;S.background=data.space?skyMap:woodBg;S.fog=data.space?null:woodFog;
 root=new T.Group();S.add(root);fn=window.build163(T,root,data.n);
  marks=[];let names=new Set();
  root.traverse(a=>{if(a.isMesh){a.castShadow=!a.material?.transparent;a.receiveShadow=!a.material?.transparent}
   if(a.userData.topic&&!names.has(a.userData.topic)){names.add(a.userData.topic);marks.push(a)}
  });
  const nav=document.getElementById('marks');nav.replaceChildren();for(let a of marks){let b=document.createElement('button');b.type='button';b.textContent=a.userData.topic;b.onclick=()=>pick(a);nav.append(b)}
  inspectBox();fn(0);resize()
 }
 function display(data,t){if(sel&&!document.querySelector('#tip')?.textContent){sel=null;for(let b of document.querySelectorAll('#marks button'))b.setAttribute('aria-pressed','false')}setup(data);current=clamp(t,0,1);fn(current);draw()}
 function view(a){if(!rec)return;if(a==='reset')reset();if(a==='angle'){reset();yaw+=.71;pitch=.42}if(a==='top'){reset();pitch=1.48;yaw=0}if(a==='plus'||a==='minus')zoom=clamp(zoom*(a==='plus'?1.19:1/1.19),.7,3.4);draw()}
 const touches=new Map(),ray=new T.Raycaster();let moved=false,distance=0,drag=0;
 const gap=()=>{let [a,b]=[...touches.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);touches.set(e.pointerId,{x:e.clientX,y:e.clientY});drag=0;moved=touches.size>1;if(touches.size===2)distance=gap()};
 cv.onpointermove=e=>{let a=touches.get(e.pointerId);if(!a)return;let dx=e.clientX-a.x,dy=e.clientY-a.y;a.x=e.clientX;a.y=e.clientY;drag+=Math.abs(dx)+Math.abs(dy);
  if(touches.size>=2){const g=gap();zoom=clamp(zoom*g/Math.max(1,distance),.7,3.4);distance=g;moved=true}
  else if(drag>4){yaw-=dx*.009;pitch=clamp(pitch+dy*.008,rec?.space?-1.54:.025,1.54);moved=true}draw()};
 cv.onpointercancel=e=>touches.delete(e.pointerId);
 cv.onpointerup=e=>{touches.delete(e.pointerId);if(moved||drag>4)return;const b=cv.getBoundingClientRect();
  ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},C);
  for(let hit of ray.intersectObject(root,true)){let a=hit.object,tag=null,visible=true;while(a){if(!a.visible)visible=false;if(a.userData.topic&&!tag)tag=a;a=a.parent}if(visible&&tag){pick(tag);return}}};
 cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&document.activeElement!==cv)return;e.preventDefault();view(e.deltaY<0?'plus':'minus')},{passive:false});
 cv.onkeydown=e=>{if(e.key==='+'||e.key==='=')view('plus');else if(e.key==='-')view('minus');else if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=e.key==='ArrowLeft'?.2:e.key==='ArrowRight'?-.2:0;pitch=clamp(pitch+(e.key==='ArrowDown'?.16:e.key==='ArrowUp'?-.16:0),rec?.space?-1.54:.025,1.55);draw()}};
 return {display,view,redraw:draw,diagnose:()=>{let b=0,tri=0,issue=false;root.traverseVisible(o=>{if(o.geometry){b++;tri+=o.geometry.index?.count||o.geometry.attributes.position?.count||0;if(o.matrixWorld.elements.some(x=>!Number.isFinite(x))||o.geometry.attributes.position.array.some(x=>!Number.isFinite(x)))issue=true}});return {marks:marks.length,calls:R.info.render.calls,meshes:b,tri:Math.round(tri/3),issue}}}
}
})();
