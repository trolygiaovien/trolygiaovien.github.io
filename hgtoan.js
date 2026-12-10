/* v15.9.128: gắn hình cho bộ sinh câu Toán (lớp HG – không sửa mã bộ sinh) */
(function(){if(typeof HG==="undefined")return;

/* ---- nhom00.js ---- */
HG['dodai1']=it=>{let m=it.q.match(/Băng giấy A dài (\d+) cm, băng giấy B dài (\d+) cm/);if(m)return '@img:n00_bang:'+m[1]+':'+m[2];m=it.q.match(/Đoạn thẳng dài (\d+) cm, vẽ dài thêm (\d+) cm/);if(m)return '@img:n00_doan:'+m[1]+':'+m[2];return ''};
HG['khoi1']=it=>/xúc xắc/.test(it.q)?'@img:n00_vat:xucxac':/Hộp bánh/.test(it.q)?'@img:n00_vat:hopbanh':/Khối lập phương có mấy mặt/.test(it.q)?'@img:hinh3d:lapphuong':'';
HG['diem2']=it=>/Qua hai điểm A và B/.test(it.q)?'@img:n00_diem:hai':/cùng nằm trên một đường thẳng/.test(it.q)?'@img:n00_diem:thang':/Đoạn thẳng có mấy đầu/.test(it.q)?'@img:n00_diem:doan':'';
HG['gapkhuc2']=it=>{const m=it.q.match(/ba đoạn thẳng dài (\d+) cm, (\d+) cm và (\d+) cm/);if(m)return '@img:n00_gapkhuc:'+m[1]+':'+m[2]+':'+m[3];return /Hình tứ giác có mấy cạnh/.test(it.q)?'@img:n00_tugiac':''};
HG['khoi2']=it=>/Quả bóng đá/.test(it.q)?'@img:n00_vat:bongda':/Lon sữa/.test(it.q)?'@img:n00_vat:lonsua':/Viên bi/.test(it.q)?'@img:n00_vat:bi':'';
HG['lientruoc2']=it=>{let m=it.q.match(/^Số liền sau của (\d+) là/);if(m){const n=+m[1];return '@img:n00_tiaso:'+(n-1)+','+n+',?,'};m=it.q.match(/^Số liền trước của (\d+) là/);if(m){const n=+m[1];return '@img:n00_tiaso:,?,'+n+','+(n+1)};m=it.q.match(/^Số còn thiếu trên tia số: (\d+) ; \.\.\. ; (\d+)$/);if(m&&+m[2]-+m[1]===2)return '@img:n00_tiaso:'+m[1]+',?,'+m[2];return ''};


/* ---- nhom01.js ---- */
/* nhóm 01 – hình cho bộ sinh Toán lớp 3 */
HG['chuvi3']=it=>{const q=it.q;let m;
 if(m=q.match(/^Tính chu vi hình tam giác có ba cạnh (\d+) cm, (\d+) cm, (\d+) cm\.$/))return '@img:n01tg3:'+m[1]+':'+m[2]+':'+m[3]+':cm';
 if(m=q.match(/^Tính chu vi hình chữ nhật có chiều dài (\d+) cm, chiều rộng (\d+) cm\.$/))return '@img:n01hcn:'+m[1]+':'+m[2]+':'+m[1]+' cm:'+m[2]+' cm';
 if(m=q.match(/^Tính chu vi hình vuông có cạnh (\d+) cm\.$/))return '@img:n01vuong:'+m[1]+' cm';
 return ''};
HG['goc3']=it=>{const q=it.q;
 if(/^Góc vuông có số đo/.test(q))return '@img:goc:90';
 if(/^Muốn kiểm tra một góc có phải góc vuông/.test(q))return '@img:goc:90';
 if(/^Góc ở mỗi đỉnh của hình chữ nhật/.test(q))return '@img:n01hinh:hcn';
 if(/lúc 3 giờ/.test(q))return '@img:n01dongho:3:0';
 return ''};
HG['hinh3']=it=>{const q=it.q;
 if(/^Hình tam giác có mấy cạnh/.test(q))return '@img:n01hinh:tamgiac';
 if(/^Hình tứ giác có mấy cạnh/.test(q))return '@img:n01hinh:tugiac';
 if(/^Hình chữ nhật có mấy góc vuông/.test(q))return '@img:n01hinh:hcn';
 if(/^Hình vuông có bốn cạnh/.test(q))return '@img:n01hinh:vuong';
 return ''};
HG['hinhtron3']=it=>{const q=it.q;let m;
 if(m=q.match(/^Hình tròn có bán kính (\d+) cm thì đường kính/))return '@img:n01tron:r:'+m[1]+' cm';
 if(m=q.match(/^Đường kính dài (\d+) cm thì bán kính/))return '@img:n01tron:d:'+m[1]+' cm';
 if(/^Trong một hình tròn, đường kính gấp mấy lần bán kính/.test(q))return '@img:n01tron:d:';
 return ''};
HG['khoi3']=it=>{const q=it.q;
 if(/^Khối lập phương có mấy (mặt|đỉnh|cạnh)\?$/.test(q))return '@img:n01lapphuong';
 if(/^Viên xúc xắc có dạng khối gì/.test(q))return '@img:n01xucxac';
 return ''};
HG['nc3c']=it=>{const q=it.q;let m;
 if(m=q.match(/hình chữ nhật có chiều rộng (\d+) m, chiều dài gấp (\d+) lần chiều rộng\./)){const r=+m[1],g=+m[2];return '@img:n01hcn:'+(r*g)+':'+r+':?:'+r+' m'}
 if(m=q.match(/hình chữ nhật có chiều dài (\d+) m, chiều dài gấp (\d+) lần chiều rộng\./)){const d=+m[1],g=+m[2];if(d%g)return '';return '@img:n01hcn:'+d+':'+(d/g)+':'+d+' m:?'}
 if(m=q.match(/hình chữ nhật có chu vi (\d+) m, chiều dài gấp (\d+) lần chiều rộng\./)){const P=+m[1],g=+m[2];if(P%(2*(g+1)))return '';const r=P/(2*(g+1));return '@img:n01hcn:'+(r*g)+':'+r+':?:?:Chu vi '+P+' m'}
 return ''};


/* ---- nhom02.js ---- */
HG['trungdiem3']=it=>{const m=it.q.match(/^M là trung điểm của đoạn thẳng AB dài (\d+) cm\./);return m?'@img:n02_trungdiem:'+m[1]:''};
HG['bt3']=it=>'';
HG['btchu']=it=>{const m=it.q.match(/Chu vi hình vuông cạnh a .*Tính P với a = (\d+) cm\./);return m?'@img:vuong:a = '+m[1]+':cm':''};
HG['dogoc']=it=>/^Góc vuông có số đo/.test(it.q)?'@img:goc:90':/^Góc bẹt có số đo/.test(it.q)?'@img:goc:180':/^Lúc 3 giờ đúng, kim giờ và kim phút/.test(it.q)?'@img:n02_dongho:3:0':/^Dụng cụ nào dùng để đo góc/.test(it.q)?'@img:goc:60':'';
HG['hcn4']=it=>{let m=it.q.match(/hình chữ nhật có chu vi (\d+) m, (?:chiều dài hơn chiều rộng|chiều rộng kém chiều dài) (\d+) m\./),cap,P,h;
 if(m){P=+m[1];h=+m[2];cap='Chu vi '+P+' m'}else{m=it.q.match(/^Nửa chu vi một .+ hình chữ nhật là (\d+) m, chiều dài hơn chiều rộng (\d+) m\./);if(m){P=2*m[1];h=+m[2];cap='Nửa chu vi '+m[1]+' m'}else{m=it.q.match(/hình chữ nhật hết (\d+) m hàng rào\. Biết chiều dài hơn chiều rộng (\d+) m\./);if(!m)return '';P=+m[1];h=+m[2];cap='Hàng rào dài '+P+' m'}}
 const r=(P/2-h)/2,d=r+h;if(!(r>0&&Number.isInteger(r)))return '';return '@img:n02_hcn:hon:'+r+':'+d+':'+h+':m:'+cap};
HG['nc4e']=it=>{let m=it.q.match(/hình chữ nhật có chu vi (\d+) m\. Nếu tăng chiều rộng thêm (\d+) m thì/),k,P,x,dv='m';
 if(m)k='tang';else if(m=it.q.match(/hình chữ nhật có chu vi (\d+) m\. Nếu giảm chiều dài đi (\d+) m thì/))k='giam';else{m=it.q.match(/chiều dài hơn chiều rộng (\d+) cm và chu vi (\d+) cm\. Nếu cắt bớt chiều dài/);if(!m)return '';k='giam';dv='cm';m=[0,m[2],m[1]]}
 P=+m[1];x=+m[2];const r=(P/2-x)/2,d=r+x;if(!(r>0&&Number.isInteger(r)))return '';return '@img:n02_hcn:'+k+':'+r+':'+d+':'+x+':'+dv+':Chu vi '+P+' '+dv};


/* ---- nhom03.js ---- */
HG['tb4x_18_2']=it=>'';
HG['tb4x_27_1']=it=>{if(/Hai đường thẳng vuông góc với nhau tạo thành mấy góc vuông/.test(it.q))return '@img:n03_catvg';const m=it.q.match(/^Cho hình chữ nhật ([A-Z])([A-Z])([A-Z])([A-Z])\. Cạnh \1\2 vuông góc/);if(m)return '@img:n03_tg:hcn:'+m.slice(1,5).join(':');return ''};
HG['tb4x_27_2']=it=>{const m=it.q.match(/^Hình (chữ nhật|vuông) ([A-Z])([A-Z])([A-Z])([A-Z]) có mấy/);if(!m)return '';return '@img:n03_tg:'+(m[1]==='vuông'?'vuong':'hcn')+':'+m.slice(2,6).join(':')};
HG['tb4x_29_1']=it=>{if(/^Hai đường thẳng song song với nhau thì có cắt nhau không/.test(it.q))return '@img:songsong';const m=it.q.match(/^Cho hình chữ nhật ([A-Z])([A-Z])([A-Z])([A-Z])\. Cạnh \1\2 song song/);if(m)return '@img:n03_tg:hcn:'+m.slice(1,5).join(':');return ''};
HG['tb4x_31_1']=it=>/^Hình bình hành có đặc điểm gì/.test(it.q)?'@img:n03_tg:hbh:A:B:C:D':/^Hình thoi có đặc điểm gì/.test(it.q)?'@img:n03_tg:thoi:A:B:C:D':'';
HG['tb4x_4_2']=it=>{const m=it.q.match(/^(Chu vi|Diện tích) hình chữ nhật .* với a = (\d+) cm, b = (\d+) cm\.$/);if(!m||+m[2]<=+m[3])return '';return '@img:hcn:'+m[2]+':'+m[3]+':cm'};


/* ---- nhom04.js ---- */
HG['tb4x_8_1']=it=>{if(!/^Góc nào dưới đây là góc (nhọn|tù|bẹt)\?$/.test(it.q)||!Array.isArray(it.opts))return '';const g=it.opts.map(x=>parseInt(x));if(g.length!==4||g.some(x=>!(x>0&&x<=180)))return '';return '@img:n04_goc4:'+g.slice().sort((a,b)=>a-b).join(',')};
HG['dtht5']=it=>{let m=it.q.match(/^Tính diện tích hình thang có hai đáy (\d+) cm và (\d+) cm, chiều cao (\d+) cm\.$/);if(m)return '@img:n04_thang:'+m[1]+':'+m[2]+':'+m[3]+':cm';m=it.q.match(/^Một thửa ruộng hình thang có đáy lớn (\d+) m, đáy bé (\d+) m, chiều cao (\d+) m\./);if(m)return '@img:n04_thang:'+m[1]+':'+m[2]+':'+m[3]+':m';return ''};
HG['dttg5']=it=>{let m=it.q.match(/^Tính diện tích hình tam giác có độ dài đáy (\d+) cm, chiều cao (\d+) cm\.$/);if(m)return '@img:n04_tg:'+m[1]+':'+m[2]+':cm';m=it.q.match(/^Một mảnh bìa hình tam giác có đáy (\d+) dm, chiều cao (\d+) dm\./);if(m)return '@img:n04_tg:'+m[1]+':'+m[2]+':dm';m=it.q.match(/^Hình tam giác có diện tích \d+ cm², độ dài đáy (\d+) cm\. Tính chiều cao/);if(m)return '@img:n04_tg:'+m[1]+':?:cm';return ''};
HG['dvdt5']=it=>'';
HG['dvtt5']=it=>'';
HG['khaitrien5']=it=>/^Hình lập phương có mấy mặt\?$/.test(it.q)||/^Hình khai triển của hình lập phương/.test(it.q)?'@img:kg:hop:4:4:4:ten=0':/^Hình hộp chữ nhật khi khai triển/.test(it.q)?'@img:kg:hop:6:3:4:ten=0':'';


/* ---- nhom05.js ---- */
HG['sxqhhcn5']=it=>{const m=it.q.match(/^Hình hộp chữ nhật dài (\d+) cm, rộng (\d+) cm, cao (\d+) cm\./);return m?'@img:n05_hop:'+m[1]+':'+m[2]+':'+m[3]:''};
HG['tthhcn5']=it=>{const m=it.q.match(/^Tính thể tích hình hộp chữ nhật dài (\d+) cm, rộng (\d+) cm, cao (\d+) cm\./);return m?'@img:n05_hop:'+m[1]+':'+m[2]+':'+m[3]:''};
HG['sxqlp5']=it=>{const m=it.q.match(/^Hình lập phương cạnh (\d+) cm\./);return m?'@img:n05_hop:'+m[1]+':'+m[1]+':'+m[1]+':lp':''};
HG['ttlp5']=it=>{const m=it.q.match(/^Tính thể tích hình lập phương cạnh (\d+) cm\./);return m?'@img:n05_hop:'+m[1]+':'+m[1]+':'+m[1]+':lp':''};
HG['tilebando5']=it=>{const m=it.q.match(/^Trên bản đồ tỉ lệ 1 : ([\d ]+), một đoạn thẳng dài (\d+) cm/);return m?'@img:n05_bando:'+m[2]+':'+m[1].trim():''};
HG['thuthap5']=it=>{const m=it.q.match(/^Điểm kiểm tra của 4 tổ là: (\d+), (\d+), (\d+), (\d+)\./);return m?'@img:bang:Tổ;Tổ 1;Tổ 2;Tổ 3;Tổ 4|Điểm;'+m.slice(1,5).join(';'):''};


/* ---- nhom06.js ---- */
HG['t6_chuvi']=it=>{let m=it.q.match(/^Tính chu vi tam giác đều có cạnh (\d+) cm\.$/);if(m)return '@img:n06_deu:3:'+m[1];m=it.q.match(/^Tính (?:chu vi|diện tích) hình vuông có cạnh (\d+) cm\.$/);if(m)return '@img:n06_deu:4:'+m[1];m=it.q.match(/^Tính chu vi hình lục giác đều có cạnh (\d+) cm\.$/);return m?'@img:n06_deu:6:'+m[1]:''};
HG['t6_diemdt']=it=>{if(/^Qua hai điểm phân biệt A và B/.test(it.q))return '@img:n06_diem:2';const m=it.q.match(/^Cho (\d+) điểm phân biệt, trong đó không có ba điểm nào thẳng hàng\./);return m?'@img:n06_diem:'+m[1]:''};
HG['t6_doandai']=it=>{const m=it.q.match(/^Điểm M nằm giữa hai điểm A và B\. Biết AM = (\d+) cm, MB = (\d+) cm\./);return m?'@img:n06_doan:'+m[1]+':'+m[2]:''};
HG['t6_hcn']=it=>{let m=it.q.match(/^Hình chữ nhật có chiều dài (\d+) cm, chiều rộng (\d+) cm\./);if(m)return '@img:hcn:'+m[1]+':'+m[2];m=it.q.match(/^Hình bình hành có cạnh đáy (\d+) cm và chiều cao (\d+) cm\./);if(m)return '@img:n06_hbh:'+m[1]+':'+m[2];m=it.q.match(/^Hình thoi có hai đường chéo (\d+) cm và (\d+) cm\./);return m?'@img:n06_thoi:'+m[1]+':'+m[2]:''};
HG['t6_tamdx']=it=>{const K={'Hình vuông':'vuong','Hình chữ nhật':'hcn','Hình bình hành':'hbh','Hình thoi':'thoi','Lục giác đều':'lucgiac','Hình tròn':'tron','Tam giác đều':'tgdeu','Hình thang cân':'thangcan'};const m=it.q.match(/^(.+?) có tâm đối xứng không\?$/);return m&&K[m[1]]?'@img:n06_hinh:'+K[m[1]]:''};
HG['t6_tia']=it=>{let m=it.q.match(/^Trên một đường thẳng lấy điểm ([A-Z])\. Điểm \1 chia/);if(m)return '@img:n06_dthang:'+m[1];return /^Cho ba điểm A, B, C theo thứ tự đó trên một đường thẳng\./.test(it.q)?'@img:n06_dthang:A,B,C':''};


/* ---- nhom07.js ---- */
HG['t6_tructdx']=it=>{const M={'Hình vuông':'vuong','Hình chữ nhật (không vuông)':'hcn','Tam giác đều':'deu','Hình tròn':'tron','Hình thoi (không vuông)':'thoi','Hình thang cân':'thangcan','Lục giác đều':'lucgiac','Hình bình hành (không đặc biệt)':'hbh'};const m=it.q.match(/^(.+) có bao nhiêu trục đối xứng\?$/);return m&&M[m[1]]?'@img:n07_hinhdx:'+M[m[1]]:''};
HG['t6_trungdiem']=it=>{const m=it.q.match(/^M là trung điểm của đoạn thẳng AB\. Biết (AB|AM) = (\d+) cm\./);return m?'@img:n07_trungdiem:'+m[1]+':'+m[2]:''};
HG['t7_bdt_tg']=it=>{const m=it.q.match(/^Tam giác có hai cạnh dài (\d+) cm và (\d+) cm\./);return m?'@img:n07_tg2c:'+m[1]+':'+m[2]:''};
HG['t7_ddtsongsong']=it=>{const m=it.q.match(/^Cho a \/\/ b bị cắt bởi đường thẳng c\. Một góc tạo thành bằng (\d+)°\. Góc (so le trong|đồng vị) với nó/);return m?'@img:n07_ss:'+(m[2]==='đồng vị'?'dv':'slt')+':'+m[1]:''};
HG['t7_dinhli']=it=>{const m=it.q.match(/Tam giác ABC có góc A = (\d+)°, góc B = (\d+)°\. Tính góc ngoài tại đỉnh C\./);return m?'@img:n07_gocngoai:'+m[1]+':'+m[2]:''};
HG['t7_dongquy']=it=>{const m=it.q.match(/^Giao điểm ba đường (trung trực|phân giác|trung tuyến) của tam giác/);return m?'@img:n07_dongquy:'+{'trung trực':'trungtruc','phân giác':'phangiac','trung tuyến':'trungtuyen'}[m[1]]:''};


/* ---- nhom08.js ---- */
HG['t7_duongxien']=it=>{const m=it.q.match(/^Từ điểm A kẻ các đường xiên đến đường thẳng d, có hình chiếu lần lượt là (\d+) cm, (\d+) cm, (\d+) cm\./);return m?'@img:n08_xien:'+m[1]+':'+m[2]+':'+m[3]:''};
HG['t7_goccanh']=it=>{const m=it.q.match(/^Tam giác ABC có góc A = (\d+)°, góc B = (\d+)°, góc C = (\d+)°\./);return m?'@img:n08_tgg:'+m[1]+':'+m[2]+':'+m[3]:''};
HG['t7_gocdb']=it=>{let m=it.q.match(/^Hai góc kề bù, một góc có số đo (\d+)°\./);if(m)return '@img:n08_gocdb:kebu:'+m[1];m=it.q.match(/^Hai góc đối đỉnh, một góc bằng (\d+)°\./);if(m)return '@img:n08_gocdb:doidinh:'+m[1];m=it.q.match(/^Tia Oz là tia phân giác của góc xOy có số đo (\d+)°\./);return m?'@img:n08_gocdb:phangiac:'+m[1]:''};
HG['t7_gocsong']=it=>{const m=it.q.match(/^Hai đường thẳng song song bị cắt bởi một đường thẳng\. Một góc so le trong có số đo (\d+)°\./);return m?'@img:n08_slt:'+m[1]:''};
HG['t7_hinhhop']=it=>{let m=it.q.match(/^Hình hộp chữ nhật có ba kích thước (\d+) cm, (\d+) cm, (\d+) cm\./);if(m)return '@img:n08_hop:'+m[1]+':'+m[2]+':'+m[3];m=it.q.match(/^Hình lập phương có cạnh (\d+) cm\./);return m?'@img:n08_hop:'+m[1]+':'+m[1]+':'+m[1]+':1canh':''};
HG['t7_langtru']=it=>{let m=it.q.match(/^Lăng trụ đứng đáy tam giác vuông có hai cạnh góc vuông (\d+) cm và (\d+) cm, chiều cao lăng trụ (\d+) cm\./);if(m)return '@img:n08_ltg:'+m[1]+':'+m[2]+':'+m[3];m=it.q.match(/^Lăng trụ đứng đáy hình chữ nhật (\d+) cm × (\d+) cm, chiều cao (\d+) cm\./);return m?'@img:n08_hop:'+m[1]+':'+m[2]+':'+m[3]:''};


/* ---- nhom09.js ---- */
/* nhóm 09 – lớp 7. t7_nc2: bài toán tỉ lệ có lời văn (số học sinh), không phải hình học → không gắn hình. */
HG['t7_tongtamgiac']=it=>{const m=it.q.match(/^Tam giác ABC có góc A = (\d+)°, góc B = (\d+)°\. Tính góc C\.$/);if(!m)return '';const A=+m[1],B=+m[2],C=180-A-B;if(C<=0)return '';return '@img:n09_tg:'+B+':'+C+':n=ABC:'+(A===90?'v0':'g0='+A+'°')+':g1='+B+'°:g2=?'};
HG['t7_tgcan']=it=>{let m=it.q.match(/^Tam giác ABC cân tại A có góc ở đáy B = (\d+)°\. Tính góc ở đỉnh A\.$/);
 if(m){const d=+m[1];if(!(d>0&&d<90))return '';return '@img:n09_tg:'+d+':'+d+':n=ABC:g0=?:g1='+d+'°:a2=1:k01=1:k20=1'}
 m=it.q.match(/^Tam giác ABC cân tại A có góc ở đỉnh A = (\d+)°\. Tính mỗi góc ở đáy\.$/);
 if(m){const a=+m[1],d=(180-a)/2;if(!(a>0&&a<180))return '';return '@img:n09_tg:'+d+':'+d+':n=ABC:'+(a===90?'v0':'g0='+a+'°')+':g1=?:g2=?:k01=1:k20=1'}return ''};
HG['t7_tgvuongbang']=it=>{const m=it.q.match(/^Tam giác vuông có một góc nhọn bằng (\d+)°\. Tính góc nhọn còn lại\.$/);if(!m)return '';const x=+m[1];if(!(x>0&&x<90))return '';return '@img:n09_tg:'+x+':'+(90-x)+':n=ABC:v0:g1='+x+'°:g2=?'};
HG['t7_thcgc']=it=>{const m=it.q.match(/^Cho ΔABC = ΔMNP có góc A = (\d+)°, góc B = (\d+)°\. Tính góc ([MNP]) của tam giác MNP\.$/);if(!m)return '';const A=+m[1],B=+m[2],C=180-A-B;if(C<=0)return '';
 const i='MNP'.indexOf(m[3]);/* góc A vuông: kí hiệu góc vuông thay cho cung (đỉnh M cũng vuông, trừ khi hỏi góc M) */
 return '@img:n09_tg2:'+B+':'+C+':'+(A===90?'v0':'g0='+A+'°:a0=1')+':g1='+B+'°:a1=2:a2=3:'+(A===90&&i!==0?'mv0':'ma0=1')+':ma1=2:ma2=3:mg'+i+'=?'};
HG['t7_tgbangnhau']=it=>{const m=it.q.match(/^Cho ΔABC = ΔMNP với AB = (\d+) cm, BC = (\d+) cm, CA = (\d+) cm\. Tính độ dài cạnh (MN|NP|MP)\.$/);if(!m)return '';
 const c=+m[1],a=+m[2],b=+m[3];if(!(a+b>c&&b+c>a&&c+a>b))return '';/* bộ số không lập được tam giác → không vẽ */
 const r=180/Math.PI,B=Math.acos((a*a+c*c-b*b)/(2*a*c))*r,C=Math.acos((a*a+b*b-c*c)/(2*a*b))*r;
 const k={MN:'01',NP:'12',MP:'20'}[m[4]];return '@img:n09_tg2:'+B.toFixed(2)+':'+C.toFixed(2)+':s01='+c+' cm:s12='+a+' cm:s20='+b+' cm:k01=1:k12=2:k20=3:mk01=1:mk12=2:mk20=3:ms'+k+'=?'};


/* ---- nhom10.js ---- */
/* nhóm 10 – lớp 7, 8.
   t8_hbh: câu lí thuyết nhận dạng tứ giác (hình bình hành có hai đường chéo bằng nhau là hình gì…) → vẽ hình sẽ lộ đáp án, không gắn hình.
   t8_hesogoc: câu đại số về hệ số góc / đường thẳng song song (đọc từ phương trình), không phải câu hình học → không gắn hình. */
HG['t7_trongtam']=it=>{let m=it.q.match(/^G là trọng tâm tam giác ABC, AM là đường trung tuyến\. Biết AM = (\d+) cm\. Tính AG\.$/);
 if(m)return '@img:n10_trongtam:am='+m[1]+' cm';
 m=it.q.match(/^G là trọng tâm tam giác ABC, trung tuyến AM\. Biết AG = (\d+) cm\. Tính GM\.$/);
 if(m)return '@img:n10_trongtam:ag='+m[1]+' cm:gm=?';return ''};
HG['t8_dongdang']=it=>{const m=it.q.match(/^Hai tam giác đồng dạng với tỉ số đồng dạng (\d+)\. Cạnh nhỏ dài (\d+) cm thì/);if(!m)return '';
 return '@img:n10_dd:'+m[1]+':s='+m[2]+' cm:S=?'};
HG['t8_dongdangvuong']=it=>{const m=it.q.match(/^Hai tam giác vuông đồng dạng theo tỉ số 1 : (\d+) \(nhỏ : lớn\)\. Một cạnh của tam giác nhỏ là (\d+) cm\./);if(!m)return '';
 return '@img:n10_dd:'+m[1]+':v:s='+m[2]+' cm:S=?'};
HG['t8_hinhdongdang']=it=>{let m=it.q.match(/^Hai hình đồng dạng với tỉ số (\d+)\. Một cạnh của hình nhỏ là (\d+) cm\./);
 if(m)return '@img:n10_hdd:'+m[1]+':s='+m[2]+' cm:S=?';
 m=it.q.match(/^Hai hình đồng dạng với tỉ số đồng dạng (\d+)\. Hỏi tỉ số diện tích/);if(m)return '@img:n10_hdd:'+m[1];return ''};
HG['t8_hbh']=it=>'';
HG['t8_hesogoc']=it=>'';


/* ---- nhom11.js ---- */
/* nhóm 11 – lớp 8: hình thang cân, phân giác, Pythagore, Thalès, thoi/vuông, đường trung bình. Hàm vẽ: gen/n11.js (n11_h). */
const n11_q=v=>(Math.round(v*1000)/1000);
const n11_pt=o=>Object.keys(o).map(k=>k+'='+n11_q(o[k][0])+','+n11_q(o[k][1])).join(';');
HG['t8_hinhthangcan']=it=>{const m=it.q.match(/^Hình thang cân ABCD \(AB \/\/ CD\) có góc ở đáy D = (\d+)°\. Tính góc A \(kề cạnh bên AD\)\.$/);if(!m)return '';const x=+m[1];if(!(x>0&&x<90))return '';
 const h=2.6,w=6.4,e=h/Math.tan(x*Math.PI/180);if(w-2*e<1)return '';
 return '@img:n11_h:'+n11_pt({A:[e,h],B:[w-e,h],C:[w,0],D:[0,0]})+'|s~AB;s~BC;s~CD;s~DA;p~AB~1;p~DC~1;k~AD~1;k~BC~1;g~ADC~1~'+x+'°;g~DAB~1~?'};
HG['t8_phangiactg']=it=>{const m=it.q.match(/^Tam giác ABC có AD là phân giác góc A \(D ∈ BC\)\. Biết AB = (\d+) cm, AC = (\d+) cm, DB = (\d+) cm\. Tính DC\.$/);if(!m)return '';
 const ab=+m[1],ac=+m[2],db=+m[3];const dc=db*ac/ab,bc=db+dc;if(!(ab+ac>bc&&ab+bc>ac&&ac+bc>ab))return '';
 const x=(ab*ab-ac*ac+bc*bc)/(2*bc),y=Math.sqrt(ab*ab-x*x);if(!(y>0))return '';
 const cA=Math.acos((ab*ab+ac*ac-bc*bc)/(2*ab*ac))*180/Math.PI,rr=cA<40?55:(cA<75?45:32);
 return '@img:n11_h:'+n11_pt({A:[x,y],B:[0,0],C:[bc,0],D:[db,0]})+'|s~AB;s~BC;s~CA;s~AD;g~BAD~1~~t~'+rr+';g~DAC~1~~t~'+rr+';l~AB~'+ab+' cm;l~AC~'+ac+' cm;l~BD~'+db+' cm~~30;l~DC~?~~30'};
HG['t8_pytago']=it=>{let m=it.q.match(/^Tam giác vuông có hai cạnh góc vuông (\d+) cm và (\d+) cm\. Tính cạnh huyền\.$/);
 const P=(a,b)=>n11_pt({_A:[0,0],_B:[0,a],_C:[b,0]});
 if(m){const a=+m[1],b=+m[2];return '@img:n11_h:'+P(a,b)+'|s~_A_B;s~_B_C;s~_C_A;v~_B_A_C;l~_A_B~'+a+' cm;l~_A_C~'+b+' cm;l~_B_C~?'}
 m=it.q.match(/^Tam giác vuông có cạnh huyền (\d+) cm và một cạnh góc vuông (\d+) cm\. Tính cạnh góc vuông còn lại\.$/);
 if(m){const c=+m[1],a=+m[2];if(!(c>a))return '';const b=Math.sqrt(c*c-a*a);return '@img:n11_h:'+P(a,b)+'|s~_A_B;s~_B_C;s~_C_A;v~_B_A_C;l~_A_B~'+a+' cm;l~_A_C~?;l~_B_C~'+c+' cm'}return ''};
HG['t8_thales']=it=>{const m=it.q.match(/Biết AM = (\d+), MB = (\d+), AN = (\d+)\. Tính NC/);if(!m)return '';const am=+m[1],mb=+m[2],an=+m[3];if(!(am>0&&mb>0&&an>0))return '';
 const t=Math.max(0.3,Math.min(0.62,am/(am+mb))),A=[2,4],B=[0,0],C=[5.6,0],M=[A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])],N=[A[0]+t*(C[0]-A[0]),A[1]+t*(C[1]-A[1])];
 return '@img:n11_h:'+n11_pt({A,B,C,M,N})+'|s~AB;s~BC;s~CA;s~MN;p~MN~1;p~BC~1;l~AM~'+am+';l~MB~'+mb+';l~AN~'+an+';l~NC~?'};
