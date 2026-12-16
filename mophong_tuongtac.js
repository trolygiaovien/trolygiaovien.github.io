/* mophong_tuongtac.js – TLGV_SIM: 211 mô phỏng tương tác (tự biên soạn) */
/* TLGV_SIM – nhóm t6: Toán 6 (SGK Kết nối tri thức). Tự biên soạn. */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM;const K=S.K,f=(x,d)=>K.so(x,d);
const gcd=(a,b)=>{a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b){[a,b]=[b,a%b]}return a};
const lcm=(a,b)=>a&&b?a/gcd(a,b)*b:0;
const tsnt=n=>{const r=[];n=Math.round(n);for(let p=2;p*p<=n;p++)while(n%p===0){r.push(p);n/=p}if(n>1)r.push(n);return r};
const MU='⁰¹²³⁴⁵⁶⁷⁸⁹';const mu=k=>String(k).split('').map(c=>MU[+c]).join('');
const vietTS=n=>{const L=tsnt(n);if(!L.length)return String(n);const m={};L.forEach(p=>m[p]=(m[p]||0)+1);return Object.keys(m).map(p=>m[p]>1?p+mu(m[p]):p).join(' · ')};
const tapHop=a=>'{'+a.join('; ')+'}';
const ps=(x,y,a,b,o={})=>{const c=o.c||18,m=o.m||'#000',w=Math.max(String(a).length,String(b).length)*c*0.62+8;return K.chu(x,y-4,String(a),{c,m,dam:1})+K.duong(x-w/2,y+2,x+w/2,y+2,{m,w:1.6})+K.chu(x,y+c+3,String(b),{c,m,dam:1})};
const quat=(cx,cy,r,a0,a1,o={})=>{if(a1-a0>=2*Math.PI-1e-9)return K.tron(cx,cy,r,o);const x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);return `<path d="M${cx.toFixed(1)} ${cy.toFixed(1)} L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${a1-a0>Math.PI?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${o.f||'none'}" stroke="${o.m||'#000'}" stroke-width="${o.w||1.4}"/>`};
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));

/* ===== Bài 1. Tập hợp: kéo phần tử vào/ra tập hợp ===== */
const TH_TC=[null,{t:'là số chẵn',f:x=>x%2===0},{t:'là số lẻ',f:x=>x%2===1},{t:'nhỏ hơn 5',f:x=>x<5},{t:'chia hết cho 3',f:x=>x%3===0}];
const TH_E=(x,y)=>((x-430)/170)**2+((y-200)/125)**2<1;
const TH_NGOAI=i=>[55+(i%2)*75,60+Math.floor(i/2)*62];
S.them({id:'t6_taphop',mon:'Toán',lop:[6],bai:'Bài 1',ten:'Kéo phần tử vào tập hợp',mota:'Chọn tính chất đặc trưng rồi kéo các số từ 0 đến 9 vào vòng kín A. Số nằm trong vòng là phần tử của A (kí hiệu ∈), số nằm ngoài không thuộc A (kí hiệu ∉). Viết A bằng cách liệt kê phần tử hoặc chỉ ra tính chất đặc trưng.',kt:[640,380],
 tham:{q:{min:1,max:4,buoc:1,mac:1,ten:'Tính chất số'}},
 trangthai:()=>({p:Array.from({length:10},(_,i)=>TH_NGOAI(i))}),
 ve:(v,st,t,K)=>{const tc=TH_TC[v.q];let s=K.chu(320,24,'A = {x | x là số tự nhiên nhỏ hơn 10 và x '+tc.t+'}',{c:15,dam:1});
  s+=`<ellipse cx="430" cy="200" rx="170" ry="125" fill="#e3f2fd" stroke="#1565c0" stroke-width="2.5"/>`+K.chu(300,95,'A',{c:22,dam:1,m:'#1565c0',ng:1});
  s+=K.hcn(15,35,170,330,{m:'#b0bec5',r:10,w:1.2})+K.chu(100,355,'Ngoài tập hợp A',{c:12,m:'#607d8b'});
  st.p.forEach((p,i)=>{const tr=TH_E(p[0],p[1]),dung=tc.f(i);const mau=tr?(dung?'#43a047':'#e53935'):'#90a4ae';s+=K.tron(p[0],p[1],17,{f:'#fff',m:mau,w:2.5})+K.chu(p[0],p[1]+6,String(i),{c:17,dam:1,m:tr?mau:'#37474f'})});
  return s},
 diem:Array.from({length:10},(_,i)=>({id:'e'+i,vitri:(v,st)=>st.p[i],keo:(v,st,x,y)=>{st.p[i]=[kep(x,20,620),kep(y,45,360)]}})),
 nut:[{ten:'Đưa hết ra ngoài',lam:(v,st)=>{for(let i=0;i<10;i++)st.p[i]=TH_NGOAI(i)}},
  {ten:'Xếp đúng',lam:(v,st)=>{const tc=TH_TC[v.q];let j=0,k=0;for(let i=0;i<10;i++){if(tc.f(i)){st.p[i]=[340+(j%3)*80,165+Math.floor(j/3)*75];j++}else{st.p[i]=TH_NGOAI(k);k++}}}}],
 so:(v,st)=>{const tc=TH_TC[v.q];const tr=[];st.p.forEach((p,i)=>{if(TH_E(p[0],p[1]))tr.push(i)});tr.sort((a,b)=>a-b);const sai=tr.filter(i=>!tc.f(i)).length,thieu=[0,1,2,3,4,5,6,7,8,9].filter(i=>tc.f(i)&&!tr.includes(i)).length;
  return [['A đang xếp',tr.length?tapHop(tr):'∅ (chưa có phần tử)'],['Số phần tử',String(tr.length)],['Xếp sai',String(sai)],['Còn thiếu',String(thieu)],['Kết luận',sai||thieu?'Chưa đúng':'Đúng: '+tapHop(tr)]]}});

/* ===== Bài 3. Thứ tự trên tia số ===== */
S.them({id:'t6_tiaso',mon:'Toán',lop:[6],bai:'Bài 3',ten:'Thứ tự trên tia số tự nhiên',mota:'Kéo hai điểm a, b trên tia số. Trên tia số nằm ngang, điểm bên trái biểu diễn số nhỏ hơn; mỗi số tự nhiên có đúng một số liền sau; giữa a và b (a < b) có b − a − 1 số tự nhiên.',kt:[640,200],
 tham:{a:{min:0,max:15,buoc:1,mac:4,ten:'a'},b:{min:0,max:15,buoc:1,mac:11,ten:'b'}},
 ve:(v,st,t,K)=>{const px=x=>40+x*36;let s=K.mui(40,100,625,100,'#000',1.6)+K.chu(40,140,'O',{c:12,m:'#666'});
  const lo=Math.min(v.a,v.b),hi=Math.max(v.a,v.b);for(let x=lo+1;x<hi;x++)s+=K.tron(px(x),100,4,{f:'#ffb300',m:'#ffb300'});
  for(let x=0;x<=15;x++)s+=K.duong(px(x),94,px(x),106,{w:1.2})+K.chu(px(x),124,String(x),{c:12});
  s+=K.tron(px(v.a),100,7,{f:'#e53935',m:'#e53935'})+K.chu(px(v.a),76,'a = '+v.a,{m:'#e53935',dam:1})+K.tron(px(v.b),100,7,{f:'#1e88e5',m:'#1e88e5'})+K.chu(px(v.b),160,'b = '+v.b,{m:'#1e88e5',dam:1});
  s+=K.chu(320,34,v.a<v.b?'a < b (a nằm bên trái b)':v.a>v.b?'a > b (a nằm bên phải b)':'a = b (hai điểm trùng nhau)',{c:17,dam:1});
  if(hi-lo>1)s+=K.chu(320,190,'Các điểm màu cam: '+(hi-lo-1)+' số tự nhiên nằm giữa a và b',{c:12,m:'#e65100'});return s},
 diem:[{id:'a',vitri:v=>[40+v.a*36,100],keo:(v,st,x)=>{v.a=Math.round((x-40)/36)}},{id:'b',vitri:v=>[40+v.b*36,100],keo:(v,st,x)=>{v.b=Math.round((x-40)/36)}}],
 so:v=>[['a',String(v.a)],['b',String(v.b)],['Số liền sau a',String(v.a+1)],['Số liền trước a',v.a>0?String(v.a-1):'không có'],['Số TN giữa a và b',String(Math.max(0,Math.abs(v.a-v.b)-1))]]});

/* ===== Bài 9. Dấu hiệu chia hết trên bảng 1–100 ===== */
const DH={2:['Chữ số tận cùng là','0; 2; 4; 6; 8'],5:['Chữ số tận cùng là','0 hoặc 5'],3:['Tổng các chữ số','chia hết cho 3'],9:['Tổng các chữ số','chia hết cho 9']};
const tongCS=n=>String(n).split('').reduce((a,c)=>a+ +c,0);
S.them({id:'t6_dauhieu',mon:'Toán',lop:[6],bai:'Bài 9',ten:'Dấu hiệu chia hết cho 2, 3, 5, 9',mota:'Chọn số chia d: các bội của d trong bảng 1–100 được tô màu. Kéo n để kiểm tra: chia hết cho 2, 5 xét chữ số tận cùng; chia hết cho 3, 9 xét tổng các chữ số.',kt:[640,400],
 tham:{d:{min:2,max:9,buoc:1,mac:3,ten:'Số chia d'},n:{min:1,max:100,buoc:1,mac:57,ten:'Số kiểm tra n'}},
 ve:(v,st,t,K)=>{let s='';const c=34,X=16,Y=30;s+=K.chu(186,20,'Bội của '+v.d+' trong các số từ 1 đến 100',{c:13,dam:1});
  for(let k=1;k<=100;k++){const i=(k-1)%10,j=Math.floor((k-1)/10),x=X+i*c,y=Y+j*c,b=k%v.d===0;s+=K.hcn(x,y,c,c,{f:b?'#ffe082':'#fff',m:'#b0bec5',w:1})+K.chu(x+c/2,y+c/2+5,String(k),{c:12,m:b?'#bf360c':'#455a64',dam:b?1:0})}
  const i=(v.n-1)%10,j=Math.floor((v.n-1)/10);s+=K.hcn(X+i*c+1,Y+j*c+1,c-2,c-2,{m:'#1565c0',w:3});
  const P=380;let y=60;const dong=(txt,o={})=>{s+=K.chu(P,y,txt,Object.assign({a:'start',c:13},o));y+=22};
  dong('Dấu hiệu chia hết cho '+v.d+':',{dam:1,c:14});
  if(DH[v.d]){dong(DH[v.d][0]);dong(DH[v.d][1],{m:'#bf360c',dam:1})}else{dong('Không có dấu hiệu trong SGK;',{m:'#607d8b'});dong('kiểm tra bằng phép chia.',{m:'#607d8b'})}
  y+=12;dong('Kiểm tra n = '+v.n+':',{dam:1,c:14,m:'#1565c0'});
  if(v.d===2||v.d===5)dong('Chữ số tận cùng: '+(v.n%10));else if(v.d===3||v.d===9){const ds=String(v.n).split('');dong('Tổng các chữ số: '+ds.join(' + ')+' = '+tongCS(v.n))}
  dong(v.n+' : '+v.d+' = '+Math.floor(v.n/v.d)+' dư '+(v.n%v.d));
  dong(v.n%v.d===0?'⇒ '+v.n+' chia hết cho '+v.d:'⇒ '+v.n+' không chia hết cho '+v.d,{dam:1,m:v.n%v.d===0?'#2e7d32':'#c62828'});
  return s},
 so:v=>[['Số bội của '+v.d+' (1–100)',String(Math.floor(100/v.d))],['n : d',Math.floor(v.n/v.d)+' dư '+(v.n%v.d)],['Tổng chữ số của n',String(tongCS(v.n))],['n chia hết cho d?',v.n%v.d===0?'Có':'Không']]});

/* ===== Bài 10. Sàng Eratosthenes ===== */
const SANG=(()=>{const ops=[],x=new Array(101).fill(false);x[1]=true;for(let p=2;p*p<=100;p++){if(x[p])continue;ops.push({t:'p',n:p});for(let m=p*p;m<=100;m+=p)if(!x[m]){x[m]=true;ops.push({t:'x',n:m,p})}}ops.push({t:'e'});return ops})();
const sangTT=k=>{const g=new Array(101).fill(0);g[1]=-1;let cur=0;for(let i=0;i<Math.min(k,SANG.length);i++){const o=SANG[i];if(o.t==='p'){g[o.n]=2;cur=o.n}else if(o.t==='x')g[o.n]=-2;else{for(let q=2;q<=100;q++)if(!g[q])g[q]=2;cur=0}}return {g,cur}};
S.them({id:'t6_sang',mon:'Toán',lop:[6],bai:'Bài 10',ten:'Sàng Eratosthenes tìm số nguyên tố',mota:'Bấm Chạy hoặc "Bước tiếp": gạch số 1; giữ lại 2 rồi gạch các bội của 2; giữ 3, gạch các bội của 3; tiếp tục với 5, 7. Các số còn lại là 25 số nguyên tố nhỏ hơn 100.',kt:[640,400],hoatHinh:true,
 trangthai:()=>({k:0}),buoc:(v,st,dt)=>{st.k=Math.min(SANG.length,st.k+dt*15)},
 ve:(v,st,t,K)=>{const {g,cur}=sangTT(Math.floor(st.k));let s='';const c=34,X=16,Y=30;s+=K.chu(186,20,'Bảng các số từ 1 đến 100',{c:13,dam:1});
  for(let k=1;k<=100;k++){const i=(k-1)%10,j=Math.floor((k-1)/10),x=X+i*c,y=Y+j*c,q=g[k];
   const fill=q===2?(k===cur?'#ffeb3b':'#c8e6c9'):q<0?'#eceff1':'#fff';s+=K.hcn(x,y,c,c,{f:fill,m:'#b0bec5',w:1})+K.chu(x+c/2,y+c/2+5,String(k),{c:12,m:q<0?'#9e9e9e':q===2?'#1b5e20':'#263238',dam:q===2?1:0});
   if(q<0)s+=K.duong(x+5,y+c-5,x+c-5,y+5,{m:'#e57373',w:1.4})}
  const P=380;const nt=[];for(let k=2;k<=100;k++)if(g[k]===2)nt.push(k);
  s+=K.chu(P,60,cur?'Đang giữ '+cur+', gạch các bội của '+cur:(st.k>=SANG.length?'Đã sàng xong!':'Gạch số 1 (không là số nguyên tố)'),{a:'start',c:14,dam:1,m:'#e65100'});
  s+=K.hcn(P,80,20,16,{f:'#c8e6c9',m:'#b0bec5',w:1})+K.chu(P+28,93,'số nguyên tố',{a:'start',c:12})+K.hcn(P+130,80,20,16,{f:'#eceff1',m:'#b0bec5',w:1})+K.chu(P+158,93,'đã gạch',{a:'start',c:12});
  s+=K.chu(P,125,'Số nguyên tố tìm được ('+nt.length+'):',{a:'start',c:13,dam:1});
  for(let i=0;i<nt.length;i+=7)s+=K.chu(P,150+(i/7)*22,nt.slice(i,i+7).join('; ')+(i+7<nt.length?';':''),{a:'start',c:13,m:'#1b5e20'});
  if(st.k>=SANG.length)s+=K.chu(P,270,'Vì 11 · 11 = 121 > 100 nên chỉ cần',{a:'start',c:12,m:'#455a64'})+K.chu(P,288,'sàng bội của 2, 3, 5, 7.',{a:'start',c:12,m:'#455a64'});
  return s},
 nut:[{ten:'Bước tiếp (một số nguyên tố)',lam:(v,st)=>{let i=Math.floor(st.k);if(i<SANG.length)i++;while(i<SANG.length&&SANG[i].t==='x')i++;st.k=i}}],
 so:(v,st)=>{const {g,cur}=sangTT(Math.floor(st.k));let n=0,x=0;for(let k=2;k<=100;k++){if(g[k]===2)n++;if(g[k]===-2)x++}return [['Đang xét',cur?String(cur):'–'],['Hợp số đã gạch',String(x)],['Số nguyên tố',String(n)]]}});

/* ===== Bài 10. Phân tích ra thừa số nguyên tố (sơ đồ cây) ===== */
S.them({id:'t6_phantich',mon:'Toán',lop:[6],bai:'Bài 10',ten:'Cây phân tích ra thừa số nguyên tố',mota:'Kéo n: ở mỗi bước chia n cho số nguyên tố nhỏ nhất mà nó chia hết (nhánh trái, màu xanh) đến khi thương là số nguyên tố. Tích các số ở nhánh xanh là dạng phân tích n ra thừa số nguyên tố.',kt:[640,400],
 tham:{n:{min:2,max:360,buoc:1,mac:120,ten:'n'}},
 ve:(v,st,t,K)=>{const L=tsnt(v.n);let s='',m=v.n;const P=i=>[90+i*56,48+i*40];
  for(let i=0;i<L.length;i++){const [x,y]=P(i),p=L[i];if(i===L.length-1){s+=K.tron(x,y,19,{f:'#c8e6c9',m:'#2e7d32',w:2})+K.chu(x,y+5,String(m),{c:13,dam:1,m:'#1b5e20'});break}
   const [x2,y2]=P(i+1);s+=K.duong(x,y+16,x-38,y2-14,{w:1.4})+K.duong(x,y+16,x2,y2-16,{w:1.4});
   s+=K.tron(x,y,19,{f:'#fff3e0',m:'#ef6c00',w:2})+K.chu(x,y+5,String(m),{c:13,dam:1});
   s+=K.tron(x-38,y2,15,{f:'#c8e6c9',m:'#2e7d32',w:2})+K.chu(x-38,y2+5,String(p),{c:13,dam:1,m:'#1b5e20'});m/=p}
  s+=K.chu(625,34,v.n+' = '+L.join(' · '),{a:'end',c:16,dam:1});if(L.length>1)s+=K.chu(625,60,v.n+' = '+vietTS(v.n),{a:'end',c:16,dam:1,m:'#c62828'});
  else s+=K.chu(625,60,v.n+' là số nguyên tố',{a:'end',c:15,m:'#2e7d32',dam:1});return s},
 so:v=>{const L=tsnt(v.n);return [['Dạng phân tích',vietTS(v.n)],['Số thừa số nguyên tố',String(L.length)],['Kiểm tra tích',L.join(' · ')+' = '+L.reduce((a,b)=>a*b,1)]]}});

/* ===== Bài 11. Ước chung – ƯCLN ===== */
const uoc=n=>{const r=[];for(let d=1;d<=n;d++)if(n%d===0)r.push(d);return r};
S.them({id:'t6_uocchung',mon:'Toán',lop:[6],bai:'Bài 11',ten:'Ước chung và ước chung lớn nhất',mota:'Kéo a, b: các ước chung (màu cam) xuất hiện ở cả hai hàng Ư(a) và Ư(b). Số lớn nhất trong ƯC(a, b) là ƯCLN(a, b); mọi ước chung đều là ước của ƯCLN.',kt:[640,320],
 tham:{a:{min:1,max:60,buoc:1,mac:24,ten:'a'},b:{min:1,max:60,buoc:1,mac:36,ten:'b'}},
 ve:(v,st,t,K)=>{const A=uoc(v.a),B=uoc(v.b),C=A.filter(x=>B.includes(x)),g=gcd(v.a,v.b);let s='';
  const hang=(L,y,nhan,mau)=>{s+=K.chu(16,y+5,nhan,{a:'start',c:14,dam:1,m:mau});const w=Math.min(44,470/Math.max(L.length,1));L.forEach((d,i)=>{const x=150+i*w+w/2,ch=C.includes(d);s+=K.tron(x,y,Math.min(17,w/2-2),{f:ch?(d===g?'#ff7043':'#ffe0b2'):'#fff',m:ch?'#e65100':mau,w:d===g?3:1.6})+K.chu(x,y+5,String(d),{c:13,dam:ch?1:0})})};
  hang(A,60,'Ư('+v.a+')','#1565c0');hang(B,250,'Ư('+v.b+')','#2e7d32');hang(C,155,'ƯC('+v.a+', '+v.b+')','#e65100');
  s+=K.chu(320,300,'ƯCLN('+v.a+', '+v.b+') = '+g+(g===1?' ⇒ '+v.a+' và '+v.b+' là hai số nguyên tố cùng nhau':''),{c:15,dam:1,m:'#bf360c'});return s},
 so:v=>{const g=gcd(v.a,v.b);return [['Ư(a)',uoc(v.a).length+' ước'],['Ư(b)',uoc(v.b).length+' ước'],['ƯC(a, b)',tapHop(uoc(g))],['ƯCLN(a, b)',String(g)],['Ư(ƯCLN)',tapHop(uoc(g))]]}});

/* ===== Bài 12. ƯCLN, BCNN bằng sơ đồ thừa số chung ===== */
const venn=(a,b)=>{const A=tsnt(a),B=tsnt(b).slice(),C=[],AA=[];A.forEach(p=>{const i=B.indexOf(p);if(i>=0){C.push(p);B.splice(i,1)}else AA.push(p)});return {AA,C,BB:B}};
S.them({id:'t6_venn',mon:'Toán',lop:[6],bai:'Bài 12',ten:'ƯCLN và BCNN qua thừa số nguyên tố',mota:'Kéo a, b: mỗi số được phân tích thành thừa số nguyên tố, phần chung nằm ở giữa. ƯCLN = tích các thừa số ở phần chung; BCNN = tích tất cả thừa số trong hai vòng; luôn có ƯCLN · BCNN = a · b.',kt:[640,370],
 tham:{a:{min:2,max:200,buoc:1,mac:84,ten:'a'},b:{min:2,max:200,buoc:1,mac:90,ten:'b'}},
 ve:(v,st,t,K)=>{const {AA,C,BB}=venn(v.a,v.b);let s='';
  s+=`<ellipse cx="245" cy="185" rx="150" ry="125" fill="#1e88e5" fill-opacity=".10" stroke="#1565c0" stroke-width="2.2"/><ellipse cx="395" cy="185" rx="150" ry="125" fill="#43a047" fill-opacity=".10" stroke="#2e7d32" stroke-width="2.2"/>`;
  s+=K.chu(190,48,'a = '+v.a+' = '+vietTS(v.a),{c:14,dam:1,m:'#1565c0'})+K.chu(450,48,'b = '+v.b+' = '+vietTS(v.b),{c:14,dam:1,m:'#2e7d32'});
  const dat=(L,cx,mau)=>{L.forEach((p,i)=>{const x=cx+(i%2?18:-18)*(L.length>1?1:0),y=185+(Math.floor(i/2)-(Math.ceil(L.length/2)-1)/2)*36;s+=K.tron(x,y,15,{f:'#fff',m:mau,w:2})+K.chu(x,y+5,String(p),{c:13,dam:1})})};
  dat(AA,170,'#1565c0');dat(C,320,'#e65100');dat(BB,470,'#2e7d32');
  const g=C.reduce((x,y)=>x*y,1),l=lcm(v.a,v.b);
  s+=K.chu(320,335,'ƯCLN = '+(C.length?C.join(' · '):'1')+' = '+g,{c:15,dam:1,m:'#e65100'})+K.chu(320,360,'BCNN = '+[...AA,...C,...BB].sort((x,y)=>x-y).join(' · ')+' = '+l,{c:15,dam:1,m:'#6a1b9a'});return s},
 so:v=>{const g=gcd(v.a,v.b),l=lcm(v.a,v.b);return [['ƯCLN(a, b)',String(g)],['BCNN(a, b)',String(l)],['a · b',String(v.a*v.b)],['ƯCLN · BCNN',String(g*l)]]}});

/* ===== Bài 12. Bội chung trên hai tia số ===== */
S.them({id:'t6_boichung',mon:'Toán',lop:[6],bai:'Bài 12',ten:'Bội chung và bội chung nhỏ nhất',mota:'Kéo a, b: các bội của a (hàng trên) và bội của b (hàng dưới) được đánh dấu trên tia số. Các vị trí trùng nhau (đường nối cam) là bội chung; bội chung khác 0 nhỏ nhất là BCNN(a, b).',kt:[640,300],
 tham:{a:{min:2,max:15,buoc:1,mac:4,ten:'a'},b:{min:2,max:15,buoc:1,mac:6,ten:'b'}},
 ve:(v,st,t,K)=>{const l=lcm(v.a,v.b),M=l*Math.max(1,Math.floor(Math.min(80,24*Math.min(v.a,v.b))/l)),X=66,W=540,px=x=>X+x/M*W;let s='';
  for(let m=0;m<=M;m+=l)s+=K.duong(px(m),70,px(m),190,{m:m===l?'#e65100':'#ffb74d',w:m===l?3:2,d:1});
  const hang=(d,y,mau)=>{s+=K.mui(X-10,y,X+W+20,y,'#000',1.4);const n=Math.floor(M/d),buocNhan=W/n<22?2:1;for(let k=0;k<=n;k++){const m=k*d,ch=m%l===0;s+=K.tron(px(m),y,ch?7:5,{f:ch?'#ff7043':mau,m:ch?'#bf360c':mau});if(k%buocNhan===0||ch)s+=K.chu(px(m),y+(y<130?-12:24),String(m),{c:11,dam:ch?1:0,m:ch?'#bf360c':'#263238'})}};
  hang(v.a,70,'#1e88e5');hang(v.b,190,'#43a047');
  s+=K.chu(X-28,74,'B('+v.a+')',{c:12,dam:1,m:'#1565c0',a:'middle'})+K.chu(X-28,194,'B('+v.b+')',{c:12,dam:1,m:'#2e7d32'});
  const bc=[];for(let m=0;m<=M&&bc.length<8;m+=l)bc.push(m);
  s+=K.chu(320,255,'BC('+v.a+', '+v.b+') = {'+bc.join('; ')+'; …}',{c:14,dam:1,m:'#bf360c'})+K.chu(320,282,'BCNN('+v.a+', '+v.b+') = '+l,{c:16,dam:1,m:'#bf360c'});return s},
 so:v=>{const l=lcm(v.a,v.b);return [['BCNN(a, b)',String(l)],['ƯCLN(a, b)',String(gcd(v.a,v.b))],['BC(a, b) = B(BCNN)','{0; '+l+'; '+2*l+'; …}'],['BCNN : a',String(l/v.a)],['BCNN : b',String(l/v.b)]]}});

/* ===== Bài 13. So sánh số nguyên, khoảng cách đến 0, số đối ===== */
S.them({id:'t6_songuyen',mon:'Toán',lop:[6],bai:'Bài 13',ten:'Số nguyên trên trục số: so sánh, số đối',mota:'Kéo hai điểm a, b trên trục số. Điểm bên trái biểu diễn số nhỏ hơn; mọi số nguyên âm nhỏ hơn 0, mọi số nguyên dương lớn hơn 0. Đoạn màu cho biết điểm cách 0 bao nhiêu đơn vị; số đối −a nằm đối xứng với a qua điểm 0 và cách 0 bằng a.',kt:[640,230],
 tham:{a:{min:-10,max:10,buoc:1,mac:-4,ten:'a'},b:{min:-10,max:10,buoc:1,mac:3,ten:'b'}},
 ve:(v,st,t,K)=>{const px=x=>320+x*28;let s=K.mui(20,115,625,115,'#000',1.6);
  for(let x=-10;x<=10;x++)s+=K.duong(px(x),109,px(x),121,{w:x===0?2:1.2})+K.chu(px(x),139,f(x),{c:12,dam:x===0?1:0,m:x<0?'#c62828':x>0?'#1565c0':'#000'});
  const ngoac=(a,y,mau,nhan)=>{if(!a)return;s+=K.duong(px(0),y,px(a),y,{m:mau,w:2})+K.duong(px(0),y-5,px(0),y+5,{m:mau,w:2})+K.duong(px(a),y-5,px(a),y+5,{m:mau,w:2})+K.chu((px(0)+px(a))/2,y+(y<115?-6:16),nhan,{c:12,m:mau,dam:1})};
  ngoac(v.a,78,'#e53935','a cách 0: '+Math.abs(v.a)+' đơn vị');ngoac(v.b,160,'#1e88e5','b cách 0: '+Math.abs(v.b)+' đơn vị');
  if(v.a)s+=K.tron(px(-v.a),115,6,{f:'#fff',m:'#e53935',w:2})+K.chu(px(-v.a),98,'−a',{c:12,m:'#e53935'});
  s+=K.tron(px(v.a),115,7,{f:'#e53935',m:'#e53935'})+K.chu(px(v.a),52,'a = '+f(v.a),{m:'#e53935',dam:1})+K.tron(px(v.b),115,7,{f:'#1e88e5',m:'#1e88e5'})+K.chu(px(v.b),200,'b = '+f(v.b),{m:'#1e88e5',dam:1});
  s+=K.chu(320,28,v.a<v.b?'a < b':v.a>v.b?'a > b':'a = b',{c:19,dam:1});return s},
 diem:[{id:'a',vitri:v=>[320+v.a*28,115],keo:(v,st,x)=>{v.a=Math.round((x-320)/28)}},{id:'b',vitri:v=>[320+v.b*28,115],keo:(v,st,x)=>{v.b=Math.round((x-320)/28)}}],
 so:v=>[['So sánh',v.a<v.b?f(v.a)+' < '+f(v.b):v.a>v.b?f(v.a)+' > '+f(v.b):f(v.a)+' = '+f(v.b)],['Số đối của a',f(-v.a)],['a cách 0',Math.abs(v.a)+' đơn vị'],['b cách 0',Math.abs(v.b)+' đơn vị']]});

/* ===== Bài 14. Cộng, trừ số nguyên bằng bước nhảy ===== */
S.them({id:'t6_congtru',mon:'Toán',lop:[6],bai:'Bài 14',ten:'Cộng, trừ số nguyên trên trục số',mota:'Chọn a, b và phép tính rồi bấm Chạy: xuất phát từ a, cộng số dương thì nhảy sang phải, cộng số âm thì nhảy sang trái. Phép trừ a − b được thay bằng a + (−b).',kt:[640,250],hoatHinh:true,
 tham:{a:{min:-10,max:10,buoc:1,mac:3,ten:'a'},b:{min:-10,max:10,buoc:1,mac:-7,ten:'b'},p:{min:0,max:1,buoc:1,mac:0,ten:'Phép (0: +, 1: −)'}},
 ve:(v,st,t,K)=>{const px=x=>320+x*14,Y=150;const s_=v.p?-v.b:v.b,r=v.a+s_,n=Math.abs(s_),dir=Math.sign(s_);let s=K.mui(20,Y,628,Y,'#000',1.5);
  for(let x=-20;x<=20;x++)s+=K.duong(px(x),Y-(x%5?4:7),px(x),Y+(x%5?4:7),{w:x===0?2:1})+(x%2===0?K.chu(px(x),Y+22,f(x),{c:x%10===0?11:9,dam:x===0?1:0}):'');
  const done=Math.min(n,t*3),k=Math.floor(done),u=done-k;
  const cung=(x1,x2,uu)=>{let pts=[];for(let i=0;i<=12;i++){const q=i/12*uu,xx=(1-q)*(1-q)*px(x1)+2*q*(1-q)*(px(x1)+px(x2))/2+q*q*px(x2),yy=(1-q)*(1-q)*Y+2*q*(1-q)*(Y-34)+q*q*Y;pts.push([xx,yy])}return K.gap(pts,{m:dir>0?'#1e88e5':'#e53935',w:1.8})};
  for(let i=0;i<k;i++)s+=cung(v.a+i*dir,v.a+(i+1)*dir,1);if(k<n&&u>0)s+=cung(v.a+k*dir,v.a+(k+1)*dir,u);
  const cur=v.a+dir*done;s+=K.tron(px(v.a),Y,6,{f:'#fff',m:'#000',w:2})+K.chu(px(v.a),Y+42,'a = '+f(v.a),{c:12,dam:1});
  if(done>=n){if(n)s+=K.mui(px(v.a),Y-58,px(r),Y-58,'#6a1b9a',2.2);s+=K.tron(px(r),Y,7,{f:'#6a1b9a',m:'#6a1b9a'})}
  else s+=K.tron(px(cur),Y-6,7,{f:'#ffb300',m:'#e65100'});
  const pn=x=>x<0?'('+f(x)+')':f(x),bt=v.p?f(v.a)+' − '+pn(v.b)+' = '+f(v.a)+' + '+pn(-v.b):f(v.a)+' + '+pn(v.b);
  s+=K.chu(320,32,bt+(done>=n?' = '+f(r):' = ?'),{c:18,dam:1})+K.chu(320,236,n?(dir>0?'Nhảy '+n+' bước sang phải':'Nhảy '+n+' bước sang trái'):'Cộng với 0: đứng yên',{c:13,m:dir>0?'#1565c0':'#c62828'});return s},
 so:v=>{const s_=v.p?-v.b:v.b;return [['Phép tính',v.p?'a − b = a + (−b)':'a + b'],['Số bước nhảy',String(Math.abs(s_))],['Hướng',s_>0?'sang phải':s_<0?'sang trái':'–'],['Kết quả',f(v.a+s_)]]}});

/* ===== Bài 23. Phân số trực quan ===== */
S.them({id:'t6_phanso',mon:'Toán',lop:[6],bai:'Bài 23',ten:'Phân số trên hình tròn và băng giấy',mota:'Kéo tử a và mẫu b: mỗi đơn vị (hình tròn, băng giấy) được chia thành b phần bằng nhau và tô a phần. Khi a > b phân số lớn hơn 1 và cần nhiều hơn một đơn vị.',kt:[640,360],
 tham:{a:{min:0,max:12,buoc:1,mac:3,ten:'Tử a'},b:{min:1,max:12,buoc:1,mac:4,ten:'Mẫu b'}},
 ve:(v,st,t,K)=>{const n=Math.max(1,Math.ceil(v.a/v.b));let s=ps(50,105,v.a,v.b,{c:26,m:'#c62828'});
  const r=Math.min(62,(530/n)/2-6),dx=530/n;for(let u=0;u<n;u++){const cx=100+dx*u+dx/2,cy=110,to=Math.max(0,Math.min(v.b,v.a-u*v.b));
   for(let i=0;i<v.b;i++){const a0=-Math.PI/2+i*2*Math.PI/v.b,a1=a0+2*Math.PI/v.b;s+=quat(cx,cy,r,a0,a1,{f:i<to?'#ef9a9a':'#fff',m:'#455a64',w:1.2})}}
  const X=100,W=520,du=W/n,Y=230,Hh=44;for(let u=0;u<n;u++){for(let i=0;i<v.b;i++){const k=u*v.b+i;s+=K.hcn(X+u*du+i*du/v.b,Y,du/v.b,Hh,{f:k<v.a?'#90caf9':'#fff',m:'#455a64',w:1})}s+=K.hcn(X+u*du,Y,du,Hh,{m:'#000',w:2.2})}
  s+=K.chu(50,258,'Băng giấy',{c:12,m:'#666'});const ga=Math.floor(v.a/v.b),du_=v.a%v.b;
  s+=K.chu(320,320,v.a+' phần, mỗi phần bằng 1/'+v.b+' đơn vị'+(v.a>v.b&&du_?' → hỗn số '+ga+' và '+du_+'/'+v.b:v.a>0&&du_===0?' → bằng số nguyên '+ga:''),{c:14,dam:1});return s},
 so:v=>{const g=gcd(v.a,v.b)||1;return [['Phân số',v.a+'/'+v.b],['Giá trị',f(v.a/v.b,3)],['So với 1',v.a<v.b?'nhỏ hơn 1':v.a>v.b?'lớn hơn 1':'bằng 1'],['Tối giản',v.a===0?'0':v.b/g===1?String(v.a/g):(v.a/g)+'/'+(v.b/g)]]}});

/* ===== Bài 23. Phân số bằng nhau ===== */
const bang=(s,X,Y,W,H,tu,mau,mauT)=>{for(let i=0;i<mau;i++)s.v+=K.hcn(X+i*W/mau,Y,W/mau,H,{f:i<tu?mauT:'#fff',m:'#455a64',w:1});s.v+=K.hcn(X,Y,W,H,{m:'#000',w:2})};
S.them({id:'t6_psbang',mon:'Toán',lop:[6],bai:'Bài 23',ten:'Phân số bằng nhau',mota:'Nhân cả tử và mẫu với cùng số k: băng giấy được chia nhỏ hơn nhưng phần tô vẫn dài bằng nhau. Chia cả tử và mẫu cho ƯCLN được phân số tối giản. a/b = c/d khi a · d = b · c.',kt:[640,330],
 tham:{a:{min:1,max:7,buoc:1,mac:4,ten:'Tử a'},b:{min:2,max:8,buoc:1,mac:6,ten:'Mẫu b'},k:{min:1,max:5,buoc:1,mac:2,ten:'Nhân với k'}},
 khiDoi:v=>{if(v.a>=v.b)v.a=v.b-1},
 ve:(v,st,t,K)=>{const a=Math.min(v.a,v.b-1),g=gcd(a,v.b),X=110,W=500,o={v:''};
  bang(o,X,40,W,44,a,v.b,'#90caf9');bang(o,X,140,W,44,a*v.k,v.b*v.k,'#a5d6a7');bang(o,X,240,W,44,a/g,v.b/g,'#ffcc80');let s=o.v;
  s+=ps(55,62,a,v.b,{c:20,m:'#1565c0'})+ps(55,162,a*v.k,v.b*v.k,{c:20,m:'#2e7d32'})+ps(55,262,a/g,v.b/g,{c:20,m:'#e65100'});
  const xe=X+W*a/v.b;[30,130,230].forEach(y=>{s+=K.duong(xe,y,xe,y+62,{m:'#c62828',w:2,d:1})});
  s+=K.chu(X,124,'Nhân cả tử và mẫu của '+a+'/'+v.b+' với '+v.k,{a:'start',c:12,m:'#2e7d32'})+K.chu(X,224,'Rút gọn '+a+'/'+v.b+': chia cả tử và mẫu cho ƯCLN('+a+', '+v.b+') = '+g+' → phân số tối giản',{a:'start',c:12,m:'#e65100'});
  s+=K.chu(320,318,a+'/'+v.b+' = '+(a*v.k)+'/'+(v.b*v.k)+' = '+(a/g)+'/'+(v.b/g),{c:15,dam:1});return s},
 so:v=>{const a=Math.min(v.a,v.b-1);return [['a · (b·k)',String(a*v.b*v.k)],['b · (a·k)',String(v.b*a*v.k)],['ƯCLN(a, b)',String(gcd(a,v.b))],['Giá trị',f(a/v.b,4)]]}});

/* ===== Bài 24. So sánh phân số bằng quy đồng ===== */
S.them({id:'t6_sosanhps',mon:'Toán',lop:[6],bai:'Bài 24',ten:'So sánh hai phân số',mota:'Kéo a/b và c/d: hai băng giấy được chia nhỏ theo mẫu chung (BCNN của hai mẫu, nét mảnh). Sau khi quy đồng, phân số nào có tử lớn hơn thì lớn hơn – phần tô dài hơn.',kt:[640,330],
 tham:{a:{min:1,max:9,buoc:1,mac:3,ten:'a'},b:{min:2,max:10,buoc:1,mac:4,ten:'b'},c:{min:1,max:9,buoc:1,mac:5,ten:'c'},d:{min:2,max:10,buoc:1,mac:6,ten:'d'}},
 khiDoi:v=>{if(v.a>v.b)v.a=v.b;if(v.c>v.d)v.c=v.d},
 ve:(v,st,t,K)=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),m=lcm(v.b,v.d),X=110,W=500;let s='';
  const ve1=(Y,tu,mau,mT)=>{s+=K.hcn(X,Y,W*tu/mau,46,{f:mT,m:'none'});for(let i=1;i<m;i++)s+=K.duong(X+i*W/m,Y+30,X+i*W/m,Y+46,{m:'#90a4ae',w:0.8});for(let i=1;i<mau;i++)s+=K.duong(X+i*W/mau,Y,X+i*W/mau,Y+46,{m:'#263238',w:1.6});s+=K.hcn(X,Y,W,46,{m:'#000',w:2})};
  ve1(50,a,v.b,'#90caf9');ve1(160,c,v.d,'#a5d6a7');
  s+=ps(55,72,a,v.b,{c:20,m:'#1565c0'})+ps(55,182,c,v.d,{c:20,m:'#2e7d32'});
  s+=K.chu(X,124,'= '+(a*m/v.b)+'/'+m,{a:'start',c:14,m:'#1565c0',dam:1})+K.chu(X,234,'= '+(c*m/v.d)+'/'+m,{a:'start',c:14,m:'#2e7d32',dam:1});
  s+=K.duong(X+W*a/v.b,40,X+W*a/v.b,106,{m:'#1565c0',w:2,d:1})+K.duong(X+W*c/v.d,150,X+W*c/v.d,216,{m:'#2e7d32',w:2,d:1});
  const L=a*m/v.b,R=c*m/v.d,ss=L<R?'<':L>R?'>':'=';s+=K.chu(320,290,a+'/'+v.b+' = '+L+'/'+m+'   '+ss+'   '+R+'/'+m+' = '+c+'/'+v.d,{c:18,dam:1,m:'#6a1b9a'});return s},
 so:v=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),m=lcm(v.b,v.d);return [['Mẫu chung',String(m)],['a/b',(a*m/v.b)+'/'+m],['c/d',(c*m/v.d)+'/'+m],['Kết luận',a*v.d<c*v.b?a+'/'+v.b+' < '+c+'/'+v.d:a*v.d>c*v.b?a+'/'+v.b+' > '+c+'/'+v.d:a+'/'+v.b+' = '+c+'/'+v.d]]}});

/* ===== Bài 26. Nhân phân số bằng mô hình diện tích ===== */
S.them({id:'t6_nhanps',mon:'Toán',lop:[6],bai:'Bài 26',ten:'Nhân phân số bằng mô hình diện tích',mota:'Hình vuông cạnh 1 được chia b cột (tô a cột xanh) và d hàng (tô c hàng vàng). Phần tô chồng nhau gồm a · c ô trong b · d ô bằng nhau, nên a/b · c/d = (a · c)/(b · d).',kt:[640,400],
 tham:{a:{min:1,max:9,buoc:1,mac:2,ten:'a'},b:{min:1,max:10,buoc:1,mac:3,ten:'b'},c:{min:1,max:9,buoc:1,mac:3,ten:'c'},d:{min:1,max:10,buoc:1,mac:4,ten:'d'}},
 khiDoi:v=>{if(v.a>v.b)v.a=v.b;if(v.c>v.d)v.c=v.d},
 ve:(v,st,t,K)=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),X=40,Y=50,L=320;let s=K.chu(X+L/2,36,'Hình vuông có diện tích 1',{c:13,m:'#555'});
  s+=K.hcn(X,Y,L*a/v.b,L,{f:'#64b5f6',m:'none'})+`<rect x="${X}" y="${Y}" width="${L}" height="${(L*c/v.d).toFixed(1)}" fill="#ffd54f" fill-opacity=".6"/>`;
  s+=K.hcn(X,Y,L*a/v.b,L*c/v.d,{m:'#6a1b9a',w:3});
  for(let i=1;i<v.b;i++)s+=K.duong(X+i*L/v.b,Y,X+i*L/v.b,Y+L,{m:'#263238',w:1.4});for(let j=1;j<v.d;j++)s+=K.duong(X,Y+j*L/v.d,X+L,Y+j*L/v.d,{m:'#263238',w:1,d:1});
  s+=K.hcn(X,Y,L,L,{m:'#000',w:2.2})+K.chu(X+L*a/v.b/2,Y+L+20,a+'/'+v.b,{c:14,dam:1,m:'#1565c0'})+K.chu(X-8,Y+L*c/v.d/2+5,c+'/'+v.d,{c:14,dam:1,m:'#ef6c00',a:'end'});
  const P=390;s+=K.chu(P,90,'Cột xanh: '+a+'/'+v.b,{a:'start',c:15,m:'#1565c0',dam:1})+K.chu(P,118,'Hàng vàng: '+c+'/'+v.d,{a:'start',c:15,m:'#ef6c00',dam:1});
  s+=K.chu(P,160,'Phần chồng nhau:',{a:'start',c:14})+K.chu(P,184,(a*c)+' ô trong '+(v.b*v.d)+' ô',{a:'start',c:15,dam:1,m:'#6a1b9a'});
  s+=ps(P+20,236,a,v.b,{c:20})+K.chu(P+50,248,'·',{c:24,dam:1})+ps(P+80,236,c,v.d,{c:20})+K.chu(P+112,248,'=',{c:20})+ps(P+150,236,a*c,v.b*v.d,{c:20,m:'#6a1b9a'});
  const g=gcd(a*c,v.b*v.d);if(g>1)s+=K.chu(P+190,248,'= '+(a*c/g)+'/'+(v.b*v.d/g),{a:'start',c:16,dam:1,m:'#6a1b9a'});return s},
 so:v=>{const a=Math.min(v.a,v.b),c=Math.min(v.c,v.d),g=gcd(a*c,v.b*v.d);return [['Số ô chồng nhau',String(a*c)],['Tổng số ô',String(v.b*v.d)],['Tích',(a*c)+'/'+(v.b*v.d)+(g>1?' = '+(a*c/g)+'/'+(v.b*v.d/g):'')],['Giá trị',f(a*c/(v.b*v.d),4)]]}});

/* ===== Bài 26. Chia phân số: đo bằng phần c/d ===== */
S.them({id:'t6_chiaps',mon:'Toán',lop:[6],bai:'Bài 26',ten:'Chia phân số: a/b chứa bao nhiêu lần c/d',mota:'Băng trên dài a/b đơn vị; đặt liên tiếp các đoạn dài c/d bên dưới. Số đoạn đặt được (kể cả phần lẻ) là thương a/b : c/d = a/b · d/c.',kt:[640,300],
 tham:{a:{min:1,max:12,buoc:1,mac:3,ten:'a'},b:{min:1,max:6,buoc:1,mac:2,ten:'b'},c:{min:1,max:6,buoc:1,mac:1,ten:'c'},d:{min:1,max:6,buoc:1,mac:4,ten:'d'}},
 ve:(v,st,t,K)=>{const p=v.a/v.b,q=v.c/v.d,n=Math.floor(p/q+1e-9),du=p/q-n,M=Math.max(1,Math.ceil((du>1e-9?(n+1)*q:Math.max(p,q))-1e-9)),X=40,W=560,px=x=>X+x/M*W;let s='';
  s+=K.mui(X-6,190,X+W+16,190,'#000',1.4);for(let u=0;u<=M;u++)s+=K.duong(px(u),184,px(u),196,{w:1.6})+K.chu(px(u),212,String(u),{c:12,dam:1});
  s+=K.hcn(X,60,px(p)-X,40,{f:'#90caf9',m:'#1565c0',w:2})+K.chu(X+4,52,'a/b = '+v.a+'/'+v.b,{a:'start',c:14,dam:1,m:'#1565c0'});
  for(let i=0;i<n;i++){const x0=px(i*q),x1=px((i+1)*q);s+=K.hcn(x0,120,x1-x0,40,{f:i%2?'#ffcc80':'#ffe0b2',m:'#e65100',w:1.4});if(x1-x0>=18)s+=K.chu((x0+x1)/2,145,String(i+1),{c:12,dam:1})}
  if(du>1e-9){const x0=px(n*q),x1=px((n+1)*q);s+=`<rect x="${x0.toFixed(1)}" y="120" width="${(x1-x0).toFixed(1)}" height="40" fill="none" stroke="#e65100" stroke-dasharray="4 3"/>`+K.hcn(x0,120,px(p)-x0,40,{f:'#ffcc80',m:'none'})}
  s+=K.duong(px(p),56,px(p),170,{m:'#c62828',w:1.6,d:1});
  const g=gcd(v.a*v.d,v.b*v.c);s+=K.chu(320,250,v.a+'/'+v.b+' : '+v.c+'/'+v.d+' = '+v.a+'/'+v.b+' · '+v.d+'/'+v.c+' = '+(v.a*v.d)+'/'+(v.b*v.c)+(g>1?' = '+(v.a*v.d/g)+(v.b*v.c/g===1?'':'/'+(v.b*v.c/g)):''),{c:17,dam:1,m:'#6a1b9a'});
  s+=K.chu(320,280,'Đặt được '+n+' đoạn c/d = '+v.c+'/'+v.d+(du>1e-9?' và thêm '+f(du,3)+' đoạn nữa':''),{c:13,m:'#e65100'});return s},
 so:v=>{const g=gcd(v.a*v.d,v.b*v.c);return [['Phân số nghịch đảo của c/d',v.d+'/'+v.c],['Thương',(v.a*v.d/g)+(v.b*v.c/g===1?'':'/'+(v.b*v.c/g))],['Giá trị thương',f(v.a*v.d/(v.b*v.c),3)],['Kiểm tra: thương · c/d',(()=>{const g2=gcd(v.a,v.b);return (v.a/g2)+(v.b/g2===1?'':'/'+(v.b/g2))+' = a/b'})()]]}});

/* ===== Bài 28. Số thập phân trên tia số (phóng to) ===== */
S.them({id:'t6_stp',mon:'Toán',lop:[6],bai:'Bài 28',ten:'Số thập phân trên tia số',mota:'Kéo điểm x trên tia số 0–10 (hoặc thanh trượt). Đoạn chứa x được phóng to 10 lần để đọc chữ số hàng phần mười, rồi phóng to tiếp để đọc hàng phần trăm.',kt:[640,360],
 tham:{x:{min:0,max:10,buoc:0.01,mac:3.47,ten:'x'}},
 ve:(v,st,t,K)=>{const n=Math.round(v.x*100),X=40,W=560;let s='';const u0=Math.min(Math.floor(n/100),9),t0=Math.min(Math.floor(n/10),99);
  const tia=(Y,lo,buoc,nhan)=>{s+=K.mui(X-14,Y,X+W+18,Y,'#000',1.4);for(let i=0;i<=10;i++){const x=X+i*W/10;s+=K.duong(x,Y-7,x,Y+7,{w:1.4})+K.chu(x,Y+22,nhan(lo+i*buoc),{c:12})}};
  tia(60,0,100,q=>f(q/100));tia(180,u0*100,10,q=>f(q/100,2));tia(300,t0*10,1,q=>f(q/100,2));
  const pxA=X+n/1000*W,pxB=X+(n-u0*100)/100*W,pxC=X+(n-t0*10)/10*W;
  s+=K.hcn(X+u0*W/10,52,W/10,16,{f:'#fff59d',m:'#f9a825',w:1})+K.duong(X+u0*W/10,68,X,170,{m:'#f9a825',d:1})+K.duong(X+(u0+1)*W/10,68,X+W,170,{m:'#f9a825',d:1});
  const tb=t0-u0*10;s+=K.hcn(X+tb*W/10,172,W/10,16,{f:'#c5e1a5',m:'#7cb342',w:1})+K.duong(X+tb*W/10,188,X,290,{m:'#7cb342',d:1})+K.duong(X+(tb+1)*W/10,188,X+W,290,{m:'#7cb342',d:1});
  [[pxA,60],[pxB,180],[pxC,300]].forEach(([x,y])=>{s+=K.tron(x,y,6,{f:'#e53935',m:'#e53935'})});
  s+=K.chu(pxA,40,'x = '+f(n/100,2),{c:13,dam:1,m:'#c62828'});s+=K.chu(320,350,'x = '+f(n/100,2)+' = '+n+'/100',{c:15,dam:1});return s},
 diem:[{id:'x',vitri:v=>[40+v.x*56,60],keo:(v,st,x)=>{v.x=kep(Math.round((x-40)/56*100)/100,0,10)}}],
 so:v=>{const n=Math.round(v.x*100);return [['Phần nguyên',String(Math.floor(n/100))],['Hàng phần mười',String(Math.floor(n/10)%10)],['Hàng phần trăm',String(n%10)],['Phân số thập phân',n+'/100']]}});

/* ===== Bài 30. Làm tròn số thập phân ===== */
const HANG=['đơn vị','phần mười','phần trăm'];
const fx=(x,d)=>x.toFixed(d).replace('.',',');
S.them({id:'t6_lamtron',mon:'Toán',lop:[6],bai:'Bài 30',ten:'Làm tròn số thập phân',mota:'Chọn x và hàng làm tròn. x nằm giữa hai số tròn liền nhau; nếu chữ số ngay sau hàng làm tròn nhỏ hơn 5 thì giữ nguyên (lấy số bên trái), nếu lớn hơn hoặc bằng 5 thì cộng thêm 1 vào hàng làm tròn (lấy số bên phải).',kt:[640,250],
 tham:{x:{min:0,max:20,buoc:0.001,mac:7.364,ten:'x'},h:{min:0,max:2,buoc:1,mac:1,ten:'Hàng (0: đơn vị, 1: phần mười, 2: phần trăm)'}},
 ve:(v,st,t,K)=>{const n=Math.round(v.x*1000),sc=Math.pow(10,3-v.h),lo=Math.floor(n/sc)*sc,hi=lo+sc,cs=Math.floor((n-lo)/(sc/10)),kq=cs>=5?hi:lo,X=60,W=520,px=q=>X+(q-lo)/sc*W,Y=120,dv=v.h;let s='';
  s+=K.duong(X-20,Y,X+W+20,Y,{w:1.6});for(let i=0;i<=10;i++){const x=X+i*W/10;s+=K.duong(x,Y-(i%5?6:12),x,Y+(i%5?6:12),{w:i%10?1:2})}
  s+=K.chu(X,Y+34,fx(lo/1000,dv),{c:15,dam:1,m:kq===lo?'#2e7d32':'#455a64'})+K.chu(X+W,Y+34,fx(hi/1000,dv),{c:15,dam:1,m:kq===hi?'#2e7d32':'#455a64'})+K.chu(X+W/2,Y+34,'điểm giữa '+fx((lo+sc/2)/1000,dv+1),{c:11,m:'#888'});
  s+=K.duong(X+W/2,Y-30,X+W/2,Y+16,{m:'#9e9e9e',d:1});
  const xx=px(n);s+=K.tron(xx,Y,7,{f:'#e53935',m:'#e53935'})+K.chu(xx,Y-40,'x = '+fx(n/1000,3),{c:14,dam:1,m:'#c62828'});
  if(Math.abs(px(kq)-xx)>8)s+=K.mui(xx,Y-16,px(kq)+(px(kq)>xx?-4:4),Y-16,'#2e7d32',2);
  s+=K.chu(320,30,'Làm tròn đến hàng '+HANG[v.h]+': chữ số ngay sau là '+cs+(cs>=5?' ≥ 5 → cộng 1':' < 5 → giữ nguyên'),{c:14,dam:1});
  s+=K.chu(320,220,'x ≈ '+fx(kq/1000,dv),{c:20,dam:1,m:'#2e7d32'});return s},
 diem:[{id:'x',vitri:v=>{const n=Math.round(v.x*1000),sc=Math.pow(10,3-v.h),lo=Math.floor(n/sc)*sc;return [60+(n-lo)/sc*520,120]},keo:(v,st,x)=>{const n=Math.round(v.x*1000),sc=Math.pow(10,3-v.h),lo=Math.floor(n/sc)*sc;v.x=kep(Math.round(lo+kep((x-60)/520,0,0.999)*sc)/1000,0,20)}}],
 so:v=>{const n=Math.round(v.x*1000),sc=Math.pow(10,3-v.h),lo=Math.floor(n/sc)*sc,cs=Math.floor((n-lo)/(sc/10)),kq=cs>=5?lo+sc:lo;return [['x',fx(n/1000,3)],['Hàng làm tròn',HANG[v.h]],['Chữ số ngay sau',String(cs)],['Kết quả',fx(kq/1000,v.h)],['Sai lệch |x − kq|',f(Math.abs(n-kq)/1000,3)]]}});

/* ===== Bài 20. Chu vi, diện tích trên lưới ô vuông 1 cm ===== */
const LUOI=(K,o={})=>{let s='';const X=30,Y=30,c=30;for(let i=0;i<=18;i++)s+=K.duong(X+i*c,Y,X+i*c,Y+11*c,{m:'#e0e0e0',w:1});for(let j=0;j<=11;j++)s+=K.duong(X,Y+j*c,X+18*c,Y+j*c,{m:'#e0e0e0',w:1});return s+K.hcn(X+18*c-62,Y+11*c+8,30,30,{f:'#fff59d',m:'#9e9e9e',w:1})+K.chu(X+18*c-26,Y+11*c+28,'= 1 cm²',{a:'start',c:11,m:'#555'})};
const G=(x,y)=>[30+x*30,30+y*30];const GP=pts=>pts.map(p=>G(p[0],p[1]));
S.them({id:'t6_hcn',mon:'Toán',lop:[6],bai:'Bài 20',ten:'Chu vi, diện tích hình chữ nhật, hình vuông',mota:'Kéo đỉnh C (hoặc thanh trượt) để đổi chiều dài a và chiều rộng b (mỗi ô 1 cm). Đếm số ô vuông 1 cm² bên trong: S = a · b; chu vi C = 2 · (a + b). Khi a = b ta được hình vuông: S = a², C = 4a.',kt:[640,400],
 tham:{a:{min:1,max:15,buoc:1,mac:7,ten:'Chiều dài a',dv:'cm'},b:{min:1,max:9,buoc:1,mac:4,ten:'Chiều rộng b',dv:'cm'}},
 ve:(v,st,t,K)=>{let s=LUOI(K);const x0=2,y0=10;for(let i=0;i<v.a;i++)for(let j=0;j<v.b;j++){const [x,y]=G(x0+i,y0-1-j);s+=K.hcn(x+2,y+2,26,26,{f:'#fff59d',m:'none'})}
  const P=GP([[x0,y0],[x0+v.a,y0],[x0+v.a,y0-v.b],[x0,y0-v.b]]);s+=K.da(P,{m:'#1565c0',w:3});
  [['A',P[0],-12,16],['B',P[1],10,16],['C',P[2],12,-6],['D',P[3],-12,-6]].forEach(([n,p,dx,dy])=>{s+=K.chu(p[0]+dx,p[1]+dy,n,{c:14,dam:1,ng:1})});
  s+=K.chu((P[0][0]+P[1][0])/2,P[0][1]+20,'a = '+v.a+' cm',{c:13,dam:1,m:'#1565c0'})+K.chu(P[1][0]+10,(P[1][1]+P[2][1])/2+4,'b = '+v.b+' cm',{a:'start',c:13,dam:1,m:'#1565c0'});
  s+=K.chu(320,20,v.a===v.b?'Hình vuông cạnh '+v.a+' cm':'Hình chữ nhật '+v.a+' cm × '+v.b+' cm',{c:14,dam:1});return s},
 diem:[{id:'C',vitri:v=>G(2+v.a,10-v.b),keo:(v,st,x,y)=>{v.a=Math.round((x-30)/30)-2;v.b=10-Math.round((y-30)/30)}}],
 so:v=>[['Số ô 1 cm²',String(v.a*v.b)],['Diện tích S = a · b',v.a*v.b+' cm²'],['Chu vi C = 2(a + b)',2*(v.a+v.b)+' cm'],['Loại hình',v.a===v.b?'Hình vuông':'Hình chữ nhật']]});

S.them({id:'t6_hbh',mon:'Toán',lop:[6],bai:'Bài 20',ten:'Diện tích hình bình hành',mota:'Kéo đỉnh D sang trái, phải để làm nghiêng hình bình hành (giữ nguyên đáy a và chiều cao h): diện tích không đổi, S = a · h, vì cắt tam giác bên trái ghép sang phải được hình chữ nhật a × h (nét đứt). Chu vi thay đổi vì cạnh bên thay đổi.',kt:[640,400],
 tham:{a:{min:2,max:9,buoc:1,mac:6,ten:'Đáy a',dv:'cm'},h:{min:1,max:9,buoc:1,mac:4,ten:'Chiều cao h',dv:'cm'},s:{min:-2,max:6,buoc:1,mac:3,ten:'Độ lệch đỉnh D',dv:'cm'}},
 ve:(v,st,t,K)=>{let s=LUOI(K);const x0=2,y0=10;const P=GP([[x0,y0],[x0+v.a,y0],[x0+v.s+v.a,y0-v.h],[x0+v.s,y0-v.h]]);
  s+=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#64b5f6" fill-opacity=".4" stroke="#1565c0" stroke-width="3"/>`;const R=GP([[x0+v.s,y0],[x0+v.s+v.a,y0],[x0+v.s+v.a,y0-v.h],[x0+v.s,y0-v.h]]);s+=`<polygon points="${R.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#e65100" stroke-width="2" stroke-dasharray="6 4"/>`;
  const Hh=G(x0+v.s,y0);s+=K.duong(P[3][0],P[3][1],Hh[0],Hh[1],{m:'#c62828',w:2,d:1})+K.hcn(Hh[0],Hh[1]-8,8,8,{m:'#c62828',w:1})+K.chu(Hh[0]+(v.s<1?8:-6),(Hh[1]+P[3][1])/2+4,'h = '+v.h+' cm',{a:v.s<1?'start':'end',c:13,dam:1,m:'#c62828'});
  [['A',P[0],-12,16],['B',P[1],10,16],['C',P[2],12,-6],['D',P[3],-6,-8]].forEach(([n,p,dx,dy])=>{s+=K.chu(p[0]+dx,p[1]+dy,n,{c:14,dam:1,ng:1})});
  s+=K.chu((P[0][0]+P[1][0])/2,P[0][1]+22,'a = '+v.a+' cm',{c:13,dam:1,m:'#1565c0'});const bc=Math.hypot(v.s,v.h);
  s+=K.chu(320,20,'S = a · h = '+v.a+' · '+v.h+' = '+v.a*v.h+' cm²',{c:15,dam:1});return s},
 diem:[{id:'D',vitri:v=>G(2+v.s,10-v.h),keo:(v,st,x,y)=>{v.s=Math.round((x-30)/30)-2;v.h=10-Math.round((y-30)/30)}}],
 so:v=>{const bc=Math.hypot(v.s,v.h);return [['Diện tích S = a · h',v.a*v.h+' cm²'],['Cạnh bên AD',f(bc,2)+' cm'],['Chu vi 2(a + AD)',f(2*(v.a+bc),2)+' cm'],['Hình chữ nhật cùng đáy, cao',v.a*v.h+' cm²']]}});

S.them({id:'t6_thoi',mon:'Toán',lop:[6],bai:'Bài 20',ten:'Diện tích hình thoi theo hai đường chéo',mota:'Kéo hai đỉnh để đổi độ dài hai đường chéo m, n. Hình thoi chiếm đúng một nửa hình chữ nhật m × n bao quanh (nét đứt) nên S = m · n : 2; chu vi bằng 4 lần cạnh.',kt:[640,400],
 tham:{m:{min:2,max:16,buoc:2,mac:10,ten:'Đường chéo m',dv:'cm'},n:{min:2,max:10,buoc:2,mac:6,ten:'Đường chéo n',dv:'cm'}},
 ve:(v,st,t,K)=>{let s=LUOI(K);const cx=9,cy=6;const P=GP([[cx-v.m/2,cy],[cx,cy-v.n/2],[cx+v.m/2,cy],[cx,cy+v.n/2]]);const R=GP([[cx-v.m/2,cy-v.n/2],[cx+v.m/2,cy-v.n/2],[cx+v.m/2,cy+v.n/2],[cx-v.m/2,cy+v.n/2]]);
  s+=`<polygon points="${R.map(p=>p.join(',')).join(' ')}" fill="#ffe082" fill-opacity=".25" stroke="#e65100" stroke-width="2" stroke-dasharray="6 4"/><polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#66bb6a" fill-opacity=".35" stroke="#2e7d32" stroke-width="3"/>`;
  s+=K.duong(P[0][0],P[0][1],P[2][0],P[2][1],{m:'#1565c0',w:2})+K.duong(P[1][0],P[1][1],P[3][0],P[3][1],{m:'#c62828',w:2});
  const O=G(cx,cy);s+=K.chu(O[0]+(v.m/2)*15,O[1]-6,'m = '+v.m,{c:13,dam:1,m:'#1565c0'})+K.chu(O[0]+8,O[1]-(v.n/2)*15+4,'n = '+v.n,{a:'start',c:13,dam:1,m:'#c62828'});
  s+=K.chu(320,20,'S = m · n : 2 = '+v.m+' · '+v.n+' : 2 = '+v.m*v.n/2+' cm²',{c:15,dam:1});return s},
 diem:[{id:'C',vitri:v=>G(9+v.m/2,6),keo:(v,st,x)=>{v.m=Math.round(((x-30)/30-9)*2/2)*2}},{id:'B',vitri:v=>G(9,6-v.n/2),keo:(v,st,x,y)=>{v.n=Math.round((6-(y-30)/30))*2}}],
 so:v=>{const c=Math.hypot(v.m/2,v.n/2);return [['Diện tích S = m·n : 2',f(v.m*v.n/2)+' cm²'],['Hình chữ nhật bao quanh',v.m*v.n+' cm²'],['Cạnh hình thoi',f(c,2)+' cm'],['Chu vi = 4 · cạnh',f(4*c,2)+' cm']]}});

const TG=v=>{const b=kep(v.b,1,Math.min(7,v.a-1,17-v.a)),sl=kep(v.s,-1,16-v.a-b);return {b,s:sl}};
S.them({id:'t6_thang',mon:'Toán',lop:[6],bai:'Bài 20',ten:'Diện tích hình thang',mota:'Kéo hai đỉnh D, C của đáy nhỏ để đổi đáy b, chiều cao h và độ lệch. Ghép thêm một hình thang giống hệt (quay ngược, nét đứt) được hình bình hành đáy (a + b), cao h, nên S = (a + b) · h : 2.',kt:[640,400],
 tham:{a:{min:2,max:10,buoc:1,mac:8,ten:'Đáy lớn a',dv:'cm'},b:{min:1,max:7,buoc:1,mac:4,ten:'Đáy nhỏ b',dv:'cm'},h:{min:1,max:9,buoc:1,mac:5,ten:'Chiều cao h',dv:'cm'},s:{min:-1,max:6,buoc:1,mac:1,ten:'Độ lệch đỉnh D',dv:'cm'}},
 khiDoi:v=>{const q=TG(v);v.b=q.b;v.s=q.s},
 ve:(v,st,t,K)=>{let s=LUOI(K);const x0=1,y0=10,{b,s:sl}=TG(v);const P=GP([[x0,y0],[x0+v.a,y0],[x0+sl+b,y0-v.h],[x0+sl,y0-v.h]]);
  const ghep=GP([[x0+sl+b,y0-v.h],[x0+sl+b+v.a,y0-v.h],[x0+v.a+b,y0],[x0+v.a,y0]]);s+=`<polygon points="${ghep.map(p=>p.join(',')).join(' ')}" fill="#ffb74d" fill-opacity=".2" stroke="#e65100" stroke-width="1.8" stroke-dasharray="6 4"/>`;
  s+=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#ba68c8" fill-opacity=".35" stroke="#6a1b9a" stroke-width="3"/>`;const Hh=G(x0+sl,y0);s+=K.duong(P[3][0],P[3][1],Hh[0],Hh[1],{m:'#c62828',w:2,d:1})+K.chu(Math.max(Hh[0],P[0][0])+6,(Hh[1]+P[3][1])/2+4,'h = '+v.h+' cm',{a:'start',c:13,dam:1,m:'#c62828'});
  [['A',P[0],-12,16],['B',P[1],0,18],['C',P[2],4,-8],['D',P[3],-6,-8]].forEach(([n,p,dx,dy])=>{s+=K.chu(p[0]+dx,p[1]+dy,n,{c:14,dam:1,ng:1})});
  s+=K.chu((P[0][0]+P[1][0])/2,P[0][1]+20,'a = '+v.a,{c:13,dam:1,m:'#6a1b9a'})+K.chu((P[2][0]+P[3][0])/2,P[3][1]-8,'b = '+b,{c:13,dam:1,m:'#6a1b9a'});
  const T=G(x0+sl+b+v.a/2,y0-v.h);s+=K.chu(T[0],T[1]-8,'a = '+v.a+' (hình quay ngược)',{c:12,m:'#e65100'});
  s+=K.chu(320,20,'S = (a + b) · h : 2 = ('+v.a+' + '+b+') · '+v.h+' : 2 = '+f((v.a+b)*v.h/2)+' cm²',{c:15,dam:1});return s},
 diem:[{id:'D',vitri:v=>{const q=TG(v);return G(1+q.s,10-v.h)},keo:(v,st,x,y)=>{const q=TG(v),xc=q.s+q.b,ns=Math.round((x-30)/30)-1;v.s=ns;v.b=xc-ns;v.h=10-Math.round((y-30)/30);const r=TG(v);v.b=r.b;v.s=r.s}},
  {id:'C',vitri:v=>{const q=TG(v);return G(1+q.s+q.b,10-v.h)},keo:(v,st,x,y)=>{const q=TG(v);v.s=q.s;v.b=Math.round((x-30)/30)-1-q.s;v.h=10-Math.round((y-30)/30);const r=TG(v);v.b=r.b;v.s=r.s}}],
 so:v=>{const {b,s:sl}=TG(v),ad=Math.hypot(sl,v.h),bc=Math.hypot(v.a-sl-b,v.h);return [['Diện tích',f((v.a+b)*v.h/2)+' cm²'],['Hình bình hành ghép',(v.a+b)*v.h+' cm²'],['Cạnh bên AD; BC',f(ad,2)+' cm; '+f(bc,2)+' cm'],['Chu vi',f(v.a+b+ad+bc,2)+' cm']]}});

/* ===== Bài 39. Biểu đồ tranh ===== */
const BT_TEN=['Bóng đá','Cầu lông','Bơi lội','Đá cầu'],BT_M=['#e53935','#1e88e5','#43a047','#fb8c00'];
const hinhNguoi=(x,y,m,nua)=>`<g transform="translate(${x} ${y}) scale(1.4)">`+(nua?`<path d="M0 -15 A6 6 0 0 0 0 -3 Z" fill="${m}"/><path d="M-10 12 Q-10 -2 0 -2 L0 12 Z" fill="${m}"/>`:`<circle cx="0" cy="-9" r="6" fill="${m}"/><path d="M-10 12 Q-10 -2 0 -2 Q10 -2 10 12 Z" fill="${m}"/>`)+'</g>';
S.them({id:'t6_bdtranh',mon:'Toán',lop:[6],bai:'Bài 39',ten:'Biểu đồ tranh',mota:'Kéo số học sinh chọn mỗi môn thể thao và giá trị của một biểu tượng. Mỗi hình người ứng với k học sinh, nửa hình ứng với k : 2 học sinh (khi k = 10); đọc biểu đồ bằng cách đếm biểu tượng rồi nhân với k.',kt:[640,360],
 tham:{n0:{min:0,max:60,buoc:5,mac:35,ten:'Bóng đá'},n1:{min:0,max:60,buoc:5,mac:20,ten:'Cầu lông'},n2:{min:0,max:60,buoc:5,mac:15,ten:'Bơi lội'},n3:{min:0,max:60,buoc:5,mac:30,ten:'Đá cầu'},k:{min:5,max:10,buoc:5,mac:10,ten:'Mỗi biểu tượng',dv:'HS'}},
 ve:(v,st,t,K)=>{let s=K.chu(320,24,'Môn thể thao yêu thích của học sinh khối 6',{c:15,dam:1});const N=[v.n0,v.n1,v.n2,v.n3],X=20,Y=40,Hh=64;
  for(let i=0;i<4;i++){const y=Y+i*Hh;s+=K.hcn(X,y,600,Hh,{m:'#90a4ae',w:1})+K.chu(X+60,y+Hh/2+5,BT_TEN[i],{c:14,dam:1});const q=N[i]/v.k,full=Math.floor(q+1e-9),nua=q-full>1e-9;
   for(let j=0;j<full;j++)s+=hinhNguoi(165+j*37,y+Hh/2-2,BT_M[i],false);if(nua)s+=hinhNguoi(165+full*37,y+Hh/2-2,BT_M[i],true)}
  s+=K.duong(X+120,Y,X+120,Y+4*Hh,{m:'#90a4ae',w:1});s+=hinhNguoi(240,Y+4*Hh+40,'#555',false)+K.chu(260,Y+4*Hh+45,'= '+v.k+' học sinh',{a:'start',c:14,dam:1})+(v.k%2===0?hinhNguoi(420,Y+4*Hh+40,'#555',true)+K.chu(440,Y+4*Hh+45,'= '+f(v.k/2)+' học sinh',{a:'start',c:14,dam:1}):'');return s},
 so:v=>{const N=[v.n0,v.n1,v.n2,v.n3];const r=N.map((n,i)=>[BT_TEN[i],n+' HS ('+f(n/v.k,1)+' biểu tượng)']);const mx=Math.max(...N);r.push(['Tổng',N.reduce((a,b)=>a+b,0)+' HS']);r.push(['Nhiều nhất',mx?BT_TEN.filter((_,i)=>N[i]===mx).join(', '):'–']);return r}});

/* ===== Bài 40. Biểu đồ cột (kéo đỉnh cột) ===== */
const BC_TEN=['6A','6B','6C','6D','6E'];const bcY=(x)=>320-x*5;
S.them({id:'t6_bdcot',mon:'Toán',lop:[6],bai:'Bài 40',ten:'Biểu đồ cột: kéo cột đổi số liệu',mota:'Kéo đỉnh mỗi cột để thay đổi số sách quyên góp của từng lớp; chiều cao cột tỉ lệ với số liệu, đọc giá trị trên trục đứng. Bảng số đo cho biết tổng, lớp nhiều nhất, ít nhất.',kt:[640,380],
 trangthai:()=>({d:[24,32,18,40,28]}),
 ve:(v,st,t,K)=>{let s=K.chu(340,22,'Số sách quyên góp của các lớp khối 6',{c:15,dam:1});
  for(let y=0;y<=50;y+=10)s+=K.duong(70,bcY(y),610,bcY(y),{m:y?'#e0e0e0':'#000',w:y?1:1.6})+K.chu(62,bcY(y)+4,String(y),{a:'end',c:12});
  s+=K.mui(70,330,70,50,'#000',1.6)+K.chu(20,40,'Số sách (quyển)',{a:'start',c:12,dam:1});
  st.d.forEach((x,i)=>{const cx=130+i*100;s+=K.hcn(cx-28,bcY(x),56,x*5,{f:'#42a5f5',m:'#1565c0',w:1.4})+K.chu(cx,bcY(x)-17,String(x),{c:14,dam:1})+K.chu(cx,342,BC_TEN[i],{c:14,dam:1})});
  s+=K.chu(610,365,'Lớp',{a:'end',c:12,dam:1});return s},
 diem:BC_TEN.map((_,i)=>({id:'c'+i,vitri:(v,st)=>[130+i*100,bcY(st.d[i])],keo:(v,st,x,y)=>{st.d[i]=kep(Math.round((320-y)/5),0,50)}})),
 nut:[{ten:'Số liệu ngẫu nhiên',lam:(v,st)=>{st.d=st.d.map(()=>10+Math.floor(Math.random()*41))}}],
 so:(v,st)=>{const D=st.d,mx=Math.max(...D),mn=Math.min(...D),T=D.reduce((a,b)=>a+b,0);return [['Tổng số sách',T+' quyển'],['Nhiều nhất',BC_TEN.filter((_,i)=>D[i]===mx).join(', ')+' ('+mx+')'],['Ít nhất',BC_TEN.filter((_,i)=>D[i]===mn).join(', ')+' ('+mn+')'],['Trung bình mỗi lớp',f(T/5,1)+' quyển']]}});

/* ===== Bài 41. Biểu đồ cột kép ===== */
const CK_TEN=['Toán','Ngữ văn','Tiếng Anh','KHTN'];const ckY=x=>320-x*6;
S.them({id:'t6_cotkep',mon:'Toán',lop:[6],bai:'Bài 41',ten:'Biểu đồ cột kép: so sánh hai lớp',mota:'Kéo đỉnh các cột để đổi số học sinh đạt điểm giỏi từng môn của lớp 6A (xanh) và 6B (cam). Biểu đồ cột kép giúp so sánh hai bộ dữ liệu cùng loại theo từng môn.',kt:[640,380],
 trangthai:()=>({a:[18,12,15,20],b:[14,16,10,22]}),
 ve:(v,st,t,K)=>{let s=K.chu(330,22,'Số học sinh đạt điểm giỏi các môn',{c:15,dam:1});
  for(let y=0;y<=40;y+=5)s+=K.duong(70,ckY(y),610,ckY(y),{m:y?'#e0e0e0':'#000',w:y?1:1.6})+K.chu(62,ckY(y)+4,String(y),{a:'end',c:12});
  s+=K.mui(70,330,70,50,'#000',1.6)+K.chu(20,40,'Số học sinh',{a:'start',c:12,dam:1});
  s+=K.hcn(470,34,14,14,{f:'#42a5f5',m:'#1565c0',w:1})+K.chu(490,46,'Lớp 6A',{a:'start',c:13})+K.hcn(545,34,14,14,{f:'#ffa726',m:'#e65100',w:1})+K.chu(565,46,'Lớp 6B',{a:'start',c:13});
  CK_TEN.forEach((n,i)=>{const cx=150+i*125,A=st.a[i],B=st.b[i];s+=K.hcn(cx-36,ckY(A),36,A*6,{f:'#42a5f5',m:'#1565c0',w:1.2})+K.hcn(cx,ckY(B),36,B*6,{f:'#ffa726',m:'#e65100',w:1.2});
   s+=K.chu(cx-18,ckY(A)-16,String(A),{c:12,dam:1,m:'#0d47a1'})+K.chu(cx+18,ckY(B)-16,String(B),{c:12,dam:1,m:'#bf360c'})+K.chu(cx,342,n,{c:13,dam:1})});return s},
 diem:[...CK_TEN.map((_,i)=>({id:'a'+i,vitri:(v,st)=>[150+i*125-18,ckY(st.a[i])],keo:(v,st,x,y)=>{st.a[i]=kep(Math.round((320-y)/6),0,40)}})),...CK_TEN.map((_,i)=>({id:'b'+i,vitri:(v,st)=>[150+i*125+18,ckY(st.b[i])],keo:(v,st,x,y)=>{st.b[i]=kep(Math.round((320-y)/6),0,40)}}))],
 so:(v,st)=>{const r=CK_TEN.map((n,i)=>{const d=st.a[i]-st.b[i];return [n,d>0?'6A nhiều hơn '+d:d<0?'6B nhiều hơn '+(-d):'bằng nhau']});const TA=st.a.reduce((x,y)=>x+y,0),TB=st.b.reduce((x,y)=>x+y,0);r.push(['Tổng 6A / 6B',TA+' / '+TB]);return r}});

/* ===== Bài 37. Đo góc bằng thước đo góc ===== */
S.them({id:'t6_dogoc',mon:'Toán',lop:[6],bai:'Bài 37',ten:'Đo góc bằng thước đo góc',mota:'Đặt tâm thước trùng đỉnh O, vạch 0° trùng tia Ox; kéo điểm A trên tia Oy để thay đổi góc. Đọc số đo trên vòng chia ngoài (bắt đầu từ 0° ở tia Ox). Góc nhọn < 90°, góc vuông = 90°, góc tù lớn hơn 90° và nhỏ hơn 180°, góc bẹt = 180°.',kt:[620,380],
 tham:{g:{min:0,max:180,buoc:1,mac:50,ten:'Số đo xOy',dv:'°'}},
 ve:(v,st,t,K)=>{const O=[310,320],R=250,pt=(r,d)=>[O[0]+r*Math.cos(d*Math.PI/180),O[1]-r*Math.sin(d*Math.PI/180)];let s='';
  s+=`<path d="M${O[0]-R} ${O[1]} A${R} ${R} 0 0 1 ${O[0]+R} ${O[1]} Z" fill="#fffde7" fill-opacity=".85" stroke="#9e9d24" stroke-width="1.6"/>`+`<path d="M${O[0]-150} ${O[1]} A150 150 0 0 1 ${O[0]+150} ${O[1]}" fill="none" stroke="#c0ca33" stroke-width="1"/>`;
  for(let d=0;d<=180;d++){const L=d%10===0?16:d%5===0?11:6,[x1,y1]=pt(R,d),[x2,y2]=pt(R-L,d);s+=K.duong(x1,y1,x2,y2,{m:'#827717',w:d%10?0.7:1.2})}
  for(let d=0;d<=180;d+=10){const [x,y]=pt(R-30,d),[x2,y2]=pt(R-50,d),e=d%180===0;s+=K.chu(x,y+(e?-6:4),String(d),{c:11,dam:1,m:'#33691e'})+(e?'':K.chu(x2,y2+4,String(180-d),{c:9,m:'#9e9e9e'}))}
  const [ax,ay]=pt(285,v.g);s+=`<path d="M${(O[0]+48).toFixed(1)} ${O[1]} A48 48 0 ${v.g>180?1:0} 0 ${pt(48,v.g)[0].toFixed(1)} ${pt(48,v.g)[1].toFixed(1)}" fill="none" stroke="#e53935" stroke-width="2.5"/>`;
  s+=K.mui(O[0],O[1],O[0]+295,O[1],'#1565c0',2.4)+K.mui(O[0],O[1],ax,ay,'#e53935',2.4)+K.tron(O[0],O[1],4,{f:'#000'});
  s+=K.chu(O[0],O[1]+22,'O',{c:15,dam:1,ng:1})+K.chu(O[0]+292,O[1]+20,'x',{c:15,dam:1,ng:1})+K.chu(ax+(v.g>90?-12:12),ay-4,'y',{c:15,dam:1,ng:1,m:'#c62828'});
  const [lx,ly]=pt(80,v.g/2);s+=K.chu(lx,ly+5,v.g+'°',{c:14,dam:1,m:'#c62828'});
  const loai=v.g===0?'Hai tia trùng nhau':v.g<90?'Góc nhọn':v.g===90?'Góc vuông':v.g<180?'Góc tù':'Góc bẹt';s+=K.chu(310,365,'xÔy = '+v.g+'° → '+loai,{c:16,dam:1});return s},
 diem:[{id:'A',vitri:v=>[310+220*Math.cos(v.g*Math.PI/180),320-220*Math.sin(v.g*Math.PI/180)],keo:(v,st,x,y)=>{let d=Math.atan2(320-y,x-310)*180/Math.PI;if(d<0)d=x>310?0:180;v.g=Math.round(d)}}],
 so:v=>[['Số đo xÔy',v.g+'°'],['Loại góc',v.g===0?'–':v.g<90?'nhọn':v.g===90?'vuông':v.g<180?'tù':'bẹt'],['So với góc vuông',v.g<90?'nhỏ hơn 90°':v.g===90?'bằng 90°':'lớn hơn 90°']]});
})();
;
/* TLGV_SIM – nhóm t7: Toán 7 (Kết nối tri thức) – số hữu tỉ, số thực, thống kê, tỉ lệ, đa thức, xác suất, tam giác, hình khối */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM,KK=S.K;
const gcd=(a,b)=>{a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b){const t=a%b;a=b;b=t}return a};
const am=s=>String(s).replace(/^-/,'−');
const frs=(p,q)=>{p=Math.round(p);q=Math.round(q);if(q===0)return '?';if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?am(p):am(p)+'/'+q};
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';const sup=n=>String(n).split('').map(c=>c==='-'?'⁻':SUP[+c]).join('');
const bien=k=>k===0?'':k===1?'x':'x'+sup(k);
const hang=(c,k,dau)=>{const a=Math.abs(c),cs=(a===1&&k>0)?'':KK.so(a,2);return (dau?(c<0?'− ':'+ '):(c<0?'−':''))+cs+bien(k)};
const dt=arr=>{const n=arr.length-1;let s='',dau=false;arr.forEach((c,i)=>{if(Math.abs(c)<1e-9)return;s+=(dau?' ':'')+hang(c,n-i,dau);dau=true});return s||'0'};
const bac=arr=>{for(let i=0;i<arr.length;i++)if(Math.abs(arr[i])>1e-9)return arr.length-1-i;return -1};
const ps=(K,x,y,tu,mau,o={})=>{const c=o.c||14,w=Math.max(String(tu).length,String(mau).length)*c*0.6+6;return K.chu(x,y-5,tu,{c,m:o.m,dam:o.dam})+K.duong(x-w/2,y,x+w/2,y,{m:o.m||'#000',w:1.2})+K.chu(x,y+c+1,mau,{c,m:o.m,dam:o.dam})};
const fx=(x,d)=>am(x.toFixed(d).replace('.',','));
const C6=['#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa','#00897b'];

/* ===== Bài 1: trục số hữu tỉ – phóng to đoạn giữa hai số nguyên ===== */
S.them({id:'t7_trucso_phongto',mon:'Toán',lop:[7],bai:'Bài 1',ten:'Biểu diễn số hữu tỉ trên trục số (phóng to)',
 mota:'Chọn tử số p và mẫu số q (hoặc kéo điểm ở trục phóng to). Đoạn đơn vị chứa p/q được phóng to và chia thành q phần bằng nhau; điểm p/q nằm ở vạch thứ tương ứng. Mỗi số hữu tỉ được biểu diễn bởi đúng một điểm trên trục số.',kt:[620,300],
 tham:{p:{min:-20,max:20,buoc:1,mac:7,ten:'Tử số p'},q:{min:1,max:10,buoc:1,mac:3,ten:'Mẫu số q'}},
 ve:(v,st,t,K)=>{const p=v.p,q=v.q,r=p/q,n0=Math.floor(r+1e-9);const px=x=>65+(x-(n0-3))*70;let s='';
  const nguyen=p%q===0;s+=K.chu(310,30,nguyen?'Số hữu tỉ '+am(p)+'/'+q+' = '+frs(p,q)+' là số nguyên (đầu mút của đoạn đơn vị)':'Số hữu tỉ '+frs(p,q)+' nằm giữa '+am(n0)+' và '+am(n0+1),{c:16,dam:1});
  s+=K.mui(25,90,605,90,'#000',1.4);for(let x=n0-3;x<=n0+4;x++)s+=K.duong(px(x),84,px(x),96,{w:1.3})+K.chu(px(x),115,am(x),{c:13});
  s+=K.duong(px(n0),90,px(n0+1),90,{m:'#fb8c00',w:6});
  s+=K.duong(px(n0),96,60,214,{m:'#fb8c00',d:1,w:1})+K.duong(px(n0+1),96,580,214,{m:'#fb8c00',d:1,w:1});
  s+=K.tron(px(r),90,5.5,{f:'#e53935',m:'#e53935'});
  s+=K.hcn(50,196,540,48,{f:'#fff8e1',m:'#ffe0b2',r:8})+K.duong(40,220,600,220,{w:2,m:'#fb8c00'});
  for(let k=0;k<=q;k++){const x=60+k*520/q,big=(k===0||k===q);s+=K.duong(x,big?208:212,x,big?232:228,{w:big?2:1.3});
   if(q===1||big&&q>0&&((n0*q+k)%q===0))s+=K.chu(x,262,am((n0*q+k)/q),{c:13,dam:1});else s+=ps(K,x,252,am(n0*q+k),q,{c:12})}
  const xp=60+(p-n0*q)*520/q;s+=K.tron(xp,220,6,{f:'#e53935',m:'#e53935'})+K.chu(xp,186,frs(p,q),{c:15,m:'#e53935',dam:1});
  s+=K.chu(310,292,'Đoạn [ '+am(n0)+' ; '+am(n0+1)+' ] được chia thành '+q+' phần bằng nhau, mỗi phần bằng 1/'+q,{c:12,m:'#555'});return s},
 diem:[{id:'P',vitri:v=>{const n0=Math.floor(v.p/v.q+1e-9);return [60+(v.p-n0*v.q)*520/v.q,220]},keo:(v,st,x)=>{const n0=Math.floor(v.p/v.q+1e-9);let k=Math.round((x-60)/520*v.q);k=Math.max(0,Math.min(v.q,k));v.p=n0*v.q+k}}],
 so:v=>{const r=v.p/v.q,n0=Math.floor(r+1e-9);return [['Số hữu tỉ',am(v.p)+'/'+v.q],['Phân số tối giản',frs(v.p,v.q)],['Số thập phân',KK.so(r,4)],['Nằm giữa',v.p%v.q===0?'là số nguyên':am(n0)+' và '+am(n0+1)],['Số đối',frs(-v.p,v.q)],['Khoảng cách tới 0',frs(Math.abs(v.p),v.q)]]}});

/* ===== Bài 2: cộng hai số hữu tỉ trên trục số ===== */
S.them({id:'t7_cong_trucso',mon:'Toán',lop:[7],bai:'Bài 2',ten:'Cộng hai số hữu tỉ trên trục số',
 mota:'Kéo đầu mũi tên xanh (x) và mũi tên đỏ (y). Từ 0 đi một đoạn x, rồi đi tiếp một đoạn y (sang phải nếu y > 0, sang trái nếu y < 0): điểm đến là x + y. Trừ y chính là cộng với số đối −y.',kt:[620,250],
 tham:{x:{min:-3,max:3,buoc:0.25,mac:1.5,ten:'x'},y:{min:-3,max:3,buoc:0.25,mac:-2.25,ten:'y'}},
 ve:(v,st,t,K)=>{const px=u=>310+u*48,f=u=>frs(Math.round(u*4),4),z=v.x+v.y;let s='';
  s+=K.chu(310,32,'x + y = '+f(v.x)+' + '+(v.y<0?'('+f(v.y)+')':f(v.y))+' = '+f(z),{c:17,dam:1});
  s+=K.mui(12,190,608,190,'#000',1.4);for(let u=-6;u<=6;u+=0.25){const nguyen=Math.abs(u-Math.round(u))<1e-9;s+=K.duong(px(u),nguyen?183:187,px(u),nguyen?197:193,{w:nguyen?1.4:0.8});if(nguyen)s+=K.chu(px(u),214,am(u),{c:12})}
  if(Math.abs(v.x)>1e-9)s+=K.mui(px(0),140,px(v.x),140,'#1e88e5',3);s+=K.chu((px(0)+px(v.x))/2,130,'x = '+f(v.x),{m:'#1e88e5',dam:1});
  if(Math.abs(v.y)>1e-9)s+=K.mui(px(v.x),95,px(z),95,'#e53935',3);s+=K.chu((px(v.x)+px(z))/2,85,'y = '+f(v.y),{m:'#e53935',dam:1});
  s+=K.duong(px(0),140,px(0),190,{d:1,w:1,m:'#1e88e5'})+K.duong(px(v.x),95,px(v.x),190,{d:1,w:1,m:'#999'})+K.duong(px(z),95,px(z),190,{d:1,w:1,m:'#43a047'});
  s+=K.tron(px(z),190,6,{f:'#43a047',m:'#43a047'})+K.chu(Math.max(70,Math.min(550,px(z))),238,'x + y = '+f(z),{m:'#2e7d32',dam:1,c:13});return s},
 diem:[{id:'x',vitri:v=>[310+v.x*48,140],keo:(v,st,x)=>{v.x=(x-310)/48}},{id:'y',vitri:v=>[310+(v.x+v.y)*48,95],keo:(v,st,x)=>{v.y=(x-310)/48-v.x}}],
 so:v=>{const f=u=>frs(Math.round(u*4),4);return [['x',f(v.x)],['y',f(v.y)],['x + y',f(v.x+v.y)],['x − y = x + (−y)',f(v.x-v.y)],['Số đối của y',f(-v.y)]]}});

/* ===== Bài 3: lũy thừa của số hữu tỉ ===== */
S.them({id:'t7_luythua',mon:'Toán',lop:[7],bai:'Bài 3',ten:'Lũy thừa của một số hữu tỉ',
 mota:'Chọn x = p/q và số mũ n. Cột thứ k biểu diễn xᵏ. Quan sát: (p/q)ⁿ = pⁿ/qⁿ; |x| > 1 thì lũy thừa tăng nhanh, |x| < 1 thì dần về 0; x âm thì mũ chẵn cho số dương, mũ lẻ cho số âm.',kt:[620,400],
 tham:{p:{min:-5,max:5,buoc:1,mac:-2,ten:'Tử p'},q:{min:1,max:5,buoc:1,mac:3,ten:'Mẫu q'},n:{min:0,max:6,buoc:1,mac:4,ten:'Số mũ n'}},
 ve:(v,st,t,K)=>{const g0=gcd(v.p,v.q)||1,p=v.p/g0,q=v.q/g0,n=v.n,x=p/q;let s='';const xs=frs(p,q);
  if(p===0&&n===0){s+=K.chu(310,40,'Với x = 0, không xét 0⁰ (lũy thừa bậc 0 chỉ xét khi x ≠ 0)',{c:15,dam:1})}
  else s+=K.chu(310,38,(q===1&&p>=0?xs:'('+xs+')')+sup(n)+' = '+(q===1?'':(p<0?'('+am(p)+')':p)+sup(n)+'/'+q+sup(n)+' = ')+frs(Math.pow(p,n),Math.pow(q,n))+(q===1?'':'  ≈ '+KK.so(Math.pow(x,n),4)),{c:17,dam:1});
  const k0=p===0?1:0;let M=0;for(let k=k0;k<=n;k++)M=Math.max(M,Math.abs(Math.pow(x,k)));if(M===0)M=1;
  const base=210,HH=115,cw=Math.min(70,520/Math.max(1,n+1));s+=K.duong(40,base,600,base,{w:1.4});
  for(let k=0;k<=n;k++){const cx=60+(k+0.5)*(540/(n+1));if(k<k0){s+=K.chu(cx,base+18,'—',{m:'#999'});s+=K.chu(cx,382,'x'+sup(k),{c:14,ng:1});continue}
   const val=Math.pow(x,k),h=val/M*HH,col=val>=0?'#1e88e5':'#e53935',hl=k===n;
   s+=K.hcn(cx-cw*0.35,h>=0?base-h:base,cw*0.7,Math.max(Math.abs(h),0.5),{f:col,m:hl?'#000':col,w:hl?2.2:1});
   s+=K.chu(cx,h>=0?base-h-6:base-h+16,KK.so(val,3),{c:11,dam:hl?1:0});
   s+=K.chu(cx,382,'x'+sup(k),{c:14,ng:1,dam:hl?1:0})+K.chu(cx,362,frs(Math.pow(p,k),Math.pow(q,k)),{c:11,m:'#555'})}
  s+=K.chu(40,64,'Xanh: dương; đỏ: âm; viền đậm: xⁿ (chiều cao cột theo tỉ lệ)',{a:'start',c:11,m:'#555'});return s},
 so:v=>{const x=v.p/v.q,ok=!(v.p===0&&v.n===0);return [['x',frs(v.p,v.q)],['xⁿ',ok?frs(Math.pow(v.p,v.n),Math.pow(v.q,v.n)):'không xét'],['xⁿ (thập phân)',ok?KK.so(Math.pow(x,v.n),5):'–'],['Dấu của xⁿ',!ok?'–':v.p===0?'bằng 0':(v.p<0&&v.n%2===1)?'âm (x âm, n lẻ)':'dương'],['|x|',KK.so(Math.abs(x),4)]]}});

S.them({id:'t7_quytac_luythua',mon:'Toán',lop:[7],bai:'Bài 3',ten:'Tích, thương và lũy thừa của lũy thừa',
 mota:'Mỗi ô là một thừa số x. Gộp m ô với n ô được m + n ô: xᵐ·xⁿ = xᵐ⁺ⁿ. Chia thì gạch bỏ n ô: xᵐ : xⁿ = xᵐ⁻ⁿ (x ≠ 0, m ≥ n). Lấy n nhóm, mỗi nhóm m ô: (xᵐ)ⁿ = xᵐ·ⁿ. Bảng số đo kiểm tra bằng giá trị x cụ thể.',kt:[620,380],
 tham:{m:{min:1,max:6,buoc:1,mac:4,ten:'m'},n:{min:1,max:5,buoc:1,mac:2,ten:'n'},x:{min:-3,max:3,buoc:0.5,mac:2,ten:'x (để kiểm tra)'}},
 ve:(v,st,t,K)=>{const m=v.m,n=v.n;let s='';const o=(x,y,w,c,g)=>K.hcn(x,y,w,w,{f:c,m:'#455a64',r:3})+K.chu(x+w/2,y+w/2+5,'x',{c:w>20?15:10,ng:1,m:'#fff',dam:1});
  s+=K.chu(20,32,'1) Nhân hai lũy thừa cùng cơ số',{a:'start',dam:1,c:14});
  for(let i=0;i<m+n;i++)s+=o(30+i*36,44,30,i<m?'#1e88e5':'#e53935');
  s+=K.chu(30+(m+n)*36+10,66,'x'+sup(m)+' · x'+sup(n)+' = x'+sup(m+n),{a:'start',c:16,dam:1});
  s+=K.chu(20,120,'2) Chia hai lũy thừa cùng cơ số (x ≠ 0)',{a:'start',dam:1,c:14});
  if(m>=n){for(let i=0;i<m;i++){const x=30+i*36;s+=o(x,132,30,'#1e88e5');if(i>=m-n)s+=K.duong(x-2,130,x+32,164,{m:'#000',w:2.5})+K.duong(x+32,130,x-2,164,{m:'#000',w:2.5})}
   for(let i=0;i<n;i++)s+=o(30+(m-n+i)*36,170,30,'#e53935');s+=K.chu(30+m*36+10,154,'x'+sup(m)+' : x'+sup(n)+' = x'+sup(m-n)+(m===n?' = 1':''),{a:'start',c:16,dam:1});
   s+=K.chu(30+m*36+10,190,'(gạch bỏ '+n+' thừa số chung)',{a:'start',c:12,m:'#555'})}
  else s+=K.chu(30,160,'Cần m ≥ n để xᵐ : xⁿ là lũy thừa với số mũ tự nhiên – hãy tăng m hoặc giảm n.',{a:'start',c:13,m:'#c62828'});
  s+=K.chu(20,236,'3) Lũy thừa của lũy thừa',{a:'start',dam:1,c:14});const w=15,gw=m*(w+2)+14;
  for(let g=0;g<n;g++){const x0=30+g*gw;s+=K.hcn(x0-4,250,m*(w+2)+4,w+8,{m:C6[g],r:5,w:1.6});for(let i=0;i<m;i++)s+=o(x0+i*(w+2),254,w,C6[g])}
  s+=K.chu(30,306,'('+'x'+sup(m)+')'+sup(n)+' = x'+sup(m*n),{a:'start',c:16,dam:1});
  s+=K.chu(150,306,n+' nhóm × '+m+' thừa số = '+(m*n)+' thừa số x',{a:'start',c:13,m:'#555'});
  s+=K.chu(310,355,'Cùng cơ số: nhân thì cộng số mũ, chia thì trừ số mũ, lũy thừa của lũy thừa thì nhân số mũ.',{c:13,m:'#2e7d32',dam:1});return s},
 so:v=>{const x=v.x,P=k=>KK.so(Math.pow(x,k),4);return [['xᵐ·xⁿ',P(v.m)+' · '+P(v.n)+' = '+KK.so(Math.pow(x,v.m)*Math.pow(x,v.n),4)],['xᵐ⁺ⁿ',P(v.m+v.n)],['xᵐ : xⁿ',x===0||v.m<v.n?'–':KK.so(Math.pow(x,v.m)/Math.pow(x,v.n),4)],['xᵐ⁻ⁿ',x===0||v.m<v.n?'–':P(v.m-v.n)],['(xᵐ)ⁿ',KK.so(Math.pow(Math.pow(x,v.m),v.n),4)],['xᵐ·ⁿ',P(v.m*v.n)]]}});

/* ===== Bài 5: phép chia dài – thập phân hữu hạn / vô hạn tuần hoàn ===== */
const chiaDai=(a,b)=>{const nguyen=Math.floor(a/b);let r=a%b;const seen={},steps=[];while(r!==0&&seen[r]===undefined&&steps.length<40){seen[r]=steps.length;const d=Math.floor(r*10/b),r2=(r*10)%b;steps.push({r,d,r2});r=r2}
 const huuhan=r===0,start=huuhan?-1:seen[r];const ds=steps.map(x=>x.d).join('');let chuoi=String(nguyen);if(steps.length)chuoi+=','+(huuhan?ds:ds.slice(0,start)+'('+ds.slice(start)+')');return {nguyen,steps,huuhan,start,chuoi,ds}};
const tsnt=n=>{const f=[];let m=n;for(let p=2;p*p<=m;p++)while(m%p===0){f.push(p);m/=p}if(m>1)f.push(m);return f};
S.them({id:'t7_chiadai',mon:'Toán',lop:[7],bai:'Bài 5',ten:'Phép chia dài: thập phân hữu hạn hay vô hạn tuần hoàn',
 mota:'Chọn a và b rồi bấm "Bước tiếp" để chia a cho b từng bước (nhân số dư với 10 rồi chia). Số dư chỉ có thể là 0; 1; …; b − 1: gặp dư 0 thì phép chia dừng (thập phân hữu hạn), gặp lại số dư cũ thì các chữ số lặp lại (vô hạn tuần hoàn). Vòng tròn bên phải nối các số dư liên tiếp.',kt:[640,410],
 tham:{a:{min:1,max:60,buoc:1,mac:5,ten:'Số bị chia a'},b:{min:2,max:30,buoc:1,mac:7,ten:'Số chia b'}},trangthai:()=>({n:0}),khiDoi:(v,st)=>{st.n=0},
 nut:[{ten:'Bước tiếp',lam:(v,st)=>{st.n++}},{ten:'Hiện hết',lam:(v,st)=>{st.n=99}},{ten:'Làm lại',lam:(v,st)=>{st.n=0}}],
 ve:(v,st,t,K)=>{const a=v.a,b=v.b,R=chiaDai(a,b),n=Math.min(st.n,R.steps.length);let s='';
  s+=K.chu(20,32,a+' : '+b,{a:'start',c:20,dam:1})+K.chu(20,60,'Phần nguyên: '+a+' : '+b+' = '+R.nguyen+' (dư '+(a%b)+')',{a:'start',c:13});
  const i0=Math.max(0,n-11),y0=i0>0?98:86;for(let i=i0;i<n;i++){const x=R.steps[i],y=y0+(i-i0)*22,lap=!R.huuhan&&i===R.steps.length-1;
   if(lap)s+=K.hcn(14,y-15,322,21,{f:'#fff3e0',m:'#fb8c00',r:4,w:1});
   s+=K.chu(20,y,'Dư '+x.r+' → '+(x.r*10)+' : '+b+' = '+x.d+' (dư '+x.r2+')',{a:'start',c:13,m:i>=R.start&&R.start>=0?'#6a1b9a':'#000'})+K.chu(330,y,'chữ số thứ '+(i+1)+': '+x.d,{a:'end',c:11,m:'#555'})}
  if(i0>0)s+=K.chu(20,78,'… (đã ẩn '+i0+' bước đầu)',{a:'start',c:11,m:'#999'});
  if(n===R.steps.length){if(R.huuhan&&R.steps.length)s+=K.chu(20,y0+Math.min(n,11)*22,'Dư 0 → phép chia dừng.',{a:'start',c:13,m:'#2e7d32',dam:1});
   else if(!R.huuhan)s+=K.chu(20,y0+Math.min(n,11)*22,'Gặp lại số dư '+R.steps[R.start].r+' → các chữ số lặp lại.',{a:'start',c:13,m:'#e65100',dam:1});
   else s+=K.chu(20,86,'a chia hết cho b: kết quả là số nguyên.',{a:'start',c:13,m:'#2e7d32'})}
  const cx=500,cy=200,rr=118,pt=r=>{const g=-Math.PI/2+2*Math.PI*r/b;return [cx+rr*Math.cos(g),cy+rr*Math.sin(g)]};
  s+=K.chu(cx,40,'Vòng số dư (0 đến '+(b-1)+')',{c:12,m:'#555'})+K.tron(cx,cy,rr,{m:'#cfd8dc',w:1});
  const tham=new Set();if(a%b!==0)tham.add(a%b);for(let i=0;i<n;i++){tham.add(R.steps[i].r2)}
  for(let i=0;i<n;i++){const A=pt(R.steps[i].r),B=pt(R.steps[i].r2);const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1;if(L>14)s+=K.mui(A[0]+dx/L*7,A[1]+dy/L*7,B[0]-dx/L*8,B[1]-dy/L*8,i>=R.start&&R.start>=0?'#8e24aa':'#1e88e5',1.4)}
  for(let r=0;r<b;r++){const P=pt(r),g=-Math.PI/2+2*Math.PI*r/b,on=tham.has(r);s+=K.tron(P[0],P[1],on?5:3,{f:r===0?(on?'#43a047':'#c8e6c9'):on?'#1e88e5':'#eceff1',m:'#607d8b',w:1});
   s+=K.chu(cx+(rr+15)*Math.cos(g),cy+(rr+15)*Math.sin(g)+4,r,{c:b>20?9:11,m:on?'#000':'#999',dam:on?1:0})}
  const ds=R.ds.slice(0,n);let kq=R.nguyen+(n?','+ds:'')+(n<R.steps.length?'…':'');if(n===R.steps.length&&R.steps.length)kq=R.chuoi;
  s+=K.hcn(14,352,612,46,{f:'#f3f6fb',m:'#cfd8dc',r:8})+K.chu(320,382,a+'/'+b+' = '+kq,{c:17,dam:1,m:'#0d47a1'});return s},
 so:v=>{const R=chiaDai(v.a,v.b),g=gcd(v.a,v.b),q=v.b/g,f=tsnt(q);const chi25=f.every(x=>x===2||x===5);
  return [['Phân số tối giản',frs(v.a,v.b)],['Mẫu tối giản',q+(f.length>1?' = '+f.join(' · '):'')],['Ước nguyên tố của mẫu',q===1?'không có':(chi25?'chỉ có 2 và 5':'có số khác 2 và 5')],['Kết luận',R.huuhan?'thập phân hữu hạn':'vô hạn tuần hoàn'],['Kết quả',R.chuoi],['Chu kì',R.huuhan?'–':R.ds.slice(R.start)]]}});

/* ===== Bài 6: căn bậc hai – hình vuông diện tích a ===== */
S.them({id:'t7_can_hinhvuong',mon:'Toán',lop:[7],bai:'Bài 6',ten:'Căn bậc hai số học: cạnh hình vuông có diện tích a',
 mota:'Kéo thanh trượt a (đơn vị diện tích): hình vuông có diện tích a thì cạnh bằng √a. Chiếu cạnh xuống trục số để thấy vị trí của √a. Nếu a là số chính phương thì √a là số tự nhiên, ngược lại √a là số vô tỉ.',kt:[620,400],
 tham:{a:{min:1,max:50,buoc:1,mac:2,ten:'Diện tích a'}},
 ve:(v,st,t,K)=>{const a=v.a,c=Math.sqrt(a),U=40,L=c*U,X=40,B=330;let s='';
  s+=K.hcn(X,B-L,L,L,{f:'#bbdefb',m:'#1565c0',w:2});for(let i=1;i<c;i++){s+=K.duong(X+i*U,B-L,X+i*U,B,{m:'#90caf9',w:1,d:1})+K.duong(X,B-i*U,X+L,B-i*U,{m:'#90caf9',w:1,d:1})}
  s+=K.chu(X+L/2,B-L/2+6,'S = '+a,{c:L>70?15:11,dam:1,m:'#0d47a1'});s+=K.chu(X+L+6,B-L/2,'cạnh = √'+a,{a:'start',c:13,m:'#c62828',dam:1});
  s+=K.duong(X+L,B,X+L,368,{m:'#c62828',d:1,w:1.3});s+=K.mui(20,368,430,368,'#000',1.3);for(let x=0;x<=9;x++)s+=K.duong(X+x*U,362,X+x*U,374,{w:1.2})+K.chu(X+x*U,392,x,{c:12});
  s+=K.tron(X+L,368,5.5,{f:'#c62828',m:'#c62828'});
  const n=Math.floor(c+1e-9),cp=Math.abs(n*n-a)<1e-9;let y=60;const X2=440;
  s+=K.hcn(X2-12,36,182,200,{f:'#f3f6fb',m:'#cfd8dc',r:8});
  s+=K.chu(X2,y,'a = '+a,{a:'start',c:15,dam:1});y+=28;s+=K.chu(X2,y,'√'+a+(cp?' = '+n:' ≈ '+KK.so(c,4)),{a:'start',c:15,dam:1,m:'#c62828'});y+=28;
  s+=K.chu(X2,y,cp?'Vì '+n+'² = '+a+' và '+n+' ≥ 0':n+'² = '+(n*n)+' < '+a+' < '+((n+1)*(n+1))+' = '+(n+1)+'²',{a:'start',c:12});y+=22;
  if(!cp)s+=K.chu(X2,y,'nên '+n+' < √'+a+' < '+(n+1),{a:'start',c:12}),y+=22;
  s+=K.chu(X2,y+6,cp?'a là số chính phương':'a không chính phương',{a:'start',c:12,m:'#555'});y+=28;
  s+=K.chu(X2,y+4,cp?'√a là số tự nhiên':'√a là số vô tỉ',{a:'start',c:14,dam:1,m:cp?'#2e7d32':'#6a1b9a'});return s},
 so:v=>{const c=Math.sqrt(v.a),n=Math.round(c);return [['a',KK.so(v.a)],['√a',KK.so(c,6)],['(√a)²',KK.so(c*c,6)],['Số chính phương?',n*n===v.a?'có ('+n+'²)':'không'],['Loại số',n*n===v.a?'số tự nhiên':'số vô tỉ']]}});

/* ===== Bài 6: biểu diễn √(m²+n²) trên trục số bằng compa ===== */
S.them({id:'t7_can_trucso',mon:'Toán',lop:[7],bai:'Bài 6',ten:'Biểu diễn √a trên trục số bằng đường chéo',
 mota:'Dựng hình chữ nhật m × n trên trục số; đường chéo OA dài √(m² + n²) (với m = n = 1 được √2). Bấm Chạy hoặc kéo "quay" để quay compa tâm O bán kính OA xuống trục số: giao điểm biểu diễn số vô tỉ √(m² + n²).',kt:[600,380],hoatHinh:true,
 tham:{m:{min:1,max:3,buoc:1,mac:1,ten:'Chiều dài m'},n:{min:1,max:3,buoc:1,mac:1,ten:'Chiều rộng n'},quay:{min:0,max:100,buoc:1,mac:0,ten:'Quay compa',dv:'%'}},
 buoc:(v,st,dt)=>{v.quay=Math.min(100,v.quay+dt*45)},
 ve:(v,st,t,K)=>{const U=70,O=100,Y=330,m=v.m,n=v.n,d=Math.sqrt(m*m+n*n),g0=Math.atan2(n,m),g=g0*(1-v.quay/100);let s='';
  s+=K.mui(20,Y,585,Y,'#000',1.4);for(let x=-1;x<=6;x++){if(O+x*U>580)break;s+=K.duong(O+x*U,Y-6,O+x*U,Y+6,{w:1.3})+K.chu(O+x*U,Y+24,am(x),{c:13})}
  s+=K.hcn(O,Y-n*U,m*U,n*U,{f:'#e3f2fd',m:'#1565c0',w:1.8});s+=K.chu(O+m*U/2,Y-n*U-8,m,{c:13,m:'#1565c0'})+K.chu(O+m*U+10,Y-n*U/2,n,{a:'start',c:13,m:'#1565c0'});
  const ex=O+d*U*Math.cos(g),ey=Y-d*U*Math.sin(g);
  const pa=(a1,a2)=>{let p='';for(let k=0;k<=40;k++){const a=a1+(a2-a1)*k/40;p+=(k?'L':'M')+(O+d*U*Math.cos(a)).toFixed(1)+' '+(Y-d*U*Math.sin(a)).toFixed(1)}return p};
  s+=`<path d="${pa(0,g0)}" fill="none" stroke="#bdbdbd" stroke-width="1" stroke-dasharray="4 4"/>`;if(v.quay>0)s+=`<path d="${pa(g,g0)}" fill="none" stroke="#e53935" stroke-width="2"/>`;
  s+=K.duong(O,Y,O+m*U,Y-n*U,{m:'#1565c0',w:1.5,d:1});s+=K.duong(O,Y,ex,ey,{m:'#e53935',w:3});s+=K.tron(ex,ey,5,{f:'#e53935',m:'#e53935'});
  s+=K.chu(O-10,Y-8,'O',{c:13,dam:1})+K.chu(O+m*U+10,Y-n*U-6,'A',{a:'start',c:14,dam:1});
  if(v.quay>=100){s+=K.chu(ex,Y-12,'√'+(m*m+n*n),{c:15,dam:1,m:'#c62828'})}
  s+=K.chu(20,30,'OA² = '+m+'² + '+n+'² = '+(m*m+n*n)+'  ⇒  OA = √'+(m*m+n*n)+' ≈ '+KK.so(d,4),{a:'start',c:15,dam:1});return s},
 so:v=>{const a=v.m*v.m+v.n*v.n,d=Math.sqrt(a);return [['OA²',String(a)],['OA',('√'+a)],['√'+a+' ≈',KK.so(d,5)],['Nằm giữa',Math.floor(d)+' và '+(Math.floor(d)+1)],['Góc đã quay',KK.so(v.quay*Math.atan2(v.n,v.m)*180/Math.PI/100,1)+'°']]}});

/* ===== Bài 7: kẹp √a giữa hai số thập phân (số thực) ===== */
S.them({id:'t7_xapxi_can',mon:'Toán',lop:[7],bai:'Bài 7',ten:'Tìm các chữ số thập phân của √a bằng cách phóng to trục số',
 mota:'Mỗi lần bấm "Thêm một chữ số", đoạn chứa √a được chia thành 10 phần bằng nhau và phóng to phần chứa √a (so sánh bình phương các đầu mút với a). Các đoạn lồng nhau nhỏ dần về một điểm: √a là một số thực xác định, viết được dưới dạng số thập phân vô hạn.',kt:[620,400],
 tham:{a:{min:2,max:30,buoc:1,mac:2,ten:'a'}},trangthai:()=>({d:1}),
 nut:[{ten:'Làm lại',lam:(v,st)=>{st.d=0}},{ten:'Thêm một chữ số',lam:(v,st)=>{st.d=Math.min(4,st.d+1)}}],
 ve:(v,st,t,K)=>{const a=v.a,r=Math.sqrt(a);let s='';const X1=40,X2=470;
  for(let k=0;k<=st.d;k++){const h=Math.pow(10,-k),L=Math.floor(r/h+1e-9)*h,y=50+k*66;s+=K.duong(X1,y,X2,y,{w:2,m:'#37474f'});
   for(let i=0;i<=10;i++){const x=X1+i*(X2-X1)/10;s+=K.duong(x,y-(i%5===0?7:4),x,y+(i%5===0?7:4),{w:1})}
   s+=K.chu(X1,y+22,fx(L,k),{c:12,dam:1})+K.chu(X2,y+22,fx(L+h,k),{c:12,dam:1});
   const xr=X1+(r-L)/h*(X2-X1);if(xr<=X2+1)s+=K.tron(xr,y,5,{f:'#e53935',m:'#e53935'});
   s+=K.chu(X2+8,y+4,'('+fx(L,k)+')² = '+fx(L*L,2*k),{a:'start',c:9,m:'#555'});
   if(k<st.d){const h2=h/10,L2=Math.floor(r/h2+1e-9)*h2,i=Math.round((L2-L)/h2),xa=X1+i*(X2-X1)/10,xb=xa+(X2-X1)/10;s+=K.hcn(xa,y-5,xb-xa,10,{f:'rgba(251,140,0,.35)',m:'#fb8c00',w:1});
    s+=K.duong(xa,y+8,X1,y+58,{m:'#fb8c00',d:1,w:1})+K.duong(xb,y+8,X2,y+58,{m:'#fb8c00',d:1,w:1})}}
  const k=st.d,h=Math.pow(10,-k),L=Math.floor(r/h+1e-9)*h,cp=Math.abs(Math.round(r)**2-a)<1e-9;
  s+=K.hcn(20,350,580,42,{f:'#f3f6fb',m:'#cfd8dc',r:8});
  s+=K.chu(310,377,cp?'a là số chính phương: √'+a+' = '+Math.round(r):fx(L,k)+' < √'+a+' < '+fx(L+h,k)+'   vì   '+fx(L*L,2*k)+' < '+a+' < '+fx((L+h)*(L+h),2*k),{c:15,dam:1,m:'#0d47a1'});return s},
 so:(v,st)=>{const r=Math.sqrt(v.a),k=st.d,h=Math.pow(10,-k),L=Math.floor(r/h+1e-9)*h;return [['Số chữ số thập phân',String(k)],['Cận dưới',fx(L,k)],['Cận trên',fx(L+h,k)],['Độ dài đoạn',fx(h,k)],['√a (máy tính)',KK.so(r,6)]]}});

/* ===== Bài 18: biểu đồ hình quạt tròn – kéo đổi tỉ lệ ===== */
const TENQ=['Bóng đá','Cầu lông','Bơi lội','Đá cầu'];
S.them({id:'t7_quattron',mon:'Toán',lop:[7],bai:'Bài 18',ten:'Biểu đồ hình quạt tròn (kéo đổi tỉ lệ)',
 mota:'Kéo các điểm trên đường tròn để đổi tỉ lệ phần trăm của từng môn thể thao (bước 5%), chọn tổng số học sinh N. Hình quạt chiếm x% thì có góc ở tâm x% · 360°; số học sinh tương ứng là x% · N. Tổng các phần luôn bằng 100%.',kt:[620,380],
 tham:{N:{min:20,max:400,buoc:20,mac:40,ten:'Tổng số HS N'}},trangthai:()=>({b:[40,65,85]}),
 ve:(v,st,t,K)=>{const cx=180,cy=200,R=140,B=[0,...st.b,100],P=pc=>{const g=(pc*3.6-90)*Math.PI/180;return [cx+R*Math.cos(g),cy+R*Math.sin(g)]};let s='';
  s+=K.chu(310,26,'Môn thể thao yêu thích nhất của '+v.N+' học sinh lớp 7',{c:15,dam:1});
  for(let i=0;i<4;i++){const A=P(B[i]),E=P(B[i+1]),sp=B[i+1]-B[i];s+=`<path d="M${cx} ${cy} L${A[0].toFixed(1)} ${A[1].toFixed(1)} A${R} ${R} 0 ${sp>50?1:0} 1 ${E[0].toFixed(1)} ${E[1].toFixed(1)} Z" fill="${C6[i]}" stroke="#fff" stroke-width="2"/>`;
   const g=((B[i]+B[i+1])/2*3.6-90)*Math.PI/180;s+=K.chu(cx+R*0.62*Math.cos(g),cy+R*0.62*Math.sin(g)+5,sp+'%',{c:sp>=10?15:11,m:'#fff',dam:1})}
  s+=K.tron(cx,cy,R,{m:'#455a64',w:1.5});
  const X=345;s+=K.chu(X,70,'Môn',{a:'start',dam:1,c:12})+K.chu(X+120,70,'Tỉ lệ',{a:'middle',dam:1,c:12})+K.chu(X+180,70,'Góc',{dam:1,c:12})+K.chu(X+240,70,'Số HS',{dam:1,c:12});
  for(let i=0;i<4;i++){const y=100+i*34,sp=B[i+1]-B[i];s+=K.hcn(X,y-12,14,14,{f:C6[i],m:C6[i]})+K.chu(X+20,y,TENQ[i],{a:'start',c:13})+K.chu(X+120,y,sp+'%',{c:13})+K.chu(X+180,y,KK.so(sp*3.6,1)+'°',{c:13})+K.chu(X+240,y,KK.so(sp*v.N/100,1),{c:13,dam:1})}
  s+=K.duong(X,236,X+270,236,{w:1})+K.chu(X+20,256,'Tổng',{a:'start',c:13,dam:1})+K.chu(X+120,256,'100%',{c:13,dam:1})+K.chu(X+180,256,'360°',{c:13,dam:1})+K.chu(X+240,256,String(v.N),{c:13,dam:1});
  s+=K.chu(X,300,'Góc ở tâm = tỉ lệ % × 360°',{a:'start',c:12,m:'#555'})+K.chu(X,322,'Số HS = tỉ lệ % × N',{a:'start',c:12,m:'#555'});return s},
 diem:[0,1,2].map(k=>({id:'b'+k,vitri:(v,st)=>{const g=(st.b[k]*3.6-90)*Math.PI/180;return [180+140*Math.cos(g),200+140*Math.sin(g)]},
  keo:(v,st,x,y)=>{let pc=((Math.atan2(y-200,x-180)*180/Math.PI+90+360)%360)/3.6;pc=Math.round(pc/5)*5;const lo=(k?st.b[k-1]:0)+5,hi=(k<2?st.b[k+1]:100)-5;st.b[k]=Math.max(lo,Math.min(hi,pc))}})),
 so:(v,st)=>{const B=[0,...st.b,100],sp=[0,1,2,3].map(i=>B[i+1]-B[i]),i=sp.indexOf(Math.max(...sp));return [['Nhiều nhất',TENQ[i]+' ('+sp[i]+'%)'],['Góc lớn nhất',KK.so(sp[i]*3.6,1)+'°'],['Tổng tỉ lệ',sp.reduce((a,b)=>a+b,0)+'%'],['Tổng số HS',String(v.N)]]}});

/* ===== Bài 19: biểu đồ đoạn thẳng – kéo điểm dữ liệu ===== */
S.them({id:'t7_doanthang',mon:'Toán',lop:[7],bai:'Bài 19',ten:'Biểu đồ đoạn thẳng (kéo số liệu)',
 mota:'Kéo các điểm lên/xuống để đổi nhiệt độ trung bình từng tháng. Đoạn đi lên (xanh) là tăng, đi xuống (đỏ) là giảm; đoạn càng dốc thì thay đổi càng nhiều. Bảng số đo cho biết tháng cao nhất, thấp nhất và khoảng tăng/giảm mạnh nhất.',kt:[620,380],
 trangthai:()=>({y:[17,18,21,25,28,30]}),
 ve:(v,st,t,K)=>{const ax=K.truc({x0:0,x1:7,y0:0,y1:35,X:60,Y:62,W:520,H:280,bx:1,by:5,anSo:1,tx:'Tháng',ty:' '});let s=ax.s+K.chu(ax.px(0)+8,54,'Nhiệt độ (°C)',{a:'start',c:11,m:'#555'});
  for(let y=5;y<=35;y+=5)s+=K.chu(ax.px(0)-6,ax.py(y)+4,y,{a:'end',c:11});for(let i=1;i<=6;i++)s+=K.chu(ax.px(i),ax.py(0)+17,'T'+i,{c:12});
  s+=K.chu(320,24,'Nhiệt độ trung bình 6 tháng đầu năm (°C)',{c:15,dam:1});const Y=st.y;
  for(let i=0;i<5;i++){const c=Y[i+1]>Y[i]?'#43a047':Y[i+1]<Y[i]?'#e53935':'#90a4ae';s+=K.duong(ax.px(i+1),ax.py(Y[i]),ax.px(i+2),ax.py(Y[i+1]),{m:c,w:3})}
  for(let i=0;i<6;i++){s+=K.duong(ax.px(i+1),ax.py(Y[i]),ax.px(i+1),ax.py(0),{m:'#b0bec5',w:1,d:1})+K.tron(ax.px(i+1),ax.py(Y[i]),5,{f:'#1565c0',m:'#1565c0'})+K.chu(ax.px(i+1),ax.py(Y[i])-12,Y[i],{c:13,dam:1})}return s},
 diem:[0,1,2,3,4,5].map(i=>({id:'T'+(i+1),vitri:(v,st)=>[60+(i+1)/7*520,62+280-st.y[i]/35*280],keo:(v,st,x,y)=>{st.y[i]=Math.max(0,Math.min(35,Math.round((342-y)/280*35)))}})),
 so:(v,st)=>{const Y=st.y,mx=Math.max(...Y),mn=Math.min(...Y);let bi=0,bd=0;for(let i=0;i<5;i++){const d=Y[i+1]-Y[i];if(d>Y[bi+1]-Y[bi])bi=i;if(d<Y[bd+1]-Y[bd])bd=i}
  const tang=Y[bi+1]-Y[bi],giam=Y[bd+1]-Y[bd];return [['Cao nhất','T'+(Y.indexOf(mx)+1)+': '+mx+' °C'],['Thấp nhất','T'+(Y.indexOf(mn)+1)+': '+mn+' °C'],['Tăng mạnh nhất',tang>0?'T'+(bi+1)+' → T'+(bi+2)+' (+'+tang+' °C)':'không có'],['Giảm mạnh nhất',giam<0?'T'+(bd+1)+' → T'+(bd+2)+' ('+am(giam)+' °C)':'không có'],['Trung bình',KK.so(Y.reduce((a,b)=>a+b,0)/6,2)+' °C']]}});

/* ===== Bài 20: tỉ lệ thức – a·d = b·c ===== */
S.them({id:'t7_tilethuc',mon:'Toán',lop:[7],bai:'Bài 20',ten:'Tỉ lệ thức: a/b = c/d khi và chỉ khi a·d = b·c',
 mota:'Đổi a, b, c, d. Hai hình chữ nhật a × d và b × c có diện tích bằng nhau đúng khi a/b = c/d. Bấm "Tìm d" để tìm số hạng chưa biết: d = b·c : a.',kt:[620,380],
 tham:{a:{min:1,max:12,buoc:1,mac:2,ten:'a'},b:{min:1,max:12,buoc:1,mac:3,ten:'b'},c:{min:1,max:12,buoc:1,mac:4,ten:'c'},d:{min:1,max:12,buoc:1,mac:6,ten:'d'}},trangthai:()=>({tb:''}),khiDoi:(v,st)=>{st.tb=''},
 nut:[{ten:'Tìm d để có tỉ lệ thức',lam:(v,st)=>{const d=v.b*v.c/v.a;if(Math.abs(d-Math.round(d))<1e-9&&d>=1&&d<=12){v.d=Math.round(d);st.tb='d = '+v.b+'·'+v.c+' : '+v.a+' = '+v.d}else st.tb='d = '+v.b+'·'+v.c+' : '+v.a+' = '+frs(v.b*v.c,v.a)+' (ngoài thanh trượt)'}}],
 ve:(v,st,t,K)=>{const {a,b,c,d}=v,U=16,B=330,eq=a*d===b*c;let s='';
  s+=ps(K,190,50,a,b,{c:20,dam:1,m:'#1e88e5'})+K.chu(250,62,eq?'=':'≠',{c:28,dam:1,m:eq?'#2e7d32':'#c62828'})+ps(K,310,50,c,d,{c:20,dam:1,m:'#e53935'});
  s+=K.chu(360,50,eq?'là tỉ lệ thức':'không là tỉ lệ thức',{a:'start',c:15,dam:1,m:eq?'#2e7d32':'#c62828'});
  s+=K.chu(360,72,KK.so(a/b,4)+' '+(eq?'=':'≠')+' '+KK.so(c/d,4),{a:'start',c:12,m:'#555'});
  const R=(x0,w,h,col)=>{let r=K.hcn(x0,B-h*U,w*U,h*U,{f:col,m:'#37474f',w:1.6});for(let i=1;i<w;i++)r+=K.duong(x0+i*U,B-h*U,x0+i*U,B,{m:'#fff',w:0.7});for(let j=1;j<h;j++)r+=K.duong(x0,B-j*U,x0+w*U,B-j*U,{m:'#fff',w:0.7});return r};
  s+=R(40,a,d,'#90caf9')+K.chu(40+a*U/2,B+18,'a = '+a,{c:12})+K.chu(34,B-d*U/2,'d = '+d,{a:'end',c:12});
  s+=R(340,b,c,'#ef9a9a')+K.chu(340+b*U/2,B+18,'b = '+b,{c:12})+K.chu(334,B-c*U/2,'c = '+c,{a:'end',c:12});
  s+=K.chu(40,B+42,'a · d = '+a+' · '+d+' = '+(a*d),{a:'start',c:14,dam:1,m:'#1565c0'})+K.chu(340,B+42,'b · c = '+b+' · '+c+' = '+(b*c),{a:'start',c:14,dam:1,m:'#c62828'});return s},
 so:(v,st)=>{const r=[['a/b',frs(v.a,v.b)],['c/d',frs(v.c,v.d)],['a·d',String(v.a*v.d)],['b·c',String(v.b*v.c)],['Kết luận',v.a*v.d===v.b*v.c?'a/b = c/d':'a/b ≠ c/d']];if(st.tb)r.push(['Tìm d',st.tb]);return r}});

/* ===== Bài 21: dãy tỉ số bằng nhau – chia theo tỉ lệ ===== */
S.them({id:'t7_chiatile',mon:'Toán',lop:[7],bai:'Bài 21',ten:'Chia một số theo tỉ lệ a : b : c',
 mota:'Chia số S thành ba phần x, y, z tỉ lệ với a, b, c (ví dụ chia S kg gạo cho ba tổ). Thanh dài S được chia thành a + b + c phần bằng nhau, mỗi phần k = S : (a + b + c). Theo tính chất dãy tỉ số bằng nhau: x/a = y/b = z/c = (x + y + z)/(a + b + c) = k.',kt:[620,320],
 tham:{S:{min:30,max:300,buoc:10,mac:120,ten:'Tổng S'},a:{min:1,max:6,buoc:1,mac:3,ten:'a'},b:{min:1,max:6,buoc:1,mac:4,ten:'b'},c:{min:1,max:6,buoc:1,mac:5,ten:'c'}},
 ve:(v,st,t,K)=>{const {S:T,a,b,c}=v,n=a+b+c,k=T/n,X=30,W=560,u=W/n,ks=Math.abs(k-Math.round(k))<1e-9?KK.so(k):frs(T,n);let s='';
  s+=K.chu(310,30,'x/'+a+' = y/'+b+' = z/'+c+' = (x + y + z)/('+a+' + '+b+' + '+c+') = '+T+'/'+n+' = '+ks,{c:15,dam:1});
  s+=K.hcn(X,60,W,26,{f:'#eceff1',m:'#455a64'})+K.chu(X+W/2,78,'Tổng S = '+T,{c:13,dam:1});
  const nh=[['Tổ 1',a,'x'],['Tổ 2',b,'y'],['Tổ 3',c,'z']];let i0=0;
  nh.forEach(([tn,m,bn],g)=>{for(let i=0;i<m;i++){const x=X+(i0+i)*u;s+=K.hcn(x+1,130,u-2,40,{f:C6[g],m:'#fff',r:4});if(u>34)s+=K.chu(x+u/2,155,KK.so(k,1),{c:11,m:'#fff',dam:1})}
   const x1=X+i0*u,x2=X+(i0+m)*u;const xm=Math.max(X+42,Math.min(X+W-42,(x1+x2)/2));s+=K.gap([[x1+2,180],[x1+2,188],[x2-2,188],[x2-2,180]],{m:C6[g],w:2})+K.chu(xm,204,tn+' ('+bn+')',{c:12,m:C6[g],dam:1})+K.chu(xm,220,m+' · '+ks,{c:11,m:C6[g]})+K.chu(xm,237,'= '+KK.so(m*k,2),{c:13,m:C6[g],dam:1});i0+=m});
  s+=K.duong(X,96,X,122,{d:1,w:1})+K.duong(X+W,96,X+W,122,{d:1,w:1});
  s+=K.chu(310,118,'Chia thành '+a+' + '+b+' + '+c+' = '+n+' phần bằng nhau, mỗi phần k = '+T+' : '+n+' = '+ks+(ks.includes('/')?' ≈ '+KK.so(k,2):''),{c:12,m:'#555'});
  s+=K.hcn(30,250,560,52,{f:'#f3f6fb',m:'#cfd8dc',r:8});s+=K.chu(310,282,'x = '+KK.so(a*k,2)+';  y = '+KK.so(b*k,2)+';  z = '+KK.so(c*k,2)+';  x + y + z = '+KK.so((a+b+c)*k,2),{c:15,dam:1,m:'#0d47a1'});return s},
 so:v=>{const n=v.a+v.b+v.c,k=v.S/n;return [['k',KK.so(k,3)],['x = a·k',KK.so(v.a*k,3)],['y = b·k',KK.so(v.b*k,3)],['z = c·k',KK.so(v.c*k,3)],['x/a = z/c',KK.so(v.a*k/v.a,3)+' = '+KK.so(v.c*k/v.c,3)]]}});

/* ===== Bài 22: đại lượng tỉ lệ thuận ===== */
S.them({id:'t7_tilethuan',mon:'Toán',lop:[7],bai:'Bài 22',ten:'Đại lượng tỉ lệ thuận y = kx',
 mota:'Chọn hệ số tỉ lệ k, kéo điểm M trên đồ thị. Hai đại lượng tỉ lệ thuận: tỉ số y : x luôn bằng k (với x ≠ 0); x tăng (giảm) bao nhiêu lần thì y cũng tăng (giảm) bấy nhiêu lần. Các điểm (x; y) cùng nằm trên một đường thẳng qua gốc O.',kt:[640,380],
 tham:{k:{min:-3,max:3,buoc:0.5,mac:1.5,ten:'Hệ số k'},x:{min:-4,max:4,buoc:0.5,mac:2,ten:'x của điểm M'}},
 ve:(v,st,t,K)=>{const ax=K.truc({x0:-4,x1:4,y0:-12,y1:12,X:40,Y:24,W:340,H:330,bx:1,by:2});let s=ax.s+K.ham(x=>v.k*x,ax,{m:'#1565c0'});const y=v.k*v.x;
  s+=K.duong(ax.px(v.x),ax.py(0),ax.px(v.x),ax.py(y),{m:'#e53935',d:1,w:1.2})+K.duong(ax.px(0),ax.py(y),ax.px(v.x),ax.py(y),{m:'#e53935',d:1,w:1.2})+K.tron(ax.px(v.x),ax.py(y),5,{f:'#e53935',m:'#e53935'});
  const xa=v.x>=-2;s+=K.chu(ax.px(v.x)+(xa?(v.x>=0?8:-8):10),ax.py(y)+(xa?-8:(v.k>0?20:-8)),'M('+KK.so(v.x)+'; '+KK.so(y)+')',{a:xa?(v.x>=0?'start':'end'):'start',c:12,m:'#c62828',dam:1});
  s+=K.chu(ax.px(-2.5)+8,ax.py(v.k*-2.5)+(v.k>0?22:-10),'y = '+KK.so(v.k)+'x',{a:'start',c:13,m:'#1565c0',dam:1});
  const X=402,cw=44,xs=[1,2,3,4];s+=K.chu(X,50,'Bảng giá trị',{a:'start',c:13,dam:1});const rows=[['x',x=>KK.so(x)],['y',x=>KK.so(v.k*x)],['y : x',x=>KK.so(v.k)]];
  rows.forEach(([n,f],r)=>{const y0=62+r*30;s+=K.hcn(X,y0,46,30,{f:'#eceff1',m:'#90a4ae',w:1})+K.chu(X+23,y0+20,n,{c:13,dam:1});xs.forEach((x,i)=>{s+=K.hcn(X+46+i*cw,y0,cw,30,{f:'#fff',m:'#90a4ae',w:1})+K.chu(X+46+i*cw+cw/2,y0+20,f(x),{c:12})})});
  s+=K.chu(X,180,'x gấp 2 lần (1 → 2) thì',{a:'start',c:12})+K.chu(X,198,'y cũng gấp 2 lần ('+KK.so(v.k)+' → '+KK.so(2*v.k)+')',{a:'start',c:12});
  s+=K.chu(X,236,v.k!==0?'y tỉ lệ thuận với x theo k = '+KK.so(v.k):'k = 0: y luôn bằng 0, không phải',{a:'start',c:12,dam:1,m:v.k!==0?'#1565c0':'#c62828'});
  s+=K.chu(X,256,v.k!==0?'x tỉ lệ thuận với y theo 1/k = '+KK.so(1/v.k,3):'tỉ lệ thuận (cần k ≠ 0)',{a:'start',c:12,m:'#555'});return s},
 diem:[{id:'M',vitri:v=>[40+(v.x+4)/8*340,24+330-(v.k*v.x+12)/24*330],keo:(v,st,x)=>{v.x=-4+(x-40)/340*8}}],
 so:v=>[['k',KK.so(v.k)+(v.k===0?' (không là tỉ lệ thuận)':'')],['x',KK.so(v.x)],['y = kx',KK.so(v.k*v.x)],['y : x',v.x===0?'(x = 0)':KK.so(v.k*v.x/v.x,3)]]});

/* ===== Bài 23: đại lượng tỉ lệ nghịch ===== */
S.them({id:'t7_tilenghich',mon:'Toán',lop:[7],bai:'Bài 23',ten:'Đại lượng tỉ lệ nghịch x · y = a',
 mota:'Chọn hệ số a, kéo điểm M trên đường cong y = a/x. Hình chữ nhật có hai cạnh x và y luôn có diện tích x · y = a: x tăng bao nhiêu lần thì y giảm bấy nhiêu lần. Ví dụ: quãng đường 12 km, vận tốc x (km/h) và thời gian y (giờ) tỉ lệ nghịch.',kt:[640,400],
 tham:{a:{min:1,max:36,buoc:1,mac:12,ten:'Hệ số a'},x:{min:1,max:12,buoc:0.5,mac:3,ten:'x của điểm M'}},
 ve:(v,st,t,K)=>{const ax=K.truc({x0:0,x1:12,y0:0,y1:12,X:44,Y:24,W:340,H:340,bx:1,by:1});let s='';const a=v.a,x=v.x,y=a/x,yc=Math.min(y,12);
  s+=K.hcn(ax.px(0),ax.py(yc),ax.px(x)-ax.px(0),ax.py(0)-ax.py(yc),{f:'rgba(255,152,0,.30)',m:'#fb8c00',w:1.5});s+=ax.s+K.ham(u=>a/u,ax,{m:'#1565c0',n:400});
  if(y<=12){s+=K.tron(ax.px(x),ax.py(y),5,{f:'#e53935',m:'#e53935'})+K.chu(ax.px(x)+(x>8?-10:8),ax.py(y)-10,'M('+KK.so(x)+'; '+KK.so(y,2)+')',{a:x>8?'end':'start',c:12,m:'#c62828',dam:1})}
  else s+=K.chu(ax.px(x)+6,ax.py(12)+16,'y = '+KK.so(y,2)+' (vượt khung)',{a:'start',c:12,m:'#c62828',dam:1});
  s+=K.chu((ax.px(0)+ax.px(x))/2,(ax.py(0)+ax.py(yc))/2+5,'S = '+KK.so(a),{c:x>1.5?14:10,dam:1,m:'#e65100'});
  const X=404,cw=38,xs=[1,2,3,4,6];s+=K.chu(X,50,'Bảng giá trị',{a:'start',c:13,dam:1});const rows=[['x',u=>KK.so(u)],['y',u=>KK.so(a/u,2)],['x · y',u=>KK.so(a)]];
  rows.forEach(([n,f],r)=>{const y0=62+r*30;s+=K.hcn(X,y0,42,30,{f:'#eceff1',m:'#90a4ae',w:1})+K.chu(X+21,y0+20,n,{c:12,dam:1});xs.forEach((u,i)=>{s+=K.hcn(X+42+i*cw,y0,cw,30,{f:'#fff',m:'#90a4ae',w:1})+K.chu(X+42+i*cw+cw/2,y0+20,f(u),{c:11})})});
  s+=K.chu(X,186,'x gấp 2 lần (1 → 2) thì',{a:'start',c:12})+K.chu(X,204,'y giảm đi 2 lần ('+KK.so(a)+' → '+KK.so(a/2,2)+')',{a:'start',c:12});
  s+=K.chu(X,240,'y = a/x, hay x · y = '+KK.so(a),{a:'start',c:13,dam:1,m:'#1565c0'});s+=K.chu(X,262,'Quãng đường '+a+' km:',{a:'start',c:12,m:'#555'})+K.chu(X,280,'vận tốc '+KK.so(x)+' km/h → '+KK.so(y,2)+' giờ',{a:'start',c:12,m:'#555'});return s},
 diem:[{id:'M',vitri:v=>{const y=Math.min(v.a/v.x,12);return [44+v.x/12*340,24+340-y/12*340]},keo:(v,st,x)=>{v.x=Math.max(v.a/12,(x-44)/340*12)}}],
 so:v=>[['a',KK.so(v.a)],['x',KK.so(v.x)],['y = a/x',KK.so(v.a/v.x,3)],['x · y',KK.so(v.x*(v.a/v.x),3)]]});

/* ===== Bài 25: giá trị và nghiệm của đa thức một biến ===== */
S.them({id:'t7_giatri_dathuc',mon:'Toán',lop:[7],bai:'Bài 25',ten:'Giá trị và nghiệm của đa thức một biến',
 mota:'Chọn các hệ số của P(x) = ax³ + bx² + cx + d và giá trị x (hoặc kéo điểm trên đồ thị). Thay x vào từng hạng tử rồi cộng lại để được P(x). Nếu P(x) = 0 thì x là một nghiệm của đa thức (điểm nằm trên trục hoành).',kt:[640,410],
 tham:{a:{min:-3,max:3,buoc:1,mac:1,ten:'a (hệ số x³)'},b:{min:-3,max:3,buoc:1,mac:0,ten:'b (hệ số x²)'},c:{min:-5,max:5,buoc:1,mac:-4,ten:'c (hệ số x)'},d:{min:-5,max:5,buoc:1,mac:0,ten:'d (hệ số tự do)'},x:{min:-3,max:3,buoc:0.5,mac:1,ten:'Giá trị x'}},
 ve:(v,st,t,K)=>{const {a,b,c,d,x}=v,P=u=>((a*u+b)*u+c)*u+d,y=P(x);let s='';const ng=n=>n<0?'('+KK.so(n)+')':KK.so(n);
  s+=K.chu(20,26,'P(x) = '+dt([a,b,c,d]),{a:'start',c:16,dam:1,m:'#1565c0'});
  s+=K.chu(20,52,'P('+KK.so(x)+') = '+([a?KK.so(a)+'·'+ng(x)+'³':'',b?KK.so(b)+'·'+ng(x)+'²':'',c?KK.so(c)+'·'+ng(x):'',d?KK.so(d):''].filter(z=>z).join(' + ').replace(/\+ −/g,'− ')||'0'),{a:'start',c:13});
  const tt=[a*x*x*x,b*x*x,c*x,d].filter((z,i)=>[a,b,c,d][i]!==0);
  if(tt.length>1)s+=K.chu(20,76,'= '+tt.map((z,i)=>i?(z<0?'− '+KK.so(-z,3):'+ '+KK.so(z,3)):KK.so(z,3)).join(' ')+' = '+KK.so(y,3),{a:'start',c:13});else if(tt.length===1)s+=K.chu(20,76,'= '+KK.so(y,3),{a:'start',c:13});
  const ok=Math.abs(y)<1e-9;s+=K.chu(620,76,ok?'⇒ x = '+KK.so(x)+' là nghiệm của P(x)':'⇒ P('+KK.so(x)+') ≠ 0',{a:'end',c:14,dam:1,m:ok?'#2e7d32':'#c62828'});
  const ax=K.truc({x0:-3.5,x1:3.5,y0:-15,y1:15,X:40,Y:100,W:560,H:280,bx:1,by:5});s+=ax.s+K.ham(P,ax,{m:'#1565c0',n:300});
  for(let u=-3;u<=3;u+=0.5)if(Math.abs(P(u))<1e-9)s+=K.tron(ax.px(u),ax.py(0),4,{f:'#43a047',m:'#2e7d32'});
  const yc=Math.max(-15,Math.min(15,y));s+=K.duong(ax.px(x),ax.py(0),ax.px(x),ax.py(yc),{m:'#e53935',d:1,w:1.2})+K.tron(ax.px(x),ax.py(yc),5.5,{f:'#e53935',m:'#e53935'});
  if(Math.abs(y)>15)s+=K.chu(ax.px(x)+(x>0?-12:12),ax.py(yc)+(y>0?18:-10),'P = '+KK.so(y,2)+' (ngoài khung)',{a:x>0?'end':'start',c:11,m:'#c62828'});return s},
 diem:[{id:'X',vitri:v=>[40+(v.x+3.5)/7*560,100+280-(Math.max(-15,Math.min(15,((v.a*v.x+v.b)*v.x+v.c)*v.x+v.d))+15)/30*280],keo:(v,st,x)=>{v.x=-3.5+(x-40)/560*7}}],
 so:v=>{const arr=[v.a,v.b,v.c,v.d],P=u=>((v.a*u+v.b)*u+v.c)*u+v.d,bb=bac(arr),ngh=[];for(let u=-3;u<=3;u+=0.5)if(Math.abs(P(u))<1e-9)ngh.push(KK.so(u));
  return [['Bậc',bb<0?'đa thức không':String(bb)],['Hệ số cao nhất',bb<0?'–':KK.so(arr[3-bb])],['Hệ số tự do',KK.so(v.d)],['P(x)',KK.so(P(v.x),3)],['Nghiệm trong [−3; 3] (bước 0,5)',bb<0?'mọi số':ngh.join('; ')||'không có']]}});

/* ===== Bài 26: cộng, trừ đa thức – đặt tính dọc ===== */
const MAUB=['#c62828','#1565c0','#2e7d32','#000'];
const dongMau=(x,y,arr,o={})=>{let s=`<text x="${x}" y="${y}" font-size="${o.c||15}" text-anchor="${o.a||'start'}"${o.dam?' font-weight="bold"':''}>`;let dau=false;arr.forEach((c,i)=>{if(!c)return;s+=`<tspan fill="${MAUB[i]}">${KK.ESC((dau?' ':'')+hang(c,3-i,dau))}</tspan>`;dau=true});if(!dau)s+='<tspan>0</tspan>';return s+'</text>'};
const ngauDT=()=>[0,1,2,3].map(i=>{let c=Math.round(Math.random()*10-5);if(i===0&&c===0)c=1;return c});
S.them({id:'t7_congtru_dathuc',mon:'Toán',lop:[7],bai:'Bài 26',ten:'Cộng, trừ hai đa thức một biến (đặt tính dọc)',
 mota:'Xếp các hạng tử cùng bậc vào cùng cột (mỗi bậc một màu) rồi cộng/trừ theo từng cột. Bấm "Cột tiếp theo" để tính lần lượt, "Đổi + / −" để chuyển phép tính, "Đa thức khác" để lấy ví dụ mới. Trừ đa thức: đổi dấu mọi hạng tử của đa thức trừ rồi cộng.',kt:[640,380],
 trangthai:()=>({P:[2,-3,0,5],Q:[-1,4,1,-7],phep:1,n:0}),
 nut:[{ten:'Đa thức khác',lam:(v,st)=>{st.P=ngauDT();st.Q=ngauDT();st.n=0}},{ten:'Đổi + / −',lam:(v,st)=>{st.phep=-st.phep;st.n=0}},{ten:'Cột tiếp theo',lam:(v,st)=>{st.n=Math.min(4,st.n+1)}},{ten:'Hiện kết quả',lam:(v,st)=>{st.n=4}}],
 ve:(v,st,t,K)=>{const P=st.P,Q=st.Q,sg=st.phep,R=P.map((p,i)=>p+sg*Q[i]);let s='';const X0=190,cw=95,cx=k=>X0+(3-k)*cw;
  s+=K.chu(320,26,'Tính P(x) '+(sg>0?'+':'−')+' Q(x)',{c:16,dam:1});
  for(let k=3;k>=0;k--){s+=K.hcn(cx(k)-44,40,88,170,{f:k%2?'#fafafa':'#f5f5f5',m:'#eeeeee',w:1})+K.chu(cx(k),56,k?'bậc '+k:'hệ số tự do',{c:11,m:MAUB[3-k]})}
  const cot=(arr,y)=>{let r='',dau=false;arr.forEach((c,i)=>{if(!c)return;r+=K.chu(cx(3-i),y,hang(c,3-i,dau),{c:16,m:MAUB[i],dam:1});dau=true});return r};
  s+=K.chu(80,92,'P(x) =',{a:'end',c:15})+cot(P,92)+K.chu(80,132,'Q(x) =',{a:'end',c:15})+cot(Q,132)+K.chu(118,114,sg>0?'+':'−',{c:24,dam:1});
  s+=K.duong(120,146,cx(0)+48,146,{w:2});s+=K.chu(80,180,'Kết quả =',{a:'end',c:15});
  let dau=false;for(let i=0;i<4;i++){if(i<st.n){if(R[i]){s+=K.chu(cx(3-i),180,hang(R[i],3-i,dau),{c:16,m:MAUB[i],dam:1});dau=true}else s+=K.chu(cx(3-i),180,'(0)',{c:13,m:'#9e9e9e'})}
   else{if(R[i])dau=true;s+=K.chu(cx(3-i),180,'?',{c:16,m:'#bdbdbd'})}}
  if(st.n>0&&st.n<=4){const i=st.n-1;s+=K.hcn(cx(3-i)-44,40,88,170,{m:'#fb8c00',w:2.2,r:4});s+=K.chu(320,232,'Cột bậc '+(3-i)+': '+KK.so(P[i])+' '+(sg>0?'+':'−')+' '+(Q[i]<0?'('+KK.so(Q[i])+')':KK.so(Q[i]))+' = '+KK.so(R[i]),{c:13,m:'#e65100',dam:1})}
  const pt=x=>'('+dt(x)+')';s+=K.chu(20,280,'Hàng ngang:  P(x) '+(sg>0?'+':'−')+' Q(x) = '+pt(P)+' '+(sg>0?'+':'−')+' '+pt(Q),{a:'start',c:14});
  if(sg<0)s+=K.chu(20,306,'= '+pt(P)+' + '+pt(Q.map(c=>-c))+'   (đổi dấu các hạng tử của Q)',{a:'start',c:13,m:'#555'});
  if(st.n>=4)s+=K.chu(20,338,'=',{a:'start',c:15,dam:1})+dongMau(40,338,R,{c:16,dam:1});else s+=K.chu(20,338,'= … (bấm "Cột tiếp theo")',{a:'start',c:13,m:'#999'});return s},
 so:(v,st)=>{const R=st.P.map((p,i)=>p+st.phep*st.Q[i]);return [['P(x)',dt(st.P)],['Q(x)',dt(st.Q)],['Phép tính',st.phep>0?'cộng':'trừ'],['Kết quả',st.n>=4?dt(R):'…'],['Bậc kết quả',st.n>=4?(bac(R)<0?'đa thức không':String(bac(R))):'…']]}});

/* ===== Bài 27: nhân đa thức – mô hình diện tích ===== */
S.them({id:'t7_nhan_dathuc',mon:'Toán',lop:[7],bai:'Bài 27',ten:'Nhân hai đa thức bằng mô hình diện tích',
 mota:'Hình chữ nhật có hai cạnh x + a và x + b được chia thành bốn phần: x², a·x, b·x và a·b. Vì vậy (x + a)(x + b) = x² + (a + b)x + ab. Kéo x để thấy đẳng thức đúng với mọi giá trị của x.',kt:[640,400],
 tham:{x:{min:2,max:6,buoc:0.5,mac:4,ten:'x'},a:{min:1,max:4,buoc:1,mac:2,ten:'a'},b:{min:1,max:3,buoc:1,mac:1,ten:'b'}},
 ve:(v,st,t,K)=>{const {x,a,b}=v,U=34,X=40,Y=40;let s='';const W1=x*U,W2=a*U,H1=x*U,H2=b*U;
  const o=(x0,y0,w,h,f,lb,val)=>K.hcn(x0,y0,w,h,{f,m:'#37474f',w:1.6})+K.chu(x0+w/2,y0+h/2,lb,{c:Math.min(15,Math.max(10,w/4)),dam:1})+K.chu(x0+w/2,y0+h/2+15,'= '+KK.so(val,2),{c:10,m:'#37474f'});
  s+=o(X,Y,W1,H1,'#90caf9','x²',x*x)+o(X+W1,Y,W2,H1,'#a5d6a7',(a===1?'':a)+'x',a*x)+o(X,Y+H1,W1,H2,'#c5e1a5',(b===1?'':b)+'x',b*x)+o(X+W1,Y+H1,W2,H2,'#ffcc80',String(a*b),a*b);
  s+=K.chu(X+W1/2,Y-10,'x',{c:14,ng:1})+K.chu(X+W1+W2/2,Y-10,String(a),{c:14})+K.chu(X-8,Y+H1/2,'x',{a:'end',c:14,ng:1})+K.chu(X-8,Y+H1+H2/2+4,String(b),{a:'end',c:14});
  const X2=430;s+=K.hcn(X2-12,40,210,190,{f:'#f3f6fb',m:'#cfd8dc',r:8});
  s+=K.chu(X2,68,'(x + '+a+')(x + '+b+')',{a:'start',c:15,dam:1})+K.chu(X2,96,'= x·x + x·'+b+' + '+a+'·x + '+a+'·'+b,{a:'start',c:13})+K.chu(X2,122,'= x² + '+(a+b)+'x + '+(a*b),{a:'start',c:15,dam:1,m:'#1565c0'});
  s+=K.chu(X2,160,'Với x = '+KK.so(x)+':',{a:'start',c:13})+K.chu(X2,182,KK.so(x+a)+' · '+KK.so(x+b)+' = '+KK.so((x+a)*(x+b),2),{a:'start',c:13})+K.chu(X2,204,KK.so(x*x,2)+' + '+KK.so((a+b)*x,2)+' + '+(a*b)+' = '+KK.so(x*x+(a+b)*x+a*b,2),{a:'start',c:13});return s},
 so:v=>{const {x,a,b}=v;return [['(x + a)(x + b)',KK.so((x+a)*(x+b),2)],['x²',KK.so(x*x,2)],['(a + b)x',KK.so((a+b)*x,2)],['ab',String(a*b)],['Tổng bốn phần',KK.so(x*x+(a+b)*x+a*b,2)]]}});

/* ===== Bài 28: chia đa thức một biến – từng bước ===== */
const VD_CHIA=[[[1,-3,5,-3],[1,-1]],[[2,3,-4,5],[1,2]],[[6,-7,4,-1],[2,-1]],[[3,0,-5,7],[1,-2]],[[1,0,0,-8],[1,-2]],[[1,-2,3,-4,2],[1,0,1]]];
const chiaDT=(A,B)=>{const nA=A.length-1,nB=B.length-1,rem=A.slice(),Q=[],steps=[];for(let i=0;i<=nA-nB;i++){const c=rem[i]/B[0];Q.push(c);const prod=B.map(b=>b*c);for(let j=0;j<=nB;j++)rem[i+j]-=prod[j];steps.push({i,c,deg:nA-nB-i,prod,rem:rem.slice()})}return {Q,R:rem.slice(nA-nB+1),steps}};
const hangCot=(K,cx,arr,degDau,y,o={})=>{let s='',dau=false;arr.forEach((c,j)=>{const k=degDau-j;if(Math.abs(c)<1e-9&&!o.giu)return;s+=K.chu(cx(k),y,hang(c,k,dau),{c:15,m:o.m||'#000',dam:o.dam});dau=true});return s};
S.them({id:'t7_chia_dathuc',mon:'Toán',lop:[7],bai:'Bài 28',ten:'Chia đa thức một biến (đặt tính từng bước)',
 mota:'Chọn ví dụ rồi bấm "Bước tiếp". Mỗi bước: chia hạng tử bậc cao nhất của đa thức bị chia (hoặc dư) cho hạng tử bậc cao nhất của đa thức chia, nhân thương vừa tìm với đa thức chia rồi trừ. Dừng khi dư có bậc nhỏ hơn bậc đa thức chia: A = B·Q + R.',kt:[640,400],
 tham:{vd:{min:1,max:6,buoc:1,mac:1,ten:'Ví dụ số'}},trangthai:()=>({n:0}),khiDoi:(v,st)=>{st.n=0},
 nut:[{ten:'Bước tiếp',lam:(v,st)=>{st.n++}},{ten:'Hiện hết',lam:(v,st)=>{st.n=9}},{ten:'Làm lại',lam:(v,st)=>{st.n=0}}],
 ve:(v,st,t,K)=>{const [A,B]=VD_CHIA[v.vd-1],nA=A.length-1,nB=B.length-1,D=chiaDT(A,B),ns=D.steps.length,n=Math.min(st.n,ns);let s='';const X0=56,cw=66,cx=k=>X0+(nA-k)*cw,xd=cx(0)+cw/2+30,RH=26;
  s+=hangCot(K,cx,A,nA,40,{dam:1});s+=K.duong(xd-10,20,xd-10,40+RH*2*ns+6,{w:2})+K.duong(xd-10,48,xd+200,48,{w:2});s+=K.chu(xd,40,dt(B),{a:'start',c:15,dam:1,m:'#1565c0'});
  const qs=D.Q.slice(0,n).map((c,i)=>hang(c,nA-nB-i,i>0)).join(' ');s+=K.chu(xd,72,qs||'…',{a:'start',c:15,dam:1,m:'#c62828'});
  for(let k=0;k<n;k++){const S1=D.steps[k],y1=40+RH*(2*k+1),y2=y1+RH;const last=k===n-1;
   s+=K.chu(cx(nA-S1.i)-cw/2+6,y1-4,'−',{c:18,dam:1,m:'#6a1b9a'});s+=hangCot(K,cx,S1.prod,nA-S1.i,y1,{m:'#6a1b9a'});
   s+=K.duong(cx(nA-S1.i)-cw/2+14,y1+7,cx(0)+cw/2,y1+7,{w:1.3});
   const tail=S1.rem.slice(S1.i+1);const fin=k===ns-1;if(tail.every(c=>Math.abs(c)<1e-9))s+=K.chu(cx(0),y2,'0',{c:15,dam:last,m:fin?'#2e7d32':'#000'});else s+=hangCot(K,cx,tail,nA-S1.i-1,y2,{dam:last,m:fin?'#2e7d32':'#000'})}
  let ex='Bấm "Bước tiếp" để bắt đầu chia.',ex2='';
  if(n>0&&n<=ns){const S1=D.steps[n-1],lead=n===1?A[0]:D.steps[n-2].rem[S1.i];ex='Bước '+n+': '+hang(lead,nA-S1.i,false)+' : '+hang(B[0],nB,false)+' = '+hang(S1.c,S1.deg,false)+';  nhân '+hang(S1.c,S1.deg,false)+' với ('+dt(B)+') rồi trừ.';
   if(n===ns)ex2='Dư R = '+dt(D.R)+' có bậc nhỏ hơn bậc của đa thức chia → dừng. '+(D.R.every(c=>Math.abs(c)<1e-9)?'Đây là phép chia hết.':'Đây là phép chia có dư.')}
  s+=K.hcn(14,300,612,88,{f:'#f3f6fb',m:'#cfd8dc',r:8})+K.chu(26,326,ex,{a:'start',c:13,dam:1});if(ex2)s+=K.chu(26,350,ex2,{a:'start',c:13,m:'#2e7d32'});
  if(n>=ns)s+=K.chu(26,376,'('+dt(A)+') = ('+dt(B)+')·('+dt(D.Q)+')'+(D.R.every(c=>Math.abs(c)<1e-9)?'':' + ('+dt(D.R)+')'),{a:'start',c:13,m:'#0d47a1'});return s},
 so:(v,st)=>{const [A,B]=VD_CHIA[v.vd-1],D=chiaDT(A,B),xong=st.n>=D.steps.length;return [['A (bị chia)',dt(A)],['B (chia)',dt(B)],['Thương Q',xong?dt(D.Q):'…'],['Dư R',xong?dt(D.R):'…'],['Thử x = 3: A(3) = B(3)·Q(3) + R(3)',xong?(()=>{const h=P=>P.reduce((s,c)=>s*3+c,0),r=h(D.R);return KK.so(h(A))+' = '+KK.so(h(B))+'·'+KK.so(h(D.Q))+(r<0?' − '+KK.so(-r):' + '+KK.so(r))})():'…']]}});

/* ===== Bài 30: xác suất – túi bi ===== */
S.them({id:'t7_xacsuat_bi',mon:'Toán',lop:[7],bai:'Bài 30',ten:'Xác suất lấy được viên bi đỏ',
 mota:'Kéo thanh trượt để đổi số bi mỗi màu (các viên bi giống nhau về kích thước). Biến cố "Lấy được bi đỏ" có xác suất P = số bi đỏ : tổng số bi. Bấm lấy thử nhiều lần: tần suất lấy được bi đỏ dần gần với xác suất.',kt:[620,380],
 tham:{d:{min:0,max:10,buoc:1,mac:3,ten:'Bi đỏ'},x:{min:0,max:10,buoc:1,mac:5,ten:'Bi xanh'},v:{min:0,max:10,buoc:1,mac:2,ten:'Bi vàng'}},trangthai:()=>({lan:0,trung:0,cuoi:-1}),khiDoi:(v,st)=>{st.lan=0;st.trung=0;st.cuoi=-1},
 nut:[{ten:'Xoá kết quả',lam:(v,st)=>{st.lan=0;st.trung=0;st.cuoi=-1}},{ten:'Lấy 1 viên (rồi trả lại)',lam:(v,st)=>{const n=v.d+v.x+v.v;if(!n)return;const r=Math.floor(Math.random()*n);st.cuoi=r;st.lan++;if(r<v.d)st.trung++}},
  {ten:'Lấy thử 100 lần',lam:(v,st)=>{const n=v.d+v.x+v.v;if(!n)return;for(let i=0;i<100;i++){const r=Math.floor(Math.random()*n);st.cuoi=r;st.lan++;if(r<v.d)st.trung++}}}],
 ve:(v,st,t,K)=>{const n=v.d+v.x+v.v,MAU=['#e53935','#1e88e5','#fdd835'];let s='';
  s+=`<path d="M60 80 Q40 80 40 120 L40 340 Q40 368 70 368 L290 368 Q320 368 320 340 L320 120 Q320 80 300 80 Z" fill="#efebe9" stroke="#6d4c41" stroke-width="2.5"/>`+K.hcn(90,66,180,18,{f:'#d7ccc8',m:'#6d4c41',r:6});
  for(let i=0;i<n;i++){const c=i<v.d?0:i<v.d+v.x?1:2,col=i%6,row=Math.floor(i/6),X=72+col*44,Y=342-row*48;s+=K.tron(X,Y,17,{f:MAU[c],m:i===st.cuoi?'#000':'#00000055',w:i===st.cuoi?3.5:1})}
  if(!n)s+=K.chu(180,230,'Túi rỗng',{c:16,m:'#999'});
  const X=350;s+=K.chu(X,40,'Biến cố A: "Lấy được bi đỏ"',{a:'start',c:14,dam:1});
  s+=K.chu(X,80,'P(A) =',{a:'start',c:16,dam:1})+ps(K,X+90,78,'số bi đỏ','tổng số bi',{c:12});if(n)s+=K.chu(X+150,80,'=',{a:'start',c:16})+ps(K,X+180,78,v.d,n,{c:16,dam:1,m:'#c62828'})+K.chu(X+205,80,'= '+KK.so(v.d/n,3),{a:'start',c:15,dam:1});else s+=K.chu(X,112,'Túi rỗng: chưa có phép thử để tính xác suất',{a:'start',c:12,m:'#c62828'});
  const B0=330,HH=170;s+=K.duong(X,B0,X+250,B0,{w:1.3});
  const pl=n?v.d/n:0,ts=st.lan?st.trung/st.lan:0;s+=K.hcn(X+30,B0-pl*HH,60,pl*HH,{f:'#ef9a9a',m:'#c62828'})+K.chu(X+60,B0+18,'Xác suất',{c:12})+K.chu(X+60,B0-pl*HH-6,KK.so(pl,3),{c:12,dam:1});
  s+=K.hcn(X+150,B0-ts*HH,60,ts*HH,{f:'#90caf9',m:'#1565c0'})+K.chu(X+180,B0+18,'Tần suất',{c:12})+K.chu(X+180,B0-ts*HH-6,st.lan?KK.so(ts,3):'–',{c:12,dam:1});
  s+=K.duong(X,B0-HH,X+250,B0-HH,{m:'#bdbdbd',d:1,w:1})+K.chu(X-4,B0-HH+4,'1',{a:'end',c:11})+K.chu(X-4,B0+4,'0',{a:'end',c:11});
  if(st.cuoi>=0)s+=K.chu(X,130,'Lần cuối lấy được: bi '+(st.cuoi<v.d?'đỏ':st.cuoi<v.d+v.x?'xanh':'vàng'),{a:'start',c:13});return s},
 so:(v,st)=>{const n=v.d+v.x+v.v;return [['Tổng số bi',String(n)],['Số bi đỏ',String(v.d)],['P(bi đỏ)',n?frs(v.d,n)+' ≈ '+KK.so(v.d/n,3):'–'],['Số lần lấy',String(st.lan)],['Số lần được bi đỏ',String(st.trung)],['Tần suất',st.lan?KK.so(st.trung/st.lan,3):'–']]}});

/* ===== Bài 29–30 / HĐTN: vòng quay may mắn ===== */
const BIENCO=[['Số chẵn',k=>k%2===0],['Số chia hết cho 3',k=>k%3===0],['Số nguyên tố',k=>k>1&&[2,3,5,7,11].includes(k)],['Số lớn hơn 20 (biến cố không thể)',k=>k>20],['Số nhỏ hơn 13 (biến cố chắc chắn)',k=>k<13]];
S.them({id:'t7_vongquay',mon:'Toán',lop:[7],bai:'Bài 30',ten:'Vòng quay may mắn: biến cố và xác suất',
 mota:'Vòng quay chia n hình quạt bằng nhau ghi số 1 đến n. Chọn biến cố, bấm Chạy để quay liên tục (hoặc quay nhanh 100 lần). Xác suất = số ô thuận lợi : n; biến cố không thể có xác suất 0, biến cố chắc chắn có xác suất 1. Tần suất thực nghiệm dần gần xác suất.',kt:[620,400],hoatHinh:true,
 tham:{n:{min:2,max:12,buoc:1,mac:8,ten:'Số ô n'},bc:{min:1,max:5,buoc:1,mac:1,ten:'Biến cố số'}},trangthai:()=>({goc:0,w:0,cho:0,lan:0,trung:0,kq:0}),khiDoi:(v,st)=>{st.lan=0;st.trung=0;st.kq=0},
 buoc:(v,st,dt)=>{if(st.w>0){st.goc=(st.goc+st.w*dt)%360;st.w-=320*dt;if(st.w<=0){st.w=0;const a=((360-st.goc)%360+360)%360,i=Math.floor(a/(360/v.n))%v.n;st.kq=i+1;st.lan++;if(BIENCO[v.bc-1][1](i+1))st.trung++;st.cho=0.8}}else{st.cho-=dt;if(st.cho<=0)st.w=480+Math.random()*420}},
 nut:[{ten:'Xoá kết quả',lam:(v,st)=>{st.lan=0;st.trung=0;st.kq=0}},{ten:'Quay nhanh 100 lần',lam:(v,st)=>{let i=0;for(let k=0;k<100;k++){i=Math.floor(Math.random()*v.n);st.lan++;if(BIENCO[v.bc-1][1](i+1))st.trung++}st.kq=i+1;st.w=0;st.cho=0.8;st.goc=(360-(i+0.5)*360/v.n)%360}}],
 ve:(v,st,t,K)=>{const n=v.n,cx=190,cy=215,R=160,f=BIENCO[v.bc-1][1];let s='';const P=(g,r)=>{const a=(g+st.goc)*Math.PI/180;return [cx+r*Math.sin(a),cy-r*Math.cos(a)]};
  for(let i=0;i<n;i++){const a1=i*360/n,a2=(i+1)*360/n,A=P(a1,R),B=P(a2,R),ok=f(i+1);s+=`<path d="M${cx} ${cy} L${A[0].toFixed(1)} ${A[1].toFixed(1)} A${R} ${R} 0 0 1 ${B[0].toFixed(1)} ${B[1].toFixed(1)} Z" fill="${ok?'#ffcc80':'#e3f2fd'}" stroke="#455a64" stroke-width="1.5"/>`;
   const L=P((a1+a2)/2,R*0.7);s+=K.chu(L[0],L[1]+7,i+1,{c:20,dam:1,m:ok?'#e65100':'#1565c0'})}
  s+=K.tron(cx,cy,R,{m:'#263238',w:3})+K.tron(cx,cy,10,{f:'#263238'});s+=K.da([[cx,cy-R+18],[cx-13,cy-R-14],[cx+13,cy-R-14]],{f:'#d32f2f',m:'#b71c1c'});
  const thuan=[];for(let k=1;k<=n;k++)if(f(k))thuan.push(k);const X=380;
  s+=K.chu(X,40,'Biến cố:',{a:'start',c:13,dam:1})+K.chu(X,60,BIENCO[v.bc-1][0],{a:'start',c:12,dam:1,m:'#6a1b9a'})+K.chu(X,80,'(ô màu cam là kết quả thuận lợi)',{a:'start',c:11,m:'#555'});
  s+=K.chu(X,104,'Kết quả thuận lợi:',{a:'start',c:12});const L1=thuan.slice(0,6).join('; '),L2=thuan.slice(6).join('; ');s+=K.chu(X,122,thuan.length?L1+(L2?';':''):'không có',{a:'start',c:12,dam:1});if(L2)s+=K.chu(X,140,L2,{a:'start',c:12,dam:1});
  s+=K.chu(X,180,'P = ',{a:'start',c:16,dam:1})+ps(K,X+52,178,thuan.length,n,{c:16,dam:1,m:'#c62828'})+K.chu(X+75,180,'= '+KK.so(thuan.length/n,3),{a:'start',c:16,dam:1});
  s+=K.chu(X,224,'Đã quay: '+st.lan+' lần',{a:'start',c:13})+K.chu(X,246,'Biến cố xảy ra: '+st.trung+' lần',{a:'start',c:13})+K.chu(X,268,'Tần suất: '+(st.lan?KK.so(st.trung/st.lan,3):'–'),{a:'start',c:13,dam:1,m:'#1565c0'});
  if(st.kq)s+=K.chu(X,300,'Kết quả lần cuối: '+st.kq,{a:'start',c:14,dam:1,m:'#e65100'});
  s+=K.chu(X,340,thuan.length===0?'→ Biến cố không thể (P = 0)':thuan.length===n?'→ Biến cố chắc chắn (P = 1)':'→ Biến cố ngẫu nhiên (0 < P < 1)',{a:'start',c:13,dam:1,m:'#2e7d32'});return s},
 so:(v,st)=>{const f=BIENCO[v.bc-1][1];let m=0;for(let k=1;k<=v.n;k++)if(f(k))m++;return [['Số ô thuận lợi',m+' / '+v.n],['Xác suất',m+'/'+v.n+' = '+KK.so(m/v.n,3)],['Số lần quay',String(st.lan)],['Tần suất',st.lan?KK.so(st.trung/st.lan,3):'–']]}});

/* ===== Bài 33: bất đẳng thức tam giác – ba thanh ===== */
S.them({id:'t7_bdt_tamgiac',mon:'Toán',lop:[7],bai:'Bài 33',ten:'Ba thanh có khép thành tam giác không?',
 mota:'Đặt thanh AB dài c; thanh AC dài b quay quanh A, thanh BC dài a quay quanh B (hai đường tròn nét đứt). Hai thanh chỉ gặp nhau tạo thành tam giác khi mỗi cạnh nhỏ hơn tổng hai cạnh kia: |a − b| < c < a + b.',kt:[620,400],
 tham:{a:{min:1,max:12,buoc:1,mac:5,ten:'a = BC'},b:{min:1,max:12,buoc:1,mac:4,ten:'b = AC'},c:{min:1,max:12,buoc:1,mac:7,ten:'c = AB'}},
 ve:(v,st,t,K)=>{const {a,b,c}=v,U=24,Y=350,Ax=320-c*U/2,Bx=320+c*U/2;let s='';
  s+=K.tron(Ax,Y,b*U,{m:'#43a047',w:1,d:1})+K.tron(Bx,Y,a*U,{m:'#1e88e5',w:1,d:1});s+=K.duong(0,Y,620,Y,{m:'#eeeeee',w:1});
  s+=K.duong(Ax,Y,Bx,Y,{m:'#e53935',w:7});const xc=(b*b-a*a+c*c)/(2*c),h2=b*b-xc*xc,ok=a+b>c&&b+c>a&&a+c>b;
  if(ok){const h=Math.sqrt(h2),Cx=Ax+xc*U,Cy=Y-h*U;s+=K.da([[Ax,Y],[Bx,Y],[Cx,Cy]],{f:'rgba(255,235,59,.25)',m:'none'});s+=K.duong(Ax,Y,Cx,Cy,{m:'#43a047',w:7})+K.duong(Bx,Y,Cx,Cy,{m:'#1e88e5',w:7});
   s+=K.tron(Cx,Cy,5,{f:'#000'})+K.chu(Cx,Cy-12,'C',{c:15,dam:1});s+=K.chu((Ax+Cx)/2-10,(Y+Cy)/2,'b = '+b,{a:'end',c:13,m:'#2e7d32',dam:1})+K.chu((Bx+Cx)/2+10,(Y+Cy)/2,'a = '+a,{a:'start',c:13,m:'#1565c0',dam:1})}
  else{s+=K.duong(Ax,Y-12,Ax+b*U,Y-12,{m:'#43a047',w:6})+K.duong(Bx,Y-32,Bx-a*U,Y-32,{m:'#1e88e5',w:6});
   s+=K.chu(Ax+b*U/2,Y-18,'b = '+b,{c:12,m:'#2e7d32',dam:1})+K.chu(Bx-a*U/2,Y-41,'a = '+a,{c:12,m:'#1565c0',dam:1});
   const bang=a+b===c||b+c===a||a+c===b;s+=K.chu(310,44,a+b<=c?'a + b = '+(a+b)+(a+b===c?' = ':' < ')+'c':(b+c<=a?'b + c = '+(b+c)+(b+c===a?' = ':' < ')+'a':'a + c = '+(a+c)+(a+c===b?' = ':' < ')+'b'),{c:13,m:'#c62828',dam:1});s+=K.chu(310,64,bang?'hai thanh chỉ chạm nhau trên AB: A, B, C thẳng hàng, không tạo thành tam giác':(a+b<c?'hai thanh duỗi thẳng vẫn không chạm nhau':'một thanh quá dài, hai thanh kia không chạm nhau'),{c:12,m:'#c62828'})}
  s+=K.tron(Ax,Y,5,{f:'#000'})+K.tron(Bx,Y,5,{f:'#000'})+K.chu(Ax-8,Y+20,'A',{c:15,dam:1})+K.chu(Bx+8,Y+20,'B',{c:15,dam:1})+K.chu(320,Y+22,'c = '+c,{c:13,m:'#c62828',dam:1});
  s+=K.chu(310,22,ok?'Khép được thành tam giác ABC':'Không khép được thành tam giác',{c:16,dam:1,m:ok?'#2e7d32':'#c62828'});return s},
 so:v=>{const {a,b,c}=v,cmp=(x,y)=>x>y?'>':x<y?'<':'=';return [['a + b ? c',(a+b)+' '+cmp(a+b,c)+' '+c],['b + c ? a',(b+c)+' '+cmp(b+c,a)+' '+a],['a + c ? b',(a+c)+' '+cmp(a+c,b)+' '+b],['|a − b| < c < a + b',Math.abs(a-b)+' < '+c+' < '+(a+b)+(Math.abs(a-b)<c&&c<a+b?' đúng':' sai')],['Kết luận',a+b>c&&b+c>a&&a+c>b?'là tam giác':'không là tam giác']]}});

/* ===== Bài 36: khai triển / gấp hình hộp chữ nhật ===== */
S.them({id:'t7_hop_khaitrien',mon:'Toán',lop:[7],bai:'Bài 36',ten:'Gấp hình khai triển thành hình hộp chữ nhật',
 mota:'Kéo "Độ gấp" (hoặc bấm Chạy) để gấp tấm bìa gồm 6 hình chữ nhật thành hình hộp chữ nhật có ba kích thước a, b, c. Diện tích xung quanh = 2(a + b)·c; diện tích toàn phần thêm hai đáy 2ab; thể tích V = a·b·c.',kt:[640,420],hoatHinh:true,
 tham:{a:{min:2,max:6,buoc:1,mac:4,ten:'Dài a'},b:{min:1,max:5,buoc:1,mac:3,ten:'Rộng b'},c:{min:1,max:5,buoc:1,mac:2,ten:'Cao c'},g:{min:0,max:100,buoc:1,mac:35,ten:'Độ gấp',dv:'%'}},
 trangthai:()=>({h:1,gf:null}),buoc:(v,st,dt)=>{if(st.gf==null)st.gf=v.g;st.gf+=st.h*dt*35;if(st.gf>=100){st.gf=100;st.h=-1}if(st.gf<=0){st.gf=0;st.h=1}v.g=Math.round(st.gf)},khiDoi:(v,st)=>{st.gf=null},
 ve:(v,st,t,K)=>{const {a,b,c}=v;const mat=ph=>{const C=Math.cos(ph),S_=Math.sin(ph),C2=Math.cos(2*ph),S2=Math.sin(2*ph);return [
   ['Đáy','#90caf9',[[0,0,0],[a,0,0],[a,b,0],[0,b,0]]],
   ['Trước','#a5d6a7',[[0,0,0],[a,0,0],[a,-c*C,c*S_],[0,-c*C,c*S_]]],
   ['Sau','#ffcc80',[[0,b,0],[a,b,0],[a,b+c*C,c*S_],[0,b+c*C,c*S_]]],
   ['Trái','#ce93d8',[[0,0,0],[0,b,0],[-c*C,b,c*S_],[-c*C,0,c*S_]]],
   ['Phải','#fff59d',[[a,0,0],[a,b,0],[a+c*C,b,c*S_],[a+c*C,0,c*S_]]],
   ['Nắp','#ef9a9a',[[0,b+c*C,c*S_],[a,b+c*C,c*S_],[a,b+c*C+b*C2,c*S_+b*S2],[0,b+c*C+b*C2,c*S_+b*S2]]]]};
  const al=0.55,el=0.6,ca=Math.cos(al),sa=Math.sin(al),ce=Math.cos(el),se=Math.sin(el);
  const pr=p=>{const x=p[0]-a/2,y=p[1]-b/2,z=p[2],f=-sa*x+ca*y;return [ca*x+sa*y,z*ce+f*se,f*ce-z*se]};
  let mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;[0,0.2,0.4,0.6,0.8,1].map(u=>u*Math.PI/2).forEach(ph=>mat(ph).forEach(m=>m[2].forEach(p=>{const q=pr(p);mnx=Math.min(mnx,q[0]);mxx=Math.max(mxx,q[0]);mny=Math.min(mny,q[1]);mxy=Math.max(mxy,q[1])})));
  const U=Math.min(560/(mxx-mnx),330/(mxy-mny)),ox=320-U*(mnx+mxx)/2,oy=50+U*mxy+((330-U*(mxy-mny))/2);
  const ph=v.g/100*Math.PI/2,M=mat(ph).map(m=>{const q=m[2].map(pr);return {n:m[0],f:m[1],q,d:q.reduce((s,z)=>s+z[2],0)/4}});M.sort((x,y)=>y.d-x.d);let s='';
  M.forEach(m=>{const P=m.q.map(z=>[ox+U*z[0],oy-U*z[1]]);s+=K.da(P,{f:m.f,m:'#37474f',w:1.4});const cxp=P.reduce((s_,z)=>s_+z[0],0)/4,cyp=P.reduce((s_,z)=>s_+z[1],0)/4;
   const ar=Math.abs((P[1][0]-P[0][0])*(P[3][1]-P[0][1])-(P[3][0]-P[0][0])*(P[1][1]-P[0][1]));if(ar>900)s+=K.chu(cxp,cyp+4,m.n,{c:11,m:'#263238',dam:1})});
  s+=K.chu(320,24,'Hình hộp chữ nhật a × b × c = '+a+' × '+b+' × '+c+'  (độ gấp '+v.g+'%)',{c:14,dam:1});return s},
 so:v=>{const {a,b,c}=v;return [['S xung quanh = 2(a + b)c',String(2*(a+b)*c)],['S hai đáy = 2ab',String(2*a*b)],['S toàn phần',String(2*(a+b)*c+2*a*b)],['Thể tích V = abc',String(a*b*c)],['Số mặt / cạnh / đỉnh','6 / 12 / 8']]}});

/* ===== Bài 36: đếm khối lập phương đơn vị – thể tích ===== */
S.them({id:'t7_khoi_donvi',mon:'Toán',lop:[7],bai:'Bài 36',ten:'Xếp khối lập phương đơn vị – thể tích hình hộp',
 mota:'Bấm Chạy để xếp các khối lập phương cạnh 1 cm vào hình hộp a × b × c (cm): mỗi lớp có a·b khối, có c lớp nên có a·b·c khối. Thể tích hình hộp chữ nhật V = a·b·c (cm³); hình lập phương cạnh a có V = a³.',kt:[620,360],hoatHinh:true,
 tham:{a:{min:1,max:6,buoc:1,mac:4,ten:'Dài a',dv:'cm'},b:{min:1,max:5,buoc:1,mac:3,ten:'Rộng b',dv:'cm'},c:{min:1,max:5,buoc:1,mac:3,ten:'Cao c',dv:'cm'}},
 trangthai:()=>({dem:1e9}),khiDoi:(v,st)=>{st.dem=1e9},buoc:(v,st,dt)=>{const T=v.a*v.b*v.c;if(st.dem>=T+12)st.dem=0;st.dem+=dt*8},
 nut:[{ten:'Xếp lại từ đầu',lam:(v,st)=>{st.dem=0}}],
 ve:(v,st,t,K)=>{const {a,b,c}=v,U=34,X0=95,Y0=320,k=0.5*Math.SQRT1_2,P=(x,y,z)=>[X0+U*(x+k*y),Y0-U*(z+k*y)];const T=a*b*c,dm=Math.min(T,Math.floor(st.dem));let s='';
  const E=[[[0,0,0],[a,0,0]],[[a,0,0],[a,b,0]],[[a,b,0],[0,b,0]],[[0,b,0],[0,0,0]],[[0,0,c],[a,0,c]],[[a,0,c],[a,b,c]],[[a,b,c],[0,b,c]],[[0,b,c],[0,0,c]],[[0,0,0],[0,0,c]],[[a,0,0],[a,0,c]],[[a,b,0],[a,b,c]],[[0,b,0],[0,b,c]]];
  E.forEach(e=>{const p=P(...e[0]),q=P(...e[1]);s+=K.duong(p[0],p[1],q[0],q[1],{m:'#b0bec5',w:1,d:1})});
  const MZ=['#90caf9','#a5d6a7','#ffcc80','#ce93d8','#fff59d'];
  for(let y=b-1;y>=0;y--)for(let z=0;z<c;z++)for(let x=0;x<a;x++){const id=z*a*b+y*a+x;if(id>=dm)continue;const f=MZ[z%5];
   s+=K.da([P(x,y,z),P(x+1,y,z),P(x+1,y,z+1),P(x,y,z+1)],{f,m:'#37474f',w:1})+K.da([P(x,y,z+1),P(x+1,y,z+1),P(x+1,y+1,z+1),P(x,y+1,z+1)],{f:'#ffffffaa',m:'#37474f',w:1})+K.da([P(x+1,y,z),P(x+1,y+1,z),P(x+1,y+1,z+1),P(x+1,y,z+1)],{f:'#00000022',m:'#37474f',w:1})}
  [[[0,0,0],[a,0,0]],[[a,0,0],[a,b,0]],[[a,0,0],[a,0,c]],[[0,0,0],[0,0,c]],[[0,0,c],[a,0,c]],[[a,0,c],[a,b,c]],[[a,b,0],[a,b,c]],[[a,b,c],[0,b,c]],[[0,b,c],[0,0,c]]].forEach(e=>{const p=P(...e[0]),q=P(...e[1]);s+=K.duong(p[0],p[1],q[0],q[1],{m:'#263238',w:1.8})});
  const p1=P(a/2,0,0),p2=P(a,b/2,0),p3=P(0,0,c/2);s+=K.chu(p1[0],p1[1]+18,'a = '+a+' cm',{c:12,dam:1})+K.chu(p2[0]+10,p2[1]+12,'b = '+b+' cm',{a:'start',c:12,dam:1})+K.chu(p3[0]-8,p3[1],'c = '+c+' cm',{a:'end',c:12,dam:1});
  const X=385;s+=K.hcn(X-12,40,240,180,{f:'#f3f6fb',m:'#cfd8dc',r:8});
  s+=K.chu(X,68,'Mỗi lớp: '+a+' × '+b+' = '+(a*b)+' khối',{a:'start',c:13})+K.chu(X,94,'Số lớp: '+c,{a:'start',c:13})+K.chu(X,124,'V = '+a+' · '+b+' · '+c+' = '+T+' cm³',{a:'start',c:16,dam:1,m:'#1565c0'});
  s+=K.chu(X,160,'Đã xếp: '+dm+' / '+T+' khối',{a:'start',c:13,dam:1,m:'#e65100'})+K.chu(X,186,'(lớp '+Math.min(c,Math.floor(dm/(a*b))+(dm%(a*b)?1:0))+' / '+c+')',{a:'start',c:12,m:'#555'});
  if(a===b&&b===c)s+=K.chu(X,250,'Hình lập phương: V = '+a+'³ = '+T+' cm³',{a:'start',c:13,dam:1,m:'#2e7d32'});return s},
 so:(v,st)=>{const T=v.a*v.b*v.c;return [['Khối mỗi lớp',String(v.a*v.b)],['Số lớp',String(v.c)],['V = a·b·c',T+' cm³'],['Đã xếp',Math.min(T,Math.floor(st.dem))+' khối']]}});

/* ===== Bài 37: lăng trụ đứng tam giác / tứ giác ===== */
const DAY_LT={3:{ten:'tam giác vuông (cạnh 3, 4, 5)',p:[[0,0],[4,0],[4,3]],S:6},4:{ten:'hình thang vuông (đáy 5 và 2, cao 4)',p:[[0,0],[5,0],[5,4],[3,4]],S:14}};
S.them({id:'t7_langtru',mon:'Toán',lop:[7],bai:'Bài 37',ten:'Hình lăng trụ đứng: diện tích xung quanh và thể tích',
 mota:'Chọn đáy (3: tam giác, 4: tứ giác) và chiều cao h. Các mặt bên là hình chữ nhật; trải ra được một hình chữ nhật dài bằng chu vi đáy C, rộng h, nên S xq = C·h. Thể tích V = S đáy · h. Nét đứt là cạnh khuất.',kt:[640,400],
 tham:{loai:{min:3,max:4,buoc:1,mac:3,ten:'Số cạnh đáy'},h:{min:1,max:8,buoc:1,mac:5,ten:'Chiều cao h',dv:'cm'}},
 ve:(v,st,t,K)=>{const D=DAY_LT[v.loai],h=v.h,pts=D.p,n=pts.length,U=26,X0=50,Y0=370,k=0.6,P=(x,y,z)=>[X0+U*(x+k*y),Y0-U*(z+k*y)];let s='';
  const side=pts.map((p,i)=>{const q=pts[(i+1)%n];return Math.hypot(q[0]-p[0],q[1]-p[1])}),C=side.reduce((a,b)=>a+b,0);
  const vis=pts.map((p,i)=>{const q=pts[(i+1)%n],nx=q[1]-p[1],ny=-(q[0]-p[0]);return k*nx-ny>1e-9});
  const L=(p,q,o)=>K.duong(p[0],p[1],q[0],q[1],o);
  for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],prev=(i-1+n)%n;if(!vis[i])s+=L(P(p[0],p[1],0),P(q[0],q[1],0),{d:1,w:1.2,m:'#546e7a'});if(!vis[i]&&!vis[prev])s+=L(P(p[0],p[1],0),P(p[0],p[1],h),{d:1,w:1.2,m:'#546e7a'})}
  for(let i=0;i<n;i++)if(vis[i]){const p=pts[i],q=pts[(i+1)%n];s+=K.da([P(p[0],p[1],0),P(q[0],q[1],0),P(q[0],q[1],h),P(p[0],p[1],h)],{f:C6[i]+'55',m:'none'})}
  s+=K.da(pts.map(p=>P(p[0],p[1],h)),{f:'#eceff1aa',m:'none'});
  for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],prev=(i-1+n)%n;s+=L(P(p[0],p[1],h),P(q[0],q[1],h),{w:1.8});if(vis[i])s+=L(P(p[0],p[1],0),P(q[0],q[1],0),{w:1.8});if(vis[i]||vis[prev])s+=L(P(p[0],p[1],0),P(p[0],p[1],h),{w:1.8})}
  const e0=P(pts[0][0],pts[0][1],0),e1=P(pts[0][0],pts[0][1],h);s+=K.chu(e0[0]-8,(e0[1]+e1[1])/2,'h = '+h,{a:'end',c:13,dam:1,m:'#c62828'});
  s+=K.chu(20,24,'Đáy: '+D.ten,{a:'start',c:13,dam:1});
  const X2=320,U2=18,Yt=70;let x=X2;s+=K.chu(X2,Yt-10,'Trải các mặt bên ra:',{a:'start',c:12,m:'#555'});
  side.forEach((w,i)=>{s+=K.hcn(x,Yt,w*U2,h*U2,{f:C6[i]+'55',m:'#37474f',w:1.4})+K.chu(x+w*U2/2,Yt+h*U2+16,KK.so(w,2),{c:12,m:C6[i],dam:1});x+=w*U2});
  s+=K.chu(X2-6,Yt+h*U2/2+4,'h',{a:'end',c:13,dam:1,m:'#c62828'});s+=K.mui(X2,Yt+h*U2+30,x,Yt+h*U2+30,'#37474f',1.2)+K.mui(x,Yt+h*U2+30,X2,Yt+h*U2+30,'#37474f',1.2);
  s+=K.chu((X2+x)/2,Yt+h*U2+48,'C = '+side.map(w=>KK.so(w,2)).join(' + ')+' = '+KK.so(C,2)+' cm',{c:12,dam:1});
  const yb=Yt+h*U2+80;s+=K.chu(X2,yb,'S xq = C · h = '+KK.so(C,2)+' · '+h+' = '+KK.so(C*h,2)+' cm²',{a:'start',c:14,dam:1,m:'#1565c0'});
  s+=K.chu(X2,yb+26,'V = S đáy · h = '+D.S+' · '+h+' = '+(D.S*h)+' cm³',{a:'start',c:14,dam:1,m:'#2e7d32'});return s},
 so:v=>{const D=DAY_LT[v.loai],n=D.p.length;let C=0;for(let i=0;i<n;i++){const p=D.p[i],q=D.p[(i+1)%n];C+=Math.hypot(q[0]-p[0],q[1]-p[1])}
  return [['Chu vi đáy C',KK.so(C,2)+' cm'],['S đáy',D.S+' cm²'],['S xung quanh',KK.so(C*v.h,2)+' cm²'],['S toàn phần',KK.so(C*v.h+2*D.S,2)+' cm²'],['Thể tích V',(D.S*v.h)+' cm³']]}});
})();
;
/* TLGV_SIM – nhóm t8: Toán 8 (Kết nối tri thức) – nhân đa thức, hằng đẳng thức qua diện tích/thể tích, phân thức, phương trình bậc nhất, hàm số bậc nhất, biểu đồ, xác suất, Pythagore, hình chóp đều */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM,KK=S.K;
const am=s=>String(s).replace(/^-/,'−');
const so=(x,d)=>KK.so(x,d==null?2:d);
const gcd=(a,b)=>{a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b){const t=a%b;a=b;b=t}return a};
const frs=(p,q)=>{p=Math.round(p);q=Math.round(q);if(q===0)return '?';if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?am(p):am(p)+'/'+q};
/* số hữu tỉ p/q (p, q nguyên): thập phân hữu hạn ≤ 2 chữ số thì ghi số thập phân, ngược lại ghi phân số (tránh làm tròn sai) */
const sx=(p,q)=>{p=Math.round(p);q=Math.round(q);const v=p/q;return Math.abs(v*100-Math.round(v*100))<1e-9?so(v,2):frs(p,q)};
/* dấu '=' nếu giá trị đúng bằng số hiển thị (≤ 2 chữ số thập phân), ngược lại '≈' */
const xd=x=>Math.abs(x*100-Math.round(x*100))<1e-9?'= ':'≈ ';
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const rad=d=>d*Math.PI/180;
const sh=(h,f)=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).map(x=>Math.round(f>0?x+(255-x)*f:x*(1+f)));return 'rgb('+c.join(',')+')'};
/* biểu thức ax + b (biến tuỳ chọn) */
const ptb=(a,b,x)=>{x=x||'x';let s='';if(Math.abs(a)>1e-9)s=(a===1?'':a===-1?'−':so(a))+x;if(Math.abs(b)>1e-9)s+=s?(b>0?' + '+so(b):' − '+so(-b)):so(b);return s||'0'};
const ps=(K,x,y,tu,mau,o={})=>{const c=o.c||14,w=Math.max(String(tu).length,String(mau).length)*c*0.6+6;return K.chu(x,y-5,tu,{c,m:o.m,dam:o.dam})+K.duong(x-w/2,y,x+w/2,y,{m:o.m||'#000',w:1.2})+K.chu(x,y+c+1,mau,{c,m:o.m,dam:o.dam})};
const gt=(cx,cy,ang,inner)=>`<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${ang.toFixed(1)})">${inner}</g>`;
/* ---- 3D: phép chiếu song song (xoay quanh trục đứng φ, nhìn xuống góc θ) ---- */
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const CAM=(phi,th,cx,cy,sc)=>{const f=rad(phi),t=rad(th),c=Math.cos(f),s=Math.sin(f),ct=Math.cos(t),st=Math.sin(t);return {p:P=>[cx+sc*(P[0]*c-P[1]*s),cy-sc*(P[2]*ct+(P[0]*s+P[1]*c)*st)],v:[-ct*s,-ct*c,st]}};
/* đa diện lồi: mặt liệt kê ngược chiều kim đồng hồ khi nhìn từ ngoài; cạnh khuất vẽ nét đứt */
const DADIEN=(K,cm,V,F,o={})=>{const P=V.map(cm.p);let s='';const vis=F.map(f=>dot(cross(sub(V[f[1]],V[f[0]]),sub(V[f[2]],V[f[0]])),cm.v)>1e-9);
 F.forEach((f,i)=>{const col=typeof o.fill==='function'?o.fill(i,vis[i]):o.fill;if(vis[i]&&col)s+=K.da(f.map(j=>P[j]),{f:col,m:'none',w:0})});
 const E={};F.forEach((f,i)=>f.forEach((a,k)=>{const b=f[(k+1)%f.length],key=Math.min(a,b)+'_'+Math.max(a,b);if(!E[key])E[key]={a,b,v:false};E[key].v=E[key].v||vis[i]}));
 Object.keys(E).forEach(k=>{const e=E[k];s+=K.duong(P[e.a][0],P[e.a][1],P[e.b][0],P[e.b][1],{m:o.m||'#263238',w:e.v?1.8:1.1,d:!e.v})});return {s,P,vis}};
const HOPV=(o,d)=>{const [x,y,z]=o,[a,b,c]=d;return [[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z],[x,y,z+c],[x+a,y,z+c],[x+a,y+b,z+c],[x,y+b,z+c]]};
const HOPF=[[0,3,2,1],[4,5,6,7],[0,1,5,4],[2,3,7,6],[0,4,7,3],[1,2,6,5]],HOPSH=[-0.35,0.45,0.1,0.1,-0.12,-0.12];
/* hộp chữ nhật đặc (chỉ vẽ mặt nhìn thấy) */
const HOP=(K,cm,o,d,col)=>{const V=HOPV(o,d),P=V.map(cm.p);let s='';HOPF.forEach((f,i)=>{if(dot(cross(sub(V[f[1]],V[f[0]]),sub(V[f[2]],V[f[0]])),cm.v)>1e-9)s+=K.da(f.map(j=>P[j]),{f:sh(col,HOPSH[i]),m:'#263238',w:1.3})});return s};
const HOPNET=(K,cm,o,d,m)=>{const P=HOPV(o,d).map(cm.p);let s='';[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([a,b])=>s+=K.duong(P[a][0],P[a][1],P[b][0],P[b][1],{m,w:1.4,d:1}));return s};
/* sắp xếp hộp từ xa đến gần (hộp không giao nhau) */
const XEP=(L,v)=>{const n=L.length,sau=(A,B)=>{for(let k=0;k<3;k++){if(A.o[k]+A.d[k]<=B.o[k]+1e-9&&v[k]>0)return true;if(B.o[k]+B.d[k]<=A.o[k]+1e-9&&v[k]<0)return true}return false};
 const out=[],dung=new Array(n).fill(false);for(let r=0;r<n;r++){let pick=-1;for(let i=0;i<n&&pick<0;i++){if(dung[i])continue;let ok=true;for(let j=0;j<n;j++)if(!dung[j]&&j!==i&&sau(L[j],L[i])&&!sau(L[i],L[j])){ok=false;break}if(ok)pick=i}if(pick<0)pick=dung.indexOf(false);dung[pick]=true;out.push(L[pick])}return out};
const nhan=(K,P,txt,c,o={})=>{const dx=P[0]-c[0],dy=P[1]-c[1],L=Math.hypot(dx,dy)||1,r=o.r||14;return K.chu(P[0]+dx/L*r,P[1]+dy/L*r+5,txt,{c:o.c||14,dam:1,ng:1,m:o.m})};
const vuong3=(K,cm,O,u1,u2,r)=>{const A=add(O,mul(u1,r)),B=add(add(O,mul(u1,r)),mul(u2,r)),C=add(O,mul(u2,r));return K.gap([A,B,C].map(cm.p),{m:'#455a64',w:1.1})};
/* chọn tỉ lệ và tâm để toàn bộ hình nằm gọn trong khung [x,y,w,h] (tỉ lệ tối đa cap) */
const FIT=(V,phi,th,bx,cap)=>{const P=V.map(CAM(phi,th,0,0,1).p),xs=P.map(q=>q[0]),ys=P.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),sc=Math.min(cap,bx[2]/Math.max(x1-x0,1e-6),bx[3]/Math.max(y1-y0,1e-6));return CAM(phi,th,bx[0]+bx[2]/2-sc*(x0+x1)/2,bx[1]+bx[3]/2-sc*(y0+y1)/2,sc)};
const unit=a=>{const L=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/L,a[1]/L,a[2]/L]};
const ease=k=>k*k*(3-2*k);
const NEN=x=>x.split('<text ').join('<text stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke" ');

/* =================== Bài 4: nhân đa thức – mô hình diện tích =================== */
S.them({id:'t8_nhan_dt',mon:'Toán',lop:[8],bai:'Bài 4',ten:'Nhân hai đa thức bằng mô hình diện tích',
 mota:'Kéo thanh trượt a, b, c, d. Hình chữ nhật cạnh (a + b) và (c + d) được chia thành 4 hình chữ nhật nhỏ. Diện tích cả hình bằng tổng 4 phần: (a + b)(c + d) = ac + ad + bc + bd – nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích.',kt:[620,380],
 tham:{a:{min:1,max:6,buoc:0.5,mac:4,ten:'a'},b:{min:1,max:6,buoc:0.5,mac:2,ten:'b'},c:{min:1,max:6,buoc:0.5,mac:3,ten:'c'},d:{min:1,max:6,buoc:0.5,mac:2.5,ten:'d'}},
 /* v15.9.212: mặc định 4 miền có diện tích KHÁC NHAU (12; 10; 6; 5) để không ghép nhầm ad với bc. Câu nối hình ↔ đại số trước khi luyện tổng hợp. */
 gv:{muctieu:'Chỉ đúng 4 miền ac, ad, bc, bd trên hình; giải thích vì sao (a + b)(c + d) có hai "tích chéo" ad và bc; dự đoán diện tích tăng bao nhiêu khi đổi một cạnh.',
  hoi:['Giữ b = 2, c = 3, d = 2,5. Chỉ tăng a từ 4 lên 5 thì những miền nào thay đổi? Tổng diện tích tăng bao nhiêu?','Miền nào có một cạnh là a? Miền nào có một cạnh là d?','Vì sao khi nhân (a + b)(c + d) ta được đúng 4 tích?'],cungco:['Nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích.']},
 cau:[{q:'Giữ b = 2, c = 3, d = 2,5. Tăng a từ 4 lên 5. Những miền nào thay đổi diện tích?',mc:['Hai miền có cạnh a: ac và ad','Chỉ miền ac','Hai miền bc và bd','Cả bốn miền'],g:'Chỉ các miền có một cạnh bằng a mới đổi: ac và ad. Miền bc, bd giữ nguyên vì b, c, d không đổi.'},
  {q:'Cũng thay đổi đó (a: 4 → 5; b = 2, c = 3, d = 2,5), tổng diện tích tăng bao nhiêu?',mc:['5,5','3','2,5','1'],g:'Thêm một dải rộng 1 (phần a tăng) và cao c + d = 3 + 2,5 = 5,5 nên diện tích tăng 1 × 5,5 = 5,5. Kiểm tra: (4 + 2)(3 + 2,5) = 33; (5 + 2)(3 + 2,5) = 38,5; 38,5 − 33 = 5,5.'},
  {q:'Giữ a = 5, b = 2, c = 3. Tăng d từ 2,5 lên 3. Diện tích tăng bao nhiêu?',mc:['3,5','2,5','0,5','7'],g:'Chỉ các miền có cạnh d (ad và bd) thay đổi: dải cao 0,5 và rộng a + b = 7 nên tăng 7 × 0,5 = 3,5.'}],
 ve:(v,st,t,K)=>{const sc=Math.min(400/(v.a+v.b),260/(v.c+v.d)),X=150,Y=40,wa=v.a*sc,wb=v.b*sc,hc=v.c*sc,hd=v.d*sc;let s='';
  const o=[[X,Y,wa,hc,'#bbdefb','a·c',v.a*v.c],[X+wa,Y,wb,hc,'#c8e6c9','b·c',v.b*v.c],[X,Y+hc,wa,hd,'#fff9c4','a·d',v.a*v.d],[X+wa,Y+hc,wb,hd,'#ffccbc','b·d',v.b*v.d]];
  o.forEach(r=>{s+=K.hcn(r[0],r[1],r[2],r[3],{f:r[4],m:'#37474f',w:1.5});const cx=r[0]+r[2]/2,cy=r[1]+r[3]/2;if(r[2]>=64&&r[3]>=40)s+=K.chu(cx,cy-3,r[5],{c:15,dam:1})+K.chu(cx,cy+15,'= '+so(r[6]),{c:13});else if(r[2]>=26&&r[3]>=17)s+=K.chu(cx,cy+5,r[5].replace('·',''),{c:12,dam:1})});
  s+=K.chu(X+wa/2,Y-10,(wa>=48?'a = '+so(v.a):'a'),{m:'#1565c0',dam:1})+K.chu(X+wa+wb/2,Y-10,(wb>=48?'b = '+so(v.b):'b'),{m:'#2e7d32',dam:1});
  s+=K.chu(X-8,Y+hc/2+5,'c = '+so(v.c),{a:'end',m:'#6d4c41',dam:1})+K.chu(X-8,Y+hc+hd/2+5,'d = '+so(v.d),{a:'end',m:'#c62828',dam:1});
  s+=K.chu(310,335,'(a + b)(c + d) = ac + ad + bc + bd',{c:16,dam:1});
  s+=K.chu(310,362,'('+so(v.a)+' + '+so(v.b)+')('+so(v.c)+' + '+so(v.d)+') = '+so(v.a*v.c)+' + '+so(v.a*v.d)+' + '+so(v.b*v.c)+' + '+so(v.b*v.d)+' = '+so((v.a+v.b)*(v.c+v.d)),{c:14,m:'#37474f'});return s},
 so:v=>[['(a + b)(c + d)',so((v.a+v.b)*(v.c+v.d))],['ac',so(v.a*v.c)],['ad',so(v.a*v.d)],['bc',so(v.b*v.c)],['bd',so(v.b*v.d)],['ac + ad + bc + bd',so(v.a*v.c+v.a*v.d+v.b*v.c+v.b*v.d)]]});

/* =================== Bài 6: bình phương của một tổng =================== */
S.them({id:'t8_bp_tong',mon:'Toán',lop:[8],bai:'Bài 6',ten:'Bình phương của một tổng qua diện tích',
 mota:'Kéo thanh trượt a, b. Hình vuông cạnh (a + b) gồm một hình vuông a², một hình vuông b² và hai hình chữ nhật ab. Vì vậy (a + b)² = a² + 2ab + b².',kt:[620,380],
 tham:{a:{min:0.5,max:6,buoc:0.5,mac:4,ten:'a'},b:{min:0.5,max:6,buoc:0.5,mac:2,ten:'b'}},
 ve:(v,st,t,K)=>{const sc=290/(v.a+v.b),X=50,Y=45,A=v.a*sc,B=v.b*sc;let s='';
  const o=[[X,Y,A,A,'#90caf9','a²',v.a*v.a],[X+A,Y,B,A,'#a5d6a7','ab',v.a*v.b],[X,Y+A,A,B,'#a5d6a7','ab',v.a*v.b],[X+A,Y+A,B,B,'#ffcc80','b²',v.b*v.b]];
  o.forEach(r=>{s+=K.hcn(r[0],r[1],r[2],r[3],{f:r[4],m:'#37474f',w:1.5});const cx=r[0]+r[2]/2,cy=r[1]+r[3]/2;if(r[2]>=56&&r[3]>=40)s+=K.chu(cx,cy-2,r[5],{c:16,dam:1})+K.chu(cx,cy+16,'= '+so(r[6]),{c:12});else if(r[2]>=22&&r[3]>=17)s+=K.chu(cx,cy+5,r[5],{c:12,dam:1})});
  s+=K.chu(X+A/2,Y-10,'a',{ng:1,c:16,m:'#1565c0'})+K.chu(X+A+B/2,Y-10,'b',{ng:1,c:16,m:'#e65100'})+K.chu(X-10,Y+A/2+5,'a',{ng:1,c:16,m:'#1565c0'})+K.chu(X-10,Y+A+B/2+5,'b',{ng:1,c:16,m:'#e65100'});
  s+=K.chu(X+(A+B)/2,Y+A+B+24,'Cạnh hình vuông lớn: a + b = '+so(v.a+v.b),{c:13,m:'#37474f'});
  const R=372;s+=K.chu(R,70,'(a + b)² = a² + 2ab + b²',{a:'start',c:17,dam:1});
  [['(a + b)² = '+so(v.a+v.b)+'² = '+so((v.a+v.b)**2),'#000'],['a² = '+so(v.a*v.a),'#1565c0'],['2ab = 2 · '+so(v.a)+' · '+so(v.b)+' = '+so(2*v.a*v.b),'#2e7d32'],['b² = '+so(v.b*v.b),'#e65100'],['a² + 2ab + b² = '+so(v.a*v.a+2*v.a*v.b+v.b*v.b),'#000']].forEach((l,i)=>s+=K.chu(R,115+i*30,l[0],{a:'start',c:14,m:l[1]}));
  return s},
 so:v=>[['(a + b)²',so((v.a+v.b)**2)],['a²',so(v.a*v.a)],['2ab',so(2*v.a*v.b)],['b²',so(v.b*v.b)],['a² + 2ab + b²',so(v.a*v.a+2*v.a*v.b+v.b*v.b)]]});

/* =================== Bài 6: bình phương của một hiệu =================== */
S.them({id:'t8_bp_hieu',mon:'Toán',lop:[8],bai:'Bài 6',ten:'Bình phương của một hiệu qua diện tích',
 mota:'Kéo thanh trượt a, b (b < a). Từ hình vuông a² bớt đi hai dải hình chữ nhật ab (tô đỏ); ô vuông b² ở góc bị bớt hai lần nên phải cộng lại một lần. Phần còn lại là hình vuông cạnh (a − b): (a − b)² = a² − 2ab + b².',kt:[620,380],
 tham:{a:{min:2,max:8,buoc:0.5,mac:6,ten:'a'},b:{min:0.5,max:6,buoc:0.5,mac:2,ten:'b'}},
 ve:(v,st,t,K)=>{let s='';const R=380;
  if(v.b<v.a){const sc=290/v.a,X=55,Y=40,A=v.a*sc,B=v.b*sc,C=A-B;
   s+=K.hcn(X,Y,A,A,{f:'#fff',m:'#37474f',w:2});s+=K.hcn(X,Y,C,C,{f:'#a5d6a7',m:'#2e7d32',w:1.5});
   s+=`<rect x="${(X+C).toFixed(1)}" y="${Y}" width="${B.toFixed(1)}" height="${A.toFixed(1)}" fill="#e53935" fill-opacity="0.25" stroke="#c62828" stroke-width="1.3"/>`;
   s+=`<rect x="${X}" y="${(Y+C).toFixed(1)}" width="${A.toFixed(1)}" height="${B.toFixed(1)}" fill="#e53935" fill-opacity="0.25" stroke="#c62828" stroke-width="1.3"/>`;
   if(C>=50)s+=K.chu(X+C/2,Y+C/2+6,'(a − b)²',{c:15,dam:1,m:'#1b5e20'});
   if(B>=16&&C>=24){s+=K.chu(X+C+B/2,Y+C/2+5,'ab',{c:12,dam:1,m:'#b71c1c'})+K.chu(X+C/2,Y+C+B/2+5,'ab',{c:12,dam:1,m:'#b71c1c'})}
   if(B>=18)s+=K.chu(X+C+B/2,Y+C+B/2+5,'b²',{c:12,dam:1,m:'#4a148c'});
   s+=K.chu(X+C/2,Y-10,'a − b',{c:13,m:'#1b5e20',ng:1})+K.chu(X+C+B/2,Y-10,'b',{c:13,ng:1,m:'#b71c1c'});
   s+=K.chu(X-8,Y+C/2+5,'a − b',{a:'end',c:13,ng:1,m:'#1b5e20'})+K.chu(X-8,Y+C+B/2+5,'b',{a:'end',c:13,ng:1,m:'#b71c1c'});
   s+=K.duong(X,Y+A+14,X+A,Y+A+14,{w:1})+K.duong(X,Y+A+9,X,Y+A+19,{w:1})+K.duong(X+A,Y+A+9,X+A,Y+A+19,{w:1})+K.chu(X+A/2,Y+A+30,'a = '+so(v.a),{c:13,ng:1})}
  else s+=K.chu(190,190,'Hãy chọn b nhỏ hơn a để thấy hình.',{c:15,m:'#c62828'});
  s+=K.chu(R,60,'(a − b)² = a² − 2ab + b²',{a:'start',c:17,dam:1});
  ['Lấy hình vuông a²,','bớt hai dải ab (tô đỏ);','ô b² bị bớt hai lần → cộng lại b².'].forEach((l,i)=>s+=K.chu(R,92+i*20,l,{a:'start',c:13,m:'#455a64'}));
  [['a² = '+so(v.a*v.a),'#000'],['2ab = '+so(2*v.a*v.b),'#c62828'],['b² = '+so(v.b*v.b),'#4a148c'],['a² − 2ab + b² = '+so(v.a*v.a-2*v.a*v.b+v.b*v.b),'#000'],['(a − b)² = '+(v.a-v.b<0?'('+so(v.a-v.b)+')':so(v.a-v.b))+'² = '+so((v.a-v.b)**2),'#1b5e20']].forEach((l,i)=>s+=K.chu(R,175+i*28,l[0],{a:'start',c:14,m:l[1],dam:i>=3?1:0}));return s},
 so:v=>[['a − b',so(v.a-v.b)],['(a − b)²',so((v.a-v.b)**2)],['a²',so(v.a*v.a)],['2ab',so(2*v.a*v.b)],['b²',so(v.b*v.b)],['a² − 2ab + b²',so(v.a*v.a-2*v.a*v.b+v.b*v.b)]]});

/* =================== Bài 6: hiệu hai bình phương – cắt ghép =================== */
S.them({id:'t8_hieu_bp',mon:'Toán',lop:[8],bai:'Bài 6',ten:'Hiệu hai bình phương: cắt và ghép hình',
 mota:'Từ hình vuông cạnh a cắt bỏ hình vuông cạnh b ở góc. Bấm Chạy: mảnh xanh lá được xoay 90° rồi ghép xuống dưới, tạo thành hình chữ nhật có hai cạnh (a − b) và (a + b). Diện tích không đổi nên a² − b² = (a + b)(a − b).',kt:[620,400],hoatHinh:true,
 tham:{a:{min:2,max:8,buoc:0.5,mac:6,ten:'a'},b:{min:0.5,max:6,buoc:0.5,mac:2,ten:'b'}},
 trangthai:()=>({k:0}),buoc:(v,st,dt)=>{st.k=Math.min(1,st.k+dt*0.6)},
 nut:[{ten:'Ghép ngay',lam:(v,st)=>{st.k=1}},{ten:'Về hình ban đầu',lam:(v,st)=>{st.k=0}}],
 ve:(v,st,t,K)=>{let s='';const R=405,k=ease(cl(st.k,0,1));
  if(v.b<v.a){const a=v.a,b=v.b,sc=Math.min(338/(a+b),300/a),X=60,Y=25,c=a-b;
   s+=`<rect x="${(X+c*sc).toFixed(1)}" y="${Y}" width="${(b*sc).toFixed(1)}" height="${(b*sc).toFixed(1)}" fill="none" stroke="#9e9e9e" stroke-width="1.2" stroke-dasharray="5 4"/>`;
   if(b*sc>=22)s+=K.chu(X+(c+b/2)*sc,Y+b*sc/2+5,'b²',{c:12,m:'#9e9e9e'});
   s+=K.hcn(X,Y,c*sc,a*sc,{f:'#90caf9',m:'#1565c0',w:1.6});
   s+=K.chu(X+c*sc/2,Y-8,'a − b',{c:12,ng:1,m:'#1565c0'})+K.chu(X-6,Y+a*sc/2,'a',{a:'end',c:14,ng:1,m:'#1565c0'});
   const c0=[X+(c+b/2)*sc,Y+(b+c/2)*sc],c1=[X+c*sc/2,Y+(a+b/2)*sc],cx=c0[0]+(c1[0]-c0[0])*k,cy=c0[1]+(c1[1]-c0[1])*k,w=b*sc,h=c*sc;
   let inner=`<rect x="${(-w/2).toFixed(1)}" y="${(-h/2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="#a5d6a7" stroke="#2e7d32" stroke-width="1.6"/>`;s+=gt(cx,cy,90*k,inner);
   if(k<0.02){s+=K.chu(X+a*sc+8,Y+(b+c/2)*sc+5,'a − b',{a:'start',c:12,ng:1,m:'#2e7d32'})+K.chu(X+(c+b/2)*sc,Y+a*sc+16,'b',{c:12,ng:1,m:'#2e7d32'})}
   if(k>0.98){s+=K.chu(X-6,Y+(a+b/2)*sc+5,'b',{a:'end',c:14,ng:1,m:'#2e7d32'});s+=K.duong(X+c*sc+12,Y,X+c*sc+12,Y+(a+b)*sc,{m:'#c62828',w:1.2})+K.chu(X+c*sc+18,Y+(a+b)*sc/2+5,'a + b',{a:'start',c:14,ng:1,m:'#c62828',dam:1});
    s+=K.chu(Math.max(X+c*sc/2,128),Y+(a+b)*sc+20,'Hình chữ nhật (a − b) × (a + b)',{c:13,dam:1,m:'#c62828'})}}
  else s+=K.chu(190,190,'Hãy chọn b nhỏ hơn a.',{c:15,m:'#c62828'});
  s+=K.chu(R,60,'a² − b² = (a + b)(a − b)',{a:'start',c:17,dam:1});
  const l=[['a² − b² = '+so(v.a*v.a)+' − '+so(v.b*v.b)+' = '+so(v.a*v.a-v.b*v.b),'#000'],['a + b = '+so(v.a+v.b),'#c62828'],['a − b = '+so(v.a-v.b),'#1565c0'],['(a + b)(a − b) = '+so((v.a+v.b)*(v.a-v.b)),'#000']];
  l.forEach((x,i)=>s+=K.chu(R,100+i*28,x[0],{a:'start',c:14,m:x[1]}));
  s+=K.chu(R,230,k>0.98?'Đã ghép xong: diện tích không đổi.':'Bấm Chạy để ghép hình.',{a:'start',c:13,m:'#455a64'});return s},
 so:(v,st)=>[['a² − b²',so(v.a*v.a-v.b*v.b)],['(a + b)(a − b)',so((v.a+v.b)*(v.a-v.b))],['Mức ghép',Math.round(cl(st.k,0,1)*100)+'%']]});

/* =================== Bài 7: lập phương của một tổng =================== */
const MAU_LP={3:'#64b5f6',2:'#81c784',1:'#ffb74d',0:'#e57373'};
S.them({id:'t8_lp_tong',mon:'Toán',lop:[8],bai:'Bài 7',ten:'Lập phương của một tổng qua thể tích',
 mota:'Hình lập phương cạnh (a + b) được chia thành 8 hình hộp: 1 khối a³, 3 khối a²b, 3 khối ab² và 1 khối b³. Kéo "Tách khối" để tách rời, xoay để quan sát. Suy ra (a + b)³ = a³ + 3a²b + 3ab² + b³.',kt:[640,420],
 tham:{a:{min:1,max:4,buoc:0.5,mac:3,ten:'a'},b:{min:0.5,max:3,buoc:0.5,mac:1.5,ten:'b'},g:{min:0,max:1,buoc:0.1,mac:0.7,ten:'Tách khối'},xoay:{min:5,max:85,buoc:5,mac:35,ten:'Góc xoay',dv:'°'}},
 ve:(v,st,t,K)=>{const a=v.a,b=v.b,gap=v.g*(a+b)*0.3,E=a+b+gap,sc=Math.min(390/(1.45*E),330/(1.5*E)),cm=CAM(v.xoay,25,215,205,sc);let s='';
  const L=[];for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){L.push({o:[(i?b+gap:0)-E/2,(j?b+gap:0)-E/2,(k?a+gap:0)-E/2],d:[i?a:b,j?a:b,k?b:a],n:i+j+(1-k)})}
  XEP(L,cm.v).forEach(B=>s+=HOP(K,cm,B.o,B.d,MAU_LP[B.n]));
  const R=440;[[3,'a³','1 khối',a**3],[2,'a²b','3 khối',3*a*a*b],[1,'ab²','3 khối',3*a*b*b],[0,'b³','1 khối',b**3]].forEach((r,i)=>{const y=70+i*40;s+=K.hcn(R,y-14,18,18,{f:MAU_LP[r[0]],m:'#263238',w:1})+K.chu(R+26,y,r[1]+' : '+r[2],{a:'start',c:14,dam:1})+K.chu(R+26,y+17,(r[0]===3||r[0]===0?'':'3'+r[1]+' = ')+(r[0]===3?'a³ = ':r[0]===0?'b³ = ':'')+so(r[3]),{a:'start',c:12,m:'#455a64'})});
  s+=K.chu(R,250,'(a + b)³ = '+so((a+b)**3),{a:'start',c:14,dam:1});s+=K.chu(R,275,'Tổng 8 khối = '+so(a**3+3*a*a*b+3*a*b*b+b**3),{a:'start',c:14,dam:1});
  s+=K.chu(320,408,'(a + b)³ = a³ + 3a²b + 3ab² + b³',{c:17,dam:1});return s},
 so:v=>[['(a + b)³',so((v.a+v.b)**3)],['a³',so(v.a**3)],['3a²b',so(3*v.a*v.a*v.b)],['3ab²',so(3*v.a*v.b*v.b)],['b³',so(v.b**3)],['a³ + 3a²b + 3ab² + b³',so(v.a**3+3*v.a*v.a*v.b+3*v.a*v.b*v.b+v.b**3)]]});

/* =================== Bài 8: hiệu hai lập phương =================== */
S.them({id:'t8_hieu_lp',mon:'Toán',lop:[8],bai:'Bài 8',ten:'Hiệu hai lập phương qua thể tích',
 mota:'Khối lập phương cạnh a bị khoét đi khối lập phương cạnh b (khung đỏ nét đứt). Phần còn lại tách được thành 3 hình hộp có chung một kích thước (a − b): (a − b)·a², (a − b)·ab và (a − b)·b². Vậy a³ − b³ = (a − b)(a² + ab + b²).',kt:[640,420],
 tham:{a:{min:2,max:5,buoc:0.5,mac:4,ten:'a'},b:{min:0.5,max:4,buoc:0.5,mac:2,ten:'b'},g:{min:0,max:1,buoc:0.1,mac:0.5,ten:'Tách khối'},xoay:{min:10,max:80,buoc:5,mac:40,ten:'Góc xoay',dv:'°'}},
 ve:(v,st,t,K)=>{const a=v.a,b=Math.min(v.b,a-0.5),c=a-b,gap=v.g*a*0.3,E=a+gap,sc=Math.min(390/(1.45*E),320/(1.55*E)),cm=CAM(v.xoay,25,215,215,sc),h=E/2;let s='';
  const L=[{o:[b+gap-h,-h,-h],d:[c,a,a],m:'#64b5f6'},{o:[-h,b+gap-h,-h],d:[b,c,a],m:'#81c784'},{o:[-h,-h,-h],d:[b,b,c],m:'#ffb74d'}];
  XEP(L,cm.v).forEach(B=>s+=HOP(K,cm,B.o,B.d,B.m));s+=HOPNET(K,cm,[-h,-h,c+gap-h],[b,b,b],'#e53935');
  const R=440;if(v.b>=a)s+=K.chu(R,40,'(đang dùng b = '+so(b)+' < a)',{a:'start',c:12,m:'#c62828'});
  [['#64b5f6','(a − b)·a²',c*a*a],['#81c784','(a − b)·ab',c*a*b],['#ffb74d','(a − b)·b²',c*b*b]].forEach((r,i)=>{const y=75+i*42;s+=K.hcn(R,y-14,18,18,{f:r[0],m:'#263238',w:1})+K.chu(R+26,y,r[1],{a:'start',c:14,dam:1})+K.chu(R+26,y+17,'= '+so(r[2]),{a:'start',c:12,m:'#455a64'})});
  s+=K.duong(R,213,R+18,213,{m:'#e53935',d:1,w:1.6})+K.chu(R+26,218,'khối b³ bị khoét',{a:'start',c:13,m:'#c62828'});
  s+=K.chu(R,255,'a³ − b³ = '+so(a**3-b**3),{a:'start',c:14,dam:1})+K.chu(R,280,'Tổng 3 khối = '+so(c*(a*a+a*b+b*b)),{a:'start',c:14,dam:1});
  s+=K.chu(320,408,'a³ − b³ = (a − b)(a² + ab + b²)',{c:17,dam:1});return s},
 so:v=>{const a=v.a,b=Math.min(v.b,a-0.5);return [['a³',so(a**3)],['b³',so(b**3)],['a³ − b³',so(a**3-b**3)],['a − b',so(a-b)],['a² + ab + b²',so(a*a+a*b+b*b)],['(a − b)(a² + ab + b²)',so((a-b)*(a*a+a*b+b*b))]]}});

/* =================== Bài 9: phân tích x² + (p+q)x + pq thành nhân tử bằng ghép thẻ =================== */
S.them({id:'t8_nhantu_the',mon:'Toán',lop:[8],bai:'Bài 9',ten:'Phân tích thành nhân tử bằng ghép thẻ diện tích',
 mota:'Có 1 thẻ x², (p + q) thẻ x và p·q thẻ đơn vị. Bấm Chạy (hoặc kéo "Mức ghép") để xếp tất cả thành một hình chữ nhật có hai cạnh (x + p) và (x + q). Do đó x² + (p + q)x + pq = (x + p)(x + q).',kt:[620,390],hoatHinh:true,
 tham:{p:{min:1,max:4,buoc:1,mac:2,ten:'p'},q:{min:1,max:4,buoc:1,mac:3,ten:'q'},k:{min:0,max:1,buoc:0.05,mac:0,ten:'Mức ghép'}},
 buoc:(v,st,dt)=>{v.k=Math.min(1,v.k+dt*0.5)},
 ve:(v,st,t,K)=>{const X=4.3,u=26,p=v.p,q=v.q,k=ease(cl(v.k,0,1)),RX=370,RY=40,xu=X*u;let s='';
  s+=`<rect x="${RX}" y="${RY}" width="${((X+p)*u).toFixed(1)}" height="${((X+q)*u).toFixed(1)}" fill="#fafafa" stroke="#9e9e9e" stroke-width="1.2" stroke-dasharray="5 4"/>`;
  const T=[];T.push({w:xu,h:xu,s:[20+xu/2,40+xu/2,0],e:[RX+xu/2,RY+xu/2,0],f:'#90caf9',m:'#1565c0',l:'x²'});
  for(let i=0;i<p+q;i++){const col=i%4,row=Math.floor(i/4),sx=20+xu+12+col*(u+6)+u/2,sy=40+row*(xu+10)+xu/2;const e=i<p?[RX+(X+i+0.5)*u,RY+xu/2,0]:[RX+xu/2,RY+(X+i-p+0.5)*u,90];T.push({w:u,h:xu,s:[sx,sy,0],e,f:'#a5d6a7',m:'#2e7d32',l:'x'})}
  for(let i=0;i<p;i++)for(let j=0;j<q;j++){const m=i*q+j,sx=20+(m%8)*(u+6)+u/2,sy=40+2*(xu+10)+Math.floor(m/8)*(u+6)+u/2;T.push({w:u,h:u,s:[sx,sy,0],e:[RX+(X+i+0.5)*u,RY+(X+j+0.5)*u,0],f:'#ffcc80',m:'#e65100',l:'1'})}
  T.forEach(o=>{const cx=o.s[0]+(o.e[0]-o.s[0])*k,cy=o.s[1]+(o.e[1]-o.s[1])*k,an=o.s[2]+(o.e[2]-o.s[2])*k;s+=gt(cx,cy,an,`<rect x="${(-o.w/2).toFixed(1)}" y="${(-o.h/2).toFixed(1)}" width="${o.w.toFixed(1)}" height="${o.h.toFixed(1)}" fill="${o.f}" stroke="${o.m}" stroke-width="1.3"/>`+`<g transform="rotate(${(-an).toFixed(1)})">`+KK.chu(0,5,o.l,{c:o.l==='x²'?16:12,dam:1,ng:o.l!=='1'?1:0})+'</g>')});
  if(k>0.98){s+=K.chu(RX+xu/2,RY-8,'x',{ng:1,c:14})+K.chu(RX+xu+p*u/2,RY-8,'p = '+p,{c:13,m:'#2e7d32'})+K.chu(RX-6,RY+xu/2,'x',{a:'end',ng:1,c:14})+K.chu(RX-6,RY+xu+q*u/2+5,'q = '+q,{a:'end',c:13,m:'#e65100'})}
  s+=K.chu(310,372,'x² + '+(p+q)+'x + '+(p*q)+' = (x + '+p+')(x + '+q+')',{c:16,dam:1});return s},
 so:v=>[['Thẻ x²','1'],['Thẻ x (p + q)',String(v.p+v.q)],['Thẻ 1 (p·q)',String(v.p*v.q)],['Đa thức','x² + '+(v.p+v.q)+'x + '+v.p*v.q],['Nhân tử','(x + '+v.p+')(x + '+v.q+')']]});

/* =================== Bài 21: giá trị phân thức – điều kiện xác định =================== */
S.them({id:'t8_phanthuc',mon:'Toán',lop:[8],bai:'Bài 21',ten:'Giá trị và điều kiện xác định của phân thức',
 mota:'Chọn p, q của phân thức P = (x + p)/(x − q), kéo điểm x trên trục hoành. Phân thức chỉ xác định khi mẫu khác 0 (x ≠ q); tại x = q (đường đỏ nét đứt) không tính được giá trị.',kt:[620,400],
 tham:{p:{min:-4,max:4,buoc:1,mac:1,ten:'p'},q:{min:-4,max:4,buoc:1,mac:2,ten:'q'},x:{min:-6,max:6,buoc:0.5,mac:0,ten:'x'}},
 ve:(v,st,t,K)=>{const ax=K.truc({x0:-6,x1:6,y0:-6,y1:6,X:25,Y:20,W:360,H:360});let s=ax.s;const f=x=>(x+v.p)/(x-v.q);
  s+=K.ham(f,Object.assign({},ax,{x0:-6,x1:v.q-0.002}),{m:'#1565c0'})+K.ham(f,Object.assign({},ax,{x0:v.q+0.002,x1:6}),{m:'#1565c0'});
  s+=K.duong(ax.px(v.q),ax.Y,ax.px(v.q),ax.Y+ax.H,{m:'#e53935',d:1,w:1.5})+K.chu(ax.px(v.q)+4,ax.Y+14,'x = '+am(v.q),{a:'start',c:12,m:'#e53935'});
  if(v.p===-v.q)s+=K.tron(ax.px(v.q),ax.py(1),4.5,{f:'#fff',m:'#1565c0',w:2});
  const R=420;s+=K.chu(R,40,'P =',{a:'start',c:16,dam:1})+ps(K,490,45,ptb(1,v.p),ptb(1,-v.q),{c:16,dam:1});
  s+=K.chu(R,100,'Điều kiện xác định:',{a:'start',c:14,dam:1})+K.chu(R,122,ptb(1,-v.q)+' ≠ 0  ⇔  x ≠ '+am(v.q),{a:'start',c:14,m:'#e53935'});
    if(v.x===v.q){s+=K.chu(R,170,'Tại x = '+so(v.x)+':',{a:'start',c:14})+K.chu(R,194,'mẫu = 0 → P không xác định',{a:'start',c:14,dam:1,m:'#e53935'});s+=K.chu(ax.px(v.x),ax.py(0)+5,'×',{c:20,m:'#e53935',dam:1})}
  else{const y=f(v.x);s+=K.chu(R,170,'Tại x = '+so(v.x)+':',{a:'start',c:14})+K.chu(R,194,'P = '+so(v.x+v.p)+' : '+(v.x-v.q<0?'('+so(v.x-v.q)+')':so(v.x-v.q))+' = '+frs((v.x+v.p)*2,(v.x-v.q)*2),{a:'start',c:14,dam:1,m:'#1565c0'})+(Number.isInteger(y)?'':K.chu(R,216,'≈ '+so(y,3),{a:'start',c:13,m:'#455a64'}));
   if(y>=-6&&y<=6){s+=K.duong(ax.px(v.x),ax.py(0),ax.px(v.x),ax.py(y),{m:'#43a047',d:1,w:1.2})+K.tron(ax.px(v.x),ax.py(y),5,{f:'#43a047',m:'#1b5e20'})}else s+=K.chu(R,238,'(điểm nằm ngoài khung hình)',{a:'start',c:12,m:'#757575'})}
  return s},
 diem:[{id:'x',vitri:v=>[25+(v.x+6)/12*360,200],keo:(v,st,x)=>{v.x=(x-25)/360*12-6}}],
 so:v=>[['Tử x + p',so(v.x+v.p)],['Mẫu x − q',so(v.x-v.q)],['P(x)',v.x===v.q?'không xác định':frs((v.x+v.p)*2,(v.x-v.q)*2)+(Number.isInteger((v.x+v.p)/(v.x-v.q))?'':' ≈ '+so((v.x+v.p)/(v.x-v.q),3))],['ĐKXĐ','x ≠ '+am(v.q)]]});

/* =================== Bài 22: rút gọn phân thức =================== */
S.them({id:'t8_rutgon',mon:'Toán',lop:[8],bai:'Bài 22',ten:'Rút gọn phân thức (x² − m²)/(x − m)',
 mota:'Kéo m và điểm x. Chia cả tử và mẫu cho nhân tử chung (x − m) được x + m: hai biểu thức có cùng giá trị với mọi x ≠ m. Đồ thị là đường thẳng y = x + m bị "thủng" tại x = m (phân thức không xác định).',kt:[620,400],
 tham:{m:{min:-3,max:3,buoc:1,mac:2,ten:'m'},x:{min:-6,max:6,buoc:0.5,mac:-1,ten:'x'}},
 ve:(v,st,t,K)=>{const m=v.m,ax=K.truc({x0:-6,x1:6,y0:-6,y1:6,X:25,Y:20,W:360,H:360});let s=ax.s+K.ham(x=>x+m,ax,{m:'#1565c0'});
  s+=K.tron(ax.px(m),ax.py(2*m),5.5,{f:'#fff',m:'#e53935',w:2.2});
  const R=415,tu=m===0?'x²':'x² − '+so(m*m);s+=ps(K,445,45,tu,ptb(1,-m),{c:16,dam:1})+K.chu(492,50,'=',{c:16,dam:1})+ps(K,555,45,m===0?'x · x':'('+ptb(1,-m)+')('+ptb(1,m)+')',ptb(1,-m),{c:12})+K.chu(460,105,'= '+ptb(1,m)+'   (x ≠ '+am(m)+')',{a:'start',c:16,dam:1,m:'#1565c0'});
  if(v.x===m){s+=K.chu(R,160,'Tại x = '+so(v.x)+': mẫu bằng 0,',{a:'start',c:14})+K.chu(R,182,'phân thức không xác định.',{a:'start',c:14,dam:1,m:'#e53935'})}
  else{const P=(v.x*v.x-m*m)/(v.x-m);s+=K.chu(R,160,'Tại x = '+so(v.x)+':',{a:'start',c:14})+K.chu(R,184,'Phân thức = '+so(v.x*v.x-m*m)+' : '+(v.x-m<0?'('+so(v.x-m)+')':so(v.x-m))+' = '+so(P),{a:'start',c:13})+K.chu(R,206,'x + m = '+so(v.x+m),{a:'start',c:13,dam:1,m:'#1565c0'});
   if(v.x+m>=-6&&v.x+m<=6)s+=K.tron(ax.px(v.x),ax.py(v.x+m),5,{f:'#43a047',m:'#1b5e20'});else s+=K.chu(R,228,'(điểm nằm ngoài khung hình)',{a:'start',c:12,m:'#757575'})}
  s+=K.chu(R,260,'Chấm rỗng đỏ: điểm (m; 2m)',{a:'start',c:12,m:'#c62828'})+K.chu(R,278,'không thuộc đồ thị phân thức.',{a:'start',c:12,m:'#c62828'});return s},
 diem:[{id:'x',vitri:v=>[25+(v.x+6)/12*360,200],keo:(v,st,x)=>{v.x=(x-25)/360*12-6}}],
 so:v=>[['Tử x² − m²',so(v.x*v.x-v.m*v.m)],['Mẫu x − m',so(v.x-v.m)],['Phân thức',v.x===v.m?'không xác định':so((v.x*v.x-v.m*v.m)/(v.x-v.m))],['x + m',so(v.x+v.m)]]});

/* =================== Bài 20: biểu đồ có trục tung bị cắt =================== */
S.them({id:'t8_bieudo_cat',mon:'Toán',lop:[8],bai:'Bài 20',ten:'Biểu đồ có trục tung bị cắt dễ gây hiểu nhầm',
 mota:'Cùng một bảng doanh thu 4 tháng. Kéo "Gốc trục tung" của biểu đồ bên phải lên cao: chênh lệch giữa các cột trông rất lớn dù số liệu chỉ tăng ít. Khi đọc biểu đồ phải xem trục tung bắt đầu từ đâu.',kt:[640,380],
 tham:{y0:{min:0,max:110,buoc:10,mac:100,ten:'Gốc trục tung'},t4:{min:120,max:150,buoc:2,mac:136,ten:'Doanh thu T4',dv:'tr'}},
 ve:(v,st,t,K)=>{const D=[['T1',120],['T2',124],['T3',129],['T4',v.t4]];let s='';
  const ve1=(X,y0,tit)=>{const Y=55,W=240,H=240,py=y=>Y+H-(y-y0)/(150-y0)*H;let r=K.chu(X+W/2,30,tit,{c:13,dam:1});
   const st_=(150-y0)/5;for(let i=0;i<=5;i++){const y=y0+i*st_;r+=K.duong(X,py(y),X+W,py(y),{m:'#eceff1',w:1})+K.chu(X-6,py(y)+4,so(y,1),{a:'end',c:11})}
   D.forEach((d,i)=>{const x=X+20+i*56,h=Y+H-py(d[1]);r+=K.hcn(x,py(d[1]),36,Math.max(0,h),{f:i===3?'#ef9a9a':'#90caf9',m:'#37474f',w:1})+K.chu(x+18,py(d[1])-5,so(d[1]),{c:11})+K.chu(x+18,Y+H+16,d[0],{c:12})});
   r+=K.mui(X,Y+H,X,Y-12,'#000',1.3)+K.duong(X,Y+H,X+W,Y+H,{w:1.3});if(y0>0){r+=K.hcn(X-7,Y+H-20,14,10,{f:'#fff',m:'#fff'})+K.gap([[X-7,Y+H-12],[X+7,Y+H-18]],{w:1.3})+K.gap([[X-7,Y+H-6],[X+7,Y+H-12]],{w:1.3})}
   r+=K.chu(X+7,Y-5,'triệu đồng',{a:'start',c:10,m:'#555'});return r};
  s+=ve1(55,0,'Trục tung bắt đầu từ 0')+ve1(375,v.y0,'Trục tung bắt đầu từ '+so(v.y0));
  const thuc=v.t4/120,hinh=(v.t4-v.y0)/(120-v.y0);
  s+=K.chu(320,345,'Thực tế: T4 gấp T1 là '+so(v.t4)+' : 120 ≈ '+so(thuc,2)+' lần',{c:14,m:'#1565c0',dam:1})+K.chu(320,368,'Biểu đồ phải: cột T4 cao gấp cột T1 ≈ '+so(hinh,2)+' lần',{c:14,m:'#c62828',dam:1});return s},
 so:v=>[['Tăng thực tế T1 → T4',so((v.t4/120-1)*100,1)+'%'],['Tỉ số chiều cao (biểu đồ trái)',so(v.t4/120,2)],['Tỉ số chiều cao (biểu đồ phải)',so((v.t4-v.y0)/(120-v.y0),2)]]});

/* =================== Bài 25: giải phương trình bậc nhất bằng cân thăng bằng =================== */
const deCan=()=>{const a=2+Math.floor(Math.random()*3),x0=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);return {a,b,x0,r:0,d:0}};
const canHT=st=>{const c=st.a*st.x0+st.b;return st.d?{A:1,B:0,C:st.x0}:{A:st.a,B:st.b-st.r,C:c-st.r}};
S.them({id:'t8_pt_can',mon:'Toán',lop:[8],bai:'Bài 25',ten:'Giải phương trình bậc nhất bằng cân thăng bằng',
 mota:'Đĩa trái có a hộp x và b quả cân 1 kg, đĩa phải có c quả cân: ax + b = c. Bớt cùng một số quả cân ở hai đĩa (chuyển vế), rồi chia hai đĩa thành a phần bằng nhau (chia hai vế cho a) – cân vẫn thăng bằng. Thanh trượt "Thử x" cho thấy chỉ đúng nghiệm thì cân mới thăng bằng.',kt:[620,380],
 tham:{xt:{min:0,max:10,buoc:1,mac:4,ten:'Thử x =',dv:'kg'}},
 trangthai:()=>({a:3,b:5,x0:4,r:0,d:0}),
 nut:[{ten:'Đề mới',lam:(v,st)=>{Object.assign(st,deCan())}},{ten:'Bớt 1 kg ở hai đĩa',lam:(v,st)=>{if(!st.d&&st.r<st.b)st.r++}},{ten:'Bớt hết b kg ở hai đĩa',lam:(v,st)=>{if(!st.d)st.r=st.b}},{ten:'Chia hai đĩa cho a',lam:(v,st)=>{if(st.r>=st.b)st.d=1}}],
 ve:(v,st,t,K)=>{const {A,B,C}=canHT(st),L=A*v.xt+B,R=C,th=rad(cl((R-L)*2.5,-12,12)),cx=310,cy=105,hl=200;let s='';
  const eq=(A===1?'':A)+'x'+(B>0?' + '+B:'')+' = '+C;s+=K.chu(cx,30,'Phương trình hiện tại:  '+eq,{c:18,dam:1,m:'#1565c0'});
  s+=K.da([[cx,cy],[cx-38,338],[cx+38,338]],{f:'#cfd8dc',m:'#546e7a'})+K.hcn(cx-80,338,160,10,{f:'#90a4ae',m:'#546e7a'});
  const EL=[cx-hl*Math.cos(th),cy-hl*Math.sin(th)],ER=[cx+hl*Math.cos(th),cy+hl*Math.sin(th)];
  s+=K.duong(EL[0],EL[1],ER[0],ER[1],{m:'#5d4037',w:6})+K.tron(cx,cy,6,{f:'#5d4037',m:'#3e2723'});
  const pan=(E,items,col)=>{const py=E[1]+130,x0=E[0]-85;let r=K.duong(E[0],E[1],x0+5,py,{m:'#78909c',w:1})+K.duong(E[0],E[1],x0+165,py,{m:'#78909c',w:1})+K.hcn(x0,py,170,7,{f:'#b0bec5',m:'#546e7a',r:3});
   let cx_=x0+6,cy_=py;items.forEach(it=>{const w=it==='x'?28:15;if(cx_+w>x0+166){cx_=x0+6;cy_-=it==='x'?32:17}r+=it==='x'?K.hcn(cx_,cy_-29,28,28,{f:'#ffe082',m:'#ff8f00',w:1.5,r:3})+K.chu(cx_+14,cy_-10,'x',{c:15,dam:1,ng:1}):K.tron(cx_+7,cy_-8,7,{f:col,m:'#37474f',w:1})+K.chu(cx_+7,cy_-4.5,'1',{c:9,m:'#fff',dam:1});cx_+=w+2});return r};
  const li=[];for(let i=0;i<A;i++)li.push('x');const lj=[];for(let i=0;i<B;i++)lj.push('1');const rj=[];for(let i=0;i<R;i++)rj.push('1');
  const lp=(E)=>{const py=E[1]+130,x0=E[0]-85;let r=K.duong(E[0],E[1],x0+5,py,{m:'#78909c',w:1})+K.duong(E[0],E[1],x0+165,py,{m:'#78909c',w:1})+K.hcn(x0,py,170,7,{f:'#b0bec5',m:'#546e7a',r:3});
   let xx=x0+6;li.forEach(()=>{r+=K.hcn(xx,py-29,28,28,{f:'#ffe082',m:'#ff8f00',w:1.5,r:3})+K.chu(xx+14,py-10,'x',{c:15,dam:1,ng:1});xx+=31});
   const nc=Math.max(1,Math.min(5,Math.floor((x0+166-xx-4)/16)));lj.forEach((_,i)=>{const col=i%nc,row=Math.floor(i/nc),ux=xx+4+col*16,uy=py-8-row*16;r+=K.tron(ux+7,uy,7,{f:'#546e7a',m:'#263238',w:1})+K.chu(ux+7,uy+3.5,'1',{c:9,m:'#fff',dam:1})});return r};
  s+=lp(EL)+pan(ER,rj,'#546e7a');
  s+=K.chu(EL[0],EL[1]+160,'Trái: '+(A===1&&!B?'':(A===1?'':A+'·')+v.xt+(B?' + '+B:'')+' = ')+L+' kg',{c:13,dam:1})+K.chu(ER[0],ER[1]+160,'Phải: '+R+' kg',{c:13,dam:1});
  s+=K.chu(cx,72,L===R?'Cân thăng bằng ⇒ x = '+v.xt+' là nghiệm':(L<R?'Đĩa phải nặng hơn: x cần lớn hơn':'Đĩa trái nặng hơn: x cần nhỏ hơn'),{c:13,m:L===R?'#2e7d32':'#c62828',dam:1});
  if(st.d)s+=K.chu(cx,372,'Đã giải xong: x = '+st.x0,{c:14,dam:1,m:'#2e7d32'});return s},
 so:(v,st)=>{const {A,B,C}=canHT(st);return [['Phương trình ban đầu',st.a+'x + '+st.b+' = '+(st.a*st.x0+st.b)],['Đang có',(A===1?'':A)+'x'+(B?' + '+B:'')+' = '+C],['Đĩa trái (x thử)',(A*v.xt+B)+' kg'],['Đĩa phải',C+' kg']]}});

/* =================== Bài 28: hàm số bậc nhất y = ax + b =================== */
const TR=K=>K.truc({x0:-6,x1:6,y0:-6,y1:6,X:25,Y:20,W:360,H:360});
S.them({id:'t8_hambacnhat',mon:'Toán',lop:[8],bai:'Bài 28',ten:'Đồ thị hàm số bậc nhất y = ax + b',
 mota:'Kéo thanh trượt a, b và điểm M trên đồ thị. Đồ thị hàm số y = ax + b (a ≠ 0) là một đường thẳng cắt trục tung tại điểm (0; b) và cắt trục hoành tại điểm (−b/a; 0). Thay đổi b làm đường thẳng tịnh tiến lên/xuống.',kt:[620,400],
 tham:{a:{min:-3,max:3,buoc:0.5,mac:2,ten:'a'},b:{min:-4,max:4,buoc:0.5,mac:1,ten:'b'},x:{min:-5,max:5,buoc:0.5,mac:1,ten:'x của M'}},
 ve:(v,st,t,K)=>{const ax=TR(K);let s=ax.s+K.ham(x=>v.a*x+v.b,ax,{m:'#1565c0',w:2.5});const R=410;
  s+=K.tron(ax.px(0),ax.py(v.b),5,{f:'#e53935',m:'#b71c1c'})+NEN(K.chu(ax.px(0)+8,ax.py(v.b)+(v.a>0?17:-8),'(0; '+so(v.b)+')',{a:'start',c:12,m:'#b71c1c',dam:1}));
  if(v.a!==0&&v.b!==0){const x0=-v.b/v.a;if(x0>=-6&&x0<=6)s+=K.tron(ax.px(x0),ax.py(0),5,{f:'#fb8c00',m:'#e65100'})+NEN(K.chu(ax.px(x0)+(v.a>0?-6:6),ax.py(0)-9,'('+sx(-2*v.b,2*v.a)+'; 0)',{a:v.a>0?'end':'start',c:12,m:'#e65100',dam:1}))}
  const yM=v.a*v.x+v.b;if(yM>=-6&&yM<=6){s+=K.duong(ax.px(v.x),ax.py(0),ax.px(v.x),ax.py(yM),{m:'#43a047',d:1,w:1.2})+K.duong(ax.px(0),ax.py(yM),ax.px(v.x),ax.py(yM),{m:'#43a047',d:1,w:1.2})+K.tron(ax.px(v.x),ax.py(yM),5,{f:'#43a047',m:'#1b5e20'})+NEN(K.chu(ax.px(v.x)+(v.a>0?-12:12),ax.py(yM)-8,'M',{a:v.a>0?'end':'start',c:14,dam:1,m:'#1b5e20'}))}
  s+=K.chu(R,45,'y = '+ptb(v.a,v.b),{a:'start',c:20,dam:1,m:'#1565c0'});
  if(v.a===0)s+=K.chu(R,75,'a = 0: không phải hàm số bậc nhất',{a:'start',c:12,m:'#c62828'})+K.chu(R,93,'(đồ thị song song hoặc trùng Ox)',{a:'start',c:12,m:'#c62828'});
  else{s+=K.chu(R,80,'Cắt trục tung tại (0; '+so(v.b)+')',{a:'start',c:13,m:'#b71c1c'})+K.chu(R,102,'Cắt trục hoành tại ('+sx(-2*v.b,2*v.a)+'; 0)',{a:'start',c:13,m:'#e65100'})}
  s+=K.chu(R,145,'M('+so(v.x)+'; '+so(yM)+')',{a:'start',c:15,dam:1,m:'#1b5e20'})+K.chu(R,168,'y = '+so(v.a)+' · '+(v.x<0?'('+so(v.x)+')':so(v.x))+(v.b<0?' − '+so(-v.b):' + '+so(v.b))+' = '+so(yM),{a:'start',c:13,m:'#1b5e20'});
  if(!(yM>=-6&&yM<=6))s+=K.chu(R,190,'(M nằm ngoài khung hình)',{a:'start',c:12,m:'#757575'});
  s+=K.chu(R,240,'Cách vẽ: xác định hai điểm',{a:'start',c:12,m:'#455a64'})+K.chu(R,258,'(0; b) và (−b/a; 0) rồi kẻ',{a:'start',c:12,m:'#455a64'})+K.chu(R,276,'đường thẳng đi qua chúng.',{a:'start',c:12,m:'#455a64'});return s},
 diem:[{id:'M',vitri:v=>{const ax=TR(KK),y=v.a*v.x+v.b;return y>=-6&&y<=6?[ax.px(v.x),ax.py(y)]:null},keo:(v,st,x)=>{v.x=(x-25)/360*12-6}}],
 so:v=>[['a',so(v.a)],['b',so(v.b)],['Giao với Oy','(0; '+so(v.b)+')'],['Giao với Ox',v.a===0?'–':'('+sx(-2*v.b,2*v.a)+'; 0)'],['M','('+so(v.x)+'; '+so(v.a*v.x+v.b)+')']]});

/* =================== Bài 29: hệ số góc =================== */
S.them({id:'t8_hesogoc',mon:'Toán',lop:[8],bai:'Bài 29',ten:'Hệ số góc và góc tạo bởi đường thẳng với trục Ox',
 mota:'Kéo hệ số góc a. Góc α tạo bởi đường thẳng y = ax + b với tia Ox là góc nhọn khi a > 0, là góc tù khi a < 0; với a > 0, a càng lớn thì α càng lớn. Bậc thang xanh: đi sang phải 1 đơn vị thì đường thẳng đi lên a đơn vị.',kt:[620,400],
 tham:{a:{min:-4,max:4,buoc:0.25,mac:1,ten:'Hệ số góc a'},b:{min:-2,max:2,buoc:0.5,mac:1,ten:'b'}},
 ve:(v,st,t,K)=>{const ax=TR(K),a=v.a,b=v.b;let s=ax.s+K.ham(x=>a*x+b,ax,{m:'#1565c0',w:2.5,n:400});const R=410;
  const al=a===0?0:(a>0?Math.atan(a)*180/Math.PI:180+Math.atan(a)*180/Math.PI);
  if(a!==0){const x0=-b/a;if(x0>=-6&&x0<=6){const X0=ax.px(x0),Y0=ax.py(0),r=26;s+=`<path d="M${(X0+r).toFixed(1)} ${Y0.toFixed(1)} A${r} ${r} 0 0 0 ${(X0+r*Math.cos(rad(al))).toFixed(1)} ${(Y0-r*Math.sin(rad(al))).toFixed(1)} L${X0.toFixed(1)} ${Y0.toFixed(1)} Z" fill="#ffcc80" fill-opacity="0.7" stroke="#e65100" stroke-width="1.5"/>`;
    s+=K.chu(X0+(r+12)*Math.cos(rad(al/2)),Y0-(r+12)*Math.sin(rad(al/2))+5,'α',{c:15,dam:1,m:'#e65100'})+K.tron(X0,Y0,3.5,{f:'#e65100',m:'#e65100'})}
   else s+=K.chu(205,395,'(giao điểm với Ox nằm ngoài khung)',{c:11,m:'#757575'})}
  let sx=1;for(const c of [1,2,3,-2,-3,4,-4,-5,0.5,-1.5,-0.5,1.5,-2.5,2.5,-1,0]){const y1=a*c+b,y2=y1+a;if(y1>=-5.5&&y1<=5.5&&y2>=-5.5&&y2<=5.5){sx=c;break}}const sy=a*sx+b;if(sy>=-6&&sy<=6&&sy+a>=-6&&sy+a<=6){s+=K.duong(ax.px(sx),ax.py(sy),ax.px(sx+1),ax.py(sy),{m:'#2e7d32',w:2})+K.duong(ax.px(sx+1),ax.py(sy),ax.px(sx+1),ax.py(sy+a),{m:'#2e7d32',w:2});
   s+=NEN(K.chu((ax.px(sx)+ax.px(sx+1))/2,ax.py(sy)+(a>=0?16:-6),'1',{c:13,dam:1,m:'#2e7d32'})+K.chu(ax.px(sx+1)+6,(ax.py(sy)+ax.py(sy+a))/2+5,'a = '+so(a),{a:'start',c:12,dam:1,m:'#2e7d32'}))}
  s+=K.chu(R,45,'y = '+ptb(a,b),{a:'start',c:20,dam:1,m:'#1565c0'})+K.chu(R,80,'Hệ số góc: a = '+so(a),{a:'start',c:15,dam:1});
  s+=K.chu(R,115,'α '+(Math.abs(al-Math.round(al))<1e-9?'= ':'≈ ')+so(al,1)+'°',{a:'start',c:18,dam:1,m:'#e65100'});
  s+=K.chu(R,148,a>0?'a > 0 ⇒ α là góc nhọn':a<0?'a < 0 ⇒ α là góc tù':(b===0?'a = 0: đường thẳng trùng Ox':'a = 0: đường thẳng song song Ox'),{a:'start',c:14,dam:1,m:a>0?'#2e7d32':a<0?'#c62828':'#455a64'});
  [['a = 0,5 → α ≈ 26,6°'],['a = 1 → α = 45°'],['a = 2 → α ≈ 63,4°'],['a = −1 → α = 135°']].forEach((l,i)=>s+=K.chu(R,200+i*20,l[0],{a:'start',c:12,m:'#546e7a'}));
  s+=K.chu(R,185,'Một vài giá trị:',{a:'start',c:12,m:'#546e7a',dam:1});return s},
 so:v=>{const a=v.a,al=a===0?0:(a>0?Math.atan(a)*180/Math.PI:180+Math.atan(a)*180/Math.PI);return [['Hệ số góc a',so(a)],['Góc α',so(al,1)+'°'],['Loại góc',a>0?'nhọn':a<0?'tù':'α = 0°'],['Giao Ox',a===0?'–':'('+sx(-8*v.b,8*a)+'; 0)']]}});

/* =================== Bài 29: hai đường thẳng song song, cắt nhau, trùng nhau =================== */
S.them({id:'t8_hai_dt',mon:'Toán',lop:[8],bai:'Bài 29',ten:'Hai đường thẳng song song, cắt nhau, trùng nhau',
 mota:'Kéo a, b của d: y = ax + b và a′, b′ của d′: y = a′x + b′. Nếu a = a′, b ≠ b′ thì d ∥ d′; a = a′, b = b′ thì d trùng d′; a ≠ a′ thì d cắt d′.',kt:[620,400],
 tham:{a:{min:-3,max:3,buoc:0.5,mac:1,ten:'a'},b:{min:-4,max:4,buoc:0.5,mac:2,ten:'b'},a2:{min:-3,max:3,buoc:0.5,mac:1,ten:'a′'},b2:{min:-4,max:4,buoc:0.5,mac:-1,ten:'b′'}},
 ve:(v,st,t,K)=>{const ax=TR(K);let s=ax.s+K.ham(x=>v.a*x+v.b,ax,{m:'#1565c0',w:3})+`<g stroke-dasharray="9 6">`+K.ham(x=>v.a2*x+v.b2,ax,{m:'#e53935',w:2.5})+`</g>`;const R=410;
  s+=K.chu(R,45,'d: y = '+ptb(v.a,v.b),{a:'start',c:16,dam:1,m:'#1565c0'})+K.chu(R,72,'d′: y = '+ptb(v.a2,v.b2),{a:'start',c:16,dam:1,m:'#e53935'});
  let kl,ml;if(v.a===v.a2){if(v.b===v.b2){kl='d trùng d′';ml='a = a′ và b = b′'}else{kl='d song song d′';ml='a = a′ và b ≠ b′'}}else{kl='d cắt d′';ml='a ≠ a′'}
  s+=K.chu(R,120,ml,{a:'start',c:14,m:'#455a64'})+K.chu(R,148,'⇒ '+kl,{a:'start',c:18,dam:1,m:'#2e7d32'});
  if(v.a!==v.a2){const x=(v.b2-v.b)/(v.a-v.a2),y=v.a*x+v.b;s+=K.chu(R,185,'Giao điểm: ('+sx(2*(v.b2-v.b),2*(v.a-v.a2))+'; '+sx(4*(v.a*v.b2-v.a2*v.b),4*(v.a-v.a2))+')',{a:'start',c:14,dam:1});if(x>=-6&&x<=6&&y>=-6&&y<=6)s+=K.tron(ax.px(x),ax.py(y),5.5,{f:'#fdd835',m:'#000',w:1.5});else s+=K.chu(R,205,'(ngoài khung hình)',{a:'start',c:12,m:'#757575'})}
  if(v.a===0||v.a2===0)s+=K.chu(R,240,'Lưu ý: a = 0 thì không là hàm số bậc nhất.',{a:'start',c:11,m:'#c62828'});return s},
 so:v=>{const r=v.a===v.a2?(v.b===v.b2?'trùng nhau':'song song'):'cắt nhau';const o=[['a và a′',so(v.a)+' ; '+so(v.a2)],['b và b′',so(v.b)+' ; '+so(v.b2)],['Vị trí',r]];if(v.a!==v.a2){const x=(v.b2-v.b)/(v.a-v.a2);o.push(['Giao điểm','('+sx(2*(v.b2-v.b),2*(v.a-v.a2))+'; '+sx(4*(v.a*v.b2-v.a2*v.b),4*(v.a-v.a2))+')'])}return o}});

/* =================== Bài 31: bảng kết quả gieo hai xúc xắc =================== */
const XX=(K,x,y,n,sz)=>{let s=K.hcn(x-sz/2,y-sz/2,sz,sz,{f:'#fff',m:'#455a64',w:1.2,r:3});const q=sz*0.27,P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};(P[n]||[]).forEach(([a,b])=>s+=K.tron(x+a*q,y+b*q,sz*0.08,{f:'#263238',m:'#263238',w:0.5}));return s};
const BIENCO=[['Tổng hai số chấm bằng S',(i,j,S)=>i+j===S],['Tổng hai số chấm lớn hơn S',(i,j,S)=>i+j>S],['Tổng hai số chấm nhỏ hơn S',(i,j,S)=>i+j<S],['Hai mặt có số chấm bằng nhau',(i,j)=>i===j]];
S.them({id:'t8_xx_bang',mon:'Toán',lop:[8],bai:'Bài 31',ten:'Gieo hai xúc xắc: bảng 36 kết quả và xác suất',
 mota:'Mỗi ô của bảng 6 × 6 là một kết quả có thể (36 kết quả đồng khả năng). Chọn biến cố và S: các ô tô màu là kết quả thuận lợi. Xác suất của biến cố = số kết quả thuận lợi : 36.',kt:[620,400],
 tham:{S:{min:2,max:12,buoc:1,mac:7,ten:'S'}},trangthai:()=>({k:0}),
 nut:BIENCO.map((b,i)=>({ten:['Tổng = S','Tổng > S','Tổng < S','Hai mặt bằng nhau'][i],lam:(v,st)=>{st.k=i}})),
 ve:(v,st,t,K)=>{const X=70,Y=75,c=44,B=BIENCO[st.k]||BIENCO[0];let s='',n=0;
  s+=K.chu(X+3*c,22,'Xúc xắc thứ hai',{c:13,dam:1,m:'#c62828'})+gt(20,Y+3*c,-90,KK.chu(0,0,'Xúc xắc thứ nhất',{c:13,dam:1,m:'#1565c0'}));
  for(let j=1;j<=6;j++)s+=XX(K,X+(j-0.5)*c,Y-20,j,24);for(let i=1;i<=6;i++)s+=XX(K,X-20,Y+(i-0.5)*c,i,24);
  for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){const ok=B[1](i,j,v.S);if(ok)n++;s+=K.hcn(X+(j-1)*c,Y+(i-1)*c,c,c,{f:ok?'#ffcc80':'#fff',m:'#90a4ae',w:1})+K.chu(X+(j-0.5)*c,Y+(i-0.5)*c-2,'('+i+', '+j+')',{c:10,m:ok?'#bf360c':'#78909c'})+K.chu(X+(j-0.5)*c,Y+(i-0.5)*c+13,'tổng '+(i+j),{c:10,m:ok?'#bf360c':'#b0bec5',dam:ok?1:0})}
  const R=360;s+=K.chu(R,80,'Biến cố:',{a:'start',c:14,dam:1})+K.chu(R,102,B[0].replace('S',st.k<3?String(v.S):'S'),{a:'start',c:14,m:'#bf360c'});
  s+=K.chu(R,145,'Số kết quả có thể: 36',{a:'start',c:14})+K.chu(R,170,'Số kết quả thuận lợi: '+n,{a:'start',c:14,dam:1,m:'#bf360c'});
  s+=K.chu(R,215,'P = '+n+'/36'+(n===0?' = 0':gcd(n,36)>1?' = '+frs(n,36):''),{a:'start',c:18,dam:1})+K.chu(R,240,'≈ '+so(n/36,3),{a:'start',c:14,m:'#455a64'});return s},
 so:(v,st)=>{const B=BIENCO[st.k]||BIENCO[0];let n=0;for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(B[1](i,j,v.S))n++;return [['Kết quả có thể','36'],['Kết quả thuận lợi',String(n)],['Xác suất',n+'/36'+(n===0?' = 0':gcd(n,36)>1?' = '+frs(n,36):'')],['Dạng thập phân',so(n/36,3)]]}});

/* =================== Bài 32: xác suất thực nghiệm – gieo hai xúc xắc nhiều lần =================== */
const gieo=(st,n)=>{for(let k=0;k<n;k++){const s=2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6);st.f[s]++;st.N++}};
S.them({id:'t8_xx_thucnghiem',mon:'Toán',lop:[8],bai:'Bài 32',ten:'Xác suất thực nghiệm khi gieo hai xúc xắc',
 mota:'Bấm gieo nhiều lần (hoặc Chạy để gieo liên tục). Cột xanh là tần số tương đối của từng tổng, gạch đỏ là xác suất lí thuyết (số kết quả thuận lợi : 36). Số lần gieo càng lớn, xác suất thực nghiệm càng gần xác suất lí thuyết.',kt:[620,380],hoatHinh:true,
 tham:{S:{min:2,max:12,buoc:1,mac:7,ten:'Tổng S'}},trangthai:()=>({N:0,f:new Array(13).fill(0)}),
 buoc:(v,st,dt)=>{gieo(st,Math.max(1,Math.round(dt*240)))},
 nut:[{ten:'Gieo 10 lần',lam:(v,st)=>gieo(st,10)},{ten:'Gieo 100 lần',lam:(v,st)=>gieo(st,100)},{ten:'Gieo 1000 lần',lam:(v,st)=>gieo(st,1000)}],
 ve:(v,st,t,K)=>{const X=60,Y=50,W=520,H=250,ym=0.25,py=y=>Y+H-Math.min(y,ym)/ym*H;let s='';
  for(let i=0;i<=5;i++){const y=i*0.05;s+=K.duong(X,py(y),X+W,py(y),{m:'#eceff1',w:1})+K.chu(X-6,py(y)+4,so(y,2),{a:'end',c:11})}
  for(let k=2;k<=12;k++){const x=X+(k-2)*W/11+8,w=W/11-16,fr=st.N?st.f[k]/st.N:0,pl=(6-Math.abs(k-7))/36;
   s+=K.hcn(x,py(fr),w,Y+H-py(fr),{f:k===v.S?'#1e88e5':'#90caf9',m:'#1565c0',w:1})+K.duong(x-4,py(pl),x+w+4,py(pl),{m:'#e53935',w:3})+K.chu(x+w/2,Y+H+16,String(k),{c:12,dam:k===v.S?1:0})}
  s+=K.mui(X,Y+H,X+W+10,Y+H,'#000',1.3)+K.mui(X,Y+H,X,Y-12,'#000',1.3)+K.chu(X+W+4,Y+H+32,'Tổng',{a:'end',c:12})+K.chu(X+6,Y-14,'Tần số tương đối',{a:'start',c:12});
  s+=K.chu(330,28,'Số lần gieo: '+st.N,{c:16,dam:1});s+=K.hcn(400,Y-2,14,10,{f:'#90caf9',m:'#1565c0',w:1})+K.chu(420,Y+7,'thực nghiệm',{a:'start',c:11})+K.duong(500,Y+3,516,Y+3,{m:'#e53935',w:3})+K.chu(520,Y+7,'lí thuyết',{a:'start',c:11});
  const fr=st.N?st.f[v.S]/st.N:0,pl=(6-Math.abs(v.S-7))/36;s+=K.chu(310,355,'Tổng '+v.S+': thực nghiệm '+(st.N?st.f[v.S]+'/'+st.N+' ≈ '+so(fr,3):'(chưa gieo)')+'   ·   lí thuyết '+frs(6-Math.abs(v.S-7),36)+' ≈ '+so(pl,3),{c:13,dam:1});return s},
 so:(v,st)=>{const fr=st.N?st.f[v.S]/st.N:0,pl=(6-Math.abs(v.S-7))/36;return [['Số lần gieo',String(st.N)],['Số lần tổng = '+v.S,String(st.f[v.S])],['Xác suất thực nghiệm',st.N?so(fr,3):'–'],['Xác suất lí thuyết',frs(6-Math.abs(v.S-7),36)+' ≈ '+so(pl,3)],['Chênh lệch',st.N?so(Math.abs(fr-pl),3):'–']]}});

/* =================== Bài 35: chứng minh định lí Pythagore bằng ghép hình =================== */
S.them({id:'t8_pytago_ghep',mon:'Toán',lop:[8],bai:'Bài 35',ten:'Chứng minh định lí Pythagore bằng ghép hình',
 mota:'Hai hình vuông cạnh (a + b) bằng nhau, mỗi hình chứa 4 tam giác vuông bằng nhau (cạnh góc vuông a, b, cạnh huyền c). Bấm Chạy: chỉ tịnh tiến các tam giác ở hình phải, phần còn trống đổi từ hình vuông c² thành hai hình vuông a² và b². Vậy c² = a² + b².',kt:[640,400],hoatHinh:true,
 tham:{a:{min:1,max:6,buoc:0.5,mac:4,ten:'a'},b:{min:1,max:6,buoc:0.5,mac:3,ten:'b'}},
 trangthai:()=>({k:0}),buoc:(v,st,dt)=>{st.k=Math.min(1,st.k+dt*0.5)},
 nut:[{ten:'Ghép ngay',lam:(v,st)=>{st.k=1}},{ten:'Về ban đầu',lam:(v,st)=>{st.k=0}}],
 ve:(v,st,t,K)=>{const a=v.a,b=v.b,s_=a+b,sc=280/s_,k=ease(cl(st.k,0,1));let s='';
  const T=[[[0,0],[a,0],[0,b]],[[s_,0],[s_,a],[a,0]],[[s_,s_],[b,s_],[s_,a]],[[0,s_],[0,b],[b,s_]]],D=[[0,a],[0,0],[-b,0],[a,-b]],C=['#ef9a9a','#ce93d8','#80cbc4','#fff59d'];
  const hinh=(ox,oy,kk,trai)=>{const P=(x,y)=>[ox+x*sc,oy+(s_-y)*sc];let r=K.hcn(ox,oy,s_*sc,s_*sc,{f:'#fff',m:'#263238',w:2});
   if(trai||kk<0.02)r+=K.da([[a,0],[s_,a],[b,s_],[0,b]].map(p=>P(p[0],p[1])),{f:'#bbdefb',m:'none',w:0})+K.chu(ox+s_*sc/2,oy+s_*sc/2+6,'c²',{c:20,dam:1,m:'#0d47a1'});
   if(!trai&&kk>0){r+=`<g opacity="${kk.toFixed(2)}">`+K.da([P(0,0),P(a,0),P(a,a),P(0,a)],{f:'#c5e1a5',m:'none',w:0})+K.da([P(a,a),P(s_,a),P(s_,s_),P(a,s_)],{f:'#ffe0b2',m:'none',w:0})+`</g>`;
    if(kk>0.98)r+=K.chu(...P(a/2,a/2),'a²',{c:18,dam:1,m:'#33691e'})+K.chu(...P(a+b/2,a+b/2),'b²',{c:18,dam:1,m:'#e65100'})}
   T.forEach((tr,i)=>{const d=trai?[0,0]:[D[i][0]*kk,D[i][1]*kk];r+=K.da(tr.map(p=>P(p[0]+d[0],p[1]+d[1])),{f:C[i],m:'#37474f',w:1.4})});
   if(trai){const q=P(a/2,0);r+=K.chu(q[0],q[1]+16,'a',{c:14,ng:1,dam:1})+K.chu(P(0,b/2)[0]-10,P(0,b/2)[1]+5,'b',{c:14,ng:1,dam:1});const m=P(a/2,b/2);r+=K.chu(m[0]+8,m[1]+2,'c',{c:14,ng:1,dam:1,m:'#0d47a1'})}
   return r};
  s+=hinh(25,30,0,true)+hinh(335,30,k,false);
  s+=K.chu(165,340,'4 tam giác + c²',{c:14,dam:1})+K.chu(475,340,k>0.98?'4 tam giác + a² + b²':'Bấm Chạy để dời các tam giác',{c:14,dam:1});
  s+=K.chu(320,375,'c² = a² + b² = '+so(a*a)+' + '+so(b*b)+' = '+so(a*a+b*b)+'  ⇒  c = '+so(Math.sqrt(a*a+b*b),3),{c:16,dam:1,m:'#0d47a1'});return s},
 so:(v,st)=>[['a²',so(v.a*v.a)],['b²',so(v.b*v.b)],['c² = a² + b²',so(v.a*v.a+v.b*v.b)],['c',so(Math.sqrt(v.a*v.a+v.b*v.b),3)],['Mức ghép',Math.round(cl(st.k,0,1)*100)+'%']]});

/* =================== Bài 35: kiểm tra định lí Pythagore và định lí đảo =================== */
const PX=x=>20+(x+8)*18,PY=y=>20+(14-y)*18;
S.them({id:'t8_pytago_dao',mon:'Toán',lop:[8],bai:'Bài 35',ten:'Định lí Pythagore và định lí đảo trên lưới ô vuông',
 mota:'Kéo đỉnh B (trên trục ngang) và đỉnh C (theo ô lưới). Diện tích ba hình vuông dựng trên ba cạnh là AB², AC², BC². Khi góc A vuông thì BC² = AB² + AC²; ngược lại, nếu BC² = AB² + AC² thì tam giác vuông tại A.',kt:[640,400],
 tham:{k:{min:1,max:6,buoc:1,mac:4,ten:'AB'},p:{min:-3,max:3,buoc:1,mac:0,ten:'C: hoành độ'},q:{min:1,max:5,buoc:1,mac:3,ten:'C: tung độ'}},
 ve:(v,st,t,K)=>{const k=v.k,p=v.p,q=v.q;let s='';
  for(let x=-8;x<=11;x++)s+=K.duong(PX(x),PY(-6),PX(x),PY(14),{m:'#eceff1',w:1});for(let y=-6;y<=14;y++)s+=K.duong(PX(-8),PY(y),PX(11),PY(y),{m:'#eceff1',w:1});
  const P=a=>[PX(a[0]),PY(a[1])],A=[0,0],B=[k,0],C=[p,q];
  const sq=(pts,f,m)=>`<polygon points="${pts.map(P).map(z=>z[0].toFixed(1)+','+z[1].toFixed(1)).join(' ')}" fill="${f}" fill-opacity="0.45" stroke="${m}" stroke-width="1.5"/>`;
  const AB2=k*k,AC2=p*p+q*q,BC2=(k-p)**2+q*q;
  s+=sq([A,B,[k,-k],[0,-k]],'#90caf9','#1565c0')+sq([A,C,[p-q,q+p],[-q,p]],'#a5d6a7','#2e7d32')+sq([B,C,[p+q,q+k-p],[k+q,k-p]],'#ffcc80','#e65100');
  const ce=pts=>{const P_=pts.map(P);return [(P_[0][0]+P_[2][0])/2,(P_[0][1]+P_[2][1])/2]};
  /* nhãn trong hình vuông: đủ chỗ thì ghi đầy đủ, hẹp thì rút gọn, quá nhỏ thì bỏ (số liệu có ở bảng bên phải) */
  const nv=(pts,ten,gt,m)=>{const c=ce(pts),L=Math.sqrt(gt)*18;return L>=80?K.chu(c[0],c[1]+5,ten+' = '+gt,{c:12,dam:1,m}):L>=36?K.chu(c[0],c[1]+5,ten,{c:L>=50?12:10,dam:1,m}):''};
  s+=nv([A,B,[k,-k]],'AB²',AB2,'#0d47a1')+nv([A,C,[p-q,q+p]],'AC²',AC2,'#1b5e20')+nv([B,C,[p+q,q+k-p]],'BC²',BC2,'#bf360c');
  s+=K.da([A,B,C].map(P),{f:'#fff',m:'#000',w:2.2});
  if(p===0)s+=K.gap([[PX(0.6),PY(0)],[PX(0.6),PY(0.6)],[PX(0),PY(0.6)]],{w:1.3});
  /* tên đỉnh đặt theo hướng ngược phân giác trong – vùng không bị các hình vuông che */
  const tenD=(X,Y1,Y2,t)=>{const a=P(X),b=P(Y1),c=P(Y2),u=[b[0]-a[0],b[1]-a[1]],w=[c[0]-a[0],c[1]-a[1]],lu=Math.hypot(...u)||1,lw=Math.hypot(...w)||1;let d=[-(u[0]/lu+w[0]/lw),-(u[1]/lu+w[1]/lw)];const ld=Math.hypot(...d);d=ld<1e-6?[0,1]:[d[0]/ld,d[1]/ld];return K.chu(a[0]+d[0]*13,a[1]+d[1]*13+5,t,{c:15,dam:1,ng:1})};
  s+=tenD(A,B,C,'A')+tenD(B,A,C,'B')+tenD(C,A,B,'C');
  const ang=Math.atan2(q,p)*180/Math.PI,R=400;
  s+=K.chu(R,40,'Góc BAC '+(Math.abs(ang-Math.round(ang))<1e-9?'= ':'≈ ')+so(ang,1)+'°',{a:'start',c:16,dam:1});
  s+=K.chu(R,75,'AB² + AC² = '+AB2+' + '+AC2+' = '+(AB2+AC2),{a:'start',c:14})+K.chu(R,100,'BC² = '+BC2,{a:'start',c:14});
  const kl=BC2===AB2+AC2?['BC² = AB² + AC²','⇒ tam giác ABC vuông tại A','#2e7d32']:BC2>AB2+AC2?['BC² > AB² + AC²','⇒ góc A tù (không vuông)','#c62828']:['BC² < AB² + AC²','⇒ góc A nhọn (không vuông)','#c62828'];
  s+=K.chu(R,140,kl[0],{a:'start',c:16,dam:1,m:kl[2]})+K.chu(R,164,kl[1],{a:'start',c:14,dam:1,m:kl[2]});return s},
 diem:[{id:'B',vitri:v=>[PX(v.k),PY(0)],keo:(v,st,x)=>{v.k=Math.round((x-20)/18-8)}},{id:'C',vitri:v=>[PX(v.p),PY(v.q)],keo:(v,st,x,y)=>{v.p=Math.round((x-20)/18-8);v.q=Math.round(14-(y-20)/18)}}],
 so:v=>{const AB2=v.k*v.k,AC2=v.p*v.p+v.q*v.q,BC2=(v.k-v.p)**2+v.q*v.q;return [['AB²',String(AB2)],['AC²',String(AC2)],['AB² + AC²',String(AB2+AC2)],['BC²',String(BC2)],['Góc A',so(Math.atan2(v.q,v.p)*180/Math.PI,1)+'°']]}});

/* =================== Bài 38: hình chóp tam giác đều =================== */
S.them({id:'t8_chop_tg',mon:'Toán',lop:[8],bai:'Bài 38',ten:'Hình chóp tam giác đều: trung đoạn, diện tích xung quanh, thể tích',
 mota:'Kéo cạnh đáy a, chiều cao h và góc xoay. SO là đường cao (O là tâm đáy), SM là trung đoạn (M là trung điểm cạnh đáy), tam giác SOM vuông tại O. Sxq = p·d (p: nửa chu vi đáy, d: trung đoạn); V = ⅓·S·h.',kt:[640,400],
 tham:{a:{min:2,max:8,buoc:0.5,mac:6,ten:'Cạnh đáy a',dv:'cm'},h:{min:2,max:10,buoc:0.5,mac:6,ten:'Chiều cao h',dv:'cm'},xoay:{min:0,max:120,buoc:5,mac:20,ten:'Góc xoay',dv:'°'}},
 ve:(v,st,t,K)=>{const a=v.a,h=v.h,R=a/Math.sqrt(3);let s='';
  const V=[0,1,2].map(i=>[R*Math.cos(rad(-90+120*i)),R*Math.sin(rad(-90+120*i)),0]);V.push([0,0,h]);const cm=FIT(V,v.xoay,25,[40,38,350,330],45);
  const F=[[0,2,1],[0,1,3],[1,2,3],[2,0,3]],D=DADIEN(K,cm,V,F,{fill:(i)=>i===0?'#e3f2fd':['','#c8e6c9','#dcedc8','#f1f8e9'][i]});s+=D.s;
  let best=1,bv=-9;for(let i=1;i<4;i++){const f=F[i],n=unit(cross(sub(V[f[1]],V[f[0]]),sub(V[f[2]],V[f[0]]))),w=dot(n,cm.v);if(w>bv){bv=w;best=i}}
  const e=F[best],M=mul(add(V[e[0]],V[e[1]]),0.5),O=[0,0,0],Sx=V[3],p=cm.p;
  const Pm=p(M),Po=p(O),Ps=p(Sx);s+=K.duong(Ps[0],Ps[1],Po[0],Po[1],{m:'#1565c0',d:1,w:1.6})+K.duong(Po[0],Po[1],Pm[0],Pm[1],{m:'#6a1b9a',d:1,w:1.4})+K.duong(Ps[0],Ps[1],Pm[0],Pm[1],{m:'#e53935',w:2.4,d:!D.vis[best]});
  const r0=Math.min(0.5,a*0.08);s+=vuong3(K,cm,O,unit(M),[0,0,1],r0)+vuong3(K,cm,M,unit(sub(V[e[1]],M)),unit(sub(Sx,M)),r0);
  s+=K.tron(Po[0],Po[1],2.5,{f:'#000'})+K.tron(Pm[0],Pm[1],2.5,{f:'#e53935',m:'#e53935'});
  const cen=p([0,0,h/3]);['A','B','C','S'].forEach((n,i)=>s+=nhan(K,D.P[i],n,cen));s+=nhan(K,Po,'O',Pm,{c:13})+nhan(K,Pm,'M',Po,{m:'#c62828'});
  const r=a*Math.sqrt(3)/6,d=Math.sqrt(h*h+r*r),Sd=a*a*Math.sqrt(3)/4,pp=3*a/2,X=430;
  [['Trung đoạn d = SM','#c62828',1],['d² = SO² + OM² = h² + OM²','#000',0],['OM = a√3/6 ≈ '+so(r,2)+' cm','#6a1b9a',0],['d '+xd(d)+so(d,2)+' cm','#c62828',1],['p = 3a/2 = '+so(pp,2)+' cm','#000',0],['Sxq = p·d '+xd(pp*d)+so(pp*d,2)+' cm²','#2e7d32',1],['S đáy = a²√3/4 ≈ '+so(Sd,2)+' cm²','#1565c0',0],['V = ⅓·S·h ≈ '+so(Sd*h/3,2)+' cm³','#0d47a1',1]].forEach((l,i)=>s+=K.chu(X,40+i*30,l[0],{a:'start',c:13,m:l[1],dam:l[2]}));return s},
 so:v=>{const a=v.a,h=v.h,r=a*Math.sqrt(3)/6,d=Math.sqrt(h*h+r*r),Sd=a*a*Math.sqrt(3)/4;return [['Trung đoạn d',so(d,2)+' cm'],['Cạnh bên',so(Math.sqrt(h*h+a*a/3),2)+' cm'],['Diện tích đáy',so(Sd,2)+' cm²'],['Sxq = p·d',so(1.5*a*d,2)+' cm²'],['Stp',so(1.5*a*d+Sd,2)+' cm²'],['V = ⅓·S·h',so(Sd*h/3,2)+' cm³']]}});

/* =================== Bài 39: hình chóp tứ giác đều =================== */
S.them({id:'t8_chop_tug',mon:'Toán',lop:[8],bai:'Bài 39',ten:'Hình chóp tứ giác đều: trung đoạn, diện tích xung quanh, thể tích',
 mota:'Kéo cạnh đáy a, chiều cao h và góc xoay. Đáy ABCD là hình vuông tâm O; SM là trung đoạn, OM = a/2 nên d² = h² + (a/2)². Sxq = p·d = 2a·d; V = ⅓·a²·h.',kt:[640,400],
 tham:{a:{min:2,max:8,buoc:0.5,mac:6,ten:'Cạnh đáy a',dv:'cm'},h:{min:2,max:10,buoc:0.5,mac:4,ten:'Chiều cao h',dv:'cm'},xoay:{min:0,max:90,buoc:5,mac:25,ten:'Góc xoay',dv:'°'}},
 ve:(v,st,t,K)=>{const a=v.a,h=v.h,q=a/2;let s='';
  const V=[[-q,-q,0],[q,-q,0],[q,q,0],[-q,q,0],[0,0,h]],F=[[0,3,2,1],[0,1,4],[1,2,4],[2,3,4],[3,0,4]],cm=FIT(V,v.xoay,25,[40,38,350,330],45);
  const D=DADIEN(K,cm,V,F,{fill:i=>i===0?'#e3f2fd':['','#ffe0b2','#ffecb3','#fff3e0','#fff8e1'][i]});s+=D.s;
  let best=1,bv=-9;for(let i=1;i<5;i++){const f=F[i],n=unit(cross(sub(V[f[1]],V[f[0]]),sub(V[f[2]],V[f[0]]))),w=dot(n,cm.v);if(w>bv){bv=w;best=i}}
  const e=F[best],M=mul(add(V[e[0]],V[e[1]]),0.5),O=[0,0,0],p=cm.p,Pm=p(M),Po=p(O),Ps=p(V[4]);
  s+=K.duong(Ps[0],Ps[1],Po[0],Po[1],{m:'#1565c0',d:1,w:1.6})+K.duong(Po[0],Po[1],Pm[0],Pm[1],{m:'#6a1b9a',d:1,w:1.4})+K.duong(Ps[0],Ps[1],Pm[0],Pm[1],{m:'#e53935',w:2.4,d:!D.vis[best]});
  const r0=Math.min(0.5,a*0.08);s+=vuong3(K,cm,O,unit(M),[0,0,1],r0)+vuong3(K,cm,M,unit(sub(V[e[1]],M)),unit(sub(V[4],M)),r0);
  s+=K.tron(Po[0],Po[1],2.5,{f:'#000'})+K.tron(Pm[0],Pm[1],2.5,{f:'#e53935',m:'#e53935'});
  const cen=p([0,0,h/3]);['A','B','C','D','S'].forEach((n,i)=>s+=nhan(K,D.P[i],n,cen));s+=nhan(K,Po,'O',Pm,{c:13})+nhan(K,Pm,'M',Po,{m:'#c62828'});
  const d=Math.sqrt(h*h+q*q),X=430;
  [['Trung đoạn d = SM','#c62828',1],['d² = h² + (a/2)²','#000',0],['d = √('+so(h*h)+' + '+so(q*q)+') '+xd(d)+so(d,2)+' cm','#c62828',1],['p = 2a = '+so(2*a)+' cm','#000',0],['Sxq = p·d '+xd(2*a*d)+so(2*a*d,2)+' cm²','#2e7d32',1],['S đáy = a² = '+so(a*a)+' cm²','#1565c0',0],['V = ⅓·a²·h '+(Math.abs(a*a*h/3-Math.round(a*a*h/3*100)/100)<1e-9?'= ':'≈ ')+so(a*a*h/3,2)+' cm³','#0d47a1',1]].forEach((l,i)=>s+=K.chu(X,45+i*30,l[0],{a:'start',c:13,m:l[1],dam:l[2]}));return s},
 so:v=>{const a=v.a,h=v.h,d=Math.sqrt(h*h+a*a/4);return [['Trung đoạn d',so(d,2)+' cm'],['Cạnh bên',so(Math.sqrt(h*h+a*a/2),2)+' cm'],['Diện tích đáy',so(a*a,2)+' cm²'],['Sxq = 2a·d',so(2*a*d,2)+' cm²'],['Stp',so(2*a*d+a*a,2)+' cm²'],['V = ⅓·a²·h',so(a*a*h/3,2)+' cm³']]}});

/* =================== Bài 39: gấp hình khai triển của hình chóp tứ giác đều =================== */
S.them({id:'t8_gap_chop',mon:'Toán',lop:[8],bai:'Bài 39',ten:'Gấp hình khai triển thành hình chóp tứ giác đều',
 mota:'Hình khai triển gồm một hình vuông cạnh a và 4 tam giác cân bằng nhau có đường cao bằng trung đoạn d. Bấm Chạy (hoặc kéo "Mức gấp") để gấp 4 tam giác lên thành hình chóp. Diện tích xung quanh = tổng diện tích 4 tam giác = 4·½·a·d = p·d.',kt:[640,400],hoatHinh:true,
 tham:{a:{min:2,max:6,buoc:0.5,mac:4,ten:'Cạnh đáy a',dv:'cm'},h:{min:1,max:6,buoc:0.5,mac:3,ten:'Chiều cao h',dv:'cm'},k:{min:0,max:1,buoc:0.05,mac:0,ten:'Mức gấp'},xoay:{min:0,max:90,buoc:5,mac:30,ten:'Góc xoay',dv:'°'}},
 buoc:(v,st,dt)=>{v.k=Math.min(1,v.k+dt*0.5)},
 ve:(v,st,t,K)=>{const a=v.a,h=v.h,q=a/2,d=Math.sqrt(h*h+q*q),be=Math.acos(q/d),ps_=v.k*(Math.PI-be),sc=400/((a+2*d)*1.1),cm=CAM(v.xoay,35,230,250,sc);let s='';
  const B=[[-q,-q,0],[q,-q,0],[q,q,0],[-q,q,0]],N=[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]],faces=[{P:B,f:'#bbdefb',l:'a²'}],cols=['#ffcc80','#a5d6a7','#ce93d8','#ef9a9a'];
  for(let i=0;i<4;i++){const P1=B[i],P2=B[(i+1)%4],M=mul(add(P1,P2),0.5),Ap=add(M,add(mul(N[i],d*Math.cos(ps_)),[0,0,d*Math.sin(ps_)]));faces.push({P:[P1,P2,Ap],f:cols[i],M,Ap})}
  faces.forEach(f=>{f.z=dot(mul(f.P.reduce((u,w)=>add(u,w),[0,0,0]),1/f.P.length),cm.v)});faces.slice().sort((x,y)=>x.z-y.z).forEach(f=>{s+=`<polygon points="${f.P.map(cm.p).map(z=>z[0].toFixed(1)+','+z[1].toFixed(1)).join(' ')}" fill="${f.f}" fill-opacity="0.88" stroke="#37474f" stroke-width="1.5"/>`;
   if(f.M&&v.k<0.05){const m=cm.p(f.M),A=cm.p(f.Ap);s+=K.duong(m[0],m[1],A[0],A[1],{m:'#c62828',d:1,w:1.2})}});
  if(v.k<0.05){const f=faces[1],m=cm.p(f.M),A=cm.p(f.Ap);s+=K.chu((m[0]+A[0])/2+8,(m[1]+A[1])/2+4,'d',{a:'start',c:15,dam:1,ng:1,m:'#c62828'})}
  const X=470;[['a = '+so(a)+' cm, h = '+so(h)+' cm','#000',0],['Trung đoạn d = √(h² + (a/2)²)','#c62828',0],['d '+xd(d)+so(d,2)+' cm','#c62828',1],['Một mặt bên: ½·a·d '+xd(a*d/2)+so(a*d/2,2)+' cm²','#000',0],['Sxq = 4·½·a·d '+xd(2*a*d)+so(2*a*d,2)+' cm²','#2e7d32',1],['Stp = Sxq + a² '+xd(2*a*d+a*a)+so(2*a*d+a*a,2)+' cm²','#1565c0',1],[v.k>=0.999?'Đã gấp xong hình chóp':'Mức gấp: '+Math.round(v.k*100)+'%','#455a64',0]].forEach((l,i)=>s+=K.chu(X-15,45+i*30,l[0],{a:'start',c:12,m:l[1],dam:l[2]}));return s},
 so:v=>{const d=Math.sqrt(v.h*v.h+v.a*v.a/4);return [['Trung đoạn d',so(d,2)+' cm'],['Diện tích một mặt bên',so(v.a*d/2,2)+' cm²'],['Sxq',so(2*v.a*d,2)+' cm²'],['Stp',so(2*v.a*d+v.a*v.a,2)+' cm²']]}});

/* =================== Bài 39: thể tích hình chóp = 1/3 thể tích lăng trụ (rót nước) =================== */
S.them({id:'t8_the_tich_13',mon:'Toán',lop:[8],bai:'Bài 39',ten:'Thể tích hình chóp bằng ⅓ thể tích hình lăng trụ cùng đáy, cùng chiều cao',
 mota:'Phễu hình chóp tứ giác đều (úp ngược) và bể hình hộp có cùng đáy a × a, cùng chiều cao h. Bấm Chạy: mỗi lần rót đầy phễu vào bể thì mực nước dâng lên ⅓·h; rót đúng 3 lần thì đầy bể. Vậy V chóp = ⅓·V lăng trụ = ⅓·a²·h.',kt:[620,400],hoatHinh:true,
 tham:{a:{min:2,max:6,buoc:0.5,mac:4,ten:'Cạnh đáy a',dv:'dm'},h:{min:3,max:8,buoc:0.5,mac:6,ten:'Chiều cao h',dv:'dm'}},
 trangthai:()=>({n:0,p:0}),buoc:(v,st,dt)=>{if(st.n<3){st.p+=dt/1.2;if(st.p>=1){st.n++;st.p=0}}},
 nut:[{ten:'Rót trọn một lần',lam:(v,st)=>{if(st.n<3){st.n++;st.p=0}}},{ten:'Đổ hết nước',lam:(v,st)=>{st.n=0;st.p=0}}],
 ve:(v,st,t,K)=>{const a=v.a,h=v.h,sc=Math.min(300/(2*h+1.2),150/a),cx=200,W=a*sc,H=h*sc,ox=W*0.35,oy=-W*0.22,y1=20-oy,y2=y1+H+0.9*sc-oy;let s='';
  const nuoc='#64b5f6';const lvl=cl((st.n+st.p)/3,0,1);
  /* bể (hình hộp): đáy dưới tại y2+H */
  const bx=cx-W/2,by=y2;s+=K.da([[bx+ox,by+oy],[bx+W+ox,by+oy],[bx+W+ox,by+H+oy],[bx+ox,by+H+oy]],{f:'#f5f5f5',m:'#90a4ae'});
  if(lvl>0){const ly=by+H-lvl*H;s+=K.da([[bx,ly],[bx+W,ly],[bx+W,by+H],[bx,by+H]],{f:nuoc,m:'none',w:0})+K.da([[bx+W,ly],[bx+W+ox,ly+oy],[bx+W+ox,by+H+oy],[bx+W,by+H]],{f:sh('#64b5f6',-0.2),m:'none',w:0})+K.da([[bx,ly],[bx+ox,ly+oy],[bx+W+ox,ly+oy],[bx+W,ly]],{f:sh('#64b5f6',0.3),m:'#1e88e5',w:1})}
  s+=K.gap([[bx,by],[bx,by+H],[bx+W,by+H],[bx+W,by],[bx,by]],{m:'#37474f',w:1.8})+K.gap([[bx,by],[bx+ox,by+oy],[bx+W+ox,by+oy],[bx+W,by]],{m:'#37474f',w:1.5})+K.gap([[bx+W+ox,by+oy],[bx+W+ox,by+H+oy],[bx+W,by+H]],{m:'#37474f',w:1.5});
  for(let i=1;i<3;i++){const yy=by+H-i*H/3;s+=K.duong(bx+W+ox+4,yy+oy,bx+W+ox+14,yy+oy,{m:'#c62828',w:1.5})+K.chu(bx+W+ox+18,yy+oy+4,i+'/3',{a:'start',c:11,m:'#c62828'})}
  /* phễu: đáy (miệng) ở trên tại y1, đỉnh ở dưới */
  const fx=cx-W/2,fy=y1,apex=[cx+ox/2,fy+H+oy/2];const dep=st.n>=3?0:h*Math.cbrt(Math.max(0,1-st.p));
  s+=K.da([[fx,fy],[fx+ox,fy+oy],[fx+W+ox,fy+oy],[fx+W,fy]],{f:'#eceff1',m:'#90a4ae'});
  if(dep>0){const r=dep/h,top=[apex[0]-(apex[0]-fx)*r,apex[1]-(apex[1]-fy)*r],Wr=W*r;s+=K.da([apex,[apex[0]+(fx+W-apex[0])*r,apex[1]-(apex[1]-fy)*r],[apex[0]+(fx+W+ox-apex[0])*r,apex[1]-(apex[1]-fy-oy)*r]],{f:sh('#64b5f6',-0.2),m:'none',w:0})+K.da([apex,[apex[0]+(fx+W-apex[0])*r,apex[1]-(apex[1]-fy)*r],top],{f:nuoc,m:'none',w:0})+K.da([top,[top[0]+ox*r,top[1]+oy*r],[top[0]+Wr+ox*r,top[1]+oy*r],[top[0]+Wr,top[1]]],{f:sh('#64b5f6',0.3),m:'#1e88e5',w:1})}
  s+=K.duong(fx,fy,apex[0],apex[1],{w:1.8,m:'#37474f'})+K.duong(fx+W,fy,apex[0],apex[1],{w:1.8,m:'#37474f'})+K.duong(fx+W+ox,fy+oy,apex[0],apex[1],{w:1.5,m:'#37474f'})+K.duong(fx+ox,fy+oy,apex[0],apex[1],{w:1,m:'#37474f',d:1})+K.gap([[fx,fy],[fx+W,fy],[fx+W+ox,fy+oy],[fx+ox,fy+oy],[fx,fy]],{m:'#37474f',w:1.5});
  if(st.p>0&&st.n<3)s+=K.duong(apex[0],apex[1],apex[0],by+H-lvl*H+oy/2,{m:'#1e88e5',w:3});
  s+=K.chu(fx-8,fy+H/2,'Phễu hình chóp',{a:'end',c:12,dam:1})+K.chu(fx-8,fy+H/2+16,'V = ⅓·a²·h',{a:'end',c:12,m:'#455a64'})+K.chu(bx-8,by+H/2,'Bể hình hộp',{a:'end',c:12,dam:1})+K.chu(bx-8,by+H/2+16,'V = a²·h',{a:'end',c:12,m:'#455a64'});
  const X=400;s+=K.chu(X,60,'Số lần đã rót: '+st.n+(st.p>0?' (đang rót lần '+(st.n+1)+')':''),{a:'start',c:14,dam:1});
  s+=K.chu(X,95,'Mực nước trong bể: '+so(lvl*h,2)+' dm',{a:'start',c:13})+K.chu(X,120,'Lượng nước: '+so(lvl*a*a*h,2)+' dm³',{a:'start',c:13});
  s+=K.chu(X,165,'V phễu = ⅓·'+so(a)+'²·'+so(h)+' = '+so(a*a*h/3,2)+' dm³',{a:'start',c:13,m:'#1565c0'})+K.chu(X,190,'V bể = '+so(a)+'²·'+so(h)+' = '+so(a*a*h,2)+' dm³',{a:'start',c:13,m:'#1565c0'});
  if(st.n>=3)s+=K.chu(X,235,'Rót 3 lần thì đầy bể!',{a:'start',c:15,dam:1,m:'#2e7d32'});return s},
 so:(v,st)=>[['V hình chóp',so(v.a*v.a*v.h/3,2)+' dm³'],['V lăng trụ',so(v.a*v.a*v.h,2)+' dm³'],['Tỉ số',frs(1,3)],['Số lần rót',String(st.n)],['Nước trong bể',so(cl((st.n+st.p)/3,0,1)*v.a*v.a*v.h,2)+' dm³']]});
})();
;
/* TLGV_SIM – nhóm t9: Toán 9 (Kết nối tri thức) – hệ phương trình, bất phương trình, căn thức, hàm số y = ax², phương trình bậc hai, Viète, thống kê, xác suất, góc nâng, hình trụ – nón – cầu */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM,KK=S.K;
const gcd=(a,b)=>{a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b){const t=a%b;a=b;b=t}return a};
const so=(x,d)=>KK.so(x,d==null?2:d);
const am=s=>String(s).replace(/^-/,'−');
const frs=(p,q)=>{p=Math.round(p);q=Math.round(q);if(q===0)return '?';if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?am(p):am(p)+'/'+q};
const par=x=>x<0?'('+so(x)+')':so(x);
/* biểu thức từ danh sách [hệ số, biến] */
const bt=ds=>{let s='';ds.forEach(([c,b])=>{if(Math.abs(c)<1e-12)return;const a=Math.abs(c),cs=(Math.abs(a-1)<1e-12&&b)?'':so(a,2);if(!s)s=(c<0?'−':'')+cs+b;else s+=(c<0?' − ':' + ')+cs+b});return s||'0'};
const pt2=(a,b,c)=>bt([[a,'x'],[b,'y']])+' = '+so(c);
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const nz=m=>{let x=0;while(!x)x=ri(-m,m);return x};
const bang=(K,x,y,rows,cw,rh,o={})=>{let s='';rh=rh||24;rows.forEach((r,i)=>{let xx=x;r.forEach((c,j)=>{const w=Array.isArray(cw)?cw[j]:cw,hd=i===0||j===0;s+=K.hcn(xx,y+i*rh,w,rh,{f:hd?'#e3f2fd':'#fff',m:'#90a4ae',w:1})+K.chu(xx+w/2,y+i*rh+rh/2+4.5,c,{c:o.c||12,dam:hd?1:0,m:(o.mau&&o.mau(i,j))||'#000'});xx+=w})});return s};
const nuaE=(cx,cy,rx,ry,tren,o={})=>`<path d="M${(cx-rx).toFixed(1)} ${cy.toFixed(1)} A${rx.toFixed(1)} ${Math.max(ry,0.01).toFixed(1)} 0 0 ${tren?1:0} ${(cx+rx).toFixed(1)} ${cy.toFixed(1)}" fill="none" stroke="${o.m||'#000'}" stroke-width="${o.w||1.6}"${o.d?' stroke-dasharray="5 4"':''}/>`;
const elip=(cx,cy,rx,ry,o={})=>`<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${Math.max(rx,0.01).toFixed(1)}" ry="${Math.max(ry,0.01).toFixed(1)}" fill="${o.f||'none'}" stroke="${o.m||'#000'}" stroke-width="${o.w||1.6}"${o.d?' stroke-dasharray="5 4"':''}${o.op!=null?' fill-opacity="'+o.op+'"':''}/>`;
const PI=Math.PI;
const ngoac=(K,x,y1,y2,m)=>`<path d="M${x+8} ${y1} Q${x} ${y1} ${x} ${(y1+y2)/2-6} Q${x} ${(y1+y2)/2} ${x-5} ${(y1+y2)/2} Q${x} ${(y1+y2)/2} ${x} ${(y1+y2)/2+6} Q${x} ${y2} ${x+8} ${y2}" fill="none" stroke="${m||'#000'}" stroke-width="1.8"/>`;

/* ================= Bài 1: hệ hai phương trình – hai đường thẳng ================= */
const truc6=K=>K.truc({x0:-6,x1:6,y0:-6,y1:6,X:24,Y:24,W:360,H:360});
const veDT=(K,ax,a,b,c,m,w)=>{if(b!==0)return K.ham(x=>(c-a*x)/b,ax,{m,w:w||2.4,n:240});if(a!==0){const x=c/a;if(x>=ax.x0&&x<=ax.x1)return K.duong(ax.px(x),ax.py(ax.y0),ax.px(x),ax.py(ax.y1),{m,w:w||2.4})}return ''};
const giaiHe=(a1,b1,c1,a2,b2,c2)=>{const D=a1*b2-a2*b1;if((a1===0&&b1===0)||(a2===0&&b2===0))return {loai:-1,D};if(D!==0)return {loai:1,x:(c1*b2-c2*b1)/D,y:(a1*c2-a2*c1)/D,xs:frs(c1*b2-c2*b1,D),ys:frs(a1*c2-a2*c1,D),D};const trung=(a1*c2-a2*c1)===0&&(b1*c2-b2*c1)===0;return {loai:trung?2:0,D}};
S.them({id:'t9_hpt_haiduong',mon:'Toán',lop:[9],bai:'Bài 1',ten:'Hệ hai phương trình và vị trí hai đường thẳng',
 mota:'Kéo các thanh trượt hệ số của (d₁): a₁x + b₁y = c₁ và (d₂): a₂x + b₂y = c₂. Hai đường thẳng cắt nhau → hệ có nghiệm duy nhất (toạ độ giao điểm); song song → hệ vô nghiệm; trùng nhau → hệ có vô số nghiệm.',kt:[620,410],
 tham:{a1:{min:-5,max:5,buoc:1,mac:1,ten:'a₁'},b1:{min:-5,max:5,buoc:1,mac:1,ten:'b₁'},c1:{min:-10,max:10,buoc:1,mac:3,ten:'c₁'},a2:{min:-5,max:5,buoc:1,mac:2,ten:'a₂'},b2:{min:-5,max:5,buoc:1,mac:-1,ten:'b₂'},c2:{min:-10,max:10,buoc:1,mac:0,ten:'c₂'}},
 nut:[{ten:'Ví dụ song song',lam:v=>{Object.assign(v,{a1:1,b1:-2,c1:2,a2:-2,b2:4,c2:4})}},{ten:'Ví dụ trùng nhau',lam:v=>{Object.assign(v,{a1:1,b1:1,c1:2,a2:3,b2:3,c2:6})}}],
 ve:(v,st,t,K)=>{const ax=truc6(K);let s=ax.s;const g=giaiHe(v.a1,v.b1,v.c1,v.a2,v.b2,v.c2);
  s+=veDT(K,ax,v.a1,v.b1,v.c1,'#e53935',g.loai===2?6:2.4)+veDT(K,ax,v.a2,v.b2,v.c2,'#1e88e5',2.4);
  if(g.loai===1&&Math.abs(g.x)<=6&&Math.abs(g.y)<=6){const X=ax.px(g.x),Y=ax.py(g.y);s+=K.duong(X,Y,X,ax.py(0),{m:'#2e7d32',d:1,w:1})+K.duong(X,Y,ax.px(0),Y,{m:'#2e7d32',d:1,w:1})+K.tron(X,Y,6,{f:'#2e7d32',m:'#fff',w:1.5});
   const lb='('+g.xs+'; '+g.ys+')',tr=g.x>2,dy=g.y>4.5?26:0;s+=K.hcn(tr?X-12-lb.length*7.2:X+10,Y-28+dy,lb.length*7.2+4,19,{f:'#fff',m:'none',r:4})+K.chu(tr?X-10:X+12,Y-14+dy,lb,{a:tr?'end':'start',c:13,dam:1,m:'#2e7d32'})}
  const X=402;s+=K.chu(X,40,'Hệ phương trình:',{a:'start',c:14,dam:1})+ngoac(K,X+4,52,104)+K.chu(X+16,72,pt2(v.a1,v.b1,v.c1)+'   (d₁)',{a:'start',c:15,m:'#e53935',dam:1})+K.chu(X+16,100,pt2(v.a2,v.b2,v.c2)+'   (d₂)',{a:'start',c:15,m:'#1e88e5',dam:1});
  s+=K.chu(X,140,'a₁b₂ − a₂b₁ = '+so(g.D),{a:'start',c:13});
  const L=g.loai===1?['Hai đường thẳng cắt nhau','→ Hệ có nghiệm duy nhất','(x; y) = ('+g.xs+'; '+g.ys+')']:g.loai===0?['Hai đường thẳng song song','→ Hệ vô nghiệm','']:g.loai===2?['Hai đường thẳng trùng nhau','→ Hệ có vô số nghiệm','(mọi điểm của đường thẳng)']:['Có phương trình với a = b = 0:','không phải phương trình bậc nhất','hai ẩn – hãy đổi hệ số'];
  const mau=g.loai===1?'#2e7d32':g.loai===0?'#c62828':g.loai===2?'#6a1b9a':'#e65100';s+=K.hcn(X-6,160,222,96,{f:'#f9fbe7',m:mau,r:8})+K.chu(X+4,186,L[0],{a:'start',c:13,dam:1,m:mau})+K.chu(X+4,212,L[1],{a:'start',c:14,dam:1,m:mau})+K.chu(X+4,238,L[2],{a:'start',c:13,dam:1});
  if(g.loai===1&&(Math.abs(g.x)>6||Math.abs(g.y)>6))s+=K.chu(X,280,'(Giao điểm nằm ngoài khung hình)',{a:'start',c:12,m:'#777'});
  s+=K.duong(X,316,X+26,316,{m:'#e53935',w:3})+K.chu(X+32,320,'đường thẳng (d₁)',{a:'start',c:12})+K.duong(X,340,X+26,340,{m:'#1e88e5',w:3})+K.chu(X+32,344,'đường thẳng (d₂)',{a:'start',c:12});return s},
 so:v=>{const g=giaiHe(v.a1,v.b1,v.c1,v.a2,v.b2,v.c2);return [['a₁b₂ − a₂b₁',so(g.D)],['Vị trí',g.loai===1?'Cắt nhau':g.loai===0?'Song song':g.loai===2?'Trùng nhau':'–'],['Số nghiệm của hệ',g.loai===1?'1':g.loai===0?'0':g.loai===2?'Vô số':'–'],['Nghiệm',g.loai===1?'('+g.xs+'; '+g.ys+')':'–']]}});

/* ================= Bài 1: nghiệm của phương trình bậc nhất hai ẩn ================= */
const ghiM=(v,st)=>{if(!(v.a===0&&v.b===0)&&v.a*st.x+v.b*st.y===v.c&&!st.ds.some(p=>p[0]===st.x&&p[1]===st.y))st.ds.push([st.x,st.y])};
S.them({id:'t9_nghiem_pt2an',mon:'Toán',lop:[9],bai:'Bài 1',ten:'Nghiệm của phương trình bậc nhất hai ẩn',
 mota:'Kéo điểm M trên lưới (tự bắt vào điểm có toạ độ nguyên). Nếu ax₀ + by₀ = c thì (x₀; y₀) là một nghiệm, M có màu xanh và được ghi lại. Các nghiệm tìm được luôn thẳng hàng: phương trình ax + by = c có vô số nghiệm, biểu diễn bởi một đường thẳng.',kt:[620,410],
 tham:{a:{min:-5,max:5,buoc:1,mac:2,ten:'a'},b:{min:-5,max:5,buoc:1,mac:1,ten:'b'},c:{min:-10,max:10,buoc:1,mac:4,ten:'c'}},
 trangthai:()=>({x:1,y:2,ds:[[1,2]],hien:false}),khiDoi:(v,st)=>{st.ds=[];ghiM(v,st)},
 diem:[{id:'M',vitri:(v,st)=>{const ax=truc6(KK);return [ax.px(st.x),ax.py(st.y)]},keo:(v,st,x,y)=>{const ax=truc6(KK);st.x=Math.max(-6,Math.min(6,Math.round(ax.ix(x))));st.y=Math.max(-6,Math.min(6,Math.round(ax.iy(y))));ghiM(v,st)}}],
 nut:[{ten:'Xoá các điểm đã ghi',lam:(v,st)=>{st.ds=[]}},{ten:'Hiện / ẩn đường thẳng ax + by = c',lam:(v,st)=>{st.hien=!st.hien}}],
 ve:(v,st,t,K)=>{const ax=truc6(K);let s=ax.s;if(st.hien)s+=veDT(K,ax,v.a,v.b,v.c,'#43a047',2.4);
  st.ds.forEach(p=>{s+=K.tron(ax.px(p[0]),ax.py(p[1]),4.5,{f:'#43a047',m:'#1b5e20',w:1})});
  const val=v.a*st.x+v.b*st.y,ok=val===v.c&&!(v.a===0&&v.b===0),mau=ok?'#2e7d32':'#c62828';s+=K.tron(ax.px(st.x),ax.py(st.y),6,{f:mau,m:'#fff',w:1.5})+K.chu(ax.px(st.x)+(st.x>3?-9:9),ax.py(st.y)-9,'M',{a:st.x>3?'end':'start',c:14,dam:1,m:mau});
  const X=402;s+=K.chu(X,40,'Phương trình:',{a:'start',c:14,dam:1})+K.chu(X,68,v.a===0&&v.b===0?'(a = b = 0: không phải pt bậc nhất)':pt2(v.a,v.b,v.c),{a:'start',c:v.a===0&&v.b===0?12:17,dam:1,m:'#1565c0'});
  s+=K.chu(X,108,'M(x₀; y₀) = ('+so(st.x)+'; '+so(st.y)+')',{a:'start',c:14});
  s+=K.chu(X,136,'a·x₀ + b·y₀ = '+so(v.a)+'·'+par(st.x)+' + '+par(v.b)+'·'+par(st.y),{a:'start',c:13});
  s+=K.chu(X,160,'= '+so(val)+(val===v.c?' = c':' ≠ c = '+so(v.c)),{a:'start',c:14,dam:1,m:mau});
  s+=K.chu(X,186,ok?'→ (x₀; y₀) là một nghiệm':'→ (x₀; y₀) không là nghiệm',{a:'start',c:14,dam:1,m:mau});
  s+=K.chu(X,226,'Đã tìm được '+st.ds.length+' nghiệm:',{a:'start',c:13,dam:1});
  const L=st.ds.slice(-8).map(p=>'('+so(p[0])+'; '+so(p[1])+')');for(let i=0;i<L.length;i++)s+=K.chu(X+(i%2)*104,250+Math.floor(i/2)*22,L[i],{a:'start',c:13,m:'#2e7d32'});
  s+=K.chu(X,354,st.ds.length>=2?'Các nghiệm thẳng hàng!':'Hãy tìm thêm nghiệm…',{a:'start',c:13,dam:1,m:'#6a1b9a'});return s},
 so:(v,st)=>{const val=v.a*st.x+v.b*st.y;return [['(x₀; y₀)','('+so(st.x)+'; '+so(st.y)+')'],['a·x₀ + b·y₀',so(val)],['c',so(v.c)],['Là nghiệm?',val===v.c&&!(v.a===0&&v.b===0)?'Có':'Không'],['Số nghiệm đã ghi',String(st.ds.length)]]}});

/* ================= Bài 2: phương pháp thế ================= */
const sinhThe=()=>{for(let k=0;k<500;k++){const x=ri(-4,4),y=ri(-4,4),b1=nz(3),a2=nz(4),b2=nz(4);if(b2-a2*b1===0)continue;const c1=x+b1*y,c2=a2*x+b2*y;if(Math.abs(c2)>25||Math.abs(c1)>15)continue;return {b1,c1,a2,b2,c2,x,y}}return {b1:-2,c1:-1,a2:3,b2:1,c2:11,x:3,y:2}};
const buocThe=d=>{const {b1,c1,a2,b2,c2,x,y}=d,ex=bt([[-b1,'y'],[c1,'']]),he=a2===1?'':a2===-1?'−':so(a2),tb=b2<0?' − '+(b2===-1?'':so(-b2))+'y':' + '+(b2===1?'':so(b2))+'y',Kc=b2-a2*b1,R=c2-a2*c1;
 const sub=(b1===-1?'':b1===1?'−':so(-b1)+'·')+(Math.abs(b1)===1?(y<0&&b1===1?'('+so(y)+')':so(y)):par(y))+(c1?(c1<0?' − ':' + ')+so(Math.abs(c1)):'');
 return [['Bước 1. Từ (1), biểu diễn x theo y:','x = '+ex+'      (3)'],['Bước 2. Thế (3) vào (2), được phương trình một ẩn y:',he+'('+ex+')'+tb+' = '+so(c2)],
  ['Thu gọn:',bt([[-a2*b1,'y'],[a2*c1,''],[b2,'y']])+' = '+so(c2)+'   ⟺   '+bt([[Kc,'y']])+' = '+so(R)],['Giải phương trình một ẩn:','y = '+so(R)+' : '+par(Kc)+' = '+so(y)],
  ['Bước 3. Thay y = '+so(y)+' vào (3):','x = '+sub+' = '+so(x)],['Kết luận:','Hệ có nghiệm duy nhất (x; y) = ('+so(x)+'; '+so(y)+')']]};
const veBuoc=(K,rows,b,y0)=>{let s='';for(let i=0;i<Math.min(b,rows.length);i++){const y=y0+i*44,cuoi=i===b-1;if(cuoi)s+=K.hcn(10,y-15,420,43,{f:'#fff8e1',m:'#ffcc80',r:6});s+=K.chu(18,y,rows[i][0],{a:'start',c:12,dam:1,m:'#5d4037'})+K.chu(30,y+22,rows[i][1],{a:'start',c:15,dam:1,m:i===rows.length-1?'#2e7d32':'#1a237e'})}return s};
const doThiNho=(K,a1,b1,c1,a2,b2,c2,x,y,hien)=>{const ax=K.truc({x0:-6,x1:6,y0:-6,y1:6,X:448,Y:150,W:160,H:160,bx:2,by:2});let s=ax.s+veDT(K,ax,a1,b1,c1,'#e53935',2)+veDT(K,ax,a2,b2,c2,'#1e88e5',2);if(hien)s+=K.tron(ax.px(x),ax.py(y),4.5,{f:'#2e7d32',m:'#fff'});return s+K.chu(528,345,'Minh hoạ: hai đường thẳng',{c:11,m:'#555'})+K.chu(528,360,'cắt nhau tại nghiệm của hệ',{c:11,m:'#555'})};
S.them({id:'t9_pp_the',mon:'Toán',lop:[9],bai:'Bài 2',ten:'Giải hệ bằng phương pháp thế (từng bước)',
 mota:'Bấm "Bước tiếp" để xem từng bước: rút x từ phương trình (1), thế vào (2) được phương trình một ẩn, giải tìm y rồi thay lại tìm x. Bấm "Đề khác" để luyện với hệ mới. Phương pháp thế đưa hệ hai ẩn về phương trình một ẩn.',kt:[620,400],
 trangthai:()=>({d:{b1:-2,c1:-1,a2:3,b2:1,c2:11,x:3,y:2},b:0}),
 nut:[{ten:'Bước tiếp ▶',lam:(v,st)=>{st.b=Math.min(6,st.b+1)}},{ten:'Hiện hết các bước',lam:(v,st)=>{st.b=6}},{ten:'Làm lại',lam:(v,st)=>{st.b=0}},{ten:'Đề khác',lam:(v,st)=>{st.d=sinhThe();st.b=0}}],
 ve:(v,st,t,K)=>{const d=st.d;let s=K.chu(18,30,'Giải hệ phương trình:',{a:'start',c:14,dam:1})+ngoac(K,30,42,92)+K.chu(44,62,pt2(1,d.b1,d.c1)+'      (1)',{a:'start',c:16,dam:1})+K.chu(44,88,pt2(d.a2,d.b2,d.c2)+'      (2)',{a:'start',c:16,dam:1});
  s+=veBuoc(K,buocThe(d),st.b,122);if(st.b===0)s+=K.chu(220,200,'Bấm "Bước tiếp ▶" để bắt đầu',{c:14,m:'#888'});
  s+=K.chu(528,40,'Bước đã làm: '+st.b+'/6',{c:13,dam:1,m:'#6a1b9a'});s+=doThiNho(K,1,d.b1,d.c1,d.a2,d.b2,d.c2,d.x,d.y,st.b>=6);return s},
 so:(v,st)=>{const d=st.d;return [['Hệ số của y sau khi thế',so(d.b2-d.a2*d.b1)],['Nghiệm',st.b>=6?'('+so(d.x)+'; '+so(d.y)+')':'?'],['Thử lại (1)',st.b>=6?so(d.x+d.b1*d.y)+' = '+so(d.c1):'…'],['Thử lại (2)',st.b>=6?so(d.a2*d.x+d.b2*d.y)+' = '+so(d.c2):'…']]}});

/* ================= Bài 2: phương pháp cộng đại số ================= */
const sinhCong=()=>{for(let k=0;k<500;k++){const a1=nz(5),b1=nz(5),a2=nz(5),b2=nz(5),x=ri(-4,4),y=ri(-4,4);if(a1*b2-a2*b1===0)continue;const c1=a1*x+b1*y,c2=a2*x+b2*y;if(Math.abs(c1)>30||Math.abs(c2)>30)continue;return {a1,b1,c1,a2,b2,c2,x,y}}return {a1:2,b1:3,c1:7,a2:3,b2:-2,c2:4,x:2,y:1}};
const buocCong=d=>{const {a1,b1,c1,a2,b2,c2,x,y}=d,g=gcd(a1,a2),m1=Math.abs(a2)/g,m2=Math.abs(a1)/g,A1=a1*m1,B1=b1*m1,C1=c1*m1,A2=a2*m2,B2=b2*m2,C2=c2*m2,cong=A1===-A2,Ky=cong?B1+B2:B1-B2,R=cong?C1+C2:C1-C2;
 const b1r=(m1===1&&m2===1)?['Bước 1. Hệ số của x ở (1) và (2) đã có cùng giá trị tuyệt đối:','(3) = (1);  (4) = (2)']:['Bước 1. Nhân hai vế của (1) với '+m1+', của (2) với '+m2+':',pt2(A1,B1,C1)+'  (3);   '+pt2(A2,B2,C2)+'  (4)'];
 const r3=bt([[a1,'x']])+(b1<0?' − ':' + ')+so(Math.abs(b1))+'·'+par(y)+' = '+so(c1)+'  ⟺  '+bt([[a1,'x']])+' = '+so(c1-b1*y)+(a1!==1?'  ⟺  x = '+so(x):'');
 return [b1r,['Bước 2. '+(cong?'Cộng':'Trừ')+' từng vế (3) và (4) (hệ số của x '+(cong?'đối nhau':'bằng nhau')+'):',bt([[Ky,'y']])+' = '+so(R)],['Giải phương trình một ẩn:','y = '+so(R)+' : '+par(Ky)+' = '+so(y)],
  ['Bước 3. Thay y = '+so(y)+' vào (1):',r3],['Kết luận:','Hệ có nghiệm duy nhất (x; y) = ('+so(x)+'; '+so(y)+')']]};
S.them({id:'t9_pp_cong',mon:'Toán',lop:[9],bai:'Bài 2',ten:'Giải hệ bằng phương pháp cộng đại số (từng bước)',
 mota:'Bấm "Bước tiếp": nhân hai vế mỗi phương trình với số thích hợp để hệ số của x bằng nhau hoặc đối nhau, rồi trừ (hoặc cộng) từng vế để khử x, giải tìm y, thay lại tìm x. Bấm "Đề khác" để luyện thêm.',kt:[620,400],
 trangthai:()=>({d:{a1:2,b1:3,c1:7,a2:3,b2:-2,c2:4,x:2,y:1},b:0}),
 nut:[{ten:'Bước tiếp ▶',lam:(v,st)=>{st.b=Math.min(5,st.b+1)}},{ten:'Hiện hết các bước',lam:(v,st)=>{st.b=5}},{ten:'Làm lại',lam:(v,st)=>{st.b=0}},{ten:'Đề khác',lam:(v,st)=>{st.d=sinhCong();st.b=0}}],
 ve:(v,st,t,K)=>{const d=st.d;let s=K.chu(18,30,'Giải hệ phương trình:',{a:'start',c:14,dam:1})+ngoac(K,30,42,92)+K.chu(44,62,pt2(d.a1,d.b1,d.c1)+'      (1)',{a:'start',c:16,dam:1})+K.chu(44,88,pt2(d.a2,d.b2,d.c2)+'      (2)',{a:'start',c:16,dam:1});
  s+=veBuoc(K,buocCong(d),st.b,122);if(st.b===0)s+=K.chu(220,200,'Bấm "Bước tiếp ▶" để bắt đầu',{c:14,m:'#888'});
  s+=K.chu(528,40,'Bước đã làm: '+st.b+'/5',{c:13,dam:1,m:'#6a1b9a'});s+=doThiNho(K,d.a1,d.b1,d.c1,d.a2,d.b2,d.c2,d.x,d.y,st.b>=5);return s},
 so:(v,st)=>{const d=st.d,g=gcd(d.a1,d.a2);return [['Nhân (1) với',String(Math.abs(d.a2)/g)],['Nhân (2) với',String(Math.abs(d.a1)/g)],['Nghiệm',st.b>=5?'('+so(d.x)+'; '+so(d.y)+')':'?'],['Thử lại (2)',st.b>=5?so(d.a2*d.x+d.b2*d.y)+' = '+so(d.c2):'…']]}});

/* ================= Bài 5: cân thăng bằng – cộng cùng một số ================= */
S.them({id:'t9_bdt_can',mon:'Toán',lop:[9],bai:'Bài 5',ten:'Cái cân và tính chất cộng của bất đẳng thức',
 mota:'Đĩa trái có a kg, đĩa phải có b kg. Kéo c để thêm c kg vào CẢ HAI đĩa: cân vẫn nghiêng về cùng một phía. Nếu a > b thì a + c > b + c (cộng cùng một số vào hai vế, bất đẳng thức không đổi chiều).',kt:[620,380],
 tham:{a:{min:1,max:9,buoc:1,mac:6,ten:'a',dv:'kg'},b:{min:1,max:9,buoc:1,mac:4,ten:'b',dv:'kg'},c:{min:0,max:6,buoc:1,mac:0,ten:'Thêm c',dv:'kg'}},
 ve:(v,st,t,K)=>{const L=v.a+v.c,R=v.b+v.c,th=Math.max(-14,Math.min(14,(L-R)*3.5))*PI/180,cx=310,cy=150,len=210;let s='';
  s+=K.da([[cx,cy],[cx-40,345],[cx+40,345]],{f:'#bcaaa4',m:'#5d4037'})+K.hcn(cx-110,345,220,14,{f:'#8d6e63',m:'#5d4037',r:4});
  const Lx=cx-len*Math.cos(th),Ly=cy+len*Math.sin(th),Rx=cx+len*Math.cos(th),Ry=cy-len*Math.sin(th);s+=K.duong(Lx,Ly,Rx,Ry,{w:7,m:'#6d4c41'})+K.tron(cx,cy,8,{f:'#ffb300',m:'#5d4037'});
  const dia=(x,y,kg,c,mau)=>{let r=K.duong(x,y,x-58,y+110,{w:1.2})+K.duong(x,y,x+55,y+110,{w:1.2})+`<path d="M${(x-65).toFixed(1)} ${(y+110).toFixed(1)} Q${x.toFixed(1)} ${(y+132).toFixed(1)} ${(x+65).toFixed(1)} ${(y+110).toFixed(1)} Z" fill="#cfd8dc" stroke="#455a64" stroke-width="1.6"/>`;
   const h1=(kg-c)*6,h2=c*6;r+=K.hcn(x-28,y+110-h1,56,h1,{f:mau,m:'#333',w:1,r:3});if(h1>=14)r+=K.chu(x,y+110-h1/2+5,so(kg-c)+' kg',{c:12,dam:1,m:'#fff'});if(c>0){r+=K.hcn(x-28,y+110-h1-h2,56,h2,{f:'#43a047',m:'#333',w:1,r:3});if(h2>=14)r+=K.chu(x,y+110-h1-h2/2+5,'+'+c,{c:12,dam:1,m:'#fff'})}return r};
  s+=dia(Lx,Ly,L,v.c,'#e53935')+dia(Rx,Ry,R,v.c,'#1e88e5');
  const ss=(x,y)=>x>y?'>':x<y?'<':'=';s+=K.chu(310,34,'a '+ss(v.a,v.b)+' b   ⇒   a + c '+ss(L,R)+' b + c',{c:18,dam:1});
  s+=K.chu(310,60,so(v.a)+' '+ss(v.a,v.b)+' '+so(v.b)+'      và      '+so(L)+' '+ss(L,R)+' '+so(R),{c:15,m:'#1565c0',dam:1});
  s+=K.chu(80,372,'Đĩa trái: a + c = '+so(L)+' kg',{a:'start',c:12,m:'#c62828'})+K.chu(540,372,'Đĩa phải: b + c = '+so(R)+' kg',{a:'end',c:12,m:'#1565c0'});return s},
 so:v=>{const ss=(x,y)=>x>y?'>':x<y?'<':'=';return [['a ? b',so(v.a)+' '+ss(v.a,v.b)+' '+so(v.b)],['a + c ? b + c',so(v.a+v.c)+' '+ss(v.a+v.c,v.b+v.c)+' '+so(v.b+v.c)],['Hiệu (a + c) − (b + c)',so(v.a-v.b)],['Chiều bất đẳng thức','không đổi']]}});

/* ================= Bài 5: nhân hai vế với số âm – đổi chiều ================= */
S.them({id:'t9_bdt_nhan',mon:'Toán',lop:[9],bai:'Bài 5',ten:'Nhân hai vế bất đẳng thức với một số',
 mota:'Kéo a, b (trục trên) và số nhân c. Trục dưới biểu diễn a·c và b·c. Khi c > 0 thứ tự giữ nguyên; khi c < 0 hai điểm "đổi chỗ" qua gốc O: nhân hai vế với số âm thì bất đẳng thức đổi chiều.',kt:[620,360],
 tham:{a:{min:-5,max:5,buoc:0.5,mac:1,ten:'a'},b:{min:-5,max:5,buoc:0.5,mac:3,ten:'b'},c:{min:-3,max:3,buoc:0.5,mac:-2,ten:'Số nhân c'}},
 diem:[{id:'a',vitri:v=>[310+v.a*17.5,110],keo:(v,st,x)=>{v.a=Math.round((x-310)/17.5*2)/2}},{id:'b',vitri:v=>[310+v.b*17.5,110],keo:(v,st,x)=>{v.b=Math.round((x-310)/17.5*2)/2}}],
 ve:(v,st,t,K)=>{const px=x=>310+x*17.5,ss=(x,y)=>x>y?'>':x<y?'<':'=';let s='';
  const truc=(y)=>{let r=K.mui(14,y,606,y,'#000',1.4);for(let x=-16;x<=16;x++){r+=K.duong(px(x),y-(x%4===0?6:3),px(x),y+(x%4===0?6:3),{w:1})}for(let x=-16;x<=16;x+=4)r+=K.chu(px(x),y+20,so(x),{c:11});return r};
  s+=truc(110)+truc(270);const ac=v.a*v.c,bc=v.b*v.c;
  s+=K.duong(px(v.a),116,px(ac),264,{m:'#e53935',d:1,w:1.2})+K.duong(px(v.b),116,px(bc),264,{m:'#1e88e5',d:1,w:1.2});
  const gan=Math.abs(v.a-v.b)<1.6,gan2=Math.abs(ac-bc)<1.6;
  s+=K.tron(px(v.a),110,6,{f:'#e53935',m:'#e53935'})+K.chu(px(v.a),gan&&v.a>v.b?82:92,'a = '+so(v.a),{c:12,dam:1,m:'#e53935'})+K.tron(px(v.b),110,6,{f:'#1e88e5',m:'#1e88e5'})+(v.a===v.b?K.chu(px(v.b),74,'b = a',{c:12,dam:1,m:'#1e88e5'}):K.chu(px(v.b),gan&&v.b>=v.a?82:92,'b = '+so(v.b),{c:12,dam:1,m:'#1e88e5'}));
  s+=K.tron(px(ac),270,6,{f:'#e53935',m:'#e53935'})+K.chu(px(ac),gan2&&ac>bc?318:304,'a·c = '+so(ac),{c:12,dam:1,m:'#e53935'})+K.tron(px(bc),270,6,{f:'#1e88e5',m:'#1e88e5'})+(ac===bc?K.chu(px(bc),332,'b·c = a·c',{c:12,dam:1,m:'#1e88e5'}):K.chu(px(bc),gan2&&bc>=ac?318:304,'b·c = '+so(bc),{c:12,dam:1,m:'#1e88e5'}));
  s+=K.chu(310,34,'a '+ss(v.a,v.b)+' b     nhân hai vế với c = '+so(v.c)+'     a·c '+ss(ac,bc)+' b·c',{c:16,dam:1});
  const kl=v.a===v.b?'a = b nên a·c = b·c':v.c>0?'c > 0: bất đẳng thức giữ nguyên chiều':v.c<0?'c < 0: bất đẳng thức ĐỔI CHIỀU':'c = 0: a·c = b·c = 0';
  s+=K.chu(310,192,kl,{c:15,dam:1,m:v.c<0&&v.a!==v.b?'#c62828':'#2e7d32'})+K.chu(20,60,'Trục số: a và b',{a:'start',c:12,m:'#555'})+K.chu(20,236,'Trục số: a·c và b·c',{a:'start',c:12,m:'#555'});return s},
 so:v=>{const ss=(x,y)=>x>y?'>':x<y?'<':'=';return [['a ? b',so(v.a)+' '+ss(v.a,v.b)+' '+so(v.b)],['a·c',so(v.a*v.c)],['b·c',so(v.b*v.c)],['a·c ? b·c',so(v.a*v.c)+' '+ss(v.a*v.c,v.b*v.c)+' '+so(v.b*v.c)]]}});

/* ================= Bài 6: bất phương trình bậc nhất – tập nghiệm trên trục số ================= */
const DAU=['>','<','≥','≤'],DOI={'>':'<','<':'>','≥':'≤','≤':'≥'};
const thoa=(val,d)=>d==='>'?val>0:d==='<'?val<0:d==='≥'?val>=0:val<=0;
S.them({id:'t9_bpt_taphiem',mon:'Toán',lop:[9],bai:'Bài 6',ten:'Giải bất phương trình ax + b > 0 và biểu diễn tập nghiệm',
 mota:'Chọn a, b và dấu của bất phương trình. Chuyển vế rồi chia hai vế cho a: nếu a < 0 phải đổi chiều. Tập nghiệm được biểu diễn trên trục số (phần bị gạch không thuộc tập nghiệm; dấu ngoặc tròn: không lấy đầu mút, ngoặc vuông: có lấy). Kéo điểm thử x₀ để kiểm tra.',kt:[620,380],
 tham:{a:{min:-5,max:5,buoc:1,mac:2,ten:'a'},b:{min:-10,max:10,buoc:1,mac:-6,ten:'b'},d:{min:1,max:4,buoc:1,mac:1,ten:'Dấu (> < ≥ ≤)'}},
 trangthai:()=>({x0:5}),
 diem:[{id:'x0',vitri:(v,st)=>[310+st.x0*27,290],keo:(v,st,x)=>{st.x0=Math.max(-10,Math.min(10,Math.round((x-310)/27*2)/2))}}],
 ve:(v,st,t,K)=>{const d=DAU[v.d-1],px=x=>310+x*27;let s='';const vt=bt([[v.a,'x'],[v.b,'']]);
  s+=K.chu(20,36,'Giải bất phương trình:  '+vt+' '+d+' 0',{a:'start',c:17,dam:1,m:'#1a237e'});
  if(v.a===0){s+=K.chu(20,80,'a = 0: đây không phải bất phương trình bậc nhất một ẩn.',{a:'start',c:14,dam:1,m:'#c62828'})+K.chu(20,106,'Bất đẳng thức '+so(v.b)+' '+d+' 0 '+(thoa(v.b,d)?'đúng với mọi x.':'sai với mọi x.'),{a:'start',c:14})}
  else{const d2=v.a<0?DOI[d]:d,ng=frs(-v.b,v.a),x1=-v.b/v.a;
   s+=K.chu(30,74,'⟺  '+bt([[v.a,'x']])+' '+d+' '+so(-v.b)+'      (chuyển b sang vế phải, đổi dấu)',{a:'start',c:14});
   s+=K.chu(30,104,'⟺  x '+d2+' '+so(-v.b)+' : '+par(v.a)+'      ('+(v.a>0?'chia cho a = '+so(v.a)+' > 0, giữ nguyên chiều':'chia cho a = '+so(v.a)+' < 0, ĐỔI CHIỀU')+')',{a:'start',c:14,m:v.a<0?'#c62828':'#000'});
   s+=K.chu(30,134,'⟺  x '+d2+' '+ng,{a:'start',c:15,dam:1});
   s+=K.hcn(20,150,330,34,{f:'#e8f5e9',m:'#66bb6a',r:6})+K.chu(32,173,'Tập nghiệm: S = {x | x '+d2+' '+ng+'}',{a:'start',c:15,dam:1,m:'#1b5e20'});
   const y=250,X1=px(x1);s+=K.mui(20,y,605,y,'#000',1.5);for(let x=-10;x<=10;x++)s+=K.duong(px(x),y-4,px(x),y+4,{w:1})+(x%2===0&&Math.abs(px(x)-X1)>16?K.chu(px(x),y+22,so(x),{c:11}):'');
   const phai=d2==='>'||d2==='≥';
   for(let xx=phai?24:X1+6;xx<(phai?X1-2:600);xx+=7)s+=K.duong(xx,y+7,xx+7,y-7,{m:'#9e9e9e',w:1.2});
   s+=K.duong(phai?X1:22,y,phai?600:X1,y,{m:'#2e7d32',w:4});
   const ngo=d2==='>'?'(':d2==='<'?')':d2==='≥'?'[':']';s+=K.chu(X1,y+9,ngo,{c:28,dam:1,m:'#c62828'})+K.chu(X1,y-18,ng,{c:13,dam:1,m:'#c62828'});
  }
  const val=v.a*st.x0+v.b,ok=thoa(val,d);s+=K.tron(px(st.x0),290,6,{f:ok?'#2e7d32':'#c62828',m:'#fff'})+K.chu(px(st.x0),316,'x₀ = '+so(st.x0),{c:12,dam:1,m:ok?'#2e7d32':'#c62828'});
  s+=K.chu(20,354,'Thử x₀ = '+so(st.x0)+':  '+so(v.a)+'·'+par(st.x0)+' + '+par(v.b)+' = '+so(val)+'  →  '+(ok?'thoả mãn (x₀ thuộc tập nghiệm)':'không thoả mãn'),{a:'start',c:13,dam:1,m:ok?'#2e7d32':'#c62828'});return s},
 so:(v,st)=>{const d=DAU[v.d-1];if(v.a===0)return [['a','0'],['Kết luận',thoa(v.b,d)?'Mọi x':'Vô nghiệm']];const d2=v.a<0?DOI[d]:d;return [['Đổi chiều?',v.a<0?'Có (a < 0)':'Không (a > 0)'],['Nghiệm','x '+d2+' '+frs(-v.b,v.a)],['−b : a',so(-v.b/v.a,3)],['x₀ thoả mãn?',thoa(v.a*st.x0+v.b,d)?'Có':'Không']]}});

/* ================= Bài 7: √(A²) = |A| ================= */
S.them({id:'t9_can_A2',mon:'Toán',lop:[9],bai:'Bài 7',ten:'Hằng đẳng thức √(A²) = |A|',
 mota:'Kéo A (hoặc kéo điểm trên trục hoành). Đồ thị y = √(x²) trùng với y = |x| (hình chữ V), không phải y = x. Với A ≥ 0 thì √(A²) = A; với A < 0 thì √(A²) = −A.',kt:[620,380],
 tham:{A:{min:-6,max:6,buoc:0.5,mac:-3,ten:'A'}},
 diem:[{id:'A',vitri:v=>{const ax=KK.truc({x0:-6,x1:6,y0:-1,y1:7,X:24,Y:30,W:340,H:300});return [ax.px(v.A),ax.py(0)]},keo:(v,st,x)=>{const ax=KK.truc({x0:-6,x1:6,y0:-1,y1:7,X:24,Y:30,W:340,H:300});v.A=Math.round(ax.ix(x)*2)/2}}],
 ve:(v,st,t,K)=>{const ax=K.truc({x0:-6,x1:6,y0:-1,y1:7,X:24,Y:30,W:340,H:300});let s=ax.s;s+=K.ham(x=>x,ax,{m:'#bdbdbd',w:1.5})+K.ham(x=>Math.sqrt(x*x),ax,{m:'#1565c0',w:3});
  s+=K.chu(ax.px(4.6),ax.py(6.2),'y = x',{c:12,m:'#9e9e9e'})+K.chu(ax.px(-2.7),ax.py(6.4),'y = √(x²) = |x|',{c:13,dam:1,m:'#1565c0'});
  const A=v.A,y=Math.abs(A);s+=K.duong(ax.px(A),ax.py(0),ax.px(A),ax.py(y),{m:'#e53935',w:2.5})+K.tron(ax.px(A),ax.py(y),5.5,{f:'#e53935',m:'#fff'})+K.chu(ax.px(A)+(A<0?-8:8),ax.py(y/2)+4,so(y),{a:A<0?'end':'start',c:13,dam:1,m:'#e53935'});
  const X=392;s+=K.chu(X,50,'A = '+so(A),{a:'start',c:18,dam:1});s+=K.chu(X,86,'A² = '+par(A)+'² = '+so(A*A),{a:'start',c:16});s+=K.chu(X,122,'√(A²) = √'+so(A*A)+' = '+so(y),{a:'start',c:16});
  s+=K.chu(X,158,'|A| = |'+so(A)+'| = '+so(y),{a:'start',c:16});s+=K.hcn(X-6,180,224,74,{f:'#e3f2fd',m:'#64b5f6',r:8})+K.chu(X+4,206,'√(A²) = |A| = '+so(y),{a:'start',c:16,dam:1,m:'#0d47a1'});
  s+=K.chu(X+4,236,A>=0?'A ≥ 0 nên √(A²) = A':'A < 0 nên √(A²) = −A',{a:'start',c:14,dam:1,m:A>=0?'#2e7d32':'#c62828'});
  s+=K.chu(X,290,'Lưu ý: √(A²) luôn ≥ 0,',{a:'start',c:12,m:'#555'})+K.chu(X,308,'nên không thể bằng A khi A âm.',{a:'start',c:12,m:'#555'});return s},
 so:v=>[['A',so(v.A)],['A²',so(v.A*v.A)],['√(A²)',so(Math.abs(v.A))],['|A|',so(Math.abs(v.A))]]});

/* ================= Bài 7: điều kiện xác định của √(ax + b) ================= */
S.them({id:'t9_can_dkxd',mon:'Toán',lop:[9],bai:'Bài 7',ten:'Điều kiện xác định của căn thức √(ax + b)',
 mota:'Kéo a, b. Căn thức √(ax + b) chỉ xác định khi biểu thức dưới dấu căn không âm: ax + b ≥ 0. Phần đồ thị chỉ tồn tại trên khoảng xác định (tô xanh trên trục hoành).',kt:[620,380],
 tham:{a:{min:-3,max:3,buoc:0.5,mac:1,ten:'a'},b:{min:-6,max:6,buoc:1,mac:2,ten:'b'}},
 ve:(v,st,t,K)=>{const ax=K.truc({x0:-8,x1:8,y0:-1,y1:6,X:24,Y:40,W:360,H:280,bx:1,by:1});let s=ax.s;const f=x=>{const u=v.a*x+v.b;return u>=-1e-12?Math.sqrt(Math.max(0,u)):NaN};
  const a=v.a,b=v.b,x1=a!==0?-b/a:0;let lo=-8,hi=8,co=true;if(a>0)lo=Math.max(-8,x1);else if(a<0)hi=Math.min(8,x1);else if(b<0)co=false;if(lo>hi)co=false;
  if(co)s+=K.duong(ax.px(lo),ax.py(0),ax.px(hi),ax.py(0),{m:'#43a047',w:6});s+=K.ham(f,ax,{m:'#1565c0',w:3,n:400});
  if(a!==0&&x1>=-8&&x1<=8)s+=K.tron(ax.px(x1),ax.py(0),5,{f:'#e53935',m:'#fff'})+K.chu(ax.px(x1),ax.py(0)+30,'x = '+frs(-2*b,2*a),{c:12,dam:1,m:'#e53935'});
  const bx=bt([[a,'x'],[b,'']]);const X=402;s+=K.chu(X,50,'y = √('+bx+')',{a:'start',c:18,dam:1,m:'#1565c0'});
  s+=K.chu(X,90,'Xác định khi:',{a:'start',c:14,dam:1});s+=K.chu(X,118,bx+' ≥ 0',{a:'start',c:16});
  let kl;if(a>0)kl='x ≥ '+frs(-2*b,2*a);else if(a<0)kl='x ≤ '+frs(-2*b,2*a);else kl=b>=0?'mọi x (vì '+so(b)+' ≥ 0)':'không có x nào';
  if(a!==0)s+=K.chu(X,146,'⟺  '+bt([[a,'x']])+' ≥ '+so(-b),{a:'start',c:16});s+=K.hcn(X-6,166,222,40,{f:'#e8f5e9',m:'#66bb6a',r:6})+K.chu(X+4,192,'⟺  '+kl,{a:'start',c:16,dam:1,m:'#1b5e20'});
  if(a<0)s+=K.chu(X,228,'(chia hai vế cho a < 0: đổi chiều)',{a:'start',c:12,m:'#c62828'});
  s+=K.duong(X,270,X+26,270,{m:'#43a047',w:6})+K.chu(X+34,274,'các giá trị x làm căn xác định',{a:'start',c:12});return s},
 so:v=>{const a=v.a,b=v.b;return [['Biểu thức dưới căn',bt([[a,'x'],[b,'']])],['Điều kiện',a>0?'x ≥ '+frs(-2*b,2*a):a<0?'x ≤ '+frs(-2*b,2*a):(b>=0?'mọi x':'không có x nào')],['Giá trị tại x = 0',v.b>=0?so(Math.sqrt(v.b),3):'không xác định']]}});

/* ================= Bài 9: đưa thừa số ra ngoài dấu căn ================= */
const tachBP=n=>{let k=1;for(let i=Math.floor(Math.sqrt(n));i>=1;i--)if(n%(i*i)===0){k=i;break}return [k,n/(k*k)]};
S.them({id:'t9_can_duara',mon:'Toán',lop:[9],bai:'Bài 9',ten:'Đưa thừa số ra ngoài dấu căn: √(k²·m) = k√m',
 mota:'Kéo n. Hình vuông có diện tích n được chia thành k × k hình vuông nhỏ, mỗi hình có diện tích m (n = k²·m). Cạnh hình vuông lớn gồm k cạnh nhỏ, mỗi cạnh dài √m nên √n = k√m.',kt:[620,400],
 tham:{n:{min:1,max:300,buoc:1,mac:72,ten:'n'}},
 ve:(v,st,t,K)=>{const n=v.n,[k,m]=tachBP(n),X0=40,Y0=50,Wd=300,c=Wd/k;let s='';
  for(let i=0;i<k;i++)for(let j=0;j<k;j++){s+=K.hcn(X0+i*c,Y0+j*c,c,c,{f:(i+j)%2?'#bbdefb':'#e3f2fd',m:'#1565c0',w:1});if(c>=30)s+=K.chu(X0+i*c+c/2,Y0+j*c+c/2+5,so(m),{c:Math.min(16,c/2.6),m:'#0d47a1'})}
  s+=K.hcn(X0,Y0,Wd,Wd,{m:'#0d47a1',w:2.5});
  for(let i=0;i<k;i++){s+=K.duong(X0+i*c+2,Y0-10,X0+(i+1)*c-2,Y0-10,{m:'#e53935',w:2})}
  s+=K.chu(X0+Wd/2,Y0-18,k+' đoạn, mỗi đoạn dài '+(m===1?'1':'√'+so(m)),{c:13,dam:1,m:'#e53935'});s+=K.chu(X0+Wd/2,Y0+Wd+24,'Diện tích: '+k+' × '+k+' × '+so(m)+' = '+so(n),{c:13,dam:1});
  const X=380;s+=K.chu(X,60,'n = '+so(n),{a:'start',c:18,dam:1});s+=K.chu(X,96,'n = '+(k>1?k+'² · '+so(m)+' = '+(k*k)+' · '+so(m):'1² · '+so(m)),{a:'start',c:15});
  s+=K.hcn(X-6,118,236,50,{f:'#e3f2fd',m:'#64b5f6',r:8});s+=K.chu(X+4,150,m===1?'√'+so(n)+' = '+k:k===1?'√'+so(n)+' (không đưa ra được)':'√'+so(n)+' = √('+k+'²·'+so(m)+') = '+k+'√'+so(m),{a:'start',c:15,dam:1,m:'#0d47a1'});
  s+=K.chu(X,194,'√'+so(n)+' ≈ '+so(Math.sqrt(n),4),{a:'start',c:14});if(k>1&&m>1)s+=K.chu(X,218,k+' · √'+so(m)+' ≈ '+k+' · '+so(Math.sqrt(m),4)+' ≈ '+so(k*Math.sqrt(m),4),{a:'start',c:14});
  s+=K.chu(X,262,m===1?'n là số chính phương.':k===1?'n không có ước chính phương > 1.':'k² = '+(k*k)+' là ước chính phương',{a:'start',c:13,m:'#6a1b9a'});if(m>1&&k>1)s+=K.chu(X,280,'lớn nhất của '+so(n)+'.',{a:'start',c:13,m:'#6a1b9a'});return s},
 so:v=>{const [k,m]=tachBP(v.n);return [['n',so(v.n)],['k (thừa số đưa ra)',String(k)],['m (còn trong căn)',so(m)],['√n ≈',so(Math.sqrt(v.n),4)],['Kết quả',m===1?String(k):(k===1?'√'+m:k+'√'+m)]]}});

/* ================= Bài 10: căn bậc ba – cạnh hình lập phương ================= */
S.them({id:'t9_can_bac_ba',mon:'Toán',lop:[9],bai:'Bài 10',ten:'Căn bậc ba: cạnh hình lập phương có thể tích |a|',
 mota:'Kéo a. Hình lập phương có thể tích |a| có cạnh ∛|a|. Căn bậc ba của số âm là số âm: ∛(−a) = −∛a; khi a là lập phương đúng, hình được chia thành các khối đơn vị.',kt:[620,380],
 tham:{a:{min:-125,max:125,buoc:1,mac:27,ten:'a'}},
 ve:(v,st,t,K)=>{const a=v.a,e=Math.cbrt(Math.abs(a)),r=Math.cbrt(a),L=e*44,dx=0.5*L*0.7,dy=0.5*L*0.7,x0=70,y0=330;let s='';
  if(L>0){const F=[[x0,y0],[x0+L,y0],[x0+L,y0-L],[x0,y0-L]],T=[[x0,y0-L],[x0+L,y0-L],[x0+L+dx,y0-L-dy],[x0+dx,y0-L-dy]],R=[[x0+L,y0],[x0+L+dx,y0-dy],[x0+L+dx,y0-L-dy],[x0+L,y0-L]];
   s+=K.da(F,{f:'#90caf9',m:'#0d47a1'})+K.da(T,{f:'#bbdefb',m:'#0d47a1'})+K.da(R,{f:'#64b5f6',m:'#0d47a1'});
   const n=Math.round(e);if(Math.abs(n*n*n-Math.abs(a))<1e-9&&n>1){for(let i=1;i<n;i++){const f=i/n;s+=K.duong(x0+f*L,y0,x0+f*L,y0-L,{m:'#1565c0',w:0.8})+K.duong(x0,y0-f*L,x0+L,y0-f*L,{m:'#1565c0',w:0.8})+K.duong(x0+f*L,y0-L,x0+f*L+dx,y0-L-dy,{m:'#1565c0',w:0.8})+K.duong(x0+f*dx,y0-L-f*dy,x0+L+f*dx,y0-L-f*dy,{m:'#1565c0',w:0.8})+K.duong(x0+L+f*dx,y0-f*dy,x0+L+f*dx,y0-L-f*dy,{m:'#1565c0',w:0.8})+K.duong(x0+L,y0-f*L,x0+L+dx,y0-f*L-dy,{m:'#1565c0',w:0.8})}}
   s+=K.chu(x0+L/2,y0+20,'cạnh = '+so(e,3),{c:13,dam:1,m:'#c62828'})}else s+=K.chu(150,250,'a = 0: ∛0 = 0',{c:15,m:'#777'});
  const X=380;s+=K.chu(X,60,'a = '+so(a),{a:'start',c:18,dam:1});s+=K.chu(X,96,'Thể tích hình lập phương: |a| = '+so(Math.abs(a)),{a:'start',c:13});
  s+=K.hcn(X-6,116,236,48,{f:'#e3f2fd',m:'#64b5f6',r:8})+K.chu(X+4,147,'∛'+par(a)+' = '+so(r,3),{a:'start',c:17,dam:1,m:'#0d47a1'});
  s+=K.chu(X,192,'Thử lại: '+(r<0?'('+so(r,3)+')':so(r,3))+'³ '+(Math.abs(Math.round(r)-r)<1e-9?'= ':'≈ ')+so(Math.pow(Number(r.toFixed(3)),3),2),{a:'start',c:14});
  const n=Math.round(e);const lpd=n>=1&&Math.abs(n*n*n-Math.abs(a))<1e-9;s+=K.chu(X,226,a===0?'0 = 0³ (hình lập phương suy biến)':lpd?'|a| là lập phương của '+n+' (chia được':'|a| không là lập phương đúng',{a:'start',c:13,m:'#6a1b9a'});if(lpd)s+=K.chu(X,244,n+'×'+n+'×'+n+' khối đơn vị).',{a:'start',c:13,m:'#6a1b9a'});
  if(a<0)s+=K.chu(X,280,'a < 0 nên ∛a < 0: ∛'+par(a)+' = −∛'+so(-a),{a:'start',c:13,dam:1,m:'#c62828'});return s},
 so:v=>[['a',so(v.a)],['∛a',so(Math.cbrt(v.a),4)],['(∛a)³',so(Math.pow(Math.cbrt(v.a),3),3)]]});

/* ================= Bài 18: hàm số y = ax² ================= */
const trucP=K=>K.truc({x0:-4,x1:4,y0:-10,y1:10,X:24,Y:20,W:352,H:370,bx:1,by:2});
S.them({id:'t9_ham_ax2',mon:'Toán',lop:[9],bai:'Bài 18',ten:'Đồ thị hàm số y = ax² (thanh trượt a)',
 mota:'Kéo a và điểm M trên parabol. Đồ thị y = ax² (a ≠ 0) là parabol đỉnh O, nhận Oy làm trục đối xứng (M và M′ đối xứng). a > 0: đồ thị nằm phía trên trục hoành, O là điểm thấp nhất; a < 0: phía dưới, O là điểm cao nhất. |a| càng lớn parabol càng "hẹp".',kt:[620,410],
 tham:{a:{min:-3,max:3,buoc:0.25,mac:1,ten:'a'}},trangthai:()=>({x:2}),
 diem:[{id:'M',vitri:(v,st)=>{const ax=trucP(KK),y=Math.max(-10,Math.min(10,v.a*st.x*st.x));return [ax.px(st.x),ax.py(y)]},keo:(v,st,x)=>{const ax=trucP(KK),gh=v.a?Math.min(4,Math.floor(Math.sqrt(10/Math.abs(v.a))*2)/2):4;st.x=Math.max(-gh,Math.min(gh,Math.round(ax.ix(x)*2)/2))}}],
 ve:(v,st,t,K)=>{const ax=trucP(K);let s=ax.s;const a=v.a;
  if(a===0)s+=K.duong(ax.px(-4),ax.py(0),ax.px(4),ax.py(0),{m:'#1565c0',w:3});else s+=K.ham(x=>a*x*x,ax,{m:'#1565c0',w:3,n:300});
  const x=st.x,y=a*x*x;if(Math.abs(y)<=10){s+=K.duong(ax.px(x),ax.py(y),ax.px(-x),ax.py(y),{m:'#e53935',d:1,w:1.2})+K.tron(ax.px(x),ax.py(y),5.5,{f:'#e53935',m:'#fff'})+K.tron(ax.px(-x),ax.py(y),5,{f:'#fb8c00',m:'#fff'});
   s+=K.chu(ax.px(x)+(x>=0?8:-8),ax.py(y)+(a>=0?-8:16),'M',{a:x>=0?'start':'end',c:13,dam:1,m:'#e53935'})+K.chu(ax.px(-x)+(x>=0?-8:8),ax.py(y)+(a>=0?-8:16),'M′',{a:x>=0?'end':'start',c:13,dam:1,m:'#fb8c00'})}
  const X=398;s+=K.chu(X,40,a===0?'a = 0: không phải hàm y = ax² (a ≠ 0)':'y = '+bt([[a,'x²']]),{a:'start',c:a===0?12:18,dam:1,m:'#1565c0'});
  const xs=[-2,-1,0,1,2];s+=bang(K,X,60,[['x',...xs.map(z=>so(z))],['y',...xs.map(z=>so(a*z*z,2))]],[30,37,37,37,37,37],26,{c:12});
  s+=K.chu(X,140,'M('+so(x)+'; '+so(y,3)+')   M′('+so(-x)+'; '+so(y,3)+')',{a:'start',c:13,dam:1});
  const L=a>0?['a > 0: đồ thị nằm phía trên','trục hoành; O là điểm thấp nhất.','Hàm số đạt GTNN y = 0 tại x = 0.']:a<0?['a < 0: đồ thị nằm phía dưới','trục hoành; O là điểm cao nhất.','Hàm số đạt GTLN y = 0 tại x = 0.']:['','',''];
  L.forEach((z,i)=>{s+=K.chu(X,176+i*20,z,{a:'start',c:13,m:a>0?'#2e7d32':'#c62828'})});
  s+=K.chu(X,256,'Trục đối xứng: trục Oy',{a:'start',c:13});s+=K.chu(X,280,'Đỉnh parabol: O(0; 0)',{a:'start',c:13});if(Math.abs(y)>10)s+=K.chu(X,310,'(M nằm ngoài khung hình)',{a:'start',c:12,m:'#777'});return s},
 so:(v,st)=>[['a',so(v.a)],['x của M',so(st.x)],['y = a·x²',so(v.a*st.x*st.x,3)],['Bề lõm',v.a>0?'Hướng lên':v.a<0?'Hướng xuống':'–']]});

/* ================= Bài 19: Δ, số nghiệm, giao với trục hoành ================= */
S.them({id:'t9_pt_delta',mon:'Toán',lop:[9],bai:'Bài 19',ten:'Biệt thức Δ và số nghiệm của ax² + bx + c = 0',
 mota:'Kéo a, b, c. Nghiệm của phương trình ax² + bx + c = 0 là hoành độ giao điểm của parabol y = ax² + bx + c với trục hoành. Δ = b² − 4ac > 0: hai nghiệm phân biệt (2 giao điểm); Δ = 0: nghiệm kép (tiếp xúc); Δ < 0: vô nghiệm (không cắt).',kt:[620,400],
 tham:{a:{min:-3,max:3,buoc:0.5,mac:1,ten:'a'},b:{min:-6,max:6,buoc:0.5,mac:-2,ten:'b'},c:{min:-6,max:6,buoc:0.5,mac:-3,ten:'c'}},
 nut:[{ten:'Ví dụ nghiệm kép',lam:v=>{Object.assign(v,{a:1,b:-4,c:4})}},{ten:'Ví dụ vô nghiệm',lam:v=>{Object.assign(v,{a:1,b:2,c:3})}}],
 ve:(v,st,t,K)=>{const ax=K.truc({x0:-7,x1:7,y0:-10,y1:10,X:24,Y:20,W:350,H:360,bx:1,by:2});let s=ax.s;const {a,b,c}=v,D=b*b-4*a*c;
  s+=K.ham(x=>a*x*x+b*x+c,ax,{m:'#1565c0',w:3,n:400});const X=394;
  s+=K.chu(X,40,bt([[a,'x²'],[b,'x'],[c,'']])+' = 0',{a:'start',c:16,dam:1,m:'#1565c0'});
  if(a===0){s+=K.chu(X,76,'a = 0: không phải phương trình bậc hai.',{a:'start',c:12,dam:1,m:'#c62828'});return s}
  s+=K.chu(X,76,'Δ = b² − 4ac',{a:'start',c:14})+K.chu(X,100,'  = '+par(b)+'² − 4·'+par(a)+'·'+par(c)+' = '+so(D),{a:'start',c:14,dam:1});
  let L,mau;if(D>1e-12){const r1=(-b+Math.sqrt(D))/(2*a),r2=(-b-Math.sqrt(D))/(2*a);L=['Δ > 0: hai nghiệm phân biệt','x₁ = (−b + √Δ) : (2a) = '+so(r1,3),'x₂ = (−b − √Δ) : (2a) = '+so(r2,3)];mau='#2e7d32';
   const gan=Math.abs(r1-r2)*ax.W/14<22;[r1,r2].forEach((r,i)=>{const dy=(i&&gan)?38:0;if(r>=-7&&r<=7)s+=K.tron(ax.px(r),ax.py(0),6,{f:'#e53935',m:'#fff'})+K.hcn(ax.px(r)-9,ax.py(0)-27+dy,18,16,{f:'#fff',m:'none'})+K.chu(ax.px(r),ax.py(0)-14+dy,(i?'x₂':'x₁'),{c:12,dam:1,m:'#e53935'})})}
  else if(Math.abs(D)<=1e-12){const r=-b/(2*a);L=['Δ = 0: nghiệm kép','x₁ = x₂ = −b : (2a) = '+so(r,3),'Parabol tiếp xúc trục hoành'];mau='#6a1b9a';if(r>=-7&&r<=7)s+=K.tron(ax.px(r),ax.py(0),6,{f:'#6a1b9a',m:'#fff'})}
  else{L=['Δ < 0: phương trình vô nghiệm','Parabol không cắt trục hoành',''];mau='#c62828'}
  s+=K.hcn(X-6,118,226,86,{f:'#fafafa',m:mau,r:8});L.forEach((z,i)=>{s+=K.chu(X+2,142+i*24,z,{a:'start',c:i?13:14,dam:1,m:i?'#000':mau})});
  const bp=b/2,Dp=bp*bp-a*c;s+=K.chu(X,232,'Dùng Δ′ (b′ = b : 2 = '+so(bp)+'):',{a:'start',c:12,m:'#555'})+K.chu(X,250,'Δ′ = b′² − ac = '+so(Dp,3)+' (cùng dấu Δ)',{a:'start',c:12,m:'#555'});
  s+=K.chu(X,290,'Đỉnh parabol: x = −b : (2a) = '+so(-b/(2*a),3),{a:'start',c:12,m:'#555'});return s},
 so:v=>{const D=v.b*v.b-4*v.a*v.c;if(v.a===0)return [['a','0'],['Δ','–']];return [['Δ = b² − 4ac',so(D,3)],['Số nghiệm',D>1e-12?'2':Math.abs(D)<=1e-12?'1 (kép)':'0'],['Số giao điểm với Ox',D>1e-12?'2':Math.abs(D)<=1e-12?'1':'0'],['Nghiệm',D>1e-12?so((-v.b+Math.sqrt(D))/(2*v.a),3)+'; '+so((-v.b-Math.sqrt(D))/(2*v.a),3):Math.abs(D)<=1e-12?so(-v.b/(2*v.a),3):'–']]}});

/* ================= Bài 20: định lí Viète, nhẩm nghiệm ================= */
S.them({id:'t9_viete',mon:'Toán',lop:[9],bai:'Bài 20',ten:'Định lí Viète và nhẩm nghiệm',
 mota:'Kéo a, b, c. Khi phương trình ax² + bx + c = 0 có nghiệm x₁, x₂ thì x₁ + x₂ = −b/a và x₁·x₂ = c/a; trung điểm của x₁, x₂ trên trục số là −b/(2a). Nếu a + b + c = 0 thì x₁ = 1, x₂ = c/a; nếu a − b + c = 0 thì x₁ = −1, x₂ = −c/a.',kt:[620,380],
 tham:{a:{min:-5,max:5,buoc:1,mac:1,ten:'a'},b:{min:-10,max:10,buoc:1,mac:-5,ten:'b'},c:{min:-10,max:10,buoc:1,mac:6,ten:'c'}},
 nut:[{ten:'Ví dụ a + b + c = 0',lam:v=>{Object.assign(v,{a:2,b:-5,c:3})}},{ten:'Ví dụ a − b + c = 0',lam:v=>{Object.assign(v,{a:1,b:3,c:2})}}],
 ve:(v,st,t,K)=>{const {a,b,c}=v,D=b*b-4*a*c;let s=K.chu(20,36,'Phương trình:  '+bt([[a,'x²'],[b,'x'],[c,'']])+' = 0',{a:'start',c:17,dam:1,m:'#1565c0'});
  if(a===0)return s+K.chu(20,76,'a = 0: không phải phương trình bậc hai – hãy chọn a ≠ 0.',{a:'start',c:14,dam:1,m:'#c62828'});
  s+=K.chu(20,68,'Δ = '+par(b)+'² − 4·'+par(a)+'·'+par(c)+' = '+so(D),{a:'start',c:14});
  if(D<0)s+=K.chu(20,100,'Δ < 0: phương trình vô nghiệm, không áp dụng hệ thức Viète.',{a:'start',c:14,dam:1,m:'#c62828'});
  else{const x1=(-b+Math.sqrt(D))/(2*a),x2=(-b-Math.sqrt(D))/(2*a),px=x=>310+x*26,y=200;
   s+=bang(K,20,86,[['','Tính từ nghiệm','Theo Viète'],['x₁ + x₂',so(x1,3)+' + '+par(Number(x2.toFixed(3)))+' = '+so(x1+x2,3),'−b/a = '+frs(-b,a)],['x₁ · x₂',so(x1,3)+' · '+par(Number(x2.toFixed(3)))+' = '+so(x1*x2,3),'c/a = '+frs(c,a)]],[90,300,170],28,{c:13});
   s+=K.mui(20,y,605,y,'#000',1.4);for(let x=-11;x<=11;x++)s+=K.duong(px(x),y-4,px(x),y+4,{w:1})+(x%2===0?K.chu(px(x),y+20,so(x),{c:11}):'');
   const cl=x=>Math.max(-11.3,Math.min(11.3,x)),m=-b/(2*a);s+=K.duong(px(cl(x1)),y,px(cl(x2)),y,{m:'#fb8c00',w:4});
   s+=K.tron(px(cl(x1)),y,6,{f:'#e53935',m:'#fff'})+K.chu(px(cl(x1)),y-14,'x₁',{c:13,dam:1,m:'#e53935'})+K.tron(px(cl(x2)),y,6,{f:'#1e88e5',m:'#fff'})+K.chu(px(cl(x2)),y-(Math.abs(x1-x2)<0.8?28:14),'x₂',{c:13,dam:1,m:'#1e88e5'});
   if(Math.abs(m)<=11.3)s+=K.duong(px(m),y-22,px(m),y+28,{m:'#6a1b9a',d:1,w:1.3})+K.chu(px(m),y+44,'trung điểm −b/(2a) = '+so(m,3),{c:12,dam:1,m:'#6a1b9a'});}
  const sab=a+b+c,tab=a-b+c;let Y=290;s+=K.chu(20,Y,'Nhẩm nghiệm:',{a:'start',c:14,dam:1});
  s+=K.chu(40,Y+26,'a + b + c = '+so(sab)+(sab===0?'  ⇒  x₁ = 1;  x₂ = c/a = '+frs(c,a):'  (≠ 0)'),{a:'start',c:14,dam:sab===0?1:0,m:sab===0?'#2e7d32':'#777'});
  s+=K.chu(40,Y+52,'a − b + c = '+so(tab)+(tab===0?'  ⇒  x₁ = −1;  x₂ = −c/a = '+frs(-c,a):'  (≠ 0)'),{a:'start',c:14,dam:tab===0?1:0,m:tab===0?'#2e7d32':'#777'});return s},
 so:v=>{const {a,b,c}=v,D=b*b-4*a*c;if(!a)return [['a','0']];if(D<0)return [['Δ',so(D)],['Nghiệm','vô nghiệm']];const x1=(-b+Math.sqrt(D))/(2*a),x2=(-b-Math.sqrt(D))/(2*a);return [['x₁',so(x1,3)],['x₂',so(x2,3)],['x₁ + x₂',so(x1+x2,3)],['−b/a',so(-b/a,3)],['x₁·x₂',so(x1*x2,3)],['c/a',so(c/a,3)]]}});

/* ================= Bài 20: tìm hai số biết tổng và tích ================= */
S.them({id:'t9_tim_haiso',mon:'Toán',lop:[9],bai:'Bài 20',ten:'Tìm hai số biết tổng S và tích P (hình chữ nhật)',
 mota:'Hai số u, v có u + v = S và u·v = P là nghiệm của x² − Sx + P = 0. Hình ảnh: hình chữ nhật có nửa chu vi S và diện tích P. Điều kiện có hai số: S² − 4P ≥ 0; hình vuông cạnh S/2 có diện tích lớn nhất S²/4 trong các hình chữ nhật cùng nửa chu vi.',kt:[620,380],
 tham:{S:{min:2,max:20,buoc:1,mac:10,ten:'Tổng S'},P:{min:1,max:100,buoc:1,mac:21,ten:'Tích P'}},
 ve:(v,st,t,K)=>{const Sx=v.S,P=v.P,D=Sx*Sx-4*P,k=300/Sx,X0=30,Y0=60;let s='';
  const q=Sx/2;s+=K.hcn(X0,Y0,q*k,q*k,{f:'none',m:'#9e9e9e',w:1.5})+K.chu(X0+q*k/2,Y0+q*k+16,'hình vuông cạnh S/2 = '+so(q),{c:11,m:'#757575'});
  if(D>=0){const u=(Sx+Math.sqrt(D))/2,w=(Sx-Math.sqrt(D))/2;s+=K.hcn(X0,Y0,u*k,w*k,{f:'#ffe0b2',m:'#e65100',w:2.2});s+=K.chu(X0+u*k/2,Y0-8,'u = '+so(u,3),{c:13,dam:1,m:'#e65100'})+K.chu(X0+u*k+6,Y0+w*k/2+4,'v = '+so(w,3),{a:'start',c:13,dam:1,m:'#e65100'});
   if(w*k>24)s+=K.chu(X0+u*k/2,Y0+w*k/2+5,'diện tích P = '+so(P),{c:13,dam:1})}
  else s+=K.chu(X0+150,Y0+q*k+40,'Không có hình chữ nhật nào: P > S²/4',{c:13,dam:1,m:'#c62828'});
  const X=380;s+=K.chu(X,50,'u + v = '+so(Sx)+';   u · v = '+so(P),{a:'start',c:15,dam:1});s+=K.chu(X,82,'u, v là nghiệm của:',{a:'start',c:13});s+=K.chu(X,108,bt([[1,'x²'],[-Sx,'x'],[P,'']])+' = 0',{a:'start',c:16,dam:1,m:'#1565c0'});
  s+=K.chu(X,140,'Δ = S² − 4P = '+so(Sx*Sx)+' − '+so(4*P)+' = '+so(D),{a:'start',c:14});
  if(D>=0){const u=(Sx+Math.sqrt(D))/2,w=(Sx-Math.sqrt(D))/2;s+=K.hcn(X-6,158,236,58,{f:'#e8f5e9',m:'#66bb6a',r:8})+K.chu(X+2,182,'Hai số cần tìm:',{a:'start',c:13,dam:1,m:'#1b5e20'})+K.chu(X+2,205,so(u,3)+' và '+so(w,3),{a:'start',c:16,dam:1,m:'#1b5e20'});if(D===0)s+=K.chu(X,236,'(Δ = 0: hai số bằng nhau – hình vuông)',{a:'start',c:12,m:'#6a1b9a'})}
  else s+=K.hcn(X-6,158,236,40,{f:'#ffebee',m:'#e57373',r:8})+K.chu(X+2,183,'Δ < 0: không có hai số nào',{a:'start',c:14,dam:1,m:'#c62828'});
  s+=K.chu(X,276,'S²/4 = '+so(Sx*Sx/4)+(P<=Sx*Sx/4?' ≥ P':' < P'),{a:'start',c:13,m:'#555'});return s},
 so:v=>{const D=v.S*v.S-4*v.P;if(D<0)return [['Δ = S² − 4P',so(D)],['Kết luận','Không có']];const u=(v.S+Math.sqrt(D))/2,w=(v.S-Math.sqrt(D))/2;return [['Δ = S² − 4P',so(D)],['u',so(u,3)],['v',so(w,3)],['u + v',so(u+w,3)],['u · v',so(u*w,3)]]}});

/* ================= Bài 22: bảng tần số và biểu đồ tần số (gieo xúc xắc) ================= */
const gieo=(st,n)=>{for(let i=0;i<n;i++){const k=Math.floor(Math.random()*6);st.m[k]++;st.cuoi=k+1}};
const buocTruc=mx=>{for(const b of [1,2,5,10,20,50,100,200])if(mx/b<=8)return b;return 500};
S.them({id:'t9_tanso_xucxac',mon:'Toán',lop:[9],bai:'Bài 22',ten:'Gieo xúc xắc: bảng tần số và biểu đồ tần số',
 mota:'Bấm gieo xúc xắc nhiều lần. Bảng tần số ghi số lần xuất hiện của mỗi giá trị (số chấm); biểu đồ cột biểu diễn tần số. Tổng các tần số bằng số lần gieo N.',kt:[620,400],
 trangthai:()=>({m:[3,4,2,5,3,3],cuoi:0}),
 nut:[{ten:'Xoá dữ liệu',lam:(v,st)=>{st.m=[0,0,0,0,0,0];st.cuoi=0}},{ten:'Gieo 1 lần',lam:(v,st)=>gieo(st,1)},{ten:'Gieo 10 lần',lam:(v,st)=>gieo(st,10)},{ten:'Gieo 100 lần',lam:(v,st)=>gieo(st,100)}],
 ve:(v,st,t,K)=>{const N=st.m.reduce((a,b)=>a+b,0);let s='';
  s+=bang(K,20,20,[['Số chấm','1','2','3','4','5','6','Cộng'],['Tần số',...st.m.map(String),String(N)]],[90,60,60,60,60,60,60,70],28,{c:13});
  const mx=Math.max(1,...st.m),b=buocTruc(mx),top=Math.ceil(mx/b)*b,X0=70,Y0=360,H=230,W=500;
  for(let y=0;y<=top;y+=b){const yy=Y0-y/top*H;s+=K.duong(X0,yy,X0+W,yy,{m:'#eceff1',w:1})+K.chu(X0-6,yy+4,String(y),{a:'end',c:11})}
  s+=K.mui(X0,Y0,X0,Y0-H-20,'#000',1.3)+K.mui(X0,Y0,X0+W+12,Y0,'#000',1.3)+K.chu(X0+4,Y0-H-24,'Tần số',{a:'start',c:12,dam:1})+K.chu(X0+W+10,Y0+18,'Số chấm',{a:'end',c:12,dam:1});
  const C=['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'];for(let i=0;i<6;i++){const h=st.m[i]/top*H,x=X0+20+i*80;s+=K.hcn(x,Y0-h,50,h,{f:C[i],m:'#333',w:1})+K.chu(x+25,Y0-h-6,String(st.m[i]),{c:12,dam:1})+K.chu(x+25,Y0+16,String(i+1),{c:12})}
  if(st.cuoi)s+=K.chu(600,104,'Lần gieo cuối: '+st.cuoi+' chấm',{a:'end',c:12,m:'#555'});return s},
 so:(v,st)=>{const N=st.m.reduce((a,b)=>a+b,0),mx=Math.max(...st.m),mo=[];st.m.forEach((x,i)=>{if(x===mx&&N)mo.push(i+1)});return [['Số lần gieo N',String(N)],['Tổng tần số',String(st.m.reduce((a,b)=>a+b,0))],['Giá trị có tần số lớn nhất',mo.length?mo.join('; '):'–'],['Tần số lớn nhất',String(mx)]]}});

/* ================= Bài 23: tần số tương đối và biểu đồ quạt ================= */
const LOAI=['Đi bộ','Xe đạp','Xe máy','Xe buýt'],MQ=['#43a047','#1e88e5','#fb8c00','#8e24aa'];
S.them({id:'t9_tanso_tuongdoi',mon:'Toán',lop:[9],bai:'Bài 23',ten:'Tần số tương đối và biểu đồ hình quạt tròn',
 mota:'Kéo tần số (số học sinh) đi học bằng mỗi phương tiện. Tần số tương đối f = m : N · 100%; tổng các tần số tương đối bằng 100%. Mỗi hình quạt có góc ở tâm bằng f · 360°.',kt:[620,400],
 tham:{m1:{min:0,max:20,buoc:1,mac:12,ten:'Đi bộ'},m2:{min:0,max:20,buoc:1,mac:8,ten:'Xe đạp'},m3:{min:0,max:20,buoc:1,mac:15,ten:'Xe máy'},m4:{min:0,max:20,buoc:1,mac:5,ten:'Xe buýt'}},
 ve:(v,st,t,K)=>{const m=[v.m1,v.m2,v.m3,v.m4],N=m.reduce((a,b)=>a+b,0);let s='';
  s+=bang(K,20,16,[['Phương tiện',...LOAI,'Cộng'],['Tần số',...m.map(String),String(N)],['Tần số tương đối',...m.map(x=>N?so(x/N*100,1)+'%':'–'),N?'100%':'–']],[124,84,84,84,84,84],28,{c:12});
  const cx=190,cy=268,R=110;if(!N)s+=K.tron(cx,cy,R,{m:'#bbb',d:1})+K.chu(cx,cy,'N = 0',{c:14,m:'#999'});
  else{let g=-90;m.forEach((x,i)=>{if(!x)return;const goc=x/N*360,a1=g*PI/180,a2=(g+goc)*PI/180;if(goc>=359.999)s+=K.tron(cx,cy,R,{f:MQ[i],m:'#fff',w:2});else s+=`<path d="M${cx} ${cy} L${(cx+R*Math.cos(a1)).toFixed(1)} ${(cy+R*Math.sin(a1)).toFixed(1)} A${R} ${R} 0 ${goc>180?1:0} 1 ${(cx+R*Math.cos(a2)).toFixed(1)} ${(cy+R*Math.sin(a2)).toFixed(1)} Z" fill="${MQ[i]}" stroke="#fff" stroke-width="2"/>`;
   const am_=(g+goc/2)*PI/180;if(goc>=22)s+=K.chu(cx+R*0.62*Math.cos(am_),cy+R*0.62*Math.sin(am_)+5,so(x/N*100,1)+'%',{c:12,dam:1,m:'#fff'});g+=goc})}
  const X=350;m.forEach((x,i)=>{s+=K.hcn(X,170+i*34,18,18,{f:MQ[i],m:'none'})+K.chu(X+26,184+i*34,LOAI[i]+': '+(N?so(x/N*100,1)+'% → góc '+so(x/N*360,1)+'°':'–'),{a:'start',c:13})});
  s+=K.chu(X,330,'Cỡ mẫu N = '+N,{a:'start',c:13,dam:1});return s},
 so:v=>{const m=[v.m1,v.m2,v.m3,v.m4],N=m.reduce((a,b)=>a+b,0);return [['N',String(N)],...m.map((x,i)=>[LOAI[i],N?so(x/N*100,1)+'%':'–']),['Tổng',N?so(m.reduce((a,x)=>a+x/N*100,0),1)+'%':'–']]}});

/* ================= Bài 24: ghép nhóm – biểu đồ tần số ghép nhóm ================= */
const sinhCao=seed=>{let x=seed;const r=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648};const d=[];for(let i=0;i<40;i++){const u=(r()+r()+r())/3;d.push(Math.max(140,Math.min(174,Math.round(140+u*35))))}return d};
S.them({id:'t9_ghepnhom',mon:'Toán',lop:[9],bai:'Bài 24',ten:'Ghép nhóm số liệu chiều cao – biểu đồ tần số ghép nhóm',
 mota:'Chiều cao (cm) của 40 học sinh được ghép thành các nhóm [a; a + h). Kéo độ dài nhóm h để thấy bảng và biểu đồ thay đổi (các cột liền nhau). Bấm "Dữ liệu mới" để lấy mẫu khác. Ghép nhóm giúp thấy rõ dạng phân bố của số liệu.',kt:[620,400],
 tham:{h:{min:2,max:10,buoc:1,mac:5,ten:'Độ dài nhóm h',dv:'cm'}},trangthai:()=>({seed:20261,d:sinhCao(20261)}),
 nut:[{ten:'Dữ liệu mới',lam:(v,st)=>{st.seed=Math.floor(Math.random()*1e6)+1;st.d=sinhCao(st.seed)}}],
 ve:(v,st,t,K)=>{const h=v.h,ng=Math.ceil(35/h),m=new Array(ng).fill(0);st.d.forEach(x=>{m[Math.floor((x-140)/h)]++});let s='';
  s+=K.chu(20,24,'Số liệu (cm): '+st.d.slice(0,20).join(', '),{a:'start',c:10,m:'#555'})+K.chu(20,38,st.d.slice(20).join(', '),{a:'start',c:10,m:'#555'});
  const mx=Math.max(...m),b=buocTruc(mx),top=Math.ceil(mx/b)*b,X0=60,Y0=350,H=260,W=520,cw=W/ng;
  for(let y=0;y<=top;y+=b){const yy=Y0-y/top*H;s+=K.duong(X0,yy,X0+W,yy,{m:'#eceff1',w:1})+K.chu(X0-6,yy+4,String(y),{a:'end',c:11})}
  s+=K.mui(X0,Y0,X0,Y0-H-20,'#000',1.3)+K.mui(X0,Y0,X0+W+14,Y0,'#000',1.3)+K.chu(X0+4,Y0-H-22,'Tần số',{a:'start',c:12,dam:1})+K.chu(X0+W+12,Y0+34,'Chiều cao (cm)',{a:'end',c:12,dam:1});
  m.forEach((x,i)=>{const hh=x/top*H;s+=K.hcn(X0+i*cw,Y0-hh,cw,hh,{f:x===mx?'#ffb74d':'#90caf9',m:'#1565c0',w:1});if(x)s+=K.chu(X0+i*cw+cw/2,Y0-hh-5,String(x),{c:11,dam:1})});
  for(let i=0;i<=ng;i++)s+=K.duong(X0+i*cw,Y0,X0+i*cw,Y0+5,{w:1})+(cw>=26||i%2===0?K.chu(X0+i*cw,Y0+18,String(140+i*h),{c:10}):'');
  return s},
 so:(v,st)=>{const h=v.h,ng=Math.ceil(35/h),m=new Array(ng).fill(0);st.d.forEach(x=>{m[Math.floor((x-140)/h)]++});const mx=Math.max(...m),i=m.indexOf(mx);return [['Số nhóm',String(ng)],['Cỡ mẫu N',String(m.reduce((a,b)=>a+b,0))],['Nhóm có tần số lớn nhất','['+(140+i*h)+'; '+(140+(i+1)*h)+')'],['Tần số – tần số tương đối',mx+' – '+so(mx/40*100,1)+'%']]}});

/* ================= Bài 25: cây phép thử – không gian mẫu ================= */
const PT=[{ten:'Tung 1 đồng xu',lv:[()=>['S','N']]},{ten:'Tung 2 đồng xu',lv:[()=>['S','N'],()=>['S','N']]},{ten:'Tung 3 đồng xu',lv:[()=>['S','N'],()=>['S','N'],()=>['S','N']]},
 {ten:'Lấy lần lượt 2 viên bi KHÔNG hoàn lại từ hộp có 3 bi Đỏ, Xanh, Vàng',lv:[()=>['Đ','X','V'],p=>['Đ','X','V'].filter(z=>z!==p[0])]},{ten:'Lấy lần lượt 2 viên bi CÓ hoàn lại từ hộp có 3 bi Đỏ, Xanh, Vàng',lv:[()=>['Đ','X','V'],()=>['Đ','X','V']]}];
const laKQ=pt=>{const out=[];const di=p=>{if(p.length===pt.lv.length){out.push(p);return}pt.lv[p.length](p).forEach(z=>di([...p,z]))};di([]);return out};
const MB={'Đ':'#e53935','X':'#1e88e5','V':'#fbc02d','S':'#6d4c41','N':'#00897b'};
S.them({id:'t9_cay_phepthu',mon:'Toán',lop:[9],bai:'Bài 25',ten:'Sơ đồ cây và không gian mẫu',
 mota:'Chọn phép thử. Sơ đồ cây liệt kê mọi kết quả có thể (mỗi nhánh cuối là một kết quả); tập hợp các kết quả là không gian mẫu Ω. Bấm "Thực hiện phép thử" để xem một kết quả ngẫu nhiên đi theo nhánh nào.',kt:[620,410],
 tham:{loai:{min:1,max:5,buoc:1,mac:2,ten:'Phép thử số'}},trangthai:()=>({kq:-1}),khiDoi:(v,st)=>{st.kq=-1},
 nut:[{ten:'Thực hiện phép thử',lam:(v,st)=>{const n=laKQ(PT[v.loai-1]).length;st.kq=Math.floor(Math.random()*n)}}],
 ve:(v,st,t,K)=>{const pt=PT[v.loai-1],kq=laKQ(pt),n=kq.length,L=pt.lv.length,top=58,bot=390,gx=L===1?200:L===2?150:105,x0=34;let s=K.chu(20,24,pt.ten,{a:'start',c:13,dam:1,m:'#1a237e'});
  const yLa=i=>top+(i+0.5)*(bot-top)/n;const nut=(p)=>{const lst=kq.map((q,i)=>[q,i]).filter(([q])=>p.every((z,j)=>q[j]===z)).map(x=>x[1]);return (yLa(lst[0])+yLa(lst[lst.length-1]))/2};
  const sel=st.kq>=0&&st.kq<n?kq[st.kq]:null;
  const ve1=(p)=>{const d=p.length,x=x0+d*gx,y=nut(p);if(d<L){pt.lv[d](p).forEach(z=>{const q=[...p,z],x2=x0+(d+1)*gx,y2=nut(q),on=sel&&q.every((c,j)=>sel[j]===c);s+=K.duong(x+12,y,x2-14,y2,{m:on?'#d32f2f':'#90a4ae',w:on?3.2:1.4});ve1(q)})}
   if(d>0){const z=p[d-1],on=sel&&p.every((c,j)=>sel[j]===c);s+=K.tron(x,y,12,{f:on?'#ffcdd2':'#fff',m:MB[z]||'#000',w:2})+K.chu(x,y+5,z,{c:13,dam:1,m:MB[z]||'#000'})}else s+=K.tron(x,y,5,{f:'#000'})};ve1([]);
  const xk=x0+L*gx+40;s+=K.chu(xk,top-10,'Kết quả',{a:'start',c:12,dam:1,m:'#555'});kq.forEach((q,i)=>{const on=st.kq===i;s+=K.chu(xk,yLa(i)+5,q.join(''),{a:'start',c:14,dam:1,m:on?'#d32f2f':'#000'});if(on)s+=K.chu(xk+46,yLa(i)+5,'◀',{a:'start',c:14,dam:1,m:'#d32f2f'})});
  const XR=470;s+=K.hcn(XR-8,top,148,90,{f:'#e8eaf6',m:'#7986cb',r:8})+K.chu(XR,top+24,'Số phần tử của Ω:',{a:'start',c:12,dam:1})+K.chu(XR+66,top+64,'n(Ω) = '+n,{c:20,dam:1,m:'#1a237e'});
  s+=K.chu(XR,top+120,'Kí hiệu:',{a:'start',c:12,dam:1});const kh=v.loai<=3?['S: mặt sấp','N: mặt ngửa']:['Đ: bi đỏ','X: bi xanh','V: bi vàng'];kh.forEach((z,i)=>{s+=K.chu(XR,top+140+i*18,z,{a:'start',c:12})});
  if(v.loai===4)s+=K.chu(XR,top+210,'Không hoàn lại: lần 2',{a:'start',c:11,m:'#c62828'})+K.chu(XR,top+224,'chỉ còn 2 bi để chọn.',{a:'start',c:11,m:'#c62828'});return s},
 so:(v,st)=>{const kq=laKQ(PT[v.loai-1]);return [['n(Ω)',String(kq.length)],['Ω',kq.length<=9?'{'+kq.map(q=>q.join('')).join('; ')+'}':'…'],['Kết quả vừa xảy ra',st.kq>=0&&st.kq<kq.length?kq[st.kq].join(''):'–']]}});

/* ================= Bài 26: xác suất – gieo hai con xúc xắc ================= */
S.them({id:'t9_xs_hai_xucxac',mon:'Toán',lop:[9],bai:'Bài 26',ten:'Gieo hai con xúc xắc: xác suất tổng số chấm bằng s',
 mota:'Không gian mẫu gồm 36 kết quả đồng khả năng (bảng 6 × 6). Kéo s: các ô tô màu là kết quả thuận lợi cho biến cố "Tổng số chấm bằng s"; P = số ô tô màu : 36. Bấm gieo nhiều lần để so sánh tần số tương đối với xác suất.',kt:[620,400],
 tham:{s:{min:2,max:12,buoc:1,mac:7,ten:'Tổng s'}},trangthai:()=>({lan:0,trung:0,cuoi:null}),khiDoi:(v,st)=>{st.lan=0;st.trung=0;st.cuoi=null},
 nut:[{ten:'Gieo 1 lần',lam:(v,st)=>{const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);st.cuoi=[a,b];st.lan++;if(a+b===v.s)st.trung++}},{ten:'Gieo 100 lần',lam:(v,st)=>{for(let i=0;i<100;i++){const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);st.cuoi=[a,b];st.lan++;if(a+b===v.s)st.trung++}}},{ten:'Xoá kết quả',lam:(v,st)=>{st.lan=0;st.trung=0;st.cuoi=null}}],
 ve:(v,st,t,K)=>{const X0=70,Y0=70,c=46;let s=K.chu(X0+3*c,30,'Con thứ hai',{c:13,dam:1})+`<text x="26" y="${Y0+3*c}" text-anchor="middle" font-size="13" font-weight="bold" transform="rotate(-90 26 ${Y0+3*c})">Con thứ nhất</text>`;let n=0;
  for(let j=1;j<=6;j++)s+=K.chu(X0+(j-0.5)*c,Y0-8,String(j),{c:13,dam:1,m:'#1565c0'});for(let i=1;i<=6;i++)s+=K.chu(X0-10,Y0+(i-0.5)*c+5,String(i),{a:'end',c:13,dam:1,m:'#c62828'});
  for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){const ok=i+j===v.s;if(ok)n++;const cu=st.cuoi&&st.cuoi[0]===i&&st.cuoi[1]===j;s+=K.hcn(X0+(j-1)*c,Y0+(i-1)*c,c,c,{f:ok?'#ffcc80':'#fff',m:cu?'#d32f2f':'#b0bec5',w:cu?3:1})+K.chu(X0+(j-0.5)*c,Y0+(i-0.5)*c+5,'('+i+';'+j+')',{c:11,m:ok?'#bf360c':'#78909c'})}
  const X=380;s+=K.chu(X,80,'Biến cố A: "Tổng số chấm bằng '+v.s+'"',{a:'start',c:13,dam:1,m:'#6a1b9a'});s+=K.chu(X,112,'n(Ω) = 36;  số kết quả thuận lợi = '+n,{a:'start',c:13});
  s+=K.hcn(X-6,128,232,44,{f:'#fff3e0',m:'#ffb74d',r:8})+K.chu(X+4,157,'P(A) = '+n+'/36'+(frs(n,36)!==n+'/36'?' = '+frs(n,36):'')+' ≈ '+so(n/36,3),{a:'start',c:15,dam:1,m:'#bf360c'});
  s+=K.chu(X,196,'Số lần gieo: '+st.lan,{a:'start',c:13})+K.chu(X,216,'A xảy ra: '+st.trung+' lần',{a:'start',c:13})+K.chu(X,236,'Tần số tương đối: '+(st.lan?so(st.trung/st.lan,3):'–'),{a:'start',c:13,dam:1,m:'#1565c0'});
  const B=382,HH=82,f=st.lan?st.trung/st.lan:0,mxv=Math.max(0.2,n/36,f);s+=K.hcn(X+10,B-n/36/mxv*HH,50,n/36/mxv*HH,{f:'#ffcc80',m:'#e65100'})+K.chu(X+35,B-n/36/mxv*HH-5,so(n/36,3),{c:11,dam:1})+K.chu(X+35,B+16,'Xác suất',{c:11})+K.hcn(X+110,B-f/mxv*HH,50,f/mxv*HH,{f:'#90caf9',m:'#1565c0'})+K.chu(X+135,B-f/mxv*HH-5,st.lan?so(f,3):'–',{c:11,dam:1})+K.chu(X+135,B+16,'Tần số tương đối',{c:11})+K.duong(X,B,X+200,B,{w:1.2});
  if(st.cuoi)s+=K.chu(X,256,'Lần cuối: ('+st.cuoi[0]+'; '+st.cuoi[1]+')',{a:'start',c:12,m:'#d32f2f'});return s},
 so:(v,st)=>{let n=0;for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i+j===v.s)n++;return [['Kết quả thuận lợi',String(n)],['P(A)',frs(n,36)+' ≈ '+so(n/36,3)],['Số lần gieo',String(st.lan)],['Tần số tương đối',st.lan?so(st.trung/st.lan,3):'–']]}});

/* ================= Bài 12: góc nâng – đo chiều cao (hoạt hình) ================= */
const MAT=1.5;
S.them({id:'t9_gocnang_chieucao',mon:'Toán',lop:[9],bai:'Bài 12',ten:'Đo chiều cao tòa nhà bằng góc nâng',
 mota:'Người quan sát đặt giác kế cao 1,5 m cách chân tòa nhà d mét. Bấm Chạy: ống ngắm nâng dần tới khi nhìn thấy đỉnh, đọc góc nâng α (làm tròn đến độ). Chiều cao: h = 1,5 + d·tan α. So sánh với chiều cao thật để thấy sai số do làm tròn góc.',kt:[620,400],hoatHinh:true,
 tham:{d:{min:10,max:60,buoc:1,mac:30,ten:'Khoảng cách d',dv:'m'},H:{min:10,max:50,buoc:1,mac:25,ten:'Chiều cao thật',dv:'m'}},
 trangthai:()=>({g:0}),khiDoi:(v,st)=>{st.g=0},
 buoc:(v,st,dt)=>{const al=Math.atan((v.H-MAT)/v.d)*180/PI;st.g=Math.min(al,st.g+22*dt)},
 nut:[{ten:'Ngắm ngay tới đỉnh',lam:(v,st)=>{st.g=Math.atan((v.H-MAT)/v.d)*180/PI}}],
 ve:(v,st,t,K)=>{const d=v.d,H=v.H,k=Math.min(420/(d+8),300/(H+4)),G=372,ox=70,bx=ox+d*k,ey=G-MAT*k,al=Math.atan((H-MAT)/d)*180/PI,g=st.g,xong=g>=al-1e-6;let s='';
  s+=K.hcn(0,G,620,28,{f:'#c5e1a5',m:'none'})+K.duong(0,G,620,G,{m:'#558b2f',w:2});
  s+=K.hcn(bx,G-H*k,Math.max(30,6*k),H*k,{f:'#b0bec5',m:'#455a64',w:1.6});const bw=Math.max(30,6*k);for(let yy=G-H*k+8;yy<G-10;yy+=Math.max(10,3*k))s+=K.hcn(bx+6,yy,bw-12,Math.min(5,1.4*k),{f:'#e3f2fd',m:'none'});
  s+=K.duong(ox,G,ox,ey,{m:'#5d4037',w:3})+K.duong(ox-8,G,ox,ey+10,{m:'#5d4037',w:1.5})+K.duong(ox+8,G,ox,ey+10,{m:'#5d4037',w:1.5});
  const gr=g*PI/180,Lr=d*k/Math.cos(gr),ex=ox+Math.cos(gr)*Lr,ey2=ey-Math.sin(gr)*Lr;s+=K.duong(ox,ey,bx,ey,{m:'#757575',d:1,w:1.2});
  s+=K.mui(ox,ey,ox+Math.cos(gr)*Math.min(Lr,Lr*0.999),ey2,xong?'#d32f2f':'#fb8c00',2);s+=K.hcn(ox-4,ey-4,22,8,{f:'#37474f',m:'none',r:2});
  const r=Math.min(46,0.55*d*k);if(g>0.5)s+=`<path d="M${ox+r} ${ey.toFixed(1)} A${r} ${r} 0 0 0 ${(ox+r*Math.cos(gr)).toFixed(1)} ${(ey-r*Math.sin(gr)).toFixed(1)}" fill="none" stroke="#d32f2f" stroke-width="1.8"/>`+K.chu(ox+r+8,ey-r*Math.sin(gr/2)+4,'α',{a:'start',c:14,dam:1,m:'#d32f2f'});
  if(xong)s+=K.tron(bx,G-H*k,5,{f:'#d32f2f',m:'#fff'});
  s+=K.duong(ox,G+14,bx,G+14,{m:'#1565c0',w:1.2})+K.chu((ox+bx)/2,G+26,'d = '+so(d)+' m',{c:12,dam:1,m:'#1565c0'});
  s+=K.duong(bx+bw+12,G,bx+bw+12,G-H*k,{m:'#6a1b9a',w:1.2})+K.chu(bx+bw+16,G-H*k/2,'h',{a:'start',c:14,dam:1,m:'#6a1b9a'});s+=K.chu(ox-10,(G+ey)/2+4,'1,5 m',{a:'end',c:11,m:'#5d4037'});
  const X=bx>330?28:358,Y=30,ad=Math.round(al),hc=MAT+d*Math.tan(ad*PI/180);s+=K.hcn(X-8,Y-18,262,xong?118:40,{f:'#ffffffdd',m:'#90a4ae',r:8});
  s+=K.chu(X,Y+6,xong?'Góc nâng đo được: α ≈ '+ad+'°':'Đang nâng ống ngắm… '+so(g,0)+'°',{a:'start',c:14,dam:1,m:xong?'#d32f2f':'#e65100'});
  if(xong){s+=K.chu(X,Y+32,'h = 1,5 + d·tan α',{a:'start',c:13})+K.chu(X,Y+54,'  = 1,5 + '+so(d)+'·tan '+ad+'°',{a:'start',c:13})+K.chu(X,Y+78,'  ≈ '+so(hc,2)+' m   (thật: '+so(H)+' m)',{a:'start',c:14,dam:1,m:'#6a1b9a'})}
  return s},
 so:(v,st)=>{const al=Math.atan((v.H-MAT)/v.d)*180/PI,ad=Math.round(al),hc=MAT+v.d*Math.tan(ad*PI/180);return [['Góc nâng chính xác',so(al,2)+'°'],['Góc đọc trên giác kế',ad+'°'],['tan α',so(Math.tan(ad*PI/180),4)],['h tính được',so(hc,2)+' m'],['Sai số',so(Math.abs(hc-v.H),2)+' m']]}});

/* ================= Bài 31: trải mặt xung quanh hình trụ ================= */
S.them({id:'t9_tru_traiphang',mon:'Toán',lop:[9],bai:'Bài 31',ten:'Trải mặt xung quanh hình trụ thành hình chữ nhật',
 mota:'Kéo "Độ trải" (hoặc bấm Chạy) để cắt dọc một đường sinh và trải phẳng mặt xung quanh của hình trụ: được hình chữ nhật có chiều dài bằng chu vi đáy 2πr và chiều rộng bằng chiều cao h. Vậy S xq = 2πrh; V = πr²h.',kt:[620,420],hoatHinh:true,
 tham:{r:{min:1,max:5,buoc:0.5,mac:3,ten:'Bán kính r',dv:'cm'},h:{min:2,max:10,buoc:0.5,mac:6,ten:'Chiều cao h',dv:'cm'},p:{min:0,max:1,buoc:0.05,mac:0.35,ten:'Độ trải'}},
 trangthai:()=>({dir:1,cho:0}),
 buoc:(v,st,dt)=>{if(st.cho>0){st.cho-=dt;return}v.p+=st.dir*dt*0.45;if(v.p>=1){v.p=1;st.dir=-1;st.cho=1}if(v.p<=0){v.p=0;st.dir=1;st.cho=1}},
 ve:(v,st,t,K)=>{const r=v.r,h=v.h,p=Math.max(0,Math.min(1,v.p)),L=2*PI*r,k=Math.min(26,480/L,220/h),cx=310,Yt=128,Yb=Yt+h*k,q=0.35;let s='';
  s+=elip(cx,Yb-q*r*k,r*k,q*r*k,{f:'#ffe0b2',m:'#e65100',w:1.4});
  const N=90,P=[];for(let i=0;i<=N;i++){const sv=-L/2+L*i/N;let X,Z,th;if(1-p<1e-3){X=sv;Z=0;th=0}else{const rho=r/(1-p);th=sv/rho;X=rho*Math.sin(th);Z=rho*(1-Math.cos(th))}P.push([cx+X*k,Z,th])}
  const strips=[];for(let i=0;i<N;i++)strips.push(i);strips.sort((a,b)=>(P[b][1]+P[b+1][1])-(P[a][1]+P[a+1][1]));
  [0,N].forEach(i=>{const A=P[i],z=q*A[1]*k;if(Math.cos(A[2])<-0.05)s+=K.duong(A[0],Yt-z,A[0],Yb-z,{m:'#d32f2f',w:2})});strips.forEach(i=>{const A=P[i],B=P[i+1],zA=q*A[1]*k,zB=q*B[1]*k,sh=Math.cos((A[2]+B[2])/2),fr=(B[0]-A[0])>=0,l=fr?Math.round(150+60*(0.5+0.5*sh)):105,col=`rgb(${Math.round(l*0.55)},${Math.round(l*0.8)},${Math.min(255,l+30)})`;
   s+=`<polygon points="${A[0].toFixed(1)},${(Yt-zA).toFixed(1)} ${B[0].toFixed(1)},${(Yt-zB).toFixed(1)} ${B[0].toFixed(1)},${(Yb-zB).toFixed(1)} ${A[0].toFixed(1)},${(Yb-zA).toFixed(1)}" fill="${col}" stroke="${col}" stroke-width="0.6"/>`+K.duong(A[0],Yt-zA,B[0],Yt-zB,{m:'#0d47a1',w:1.6})+K.duong(A[0],Yb-zA,B[0],Yb-zB,{m:'#0d47a1',w:1.6});
   if(i%15===0)s+=K.duong(A[0],Yt-zA,A[0],Yb-zA,{m:'#1565c0',w:0.6})});
  [0,N].forEach(i=>{const A=P[i],z=q*A[1]*k;if(Math.cos(A[2])>=-0.05)s+=K.duong(A[0],Yt-z,A[0],Yb-z,{m:'#d32f2f',w:2})});
  s+=elip(cx,Yt-q*r*k,r*k,q*r*k,{m:'#e65100',d:1,w:1.2});
  if(p>=0.95){const x1=cx-L/2*k,x2=cx+L/2*k;s+=K.mui(x1,Yb+18,x2,Yb+18,'#d32f2f',1.4)+K.mui(x2,Yb+18,x1,Yb+18,'#d32f2f',1.4)+K.chu(cx,Yb+36,'2πr = '+so(L,2)+' cm',{c:13,dam:1,m:'#d32f2f'})+K.chu(x2+8,(Yt+Yb)/2+4,'h = '+so(h)+' cm',{a:'start',c:13,dam:1,m:'#6a1b9a'})}
  else s+=K.chu(cx,Yb+40,'Đường sinh bị cắt (màu đỏ) – độ trải '+Math.round(p*100)+'%',{c:12,m:'#555'});
  s+=K.chu(20,30,'S xq = 2πrh = 2π·'+so(r)+'·'+so(h)+' ≈ '+so(2*PI*r*h,2)+' cm²',{a:'start',c:14,dam:1,m:'#0d47a1'})+K.chu(20,54,'V = πr²h = π·'+so(r)+'²·'+so(h)+' ≈ '+so(PI*r*r*h,2)+' cm³',{a:'start',c:14,dam:1,m:'#e65100'});return s},
 so:v=>[['Chu vi đáy 2πr',so(2*PI*v.r,2)+' cm'],['S xq = 2πrh',so(2*PI*v.r*v.h,2)+' cm²'],['S đáy = πr²',so(PI*v.r*v.r,2)+' cm²'],['S tp = S xq + 2S đáy',so(2*PI*v.r*v.h+2*PI*v.r*v.r,2)+' cm²'],['V = πr²h',so(PI*v.r*v.r*v.h,2)+' cm³']]});

/* ================= Bài 31: lăn hình nón – mặt xung quanh là hình quạt ================= */
S.them({id:'t9_non_hinhquat',mon:'Toán',lop:[9],bai:'Bài 31',ten:'Lăn hình nón: mặt xung quanh là hình quạt tròn',
 mota:'Hình nón nằm nghiêng trên mặt bàn (nhìn từ trên xuống), đỉnh cố định. Bấm Chạy để lăn: đường sinh tiếp xúc quét ra hình quạt bán kính l. Khi điểm đánh dấu trên đường tròn đáy quay về chạm mặt bàn (lăn đủ một vòng đáy), hình quạt có độ dài cung 2πr, góc ở tâm 360°·r/l. Vậy S xq = πrl.',kt:[620,420],hoatHinh:true,
 tham:{r:{min:1,max:5,buoc:0.5,mac:3,ten:'Bán kính đáy r',dv:'cm'},h:{min:1,max:8,buoc:0.5,mac:4,ten:'Chiều cao h',dv:'cm'}},
 trangthai:()=>({psi:0}),khiDoi:(v,st)=>{st.psi=0},
 buoc:(v,st,dt)=>{const l=Math.hypot(v.r,v.h),M=2*PI*v.r/l;st.psi=Math.min(M,st.psi+dt*M/4)},
 nut:[{ten:'Lăn đủ một vòng',lam:(v,st)=>{st.psi=2*PI*v.r/Math.hypot(v.r,v.h)}},{ten:'Về đầu',lam:(v,st)=>{st.psi=0}}],
 ve:(v,st,t,K)=>{const r=v.r,h=v.h,l=Math.hypot(r,h),M=2*PI*r/l,ps=Math.min(st.psi,M),k=165/l,Ox=205,Oy=215,be=Math.asin(r/l);let s='';
  s+=K.tron(Ox,Oy,l*k,{m:'#bdbdbd',d:1,w:1});const P=a=>[Ox+l*k*Math.cos(a),Oy-l*k*Math.sin(a)];
  if(ps>1e-4){const A=P(0),B=P(ps);s+=(ps>=2*PI-1e-6)?K.tron(Ox,Oy,l*k,{f:'#ffe0b2',m:'#fb8c00'}):`<path d="M${Ox} ${Oy} L${A[0].toFixed(1)} ${A[1].toFixed(1)} A${(l*k).toFixed(1)} ${(l*k).toFixed(1)} 0 ${ps>PI?1:0} 0 ${B[0].toFixed(1)} ${B[1].toFixed(1)} Z" fill="#ffe0b2" stroke="#fb8c00" stroke-width="1.6"/>`}
  s+=K.duong(Ox,Oy,P(0)[0],P(0)[1],{m:'#d32f2f',w:2})+K.tron(P(0)[0],P(0)[1],4,{f:'#d32f2f',m:'#d32f2f'})+K.chu(P(0)[0]+6,P(0)[1]+16,'A',{a:'start',c:13,dam:1,m:'#d32f2f'});
  const u=[Math.cos(ps),-Math.sin(ps)],w=[Math.sin(ps),Math.cos(ps)],C=[Ox+h*Math.cos(be)*k*u[0],Oy+h*Math.cos(be)*k*u[1]];
  const E=f=>[C[0]+r*k*(Math.cos(f)*Math.sin(be)*u[0]+Math.sin(f)*w[0]),C[1]+r*k*(Math.cos(f)*Math.sin(be)*u[1]+Math.sin(f)*w[1])];
  let mn=1e9,mx=-1e9,Pm,PM;const pts=[];for(let i=0;i<72;i++){const e=E(i*PI/36);pts.push(e);const dx=e[0]-Ox,dy=e[1]-Oy,an=Math.atan2(u[0]*dy-u[1]*dx,u[0]*dx+u[1]*dy);if(an<mn){mn=an;Pm=e}if(an>mx){mx=an;PM=e}}
  s+=K.da([[Ox,Oy],Pm,PM],{f:'#90caf9',m:'#1565c0',w:1.4})+K.da(pts,{f:'#bbdefb',m:'#1565c0',w:1.4});
  const T=E(0);s+=K.duong(Ox,Oy,T[0],T[1],{m:'#0d47a1',w:1.6,d:1});const mk=E(ps*l/r);s+=K.tron(mk[0],mk[1],5,{f:'#d32f2f',m:'#fff',w:1.4});
  s+=K.tron(Ox,Oy,4,{f:'#000'})+K.chu(Ox-8,Oy-8,'O',{a:'end',c:13,dam:1});
  if(ps>=M-1e-6){const B=P(M);s+=K.chu(B[0]+(Math.cos(M)<0?-8:8),B[1]+(Math.sin(M)>0?-8:16),'A′',{a:Math.cos(M)<0?'end':'start',c:13,dam:1,m:'#d32f2f'})}
  const X=430;s+=K.chu(X,30,'Hình nón:',{a:'start',c:13,dam:1});const sx=520,sy=48,kk=Math.min(14,110/h,70/r);s+=K.da([[sx,sy],[sx-r*kk,sy+h*kk],[sx+r*kk,sy+h*kk]],{f:'#e3f2fd',m:'#1565c0',w:1.4})+elip(sx,sy+h*kk,r*kk,r*kk*0.3,{f:'#bbdefb',m:'#1565c0',w:1.4})+K.duong(sx,sy,sx,sy+h*kk,{m:'#555',d:1,w:1})+K.duong(sx,sy+h*kk,sx+r*kk,sy+h*kk,{m:'#555',w:1});
  s+=K.chu(sx+r*kk/2,sy+h*kk+14,'r',{c:12,ng:1})+K.chu(sx-4,sy+h*kk/2,'h',{a:'end',c:12,ng:1})+K.chu(sx+r*kk/2+8,sy+h*kk/2,'l',{a:'start',c:12,ng:1});
  const Y=sy+h*kk+42;s+=K.chu(X,Y,'l = √(r² + h²) = '+so(l,3)+' cm',{a:'start',c:12})+K.chu(X,Y+22,'Góc quạt = 360°·r/l = '+so(360*r/l,1)+'°',{a:'start',c:12,dam:1,m:'#e65100'})+K.chu(X,Y+44,'Đã lăn: '+so(ps*180/PI,1)+'°',{a:'start',c:12});
  s+=K.chu(X,Y+70,'S quạt = πl²·(r/l) = πrl',{a:'start',c:12,dam:1,m:'#0d47a1'})+K.chu(X,Y+90,'≈ '+so(PI*r*l,2)+' cm²',{a:'start',c:12,dam:1,m:'#0d47a1'});return s},
 so:v=>{const l=Math.hypot(v.r,v.h);return [['Đường sinh l',so(l,3)+' cm'],['Góc ở tâm hình quạt',so(360*v.r/l,1)+'°'],['Độ dài cung = 2πr',so(2*PI*v.r,2)+' cm'],['S xq = πrl',so(PI*v.r*l,2)+' cm²'],['V = πr²h/3',so(PI*v.r*v.r*v.h/3,2)+' cm³']]}});

/* ================= Bài 31: ba hình nón nước đầy một hình trụ ================= */
S.them({id:'t9_non_do_tru',mon:'Toán',lop:[9],bai:'Bài 31',ten:'Đổ ba lần đầy hình nón vào hình trụ',
 mota:'Hình nón và hình trụ có cùng bán kính đáy r và chiều cao h. Bấm Chạy (hoặc "Đổ 1 lần") để rót nước từ hình nón sang hình trụ: sau đúng 3 lần, hình trụ đầy. Vậy V nón = 1/3·V trụ = 1/3·πr²h.',kt:[620,400],hoatHinh:true,
 tham:{r:{min:1,max:4,buoc:0.5,mac:2,ten:'Bán kính r',dv:'cm'},h:{min:2,max:6,buoc:0.5,mac:4,ten:'Chiều cao h',dv:'cm'}},
 trangthai:()=>({v:0}),khiDoi:(v,st)=>{st.v=0},
 buoc:(v,st,dt)=>{st.v=Math.min(3,st.v+dt/1.6)},
 nut:[{ten:'Đổ 1 lần',lam:(v,st)=>{st.v=Math.min(3,Math.floor(st.v+1e-9)+1)}},{ten:'Làm lại',lam:(v,st)=>{st.v=0}}],
 ve:(v,st,t,K)=>{const r=v.r,h=v.h,k=Math.min(36,240/h,110/r),q=0.3,top=110,bot=top+h*k,cx1=150,cx2=440;let s='';
  const n=Math.floor(st.v+1e-9),fr=st.v-n,dang=st.v<3&&fr>1e-6,qc=st.v>=3-1e-9?0:1-fr;
  /* hình nón (đỉnh ở dưới) */
  const hw=h*Math.cbrt(qc),rw=r*hw/h;s+=K.gap([[cx1-r*k,top],[cx1,bot],[cx1+r*k,top]],{m:'#455a64',w:1.6});
  if(hw>1e-3){s+=K.da([[cx1-rw*k,bot-hw*k],[cx1,bot],[cx1+rw*k,bot-hw*k]],{f:'#64b5f6',m:'none'})+elip(cx1,bot-hw*k,rw*k,rw*k*q,{f:'#90caf9',m:'#1e88e5',w:1})}
  s+=elip(cx1,top,r*k,r*k*q,{m:'#455a64',w:1.6});s+=K.chu(cx1,bot+r*k*q+26,'Hình nón',{c:13,dam:1});
  /* hình trụ */
  const lv=h*st.v/3;s+=nuaE(cx2,bot,r*k,r*k*q,true,{m:'#455a64',d:1,w:1.2});
  if(lv>1e-3){s+=K.hcn(cx2-r*k,bot-lv*k,2*r*k,lv*k,{f:'#64b5f6',m:'none',w:0})+`<path d="M${(cx2-r*k).toFixed(1)} ${bot} A${(r*k).toFixed(1)} ${(r*k*q).toFixed(1)} 0 0 0 ${(cx2+r*k).toFixed(1)} ${bot}" fill="#64b5f6" stroke="none"/>`+elip(cx2,bot-lv*k,r*k,r*k*q,{f:'#90caf9',m:'#1e88e5',w:1})}
  s+=K.duong(cx2-r*k,top,cx2-r*k,bot,{m:'#455a64'})+K.duong(cx2+r*k,top,cx2+r*k,bot,{m:'#455a64'})+nuaE(cx2,bot,r*k,r*k*q,false,{m:'#455a64'})+elip(cx2,top,r*k,r*k*q,{m:'#455a64'});
  for(let i=1;i<=2;i++){const y=bot-h*k*i/3;s+=K.duong(cx2+r*k,y,cx2+r*k+12,y,{m:'#d32f2f',w:1.4})+K.chu(cx2+r*k+16,y+4,i+'/3',{a:'start',c:11,m:'#d32f2f'})}
  s+=K.chu(cx2,bot+r*k*q+26,'Hình trụ',{c:13,dam:1});
  if(dang){const x1=cx1+r*k,y1=top-6,x2=cx2,y2=top-r*k*q;s+=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q${((x1+x2)/2).toFixed(1)} ${(top-90).toFixed(1)} ${x2.toFixed(1)} ${(y2+4).toFixed(1)} L${x2.toFixed(1)} ${(bot-lv*k).toFixed(1)}" fill="none" stroke="#42a5f5" stroke-width="4" stroke-linecap="round"/>`}
  s+=K.chu(310,34,'Số lần đã đổ: '+(st.v>=3-1e-9?3:n+(dang?'  (đang đổ lần '+(n+1)+')':'')),{c:15,dam:1,m:'#1a237e'});
  if(st.v>=3-1e-9)s+=K.chu(310,62,'Hình trụ đã đầy sau 3 lần: V trụ = 3·V nón',{c:15,dam:1,m:'#2e7d32'});return s},
 so:(v,st)=>{const Vn=PI*v.r*v.r*v.h/3;return [['V nón = πr²h/3',so(Vn,2)+' cm³'],['V trụ = πr²h',so(3*Vn,2)+' cm³'],['Nước trong trụ',so(st.v*Vn,2)+' cm³'],['Mực nước',so(v.h*st.v/3,2)+' cm'],['V trụ : V nón','3']]}});

/* ================= Bài 32: hình cầu trong hình trụ (Archimedes) ================= */
const capV=(L,c)=>{const d=Math.max(0,Math.min(2,L-(c-1)));return PI*d*d*(3-d)/3};
const mucNuoc=(c,W)=>{let a=0,b=2;for(let i=0;i<40;i++){const m=(a+b)/2;if(PI*m-capV(m,c)<W)a=m;else b=m}return (a+b)/2};
S.them({id:'t9_cau_trongtru',mon:'Toán',lop:[9],bai:'Bài 32',ten:'Quả cầu trong bình trụ: V cầu = 2/3 V trụ',
 mota:'Bình hình trụ có bán kính đáy R, chiều cao 2R chứa đầy nước. Bấm Chạy: thả quả cầu bán kính R vào (nước tràn ra), rồi nhấc quả cầu lên – nước còn lại chỉ cao 2R/3, tức 1/3 bình. Vậy V cầu = 2/3·V trụ = 4/3·πR³; S mặt cầu = 4πR² (bằng S xq của trụ).',kt:[620,400],hoatHinh:true,
 tham:{R:{min:1,max:4,buoc:0.5,mac:3,ten:'Bán kính R',dv:'cm'}},trangthai:()=>({p:0}),khiDoi:(v,st)=>{st.p=0},
 buoc:(v,st,dt)=>{st.p=Math.min(2,st.p+dt/2.5)},nut:[{ten:'Làm lại',lam:(v,st)=>{st.p=0}}],
 ve:(v,st,t,K)=>{const R=v.R,u=78,cx=200,bot=360,q=0.28,p=st.p;let c,L;if(p<=1){c=3.2-2.2*p;L=2}else{c=1+2.2*(p-1);L=mucNuoc(c,2*PI/3)}
  const Y=z=>bot-z*u;let s='';s+=nuaE(cx,Y(0),u,u*q,true,{m:'#455a64',d:1,w:1.2})+nuaE(cx,Y(2),u,u*q,true,{m:'#263238',w:2});
  s+=`<defs><radialGradient id="t9cau" cx="0.35" cy="0.35" r="0.7"><stop offset="0" stop-color="#fff3e0"/><stop offset="1" stop-color="#ef6c00"/></radialGradient></defs>`;
  s+=`<circle cx="${cx}" cy="${Y(c).toFixed(1)}" r="${u}" fill="url(#t9cau)" stroke="#bf360c" stroke-width="1.4"/>`+nuaE(cx,Y(c),u,u*q,false,{m:'#bf360c',w:1})+nuaE(cx,Y(c),u,u*q,true,{m:'#bf360c',w:0.8,d:1});
  s+=`<rect x="${cx-u}" y="${Y(L).toFixed(1)}" width="${2*u}" height="${(L*u).toFixed(1)}" fill="#42a5f5" fill-opacity="0.45"/><path d="M${cx-u} ${Y(0)} A${u} ${(u*q).toFixed(1)} 0 0 0 ${cx+u} ${Y(0)}" fill="#42a5f5" fill-opacity="0.45"/>`+elip(cx,Y(L),u,u*q,{f:'#90caf9',m:'#1e88e5',w:1,op:0.6});
  s+=K.duong(cx-u,Y(2),cx-u,Y(0),{m:'#263238',w:2})+K.duong(cx+u,Y(2),cx+u,Y(0),{m:'#263238',w:2})+nuaE(cx,Y(0),u,u*q,false,{m:'#263238',w:2})+nuaE(cx,Y(2),u,u*q,false,{m:'#263238',w:2});
  if(p>0.05&&p<1&&c-1<2){for(let i=0;i<5;i++){const yy=Y(2)+((p*600+i*31)%(Y(0)-Y(2)));s+=K.tron(cx+u+7,yy,3,{f:'#42a5f5',m:'none'})+K.tron(cx-u-7,yy+15>Y(0)?yy-15:yy+15,3,{f:'#42a5f5',m:'none'})}}
  s+=K.duong(cx+u+24,Y(0),cx+u+24,Y(2),{m:'#6a1b9a',w:1.2})+K.chu(cx+u+30,Y(1)+4,'2R',{a:'start',c:13,dam:1,m:'#6a1b9a'});
  if(p>1&&L<2)s+=K.duong(cx-u-26,Y(0),cx-u-26,Y(L),{m:'#1565c0',w:2})+K.chu(cx-u-30,Y(L/2)+4,so(L,2)+'R',{a:'end',c:12,dam:1,m:'#1565c0'});
  const X=380;const tt=p<=0?'Bình đầy nước, quả cầu ở trên.':p<1?'Thả quả cầu vào: nước tràn ra…':p<2?'Nhấc quả cầu lên…':'Nước còn lại cao 2R/3 = 1/3 bình.';s+=K.chu(X,36,tt,{a:'start',c:13,dam:1,m:'#e65100'});
  s+=K.chu(X,72,'V trụ = πR²·2R = 2πR³ ≈ '+so(2*PI*R*R*R,2),{a:'start',c:13})+K.chu(X,96,'Nước còn lại = 1/3·V trụ',{a:'start',c:13})+K.chu(X,120,'⇒ V cầu = 2/3·V trụ = 4/3·πR³',{a:'start',c:13,dam:1,m:'#0d47a1'})+K.chu(X,144,'      ≈ '+so(4/3*PI*R*R*R,2)+' cm³',{a:'start',c:13,dam:1,m:'#0d47a1'});
  s+=K.chu(X,186,'S mặt cầu = 4πR² ≈ '+so(4*PI*R*R,2)+' cm²',{a:'start',c:13,dam:1,m:'#bf360c'})+K.chu(X,210,'S xq trụ = 2πR·2R = 4πR²',{a:'start',c:13})+K.chu(X,234,'(diện tích bằng nhau)',{a:'start',c:12,m:'#555'});
  s+=K.chu(X,280,'Mực nước hiện tại: '+so(L*R,2)+' cm',{a:'start',c:13,dam:1,m:'#1565c0'});return s},
 so:(v,st)=>{const R=v.R;return [['V cầu = 4/3πR³',so(4/3*PI*R*R*R,2)+' cm³'],['V trụ = 2πR³',so(2*PI*R*R*R,2)+' cm³'],['V cầu : V trụ','2/3'],['S mặt cầu = 4πR²',so(4*PI*R*R,2)+' cm²'],['Mực nước cuối = 2R/3',so(2*R/3,2)+' cm']]}});

/* ================= Bài 32: cắt hình cầu bởi mặt phẳng ================= */
S.them({id:'t9_cau_matcat',mon:'Toán',lop:[9],bai:'Bài 32',ten:'Cắt hình cầu bởi một mặt phẳng',
 mota:'Kéo khoảng cách d từ tâm O đến mặt phẳng. Khi d < R, mặt cắt là hình tròn bán kính r = √(R² − d²) (định lí Pythagore trong tam giác OIM); d = 0 cho hình tròn lớn nhất (bán kính R); d = R mặt phẳng chỉ chạm mặt cầu tại một điểm; d > R không cắt.',kt:[620,400],
 tham:{R:{min:2,max:6,buoc:0.5,mac:5,ten:'Bán kính cầu R',dv:'cm'},d:{min:0,max:6,buoc:0.5,mac:3,ten:'Khoảng cách d',dv:'cm'}},
 ve:(v,st,t,K)=>{const R=v.R,d=v.d,k=28,cx=200,cy=225,q=0.3;let s='';
  s+=`<defs><radialGradient id="t9mc" cx="0.35" cy="0.35" r="0.75"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#90caf9"/></radialGradient></defs>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="${R*k}" fill="url(#t9mc)" stroke="#1565c0" stroke-width="1.8"/>`+nuaE(cx,cy,R*k,R*k*q,false,{m:'#1565c0',w:1})+nuaE(cx,cy,R*k,R*k*q,true,{m:'#1565c0',w:1,d:1});
  const py=cy-d*k,pw=200,ph=40;s+=`<polygon points="${cx-pw},${(py+ph/2).toFixed(1)} ${cx+pw-60},${(py+ph/2).toFixed(1)} ${cx+pw},${(py-ph/2).toFixed(1)} ${cx-pw+60},${(py-ph/2).toFixed(1)}" fill="#fff59d" fill-opacity="0.55" stroke="#f9a825" stroke-width="1.4"/>`;
  s+=K.tron(cx,cy,3.5,{f:'#000'})+K.chu(cx-8,cy+16,'O',{a:'end',c:13,dam:1});
  if(d<R){const r=Math.sqrt(R*R-d*d);s+=elip(cx,py,r*k,r*k*q,{f:'#ef9a9a',m:'#c62828',w:2,op:0.7});s+=K.duong(cx,cy,cx,py,{m:'#6a1b9a',w:1.8})+K.duong(cx,py,cx+r*k,py,{m:'#c62828',w:2})+K.duong(cx,cy,cx+r*k,py,{m:'#1565c0',w:1.8,d:1});
   if(d>0)s+=K.hcn(cx,py,8,8,{m:'#000',w:1});s+=K.tron(cx,py,3,{f:'#000'})+K.chu(cx-6,py-4,'I',{a:'end',c:13,dam:1})+K.tron(cx+r*k,py,3.5,{f:'#c62828'})+K.chu(cx+r*k+6,py-6,'M',{a:'start',c:13,dam:1,m:'#c62828'});
   if(d>0)s+=K.chu(cx-6,(cy+py)/2+4,'d',{a:'end',c:13,ng:1,dam:1,m:'#6a1b9a'});s+=K.chu(cx+r*k/2,py+16,'r',{c:13,ng:1,dam:1,m:'#c62828'})}
  else if(d===R)s+=K.tron(cx,py,4.5,{f:'#c62828'})+K.chu(cx+8,py-6,'tiếp điểm',{a:'start',c:12,m:'#c62828'});
  const X=430;s+=K.chu(X,60,'R = '+so(R)+' cm;  d = '+so(d)+' cm',{a:'start',c:14,dam:1});
  if(d<R){const r=Math.sqrt(R*R-d*d);s+=K.chu(X,96,'Mặt cắt: hình tròn',{a:'start',c:13})+K.chu(X,124,'r = √(R² − d²)',{a:'start',c:14})+K.chu(X,150,'  = √('+so(R*R)+' − '+so(d*d)+')',{a:'start',c:14})+K.chu(X,176,'  ≈ '+so(r,3)+' cm',{a:'start',c:15,dam:1,m:'#c62828'})+K.chu(X,212,'S mặt cắt = πr² ≈ '+so(PI*r*r,2)+' cm²',{a:'start',c:12});if(d===0)s+=K.chu(X,238,'d = 0: hình tròn lớn (r = R)',{a:'start',c:12,dam:1,m:'#2e7d32'})}
  else s+=K.chu(X,100,d===R?'d = R: mặt phẳng chạm mặt':'d > R: mặt phẳng không cắt',{a:'start',c:13,dam:1,m:'#c62828'})+K.chu(X,120,d===R?'cầu tại đúng một điểm.':'hình cầu.',{a:'start',c:13,dam:1,m:'#c62828'});return s},
 so:v=>{const R=v.R,d=v.d;return d<R?[['Bán kính mặt cắt r',so(Math.sqrt(R*R-d*d),3)+' cm'],['r² + d²',so(R*R-d*d+d*d,2)],['R²',so(R*R,2)],['Diện tích mặt cắt',so(PI*(R*R-d*d),2)+' cm²']]:[['Vị trí',d===R?'Tiếp xúc':'Không cắt']]}});

})();
;
/* TLGV_SIM – nhóm vl67: KHTN 6–7 (Kết nối tri thức) – phần Vật lí và Trái Đất – bầu trời: đo lường, lực, lò xo, trọng lượng, ma sát, năng lượng, bóng nắng, Mặt Trăng, hệ Mặt Trời; tốc độ, đồ thị s–t, cổng quang điện, an toàn giao thông, sóng âm, dao động kí, tiếng vang, vùng tối, phản xạ ánh sáng, gương phẳng, nam châm, nam châm điện */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM,KK=S.K;
const so=(x,d)=>KK.so(x,d==null?2:d);
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
const G=10; /* SGK KNTT 6: P = 10m, lấy g ≈ 10 N/kg */
const cung=(cx,cy,r,a1,a2,o={})=>{/* cung tròn (góc toán học, độ; y hướng lên) */const n=24;let p=[];for(let k=0;k<=n;k++){const a=rad(a1+(a2-a1)*k/n);p.push([cx+r*Math.cos(a),cy-r*Math.sin(a)])}return KK.gap(p,o)};
const loxo=(x,y1,y2,n,w,m)=>{/* lò xo thẳng đứng từ y1 đến y2 */let p=[[x,y1],[x,y1+6]];const L=y2-y1-12;for(let k=0;k<=n*2;k++){p.push([x+(k%2?w:-w)*(k===0||k===n*2?0:1),y1+6+L*k/(n*2)])}p.push([x,y2]);return KK.gap(p,{m:m||'#546e7a',w:2})};

/* ================= KHTN 6 ================= */
/* 1) Bài 5 – Đo chiều dài: đọc kết quả theo ĐCNN */
const THUOC=[0.1,0.5,1];
S.them({id:'vl67_thuoc',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 5',ten:'Đo chiều dài bằng thước – đọc theo ĐCNN',mota:'Kéo đầu bút chì (hoặc thanh trượt) để đổi chiều dài, chọn thước có ĐCNN khác nhau. Đặt một đầu vật ngang vạch 0, đọc giá trị ở vạch gần nhất với đầu kia: kết quả ghi theo ĐCNN của thước; ĐCNN càng nhỏ, phép đo càng chính xác.',kt:[620,250],
 tham:{L:{min:1,max:14.5,buoc:0.01,mac:7.32,ten:'Chiều dài thật',dv:'cm'},d:{min:1,max:3,buoc:1,mac:1,ten:'Thước số'}},
 ve:(v,st,t,K)=>{const D=THUOC[v.d-1],X0=30,px=36.5,y0=130;let s=K.chu(310,24,'Thước số '+v.d+':  GHĐ 15 cm – ĐCNN '+(D<1?so(D*10)+' mm':'1 cm'),{c:15,dam:1});
  /* bút chì */const xe=X0+v.L*px;s+=K.hcn(X0,y0-34,Math.max(0,v.L*px-22),24,{f:'#ffca28',m:'#f57f17',w:1.4})+K.da([[Math.max(X0,xe-22),y0-34],[xe,y0-22],[Math.max(X0,xe-22),y0-10]],{f:'#ffe0b2',m:'#f57f17',w:1.2})+K.da([[xe-6,y0-25],[xe,y0-22],[xe-6,y0-19]],{f:'#37474f',m:'#37474f',w:1})+K.hcn(X0,y0-34,8,24,{f:'#e57373',m:'#c62828',w:1});
  /* thước */s+=K.hcn(X0-12,y0,15*px+24,58,{f:'#fff8e1',m:'#8d6e63',w:1.6});
  const nv=Math.round(15/D);for(let k=0;k<=nv;k++){const x=X0+k*D*px,cm=Math.abs(k*D-Math.round(k*D))<1e-6,nua=Math.abs(k*D*2-Math.round(k*D*2))<1e-6;s+=K.duong(x,y0,x,y0+(cm?20:nua?14:9),{w:cm?1.4:0.8,m:'#3e2723'});if(cm)s+=K.chu(x,y0+34,String(Math.round(k*D)),{c:11})}
  s+=K.chu(X0+15*px+6,y0+52,'cm',{c:10,a:'end'});
  const doc=Math.round(v.L/D+1e-9)*D;const xd=X0+doc*px;s+=K.duong(xe,y0-10,xe,y0+4,{m:'#c62828',w:1.2,d:1})+K.mui(xd,y0+86,xd,y0+40,'#1565c0',1.6)+K.chu(xd,y0+102,'vạch gần nhất: '+so(doc,1)+' cm',{c:12,m:'#1565c0',dam:1,a:xd>480?'end':xd<120?'start':'middle'});
  s+=K.duong(X0,y0-40,X0,y0+4,{m:'#2e7d32',w:1.2,d:1})+K.chu(X0+2,y0-44,'đầu vật ngang vạch 0',{c:11,m:'#2e7d32',a:'start'});return s},
 diem:[{id:'dau',vitri:v=>[30+v.L*36.5,108],keo:(v,st,x)=>{v.L=Math.round(kep((x-30)/36.5,1,14.5)*100)/100}}],
 so:v=>{const D=THUOC[v.d-1],doc=Math.round(v.L/D+1e-9)*D;return [['ĐCNN',D<1?so(D*10)+' mm':'1 cm'],['Kết quả đo',so(doc,1)+' cm'],['Chiều dài thật',so(v.L)+' cm'],['Sai lệch',so(Math.abs(v.L-doc))+' cm'],['Sai lệch tối đa ≈ ½ ĐCNN',so(D/2)+' cm']]}});

/* 2) Bài 6 – Đo khối lượng: cân đòn hai đĩa, thêm quả cân */
const QC=[200,100,50,20,10,5];
const nutQC=QC.map(g=>({ten:'+ '+g+' g',lam:(v,st)=>{if(st.qc.length<10)st.qc.push(g)}}));
nutQC.push({ten:'Bỏ quả cân cuối',lam:(v,st)=>{st.qc.pop()}},{ten:'Vật khác',lam:(v,st)=>{st.m=5*(10+Math.floor(Math.random()*90));st.qc=[]}});
S.them({id:'vl67_can',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 6',ten:'Cân hai đĩa – đo khối lượng',mota:'Vật cần đo đặt ở đĩa trái. Bấm thêm quả cân vào đĩa phải (từ lớn đến nhỏ) cho tới khi đòn cân thăng bằng: khối lượng vật bằng tổng khối lượng các quả cân.',kt:[600,320],
 trangthai:()=>({m:5*(10+Math.floor(Math.random()*90)),qc:[]}),nut:nutQC,
 ve:(v,st,t,K)=>{const tong=st.qc.reduce((a,b)=>a+b,0),dl=st.m-tong,goc=kep(dl/40,-1,1)*10;const cx=300,cy=110,L=170,a=rad(goc);
  const xl=cx-L*Math.cos(a),yl=cy+L*Math.sin(a),xr=cx+L*Math.cos(a),yr=cy-L*Math.sin(a);let s='';
  s+=K.hcn(240,290,120,14,{f:'#8d6e63',m:'#5d4037'})+K.hcn(292,cy,16,180,{f:'#a1887f',m:'#5d4037'})+K.duong(xl,yl,xr,yr,{w:6,m:'#5d4037'})+K.tron(cx,cy,6,{f:'#fff',m:'#5d4037',w:2});
  /* kim chỉ thăng bằng */s+=K.duong(cx,cy,cx-70*Math.sin(a),cy-70*Math.cos(a),{m:'#c62828',w:2.4})+cung(cx,cy,74,80,100,{m:'#90a4ae',w:1})+K.duong(cx,cy-70,cx,cy-80,{m:'#90a4ae',w:1.4});
  const dia=(x,y)=>K.duong(x,y,x-40,y+60,{w:1,m:'#78909c'})+K.duong(x,y,x+40,y+60,{w:1,m:'#78909c'})+`<path d="M${(x-55).toFixed(1)} ${(y+60).toFixed(1)} Q ${x.toFixed(1)} ${(y+80).toFixed(1)} ${(x+55).toFixed(1)} ${(y+60).toFixed(1)} Z" fill="#cfd8dc" stroke="#546e7a" stroke-width="1.5"/>`;
  s+=dia(xl,yl)+dia(xr,yr);
  /* vật */s+=K.hcn(xl-26,yl+18,52,42,{f:'#7e57c2',m:'#4527a0',r:6})+K.chu(xl,yl+44,'vật ?',{m:'#fff',dam:1,c:13});
  /* quả cân */let x=xr-48,y=yr+60;st.qc.forEach((g,i)=>{const w=g>=100?22:g>=20?16:12,h=g>=100?26:g>=20?20:14;if(x+w>xr+50){x=xr-48;y-=36}s+=K.hcn(x,y-h,w,h,{f:'#ffd54f',m:'#f57f17',w:1,r:2})+K.chu(x+w/2,y-h-2,String(g),{c:9});x+=w+3});
  s+=K.chu(300,24,Math.abs(dl)<1e-9?'Đòn cân thăng bằng ⇒ m vật = '+tong+' g':dl>0?'Đĩa trái nặng hơn: thêm quả cân':'Đĩa phải nặng hơn: bỏ bớt quả cân',{c:15,dam:1,m:Math.abs(dl)<1e-9?'#2e7d32':'#c62828'});return s},
 so:(v,st)=>{const tong=st.qc.reduce((a,b)=>a+b,0);return [['Quả cân trên đĩa phải',st.qc.length?st.qc.join(' + ')+' g':'chưa có'],['Tổng khối lượng quả cân',tong+' g'],['Khối lượng vật',tong===st.m?tong+' g':'chưa xác định'],['ĐCNN (quả cân nhỏ nhất)','5 g']]}});

/* 3) Bài 7 – Đo thời gian: đồng hồ bấm giây đo 10 dao động của con lắc */
S.them({id:'vl67_dongho',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 7',ten:'Đồng hồ bấm giây – đo thời gian dao động',mota:'Bấm Chạy: đồng hồ bấm giây đo thời gian con lắc thực hiện 10 dao động rồi dừng. Đo thời gian nhiều dao động rồi chia cho số dao động giúp giảm sai số. Đổi chiều dài dây: dây dài hơn thì dao động chậm hơn.',kt:[620,400],hoatHinh:true,
 tham:{l:{min:0.2,max:1.4,buoc:0.05,mac:1,ten:'Chiều dài dây',dv:'m'}},
 ve:(v,st,t,K)=>{const T=2*Math.PI*Math.sqrt(v.l/9.8),th=rad(10)*Math.cos(2*Math.PI*t/T),ox=170,oy=40,Lp=v.l*230;const bx=ox+Lp*Math.sin(th),by=oy+Lp*Math.cos(th);
  let s=K.hcn(70,30,200,10,{f:'#8d6e63',m:'#5d4037'})+K.duong(ox,oy,ox,oy+Lp+20,{m:'#b0bec5',w:1,d:1})+K.duong(ox,oy,bx,by,{w:1.4})+K.tron(bx,by,13,{f:'#ef5350',m:'#b71c1c',w:1.5});
  const tm=Math.min(t,10*T),n=Math.min(10,Math.floor(t/T+1e-9));
  /* đồng hồ */const cx=470,cy=210,R=95;s+=K.hcn(cx-12,cy-R-22,24,14,{f:'#90a4ae',m:'#455a64',r:3})+K.tron(cx,cy,R+8,{f:'#eceff1',m:'#455a64',w:3})+K.tron(cx,cy,R,{f:'#fff',m:'#90a4ae'});
  for(let k=0;k<60;k++){const a=rad(90-k*6),r1=k%5?R-6:R-12;s+=K.duong(cx+r1*Math.cos(a),cy-r1*Math.sin(a),cx+R*Math.cos(a),cy-R*Math.sin(a),{w:k%5?0.8:1.6})}
  for(let k=0;k<12;k++){const a=rad(90-k*30);s+=K.chu(cx+(R-24)*Math.cos(a),cy-(R-24)*Math.sin(a)+4,String(k*5||60),{c:11})}
  const ah=rad(90-(tm%60)*6);s+=K.duong(cx,cy,cx+(R-14)*Math.cos(ah),cy-(R-14)*Math.sin(ah),{m:'#c62828',w:2.2})+K.tron(cx,cy,4,{f:'#c62828',m:'#c62828'});
  s+=K.hcn(cx-48,cy+30,96,26,{f:'#263238',m:'#263238',r:4})+K.chu(cx,cy+49,so(tm,2)+' s',{c:16,m:'#76ff03',dam:1});
  s+=K.chu(cx,40,n>=10?'Đã đủ 10 dao động – đồng hồ dừng':'Đếm dao động: '+n+' / 10',{c:14,dam:1,m:n>=10?'#2e7d32':'#1565c0'});return s},
 so:(v,st,t)=>{const T=2*Math.PI*Math.sqrt(v.l/9.8);return [['Số dao động đã đếm',String(Math.min(10,Math.floor(t/T+1e-9)))],['Thời gian đồng hồ chỉ',so(Math.min(t,10*T),2)+' s'],['Thời gian 10 dao động',so(10*T,2)+' s'],['1 dao động = (10 dao động) : 10',so(T,3)+' s']]}});

/* 4) Bài 8 – Đo nhiệt độ: nhiệt kế, thang Celsius – Fahrenheit – Kelvin */
S.them({id:'vl67_nhietke',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 8',ten:'Nhiệt kế – thang nhiệt độ Celsius và Fahrenheit',mota:'Kéo đỉnh cột chất lỏng (hoặc thanh trượt) để đổi nhiệt độ. Chất lỏng trong nhiệt kế nở ra khi nóng, co lại khi lạnh. Đổi đơn vị: t(°F) = 1,8·t(°C) + 32; T(K) = t(°C) + 273.',kt:[600,400],
 tham:{tc:{min:-20,max:100,buoc:1,mac:37,ten:'Nhiệt độ',dv:'°C'}},
 ve:(v,st,t,K)=>{const x=250,y0=340,y1=50,py=c=>y0-(c+20)/120*(y0-y1);let s=K.hcn(x-16,y1-20,32,y0-y1+34,{f:'#f5f5f5',m:'#78909c',w:1.6,r:16})+K.tron(x,y0+28,22,{f:'#e53935',m:'#b71c1c',w:1.6})+K.hcn(x-6,py(v.tc),12,y0+10-py(v.tc),{f:'#e53935',m:'#e53935',w:0.1});
  for(let c=-20;c<=100;c+=2){const yy=py(c),m10=c%10===0;s+=K.duong(x-16,yy,x-16-(m10?16:8),yy,{w:m10?1.3:0.7});if(m10)s+=K.chu(x-38,yy+4,so(c),{c:11,a:'end'})}
  for(let f=0;f<=210;f+=10){const c=(f-32)/1.8;if(c<-20||c>100)continue;const yy=py(c),m=f%20===0;s+=K.duong(x+16,yy,x+16+(m?16:8),yy,{w:m?1.3:0.7,m:'#1565c0'});if(m)s+=K.chu(x+38,yy+4,String(f),{c:11,a:'start',m:'#1565c0'})}
  s+=K.chu(x-46,y1-26,'°C',{dam:1})+K.chu(x+46,y1-26,'°F',{dam:1,m:'#1565c0'});
  [[0,'Nước đá đang tan: 0 °C = 32 °F'],[37,'Thân nhiệt người ≈ 37 °C'],[100,'Nước đang sôi: 100 °C = 212 °F']].forEach(([c,tx])=>{s+=K.duong(x+60,py(c),x+90,py(c),{m:'#9e9e9e',w:1,d:1})+K.chu(x+96,py(c)+4,tx,{c:12,a:'start',m:'#455a64'})});
  s+=K.mui(x-120,py(v.tc),x-60,py(v.tc),'#c62828',1.6)+K.chu(x-124,py(v.tc)+4,so(v.tc)+' °C',{a:'end',c:14,dam:1,m:'#c62828'});return s},
 diem:[{id:'cot',vitri:v=>[250,340-(v.tc+20)/120*290],keo:(v,st,x,y)=>{v.tc=Math.round(kep((340-y)/290*120-20,-20,100))}}],
 so:v=>[['Nhiệt độ (°C)',so(v.tc)+' °C'],['1,8·t + 32',so(1.8*v.tc+32,1)+' °F'],['t + 273',so(v.tc+273)+' K'],['Thể của nước (áp suất thường)',v.tc<0?'rắn (nước đá)':v.tc<100?'lỏng':'đang sôi']]});

/* 5) Bài 41 – Biểu diễn lực bằng mũi tên theo tỉ xích */
S.them({id:'vl67_bieudienluc',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 41',ten:'Biểu diễn lực bằng mũi tên',mota:'Kéo đầu mũi tên để đổi phương, chiều, độ lớn của lực; chọn tỉ xích (mỗi ô ứng với bao nhiêu niutơn). Mũi tên có gốc là điểm đặt, phương và chiều là phương chiều của lực, độ dài tỉ lệ với độ lớn của lực theo tỉ xích.',kt:[620,380],
 tham:{tx:{min:1,max:10,buoc:1,mac:5,ten:'Tỉ xích: 1 ô ứng với',dv:'N'}},trangthai:()=>({dx:3,dy:0}),
 ve:(v,st,t,K)=>{const O=[260,200],o=40;let s='';for(let x=20;x<=600;x+=o)s+=K.duong(x,20,x,380-20,{m:'#e3f2fd',w:1});for(let y=20;y<=360;y+=o)s+=K.duong(20,y,580+20,y,{m:'#e3f2fd',w:1});
  s+=K.hcn(O[0]-30,O[1]-30,60,60,{f:'#ffe0b2',m:'#e65100',w:1.6,r:4})+K.chu(O[0]-16,O[1]+26,'vật',{c:11,m:'#e65100'});
  const X=O[0]+st.dx*o,Y=O[1]-st.dy*o;if(st.dx||st.dy)s+=K.mui(O[0],O[1],X,Y,'#c62828',3);s+=K.tron(O[0],O[1],4,{f:'#000'});
  const F=Math.hypot(st.dx,st.dy)*v.tx;const Lp=Math.hypot(X-O[0],Y-O[1]),nF='F = '+so(F,1)+' N';if(Lp<90){const ph=X>470?false:X<150?true:st.dx>=0;s+=K.chu(X+(ph?10:-10),Y<70?Y+24:Y-10,nF,{c:15,dam:1,m:'#c62828',a:ph?'start':'end'})}else{/* nhãn đặt cạnh trung điểm mũi tên, phía trên (hoặc bên phải nếu mũi tên thẳng đứng) */let nx=-(Y-O[1])/Lp,ny=(X-O[0])/Lp;if(ny>0||(Math.abs(ny)<1e-9&&nx<0)){nx=-nx;ny=-ny}const mx=(X+O[0])/2+nx*16,my=(Y+O[1])/2+ny*16;s+=K.chu(mx,my+(ny>-0.5?5:0),nF,{c:15,dam:1,m:'#c62828',a:nx>0.2?'start':nx<-0.2?'end':'middle'})}
  s+=K.duong(380,371,420,371,{m:'#1565c0',w:3})+K.duong(380,366,380,376,{m:'#1565c0',w:2})+K.duong(420,366,420,376,{m:'#1565c0',w:2})+K.chu(428,376,'1 ô ứng với '+v.tx+' N',{a:'start',m:'#1565c0',dam:1,c:12})+K.chu(372,376,'Tỉ xích:',{a:'end',m:'#1565c0',c:12});return s},
 diem:[{id:'F',vitri:(v,st)=>[260+st.dx*40,200-st.dy*40],keo:(v,st,x,y)=>{st.dx=Math.round(kep((x-260)/40,-5.5,8.5)*2)/2;st.dy=Math.round(kep((200-y)/40,-4,4)*2)/2}}],
 so:(v,st)=>{const L=Math.hypot(st.dx,st.dy),a=deg(Math.atan2(st.dy,st.dx));let ph='–';if(L>0){if(Math.abs(st.dy)<1e-9)ph='nằm ngang, '+(st.dx>0?'từ trái sang phải':'từ phải sang trái');else if(Math.abs(st.dx)<1e-9)ph='thẳng đứng, '+(st.dy>0?'từ dưới lên':'từ trên xuống');else ph='xiên, hợp với phương ngang '+so(Math.abs(Math.abs(a)>90?180-Math.abs(a):a),0)+'°'}
  return [['Độ dài mũi tên',so(L,2)+' ô'],['Độ lớn F = độ dài × tỉ xích',so(L*v.tx,1)+' N'],['Phương, chiều',ph]]}});

/* 6) Bài 42 – Biến dạng của lò xo: độ dãn tỉ lệ với khối lượng vật treo */
S.them({id:'vl67_loxo',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 42',ten:'Độ dãn của lò xo',mota:'Treo thêm quả nặng 50 g và đo chiều dài lò xo bằng thước bên cạnh. Độ dãn Δl = l − l₀ tỉ lệ thuận với khối lượng vật treo (đồ thị là đường thẳng qua gốc). Lò xo cứng hơn dãn ít hơn.',kt:[620,390],
 tham:{n:{min:0,max:5,buoc:1,mac:2,ten:'Số quả nặng 50 g'},lx:{min:1,max:2,buoc:1,mac:1,ten:'Lò xo (1 mềm, 2 cứng)'}},
 ve:(v,st,t,K)=>{const l0=10,dp=v.lx===1?1.2:0.6,dl=dp*v.n,l=l0+dl,c=12,y0=40,x=120;let s=K.hcn(60,y0-12,130,12,{f:'#8d6e63',m:'#5d4037'});
  const ye=y0+l*c;s+=loxo(x,y0,ye,14,v.lx===1?9:12,v.lx===1?'#546e7a':'#37474f')+K.tron(x,ye+4,4,{m:'#455a64',w:1.5});
  for(let k=0;k<v.n;k++)s+=K.hcn(x-18,ye+8+k*24,36,22,{f:'#90a4ae',m:'#37474f',w:1.2,r:3})+K.chu(x,ye+24+k*24,'50 g',{c:10,m:'#fff',dam:1});
  /* thước */const xr=40;s+=K.hcn(xr-8,y0,24,20*c+4,{f:'#fff8e1',m:'#8d6e63',w:1});for(let k=0;k<=20;k++){s+=K.duong(xr+16,y0+k*c,xr+(k%5?10:4),y0+k*c,{w:k%5?0.7:1.3});if(k%5===0)s+=K.chu(xr+2,y0+k*c+4,String(k),{c:9,a:'end'})}
  s+=K.duong(xr+16,ye,x-14,ye,{m:'#c62828',w:1,d:1})+K.duong(xr+16,y0+l0*c,x-14,y0+l0*c,{m:'#2e7d32',w:1,d:1})+K.chu(205,y0+l0*c+4,'l₀ = 10 cm',{c:11,m:'#2e7d32',a:'start'})+K.chu(205,ye+16,'l = '+so(l,1)+' cm',{c:11,m:'#c62828',a:'start'});
  /* đồ thị */const ax=K.truc({x0:0,x1:280,y0:0,y1:7.5,X:330,Y:50,W:260,H:270,bx:50,by:1,tx:' ',ty:' '});s+=ax.s+K.chu(ax.X+ax.W+10,ax.py(0)-8,'m (g)',{a:'end',ng:1,c:12})+K.chu(ax.px(0)+8,ax.Y-4,'Δl (cm)',{a:'start',ng:1,c:12})+K.duong(ax.px(0),ax.py(0),ax.px(250),ax.py(dp*5),{m:v.lx===1?'#90caf9':'#a5d6a7',w:1.4,d:1});
  for(let k=0;k<=v.n;k++)s+=K.tron(ax.px(50*k),ax.py(dp*k),4.5,{f:'#c62828',m:'#c62828'});s+=K.chu(460,30,'Đồ thị Δl theo m',{dam:1});return s},
 so:v=>{const dp=v.lx===1?1.2:0.6;return [['Khối lượng treo m',50*v.n+' g'],['Chiều dài l',so(10+dp*v.n,1)+' cm'],['Độ dãn Δl = l − l₀',so(dp*v.n,1)+' cm'],['Δl khi thêm 50 g',so(dp,1)+' cm']]}});

/* 7) Bài 43 – Trọng lực, trọng lượng P = 10m */
S.them({id:'vl67_trongluc',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 43',ten:'Trọng lượng và khối lượng (P = 10m)',mota:'Đổi khối lượng vật treo vào lực kế. Trọng lực có phương thẳng đứng, chiều hướng về phía Trái Đất (tâm Trái Đất); trọng lượng P (N) ≈ 10 × khối lượng m (kg).',kt:[620,420],
 tham:{m:{min:0,max:2,buoc:0.05,mac:0.5,ten:'Khối lượng m',dv:'kg'}},
 ve:(v,st,t,K)=>{const P=G*v.m,x=150,y0=40,c=12;let s=K.hcn(90,20,120,10,{f:'#8d6e63',m:'#5d4037'})+K.hcn(x-28,y0,56,270,{f:'#e3f2fd',m:'#1565c0',w:1.6,r:8});
  for(let k=0;k<=20;k++){const yy=y0+20+k*c;s+=K.duong(x-28,yy,x-28+(k%5?8:14),yy,{w:k%5?0.7:1.3});if(k%5===0)s+=K.chu(x+14,yy+4,String(k),{c:10})}
  s+=K.chu(x-14,y0+13,'N',{c:11,dam:1});const yk=y0+20+P*c;s+=K.duong(x,y0+4,x,yk,{w:2,m:'#455a64'})+K.duong(x-14,yk,x+14,yk,{w:3,m:'#c62828'});
  s+=K.duong(x,yk,x,y0+276,{w:1.6,m:'#455a64'});const yb=y0+276;const r=8+Math.sqrt(v.m)*10;s+=K.tron(x,yb+r,r,{f:'#7e57c2',m:'#4527a0'})+K.tron(x,yb+r,3,{f:'#000'});
  if(P>0)s+=K.mui(x,yb+r,x,yb+2*r+6+P*2.6,'#c62828',2.4)+K.chu(x+8,yb+2*r+8+P*1.3,'P',{a:'start',dam:1,m:'#c62828',ng:1});
  /* Trái Đất */const ex=460,ey=210,R=95;s+=K.tron(ex,ey,R,{f:'#bbdefb',m:'#1565c0',w:1.6})+K.chu(ex,ey+24,'Trái Đất',{c:12,dam:1,m:'#0d47a1'})+K.tron(ex,ey,3,{f:'#000'});
  [0,60,135,210,300].forEach(a=>{const c1=Math.cos(rad(a)),s1=Math.sin(rad(a));const px=ex+(R+18)*c1,py=ey-(R+18)*s1;s+=K.tron(px,py,7,{f:'#ffb74d',m:'#e65100',w:1.2})+K.mui(px-c1*8,py+s1*8,ex+(R-26)*c1,ey-(R-26)*s1,'#c62828',1.6)});
  s+=K.chu(ex,ey+R+46,'Trọng lực hướng về tâm Trái Đất',{c:12,m:'#c62828'});return s},
 so:v=>[['Khối lượng m',so(v.m)+' kg = '+so(v.m*1000,0)+' g'],['Trọng lượng P = 10·m',so(G*v.m,1)+' N'],['Lực kế chỉ',so(G*v.m,1)+' N'],['Phương, chiều của P','thẳng đứng, hướng xuống']]});

/* 8) Bài 44 – Lực ma sát: ma sát nghỉ, ma sát trượt */
const MAT=[['Mặt kính',0.15],['Mặt gỗ',0.3],['Mặt nhám (thảm)',0.5]];
S.them({id:'vl67_masat',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 44',ten:'Lực ma sát nghỉ và ma sát trượt',mota:'Tăng dần lực kéo F rồi bấm Chạy. Khi F còn nhỏ, lực ma sát nghỉ cân bằng lực kéo nên vật đứng yên; khi F vượt quá ma sát nghỉ cực đại, vật trượt và chịu lực ma sát trượt. Mặt tiếp xúc càng nhám, ma sát càng lớn.',kt:[620,330],hoatHinh:true,
 tham:{F:{min:0,max:12,buoc:0.1,mac:3,ten:'Lực kéo F',dv:'N'},mat:{min:1,max:3,buoc:1,mac:2,ten:'Mặt tiếp xúc'},m:{min:0.5,max:2,buoc:0.1,mac:1,ten:'Khối lượng vật',dv:'kg'}},
 trangthai:()=>({x:0,vt:0}),khiDoi:(v,st)=>{st.vt=0},
 buoc:(v,st,dt)=>{const mu=MAT[v.mat-1][1],Ft=mu*v.m*G,Fn=1.2*Ft;let a=0;if(st.vt>1e-6||v.F>Fn)a=(v.F-Ft)/v.m;st.vt=Math.max(0,st.vt+a*dt);st.x+=st.vt*dt},
 ve:(v,st,t,K)=>{const mu=MAT[v.mat-1][1],Ft=mu*v.m*G,Fn=1.2*Ft,dong=st.vt>1e-6||v.F>Fn,Fms=dong?Ft:Math.min(v.F,Fn);
  const gy=200,X=150+((st.x*110)%230+230)%230,w=50+v.m*25;let s=K.hcn(0,gy,620,40,{f:['#e1f5fe','#d7ccc8','#a1887f'][v.mat-1],m:'#5d4037'});for(let k=0;k<62;k++)s+=K.duong(k*10,gy+40,k*10+10,gy+50,{w:0.8,m:'#8d6e63'});
  s+=K.hcn(X,gy-50,w,50,{f:'#ffb74d',m:'#e65100',r:4})+K.chu(X+w/2,gy-20,so(v.m)+' kg',{c:12,dam:1});
  if(v.F>0)s+=K.mui(X+w,gy-25,X+w+v.F*8+6,gy-25,'#c62828',3)+K.chu(X+w+v.F*8+12,gy-30,'F',{a:'start',dam:1,m:'#c62828',ng:1});
  if(Fms>0)s+=K.mui(X+w/2,gy-2,X+w/2-Fms*8-6,gy-2,'#1565c0',3)+K.chu(X+w/2-Fms*8-10,gy+18,'Fms',{a:'end',dam:1,m:'#1565c0',ng:1});
  s+=K.chu(310,30,MAT[v.mat-1][0]+(dong?' – vật TRƯỢT (ma sát trượt)':' – vật ĐỨNG YÊN (ma sát nghỉ)'),{c:15,dam:1,m:dong?'#c62828':'#2e7d32'});
  s+=K.chu(310,290,'Ma sát nghỉ cực đại ≈ '+so(Fn,1)+' N;  ma sát trượt ≈ '+so(Ft,1)+' N',{c:13,m:'#455a64'});return s},
 so:(v,st)=>{const mu=MAT[v.mat-1][1],Ft=mu*v.m*G,Fn=1.2*Ft,dong=st.vt>1e-6||v.F>Fn,Fms=dong?Ft:Math.min(v.F,Fn);return [['Lực kéo F',so(v.F,1)+' N'],['Lực ma sát',so(Fms,2)+' N ('+(dong?'trượt':'nghỉ')+')'],['Tốc độ vật',so(st.vt,2)+' m/s'],['Trọng lượng vật',so(G*v.m,1)+' N']]}});

/* 9) Bài 48–49 – Chuyển hoá năng lượng, năng lượng hao phí: viên bi trên máng cong */
const MH=1,MW=1;const hX=x=>MH*(x/MW)*(x/MW),h1=x=>2*MH*x/(MW*MW),h2=()=>2*MH/(MW*MW);
const biInit=v=>({x:-MW*Math.sqrt(v.h0/MH),vx:0});
S.them({id:'vl67_nangluong',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 48',ten:'Chuyển hoá thế năng – động năng, năng lượng hao phí',mota:'Chọn độ cao thả bi và mức ma sát rồi bấm Chạy. Khi bi lăn xuống, thế năng chuyển hoá thành động năng và ngược lại; có ma sát thì một phần năng lượng chuyển thành nhiệt (hao phí) nên bi lên thấp dần. Tổng năng lượng luôn được bảo toàn.',kt:[620,370],hoatHinh:true,
 tham:{h0:{min:0.2,max:1,buoc:0.05,mac:0.8,ten:'Độ cao thả',dv:'m'},b:{min:0,max:0.6,buoc:0.05,mac:0.15,ten:'Mức ma sát'}},
 trangthai:()=>({x:null,vx:0}),khiDoi:(v,st)=>{const q=biInit(v);st.x=q.x;st.vx=q.vx},
 buoc:(v,st,dt)=>{if(st.x==null){const q=biInit(v);st.x=q.x;st.vx=0}/* RK4 – bảo toàn năng lượng khi không ma sát */const ac=(x,u)=>{const p=h1(x);return (-G*p-p*h2()*u*u)/(1+p*p)-v.b*u};const n=8,h=dt/n;for(let k=0;k<n;k++){const x=st.x,u=st.vx,a1=ac(x,u),a2=ac(x+u*h/2,u+a1*h/2),u2=u+a1*h/2,a3=ac(x+u2*h/2,u+a2*h/2),u3=u+a2*h/2,a4=ac(x+u3*h,u+a3*h),u4=u+a3*h;st.x=x+h*(u+2*u2+2*u3+u4)/6;st.vx=u+h*(a1+2*a2+2*a3+a4)/6;if(Math.abs(st.x)>MW){st.x=Math.sign(st.x)*MW;st.vx=0}}},
 ve:(v,st,t,K)=>{const x=st.x==null?biInit(v).x:st.x,vx=st.vx,m=0.5;const cx=200,by=300,sx=160,sy=230;const P=(X,Y)=>[cx+X*sx,by-Y*sy];
  let pts=[];for(let k=0;k<=60;k++){const X=-MW+2*MW*k/60;pts.push(P(X,hX(X)))}let s=K.gap(pts,{w:4,m:'#5d4037'})+K.duong(30,by+8,370,by+8,{w:1,m:'#9e9e9e'});
  const p0=P(-MW*Math.sqrt(v.h0/MH),v.h0);s+=K.duong(p0[0],p0[1],330,p0[1],{m:'#90a4ae',w:1,d:1})+K.chu(338,p0[1]+4,'h₀',{a:'start',c:12,ng:1});
  const pb=P(x,hX(x)),nx=-h1(x),ny=1,nl=Math.hypot(nx,ny);s+=K.tron(pb[0]+nx/nl*10,pb[1]-10*ny/nl,10,{f:'#1e88e5',m:'#0d47a1'});
  const Wt=m*G*hX(x),Wd=0.5*m*(1+h1(x)*h1(x))*vx*vx,W0=m*G*v.h0,Q=Math.max(0,W0-Wt-Wd);
  const bar=(i,val,c,ten)=>{const X=410+i*65,H=val/W0*230;return K.hcn(X,300-H,44,H,{f:c,m:c})+K.chu(X+22,320,ten,{c:11})+K.chu(X+22,295-H,so(val,2),{c:11,dam:1})};
  s+=K.chu(505,30,'Năng lượng (J)',{dam:1})+K.duong(400,300,610,300,{w:1.2})+bar(0,Wt,'#43a047','Thế năng')+bar(1,Wd,'#fb8c00','Động năng')+bar(2,Q,'#e53935','Nhiệt');
  return s},
 so:(v,st)=>{const x=st.x==null?biInit(v).x:st.x,m=0.5,Wt=m*G*hX(x),Wd=0.5*m*(1+h1(x)*h1(x))*st.vx*st.vx,W0=m*G*v.h0;return [['Năng lượng ban đầu (m = 0,5 kg)',so(W0,2)+' J'],['Thế năng',so(Wt,2)+' J'],['Động năng',so(Wd,2)+' J'],['Hao phí (nhiệt)',so(Math.max(0,W0-Wt-Wd),2)+' J'],['Độ cao hiện tại',so(hX(x),2)+' m']]}});

/* 10) Bài 49 & 51 – Năng lượng hao phí của đèn, tiết kiệm năng lượng */
const DEN=[['Đèn sợi đốt',60,0.05,'#ffb300'],['Đèn compact',15,0.2,'#fff176'],['Đèn LED',8,0.375,'#e3f2fd']];
S.them({id:'vl67_den',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 49',ten:'Năng lượng có ích và hao phí của đèn',mota:'Chọn loại đèn sáng như nhau và số giờ dùng mỗi ngày. Điện năng chuyển hoá thành quang năng (có ích) và nhiệt năng (hao phí). Đèn LED có hao phí ít nhất nên tiết kiệm năng lượng nhất.',kt:[620,340],
 tham:{loai:{min:1,max:3,buoc:1,mac:1,ten:'Loại đèn'},gio:{min:1,max:12,buoc:1,mac:5,ten:'Số giờ dùng / ngày',dv:'h'}},
 ve:(v,st,t,K)=>{const [ten,P,h,mau]=DEN[v.loai-1];const cx=140,cy=130;let s=K.chu(cx,30,ten+' '+P+' W',{c:15,dam:1});
  s+=K.tron(cx,cy,56,{f:mau,m:'#795548',w:2})+K.hcn(cx-24,cy+50,48,34,{f:'#9e9e9e',m:'#424242',r:3});for(let k=0;k<3;k++)s+=K.duong(cx-24,cy+58+k*9,cx+24,cy+62+k*9,{w:1,m:'#424242'});
  const nl=Math.round((1-h)*10);for(let k=0;k<nl;k++){const a=rad(200+k*14),r1=64,r2=86;s+=`<path d="M${(cx+r1*Math.cos(a)).toFixed(1)} ${(cy-r1*Math.sin(a)).toFixed(1)} q 6 -6 0 -12 q -6 -6 0 -12" fill="none" stroke="#e53935" stroke-width="1.6" transform="rotate(0)"/>`}
  for(let k=0;k<6;k++){const a=rad(30+k*24);s+=K.mui(cx+62*Math.cos(a),cy-62*Math.sin(a),cx+92*Math.cos(a),cy-92*Math.sin(a),'#f9a825',1.6)}
  /* thanh năng lượng */const X=290,W=300;s+=K.chu(X,70,'Điện năng 100 %',{a:'start',dam:1,c:13})+K.hcn(X,80,W,30,{f:'#1e88e5',m:'#1e88e5'});
  s+=K.hcn(X,140,W*h,30,{f:'#fbc02d',m:'#f9a825'})+K.hcn(X+W*h,140,W*(1-h),30,{f:'#ef5350',m:'#c62828'});
  s+=K.chu(X,130,'Quang năng (có ích) '+so(h*100,1)+' %',{a:'start',c:12,m:'#f57f17',dam:1})+K.chu(X+W,190,'Nhiệt năng (hao phí) '+so((1-h)*100,1)+' %',{a:'end',c:12,m:'#c62828',dam:1});
  /* so sánh 3 đèn trong 30 ngày */s+=K.chu(X,225,'Điện năng dùng trong 30 ngày (kW·h):',{a:'start',c:12,dam:1});DEN.forEach((d,i)=>{const E=d[1]*v.gio*30/1000,w=E/(60*12*30/1000)*160;s+=K.chu(X,255+i*26,d[0],{a:'start',c:12})+K.hcn(X+100,242+i*26,Math.max(1,w),16,{f:i===v.loai-1?'#1e88e5':'#90caf9',m:'none'})+K.chu(X+106+w,255+i*26,so(E,1),{a:'start',c:11})});return s},
 so:v=>{const [ten,P,h]=DEN[v.loai-1],E=P*v.gio*30/1000;return [['Công suất',P+' W'],['Điện năng 30 ngày',so(E,2)+' kW·h'],['Phần có ích (ánh sáng)',so(E*h,2)+' kW·h'],['Phần hao phí (nhiệt)',so(E*(1-h),2)+' kW·h'],['Hiệu suất',so(h*100,1)+' %']]}});

/* 11) Bài 52 – Chuyển động nhìn thấy của Mặt Trời, bóng của cọc */
const PHI=rad(21);const mt=h=>{const H=rad(15*(h-12));return {e:-Math.sin(H),n:-Math.cos(H)*Math.sin(PHI),z:Math.cos(H)*Math.cos(PHI)}};
S.them({id:'vl67_bongnang',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 52',ten:'Mặt Trời mọc – lặn và bóng của cọc',mota:'Kéo thanh giờ hoặc bấm Chạy (ngày xuân phân, ở Hà Nội). Do Trái Đất tự quay từ tây sang đông, ta thấy Mặt Trời mọc ở đằng đông, lặn ở đằng tây. Bóng cọc luôn ngược phía Mặt Trời: buổi sáng bóng ngả về tây và dài, buổi trưa ngắn nhất, chiều ngả về đông.',kt:[620,370],hoatHinh:true,
 tham:{gio:{min:6,max:18,buoc:0.25,mac:8,ten:'Giờ trong ngày',dv:'h'}},
 buoc:(v,st,dt)=>{v.gio+=dt*1.5;if(v.gio>18)v.gio=6;v.gio=Math.round(v.gio*1000)/1000},
 ve:(v,st,t,K)=>{const m=mt(v.gio);let s='';/* bầu trời */const cx=160,cy=230,R=130;s+=K.hcn(10,40,300,cy-40,{f:'#e1f5fe',m:'none'})+K.hcn(10,cy,300,90,{f:'#c5e1a5',m:'none'})+K.duong(10,cy,310,cy,{w:1.4});
  let arc=[];for(let h=6;h<=18;h+=0.25){const q=mt(h);arc.push([cx-q.e*R,cy-q.z*R])}s+=K.gap(arc,{m:'#ffb300',w:1.2,d:1});
  s+=K.chu(cx-R,cy+32,'ĐÔNG',{c:12,dam:1})+K.chu(cx+R,cy+32,'TÂY',{c:12,dam:1})+K.chu(cx,cy+32,'(nhìn về phía Nam)',{c:11,m:'#455a64'})+K.chu(160,30,'Trên bầu trời',{dam:1});
  const sx=cx-m.e*R,sy=cy-m.z*R;s+=K.tron(sx,sy,14,{f:'#ffeb3b',m:'#f57f17',w:2});
  /* mặt đất nhìn từ trên */const gx=470,gy=200,r=130;s+=K.chu(470,30,'Mặt đất nhìn từ trên xuống',{dam:1})+K.tron(gx,gy,r,{f:'#f1f8e9',m:'#9e9e9e',w:1});
  s+=K.chu(gx,gy-r-6,'B',{dam:1})+K.chu(gx,gy+r+16,'N',{dam:1})+K.chu(gx+r+10,gy+4,'Đ',{dam:1})+K.chu(gx-r-10,gy+4,'T',{dam:1});
  if(m.z>0.02){const k=1/m.z,dx=-m.e*k,dy=-m.n*k,L=Math.hypot(dx,dy),sc=40,Lp=Math.min(L*sc,r-4);s+=K.duong(gx,gy,gx+dx/L*Lp,gy-dy/L*Lp,{m:'#424242',w:6});
   s+=K.mui(gx,gy,gx+m.e/Math.hypot(m.e,m.n)*(r-10)*-(-1),gy-m.n/Math.hypot(m.e,m.n)*(r-10),'#f9a825',1.4)}
  s+=K.tron(gx,gy,5,{f:'#6d4c41',m:'#3e2723'})+K.chu(gx,gy+r+34,'cọc cao 1 m',{c:11,m:'#455a64'});return s},
 so:v=>{const m=mt(v.gio),a=deg(Math.asin(kep(m.z,-1,1)));const L=m.z>0.02?Math.hypot(m.e,m.n)/m.z:Infinity;const hg=Math.floor(v.gio+1e-9),ph=Math.round((v.gio-hg)*60);
  return [['Thời điểm',hg+' giờ '+ph+' phút'],['Độ cao Mặt Trời',so(a,1)+'°'],['Mặt Trời ở phía',v.gio<11.9?'Đông':v.gio>12.1?'Tây':'Nam (giữa trưa)'],['Bóng cọc 1 m dài',isFinite(L)?so(L,2)+' m':'rất dài'],['Bóng ngả về',v.gio<11.9?'Tây':v.gio>12.1?'Đông':'Bắc']]}});

/* 12) Bài 53 – Mặt Trăng và các pha */
const PHA=['Trăng mới (không trăng)','Trăng lưỡi liềm đầu tháng','Trăng bán nguyệt đầu tháng','Trăng khuyết đầu tháng','Trăng tròn','Trăng khuyết cuối tháng','Trăng bán nguyệt cuối tháng','Trăng lưỡi liềm cuối tháng'];
const phaTen=th=>PHA[Math.floor(((th%360)+360+22.5)%360/45)%8];
const trang=(K,cx,cy,R,th)=>{th=((th%360)+360)%360;const c=Math.cos(rad(th)),rx=R*Math.abs(c);let s=K.tron(cx,cy,R,{f:'#37474f',m:'#263238',w:1});if(th<1||th>359)return s;
 let d;if(th<=180){d=`M${cx} ${cy-R} A ${R} ${R} 0 0 1 ${cx} ${cy+R} A ${rx.toFixed(2)} ${R} 0 0 ${th<90?0:1} ${cx} ${cy-R} Z`}else{d=`M${cx} ${cy-R} A ${R} ${R} 0 0 0 ${cx} ${cy+R} A ${rx.toFixed(2)} ${R} 0 0 ${th>270?1:0} ${cx} ${cy-R} Z`}
 return s+`<path d="${d}" fill="#fff59d" stroke="#fbc02d" stroke-width="1"/>`};
S.them({id:'vl67_phatrang',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 53',ten:'Các pha của Mặt Trăng',mota:'Kéo Mặt Trăng trên quỹ đạo, đổi ngày âm lịch hoặc bấm Chạy. Mặt Trăng luôn được Mặt Trời chiếu sáng một nửa; tuỳ vị trí trên quỹ đạo, phần sáng hướng về Trái Đất khác nhau nên ta thấy các hình dạng (pha) khác nhau, lặp lại sau khoảng 29,5 ngày.',kt:[620,380],hoatHinh:true,
 tham:{ngay:{min:1,max:30,buoc:0.5,mac:8,ten:'Ngày âm lịch'}},
 buoc:(v,st,dt)=>{v.ngay+=dt*3;if(v.ngay>30)v.ngay-=29.5;v.ngay=Math.round(v.ngay*1000)/1000},
 ve:(v,st,t,K)=>{const th=(v.ngay-1)/29.53*360,ex=190,ey=200,R=120;let s='';for(let k=0;k<5;k++)s+=K.mui(400,90+k*55,340,90+k*55,'#f9a825',1.4);s+=K.chu(380,70,'Ánh sáng Mặt Trời',{c:11,m:'#f57f17'});
  s+=K.tron(ex,ey,R,{m:'#90a4ae',w:1,d:1})+K.tron(ex,ey,22,{f:'#64b5f6',m:'#0d47a1',w:1.5})+`<path d="M${ex} ${ey-22} A 22 22 0 0 0 ${ex} ${ey+22} Z" fill="#0d47a1" opacity="0.55"/>`+K.chu(ex,ey+40,'Trái Đất',{c:11,dam:1});
  for(let k=0;k<8;k++){const a=k*45,mx=ex+R*Math.cos(rad(a)),my=ey-R*Math.sin(rad(a));s+=K.tron(mx,my,3,{f:'#b0bec5',m:'#b0bec5'})}
  const mx=ex+R*Math.cos(rad(th)),my=ey-R*Math.sin(rad(th));s+=K.tron(mx,my,13,{f:'#455a64',m:'#263238'})+`<path d="M${mx.toFixed(1)} ${(my-13).toFixed(1)} A 13 13 0 0 1 ${mx.toFixed(1)} ${(my+13).toFixed(1)} Z" fill="#fff59d"/>`;
  s+=K.mui(ex+52*Math.cos(rad(th)),ey-52*Math.sin(rad(th)),mx-17*Math.cos(rad(th)),my+17*Math.sin(rad(th)),'#7e57c2',1.2);
  s+=K.chu(ex,40,'Nhìn từ phía trên cực Bắc',{c:12,dam:1});
  s+=K.hcn(430,110,180,200,{f:'#0d1b2a',m:'#0d1b2a',r:10})+trang(K,520,200,60,th)+K.chu(520,100,'Nhìn từ Trái Đất',{c:12,dam:1})+K.chu(520,295,phaTen(th),{c:12,m:'#fff59d',dam:1});return s},
 diem:[{id:'M',vitri:v=>{const th=(v.ngay-1)/29.53*360;return [190+120*Math.cos(rad(th)),200-120*Math.sin(rad(th))]},keo:(v,st,x,y)=>{let a=deg(Math.atan2(200-y,x-190));if(a<0)a+=360;v.ngay=Math.round((1+a/360*29.53)*2)/2}}],
 so:v=>{const th=(v.ngay-1)/29.53*360;return [['Ngày âm lịch',so(v.ngay,1)],['Tuổi trăng',so(v.ngay-1,1)+' ngày'],['Phần sáng nhìn thấy',so((1-Math.cos(rad(th)))/2*100,0)+' %'],['Pha',phaTen(th)]]}});

/* 13) Bài 54 – Hệ Mặt Trời */
const HT=[['Sao Thủy',0.39,0.24,'#9e9e9e',3],['Sao Kim',0.72,0.62,'#ffcc80',4],['Trái Đất',1,1,'#42a5f5',4.5],['Sao Hỏa',1.52,1.88,'#e53935',3.5],['Sao Mộc',5.2,11.86,'#d7a86e',8],['Sao Thổ',9.54,29.46,'#e6c27a',7],['Sao Thiên Vương',19.2,84,'#80deea',5.5],['Sao Hải Vương',30.1,164.8,'#5c6bc0',5.5]];
S.them({id:'vl67_hemt',mon:'Khoa học tự nhiên',lop:[6],bai:'Bài 54',ten:'Hệ Mặt Trời – các hành tinh quay quanh Mặt Trời',mota:'Bấm Chạy, đổi tốc độ tua (năm/giây) và chọn hành tinh. Tám hành tinh chuyển động quanh Mặt Trời; hành tinh càng xa Mặt Trời thì quỹ đạo càng dài và thời gian quay hết một vòng càng lớn. (Khoảng cách trên hình không theo tỉ lệ.)',kt:[620,420],hoatHinh:true,
 tham:{tua:{min:0.2,max:10,buoc:0.2,mac:1,ten:'Tua nhanh',dv:'năm/s'},ht:{min:1,max:8,buoc:1,mac:3,ten:'Hành tinh chọn'}},
 trangthai:()=>({nam:0}),buoc:(v,st,dt)=>{st.nam+=dt*v.tua},
 ve:(v,st,t,K)=>{const cx=215,cy=210,r=a=>18+34*Math.sqrt(a);let s=K.hcn(0,0,620,420,{f:'#0b1026',m:'none'})+K.tron(cx,cy,13,{f:'#ffca28',m:'#ff8f00',w:2});
  HT.forEach((p,i)=>{const R=r(p[1]),a=2*Math.PI*st.nam/p[2]+i*0.7,x=cx+R*Math.cos(a),y=cy-R*Math.sin(a),sel=i===v.ht-1;s+=K.tron(cx,cy,R,{m:sel?'#fff59d':'#37474f',w:sel?1.6:1});s+=K.tron(x,y,p[4],{f:p[3],m:sel?'#fff':p[3],w:sel?2:1});if(i===5)s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="12" ry="3.5" fill="none" stroke="#e6c27a" stroke-width="1.4"/>`;if(sel)s+=K.chu(x,y-p[4]-5,p[0],{c:11,m:'#fff59d',dam:1})});
  s+=K.chu(440,30,'Thứ tự từ Mặt Trời ra:',{c:12,m:'#fff',a:'start',dam:1});HT.forEach((p,i)=>{s+=K.tron(450,52+i*22,5,{f:p[3],m:p[3]})+K.chu(462,56+i*22,(i+1)+'. '+p[0],{c:12,a:'start',m:i===v.ht-1?'#fff59d':'#cfd8dc',dam:i===v.ht-1?1:0})});
  s+=K.chu(440,250,'Đã trôi qua: '+so(st.nam,1)+' năm',{c:13,a:'start',m:'#fff'});return s},
 so:(v,st)=>{const p=HT[v.ht-1];return [['Hành tinh',p[0]],['Khoảng cách tới Mặt Trời',so(p[1],2)+' AU'],['Thời gian quay 1 vòng',so(p[2],2)+' năm'],['Số vòng đã quay',so(st.nam/p[2],2)],['Thời gian đã trôi',so(st.nam,1)+' năm']]}});

/* ================= KHTN 7 ================= */
/* 14) Bài 8 – Tốc độ v = s/t: hai bạn chạy */
S.them({id:'vl67_tocdo',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 8',ten:'Tốc độ chuyển động v = s : t',mota:'Đặt tốc độ hai bạn và quãng đường rồi bấm Chạy. Trong cùng thời gian, bạn có tốc độ lớn hơn đi được quãng đường dài hơn; cùng quãng đường, bạn nhanh hơn cần ít thời gian hơn. v = s : t; 1 m/s = 3,6 km/h.',kt:[620,300],hoatHinh:true,
 tham:{v1:{min:1,max:10,buoc:0.5,mac:8,ten:'Tốc độ bạn A',dv:'m/s'},v2:{min:1,max:10,buoc:0.5,mac:5,ten:'Tốc độ bạn B',dv:'m/s'},s:{min:20,max:100,buoc:10,mac:50,ten:'Quãng đường',dv:'m'}},
 ve:(v,st,t,K)=>{const X0=50,W=520,px=d=>X0+d/v.s*W;let s='';[[90,'#ffcdd2'],[180,'#bbdefb']].forEach(([y,c])=>{s+=K.hcn(X0-10,y-28,W+20,46,{f:c,m:'#90a4ae',w:1})});
  for(let d=0;d<=v.s;d+=10)s+=K.duong(px(d),210,px(d),216,{w:1})+K.chu(px(d),230,String(d),{c:10});s+=K.duong(X0,210,X0+W,210,{w:1})+K.chu(X0+W+18,230,'m',{c:10});
  s+=K.duong(px(v.s),55,px(v.s),205,{m:'#000',w:3,d:1})+K.chu(px(v.s),48,'ĐÍCH',{c:11,dam:1});
  const ng=(x,y,c,ten)=>K.tron(x,y-14,7,{f:c,m:c})+K.duong(x,y-7,x,y+6,{m:c,w:3})+K.duong(x,y+6,x-6,y+14,{m:c,w:2.4})+K.duong(x,y+6,x+6,y+14,{m:c,w:2.4})+K.duong(x,y-3,x+8,y+2,{m:c,w:2.2})+K.chu(x,y-26,ten,{c:11,dam:1,m:c});
  const s1=Math.min(v.s,v.v1*t),s2=Math.min(v.s,v.v2*t);s+=ng(px(s1),90,'#c62828','A')+ng(px(s2),180,'#1565c0','B');
  s+=K.chu(310,270,'t = '+so(t,2)+' s',{c:15,dam:1});return s},
 so:(v,st,t)=>[['Quãng đường A đã chạy',so(Math.min(v.s,v.v1*t),1)+' m'],['Quãng đường B đã chạy',so(Math.min(v.s,v.v2*t),1)+' m'],['A về đích sau t = s : v',so(v.s/v.v1,2)+' s'],['B về đích sau',so(v.s/v.v2,2)+' s'],['v A',so(v.v1,1)+' m/s = '+so(v.v1*3.6,1)+' km/h'],['v B',so(v.v2,1)+' m/s = '+so(v.v2*3.6,1)+' km/h']]});

/* 15) Bài 10 – Đồ thị quãng đường – thời gian của hai xe */
S.them({id:'vl67_dothi',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 10',ten:'Đồ thị quãng đường – thời gian',mota:'Xe 1 xuất phát từ A lúc 0 h, xe 2 xuất phát từ A sau đó t₀ giờ và đuổi theo. Bấm Chạy hoặc kéo điểm trên trục thời gian. Đồ thị s–t của chuyển động đều là đường thẳng; đường càng dốc thì tốc độ càng lớn; giao điểm cho biết thời điểm và vị trí hai xe gặp nhau.',kt:[620,400],hoatHinh:true,
 tham:{v1:{min:20,max:60,buoc:5,mac:40,ten:'Tốc độ xe 1',dv:'km/h'},v2:{min:20,max:80,buoc:5,mac:60,ten:'Tốc độ xe 2',dv:'km/h'},t0:{min:0,max:2,buoc:0.5,mac:1,ten:'Xe 2 đi sau',dv:'h'}},
 trangthai:()=>({tg:0}),buoc:(v,st,dt)=>{st.tg=Math.min(5,st.tg+dt*0.5)},
 ve:(v,st,t,K)=>{const s1=x=>v.v1*x,s2=x=>x<v.t0?0:v.v2*(x-v.t0);const ax=K.truc({x0:0,x1:5,y0:0,y1:250,X:60,Y:90,W:470,H:260,bx:0.5,by:25,tx:' ',ty:' '});let s=ax.s+K.chu(ax.X+ax.W+14,ax.py(0)+4,'t (h)',{a:'start',ng:1,c:12})+K.chu(ax.px(0)+8,ax.Y-2,'s (km)',{a:'start',ng:1,c:12})+K.ham(s1,ax,{m:'#c62828',n:100})+K.ham(s2,ax,{m:'#1565c0',n:200});
  if(v.v2>v.v1){const tg=v.v2*v.t0/(v.v2-v.v1),sg=v.v1*tg;if(tg<=5&&sg<=250)s+=K.tron(ax.px(tg),ax.py(sg),5,{f:'#000'})+K.duong(ax.px(tg),ax.py(sg),ax.px(tg),ax.py(0),{d:1,w:1,m:'#455a64'})+K.duong(ax.px(tg),ax.py(sg),ax.px(0),ax.py(sg),{d:1,w:1,m:'#455a64'})+K.chu(ax.px(tg)+8,ax.py(sg)-8,'gặp nhau',{a:'start',c:11,dam:1})}
  const T=st.tg;s+=K.duong(ax.px(T),ax.py(0),ax.px(T),ax.py(250),{m:'#7e57c2',w:1.2});if(s1(T)<=250)s+=K.tron(ax.px(T),ax.py(s1(T)),5,{f:'#c62828',m:'#c62828'});if(s2(T)<=250)s+=K.tron(ax.px(T),ax.py(s2(T)),5,{f:'#1565c0',m:'#1565c0'});
  /* con đường */const rx=d=>60+Math.min(d,250)/250*470;s+=K.duong(60,40,530,40,{w:8,m:'#b0bec5'})+K.chu(44,45,'A',{dam:1,a:'end'})+K.chu(545,44,'km',{c:10,a:'start'});
  s+=K.hcn(rx(s1(T))-12,26,24,12,{f:'#e53935',m:'#b71c1c',r:3})+K.chu(rx(s1(T)),20,'1',{c:10,dam:1,m:'#c62828'})+K.hcn(rx(s2(T))-12,44,24,12,{f:'#1e88e5',m:'#0d47a1',r:3})+K.chu(rx(s2(T)),70,'2',{c:10,dam:1,m:'#1565c0'});return s},
 diem:[{id:'t',vitri:(v,st)=>[60+st.tg/5*470,350],keo:(v,st,x)=>{st.tg=Math.round(kep((x-60)/470*5,0,5)*10)/10}}],
 so:(v,st)=>{const T=st.tg,a=v.v1*T,b=T<v.t0?0:v.v2*(T-v.t0);let g='không gặp (xe 2 không nhanh hơn)';if(v.v2>v.v1){const tg=v.v2*v.t0/(v.v2-v.v1);g=so(tg,2)+' h, cách A '+so(v.v1*tg,1)+' km'+(tg>5||v.v1*tg>250?' (ngoài khung đồ thị)':'')}
  return [['Thời điểm t',so(T,2)+' h'],['Xe 1 đi được',so(a,1)+' km'],['Xe 2 đi được',so(b,1)+' km'],['Khoảng cách hai xe',so(Math.abs(a-b),1)+' km'],['Gặp nhau lúc',g]]}});

/* 16) Bài 9 – Đo tốc độ bằng cổng quang điện và đồng hồ đo thời gian hiện số */
const cq=v=>{const a=9.8*Math.sin(rad(v.goc)),sA=0.2,sB=0.2+v.AB/100;return {a,tA:Math.sqrt(2*sA/a),tB:Math.sqrt(2*sB/a),sA,sB}};
S.them({id:'vl67_congquang',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 9',ten:'Đo tốc độ bằng cổng quang điện',mota:'Đặt khoảng cách giữa hai cổng quang A, B và độ nghiêng máng, bấm Chạy. Đồng hồ hiện số (chế độ A ↔ B) bắt đầu đếm khi xe chắn cổng A và dừng khi xe chắn cổng B. Tốc độ trung bình của xe trên đoạn AB: v = s : t.',kt:[620,330],hoatHinh:true,
 tham:{AB:{min:20,max:80,buoc:5,mac:50,ten:'Khoảng cách AB',dv:'cm'},goc:{min:2,max:10,buoc:0.5,mac:5,ten:'Độ nghiêng máng',dv:'°'}},
 ve:(v,st,t,K)=>{const q=cq(v),Lm=1.2,sp=Math.min(Lm,0.5*q.a*t*t),pxm=430,al=rad(v.goc),X0=60,Y0=150-0*1;const P=d=>[X0+d*pxm*Math.cos(al),Y0+d*pxm*Math.sin(al)];
  const E=P(Lm+0.07),B0=P(-0.07);let s=K.da([[B0[0],B0[1]],[E[0],E[1]],[E[0],280],[B0[0],280]],{f:'#eceff1',m:'#90a4ae'})+K.duong(B0[0],B0[1],E[0],E[1],{w:4,m:'#5d4037'});
  [[q.sA,'A'],[q.sB,'B']].forEach(([d,n])=>{const p=P(d);s+=K.hcn(p[0]-4,p[1]-62,8,58,{f:'#78909c',m:'#37474f',w:1})+K.duong(p[0],p[1]-58,p[0],p[1]-6,{m:'#e53935',w:1,d:1})+K.chu(p[0],p[1]-68,n,{dam:1,c:14})});
  const c=P(sp),ca=Math.cos(al),sa=Math.sin(al),pt=(u,w)=>[c[0]+u*ca-w*sa,c[1]+u*sa+w*ca];s+=K.da([pt(-24,-4),pt(24,-4),pt(24,-22),pt(-24,-22)],{f:'#43a047',m:'#1b5e20'});const w1=pt(-14,-2),w2=pt(14,-2);s+=K.tron(w1[0],w1[1],4,{f:'#212121'})+K.tron(w2[0],w2[1],4,{f:'#212121'});
  const tt=t<q.tA?0:t<q.tB?t-q.tA:q.tB-q.tA;s+=K.hcn(400,40,190,64,{f:'#263238',m:'#000',r:6})+K.chu(495,62,'ĐỒNG HỒ HIỆN SỐ (A ↔ B)',{c:9,m:'#b0bec5'})+K.chu(495,92,so(tt,3).replace(/^(\d+)$/,'$1,000')+' s',{c:22,m:'#76ff03',dam:1});
  s+=K.chu(495,124,t<q.tA?'chờ xe qua A':t<q.tB?'đang đếm…':'đã dừng ở B',{c:12,m:'#455a64'});return s},
 so:v=>{const q=cq(v),dt=q.tB-q.tA;return [['Quãng đường s = AB',so(v.AB/100,2)+' m'],['Thời gian đồng hồ đo t',so(dt,3)+' s'],['Tốc độ trung bình v = s : t',so(v.AB/100/dt,2)+' m/s']]}});

/* 17) Bài 11 – Tốc độ và an toàn giao thông: quãng đường dừng xe */
const kcAT=kmh=>kmh<60?'giữ khoảng cách phù hợp':kmh<=60?'35 m':kmh<=80?'55 m':kmh<=100?'70 m':'100 m';
const phanh=v=>{const u=v.v/3.6,a=v.mat===1?7:4;return {u,a,dp:u*v.tpu,db:u*u/(2*a)}};
S.them({id:'vl67_antoan',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 11',ten:'Tốc độ và khoảng cách an toàn',mota:'Đổi tốc độ, thời gian phản ứng của người lái và mặt đường, bấm Chạy: xe đi thêm một đoạn trong thời gian phản ứng rồi mới phanh. Tốc độ càng lớn, quãng đường dừng xe càng dài (tăng rất nhanh) – vì vậy phải đi đúng tốc độ và giữ khoảng cách an toàn.',kt:[620,320],hoatHinh:true,
 tham:{v:{min:20,max:120,buoc:5,mac:60,ten:'Tốc độ xe',dv:'km/h'},tpu:{min:0.5,max:2,buoc:0.1,mac:1,ten:'Thời gian phản ứng',dv:'s'},mat:{min:1,max:2,buoc:1,mac:1,ten:'Mặt đường (1 khô, 2 ướt)'}},
 ve:(v,st,t,K)=>{const p=phanh(v),tot=p.dp+p.db,X0=40,sc=540/220,px=d=>X0+Math.min(d,220)*sc;let x;if(t<v.tpu)x=p.u*t;else{const tb=Math.min(t-v.tpu,p.u/p.a);x=p.dp+p.u*tb-0.5*p.a*tb*tb}
  let s=K.hcn(0,110,620,70,{f:v.mat===1?'#9e9e9e':'#607d8b',m:'none'});for(let k=0;k<20;k++)s+=K.hcn(k*34,143,18,4,{f:'#fff',m:'none'});
  s+=K.hcn(px(0),190,px(p.dp)-px(0),14,{f:'#ffb74d',m:'none'})+K.hcn(px(p.dp),190,px(tot)-px(p.dp),14,{f:'#e53935',m:'none'});
  s+=K.chu(px(p.dp/2),222,'phản ứng '+so(p.dp,1)+' m',{c:11,m:'#e65100'})+K.chu(Math.min(px(p.dp+p.db/2),560),240,'phanh '+so(p.db,1)+' m',{c:11,m:'#c62828'});
  for(let d=0;d<=220;d+=20)s+=K.duong(px(d),260,px(d),266,{w:1})+K.chu(px(d),280,String(d),{c:10});s+=K.duong(X0,260,px(220),260,{w:1})+K.chu(600,280,'m',{c:10});
  const cx=px(x);s+=K.hcn(cx-40,118,40,20,{f:'#1e88e5',m:'#0d47a1',r:5})+K.tron(cx-30,140,5,{f:'#212121'})+K.tron(cx-10,140,5,{f:'#212121'});
  if(tot>220)s+=K.chu(600,100,'→ dừng ở '+so(tot,0)+' m',{c:12,a:'end',m:'#c62828',dam:1});
  s+=K.chu(310,30,t<v.tpu?'Người lái đang phản ứng – xe chưa phanh':x<tot-0.01?'Đang phanh…':'Xe đã dừng hẳn',{c:15,dam:1,m:t<v.tpu?'#e65100':'#c62828'});
  s+=K.chu(310,60,'Khoảng cách an toàn tối thiểu (quy định): '+kcAT(v.v),{c:13,m:'#2e7d32'});return s},
 so:v=>{const p=phanh(v);return [['Tốc độ',so(v.v)+' km/h = '+so(p.u,2)+' m/s'],['QĐ phản ứng = v·t',so(p.dp,1)+' m'],['QĐ phanh',so(p.db,1)+' m'],['QĐ dừng xe',so(p.dp+p.db,1)+' m']]}});

/* 18) Bài 12 – Sóng âm: dao động của lớp không khí, lớp nén – lớp dãn */
const MT=[['Không khí',340],['Nước',1500],['Thép',6100]];
S.them({id:'vl67_songam',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 12',ten:'Sóng âm truyền trong môi trường',mota:'Bấm Chạy: màng loa dao động làm các lớp phần tử môi trường bị nén, dãn liên tiếp, tạo thành sóng âm lan truyền ra xa (hình chiếu chậm). Đổi môi trường: âm truyền trong chất rắn nhanh hơn chất lỏng, chất lỏng nhanh hơn chất khí; âm không truyền được trong chân không.',kt:[620,320],hoatHinh:true,
 tham:{mt:{min:1,max:3,buoc:1,mac:1,ten:'Môi trường'},d:{min:100,max:2000,buoc:100,mac:1000,ten:'Quãng đường',dv:'m'}},
 ve:(v,st,t,K)=>{const vv=MT[v.mt-1][1],lam=110*vv/340,f=0.8,w=2*Math.PI*f,k=2*Math.PI/lam,front=lam*f*t,A=7,X0=90;let s=K.chu(330,28,'Môi trường: '+MT[v.mt-1][0]+' – v ≈ '+vv+' m/s',{c:15,dam:1});
  const u0=A*Math.sin(w*t);s+=K.da([[30,120],[60,100],[60,240],[30,220]],{f:'#455a64',m:'#263238'})+K.duong(70+u0,95,70+u0,245,{w:4,m:'#c62828'})+K.chu(50,270,'Loa',{c:12,dam:1});
  const col=['#90a4ae','#4fc3f7','#78909c'][v.mt-1];for(let i=0;i<70;i++){const x0=X0+i*7.4,ph=w*t-k*(x0-X0),u=(x0-X0)<=front?A*Math.sin(ph):0;for(let j=0;j<12;j++)s+=K.tron(x0+u,105+j*12,2.1,{f:col,m:col,w:0.5})}
  if(front>lam){const xc0=X0+(((w*t)/k)%lam);for(let xc=xc0;xc<Math.min(600,X0+front);xc+=lam){s+=K.chu(xc,262,'nén',{c:11,m:'#1565c0',dam:1});if(xc+lam/2<Math.min(600,X0+front))s+=K.chu(xc+lam/2,262,'dãn',{c:11,m:'#e65100',dam:1})}}
  if(front<520)s+=K.duong(X0+front,96,X0+front,250,{m:'#7e57c2',w:1,d:1})+K.chu(X0+front+4,92,'sóng tới đây',{c:10,a:'start',m:'#7e57c2'});return s},
 so:v=>{const vv=MT[v.mt-1][1];return [['Tốc độ âm trong '+MT[v.mt-1][0].toLowerCase(),vv+' m/s'],['Thời gian âm đi '+v.d+' m',so(v.d/vv,3)+' s'],['So với trong không khí','nhanh gấp '+so(vv/340,1)+' lần']]}});

/* 19) Bài 13 – Độ cao (tần số) và độ to (biên độ) trên dao động kí */
S.them({id:'vl67_daodongki',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 13',ten:'Dao động kí: độ cao và độ to của âm',mota:'Đổi tần số và biên độ dao động của nguồn âm, quan sát đồ thị trên màn hình dao động kí (mỗi ô ngang 1 ms). Tần số càng lớn (sóng sít nhau) âm càng cao (bổng); biên độ càng lớn (sóng cao) âm càng to.',kt:[620,360],hoatHinh:true,
 tham:{f:{min:100,max:1000,buoc:50,mac:300,ten:'Tần số',dv:'Hz'},A:{min:0.5,max:3.5,buoc:0.5,mac:2,ten:'Biên độ',dv:'ô'}},
 ve:(v,st,t,K)=>{const X=60,Y=40,ow=48,oh=34,nx=10,ny=8;let s=K.hcn(X-10,Y-10,ow*nx+20,oh*ny+20,{f:'#1b2631',m:'#000',r:8});
  for(let i=0;i<=nx;i++)s+=K.duong(X+i*ow,Y,X+i*ow,Y+oh*ny,{m:'#2e4d3b',w:i===5?1.2:0.6});for(let j=0;j<=ny;j++)s+=K.duong(X,Y+j*oh,X+nx*ow,Y+j*oh,{m:'#2e4d3b',w:j===4?1.2:0.6});
  const ph=2*Math.PI*0.5*t;let p=[];for(let k=0;k<=600;k++){const tm=k/600*10/1000,y=v.A*Math.sin(2*Math.PI*v.f*tm-ph);p.push([X+k/600*nx*ow,Y+oh*4-y*oh])}s+=K.gap(p,{m:'#76ff03',w:2});
  s+=K.chu(X+nx*ow/2,Y+oh*ny+32,'1 ô ngang = 1 ms; cả màn hình = 10 ms',{c:12,m:'#455a64'});return s},
 so:v=>{const n=v.f*0.01;return [['Số dao động trên màn (10 ms)',so(n,1)],['Tần số f',v.f+' Hz'],['Chu kì T = 1 : f',so(1000/v.f,2)+' ms'],['Độ cao',v.f<250?'âm trầm':v.f<600?'âm trung bình':'âm cao (bổng)'],['Độ to',v.A<=1?'âm nhỏ':v.A<=2.5?'âm vừa':'âm to']]}});

/* 20) Bài 14 – Phản xạ âm, tiếng vang */
S.them({id:'vl67_tiengvang',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 14',ten:'Phản xạ âm và tiếng vang',mota:'Kéo bức tường (hoặc thanh trượt) đổi khoảng cách, bấm Chạy để thấy âm phát ra, gặp tường và phản xạ trở lại (hình chiếu chậm 50 lần). Ta nghe được tiếng vang khi âm phản xạ đến tai chậm hơn âm trực tiếp ít nhất 1/15 giây, tức khoảng cách tới vật cản ≥ khoảng 11,3 m.',kt:[620,320],hoatHinh:true,
 tham:{d:{min:2,max:40,buoc:0.5,mac:17,ten:'Khoảng cách tới tường',dv:'m'}},
 ve:(v,st,t,K)=>{const X0=50,sc=13,wx=X0+v.d*sc,cy=170,vc=340/50;const Tc=2*v.d/vc+0.8,ta=t%Tc,r=vc*ta;let s=K.hcn(wx,70,22,220,{f:'#bcaaa4',m:'#5d4037'});for(let y=76;y<290;y+=16)s+=K.duong(wx,y,wx+22,y,{w:0.8,m:'#5d4037'});
  s+=K.tron(X0-12,cy-30,10,{f:'#ffcc80',m:'#e65100'})+K.duong(X0-12,cy-20,X0-12,cy+20,{w:3,m:'#e65100'})+K.duong(X0-12,cy+20,X0-22,cy+44,{w:3,m:'#e65100'})+K.duong(X0-12,cy+20,X0-2,cy+44,{w:3,m:'#e65100'});
  const arc=(cx,R,trai,c)=>{let p=[];for(let a=-55;a<=55;a+=5){const x=trai?cx-R*Math.cos(rad(a)):cx+R*Math.cos(rad(a)),y=cy-R*Math.sin(rad(a));if(x<=wx&&x>=X0-30&&y>40&&y<300)p.push([x,y])}return p.length>1?KK.gap(p,{m:c,w:3}):''};
  if(r<=v.d)s+=arc(X0,r*sc,false,'#1e88e5');else if(r<=2*v.d)s+=arc(X0+2*v.d*sc,r*sc,true,'#e53935');
  s+=K.duong(X0,300,wx,300,{w:1})+K.duong(X0,294,X0,306,{w:1})+K.duong(wx,294,wx,306,{w:1})+K.chu((X0+wx)/2,316,'d = '+so(v.d,1)+' m',{c:12,dam:1});
  const tv=2*v.d/340;s+=K.chu(330,30,tv>=1/15-1e-9?'Nghe được tiếng vang':'Không nghe rõ tiếng vang (âm phản xạ lẫn với âm phát ra)',{c:14,dam:1,m:tv>=1/15-1e-9?'#2e7d32':'#c62828'});
  s+=K.chu(330,52,'Xanh: âm đi tới tường – Đỏ: âm phản xạ',{c:11,m:'#455a64'});return s},
 diem:[{id:'tuong',vitri:v=>[50+v.d*13+11,100],keo:(v,st,x)=>{v.d=Math.round(kep((x-61)/13,2,40)*2)/2}}],
 so:v=>{const tv=2*v.d/340;return [['Quãng đường âm đi và về 2d',so(2*v.d,1)+' m'],['Thời gian t = 2d : 340',so(tv,3)+' s'],['So với 1/15 s ≈ 0,067 s',tv>=1/15-1e-9?'lớn hơn → có tiếng vang':'nhỏ hơn → không có tiếng vang'],['d tối thiểu = 340 : 30',so(340/30,1)+' m']]}});

/* 21) Bài 15 – Tia sáng, vùng tối và vùng nửa tối */
const vt=v=>{const k=80/v.xv,Dn=v.nguon,Dv=v.vat;return {k,toi:Dv*k-Dn*(k-1),nua:Dv*k+Dn*(k-1)}};
S.them({id:'vl67_vungtoi',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 15',ten:'Vùng tối và vùng nửa tối',mota:'Đổi kích thước nguồn sáng, kích thước vật cản và vị trí vật cản. Nguồn sáng nhỏ (gần như điểm) chỉ tạo vùng tối; nguồn sáng rộng tạo vùng tối (không nhận ánh sáng) và vùng nửa tối (nhận một phần ánh sáng) sau vật cản.',kt:[620,420],
 tham:{nguon:{min:0,max:8,buoc:0.5,mac:4,ten:'Đường kính nguồn',dv:'cm'},vat:{min:2,max:12,buoc:0.5,mac:8,ten:'Đường kính vật cản',dv:'cm'},xv:{min:15,max:60,buoc:1,mac:30,ten:'Nguồn → vật cản',dv:'cm'}},
 ve:(v,st,t,K)=>{const sc=6,X0=55,cy=210,xs=X0+80*sc,xo=X0+v.xv*sc,Y=c=>cy-c*sc,r=vt(v);let s='';const a=v.nguon/2,b=v.vat/2;
  const proj=(ys,yo)=>ys+(yo-ys)*80/v.xv;const cl=y=>kep(y,-34,34);
  /* vùng nửa tối và vùng tối giữa vật và màn */const pu=[proj(a,b),proj(-a,b)],pd=[proj(a,-b),proj(-a,-b)];
  s+=K.da([[xo,Y(b)],[xs,Y(cl(Math.max(pu[0],pu[1])))],[xs,Y(cl(Math.min(pd[0],pd[1])))],[xo,Y(-b)]],{f:'#cfd8dc',m:'none'});
  if(r.toi>1e-6)s+=K.da([[xo,Y(b)],[xs,Y(cl(Math.min(pu[0],pu[1])))],[xs,Y(cl(Math.max(pd[0],pd[1])))],[xo,Y(-b)]],{f:'#455a64',m:'none'});
  else if(a>b){const xg=X0+Math.min(80,v.xv*a/(a-b))*sc;s+=K.da([[xo,Y(b)],[xg,cy],[xo,Y(-b)]],{f:'#455a64',m:'none'})}
  /* tia biên */[[a,b],[-a,b],[a,-b],[-a,-b]].forEach(([ys,yo])=>{const ye=proj(ys,yo),xe=Math.abs(ye)>34?X0+(v.xv+(34*Math.sign(ye)-yo)/(yo-ys)*v.xv)*sc:xs;s+=K.duong(X0,Y(ys),xe,Y(cl(ye)),{m:'#f9a825',w:1.2})});
  s+=K.hcn(xs,Y(34),8,68*sc,{f:'#fff',m:'#5d4037',w:1.6})+K.chu(xs+12,cy+4,'Màn',{c:12,dam:1,a:'start'});
  s+=K.hcn(xo-3,Y(b),6,2*b*sc,{f:'#5d4037',m:'#3e2723'})+K.chu(xo,Y(b)-8,'Vật cản',{c:11,dam:1});
  s+=a>0?K.hcn(X0-6,Y(a),12,Math.max(2,2*a*sc),{f:'#ffeb3b',m:'#f57f17',r:4}):K.tron(X0,cy,4,{f:'#ffeb3b',m:'#f57f17'});s+=K.chu(X0,Y(Math.max(a,2))-10,a>0?'Nguồn rộng':'Nguồn điểm',{c:11,dam:1});
  s+=K.chu(310,24,r.toi>1e-6?(a>0?'Có vùng tối và vùng nửa tối trên màn':'Chỉ có vùng tối (nguồn điểm)'):'Không còn vùng tối – chỉ có vùng nửa tối',{c:14,dam:1});return s},
 so:v=>{const r=vt(v);return [['Bề rộng vùng tối trên màn',r.toi>1e-6?so(r.toi,1)+' cm':'0 (không có)'],r.toi>1e-6?['Bề rộng mỗi dải nửa tối',so((r.nua-r.toi)/2,1)+' cm']:['Vùng nửa tối','phủ cả bóng (không có vùng tối)'],['Toàn bộ bóng (tối + nửa tối)',so(r.nua,1)+' cm']]}});

/* 22) Bài 16 – Định luật phản xạ ánh sáng */
S.them({id:'vl67_phanxa',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 16',ten:'Định luật phản xạ ánh sáng',mota:'Kéo nguồn sáng S để đổi góc tới i. Tia phản xạ nằm trong mặt phẳng tới; góc phản xạ i′ luôn bằng góc tới i (đều đo với pháp tuyến IN tại điểm tới).',kt:[600,360],
 tham:{i:{min:0,max:85,buoc:1,mac:40,ten:'Góc tới i',dv:'°'}},
 ve:(v,st,t,K)=>{const I=[300,290],R=200,a=rad(v.i);const Sx=I[0]-R*Math.sin(a),Sy=I[1]-R*Math.cos(a),Rx=I[0]+R*Math.sin(a),Ry=I[1]-R*Math.cos(a);let s=K.hcn(60,290,480,10,{f:'#b3e5fc',m:'#0277bd'});for(let x=64;x<540;x+=12)s+=K.duong(x,300,x-8,312,{w:1,m:'#0277bd'});
  s+=K.duong(I[0],I[1],I[0],40,{d:1,m:'#455a64',w:1.2})+K.chu(I[0]+8,48,'N',{a:'start',dam:1,ng:1});
  s+=K.mui(Sx,Sy,(Sx+I[0])/2,(Sy+I[1])/2,'#e53935',2)+K.duong((Sx+I[0])/2,(Sy+I[1])/2,I[0],I[1],{m:'#e53935',w:2})+K.duong(I[0],I[1],(I[0]+Rx)/2,(I[1]+Ry)/2,{m:'#e53935',w:2})+K.mui((I[0]+Rx)/2,(I[1]+Ry)/2,Rx,Ry,'#e53935',2);
  if(v.i>0){s+=cung(I[0],I[1],50,90,90+v.i,{m:'#1565c0',w:1.6})+cung(I[0],I[1],58,90-v.i,90,{m:'#2e7d32',w:1.6});const ma=rad(90+v.i/2),mb=rad(90-v.i/2);s+=K.chu(I[0]+72*Math.cos(ma),I[1]-72*Math.sin(ma)+4,'i',{c:15,m:'#1565c0',dam:1,ng:1})+K.chu(I[0]+78*Math.cos(mb),I[1]-78*Math.sin(mb)+4,'i′',{c:15,m:'#2e7d32',dam:1,ng:1})}
  s+=K.tron(Sx,Sy,6,{f:'#ffeb3b',m:'#f57f17'})+K.chu(Sx-10,Sy-8,'S',{a:'end',dam:1,ng:1})+K.chu(Rx+8,Ry-6,'R',{a:'start',dam:1,ng:1})+K.chu(I[0],I[1]+30,'I',{dam:1,ng:1})+K.chu(470,280,'Gương phẳng',{c:12,m:'#0277bd'});return s},
 diem:[{id:'S',vitri:v=>[300-200*Math.sin(rad(v.i)),290-200*Math.cos(rad(v.i))],keo:(v,st,x,y)=>{v.i=Math.round(kep(deg(Math.atan2(300-x,290-y)),0,85))}}],
 so:v=>[['Góc tới i',v.i+'°'],['Góc phản xạ i′',v.i+'°'],['Góc giữa tia tới và mặt gương',(90-v.i)+'°'],['Góc giữa tia tới và tia phản xạ',2*v.i+'°']]});

/* 23) Bài 17 – Ảnh của vật qua gương phẳng */
S.them({id:'vl67_guong',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 17',ten:'Ảnh của vật qua gương phẳng',mota:'Kéo đầu A, chân B của vật và vị trí mắt. Ảnh A′B′ là ảnh ảo, đối xứng với vật qua gương: lớn bằng vật, khoảng cách từ ảnh đến gương bằng khoảng cách từ vật đến gương. Tia phản xạ vào mắt có đường kéo dài đi qua ảnh.',kt:[620,400],
 trangthai:()=>({A:[200,150],B:[170,300],E:[120,360]}),
 ve:(v,st,t,K)=>{const M=330,y1=40,y2=380,dx=p=>[2*M-p[0],p[1]],A=st.A,B=st.B,A2=dx(A),B2=dx(B),E=st.E;let s=K.hcn(M,y1,8,y2-y1,{f:'#b3e5fc',m:'#0277bd'});for(let y=y1+4;y<y2;y+=12)s+=K.duong(M+8,y,M+16,y-8,{w:1,m:'#0277bd'});
  s+=K.mui(B[0],B[1],A[0],A[1],'#c62828',3)+K.chu(A[0]-10,A[1]-6,'A',{a:'end',dam:1,ng:1})+K.chu(B[0]-10,B[1]+4,'B',{a:'end',dam:1,ng:1});
  const ao=`<line x1="${B2[0].toFixed(1)}" y1="${B2[1].toFixed(1)}" x2="${A2[0].toFixed(1)}" y2="${A2[1].toFixed(1)}" stroke="#c62828" stroke-width="2.4" stroke-dasharray="6 4"/>`;s+=ao+K.chu(A2[0]+10,A2[1]-6,'A′',{a:'start',dam:1,ng:1})+K.chu(B2[0]+10,B2[1]+4,'B′',{a:'start',dam:1,ng:1});
  s+=K.duong(A[0],A[1],A2[0],A2[1],{m:'#bdbdbd',w:1,d:1})+K.duong(B[0],B[1],B2[0],B2[1],{m:'#bdbdbd',w:1,d:1});
  [[A,A2,'#ef6c00'],[B,B2,'#2e7d32']].forEach(([P,P2,c])=>{if(E[0]>=M-2)return;const k=(M-E[0])/(P2[0]-E[0]),Iy=E[1]+(P2[1]-E[1])*k;if(Iy<y1||Iy>y2)return;s+=K.mui(P[0],P[1],(P[0]+M)/2,(P[1]+Iy)/2,c,1.4)+K.duong((P[0]+M)/2,(P[1]+Iy)/2,M,Iy,{m:c,w:1.4})+K.mui(M,Iy,(M+E[0])/2,(Iy+E[1])/2,c,1.4)+K.duong((M+E[0])/2,(Iy+E[1])/2,E[0],E[1],{m:c,w:1.4})+K.duong(M,Iy,P2[0],P2[1],{m:c,w:1.2,d:1})});
  s+=`<ellipse cx="${E[0]}" cy="${E[1]}" rx="14" ry="8" fill="#fff" stroke="#000" stroke-width="1.5"/>`+K.tron(E[0]+4,E[1],4,{f:'#000'})+K.chu(E[0],E[1]+24,'Mắt',{c:11,dam:1});
  s+=K.chu(170,24,'Vật thật',{c:12,dam:1})+K.chu(490,24,'Ảnh ảo (sau gương)',{c:12,dam:1});return s},
 diem:[{id:'A',vitri:(v,st)=>st.A,keo:(v,st,x,y)=>{st.A=[kep(x,30,310),kep(y,40,380)]}},{id:'B',vitri:(v,st)=>st.B,keo:(v,st,x,y)=>{st.B=[kep(x,30,310),kep(y,40,380)]}},{id:'E',vitri:(v,st)=>st.E,keo:(v,st,x,y)=>{st.E=[kep(x,30,300),kep(y,40,385)]}}],
 so:(v,st)=>{const M=330,cs=0.25,ab=Math.hypot(st.A[0]-st.B[0],st.A[1]-st.B[1])*cs;return [['A cách gương',so((M-st.A[0])*cs,1)+' cm'],['A′ cách gương',so((M-st.A[0])*cs,1)+' cm'],['B cách gương = B′ cách gương',so((M-st.B[0])*cs,1)+' cm'],['Độ dài AB',so(ab,1)+' cm'],['Độ dài A′B′',so(ab,1)+' cm']]}});

/* 24) Bài 18–19 – Nam châm, từ trường, đường sức từ, la bàn */
const Bnc=(x,y,c)=>{let bx=0,by=0;[[c.N,1],[c.S,-1]].forEach(([p,q])=>{const dx=x-p[0],dy=y-p[1],r2=dx*dx+dy*dy+30,r3=r2*Math.sqrt(r2);bx+=q*dx/r3;by+=q*dy/r3});return [bx,by]};
const ncCuc=v=>{const a=rad(v.goc),L=70,cx=250,cy=210;return {cx,cy,a,N:[cx+L*Math.cos(a),cy-L*Math.sin(a)],S:[cx-L*Math.cos(a),cy+L*Math.sin(a)]}};
const kim=(K,x,y,bx,by,r)=>{const l=Math.hypot(bx,by)||1,ux=bx/l,uy=by/l;return K.da([[x+ux*r,y+uy*r],[x-uy*r*0.25,y+ux*r*0.25],[x+uy*r*0.25,y-ux*r*0.25]],{f:'#e53935',m:'#b71c1c',w:0.6})+K.da([[x-ux*r,y-uy*r],[x-uy*r*0.25,y+ux*r*0.25],[x+uy*r*0.25,y-ux*r*0.25]],{f:'#1e88e5',m:'#0d47a1',w:0.6})};
S.them({id:'vl67_namcham',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 19',ten:'Từ trường của nam châm thẳng – đường sức từ',mota:'Xoay nam châm và kéo la bàn đi quanh. Kim nam châm nhỏ đặt trong từ trường định hướng theo đường sức từ; ngoài thanh nam châm, đường sức từ đi ra từ cực Bắc (N) và đi vào cực Nam (S). Chỗ đường sức dày thì từ trường mạnh.',kt:[620,420],
 tham:{goc:{min:0,max:180,buoc:15,mac:0,ten:'Góc xoay nam châm',dv:'°'}},trangthai:()=>({c:[470,120]}),
 ve:(v,st,t,K)=>{const c=ncCuc(v);let s='';const step=4;
  for(let k=0;k<14;k++){const a0=2*Math.PI*k/14;let x=c.N[0]+10*Math.cos(a0),y=c.N[1]+10*Math.sin(a0),p=[[x,y]],mid=null;for(let n=0;n<500;n++){const b=Bnc(x,y,c),l=Math.hypot(b[0],b[1]);if(!l)break;x+=step*b[0]/l;y+=step*b[1]/l;p.push([x,y]);if(n===60)mid=[x,y,b];if(Math.hypot(x-c.S[0],y-c.S[1])<9||x<-60||x>680||y<-60||y>480)break}
   s+=KK.gap(p,{m:'#9575cd',w:1.1});if(mid){const l=Math.hypot(mid[2][0],mid[2][1]);s+=K.mui(mid[0]-mid[2][0]/l*6,mid[1]-mid[2][1]/l*6,mid[0]+mid[2][0]/l*4,mid[1]+mid[2][1]/l*4,'#7e57c2',1)}}
  const ca=Math.cos(c.a),sa=Math.sin(c.a),pt=(u,w)=>[c.cx+u*ca+w*sa,c.cy-u*sa+w*ca];s+=K.da([pt(0,-14),pt(80,-14),pt(80,14),pt(0,14)],{f:'#e53935',m:'#000'})+K.da([pt(-80,-14),pt(0,-14),pt(0,14),pt(-80,14)],{f:'#1e88e5',m:'#000'});
  const tn=pt(58,0),ts=pt(-58,0);s+=K.chu(tn[0],tn[1]+5,'N',{c:15,m:'#fff',dam:1})+K.chu(ts[0],ts[1]+5,'S',{c:15,m:'#fff',dam:1});
  for(let gx=40;gx<=600;gx+=56)for(let gy=40;gy<=400;gy+=56){const u=(gx-c.cx)*ca-(gy-c.cy)*-sa,w=(gx-c.cx)*sa+(gy-c.cy)*ca;if(Math.abs(u)<100&&Math.abs(w)<34)continue;const b=Bnc(gx,gy,c);s+=kim(K,gx,gy,b[0],b[1],9)}
  const b=Bnc(st.c[0],st.c[1],c);s+=K.tron(st.c[0],st.c[1],26,{f:'#fffde7',m:'#795548',w:2.4})+kim(K,st.c[0],st.c[1],b[0],b[1],21);return s},
 diem:[{id:'laban',vitri:(v,st)=>st.c,keo:(v,st,x,y)=>{st.c=[kep(x,30,590),kep(y,30,390)]}}],
 so:(v,st)=>{const c=ncCuc(v),b=Bnc(st.c[0],st.c[1],c),a=deg(Math.atan2(-b[1],b[0])),b0=Bnc(c.cx,c.cy-200,c),l=Math.hypot(b[0],b[1])/Math.hypot(b0[0],b0[1]);return [['Cực Bắc kim la bàn chỉ hướng',so((a+360)%360,0)+'° (so với chiều ngang sang phải)'],['Khoảng cách la bàn – cực N (thanh dài 8 cm)',so(Math.hypot(st.c[0]-c.N[0],st.c[1]-c.N[1])/20,1)+' cm'],['Từ trường mạnh gấp (so với điểm cách tâm nam châm 10 cm)',so(l,1)+' lần']]}});

/* 25) Bài 20 – Nam châm điện */
S.them({id:'vl67_namchamdien',mon:'Khoa học tự nhiên',lop:[7],bai:'Bài 20',ten:'Nam châm điện',mota:'Đổi số vòng dây, số pin và bấm "Đổi chiều dòng điện". Ống dây có lõi sắt khi có dòng điện chạy qua trở thành nam châm điện: hút được ghim sắt; tăng số vòng dây hoặc tăng dòng điện thì nam châm điện mạnh hơn; đổi chiều dòng điện thì đổi tên hai cực (xem kim la bàn).',kt:[620,380],
 tham:{n:{min:50,max:300,buoc:50,mac:100,ten:'Số vòng dây'},pin:{min:0,max:4,buoc:1,mac:2,ten:'Số pin 1,5 V'}},trangthai:()=>({dao:false}),
 nut:[{ten:'Đổi chiều dòng điện',lam:(v,st)=>{st.dao=!st.dao}}],
 ve:(v,st,t,K)=>{const I=v.pin*1.5/3,ghim=Math.min(12,Math.round(v.n*I/50)),x1=140,x2=420,cy=150;let s=K.hcn(x1-30,cy-14,x2-x1+90,28,{f:'#9e9e9e',m:'#424242',r:4})+K.da([[x2+60,cy-14],[x2+76,cy],[x2+60,cy+14]],{f:'#9e9e9e',m:'#424242'});
  const nv=Math.round(v.n/12.5);const lui=st.dao;for(let k=0;k<nv;k++){const x=x1+k*(x2-x1)/nv;s+=`<ellipse cx="${(x+3).toFixed(1)}" cy="${cy}" rx="4" ry="22" fill="none" stroke="#bf360c" stroke-width="1.8"/>`}
  if(I>0)for(let k=0;k<4;k++){const x=x1+20+k*(x2-x1-40)/3;s+=lui?K.mui(x+10,cy+16,x+10,cy-16,'#d50000',1.6):K.mui(x+10,cy-16,x+10,cy+16,'#d50000',1.6)}
  /* dây nối, pin */s+=K.gap([[x1,cy+22],[x1,300],[250,300]],{m:'#bf360c',w:2})+K.gap([[x2,cy+22],[x2,300],[330,300]],{m:'#bf360c',w:2});
  for(let k=0;k<Math.max(1,v.pin);k++){const bx=250+k*20;s+=K.hcn(bx,288,18,24,{f:v.pin?'#ffd54f':'#eeeeee',m:'#5d4037',w:1})}s+=K.chu(290,335,v.pin?(v.pin+' pin – I = '+so(I,2)+' A'):'Không có pin (I = 0)',{c:12});
  const pl=lui?'+':'−',pr=lui?'−':'+';s+=K.chu(240,296,pl,{c:14,dam:1,a:'end'})+K.chu(340,296,pr,{c:14,dam:1,a:'start'});
  const phaiN=I>0&&!lui;if(I>0){s+=K.chu(x1-40,cy+5,phaiN?'S':'N',{c:16,dam:1,m:phaiN?'#1e88e5':'#e53935'})+K.chu(x2+90,cy-20,phaiN?'N':'S',{c:16,dam:1,m:phaiN?'#e53935':'#1e88e5'})}
  for(let k=0;k<ghim;k++){const gx=x2+40+(k%4)*10,gy=cy+16+Math.floor(k/4)*20;s+=`<path d="M${gx} ${gy} l0 16 q0 4 4 4 q4 0 4 -4 l0 -12" fill="none" stroke="#607d8b" stroke-width="1.6"/>`}
  if(ghim<12)s+=K.chu(510,318,'ghim chưa bị hút',{c:11,m:'#607d8b'});for(let k=ghim;k<12;k++){const gx=470+(k%6)*14,gy=330+Math.floor(k/6)*14;s+=`<path d="M${gx} ${gy} l12 0" fill="none" stroke="#90a4ae" stroke-width="2"/>`}
  /* la bàn bên phải */const lx=560,ly=150;s+=K.tron(lx,ly,24,{f:'#fffde7',m:'#795548',w:2});if(I>0)s+=kim(K,lx,ly,phaiN?1:-1,0,18);else s+=kim(K,lx,ly,0,-1,18);
  s+=K.chu(lx,ly+40,'La bàn',{c:11,dam:1});return s},
 so:(v,st)=>{const I=v.pin*1.5/3;return [['Cường độ dòng điện (R = 3 Ω)',so(I,2)+' A'],['Số vòng dây',String(v.n)],['Số ghim bị hút',String(Math.min(12,Math.round(v.n*I/50)))],['Đầu nhọn của lõi sắt là cực',I>0?(st.dao?'Nam (S)':'Bắc (N)'):'không có từ tính']]}});
})();
;
/* TLGV_SIM – nhóm vl8: KHTN 8 phần Vật lí (Kết nối tri thức) – khối lượng riêng, áp suất, áp suất chất lỏng – khí quyển, lực đẩy Archimedes, moment lực, đòn bẩy, nhiễm điện, dòng điện – mạch điện, ampe kế – vôn kế, nội năng, truyền nhiệt, sự nở vì nhiệt */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM,KK=S.K;
const so=(x,d)=>KK.so(x,d==null?2:d);
/* số có nhóm nghìn (dấu cách) kiểu SGK: 103 360 */
const nh=(x,d)=>{let s=so(x,d);const neg=s[0]==='−';if(neg)s=s.slice(1);let [a,b]=s.split(',');if(a.length>4)a=a.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (neg?'−':'')+a+(b?','+b:'')};
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const rad=d=>d*Math.PI/180;
const R=(K,x,y,w,h,o)=>K.hcn(x,y,Math.max(0,w),Math.max(0,h),o);
const gt=(cx,cy,ang,inner)=>`<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${ang.toFixed(1)})">${inner}</g>`;
const op=(a,inner)=>`<g opacity="${(+a).toFixed(2)}">${inner}</g>`;
const mix=(c1,c2,f)=>{f=cl(f,0,1);const a=[1,3,5].map(i=>parseInt(c1.slice(i,i+2),16)),b=[1,3,5].map(i=>parseInt(c2.slice(i,i+2),16));return 'rgb('+a.map((x,i)=>Math.round(x+(b[i]-x)*f)).join(',')+')'};
/* ngọn lửa đèn cồn */
const lua=(K,x,y,s,on)=>{s=s||1;let r=K.hcn(x-18*s,y+10*s,36*s,26*s,{f:'#e3f2fd',m:'#546e7a',r:6})+K.hcn(x-4*s,y+2*s,8*s,9*s,{f:'#90a4ae',m:'#546e7a'});
 if(on)r+=`<path d="M${x} ${y-30*s} C ${x+12*s} ${y-14*s} ${x+9*s} ${y+2*s} ${x} ${y+2*s} C ${x-9*s} ${y+2*s} ${x-12*s} ${y-14*s} ${x} ${y-30*s} Z" fill="#ff9800" stroke="#e65100" stroke-width="1"/><path d="M${x} ${y-16*s} C ${x+5*s} ${y-8*s} ${x+4*s} ${y+1*s} ${x} ${y+1*s} C ${x-4*s} ${y+1*s} ${x-5*s} ${y-8*s} ${x} ${y-16*s} Z" fill="#fff176"/>`;return r};
/* bóng đèn sợi đốt (sáng theo mức 0..1) */
const den=(K,x,y,muc,r)=>{r=r||16;let s='';if(muc>0.01)s+=K.tron(x,y,r+6+10*muc,{f:'rgba(255,235,59,'+(0.25+0.4*muc).toFixed(2)+')',m:'none'});s+=K.tron(x,y,r,{f:muc>0.01?mix('#fffde7','#ffee58',muc):'#eceff1',m:'#455a64',w:1.6});
 s+=K.gap([[x-r*0.45,y+r*0.6],[x-r*0.3,y-r*0.2],[x-r*0.1,y+r*0.1],[x+r*0.1,y-r*0.2],[x+r*0.3,y+r*0.1],[x+r*0.45,y+r*0.6]],{m:muc>0.01?'#f57f17':'#78909c',w:1.4});return s};
/* kí hiệu đèn trên sơ đồ */
const kdDen=(K,x,y,muc)=>{let s='';if(muc>0.01)s+=K.tron(x,y,22,{f:'rgba(255,235,59,'+(0.3+0.4*muc).toFixed(2)+')',m:'none'});return s+K.tron(x,y,12,{f:'#fff',w:2})+K.duong(x-8.5,y-8.5,x+8.5,y+8.5,{w:2})+K.duong(x-8.5,y+8.5,x+8.5,y-8.5,{w:2})};
/* kí hiệu nguồn (pin) nằm ngang: cực + bên trái (vạch dài) */
const kdPin=(K,x,y,tr,an)=>R(K,x-10,y-16,20,32,{f:'#fff',m:'#fff'})+K.duong(x-4,y-14,x-4,y+14,{w:2})+K.duong(x+4,y-7,x+4,y+7,{w:5})+(an?'':K.chu(x-12,y-16,tr?'−':'+',{c:13,dam:1})+K.chu(x+12,y-16,tr?'+':'−',{c:13,dam:1}));
/* kí hiệu công tắc (ngang) */
const kdK=(K,x,y,dong)=>R(K,x-20,y-14,40,20,{f:'#fff',m:'#fff'})+K.tron(x-16,y,3,{f:'#000'})+K.tron(x+16,y,3,{f:'#000'})+(dong?K.duong(x-16,y,x+16,y,{w:2.2}):K.duong(x-16,y,x+12,y-15,{w:2.2}));
/* đồng hồ kim */
const dongho=(K,cx,cy,r,val,max,nho,lon,kh,dv,mau)=>{let s=K.tron(cx,cy,r+6,{f:'#eceff1',m:'#455a64',w:2})+`<path d="M${(cx-r*0.95).toFixed(1)} ${(cy+r*0.15).toFixed(1)} A ${r*0.95} ${r*0.95} 0 0 1 ${(cx+r*0.95).toFixed(1)} ${(cy+r*0.15).toFixed(1)}" fill="#fff" stroke="none"/>`;
 const a0=rad(-160),a1=rad(-20),ang=f=>a0+(a1-a0)*f,n=Math.round(max/nho);for(let i=0;i<=n;i++){const a=ang(i/n),L=(Math.abs(i*nho/lon-Math.round(i*nho/lon))<1e-6)?r*0.16:r*0.08;s+=K.duong(cx+r*0.62*Math.cos(a),cy+r*0.62*Math.sin(a),cx+(r*0.62+L)*Math.cos(a),cy+(r*0.62+L)*Math.sin(a),{w:1})}
 for(let q=0;q<=max+1e-9;q+=lon){const a=ang(q/max);s+=K.chu(cx+r*0.88*Math.cos(a),cy+r*0.88*Math.sin(a)+4,so(q,2),{c:10})}
 const a=ang(cl(val/max,-0.02,1.03));s+=K.chu(cx,cy+r*0.45,kh,{c:20,dam:1,m:mau||'#c62828'})+K.chu(cx,cy+r*0.72,dv,{c:10,m:'#555'})+K.duong(cx,cy,cx+r*0.74*Math.cos(a),cy+r*0.74*Math.sin(a),{m:'#c62828',w:2})+K.tron(cx,cy,4,{f:'#263238'});return s};
/* nhiệt kế đứng */
const nhietke=(K,x,y0,y1,T,Tmin,Tmax,buoc)=>{let s=R(K,x-6,y0,12,y1-y0,{f:'#fff',m:'#607d8b',r:6})+K.tron(x,y1+8,10,{f:'#e53935',m:'#607d8b'});const py=T2=>y1-(cl(T2,Tmin,Tmax)-Tmin)/(Tmax-Tmin)*(y1-y0-6);s+=R(K,x-3,py(T),6,y1+4-py(T),{f:'#e53935',m:'none'});
 for(let q=Tmin;q<=Tmax+1e-9;q+=buoc){s+=K.duong(x+6,py(q),x+11,py(q),{w:1})+K.chu(x+13,py(q)+4,so(q,0),{c:9,a:'start'})}return s};

/* ===================== Bài 13 – Khối lượng riêng: vật chìm trong bình chia độ ===================== */
const CL13=[['Nhôm',2.7,'#b0bec5'],['Sắt',7.8,'#607d8b'],['Đồng',8.9,'#d4883a'],['Chì',11.3,'#546e7a'],['Thủy tinh',2.5,'#b2dfdb']];
S.them({id:'vl8_klr_binhchia',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 13',ten:'Khối lượng riêng – đo bằng cân và bình chia độ',
 mota:'Chọn chất và thể tích vật, bấm Chạy để thả vật chìm vào bình chia độ. Thể tích vật V = V₂ − V₁; khối lượng m đọc trên cân. Khối lượng riêng D = m : V không đổi với cùng một chất, khác nhau với các chất khác nhau.',kt:[620,400],hoatHinh:true,
 tham:{c:{min:1,max:5,buoc:1,mac:1,ten:'Chất (1–5)'},V:{min:10,max:60,buoc:5,mac:30,ten:'Thể tích vật',dv:'cm³'}},
 trangthai:()=>({p:0}),buoc:(v,st,dt)=>{st.p=Math.min(1,st.p+dt*0.5)},
 nut:[{ten:'Lấy vật ra',lam:(v,st)=>{st.p=0}},{ten:'Thả hẳn vào bình',lam:(v,st)=>{st.p=1}}],
 ve:(v,st,t,K)=>{const c=CL13[v.c-1],m=c[1]*v.V,sd=7.5*Math.cbrt(v.V),X0=360,X1=440,YB=370,k=1.1,y1=YB-k*100;
  const bot=60+st.p*(YB-60),fr=cl((bot-y1)/sd,0,1),Vn=100+v.V*fr,yw=YB-k*Vn;let s='';
  /* cân điện tử */
  s+=R(K,50,300,190,60,{f:'#cfd8dc',m:'#455a64',r:8})+R(K,40,288,210,12,{f:'#90a4ae',m:'#455a64',r:4})+R(K,90,318,110,30,{f:'#1b5e20',m:'#263238',r:4})+K.chu(145,339,so(m,1)+' g',{c:16,dam:1,m:'#b9f6ca'})+K.chu(145,382,'Cân: m = '+so(m,1)+' g',{c:13});
  s+=R(K,145-sd/2,288-sd,sd,sd,{f:c[2],m:'#263238',w:1.2})+K.chu(145,280-sd,c[0]+' (đã cân trước)',{c:12,m:'#37474f'});
  /* bình chia độ */
  s+=R(K,X0+1,yw,X1-X0-2,YB-yw,{f:'rgba(100,181,246,.45)',m:'none'})+K.duong(X0+1,yw,X1-1,yw,{m:'#1e88e5',w:1.5});
  s+=K.duong(X0,YB-k*250,X0,YB,{w:2})+K.duong(X1,YB-k*250,X1,YB,{w:2})+K.duong(X0-15,YB,X1+15,YB,{w:3});
  for(let q=0;q<=250;q+=10){const y=YB-k*q,L=q%50===0?14:7;s+=K.duong(X0,y,X0+L,y,{w:1});if(q%50===0&&q)s+=K.chu(X0-6,y+4,q,{c:11,a:'end'})}
  s+=K.chu(X0-6,YB-k*250-10,'cm³',{c:11,a:'end'});
  /* vật + dây */
  const xm=(X0+X1)/2;s+=K.duong(xm,20,xm,bot-sd,{m:'#795548',w:1})+R(K,xm-sd/2,bot-sd,sd,sd,{f:c[2],m:'#263238',w:1.2});
  s+=K.duong(X1+4,y1,X1+60,y1,{m:'#1565c0',d:1,w:1})+K.chu(X1+64,y1+4,'V₁ = 100 cm³',{a:'start',c:12,m:'#1565c0'});
  if(fr>0)s+=K.duong(X1+4,yw,X1+60,yw,{m:'#c62828',d:1,w:1})+K.chu(X1+64,yw-2,'V₂ = '+so(Vn,1)+' cm³',{a:'start',c:12,m:'#c62828'});
  s+=K.chu(310,24,'D = m : V',{c:18,dam:1});return s},
 diem:[],
 so:(v,st)=>{const c=CL13[v.c-1],m=c[1]*v.V,sd=7.5*Math.cbrt(v.V),bot=60+st.p*310,fr=cl((bot-(370-110))/sd,0,1),V2=100+v.V*fr,dV=V2-100;
  return [['Chất',c[0]],['m',so(m,1)+' g'],['V₁',nh(100)+' cm³'],['V₂',so(V2,1)+' cm³'],['V = V₂ − V₁',so(dV,1)+' cm³'],['D = m : V',fr>=1?so(m/dV,2)+' g/cm³':'(chờ vật chìm hẳn)'],['D (kg/m³)',fr>=1?nh(m/dV*1000,0)+' kg/m³':'–']]}});

/* ===================== Bài 14 – Thực hành: bình tràn ===================== */
S.them({id:'vl8_klr_binhtran',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 14',ten:'Thực hành: đo khối lượng riêng hòn đá bằng bình tràn',
 mota:'Hòn đá to không bỏ lọt bình chia độ: thả vào bình tràn (đầy nước đến vòi), nước tràn sang ống đong có thể tích bằng thể tích hòn đá. Bấm Chạy, đọc V trên ống đong, m trên cân rồi tính D = m : V.',kt:[620,400],hoatHinh:true,
 tham:{V:{min:20,max:180,buoc:5,mac:80,ten:'Thể tích đá',dv:'cm³'},D:{min:2,max:3.2,buoc:0.1,mac:2.6,ten:'D của đá',dv:'g/cm³'}},
 trangthai:()=>({p:0}),buoc:(v,st,dt)=>{st.p=Math.min(1,st.p+dt*0.4)},
 ve:(v,st,t,K)=>{const m=v.D*v.V,r=9*Math.cbrt(v.V),X0=130,X1=270,YB=370,yw=170,bot=20+2*r+st.p*(YB-20-2*r),fr=cl((bot-yw)/(2*r*0.85),0,1),Vt=v.V*fr;let s='';
  /* bình tràn */
  s+=R(K,X0+1,yw,X1-X0-2,YB-yw,{f:'rgba(100,181,246,.45)',m:'none'})+K.gap([[X0,110],[X0,YB],[X1,YB],[X1,yw-2],[X1+50,yw+12]],{w:2.2})+K.gap([[X1,yw-14],[X1,110]],{w:2.2})+K.duong(X1,yw-14,X1+50,yw,{w:2.2});
  s+=K.duong(X0+1,yw,X1-1,yw,{m:'#1e88e5'})+K.chu((X0+X1)/2,YB+20,'Bình tràn',{c:12});
  /* dòng nước tràn */
  const chay=st.p>0&&fr>0&&fr<1;if(chay)for(let k=0;k<6;k++){const yy=yw+12+((t*120+k*25)%150);s+=K.tron(X1+52,yy,2.5,{f:'#64b5f6',m:'none'})}
  /* ống đong */
  const O0=300,O1=350,k=1.0,yo=YB-k*Vt;s+=R(K,O0+1,yo,O1-O0-2,YB-yo,{f:'rgba(100,181,246,.45)',m:'none'})+K.duong(O0,YB-200*k,O0,YB,{w:2})+K.duong(O1,YB-200*k,O1,YB,{w:2})+K.duong(O0-12,YB,O1+12,YB,{w:3});
  for(let q=0;q<=200;q+=10){const y=YB-k*q;s+=K.duong(O1,y,O1-(q%50?6:12),y,{w:1});if(q%50===0&&q)s+=K.chu(O1+6,y+4,q,{c:11,a:'start'})}s+=K.chu(O1+6,YB-200*k-8,'cm³',{c:11,a:'start'})+K.chu(325,YB+20,'Ống đong',{c:12});
  /* hòn đá (đa giác bất kì) */
  const cx=(X0+X1)/2,cy=bot-r*0.9,pts=[];for(let i=0;i<9;i++){const a=i/9*2*Math.PI,rr=r*(0.82+0.18*Math.sin(i*2.7+1));pts.push([cx+rr*1.1*Math.cos(a),cy+rr*0.9*Math.sin(a)])}
  s+=K.duong(cx,15,cx,cy-r*0.8,{m:'#795548',w:1})+K.da(pts,{f:'#8d6e63',m:'#3e2723'});
  /* cân */
  s+=R(K,440,300,150,55,{f:'#cfd8dc',m:'#455a64',r:8})+R(K,465,315,100,28,{f:'#1b5e20',m:'#263238',r:4})+K.chu(515,335,so(m,1)+' g',{c:15,dam:1,m:'#b9f6ca'})+K.chu(515,380,'Cân hòn đá: m = '+so(m,1)+' g',{c:12});
  s+=K.chu(515,60,'D = m : V',{c:18,dam:1})+K.chu(515,90,'V = thể tích nước tràn ra',{c:12});return s},
 so:(v,st)=>{const m=v.D*v.V,r=9*Math.cbrt(v.V),bot=20+2*r+st.p*(350-2*r),fr=cl((bot-170)/(2*r*0.85),0,1),Vt=v.V*fr;
  return [['m (cân)',so(m,1)+' g'],['V nước tràn',so(Vt,1)+' cm³'],['D = m : V',fr>=1?so(m/Vt,2)+' g/cm³':'(chờ đá chìm hẳn)'],['D (kg/m³)',fr>=1?nh(m/Vt*1000,0)+' kg/m³':'–']]}});

/* ===================== Bài 15 – Áp suất trên một bề mặt ===================== */
const MAT15=[{w:20,h:5,s:'20 cm × 10 cm',S:200},{w:20,h:10,s:'20 cm × 5 cm',S:100},{w:10,h:20,s:'10 cm × 5 cm',S:50}];
S.them({id:'vl8_apsuat',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 15',ten:'Áp suất trên một bề mặt p = F : S',
 mota:'Đặt 1–3 viên gạch (mỗi viên 2 kg, kích thước 20 × 10 × 5 cm) lên đệm mút; bấm "Đổi mặt đặt". Áp lực càng lớn và diện tích bị ép càng nhỏ thì áp suất càng lớn, đệm lún càng sâu: p = F : S (Pa = N/m²).',kt:[620,400],
 tham:{n:{min:1,max:3,buoc:1,mac:1,ten:'Số viên gạch'}},trangthai:()=>({mat:0}),
 nut:[{ten:'Đổi mặt đặt',lam:(v,st)=>{st.mat=(st.mat+1)%3}}],
 ve:(v,st,t,K)=>{const M=MAT15[st.mat],F=20*v.n,S=M.S/1e4,p=F/S,lun=p/12000*36,sc=3.8,w=M.w*sc,h=M.h*sc,x=310-w/2,yt=300+lun;let s='';
  s+=`<path d="M40 300 L${(x-14).toFixed(1)} 300 Q ${(x-2).toFixed(1)} 300 ${x.toFixed(1)} ${yt.toFixed(1)} L${(x+w).toFixed(1)} ${yt.toFixed(1)} Q ${(x+w+2).toFixed(1)} 300 ${(x+w+14).toFixed(1)} 300 L580 300 L580 380 L40 380 Z" fill="#ffe082" stroke="#ff8f00" stroke-width="1.5"/>`;
  s+=K.chu(80,370,'Đệm mút',{c:12,a:'start',m:'#e65100'});
  for(let i=0;i<v.n;i++)s+=R(K,x,yt-h*(i+1),w,h,{f:'#d84315',m:'#4e342e',w:1.4});
  const top=yt-h*v.n;s+=K.mui(310,top-70,310,top-6,'#1565c0',3)+K.chu(322,top-40,'F = '+F+' N',{a:'start',c:14,dam:1,m:'#1565c0'});
  s+=K.duong(x,yt+4,x+w,yt+4,{m:'#c62828',w:3})+K.chu(310,yt+22,'S = '+M.s+' = '+M.S+' cm²',{c:12,m:'#c62828'});
  if(lun>3)s+=K.duong(x+w+24,300,x+w+24,yt,{m:'#6a1b9a',w:1})+K.chu(x+w+30,(300+yt)/2+4,'độ lún',{a:'start',c:11,m:'#6a1b9a'});
  s+=K.chu(310,26,'p = F : S = '+F+' : '+so(S,3)+' = '+nh(p,0)+' Pa',{c:16,dam:1});return s},
 so:(v,st)=>{const M=MAT15[st.mat],F=20*v.n,S=M.S/1e4;return [['Áp lực F = P',F+' N'],['Diện tích bị ép S',so(S,3)+' m²'],['Áp suất p = F : S',nh(F/S,0)+' Pa'],['Mặt đặt',M.s]]}});

/* ===================== Bài 16 – Áp suất chất lỏng (đầu dò) ===================== */
const LONG16=[['Xăng',7000,'#fff59d'],['Dầu hỏa',8000,'#ffe0b2'],['Nước',10000,'#90caf9'],['Nước biển',10300,'#80cbc4']];
const HUONG16=['xuống dưới','sang ngang','lên trên','sang ngang (phía kia)'];
S.them({id:'vl8_apsuat_cl',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 16',ten:'Áp suất chất lỏng theo độ sâu p = d·h',
 mota:'Kéo đầu dò lên xuống, đổi chất lỏng và bấm "Xoay đầu dò". Áp suất chất lỏng tăng theo độ sâu h và trọng lượng riêng d: p = d·h; tại cùng một độ sâu, chất lỏng gây áp suất như nhau theo mọi phương. (Công thức p = d·h là kiến thức mở rộng; SGK KNTT 8 nêu định tính.)',kt:[620,400],
 tham:{c:{min:1,max:4,buoc:1,mac:3,ten:'Chất lỏng (1–4)'},h:{min:0,max:1.4,buoc:0.05,mac:0.5,ten:'Độ sâu h',dv:'m'}},trangthai:()=>({hu:0}),
 nut:[{ten:'Xoay đầu dò',lam:(v,st)=>{st.hu=(st.hu+1)%4}}],
 ve:(v,st,t,K)=>{const L=LONG16[v.c-1],Y0=90,k=200,yp=Y0+v.h*k,X=230,p=L[1]*v.h;let s='';
  s+=R(K,60,Y0,280,300,{f:L[2],m:'none'})+K.gap([[60,50],[60,392],[340,392],[340,50]],{w:3})+K.duong(60,Y0,340,Y0,{m:'#1565c0'});
  for(let q=0;q<=1.4+1e-9;q+=0.2){const y=Y0+q*k;s+=K.duong(60,y,72,y,{w:1})+K.chu(56,y+4,so(q,1),{c:10,a:'end'})}s+=K.chu(56,Y0-12,'h (m)',{c:10,a:'end'});
  s+=K.chu(70,Y0+20,L[0],{a:'start',c:13,dam:1})+K.chu(70,Y0+38,'d = '+nh(L[1])+' N/m³',{a:'start',c:12});
  /* ống dẫn */
  s+=K.gap([[X,yp],[X,36],[460,36],[460,118]],{m:'#455a64',w:3});
  /* đầu dò hướng */
  const ang=[0,-90,180,90][st.hu];s+=gt(X,yp,ang,`<polygon points="-14,14 14,14 6,-2 -6,-2" fill="#cfd8dc" stroke="#263238" stroke-width="1.4"/><line x1="-14" y1="14" x2="14" y2="14" stroke="#c62828" stroke-width="3"/>`);
  s+=K.duong(X+18,yp,X+38,yp,{m:'#c62828',d:1,w:1})+K.chu(X+42,yp+4,'h = '+so(v.h,2)+' m',{a:'start',c:12,m:'#c62828'});
  /* áp kế chữ U */
  const dh=cl(p/14420*130,0,130),UL=460,UR=530,ym=250;  s+=`<path d="M${UL-6} 120 L${UL-6} 300 A 41 41 0 0 0 ${UR+6} 300 L${UR+6} 120" fill="none" stroke="#263238" stroke-width="2"/><path d="M${UL+6} 120 L${UL+6} 300 A 29 29 0 0 0 ${UR-6} 300 L${UR-6} 120" fill="none" stroke="#263238" stroke-width="2"/>`;
  s+=`<path d="M${UL} ${(ym+dh/2).toFixed(1)} L${UL} 300 A 35 35 0 0 0 ${UR} 300 L${UR} ${(ym-dh/2).toFixed(1)}" fill="none" stroke="#ef5350" stroke-width="11"/>`;
  s+=K.duong(UL+10,ym+dh/2,UR+20,ym+dh/2,{m:'#6a1b9a',d:1,w:1})+K.duong(UR+8,ym-dh/2,UR+20,ym-dh/2,{m:'#6a1b9a',d:1,w:1});if(dh>8)s+=K.mui(UR+16,ym+dh/2,UR+16,ym-dh/2+2,'#6a1b9a',1.2);
  s+=K.chu(495,370,'Áp kế chữ U',{c:12,dam:1})+K.chu(495,390,'Màng hướng '+HUONG16[st.hu],{c:11,m:'#37474f'});
  s+=K.chu(310,26,'p = d·h = '+nh(L[1])+' · '+so(v.h,2)+' = '+nh(p,0)+' Pa',{c:15,dam:1});return s},
 diem:[{id:'dd',vitri:(v,st)=>[230,90+v.h*200],keo:(v,st,x,y)=>{v.h=cl((y-90)/200,0,1.4)}}],
 so:(v,st)=>{const L=LONG16[v.c-1];return [['Chất lỏng',L[0]],['d',nh(L[1])+' N/m³'],['h',so(v.h,2)+' m'],['p = d·h',nh(L[1]*v.h,0)+' Pa'],['Hướng màng',HUONG16[st.hu]]]}});

/* ===================== Bài 16 – Bình thông nhau ===================== */
S.them({id:'vl8_binhthongnhau',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 16',ten:'Bình thông nhau (mở rộng)',
 mota:'Bấm nút đổ nước vào một nhánh, bấm Chạy để nước chảy qua ống nối. Khi chất lỏng đứng yên, mực chất lỏng ở các nhánh của bình thông nhau cao bằng nhau (dù tiết diện các nhánh khác nhau).',kt:[600,400],hoatHinh:true,
 tham:{sr:{min:10,max:40,buoc:5,mac:15,ten:'Tiết diện nhánh phải',dv:'cm²'}},
 trangthai:()=>({hL:16,hR:6}),
 buoc:(v,st,dt)=>{const SL=40,SR=v.sr;for(let i=0;i<5;i++){const h=dt/5,Q=45*(st.hL-st.hR);st.hL-=Q*h/SL;st.hR+=Q*h/SR}},
 nut:[{ten:'Đổ 160 cm³ vào nhánh trái',lam:(v,st)=>{st.hL=Math.min(26,st.hL+4)}},{ten:'Đổ 80 cm³ vào nhánh phải',lam:(v,st)=>{st.hR=Math.min(26,st.hR+80/v.sr)}}],
 ve:(v,st,t,K)=>{const k=10,YB=350,wL=150,wR=150*v.sr/40,xL=100,xR=400-wR/2,yt=YB-27*k;let s='';
  const yl=YB-st.hL*k,yr=YB-st.hR*k,col='rgba(66,165,245,.55)';
  s+=R(K,xL,yl,wL,YB-yl,{f:col,m:'none'})+R(K,xR,yr,wR,YB-yr,{f:col,m:'none'})+R(K,xL+wL-1,YB-24,xR-xL-wL+2,24,{f:col,m:'none'});
  s+=K.gap([[xL,yt],[xL,YB],[xR+wR,YB],[xR+wR,yt]],{w:2.5})+K.gap([[xL+wL,yt],[xL+wL,YB-24],[xR,YB-24],[xR,yt]],{w:2.5});
  for(let q=0;q<=26;q+=2){const y=YB-q*k;s+=K.duong(xL,y,xL+(q%10?6:12),y,{w:1});if(q%10===0)s+=K.chu(xL-5,y+4,q,{c:10,a:'end'})}s+=K.chu(xL-5,yt-6,'cm',{c:10,a:'end'});
  s+=K.duong(xL-30,yl,xR+wR+20,yl,{m:'#1565c0',d:1,w:1})+K.chu(xL+wL/2,yl-6,'h₁ = '+so(st.hL,1)+' cm',{c:12,m:'#1565c0',dam:1});
  s+=K.duong(xR-20,yr,xR+wR+20,yr,{m:'#c62828',d:1,w:1})+K.chu(xR+wR+24,yr+4,'h₂ = '+so(st.hR,1)+' cm',{a:'start',c:12,m:'#c62828',dam:1});
  s+=K.chu(xL+wL/2,YB+20,'Nhánh trái (40 cm²)',{c:12})+K.chu(xR+wR/2,YB+38,'Nhánh phải ('+v.sr+' cm²)',{c:12});
  const dh=Math.abs(st.hL-st.hR);s+=K.chu(300,24,dh<0.05?'Đứng yên: mực nước hai nhánh ngang nhau':'Nước đang chảy từ nhánh '+(st.hL>st.hR?'trái sang phải':'phải sang trái'),{c:15,dam:1,m:dh<0.05?'#2e7d32':'#e65100'});return s},
 so:(v,st)=>[['h₁ (trái)',so(st.hL,2)+' cm'],['h₂ (phải)',so(st.hR,2)+' cm'],['Chênh lệch',so(Math.abs(st.hL-st.hR),2)+' cm'],['p đáy trái = d·h₁',nh(10000*st.hL/100,0)+' Pa'],['p đáy phải = d·h₂',nh(10000*st.hR/100,0)+' Pa']]});

/* ===================== Bài 16 – Máy nén thủy lực ===================== */
S.them({id:'vl8_maynen',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 16',ten:'Máy nén thủy lực F : f = S : s',
 mota:'Đổi lực f, tiết diện pit-tông nhỏ s và lớn S; bấm Chạy để ấn pit-tông nhỏ. Áp suất f : s được chất lỏng truyền nguyên vẹn sang pit-tông lớn nên F = f·S : s – lực được khuếch đại S : s lần, còn quãng đường đi được giảm S : s lần.',kt:[620,400],hoatHinh:true,
 tham:{f:{min:10,max:200,buoc:10,mac:50,ten:'Lực f',dv:'N'},s:{min:1,max:10,buoc:1,mac:2,ten:'Tiết diện s',dv:'cm²'},S:{min:50,max:500,buoc:10,mac:200,ten:'Tiết diện S',dv:'cm²'}},
 trangthai:()=>({x:0}),buoc:(v,st,dt)=>{st.x=Math.min(12,st.x+dt*4)},
 ve:(v,st,t,K)=>{const ws=10*Math.sqrt(v.s)+6,wS=9.5*Math.sqrt(v.S),xs=130,xS=420,YB=340,dx=st.x*10,dX=dx*v.s/v.S,ys=150+dx,yS=230-dX,F=v.f*v.S/v.s;let s='';const oil='#ffcc80';
  s+=R(K,xs-ws/2,ys,ws,YB-ys,{f:oil,m:'none'})+R(K,xS-wS/2,yS,wS,YB-yS,{f:oil,m:'none'})+R(K,xs-ws/2,YB-20,xS-xs+ws/2+wS/2,40,{f:oil,m:'none'})+R(K,xs-ws/2,YB-20,ws,40,{f:oil,m:'none'});
  s+=K.gap([[xs-ws/2,90],[xs-ws/2,YB+20],[xS+wS/2,YB+20],[xS+wS/2,120]],{w:2.5})+K.gap([[xs+ws/2,90],[xs+ws/2,YB-20],[xS-wS/2,YB-20],[xS-wS/2,120]],{w:2.5});
  s+=R(K,xs-ws/2+2,ys-14,ws-4,14,{f:'#78909c',m:'#263238'})+R(K,xs-3,ys-70,6,56,{f:'#90a4ae',m:'#263238',w:1})+K.mui(xs,ys-120,xs,ys-74,'#1565c0',3)+K.chu(xs-ws/2-8,ys-100,'f = '+v.f+' N',{a:'end',c:13,dam:1,m:'#1565c0'});
  s+=R(K,xS-wS/2+2,yS-16,wS-4,16,{f:'#78909c',m:'#263238'});
  /* ô tô trên pit-tông lớn */
  const cy=yS-16;s+=R(K,xS-60,cy-34,120,22,{f:'#ef5350',m:'#b71c1c',r:6})+R(K,xS-35,cy-52,70,20,{f:'#e57373',m:'#b71c1c',r:6})+K.tron(xS-35,cy-8,9,{f:'#263238'})+K.tron(xS+35,cy-8,9,{f:'#263238'});
  s+=K.mui(xS,cy-56,xS,cy-110,'#2e7d32',3)+K.chu(xS,cy-118,'F = '+nh(F,0)+' N',{c:13,dam:1,m:'#2e7d32'});
  s+=K.chu(xs,YB+40,'s = '+v.s+' cm²',{c:12})+K.chu(xS,YB+40,'S = '+v.S+' cm²',{c:12});
  s+=K.chu(310,24,'p = f : s = '+nh(v.f/(v.s*1e-4),0)+' Pa  →  F = p·S = '+nh(F,0)+' N',{c:14,dam:1});return s},
 so:(v,st)=>{const F=v.f*v.S/v.s;return [['p = f : s',nh(v.f/(v.s*1e-4),0)+' Pa'],['F = f·S : s',nh(F,0)+' N'],['F : f = S : s',so(v.S/v.s,2)+' lần'],['Pit-tông nhỏ đi xuống',so(st.x,2)+' cm'],['Pit-tông lớn đi lên',so(st.x*v.s/v.S,3)+' cm']]}});

/* ===================== Bài 16 – Áp suất khí quyển: thí nghiệm Torricelli ===================== */
S.them({id:'vl8_khiquyen',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 16',ten:'Áp suất khí quyển – thí nghiệm Torricelli (mở rộng)',
 mota:'Kéo thanh trượt độ cao nơi làm thí nghiệm và góc nghiêng ống (ống dài 1 m). Áp suất khí quyển bằng áp suất cột thủy ngân thẳng đứng: p = d·h; ở mặt biển h ≈ 760 mm, p ≈ 103 360 Pa. Càng lên cao áp suất khí quyển càng giảm; nghiêng ống thì độ cao thẳng đứng của cột không đổi.',kt:[600,420],
 tham:{z:{min:0,max:3000,buoc:100,mac:0,ten:'Độ cao so với mặt biển',dv:'m'},g:{min:0,max:45,buoc:5,mac:0,ten:'Góc nghiêng ống',dv:'°'}},
 ve:(v,st,t,K)=>{const h=760*Math.exp(-v.z/8400),th=rad(v.g),Lt=1000,k=0.3,ys=360,x0=220,full=h/Math.cos(th)>Lt,l=full?Lt:h/Math.cos(th),hv=l*Math.cos(th);let s='';
  s+=R(K,150,ys,200,40,{f:'#b0bec5',m:'none'})+K.gap([[140,330],[140,402],[360,402],[360,330]],{w:2.5})+K.duong(140,ys,360,ys,{m:'#546e7a'});
  const bx=x0-25*Math.sin(th)*0,by=ys+25,ux=Math.sin(th),uy=-Math.cos(th),tx=x0+ux*Lt*k,ty=ys+uy*Lt*k,cx=x0+ux*l*k,cy=ys+uy*l*k,nx=Math.cos(th)*7,ny=Math.sin(th)*7;
  s+=K.da([[x0-nx,ys-ny],[cx-nx,cy-ny],[cx+nx,cy+ny],[x0+nx,ys+ny]],{f:'#90a4ae',m:'none'})+K.da([[x0-nx,by],[x0-nx,ys-ny],[x0+nx,ys+ny],[x0+nx,by]],{f:'#90a4ae',m:'none'});
  s+=K.gap([[x0-nx,by],[x0-nx,ys-ny],[tx-nx,ty-ny],[tx+nx,ty+ny],[x0+nx,ys+ny],[x0+nx,by]],{w:2});
  if(!full)s+=K.chu(tx,ty-10,'chân không',{c:11,m:'#6a1b9a'});
  /* thước đứng */
  const XR=475;s+=K.duong(XR,ys,XR,ys-900*k,{w:1.5});for(let q=0;q<=900;q+=50){const y=ys-q*k;s+=K.duong(XR,y,XR+(q%100?5:10),y,{w:1});if(q%100===0)s+=K.chu(XR+14,y+4,q,{c:10,a:'start'})}s+=K.chu(XR+14,ys-900*k-10,'mm',{c:10,a:'start'});
  s+=K.duong(cx,cy,XR,ys-hv*k,{m:'#c62828',d:1,w:1})+K.duong(360,ys,XR,ys,{m:'#546e7a',d:1,w:1})+K.mui(XR-12,ys,XR-12,ys-hv*k+2,'#c62828',1.4)+K.chu(XR+46,ys-hv*k/2,'h = '+so(hv,0)+' mm',{a:'start',c:13,dam:1,m:'#c62828'});
  [162,186,302,336].forEach(x=>s+=K.mui(x,ys-38,x,ys-3,'#1e88e5',1.4));s+=K.chu(130,ys-62,'Áp suất khí quyển',{a:'end',c:12,m:'#1565c0'})+K.chu(130,ys-46,'tác dụng lên mặt Hg',{a:'end',c:12,m:'#1565c0'});
  s+=K.chu(300,22,full?'Ống bị thủy ngân lấp đầy (ống quá nghiêng)':'p = d·h = 136 000 · '+so(hv/1000,3)+' = '+nh(136000*hv/1000,0)+' Pa',{c:14,dam:1});return s},
 so:(v)=>{const h=760*Math.exp(-v.z/8400),th=rad(v.g),full=h/Math.cos(th)>1000,l=full?1000:h/Math.cos(th);return [['Độ cao',nh(v.z)+' m'],['Cột thủy ngân thẳng đứng h',so(h,0)+' mmHg'],['p₀ = d·h',nh(136000*h/1000,0)+' Pa'],['Chiều dài cột trong ống',so(l,0)+' mm'],['Độ cao thẳng đứng',so(l*Math.cos(th),0)+' mm']]}});

/* ===================== Bài 17 – Lực đẩy Archimedes: lực kế ===================== */
const VAT17=[['Nhôm',2700,'#b0bec5'],['Sắt',7800,'#607d8b']],LONG17=[['Dầu',8000,'#ffe0b2'],['Nước',10000,'#90caf9'],['Nước muối',11000,'#80cbc4']];
S.them({id:'vl8_archimedes',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 17',ten:'Lực đẩy Archimedes F_A = d·V',
 mota:'Kéo vật (hoặc thanh trượt) để nhúng dần vào chất lỏng. Số chỉ lực kế giảm: chất lỏng tác dụng lực đẩy hướng lên F_A = P − F = d·V, với V là thể tích phần vật chìm, d là trọng lượng riêng của chất lỏng.',kt:[620,420],
 tham:{V:{min:50,max:300,buoc:10,mac:200,ten:'Thể tích vật',dv:'cm³'},c:{min:1,max:2,buoc:1,mac:1,ten:'Vật: 1 nhôm, 2 sắt'},l:{min:1,max:3,buoc:1,mac:2,ten:'Chất lỏng (1–3)'},ch:{min:0,max:100,buoc:5,mac:0,ten:'Phần chìm',dv:'%'}},
 ve:(v,st,t,K)=>{const Vt=VAT17[v.c-1],L=LONG17[v.l-1],V=v.V*1e-6,P=Vt[1]*10*V,FA=L[1]*V*v.ch/100,F=P-FA,hp=v.V*0.3,wp=56,BX0=200,BX1=440,YB=410,Y0=300,rise=v.V*v.ch/100*0.3*wp/(BX1-BX0),yl=Y0-rise;
  const bot=yl+hp*v.ch/100,top=bot-hp,X=320;let s='';
  s+=R(K,BX0+1,yl,BX1-BX0-2,YB-yl,{f:L[2],m:'none'})+K.gap([[BX0,230],[BX0,YB],[BX1,YB],[BX1,230]],{w:2.5})+K.duong(BX0+1,yl,BX1-1,yl,{m:'#1565c0'})+K.chu(BX1+6,yl+4,L[0],{a:'start',c:12,m:'#1565c0'});
  s+=R(K,X-wp/2,top,wp,hp,{f:Vt[2],m:'#263238'})+K.chu(X,top+hp/2+4,Vt[0],{c:11,m:'#fff',dam:1});
  /* lực kế: vỏ + kim chỉ + móc */
  const hook=top-8,ptr=hook-100,ct=ptr-10-3*F;s+=K.duong(X,hook,X,top,{w:1.4})+K.duong(X,ptr,X,hook,{w:2.4,m:'#455a64'});
  s+=R(K,X-22,ct,44,95,{f:'#fff8e1',m:'#5d4037',r:4})+K.duong(X,ct-30,X,ct,{w:2});
  for(let q=0;q<=25;q+=1){const y=ct+10+3*q;s+=K.duong(X-22,y,X-22+(q%5?5:10),y,{w:0.8});if(q%5===0)s+=K.chu(X-26,y+3.5,q,{c:9,a:'end'})}
  let sp='';const n=10,y0=ct+4,y1=ptr;for(let i=0;i<=n;i++)sp+=(i?'L':'M')+(X+(i%2?7:-7)*(i>0&&i<n?1:0))+' '+(y0+(y1-y0)*i/n).toFixed(1)+' ';s+=`<path d="${sp}" fill="none" stroke="#795548" stroke-width="1.3"/>`;
  s+=K.duong(X-12,ptr,X+12,ptr,{m:'#c62828',w:2.5})+K.chu(X+28,ct+50,'N',{c:11,a:'start'});
  /* mũi tên lực */
  const sc=4;s+=K.mui(X+46,top+hp/2,X+46,top+hp/2+P*sc,'#c62828',2)+K.chu(X+52,top+hp/2+P*sc,'P',{a:'start',c:13,dam:1,m:'#c62828'});
  if(FA>0.01)s+=K.mui(X-46,bot,X-46,bot-FA*sc,'#1565c0',2)+K.chu(X-52,bot-FA*sc/2,'F_A',{a:'end',c:13,dam:1,m:'#1565c0'});
  s+=K.chu(500,40,'Số chỉ lực kế',{c:13})+K.chu(500,64,'F = '+so(F,2)+' N',{c:18,dam:1,m:'#c62828'})+K.chu(500,100,'F_A = P − F',{c:13})+K.chu(500,122,'= '+so(FA,2)+' N',{c:15,dam:1,m:'#1565c0'});
  s+=K.chu(110,40,'P = '+so(P,2)+' N',{c:15,dam:1})+K.chu(110,62,'(trong không khí)',{c:11});return s},
 diem:[{id:'v',vitri:(v)=>{const hp=v.V*0.3,yl=300-v.V*v.ch/100*0.3*56/240;return [320,yl+hp*v.ch/100-hp/2]},keo:(v,st,x,y)=>{const hp=v.V*0.3;v.ch=cl(Math.round(((y+hp/2-300)/hp)*100/5)*5,0,100)}}],
 so:(v)=>{const Vt=VAT17[v.c-1],L=LONG17[v.l-1],V=v.V*1e-6,P=Vt[1]*10*V,FA=L[1]*V*v.ch/100;return [['P = 10·D·V',so(P,2)+' N'],['Số chỉ F',so(P-FA,2)+' N'],['F_A = P − F',so(FA,2)+' N'],['V chìm',so(v.V*v.ch/100,0)+' cm³'],['d chất lỏng',nh(L[1])+' N/m³'],['F_A = d·V chìm',so(FA,2)+' N']]}});

/* ===================== Bài 17 – Vật nổi, vật chìm ===================== */
const LONG17b=[['Dầu ăn',800,'#fff59d'],['Nước',1000,'#90caf9'],['Nước muối',1200,'#80cbc4']];
const tenvat=D=>D<=300?'(xốp)':D<=700?'(gỗ)':D<=950?'(nến, nước đá)':D<=1150?'(nhựa)':'(cao su, nhựa nặng)';
S.them({id:'vl8_noichim',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 17',ten:'Điều kiện vật nổi, vật chìm',
 mota:'Chọn khối lượng riêng của khối lập phương (cạnh 10 cm) và chất lỏng, bấm Chạy để thả vật từ trong lòng chất lỏng. Vật nổi lên khi F_A > P (d vật < d lỏng), lơ lửng khi F_A = P, chìm xuống khi F_A < P. Vật nổi cân bằng khi phần chìm có F_A = P.',kt:[600,400],hoatHinh:true,
 tham:{D:{min:100,max:2000,buoc:50,mac:600,ten:'D vật',dv:'kg/m³'},l:{min:1,max:3,buoc:1,mac:2,ten:'Chất lỏng (1–3)'}},
 trangthai:()=>({y:0.35,u:0}),khiDoi:(v,st)=>{st.y=0.35;st.u=0},
 buoc:(v,st,dt)=>{const a=0.1,Dl=LONG17b[v.l-1][1],n=20,h=dt/n;for(let i=0;i<n;i++){const hs=cl(st.y,0,a),acc=10*(1-Dl*hs/(a*v.D))-4*st.u;st.u+=acc*h;st.y+=st.u*h;if(st.y>=0.6){st.y=0.6;if(st.u>0)st.u=0}}},
 ve:(v,st,t,K)=>{const a=0.1,k=500,L=LONG17b[v.l-1],Y0=90,X=230,w=a*k,yb=Y0+st.y*k,hs=cl(st.y,0,a),P=10*v.D*a*a*a,FA=10*L[1]*a*a*hs;let s='';
  s+=R(K,60,Y0,340,300,{f:L[2],m:'none'})+K.gap([[60,50],[60,392],[400,392],[400,50]],{w:3})+K.duong(60,Y0,400,Y0,{m:'#1565c0'});
  s+=R(K,X-w/2,yb-w,w,w,{f:mix('#ffe0b2','#4e342e',(v.D-100)/1900),m:'#3e2723'});
  const sc=4,Cx=470,Cy=310;s+=K.chu(Cx+30,Cy-74,'Các lực tác dụng lên vật',{c:12,dam:1})+R(K,Cx-12,Cy-12,24,24,{f:mix('#ffe0b2','#4e342e',(v.D-100)/1900),m:'#3e2723',w:1})+K.mui(Cx+4,Cy,Cx+4,Cy+P*sc,'#c62828',2.4)+K.chu(Cx+12,Cy+P*sc,'P = '+so(P,1)+' N',{a:'start',c:12,dam:1,m:'#c62828'});
  if(FA>0.005)s+=K.mui(Cx-4,Cy,Cx-4,Cy-FA*sc,'#1565c0',2.4)+K.chu(Cx+12,Cy-FA*sc+8,'F_A = '+so(FA,1)+' N',{a:'start',c:12,dam:1,m:'#1565c0'});
  if(st.y>=0.6-1e-6&&v.D>L[1])s+=K.chu(X,yb-w-8,'Vật nằm ở đáy bình',{c:12,m:'#c62828',dam:1});
  const dv=10*v.D,dl=10*L[1];s+=K.chu(500,100,'d vật = '+nh(dv)+' N/m³',{c:13})+K.chu(500,122,'d lỏng = '+nh(dl)+' N/m³',{c:13});
  const kl=dv<dl?'d vật < d lỏng → vật nổi':dv>dl?'d vật > d lỏng → vật chìm':'d vật = d lỏng → lơ lửng';s+=K.chu(500,150,kl,{c:13,dam:1,m:dv<dl?'#2e7d32':dv>dl?'#c62828':'#6a1b9a'});
  if(dv<dl)s+=K.chu(500,176,'Khi nổi cân bằng: phần chìm',{c:12})+K.chu(500,194,'= D vật : D lỏng = '+so(v.D/L[1]*100,0)+' %',{c:12});
  s+=K.chu(230,40,L[0]+' – vật '+tenvat(v.D),{c:14,dam:1});return s},
 so:(v,st)=>{const a=0.1,L=LONG17b[v.l-1],hs=cl(st.y,0,a),P=10*v.D*a*a*a,FA=10*L[1]*a*a*hs;return [['P = d vật·V',so(P,2)+' N'],['F_A = d lỏng·V chìm',so(FA,2)+' N'],['Phần chìm hiện tại',so(hs/a*100,0)+' %'],['Kết luận',v.D<L[1]?'Nổi':v.D>L[1]?'Chìm':'Lơ lửng']]}});

/* ===================== Bài 18 – Moment lực ===================== */
S.them({id:'vl8_moment',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 18',ten:'Moment lực M = F·d (mở cửa)',
 mota:'Nhìn từ trên xuống một cánh cửa quay quanh bản lề O. Kéo điểm đặt lực, đổi độ lớn F và góc α giữa lực với cánh cửa rồi bấm Chạy. Tác dụng làm quay phụ thuộc moment M = F·d, d là khoảng cách từ trục quay O đến giá của lực: lực đặt càng xa trục, càng vuông góc thì càng dễ làm quay.',kt:[620,400],hoatHinh:true,
 tham:{F:{min:2,max:40,buoc:1,mac:10,ten:'Lực F',dv:'N'},r:{min:0.1,max:0.9,buoc:0.05,mac:0.8,ten:'Khoảng cách OA',dv:'m'},al:{min:0,max:180,buoc:5,mac:90,ten:'Góc α',dv:'°'}},
 trangthai:()=>({ph:0,w:0}),khiDoi:(v,st)=>{st.ph=0;st.w=0},
 buoc:(v,st,dt)=>{const M=v.F*v.r*Math.sin(rad(v.al)),Mc=2;if(st.ph>=rad(80))return;const net=M>Mc?M-Mc:0;st.w+=net/4*dt;st.ph=Math.min(rad(80),st.ph+st.w*dt)},
 ve:(v,st,t,K)=>{const O=[140,350],k=260,ph=st.ph,u=[Math.cos(ph),-Math.sin(ph)],n=[-Math.sin(ph),-Math.cos(ph)],al=rad(v.al),f=[Math.cos(al)*u[0]+Math.sin(al)*n[0],Math.cos(al)*u[1]+Math.sin(al)*n[1]],A=[O[0]+u[0]*v.r*k,O[1]+u[1]*v.r*k];let s='';
  s+=R(K,20,350,110,14,{f:'#bcaaa4',m:'#5d4037'})+R(K,410,350,190,14,{f:'#bcaaa4',m:'#5d4037'})+K.duong(O[0],O[1],O[0]+260,O[1],{m:'#9e9e9e',d:1,w:1});
  s+=`<path d="M${O[0]+60} ${O[1]} A 60 60 0 0 0 ${(O[0]+60*Math.cos(ph)).toFixed(1)} ${(O[1]-60*Math.sin(ph)).toFixed(1)}" fill="none" stroke="#9e9e9e" stroke-width="1"/>`;
  s+=gt(O[0],O[1],-st.ph*180/Math.PI,`<rect x="0" y="-6" width="${k}" height="12" fill="#a1887f" stroke="#4e342e" stroke-width="1.6"/>`)+K.tron(O[0],O[1],7,{f:'#263238'})+K.chu(O[0]-10,O[1]+22,'O (bản lề)',{c:12,a:'start'});
  /* giá của lực và cánh tay đòn */
  const g1=[A[0]-f[0]*500,A[1]-f[1]*500],g2=[A[0]+f[0]*500,A[1]+f[1]*500];s+=K.duong(g1[0],g1[1],g2[0],g2[1],{m:'#ef9a9a',d:1,w:1});
  const tp=(O[0]-A[0])*f[0]+(O[1]-A[1])*f[1],H=[A[0]+f[0]*tp,A[1]+f[1]*tp],d=v.r*Math.sin(al);
  if(d>0.005){s+=K.duong(O[0],O[1],H[0],H[1],{m:'#2e7d32',w:2,d:1})+K.tron(H[0],H[1],3,{f:'#2e7d32',m:'none'})+K.chu((O[0]+H[0])/2-8,(O[1]+H[1])/2-6,'d',{c:15,dam:1,m:'#2e7d32',ng:1})}
  const Lf=30+v.F*3;s+=K.mui(A[0],A[1],A[0]+f[0]*Lf,A[1]+f[1]*Lf,'#c62828',3)+K.chu(A[0]+f[0]*Lf+8,A[1]+f[1]*Lf-6,'F',{c:16,dam:1,m:'#c62828',ng:1,a:'start'})+K.chu(A[0]+8,A[1]+20,'A',{c:13,dam:1,a:'start'});
  const M=v.F*d;s+=K.chu(310,30,'M = F·d = '+so(v.F,1)+' · '+so(d,3)+' = '+so(M,2)+' N·m',{c:16,dam:1});
  s+=K.chu(310,56,M>2?'M lớn hơn moment cản của bản lề (2 N·m) → cửa quay':'M ≤ 2 N·m (moment cản của bản lề) → cửa không quay',{c:12,m:M>2?'#2e7d32':'#c62828'});return s},
 diem:[{id:'A',vitri:(v,st)=>[140+Math.cos(st.ph)*v.r*260,350-Math.sin(st.ph)*v.r*260],keo:(v,st,x,y)=>{const u=[Math.cos(st.ph),-Math.sin(st.ph)];v.r=cl(Math.round(((x-140)*u[0]+(y-350)*u[1])/260/0.05)*0.05,0.1,0.9)}}],
 so:(v,st)=>{const d=v.r*Math.sin(rad(v.al));return [['F',so(v.F,1)+' N'],['OA',so(v.r,2)+' m'],['d = OA·sin α',so(d,3)+' m'],['M = F·d',so(v.F*d,2)+' N·m'],['Góc mở cửa',so(st.ph*180/Math.PI,0)+'°']]}});

/* ===================== Bài 19 – Đòn bẩy cân bằng ===================== */
S.them({id:'vl8_donbay_canbang',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 19',ten:'Điều kiện cân bằng của đòn bẩy F₁·d₁ = F₂·d₂',
 mota:'Treo các quả nặng 50 g (P = 0,5 N) hai bên thanh; kéo móc treo để đổi khoảng cách tới trục quay O (mỗi lỗ cách nhau 5 cm). Thanh nằm cân bằng khi moment hai bên bằng nhau: F₁·d₁ = F₂·d₂; bên có moment lớn hơn sẽ bị kéo xuống.',kt:[620,380],
 tham:{n1:{min:1,max:6,buoc:1,mac:2,ten:'Số quả bên trái'},d1:{min:1,max:6,buoc:1,mac:3,ten:'d₁ (số lỗ)'},n2:{min:1,max:6,buoc:1,mac:3,ten:'Số quả bên phải'},d2:{min:1,max:6,buoc:1,mac:2,ten:'d₂ (số lỗ)'}},
 ve:(v,st,t,K)=>{const O=[310,140],g=42,M1=v.n1*v.d1,M2=v.n2*v.d2,th=M1>M2?-12:M1<M2?12:0,c=Math.cos(rad(th)),sn=Math.sin(rad(th)),pt=x=>[O[0]+x*c,O[1]+x*sn];let s='';
  s+=K.da([[O[0],O[1]],[O[0]-30,330],[O[0]+30,330]],{f:'#cfd8dc',m:'#455a64'})+R(K,O[0]-90,330,180,12,{f:'#90a4ae',m:'#455a64'});
  s+=gt(O[0],O[1],th,`<rect x="${-6.5*g}" y="-7" width="${13*g}" height="14" rx="3" fill="#ffcc80" stroke="#e65100" stroke-width="1.6"/>`+Array.from({length:13},(_,i)=>i-6).filter(i=>i).map(i=>`<circle cx="${i*g}" cy="0" r="3" fill="#5d4037"/>`).join(''));
  s+=K.tron(O[0],O[1],6,{f:'#263238'})+K.chu(O[0],O[1]-14,'O',{c:13,dam:1});
  const treo=(x,n,mau,sd)=>{const [hx,hy]=pt(x);let r=K.duong(hx,hy,hx,hy+30,{w:1.2});for(let i=0;i<n;i++)r+=R(K,hx-11,hy+30+i*22,22,20,{f:mau,m:'#263238',r:3});return r+K.mui(hx+sd*18,hy+30,hx+sd*18,hy+30+n*13,'#c62828',1.6)};
  s+=treo(-v.d1*g,v.n1,'#78909c',-1)+treo(v.d2*g,v.n2,'#8d6e63',1);
  const [ax,ay]=pt(-v.d1*g),[bx,by]=pt(v.d2*g);s+=(v.d1>=5?K.chu(ax+16,ay+60,'F₁ = '+so(v.n1*0.5,1)+' N',{a:'start',c:12,dam:1,m:'#c62828'}):K.chu(ax-24,ay+60,'F₁ = '+so(v.n1*0.5,1)+' N',{a:'end',c:12,dam:1,m:'#c62828'}))+(v.d2>=5?K.chu(bx-16,by+60,'F₂ = '+so(v.n2*0.5,1)+' N',{a:'end',c:12,dam:1,m:'#c62828'}):K.chu(bx+26,by+60,'F₂ = '+so(v.n2*0.5,1)+' N',{a:'start',c:12,dam:1,m:'#c62828'}));
  s+=K.chu(310,30,'F₁·d₁ = '+so(v.n1*0.5*v.d1*0.05,3)+' N·m   '+(M1===M2?'=':M1>M2?'>':'<')+'   F₂·d₂ = '+so(v.n2*0.5*v.d2*0.05,3)+' N·m',{c:15,dam:1});
  s+=K.chu(310,370,M1===M2?'Đòn bẩy cân bằng (nằm ngang)':M1>M2?'Bên trái có moment lớn hơn → thanh quay ngược chiều kim đồng hồ':'Bên phải có moment lớn hơn → thanh quay cùng chiều kim đồng hồ',{c:13,m:M1===M2?'#2e7d32':'#c62828'});return s},
 diem:[{id:'h1',vitri:v=>{const M1=v.n1*v.d1,M2=v.n2*v.d2,th=rad(M1>M2?-12:M1<M2?12:0);return [310-v.d1*42*Math.cos(th),140-v.d1*42*Math.sin(th)]},keo:(v,st,x)=>{v.d1=cl(Math.round((310-x)/42),1,6)}},
  {id:'h2',vitri:v=>{const M1=v.n1*v.d1,M2=v.n2*v.d2,th=rad(M1>M2?-12:M1<M2?12:0);return [310+v.d2*42*Math.cos(th),140+v.d2*42*Math.sin(th)]},keo:(v,st,x)=>{v.d2=cl(Math.round((x-310)/42),1,6)}}],
 so:v=>[['F₁',so(v.n1*0.5,1)+' N'],['d₁',so(v.d1*5)+' cm'],['F₁·d₁',so(v.n1*0.5*v.d1*0.05,3)+' N·m'],['F₂',so(v.n2*0.5,1)+' N'],['d₂',so(v.d2*5)+' cm'],['F₂·d₂',so(v.n2*0.5*v.d2*0.05,3)+' N·m']]});

/* ===================== Bài 19 – Các loại đòn bẩy, lợi về lực ===================== */
const LOAI19=[['Đòn bẩy loại 1: O nằm trong khoảng O₁O₂','Ví dụ: xà beng, kéo cắt, bập bênh'],['Đòn bẩy loại 2: O nằm ngoài O₁O₂, O₁ xa O hơn O₂','Ví dụ: xe cút kít, dụng cụ mở nắp chai'],['Loại 2 không lợi về lực: O₁ gần O hơn O₂','(có tài liệu gọi là đòn bẩy loại 3) – ví dụ: cần câu, gắp, cánh tay']];
S.them({id:'vl8_donbay_loai',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 19',ten:'Đòn bẩy và lợi về lực',
 mota:'Thanh dài 1,2 m nâng vật nặng P. Bấm "Đổi loại đòn bẩy" (SGK KNTT: loại 1 – điểm tựa O nằm giữa O₁, O₂; loại 2 – O nằm ngoài O₁O₂), kéo điểm thay đổi được. Khi cân bằng F₁·d₁ = F₂·d₂ nên F₁ = P·d₂ : d₁: muốn được lợi về lực (F₁ < P) thì cần d₁ > d₂ (OO₁ > OO₂).',kt:[620,380],
 tham:{P:{min:100,max:1000,buoc:50,mac:600,ten:'Trọng lượng vật P',dv:'N'},x:{min:0.1,max:1.1,buoc:0.05,mac:0.9,ten:'Vị trí điểm di động',dv:'m'}},
 trangthai:()=>({loai:0}),nut:[{ten:'Đổi loại đòn bẩy',lam:(v,st)=>{st.loai=(st.loai+1)%3}}],
 ve:(v,st,t,K)=>{const X0=60,k=370,Y=200,px=x=>X0+x*k;let O,O1,O2;if(st.loai===0){O1=0;O2=1.2;O=v.x}else if(st.loai===1){O=0;O1=1.2;O2=v.x}else{O=0;O1=v.x;O2=1.2}
  const d1=Math.abs(O1-O),d2=Math.abs(O2-O),F1=v.P*d2/d1;let s='';
  s+=R(K,X0-4,Y-8,1.2*k+8,16,{f:'#a1887f',m:'#4e342e',r:4});
  s+=K.da([[px(O),Y+8],[px(O)-18,Y+40],[px(O)+18,Y+40]],{f:'#cfd8dc',m:'#455a64'})+K.duong(px(O)-30,Y+40,px(O)+30,Y+40,{w:2})+K.chu(px(O),Y+58,'O',{c:14,dam:1});
  s+=R(K,px(O2)-26,Y-60,52,52,{f:'#78909c',m:'#263238',r:4})+K.chu(px(O2),Y-30,'Vật',{c:12,m:'#fff',dam:1});
  const Lp=40+v.P/1000*60;const ph2=O2>=O1;s+=K.mui(px(O2),Y,px(O2),Y+Lp,'#6a1b9a',2.4)+K.chu(px(O2)+(ph2?8:-8),Y+Lp-4,'F₂ = P',{a:ph2?'start':'end',c:12,dam:1,m:'#6a1b9a'})+K.chu(px(O2)+(ph2?10:-10),Y+24,'O₂',{a:ph2?'start':'end',c:13,dam:1});
  const L1=cl(25+F1/1000*60,25,90),dn=st.loai===0?1:-1;s+=K.mui(px(O1),Y-dn*(L1+8),px(O1),Y-dn*8,'#c62828',2.6)+(st.loai===2&&O2-O1<0.45?K.chu(px(O1)-10,Y-dn*(L1/2+8),'F₁ = '+nh(F1,0)+' N',{a:'end',c:13,dam:1,m:'#c62828'}):K.chu(px(O1)+10,Y-dn*(L1/2+8),'F₁ = '+nh(F1,0)+' N',{a:'start',c:13,dam:1,m:'#c62828'}))+K.chu(px(O1)+(ph2?-8:8),dn>0?Y+24:Y-12,'O₁',{a:ph2?'end':'start',c:13,dam:1});
  const yy=Y+112;s+=K.duong(px(O),yy,px(O1),yy,{m:'#c62828',w:1.5})+K.chu((px(O)+px(O1))/2,yy-5,'d₁ = '+so(d1,2)+' m',{c:12,m:'#c62828'});
  s+=K.duong(px(O),yy+30,px(O2),yy+30,{m:'#6a1b9a',w:1.5})+K.chu((px(O)+px(O2))/2,yy+25,'d₂ = '+so(d2,2)+' m',{c:12,m:'#6a1b9a'});
  s+=K.chu(310,30,LOAI19[st.loai][0],{c:14,dam:1})+K.chu(310,50,LOAI19[st.loai][1],{c:12,m:'#455a64'})+K.chu(310,370,d1>d2?'d₁ > d₂ → F₁ < P: được lợi về lực':d1<d2?'d₁ < d₂ → F₁ > P: thiệt về lực (lợi về đường đi)':'d₁ = d₂ → F₁ = P',{c:13,m:d1>d2?'#2e7d32':'#c62828'});return s},
 diem:[{id:'x',vitri:(v,st)=>[60+v.x*370,200],keo:(v,st,x)=>{v.x=cl(Math.round((x-60)/370/0.05)*0.05,0.1,1.1)}}],
 so:(v,st)=>{let O,O1,O2;if(st.loai===0){O1=0;O2=1.2;O=v.x}else if(st.loai===1){O=0;O1=1.2;O2=v.x}else{O=0;O1=v.x;O2=1.2}const d1=Math.abs(O1-O),d2=Math.abs(O2-O);return [['d₁ = OO₁',so(d1,2)+' m'],['d₂ = OO₂',so(d2,2)+' m'],['F₂ = P',v.P+' N'],['F₁ = P·d₂ : d₁',nh(v.P*d2/d1,0)+' N'],['F₁ : P',so(d2/d1,2)]]}});

/* ===================== Bài 19 (mở rộng) – Ròng rọc ===================== */
S.them({id:'vl8_rongroc',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 19',ten:'Ròng rọc cố định và ròng rọc động (mở rộng)',
 mota:'Bấm "Đổi loại ròng rọc", bấm Chạy để kéo vật lên. Ròng rọc cố định chỉ đổi hướng lực (F = P, s = h); ròng rọc động cho lợi hai lần về lực nhưng thiệt hai lần về đường đi (F = P : 2, s = 2h). Công F·s bằng P·h.',kt:[600,400],hoatHinh:true,
 tham:{P:{min:20,max:200,buoc:10,mac:100,ten:'Trọng lượng vật P',dv:'N'}},
 trangthai:()=>({d:0,h:0}),buoc:(v,st,dt)=>{st.h=Math.min(0.5,st.h+dt*0.12)},
 nut:[{ten:'Đổi loại ròng rọc',lam:(v,st)=>{st.d=1-st.d;st.h=0}}],
 ve:(v,st,t,K)=>{const k=300,h=st.h,dong=st.d===1,F=dong?v.P/2:v.P,sd=dong?2*h:h;let s='';s+=R(K,40,20,520,14,{f:'#bcaaa4',m:'#5d4037'});for(let i=0;i<26;i++)s+=K.duong(45+i*20,20,55+i*20,10,{w:1});
  const yv0=330;if(!dong){const C=[300,80],r=26,yv=yv0-h*k;s+=K.duong(300,34,300,C[1],{w:3})+K.tron(C[0],C[1],r,{f:'#cfd8dc',m:'#37474f',w:2})+K.tron(C[0],C[1],4,{f:'#263238'});
   s+=K.duong(C[0]-r,C[1],C[0]-r,yv-30,{m:'#795548',w:2})+R(K,C[0]-r-30,yv-30,60,50,{f:'#78909c',m:'#263238',r:4})+K.chu(C[0]-r,yv,'P',{c:14,dam:1,m:'#fff'});
   const yk=190+h*k;s+=K.duong(C[0]+r,C[1],C[0]+r,yk,{m:'#795548',w:2})+K.mui(C[0]+r,yk,C[0]+r,yk+45,'#c62828',2.6)+K.chu(C[0]+r+8,yk+30,'F = '+so(F,1)+' N',{a:'start',c:13,dam:1,m:'#c62828'});}
  else{const r=26,yC=260-h*k,C=[300,yC],yv=yC+70;s+=K.duong(C[0]-r,34,C[0]-r,yC,{m:'#795548',w:2})+K.tron(C[0],yC,r,{f:'#cfd8dc',m:'#37474f',w:2})+K.tron(C[0],yC,4,{f:'#263238'})+K.duong(C[0],yC,C[0],yv-30,{w:2.5})+R(K,C[0]-30,yv-30,60,50,{f:'#78909c',m:'#263238',r:4})+K.chu(C[0],yv,'P',{c:14,dam:1,m:'#fff'});
   const yk=50;s+=K.duong(C[0]+r,yC,C[0]+r,yk,{m:'#795548',w:2})+K.mui(C[0]+r+22,yk+60,C[0]+r+22,yk+10,'#c62828',2.6)+K.chu(C[0]+r+30,yk+40,'F = '+so(F,1)+' N',{a:'start',c:13,dam:1,m:'#c62828'});}
  s+=K.duong(90,yv0+20,90,yv0+20-0.5*k,{w:1});for(let q=0;q<=0.5+1e-9;q+=0.1){const y=yv0+20-q*k;s+=K.duong(90,y,98,y,{w:1})+K.chu(84,y+4,so(q,1),{c:10,a:'end'})}s+=K.chu(84,yv0+20-0.5*k-12,'m',{c:10,a:'end'});
  s+=K.chu(530,80,dong?'Ròng rọc động':'Ròng rọc cố định',{c:16,dam:1})+K.chu(530,110,'Vật lên cao h = '+so(h,2)+' m',{c:13})+K.chu(530,134,'Dây kéo đi s = '+so(sd,2)+' m',{c:13})+K.chu(530,170,'F·s = '+so(F*sd,1)+' J',{c:13,m:'#c62828'})+K.chu(530,194,'P·h = '+so(v.P*h,1)+' J',{c:13,m:'#6a1b9a'});return s},
 so:(v,st)=>{const dong=st.d===1,F=dong?v.P/2:v.P,sd=dong?2*st.h:st.h;return [['Loại',dong?'Ròng rọc động':'Ròng rọc cố định'],['F',so(F,1)+' N'],['h',so(st.h,2)+' m'],['s',so(sd,2)+' m'],['F·s',so(F*sd,1)+' J'],['P·h',so(v.P*st.h,1)+' J']]}});

/* ===================== Bài 20 – Nhiễm điện do cọ xát ===================== */
S.them({id:'vl8_cozat',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 20',ten:'Nhiễm điện do cọ xát',
 mota:'Chọn cặp vật rồi bấm "Cọ xát" nhiều lần. Khi cọ xát, electron dịch chuyển từ vật này sang vật kia: vật nhận thêm electron nhiễm điện âm, vật mất electron nhiễm điện dương. Thanh nhiễm điện hút được các mẩu giấy vụn.',kt:[620,380],
 tham:{c:{min:1,max:2,buoc:1,mac:1,ten:'1: thủy tinh–lụa, 2: nhựa–len'}},trangthai:()=>({n:0,r:0}),
 nut:[{ten:'Cọ xát',lam:(v,st)=>{st.n=Math.min(8,st.n+2);st.r=(st.r+1)%2}},{ten:'Làm mất nhiễm điện',lam:(v,st)=>{st.n=0}}],khiDoi:(v,st)=>{st.n=0},
 ve:(v,st,t,K)=>{const tt=v.c===1,ten1=tt?'Thanh thủy tinh':'Thanh nhựa',ten2=tt?'Mảnh lụa':'Mảnh len',n=st.n,dau1=tt?-n:n;let s='';
  const xr=60,yr=90,wr=330,hr=36;s+=R(K,xr,yr,wr,hr,{f:tt?'#e0f7fa':'#ffe0b2',m:'#455a64',r:16})+K.chu(xr+wr/2,yr-10,ten1,{c:13,dam:1});
  const ne1=12+dau1,rai=(x0,w,n)=>Array.from({length:n},(_,i)=>x0+(n>1?w*i/(n-1):w/2));rai(xr+20,wr-40,12).forEach(x=>s+=K.chu(x,yr+15,'+',{c:14,dam:1,m:'#c62828'}));rai(xr+16,wr-32,ne1).forEach(x=>s+=K.chu(x,yr+31,'−',{c:15,dam:1,m:'#1565c0'}));
  const xc=60+st.r*40,yc=170,ne2=12-dau1;s+=R(K,xc,yc,250,40,{f:tt?'#f8bbd0':'#d7ccc8',m:'#6d4c41',r:8})+K.chu(xc+125,yc+58,ten2,{c:13,dam:1});
  rai(xc+16,218,12).forEach(x=>s+=K.chu(x,yc+16,'+',{c:13,dam:1,m:'#c62828'}));rai(xc+12,226,ne2).forEach(x=>s+=K.chu(x,yc+33,'−',{c:14,dam:1,m:'#1565c0'}));
  if(n)s+=K.mui(tt?xr+150:xc+125,tt?yr+40:yc-4,tt?xc+125:xr+150,tt?yc-4:yr+40,'#1565c0',1.6)+K.chu(175,150,'e chuyển sang '+(tt?ten2.toLowerCase():ten1.toLowerCase()),{a:'end',c:12,m:'#1565c0'});
  /* mẩu giấy */
  const keo=Math.min(n,6)/6;for(let i=0;i<7;i++){const x0=460+(i%4)*30+(i>3?14:0),y0=335-(i>3?16:0),tx=xr+wr-20+i*6,ty=yr+hr+4,x=x0+(tx-x0)*keo*(0.5+0.5*((i*37)%5)/4),y=y0+(ty-y0)*keo*(0.5+0.5*((i*37)%5)/4);s+=K.da([[x-6,y-3],[x+6,y-4],[x+5,y+4],[x-5,y+3]],{f:'#fff',m:'#78909c',w:1})}
  s+=K.chu(510,366,'Mẩu giấy vụn',{c:11});
  const q=n?(tt?'dương (+)':'âm (−)'):'trung hòa';s+=K.chu(310,28,ten1+': '+q,{c:15,dam:1,m:n?(tt?'#c62828':'#1565c0'):'#000'});return s},
 so:(v,st)=>{const tt=v.c===1,n=st.n;return [['Số e đã dịch chuyển',String(n)],['Thanh',n?(tt?'mất '+n+' e → nhiễm điện dương':'nhận '+n+' e → nhiễm điện âm'):'trung hòa'],['Mảnh vải',n?(tt?'nhận '+n+' e → nhiễm điện âm':'mất '+n+' e → nhiễm điện dương'):'trung hòa'],['Mẩu giấy',n?'bị thanh hút':'không bị hút']]}});

/* ===================== Bài 20 – Hai loại điện tích: hút – đẩy ===================== */
S.them({id:'vl8_hutday',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 20',ten:'Hai loại điện tích – hút và đẩy',
 mota:'Đổi điện tích của hai quả cầu nhẹ treo trên dây (âm, trung hòa, dương). Các vật nhiễm điện cùng loại thì đẩy nhau, khác loại thì hút nhau; vật nhiễm điện hút được vật nhẹ chưa nhiễm điện.',kt:[600,360],
 tham:{q1:{min:-3,max:3,buoc:1,mac:2,ten:'Điện tích quả 1'},q2:{min:-3,max:3,buoc:1,mac:-2,ten:'Điện tích quả 2'}},
 ve:(v,st,t,K)=>{const p=v.q1*v.q2,L=220,A=[220,50],B=[380,50];let th=0,tx='Không tương tác';if(p>0){th=cl(5*p,0,30);tx='Cùng loại → đẩy nhau'}else if(p<0){th=-11;tx='Khác loại → hút nhau'}else if(v.q1||v.q2){th=-8;tx='Vật nhiễm điện hút vật chưa nhiễm điện'}
  const a=rad(th),P1=[A[0]-L*Math.sin(a),A[1]+L*Math.cos(a)],P2=[B[0]+L*Math.sin(a),B[1]+L*Math.cos(a)];let s=R(K,120,36,360,14,{f:'#bcaaa4',m:'#5d4037'});
  const cau=(P,q)=>{let r=K.tron(P[0],P[1],18,{f:q>0?'#ffcdd2':q<0?'#bbdefb':'#f5f5f5',m:'#455a64',w:1.6});const n=Math.abs(q);for(let i=0;i<n;i++){const ang=i/n*2*Math.PI;r+=K.chu(P[0]+(n>1?8*Math.cos(ang):0),P[1]+(n>1?8*Math.sin(ang):0)+5,q>0?'+':'−',{c:14,dam:1,m:q>0?'#c62828':'#1565c0'})}return r};
  s+=K.duong(A[0],A[1],P1[0],P1[1],{w:1.2})+K.duong(B[0],B[1],P2[0],P2[1],{w:1.2})+cau(P1,v.q1)+cau(P2,v.q2);
  if(th>0)s+=K.mui(P1[0]-20,P1[1],P1[0]-50,P1[1],'#2e7d32',2)+K.mui(P2[0]+20,P2[1],P2[0]+50,P2[1],'#2e7d32',2);else if(th<0)s+=K.mui(P1[0]+14,P1[1]-26,P1[0]+32,P1[1]-26,'#2e7d32',2)+K.mui(P2[0]-14,P2[1]-26,P2[0]-32,P2[1]-26,'#2e7d32',2);
  s+=K.duong(A[0],A[1],A[0],A[1]+L+30,{m:'#bdbdbd',d:1,w:1})+K.duong(B[0],B[1],B[0],B[1]+L+30,{m:'#bdbdbd',d:1,w:1});
  const ten=q=>q>0?'dương':q<0?'âm':'trung hòa';s+=K.chu(120,315,'Quả 1 (trái): '+ten(v.q1),{c:12})+K.chu(480,315,'Quả 2 (phải): '+ten(v.q2),{c:12})+K.chu(300,350,tx,{c:15,dam:1,m:th>0?'#c62828':th<0?'#1565c0':'#455a64'});return s},
 so:v=>{const ten=q=>q>0?'dương':q<0?'âm':'trung hòa';return [['Quả 1',ten(v.q1)],['Quả 2',ten(v.q2)],['Tương tác',v.q1*v.q2>0?'Đẩy nhau':v.q1*v.q2<0?'Hút nhau':(v.q1||v.q2)?'Hút (vật chưa nhiễm điện)':'Không']]}});

/* ===================== Bài 21 – Dòng điện, nguồn điện ===================== */
/* điểm trên chu vi hình chữ nhật (x0,y0)-(x1,y1) theo chiều kim đồng hồ bắt đầu ở góc trên trái */
const chuvi=(d,x0,y0,x1,y1)=>{const w=x1-x0,h=y1-y0,L=2*(w+h);d=((d%L)+L)%L;if(d<w)return [x0+d,y0];d-=w;if(d<h)return [x1,y0+d];d-=h;if(d<w)return [x1-d,y1];d-=w;return [x0,y1-d]};
S.them({id:'vl8_dongdien',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 21',ten:'Dòng điện – dòng chuyển dời có hướng của các hạt mang điện',
 mota:'Dòng điện là dòng chuyển dời có hướng của các hạt mang điện; trong dây kim loại đó là các electron tự do. Bấm "Đóng/ngắt công tắc" rồi bấm Chạy. Khi mạch hở, các electron tự do chuyển động hỗn loạn; khi đóng mạch, nguồn điện làm chúng chuyển dời có hướng – đó là dòng điện. Chiều dòng điện quy ước: từ cực dương qua dây dẫn và dụng cụ điện tới cực âm (ngược chiều electron).',kt:[620,380],hoatHinh:true,
 tham:{n:{min:1,max:4,buoc:1,mac:2,ten:'Số pin (1,5 V)'}},trangthai:()=>({k:0,off:0}),
 buoc:(v,st,dt)=>{if(st.k)st.off+=dt*12*v.n},nut:[{ten:'Đóng/ngắt công tắc',lam:(v,st)=>{st.k=1-st.k}}],
 ve:(v,st,t,K)=>{const x0=90,y0=90,x1=530,y1=290;let s=K.gap([[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]],{m:'#b0bec5',w:14})+K.gap([[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]],{m:'#eceff1',w:10});
  const L=2*(x1-x0+y1-y0);for(let i=0;i<46;i++){const d=i/46*L-st.off,[x,y]=chuvi(d,x0,y0,x1,y1),jx=st.k?1.5*Math.sin(t*9+i*2.1):4*Math.sin(t*11+i*1.7),jy=st.k?1.5*Math.cos(t*8+i*1.3):3*Math.cos(t*13+i*2.3);s+=K.tron(x+jx,y+jy,3,{f:'#1e88e5',m:'none'})}
  /* nguồn (cạnh trái, + ở trên) */
  s+=R(K,x0-30,165,60,50,{f:'#fff',m:'#fff'})+K.duong(x0-18,180,x0+18,180,{w:2.4})+K.duong(x0-9,198,x0+9,198,{w:6})+K.duong(x0,165,x0,180,{w:2})+K.duong(x0,198,x0,215,{w:2})+K.chu(x0+26,184,'+',{c:16,dam:1,m:'#c62828',a:'start'})+K.chu(x0+26,204,'−',{c:16,dam:1,m:'#1565c0',a:'start'})+K.chu(x0-26,194,'Nguồn',{c:12,a:'end'});
  /* công tắc trên cạnh trên */
  s+=R(K,280,y0-20,60,30,{f:'#fff',m:'#fff'})+K.tron(285,y0,4,{f:'#000'})+K.tron(335,y0,4,{f:'#000'})+(st.k?K.duong(285,y0,335,y0,{w:3}):K.duong(285,y0,330,y0-24,{w:3}))+K.chu(310,y0-30,'K',{c:14,dam:1});
  /* bóng đèn cạnh phải */
  s+=R(K,x1-24,170,48,40,{f:'#fff',m:'#fff'})+den(K,x1,190,st.k?0.4+0.15*v.n:0,16);
  if(st.k){s+=K.mui(170,y0-22,240,y0-22,'#c62828',2)+K.chu(205,y0-30,'I (quy ước)',{c:11,m:'#c62828'})+K.mui(x1+28,130,x1+28,170,'#c62828',2)+K.mui(400,y1+24,330,y1+24,'#c62828',2);
   s+=K.mui(170,y1-22,240,y1-22,'#1565c0',1.6)+K.chu(205,y1-30,'electron',{c:11,m:'#1565c0'})}
  s+=K.chu(310,30,st.k?'Mạch kín: electron chuyển dời có hướng → có dòng điện':'Mạch hở: electron chuyển động hỗn loạn → không có dòng điện',{c:14,dam:1,m:st.k?'#2e7d32':'#c62828'});
  s+=K.chu(310,355,'● electron tự do trong dây kim loại',{c:12,m:'#1565c0'});return s},
 so:(v,st)=>[['Công tắc',st.k?'Đóng':'Ngắt'],['Dòng điện',st.k?'Có':'Không'],['Chiều dòng điện quy ước','Từ cực + → dây → đèn → cực −'],['Chiều electron','Ngược chiều dòng điện quy ước'],['Hiệu điện thế nguồn',so(1.5*v.n,1)+' V']]});

/* ===================== Bài 22 – Mạch điện đơn giản ===================== */
S.them({id:'vl8_mach',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 22',ten:'Mạch điện đơn giản và sơ đồ mạch điện',
 mota:'Bấm "Đóng/ngắt K", "Tháo/lắp bóng đèn" và "Hình vẽ/Sơ đồ". Đèn chỉ sáng khi mạch kín (nguồn, dây nối, công tắc đóng, bóng đèn còn tốt nối liền nhau). Sơ đồ dùng kí hiệu quy ước; chiều dòng điện từ cực + qua mạch ngoài về cực −.',kt:[620,400],hoatHinh:true,
 trangthai:()=>({k:0,den:1,sd:0}),nut:[{ten:'Đóng/ngắt K',lam:(v,st)=>{st.k=1-st.k}},{ten:'Tháo/lắp bóng đèn',lam:(v,st)=>{st.den=1-st.den}},{ten:'Hình vẽ/Sơ đồ',lam:(v,st)=>{st.sd=1-st.sd}}],
 ve:(v,st,t,K)=>{const kin=st.k&&st.den,x0=110,y0=100,x1=510,y1=280;let s='';
  if(st.sd){s+=K.gap([[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]],{w:2.2})+gt(x0,190,90,kdPin(K,0,0,false,1))+K.chu(x0-30,176,'+',{c:16,dam:1,m:'#c62828'})+K.chu(x0-30,214,'−',{c:16,dam:1,m:'#1565c0'});
   s+=kdK(K,310,y0,st.k)+K.chu(310,y0-22,'K',{c:14,dam:1});s+=st.den?kdDen(K,x1,180,kin?1:0):R(K,x1-14,166,28,28,{f:'#fff',m:'#fff'})+K.chu(x1+18,184,'(đã tháo)',{a:'start',c:11,m:'#c62828'});
   if(kin){s+=K.mui(190,y0,230,y0,'#c62828',2)+K.mui(x1,110,x1,140,'#c62828',2)+K.mui(330,y1,290,y1,'#c62828',2)+K.mui(x0,250,x0,225,'#c62828',2)}
   s+=K.chu(x0-60,184,'Nguồn',{c:12,a:'end'})}
  else{s+=K.gap([[x0,150],[x0,y0],[280,y0]],{m:'#c62828',w:3})+K.gap([[340,y0],[x1,y0],[x1,165]],{m:'#c62828',w:3})+K.gap([[x1,215],[x1,y1],[x0,y1],[x0,230]],{m:'#1565c0',w:3});
   s+=R(K,x0-26,150,52,80,{f:'#fdd835',m:'#5d4037',r:8})+R(K,x0-8,142,16,8,{f:'#9e9e9e',m:'#5d4037'})+K.chu(x0,180,'+',{c:18,dam:1,m:'#c62828'})+K.chu(x0,214,'−',{c:20,dam:1,m:'#1565c0'})+K.chu(x0-34,194,'Pin',{c:12,a:'end'});
   s+=R(K,270,y0-4,80,16,{f:'#8d6e63',m:'#4e342e',r:3})+K.tron(285,y0,4,{f:'#ffb300'})+K.tron(335,y0,4,{f:'#ffb300'})+(st.k?K.duong(285,y0,335,y0,{w:4,m:'#78909c'}):K.duong(285,y0,328,y0-30,{w:4,m:'#78909c'}))+K.chu(310,y0-38,'Công tắc K',{c:12});
   s+=R(K,x1-14,205,28,24,{f:'#b0bec5',m:'#455a64'});if(st.den)s+=den(K,x1,186,kin?1:0,20);else s+=K.chu(x1+24,190,'(chưa lắp bóng)',{a:'start',c:11,m:'#c62828'});
   if(kin)for(let i=0;i<14;i++){const L=2*(x1-x0+y1-y0),[x,y]=chuvi(i/14*L+t*60,x0,y0,x1,y1);s+=K.tron(x,y,3,{f:'#ffca28',m:'#f57f17',w:1})}}
  /* chú giải kí hiệu */
  const yk=350;s+=K.chu(20,yk+4,'Kí hiệu:',{a:'start',c:12,dam:1})+kdPin(K,110,yk,false,1)+K.chu(110,yk+30,'Nguồn',{c:11})+kdK(K,190,yk,true)+K.chu(190,yk+30,'K đóng',{c:11})+kdK(K,290,yk,false)+K.chu(290,yk+30,'K mở',{c:11})+kdDen(K,390,yk,0)+K.chu(390,yk+30,'Bóng đèn',{c:11})+K.duong(460,yk,540,yk,{w:2})+K.chu(500,yk+30,'Dây nối',{c:11});
  s+=K.chu(310,30,kin?'Mạch kín → có dòng điện, đèn sáng':'Mạch hở → không có dòng điện, đèn tắt',{c:15,dam:1,m:kin?'#2e7d32':'#c62828'});return s},
 so:(v,st)=>[['Công tắc K',st.k?'Đóng':'Ngắt'],['Bóng đèn',st.den?'Đã lắp':'Đã tháo'],['Mạch',st.k&&st.den?'Kín':'Hở'],['Đèn',st.k&&st.den?'Sáng':'Tắt']]});

/* ===================== Bài 23 – Tác dụng của dòng điện ===================== */
const TD23=['Tác dụng nhiệt','Tác dụng phát sáng','Tác dụng từ (mở rộng – học ở lớp 9)','Tác dụng hóa học','Tác dụng sinh lí'];
S.them({id:'vl8_tacdung',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 23',ten:'Các tác dụng của dòng điện',
 mota:'Chọn tác dụng (1–5), chỉnh cường độ dòng điện I, bấm "Đóng/ngắt K" rồi Chạy. Dòng điện có tác dụng nhiệt, phát sáng, hóa học và sinh lí (tác dụng từ – nam châm điện – là phần mở rộng); dòng điện càng lớn thì tác dụng càng mạnh.',kt:[620,400],hoatHinh:true,
 tham:{td:{min:1,max:5,buoc:1,mac:1,ten:'Tác dụng (1–5)'},I:{min:0.2,max:2,buoc:0.1,mac:1,ten:'Cường độ I',dv:'A'}},
 trangthai:()=>({k:0,T:25,s:0}),khiDoi:(v,st)=>{st.T=25;st.s=0},nut:[{ten:'Đóng/ngắt K',lam:(v,st)=>{st.k=1-st.k}}],
 buoc:(v,st,dt)=>{const Te=st.k?25+300*v.I*v.I:25;st.T+=(Te-st.T)*dt*0.6;if(st.k)st.s+=dt*60},
 ve:(v,st,t,K)=>{const I=st.k?v.I:0;let s=K.chu(310,28,TD23[v.td-1],{c:17,dam:1})+K.chu(310,50,st.k?'K đóng: I = '+so(v.I,1)+' A':'K ngắt: không có dòng điện',{c:13,m:st.k?'#2e7d32':'#c62828'});
  const nguon=(x,y)=>kdPin(K,x,y,false)+kdK(K,x+90,y,st.k)+K.chu(x+90,y-20,'K',{c:12,dam:1});
  if(v.td===1){s+=K.gap([[150,120],[460,120]],{w:2})+nguon(240,120)+K.duong(150,120,150,250,{w:2})+K.duong(460,120,460,250,{w:2})+R(K,140,250,20,30,{f:'#8d6e63'})+R(K,450,250,20,30,{f:'#8d6e63'});
   const T=st.T;s+=K.duong(150,250,460,250,{m:T>500?mix('#ff7043','#ffee58',(T-500)/700):mix('#78909c','#d84315',(T-25)/475),w:4});s+=K.chu(305,240,'Dây hợp kim (nichrome)',{c:11})+nhietke(K,540,120,330,cl(T,0,1300),0,1300,200)+K.chu(510,370,'t ≈ '+so(T,0)+' °C',{c:13,dam:1});
   if(T>500)s+=K.chu(305,300,'Dây nóng đỏ, phát sáng',{c:12,m:'#d84315'})}
  else if(v.td===2){s+=K.gap([[150,120],[460,120],[460,300],[150,300],[150,120]],{w:2})+nguon(240,120);const m=I/2;s+=R(K,140,190,20,40,{f:'#fff',m:'#fff'})+den(K,150,210,m,16)+K.chu(126,214,'Đèn dây tóc',{c:11,a:'end'});
   s+=R(K,440,185,40,50,{f:'#fff',m:'#fff'})+(m>0?K.tron(460,210,14+10*m,{f:'rgba(239,83,80,'+(0.2+0.4*m).toFixed(2)+')',m:'none'}):'')+K.da([[450,218],[470,218],[460,200]],{f:m>0?'#ef5350':'#ffcdd2',m:'#b71c1c'})+K.duong(448,200,472,200,{w:2})+K.chu(490,214,'Đèn LED',{c:11,a:'start'})+K.chu(305,350,'Độ sáng tăng khi I tăng',{c:12})}
  else if(v.td===3){s+=K.gap([[150,120],[460,120]],{w:2})+nguon(240,120)+K.gap([[150,120],[150,200],[240,200]],{w:2})+K.gap([[460,120],[460,200],[380,200]],{w:2});
   s+=R(K,230,185,160,30,{f:'#9e9e9e',m:'#424242'})+K.chu(310,180,'Nam châm điện (đinh sắt + cuộn dây)',{c:11});for(let i=0;i<12;i++)s+=K.duong(240+i*12,183,246+i*12,217,{m:'#bf360c',w:2.4});
   const n=st.k?Math.floor(v.I*5):0;for(let i=0;i<10;i++){const hut=i<n,x=230+(i%5)*36+(i>4?16:0),y=hut?224+Math.floor(i/5)*12:330-(i>4?14:0);s+=R(K,x,y,20,8,{f:'none',m:'#546e7a',r:4})}
   s+=K.chu(310,370,'Số ghim bị hút: '+n,{c:13,dam:1})}
  else if(v.td===4){const m=v.I*st.s*64/(2*96500);s+=K.gap([[200,120],[420,120]],{w:2})+nguon(260,120)+K.duong(200,120,200,190,{w:2})+K.duong(420,120,420,190,{w:2});
   s+=R(K,140,170,340,190,{f:'rgba(79,195,247,.45)',m:'none'})+K.gap([[140,150],[140,360],[480,360],[480,150]],{w:2.5});
   s+=R(K,190,150,20,170,{f:'#424242',m:'#000'})+R(K,410,150,20,170,{f:'#424242',m:'#000'})+K.chu(200,142,'+',{c:16,dam:1,m:'#c62828'})+K.chu(420,142,'−',{c:16,dam:1,m:'#1565c0'});
   const day=cl(m*12,0,4);if(day>0.2)s+=R(K,410-day,172,20+2*day,148+day,{f:'#d4883a',m:'#a0522d',w:1});s+=K.chu(310,250,'Dung dịch CuSO₄',{c:12})+K.chu(310,385,'Đồng bám vào thỏi than nối cực âm: m ≈ '+so(m,3)+' g',{c:12,dam:1,m:'#a0522d'})}
  else{s+=K.chu(310,110,'Dòng điện đi qua cơ thể người và động vật',{c:13})+K.chu(310,130,'làm co cơ, tim ngừng đập, ngạt thở… → rất nguy hiểm',{c:13,m:'#c62828'});
   s+=K.da([[310,160],[380,290],[240,290]],{f:'#fdd835',m:'#212121',w:3})+K.chu(310,275,'!',{c:60,dam:1});s+=K.chu(310,325,'Chỉ vài chục mA đi qua cơ thể đã có thể gây nguy hiểm – không chạm vào dây điện trần!',{c:12,dam:1})+K.chu(310,360,'Ứng dụng có kiểm soát: châm cứu điện, máy kích tim',{c:12})}
  return s},
 so:(v,st)=>{const I=st.k?v.I:0;const r=[['I',so(I,1)+' A']];if(v.td===1)r.push(['Nhiệt độ dây',so(st.T,0)+' °C']);if(v.td===3)r.push(['Ghim bị hút',String(st.k?Math.floor(v.I*5):0)]);if(v.td===4)r.push(['Thời gian (chạy nhanh ×60)',so(st.s,0)+' s'],['Đồng bám vào cực âm',so(v.I*st.s*64/(2*96500),3)+' g']);return r}});

/* ===================== Bài 24 – Ampe kế, vôn kế ===================== */
S.them({id:'vl8_ampe_von',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 24',ten:'Đo cường độ dòng điện và hiệu điện thế',
 mota:'Đổi số pin và đóng công tắc. Ampe kế (A) mắc nối tiếp đo cường độ dòng điện I (ampe, A); vôn kế (V) mắc song song hai đầu bóng đèn đo hiệu điện thế U (vôn, V); chốt + của dụng cụ đo nối về phía cực dương của nguồn. Hiệu điện thế càng lớn thì dòng điện qua đèn càng lớn, đèn càng sáng.',kt:[620,400],
 tham:{n:{min:1,max:4,buoc:1,mac:2,ten:'Số pin (1,5 V)'}},trangthai:()=>({k:1}),nut:[{ten:'Đóng/ngắt K',lam:(v,st)=>{st.k=1-st.k}}],
 ve:(v,st,t,K)=>{const U=st.k?1.5*v.n:0,I=U/7.5;let s='';const x0=40,y0=70,x1=320,y1=250;
  s+=K.gap([[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]],{w:2});s+=kdPin(K,110,y0,false)+K.chu(110,y0+30,'Nguồn '+so(1.5*v.n,1)+' V',{c:11})+kdK(K,230,y0,st.k)+K.chu(230,y0-22,'K',{c:13,dam:1});
  s+=K.tron(x1,160,15,{f:'#fff',w:2})+K.chu(x1,165,'A',{c:14,dam:1})+K.chu(x1+12,138,'−',{c:13,dam:1,m:'#1565c0',a:'start'})+K.chu(x1+12,190,'+',{c:13,dam:1,m:'#c62828',a:'start'});
  s+=kdDen(K,180,y1,I/0.8)+K.gap([[130,y1],[130,y1+60],[165,y1+60]],{w:1.6})+K.gap([[230,y1],[230,y1+60],[195,y1+60]],{w:1.6})+K.tron(180,y1+60,15,{f:'#fff',w:2})+K.chu(180,y1+65,'V',{c:14,dam:1})+K.chu(158,y1+86,'+',{c:13,dam:1,m:'#c62828'})+K.chu(202,y1+86,'−',{c:13,dam:1,m:'#1565c0'});
  s+=K.tron(130,y1,3,{f:'#000'})+K.tron(230,y1,3,{f:'#000'});
  s+=dongho(K,480,120,80,I,1,0.05,0.2,'A','GHĐ 1 A – ĐCNN 0,05 A')+dongho(K,480,300,80,U,6,0.5,1,'V','GHĐ 6 V – ĐCNN 0,5 V');
  s+=K.chu(180,30,st.k?'Đèn sáng: U = '+so(U,1)+' V, I = '+so(I,2)+' A':'K ngắt: I = 0, U = 0',{c:14,dam:1});return s},
 so:(v,st)=>{const U=st.k?1.5*v.n:0;return [['Số chỉ vôn kế U',so(U,1)+' V'],['Số chỉ ampe kế I',so(U/7.5,2)+' A'],['Ampe kế','mắc nối tiếp'],['Vôn kế','mắc song song với đèn']]}});

/* ===================== Bài 25 – Thực hành: bảng U – I ===================== */
S.them({id:'vl8_thuchanh_ui',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 25',ten:'Thực hành đo I và U – ghi bảng số liệu',
 mota:'Chỉnh hiệu điện thế của nguồn, đọc số chỉ ampe kế và vôn kế rồi bấm "Ghi kết quả" nhiều lần. Bảng số liệu và đồ thị cho thấy: hiệu điện thế giữa hai đầu đèn càng lớn thì cường độ dòng điện qua đèn càng lớn.',kt:[620,400],
 tham:{U:{min:0,max:6,buoc:0.5,mac:1.5,ten:'Nguồn điều chỉnh',dv:'V'}},trangthai:()=>({ds:[]}),
 nut:[{ten:'Ghi kết quả',lam:(v,st)=>{if(!st.ds.some(r=>r[0]===v.U))st.ds.push([v.U,Math.round(v.U/12*100)/100]);st.ds.sort((a,b)=>a[0]-b[0]);if(st.ds.length>8)st.ds.shift()}},{ten:'Xóa bảng',lam:(v,st)=>{st.ds=[]}}],
 ve:(v,st,t,K)=>{const I=v.U/12;let s='';s+=K.gap([[40,70],[260,70],[260,190],[40,190],[40,70]],{w:2})+kdPin(K,100,70,false)+K.chu(100,100,'Nguồn',{c:11})+kdDen(K,180,190,I/0.5)+K.tron(260,130,14,{f:'#fff',w:2})+K.chu(260,135,'A',{c:13,dam:1});
  s+=K.gap([[150,190],[150,240],[166,240]],{w:1.5})+K.gap([[210,190],[210,240],[194,240]],{w:1.5})+K.tron(180,240,14,{f:'#fff',w:2})+K.chu(180,245,'V',{c:13,dam:1});
  s+=R(K,40,280,100,40,{f:'#263238',r:6})+K.chu(90,307,so(v.U,1)+' V',{c:18,dam:1,m:'#b9f6ca'})+R(K,160,280,100,40,{f:'#263238',r:6})+K.chu(210,307,so(I,2)+' A',{c:18,dam:1,m:'#b9f6ca'})+K.chu(90,338,'Vôn kế',{c:11})+K.chu(210,338,'Ampe kế',{c:11});
  const ax=K.truc({x0:0,x1:6.5,y0:0,y1:0.55,X:330,Y:40,W:260,H:180,bx:1,by:0.1,tx:'U (V)',ty:'I (A)'});s+=ax.s;st.ds.forEach(r=>s+=K.tron(ax.px(r[0]),ax.py(r[1]),4,{f:'#c62828',m:'none'}));if(st.ds.length>1)s+=K.gap(st.ds.map(r=>[ax.px(r[0]),ax.py(r[1])]),{m:'#c62828',w:1.2,d:1});
  s+=K.tron(ax.px(v.U),ax.py(I),5,{m:'#1565c0',w:1.5});
  /* bảng */
  const y=262,c0=330;s+=R(K,c0,y,60,24,{f:'#e3f2fd',m:'#90a4ae',w:1})+K.chu(c0+30,y+17,'Lần đo',{c:11,dam:1});const n=st.ds.length;
  s+=R(K,c0,y+24,60,24,{f:'#e3f2fd',m:'#90a4ae',w:1})+K.chu(c0+30,y+41,'U (V)',{c:11,dam:1})+R(K,c0,y+48,60,24,{f:'#e3f2fd',m:'#90a4ae',w:1})+K.chu(c0+30,y+65,'I (A)',{c:11,dam:1});
  for(let i=0;i<8;i++){const x=c0+60+i*28,r=st.ds[i];s+=R(K,x,y,28,24,{f:'#e3f2fd',m:'#90a4ae',w:1})+K.chu(x+14,y+17,i+1,{c:11,dam:1})+R(K,x,y+24,28,24,{f:'#fff',m:'#90a4ae',w:1})+R(K,x,y+48,28,24,{f:'#fff',m:'#90a4ae',w:1});if(r)s+=K.chu(x+14,y+41,so(r[0],1),{c:10})+K.chu(x+14,y+65,so(r[1],2),{c:10})}
  s+=K.chu(150,24,'Đã ghi '+n+' lần đo',{c:14,dam:1});return s},
 so:(v,st)=>[['U',so(v.U,1)+' V'],['I',so(v.U/12,2)+' A'],['Số lần đã ghi',String(st.ds.length)],['Nhận xét',st.ds.length>1?'U tăng → I tăng':'Ghi thêm số liệu']]});

/* ===================== Bài 26 – Năng lượng nhiệt và nội năng ===================== */
const hat0=()=>{const p=[];let sd=7;const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280};for(let i=0;i<40;i++){const a=rnd()*2*Math.PI;p.push([50+rnd()*280,60+rnd()*260,Math.cos(a),Math.sin(a)])}return p};
S.them({id:'vl8_noinang',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 26',ten:'Nhiệt độ, chuyển động phân tử và nội năng',
 mota:'Đổi nhiệt độ và số phân tử, bấm Chạy. Nhiệt độ càng cao, các phân tử chuyển động càng nhanh. Nội năng của vật là tổng động năng và thế năng của các phân tử tạo nên vật: nhiệt độ càng cao hoặc vật càng nhiều phân tử thì nội năng càng lớn.',kt:[620,380],hoatHinh:true,
 tham:{T:{min:-50,max:250,buoc:10,mac:20,ten:'Nhiệt độ',dv:'°C'},N:{min:10,max:40,buoc:5,mac:20,ten:'Số phân tử'}},
 trangthai:()=>({p:hat0()}),
 buoc:(v,st,dt)=>{const sp=90*Math.sqrt((v.T+273)/293);st.p.forEach(q=>{q[0]+=q[2]*sp*dt;q[1]+=q[3]*sp*dt;if(q[0]<48){q[0]=96-q[0];q[2]=Math.abs(q[2])}if(q[0]>332){q[0]=664-q[0];q[2]=-Math.abs(q[2])}if(q[1]<58){q[1]=116-q[1];q[3]=Math.abs(q[3])}if(q[1]>322){q[1]=644-q[1];q[3]=-Math.abs(q[3])}})},
 ve:(v,st,t,K)=>{const TK=v.T+273,f=(TK-223)/300;let s=R(K,40,50,300,280,{f:mix('#e3f2fd','#ffebee',f),m:'#455a64',w:2.5});const sp=Math.sqrt(TK/293);
  for(let i=0;i<v.N;i++){const q=st.p[i];s+=K.tron(q[0],q[1],6,{f:mix('#1e88e5','#e53935',f),m:'#263238',w:1})+K.duong(q[0],q[1],q[0]-q[2]*14*sp,q[1]-q[3]*14*sp,{m:'#90a4ae',w:1})}
  s+=nhietke(K,380,60,300,v.T,-50,250,50);
  const U=v.N*TK/(20*293),hb=cl(U/3.6,0,1)*240;s+=R(K,470,60,60,240,{f:'#fff',m:'#455a64'})+R(K,470,300-hb,60,hb,{f:'#ff8a65',m:'none'})+K.chu(500,320,'Nội năng',{c:12,dam:1})+K.chu(500,338,'(tương đối)',{c:11})+K.chu(500,295-hb,so(U,2),{c:12,dam:1});
  s+=K.chu(190,30,'Nhiệt độ '+so(v.T,0)+' °C – '+v.N+' phân tử',{c:15,dam:1})+K.chu(190,355,'Vệt xám phía sau: càng dài, phân tử chuyển động càng nhanh',{c:11,m:'#607d8b'});return s},
 so:v=>{const TK=v.T+273;return [['Nhiệt độ',so(v.T,0)+' °C'],['Tốc độ phân tử (so với 20 °C)',so(Math.sqrt(TK/293),2)+' lần'],['Nội năng (so với 20 phân tử ở 20 °C)',so(v.N*TK/(20*293),2)+' lần']]}});

/* ===================== Bài 27 – Joulemeter ===================== */
S.them({id:'vl8_joulemeter',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 27',ten:'Thực hành đo năng lượng nhiệt bằng joulemeter',
 mota:'Chọn công suất dây đun và khối lượng nước, bấm Chạy (thời gian chạy nhanh ×20). Joulemeter cho biết năng lượng điện E = P·t đã chuyển thành năng lượng nhiệt cho nước (bỏ qua hao phí). Năng lượng cung cấp càng nhiều thì nước nóng lên càng nhiều; cùng năng lượng, nước càng ít thì càng nóng.',kt:[620,400],hoatHinh:true,
 tham:{P:{min:10,max:60,buoc:5,mac:40,ten:'Công suất dây đun',dv:'W'},m:{min:100,max:400,buoc:50,mac:200,ten:'Khối lượng nước',dv:'g'}},
 trangthai:()=>({s:0}),khiDoi:(v,st)=>{st.s=0},buoc:(v,st,dt)=>{const T=25+v.P*st.s/(v.m/1000*4200);if(T<100)st.s+=dt*20},
 ve:(v,st,t,K)=>{const E=v.P*st.s,T=Math.min(100,25+E/(v.m/1000*4200));let s='';const yw=330-v.m*0.45;
  s+=R(K,90,yw,180,330-yw,{f:mix('#bbdefb','#ffab91',(T-25)/75),m:'none'})+K.gap([[90,120],[90,330],[270,330],[270,120]],{w:2.5});
  s+=K.gap([[150,60],[150,300],[160,312],[170,300],[180,312],[190,300],[200,312],[210,300],[210,60]],{m:'#d84315',w:3})+K.chu(180,350,'Dây đun',{c:11});
  s+=nhietke(K,236,90,300,T,20,100,10);
  s+=R(K,360,70,220,130,{f:'#eceff1',m:'#455a64',r:10})+K.chu(470,92,'JOULEMETER',{c:12,dam:1})+R(K,380,102,180,40,{f:'#263238',r:4})+K.chu(470,130,nh(E,0)+' J',{c:20,dam:1,m:'#b9f6ca'})+K.chu(470,165,'P = '+v.P+' W   t = '+so(st.s,1)+' s',{c:12});
  s+=K.gap([[150,60],[150,40],[400,40],[400,70]],{w:1.5,m:'#c62828'})+K.gap([[210,60],[210,50],[540,50],[540,70]],{w:1.5,m:'#1565c0'});
  s+=K.chu(470,240,'Nhiệt độ nước: '+so(T,1)+' °C',{c:14,dam:1})+K.chu(470,264,'Δt = '+so(T-25,1)+' °C',{c:13})+K.chu(470,290,'E : Δt = '+(T-25>0.05?nh(E/(T-25),0)+' J/°C':'–'),{c:13});
  if(T>=100)s+=K.chu(470,320,'Nước đã sôi – dừng đo',{c:13,m:'#c62828',dam:1});return s},
 so:(v,st)=>{const E=v.P*st.s,T=Math.min(100,25+E/(v.m/1000*4200));return [['Thời gian t',so(st.s,1)+' s'],['E = P·t',nh(E,0)+' J'],['Nhiệt độ ban đầu','25 °C'],['Nhiệt độ hiện tại',so(T,1)+' °C'],['Δt',so(T-25,1)+' °C']]}});

/* ===================== Bài 28 – Dẫn nhiệt ===================== */
const VL28=[['Đồng',1.1e-4,'#d4883a'],['Nhôm',9.7e-5,'#b0bec5'],['Thép',1.2e-5,'#607d8b'],['Thủy tinh',3.4e-7,'#b2ebf2']];
const NX=30,DX=0.01,DINH=[5,10,15,20,25];
const thanh0=()=>({a:new Array(NX).fill(25),b:new Array(NX).fill(25),s:0});
const buocDN=(T,al,h)=>{const n=T.length,N=T.slice();N[0]=500;for(let i=1;i<n;i++){const r=i<n-1?T[i+1]:T[i];N[i]=T[i]+al*h/(DX*DX)*(T[i-1]-2*T[i]+r)-0.0015*h*(T[i]-25)}for(let i=0;i<n;i++)T[i]=N[i]};
S.them({id:'vl8_dannhiet',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 28',ten:'Dẫn nhiệt – so sánh hai thanh',
 mota:'Hai thanh dài 30 cm được đốt nóng ở một đầu, có các đinh gắn bằng sáp (sáp chảy ở 60 °C). Chọn chất làm hai thanh, bấm Chạy (×40). Nhiệt truyền dần từ đầu nóng sang đầu lạnh; kim loại (đồng, nhôm) dẫn nhiệt tốt, thủy tinh dẫn nhiệt kém nên đinh rơi chậm hoặc không rơi.',kt:[620,380],hoatHinh:true,
 tham:{va:{min:1,max:4,buoc:1,mac:1,ten:'Thanh trên (1–4)'},vb:{min:1,max:4,buoc:1,mac:3,ten:'Thanh dưới (1–4)'}},
 trangthai:thanh0,khiDoi:(v,st)=>{const o=thanh0();st.a=o.a;st.b=o.b;st.s=0},
 buoc:(v,st,dt)=>{const H=dt*40,n=Math.max(1,Math.ceil(H/0.3)),h=H/n;for(let i=0;i<n;i++){buocDN(st.a,VL28[v.va-1][1],h);buocDN(st.b,VL28[v.vb-1][1],h)}st.s+=H},
 ve:(v,st,t,K)=>{const X0=110,k=14;let s='';const thanh=(T,vl,y)=>{let r='';for(let i=0;i<NX;i++){const f=cl((T[i]-25)/300,0,1);r+=R(K,X0+i*k,y,k+0.5,16,{f:mix(vl[2],'#ff3d00',f),m:'none'})}r+=R(K,X0,y,NX*k,16,{m:'#263238',w:1.4})+K.chu(X0-36,y+12,vl[0],{c:12,dam:1,a:'end'});
   DINH.forEach(c=>{const Tc=T[c],roi=Tc>=60,x=X0+c*k;r+=roi?R(K,x-2,y+70,4,16,{f:'#616161',m:'none'})+K.tron(x,y+90,5,{f:'#fff9c4',m:'#f9a825',w:1}):R(K,x-2,y+16,4,18,{f:'#616161',m:'none'})+K.tron(x,y+36,5,{f:'#fff9c4',m:'#f9a825',w:1})});return r};
  s+=thanh(st.a,VL28[v.va-1],100)+thanh(st.b,VL28[v.vb-1],230)+lua(K,X0+8,138,0.8,true)+lua(K,X0+8,268,0.8,true)+R(K,X0-30,90,14,170,{f:'#8d6e63',m:'#4e342e'});
  for(let c=0;c<=30;c+=5)s+=K.chu(X0+c*k,90,c+' cm',{c:9,m:'#607d8b'});
  const roi=T=>DINH.filter(c=>T[c]>=60).length;s+=K.chu(310,30,'Thời gian: '+so(st.s,0)+' s',{c:15,dam:1})+K.chu(560,112,'Rơi: '+roi(st.a)+'/5',{c:12,dam:1})+K.chu(560,242,'Rơi: '+roi(st.b)+'/5',{c:12,dam:1});
  s+=K.chu(310,360,'Màu thanh: càng đỏ càng nóng',{c:11,m:'#607d8b'});return s},
 so:(v,st)=>{const roi=T=>DINH.filter(c=>T[c]>=60).length;return [['Thời gian',so(st.s,0)+' s'],[VL28[v.va-1][0]+' (trên): đinh rơi',roi(st.a)+'/5'],[VL28[v.vb-1][0]+' (dưới): đinh rơi',roi(st.b)+'/5'],['t tại 10 cm (trên)',so(st.a[10],0)+' °C'],['t tại 10 cm (dưới)',so(st.b[10],0)+' °C']]}});

/* ===================== Bài 28 – Đối lưu ===================== */
const vet0=()=>{const p=[];for(let i=0;i<36;i++)p.push([0.68+0.14*((i*7)%6)/6,0.84-0.12*((i*5)%4)/4]);return {p,w:0,lua:1}};
S.them({id:'vl8_doiluu',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 28',ten:'Đối lưu trong chất lỏng',
 mota:'Đun nóng một góc đáy cốc nước có vài hạt thuốc tím, bấm Chạy. Lớp nước ở dưới nóng lên, nở ra, nhẹ hơn nên đi lên; lớp nước lạnh ở trên nặng hơn đi xuống, tạo thành dòng đối lưu. Tắt lửa thì dòng đối lưu yếu dần.',kt:[600,400],hoatHinh:true,
 trangthai:vet0,nut:[{ten:'Bật/tắt đèn cồn',lam:(v,st)=>{st.lua=1-st.lua}},{ten:'Thả thêm thuốc tím',lam:(v,st)=>{for(let i=0;i<12;i++)st.p.push([0.68+0.14*Math.random(),0.72+0.14*Math.random()]);if(st.p.length>120)st.p.splice(0,st.p.length-120)}}],
 buoc:(v,st,dt)=>{st.w+=((st.lua?1:0)-st.w)*dt*0.5;const W=st.w*0.35;st.p.forEach(q=>{const x=q[0],y=q[1],u=-Math.PI*Math.sin(Math.PI*x)*Math.cos(Math.PI*y),w=Math.PI*Math.cos(Math.PI*x)*Math.sin(Math.PI*y);q[0]=cl(x+u*W*dt*0.6,0.02,0.98);q[1]=cl(y+w*W*dt*0.6,0.02,0.98)})},
 ve:(v,st,t,K)=>{const X=120,Y=80,W=300,H=260;let s=R(K,X,Y,W,H,{f:'#e3f2fd',m:'none'});
  /* sắc ấm ở cột bên phải */
  if(st.w>0.05)s+=`<defs><linearGradient id="dlg" x1="0" x2="1"><stop offset="0" stop-color="#e3f2fd" stop-opacity="0"/><stop offset="1" stop-color="#ffab91" stop-opacity="${(0.7*st.w).toFixed(2)}"/></linearGradient></defs><rect x="${X+W/2}" y="${Y}" width="${W/2}" height="${H}" fill="url(#dlg)"/>`;
  s+=K.gap([[X,Y-30],[X,Y+H],[X+W,Y+H],[X+W,Y-30]],{w:3});
  st.p.forEach(q=>s+=K.tron(X+q[0]*W,Y+q[1]*H,3.2,{f:'#8e24aa',m:'none'}));
  if(st.w>0.1){const a=st.w;s+=op(a,K.mui(X+W-40,Y+H-40,X+W-40,Y+50,'#e53935',2.2)+K.mui(X+W-60,Y+30,X+60,Y+30,'#90a4ae',1.8)+K.mui(X+40,Y+50,X+40,Y+H-40,'#1e88e5',2.2)+K.mui(X+60,Y+H-25,X+W-60,Y+H-25,'#90a4ae',1.8));
   s+=K.chu(X+W+12,Y+120,'Nước nóng',{a:'start',c:12,m:'#e53935'})+K.chu(X+W+12,Y+136,'đi lên',{a:'start',c:12,m:'#e53935'})+K.chu(X-12,Y+120,'Nước lạnh',{a:'end',c:12,m:'#1e88e5'})+K.chu(X-12,Y+136,'đi xuống',{a:'end',c:12,m:'#1e88e5'})}
  s+=lua(K,X+W-50,Y+H+26,0.85,st.lua===1);s+=K.chu(300,30,st.lua?'Đang đun nóng góc đáy bên phải':'Đã tắt lửa – dòng đối lưu yếu dần',{c:15,dam:1});return s},
 so:(v,st)=>[['Đèn cồn',st.lua?'Đang cháy':'Đã tắt'],['Cường độ dòng đối lưu',so(st.w*100,0)+' %'],['Số hạt màu',String(st.p.length)]]});

/* ===================== Bài 28 – Bức xạ nhiệt ===================== */
S.them({id:'vl8_bucxa',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 28',ten:'Bức xạ nhiệt – mặt tối và mặt sáng',
 mota:'Đèn sợi đốt chiếu vào hai bình giống nhau, một bình sơn đen, một bình sơn trắng. Đổi khoảng cách, bấm Chạy (×30). Bức xạ nhiệt truyền theo đường thẳng (kể cả trong chân không); vật có bề mặt sẫm màu, xù xì hấp thụ bức xạ nhiệt tốt hơn nên nóng lên nhanh hơn; càng gần nguồn càng nóng nhanh.',kt:[620,380],hoatHinh:true,
 tham:{d:{min:20,max:60,buoc:5,mac:30,ten:'Khoảng cách tới đèn',dv:'cm'}},trangthai:()=>({Td:25,Tt:25,s:0}),khiDoi:(v,st)=>{st.Td=25;st.Tt=25;st.s=0},
 buoc:(v,st,dt)=>{const H=dt*30,I=900/(v.d*v.d);st.Td+=(0.95*I*0.08-0.002*(st.Td-25))*H;st.Tt+=(0.25*I*0.08-0.002*(st.Tt-25))*H;st.s+=H},
 ve:(v,st,t,K)=>{const Lx=310,Ly=80,k=4.2,xd=Lx-v.d*k*0.8,xt=Lx+v.d*k*0.8,yb=230;let s='';
  s+=den(K,Lx,Ly,1,26)+R(K,Lx-10,Ly-48,20,22,{f:'#90a4ae',m:'#455a64'})+K.duong(Lx,Ly-48,Lx,10,{w:1.5});
  for(let i=0;i<4;i++){const f=(t*0.8+i/4)%1;[[xd,yb],[xt,yb]].forEach(([x,y])=>{const px=Lx+(x-Lx)*f,py=Ly+(y-Ly)*f;s+=op(1-f*0.6,K.tron(px,py,3,{f:'#ff7043',m:'none'}))})}
  s+=K.duong(Lx,Ly,xd,yb,{m:'#ffab91',d:1,w:1})+K.duong(Lx,Ly,xt,yb,{m:'#ffab91',d:1,w:1});
  const binh=(x,mau,ten,T)=>R(K,x-35,yb-40,70,110,{f:mau,m:'#263238',r:10})+R(K,x-6,yb-80,12,40,{f:'#fff',m:'#607d8b'})+K.chu(x,yb+100,ten,{c:12,dam:1})+K.chu(x,yb+118,so(T,1)+' °C',{c:13,dam:1,m:'#c62828'})+nhietke(K,x+60,yb-80,yb+60,T,20,70,10);
  s+=binh(xd,'#212121','Bình sơn đen',st.Td)+binh(xt,'#fafafa','Bình sơn trắng',st.Tt);
  s+=K.chu(310,370,'Thời gian: '+so(st.s,0)+' s',{c:13});return s},
 so:(v,st)=>[['Thời gian',so(st.s,0)+' s'],['Bình đen',so(st.Td,1)+' °C'],['Bình trắng',so(st.Tt,1)+' °C'],['Chênh lệch',so(st.Td-st.Tt,1)+' °C']]});

/* ===================== Bài 29 – Sự nở dài của chất rắn ===================== */
const NO29=[['Nhôm',23e-6,'#b0bec5'],['Đồng',17e-6,'#d4883a'],['Thép',12e-6,'#607d8b'],['Thủy tinh chịu nhiệt',3.3e-6,'#b2ebf2']];
S.them({id:'vl8_no_ran',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 29',ten:'Sự nở dài của chất rắn',
 mota:'Thanh dài 1 m ở 20 °C. Chọn chất, kéo thanh trượt nhiệt độ: thanh dài thêm Δl (kim chỉ phóng đại độ dãn). Chất rắn nở ra khi nóng lên, co lại khi lạnh đi; các chất rắn khác nhau nở vì nhiệt khác nhau.',kt:[620,360],
 tham:{c:{min:1,max:4,buoc:1,mac:1,ten:'Chất (1–4)'},T:{min:-20,max:120,buoc:5,mac:100,ten:'Nhiệt độ',dv:'°C'}},
 ve:(v,st,t,K)=>{const c=NO29[v.c-1],dT=v.T-20,dl=c[1]*1000*dT,k=40,XE=470,px=dl*k;let s='';
  s+=R(K,30,140,30,80,{f:'#8d6e63',m:'#4e342e'})+R(K,60,170,XE-60+px,20,{f:mix(c[2],'#ff5722',cl(dT/100,0,1)*0.6),m:'#263238',w:1.4});
  const yr=205;s+=R(K,XE-1.2*k-6,yr,3.7*k+12,26,{f:'#fffde7',m:'#795548',w:1});for(let q=-12;q<=25;q++){const x=XE+q/10*k;s+=K.duong(x,yr,x,yr+(q%5===0?12:6),{w:q%10===0?1.4:0.8})}
  for(let q=-1;q<=2;q+=1)s+=K.chu(XE+q*k,yr+24,so(q,1),{c:10});s+=K.chu(XE+0.4*k,yr+44,'Thước phóng đại (mm), mỗi vạch 0,1 mm',{c:11,m:'#795548'});
  s+=K.mui(XE+px,yr-12,XE+px,yr-1,'#c62828',1.6)+K.duong(XE,150,XE,yr,{m:'#9e9e9e',d:1,w:1})+K.chu(XE,145,'đầu thanh ở 20 °C',{c:10,m:'#757575'});
  s+=K.chu(300,40,c[0]+': Δl = α·l₀·Δt',{c:15,dam:1})+K.chu(300,66,'= '+so(c[1]*1e6,1)+'·10⁻⁶ · 1000 mm · '+so(dT,0)+' °C = '+so(dl,3)+' mm',{c:13});
  s+=K.chu(250,290,'Chiều dài: l = '+so(1000+dl,3)+' mm',{c:14,dam:1,m:'#c62828'})+K.chu(250,316,dT>0?'Nóng lên → nở ra':dT<0?'Lạnh đi → co lại':'Ở 20 °C',{c:13});
  s+=K.chu(250,345,'(Độ dãn Δl trên hình được vẽ phóng đại: 1 mm ứng với 1 vạch lớn của thước)',{c:11,m:'#607d8b'});return s},
 so:v=>{const c=NO29[v.c-1],dT=v.T-20,dl=c[1]*1000*dT;return [['Chất',c[0]],['Δt',so(dT,0)+' °C'],['Δl',so(dl,3)+' mm'],['l',so(1000+dl,3)+' mm']]}});

/* ===================== Bài 29 – Băng kép ===================== */
S.them({id:'vl8_bangkep',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 29',ten:'Băng kép đồng – thép và bộ ổn nhiệt',
 mota:'Băng kép gồm lá đồng và lá thép tán chặt. Kéo thanh trượt nhiệt độ: khi nóng lên đồng nở nhiều hơn thép nên băng kép cong về phía thép; khi lạnh đi cong về phía đồng. Ứng dụng: tự ngắt mạch điện trong bàn là, nồi cơm điện khi quá nóng.',kt:[620,380],
 tham:{T:{min:-40,max:220,buoc:5,mac:20,ten:'Nhiệt độ',dv:'°C'},n:{min:100,max:200,buoc:10,mac:150,ten:'Nhiệt độ ngắt mạch',dv:'°C'}},
 ve:(v,st,t,K)=>{const dT=v.T-20,kap=1.5*(17e-6-12e-6)*dT/1e-3,L=0.1,sc=3000,X0=150,Y0=200,amp=5;let s='';
  const yA=sx=>Y0-amp*kap*sx*sx/2*sc,pts=off=>{const r=[];for(let i=0;i<=30;i++){const sx=L*i/30;r.push([X0+sx*sc,yA(sx)+off])}return r};
  s+=R(K,X0-40,Y0-30,40,60,{f:'#8d6e63',m:'#4e342e'})+K.gap(pts(-5),{m:'#607d8b',w:9})+K.gap(pts(5),{m:'#d4883a',w:9});
  s+=K.chu(X0+120,yA(0.04)-16,'Thép',{c:12,dam:1,m:'#37474f'})+K.chu(X0+120,yA(0.04)+26,'Đồng',{c:12,dam:1,m:'#a0522d'});
  const xt=X0+L*sc,tipY=yA(L),ytx=Y0-amp*1.5*5e-6*(v.n-20)/1e-3*L*L/2*sc+10,lien=v.T<v.n,top=lien?tipY+10:ytx,base=Y0+110;
  s+=R(K,xt-16,top,12,Math.max(0,base-top),{f:'#ffe082',m:'#5d4037',w:1})+R(K,xt-22,base,24,10,{f:'#8d6e63',m:'#4e342e'})+K.chu(xt+8,base+4,'Tiếp điểm (lò xo)',{a:'start',c:11});
  s+=K.gap([[X0-20,Y0+30],[X0-20,320],[250,320]],{w:1.6})+kdPin(K,270,320,false)+K.gap([[290,320],[372,320]],{w:1.6})+den(K,390,320,lien?0.8:0,16)+K.gap([[408,320],[xt-10,320],[xt-10,base+10]],{w:1.6})+K.chu(390,354,'Bộ phận đun / đèn báo',{c:11});
  s+=K.chu(310,30,dT>0?'Nóng lên: băng kép cong về phía thép':dT<0?'Lạnh đi: băng kép cong về phía đồng':'Ở 20 °C băng kép thẳng',{c:15,dam:1});
  s+=K.chu(310,56,lien?'Băng kép tì vào tiếp điểm → mạch kín, vẫn đun nóng':'Băng kép rời tiếp điểm → tự ngắt mạch',{c:12,m:lien?'#2e7d32':'#c62828'});
  s+=K.chu(310,375,'(Độ cong được phóng đại '+amp+' lần)',{c:11,m:'#607d8b'});return s},
 so:v=>{const dT=v.T-20,kap=1.5*5e-6*dT/1e-3,y=kap*0.01/2*1000;return [['Δt',so(dT,0)+' °C'],['Độ võng đầu băng (dài 10 cm, dày 1 mm)',so(y,2)+' mm'],['Cong về phía',dT>0?'thép':dT<0?'đồng':'thẳng'],['Trạng thái mạch',v.T>=v.n?'Ngắt':'Đóng']]}});

/* ===================== Bài 29 – Nở vì nhiệt của chất lỏng, chất khí ===================== */
const NO29b=[['Nước',2.1e-4,'#64b5f6'],['Rượu',1.1e-3,'#ef5350'],['Không khí',1/273,'#ffffff']];
S.them({id:'vl8_no_longkhi',mon:'Khoa học tự nhiên',lop:[8],bai:'Bài 29',ten:'Sự nở vì nhiệt của chất lỏng và chất khí',
 mota:'Ba bình cầu 100 cm³ cắm ống nhỏ tiết diện 0,5 cm², đựng nước, rượu và không khí (có giọt nước màu làm chỉ thị), cùng được làm nóng thêm Δt. Mực chất lỏng (giọt màu) dâng lên: chất khí nở vì nhiệt nhiều hơn chất lỏng, chất lỏng khác nhau nở khác nhau.',kt:[620,400],
 tham:{dt:{min:-10,max:30,buoc:1,mac:20,ten:'Nhiệt độ tăng thêm Δt',dv:'°C'}},
 ve:(v,st,t,K)=>{let s='';const yb=320,k=6,y0=157;NO29b.forEach((c,i)=>{const x=110+i*200,dV=100*c[1]*v.dt,h=dV/0.5,yl=y0-h*k;
  s+=R(K,x-6,10,12,200,{f:'#fff',m:'#607d8b'});const khi=i===2;s+=K.tron(x,yb-50,55,{f:khi?'#f5f5f5':c[2],m:'#455a64',w:2});
  if(!khi)s+=R(K,x-4,yl,8,yb-104-yl,{f:c[2],m:'none'});else s+=R(K,x-4,yl-8,8,8,{f:'#7e57c2',m:'none'});
  for(let q=-8;q<=24;q+=2){const y=y0-q*k;s+=K.duong(x+6,y,x+(q%10?11:16),y,{w:1});if(q%10===0)s+=K.chu(x+20,y+4,q,{c:9,a:'start'})}
  s+=K.duong(x-22,y0,x-6,y0,{m:'#9e9e9e',d:1,w:1});s+=K.chu(x,yb+30,c[0],{c:13,dam:1})+K.chu(x,yb+50,(h>=0?'dâng ':'tụt ')+so(Math.abs(h),2)+' cm',{c:12,m:'#c62828'})});
  s+=K.chu(310,394,'Δt = '+so(v.dt,0)+' °C – mực ban đầu ở vạch 0 (cm)',{c:14,dam:1});return s},
 so:v=>NO29b.map(c=>[c[0]+': ΔV = '+so(100*c[1]*v.dt,2)+' cm³',(100*c[1]*v.dt/0.5>=0?'dâng ':'tụt ')+so(Math.abs(100*c[1]*v.dt/0.5),2)+' cm'])});
})();
;
/* TLGV_SIM – nhóm vl9: KHTN 9 (Kết nối tri thức) – phần Vật lí: năng lượng cơ học (động năng, thế năng, cơ năng, công, công suất), ánh sáng (khúc xạ, phản xạ toàn phần, lăng kính, tán sắc, màu sắc vật, thấu kính, đo tiêu cự, kính lúp), điện (điện trở, định luật Ohm, nối tiếp, song song, công suất điện, tiền điện), điện từ (cảm ứng điện từ, máy phát xoay chiều, tác dụng của dòng xoay chiều), năng lượng (nhiệt điện than, pin Mặt Trời, điện gió, thuỷ điện).
   Quy ước: P = 10·m (lấy g ≈ 10 N/kg) như SGK; mọi số đo tính bằng công thức, hoạt hình tích phân phương trình chuyển động. */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM,KK=S.K,M='Khoa học tự nhiên';
const so=(x,d)=>String(KK.so(x,d==null?2:d)).replace(/^([^0-9]*)(\d{4,})/,(m,a,b)=>a+b.replace(/\B(?=(\d{3})+(?!\d))/g,'.'));
const kep=(x,a,b)=>Math.max(a,Math.min(b,x));
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
const G=10;
const ngan=x=>{const r=String(Math.round(Math.abs(x)));return (x<0?'−':'')+r.replace(/\B(?=(\d{3})+(?!\d))/g,'.')};
const jun=x=>Math.abs(x)>=1e6?so(x/1e6,2)+' MJ':Math.abs(x)>=1e4?so(x/1e3,1)+' kJ':so(x,1)+' J';
const oat=x=>Math.abs(x)>=1e6?so(x/1e6,2)+' MW':Math.abs(x)>=1e4?so(x/1e3,2)+' kW':so(x,1)+' W';
const nor=(x,y)=>{const L=Math.hypot(x,y)||1;return [x/L,y/L]};
const lo=(x1,y1,x2,y2,m,w,op,d)=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${m}" stroke-width="${w||2}" stroke-opacity="${(+op).toFixed(2)}"${d?' stroke-dasharray="5 4"':''}/>`;
/* mũi tên nhỏ giữa đoạn – chỉ chiều truyền của tia sáng */
const muiG=(x1,y1,x2,y2,m,op)=>{const L=Math.hypot(x2-x1,y2-y1);if(L<26)return '';const a=Math.atan2(y2-y1,x2-x1),c=Math.cos(a),s=Math.sin(a),xm=(x1+x2)/2,ym=(y1+y2)/2;
 return `<polygon points="${(xm+6*c).toFixed(1)},${(ym+6*s).toFixed(1)} ${(xm-5*c-4.5*s).toFixed(1)},${(ym-5*s+4.5*c).toFixed(1)} ${(xm-5*c+4.5*s).toFixed(1)},${(ym-5*s-4.5*c).toFixed(1)}" fill="${m}" fill-opacity="${op==null?1:op}"/>`};
const tia=(x1,y1,x2,y2,m,w,op)=>lo(x1,y1,x2,y2,m,w||2,op==null?1:op)+muiG(x1,y1,x2,y2,m,op);
const khuat=(x1,y1,x2,y2,m)=>lo(x1,y1,x2,y2,m||'#757575',1.3,1,1);
const raBien=(x,y,dx,dy,W,H)=>{let tm=1e9;if(dx>1e-9)tm=Math.min(tm,(W-x)/dx);if(dx<-1e-9)tm=Math.min(tm,-x/dx);if(dy>1e-9)tm=Math.min(tm,(H-y)/dy);if(dy<-1e-9)tm=Math.min(tm,-y/dy);if(!(tm<1e8)||tm<0)tm=0;return [x+dx*tm,y+dy*tm]};
/* cung tròn theo góc màn hình (độ, chiều kim đồng hồ vì trục y hướng xuống) */
const cung=(cx,cy,r,a1,a2,o)=>{const n=24,p=[];for(let k=0;k<=n;k++){const a=rad(a1+(a2-a1)*k/n);p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}return KK.gap(p,o||{m:'#555',w:1.2})};
/* cột năng lượng */
const cot=(K,x,yd,hm,w,gt,max,mau,nhan)=>{const h=max>1e-12?kep(gt/max,0,1.08)*hm:0;return K.hcn(x,yd-hm,w,hm,{f:'#f5f5f5',m:'#cfd8dc',w:1})+(h>0.3?K.hcn(x,yd-h,w,h,{f:mau,m:mau,w:1}):'')+K.chu(x+w/2,yd+15,nhan,{c:12,dam:1})};
const rk4=(f,y,h)=>{const a=f(y),b=f(y.map((v,i)=>v+h/2*a[i])),c=f(y.map((v,i)=>v+h/2*b[i])),d=f(y.map((v,i)=>v+h*c[i]));return y.map((v,i)=>v+h/6*(a[i]+2*b[i]+2*c[i]+d[i]))};
/* khúc xạ dạng vectơ: d (đơn vị) gặp mặt có pháp tuyến n, từ chiết suất n1 sang n2 */
const khucxaVec=(d,n,n1,n2)=>{let c=d[0]*n[0]+d[1]*n[1],nn=n;if(c>0){nn=[-n[0],-n[1]];c=-c}const ci=-c,eta=n1/n2,k=1-eta*eta*(1-ci*ci);
 if(k<0)return {d:[d[0]+2*ci*nn[0],d[1]+2*ci*nn[1]],tp:true,i:Math.acos(kep(ci,-1,1)),nn};const ct=Math.sqrt(k);return {d:[eta*d[0]+(eta*ci-ct)*nn[0],eta*d[1]+(eta*ci-ct)*nn[1]],tp:false,i:Math.acos(kep(ci,-1,1)),r:Math.acos(kep(ct,-1,1)),nn}};
/* dò tia qua đa giác trong suốt chiết suất nv (ngoài là không khí) */
const doVet=(o,d,poly,nv,W,H,maxB)=>{let p=o,dir=nor(d[0],d[1]),trong=false;const pts=[p],su=[];
 for(let b=0;b<(maxB||6);b++){let best=null;for(let k=0;k<poly.length;k++){const a=poly[k],c=poly[(k+1)%poly.length],ex=c[0]-a[0],ey=c[1]-a[1],den=dir[0]*ey-dir[1]*ex;if(Math.abs(den)<1e-12)continue;
   const t=((a[0]-p[0])*ey-(a[1]-p[1])*ex)/den,u=((a[0]-p[0])*dir[1]-(a[1]-p[1])*dir[0])/den;if(t>1e-6&&u>=0&&u<=1&&(!best||t<best.t))best={t,k,ex,ey}}
  if(!best)break;const q=[p[0]+dir[0]*best.t,p[1]+dir[1]*best.t];pts.push(q);const n=nor(-best.ey,best.ex),r=khucxaVec(dir,n,trong?nv:1,trong?1:nv);su.push({q,k:best.k,tp:r.tp,i:r.i,r:r.r,trong,nn:r.nn});
  dir=nor(r.d[0],r.d[1]);if(!r.tp)trong=!trong;p=q}
 pts.push(raBien(p[0],p[1],dir[0],dir[1],W,H));return {pts,su,d:dir}};
/* dòng điện chạy trên dây (chấm vàng theo chiều quy ước) */
const dongChay=(K,pts,I,t,kc)=>{kc=kc||28;let L=0;const ds=[];for(let k=1;k<pts.length;k++){const l=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);ds.push(l);L+=l}
 if(L<1)return '';const off=((t*I*70)%kc+kc)%kc;let s='';for(let d=off;d<L;d+=kc){let r=d,k=0;while(k<ds.length-1&&r>ds[k]){r-=ds[k];k++}const f=ds[k]>0?r/ds[k]:0;s+=K.tron(pts[k][0]+(pts[k+1][0]-pts[k][0])*f,pts[k][1]+(pts[k+1][1]-pts[k][1])*f,3,{f:'#fdd835',m:'#f57f17',w:1})}return s};
const pin=(K,x,y,doc)=>/* nguồn điện: vạch dài mảnh (+) bên trái, vạch ngắn đậm (−) bên phải */K.hcn(x-14,y-16,28,32,{f:'#fff',m:'#fff'})+K.duong(x-5,y-15,x-5,y+15,{w:2})+K.duong(x+5,y-8,x+5,y+8,{w:5})+K.chu(x-12,y-18,'+',{c:13,dam:1})+K.chu(x+13,y-18,'−',{c:13,dam:1});
const dientro=(K,x,y,w,nhan)=>K.hcn(x-w/2,y-11,w,22,{f:'#fff',w:2})+K.chu(x,y+5,nhan,{c:12,dam:1});
const dongho=(K,x,y,chu,doc,mau)=>K.tron(x,y,15,{f:'#fff',m:mau||'#000',w:2})+K.chu(x,y+5,chu,{c:13,dam:1,m:mau||'#000'})+(doc!=null?K.chu(x,y-21,doc,{c:12,m:mau||'#000',dam:1}):'');

/* ======================= CHƯƠNG 1 – NĂNG LƯỢNG CƠ HỌC ======================= */
/* 1) Bài 2 – Động năng */
S.them({id:'vl9_dongnang',mon:M,lop:[9],bai:'Bài 2',ten:'Động năng của ô tô: Wđ = ½·m·v²',mota:'Kéo thanh trượt khối lượng m và tốc độ v, bấm Chạy để xe chuyển động. Động năng tỉ lệ thuận với khối lượng và với bình phương tốc độ: m gấp đôi thì Wđ gấp đôi, v gấp đôi thì Wđ gấp bốn; xe đứng yên (v = 0) thì Wđ = 0.',kt:[620,320],hoatHinh:true,
 tham:{m:{min:100,max:2000,buoc:50,mac:1000,ten:'Khối lượng m',dv:'kg'},v:{min:0,max:30,buoc:1,mac:10,ten:'Tốc độ v',dv:'m/s'}},
 ve:(v,st,t,K)=>{const Wd=0.5*v.m*v.v*v.v,Wmax=0.5*2000*900;let s=K.chu(310,26,'Wđ = ½ · m · v² = ½ · '+ngan(v.m)+' · '+so(v.v,0)+'² = '+ngan(Wd)+' J',{c:16,dam:1,m:'#c62828'});
  s+=K.hcn(0,120,620,80,{f:'#78909c',m:'#78909c'})+K.hcn(0,200,620,6,{f:'#9e9e9e',m:'#9e9e9e'});const dich=(t*v.v*12)%60;for(let x=-60+dich;x<640;x+=60)s+=K.hcn(x,158,30,4,{f:'#fff',m:'#fff',w:0.5});
  const Lc=80+50*v.m/2000,X=((t*v.v*12+Lc+100)%(620+Lc+40))-Lc-20,y=178;
  s+=K.hcn(X,y-30,Lc,26,{f:'#1e88e5',m:'#0d47a1',r:6})+K.da([[X+Lc*0.25,y-30],[X+Lc*0.35,y-50],[X+Lc*0.75,y-50],[X+Lc*0.85,y-30]],{f:'#90caf9',m:'#0d47a1'})+K.hcn(X+Lc-6,y-24,6,6,{f:'#fff176',m:'#f9a825',w:1});
  const qua=(t*v.v*12)/12;[X+Lc*0.22,X+Lc*0.8].forEach(cx=>{s+=K.tron(cx,y,12,{f:'#263238',m:'#000'})+K.tron(cx,y,5,{f:'#b0bec5',m:'#b0bec5'});for(let k=0;k<3;k++){const a=qua+k*2.094;s+=K.duong(cx,y,cx+10*Math.cos(a),y+10*Math.sin(a),{m:'#b0bec5',w:1.4})}});
  if(v.v>0)for(let k=0;k<3;k++)s+=K.duong(X-12-k*4,y-24+k*8,X-12-k*4-10-v.v,y-24+k*8,{m:'#eceff1',w:2});
  s+=K.mui(X+Lc+4,y-60,X+Lc+14+v.v*3,y-60,'#2e7d32',2)+K.chu(X+Lc+6,y-68,'v',{a:'start',ng:1,m:'#2e7d32',c:15});
  /* thanh năng lượng */const bx=70,bw=500;s+=K.chu(bx-8,262,'Wđ',{a:'end',dam:1,c:14})+K.hcn(bx,248,bw,20,{f:'#f5f5f5',m:'#b0bec5',w:1})+K.hcn(bx,248,bw*Wd/Wmax,20,{f:'#ef6c00',m:'#ef6c00',w:1});
  for(let k=0;k<=4;k++){const x=bx+bw*k/4;s+=K.duong(x,268,x,274,{w:1})+K.chu(x,290,so(Wmax*k/4/1000,0)+' kJ',{c:11})}return s},
 so:v=>{const Wd=0.5*v.m*v.v*v.v;return [['m',ngan(v.m)+' kg'],['v',so(v.v,0)+' m/s = '+so(v.v*3.6,1)+' km/h'],['v²',so(v.v*v.v,0)+' m²/s²'],['Wđ = ½·m·v²',ngan(Wd)+' J'],['Nếu v gấp đôi',ngan(4*Wd)+' J (gấp 4)'],['Nếu m gấp đôi',ngan(2*Wd)+' J (gấp 2)']]}});

/* 2) Bài 2 – Thế năng trọng trường */
S.them({id:'vl9_thenang',mon:M,lop:[9],bai:'Bài 2',ten:'Thế năng trọng trường: Wt = P·h',mota:'Kéo thùng hàng lên cao (hoặc kéo thanh trượt h, m). Chọn mốc thế năng ở mặt đất: Wt = P·h với P = 10·m. Vật càng nặng, ở càng cao thì thế năng càng lớn; vật ở mặt đất có Wt = 0.',kt:[600,380],
 tham:{m:{min:0.5,max:10,buoc:0.5,mac:2,ten:'Khối lượng m',dv:'kg'},h:{min:0,max:5,buoc:0.1,mac:2,ten:'Độ cao h',dv:'m'}},
 ve:(v,st,t,K)=>{const yd=345,sc=56,yb=yd-v.h*sc,P=10*v.m,Wt=P*v.h;let s=K.hcn(0,yd,600,35,{f:'#a1887f',m:'#795548'})+K.chu(560,368,'mặt đất (mốc thế năng)',{a:'end',c:12,m:'#fff',dam:1});
  /* thước */s+=K.duong(110,yd,110,yd-5*sc,{w:2});for(let k=0;k<=5;k++)s+=K.duong(104,yd-k*sc,116,yd-k*sc,{w:1.4})+K.chu(98,yd-k*sc+4,k+' m',{a:'end',c:12});
  /* cần cẩu */s+=K.duong(250,0,250,yb-40,{m:'#455a64',w:1.6})+K.tron(250,yb-40,4,{f:'#455a64',m:'#455a64'});
  const a=24+8*Math.sqrt(v.m);s+=K.hcn(250-a/2,yb-a,a,a,{f:'#ffb74d',m:'#e65100',r:3})+K.chu(250,yb-a/2+5,so(v.m,1)+' kg',{c:11,dam:1});
  if(v.h>0.05){s+=K.duong(300,yb,300,yd,{m:'#1565c0',w:1.2,d:1})+K.mui(300,yb+(yd-yb)/2,300,yb+2,'#1565c0',1.4)+K.mui(300,yb+(yd-yb)/2,300,yd-2,'#1565c0',1.4)+K.chu(308,yb+(yd-yb)/2+5,'h = '+so(v.h,1)+' m',{a:'start',m:'#1565c0',dam:1})}
  {const lP=18+P*0.3,yP=yb-a/2+lP;s+=K.mui(250,yb-a/2,250,yP,'#c62828',2)+K.chu(258,yP-2,'P',{a:'start',m:'#c62828',ng:1,c:15,dam:1})}
  /* cột Wt */s+=cot(K,480,yd-10,250,44,Wt,500,'#43a047','Wt')+K.chu(502,yd-10-kep(Wt/500,0,1)*250-6,so(Wt,1)+' J',{c:12,dam:1});
  s+=K.chu(300,26,'Wt = P · h = '+so(P,0)+' · '+so(v.h,1)+' = '+so(Wt,1)+' J',{a:'start',c:15,dam:1,m:'#2e7d32'});return s},
 diem:[{id:'thung',vitri:v=>[250,345-v.h*56-14],keo:(v,st,x,y)=>{v.h=Math.round(kep((345-y-14)/56,0,5)*10)/10}}],
 so:v=>{const P=10*v.m;return [['m',so(v.m,1)+' kg'],['P = 10·m',so(P,0)+' N'],['h',so(v.h,1)+' m'],['Wt = P·h',so(P*v.h,1)+' J']]}});

/* 3) Bài 3 – Cơ năng: con lắc */
const conlacTheta=(v,st)=>st.th==null?rad(v.a0):st.th;
S.them({id:'vl9_conlac',mon:M,lop:[9],bai:'Bài 3',ten:'Cơ năng của con lắc được bảo toàn',mota:'Chọn chiều dài dây, góc thả, khối lượng (có thể kéo quả nặng khi dừng) rồi bấm Chạy. Khi lên cao thế năng tăng, động năng giảm và ngược lại; nếu bỏ qua lực cản thì cơ năng W = Wđ + Wt không đổi. Có lực cản: cơ năng giảm dần, chuyển hoá thành nhiệt năng.',kt:[620,370],hoatHinh:true,
 tham:{L:{min:0.5,max:2,buoc:0.1,mac:1.5,ten:'Chiều dài dây',dv:'m'},a0:{min:5,max:50,buoc:1,mac:40,ten:'Góc thả α₀',dv:'°'},m:{min:0.1,max:1,buoc:0.1,mac:0.5,ten:'Khối lượng m',dv:'kg'},c:{min:0,max:0.3,buoc:0.05,mac:0,ten:'Lực cản',dv:''}},
 trangthai:()=>({th:null,om:0}),khiDoi:(v,st)=>{st.th=null;st.om=0},
 buoc:(v,st,dt)=>{if(st.th==null){st.th=rad(v.a0);st.om=0}const n=20,h=dt/n;let y=[st.th,st.om];const f=q=>[q[1],-G/v.L*Math.sin(q[0])-v.c*q[1]];for(let k=0;k<n;k++)y=rk4(f,y,h);st.th=y[0];st.om=y[1]},
 ve:(v,st,t,K)=>{const px=225,py=28,sc=130,th=conlacTheta(v,st),L=v.L*sc,bx=px+L*Math.sin(th),by=py+L*Math.cos(th),r=7+v.m*9;
  const h=v.L*(1-Math.cos(th)),vv=v.L*Math.abs(st.om||0),Wd=0.5*v.m*vv*vv,Wt=G*v.m*h,W0=G*v.m*v.L*(1-Math.cos(rad(v.a0))),W=Wd+Wt;
  let s=K.hcn(px-60,py-10,120,10,{f:'#8d6e63',m:'#5d4037'});const a0=rad(v.a0);s+=cung(px,py,L,90-v.a0,90+v.a0,{m:'#90a4ae',w:1.2,d:1});
  s+=K.duong(px,py,px,py+L+18,{m:'#b0bec5',w:1,d:1})+K.duong(px-L*Math.sin(a0)-10,py+L,px+L*Math.sin(a0)+10,py+L,{m:'#43a047',w:1,d:1})+K.chu(px-L*Math.sin(a0)-10,py+L+14,'mốc thế năng',{a:'start',c:11,m:'#2e7d32'});
  s+=K.duong(px,py,bx,by,{w:1.6})+K.tron(bx,by,r,{f:'#e53935',m:'#b71c1c'});
  const yd=322;s+=cot(K,452,yd,250,30,Wd,W0,'#ef6c00','Wđ')+cot(K,494,yd,250,30,Wt,W0,'#43a047','Wt')+cot(K,536,yd,250,30,W,W0,'#1e88e5','W')+cot(K,578,yd,250,30,Math.max(0,W0-W),W0,'#8d6e63','Q');
  s+=K.chu(536,48,'(Q: nhiệt năng)',{c:10,m:'#6d4c41'});return s},
 diem:[{id:'qua',vitri:(v,st)=>{const th=conlacTheta(v,st);return [225+v.L*130*Math.sin(th),28+v.L*130*Math.cos(th)]},keo:(v,st,x,y)=>{v.a0=Math.round(kep(Math.abs(deg(Math.atan2(x-225,y-28))),5,50));st.th=null;st.om=0}}],
 so:(v,st)=>{const th=conlacTheta(v,st),h=v.L*(1-Math.cos(th)),vv=v.L*Math.abs(st.om||0),Wd=0.5*v.m*vv*vv,Wt=G*v.m*h,W0=G*v.m*v.L*(1-Math.cos(rad(v.a0)));
  return [['Góc lệch',so(deg(th),1)+'°'],['Độ cao h',so(h,3)+' m'],['Tốc độ v',so(vv,2)+' m/s'],['Wđ = ½mv²',so(Wd,3)+' J'],['Wt = 10m·h',so(Wt,3)+' J'],['W = Wđ + Wt',so(Wd+Wt,3)+' J'],['W ban đầu',so(W0,3)+' J']]}});

/* 4) Bài 3 – Cơ năng: ván trượt trong lòng máng có gờ */
const vtF=(v,x)=>{const u=x-1.5,e=Math.exp(-u*u/0.5);return {f:v.H*x*x/16+v.B*e,f1:v.H*x/8-4*u*v.B*e,f2:v.H/8+v.B*e*(16*u*u-4)}};
const vtX=(v,st)=>st.x==null?v.x0:st.x;
const vtGo=v=>{let g=null;for(let x=-1;x<=3.99;x+=0.01){const a=vtF(v,x),b=vtF(v,x+0.01);if(a.f1>0&&b.f1<=0){g=b.f;break}}return g};
S.them({id:'vl9_vantruot',mon:M,lop:[9],bai:'Bài 3',ten:'Ván trượt trong lòng máng – bảo toàn cơ năng',mota:'Kéo điểm thả (hoặc thanh trượt) để chọn độ cao ban đầu, chỉnh độ cao gờ rồi bấm Chạy. Không có ma sát: người trượt lên tới đúng độ cao ban đầu (đường đứt nét), chỉ vượt được gờ khi gờ thấp hơn độ cao ban đầu. Có ma sát: cơ năng giảm, chuyển thành nhiệt năng.',kt:[620,380],hoatHinh:true,
 tham:{x0:{min:-4,max:-0.5,buoc:0.1,mac:-4,ten:'Vị trí thả x₀',dv:'m'},H:{min:2,max:5,buoc:0.5,mac:4,ten:'Độ sâu lòng máng',dv:'m'},B:{min:0,max:3,buoc:0.1,mac:1.8,ten:'Độ cao gờ',dv:'m'},m:{min:30,max:80,buoc:5,mac:50,ten:'Khối lượng',dv:'kg'},c:{min:0,max:0.3,buoc:0.05,mac:0,ten:'Ma sát',dv:''}},
 trangthai:()=>({x:null,xd:0}),khiDoi:(v,st)=>{st.x=null;st.xd=0},
 buoc:(v,st,dt)=>{if(st.x==null){st.x=v.x0;st.xd=0}const n=40,h=dt/n;let y=[st.x,st.xd];const f=q=>{const a=vtF(v,q[0]);return [q[1],-(G*a.f1+a.f1*a.f2*q[1]*q[1])/(1+a.f1*a.f1)-v.c*q[1]]};for(let k=0;k<n;k++)y=rk4(f,y,h);st.x=kep(y[0],-4,4);st.xd=(y[0]<=-4&&y[1]<0)||(y[0]>=4&&y[1]>0)?0:y[1]},
 ve:(v,st,t,K)=>{const sx=x=>40+(x+4)*55,sy=y=>335-y*55,x=vtX(v,st),a=vtF(v,x),a0=vtF(v,v.x0);let p=[];for(let k=0;k<=160;k++){const xx=-4+8*k/160;p.push([sx(xx),sy(vtF(v,xx).f)])}
  let s=`<path d="M${p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L')} L${sx(4)} 370 L${sx(-4)} 370 Z" fill="#d7ccc8" stroke="#5d4037" stroke-width="2.5"/>`;
  s+=K.duong(sx(-4),sy(a0.f),sx(4),sy(a0.f),{m:'#1e88e5',w:1,d:1})+K.chu(sx(4),sy(a0.f)-5,'độ cao ban đầu '+so(a0.f,2)+' m',{a:'end',c:11,m:'#1565c0'});
  const nl=Math.sqrt(1+a.f1*a.f1),Nx=-a.f1/nl,Ny=-1/nl,X=sx(x),Y=sy(a.f);s+=K.duong(X-14/nl,Y-14*a.f1/nl*-1,X+14/nl,Y+14*a.f1/nl*-1,{m:'#3e2723',w:4})+K.tron(X+12*Nx,Y+12*Ny,9,{f:'#7e57c2',m:'#4527a0'})+K.tron(X+28*Nx,Y+28*Ny,6,{f:'#ffcc80',m:'#e65100',w:1.2});
  const W0=G*v.m*a0.f,vv2=st.xd*st.xd*(1+a.f1*a.f1),Wd=0.5*v.m*vv2,Wt=G*v.m*a.f,W=Wd+Wt;const yd=330;
  s+=cot(K,498,yd,250,24,Wd,W0,'#ef6c00','Wđ')+cot(K,528,yd,250,24,Wt,W0,'#43a047','Wt')+cot(K,558,yd,250,24,W,W0,'#1e88e5','W')+cot(K,588,yd,250,24,Math.max(0,W0-W),W0,'#8d6e63','Q');return s},
 diem:[{id:'tha',vitri:(v,st)=>{const x=vtX(v,st);return [40+(x+4)*55,335-vtF(v,x).f*55-10]},keo:(v,st,x)=>{v.x0=Math.round(kep((x-40)/55-4,-4,-0.5)*10)/10;st.x=null;st.xd=0}}],
 so:(v,st)=>{const x=vtX(v,st),a=vtF(v,x),a0=vtF(v,v.x0),vv=Math.abs(st.xd)*Math.sqrt(1+a.f1*a.f1),Wd=0.5*v.m*vv*vv,Wt=G*v.m*a.f,W0=G*v.m*a0.f,gm=vtGo(v);
  return [['Độ cao h',so(a.f,2)+' m'],['Tốc độ v',so(vv,2)+' m/s'],['Wđ',ngan(Wd)+' J'],['Wt = 10m·h',ngan(Wt)+' J'],['W = Wđ + Wt',ngan(Wd+Wt)+' J'],['W ban đầu',ngan(W0)+' J'],['Đỉnh gờ',gm==null?'không có gờ':so(gm,2)+' m'],['Vượt gờ?',gm==null?'–':a0.f>gm+0.01?'được (h₀ > đỉnh gờ)':'không (h₀ ≤ đỉnh gờ)']]}});

/* 5) Bài 4 – Công cơ học */
S.them({id:'vl9_cong',mon:M,lop:[9],bai:'Bài 4',ten:'Công cơ học: A = F·s',mota:'Chọn lực kéo F và quãng đường s rồi bấm Chạy. Lực kéo cùng phương chuyển động thực hiện công A = F·s (đơn vị J). Trọng lực P vuông góc với phương chuyển động nên không thực hiện công.',kt:[620,300],hoatHinh:true,
 tham:{F:{min:0,max:500,buoc:10,mac:200,ten:'Lực kéo F',dv:'N'},s:{min:1,max:10,buoc:0.5,mac:6,ten:'Quãng đường s',dv:'m'}},
 ve:(v,st,t,K)=>{const sc=40,x0=40,d=v.F>0?Math.min(v.s,1.2*t):0,xb=x0+d*sc,yd=210;let s=K.hcn(0,yd,620,40,{f:'#bcaaa4',m:'#8d6e63'});
  s+=K.duong(x0,yd-80,x0,yd+12,{m:'#1565c0',w:1,d:1})+K.duong(x0+v.s*sc,yd-80,x0+v.s*sc,yd+12,{m:'#1565c0',w:1,d:1})+K.mui(x0+v.s*sc/2,yd+28,x0+2,yd+28,'#1565c0',1.3)+K.mui(x0+v.s*sc/2,yd+28,x0+v.s*sc-2,yd+28,'#1565c0',1.3)+K.chu(x0+v.s*sc/2,yd+24,'s = '+so(v.s,1)+' m',{m:'#fff',dam:1});
  s+=K.hcn(xb,yd-50,60,50,{f:'#ffb74d',m:'#e65100',r:3});const lF=v.F*0.18;if(v.F>0)s+=K.mui(xb+60,yd-25,xb+62+lF,yd-25,'#c62828',2.5)+K.chu(xb+64+lF,yd-32,'F',{a:'start',ng:1,dam:1,c:16,m:'#c62828'});
  s+=K.mui(xb+30,yd-25,xb+30,yd+10,'#6a1b9a',1.8)+K.chu(xb+38,yd+4,'P',{a:'start',ng:1,c:14,m:'#6a1b9a',dam:1});
  if(d>0)s+=K.duong(x0,yd-62,xb,yd-62,{m:'#2e7d32',w:3})+K.chu(x0+2,yd-68,'đã đi '+so(d,2)+' m',{a:'start',c:12,m:'#2e7d32'});
  s+=K.chu(310,30,'A = F · s = '+so(v.F,0)+' · '+so(v.s,1)+' = '+ngan(v.F*v.s)+' J',{c:16,dam:1,m:'#c62828'})+K.chu(310,54,'Công đã thực hiện tới lúc này: F · '+so(d,2)+' = '+ngan(v.F*d)+' J',{c:13,m:'#2e7d32'});return s},
 so:(v,st,t)=>{const d=v.F>0?Math.min(v.s,1.2*t):0;return [['F',so(v.F,0)+' N'],['s',so(v.s,1)+' m'],['A = F·s',ngan(v.F*v.s)+' J'],['Đã đi',so(d,2)+' m'],['Công đã thực hiện',ngan(v.F*d)+' J'],['Công của trọng lực P','0 J (P ⊥ phương chuyển động)']]}});

/* 6) Bài 4 – Công suất: so sánh hai cần cẩu */
S.them({id:'vl9_congsuat',mon:M,lop:[9],bai:'Bài 4',ten:'Công suất: 𝒫 = A : t – máy nào mạnh hơn?',mota:'Hai cần cẩu nâng thùng hàng lên cùng độ cao h. Chỉnh khối lượng và thời gian nâng của mỗi máy rồi bấm Chạy. Công nâng A = P·h = 10·m·h; công suất 𝒫 = A : t cho biết công thực hiện trong 1 giây – máy có công suất lớn hơn làm việc nhanh hơn (mạnh hơn).',kt:[620,360],hoatHinh:true,
 tham:{h:{min:2,max:20,buoc:1,mac:10,ten:'Độ cao h',dv:'m'},mA:{min:100,max:1000,buoc:50,mac:500,ten:'Máy A: m',dv:'kg'},tA:{min:5,max:60,buoc:1,mac:20,ten:'Máy A: t',dv:'s'},mB:{min:100,max:1000,buoc:50,mac:800,ten:'Máy B: m',dv:'kg'},tB:{min:5,max:60,buoc:1,mac:40,ten:'Máy B: t',dv:'s'}},
 ve:(v,st,t,K)=>{const yd=330,sc=11;let s=K.hcn(0,yd,620,30,{f:'#a1887f',m:'#795548'});const tt=t*4;/* thời gian mô phỏng nhanh gấp 4 */
  const may=(x,m,T,ten,mau)=>{const fr=Math.min(1,tt/T),yh=yd-v.h*sc;let q=K.hcn(x-6,50,12,yd-50,{f:'#fbc02d',m:'#f57f17'})+K.duong(x,56,x+110,56,{m:'#f57f17',w:5})+K.duong(x-40,56,x,56,{m:'#f57f17',w:5})+K.hcn(x-52,52,16,18,{f:'#616161',m:'#424242'});
   const yc=yd-fr*v.h*sc,a=18+m/40;q+=K.duong(x+95,56,x+95,yc-a,{w:1.2})+K.hcn(x+95-a/2,yc-a,a,a,{f:mau,m:'#333',r:2})+K.chu(x+95,yc-a/2+4,so(m,0)+' kg',{c:10,m:'#fff',dam:1});
   q+=K.duong(x+60,yh,x+130,yh,{m:'#1565c0',w:1,d:1})+K.chu(x+20,40,ten,{c:15,dam:1,m:mau})+K.chu(x+20,yd+22,fr>=1?'xong sau '+so(T,0)+' s':'đang nâng… '+so(Math.min(tt,T),1)+' s',{c:12,m:'#fff',dam:1});return q};
  s+=may(120,v.mA,v.tA,'Máy A','#1e88e5')+may(420,v.mB,v.tB,'Máy B','#e53935');s+=K.chu(310,yd-v.h*sc-6,'h = '+so(v.h,0)+' m',{c:12,m:'#1565c0'});s+=K.chu(310,24,'(thời gian chạy nhanh gấp 4 lần)',{c:11,m:'#78909c'});return s},
 so:v=>{const AA=10*v.mA*v.h,AB=10*v.mB*v.h,PA=AA/v.tA,PB=AB/v.tB;return [['A của máy A',ngan(AA)+' J'],['𝒫 máy A = A : t',oat(PA)],['A của máy B',ngan(AB)+' J'],['𝒫 máy B = A : t',oat(PB)],['Mạnh hơn',Math.abs(PA-PB)<1e-9?'như nhau':PA>PB?'Máy A':'Máy B']]}});

/* ======================= CHƯƠNG 2 – ÁNH SÁNG ======================= */
const tenMT=n=>Math.abs(n-1)<0.005?'không khí':Math.abs(n-1.33)<0.015?'nước':Math.abs(n-1.5)<0.015?'thuỷ tinh':Math.abs(n-2.42)<0.015?'kim cương':'';
/* 7) Bài 5 – Khúc xạ ánh sáng */
S.them({id:'vl9_khucxa',mon:M,lop:[9],bai:'Bài 5',ten:'Định luật khúc xạ ánh sáng',mota:'Kéo đầu tia tới (hoặc thanh trượt i) và đổi chiết suất n của môi trường bên dưới. Tia khúc xạ nằm trong mặt phẳng tới, ở bên kia pháp tuyến; ánh sáng đi từ không khí vào môi trường chiết suất lớn hơn thì r < i, và tỉ số sin i : sin r luôn bằng n.',kt:[600,400],
 tham:{i:{min:0,max:89,buoc:1,mac:45,ten:'Góc tới i',dv:'°'},n:{min:1,max:2.42,buoc:0.01,mac:1.33,ten:'Chiết suất n',dv:''}},
 ve:(v,st,t,K)=>{const ox=300,oy=200,R=180,i=rad(v.i),sr=Math.sin(i)/v.n,r=Math.asin(sr);let s=K.hcn(0,oy,600,200,{f:'#e3f2fd',m:'#e3f2fd'})+K.duong(0,oy,600,oy,{m:'#1565c0',w:2});
  s+=K.duong(ox,20,ox,380,{m:'#757575',w:1.2,d:1})+K.chu(ox+6,30,'N',{a:'start',ng:1})+K.chu(ox+6,378,'N′',{a:'start',ng:1});
  s+=K.chu(14,26,'Không khí (n = 1)',{a:'start',c:13,dam:1})+K.chu(14,390,'Môi trường 2: n = '+so(v.n,2)+(tenMT(v.n)?' ('+tenMT(v.n)+')':''),{a:'start',c:13,dam:1,m:'#0d47a1'});
  const sx=ox-R*Math.sin(i),sy=oy-R*Math.cos(i);s+=tia(sx,sy,ox,oy,'#d32f2f',2.4)+tia(ox,oy,ox+R*Math.sin(i),oy-R*Math.cos(i),'#d32f2f',1.4,0.3)+tia(ox,oy,ox+R*Math.sin(r),oy+R*Math.cos(r),'#d32f2f',2.4);
  if(v.i>0)s+=cung(ox,oy,52,-90-v.i,-90,{m:'#d32f2f',w:1.3})+K.chu(ox+68*Math.cos(rad(-90-v.i/2)),oy+68*Math.sin(rad(-90-v.i/2))+5,'i',{ng:1,c:15,dam:1,m:'#d32f2f'});
  if(v.i>0)s+=cung(ox,oy,46,90-deg(r),90,{m:'#1565c0',w:1.3})+K.chu(ox+62*Math.cos(rad(90-deg(r)/2)),oy+62*Math.sin(rad(90-deg(r)/2))+5,'r',{ng:1,c:15,dam:1,m:'#1565c0'});
  s+=K.chu(sx+(sx<60?8:0),sy-8,'S',{ng:1,dam:1,c:15,a:sx<60?'start':'middle'})+K.chu(ox-8,oy+18,'I',{ng:1,dam:1,a:'end'})+K.chu(ox+R*Math.sin(i)*0.85+10,oy-R*Math.cos(i)*0.85,'tia phản xạ (yếu)',{a:'start',c:11,m:'#e57373'})+K.chu(ox+R*Math.sin(r)*0.8+10,oy+R*Math.cos(r)*0.8,'tia khúc xạ',{a:'start',c:12,m:'#c62828',dam:1});return s},
 diem:[{id:'S',vitri:v=>[300-180*Math.sin(rad(v.i)),200-180*Math.cos(rad(v.i))],keo:(v,st,x,y)=>{v.i=Math.round(kep(deg(Math.atan2(300-x,Math.max(0.01,200-y))),0,89))}}],
 so:v=>{const si=Math.sin(rad(v.i)),sr=si/v.n,r=deg(Math.asin(sr));return [['Góc tới i',so(v.i,0)+'°'],['Góc khúc xạ r',so(r,1)+'°'],['sin i',so(si,3)],['sin r',so(sr,3)],['sin i : sin r',v.i>0?so(si/sr,2):'–'],['Chiết suất n',so(v.n,2)]]}});

/* 8) Bài 5 – Đáy bể nước trông nông hơn */
const dosauI=(xs,ys,xe,ye,y0,n)=>{let a=xs,b=xe;for(let k=0;k<60;k++){const m=(a+b)/2,sr=(m-xs)/Math.hypot(m-xs,ys-y0),si=(xe-m)/Math.hypot(xe-m,y0-ye);if(si-n*sr>0)a=m;else b=m}return (a+b)/2};
S.them({id:'vl9_dosau',mon:M,lop:[9],bai:'Bài 5',ten:'Vì sao đáy bể trông nông hơn?',mota:'Kéo mắt người quan sát, đổi độ sâu h của viên sỏi. Tia sáng từ sỏi S ló ra không khí bị khúc xạ, lệch xa pháp tuyến; mắt nhìn theo đường kéo dài nên thấy ảnh S′ cao hơn S. Nhìn gần vuông góc mặt nước thì độ sâu biểu kiến h′ ≈ h : n; nhìn càng xiên, S′ càng nổi lên.',kt:[600,380],
 tham:{h:{min:0.5,max:3.5,buoc:0.1,mac:2,ten:'Độ sâu h',dv:'m'},n:{min:1,max:1.6,buoc:0.01,mac:1.33,ten:'Chiết suất n',dv:''},ex:{min:240,max:550,buoc:1,mac:470,ten:'Vị trí mắt (ngang)',dv:''}},
 ve:(v,st,t,K)=>{const y0=120,sc=70,xs=170,ys=y0+v.h*sc,xe=v.ex,ye=50;let s=K.hcn(0,y0,600,260,{f:'#b3e5fc',m:'#b3e5fc'})+K.duong(0,y0,600,y0,{m:'#0277bd',w:2})+K.chu(590,y0+18,'nước (n = '+so(v.n,2)+')',{a:'end',c:12,m:'#01579b',dam:1})+K.chu(590,y0-8,'không khí',{a:'end',c:12});
  const xi=dosauI(xs,ys,xe,ye,y0,v.n),yp=y0+(xi-xs)*(y0-ye)/Math.max(1e-6,xe-xi);
  s+=K.duong(xi,y0-60,xi,y0+60,{m:'#9e9e9e',w:1,d:1})+tia(xs,ys,xi,y0,'#e53935',2.2)+tia(xi,y0,xe,ye,'#e53935',2.2)+khuat(xi,y0,xs,yp,'#e53935')+K.duong(xs,ys,xs,y0-20,{m:'#9e9e9e',w:1,d:1});
  s+=`<ellipse cx="${xs}" cy="${ys-6}" rx="14" ry="8" fill="#8d6e63" stroke="#4e342e" stroke-width="1.4"/>`+`<ellipse cx="${xs}" cy="${(yp-6).toFixed(1)}" rx="14" ry="8" fill="none" stroke="#4e342e" stroke-width="1.2" stroke-dasharray="4 3"/>`;
  s+=K.chu(xs-22,ys,'S',{a:'end',ng:1,dam:1,c:15})+K.chu(xs-22,yp,'S′',{a:'end',ng:1,dam:1,c:15,m:'#6d4c41'})+K.chu(xi+6,y0-6,'I',{a:'start',ng:1,dam:1});
  s+=K.duong(60,y0,60,ys,{m:'#1565c0',w:1})+K.chu(56,(y0+ys)/2,'h',{a:'end',ng:1,dam:1,m:'#1565c0'})+K.duong(90,y0,90,yp,{m:'#6d4c41',w:1})+K.chu(96,(y0+yp)/2+4,'h′',{a:'start',ng:1,dam:1,m:'#6d4c41'});
  /* mắt */s+=`<ellipse cx="${xe+14}" cy="${ye-12}" rx="15" ry="9" fill="#fff" stroke="#333" stroke-width="1.5"/>`+K.tron(xe+10,ye-10,4,{f:'#333',m:'#333'})+K.chu(xe+14,ye-28,'mắt',{c:11});return s},
 diem:[{id:'mat',vitri:v=>[v.ex+12,38],keo:(v,st,x)=>{v.ex=Math.round(kep(x-12,240,550))}}],
 so:v=>{const y0=120,sc=70,xs=170,ys=y0+v.h*sc,xe=v.ex,ye=50,xi=dosauI(xs,ys,xe,ye,y0,v.n),yp=y0+(xi-xs)*(y0-ye)/Math.max(1e-6,xe-xi),r=deg(Math.atan2(xi-xs,ys-y0)),i=deg(Math.atan2(xe-xi,y0-ye));
  return [['Độ sâu thật h',so(v.h,2)+' m'],['Góc khúc xạ trong nước',so(r,1)+'°'],['Góc ló ra không khí',so(i,1)+'°'],['Độ sâu biểu kiến h′',so((yp-y0)/sc,2)+' m'],['h : n (nhìn vuông góc)',so(v.h/v.n,2)+' m']]}});

/* 9) Bài 6 – Phản xạ toàn phần */
const fresnel=(n1,n2,i)=>{const si=n1*Math.sin(i)/n2;if(si>=1)return 1;const ci=Math.cos(i),ct=Math.sqrt(1-si*si),rs=(n1*ci-n2*ct)/(n1*ci+n2*ct),rp=(n2*ci-n1*ct)/(n2*ci+n1*ct);return (rs*rs+rp*rp)/2};
S.them({id:'vl9_toanphan',mon:M,lop:[9],bai:'Bài 6',ten:'Phản xạ toàn phần',mota:'Ánh sáng đi từ thuỷ tinh (chiết suất n) ra không khí. Tăng dần góc tới i: tia khúc xạ yếu dần, tia phản xạ mạnh dần; khi i ≥ góc tới hạn i_th (sin i_th = 1 : n) thì không còn tia khúc xạ – toàn bộ ánh sáng bị phản xạ (phản xạ toàn phần).',kt:[600,400],
 tham:{i:{min:0,max:89,buoc:1,mac:30,ten:'Góc tới i',dv:'°'},n:{min:1.2,max:2.42,buoc:0.01,mac:1.5,ten:'Chiết suất n',dv:''}},
 ve:(v,st,t,K)=>{const ox=300,oy=200,R=180,i=rad(v.i),ith=deg(Math.asin(1/v.n)),sr=v.n*Math.sin(i),Rf=fresnel(v.n,1,i);let s=K.hcn(0,oy,600,200,{f:'#e0f2f1',m:'#e0f2f1'})+K.duong(0,oy,600,oy,{m:'#00695c',w:2});
  s+=K.duong(ox,20,ox,380,{m:'#757575',w:1.2,d:1})+K.chu(14,26,'Không khí (n = 1)',{a:'start',c:13,dam:1})+K.chu(14,390,'Thuỷ tinh / môi trường: n = '+so(v.n,2),{a:'start',c:13,dam:1,m:'#004d40'});
  const tx=ox-R*Math.sin(rad(ith)),ty=oy+R*Math.cos(rad(ith));s+=lo(ox,oy,tx,ty,'#9e9e9e',1.2,1,1)+K.chu(ox-120*Math.sin(rad(ith))-6,oy+120*Math.cos(rad(ith))+4,'i_th = '+so(ith,1)+'°',{c:11,m:'#616161',a:'end'});
  const sx=ox-R*Math.sin(i),sy=oy+R*Math.cos(i);s+=tia(sx,sy,ox,oy,'#d32f2f',2.4);
  s+=tia(ox,oy,ox+R*Math.sin(i),oy+R*Math.cos(i),'#d32f2f',2.4,0.2+0.8*Rf);
  if(sr<1){const r=Math.asin(sr);s+=tia(ox,oy,ox+R*Math.sin(r),oy-R*Math.cos(r),'#d32f2f',2.4,Math.max(0.12,1-Rf))+K.chu(ox+R*Math.sin(r)*0.8+8,oy-R*Math.cos(r)*0.8,'tia khúc xạ',{a:'start',c:12,m:'#c62828'})}
  else s+=K.chu(450,80,'KHÔNG CÓ TIA KHÚC XẠ',{c:15,dam:1,m:'#c62828'})+K.chu(450,100,'→ phản xạ toàn phần',{c:13,m:'#c62828'});
  if(v.i>0)s+=cung(ox,oy,50,90,90+v.i,{m:'#d32f2f',w:1.3})+K.chu(ox+66*Math.cos(rad(90+v.i/2)),oy+66*Math.sin(rad(90+v.i/2))+5,'i',{ng:1,c:15,dam:1,m:'#d32f2f'});
  s+=K.chu(ox+R*Math.sin(i)*0.8+8,oy+R*Math.cos(i)*0.8+14,'tia phản xạ',{a:'start',c:12,m:'#c62828'});return s},
 diem:[{id:'S',vitri:v=>[300-180*Math.sin(rad(v.i)),200+180*Math.cos(rad(v.i))],keo:(v,st,x,y)=>{v.i=Math.round(kep(deg(Math.atan2(300-x,Math.max(0.01,y-200))),0,89))}}],
 so:v=>{const ith=deg(Math.asin(1/v.n)),sr=v.n*Math.sin(rad(v.i)),Rf=fresnel(v.n,1,rad(v.i));return [['Góc tới i',so(v.i,0)+'°'],['Góc tới hạn i_th',so(ith,1)+'°'],['Góc khúc xạ r',sr<1?so(deg(Math.asin(sr)),1)+'°':'không có'],['Phần ánh sáng phản xạ',so(Rf*100,1)+' %'],['Hiện tượng',sr<1?'khúc xạ + phản xạ một phần':'phản xạ toàn phần']]}});

/* 10) Bài 6 – Ứng dụng: sợi quang (cáp quang) */
const capQuang=v=>{const a=rad(v.a),b=Math.asin(Math.sin(a)/v.n1),y1=110,y2=170,xE=600;let x=80,y=140,dy=1;const p=[[80,140]];const thc=Math.asin(Math.min(1,v.n2/v.n1)),th=Math.PI/2-b,tp=Math.sin(th)>=v.n2/v.n1-1e-12;let ro=null;
 if(b<1e-6){p.push([xE,140]);return {p,b,th,thc,tp:true,ro}}
 for(let k=0;k<80;k++){const yb=dy>0?y2:y1,dx=Math.abs(yb-y)/Math.tan(b);if(x+dx>=xE){p.push([xE,y+dy*(xE-x)*Math.tan(b)]);break}x+=dx;y=yb;p.push([x,y]);if(!tp){const r=Math.asin(Math.min(1,v.n1*Math.sin(th)/v.n2));ro={x,y,r,dy};break}dy=-dy}
 return {p,b,th,thc,tp,ro}};
S.them({id:'vl9_capquang',mon:M,lop:[9],bai:'Bài 6',ten:'Ánh sáng truyền trong sợi quang',mota:'Lõi sợi quang có chiết suất n₁ lớn hơn chiết suất n₂ của vỏ. Chỉnh góc chiếu α và bấm Chạy: nếu góc tới mặt lõi – vỏ lớn hơn góc tới hạn thì tia sáng phản xạ toàn phần liên tiếp và đi hết sợi; chiếu quá xiên thì ánh sáng khúc xạ ra ngoài lõi và bị mất.',kt:[620,300],hoatHinh:true,
 tham:{a:{min:0,max:70,buoc:1,mac:20,ten:'Góc chiếu α',dv:'°'},n1:{min:1.4,max:1.7,buoc:0.01,mac:1.5,ten:'Lõi n₁',dv:''},n2:{min:1,max:1.49,buoc:0.01,mac:1.45,ten:'Vỏ n₂',dv:''}},
 ve:(v,st,t,K)=>{const c=capQuang(v);let s=K.hcn(80,88,520,104,{f:'#e0f7fa',m:'#80deea',w:1})+K.hcn(80,110,520,60,{f:'#b2ebf2',m:'#00838f',w:1.4})+K.chu(590,82,'vỏ (n₂ = '+so(v.n2,2)+')',{a:'end',c:12,m:'#006064'})+K.chu(590,165,'lõi (n₁ = '+so(v.n1,2)+')',{a:'end',c:12,m:'#006064',dam:1});
  const a=rad(v.a),sx=80-110*Math.cos(a),sy=140-110*Math.sin(a);s+=tia(sx,sy,80,140,'#d32f2f',2.2)+K.duong(30,140,80,140,{m:'#9e9e9e',w:1,d:1});if(v.a>0)s+=cung(80,140,36,180,180+v.a,{m:'#d32f2f',w:1.2})+K.chu(80-50*Math.cos(a/2),140-50*Math.sin(a/2)+4,'α',{ng:1,dam:1,m:'#d32f2f'});
  for(let k=1;k<c.p.length;k++)s+=tia(c.p[k-1][0],c.p[k-1][1],c.p[k][0],c.p[k][1],'#d32f2f',2);
  if(c.ro){const {x,y,r,dy}=c.ro,yc=dy>0?192:88,xc=x+Math.abs(yc-y)*Math.tan(r),sa=v.n1*Math.sin(c.th);s+=tia(x,y,xc,yc,'#d32f2f',2,0.9);if(sa<1){const a2=Math.asin(sa);s+=tia(xc,yc,xc+150*Math.sin(a2),yc+dy*150*Math.cos(a2),'#d32f2f',2,0.9)}s+=K.chu(Math.min(560,x+30),dy>0?245:40,'ánh sáng thoát ra ngoài lõi → bị mất',{c:13,dam:1,m:'#c62828'})}
  else{const L=c.p[c.p.length-1],sg=L[1]-c.p[c.p.length-2][1]>0?1:-1;s+=tia(L[0],L[1],618,L[1]+sg*18*Math.tan(a),'#d32f2f',2)+K.chu(340,240,'phản xạ toàn phần liên tiếp – ánh sáng đi hết sợi quang',{c:13,dam:1,m:'#2e7d32'})}
  /* xung sáng chạy */let Ls=0;const seg=[];for(let k=1;k<c.p.length;k++){const l=Math.hypot(c.p[k][0]-c.p[k-1][0],c.p[k][1]-c.p[k-1][1]);seg.push(l);Ls+=l}if(Ls>0){let d=(t*260)%Ls,k=0;while(k<seg.length-1&&d>seg[k]){d-=seg[k];k++}const f=seg[k]?d/seg[k]:0;s+=K.tron(c.p[k][0]+(c.p[k+1][0]-c.p[k][0])*f,c.p[k][1]+(c.p[k+1][1]-c.p[k][1])*f,5,{f:'#ffeb3b',m:'#f57f17'})}return s},
 so:v=>{const c=capQuang(v);return [['Góc khúc xạ ở đầu sợi',so(deg(c.b),1)+'°'],['Góc tới mặt lõi – vỏ',so(deg(c.th),1)+'°'],['Góc tới hạn (sin = n₂ : n₁)',v.n2<v.n1?so(deg(c.thc),1)+'°':'không có'],['Kết quả',c.tp?'phản xạ toàn phần':'ánh sáng lọt ra vỏ']]}});

/* 11) Bài 7 – Lăng kính: đường truyền tia sáng đơn sắc */
const langKinh=(v,ax,ay,hh)=>{const hw=hh*Math.tan(rad(v.A/2)),BL=[ax-hw,ay+hh],BR=[ax+hw,ay+hh],P=[ax-hw*0.4,ay+hh*0.4],nO=nor(-hh,-hw),di=[-nO[0],-nO[1]],i=rad(v.i1);
 const r1=[di[0]*Math.cos(i)-di[1]*Math.sin(i),di[0]*Math.sin(i)+di[1]*Math.cos(i)],r2=[di[0]*Math.cos(-i)-di[1]*Math.sin(-i),di[0]*Math.sin(-i)+di[1]*Math.cos(-i)],d=r1[1]<r2[1]?r1:r2;return {poly:[[ax,ay],BR,BL],P,d,nO}};
S.them({id:'vl9_langkinh',mon:M,lop:[9],bai:'Bài 7',ten:'Đường truyền ánh sáng qua lăng kính',mota:'Kéo nguồn sáng để đổi góc tới i₁, chỉnh góc chiết quang A và chiết suất n. Tia sáng đơn sắc khúc xạ hai lần ở hai mặt bên và ló ra bị lệch về phía đáy lăng kính; góc lệch D = i₁ + i₂ − A. Nếu góc tới mặt thứ hai quá lớn thì có phản xạ toàn phần.',kt:[620,400],
 tham:{i1:{min:0,max:85,buoc:1,mac:45,ten:'Góc tới i₁',dv:'°'},A:{min:30,max:70,buoc:1,mac:60,ten:'Góc chiết quang A',dv:'°'},n:{min:1.3,max:1.9,buoc:0.01,mac:1.5,ten:'Chiết suất n',dv:''}},
 ve:(v,st,t,K)=>{const g=langKinh(v,300,60,270),{poly,P,d}=g;let s=K.da(poly,{f:'#e1f5fe',m:'#0277bd',w:2})+K.chu(300,52,'A',{ng:1,dam:1,c:15})+cung(300,60,30,90-v.A/2,90+v.A/2,{m:'#0277bd',w:1.2});
  const o=[P[0]-1e-3*d[0],P[1]-1e-3*d[1]],tr=doVet(o,d,poly,v.n,620,400,4),S0=[P[0]-260*d[0],P[1]-260*d[1]];s+=tia(S0[0],S0[1],P[0],P[1],'#d32f2f',2.4);
  /* phần kéo dài của tia tới (để thấy góc lệch) */s+=khuat(P[0],P[1],P[0]+330*d[0],P[1]+330*d[1],'#ef9a9a');
  tr.su.forEach(e=>{const n=e.nn||[0,0];s+=lo(e.q[0]-45*n[0],e.q[1]-45*n[1],e.q[0]+45*n[0],e.q[1]+45*n[1],'#757575',1.1,1,1)});
  for(let k=1;k<tr.pts.length;k++){const a=k===1?tr.pts[0]:tr.pts[k-1];s+=tia(a[0],a[1],tr.pts[k][0],tr.pts[k][1],'#d32f2f',2.4)}
  const D=deg(Math.acos(kep(d[0]*tr.d[0]+d[1]*tr.d[1],-1,1))),day=tr.su.length>1&&tr.su[1].k===1,tp=tr.su.length>1&&tr.su[1].tp;s+=K.chu(610,385,day?'Tia khúc xạ gặp đáy lăng kính trước':tp?'Phản xạ toàn phần ở mặt bên thứ hai':'Góc lệch D = '+so(D,1)+'°',{a:'end',c:14,dam:1,m:'#c62828'})+K.chu(300,355,'đáy lăng kính',{c:12,m:'#01579b'});return s},
 diem:[{id:'nguon',vitri:v=>{const g=langKinh(v,300,60,270);return [g.P[0]-160*g.d[0],g.P[1]-160*g.d[1]]},keo:(v,st,x,y)=>{const g=langKinh(v,300,60,270),q=nor(g.P[0]-x,g.P[1]-y);v.i1=Math.round(kep(deg(Math.acos(kep(-(q[0]*g.nO[0]+q[1]*g.nO[1]),-1,1))),0,85))}}],
 so:v=>{const r1=deg(Math.asin(Math.sin(rad(v.i1))/v.n)),r2=v.A-r1,s2=v.n*Math.sin(rad(r2)),tp=s2>=1||r2<0;const i2=tp?NaN:deg(Math.asin(s2));
  return [['i₁',so(v.i1,0)+'°'],['r₁ (sin i₁ = n·sin r₁)',so(r1,1)+'°'],['r₂ = A − r₁',so(r2,1)+'°'],['i₂ (sin i₂ = n·sin r₂)',tp?(r2<0?'–':'phản xạ toàn phần'):so(i2,1)+'°'],['D = i₁ + i₂ − A',tp?'–':so(v.i1+i2-v.A,1)+'°']].concat((()=>{const g=langKinh(v,300,60,270),tr=doVet([g.P[0]-1e-3*g.d[0],g.P[1]-1e-3*g.d[1]],g.d,g.poly,v.n,620,400,4);return tr.su.length>1&&tr.su[1].k===1?[['Trên hình','tia khúc xạ gặp đáy trước khi tới mặt bên thứ hai']]:[]})())}});

/* 12) Bài 7 – Tán sắc ánh sáng trắng qua lăng kính */
const MAU7=[['đỏ','#e53935',1.6130],['cam','#fb8c00',1.6170],['vàng','#fdd835',1.6210],['lục','#43a047',1.6270],['lam','#1e88e5',1.6360],['chàm','#3949ab',1.6420],['tím','#8e24aa',1.6500]];
S.them({id:'vl9_tansac',mon:M,lop:[9],bai:'Bài 7',ten:'Ánh sáng trắng qua lăng kính – tán sắc',mota:'Chiếu ánh sáng trắng vào lăng kính: chiết suất của thuỷ tinh với mỗi màu khác nhau (tím lớn nhất, đỏ nhỏ nhất) nên các màu bị lệch khác nhau, trên màn có dải màu từ đỏ đến tím. Chọn "Nguồn" 1–7 để chiếu ánh sáng một màu: ánh sáng màu đó chỉ bị lệch, không bị tách thêm.',kt:[620,400],
 tham:{i1:{min:48,max:80,buoc:1,mac:52,ten:'Góc tới i₁',dv:'°'},ng:{min:0,max:7,buoc:1,mac:0,ten:'Nguồn (0 = trắng)',dv:''}},
 ve:(v,st,t,K)=>{const g=langKinh({A:60,i1:v.i1},180,30,190),{poly,P,d}=g;let s=K.hcn(0,0,620,400,{f:'#263238',m:'#263238'})+K.da(poly,{f:'#4f6d7a',m:'#b3e5fc',w:2})+K.hcn(592,20,10,360,{f:'#eceff1',m:'#cfd8dc'})+K.chu(597,14,'màn',{c:11,m:'#fff'});
  const S0=[P[0]-260*d[0],P[1]-260*d[1]],ds=v.ng?[MAU7[v.ng-1]]:MAU7;s+=tia(S0[0],S0[1],P[0],P[1],v.ng?MAU7[v.ng-1][1]:'#ffffff',v.ng?2.4:4);
  s+=K.chu(16,384,v.ng?'Ánh sáng màu '+MAU7[v.ng-1][0]:'Ánh sáng trắng',{a:'start',c:13,dam:1,m:'#fff'});const hit=[];
  ds.forEach(c=>{const o=[P[0]-1e-3*d[0],P[1]-1e-3*d[1]],tr=doVet(o,d,poly,c[2],592,400,4);for(let k=1;k<tr.pts.length;k++){const a=tr.pts[k-1];s+=lo(a[0],a[1],tr.pts[k][0],tr.pts[k][1],c[1],1.6,0.95)}const e=tr.pts[tr.pts.length-1];if(e[0]>591)hit.push([e[1],c])});
  hit.forEach(h=>{s+=K.hcn(592,h[0]-2,10,4,{f:h[1][1],m:h[1][1],w:0.5})});
  /* dải màu phóng to */if(hit.length>1){s+=K.chu(20,300,'Dải màu trên màn (phóng to):',{a:'start',c:11,m:'#fff'});hit.slice().sort((a,b)=>a[0]-b[0]).forEach((h,k)=>{s+=K.hcn(20+k*30,308,30,20,{f:h[1][1],m:h[1][1],w:0.5})+K.chu(35+k*30,342,h[1][0],{c:10,m:'#fff'})})}
  else if(hit.length===1)s+=K.chu(130,320,'Chỉ một màu: không bị tán sắc',{c:12,m:'#fff',dam:1});else s+=K.chu(130,320,'Chùm tia ló không tới màn',{c:12,m:'#ffcc80',dam:1});return s},
 so:v=>{const g=langKinh({A:60,i1:v.i1},180,30,190),dl=c=>{const tr=doVet([g.P[0]-1e-3*g.d[0],g.P[1]-1e-3*g.d[1]],g.d,g.poly,c[2],592,400,4);return tr.su.some(e=>e.tp)?NaN:deg(Math.acos(kep(g.d[0]*tr.d[0]+g.d[1]*tr.d[1],-1,1)))};
  if(v.ng){const c=MAU7[v.ng-1];return [['Màu',c[0]],['Chiết suất',so(c[2],3)],['Góc lệch D',so(dl(c),2)+'°']]}const Dd=dl(MAU7[0]),Dt=dl(MAU7[6]);return [['Chiết suất đỏ / tím',so(1.613,3)+' / '+so(1.65,3)],['Góc lệch tia đỏ',so(Dd,2)+'°'],['Góc lệch tia tím',so(Dt,2)+'°'],['Chênh lệch',so(Dt-Dd,2)+'°']]}});

/* 13) Bài 7 – Màu sắc của vật */
const AS=[['trắng',[1,1,1]],['đỏ',[1,0,0]],['lục',[0,1,0]],['lam',[0,0,1]],['vàng',[1,1,0]]],VAT=[['trắng',[1,1,1]],['đỏ',[1,0,0]],['lục',[0,1,0]],['lam',[0,0,1]],['vàng',[1,1,0]],['đen',[0,0,0]]];
const tenRGB=c=>{const k=c.join('');return {'111':'trắng','100':'đỏ','010':'lục','001':'lam','110':'vàng','000':'đen','011':'lục lam','101':'hồng tím'}[k]};
const maRGB=c=>{const k=c.join('');return {'111':'#fafafa','100':'#e53935','010':'#43a047','001':'#1e88e5','110':'#fdd835','000':'#212121','011':'#26c6da','101':'#d81b60'}[k]};
S.them({id:'vl9_mausac',mon:M,lop:[9],bai:'Bài 7',ten:'Màu sắc của vật dưới ánh sáng màu',mota:'Bấm nút để đổi ánh sáng chiếu vào và đổi vật. Vật màu nào thì tán xạ (hắt lại) mạnh ánh sáng màu đó, hấp thụ các màu khác; ta thấy vật có màu của ánh sáng mà nó hắt vào mắt. Vật trắng hắt lại mọi màu; vật đen không hắt lại màu nào. (Mô hình đơn giản ba màu đỏ – lục – lam.)',kt:[600,320],
 trangthai:()=>({a:0,b:1}),nut:[{ten:'Đổi ánh sáng chiếu',lam:(v,st)=>{st.a=(st.a+1)%AS.length}},{ten:'Đổi vật',lam:(v,st)=>{st.b=(st.b+1)%VAT.length}}],
 ve:(v,st,t,K)=>{const L=AS[st.a],O=VAT[st.b],th=L[1].map((x,i)=>x*O[1][i]),mL=maRGB(L[1]);let s=K.hcn(0,0,600,320,{f:'#37474f',m:'#37474f'});
  s+=K.da([[60,40],[110,40],[100,80],[70,80]],{f:'#78909c',m:'#cfd8dc'})+K.chu(85,30,'Đèn: ánh sáng '+L[0],{c:13,m:'#fff',dam:1});
  s+=`<polygon points="70,80 100,80 300,215 230,235" fill="${mL}" fill-opacity="0.35"/>`;
  s+=K.hcn(200,200,130,80,{f:maRGB(th),m:'#cfd8dc',r:10})+K.chu(265,300,'Vật ('+O[0]+' dưới ánh sáng trắng)',{c:12,m:'#fff'});
  if(th.some(x=>x))for(let k=0;k<3;k++)s+=tia(300+k*10,205,470+k*12,120+k*14,maRGB(th),2,0.9);else s+=K.chu(420,170,'không hắt lại ánh sáng màu nào',{c:12,m:'#ffcc80'});
  s+=`<ellipse cx="510" cy="125" rx="26" ry="15" fill="#fff" stroke="#000" stroke-width="1.5"/>`+K.tron(502,125,7,{f:'#5d4037',m:'#000'})+K.chu(520,210,'Mắt thấy vật màu:',{c:13,m:'#fff'})+K.chu(520,234,tenRGB(th).toUpperCase(),{c:17,m:maRGB(th)==='#212121'?'#9e9e9e':maRGB(th),dam:1});return s},
 so:(v,st)=>{const L=AS[st.a],O=VAT[st.b],th=L[1].map((x,i)=>x*O[1][i]),ht=L[1].map((x,i)=>x*(1-O[1][i])),ten=['đỏ','lục','lam'];
  return [['Ánh sáng chiếu',L[0]],['Màu vật (ánh sáng trắng)',O[0]],['Ánh sáng bị hấp thụ',ht.map((x,i)=>x?ten[i]:'').filter(Boolean).join(', ')||'không'],['Ánh sáng hắt lại',th.map((x,i)=>x?ten[i]:'').filter(Boolean).join(', ')||'không'],['Thấy vật màu',tenRGB(th)]]}});

/* 14) Bài 8 – Ba tia sáng đặc biệt qua thấu kính */
const veTK=(K,x,y0,hh,pk)=>{let s=K.duong(x,y0-hh,x,y0+hh,{m:'#0277bd',w:3});if(!pk)s+=K.da([[x,y0-hh-8],[x-7,y0-hh+4],[x+7,y0-hh+4]],{f:'#0277bd',m:'#0277bd',w:1})+K.da([[x,y0+hh+8],[x-7,y0+hh-4],[x+7,y0+hh-4]],{f:'#0277bd',m:'#0277bd',w:1});
 else s+=K.gap([[x-7,y0-hh-8],[x,y0-hh],[x+7,y0-hh-8]],{m:'#0277bd',w:3})+K.gap([[x-7,y0+hh+8],[x,y0+hh],[x+7,y0+hh+8]],{m:'#0277bd',w:3});return s};
const tieuDiem=(K,L,y0,fp,ten1,ten2)=>K.tron(L-fp,y0,3.5,{f:'#000'})+K.tron(L+fp,y0,3.5,{f:'#000'})+K.chu(L-fp,y0+18,ten1||'F',{ng:1,dam:1,c:15})+K.chu(L+fp,y0+18,ten2||'F′',{ng:1,dam:1,c:15})+K.chu(L+10,y0+18,'O',{ng:1,dam:1,c:15,a:'start'});
/* các tia từ điểm B qua thấu kính – dùng ảnh B′ để vẽ tia ló chính xác */
const tiaLo=(K,W,H,L,y0,sc,fcm,d,h,yl,mau,xB,yB)=>{const dp=Math.abs(d-fcm)<1e-9?Infinity:d*fcm/(d-fcm),hp=-h*dp/d;let s=tia(xB,yB,L,yl,mau,2);let dir;
 if(!isFinite(dp))dir=nor(L-xB,y0-yB);else{const xI=L+dp*sc,yI=y0-hp*sc;dir=dp>0?nor(xI-L,yI-yl):nor(L-xI,yl-yI);if(dp<0)s+=khuat(L,yl,xI,yI,mau)}
 const e=raBien(L,yl,dir[0],dir[1],W,H);s+=tia(L,yl,e[0],e[1],mau,2);return s};
S.them({id:'vl9_bati',mon:M,lop:[9],bai:'Bài 8',ten:'Ba tia sáng đặc biệt qua thấu kính',mota:'Kéo điểm sáng S, đổi tiêu cự và bấm nút để đổi loại thấu kính. Hội tụ: tia qua quang tâm O truyền thẳng; tia song song trục chính → tia ló qua F′; tia qua F → tia ló song song trục chính. Phân kì: tia song song trục chính → tia ló có đường kéo dài qua F; tia hướng tới F′ → tia ló song song trục chính. Các tia ló (hoặc đường kéo dài) gặp nhau tại ảnh S′.',kt:[620,360],
 tham:{f:{min:4,max:12,buoc:0.5,mac:8,ten:'Tiêu cự f',dv:'cm'},d:{min:1,max:24,buoc:0.5,mac:16,ten:'Khoảng cách S – thấu kính',dv:'cm'},h:{min:0.5,max:10,buoc:0.5,mac:4,ten:'Độ cao của S',dv:'cm'}},
 trangthai:()=>({pk:false}),nut:[{ten:'Đổi loại thấu kính',lam:(v,st)=>{st.pk=!st.pk}}],
 ve:(v,st,t,K)=>{const L=310,y0=180,sc=12,W=620,H=360,fp=v.f*sc,fcm=st.pk?-v.f:v.f,xS=L-v.d*sc,yS=y0-v.h*sc;let s=K.duong(0,y0,W,y0,{m:'#455a64',w:1.2})+veTK(K,L,y0,160,st.pk)+tieuDiem(K,L,y0,fp);
  s+=K.chu(10,22,st.pk?'Thấu kính phân kì':'Thấu kính hội tụ',{a:'start',c:15,dam:1,m:'#0277bd'});
  /* tia 1: song song trục chính */s+=tiaLo(K,W,H,L,y0,sc,fcm,v.d,v.h,yS,'#e53935',xS,yS)+(st.pk?khuat(L,yS,L-fp,y0,'#e53935'):'');
  /* tia 2: qua quang tâm */s+=tiaLo(K,W,H,L,y0,sc,fcm,v.d,v.h,y0,'#1e88e5',xS,yS);
  /* tia 3 */let ok3=false;if(!st.pk){const xF=L-fp;if(Math.abs(xS-xF)>2){const y3=y0+(yS-y0)*(L-xF)/(xS-xF);if(Math.abs(y3-y0)<160){s+=tiaLo(K,W,H,L,y0,sc,fcm,v.d,v.h,y3,'#43a047',xS,yS);if(xS>xF)s+=khuat(xF,y0,xS,yS,'#43a047');ok3=true}}}
  else{const xF2=L+fp,y3=yS+(y0-yS)*(L-xS)/(xF2-xS);s+=tiaLo(K,W,H,L,y0,sc,fcm,v.d,v.h,y3,'#43a047',xS,yS)+khuat(L,y3,xF2,y0,'#43a047');ok3=true}
  s+=K.tron(xS,yS,4,{f:'#000'})+K.chu(xS-6,yS-8,'S',{a:'end',ng:1,dam:1,c:15});
  const dp=Math.abs(v.d-fcm)<1e-9?Infinity:v.d*fcm/(v.d-fcm);if(isFinite(dp)){const xI=L+dp*sc,yI=y0+v.h*dp/v.d*sc;if(xI>0&&xI<W&&yI>0&&yI<H)s+=K.tron(xI,yI,4,{f:dp>0?'#000':'#fff'})+K.chu(xI+6,yI+(yI>y0?16:-8),'S′',{a:'start',ng:1,dam:1,c:15});else s+=K.chu(W-10,22,'Ảnh S′ ở ngoài khung hình',{a:'end',c:12,m:'#6a1b9a'})}
  s+=K.hcn(400,296,212,58,{f:'#fff',m:'#cfd8dc',w:1})+K.duong(408,309,428,309,{m:'#e53935',w:2})+K.chu(434,313,'(1) tia song song trục chính',{a:'start',c:11})+K.duong(408,325,428,325,{m:'#1e88e5',w:2})+K.chu(434,329,'(2) tia qua quang tâm O',{a:'start',c:11})+K.duong(408,341,428,341,{m:'#43a047',w:2})+K.chu(434,345,st.pk?'(3) tia hướng tới F′':(ok3?'(3) tia có đường qua F':'(3) không vẽ được'),{a:'start',c:11});return s},
 diem:[{id:'S',vitri:v=>[310-v.d*12,180-v.h*12],keo:(v,st,x,y)=>{v.d=Math.round(kep((310-x)/12,1,24)*2)/2;v.h=Math.round(kep((180-y)/12,0.5,10)*2)/2}}],
 so:(v,st)=>{const fcm=st.pk?-v.f:v.f,dp=Math.abs(v.d-fcm)<1e-9?Infinity:v.d*fcm/(v.d-fcm);return [['Loại',st.pk?'phân kì':'hội tụ'],['f',so(v.f,1)+' cm'],['d (S tới thấu kính)',so(v.d,1)+' cm'],['Ảnh S′',!isFinite(dp)?'ở rất xa (chùm ló song song)':(dp>0?'thật, cách TK ':'ảo, cách TK ')+so(Math.abs(dp),2)+' cm']]}});

/* 15–16) Bài 8 – Dựng ảnh của vật AB qua thấu kính */
const tinhChat=(d,f,pk)=>{if(pk)return 'ảo, cùng chiều, nhỏ hơn vật';if(Math.abs(d-f)<1e-9)return 'không cho ảnh (chùm ló song song)';if(d<f)return 'ảo, cùng chiều, lớn hơn vật';if(Math.abs(d-2*f)<1e-9)return 'thật, ngược chiều, bằng vật';return d>2*f?'thật, ngược chiều, nhỏ hơn vật':'thật, ngược chiều, lớn hơn vật'};
const anhTK=pk=>({id:pk?'vl9_anhpk':'vl9_anhht',mon:M,lop:[9],bai:'Bài 8',ten:pk?'Ảnh của vật qua thấu kính phân kì':'Ảnh của vật qua thấu kính hội tụ',
 mota:pk?'Kéo đầu B của vật AB (hoặc thanh trượt). Dựng ảnh bằng hai tia: tia song song trục chính (tia ló kéo dài qua F) và tia qua quang tâm O. Thấu kính phân kì luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật và nằm trong khoảng tiêu cự.':'Kéo đầu B của vật AB (hoặc thanh trượt d). Dựng ảnh B′ bằng tia song song trục chính (ló qua F′) và tia qua quang tâm O. d > 2f: ảnh thật nhỏ hơn vật; d = 2f: bằng vật; f < d < 2f: lớn hơn vật; d < f: ảnh ảo, cùng chiều, lớn hơn vật.',kt:[620,380],
 tham:{f:{min:4,max:12,buoc:0.5,mac:pk?10:8,ten:'Tiêu cự f',dv:'cm'},d:{min:1,max:26,buoc:0.5,mac:pk?18:20,ten:'Khoảng cách d',dv:'cm'},h:{min:0.5,max:5,buoc:0.5,mac:3,ten:'Chiều cao vật h',dv:'cm'}},
 ve:(v,st,t,K)=>{const L=300,y0=190,sc=10,W=620,H=380,fcm=pk?-v.f:v.f,xA=L-v.d*sc,yB=y0-v.h*sc;let s=K.duong(0,y0,W,y0,{m:'#455a64',w:1.2})+veTK(K,L,y0,170,pk)+tieuDiem(K,L,y0,v.f*sc);
  if(!pk)s+=K.tron(L-2*v.f*sc,y0,2.5,{f:'#757575',m:'#757575'})+K.chu(L-2*v.f*sc,y0+18,'2f',{c:11,m:'#757575'});
  s+=tiaLo(K,W,H,L,y0,sc,fcm,v.d,v.h,yB,'#e53935',xA,yB)+(pk?khuat(L,yB,L-v.f*sc,y0,'#e53935'):'')+tiaLo(K,W,H,L,y0,sc,fcm,v.d,v.h,y0,'#1e88e5',xA,yB);
  s+=K.mui(xA,y0,xA,yB,'#000',2.6)+K.chu(xA,y0+18,'A',{ng:1,dam:1,c:15})+K.chu(xA-8,yB+2,'B',{ng:1,dam:1,c:15,a:'end'});
  const dp=Math.abs(v.d-fcm)<1e-9?Infinity:v.d*fcm/(v.d-fcm);if(isFinite(dp)){const hp=-v.h*dp/v.d,xI=L+dp*sc,yI=y0-hp*sc;
   if(xI>-5&&xI<W+5){if(dp>0)s+=K.mui(xI,y0,xI,kep(yI,4,H-4),'#6a1b9a',2.6);else s+=lo(xI,y0,xI,kep(yI,4,H-4),'#6a1b9a',2.4,1,1)+K.da([[xI,yI],[xI-5,yI+(yI<y0?10:-10)],[xI+5,yI+(yI<y0?10:-10)]],{f:'#6a1b9a',m:'#6a1b9a',w:1});
    s+=K.chu(xI+6,y0+(yI<y0?18:-8),'A′',{a:'start',ng:1,dam:1,c:15,m:'#6a1b9a'});if(yI>4&&yI<H-4)s+=K.chu(xI+6,yI+(yI<y0?4:12),'B′',{a:'start',ng:1,dam:1,c:15,m:'#6a1b9a'})}
   else s+=K.chu(W-10,24,'Ảnh ở ngoài khung hình',{a:'end',c:12,m:'#6a1b9a'})}
  s+=K.chu(10,24,tinhChat(v.d,v.f,pk),{a:'start',c:14,dam:1,m:'#6a1b9a'});return s},
 diem:[{id:'B',vitri:v=>[300-v.d*10,190-v.h*10],keo:(v,st,x,y)=>{v.d=Math.round(kep((300-x)/10,1,26)*2)/2;v.h=Math.round(kep((190-y)/10,0.5,5)*2)/2}}],
 so:v=>{const fcm=pk?-v.f:v.f,dp=Math.abs(v.d-fcm)<1e-9?Infinity:v.d*fcm/(v.d-fcm),k=-dp/v.d;return [['d',so(v.d,1)+' cm'],['f',so(v.f,1)+' cm'],['Khoảng cách ảnh d′',isFinite(dp)?so(Math.abs(dp),2)+' cm':'∞'],['Chiều cao ảnh h′',isFinite(dp)?so(Math.abs(k*v.h),2)+' cm':'–'],['h′ : h',isFinite(dp)?so(Math.abs(k),2):'–'],['Tính chất',tinhChat(v.d,v.f,pk)]]}});
S.them(anhTK(false));S.them(anhTK(true));

/* 17) Bài 9 – Thực hành đo tiêu cự thấu kính hội tụ */
const FL=[8,10,12,15,20];
S.them({id:'vl9_dotieucu',mon:M,lop:[9],bai:'Bài 9',ten:'Đo tiêu cự thấu kính hội tụ',mota:'Đặt vật sáng AB cố định ở vạch 0. Dịch thấu kính (d) và màn (L) – có thể kéo trực tiếp – tới khi ảnh trên màn rõ nét và cao bằng vật. Khi đó d = d′ = 2f nên tiêu cự f = (d + d′) : 4 = L : 4. Bấm "Thấu kính khác" để đo thấu kính mới, "Xem tiêu cự" để kiểm tra.',kt:[620,360],
 tham:{d:{min:5,max:60,buoc:0.5,mac:15,ten:'Vật – thấu kính d',dv:'cm'},L:{min:20,max:100,buoc:0.5,mac:70,ten:'Vật – màn L',dv:'cm'}},
 trangthai:()=>({fi:1,hien:false}),nut:[{ten:'Thấu kính khác',lam:(v,st)=>{st.fi=(st.fi+1+Math.floor(Math.random()*3))%FL.length;st.hien=false}},{ten:'Xem / ẩn tiêu cự',lam:(v,st)=>{st.hien=!st.hien}}],
 ve:(v,st,t,K)=>{const f=FL[st.fi],cx=c=>35+c*5.5,y0=210,hA=6,hs=5.5,xL=cx(v.d),xM=cx(v.L),dp=v.d>f?v.d*f/(v.d-f):Infinity,sd=v.L-v.d;let s=K.hcn(20,y0+60,580,14,{f:'#8d6e63',m:'#5d4037'});
  for(let c=0;c<=100;c+=10)s+=K.duong(cx(c),y0+60,cx(c),y0+66,{m:'#fff',w:1})+K.chu(cx(c),y0+88,String(c),{c:10});s+=K.chu(601,y0+88,'cm',{c:10,a:'start'});
  s+=K.duong(20,y0,600,y0,{m:'#90a4ae',w:1,d:1})+K.mui(cx(0),y0,cx(0),y0-hA*hs,'#e65100',3)+K.chu(cx(0)-6,y0-hA*hs,'B',{a:'end',ng:1,dam:1})+K.chu(cx(0)-6,y0+4,'A',{a:'end',ng:1,dam:1});
  s+=veTK(K,xL,y0,56,false);if(st.hien)s+=K.tron(xL-f*5.5,y0,3,{f:'#000'})+K.tron(xL+f*5.5,y0,3,{f:'#000'})+K.chu(xL+f*5.5,y0+16,'F′',{ng:1,c:13});
  const sau=sd>0.5;if(sau){s+=K.hcn(xM-3,y0-90,6,150,{f:'#eceff1',m:'#607d8b',w:1.5})+K.chu(xM,y0-96,'màn',{c:11})}
  /* tia từ B */const yB=y0-hA*hs;if(sau){const P=[[cx(0),yB],[xL,yB]],dirs=[];const dq=Math.abs(v.d-f)<1e-9?Infinity:v.d*f/(v.d-f);[yB,y0].forEach(yl=>{let dir;if(isFinite(dq)){const xI=xL+dq*5.5,yI=y0+hA*dq/v.d*hs;dir=dq>0?nor(xI-xL,yI-yl):nor(xL-xI,yl-yI)}else dir=nor(xL-cx(0),y0-yB);let tt=(xM-xL)/Math.max(1e-6,dir[0]);if(dir[1]>1e-9)tt=Math.min(tt,(y0+58-yl)/dir[1]);if(dir[1]<-1e-9)tt=Math.min(tt,(y0-90-yl)/dir[1]);s+=tia(cx(0),yB,xL,yl,'#fb8c00',1.6)+tia(xL,yl,xL+dir[0]*tt,yl+dir[1]*tt,'#fb8c00',1.6)})}
  /* ô ảnh trên màn */const net=sau&&isFinite(dp)?4*Math.abs(sd-dp)/dp:99;const hImg=sau?hA*sd/v.d:0;s+=K.hcn(440,8,170,110,{f:'#fff',m:'#90a4ae',w:1})+K.chu(525,24,'Ảnh trên màn',{c:12,dam:1});
  if(!sau)s+=K.chu(525,70,'đặt màn sau thấu kính',{c:11,m:'#c62828'});else if(!isFinite(dp))s+=K.chu(525,70,'không hứng được ảnh',{c:11,m:'#c62828'})+K.chu(525,86,'(d ≤ f)',{c:11,m:'#c62828'});
  else{const hh=kep(hImg*5,4,46),w=1.5+kep(net*6,0,22),op=kep(1/(1+net*3),0.08,1);s+=lo(525,44,525,44+hh,'#e65100',w,op)+`<polygon points="525,${(44+hh+6).toFixed(1)} ${(525-5-w/2).toFixed(1)},${(44+hh-6).toFixed(1)} ${(525+5+w/2).toFixed(1)},${(44+hh-6).toFixed(1)}" fill="#e65100" fill-opacity="${op.toFixed(2)}"/>`;
   s+=K.chu(525,112,net<0.15?'RÕ NÉT':'mờ',{c:12,dam:1,m:net<0.15?'#2e7d32':'#c62828'})}
  s+=K.chu(xL,y0+106,'thấu kính',{c:11,m:'#0277bd'});return s},
 diem:[{id:'tk',vitri:v=>[35+v.d*5.5,154],keo:(v,st,x)=>{v.d=Math.round(kep((x-35)/5.5,5,60)*2)/2}},{id:'man',vitri:v=>[35+v.L*5.5,132],keo:(v,st,x)=>{v.L=Math.round(kep((x-35)/5.5,20,100)*2)/2}}],
 so:(v,st)=>{const f=FL[st.fi],dp=v.d>f?v.d*f/(v.d-f):Infinity,sd=v.L-v.d,net=sd>0.5&&isFinite(dp)?4*Math.abs(sd-dp)/dp:99,ro=net<0.15;
  return [['d (vật – thấu kính)',so(v.d,1)+' cm'],['d′ (thấu kính – màn)',so(sd,1)+' cm'],['Ảnh',ro?'rõ nét':'chưa rõ'],['h′ : h',ro?so(sd/v.d,2):'–'],['f đo = (d + d′) : 4',ro&&Math.abs(sd/v.d-1)<0.06?so(v.L/4,2)+' cm':'chưa đủ điều kiện d = d′'],['f thật',st.hien?so(f,0)+' cm':'(ẩn)']]}});

/* 18) Bài 10 – Kính lúp */
S.them({id:'vl9_kinhlup',mon:M,lop:[9],bai:'Bài 10',ten:'Kính lúp: ảnh ảo lớn hơn vật',mota:'Kính lúp là thấu kính hội tụ có tiêu cự ngắn. Kéo vật AB vào trong khoảng tiêu cự (d < f): mắt nhìn qua kính thấy ảnh ảo, cùng chiều, lớn hơn vật. Số bội giác G = 25 : f (f tính bằng cm) – tiêu cự càng ngắn, G càng lớn.',kt:[620,360],
 tham:{f:{min:2,max:10,buoc:0.5,mac:5,ten:'Tiêu cự f',dv:'cm'},d:{min:0.5,max:12,buoc:0.1,mac:3.5,ten:'Khoảng cách vật d',dv:'cm'}},
 ve:(v,st,t,K)=>{const L=430,y0=210,sc=18,hv=1.2,W=620,H=360,xA=L-v.d*sc,yB=y0-hv*sc;let s=K.duong(0,y0,W,y0,{m:'#455a64',w:1.2})+veTK(K,L,y0,120,false)+tieuDiem(K,L,y0,v.f*sc);
  s+=`<ellipse cx="560" cy="${y0-6}" rx="22" ry="12" fill="#fff" stroke="#333" stroke-width="1.5"/>`+K.tron(552,y0-6,5,{f:'#5d4037',m:'#000'})+K.chu(560,y0-26,'mắt',{c:11});
  s+=K.mui(xA,y0,xA,yB,'#000',2.6)+K.chu(xA,y0+(Math.abs(v.d-v.f)<0.8?34:18),'A',{ng:1,dam:1})+K.chu(xA-6,yB,'B',{a:'end',ng:1,dam:1});
  s+=tiaLo(K,W,H,L,y0,sc,v.f,v.d,hv,yB,'#e53935',xA,yB)+tiaLo(K,W,H,L,y0,sc,v.f,v.d,hv,y0,'#1e88e5',xA,yB);
  if(v.d<v.f){const dp=v.d*v.f/(v.d-v.f),k=-dp/v.d,xI=L+dp*sc,yI=y0-k*hv*sc;s+=lo(xI,y0,xI,kep(yI,4,H),'#6a1b9a',2.6,1,1)+K.da([[xI,yI],[xI-5,yI+10],[xI+5,yI+10]],{f:'#6a1b9a',m:'#6a1b9a',w:1})+K.chu(xI-6,yI+4,'B′',{a:'end',ng:1,dam:1,m:'#6a1b9a'})+K.chu(xI,y0+18,'A′',{ng:1,dam:1,m:'#6a1b9a'});
   s+=K.chu(10,24,'Ảnh ảo, cùng chiều, lớn gấp '+so(k,2)+' lần vật'+(xI<5?' (ảnh ở xa, ngoài khung hình)':''),{a:'start',c:14,dam:1,m:'#6a1b9a'})}
  else s+=K.chu(10,24,'Vật ngoài khoảng tiêu cự: không dùng như kính lúp',{a:'start',c:14,dam:1,m:'#c62828'});
  s+=K.chu(10,46,'G = 25 : f = 25 : '+so(v.f,1)+' = '+so(25/v.f,1)+'×',{a:'start',c:14,dam:1,m:'#0277bd'});return s},
 diem:[{id:'B',vitri:v=>[430-v.d*18,210-1.2*18],keo:(v,st,x)=>{v.d=Math.round(kep((430-x)/18,0.5,12)*10)/10}}],
 so:v=>{const ao=v.d<v.f,dp=v.d*v.f/(v.d-v.f),k=-dp/v.d;return [['f',so(v.f,1)+' cm'],['G = 25 : f',so(25/v.f,1)+'×'],['d',so(v.d,1)+' cm'],['Ảnh cách kính',Math.abs(v.d-v.f)<1e-9?'∞':so(Math.abs(dp),2)+' cm'],['h′ : h',Math.abs(v.d-v.f)<1e-9?'–':so(Math.abs(k),2)],['Tính chất',ao?'ảo, cùng chiều, lớn hơn vật':'thật, ngược chiều (không phải kính lúp)']]}});

/* ======================= CHƯƠNG 3 – ĐIỆN ======================= */
/* 19) Bài 11 – Điện trở dây dẫn R = ρ·l/S */
const rhoT=r=>r>=1e-7?so(r*1e6,2)+'·10⁻⁶ Ω·m':so(r*1e8,1)+'·10⁻⁸ Ω·m';
const VL=[['Đồng',1.7e-8,'#e67e22'],['Nhôm',2.8e-8,'#b0bec5'],['Vonfram',5.5e-8,'#78909c'],['Sắt',12e-8,'#616161'],['Nikelin',0.4e-6,'#a1887f'],['Constantan',0.5e-6,'#bcaaa4'],['Nichrome',1.1e-6,'#8d6e63']];
S.them({id:'vl9_dientro',mon:M,lop:[9],bai:'Bài 11',ten:'Điện trở của dây dẫn: R = ρ·l : S',mota:'Đổi vật liệu, chiều dài l và đường kính d của dây. Điện trở tỉ lệ thuận với chiều dài, tỉ lệ nghịch với tiết diện S = π·d²/4 và phụ thuộc điện trở suất ρ của vật liệu (đồng, nhôm dẫn điện tốt; nichrome có ρ lớn dùng làm dây đốt nóng).',kt:[600,300],
 tham:{l:{min:0.5,max:50,buoc:0.5,mac:10,ten:'Chiều dài l',dv:'m'},d:{min:0.1,max:2,buoc:0.05,mac:0.5,ten:'Đường kính d',dv:'mm'}},
 trangthai:()=>({k:0}),nut:[{ten:'Đổi vật liệu',lam:(v,st)=>{st.k=(st.k+1)%VL.length}}],
 ve:(v,st,t,K)=>{const c=VL[st.k],Smm=Math.PI*v.d*v.d/4,R=c[1]*v.l/(Smm*1e-6),w=10+v.l*9.6,th=2+v.d*8;let s=K.chu(20,30,'Dây '+c[0].toLowerCase()+' – ρ = '+rhoT(c[1]),{a:'start',c:15,dam:1});
  s+=K.hcn(40,150-th/2,w,th,{f:c[2],m:'#5d4037',w:1,r:th/2})+K.duong(40,160,40,190,{w:1})+K.duong(40+w,160,40+w,190,{w:1})+K.mui(40+w/2,180,42,180,'#1565c0',1.2)+K.mui(40+w/2,180,38+w,180,'#1565c0',1.2)+K.chu(40+w/2,200,'l = '+so(v.l,1)+' m',{c:12,m:'#1565c0',dam:1});
  /* tiết diện */s+=K.tron(110,80,Math.max(2,v.d*15),{f:c[2],m:'#5d4037'})+K.chu(150,84,'tiết diện S = π·d²/4 = '+so(Smm,4)+' mm²',{a:'start',c:12});
  /* ôm kế */s+=K.gap([[40,150],[20,150],[20,260],[250,260]],{w:1.4})+K.gap([[40+w,150],[40+w+12,150],[40+w+12,240],[350,240],[350,260]],{w:1.4})+K.hcn(250,236,100,48,{f:'#263238',m:'#000',r:6})+K.chu(300,266,R<10?so(R,3)+' Ω':so(R,1)+' Ω',{c:16,m:'#76ff03',dam:1})+K.chu(300,296,'ôm kế',{c:11});return s},
 so:(v,st)=>{const c=VL[st.k],Smm=Math.PI*v.d*v.d/4,R=c[1]*v.l/(Smm*1e-6);return [['Vật liệu',c[0]],['ρ',rhoT(c[1])],['l',so(v.l,1)+' m'],['S',so(Smm,4)+' mm² = '+so(Smm,4)+'·10⁻⁶ m²'],['R = ρ·l : S',(R<10?so(R,3):so(R,1))+' Ω']]}});

/* 20) Bài 11 – Định luật Ohm, đồ thị I – U */
const MR=['#e53935','#1e88e5','#43a047','#8e24aa','#fb8c00','#00897b'];
S.them({id:'vl9_ohm',mon:M,lop:[9],bai:'Bài 11',ten:'Định luật Ohm – đồ thị I theo U',mota:'Đổi hiệu điện thế U và điện trở R, bấm "Ghi số đo" để chấm điểm lên đồ thị. Với cùng một điện trở, I tỉ lệ thuận với U: các điểm nằm trên đường thẳng qua gốc toạ độ; R càng lớn thì đường càng thoải. I = U : R.',kt:[620,360],
 tham:{U:{min:0,max:12,buoc:0.5,mac:6,ten:'Hiệu điện thế U',dv:'V'},R:{min:4,max:50,buoc:1,mac:10,ten:'Điện trở R',dv:'Ω'}},
 trangthai:()=>({p:[],rs:[]}),nut:[{ten:'Ghi số đo',lam:(v,st)=>{if(st.p.length<40){if(!st.rs.includes(v.R))st.rs.push(v.R);st.p.push([v.U,v.U/v.R,v.R])}}},{ten:'Xoá số đo',lam:(v,st)=>{st.p=[];st.rs=[]}}],
 ve:(v,st,t,K)=>{const I=v.U/v.R;let s=K.gap([[30,80],[30,280],[220,280],[220,80],[30,80]],{w:2})+dientro(K,125,80,70,'R')+pin(K,125,280)+dongho(K,220,180,'A',null,'#c62828')+K.chu(240,185,so(I,2)+' A',{a:'start',c:12,m:'#c62828',dam:1});
  s+=K.gap([[90,80],[90,30],[110,30]],{w:1.4})+K.gap([[160,80],[160,30],[140,30]],{w:1.4})+dongho(K,125,30,'V',null,'#1565c0')+K.chu(125,62,so(v.U,1)+' V',{c:11,m:'#1565c0',dam:1})+K.chu(125,312,'U = '+so(v.U,1)+' V',{c:12});
  const ax=K.truc({x0:0,x1:13,y0:0,y1:3,X:290,Y:30,W:300,H:280,bx:2,by:0.5,tx:'U (V)',ty:'I (A)'});s+=ax.s;
  st.rs.forEach(r=>{const c=MR[st.rs.indexOf(r)%MR.length];s+=K.ham(u=>u/r,ax,{m:c,w:1.2})});
  st.p.forEach(p=>{const c=MR[st.rs.indexOf(p[2])%MR.length];if(p[1]<=3)s+=K.tron(ax.px(p[0]),ax.py(p[1]),4,{f:c,m:c})});
  s+=K.ham(u=>u/v.R,ax,{m:'#000',w:1.6});if(I<=3)s+=K.tron(ax.px(v.U),ax.py(I),6,{f:'none',m:'#000',w:2});
  st.rs.slice(0,6).forEach((r,k)=>{s+=K.chu(300,48+k*15,'R = '+r+' Ω',{a:'start',c:11,m:MR[k%MR.length],dam:1})});return s},
 so:(v,st)=>{const I=v.U/v.R;return [['U',so(v.U,1)+' V'],['R',so(v.R,0)+' Ω'],['I = U : R',so(I,3)+' A'],['U : I',v.U>0?so(v.U/I,1)+' Ω':'–'],['Số lần đã đo',String(st.p.length)]]}});

/* 21) Bài 12 – Đoạn mạch nối tiếp */
S.them({id:'vl9_noitiep',mon:M,lop:[9],bai:'Bài 12',ten:'Đoạn mạch nối tiếp: I như nhau, U = U₁ + U₂',mota:'Chỉnh R₁, R₂ và U, bấm Chạy để thấy dòng điện (chiều quy ước). Trong đoạn mạch nối tiếp, cường độ dòng điện như nhau tại mọi điểm; R_tđ = R₁ + R₂; U = U₁ + U₂ và U₁ : U₂ = R₁ : R₂ (điện trở nào lớn hơn thì hiệu điện thế giữa hai đầu nó lớn hơn).',kt:[620,340],hoatHinh:true,
 tham:{R1:{min:1,max:40,buoc:1,mac:10,ten:'R₁',dv:'Ω'},R2:{min:1,max:40,buoc:1,mac:20,ten:'R₂',dv:'Ω'},U:{min:1,max:24,buoc:0.5,mac:12,ten:'U',dv:'V'}},
 ve:(v,st,t,K)=>{const I=v.U/(v.R1+v.R2),U1=I*v.R1,U2=I*v.R2;let s=K.gap([[60,110],[560,110],[560,280],[60,280],[60,110]],{w:2.4});
  s+=dongChay(K,[[302,280],[60,280],[60,110],[560,110],[560,280],[318,280]],kep(I*2.5,0.3,3),t);
  s+=dientro(K,200,110,80,'R₁')+dientro(K,400,110,80,'R₂')+pin(K,310,280)+dongho(K,560,195,'A',null,'#c62828')+K.chu(582,200,so(I,3)+' A',{a:'start',c:12,m:'#c62828',dam:1});
  s+=K.gap([[150,110],[150,60],[185,60]],{w:1.2})+K.gap([[250,110],[250,60],[215,60]],{w:1.2})+dongho(K,200,60,'V',null,'#1565c0')+K.chu(200,30,'U₁ = '+so(U1,2)+' V',{c:13,m:'#1565c0',dam:1});
  s+=K.gap([[350,110],[350,60],[385,60]],{w:1.2})+K.gap([[450,110],[450,60],[415,60]],{w:1.2})+dongho(K,400,60,'V',null,'#1565c0')+K.chu(400,30,'U₂ = '+so(U2,2)+' V',{c:13,m:'#1565c0',dam:1});
  s+=K.chu(310,320,'U = '+so(v.U,1)+' V',{c:13,dam:1})+K.chu(200,145,so(v.R1,0)+' Ω',{c:12})+K.chu(400,145,so(v.R2,0)+' Ω',{c:12})+K.mui(150,250,110,250,'#f57f17',1.4)+K.chu(160,254,'chiều dòng điện',{a:'start',c:11,m:'#e65100'});return s},
 so:v=>{const R=v.R1+v.R2,I=v.U/R;return [['R_tđ = R₁ + R₂',so(R,0)+' Ω'],['I = U : R_tđ',so(I,3)+' A'],['U₁ = I·R₁',so(I*v.R1,2)+' V'],['U₂ = I·R₂',so(I*v.R2,2)+' V'],['U₁ + U₂',so(I*R,2)+' V'],['U₁ : U₂',so(v.R1/v.R2,3)]]}});

/* 22) Bài 12 – Đoạn mạch song song */
S.them({id:'vl9_songsong',mon:M,lop:[9],bai:'Bài 12',ten:'Đoạn mạch song song: I = I₁ + I₂',mota:'Chỉnh R₁, R₂, U rồi bấm Chạy. Trong đoạn mạch song song, hiệu điện thế giữa hai đầu mỗi nhánh bằng nhau và bằng U; dòng điện mạch chính tách thành hai nhánh: I = I₁ + I₂, nhánh có điện trở nhỏ hơn có dòng lớn hơn; 1/R_tđ = 1/R₁ + 1/R₂ (R_tđ nhỏ hơn mỗi điện trở thành phần).',kt:[620,360],hoatHinh:true,
 tham:{R1:{min:2,max:40,buoc:1,mac:10,ten:'R₁',dv:'Ω'},R2:{min:2,max:40,buoc:1,mac:15,ten:'R₂',dv:'Ω'},U:{min:1,max:24,buoc:0.5,mac:6,ten:'U',dv:'V'}},
 ve:(v,st,t,K)=>{const I1=v.U/v.R1,I2=v.U/v.R2,I=I1+I2;let s=K.gap([[150,140],[150,70],[470,70],[470,140]],{w:2.2})+K.gap([[150,140],[150,210],[470,210],[470,140]],{w:2.2})+K.gap([[150,140],[60,140],[60,310],[560,310],[560,140],[470,140]],{w:2.4});
  const k=1.5/Math.max(I,1e-6);s+=dongChay(K,[[302,310],[60,310],[60,140],[150,140]],I*k,t)+dongChay(K,[[150,140],[150,70],[470,70],[470,140]],I1*k,t)+dongChay(K,[[150,140],[150,210],[470,210],[470,140]],I2*k,t)+dongChay(K,[[470,140],[560,140],[560,310],[318,310]],I*k,t);
  s+=K.tron(150,140,4,{f:'#000'})+K.tron(470,140,4,{f:'#000'})+K.chu(142,134,'M',{a:'end',ng:1,dam:1})+K.chu(478,134,'N',{a:'start',ng:1,dam:1});
  s+=dientro(K,310,70,80,'R₁')+dientro(K,310,210,80,'R₂')+pin(K,310,310)+K.chu(310,340,'U = '+so(v.U,1)+' V',{c:13,dam:1});
  s+=dongho(K,230,70,'A₁',null,'#c62828')+K.chu(230,44,'I₁ = '+so(I1,3)+' A',{c:12,m:'#c62828',dam:1})+dongho(K,230,210,'A₂',null,'#c62828')+K.chu(230,240,'I₂ = '+so(I2,3)+' A',{c:12,m:'#c62828',dam:1});
  s+=dongho(K,560,225,'A',null,'#c62828')+K.chu(538,230,'I = '+so(I,3)+' A',{a:'end',c:12,m:'#c62828',dam:1})+K.chu(400,44,so(v.R1,0)+' Ω',{c:12})+K.chu(400,240,so(v.R2,0)+' Ω',{c:12});return s},
 so:v=>{const I1=v.U/v.R1,I2=v.U/v.R2,R=v.R1*v.R2/(v.R1+v.R2);return [['U₁ = U₂ = U',so(v.U,1)+' V'],['I₁ = U : R₁',so(I1,3)+' A'],['I₂ = U : R₂',so(I2,3)+' A'],['I = I₁ + I₂',so(I1+I2,3)+' A'],['R_tđ = R₁R₂ : (R₁ + R₂)',so(R,2)+' Ω'],['U : I',so(v.U/(I1+I2),2)+' Ω']]}});

/* 23) Bài 13 – Công suất điện của bóng đèn */
const DEN=[100,75,40];
S.them({id:'vl9_congsuatden',mon:M,lop:[9],bai:'Bài 13',ten:'Công suất điện và điện năng tiêu thụ của đèn',mota:'Bóng đèn ghi 220 V – 100 W: khi dùng đúng hiệu điện thế định mức 220 V, đèn có công suất 100 W và sáng bình thường. Chỉnh U: 𝒫 = U·I; U nhỏ hơn định mức thì đèn sáng yếu, lớn hơn thì dễ hỏng. Điện năng tiêu thụ W = 𝒫·t (1 kWh = 1 số điện).',kt:[600,320],
 tham:{U:{min:0,max:250,buoc:5,mac:220,ten:'Hiệu điện thế U',dv:'V'},t:{min:0,max:10,buoc:0.5,mac:5,ten:'Thời gian dùng t',dv:'giờ'}},
 trangthai:()=>({k:0}),nut:[{ten:'Đổi bóng đèn',lam:(v,st)=>{st.k=(st.k+1)%DEN.length}}],
 ve:(v,st,t,K)=>{const Pd=DEN[st.k],R=220*220/Pd,I=v.U/R,P=v.U*I,b=kep(P/Pd,0,1.25);let s=K.hcn(0,0,600,320,{f:'#eceff1',m:'#eceff1'});
  s+=`<defs><radialGradient id="vl9den"><stop offset="0" stop-color="#fff59d" stop-opacity="0.95"/><stop offset="1" stop-color="#fff59d" stop-opacity="0"/></radialGradient></defs>`;
  if(b>0.01)s+=`<circle cx="200" cy="130" r="${(50+90*b).toFixed(1)}" fill="url(#vl9den)" fill-opacity="${Math.min(1,b).toFixed(2)}"/>`;
  s+=K.tron(200,130,52,{f:b>0.01?'#fffde7':'#f5f5f5',m:'#90a4ae',w:2})+K.hcn(178,178,44,40,{f:'#9e9e9e',m:'#616161',r:4});
  const fc=b<0.05?'#5d4037':b<0.4?'#e65100':b<0.8?'#ffa000':'#fff176';s+=K.gap([[185,178],[185,130],[190,120],[195,135],[200,120],[205,135],[210,120],[215,130],[215,178]],{m:fc,w:2.5});
  s+=K.chu(200,250,'Đèn 220 V – '+Pd+' W',{c:15,dam:1})+K.chu(200,272,v.U>220.5?'U lớn hơn định mức: đèn sáng hơn, dễ cháy!':Math.abs(v.U-220)<1e-9?'Sáng bình thường':v.U<1e-9?'Đèn tắt':'Sáng yếu hơn bình thường',{c:13,dam:1,m:v.U>220.5?'#c62828':'#2e7d32'});
  s+=K.chu(330,60,'𝒫 = U · I = '+so(v.U,0)+' · '+so(I,3),{a:'start',c:14})+K.chu(330,84,'   = '+so(P,1)+' W',{a:'start',c:16,dam:1,m:'#e65100'});
  s+=K.chu(330,130,'W = 𝒫 · t = '+so(P/1000,3)+' kW · '+so(v.t,1)+' h',{a:'start',c:14})+K.chu(330,154,'   = '+so(P*v.t/1000,3)+' kWh',{a:'start',c:16,dam:1,m:'#1565c0'})+K.chu(330,178,'   = '+ngan(P*v.t*3600)+' J',{a:'start',c:13,m:'#1565c0'});return s},
 so:(v,st)=>{const Pd=DEN[st.k],R=220*220/Pd,I=v.U/R,P=v.U*I;return [['R đèn = U²đm : 𝒫đm',so(R,1)+' Ω'],['I = U : R',so(I,3)+' A'],['𝒫 = U·I',so(P,1)+' W'],['So với định mức',so(P/Pd*100,0)+' %'],['W = 𝒫·t',so(P*v.t/1000,3)+' kWh']]}});

/* 24) Bài 13 – Tính tiền điện của gia đình */
const TB=[['Đèn LED (5 bóng)',50,6],['Quạt điện',50,8],['Tủ lạnh (𝒫 trung bình)',60,24],['Ti vi',100,4],['Nồi cơm điện',700,1],['Máy giặt',500,1],['Bình nóng lạnh',2500,0.5],['Điều hoà',1000,-1]];
S.them({id:'vl9_tiendien',mon:M,lop:[9],bai:'Bài 13',ten:'Điện năng tiêu thụ và tiền điện của gia đình',mota:'Bấm để bật/tắt từng thiết bị, chỉnh số giờ dùng điều hoà và đơn giá. Điện năng mỗi thiết bị W = 𝒫·t (kWh); cộng lại theo tháng (30 ngày) rồi nhân đơn giá để ước tính tiền điện. Thiết bị công suất lớn dùng lâu (điều hoà, bình nóng lạnh) tốn điện nhiều nhất. (Đơn giá chỉ để luyện tập; giá thực tế tính theo bậc thang.)',kt:[620,360],
 tham:{h:{min:0,max:12,buoc:0.5,mac:6,ten:'Giờ dùng điều hoà/ngày',dv:'h'},gia:{min:1500,max:4000,buoc:50,mac:2500,ten:'Đơn giá',dv:'đ/kWh'}},
 trangthai:()=>({on:TB.map(()=>true)}),nut:TB.map((d,i)=>({ten:'Bật/tắt: '+d[0].replace(/ \(.*\)/,''),lam:(v,st)=>{st.on[i]=!st.on[i]}})),
 ve:(v,st,t,K)=>{const kw=TB.map((d,i)=>st.on[i]?d[1]*(d[2]<0?v.h:d[2])*30/1000:0),mx=Math.max(60,...kw),tong=kw.reduce((a,b)=>a+b,0);let s=K.chu(10,22,'Điện năng mỗi tháng (30 ngày)',{a:'start',c:14,dam:1});
  TB.forEach((d,i)=>{const y=42+i*34,w=kw[i]/mx*270,hh=d[2]<0?v.h:d[2];s+=K.chu(10,y+15,d[0],{a:'start',c:12,m:st.on[i]?'#000':'#9e9e9e'})+K.chu(10,y+28,so(d[1],0)+' W × '+so(hh,1)+' h/ngày',{a:'start',c:10,m:'#78909c'});
   s+=K.hcn(190,y+4,270,20,{f:'#f5f5f5',m:'#eceff1',w:1})+(w>0.5?K.hcn(190,y+4,w,20,{f:'#fb8c00',m:'#ef6c00',w:1}):'')+K.chu(468,y+19,st.on[i]?so(kw[i],1)+' kWh':'(tắt)',{a:'start',c:12,dam:st.on[i]?1:0,m:st.on[i]?'#000':'#9e9e9e'})});
  s+=K.chu(610,340,'Tổng: '+so(tong,1)+' kWh ≈ '+ngan(tong*v.gia)+' đ',{a:'end',c:15,dam:1,m:'#c62828'});return s},
 so:(v,st)=>{const P=TB.reduce((a,d,i)=>a+(st.on[i]?d[1]:0),0),ngay=TB.reduce((a,d,i)=>a+(st.on[i]?d[1]*(d[2]<0?v.h:d[2])/1000:0),0);return [['Tổng công suất nếu bật cùng lúc',ngan(P)+' W'],['Điện năng 1 ngày',so(ngay,2)+' kWh'],['Điện năng 30 ngày',so(ngay*30,1)+' kWh'],['Tiền điện ước tính',ngan(ngay*30*v.gia)+' đ']]}});

/* ======================= CHƯƠNG 4 – ĐIỆN TỪ ======================= */
/* 25) Bài 14 – Cảm ứng điện từ: nam châm – cuộn dây */
const CU={a:70,xc:400,A:240,u0:20};
const cuU=(v,t)=>CU.u0+CU.A*(1+Math.cos(2*Math.PI*v.f*t))/2;
const cuI=(v,st,t)=>{const u=cuU(v,t),q=u/CU.a,dPhi=-2*q/CU.a/((1+q*q)*(1+q*q)),du=-CU.A*Math.PI*v.f*Math.sin(2*Math.PI*v.f*t);return -(v.N/400)*dPhi*du/3*(st.dao?-1:1)};
S.them({id:'vl9_camung',mon:M,lop:[9],bai:'Bài 14',ten:'Cảm ứng điện từ: nam châm và cuộn dây',mota:'Bấm Chạy: nam châm được đưa vào rồi kéo ra khỏi cuộn dây. Khi số đường sức từ xuyên qua cuộn dây biến thiên thì trong cuộn dây xuất hiện dòng điện cảm ứng (kim điện kế lệch); đưa vào và kéo ra cho dòng điện ngược chiều nhau; nam châm đứng yên (tốc độ 0) thì không có dòng điện. Di chuyển càng nhanh, số vòng dây càng nhiều thì dòng càng mạnh.',kt:[620,340],hoatHinh:true,
 tham:{f:{min:0,max:1.5,buoc:0.1,mac:0.4,ten:'Tốc độ (lần/s)',dv:''},N:{min:100,max:1000,buoc:100,mac:400,ten:'Số vòng dây',dv:'vòng'}},
 trangthai:()=>({dao:false}),nut:[{ten:'Đảo cực nam châm',lam:(v,st)=>{st.dao=!st.dao}}],
 ve:(v,st,t,K)=>{const u=cuU(v,t),xt=CU.xc-u,i=cuI(v,st,t),q=u/CU.a,phi=1/(1+q*q),cy=130;let s='';
  /* cuộn dây */const nv=Math.round(4+v.N/100);for(let k=0;k<nv;k++){const x=330+k*140/(nv-1);s+=`<path d="M${x.toFixed(1)} ${cy-45} A 8 45 0 0 0 ${x.toFixed(1)} ${cy+45}" fill="none" stroke="#bf8040" stroke-width="2.2"/>`}
  /* đường sức qua cuộn dây */const nl=Math.round(10*phi);for(let k=0;k<10;k++){const sg=k%2?1:-1,j=Math.floor(k/2),y1=cy+sg*(2+j*3);if(k<nl){const yy=cy+sg*(4+j*8);s+=`<path d="M${xt.toFixed(1)} ${y1.toFixed(1)} C ${(xt+40).toFixed(1)} ${y1.toFixed(1)} 320 ${yy} 480 ${yy}" fill="none" stroke="#43a047" stroke-width="1.1"/>`}else{const r=24+j*14;s+=`<path d="M${xt.toFixed(1)} ${y1.toFixed(1)} C ${(xt+r).toFixed(1)} ${(y1+sg*4).toFixed(1)} ${(xt+r).toFixed(1)} ${(cy+sg*(r+14)).toFixed(1)} ${(xt-20).toFixed(1)} ${(cy+sg*(r+12)).toFixed(1)}" fill="none" stroke="#43a047" stroke-width="1.1"/>`}}
  s+=K.hcn(xt-120,cy-17,60,34,{f:st.dao?'#e53935':'#1e88e5',m:'#333'})+K.hcn(xt-60,cy-17,60,34,{f:st.dao?'#1e88e5':'#e53935',m:'#333'})+K.chu(xt-90,cy+6,st.dao?'N':'S',{c:16,dam:1,m:'#fff'})+K.chu(xt-30,cy+6,st.dao?'S':'N',{c:16,dam:1,m:'#fff'});
  for(let k=0;k<nv;k++){const x=330+k*140/(nv-1);s+=`<path d="M${x.toFixed(1)} ${cy-45} A 8 45 0 0 1 ${x.toFixed(1)} ${cy+45}" fill="none" stroke="#e6a35c" stroke-width="2.4"/>`}
  s+=K.gap([[330,cy+45],[330,270],[360,270]],{m:'#795548',w:1.6})+K.gap([[470,cy+45],[470,270],[440,270]],{m:'#795548',w:1.6});
  /* điện kế */const ga=kep(i*40,-65,65);s+=K.tron(400,280,40,{f:'#fffde7',m:'#333',w:2})+cung(400,300,42,-150,-30,{m:'#333',w:1})+K.duong(400,258,400,264,{w:1})+K.duong(400,300,400+42*Math.sin(rad(ga)),300-42*Math.cos(rad(ga)),{m:'#c62828',w:2.2})+K.tron(400,300,3,{f:'#333'})+K.chu(400,316,'G',{c:12,dam:1});
  /* đồ thị i(t) */const X=490,Y=210,Wg=120,Hg=100;s+=K.hcn(X,Y,Wg,Hg,{f:'#fff',m:'#cfd8dc',w:1})+K.duong(X,Y+Hg/2,X+Wg,Y+Hg/2,{m:'#90a4ae',w:1})+K.chu(X+Wg/2,Y-6,'dòng điện cảm ứng i(t)',{c:11});let p=[];for(let k=0;k<=80;k++){const tau=t-3+3*k/80;p.push([X+Wg*k/80,Y+Hg/2-kep(cuI(v,st,Math.max(0,tau))*20,-48,48)])}s+=K.gap(p,{m:'#c62828',w:1.6});
  const dx=-CU.A*Math.PI*v.f*Math.sin(2*Math.PI*v.f*t);s+=K.chu(20,30,t===0?'Bấm Chạy để di chuyển nam châm':v.f===0?'Nam châm đứng yên':(-dx>0.5?'Nam châm đang được đưa vào cuộn dây':dx>0.5?'Nam châm đang được kéo ra':'Nam châm đổi chiều chuyển động'),{a:'start',c:14,dam:1});return s},
 so:(v,st,t)=>{const u=cuU(v,t),q=u/CU.a,phi=1/(1+q*q),i=cuI(v,st,t);return [['Số đường sức qua cuộn dây',String(Math.round(10*phi))+' / 10'],['Độ lệch kim',so(kep(i*40,-65,65),0)+'°'],['Chiều dòng điện',Math.abs(i)<0.02?'không có dòng':(i>0?'chiều thứ nhất (kim lệch phải)':'chiều ngược lại (kim lệch trái)')],['Số vòng dây',String(v.N)]]}});

/* 26) Bài 14 – Máy phát điện xoay chiều */
S.them({id:'vl9_mayphat',mon:M,lop:[9],bai:'Bài 14',ten:'Máy phát điện xoay chiều',mota:'Bấm Chạy: nam châm quay trong lòng cuộn dây làm số đường sức từ qua cuộn dây lúc tăng lúc giảm, nên dòng điện cảm ứng luân phiên đổi chiều – dòng điện xoay chiều (hai đèn LED mắc ngược chiều thay nhau sáng). Quay càng nhanh, tần số và hiệu điện thế cực đại càng lớn. Lưới điện Việt Nam có tần số 50 Hz.',kt:[620,340],hoatHinh:true,
 tham:{n:{min:0,max:3,buoc:0.1,mac:0.5,ten:'Tốc độ quay',dv:'vòng/s'}},
 ve:(v,st,t,K)=>{const th=2*Math.PI*v.n*t,U0=4*v.n,u=U0*Math.sin(th),cx=170,cy=150;let s='';
  /* hai cuộn dây cố định */[cx-118,cx+118].forEach(x=>{s+=K.hcn(x-14,cy-40,28,80,{f:'#ffe0b2',m:'#795548',w:1.4});for(let k=0;k<7;k++)s+=K.duong(x-14,cy-34+k*11,x+14,cy-30+k*11,{m:'#bf8040',w:2})});
  s+=K.tron(cx,cy,96,{m:'#b0bec5',w:1,d:1});const c=Math.cos(th),sn=Math.sin(th),bx=(r,w)=>[cx+r*c-w*sn,cy+r*sn+w*c];
  s+=K.da([bx(0,-16),bx(80,-16),bx(80,16),bx(0,16)],{f:'#e53935',m:'#333'})+K.da([bx(-80,-16),bx(0,-16),bx(0,16),bx(-80,16)],{f:'#1e88e5',m:'#333'})+K.chu(...bx(55,0),'N',{c:14,dam:1,m:'#fff'})+K.chu(...bx(-55,0),'S',{c:14,dam:1,m:'#fff'})+K.tron(cx,cy,5,{f:'#333'});
  /* đèn LED *//* hai LED mắc song song, ngược chiều nhau: mỗi LED chỉ cho dòng đi theo một chiều */const ld=(x,y,on,mau,ph)=>K.tron(x,y,11,{f:on?mau:'#eeeeee',m:'#555'})+(on?K.tron(x,y,16,{m:mau,w:1.5}):'')+K.da(ph?[[x-5,y-5],[x-5,y+5],[x+5,y]]:[[x+5,y-5],[x+5,y+5],[x-5,y]],{f:'#333',m:'#333',w:1})+K.duong(ph?x+5:x-5,y-6,ph?x+5:x-5,y+6,{m:'#333',w:1.6});
  s+=K.gap([[cx-118,cy+40],[cx-118,298],[100,298]],{m:'#795548',w:1.4})+K.gap([[cx+118,cy+40],[cx+118,298],[240,298]],{m:'#795548',w:1.4})+K.gap([[100,276],[100,320],[240,320],[240,276],[100,276]],{m:'#795548',w:1.4});
  s+=ld(185,276,u>0.3,'#e53935',1)+ld(185,320,u<-0.3,'#43a047',0)+K.chu(135,271,'LED 1',{c:10})+K.chu(135,315,'LED 2',{c:10});
  /* đồ thị */const X=350,Y=60,Wg=230,Hg=200,ax=K.truc({x0:0,x1:2.2,y0:-12,y1:12,X,Y,W:Wg,H:Hg,bx:0.5,by:4,tx:'t (s)',ty:'u (V)'});s+=ax.s;let p=[];for(let k=0;k<=200;k++){const tau=t-2+2*k/200;p.push([ax.px(2*k/200),ax.py(kep(U0*Math.sin(2*Math.PI*v.n*tau),-12,12))])}s+=K.gap(p,{m:'#c62828',w:2});
  s+=K.chu(X+Wg/2,Y+Hg+38,'(đồ thị trong 2 giây gần nhất)',{c:11,m:'#78909c'});return s},
 so:(v,st,t)=>{const U0=4*v.n,u=U0*Math.sin(2*Math.PI*v.n*t);return [['Tần số f',so(v.n,1)+' Hz'],['Chu kì T = 1 : f',v.n>0?so(1/v.n,2)+' s':'–'],['Hiệu điện thế cực đại',so(U0,1)+' V'],['u tức thời',so(u,2)+' V'],['Đèn sáng',u>0.3?'LED 1':u<-0.3?'LED 2':'không đèn nào']]}});

/* 27) Bài 15 – Tác dụng từ của dòng điện xoay chiều */
S.them({id:'vl9_tacdungxc',mon:M,lop:[9],bai:'Bài 15',ten:'Tác dụng từ của dòng điện xoay chiều',mota:'Bấm Chạy, bấm nút để chuyển giữa dòng điện một chiều và xoay chiều. Dòng một chiều: kim nam châm lệch hẳn về một phía. Dòng xoay chiều: lực từ đổi chiều theo dòng điện nên kim dao động qua lại (ở 50 Hz kim chỉ rung nhẹ); nam châm điện vẫn hút đinh sắt với cả hai loại dòng điện.',kt:[600,320],hoatHinh:true,
 tham:{f:{min:0.2,max:3,buoc:0.1,mac:0.5,ten:'Tần số (rất nhỏ để quan sát)',dv:'Hz'}},
 trangthai:()=>({xc:true}),nut:[{ten:'Một chiều / Xoay chiều',lam:(v,st)=>{st.xc=!st.xc}}],
 ve:(v,st,t,K)=>{const i=st.xc?Math.sin(2*Math.PI*v.f*t):1,cy=130;let s=K.hcn(170,cy-30,180,60,{f:'#b0bec5',m:'#546e7a'});for(let k=0;k<14;k++)s+=K.duong(176+k*12.5,cy-38,182+k*12.5,cy+38,{m:'#bf8040',w:2.4});
  s+=K.gap([[176,cy+38],[176,250],[240,250]],{m:'#795548',w:1.4})+K.gap([[344,cy+38],[344,250],[280,250]],{m:'#795548',w:1.4})+K.hcn(232,236,56,28,{f:'#fff',m:'#333'})+K.chu(260,255,st.xc?'~':'+  −',{c:st.xc?20:13,dam:1});
  s+=K.chu(260,290,st.xc?'Nguồn xoay chiều':'Nguồn một chiều',{c:13,dam:1});
  /* đinh sắt bị hút */s+=K.duong(120,cy,160,cy,{m:'#455a64',w:5})+K.da([[160,cy-4],[168,cy],[160,cy+4]],{f:'#455a64',m:'#455a64',w:1})+K.duong(112,cy-8,112,cy+8,{m:'#455a64',w:3})+K.chu(130,cy-16,'đinh sắt bị hút',{c:11});
  /* la bàn */const a=deg(Math.atan(3*i)),lx=470,ly=cy,c=Math.sin(rad(a)),d=-Math.cos(rad(a));s+=K.tron(lx,ly,42,{f:'#fffde7',m:'#795548',w:2})+K.chu(lx,ly-48,'Kim nam châm',{c:12,dam:1});
  s+=K.da([[lx+34*c,ly+34*d],[lx-6*d,ly+6*c],[lx+6*d,ly-6*c]],{f:'#e53935',m:'#b71c1c',w:1})+K.da([[lx-34*c,ly-34*d],[lx-6*d,ly+6*c],[lx+6*d,ly-6*c]],{f:'#1e88e5',m:'#0d47a1',w:1})+K.tron(lx,ly,3,{f:'#333'});
  const X=380,Y=230,Wg=200,Hg=70;s+=K.hcn(X,Y,Wg,Hg,{f:'#fff',m:'#cfd8dc',w:1})+K.duong(X,Y+Hg/2,X+Wg,Y+Hg/2,{m:'#90a4ae',w:1})+K.chu(X+Wg/2,Y-4,'cường độ dòng điện i(t)',{c:11});let p=[];for(let k=0;k<=100;k++){const tau=t-3+3*k/100;p.push([X+Wg*k/100,Y+Hg/2-(st.xc?Math.sin(2*Math.PI*v.f*Math.max(0,tau)):1)*28])}s+=K.gap(p,{m:'#c62828',w:1.6});return s},
 so:(v,st,t)=>{const i=st.xc?Math.sin(2*Math.PI*v.f*t):1;return [['Loại dòng điện',st.xc?'xoay chiều':'một chiều'],['i tức thời (so với cực đại)',so(i,2)],['Kim lệch',so(deg(Math.atan(3*i)),0)+'° '+(Math.abs(i)<0.02?'':(i>0?'(phải)':'(trái)'))],['Đinh sắt','luôn bị hút']]}});

/* ======================= CHƯƠNG 5 – NĂNG LƯỢNG VỚI CUỘC SỐNG ======================= */
/* 28) Bài 16 – Nhà máy nhiệt điện than */
S.them({id:'vl9_nhietdien',mon:M,lop:[9],bai:'Bài 16',ten:'Nhiệt điện than: từ nhiên liệu hoá thạch đến điện',mota:'Chọn lượng điện cần sản xuất và hiệu suất nhà máy, bấm Chạy. Năng lượng hoá học của than → nhiệt năng (lò hơi) → cơ năng (tua bin) → điện năng (máy phát); phần lớn năng lượng bị mất thành nhiệt thải. Than cần dùng: m = Q : q với Q = W : H, q ≈ 27·10⁶ J/kg; đốt than còn thải nhiều CO₂ gây hiệu ứng nhà kính.',kt:[620,320],hoatHinh:true,
 tham:{W:{min:1,max:1000,buoc:1,mac:100,ten:'Điện năng cần',dv:'kWh'},H:{min:20,max:45,buoc:1,mac:35,ten:'Hiệu suất H',dv:'%'}},
 ve:(v,st,t,K)=>{const B=[['Than đá','hoá năng','#424242'],['Lò hơi','nhiệt năng','#e64a19'],['Tua bin','cơ năng','#1976d2'],['Máy phát','điện năng','#f9a825']];let s='';
  B.forEach((b,k)=>{const x=20+k*152;s+=K.hcn(x,40,118,56,{f:b[2],m:'#333',r:8})+K.chu(x+59,64,b[0],{c:14,dam:1,m:'#fff'})+K.chu(x+59,84,b[1],{c:12,m:'#fff'});if(k<3){s+=K.mui(x+120,68,x+150,68,'#555',2);const p=(t*0.8+k*0.3)%1;s+=K.tron(x+122+p*26,68,3,{f:'#ffeb3b',m:'#f57f17',w:1})}});
  const X=30,Wb=560,h=v.H/100;s+=K.chu(X,140,'Năng lượng than toả ra Q = 100 %',{a:'start',c:13,dam:1})+K.hcn(X,150,Wb*h,34,{f:'#fbc02d',m:'#f57f17',w:1})+K.hcn(X+Wb*h,150,Wb*(1-h),34,{f:'#ffab91',m:'#e64a19',w:1})+K.chu(X+Wb*h/2,172,'điện năng '+so(v.H,0)+' %',{c:12,dam:1})+K.chu(X+Wb*h+Wb*(1-h)/2,172,'nhiệt thải, hao phí '+so(100-v.H,0)+' %',{c:12,dam:1});
  const Wj=v.W*3.6e6,Q=Wj/h,m=Q/27e6,co2=m*0.75*44/12;s+=K.chu(X,220,'Than cần đốt: m = Q : q = '+so(Q/1e6,1)+' MJ : 27 MJ/kg ≈ '+so(m,1)+' kg',{a:'start',c:14,dam:1,m:'#424242'});
  const dv=[1,2,5,10,20,50,100].find(q=>m/q<=40)||100,nk=Math.min(40,Math.round(m/dv));for(let k=0;k<nk;k++)s+=K.tron(40+(k%20)*14,246+Math.floor(k/20)*14,5,{f:'#212121',m:'#000',w:1});s+=K.chu(330,262,'(mỗi viên ≈ '+dv+' kg than)',{a:'start',c:11,m:'#616161'});
  s+=K.chu(X,305,'CO₂ thải ra ước tính ≈ '+so(co2,1)+' kg',{a:'start',c:14,dam:1,m:'#6d4c41'});return s},
 so:v=>{const Wj=v.W*3.6e6,Q=Wj/(v.H/100),m=Q/27e6;return [['W = '+so(v.W,0)+' kWh',so(Wj/1e6,1)+' MJ'],['Q = W : H',so(Q/1e6,1)+' MJ'],['m than = Q : q',so(m,2)+' kg'],['Nhiệt thải',so((Q-Wj)/1e6,1)+' MJ'],['CO₂ (than ~75 % carbon)',so(m*0.75*44/12,1)+' kg']]}});

/* 29) Bài 17 – Pin Mặt Trời */
S.them({id:'vl9_pinmt',mon:M,lop:[9],bai:'Bài 17',ten:'Pin Mặt Trời: góc chiếu và công suất',mota:'Đổi độ cao Mặt Trời và góc nghiêng tấm pin. Công suất điện 𝒫 = H·E·S·cos θ (θ: góc giữa tia nắng và pháp tuyến tấm pin, E ≈ 1000 W/m² khi trời nắng gắt, H = 20 %). Tia nắng càng gần vuông góc với tấm pin (θ nhỏ) thì pin càng cho nhiều điện – năng lượng Mặt Trời là năng lượng tái tạo, sạch.',kt:[620,340],
 tham:{h:{min:5,max:90,buoc:1,mac:50,ten:'Độ cao Mặt Trời',dv:'°'},b:{min:0,max:80,buoc:1,mac:30,ten:'Góc nghiêng tấm pin',dv:'°'},S:{min:1,max:30,buoc:1,mac:10,ten:'Diện tích S',dv:'m²'}},
 ve:(v,st,t,K)=>{const cx=360,cy=230,b=rad(v.b),h=rad(v.h),th=Math.abs(90-v.b-v.h),co=Math.cos(rad(th)),sx=cx-200*Math.cos(h),sy=cy-200*Math.sin(h);let s=K.hcn(0,0,620,290,{f:'#e3f2fd',m:'#e3f2fd'})+K.hcn(0,290,620,50,{f:'#a5d6a7',m:'#66bb6a'});
  s+=K.tron(sx,sy,22,{f:'#ffeb3b',m:'#f9a825',w:2});const ux=Math.cos(b),uy=-Math.sin(b);for(let k=-3;k<=3;k++){const px=cx+ux*16*k,py=cy+uy*16*k;s+=tia(px-150*Math.cos(h),py-150*Math.sin(h),px,py,'#fb8c00',1.4,0.85)}
  s+=K.duong(cx-56*ux,cy-56*uy,cx+56*ux,cy+56*uy,{m:'#1a237e',w:8})+K.duong(cx,cy,cx,290,{m:'#616161',w:4});
  const nx=-Math.sin(b),ny=-Math.cos(b);s+=khuat(cx,cy,cx+nx*110,cy+ny*110,'#000')+K.chu(cx+nx*118,cy+ny*118,'pháp tuyến',{c:11,a:'end'});
  s+=K.chu(610,311,'θ = '+so(th,0)+'°  →  cos θ = '+so(co,3),{a:'end',c:15,dam:1});s+=K.chu(610,333,'𝒫 = 0,2 · 1000 · '+so(v.S,0)+' · '+so(co,3)+' = '+so(0.2*1000*v.S*co,0)+' W',{a:'end',c:15,dam:1,m:'#2e7d32'});return s},
 so:v=>{const th=Math.abs(90-v.b-v.h),co=Math.cos(rad(th)),P=0.2*1000*v.S*co;return [['Góc θ',so(th,0)+'°'],['cos θ',so(co,3)],['𝒫 = H·E·S·cos θ',oat(P)],['Nếu giữ 5 giờ',so(P*5/1000,2)+' kWh'],['Đặt vuông góc (θ = 0)',oat(0.2*1000*v.S)]]}});

/* 30) Bài 17 – Điện gió */
S.them({id:'vl9_diengio',mon:M,lop:[9],bai:'Bài 17',ten:'Tua bin gió: công suất theo tốc độ gió',mota:'Chỉnh tốc độ gió v và chiều dài cánh R, bấm Chạy. Công suất điện ước tính 𝒫 = ½·ρ·S·v³·H (ρ ≈ 1,2 kg/m³, S = π·R², H ≈ 40 %): gió mạnh gấp đôi thì công suất tăng gấp 8; cánh dài gấp đôi thì công suất gấp 4. Điện gió là năng lượng tái tạo, không thải khí nhà kính khi vận hành.',kt:[620,360],hoatHinh:true,
 tham:{v:{min:3,max:15,buoc:0.5,mac:8,ten:'Tốc độ gió v',dv:'m/s'},R:{min:5,max:50,buoc:1,mac:40,ten:'Chiều dài cánh R',dv:'m'}},
 ve:(v,st,t,K)=>{const P=x=>0.5*1.2*Math.PI*v.R*v.R*x*x*x*0.4,hx=170,hy=170,Lb=40+v.R*2.2,om=6*v.v/v.R,a=om*t;let s=K.hcn(0,330,620,30,{f:'#a5d6a7',m:'#66bb6a'})+K.da([[hx-6,hy],[hx+6,hy],[hx+10,330],[hx-10,330]],{f:'#eceff1',m:'#90a4ae'});
  for(let k=0;k<3;k++){const b=a+k*2.0944,c=Math.cos(b),sn=Math.sin(b);s+=K.da([[hx+5*sn,hy-5*c],[hx+Lb*c,hy+Lb*sn],[hx-5*sn,hy+5*c]],{f:'#fafafa',m:'#607d8b',w:1.4})}s+=K.tron(hx,hy,8,{f:'#cfd8dc',m:'#607d8b'});
  for(let k=0;k<5;k++){const x=((t*v.v*14+k*60)%300)-20,y=60+k*50;s+=K.mui(x,y,x+20+v.v*2,y,'#64b5f6',1.6)}
  const ym=[0.05,0.1,0.2,0.5,1,2,5,10].find(q=>q>=P(15)/1e6)||10,ax=K.truc({x0:0,x1:16.5,y0:0,y1:ym,X:380,Y:40,W:200,H:230,bx:3,by:ym/5,tx:'v (m/s)',ty:'𝒫 (MW)'});s+=ax.s+K.ham(x=>P(x)/1e6,ax,{m:'#1565c0'})+K.tron(ax.px(v.v),ax.py(P(v.v)/1e6),5,{f:'#c62828',m:'#c62828'});
  s+=K.chu(20,30,'𝒫 ≈ '+oat(P(v.v)),{a:'start',c:16,dam:1,m:'#c62828'});return s},
 so:v=>{const Sq=Math.PI*v.R*v.R,P=0.5*1.2*Sq*Math.pow(v.v,3)*0.4;return [['S = π·R²',ngan(Sq)+' m²'],['𝒫 = ½·ρ·S·v³·H',oat(P)],['Tốc độ quay (≈)',so(6*v.v/v.R*60/(2*Math.PI),1)+' vòng/phút'],['Điện năng 1 ngày (gió đều)',so(P*24/1e6,2)+' MWh'],['Nếu v gấp đôi',oat(8*P)]]}});

/* 31) Bài 17 – Thuỷ điện */
S.them({id:'vl9_thuydien',mon:M,lop:[9],bai:'Bài 17',ten:'Nhà máy thuỷ điện: thế năng của nước thành điện',mota:'Chỉnh chiều cao cột nước h và lưu lượng Q, bấm Chạy. Mỗi m³ nước (1000 kg, P = 10 000 N) ở độ cao h có thế năng Wt = P·h; khi chảy xuống, thế năng chuyển thành động năng làm quay tua bin rồi thành điện năng. Công suất 𝒫 ≈ H·10 000·Q·h (H ≈ 90 %): đập càng cao, lưu lượng càng lớn thì công suất càng lớn.',kt:[620,340],hoatHinh:true,
 tham:{h:{min:10,max:150,buoc:5,mac:80,ten:'Chiều cao cột nước h',dv:'m'},Q:{min:10,max:1000,buoc:10,mac:200,ten:'Lưu lượng Q',dv:'m³/s'}},
 ve:(v,st,t,K)=>{const yb=300,sc=1.6,yw=yb-v.h*sc;let s=K.hcn(0,yb,620,40,{f:'#8d6e63',m:'#6d4c41'})+K.hcn(0,yw,200,yb-yw,{f:'#4fc3f7',m:'#0288d1',w:1})+K.da([[200,40],[230,40],[260,yb],[200,yb]],{f:'#9e9e9e',m:'#616161'});
  s+=K.chu(100,Math.max(yw-8,30),'hồ chứa',{c:12,dam:1,m:'#01579b'})+K.duong(30,yw,30,yb,{m:'#01579b',w:1})+K.chu(36,(yw+yb)/2,'h = '+so(v.h,0)+' m',{a:'start',c:12,dam:1,m:'#01579b'});
  s+=K.gap([[180,yb-14],[280,yb-14],[320,yb-6]],{m:'#0277bd',w:10});const sp=Math.sqrt(2*G*v.h)*6;for(let k=0;k<8;k++){const d=((t*sp+k*18)%140);const x=180+d;s+=K.tron(Math.min(x,320),yb-14+(x>280?(x-280)*0.2:0),2.5,{f:'#e1f5fe',m:'#e1f5fe',w:0.5})}
  const a=t*Math.sqrt(v.h)*v.Q/200;s+=K.tron(330,yb-12,18,{f:'#cfd8dc',m:'#455a64'});for(let k=0;k<4;k++){const b=a+k*Math.PI/2;s+=K.duong(330,yb-12,330+16*Math.cos(b),yb-12+16*Math.sin(b),{m:'#455a64',w:3})}
  s+=K.hcn(310,200,40,60,{f:'#ffb300',m:'#ff6f00',r:4})+K.chu(330,236,'MF',{c:12,dam:1})+K.duong(330,260,330,yb-30,{w:3})+K.chu(330,192,'máy phát',{c:11});
  s+=K.hcn(340,yb-8,280,10,{f:'#4fc3f7',m:'#4fc3f7',w:0.5});s+=K.gap([[350,220],[430,150],[530,150],[610,110]],{m:'#424242',w:1.4})+K.da([[430,150],[420,300],[440,300]],{m:'#616161',w:1.5})+K.da([[530,150],[520,300],[540,300]],{m:'#616161',w:1.5});
  const P=0.9*1e4*v.Q*v.h;s+=K.chu(610,40,'𝒫 ≈ '+oat(P),{a:'end',c:16,dam:1,m:'#c62828'});return s},
 so:v=>{const P=0.9*1e4*v.Q*v.h;return [['Wt của 1 m³ nước = P·h',jun(1e4*v.h)],['Công suất dòng nước 10 000·Q·h',oat(1e4*v.Q*v.h)],['Công suất điện (H = 90 %)',oat(P)],['Điện năng 1 ngày',so(P*24/1e6,0)+' MWh'],['Tốc độ nước ở chân đập ≈ √(2·10·h)',so(Math.sqrt(2*G*v.h),1)+' m/s']]}});
})();
;
/* TLGV_SIM – nhóm hs: KHTN 6–9 phần Hoá học & Sinh học, Khoa học 4–5 (Kết nối tri thức) – kính hiển vi, mô hình hạt, chuyển thể, tế bào, nguyên tử Bohr, hoá trị, quang hợp, dung dịch – nồng độ – độ tan, bảo toàn khối lượng, tốc độ phản ứng, thang pH, trung hoà, mol, di truyền Mendel, nguyên phân – giảm phân, giới tính; ánh sáng – bóng, âm thanh, truyền nhiệt, vòng tuần hoàn của nước, ngày và đêm, chuỗi thức ăn, chất rắn – lỏng – khí, vật dẫn điện, vật dẫn nhiệt */
(function(){if(!window.TLGV_SIM)return;const S=window.TLGV_SIM,KK=S.K;
const KHTN='Khoa học tự nhiên',KH='Khoa học';
const so=(x,d)=>KK.so(x,d==null?2:d);
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const rd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const tri=(u,L)=>{if(L<=0)return 0;const m=((u%(2*L))+2*L)%(2*L);return m<=L?m:2*L-m};
const gt=(cx,cy,ang,inner,sc)=>`<g transform="translate(${(+cx).toFixed(1)},${(+cy).toFixed(1)}) rotate(${(+ang).toFixed(1)})${sc?' scale('+(+sc).toFixed(3)+')':''}">${inner}</g>`;
const op=(a,inner)=>`<g opacity="${cl(+a,0,1).toFixed(2)}">${inner}</g>`;
const mix=(c1,c2,f)=>{f=cl(f,0,1);const a=[1,3,5].map(i=>parseInt(c1.slice(i,i+2),16)),b=[1,3,5].map(i=>parseInt(c2.slice(i,i+2),16));return 'rgb('+a.map((x,i)=>Math.round(x+(b[i]-x)*f)).join(',')+')'};
const nice=r=>{if(!(r>0))return 1;const p=Math.pow(10,Math.floor(Math.log10(r))),f=r/p;return (f<1.5?1:f<3.5?2:f<7.5?5:10)*p};
const sub=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]);
const sup=s=>String(s).replace(/[\d−-]/g,d=>d==='-'||d==='−'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]);
const sci=x=>{if(!(x>0))return '0';const e=Math.floor(Math.log10(x)+1e-9),m=x/Math.pow(10,e);return (Math.abs(m-1)<0.005?'':so(m,2)+'·')+'10'+sup(e)};
const nh=(x,d)=>{let s=so(x,d);const neg=s[0]==='−';if(neg)s=s.slice(1);let [a,b]=s.split(',');if(a.length>4)a=a.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (neg?'−':'')+a+(b?','+b:'')};
const R=(K,x,y,w,h,o)=>K.hcn(x,y,Math.max(0,w),Math.max(0,h),o);
/* que (thanh bo tròn) */
const que=(x1,y1,x2,y2,m,w)=>`<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${m}" stroke-width="${w}" stroke-linecap="round"/>`;
/* cốc thuỷ tinh có vạch chia: x,y góc trên trái; lv = phần chất lỏng 0..1; vach: [[phần,nhãn],…] */
const coc=(K,x,y,w,h,lv,mau,vach)=>{let s='';const hl=cl(lv,0,1)*h;if(hl>0.5)s+=R(K,x+2,y+h-hl,w-4,hl-2,{f:mau,m:'none'});
 (vach||[]).forEach(([f,nl])=>{const yy=y+h-f*h;s+=K.duong(x+w-18,yy,x+w-2,yy,{m:'#455a64',w:1})+(nl?K.chu(x+w-21,yy+4,nl,{a:'end',c:10,m:'#37474f'}):'')});
 s+=`<path d="M${x-6} ${y} L${x} ${y+6} L${x} ${y+h-6} Q${x} ${y+h} ${x+6} ${y+h} L${x+w-6} ${y+h} Q${x+w} ${y+h} ${x+w} ${y+h-6} L${x+w} ${y}" fill="none" stroke="#546e7a" stroke-width="2.4"/>`;return s};
/* nhiệt kế đứng */
const nhietke=(K,x,y0,y1,T,Tmin,Tmax,buoc,mau)=>{let s=R(K,x-6,y0,12,y1-y0,{f:'#fff',m:'#607d8b',r:6})+K.tron(x,y1+8,10,{f:mau||'#e53935',m:'#607d8b'});const py=T2=>y1-(cl(T2,Tmin,Tmax)-Tmin)/(Tmax-Tmin)*(y1-y0-6);
 s+=R(K,x-3,py(T),6,y1+4-py(T),{f:mau||'#e53935',m:'none'});for(let q=Math.ceil(Tmin/buoc)*buoc;q<=Tmax+1e-9;q+=buoc)s+=K.duong(x+6,py(q),x+11,py(q),{w:1})+K.chu(x+14,py(q)+4,so(q,0),{a:'start',c:10});return s};
/* đèn sáng */
const denSang=(K,x,y,muc,r)=>{r=r||16;let s='';if(muc>0.01)s+=K.tron(x,y,r+6+12*muc,{f:'rgba(255,235,59,'+(0.25+0.4*muc).toFixed(2)+')',m:'none'});s+=K.tron(x,y,r,{f:muc>0.01?mix('#fffde7','#ffee58',muc):'#eceff1',m:'#455a64',w:1.6});
 s+=K.gap([[x-r*0.45,y+r*0.6],[x-r*0.3,y-r*0.2],[x-r*0.1,y+r*0.1],[x+r*0.1,y-r*0.2],[x+r*0.3,y+r*0.1],[x+r*0.45,y+r*0.6]],{m:muc>0.01?'#f57f17':'#78909c',w:1.4})+R(K,x-r*0.5,y+r*0.85,r,r*0.6,{f:'#90a4ae',m:'#546e7a',w:1});return s};
/* hạt đậu Hà Lan: vàng/xanh, trơn/nhăn */
const hat=(K,x,y,r,vang,tron)=>{const f=vang?'#fdd835':'#7cb342',m=vang?'#f9a825':'#33691e';if(tron!==false)return K.tron(x,y,r,{f,m,w:1.2});const p=[];for(let i=0;i<20;i++){const a=i/20*2*Math.PI,rr=r*(i%2?0.86:1);p.push([x+rr*Math.cos(a),y+rr*Math.sin(a)])}return K.da(p,{f,m,w:1.2})};
/* C_M có chỉ số dưới M (SVG) */
const cmT=(x,y,rest,o)=>{o=o||{};return `<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.c||13}" fill="${o.m||'#000'}"${o.dam?' font-weight="bold"':''}>C<tspan baseline-shift="sub" font-size="${Math.round((o.c||13)*0.7)}">M</tspan>${KK.ESC(rest)}</text>`};
const bang=(K,x,y,w,h,f,m)=>R(K,x,y,w,h,{f:f||'#fff',m:m||'#90a4ae',r:6});

/* ======================= KHTN 6 ======================= */
/* 1) Bài 4 – kính hiển vi: độ phóng đại */
S.them({id:'hs_hienvi',mon:KHTN,lop:[6],bai:'Bài 4',ten:'Kính hiển vi quang học – độ phóng đại',
 mota:'Kéo thanh trượt chọn vật kính (4×, 10×, 40×, 100×) và thị kính (10×, 15×), quan sát tế bào biểu bì vảy hành trong thị trường. Độ phóng đại của kính = độ phóng đại vật kính × độ phóng đại thị kính; phóng đại càng lớn thì tế bào trông càng to nhưng thấy được càng ít tế bào.',kt:[620,370],
 tham:{vk:{min:1,max:4,buoc:1,mac:2,ten:'Vật kính (nấc 1–4)'},tk:{min:1,max:2,buoc:1,mac:1,ten:'Thị kính (nấc 1–2)'}},
 ve:(v,st,t,K)=>{const VK=[4,10,40,100][v.vk-1],TK=[10,15][v.tk-1],M=VK*TK;let s='';
  /* kính hiển vi (nhìn nghiêng) */
  s+=R(K,20,318,170,20,{f:'#546e7a',m:'#37474f',r:5})+R(K,28,96,22,224,{f:'#78909c',m:'#455a64',r:8})+R(K,40,225,132,10,{f:'#455a64',m:'#263238'})+R(K,70,219,90,6,{f:'#b3e5fc',m:'#0277bd',w:1});
  s+=R(K,40,104,90,12,{f:'#78909c',m:'#455a64'})+R(K,98,70,28,120,{f:'#eceff1',m:'#455a64'})+R(K,102,34,20,38,{f:v.tk===2?'#ffcc80':'#fff59d',m:'#455a64'});
  const lv=14+v.vk*5;s+=R(K,104,190,16,lv,{f:'#ffcc80',m:'#455a64'})+K.tron(39,205,11,{f:'#b0bec5',m:'#455a64'})+K.tron(112,285,10,{f:'#fff9c4',m:'#f9a825'})+K.chu(112,307,'đèn',{c:10,m:'#555'});
  s+=K.duong(124,52,150,52,{m:'#999',w:1})+K.chu(153,48,'Thị kính',{a:'start',c:12})+K.chu(153,64,TK+'×',{a:'start',c:14,dam:1,m:'#e65100'});
  s+=K.duong(120,198,150,198,{m:'#999',w:1})+K.chu(153,194,'Vật kính',{a:'start',c:12})+K.chu(153,210,VK+'×',{a:'start',c:14,dam:1,m:'#e65100'});
  s+=K.chu(178,234,'Bàn kính',{a:'start',c:11,m:'#555'})+K.chu(178,248,'(tiêu bản)',{a:'start',c:11,m:'#555'});
  /* thị trường */
  const cx=450,cy=178,r=150,px=300*M/180;/* đường kính thị trường thật ≈ 180 : M (mm) */
  const L=0.25*px,W=0.06*px,sw=cl(W*0.06,0.3,2.5);
  let cel=`<rect x="0" y="0" width="${L.toFixed(2)}" height="${W.toFixed(2)}" fill="#fff8e1" stroke="#8d6e63" stroke-width="${sw.toFixed(2)}"/><rect x="${(-L/2).toFixed(2)}" y="${W.toFixed(2)}" width="${L.toFixed(2)}" height="${W.toFixed(2)}" fill="#fff8e1" stroke="#8d6e63" stroke-width="${sw.toFixed(2)}"/><rect x="${(L/2).toFixed(2)}" y="${W.toFixed(2)}" width="${L.toFixed(2)}" height="${W.toFixed(2)}" fill="#fff8e1" stroke="#8d6e63" stroke-width="${sw.toFixed(2)}"/>`;
  if(W>5)cel+=`<ellipse cx="${(L*0.3).toFixed(2)}" cy="${(W*0.5).toFixed(2)}" rx="${(W*0.2).toFixed(2)}" ry="${(W*0.16).toFixed(2)}" fill="#a1887f"/><ellipse cx="${(L*0.8).toFixed(2)}" cy="${(W*1.5).toFixed(2)}" rx="${(W*0.2).toFixed(2)}" ry="${(W*0.16).toFixed(2)}" fill="#a1887f"/>`;
  s+=`<defs><clipPath id="hsHvC"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><pattern id="hsHvP" patternUnits="userSpaceOnUse" x="${cx}" y="${cy}" width="${L.toFixed(2)}" height="${(2*W).toFixed(2)}">${cel}</pattern></defs>`;
  s+=`<g clip-path="url(#hsHvC)"><rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" fill="url(#hsHvP)"/></g>`+K.tron(cx,cy,r,{w:6,m:'#263238'});
  /* thước tỉ lệ */
  const ds=[5,2,1,0.5,0.2,0.1,0.05,0.02,0.01];let q=ds.find(z=>z*px<=110)||0.01;const lq=q*px;
  s+=R(K,cx-r+20,cy+r-34,lq+16,24,{f:'rgba(255,255,255,0.85)',m:'none',r:4})+K.duong(cx-r+28,cy+r-16,cx-r+28+lq,cy+r-16,{w:3})+K.chu(cx-r+28+lq/2,cy+r-21,so(q,2)+' mm',{c:11,dam:1});
  s+=K.chu(cx,355,'Độ phóng đại: '+VK+' × '+TK+' = '+M+' lần',{c:15,dam:1,m:'#1565c0'});return s},
 so:v=>{const VK=[4,10,40,100][v.vk-1],TK=[10,15][v.tk-1],M=VK*TK,d=180/M,n=Math.PI*d*d/4/(0.25*0.06);
  return [['Vật kính',VK+'×'],['Thị kính',TK+'×'],['Độ phóng đại M',VK+' × '+TK+' = '+M],['Đường kính vùng thấy (thật)','≈ '+so(d,3)+' mm'],['Số tế bào thấy được',n>=1?'≈ '+nh(Math.round(n),0):'chưa tới 1 (thấy một phần tế bào)']]}});

/* 2) Bài 10 – mô hình hạt: rắn, lỏng, khí theo nhiệt độ */
S.them({id:'hs_hatnhiet',mon:KHTN,lop:[6],bai:'Bài 10',ten:'Mô hình hạt: thể rắn, lỏng, khí của nước',
 mota:'Kéo thanh trượt nhiệt độ rồi bấm Chạy: dưới 0 °C các hạt nước xếp khít, chỉ dao động tại chỗ (rắn); từ 0 °C đến 100 °C các hạt ở gần nhau nhưng trượt lên nhau (lỏng); trên 100 °C các hạt ở xa nhau, chuyển động hỗn độn nhanh (khí). Nhiệt độ càng cao, hạt chuyển động càng nhanh.',kt:[620,360],hoatHinh:true,
 tham:{T:{min:-30,max:130,buoc:5,mac:25,ten:'Nhiệt độ',dv:'°C'}},
 ve:(v,st,t,K)=>{const T=v.T,X0=20,Y0=20,W=320,H=320,N=30,r=11;let s=R(K,X0,Y0,W,H,{f:T>100?'#fff3e0':T>=0?'#e3f2fd':'#e1f5fe',m:'#546e7a',w:2.5});
  const th=T<0?0:T<=100?1:2,sp=Math.sqrt((T+273)/273);let pp='';
  for(let i=0;i<N;i++){let x,y;const c=i%6,h=Math.floor(i/6);
   if(th===0){const a=1+(T+30)/30*2.2;x=X0+W/2+(c-2.5)*23+a*Math.sin(t*11+i*1.7);y=Y0+H-r-2-h*23+a*Math.cos(t*13+i*2.3)}
   else if(th===1){const c2=i%10,h2=Math.floor(i/10),dir=h2%2?1:-1;x=X0+((((c2*32+16+h2*11+dir*sp*22*t+3*Math.sin(t*5+i))%W)+W)%W);y=Y0+H-r-2-h2*22+2.5*Math.sin(t*7+i*1.3)}
   else{x=X0+r+tri(rd(i)*900+sp*150*t*(0.6+rd(i+7)),W-2*r);y=Y0+r+tri(rd(i+40)*900+sp*150*t*(0.6+rd(i+17)),H-2*r)}
   pp+=K.tron(x,y,r,{f:th===0?'#4fc3f7':th===1?'#1e88e5':'#90caf9',m:'#0d47a1',w:1.2})}
  s+=`<defs><clipPath id="hsHatC"><rect x="${X0}" y="${Y0}" width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#hsHatC)">${pp}</g>`;
  if(th===1)s+=K.duong(X0,Y0+H-72,X0+W,Y0+H-72,{m:'#90caf9',w:1,d:1});
  s+=nhietke(K,390,40,290,T,-30,130,20);
  const ten=['THỂ RẮN (nước đá)','THỂ LỎNG (nước)','THỂ KHÍ (hơi nước)'][th],mau=['#0277bd','#1565c0','#e65100'][th];
  const dong=[['Hạt xếp khít, có trật tự,','chỉ dao động tại chỗ.','Có hình dạng và thể tích','xác định.'],['Hạt ở gần nhau, trượt','lên nhau, chuyển động','hỗn độn.','Thể tích xác định, hình','dạng theo bình chứa.'],['Hạt ở rất xa nhau,','chuyển động hỗn độn,','rất nhanh.','Chiếm đầy bình chứa.']][th];
  s+=K.chu(520,60,ten,{c:14,dam:1,m:mau});dong.forEach((d,k)=>s+=K.chu(440,100+k*20,d,{a:'start',c:12}));
  if(T===0)s+=K.chu(520,220,'0 °C: nước đá nóng chảy',{c:12,m:'#c62828'});if(T===100)s+=K.chu(520,220,'100 °C: nước sôi',{c:12,m:'#c62828'});
  s+=K.chu(520,320,'T = '+so(T,0)+' °C',{c:18,dam:1});return s},
 so:v=>{const T=v.T,th=T<0?0:T<=100?1:2;return [['Nhiệt độ',so(T,0)+' °C'],['Thể',['rắn','lỏng','khí'][th]],['Tốc độ hạt (so với 0 °C)','× '+so(Math.sqrt((T+273)/273),2)],['Khoảng cách giữa các hạt',['rất gần','gần','rất xa'][th]]]}});

/* 3) Bài 10 – đồ thị nhiệt độ khi đun nóng nước đá */
const dunQ=v=>{const m=v.m,Q1=m*2100*20,Q2=m*334000,Q3=m*4200*100;return {Q1,Q2,Q3,t1:Q1/v.P,t2:(Q1+Q2)/v.P,t3:(Q1+Q2+Q3)/v.P}};
const dunT=(v,tau)=>{const q=dunQ(v),Q=v.P*tau;if(Q<q.Q1)return [-20+Q/(v.m*2100),0,0];if(Q<q.Q1+q.Q2)return [0,(Q-q.Q1)/q.Q2,1];if(Q<q.Q1+q.Q2+q.Q3)return [(Q-q.Q1-q.Q2)/(v.m*4200),1,2];return [100,1,3]};
S.them({id:'hs_dunda',mon:KHTN,lop:[6],bai:'Bài 10',ten:'Đun nóng nước đá – đồ thị nhiệt độ theo thời gian',
 mota:'Chọn khối lượng nước đá (−20 °C) và công suất bếp, bấm Chạy. Trong khi nước đá nóng chảy (0 °C) và khi nước sôi (100 °C), nhiệt độ không đổi dù vẫn đun – đồ thị có các đoạn nằm ngang. Đun mạnh hơn hoặc ít nước đá hơn thì các giai đoạn ngắn lại.',kt:[620,380],hoatHinh:true,
 tham:{m:{min:0.1,max:1,buoc:0.1,mac:0.5,ten:'Khối lượng nước đá',dv:'kg'},P:{min:500,max:2000,buoc:100,mac:1000,ten:'Công suất bếp',dv:'W'}},
 ve:(v,st,t,K)=>{const q=dunQ(v),tw=q.t3*1.3,tau=Math.min(tw,t*tw/10),twm=tw/60;const ax=K.truc({x0:0,x1:twm,y0:-30,y1:112,X:52,Y:24,W:350,H:300,bx:nice(twm/6),by:20,tx:'t (phút)',ty:'T (°C)'});let s=ax.s;
  s+=K.duong(ax.px(0),ax.py(0),ax.px(twm),ax.py(0),{m:'#90caf9',w:1,d:1})+K.duong(ax.px(0),ax.py(100),ax.px(twm),ax.py(100),{m:'#ffab91',w:1,d:1});
  const bp=[0,q.t1,q.t2,q.t3,tw].filter(x=>x<tau);bp.push(tau);s+=K.gap(bp.map(x=>[ax.px(x/60),ax.py(dunT(v,x)[0])]),{m:'#c62828',w:2.6});
  const [T,f,ph]=dunT(v,tau);s+=K.tron(ax.px(tau/60),ax.py(T),5,{f:'#c62828',m:'#fff',w:1.5});
  /* cốc */
  const bx=450,by=150,bw=130,bh=150;s+=coc(K,bx,by,bw,bh,ph===0?0:0.25+0.35*(ph===1?f:1),'rgba(100,181,246,0.55)');
  const nd=ph===0?8:ph===1?Math.round(8*(1-f)):0;for(let i=0;i<nd;i++)s+=R(K,bx+10+(i%4)*29,by+bh-32-Math.floor(i/4)*30+(ph===1?-10*f:0),24,24,{f:'#e1f5fe',m:'#4fc3f7',r:4});
  if(ph===3)for(let i=0;i<8;i++){const yy=by+bh-10-((t*60+i*25)%(bh*0.6));s+=K.tron(bx+15+rd(i)*100,yy,3+rd(i+3)*3,{f:'#fff',m:'#64b5f6',w:1});s+=op(0.5,K.tron(bx+20+rd(i+5)*90,by-10-((t*30+i*9)%28),6,{f:'#eceff1',m:'none'}))}
  s+=`<path d="M${bx+40} ${by+bh+26} q 10 -22 25 -6 q 8 -18 25 0 q 5 10 -25 14 z" fill="#ff9800" stroke="#e65100"/>`+R(K,bx-5,by+bh+28,bw+10,10,{f:'#616161',m:'#424242'});
  s+=K.chu(515,60,['Nước đá nóng lên','Nước đá đang nóng chảy','Nước lỏng nóng lên','Nước đang sôi'][ph],{c:14,dam:1,m:'#c62828'})+K.chu(515,82,'T = '+so(T,1)+' °C',{c:14})+K.chu(515,104,'t = '+so(tau/60,2)+' phút',{c:13,m:'#555'});
  return s},
 so:(v,st,t)=>{const q=dunQ(v),tw=q.t3*1.3,tau=Math.min(tw,t*tw/10);return [['Thời gian',so(tau/60,2)+' phút'],['Nhiệt độ',so(dunT(v,tau)[0],1)+' °C'],['Nóng tới 0 °C',so(q.t1,0)+' s'],['Nóng chảy (0 °C)',so(q.t2-q.t1,0)+' s'],['Nước 0 → 100 °C',so(q.t3-q.t2,0)+' s'],['Nhiệt lượng để nóng chảy','≈ '+nh(q.Q2/1000,0)+' kJ']]}});

/* 4) Bài 20 – sự sinh sản của tế bào */
S.them({id:'hs_phanchia',mon:KHTN,lop:[6],bai:'Bài 20',ten:'Sự sinh sản của tế bào: 1 → 2 → 4 → 8…',
 mota:'Kéo thanh trượt số lần phân chia n. Mỗi lần phân chia, một tế bào mẹ tạo ra hai tế bào con, nên sau n lần phân chia, từ 1 tế bào tạo ra 2ⁿ tế bào. Kéo thời gian một lần phân chia để tính thời gian cần thiết.',kt:[620,340],
 tham:{n:{min:0,max:5,buoc:1,mac:3,ten:'Số lần phân chia n'},g:{min:20,max:60,buoc:5,mac:20,ten:'Thời gian 1 lần phân chia',dv:'phút'}},
 ve:(v,st,t,K)=>{const n=v.n;let s='';const y=i=>40+i*(n?230/n:0),x=(i,j)=>20+(j+0.5)*(530/Math.pow(2,i));
  for(let i=1;i<=n;i++)for(let j=0;j<Math.pow(2,i);j++)s+=K.duong(x(i-1,j>>1),y(i-1),x(i,j),y(i),{m:'#b0bec5',w:1.4});
  for(let i=0;i<=n;i++){const c=Math.pow(2,i),rr=Math.min(20,530/c/2.5);for(let j=0;j<c;j++)s+=K.tron(x(i,j),y(i),rr,{f:'#c8e6c9',m:'#2e7d32',w:1.4})+K.tron(x(i,j),y(i),rr*0.35,{f:'#6a1b9a',m:'none'});
   s+=K.chu(612,y(i)+4,sub2(c),{a:'end',c:12,dam:1,m:'#1b5e20'})}
  s+=K.chu(310,320,'Sau '+n+' lần phân chia: 2'+sup(n)+' = '+Math.pow(2,n)+' tế bào',{c:15,dam:1,m:'#1565c0'});return s},
 so:v=>[['Số lần phân chia',String(v.n)],['Số tế bào 2ⁿ',String(Math.pow(2,v.n))],['Thời gian',so(v.n*v.g,0)+' phút']]});
function sub2(c){return c+' tb'}

/* 5) Bài 52 – ngày và đêm (Trái Đất tự quay) */
S.them({id:'hs_ngaydem',mon:KHTN,lop:[6],bai:'Bài 52',ten:'Ngày và đêm – Trái Đất tự quay quanh trục',
 mota:'Bấm Chạy (1 giây ≈ 2 giờ) hoặc kéo điểm Việt Nam trên Trái Đất (nhìn từ phía cực Bắc). Mặt Trời chỉ chiếu sáng được một nửa Trái Đất; Trái Đất tự quay từ tây sang đông nên mỗi nơi lần lượt có ngày và đêm, một vòng quay hết 24 giờ.',kt:[620,380],hoatHinh:true,
 trangthai:()=>({h:9}),buoc:(v,st,dt)=>{st.h=(st.h+dt*2)%24},
 ve:(v,st,t,K)=>{const cx=390,cy=190,r=130,h=st.h,phi=(180+(h-12)*15)*Math.PI/180;let s='';
  s+=K.tron(-60,190,140,{f:'#ffca28',m:'#ffa000',w:3})+K.chu(30,190,'Mặt Trời',{c:14,dam:1,m:'#e65100'});
  for(let k=0;k<6;k++){const yy=70+k*48;s+=K.mui(110,yy,236,yy,'#fbc02d',1.6)}
  s+=K.tron(cx,cy,r,{f:'#4fc3f7',m:'#01579b',w:2});
  [[0.3,0.55,26],[1.9,0.6,32],[3.4,0.5,24],[4.6,0.7,20],[2.7,0.25,14]].forEach(([a0,f,rr],k)=>{const a=a0+phi-Math.PI;s+=K.tron(cx+r*f*Math.cos(a),cy-r*f*Math.sin(a),rr,{f:'#81c784',m:'#388e3c',w:1})});
  s+=`<path d="M${cx} ${cy-r} A ${r} ${r} 0 0 1 ${cx} ${cy+r} Z" fill="rgba(13,27,62,0.62)" stroke="none"/>`;
  s+=K.tron(cx,cy,4,{f:'#000'})+K.chu(cx+8,cy-8,'Cực Bắc',{a:'start',c:11,m:'#fff'});
  const px=cx+r*0.86*Math.cos(phi),py=cy-r*0.86*Math.sin(phi),ngay=Math.cos(phi)<0;s+=K.tron(px,py,7,{f:'#e53935',m:'#fff',w:2});
  s+=`<path d="M${cx+r+22} ${cy+40} A ${r+22} ${r+22} 0 0 0 ${cx+r+22} ${cy-40}" fill="none" stroke="#6a1b9a" stroke-width="2"/>`+K.mui(cx+r+23,cy-30,cx+r+21,cy-42,'#6a1b9a',2)+K.chu(cx+r+30,cy+60,'quay',{a:'start',c:11,m:'#6a1b9a'})+K.chu(cx+r+30,cy+74,'tây → đông',{a:'start',c:11,m:'#6a1b9a'});
  s+=K.chu(cx-60,cy+r+26,'Ban ngày',{c:13,dam:1,m:'#f57f17'})+K.chu(cx+60,cy+r+26,'Ban đêm',{c:13,dam:1,m:'#1a237e'});
  const gio=Math.floor(h),ph=Math.floor((h-gio)*60);s+=K.chu(cx,30,'Việt Nam (chấm đỏ): '+gio+' giờ '+(ph<10?'0':'')+ph+' – '+(ngay?'BAN NGÀY':'BAN ĐÊM'),{c:15,dam:1,m:ngay?'#e65100':'#1a237e'});return s},
 diem:[{id:'VN',vitri:(v,st)=>{const phi=(180+(st.h-12)*15)*Math.PI/180;return [390+130*0.86*Math.cos(phi),190-130*0.86*Math.sin(phi)]},keo:(v,st,x,y)=>{let a=Math.atan2(190-y,x-390)*180/Math.PI;st.h=((12+(a-180)/15)%24+24)%24}}],
 nut:[{ten:'+1 giờ',lam:(v,st)=>{st.h=(st.h+1)%24}}],
 so:(v,st)=>{const phi=(180+(st.h-12)*15)*Math.PI/180;return [['Giờ ở Việt Nam',so(Math.floor(st.h),0)+' giờ'],['Đang là',Math.cos(phi)<0?'ban ngày':'ban đêm'],['Một vòng tự quay','24 giờ'],['Góc quay mỗi giờ','15°']]}});

/* ======================= KHTN 7 ======================= */
const NT=[['Hydrogen','H',0,1],['Helium','He',2,4],['Lithium','Li',4,7],['Beryllium','Be',5,9],['Boron','B',6,11],['Carbon','C',6,12],['Nitrogen','N',7,14],['Oxygen','O',8,16],['Fluorine','F',10,19],['Neon','Ne',10,20],['Sodium','Na',12,23],['Magnesium','Mg',12,24],['Aluminium','Al',14,27],['Silicon','Si',14,28],['Phosphorus','P',16,31],['Sulfur','S',16,32],['Chlorine','Cl',18,35.5],['Argon','Ar',22,40],['Potassium','K',20,39],['Calcium','Ca',20,40]];
const lopE=z=>{const c=[2,8,8,2],r=[];let q=z;for(const k of c){if(q<=0)break;r.push(Math.min(k,q));q-=k}return r};
const loaiNT=z=>[2,10,18].includes(z)?'khí hiếm':[3,4,11,12,13,19,20].includes(z)?'kim loại':'phi kim';
const viTri=z=>{if(z===1)return [1,1];if(z===2)return [1,8];if(z<=10)return [2,z-2];if(z<=18)return [3,z-10];return [4,z-18]};
/* 6) Bài 2–4 – mô hình nguyên tử Bohr */
S.them({id:'hs_bohr',mon:KHTN,lop:[7],bai:'Bài 2',ten:'Mô hình nguyên tử Rutherford – Bohr',
 mota:'Kéo thanh trượt (hoặc bấm nút) thay đổi số proton Z từ 1 đến 20. Số electron bằng số proton; electron xếp lần lượt vào các lớp: lớp 1 tối đa 2, lớp 2 tối đa 8, lớp 3 (đến Z = 20) chứa 8 rồi sang lớp 4. Số lớp electron = số thứ tự chu kì; số electron lớp ngoài cùng = số thứ tự nhóm A.',kt:[620,400],hoatHinh:true,
 tham:{z:{min:1,max:20,buoc:1,mac:8,ten:'Số proton Z'}},
 ve:(v,st,t,K)=>{const z=v.z,e=NT[z-1],ls=lopE(z),cx=195,cy=200;let s='';
  ls.forEach((c,k)=>{const rr=48+k*36;s+=K.tron(cx,cy,rr,{m:'#90a4ae',w:1.2});for(let i=0;i<c;i++){const a=2*Math.PI*i/c+t*(1.1-0.2*k);s+=K.tron(cx+rr*Math.cos(a),cy+rr*Math.sin(a),5.5,{f:'#1e88e5',m:'#0d47a1',w:1})}
   s+=K.chu(cx+rr*0.71+4,cy-rr*0.71-4,'lớp '+(k+1),{a:'start',c:10,m:'#607d8b'})});
  s+=K.tron(cx,cy,24,{f:'#ffccbc',m:'#d84315',w:1.6})+K.chu(cx,cy-3,z+'p',{c:12,dam:1,m:'#c62828'})+K.chu(cx,cy+12,e[2]+'n',{c:11,m:'#37474f'});
  s+=K.chu(cx,384,'Hạt nhân: '+z+' proton (+), '+e[2]+' neutron; vỏ: '+z+' electron (−)',{c:12,m:'#37474f'});
  s+=K.chu(500,48,e[1],{c:40,dam:1,m:'#1565c0'})+K.chu(500,74,e[0]+' ('+loaiNT(z)+')',{c:14,dam:1})+K.chu(500,96,'Các lớp electron: '+ls.join(', '),{c:13})+K.chu(500,116,'Khối lượng ≈ '+so(e[3],1)+' amu',{c:12,m:'#555'});
  /* bảng tuần hoàn rút gọn: 4 chu kì × 8 nhóm A */
  const gx=392,gy=150,cw=26,ch=30,[pc,gr]=viTri(z);for(let g=1;g<=8;g++)s+=K.chu(gx+(g-0.5)*cw,gy-6,['IA','IIA','IIIA','IVA','VA','VIA','VIIA','VIIIA'][g-1],{c:8,m:'#555'});
  for(let p=1;p<=4;p++){s+=K.chu(gx-6,gy+(p-0.5)*ch+4,String(p),{a:'end',c:10,m:'#555'});for(let g=1;g<=8;g++){let zz=0;for(let k=1;k<=20;k++){const q=viTri(k);if(q[0]===p&&q[1]===g)zz=k}if(!zz)continue;const on=zz===z;s+=R(K,gx+(g-1)*cw+1,gy+(p-1)*ch+1,cw-2,ch-2,{f:on?'#ffeb3b':loaiNT(zz)==='kim loại'?'#e3f2fd':loaiNT(zz)==='khí hiếm'?'#f3e5f5':'#e8f5e9',m:on?'#f57f17':'#b0bec5',w:on?2:1})+K.chu(gx+(g-0.5)*cw,gy+(p-0.5)*ch+4,NT[zz-1][1],{c:10,dam:on?1:0})}}
  s+=K.chu(gx+4*cw,gy+4*ch+18,'Chu kì '+pc+', nhóm '+['IA','IIA','IIIA','IVA','VA','VIA','VIIA','VIIIA'][gr-1],{c:13,dam:1,m:'#e65100'});return s},
 nut:[{ten:'+1 proton',lam:v=>{v.z=Math.min(20,v.z+1)}},{ten:'−1 proton',lam:v=>{v.z=Math.max(1,v.z-1)}}],
 so:v=>{const e=NT[v.z-1],ls=lopE(v.z);return [['Số proton = số electron',String(v.z)],['Số neutron',String(e[2])],['Số lớp electron',String(ls.length)],['Electron lớp ngoài cùng',String(ls[ls.length-1])],['Khối lượng nguyên tử','≈ '+so(e[3],1)+' amu']]}});

/* 7) Bài 7 – hoá trị và công thức hoá học */
const NA=[['Na',1,23],['K',1,39],['Ag',1,108],['Mg',2,24],['Ca',2,40],['Zn',2,65],['Cu',2,64],['Fe',3,56],['Al',3,27]];
const NB=[['Cl',1,35.5,0],['OH',1,17,1],['NO₃',1,62,1],['O',2,16,0],['S',2,32,0],['SO₄',2,96,1],['CO₃',2,60,1],['PO₄',3,95,1]];
const LM=['I','II','III','IV'];const ucln=(a,b)=>b?ucln(b,a%b):a;
const ctHH=(ia,ib)=>{const A=NA[ia-1],B=NB[ib-1],g=ucln(A[1],B[1]),x=B[1]/g,y=A[1]/g;const f=A[0]+(x>1?sub(x):'')+(B[3]&&y>1?'('+B[0]+')'+sub(y):B[0]+(y>1?sub(y):''));return {A,B,x,y,f,M:x*A[2]+y*B[2]}};
S.them({id:'hs_hoatri',mon:KHTN,lop:[7],bai:'Bài 7',ten:'Lập công thức hoá học theo hoá trị',
 mota:'Kéo thanh trượt chọn nguyên tố A (kim loại) và nguyên tố/nhóm nguyên tử B. Công thức AₓBᵧ thoả mãn quy tắc hoá trị x × a = y × b (a, b là hoá trị); lấy x = b, y = a rồi rút gọn thành tỉ lệ tối giản. Khối lượng phân tử = x·M(A) + y·M(B).',kt:[620,360],
 tham:{a:{min:1,max:9,buoc:1,mac:9,ten:'Chọn A (1–9)'},b:{min:1,max:8,buoc:1,mac:6,ten:'Chọn B (1–8)'}},
 ve:(v,st,t,K)=>{const c=ctHH(v.a,v.b);let s='';s+=K.chu(80,24,'A (hoá trị)',{c:12,dam:1})+K.chu(540,24,'B (hoá trị)',{c:12,dam:1});
  NA.forEach((e,i)=>{const on=i===v.a-1;s+=bang(K,30,34+i*35,100,30,on?'#ffeb3b':'#e3f2fd',on?'#f57f17':'#90caf9')+K.chu(80,54+i*35,e[0]+' ('+LM[e[1]-1]+')',{c:13,dam:on?1:0})});
  NB.forEach((e,i)=>{const on=i===v.b-1;s+=bang(K,490,34+i*39,100,32,on?'#ffeb3b':'#e8f5e9',on?'#f57f17':'#a5d6a7')+K.chu(540,55+i*39,e[0]+' ('+LM[e[1]-1]+')',{c:13,dam:on?1:0})});
  const A=c.A,B=c.B;s+=K.chu(310,60,'Công thức dạng: '+A[0]+'ₓ'+(B[3]?'('+B[0]+')':B[0])+'ᵧ',{c:15});
  s+=K.chu(250,108,A[0],{c:26,dam:1,m:'#1565c0'})+K.chu(250,82,LM[A[1]-1],{c:14,m:'#c62828'})+K.chu(370,108,B[0],{c:26,dam:1,m:'#2e7d32'})+K.chu(370,82,LM[B[1]-1],{c:14,m:'#c62828'});
  s+=K.mui(258,120,356,146,'#c62828',1.4)+K.mui(362,120,264,146,'#c62828',1.4)+K.chu(250,166,'x = '+c.x,{c:15,dam:1})+K.chu(370,166,'y = '+c.y,{c:15,dam:1});
  s+=K.chu(310,206,'Quy tắc hoá trị: x × a = y × b',{c:14})+K.chu(310,230,c.x+' × '+A[1]+' = '+c.y+' × '+B[1]+' = '+(c.x*A[1]),{c:14,m:'#555'});
  s+=R(K,200,250,220,50,{f:'#fff8e1',m:'#ffb300',r:10})+K.chu(310,284,c.f,{c:26,dam:1,m:'#e65100'});
  s+=K.chu(310,330,'KLPT = '+c.x+'×'+so(A[2],1)+' + '+c.y+'×'+so(B[2],1)+' = '+so(c.M,1)+' amu',{c:13});
  const kb=['Ag-OH','Al-CO₃','Fe-CO₃','Fe-S','Al-S'].includes(A[0]+'-'+B[0]);if(kb)s+=K.chu(310,352,'(Chất này không bền/không tồn tại trong nước – chỉ luyện lập công thức)',{c:11,m:'#c62828'});return s},
 so:v=>{const c=ctHH(v.a,v.b);return [['A, hoá trị a',c.A[0]+', '+LM[c.A[1]-1]],['B, hoá trị b',c.B[0]+', '+LM[c.B[1]-1]],['Công thức',c.f],['Khối lượng phân tử',so(c.M,1)+' amu']]}});

/* 8) Bài 23 – các yếu tố ảnh hưởng đến quang hợp */
const qhF=T=>T<=30?Math.exp(-Math.pow((T-30)/14,2)):Math.exp(-Math.pow((T-30)/7,2));
const qhP=(L,C,T)=>60*(L/(L+30))*(C/(C+0.03))*qhF(T);
S.them({id:'hs_quanghop',mon:KHTN,lop:[7],bai:'Bài 23',ten:'Ảnh hưởng của ánh sáng, CO₂, nhiệt độ đến quang hợp',
 mota:'Cành rong đuôi chó trong cốc nước dưới đèn; số bọt khí oxygen thoát ra mỗi phút cho biết cường độ quang hợp. Kéo cường độ ánh sáng, nồng độ CO₂, nhiệt độ rồi bấm Chạy: tăng ánh sáng hoặc CO₂ thì quang hợp tăng tới mức bão hoà; nhiệt độ thuận lợi khoảng 25–35 °C, quá cao hay quá thấp đều làm quang hợp giảm.',kt:[620,380],hoatHinh:true,
 tham:{L:{min:0,max:100,buoc:5,mac:60,ten:'Ánh sáng',dv:'%'},C:{min:0.01,max:0.2,buoc:0.01,mac:0.04,ten:'Nồng độ CO₂',dv:'%'},T:{min:5,max:45,buoc:1,mac:28,ten:'Nhiệt độ',dv:'°C'}},
 ve:(v,st,t,K)=>{const P=qhP(v.L,v.C,v.T);let s='';
  s+=denSang(K,150,40,v.L/100,18);if(v.L>0)for(let k=-2;k<=2;k++)s+=op(0.3+0.5*v.L/100,K.duong(150+k*10,66,150+k*28,128,{m:'#fbc02d',w:2}));
  s+=coc(K,80,130,140,200,0.85,'rgba(129,212,250,0.45)');
  s+=`<path d="M150 325 C 146 280 156 240 150 200" fill="none" stroke="#2e7d32" stroke-width="4"/>`;for(let k=0;k<9;k++){const yy=320-k*14,sd=k%2?1:-1;s+=`<path d="M150 ${yy} q ${sd*16} -6 ${sd*26} -18" fill="none" stroke="#43a047" stroke-width="2.5"/>`}
  const f=P/6;if(f>0.05){const amax=36/45,k1=Math.floor((t-amax)*f),k2=Math.floor(t*f);for(let k=Math.max(0,k1);k<=k2;k++){const a=t-k/f;if(a<0||a>amax)continue;s+=K.tron(150+4*Math.sin(k*2.1)+2*Math.sin(a*6),198-45*a,2.5+rd(k)*1.5,{f:'#fff',m:'#0277bd',w:1})}}
  s+=K.chu(150,354,'O₂: '+so(P,0)+' bọt khí/phút',{c:14,dam:1,m:'#0277bd'});
  const ax=K.truc({x0:0,x1:100,y0:0,y1:60,X:310,Y:30,W:270,H:280,bx:20,by:10,tx:' ',ty:'bọt/phút'});s+=ax.s;
  s+=K.ham(x=>qhP(x,0.2,30),ax,{m:'#bdbdbd',w:1.4})+K.ham(x=>qhP(x,v.C,v.T),ax,{m:'#2e7d32',w:2.6})+K.tron(ax.px(v.L),ax.py(P),5,{f:'#c62828',m:'#fff',w:1.5});
  s+=K.chu(445,346,'Cường độ ánh sáng (%)',{c:12})+K.chu(445,370,'Xám: điều kiện tối ưu (CO₂ 0,2 %, 30 °C)',{c:11,m:'#757575'});return s},
 so:v=>{const P=qhP(v.L,v.C,v.T);return [['Cường độ quang hợp',so(P,1)+' bọt/phút'],['Hệ số nhiệt độ',so(qhF(v.T),2)],['Ánh sáng',so(v.L,0)+' %'],['CO₂',so(v.C,2)+' %']]}});

/* ======================= KHTN 8 ======================= */
/* 9) Bài 3 – mol */
const CHM=[['H₂O',18,'lỏng','#4fc3f7'],['NaCl',58.5,'rắn','#eceff1'],['CO₂',44,'khí','#b0bec5'],['O₂',32,'khí','#90caf9']];
S.them({id:'hs_mol',mon:KHTN,lop:[8],bai:'Bài 3',ten:'Mol: số mol, khối lượng mol, thể tích khí',
 mota:'Chọn chất và khối lượng m. Số mol n = m : M; mỗi mol chứa 6,022·10²³ phân tử. Với chất khí ở điều kiện chuẩn (25 °C, 1 bar), 1 mol khí chiếm 24,79 L: V = n × 24,79 (L).',kt:[620,330],
 tham:{c:{min:1,max:4,buoc:1,mac:3,ten:'Chất (1–4)'},m:{min:1,max:100,buoc:1,mac:22,ten:'Khối lượng m',dv:'g'}},
 ve:(v,st,t,K)=>{const c=CHM[v.c-1],n=v.m/c[1];let s='';CHM.forEach((e,i)=>{const on=i===v.c-1;s+=bang(K,20+i*80,14,72,28,on?'#ffeb3b':'#f5f5f5',on?'#f57f17':'#bdbdbd')+K.chu(56+i*80,33,e[0],{c:13,dam:on?1:0})});
  s+=K.chu(510,34,'M = '+so(c[1],1)+' g/mol',{c:15,dam:1,m:'#1565c0'});
  /* các "túi" 1 mol */
  s+=K.chu(20,72,'Mỗi khối = 1 mol = 6,022·10²³ phân tử '+c[0]+':',{a:'start',c:12});
  const full=Math.floor(n),fr=n-full;for(let i=0;i<Math.min(full,12);i++)s+=R(K,20+i*48,84,40,40,{f:c[3],m:'#455a64',r:5})+K.chu(40+i*48,109,'1',{c:12,dam:1});
  if(full<12&&fr>0.005)s+=R(K,20+full*48,84,40,40,{f:'#fff',m:'#455a64',r:5,w:1})+R(K,20+full*48,84+40*(1-fr),40,40*fr,{f:c[3],m:'none'})+K.chu(40+full*48,140,so(fr,2),{c:11});
  s+=K.chu(310,170,'n = m : M = '+so(v.m,0)+' : '+so(c[1],1)+' = '+so(n,3)+' mol',{c:17,dam:1});
  s+=K.chu(310,197,'Số phân tử N = n × 6,022·10²³ ≈ '+sci(n*6.022e23),{c:14});
  if(c[2]==='khí'){const V=n*24.79,rb=12+Math.cbrt(V)*9;s+=K.tron(200,318-rb,rb,{f:'rgba(144,202,249,0.5)',m:'#1e88e5'})+K.duong(200,318,200,330,{m:'#555'})+K.chu(200,322-rb,so(V,2)+' L',{c:12,dam:1});s+=K.chu(420,262,'Thể tích khí (25 °C, 1 bar):',{c:13})+K.chu(420,286,'V = n × 24,79 = '+so(V,2)+' L',{c:15,dam:1,m:'#1565c0'})}
  else s+=K.chu(310,280,c[0]+' ở thể '+c[2]+' – không dùng V = n × 24,79',{c:13,m:'#c62828'});return s},
 so:v=>{const c=CHM[v.c-1],n=v.m/c[1];return [['Chất',c[0]],['M',so(c[1],1)+' g/mol'],['n = m : M',so(n,3)+' mol'],['Số phân tử',sci(n*6.022e23)],['V khí (đkc)',c[2]==='khí'?so(n*24.79,2)+' L':'–']]}});

/* 10) Bài 4 – nồng độ phần trăm */
S.them({id:'hs_cphantram',mon:KHTN,lop:[8],bai:'Bài 4',ten:'Nồng độ phần trăm của dung dịch',
 mota:'Kéo khối lượng copper(II) sulfate (chất tan) và khối lượng nước. Nồng độ phần trăm C% = m chất tan : m dung dịch × 100%, với m dung dịch = m chất tan + m nước. Ở 20 °C, 100 g nước hoà tan tối đa khoảng 20,7 g CuSO₄; phần dư không tan lắng ở đáy.',kt:[620,340],
 tham:{mct:{min:0,max:60,buoc:1,mac:10,ten:'m CuSO₄',dv:'g'},mn:{min:50,max:250,buoc:5,mac:90,ten:'m nước',dv:'g'}},
 ve:(v,st,t,K)=>{const smax=0.207*v.mn,ht=Math.min(v.mct,smax),du=v.mct-ht,C=ht/(ht+v.mn)*100;let s='';
  s+=coc(K,60,50,200,260,(v.mn+ht*0.4)/320,mix('#e3f2fd','#1565c0',C/30),[[0.25,'80 mL'],[0.5,'160 mL'],[0.75,'240 mL']]);
  for(let i=0;i<Math.round(du*1.5);i++)s+=R(K,70+rd(i)*170,296-rd(i+9)*Math.min(26,du*0.6),7,6,{f:'#bbdefb',m:'#0d47a1',w:0.8});
  s+=K.chu(160,334,'Cốc dung dịch CuSO₄',{c:12,m:'#555'});
  s+=K.chu(450,70,'C% = m chất tan : m dd × 100%',{c:15,dam:1});s+=K.chu(450,104,'m dd = '+so(ht,1)+' + '+so(v.mn,0)+' = '+so(ht+v.mn,1)+' g',{c:14});
  s+=K.chu(450,138,'C% = '+so(ht,1)+' : '+so(ht+v.mn,1)+' × 100% = '+so(C,2)+' %',{c:14,dam:1,m:'#1565c0'});
  const bw=240;s+=R(K,330,170,bw,24,{f:'#eceff1',m:'#90a4ae',r:4})+R(K,330,170,bw*C/20,24,{f:'#1e88e5',m:'none',r:4});for(let k=0;k<=20;k+=5)s+=K.chu(330+bw*k/20,210,k+' %',{c:10});
  if(du>0)s+=K.chu(450,250,'Dung dịch đã bão hoà – còn '+so(du,1)+' g không tan',{c:13,dam:1,m:'#c62828'});else s+=K.chu(450,250,'Dung dịch chưa bão hoà (còn hoà tan thêm '+so(smax-ht,1)+' g)',{c:13,m:'#2e7d32'});return s},
 so:v=>{const smax=0.207*v.mn,ht=Math.min(v.mct,smax),C=ht/(ht+v.mn)*100;return [['m chất tan đã tan',so(ht,1)+' g'],['m dung dịch',so(ht+v.mn,1)+' g'],['C%',so(C,2)+' %'],['Không tan',so(v.mct-ht,1)+' g']]}});

/* 11) Bài 4 – nồng độ mol */
S.them({id:'hs_cmol',mon:KHTN,lop:[8],bai:'Bài 4',ten:'Nồng độ mol của dung dịch',
 mota:'Kéo số mol NaCl hoà tan (n) và thể tích dung dịch (V). Nồng độ mol C_M = n : V (mol/L) cho biết số mol chất tan trong 1 lít dung dịch: cùng số mol mà thể tích càng nhỏ thì các hạt chất tan càng dày đặc, nồng độ càng lớn.',kt:[620,340],
 tham:{n:{min:0.05,max:1,buoc:0.05,mac:0.2,ten:'Số mol NaCl n',dv:'mol'},V:{min:100,max:1000,buoc:50,mac:500,ten:'Thể tích dd V',dv:'mL'}},
 ve:(v,st,t,K)=>{const CM=v.n/(v.V/1000);let s='';const x=60,y=40,w=200,h=270,lv=v.V/1100;s+=coc(K,x,y,w,h,lv,'rgba(129,212,250,0.45)',[200,400,600,800,1000].map(q=>[q/1100,q+' mL']));
  const N=Math.round(v.n*60),hl=lv*h-8;for(let i=0;i<N;i++){const px=x+10+rd(i)*(w-40),py=y+h-6-rd(i+77)*hl;s+=K.tron(px,py,3,{f:i%2?'#7e57c2':'#26a69a',m:'none'})}
  s+=K.chu(160,334,'Mỗi chấm ≈ 1/30 mol ion (tím Na⁺, xanh Cl⁻)',{c:11,m:'#555'});
  s+=cmT(450,70,' = n : V',{c:18,dam:1})+K.chu(450,104,'V = '+so(v.V,0)+' mL = '+so(v.V/1000,2)+' L',{c:14});
  s+=cmT(450,138,' = '+so(v.n,2)+' : '+so(v.V/1000,2)+' = '+so(CM,3)+' mol/L',{c:15,dam:1,m:'#1565c0'});
  s+=K.chu(450,180,'Khối lượng NaCl: m = n × 58,5 = '+so(v.n*58.5,2)+' g',{c:13});
  const bw=240;s+=R(K,330,210,bw,24,{f:'#eceff1',m:'#90a4ae',r:4})+R(K,330,210,bw*Math.min(1,CM/10),24,{f:'#7e57c2',m:'none',r:4});for(let k=0;k<=10;k+=2)s+=K.chu(330+bw*k/10,250,k+' M',{c:10});
  if(CM>6.1)s+=K.chu(450,290,'Lưu ý: NaCl chỉ tan tối đa ≈ 6,1 mol/L ở 25 °C',{c:12,m:'#c62828'});return s},
 so:v=>{const CM=v.n/(v.V/1000);return [['n',so(v.n,2)+' mol'],['V',so(v.V/1000,2)+' L'],['C_M',so(CM,3)+' mol/L'],['m NaCl',so(v.n*58.5,2)+' g']]}});

/* 12) Bài 4 – pha loãng dung dịch */
S.them({id:'hs_phaloang',mon:KHTN,lop:[8],bai:'Bài 4',ten:'Pha loãng dung dịch: số mol chất tan không đổi',
 mota:'Kéo nồng độ và thể tích dung dịch ban đầu, rồi kéo lượng nước thêm vào. Khi pha loãng, số mol chất tan không đổi: n = C₁·V₁ = C₂·V₂ nên C₂ = C₁·V₁ : (V₁ + V nước); màu nhạt dần vì các hạt chất tan thưa hơn.',kt:[620,340],
 tham:{C1:{min:0.5,max:2,buoc:0.1,mac:1,ten:'C₁',dv:'M'},V1:{min:50,max:200,buoc:10,mac:100,ten:'V₁',dv:'mL'},Vn:{min:0,max:400,buoc:10,mac:150,ten:'Nước thêm',dv:'mL'}},
 ve:(v,st,t,K)=>{const n=v.C1*v.V1/1000,V2=v.V1+v.Vn,C2=v.C1*v.V1/V2;let s='';const vach=[100,200,300,400,500,600].map(q=>[q/650,String(q)]);
  const ve1=(x,V,C,ten)=>{let r=coc(K,x,40,170,260,V/650,mix('#fff3e0','#e65100',C/2.2),vach);const N=Math.round(n*200),hl=V/650*260-8;for(let i=0;i<N;i++)r+=K.tron(x+8+rd(i)*130,300-6-rd(i+31)*hl,2.6,{f:'#bf360c',m:'none'});return r+K.chu(x+85,322,ten,{c:13,dam:1})};
  s+=ve1(40,v.V1,v.C1,'Trước: '+so(v.V1,0)+' mL, '+so(v.C1,2)+' M')+ve1(400,V2,C2,'Sau: '+so(V2,0)+' mL, '+so(C2,3)+' M');
  s+=K.mui(240,150,380,150,'#1e88e5',3)+K.chu(310,135,'+ '+so(v.Vn,0)+' mL nước',{c:13,dam:1,m:'#1565c0'})+K.chu(310,180,'n = '+so(n,3)+' mol',{c:13})+K.chu(310,200,'(không đổi)',{c:11,m:'#555'});return s},
 so:v=>{const n=v.C1*v.V1/1000,V2=v.V1+v.Vn,C2=v.C1*v.V1/V2;return [['n = C₁·V₁',so(n,3)+' mol'],['V₂',so(V2,0)+' mL'],['C₂ = n : V₂',so(C2,3)+' M'],['Pha loãng','× '+so(V2/v.V1,2)+' lần']]}});

/* 13) Bài 4 – độ tan theo nhiệt độ */
const DT={KNO3:[13.3,20.9,31.6,45.8,63.9,85.5,110,138,169,202,246],NaCl:[35.7,35.8,36,36.3,36.6,37,37.3,37.8,38.4,39,39.8]};
const doTan=(c,T)=>{const a=DT[c],i=Math.min(9,Math.floor(T/10)),f=T/10-i;return a[i]+(a[i+1]-a[i])*f};
S.them({id:'hs_dotan',mon:KHTN,lop:[8],bai:'Bài 4',ten:'Độ tan của chất rắn theo nhiệt độ',
 mota:'Chọn chất (1: KNO₃, 2: NaCl), nhiệt độ và khối lượng chất cho vào 100 g nước. Độ tan S là số gam chất tan tối đa trong 100 g nước ở một nhiệt độ: nếu m ≤ S thì tan hết (chưa bão hoà hoặc vừa bão hoà), nếu m > S thì còn dư m − S gam. Độ tan của KNO₃ tăng mạnh theo nhiệt độ, của NaCl hầu như không đổi.',kt:[620,380],
 tham:{c:{min:1,max:2,buoc:1,mac:1,ten:'Chất (1 KNO₃, 2 NaCl)'},T:{min:0,max:100,buoc:5,mac:20,ten:'Nhiệt độ',dv:'°C'},m:{min:0,max:250,buoc:5,mac:50,ten:'m chất tan',dv:'g'}},
 ve:(v,st,t,K)=>{const c=v.c===1?'KNO3':'NaCl',Sx=doTan(c,v.T),du=Math.max(0,v.m-Sx);const ax=K.truc({x0:0,x1:100,y0:0,y1:250,X:52,Y:30,W:320,H:304,bx:10,by:50,tx:' ',ty:' '});let s=ax.s+K.chu(40,18,'S (g/100 g nước)',{a:'start',c:12,ng:1})+K.chu(212,370,'Nhiệt độ T (°C)',{c:12,ng:1});
  s+=K.ham(x=>doTan('KNO3',x),ax,{m:v.c===1?'#c62828':'#ef9a9a',w:v.c===1?2.8:1.6})+K.ham(x=>doTan('NaCl',x),ax,{m:v.c===2?'#1565c0':'#90caf9',w:v.c===2?2.8:1.6});
  s+=K.chu(ax.px(80)+6,ax.py(169)+4,'KNO₃',{a:'start',c:12,m:'#c62828',dam:1})+K.chu(ax.px(85),ax.py(39)-8,'NaCl',{c:12,m:'#1565c0',dam:1});
  s+=K.duong(ax.px(v.T),ax.py(0),ax.px(v.T),ax.py(Sx),{m:'#757575',w:1,d:1})+K.tron(ax.px(v.T),ax.py(Math.min(250,v.m)),5.5,{f:du>0?'#ff9800':'#43a047',m:'#fff',w:1.5});
  const bx=430,by=110,bw=150,bh=170;s+=coc(K,bx,by,bw,bh,0.6,v.c===1?'rgba(255,205,210,0.6)':'rgba(187,222,251,0.6)');
  for(let i=0;i<Math.round(du/3);i++)s+=R(K,bx+8+rd(i)*(bw-24),by+bh-10-rd(i+5)*Math.min(40,du/4),6,5,{f:'#fff',m:'#78909c',w:0.8});
  s+=K.chu(bx+bw/2,by+bh+22,'100 g nước, '+so(v.T,0)+' °C',{c:12})+K.chu(505,40,'S('+(v.c===1?'KNO₃':'NaCl')+') = '+so(Sx,1)+' g',{c:15,dam:1});
  s+=K.chu(505,64,du>0?'Bão hoà – dư '+so(du,1)+' g':Math.abs(v.m-Sx)<0.5?'Vừa bão hoà':'Chưa bão hoà',{c:14,dam:1,m:du>0?'#e65100':'#2e7d32'});return s},
 so:v=>{const c=v.c===1?'KNO3':'NaCl',Sx=doTan(c,v.T),ht=Math.min(v.m,Sx);return [['Độ tan S',so(Sx,1)+' g/100 g nước'],['Đã tan',so(ht,1)+' g'],['Không tan',so(Math.max(0,v.m-Sx),1)+' g'],['C% dung dịch',so(ht/(100+ht)*100,1)+' %']]}});

/* 14) Bài 5 – định luật bảo toàn khối lượng */
S.them({id:'hs_baotoan',mon:KHTN,lop:[8],bai:'Bài 5',ten:'Định luật bảo toàn khối lượng – bình kín và bình hở',
 mota:'Cho đá vôi CaCO₃ vào bình chứa 100 g dung dịch HCl 7,3% đặt trên cân, bấm Chạy: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑. Bình kín (có bóng): số chỉ của cân không đổi – tổng khối lượng các chất được bảo toàn. Bình hở: khí CO₂ bay ra ngoài nên số chỉ của cân giảm đúng bằng khối lượng CO₂.',kt:[620,370],hoatHinh:true,
 tham:{m:{min:1,max:10,buoc:0.5,mac:5,ten:'m CaCO₃',dv:'g'},kin:{min:0,max:1,buoc:1,mac:1,ten:'Bình (0 hở, 1 kín)'}},
 ve:(v,st,t,K)=>{const p=1-Math.exp(-t/1.2),mCO2=0.44*v.m*p,m0=150+v.m,doc=v.kin?m0:m0-mCO2;let s='';
  s+=R(K,90,300,280,16,{f:'#90a4ae',m:'#546e7a',r:3})+R(K,120,316,220,44,{f:'#eceff1',m:'#546e7a',r:6})+R(K,170,324,120,28,{f:'#1b5e20',m:'#000',r:3})+K.chu(230,344,so(doc,2)+' g',{c:16,dam:1,m:'#b9f6ca'});
  s+=`<path d="M210 120 L210 170 L150 296 Q148 300 154 300 L306 300 Q312 300 310 296 L250 170 L250 120 Z" fill="rgba(225,245,254,0.6)" stroke="#546e7a" stroke-width="2.2"/>`;
  s+=`<path d="M176 245 L284 245 L307 294 Q308 298 304 298 L156 298 Q152 298 153 294 Z" fill="rgba(129,212,250,0.55)" stroke="none"/>`;
  const nd=Math.max(0,Math.round(v.m*(1-p)*1.2));for(let i=0;i<nd;i++)s+=K.tron(170+rd(i)*120,290-rd(i+3)*8,5,{f:'#eeeeee',m:'#616161',w:1.2});
  if(t>0&&p<0.98)for(let i=0;i<10;i++){const yy=290-((t*70+i*19)%50);s+=K.tron(175+rd(i+11)*110,yy,2.5,{f:'#fff',m:'#0277bd',w:0.8})}
  if(v.kin){const V=0.05*v.m*p*24.79/0.5,rb=8+16*Math.cbrt(V/4);s+=K.tron(230,118-rb,rb,{f:'rgba(239,83,80,0.55)',m:'#c62828'})+R(K,206,112,48,10,{f:'#c62828',m:'#b71c1c',r:3})+(rb>14?K.chu(230,118-rb+4,'CO₂',{c:11,dam:1}):'')}
  else{for(let i=0;i<6;i++){const yy=110-((t*45+i*15)%80);if(t>0&&p<0.98)s+=op(0.8,K.chu(220+rd(i)*24,yy,'CO₂',{c:10,m:'#607d8b'}))}s+=K.mui(260,100,300,60,'#607d8b',1.5)+K.chu(304,56,'CO₂ bay ra ngoài',{a:'start',c:12,m:'#607d8b'})}
  s+=K.chu(500,40,'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂',{c:13,dam:1});
  s+=K.chu(500,80,'Khối lượng ban đầu: '+so(m0,2)+' g',{c:13})+K.chu(500,102,'(bình + dd HCl 150 g; CaCO₃ '+so(v.m,1)+' g)',{c:11,m:'#555'});
  s+=K.chu(500,136,'CO₂ đã sinh ra: '+so(mCO2,2)+' g',{c:13})+K.chu(500,170,v.kin?'Bình kín: số chỉ cân không đổi':'Bình hở: cân giảm '+so(mCO2,2)+' g',{c:14,dam:1,m:v.kin?'#2e7d32':'#c62828'});
  s+=K.chu(500,206,'Phản ứng: '+so(p*100,0)+' %',{c:12,m:'#555'});return s},
 so:(v,st,t)=>{const p=1-Math.exp(-t/1.2),mCO2=0.44*v.m*p,m0=150+v.m;return [['m trước phản ứng',so(m0,2)+' g'],['m CO₂ tạo ra',so(mCO2,2)+' g'],['Số chỉ của cân',so(v.kin?m0:m0-mCO2,2)+' g'],['m CO₂ tối đa = 0,44·m',so(0.44*v.m,2)+' g']]}});

/* 15) Bài 7 – tốc độ phản ứng */
const tdK=v=>0.02*Math.pow(2,(v.T-25)/10)*(v.b===2?3:1);
S.them({id:'hs_tocdopu',mon:KHTN,lop:[8],bai:'Bài 7',ten:'Tốc độ phản ứng: nồng độ, nhiệt độ, diện tích bề mặt',
 mota:'Cho kẽm (dư) vào 10 mL dung dịch HCl, đo thể tích H₂ bằng xi lanh: Zn + 2HCl → ZnCl₂ + H₂↑. Bấm Chạy (1 giây ≈ 30 giây thí nghiệm). Tăng nồng độ, tăng nhiệt độ (mỗi 10 °C tốc độ tăng khoảng gấp đôi) hoặc dùng kẽm bột thì khí thoát ra nhanh hơn. Đường xám đứt: 1 M, 25 °C, kẽm viên.',kt:[620,380],hoatHinh:true,
 tham:{C:{min:0.5,max:2,buoc:0.1,mac:1,ten:'Nồng độ HCl',dv:'M'},T:{min:20,max:60,buoc:5,mac:25,ten:'Nhiệt độ',dv:'°C'},b:{min:1,max:2,buoc:1,mac:1,ten:'Kẽm (1 viên, 2 bột)'}},
 ve:(v,st,t,K)=>{const k=tdK(v),Vm=123.95*v.C,tau=Math.min(300,t*30),Vt=Vm*(1-Math.exp(-k*tau));const ax=K.truc({x0:0,x1:300,y0:0,y1:250,X:52,Y:24,W:300,H:300,bx:50,by:50,tx:' ',ty:'V H₂ (mL)'});let s=ax.s+K.chu(202,364,'Thời gian t (s)',{c:12,ng:1});
  s+=`<g stroke-dasharray="5 4">${K.ham(x=>123.95*(1-Math.exp(-0.02*x)),ax,{m:'#9e9e9e',w:1.6})}</g>`;
  const pts=[];for(let i=0;i<=60;i++){const x=tau*i/60;pts.push([ax.px(x),ax.py(Vm*(1-Math.exp(-k*x)))])}s+=K.gap(pts,{m:'#c62828',w:2.6})+K.tron(ax.px(tau),ax.py(Vt),5,{f:'#c62828',m:'#fff',w:1.5});
  /* bình + xi lanh */
  s+=`<path d="M430 200 L430 240 L400 320 L500 320 L470 240 L470 200 Z" fill="rgba(225,245,254,0.7)" stroke="#546e7a" stroke-width="2"/>`+`<path d="M410 294 L490 294 L500 320 L400 320 Z" fill="rgba(129,212,250,0.6)"/>`;
  if(v.b===2)for(let i=0;i<30;i++)s+=K.tron(410+rd(i)*80,316-rd(i+2)*6,1.6,{f:'#78909c',m:'none'});else for(let i=0;i<4;i++)s+=R(K,415+i*18,306,12,10,{f:'#90a4ae',m:'#455a64',w:1,r:2});
  const kk=k*Vm*Math.exp(-k*tau);for(let i=0;i<Math.min(14,Math.round(kk*3));i++)s+=K.tron(415+rd(i)*70,316-((t*50+i*13)%22),2,{f:'#fff',m:'#0277bd',w:0.8});
  /* xi lanh 0–250 mL (100 px), pít-tông bị khí đẩy sang phải, cán thò ra ngoài */
  s+=K.duong(450,200,450,170,{w:3,m:'#546e7a'})+K.duong(450,170,466,170,{w:3,m:'#546e7a'})+R(K,466,155,104,30,{f:'#fff',m:'#546e7a'});
  for(let q=0;q<=250;q+=50)s+=K.duong(466+q/250*100,185,466+q/250*100,179,{w:1})+K.chu(466+q/250*100,198,String(q),{c:9});
  const xp=466+cl(Vt/250,0,1)*100;s+=R(K,467,157,xp-467,26,{f:'rgba(255,255,255,0.4)',m:'none'})+R(K,xp+6,166,40,8,{f:'#90a4ae',m:'#607d8b',w:1})+R(K,xp+46,156,5,28,{f:'#607d8b',m:'#455a64',w:1})+R(K,xp,152,6,36,{f:'#455a64',m:'#263238'})+K.chu(518,212,'mL',{c:9,m:'#555'});
  s+=K.chu(510,140,'V H₂ = '+so(Vt,1)+' mL',{c:14,dam:1,m:'#c62828'})+K.chu(510,80,'t = '+so(tau,0)+' s',{c:14})+K.chu(510,104,'Tốc độ ban đầu: '+so(k*Vm,2)+' mL/s',{c:12});return s},
 so:(v,st,t)=>{const k=tdK(v),Vm=123.95*v.C,tau=Math.min(300,t*30);return [['Thời gian',so(tau,0)+' s'],['V H₂',so(Vm*(1-Math.exp(-k*tau)),1)+' mL'],['V H₂ tối đa',so(Vm,1)+' mL'],['Tốc độ ban đầu',so(k*Vm,2)+' mL/s'],['So với chuẩn','× '+so(k*Vm/(0.02*123.95),2)]]}});

/* 16) Bài 9 – thang pH */
const PHM=['#c62828','#e53935','#f4511e','#fb8c00','#ffb300','#fdd835','#c0ca33','#7cb342','#43a047','#00897b','#039be5','#1e88e5','#3949ab','#5e35b1','#6a1b9a'];
const phMau=p=>{const i=cl(Math.floor(p),0,13),f=p-i;return mix(PHM[i],PHM[i+1],p>=14?1:f)};
S.them({id:'hs_ph',mon:KHTN,lop:[8],bai:'Bài 9',ten:'Thang pH – môi trường acid, trung tính, base',
 mota:'Kéo thanh trượt hoặc kéo mũi tên trên thang pH. pH < 7: môi trường acid (quỳ tím hoá đỏ); pH = 7: trung tính; pH > 7: môi trường base (quỳ tím hoá xanh, phenolphthalein hoá hồng khi pH > 8,2). pH giảm 1 đơn vị thì nồng độ H⁺ tăng 10 lần.',kt:[620,320],
 tham:{ph:{min:0,max:14,buoc:0.1,mac:3,ten:'pH'}},
 ve:(v,st,t,K)=>{const X=30,u=40,Y=140;let s='';for(let i=0;i<14;i++)s+=R(K,X+i*u,Y,u,30,{f:mix(PHM[i],PHM[i+1],0.5),m:'#fff',w:1});
  for(let i=0;i<=14;i++)s+=K.chu(X+i*u,Y+46,String(i),{c:12,dam:i===7?1:0});
  const VD=[[1.5,'dịch vị dạ dày',0],[5,'cà phê',0],[8,'nước biển',0],[12.4,'nước vôi trong',0],[2.9,'giấm ăn',1],[7,'nước cất',1],[10,'nước xà phòng',1],[2.4,'nước chanh',2],[7.4,'máu',2],[13,'dd NaOH loãng',2],[3.8,'nước cam',3],[5.6,'nước mưa',2]];
  VD.forEach(([p,tn,r])=>{const x=X+p*u,yy=[66,96,230,258][r];s+=K.duong(x,r<2?yy+4:yy-14,x,r<2?Y:Y+50,{m:'#b0bec5',w:1})+K.chu(x,yy,tn+' ('+so(p,1)+')',{c:11})});
  const xp=X+v.ph*u;s+=K.mui(xp,Y-34,xp,Y-2,'#000',2.4);
  const mt=v.ph<6.95?'ACID':v.ph>7.05?'BASE':'TRUNG TÍNH';s+=R(K,180,6,260,34,{f:phMau(v.ph),m:'#455a64',r:8})+K.chu(310,29,'pH = '+so(v.ph,1)+' – '+mt,{c:16,dam:1,m:v.ph>4&&v.ph<8.5?'#000':'#fff'});
  s+=K.chu(X+3*u,300,'← tính acid tăng',{c:12,m:'#c62828',dam:1})+K.chu(X+11*u,300,'tính base tăng →',{c:12,m:'#4527a0',dam:1});return s},
 diem:[{id:'p',vitri:v=>[30+v.ph*40,120],keo:(v,st,x)=>{v.ph=(x-30)/40}}],
 so:v=>{const p=v.ph;return [['pH',so(p,1)],['Môi trường',p<6.95?'acid':p>7.05?'base':'trung tính'],['[H⁺]',sci(Math.pow(10,-p))+' mol/L'],['Quỳ tím',p<6.95?'đỏ':p>7.05?'xanh':'tím'],['Phenolphthalein',p>8.2?'hồng':'không màu']]}});

/* 17) Bài 9 – phản ứng trung hoà, đường pH */
const thPH=V=>{const nH=0.002,nOH=0.0001*V,Vt=(20+V)/1000;if(Math.abs(nH-nOH)<1e-9)return 7;if(nH>nOH)return -Math.log10((nH-nOH)/Vt);return 14+Math.log10((nOH-nH)/Vt)};
S.them({id:'hs_trunghoa',mon:KHTN,lop:[8],bai:'Bài 9',ten:'Phản ứng trung hoà acid – base và pH',
 mota:'Nhỏ dần dung dịch NaOH 0,1 M vào 20 mL HCl 0,1 M có vài giọt phenolphthalein: NaOH + HCl → NaCl + H₂O. pH tăng chậm rồi tăng vọt quanh điểm trung hoà (20 mL, pH = 7); khi NaOH dư, dung dịch có môi trường base và phenolphthalein hoá hồng.',kt:[620,370],
 tham:{V:{min:0,max:40,buoc:0.5,mac:10,ten:'V NaOH đã thêm',dv:'mL'}},
 ve:(v,st,t,K)=>{const p=thPH(v.V);const ax=K.truc({x0:0,x1:40,y0:0,y1:14,X:52,Y:24,W:320,H:300,bx:5,by:2,tx:' ',ty:'pH'});let s=ax.s+K.chu(212,362,'V NaOH đã thêm (mL)',{c:12,ng:1});
  s+=K.duong(ax.px(0),ax.py(7),ax.px(40),ax.py(7),{m:'#bdbdbd',w:1,d:1})+K.duong(ax.px(20),ax.py(0),ax.px(20),ax.py(14),{m:'#bdbdbd',w:1,d:1});
  const pts=[];for(let i=0;i<=400;i++){const x=i/10;pts.push([ax.px(x),ax.py(thPH(x))])}s+=K.gap(pts,{m:'#6a1b9a',w:2.4})+K.tron(ax.px(v.V),ax.py(p),5.5,{f:'#c62828',m:'#fff',w:1.5});
  /* buret + cốc */
  s+=R(K,486,20,16,150,{f:'#fff',m:'#546e7a'})+R(K,488,22+128*v.V/40,12,146-128*v.V/40,{f:'rgba(144,202,249,0.7)',m:'none'})+K.duong(494,170,494,186,{w:2,m:'#546e7a'})+K.chu(510,40,'NaOH 0,1 M',{a:'start',c:11});
  const hong=p>8.2?cl((p-8.2)/2,0.25,1):0;s+=coc(K,440,200,110,110,(20+v.V)/80,hong?mix('#fce4ec','#ec407a',hong):'rgba(225,245,254,0.8)');
  s+=K.chu(495,334,'HCl 0,1 M, 20 mL + phenolphthalein',{c:11})+K.chu(495,356,'pH = '+so(p,2)+(p>8.2?' (hồng)':' (không màu)'),{c:14,dam:1,m:'#6a1b9a'});return s},
 so:v=>{const nH=0.002,nOH=0.0001*v.V;return [['n HCl ban đầu','0,002 mol'],['n NaOH đã thêm',so(nOH,5)+' mol'],['Chất dư',nOH<nH-1e-12?'HCl':nOH>nH+1e-12?'NaOH':'không (vừa đủ)'],['pH',so(thPH(v.V),2)]]}});

/* ======================= KHTN 9 ======================= */
const KG=['AA','Aa','aa'];
const gtu=g=>g==='AA'?['A','A']:g==='aa'?['a','a']:['A','a'];
const ghep=(a,b)=>a===b?a+b:'A'+'a';
/* 18) Bài 37 – lai một cặp tính trạng */
S.them({id:'hs_mendel1',mon:KHTN,lop:[9],bai:'Bài 37',ten:'Lai một cặp tính trạng – ô Punnett',
 mota:'Chọn kiểu gene của hai cây đậu Hà Lan bố mẹ (A: hạt vàng, trội hoàn toàn; a: hạt xanh). Ô Punnett cho tỉ lệ kiểu gene, kiểu hình ở đời con; bấm "Gieo 100 hạt" để thấy kết quả thực tế dao động quanh tỉ lệ lí thuyết (ví dụ Aa × Aa → 3 vàng : 1 xanh).',kt:[620,390],
 tham:{p1:{min:1,max:3,buoc:1,mac:2,ten:'P₁ (1 AA, 2 Aa, 3 aa)'},p2:{min:1,max:3,buoc:1,mac:2,ten:'P₂ (1 AA, 2 Aa, 3 aa)'}},
 trangthai:()=>({ds:[]}),khiDoi:(v,st)=>{st.ds=[]},
 ve:(v,st,t,K)=>{const g1=KG[v.p1-1],g2=KG[v.p2-1],a=gtu(g1),b=gtu(g2);let s='';
  s+=K.chu(20,26,'P:',{a:'start',c:15,dam:1})+hat(K,60,21,10,g1!=='aa')+K.chu(76,26,g1,{a:'start',c:15,dam:1})+K.chu(130,26,'×',{c:16})+hat(K,152,21,10,g2!=='aa')+K.chu(168,26,g2,{a:'start',c:15,dam:1});
  const ox=60,oy=60,cw=100,ch=74;s+=R(K,ox,oy,70,40,{f:'#eceff1',m:'#90a4ae'})+K.chu(ox+35,oy+16,'Giao tử',{c:11})+K.chu(ox+35,oy+31,'P₁ \\ P₂',{c:11});
  b.forEach((g,j)=>s+=R(K,ox+70+j*cw,oy,cw,40,{f:'#e3f2fd',m:'#90a4ae'})+K.chu(ox+70+j*cw+cw/2,oy+26,g,{c:16,dam:1,m:'#1565c0'}));
  a.forEach((g,i)=>{s+=R(K,ox,oy+40+i*ch,70,ch,{f:'#fce4ec',m:'#90a4ae'})+K.chu(ox+35,oy+40+i*ch+ch/2+5,g,{c:16,dam:1,m:'#ad1457'});
   b.forEach((h,j)=>{const z=ghep(g,h),x0=ox+70+j*cw,y0=oy+40+i*ch;s+=R(K,x0,y0,cw,ch,{f:'#fff',m:'#90a4ae'})+hat(K,x0+cw/2,y0+26,13,z!=='aa')+K.chu(x0+cw/2,y0+62,z,{c:14,dam:1})})});
  const all=[];a.forEach(g=>b.forEach(h=>all.push(ghep(g,h))));const dem=k=>all.filter(x=>x===k).length,vg=all.filter(x=>x!=='aa').length;
  const kgL=KG.filter(k=>dem(k)),kg=kgL.length===1?'100% '+kgL[0]:kgL.map(k=>dem(k)+' '+k).join(' : ');s+=K.chu(350,80,'F₁ – tỉ lệ kiểu gene:',{a:'start',c:13,dam:1})+K.chu(350,102,kg,{a:'start',c:14});
  const kh=vg===4?'100% vàng':vg===0?'100% xanh':vg+' vàng : '+(4-vg)+' xanh  ('+so(vg/4*100,0)+'% vàng)';s+=K.chu(350,140,'Tỉ lệ kiểu hình:',{a:'start',c:13,dam:1})+K.chu(350,162,kh,{a:'start',c:14});
  if(st.ds.length){const nv=st.ds.filter(Boolean).length;s+=K.chu(350,206,'Gieo '+st.ds.length+' hạt: '+nv+' vàng, '+(st.ds.length-nv)+' xanh',{a:'start',c:13,dam:1,m:'#e65100'});st.ds.forEach((x,i)=>s+=hat(K,30+(i%25)*22,312+Math.floor(i/25)*18,7,x))}
  else s+=K.chu(350,206,'Bấm "Gieo 100 hạt" để thử',{a:'start',c:12,m:'#757575'});return s},
 nut:[{ten:'Gieo 100 hạt',lam:(v,st)=>{const a=gtu(KG[v.p1-1]),b=gtu(KG[v.p2-1]);st.ds=[];for(let i=0;i<100;i++){const z=ghep(a[Math.random()<0.5?0:1],b[Math.random()<0.5?0:1]);st.ds.push(z!=='aa')}}}],
 so:(v,st)=>{const a=gtu(KG[v.p1-1]),b=gtu(KG[v.p2-1]),all=[];a.forEach(g=>b.forEach(h=>all.push(ghep(g,h))));const vg=all.filter(x=>x!=='aa').length,nv=st.ds.filter(Boolean).length;
  return [['Phép lai',KG[v.p1-1]+' × '+KG[v.p2-1]],['Lí thuyết: vàng',so(vg/4*100,0)+' %'],['Thực tế: vàng',st.ds.length?nv+'/'+st.ds.length:'–'],['Thực tế: xanh',st.ds.length?(st.ds.length-nv)+'/'+st.ds.length:'–']]}});

/* 19) Bài 37 – lai hai cặp tính trạng */
const GT2=['AB','Ab','aB','ab'];const kgen2=(x,y)=>{const A=[x[0],y[0]].sort().join(''),B=[x[1],y[1]].sort().join('');return A+B};
const khinh=g=>(g.includes('A')?1:0)*2+(g.includes('B')?1:0);/* 3 vàng trơn, 2 vàng nhăn, 1 xanh trơn, 0 xanh nhăn */
const KH2=['vàng, trơn','vàng, nhăn','xanh, trơn','xanh, nhăn'],KHI=[3,2,1,0];
S.them({id:'hs_mendel2',mon:KHTN,lop:[9],bai:'Bài 37',ten:'Lai hai cặp tính trạng – tỉ lệ 9 : 3 : 3 : 1',
 mota:'F₁ AaBb × AaBb (A vàng, a xanh; B trơn, b nhăn). Mỗi bên cho 4 loại giao tử với tỉ lệ ngang nhau nên có 16 tổ hợp; tỉ lệ kiểu hình F₂: 9 vàng, trơn : 3 vàng, nhăn : 3 xanh, trơn : 1 xanh, nhăn. Kéo thanh trượt để tô các ô cùng kiểu hình; bấm Gieo để thử ngẫu nhiên.',kt:[620,400],
 tham:{hl:{min:0,max:4,buoc:1,mac:1,ten:'Tô kiểu hình (0–4)'}},trangthai:()=>({c:null}),
 ve:(v,st,t,K)=>{let s='';const ox=20,oy=30,hw=50,cw=64,ch=52;s+=R(K,ox,oy,hw,30,{f:'#eceff1',m:'#90a4ae'})+K.chu(ox+25,oy+20,'♀ \\ ♂',{c:11});
  GT2.forEach((g,j)=>s+=R(K,ox+hw+j*cw,oy,cw,30,{f:'#e3f2fd',m:'#90a4ae'})+K.chu(ox+hw+j*cw+cw/2,oy+21,g,{c:14,dam:1,m:'#1565c0'}));
  GT2.forEach((g,i)=>{s+=R(K,ox,oy+30+i*ch,hw,ch,{f:'#fce4ec',m:'#90a4ae'})+K.chu(ox+25,oy+30+i*ch+ch/2+5,g,{c:14,dam:1,m:'#ad1457'});
   GT2.forEach((h,j)=>{const z=kgen2(g,h),k=khinh(z),on=v.hl&&KHI[v.hl-1]===k,x0=ox+hw+j*cw,y0=oy+30+i*ch;s+=R(K,x0,y0,cw,ch,{f:on?'#fff59d':'#fff',m:'#90a4ae'})+hat(K,x0+cw/2,y0+19,11,k>=2,k%2===1)+K.chu(x0+cw/2,y0+45,z,{c:12})})});
  const ly=oy+30+4*ch+28;s+=K.chu(20,ly,'Tỉ lệ kiểu hình F₂ (16 tổ hợp):',{a:'start',c:13,dam:1});
  [9,3,3,1].forEach((n,i)=>{const on=v.hl===i+1,y=ly+22+i*22;s+=hat(K,30,y-5,7,KHI[i]>=2,KHI[i]%2===1)+K.chu(44,y,n+'/16 '+KH2[i],{a:'start',c:13,dam:on?1:0,m:on?'#e65100':'#000'})});
  const bx=360;s+=K.chu(bx,40,'Gieo thử 160 hạt F₂:',{a:'start',c:13,dam:1});
  if(st.c){const mx=Math.max(...st.c,90);st.c.forEach((n,i)=>{const y=60+i*58,w=200*n/mx;s+=hat(K,bx+8,y+16,8,KHI[i]>=2,KHI[i]%2===1)+R(K,bx+24,y+4,w,24,{f:['#fbc02d','#f9a825','#8bc34a','#558b2f'][i],m:'none',r:3})+K.chu(bx+30+w,y+21,String(n),{a:'start',c:13,dam:1})+K.chu(bx+24,y+44,KH2[i]+' (lí thuyết '+[90,30,30,10][i]+')',{a:'start',c:11,m:'#555'})})}
  else s+=K.chu(bx,70,'Bấm "Gieo 160 hạt"',{a:'start',c:12,m:'#757575'});return s},
 nut:[{ten:'Gieo 160 hạt',lam:(v,st)=>{st.c=[0,0,0,0];for(let i=0;i<160;i++){const z=kgen2(GT2[Math.floor(Math.random()*4)],GT2[Math.floor(Math.random()*4)]);st.c[KHI.indexOf(khinh(z))]++}}}],
 so:(v,st)=>[['Số tổ hợp','4 × 4 = 16'],['Tỉ lệ kiểu hình','9 : 3 : 3 : 1'],['Số kiểu gene','9'],['Thực tế',st.c?st.c.join(' : '):'–']]});

/* NST: vẽ một NST đơn hay kép (dọc) */
const nstV=(x,y,len,mau,kep,ngang)=>{const h=len/2;if(ngang){if(!kep)return que(x-h,y,x+h,y,mau,5);return que(x-h,y-3.2,x+h,y-3.2,mau,5)+que(x-h,y+3.2,x+h,y+3.2,mau,5)+`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="#263238"/>`}
 if(!kep)return que(x,y-h,x,y+h,mau,5)+`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#263238"/>`;return que(x-3.2,y-h,x-3.2,y+h,mau,5)+que(x+3.2,y-h,x+3.2,y+h,mau,5)+`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="#263238"/>`};
const MAU2=['#e53935','#1e88e5'];
/* 20) Bài 43 – nguyên phân */
const NPK=['Kì trung gian','Kì đầu','Kì giữa','Kì sau','Kì cuối'];
const NPM=['NST nhân đôi thành NST kép (2 chromatid dính ở tâm động).','NST kép co xoắn, màng nhân biến mất, thoi phân bào hình thành.','NST kép co xoắn cực đại, xếp 1 hàng trên mặt phẳng xích đạo.','Mỗi NST kép tách ở tâm động thành 2 NST đơn, đi về 2 cực.','Màng nhân xuất hiện, tế bào chất phân chia → 2 tế bào con 2n.'];
S.them({id:'hs_nguyenphan',mon:KHTN,lop:[9],bai:'Bài 43',ten:'Nguyên phân – số NST qua các kì',
 mota:'Chọn bộ NST 2n và số lần nguyên phân k; bấm Chạy hoặc "Kì tiếp theo" để xem các kì. Ở kì sau, NST kép tách thành NST đơn nên tế bào có 4n NST đơn; kết thúc nguyên phân, từ 1 tế bào 2n tạo ra 2 tế bào con có bộ NST 2n giống hệt mẹ. Sau k lần: 2ᵏ tế bào.',kt:[620,390],hoatHinh:true,
 tham:{n2:{min:4,max:8,buoc:2,mac:4,ten:'Bộ NST 2n'},k:{min:1,max:5,buoc:1,mac:3,ten:'Số lần nguyên phân k'}},
 trangthai:()=>({ph:0,tp:0}),buoc:(v,st,dt)=>{st.tp+=dt/2.2;if(st.tp>=1){st.tp=0;st.ph=(st.ph+1)%5}},
 ve:(v,st,t,K)=>{const n2=v.n2,np=n2/2,ph=st.ph,p=cl(st.tp,0,1),cx=205,cy=190;let s='';const len=i=>30-i*5;
  if(ph<4){const rx=ph===3?175+10*p:170;s+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="135" fill="#f1f8e9" stroke="#558b2f" stroke-width="2.4"/>`}
  else{const g=50*p+40;s+=`<ellipse cx="${cx-95}" cy="${cy}" rx="${105-10*p}" ry="125" fill="#f1f8e9" stroke="#558b2f" stroke-width="2.4"/><ellipse cx="${cx+95}" cy="${cy}" rx="${105-10*p}" ry="125" fill="#f1f8e9" stroke="#558b2f" stroke-width="2.4"/>`;}
  const P1=[cx-155,cy],P2=[cx+155,cy];
  if(ph===0){s+=K.tron(cx,cy,95,{f:'#fffde7',m:'#8d6e63',w:1.6});for(let j=0;j<n2;j++){const i=j>>1,x=cx-60+(j%4)*38+rd(j)*10,y=cy-55+Math.floor(j/4)*60+rd(j+5)*10,h=(len(i)+14)/2,kep=p>0.5;s+=`<path d="M${x} ${y-h} q 6 ${h/2} 0 ${h} q -6 ${h/2} 0 ${h}" fill="none" stroke="${MAU2[j%2]}" stroke-width="2"/>`+(kep?`<path d="M${x+5} ${y-h} q 6 ${h/2} 0 ${h} q -6 ${h/2} 0 ${h}" fill="none" stroke="${MAU2[j%2]}" stroke-width="2"/>`:'')}s+=K.chu(cx,cy+48,p>0.5?'NST đã nhân đôi':'NST đang nhân đôi',{c:11,m:'#6d4c41'})+K.chu(cx,cy+63,'(dạng sợi mảnh)',{c:11,m:'#6d4c41'})}
  if(ph===1){s+=`<circle cx="${cx}" cy="${cy}" r="95" fill="none" stroke="#8d6e63" stroke-width="1.6" stroke-dasharray="6 6" opacity="${(1-p).toFixed(2)}"/>`;for(let j=0;j<n2;j++){const i=j>>1,x=cx-70+(j%4)*45+rd(j+1)*8,y=cy-50+Math.floor(j/4)*80+rd(j+6)*10;s+=gt(x,y,rd(j+9)*60-30,nstV(0,0,len(i),MAU2[j%2],true))}
   s+=op(p,K.duong(P1[0],P1[1],P2[0],P2[1],{m:'#bdbdbd',w:1}))}
  const yq=j=>cy-(n2-1)*16+j*32;
  if(ph===2){for(let j=0;j<n2;j++)s+=K.duong(P1[0],P1[1],cx-4,yq(j),{m:'#cfd8dc',w:1})+K.duong(P2[0],P2[1],cx+4,yq(j),{m:'#cfd8dc',w:1});for(let j=0;j<n2;j++)s+=nstV(cx,yq(j),len(j>>1)-2,MAU2[j%2],true)}
  if(ph===3){const d=4+p*120;for(let j=0;j<n2;j++){const L=len(j>>1),ya=yq(j);s+=K.duong(P1[0],P1[1],cx-d,ya,{m:'#cfd8dc',w:1})+K.duong(P2[0],P2[1],cx+d,ya,{m:'#cfd8dc',w:1})+que(cx-d,ya-L/2+1,cx-d,ya+L/2-1,MAU2[j%2],5)+que(cx+d,ya-L/2+1,cx+d,ya+L/2-1,MAU2[j%2],5)+K.tron(cx-d,ya,2.6,{f:'#263238',m:'none'})+K.tron(cx+d,ya,2.6,{f:'#263238',m:'none'})}}
  if(ph===4){[-95,95].forEach(dx=>{s+=op(p,K.tron(cx+dx,cy,70,{m:'#8d6e63',w:1.4,d:1}));for(let j=0;j<n2;j++){const x=cx+dx-36+(j%4)*24,y=cy-30+Math.floor(j/4)*56;s+=nstV(x,y,len(j>>1),MAU2[j%2],false)}})}
  /* bảng bên phải */
  const per=[ph===0&&p<=0.5?[n2,'đơn',0,n2]:[n2,'kép',2*n2,n2],[n2,'kép',2*n2,n2],[n2,'kép',2*n2,n2],[2*n2,'đơn',0,2*n2],[n2,'đơn',0,n2]][ph];
  s+=K.chu(500,32,NPK[ph],{c:17,dam:1,m:'#2e7d32'});const words=NPM[ph].split(' ');let ln='',yy=56;words.forEach(w=>{if((ln+' '+w).length>30){s+=K.chu(500,yy,ln.trim(),{c:12});yy+=17;ln=''}ln+=' '+w});s+=K.chu(500,yy,ln.trim(),{c:12});
  s+=bang(K,400,125,200,112,'#f9fbe7','#c5e1a5');[['Số NST'+(ph===4?' (mỗi tb con)':''),per[0]+' '+per[1]],['Số chromatid',String(per[2])],['Số tâm động',String(per[3])],['Số tế bào',ph===4?'2':'1']].forEach(([a,b],i)=>s+=K.chu(410,148+i*25,a+':',{a:'start',c:12})+K.chu(590,148+i*25,b,{a:'end',c:13,dam:1}));
  s+=K.chu(500,268,'Sau k = '+v.k+' lần nguyên phân:',{c:12,dam:1})+K.chu(500,290,'2'+sup(v.k)+' = '+Math.pow(2,v.k)+' tế bào con, mỗi tế bào 2n = '+n2,{c:12});
  s+=K.chu(500,312,'Tổng số NST: '+Math.pow(2,v.k)+' × '+n2+' = '+Math.pow(2,v.k)*n2,{c:12});
  [0,1,2,3,4].forEach(i=>s+=R(K,402+i*40,340,36,22,{f:i===ph?'#aed581':'#eceff1',m:'#9e9e9e',r:4})+K.chu(420+i*40,355,['TG','Đầu','Giữa','Sau','Cuối'][i],{c:10,dam:i===ph?1:0}));return s},
 nut:[{ten:'Kì tiếp theo',lam:(v,st)=>{st.ph=(st.ph+1)%5;st.tp=0.99}}],
 so:(v,st)=>{const n2=v.n2,ph=st.ph;return [['Kì',NPK[ph]],['NST trong 1 tế bào',ph===3?2*n2+' đơn':ph===4?n2+' đơn (mỗi tb con)':ph===0&&st.tp<=0.5?n2+' đơn (đang nhân đôi)':n2+' kép'],['Sau k lần','2'+sup(v.k)+' = '+Math.pow(2,v.k)+' tế bào'],['Tổng NST các tế bào con',String(Math.pow(2,v.k)*n2)]]}});

/* 21) Bài 43 – giảm phân */
const GPK=['Kì đầu I','Kì giữa I','Kì sau I','Kì cuối I','Kì giữa II','Kì sau II','Kì cuối II'];
const GPM=['Các NST kép tương đồng tiếp hợp thành từng cặp.','Các cặp NST kép tương đồng xếp thành 2 hàng trên mặt phẳng xích đạo.','Mỗi NST kép trong cặp tương đồng đi về một cực.','Tạo 2 tế bào con, mỗi tế bào có n NST kép.','Các NST kép xếp 1 hàng trên mặt phẳng xích đạo.','Mỗi NST kép tách thành 2 NST đơn, đi về 2 cực.','Tạo 4 tế bào con, mỗi tế bào có n NST đơn.'];
S.them({id:'hs_giamphan',mon:KHTN,lop:[9],bai:'Bài 43',ten:'Giảm phân – từ 2n đến 4 tế bào n',
 mota:'Chọn bộ NST 2n, bấm Chạy hoặc "Kì tiếp theo". Giảm phân gồm hai lần phân bào liên tiếp nhưng NST chỉ nhân đôi một lần: lần I các NST kép tương đồng phân li về hai cực, lần II các chromatid tách nhau. Từ 1 tế bào 2n tạo ra 4 tế bào con có bộ NST n. Bấm "Xếp lại kì giữa I" để thấy các cách sắp xếp khác nhau tạo ra nhiều loại giao tử.',kt:[620,390],hoatHinh:true,
 tham:{n2:{min:4,max:6,buoc:2,mac:4,ten:'Bộ NST 2n'}},
 trangthai:()=>({ph:0,tp:0,hg:[0,1,0]}),buoc:(v,st,dt)=>{st.tp+=dt/2.2;if(st.tp>=1){st.tp=0;st.ph=(st.ph+1)%7}},
 ve:(v,st,t,K)=>{const np=v.n2/2,ph=st.ph,p=cl(st.tp,0,1),cx=205,cy=190;let s='';const len=i=>30-i*7;const cr=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#f3e5f5" stroke="#8e24aa" stroke-width="2.2"/>`;
  /* màu của NST thuộc cặp i, chiếc c (0 mẹ đỏ, 1 bố xanh); phía trái của cặp i ở kì giữa I là chiếc hg[i] */
  const trai=i=>st.hg[i]||0,phai=i=>1-trai(i);const yq=i=>cy-(np-1)*40+i*80;
  if(ph<=2){s+=cr(cx,cy,ph===2?180:170,135);
   if(ph===0)for(let i=0;i<np;i++){const x=cx-60+i*60,y=cy-20+(i%2)*40;s+=nstV(x-8,y,len(i),MAU2[0],true)+nstV(x+8,y,len(i),MAU2[1],true)}
   if(ph===1)for(let i=0;i<np;i++){s+=K.duong(cx,yq(i)-30,cx,yq(i)+30,{m:'#e0e0e0',w:1,d:1})+nstV(cx-10,yq(i),len(i),MAU2[trai(i)],true)+nstV(cx+10,yq(i),len(i),MAU2[phai(i)],true)}
   if(ph===2)for(let i=0;i<np;i++){const d=10+p*95;s+=nstV(cx-d,yq(i),len(i),MAU2[trai(i)],true)+nstV(cx+d,yq(i),len(i),MAU2[phai(i)],true)}}
  else if(ph<=5){[-1,1].forEach(sd=>{const X=cx+sd*100;s+=cr(X,cy,90,130);for(let i=0;i<np;i++){const c=sd<0?trai(i):phai(i);
    if(ph===3)s+=nstV(X-20+i*24,cy,len(i),MAU2[c],true);
    if(ph===4)s+=K.duong(X-60,cy,X+60,cy,{m:'#e0e0e0',w:1,d:1})+nstV(X-np*17+17+i*34,cy,len(i),MAU2[c],true,true);
    if(ph===5){const d=4+p*70,x=X-np*17+17+i*34,h=len(i)/2;s+=que(x-h,cy-d,x+h,cy-d,MAU2[c],5)+que(x-h,cy+d,x+h,cy+d,MAU2[c],5)}}})}
  else{[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([sx,sy])=>{const X=cx+sx*100,Y=cy+sy*70;s+=cr(X,Y,72,62);for(let i=0;i<np;i++){const c=sx<0?trai(i):phai(i);s+=nstV(X-np*12+12+i*24,Y,len(i),MAU2[c],false)}})}
  const n=np,per=[[2*n,'kép',1],[2*n,'kép',1],[2*n,'kép',1],[n,'kép',2],[n,'kép',2],[2*n,'đơn',2],[n,'đơn',4]][ph];
  s+=K.chu(500,32,GPK[ph],{c:17,dam:1,m:'#6a1b9a'});const words=GPM[ph].split(' ');let ln='',yy=56;words.forEach(w=>{if((ln+' '+w).length>30){s+=K.chu(500,yy,ln.trim(),{c:12});yy+=17;ln=''}ln+=' '+w});s+=K.chu(500,yy,ln.trim(),{c:12});
  s+=bang(K,400,125,200,88,'#f3e5f5','#ce93d8');[['Số NST/tế bào',per[0]+' '+per[1]],['Số tế bào',String(per[2])],['Bộ NST tế bào con','n = '+n]].forEach(([a,b],i)=>s+=K.chu(410,150+i*25,a+':',{a:'start',c:12})+K.chu(590,150+i*25,b,{a:'end',c:13,dam:1}));
  s+=K.chu(500,248,'Số loại giao tử tối đa (không',{c:12})+K.chu(500,265,'trao đổi chéo): 2ⁿ = 2'+sup(n)+' = '+Math.pow(2,n),{c:12,dam:1});
  for(let i=0;i<7;i++)s+=R(K,402+(i%4)*50,300+Math.floor(i/4)*28,46,24,{f:i===ph?'#ce93d8':'#eceff1',m:'#9e9e9e',r:4})+K.chu(425+(i%4)*50,316+Math.floor(i/4)*28,['Đầu I','Giữa I','Sau I','Cuối I','Giữa II','Sau II','Cuối II'][i],{c:10,dam:i===ph?1:0});return s},
 nut:[{ten:'Kì tiếp theo',lam:(v,st)=>{st.ph=(st.ph+1)%7;st.tp=0.99}},{ten:'Xếp lại kì giữa I',lam:(v,st)=>{st.hg=[0,1,2].map(()=>Math.random()<0.5?0:1);st.ph=1;st.tp=0}}],
 so:(v,st)=>{const n=v.n2/2;return [['Kì',GPK[st.ph]],['Tế bào mẹ','2n = '+v.n2],['Tế bào con','4 tế bào, n = '+n],['Số loại giao tử tối đa',String(Math.pow(2,n))]]}});

/* 22) Bài 44 – cơ chế xác định giới tính */
S.them({id:'hs_gioitinh',mon:KHTN,lop:[9],bai:'Bài 44',ten:'Cơ chế xác định giới tính XX – XY ở người',
 mota:'Mẹ (XX) chỉ cho một loại trứng mang X; bố (XY) cho hai loại tinh trùng X và Y với tỉ lệ ngang nhau. Hợp tử XX phát triển thành con gái, XY thành con trai nên tỉ lệ con trai : con gái ≈ 1 : 1. Bấm nút để mô phỏng ngẫu nhiên nhiều lần sinh.',kt:[620,340],
 trangthai:()=>({tr:0,ga:0}),
 ve:(v,st,t,K)=>{let s='';s+=K.chu(130,30,'Mẹ: 44A + XX',{c:15,dam:1,m:'#ad1457'})+K.chu(450,30,'Bố: 44A + XY',{c:15,dam:1,m:'#1565c0'});
  s+=K.mui(130,40,130,62,'#ad1457',1.5)+K.mui(420,40,390,62,'#1565c0',1.5)+K.mui(480,40,510,62,'#1565c0',1.5);
  s+=K.tron(130,86,22,{f:'#fce4ec',m:'#ad1457'})+K.chu(130,91,'X',{c:15,dam:1})+K.chu(130,124,'trứng 22A + X',{c:11});
  [[380,'X'],[520,'Y']].forEach(([x,g])=>s+=`<ellipse cx="${x}" cy="86" rx="16" ry="12" fill="#e3f2fd" stroke="#1565c0" stroke-width="1.6"/>`+que(x+16,86,x+40,80,'#1565c0',2)+K.chu(x,91,g,{c:14,dam:1})+K.chu(x+10,124,'tinh trùng 22A + '+g,{c:11}));
  const ox=180,oy=150;s+=R(K,ox,oy,80,34,{f:'#eceff1',m:'#90a4ae'})+K.chu(ox+40,oy+22,'♀ \\ ♂',{c:12});[['X',0],['Y',1]].forEach(([g,j])=>s+=R(K,ox+80+j*110,oy,110,34,{f:'#e3f2fd',m:'#90a4ae'})+K.chu(ox+135+j*110,oy+23,g+' (1/2)',{c:13,dam:1}));
  s+=R(K,ox,oy+34,80,60,{f:'#fce4ec',m:'#90a4ae'})+K.chu(ox+40,oy+70,'X (1)',{c:13,dam:1});
  s+=R(K,ox+80,oy+34,110,60,{f:'#fff',m:'#90a4ae'})+K.chu(ox+135,oy+60,'XX',{c:16,dam:1,m:'#ad1457'})+K.chu(ox+135,oy+80,'con gái',{c:12})+R(K,ox+190,oy+34,110,60,{f:'#fff',m:'#90a4ae'})+K.chu(ox+245,oy+60,'XY',{c:16,dam:1,m:'#1565c0'})+K.chu(ox+245,oy+80,'con trai',{c:12});
  const N=st.tr+st.ga;if(N){const w=480;s+=R(K,70,280,w*st.ga/N,30,{f:'#f48fb1',m:'none'})+R(K,70+w*st.ga/N,280,w*st.tr/N,30,{f:'#90caf9',m:'none'})+K.hcn(70,280,w,30,{m:'#546e7a'})+K.duong(70+w/2,274,70+w/2,316,{m:'#000',w:1,d:1});
   s+=K.chu(310,268,N+' lần sinh: '+st.ga+' con gái ('+so(st.ga/N*100,1)+'%) – '+st.tr+' con trai ('+so(st.tr/N*100,1)+'%)',{c:13,dam:1})}
  else s+=K.chu(310,290,'Bấm "Sinh 100 lần" để mô phỏng',{c:12,m:'#757575'});return s},
 nut:[{ten:'Sinh 100 lần',lam:(v,st)=>{for(let i=0;i<100;i++){if(Math.random()<0.5)st.tr++;else st.ga++}}},{ten:'Xoá kết quả',lam:(v,st)=>{st.tr=0;st.ga=0}}],
 so:(v,st)=>{const N=st.tr+st.ga;return [['Lí thuyết trai : gái','1 : 1'],['Số lần sinh',String(N)],['Con trai',N?st.tr+' ('+so(st.tr/N*100,1)+'%)':'–'],['Con gái',N?st.ga+' ('+so(st.ga/N*100,1)+'%)':'–']]}});

/* ======================= KHOA HỌC 4 ======================= */
/* 23) Bài 2 – vòng tuần hoàn của nước */
S.them({id:'hs_vongnuoc',mon:KH,lop:[4],bai:'Bài 2',ten:'Vòng tuần hoàn của nước trong tự nhiên',
 mota:'Kéo thanh trượt độ nắng rồi bấm Chạy. Nước ở biển, sông, hồ bay hơi; hơi nước bốc lên cao gặp lạnh ngưng tụ thành những giọt nước nhỏ tạo thành mây; mây nặng thì mưa rơi xuống, nước chảy theo sông suối về biển. Nắng càng to, nước bay hơi càng nhanh, mây hình thành và mưa càng sớm.',kt:[620,380],hoatHinh:true,
 tham:{n:{min:1,max:10,buoc:1,mac:5,ten:'Độ nắng'}},trangthai:()=>({may:3,mua:false,bay:0,luongmua:0}),
 buoc:(v,st,dt)=>{const e=0.8*v.n*dt;st.bay+=e;st.may+=e;if(st.may>=10)st.mua=true;if(st.mua){const r=Math.min(st.may,10*dt);st.may-=r;st.luongmua+=r;if(st.may<2)st.mua=false}},
 ve:(v,st,t,K)=>{let s=`<defs><linearGradient id="hsTroi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bbdefb"/><stop offset="1" stop-color="#e3f2fd"/></linearGradient></defs><rect x="0" y="0" width="620" height="380" fill="url(#hsTroi)"/>`;
  const rs=24+v.n*2.4;s+=K.tron(60,55,rs,{f:'#ffeb3b',m:'#fbc02d',w:2});for(let k=0;k<10;k++){const a=k/10*2*Math.PI;s+=K.duong(60+(rs+5)*Math.cos(a),55+(rs+5)*Math.sin(a),60+(rs+5+v.n*1.6)*Math.cos(a),55+(rs+5+v.n*1.6)*Math.sin(a),{m:'#fbc02d',w:2})}
  s+=`<path d="M300 380 L300 300 L360 260 L420 170 L470 120 L520 160 L560 200 L620 230 L620 380 Z" fill="#a5d6a7" stroke="#388e3c" stroke-width="2"/><path d="M455 132 L470 120 L486 134 L475 140 L462 138 Z" fill="#fff"/>`;
  s+=`<path d="M0 300 L330 300 L330 380 L0 380 Z" fill="#4fc3f7"/><path d="M470 150 C 430 220 420 260 380 280 C 350 295 340 300 320 302" fill="none" stroke="#29b6f6" stroke-width="7"/>`;
  for(let k=0;k<3;k++)s+=`<path d="M${20+k*100} ${320+k*12} q 15 -6 30 0 t 30 0" fill="none" stroke="#e1f5fe" stroke-width="2"/>`;
  /* hơi nước bay lên */
  const nv=6+v.n*2;for(let i=0;i<nv;i++){const sp=30+v.n*4,ph=((t*sp+rd(i)*200)%200)/200,x=40+rd(i+3)*240+8*Math.sin(t*2+i)+ph*120,y=295-ph*190;s+=op(0.8*(1-ph)+0.2,K.tron(x,y,3,{f:'#fff',m:'#42a5f5',w:1.2}))}
  /* mây */
  const sc=0.6+st.may/12,cxm=400,cym=80,dm=cl(st.may/12,0,1);const mm=mix('#ffffff','#78909c',dm);[[-40,8,28],[0,0,36],[40,8,28],[-18,-18,26],[20,-16,24]].forEach(([dx,dy,r])=>s+=K.tron(cxm+dx*sc,cym+dy*sc,r*sc,{f:mm,m:mm,w:1}));
  if(st.mua)for(let i=0;i<26;i++){const x=cxm-50+rd(i)*120,y=cym+20+((t*220+rd(i+8)*200)%(150));s+=K.duong(x,y,x-2,y+9,{m:'#1e88e5',w:1.6})}
  s+=K.chu(150,250,'Bay hơi ↑',{c:14,dam:1,m:'#0277bd'})+K.chu(232,112,'Ngưng tụ thành mây',{c:13,dam:1,m:'#455a64'})+K.mui(296,104,336,90,'#455a64',1.4);
  s+=K.chu(540,90,st.mua?'Mưa ↓':'Mây tích nước',{c:14,dam:1,m:st.mua?'#1565c0':'#607d8b'})+K.chu(410,330,'Nước chảy về biển',{c:12,dam:1,m:'#01579b'})+K.chu(150,355,'BIỂN',{c:14,dam:1,m:'#01579b'});
  const bw=120;s+=R(K,490,250,bw,14,{f:'#fff',m:'#78909c',r:3})+R(K,490,250,bw*cl(st.may/10,0,1),14,{f:'#90a4ae',m:'none',r:3})+K.chu(550,280,'Lượng mây',{c:11});return s},
 so:(v,st)=>[['Nước đã bay hơi',so(st.bay,1)+' phần'],['Lượng mây',so(st.may,1)+' / 10'],['Đang mưa',st.mua?'có':'không'],['Nước mưa đã rơi',so(st.luongmua,1)+' phần']]});

/* 24) Bài 8 – ánh sáng truyền thẳng, bóng của vật */
const bongH=d=>15*(d+40)/d;
S.them({id:'hs_bong',mon:KH,lop:[4],bai:'Bài 8',ten:'Bóng của vật thay đổi khi di chuyển đèn',
 mota:'Kéo đèn (hoặc thanh trượt) lại gần hay ra xa tấm bìa hình cái cây. Ánh sáng truyền theo đường thẳng; phía sau vật cản sáng có vùng không được chiếu sáng là bóng của vật. Đèn càng gần vật thì bóng trên màn càng to.',kt:[620,380],
 tham:{d:{min:10,max:80,buoc:1,mac:30,ten:'Đèn cách vật',dv:'cm'}},
 ve:(v,st,t,K)=>{const xo=400,xs=560,yc=220,xl=xo-4*v.d,top=yc-30,bot=yc+30,ys=y0=>yc+(y0-yc)*(xs-xl)/(xo-xl);let s='';
  s+=R(K,0,0,620,380,{f:'#37474f',m:'none'});
  s+=`<polygon points="${xl},${yc} ${xs},${cl(ys(-1000),-2000,2000)} ${xs},${cl(ys(1000),-2000,2000)}" fill="rgba(255,241,118,0.35)"/>`;
  const a=cl(ys(top),40,370),b=cl(ys(bot),40,370);s+=`<polygon points="${xo},${top} ${xs},${ys(top).toFixed(1)} ${xs},${ys(bot).toFixed(1)} ${xo},${bot}" fill="#37474f"/>`;
  s+=R(K,xs,40,14,330,{f:'#eceff1',m:'#b0bec5'})+R(K,xs,a,14,b-a,{f:'#263238',m:'none'});
  s+=K.duong(xl,yc,xs,ys(top),{m:'#fff59d',w:1.2,d:1})+K.duong(xl,yc,xs,ys(bot),{m:'#fff59d',w:1.2,d:1});
  s+=R(K,xo-3,top,6,60,{f:'#8d6e63',m:'#5d4037'})+R(K,xo-12,bot,24,8,{f:'#5d4037',m:'none'});
  s+=denSang(K,xl,yc,1,14)+K.chu(xl,yc+44,'đèn',{c:12,m:'#fff'})+K.chu(xo,bot+28,'tấm bìa',{c:12,m:'#fff'})+K.chu(xs+7,32,'màn',{c:12,m:'#fff'});
  /* nhìn trên màn */
  const ix=20,iy=20,iw=170,ih=110,sc=ih/80;s+=R(K,ix,iy,iw,ih+24,{f:'#eceff1',m:'#90a4ae',r:6})+K.chu(ix+iw/2,iy+ih+18,'Nhìn trên màn',{c:11,dam:1});
  const H=bongH(v.d),k=H/15,ccx=ix+iw/2,ccy=iy+ih/2,hh=15*sc*k;s+=`<defs><clipPath id="hsBongC"><rect x="${ix+2}" y="${iy+2}" width="${iw-4}" height="${ih-4}"/></clipPath></defs>`;
  s+=`<g clip-path="url(#hsBongC)"><polygon points="${ccx},${(ccy-hh/2).toFixed(1)} ${(ccx+hh*0.33).toFixed(1)},${(ccy+hh*0.25).toFixed(1)} ${(ccx+hh*0.06).toFixed(1)},${(ccy+hh*0.25).toFixed(1)} ${(ccx+hh*0.06).toFixed(1)},${(ccy+hh/2).toFixed(1)} ${(ccx-hh*0.06).toFixed(1)},${(ccy+hh/2).toFixed(1)} ${(ccx-hh*0.06).toFixed(1)},${(ccy+hh*0.25).toFixed(1)} ${(ccx-hh*0.33).toFixed(1)},${(ccy+hh*0.25).toFixed(1)}" fill="#263238"/></g>`;
  s+=K.chu(310,360,'Bóng cao '+so(H,1)+' cm (vật cao 15 cm)',{c:15,dam:1,m:'#ffeb3b'});return s},
 diem:[{id:'den',vitri:v=>[400-4*v.d,220],keo:(v,st,x)=>{v.d=(400-x)/4}}],
 so:v=>[['Đèn – vật',so(v.d,0)+' cm'],['Đèn – màn',so(v.d+40,0)+' cm'],['Chiều cao bóng',so(bongH(v.d),1)+' cm'],['Bóng gấp vật',so(bongH(v.d)/15,2)+' lần']]});

/* 25) Bài 10 – âm thanh truyền qua môi trường */
const AMT=[['không khí',340,'#e3f2fd'],['nước',1500,'#81d4fa'],['thép',6000,'#b0bec5'],['chân không',0,'#212121']];
S.them({id:'hs_amtruyen',mon:KH,lop:[4],bai:'Bài 10',ten:'Âm thanh truyền qua chất khí, lỏng, rắn',
 mota:'Chọn môi trường và khoảng cách rồi bấm Chạy để thấy sóng âm đi từ trống tới tai. Âm thanh truyền được qua chất khí, chất lỏng, chất rắn (trong chất rắn nhanh nhất) và không truyền được trong chân không. Thời gian âm truyền tới = khoảng cách : tốc độ âm.',kt:[620,320],hoatHinh:true,
 tham:{mt:{min:1,max:4,buoc:1,mac:1,ten:'Môi trường (1–4)'},d:{min:100,max:2000,buoc:20,mac:680,ten:'Khoảng cách',dv:'m'}},
 ve:(v,st,t,K)=>{const m=AMT[v.mt-1],x0=80,x1=540,yc=150,Ttoi=m[1]?v.d/m[1]:Infinity,cham=(v.d/340)/3,tau=(t%4)*cham;let s='';
  s+=R(K,x0,60,x1-x0,180,{f:m[2],m:'#90a4ae',r:8})+K.chu((x0+x1)/2,82,'Môi trường: '+m[0]+(m[1]?' (≈ '+nh(m[1],0)+' m/s)':''),{c:14,dam:1,m:v.mt===4?'#fff':'#263238'});
  const rung=v.mt===4||t>0?2*Math.sin(t*40):0;s+=R(K,20,yc-40+rung,60,80,{f:'#d84315',m:'#5d4037',r:8})+`<ellipse cx="80" cy="${yc}" rx="10" ry="40" fill="#ffe0b2" stroke="#5d4037"/>`+K.chu(50,yc+64,'trống',{c:12});
  s+=`<path d="M560 ${yc-30} C 600 ${yc-40} 610 ${yc+10} 585 ${yc+20} C 575 ${yc+30} 580 ${yc+40} 565 ${yc+40}" fill="#ffcc80" stroke="#8d6e63" stroke-width="2"/>`+K.chu(580,yc+64,'tai',{c:12});
  if(m[1]){s+=`<defs><clipPath id="hsAmC"><rect x="${x0}" y="92" width="${x1-x0}" height="146"/></clipPath></defs><g clip-path="url(#hsAmC)">`;for(let k=0;k<4;k++){const tk=tau-k*0.25*cham*3;if(tk<0)continue;const r=m[1]*tk/v.d*(x1-x0);if(r>(x1-x0)+60)continue;s+=`<circle cx="${x0}" cy="${yc}" r="${r.toFixed(1)}" fill="none" stroke="#6a1b9a" stroke-width="2.4" opacity="${(1-k*0.2).toFixed(2)}"/>`}s+='</g>';
   const toi=tau>=Ttoi;if(toi)s+=K.tron(585,yc-5,30,{f:'rgba(255,235,59,0.35)',m:'#fbc02d',w:2});s+=K.chu(310,272,'Âm tới tai sau '+so(Ttoi,3)+' s'+(toi?' ✓ đã nghe thấy':''),{c:15,dam:1,m:'#1565c0'})}
  else s+=K.chu(310,160,'Không có chất để truyền âm',{c:16,dam:1,m:'#ff8a80'})+K.chu(310,272,'Âm thanh KHÔNG truyền được trong chân không',{c:15,dam:1,m:'#c62828'});
  s+=K.duong(x0,300,x1,300,{m:'#555',w:1})+K.duong(x0,294,x0,306,{w:1})+K.duong(x1,294,x1,306,{w:1})+K.chu((x0+x1)/2,296,nh(v.d,0)+' m',{c:12});return s},
 so:v=>{const m=AMT[v.mt-1];return [['Môi trường',m[0]],['Tốc độ âm',m[1]?'≈ '+nh(m[1],0)+' m/s':'không truyền'],['Khoảng cách',nh(v.d,0)+' m'],['Thời gian tới tai',m[1]?so(v.d/m[1],3)+' s':'–']]}});

/* 26) Bài 12 – nhiệt độ và sự truyền nhiệt */
const tnEq=v=>(0.2*v.T1+v.m2*v.T2)/(0.2+v.m2);
S.them({id:'hs_truyennhiet',mon:KH,lop:[4],bai:'Bài 12',ten:'Sự truyền nhiệt: cốc nước nóng trong chậu nước lạnh',
 mota:'Đặt cốc 200 g nước nóng vào chậu nước lạnh, bấm Chạy (1 giây ≈ 1 phút) và đọc hai nhiệt kế. Nhiệt truyền từ vật nóng hơn sang vật lạnh hơn: nước trong cốc nguội đi, nước trong chậu ấm lên cho tới khi hai nhiệt độ bằng nhau.',kt:[620,370],hoatHinh:true,
 tham:{T1:{min:50,max:90,buoc:5,mac:80,ten:'Nước trong cốc',dv:'°C'},T2:{min:5,max:30,buoc:1,mac:20,ten:'Nước trong chậu',dv:'°C'},m2:{min:0.4,max:2,buoc:0.2,mac:0.8,ten:'Nước trong chậu',dv:'kg'}},
 ve:(v,st,t,K)=>{const Te=tnEq(v),tau=Math.min(10,t),f=Math.exp(-tau/1.5),T1=Te+(v.T1-Te)*f,T2=Te+(v.T2-Te)*f;let s='';
  s+=`<path d="M30 160 L44 320 L256 320 L270 160" fill="${mix('#bbdefb','#ffcdd2',(T2-5)/80)}" stroke="#546e7a" stroke-width="2.4"/>`+R(K,30,150,240,10,{f:'none',m:'none'});
  s+=R(K,110,180,80,110,{f:mix('#bbdefb','#ef5350',(T1-20)/70),m:'#455a64',w:2,r:4});
  if(Math.abs(T1-T2)>0.5)[[195,250,250,250],[150,293,150,314]].forEach(([a,b,c,d])=>s+=K.mui(a,b,c,d,'#e65100',2.2));
  s+=K.chu(150,22,'Nhiệt truyền từ nước nóng sang nước lạnh',{c:12,dam:1,m:'#e65100'});
  s+=nhietke(K,150,50,262,T1,0,100,20,'#e53935')+nhietke(K,66,100,290,T2,0,100,20,'#1e88e5');s+=K.chu(150,350,'cốc: '+so(T1,1)+' °C   –   chậu: '+so(T2,1)+' °C',{c:13,dam:1});
  const ax=K.truc({x0:0,x1:10,y0:0,y1:100,X:330,Y:24,W:260,H:290,bx:2,by:20,tx:' ',ty:'T (°C)'});s+=ax.s+K.chu(460,352,'Thời gian (phút)',{c:12,ng:1});
  const c1=[],c2=[];for(let i=0;i<=50;i++){const x=tau*i/50,g=Math.exp(-x/1.5);c1.push([ax.px(x),ax.py(Te+(v.T1-Te)*g)]);c2.push([ax.px(x),ax.py(Te+(v.T2-Te)*g)])}
  s+=K.duong(ax.px(0),ax.py(Te),ax.px(10),ax.py(Te),{m:'#9e9e9e',w:1,d:1})+K.chu(ax.px(10),ax.py(Te)-6,'cân bằng '+so(Te,1)+' °C',{a:'end',c:11,m:'#616161'})+K.gap(c1,{m:'#e53935',w:2.4})+K.gap(c2,{m:'#1e88e5',w:2.4});return s},
 so:(v,st,t)=>{const Te=tnEq(v),tau=Math.min(10,t),f=Math.exp(-tau/1.5);return [['Thời gian',so(tau,1)+' phút'],['Nước trong cốc',so(Te+(v.T1-Te)*f,1)+' °C'],['Nước trong chậu',so(Te+(v.T2-Te)*f,1)+' °C'],['Nhiệt độ cân bằng',so(Te,1)+' °C']]}});

/* 27) Bài 13 – vật dẫn nhiệt tốt, dẫn nhiệt kém */
const THIA=[['thìa inox',1.5,0.85,'#90a4ae'],['thìa nhựa',15,0.35,'#ffb74d'],['thìa gỗ',25,0.25,'#a1887f']];
const thiaT=(v,i,tau)=>25+(v.Tw-25)*(1-Math.exp(-tau/THIA[i][1]))*THIA[i][2];
S.them({id:'hs_dannhiet',mon:KH,lop:[4],bai:'Bài 13',ten:'Vật dẫn nhiệt tốt và vật dẫn nhiệt kém',
 mota:'Nhúng ba chiếc thìa inox, nhựa, gỗ vào cốc nước nóng, bấm Chạy (1 giây ≈ 1 phút) và theo dõi nhiệt độ ở cán thìa. Kim loại dẫn nhiệt tốt nên cán thìa inox nóng lên nhanh; nhựa, gỗ dẫn nhiệt kém nên cán thìa vẫn mát – vì vậy cán xoong, nồi thường làm bằng nhựa hoặc gỗ.',kt:[620,360],hoatHinh:true,
 tham:{Tw:{min:50,max:90,buoc:5,mac:80,ten:'Nước nóng',dv:'°C'}},
 ve:(v,st,t,K)=>{const tau=Math.min(10,t);let s='';s+=coc(K,40,170,240,160,0.75,mix('#ffe0b2','#ff7043',(v.Tw-50)/40));
  THIA.forEach((th,i)=>{const T=thiaT(v,i,tau),x=90+i*70,c2=mix('#bbdefb','#e53935',(T-25)/65),c1=mix('#bbdefb','#e53935',(v.Tw-25)/65);
   s+=`<defs><linearGradient id="hsThia${i}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${c1}"/><stop offset="0.45" stop-color="${mix('#bbdefb','#e53935',((v.Tw+T)/2-25)/65)}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;
   s+=`<ellipse cx="${x}" cy="300" rx="12" ry="18" fill="${th[3]}" stroke="#455a64"/>`+`<rect x="${x-5}" y="60" width="10" height="230" rx="4" fill="url(#hsThia${i})" stroke="#455a64" stroke-width="1.2"/>`;
   s+=K.chu(x,50,so(T,0)+' °C',{c:12,dam:1,m:'#c62828'})+K.chu(x,350,th[0],{c:11})});
  const ax=K.truc({x0:0,x1:10,y0:20,y1:90,X:340,Y:24,W:250,H:290,bx:2,by:10,tx:' ',ty:'T cán (°C)'});s+=ax.s+K.chu(465,352,'Thời gian (phút)',{c:12,ng:1});
  THIA.forEach((th,i)=>{const p=[];for(let k=0;k<=50;k++){const x=tau*k/50;p.push([ax.px(x),ax.py(thiaT(v,i,x))])}s+=K.gap(p,{m:['#546e7a','#ef6c00','#6d4c41'][i],w:2.4});if(tau>0.3)s+=K.chu(ax.px(tau)+4,ax.py(thiaT(v,i,tau))+(i===2?12:-4),th[0].replace('thìa ',''),{a:'start',c:11,m:['#546e7a','#ef6c00','#6d4c41'][i]})});return s},
 so:(v,st,t)=>{const tau=Math.min(10,t);return [['Thời gian',so(tau,1)+' phút'],['Cán thìa inox',so(thiaT(v,0,tau),1)+' °C'],['Cán thìa nhựa',so(thiaT(v,1,tau),1)+' °C'],['Cán thìa gỗ',so(thiaT(v,2,tau),1)+' °C']]}});

/* 28) Bài 29 – chuỗi thức ăn */
const ctaBuoc=(v,st,dt)=>{const n=Math.max(1,Math.ceil(dt/0.01)),h=dt/n;for(let i=0;i<n;i++){const G=st.G,Rr=st.R,F=st.F;st.G=Math.max(0.5,G+h*(0.8*v.mua*G*(1-G/100)-0.02*G*Rr));st.R=Math.max(0,Rr+h*(0.012*G*Rr-0.3*Rr-0.06*Rr*F));st.F=Math.max(0,F+h*(0.01*Rr*F-0.15*F))}};
S.them({id:'hs_chuoithucan',mon:KH,lop:[4],bai:'Bài 29',ten:'Chuỗi thức ăn: cỏ → thỏ → cáo',
 mota:'Trong chuỗi thức ăn cỏ → thỏ → cáo, mũi tên chỉ "là thức ăn của". Bấm Chạy (1 giây ≈ 4 tháng) rồi bấm "Săn bắt hết cáo": thỏ không bị ăn nên tăng nhanh, cỏ bị ăn nhiều nên giảm – mỗi sinh vật trong chuỗi đều ảnh hưởng tới các sinh vật khác. Kéo lượng mưa để thay đổi lượng cỏ mọc.',kt:[620,380],hoatHinh:true,
 tham:{mua:{min:0.4,max:1.2,buoc:0.1,mac:1,ten:'Lượng mưa (cỏ mọc)'}},
 trangthai:()=>({G:62.5,R:15,F:7.5,th:0,ls:[[0,62.5,15,7.5]]}),
 buoc:(v,st,dt)=>{const d=dt*4;ctaBuoc(v,st,d);st.th+=d;const l=st.ls[st.ls.length-1];if(st.th-l[0]>=0.5){st.ls.push([st.th,st.G,st.R,st.F]);if(st.ls.length>200)st.ls.shift()}},
 ve:(v,st,t,K)=>{let s='';const nut=[[90,'Cỏ',st.G,'#43a047','%'],[300,'Thỏ',st.R,'#8d6e63','con'],[510,'Cáo',st.F,'#ef6c00','con']];
  nut.forEach(([x,ten,val,mau,dv],i)=>{s+=R(K,x-70,14,140,64,{f:'#fff',m:mau,w:2,r:10})+K.chu(x,38,ten,{c:16,dam:1,m:mau})+K.chu(x,62,so(val,dv==='%'?0:0)+(dv==='%'?' % diện tích':' '+dv),{c:13});if(i<2)s+=K.mui(x+72,46,x+136,46,'#37474f',2.2)});
  s+=K.chu(195,96,'là thức ăn của',{c:11,m:'#555'})+K.chu(405,96,'là thức ăn của',{c:11,m:'#555'});
  const t1=st.th,x0=Math.max(0,t1-60);const ax=K.truc({x0,x1:x0+60,y0:0,y1:100,X:50,Y:112,W:540,H:230,bx:10,by:20,tx:' ',ty:' '});s+=ax.s;
  const L=st.ls.filter(p=>p[0]>=x0);if(L.length>1){s+=K.gap(L.map(p=>[ax.px(p[0]),ax.py(cl(p[1],0,100))]),{m:'#43a047',w:2.4})+K.gap(L.map(p=>[ax.px(p[0]),ax.py(cl(p[2]*2,0,100))]),{m:'#8d6e63',w:2.4})+K.gap(L.map(p=>[ax.px(p[0]),ax.py(cl(p[3]*5,0,100))]),{m:'#ef6c00',w:2.4})}
  s+=K.chu(60,372,'Ngang: thời gian (tháng). Xanh: cỏ (%), nâu: thỏ (× 2), cam: cáo (× 5)',{a:'start',c:11,m:'#555'});return s},
 nut:[{ten:'Săn bắt hết cáo',lam:(v,st)=>{st.F=0}},{ten:'Thả thêm 4 con cáo',lam:(v,st)=>{st.F+=4}}],
 so:(v,st)=>[['Thời gian',so(st.th,0)+' tháng'],['Cỏ',so(st.G,0)+' %'],['Thỏ',so(st.R,0)+' con'],['Cáo',so(st.F,0)+' con']]});

/* ======================= KHOA HỌC 5 ======================= */
/* 29) Bài 4 – đặc điểm chất rắn, lỏng, khí */
const BINH=[['cốc thấp, rộng',y=>150],['bình cao, hẹp',y=>70],['bình tam giác',y=>y<120?150-1.0*y:30]];
const binhH=[130,230,210];
const mucLong=(k,A)=>{let a=0;for(let y=0;y<binhH[k];y+=0.5){a+=BINH[k][1](y)*0.5;if(a>=A)return y}return binhH[k]};
S.them({id:'hs_ranlongkhi5',mon:KH,lop:[5],bai:'Bài 4',ten:'Chất rắn, lỏng, khí trong các bình khác nhau',
 mota:'Kéo thanh trượt đổi hình dạng bình chứa, bấm Chạy. Chất rắn (hòn đá) có hình dạng và thể tích xác định; chất lỏng (nước) có thể tích không đổi nhưng có hình dạng của phần bình chứa nó; chất khí không có hình dạng, thể tích xác định mà chiếm đầy bình chứa.',kt:[620,360],hoatHinh:true,
 tham:{b:{min:1,max:3,buoc:1,mac:1,ten:'Hình dạng bình (1–3)'}},
 ve:(v,st,t,K)=>{const k=v.b-1,H=binhH[k],w=BINH[k][1],yb=310;let s='';const vb=cx=>{const L=[],Rr=[];for(let y=0;y<=H;y+=5){L.push([cx-w(y)/2,yb-y]);Rr.unshift([cx+w(y)/2,yb-y])}return L.concat(Rr)};
  const vien=cx=>{const q=vb(cx),n=q.length/2,p=q.slice(0,n).reverse().concat(q.slice(n).reverse());return `<polyline points="${p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="none" stroke="#546e7a" stroke-width="2.4"/>`};
  const fillTo=(cx,h,mau)=>{const L=[],Rr=[];for(let y=0;y<=h;y+=2){L.push([cx-w(y)/2+2,yb-y]);Rr.unshift([cx+w(y)/2-2,yb-y])}return K.da(L.concat(Rr),{f:mau,m:'none'})};
  /* rắn */
  s+=fillTo(110,H,'rgba(236,239,241,0.4)')+`<path d="M85 ${yb-2} L80 ${yb-26} L96 ${yb-44} L124 ${yb-46} L140 ${yb-28} L136 ${yb-2} Z" fill="#8d6e63" stroke="#4e342e" stroke-width="1.6"/>`+vien(110);
  /* lỏng */
  const hl=mucLong(k,7000);s+=fillTo(310,hl,'rgba(79,195,247,0.65)')+vien(310)+K.duong(310-w(hl)/2,yb-hl,310+w(hl)/2,yb-hl,{m:'#0277bd',w:1.4});
  /* khí */
  s+=fillTo(510,H,'rgba(255,224,178,0.45)');let At=0;for(let y=0;y<H;y+=0.5)At+=w(y)*0.5;for(let i=0;i<60;i++){const y=cl(mucLong(k,At*tri(rd(i)*9+t*(0.25+rd(i+1)*0.3),1)),6,H-6),hw=Math.max(0,w(y)/2-5),x=510+(2*tri(rd(i+20)*7+t*(50+rd(i+5)*40)/144,1)-1)*hw;s+=K.tron(x,yb-y,4,{f:'#ff9800',m:'#e65100',w:0.8})}s+=vien(510);
  s+=K.chu(110,340,'Rắn: hòn đá',{c:13,dam:1})+K.chu(310,340,'Lỏng: 200 mL nước',{c:13,dam:1})+K.chu(510,340,'Khí: chiếm đầy bình',{c:13,dam:1});
  s+=K.chu(310,30,'Bình: '+BINH[k][0],{c:15,dam:1,m:'#1565c0'});return s},
 so:v=>{const k=v.b-1;let A=0;for(let y=0;y<binhH[k];y+=0.5)A+=BINH[k][1](y)*0.5;const Vb=A*200/7000;return [['Bình',BINH[k][0]],['Thể tích bình','≈ '+so(Vb,0)+' mL'],['Thể tích nước','200 mL (không đổi)'],['Thể tích chất khí','≈ '+so(Vb,0)+' mL (= bình)']]}});

/* 30) Bài 9 – vật dẫn điện, vật cách điện */
const VAT=[['đinh sắt',1,'#78909c'],['dây đồng',1,'#e65100'],['thìa nhôm',1,'#b0bec5'],['bút chì (lõi than chì)',1,'#424242'],['thước nhựa',0,'#4fc3f7'],['cục tẩy cao su',0,'#f48fb1'],['que gỗ khô',0,'#a1887f'],['mảnh thuỷ tinh',0,'#b2ebf2']];
S.them({id:'hs_dandien5',mon:KH,lop:[5],bai:'Bài 9',ten:'Vật dẫn điện và vật cách điện',
 mota:'Kéo thanh trượt để đặt từng vật vào chỗ hở của mạch điện, bấm Chạy. Nếu bóng đèn sáng, vật đó cho dòng điện chạy qua – là vật dẫn điện (kim loại, than chì); nếu đèn không sáng, vật đó là vật cách điện (nhựa, cao su, gỗ khô, thuỷ tinh).',kt:[620,330],hoatHinh:true,
 tham:{vat:{min:1,max:8,buoc:1,mac:1,ten:'Vật thử (1–8)'}},
 ve:(v,st,t,K)=>{const o=VAT[v.vat-1],on=o[1]===1;let s='';const P=[[540,88],[540,250],[360,250]],Q=[[240,250],[80,250],[80,60],[524,60]];
  s+=K.gap(P,{w:3,m:'#37474f'})+K.gap(Q,{w:3,m:'#37474f'});
  s+=R(K,50,120,60,70,{f:'#ffca28',m:'#5d4037',r:6})+R(K,66,110,28,10,{f:'#5d4037',m:'none'})+K.chu(80,160,'PIN',{c:12,dam:1})+K.chu(80,104,'+',{c:14,dam:1});
  s+=denSang(K,540,60,on?1:0,20);
  s+=K.tron(240,250,5,{f:'#263238'})+K.tron(360,250,5,{f:'#263238'})+R(K,250,240,100,20,{f:o[2],m:'#37474f',r:6})+K.chu(300,290,o[0],{c:14,dam:1});
  if(on){const L=2*(460+190);const pts=[[80,60],[540,60],[540,250],[80,250],[80,60]];for(let k=0;k<20;k++){let d=((k/20)*L+t*90)%L;let acc=0;for(let j=0;j<4;j++){const a=pts[j],b=pts[j+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=acc+l){const f=(d-acc)/l;s+=K.tron(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,3,{f:'#fdd835',m:'#f57f17',w:1});break}acc+=l}}}
  s+=K.chu(310,30,on?'Đèn SÁNG – '+o[0]+' là vật dẫn điện':'Đèn KHÔNG sáng – '+o[0]+' là vật cách điện',{c:15,dam:1,m:on?'#2e7d32':'#c62828'});
  VAT.forEach((x,i)=>s+=R(K,20+i*74,304,70,20,{f:i===v.vat-1?'#ffeb3b':'#f5f5f5',m:'#bdbdbd',r:4})+K.chu(55+i*74,318,String(i+1)+'. '+x[0].split(' ')[0]+' '+(x[0].split(' ')[1]||''),{c:9}));return s},
 so:v=>{const o=VAT[v.vat-1];return [['Vật',o[0]],['Đèn',o[1]?'sáng':'không sáng'],['Kết luận',o[1]?'vật dẫn điện':'vật cách điện']]}});
})();
;
