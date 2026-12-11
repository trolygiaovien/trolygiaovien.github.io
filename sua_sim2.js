/* sua_sim2.js – VÁ 375 MÔ PHỎNG MỚI (m2toan_, m2kh_, m2khtn_) THEO ĐỒNG KIỂM GEMINI ĐỢT 2 (2026-12-11).
   Nạp SAU sim_moi_toan.js, sim_moi_kh.js, sim_moi_khtn.js. Mỗi mục ghi rõ dòng Gemini tương ứng (xem xu_ly_gemini2.json).
   Chỉ sửa dữ liệu/hàm của mô phỏng đã có trong TLGV_SIM.DS; không thêm mã thực thi ngoài, không mạng, không lưu trữ. */
(function(){'use strict';if(typeof window==='undefined'||!window.TLGV_SIM)return;
const D=window.TLGV_SIM.DS,KK=window.TLGV_SIM.K;
const lay=id=>D.find(x=>x.id===id);
const sua=(id,o)=>{const s=lay(id);if(s)Object.assign(s,o)};
const doi=(str,cap)=>cap.reduce((a,[x,y])=>a.split(x).join(y),String(str));
/* thay chữ ở mọi chỗ hiển thị: tên, mô tả, gợi ý dạy học, hình vẽ, bảng số đo */
const thayChu=(id,cap)=>{const s=lay(id);if(!s)return;
 if(s.ten)s.ten=doi(s.ten,cap);if(s.mota)s.mota=doi(s.mota,cap);
 if(s.gv)['muctieu','hoi','buoc','cungco'].forEach(k=>{if(Array.isArray(s.gv[k]))s.gv[k]=s.gv[k].map(x=>doi(x,cap));else if(typeof s.gv[k]==='string')s.gv[k]=doi(s.gv[k],cap)});
 if(typeof s.ve==='function'){const ve=s.ve;s.ve=(v,st,t,K)=>doi(ve(v,st,t,K),cap)}
 if(typeof s.so==='function'){const so=s.so;s.so=(v,st,t)=>(so(v,st,t)||[]).map(r=>[doi(r[0],cap),doi(r[1],cap)])}};
const thayRe=(id,re,rep)=>{const s=lay(id);if(!s||typeof s.ve!=='function')return;const ve=s.ve;s.ve=(v,st,t,K)=>String(ve(v,st,t,K)).replace(re,rep)};
const boSo=(id,f)=>{const s=lay(id);if(!s||typeof s.so!=='function')return;const so=s.so;s.so=(v,st,t)=>f(so(v,st,t)||[],v,st,t)};
const cc=(id,i,txt)=>{const s=lay(id);if(s&&s.gv&&Array.isArray(s.gv.cungco))s.gv.cungco[i]=txt};
/* định dạng số kiểu SGK: dấu phẩy thập phân, tách lớp từ 10 000 */
const TP=(x,d)=>{let r=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(r.includes('.'))r=r.replace(/\.?0+$/,'');if(r==='-0')r='0';const p=r.split('.');p[0]=Math.abs(+p[0])>=10000?p[0].replace(/\B(?=(\d{3})+(?!\d))/g,' '):p[0];return p.join(',')};
const NS=x=>TP(Math.round(+x||0),0);
const PT=(a,b)=>{const p=a/b*100;if(Math.abs(p-Math.round(p))<1e-9)return TP(p,0)+'%';if(Math.abs(p*100-Math.round(p*100))<1e-6)return TP(p,2)+'%';return '≈ '+TP(p,2)+'%'};

/* ======================= TOÁN ======================= */
/* G#0 khung10: “số liền sau” chưa học ở Bài 2 Toán 1 */
cc('m2toan_1_khung10',2,'9 gồm 5 và mấy? (4)');
/* G#1 sosanh: tìm số lớn nhất trong ba số chưa có ở Bài 4 */
cc('m2toan_1_sosanh',2,'4 … 2 điền dấu gì? (>)');
/* G#11 thembot, G#13 nhieuhon, G#44 haibuoc: câu hỏi bài toán có lời văn viết đầy đủ */
cc('m2toan_2_thembot',0,'Có 12 quả cam, mẹ mua thêm 5 quả cam. Hỏi có tất cả bao nhiêu quả cam? (17 quả cam)');
cc('m2toan_2_thembot',1,'Có 15 con chim đậu trên cành, 6 con bay đi. Hỏi còn lại bao nhiêu con chim? (9 con chim)');
cc('m2toan_2_nhieuhon',0,'Mai có 8 cái kẹo, Nam có nhiều hơn Mai 4 cái kẹo. Hỏi Nam có bao nhiêu cái kẹo? (12 cái kẹo)');
cc('m2toan_2_nhieuhon',1,'Lan có 14 quyển vở, Hà có ít hơn Lan 5 quyển vở. Hỏi Hà có bao nhiêu quyển vở? (9 quyển vở)');
cc('m2toan_3_haibuoc',0,'Ngăn trên có 12 quyển sách, ngăn dưới nhiều hơn ngăn trên 5 quyển. Hỏi cả hai ngăn có bao nhiêu quyển sách? (29 quyển sách)');
cc('m2toan_3_haibuoc',1,'Thùng có 40 l nước, lấy ra 2 lần, mỗi lần 8 l. Hỏi trong thùng còn lại bao nhiêu lít nước? (24 l)');
/* G#18 thuaso: tính chất đổi chỗ của phép nhân chưa học ở lớp 2 (SGK Toán 4 Bài 40) – chỉ quan sát */
thayChu('m2toan_2_thuaso',[['Bấm “Đổi chỗ” để thấy a × b = b × a.','Bấm “Xoay hình” để quan sát cách xếp khác của cùng số chấm.'],
 ['Đổi chỗ hai thừa số, tích có thay đổi không?','Xoay hình đi, số chấm có thay đổi không?'],['Bấm “Đổi chỗ”, nhận xét 3 × 5 = 5 × 3.','Bấm “Xoay hình”, đếm lại: số chấm không đổi.']]);
{const s=lay('m2toan_2_thuaso');if(s){const ve=s.ve;s.ve=(v,st,t,K)=>{const f1=st&&st.xoay?v.b:v.a,f2=st&&st.xoay?v.a:v.b;return String(ve(v,st,t,K)).split(v.a+' × '+v.b+' = '+v.b+' × '+v.a+' = ').join(f1+' × '+f2+' = ')}}}
{const s=lay('m2toan_2_thuaso');if(s&&s.nut)s.nut.forEach(n=>{if(n.ten==='Đổi chỗ')n.ten='Xoay hình'})}
/* G#38 tpnhan: bảng số đo ghi rõ phép tính có ô cần tìm */
boSo('m2toan_3_tpnhan',(r,v)=>{const p=v.a*v.b;return [['Phép tính',v.d===1?'? × '+v.a+' = '+p:v.d===2?'? : '+v.a+' = '+v.b:p+' : ? = '+v.b]].concat(r)});
/* G#42 nhan2cs: Bài 23 thuộc chủ đề “Phép nhân, phép chia trong phạm vi 100” – tích ≤ 100 như SGK */
{const s=lay('m2toan_3_nhan2cs');if(s){s.tham.a.max=50;const kd=s.khiDoi;
 s.khiDoi=(v,st)=>{if(kd)kd(v,st);if(v.a*v.b>100)v.a=Math.max(10,Math.floor(100/v.b))};
 s.mota='Tích không vượt quá 100 (chủ đề Phép nhân, phép chia trong phạm vi 100). Chọn hai thừa số, bấm Bước tiếp hoặc Chạy: nhân lần lượt từ hàng đơn vị; tích nào từ 10 trở lên thì viết chữ số hàng đơn vị, nhớ số chục sang hàng liền trước.';
 (s.nut||[]).forEach(n=>{if(n.ten==='Số khác')n.lam=(v,st)=>{const b=2+Math.floor(Math.random()*8),m=Math.floor(100/b);v.b=b;v.a=10+Math.floor(Math.random()*(m-9));st.k=0;st.tg=0}})}}
/* G#62 bieuthucchu: SGK lớp 4 viết “a × 4”, không dùng kí hiệu P */
thayChu('m2toan_4_bieuthucchu',[['chu vi hình vuông P = a × 4','chu vi hình vuông a × 4'],['P = a × 4','Chu vi = a × 4']]);
/* G#68 vuonggoc, G#69 songsong: SGK Toán 4 không dùng kí hiệu ⊥, // */
thayChu('m2toan_4_vuonggoc',[['AB ⊥ CD','AB vuông góc với CD'],['Kí hiệu AB vuông góc với CD? (AB vuông góc với CD)','Hai đường thẳng vuông góc tạo thành mấy góc vuông? (4 góc vuông)']]);
thayChu('m2toan_4_songsong',[['AB // CD','AB song song với CD'],['Kí hiệu AB song song với CD? (AB song song với CD)','Hai đường thẳng song song có bao giờ cắt nhau không? (không)']]);
/* G#86 bangdt: bảng SGK Toán 5 Bài 16 gồm km², ha, m², dm², cm², mm² (không có dam², hm²) */
{const DT=['km²','ha','m²','dm²','cm²','mm²'],E=[6,4,0,-2,-4,-6],QH=['1 km² = 100 ha','1 ha = 10 000 m²','1 m² = 100 dm²','1 dm² = 100 cm²','1 cm² = 100 mm²'];
 /* đổi chính xác bằng chuỗi: số đo x (m², tối đa 2 chữ số thập phân) = c phần trăm m²; giá trị ở đơn vị u = c × 10^(−2−E[u]) */
 const tach=s=>s.length>4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s;
 const doiDV=(x,u)=>{const c=String(Math.round(x*100)),k=2+E[u];if(k<=0)return tach(c+'0'.repeat(-k));const p=c.padStart(k+1,'0'),nguyen=p.slice(0,p.length-k),tp=p.slice(p.length-k).replace(/0+$/,'');return tach(nguyen)+(tp?','+tp:'')};
 sua('m2toan_5_bangdt',{ten:'Các đơn vị đo diện tích: km², ha, m², dm², cm², mm²',
  mota:'Kéo thanh trượt để chọn số đo (m²) và đơn vị cần đổi. Từ m² trở xuống, hai đơn vị liền nhau hơn kém nhau 100 lần (dời dấu phẩy hai chữ số); 1 ha = 10 000 m², 1 km² = 100 ha.',
  tham:{x:{min:0.01,max:5000,buoc:0.01,mac:3.25,ten:'Số đo',dv:'m²'},u:{min:0,max:5,buoc:1,mac:3,ten:'Đổi sang (0 km² … 5 mm²)'}},khiDoi:null,
  ve:(v)=>{const K=KK,cw=92,x0=34;let s='';
   DT.forEach((u,i)=>{s+=K.hcn(x0+i*cw,28,cw,32,{f:i===2?'#fff59d':i===v.u?'#c8e6c9':'#eceff1',m:'#607d8b',w:1})+K.chu(x0+i*cw+cw/2,50,u,{c:15,dam:1})});
   s+=K.chu(x0+cw,20,'Lớn hơn mét vuông',{c:11,m:'#546e7a'})+K.chu(x0+2.5*cw,20,'Mét vuông',{c:11,m:'#546e7a'})+K.chu(x0+4.5*cw,20,'Bé hơn mét vuông',{c:11,m:'#546e7a'});
   QH.forEach((q,i)=>{const x=x0+(i+1)*cw;s+=K.mui(x-30,78,x+30,78,'#90a4ae',1.4)+K.chu(x,98,q,{c:11,m:'#37474f'})});
   const k=E[v.u];
   s+=K.hcn(30,120,560,70,{f:'#e8f5e9',m:'#a5d6a7',w:1.5})+K.chu(310,165,TP(v.x,2)+' m² = '+doiDV(v.x,v.u)+' '+DT[v.u],{c:24,dam:1,m:'#1b5e20'});
   s+=K.chu(310,222,k>0?'Đổi sang đơn vị lớn hơn: chia cho '+NS(Math.pow(10,k))+' (dời dấu phẩy sang trái '+k+' chữ số).':k<0?'Đổi sang đơn vị bé hơn: nhân với '+NS(Math.pow(10,-k))+' (dời dấu phẩy sang phải '+(-k)+' chữ số).':'Không đổi đơn vị.',{c:14,m:'#6a1b9a'});
   s+=K.chu(310,252,'Từ m² trở xuống: hai đơn vị liền nhau hơn kém nhau 100 lần.',{c:13,m:'#37474f'})+K.chu(310,276,'Héc-ta (ha) thường dùng đo ruộng đất: 1 ha = 10 000 m².',{c:12,m:'#757575'});return s},
  so:(v)=>[['Kết quả',doiDV(v.x,v.u)+' '+DT[v.u]]]});
 const s=lay('m2toan_5_bangdt');if(s&&s.gv){s.gv.muctieu='Nắm các đơn vị đo diện tích km², ha, m², dm², cm², mm² và quan hệ giữa chúng; đổi đơn vị đo diện tích.';
  s.gv.hoi=['Những đơn vị nào lớn hơn mét vuông? bé hơn mét vuông?','Hai đơn vị liền nhau từ m² trở xuống hơn kém nhau bao nhiêu lần?','1 ha bằng bao nhiêu mét vuông? 1 km² bằng bao nhiêu héc-ta?','Đổi từ m² sang dm², dấu phẩy dời thế nào?'];
  s.gv.buoc=['Bước 1: Đặt 3,25 m², đổi sang dm², cm² – quan sát dấu phẩy dời sang phải hai chữ số mỗi lần.','Bước 2: Đặt 4 500 m², đổi sang ha – dấu phẩy dời sang trái bốn chữ số.','Bước 3: Nêu quan hệ 1 km² = 100 ha, 1 ha = 10 000 m².','Bước 4: Luyện đổi đơn vị theo bài tập SGK.'];
  s.gv.cungco=['3,25 m² = ? dm² (325 dm²)','4 500 m² = ? ha (0,45 ha)','5 km² = ? ha (500 ha)']}}
/* G#91 phantram, G#92 tsphantram: số làm tròn phải ghi “≈” */
boSo('m2toan_5_phantram',(r,v)=>r.map(x=>x[0]==='a : b'?['a : b',PT(v.a,v.b)]:x));
boSo('m2toan_5_tsphantram',(r,v)=>{const a=Math.min(v.a,v.b);return r.map(x=>x[0]==='Tỉ số phần trăm'?[x[0],PT(a,v.b)]:x)});
/* THẨM ĐỊNH: hình vẽ của phantram, tsphantram cũng phải thống nhất với bảng số đo – số đúng (vd 1 : 8 = 0,125 = 12,5%) không ghi “≈”;
   thương đã làm tròn (vd 1 : 3) ghi “≈ 0,3333 ≈ 33,33%” (trước đây hình ghi “= 0,3333 = ≈ 33,33%” và “≈ 12,5%”). */
{const cu=(a,b)=>{const p=a/b*100;return '= '+TP(a/b,4)+' = '+(Number.isInteger(+p.toFixed(6))?TP(p,0):'≈ '+TP(p,2))+'%'};
 const moi=(a,b)=>{const q=a/b,dung=Math.abs(q*1e4-Math.round(q*1e4))<1e-6,pt=PT(a,b);return (dung?'= ':'≈ ')+TP(q,4)+' '+(pt.charAt(0)==='≈'?pt:'= '+pt)};
 const cuP=(a,b)=>{const p=a/b*100;return Number.isInteger(+p.toFixed(6))?TP(100-p,0):'≈ '+TP(100-p,2)};
 const s1=lay('m2toan_5_phantram');if(s1){const ve=s1.ve;s1.ve=(v,st,t,K)=>String(ve(v,st,t,K)).split(cu(v.a,v.b)).join(moi(v.a,v.b))}
 const s2=lay('m2toan_5_tsphantram');if(s2){const ve=s2.ve;s2.ve=(v,st,t,K)=>{const a=Math.min(v.a,v.b),b=v.b;return String(ve(v,st,t,K)).split(a+' : '+b+' '+cu(a,b)).join(a+' : '+b+' '+moi(a,b)).split('Học sinh nam chiếm '+cuP(a,b)+'%').join('Học sinh nam chiếm '+PT(b-a,b))}}}
/* G#103 babuoc: bảng số đo ghi rõ số tiền đưa */
sua('m2toan_4_babuoc',{mota:'Chọn số lượng và giá tiền vở, bút; số tiền đưa cô bán hàng được chọn sẵn là số tiền chẵn (bội của 50 000 đồng) đủ để trả. Lời giải gồm ba bước: tiền mua vở, tiền mua bút, tiền trả lại. Sơ đồ băng giấy minh hoạ từng bước.'});
boSo('m2toan_4_babuoc',(r,v)=>{const tong=v.a*v.x+v.b*v.y,dd=Math.max(50,Math.ceil(tong/50)*50);return [['Tiền mua',NS(tong*1000)+' đồng'],['Tiền đưa',NS(dd*1000)+' đồng']].concat(r)});
/* G#94 trukhai: viết công thức chu vi hình tròn đúng dạng SGK (C = 3,14 × r × 2) */
thayChu('m2toan_5_trukhai',[['2 × 3,14 × r','3,14 × r × 2'],['chu vi đáy ≈ ','chu vi đáy = ']]);
thayRe('m2toan_5_trukhai',/2 × 3,14 × ([\d,]+)/g,'3,14 × $1 × 2');

/* ======================= KHOA HỌC 4–5, TN&XH 1–3 ======================= */
/* G#105 locnuoc */
boSo('m2kh_k4_locnuoc',(r,v,st)=>st&&st.ra>0?r:r.map(x=>x[0]==='Độ trong (ước lượng)'?[x[0],'chưa lọc – bấm Chạy']:x));
/* G#107 sinhragio */
cc('m2kh_k4_sinhragio',0,'Vì sao có gió? (do sự chênh lệch nhiệt độ: không khí ở nơi nóng bốc lên, không khí ở nơi lạnh tràn đến – không khí chuyển động từ nơi lạnh đến nơi nóng)');
/* G#108 caycangi */
thayChu('m2kh_k4_caycangi',[['Kết luận: thực vật cần đủ ánh sáng, nước, không khí, chất khoáng và nhiệt độ thích hợp.','Kết luận: thực vật cần đủ ánh sáng, nước, không khí, chất khoáng và nhiệt độ thích hợp (hai chậu luôn để ở cùng nhiệt độ thích hợp nên thí nghiệm chỉ thay đổi bốn yếu tố còn lại).']]);
/* G#110 giunuoc: mức độ quay/sáng theo ba nấc */
boSo('m2kh_k5_giunuoc',(r,v)=>r.map(x=>x[0]==='Tua-bin'?[x[0],v.m===0?'đứng yên':v.m<=3?'quay chậm':v.m<=6?'quay vừa':'quay nhanh']:x[0]==='Đèn'?[x[0],v.m===0?'tắt':v.m<=3?'sáng yếu':v.m<=6?'sáng vừa':'sáng mạnh']:x));
/* G#111 naymam */
boSo('m2kh_k5_naymam',(r,v,st)=>st&&st.d>0?r:r.map(x=>x[0]==='Kết quả'?[x[0],'chưa theo dõi – bấm Chạy']:x[0]==='Bộ phận mọc trước'?[x[0],'(quan sát khi chạy)']:x));
/* G#112 giaidoan: mốc tuổi trưởng thành/tuổi già mang tính tương đối (60 hoặc 65 tuổi) */
thayChu('m2kh_k5_giaidoan',[['tuổi trưởng thành (từ 20 đến 60 tuổi), tuổi già (trên 60 tuổi).','tuổi trưởng thành (từ 20 đến 60 hoặc 65 tuổi), tuổi già (từ 60 hoặc 65 tuổi trở lên). Các mốc tuổi chỉ mang tính tương đối.'],
 ['20 – 60 tuổi','20 – 60 hoặc 65 tuổi'],['trên 60 tuổi','từ 60 hoặc 65 tuổi']]);
/* G#113 dayth */
thayChu('m2kh_k5_dayth',[['Ngủ đủ 9–10 giờ mỗi đêm','Ngủ đủ giấc, không thức khuya'],['Tuổi dậy thì cần ngủ bao lâu? (khoảng 9–10 giờ mỗi đêm)','Tuổi dậy thì cần ngủ thế nào? (ngủ đủ giấc, khoảng 8–10 giờ mỗi đêm, không thức khuya)']]);
/* G#117 dengiaothong: đèn vàng – dừng trước vạch dừng */
thayChu('m2kh_x1_dengiaothong',[['đèn vàng – xe đi chậm lại, chuẩn bị dừng','đèn vàng – xe phải đi chậm lại và dừng trước vạch dừng'],['chậm lại, chuẩn bị dừng','đi chậm lại, dừng trước vạch dừng'],['chuẩn bị dừng','dừng trước vạch dừng']]);
/* G#131 bienbao: câu củng cố tập trung đặc điểm nhóm biển chỉ dẫn */
thayChu('m2kh_x2_bienbao',[['Biển chữ P trên nền xanh có nghĩa gì? (nơi đỗ xe)','Biển hình vuông hoặc hình chữ nhật, nền xanh thuộc nhóm biển nào? (biển báo chỉ dẫn)']]);

/* ======================= KHTN 6–9 ======================= */
/* G#185 tachchat: nồng độ phần trăm là kiến thức KHTN 8 */
thayChu('m2khtn_6_tachchat',[['Cô cạn 200 g nước muối 10% thu được bao nhiêu gam muối? (20 g)','Tách cát ra khỏi hỗn hợp cát và nước bằng cách nào? (Lọc)']]);
/* G#201 tacdungluc: chưa chạy thì chưa có kết quả */
boSo('m2khtn_6_tacdungluc',(r,v,st)=>st&&st.tg>0?r:r.map(x=>x[0]==='Kết quả'?[x[0],'bấm Chạy để quan sát']:x));
/* G#203 dongcoc: bỏ đại lượng “kg·m” không có trong SGK; đáp án định tính */
boSo('m2khtn_6_dongcoc',(r,v)=>r.map(x=>x[0]==='Khối lượng × độ cao'?['So sánh năng lượng','m × h = '+TP(v.m*v.h,1)+' (càng lớn, cọc lún càng sâu)']:x));
cc('m2khtn_6_dongcoc',0,'Tăng độ cao thả quả nặng thì cọc lún thế nào? (Lún sâu hơn)');
/* G#211 lkion */
boSo('m2khtn_7_lkion',(r,v,st)=>st&&st.x>0?r:r.map(x=>x[0]==='Ion tạo thành'?[x[0],'bấm Chạy để quan sát']:x));
/* G#229 huutinh: mô tả đủ 5 bước như phần sắp xếp */
sua('m2khtn_7_huutinh',{mota:'Bấm 5 giai đoạn theo đúng trình tự sinh sản hữu tính ở thực vật có hoa: tạo giao tử → thụ phấn → hạt phấn nảy mầm thành ống phấn → thụ tinh → noãn thành hạt, bầu nhuỵ thành quả.'});
/* G#279 dongthoigian: môi trường theo từng mốc */
{const MT=['Trong nước (biển, đại dương)','Trong nước (biển, đại dương)','Chủ yếu ở biển','Thực vật bắt đầu lên cạn','Động vật bắt đầu lên cạn','Trên cạn và dưới nước','Trên cạn và dưới nước','Trên cạn và dưới nước'];
 boSo('m2khtn_9_dongthoigian',(r,v)=>r.map(x=>x[0]==='Môi trường'?[x[0],MT[v.k]||MT[7]]:x));
 const s=lay('m2khtn_9_dongthoigian');if(s){const ve=s.ve;s.ve=(v,st,t,K)=>String(ve(v,st,t,K)).split('Từ nước lên cạn dần').join(MT[v.k]||MT[7])}}
})();
