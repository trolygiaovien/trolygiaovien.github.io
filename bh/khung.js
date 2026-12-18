/* v15.9.266 – KHUNG "BÀI HỌC 3D NHIỀU BƯỚC" (Trợ lý Giáo viên).
   Mỗi bài: cảnh 3D xoay/thu phóng được + nhãn chỉ bộ phận + bật/tắt lớp + nhiệm vụ theo từng bước + thanh bước.
   Dữ liệu bài (bh/<mã>.js) tải qua máy chủ kho (labnap) – chỉ xem trong ứng dụng. */
(function(){
'use strict';
const T=window.THREE;
const $=s=>document.querySelector(s),E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=`
:root{--n:#1d5556;--n2:#174546;--v:#d9f26b;--v2:#b9dd3c;--c:#fff;--m:#0f2f30;--x:#3d8b4f}
*{box-sizing:border-box}html,body{margin:0;height:100%;background:var(--n);font:15px/1.45 "Segoe UI",Roboto,Arial,sans-serif;color:var(--m);overflow:hidden;-webkit-user-select:none;user-select:none}
#bh{position:fixed;inset:0;display:grid;grid-template-columns:1fr minmax(300px,34%);grid-template-rows:1fr auto;gap:10px;padding:10px}
#bh-3d{position:relative;border-radius:18px;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#2b6b6c,#174546 75%);min-height:0}
#bh-3d canvas{display:block;width:100%;height:100%;touch-action:none;outline:none}
#bh-cu{position:absolute;left:12px;top:12px;display:flex;gap:6px;flex-wrap:wrap;z-index:5}
.bh-nut{border:0;border-radius:10px;padding:7px 11px;background:rgba(255,255,255,.88);color:var(--m);font:600 13px inherit;font-family:inherit;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.18)}
.bh-nut:hover{background:#fff}.bh-nut.on{background:var(--v);}
.bh-nut.tr{background:transparent;color:#fff;box-shadow:none}
#bh-lop{position:absolute;left:12px;bottom:12px;display:flex;gap:6px;flex-wrap:wrap;z-index:5}
.bh-lop{border:1.5px solid rgba(255,255,255,.75);border-radius:999px;padding:5px 12px;background:rgba(15,47,48,.55);color:#fff;font:700 13px inherit;font-family:inherit;cursor:pointer;display:flex;align-items:center;gap:6px}
.bh-lop i{width:10px;height:10px;border-radius:50%;display:inline-block}
.bh-lop.tat{opacity:.55;text-decoration:line-through;background:rgba(255,255,255,.25)}
#bh-nhan{position:absolute;inset:0;pointer-events:none;z-index:4}
#bh-nhan svg{position:absolute;inset:0;width:100%;height:100%}
.bh-n{position:absolute;pointer-events:auto;transform:translate(-50%,-50%);background:#fff3df;border:1.5px solid #f2c98e;color:#5a3412;border-radius:10px;padding:5px 11px;font-weight:700;font-size:14px;cursor:pointer;white-space:nowrap;box-shadow:0 3px 8px rgba(0,0,0,.25);display:flex;align-items:center;gap:6px;transition:background .2s}
.bh-n b{background:var(--v);color:var(--m);border-radius:50%;width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;font-size:12px}
.bh-n.dark{background:#16393a;border-color:#3e7a7a;color:#fff}
.bh-n.xong{background:#e5f6d5;border-color:#7cc263;color:#24521a}
.bh-n.nhay{animation:nhay 1.4s infinite}
@keyframes nhay{0%,100%{box-shadow:0 0 0 0 rgba(217,242,107,.9)}50%{box-shadow:0 0 0 8px rgba(217,242,107,0)}}
.bh-d{position:absolute;width:12px;height:12px;border-radius:50%;background:#fff;border:3px solid #16393a;transform:translate(-50%,-50%);pointer-events:none}
#bh-p{background:#f2f5f4;border-radius:18px;display:flex;flex-direction:column;min-height:0;overflow:hidden}
#bh-ph{padding:10px 16px;border-bottom:1px solid #dfe6e4;font:800 12px inherit;font-family:inherit;letter-spacing:.06em;color:#1d5556;text-transform:uppercase;display:flex;justify-content:space-between;align-items:center}
#bh-pb{padding:14px 16px 18px;overflow:auto;flex:1}
#bh-pb h2{margin:0 0 8px;font-size:21px;line-height:1.25;color:#123f40}
#bh-pb p{margin:0 0 10px}
.bh-hop{background:#fff;border:1px solid #dfe6e4;border-radius:14px;padding:12px;margin:12px 0}
.bh-tag{display:inline-block;background:#e3efed;color:#1d5556;font-weight:800;font-size:12px;border-radius:999px;padding:3px 10px;margin-bottom:8px}
.bh-nv{display:flex;align-items:center;gap:10px;border:1.5px dashed #e6c98f;background:#fffaf0;border-radius:12px;padding:9px 12px;margin:7px 0;font-weight:600;cursor:default}
.bh-nv .o{width:22px;height:22px;border-radius:50%;border:2px solid #b89a63;flex:none;display:flex;align-items:center;justify-content:center;color:#fff;font-size:14px}
.bh-nv.ok{border:1.5px solid #8fcf74;background:#eaf7df;color:#2f6a1f}.bh-nv.ok .o{background:#5aa83f;border-color:#5aa83f}
.bh-tb{background:#e9f1ef;border-radius:12px;padding:10px 12px;margin-top:10px}
.bh-tb.ok{background:#e5f6d5}.bh-tb.sai{background:#fdeaea}
.bh-ch{display:block;width:100%;text-align:left;border:1.5px solid #cfdcd9;background:#fff;border-radius:11px;padding:9px 12px;margin:6px 0;font:600 15px inherit;font-family:inherit;cursor:pointer;color:var(--m)}
.bh-ch:hover{border-color:#1d5556}.bh-ch.dung{border-color:#5aa83f;background:#eaf7df}.bh-ch.sai{border-color:#e07a7a;background:#fdeaea}
.bh-ch:disabled{cursor:default}
.bh-chip{display:inline-block;border:1.5px solid #cfdcd9;background:#fff;border-radius:999px;padding:6px 12px;margin:4px;font:600 14px inherit;font-family:inherit;cursor:pointer;color:var(--m)}
.bh-chip.chon{border-color:#1d5556;background:#d9f26b}.bh-chip.ok{border-color:#5aa83f;background:#eaf7df}.bh-chip.sai{animation:lac .35s}
@keyframes lac{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.bh-o{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.bh-o>div{border:2px dashed #9fbfba;border-radius:12px;min-height:84px;padding:6px;background:#fff;cursor:pointer}
.bh-o>div h4{margin:0 0 4px;font-size:13px;color:#1d5556;text-align:center}
table.bh-bang{width:100%;border-collapse:collapse;font-size:14px;background:#fff;border-radius:10px;overflow:hidden}
.bh-bang th,.bh-bang td{border:1px solid #dfe6e4;padding:5px 7px;text-align:left}.bh-bang th{background:#e3efed}
#bh-b{grid-column:1/3;display:flex;gap:6px;overflow-x:auto;padding:6px;background:#fff;border-radius:14px;scrollbar-width:thin}
.bh-s{flex:none;border:1.5px solid #dfe6e4;background:#fff;border-radius:999px;padding:6px 12px 6px 6px;font:600 13px inherit;font-family:inherit;cursor:pointer;display:flex;align-items:center;gap:7px;color:var(--m)}
.bh-s i{font-style:normal;width:22px;height:22px;border-radius:50%;background:#e3efed;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800}
.bh-s.on{background:#1d5556;color:#fff;border-color:#1d5556}.bh-s.on i{background:#3d7d7e;color:#fff}
.bh-s.xong i{background:#5aa83f;color:#fff}
.bh-mt{position:absolute;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.9);font-size:15px;cursor:pointer;z-index:6;box-shadow:0 2px 6px rgba(0,0,0,.25)}
#bh-tr{left:10px}#bh-sa{right:10px}
#bh-ok{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:var(--v);color:var(--m);font-weight:800;padding:8px 16px;border-radius:999px;z-index:7;box-shadow:0 4px 12px rgba(0,0,0,.25);opacity:0;transition:opacity .3s;pointer-events:none;max-width:80%;text-align:center}
#bh-ok.hien{opacity:1}
.bh-sec{font-size:12px;color:#4d6766;margin-top:6px}

#bh-gn{position:absolute;right:56px;top:56px;display:flex;flex-direction:column;gap:5px;z-index:5}
#bh-gn button{border:1px solid rgba(255,255,255,.25);border-radius:9px;background:rgba(10,35,45,.66);color:#fff;font:600 11.5px inherit;font-family:inherit;padding:6px 7px;cursor:pointer;min-width:44px}
#bh-gn button:hover{background:#2a8a80}
#bh-pd2{position:absolute;left:4%;right:4%;bottom:54px;z-index:6;background:rgba(5,24,36,.86);color:#fff;border-radius:10px;padding:8px 14px;text-align:center;font:600 15px/1.45 inherit;font-family:inherit;pointer-events:none}
#bh-pd2:empty{display:none}
#bh-3d.anNhan #bh-nhan{display:none}
#bh-phieu{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:50;display:flex;align-items:center;justify-content:center;padding:14px}
#bh-phieu>div{background:#fff;border-radius:16px;max-width:560px;width:100%;max-height:88vh;overflow:auto;padding:16px;color:#163b3c}
#bh-phieu textarea{width:100%;box-sizing:border-box;min-height:110px;border:1px solid #c9dcd8;border-radius:10px;padding:9px;font:inherit}
#bh-phieu .ghi{font-size:13px;color:#3d5a59;background:#f1f7f6;border-radius:10px;padding:8px;margin:8px 0;white-space:pre-wrap}
.bh-tl{display:flex;align-items:center;gap:8px;margin-top:6px}.bh-tl input{flex:1;accent-color:#1d7f74}
@media (max-width:760px){#bh-gn{top:auto;bottom:50px;right:8px;flex-direction:row;flex-wrap:wrap;justify-content:flex-end;max-width:70%}#bh-gn button{font-size:10.5px;padding:4px 6px;min-width:0}#bh-pd2{font-size:13px;bottom:48px}}
@media (max-width:760px){
 #bh{grid-template-columns:1fr;grid-template-rows:minmax(280px,56vh) 1fr auto;padding:6px;gap:6px;overflow:auto}
 #bh-b{grid-column:1}
 #bh-pb h2{font-size:18px}
 .bh-n{font-size:12px;padding:4px 8px}.bh-lop{font-size:12px;padding:4px 9px}.bh-nut{font-size:12px;padding:6px 9px}
}`;
function giaoDien(){
 const st=E('style',null,css);document.head.appendChild(st);
 const g=E('div');g.id='bh';g.innerHTML=`<div id="bh-3d"><div id="bh-cu"><button class="bh-nut" id="bh-lai" title="Làm lại bước này">↺ Làm lại</button><button class="bh-nut" id="bh-tc" title="Đưa góc nhìn về ban đầu">⤢ Toàn cảnh</button><button class="bh-nut" id="bh-xoay">↻ Tự xoay</button><button class="bh-nut" id="bh-tg">▶ Tự giảng</button><button class="bh-nut tr" id="bh-tm">🔈 Thuyết minh</button></div>
 <div id="bh-gn"><button data-g="cheo" title="Nhìn chéo">Chéo</button><button data-g="truoc" title="Nhìn từ phía trước">Trước</button><button data-g="ben" title="Nhìn từ bên cạnh">Bên</button><button data-g="sau" title="Nhìn từ phía sau">Sau</button><button data-g="tren" title="Nhìn từ trên xuống">Trên</button><button data-g="gan" title="Phóng to">＋</button><button data-g="xa" title="Thu nhỏ">−</button><button data-g="nhan" title="Ẩn/hiện nhãn">🏷</button><button data-g="phieu" title="Phiếu quan sát">📝</button><button data-g="full" title="Toàn màn hình">⛶</button></div><div id="bh-pd2"></div>
 <div id="bh-nhan"><svg></svg></div><div id="bh-lop"></div><button class="bh-mt" id="bh-tr" aria-label="Bước trước">◀</button><button class="bh-mt" id="bh-sa" aria-label="Bước sau">▶</button><div id="bh-ok"></div></div>
 <div id="bh-p"><div id="bh-ph"><span id="bh-pt"></span><span id="bh-pd"></span></div><div id="bh-pb"></div></div><div id="bh-b"></div>`;
 document.body.appendChild(g);
}
/* ---------- điều khiển xoay / thu phóng (chuột + cảm ứng) ---------- */
function DieuKhien(cam,dom,ve){
 const o={tg:new T.Vector3(),r:5,th:0,ph:1.1,min:.4,max:30,tu:false,_d:null,dang:false,cbChuot:null};
 const ap=()=>{o.ph=Math.max(.08,Math.min(Math.PI-.08,o.ph));o.r=Math.max(o.min,Math.min(o.max,o.r));
  cam.position.set(o.tg.x+o.r*Math.sin(o.ph)*Math.sin(o.th),o.tg.y+o.r*Math.cos(o.ph),o.tg.z+o.r*Math.sin(o.ph)*Math.cos(o.th));cam.lookAt(o.tg);ve()};
 o.ap=ap;
 o.dat=(p,t,tuc)=>{const P=new T.Vector3(...p),G=new T.Vector3(...t);const d=P.clone().sub(G),r=d.length(),ph=Math.acos(d.y/r),th=Math.atan2(d.x,d.z);
  if(tuc){o.tg.copy(G);o.r=r;o.ph=ph;o.th=th;o._d=null;ap();return}
  let dth=th-o.th;while(dth>Math.PI)dth-=2*Math.PI;while(dth<-Math.PI)dth+=2*Math.PI;
  o._d={t0:performance.now(),a:{tg:o.tg.clone(),r:o.r,ph:o.ph,th:o.th},b:{tg:G,r,ph,th:o.th+dth}}};
 o.buoc=now=>{if(o._d){const k=Math.min(1,(now-o._d.t0)/900),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,a=o._d.a,b=o._d.b;
   o.tg.lerpVectors(a.tg,b.tg,e);o.r=a.r+(b.r-a.r)*e;o.ph=a.ph+(b.ph-a.ph)*e;o.th=a.th+(b.th-a.th)*e;ap();if(k>=1)o._d=null;return true}
  if(o.tu&&!o.dang){o.th+=.0035;ap();return true}return false};
 const ptr=new Map();let lx=0,ly=0,keo=0,d0=0;
 dom.addEventListener('pointerdown',e=>{dom.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);lx=e.clientX;ly=e.clientY;keo=0;o.dang=true;o._d=null;
  if(ptr.size===2){const [a,b]=[...ptr.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 dom.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId)){o.cbChuot&&o.cbChuot(e,false);return}ptr.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0){o.r*=d0/d;d0=d;ap()}keo=99;return}
  const dx=e.clientX-lx,dy=e.clientY-ly;keo+=Math.abs(dx)+Math.abs(dy);lx=e.clientX;ly=e.clientY;if(keo>4){o.th-=dx*.008;o.ph-=dy*.008;ap()}});
 const len=e=>{const co=ptr.has(e.pointerId);ptr.delete(e.pointerId);if(!ptr.size)o.dang=false;if(co&&keo<=4&&e.type==='pointerup')o.cbChuot&&o.cbChuot(e,true)};
 dom.addEventListener('pointerup',len);dom.addEventListener('pointercancel',len);
 dom.addEventListener('wheel',e=>{e.preventDefault();o.r*=Math.exp(e.deltaY*.0012);o._d=null;ap()},{passive:false});
 return o;
}
/* ---------- khung bài ---------- */
window.BH={cho(t){let d=document.getElementById('bh-cho');if(!d){d=document.createElement('div');d.id='bh-cho';d.style.cssText='position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:600 17px Segoe UI,Arial;background:#1d5556;z-index:99;text-align:center;padding:20px';document.body.appendChild(d)}d.innerHTML=t},
 bai(B){try{const c=document.getElementById('bh-cho');if(c)c.remove();chay(B)}catch(e){console.error(e);document.body.innerHTML='<div style="color:#fff;padding:24px;font:16px Arial">Không mở được bài học 3D trên thiết bị này ('+esc(e.message)+'). Hãy thử trình duyệt Chrome/Edge mới.</div>'}}};
