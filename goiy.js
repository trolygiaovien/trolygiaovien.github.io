/* v15.9.192 – GỢI Ý CỤ THỂ THEO TỪNG CÂU (HS02 «Em chưa hiểu» / «Xem cách khác»).
   Đọc chính nội dung câu hỏi (số, phép tính, đơn vị, từ khoá, dạng bài) để đưa gợi ý đúng chỗ cần nghĩ – KHÔNG nói thẳng đáp án.
   TLGV_GOIY.tao(it,{mon,lop,chon}) → {h:[gợi ý tăng dần], sai:'nhận xét lựa chọn sai', khac:'cách làm khác'} */
(function(){if(window.TLGV_GOIY)return;
 const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const sach=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
 const HANG=['đơn vị','chục','trăm','nghìn','chục nghìn','trăm nghìn','triệu','chục triệu','trăm triệu','tỉ','chục tỉ','trăm tỉ'];
 const RE_SO=/\d{1,3}(?:[  .]\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g;
 const soTxt=t=>(String(t).match(RE_SO)||[]);
 const gt=x=>Number(String(x).replace(/[  .](?=\d{3}\b)/g,'').replace(/[  ]/g,'').replace(',','.'));
 const vn=n=>{if(!isFinite(n))return String(n);const neg=n<0;n=Math.abs(n);let [a,b]=String(+n.toFixed(6)).split('.');a=a.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (neg?'−':'')+a+(b?','+b:'')};
 const lamTronUL=n=>{const a=Math.abs(n);if(a<20)return n;const p=Math.pow(10,Math.max(0,Math.floor(Math.log10(a))-1));return Math.round(n/p)*p};
 const lt=s=>s.charAt(0).toLowerCase()+s.slice(1);
 /* ---------- TOÁN ---------- */
 function soSanh(q){if(!/điền dấu|[<>]\s*[,;/]\s*[<>=]|so sánh|>|<|lớn hơn|bé hơn|nhỏ hơn/i.test(q))return null;
  const sau=q.includes(':')?q.slice(q.lastIndexOf(':')+1):q;
  const ps=sau.match(/(\d+)\s*\/\s*(\d+)/g);if(ps&&ps.length>=2){const [a,b]=ps[0].split('/').map(Number),[c,d]=ps[1].split('/').map(Number);
   if(b===d)return{h:[`Hai phân số ${a}/${b} và ${c}/${d} có cùng mẫu số ${b}.`,'Cùng mẫu số: phân số nào có tử số lớn hơn thì lớn hơn. Em so sánh hai tử số nhé.'],k:'Vẽ hai băng giấy bằng nhau, chia đều thành '+b+' phần rồi tô số phần theo tử số để so sánh.'};
   if(a===c)return{h:[`Hai phân số ${a}/${b} và ${c}/${d} có cùng tử số ${a}.`,'Cùng tử số: phân số nào có mẫu số bé hơn thì lớn hơn (chia ít phần hơn thì mỗi phần to hơn).'],k:'Vẽ hai hình bằng nhau, chia thành '+b+' phần và '+d+' phần để so sánh.'};
   return{h:[`Hai phân số ${a}/${b} và ${c}/${d} khác mẫu số – em cần quy đồng mẫu số trước.`,`Mẫu số chung có thể lấy ${b} × ${d} = ${b*d} (hoặc một mẫu số chung nhỏ hơn). Nhân cả tử và mẫu của mỗi phân số với cùng một số.`,'Sau khi quy đồng, phân số nào có tử số lớn hơn thì lớn hơn.'],k:'Có thể so sánh mỗi phân số với 1 (hoặc với 1/2) trước.'}}
  const ns=soTxt(sau);if(ns.length<2)return null;const A=ns[0],B=ns[1],a=gt(A),b=gt(B);
  if(/,/.test(A+B)){const [ia,fa='']=String(A).replace(/\s/g,'').split(','),[ib,fb='']=String(B).replace(/\s/g,'').split(',');
   if(ia!==ib)return{h:[`So sánh phần nguyên trước: ${vn(+ia)} và ${vn(+ib)}.`,'Phần nguyên của số nào lớn hơn thì số đó lớn hơn.'],k:'Đặt hai số thẳng hàng, dấu phẩy thẳng cột, rồi so sánh từ trái sang phải.'};
   const L=Math.max(fa.length,fb.length),xa=fa.padEnd(L,'0'),xb=fb.padEnd(L,'0');let k=0;while(k<L&&xa[k]===xb[k])k++;const tenH=['phần mười','phần trăm','phần nghìn','phần chục nghìn'];
   return{h:[`Hai số có phần nguyên bằng nhau (${vn(+ia)}), nên em so sánh phần thập phân từ hàng phần mười.`,k<L?`Hàng đầu tiên khác nhau là hàng ${tenH[k]||'thập phân thứ '+(k+1)}: chữ số ${xa[k]} và ${xb[k]}.`:'Các hàng thập phân đều giống nhau (thêm chữ số 0 vào cuối phần thập phân không làm thay đổi số).','Chữ số ở hàng đó của số nào lớn hơn thì số đó lớn hơn.'],k:'Viết thêm chữ số 0 cho hai phần thập phân dài bằng nhau rồi so sánh như số tự nhiên.',
    sai:{'=':k<L?'Hai số thập phân chỉ bằng nhau khi mọi hàng đều giống nhau – ở hàng '+(tenH[k]||'')+' chúng khác nhau.':''}}}
  const sa=String(Math.round(Math.abs(a))),sb=String(Math.round(Math.abs(b)));
  if(sa.length!==sb.length)return{h:[`Số ${vn(a)} có ${sa.length} chữ số, số ${vn(b)} có ${sb.length} chữ số.`,'Số tự nhiên nào có nhiều chữ số hơn thì lớn hơn.'],k:'Viết hai số vào bảng hàng – lớp để thấy số nào có hàng cao hơn.',sai:{'=':'Hai số có số chữ số khác nhau thì không thể bằng nhau.'}};
  let k=0;while(k<sa.length&&sa[k]===sb[k])k++;const n=sa.length;
  if(k===n)return{h:[`Hai số đều có ${n} chữ số; em so sánh từng hàng từ trái sang phải.`,'Mọi chữ số ở từng hàng đều giống nhau.'],k:'Viết hai số thẳng cột theo hàng để so sánh.'};
  const hang=HANG[n-1-k]||('thứ '+(k+1));
  return{h:[`Hai số đều có ${n} chữ số, nên em so sánh từng cặp chữ số cùng hàng, bắt đầu từ hàng cao nhất (bên trái).`,
   (k>0?`Từ hàng ${HANG[n-1]} đến hàng ${HANG[n-k]} hai số giống nhau. `:'')+`Hàng đầu tiên khác nhau là hàng ${hang}: chữ số ${sa[k]} (số thứ nhất) và ${sb[k]} (số thứ hai).`,
   `Ở hàng ${hang}, chữ số của số nào lớn hơn thì số đó lớn hơn. Nhớ: đầu nhọn của dấu luôn chỉ về số bé hơn.`],
   k:'Viết hai số vào bảng hàng – lớp (lớp triệu | lớp nghìn | lớp đơn vị), mỗi chữ số một ô, rồi dò từ trái sang phải.',
   sai:{'=':`Hai số chỉ bằng nhau khi mọi chữ số ở cùng hàng đều giống nhau. Ở hàng ${hang}, hai số có chữ số khác nhau (${sa[k]} và ${sb[k]}).`,
        '<':`Em xem lại chiều của dấu: so sánh chữ số hàng ${hang} (${sa[k]} và ${sb[k]}), đầu nhọn chỉ về số bé hơn.`,
        '>':`Em xem lại chiều của dấu: so sánh chữ số hàng ${hang} (${sa[k]} và ${sb[k]}), đầu nhọn chỉ về số bé hơn.`}}}
 const UNIT=[{t:'dài',u:{mm:1,cm:10,dm:100,m:1000,dam:1e4,hm:1e5,km:1e6}},{t:'khối lượng',u:{g:1,dag:10,hg:100,kg:1000,'yến':1e4,'tạ':1e5,'tấn':1e6}},{t:'thời gian',u:{'giây':1,'phút':60,'giờ':3600,'ngày':86400}},
  {t:'diện tích',u:{'mm2':1,'cm2':100,'dm2':1e4,'m2':1e6,'dam2':1e8,'hm2':1e10,'ha':1e10,'km2':1e12}},{t:'thể tích',u:{'ml':1,'cm3':1,'l':1000,'dm3':1000,'m3':1e6}}];
 function doiDV(q){const t=q.replace(/²/g,'2').replace(/³/g,'3').replace(/lít/gi,'l');const found=[];
  for(const g of UNIT){const re=new RegExp('(\\d)\\s*('+Object.keys(g.u).sort((a,b)=>b.length-a.length).join('|')+')(?![a-zà-ỹ0-9])','gi');let m;const s=new Set();
   const re2=new RegExp('(?:^|[\\s(=…\\.])('+Object.keys(g.u).sort((a,b)=>b.length-a.length).join('|')+')(?![a-zà-ỹ0-9])','gi');
   while((m=re.exec(t)))s.add(m[2].toLowerCase());while((m=re2.exec(t)))s.add(m[1].toLowerCase());const ks=[...s].filter(k=>g.u[k]!=null);if(ks.length>=2){found.push({g,ks});break}}
  if(!found.length)return null;const {g,ks}=found[0];const [x,y]=ks.sort((a,b)=>g.u[b]-g.u[a]);const k=g.u[x]/g.u[y];
  const show=s=>s.replace(/2$/,'²').replace(/3$/,'³');
  return{h:[`Đây là bài đổi đơn vị đo ${g.t}: giữa ${show(x)} và ${show(y)}.`,`1 ${show(x)} = ${vn(k)} ${show(y)}.`,`Đổi từ đơn vị lớn (${show(x)}) sang đơn vị bé (${show(y)}) thì nhân với ${vn(k)}; đổi từ bé sang lớn thì chia cho ${vn(k)}.`+(g.t==='diện tích'?' Hai đơn vị diện tích liền nhau gấp, kém nhau 100 lần.':g.t==='dài'||g.t==='khối lượng'?' Hai đơn vị liền nhau gấp, kém nhau 10 lần.':'')],
   k:`Kẻ bảng đơn vị đo ${g.t}, viết số vào đúng cột rồi dịch chuyển (mỗi cột một chữ số${g.t==='diện tích'?', diện tích mỗi cột hai chữ số':''}).`}}
 function lamTron(q){if(!/làm tròn/i.test(q))return null;const m=q.match(/đến hàng ([a-zà-ỹ ]+?)(?:[,.:?)]|$| của| thì)/i);const ns=soTxt(q);if(!m||!ns.length)return{h:['Em xác định hàng cần làm tròn, rồi nhìn chữ số ở hàng ngay bên phải hàng đó.','Chữ số đó bé hơn 5 thì giữ nguyên hàng cần làm tròn; từ 5 trở lên thì cộng thêm 1. Các hàng bên phải đều thành chữ số 0.']};
  const h=m[1].trim(),n=ns.reduce((a,b)=>gt(b)>gt(a)?b:a),s=String(Math.round(gt(n))),i=HANG.indexOf(h);
  let ph='';if(i>0&&s.length>i){const d=s[s.length-i];ph=`Với số ${vn(gt(n))}: chữ số ở hàng ngay bên phải hàng ${h} (hàng ${HANG[i-1]}) là ${d}.`}
  return{h:[`Làm tròn đến hàng ${h}: em nhìn chữ số ở hàng ngay bên phải hàng ${h}.`,ph||'Chữ số đó bé hơn 5 thì giữ nguyên; từ 5 trở lên thì cộng thêm 1 vào hàng '+h+'.','Bé hơn 5 → giữ nguyên chữ số hàng '+h+'; từ 5 trở lên → cộng thêm 1. Mọi chữ số bên phải hàng '+h+' đều thay bằng 0.'],k:'Đặt số lên tia số và xem số đó gần mốc tròn nào hơn.'}}
 function hangLop(q){if(!/(hàng|lớp|giá trị của chữ số|chữ số \d+ (?:thuộc|ở|trong))/i.test(q)||/làm tròn/i.test(q))return null;const ns=soTxt(q).filter(x=>String(x).replace(/\D/g,'').length>=4);if(!ns.length)return null;
  const s=String(Math.round(gt(ns[0])));const lop=s.replace(/\B(?=(\d{3})+(?!\d))/g,' | ');
  return{h:[`Tách số thành từng lớp (mỗi lớp 3 chữ số, tính từ phải sang trái): ${lop}.`,'Từ phải sang trái: lớp đơn vị (đơn vị, chục, trăm), lớp nghìn (nghìn, chục nghìn, trăm nghìn), lớp triệu (triệu, chục triệu, trăm triệu).','Giá trị của một chữ số = chữ số đó × giá trị của hàng (VD chữ số 4 ở hàng chục nghìn có giá trị 40 000).'],k:'Kẻ bảng hàng – lớp, điền mỗi chữ số vào một ô.'}}
 function timX(q){const t=q.replace(/[−–]/g,'-').replace(/[×x](?=\s*\d)|(?<=\d\s*)[×x]/g,'*').replace(/[:÷]/g,'/');
  if(!/(^|[^a-zà-ỹ])(x|y|\?)(?![a-zà-ỹ])|tìm (?:x|y|số)/i.test(q)||!/=/.test(t))return null;
  const m=t.match(/([\d\s.,]+|[xy?])\s*([+\-*/])\s*([\d\s.,]+|[xy?])\s*=\s*([\d\s.,]+)/i);if(!m)return null;const [,a,op,b,c]=m,xa=/^[xy?]$/i.test(a.trim());const A=a.trim(),B=b.trim(),C=c.trim();
  const R={'+':xa?['số hạng chưa biết','Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết',`${C} − ${B}`]:['số hạng chưa biết','Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết',`${C} − ${A}`],
   '-':xa?['số bị trừ','Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ',`${C} + ${B}`]:['số trừ','Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu',`${A} − ${C}`],
   '*':xa?['thừa số chưa biết','Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số đã biết',`${C} : ${B}`]:['thừa số chưa biết','Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số đã biết',`${C} : ${A}`],
   '/':xa?['số bị chia','Muốn tìm số bị chia, ta lấy thương nhân với số chia',`${C} × ${B}`]:['số chia','Muốn tìm số chia, ta lấy số bị chia chia cho thương',`${A} : ${C}`]}[op];
  if(!R)return null;return{h:[`Trong phép tính này, số cần tìm là ${R[0]}.`,R[1]+'.',`Vậy em cần tính: ${R[2]}. Tính xong, thay vào phép tính ban đầu để thử lại.`],k:'Thử lại: thay kết quả em tìm được vào chỗ x rồi tính xem hai vế có bằng nhau không.'}}
 function pheptinh(q){const t=q.replace(/[−–]/g,'-');const m=t.match(/(\d{1,3}(?:[  .]\d{3})+(?:,\d+)?|\d+(?:,\d+)?)\s*([+\-×x*:÷])\s*(\d{1,3}(?:[  .]\d{3})+(?:,\d+)?|\d+(?:,\d+)?)/);if(!m)return null;
  const ops=(t.match(/\d\s*[+\-×x*:÷]\s*\d/g)||[]).length,ngoac=/\(/.test(t);
  if(ops>=2||ngoac)return{h:['Biểu thức có nhiều phép tính – em xác định thứ tự thực hiện trước khi tính.',ngoac?'Có dấu ngoặc: tính trong ngoặc trước.':'Không có ngoặc: nhân, chia trước; cộng, trừ sau (từ trái sang phải).','Tính lần lượt từng bước, ghi kết quả mỗi bước ra nháp rồi mới tính bước sau.'],k:'Gạch chân phép tính làm đầu tiên, tính rồi viết lại biểu thức ngắn hơn.'};
  const A=gt(m[1]),B=gt(m[3]),op=m[2],ua=lamTronUL(A),ub=lamTronUL(B);
  const T={'+':['Phép cộng: đặt tính các chữ số cùng hàng thẳng cột, cộng từ phải sang trái (hàng đơn vị trước); hàng nào được 10 trở lên thì viết chữ số hàng đơn vị và nhớ 1 sang hàng bên trái.',ua+ub,'Thử lại: lấy tổng trừ đi một số hạng, phải được số hạng kia.'],
   '-':['Phép trừ: đặt tính thẳng cột, trừ từ phải sang trái; chữ số ở trên bé hơn chữ số ở dưới thì mượn 1 chục từ hàng bên trái (rồi nhớ trả 1 vào hàng bên trái của số trừ).',ua-ub,'Thử lại: lấy hiệu cộng với số trừ, phải được số bị trừ.'],
   'x':['Phép nhân: nhân lần lượt từ phải sang trái, nhớ sang hàng bên trái; nhân với số có hai chữ số thì tích riêng thứ hai viết lùi sang trái một cột.',ua*ub,'Thử lại: lấy tích chia cho một thừa số, phải được thừa số kia.'],
   ':':['Phép chia: chia từ trái sang phải – lấy đủ chữ số ở số bị chia để chia được, chia, nhân, trừ rồi hạ chữ số tiếp theo.',ub?ua/ub:NaN,'Thử lại: thương × số chia (+ số dư nếu có) phải bằng số bị chia; số dư luôn bé hơn số chia.']}[/[×x*]/.test(op)?'x':/[:÷]/.test(op)?':':op];
  if(!T)return null;return{h:[T[0],isFinite(T[1])?`Ước lượng trước: ${vn(A)} ≈ ${vn(ua)}, ${vn(B)} ≈ ${vn(ub)}, nên kết quả khoảng ${vn(+(+T[1]).toFixed(2))}. Phương án nào quá xa con số này thì loại.`:'',T[2]].filter(Boolean),k:'Tính bằng cách khác: tách số thành tổng các hàng (VD 4 055 = 4 000 + 55) rồi tính từng phần.'}}
 function hinh(q){const H=[[/hình vuông/i,'Hình vuông: Chu vi = cạnh × 4; Diện tích = cạnh × cạnh.'],[/hình chữ nhật/i,'Hình chữ nhật: Chu vi = (chiều dài + chiều rộng) × 2; Diện tích = chiều dài × chiều rộng.'],[/hình bình hành/i,'Hình bình hành: Diện tích = độ dài đáy × chiều cao (cùng đơn vị).'],[/hình thoi/i,'Hình thoi: Diện tích = (đường chéo thứ nhất × đường chéo thứ hai) : 2.'],[/hình thang/i,'Hình thang: Diện tích = (đáy lớn + đáy bé) × chiều cao : 2.'],[/tam giác/i,'Hình tam giác: Diện tích = độ dài đáy × chiều cao : 2.'],[/hình tròn|đường tròn/i,'Hình tròn: Chu vi = đường kính × 3,14 (= bán kính × 2 × 3,14); Diện tích = bán kính × bán kính × 3,14.'],[/hình lập phương/i,'Hình lập phương: Thể tích = cạnh × cạnh × cạnh; Diện tích toàn phần = cạnh × cạnh × 6.'],[/hình hộp chữ nhật/i,'Hình hộp chữ nhật: Thể tích = dài × rộng × cao; Diện tích xung quanh = chu vi đáy × chiều cao.']];
  if(!/chu vi|diện tích|thể tích|cạnh|chiều dài|chiều rộng|bán kính|đường kính/i.test(q))return null;const f=H.find(x=>x[0].test(q));if(!f)return null;const can=/chu vi/i.test(q)?'chu vi':/thể tích/i.test(q)?'thể tích':/diện tích/i.test(q)?'diện tích':'độ dài';
  return{h:[`Đề hỏi ${can}. Em ghi ra nháp các số đo đề cho (kèm đơn vị).`,f[1],'Kiểm tra các số đo đã cùng đơn vị chưa; kết quả '+(can==='diện tích'?'có đơn vị vuông (cm², m²…)':can==='thể tích'?'có đơn vị khối (cm³, m³…)':'có đơn vị độ dài')+'.'],k:'Vẽ hình ra nháp, ghi số đo lên từng cạnh rồi áp dụng công thức.'}}
 const TU_KHOA=[[/trung bình cộng|trung bình mỗi/i,'Trung bình cộng = tổng các số : số các số hạng. Ngược lại: tổng các số = trung bình cộng × số các số hạng.'],[/tổng.*hiệu|hiệu.*tổng/i,'Bài toán tổng – hiệu: số lớn = (tổng + hiệu) : 2; số bé = (tổng − hiệu) : 2.'],[/tổng.*tỉ số|tỉ số.*tổng/i,'Bài toán tổng – tỉ: vẽ sơ đồ, tìm tổng số phần bằng nhau, giá trị một phần = tổng : số phần.'],[/hiệu.*tỉ số|tỉ số.*hiệu/i,'Bài toán hiệu – tỉ: vẽ sơ đồ, tìm hiệu số phần, giá trị một phần = hiệu : hiệu số phần.'],
  [/vận tốc|quãng đường|km\/giờ|km\/h/i,'Chuyển động: vận tốc = quãng đường : thời gian; quãng đường = vận tốc × thời gian; thời gian = quãng đường : vận tốc.'],[/phần trăm|%/,'Tìm a% của một số: lấy số đó × a : 100. Tìm tỉ số phần trăm của A và B: A : B × 100.'],[/rút về đơn vị|mỗi .* như nhau|như thế/i,'Bài toán rút về đơn vị: tìm giá trị của 1 phần (chia) trước, rồi tìm giá trị của nhiều phần (nhân).'],
  [/gấp .*lần|gấp lên/i,'“Gấp … lần” → làm phép nhân.'],[/kém .*lần|giảm .*lần|một phần/i,'“Kém/giảm … lần”, “một phần …” → làm phép chia.'],[/chia đều|chia thành|mỗi .* (?:có|được|xếp)/i,'“Chia đều”, “mỗi … có …” → thường làm phép chia (hoặc nhân nếu hỏi “tất cả”).'],
  [/nhiều hơn|thêm|tất cả|cả hai|tổng/i,'“Nhiều hơn”, “thêm”, “tất cả” → thường làm phép cộng.'],[/ít hơn|bớt|còn lại|đã bán|đã dùng|hơn bao nhiêu|kém bao nhiêu/i,'“Ít hơn”, “bớt”, “còn lại”, “hơn/kém bao nhiêu” → thường làm phép trừ.']];
 function loiVan(q){if(q.length<55||!/(hỏi|bao nhiêu|mấy|\?)/i.test(q))return null;const cau=q.split(/(?<=[.!?])\s+/);const hoi=cau.filter(c=>/hỏi|bao nhiêu|mấy|\?/i.test(c)).pop()||'';const cho=cau.filter(c=>c!==hoi).join(' ');
  const so=[];{const re=/(?<![0-9A-Za-zÀ-ỹ\/])(\d{1,3}(?:[  .]\d{3})+(?:,\d+)?|\d+(?:,\d+)?)(?![0-9A-Za-zÀ-ỹ\/])\s*((?:[a-zà-ỹ²³]+\s?){0,2})/gi;let m;while((m=re.exec(cho))&&so.length<5)so.push((m[1]+' '+m[2]).trim())}
  const haiB=/(tất cả|cả hai|cả ba|tổng cộng)/i.test(hoi)&&/(nhiều hơn|ít hơn|gấp|kém|bằng .* phần)/i.test(cho);
  const tk=haiB?[null,'Đây là bài toán hai bước: trước hết tìm số của đối tượng chưa biết (dựa vào “nhiều hơn / ít hơn / gấp / kém”), sau đó mới tính “tất cả”.']:TU_KHOA.find(x=>x[0].test(q));
  return{h:[`Tóm tắt: đề cho ${so.length?so.join('; '):'các dữ kiện trong bài'}. Đề hỏi: “${hoi.trim().replace(/^Hỏi\s*/i,'')}”.`,tk?tk[1]:'Em tự hỏi: muốn biết điều đề hỏi thì cần biết gì trước? Tìm điều đó trước rồi mới tính điều đề hỏi.','Viết lời giải từng bước, mỗi phép tính một dòng; cuối cùng kiểm tra đơn vị của đáp số có đúng với câu hỏi không.'],k:'Vẽ sơ đồ đoạn thẳng (hoặc hình vẽ đồ vật) biểu diễn các số đề cho và dấu “?” ở chỗ cần tìm.'}}
 function phanSo(q){if(!/phân số|\d+\s*\/\s*\d+|tử số|mẫu số|hỗn số/i.test(q))return null;
  if(/rút gọn|tối giản/i.test(q))return{h:['Rút gọn phân số: tìm một số tự nhiên lớn hơn 1 mà cả tử số và mẫu số đều chia hết.','Chia cả tử số và mẫu số cho số đó; làm tiếp đến khi không chia được nữa (phân số tối giản).']};
  if(/quy đồng/i.test(q))return{h:['Quy đồng mẫu số: chọn mẫu số chung chia hết cho các mẫu số (thường lấy tích hai mẫu, hoặc mẫu lớn nếu nó chia hết cho mẫu kia).','Mỗi phân số: nhân cả tử và mẫu với cùng một số để được mẫu số chung.']};
  if(/[+−\-]/.test(q))return{h:['Cộng/trừ phân số: cùng mẫu số thì cộng/trừ tử số, giữ nguyên mẫu số.','Khác mẫu số thì quy đồng mẫu số trước rồi mới cộng/trừ; kết quả nhớ rút gọn.']};
  if(/[×x:÷]/.test(q))return{h:['Nhân phân số: tử nhân tử, mẫu nhân mẫu.','Chia phân số: lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược; kết quả nhớ rút gọn.']};
  return{h:['Nhớ: tử số (số trên) chỉ số phần được lấy, mẫu số (số dưới) chỉ số phần bằng nhau được chia.','Vẽ hình chia đều theo mẫu số rồi tô số phần theo tử số để hình dung.']}}
 /* ---------- TIẾNG VIỆT / NGỮ VĂN ---------- */
 const TV=[[/danh từ|động từ|tính từ|từ loại/i,['Nhớ: danh từ chỉ người, vật, hiện tượng, khái niệm; động từ chỉ hoạt động, trạng thái; tính từ chỉ đặc điểm, tính chất.','Thử đặt từ vào câu: thêm “đang/sẽ/đã” phía trước được → thường là động từ; thêm “rất/quá/lắm” được → thường là tính từ; thêm “những/các/một” được → thường là danh từ.']],
  [/chủ ngữ|vị ngữ|trạng ngữ|thành phần câu/i,['Chủ ngữ trả lời câu hỏi “Ai? Cái gì? Con gì?”; vị ngữ trả lời “Làm gì? Thế nào? Là gì?”.','Trạng ngữ trả lời “Khi nào? Ở đâu? Vì sao? Để làm gì? Bằng gì?” và thường đứng đầu câu, ngăn cách bằng dấu phẩy.']],
  [/so sánh|nhân hoá|nhân hóa|ẩn dụ|hoán dụ|điệp|biện pháp/i,['So sánh: đối chiếu hai sự vật có nét giống nhau, thường có từ “như, là, tựa, giống như, bao nhiêu… bấy nhiêu”.','Nhân hoá: gọi hoặc tả con vật, đồ vật, cây cối bằng từ ngữ dùng cho người (gọi “chị, anh…”, tả hoạt động, suy nghĩ như người).']],
  [/đồng nghĩa|trái nghĩa|nhiều nghĩa|đồng âm/i,['Từ đồng nghĩa: nghĩa giống hoặc gần giống nhau; từ trái nghĩa: nghĩa trái ngược nhau.','Thử thay từ đó vào câu: nghĩa câu gần như không đổi → đồng nghĩa; nghĩa ngược lại → trái nghĩa.']],
  [/câu kể|câu hỏi|câu cảm|câu khiến|kiểu câu|dấu chấm|dấu phẩy|dấu hai chấm|dấu gạch|dấu ngoặc/i,['Câu kể: kể, tả, giới thiệu (dấu chấm). Câu hỏi: dùng để hỏi (dấu chấm hỏi). Câu cảm: bộc lộ cảm xúc (dấu chấm than). Câu khiến: yêu cầu, đề nghị (hãy, đừng, chớ, đi, nào…).','Đọc to câu với đúng ngữ điệu để cảm nhận mục đích của câu.']],
  [/chính tả|\b(s|x|ch|tr|l|n|r|d|gi)\b hay|điền (?:vần|âm|chữ)|dấu hỏi|dấu ngã/i,['Đọc to từ cần điền và nghĩ nghĩa của từ trong câu.','Mẹo: ghép thử từ thành từ láy hoặc tìm từ cùng họ quen thuộc (VD “sạch sẽ”, “trong trẻo”); tra lại trong SGK hoặc từ điển khi chưa chắc.']],
  [/vần|tiếng|âm đầu|thanh/i,['Tách tiếng thành âm đầu – vần – thanh rồi đánh vần chậm.','So sánh với tiếng mẫu trong bài để tìm điểm giống/khác.']]];
 function tiengViet(q){for(const [re,h] of TV)if(re.test(q))return{h,k:'Đặt một câu mới với từ/ cấu trúc đó để kiểm tra em đã hiểu đúng chưa.'};
  const kw=(q.match(/[“"«]([^”"»]{2,40})[”"»]/)||[])[1];
  if(/bài đọc|đoạn văn|đoạn thơ|câu chuyện|nhân vật|tác giả|văn bản|chi tiết|vì sao|tại sao/i.test(q))return{h:[kw?`Tìm lại trong bài đọc câu có chứa “${kw}”, đọc kĩ câu đó và câu đứng trước, đứng sau.`:'Đọc lại đoạn có nội dung đề hỏi; gạch chân câu có từ ngữ giống trong câu hỏi.','Câu trả lời đúng phải có căn cứ trong bài đọc – loại phương án không có trong bài hoặc trái với bài.'],k:'Kể lại ngắn gọn đoạn đó bằng lời của em rồi trả lời câu hỏi.'};return null}
 /* ---------- TIẾNG ANH ---------- */
 const TA=[[/\b(yesterday|last (?:week|month|year|night|summer)|ago|in 20\d\d|in 19\d\d)\b/i,'Dấu hiệu “yesterday / last … / … ago” → thì quá khứ đơn (động từ thêm -ed hoặc dạng quá khứ bất quy tắc; was/were).'],[/\b(now|at the moment|right now|look!|listen!|at present)\b/i,'Dấu hiệu “now / at the moment / Look! / Listen!” → thì hiện tại tiếp diễn: am/is/are + V-ing.'],
  [/\b(every day|always|usually|often|sometimes|never|every (?:morning|week|year)|on (?:mondays|sundays))\b/i,'Dấu hiệu “every …, always, usually, often…” → thì hiện tại đơn; chủ ngữ he/she/it/tên một người thì động từ thêm -s/-es.'],
  [/\b(tomorrow|next (?:week|month|year|summer)|will|going to|tonight)\b/i,'Dấu hiệu “tomorrow / next …” → tương lai: will + V (nguyên mẫu) hoặc be going to + V.'],[/\b(a|an)\b.*(_{2,}|…|\.\.\.)|(_{2,}|…|\.\.\.).*\b(apple|egg|orange|umbrella|elephant|hour|ice)/i,'“an” đứng trước từ bắt đầu bằng nguyên âm (a, e, i, o, u) theo cách đọc; “a” đứng trước phụ âm.'],
  [/\b(there is|there are|is there|are there)\b/i,'“There is” + danh từ số ít; “There are” + danh từ số nhiều.'],[/\b(in|on|at|under|behind|next to|between|in front of)\b/i,'Giới từ: in (trong), on (trên bề mặt; trước thứ trong tuần), at (tại; trước giờ), under (dưới), behind (sau), next to (bên cạnh), between (ở giữa).'],
  [/\b(what|where|when|who|why|how many|how much|how old|which)\b/i,'Từ để hỏi: What (cái gì), Where (ở đâu), When (khi nào), Who (ai), Why (tại sao), How many (bao nhiêu – đếm được), How much (bao nhiêu – không đếm được/giá tiền), How old (mấy tuổi).']];
 function tiengAnh(q){const hs=TA.filter(x=>x[0].test(q)).map(x=>x[1]).slice(0,2);if(!hs.length)return{h:['Đọc cả câu, dịch nghĩa từng phần; tìm từ khoá (chủ ngữ, thời gian, số ít/số nhiều) quyết định chỗ cần điền.','Đọc to câu với từng phương án – phương án nào làm câu đúng ngữ pháp và đúng nghĩa thì chọn.'],k:'Đặt một câu khác cùng cấu trúc với tên của em hoặc bạn em.'};
  return{h:['Tìm từ khoá trong câu (chủ ngữ, từ chỉ thời gian, số ít/số nhiều).',...hs],k:'Đọc to câu với từng phương án để nghe câu nào tự nhiên, đúng nghĩa.'}}
 /* ---------- CHUNG ---------- */
 function tao(it,o){o=o||{};const q=sach(it&&it.q),mon=o.mon||'',lop=+o.lop||0;let r=null;
  if(/Toán/.test(mon)||!mon){r=soSanh(q)||timX(q)||doiDV(q)||lamTron(q)||hangLop(q)||hinh(q)||phanSo(q)||loiVan(q)||pheptinh(q)}
  else if(/Tiếng Anh/.test(mon))r=tiengAnh(q);
  else if(/Tiếng Việt|Ngữ văn/.test(mon))r=tiengViet(q);
  if(!r&&/Toán/.test(mon))r=loiVan(q);
  const cd=sach(it&&(it.cdc||it.cd)||'').replace(/^(?:Bài\s*\d+[.:]?\s*)/,'');
  if(!r){const kw=(q.match(/[“"«]([^”"»]{2,40})[”"»]/)||[])[1];r={h:[cd?`Câu này thuộc nội dung «${cd}». Em nhớ lại điều đã học về nội dung này (xem lại phần ghi nhớ trong SGK).`:'Đọc lại câu hỏi, gạch chân từ khoá quan trọng nhất.',kw?`Từ khoá cần chú ý: “${kw}”. Phương án đúng phải nói đúng về điều này.`:'Loại trước những phương án chắc chắn sai (trái với điều đã học hoặc không liên quan đến câu hỏi), rồi so sánh các phương án còn lại.'],k:''}}
  const h=r.h.filter(Boolean);const chon=o.chon==null?'':String(o.chon).trim();let sai='';
  if(chon&&r.sai){sai=r.sai[chon]||''}
  if(!sai&&chon&&it&&it.right!=null&&String(it.right)!==chon){sai=`Em đã chọn «${chon}» – phương án này chưa đúng. Em xem gợi ý bên dưới rồi thử lại.`}
  return{h,sai,khac:r.k||''}}
 window.TLGV_GOIY={tao,E};
})();
