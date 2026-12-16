/* v15.9.148 – TÍCH HỢP – LỒNG GHÉP LINH HOẠT trong Soạn bài (kế hoạch bài dạy).
   Nhóm 1 – Tích hợp bắt buộc theo kế hoạch giáo dục nhà trường / tổ chuyên môn: ghi rõ ở Yêu cầu cần đạt (Mục tiêu)
           và thể hiện thành hoạt động cụ thể (dòng riêng) trong tiến trình dạy học.
   Nhóm 2 – Lồng ghép linh hoạt do giáo viên tự chọn: ghi ngắn gọn ở Mục tiêu / Đồ dùng (nếu có) và đan vào các bước sẵn có,
           không tách mục riêng.
   Môn kết hợp: giáo viên tự chọn hoặc nhà trường chỉ định, ngoài khung cứng; lựa chọn được nhớ theo từng môn. */
(function(){
 if(window.TLGV_TH)return;
 const $=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 /* Thư viện nội dung tích hợp (mở rộng được). nhom 1 = hoạt động riêng, ghi ở YCCĐ · nhom 2 = đan vào bước sẵn có.
    hd: kd khởi động · kp khám phá · lt luyện tập · vd vận dụng. {ten} tên bài · {noi} địa phương · {mon} môn. */
 const I=(id,ten,nhom,hd,mt,gv,hs,dd)=>({id,ten,nhom,hd,mt,gv,hs,dd});
 const LIB=[
  I('dp','Giáo dục địa phương',1,'vd','Liên hệ được nội dung bài “{ten}” với thực tế {noi}.','Nêu một ví dụ, hình ảnh hoặc số liệu gắn với {noi} có liên quan đến bài; hỏi: “Ở nơi em sống, em thấy điều này ở đâu?”.','Kể, giới thiệu ví dụ ở địa phương mình; nhận xét, bổ sung cho bạn.'),
  I('atgt','An toàn giao thông',1,'vd','Có ý thức chấp hành quy định an toàn giao thông phù hợp lứa tuổi.','Đưa tình huống ngắn trên đường đi học (qua đường, đội mũ bảo hiểm, ngồi sau xe máy…) gắn với nội dung bài; hỏi “Em sẽ làm gì để an toàn?”.','Thảo luận nhóm đôi, nêu cách xử lí an toàn; nhắc nhau thực hiện.'),
  I('vhgt','Văn hóa giao thông',1,'vd','Có hành vi lịch sự, nhường nhịn khi tham gia giao thông.','Nêu tình huống ứng xử khi tham gia giao thông (xếp hàng, nhường đường, không bấm còi inh ỏi…) liên quan đến bài; cho HS chọn cách ứng xử văn minh.','Chọn và giải thích cách ứng xử; nhận xét hành vi đúng/chưa đúng.'),
  I('qpan','Quốc phòng – An ninh',1,'vd','Bồi dưỡng lòng yêu nước, ý thức giữ gìn trật tự an toàn nơi ở và trường học.','Giới thiệu ngắn một tư liệu/tấm gương về bảo vệ Tổ quốc, giữ gìn an ninh trật tự phù hợp với nội dung bài.','Nghe, nêu cảm nghĩ và việc làm phù hợp của bản thân.'),
  I('bdao','Chủ quyền biển, đảo',1,'vd','Biết một số thông tin về biển, đảo Việt Nam; có ý thức bảo vệ chủ quyền biển, đảo.','Cho HS quan sát bản đồ/hình ảnh biển, đảo Việt Nam gắn với nội dung bài; giới thiệu ngắn về các đảo, quần đảo.','Quan sát, kể tên một số đảo, quần đảo; nêu cảm nghĩ.'),
  I('hcm','Học tập và làm theo tấm gương Bác Hồ',1,'vd','Kính yêu Bác Hồ; thực hiện tốt Năm điều Bác Hồ dạy.','Kể mẩu chuyện ngắn về Bác Hồ có nội dung gần với bài; hỏi HS học được điều gì từ Bác.','Nghe, nêu điều học được và việc làm cụ thể của em.'),
  I('qcn','Quyền con người – quyền trẻ em',1,'vd','Biết một số quyền và bổn phận của trẻ em; tôn trọng bản thân và người khác.','Nêu tình huống gắn với bài, hỏi: “Bạn nhỏ có quyền gì? Bổn phận của em là gì?”.','Nêu ý kiến, đóng vai xử lí tình huống; nhận xét cách ứng xử tôn trọng.'),
  I('bdg','Bình đẳng giới',1,'lt','Tôn trọng, đối xử công bằng giữa bạn nam và bạn nữ.','Chia nhóm có cả nam và nữ, phân công nhiệm vụ đều nhau; khen ngợi sự hợp tác công bằng.','Hợp tác, chia sẻ công việc công bằng trong nhóm.'),
  I('bdkh','Biến đổi khí hậu – phòng chống thiên tai',1,'vd','Nhận biết một số biểu hiện của biến đổi khí hậu, thiên tai; biết việc làm phù hợp để ứng phó.','Cho HS quan sát hình ảnh/số liệu về nắng nóng, mưa lũ… liên quan đến bài; hướng dẫn cách phòng tránh, bảo vệ bản thân.','Quan sát, nêu nhận xét; kể việc làm ứng phó ở gia đình.'),
  I('tntt','Phòng chống tai nạn thương tích, đuối nước',1,'vd','Nhận diện nguy cơ và biết cách phòng tránh tai nạn thương tích, đuối nước.','Nêu tình huống có nguy cơ gắn với bài; tổ chức cho HS chỉ ra nguy cơ và cách phòng tránh.','Thảo luận, nêu nguy cơ và cách phòng tránh; nhắc nhau ghi nhớ.'),
  I('pccc','Phòng cháy, chữa cháy',1,'vd','Biết một số nguyên nhân gây cháy và cách thoát hiểm an toàn.','Nêu tình huống liên quan (bếp, điện, lửa…) gắn với bài; hướng dẫn số điện thoại 114 và cách thoát hiểm.','Nêu nguyên nhân gây cháy, cách phòng tránh và thoát hiểm.'),
  I('attp','An toàn thực phẩm – dinh dưỡng',1,'vd','Biết lựa chọn thức ăn an toàn, ăn uống đủ chất.','Liên hệ nội dung bài với bữa ăn hằng ngày: chọn thực phẩm sạch, ăn đủ nhóm chất.','Kể bữa ăn của gia đình, nhận xét đủ chất/an toàn chưa.'),
  I('dsvh','Di sản văn hóa',1,'vd','Biết và tự hào về một số di sản văn hóa của quê hương, đất nước.','Giới thiệu hình ảnh một di sản văn hóa (vật thể/phi vật thể) liên quan đến bài, ưu tiên di sản ở {noi}.','Quan sát, nêu hiểu biết và cách giữ gìn di sản.'),
  I('pcmt','Phòng chống ma túy, tệ nạn xã hội',1,'vd','Nhận biết tác hại và biết từ chối các tệ nạn xã hội phù hợp lứa tuổi.','Nêu tình huống bị rủ rê gắn với bài; cho HS thực hành nói lời từ chối.','Đóng vai từ chối; nêu người tin cậy để nhờ giúp đỡ.'),
  I('stem','Bài học STEM (theo kế hoạch năm học)',1,'vd','Vận dụng kiến thức của bài để thiết kế/làm một sản phẩm đơn giản giải quyết vấn đề thực tiễn.','Giao nhiệm vụ nhóm: phác thảo ý tưởng một sản phẩm nhỏ ứng dụng kiến thức của bài “{ten}”, nêu vật liệu, các bước, tiêu chí đánh giá; hoàn thiện ở nhà hoặc tiết STEM.','Thảo luận, vẽ phác thảo, trình bày ý tưởng sản phẩm; nhận xét theo tiêu chí.'),
  I('nls','Năng lực số / ứng dụng CNTT',2,'kp','Khai thác học liệu số, mô phỏng hoặc trò chơi tương tác phù hợp lứa tuổi, sử dụng thiết bị an toàn.','Trình chiếu học liệu số/mô phỏng tương tác để HS quan sát, thay đổi dữ liệu và rút ra nhận xét.','Quan sát mô phỏng, thao tác (khi được giao), nêu nhận xét.','Máy chiếu/TV, thiết bị có kết nối mạng; học liệu số, mô phỏng của bài.'),
  I('ai','Ứng dụng AI an toàn, có trách nhiệm',2,'vd','Biết dùng công cụ số/AI dưới sự hướng dẫn của giáo viên, kiểm chứng thông tin.','Minh họa cách hỏi một công cụ AI về nội dung bài, cùng HS kiểm tra lại câu trả lời bằng kiến thức vừa học.','Nhận xét câu trả lời, chỉ ra chỗ đúng/chưa đúng.'),
  I('cds','An toàn trên môi trường mạng',2,'vd','Biết giữ an toàn thông tin cá nhân khi dùng thiết bị số.','Nhắc nhanh quy tắc: không chia sẻ thông tin cá nhân, hỏi người lớn khi gặp nội dung lạ.','Nêu một quy tắc an toàn khi dùng Internet.'),
  I('dd','Đạo đức – kĩ năng sống',2,'lt','Rèn kĩ năng hợp tác, lắng nghe, tự tin trình bày.','Khi chữa bài, khen ngợi cách hợp tác, nhắc HS lắng nghe và tôn trọng ý kiến của bạn.','Hợp tác, lắng nghe, góp ý lịch sự.'),
  I('gtgd','Giá trị gia đình – lòng biết ơn',2,'vd','Yêu thương, biết ơn ông bà, cha mẹ, thầy cô.','Liên hệ: em có thể dùng điều vừa học để giúp đỡ người thân như thế nào?','Kể một việc làm thể hiện lòng biết ơn.'),
  I('bvmt','Bảo vệ môi trường',2,'vd','Có ý thức giữ gìn vệ sinh, bảo vệ môi trường xung quanh.','Liên hệ: việc làm nhỏ để giữ gìn môi trường lớp học, gia đình gắn với nội dung bài.','Nêu việc làm bảo vệ môi trường mình đã/sẽ làm.'),
  I('tknl','Sử dụng năng lượng tiết kiệm, hiệu quả',2,'vd','Có ý thức tiết kiệm điện, nước trong sinh hoạt.','Hỏi nhanh: ở nhà em đã tiết kiệm điện, nước như thế nào?','Chia sẻ việc làm tiết kiệm.'),
  I('tcfin','Giáo dục tài chính (tiết kiệm, chi tiêu hợp lí)',2,'vd','Biết tiết kiệm, chi tiêu hợp lí phù hợp lứa tuổi.','Đặt tình huống mua sắm/tiết kiệm nhỏ gắn với bài; hỏi HS sẽ lựa chọn thế nào cho hợp lí.','Tính toán, lựa chọn và giải thích cách chi tiêu hợp lí.'),
  I('sk','Sức khỏe – vệ sinh cá nhân',2,'kd','Có thói quen giữ vệ sinh, tư thế ngồi học đúng, vận động hợp lí.','Đầu giờ nhắc tư thế ngồi học, khoảng cách mắt – sách; có thể cho HS vận động nhẹ 1 phút.','Ngồi đúng tư thế, vận động theo hướng dẫn.'),
  I('vhd','Văn hóa đọc',2,'vd','Hình thành thói quen đọc sách, tìm đọc thêm về nội dung bài.','Giới thiệu một cuốn sách/bài đọc liên quan để HS tìm đọc ở thư viện.','Ghi tên sách, hẹn chia sẻ ở giờ sau.'),
  I('tdpb','Tư duy phản biện – sáng tạo',2,'lt','Biết đặt câu hỏi, so sánh nhiều cách làm, đề xuất cách mới.','Sau khi chữa bài, hỏi: “Còn cách nào khác không? Cách nào nhanh hơn, vì sao?”.','Đề xuất cách làm khác, so sánh và giải thích.'),
  I('hn','Định hướng nghề nghiệp (THCS)',2,'vd','Biết một số nghề nghiệp có sử dụng kiến thức của bài.','Giới thiệu nhanh 1–2 nghề nghiệp vận dụng kiến thức bài học.','Nêu nghề em biết có dùng kiến thức này.')];
 /* căn cứ văn bản (chỉ ghi văn bản đã xác minh) */
 const CAN={nls:'Thông tư 02/2025/TT-BGDĐT (Khung năng lực số cho người học)',ai:'Thông tư 02/2025/TT-BGDĐT – miền 6: Ứng dụng trí tuệ nhân tạo',cds:'Thông tư 02/2025/TT-BGDĐT – miền 4: An toàn',qpan:'Thông tư 08/2024/TT-BGDĐT (lồng ghép giáo dục quốc phòng và an ninh)',stem:'Thông tư 86/2026/TT-BGDĐT (tổ chức giáo dục STEM trong giáo dục phổ thông: bài học STEM bố trí trong tiết học các môn, không tăng tổng số tiết; xác định môn chủ trì, môn phối hợp)',dd:'Quyết định 3227/QĐ-BGDĐT ngày 05/11/2026 (Tài liệu hướng dẫn hoạt động giáo dục kĩ năng cho học sinh cấp tiểu học)',dp:'Chương trình GDPT 2018 – nội dung giáo dục địa phương; tài liệu GDĐP của tỉnh/thành phố'};
 const CAN_MD='Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT, sửa đổi bởi Thông tư 101/2026/TT-BGDĐT) và kế hoạch giáo dục nhà trường';
 const NLS=[['1.1','Duyệt, tìm kiếm và lọc dữ liệu, thông tin và nội dung số'],['1.2','Đánh giá dữ liệu, thông tin và nội dung số'],['1.3','Quản lý dữ liệu, thông tin và nội dung số'],
  ['2.1','Tương tác thông qua công nghệ số'],['2.2','Chia sẻ thông tin và nội dung thông qua công nghệ số'],['2.3','Sử dụng công nghệ số để thực hiện trách nhiệm công dân'],['2.4','Hợp tác thông qua công nghệ số'],['2.5','Thực hiện quy tắc ứng xử trên mạng'],['2.6','Quản lý danh tính số'],
  ['3.1','Phát triển nội dung số'],['3.2','Tích hợp và tạo lập lại nội dung số'],['3.3','Thực thi bản quyền và giấy phép'],['3.4','Lập trình'],
  ['4.1','Bảo vệ thiết bị'],['4.2','Bảo vệ dữ liệu cá nhân và quyền riêng tư'],['4.3','Bảo vệ sức khỏe và an sinh số'],['4.4','Bảo vệ môi trường'],
  ['5.1','Giải quyết các vấn đề kỹ thuật'],['5.2','Xác định nhu cầu và giải pháp công nghệ'],['5.3','Sử dụng sáng tạo công nghệ số'],['5.4','Xác định các vấn đề cần cải thiện về năng lực số'],
  ['6.1','Hiểu biết về trí tuệ nhân tạo (AI)'],['6.2','Sử dụng AI có đạo đức và trách nhiệm'],['6.3','Đánh giá các công cụ AI']];
 const MIEN={1:'Khai thác dữ liệu và thông tin',2:'Giao tiếp và hợp tác trong môi trường số',3:'Sáng tạo nội dung số',4:'An toàn',5:'Giải quyết vấn đề',6:'Ứng dụng trí tuệ nhân tạo'};
 const mucNLS=l=>l<=3?'Cơ bản 1 (CB1)':l<=5?'Cơ bản 2 (CB2)':'Trung cấp';
 const tuGs=()=>{try{return store.get('kTHtu',[])||[]}catch(e){return[]}},tuSs=v=>{try{store.set('kTHtu',v)}catch(e){}};
 const loi=t=>String(t).replace(/^(giáo dục|tích hợp|lồng ghép)\s+/i,'').replace(/^./,c=>c.toLowerCase());
 const tuItem=x=>{const c=loi(x.ten);return I(x.id,x.ten,+x.nhom||1,x.hd||'vd',x.mt||`Có nhận thức và hành vi đúng về ${c}, liên hệ qua nội dung bài.`,x.gv||`Nêu tình huống/ví dụ về ${c} gắn với nội dung bài; đặt câu hỏi gợi mở để HS liên hệ thực tế.`,x.hs||`Thảo luận, nêu ý kiến, liên hệ bản thân về ${c}.`)};
 const tatCa=()=>LIB.concat(tuGs().map(tuItem));
 const T=(s,b)=>String(s||'').replace(/\{ten\}/g,b.ten).replace(/\{noi\}/g,b.noi).replace(/\{mon\}/g,b.mon);
 /* gợi ý theo bài: từ khoá → nội dung */
 const GOIY=[[/nước|mưa|sông|suối|ao|hồ|bơi/i,['bvmt','tknl','tntt']],[/biển|đảo|tàu/i,['bdao','bvmt']],[/đường|xe|giao thông|quãng đường|vận tốc|km\b|chuyển động/i,['atgt','vhgt']],
  [/tiền|mua|bán|giá|đồng\b|lãi|phần trăm|tiết kiệm/i,['tcfin']],[/điện|năng lượng|nhiệt|đèn|lửa/i,['tknl','pccc']],[/cây|rừng|môi trường|rác|không khí|thời tiết|khí hậu/i,['bvmt','bdkh']],
  [/thức ăn|dinh dưỡng|cơ thể|sức khỏe|bệnh|ăn uống/i,['attp','sk']],[/gia đình|ông bà|bố|mẹ|thầy cô|biết ơn/i,['gtgd']],[/quê|địa phương|làng|xóm|phố|tỉnh/i,['dp','dsvh']],
  [/Bác Hồ|anh hùng|Tổ quốc|bộ đội|chiến/i,['hcm','qpan']],[/máy tính|internet|dữ liệu|thống kê|biểu đồ|phần mềm/i,['cds','nls']],[/đo|độ dài|khối lượng|thời gian|lịch|diện tích/i,['dp','tdpb']],
  [/bạn|nhóm|lớp học|trường/i,['dd','bdg']],[/sách|đọc|truyện|thơ/i,['vhd']]];
 const GOIY_MON={'Đạo đức':['qcn','gtgd','dd'],'Lịch sử và Địa lí':['dsvh','bdao','qpan','dp'],'Khoa học':['bvmt','tknl','attp'],'Khoa học tự nhiên':['bvmt','tknl','hn'],'Tin học':['cds','ai','nls'],'Tự nhiên và Xã hội':['atgt','bvmt','sk'],'Hoạt động trải nghiệm':['tntt','pccc','qcn'],'Toán':['tdpb','dp'],'Tiếng Việt':['vhd','gtgd'],'Ngữ văn':['vhd','tdpb'],'Công nghệ':['tknl','hn','stem'],'Giáo dục công dân':['qcn','pcmt','tcfin']};
 function goiY(ten,mon,lop){const r=new Set(['dp']);GOIY.forEach(([re,ids])=>{if(re.test(ten))ids.forEach(x=>r.add(x))});(GOIY_MON[mon]||[]).forEach(x=>r.add(x));if(lop<6){r.delete('hn');r.delete('pcmt')}return [...r].slice(0,6)}
 const PP=[['da','Dạy học dự án','vd','Giao dự án nhỏ theo nhóm, có sản phẩm và tiêu chí đánh giá.','Nhận nhiệm vụ dự án, phân công trong nhóm.'],
  ['btnb','Bàn tay nặn bột','kp','Nêu tình huống xuất phát → HS nêu dự đoán → đề xuất cách kiểm chứng → thực hiện → kết luận.','Nêu dự đoán, thí nghiệm/quan sát kiểm chứng, rút ra kết luận.'],
  ['tc','Trò chơi học tập','lt','Tổ chức trò chơi “Ai nhanh – Ai đúng” với các câu luyện tập.','Tham gia trò chơi, cổ vũ, nhận xét.'],
  ['kwl','Kĩ thuật KWL','kd','Phát bảng K–W–L: em đã biết gì, muốn biết gì (cuối bài điền L: đã học được gì).','Điền cột K, W; cuối bài điền cột L.'],
  ['ktb','Khăn trải bàn','lt','Chia nhóm 4, mỗi HS ghi ý kiến vào một góc, nhóm thống nhất ý chung ở giữa.','Viết ý kiến cá nhân, thảo luận thống nhất.'],
  ['mg','Mảnh ghép','kp','Vòng 1 nhóm chuyên sâu từng nội dung; vòng 2 nhóm mảnh ghép chia sẻ, hoàn thành nhiệm vụ chung.','Nghiên cứu nội dung, chia sẻ lại cho nhóm mới.'],
  ['dv','Đóng vai','vd','Giao tình huống, cho các nhóm đóng vai cách xử lí.','Đóng vai, nhận xét cách xử lí của nhóm bạn.']];
 const LM={'Toán':'tính toán, đo đạc, xử lí số liệu','Tiếng Việt':'diễn đạt, trình bày, viết câu đúng','Ngữ văn':'đọc hiểu, diễn đạt, trình bày ý kiến','Tự nhiên và Xã hội':'quan sát sự vật, hiện tượng xung quanh','Khoa học':'quan sát, giải thích hiện tượng khoa học','Khoa học tự nhiên':'giải thích hiện tượng tự nhiên','Đạo đức':'hành vi, ứng xử phù hợp','Giáo dục công dân':'ứng xử, kĩ năng sống','Lịch sử và Địa lí':'sự kiện, nhân vật, địa danh, bản đồ','Tin học':'sử dụng máy tính, phần mềm','Công nghệ':'làm sản phẩm, sử dụng đồ dùng kĩ thuật','Mĩ thuật':'vẽ, trang trí, trình bày sản phẩm','Âm nhạc':'bài hát, vận động theo nhạc','Giáo dục thể chất':'vận động, trò chơi vận động','Tiếng Anh':'từ vựng, mẫu câu tiếng Anh đơn giản','Hoạt động trải nghiệm':'trải nghiệm, rèn kĩ năng','Giáo dục AI':'hiểu biết, sử dụng AI an toàn'};
 const HDRE={kd:/khởi động|mở đầu/i,kp:/khám phá|hình thành|kiến thức mới|hệ thống/i,lt:/luyện tập|thực hành/i,vd:/vận dụng|trải nghiệm|mở rộng/i};

 const soBai=t=>{const m=String(t||'').match(/Bài\s*(\d+)/i);return m?+m[1]:null};
 function dsMP(l,m,ten){const r=[],n=soBai(ten);if(n==null)return r;
  if(m==='Toán'&&window.TLGV_MP)TLGV_MP.thuVien.forEach((x,i)=>{if(String(x[2])===String(l)&&soBai(x[3])===n)r.push({k:'h',i,ten:x[0],mota:x[4]||''})});
  if(window.TLGV_SIM)TLGV_SIM.DS.forEach(x=>{if(x.mon===m&&String(x.lop)===String(l)&&soBai(x.bai)===n)r.push({k:'s',i:x.id,ten:x.ten,mota:x.mota||''})});return r}
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-th-sgk]');if(!t)return;const l=($('#k-lop')||{}).value,m=monK();
  const nb=$('#nav button[data-t="sgk"]');if(!nb)return;nb.click();const set=(id,v)=>{const s=document.getElementById(id);if(s&&[...s.options].some(o=>o.value==v||o.text==v)){s.value=v;s.dispatchEvent(new Event('change'))}};set('sg-mon',m);set('sg-lop',l)});
 const lkGs=()=>{try{return store.get('kGADT',{})||{}}catch(e){return{}}};
 const tuLink=(l,m,ten)=>{const u=lkGs()[l+'|'+m+'|'+ten];return u?` · <a href="${E(u)}" target="_blank" rel="noopener">bài giảng của thầy/cô</a>`:''};
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-th-gadt]');if(!t)return;if(t.dataset.ten&&window.TLGV_BG){TLGV_BG.trinhChieu({lop:+t.dataset.l,mon:t.dataset.m,ten:t.dataset.ten,st:document.getElementById('k-st')||{}});return}const g=document.getElementById('k-gadt');if(g)g.click()});   /* v15.9.166: soạn theo tuần – mỗi bài trình chiếu đúng bài của nó */
 /* ---------- lưu lựa chọn theo môn ---------- */
 const gs=()=>{try{return store.get('kTH',{})||{}}catch(e){return{}}},ss=v=>{try{store.set('kTH',v)}catch(e){}};
 const monK=()=>($('#k-mon')||{}).value||'',lopK=()=>+(($('#k-lop')||{}).value||1);
 const HL=[['mp','Chèn mô phỏng của bài (trình chiếu, cho HS thao tác)'],['sgk','Chèn phần xem SGK / giáo trình điện tử']];
 const MAC={c:[],lm:[],pp:[],khac:'',hl:['mp','sgk'],nls:[],muc:'lg'};
 const layO=m=>Object.assign({},MAC,gs()[m]||{});
 function doc(){const o={c:[],lm:[],pp:[],khac:'',hl:[],nls:[],muc:(($('#kth-muc')||{}).value)||'lg'};
  document.querySelectorAll('#kth [data-th]:checked').forEach(i=>{const t=i.dataset.th;(o[t==='n'?'c':t]||o.c).push(i.value)});o.khac=(($('#kth-khac')||{}).value||'').trim();return o}
 const rong=o=>!o||!(o.c.length||o.lm.length||o.pp.length||o.khac||o.hl.length||o.nls.length);

 /* ---------- giao diện ---------- */
 const HDT={'':'Tự động','kd':'Khởi động/Mở đầu','kp':'Khám phá/Hình thành kiến thức','lt':'Luyện tập','vd':'Vận dụng'};
 function dung(){const pp=$('#k-pp');if(!pp||$('#kth'))return;
  const st=document.createElement('style');st.textContent=`#kth{margin-top:10px;border:1px solid #d6e4f5;border-radius:12px;background:#f8fbff}#kth>summary{cursor:pointer;padding:8px 12px;font-weight:700;color:#0d47a1}#kth .kb{padding:0 12px 10px}#kth .nh{margin:10px 0 2px;font-weight:700;font-size:14px}#kth .nh small{font-weight:normal;color:#607d8b}#kth label.chk{display:inline-flex;align-items:center;gap:4px;margin:3px 10px 3px 0;font-size:13.5px}#kth label.chk input{width:auto}#kth .dem{display:inline-block;background:#1565c0;color:#fff;border-radius:999px;padding:0 8px;font-size:12px;margin-left:6px}#kth .goiy{outline:2px solid #ffb74d;border-radius:6px;background:#fff8e1}#kth .tu{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px;margin-top:4px}#kth .xoa{border:0;background:none;color:#c62828;cursor:pointer;padding:0 2px}#kth details.nls>summary{cursor:pointer;font-size:13.5px;color:#1565c0}#kth .cc{font-size:12px;color:#78909c}`;document.head.appendChild(st);
  const d=document.createElement('details');d.id='kth';pp.parentNode.insertBefore(d,pp.nextSibling);ve();
  d.addEventListener('change',e=>{if(e.target.closest('.tu'))return;if(e.target.id==='kth-link'){const v=e.target.value.trim(),k=lopK()+'|'+monK()+'|'+((($('#k-bai')||{}).value||'').trim()),a=lkGs();if(v&&/^https?:\/\//i.test(v))a[k]=v;else delete a[k];try{store.set('kGADT',a)}catch(_){}apDungLai();return}luu()});
  const kb=$('#k-baisgk');if(kb)kb.addEventListener('change',()=>setTimeout(ve,0));
  d.addEventListener('click',e=>{const t=e.target;
   if(t.id==='kth-goiy'){const ids=goiY((($('#k-bai')||{}).value||''),monK(),lopK());document.querySelectorAll('#kth .goiy').forEach(x=>x.classList.remove('goiy'));ids.forEach(id=>{const i=document.querySelector(`#kth input[data-th="n"][value="${id}"]`);if(i){i.checked=true;i.parentNode.classList.add('goiy')}});luu();return}
   if(t.id==='kth-them'){const ten=($('#kth-tten').value||'').trim();if(!ten){$('#kth-tten').focus();return}
    const a=tuGs();const it={id:'u'+Date.now().toString(36),ten,nhom:$('#kth-tnhom').value,hd:$('#kth-thd').value,mt:$('#kth-tmt').value.trim(),gv:$('#kth-tgv').value.trim(),hs:$('#kth-ths').value.trim()};a.push(it);tuSs(a);
    const o=layO(monK());o.c.push(it.id);const all=gs();all[monK()]=o;ss(all);ve();apDungLai();return}
   if(t.dataset.xoa){if(!confirm('Xoá nội dung tự thêm này khỏi danh sách của thầy/cô?'))return;tuSs(tuGs().filter(x=>x.id!==t.dataset.xoa));ve();luu();return}
   if(t.id==='kth-moi'){const o=doc();const all=gs();(typeof monTheoLop==='function'?monTheoLop(lopK()):[monK()]).forEach(m=>{all[m]=Object.assign({},o,{lm:(all[m]||{}).lm||[]})});ss(all);alert('Đã áp dụng các lựa chọn tích hợp (trừ môn kết hợp) cho mọi môn của lớp '+lopK()+'.');return}});
  [$('#k-mon'),$('#k-lop')].forEach(x=>x&&x.addEventListener('change',()=>setTimeout(ve,0)));
  const out=$('#k-out');if(out)new MutationObserver(()=>{if(_dang)return;if(out.querySelector('[data-th-goc]'))return;apDung()}).observe(out,{childList:true})}
 function luu(){const o=doc();const all=gs();all[monK()]=o;ss(all);dem(o);apDungLai()}
 function dem(o){const e=$('#kth-dem');if(e)e.textContent=o.c.length+o.lm.length+o.pp.length+(o.khac?1:0)+o.hl.length+o.nls.length}
 function ve(){const d=$('#kth');if(!d)return;const mo=d.open,l=lopK(),m=monK(),o=layO(m);let ms=[];try{ms=monTheoLop(l).filter(x=>x!==m)}catch(e){}
  const ck=(t,id,ten,can)=>`<label class="note chk"${can?` title="Căn cứ: ${E(can)}"`:''}><input type="checkbox" data-th="${t}" value="${E(id)}"${(t==='n'?o.c:o[t]||[]).includes(id)?' checked':''}>${E(ten)}</label>`;
  const lib=tatCa().filter(x=>!(l<6&&(x.id==='hn'||x.id==='pcmt')));const tu=tuGs();
  d.innerHTML=`<summary>🔗 Tích hợp – lồng ghép & môn kết hợp <span class="dem" id="kth-dem">0</span> <small class="note" style="font-weight:normal">(giáo viên tự chọn / nhà trường chỉ định – nhớ theo từng môn)</small></summary><div class="kb">
   <p class="cc" style="margin:4px 0">Trình bày theo khung kế hoạch bài dạy của Bộ: ${l>=6?'Phụ lục IV – Công văn 5512/BGDĐT-GDTrH (mỗi hoạt động: Mục tiêu · Nội dung · Sản phẩm · Tổ chức thực hiện 4 bước)':'Công văn 2345/BGDĐT-GDTH (Yêu cầu cần đạt · Đồ dùng · Hoạt động dạy học chủ yếu)'}. Rê chuột lên từng mục để xem căn cứ.</p>
   <div class="row" style="gap:8px;align-items:flex-end;flex-wrap:wrap"><label style="flex:1;min-width:200px">Mức độ tích hợp<select id="kth-muc"><option value="lg">Lồng ghép vào bài (một phần)</option><option value="sau">Tích hợp sâu – thêm phương án hoạt động tích hợp chi tiết</option></select></label>
    <button type="button" class="btn sec" id="kth-goiy" style="padding:6px 12px">✨ Gợi ý theo bài đang chọn</button><button type="button" class="btn sec" id="kth-moi" style="padding:6px 12px">Áp dụng cho mọi môn</button></div>
   <div class="nh">Học liệu số trong bài soạn</div><div>${HL.map(x=>ck('hl',x[0],x[1])).join('')}</div>
   <label style="display:block;margin-top:4px">Link giáo án điện tử của thầy/cô cho bài đang chọn (Google Drive, YouTube…) – không bắt buộc<input id="kth-link" type="url" placeholder="https://…" value="${E(lkGs()[l+'|'+m+'|'+((($('#k-bai')||{}).value||'').trim())]||'')}"></label>
   <div class="nh">Nhóm 1 – Tích hợp theo kế hoạch giáo dục nhà trường <small>(ghi ở ${l>=6?'Mục tiêu':'Yêu cầu cần đạt'} và thành hoạt động cụ thể)</small></div><div>${lib.filter(x=>x.nhom===1).map(x=>ck('n',x.id,x.ten+(x.id[0]==='u'?' ✎':''),CAN[x.id]||CAN_MD)).join('')}</div>
   <div class="nh">Môn kết hợp (liên môn) <small>– giáo viên tự chọn hoặc nhà trường chỉ định</small></div><div>${ms.map(x=>ck('lm',x,x)).join('')}</div>
   <div class="nh">Nhóm 2 – Lồng ghép linh hoạt <small>(ghi ngắn ở Mục tiêu/Đồ dùng, đan vào các bước sẵn có)</small></div><div>${lib.filter(x=>x.nhom===2).map(x=>ck('n',x.id,x.ten+(x.id[0]==='u'?' ✎':''),CAN[x.id]||CAN_MD)).join('')}</div>
   <details class="nls"${o.nls.length?' open':''}><summary>Năng lực số – chọn năng lực thành phần (Thông tư 02/2025/TT-BGDĐT · mức ${mucNLS(l)})</summary>${[1,2,3,4,5,6].map(k=>`<div style="margin:4px 0"><i>Miền ${k}. ${MIEN[k]}</i><br>${NLS.filter(x=>x[0][0]==k).map(x=>ck('nls',x[0],x[0]+' '+x[1])).join('')}</div>`).join('')}</details>
   <div class="nh">Phương pháp, kĩ thuật dạy học kết hợp</div><div>${PP.map(x=>ck('pp',x[0],x[1])).join('')}</div>
   <div class="nh">➕ Tự thêm nội dung tích hợp của thầy/cô <small>(không giới hạn; để trống mục tiêu/cách làm thì hệ thống tự soạn)</small></div>
   ${tu.length?`<div>${tu.map(x=>`<span class="note chk" style="display:inline-flex;margin-right:10px">✎ ${E(x.ten)} <button type="button" class="xoa" data-xoa="${x.id}" title="Xoá">✕</button></span>`).join('')}</div>`:''}
   <div class="tu"><label>Tên nội dung<input id="kth-tten" placeholder="VD: Giáo dục văn hoá ứng xử học đường"></label>
    <label>Cách đưa vào<select id="kth-tnhom"><option value="1">Nhóm 1 – thành hoạt động riêng</option><option value="2">Nhóm 2 – đan vào bước sẵn có</option></select></label>
    <label>Đưa vào hoạt động<select id="kth-thd">${Object.keys(HDT).map(k=>`<option value="${k||'vd'}">${HDT[k]}</option>`).join('')}</select></label>
    <label>Mục tiêu (không bắt buộc)<input id="kth-tmt"></label><label>Việc của GV (không bắt buộc)<input id="kth-tgv"></label><label>Việc của HS (không bắt buộc)<input id="kth-ths"></label></div>
   <button type="button" class="btn" id="kth-them" style="margin-top:6px;padding:6px 14px">➕ Thêm và áp dụng</button>
   <label style="display:block;margin-top:8px">Nội dung khác nhà trường/tổ chuyên môn chỉ định (nhiều nội dung cách nhau bằng dấu ;)<input id="kth-khac" value="${E(o.khac)}" placeholder="VD: Giáo dục văn hóa giao thông; Phòng chống bạo lực học đường"></label>
   <p class="cc" style="margin:6px 0 0">Thay đổi lựa chọn cập nhật ngay vào kế hoạch bài dạy đang hiển thị (kể cả khi tải Word).</p></div>`;
  d.open=mo;$('#kth-muc').value=o.muc||'lg';dem(o)}

 /* ---------- áp vào kế hoạch bài dạy ---------- */
 let _goc=null,_dang=false;
 const hdg=(root,re)=>[...root.querySelectorAll('h2,h3,h4,p,div,td')].find(el=>el.children.length<=2&&el.textContent.length<80&&re.test(el.textContent.trim()));
 function chen(root,reTruoc,html){const el=hdg(root,reTruoc);const w=document.createElement('div');w.innerHTML=html;w.setAttribute('data-th-add','');
  if(el){const blk=el.tagName==='TD'?el.closest('table'):el;blk.parentNode.insertBefore(w,blk);return true}return false}
 function bangHD(root){const h=hdg(root,/^III\.\s/i);const ts=[...root.querySelectorAll('table')];
  return ts.find(t=>(!h||(h.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING))&&/giáo viên/i.test(t.textContent.slice(0,400)))||null}
 function khoiHD(tb){const ks=[];let cur=null;
  [...tb.rows].forEach(tr=>{if(tr.querySelector('th'))return;const b=tr.cells[0]&&tr.cells[0].querySelector('b');const tt=b?b.textContent:'';
   const loai=Object.keys(HDRE).find(k=>HDRE[k].test(tt));
   if(b&&(loai||/^\s*\d+\./.test(tt)||/hoạt động/i.test(tt))){cur={loai:loai||'khac',rows:[tr]};ks.push(cur)}else if(cur)cur.rows.push(tr)});return ks}
 /* nội dung một hoạt động tích hợp theo đúng khung */
 function the5512(x,b){return `<b>* Hoạt động tích hợp: ${E(x.ten)}</b><br><i>a) Mục tiêu:</i> ${E(T(x.mt,b))}<br><i>b) Nội dung:</i> ${E(T(x.gv,b))}<br><i>c) Sản phẩm:</i> Câu trả lời/sản phẩm của HS: ${E(T(x.hs,b)).replace(/\.$/,'')}.<br><i>d) Tổ chức thực hiện:</i><br>- Bước 1. Chuyển giao nhiệm vụ: GV ${E(T(x.gv,b)).replace(/^./,c=>c.toLowerCase())}<br>- Bước 2. Thực hiện nhiệm vụ: HS làm việc cá nhân/nhóm; GV quan sát, hỗ trợ.<br>- Bước 3. Báo cáo, thảo luận: đại diện HS trình bày; các bạn nhận xét, bổ sung.<br>- Bước 4. Kết luận, nhận định: GV nhận xét, chốt nội dung tích hợp và liên hệ thực tế.`}
 function phuLuc(ds,b,thcs){if(!ds.length)return'';return `<h3 data-th-add>PHỤ LỤC: PHƯƠNG ÁN HOẠT ĐỘNG TÍCH HỢP</h3>`+ds.map((x,i)=>`<div style="margin:6px 0 10px;break-inside:avoid"><p style="margin:2px 0"><b>${i+1}. ${E(x.ten)}</b> <span style="font-size:12px;color:#607d8b">(căn cứ: ${E(CAN[x.id]||CAN_MD)})</span></p>`+(thcs?`<p style="margin:2px 0">${the5512(x,b).replace(/^<b>[^<]*<\/b><br>/,'')}</p>`:
  `<p style="margin:2px 0"><i>Mục tiêu:</i> ${E(T(x.mt,b))}</p><p style="margin:2px 0"><i>Chuẩn bị:</i> tranh ảnh/video/tình huống liên quan; phiếu thảo luận nhóm.</p><table style="width:100%;border-collapse:collapse"><tr><th style="border:1px solid #999;width:60%">Hoạt động của giáo viên</th><th style="border:1px solid #999">Hoạt động của học sinh</th></tr><tr><td style="border:1px solid #999;vertical-align:top">- ${E(T(x.gv,b))}<br>- Tổ chức cho HS thảo luận nhóm, trình bày.<br>- Nhận xét, chốt ý, khen ngợi.</td><td style="border:1px solid #999;vertical-align:top">- ${E(T(x.hs,b))}<br>- Đại diện nhóm trình bày, nhận xét bạn.</td></tr></table>`)+`</div>`).join('')}
 function apDung(){const out=$('#k-out');if(!out)return;const o=layO(monK());if(rong(o))return;const root=out.querySelector('.sheet')||out;if(!/KẾ HOẠCH BÀI DẠY|GIÁO ÁN|KHBD/i.test(root.textContent.slice(0,1500)))return;
  _dang=true;try{_goc=out.innerHTML;
   const _st=(($('#k-loai')||{}).value==='stem')&&$('#k-stemsel')&&$('#k-stemsel').selectedOptions[0];const ten=(_st?_st.text.replace(/\s*\(\d+\s*tiết\)\s*$/,''):(($('#k-bai')||{}).value||'').trim())||'bài học',S=(typeof store!=='undefined'&&store.get('cfg',{}))||{};const noi=S.tinh?('địa phương (tỉnh/thành phố '+S.tinh+')'):'địa phương nơi em sống';const b={ten,noi,mon:monK()};
   const lop=lopK(),thcs=lop>=6||/I\.\s*MỤC TIÊU/i.test(root.textContent.slice(0,3000)),stem=(($('#k-loai')||{}).value==='stem');
   const QPAN={"1": "tình yêu quê hương, yêu hòa bình, yêu Tổ quốc; nhận biết hình ảnh Quân đội nhân dân, Công an nhân dân Việt Nam; di tích lịch sử ở địa phương", "2": "tinh thần đoàn kết dân tộc; sự hi sinh của các chiến sĩ cách mạng; hình ảnh cán bộ, chiến sĩ bảo vệ Tổ quốc, giữ gìn trật tự an toàn xã hội; yêu thương, giúp đỡ bạn bè", "3": "truyền thống chống giặc ngoại xâm; tấm gương dũng cảm của thiếu niên, nhi đồng, Mẹ Việt Nam anh hùng; học sinh tham gia bảo vệ môi trường ở địa phương", "4": "bản đồ hành chính Việt Nam, chủ quyền của Việt Nam với quần đảo Hoàng Sa, Trường Sa; bài hát về biển, đảo; chấp hành quy định về trật tự, an toàn giao thông", "5": "chủ quyền, quyền chủ quyền biển, đảo Việt Nam; khai thác tài nguyên biển gắn với bảo đảm quốc phòng, an ninh; tấm gương cán bộ, chiến sĩ trong cứu hộ, cứu nạn", "6": "lịch sử, truyền thống Quân đội nhân dân và Công an nhân dân Việt Nam; địa danh lịch sử gắn với các cuộc kháng chiến; cách đánh mưu trí, sáng tạo của quân và dân ta", "7": "bảo vệ chủ quyền biển, đảo Việt Nam; bảo vệ thông tin cá nhân khi tham gia mạng xã hội; quyền tự do tín ngưỡng, tôn giáo theo pháp luật", "8": "tự hào, tự tôn dân tộc và sức mạnh đại đoàn kết; một số mốc quốc giới; tác hại của tệ nạn xã hội; phòng, chống bạo lực học đường", "9": "hậu quả của chiến tranh xâm lược; phát triển kinh tế – xã hội gắn với quốc phòng, an ninh; bài hát về Quân đội nhân dân, Công an nhân dân; trách nhiệm xây dựng và bảo vệ Tổ quốc"};
   const lib=tatCa(),chon=lib.filter(x=>o.c.includes(x.id)&&!(stem&&x.id==='stem')).map(x=>{/* v15.9.174: Quốc phòng – An ninh theo chủ đề từng lớp – Thông tư 08/2024/TT-BGDĐT */if(x.id!=='qpan'||!QPAN[lop])return x;const y=Object.assign({},x);y.mt='Lồng ghép giáo dục quốc phòng và an ninh (chủ đề lớp '+lop+' theo Thông tư 08/2024/TT-BGDĐT): '+QPAN[lop]+'; liên hệ qua nội dung bài “{ten}”.';y.gv='Giới thiệu ngắn gọn, trực quan (tranh ảnh, bài hát, câu chuyện) một nội dung phù hợp với bài: '+QPAN[lop]+'; không làm tăng thời lượng tiết học.';return y});
   const khac=o.khac?o.khac.split(/\s*;\s*/).filter(Boolean).map((t,i)=>tuItem({id:'k'+i,ten:t,nhom:1,hd:'vd'})):[];
   const lmIt=o.lm.map(m=>I('lm_'+m,'Liên môn – '+m,1,'lt',`Vận dụng ${LM[m]||'kiến thức, kĩ năng của môn '+m} trong bài ${b.mon}.`,`Giao nhiệm vụ có sử dụng ${LM[m]||'kiến thức, kĩ năng môn '+m} (môn ${m}) để hoàn thành bài tập/sản phẩm của bài “{ten}”.`,`Vận dụng kiến thức, kĩ năng môn ${m} để hoàn thành nhiệm vụ.`));
   const n1=chon.filter(x=>x.nhom===1).concat(lmIt,khac),n2=chon.filter(x=>x.nhom===2),pp=PP.filter(x=>o.pp.includes(x[0]));
   const nls=NLS.filter(x=>o.nls.includes(x[0]));
   const mps=o.hl.includes('mp')?dsMP(lop,b.mon,ten):[],sgk=o.hl.includes('sgk');
   /* 1) Yêu cầu cần đạt / Mục tiêu */
   let mt='';if(n1.length)mt+=`<p style="margin:6px 0 2px"><b>* Nội dung tích hợp (theo kế hoạch giáo dục nhà trường):</b></p><ul style="margin:2px 0 6px">${n1.map(x=>`<li><i>${E(x.ten)}:</i> ${E(T(x.mt,b))}</li>`).join('')}</ul>`;
   if(nls.length)mt+=`<p style="margin:4px 0"><b>* Năng lực số</b> (Thông tư 02/2025/TT-BGDĐT, mức ${mucNLS(lop)}): ${nls.map(x=>`<b>NLS ${x[0]}</b> – ${E(x[1])}`).join('; ')}.</p>`;
   if(n2.length||pp.length)mt+=`<p style="margin:4px 0"><b>* Lồng ghép:</b> ${n2.map(x=>E(T(x.mt,b))).join(' ')}${pp.length?` Phương pháp, kĩ thuật dạy học: ${pp.map(x=>E(x[1])).join(', ')}.`:''}</p>`;
   if(mt&&!chen(root,/^II\.\s/i,mt)){const w=document.createElement('div');w.innerHTML=mt;w.setAttribute('data-th-add','');root.appendChild(w)}
   /* 2) Học liệu số, đồ dùng */
   if(mps.length||sgk||window.TLGV_BG){const hl=`<div style="margin:6px 0;padding:6px 10px;border:1px dashed #90caf9;border-radius:8px"><p style="margin:2px 0"><b>* Học liệu số của bài:</b></p><ul style="margin:2px 0">${mps.map(x=>`<li>Mô phỏng: <span class="mpcard" data-k="${x.k}" data-i="${E(String(x.i))}" style="color:#1565c0;text-decoration:underline;cursor:pointer">${E(x.ten)}</span>${x.mota?' – '+E(x.mota):''}</li>`).join('')}${window.TLGV_BG?`<li><b>Giáo án điện tử:</b> <a href="${E(TLGV_BG.linkBai(lop,b.mon,(($('#k-baisgk')||{}).value||'')))}" target="_blank" rel="noopener">Bài giảng điện tử “${E(ten)}”</a> (xem trực tiếp trên Trợ lý Giáo viên)${tuLink(lop,b.mon,ten)} · <span data-th-gadt data-l="${lop}" data-m="${E(b.mon)}" data-ten="${E(ten)}" style="color:#c43e1c;text-decoration:underline;cursor:pointer">▶ trình chiếu trên ứng dụng</span></li>`:''}${sgk?`<li>SGK/giáo trình điện tử: <span data-th-sgk style="color:#1565c0;text-decoration:underline;cursor:pointer">Nội dung SGK ${E(b.mon)} ${lop} trong ứng dụng</span>; ${(window.TLGV_SGK&&TLGV_SGK.ds(lop,b.mon).length)?'; sách giáo khoa PDF (xem trực tiếp, chỉ tài khoản giáo viên): '+TLGV_SGK.nut(lop,b.mon,(($('#k-baisgk')||{}).value||'')):''}; sách điện tử chính thức tại <a href="https://hanhtrangso.nxbgd.vn/" target="_blank" rel="noopener">hanhtrangso.nxbgd.vn</a> (NXB Giáo dục Việt Nam).</li>`:''}</ul></div>`;
    if(!chen(root,/^III\.\s/i,hl))chen(root,/^II\.\s/i,hl)}
   const dd=n2.filter(x=>x.dd).map(x=>x.dd);if(nls.length&&!dd.length)dd.push('Thiết bị số (máy chiếu/TV, máy tính) và học liệu số phục vụ năng lực số đã chọn.');if(dd.length)chen(root,/^III\.\s/i,`<p style="margin:4px 0">- ${dd.map(E).join(' ')}</p>`);
   /* 3) Tiến trình dạy học */
   const tb=bangHD(root);if(tb){const ks=khoiHD(tb),nc=Math.max(...[...tb.rows].map(r=>[...r.cells].reduce((s,c)=>s+(c.colSpan||1),0)));
    const tim=l=>ks.filter(k=>k.loai===l).pop()||ks.filter(k=>k.loai==='vd').pop()||ks.filter(k=>k.loai==='lt').pop()||ks[ks.length-1];
    const st=tb.rows[1]&&tb.rows[1].cells[0]?tb.rows[1].cells[0].getAttribute('style')||'':'';const sty=/border/.test(st)?st:'vertical-align:top';
    const dong=(k,gv,hs,full)=>{if(!k)return;const tr=document.createElement('tr');tr.setAttribute('data-th-add','');tr.innerHTML=full?`<td colspan="${nc}" style="${sty};vertical-align:top">${gv}</td>`:`<td style="${sty};vertical-align:top">${gv}</td><td style="${sty};vertical-align:top">${hs}</td>${nc>2?`<td style="${sty}"></td>`.repeat(nc-2):''}`;const last=k.rows[k.rows.length-1];last.parentNode.insertBefore(tr,last.nextSibling);k.rows.push(tr)};
    const dan=(k,gv,hs)=>{if(!k)return;let r=[...k.rows].reverse().find(tr=>tr.cells.length>=2&&tr.cells[0].colSpan===1);if(!r){dong(k,'- '+gv,'- '+hs);return}
     const a=document.createElement('span');a.setAttribute('data-th-add','');a.innerHTML='<br>- '+gv;r.cells[0].appendChild(a);const c=document.createElement('span');c.setAttribute('data-th-add','');c.innerHTML='<br>- '+hs;r.cells[1].appendChild(c)};
    if(sgk)dan(tim('kd'),`Cho HS mở SGK/giáo trình điện tử bài “${E(ten)}” (trình chiếu trang bài học), quan sát tranh, nêu nội dung bài.`,'Quan sát trang sách điện tử, nêu điều quan sát được.');
    mps.slice(0,3).forEach((x,i)=>dan(tim(i===0?'kp':i===1?'lt':'vd'),`Trình chiếu mô phỏng <i>“${E(x.ten)}”</i>${nls.length?' (NLS '+nls.map(n=>n[0]).join(', ')+')':''}: cho HS dự đoán, thay đổi dữ liệu trên mô phỏng, quan sát kết quả rồi rút ra nhận xét.`,'Dự đoán, thao tác mô phỏng (khi được mời), nêu nhận xét, kết luận.'));
    if(nls.length&&!mps.length)dan(tim('kp'),`(NLS ${nls.map(n=>n[0]).join(', ')}) Tổ chức cho HS ${nls.map(n=>n[1].toLowerCase()).join('; ')} phù hợp nội dung bài, có hướng dẫn của GV.`,'Thực hiện nhiệm vụ trên thiết bị số theo hướng dẫn; chia sẻ kết quả.');
    n1.forEach(x=>{const k=tim(x.hd);if(thcs)dong(k,the5512(x,b),'',true);else dong(k,`<b>*</b> (Tích hợp ${E(loi(x.ten))}) ${E(T(x.gv,b))}`,E(T(x.hs,b)))});
    n2.forEach(x=>{if(x.id==='nls'&&(mps.length||nls.length))return;dan(tim(x.hd),E(T(x.gv,b)),E(T(x.hs,b)))});pp.forEach(x=>dan(tim(x[2]),E(x[3]),E(x[4])))}
   if(!tb){/* khung 5512 dạng đoạn văn: Hoạt động N … a) b) c) d) */
    const h3=hdg(root,/^III\.\s/i);const all=[...root.querySelectorAll('p,ol,ul,div,table,h3')].filter(el=>!h3||(h3.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING));
    const ks=[];let cur=null;for(const el of all){if(el.tagName==='H3')break;if(cur&&cur.last.contains(el))continue;const bb=el.tagName==='P'&&el.querySelector('b');const tt=bb?bb.textContent:'';
     if(bb&&/^\s*Hoạt động\s*\d+/i.test(tt)){cur={loai:Object.keys(HDRE).find(k=>HDRE[k].test(tt))||'khac',els:[el],last:el};ks.push(cur)}else if(cur&&el.parentNode===cur.last.parentNode){cur.els.push(el);cur.last=el}}
    if(ks.length){const tim=l=>ks.filter(k=>k.loai===l).pop()||ks.filter(k=>k.loai==='vd').pop()||ks[ks.length-1];
     const sau=(k,html)=>{const w=document.createElement('div');w.setAttribute('data-th-add','');w.style.cssText='margin:6px 0 8px 14px;padding:6px 10px;border-left:3px solid #90caf9';w.innerHTML=html;k.last.parentNode.insertBefore(w,k.last.nextSibling);k.last=w};
     const dan2=(k,gv,hs)=>{const d=k.els.find(e=>/^\s*d\)/.test(e.textContent));const sp=document.createElement('span');sp.setAttribute('data-th-add','');sp.innerHTML=`<br>- GV: ${gv} HS: ${hs}`;(d||k.els[k.els.length-1]).appendChild(sp)};
     if(sgk)dan2(tim('kd'),`Cho HS mở SGK điện tử bài “${E(ten)}”, quan sát nội dung trang bài học.`,'Quan sát, nêu nội dung bài.');
     mps.slice(0,3).forEach((x,i)=>dan2(tim(i===0?'kp':i===1?'lt':'vd'),`Trình chiếu mô phỏng <i>“${E(x.ten)}”</i>${nls.length?' (NLS '+nls.map(n=>n[0]).join(', ')+')':''}, cho HS dự đoán, thay đổi dữ liệu, quan sát và rút ra nhận xét.`,'Dự đoán, thao tác mô phỏng, nêu nhận xét, kết luận.'));
     if(nls.length&&!mps.length)dan2(tim('kp'),`(NLS ${nls.map(n=>n[0]).join(', ')}) Tổ chức cho HS ${nls.map(n=>n[1].toLowerCase()).join('; ')} phù hợp nội dung bài.`,'Thực hiện nhiệm vụ trên thiết bị số, chia sẻ kết quả.');
     n1.forEach(x=>sau(tim(x.hd),the5512(x,b)));
     n2.forEach(x=>{if(x.id==='nls'&&(mps.length||nls.length))return;dan2(tim(x.hd),E(T(x.gv,b)),E(T(x.hs,b)))});pp.forEach(x=>dan2(tim(x[2]),E(x[3]),E(x[4])))}}
   /* 4) Tích hợp sâu: phụ lục phương án hoạt động */
   if(o.muc==='sau'&&n1.concat(n2).length){const pl=phuLuc(n1.concat(n2),b,thcs);if(!chen(root,/^IV\.\s/i,pl)){const w=document.createElement('div');w.innerHTML=pl;w.setAttribute('data-th-add','');root.appendChild(w)}}
   const mk=document.createElement('span');mk.setAttribute('data-th-goc','');mk.hidden=true;root.appendChild(mk)}
  catch(e){console.warn('tích hợp',e)}finally{_dang=false}}
 function apDungLai(){const out=$('#k-out');if(!out)return;if(_goc!=null&&out.querySelector('[data-th-goc]'))out.innerHTML=_goc;else if(out.innerHTML.trim())apDung()}
 window.TLGV_TH={apDung,LIB,NLS,goiY};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',dung);else dung();
})();