function chay(B){
 giaoDien();
 const khung=$('#bh-3d');
 let R;try{R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){throw new Error('máy không hỗ trợ WebGL')}
 R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.95;
 if(B.bong){R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap}
 khung.insertBefore(R.domElement,khung.firstChild);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.01,200);
 let canVe=true;const ve=()=>{canVe=true};
 const dk=DieuKhien(cam,R.domElement,ve);
 const ctx={T,scene,cam,R,dk,ve,B,du:{},thoiGian:0,
  mau:(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:0},o||{})),
  kimLoai:(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.28,metalness:.85},o||{})),
 };
 /* đèn chung */
 scene.add(new T.HemisphereLight(0xffffff,0x40504f,1.1));
 const dl=new T.DirectionalLight(0xffffff,1.6);dl.position.set(3,6,4);scene.add(dl);ctx.den=dl;
 if(B.bong){dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);const c=dl.shadow.camera;c.left=-4;c.right=4;c.top=4;c.bottom=-4;c.near=.5;c.far=20;dl.shadow.bias=-.0004;dl.shadow.radius=4}
 const d2=new T.DirectionalLight(0xbfe8ff,.5);d2.position.set(-4,3,-3);scene.add(d2);
 /* môi trường phản chiếu kiểu phòng thật (kim loại, thuỷ tinh bóng như thật) */
 try{const pm=new T.PMREMGenerator(R);scene.environment=pm.fromScene(new T.RoomEnvironment(R),.035).texture;scene.environmentIntensity=B.moiTruong!=null?B.moiTruong:.55}catch(e){}
 /* hiệu ứng toả sáng (đèn sáng, tim/mạch phát sáng nhẹ) – tắt trên máy yếu */
 let comp=null,bloom=null;const yeu=/Android [4-8]|iPhone OS 1[0-3]_/.test(navigator.userAgent)||(navigator.hardwareConcurrency||4)<4;
 if(B.bloom&&!yeu&&T.EffectComposer){try{comp=new T.EffectComposer(R);comp.addPass(new T.RenderPass(scene,cam));bloom=new T.UnrealBloomPass(new T.Vector2(256,256),Math.min(.42,B.bloom.s||.4),Math.min(.3,B.bloom.r||.3),Math.max(1.25,B.bloom.t||1.25));comp.addPass(bloom);comp.addPass(new T.OutputPass())}catch(e){comp=null}}
 ctx.bloom=bloom;
 /* khi dùng hiệu ứng toả sáng, nền canvas không còn trong suốt → vẽ nền gradient giống khung để không bị đen, loá */
 if(comp){try{const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');const gr=g.createRadialGradient(128,100,10,128,110,200);gr.addColorStop(0,'#2b6b6c');gr.addColorStop(1,'#174546');g.fillStyle=gr;g.fillRect(0,0,256,256);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;scene.background=tx}catch(e){}}
 /* ---- vật bấm được ---- */
 const bams=[];const ray=new T.Raycaster(),mv=new T.Vector2();let treo=null;
 ctx.bam=(obj,fn,ten)=>{obj.traverse(m=>{if(m.isMesh)m.userData._bam={obj,fn,ten}});bams.push(obj)};
 ctx.boBam=obj=>{const i=bams.indexOf(obj);if(i>=0)bams.splice(i,1)};
 const chon=e=>{const r=R.domElement.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mv,cam);
  const hs=ray.intersectObjects(bams.filter(o=>coHien(o)),true);for(const h of hs){if(!coHien(h.object))continue;const u=h.object.userData._bam;if(u)return u}return null};
 const coHien=o=>{for(let x=o;x;x=x.parent)if(!x.visible)return false;return true};
 dk.cbChuot=(e,click)=>{const u=chon(e);if(click){if(u&&u.fn){u.fn(e);ve()}return}
  R.domElement.style.cursor=u?'pointer':'grab';if(treo!==u){treo=u;ve()}};
 /* ---- nhãn ---- */
 const lopN=$('#bh-nhan'),svg=lopN.querySelector('svg');let nhans=[];
 ctx.nhan=list=>{nhans.forEach(n=>{n.el.remove();n.dot.remove();n.ln.remove()});nhans=[];
  (list||[]).forEach((x,i)=>{const el=E('div','bh-n'+(x.toi?' dark':''),(x.so?'<b>'+x.so+'</b>':'')+esc(x.ten));const dot=E('div','bh-d');const ln=document.createElementNS('http://www.w3.org/2000/svg','line');
   ln.setAttribute('stroke',x.toi?'#d9f26b':'#ffffff');ln.setAttribute('stroke-width','1.6');ln.setAttribute('stroke-dasharray',x.toi?'4 3':'');svg.appendChild(ln);lopN.appendChild(dot);lopN.appendChild(el);
   el.onclick=ev=>{ev.stopPropagation();x.bam&&x.bam(x,el);ve()};const n={x,el,dot,ln};nhans.push(n)});ve()};
 ctx.nhanXong=(id,ok=true)=>{nhans.forEach(n=>{if(n.x.id===id)n.el.classList.toggle('xong',ok)})};
 ctx.nhanNhay=on=>nhans.forEach(n=>n.el.classList.toggle('nhay',!!on&&!n.el.classList.contains('xong')));
 const _v=new T.Vector3();
 const veNhan=()=>{const W=khung.clientWidth,H=khung.clientHeight;nhans.forEach(n=>{const x=n.x;let p=x.vt;if(typeof p==='function')p=p();
   if(p&&p.isObject3D){p.updateWorldMatrix(true,false);_v.setFromMatrixPosition(p.matrixWorld)}else if(p&&p.isVector3)_v.copy(p);else if(Array.isArray(p))_v.set(p[0],p[1],p[2]);else return;
   const an=x.an&&x.an();_v.project(cam);const sx=(_v.x+1)/2*W,sy=(1-_v.y)/2*H,sau=_v.z>1||an;
   const ew=(n._w||(n._w=n.el.offsetWidth||100))/2+6,lx=Math.max(ew,Math.min(W-ew,sx+(x.lech?x.lech[0]:-110)*(W<560?.6:1))),ly=Math.max(18,Math.min(H-60,sy+(x.lech?x.lech[1]:-40)*(W<560?.75:1)));
   n.el.style.left=lx+'px';n.el.style.top=ly+'px';n.dot.style.left=sx+'px';n.dot.style.top=sy+'px';
   n.ln.setAttribute('x1',lx);n.ln.setAttribute('y1',ly);n.ln.setAttribute('x2',sx);n.ln.setAttribute('y2',sy);
   const v=sau?'none':'';n.el.style.display=v;n.dot.style.display=v;n.ln.style.display=v;n._lx=lx;n._ly=ly;n._an=sau});
  /* tránh nhãn chồng nhau */
  const ds=nhans.filter(n=>!n._an).sort((a,b)=>a._ly-b._ly);for(let i=1;i<ds.length;i++)for(let j=0;j<i;j++){const a=ds[j],b=ds[i];const wa=(a._w||100)/2,wb=(b._w||100)/2;
   if(Math.abs(a._lx-b._lx)<wa+wb+4&&Math.abs(a._ly-b._ly)<32){b._ly=a._ly+32;b.el.style.top=b._ly+'px';b.ln.setAttribute('y1',b._ly)}}};
 /* ---- lớp (bật/tắt) ---- */
 const lopEl=$('#bh-lop');let lops=[];
 ctx.lop=list=>{lopEl.innerHTML='';lops=(list||[]).map(x=>{const b=E('button','bh-lop','<i style="background:'+x.mau+'"></i>'+esc(x.ten));b.onclick=()=>{ctx.datLop(x.id,!x.on);x.doi&&x.doi(x.on)};lopEl.appendChild(b);x.b=b;return x});lops.forEach(x=>ctx.datLop(x.id,x.on!==false,true))};
 ctx.datLop=(id,on,dau)=>{const x=lops.find(z=>z.id===id);if(!x)return;x.on=on;x.b.classList.toggle('tat',!on);(x.obj||[]).forEach(o=>{if(o)o.visible=on});ve();if(!dau&&ctx._lopCb)ctx._lopCb(id,on)};
 ctx.lopBat=id=>{const x=lops.find(z=>z.id===id);return !!(x&&x.on)};
 ctx.chiBat=ids=>lops.forEach(x=>ctx.datLop(x.id,ids.includes(x.id)));
 /* ---- thông báo nổi ---- */
 let tOk=0;ctx.bao=t=>{const o=$('#bh-ok');o.textContent=t;o.classList.add('hien');clearTimeout(tOk);tOk=setTimeout(()=>o.classList.remove('hien'),2600)};
 /* ---- âm thanh nhỏ ---- */
 let AC=null;ctx.tieng=(f=660,d=.12,loai='sine',v=.06)=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=loai;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}};
 ctx.dung=()=>{ctx.tieng(660,.1);setTimeout(()=>ctx.tieng(880,.16),90)};ctx.saiT=()=>ctx.tieng(200,.2,'triangle',.05);
 /* ---- dựng cảnh của bài ---- */
 B.dung(ctx);
 /* ---- bước ---- */
 const S=B.buoc;let bi=-1;const xongBuoc=new Set();let nv={};
 const bar=$('#bh-b');S.forEach((s,i)=>{const b=E('button','bh-s','<i>'+(i+1)+'</i>'+esc(s.ten));b.onclick=()=>{ctx.dungTuGiang&&ctx.dungTuGiang();moBuoc(i)};bar.appendChild(b);s._b=b});
 const pb=$('#bh-pb');
 ctx.xong=id=>{if(!nv[id]||nv[id].ok)return;nv[id].ok=true;const el=nv[id].el;if(el){el.classList.add('ok');el.querySelector('.o').textContent='✓'}ctx.dung();ctx.nhanXong(id);ve();
  if(Object.values(nv).every(x=>x.ok)){xongBuoc.add(bi);S[bi]._b.classList.add('xong');const s=S[bi];if(s.xong){const tb=E('div','bh-tb ok',s.xong);pb.appendChild(tb);tb.scrollIntoView({behavior:'smooth',block:'nearest'})}
   ctx.bao(bi<S.length-1?'🎉 Hoàn thành! Bấm ▶ để sang bước tiếp theo.':'🎉 Em đã hoàn thành bài học!')}};
 ctx.daXong=id=>!!(nv[id]&&nv[id].ok);
 ctx.hop=(html,cls)=>{const d=E('div','bh-hop'+(cls?' '+cls:''),html||'');pb.appendChild(d);return d};
 /* câu hỏi trắc nghiệm */
 ctx.tracNghiem=(el,q)=>{const w=E('div');w.innerHTML='<div style="font-weight:700;margin-bottom:4px">'+q.hoi+'</div>';const tb=E('div','bh-tb');tb.style.display='none';let xong=false;
  q.chon.forEach((c,i)=>{const b=E('button','bh-ch',c);b.onclick=()=>{if(xong)return;if(i===q.dung){xong=true;b.classList.add('dung');w.querySelectorAll('.bh-ch').forEach(x=>x.disabled=true);tb.className='bh-tb ok';tb.innerHTML='✔ '+(q.giai||'Đúng rồi!');tb.style.display='';q.nv&&ctx.xong(q.nv);q.khi&&q.khi()}
    else{b.classList.add('sai');b.disabled=true;ctx.saiT();tb.className='bh-tb sai';tb.innerHTML='✘ '+((q.goiY&&q.goiY[i])||'Chưa đúng, em thử lại nhé.');tb.style.display=''}};w.appendChild(b)});w.appendChild(tb);el.appendChild(w);return w};
 /* phân loại: bấm thẻ rồi bấm ô */
 ctx.phanLoai=(el,q)=>{const w=E('div');let chonT=null,con=q.the.length;const kho=E('div');kho.style.margin='6px 0';
  const o=E('div','bh-o');const ns=q.nhom.map((t,k)=>{const d=E('div',null,'<h4>'+esc(t)+'</h4>');d.onclick=()=>{if(!chonT)return;const x=chonT.x;if(x.nhom===k){chonT.b.classList.remove('chon');chonT.b.classList.add('ok');chonT.b.disabled=true;d.appendChild(chonT.b);chonT=null;con--;ctx.dung();if(!con){q.nv&&ctx.xong(q.nv)}}else{chonT.b.classList.add('sai');ctx.saiT();const b=chonT.b;setTimeout(()=>b.classList.remove('sai'),400);q.sai&&q.sai(x)}};o.appendChild(d);return d});
  q.the.forEach(x=>{const b=E('button','bh-chip',esc(x.t));b.onclick=()=>{if(b.disabled)return;kho.querySelectorAll('.chon').forEach(z=>z.classList.remove('chon'));chonT={x,b};b.classList.add('chon')};kho.appendChild(b)});
  w.innerHTML='<div class="bh-sec">Bấm vào một thẻ, rồi bấm vào ô phù hợp.</div>';w.appendChild(kho);w.appendChild(o);el.appendChild(w);return w};
 /* sắp xếp thứ tự: bấm lần lượt */
 ctx.sapXep=(el,q)=>{const w=E('div');const kq=E('div');kq.style.cssText='min-height:40px;border:2px dashed #9fbfba;border-radius:12px;padding:6px;margin:6px 0;background:#fff';let k=0;
  const tr=q.dung.map((t,i)=>({t,i})).sort((a,b)=>((a.i*7+3)%q.dung.length)-((b.i*7+3)%q.dung.length));
  const kho=E('div');tr.forEach(x=>{const b=E('button','bh-chip',esc(x.t));b.onclick=()=>{if(b.disabled)return;if(q.dung[k]===x.t||(q.tuongDuong&&q.tuongDuong(k,x.t))){b.classList.add('ok');b.disabled=true;kq.appendChild(b);k++;ctx.tieng(520+k*60,.1);q.moi&&q.moi(k);if(k===q.dung.length){q.nv&&ctx.xong(q.nv)}}else{b.classList.add('sai');ctx.saiT();setTimeout(()=>b.classList.remove('sai'),400)}};kho.appendChild(b)});
  w.innerHTML='<div class="bh-sec">'+(q.hd||'Bấm lần lượt theo đúng thứ tự.')+'</div>';w.appendChild(kq);w.appendChild(kho);el.appendChild(w);return w};
 /* ô "Ghi nhớ" của bước */
 ctx.ghiNho=html=>{const d=E('div','bh-hop bh-gn','<span class="bh-tag" style="background:#fff1d6;color:#8a5a00">📌 Ghi nhớ</span><div>'+html+'</div>');pb.appendChild(d);return d};
 /* chọn tốc độ (nhịp tim, dòng chảy…) */
 ctx.tocDo=(el,q)=>{const w=E('div',null,'<div class="bh-sec" style="margin-bottom:4px">'+(q.ten||'Tốc độ')+'</div>');q.ds.forEach(([t,v])=>{const b=E('button','bh-chip'+(v===q.dau?' chon':''),esc(t));b.onclick=()=>{w.querySelectorAll('.bh-chip').forEach(x=>x.classList.toggle('chon',x===b));q.doi(v)};w.appendChild(b)});el.appendChild(w);return w};
 /* luyện tập nhiều câu, từng câu một, có mức độ (Biết – Hiểu – Vận dụng theo TT 27/2020) */
 ctx.luyenTap=(el,q)=>{const D=q.ds;let i=0,dung=0,lam=0;const w=E('div');el.appendChild(w);
  const MD={1:['Biết','#e3efed','#1d5556'],2:['Hiểu','#e7ecff','#3346a8'],3:['Vận dụng','#fff1d6','#8a5a00']};
  const ve1=()=>{if(i>=D.length){w.innerHTML='<div class="bh-tb ok">🎉 Em làm đúng ngay lần đầu <b>'+dung+'/'+D.length+'</b> câu.'+(dung<D.length?' Em xem lại các câu đã sai nhé.':' Xuất sắc!')+'</div>';const b=E('button','bh-ch','↺ Làm lại phần luyện tập');b.style.textAlign='center';b.onclick=()=>{i=0;dung=0;ve1()};w.appendChild(b);q.nv&&ctx.xong(q.nv);return}
   const c=D[i],m=MD[c.md||1];let lan=0;w.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span class="bh-tag" style="background:'+m[1]+';color:'+m[2]+'">'+m[0]+'</span><span class="bh-sec">Câu '+(i+1)+'/'+D.length+'</span></div><div style="height:5px;background:#e3efed;border-radius:9px;margin-bottom:8px"><div style="height:5px;border-radius:9px;background:#5aa83f;width:'+Math.round(i/D.length*100)+'%"></div></div><div style="font-weight:700;margin-bottom:4px">'+c.hoi+'</div>';
   const tb=E('div','bh-tb');tb.style.display='none';
   c.chon.forEach((t,k)=>{const b=E('button','bh-ch',String.fromCharCode(65+k)+'. '+t);b.onclick=()=>{if(b.disabled)return;lan++;if(k===c.dung){if(lan===1)dung++;b.classList.add('dung');w.querySelectorAll('.bh-ch').forEach(x=>x.disabled=true);ctx.dung();tb.className='bh-tb ok';tb.innerHTML='✔ '+(c.giai||'Đúng rồi!');tb.style.display='';
     const n=E('button','bh-ch',i<D.length-1?'Câu tiếp theo ▶':'Xem kết quả');n.style.cssText='text-align:center;background:#1d5556;color:#fff;border-color:#1d5556';n.onclick=()=>{i++;ve1()};w.appendChild(n)}
    else{b.classList.add('sai');b.disabled=true;ctx.saiT();tb.className='bh-tb sai';tb.innerHTML='✘ '+(c.goiY||'Chưa đúng, em đọc lại câu hỏi và thử lại.');tb.style.display=''}};w.appendChild(b)});w.appendChild(tb)};
  ve1();return w};
 function moBuoc(i){if(i<0||i>=S.length)return;stopNoi();if(bi>=0&&S[bi].ra)S[bi].ra(ctx);bi=i;const s=S[i];nv={};ctx._lopCb=null;
  S.forEach((x,k)=>x._b.classList.toggle('on',k===i));s._b.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});
  $('#bh-pt').textContent='Bước '+(i+1)+' · '+(s.loai||s.ten);$('#bh-pd').textContent=(i+1)+'/'+S.length;
  pb.innerHTML='<h2>'+esc(s.tieude)+'</h2>'+(s.nd?'<p>'+s.nd+'</p>':'');pb.scrollTop=0;
  if(s.nv&&s.nv.length){const h=ctx.hop('<span class="bh-tag">Nhiệm vụ</span>'+(s.nvHd?'<div style="margin-bottom:4px">'+s.nvHd+'</div>':''));s.nv.forEach(x=>{const d=E('div','bh-nv','<span class="o"></span><span>'+x.ten+'</span>');h.appendChild(d);nv[x.id]={el:d,ok:false}})}
  ctx.nhan([]);s.vao&&s.vao(ctx,pb);if(s.gn)ctx.ghiNho(s.gn);if(s.cam)dk.dat(s.cam.p,s.cam.t);
  if(!s.nv||!s.nv.length){xongBuoc.add(i);s._b.classList.add('xong')}
  $('#bh-tr').style.visibility=i?'':'hidden';$('#bh-sa').style.visibility=i<S.length-1?'':'hidden';ve()}
 ctx.moBuoc=moBuoc;ctx.buocHienTai=()=>bi;
 $('#bh-tr').onclick=()=>{ctx.dungTuGiang&&ctx.dungTuGiang();moBuoc(bi-1)};$('#bh-sa').onclick=()=>{ctx.dungTuGiang&&ctx.dungTuGiang();moBuoc(bi+1)};
 $('#bh-lai').onclick=()=>{B.datLai&&B.datLai(ctx);xongBuoc.delete(bi);S[bi]._b.classList.remove('xong');moBuoc(bi)};
 $('#bh-tc').onclick=()=>{const s=S[bi];if(s&&s.cam)dk.dat(s.cam.p,s.cam.t)};
 $('#bh-xoay').onclick=e=>{dk.tu=!dk.tu;e.currentTarget.classList.toggle('on',dk.tu)};
 /* thuyết minh (đọc bằng giọng tiếng Việt của máy, nếu có) */
 let noi=false;const tmB=$('#bh-tm');
 /* giọng đọc thu sẵn (mã bước ổn định: <mã bài>-<số bước 2 chữ số>), nếu không có thì dùng giọng máy */
 const MA_BAI=((location.search.match(/[?&]b=([a-z0-9]+)/)||[])[1])||'';
 const maBuoc=i=>MA_BAI+'-'+String(i+1).padStart(2,'0');ctx.maBuoc=()=>maBuoc(bi);
 let am=null;const dungAm=()=>{if(am){am.onended=am.ontimeupdate=am.onerror=null;try{am.pause()}catch(x){}am=null}};
 const amBuoc=i=>{const k=maBuoc(i);return (window.BH_AM||{})[k]?{src:BH_AM[k],loi:(window.BH_AM_LOI||{})[k]||''}:null};
 ctx.phatAm=(i,cap,xong)=>{dungAm();const a=amBuoc(i);if(!a)return false;const my=new Audio(a.src);am=my;const cau=(a.loi||'').split(/(?<=[.!?…:])\s+/).filter(Boolean);
  const tong=cau.reduce((x,c)=>x+c.length,0)||1;my.ontimeupdate=()=>{if(am!==my||!cap||!my.duration)return;let u=my.currentTime/my.duration*tong,k=0;while(k<cau.length-1&&u>cau[k].length){u-=cau[k].length;k++}cap(cau[k]||'')};
  my.onended=()=>{if(am!==my)return;am=null;cap&&cap('');xong&&xong()};my.onerror=()=>{if(am!==my)return;am=null;xong&&xong(true)};my.play().catch(()=>{if(am===my){am=null;xong&&xong(true)}});return true};
 ctx.dungAm=dungAm;
 function stopNoi(){try{speechSynthesis.cancel()}catch(e){}dungAm();noi=false;tmB.textContent='🔈 Thuyết minh';const p=document.getElementById('bh-pd2');if(p&&!(ctx._tg))p.textContent=''}
 tmB.onclick=()=>{if(noi){stopNoi();return}const pd0=document.getElementById('bh-pd2');if(ctx.phatAm(bi,t=>{pd0.textContent=t},()=>stopNoi())){noi=true;tmB.textContent='⏸ Dừng đọc';return}try{const s=S[bi];const tx=(s.tieude+'. '+(s.nd||'')+' '+(s.doc||'')).replace(/<[^>]+>/g,'');const u=new SpeechSynthesisUtterance(tx);u.lang='vi-VN';u.rate=.95;
  const v=speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang));if(v)u.voice=v;else ctx.bao('Máy chưa có giọng đọc tiếng Việt – lời đọc có thể không chuẩn.');
  u.onend=stopNoi;speechSynthesis.speak(u);noi=true;tmB.textContent='⏸ Dừng đọc'}catch(e){ctx.bao('Trình duyệt không hỗ trợ đọc.')}};
 /* ---- góc nhìn nhanh, nhãn, toàn màn hình, phiếu quan sát ---- */
 $('#bh-gn').onclick=e=>{const b=e.target.closest('button');if(!b)return;const g=b.dataset.g;dk._d=null;
  const goc={cheo:[.75,1.15],truoc:[0,1.45],ben:[Math.PI/2,1.45],sau:[Math.PI,1.45],tren:[0,.12]};
  if(goc[g]){dk.dat([dk.tg.x+dk.r*Math.sin(goc[g][1])*Math.sin(goc[g][0]),dk.tg.y+dk.r*Math.cos(goc[g][1]),dk.tg.z+dk.r*Math.sin(goc[g][1])*Math.cos(goc[g][0])],dk.tg.toArray())}
  else if(g==='gan'){dk.r/=1.2;dk.ap()}else if(g==='xa'){dk.r*=1.2;dk.ap()}
  else if(g==='nhan'){khung.classList.toggle('anNhan');b.classList.toggle('on')}
  else if(g==='full'){const el=document.documentElement;try{document.fullscreenElement?document.exitFullscreen():el.requestFullscreen()}catch(x){}}
  else if(g==='phieu')moPhieu();ve()};
 const khoaP='bh_phieu_'+(B.ten||'').slice(0,60);
 const docP=()=>{try{return JSON.parse(localStorage.getItem(khoaP)||'{"ghi":[],"nx":""}')}catch(x){return {ghi:[],nx:''}}};
 const luuP=d=>{try{localStorage.setItem(khoaP,JSON.stringify(d))}catch(x){}};
 function moPhieu(){const d=docP();const o=E('div');o.id='bh-phieu';o.innerHTML='<div><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">📝 Phiếu quan sát</b><button class="bh-nut" data-x>✕</button></div><div class="bh-sec">'+esc(B.ten||'')+' · Ghi chép lưu trên máy này, chỉ xem trong ứng dụng (không tải xuống).</div><div class="ghi"></div><label style="font-weight:700;font-size:13px">Em quan sát được gì? Em rút ra điều gì?</label><textarea placeholder="Ghi lại điều em thấy trên mô hình…"></textarea><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="bh-nut" data-g>＋ Ghi lại bước đang học</button><button class="bh-nut" data-c>Xoá ghi chép</button></div></div>';
  document.body.appendChild(o);const ghi=o.querySelector('.ghi'),ta=o.querySelector('textarea');ta.value=d.nx||'';
  const veG=()=>{ghi.textContent=d.ghi.length?d.ghi.map((x,i)=>(i+1)+'. '+x).join('\n'):'Chưa có ghi chép. Bấm “Ghi lại bước đang học”.'};veG();
  ta.oninput=()=>{d.nx=ta.value;luuP(d)};
  o.onclick=e=>{const t=e.target;if(t===o||t.hasAttribute('data-x')){o.remove();return}
   if(t.hasAttribute('data-g')){const s=S[bi];const nvx=Object.values(nv).filter(x=>x.ok).length,tong=Object.keys(nv).length;d.ghi.push('Bước '+(bi+1)+' · '+(s.tieude||s.ten)+(tong?' · hoàn thành '+nvx+'/'+tong+' nhiệm vụ':''));luuP(d);veG()}
   if(t.hasAttribute('data-c')){d.ghi=[];d.nx='';ta.value='';luuP(d);veG()}
}}
 /* ---- tự giảng: đọc lần lượt từng bước, có phụ đề, tự chuyển bước ---- */
 const pd=$('#bh-pd2');let tg=null;const tgB=$('#bh-tg');
 const vanBan=s=>((s.tieude||'')+'. '+(s.nd||'')+' '+(s.doc||'')).replace(/<br\s*\/?>/g,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
 function dungTG(){if(!tg)return;tg.huy=true;ctx.dungAm&&ctx.dungAm();ctx._tg=null;clearTimeout(tg.h);clearInterval(tg.i);try{speechSynthesis.cancel()}catch(x){}tg=null;pd.textContent='';tgB.textContent='▶ Tự giảng';tgB.classList.remove('on')}
 function giangBuoc(){if(!tg)return;const s=S[bi];const cau=vanBan(s).split(/(?<=[.!?…:])\s+/).filter(Boolean);let k=0;const my=tg;
  const xong=()=>{if(my.huy)return;if(bi<S.length-1){moBuoc(bi+1);my.h=setTimeout(giangBuoc,900)}else dungTG()};
  const giong=(()=>{try{return speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang))}catch(x){return null}})();
  const noiCau=()=>{if(my.huy)return;if(k>=cau.length){my.h=setTimeout(xong,1200);return}const c=cau[k++];pd.textContent=c;
   if(giong){try{const u=new SpeechSynthesisUtterance(c);u.lang='vi-VN';u.voice=giong;u.rate=.95;u.onend=()=>{my.h=setTimeout(noiCau,250)};u.onerror=()=>{my.h=setTimeout(noiCau,Math.max(2200,c.length*70))};speechSynthesis.speak(u)}catch(x){my.h=setTimeout(noiCau,Math.max(2200,c.length*70))}}
   else my.h=setTimeout(noiCau,Math.max(2200,c.length*70))};
  /* nếu bước có nút chạy minh hoạ (▶…), tự bấm để mô hình chuyển động khi giảng */
  const nut=[...document.querySelectorAll('#bh-pb button')].find(b=>/^▶/.test(b.textContent.trim())&&!b.disabled);if(nut)setTimeout(()=>{if(!my.huy)nut.click()},600);
  if(ctx.phatAm(bi,t=>{if(!my.huy)pd.textContent=t},loi=>{if(my.huy)return;if(loi)noiCau();else my.h=setTimeout(xong,900)}))return;
  noiCau()}
 tgB.onclick=()=>{if(tg){dungTG();return}stopNoi();tg={};ctx._tg=tg;tgB.textContent='■ Dừng giảng';tgB.classList.add('on');giangBuoc()};
 ctx.dungTuGiang=dungTG;
 /* phím cách: chạy minh hoạ của bước */
 addEventListener('keydown',e=>{if(e.code!=='Space'||/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName))return;const nut=[...document.querySelectorAll('#bh-pb button')].find(b=>/^[▶↺]/.test(b.textContent.trim())&&!b.disabled);if(nut){e.preventDefault();nut.click()}});
 /* nút thêm vào thanh công cụ (dùng cho bài: tách cụm…) */
 ctx.themNut=(ten,fn,tt)=>{const b=E('button','bh-nut',esc(ten));if(tt)b.title=tt;b.onclick=()=>fn(b);$('#bh-cu').insertBefore(b,tgB);return b};
 /* chặn nút chuột phải trên khung 3D */
 R.domElement.addEventListener('contextmenu',e=>e.preventDefault());
 /* kích thước */
 const coDan=()=>{const w=khung.clientWidth,h=khung.clientHeight;if(!w||!h)return;R.setSize(w,h,false);if(comp){comp.setPixelRatio(R.getPixelRatio());comp.setSize(w,h)}cam.aspect=w/h;const asp=w/h;cam.fov=asp>=1.45?40:Math.min(78,2*Math.atan(Math.tan(40*Math.PI/360)*1.45/asp)*180/Math.PI);cam.updateProjectionMatrix();ve()};
 new ResizeObserver(coDan).observe(khung);coDan();
 /* vòng vẽ */
 let t0=performance.now();
 function vong(now){requestAnimationFrame(vong);if(document.hidden)return;const dt=Math.max(0,Math.min(.05,(now-t0)/1000));t0=now;ctx.thoiGian+=dt;
  let dong=dk.buoc(now);if(B.capNhat&&B.capNhat(ctx,dt,now))dong=true;const s=S[bi];if(s&&s.capNhat&&s.capNhat(ctx,dt))dong=true;
  if(dong||canVe){canVe=false;if(comp)comp.render();else R.render(scene,cam);veNhan()}}
 requestAnimationFrame(vong);
 moBuoc(0);
}
})();