HG['t8_thoivuong']=it=>{let m=it.q.match(/^Hình thoi có hai đường chéo (\d+) cm và (\d+) cm\. Tính diện tích\.$/);
 if(m){const d1=+m[1],d2=+m[2];return '@img:n11_h:'+n11_pt({A:[-d1/2,0],B:[0,d2/2],C:[d1/2,0],D:[0,-d2/2],_O:[0,0]})+'|s~AB;s~BC;s~CD;s~DA;k~AB~1;k~BC~1;k~CD~1;k~DA~1;d~AC;d~BD;v~C_OB;c~AC = '+d1+' cm, BD = '+d2+' cm'}
 m=it.q.match(/^Hình vuông có cạnh (\d+) cm\. Tính độ dài đường chéo/);
 if(m){const a=+m[1];return '@img:n11_h:'+n11_pt({A:[0,a],B:[a,a],C:[a,0],D:[0,0]})+'|s~AB;s~BC;s~CD;s~DA;s~AC;v~ABC;v~CDA;l~DC~'+a+' cm;l~AC~?~-1'}return ''};
HG['t8_trungbinhtg']=it=>{const A=[2.2,4],B=[0,0],C=[6,0],M=[1.1,2],N=[4.1,2];const base='@img:n11_h:'+n11_pt({A,B,C,M,N})+'|s~AB;s~BC;s~CA;s~MN;k~AM~1;k~MB~1;k~AN~2;k~NC~2;';
 let m=it.q.match(/^Tam giác ABC có MN là đường trung bình \(M, N là trung điểm AB, AC\)\. Biết BC = (\d+) cm\. Tính MN\.$/);if(m)return base+'l~BC~'+m[1]+' cm;l~MN~?';
 m=it.q.match(/^MN là đường trung bình của tam giác ABC ứng với cạnh BC\. Biết MN = (\d+) cm\. Tính BC\.$/);if(m)return base+'l~BC~?;l~MN~'+m[1]+' cm';return ''};


/* ---- nhom12.js ---- */
/* nhóm 12 – lớp 8, 9 */
HG['t8_tugiac']=it=>{const m=it.q.match(/^Tứ giác ABCD có góc A = (\d+)°, góc B = (\d+)°, góc C = (\d+)°\. Tính góc D\.$/);return m?'@img:n12_tugiac:'+m[1]+':'+m[2]+':'+m[3]:''};
HG['t9_cungday']=it=>{const m=it.q.match(/^Đường tròn bán kính (\d+) cm \(đường kính (\d+) cm\)\. Một dây cung có độ dài \d+ cm/);return m?'@img:n12_tron:day:AB = '+m[2]+' cm':''};
HG['t9_dagiacdeu']=it=>{let m=it.q.match(/^Mỗi góc trong của đa giác đều (\d+) cạnh/);if(m)return '@img:n12_deu:'+m[1]+':goc';
 m=it.q.match(/^Tổng số đo các góc trong của đa giác đều (\d+) cạnh/);if(m)return '@img:n12_deu:'+m[1]+':tong';return ''};
HG['t9_dtron13']=it=>{let m=it.q.match(/^Đường tròn tâm O có bán kính R = (\d+) cm\. Tính đường kính\.$/);if(m)return '@img:n12_tron:r:R = '+m[1]+' cm';
 m=it.q.match(/^Đường tròn có đường kính (\d+) cm\. Tính bán kính\.$/);if(m)return '@img:n12_tron:d:AB = '+m[1]+' cm';return ''};
HG['t9_gocnt']=it=>{const m=it.q.match(/^Một góc nội tiếp chắn cung có số đo bằng góc ở tâm là (\d+)°\./);return m?'@img:n12_gnt:'+m[1]:''};
HG['t9_hethuccg']=it=>{const m=it.q.match(/^Tam giác ABC vuông tại A, cạnh huyền BC = (\d+) cm, góc B = 30°\./);return m?'@img:n12_tgv30:'+m[1]+' cm':''};


/* ---- nhom13.js ---- */
/* nhóm 13 – lớp 9 */
HG['t9_ngoainoitiep']=it=>{const m=it.q.match(/^Tâm đường tròn (ngoại|nội) tiếp tam giác là giao điểm ba đường nào/);return m?'@img:n13_ntt:'+(m[1]==='ngoại'?'ngoai':'noi'):''};
HG['t9_pytago']=it=>{let m=it.q.match(/^Tam giác vuông có hai cạnh góc vuông (\d+) cm và (\d+) cm\. Tính cạnh huyền\.$/);
 if(m){const a=+m[1],b=+m[2];return '@img:n13_tgv:'+a+' cm:'+b+' cm:?'}
 m=it.q.match(/^Tam giác vuông có cạnh huyền (\d+) cm, một cạnh góc vuông (\d+) cm\. Tính cạnh góc vuông còn lại\.$/);
 if(m){const c=+m[1],a=+m[2];if(!(c>a))return '';return '@img:n13_tgv:'+a+' cm:?:'+c+' cm'}return ''};
HG['t9_tgnoitiep']=it=>{const m=it.q.match(/^Tứ giác ABCD nội tiếp đường tròn, góc A = (\d+)°\. Tính góc C/);return m?'@img:n13_tgnt:'+m[1]:''};
/* t9_tsl: hỏi giá trị lượng giác đặc biệt (thuộc bảng) – thuần lí thuyết, không cần hình.
   t9_vitridt, t9_vitri2dt: hỏi vị trí tương đối từ R, r, d – vẽ hình chính là lộ đáp án nên không gắn hình. */


