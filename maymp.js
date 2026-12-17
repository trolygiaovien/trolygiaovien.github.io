/* v15.9.236: 📐 MÁY VẼ MÔ PHỎNG TRỰC QUAN (kiểu bảng thông minh)
   - Tự nhận diện trong đề: hàm số y = …, phương trình / tìm x, phân số, phép tính, hình học (chữ nhật, vuông, tròn, tam giác,
     thang, bình hành, thoi, hộp chữ nhật, lập phương), phần trăm, toạ độ điểm.
   - Câu nhận diện được → nút "📐 Mô phỏng trực quan"; bấm mở bảng mô phỏng: hình động, thanh trượt đổi số liệu, bút vẽ/tô/tẩy như bảng thông minh,
     toàn màn hình, "Hiện kết quả" (ẩn mặc định để học sinh tự làm).
   - Gắn vào: Luyện tập (sau khi chấm, hoặc ngay khi tự luyện không tính giờ / không phải bài giao), Slide & Bài giảng điện tử, Bài học ở nhà,
     và mục riêng "📐 Máy vẽ mô phỏng" để giáo viên gõ đề bất kì. */
(function(){
 /* ================= NHẬN DIỆN (hàm thuần – cũng được nhúng vào slide) ================= */
 const CORE=`(function(){
 function so(t){t=String(t).replace(/\\s/g,'');if(/^\\d{1,3}(\\.\\d{3})+$/.test(t))t=t.replace(/\\./g,'');t=t.replace(',','.');var v=parseFloat(t);return isFinite(v)?v:null}
 function chuan(e){return String(e).replace(/[−–]/g,'-').replace(/[×·]/g,'*').replace(/÷/g,':').replace(/²/g,'^2').replace(/³/g,'^3').replace(/\\s+/g,' ').trim()}
 function bieuThuc(e){e=chuan(e).replace(/π/g,'(3.14159)').replace(/(\\d),(\\d)/g,'$1.$2').replace(/:/g,'/').replace(/\\s/g,'');
  e=e.replace(/(\\d)(x|\\()/g,'$1*$2').replace(/(x|\\))(\\d|x|\\()/g,'$1*$2');
  for(var k=0;k<3&&/\\^/.test(e);k++)e=e.replace(/(\\d+\\.?\\d*|x|\\([^()]*\\))\\^(\\d+)/g,'Math.pow($1,$2)');
  if(/\\^/.test(e)||!/^[0-9x+\\-*/().,]+$/.test(e.replace(/Math\\.pow/g,''))||!/x/.test(e))return null;try{var f=new Function('x','return '+e);var t=f(1.234);if(typeof t!=='number')return null;return {e:e,f:f}}catch(_){return null}}
 function bt2(e){e=chuan(e).replace(/(\\d),(\\d)/g,'$1.$2').replace(/:/g,'/').replace(/\\s/g,'');
  e=e.replace(/(\\d)([xy(])/g,'$1*$2').replace(/([xy)])(\\d|[xy(])/g,'$1*$2');if(!/^[0-9xy+\\-*/().]+$/.test(e)||!/[xy]/.test(e))return null;try{var f=new Function('x','y','return '+e);if(typeof f(1.1,2.3)!=='number')return null;return {e:e,f:f}}catch(_){return null}}
  var NT='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Fe Cu Zn Ag Ba Mn Cr Pb Hg Au Br I Sn Ni Co Pt Ti Sr Cs Rb Li'.split(' ');
  function phanTu(f){var s=String(f).replace(/^\\d+/,''),at={},stack=[{}],re=/([A-Z][a-z]?)(\\d*)|(\\()|(\\))(\\d*)/g,m2,pos=0;
   while((m2=re.exec(s))){if(m2.index!==pos)return null;pos=re.lastIndex;if(m2[1]){if(NT.indexOf(m2[1])<0)return null;var t=stack[stack.length-1];t[m2[1]]=(t[m2[1]]||0)+(+m2[2]||1)}else if(m2[3])stack.push({});else{var top=stack.pop(),k=+m2[5]||1,t2=stack[stack.length-1];if(!t2)return null;for(var e in top)t2[e]=(t2[e]||0)+top[e]*k}}
   if(pos!==s.length||stack.length!==1)return null;at=stack[0];return Object.keys(at).length?at:null}
 function bt3(e){var FN=['sin','cos','tan','cot','sqrt','abs','ln','log'],GR='αβγδεζηθ';e=chuan(e).replace(/(\\d),(\\d)/g,'$1.$2').replace(/:/g,'/').replace(/π/g,'(3.14159)');
  e=e.replace(/√\\s*\\(/g,'sqrt(').replace(/√\\s*([a-zA-Z0-9.]+)/g,'sqrt($1)').replace(/\\|([^|]+)\\|/g,'abs($1)');
  e=e.replace(/(sin|cos|tan|cot|sqrt|abs|ln|log)\\s*(?!\\s*\\()([a-zA-Z0-9.]+)/g,'$1($2)');
  e=e.replace(/(sin|cos|tan|cot|sqrt|abs|ln|log)\\s*\\(/g,function(m,f){return GR[FN.indexOf(f)]+'('}).replace(/\\s/g,'');
  e=e.replace(/([0-9.)a-zA-Z])(?=[a-zA-Zα-θ(])/g,'$1*').replace(/\\)(?=[0-9])/g,')*');
  for(var k=0;k<4&&/\\^/.test(e);k++)e=e.replace(/(\\d+\\.?\\d*|[a-zA-Z]|\\([^()]*\\))\\^(\\d+\\.?\\d*|[a-zA-Z]|\\([^()]*\\)|-\\d+)/g,'ω($1,$2)');
  if(/\\^/.test(e)||!/^[0-9a-zA-Zα-θω+\\-*/().,]+$/.test(e)||!/x/.test(e))return null;
  var ps=(e.match(/[a-zA-Z]/g)||[]).filter(function(v,i,a){return v!=='x'&&a.indexOf(v)===i});if(ps.length>4)return null;
  var js=e.replace(/[α-θ]/g,function(c){return FN[GR.indexOf(c)]}).replace(/ω/g,'pow');
  try{var f=new Function('x',...ps,'var sin=Math.sin,cos=Math.cos,tan=Math.tan,cot=function(t){return 1/Math.tan(t)},sqrt=Math.sqrt,abs=Math.abs,ln=Math.log,log=Math.log10,pow=Math.pow;return '+js);var t=f.apply(null,[0.7].concat(ps.map(function(){return 1})));if(typeof t!=='number')return null;return {f:f,ps:ps,js:js}}catch(_){return null}}
 function nhanDien(q,lop){q=String(q||'');var Q=chuan(q).replace(/tìm\\s*x\\s*[,:.]?\\s*(?:biết\\s*:?)?/gi,' '),out=[],lc=q.toLowerCase();lop=+lop||0;var BIEN=/(\\d|\\))\\s*[a-zA-Z](?![a-zà-ỹA-Z])|[a-zA-Z]\\s*\\^|\\b[a-wzA-Z]\\s*[*\\/]\\s*[a-zA-Z]\\b|\\b[xy][xy]\\b/.test(Q),PHANTHUC=/\\/\\s*\\(?[^)=;]*[a-z]/.test(Q.replace(/km\\/|m\\/|g\\/|N\\/|J\\/|kg\\//g,'')),LUC=/lúc\\s*\\d+\\s*giờ/.test(lc);
  /* toạ độ điểm A(2; 3) */
  var pts=[],m,re=/([A-Z])\\s*\\(\\s*(-?\\d+(?:[.,]\\d+)?)\\s*[;,]\\s*(-?\\d+(?:[.,]\\d+)?)\\s*\\)/g;while((m=re.exec(Q))&&pts.length<8)pts.push([m[1],so(m[2]),so(m[3])]);
  /* nhiều hàm số / hàm có tham số / lượng giác: y = x^2 - 3 ; y = A sin x + B */
  var fsn=[],re4=/(?:^|[^a-zA-Z])(?:y\\d?|[fgh]\\s*\\(\\s*x\\s*\\))\\s*=\\s*([^;=\\n]+?)(?=$|;|\\n|\\s(?:và|với|khi|biết)\\s|,\\s*(?:y\\d?|[fgh]\\s*\\()|\\.\\s|\\.$)/g;
  while((m=re4.exec(Q))&&fsn.length<4){var e1=m[1].trim().replace(/[.,]+$/,''),r1=bt3(e1);if(r1)fsn.push({ex:e1,ps:r1.ps})}
  if(fsn.some(function(f){return f.ps.length||/\\^|²|³|sin|cos|tan|cot|√|sqrt|\\||ln|log/.test(f.ex)})&&(fsn.length>=2||fsn.some(function(f){return f.ps.length||/sin|cos|tan|cot|√|sqrt|\\||ln|log/.test(f.ex)}))){out.push({k:'hamn',ds:fsn,pts:pts});return out}
  /* hệ hai phương trình bậc nhất hai ẩn (x, y) */
  var eqs=[];Q.split(/[;\\n]|\\s(?:và|,)\\s|\\}|\\{/).forEach(function(seg){var mm=seg.match(/([0-9xy+\\-*/().,\\s]*[xy][0-9xy+\\-*/().,\\s]*)=\\s*([0-9xy+\\-*/().,\\s]+)/);if(mm&&/y/.test(mm[1]+mm[2])&&/x/.test(mm[1]+mm[2])||mm&&/^\\s*y\\s*$/.test(mm[1])&&/x/.test(mm[2])){var r2=mm[2].replace(/[.,]\\s*$/,''),f=bt2(/[xy]/.test(mm[1])?mm[1]:'0*x+'+mm[1]),g2=bt2(/[xy]/.test(r2)?r2:'0*x+'+r2);if(f&&g2)eqs.push([mm[1].trim(),mm[2].replace(/[.,]\\s*$/,'').trim()])}});
  if(eqs.length>=2){out.push({k:'hpt',eqs:eqs.slice(0,2)});return out}
  /* chuyển động */
  var vs=[],re3=/(\\d+(?:[.,]\\d+)?)\\s*(km\\/giờ|km\\/h|m\\/phút|m\\/giây|m\\/s|km\\/phút)/g;while((m=re3.exec(Q))&&vs.length<3)vs.push([so(m[1]),m[2]]);
  if(vs.length||/vận tốc/.test(lc)){var sd=Q.match(/(?:quãng đường|đoạn đường|dài|cách nhau|cách|AB)[^0-9]{0,40}?(\\d+(?:[.,]\\d+)?)\\s*(km|m)\\b/)||Q.match(/(\\d+(?:[.,]\\d+)?)\\s*(km|m)\\b(?!\\s*\\/)/),tg=Q.match(/(\\d+)\\s*giờ\\s*(\\d+)\\s*phút/),tg1=Q.match(/(?:^|[^\\/\\w])(\\d+(?:[.,]\\d+)?)\\s*(giờ|phút)(?!\\s*\\d)/);
   var tu='giờ',T=LUC?null:tg?(+tg[1]+tg[2]/60):tg1?(tg1[2]==='phút'?(vs.length?so(tg1[1])/60:(tu='phút',so(tg1[1]))):so(tg1[1])):null;var kieu=/ngược chiều|gặp nhau/.test(lc)&&vs.length>=2?'gap':/cùng chiều|đuổi kịp|đuổi theo|đuổi/.test(lc)&&vs.length>=2?'duoi':'mot';
   if(vs.length&&(sd||T)||(!vs.length&&sd&&T))out.push({k:'cd',v:vs.map(function(x){return x[0]}),dvv:vs.length?vs[0][1]:(sd?sd[2]:'km')+'/'+tu,s:sd?so(sd[1]):null,dvs:sd?sd[2]:'km',t:T,kieu:kieu})}
  /* tổng – hiệu – tỉ */
  var tong=(Q.match(/tổng[^.?!]{0,70}?(?:là|bằng)\\s*(\\d+(?:[.,]\\d+)?)/i)||[])[1],hieu=(Q.match(/hiệu[^.?!]{0,70}?(?:là|bằng)\\s*(\\d+(?:[.,]\\d+)?)/i)||Q.match(/(?:hơn|kém)\\s+(?:[^0-9.?!]{0,30}?)(\\d+(?:[.,]\\d+)?)\\s*(?:đơn vị|tuổi|kg|m|cm|l|lít|quyển|cây|bạn|học sinh|em|đồng|con|cái)?/)||[])[1],
      tiM=Q.match(/(?:tỉ số|bằng)[^0-9.?!]{0,25}?(\\d+)\\s*\\/\\s*(\\d+)/),gap=Q.match(/gấp\\s*(\\d+)\\s*lần/),ti=tiM?[+tiM[1],+tiM[2]].sort(function(a,b){return a-b}):gap?[1,+gap[1]]:null;
  if(!(/\\d+\\s*lần\\s*(?:số|tuổi)/.test(lc)&&!/gấp\\s*\\d+\\s*lần/.test(lc))&&[tong,hieu,ti].filter(function(x){return x!=null}).length>=2)out.push({k:'th',tong:tong!=null?so(tong):null,hieu:hieu!=null?so(hieu):null,ti:ti});
  /* hàm số y = … */
  m=Q.match(/(?:^|[^a-zA-Z])(?:y|f\\s*\\(\\s*x\\s*\\))\\s*=\\s*([0-9x+\\-*/:^().,\\s]+)/);
  if(m){var ex=m[1].trim().replace(/[.,;]+$/,'').trim(),b=bieuThuc(ex);if(b)out.push({k:'ham',ex:ex,pts:pts})}
  if(pts.length&&!out.length)out.push({k:'diem',pts:pts});
  /* phương trình / tìm x (không có y) */
  var Px=Q.match(/[A-Z]\\s*\\(\\s*x\\s*\\)\\s*=\\s*([0-9x+\\-*\\/^().,\\s]+)/);if(Px&&!out.length&&!/[a-wyz]\\s*\\^/.test(Px[1])){var pxe=Px[1].trim().replace(/[.,]+$/,'');if(bt3(pxe)&&!bt3(pxe).ps.length){out.push({k:'dt',ex:pxe,nhom:[{s:'+',ex:pxe}]});return out}}if(!out.some(function(o){return o.k==='ham'})&&!/(?:^|[^a-z])y\\s*=/.test(Q)&&!PHANTHUC&&!/∛|√|điều kiện xác định|(?:tại|với|khi)\\s+x\\s*=|[<>≤≥]/.test(Q)){m=Q.match(/([0-9x+\\-*/:^().,\\s]*x[0-9x+\\-*/:^().,\\s]*)=\\s*([0-9x+\\-*/:^().,\\s]+)/)||Q.match(/([0-9+\\-*/:^().,\\s]+)=\\s*([0-9+\\-*/:^().,\\s]*x[0-9x+\\-*/:^().,\\s]*)/);
   if(m){var L=m[1].trim(),R=m[2].replace(/[.,]\\s*$/,'').replace(/\\s*\\(\\s*$/,'').trim();if(/x/.test(L+R)&&/\\d/.test(L+R)){var bl=bieuThuc(L.indexOf('x')>=0?L:'0*x+'+L),br=bieuThuc(R.indexOf('x')>=0?R:'0*x+'+R);if(bl&&br)out.push({k:'pt',L:L,R:R})}}}
  /* phân số */
  var ps=[],re2=/(?:^|[^\\d/])(\\d{1,3})\\s*\\/\\s*(\\d{1,3})(?![\\d/])/g;while((m=re2.exec(Q))&&ps.length<4){var t1=+m[1],m1=+m[2];if(m1>=2&&m1<=30&&t1<=m1*3)ps.push([t1,m1])}
  if(ps.length&&!BIEN&&!/gấp\\s*\\d+\\s*\\/\\s*\\d/.test(Q)&&!/[-−]\\s*\\(?\\s*\\d{1,3}\\s*\\/\\s*\\d/.test(Q.replace(/\\d\\s*-\\s*\\d/g,''))&&!out.some(function(o){return o.k==='pt'||o.k==='ham'||o.k==='th'})){var op=(Q.match(/\\d\\s*\\/\\s*\\d+\\s*([+\\-*:])\\s*\\d+\\s*\\//)||[])[1]||'';out.push({k:'ps',ds:ps,op:op})}
  /* phần trăm */
  m=Q.match(/(\\d+(?:[.,]\\d+)?)\\s*%/);if(m&&(Q.match(/%/g)||[]).length<=2&&/\\d\\s*%\\s*(?:của|số|tổng)|chiếm|(?:lãi suất|giảm giá|tăng giá)[^.]{0,20}\\d+(?:[.,]\\d+)?\\s*%|%\\s*=|\\d\\s*%\\s*$/.test(Q)){var p=so(m[1]);if(p>0&&p<=300){var nn=(Q.replace(m[0],'').match(/(\\d{1,3}(?:\\.\\d{3})+|\\d+)/)||[])[1];out.push({k:'pct',p:p,n:nn?so(nn):null})}}
  /* hình học */
  function lay(rx){var r=Q.match(rx);if(!r)return null;if(/hơn|kém|gấp|lần|tổng|chu vi|thêm|bớt|diện tích|thể tích|\\(/.test(r[0]))return null;var i=r.index+r[0].lastIndexOf(r[1]);var sau=Q.slice(i+r[1].length);if(/^\\s*\\//.test(sau))return null;var du=(sau.match(/^\\s*(km|dm|cm|mm|m)\\b/)||[])[1];lay.dv=lay.dv||{};lay.dv[rx.source.slice(0,12)]=du;if(/√\\s*$/.test(Q.slice(Math.max(0,i-3),i)))return null;return so(r[1])}
  var dv=(Q.match(/\\d\\s*(km|dm|cm|mm|m)\\b/)||[])[1]||'';
  var dai=lay(/(?:chiều )?dài[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),rong=lay(/(?:chiều )?rộng[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),cao=lay(/chiều cao[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),
      canh=lay(/cạnh[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),bk=lay(/bán kính[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),dk=lay(/đường kính[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),
      dl=lay(/đáy lớn[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),db=lay(/đáy (?:bé|nhỏ)[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),day=lay(/(?:độ dài )?đáy(?! lớn| bé| nhỏ)[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),
      c1=lay(/đường chéo[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/),c2=(function(){var r=Q.match(/đường chéo[^0-9]{0,20}\\d+(?:[.,]\\d+)?[^0-9]{1,40}?(\\d+(?:[.,]\\d+)?)/);return r?so(r[1]):null})();
  var H=null;
  if(/tứ diện đều/.test(lc)&&canh)H={loai:'tdien',a:canh};
  else if(/nón cụt/.test(lc)&&bk){var rs=(Q.match(/bán kính[^0-9]{0,30}\\d+(?:[.,]\\d+)?/g)||[]).map(function(x){return so(x.match(/(\\d+(?:[.,]\\d+)?)$/)[1])});H={loai:'noncut',r:Math.max.apply(null,rs),r2:rs.length>1?Math.min.apply(null,rs):rs[0]/2,h:cao||rs[0]}}
  else if(/nửa hình cầu|bán cầu/.test(lc)&&(bk||dk))H={loai:'bancau',r:bk||dk/2};
  else if(/lăng trụ/.test(lc)&&/lục giác đều/.test(lc)&&(canh||day))H={loai:'llg',a:canh||day,h:cao||2*(canh||day)};
  else if(/hình chóp/.test(lc)&&/tam giác đều/.test(lc)&&(canh||day))H={loai:'chop3',a:canh||day,h:cao||canh||day};
  else if(/hình hộp chữ nhật/.test(lc)&&dai&&rong)H={loai:'hop',a:dai,b:rong,c:cao||Math.min(dai,rong)};
  else if(/hình lập phương/.test(lc)&&canh)H={loai:'lp',a:canh};
  else if(/hình trụ/.test(lc)&&(bk||dk))H={loai:'tru',r:bk||dk/2,h:cao||(bk||dk/2)*2};
  else if(/hình nón/.test(lc)&&(bk||dk)){var rn=bk||dk/2,ls2=lay(/đường sinh[^0-9]{0,20}(\\d+(?:[.,]\\d+)?)/);H={loai:'non',r:rn,h:cao||(ls2&&ls2>rn?Math.sqrt(ls2*ls2-rn*rn):rn*2)}}
  else if(/hình cầu|mặt cầu|quả bóng/.test(lc)&&(bk||dk))H={loai:'cau',r:bk||dk/2};
  else if(/lăng trụ/.test(lc)&&/tam giác đều|đáy là tam giác đều/.test(lc)&&(canh||day))H={loai:'ltg',a:canh||day,h:cao||canh||day};
  else if(/hình chóp/.test(lc)&&/tứ giác đều/.test(lc)&&(canh||day))H={loai:'chop',a:canh||day,h:cao||canh||day};
  else if(/hình thang/.test(lc)&&dl&&db)H={loai:'thang',a:dl,b:db,h:cao||Math.round((dl+db)/3)};
  else if(/hình thoi/.test(lc)&&c1&&c2)H={loai:'thoi',a:c1,b:c2};
  else if(/hình bình hành/.test(lc)&&(day||dai)&&cao)H={loai:'bh',a:day||dai,h:cao};
  else if(/tam giác/.test(lc)&&day&&cao)H={loai:'tg',a:day,h:cao};
  else if(/hình tròn|đường tròn/.test(lc)&&(bk||dk))H={loai:'tron',r:bk||dk/2};
  else if(/hình vuông/.test(lc)&&canh&&!(/hình chữ nhật/.test(lc)&&dai&&rong))H={loai:'vuong',a:canh};
  else if(/(hình chữ nhật|mảnh vườn|thửa ruộng|sân|mảnh đất|tấm|khu đất|nền nhà|bức tường)/.test(lc)&&dai&&rong){var DV={km:100000,m:100,dm:10,cm:1,mm:.1},ud=Q.match(/dài[^0-9]{0,20}\\d+(?:[.,]\\d+)?\\s*(km|dm|cm|mm|m)\\b/),ur=Q.match(/rộng[^0-9]{0,20}\\d+(?:[.,]\\d+)?\\s*(km|dm|cm|mm|m)\\b/);if(ud&&ur&&ud[1]!==ur[1]){var nho=DV[ud[1]]<DV[ur[1]]?ud[1]:ur[1];H={loai:'cn',a:dai*DV[ud[1]]/DV[nho],b:rong*DV[ur[1]]/DV[nho],dvx:nho}}else H={loai:'cn',a:dai,b:rong}}
  if(H){out=out.filter(function(o){return o.k!=='ps'&&o.k!=='pct'});H.k='hinh';H.dv=H.dvx||dv;H.hoi=/thể tích/.test(lc)?'tt':/diện tích xung quanh/.test(lc)?'xq':/diện tích toàn phần/.test(lc)?'tp':/chu vi/.test(lc)?'cv':/diện tích/.test(lc)?'dt':'';out.push(H)}
  /* hoá học: phương trình phản ứng (cân bằng) */
  var pu=q.match(/([A-Z][A-Za-z0-9()]*(?:\\s*\\+\\s*\\d*\\s*[A-Z][A-Za-z0-9()]*)*)\\s*(→|->|=>|⟶|=)\\s*([A-Z][A-Za-z0-9()]*(?:\\s*\\+\\s*\\d*\\s*[A-Z][A-Za-z0-9()]*)*)/);
  if(pu&&(pu[2]!=='='||/\\+/.test(pu[1]+pu[3]))){var tr=pu[1].split('+').map(function(x){return x.trim()}),ph=pu[3].split('+').map(function(x){return x.trim()});
   if(tr.concat(ph).every(function(x){return phanTu(x)})&&/\\d|\\(/.test(pu[0])){out.push({k:'hh',tr:tr.map(function(x){return x.replace(/^\\d+/,'')}),ph:ph.map(function(x){return x.replace(/^\\d+/,'')})});return out}}
  /* thống kê: dãy số liệu */
  if(/số liệu|điểm (?:số|kiểm tra|thi)|nhiệt độ|chiều cao|cân nặng|trung bình|biểu đồ|thống kê|dãy (?:số|giá trị)|lượng mưa|doanh thu|sản lượng|số học sinh|tần số|trung vị|mốt/i.test(lc)){
   var ls=/năm|\\b(19|20)\\d\\d\\b/.test(Q)&&/\\b(19|20)\\d\\d\\b/.test(Q)?null:Q.match(/-?\\d+(?:,\\d+)?(?:\\s*(?:;|,\\s|\\s-\\s|\\s)\\s*-?\\d+(?:,\\d+)?){3,}/);if(ls){var arr=ls[0].split(/\\s*;\\s*|,\\s+|\\s+-\\s+|\\s+/).map(so).filter(function(v){return v!=null});if(arr.length>=4&&arr.length<=40){out.push({k:'tk',ds:arr});return out}}}
  /* biểu thức đa thức (cộng, trừ, nhân đa thức – không có dấu =) */
  var TAI=Q.match(/biểu thức\\s+(.+?)\\s+(?:tại|với|khi)\\s+x\\s*=\\s*(-?\\d+(?:[.,]\\d+)?)/);if(TAI&&!out.length){var te=TAI[1].replace(/^[A-Z]\\s*=\\s*/,'').trim();if(bt3(te)&&!bt3(te).ps.length){out.push({k:'ct',ten:'Giá trị biểu thức',kq:'E',ex:te,bien:[['x','x',so(TAI[2])]],dv:''});return out}}if(!out.length&&!/[=<>≤≥]/.test(Q)&&!PHANTHUC&&!/chia[^.]*\\scho\\s|thoả mãn|thỏa mãn|viết đa thức/i.test(Q)&&!/[a-wyz]\\s*\\^|\\dy|xy|yx/.test(Q)){var cands=Q.match(/[0-9x+\\-*/^().,\\s]*x[0-9x+\\-*/^().,\\s]*/g)||[],best='';cands.forEach(function(c){c=c.trim().replace(/^[,.\\s]+|[,.\\s]+$/g,'');if(/[+\\-*/^]/.test(c)&&/x.*[+\\-*(].*\\d|\\d.*[+\\-*)].*x|\\d\\s*x\\s*\\(|x\\s*\\^/.test(c)&&c.length>best.length)best=c});
   if(best&&/x/.test(best)&&/\\d/.test(best)){var bb=bt3(best);if(bb&&!bb.ps.length){var nh=[],dep=0,cur='',sg='+';for(var ci=0;ci<best.length;ci++){var ch=best[ci];if(ch==='(')dep++;if(ch===')')dep--;if(dep===0&&(ch==='+'||ch==='-')&&cur.trim()){nh.push({s:sg,ex:cur.trim()});cur='';sg=ch;continue}if(dep===0&&(ch==='+'||ch==='-')&&!cur.trim()){sg=ch==='-'?(sg==='-'?'+':'-'):sg;continue}cur+=ch}if(cur.trim())nh.push({s:sg,ex:cur.trim()});
    out.push({k:'dt',ex:best,nhom:nh});return out}}}
  /* công thức vật lí / KHTN / tổng quát */
  var LIB=[[/khối lượng riêng/,'Khối lượng riêng','D','m/V',[['m','kg','Khối lượng m (kg)'],['V','m³|m3|m\\\\^3','Thể tích V (m³)']],'kg/m³'],
   [/áp suất chất lỏng|độ sâu/,'Áp suất chất lỏng','p','d*h',[['d','N/m³|N/m3|N/m\\\\^3','Trọng lượng riêng d (N/m³)'],['h','m','Độ sâu h (m)']],'Pa'],
   [/áp suất/,'Áp suất','p','F/S',[['F','N','Áp lực F (N)'],['S','m²|m2|m\\\\^2','Diện tích bị ép S (m²)']],'Pa'],
   [/lực đẩy (?:ác|ac)/,'Lực đẩy Ác-si-mét','FA','d*V',[['d','N/m³|N/m3|N/m\\\\^3','Trọng lượng riêng chất lỏng d (N/m³)'],['V','m³|m3|m\\\\^3','Thể tích phần chìm V (m³)']],'N'],
   [/công suất điện|công suất của (?:bóng|dụng cụ|thiết bị)/,'Công suất điện','P','U*I',[['U','V(?![a-zà-ỹ])','Hiệu điện thế U (V)'],['I','A(?![a-zà-ỹ])','Cường độ dòng điện I (A)']],'W'],
   [/công suất/,'Công suất','P','A/t',[['A','J','Công A (J)'],['t','s|giây','Thời gian t (s)']],'W'],
   [/công cơ học|thực hiện (?:một )?công|công của lực/,'Công cơ học','A','F*s',[['F','N','Lực F (N)'],['s','m','Quãng đường s (m)']],'J'],
   [/nhiệt lượng/,'Nhiệt lượng','Q','m*c*t',[['m','kg','Khối lượng m (kg)'],['c','J/kg','Nhiệt dung riêng c (J/kg.K)'],['t','°C|độ','Độ tăng nhiệt độ Δt (°C)']],'J'],
   [/định luật ôm|điện trở|cường độ dòng điện/,'Định luật Ôm','I','U/R',[['U','V(?![a-zà-ỹ])','Hiệu điện thế U (V)'],['R','Ω|ôm','Điện trở R (Ω)']],'A'],
   [/trọng lượng/,'Trọng lượng','P','10*m',[['m','kg','Khối lượng m (kg)']],'N'],
   [/số mol|khối lượng mol/,'Số mol','n','m/M',[['m','g(?![a-zà-ỹ/])','Khối lượng m (g)'],['M','g/mol','Khối lượng mol M (g/mol)']],'mol'],
   [/nồng độ phần trăm/,'Nồng độ phần trăm','C','mct/mdd*100',[['mct','g(?![a-zà-ỹ/])','Khối lượng chất tan (g)'],['mdd','g(?![a-zà-ỹ/])','Khối lượng dung dịch (g)']],'%'],
   [/điện năng/,'Điện năng tiêu thụ','A','P*t',[['P','W','Công suất P (W)'],['t','h|giờ','Thời gian t (h)']],'Wh']];
  if(!out.some(function(o){return o.k==='cd'||o.k==='ham'||o.k==='hpt'})){for(var li=0;li<LIB.length;li++){var L=LIB[li];if(!L[0].test(lc))continue;var used=[],vals={};
    L[4].forEach(function(v){var rx=new RegExp('(\\\\d+(?:[.,]\\\\d+)?)\\\\s*(?:'+v[1]+')','g'),mm,got=null;while((mm=rx.exec(Q))){if(used.indexOf(mm.index)<0){used.push(mm.index);got=so(mm[1]);break}}if(got!=null)vals[v[0]]=got});var dt=Q.match(/từ\\s*(-?\\d+(?:[.,]\\d+)?)\\s*°?\\s*C?\\s*(?:lên|đến|tới|xuống)\\s*(-?\\d+(?:[.,]\\d+)?)\\s*°?\\s*C/);if(dt&&L[2]==='Q')vals.t=Math.abs(so(dt[2])-so(dt[1]));
    if(L[4].some(function(v){return vals[v[0]]==null}))continue;out.push({k:'ct',ten:L[1],kq:L[2],ex:L[3],bien:L[4].map(function(v){return [v[0],v[2],vals[v[0]]]}),dv:L[5]});break}}
  /* công thức tổng quát dạng  S = a × b  (gõ trực tiếp) */
  if(!out.length){var gm=Q.match(/(?:^|[\\s:;,(])([A-Za-zΔ][A-Za-z0-9_]{0,3})\\s*=\\s*([A-Za-z0-9_+\\-*/:^().,\\s√]+?)(?=$|[;?]|\\s(?:và|với|khi|biết)\\s)/);
   if(gm&&!/^[xy]$/.test(gm[1])&&/[+\\-*/^√()]/.test(gm[2])&&!/[a-zA-Z]\\s*\\^|[a-zA-Z]{2}/.test(gm[2].replace(/sqrt|sin|cos|tan/g,''))){var rhs=gm[2].trim().replace(/[.,]$/,''),vars=(rhs.match(/[A-Za-z][A-Za-z0-9_]*/g)||[]).filter(function(v,i,a){return a.indexOf(v)===i&&!/^(sqrt|Math|pow|pi|PI)$/.test(v)});
    if(vars.length&&vars.length<=5&&!vars.some(function(v){return /^[xy]$/.test(v)})){var vv={};vars.forEach(function(v){var mm=Q.match(new RegExp('(?:^|[^A-Za-z0-9_])'+v+'\\\\s*=\\\\s*(-?\\\\d+(?:[.,]\\\\d+)?)'));if(mm)vv[v]=so(mm[1])});
     out.push({k:'ct',ten:'Khám phá công thức',kq:gm[1],ex:rhs,bien:vars.map(function(v){return [v,v,vv[v]]}),dv:''})}}}
  /* phép tính số (khi chưa có mô hình nào) */
  if(!out.length&&!/(\\d|\\))\\s*[a-zA-Z](?![a-zà-ỹA-Z])|[a-zA-Z]\\s*[\\^²³]/.test(Q)){m=Q.match(/(?:^|[^\\d.,])(\\d{1,3}(?:[. ]\\d{3})+|\\d+(?:,\\d+)?)\\s*([+\\-*:])\\s*(\\d{1,3}(?:[. ]\\d{3})+|\\d+(?:,\\d+)?)(?![\\d,])/);
   var nop=(Q.match(/\\d\\s*[+\\-*:]\\s*(?=\\d)/g)||[]).length;if(m&&nop===1&&!/\\d\\s*\\/\\s*\\d/.test(Q)&&!/(^|[^a-zà-ỹA-Z])x([^a-zà-ỹA-Z]|$)/.test(Q)&&!/\\d\\s*\\?|\\?\\s*\\d|…|\\.\\.\\.|điền dấu|quan sát hình|như hình|phím|máy tính cầm tay/i.test(Q)&&!(m[2]===':'&&/\\d:\\s/.test(m[0]))&&!/\\([^)]*\\d\\s*[+\\-*:]\\s*\\d[^)]*\\)/.test(Q)&&!/tỉ lệ[^0-9]{0,4}$/i.test(Q.slice(0,m.index+m[0].indexOf(m[1])))){var a=so(m[1]),c=so(m[3]),o=m[2];if(a!=null&&c!=null&&Number.isInteger(a)&&Number.isInteger(c)&&a<=100000&&c<=100000&&!(o===':'&&c===0))out.push({k:'tinh',a:a,o:o,b:c})}}
  return out}
 return {nhanDien:nhanDien,bieuThuc:bieuThuc,bt2:bt2,bt3:bt3,so:so,phanTu:phanTu}})()`;
 const ND=new Function('return '+CORE)();
 window.tlgvMayVe={nhanDien:ND.nhanDien};
 const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const fmt=v=>{if(v==null||!isFinite(v))return '–';const r=Math.round(v*1000)/1000;return String(r).replace('.',',')};
 const TEN={dt:'🧩 Thu gọn đa thức',hamn:'📈 Đồ thị nhiều hàm / tham số',ct:'🧮 Công thức',tk:'📊 Biểu đồ số liệu',hh:'⚗️ Phương trình hoá học',dh:'✏️ Dựng hình',hpt:'📊 Hệ phương trình',cd:'🚗 Chuyển động',th:'📏 Sơ đồ đoạn thẳng',ham:'📈 Đồ thị hàm số',diem:'📍 Điểm trên mặt phẳng toạ độ',pt:'⚖️ Phương trình / tìm x',ps:'🍰 Mô hình phân số',pct:'💯 Mô hình phần trăm',hinh:'📐 Hình vẽ',tinh:'🔢 Mô hình phép tính'};
 /* ================= VẼ ================= */
 const C={bg:'#0b2233',grid:'rgba(255,255,255,.08)',axis:'rgba(255,255,255,.55)',ink:'#e8f1f8',mint:'#5eead4',gold:'#fbbf24',pink:'#f472b6',sky:'#60a5fa',red:'#f87171',mute:'#94a3b8'};
 function nen(g,W,H){g.fillStyle=C.bg;g.fillRect(0,0,W,H)}
 function chu(g,t,x,y,c=C.ink,z=18,al='center',w=600){g.font='600 '+z+'px Inter,Segoe UI,Arial';g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y)}
 function heTruc(g,W,H,v){const X=x=>(x-v.x0)/(v.x1-v.x0)*W,Y=y=>H-(y-v.y0)/(v.y1-v.y0)*H;
  const st=(a,b)=>{const r=(b-a)/10,p=Math.pow(10,Math.floor(Math.log10(r))),m=r/p;return (m<1.5?1:m<3.5?2:m<7.5?5:10)*p};
  const sx=st(v.x0,v.x1),sy=st(v.y0,v.y1);g.lineWidth=1;g.strokeStyle=C.grid;
  for(let x=Math.ceil(v.x0/sx)*sx;x<=v.x1;x+=sx){g.beginPath();g.moveTo(X(x),0);g.lineTo(X(x),H);g.stroke()}
  for(let y=Math.ceil(v.y0/sy)*sy;y<=v.y1;y+=sy){g.beginPath();g.moveTo(0,Y(y));g.lineTo(W,Y(y));g.stroke()}
  g.strokeStyle=C.axis;g.lineWidth=1.6;g.beginPath();g.moveTo(0,Y(0));g.lineTo(W,Y(0));g.moveTo(X(0),0);g.lineTo(X(0),H);g.stroke();
  for(let x=Math.ceil(v.x0/sx)*sx;x<=v.x1;x+=sx)if(Math.abs(x)>1e-9)chu(g,fmt(x),X(x),Math.min(H-10,Math.max(10,Y(0)+14)),C.mute,12);
  for(let y=Math.ceil(v.y0/sy)*sy;y<=v.y1;y+=sy)if(Math.abs(y)>1e-9)chu(g,fmt(y),Math.min(W-14,Math.max(14,X(0)-16)),Y(y),C.mute,12);
  chu(g,'x',W-10,Y(0)-12,C.ink,15);chu(g,'y',X(0)+12,12,C.ink,15);chu(g,'O',X(0)-10,Y(0)+12,C.mute,12);return {X,Y}}
 function duong(g,f,v,T,c,w=3){g.strokeStyle=c;g.lineWidth=w;g.beginPath();let on=false;const n=600;for(let i=0;i<=n;i++){const x=v.x0+(v.x1-v.x0)*i/n,y=f(x);if(!isFinite(y)||Math.abs(y)>1e6){on=false;continue}const px=T.X(x),py=T.Y(y);if(py<-2000||py>4000){on=false;continue}on?g.lineTo(px,py):g.moveTo(px,py);on=true}g.stroke()}
 function diem(g,T,x,y,c,ten){g.fillStyle=c;g.beginPath();g.arc(T.X(x),T.Y(y),6,0,7);g.fill();if(ten)chu(g,ten,T.X(x)+10,T.Y(y)-14,c,15,'left')}
 /* ---- dựng mô hình theo loại: trả về {ctrl:[...], ve(g,W,H,s), kq(s)} ---- */
 function dung(sp){
  if(sp.k==='ham'){const b=ND.bieuThuc(sp.ex);let e=b.e;const lin=e.match(/^(-?\d*\.?\d*)\*?x([+\-]\d+\.?\d*)?$/),qd=e.match(/^(-?\d*\.?\d*)\*?Math\.pow\(x,2\)([+\-]\d*\.?\d*\*?x)?([+\-]\d+\.?\d*)?$/);
   let ctrl=[],F;
   if(lin){const a0=lin[1]===''?1:lin[1]==='-'?-1:+lin[1],b0=+(lin[2]||0);ctrl=[{id:'a',ten:'Hệ số a',min:-10,max:10,step:.5,val:a0},{id:'b',ten:'Hệ số b',min:-20,max:20,step:1,val:b0}];F=s=>x=>s.a*x+s.b}
   else if(qd&&!qd[2]){const a0=qd[1]===''?1:qd[1]==='-'?-1:+qd[1],c0=+(qd[3]||0);ctrl=[{id:'a',ten:'Hệ số a',min:-5,max:5,step:.25,val:a0},{id:'c',ten:'Số hạng c',min:-10,max:10,step:1,val:c0}];F=s=>x=>s.a*x*x+s.c}
   else F=()=>b.f;
   ctrl.push({id:'zm',ten:'Thu phóng',min:2,max:40,step:1,val:8},{id:'tx',ten:'Dò điểm x =',min:-10,max:10,step:.5,val:1});
   const hs=a=>a===1?'':a===-1?'−':fmt(a).replace('-','−'),dd=v=>v===0?'':v<0?' − '+fmt(-v):' + '+fmt(v),ten=s=>lin?`y = ${s.a===0?'':hs(s.a)+'x'}${s.a===0?fmt(s.b):dd(s.b)}`:qd&&!qd[2]?`y = ${s.a===0?'':hs(s.a)+'x²'}${s.a===0?fmt(s.c):dd(s.c)}`:'y = '+sp.ex;
   return {ctrl,ve(g,W,H,s){nen(g,W,H);const z=s.zm,v={x0:-z,x1:z,y0:-z*H/W,y1:z*H/W};const T=heTruc(g,W,H,v),f=F(s);duong(g,f,v,T,C.mint,3.2);
     (sp.pts||[]).forEach(p=>diem(g,T,p[1],p[2],Math.abs(f(p[1])-p[2])<1e-6?C.gold:C.red,p[0]+'('+fmt(p[1])+'; '+fmt(p[2])+')'));
     const yx=f(s.tx);if(isFinite(yx)){g.setLineDash([5,5]);g.strokeStyle=C.gold;g.lineWidth=1.4;g.beginPath();g.moveTo(T.X(s.tx),T.Y(0));g.lineTo(T.X(s.tx),T.Y(yx));g.lineTo(T.X(0),T.Y(yx));g.stroke();g.setLineDash([]);diem(g,T,s.tx,yx,C.gold,(sp.pts||[]).some(p=>Math.abs(p[1]-s.tx)<1e-9&&Math.abs(p[2]-yx)<1e-9)?'':'('+fmt(s.tx)+'; '+fmt(yx)+')')}
     chu(g,ten(s),16,24,C.mint,20,'left')},
    kq(s){const f=F(s);let t=ten(s)+'. ';if(lin){t+=`Cắt trục tung tại (0; ${fmt(s.b)})`+(s.a?`, cắt trục hoành tại (${fmt(-s.b/s.a)}; 0)`:'')+`. Hệ số góc a = ${fmt(s.a)}: ${s.a>0?'đồ thị đi lên (hàm đồng biến)':s.a<0?'đồ thị đi xuống (hàm nghịch biến)':'đường thẳng song song trục hoành'}.`}
     else if(qd&&!qd[2])t+=`Parabol đỉnh (0; ${fmt(s.c)}), ${s.a>0?'bề lõm quay lên':'bề lõm quay xuống'}; trục đối xứng là trục tung.`;
     (sp.pts||[]).forEach(p=>{t+=` Điểm ${p[0]}(${fmt(p[1])}; ${fmt(p[2])}) ${Math.abs(f(p[1])-p[2])<1e-6?'THUỘC':'KHÔNG thuộc'} đồ thị (vì f(${fmt(p[1])}) = ${fmt(f(p[1]))}).`});return t}}}
  if(sp.k==='diem')return {ctrl:[{id:'zm',ten:'Thu phóng',min:2,max:30,step:1,val:Math.max(4,Math.ceil(Math.max(...sp.pts.map(p=>Math.max(Math.abs(p[1]),Math.abs(p[2]))))+1))}],
   ve(g,W,H,s){nen(g,W,H);const z=s.zm,v={x0:-z,x1:z,y0:-z*H/W,y1:z*H/W};const T=heTruc(g,W,H,v);
    if(sp.pts.length>=3){g.strokeStyle=C.sky;g.lineWidth=2;g.beginPath();sp.pts.forEach((p,i)=>i?g.lineTo(T.X(p[1]),T.Y(p[2])):g.moveTo(T.X(p[1]),T.Y(p[2])));g.closePath();g.stroke()}
    sp.pts.forEach((p,i)=>{g.setLineDash([4,4]);g.strokeStyle='rgba(251,191,36,.6)';g.lineWidth=1;g.beginPath();g.moveTo(T.X(p[1]),T.Y(0));g.lineTo(T.X(p[1]),T.Y(p[2]));g.lineTo(T.X(0),T.Y(p[2]));g.stroke();g.setLineDash([]);diem(g,T,p[1],p[2],[C.gold,C.mint,C.pink,C.sky][i%4],p[0]+'('+fmt(p[1])+'; '+fmt(p[2])+')')})},
   kq(){return 'Hoành độ đọc trên trục Ox (ngang), tung độ đọc trên trục Oy (dọc). '+sp.pts.map(p=>p[0]+' nằm ở góc phần tư '+(p[1]>0&&p[2]>0?'I':p[1]<0&&p[2]>0?'II':p[1]<0&&p[2]<0?'III':p[1]>0&&p[2]<0?'IV':'– (trên trục)')).join('; ')+'.'}};
  if(sp.k==='pt'){const dep2=t=>t.replace(/\^2/g,'²').replace(/\^3/g,'³').replace(/\*/g,'×').replace(/\//g,':');sp=Object.assign({},sp,{L:dep2(sp.L),R:dep2(sp.R),L0:sp.L,R0:sp.R});const bl=ND.bieuThuc(sp.L0.includes('x')?sp.L0:'0*x+'+sp.L0),br=ND.bieuThuc(sp.R0.includes('x')?sp.R0:'0*x+'+sp.R0);
   const fl=bl.f,fr=br.f,g0=fl(0)-fr(0),g1=fl(1)-fr(1),lin=Math.abs((fl(2)-fr(2))-2*g1+g0)<1e-9&&Math.abs(g1-g0)>1e-12,nghiem=lin?-g0/(g1-g0):null;
   if(!lin){/* v15.9.241: phương trình bậc hai / bậc cao → đồ thị y = vế trái − vế phải, nghiệm là giao với trục hoành */
    const F=x=>fl(x)-fr(x),c0=F(0),bq=(F(1)-F(-1))/2,aq=(F(1)+F(-1))/2-c0,bac2=Math.abs(aq)>1e-12&&Math.abs(F(2)-(4*aq+2*bq+c0))<1e-7&&Math.abs(F(-3)-(9*aq-3*bq+c0))<1e-7;
    const ng=[];for(let x=-60;x<60;x+=.05){const a=F(x),b=F(x+.05);if(!isFinite(a)||!isFinite(b))continue;if(Math.abs(a)<1e-12){if(!ng.some(r=>Math.abs(r-x)<1e-6))ng.push(x);continue}if(a*b<0){let lo=x,hi=x+.05;for(let k=0;k<60;k++){const m=(lo+hi)/2;F(lo)*F(m)<=0?hi=m:lo=m}ng.push((lo+hi)/2)}}
    const De=bq*bq-4*aq*c0,big=Math.max(4,...ng.map(Math.abs))+2;
    return {ctrl:[{id:'zm',ten:'Thu phóng',min:2,max:40,step:1,val:Math.min(40,Math.ceil(big))},{id:'tx',ten:'Thử x =',min:-Math.ceil(big),max:Math.ceil(big),step:.1,val:0}],
     ve(g,W,H,s){nen(g,W,H);const z=s.zm,v={x0:-z,x1:z,y0:-z*H/W,y1:z*H/W},T=heTruc(g,W,H,v);duong(g,F,v,T,C.mint,3.2);const y=F(s.tx);
      if(isFinite(y)){g.setLineDash([5,5]);g.strokeStyle=C.gold;g.lineWidth=1.4;g.beginPath();g.moveTo(T.X(s.tx),T.Y(0));g.lineTo(T.X(s.tx),T.Y(y));g.stroke();g.setLineDash([]);diem(g,T,s.tx,y,C.gold,'')}
      if(s.__kq)ng.forEach((r,i)=>diem(g,T,r,0,C.pink,'x'+(ng.length>1?i+1:'')+' = '+fmt(Math.round(r*1000)/1000)));
      chu(g,sp.L+' = '+sp.R,16,24,C.mint,20,'left');chu(g,'Đồ thị y = '+(sp.R0.trim()==='0'?sp.L:'('+sp.L+') − ('+sp.R+')')+' – nghiệm là chỗ đồ thị cắt trục hoành',16,50,C.mute,14,'left');
      chu(g,'Thử x = '+fmt(s.tx)+' → vế trái − vế phải = '+fmt(Math.round(y*1000)/1000)+(Math.abs(y)<1e-6?'  ✔ là nghiệm':''),W/2,H-22,Math.abs(y)<1e-6?C.mint:C.gold,17)},
     kq(){let t='';if(bac2){t+=`Phương trình bậc hai: a = ${fmt(aq)}, b = ${fmt(bq)}, c = ${fmt(c0)}. Δ = b² − 4ac = ${bq<0?'('+fmt(bq)+')':fmt(bq)}² − 4 × ${aq<0?'('+fmt(aq)+')':fmt(aq)} × ${c0<0?'('+fmt(c0)+')':fmt(c0)} = ${fmt(De)}. `;
       t+=De<0?'Δ < 0 ⇒ phương trình vô nghiệm.':De===0?`Δ = 0 ⇒ nghiệm kép x = −b : (2a) = ${fmt(-bq/(2*aq))}.`:`Δ > 0 ⇒ hai nghiệm x = (−b ± √Δ) : (2a): x₁ = ${fmt(Math.round((-bq+Math.sqrt(De))/(2*aq)*1000)/1000)}, x₂ = ${fmt(Math.round((-bq-Math.sqrt(De))/(2*aq)*1000)/1000)}${Number.isInteger(Math.sqrt(De))?'':' (√Δ = √'+fmt(De)+')'}.`}
      else t+=ng.length?'Nghiệm (đọc trên đồ thị): '+ng.map(r=>fmt(Math.round(r*1000)/1000)).join('; ')+'.':'Không thấy giao điểm với trục hoành trong khoảng đang xét ⇒ có thể vô nghiệm.';return t}}}
   return {ctrl:[{id:'tx',ten:'Thử x =',min:Math.floor(Math.min(-10,(nghiem||0)-15)),max:Math.ceil(Math.max(10,(nghiem||0)+15)),step:Math.abs(nghiem||0)>40?1:.5,val:0}],
    ve(g,W,H,s){nen(g,W,H);const a=fl(s.tx),b=fr(s.tx),lech=a-b;
     /* cái cân: hai đĩa = hai vế */
     const cx=W/2,cy=H*.42,ang=Math.max(-.35,Math.min(.35,Math.atan(lech/(Math.abs(a)+Math.abs(b)+1))*1.4));
     g.save();g.translate(cx,cy);g.fillStyle='#64748b';g.beginPath();g.moveTo(-26,H*.38);g.lineTo(26,H*.38);g.lineTo(0,0);g.fill();g.rotate(ang);g.strokeStyle=C.ink;g.lineWidth=6;g.beginPath();g.moveTo(-W*.32,0);g.lineTo(W*.32,0);g.stroke();
     [[-W*.32,a,sp.L,C.mint],[W*.32,b,sp.R,C.gold]].forEach(([x,val,lab,c])=>{g.save();g.translate(x,0);g.rotate(-ang);g.strokeStyle=C.mute;g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(-60,70);g.moveTo(0,0);g.lineTo(60,70);g.stroke();
      g.fillStyle=c;g.beginPath();g.ellipse(0,74,80,12,0,0,7);g.fill();chu(g,lab,0,110,c,20);chu(g,'= '+fmt(val),0,140,C.ink,22);g.restore()});g.restore();
     chu(g,'Thử x = '+fmt(s.tx),W/2,30,C.ink,22);chu(g,Math.abs(lech)<1e-9?'⚖️ Hai vế BẰNG NHAU – x = '+fmt(s.tx)+' là nghiệm!':(lech>0?'Vế trái lớn hơn vế phải '+fmt(lech):'Vế trái nhỏ hơn vế phải '+fmt(-lech))+' → thử giá trị khác',W/2,H-26,Math.abs(lech)<1e-9?C.mint:C.gold,19)},
    kq(){return nghiem==null?'Kéo thanh "Thử x" để tìm giá trị làm hai vế bằng nhau.':`Hai vế bằng nhau khi x = ${fmt(nghiem)}. Thử lại: ${sp.L} = ${fmt(fl(nghiem))} và ${sp.R} = ${fmt(fr(nghiem))}.`}}}
  if(sp.k==='ps'){const ds=sp.ds;const lcm=(a,b)=>{const g=(x,y)=>y?g(y,x%y):x;return a/g(a,b)*b},M=ds.reduce((m,[,b])=>lcm(m,b),1);
   return {ctrl:[{id:'qd',ten:'Quy đồng mẫu số (0 = tắt, 1 = bật)',min:0,max:1,step:1,val:0},{id:'kieu',ten:'Kiểu mô hình (0 = thanh, 1 = hình tròn)',min:0,max:1,step:1,val:0}],
    ve(g,W,H,s){nen(g,W,H);const n=ds.length,cols=[C.mint,C.gold,C.pink,C.sky];
     ds.forEach(([t,m],i)=>{const k=s.qd&&M<=60?M/m:1,T=t*k,Mm=m*k,c=cols[i%4];const nguyen=Math.ceil(t/m)||1;
      if(s.kieu){const r=Math.min(W/(n*2.6*nguyen),H*.3),y=H*.45;for(let w=0;w<nguyen;w++){const cx=W*(i+.5)/n-(nguyen-1)*r*1.15+w*r*2.3;for(let j=0;j<Mm;j++){const a0=-Math.PI/2+j*2*Math.PI/Mm,a1=a0+2*Math.PI/Mm,on=w*Mm+j<T;g.beginPath();g.moveTo(cx,y);g.arc(cx,y,r,a0,a1);g.closePath();g.fillStyle=on?c:'#173a52';g.fill();g.strokeStyle=C.bg;g.lineWidth=2;g.stroke()}}
       chu(g,t+'/'+m+(k>1?'  =  '+T+'/'+Mm:''),W*(i+.5)/n,y+r+34,c,22)}
      else{const bw=W*.8,x0=W*.1,h=Math.min(46,H/(n*2.4)),y=40+i*(h+52);for(let w=0;w<nguyen;w++){const yy=y+w*(h+8);for(let j=0;j<Mm;j++){const on=w*Mm+j<T;g.fillStyle=on?c:'#173a52';g.fillRect(x0+j*bw/Mm+1,yy,bw/Mm-2,h)}}
       chu(g,t+'/'+m+(k>1?' = '+T+'/'+Mm:''),x0,y-14,c,20,'left');chu(g,'1 đơn vị',x0+bw,y-14,C.mute,13,'right')}});
     if(s.qd&&M>60)chu(g,'Mẫu số chung quá lớn để vẽ – hãy quy đồng trên giấy.',W/2,H-20,C.gold,16)},
    kq(){const v=ds.map(([t,m])=>t/m);let r='Giá trị: '+ds.map(([t,m],i)=>t+'/'+m+' ≈ '+fmt(v[i])).join('; ')+'. Mẫu số chung nhỏ nhất: '+M+'.';
     if(ds.length===2){const [a,b]=ds,A=a[0]*M/a[1],B=b[0]*M/b[1];r+=` Quy đồng: ${A}/${M} và ${B}/${M}.`;if(sp.op==='+')r+=` Tổng = ${A+B}/${M}.`;else if(sp.op==='-')r+=` Hiệu = ${A-B}/${M}.`;else r+=` So sánh: ${a[0]}/${a[1]} ${A>B?'>':A<B?'<':'='} ${b[0]}/${b[1]}.`}return r}}}
  if(sp.k==='pct')return {ctrl:[{id:'p',ten:'Phần trăm (%)',min:0,max:100,step:1,val:Math.min(100,sp.p)}],
   ve(g,W,H,s){nen(g,W,H);const sz=Math.min(W*.5,H*.82)/10,x0=W*.06,y0=(H-sz*10)/2;for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;g.fillStyle=i<s.p?C.mint:'#173a52';g.fillRect(x0+c*sz+1,y0+r*sz+1,sz-2,sz-2)}
    chu(g,fmt(s.p)+'% = '+fmt(s.p)+'/100',x0+sz*10+30,H*.35,C.mint,26,'left');if(sp.n!=null)chu(g,fmt(s.p)+'% của '+fmt(sp.n),x0+sz*10+30,H*.5,C.ink,22,'left');chu(g,'Mỗi ô = 1%',x0+sz*10+30,H*.65,C.mute,16,'left')},
   kq(s){return sp.n!=null?`${fmt(s.p)}% của ${fmt(sp.n)} = ${fmt(sp.n)} × ${fmt(s.p)} : 100 = ${fmt(sp.n*s.p/100)}.`:`${fmt(s.p)}% nghĩa là ${fmt(s.p)} phần trong 100 phần bằng nhau.`}};
  if(sp.k==='tinh'){const {a,o,b}=sp,kqv=o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:a/b;
   return {ctrl:[{id:'buoc',ten:'Bước minh hoạ',min:0,max:2,step:1,val:0}],
    ve(g,W,H,s){nen(g,W,H);const sym={'+':'+','-':'−','*':'×',':':':'}[o];chu(g,fmt(a)+' '+sym+' '+fmt(b)+' = '+(s.buoc>=2?fmt(Math.round(kqv*1000)/1000):'?'),W/2,30,C.ink,26);
     if((o==='+'||o==='-')&&Math.max(a,b,Math.abs(kqv))<=100){/* tia số */const mx=Math.max(a,b,kqv,10),x0=40,x1=W-40,Xp=v=>x0+(x1-x0)*v/mx,y=H*.62;g.strokeStyle=C.ink;g.lineWidth=2;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();
      const st=mx<=20?1:mx<=50?5:10;for(let v=0;v<=mx;v+=st){g.beginPath();g.moveTo(Xp(v),y-7);g.lineTo(Xp(v),y+7);g.stroke();chu(g,String(v),Xp(v),y+22,C.mute,13)}
      diem(g,{X:Xp,Y:()=>y},a,0,C.mint,'');chu(g,fmt(a),Xp(a),y-24,C.mint,16);
      if(s.buoc>=1){const d=o==='+'?b:-b,n=Math.min(Math.abs(d),20),step=d/n;for(let k=0;k<n;k++){const u=a+step*k,v=u+step;g.strokeStyle=C.gold;g.lineWidth=2;g.beginPath();const mxp=(Xp(u)+Xp(v))/2,r=Math.abs(Xp(v)-Xp(u))/2;g.arc(mxp,y,r,Math.PI,0,step<0);g.stroke()}chu(g,(o==='+'?'nhảy thêm ':'lùi lại ')+fmt(b),(Xp(a)+Xp(kqv))/2,y-70,C.gold,17)}
      if(s.buoc>=2)diem(g,{X:Xp,Y:()=>y},kqv,0,C.pink,'')}
     else if(o==='*'&&a<=12&&b<=12){/* mảng a hàng × b cột */const sz=Math.min((W-80)/b,(H-110)/a,44),x0=(W-sz*b)/2,y0=70;for(let r=0;r<a;r++)for(let c=0;c<b;c++){const on=s.buoc>=1||r===0;g.fillStyle=on?(r%2?C.mint:C.sky):'#173a52';g.beginPath();g.arc(x0+c*sz+sz/2,y0+r*sz+sz/2,sz*.38,0,7);g.fill()}
      chu(g,fmt(a)+' hàng, mỗi hàng '+fmt(b)+' chấm',W/2,H-18,C.mute,16)}
     else if(o===':'&&a<=60&&b<=10&&b>0){/* chia đều thành b nhóm */const q=Math.floor(a/b),du=a%b,cw=(W-40)/b;for(let k=0;k<b;k++){g.strokeStyle=C.mute;g.lineWidth=2;g.strokeRect(20+k*cw+4,70,cw-8,H-130);chu(g,'Nhóm '+(k+1),20+k*cw+cw/2,H-44,C.mute,13)}
      for(let i=0;i<a;i++){const grp=s.buoc>=1?(i<q*b?i%b:-1):-1,idx=s.buoc>=1?Math.floor(i/b):i;let x,y;if(grp>=0){x=20+grp*cw+cw/2+((idx%3)-1)*16;y=95+Math.floor(idx/3)*18}else{x=40+(i%30)*((W-80)/30);y=s.buoc>=1?H-70:H*.5+Math.floor(i/30)*18}g.fillStyle=grp>=0?C.mint:C.gold;g.beginPath();g.arc(x,y,6,0,7);g.fill()}
      if(s.buoc>=1&&du)chu(g,'Dư '+du,W-60,H-70,C.gold,16)}
     else{/* số lớn: khối trăm – chục – đơn vị */const hang=v=>{const t=Math.floor(v/1000),h=Math.floor(v%1000/100),c=Math.floor(v%100/10),d=Math.round(v%10);return [t,h,c,d]};
      [[a,C.mint,H*.3],[b,C.gold,H*.55]].forEach(([v,c,y])=>{const p=hang(v);let x=40;chu(g,fmt(v),20,y,c,18,'left');x=140;
       ['nghìn','trăm','chục','đơn vị'].forEach((tn,i)=>{chu(g,p[i]+' '+tn,x,y,c,17,'left');x+=(W-160)/4})});chu(g,'Đặt tính: thẳng cột nghìn – trăm – chục – đơn vị, tính từ phải sang trái.',W/2,H*.8,C.mute,15)}},
    kq(){return `${fmt(a)} ${{'+':'+','-':'−','*':'×',':':':'}[o]} ${fmt(b)} = ${o===':'&&a%b?Math.floor(a/b)+' (dư '+(a%b)+')':fmt(Math.round(kqv*1000)/1000)}.`}}}
  if(sp.k==='hinh'){const d=sp.dv?' '+sp.dv:'',d2=sp.dv?' '+sp.dv+'²':'',d3=sp.dv?' '+sp.dv+'³':'';
   if(K3.includes(sp.loai))return taoKhoi(sp);
   if(false){const A=sp.a,B=sp.loai==='lp'?sp.a:sp.b,Cc=sp.loai==='lp'?sp.a:sp.c;
    return {ctrl:[{id:'xoay',ten:'Xoay',min:0,max:360,step:5,val:35},{id:'ng',ten:'Góc nhìn',min:5,max:80,step:5,val:25},{id:'mo',ten:'Chia khối lập phương đơn vị (0/1)',min:0,max:1,step:1,val:0}],
     ve(g,W,H,s){nen(g,W,H);const sc=Math.min(W,H)*.42/Math.max(A,B,Cc),ay=s.xoay*Math.PI/180,ax=s.ng*Math.PI/180;
      const P=(x,y,z)=>{x-=A/2;y-=Cc/2;z-=B/2;const X1=x*Math.cos(ay)-z*Math.sin(ay),Z1=x*Math.sin(ay)+z*Math.cos(ay),Y1=y*Math.cos(ax)-Z1*Math.sin(ax);return [W/2+X1*sc,H*.55-Y1*sc]};
      const v=[[0,0,0],[A,0,0],[A,0,B],[0,0,B],[0,Cc,0],[A,Cc,0],[A,Cc,B],[0,Cc,B]].map(p=>P(...p)),e=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
      g.fillStyle='rgba(94,234,212,.16)';g.beginPath();[4,5,6,7].forEach((k,i)=>i?g.lineTo(...v[k]):g.moveTo(...v[k]));g.fill();
      g.strokeStyle=C.mint;g.lineWidth=2.4;e.forEach(([i,j])=>{g.beginPath();g.moveTo(...v[i]);g.lineTo(...v[j]);g.stroke()});
      if(s.mo>0&&Math.max(A,B,Cc)<=20&&[A,B,Cc].every(Number.isInteger)){g.strokeStyle='rgba(94,234,212,.35)';g.lineWidth=1;const L=(p,q)=>{g.beginPath();g.moveTo(...P(...p));g.lineTo(...P(...q));g.stroke()};for(let i=1;i<A;i++){L([i,0,0],[i,Cc,0]);L([i,Cc,0],[i,Cc,B]);L([i,0,B],[i,Cc,B]);L([i,0,0],[i,0,B])}for(let k=1;k<B;k++){L([0,Cc,k],[A,Cc,k]);L([A,0,k],[A,Cc,k]);L([0,0,k],[0,Cc,k]);L([0,0,k],[A,0,k])}for(let j=1;j<Cc;j++){L([0,j,0],[A,j,0]);L([A,j,0],[A,j,B]);L([0,j,B],[A,j,B]);L([0,j,0],[0,j,B])}chu(g,'Mỗi ô là 1 khối lập phương 1'+d3+' – đếm số khối theo từng lớp',W/2,H-20,C.gold,16)}
      chu(g,'dài '+fmt(A)+d,(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2+20,C.gold,16);chu(g,'rộng '+fmt(B)+d,(v[1][0]+v[2][0])/2+30,(v[1][1]+v[2][1])/2+10,C.gold,16);chu(g,'cao '+fmt(Cc)+d,(v[0][0]+v[4][0])/2-44,(v[0][1]+v[4][1])/2,C.gold,16)},
     kq(){const xq=2*(A+B)*Cc,tp=xq+2*A*B,V=A*B*Cc;return `Diện tích xung quanh = (${fmt(A)} + ${fmt(B)}) × 2 × ${fmt(Cc)} = ${fmt(xq)}${d2}. Diện tích toàn phần = ${fmt(xq)} + 2 × ${fmt(A)} × ${fmt(B)} = ${fmt(tp)}${d2}. Thể tích = ${fmt(A)} × ${fmt(B)} × ${fmt(Cc)} = ${fmt(V)}${d3}.`}}}
   const ctrl=[{id:'luoi',ten:'Lưới ô vuông đơn vị (0/1)',min:0,max:1,step:1,val:0}];
   return {ctrl,ve(g,W,H,s){nen(g,W,H);const L=sp.loai;let pts=[],w=0,h=0,lab=[];
     if(L==='cn'||L==='vuong'){w=sp.a;h=L==='vuong'?sp.a:sp.b;pts=[[0,0],[w,0],[w,h],[0,h]];lab=[['dài '+fmt(w)+d,w/2,-.6],[(L==='vuong'?'cạnh ':'rộng ')+fmt(h)+d,w+.2,h/2,'left']]}
     else if(L==='tg'){w=sp.a;h=sp.h;const t=w*.35;pts=[[0,0],[w,0],[t,h]];lab=[['đáy '+fmt(w)+d,w/2,-.6],['cao '+fmt(h)+d,t+.3,h/2,'left']]}
     else if(L==='thang'){w=sp.a;h=sp.h;const o=(sp.a-sp.b)/2;pts=[[0,0],[w,0],[o+sp.b,h],[o,h]];lab=[['đáy lớn '+fmt(sp.a)+d,w/2,-.6],['đáy bé '+fmt(sp.b)+d,w/2,h+.6],['cao '+fmt(h)+d,o+.2,h/2,'left']]}
     else if(L==='bh'){w=sp.a;h=sp.h;const o=h*.5;pts=[[0,0],[w,0],[w+o,h],[o,h]];w+=o;lab=[['đáy '+fmt(sp.a)+d,sp.a/2,-.6],['cao '+fmt(h)+d,o+.2,h/2,'left']]}
     else if(L==='thoi'){w=sp.a;h=sp.b;pts=[[0,h/2],[w/2,0],[w,h/2],[w/2,h]];lab=[['chéo '+fmt(sp.a)+d,w/2,h/2+.6],['chéo '+fmt(sp.b)+d,w/2+.2,h*.25,'left']]}
     else if(L==='tron'){w=h=sp.r*2}
     const sc=Math.min((W-230)/w,(H-110)/h),ox=(W-w*sc)/2-40,oy=H-55,P=(x,y)=>[ox+x*sc,oy-y*sc];
     if(s.luoi&&sc>=6&&w*h<=900){g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1;for(let x=0;x<=w+1e-9;x++){g.beginPath();g.moveTo(...P(x,0));g.lineTo(...P(x,h));g.stroke()}for(let y=0;y<=h+1e-9;y++){g.beginPath();g.moveTo(...P(0,y));g.lineTo(...P(w,y));g.stroke()}}
     if(L==='tron'){const [cx,cy]=P(sp.r,sp.r);g.fillStyle='rgba(94,234,212,.18)';g.strokeStyle=C.mint;g.lineWidth=3;g.beginPath();g.arc(cx,cy,sp.r*sc,0,7);g.fill();g.stroke();g.strokeStyle=C.gold;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+sp.r*sc,cy);g.stroke();chu(g,'r = '+fmt(sp.r)+d,cx+sp.r*sc/2,cy-16,C.gold,17);diem(g,{X:()=>cx,Y:()=>cy},0,0,C.gold,'O')}
     else{g.fillStyle='rgba(94,234,212,.18)';g.strokeStyle=C.mint;g.lineWidth=3;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...P(...p)):g.moveTo(...P(...p)));g.closePath();g.fill();g.stroke();
      if(L==='tg'||L==='thang'||L==='bh'){const x=L==='tg'?w*.35:L==='thang'?(sp.a-sp.b)/2:h*.5;g.setLineDash([6,5]);g.strokeStyle=C.gold;g.lineWidth=2;g.beginPath();g.moveTo(...P(x,0));g.lineTo(...P(x,h));g.stroke();g.setLineDash([])}
      if(L==='thoi'){g.setLineDash([6,5]);g.strokeStyle=C.gold;g.lineWidth=2;g.beginPath();g.moveTo(...P(0,h/2));g.lineTo(...P(w,h/2));g.moveTo(...P(w/2,0));g.lineTo(...P(w/2,h));g.stroke();g.setLineDash([])}
      lab.forEach(([t,x,y,al])=>{const [px,py]=P(x,y);chu(g,t,px+(al==='left'?6:0),py,C.gold,17,al||'center')})}},
    kq(){const a=sp.a,b=sp.b,L=sp.loai;let t='';
     if(L==='cn')t=`Chu vi = (${fmt(a)} + ${fmt(b)}) × 2 = ${fmt((a+b)*2)}${d}. Diện tích = ${fmt(a)} × ${fmt(b)} = ${fmt(a*b)}${d2}.`;
     else if(L==='vuong')t=`Chu vi = ${fmt(a)} × 4 = ${fmt(a*4)}${d}. Diện tích = ${fmt(a)} × ${fmt(a)} = ${fmt(a*a)}${d2}.`;
     else if(L==='tg')t=`Diện tích = ${fmt(a)} × ${fmt(sp.h)} : 2 = ${fmt(a*sp.h/2)}${d2}.`;
     else if(L==='thang')t=`Diện tích = (${fmt(a)} + ${fmt(b)}) × ${fmt(sp.h)} : 2 = ${fmt((a+b)*sp.h/2)}${d2}.`;
     else if(L==='bh')t=`Diện tích = ${fmt(a)} × ${fmt(sp.h)} = ${fmt(a*sp.h)}${d2}.`;
     else if(L==='thoi')t=`Diện tích = ${fmt(a)} × ${fmt(b)} : 2 = ${fmt(a*b/2)}${d2}.`;
     else if(L==='tron')t=`Chu vi = ${fmt(sp.r*2)} × 3,14 = ${fmt(sp.r*2*3.14)}${d}. Diện tích = ${fmt(sp.r)} × ${fmt(sp.r)} × 3,14 = ${fmt(sp.r*sp.r*3.14)}${d2}.`;
     return t}}}
  if(sp.k==='ct'){const vars=sp.bien.map(b=>b[0]),fn=(()=>{try{if(vars.length===1&&vars[0]==='x'){const b3=ND.bt3(sp.ex);if(b3)return x=>b3.f(x)}let e=sp.ex.replace(/[×·]/g,'*').replace(/:/g,'/').replace(/,(\d)/g,'.$1').replace(/√\s*\(/g,'Math.sqrt(').replace(/\^/g,'**');return new Function(...vars,'return '+e)}catch(e){return null}})();if(!fn)return null;
   const nice=v=>{if(!v||v<=0)return 10;const p=Math.pow(10,Math.floor(Math.log10(v*2)));return Math.ceil(v*2/p)*p};
   const ctrl=sp.bien.map(([v,ten,val])=>{const v0=val!=null?val:5,mx=nice(v0);return {id:'v_'+v,ten:ten,min:0,max:mx,step:mx/200,val:v0}});
   if(vars.length>1)ctrl.push({id:'truc',ten:'Đại lượng trên trục ngang (1 → '+vars.length+')',min:1,max:vars.length,step:1,val:1});
   const tinh=(s,over)=>{const a=vars.map(v=>over&&over[v]!=null?over[v]:s['v_'+v]);try{return fn(...a)}catch(e){return NaN}};
   const hien=e=>e.replace(/\*\*/g,'^').replace(/\*/g,' × ').replace(/\//g,' : ').replace(/Math\.sqrt/g,'√').replace(/\s+/g,' ').trim();
   return {ctrl,ve(g,W,H,s){nen(g,W,H);const kq=tinh(s),thay=vars.reduce((e,v)=>e.replace(new RegExp('\\b'+v+'\\b','g'),fmt(s['v_'+v])),sp.ex);
     chu(g,sp.ten,20,26,C.mute,16,'left');chu(g,sp.kq+' = '+hien(sp.ex),20,60,C.mint,28,'left');chu(g,'= '+hien(thay)+' = '+(s.__kq?fmt(kq)+' '+sp.dv:'?'),20,98,C.gold,22,'left');
     const k=(s.truc||1)-1,v=vars[k],mx=ctrl[k].max,x0=70,x1=W-30,y0=H-50,y1=140;const ys=[];for(let i=0;i<=80;i++){ys.push(tinh(s,{[v]:mx*i/80}))}const fin=ys.filter(isFinite),ymx=Math.max(...fin,1e-9),ymn=Math.min(0,...fin);
     g.strokeStyle=C.axis;g.lineWidth=1.5;g.beginPath();g.moveTo(x0,y1);g.lineTo(x0,y0);g.lineTo(x1,y0);g.stroke();chu(g,v,x1,y0+20,C.ink,15);chu(g,sp.kq,x0-20,y1,C.ink,15);
     const PX=i=>x0+(x1-x0)*i/80,PY=y=>y0-(y-ymn)/(ymx-ymn||1)*(y0-y1);g.strokeStyle=C.mint;g.lineWidth=3;g.beginPath();let on=false;ys.forEach((y,i)=>{if(!isFinite(y)||Math.abs(y)>ymx*50){on=false;return}on?g.lineTo(PX(i),PY(y)):g.moveTo(PX(i),PY(y));on=true});g.stroke();
     const cx=x0+(x1-x0)*s['v_'+v]/mx;if(isFinite(kq)){diem(g,{X:()=>cx,Y:()=>PY(kq)},0,0,C.gold,'');g.setLineDash([4,4]);g.strokeStyle=C.gold;g.beginPath();g.moveTo(cx,y0);g.lineTo(cx,PY(kq));g.stroke();g.setLineDash([])}
     chu(g,fmt(ymx),x0-8,y1,C.mute,12,'right');chu(g,fmt(mx),x1,y0+36,C.mute,12,'right');chu(g,'Đồ thị: '+sp.kq+' thay đổi theo '+v+' (các đại lượng khác giữ nguyên)',W/2,H-14,C.mute,14)},
    kq(s){const kq=tinh(s);return `${sp.ten}: ${sp.kq} = ${hien(sp.ex)} = ${hien(vars.reduce((e,v)=>e.replace(new RegExp('\\b'+v+'\\b','g'),fmt(s['v_'+v])),sp.ex))} = ${fmt(kq)} ${sp.dv}. Kéo từng thanh để thấy ${sp.kq} tăng/giảm thế nào khi đổi một đại lượng.`}}}
  if(sp.k==='tk'){const d=sp.ds,n=d.length,tb=d.reduce((a,b)=>a+b,0)/n,sx=[...d].sort((a,b)=>a-b),tv=n%2?sx[(n-1)/2]:(sx[n/2-1]+sx[n/2])/2,ts={};d.forEach(v=>ts[v]=(ts[v]||0)+1);const mt=Math.max(...Object.values(ts)),mot=Object.keys(ts).filter(k=>ts[k]===mt).map(Number);
   return {ctrl:[{id:'kieu',ten:'Kiểu biểu đồ (0 cột · 1 đường · 2 sắp xếp)',min:0,max:2,step:1,val:0},{id:'tb',ten:'Hiện đường trung bình (0/1)',min:0,max:1,step:1,val:0}],
    ve(g,W,H,s){nen(g,W,H);const arr=s.kieu===2?sx:d,mx=Math.max(...arr,0),mn=Math.min(0,...arr),x0=60,x1=W-30,y0=H-50,y1=50,bw=(x1-x0)/n,PY=v=>y0-(v-mn)/(mx-mn||1)*(y0-y1);
     g.strokeStyle=C.axis;g.lineWidth=1.5;g.beginPath();g.moveTo(x0,y1);g.lineTo(x0,y0);g.lineTo(x1,y0);g.stroke();
     arr.forEach((v,i)=>{const cx=x0+bw*(i+.5);if(s.kieu===1){if(i){g.strokeStyle=C.mint;g.lineWidth=3;g.beginPath();g.moveTo(x0+bw*(i-.5),PY(arr[i-1]));g.lineTo(cx,PY(v));g.stroke()}diem(g,{X:()=>cx,Y:()=>PY(v)},0,0,C.mint,'')}else{g.fillStyle=s.kieu===2&&(i===(n-1)/2||(!(n%2)&&(i===n/2||i===n/2-1)))?C.gold:C.sky;g.fillRect(cx-bw*.35,PY(v),bw*.7,y0-PY(v))}
      chu(g,fmt(v),cx,PY(v)-14,C.ink,14);chu(g,s.kieu===2?'':String(i+1),cx,y0+16,C.mute,12)});
     if(s.tb){g.setLineDash([8,6]);g.strokeStyle=C.pink;g.lineWidth=2;g.beginPath();g.moveTo(x0,PY(tb));g.lineTo(x1,PY(tb));g.stroke();g.setLineDash([]);chu(g,'TB = '+fmt(Math.round(tb*100)/100),x1-4,PY(tb)-12,C.pink,15,'right')}
     chu(g,s.kieu===2?'Dãy đã sắp xếp tăng dần (cột vàng: vị trí trung vị)':'Dãy số liệu ('+n+' giá trị)',W/2,22,C.ink,17)},
    kq(){return `Số giá trị: ${n}. Tổng = ${fmt(d.reduce((a,b)=>a+b,0))}. Trung bình cộng = ${fmt(d.reduce((a,b)=>a+b,0))} : ${n} = ${fmt(Math.round(tb*100)/100)}. Trung vị = ${fmt(tv)}. Mốt (xuất hiện nhiều nhất, ${mt} lần): ${mot.map(fmt).join('; ')}. Lớn nhất ${fmt(sx[n-1])}, nhỏ nhất ${fmt(sx[0])}, khoảng biến thiên ${fmt(sx[n-1]-sx[0])}.`}}}
  if(sp.k==='hh'){const ND2=ND,ss=sp.tr.concat(sp.ph),pt=ss.map(f=>ND2.phanTu(f)),els=[...new Set(pt.flatMap(o=>Object.keys(o)))],nt=sp.tr.length;
   /* cân bằng: tìm hệ số nguyên nhỏ nhất (thử lần lượt) */
   let he=null;const N=ss.length,M=8;const thu=(i,c)=>{if(he)return;if(i===N){if(els.every(e=>{let t=0;for(let j=0;j<N;j++)t+=(j<nt?1:-1)*c[j]*(pt[j][e]||0);return t===0}))he=c.slice();return}for(let k=1;k<=M&&!he;k++){c[i]=k;thu(i+1,c)}};if(N<=5)thu(0,[]);
   const MAU={H:'#e2e8f0',O:'#f87171',C:'#64748b',N:'#60a5fa',Cl:'#4ade80',Na:'#c084fc',Fe:'#fb923c',Al:'#94a3b8',S:'#facc15',Cu:'#f97316',Zn:'#a3a3a3',Mg:'#a78bfa',Ca:'#fde68a',K:'#d8b4fe',P:'#fdba74'};
   return {ctrl:[{id:'cb',ten:'Cân bằng (0 = chưa · 1 = đã cân bằng)',min:0,max:1,step:1,val:0}],
    ve(g,W,H,s){nen(g,W,H);const c=s.cb&&he?he:ss.map(()=>1);const sub=f=>f.replace(/(\D)(\d+)/g,(m,a,d)=>a+[...d].map(x=>'₀₁₂₃₄₅₆₇₈₉'[x]).join('')),txt=ss.map((f,j)=>(c[j]>1?c[j]:'')+sub(f)).reduce((a,f,j)=>a+(j===0?'':j===nt?'  →  ':' + ')+f,'');chu(g,txt,W/2,40,C.ink,30);
     /* vẽ phân tử */let x=30;const y=H*.42;ss.forEach((f,j)=>{if(j===nt){chu(g,'→',x+10,y,C.gold,34);x+=50}for(let r=0;r<c[j];r++){const o=pt[j];let ax=x;Object.keys(o).forEach(e=>{for(let k=0;k<o[e];k++){g.fillStyle=MAU[e]||'#22d3ee';g.beginPath();g.arc(ax+13,y+r*36-(c[j]-1)*18,13,0,7);g.fill();chu(g,e,ax+13,y+r*36-(c[j]-1)*18,'#0b2233',e.length>1?11:13);ax+=24}});x=Math.max(x,ax)}x+=36;if(j!==nt-1&&j<ss.length-1)chu(g,'+',x-18,y,C.ink,22)});
     /* bảng đếm nguyên tử */const tY=H*.68;chu(g,'Nguyên tố',80,tY,C.mute,15);chu(g,'Vế trái',W/2-60,tY,C.mute,15);chu(g,'Vế phải',W/2+80,tY,C.mute,15);
     els.forEach((e,i)=>{let l=0,r=0;ss.forEach((f,j)=>{const n=c[j]*(pt[j][e]||0);j<nt?l+=n:r+=n});const yy=tY+28+i*24,ok=l===r;chu(g,e,80,yy,MAU[e]||C.ink,16);chu(g,String(l),W/2-60,yy,ok?C.mint:C.red,16);chu(g,String(r),W/2+80,yy,ok?C.mint:C.red,16);chu(g,ok?'✓':'✗',W/2+180,yy,ok?C.mint:C.red,16)})},
    kq(){return he?'Phương trình đã cân bằng: '+ss.map((f,j)=>(he[j]>1?he[j]:'')+f).reduce((a,f,j)=>a+(j===0?'':j===nt?' → ':' + ')+f,'')+'. Số nguyên tử mỗi nguyên tố ở hai vế bằng nhau (định luật bảo toàn khối lượng).':'Chưa tìm được hệ số nhỏ (≤ 8) – kiểm tra lại công thức các chất.'}}}
  if(sp.k==='hamn'){const F=sp.ds.map(d=>({d,b:ND.bt3(d.ex)})).filter(x=>x.b),PS=[...new Set(F.flatMap(x=>x.b.ps))],MAU=[C.mint,C.gold,C.pink,C.sky];if(!F.length)return null;
   const val=(x,s,i)=>F[i].b.f(x,...F[i].b.ps.map(p=>s['p_'+p]));
   const ctrl=PS.map(p=>({id:'p_'+p,ten:'Tham số '+p,min:-10,max:10,step:.1,val:1})).concat([{id:'zm',ten:'Thu phóng',min:2,max:40,step:1,val:/sin|cos|tan/.test(sp.ds.map(d=>d.ex).join())?7:8},{id:'tx',ten:'Dò điểm x =',min:-10,max:10,step:.1,val:1}]);
   const hien=(d,s)=>{const b=ND.bt3(d.ex);return 'y = '+d.ex.replace(/\^2/g,'²').replace(/\^3/g,'³').replace(/\*/g,'·')+(b&&b.ps.length?'   ('+b.ps.map(p=>p+' = '+fmt(s['p_'+p])).join('; ')+')':'')};
   return {ctrl,ve(g,W,H,s){nen(g,W,H);const z=s.zm,v={x0:-z,x1:z,y0:-z*H/W,y1:z*H/W},T=heTruc(g,W,H,v);
     F.forEach((x,i)=>{duong(g,t=>val(t,s,i),v,T,MAU[i%4],3.2);chu(g,(F.length>1?'('+(i+1)+')  ':'')+hien(x.d,s),16,24+i*26,MAU[i%4],19,'left');const y=val(s.tx,s,i);if(isFinite(y))diem(g,T,s.tx,y,MAU[i%4],'')});
     (sp.pts||[]).forEach(p=>diem(g,T,p[1],p[2],C.red,p[0]+'('+fmt(p[1])+'; '+fmt(p[2])+')'));
     if(F.length>=2&&s.__kq){const h=t=>val(t,s,0)-val(t,s,1);for(let t=v.x0;t<v.x1;t+=(v.x1-v.x0)/800){const a=h(t),b=h(t+(v.x1-v.x0)/800);if(isFinite(a)&&isFinite(b)&&a*b<=0){diem(g,T,t,val(t,s,0),C.ink,'')}}}
     chu(g,'Kéo các thanh tham số để thấy đồ thị thay đổi ngay',W-12,H-14,C.mute,13,'right')},
    kq(s){const z=s.zm;let t=F.map((x,i)=>hien(x.d,s)).join(' ; ')+'. ';if(F.length>=2){const h=q=>val(q,s,0)-val(q,s,1),gd=[];for(let q=-z;q<z;q+=z/400){const a=h(q),b=h(q+z/400);if(isFinite(a)&&isFinite(b)&&a*b<=0&&!gd.some(r=>Math.abs(r-q)<z/100))gd.push(q)}t+=gd.length?'Giao điểm (ước lượng trên đồ thị): '+gd.map(q=>'('+fmt(Math.round(q*100)/100)+'; '+fmt(Math.round(val(q,s,0)*100)/100)+')').join(', ')+'.':'Hai đồ thị không cắt nhau trong khung đang xem.'}
     else t+='Giá trị tại x = '+fmt(s.tx)+': y = '+fmt(Math.round(val(s.tx,s,0)*1000)/1000)+'.';return t}}}
  if(sp.k==='dt'){const heSo=ex=>{const b=ND.bt3(ex);if(!b)return null;const ys=[0,1,2,3,4,5].map(x=>b.f(x));/* nội suy Newton → hệ số (bậc ≤ 5) */const n=6,c=new Array(n).fill(0);let dd=ys.slice();const nw=[dd[0]];for(let k=1;k<n;k++){dd=dd.slice(1).map((v,i)=>(v-dd[i])/k);nw.push(dd[0])}
    let poly=[1];nw.forEach((a,k)=>{poly.forEach((p,i)=>{c[i]+=a*p});const np=new Array(poly.length+1).fill(0);poly.forEach((p,i)=>{np[i+1]+=p;np[i]-=k*p});poly=np});const r=c.map(v=>Math.round(v*1e6)/1e6);return Math.abs(r.reduce((s2,v,i)=>s2+v*Math.pow(6.5,i),0)-b.f(6.5))<1e-5*Math.max(1,Math.abs(b.f(6.5)))?r:null};
   const G=sp.nhom.map(g=>({s:g.s,ex:g.ex,c:heSo(g.ex)})),KQ=heSo(sp.ex);if(!KQ||G.some(g=>!g.c))return null;const bac=Math.max(...[KQ,...G.map(g=>g.c)].map(c=>c.reduce((m,v,i)=>v?i:m,0)));
   const vt=c=>{const t=[];for(let i=c.length-1;i>=0;i--){const v=c[i];if(!v)continue;const a=Math.abs(v),hs=(a===1&&i?'':fmt(a))+(i?'x'+(i>1?(i===2?'²':i===3?'³':'^'+i):''):'');t.push((v<0?(t.length?'− ':'−'):t.length?'+ ':'')+hs)}return (t.join(' ')||'0').replace(/^\+ /,'')};
   const ten=['số','x','x²','x³','x⁴','x⁵'],MAU=[C.gold,C.sky,C.mint,C.pink,C.red,C.ink];
   return {ctrl:[{id:'b',ten:'Bước (0 đề · 1 phá ngoặc · 2 nhóm đồng dạng · 3 kết quả)',min:0,max:3,step:1,val:0}],
    ve(g,W,H,s){nen(g,W,H);const dep=t=>t.replace(/\^2/g,'²').replace(/\^3/g,'³').replace(/\*/g,'·');chu(g,dep(sp.ex),W/2,30,C.ink,24);
     const tile=(x,y,i,v,show)=>{/* ô đại số: x² vuông lớn, x chữ nhật, số ô nhỏ */const w=i===2?44:i===1?16:16,h=i===2?44:i===1?44:16;g.fillStyle=v>0?MAU[i]:'rgba(248,113,113,.85)';g.fillRect(x,y,w,h);g.strokeStyle='#0b2233';g.lineWidth=1.5;g.strokeRect(x,y,w,h);return w};
     const hep=W<700,row=(c,y,lab,mau)=>{chu(g,lab,16,hep?y+6:y+22,mau||C.ink,hep?14:16,'left');if(hep)y+=18;let x=hep?16:230;for(let i=c.length-1;i>=0;i--){const v=Math.round(c[i]);if(!c[i])continue;if(i>2||Math.abs(v)>10||v!==c[i]){chu(g,(c[i]>0?'+':'−')+fmt(Math.abs(c[i]))+' '+ten[i],x+30,y+22,MAU[i]||C.ink,18);x+=90;continue}for(let k=0;k<Math.abs(v);k++)x+=tile(x,y+(i===2?0:i===1?0:14),i,v)+4;x+=18}};
     let y=70;if(s.b===0)G.forEach((gr,i)=>{row(gr.c.map(v=>v),y,(i?gr.s+' ':'')+'('+dep(gr.ex).replace(/^\((.*)\)$/,'$1')+')');y+=hep?84:64});
     else if(s.b===1)G.forEach((gr,i)=>{row(gr.c.map(v=>gr.s==='-'?-v:v),y,(gr.s==='-'?'đổi dấu: ':'giữ: ')+vt(gr.c.map(v=>gr.s==='-'?-v:v)),gr.s==='-'?C.pink:C.ink);y+=hep?84:64});
     else if(s.b===2){for(let i=bac;i>=0;i--){const cs=G.map(gr=>(gr.s==='-'?-1:1)*gr.c[i]).filter(v=>v);if(!cs.length)continue;row(Object.assign(new Array(i+1).fill(0),{[i]:cs.reduce((a,b)=>a+b,0)}),y,'Nhóm '+ten[i]+': '+cs.map((v,k)=>(k?(v<0?'− ':'+ '):v<0?'−':'')+fmt(Math.abs(v))).join(' ')+' = '+fmt(cs.reduce((a,b)=>a+b,0)),MAU[i]);y+=hep?84:64}}
     else{row(KQ,y,'Kết quả: '+vt(KQ),C.mint);chu(g,'= '+vt(KQ),W/2,H-40,C.mint,26)}
     chu(g,hep?'Vàng: số · xanh dài: x · xanh vuông: x² · đỏ: âm':'Ô vàng: số · ô xanh dài: x · ô xanh vuông: x² · ô đỏ: hạng tử âm (cặp dương – âm triệt tiêu)',W/2,H-12,C.mute,hep?11:13)},
    kq(){const hs=[];for(let i=bac;i>=0;i--){const cs=G.map(gr=>(gr.s==='-'?-1:1)*gr.c[i]);if(cs.some(v=>v))hs.push(ten[i]+': '+cs.map((v,k)=>(k?(v<0?'− ':'+ '):v<0?'−':'')+fmt(Math.abs(v))).join(' ')+' = '+fmt(cs.reduce((a,b)=>a+b,0)))}
     return (/\)\s*\(|x\s*\(|\d\s*\(/.test(sp.ex)?'Nhân phân phối từng hạng tử, ':'')+'Bỏ ngoặc (trước ngoặc có dấu “−” thì đổi dấu mọi hạng tử trong ngoặc), rồi cộng các hạng tử đồng dạng. '+hs.join('; ')+'. Kết quả: '+vt(KQ)+'.'}}}
  if(sp.k==='hpt'){const L=sp.eqs.map(([l,r])=>{const f=ND.bt2(/[xy]/.test(l)?l:'0*x+'+l).f,g=ND.bt2(/[xy]/.test(r)?r:'0*x+'+r).f,h=(x,y)=>f(x,y)-g(x,y);const c0=h(0,0);return {a:h(1,0)-c0,b:h(0,1)-c0,c:-c0,ten:l.replace(/\*/g,'×')+' = '+r.replace(/\*/g,'×')}});
   const [p,q]=L,D=p.a*q.b-p.b*q.a,nx=D?(p.c*q.b-p.b*q.c)/D:null,ny=D?(p.a*q.c-p.c*q.a)/D:null;
   return {ctrl:[{id:'zm',ten:'Thu phóng',min:2,max:40,step:1,val:Math.max(6,Math.ceil(Math.max(Math.abs(nx||0),Math.abs(ny||0))+3))}],
    ve(g,W,H,s){nen(g,W,H);const z=s.zm,v={x0:-z,x1:z,y0:-z*H/W,y1:z*H/W},T=heTruc(g,W,H,v);
     L.forEach((d,i)=>{const c=[C.mint,C.gold][i];if(Math.abs(d.b)>1e-12)duong(g,x=>(d.c-d.a*x)/d.b,v,T,c,3);else{g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(T.X(d.c/d.a),0);g.lineTo(T.X(d.c/d.a),H);g.stroke()}chu(g,'('+(i+1)+')  '+d.ten,16,24+i*26,c,18,'left')});
     if(D)diem(g,T,nx,ny,C.pink,'')},
    kq(){return D?`Hai đường thẳng cắt nhau tại (${fmt(nx)}; ${fmt(ny)}) ⇒ hệ có nghiệm duy nhất x = ${fmt(nx)}, y = ${fmt(ny)}. Thử lại: ${L.map(d=>d.ten).join(' và ')} đều đúng.`:'Hai đường thẳng song song hoặc trùng nhau ⇒ hệ vô nghiệm hoặc vô số nghiệm.'}}}
  if(sp.k==='cd'){const v=sp.v,dv=sp.dvv,du=dv.split('/')[1]||'giờ',ds=sp.dvs||'km';let s0=sp.s,t0=sp.t,T,kq;
   if(sp.kieu==='gap'&&s0){T=s0/(v[0]+v[1]);kq=`Hai xe đi ngược chiều: mỗi ${du} hai xe gần nhau thêm ${fmt(v[0])} + ${fmt(v[1])} = ${fmt(v[0]+v[1])} ${ds}. Thời gian gặp nhau = ${fmt(s0)} : ${fmt(v[0]+v[1])} = ${fmt(T)} ${du}.`}
   else if(sp.kieu==='duoi'&&s0&&v[1]>v[0]){T=s0/(v[1]-v[0]);kq=`Hai xe đi cùng chiều: mỗi ${du} xe sau gần thêm ${fmt(v[1])} − ${fmt(v[0])} = ${fmt(v[1]-v[0])} ${ds}. Thời gian đuổi kịp = ${fmt(s0)} : ${fmt(v[1]-v[0])} = ${fmt(T)} ${du}.`}
   else if(v.length&&s0){T=s0/v[0];kq=`Thời gian = Quãng đường : Vận tốc = ${fmt(s0)} : ${fmt(v[0])} = ${fmt(T)} ${du}.`}
   else if(v.length&&t0){T=t0;s0=v[0]*t0;kq=`Quãng đường = Vận tốc × Thời gian = ${fmt(v[0])} × ${fmt(t0)} = ${fmt(s0)} ${ds}.`}
   else if(s0&&t0){T=t0;v[0]=s0/t0;kq=`Vận tốc = Quãng đường : Thời gian = ${fmt(s0)} : ${fmt(t0)} = ${fmt(v[0])} ${dv}.`}
   else return null;
   const Tm=Math.max(T*1.25,0.5),dai=sp.kieu==='duoi'?s0+v[1]*Tm:sp.kieu==='gap'?s0:Math.max(s0,v[0]*Tm);
   return {ctrl:[{id:'t',ten:'Thời gian đã đi ('+du+')',min:0,max:+Tm.toFixed(2),step:+(Tm/100).toFixed(3)||.01,val:0}],
    ve(g,W,H,s){nen(g,W,H);const x0=60,x1=W-60,X=d=>x0+(x1-x0)*d/dai,y=H*.55;
     g.strokeStyle='#334155';g.lineWidth=26;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();g.setLineDash([14,12]);g.strokeStyle='#e2e8f0';g.lineWidth=2;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();g.setLineDash([]);
     chu(g,'A',x0,y+34,C.ink,18);if(sp.kieu==='gap'||sp.kieu==='mot'&&s0)chu(g,'B',X(s0),y+34,C.ink,18);
     const t=s.t;let xe=[];if(sp.kieu==='gap')xe=[[v[0]*t,C.mint,'🚗 Xe 1: '+fmt(v[0]*t)+' '+ds],[s0-v[1]*t,C.gold,'🚙 Xe 2: '+fmt(v[1]*t)+' '+ds]];
     else if(sp.kieu==='duoi')xe=[[s0+v[0]*t,C.gold,'🚶 Đi trước: '+fmt(s0+v[0]*t)+' '+ds],[v[1]*t,C.mint,'🚴 Đuổi theo: '+fmt(v[1]*t)+' '+ds]];
     else xe=[[v[0]*t,C.mint,'🚗 Đã đi: '+fmt(v[0]*t)+' '+ds]];
     xe.forEach(([d,c,lb],i)=>{const px=X(Math.max(0,Math.min(dai,d)));g.fillStyle=c;g.beginPath();g.arc(px,y,11,0,7);g.fill();chu(g,lb,px,y-34-i*26,c,16)});
     chu(g,'t = '+fmt(t)+' '+du,W/2,32,C.ink,22);
     if(xe.length===2){const kc=Math.abs(xe[0][0]-xe[1][0]);chu(g,kc<1e-6||(sp.kieu==='gap'&&xe[0][0]>=xe[1][0])?'🎯 Hai xe gặp nhau!':'Khoảng cách còn lại: '+fmt(sp.kieu==='gap'?Math.max(0,xe[1][0]-xe[0][0]):kc)+' '+ds,W/2,H-26,C.pink,18)}
     else if(s0&&Math.abs(v[0]*t-s0)<1e-6)chu(g,'🎯 Đã đến B!',W/2,H-26,C.pink,18)},
    kq(){return kq}}}
  if(sp.k==='th'){let {tong,hieu,ti}=sp,be,lon,cach='';
   if(tong!=null&&hieu!=null){be=(tong-hieu)/2;lon=be+hieu;cach=`Số bé = (Tổng − Hiệu) : 2 = (${fmt(tong)} − ${fmt(hieu)}) : 2 = ${fmt(be)}. Số lớn = ${fmt(be)} + ${fmt(hieu)} = ${fmt(lon)}.`}
   else if(tong!=null&&ti){const p=tong/(ti[0]+ti[1]);be=p*ti[0];lon=p*ti[1];cach=`Tổng số phần bằng nhau: ${ti[0]} + ${ti[1]} = ${ti[0]+ti[1]}. Giá trị một phần: ${fmt(tong)} : ${ti[0]+ti[1]} = ${fmt(p)}. Số bé = ${fmt(p)} × ${ti[0]} = ${fmt(be)}; số lớn = ${fmt(p)} × ${ti[1]} = ${fmt(lon)}.`}
   else if(hieu!=null&&ti&&ti[1]!==ti[0]){const p=hieu/(ti[1]-ti[0]);be=p*ti[0];lon=p*ti[1];cach=`Hiệu số phần bằng nhau: ${ti[1]} − ${ti[0]} = ${ti[1]-ti[0]}. Giá trị một phần: ${fmt(hieu)} : ${ti[1]-ti[0]} = ${fmt(p)}. Số bé = ${fmt(p)} × ${ti[0]} = ${fmt(be)}; số lớn = ${fmt(p)} × ${ti[1]} = ${fmt(lon)}.`}
   else return null;
   return {ctrl:[{id:'b',ten:'Bước giải (0 → 2)',min:0,max:2,step:1,val:0}],
    ve(g,W,H,s){nen(g,W,H);const x0=130,w=W-(tong!=null?330:230),mx=Math.max(lon,1),y1=H*.33,y2=H*.6,h=34;
     const dong=(y,len,c,ten,phan)=>{chu(g,ten,x0-14,y+h/2,c,18,'right');if(phan){const u=len/phan;for(let k=0;k<phan;k++){g.fillStyle=c;g.fillRect(x0+k*u*w/mx+1,y,u*w/mx-2,h)}}else{g.fillStyle=c;g.fillRect(x0,y,len*w/mx,h)}};
     if(ti){dong(y1,be,C.sky,'Số bé',ti[0]);dong(y2,lon,C.mint,'Số lớn',ti[1])}else{dong(y1,be,C.sky,'Số bé');dong(y2,be,C.mint,'Số lớn');g.fillStyle=C.gold;g.fillRect(x0+be*w/mx,y2,hieu*w/mx,h)}
     const ngoac=(a,b,y,t,up)=>{g.strokeStyle=C.gold;g.lineWidth=2;g.beginPath();g.moveTo(a,y);g.lineTo(a,y+(up?-8:8));g.lineTo(b,y+(up?-8:8));g.lineTo(b,y);g.stroke();chu(g,t,(a+b)/2,y+(up?-22:24),C.gold,16)};
     if(hieu!=null)ngoac(x0+be*w/mx,x0+lon*w/mx,y2+h+4,'hiệu: '+fmt(hieu),false);
     if(tong!=null){g.strokeStyle=C.pink;g.lineWidth=2;const xr=x0+lon*w/mx+30;g.beginPath();g.moveTo(xr-10,y1);g.lineTo(xr,y1);g.lineTo(xr,y2+h);g.lineTo(xr-10,y2+h);g.stroke();chu(g,'tổng: '+fmt(tong),xr+8,(y1+y2+h)/2,C.pink,17,'left')}
     if(s.b>=1)chu(g,ti?'Mỗi ô là một phần bằng nhau':'Bớt phần hiệu thì hai đoạn bằng nhau',W/2,H-56,C.mute,16);
     if(s.b>=2){chu(g,'= '+fmt(be),x0+be*w/mx+40,y1+h/2,C.sky,18,'left');chu(g,'= '+fmt(lon),x0+lon*w/mx+(tong!=null?110:40),y2+h/2,C.mint,18,'left')}
     chu(g,'Sơ đồ đoạn thẳng',W/2,28,C.ink,20)},
    kq(){return cach}}}
  return null}
 /* ================= KHỐI 3D: xoay bằng chuột, mặt cắt (v15.9.242) ================= */
 /* ================= BẮT ĐIỂM KIỂU AUTOCAD (OSNAP) – dùng chung ================= */
 const OS=(()=>{const d={end:1,mid:1,int:1,cen:1,per:1,nea:0,ortho:0,thang:1};try{Object.assign(d,JSON.parse(localStorage.getItem('tlgv_osnap')||'{}'))}catch(_){}return d})();
 const luuOS=()=>{try{localStorage.setItem('tlgv_osnap',JSON.stringify(OS))}catch(_){}};
 const TENMOC={tren:'Trượt trên cạnh',par:'Song song cạnh',end:'Điểm mút / đỉnh',mid:'Trung điểm',int:'Giao điểm',cen:'Tâm',per:'Vuông góc',nea:'Gần nhất'};
 const OSB=[['end','■ Điểm mút'],['mid','△ Trung điểm'],['int','✕ Giao điểm'],['cen','○ Tâm'],['per','⊥ Vuông góc'],['nea','⧗ Gần nhất'],['ortho','┼ Ngang/đứng'],['thang','✨ Nét tay → thẳng']];
 function veMoc(g,x,y,k,hc){const s=7;g.save();g.lineWidth=2.2;g.strokeStyle='#0b2233';const ve1=()=>{g.beginPath();
   if(k==='end')g.rect(x-s,y-s,2*s,2*s);else if(k==='mid'){g.moveTo(x,y-s-1);g.lineTo(x+s+1,y+s);g.lineTo(x-s-1,y+s);g.closePath()}else if(k==='int'){g.moveTo(x-s,y-s);g.lineTo(x+s,y+s);g.moveTo(x+s,y-s);g.lineTo(x-s,y+s)}
   else if(k==='cen')g.arc(x,y,s,0,7);else if(k==='per'){g.moveTo(x-s,y+s);g.lineTo(x+s,y+s);g.moveTo(x-s,y+s);g.lineTo(x-s,y-s);g.moveTo(x-s,y);g.lineTo(x,y);g.lineTo(x,y+s)}else if(k==='par'){g.moveTo(x-s,y+3);g.lineTo(x+3,y-s);g.moveTo(x-3,y+s);g.lineTo(x+s,y-3)}else if(k==='nea'||k==='tren'){g.moveTo(x-s,y-s);g.lineTo(x+s,y-s);g.lineTo(x-s,y+s);g.lineTo(x+s,y+s);g.closePath()}else{g.moveTo(x-s,y);g.lineTo(x+s,y);g.moveTo(x,y-s);g.lineTo(x,y+s)}g.stroke()};
  g.lineWidth=4.5;g.strokeStyle='rgba(0,0,0,.55)';ve1();g.lineWidth=2.2;g.strokeStyle=hc?'#fb923c':'#a3e635';ve1();
  const t=(TENMOC[k]||'Lưới')+(hc?' (chỉ trên hình chiếu)':'');g.font='600 12px Inter,Segoe UI,Arial';const w=g.measureText(t).width+10;g.fillStyle='rgba(15,23,42,.88)';g.fillRect(x+12,y+10,w,20);g.fillStyle='#ecfccb';g.textAlign='left';g.textBaseline='middle';g.fillText(t,x+17,y+20);g.restore()}
 function veHop(g,x,y,L,W,H){g.save();g.font='600 13px Inter,Segoe UI,Arial';const w=Math.max(...L.map(s=>g.measureText(s).width))+20,h=L.length*19+12;let bx=Math.min(Math.max(8,x+14),W-w-8),by=Math.min(Math.max(8,y+14),H-h-8);g.fillStyle='rgba(15,23,42,.93)';g.strokeStyle='#fde68a';g.lineWidth=1.5;g.beginPath();g.rect(bx,by,w,h);g.fill();g.stroke();g.textAlign='left';g.textBaseline='middle';L.forEach((s,i)=>{g.fillStyle=i?'#e2e8f0':'#fde68a';g.fillText(s,bx+10,by+16+i*19)});g.restore()}
 const giao2=(a,b,c,d)=>{const r=[b[0]-a[0],b[1]-a[1]],q=[d[0]-c[0],d[1]-c[1]],den=r[0]*q[1]-r[1]*q[0];if(Math.abs(den)<1e-9)return null;const s=((c[0]-a[0])*q[1]-(c[1]-a[1])*q[0])/den,t=((c[0]-a[0])*r[1]-(c[1]-a[1])*r[0])/den;if(s<=.002||s>=.998||t<=.002||t>=.998)return null;return {x:a[0]+s*r[0],y:a[1]+s*r[1],s,t}};
 const chan2=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy;if(L<1e-9)return null;const t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L;return {x:a[0]+t*dx,y:a[1]+t*dy,t}};
 const lerp3=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t],dist3=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
 const K3=['hop','lp','ltg','chop','tru','non','cau','tdien','chop3','llg','noncut','bancau','lt','chopd','xoay'];
 const r2=x=>fmt(Math.round(x*100)/100);
 const dtPoly=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0)/2;
 const cvPoly=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+Math.hypot(b[0]-a[0],b[1]-a[1])},0);
 const daDeu=(n,a)=>{const R=a/(2*Math.sin(Math.PI/n));return [...Array(n)].map((_,i)=>{const t=-Math.PI/2-Math.PI/n+i*2*Math.PI/n;return [R*Math.cos(t),R*Math.sin(t)]})};
 const tamDa=p=>{const A=dtPoly(p)||1e-9;let x=0,y=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length],c=a[0]*b[1]-b[0]*a[1];x+=(a[0]+b[0])*c;y+=(a[1]+b[1])*c});return Math.abs(A)<1e-9?[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length]:[x/(6*A),y/(6*A)]};
 const TEN3={hop:'Hình hộp chữ nhật',lp:'Hình lập phương',ltg:'Lăng trụ đứng tam giác đều',llg:'Lăng trụ đứng lục giác đều',chop:'Hình chóp tứ giác đều',chop3:'Hình chóp tam giác đều',tdien:'Tứ diện đều',tru:'Hình trụ',non:'Hình nón',noncut:'Hình nón cụt',cau:'Hình cầu',bancau:'Nửa hình cầu'};
 const MAC3={hop:{a:6,b:4,c:3},lp:{a:4},ltg:{a:4,h:6},llg:{a:3,h:6},chop:{a:6,h:5},chop3:{a:6,h:5},tdien:{a:6},tru:{r:3,h:6},non:{r:3,h:6},noncut:{r:4,r2:2,h:5},cau:{r:4},bancau:{r:4}};
 const THAM3={hop:[['a','Chiều dài'],['b','Chiều rộng'],['c','Chiều cao']],lp:[['a','Cạnh']],ltg:[['a','Cạnh đáy'],['h','Chiều cao']],llg:[['a','Cạnh đáy'],['h','Chiều cao']],chop:[['a','Cạnh đáy'],['h','Chiều cao']],chop3:[['a','Cạnh đáy'],['h','Chiều cao']],tdien:[['a','Cạnh']],
  tru:[['r','Bán kính đáy'],['h','Chiều cao']],non:[['r','Bán kính đáy'],['h','Chiều cao']],noncut:[['r','Bán kính đáy lớn'],['r2','Bán kính đáy nhỏ'],['h','Chiều cao']],cau:[['r','Bán kính']],bancau:[['r','Bán kính']],lt:[['h','Chiều cao lăng trụ']],chopd:[['h','Chiều cao hình chóp']],xoay:[]};
 function meshLoft(b0,b1,h){const n=b0.length,V=[],F=[];b0.forEach(p=>V.push([p[0],0,p[1]]));(b1||b0).forEach(p=>V.push([p[0],h,p[1]]));F.push([...Array(n).keys()]);F.push([...Array(n).keys()].map(i=>2*n-1-i));for(let i=0;i<n;i++){const j=(i+1)%n;F.push([j,i,n+i,n+j])}return {V,F}}
 function meshChop(b,ap,h){const n=b.length,V=b.map(p=>[p[0],0,p[1]]);V.push([ap[0],h,ap[1]]);const F=[[...Array(n).keys()]];for(let i=0;i<n;i++)F.push([(i+1)%n,i,n]);return {V,F}}
 function meshXoay(pr,N){N=N||48;const V=[],idx=pr.map(([r,y])=>{if(Math.abs(r)<1e-9){V.push([0,y,0]);return [V.length-1]}const a=[];for(let k=0;k<N;k++){const t=k/N*2*Math.PI;a.push(V.push([r*Math.cos(t),y,r*Math.sin(t)])-1)}return a});
  const F=[];for(let i=0;i<pr.length;i++){const A=idx[i],B=idx[(i+1)%pr.length];if(A.length===1&&B.length===1)continue;
   for(let k=0;k<N;k++){const k1=(k+1)%N,a0=A[A.length===1?0:k],a1=A[A.length===1?0:k1],b0=B[B.length===1?0:k],b1=B[B.length===1?0:k1];if(A.length===1)F.push([a0,b0,b1]);else if(B.length===1)F.push([a0,b0,a1]);else F.push([a0,b0,b1,a1])}}
  return {V,F,idx}}
 function huong(V,F){let s=0;F.forEach(f=>{for(let i=1;i+1<f.length;i++){const a=V[f[0]],b=V[f[i]],c=V[f[i+1]];s+=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}});if(s<0)F.forEach(f=>f.reverse());return Math.abs(s)/6}
 const phap=(V,f)=>{let n=[0,0,0];for(let i=0;i<f.length;i++){const a=V[f[i]],b=V[f[(i+1)%f.length]];n[0]+=(a[1]-b[1])*(a[2]+b[2]);n[1]+=(a[2]-b[2])*(a[0]+b[0]);n[2]+=(a[0]-b[0])*(a[1]+b[1])}const L=Math.hypot(...n)||1;return n.map(x=>x/L)};
 /* dựng lưới + công thức cho mọi loại khối */
 function xayKhoi(sp,q){const L=sp.loai,d=sp.dv?' '+sp.dv:'',d2=sp.dv?' '+sp.dv+'²':'',d3=sp.dv?' '+sp.dv+'³':'';let m,ten='',cong='',nhan=[],day=null,ap=null,h=0,cong3=false,kt=null,soX=null;
  const v=k=>q[k]!=null?q[k]:sp[k];
  const lt=(b,hh,tenD)=>{day=b;h=hh;m=meshLoft(b,null,hh);const n=b.length;(tenD||[]).forEach((t,i)=>{nhan.push([i,t],[n+i,t+"'"])});kt='lt'},
   chop=(b,a2,hh,tenD,tenS)=>{day=b;ap=a2;h=hh;m=meshChop(b,a2,hh);(tenD||[]).forEach((t,i)=>nhan.push([i,t]));nhan.push([b.length,tenS||'S']);kt='chop'};
  const ABC=n=>'ABCDEFGH'.slice(0,n).split('');
  if(L==='hop'||L==='lp'){const a=v('a'),b=L==='lp'?a:v('b'),c=L==='lp'?a:v('c');lt([[0,0],[a,0],[a,b],[0,b]],c,ABC(4));
   ten=L==='lp'?'Hình lập phương cạnh '+fmt(a)+d:'Hình hộp chữ nhật '+fmt(a)+' × '+fmt(b)+' × '+fmt(c)+d;const xq=2*(a+b)*c;cong=`Diện tích xung quanh = (${fmt(a)} + ${fmt(b)}) × 2 × ${fmt(c)} = ${r2(xq)}${d2}. Diện tích toàn phần = ${r2(xq+2*a*b)}${d2}. Thể tích = ${fmt(a)} × ${fmt(b)} × ${fmt(c)} = ${r2(a*b*c)}${d3}. Đường chéo = √(a² + b² + c²) ≈ ${r2(Math.hypot(a,b,c))}${d}.`}
  else if(L==='ltg'||L==='llg'||L==='lt'){const b=L==='lt'?sp.day:daDeu(L==='ltg'?3:6,v('a')),hh=v('h');lt(b,hh,L==='lt'?sp.tenD:ABC(b.length));const S=Math.abs(dtPoly(b)),p=cvPoly(b);
   ten=L==='lt'?'Lăng trụ đứng đáy '+(sp.tenDay||'đa giác')+', cao '+fmt(hh)+d:TEN3[L]+' cạnh đáy '+fmt(v('a'))+d+', cao '+fmt(hh)+d;
   cong=`Diện tích đáy S ≈ ${r2(S)}${d2}. Chu vi đáy ≈ ${r2(p)}${d}. Diện tích xung quanh = chu vi đáy × chiều cao ≈ ${r2(p)} × ${fmt(hh)} ≈ ${r2(p*hh)}${d2}. Diện tích toàn phần = S xq + 2 × S đáy ≈ ${r2(p*hh+2*S)}${d2}. Thể tích = S đáy × h ≈ ${r2(S)} × ${fmt(hh)} ≈ ${r2(S*hh)}${d3}.`}
  else if(L==='chop'||L==='chop3'||L==='tdien'||L==='chopd'){const a=v('a'),b=L==='chopd'?sp.day:daDeu(L==='chop'?4:3,a),hh=L==='tdien'?a*Math.sqrt(2/3):v('h'),c=L==='chopd'&&sp.dinh?sp.dinh:tamDa(b);
   chop(b,c,hh,L==='chopd'?sp.tenD:ABC(b.length),'S');const S=Math.abs(dtPoly(b));let xq=0;b.forEach((p,i)=>{const q2=b[(i+1)%b.length],u=[q2[0]-p[0],0,q2[1]-p[1]],w=[c[0]-p[0],hh,c[1]-p[1]];xq+=Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])/2});
   ten=L==='chopd'?'Hình chóp đáy '+(sp.tenDay||'đa giác')+', cao '+fmt(hh)+d:TEN3[L]+(L==='tdien'?' cạnh '+fmt(a)+d:' cạnh đáy '+fmt(a)+d+', cao '+fmt(hh)+d);
   const tdg=L==='chop'?Math.sqrt(hh*hh+a*a/4):L==='chop3'||L==='tdien'?Math.sqrt(hh*hh+(a*Math.sqrt(3)/6)**2):0;
   cong=(tdg?`Trung đoạn ≈ ${r2(tdg)}${d}. Diện tích xung quanh = nửa chu vi đáy × trung đoạn ≈ ${r2(xq)}${d2}. `:`Diện tích xung quanh (tổng các mặt bên) ≈ ${r2(xq)}${d2}. `)+`Diện tích đáy ≈ ${r2(S)}${d2}. Thể tích = 1/3 × S đáy × h ≈ 1/3 × ${r2(S)} × ${r2(hh)} ≈ ${r2(S*hh/3)}${d3}.`}
  else if(L==='tru'||L==='non'||L==='noncut'){const r=v('r'),hh=v('h'),rr=L==='noncut'?Math.min(v('r2'),r):0;cong3=true;h=hh;
   m=meshXoay(L==='tru'?[[0,0],[r,0],[r,hh],[0,hh]]:L==='non'?[[0,0],[r,0],[0,hh]]:[[0,0],[r,0],[rr,hh],[0,hh]]);kt=L==='noncut'?null:L;
   ten=TEN3[L]+(L==='noncut'?' bán kính đáy '+fmt(r)+d+' và '+fmt(rr)+d:' bán kính '+fmt(r)+d)+', cao '+fmt(hh)+d;const l=Math.sqrt((r-rr)**2+hh*hh);
   cong=L==='tru'?`Chu vi đáy = 2 × 3,14 × r ≈ ${r2(2*3.14*r)}${d}. Diện tích xung quanh = 2 × 3,14 × r × h ≈ ${r2(2*3.14*r*hh)}${d2}. Diện tích toàn phần ≈ ${r2(2*3.14*r*hh+2*3.14*r*r)}${d2}. Thể tích = 3,14 × r² × h ≈ ${r2(3.14*r*r*hh)}${d3}.`
    :L==='non'?`Đường sinh l = √(r² + h²) ≈ ${r2(l)}${d}. Diện tích xung quanh = 3,14 × r × l ≈ ${r2(3.14*r*l)}${d2}. Thể tích = 1/3 × 3,14 × r² × h ≈ ${r2(3.14*r*r*hh/3)}${d3}.`
    :`Đường sinh l ≈ ${r2(l)}${d}. Diện tích xung quanh = 3,14 × (R + r) × l ≈ ${r2(3.14*(r+rr)*l)}${d2}. Thể tích = 1/3 × 3,14 × h × (R² + R·r + r²) ≈ ${r2(3.14*hh*(r*r+r*rr+rr*rr)/3)}${d3}.`}
  else if(L==='cau'||L==='bancau'){const r=v('r'),n=24,pr=[];cong3=true;if(L==='cau')for(let i=0;i<=n;i++){const t=i/n*Math.PI;pr.push([r*Math.sin(t),-r*Math.cos(t)])}else{pr.push([0,0]);for(let i=0;i<=n/2;i++){const t=i/(n/2)*Math.PI/2;pr.push([r*Math.cos(t),r*Math.sin(t)])}}
   m=meshXoay(pr);ten=TEN3[L]+' bán kính '+fmt(r)+d;cong=L==='cau'?`Diện tích mặt cầu = 4 × 3,14 × r² ≈ ${r2(4*3.14*r*r)}${d2}. Thể tích = 4/3 × 3,14 × r³ ≈ ${r2(4/3*3.14*r*r*r)}${d3}.`:`Diện tích mặt cong = 2 × 3,14 × r² ≈ ${r2(2*3.14*r*r)}${d2}. Thể tích = 2/3 × 3,14 × r³ ≈ ${r2(2/3*3.14*r*r*r)}${d3}.`}
  else if(L==='xoay'){const pr=sp.pr;cong3=true;m=meshXoay(pr);(sp.tenPr||[]).forEach((t,i)=>{if(t&&m.idx[i].length===1)nhan.push([m.idx[i][0],t])});
   let Vx=0,Sx=0;pr.forEach((p,i)=>{const q2=pr[(i+1)%pr.length];Vx+=(q2[1]-p[1])*(p[0]*p[0]+p[0]*q2[0]+q2[0]*q2[0]);if(Math.abs(p[0])>1e-9||Math.abs(q2[0])>1e-9)Sx+=(Math.abs(p[0])+Math.abs(q2[0]))*Math.hypot(q2[0]-p[0],q2[1]-p[1])});Vx=Math.abs(Vx)*Math.PI/3;Sx*=Math.PI;soX=[Vx,Sx];
   const ng=pr.filter(p=>Math.abs(p[0])>1e-9);let goi='';if(ng.length===2&&Math.abs(ng[0][0]-ng[1][0])<1e-9){goi=` Đây chính là hình trụ bán kính ${r2(ng[0][0])}${d}, chiều cao ${r2(Math.abs(ng[0][1]-ng[1][1]))}${d}.`}
   else if(ng.length===1){const ys=pr.map(p=>p[1]);goi=` Đây chính là hình nón bán kính ${r2(ng[0][0])}${d}, chiều cao ${r2(Math.max(...ys)-Math.min(...ys))}${d}.`}
   ten='Khối tròn xoay tạo khi quay '+(sp.tenDay||'hình')+' quanh '+(sp.truc||'trục');cong=`Thể tích ≈ ${r2(Vx)}${d3}. Diện tích mặt ngoài ≈ ${r2(Sx)}${d2}.`+goi+(sp.haiPhia?' (Hình nằm ở hai phía trục quay – kết quả gần đúng.)':'')}
  huong(m.V,m.F);const so=[],add=(k,t2,x,mu)=>{if(isFinite(x))so.push({k,t:t2,v:x,mu})},pi=3.14;
  if(day&&kt==='lt'){const S=Math.abs(dtPoly(day)),p=cvPoly(day);add('sd','Diện tích đáy',S,2);add('cvd','Chu vi đáy',p,1);add('h','Chiều cao',h,1);add('xq','Diện tích xung quanh',p*h,2);add('tp','Diện tích toàn phần',p*h+2*S,2);add('V','Thể tích',S*h,3);if(L==='hop'||L==='lp'){const a=v('a'),b=L==='lp'?a:v('b'),c=L==='lp'?a:v('c');add('cheo','Đường chéo khối',Math.hypot(a,b,c),1)}}
  else if(day&&kt==='chop'){const S=Math.abs(dtPoly(day));let xq=0;day.forEach((p2,i)=>{const q2=day[(i+1)%day.length],u=[q2[0]-p2[0],0,q2[1]-p2[1]],w=[ap[0]-p2[0],h,ap[1]-p2[1]];xq+=Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])/2});add('sd','Diện tích đáy',S,2);add('cvd','Chu vi đáy',cvPoly(day),1);add('h','Chiều cao',h,1);add('cb','Cạnh bên ('+(nhan[0]?nhan[nhan.length-1][1]+nhan[0][1]:'SA')+')',Math.hypot(day[0][0]-ap[0],h,day[0][1]-ap[1]),1);if(L!=='chopd'){const a=v('a'),n=day.length,rI=a/(2*Math.tan(Math.PI/n));add('td','Trung đoạn',Math.hypot(h,rI),1)}add('xq','Diện tích xung quanh',xq,2);add('tp','Diện tích toàn phần',xq+S,2);add('V','Thể tích',S*h/3,3)}
  else if(L==='tru'||L==='non'||L==='noncut'){const r=v('r'),hh=v('h'),rr=L==='noncut'?Math.min(v('r2'),r):0,l=Math.hypot(r-rr,hh);add('r','Bán kính đáy',r,1);add('h','Chiều cao',hh,1);if(L!=='tru')add('l','Đường sinh',l,1);add('sd','Diện tích đáy',pi*r*r,2);add('cvd','Chu vi đáy',2*pi*r,1);
   const xq=L==='tru'?2*pi*r*hh:L==='non'?pi*r*l:pi*(r+rr)*l;add('xq','Diện tích xung quanh',xq,2);add('tp','Diện tích toàn phần',xq+pi*r*r+(L==='tru'?pi*r*r:pi*rr*rr),2);add('V','Thể tích',L==='tru'?pi*r*r*hh:L==='non'?pi*r*r*hh/3:pi*hh*(r*r+r*rr+rr*rr)/3,3)}
  else if(L==='cau'||L==='bancau'){const r=v('r');add('r','Bán kính',r,1);if(L==='cau')add('xq','Diện tích mặt cầu',4*pi*r*r,2);else{add('xq','Diện tích mặt cong',2*pi*r*r,2);add('tp','Diện tích toàn phần',3*pi*r*r,2)}add('V','Thể tích',(L==='cau'?4/3:2/3)*pi*r*r*r,3)}
  else if(soX){add('V','Thể tích',soX[0],3);add('tp','Diện tích mặt ngoài',soX[1],2)}
  return {so,V:m.V,F:m.F,ten,cong,nhan,day,ap,h,cong3,kt,vong:m.idx?m.idx.filter(a=>a.length>1):null}}
 function taoKhoi(sp){const L=sp.loai,ds3=THAM3[L]||[];let q={};ds3.forEach(([k])=>{if(sp[k]!=null)q[k]=sp[k];else if(MAC3[L]&&MAC3[L][k]!=null)q[k]=MAC3[L][k]});
  let K=xayKhoi(sp,q),khoa='';let V=K.V,Fc=K.F;
  const bao=()=>{const mn=[0,1,2].map(k=>Math.min(...V.map(v=>v[k]))),mx=[0,1,2].map(k=>Math.max(...V.map(v=>v[k])));return {ce:mn.map((v,k)=>(v+mx[k])/2),R:Math.max(...V.map(v=>Math.hypot(v[0]-(mn[0]+mx[0])/2,v[1]-(mn[1]+mx[1])/2,v[2]-(mn[2]+mx[2])/2)))||1}};
  let {ce,R}=bao();const R0=R;let canh=null,canhM=null;
  const dungCanh=()=>{const M=new Map(),N=Fc.map(f=>phap(V,f));Fc.forEach((f,i)=>f.forEach((a,j)=>{const b=f[(j+1)%f.length];if(a===b)return;const k=a<b?a+'_'+b:b+'_'+a;if(!M.has(k))M.set(k,{a,b,f:[]});M.get(k).f.push(i)}));
   canhM=M;canh=[...M.values()].map(e=>{const s=e.f.length<2||(N[e.f[0]][0]*N[e.f[1]][0]+N[e.f[0]][1]*N[e.f[1]][1]+N[e.f[0]][2]*N[e.f[1]][2])<Math.cos(25*Math.PI/180);return Object.assign(e,{sac:s})})};dungCanh();
  const capNhat=s=>{const qq={};ds3.forEach(([k])=>{if(s[k]!=null)qq[k]=s[k]});const kk=JSON.stringify(qq);if(kk===khoa)return;khoa=kk;if(!Object.keys(qq).length&&K)return;q=Object.assign({},q,qq);K=xayKhoi(sp,q);V=K.V;Fc=K.F;({ce,R}=bao());dungCanh()};
  let goc={ay:35,ax:22},keo=null,quay=false,truc=false,tenDinh=true,khai=false,trong=1,cvRef=null,U=[],UP=[],H3=[],prj=null,catL=null,lastSc=1,lastA=[0,0],gz=null,keoT=null,keoN=null,chonC=null,chonF=null,tachK=0,tachT=0,soChon=(()=>{try{return new Set(JSON.parse(localStorage.getItem('tlgv_mv_so3')||'["V"]'))}catch(_){return new Set(['V'])}})(),mc3=null,mcTen=[],he=null,hienTD=false,dienHe=null;
  const giai=r=>{if(!r)return [0,0,0];if(r.dv){const o=giai(he?he.o:null);return o.map((x,i)=>x+r.dv[i])}if(r.d){const o=giai(r.d[0]),a=giai(r.d[1]),b=giai(r.d[2]);return o.map((x,i)=>x+(b[i]-a[i])*r.s)}if(r.v!=null)return V[r.v]||[0,0,0];if(r.c){const s=[0,0,0];r.c.forEach(i=>{s[0]+=V[i][0];s[1]+=V[i][1];s[2]+=V[i][2]});return s.map(x=>x/r.c.length)}if(r.l)return lerp3(giai(r.l[0]),giai(r.l[1]),r.t);if(r.p!=null)return UP[r.p]?giai(UP[r.p].r):[0,0,0];return r.x||[0,0,0]};
  const sub3=(a,b)=>a.map((x,i)=>x-b[i]),dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nz3=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};
  function coSo(){if(!he)return {O:[0,0,0],ex:[1,0,0],ey:[0,0,-1],ez:[0,1,0]};const O3=giai(he.o);let ex=sub3(giai(he.x),O3);if(Math.hypot(...ex)<1e-9)ex=[1,0,0];ex=nz3(ex);let ey=null;
   if(he.y){const v=sub3(giai(he.y),O3),w=sub3(v,ex.map(x=>x*dot3(v,ex)));if(Math.hypot(...w)>1e-6*R)ey=nz3(w)}
   if(!ey&&he.z){const v=sub3(giai(he.z),O3),w=sub3(v,ex.map(x=>x*dot3(v,ex)));if(Math.hypot(...w)>1e-6*R)ey=crs3(nz3(w),ex)}
   if(!ey){let u=[0,1,0];if(Math.abs(dot3(u,ex))>.95)u=[0,0,-1];const ez0=nz3(sub3(u,ex.map(x=>x*dot3(u,ex))));ey=crs3(ez0,ex)}return {O:O3,ex,ey,ez:crs3(ex,ey)}}
  function catN(n,c0){const ds=V.map(v=>dot3(n,v)-c0),e=1e-7*R,pts=[];canh.forEach(({a,b})=>{const da=ds[a],db=ds[b];if(Math.abs(da)<e)pts.push(V[a]);if(Math.abs(db)<e)pts.push(V[b]);if(Math.abs(da)>=e&&Math.abs(db)>=e&&da*db<0){const t2=da/(da-db);pts.push(lerp3(V[a],V[b],t2))}});
   const u=[];pts.forEach(p=>{if(!u.some(q=>dist3(p,q)<1e-5*R))u.push(p)});if(u.length<3)return null;const m=[0,1,2].map(k=>u.reduce((s2,p)=>s2+p[k],0)/u.length),E1=nz3(sub3(u[0],m)),E2=crs3(n,E1);u.sort((p,q)=>{const a1=Math.atan2(dot3(sub3(p,m),E2),dot3(sub3(p,m),E1)),a2=Math.atan2(dot3(sub3(q,m),E2),dot3(sub3(q,m),E1));return a1-a2});return u}
  const dtDa3=u=>{const m=[0,1,2].map(k=>u.reduce((s2,p)=>s2+p[k],0)/u.length);let S2=0;u.forEach((p,i)=>{S2+=Math.hypot(...crs3(sub3(p,m),sub3(u[(i+1)%u.length],m)))/2});return S2};
  const cvDa3=u=>u.reduce((s2,p,i)=>s2+dist3(p,u[(i+1)%u.length]),0);
  function catTD(){if(!mc3)return null;const [p1,p2,p3]=mc3.map(giai),n=crs3(sub3(p2,p1),sub3(p3,p1));if(Math.hypot(...n)<1e-9*R*R)return null;const nn=nz3(n);return catN(nn,dot3(nn,p1))}
  function matPhang(s){if(mc3){const td=catTD();if(td){const [p1,p2,p3]=mc3.map(giai),n=nz3(crs3(sub3(p2,p1),sub3(p3,p1)));return {n,c0:dot3(n,p1),cap:td}}}
   if(s.mc){const n=s.mc===1?[0,1,0]:s.mc===2?[1,0,0]:nz3([1,1,1]),ds=V.map(v=>dot3(n,sub3(v,ce))),lo=Math.min(...ds),hi=Math.max(...ds),c=lo+(hi-lo)*(s.vt+1)/2*0.999+(hi-lo)*0.0005+dot3(n,ce),cap=catN(n,c);return cap?{n,c0:c,cap}:null}return null}
  function catDa(pts,n,c0,sg){const out=[],e=1e-9*R,dd=pts.map(p=>sg*(dot3(n,p)-c0));for(let i=0;i<pts.length;i++){const j=(i+1)%pts.length,a=pts[i],b=pts[j],da=dd[i],db=dd[j];if(da>=-e)out.push(a);if((da>e&&db<-e)||(da<-e&&db>e)){out.push(lerp3(a,b,da/(da-db)))}}return out}
  const trenDoan=(p,a,b)=>{const ab=sub3(b,a),L2=dot3(ab,ab)||1,t2=dot3(sub3(p,a),ab)/L2;if(t2<-1e-6||t2>1+1e-6)return false;return dist3(p,lerp3(a,b,t2))<1e-6*R};
  const tenDa=n=>n===3?'tam giác':n===4?'tứ giác':n===5?'ngũ giác':n===6?'lục giác':n>12?'hình có cạnh cong':'đa giác '+n+' cạnh';
  const tenTD=td=>{const e=1e-6*R,used=new Set(K.nhan.map(n=>n[1]).concat(UP.map(u=>u.ten),mcTen)),pool='STUVXYZIKEFGHMNJL'.split('').filter(c=>!used.has(c));let pi=0;return td.map(p=>{const n=K.nhan.find(([i])=>V[i]&&dist3(V[i],p)<e);if(n)return {t:n[1],moi:0};const u=UP.find(u2=>dist3(giai(u2.r),p)<e);if(u)return {t:u.ten,moi:0};const k=mc3?mc3.findIndex(r=>dist3(giai(r),p)<e):-1;if(k>=0)return {t:mcTen[k]||'',moi:0};return {t:pool[pi++]||'?',moi:1}})};
  const tenTai=p=>{const e=1e-6*R,n=K.nhan.find(([i])=>V[i]&&dist3(V[i],p)<e);if(n)return n[1];const u=UP.find(u2=>dist3(giai(u2.r),p)<e);if(u)return u.ten;if(mc3){const k=mc3.findIndex(r=>dist3(giai(r),p)<e);if(k>=0)return mcTen[k]||'';const td=catTD();if(td){const j=td.findIndex(q=>dist3(q,p)<e);if(j>=0)return tenTD(td)[j].t}}return ''};
  const toaDo3=p=>{const c=coSo(),d=sub3(p,c.O);return [dot3(d,c.ex),dot3(d,c.ey),dot3(d,c.ez)]};
  const tdStr=p=>'('+toaDo3(p).map(x=>{const r=Math.round(x*100)/100;return String(Math.abs(r)<1e-9?0:r).replace('.',',')}).join('; ')+')';
  const dsDiemTen=()=>K.nhan.map(([i,t])=>({k:'v:'+i,t,r:{v:i}})).concat(UP.map((u,i)=>({k:'p:'+i,t:u.ten,r:{p:i}})));
  const refKey=r=>r?(r.v!=null?'v:'+r.v:r.p!=null?'p:'+r.p:'u'):'';const keyRef=k=>{if(!k)return null;const [a,b]=k.split(':');return a==='v'?{v:+b}:a==='p'?{p:+b}:null};
  const keDinh=i=>{const s=new Set();canh.forEach(e=>{if(!e.sac)return;if(e.a===i)s.add(e.b);if(e.b===i)s.add(e.a)});return [...s]};
  const tenDung=()=>new Set(K.nhan.map(n=>n[1]).concat(UP.map(u=>u.ten)));
  const tenMoi=pref=>{const d=tenDung();for(const c of (pref||'')+'MNPQIKEFGHOTUVXYZ')if(!d.has(c))return c;let i=1;while(d.has('M'+i))i++;return 'M'+i};
  function diem3(r,ten,moi){const p=giai(r),e=1e-6*R;const nv=K.nhan.find(([i])=>V[i]&&dist3(V[i],p)<e);if(nv)return {ten:nv[1],r:{v:nv[0]}};const iu=UP.findIndex(u=>dist3(giai(u.r),p)<e);if(iu>=0)return {ten:UP[iu].ten,r:{p:iu}};
   const t2=ten&&!tenDung().has(ten)?ten:tenMoi(r.c?'O':'');UP.push({r,ten:t2});moi.n++;return {ten:t2,r:{p:UP.length-1}}}
  function catPhang(s){if(!s.mc)return null;const n=s.mc===1?[0,1,0]:s.mc===2?[1,0,0]:[1,1,1].map(x=>x/Math.sqrt(3));const ds=V.map(v=>n[0]*(v[0]-ce[0])+n[1]*(v[1]-ce[1])+n[2]*(v[2]-ce[2])),lo=Math.min(...ds),hi=Math.max(...ds),c0=lo+(hi-lo)*(s.vt+1)/2*0.999+(hi-lo)*0.0005;
   const pts=[];canh.forEach(({a,b})=>{const da=ds[a]-c0,db=ds[b]-c0;if(da*db<0){const t=da/(da-db);pts.push(V[a].map((x,j)=>x+(V[b][j]-x)*t))}});
   if(pts.length<3)return null;const m=[0,1,2].map(k=>pts.reduce((u,p)=>u+p[k],0)/pts.length);const u=Math.abs(n[0])<.9?[1,0,0]:[0,1,0];const e1=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],L1=Math.hypot(...e1),E1=e1.map(x=>x/L1),E2=[n[1]*E1[2]-n[2]*E1[1],n[2]*E1[0]-n[0]*E1[2],n[0]*E1[1]-n[1]*E1[0]];
   const an=p=>Math.atan2(...[E2,E1].map(e=>e.reduce((s2,x,k)=>s2+x*(p[k]-m[k]),0)));pts.sort((p,q2)=>an(p)-an(q2));
   return pts.filter((p,i)=>i===0||Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1],p[2]-pts[i-1][2])>1e-6*R)}
  /* hình khai triển */
  function veKT(g,W,H){const S=[],nhanKT=[];let ghi='';const d=sp.dv?' '+sp.dv:'';
   const lom=b=>{let s=0;return b.some((p,i)=>{const q=b[(i+1)%b.length],r=b[(i+2)%b.length],c=(q[0]-p[0])*(r[1]-q[1])-(q[1]-p[1])*(r[0]-q[0]);if(Math.abs(c)<1e-9)return false;if(!s)s=Math.sign(c);return Math.sign(c)!==s})};
   if(K.kt==='lt'&&lom(K.day)){let b=K.day.map(p=>p.slice());if(dtPoly(b)<0)b.reverse();const n=b.length,hh=K.h,A0=b[0],B0=b[1],L0=Math.hypot(B0[0]-A0[0],B0[1]-A0[1])||1,u=[(B0[0]-A0[0])/L0,(B0[1]-A0[1])/L0],tf=(p,dy,lat)=>{const w=[p[0]-A0[0],p[1]-A0[1]],x=w[0]*u[0]+w[1]*u[1],y=-w[0]*u[1]+w[1]*u[0];return [x,(lat?-y:y)+dy]};
    let x=0;b.forEach((A,i)=>{const B=b[(i+1)%n],l=Math.hypot(B[0]-A[0],B[1]-A[1]);S.push({p:[[x,0],[x+l,0],[x+l,hh],[x,hh]],c:'rgba(94,234,212,.30)'});x+=l});
    S.push({p:b.map(p=>tf(p,0,1)),c:'rgba(96,165,250,.35)'},{p:b.map(p=>tf(p,hh,0)),c:'rgba(96,165,250,.35)'});ghi='Hình khai triển: các mặt bên trải thành dải hình chữ nhật dài = chu vi đáy ≈ '+r2(x)+d+', cao '+fmt(hh)+d+' + 2 mặt đáy'}
   else if(K.kt==='lt'||K.kt==='chop'){let b=K.day.map(p=>p.slice());if(dtPoly(b)<0)b.reverse();const n=b.length,hh=K.h;S.push({p:b,c:'rgba(96,165,250,.35)'});
    b.forEach((A,i)=>{const B=b[(i+1)%n],dx=B[0]-A[0],dy=B[1]-A[1],Lc=Math.hypot(dx,dy)||1,u=[dx/Lc,dy/Lc],no=[dy/Lc,-dx/Lc];
     if(K.kt==='lt'){S.push({p:[A,B,[B[0]+no[0]*hh,B[1]+no[1]*hh],[A[0]+no[0]*hh,A[1]+no[1]*hh]],c:'rgba(94,234,212,.30)'});if(i===0){const rf=p=>{const w=[p[0]-A[0],p[1]-A[1]],t=w[0]*u[0]+w[1]*u[1],s2=w[0]*no[0]+w[1]*no[1];return [A[0]+u[0]*t-no[0]*s2+no[0]*hh,A[1]+u[1]*t-no[1]*s2+no[1]*hh]};S.push({p:b.map(rf),c:'rgba(96,165,250,.35)'})}}
     else{const ra=Math.hypot(A[0]-K.ap[0],A[1]-K.ap[1],hh),rb=Math.hypot(B[0]-K.ap[0],B[1]-K.ap[1],hh),a2=(ra*ra-rb*rb+Lc*Lc)/(2*Lc),h2=Math.sqrt(Math.max(0,ra*ra-a2*a2));S.push({p:[A,B,[A[0]+u[0]*a2+no[0]*h2,A[1]+u[1]*a2+no[1]*h2]],c:'rgba(94,234,212,.30)'})}});
    ghi=K.kt==='lt'?'Hình khai triển: 2 mặt đáy + '+n+' mặt bên hình chữ nhật (chiều cao '+fmt(hh)+d+')':'Hình khai triển: 1 mặt đáy + '+n+' mặt bên hình tam giác'}
   else if(K.kt==='tru'){const r=q.r,hh=q.h,c=2*Math.PI*r;S.push({p:[[0,0],[c,0],[c,hh],[0,hh]],c:'rgba(94,234,212,.30)'});const ci=(x,y)=>[...Array(48)].map((_,i)=>[x+r*Math.cos(i/48*2*Math.PI),y+r*Math.sin(i/48*2*Math.PI)]);S.push({p:ci(c/2,-r),c:'rgba(96,165,250,.35)'},{p:ci(c/2,hh+r),c:'rgba(96,165,250,.35)'});
    ghi=`Mặt xung quanh trải ra là hình chữ nhật: dài = chu vi đáy ≈ ${r2(c)}${d}, rộng = chiều cao ${fmt(hh)}${d}`}
   else if(K.kt==='non'){const r=q.r,hh=q.h,l=Math.hypot(r,hh),th=2*Math.PI*r/l,pts=[[0,0]];for(let i=0;i<=48;i++){const t=Math.PI/2-th/2+i/48*th;pts.push([l*Math.cos(t),l*Math.sin(t)])}S.push({p:pts,c:'rgba(94,234,212,.30)'});S.push({p:[...Array(48)].map((_,i)=>[r*Math.cos(i/48*2*Math.PI),l+r+r*Math.sin(i/48*2*Math.PI)]),c:'rgba(96,165,250,.35)'});
    ghi=`Mặt xung quanh trải ra là hình quạt bán kính l ≈ ${r2(l)}${d}, góc ở tâm ≈ ${r2(th*180/Math.PI)}°`}
   else{chu(g,'Khối này không có hình khai triển phẳng',W/2,H/2,C.mute,17);return}
   const all=S.flatMap(s=>s.p),x0=Math.min(...all.map(p=>p[0])),x1=Math.max(...all.map(p=>p[0])),y0=Math.min(...all.map(p=>p[1])),y1=Math.max(...all.map(p=>p[1])),sc=Math.min((W-60)/(x1-x0||1),(H-110)/(y1-y0||1)),ox=W/2-(x0+x1)/2*sc,oy=H/2+10+(y0+y1)/2*sc;
   S.forEach(s=>{g.beginPath();s.p.forEach((p,i)=>i?g.lineTo(ox+p[0]*sc,oy-p[1]*sc):g.moveTo(ox+p[0]*sc,oy-p[1]*sc));g.closePath();g.fillStyle=s.c;g.fill();g.strokeStyle=C.mint;g.lineWidth=2;g.stroke()});
   chu(g,'📄 '+K.ten,16,24,C.ink,16,'left');chu(g,ghi,W/2,H-20,C.gold,15)}
  function ve(g,W,H,s){capNhat(s);nen(g,W,H);if(khai)return veKT(g,W,H);const ay=goc.ay*Math.PI/180,ax=goc.ax*Math.PI/180,sc=Math.min(W,H)*.36/R0*s.zm/10;lastSc=sc;lastA=[ay,ax];
   const rot=v=>{const x=v[0]-ce[0],y=v[1]-ce[1],z=v[2]-ce[2],X1=x*Math.cos(ay)-z*Math.sin(ay),Z1=x*Math.sin(ay)+z*Math.cos(ay);return [X1,y*Math.cos(ax)-Z1*Math.sin(ax),y*Math.sin(ax)+Z1*Math.cos(ax)]};
   const P=v=>{const r=rot(v);return [W/2+r[0]*sc,H*.52-r[1]*sc,r[2]]};const Q=V.map(P),RV=V.map(rot);prj=P;
   const N=Fc.map(f=>{let n=[0,0,0];for(let i=0;i<f.length;i++){const a=RV[f[i]],b=RV[f[(i+1)%f.length]];n[0]+=(a[1]-b[1])*(a[2]+b[2]);n[1]+=(a[2]-b[2])*(a[0]+b[0]);n[2]+=(a[0]-b[0])*(a[1]+b[1])}const l=Math.hypot(...n)||1;return n.map(x=>x/l)});
   const pl=tachK>0?matPhang(s):null;
   if(pl){const d=tachK*R0*.3,Ld2=nz3([-.42,.62,-.66]),polys=[];
    Fc.forEach(f=>{const pts=f.map(i=>V[i]),sh=[];f.forEach((a2,i)=>{const b2=f[(i+1)%f.length],e2=canhM.get(a2<b2?a2+'_'+b2:b2+'_'+a2);if(e2&&e2.sac)sh.push([V[a2],V[b2]])});[1,-1].forEach(sg=>{const c=catDa(pts,pl.n,pl.c0,sg);if(c.length>=3)polys.push({p:c,sg,sh})})});
    [1,-1].forEach(sg=>polys.push({p:sg>0?pl.cap.slice().reverse():pl.cap.slice(),sg,cap:1}));
    const it=polys.map(o=>{const sh3=pl.n.map(x=>x*d*o.sg),pp=o.p.map(p3=>p3.map((x,i)=>x+sh3[i])),rr=pp.map(rot),q=pp.map(P);let n=[0,0,0];for(let i=0;i<rr.length;i++){const a2=rr[i],b2=rr[(i+1)%rr.length];n[0]+=(a2[1]-b2[1])*(a2[2]+b2[2]);n[1]+=(a2[2]-b2[2])*(a2[0]+b2[0]);n[2]+=(a2[0]-b2[0])*(a2[1]+b2[1])}n=nz3(n);return Object.assign(o,{q,n,z:q.reduce((u,x)=>u+x[2],0)/q.length})}).filter(o=>o.n[2]<0).sort((x,y)=>y.z-x.z);
    it.forEach(o=>{const li=Math.max(0,-dot3(o.n,Ld2)),b2=.35+.65*li;g.beginPath();o.q.forEach((x,i)=>i?g.lineTo(x[0],x[1]):g.moveTo(x[0],x[1]));g.closePath();g.fillStyle=o.cap?`hsla(330,75%,${(45+b2*20).toFixed(0)}%,.92)`:`hsla(172,50%,${(14+b2*40).toFixed(1)}%,.94)`;g.fill();
     if(o.cap){g.strokeStyle='#fbcfe8';g.lineWidth=2.4;g.stroke()}else{if(K.cong3){g.strokeStyle=g.fillStyle;g.lineWidth=.8;g.stroke()}o.p.forEach((a3,i)=>{const b3=o.p[(i+1)%o.p.length],trenMP=Math.abs(dot3(pl.n,a3)-pl.c0)<1e-6*R&&Math.abs(dot3(pl.n,b3)-pl.c0)<1e-6*R,sac=o.sh.some(([u,w])=>trenDoan(a3,u,w)&&trenDoan(b3,u,w));if(!trenMP&&!sac)return;g.strokeStyle=trenMP?'#fbcfe8':C.mint;g.lineWidth=2.3;g.beginPath();g.moveTo(o.q[i][0],o.q[i][1]);g.lineTo(o.q[(i+1)%o.q.length][0],o.q[(i+1)%o.q.length][1]);g.stroke()})}});
    if(tenDinh){const c0=P(ce);K.nhan.forEach(([i,t2])=>{const dd=dot3(pl.n,V[i])-pl.c0,sg=dd>1e-6*R?1:dd<-1e-6*R?-1:0;const sgs=sg?[sg]:[1,-1];sgs.forEach(s2=>{const p=P(V[i].map((x,k)=>x+pl.n[k]*d*s2)),dx=p[0]-c0[0],dy=p[1]-c0[1],l=Math.hypot(dx,dy)||1;g.fillStyle=C.gold;g.beginPath();g.arc(p[0],p[1],3.5,0,7);g.fill();chu(g,t2,p[0]+dx/l*16,p[1]+dy/l*16,C.gold,15)})});
     if(mc3){const tt=tenTD(pl.cap);pl.cap.forEach((p3,i)=>{if(K.nhan.some(([j])=>dist3(V[j],p3)<1e-6*R))return;[1,-1].forEach(s2=>{const p=P(p3.map((x,k)=>x+pl.n[k]*d*s2));g.fillStyle='#fbcfe8';g.beginPath();g.arc(p[0],p[1],4,0,7);g.fill();chu(g,tt[i].t,p[0]+10,p[1]-12,'#f9a8d4',14,'left')})})}}
    chu(g,K.ten,16,24,C.ink,17,'left');chu(g,'↔ Đang tách khối theo mặt cắt – bấm “Tách theo mặt cắt” lần nữa để ghép lại',W/2,H-22,'#f9a8d4',14);prj=null;return}
   const truoc=N.map(n=>n[2]<0),Ld=[-.42,.62,-.66];
   const ord=Fc.map((f,i)=>i).sort((i,j)=>Fc[j].reduce((u,k)=>u+Q[k][2],0)/Fc[j].length-Fc[i].reduce((u,k)=>u+Q[k][2],0)/Fc[i].length);
   
   ord.forEach(i=>{const f=Fc[i];if(!truoc[i]&&trong)return;const n=N[i],li=Math.max(0,-(n[0]*Ld[0]+n[1]*Ld[1]+n[2]*Ld[2])/Math.hypot(...Ld)),b=.35+.65*li;g.beginPath();f.forEach((k,j)=>j?g.lineTo(Q[k][0],Q[k][1]):g.moveTo(Q[k][0],Q[k][1]));g.closePath();
    g.fillStyle=trong?`rgba(94,234,212,${(.05+.13*b).toFixed(3)})`:`hsl(172,${K.cong3?55:50}%,${(14+b*40).toFixed(1)}%)`;g.fill();if(!trong&&K.cong3){g.strokeStyle=g.fillStyle;g.lineWidth=.8;g.stroke()}});
   canh.forEach(e=>{const fs=e.f,vis=fs.some(i=>truoc[i]),sil=fs.length===2&&truoc[fs[0]]!==truoc[fs[1]];if(!(e.sac||sil))return;const A=Q[e.a],B=Q[e.b];
    if(vis&&(e.sac||sil)){g.strokeStyle=C.mint;g.lineWidth=2.3;g.setLineDash([])}else if(trong&&e.sac){g.strokeStyle='rgba(94,234,212,.45)';g.lineWidth=1.3;g.setLineDash([6,5])}else return;g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()});g.setLineDash([]);
   const td=catTD();if(td){g.beginPath();td.forEach((p,i)=>{const q2=P(p);i?g.lineTo(q2[0],q2[1]):g.moveTo(q2[0],q2[1])});g.closePath();g.fillStyle='rgba(244,114,182,.42)';g.fill();g.strokeStyle='#f9a8d4';g.lineWidth=2.6;g.stroke();
    mc3.forEach((r,k)=>{const q2=P(giai(r));g.fillStyle='#f472b6';g.beginPath();g.arc(q2[0],q2[1],keoN&&keoN.loai==='mc'&&keoN.i===k?8:6,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke();if(r.v==null&&r.p==null)chu(g,mcTen[k]||'',q2[0]+11,q2[1]-12,'#f9a8d4',15,'left')});
    const tt=tenTD(td),c0=P(ce),tdN=tt.map(x=>x.t).join('');td.forEach((p3,i)=>{const q2=P(p3),q3=P(td[(i+1)%td.length]);if(tt[i].moi){g.fillStyle='#fbcfe8';g.beginPath();g.arc(q2[0],q2[1],5,0,7);g.fill();g.strokeStyle='#db2777';g.lineWidth=1.5;g.stroke();const dx=q2[0]-c0[0],dy=q2[1]-c0[1],l=Math.hypot(dx,dy)||1;chu(g,tt[i].t,q2[0]+dx/l*16,q2[1]+dy/l*16,'#f9a8d4',15)}
     if(soChon.has('canh')||s.__kq){const mx=(q2[0]+q3[0])/2,my=(q2[1]+q3[1])/2,dx=q3[0]-q2[0],dy=q3[1]-q2[1],l=Math.hypot(dx,dy)||1;chu(g,r2(dist3(p3,td[(i+1)%td.length])),mx+dy/l*12,my-dx/l*12,'#fbcfe8',12)}});
    chu(g,'✂️ Thiết diện '+tdN+' (qua '+mcTen.join(', ')+')'+(keoN?'':' – kéo điểm hồng để di chuyển')+': '+tenDa(td.length)+(s.__kq?' – S ≈ '+r2(dtDa3(td))+(sp.dv?' '+sp.dv+'²':'')+', chu vi ≈ '+r2(cvDa3(td))+(sp.dv?' '+sp.dv:''):''),W/2,H-(s.mc?48:22),'#f9a8d4',15)}
   const cat=catPhang(s);catL=td||cat;if(cat){g.beginPath();cat.forEach((p,i)=>{const q2=P(p);i?g.lineTo(q2[0],q2[1]):g.moveTo(q2[0],q2[1])});g.closePath();g.fillStyle='rgba(59,130,246,.55)';g.fill();g.strokeStyle='#93c5fd';g.lineWidth=2.4;g.stroke();
    const n=cat.length,L=sp.loai;chu(g,'Mặt cắt: '+(K.cong3?(L==='cau'||L==='bancau'&&s.mc===1||s.mc===1?'hình tròn':L==='tru'&&s.mc===2?'hình chữ nhật':L==='non'&&s.mc===2&&Math.abs(s.vt)<.03?'tam giác (đi qua đỉnh)':L==='noncut'&&s.mc===2&&Math.abs(s.vt)<.03?'hình thang cân':'hình có cạnh cong'):n===3?'tam giác':n===4?'tứ giác':n===5?'ngũ giác':n===6?'lục giác':n+' cạnh'),W/2,H-22,'#93c5fd',17)}
   U.forEach((u,ui)=>{const A3=giai(u.ra),B3=giai(u.rb),a=P(A3),b=P(B3),c=u.mau||C.gold,tl=[.5,.3,.7,.4,.6][ui%5];g.strokeStyle=c;g.lineWidth=2.6;g.lineCap='round';g.setLineDash(u.dash?[9,6]:[]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.setLineDash([]);
    if(s.__kq){const mx=a[0]+(b[0]-a[0])*tl,my=a[1]+(b[1]-a[1])*tl,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;chu(g,u.ta+u.tb+' ≈ '+r2(dist3(A3,B3)),mx-dy/l*14,my+dx/l*14,c,13)}});
   UP.forEach(u=>{const p=P(giai(u.r));g.fillStyle='#fde68a';g.beginPath();g.arc(p[0],p[1],4,0,7);g.fill();chu(g,u.ten,p[0]+10,p[1]-12,'#fde68a',15,'left')});
   if(truc){const c=coSo(),o=P(c.O),Lx=R0*(he?.9:1.25);[[c.ex,'x','#f87171'],[c.ey,'y','#4ade80'],[c.ez,'z','#60a5fa']].forEach(([e,t2,col])=>{const p=P(c.O.map((v,i)=>v+e[i]*Lx)),n=P(c.O.map((v,i)=>v-e[i]*Lx*.3));g.strokeStyle=col;g.lineWidth=1.2;g.setLineDash([4,4]);g.beginPath();g.moveTo(o[0],o[1]);g.lineTo(n[0],n[1]);g.stroke();g.setLineDash([]);
     g.lineWidth=2;g.beginPath();g.moveTo(o[0],o[1]);g.lineTo(p[0],p[1]);g.stroke();const an=Math.atan2(p[1]-o[1],p[0]-o[0]);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]-11*Math.cos(an-.4),p[1]-11*Math.sin(an-.4));g.lineTo(p[0]-11*Math.cos(an+.4),p[1]-11*Math.sin(an+.4));g.closePath();g.fillStyle=col;g.fill();chu(g,t2,p[0]+13*Math.cos(an),p[1]+13*Math.sin(an),col,16)});
    g.fillStyle='#e2e8f0';g.beginPath();g.arc(o[0],o[1],4,0,7);g.fill();if(!he)chu(g,'O',o[0]-12,o[1]+12,C.mute,14);
    g.lineWidth=1.5;[[c.O,'#e2e8f0',10]].concat([[c.ex,'#f87171'],[c.ey,'#4ade80'],[c.ez,'#60a5fa']].map(([e,col])=>[c.O.map((v,i)=>v+e[i]*Lx),col,8])).forEach(([p3,col,rr])=>{const q=P(p3);g.strokeStyle=col;g.globalAlpha=keoT?1:.6;g.beginPath();g.arc(q[0],q[1],rr,0,7);g.stroke();g.globalAlpha=1});
    if(!s.mc&&!keoT&&!mc3)chu(g,'Kéo gốc O hoặc đầu mũi tên x, y, z để đặt hệ trục (tự bắt đỉnh, trung điểm, tâm, song song cạnh)',W/2,H-22,'#94a3b8',12)}
   if(hienTD){const c0=P(ce);dsDiemTen().forEach(d=>{const p3=giai(d.r),p=P(p3),dx=p[0]-c0[0],dy=p[1]-c0[1],l=Math.hypot(dx,dy)||1;chu(g,tdStr(p3),p[0]+dx/l*16,p[1]+dy/l*16+16,'#cbd5e1',12)})}
   if(gz&&gz.m)veMoc(g,gz.m.x,gz.m.y,gz.m.k);
   if(soChon.has('canh')&&!K.cong3){canh.forEach(e=>{if(!e.sac||!e.f.some(i=>truoc[i])&&trong===0)return;const a2=Q[e.a],b2=Q[e.b],L2=dist3(V[e.a],V[e.b]);chu(g,r2(L2),(a2[0]+b2[0])/2,(a2[1]+b2[1])/2-9,e.f.some(i=>truoc[i])?'#fde68a':'rgba(253,230,138,.55)',12)})}
   {const dv=sp.dv||'',sm=['','',' ²',' ³'],ln=K.so.filter(x=>soChon.has(x.k)).map(x=>x.t+' ≈ '+r2(x.v)+(dv?' '+dv+(x.mu>1?(x.mu===2?'²':'³'):''):''));if(ln.length)veHop(g,2,24,['📊 Thông số'].concat(ln),W,H)}
   if(chonF!=null&&Fc[chonF]){const f=Fc[chonF],q=f.map(k=>Q[k]),pts=f.map(k=>V[k]);g.beginPath();q.forEach((x,i)=>i?g.lineTo(x[0],x[1]):g.moveTo(x[0],x[1]));g.closePath();g.fillStyle='rgba(253,230,138,.35)';g.fill();g.strokeStyle='#fde68a';g.lineWidth=3;g.stroke();
    const nm=pts.map(tenTai).join(''),dv=sp.dv?' '+sp.dv:'',n=pts.length,cs=pts.map((p,i)=>dist3(p,pts[(i+1)%n])),vg=pts.map((p,i)=>Math.abs(dot3(nz3(sub3(pts[(i+n-1)%n],p)),nz3(sub3(pts[(i+1)%n],p))))<1e-6),deu=cs.every(x=>Math.abs(x-cs[0])<1e-6*R);
    const loai=n===3?(deu?'tam giác đều':'tam giác'):n===4?(vg.every(Boolean)?(deu?'hình vuông':'hình chữ nhật'):'tứ giác'):tenDa(n),cx=q.reduce((u,x)=>u+x[0],0)/n,cy=q.reduce((u,x)=>u+x[1],0)/n;
    veHop(g,cx,cy,['Mặt '+nm+': '+loai,'Diện tích ≈ '+r2(dtDa3(pts))+(dv?dv+'²':''),'Chu vi ≈ '+r2(cs.reduce((u,x)=>u+x,0))+dv,'Các cạnh: '+cs.map((x,i)=>tenTai(pts[i])+tenTai(pts[(i+1)%n])+' ≈ '+r2(x)).join(', ')],W,H)}
   if(chonC){const A3=giai(chonC.ra),B3=giai(chonC.rb),a2=P(A3),b2=P(B3);g.strokeStyle='#fde68a';g.lineWidth=5;g.globalAlpha=.85;g.beginPath();g.moveTo(a2[0],a2[1]);g.lineTo(b2[0],b2[1]);g.stroke();g.globalAlpha=1;
    const tA=tenTai(A3),tB=tenTai(B3),nm=tA&&tB?tA+tB:'',L=dist3(A3,B3),dv=sp.dv?' '+sp.dv:'',v=sub3(B3,A3),gocDay=Math.asin(Math.min(1,Math.abs(v[1])/(L||1)))*180/Math.PI,ln=[(nm?'Cạnh / đoạn '+nm:'Đoạn thẳng')+': dài ≈ '+r2(L)+dv];
    if(Math.abs(gocDay)<.05)ln.push('Nằm ngang (song song mặt đáy)');else if(Math.abs(gocDay-90)<.05)ln.push('Thẳng đứng (vuông góc mặt đáy)');else ln.push('Góc với mặt đáy ≈ '+r2(gocDay)+'°');
    if(truc||he){const ta=toaDo3(A3),tb=toaDo3(B3);ln.push((tA||'Đầu')+tdStr(A3)+' → '+(tB||'cuối')+tdStr(B3));ln.push('Vectơ '+(nm||'')+' = ('+tb.map((x,i)=>String(Math.round((x-ta[i])*100)/100).replace('.',',')).join('; ')+')')}
    const par=canh.filter(e=>e.sac&&!K.cong3).map(e=>[e.a,e.b]).filter(([i,j])=>{const w=sub3(V[j],V[i]);return Math.hypot(...crs3(nz3(w),nz3(v)))<1e-6&&dist3(V[i],A3)+dist3(V[j],B3)>1e-6*R&&dist3(V[j],A3)+dist3(V[i],B3)>1e-6*R}).map(([i,j])=>tenTai(V[i])+tenTai(V[j])).filter(x=>x.length>1);
    if(par.length)ln.push('Song song với: '+[...new Set(par)].slice(0,4).join(', '));const mx=(a2[0]+b2[0])/2,my=(a2[1]+b2[1])/2;veHop(g,mx,my,ln,W,H)}
   if(tenDinh){const c0=P(ce);K.nhan.forEach(([i,t])=>{const p=Q[i];if(!p)return;const dx=p[0]-c0[0],dy=p[1]-c0[1],l=Math.hypot(dx,dy)||1;g.fillStyle=C.gold;g.beginPath();g.arc(p[0],p[1],3.5,0,7);g.fill();chu(g,t,p[0]+dx/l*16,p[1]+dy/l*16,C.gold,15)})}
   chu(g,K.ten,16,24,C.ink,17,'left');chu(g,quay?'Đang tự xoay – chạm để dừng':'Kéo để xoay · lăn chuột để phóng to',W-12,24,C.mute,13,'right')}
  const ctrl=[{id:'mc',ten:'Mặt cắt (0 tắt · 1 ngang · 2 đứng · 3 chéo)',min:0,max:3,step:1,val:0},{id:'vt',ten:'Vị trí mặt cắt',min:-1,max:1,step:.02,val:0},{id:'zm',ten:'Phóng to',min:3,max:30,step:1,val:10}];
  ds3.forEach(([k,t])=>{const v0=q[k];if(v0==null)return;const st=v0>=20?1:v0>=2?.5:.1;ctrl.push({id:k,ten:t+(sp.dv?' ('+sp.dv+')':''),min:st,max:Math.max(Math.ceil(v0*3),st*10),step:st,val:v0})});
  const VIEW={pc:[35,22,'🧊 Phối cảnh'],tr:[0,0,'⬜ Nhìn trước'],tn:[0,90,'⬇ Nhìn trên'],ca:[90,0,'◧ Nhìn cạnh']};
  return {ctrl,ve,kq(){const tdc=catTD(),tdS=tdc?` Thiết diện ${(()=>{const tt=tenTD(tdc);return tt.map(x=>x.t).join('')+' (qua '+mcTen.join(', ')+') là '+tenDa(tdc.length)+': '+tdc.map((p3,i)=>tt[i].t+tt[(i+1)%tdc.length].t+' ≈ '+r2(dist3(p3,tdc[(i+1)%tdc.length]))).join('; ')})()}, diện tích ≈ ${r2(dtDa3(tdc))}${sp.dv?' '+sp.dv+'²':''}, chu vi ≈ ${r2(cvDa3(tdc))}${sp.dv?' '+sp.dv:''}.`:'';const td=tdS+((truc||he||hienTD)?' Toạ độ trong hệ Oxyz'+(he?' (gốc O ≡ '+(dsDiemTen().find(d=>d.k===refKey(he.o))||{t:'điểm đã chọn'}).t+')':'')+': '+dsDiemTen().map(d=>d.t+tdStr(giai(d.r))).join(', ')+'.':'');return K.ten+'. '+K.cong+td+(U.length?' '+U.map(u=>`Đoạn ${u.ta}${u.tb} ≈ ${r2(dist3(giai(u.ra),giai(u.rb)))}${sp.dv?' '+sp.dv:''}.`).join(' '):'')},
   giai,coDo:()=>R,dv:sp.dv||'',datMatCat(rs,ts){mc3=rs;mcTen=ts.map((x,i)=>x||['P','Q','R'][i])},datTruc(o,x,y){he={o,x,y};truc=true;dienHe&&dienHe()},
   them3(o){const moi={n:0};if(o.t==='diem'){diem3(o.r,o.ten,moi);H3.push({u:0,n:moi.n})}else{const A=diem3(o.ra,o.ta,moi),B=diem3(o.rb,o.tb,moi);if(A.ten===B.ten){UP.splice(UP.length-moi.n,moi.n);return}U.push({ra:A.r,rb:B.r,ta:A.ten,tb:B.ten,dash:o.dash,mau:o.mau});H3.push({u:1,n:moi.n})}dienHe&&dienHe()},
   boChon(){chonC=null},bo3(){chonC=null;const h=H3.pop();if(!h)return;if(h.u)U.pop();UP.splice(UP.length-h.n,h.n);if(he&&[he.o,he.x,he.y].some(r=>r&&r.p!=null&&r.p>=UP.length))he=null;dienHe&&dienHe()},xoa3(){U=[];UP=[];H3=[];chonC=null;if(he&&[he.o,he.x,he.y].some(r=>r&&r.p!=null))he=null;dienHe&&dienHe()},
   snap(){if(!prj||khai)return null;const pts=[],seg=[],sc=v=>{const q=prj(v);return [q[0],q[1]]},nm=new Map(K.nhan.map(([i,t])=>[i,t])),dd=new Set();
    canh.forEach(e=>{if(!e.sac)return;const a=sc(V[e.a]),b=sc(V[e.b]);seg.push({a,b,ra:{v:e.a},rb:{v:e.b}});[e.a,e.b].forEach(i=>{if(dd.has(i))return;dd.add(i);const q=sc(V[i]);pts.push({x:q[0],y:q[1],k:'end',r:{v:i},ten:nm.get(i)})})});
    K.nhan.forEach(([i,t])=>{if(dd.has(i)||!V[i])return;const q=sc(V[i]);pts.push({x:q[0],y:q[1],k:'end',r:{v:i},ten:t})});
    (K.cong3?(K.vong||[]):Fc.filter(f=>f.length>=3)).forEach(f=>{const r={c:f},q=sc(giai(r));pts.push({x:q[0],y:q[1],k:'cen',r})});
    UP.forEach((u,i)=>{const q=sc(giai(u.r));pts.push({x:q[0],y:q[1],k:'end',r:{p:i},ten:u.ten})});
    U.forEach(u=>{const a=sc(giai(u.ra)),b=sc(giai(u.rb));seg.push({a,b,ra:u.ra,rb:u.rb})});
    if(catL)catL.forEach((p,i)=>{const q=catL[(i+1)%catL.length],a=sc(p),b=sc(q);seg.push({a,b,ra:{x:p},rb:{x:q}});pts.push({x:a[0],y:a[1],k:'end',r:{x:p},ten:tenTai(p)})});
    return {pts,seg}},
   ganSide(el,a){const coKT=!!K.kt;el.innerHTML=`<div><b style="font-size:13.5px">🧊 Không gian 3 chiều</b><div class="mv-tools" style="margin-top:6px">${Object.keys(VIEW).map(k=>`<button data-v3="${k}">${VIEW[k][2]}</button>`).join('')}</div>
     <div class="mv-tools" style="margin-top:6px"><button data-x3="mc3" title="Bấm 3 điểm trên hình (đỉnh, trung điểm, điểm trên cạnh…) – máy dựng thiết diện">✂️ Mặt cắt qua 3 điểm</button><button data-x3="tach">↔ Tách theo mặt cắt</button><button data-x3="mc0">✕ Bỏ mặt cắt</button></div><div class="mv-tools" style="margin-top:6px"><button data-x3="quay">⟳ Tự xoay</button><button data-x3="trong" class="on">◌ Trong suốt</button><button data-x3="truc">⊹ Trục Oxyz</button><button data-x3="ten" class="on">🏷 Tên đỉnh</button>${coKT?'<button data-x3="khai">📄 Hình khai triển</button>':''}<button data-x3="anh">📷 Lưu ảnh</button></div>
     <div style="margin-top:8px;padding:8px;border:1px dashed #f59e0b;border-radius:10px;background:#fffbeb"><b style="font-size:13.5px">📊 Thông số hiện trên hình</b><div class="mv-tools mv-soc" style="margin-top:4px"></div><div class="note" style="font-size:12px;margin-top:3px">Bấm vào một cạnh hoặc một mặt (ở chế độ 🖐 Xem) để xem độ dài, diện tích, chu vi riêng của cạnh/mặt đó.</div></div>
     <div class="mv-he" style="margin-top:8px;padding:8px;border:1px dashed #60a5fa;border-radius:10px;background:#eff6ff"><b style="font-size:13.5px">🧭 Hệ trục toạ độ Oxyz</b>
      <label style="margin-top:4px">Gốc O đặt tại <select class="he-o" style="width:auto"></select></label><label style="margin-top:4px">Tia Ox hướng theo <select class="he-x" style="width:auto"></select></label><label style="margin-top:4px">Tia Oy hướng theo <select class="he-y" style="width:auto"></select></label>
      <div class="mv-tools" style="margin-top:6px"><button data-x3="ucs" title="Bấm lần lượt: gốc O → điểm trên tia Ox → điểm trong mặt Oxy">👆 Bấm 3 điểm trên hình</button><button data-x3="td">🔢 Hiện toạ độ</button><button data-x3="he0">↺ Mặc định</button></div>
      <div class="note" style="font-size:12px;margin-top:3px">VD: gốc O tại A, Ox theo cạnh AD, Oy theo AB ⇒ Oz tự vuông góc (hệ thuận). Toạ độ các đỉnh hiện trong kết quả.</div></div>
     <label style="margin-top:6px">➕ Thêm khối khác <select class="mv-k3" style="width:auto"><option value="">— chọn khối —</option>${Object.keys(TEN3).map(k=>`<option value="${k}">${TEN3[k]}</option>`).join('')}</select></label></div>`;
    el.addEventListener('click',e=>{const v=e.target.closest('[data-v3]');if(v){const w=VIEW[v.dataset.v3];goc={ay:w[0],ax:w[1]};quay=false;el.querySelector('[data-x3=quay]').classList.remove('on');a.ve();return}
     const x=e.target.closest('[data-x3]');if(!x)return;const k=x.dataset.x3;if(k==='anh'){try{const c=cvRef||document.querySelector('#mv-modal .c1'),u=c.toDataURL('image/png'),l=document.createElement('a');l.href=u;l.download='mo-phong-3d.png';document.body.appendChild(l);l.click();l.remove()}catch(_){}return}
     if(k==='ucs'||k==='mc3'){a.cc&&a.cc(k);return}if(k==='mc0'){mc3=null;tachT=0;tachK=0;const tb=el.querySelector('[data-x3=tach]');tb&&tb.classList.remove('on');a.ve();return}if(k==='tach'){const st0={mc:+((document.querySelector('#mv-modal [data-id=mc]')||{}).value||0),vt:+((document.querySelector('#mv-modal [data-id=vt]')||{}).value||0)};if(!tachT&&!matPhang(st0)){alert('Hãy tạo mặt cắt trước: dùng “✂️ Mặt cắt qua 3 điểm” hoặc thanh trượt Mặt cắt.');return}tachT=tachT?0:1;x.classList.toggle('on',!!tachT);a.ve();return}if(k==='he0'){he=null;dienHe();a.ve();return}if(k==='td'){hienTD=!hienTD;x.classList.toggle('on',hienTD);a.ve();return}
     if(k==='quay')quay=!quay;else if(k==='trong')trong=trong?0:1;else if(k==='truc')truc=!truc;else if(k==='ten')tenDinh=!tenDinh;else if(k==='khai')khai=!khai;
     x.classList.toggle('on',k==='quay'?quay:k==='trong'?!!trong:k==='truc'?truc:k==='ten'?tenDinh:khai);a.ve()});
    const so=el.querySelector('.he-o'),sx=el.querySelector('.he-x'),sy=el.querySelector('.he-y'),opt=(L,v,dau)=>dau+L.map(d=>`<option value="${d.k}" ${d.k===v?'selected':''}>${E(d.t)}</option>`).join('');
    dienHe=()=>{const L=dsDiemTen(),ko=he?refKey(he.o):'',kx=he?refKey(he.x):'',ky=he&&he.y?refKey(he.y):'',cu=(k,t)=>k==='u'?`<option value="u" selected>(${t} đã bấm)</option>`:'';
     so.innerHTML=opt(L,ko,'<option value="">Mặc định</option>'+cu(ko,'điểm'));const tn=k=>(L.find(d=>d.k===k)||{}).t||'';const tO=tn(ko);
     sx.innerHTML=he?opt(L.filter(d=>d.k!==ko),kx,cu(kx,'điểm')).replace(/>([^<]+)<\/option>/g,(m0,t2)=>'>'+(tO&&t2.indexOf('(')<0?'tia '+tO+t2:t2)+'</option>'):'<option value="">—</option>';
     sy.innerHTML=he?opt(L.filter(d=>d.k!==ko&&d.k!==kx),ky,'<option value="">Tự động</option>'+cu(ky,'điểm')).replace(/>([^<]+)<\/option>/g,(m0,t2)=>'>'+(tO&&t2.indexOf('(')<0&&t2!=='Tự động'?'tia '+tO+t2:t2)+'</option>'):'<option value="">—</option>';
     const tb=el.querySelector('[data-x3=truc]');if(tb)tb.classList.toggle('on',truc)};
    const apHe=()=>{const o=keyRef(so.value);if(!o){he=null;dienHe();a.ve();return}let x=keyRef(sx.value);const oldO=he?refKey(he.o):'';if(!x||sx.value===so.value||oldO!==so.value){const i=o.v!=null?keDinh(o.v).filter(j=>K.nhan.some(n=>n[0]===j)):[];const L=dsDiemTen().filter(d=>d.k!==so.value);x=i.length?{v:i[0]}:L.length?L[0].r:null}
     let y=oldO===so.value?keyRef(sy.value):null;if(!y&&o.v!=null){const i=keDinh(o.v).filter(j=>K.nhan.some(n=>n[0]===j)&&!(x&&x.v===j));const c0=giai(o),ex=nz3(sub3(giai(x),c0));const ok=i.filter(j=>Math.abs(dot3(nz3(sub3(V[j],c0)),ex))<.99);if(ok.length)y={v:ok[0]}}
     he={o,x,y};truc=true;dienHe();a.ve()};
    so.onchange=apHe;sx.onchange=()=>{if(!he)return;he.x=keyRef(sx.value)||he.x;if(he.y&&refKey(he.y)===sx.value)he.y=null;dienHe();a.ve()};sy.onchange=()=>{if(!he)return;he.y=keyRef(sy.value);dienHe();a.ve()};
    dienHe();
    const soc=el.querySelector('.mv-soc'),veSoc=()=>{soc.innerHTML=K.so.map(x=>[x.k,x.t]).concat(K.cong3?[]:[['canh','Độ dài các cạnh']]).map(([k,t2])=>`<button data-so="${k}" class="${soChon.has(k)?'on':''}">${t2}</button>`).join('')};veSoc();
    soc.addEventListener('click',e=>{const b=e.target.closest('[data-so]');if(!b)return;const k=b.dataset.so;soChon.has(k)?soChon.delete(k):soChon.add(k);try{localStorage.setItem('tlgv_mv_so3',JSON.stringify([...soChon]))}catch(_){}b.classList.toggle('on',soChon.has(k));a.ve()});
    el.querySelector('.mv-k3').onchange=e=>{const k=e.target.value;e.target.value='';if(!k||!a.themTab)return;a.themTab({k:'hinh',ten:'🧊 '+TEN3[k]},taoKhoi(Object.assign({loai:k,dv:sp.dv},MAC3[k])))}},
   tuongTac(cv,a){cvRef=cv;const me=this;let raf=0,ptr=new Map(),pin=null;
    const inv=v=>{const [ay,ax]=lastA,c1=Math.cos(ay),s1=Math.sin(ay),c2=Math.cos(ax),s2=Math.sin(ax),y=v[1]*c2+v[2]*s2,Z1=-v[1]*s2+v[2]*c2;return [v[0]*c1+Z1*s1,y,-v[0]*s1+Z1*c1]};
    const xy=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
    const tayCam=(px,py)=>{if(!truc||khai||!prj)return null;const c=coSo(),Lx=R0*(he?.9:1.25),L=[['x',c.ex],['y',c.ey],['z',c.ez]];for(const [k,e] of L){const q=prj(c.O.map((v,i)=>v+e[i]*Lx));if(Math.hypot(q[0]-px,q[1]-py)<14)return k}const o=prj(c.O);return Math.hypot(o[0]-px,o[1]-py)<14?'o':null};
    const batTruc=(px,py,loai)=>{const S=me.snap()||{pts:[],seg:[]},c=coSo(),O3=c.O;let best=null,bd=16;
     S.pts.concat(S.seg.filter(s=>s.ra&&s.rb).map(s=>({x:(s.a[0]+s.b[0])/2,y:(s.a[1]+s.b[1])/2,k:'mid',r:{l:[s.ra,s.rb],t:.5}}))).forEach(p=>{if(!p.r)return;if(loai!=='o'&&dist3(giai(p.r),O3)<1e-6*R)return;const d=Math.hypot(p.x-px,p.y-py);if(d<bd){bd=d;best={ref:p.r,m:{x:p.x,y:p.y,k:p.k}}}});if(best)return best;bd=10;
     S.seg.forEach(s=>{if(!s.ra||!s.rb)return;const f=chan2([px,py],s.a,s.b);if(!f||f.t<0||f.t>1)return;const d=Math.hypot(f.x-px,f.y-py);if(d>=bd)return;bd=d;
      if(loai==='o')best={ref:{l:[s.ra,s.rb],t:f.t},m:{x:f.x,y:f.y,k:'nea'}};else{const o=prj(O3),sd=(s.b[0]-s.a[0])*(px-o[0])+(s.b[1]-s.a[1])*(py-o[1]);best={ref:{d:[he.o,s.ra,s.rb],s:sd>=0?1:-1},m:{x:f.x,y:f.y,k:'par'}}}});return best};
    const coP=(r,i)=>i!=null&&new RegExp('"p":'+i+'[,}]').test(JSON.stringify(r));
    const nutSnap=(px,py,bo,cu)=>{const S=me.snap()||{pts:[],seg:[]},ok=r=>r&&!r.x&&!coP(r,bo);let best=null,bd=14;
     S.pts.concat(S.seg.filter(s=>ok(s.ra)&&ok(s.rb)).map(s=>({x:(s.a[0]+s.b[0])/2,y:(s.a[1]+s.b[1])/2,k:'mid',r:{l:[s.ra,s.rb],t:.5}}))).forEach(p=>{if(!ok(p.r))return;const d=Math.hypot(p.x-px,p.y-py);if(d<bd){bd=d;best={r:p.r,ten:p.ten,m:{x:p.x,y:p.y,k:p.k}}}});if(best)return best;bd=18;
     S.seg.forEach(s=>{if(!ok(s.ra)||!ok(s.rb))return;const f=chan2([px,py],s.a,s.b);if(!f||f.t<0||f.t>1)return;const d=Math.hypot(f.x-px,f.y-py);if(d<bd){bd=d;best={r:{l:[s.ra,s.rb],t:f.t},m:{x:f.x,y:f.y,k:'tren'}}}});if(best)return best;
     if(cu&&cu.l){const a=prj(giai(cu.l[0])),b=prj(giai(cu.l[1])),f=chan2([px,py],a,b);if(f){const t2=Math.max(0,Math.min(1,f.t));return {r:{l:cu.l,t:t2},m:{x:a[0]+(b[0]-a[0])*t2,y:a[1]+(b[1]-a[1])*t2,k:'tren'}}}}return null};
    const nut=(px,py)=>{if(khai||!prj)return null;let best=null,bd=13;(mc3||[]).forEach((r,k)=>{const q=prj(giai(r)),d=Math.hypot(q[0]-px,q[1]-py);if(d<bd){bd=d;best=r.p!=null?{loai:'up',i:r.p}:{loai:'mc',i:k}}});
     UP.forEach((u,i)=>{const q=prj(giai(u.r)),d=Math.hypot(q[0]-px,q[1]-py);if(d<bd){bd=d;best={loai:'up',i}}});return best};
    const keoNut=(px,py)=>{const cu=keoN.loai==='mc'?mc3[keoN.i]:UP[keoN.i]&&UP[keoN.i].r,b=nutSnap(px,py,keoN.loai==='up'?keoN.i:null,cu);gz=b;if(!b)return;
     if(keoN.loai==='mc'){mc3[keoN.i]=b.r;mcTen[keoN.i]=b.r.v!=null&&b.ten?b.ten:['P','Q','R'][keoN.i]}else UP[keoN.i].r=b.r;a.ve()};
    const keoTruc=(px,py)=>{const b=batTruc(px,py,keoT.k);gz=b;const c=coSo(),o=prj(c.O);
     if(keoT.k==='o')he.o=b?b.ref:{x:keoT.O0.map((v,i)=>v+inv([(px-keoT.p0[0])/lastSc,-(py-keoT.p0[1])/lastSc,0])[i])};
     else{const ref=b?b.ref:{x:c.O.map((v,i)=>v+inv([(px-o[0])/lastSc,-(py-o[1])/lastSc,0])[i])};if(keoT.k==='x'){he.x=ref;const c2=coSo();if(dot3(c2.ez,keoT.ez)<-1e-6){he.y={dv:c2.ey.map(v=>-v)};he.z=null}}else if(keoT.k==='y'){he.y=ref;he.z=null}else{he.z=ref;he.y=null}}a.ve()};const tick=()=>{if(Math.abs(tachK-tachT)>.002){tachK+=(tachT-tachK)*.16;if(Math.abs(tachK-tachT)<.003)tachK=tachT;a.ve()}if(quay&&!keo&&!khai){goc.ay+=.45;a.ve()}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);
    const dn=e=>{if(e.button===0&&ptr.size===0){const [px,py]=xy(e),nn=tayCam(px,py)?null:nut(px,py);if(nn){keoN=nn;quay=false;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';a.ve();return}const k=tayCam(px,py);if(k){const c=coSo();if(k==='o'||!he)he={o:he?he.o:{x:c.O},x:{dv:c.ex},y:{dv:c.ey},z:null};keoT={k,p0:[px,py],O0:c.O,ez:c.ez};quay=false;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';a.ve();return}}ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const [p1,p2]=[...ptr.values()];pin={d:Math.hypot(p1[0]-p2[0],p1[1]-p2[1]),z:+(document.querySelector('#mv-modal [data-id=zm]')||{}).value||10};keo=null;return}
     if(quay){quay=false;const b=document.querySelector('#mv-modal [data-x3=quay]');b&&b.classList.remove('on')}keo=[e.clientX,e.clientY,goc.ay,goc.ax];cv.setPointerCapture(e.pointerId)},
     mv=e=>{if(keoN){const [px,py]=xy(e);keoNut(px,py);return}if(keoT){const [px,py]=xy(e);keoTruc(px,py);return}if(!keo&&ptr.size===0){const [px,py]=xy(e);cv.style.cursor=tayCam(px,py)||nut(px,py)?'grab':''}if(ptr.has(e.pointerId))ptr.set(e.pointerId,[e.clientX,e.clientY]);if(pin&&ptr.size===2){const [p1,p2]=[...ptr.values()],z=Math.max(3,Math.min(30,Math.round(pin.z*Math.hypot(p1[0]-p2[0],p1[1]-p2[1])/(pin.d||1))));a.reset('zm',z);return}
      if(!keo||khai)return;goc.ay=keo[2]+(e.clientX-keo[0])*.5;goc.ax=Math.max(-90,Math.min(90,keo[3]+(e.clientY-keo[1])*.4));a.ve()},
     up=e=>{if(keoN){keoN=null;gz=null;cv.style.cursor='';dienHe&&dienHe();a.ve();return}if(keoT){keoT=null;gz=null;cv.style.cursor='';dienHe&&dienHe();a.ve();return}ptr.delete(e.pointerId);if(ptr.size<2)pin=null;if(keo&&Math.hypot(e.clientX-keo[0],e.clientY-keo[1])<5&&!khai){const [px,py]=xy(e),S=me.snap()||{seg:[]};let b=null,bd=9;S.seg.forEach(s=>{if(!s.ra||!s.rb)return;if(K.cong3&&(s.ra.x||s.ra.v!=null&&s.rb.v!=null))return;const f=chan2([px,py],s.a,s.b);if(!f||f.t<0||f.t>1)return;const d=Math.hypot(f.x-px,f.y-py);if(d<bd){bd=d;b=s}});chonC=b?{ra:b.ra,rb:b.rb}:null;chonF=null;if(!b&&!K.cong3&&prj){const Q2=V.map(prj);let bz=1e9;Fc.forEach((f,i)=>{const q=f.map(k=>Q2[k]);let n=0;for(let j=0;j<q.length;j++){const a2=q[j],b2=q[(j+1)%q.length];n+=a2[0]*b2[1]-b2[0]*a2[1]}if(n>=0)return;let ins=false;for(let j=0,k=q.length-1;j<q.length;k=j++){if((q[j][1]>py)!==(q[k][1]>py)&&px<(q[k][0]-q[j][0])*(py-q[j][1])/(q[k][1]-q[j][1])+q[j][0])ins=!ins}if(!ins)return;const z=q.reduce((u,x)=>u+x[2],0)/q.length;if(z<bz){bz=z;chonF=i}})}a.ve()}keo=null},
     wh=e=>{e.preventDefault();const i=document.querySelector('#mv-modal [data-id=zm]'),z=Math.max(3,Math.min(30,(+(i&&i.value)||10)+(e.deltaY<0?1:-1)));a.reset('zm',z)};
    cv.addEventListener('pointerdown',dn);cv.addEventListener('pointermove',mv);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('wheel',wh,{passive:false});cv.style.touchAction='none';
    return ()=>{cancelAnimationFrame(raf);cv.removeEventListener('pointerdown',dn);cv.removeEventListener('pointermove',mv);cv.removeEventListener('pointerup',up);cv.removeEventListener('pointercancel',up);cv.removeEventListener('wheel',wh)}}}}
 /* ================= BẢNG DỰNG HÌNH (bắt điểm – tự nhận dạng – công thức cập nhật ngay) ================= */
 const kc=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y),EPS=1e-6;
 const so2=v=>{const r=Math.round(v*100)/100;return Math.abs(r-Math.round(r))<1e-9?String(Math.round(r)):String(r).replace('.',',')};
 const lam=v=>so2(v),eq=v=>(Math.abs(v-Math.round(v*100)/100)<1e-9?'= ':'≈ ')+so2(v);
 function taoBang(seed,opt){opt=opt||{};let P=[],O=[],net2=null,mauMoi=null,chonB=null,hienCT=(()=>{try{return Object.assign({cv:0,dt:0,goc:0},JSON.parse(localStorage.getItem('tlgv_mv_ct')||'{}'))}catch(_){return {cv:0,dt:0,goc:0}}})(),tool=seed?'keo':'tay',dv=opt.dv||'cm',hienSo=true,lien=null,sel=[],undo=[],view={cx:0,cy:0,sc:40},daFit=false,api=null,hover=null,keo=null;
  const chuCai=()=>{const dung=new Set(P.map(p=>p.ten));for(let i=0;i<260;i++){const t=String.fromCharCode(65+i%26)+(i>=26?Math.floor(i/26):'');if(!dung.has(t))return t}return 'P'};
  const them=(x,y,ten,dep)=>{const p={id:'p'+Math.random().toString(36).slice(2,8),x,y,ten:ten||chuCai(),dep};P.push(p);return p};
  const luu=()=>{undo.push(JSON.stringify({P,O}));if(undo.length>60)undo.shift()};
  const pid=id=>P.find(p=>p.id===id);
  /* hạt giống từ đề */
  if(seed){const s=seed,A=(x,y,t)=>them(x,y,t);let ps=[];
   if(s.loai==='cn'||s.loai==='vuong'){const a=s.a,b=s.loai==='vuong'?s.a:s.b;ps=[A(0,0,'A'),A(a,0,'B'),A(a,b,'C'),A(0,b,'D')]}
   else if(s.loai==='tg'){const t=Math.round(s.a*.35*2)/2;ps=[A(0,0,'A'),A(s.a,0,'B'),A(t,s.h,'C')];O.push({t:'cao',p:ps[2].id,a:ps[0].id,b:ps[1].id})}
   else if(s.loai==='thang'){const o=(s.a-s.b)/2;ps=[A(0,0,'A'),A(s.a,0,'B'),A(o+s.b,s.h,'C'),A(o,s.h,'D')];O.push({t:'cao',p:ps[3].id,a:ps[0].id,b:ps[1].id})}
   else if(s.loai==='bh'){const o=Math.round(s.h*.5);ps=[A(0,0,'A'),A(s.a,0,'B'),A(s.a+o,s.h,'C'),A(o,s.h,'D')];O.push({t:'cao',p:ps[3].id,a:ps[0].id,b:ps[1].id})}
   else if(s.loai==='thoi'){ps=[A(0,s.b/2,'A'),A(s.a/2,0,'B'),A(s.a,s.b/2,'C'),A(s.a/2,s.b,'D')];O.push({t:'doan',a:ps[0].id,b:ps[2].id},{t:'doan',a:ps[1].id,b:ps[3].id})}
   else if(s.loai==='tron'){const c=A(0,0,'O'),q=A(s.r,0,'M');O.push({t:'tron',c:c.id,p:q.id},{t:'doan',a:c.id,b:q.id})}
   if(ps.length)O.unshift({t:'dg',ps:ps.map(p=>p.id)})}
  /* điểm phụ thuộc: trung điểm, chân đường cao */
  function capNhat(){O.forEach(o=>{if(o.t==='trung'){const a=pid(o.a),b=pid(o.b),m=pid(o.m);if(a&&b&&m){m.x=(a.x+b.x)/2;m.y=(a.y+b.y)/2}}
   if(o.t==='cao'&&o.h){const p=pid(o.p),a=pid(o.a),b=pid(o.b),h=pid(o.h);if(p&&a&&b&&h){const dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy||1,t=((p.x-a.x)*dx+(p.y-a.y)*dy)/L;h.x=a.x+t*dx;h.y=a.y+t*dy}}})}
  O.filter(o=>o.t==='cao'&&!o.h).forEach(o=>{const h=them(0,0,'H',1);o.h=h.id});capNhat();
  /* nhận dạng đa giác */
  const vec=(p,q)=>({x:q.x-p.x,y:q.y-p.y}),cross=(u,v)=>u.x*v.y-u.y*v.x,dot=(u,v)=>u.x*v.x+u.y*v.y,ss=(a,b)=>Math.abs(a-b)<1e-6*Math.max(1,Math.abs(a));
  const vuongGoc=(u,v)=>Math.abs(dot(u,v))<1e-6*(Math.hypot(u.x,u.y)*Math.hypot(v.x,v.y)||1),songSong=(u,v)=>Math.abs(cross(u,v))<1e-6*(Math.hypot(u.x,u.y)*Math.hypot(v.x,v.y)||1);
  const dtDa=ps=>Math.abs(ps.reduce((s,p,i)=>{const q=ps[(i+1)%ps.length];return s+p.x*q.y-q.x*p.y},0))/2;
  const kcDT=(p,a,b)=>Math.abs(cross(vec(a,b),vec(a,p)))/(kc(a,b)||1);
  const rgba=(h,al)=>{if(!h)return null;const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${al})`};
  const pt=(p,dx,dy)=>{if(Math.abs(dx)<1e-9)return 'x = '+so2(p.x);const m=dy/dx,c=p.y-m*p.x;return 'y = '+(Math.abs(m)<1e-9?'':(Math.abs(m-1)<1e-9?'':Math.abs(m+1)<1e-9?'−':so2(m).replace('-','−'))+'x')+(Math.abs(c)<1e-9?(Math.abs(m)<1e-9?'0':''):(c>0&&Math.abs(m)>1e-9?' + ':Math.abs(m)>1e-9?' − ':(c<0?'−':''))+so2(Math.abs(c)))};
  const huongDT=o=>{const a=pid(o.a),b=pid(o.b);if(!a||!b)return null;const dx=b.x-a.x,dy=b.y-a.y;return o.t==='vgc'?{dx:-dy,dy:dx}:{dx,dy}};
  const doGoc=(A,O2,B)=>{const u=vec(O2,A),v=vec(O2,B),c=dot(u,v)/((Math.hypot(u.x,u.y)*Math.hypot(v.x,v.y))||1);return Math.acos(Math.max(-1,Math.min(1,c)))*180/Math.PI};
  function nhanDang(o){const ps=o.ps.map(pid).filter(Boolean),n=ps.length,ten=ps.map(p=>p.ten).join(''),c=ps.map((p,i)=>kc(p,ps[(i+1)%n])),cv=c.reduce((a,b)=>a+b,0),S=dtDa(ps),d=dv?' '+dv:'',d2=dv?' '+dv+'²':'';
   const canh=ps.map((p,i)=>p.ten+ps[(i+1)%n].ten+' '+eq(c[i])+d).join('; ');let loai='Đa giác '+n+' cạnh',ct=[];
   const goc=ps.map((p,i)=>vuongGoc(vec(p,ps[(i+n-1)%n]),vec(p,ps[(i+1)%n])));
   if(n===3){const [A,B,Cc]=ps,[a,b,cc]=c;const vg=goc.findIndex(Boolean),can=ss(a,b)||ss(b,cc)||ss(a,cc),deu=ss(a,b)&&ss(b,cc);
    loai=deu?'Tam giác đều':vg>=0?'Tam giác vuông tại '+ps[vg].ten+(can?' (vuông cân)':''):can?'Tam giác cân':'Tam giác';
    if(vg>=0){const p=ps[vg],q=ps[(vg+1)%3],r=ps[(vg+2)%3];ct.push(`Diện tích = ${p.ten}${q.ten} × ${p.ten}${r.ten} : 2 ${eq(kc(p,q))} × ${lam(kc(p,r))} : 2 ${eq(S)}${d2}`);ct.push(`Định lí Py-ta-go: ${q.ten}${r.ten}² = ${p.ten}${q.ten}² + ${p.ten}${r.ten}² ⇒ ${q.ten}${r.ten} ${eq(kc(q,r))}${d}`)}
    else{const co=O.find(x=>x.t==='cao'&&o.ps.includes(x.p)&&o.ps.includes(x.a)&&o.ps.includes(x.b));let day,h,dt,ten2;if(co){const p=pid(co.p),a=pid(co.a),b=pid(co.b);day=kc(a,b);h=kcDT(p,a,b);ten2=a.ten+b.ten}else{const i=c.indexOf(Math.max(...c));day=c[i];h=2*S/day;ten2=ps[i].ten+ps[(i+1)%3].ten}
     ct.push(`Diện tích = đáy × chiều cao : 2 ${eq(day)} × ${lam(h)} : 2 ${eq(S)}${d2} (đáy ${ten2})`)}}
   else if(n===4){const e=ps.map((p,i)=>vec(p,ps[(i+1)%4])),ss1=songSong(e[0],e[2]),ss2=songSong(e[1],e[3]),vg=goc.every(Boolean),deu=c.every(x=>ss(x,c[0]));
    if(vg&&deu){loai='Hình vuông';ct.push(`Chu vi = cạnh × 4 ${eq(c[0])} × 4 ${eq(cv)}${d}`,`Diện tích = cạnh × cạnh ${eq(c[0])} × ${lam(c[0])} ${eq(S)}${d2}`)}
    else if(vg){const a=Math.max(c[0],c[1]),b=Math.min(c[0],c[1]);loai='Hình chữ nhật';ct.push(`Chu vi = (dài + rộng) × 2 = (${lam(a)} + ${lam(b)}) × 2 ${eq(cv)}${d}`,`Diện tích = dài × rộng ${eq(a)} × ${lam(b)} ${eq(S)}${d2}`)}
    else if(deu){const d1=kc(ps[0],ps[2]),dd2=kc(ps[1],ps[3]);loai='Hình thoi';ct.push(`Chu vi = cạnh × 4 ${eq(cv)}${d}`,`Diện tích = đường chéo × đường chéo : 2 ${eq(d1)} × ${lam(dd2)} : 2 ${eq(S)}${d2}`)}
    else if(ss1&&ss2){const h=kcDT(ps[3],ps[0],ps[1]);loai='Hình bình hành';ct.push(`Chu vi ${eq(cv)}${d}`,`Diện tích = đáy × chiều cao ${eq(c[0])} × ${lam(h)} ${eq(S)}${d2}`)}
    else if(ss1||ss2){const k=ss1?0:1,a=c[k],b=c[k+2],h=kcDT(ps[k+2],ps[k],ps[k+1]),vuong=goc.some(Boolean),can=ss(c[k+1],c[(k+3)%4]);loai='Hình thang'+(vuong?' vuông':can?' cân':'');
     ct.push(`Diện tích = (đáy lớn + đáy bé) × chiều cao : 2 = (${lam(Math.max(a,b))} + ${lam(Math.min(a,b))}) × ${lam(h)} : 2 ${eq(S)}${d2}`)}
    else{loai='Tứ giác';ct.push(`Diện tích (chia thành 2 tam giác) ${eq(S)}${d2}`)}}
   else ct.push(`Diện tích (chia thành ${n-2} tam giác) ${eq(S)}${d2}`);
   if(!ct.some(x=>/^Chu vi/.test(x)))ct.unshift(`Chu vi = ${c.map(lam).join(' + ')} ${eq(cv)}${d}`);
   return {ten,loai,canh,ct}}
  function moTa(){const out=[];O.forEach(o=>{if(o.t==='dg'){const r=nhanDang(o);out.push(`<div class="mv-hd"><b>${r.loai} ${r.ten}</b><div>${r.canh}</div>${r.ct.map(x=>'<div>• '+E(x)+'</div>').join('')}</div>`)}
    else if(o.t==='tron'){const c=pid(o.c),p=pid(o.p);if(!c||!p)return;const r=kc(c,p),d=dv?' '+dv:'';out.push(`<div class="mv-hd"><b>Hình tròn tâm ${c.ten}</b><div>Bán kính r ${eq(r)}${d}; đường kính ${eq(2*r)}${d}</div><div>• Chu vi = d × 3,14 ${eq(2*r)} × 3,14 ${eq(2*r*3.14)}${d}</div><div>• Diện tích = r × r × 3,14 ${eq(r)} × ${lam(r)} × 3,14 ${eq(r*r*3.14)}${dv?' '+dv+'²':''}</div></div>`)}
    else if(o.t==='doan'){const a=pid(o.a),b=pid(o.b);if(a&&b)out.push(`<div class="mv-hd">Đoạn ${a.ten}${b.ten} ${eq(kc(a,b))}${dv?' '+dv:''}</div>`)}
    else if(o.t==='cao'){const p=pid(o.p),h=pid(o.h);if(p&&h)out.push(`<div class="mv-hd">Đường cao ${p.ten}${h.ten} ${eq(kc(p,h))}${dv?' '+dv:''} (vuông góc với ${pid(o.a).ten}${pid(o.b).ten})</div>`)}
    else if(o.t==='duong'||o.t==='tia'){const a=pid(o.a),b=pid(o.b);if(a&&b)out.push(`<div class="mv-hd">${o.t==='duong'?'Đường thẳng':'Tia'} ${a.ten}${b.ten}${o.t==='duong'?': '+pt(a,b.x-a.x,b.y-a.y):''}</div>`)}
    else if(o.t==='vec'){const a=pid(o.a),b=pid(o.b);if(a&&b)out.push(`<div class="mv-hd">Vectơ ${a.ten}${b.ten} = (${so2(b.x-a.x)}; ${so2(b.y-a.y)}), độ dài ${eq(kc(a,b))}${dv?' '+dv:''}</div>`)}
    else if(o.t==='goc'){const a=pid(o.a),c=pid(o.c),b=pid(o.b);if(a&&b&&c){const g=doGoc(a,c,b),r=Math.round(g*10)/10;out.push(`<div class="mv-hd">Góc ${a.ten}${c.ten}${b.ten} ${Math.abs(g-r)<1e-6?'=':'≈'} ${String(r).replace('.',',')}° (${g<89.95?'góc nhọn':g<90.05?'góc vuông':g<179.95?'góc tù':'góc bẹt'})</div>`)}}
    else if(o.t==='ss'||o.t==='vgc'){const p=pid(o.p),a=pid(o.a),b=pid(o.b),h=huongDT(o);if(p&&a&&b&&h)out.push(`<div class="mv-hd">Đường thẳng qua ${p.ten} ${o.t==='ss'?'song song':'vuông góc'} với ${a.ten}${b.ten}: ${pt(p,h.dx,h.dy)}</div>`)}
    else if(o.t==='trung'){const a=pid(o.a),b=pid(o.b),m=pid(o.m);if(a&&b&&m)out.push(`<div class="mv-hd">${m.ten} là trung điểm ${a.ten}${b.ten}: ${a.ten}${m.ten} = ${m.ten}${b.ten} ${eq(kc(a,b)/2)}${dv?' '+dv:''}</div>`)}});
   return out.join('')||'<div class="note">Chọn công cụ rồi bấm lên bảng để vẽ. Mọi điểm tự bắt vào nút lưới hoặc điểm có sẵn.</div>'}
  /* toạ độ */
  let W0=800,H0=500;const X=x=>W0/2+(x-view.cx)*view.sc,Y=y=>H0/2-(y-view.cy)*view.sc,wx=px=>view.cx+(px-W0/2)/view.sc,wy=py=>view.cy-(py-H0/2)/view.sc;
  const buocLuoi=()=>{const c=[1,2,5,10,20,50,100,200,500,1000];return c.find(v=>v*view.sc>=22)||1000};
  function fit(){const ps=P.length?P:[{x:0,y:0},{x:10,y:6}];let x0=Math.min(...ps.map(p=>p.x)),x1=Math.max(...ps.map(p=>p.x)),y0=Math.min(...ps.map(p=>p.y)),y1=Math.max(...ps.map(p=>p.y));const w=Math.max(x1-x0,1),h=Math.max(y1-y0,1);
   view.cx=(x0+x1)/2;view.cy=(y0+y1)/2;view.sc=Math.min((W0-120)/w,(H0-120)/h);if(!P.length){view.sc=Math.min(W0,H0)/14;view.cx=6;view.cy=4}}
  function segW(boQua){const L=[],add=(a,b,inf)=>{if(a&&b&&a!==boQua&&b!==boQua&&kc(a,b)>1e-9)L.push([a,b,inf||0])};O.forEach(o=>{if(o.t==='doan'||o.t==='vec')add(pid(o.a),pid(o.b));else if(o.t==='dg'){const ps=o.ps.map(pid);ps.forEach((q,i)=>add(q,ps[(i+1)%ps.length]))}else if(o.t==='cao')add(pid(o.p),pid(o.h));else if(o.t==='duong')add(pid(o.a),pid(o.b),2);else if(o.t==='tia')add(pid(o.a),pid(o.b),1)});return L}
  const trongT=(t,inf)=>inf===2||(inf===1?t>=-1e-9:t>=-1e-9&&t<=1+1e-9);
  function bat(px,py,boQua){let best=null,bd=14;P.forEach(p=>{if(p===boQua)return;const d=Math.hypot(X(p.x)-px,Y(p.y)-py);if(d<bd){bd=d;best=p}});if(best)return {p:best,x:best.x,y:best.y,k:'end'};
   const L=segW(boQua);let c=null;const thu=(x,y,k,d0,ex)=>{const d=Math.hypot(X(x)-px,Y(y)-py);if(d<(d0||14)&&(!c||d<c.d))c=Object.assign({x,y,k,d},ex||{})};
   if(OS.int)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const [a,b,ia]=L[i],[cc,dd,ib]=L[j],r={x:b.x-a.x,y:b.y-a.y},q={x:dd.x-cc.x,y:dd.y-cc.y},den=r.x*q.y-r.y*q.x;if(Math.abs(den)<1e-12)continue;const s=((cc.x-a.x)*q.y-(cc.y-a.y)*q.x)/den,u=((cc.x-a.x)*r.y-(cc.y-a.y)*r.x)/den;if(trongT(s,ia)&&trongT(u,ib))thu(a.x+s*r.x,a.y+s*r.y,'int')}
   if(OS.int)O.forEach(o=>{if(o.t!=='tron')return;const ce=pid(o.c),pp=pid(o.p);if(!ce||!pp)return;const rr=kc(ce,pp);L.forEach(([a,b,inf])=>{const dx=b.x-a.x,dy=b.y-a.y,A2=dx*dx+dy*dy,B2=2*(dx*(a.x-ce.x)+dy*(a.y-ce.y)),C2=(a.x-ce.x)**2+(a.y-ce.y)**2-rr*rr,D=B2*B2-4*A2*C2;if(D<0)return;[(-B2-Math.sqrt(D))/(2*A2),(-B2+Math.sqrt(D))/(2*A2)].forEach(tt=>{if(trongT(tt,inf))thu(a.x+tt*dx,a.y+tt*dy,'int')})})});
   if(c)return c;
   if(OS.mid)L.forEach(([a,b,inf])=>{if(!inf)thu((a.x+b.x)/2,(a.y+b.y)/2,'mid',14,{seg:[a,b]})});if(c)return c;
   if(OS.per&&lien&&lien.length){const s0=lien[lien.length-1];L.forEach(([a,b,inf])=>{if(a===s0||b===s0)return;const dx=b.x-a.x,dy=b.y-a.y,tt=((s0.x-a.x)*dx+(s0.y-a.y)*dy)/(dx*dx+dy*dy);if(trongT(tt,inf))thu(a.x+tt*dx,a.y+tt*dy,'per')});
    O.forEach(o=>{if(o.t!=='tron')return;const ce=pid(o.c),pp=pid(o.p);if(!ce||!pp||ce===s0)return;const rr=kc(ce,pp),d0=kc(ce,s0);if(d0<1e-9)return;thu(ce.x+(s0.x-ce.x)/d0*rr,ce.y+(s0.y-ce.y)/d0*rr,'per')});if(c)return c}
   if(OS.nea){const wxp=wx(px),wyp=wy(py);L.forEach(([a,b,inf])=>{const dx=b.x-a.x,dy=b.y-a.y,tt=((wxp-a.x)*dx+(wyp-a.y)*dy)/(dx*dx+dy*dy);if(trongT(tt,inf))thu(a.x+tt*dx,a.y+tt*dy,'nea',10)});
    O.forEach(o=>{if(o.t!=='tron')return;const ce=pid(o.c),pp=pid(o.p);if(!ce||!pp)return;const rr=kc(ce,pp),d0=Math.hypot(wxp-ce.x,wyp-ce.y);if(d0<1e-9)return;thu(ce.x+(wxp-ce.x)/d0*rr,ce.y+(wyp-ce.y)/d0*rr,'nea',10)});if(c)return c}const st=buocLuoi()/(opt.min?2:1);return {x:Math.round(wx(px)/st)*st,y:Math.round(wy(py)/st)*st}}
  function ve(g,W,H,s){W0=W;H0=H;if(!daFit){fit();view.sc0=view.sc;daFit=true}view.sc=view.sc0*(s.zm||10)/10;capNhat();
   g.fillStyle='#0b2233';g.fillRect(0,0,W,H);const st=buocLuoi();g.lineWidth=1;
   for(let x=Math.floor(wx(0)/st)*st;x<=wx(W);x+=st){g.strokeStyle=Math.abs(x/st/5-Math.round(x/st/5))<1e-9?'rgba(255,255,255,.14)':'rgba(255,255,255,.06)';g.beginPath();g.moveTo(X(x),0);g.lineTo(X(x),H);g.stroke()}
   for(let y=Math.floor(wy(H)/st)*st;y<=wy(0);y+=st){g.strokeStyle=Math.abs(y/st/5-Math.round(y/st/5))<1e-9?'rgba(255,255,255,.14)':'rgba(255,255,255,.06)';g.beginPath();g.moveTo(0,Y(y));g.lineTo(W,Y(y));g.stroke()}
   chu(g,'1 ô = '+so2(st)+(dv?' '+dv:''),W-12,H-14,C.mute,13,'right');
   const net=(a,b,c,w,dash)=>{g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash||[]);g.beginPath();g.moveTo(X(a.x),Y(a.y));g.lineTo(X(b.x),Y(b.y));g.stroke();g.setLineDash([])};
   const nhan=(a,b,c)=>{if(!hienSo)return;const mx=(X(a.x)+X(b.x))/2,my=(Y(a.y)+Y(b.y))/2,nx=-(Y(b.y)-Y(a.y)),ny=X(b.x)-X(a.x),L=Math.hypot(nx,ny)||1;chu(g,lam(kc(a,b)),mx+nx/L*16,my+ny/L*16,c||C.gold,14)};
   const vuongMark=(p,u,v)=>{const s1=10/view.sc,lu=Math.hypot(u.x,u.y),lv=Math.hypot(v.x,v.y);if(!lu||!lv)return;const a={x:p.x+u.x/lu*s1,y:p.y+u.y/lu*s1},b={x:p.x+v.x/lv*s1,y:p.y+v.y/lv*s1},c={x:a.x+v.x/lv*s1,y:a.y+v.y/lv*s1};g.strokeStyle=C.ink;g.lineWidth=1.3;g.beginPath();g.moveTo(X(a.x),Y(a.y));g.lineTo(X(c.x),Y(c.y));g.lineTo(X(b.x),Y(b.y));g.stroke()};
   const vo=(p,dx,dy,tia)=>{const L=Math.hypot(dx,dy)||1,T=(W+H)/view.sc*2/L;return [{x:p.x+(tia?0:-T)*dx,y:p.y+(tia?0:-T)*dy},{x:p.x+T*dx,y:p.y+T*dy}]};
   O.forEach(o=>{if(o.t==='dg'){const ps=o.ps.map(pid).filter(Boolean);g.fillStyle=rgba(o.mau,.16)||'rgba(94,234,212,.16)';g.beginPath();ps.forEach((p,i)=>i?g.lineTo(X(p.x),Y(p.y)):g.moveTo(X(p.x),Y(p.y)));g.closePath();g.fill();
     ps.forEach((p,i)=>{const q=ps[(i+1)%ps.length];net(p,q,o.mau||C.mint,3);nhan(p,q)});ps.forEach((p,i)=>{const u=vec(p,ps[(i+ps.length-1)%ps.length]),v=vec(p,ps[(i+1)%ps.length]);if(vuongGoc(u,v))vuongMark(p,u,v)});
     if((hienCT.cv||hienCT.dt||hienCT.goc||o.hien&&(o.hien.cv||o.hien.dt||o.hien.goc))&&ps.length>=3){const d=dv?' '+dv:'',S=dtDa(ps),cx=ps.reduce((s2,p)=>s2+p.x,0)/ps.length,cy=ps.reduce((s2,p)=>s2+p.y,0)/ps.length,ln=[];const hs=k=>hienCT[k]||o.hien&&o.hien[k];if(hs('dt'))ln.push('S '+eq(S)+(dv?' '+dv+'²':''));if(hs('cv'))ln.push('P '+eq(ps.reduce((s2,p,i)=>s2+kc(p,ps[(i+1)%ps.length]),0))+d);
      ln.forEach((s2,i)=>chu(g,s2,X(cx),Y(cy)+(i-(ln.length-1)/2)*20,'#fef3c7',15));
      if(hs('goc')){const sg=Math.sign(ps.reduce((s2,p,i)=>{const q=ps[(i+1)%ps.length];return s2+p.x*q.y-q.x*p.y},0))||1;ps.forEach((p,i)=>{const pr=ps[(i+ps.length-1)%ps.length],nx=ps[(i+1)%ps.length];let a1=Math.atan2(nx.y-p.y,nx.x-p.x),a2=Math.atan2(pr.y-p.y,pr.x-p.x),dg=(a2-a1)*sg;while(dg<0)dg+=2*Math.PI;while(dg>=2*Math.PI)dg-=2*Math.PI;const deg=dg*180/Math.PI,mid=a1+sg*dg/2;
        if(Math.abs(deg-90)<.05)return;g.strokeStyle='#fde68a';g.lineWidth=1.4;g.beginPath();for(let k=0;k<=16;k++){const tt=a1+sg*dg*k/16;const x=X(p.x)+16*Math.cos(tt),y=Y(p.y)-16*Math.sin(tt);k?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();chu(g,so2(deg)+'°',X(p.x)+34*Math.cos(mid),Y(p.y)-34*Math.sin(mid),'#fde68a',12)})}}}
    else if(o.t==='tron'){const c=pid(o.c),p=pid(o.p);if(c&&p){g.fillStyle=rgba(o.mau,.14)||'rgba(96,165,250,.14)';g.strokeStyle=o.mau||C.sky;g.lineWidth=3;g.beginPath();g.arc(X(c.x),Y(c.y),kc(c,p)*view.sc,0,7);g.fill();g.stroke();const r=kc(c,p),ln=[],hs=k=>hienCT[k]||o.hien&&o.hien[k];if(hs('dt'))ln.push('S ≈ '+so2(Math.PI*r*r)+(dv?' '+dv+'²':''));if(hs('cv'))ln.push('C ≈ '+so2(2*Math.PI*r)+(dv?' '+dv:''));ln.forEach((s2,i)=>chu(g,s2,X(c.x),Y(c.y)-r*view.sc*.45+i*20,'#fef3c7',15))}}
    else if(o.t==='doan'){const a=pid(o.a),b=pid(o.b);if(a&&b){net(a,b,o.mau||C.gold,2.6);nhan(a,b,o.mau||C.gold)}}
    else if(o.t==='duong'||o.t==='tia'){const a=pid(o.a),b=pid(o.b);if(a&&b){const [u,v]=vo(a,b.x-a.x,b.y-a.y,o.t==='tia');net(u,v,o.mau||'#a5b4fc',2.2)}}
    else if(o.t==='ss'||o.t==='vgc'){const p=pid(o.p),h=huongDT(o);if(p&&h){const [u,v]=vo(p,h.dx,h.dy);net(u,v,o.mau||'#c4b5fd',2,[10,6]);if(o.t==='vgc'){const a=pid(o.a),b=pid(o.b),dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy||1,t2=((p.x-a.x)*dx+(p.y-a.y)*dy)/L,f={x:a.x+t2*dx,y:a.y+t2*dy};vuongMark(f,{x:h.dx,y:h.dy},{x:dx,y:dy})}}}
    else if(o.t==='vec'){const a=pid(o.a),b=pid(o.b);if(a&&b){const c=o.mau||'#fb923c';net(a,b,c,2.8);const an=Math.atan2(Y(b.y)-Y(a.y),X(b.x)-X(a.x));g.fillStyle=c;g.beginPath();g.moveTo(X(b.x),Y(b.y));g.lineTo(X(b.x)-14*Math.cos(an-.35),Y(b.y)-14*Math.sin(an-.35));g.lineTo(X(b.x)-14*Math.cos(an+.35),Y(b.y)-14*Math.sin(an+.35));g.closePath();g.fill();nhan(a,b,c)}}
    else if(o.t==='goc'){const a=pid(o.a),c=pid(o.c),b=pid(o.b);if(a&&b&&c){const gg=doGoc(a,c,b),col=o.mau||'#facc15';net(c,a,col,2.4);net(c,b,col,2.4);if(Math.abs(gg-90)<.05){g.save();vuongMark(c,vec(c,a),vec(c,b));g.restore()}else{const a1=Math.atan2(a.y-c.y,a.x-c.x);let dl=Math.atan2(b.y-c.y,b.x-c.x)-a1;while(dl>Math.PI)dl-=2*Math.PI;while(dl<-Math.PI)dl+=2*Math.PI;const r=26;g.strokeStyle=col;g.lineWidth=2.2;g.beginPath();for(let k=0;k<=24;k++){const tt=a1+dl*k/24;const x=X(c.x)+r*Math.cos(tt),y=Y(c.y)-r*Math.sin(tt);k?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();const tm=a1+dl/2;chu(g,String(Math.round(gg*10)/10).replace('.',',')+'°',X(c.x)+(r+20)*Math.cos(tm),Y(c.y)-(r+20)*Math.sin(tm),col,14)}}}
    else if(o.t==='chu'){chu(g,o.s,X(o.x),Y(o.y),o.mau||C.ink,17,'left')}
    else if(o.t==='cao'){const p=pid(o.p),h=pid(o.h),a=pid(o.a),b=pid(o.b);if(p&&h){net(p,h,C.pink,2,[7,5]);nhan(p,h,C.pink);const t=((h.x-a.x)*(b.x-a.x)+(h.y-a.y)*(b.y-a.y));if(a&&b){const u=vec(h,p),v=vec(h,kc(h,a)>1e-9?a:b);vuongMark(h,u,v);
      const lo=Math.min(0,t/((b.x-a.x)**2+(b.y-a.y)**2||1)),hi=Math.max(1,t/((b.x-a.x)**2+(b.y-a.y)**2||1));if(lo<0||hi>1)net({x:a.x+(b.x-a.x)*lo,y:a.y+(b.y-a.y)*lo},{x:a.x+(b.x-a.x)*hi,y:a.y+(b.y-a.y)*hi},'rgba(244,114,182,.5)',1.4,[4,4])}}}});
   if(net2&&net2.length>1){g.strokeStyle='rgba(251,191,36,.9)';g.lineWidth=3;g.lineCap='round';g.lineJoin='round';g.beginPath();net2.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}
   if(lien&&lien.length&&hover){const a=lien[lien.length-1];net(a,hover,'rgba(255,255,255,.6)',2,[6,5]);if(tool==='tron'&&lien.length===1){g.strokeStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(X(a.x),Y(a.y),kc(a,hover)*view.sc,0,7);g.stroke()}}
   P.forEach(p=>{const on=sel.includes(p)||lien&&lien.includes(p);g.fillStyle=p.dep?C.pink:on?C.gold:C.ink;g.beginPath();g.arc(X(p.x),Y(p.y),p.dep?4.5:6,0,7);g.fill();chu(g,p.ten,X(p.x)+11,Y(p.y)-13,p.dep?C.pink:C.ink,16,'left')});
   if(chonB&&chonB.k==='hinh'){const o=O[chonB.i];if(o&&o.t==='dg'){const ps=o.ps.map(pid).filter(Boolean),r=nhanDang(o);g.strokeStyle='#fde68a';g.lineWidth=5;g.globalAlpha=.8;g.beginPath();ps.forEach((p,i)=>i?g.lineTo(X(p.x),Y(p.y)):g.moveTo(X(p.x),Y(p.y)));g.closePath();g.stroke();g.globalAlpha=1;const cx=ps.reduce((s2,p)=>s2+X(p.x),0)/ps.length,cy=ps.reduce((s2,p)=>s2+Y(p.y),0)/ps.length;veHop(g,cx+30,cy-60,[r.loai+' '+r.ten].concat(r.ct.slice(0,3)),W,H)}
     else if(o&&o.t==='tron'){const c=pid(o.c),q=pid(o.p);if(c&&q){const rr=kc(c,q);g.strokeStyle='#fde68a';g.lineWidth=5;g.globalAlpha=.8;g.beginPath();g.arc(X(c.x),Y(c.y),rr*view.sc,0,7);g.stroke();g.globalAlpha=1;veHop(g,X(c.x)+rr*view.sc*.7,Y(c.y)-rr*view.sc*.7,['Hình tròn tâm '+c.ten,'Bán kính '+eq(rr)+(dv?' '+dv:''),'Chu vi ≈ '+so2(2*Math.PI*rr)+(dv?' '+dv:''),'Diện tích ≈ '+so2(Math.PI*rr*rr)+(dv?' '+dv+'²':'')],W,H)}}}
   if(chonB&&chonB.k!=='hinh'){const d=dv?' '+dv:'',f2=v=>so2(v).replace('-','−');if(chonB.k==='seg'){const a=pid(chonB.a),b=pid(chonB.b);if(a&&b){g.strokeStyle='#fde68a';g.lineWidth=6;g.globalAlpha=.8;g.beginPath();g.moveTo(X(a.x),Y(a.y));g.lineTo(X(b.x),Y(b.y));g.stroke();g.globalAlpha=1;const L2=kc(a,b),an=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
      veHop(g,(X(a.x)+X(b.x))/2,(Y(a.y)+Y(b.y))/2,['Đoạn '+a.ten+b.ten+': dài '+eq(L2)+d,'Đường thẳng '+a.ten+b.ten+': '+pt(a,b.x-a.x,b.y-a.y),a.ten+'('+f2(a.x)+'; '+f2(a.y)+')  '+b.ten+'('+f2(b.x)+'; '+f2(b.y)+')','Trung điểm ('+f2((a.x+b.x)/2)+'; '+f2((a.y+b.y)/2)+')','Góc với phương ngang ≈ '+so2(Math.abs(((an%180)+180)%180>90?180-((an%180)+180)%180:((an%180)+180)%180))+'°'],W,H)}}
     else{const c=pid(chonB.c),q=pid(chonB.p);if(c&&q){const r=kc(c,q);g.strokeStyle='#fde68a';g.lineWidth=6;g.globalAlpha=.8;g.beginPath();g.arc(X(c.x),Y(c.y),r*view.sc,0,7);g.stroke();g.globalAlpha=1;veHop(g,X(c.x)+r*view.sc*.7,Y(c.y)-r*view.sc*.7,['Đường tròn tâm '+c.ten+'('+f2(c.x)+'; '+f2(c.y)+')','Bán kính '+eq(r)+d+', đường kính '+eq(2*r)+d,'Chu vi ≈ '+so2(2*Math.PI*r)+d,'Diện tích ≈ '+so2(Math.PI*r*r)+(dv?' '+dv+'²':'')],W,H)}}}
   if(hover&&tool!=='keo'){if(hover.k)veMoc(g,X(hover.x),Y(hover.y),hover.k);else{g.strokeStyle=C.gold;g.lineWidth=2;g.beginPath();g.arc(X(hover.x),Y(hover.y),7,0,7);g.stroke()}}
   if(api&&api.side)ve3DUI(api.side);if(api&&api.side)api.side.querySelector('.mv-ct').innerHTML=(api.hienKQ()||opt.tuDo)?moTa():'<div class="note">Bấm <b>👁 Hiện kết quả</b> để xem nhận dạng hình và công thức tính (cập nhật ngay khi kéo, vẽ thêm).</div>'}
  /* tương tác chuột / chạm */
  function tuongTac(cv,a){api=Object.assign(api||{},a);const toPx=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
   const down=e=>{const [px,py]=toPx(e);if(e.button===1){e.preventDefault();cv.setPointerCapture(e.pointerId);keo={pan:[px,py,view.cx,view.cy]};cv.style.cursor='grabbing';return}if(e.button===2){e.preventDefault();lien=null;net2=null;keo=null;hover=null;const bk=api&&api.side&&api.side.querySelector('[data-dh=keo]');if(bk&&tool!=='keo')bk.click();else a.ve();return}const b=bat(px,py);cv.setPointerCapture(e.pointerId);
    if(tool==='tay'){net2=[[px,py]];return}
    if(tool==='keo'){if(b.p&&!b.p.dep){luu();keo={p:b.p}}else keo={pan:[px,py,view.cx,view.cy]};return}
    if(tool==='chu'){let s='';try{s=prompt('Nhập chữ / ghi chú đặt lên bảng:','')||''}catch(_){}if(s.trim()){luu();O.push({t:'chu',x:b.x,y:b.y,s:s.trim()})}a.ve();return}
    if(tool==='xoa'){const tc=O.findIndex(o=>o.t==='chu'&&Math.hypot(X(o.x)-px,Y(o.y)-py)<26);if(tc>=0&&!b.p){luu();O.splice(tc,1);a.ve();return}if(b.p){luu();const id=b.p.id,refs=o=>[o.a,o.b,o.c,o.p,o.m,o.h].concat(o.ps||[]);O=O.filter(o=>!refs(o).includes(id));P=P.filter(p=>p.id!==id&&(!p.dep||O.some(o=>refs(o).includes(p.id))));a.ve()}return}
    luu();const p=b.p||(b.k==='mid'&&b.seg?(()=>{const m=them(0,0,null,1);O.push({t:'trung',a:b.seg[0].id,b:b.seg[1].id,m:m.id});capNhat();return m})():them(b.x,b.y));
    if(tool==='diem'){a.ve();return}
    if(['doan','tron','trung','duong','tia','vec'].includes(tool)){lien=lien||[];lien.push(p);if(lien.length===2){if(lien[0]!==lien[1]){if(['doan','duong','tia','vec'].includes(tool))O.push({t:tool,a:lien[0].id,b:lien[1].id});else if(tool==='tron')O.push({t:'tron',c:lien[0].id,p:lien[1].id});else{const m=them(0,0,null,1);O.push({t:'trung',a:lien[0].id,b:lien[1].id,m:m.id})}}lien=null}a.ve();return}
    if(tool==='dg'){lien=lien||[];if(lien.length>=3&&p===lien[0]){O.push({t:'dg',ps:lien.map(q=>q.id)});lien=null}else if(!lien.includes(p))lien.push(p);a.ve();return}
    if(['cao','goc','ss','vgc'].includes(tool)){lien=lien||[];lien.push(p);if(lien.length===3){const [q,x,y]=lien;if(q!==x&&q!==y&&x!==y){if(tool==='cao'){const h=them(0,0,'H',1);O.push({t:'cao',p:q.id,a:x.id,b:y.id,h:h.id})}else if(tool==='goc')O.push({t:'goc',a:q.id,c:x.id,b:y.id});else O.push({t:tool,p:q.id,a:x.id,b:y.id})}lien=null}a.ve();return}};
   const move=e=>{const [px,py]=toPx(e);if(net2){net2.push([px,py]);a.ve();return}if(keo){if(keo.p){const b=bat(px,py,keo.p);keo.p.x=b.x;keo.p.y=b.y}else{view.cx=keo.pan[2]-(px-keo.pan[0])/view.sc;view.cy=keo.pan[3]+(py-keo.pan[1])/view.sc}a.ve();return}hover=bat(px,py);if(tool!=='keo')a.ve()};
   const up=e=>{if(keo&&keo.pan){cv.style.cursor='crosshair';const [px,py]=toPx(e);if(Math.hypot(px-keo.pan[0],py-keo.pan[1])<5){let b=null,bd=9;segW().forEach(([s0,s1])=>{const f=chan2([px,py],[X(s0.x),Y(s0.y)],[X(s1.x),Y(s1.y)]);if(!f||f.t<0||f.t>1)return;const d=Math.hypot(f.x-px,f.y-py);if(d<bd){bd=d;b={k:'seg',a:s0.id,b:s1.id}}});
    O.forEach(o=>{if(o.t!=='tron')return;const c=pid(o.c),q=pid(o.p);if(!c||!q)return;const d=Math.abs(Math.hypot(X(c.x)-px,Y(c.y)-py)-kc(c,q)*view.sc);if(d<bd){bd=d;b={k:'tron',c:c.id,p:q.id}}});if(!b){const wx0=wx(px),wy0=wy(py);for(let i=O.length-1;i>=0&&!b;i--){const o=O[i];if(o.t==='dg'){const ps=o.ps.map(pid).filter(Boolean);let ins=false;for(let j=0,k=ps.length-1;j<ps.length;k=j++){if((ps[j].y>wy0)!==(ps[k].y>wy0)&&wx0<(ps[k].x-ps[j].x)*(wy0-ps[j].y)/(ps[k].y-ps[j].y)+ps[j].x)ins=!ins}if(ins)b={k:'hinh',i}}else if(o.t==='tron'){const c=pid(o.c),q=pid(o.p);if(c&&q&&Math.hypot(wx0-c.x,wy0-c.y)<kc(c,q))b={k:'hinh',i}}}}chonB=b;capChon();a.ve()}}keo=null;if(net2){const n=net2;net2=null;nhanNet(n);a.ve()}};const wheel=e=>{e.preventDefault();const k=e.deltaY<0?1.12:1/1.12;view.sc0*=k;a.ve()};
   const key=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();hoan()}};
   const toMau=(f)=>e=>{const n0=O.length;f(e);if(mauMoi&&O.length>n0){for(let i=n0;i<O.length;i++)if(!O[i].mau&&O[i].t!=='cao'&&O[i].t!=='trung')O[i].mau=mauMoi;a.ve()}};const down2=toMau(down),up2=toMau(up);
   const ctx=e=>e.preventDefault(),md=e=>{if(e.button===1)e.preventDefault()};cv.addEventListener('contextmenu',ctx);cv.addEventListener('mousedown',md);cv.addEventListener('auxclick',md);
   cv.addEventListener('pointerdown',down2);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up2);cv.addEventListener('wheel',wheel,{passive:false});document.addEventListener('keydown',key);cv.style.touchAction='none';
   return ()=>{cv.removeEventListener('contextmenu',ctx);cv.removeEventListener('mousedown',md);cv.removeEventListener('auxclick',md);cv.removeEventListener('pointerdown',down2);cv.removeEventListener('pointermove',move);cv.removeEventListener('pointerup',up2);cv.removeEventListener('wheel',wheel);document.removeEventListener('keydown',key);api=null}}
  const MAUH={tgdeu:'Tam giác đều',tgv:'Tam giác vuông',tgc:'Tam giác cân',vuong:'Hình vuông',cn:'Hình chữ nhật',thoi:'Hình thoi',bh:'Hình bình hành',thang:'Hình thang',thangv:'Hình thang vuông',tgvc:'Tam giác vuông cân',tgt:'Tam giác thường',ngu:'Ngũ giác đều',luc:'Lục giác đều',bat:'Bát giác đều',sao:'Ngôi sao 5 cánh',chuL:'Hình ghép chữ L',chuT:'Hình ghép chữ T',tron:'Hình tròn'};
  function chenMau(k){luu();const st=buocLuoi(),u=st,co=P.length>0,cx=co?Math.round((Math.max(...P.map(p=>p.x))+5*u)/st)*st:Math.round(view.cx/st)*st,cy=co?Math.round((P.reduce((a,p)=>a+p.y,0)/P.length)/st)*st:Math.round(view.cy/st)*st;let ps=[];const A=(x,y)=>them(cx+x*u,cy+y*u);
   if(k==='tgdeu'){const r=3;ps=[0,1,2].map(i=>A(r*Math.cos(Math.PI/2+i*2*Math.PI/3),r*Math.sin(Math.PI/2+i*2*Math.PI/3)))}
   else if(k==='tgv')ps=[A(-3,-2),A(3,-2),A(-3,2)];else if(k==='tgc')ps=[A(-3,-2),A(3,-2),A(0,3)];else if(k==='vuong')ps=[A(-2,-2),A(2,-2),A(2,2),A(-2,2)];
   else if(k==='cn')ps=[A(-3,-2),A(3,-2),A(3,2),A(-3,2)];else if(k==='thoi')ps=[A(-3,0),A(0,-2),A(3,0),A(0,2)];else if(k==='bh')ps=[A(-4,-2),A(2,-2),A(4,2),A(-2,2)];
   else if(k==='thang')ps=[A(-4,-2),A(4,-2),A(2,2),A(-2,2)];else if(k==='thangv')ps=[A(-3,-2),A(4,-2),A(1,2),A(-3,2)];
   else if(k==='tgvc')ps=[A(-3,-3),A(3,-3),A(-3,3)];else if(k==='tgt')ps=[A(-3,-2),A(4,-2),A(1,3)];
   else if(k==='chuL')ps=[A(-3,-3),A(3,-3),A(3,-1),A(-1,-1),A(-1,3),A(-3,3)];else if(k==='chuT')ps=[A(-1,-3),A(1,-3),A(1,1),A(3,1),A(3,3),A(-3,3),A(-3,1),A(-1,1)];
   else if(k==='sao')ps=[...Array(10)].map((_,i)=>{const r=i%2?1.25:3,t=Math.PI/2+i*Math.PI/5;return A(r*Math.cos(t),r*Math.sin(t))});
   else if(k==='ngu'||k==='luc'||k==='bat'){const n=k==='ngu'?5:k==='luc'?6:8,r=3;ps=[...Array(n)].map((_,i)=>A(r*Math.cos(Math.PI/2+i*2*Math.PI/n),r*Math.sin(Math.PI/2+i*2*Math.PI/n)))}
   else if(k==='tron'){const c=A(0,0),q=A(3,0);O.push({t:'tron',c:c.id,p:q.id},{t:'doan',a:c.id,b:q.id})}
   if(ps.length)O.push({t:'dg',ps:ps.map(p=>p.id)});if(co){fit();view.sc0=view.sc;api&&api.reset?api.reset('zm',10):api&&api.ve()}else api&&api.ve()}
  /* nhận dạng nét vẽ tay → hình chuẩn */
  function rdp(ps,eps){if(ps.length<3)return ps;let dm=0,id=0;const [a,b]=[ps[0],ps[ps.length-1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let i=1;i<ps.length-1;i++){const d=L<1e-6?Math.hypot(ps[i][0]-a[0],ps[i][1]-a[1]):Math.abs((b[0]-a[0])*(a[1]-ps[i][1])-(a[0]-ps[i][0])*(b[1]-a[1]))/L;if(d>dm){dm=d;id=i}}if(dm>eps){const l=rdp(ps.slice(0,id+1),eps),r=rdp(ps.slice(id),eps);return l.slice(0,-1).concat(r)}return [a,b]}
  function nhanNet(ps){if(ps.length<4)return;let len=0;for(let i=1;i<ps.length;i++)len+=Math.hypot(ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1]);if(len<20)return;
   const xs=ps.map(p=>p[0]),ys=ps.map(p=>p[1]),diag=Math.hypot(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)),dong=Math.hypot(ps[0][0]-ps[ps.length-1][0],ps[0][1]-ps[ps.length-1][1])<Math.max(24,.2*diag);luu();
   const diemOf=q=>{const b=bat(q[0],q[1]);return b.p||them(b.x,b.y)};
   if(dong){const cx=xs.reduce((a,b)=>a+b,0)/xs.length,cy=ys.reduce((a,b)=>a+b,0)/ys.length,rs=ps.map(p=>Math.hypot(p[0]-cx,p[1]-cy)),rm=rs.reduce((a,b)=>a+b,0)/rs.length,sd=Math.sqrt(rs.reduce((a,b)=>a+(b-rm)**2,0)/rs.length);
    let cs=rdp(ps.concat([ps[0]]),Math.max(10,.07*diag)).slice(0,-1);if(cs.length>1&&Math.hypot(cs[0][0]-cs[cs.length-1][0],cs[0][1]-cs[cs.length-1][1])<.15*diag)cs.pop();
    if(sd/rm<.14&&cs.length>=5||cs.length>8){const c=diemOf([cx,cy]),st=buocLuoi(),r=Math.max(st,Math.round(rm/view.sc/st)*st),q=them(c.x+r,c.y);O.push({t:'tron',c:c.id,p:q.id},{t:'doan',a:c.id,b:q.id});return}
    if(cs.length>=3){const vs=[];cs.forEach(q=>{const p=diemOf(q);if(!vs.includes(p))vs.push(p)});if(vs.length>=3)O.push({t:'dg',ps:vs.map(p=>p.id)});return}}
   const cs=rdp(ps,Math.max(10,.06*diag)),vs=cs.map(diemOf);for(let i=1;i<vs.length;i++)if(vs[i]!==vs[i-1])O.push({t:'doan',a:vs[i-1].id,b:vs[i].id})}
  function hoan(){const u=undo.pop();if(!u)return;const j=JSON.parse(u);P=j.P;O=j.O;lien=null;api&&api.ve()}
  function capChon(){const el=api&&api.side&&api.side.querySelector('.mv-chon');if(!el)return;const o=chonB&&chonB.k==='hinh'?O[chonB.i]:null;if(!o){el.innerHTML='';return}const ten=o.t==='tron'?'Hình tròn tâm '+(pid(o.c)||{}).ten:(()=>{const r=nhanDang(o);return r.loai+' '+r.ten})(),h=o.hien||{};
   el.innerHTML=`<div style="padding:6px;border:1px solid #fcd34d;border-radius:8px;background:#fffbeb;font-size:12.5px"><b>Riêng ${E(ten)}:</b><div class="mv-tools" style="margin-top:4px">${[['dt','Diện tích'],['cv','Chu vi']].concat(o.t==='dg'?[['goc','Số đo góc']]:[]).map(([k,t2])=>`<button data-cto="${k}" class="${h[k]?'on':''}">${t2}</button>`).join('')}</div></div>`}
  function dsHinh3D(){return O.map((o,i)=>({o,i})).filter(x=>x.o.t==='dg'&&x.o.ps.map(pid).filter(Boolean).length>=3||x.o.t==='tron'&&pid(x.o.c)&&pid(x.o.p))}
  function ve3DUI(el){const sh=el.querySelector('.mv-3h');if(!sh)return;const L=dsHinh3D(),sig=L.map(x=>x.i+':'+(x.o.ps||[x.o.c]).join()).join('|');if(sh.dataset.sig===sig)return;sh.dataset.sig=sig;const cu=sh.value;
   sh.innerHTML=L.length?L.map(x=>{let t;if(x.o.t==='tron')t='Hình tròn tâm '+pid(x.o.c).ten;else{const r=nhanDang(x.o);t=r.loai+' '+r.ten}return `<option value="${x.i}">${E(t)}</option>`}).join(''):'<option value="">(chưa có hình – hãy vẽ đa giác hoặc đường tròn)</option>';
   if(L.some(x=>String(x.i)===cu))sh.value=cu;else if(L.length)sh.value=String(L[L.length-1].i);veKieu(el)}
  function veKieu(el){const sh=el.querySelector('.mv-3h'),k=el.querySelector('.mv-3k'),o=sh.value===''?null:O[+sh.value];if(!o){k.innerHTML='';capH(el);return}
   if(o.t==='tron')k.innerHTML='<option value="tru">Hình trụ (kéo hình tròn lên)</option><option value="non">Hình nón (đỉnh trên tâm)</option><option value="cau">Hình cầu (quay quanh đường kính)</option>';
   else{const ps=o.ps.map(pid);k.innerHTML='<option value="lt">Lăng trụ đứng (kéo đáy lên)</option><option value="chopd">Hình chóp (đỉnh trên tâm đáy)</option>'+ps.map((p,i)=>`<option value="x${i}">Quay quanh cạnh ${p.ten}${ps[(i+1)%ps.length].ten}</option>`).join('')}capH(el)}
  function capH(el){const k=el.querySelector('.mv-3k').value,w=el.querySelector('.mv-3cw');if(w)w.hidden=!k||k[0]==='x'||k==='cau'}
  function tao3D(el){const sv=el.querySelector('.mv-3h').value,o=sv===''?null:O[+sv];if(!o||!api||!api.themTab)return;const k=el.querySelector('.mv-3k').value,hv=parseFloat(String(el.querySelector('.mv-3c').value).replace(',','.'));let sp,ten;
   if(o.t==='tron'){const c=pid(o.c),p=pid(o.p),r=Math.round(kc(c,p)*100)/100,h=hv>0?hv:r*2;sp={loai:k,r,h,dv};ten={tru:'Hình trụ',non:'Hình nón',cau:'Hình cầu'}[k]}
   else{const ps=o.ps.map(pid),nd=nhanDang(o),tenDay=nd.loai.replace(/^Hình /,'').replace(/^./,c=>c.toLowerCase())+' '+nd.ten;
    if(k==='lt'||k==='chopd'){const day=ps.map(p=>[p.x,-p.y]),c=cvPoly(day)/ps.length,h=hv>0?hv:Math.max(1,Math.round(c));sp={loai:k,day,h,dv,tenD:ps.map(p=>p.ten),tenDay};ten=k==='lt'?'Lăng trụ '+nd.ten:'Chóp S.'+nd.ten}
    else{const i=+k.slice(1),A=ps[i],B=ps[(i+1)%ps.length],Lc=kc(A,B)||1,u={x:(B.x-A.x)/Lc,y:(B.y-A.y)/Lc};let pr=ps.map(p=>{const w={x:p.x-A.x,y:p.y-A.y};return [u.x*w.y-u.y*w.x,u.x*w.x+u.y*w.y]});const pos=pr.some(q=>q[0]>1e-9),neg=pr.some(q=>q[0]<-1e-9);pr=pr.map(q=>[Math.abs(q[0])<1e-9?0:Math.abs(q[0]),q[1]]);
     sp={loai:'xoay',pr,tenPr:ps.map(p=>p.ten),tenDay,truc:'cạnh '+A.ten+B.ten,haiPhia:pos&&neg,dv};ten='Xoay '+nd.ten+' quanh '+A.ten+B.ten}}
   api.themTab({k:'hinh',ten:'🧊 '+ten},taoKhoi(sp))}
  const TOOLS=[['tay','✍️ Vẽ tay → hình chuẩn'],['keo','🖐 Kéo/di chuyển'],['diem','• Điểm'],['doan','／ Đoạn thẳng'],['dg','⬠ Đa giác'],['tron','◯ Đường tròn'],['cao','⊥ Đường cao'],['trung','◦ Trung điểm'],['duong','↔ Đường thẳng'],['tia','→ Tia'],['vec','➝ Vectơ'],['goc','∠ Đo góc'],['ss','∥ Song song'],['vgc','⟂ Vuông góc'],['chu','𝐓 Ghi chữ'],['xoa','✕ Xoá']];
  const HD={tay:'Vẽ một nét bằng tay (tam giác, tứ giác, đa giác, đường tròn, đoạn thẳng) – máy tự nhận dạng và dựng lại hình chuẩn, bắt vào lưới.',keo:'Kéo điểm để đổi hình (tự bắt lưới); kéo nền để di chuyển; lăn chuột để phóng to. Ở mọi công cụ: giữ chuột giữa để di chuyển bảng, bấm chuột phải để ngắt lệnh vẽ đang dở.',diem:'Bấm để đặt điểm (tự bắt vào nút lưới).',doan:'Bấm 2 điểm.',dg:'Bấm lần lượt các đỉnh, bấm lại đỉnh đầu để khép hình.',tron:'Bấm tâm, rồi bấm 1 điểm trên đường tròn.',cao:'Bấm đỉnh, rồi bấm 2 điểm của cạnh đáy.',trung:'Bấm 2 điểm đầu mút.',duong:'Bấm 2 điểm – vẽ đường thẳng kéo dài và hiện phương trình.',tia:'Bấm gốc tia, rồi 1 điểm trên tia.',vec:'Bấm điểm đầu, rồi điểm cuối của vectơ.',goc:'Bấm 3 điểm: điểm trên cạnh 1 → ĐỈNH góc → điểm trên cạnh 2. Số đo góc tự cập nhật khi kéo.',ss:'Bấm điểm cần đi qua, rồi 2 điểm của đường thẳng gốc.',vgc:'Bấm điểm cần đi qua, rồi 2 điểm của đường thẳng gốc.',chu:'Bấm vị trí rồi gõ chữ / ghi chú.',xoa:'Bấm vào điểm (xoá cả hình chứa điểm đó) hoặc vào dòng chữ cần xoá.'};
  function ganSide(el,a){el.innerHTML=`<div><b style="font-size:13.5px">📏 Dựng hình (bắt điểm tự động)</b><div class="mv-tools mv-dh" style="margin-top:6px">${TOOLS.map(([k,t])=>`<button data-dh="${k}" class="${k===tool?'on':''}">${t}</button>`).join('')}</div>
    <div class="note mv-hdan" style="margin-top:4px;font-size:12.5px"></div>
    <div class="mv-tools" style="margin-top:6px"><button data-dhx="undo">↶ Hoàn tác</button><button data-dhx="so">${hienSo?'🔢 Ẩn số đo':'🔢 Hiện số đo'}</button><button data-dhx="fit">🎯 Vừa khung</button><button data-dhx="moi">🗒 Bảng trống</button></div><div style="margin-top:6px;font-size:13px;color:#334155"><b>📊 Hiện trên hình:</b><div class="mv-tools" style="margin-top:4px">${[['cv','Chu vi'],['dt','Diện tích'],['goc','Số đo góc']].map(([k,t2])=>`<button data-ct="${k}" class="${hienCT[k]?'on':''}">${t2}</button>`).join('')}</div><div class="note" style="font-size:12px">Các nút trên áp dụng cho <b>tất cả</b> hình. Bấm vào bên trong một hình (công cụ 🖐 Kéo) để bật riêng cho hình đó; bấm vào cạnh/đường tròn để xem thông số.</div><div class="mv-chon" style="margin-top:4px"></div></div>
    <label style="margin-top:6px">➕ Chèn hình mẫu <select class="mv-mau" style="width:auto"><option value="">— chọn hình —</option>${Object.keys(MAUH).map(k=>`<option value="${k}">${MAUH[k]}</option>`).join('')}</select></label>
    <label style="margin-top:6px">Đơn vị mỗi ô <select class="mv-dv" style="width:auto">${['cm','dm','m','km','mm',''].map(u=>`<option value="${u}" ${u===dv?'selected':''}>${u||'(không ghi)'}</option>`).join('')}</select></label></div>
    <div style="margin-top:6px;font-size:13px;color:#334155">Màu hình vẽ mới: <span class="mv-tools mv-mm" style="display:inline-flex">${['','#5eead4','#fbbf24','#f472b6','#60a5fa','#f87171','#a3e635','#ffffff'].map(c=>`<button class="mau ${c===(mauMoi||'')?'on':''}" data-mm="${c}" title="${c?'Màu':'Màu mặc định'}" style="background:${c||'conic-gradient(#5eead4,#fbbf24,#f472b6,#60a5fa,#5eead4)'}"></button>`).join('')}</span></div>
    <div class="mv-3d" style="margin-top:10px;padding:8px;border:1px dashed #5eead4;border-radius:10px;background:#f0fdfa"><b style="font-size:13.5px">🧊 Tạo khối 3D từ hình vẽ</b>
     <label style="margin-top:4px">Hình <select class="mv-3h" style="width:100%"></select></label><label style="margin-top:4px">Cách tạo <select class="mv-3k" style="width:100%"></select></label>
     <label class="mv-3cw" style="margin-top:4px">Chiều cao <input class="mv-3c" type="number" step="any" min="0" placeholder="tự động" style="width:90px"> ${dv||''}</label>
     <div class="mv-tools" style="margin-top:6px"><button data-dhx="3d">🧊 Tạo 3D</button></div><div class="note" style="font-size:12px;margin-top:4px">Vẽ đa giác/đường tròn (hoặc vẽ tay một nét khép kín) rồi bấm để dựng lăng trụ, hình chóp, hình trụ, nón, cầu hoặc khối tròn xoay quanh một cạnh. Khối 3D mở ở thẻ mới – xoay, cắt, khai triển được.</div></div>
    <div class="mv-ct mv-kq" style="margin-top:8px"></div>`;
   const hd=()=>{el.querySelector('.mv-hdan').textContent=(HD[tool]||'')+(tool==='keo'?'':' (Chuột giữa: di chuyển bảng · Chuột phải: ngắt lệnh, về chế độ kéo/xem.)')};hd();
   el.addEventListener('click',e=>{const b=e.target.closest('[data-dh]');if(b){tool=b.dataset.dh;lien=null;el.querySelectorAll('[data-dh]').forEach(x=>x.classList.toggle('on',x===b));hd();a.ve();return}
    const x=e.target.closest('[data-dhx]');if(!x)return;const k=x.dataset.dhx;if(k==='undo')hoan();else if(k==='so'){hienSo=!hienSo;x.textContent=hienSo?'🔢 Ẩn số đo':'🔢 Hiện số đo';a.ve()}else if(k==='fit'){fit();view.sc0=view.sc;a.reset('zm',10)}else if(k==='moi'){luu();P=[];O=[];lien=null;fit();view.sc0=view.sc;a.reset('zm',10)}else if(k==='3d')tao3D(el)});
   el.addEventListener('click',e=>{const c=e.target.closest('[data-cto]');if(!c)return;const o=chonB&&chonB.k==='hinh'?O[chonB.i]:null;if(!o)return;const k=c.dataset.cto;o.hien=Object.assign({},o.hien);o.hien[k]=o.hien[k]?0:1;c.classList.toggle('on',!!o.hien[k]);a.ve()});
   el.addEventListener('click',e=>{const c=e.target.closest('[data-ct]');if(!c)return;const k=c.dataset.ct;hienCT[k]=hienCT[k]?0:1;c.classList.toggle('on',!!hienCT[k]);try{localStorage.setItem('tlgv_mv_ct',JSON.stringify(hienCT))}catch(_){}a.ve()});
   el.addEventListener('click',e=>{const m=e.target.closest('[data-mm]');if(!m)return;mauMoi=m.dataset.mm||null;el.querySelectorAll('[data-mm]').forEach(x=>x.classList.toggle('on',x===m))});
   el.querySelector('.mv-3h').onchange=()=>veKieu(el);el.querySelector('.mv-3k').onchange=()=>capH(el);
   el.querySelector('.mv-dv').onchange=e=>{dv=e.target.value;a.ve()};el.querySelector('.mv-mau').onchange=e=>{if(e.target.value)chenMau(e.target.value);e.target.value=''};api=Object.assign(api||{},a,{side:el});ve3DUI(el)}
  return {ctrl:[{id:'zm',ten:'Thu phóng',min:3,max:40,step:1,val:10}],ve,kq:()=>'',tuongTac,ganSide,bang:true,snap:()=>({pts:P.map(p=>({x:X(p.x),y:Y(p.y),k:'end',ten:p.ten})),seg:segW().map(([a,b])=>({a:[X(a.x),Y(a.y)],b:[X(b.x),Y(b.y)]}))})}}
 /* ================= BẢNG MÔ PHỎNG ================= */
 let css=false;
 function napCSS(){if(css)return;css=true;const s=document.createElement('style');s.textContent=`
#mv-modal{position:fixed;inset:0;width:100%;height:100%;box-sizing:border-box;z-index:100000;background:rgba(4,16,26,.72);display:flex;align-items:center;justify-content:center;padding:10px}
#mv-modal .mv-box{background:#f8fafc;border-radius:16px;width:min(1180px,100%);height:min(780px,100%);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.4)}
#mv-modal .mv-top{display:flex;gap:8px;align-items:center;padding:8px 12px;background:#0f766e;color:#fff;flex-wrap:wrap}
#mv-modal .mv-top b{flex:1;font-size:16px;min-width:180px}#mv-modal button{font:600 14px Inter,system-ui,sans-serif;border-radius:9px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;padding:6px 10px;cursor:pointer}
#mv-modal .mv-top button{background:rgba(255,255,255,.14);color:#fff;border-color:rgba(255,255,255,.35)}#mv-modal .mv-top button.on{background:#fbbf24;color:#111;border-color:#fbbf24}
#mv-modal .mv-de{padding:8px 14px;font-size:15px;color:#0f172a;background:#ecfdf5;border-bottom:1px solid #d1fae5;max-height:70px;overflow:auto}
#mv-modal .mv-main{flex:1;display:flex;min-height:0}#mv-modal .mv-cv{flex:1;position:relative;min-width:0;background:#0b2233}
#mv-modal .mv-cv canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#mv-modal .mv-side{width:300px;padding:12px;overflow:auto;border-left:1px solid #e2e8f0;display:flex;flex-direction:column;gap:10px}
#mv-modal .mv-side label{font-size:13.5px;color:#334155;display:block}#mv-modal .mv-side .v{float:right;font-weight:700;color:#0f766e}
#mv-modal .mv-tools{display:flex;flex-wrap:wrap;gap:6px}#mv-modal .mv-tools button.on{background:#0f766e;color:#fff}
#mv-modal .mv-kq{background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:8px 10px;font-size:14px;line-height:1.5}
#mv-modal .mv-tab{display:flex;gap:6px;flex-wrap:wrap}#mv-modal .mv-tab button.on{background:#0f766e;color:#fff}
#mv-modal .mv-hd{padding:5px 0;border-bottom:1px dashed #fcd34d;font-size:13.5px}#mv-modal .mv-hd:last-child{border-bottom:0}#mv-modal .mv-dh button{font-size:12.5px;padding:5px 8px}
#mv-modal:fullscreen,#mv-modal.full{padding:0;background:#04101a}#mv-modal:fullscreen .mv-box,#mv-modal.full .mv-box{width:100%;height:100%;max-width:none;max-height:none;border-radius:0}
#mv-modal .mv-de{display:flex;gap:6px;align-items:center;flex-wrap:wrap}#mv-modal .mv-de input{flex:1;min-width:200px;font:500 15px Inter,system-ui,sans-serif;border:1px solid #a7f3d0;border-radius:9px;padding:6px 10px;background:#fff}
.mv-bp{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.mv-bp button{min-width:34px;font:600 14px Inter,system-ui,sans-serif;border:1px solid #cbd5e1;background:#fff;border-radius:8px;padding:4px 8px;cursor:pointer}.mv-bp button:hover{background:#ecfdf5;border-color:#0f766e}
.mv-xt{font:500 18px "Cambria Math","Times New Roman",serif;color:#0f172a;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:9px;padding:6px 10px;min-height:30px;line-height:1.9}
.mv-xt .fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.85em;margin:0 2px}.mv-xt .fr>span:first-child{border-bottom:1.5px solid currentColor;padding:0 3px}.mv-xt .cb{border-top:1.5px solid currentColor;padding:0 2px}
.mv-tvf{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}.mv-tvf select,.mv-tvf input{width:auto;flex:1;min-width:120px}.mv-tvn{margin:6px 0 10px}.mv-tvn b{font-size:13.5px;color:#0f766e;display:block;margin-bottom:4px}.mv-tvn small{opacity:.7;font-weight:500}
#mv-modal .mv-tvw{padding:8px 14px;background:#f0fdf4;border-bottom:1px solid #d1fae5;max-height:40%;overflow:auto}
#mv-modal [hidden]{display:none!important}#mv-modal .mv-osb{font-size:12px!important;padding:3px 7px!important}#mv-modal .mau.on{outline:3px solid #0f766e;outline-offset:1px}#mv-modal .mau{width:22px;height:22px;border-radius:50%;padding:0;border:2px solid #fff;box-shadow:0 0 0 1px #94a3b8}
@media (max-width:900px),(orientation:portrait) and (max-width:1100px){#mv-modal{padding:0}#mv-modal .mv-box{width:100%;height:100%;max-width:none;max-height:none;border-radius:0}#mv-modal .mv-main{flex-direction:column}#mv-modal .mv-cv{min-height:52vh;flex:1 1 52vh}#mv-modal .mv-side{width:auto;max-height:42vh;flex:0 0 auto;border-left:0;border-top:1px solid #e2e8f0}#mv-modal .mv-top b{min-width:0;flex:1 1 0;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#mv-modal .mv-top button,#mv-modal .mv-de button{padding:5px 8px;font-size:13px}}
.mv-nut{margin:4px 6px 4px 0;font:600 13px Inter,system-ui,sans-serif;border-radius:999px;border:1px solid #0f766e;background:#ecfdf5;color:#0f766e;padding:4px 11px;cursor:pointer}.mv-nut:hover{background:#0f766e;color:#fff}
@media print{.mv-nut{display:none!important}}`;document.head.appendChild(s)}
 /* ================= THƯ VIỆN MẪU THEO MÔN – LỚP – CHỦ ĐỀ (v15.9.241) ================= */
 const TV=[
  ['Toán','Số học – phép tính',[['Cộng có nhớ trên tia số','47 + 38 = ?',1,3],['Trừ có nhớ','52 - 28 = ?',2,3],['Phép nhân – mảng chấm','6 × 4 = ?',2,3],['Phép chia có dư','17 : 5 = ?',3,4],['Đặt tính số lớn','Đặt tính rồi tính: 55 224 : 78',4,5],['Phần trăm','25% của 80 là bao nhiêu?',5,7]]],
  ['Toán','Phân số',[['So sánh phân số','So sánh 2/3 và 3/4',4,6],['Cộng phân số khác mẫu','1/2 + 1/3 = ?',4,6],['Trừ phân số','5/6 - 1/4 = ?',4,6],['Phân số lớn hơn 1','7/4 và 5/4',4,5]]],
  ['Toán','Tìm x – phương trình',[['Tìm số hạng','Tìm x: x + 35 = 82',2,4],['Tìm thừa số','Tìm x, biết: x × 4 = 32',3,4],['Phương trình bậc nhất','3x - 5 = 2x + 4',6,8],['Phương trình bậc hai','x^2 - 2x - 1 = 0',9,9],['Phương trình bậc hai có nghiệm nguyên','x^2 - 5x + 6 = 0',9,9],['Hệ hai phương trình','Giải hệ phương trình: x + y = 5 và 2x - y = 1',9,9]]],
  ['Toán','Hàm số – đồ thị',[['Hàm số y = ax (lớp 7)','y = 2x',7,7],['Hàm số bậc nhất','y = 2x + 1',8,9],['Hàm số nghịch biến','y = -x + 3',8,9],['Hàm số y = ax²','y = x^2',9,9],['Parabol và điểm','y = -x² + 4 và điểm A(1; 3)',9,9],['Hai đường thẳng cắt nhau','Tìm giao điểm của hai đường thẳng y = 2x + 1 và y = -x + 4',9,9],['Toạ độ điểm','Vẽ các điểm A(2; 3), B(-1; 2), C(-2; -1).',6,7],['Parabol và đường thẳng','y = x² - 3 và y = 2x',9,9],['Hàm có tham số a, b, c','y = a x^2 + b x + c',9,9],['Hai đồ thị có tham số (như bảng thông minh)','y = x^2 - 3; y = A sin x + B',9,9],['Hàm căn, trị tuyệt đối','y = √x ; y = |x - 2|',9,9]]],
  ['Toán','Hình học phẳng',[['Hình chữ nhật','Hình chữ nhật có chiều dài 12 m, chiều rộng 8 m. Tính chu vi và diện tích.',3,5],['Hình vuông','Hình vuông có cạnh 6 cm. Tính chu vi và diện tích.',3,5],['Tam giác','Tam giác có đáy 8 cm, chiều cao 5 cm. Tính diện tích.',5,7],['Hình thang','Hình thang có đáy lớn 10 cm, đáy bé 6 cm, chiều cao 4 cm.',5,7],['Hình bình hành','Hình bình hành có độ dài đáy 9 cm, chiều cao 5 cm.',4,7],['Hình thoi','Hình thoi có độ dài hai đường chéo là 6 cm và 8 cm.',4,7],['Hình tròn','Hình tròn có bán kính 5 cm.',5,9]]],
  ['Toán','Hình khối',[['Hình hộp chữ nhật','Hình hộp chữ nhật có chiều dài 6 cm, chiều rộng 4 cm, chiều cao 3 cm. Tính thể tích.',5,8],['Hình lập phương – mặt cắt','Hình lập phương có cạnh 4 cm. Tính thể tích.',5,9],['Lăng trụ đứng tam giác','Lăng trụ đứng tam giác đều cạnh 4 cm, chiều cao 6 cm',7,7],['Hình chóp tứ giác đều','Hình chóp tứ giác đều có cạnh đáy 6 cm, chiều cao 4 cm',8,8],['Hình trụ','Hình trụ có bán kính đáy 3 cm, chiều cao 5 cm',9,9],['Hình nón','Hình nón có bán kính 4 cm và chiều cao 6 cm',9,9],['Hình cầu','Hình cầu có bán kính 5 cm',9,9],['Hình chóp tam giác đều','Hình chóp tam giác đều có cạnh đáy 6 cm, chiều cao 5 cm',8,8],['Lăng trụ lục giác đều','Hình lăng trụ đứng đáy là lục giác đều cạnh 3 cm, chiều cao 6 cm',7,12],['Hình nón cụt','Hình nón cụt có bán kính đáy lớn 5 cm, bán kính đáy nhỏ 2 cm, chiều cao 4 cm',9,12],['Nửa hình cầu','Nửa hình cầu bán kính 4 cm',9,12],['Tứ diện đều','Tứ diện đều cạnh 6 cm',11,12]]],
  ['Toán','Toán có lời văn',[['Tổng – hiệu','Tổng của hai số là 64, hiệu của hai số là 18. Tìm hai số.',4,5],['Tổng – tỉ','Tổng hai số là 96. Số bé bằng 3/5 số lớn. Tìm hai số.',4,5],['Hiệu – tỉ','Mẹ hơn con 28 tuổi. Tuổi mẹ gấp 5 lần tuổi con. Tính tuổi mỗi người.',4,5],['Chuyển động một xe','Một ô tô đi với vận tốc 45 km/giờ trên quãng đường dài 135 km. Hỏi ô tô đi hết bao lâu?',5,8],['Hai xe ngược chiều','Hai xe khởi hành cùng lúc từ A và B ngược chiều nhau, quãng đường AB dài 180 km. Xe thứ nhất đi với vận tốc 40 km/giờ, xe thứ hai 50 km/giờ. Sau mấy giờ hai xe gặp nhau?',5,8],['Đuổi kịp cùng chiều','Một người đi bộ với vận tốc 5 km/giờ, cách người đi xe đạp 15 km. Người đi xe đạp đuổi theo cùng chiều với vận tốc 15 km/giờ. Sau bao lâu đuổi kịp?',5,8]]],
  ['Toán','Thống kê – dữ liệu',[['Biểu đồ điểm kiểm tra','Điểm kiểm tra của tổ 1: 7; 8; 6; 9; 10; 8. Tính điểm trung bình.',4,9],['Biểu đồ nhiệt độ','Nhiệt độ trong 5 ngày: 25, 27, 30, 28, 26 (°C). Vẽ biểu đồ.',5,9]]],
  ['KHTN – Vật lí','Cơ học',[['Khối lượng riêng','Một vật có khối lượng 15 kg, thể tích 0,005 m³. Tính khối lượng riêng.',6,8],['Trọng lượng','Tính trọng lượng của vật có khối lượng 5 kg.',6,7],['Áp suất chất rắn','Tính áp suất khi lực 600 N tác dụng lên diện tích 0,5 m².',8,8],['Áp suất chất lỏng','Tính áp suất chất lỏng ở độ sâu 2 m, trọng lượng riêng 10000 N/m³.',8,8],['Lực đẩy Ác-si-mét','Tính lực đẩy Ác-si-mét lên vật có thể tích phần chìm 0,002 m³ trong nước có trọng lượng riêng 10000 N/m³.',8,8],['Công cơ học','Tính công của lực 50 N kéo vật đi quãng đường 8 m.',8,9],['Công suất','Tính công suất khi thực hiện công 3600 J trong 60 s.',8,9],['Vận tốc – quãng đường','Một ô tô đi với vận tốc 45 km/giờ trên quãng đường dài 135 km. Hỏi ô tô đi hết bao lâu?',7,7]]],
  ['KHTN – Vật lí','Nhiệt – điện',[['Nhiệt lượng','Tính nhiệt lượng cần để đun nóng 2 kg nước từ 20°C lên 100°C, biết nhiệt dung riêng của nước là 4200 J/kg.K.',8,8],['Định luật Ôm','Một bóng đèn có điện trở 12 Ω mắc vào hiệu điện thế 6 V. Tính cường độ dòng điện.',9,9],['Công suất điện','Tính công suất điện của bóng đèn khi hiệu điện thế 220 V và cường độ dòng điện 0,5 A.',9,9],['Điện năng tiêu thụ','Tính điện năng tiêu thụ của thiết bị công suất 100 W dùng trong 5 giờ.',9,9]]],
  ['KHTN – Hoá học','Phương trình hoá học',[['Đốt cháy hiđro','Cân bằng phương trình: H2 + O2 → H2O',8,9],['Nhôm cháy trong oxi','Al + O2 -> Al2O3',8,9],['Kim loại + axit','Cân bằng phương trình: Fe + HCl → FeCl2 + H2',8,9],['Đốt cháy metan','CH4 + O2 → CO2 + H2O',8,9],['Trung hoà','NaOH + H2SO4 → Na2SO4 + H2O',8,9],['Phân huỷ KClO3','KClO3 → KCl + O2',8,9]]],
  ['KHTN – Hoá học','Tính theo công thức',[['Số mol','Tính số mol của 11,2 g sắt, biết khối lượng mol 56 g/mol.',8,9],['Nồng độ phần trăm','Tính nồng độ phần trăm khi hoà tan 20 g muối vào nước được 200 g dung dịch.',8,9]]],
  ['Địa lí – Lịch sử','Số liệu – biểu đồ',[['Lượng mưa các tháng','Lượng mưa (mm) các tháng: 20; 30; 45; 90; 180; 240; 260; 300; 250; 120; 60; 25. Vẽ biểu đồ.',4,9],['Dân số qua các năm','Số liệu dân số (triệu người): 66; 72; 78; 83; 88; 92; 96; 100. Vẽ biểu đồ.',6,9]]],
  ['Công cụ','Bảng dựng hình',[['Bảng dựng hình trống','',1,9]]]];
 function thuVienHTML(lop){lop=+lop||0;const mons=[...new Set(TV.map(x=>x[0]))];
  return `<div class="mv-tv"><div class="mv-tvf"><select class="mv-tvm"><option value="">Tất cả môn</option>${mons.map(m=>`<option>${E(m)}</option>`).join('')}</select><select class="mv-tvl"><option value="0">Mọi lớp</option>${[1,2,3,4,5,6,7,8,9].map(l=>`<option value="${l}" ${l===lop?'selected':''}>Lớp ${l}</option>`).join('')}</select><input class="mv-tvq" placeholder="🔍 Tìm mẫu: hình thang, Ôm, phân số…"></div><div class="mv-tvd"></div></div>`}
 function ganThuVien(root,chonMau){const ve=()=>{const m=root.querySelector('.mv-tvm').value,l=+root.querySelector('.mv-tvl').value,q=(root.querySelector('.mv-tvq').value||'').toLowerCase();
   const bo=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d'),qq=bo(q);
   root.querySelector('.mv-tvd').innerHTML=TV.filter(x=>!m||x[0]===m).map(([mon,nhom,ds])=>{const it=ds.filter(d=>(!l||(l>=d[2]&&l<=d[3]))&&(!qq||bo(d[0]+' '+d[1]+' '+nhom+' '+mon).includes(qq)));return it.length?`<div class="mv-tvn"><b>${E(mon)} · ${E(nhom)}</b><div>${it.map(d=>`<button type="button" class="mv-nut" data-tvd="${E(d[1])}" title="${E(d[1]||'Mở bảng dựng hình trống')}">${E(d[0])} <small>(lớp ${d[2]===d[3]?d[2]:d[2]+'–'+d[3]})</small></button>`).join('')}</div></div>`:''}).join('')||'<p class="note">Không có mẫu phù hợp – đổi bộ lọc hoặc gõ đề vào ô bên trên.</p>'};
  root.querySelectorAll('select,input').forEach(e=>e.addEventListener(e.tagName==='INPUT'?'input':'change',ve));root.addEventListener('click',e=>{const b=e.target.closest('[data-tvd]');if(b)chonMau(b.dataset.tvd)});ve()}
 /* bàn phím công thức + xem trước */
 const PHIM=[['x²','^2'],['xⁿ','^'],['√','√()'],['a/b','/'],['×','×'],[':',':'],['( )','()'],['=','='],['π','π'],['≤','≤'],['≥','≥'],['≠','≠'],['°','°'],['Δ','Δ'],['→','→'],['%','%'],['m²','m²'],['m³','m³'],['x','x'],['y','y'],[';','; ']];
 function chen(inp,t){const a=inp.selectionStart??inp.value.length,b=inp.selectionEnd??a,v=inp.value;let c=a+t.length;if(t.endsWith('()')){c=a+t.length-1}inp.value=v.slice(0,a)+t+v.slice(b);inp.focus();try{inp.setSelectionRange(c,c)}catch(e){}inp.dispatchEvent(new Event('input',{bubbles:true}))}
 function depCT(t){let h=E(t).replace(/\*/g,'×').replace(/->/g,'→').replace(/&lt;=/g,'≤').replace(/&gt;=/g,'≥');
  h=h.replace(/√\(([^()]*)\)/g,'√<span class="cb">$1</span>');
  h=h.replace(/(\(?[A-Za-z0-9,.]+\)?)\s*\/\s*(\(?[A-Za-z0-9,.]+\)?)/g,(m,a,b)=>/^\d{1,2}$/.test(a)&&/^\d{4}$/.test(b)?m:`<span class="fr"><span>${a.replace(/^\((.*)\)$/,'$1')}</span><span>${b.replace(/^\((.*)\)$/,'$1')}</span></span>`);
  h=h.replace(/\^\(([^()]*)\)/g,'<sup>$1</sup>').replace(/\^(-?[0-9a-zA-Z]+)/g,'<sup>$1</sup>');
  if(/→|⟶/.test(h))h=h.replace(/([A-Z][a-z]?|\))(\d+)/g,'$1<sub>$2</sub>');return h||'<span style="color:#94a3b8">Xem trước công thức…</span>'}
 function banPhim(inp,xt){const d=document.createElement('div');d.className='mv-bp';d.innerHTML=PHIM.map(([n,t])=>`<button type="button" data-ins="${E(t)}" title="Chèn ${E(n)}">${E(n)}</button>`).join('');
  d.addEventListener('mousedown',e=>{const b=e.target.closest('[data-ins]');if(!b)return;e.preventDefault();chen(inp,b.dataset.ins)});
  if(xt){const cap=()=>{xt.innerHTML=depCT(inp.value)};inp.addEventListener('input',cap);cap()}return d}
 window.tlgvMayVe.banPhim=banPhim;window.tlgvMayVe.depCT=depCT;
 function mo(text,opt){opt=opt||{};napCSS();const lop=opt.lop||((window.ltMeta&&ltMeta()||{}).lop)||'';const ds=(text?ND.nhanDien(text,lop):[]).map(sp=>({sp,m:dung(sp)})).filter(x=>x.m);
  /* v15.9.238: hình phẳng → thêm tab Dựng hình (kéo đỉnh, vẽ thêm, công thức cập nhật ngay); luôn có bảng dựng hình trống */
  ds.slice().forEach(x=>{if(x.sp.k==='hinh'&&!K3.includes(x.sp.loai))ds.push({sp:{k:'dh'},m:taoBang(x.sp,{dv:x.sp.dv})})});
  const tuDo=!ds.length;if(!ds.some(x=>x.m.bang))ds.push({sp:{k:'dh'},m:taoBang(null,{tuDo:true,dv:'cm'})});
  if(!opt.full)try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
  const cu=document.getElementById('mv-modal');if(cu)cu.remove();const bv=document.getElementById('bv-xem');if(bv)bv.style.visibility='hidden';
  const o=document.createElement('div');o.id='mv-modal';o.innerHTML=`<div class="mv-box"><div class="mv-top"><b>📐 Bảng mô phỏng trực quan</b><button data-a="kq">👁 Hiện kết quả</button><button data-a="fs">${opt.full?'⤡ Thu nhỏ':'⛶ Toàn màn hình'}</button><button data-a="dong">✕ Đóng</button></div>
   <div class="mv-de"><input class="mv-in" placeholder="Gõ / sửa đề, công thức… (Enter để vẽ lại)"><button type="button" data-a="tv">📚 Mẫu theo môn</button><button type="button" data-a="bp">⌨ Công thức</button><button type="button" data-a="lai">↻ Vẽ lại</button></div><div class="mv-tvw" hidden></div><div class="mv-bpw" hidden style="padding:0 14px 8px;background:#ecfdf5"><div class="mv-xt"></div></div><div class="mv-main"><div class="mv-cv"><canvas class="c1"></canvas><canvas class="c2"></canvas></div>
   <div class="mv-side"><div class="mv-tab"></div><div class="mv-ctrl"></div><div class="mv-ext"></div>
    <div><b style="font-size:13.5px">✏️ Bảng viết & vẽ bắt điểm</b><div class="mv-tools" style="margin-top:6px"><button data-t="chuot" class="on">🖐 Xem</button><button data-t="but">✏️ Bút</button><button data-t="da">🖍 Dạ quang</button><button data-t="tay">🧽 Tẩy</button></div><div class="mv-tools" style="margin-top:6px"><button data-t="ln" title="Vẽ đoạn thẳng nối các điểm bắt (vẽ liên tiếp; chuột phải/Esc để ngắt)">📏 Đoạn thẳng</button><button data-t="ld" title="Đoạn nét đứt (đường khuất)">┄ Nét đứt</button><button data-t="dm" title="Đặt điểm (tự đặt tên)">• Điểm</button><button data-t="ucs" hidden>ucs</button><button data-t="mc3" hidden>mc3</button><button data-t="undo">↶ Hoàn tác</button><button data-t="xoa">🗑 Xoá nét</button></div><div class="mv-os" style="margin-top:6px;font-size:12.5px;color:#334155"><b>🧲 Bắt điểm (như AutoCAD):</b><div class="mv-tools" style="margin-top:4px">${OSB.map(([k,t])=>`<button class="mv-osb ${OS[k]?'on':''}" data-os="${k}">${t}</button>`).join('')}</div><div class="note" style="font-size:12px;margin-top:3px">Trên hình 3D: nối các đỉnh, trung điểm, tâm mặt… – đoạn vẽ gắn vào khối, xoay theo hình và đo được độ dài thật. Chuột phải / Esc: ngắt lệnh và về chế độ 🖐 Xem (kéo xoay được) · Shift: vẽ ngang/đứng.</div></div>
     <div class="mv-tools" style="margin-top:6px">${['#fbbf24','#f472b6','#5eead4','#ffffff','#f87171','#60a5fa'].map((c,i)=>`<button class="mau" data-c="${c}" style="background:${c}" title="Màu bút"></button>`).join('')}</div></div>
    <div class="mv-kq" hidden></div><small style="color:#64748b">Kéo thanh trượt (hoặc bấm − / +) để đổi số liệu và quan sát. Học sinh nên tự làm trước, sau đó mới bấm “Hiện kết quả”.</small></div></div></div>`;
  document.body.appendChild(o);try{const z=parseFloat(getComputedStyle(document.documentElement).zoom)||1;if(Math.abs(z-1)>.01)o.style.zoom=String(1/z)}catch(_){}const inp=o.querySelector('.mv-in');inp.value=String(text||'');const bpw=o.querySelector('.mv-bpw');bpw.appendChild(banPhim(inp,bpw.querySelector('.mv-xt')));inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();lai()}});
  if(opt.full)o.classList.add('full');function lai(){const full=o.classList.contains('full');dong(true);mo(inp.value.trim(),Object.assign({},opt,{full,tuDo:!inp.value.trim()}))}
  const c1=o.querySelector('.c1'),c2=o.querySelector('.c2'),g=c1.getContext('2d'),g2=c2.getContext('2d'),kqB=o.querySelector('.mv-kq');let cur=0,st={},hienKQ=tuDo||!!opt.tuDo,tool='chuot',mau='#fbbf24',thao=null;
  const tab=o.querySelector('.mv-tab');const veTab=()=>{tab.innerHTML=ds.length>1?ds.map((x,i)=>`<button data-i="${i}" class="${i===cur?'on':''}">${x.sp.ten||TEN[x.sp.k]||x.sp.k}</button>`).join(''):`<b style="font-size:14px;color:#0f766e">${ds[0].sp.ten||TEN[ds[0].sp.k]||''}</b>`};veTab();
  function kichThuoc(){const r=c1.parentNode.getBoundingClientRect(),dp=Math.min(2,window.devicePixelRatio||1);[c1,c2].forEach(c=>{const old=c===c2?g2.getImageData(0,0,c2.width||1,c2.height||1):null;c.width=Math.max(10,r.width*dp);c.height=Math.max(10,r.height*dp);if(old)try{g2.putImageData(old,0,0)}catch(e){}});g.setTransform(dp,0,0,dp,0,0);g2.setTransform(1,0,0,1,0,0);ve()}
  function ve(){const r=c1.parentNode.getBoundingClientRect();st.__kq=hienKQ;snapC=null;try{ds[cur].m.ve(g,r.width,r.height,st)}catch(e){nen(g,r.width,r.height);chu(g,'Không vẽ được với số liệu này',r.width/2,r.height/2,C.red,18)}try{veLop()}catch(_){}let kt='';try{kt=hienKQ?ds[cur].m.kq(st):''}catch(e){}kqB.hidden=!kt;if(kt)kqB.textContent='✅ '+kt}
  function chon(i){if(thao){thao();thao=null}cur=i;VL=[];cho=null;ucsL=[];moc=null;con=null;snapC=null;st={};const m=ds[i].m;tab.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
   const box=o.querySelector('.mv-ctrl');box.innerHTML=m.ctrl.map(c=>{st[c.id]=c.val;return `<label>${E(c.ten)} <span class="v" data-v="${c.id}">${fmt(c.val)}</span><input type="range" data-id="${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}" style="width:100%"></label>`}).join('');
   box.querySelectorAll('input').forEach(inp=>inp.addEventListener('input',()=>{st[inp.dataset.id]=+inp.value;box.querySelector(`[data-v="${inp.dataset.id}"]`).textContent=fmt(+inp.value);ve()}));g2.clearRect(0,0,c2.width,c2.height);
   const A={ve,hienKQ:()=>hienKQ,cc:k=>{const b=o.querySelector(`[data-t="${k}"]`);if(b)b.click()},themTab:(sp,m)=>{ds.push({sp,m});cur=ds.length-1;veTab();chon(ds.length-1)},reset:(id,v)=>{st[id]=v;const inp=box.querySelector(`[data-id="${id}"]`);if(inp){inp.value=v;box.querySelector(`[data-v="${id}"]`).textContent=fmt(v)}ve()}},ext=(()=>{const o0=o.querySelector('.mv-ext'),n=o0.cloneNode(false);o0.replaceWith(n);return n})();
   if(m.ganSide)m.ganSide(ext,A);if(m.tuongTac)thao=m.tuongTac(c1,A);c1.style.cursor=m.bang?'crosshair':'default';ve()}
  tab.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b)chon(+b.dataset.i)});
  /* bảng viết */
  let ve2=false,last=null,net=null,anh=null,cho=null,moc=null,con=null,VL=[],LS=[],snapC=null,hen=0,shift=false,ucsL=[];const VT=['ln','ld','dm','ucs','mc3'];
  const toaDo=e=>{const r=c2.getBoundingClientRect();return [(e.clientX-r.left)*c2.width/r.width,(e.clientY-r.top)*c2.height/r.height]},cssXY=e=>{const r=c2.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  const mm=()=>ds[cur].m;
  function thuThap(){if(snapC)return snapC;const m=mm();let S={pts:[],seg:[]};try{if(m.snap)S=m.snap()||S}catch(_){}S={pts:S.pts.slice(),seg:S.seg.slice()};
   VL.forEach(v=>{if(v.t==='doan'){S.seg.push({a:v.a,b:v.b});S.pts.push({x:v.a[0],y:v.a[1],k:'end'},{x:v.b[0],y:v.b[1],k:'end'})}else if(v.t==='diem')S.pts.push({x:v.p[0],y:v.p[1],k:'end',ten:v.ten})});
   S.seg.forEach(s=>S.pts.push({x:(s.a[0]+s.b[0])/2,y:(s.a[1]+s.b[1])/2,k:'mid',r:s.ra&&s.rb?{l:[s.ra,s.rb],t:.5}:null}));
   if(OS.int){const n=Math.min(S.seg.length,500),R=m.coDo?m.coDo():1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const A=S.seg[i],B=S.seg[j],g0=giao2(A.a,A.b,B.a,B.b);if(!g0)continue;let r=null,hc=false;
     if(A.ra&&A.rb&&B.ra&&B.rb&&m.giai){const p=lerp3(m.giai(A.ra),m.giai(A.rb),g0.s),q=lerp3(m.giai(B.ra),m.giai(B.rb),g0.t);if(dist3(p,q)<2e-3*R)r={l:[A.ra,A.rb],t:g0.s};else hc=true}S.pts.push({x:g0.x,y:g0.y,k:'int',r,hc})}}
   return snapC=S}
  function timDiem(x,y,tu,rad){const S=thuThap();let best=null,bd=rad||14;const uu={end:0,int:1,cen:2,mid:3};
   S.pts.forEach(p=>{if(!OS[p.k])return;const d=Math.hypot(p.x-x,p.y-y)+(uu[p.k]||0)*.3;if(d<bd){bd=d;best=p}});if(best)return best;
   const lr=(s,t)=>s.ra&&s.rb?{l:[s.ra,s.rb],t}:null;
   if(tu&&OS.per)S.seg.forEach(s=>{const f=chan2([tu.x,tu.y],s.a,s.b);if(f&&f.t>.001&&f.t<.999){const d=Math.hypot(f.x-x,f.y-y);if(d<bd){bd=d;best={x:f.x,y:f.y,k:'per',r:lr(s,f.t)}}}});if(best)return best;
   if(OS.nea||tool==='mc3'){bd=Math.min(bd,tool==='mc3'?14:10);S.seg.forEach(s=>{const f=chan2([x,y],s.a,s.b);if(f&&f.t>=0&&f.t<=1){const d=Math.hypot(f.x-x,f.y-y);if(d<bd){bd=d;best={x:f.x,y:f.y,k:'nea',r:lr(s,f.t)}}}})}return best}
  const thang=(s,e)=>{if(!cho||!(OS.ortho||shift||e&&e.shiftKey))return s;const dx=s.x-cho.x,dy=s.y-cho.y;return Math.abs(dx)>=Math.abs(dy)?{x:s.x,y:cho.y}:{x:cho.x,y:s.y}};
  const tenVL=()=>{const dung=new Set(VL.map(v=>v.ten));for(const c of 'MNPQIKEFGHTUVXYZ')if(!dung.has(c))return c;return 'M'+VL.length};
  function themDoan(a,b,dash){const m=mm();if(m.them3&&a.r&&b.r){m.them3({t:'doan',ra:a.r,rb:b.r,dash,mau,ta:a.ten,tb:b.ten});LS.push({k:'m3',m})}else{VL.push({t:'doan',a:[a.x,a.y],b:[b.x,b.y],dash,mau});LS.push({k:'vl'})}if(LS.length>60)LS.shift()}
  function themDiem(s){const m=mm();if(m.them3&&s.r){m.them3({t:'diem',r:s.r,mau,ten:s.ten});LS.push({k:'m3',m})}else{VL.push({t:'diem',p:[s.x,s.y],mau,ten:s.ten||tenVL()});LS.push({k:'vl'})}}
  function hoanTac(){const u=LS.pop();if(!u)return;if(u.k==='ras')g2.putImageData(u.img,0,0);else if(u.k==='vl')VL.pop();else if(u.k==='m3'&&u.m.bo3)u.m.bo3();cho=null;ve()}
  function veLop(){if(!VL.length&&!VT.includes(tool))return;g.save();VL.forEach(v=>{if(v.t==='doan'){g.strokeStyle=v.mau;g.lineWidth=2.6;g.lineCap='round';g.setLineDash(v.dash?[9,6]:[]);g.beginPath();g.moveTo(v.a[0],v.a[1]);g.lineTo(v.b[0],v.b[1]);g.stroke();g.setLineDash([])}
    else{g.fillStyle=v.mau;g.beginPath();g.arc(v.p[0],v.p[1],4.5,0,7);g.fill();if(v.ten)chu(g,v.ten,v.p[0]+10,v.p[1]-12,v.mau,15,'left')}});
   if(tool==='mc3'){const r=c1.parentNode.getBoundingClientRect();g.fillStyle='rgba(15,23,42,.85)';g.fillRect(10,r.height-44,Math.min(r.width-20,520),30);chu(g,'✂️ Mặt cắt: bấm điểm thứ '+(ucsL.length+1)+'/3 trên hình (đỉnh, trung điểm, điểm trên cạnh…)',20,r.height-29,'#fbcfe8',14,'left');ucsL.forEach((s,i)=>{g.fillStyle='#f472b6';g.beginPath();g.arc(s.x,s.y,6,0,7);g.fill();if(i)g.strokeStyle='#f472b6';if(i){g.lineWidth=2;g.setLineDash([6,5]);g.beginPath();g.moveTo(ucsL[i-1].x,ucsL[i-1].y);g.lineTo(s.x,s.y);g.stroke();g.setLineDash([])}})}
   if(tool==='ucs'){const HD3=['Hệ trục: bấm điểm làm GỐC O','Bấm 1 điểm trên tia Ox','Bấm 1 điểm nằm trong mặt phẳng Oxy (chuột phải: tự động)'];const r=c1.parentNode.getBoundingClientRect();g.fillStyle='rgba(15,23,42,.85)';g.fillRect(10,r.height-44,Math.min(r.width-20,470),30);chu(g,'🧭 '+HD3[ucsL.length],20,r.height-29,'#bfdbfe',14,'left');
    ucsL.forEach((s,i)=>{g.fillStyle=['#e2e8f0','#f87171','#4ade80'][i];g.beginPath();g.arc(s.x,s.y,6,0,7);g.fill();chu(g,['O','x','y'][i],s.x-14,s.y+14,g.fillStyle,15)});const b=moc||con;if(ucsL.length&&b){g.strokeStyle=ucsL.length===1?'#f87171':'#4ade80';g.lineWidth=2;g.setLineDash([6,5]);g.beginPath();g.moveTo(ucsL[0].x,ucsL[0].y);g.lineTo(b.x,b.y);g.stroke();g.setLineDash([])}}
   if(VT.includes(tool)){const b=moc||con;if(cho&&b&&tool!=='dm'&&tool!=='ucs'&&tool!=='mc3'){g.strokeStyle=mau;g.globalAlpha=.85;g.lineWidth=2;g.setLineDash([6,5]);g.beginPath();g.moveTo(cho.x,cho.y);g.lineTo(b.x,b.y);g.stroke();g.setLineDash([]);g.globalAlpha=1;
      const m=mm();if(hienKQ&&cho.r&&moc&&moc.r&&m.giai){const L=dist3(m.giai(cho.r),m.giai(moc.r));chu(g,'≈ '+fmt(Math.round(L*100)/100)+(m.dv?' '+m.dv:''),(cho.x+b.x)/2+10,(cho.y+b.y)/2-14,'#fde68a',14,'left')}}
    if(moc)veMoc(g,moc.x,moc.y,moc.k,moc.hc);else if(con){g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1;g.beginPath();g.moveTo(con.x-9,con.y);g.lineTo(con.x+9,con.y);g.moveTo(con.x,con.y-9);g.lineTo(con.x,con.y+9);g.stroke()}
    if(cho){g.fillStyle=mau;g.beginPath();g.arc(cho.x,cho.y,4,0,7);g.fill()}}g.restore()}
  /* nét tay gần thẳng, hai đầu gần điểm bắt → tự thành đoạn thẳng chuẩn */
  function thuNet(){const n=net;net=null;if(!n||n.length<3||!OS.thang)return;const a=n[0],b=n[n.length-1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<30)return;let dm=0;n.forEach(p=>{const f=chan2(p,a,b);if(f)dm=Math.max(dm,Math.hypot(p[0]-f.x,p[1]-f.y))});if(dm>Math.max(7,.07*L))return;
   const sa=timDiem(a[0],a[1],null,26),sb=timDiem(b[0],b[1],sa,26);if(!sa||!sb||Math.hypot(sa.x-sb.x,sa.y-sb.y)<8)return;const u=LS[LS.length-1];if(u&&u.k==='ras'){g2.putImageData(u.img,0,0);LS.pop()}themDoan(sa,sb,false);ve()}
  window.tlgvMayVe._snap=()=>thuThap();
  c2.addEventListener('contextmenu',e=>e.preventDefault());
  c2.addEventListener('pointerdown',e=>{if(tool==='chuot')return;if(e.button===2){e.preventDefault();if(tool==='ucs'&&ucsL.length===2&&mm().datTruc){mm().datTruc(ucsL[0].r,ucsL[1].r,null);ucsL=[];o.querySelector('[data-t=chuot]').click()}cho=null;ucsL=[];const bx=o.querySelector('[data-t=chuot]');if(bx&&tool!=='chuot')bx.click();else ve();return}if(e.button===1)return;
   if(VT.includes(tool)){const [x,y]=cssXY(e);let s=timDiem(x,y,cho)||thang({x,y},e);if(tool==='mc3'){const m=mm();if(m.datMatCat&&s.r){ucsL.push(s);if(ucsL.length===3){m.datMatCat(ucsL.map(q=>q.r),ucsL.map(q=>q.ten||''));ucsL=[];o.querySelector('[data-t=chuot]').click()}}moc=null;ve();return}if(tool==='ucs'){const m=mm();if(m.datTruc&&s.r){ucsL.push(s);if(ucsL.length===3){m.datTruc(ucsL[0].r,ucsL[1].r,ucsL[2].r);ucsL=[];o.querySelector('[data-t=chuot]').click()}}moc=null;ve();return}if(tool==='dm')themDiem(s);else if(!cho)cho=s;else if(Math.hypot(s.x-cho.x,s.y-cho.y)>2){themDoan(cho,s,tool==='ld');cho=s}moc=null;ve();return}
   try{LS.push({k:'ras',img:g2.getImageData(0,0,c2.width,c2.height)});if(LS.length>40)LS.shift()}catch(_){}ve2=true;last=toaDo(e);net=tool==='but'?[cssXY(e)]:null;c2.setPointerCapture(e.pointerId)});
  c2.addEventListener('pointermove',e=>{if(VT.includes(tool)){const [x,y]=cssXY(e);con={x,y};moc=timDiem(x,y,cho);if(!moc)con=thang(con,e);cancelAnimationFrame(hen);hen=requestAnimationFrame(ve);return}
   if(!ve2)return;const p=toaDo(e),dp=c2.width/c2.getBoundingClientRect().width;if(net)net.push(cssXY(e));g2.lineCap='round';g2.lineJoin='round';
   if(tool==='tay'){g2.globalCompositeOperation='destination-out';g2.lineWidth=26*dp}else{g2.globalCompositeOperation='source-over';g2.strokeStyle=mau;g2.globalAlpha=tool==='da'?.35:1;g2.lineWidth=(tool==='da'?18:3.5)*dp}
   g2.beginPath();g2.moveTo(...last);g2.lineTo(...p);g2.stroke();g2.globalAlpha=1;last=p});
  ['pointerup','pointercancel'].forEach(ev=>c2.addEventListener(ev,()=>{if(ve2&&tool==='but')thuNet();ve2=false;net=null}));
  c2.addEventListener('pointerleave',()=>{if(VT.includes(tool)){con=null;moc=null;ve()}});
  o.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){if(t.dataset.t==='xoa'){g2.clearRect(0,0,c2.width,c2.height);VL=[];LS=[];cho=null;const m=mm();m.xoa3&&m.xoa3();ve();return}if(t.dataset.t==='undo'){hoanTac();return}tool=t.dataset.t;cho=null;moc=null;o.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b===t));c2.style.pointerEvents=tool==='chuot'?'none':'auto';c2.style.cursor=tool==='chuot'?'default':VT.includes(tool)?'none':'crosshair';ve();return}
   const os=e.target.closest('[data-os]');if(os){const k=os.dataset.os;OS[k]=OS[k]?0:1;os.classList.toggle('on',!!OS[k]);luuOS();snapC=null;ve();return}
   const c=e.target.closest('[data-c]');if(c){mau=c.dataset.c;if(tool==='chuot'||tool==='tay'){tool='but';o.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t==='but'));c2.style.pointerEvents='auto';c2.style.cursor='crosshair'}return}
   const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='dong')dong();else if(a.dataset.a==='kq'){hienKQ=!hienKQ;a.classList.toggle('on',hienKQ);a.textContent=hienKQ?'🙈 Ẩn kết quả':'👁 Hiện kết quả';ve()}else if(a.dataset.a==='bp'){bpw.hidden=!bpw.hidden;a.classList.toggle('on',!bpw.hidden)}else if(a.dataset.a==='tv'){const w=o.querySelector('.mv-tvw');if(!w.innerHTML){w.innerHTML=thuVienHTML(lop);ganThuVien(w,t=>{inp.value=t;lai()})}w.hidden=!w.hidden;a.classList.toggle('on',!w.hidden);setTimeout(kichThuoc,60)}else if(a.dataset.a==='lai')lai();else{const on=!o.classList.contains('full');o.classList.toggle('full',on);a.textContent=on?'⤡ Thu nhỏ':'⛶ Toàn màn hình';try{const de=document.documentElement;if(on&&de.requestFullscreen&&!document.fullscreenElement)de.requestFullscreen().catch(()=>{});else if(!on&&document.fullscreenElement)document.exitFullscreen()}catch(_){}setTimeout(kichThuoc,120)}});
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&o.isConnected&&o.classList.contains('full')){o.classList.remove('full');const b=o.querySelector('[data-a=fs]');if(b)b.textContent='⛶ Toàn màn hình';setTimeout(kichThuoc,120)}});
  c2.style.pointerEvents='none';
  const ro=new ResizeObserver(()=>kichThuoc());ro.observe(c1.parentNode);
  const esc=e=>{if(e.key!=='Escape')return;if(cho||ucsL.length||tool!=='chuot'){cho=null;ucsL=[];const bx=o.querySelector('[data-t=chuot]');if(bx&&tool!=='chuot')bx.click();else ve();return}if(!document.fullscreenElement)dong()};document.addEventListener('keydown',esc);
  function dong(giu){try{if(!giu&&document.fullscreenElement)document.exitFullscreen()}catch(e){}if(thao)thao();ro.disconnect();document.removeEventListener('keydown',esc);o.remove();if(bv&&!giu)bv.style.visibility=''}
  chon(0);setTimeout(kichThuoc,30)}
 window.tlgvMayVe.mo=mo;
 /* ================= GẮN NÚT ================= */
 const nut=(t)=>`<button type="button" class="mv-nut noprint" data-mv="${E(t)}" title="Mở bảng mô phỏng trực quan cho câu này">📐 Mô phỏng trực quan</button>`;
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mv]');if(!b)return;e.preventDefault();mo(b.dataset.mv)});
 /* Luyện tập: tự luyện không tính giờ → hiện ngay; bài giao/tính giờ → chỉ sau khi chấm */
 function ganLT(){const qz=window.ltQZ&&ltQZ();if(!qz)return;const m=(window.ltMeta&&ltMeta())||{};napCSS();
  document.querySelectorAll('#lt-quiz .lt-q[data-i]').forEach(box=>{if(box.querySelector('.mv-nut'))return;const it=qz[+box.dataset.i];if(!it)return;
   const daCham=!!box.dataset.ok;if((m.giao||m.tmr)&&!daCham)return;const q=String(it.q||'');if(!ND.nhanDien(q,m.lop).some(sp=>dung(sp)))return;
   const head=box.firstElementChild;(head||box).insertAdjacentHTML('beforeend',' '+nut(q))})}
 let hen=0;new MutationObserver(()=>{clearTimeout(hen);hen=setTimeout(ganLT,150)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-ok']});
 /* Slide / bài giảng / học ở nhà (khung trình chiếu chạy riêng): nhúng nhận diện + nút gửi yêu cầu ra ngoài */
 function chenSlide(doc){const sc=`<style>.mv-nut{margin:10px auto 0;display:inline-block;font:700 18px Inter,system-ui,sans-serif;border-radius:999px;border:2px solid #0f766e;background:#ecfdf5;color:#0f766e;padding:6px 16px;cursor:pointer}.mv-nut:hover{background:#0f766e;color:#fff}@media print{.mv-nut{display:none}}</style><script>(function(){var ND=${CORE};
  function gan(){var ds=document.querySelectorAll('.qq,.vd-de,.lt-de,[data-mvq]');for(var i=0;i<ds.length;i++){var el=ds[i];if(el._mv)continue;el._mv=1;var t=el.getAttribute('data-mvq')||el.textContent;if(!ND.nhanDien(t).length)continue;var b=document.createElement('button');b.type='button';b.className='mv-nut';b.textContent='📐 Mô phỏng trực quan';b.setAttribute('data-t',t);b.onclick=function(e){e.stopPropagation();parent.postMessage({tlgvMayVe:this.getAttribute('data-t')},'*')};el.parentNode.insertBefore(b,el.nextSibling)}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',gan);else gan();setTimeout(gan,800)})();<\/script>`;return String(doc).replace(/<\/body>/i,sc+'</body>')}
 window.addEventListener('message',e=>{const t=e.data&&e.data.tlgvMayVe;if(typeof t==='string')mo(t)});
 function boc(){const B=window.TLGV_BV;if(!B||B._mv)return!!B;const goc=B.xemHTML;B.xemHTML=function(doc,td){return goc.call(this,chenSlide(doc),td)};B._mv=1;return true}
 (function thu(n){if(!boc()&&n<60)setTimeout(()=>thu(n+1),500)})(0);
 /* ================= MỤC RIÊNG: MÁY VẼ MÔ PHỎNG (giáo viên gõ đề bất kì) ================= */
 function dungTab(){if(document.getElementById('t-mv'))return;const nb=document.querySelector('#nav button[data-t="mp"]');if(!nb)return;napCSS();
  const b=document.createElement('button');b.dataset.t='mv';b.textContent='📐 Máy vẽ mô phỏng';nb.parentNode.insertBefore(b,nb.nextSibling);
  const sec=document.createElement('section');sec.id='t-mv';sec.className='hide';
  const VD=['Tính nhiệt lượng cần để đun nóng 2 kg nước từ 20°C lên 100°C, biết nhiệt dung riêng của nước là 4200 J/kg.K.','Một bóng đèn có điện trở 12 Ω mắc vào hiệu điện thế 6 V. Tính cường độ dòng điện.','Cân bằng phương trình: Fe + HCl → FeCl2 + H2','Điểm kiểm tra của tổ 1: 7; 8; 6; 9; 10; 8. Tính điểm trung bình.','S = a × b với a = 5, b = 3','Giải hệ phương trình: x + y = 5 và 2x - y = 1','Hai xe khởi hành cùng lúc từ A và B ngược chiều nhau, quãng đường AB dài 180 km. Xe thứ nhất đi với vận tốc 40 km/giờ, xe thứ hai 50 km/giờ. Sau mấy giờ hai xe gặp nhau?','Một ô tô đi với vận tốc 45 km/giờ trên quãng đường dài 135 km. Hỏi ô tô đi hết bao lâu?','Tổng của hai số là 64, hiệu của hai số là 18. Tìm hai số.','Tổng hai số là 96. Số bé bằng 3/5 số lớn. Tìm hai số.','Mẹ hơn con 28 tuổi. Tuổi mẹ gấp 5 lần tuổi con. Tính tuổi mỗi người.','Tam giác ABC có đáy 8 cm, chiều cao 5 cm. Tính diện tích.','y = 2x + 1','y = -x² + 4 và điểm A(1; 3)','Tìm x: x + 35 = 82','3x - 5 = 2x + 4','So sánh 2/3 và 3/4','1/2 + 1/3 = ?','Một mảnh vườn hình chữ nhật có chiều dài 12 m, chiều rộng 8 m. Tính chu vi và diện tích.','Hình thang có đáy lớn 10 cm, đáy bé 6 cm, chiều cao 4 cm.','Hình tròn có bán kính 5 cm.','Hình hộp chữ nhật có chiều dài 6 cm, chiều rộng 4 cm, chiều cao 3 cm. Tính thể tích.','25% của 80 là bao nhiêu?','47 + 38 = ?','6 × 4 = ?','17 : 5 = ?','Vẽ các điểm A(2; 3), B(-1; 2), C(-2; -1).'];
  sec.innerHTML=`<div class="card"><h2>📐 Máy vẽ mô phỏng trực quan</h2><p class="note">Gõ hoặc dán một câu hỏi/đề bài – máy tự nhận diện <b>công thức Vật lí – KHTN (nhiệt lượng, định luật Ôm, áp suất, khối lượng riêng, công, công suất…), phương trình hoá học (tự cân bằng), dãy số liệu (biểu đồ, trung bình, trung vị), công thức tự gõ (S = a × b…), hàm số, hệ phương trình, phương trình (tìm x), chuyển động, tổng – hiệu – tỉ, phân số, phần trăm, phép tính, toạ độ điểm, hình học phẳng và hình khối</b> rồi vẽ mô phỏng có thanh trượt đổi số liệu, bút viết/tô như bảng thông minh. Với hình học có <b>bảng dựng hình</b>: vẽ điểm, đoạn thẳng, đa giác, đường tròn, đường cao, trung điểm – mọi điểm <b>tự bắt vào lưới/điểm có sẵn</b>, kéo đỉnh để đổi hình; máy <b>tự nhận dạng hình</b> (tam giác vuông/cân/đều, chữ nhật, vuông, thoi, bình hành, thang…) và <b>cập nhật công thức, số đo ngay</b>. Nút “📐 Mô phỏng trực quan” cũng tự xuất hiện ở các câu phù hợp trong <b>Luyện tập</b>, <b>Slide trình chiếu</b>, <b>Bài giảng điện tử</b> và <b>Bài học ở nhà</b>.</p>
   <textarea id="mv-in" rows="2" style="width:100%" placeholder="VD: y = 2x + 1   ·   Tìm x: x + 35 = 82   ·   Hình chữ nhật có chiều dài 12 m, chiều rộng 8 m"></textarea>
   <div class="btns" style="margin-top:8px"><button class="btn" id="mv-go" type="button">📐 Vẽ mô phỏng</button><button class="btn sec" id="mv-trong" type="button">✏️ Bảng dựng hình trống</button><span class="note" id="mv-st"></span></div>
   <p class="note" style="margin-top:12px"><b>📚 Thư viện mẫu theo môn – lớp – chủ đề</b> (bấm để mở ngay):</p><div id="mv-tvs"></div><details style="margin-top:8px"><summary class="note">Ví dụ nhanh khác</summary><div id="mv-vd">${VD.map(v=>`<button type="button" class="mv-nut" data-vd="${E(v)}">${E(v.length>48?v.slice(0,46)+'…':v)}</button>`).join('')}</div></details></div>`;
  const ref=document.getElementById('t-mp');(ref&&ref.parentNode?ref.parentNode:document.querySelector('main')).insertBefore(sec,ref?ref.nextSibling:null);
  b.onclick=()=>{document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x===b));try{document.getElementById('nav').classList.remove('mo');document.getElementById('nav-mat').classList.remove('mo');const tn=document.getElementById('nav-ten');if(tn)tn.textContent=b.textContent.trim()}catch(e){}
   document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('hide',s.id!=='t-mv'));try{store.set('tab','mv')}catch(e){}try{scrollTo(0,0)}catch(e){}};
  const go=()=>{const t=document.getElementById('mv-in').value.trim();if(!t){document.getElementById('mv-st').textContent='Hãy gõ một câu hỏi.';return}const n=ND.nhanDien(t).filter(sp=>dung(sp)).length;document.getElementById('mv-st').textContent=n?'':'Chưa nhận diện được dữ kiện – đã mở bảng dựng hình để thầy cô tự vẽ.';mo(t)};
  document.getElementById('mv-go').onclick=go;{const w=document.getElementById('mv-tvs');let l=0;try{l=+(typeof lopLuu==='function'?lopLuu():0)}catch(e){}w.innerHTML=thuVienHTML(l);ganThuVien(w,t=>{document.getElementById('mv-in').value=t;t?go():mo('',{tuDo:true})})}{const ta=document.getElementById('mv-in'),xt=document.createElement('div');xt.className='mv-xt';ta.insertAdjacentElement('afterend',xt);xt.insertAdjacentElement('beforebegin',banPhim(ta,xt));ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||!e.shiftKey)){e.preventDefault();go()}})}document.getElementById('mv-trong').onclick=()=>mo('',{tuDo:true});document.getElementById('mv-vd').addEventListener('click',e=>{const x=e.target.closest('[data-vd]');if(!x)return;document.getElementById('mv-in').value=x.dataset.vd;go()});
  try{window.navXep&&setTimeout(()=>navXep(),0)}catch(_){}try{if(store.get('tab')==='mv')setTimeout(()=>b.click(),300)}catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(dungTab,0));else setTimeout(dungTab,0);
})();
