/* v15.9.273 – KHUNG BÀI HỌC 3D "CƠ QUAN CƠ THỂ" (dùng chung cho các bài TN&XH, Khoa học về cơ thể người).
   Mỗi bài chỉ khai báo: các bộ phận (mô hình BodyParts3D – CC BY 4.0), nhãn, chức năng, đường đi (khí, thức ăn, nước tiểu…)
   và các bước theo đúng trình tự SGK. Khung tự dựng cảnh 3D, nhãn, lớp bật/tắt, nhiệm vụ, ghép thẻ, đường đi, luyện tập. */
(function(){
'use strict';
const T=window.THREE;
async function giai(M){const G={};for(const g in M){G[g]={};for(const k in M[g]){const m=M[g][k];const bin=Uint8Array.from(atob(m.d),c=>c.charCodeAt(0));
  const buf=await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const q=new Uint16Array(buf.slice(0,m.nv*6)),idx=m.u32?new Uint32Array(buf.slice(m.nv*6)):new Uint16Array(buf.slice(m.nv*6));
  const P=new Float32Array(m.nv*3);for(let i=0;i<m.nv;i++)for(let j=0;j<3;j++)P[i*3+j]=m.mn[j]+q[i*3+j]/65535*(m.mx[j]-m.mn[j]);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setIndex(new T.BufferAttribute(idx,1));geo.computeVertexNormals();G[g][k]={geo,tam:m.tam,mn:m.mn,mx:m.mx}}}return G}
const H=s=>String(s==null?'':s);
BH.coQuan=function(cfg){BH._cfg=cfg;
 BH.cho('⏳ Đang tải mô hình cơ thể 3D…<br><small>(lần đầu có thể mất vài giây)</small>');
 const M=window.BH_GP;window.BH_GP=null;
 if(!M||(Object.keys(M).length&&!window.DecompressionStream)){BH.cho('Không tải được mô hình. Hãy dùng trình duyệt Chrome, Edge hoặc Safari mới.');return}
 Promise.resolve(window.BH_NV&&BH_NV.san&&BH_NV.san()).then(()=>giai(M)).then(G=>BH.bai(dungBai(cfg,G))).catch(e=>{console.error(e);BH.cho('Không mở được mô hình ('+e.message+').')})};

function dungBai(cfg,G){
 const C={P:{},mk:{},cfg,G};
 const layPhan=(ma)=>{if(!ma)return null;const [g,k]=ma.split('.');return G[g]&&G[g][k]};
 /* ---------- dựng cảnh ---------- */
 function dung(ctx){
  const sc=ctx.scene;C.ctx=ctx;cfg.C=C;const body=new T.Group();sc.add(body);C.body=body;
  if(cfg.da!==false&&G.gp_da){C.da=new T.Mesh(G.gp_da.da.geo,new T.MeshPhysicalMaterial({color:0x9fd3c9,roughness:.45,transparent:true,opacity:cfg.daMo||.2,depthWrite:false,clearcoat:.3}));C.da.renderOrder=5;body.add(C.da)}
  cfg.phan.forEach(p=>{const ps=[].concat(p.mo||[]);const g=new T.Group();g.userData.p=p;
   const tam=p.tam||(()=>{const x=layPhan(ps[0]);return x?x.tam:[0,1,0]})();const goc=p.goc||(()=>{const x=layPhan(ps[0]);return x?x.tam:tam})();g.position.set(...goc);
   ps.forEach(ma=>{const x=layPhan(ma);if(!x)return;const m=new T.Mesh(x.geo,new T.MeshPhysicalMaterial({color:p.mau||0xcc6666,roughness:p.nham!=null?p.nham:.45,clearcoat:.45,clearcoatRoughness:.3,emissive:0x000000,transparent:!!p.mo1,opacity:p.mo1||1,depthWrite:!p.mo1}));m.position.set(-goc[0],-goc[1],-goc[2]);g.add(m)});
   if(p.tao){const o=p.tao(T,C);o.position.set(-goc[0],-goc[1],-goc[2]);g.add(o)}
   const bao=new T.Group();body.add(bao);bao.add(g);g.userData.bao=bao;C.P[p.id]=g;const o=new T.Object3D();o.position.set(...tam);bao.add(o);C.mk[p.id]=o;
   ctx.bam(g,()=>C.bamPhan&&C.bamPhan(p.id),p.ten)});
  (cfg.diem||[]).forEach(d=>{const o=new T.Object3D();o.position.set(...d.vt);body.add(o);C.mk[d.id]=o});
  const nen=new T.Mesh(new T.CircleGeometry(.55,64),new T.MeshBasicMaterial({color:0x0e3233,transparent:true,opacity:.6}));nen.rotation.x=-Math.PI/2;nen.position.y=.002;sc.add(nen);C.nen=nen;
  /* hạt chạy theo đường đi (không khí, thức ăn, nước tiểu…) */
  C.hat=new T.Mesh(new T.SphereGeometry(cfg.coHat||.014,20,14),new T.MeshBasicMaterial({color:cfg.mauHat||0xfff176}));C.hat.visible=false;C.hat.renderOrder=9;C.hat.material.depthTest=false;body.add(C.hat);
  C.vet=new T.InstancedMesh(new T.SphereGeometry((cfg.coHat||.014)*.55,10,8),new T.MeshBasicMaterial({color:cfg.mauHat||0xfff176,transparent:true,opacity:.75,depthTest:false}),40);C.vet.visible=false;C.vet.renderOrder=8;C.vet.frustumCulled=false;body.add(C.vet);
  ctx.dk.min=.1;ctx.dk.max=6;
  C.lopDS=[{id:'da',ten:'Cơ thể',mau:'#cfe3df',obj:[C.da]}].concat((cfg.lop||[]).map(l=>({id:l.id,ten:l.ten,mau:l.mau,obj:l.ids.map(i=>C.P[i])})));
  C.lop=ids=>ctx.lop(C.lopDS.filter(x=>x.obj.every(Boolean)).map(x=>Object.assign({},x,{on:(ids||C.lopDS.map(z=>z.id)).includes(x.id)})));
  C.sang=(ids)=>{Object.entries(C.P).forEach(([id,g])=>{const on=ids&&ids.includes(id);g.traverse(m=>{if(m.isMesh&&m.material.emissive){m.material.emissive.setHex(on?0x553311:0);m.material.emissiveIntensity=on?.9:0}})});ctx.ve()};
  /* đăng kí bộ phận tự dựng (nhân vật hoạt hình, mô hình tự vẽ): nhiều mesh + điểm gắn nhãn */
  C.dangKy=(id,meshes,mk)=>{const ms=[].concat(meshes);const cu=C.P[id];if(cu&&cu.isObject3D&&!cu.children.length)body.remove(cu);
   C.P[id]={traverse:f=>ms.forEach(m=>m.traverse(f)),get visible(){return ms[0].visible},set visible(v){ms.forEach(m=>m.visible=v)},isFake:true};
   if(mk)C.mk[id]=mk;ms.forEach(m=>ctx.bam(m,()=>C.bamPhan&&C.bamPhan(id),(cfg.phan.find(p=>p.id===id)||{}).ten))};
  cfg.dung&&cfg.dung(ctx,C,T);
  /* TÁCH CỤM: kéo các bộ phận ra xa tâm để nhìn rõ từng phần */
  const that=cfg.phan.filter(p=>{const g=C.P[p.id];return g&&!g.isFake&&g.userData.bao&&[].concat(p.mo||[]).length});
  if(that.length>=3&&cfg.tachCum!==false){const tam=new T.Vector3();that.forEach(p=>tam.add(C.mk[p.id].position));tam.divideScalar(that.length);
   C.tach={k:0,dich:0,ds:that.map(p=>{const v=C.mk[p.id].position.clone().sub(tam);if(v.length()<1e-3)v.set(0,0,1);return {bao:C.P[p.id].userData.bao,v:v.multiplyScalar(cfg.tachHeSo||1.6)}})};
   setTimeout(()=>ctx.themNut&&ctx.themNut('🧩 Tách cụm',b=>{C.tach.dich=C.tach.dich?0:1;b.classList.toggle('on',!!C.tach.dich);ctx.ve()},'Tách rời các bộ phận để quan sát'),0)}}
 /* đường đi qua các điểm */
 function taoDuong(ds){const pts=ds.map(d=>Array.isArray(d.vt)?new T.Vector3(...d.vt):C.mk[d.id].position.clone());return new T.CatmullRomCurve3(pts,false,'catmullrom',.3)}
 function capNhat(ctx,dt){let dong=false;const t=ctx.thoiGian;
  if(C.tach&&Math.abs(C.tach.k-C.tach.dich)>.002){const z=C.tach;z.k+=(z.dich-z.k)*Math.min(1,dt*3);z.ds.forEach(x=>x.bao.position.copy(x.v).multiplyScalar(z.k));dong=true}
  if(C.di){const d=C.di;const u=d.tay!=null?d.tay:Math.min(1,(t-d.t0)/d.tg);if(C.tlEl&&d.tay==null)C.tlEl.value=Math.round(u*1000);const p=d.cu.getPointAt(u);C.hat.position.copy(p);C.hat.visible=true;
   const n=C.vet.count,m=new T.Matrix4();for(let i=0;i<n;i++){const uu=Math.max(0,u-i*.012);m.makeTranslation(d.cu.getPointAt(uu));C.vet.setMatrixAt(i,m)}C.vet.instanceMatrix.needsUpdate=true;C.vet.visible=true;
   let k=0;for(let i=0;i<d.moc.length;i++)if(u>=d.moc[i])k=i;if(k!==d.k){d.k=k;d.cb&&d.cb(k)}
   if(u>=1&&d.tay==null){C.di=null;setTimeout(()=>{C.hat.visible=false;C.vet.visible=false;ctx.ve()},1200);d.xong&&d.xong()}dong=true}
  if(cfg.capNhat&&cfg.capNhat(ctx,dt,C,T))dong=true;return dong}
 C.chay=(ds,tg,cb,xong)=>{const cu=taoDuong(ds);const L=[0];let s=0;for(let i=1;i<ds.length;i++){s+=cu.points[i].distanceTo(cu.points[i-1]);L.push(s)}const moc=L.map(x=>x/s);
  C.di={cu,t0:C.ctx.thoiGian,tg:tg||10,moc,k:-1,cb,xong}};
 /* ---------- các loại bước ---------- */
 const B={};
 const phanTen=id=>(cfg.phan.find(p=>p.id===id)||{}).ten||id;
 const nhanPhan=(ids,opt)=>ids.map(id=>Object.assign({id,ten:phanTen(id),vt:C.mk[id],lech:(cfg.lech&&cfg.lech[id])||[-130,0]},opt||{}));
 const vaoChung=(ctx,s)=>{C.tlEl=null;C.lop(s.lop);C.sang(s.sang||null);C.di=null;C.hat.visible=C.vet.visible=false;C.bamPhan=null;ctx._lopCb=null};
 B.khoidong=s=>({ten:s.ten||'Khởi động',loai:'Khởi động',tieude:s.tieude,nd:s.nd,cam:s.cam||cfg.camToan,gn:s.gn,
  nv:[{id:'lam',ten:s.viec||'Cùng thực hiện hoạt động khởi động'}].concat(s.cau?[{id:'tl',ten:'Trả lời câu hỏi'}]:[]),
  vao(ctx){vaoChung(ctx,s);const h=ctx.hop('<span class="bh-tag">Cùng thực hiện</span>'+(s.hd||''));const b=document.createElement('button');b.className='bh-ch';b.style.textAlign='center';b.textContent=s.nut||'✋ Em đã làm xong';b.onclick=()=>{b.disabled=true;ctx.xong('lam');s.khiLam&&s.khiLam(ctx,C)};h.appendChild(b);
   if(s.cau)ctx.tracNghiem(ctx.hop(),Object.assign({nv:'tl'},s.cau));if(s.nhan)ctx.nhan(nhanPhan(s.nhan,{toi:true}))},xong:s.xong});
 B.chiten=s=>({ten:s.ten||'Các bộ phận',loai:s.loai||'Khám phá',tieude:s.tieude,nd:s.nd,cam:s.cam||cfg.camToan,gn:s.gn,nvHd:'Bấm vào nhãn (hoặc bấm thẳng vào bộ phận trên mô hình):',
  nv:s.ids.map(id=>({id,ten:'Chỉ và nói tên: '+phanTen(id)})),
  vao(ctx){vaoChung(ctx,s);const h=ctx.hop('<span class="bh-tag">Thông tin</span><div class="tt">Bấm vào một bộ phận.</div>');
   const xem=id=>{const p=cfg.phan.find(z=>z.id===id);h.querySelector('.tt').innerHTML='<b>'+H(p.ten)+'</b>'+(p.tt?': '+p.tt:'');C.sang([id]);ctx.xong(id);if(p.cam)ctx.dk.dat(p.cam[0],p.cam[1])};
   C.bamPhan=id=>{if(s.ids.includes(id))xem(id)};ctx.nhan(nhanPhan(s.ids,{bam:x=>xem(x.id)}));ctx.nhanNhay(true);
   if(s.biet)ctx.hop('<span class="bh-tag">Em có biết</span>'+s.biet);if(s.cau)(s.cau.map?s.cau:[s.cau]).forEach(q=>ctx.tracNghiem(ctx.hop(),q))},xong:s.xong});
 B.chucnang=s=>({ten:s.ten||'Chức năng',loai:s.loai||'Khám phá',tieude:s.tieude,nd:s.nd,cam:s.cam||cfg.camToan,gn:s.gn,
  nv:s.the.map(x=>({id:x.id,ten:phanTen(x.id)})).concat(s.cau?[{id:'cq',ten:'Trả lời câu hỏi'}]:[]),
  vao(ctx){vaoChung(ctx,s);const h=ctx.hop('<span class="bh-tag">Chức năng</span><div class="tt">Bấm vào một nhãn trên mô hình.</div>');
   const xem=id=>{const x=s.the.find(z=>z.id===id);h.querySelector('.tt').innerHTML='<b>'+H(phanTen(id))+'</b>: '+x.cn;C.sang([id]);ctx.xong(id)};
   C.bamPhan=id=>{if(s.the.some(x=>x.id===id))xem(id)};ctx.nhan(nhanPhan(s.the.map(x=>x.id),{bam:x=>xem(x.id)}));ctx.nhanNhay(true);
   if(s.cau)ctx.tracNghiem(ctx.hop(),Object.assign({nv:'cq'},s.cau));if(s.biet)ctx.hop('<span class="bh-tag">Em có biết</span>'+s.biet)},xong:s.xong});
 B.duongdi=s=>({ten:s.ten||'Đường đi',loai:s.loai||'Khám phá',tieude:s.tieude,nd:s.nd,cam:s.cam||cfg.camToan,gn:s.gn,
  nv:[{id:'xem',ten:s.viecXem||'Xem đường đi trên mô hình'}].concat(s.sapxep?[{id:'xep',ten:'Sắp xếp đúng thứ tự'}]:[]).concat(s.cau?[{id:'cq',ten:'Trả lời câu hỏi'}]:[]),
  vao(ctx){vaoChung(ctx,s);const h=ctx.hop('<span class="bh-tag">'+(s.tag||'Đường đi')+'</span><div class="cap" style="font-weight:700;color:#7a3d00;min-height:22px">&nbsp;</div>');
   const b=document.createElement('button');b.className='bh-ch';b.style.textAlign='center';b.textContent='▶ '+(s.nut||'Bắt đầu');h.appendChild(b);
   const tl=document.createElement('div');tl.className='bh-tl';tl.innerHTML='<span class="bh-sec" style="margin:0">⏱ Kéo để xem từng chặng</span><input type="range" min="0" max="1000" value="0">';h.appendChild(tl);const rg=tl.querySelector('input');C.tlEl=rg;
   rg.oninput=()=>{if(!C.di)C.chay(s.duong,s.tg||12,k=>{const d=s.duong[k];h.querySelector('.cap').innerHTML=d.cap||'';if(d.id&&C.P[d.id])C.sang([d.id])},()=>{});C.di.tay=rg.value/1000;ctx.ve();if(rg.value>=990)ctx.xong('xem')};
   b.onclick=()=>{s.truoc&&s.truoc(ctx,C);C.chay(s.duong,s.tg||12,k=>{const d=s.duong[k];h.querySelector('.cap').innerHTML=d.cap||'';if(d.id&&C.P[d.id])C.sang([d.id])},()=>{ctx.xong('xem');b.textContent='↺ Xem lại';s.sau&&s.sau(ctx,C)})};
   ctx.nhan(nhanPhan(s.nhan||s.duong.filter(d=>d.id&&C.P[d.id]).map(d=>d.id).filter((v,i,a)=>a.indexOf(v)===i),{toi:true}));
   if(s.sapxep)ctx.sapXep(ctx.hop('<span class="bh-tag">Sắp xếp</span>'),{hd:s.sapxep.hd||'Bấm lần lượt theo đúng thứ tự:',dung:s.sapxep.dung,nv:'xep'});
   if(s.cau)ctx.tracNghiem(ctx.hop(),Object.assign({nv:'cq'},s.cau));if(s.biet)ctx.hop('<span class="bh-tag">Em có biết</span>'+s.biet);s.vao&&s.vao(ctx,C)},
  ra(ctx){C.di=null;s.ra&&s.ra(ctx,C)},xong:s.xong});
 B.ghepthe=s=>({ten:s.ten||'Ghép thẻ',loai:'Luyện tập',tieude:s.tieude,nd:s.nd||'<b>Phần 1:</b> chọn tên rồi bấm vào dấu <b>?</b> đúng chỗ.'+(s.cn?' <b>Phần 2:</b> gắn chức năng cho từng bộ phận.':''),cam:s.cam||cfg.camToan,gn:s.gn,
  nv:[{id:'ten',ten:'Phần 1: gắn đúng '+s.ids.length+' tên'}].concat(s.cn?[{id:'cn',ten:'Phần 2: gắn đúng '+Object.keys(s.cn).length+' chức năng'}]:[]),
  vao(ctx){vaoChung(ctx,s);let pha=1,chon=null;const ids2=s.cn?Object.keys(s.cn):[];let con=s.ids.length;const da={};
   const h=ctx.hop('<span class="bh-tag pha">Phần 1 – Tên bộ phận</span><div class="bh-sec">Đã ghép: <b class="dem">0/'+s.ids.length+'</b></div><div class="the" style="margin-top:6px"></div>');
   const nhanTxt=(id)=>pha===1?phanTen(id):s.cn[id];
   const ve=()=>{const k=h.querySelector('.the');k.innerHTML='';(pha===1?s.ids:ids2).filter(id=>!da[id+pha]).slice().sort((a,b)=>nhanTxt(a).length-nhanTxt(b).length).forEach(id=>{const b=document.createElement('button');b.className='bh-chip';b.textContent=nhanTxt(id);b.onclick=()=>{k.querySelectorAll('.chon').forEach(x=>x.classList.remove('chon'));chon={id};b.classList.add('chon')};k.appendChild(b)})};
   const bam=(id,x,el)=>{if(!chon){ctx.bao('Chọn một thẻ ở khung bên phải trước nhé.');return}if(da[id+pha])return;if(chon.id!==id){ctx.saiT();ctx.bao((s.goiY&&s.goiY[chon.id])||'Chưa đúng chỗ, em thử lại.');return}
    da[id+pha]=1;ctx.dung();el.classList.add('xong');el.innerHTML=pha===1?H(phanTen(id)):'<b>'+H(phanTen(id))+'</b>: '+H(s.cn[id]);chon=null;con--;const tong=pha===1?s.ids.length:ids2.length;h.querySelector('.dem').textContent=(tong-con)+'/'+tong;
    if(!con){if(pha===1){ctx.xong('ten');if(s.cn){pha=2;con=ids2.length;h.querySelector('.pha').textContent='Phần 2 – Chức năng';h.querySelector('.dem').textContent='0/'+ids2.length;ctx.bao('Tốt lắm! Giờ gắn chức năng cho từng bộ phận.');ctx.nhan(ids2.map(id=>({id:'c'+id,ten:'? '+phanTen(id),vt:C.mk[id],lech:(cfg.lech&&cfg.lech[id])||[-130,0],toi:true,bam:(x,el)=>bam(id,x,el)})))}}else ctx.xong('cn')}ve()};
   ctx.nhan(s.ids.map(id=>({id:'t'+id,ten:'?',vt:C.mk[id],lech:(cfg.lech&&cfg.lech[id])||[-130,0],toi:true,bam:(x,el)=>bam(id,x,el)})));ve()},xong:s.xong});
 B.tinhhuong=s=>({ten:s.ten||'Vận dụng',loai:s.loai||'Vận dụng',tieude:s.tieude,nd:s.nd,cam:s.cam||cfg.camToan,gn:s.gn,
  nv:s.cau.map((q,i)=>({id:'q'+i,ten:'Câu '+(i+1)})),
  vao(ctx){vaoChung(ctx,s);s.cau.forEach((q,i)=>ctx.tracNghiem(ctx.hop(q.tag?'<span class="bh-tag">'+q.tag+'</span>':''),Object.assign({nv:'q'+i},q)));if(s.biet)ctx.hop('<span class="bh-tag">Em có biết</span>'+s.biet);s.vao&&s.vao(ctx,C)},ra(ctx){s.ra&&s.ra(ctx,C)},xong:s.xong});
 B.luyentap=s=>({ten:'Luyện tập: '+s.ds.length+' câu',loai:'Luyện tập',tieude:'Luyện tập: '+s.ds.length+' câu hỏi ôn bài',nd:'Mỗi câu chọn một đáp án đúng. Câu hỏi được sắp từ <b>Biết</b> → <b>Hiểu</b> → <b>Vận dụng</b>.',cam:s.cam||cfg.camToan,
  nv:[{id:'lt',ten:'Hoàn thành '+s.ds.length+' câu hỏi'}],vao(ctx){vaoChung(ctx,s);ctx.dk.tu=true;document.getElementById('bh-xoay').classList.add('on');ctx.luyenTap(ctx.hop(),{nv:'lt',ds:s.ds})},
  ra(ctx){ctx.dk.tu=false;document.getElementById('bh-xoay').classList.remove('on')},xong:'🎉 Em đã hoàn thành phần luyện tập!'});
 B.tongket=s=>({ten:'Tổng kết',loai:'Tổng kết',tieude:s.tieude||'Em đã học được gì?',nd:s.nd,cam:s.cam||cfg.camToan,
  vao(ctx){vaoChung(ctx,s);ctx.ghiNho(s.gn);if(s.biet)ctx.hop('<span class="bh-tag">Em có biết</span>'+s.biet);ctx.hop('<div class="bh-sec">'+(cfg.nguonMoHinh!=null?cfg.nguonMoHinh:'Mô hình giải phẫu: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 (đã giảm chi tiết, tô màu để minh hoạ).')+(cfg.ghiChuMoHinh?' '+cfg.ghiChuMoHinh:'')+'</div>')}});
 /* NÊN / KHÔNG NÊN: bấm một việc làm → chọn Nên làm / Không nên → mô hình cho thấy tác dụng hoặc tác hại */
 B.thoiquen=s=>({ten:s.ten||'Nên hay không nên?',loai:s.loai||'Thực hành',tieude:s.tieude,nd:s.nd,cam:s.cam||cfg.camToan,gn:s.gn,
  nv:[{id:'pl',ten:'Chọn đúng cho cả '+s.ds.length+' việc làm'}].concat(s.cau?[{id:'cq',ten:'Trả lời câu hỏi'}]:[]),
  vao(ctx){vaoChung(ctx,s);s.dau&&s.dau(ctx,C);let con=s.ds.length,chon=-1;const da={};
   const h=ctx.hop('<span class="bh-tag">'+(s.tag||'Nên hay không nên?')+'</span><div class="bh-sec">'+(s.hd||'Bấm vào một việc làm, rồi chọn <b>👍 Nên làm</b> hoặc <b>✋ Không nên</b>. Quan sát điều xảy ra trên mô hình.')+'</div><div class="the" style="margin:6px 0"></div><div class="hoi"></div><div class="kq"></div><div class="bh-sec">Đã chọn đúng: <b class="dem">0/'+s.ds.length+'</b></div>');
   const the=h.querySelector('.the'),hoi=h.querySelector('.hoi'),kq=h.querySelector('.kq');
   s.ds.forEach((x,i)=>{const b=document.createElement('button');b.className='bh-chip';b.innerHTML=x.t;b.onclick=()=>{if(da[i]){chon=-1;hoi.innerHTML='';hien(i);return}the.querySelectorAll('.chon').forEach(z=>z.classList.remove('chon'));b.classList.add('chon');chon=i;
     hoi.innerHTML='<div style="font-weight:700;margin:4px 0">'+x.t+'</div>';kq.innerHTML='';(s.nut?[[s.nut[0],true],[s.nut[1],false]]:[['👍 Nên làm',true],['✋ Không nên',false]]).forEach(([t,v])=>{const c=document.createElement('button');c.className='bh-ch';c.style.cssText='display:inline-block;width:auto;margin-right:6px;text-align:center';c.textContent=t;c.onclick=()=>tra(i,v,b);hoi.appendChild(c)})};x._b=b;the.appendChild(b)});
   const hien=i=>{const x=s.ds[i];s.dau&&s.dau(ctx,C);kq.innerHTML='<div class="bh-tb '+(x.tot?'ok':'sai')+'" style="display:block">'+(x.tot?'👍 <b>'+(s.nut?s.nut[0].replace(/^\S+\s/,''):'Nên làm')+'.</b> ':'✋ <b>'+(s.nut?s.nut[1].replace(/^\S+\s/,''):'Không nên')+'.</b> ')+(x.vi||'')+'</div>';C.lop(x.lop||s.lop);if(x.cam)ctx.dk.dat(x.cam.p,x.cam.t);(x.hieu||s.hieu)&&(x.hieu||s.hieu)(C,ctx,x);if(x.sang)C.sang(x.sang);ctx.ve()};
   const tra=(i,v,b)=>{const x=s.ds[i];if(v!==!!x.tot){ctx.saiT();ctx.bao(x.goiY||'Chưa đúng. Em nghĩ xem việc này có lợi hay có hại nhé.');return}
    hoi.innerHTML='';if(!da[i]){da[i]=1;con--;ctx.dung();b.classList.remove('chon');b.classList.add('ok');b.innerHTML=(x.tot?'👍 ':'✋ ')+x.t;h.querySelector('.dem').textContent=(s.ds.length-con)+'/'+s.ds.length;if(!con)ctx.xong('pl')}hien(i)};
   if(s.cau)ctx.tracNghiem(ctx.hop(),Object.assign({nv:'cq'},s.cau));if(s.biet)ctx.hop('<span class="bh-tag">Em có biết</span>'+s.biet);s.vao&&s.vao(ctx,C)},
  ra(ctx){s.dau&&s.dau(ctx,C);s.ra&&s.ra(ctx,C)},xong:s.xong||'👏 Em đã phân biệt đúng việc nên làm và không nên làm!'});
 /* PHIẾU TỰ ĐÁNH GIÁ / ĐIỀU TRA: mỗi thói quen chọn Có / Không → nhận xét, lời khuyên */
 B.tudanhgia=s=>({ten:s.ten||'Phiếu tự đánh giá',loai:s.loai||'Thực hành',tieude:s.tieude,nd:s.nd,cam:s.cam||cfg.camToan,gn:s.gn,
  nv:[{id:'phieu',ten:'Hoàn thành phiếu ('+s.ds.length+' dòng)'}].concat(s.cau?[{id:'cq',ten:'Trả lời câu hỏi'}]:[]),
  vao(ctx){vaoChung(ctx,s);const tl={};const h=ctx.hop('<span class="bh-tag">'+(s.tag||'Phiếu')+'</span><div class="bh-sec">'+(s.hd||'Đánh dấu thói quen của em: <b>Có</b> hoặc <b>Không</b>. Hãy trả lời thật với bản thân nhé.')+'</div><table style="width:100%;border-collapse:collapse;margin:6px 0;font-size:14px"></table><div class="kq"></div>');
   const tb=h.querySelector('table');tb.innerHTML='<tr style="background:#e3efed"><th style="text-align:left;padding:5px">'+(s.cot||'Thói quen')+'</th><th style="width:58px">Có</th><th style="width:58px">Không</th></tr>';
   s.ds.forEach((x,i)=>{const r=document.createElement('tr');r.style.borderTop='1px solid #d6e5e2';r.innerHTML='<td style="padding:6px 5px">'+x.t+'</td>';[true,false].forEach(v=>{const td=document.createElement('td');td.style.textAlign='center';const b=document.createElement('button');b.className='bh-chip';b.style.margin='0';b.textContent=v?'Có':'Không';b.onclick=()=>{tl[i]=v;r.querySelectorAll('.bh-chip').forEach(z=>z.classList.toggle('chon',z===b));ket()};td.appendChild(b);r.appendChild(td)});tb.appendChild(r)});
   const ket=()=>{const n=Object.keys(tl).length;if(n<s.ds.length){h.querySelector('.kq').innerHTML='<div class="bh-sec">Đã trả lời '+n+'/'+s.ds.length+'</div>';return}
    let tot=0;const kh=[];s.ds.forEach((x,i)=>{const ok=tl[i]===(x.co!==false);if(ok)tot++;else kh.push(x.khuyen)});
    h.querySelector('.kq').innerHTML='<div class="bh-tb '+(kh.length?'':'ok')+'" style="display:block;background:'+(kh.length?'#fff6e0':'')+'">Em có <b>'+tot+'/'+s.ds.length+'</b> thói quen tốt.'+(kh.length?'<br>💡 Lời khuyên: '+kh.filter(Boolean).join(' '):' Tuyệt vời, em hãy giữ những thói quen này nhé!')+'</div>';s.khiXong&&s.khiXong(tot,ctx,C);ctx.xong('phieu')};
   if(s.cau)ctx.tracNghiem(ctx.hop(),Object.assign({nv:'cq'},s.cau));if(s.biet)ctx.hop('<span class="bh-tag">Em có biết</span>'+s.biet);s.vao&&s.vao(ctx,C)},xong:s.xong});
 B.tuy=s=>{const b=s.buoc;const v=b.vao;b.vao=function(ctx,pb){vaoChung(ctx,s);v&&v.call(this,ctx,pb)};return b};   /* bước tự viết */
 return {mon:cfg.mon,ten:cfg.ten,bloom:cfg.bloom||{s:.5,r:.35,t:.9},moiTruong:.7,dung,capNhat,buoc:cfg.buoc.map(s=>B[s.loaiBuoc](s))};
}
})();