/* ---- nhomb00.js ---- */
const b00_TT=['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ nhật'];
HG['bang100_1']=it=>{let m=it.q.match(/^Số liền sau của (\d+) là số nào\?$/);if(m){const n=+m[1];return n<100?'@img:b00_bang100:'+(n+1)+':'+n+':'+(n+1):''}m=it.q.match(/^Số liền trước của (\d+) là số nào\?$/);if(m){const n=+m[1];return n>1?'@img:b00_bang100:'+(n-1)+':'+(n-1)+':'+n:''}m=it.q.match(/^Số còn thiếu trong dãy: (\d+) ; \.\.\. ; (\d+)$/);if(m&&+m[2]-+m[1]===2)return '@img:b00_bang100:'+(+m[1]+1)+':'+m[1]+':'+m[2];return ''};
HG['lv1']=it=>{let m=it.q.match(/có (\d+) .+?, mẹ cho thêm (\d+) .+?\. Hỏi .+ có tất cả/);if(m)return '@img:tachgop:?:'+m[1]+':'+m[2];m=it.q.match(/có (\d+) .+?, .+? cho bạn (\d+) .+?\. Hỏi .+ còn lại/);if(m)return '@img:tachgop:'+m[1]+':'+m[2]+':?';return ''};
HG['nc1b']=it=>{let m=it.q.match(/^Viết số tiếp theo của dãy số: (\d+), (\d+), (\d+), (\d+), …$/);if(m)return '@img:dayso:'+m.slice(1,5).join(',')+',?';m=it.q.match(/^Dãy số sau giảm dần đều: (\d+), (\d+), (\d+), (\d+), … Viết số tiếp theo\.$/);if(m)return '@img:dayso:'+m.slice(1,5).join(',')+',?';m=it.q.match(/^Tìm số còn thiếu trong dãy số: (\d+), (\d+), …, (\d+), (\d+)$/);if(m)return '@img:dayso:'+m[1]+','+m[2]+',?,'+m[3]+','+m[4];m=it.q.match(/^Đếm thêm 10 rồi viết số còn thiếu: (\d+), (\d+), (\d+), (\d+), …$/);if(m)return '@img:dayso:'+m.slice(1,5).join(',')+',?';return ''};
HG['nc1c']=it=>/^Hôm nay là thứ Ba\. Hai ngày nữa là thứ mấy\?$/.test(it.q)?'@img:b00_tuan:1:2,3':/^Lan có 5 cái kẹo\./.test(it.q)?'@img:dem:keo:5':'';
HG['ngaytuan1']=it=>{let m=it.q.match(/^Sau (.+) là ngày nào\?$/);if(m){const i=b00_TT.indexOf(m[1]);return i>=0?'@img:b00_tuan:'+i+':'+((i+1)%7):''}m=it.q.match(/^Trước (.+) là ngày nào\?$/);if(m){const i=b00_TT.indexOf(m[1]);return i>=0?'@img:b00_tuan:'+i+':'+((i+6)%7):''}return ''};
HG['so1']=it=>{let m=it.q.match(/^Số liền sau của (\d+) là số nào\?$/);if(m){const n=+m[1];return '@img:b00_tiaso:'+(n>=2?(n-2)+',':'')+(n-1)+','+n+',?'}m=it.q.match(/^Số liền trước của (\d+) là số nào\?$/);if(m){const n=+m[1];return '@img:b00_tiaso:?,'+n+','+(n+1)+','+(n+2)}return ''};
HG['so2cs1']=it=>{const m=it.q.match(/^Số gồm (\d) chục và (\d) đơn vị là số nào\?$/);return m?'@img:chuc:bo:'+m[1]+':'+m[2]:''};
HG['sosanhsl1']=it=>{const m=it.q.match(/^Nhóm A có (\d+) ngôi sao, nhóm B có (\d+) ngôi sao\./);return m?'@img:b00_hainhom:sao:'+m[1]+':'+m[2]:''};


