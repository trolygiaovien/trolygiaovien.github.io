/* v15.9.272 – NHÂN VẬT HỌC SINH 3D CHÂN THỰC (dùng cho các bài lớp 1–2: cơ thể em, giác quan…).
   Người, quần áo, tóc, mắt: tài sản MakeHuman 1.1 (CC0 1.0), dữ liệu nằm trên máy chủ kho (gp_nguoi_trai / gp_nguoi_gai).
   Lưới da người có khung xương (SkinnedMesh), chia theo vùng bộ phận để chỉ, tô sáng, bấm chọn.
   BH_NV.san() → Promise (giải nén trước khi dựng bài)
   BH_NV.tao(T,{gioi:'trai'|'gai'}) → {goc,bo:{id:{meshes,mk}},lam(ten,thamSo),capNhat(t,dt),doiDa(hex),doiToc(hex),vat} */
(function(){
'use strict';
const CAO_MAT=1.09;            /* chiều cao tầm mắt sau khi phóng (≈ em 7–8 tuổi, cao ~1,25 m) */
const DS={};                   /* gioi → dữ liệu đã giải nén */
async function giaiNen(b64){const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));return new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
const taiAnh=src=>new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src});
async function san(){const G=window.BH_NGUOI||{};
 for(const g in G){if(DS[g])continue;const d=G[g];const L=[];
  for(const m of d.luoi){const buf=await giaiNen(m.d);const n=m.nv;let o=0;const lay=(k,C)=>{const a=new C(buf.slice(o,o+k));o+=k;return a};
   L.push(Object.assign({},m,{q:lay(n*6,Uint16Array),nr:lay(n*3,Int8Array),uv:lay(n*4,Uint16Array),si:lay(n*4,Uint8Array),sw:lay(n*4,Uint8Array),ix:lay(m.ni*(m.u32?4:2),m.u32?Uint32Array:Uint16Array)}))}
  const anh={};for(const k in d.tex)anh[k]=await taiAnh(d.tex[k]);
  DS[g]={xuong:d.xuong,luoi:L,anh,moc:d.moc}}}
