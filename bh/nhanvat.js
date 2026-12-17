/* v15.9.271 – NHÂN VẬT HỌC SINH 3D TỰ DỰNG (dùng cho các bài lớp 1–2: cơ thể em, giác quan…).
   Dựng hoàn toàn bằng hình khối đơn giản, không dùng dữ liệu bên ngoài. Mỗi bộ phận có vật liệu riêng để tô sáng khi chọn.
   BH_NV.tao(T,{gioi:'trai'|'gai',da,toc,ao,quan,giay}) → {goc,bo:{id:{meshes,mk}},lam(ten),capNhat(t,dt),doiDa(hex),doiToc(hex),vat:{…}} */
(function(){
'use strict';
const V3=(T,x,y,z)=>new T.Vector3(x,y,z);
function tao(T,o){o=Object.assign({gioi:'trai',da:0xf6c9a0,toc:0x2b1d16,ao:null,quan:null,giay:null},o||{});
 const gai=o.gioi==='gai';const AO=o.ao||(gai?0xf48fb1:0xffd54f),QUAN=o.quan||(gai?0xf48fb1:0x7cb342),GIAY=o.giay||(gai?0xf06292:0xff8a50);
 const goc=new T.Group();const bo={};const daM=[],tocM=[];
 const vl=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r==null?.62:r,metalness:0});
 const mesh=(g,m,cha,x,y,z)=>{const k=new T.Mesh(g,m);k.position.set(x||0,y||0,z||0);(cha||goc).add(k);return k};
 const dk=(id,ms,mk)=>{bo[id]=bo[id]||{meshes:[],mk:null};bo[id].meshes.push(...ms);if(mk)bo[id].mk=mk};
 const diem=(cha,x,y,z)=>{const d=new T.Object3D();d.position.set(x,y,z);cha.add(d);return d};
 const mDa=()=>{const m=vl(o.da,.55);daM.push(m);return m};
 /* ---------- thân ---------- */
 const nguc=mesh(new T.CylinderGeometry(.125,.1325,.15,28,1,false,-Math.PI/2,Math.PI),vl(AO),goc,0,.745,0);
 const bung=mesh(new T.CylinderGeometry(.1325,.14,.15,28,1,false,-Math.PI/2,Math.PI),vl(AO),goc,0,.595,0);
 const lung=mesh(new T.CylinderGeometry(.125,.14,.3,28,1,false,Math.PI/2,Math.PI),vl(AO),goc,0,.67,0);
 dk('nguc',[nguc],diem(goc,-.06,.75,.13));dk('bung',[bung],diem(goc,.05,.59,.14));dk('lung',[lung],diem(goc,0,.68,-.14));
 const vaiTr=mesh(new T.SphereGeometry(.126,28,14,0,Math.PI*2,0,Math.PI/2),vl(AO),goc,0,.82,0);vaiTr.scale.y=.42;
 const vT=mesh(new T.SphereGeometry(.055,20,14),vl(AO),goc,.14,.79,0),vP=mesh(new T.SphereGeometry(.055,20,14),vl(AO),goc,-.14,.79,0);
 dk('vai',[vaiTr,vT,vP],diem(goc,-.15,.83,0));
 if(gai){const vay=mesh(new T.CylinderGeometry(.14,.25,.22,32,1,true),vl(QUAN),goc,0,.42,0);vay.material.side=T.DoubleSide;dk('vay',[vay]);
  [-.15,0,.15].forEach(x=>{const ch=mesh(new T.SphereGeometry(.012,8,6),vl(0xffffff),goc,x,.43,.2)})}
 else{const hong=mesh(new T.CylinderGeometry(.14,.145,.1,28),vl(QUAN),goc,0,.5,0);dk('quan',[hong])}
 const co=mesh(new T.CylinderGeometry(.045,.05,.12,20),mDa(),goc,0,.87,0);dk('co',[co],diem(goc,-.04,.88,.03));
 /* ---------- đầu ---------- */
 const dau=new T.Group();dau.position.set(0,.9,0);goc.add(dau);
 const soc=mesh(new T.SphereGeometry(.17,40,30),mDa(),dau,0,.17,0);dk('dau',[soc],diem(dau,.13,.26,.06));
 const toc=[];const tocV=()=>{const m=vl(o.toc,.75);tocM.push(m);return m};
 const tc=mesh(new T.SphereGeometry(.18,40,20,0,Math.PI*2,0,Math.PI*.5),tocV(),dau,0,.175,-.006);tc.rotation.x=-.42;toc.push(tc);
 const tc2=mesh(new T.SphereGeometry(.177,40,20,0,Math.PI*2,0,Math.PI*.36),tocV(),dau,0,.18,0);tc2.rotation.x=.12;toc.push(tc2);
 if(gai){[-1,1].forEach(s=>{const b=mesh(new T.SphereGeometry(.055,20,16),tocV(),dau,s*.17,.27,-.05);b.scale.set(.8,1.1,.8);toc.push(b);
   const no=mesh(new T.SphereGeometry(.03,14,10),vl(0xe53935),dau,s*.14,.3,-.02);no.scale.set(1.6,.8,.6);toc.push(no)});
  const sau=mesh(new T.SphereGeometry(.175,30,16,0,Math.PI*2,Math.PI*.45,Math.PI*.3),tocV(),dau,0,.17,-.012);sau.rotation.x=-.5;toc.push(sau)}
 dk('toc',toc,diem(dau,-.08,.33,.02));
 /* mắt */
 const mat=[];[-1,1].forEach(s=>{const tr=mesh(new T.SphereGeometry(.032,24,16),vl(0xffffff,.3),dau,s*.06,.19,.148);tr.scale.set(1,1.15,.55);mat.push(tr);
  const con=mesh(new T.SphereGeometry(.02,20,14),vl(0x2a1a12,.2),dau,s*.06,.186,.162);con.scale.set(1,1.1,.6);mat.push(con);
  const sg=mesh(new T.SphereGeometry(.0065,10,8),new T.MeshBasicMaterial({color:0xffffff}),dau,s*.06+.007,.196,.174);mat.push(sg);
  const may=mesh(new T.CapsuleGeometry(.0045,.03,4,8),vl(o.toc,.8),dau,s*.062,.238,.14);may.rotation.z=Math.PI/2+s*.12;mat.push(may)});
 dk('mat',mat,diem(dau,-.06,.19,.17));
 const mui=mesh(new T.SphereGeometry(.019,16,12),mDa(),dau,0,.14,.166);mui.scale.set(1,.85,1);dk('mui',[mui],diem(dau,0,.14,.18));
 const cuoi=mesh(new T.TorusGeometry(.034,.0065,8,24,Math.PI),vl(0xc62828,.4),dau,0,.105,.152);cuoi.rotation.z=Math.PI;cuoi.scale.set(1,.75,1);
 const ha=mesh(new T.SphereGeometry(.03,20,14),vl(0x7a1a1a,.5),dau,0,.09,.152);ha.scale.set(1,.0001,.4);
 dk('mieng',[cuoi,ha],diem(dau,0,.09,.16));
 const luoi=mesh(new T.SphereGeometry(.022,18,12),vl(0xf06292,.35),dau,0,.072,.16);luoi.scale.set(1,.0001,.6);dk('luoi',[luoi],diem(dau,0,.065,.17));
 [-1,1].forEach(s=>{const m=mesh(new T.CircleGeometry(.024,20),new T.MeshBasicMaterial({color:0xff8a80,transparent:true,opacity:.45,depthWrite:false}),dau,s*.1,.13,.134);m.lookAt(s*.1*4,.13,.134*4+.5);m.rotation.y=s*.6});
 const tai=[];[-1,1].forEach(s=>{const t=mesh(new T.SphereGeometry(.042,18,14),mDa(),dau,s*.168,.165,-.005);t.scale.set(.45,1,.75);tai.push(t)});dk('tai',tai,diem(dau,-.18,.165,0));
 /* ---------- tay (IK hai đoạn) ---------- */
 const tay={};const banTay=[],tayMs=[];
 [['T',1],['P',-1]].forEach(([k,s])=>{const vai=new T.Group();vai.position.set(s*.15,.8,0);goc.add(vai);
  const ong=mesh(new T.CylinderGeometry(.05,.046,.09,20),vl(AO),vai,0,-.045,0);
  const tren=mesh(new T.CapsuleGeometry(.034,.12,6,14),mDa(),vai,0,-.09,0);
  const khuyu=new T.Group();khuyu.position.set(0,-.17,0);vai.add(khuyu);
  const duoi=mesh(new T.CapsuleGeometry(.031,.11,6,14),mDa(),khuyu,0,-.07,0);
  const bt=mesh(new T.SphereGeometry(.043,20,14),mDa(),khuyu,0,-.165,.004);bt.scale.set(.85,1.1,.62);
  const ngon=mesh(new T.CapsuleGeometry(.012,.025,4,8),mDa(),khuyu,s*-.03,-.15,.022);ngon.rotation.z=s*.6;
  tayMs.push(ong,tren,duoi);banTay.push(bt,ngon);
  tay[k]={vai,khuyu,s,muc:V3(T,s*.2,.49,.03),hien:V3(T,s*.2,.49,.03),cam:diem(khuyu,0,-.17,.04)}});
 dk('tay',tayMs,diem(tay.P.khuyu,0,-.02,0));dk('banTay',banTay,diem(tay.P.khuyu,0,-.17,.02));
 /* ---------- chân ---------- */
 const chan={};const chanMs=[],giay=[];
 [['T',1],['P',-1]].forEach(([k,s])=>{const hong=new T.Group();hong.position.set(s*.072,.5,0);goc.add(hong);
  if(!gai){const q=mesh(new T.CylinderGeometry(.064,.06,.14,20),vl(QUAN),hong,0,-.07,0);chanMs.push(q)}
  const dui=mesh(new T.CapsuleGeometry(.05,.14,6,14),mDa(),hong,0,-.12,0);
  const goi=new T.Group();goi.position.set(0,-.24,0);hong.add(goi);
  const cang=mesh(new T.CapsuleGeometry(.044,.13,6,14),mDa(),goi,0,-.1,0);
  const ta=mesh(new T.CylinderGeometry(.047,.047,.03,16),vl(0xffffff),goi,0,-.19,0);
  const g=mesh(new T.SphereGeometry(.055,20,14),vl(GIAY,.5),goi,0,-.222,.03);g.scale.set(.95,.6,1.55);
  chanMs.push(dui,cang,ta);giay.push(g);chan[k]={hong,goi}});
 dk('chan',chanMs,diem(chan.P.goi,0,-.02,.03));dk('banChan',giay,diem(chan.P.goi,0,-.22,.1));
 /* ---------- đồ vật ---------- */
 const vat={};
 vat.bong=new T.Mesh(new T.IcosahedronGeometry(.07,2),new T.MeshStandardMaterial({color:0xffffff,roughness:.4,flatShading:true}));vat.bong.visible=false;goc.add(vat.bong);
 const bc=vat.bong.geometry;const cl=[];for(let i=0;i<bc.attributes.position.count;i++){const y=bc.attributes.position.getY(i),x=bc.attributes.position.getX(i);const den=Math.abs(Math.sin(x*60)+Math.cos(y*60))>1.2;cl.push(...(den?[.1,.1,.1]:[1,1,1]))}bc.setAttribute('color',new T.Float32BufferAttribute(cl,3));vat.bong.material.vertexColors=true;
 vat.but=new T.Mesh(new T.CylinderGeometry(.007,.007,.14,10),vl(0x42a5f5));vat.but.visible=false;tay.P.khuyu.add(vat.but);vat.but.position.set(0,-.18,.04);vat.but.rotation.x=1.2;
 vat.mic=new T.Group();const mc=new T.Mesh(new T.CylinderGeometry(.012,.008,.1,12),vl(0x333333));const md=new T.Mesh(new T.SphereGeometry(.024,14,10),vl(0x9e9e9e,.3));md.position.y=.06;vat.mic.add(mc,md);vat.mic.visible=false;tay.P.khuyu.add(vat.mic);vat.mic.position.set(0,-.17,.03);vat.mic.rotation.x=-.5;
 vat.banChai=new T.Mesh(new T.BoxGeometry(.012,.11,.01),vl(0x4fc3f7));vat.banChai.visible=false;tay.P.khuyu.add(vat.banChai);vat.banChai.position.set(0,-.2,.03);vat.banChai.rotation.x=1.4;
 const day=new T.Mesh(new T.TorusGeometry(.33,.006,6,60,Math.PI),vl(0xe53935));day.visible=false;goc.add(day);vat.day=day;
 const bang=new T.Mesh(new T.CylinderGeometry(.052,.052,.1,18),vl(0xfafafa,.9));bang.visible=false;chan.P.goi.add(bang);bang.position.set(0,-.1,0);vat.bang=bang;
 /* ---------- tư thế ---------- */
 const J={dY:0,dX:0,dZ:0,y:0,xoay:0,mieng:0,luoi:0,hT:0,hP:0,gT:0,gP:0};const Jd=Object.assign({},J);
 const HAND={T:V3(T,.2,.49,.03),P:V3(T,-.2,.49,.03)};
 let ten='dung',t0=0,thamSo={};
 const tuThe={
  dung:()=>({}),
  vay:t=>({P:[-.3,1.12+.03*Math.sin(t*8),.06+.05*Math.sin(t*8)],dZ:.12*Math.sin(t*2),mieng:.4}),
  di:t=>{const s=Math.sin(t*5.5);return{hT:.45*s,hP:-.45*s,gT:Math.max(0,-s)*.5,gP:Math.max(0,s)*.5,T:[.2,.5,-.13*s+.03],P:[-.2,.5,.13*s+.03],y:Math.abs(Math.cos(t*5.5))*.015}},
  nhay:t=>{const u=Math.abs(Math.sin(t*4.5));const a=t*9;return{y:u*.11,gT:.4*(1-u),gP:.4*(1-u),hT:-.2*(1-u),hP:-.2*(1-u),T:[.3,.66+.05*Math.sin(a),.05+.05*Math.cos(a)],P:[-.3,.66+.05*Math.sin(a),.05+.05*Math.cos(a)],day:1,dayG:a}},
  quayDau:t=>({dY:.85*Math.sin(t*2.2)}),
  nghi:t=>({dZ:.18,dX:-.08,P:[-.11,1.14,.15],T:[.2,.5,.05],mieng:0}),
  camNam:t=>({P:[-.11,.75+.02*Math.sin(t*2),.3],bong:1}),
  ve:t=>({P:[-.12+.07*Math.sin(t*3),.92+.06*Math.cos(t*4.5),.36],but:1,dX:.12}),
  hat:t=>({mieng:.5+.5*Math.abs(Math.sin(t*6)),dZ:.12*Math.sin(t*2.5),P:[-.07,.98,.2],mic:1,T:[.32,.75+.05*Math.sin(t*2.5),.08]}),
  daBong:t=>{const u=Math.max(0,Math.sin(t*4));return{hP:-1.0*u,gP:.6*(1-u),hT:.08,T:[.26,.6,-.05],P:[-.26,.6,.08],bong:2,bongK:u}},
  bitTai:()=>({T:[.2,1.07,.02],P:[-.2,1.07,.02]}),
  bitMat:()=>({T:[.055,1.09,.2],P:[-.055,1.09,.2],dX:.05}),
  ruaTay:t=>({T:[.03+.025*Math.sin(t*9),.7,.22],P:[-.03+.025*Math.sin(t*9),.7+.012*Math.cos(t*9),.22],dX:.25}),
  ruaMat:t=>({T:[.06,1.03+.04*Math.sin(t*7),.2],P:[-.06,1.03+.04*Math.sin(t*7),.2]}),
  danhRang:t=>({P:[-.04+.03*Math.sin(t*10),.99,.22],banChai:1,T:[.2,.5,.05]}),
  chaiToc:t=>({P:[-.15+.05*Math.sin(t*5),1.18+.06*Math.cos(t*5),.04],dZ:-.1}),
  tam:t=>({T:[-.05+.07*Math.sin(t*6),.72,.17],P:[.06-.07*Math.sin(t*6),.62,.17]}),
  khap:t=>{const s=Math.sin(t*3.5);return{hT:.3*s,hP:-.15*s,gT:Math.max(0,-s)*.4,y:-.02*Math.max(0,s),dZ:.05*s,T:[.2,.5,.05],P:[-.2,.5,.05],bang:1}},
  cham:()=>({P:thamSo.diem||[-.2,.8,.3]}),
  chao:t=>({dX:.35*Math.max(0,Math.sin(t*1.6)),T:[.08,.6,.16],P:[-.08,.6,.16]}),
  luoi:t=>({luoi:1,mieng:.7}),
  ngui:t=>({dX:-.12,dZ:.06*Math.sin(t*2)}),
  nhin:t=>({dY:.35,dX:-.05})};
 const lam=(n,p)=>{ten=tuThe[n]?n:'dung';thamSo=p||{};t0=-1};
 const tmp=V3(T,0,0,0),E=V3(T,0,0,0),Yd=V3(T,0,-1,0),q1=new T.Quaternion(),q2=new T.Quaternion();
 const ik=(k)=>{const a=tay[k],S=a.vai.position,L1=.17,L2=.168;tmp.copy(a.hien).sub(S);let d=Math.min(L1+L2-.002,Math.max(.06,tmp.length()));const dir=tmp.normalize().clone();
  const x=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-x*x));const pole=V3(T,a.s*.5,-.3,-1).normalize();const p=pole.sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  E.copy(S).add(dir.clone().multiplyScalar(x)).add(p.multiplyScalar(h));const u=E.clone().sub(S).normalize();const w=S.clone().add(dir.multiplyScalar(d)).sub(E).normalize();
  q1.setFromUnitVectors(Yd,u);a.vai.quaternion.copy(q1);q2.setFromUnitVectors(Yd,w);a.khuyu.quaternion.copy(q1.clone().invert().multiply(q2))};
 let tg=0;
 const capNhat=(t,dt)=>{if(t0<0)t0=t;tg=t-t0;const P=tuThe[ten](tg);const k=Math.min(1,dt*9);let dong=ten!=='dung';
  for(const j in J){const m=P[j]!=null?P[j]:0;if(Math.abs(J[j]-m)>.0005){J[j]+=(m-J[j])*k;dong=true}}
  ['T','P'].forEach(s=>{const m=P[s]?V3(T,...P[s]):HAND[s];if(tay[s].hien.distanceTo(m)>.0005){tay[s].hien.lerp(m,k);dong=true}ik(s)});
  dau.rotation.set(J.dX,J.dY,J.dZ);goc.position.y=J.y;
  chan.T.hong.rotation.x=-J.hT;chan.P.hong.rotation.x=-J.hP;chan.T.goi.rotation.x=J.gT;chan.P.goi.rotation.x=J.gP;
  ha.scale.y=Math.max(.0001,J.mieng*.7);cuoi.visible=J.mieng<.25;luoi.scale.y=Math.max(.0001,J.luoi*.5);luoi.position.set(0,.072-J.luoi*.012,.16+J.luoi*.012);
  vat.but.visible=!!P.but;vat.mic.visible=!!P.mic;vat.banChai.visible=!!P.banChai;vat.bang.visible=!!P.bang;
  if(P.bong===1){vat.bong.visible=true;tay.P.cam.updateWorldMatrix(true,false);vat.bong.position.setFromMatrixPosition(tay.P.cam.matrixWorld);goc.worldToLocal(vat.bong.position);vat.bong.position.z+=.05}
  else if(P.bong===2){vat.bong.visible=true;vat.bong.position.set(-.07,.07+P.bongK*.05,.2+P.bongK*.35);vat.bong.rotation.x+=dt*6*P.bongK}else vat.bong.visible=false;
  if(P.day){day.visible=true;day.position.set(0,.66,.05);day.rotation.set(P.dayG,0,0);}else day.visible=false;
  return dong};
 const nv={goc,bo,dau,tay,chan,vat,lam,capNhat,get ten(){return ten},
  doiDa(c){daM.forEach(m=>m.color.setHex(c))},doiToc(c){tocM.forEach(m=>m.color.setHex(c));bo.mat.meshes.filter((m,i)=>i%4===3).forEach(m=>m.material.color.setHex(c))}};
 lam('dung');return nv}
/* chữ / biểu tượng nổi trong không gian 3D */
function emoji(T,ch,co){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.font='96px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,64,70);
 const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthTest:false}));s.scale.setScalar(co||.16);s.renderOrder=20;return s}
window.BH_NV={tao,emoji};
})();