/* ---- nhomb01.js ---- */
/* nhóm b01 — tach1: sơ đồ tách–gộp; tb1_29_3/30_3, tb1_29_4/30_4: tóm tắt bài toán; tb1_29_1/30_1/31_1: phép tính thuần số → không hình */
HG['tach1']=it=>{let m=it.q.match(/^(\d+) gồm (\d+) và mấy\?$/);if(m)return '@img:tachgop:'+m[1]+':'+m[2]+':?';m=it.q.match(/^Gộp (\d+) và (\d+) được mấy\?$/);if(m)return '@img:tachgop:?:'+m[1]+':'+m[2];return ''};
const b01_lv1=it=>{const m=it.q.match(/^(.+?) có (\d+) (.+?), (.+?) có (\d+) (.+?)\. Hỏi cả hai bạn có bao nhiêu (.+?)\?$/);if(!m||m[3]!==m[6]||m[3]!==m[7])return '';const dv=m[3];return '@img:b01_tomtat:'+m[1]+' có='+m[2]+' '+dv+'|'+m[4]+' có='+m[5]+' '+dv+'|Cả hai bạn có=? '+dv};
HG['tb1_29_3']=b01_lv1;HG['tb1_30_3']=b01_lv1;
const b01_lv2=it=>{const m=it.q.match(/^Thùng thứ nhất có (\d+) (.+?), thùng thứ hai có (\d+) (.+?)\. Người ta lấy ra (\d+) (.+?) từ thùng thứ nhất\. Hỏi lúc này cả hai thùng còn bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const dv=m[2];return '@img:b01_tomtat:Thùng thứ nhất='+m[1]+' '+dv+'|Thùng thứ hai='+m[3]+' '+dv+'|Lấy ra ở thùng thứ nhất='+m[5]+' '+dv+'|Cả hai thùng còn=? '+dv};
HG['tb1_29_4']=b01_lv2;HG['tb1_30_4']=b01_lv2;
HG['tb1_29_1']=it=>'';HG['tb1_30_1']=it=>'';HG['tb1_31_1']=it=>'';


/* ---- nhomb02.js ---- */
/* nhóm b02 — tb1_31_3/32_3, tb1_31_4/32_4: tóm tắt bài toán có lời văn (kiểu SGK KNTT lớp 1, dùng loại b01_tomtat sẵn có); tb1_32_1, c25, ctkhongnho2: phép tính thuần số → không hình; vitri1: câu hỏi định hướng bằng lời, không có số liệu để vẽ → không hình */
const b02_lv1=it=>{const m=String(it.q).match(/^Một cửa hàng có (\d+) (.+?), đã bán (\d+) (.+?)\. Hỏi cửa hàng còn lại bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[5])return '';const dv=m[2];return '@img:b01_tomtat:Có='+m[1]+' '+dv+'|Đã bán='+m[3]+' '+dv+'|Còn lại=? '+dv.split(' ')[0]};
HG['tb1_31_3']=b02_lv1;HG['tb1_32_3']=b02_lv1;
const b02_lv2=it=>{const m=String(it.q).match(/^Một kho có (\d+) (.+?)\. Lần đầu chuyển đi (\d+) (.+?), lần sau chuyển đi (\d+) (.+?)\. Hỏi kho còn lại bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const dv=m[2];return '@img:b01_tomtat:Kho có='+m[1]+' '+dv+'|Lần đầu chuyển đi='+m[3]+' '+dv+'|Lần sau chuyển đi='+m[5]+' '+dv+'|Kho còn lại=? '+dv.split(' ')[0]};
HG['tb1_31_4']=b02_lv2;HG['tb1_32_4']=b02_lv2;
HG['tb1_32_1']=it=>'';HG['c25']=it=>'';HG['ctkhongnho2']=it=>'';HG['vitri1']=it=>'';


/* ---- nhomb03.js ---- */
/* nhóm b03 — donvichuc2: khối đơn vị/chục/trăm/nghìn (b03_khoi); kg2: bao gạo, bao ngô (b03_vat bao) / tóm tắt (b01_tomtat); lit2: hai can dầu (b03_vat can); khanang2: hộp bi / đồng xu (b03_hop); lv2n: các nhóm bằng nhau (b03_nhom); dv2, n25, nc2b: đổi đơn vị / bảng nhân / dãy số thuần số → không hình */
HG['donvichuc2']=it=>{const m=String(it.q).match(/^(\d+) (đơn vị|chục|trăm|nghìn) bằng bao nhiêu/);if(!m)return '';const k={'đơn vị':'dv','chục':'chuc','trăm':'tram','nghìn':'nghin'}[m[2]];if(k==='nghin'&&m[1]!=='1')return '';if(k!=='nghin'&&m[1]!=='10')return '';return '@img:b03_khoi:'+k+':'+m[1]+':'+m[1]+' '+m[2]};
HG['kg2']=it=>{const q=String(it.q);let m=q.match(/^Một bao gạo nặng (\d+) kg, một bao ngô nặng (\d+) kg\./);if(m)return '@img:b03_vat:bao:Gạo='+m[1]+' kg,Ngô='+m[2]+' kg';
 m=q.match(/^Mẹ mua (\d+) kg gạo, đã nấu hết (\d+) kg\./);if(m)return '@img:b01_tomtat:Có='+m[1]+' kg gạo|Đã nấu hết='+m[2]+' kg|Còn lại=? kg';return ''};
HG['lit2']=it=>{const m=String(it.q).match(/^Can thứ nhất có (\d+) lít dầu, can thứ hai có (\d+) lít dầu\./);if(!m)return '';return '@img:b03_vat:can:Can 1='+m[1]+' l,Can 2='+m[2]+' l'};
HG['khanang2']=it=>{const q=String(it.q);if(/^Tung một đồng xu/.test(q))return '@img:b03_hop:xu';if(/^Trong hộp chỉ có bi đỏ\./.test(q))return '@img:b03_hop:do';if(/^Trong hộp chỉ có bi xanh\./.test(q))return '@img:b03_hop:xanh';return ''};
HG['lv2n']=it=>{const q=String(it.q);let m=q.match(/^Mỗi hộp có (\d+) cái bánh\. Hỏi (\d+) hộp/);if(m)return '@img:b03_nhom:banh:'+m[1]+':'+m[2];m=q.match(/^Mỗi bàn có (\d+) bạn ngồi\. Hỏi (\d+) bàn/);if(m)return '@img:b03_nhom:ban:'+m[1]+':'+m[2];return ''};
HG['dv2']=it=>'';HG['n25']=it=>'';HG['nc2b']=it=>'';


/* ---- nhomb04.js ---- */
/* nhóm b04 — nc2d: sơ đồ ô số nối mũi tên phép tính (tìm số); so3cs2: khối trăm–chục–đơn vị / bảng hàng có ô trống; tb2_19_3, tb2_19_4: tóm tắt bài toán có lời văn; tb2_19_1, tb2_20_1: phép tính thuần số → không hình; ngaythang2: hình lịch/tuần sẽ lộ đáp án → không hình; sbc2: hỏi tên gọi thành phần phép chia → không hình */
HG['nc2d']=it=>{const q=String(it.q);let m=q.match(/lấy số đó cộng với (\d+) rồi trừ đi (\d+) thì được (\d+)\.$/);if(m)return '@img:b04_may:?,+ '+m[1]+',− '+m[2]+','+m[3];
 m=q.match(/lấy số đó trừ đi (\d+) rồi cộng với (\d+) thì được (\d+)\.$/);if(m)return '@img:b04_may:?,− '+m[1]+',+ '+m[2]+','+m[3];
 m=q.match(/Lấy số đó cộng với (\d+), rồi cộng tiếp (\d+) thì được (\d+)\./);if(m)return '@img:b04_may:?,+ '+m[1]+',+ '+m[2]+','+m[3];
 m=q.match(/Lấy số đó trừ đi (\d+), rồi trừ tiếp (\d+) thì được (\d+)\./);if(m)return '@img:b04_may:?,− '+m[1]+',− '+m[2]+','+m[3];return ''};
HG['so3cs2']=it=>{const q=String(it.q);let m=q.match(/^Số gồm (\d) trăm (\d) chục (\d) đơn vị là số nào\?$/);if(m)return '@img:b04_tcd:'+m[1]+':'+m[2]+':'+m[3];
 m=q.match(/^Số (\d{3}) gồm mấy trăm, mấy chục, mấy đơn vị\?$/);if(m)return '@img:b04_hang:'+m[1];return ''};
const b04_lv1=it=>{const m=String(it.q).match(/^(.+?) có (\d+) (.+?), (.+?) có (\d+) (.+?)\. Hỏi cả hai bạn có bao nhiêu (.+?)\?$/);if(!m||m[3]!==m[6]||m[3]!==m[7])return '';const dv=m[3];return '@img:b01_tomtat:'+m[1]+' có='+m[2]+' '+dv+'|'+m[4]+' có='+m[5]+' '+dv+'|Cả hai bạn có=? '+dv};
HG['tb2_19_3']=b04_lv1;
const b04_lv2=it=>{const m=String(it.q).match(/^Thùng thứ nhất có (\d+) (.+?), thùng thứ hai có (\d+) (.+?)\. Người ta lấy ra (\d+) (.+?) từ thùng thứ nhất\. Hỏi lúc này cả hai thùng còn bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const dv=m[2];return '@img:b01_tomtat:Thùng thứ nhất='+m[1]+' '+dv+'|Thùng thứ hai='+m[3]+' '+dv+'|Lấy ra ở thùng thứ nhất='+m[5]+' '+dv+'|Cả hai thùng còn=? '+dv};
HG['tb2_19_4']=b04_lv2;
HG['tb2_19_1']=it=>'';HG['tb2_20_1']=it=>'';HG['ngaythang2']=it=>'';HG['sbc2']=it=>'';


/* ---- nhomb05.js ---- */
/* nhóm b05 — bài toán có lời văn lớp 2 (tb2_20_3/4, tb2_22_3/4, tb2_23_3/4): hình tóm tắt bài toán (b01_tomtat) như SGK lớp 2; tb2_22_1, tb2_23_1: phép tính thuần số (Kết quả của phép tính a − b) → không hình */
const b05_dv=s=>s.split(' ')[0];
HG['tb2_20_3']=it=>{const m=String(it.q).match(/^(.+?) có (\d+) (.+?), (.+?) có (\d+) (.+?)\. Hỏi cả hai bạn có bao nhiêu (.+?)\?$/);if(!m||m[3]!==m[6]||m[3]!==m[7])return '';const dv=m[3];return '@img:b01_tomtat:'+m[1]+' có='+m[2]+' '+dv+'|'+m[4]+' có='+m[5]+' '+dv+'|Cả hai bạn có=? '+b05_dv(dv)};
HG['tb2_20_4']=it=>{const m=String(it.q).match(/^Thùng thứ nhất có (\d+) (.+?), thùng thứ hai có (\d+) (.+?)\. Người ta lấy ra (\d+) (.+?) từ thùng thứ nhất\. Hỏi lúc này cả hai thùng còn bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const dv=m[2];return '@img:b01_tomtat:Thùng thứ nhất='+m[1]+' '+dv+'|Thùng thứ hai='+m[3]+' '+dv+'|Lấy ra ở thùng thứ nhất='+m[5]+' '+dv+'|Cả hai thùng còn=? '+b05_dv(dv)};
const b05_ban=it=>{const m=String(it.q).match(/^Một cửa hàng có (\d+) (.+?), đã bán (\d+) (.+?)\. Hỏi cửa hàng còn lại bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[5])return '';const dv=m[2];return '@img:b01_tomtat:Có='+m[1]+' '+dv+'|Đã bán='+m[3]+' '+dv+'|Còn lại=? '+b05_dv(dv)};
HG['tb2_22_3']=b05_ban;HG['tb2_23_3']=b05_ban;
const b05_kho=it=>{const m=String(it.q).match(/^Một kho có (\d+) (.+?)\. Lần đầu chuyển đi (\d+) (.+?), lần sau chuyển đi (\d+) (.+?)\. Hỏi kho còn lại bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const dv=m[2];return '@img:b01_tomtat:Kho có='+m[1]+' '+dv+'|Lần đầu chuyển đi='+m[3]+' '+dv+'|Lần sau chuyển đi='+m[5]+' '+dv+'|Còn lại=? '+b05_dv(dv)};
HG['tb2_22_4']=b05_kho;HG['tb2_23_4']=b05_kho;
HG['tb2_22_1']=it=>'';HG['tb2_23_1']=it=>'';


/* ---- nhomb06.js ---- */
/* nhóm b06 — bảng nhân 2, 5. tb2_39_3, tb2_40_3 (có lời văn) và tb2_39_4, tb2_40_4 (hai bước): hình các nhóm bằng nhau (b06_nhom) dựng từ số nhóm và số vật mỗi nhóm trong đề (không vẽ phần đem cho → không lộ đáp án). tb2_39_1, tb2_40_1 (tính nhẩm) và tb2_39_2, tb2_40_2 (số còn thiếu): phép tính thuần số → không hình */
const b06_CHUA={'hộp':'hop','hộp bút':'hopbut','thùng':'thung','túi':'tui','gói':'goi','rổ':'ro','giỏ':'gio','đĩa':'dia','khay':'khay','lọ':'lo','bó':'bo','chậu':'chau','luống':'luong','chồng':'chong'};
const b06_VAT={'cái bút':'but','cái kẹo':'keo','quyển vở':'vo','quả trứng':'trung','viên bi':'bi','quả cam':'cam','bông hoa':'hoa','cây con':'cay'};
const b06_img=(c,v,a,g)=>{const C=b06_CHUA[c],V=b06_VAT[v];a=+a;g=+g;return C&&V&&a>=1&&a<=5&&g>=1&&g<=10?`@img:b06_nhom:${C}:${V}:${a}:${g}`:''};
const b06_lv=it=>{const m=String(it.q).match(/^Mỗi (.+?) có (\d+) (.+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);return m&&m[1]===m[5]&&m[3]===m[6]?b06_img(m[1],m[3],m[2],m[4]):''};
const b06_hb=it=>{const m=String(it.q).match(/^\S+ có (\d+) (.+?), mỗi (.+?) có (\d+) (.+?)\. \S+ cho bạn \d+ (.+?)\. Hỏi/);return m&&m[2]===m[3]&&m[5]===m[6]?b06_img(m[2],m[5],m[4],m[1]):''};
HG['tb2_39_3']=b06_lv;
HG['tb2_40_3']=b06_lv;
HG['tb2_39_4']=b06_hb;
HG['tb2_40_4']=b06_hb;


/* ---- nhomb07.js ---- */
/* nhóm b07 — bảng chia 2, bảng chia 5 (lớp 2). Tính nhẩm, số còn thiếu: phép tính thuần số → không hình.
   Bài toán có lời văn / vận dụng hai bước: tranh chia đều (b07_chia) — tất cả đồ vật + các đồ chứa rỗng có "?" (không lộ đáp án). */
const b07_VAT={'quả cam':'cam','quyển vở':'sach','cái kẹo':'keo','bông hoa':'hoa','cây con':'cay','viên bi':'bi','quả trứng':'trung','cái bút':'but'};
const b07_lv=it=>{const q=String(it.q);let m=q.match(/^\S+ có (\d+) (.+?), chia đều vào (\d+) (.+?)\. Hỏi mỗi /);
 if(m&&b07_VAT[m[2]])return '@img:b07_chia:'+b07_VAT[m[2]]+':'+m[1]+':'+m[3]+':'+m[4];
 m=q.match(/^Có (\d+) (.+?) chia đều vào (\d+) (.+?)\. (.+?) lấy (\d+) (.+?)\. Hỏi /);
 if(m&&b07_VAT[m[2]]&&m[4]===m[7]&&+m[6]<+m[3])return '@img:b07_chia:'+b07_VAT[m[2]]+':'+m[1]+':'+m[3]+':'+m[4]+':'+m[6]+':'+m[5];return ''};
HG['tb2_43_1']=it=>'';HG['tb2_43_2']=it=>'';HG['tb2_44_1']=it=>'';HG['tb2_44_2']=it=>'';
HG['tb2_43_3']=b07_lv;HG['tb2_43_4']=b07_lv;HG['tb2_44_3']=b07_lv;HG['tb2_44_4']=b07_lv;


/* ---- nhomb08.js ---- */
/* nhóm b08 — cộng/trừ lớp 2. Đặt tính rồi tính: phép tính thuần số → không hình.
   Bài toán có lời văn / hai bước: sơ đồ đoạn thẳng (b08_sd), không ghi đáp án (ô "?"). */
const b08_t=(it,re,f)=>{const m=String(it.q).match(re);return m?f(m):''};
/* tổng hai bạn */
const b08_tong=it=>b08_t(it,/^(\S+) có (\d+) (.+?), (\S+) có (\d+) (.+?)\. Hỏi cả hai bạn có bao nhiêu (.+?)\?$/,m=>m[3]===m[6]?'@img:b08_sd:'+m[1]+'>'+m[2]+' '+m[3]+'>'+m[2]+'|'+m[4]+'>'+m[5]+' '+m[3]+'>'+m[5]+'|T=?':'');
HG['tb2_59_1']=it=>'';HG['tb2_5_1']=it=>'';HG['tb2_60_1']=it=>'';
HG['tb2_59_3']=b08_tong;HG['tb2_60_3']=b08_tong;
HG['tb2_5_3']=it=>b08_t(it,/^Một cửa hàng có (\d+) (.+?), đã bán (\d+) (.+?)\. Hỏi cửa hàng còn lại bao nhiêu/,m=>+m[3]<+m[1]?'@img:b08_sd:Có>'+m[1]+' '+m[2]+'>'+m[3]+'^Đã bán '+m[3]+'^1~'+(m[1]-m[3])+'^?':'');
HG['tb2_5_4']=it=>b08_t(it,/^Một kho có (\d+) (.+?)\. Lần đầu chuyển đi (\d+) .+?, lần sau chuyển đi (\d+) .+?\. Hỏi kho còn lại/,m=>{const r=m[1]-m[3]-m[4];return r>0?'@img:b08_sd:Kho>'+m[1]+' '+m[2]+'>'+m[3]+'^Lần đầu '+m[3]+'^1~'+m[4]+'^Lần sau '+m[4]+'^1~'+r+'^?':''});
HG['tb2_59_4']=it=>b08_t(it,/^Thùng thứ nhất có (\d+) (.+?), thùng thứ hai có (\d+) .+?\. Người ta lấy ra (\d+) .+? từ thùng thứ nhất\. Hỏi lúc này cả hai thùng còn/,m=>{const r=m[1]-m[4];return r>0?'@img:b08_sd:Thùng 1>'+m[1]+' '+m[2]+'>'+r+'~'+m[4]+'^Lấy ra '+m[4]+'^1|Thùng 2>'+m[3]+' '+m[2]+'>'+m[3]+'|T=Còn ?':''});


/* ---- nhomb09.js ---- */
/* nhóm b09 — cộng/trừ phạm vi 1000 (lớp 2). Bài toán có lời văn / vận dụng hai bước: hình tóm tắt bài toán (b01_tomtat) như SGK KNTT lớp 2, ô "?" ở câu hỏi (không lộ đáp án).
   tb2_61_1, tb2_62_1, tb2_69_1: phép tính thuần số (Kết quả của phép tính a − b) → không hình. */
const b09_dv=s=>s.split(' ')[0];
const b09_thung=it=>{const m=String(it.q).match(/^Thùng thứ nhất có (\d+) (.+?), thùng thứ hai có (\d+) (.+?)\. Người ta lấy ra (\d+) (.+?) từ thùng thứ nhất\. Hỏi lúc này cả hai thùng còn bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const dv=m[2];return '@img:b01_tomtat:Thùng thứ nhất='+m[1]+' '+dv+'|Thùng thứ hai='+m[3]+' '+dv+'|Lấy ra ở thùng thứ nhất='+m[5]+' '+dv+'|Cả hai thùng còn=? '+b09_dv(dv)};
const b09_ban=it=>{const m=String(it.q).match(/^Một cửa hàng có (\d+) (.+?), đã bán (\d+) (.+?)\. Hỏi cửa hàng còn lại bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[5])return '';const dv=m[2];return '@img:b01_tomtat:Có='+m[1]+' '+dv+'|Đã bán='+m[3]+' '+dv+'|Còn lại=? '+b09_dv(dv)};
const b09_kho=it=>{const m=String(it.q).match(/^Một kho có (\d+) (.+?)\. Lần đầu chuyển đi (\d+) (.+?), lần sau chuyển đi (\d+) (.+?)\. Hỏi kho còn lại bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const dv=m[2];return '@img:b01_tomtat:Kho có='+m[1]+' '+dv+'|Lần đầu chuyển đi='+m[3]+' '+dv+'|Lần sau chuyển đi='+m[5]+' '+dv+'|Kho còn lại=? '+b09_dv(dv)};
HG['tb2_60_4']=b09_thung;
HG['tb2_61_3']=b09_ban;HG['tb2_62_3']=b09_ban;
HG['tb2_61_4']=b09_kho;HG['tb2_62_4']=b09_kho;
HG['tb2_61_1']=it=>'';HG['tb2_62_1']=it=>'';HG['tb2_69_1']=it=>'';


/* ---- nhomb10.js ---- */
/* nhóm b10 — ôn tập cộng/trừ (lớp 2). Bài toán có lời văn / hai bước / thêm-bớt: hình tóm tắt bài toán (b01_tomtat) như SGK KNTT lớp 2, ô "?" ở câu hỏi (không lộ đáp án).
   tb2_70_1: phép tính thuần số → không hình. thanhphan2, thuaso2: câu gọi tên thành phần phép tính (lí thuyết, phép tính đã ghi trong đề) → không hình. */
const b10_dv=s=>s.split(' ')[0];
const b10_ban=it=>{const m=String(it.q).match(/^Một cửa hàng có (\d+) (.+?), đã bán (\d+) (.+?)\. Hỏi cửa hàng còn lại bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[5])return '';const dv=m[2];return '@img:b01_tomtat:Có='+m[1]+' '+dv+'|Đã bán='+m[3]+' '+dv+'|Còn lại=? '+b10_dv(dv)};
const b10_kho=it=>{const m=String(it.q).match(/^Một kho có (\d+) (.+?)\. Lần đầu chuyển đi (\d+) (.+?), lần sau chuyển đi (\d+) (.+?)\. Hỏi kho còn lại bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const dv=m[2];return '@img:b01_tomtat:Kho có='+m[1]+' '+dv+'|Lần đầu chuyển đi='+m[3]+' '+dv+'|Lần sau chuyển đi='+m[5]+' '+dv+'|Kho còn lại=? '+b10_dv(dv)};
const b10_tb=it=>{const q=String(it.q);let m=q.match(/^Trên đĩa có (\d+) (.+?), mẹ đặt thêm (\d+) (.+?)\. Hỏi trên đĩa có tất cả bao nhiêu (.+?)\?$/);if(m&&m[2]===m[4]&&m[2]===m[5])return '@img:b01_tomtat:Có='+m[1]+' '+m[2]+'|Đặt thêm='+m[3]+' '+m[2]+'|Có tất cả=? '+m[2];
 m=q.match(/^Có (\d+) (.+?), đã lấy đi (\d+) (.+?)\. Hỏi còn lại bao nhiêu (.+?)\?$/);if(m&&m[2]===m[4]&&m[2]===m[5])return '@img:b01_tomtat:Có='+m[1]+' '+m[2]+'|Lấy đi='+m[3]+' '+m[2]+'|Còn lại=? '+m[2];return ''};
HG['tb2_69_3']=b10_ban;HG['tb2_70_3']=b10_ban;
HG['tb2_69_4']=b10_kho;HG['tb2_70_4']=b10_kho;
HG['thembot2']=b10_tb;
HG['tb2_70_1']=it=>'';HG['thanhphan2']=it=>'';HG['thuaso2']=it=>'';


/* ---- nhomb11.js ---- */
/* nhóm b11 — lớp 2–3: tiền, số tròn chục, bảng số liệu, gam, gấp/giảm.
   c1, c100k: phép tính thuần số (đặt tính) → không hình. gapmaylan3: "a gấp mấy lần b" thuần số, vẽ sơ đồ k phần sẽ lộ đáp án → không hình.
   trontram2: câu so sánh hai số tròn trăm thuần số → không hình; câu tròn chục liền sau → tia số vạch chục, ô '?'.
   gam3: "1 kg = ? g" là kiến thức (lí thuyết) → không hình; bài cộng khối lượng → tóm tắt. */
const b11_n=s=>+String(s).replace(/\D/g,'');
HG['tien2']=it=>{const q=String(it.q);let m=q.match(/^Mua một quyển vở hết ([\d ]+) đồng và một cái bút chì hết ([\d ]+) đồng\./);if(m)return '@img:tien:'+b11_n(m[1])+','+b11_n(m[2]);
 m=q.match(/^Có tờ ([\d ]+) đồng, mua một cái tẩy hết ([\d ]+) đồng\./);if(m)return '@img:tien:'+b11_n(m[1]);
 m=q.match(/^Mẹ đưa cho em (\d+) tờ ([\d ]+) đồng\./);if(m){const k=+m[1],v=b11_n(m[2]);if(k<1||k>10)return '';return '@img:tien:'+Array(k).fill(v).join(',')}return ''};
HG['trontram2']=it=>{const m=String(it.q).match(/^Số tròn chục liền sau (\d+) là số nào\?$/);if(!m)return '';const n=+m[1];const a=[];for(let x=Math.max(0,n-30);x<=n;x+=10)a.push(x);a.push('?');return '@img:b00_tiaso:'+a.join(',')};
HG['bangsl3']=it=>{const m=String(it.q).match(/^Số cây mỗi tổ trồng: Tổ 1: (\d+); Tổ 2: (\d+); Tổ 3: (\d+); Tổ 4: (\d+)\./);if(!m)return '';return '@img:bang:Tổ;Tổ 1;Tổ 2;Tổ 3;Tổ 4|Số cây;'+[m[1],m[2],m[3],m[4]].join(';')};
HG['gam3']=it=>{const m=String(it.q).match(/^Một gói bánh nặng (\d+) g, một gói kẹo nặng (\d+) g\./);if(!m)return '';return '@img:b01_tomtat:Gói bánh='+m[1]+' g|Gói kẹo='+m[2]+' g|Cả hai=? g'};
HG['gap']=it=>{const q=String(it.q);let m=q.match(/^Gấp (\d+) lên (\d+) lần/);if(m)return '@img:sodo:Số đã cho=1:'+m[1]+';Gấp '+m[2]+' lần='+m[2]+':?';
 m=q.match(/^Giảm (\d+) đi (\d+) lần/);if(m)return '@img:sodo:Số đã cho='+m[2]+':'+m[1]+';Giảm '+m[2]+' lần=1:?';return ''};
HG['c1']=it=>'';HG['c100k']=it=>'';HG['gapmaylan3']=it=>'';


/* ---- nhomb12.js ---- */
/* nhóm b12 — lớp 3: khả năng, La Mã, làm tròn, toán hai bước, ml, mm, nhân.
   lama3, lamtron3, lamtron1000_3, mm3, n1: câu thuần số / đổi đơn vị / đặt tính → không hình.
   ml3: "1 lít = ? ml" là kiến thức (hình bình chia 1 l sẽ lộ đáp án) → không hình; bài rót thêm → tóm tắt.
   lv3: nhiều hơn / bớt / chia → tóm tắt; dây cắt đều và gấp lần → sơ đồ đoạn thẳng. */
const b12_n=s=>+String(s).replace(/\D/g,'');
HG['khanang3']=it=>{const q=String(it.q);if(/^Trong hộp chỉ có bi đỏ\./.test(q))return '@img:b03_hop:do';if(/^Trong hộp chỉ có bóng xanh\./.test(q))return '@img:b03_hop:xanh';if(/^Tung một đồng xu/.test(q))return '@img:b03_hop:xu';return ''};
HG['lv3']=it=>{const q=String(it.q);let m;
 if(m=q.match(/^(.+) có (\d+) hộp bút chì, mỗi hộp có (\d+) cái\. \1 cho bạn (\d+) cái\./))return '@img:b01_tomtat:Có='+m[2]+' hộp, mỗi hộp '+m[3]+' cái|Cho bạn='+m[4]+' cái|Còn lại=? cái';
 if(m=q.match(/^Một cửa hàng có (\d+) thùng táo, mỗi thùng có (\d+) quả\. Cửa hàng đã bán (\d+) thùng\./))return '@img:b01_tomtat:Có='+m[1]+' thùng, mỗi thùng '+m[2]+' quả|Đã bán='+m[3]+' thùng|Còn lại=? quả';
 if(m=q.match(/^Lớp 3A có (\d+) bạn nam, số bạn nữ nhiều hơn số bạn nam (\d+) bạn\./))return '@img:b01_tomtat:Nam='+m[1]+' bạn|Nữ=nhiều hơn nam '+m[2]+' bạn|Cả lớp=? bạn';
 if(m=q.match(/^Một sợi dây dài (\d+) m được cắt thành (\d+) đoạn bằng nhau\. Hỏi (\d+) đoạn/)){const b=+m[2],c=+m[3];if(b<2||b>20||c<1||c>=b)return '';return '@img:sodo:Sợi dây='+b+':'+m[1]+' m;'+c+' đoạn='+c+':?'}
 if(m=q.match(/^Bao gạo thứ nhất cân nặng (\d+) kg, bao gạo thứ hai cân nặng gấp (\d+) lần/)){const g=+m[2];if(g<2||g>10)return '';return '@img:sodo:Bao thứ nhất=1:'+m[1]+' kg;Bao thứ hai='+g+':;tong=?'}
 if(m=q.match(/^(.+) có (\d+) viên bi, mẹ cho thêm (\d+) viên bi\. \1 chia đều số bi cho (\d+) bạn\./))return '@img:b01_tomtat:Có='+m[2]+' viên bi|Mẹ cho thêm='+m[3]+' viên bi|Chia đều cho='+m[4]+' bạn|Mỗi bạn=? viên bi';
 return ''};
HG['ml3']=it=>{const m=String(it.q).match(/^Một cốc có (\d+) ml nước, rót thêm (\d+) ml\./);if(!m)return '';return '@img:b01_tomtat:Trong cốc có='+m[1]+' ml|Rót thêm='+m[2]+' ml|Có tất cả=? ml'};
HG['lama3']=it=>'';HG['lamtron3']=it=>'';HG['lamtron1000_3']=it=>'';HG['mm3']=it=>'';HG['n1']=it=>'';


/* ---- nhomb13.js ---- */
/* nhóm b13 — lớp 3. nc3d (bài toán về tuổi, gấp lần): sơ đồ đoạn thẳng (sodo) tuổi con/cháu 1 phần, người lớn g phần, hiệu nếu đề cho; không ghi đáp án.
   so4cs3: "Số gồm … nghìn … trăm …" → thẻ 1000/100/10/1 theo hàng (b13_the); "Số liền sau" → tia số (b00_tiaso) ô "?" sau số đã cho. so5cs3: "Số liền sau" → tia số; "gồm mấy chục nghìn" → không hình (bảng hàng sẽ lộ chữ số đáp án).
   tb3_10_3: nhân → các nhóm bằng nhau (b13_nhom); chia đều → tất cả vật + các đồ chứa rỗng "?" (b13_chia).
   nb, tb3_10_1, tb3_10_2: phép tính thuần số → không hình. nhietdo3: câu kiến thức ghi nhớ (đơn vị, nhiệt độ nước đá tan, thân nhiệt) → không hình (nhiệt kế sẽ lộ đáp án). */
const b13_VAT={'quyển vở':'sach','cái bút':'but','quả cam':'cam','bông hoa':'hoa','viên bi':'bi','cái kẹo':'keo','quả trứng':'trung','cây con':'cay'};
const b13_ts=(n,f)=>{if(!(n>=2))return '';return '@img:b00_tiaso:'+[n-2,n-1,n].map(f).join(',')+',?'};
const b13_f5=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
HG['nb']=it=>'';HG['tb3_10_1']=it=>'';HG['tb3_10_2']=it=>'';HG['nhietdo3']=it=>'';
HG['nc3d']=it=>{const q=String(it.q);let m=q.match(/^Năm nay con (\d+) tuổi, tuổi bố gấp (\d+) lần tuổi con\./);if(m)return '@img:sodo:Tuổi con=1:'+m[1]+' tuổi;Tuổi bố='+m[2];
 m=q.match(/^Mẹ hơn (\S+) (\d+) tuổi\. Năm nay tuổi mẹ gấp (\d+) lần tuổi \1\./);if(m)return '@img:sodo:Tuổi '+m[1]+'=1:?;Tuổi mẹ='+m[3]+';Hiệu='+m[2]+' tuổi';
 m=q.match(/^Năm nay (\S+) (\d+) tuổi, tuổi ông gấp (\d+) lần tuổi \1\./);if(m)return '@img:sodo:Tuổi '+m[1]+'=1:'+m[2]+' tuổi;Tuổi ông='+m[3];return ''};
HG['so4cs3']=it=>{const q=String(it.q);let m=q.match(/^Số gồm (\d) nghìn (\d) trăm (\d) chục (\d) đơn vị/);if(m)return '@img:b13_the:'+m.slice(1,5).join(':');
 m=q.match(/^Số liền sau của (\d+) là/);if(m)return b13_ts(+m[1],String);return ''};
HG['so5cs3']=it=>{const m=String(it.q).match(/^Số liền sau của ([\d ]+) là/);if(m)return b13_ts(+m[1].replace(/ /g,''),b13_f5);return ''};
HG['tb3_10_3']=it=>{const q=String(it.q);let m=q.match(/^Mỗi (.+?) có (\d+) (.+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);
 if(m&&m[1]===m[5]&&m[3]===m[6]&&b13_VAT[m[3]])return '@img:b13_nhom:'+b13_VAT[m[3]]+':'+m[2]+':'+m[4]+':'+m[1];
 m=q.match(/^\S+ có (\d+) (.+?), chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(m&&m[4]===m[5]&&m[2]===m[6]&&b13_VAT[m[2]])return '@img:b13_chia:'+b13_VAT[m[2]]+':'+m[1]+':'+m[3]+':'+m[4];return ''};


/* ---- nhomb14.js ---- */
/* nhóm b14 — bảng nhân/chia 7, 8, 9 (lớp 3). Tính nhẩm (tb3_11_1, tb3_12_1) và số còn thiếu / điền dấu (tb3_11_2, tb3_12_2): phép tính thuần số → không hình.
   Bài toán có lời văn (tb3_11_3, tb3_12_3) và vận dụng hai bước (tb3_10_4, tb3_11_4): hình tóm tắt bài toán (b01_tomtat) như SGK KNTT lớp 3, ô "?" ở câu hỏi (không lộ đáp án).
   Không vẽ tranh nhóm đồ vật vì tới 10 nhóm × 9 vật (≤ 90 vật) quá rối với lớp 3 và đếm được ra đáp án. */
const b14_dv=s=>String(s).split(' ')[0];
const b14_lv=it=>{const q=String(it.q);let m=q.match(/^Mỗi (.+?) có (\d+) (.+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);
 if(m&&m[1]===m[5]&&m[3]===m[6]&&+m[4]>1)return '@img:b01_tomtat:1 '+m[1]+'='+m[2]+' '+m[3]+'|'+m[4]+' '+m[1]+'=? '+b14_dv(m[3]);
 m=q.match(/^\S+ có (\d+) (.+?), chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(m&&m[4]===m[5]&&m[2]===m[6])return '@img:b01_tomtat:'+m[3]+' '+m[4]+'='+m[1]+' '+m[2]+'|1 '+m[4]+'=? '+b14_dv(m[2]);return ''};
const b14_hb=it=>{const m=String(it.q).match(/^(\S+) có (\d+) (.+?), mỗi (.+?) có (\d+) (.+?)\. \1 cho bạn (\d+) (.+?)\. Hỏi \1 còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[4]||m[6]!==m[8]||m[6]!==m[9])return '';return '@img:b01_tomtat:Có='+m[2]+' '+m[3]+', mỗi '+m[3]+' '+m[5]+' '+m[6]+'|Cho bạn='+m[7]+' '+m[6]+'|Còn lại=? '+b14_dv(m[6])};
HG['tb3_10_4']=b14_hb;HG['tb3_11_4']=b14_hb;
HG['tb3_11_3']=b14_lv;HG['tb3_12_3']=b14_lv;
HG['tb3_11_1']=it=>'';HG['tb3_11_2']=it=>'';HG['tb3_12_1']=it=>'';HG['tb3_12_2']=it=>'';


/* ---- nhomb15.js ---- */
/* nhóm b15 — lớp 3: bảng nhân/chia 9, nhân/chia số có hai chữ số với số có một chữ số, ôn cộng trừ trong phạm vi 1 000.
   tb3_2_1, tb3_23_1, tb3_26_1 (đặt tính rồi tính): phép tính thuần số → không hình.
   tb3_23_3, tb3_26_3 (có lời văn) và tb3_12_4, tb3_23_4 (hai bước): hình tóm tắt bài toán (b01_tomtat) như SGK KNTT lớp 3, ô "?" ở câu hỏi (không lộ đáp án);
   không vẽ tranh đồ vật vì số vật tới vài trăm.
   tb3_26_4 (chia đều rồi lấy ra một số phần): sơ đồ đoạn thẳng (sodo) chia số phần bằng nhau, ghi tổng đề cho, phần lấy ra ghi "?". */
const b15_dv=s=>String(s).split(' ')[0];
HG['tb3_2_1']=it=>'';HG['tb3_23_1']=it=>'';HG['tb3_26_1']=it=>'';
const b15_nhan=it=>{const m=String(it.q).match(/^Mỗi (.+?) có (\d+) (.+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);
 if(m&&m[1]===m[5]&&m[3]===m[6]&&+m[4]>1)return '@img:b01_tomtat:1 '+m[1]+'='+m[2]+' '+m[3]+'|'+m[4]+' '+m[1]+'=? '+b15_dv(m[3]);return ''};
HG['tb3_23_3']=b15_nhan;
HG['tb3_26_3']=it=>{const m=String(it.q).match(/^Có (\d+) (.+?) chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(m&&m[4]===m[5]&&m[2]===m[6])return '@img:b01_tomtat:'+m[3]+' '+m[4]+'='+m[1]+' '+m[2]+'|1 '+m[4]+'=? '+b15_dv(m[2]);return ''};
HG['tb3_12_4']=it=>{const m=String(it.q).match(/^(\S+) có (\d+) (.+?), mỗi (.+?) có (\d+) (.+?)\. \1 cho bạn (\d+) (.+?)\. Hỏi \1 còn lại bao nhiêu (.+?)\?$/);
 if(!m||!m[3].startsWith(m[4])||m[6]!==m[8]||m[6]!==m[9])return '';return '@img:b01_tomtat:Có='+m[2]+' '+m[3]+', mỗi '+m[4]+' '+m[5]+' '+m[6]+'|Cho bạn='+m[7]+' '+m[6]+'|Còn lại=? '+b15_dv(m[6])};
HG['tb3_23_4']=it=>{const m=String(it.q).match(/^Một kho có (\d+) lô hàng, mỗi lô có (\d+) (.+?)\. Người ta đã chuyển đi (\d+) (.+?)\. Hỏi trong kho còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[5]||m[3]!==m[6])return '';return '@img:b01_tomtat:Có='+m[1]+' lô, mỗi lô '+m[2]+' '+m[3]+'|Chuyển đi='+m[4]+' '+m[3]+'|Còn lại=? '+b15_dv(m[3])};
HG['tb3_26_4']=it=>{const m=String(it.q).match(/^(\S+) có (\d+) (.+?), chia đều vào (\d+) (.+?)\. \1 lấy ra (\d+) (.+?) để tặng bạn\. Hỏi \1 đã tặng bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[8]||m[5]!==m[7])return '';const n=+m[4],k=+m[6];if(n<2||n>20||k<1||k>=n)return '';
 return '@img:sodo:Có='+n+':'+m[2]+' '+m[3]+';Tặng bạn='+k+':?'};


/* ---- nhomb16.js ---- */
/* nhóm b16 — lớp 3: cộng trừ trong phạm vi 1 000, nhân/chia số có ba chữ số với số có một chữ số.
   tb3_36_1, tb3_37_1: phép tính thuần số (đặt tính rồi tính) → không hình.
   tb3_2_3, tb3_2_4, tb3_36_4: bài có/bán/chuyển đi → khung Tóm tắt (b01_tomtat), ô "?" cho số cần tìm.
   tb3_36_3 (gấp lên nhiều lần), tb3_37_3 (chia đều), tb3_37_4 (chia đều rồi lấy vài phần): sơ đồ đoạn thẳng (sodo), không ghi đáp án. */
const b16_dv=s=>String(s).trim();
HG['tb3_36_1']=it=>'';HG['tb3_37_1']=it=>'';
HG['tb3_2_3']=it=>{const m=String(it.q).match(/^Một cửa hàng có ([\d ]+) (.+?), đã bán ([\d ]+) (.+?)\. Hỏi cửa hàng còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[2]!==m[4]||m[2]!==m[5])return '';return '@img:b01_tomtat:Có='+b16_dv(m[1])+' '+m[2]+'|Đã bán='+b16_dv(m[3])+' '+m[2]+'|Còn lại=? '+m[2]};
HG['tb3_2_4']=it=>{const m=String(it.q).match(/^Một kho có ([\d ]+) (.+?)\. Lần đầu chuyển đi ([\d ]+) (.+?), lần sau chuyển đi ([\d ]+) (.+?)\. Hỏi kho còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const v=m[2];return '@img:b01_tomtat:Kho có='+b16_dv(m[1])+' '+v+'|Lần đầu chuyển đi='+b16_dv(m[3])+' '+v+'|Lần sau chuyển đi='+b16_dv(m[5])+' '+v+'|Còn lại=? '+v};
HG['tb3_36_4']=it=>{const m=String(it.q).match(/^Một kho có (\d+) lô hàng, mỗi lô có ([\d ]+) (.+?)\. Người ta đã chuyển đi ([\d ]+) (.+?)\. Hỏi trong kho còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[5]||m[3]!==m[6])return '';const v=m[3];return '@img:b01_tomtat:Kho có='+m[1]+' lô, mỗi lô '+b16_dv(m[2])+' '+v+'|Đã chuyển đi='+b16_dv(m[4])+' '+v+'|Còn lại=? '+v};
HG['tb3_36_3']=it=>{const m=String(it.q).match(/^Mỗi (.+?) có ([\d ]+) (.+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);
 if(!m||m[1]!==m[5]||m[3]!==m[6])return '';const k=+m[4];if(k<2||k>10||m[1].length>10)return '';
 return '@img:sodo:1 '+m[1]+'=1:'+b16_dv(m[2])+' '+m[3].split(' ')[0]+';'+k+' '+m[1]+'='+k+':?'};
HG['tb3_37_3']=it=>{const m=String(it.q).match(/^Có ([\d ]+) (.+?) chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(!m||m[4]!==m[5]||m[2]!==m[6])return '';const k=+m[3];if(k<2||k>10||m[4].length>10)return '';
 return '@img:sodo:'+k+' '+m[4]+'='+k+':'+b16_dv(m[1])+' '+m[2].split(' ')[0]+';1 '+m[4]+'=1:?'};
HG['tb3_37_4']=it=>{const m=String(it.q).match(/^(\S+) có ([\d ]+) (.+?), chia đều vào (\d+) túi\. \1 lấy ra (\d+) túi để tặng bạn\./);
 if(!m)return '';const k=+m[4],c=+m[5];if(k<2||k>10||c<1||c>=k)return '';
 return '@img:sodo:'+k+' túi='+k+':'+b16_dv(m[2])+' '+m[3].split(' ')[0]+';Tặng '+c+' túi='+c+':?'};


/* ---- nhomb17.js ---- */
/* nhóm b17 — tb3_4_3: nhân → các nhóm vật bằng nhau (b17_nhom), chia → vật + hộp rỗng (b17_chia); tb3_4_4, tb3_54_3, tb3_54_4: tóm tắt (b01_tomtat); tb3_4_1, tb3_4_2, tb3_54_1, tb3_55_1: phép tính thuần số → không hình */
const b17_K=v=>{v=String(v);const M=[[/^viên bi/,'bong'],[/^quả cam/,'cam'],[/^cái bút/,'but'],[/^quyển (vở|sách)/,'sach'],[/^cái kẹo/,'keo'],[/^quả trứng/,'trung'],[/^bông hoa/,'hoa'],[/^cây con/,'la'],[/^quả táo/,'tao'],[/^con cá/,'ca'],[/^ngôi sao/,'sao'],[/^quả chuối/,'chuoi'],[/^quả bóng/,'bong']];for(const [r,k] of M)if(r.test(v))return k;return ''};
HG['tb3_4_3']=it=>{const q=String(it.q);let m=q.match(/^Mỗi (.+?) có (\d+) (.+?)\. Hỏi (\d+) \1 như thế có tất cả bao nhiêu (.+?)\?$/);
 if(m&&m[3]===m[5]){const k=b17_K(m[3]);if(!k||+m[2]>10||+m[4]>10)return '';return '@img:b17_nhom:'+k+':'+m[2]+':'+m[4]}
 m=q.match(/^\S+ có (\d+) (.+?), chia đều vào (\d+) (.+?)\. Hỏi mỗi \4 có bao nhiêu (.+?)\?$/);
 if(m&&m[2]===m[5]){const k=b17_K(m[2]);if(!k||+m[1]>50||+m[3]>10)return '';return '@img:b17_chia:'+k+':'+m[1]+':'+m[3]}return ''};
HG['tb3_4_4']=it=>{const m=String(it.q).match(/^(\S+) có (\d+) (.+?), mỗi \3 có (\d+) (.+?)\. \1 cho bạn (\d+) (.+?)\. Hỏi \1 còn lại bao nhiêu (.+?)\?$/);if(!m||m[5]!==m[7]||m[5]!==m[8])return '';const dv=m[5];
 return '@img:b01_tomtat:'+m[1]+' có='+m[2]+' '+m[3]+', mỗi '+m[3]+' '+m[4]+' '+dv+'|Cho bạn='+m[6]+' '+dv+'|Còn lại=? '+dv.split(' ')[0]};
HG['tb3_54_3']=it=>{const m=String(it.q).match(/^(.+?) có ([\d ]+?) (\D+?), (.+?) có ([\d ]+?) (\D+?)\. Hỏi cả hai bạn có bao nhiêu (.+?)\?$/);if(!m||m[3]!==m[6]||m[3]!==m[7])return '';const dv=m[3];return '@img:b01_tomtat:'+m[1]+' có='+m[2]+' '+dv+'|'+m[4]+' có='+m[5]+' '+dv+'|Cả hai bạn có=? '+dv.split(' ')[0]};
HG['tb3_54_4']=it=>{const m=String(it.q).match(/^Thùng thứ nhất có ([\d ]+?) (\D+?), thùng thứ hai có ([\d ]+?) (\D+?)\. Người ta lấy ra ([\d ]+?) (\D+?) từ thùng thứ nhất\. Hỏi lúc này cả hai thùng còn bao nhiêu (.+?)\?$/);if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const dv=m[2];return '@img:b01_tomtat:Thùng thứ nhất='+m[1]+' '+dv+'|Thùng thứ hai='+m[3]+' '+dv+'|Lấy ra ở thùng thứ nhất='+m[5]+' '+dv+'|Cả hai thùng còn=? '+dv.split(' ')[0]};
HG['tb3_4_1']=it=>'';HG['tb3_4_2']=it=>'';HG['tb3_54_1']=it=>'';HG['tb3_55_1']=it=>'';


/* ---- nhomb18.js ---- */
/* nhóm b18 — lớp 3: cộng/trừ/nhân/chia trong phạm vi 10 000 (số có bốn chữ số).
   tb3_56_1, tb3_57_1 (đặt tính rồi tính): phép tính thuần số → không hình.
   tb3_55_3, tb3_55_4, tb3_56_4: bài có/bán/chuyển đi → khung Tóm tắt (b01_tomtat) như SGK KNTT lớp 3, ô "?" cho số cần tìm.
   tb3_56_3 (gấp: mỗi … có, k … như thế), tb3_57_3 (chia đều), tb3_57_4 (chia đều rồi lấy vài phần): sơ đồ đoạn thẳng (sodo), không ghi đáp án. */
const b18_s=s=>String(s).trim();
HG['tb3_56_1']=it=>'';HG['tb3_57_1']=it=>'';
HG['tb3_55_3']=it=>{const m=String(it.q).match(/^Một cửa hàng có ([\d ]+) (.+?), đã bán ([\d ]+) (.+?)\. Hỏi cửa hàng còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[2]!==m[4]||m[2]!==m[5])return '';return '@img:b01_tomtat:Có='+b18_s(m[1])+' '+m[2]+'|Đã bán='+b18_s(m[3])+' '+m[2]+'|Còn lại=? '+m[2]};
HG['tb3_55_4']=it=>{const m=String(it.q).match(/^Một kho có ([\d ]+) (.+?)\. Lần đầu chuyển đi ([\d ]+) (.+?), lần sau chuyển đi ([\d ]+) (.+?)\. Hỏi kho còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const v=m[2];return '@img:b01_tomtat:Kho có='+b18_s(m[1])+' '+v+'|Lần đầu chuyển đi='+b18_s(m[3])+' '+v+'|Lần sau chuyển đi='+b18_s(m[5])+' '+v+'|Còn lại=? '+v};
HG['tb3_56_4']=it=>{const m=String(it.q).match(/^Một kho có (\d+) lô hàng, mỗi lô có ([\d ]+) (.+?)\. Người ta đã chuyển đi ([\d ]+) (.+?)\. Hỏi trong kho còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[5]||m[3]!==m[6])return '';const v=m[3];return '@img:b01_tomtat:Kho có='+m[1]+' lô, mỗi lô '+b18_s(m[2])+' '+v+'|Đã chuyển đi='+b18_s(m[4])+' '+v+'|Còn lại=? '+v};
HG['tb3_56_3']=it=>{const m=String(it.q).match(/^Mỗi (.+?) có ([\d ]+) (.+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);
 if(!m||m[1]!==m[5]||m[3]!==m[6])return '';const k=+m[4];if(k<2||k>10||m[1].length>10)return '';
 return '@img:sodo:1 '+m[1]+'=1:'+b18_s(m[2])+' '+m[3]+';'+k+' '+m[1]+'='+k+':?'};
HG['tb3_57_3']=it=>{const m=String(it.q).match(/^Có ([\d ]+) (.+?) chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(!m||m[4]!==m[5]||m[2]!==m[6])return '';const k=+m[3];if(k<2||k>10||m[4].length>10)return '';
 return '@img:sodo:'+k+' '+m[4]+'='+k+':'+b18_s(m[1])+' '+m[2]+';1 '+m[4]+'=1:?'};
HG['tb3_57_4']=it=>{const m=String(it.q).match(/^(\S+) có ([\d ]+) (.+?), chia đều vào (\d+) (.+?)\. \1 lấy ra (\d+) (.+?) để tặng bạn\. Hỏi \1 đã tặng bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[8]||m[5]!==m[7])return '';const k=+m[4],c=+m[6];if(k<2||k>10||c<1||c>=k)return '';
 return '@img:sodo:'+k+' '+m[5]+'='+k+':'+b18_s(m[2])+' '+m[3]+';Tặng '+c+' '+m[5]+'='+c+':?'};


/* ---- nhomb19.js ---- */
/* nhóm b19 — lớp 3: bảng nhân/chia 3; cộng/trừ trong phạm vi 100 000.
   tb3_5_1, tb3_5_2, tb3_63_1, tb3_64_1: phép tính thuần số (tính nhẩm, số còn thiếu, đặt tính) → không hình.
   tb3_5_3: gấp (mỗi … có 3, k … như thế) / chia đều → sơ đồ đoạn thẳng (sodo) như SGK KNTT, ô "?" cho số cần tìm.
   tb3_5_4, tb3_63_3, tb3_63_4: khung Tóm tắt (b01_tomtat), ô "?" cho số cần tìm, không ghi đáp án. */
const b19_s=s=>String(s).trim();
const b19_dv=v=>{v=String(v).trim();return v.length<=12?v:v.split(' ')[0]};
HG['tb3_5_1']=it=>'';HG['tb3_5_2']=it=>'';HG['tb3_63_1']=it=>'';HG['tb3_64_1']=it=>'';
HG['tb3_5_3']=it=>{const q=String(it.q);let m=q.match(/^Mỗi (.+?) có (\d+) (.+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);
 if(m){if(m[1]!==m[5]||m[3]!==m[6])return '';const k=+m[4];if(k<1||k>10||m[1].length>10)return '';
  return '@img:sodo:'+(k===1?'Mỗi ':'1 ')+m[1]+'=1:'+m[2]+' '+b19_dv(m[3])+';'+k+' '+m[1]+'='+k+':?'}
 m=q.match(/^(\S+) có (\d+) (.+?), chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(m){if(m[5]!==m[6]||m[3]!==m[7])return '';const k=+m[4];if(k<2||k>10||m[5].length>10)return '';
  return '@img:sodo:'+k+' '+m[5]+'='+k+':'+m[2]+' '+b19_dv(m[3])+';1 '+m[5]+'=1:?'}
 return ''};
HG['tb3_5_4']=it=>{const m=String(it.q).match(/^(\S+) có (\d+) (.+?), mỗi (.+?) có (\d+) (.+?)\. \1 cho bạn (\d+) (.+?)\. Hỏi \1 còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[4]||m[6]!==m[8]||m[6]!==m[9])return '';const v=m[6];
 return '@img:b01_tomtat:Có='+m[2]+' '+m[3]+', mỗi '+m[3]+' '+m[5]+' '+v+'|Cho bạn='+m[7]+' '+v+'|Còn lại=? '+v};
HG['tb3_63_3']=it=>{const m=String(it.q).match(/^(\S+) có ([\d ]+?) (\D+?), (\S+) có ([\d ]+?) (\D+?)\. Hỏi cả hai bạn có bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[6]||m[3]!==m[7])return '';const v=m[3];
 return '@img:b01_tomtat:'+m[1]+'='+b19_s(m[2])+' '+v+'|'+m[4]+'='+b19_s(m[5])+' '+v+'|Cả hai bạn=? '+v};
HG['tb3_63_4']=it=>{const m=String(it.q).match(/^Thùng thứ nhất có ([\d ]+?) (\D+?), thùng thứ hai có ([\d ]+?) (\D+?)\. Người ta lấy ra ([\d ]+?) (\D+?) từ thùng thứ nhất\. Hỏi lúc này cả hai thùng còn bao nhiêu (.+?)\?$/);
 if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const v=m[2];
 return '@img:b01_tomtat:Thùng thứ nhất='+b19_s(m[1])+' '+v+'|Thùng thứ hai='+b19_s(m[3])+' '+v+'|Lấy ra ở thùng thứ nhất='+b19_s(m[5])+' '+v+'|Cả hai thùng còn=? '+v};


/* ---- nhomb20.js ---- */
/* nhóm b20 — lớp 3: bảng nhân/chia 4; trừ trong phạm vi 100 000; nhân số có năm chữ số với số có một chữ số.
   tb3_6_1, tb3_6_2, tb3_70_1: phép tính thuần số (tính nhẩm, số còn thiếu, kết quả phép tính) → không hình.
   tb3_6_3 (mỗi … có 4, k … như thế / chia đều vào 4 …), tb3_70_3 (mỗi … có n, k … như thế): sơ đồ đoạn thẳng (sodo) như SGK KNTT, ô "?" cho số cần tìm.
   tb3_6_4, tb3_64_3, tb3_64_4: khung Tóm tắt (b01_tomtat), ô "?" cho số cần tìm, không ghi đáp án. */
const b20_s=s=>String(s).trim();
const b20_dv=v=>String(v).split(' ')[0];
HG['tb3_6_1']=it=>'';HG['tb3_6_2']=it=>'';HG['tb3_70_1']=it=>'';
const b20_gap=it=>{const q=String(it.q);let m=q.match(/^Mỗi (.+?) có ([\d ]+?) (\D+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);
 if(m){if(m[1]!==m[5]||m[3]!==m[6])return '';const k=+m[4];if(k<1||k>10||m[1].length>10)return '';
  return '@img:sodo:'+(k===1?'Mỗi ':'1 ')+m[1]+'=1:'+b20_s(m[2])+' '+b20_dv(m[3])+';'+k+' '+m[1]+'='+k+':?'}
 m=q.match(/^(\S+) có ([\d ]+?) (\D+?), chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(m){if(m[5]!==m[6]||m[3]!==m[7])return '';const k=+m[4];if(k<2||k>10||m[5].length>10)return '';
  return '@img:sodo:'+k+' '+m[5]+'='+k+':'+b20_s(m[2])+' '+b20_dv(m[3])+';1 '+m[5]+'=1:?'}
 return ''};
HG['tb3_6_3']=b20_gap;HG['tb3_70_3']=b20_gap;
HG['tb3_6_4']=it=>{const m=String(it.q).match(/^(\S+) có (\d+) (.+?), mỗi (.+?) có (\d+) (.+?)\. \1 cho bạn (\d+) (.+?)\. Hỏi \1 còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[4]||m[6]!==m[8]||m[6]!==m[9])return '';const v=m[6];
 return '@img:b01_tomtat:Có='+m[2]+' '+m[3]+', mỗi '+m[3]+' '+m[5]+' '+v+'|Cho bạn='+m[7]+' '+v+'|Còn lại=? '+b20_dv(v)};
HG['tb3_64_3']=it=>{const m=String(it.q).match(/^Một cửa hàng có ([\d ]+?) (\D+?), đã bán ([\d ]+?) (\D+?)\. Hỏi cửa hàng còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[2]!==m[4]||m[2]!==m[5])return '';const v=m[2];return '@img:b01_tomtat:Có='+b20_s(m[1])+' '+v+'|Đã bán='+b20_s(m[3])+' '+v+'|Còn lại=? '+b20_dv(v)};
HG['tb3_64_4']=it=>{const m=String(it.q).match(/^Một kho có ([\d ]+?) (\D+?)\. Lần đầu chuyển đi ([\d ]+?) (\D+?), lần sau chuyển đi ([\d ]+?) (\D+?)\. Hỏi kho còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const v=m[2];
 return '@img:b01_tomtat:Kho có='+b20_s(m[1])+' '+v+'|Lần đầu chuyển đi='+b20_s(m[3])+' '+v+'|Lần sau chuyển đi='+b20_s(m[5])+' '+v+'|Kho còn lại=? '+b20_dv(v)};


/* ---- nhomb21.js ---- */
/* nhóm b21 — lớp 3: nhân/chia số có năm chữ số với số có một chữ số; ôn cộng/trừ trong phạm vi 100 000; bảng nhân/chia 6.
   tb3_71_1, tb3_77_1 (đặt tính rồi tính), tb3_9_1 (tính nhẩm bảng 6): phép tính thuần số → không hình.
   tb3_70_4, tb3_77_3, tb3_77_4: khung Tóm tắt (b01_tomtat) như SGK KNTT lớp 3, ô "?" cho số cần tìm.
   tb3_71_3 (chia đều), tb3_71_4 (chia đều rồi lấy vài phần): sơ đồ đoạn thẳng (sodo), không ghi đáp án. */
const b21_s=s=>String(s).trim();
const b21_dv=v=>String(v).split(' ')[0];
HG['tb3_71_1']=it=>'';HG['tb3_77_1']=it=>'';HG['tb3_9_1']=it=>'';
HG['tb3_70_4']=it=>{const m=String(it.q).match(/^Một kho có (\d+) lô hàng, mỗi lô có ([\d ]+) (.+?)\. Người ta đã chuyển đi ([\d ]+) (.+?)\. Hỏi trong kho còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[5]||m[3]!==m[6])return '';const v=m[3];return '@img:b01_tomtat:Kho có='+m[1]+' lô, mỗi lô '+b21_s(m[2])+' '+v+'|Đã chuyển đi='+b21_s(m[4])+' '+v+'|Còn lại=? '+v};
HG['tb3_77_3']=it=>{const m=String(it.q).match(/^Một cửa hàng có ([\d ]+) (.+?), đã bán ([\d ]+) (.+?)\. Hỏi cửa hàng còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[2]!==m[4]||m[2]!==m[5])return '';return '@img:b01_tomtat:Có='+b21_s(m[1])+' '+m[2]+'|Đã bán='+b21_s(m[3])+' '+m[2]+'|Còn lại=? '+m[2]};
HG['tb3_77_4']=it=>{const m=String(it.q).match(/^Một kho có ([\d ]+) (.+?)\. Lần đầu chuyển đi ([\d ]+) (.+?), lần sau chuyển đi ([\d ]+) (.+?)\. Hỏi kho còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[2]!==m[4]||m[2]!==m[6]||m[2]!==m[7])return '';const v=m[2];return '@img:b01_tomtat:Kho có='+b21_s(m[1])+' '+v+'|Lần đầu chuyển đi='+b21_s(m[3])+' '+v+'|Lần sau chuyển đi='+b21_s(m[5])+' '+v+'|Còn lại=? '+v};
HG['tb3_71_3']=it=>{const m=String(it.q).match(/^Có ([\d ]+) (.+?) chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(!m||m[4]!==m[5]||m[2]!==m[6])return '';const k=+m[3];if(k<2||k>10||m[4].length>10)return '';
 return '@img:sodo:'+k+' '+m[4]+'='+k+':'+b21_s(m[1])+' '+b21_dv(m[2])+';1 '+m[4]+'=1:?'};
HG['tb3_71_4']=it=>{const m=String(it.q).match(/^(\S+) có ([\d ]+) (.+?), chia đều vào (\d+) (.+?)\. \1 lấy ra (\d+) (.+?) để tặng bạn\. Hỏi \1 đã tặng bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[8]||m[5]!==m[7])return '';const k=+m[4],c=+m[6];if(k<2||k>10||c<1||c>=k)return '';
 return '@img:sodo:'+k+' '+m[5]+'='+k+':'+b21_s(m[2])+' '+b21_dv(m[3])+';Tặng '+c+' '+m[5]+'='+c+':?'};


/* ---- nhomb22.js ---- */
/* nhóm b22 — lớp 3–4.
   tb3_9_3 (bảng nhân/chia 6 có lời văn): "Mỗi … có 6 …, k … như thế" → các nhóm bằng nhau (b13_nhom); "chia đều vào 6 …" → tất cả vật + đồ chứa rỗng ô "?" (b13_chia), như SGK KNTT.
   tb3_9_4 (hai bước): khung Tóm tắt (b01_tomtat), ô "?" ở câu hỏi.
   tien3: tờ tiền (tien) – chỉ các tờ tiền đề cho (giá truyện, bút / tờ 20 000 đồng), không lộ đáp án.
   dayso (lớp 4): số liền trước/liền sau → tia số (b00_tiaso) có ô "?"; câu "hai số liên tiếp hơn kém nhau…" là câu kiến thức → không hình (tia số sẽ lộ đáp án).
   tb3_9_2 (số còn thiếu), chanle (chọn số chẵn/lẻ), chia2, cnc (đặt tính rồi tính): phép tính/nhận biết thuần số → không hình. */
const b22_VAT={'quyển vở':'sach','cái bút':'but','quả cam':'cam','bông hoa':'hoa','viên bi':'bi','cái kẹo':'keo','quả trứng':'trung','cây con':'cay'};
const b22_dv=s=>String(s).split(' ')[0];
const b22_f=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const b22_n=s=>+String(s).replace(/\D/g,'');
HG['tb3_9_2']=it=>'';HG['chanle']=it=>'';HG['chia2']=it=>'';HG['cnc']=it=>'';
HG['tb3_9_3']=it=>{const q=String(it.q);let m=q.match(/^Mỗi (.+?) có (\d+) (.+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);
 if(m){if(m[1]!==m[5]||m[3]!==m[6])return '';if(b22_VAT[m[3]])return '@img:b13_nhom:'+b22_VAT[m[3]]+':'+m[2]+':'+m[4]+':'+m[1];return '@img:b01_tomtat:1 '+m[1]+'='+m[2]+' '+m[3]+'|'+m[4]+' '+m[1]+'=? '+b22_dv(m[3])}
 m=q.match(/^\S+ có (\d+) (.+?), chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(m){if(m[4]!==m[5]||m[2]!==m[6])return '';if(b22_VAT[m[2]]&&+m[1]<=90)return '@img:b13_chia:'+b22_VAT[m[2]]+':'+m[1]+':'+m[3]+':'+m[4];return '@img:b01_tomtat:'+m[3]+' '+m[4]+'='+m[1]+' '+m[2]+'|1 '+m[4]+'=? '+b22_dv(m[2])}
 return ''};
HG['tb3_9_4']=it=>{const m=String(it.q).match(/^(\S+) có (\d+) (.+?), mỗi (.+?) có (\d+) (.+?)\. \1 cho bạn (\d+) (.+?)\. Hỏi \1 còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[4]||m[6]!==m[8]||m[6]!==m[9])return '';return '@img:b01_tomtat:Có='+m[2]+' '+m[3]+', mỗi '+m[3]+' '+m[5]+' '+m[6]+'|Cho bạn='+m[7]+' '+m[6]+'|Còn lại=? '+b22_dv(m[6])};
HG['tien3']=it=>{const q=String(it.q);let m=q.match(/^Mua một quyển truyện ([\d ]+) đồng và một cây bút ([\d ]+) đồng thì/);if(m)return '@img:tien:'+b22_n(m[1])+','+b22_n(m[2]);
 m=q.match(/^Có ([\d ]+) đồng, mua đồ hết ([\d ]+) đồng\./);if(m&&b22_n(m[1])===20000)return '@img:tien:20000';return ''};
HG['dayso']=it=>{const q=String(it.q);let m=q.match(/^Số tự nhiên liền sau của ([\d ]+) là số nào\?$/);if(m){const n=b22_n(m[1]);if(!(n>=2))return '';return '@img:b00_tiaso:'+[n-2,n-1,n].map(b22_f).join(',')+',?'}
 m=q.match(/^Số tự nhiên liền trước của ([\d ]+) là số nào\?$/);if(m){const n=b22_n(m[1]);if(!(n>=1))return '';return '@img:b00_tiaso:?,'+[n,n+1,n+2].map(b22_f).join(',')}return ''};


/* ---- nhomb23.js ---- */
/* nhóm b23 (lớp 4): nc4d tuổi tổng–hiệu → sơ đồ đoạn thẳng (b23_tonghieu); pscua4 phân số của một số → sơ đồ đoạn thẳng chia phần (b23_psso); lamtron → tia số mốc trăm nghìn (b23_lamtron).
   Không hình: dtdv (đổi đơn vị diện tích thuần số), giay (đổi phút–giây, hỏi thế kỉ – thuần số), hanglop (bảng hàng sẽ lộ đáp án), nc4b (trung bình cộng – tính thuần số), nhan2 (phép nhân thuần số) */
HG['nc4d']=it=>{const q=String(it.q);let m=q.match(/^Hiện nay tổng số tuổi của bố và con là (\d+) tuổi, bố hơn con (\d+) tuổi\. Hỏi (\d+) năm nữa bố bao nhiêu tuổi\?$/);
 if(m)return '@img:b23_tonghieu:Bố:Con:'+m[1]+' tuổi:'+m[2]+' tuổi:::Hiện nay';
 m=q.match(/^Tổng số tuổi của mẹ và (.+?) là (\d+) tuổi\. Mẹ hơn \1 (\d+) tuổi\. Tính tuổi của mỗi người\.$/);
 if(m)return '@img:b23_tonghieu:Mẹ:'+m[1]+':'+m[2]+' tuổi:'+m[3]+' tuổi:?:?';
 m=q.match(/^(\d+) năm nữa tổng số tuổi của bố và (.+?) là (\d+) tuổi\. Hiện nay bố hơn \2 (\d+) tuổi\. Hỏi hiện nay \2 bao nhiêu tuổi\?$/);
 if(m)return '@img:b23_tonghieu:Bố:'+m[2]+':'+m[3]+' tuổi:'+m[4]+' tuổi:::'+m[1]+' năm nữa';
 return ''};
HG['pscua4']=it=>{const m=String(it.q).match(/Tìm (\d+)\/(\d+) của (\d+)/);if(!m)return '';return '@img:b23_psso:'+m[3]+':'+m[2]+':'+m[1]};
HG['lamtron']=it=>{const m=String(it.q).match(/Làm tròn số ([\d ]+?) đến hàng trăm nghìn/);if(!m)return '';return '@img:b23_lamtron:'+m[1].replace(/\s/g,'')};
HG['dtdv']=it=>'';HG['giay']=it=>'';HG['hanglop']=it=>'';HG['nc4b']=it=>'';HG['nhan2']=it=>'';


/* ---- nhomb24.js ---- */
/* nhóm b24 — lớp 4.
   pt100k, tb4_38_1, tb4_39_1: phép tính thuần số (đặt tính rồi tính) → không hình.
   so100k (giá trị chữ số), so6 (viết số theo các hàng): bảng hàng sẽ lộ đáp án (cột chứa chữ số / số viết sẵn) → không hình.
   tb4_38_3 (mỗi … có, k … như thế), tb4_39_3 (chia đều): sơ đồ đoạn thẳng (sodo), ô ? cho số cần tìm.
   tb4_38_4 (kho k lô, chuyển đi, còn lại): khung Tóm tắt (b01_tomtat) như SGK KNTT, ô ? cho số cần tìm. */
const b24_s=s=>String(s).trim();
HG['pt100k']=it=>'';HG['tb4_38_1']=it=>'';HG['tb4_39_1']=it=>'';HG['so100k']=it=>'';HG['so6']=it=>'';
HG['tb4_38_3']=it=>{const m=String(it.q).match(/^Mỗi (.+?) có ([\d ]+) (.+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);
 if(!m||m[1]!==m[5]||m[3]!==m[6])return '';const k=+m[4];if(k<2||k>10||m[1].length>10)return '';
 return '@img:sodo:1 '+m[1]+'=1:'+b24_s(m[2])+' '+m[3].split(' ')[0]+';'+k+' '+m[1]+'='+k+':?'};
HG['tb4_39_3']=it=>{const m=String(it.q).match(/^Có ([\d ]+) (.+?) chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(!m||m[4]!==m[5]||m[2]!==m[6])return '';const k=+m[3];if(k<2||k>10||m[4].length>10)return '';
 return '@img:sodo:'+k+' '+m[4]+'='+k+':'+b24_s(m[1])+' '+m[2].split(' ')[0]+';1 '+m[4]+'=1:?'};
HG['tb4_38_4']=it=>{const m=String(it.q).match(/^Một kho có (\d+) lô hàng, mỗi lô có ([\d ]+) (.+?)\. Người ta đã chuyển đi ([\d ]+) (.+?)\. Hỏi trong kho còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[5]||m[3]!==m[6])return '';const v=m[3];return '@img:b01_tomtat:Kho có='+m[1]+' lô, mỗi lô '+b24_s(m[2])+' '+v+'|Đã chuyển đi='+b24_s(m[4])+' '+v+'|Còn lại=? '+v};


/* ---- nhomb25.js ---- */
/* nhóm b25 — lớp 4.
   tb4_43_1, tb4_44_1: phép tính thuần số (đặt tính rồi tính) → không hình.
   tb4x_10_1 (giá trị chữ số / viết thành tổng các hàng): bảng hàng sẽ lộ đáp án → không hình.
   tb4_39_4 (chia đều k ≤ 9 túi, lấy ra j túi): sơ đồ đoạn thẳng (sodo), ô ? cho phần đã tặng.
   tb4_43_3, tb4_44_3, tb4_43_4, tb4_44_4: số phần 2 chữ số (quá nhiều để chia vạch) → khung Tóm tắt (b01_tomtat) như SGK KNTT, ô ? cho số cần tìm. */
const b25_s=s=>String(s).trim();
HG['tb4_43_1']=it=>'';HG['tb4_44_1']=it=>'';HG['tb4x_10_1']=it=>'';
const b25_tang=it=>{const m=String(it.q).match(/^(.+?) có ([\d ]+) (.+?), chia đều vào (\d+) túi\. \1 lấy ra (\d+) túi để tặng bạn\. Hỏi \1 đã tặng bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[6])return null;const k=+m[4],j=+m[5];if(k<2||j<1||j>=k)return null;return{k,j,n:b25_s(m[2]),v:m[3]}};
HG['tb4_39_4']=it=>{const r=b25_tang(it);if(!r||r.k>20)return '';return '@img:sodo:'+r.k+' túi='+r.k+':'+r.n+' '+r.v+';'+r.j+' túi='+r.j+':?'};
HG['tb4_44_4']=it=>{const r=b25_tang(it);if(!r)return '';return '@img:b01_tomtat:'+r.k+' túi='+r.n+' '+r.v+'|Tặng '+r.j+' túi=? '+r.v};
HG['tb4_43_3']=it=>{const m=String(it.q).match(/^Mỗi (.+?) có ([\d ]+) (.+?)\. Hỏi (\d+) (.+?) như thế có tất cả bao nhiêu (.+?)\?$/);
 if(!m||m[1]!==m[5]||m[3]!==m[6])return '';return '@img:b01_tomtat:1 '+m[1]+'='+b25_s(m[2])+' '+m[3]+'|'+m[4]+' '+m[1]+'=? '+m[3]};
HG['tb4_44_3']=it=>{const m=String(it.q).match(/^Có ([\d ]+) (.+?) chia đều vào (\d+) (.+?)\. Hỏi mỗi (.+?) có bao nhiêu (.+?)\?$/);
 if(!m||m[4]!==m[5]||m[2]!==m[6])return '';return '@img:b01_tomtat:'+m[3]+' '+m[4]+'='+b25_s(m[1])+' '+m[2]+'|1 '+m[4]+'=? '+m[2]};
HG['tb4_43_4']=it=>{const m=String(it.q).match(/^Một kho có (\d+) lô hàng, mỗi lô có ([\d ]+) (.+?)\. Người ta đã chuyển đi ([\d ]+) (.+?)\. Hỏi trong kho còn lại bao nhiêu (.+?)\?$/);
 if(!m||m[3]!==m[5]||m[3]!==m[6])return '';const v=m[3];return '@img:b01_tomtat:Kho có='+m[1]+' lô, mỗi lô '+b25_s(m[2])+' '+v+'|Đã chuyển đi='+b25_s(m[4])+' '+v+'|Còn lại=? '+v};


/* ---- nhomb26.js ---- */
/* nhóm b26 (lớp 4, số lớp triệu). Dùng hình sẵn có: hangso (bảng hàng – lớp), b23_lamtron (tia số mốc trăm nghìn).
   tb4x_10_2 liền trước/liền sau, tb4x_14_1 so sánh/sắp xếp, tb4x_17_1 đổi yến–tạ–tấn: câu thuần số → không hình.
   tb4x_12_2 chữ số hàng triệu & tb4x_12_1 dạng "Viết số gồm…": bảng hàng sẽ lộ đáp án → không hình. */
const b26_so=s=>String(s).replace(/\s/g,'');
HG['tb4x_10_2']=it=>'';HG['tb4x_14_1']=it=>'';HG['tb4x_17_1']=it=>'';HG['tb4x_12_2']=it=>'';
/* giá trị chữ số: bảng hàng của số (không tô cột để không lộ hàng) */
HG['tb4x_11_2']=it=>{const m=String(it.q).match(/trong số ([\d ]+?) \(/);return m?'@img:hangso:'+m[1].trim():''};
/* cấu tạo số: chỉ dạng "Số … gồm mấy triệu…" (số đã cho) */
HG['tb4x_12_1']=it=>{const m=String(it.q).match(/^Số ([\d ]+?) gồm mấy triệu/);return m?'@img:hangso:'+m[1].trim():''};
/* làm tròn đến hàng trăm nghìn: tia số giữa hai mốc trăm nghìn */
HG['tb4x_13_1']=it=>{const m=String(it.q).match(/^(?:Làm tròn số|Số) ([\d ]+?) (?:đến|làm tròn)/);return m?'@img:b23_lamtron:'+b26_so(m[1]):''};
HG['tb4x_13_2']=it=>{const m=String(it.q).match(/có ([\d ]+?) người/);return m?'@img:b23_lamtron:'+b26_so(m[1]):''};


/* ---- nhomb27.js ---- */
/* nhóm b27 — lớp 4.
   tb4x_17_2 (xe 2 chở ít hơn xe 1): sơ đồ đoạn thẳng (b27_ithon, vạch xe 2 dài đúng tỉ lệ) – xe 1 ghi số đề cho, đoạn "ít hơn" ghi số tạ, tổng là "?".
   tb4x_3_2: dãy nhà đánh số chẵn liên tiếp → hình dãy 6 ngôi nhà (b27_daynha), 3 nhà đầu có biển số, nhà thứ sáu "?"; dạng xếp cặp học sinh (số lẻ/chẵn) → không hình (câu nhận biết số chẵn/lẻ).
   tb4x_42_2, tb4x_47_1: khung Tóm tắt (b01_tomtat) như SGK KNTT, ô "?" cho số cần tìm.
   tb4x_49_1, tb4x_49_2: bảng số liệu (bang) chỉ chép lại dữ liệu đề cho, không ghi đáp án.
   tb4x_3_1 (đếm số chẵn, viết số chẵn/lẻ lớn nhất/bé nhất, số chẵn hay lẻ), tb4x_4_1 (giá trị biểu thức chứa chữ): câu thuần số → không hình. */
HG['tb4x_3_1']=it=>'';HG['tb4x_4_1']=it=>'';
HG['tb4x_17_2']=it=>{const m=String(it.q).match(/^Một xe tải chở (\d+) tấn (\d+) tạ gạo, xe thứ hai chở ít hơn xe thứ nhất (\d+) tạ\./);
 if(!m)return '';const L=(+m[1])*10+(+m[2]),c=+m[3];if(!(L>c))return '';return '@img:b27_ithon:Xe thứ nhất:Xe thứ hai:'+L+':'+c+':'+m[1]+' tấn '+m[2]+' tạ:'+c+' tạ:? tạ'};
HG['tb4x_3_2']=it=>{const m=String(it.q).match(/^Các nhà bên phải một dãy phố được đánh số chẵn liên tiếp: (\d+), (\d+), (\d+), … Hỏi ngôi nhà thứ sáu mang số mấy\?$/);
 if(!m)return '';return '@img:b27_daynha:'+m[1]+','+m[2]+','+m[3]+',,,?'};
HG['tb4x_42_2']=it=>{const m=String(it.q).match(/^Một cửa hàng có (\d+) thùng nước cam và (\d+) thùng nước táo, mỗi thùng đều có (\d+) chai\./);
 if(!m)return '';return '@img:b01_tomtat:Nước cam='+m[1]+' thùng|Nước táo='+m[2]+' thùng|Mỗi thùng='+m[3]+' chai|Tất cả=? chai'};
HG['tb4x_47_1']=it=>{const q=String(it.q);let m=q.match(/^(\d+) hộp bút như nhau có (\d+) cái bút\. Hỏi (\d+) hộp/);
 if(m)return '@img:b01_tomtat:'+m[1]+' hộp='+m[2]+' cái bút|'+m[3]+' hộp=? cái bút';
 m=q.match(/^Mua (\d+) kg táo hết ([\d ]+) đồng\. Hỏi mua (\d+) kg/);
 if(m)return '@img:b01_tomtat:'+m[1]+' kg táo='+m[2].trim()+' đồng|'+m[3]+' kg táo=? đồng';
 m=q.match(/^(\d+) xe tải như nhau chở được (\d+) tấn hàng\. Hỏi (\d+) xe/);
 if(m)return '@img:b01_tomtat:'+m[1]+' xe='+m[2]+' tấn hàng|'+m[3]+' xe=? tấn hàng';
 m=q.match(/^Một người đi xe đạp trong (\d+) giờ đi được (\d+) km\. Hỏi trong (\d+) giờ/);
 if(m)return '@img:b01_tomtat:'+m[1]+' giờ='+m[2]+' km|'+m[3]+' giờ=? km';
 return ''};
HG['tb4x_49_1']=it=>{const m=String(it.q).match(/^Chiều cao \(cm\) của các bạn trong tổ 1[^:]*: ([\d; ]+)\./);
 if(!m)return '';const v=m[1].split(';').map(s=>s.trim()).filter(Boolean);return '@img:bang:Chiều cao (cm);'+v.join(';')};
HG['tb4x_49_2']=it=>{const m=String(it.q).match(/lần lượt là: ([\d; ]+)\./);
 if(!m)return '';const v=m[1].split(';').map(s=>s.trim()).filter(Boolean);return '@img:bang:Tổ;'+v.map((_,i)=>'Tổ '+(i+1)).join(';')+'|Số điểm 10;'+v.join(';')};


/* ---- nhomb28.js ---- */
/* nhóm b28 (lớp 4): tb4x_50_1 biểu đồ cột; tb4x_51_1 xúc xắc / hộp bóng / bảng tung đồng xu; tb4x_54_1, tb4x_58_1 phân số bằng thanh chia phần (b28_ps); tb4x_65_1 sơ đồ đoạn thẳng phân số của một số (b23_psso).
   Không hình: tb4x_56_2 (chọn phân số tối giản trong 4 phương án – không có số liệu chung để vẽ), tnc (phép trừ thuần số), trieu (viết số từ các hàng – hình bảng hàng sẽ lộ đáp án). */
HG['tb4x_50_1']=it=>{const q=String(it.q),m=[...q.matchAll(/(Thứ (?:Hai|Ba|Tư|Năm)): (\d+) quyển/g)];if(m.length!==4)return '';return '@img:b28_cot:Số quyển|'+m.map(x=>x[1]+'='+x[2]).join(',')};
HG['tb4x_51_1']=it=>{const q=String(it.q);let m=q.match(/^Gieo xúc xắc 6 lần, kết quả lần lượt là: ([\d; ]+)\./);if(m){const v=m[1].split(';').map(s=>s.trim());if(v.length===6)return '@img:b28_xx:'+v.join(',');return ''}
 m=q.match(/^Trong hộp có (\d+) quả bóng đỏ và (\d+) quả bóng xanh\..*Làm như vậy (\d+) lần thì có (\d+) lần lấy được bóng xanh/);if(m)return '@img:b28_hop:'+m[1]+':'+m[2];
 m=q.match(/^Tung một đồng xu (\d+) lần, có (\d+) lần xuất hiện mặt sấp/);if(m)return '@img:bang:Mặt đồng xu;Sấp;Ngửa;Tổng|Số lần xuất hiện;'+m[2]+';?;'+m[1];return ''};
HG['tb4x_54_1']=it=>{const m=String(it.q).match(/^Phân số (\d+)\/(\d+) lớn hơn 1/);return m?'@img:b28_ps:'+m[1]+':'+m[2]:''};
HG['tb4x_58_1']=it=>{const m=String(it.q).match(/: (\d+)\/(\d+) … 1$/);return m?'@img:b28_ps:'+m[1]+':'+m[2]:''};
HG['tb4x_65_1']=it=>{const m=String(it.q).match(/^.+? có (\d+) (kg gạo|học sinh|cây), trong đó (\d+)\/(\d+) số/);if(!m)return '';return '@img:b23_psso:'+m[1]+' '+m[2]+':'+m[4]+':'+m[3]};
HG['tb4x_56_2']=it=>'';HG['tnc']=it=>'';HG['trieu']=it=>'';


/* ---- nhomb29.js ---- */
/* nhóm b29. Có hình: bdquat5 (biểu đồ hình quạt tròn dựng từ % trong đề), nc5a (sơ đồ chuyển động ngược chiều b29_cd), nc5b (sơ đồ đoạn thẳng giá tiền b08_sd).
   Không hình: yen, km2_5, dvtg5 (đổi đơn vị/ghi nhớ quan hệ đơn vị – câu tính thuần số), khainiemstp5, lamtronstp5 (đọc/làm tròn số thập phân thuần số; bảng hàng/tia số sẽ lộ đáp án). */
const b29_f=s=>String(s).replace(/\s+/g,' ');
HG['bdquat5']=it=>{const m=String(it.q).match(/cho biết (\d+)% trong tổng số (\d+) học sinh thích môn Toán/);if(!m)return '';const p=+m[1];if(!(p>0&&p<100))return '';return '@img:bdtron:Thích môn Toán='+p+',Môn khác='+(100-p)};
HG['nc5a']=it=>{const q=String(it.q);let m;
 if(m=q.match(/^Hai thành phố cách nhau (\d+) km\. .*vận tốc (\d+) km\/giờ .*vận tốc (\d+) km\/giờ/)){const S=+m[1],v1=+m[2],v2=+m[3];return `@img:b29_cd:${S} km|${v1} km/giờ|${v2} km/giờ||${v1/(v1+v2)}|? giờ`}
 if(m=q.match(/^Cùng lúc, .*vận tốc (\d+) km\/giờ .*vận tốc (\d+) km\/giờ.*Sau (\d+) giờ hai xe gặp nhau\. Tính quãng đường AB/)){const v1=+m[1],v2=+m[2];return `@img:b29_cd:? km|${v1} km/giờ|${v2} km/giờ||${v1/(v1+v2)}|Sau ${m[3]} giờ gặp nhau`}
 if(m=q.match(/^Quãng đường AB dài (\d+) km\. .*vận tốc (\d+) km\/giờ .*vận tốc (\d+) km\/giờ.*cách A bao nhiêu/)){const v1=+m[2],v2=+m[3];return `@img:b29_cd:${m[1]} km|${v1} km/giờ|${v2} km/giờ|? km|${v1/(v1+v2)}|`}
 if(m=q.match(/^Quãng đường AB dài (\d+) km\. .*vận tốc (\d+) km\/giờ và một xe máy đi từ B, .*Sau (\d+) giờ hai xe gặp nhau\. Tính vận tốc/)){const S=+m[1],v1=+m[2],t=+m[3];return `@img:b29_cd:${S} km|${v1} km/giờ|? km/giờ||${v1*t/S}|Sau ${t} giờ gặp nhau`}
 return ''};
HG['nc5b']=it=>{const q=b29_f(it.q);let m;
 if(m=q.match(/^Một (.+?) sau khi giảm giá (\d+)% còn ([\d ]+) đồng\./)){const p=+m[2];return `@img:b08_sd:Giá ban đầu>? đồng>${100-p}^còn ${m[3].trim()} đồng~${p}^giảm ${p}%^1`}
 if(m=q.match(/^Một (.+?) giá ([\d ]+) đồng, nay được giảm giá (\d+)%\./)){const p=+m[3];return `@img:b08_sd:Giá ban đầu>${m[2].trim()} đồng>${100-p}^?~${p}^giảm ${p}%^1`}
 if(m=q.match(/^Một (.+?) giá ([\d ]+) đồng, được giảm ([\d ]+) đồng\./)){const G=+m[2].replace(/ /g,''),g=+m[3].replace(/ /g,'');if(!(g>0&&g<G))return '';return `@img:b08_sd:Giá ban đầu>${m[2].trim()} đồng>${G-g}~${g}^giảm ${m[3].trim()} đồng (?%)^1`}
 if(m=q.match(/^Một (.+?) giá ([\d ]+) đồng\. Sau đó cửa hàng tăng giá thêm (\d+)%\./)){const p=+m[3];return `@img:b08_sd:Giá cũ>${m[2].trim()} đồng>100|Giá mới>? đồng>100~${p}^thêm ${p}%`}
 return ''};


/* ---- nhomb30.js ---- */
/* nhóm b30. nc5d: sơ đồ chuyển động cùng chiều (b30_cc); vt: sơ đồ quãng đường (b30_qd); tb5: sơ đồ đoạn thẳng tổng–tỉ/hiệu–tỉ (sodo);
   pt: dạng lời văn → sơ đồ đoạn thẳng, dạng "Tìm p% của b" là tính thuần → ''; timgtpt5: tính thuần → '';
   t6_bangtk: biểu đồ tranh 1 hàng + chú giải (b30_tranh); t6_bdcot: biểu đồ cột (b28_cot); t6_bdcotkep: biểu đồ cột kép (b30_kep). Không ghi đáp án. */
HG['nc5d']=it=>{const q=String(it.q);let m;
 if(m=q.match(/^Một người đi (xe đạp|xe máy) đi trước với vận tốc (\d+) km\/giờ\. Sau đó một người khác đuổi theo với vận tốc (\d+) km\/giờ, lúc xuất phát hai người cách nhau (\d+) km/))
  return '@img:b30_cc:A|B|Người sau: '+m[3]+' km/giờ|Người trước: '+m[2]+' km/giờ|'+m[4]+' km||'+((m[3]-m[2])/m[3])+'|Thời gian đuổi kịp: ? giờ';
 if(m=q.match(/^Lúc 7 giờ, một xe đi từ A với vận tốc (\d+) km\/giờ\. Cùng lúc đó, một xe khác đi từ B \(B ở phía sau A, cách A (\d+) km\), đuổi theo cùng chiều với vận tốc (\d+) km\/giờ/))
  return '@img:b30_cc:B|A|'+m[3]+' km/giờ|'+m[1]+' km/giờ|'+m[2]+' km||'+((m[3]-m[1])/m[3])+'|Xuất phát lúc 7 giờ. Gặp nhau lúc ? giờ';
 if(m=q.match(/^Người thứ nhất đi (xe đạp|xe máy) với vận tốc (\d+) km\/giờ, đi trước người thứ hai (\d+) km\. Người thứ hai đuổi theo với vận tốc (\d+) km\/giờ/))
  return '@img:b30_cc:A|B|Người thứ hai: '+m[4]+' km/giờ|Người thứ nhất: '+m[2]+' km/giờ|'+m[3]+' km|? km|'+((m[4]-m[2])/m[4])+'|';
 return ''};
HG['vt']=it=>{const q=String(it.q);let m;
 if(m=q.match(/^(Một người đi xe đạp|Một ô tô) đi với vận tốc (\d+) km\/giờ trong (\d+) giờ\. Tính quãng đường/))return '@img:b30_qd:'+(/xe đạp/.test(m[1])?'Xe đạp':'Ô tô')+'|'+m[2]+' km/giờ|? km|'+m[3]+' giờ';
 if(m=q.match(/^(Một người đi xe đạp|Một ô tô) đi quãng đường (\d+) km hết (\d+) giờ\. Tính vận tốc/))return '@img:b30_qd:'+(/xe đạp/.test(m[1])?'Xe đạp':'Ô tô')+'|? km/giờ|'+m[2]+' km|'+m[3]+' giờ';
 if(m=q.match(/^(Một người đi xe đạp|Một ô tô) đi quãng đường (\d+) km với vận tốc (\d+) km\/giờ\. Tính thời gian/))return '@img:b30_qd:'+(/xe đạp/.test(m[1])?'Xe đạp':'Ô tô')+'|'+m[3]+' km/giờ|'+m[2]+' km|? giờ';
 return ''};
HG['tb5']=it=>{const q=String(it.q);let m;
 if(m=q.match(/^(\S+) và (\S+) có tất cả (\d+) quyển truyện\. Số truyện của \1 gấp (\d+) lần số truyện của \2\./)){const g=+m[4];if(g<2||g>10)return '';return '@img:sodo:'+m[1]+'='+g+':?;'+m[2]+'=1:?;tong='+m[3]+' quyển'}
 if(m=q.match(/^Số truyện của (\S+) nhiều hơn số truyện của (\S+) là (\d+) quyển, và gấp (\d+) lần số truyện của \2\./)){const g=+m[4];if(g<2||g>10)return '';return '@img:sodo:'+m[1]+'='+g+':?;'+m[2]+'=1:?;hieu='+m[3]+' quyển'}
 return ''};
HG['pt']=it=>{const q=String(it.q);const m=q.match(/^Lớp em có (\d+) học sinh, trong đó có (\d+) bạn được khen thưởng\./);if(!m)return '';
 const s=+m[1],d=+m[2];let g=5;if(s%g||d%g)return '';return '@img:sodo:Cả lớp='+(s/g)+':'+s+' học sinh;Khen thưởng='+(d/g)+':'+d+' bạn'};
HG['timgtpt5']=it=>'';
HG['t6_bangtk']=it=>{const m=String(it.q).match(/mỗi biểu tượng ★ ứng với (\d+) học sinh\. Một hàng có (\d+) biểu tượng/);return m?'@img:b30_tranh:'+m[1]+'|học sinh|'+m[2]:''};
HG['t6_bdcot']=it=>{const m=String(it.q).match(/Toán (\d+), Văn (\d+), Anh (\d+), Tin (\d+)\./);return m?'@img:b28_cot:Số học sinh|Toán='+m[1]+',Văn='+m[2]+',Anh='+m[3]+',Tin='+m[4]:''};
HG['t6_bdcotkep']=it=>{const m=String(it.q).match(/lớp 6A trồng (\d+) cây, lớp 6B trồng (\d+) cây/);return m?'@img:b30_kep:Số cây|Trong một tháng|6A='+m[1]+',6B='+m[2]:''};


/* ---- nhomb31.js ---- */
/* nhóm b31 — lớp 6: t6_dulieu → bảng dữ liệu; t6_ghiso (giá trị chữ số) → bảng hàng số tô hàng đã hỏi (câu số La Mã không hình); t6_ketqua → con xúc xắc / hộp bóng khác màu (b31_*);
   t6_boinguyen, t6_luythua, t6_luythua2, t6_mrps, t6_nc2: câu tính toán/biến đổi thuần số → không hình */
HG['t6_dulieu']=it=>{const m=String(it.q).match(/^Cho dãy dữ liệu: ([\d, ]+)\. Hỏi có bao nhiêu giá trị lớn hơn \d+\?$/);if(!m)return '';const v=m[1].split(/,\s*/);return '@img:bang:Lần thứ;'+v.map((_,i)=>i+1).join(';')+'|Giá trị;'+v.join(';')};
HG['t6_ghiso']=it=>{const m=String(it.q).match(/^Trong số (\d{4}), chữ số \d ở hàng (nghìn|trăm|chục|đơn vị) có giá trị/);if(!m)return '';return '@img:hangso:'+m[1]+':'+m[2]};
HG['t6_ketqua']=it=>{const q=String(it.q);if(/^Gieo một con xúc xắc 6 mặt/.test(q))return '@img:b31_xucxac';const m=q.match(/^Một hộp có (\d+) quả bóng khác màu/);return m?'@img:b31_hop:'+m[1]:''};
HG['t6_boinguyen']=it=>'';HG['t6_luythua']=it=>'';HG['t6_luythua2']=it=>'';HG['t6_mrps']=it=>'';HG['t6_nc2']=it=>'';


/* ---- nhomb32.js ---- */
/* nhóm b32 — t6_phantram: đoạn thẳng chia phần (b32_phan) cả = 100%; t6_ps_tuso: đoạn chia m phần tô t phần (b23_psso); t6_sosanhps: hai thanh phân số (b32_ss2); t7_bdquat: biểu đồ quạt tròn (bdtron); t7_biencolam: xúc xắc / hộp bóng đỏ; t6_snt, t6_taphop, t7_c.bachai, câu "trời mưa": thuần số/lí thuyết → không hình */
const b32_gcd=(a,b)=>b?b32_gcd(b,a%b):a;
HG['t6_phantram']=it=>{const q=String(it.q);let m=q.match(/^Tìm (\d+)% của (\d+)\.$/);if(m){const p=+m[1],g=b32_gcd(p,100),M=100/g,t=p/g;if(M>12||t>=M)return '';return '@img:b32_phan:'+m[2]+' (100%):'+M+':'+t+':'+p+'% = ?'}
 m=q.match(/^Một lớp có (\d+) học sinh, trong đó (\d+) bạn giỏi\./);if(m){const s=+m[1],d=+m[2],g=b32_gcd(s,d),M=s/g,t=d/g;if(M>12||t>=M)return '';return '@img:b32_phan:Cả lớp '+s+' HS:'+M+':'+t+':'+d+' HS giỏi'}return ''};
HG['t6_ps_tuso']=it=>{const m=String(it.q).match(/^Tìm (\d+)\/(\d+) của (\d+)\.$/);if(!m)return '';return '@img:b23_psso:'+m[3]+':'+m[2]+':'+m[1]};
HG['t6_sosanhps']=it=>{const m=String(it.q).match(/: (\d+)\/(\d+) … (\d+)\/(\d+)$/);if(!m)return '';return '@img:b32_ss2:'+m[1]+'/'+m[2]+','+m[3]+'/'+m[4]};
HG['t7_bdquat']=it=>{const m=String(it.q).match(/(\d+)% (?:của tổng|tổng thể)/);if(!m)return '';const p=+m[1];if(!(p>0&&p<100))return '';return '@img:bdtron:Phần đang xét='+p+',Phần còn lại='+(100-p)};
HG['t7_biencolam']=it=>{const q=String(it.q);if(/Gieo xúc xắc/.test(q))return '@img:b31_xucxac';if(/hộp chỉ (?:có|toàn) bóng đỏ/.test(q))return '@img:b28_hop:6:0';return ''};
HG['t6_snt']=it=>'';HG['t6_taphop']=it=>'';HG['t7_c.bachai']=it=>'';


/* ---- nhomb33.js ---- */
/* nhóm b33 — t7_chiati: sơ đồ đoạn thẳng tổng–tỉ (sodo); t7_tlthuan, t7_tlnghich: bảng hai đại lượng (bang, ô ? cần tìm); t8_biendiendl: bảng thống kê (bang, không ghi tổng);
   t7_luythuahuuti, t7_stptuanhoan, t7_tilethuc: tính toán thuần số → không hình; t7_thuthap: dãy dữ liệu đã cho trong đề, câu hỏi là đếm/phân loại – vẽ bảng sẽ lộ đáp án → không hình */
HG['t7_chiati']=it=>{const m=String(it.q).match(/^Chia (\d+) quyển vở cho (.+?) và (.+?) theo tỉ lệ (\d+) : (\d+)\./);if(!m)return '';return '@img:sodo:'+m[2]+'='+m[4]+':?;'+m[3]+'='+m[5]+':?;tong='+m[1]+' quyển'};
HG['t7_tlthuan']=it=>{const m=String(it.q).match(/^Mua (\d+) kg gạo hết ([\d ]+) đồng\. Hỏi mua (\d+) kg/);if(!m)return '';return '@img:bang:Khối lượng gạo (kg);'+m[1]+';'+m[3]+'|Số tiền (đồng);'+m[2].trim()+';?'};
HG['t7_tlnghich']=it=>{const m=String(it.q).match(/^(\d+) công nhân làm xong một công việc trong (\d+) giờ\. Hỏi (\d+) công nhân/);if(!m)return '';return '@img:bang:Số công nhân;'+m[1]+';'+m[3]+'|Thời gian (giờ);'+m[2]+';?'};
HG['t8_biendiendl']=it=>{const m=String(it.q).match(/^Bảng thống kê phương tiện đến trường: (.+?)\. Tổng số/);if(!m)return '';const p=m[1].split(', ').map(s=>s.split(': '));if(p.some(x=>x.length!==2))return '';return '@img:bang:Phương tiện;'+p.map(x=>x[0]).join(';')+'|Số học sinh;'+p.map(x=>x[1]).join(';')};
HG['t7_luythuahuuti']=it=>'';HG['t7_stptuanhoan']=it=>'';HG['t7_tilethuc']=it=>'';HG['t7_thuthap']=it=>'';


/* ---- nhomb34.js ---- */
/* nhóm b34 (lớp 8). Có hình: t8_lapct (sơ đồ đoạn thẳng tổng–hiệu b23_tonghieu), t8_nc2 (sơ đồ chuyển động A→B b34_cd), t8_phantichdl (biểu đồ cột bdcot có trục, lưới, vạch chia tròn: Bóng đá / Môn khác dựng từ số liệu đề), t8_thuanloi (hộp thẻ đánh số 1..n b34_the).
   Không hình: t8_donthuc (tính bậc đơn thức, thuần đại số), t8_hamso & t8_hamso27 (thay số tính giá trị, thuần số), t8_thuthap (dữ liệu đã liệt kê trong đề; bảng kiểm đếm sẽ lộ đáp án). */
HG['t8_lapct']=it=>{const m=String(it.q).match(/^Tổng của hai số là (\d+), số lớn hơn số bé (\d+) đơn vị\. Tìm số bé/);if(!m)return '';return '@img:b23_tonghieu:Số lớn:Số bé:'+m[1]+':'+m[2]+'::?'};
HG['t8_nc2']=it=>{const m=String(it.q).match(/vận tốc (\d+) km\/h hết (\d+) giờ\. Tính quãng đường AB/);if(!m)return '';return '@img:b34_cd:'+m[1]+' km/h:'+m[2]+' giờ:?'};
HG['t8_phantichdl']=it=>{const m=String(it.q).match(/^Trong tổng số (\d+) học sinh, có (\d+) học sinh chọn môn Bóng đá/);if(!m)return '';const t=+m[1],s=+m[2];if(s>t)return '';return '@img:bdcot:Số học sinh:Số học sinh:Bóng đá='+s+',Môn khác='+(t-s)+':Môn học'};
HG['t8_thuanloi']=it=>{const m=String(it.q).match(/^Một hộp có (\d+) tấm thẻ đánh số từ 1 đến (\d+)\./);if(!m||m[1]!==m[2])return '';return '@img:b34_the:'+m[1]};


/* ---- nhomb35.js ---- */
/* nhóm b35 (lớp 9) — t9_laphe, t9_laptoanpt9, t9_nc1: toán có lời văn tổng – hiệu → sơ đồ đoạn thẳng b35_th (không ghi đáp án, chỉ dữ kiện tổng/hiệu và dấu ? ở đại lượng cần tìm).
   Không hình: t9_biencan (biến đổi căn thức thuần số), t9_hamsoax2 (tính giá trị hàm số thuần số), t9_kniempt (thay số kiểm tra nghiệm), t9_kgmau (đếm phần tử không gian mẫu – nêu bằng lời, hình không thêm dữ kiện), t9_tanso22 (dãy số liệu đã cho trong đề; vẽ bảng/biểu đồ tần số sẽ lộ đáp án). */
const b35_sd=(tL,tS,T,D,dv,hoiL)=>{T=+T;D=+D;if(!(D>=0&&T>D)||(T-D)%2)return '';const S=(T-D)/2,L=S+D;return '@img:b35_th:'+tL+'|'+tS+'|'+L+'|'+S+'|'+T+' '+dv+'|'+(D?D+' '+dv:'')+'|'+(hoiL?'?':'')+'|'+(hoiL?'':'?')};
HG['t9_laphe']=it=>{const m=String(it.q).match(/có tất cả (\d+) học sinh\. Lớp 9A nhiều hơn lớp 9B (\d+) học sinh/);return m?b35_sd('Lớp 9A','Lớp 9B',m[1],m[2],'học sinh',1):''};
HG['t9_laptoanpt9']=it=>{const m=String(it.q).match(/^Bố hơn con (\d+) tuổi\. Tổng số tuổi của hai bố con là (\d+)\./);return m?b35_sd('Tuổi bố','Tuổi con',m[2],m[1],'tuổi',0):''};
HG['t9_nc1']=it=>{const m=String(it.q).match(/cả hai vòi chảy được (\d+) lít, vòi thứ nhất chảy nhiều hơn vòi thứ hai (\d+) lít/);return m?b35_sd('Vòi thứ nhất','Vòi thứ hai',m[1],m[2],'lít',1):''};
HG['t9_biencan']=it=>'';HG['t9_hamsoax2']=it=>'';HG['t9_kniempt']=it=>'';HG['t9_kgmau']=it=>'';HG['t9_tanso22']=it=>'';


/* ---- nhomb36.js ---- */
/* nhóm b36 — t9_tansoghep: bảng tần số ghép nhóm (ô tần số để trống "?") */
HG['t9_tansoghep']=it=>{const m=it.q.match(/Tần số của nhóm \[(\d+); (\d+)\)/);if(!m)return '';return '@img:b36_bang:Nhóm;['+m[1]+'~ '+m[2]+')|Tần số;?'};


/* ---- nhomx_bosung.js ---- */
HG['t8_chop']=it=>{const m=it.q.match(/^Hình chóp tứ giác đều có cạnh đáy (\d+) cm, chiều cao (\d+) cm\./);return m?'@img:kg:chop4:'+m[1]+':'+m[2]+':S.ABCD:cao':''};
HG['t9_hinhtru']=it=>{const m=it.q.match(/^Hình trụ có bán kính đáy (\d+) cm, chiều cao (\d+) cm\./);return m?'@img:kg:tru:'+m[1]+':'+m[2]:''};
HG['t9_hinhcau']=it=>{const m=it.q.match(/hình cầu bán kính (\d+) cm/);return m?'@img:kg:cau:'+m[1]:''};
HG['t9_duongtron']=it=>{const m=it.q.match(/(hình tròn|đường tròn) bán kính (\d+) cm/);return m?'@img:hh:#r='+m[2]+';O 0 0;A oc O r 0;!c O r;!s O-A;!l O A r = '+m[2]+' cm;!dot O':''};
HG['t9_tsl']=it=>{const m=it.q.match(/^(sin|cos|tan|cot) (30|45|60)° = \?$/);return m?'@img:hh:A 0 0;B 4 0;C ang B A '+(+m[2])+' 4/cos('+m[2]+');!s A-B B-C C-A;!r B A C;!a B A C 1 '+m[2]+'°':''};


})();