function tao(T,o){o=Object.assign({gioi:'trai'},o||{});const D=DS[o.gioi]||DS.trai||DS[Object.keys(DS)[0]];
 if(!D)throw new Error('chưa tải dữ liệu nhân vật');
 const gai=o.gioi==='gai';const goc=new T.Group();
 /* phóng to cho đúng tầm vóc */
 const yMat=D.moc.matT[1];const K=CAO_MAT/yMat;
 /* ---------- khung xương ---------- */
 const bones=[],BN={};
 D.xuong.forEach(([ten,cha,hx,hy,hz])=>{const b=new T.Bone();b.name=ten;const H=new T.Vector3(hx,hy,hz).multiplyScalar(K);b.userData.H=H;
  if(cha>=0){const p=bones[cha];b.position.copy(H).sub(p.userData.H);p.add(b)}else{b.position.copy(H);goc.add(b)}bones.push(b);BN[ten]=b});
 goc.updateMatrixWorld(true);const sk=new T.Skeleton(bones);
 /* ---------- vật liệu ---------- */
 const tx={};const tex=k=>{if(!k||!D.anh[k])return null;if(!tx[k]){const t=new T.Texture(D.anh[k]);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;tx[k]=t}return tx[k]};
 const daM=[],tocM=[],bo={},tatCa=[];
 const vatLieu=m=>{const p={map:tex(m.tex),roughness:.62,metalness:0};
  if(m.mau)p.color=new T.Color(m.mau[0],m.mau[1],m.mau[2]);
  if(m.ten==='toc'){Object.assign(p,{alphaTest:.45,side:T.DoubleSide,roughness:.5})}
  if(m.ten==='mayMat'||m.ten==='longMi'){Object.assign(p,{transparent:true,alphaTest:.15,depthWrite:false,side:T.DoubleSide})}
  if(m.ten==='mat'){Object.assign(p,{roughness:.15,alphaTest:.5})}
  if(m.ten==='than'){p.roughness=.55}
  if(m.ten==='ao'){p.roughness=.85}
  const vl=new T.MeshStandardMaterial(p);if(m.ten==='than')daM.push(vl);if(m.ten==='toc'||m.ten==='mayMat')tocM.push(vl);return vl};
 /* ---------- lưới có da (SkinnedMesh) theo vùng ---------- */
 D.luoi.forEach(m=>{const n=m.nv,P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);
  for(let i=0;i<n;i++){for(let j=0;j<3;j++){P[i*3+j]=(m.mn[j]+m.q[i*3+j]/65535*(m.mx[j]-m.mn[j]))*K;N[i*3+j]=m.nr[i*3+j]/127}U[i*2]=m.uv[i*2]/65535;U[i*2+1]=m.uv[i*2+1]/65535}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('uv',new T.BufferAttribute(U,2));
  g.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(m.si),4));g.setAttribute('skinWeight',new T.BufferAttribute(new Float32Array(Array.from(m.sw,x=>x/255)),4));g.setIndex(new T.BufferAttribute(m.ix,1));
  const me=new T.SkinnedMesh(g,vatLieu(m));me.frustumCulled=false;me.name=m.ten+'·'+m.vung;if(m.ten==='mayMat'||m.ten==='longMi')me.renderOrder=3;
  goc.add(me);me.bind(sk);tatCa.push(me);
  const v=m.vung;(bo[v]=bo[v]||{meshes:[],mk:null}).meshes.push(me)});
 /* ---------- điểm gắn nhãn: tâm vùng (bên phải cơ thể với tay, chân, tai, mắt…), gắn vào xương để đi theo cử động ---------- */
 const BEN={tay:1,banTay:1,chan:1,banChan:1,tai:1,mat:1,vai:1};
 const XG={dau:'head',toc:'head',mat:'head',mui:'head',mieng:'jaw',luoi:'jaw',tai:'head',co:'neck02',vai:'clavicle.R',nguc:'spine02',bung:'spine04',lung:'spine03',tay:'lowerarm01.R',banTay:'wrist.R',chan:'lowerleg01.R',banChan:'foot.R'};
 for(const id in bo){const c=new T.Vector3();let n=0;bo[id].meshes.forEach(me=>{const p=me.geometry.attributes.position;for(let i=0;i<p.count;i+=3){const x=p.getX(i);if(BEN[id]&&x>0)continue;c.x+=x;c.y+=p.getY(i);c.z+=p.getZ(i);n++}});
  if(n)c.divideScalar(n);if(id==='mat'||id==='mui'||id==='mieng'||id==='luoi'){let zm=-9;bo[id].meshes.forEach(me=>{const p=me.geometry.attributes.position;for(let i=0;i<p.count;i++)if(Math.abs(p.getY(i)-c.y)<.03&&(!BEN[id]||p.getX(i)<=0))zm=Math.max(zm,p.getZ(i))});if(zm>-9)c.z=zm}
  const b=BN[XG[id]]||BN.head;const mk=new T.Object3D();b.updateWorldMatrix(true,false);mk.position.copy(c).sub(new T.Vector3().setFromMatrixPosition(b.matrixWorld));b.add(mk);bo[id].mk=mk}
 /* mốc trên mặt (hệ toạ độ goc, tư thế gốc) để đặt tay đúng chỗ */
 goc.updateMatrixWorld(true);const mw=x=>{x.updateWorldMatrix(true,false);return new T.Vector3().setFromMatrixPosition(x.matrixWorld)};
 const Lm={taiR:mw(bo.tai.mk),matR:mw(bo.mat.mk),mieng:mw(bo.mieng.mk),dinh:mw(BN.head).add(new T.Vector3(0,.16,0))};
 Lm.taiL=Lm.taiR.clone();Lm.taiL.x*=-1;Lm.matL=Lm.matR.clone();Lm.matL.x*=-1;
 const LM=(v,dx,dy,dz)=>[v.x+(dx||0),v.y+(dy||0),v.z+(dz||0)];
 /* các tên cũ vẫn dùng */
 if(!bo.luoi&&bo.mieng)bo.luoi=bo.mieng;
 /* ---------- đồ vật cầm tay ---------- */
 const vl=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r==null?.5:r,metalness:0});
 const wR=BN['wrist.R'],wL=BN['wrist.L'];const vat={};
 const camP=new T.Object3D();camP.position.set(-.012,-.07,.03);wR.add(camP);
 vat.bong=new T.Mesh(new T.IcosahedronGeometry(.07,2),new T.MeshStandardMaterial({color:0xffffff,roughness:.4,flatShading:true}));vat.bong.visible=false;goc.add(vat.bong);
 {const bc=vat.bong.geometry;const cl=[];for(let i=0;i<bc.attributes.position.count;i++){const y=bc.attributes.position.getY(i),x=bc.attributes.position.getX(i);const den=Math.abs(Math.sin(x*60)+Math.cos(y*60))>1.2;cl.push(...(den?[.1,.1,.1]:[1,1,1]))}bc.setAttribute('color',new T.Float32BufferAttribute(cl,3));vat.bong.material.vertexColors=true}
 vat.but=new T.Mesh(new T.CylinderGeometry(.005,.005,.13,10),vl(0x42a5f5));vat.but.visible=false;wR.add(vat.but);vat.but.position.set(-.01,-.07,.03);vat.but.rotation.x=1.2;
 vat.mic=new T.Group();{const mc=new T.Mesh(new T.CylinderGeometry(.011,.008,.1,12),vl(0x333333));const md=new T.Mesh(new T.SphereGeometry(.022,14,10),vl(0x9e9e9e,.3));md.position.y=.06;vat.mic.add(mc,md)}vat.mic.visible=false;wR.add(vat.mic);vat.mic.position.set(-.01,-.06,.03);
 vat.banChai=new T.Mesh(new T.BoxGeometry(.01,.1,.008),vl(0x4fc3f7));vat.banChai.visible=false;wR.add(vat.banChai);vat.banChai.position.set(-.01,-.08,.03);vat.banChai.rotation.x=1.4;
 vat.day=new T.Mesh(new T.TorusGeometry(.33,.005,6,60,Math.PI),vl(0xe53935));vat.day.visible=false;goc.add(vat.day);
 vat.bang=new T.Mesh(new T.CylinderGeometry(.05,.047,.12,20),vl(0xfafafa,.9));vat.bang.visible=false;BN['lowerleg01.R'].add(vat.bang);
 {const a=BN['lowerleg01.R'],b=BN['foot.R'];vat.bang.position.copy(b.position).multiplyScalar(.45)}
 /* ---------- tư thế (cùng tên với nhân vật cũ để các bài không phải sửa) ---------- */
 const J={dY:0,dX:0,dZ:0,y:0,mieng:0,luoi:0,hT:0,hP:0,gT:0,gP:0,than:0};
 const vaiW=k=>BN['upperarm01.'+k].userData.H;
 const HAND={L:new T.Vector3(.2,.49,.03),R:new T.Vector3(-.2,.49,.03)};
 const hY=vaiW('L').y-.8;   /* lệch tầm vai so với khung cũ */
 const V=(a)=>a?new T.Vector3(a[0],a[1],a[2]):null;
 let ten='dung',t0=-1,thamSo={};
 const tuThe={
  dung:()=>({}),
  vay:t=>({P:[-.28,1.12+.03*Math.sin(t*8),.06+.05*Math.sin(t*8)],hdP:[-.25+.3*Math.sin(t*8),1,.1],poP:[-1,-.3,0],dZ:.1*Math.sin(t*2),mieng:.25}),
  di:t=>{const s=Math.sin(t*5.5);return{hT:.42*s,hP:-.42*s,gT:Math.max(0,-s)*.5,gP:Math.max(0,s)*.5,T:[.2,.52,-.12*s+.03],P:[-.2,.52,.12*s+.03],y:Math.abs(Math.cos(t*5.5))*.012}},
  nhay:t=>{const u=Math.abs(Math.sin(t*4.5));const a=t*9;return{y:u*.1,gT:.4*(1-u),gP:.4*(1-u),hT:-.2*(1-u),hP:-.2*(1-u),T:[.3,.66+.05*Math.sin(a),.05+.05*Math.cos(a)],P:[-.3,.66+.05*Math.sin(a),.05+.05*Math.cos(a)],day:1,dayG:a}},
  quayDau:t=>({dY:.8*Math.sin(t*2.2)}),
  nghi:t=>({dZ:.12,dX:-.06,P:LM(Lm.mieng,-.02,-.05,.05),hdP:[.1,1,.3],poP:[-.3,-1,.2],mieng:0}),
  camNam:t=>({P:[-.11,.75+.02*Math.sin(t*2),.28],hdP:[0,.2,1],bong:1}),
  ve:t=>({P:[-.12+.07*Math.sin(t*3),.92+.06*Math.cos(t*4.5),.34],but:1,dX:.12}),
  hat:t=>({mieng:.4+.4*Math.abs(Math.sin(t*6)),dZ:.1*Math.sin(t*2.5),P:LM(Lm.mieng,-.01,-.09,.09),hdP:[.1,1,.2],poP:[-.6,-1,0],mic:1,T:[.3,.75+.05*Math.sin(t*2.5),.08]}),
  daBong:t=>{const u=Math.max(0,Math.sin(t*4));return{hP:-1.0*u,gP:.6*(1-u),hT:.08,T:[.26,.6,-.05],P:[-.26,.6,.08],bong:2,bongK:u}},
  bitTai:()=>({T:LM(Lm.taiL,.02,-.01,-.01),P:LM(Lm.taiR,-.02,-.01,-.01),hdT:[-.15,1,.1],hdP:[.15,1,.1],poT:[1,-.2,0],poP:[-1,-.2,0]}),
  bitMat:()=>({T:LM(Lm.matL,.0,-.005,.045),P:LM(Lm.matR,-.0,-.005,.045),hdT:[-.35,1,.15],hdP:[.35,1,.15],poT:[.7,-1,0],poP:[-.7,-1,0],dX:.05}),
  ruaTay:t=>({T:[.03+.025*Math.sin(t*9),.72,.22],P:[-.03+.025*Math.sin(t*9),.72+.012*Math.cos(t*9),.22],dX:.25}),
  ruaMat:t=>({T:LM(Lm.matL,.01,-.03+.03*Math.sin(t*7),.045),P:LM(Lm.matR,-.01,-.03+.03*Math.sin(t*7),.045),hdT:[-.35,1,.15],hdP:[.35,1,.15],poT:[.7,-1,0],poP:[-.7,-1,0]}),
  danhRang:t=>({P:LM(Lm.mieng,-.07+.015*Math.sin(t*10),-.015,.06),hdP:[1,.25,.1],poP:[-.4,-1,0],banChai:1}),
  chaiToc:t=>({P:LM(Lm.dinh,-.07+.03*Math.sin(t*5),-.01+.02*Math.cos(t*5),.02),hdP:[.8,.4,.1],poP:[-1,0,0],dZ:-.1}),
  tam:t=>({T:[-.05+.07*Math.sin(t*6),.74,.16],P:[.06-.07*Math.sin(t*6),.64,.16]}),
  khap:t=>{const s=Math.sin(t*3.5);return{hT:.3*s,hP:-.15*s,gT:Math.max(0,-s)*.4,y:-.02*Math.max(0,s),dZ:.05*s,bang:1}},
  cham:()=>({P:thamSo.diem||[-.2,.8,.3]}),
  chao:t=>({than:.3*Math.max(0,Math.sin(t*1.6)),dX:.15*Math.max(0,Math.sin(t*1.6)),T:[.08,.6,.14],P:[-.08,.6,.14]}),
  luoi:t=>({luoi:1,mieng:.55}),
  ngui:t=>({dX:-.12,dZ:.06*Math.sin(t*2)}),
  nhin:t=>({dY:.35,dX:-.05})};
 const lam=(n,p)=>{ten=tuThe[n]?n:'dung';thamSo=p||{};t0=-1};
 /* IK hai đoạn cho tay: vai → khuỷu → cổ tay */
 const tay={};['L','R'].forEach(k=>{const A=BN['upperarm01.'+k],B=BN['lowerarm01.'+k],C=BN['wrist.'+k];
  const a0=A.userData.H,b0=B.userData.H,c0=C.userData.H;tay[k]={A,B,s:k==='L'?1:-1,L1:a0.distanceTo(b0),L2:b0.distanceTo(c0),u0:b0.clone().sub(a0).normalize(),w0:c0.clone().sub(b0).normalize(),C,h0:BN['finger3-1.'+k].userData.H.clone().sub(c0).normalize(),hien:HAND[k].clone()}});
 const qa=new T.Quaternion(),qb=new T.Quaternion(),qp=new T.Quaternion(),vS=new T.Vector3(),vE=new T.Vector3(),gInv=new T.Matrix4();
 const ik=k=>{const a=tay[k];goc.updateMatrixWorld(true);gInv.copy(goc.matrixWorld).invert();
  a.A.parent.updateWorldMatrix(true,false);vS.setFromMatrixPosition(a.A.matrixWorld).applyMatrix4(gInv);
  const dich=a.hd?a.hien.clone().addScaledVector(a.hd.clone().normalize(),-.045):a.hien;const tmp=dich.clone().sub(vS);const d0=tmp.length();if(!a.hd)tmp.multiplyScalar(Math.max(.05,d0-.05)/d0);const d=Math.min(a.L1+a.L2-.002,Math.max(.05,tmp.length()));const dir=tmp.normalize();
  const x=(a.L1*a.L1-a.L2*a.L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,a.L1*a.L1-x*x));
  const pole=(a.po?a.po.clone():new T.Vector3(a.s*.5,-.3,-1)).normalize();const pp=pole.sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  vE.copy(vS).addScaledVector(dir,x).addScaledVector(pp,h);const u=vE.clone().sub(vS).normalize();const w=vS.clone().addScaledVector(dir,d).sub(vE).normalize();
  /* hướng thế giới (trong hệ goc) → quay cục bộ */
  const gq=new T.Quaternion();goc.getWorldQuaternion(gq);a.A.parent.getWorldQuaternion(qp);qp.premultiply(gq.clone().invert());
  qa.setFromUnitVectors(a.u0,u);a.A.quaternion.copy(qp.clone().invert().multiply(qa));
  qb.setFromUnitVectors(a.w0,w);const giua=a.B.parent;giua.updateWorldMatrix(true,false);const qg=new T.Quaternion();giua.getWorldQuaternion(qg);qg.premultiply(gq.clone().invert());
  a.B.quaternion.copy(qg.invert().multiply(qb));
  /* hướng bàn tay */
  if(a.hd){const cha=a.C.parent;cha.updateWorldMatrix(true,false);const qc=new T.Quaternion();cha.getWorldQuaternion(qc);qc.premultiply(gq.clone().invert());
   const qh=new T.Quaternion().setFromUnitVectors(a.h0,a.hd.clone().normalize());a.C.quaternion.copy(qc.invert().multiply(qh))}else a.C.quaternion.identity()};
 const viTriGoc=BN.root.position.clone();
 const capNhat=(t,dt)=>{if(t0<0)t0=t;const tg=t-t0;const P=tuThe[ten](tg);const k=Math.min(1,dt*9);let dong=ten!=='dung';
  for(const j in J){const m=P[j]!=null?P[j]:0;if(Math.abs(J[j]-m)>.0005){J[j]+=(m-J[j])*k;dong=true}}
  BN.root.position.set(viTriGoc.x,viTriGoc.y+J.y,viTriGoc.z);
  BN.spine03.rotation.set(J.than,0,0);
  BN.neck02.rotation.set(J.dX*.4,J.dY*.4,J.dZ*.4);BN.head.rotation.set(J.dX*.6,J.dY*.6,J.dZ*.6);
  BN.jaw.rotation.set(J.mieng*.32,0,0);
  if(BN.tongue00){BN.tongue00.position.z=(BN.tongue00.userData.z0==null?(BN.tongue00.userData.z0=BN.tongue00.position.z):BN.tongue00.userData.z0)+J.luoi*.02}
  BN['upperleg01.L'].rotation.set(-J.hT,0,0);BN['upperleg01.R'].rotation.set(-J.hP,0,0);BN['lowerleg01.L'].rotation.set(J.gT,0,0);BN['lowerleg01.R'].rotation.set(J.gP,0,0);
  ['L','R'].forEach(s=>{const a=tay[s],c=s==='L'?'T':'P';const hd=P['hd'+c],po=P['po'+c];
   if(hd){const v=new T.Vector3(...hd);a.hd=a.hd?a.hd.lerp(v,k):v}else a.hd=null;a.po=po?new T.Vector3(...po):null});
  ['L','R'].forEach(s=>{const m=V(P[s==='L'?'T':'P'])||HAND[s];if(tay[s].hien.distanceTo(m)>.0005){tay[s].hien.lerp(m,k);dong=true}ik(s)});
  vat.but.visible=!!P.but;vat.mic.visible=!!P.mic;vat.banChai.visible=!!P.banChai;vat.bang.visible=!!P.bang;
  if(P.bong===1){vat.bong.visible=true;camP.updateWorldMatrix(true,false);vat.bong.position.setFromMatrixPosition(camP.matrixWorld);goc.worldToLocal(vat.bong.position);vat.bong.position.z+=.05}
  else if(P.bong===2){vat.bong.visible=true;vat.bong.position.set(-.07,.07+P.bongK*.05,.2+P.bongK*.35);vat.bong.rotation.x+=dt*6*P.bongK}else vat.bong.visible=false;
  if(P.day){vat.day.visible=true;vat.day.position.set(0,.66,.05);vat.day.rotation.set(P.dayG,0,0)}else vat.day.visible=false;
  return dong};
 /* màu da, màu tóc: nhân với ảnh gốc (giữ chi tiết thật) */
 const DA0=0xf6c9a0;const ti=(c,b)=>{const x=new T.Color(c),y=new T.Color(b);return new T.Color(Math.min(1,x.r/y.r),Math.min(1,x.g/y.g),Math.min(1,x.b/y.b))};
 const nv={goc,bo,vat,lam,capNhat,xuong:BN,luoi:tatCa,Lm,tay,get ten(){return ten},
  doiDa(c){const m=ti(c,DA0);daM.forEach(x=>x.color.copy(m))},
  doiToc(c){const x=new T.Color(c);const l=Math.max(x.r,x.g,x.b)||1;tocM.forEach(m=>m.color.setRGB(Math.min(1,x.r/l*1.6*Math.max(.25,l)),Math.min(1,x.g/l*1.6*Math.max(.25,l)),Math.min(1,x.b/l*1.6*Math.max(.25,l))))}};
 lam('dung');capNhat(0,1);return nv}
function emoji(T,ch,co){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.font='96px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,64,70);
 const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthTest:false}));s.scale.setScalar(co||.16);s.renderOrder=20;return s}
window.BH_NV={tao,emoji,san,chanThuc:true};
})();
