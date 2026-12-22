/* baiviet.js – v15.9.329: TẠO BÀI VIẾT GIỚI THIỆU cho cộng tác viên (Facebook / Zalo / TikTok) + MẪU BÀI ĐĂNG (quản trị).
   Mỗi lần bấm ghép ngẫu nhiên: câu mở đầu đánh đúng nỗi lo của phụ huynh / thầy cô, phần dẫn, chức năng nổi bật, lợi ích, lời mời, hashtag.
   5 kiểu bài: liệt kê · câu chuyện · hỏi – đáp · trước/sau · checklist → bài khác nhau.
   Chỉ nêu chức năng CÓ THẬT trong phần mềm (đối chiếu giao diện bản 15.9.328), không trích lời khách hàng giả,
   không cam kết kết quả học tập, lời lẽ trung thực – không ép mua. */
(function () {
  const R = a => a[Math.floor(Math.random() * a.length)];
  const tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* {a|b|c} → chọn 1 */
  const spin = s => { let t = s, k = 0; while (/\{[^{}]*\}/.test(t) && k++ < 50) t = t.replace(/\{([^{}]*)\}/g, (_, x) => R(x.split('|'))); return t; };

  const TEN = '{Trợ lý Giáo viên & Phụ huynh|TRỢ LÝ GIÁO VIÊN & PHỤ HUYNH|ứng dụng Trợ lý Giáo viên & Phụ huynh}';

  /* ===== CHỨC NĂNG (đều có trong phần mềm) ===== */
  const CN = {
    tim: '🔎 Gõ tên bài {đang học|cần ôn} (VD: “phân số”, “Unit 5”, “Thánh Gióng”) là {mở ngay|có ngay} phiếu bài tập, đề kiểm tra, luyện tập, slide, mô phỏng {đúng bài đó|của đúng bài đó}.',
    nh: '📚 {Ngân hàng hơn 140.000 câu hỏi|Hơn 140.000 câu hỏi} {theo từng lớp, từng môn, từng bài|sắp theo lớp – môn – bài} từ lớp 1 đến lớp 9, bám {sách Kết nối tri thức|chương trình GDPT 2018 – bộ Kết nối tri thức}.',
    pbt: '📝 Phiếu bài tập {tạo trong vài giây|chỉ vài thao tác}: chọn lớp, môn, bài là có phiếu, {nhiều câu có hình vẽ, sơ đồ minh hoạ|có cả sơ đồ, hình minh hoạ}, tải Word hoặc in ngay.',
    sodo: '📐 Toán có lời văn được {vẽ sẵn sơ đồ đoạn thẳng|kèm sơ đồ trực quan} – con {nhìn là thấy cách giải|hiểu bản chất thay vì học thuộc}.',
    pin: '🔒 Đáp án được {khoá bằng mã PIN|ẩn bằng mã PIN}: con {phải tự làm trước|không xem trước được}, bố mẹ {mở ra chấm sau|nhập mã để đối chiếu}.',
    mp: '🧪 {Hàng trăm mô phỏng, thí nghiệm tương tác|Mô phỏng và bài học 3D} theo bài SGK: con {tự gieo hạt, đổ nước, kéo thanh trượt|tự tay làm thí nghiệm}, {dự đoán – quan sát – kiểm tra|dự đoán rồi kiểm tra kết quả}.',
    lv: '✍️ Luyện viết chữ trên {vở ô li chuẩn 4 – 5 ô li|vở ô li đúng mẫu}: nét cơ bản, chữ cái, chữ hoa, chữ số, hoặc {nhập câu bất kì|tự nhập từ, câu} – có chữ mẫu để tô theo, in ra dùng ngay.',
    dt: '⚔️ Đấu trường tri thức: {thi theo thời gian, đúng nhiều – nhanh hơn là thắng|thi đua tính giờ}, có cấp độ, huy hiệu, câu hỏi {bám đúng phần đang học|đúng bài đang học}.',
    rcv: '🔔 Rung chuông vàng: có nhạc nền, đồng hồ đếm giờ, {đọc câu hỏi bằng giọng nói|có giọng đọc câu hỏi} – {chiếu lên tivi cả nhà cùng chơi|hợp chiếu lên màn hình lớn cho cả lớp}.',
    slide: '🖥️ Slide bài học theo đúng tên bài SGK – {bố mẹ mở trên điện thoại, tivi để giảng lại cho con|trình chiếu được ngay}.',
    de: '🧾 Đề kiểm tra {giữa kì, cuối kì|theo kì} có {bản đặc tả|ma trận, bản đặc tả}, câu hỏi {ghi rõ mức độ|phân mức M1 – M2 – M3}, {có hình vẽ minh hoạ|kèm hình vẽ}, tối đa 4 mã đề.',
    cc: '🎓 Ôn kiến thức cuối cấp {lớp 5 lên 6 và lớp 9 lên 10|5–6 và 9–10}: chọn lớp cuối cấp là {tự chọn đủ nội dung ôn|tự tích đủ nội dung}.',
    lt: '📱 Luyện tập ngay trên {điện thoại, máy tính bảng, máy tính|mọi thiết bị có trình duyệt} – {không cần cài đặt|mở web là dùng}.',
    kq: '📊 Kết quả {lưu lại theo từng lần làm|được lưu}, {thấy rõ phần con đã vững, phần cần ôn thêm|biết con hổng ở đâu để ôn đúng chỗ}.',
    ta: '🇬🇧 Tiếng Anh theo {từng Unit|từng bài} sách Global Success, ôn {đúng bài trên lớp|đúng chỗ}.',
    yeu: '🌱 Phiếu {phụ đạo học sinh cần hỗ trợ|củng cố cho học sinh yếu} và phiếu {nâng cao bồi dưỡng học sinh giỏi|bồi dưỡng học sinh giỏi}, chia rõ mức độ.',
    khbd: '🗂️ Soạn kế hoạch bài dạy {chỉ một cú bấm|trong vài giây}: đủ yêu cầu cần đạt, đồ dùng, các hoạt động, {gắn học liệu số, mô phỏng|có học liệu số đi kèm} – tải file Word để {chỉnh theo lớp mình|thầy cô sửa tự do}.',
    bgdt: '🎬 Bài giảng điện tử dựng sẵn {theo tiết 35 phút|đúng thời lượng tiết học}: Khởi động – Khám phá – Luyện tập – Vận dụng, {mở mô phỏng ngay trên slide|có lời giảng}, trình chiếu toàn màn hình.',
    nx: '💬 Nhận xét học sinh theo Thông tư 27: {dán danh sách và mức là có lời nhận xét cho từng em|có ngay gợi ý nhận xét cả lớp}, {gửi cho phụ huynh|xuất Excel, Word}.',
    giao: '📤 Giao bài {online cho cả lớp|cho lớp hoặc cho con}, {hoặc giao bài làm trên giấy rồi chụp ảnh nộp|làm trên giấy cũng được – chụp ảnh nộp bài}.',
    ql: '🏫 Quản lý lớp, sổ đánh giá, điểm danh, thời khoá biểu, thống kê lớp – {gom gọn trong một ứng dụng|ở cùng một nơi}.'
  };

  /* ===== CHỦ ĐỀ – đánh đúng tâm lý người đọc ===== */
  const CD = {
    ph: { ten: 'Phụ huynh kèm con học ở nhà', ai: 'ph',
      mo: ['{Tối nào cũng hỏi “Con học bài chưa?” mà không biết con hiểu bài đến đâu?|Đi làm cả ngày, tối về muốn kèm con mà không biết bắt đầu từ đâu?|Kèm con học xong cả nhà cùng mệt, con thì khóc, bố mẹ thì nóng?}',
           '{Chương trình mới khác xa hồi mình đi học – bố mẹ kèm con kiểu gì cho đúng?|Con mang bài về, bố mẹ cũng phải mở sách ra đọc lại mới hướng dẫn được?}'],
      dan: ['{Mình chia sẻ|Gửi bố mẹ} ' + TEN + ' – {trợ thủ|công cụ} giúp {kèm con nhẹ nhàng hơn|bố mẹ đồng hành cùng con dễ dàng hơn} mỗi tối:'],
      cn: ['tim', 'pbt', 'pin', 'sodo', 'slide', 'mp', 'kq', 'lv'],
      loi: ['{Mỗi tối 15–20 phút, đúng bài con học, bố mẹ đỡ phải đoán.|Con có bài luyện đúng chỗ, bố mẹ có cách kiểm tra rõ ràng – cả nhà nhẹ nhõm hơn.}'] },
    hieu: { ten: 'Con học thuộc mà không hiểu', st: ['Mình từng thấy cảnh con khóc vì bài toán có lời văn, bố mẹ thì bất lực vì giải thích mãi không xong.','Con làm đúng cả trang bài mẫu, đến bài kiểm tra đổi số một chút là bí – chuyện này không hiếm.'], ai: 'ph',
      mo: ['{Con làm đúng bài mẫu, đổi đề một chút là không làm được?|Bài toán có lời văn, con đọc đi đọc lại vẫn không biết làm phép tính gì?|Học trước quên sau – vì con chưa thật sự hiểu bài?}'],
      dan: [TEN + ' {giúp con nhìn thấy bài học|biến bài học thành hình ảnh dễ hiểu}:'],
      cn: ['sodo', 'mp', 'slide', 'pbt', 'pin', 'kq'],
      loi: ['{Hiểu được bản chất thì con tự làm được, không cần học thuộc từng dạng.|Nhìn thấy – làm thử – tự kiểm tra: con nhớ lâu hơn hẳn.}'] },
    mh: { ten: 'Con mê điện thoại, tivi', st: ['Bữa tối, mỗi người một chiếc điện thoại – cảnh quen thuộc ở nhiều gia đình.','Giằng co chuyện “thêm 5 phút nữa thôi” với con chắc bố mẹ nào cũng từng trải qua.'], ai: 'ph',
      mo: ['{Con cứ cầm điện thoại là xem video, chơi game?|Cấm màn hình thì khó, cho xem thì lo?|Sao không để chính chiếc điện thoại giúp con học?}'],
      dan: ['{Thay vì cấm hẳn|Một cách nhẹ nhàng hơn}, bố mẹ thử cho con {dùng màn hình để học|học bằng chính thứ con thích} với ' + TEN + ':'],
      cn: ['mp', 'dt', 'rcv', 'slide', 'lt', 'kq'],
      loi: ['{Vẫn là màn hình, nhưng là màn hình có bài học, có thí nghiệm, có thi đua.|Bố mẹ chọn bài, con vừa chơi vừa học – thời gian màn hình có ích hơn.}'] },
    choi: { ten: 'Vừa học vừa chơi', ai: 'ph',
      mo: ['{Con ngại học nhưng mê gameshow?|Ôn bài mà như chơi Rung chuông vàng – con có thích không?|Biến giờ ôn bài thành giờ chơi của cả nhà.}'],
      dan: [TEN + ' có {các trò chơi học tập|chế độ thi đua} {sinh động|cuốn hút}:'],
      cn: ['rcv', 'dt', 'mp', 'lt', 'kq'],
      loi: ['{Học mà vui, con nhớ bài lâu hơn.|Cả nhà cùng chơi, cùng ôn – vừa gắn kết vừa hiệu quả.}'] },
    chu: { ten: 'Luyện chữ đẹp cho con', st: ['Ngày con vào lớp 1, điều nhiều bố mẹ lo nhất là nét chữ của con.','Cầm vở của con lên, thấy chữ to chữ nhỏ, bố mẹ vừa thương vừa lo.'], ai: 'ph',
      mo: ['{Chữ con viết to nhỏ không đều, sai nét?|Con vào lớp 1, bố mẹ muốn con viết đúng mẫu ngay từ đầu?|Tìm vở luyện chữ đúng mẫu ô li mà không biết mua ở đâu?}'],
      dan: ['{Bố mẹ có thể tự in vở luyện chữ cho con|Gợi ý bố mẹ} với mục Luyện viết chữ của ' + TEN + ':'],
      cn: ['lv', 'pbt', 'tim', 'lt'],
      loi: ['{Mỗi ngày một trang ô li, chữ con đều dần lên.|In đúng phần con cần luyện, không lãng phí.}'] },
    on: { ten: 'Ôn thi giữa kì / cuối kì', ai: 'ph',
      mo: ['{Còn ít ngày nữa là kiểm tra – ôn sao cho trúng, cho đủ?|Mùa kiểm tra sắp tới, con đã ôn đủ các bài chưa?|Ôn thi học kì mà chưa có bộ đề phù hợp?}'],
      dan: ['{Gợi ý bố mẹ và thầy cô|Chia sẻ công cụ ôn tập}: ' + TEN + ' có:'],
      cn: ['de', 'pbt', 'pin', 'tim', 'kq', 'nh'],
      loi: ['{Ôn theo từng bài, làm đề thử, xem lại câu sai – vào phòng thi tự tin hơn.|Biết chỗ yếu để bù trước khi kiểm tra.}'] },
    cc: { ten: 'Ôn cuối cấp lên lớp 6, lớp 10', st: ['Năm cuối cấp luôn là năm cả nhà hồi hộp nhất.','Lên lớp 6, lên lớp 10 – bước chuyển lớn mà con cần chuẩn bị vững.'], ai: 'ph',
      mo: ['{Con sắp lên lớp 6 – bố mẹ đã chuẩn bị gì cho con chưa?|Năm cuối cấp, kiến thức cả cấp học dồn lại – ôn từ đâu?|Lớp 9 rồi, ôn thi vào 10 thế nào cho có hệ thống?}'],
      dan: [TEN + ' {có mục ôn riêng cho năm cuối cấp|đã có phần ôn tập cuối cấp}:'],
      cn: ['cc', 'de', 'pbt', 'pin', 'kq', 'nh'],
      loi: ['{Ôn có hệ thống, con bước vào cấp học mới vững vàng hơn.|Chọn lớp cuối cấp là có đủ nội dung ôn, bố mẹ không phải tự gom.}'] },
    gv: { ten: 'Thầy cô giảm việc soạn bài', ai: 'gv',
      mo: ['{Thầy cô mất cả buổi tối chỉ để soạn một kế hoạch bài dạy?|Cuối tuần vẫn ngồi gõ đề, căn chỉnh Word?|Soạn bài, ra đề, nhận xét – việc giấy tờ chiếm hết thời gian dành cho học trò?}'],
      dan: ['{Xin giới thiệu tới thầy cô|Gửi thầy cô} ' + TEN + ' – {bớt việc thủ công, thêm thời gian cho học trò|trợ lý chuẩn bị bài dạy}:'],
      cn: ['khbd', 'bgdt', 'de', 'pbt', 'nx', 'mp', 'giao', 'ql'],
      loi: ['{Chuẩn bị một tiết dạy chỉ còn vài phút, thầy cô dành tâm sức cho từng em.|Bớt việc lặp lại, thêm thời gian sáng tạo bài giảng.}'] },
    bg: { ten: 'Bài giảng điện tử & mô phỏng', st: ['Một tiết học sinh động cần hình ảnh, thí nghiệm, trò chơi – nhưng thời gian chuẩn bị thì có hạn.','Nhiều trường chưa đủ dụng cụ thí nghiệm cho mọi bài Khoa học.'], ai: 'gv',
      mo: ['{Làm một bài giảng PowerPoint mất cả buổi?|Muốn tiết học sinh động mà không có thời gian làm slide?|Giờ Khoa học không có đủ dụng cụ thí nghiệm?}'],
      dan: [TEN + ' {có sẵn cho thầy cô|giúp thầy cô}:'],
      cn: ['bgdt', 'mp', 'khbd', 'slide', 'rcv'],
      loi: ['{Học sinh được nhìn, được dự đoán, được kiểm tra – tiết học sôi nổi hơn.|Mở là dạy, không phải dựng slide từ đầu.}'] },
    de: { ten: 'Ra đề kiểm tra đúng quy định', st: ['Mùa kiểm tra, nhiều thầy cô thức đến khuya để làm ma trận, đặc tả, căn chỉnh từng câu.','Một bộ đề đúng quy định không chỉ là câu hỏi – còn ma trận, đặc tả, phân mức, đáp án.'], ai: 'gv',
      mo: ['{Ra đề cuối kì phải có ma trận, đặc tả, phân mức – làm tay mất cả ngày?|Đề kiểm tra phải đúng Thông tư 27, Công văn 7991 – thầy cô có cần trợ lý?}'],
      dan: ['Với ' + TEN + ':'],
      cn: ['de', 'pbt', 'nh', 'pin', 'giao', 'yeu'],
      loi: ['{Có khung đề chuẩn, thầy cô chỉ cần xem lại và chỉnh theo lớp mình.|Đề có đặc tả rõ ràng, nhiều mã đề – chuẩn bị nhanh mà vẫn chặt chẽ.}'] },
    nx: { ten: 'Nhận xét & quản lý lớp', st: ['Cuối kì, nhiều thầy cô ngồi viết nhận xét cho cả lớp đến tận khuya.','Viết nhận xét cho từng em sao cho đúng mức, không trùng lặp – việc nhỏ mà tốn rất nhiều thời gian.'], ai: 'gv',
      mo: ['{Cuối kì viết nhận xét cho cả lớp, câu nào cũng na ná nhau?|Viết nhận xét Thông tư 27 cho 35 em mất cả buổi?}'],
      dan: [TEN + ' {làm giúp thầy cô phần việc này|có sẵn}:'],
      cn: ['nx', 'ql', 'giao', 'kq', 'de'],
      loi: ['{Lời nhận xét có gợi ý, thầy cô chỉnh lại cho sát từng em.|Đỡ việc giấy tờ, thêm thời gian cho học trò.}'] },
    thcs: { ten: 'Học sinh THCS (lớp 6–9)', ai: 'ph',
      mo: ['{Lên THCS nhiều môn hơn, kiến thức nặng hơn – con ôn thế nào cho kịp?|Môn KHTN khó, con không hình dung được nguyên tử, phản ứng, lực?}'],
      dan: [TEN + ' {có đủ nội dung|đã có} cho học sinh lớp 6–9:'],
      cn: ['mp', 'nh', 'de', 'tim', 'cc', 'ta'],
      loi: ['{Luyện đều các môn, chuẩn bị tốt cho kiểm tra và thi vào lớp 10.|Một ứng dụng cho cả 4 năm THCS.}'] },
    ta: { ten: 'Tiếng Anh theo từng Unit', ai: 'ph',
      mo: ['{Con học Tiếng Anh trên lớp, về nhà ôn ở đâu cho đúng bài?|Từ vựng Tiếng Anh học trước quên sau?}'],
      dan: [TEN + ' có phần Tiếng Anh {bám sát từng Unit|theo từng bài trong sách}:'],
      cn: ['ta', 'tim', 'pbt', 'dt', 'kq'],
      loi: ['{Ôn đều mỗi ngày một ít, con tự tin hơn trên lớp.|Học đúng bài, ôn đúng chỗ.}'] }
  };

  /* lời mời – nhẹ nhàng, minh bạch */
  const MOI = [
    '👉 {Dùng thử miễn phí 10 ngày|Trải nghiệm miễn phí 10 ngày} – ngày đầu {dùng ngay, chưa cần đăng ký|mở là dùng, chưa cần đăng ký}:',
    '🎁 Miễn phí 10 ngày đầu, {đăng ký bằng số điện thoại|chỉ cần số điện thoại}; {thấy hợp hãy dùng tiếp|dùng thấy phù hợp mới cần gia hạn}:',
    '📌 {Mở trên điện thoại hoặc máy tính|Không cần cài đặt}, dùng thử 10 ngày tại:'
  ];
  const GIA = ['💡 Sau thời gian dùng thử, {chỉ từ 66.000đ/tháng|mỗi tháng chỉ từ 66.000đ} cho {mọi chức năng|đầy đủ chức năng}, không phát sinh chi phí khác.', ''];

  const TAG_TH = ['#TroLyGiaoVien', '#TroLyGiaoVienPhuHuynh', '#trolygiaovienonline'];
  const TAG = ['#GiaoDuc', '#HocTot', '#HocTap', '#HocOnline', '#HocTaiNha', '#KemConHoc', '#DayConHoc', '#OnTap', '#LuyenTap', '#BaiTap', '#PhieuBaiTap', '#DeKiemTra', '#DeThi', '#NganHangCauHoi', '#TieuHoc', '#THCS', '#HocSinh', '#PhuHuynh', '#GiaoVien', '#GDPT2018', '#ChuongTrinhMoi', '#KetNoiTriThuc', '#UngDungHocTap', '#ChuyenDoiSoGiaoDuc', '#HocMaChoi', '#TuHoc'];
  const TAG_LOP_TH = ['#Lop1', '#Lop2', '#Lop3', '#Lop4', '#Lop5'], TAG_LOP_CS = ['#Lop6', '#Lop7', '#Lop8', '#Lop9'];
  const TAG_MON = ['#Toan', '#TiengViet', '#NguVan', '#TiengAnh', '#KhoaHoc', '#KHTN', '#LichSuDiaLi', '#TinHoc'];
  const TAG_CD = {
    ph: ['#PhuHuynh', '#KemConHoc', '#DayConHoc', '#NuoiDayCon', '#BoMeThongThai', '#HocTaiNha'],
    hieu: ['#HocHieuBanChat', '#ToanCoLoiVan', '#SoDoDoanThang', '#HocTrucQuan', '#KemConHoc'],
    mh: ['#ThoiGianManHinh', '#HocMaChoi', '#NuoiDayCon', '#ConNghienDienThoai', '#HocTrucQuan'],
    choi: ['#VuaHocVuaChoi', '#RungChuongVang', '#TroChoiHocTap', '#HocMaChoi'],
    chu: ['#LuyenChuDep', '#VoOLi', '#LuyenVietChu', '#Lop1', '#ChuDep'],
    on: ['#OnThi', '#OnThiHocKi', '#DeThiGiuaKi', '#DeThiCuoiKi', '#LuyenDe'],
    cc: ['#OnThiVao6', '#OnThiVao10', '#Lop5', '#Lop9', '#OnTapCuoiCap'],
    gv: ['#GiaoVien', '#SoanBai', '#KeHoachBaiDay', '#GiaoVienTieuHoc', '#GiaoVienTHCS', '#CongCuDayHoc'],
    bg: ['#BaiGiangDienTu', '#MoPhong3D', '#ThiNghiemAo', '#DayHocTrucQuan', '#CongCuDayHoc'],
    de: ['#DeKiemTra', '#MaTranDe', '#BanDacTa', '#ThongTu27', '#CongVan7991'],
    nx: ['#NhanXetHocSinh', '#ThongTu27', '#QuanLyLopHoc', '#SoDanhGia'],
    thcs: ['#THCS', '#KHTN', '#OnThiVao10', '#Lop6', '#Lop7', '#Lop8', '#Lop9'],
    ta: ['#TiengAnh', '#HocTiengAnh', '#GlobalSuccess', '#TuVungTiengAnh']
  };

  /* chọn danh sách chức năng: ưu tiên của chủ đề + vài chức năng khác */
  /* chức năng hợp từng nhóm người đọc */
  const CHI_GV = ['khbd', 'bgdt', 'nx', 'ql'], CHI_PH = ['pin', 'sodo', 'kq', 'lt', 'cc', 'slide'];
  const hop = (c, x) => c.ai === 'gv' ? CHI_PH.indexOf(x) < 0 : CHI_GV.indexOf(x) < 0;
  function chonCN(c, so) {
    const own = c.cn.filter(x => hop(c, x)), uu = tron(own.slice(0, 5)).slice(0, Math.min(so, 3));
    const them = tron(own.slice(5).concat(Object.keys(CN).filter(x => c.cn.indexOf(x) < 0 && hop(c, x))));
    return tron(uu.concat(them.slice(0, Math.max(0, so - uu.length))));
  }
  const hashtag = (k, so) => {
    const lop = (k === 'thcs' || k === 'cc') ? tron(TAG_LOP_CS).slice(0, 2) : tron(TAG_LOP_TH.concat(TAG_LOP_CS)).slice(0, 2);
    return [...new Set(TAG_TH.slice(0, 2).concat(tron(TAG_CD[k] || []).slice(0, 5), lop, tron(TAG_MON).slice(0, 2), tron(TAG)))].slice(0, so).join(' ');
  };

  /* ===== 5 KIỂU BÀI ===== */
  const KIEU = {
    /* liệt kê chức năng */
    list(c, cns) { return [spin(R(c.mo)), spin(R(c.dan)), cns.map(x => spin(CN[x])).join('\n'), spin(R(c.loi))]; },
    /* câu chuyện ngắn – kể theo ngôi người giới thiệu, không bịa nhân vật khách hàng */
    story(c, cns) {
      const mo = spin(c.st ? R(c.st) : (c.ai === 'gv' ? '{Nhiều thầy cô kể với mình: soạn xong bài thì đã khuya, sáng mai lại lên lớp sớm.|Mình hiểu cảm giác ôm laptop đến khuya chỉ để căn chỉnh một trang đề.}' : '{Có bao giờ bố mẹ ngồi cạnh con cả tiếng, cuối cùng con vẫn chưa hiểu, cả nhà đều mệt?|Nhiều bố mẹ nói với mình: tối về muốn kèm con lắm, nhưng mở sách ra không biết bắt đầu từ đâu.}'));
      return [mo, spin(R(c.mo)), spin('{Vì vậy mình muốn giới thiệu|Đó là lý do mình chia sẻ} ' + TEN + '. {Điều mình thích nhất|Mấy điểm đáng giá nhất}:'), cns.slice(0, 4).map(x => spin(CN[x])).join('\n'), spin(R(c.loi))];
    },
    /* hỏi – đáp */
    qa(c, cns) {
      const q = c.ai === 'gv' ? ['❓ Có mất công cài đặt không?', '✅ Không. Mở trình duyệt trên máy tính, điện thoại là dùng.', '❓ Có đúng chương trình mình đang dạy không?', '✅ Bám sách Kết nối tri thức, lớp 1 – 9, tên bài đúng như SGK.']
        : ['❓ Bố mẹ không giỏi mọi môn có dùng được không?', '✅ Được. Chỉ cần gõ tên bài con học, hệ thống mở đúng phiếu, đề, slide của bài đó.', '❓ Con có xem trước đáp án không?', '✅ Không. Đáp án được khoá bằng mã PIN, bố mẹ mở ra chấm.'];
      return [spin(R(c.mo)), spin(R(c.dan)), cns.slice(0, 3).map(x => spin(CN[x])).join('\n'), q.join('\n')];
    },
    /* trước / sau */
    ts(c, cns) {
      const truoc = c.ai === 'gv' ? '{Trước: soạn bài, gõ đề, căn Word, viết nhận xét – mất cả buổi tối.|Trước: mỗi tiết dạy phải tự dựng slide, tự tìm hình, tự làm đề.}'
        : '{Trước: tối nào cũng loay hoay tìm bài cho con, con làm xong không biết đúng sai.|Trước: con học thuộc, đổi dạng là không làm được, bố mẹ thì giải thích mãi không xong.}';
      const sau = c.ai === 'gv' ? '{Bây giờ: chọn bài – bấm một nút – có kế hoạch bài dạy, bài giảng, đề kiểm tra để chỉnh sửa.|Bây giờ: mở là có bài giảng, mô phỏng, đề – thầy cô chỉ cần xem lại.}'
        : '{Bây giờ: gõ tên bài là có phiếu đúng bài, có sơ đồ, có thí nghiệm 3D, đáp án khoá PIN.|Bây giờ: con tự luyện, tự xem mô phỏng, bố mẹ chỉ cần mở đáp án chấm.}';
      return [spin(R(c.mo)), '❌ ' + spin(truoc) + '\n✅ ' + spin(sau), spin('{Đó là cách|Đó là điều} ' + TEN + ' {giúp được|đang giúp}:'), cns.slice(0, 4).map(x => spin(CN[x])).join('\n')];
    },
    /* checklist */
    ck(c, cns) {
      return [spin(R(c.mo)), spin('{Checklist|Bố mẹ, thầy cô thử đánh dấu xem} – {cần gì có nấy|những thứ có sẵn} trong ' + TEN + ':'), cns.map(x => '☑️ ' + spin(CN[x]).replace(/^\S+\s/, '')).join('\n'), spin(R(c.loi))];
    }
  };

  let _cuoi = '';
  window.BV_CHU_DE = Object.keys(CD).map(k => ({ ma: k, ten: CD[k].ten }));
  /* o: {chuDe:''|mã, nenTang:'fb'|'zalo'|'tiktok', link, ten, sdt} */
  window.taoBaiViet = function (o) {
    o = o || {};
    for (let lan = 0; lan < 8; lan++) {
      const k = CD[o.chuDe] ? o.chuDe : R(Object.keys(CD)), c = CD[k], nt = o.nenTang || 'fb';
      const soCN = nt === 'tiktok' ? 3 : nt === 'zalo' ? 4 : 4 + Math.floor(Math.random() * 3);
      const cns = chonCN(c, soCN);
      const lh = [o.ten, o.sdt].filter(Boolean).join(' – ');
      const soTag = nt === 'zalo' ? 8 : nt === 'tiktok' ? 10 : 15;
      let p;
      if (nt === 'tiktok') p = [spin(R(c.mo)), cns.map(x => spin(CN[x])).join('\n')];
      else p = KIEU[R(nt === 'zalo' ? ['list', 'qa', 'ts'] : Object.keys(KIEU))](c, cns);
      if (nt !== 'tiktok' && Math.random() < .5) p.push(spin('✅ {Dùng cho học sinh lớp 1 – 9, cả Tiểu học và THCS|Tiểu học và THCS (lớp 1 – 9)}, {chạy trên điện thoại, máy tính bảng, máy tính|mở trình duyệt là dùng}.'));
      const gia = nt === 'tiktok' ? '' : spin(R(GIA));
      p.push(spin(R(MOI)) + '\n🔗 ' + (o.link || 'trolygiaovienonline.vn') + (lh ? '\n📞 ' + spin('{Tư vấn|Hỗ trợ|Liên hệ}') + ': ' + lh : '') + (gia ? '\n' + gia : ''));
      p.push(hashtag(k, soTag));
      const t = p.filter(Boolean).join('\n\n');
      if (t !== _cuoi) { _cuoi = t; return { text: t, chuDe: c.ten }; }
    }
    return { text: _cuoi, chuDe: '' };
  };

  /* ===== MẪU BÀI ĐĂNG cho công cụ đăng bài (chỉ tài khoản quản trị) =====
     Xuất dạng spintax {a|b|c}: 4 trường – câu mở đầu, câu kết, kho bài viết (===BAI===), kho bình luận (===CMT===).
     Bình luận: lịch sự, không chèn link, không nhận là phụ huynh/khách hàng, không bịa trải nghiệm – nói thật là người làm công cụ,
     mời xem trang cá nhân một cách nhẹ nhàng. */
  const MO_CHAO = ['Chào các bố mẹ', 'Xin chào các bậc phụ huynh', 'Chào cả nhà', 'Chào thầy cô và các bố mẹ', 'Gửi các bố mẹ đang có con học Tiểu học, THCS', 'Chào mọi người', 'Xin chào thầy cô', 'Gửi các bố mẹ có con lớp 1 – 9', 'Gửi thầy cô đang dạy chương trình mới'];
  const MO_DAN = ['mình chia sẻ một công cụ giúp kèm con học ở nhà nhẹ nhàng hơn', 'bố mẹ nào tối nào cũng loay hoay tìm bài cho con thì tham khảo nhé', 'chia sẻ một cách để con hiểu bài bằng hình ảnh, sơ đồ và thí nghiệm 3D',
    'mình giới thiệu ứng dụng giúp con ôn bài theo đúng từng bài học trên lớp', 'có cách để bố mẹ biết con đang vững phần nào, cần ôn phần nào', 'mình gửi thầy cô công cụ soạn kế hoạch bài dạy, bài giảng, đề kiểm tra chỉ vài cú bấm',
    'bố mẹ nào đang tìm tài liệu ôn tập đúng sách Kết nối tri thức thì xem nhé', 'mình xin phép chia sẻ công cụ học tập mình đang phát triển cho học sinh lớp 1 đến lớp 9', 'thầy cô cần bài giảng điện tử có sẵn mô phỏng thì tham khảo ạ'];
  const KET = [['Bố mẹ quan tâm cứ để lại bình luận hoặc nhắn riêng để mình gửi thêm thông tin nhé.', 'Cần trao đổi thêm về cách dùng cho con, phụ huynh cứ nhắn mình ạ.', 'Ai cần hướng dẫn chi tiết cứ nhắn mình, mình hỗ trợ ngay.'],
    ['Cảm ơn các bố mẹ đã đọc bài chia sẻ.', 'Cảm ơn thầy cô và các bố mẹ đã theo dõi.', 'Chúc các con học tốt, bố mẹ nhẹ lòng hơn mỗi tối.'],
    ['Thầy cô cần dùng thử cho lớp mình cứ nhắn để mình hướng dẫn ạ.', 'Mọi thắc mắc bố mẹ cứ để lại bình luận, mình trả lời từng người.', 'Bố mẹ cần mình gợi ý cách dùng theo lớp của con thì nhắn nhé.'],
    ['Dùng thử miễn phí 10 ngày, thấy hợp thì hãy dùng tiếp nhé.', 'Cứ trải nghiệm 10 ngày trước, phù hợp với con thì dùng tiếp ạ.', 'Ngày đầu mở là dùng, chưa cần đăng ký – bố mẹ cứ thử rồi tự đánh giá.'],
    ['Chúc cả nhà một tuần học tập vui vẻ!', 'Chúc các con ôn tập thật tốt!', 'Chúc thầy cô và các con một năm học nhẹ nhàng, hiệu quả!']];
  const CM_A = [['Bài chia sẻ hữu ích quá', 'Đọc thấy rất thực tế', 'Nội dung rất thiết thực', 'Chia sẻ rất có tâm'],
    ['Có sơ đồ, có hình thì con dễ hiểu hơn hẳn', 'Biết con hổng phần nào thì ôn mới trúng', 'Mỗi tối luyện một ít đúng bài trên lớp là hợp lý', 'Đáp án khoá lại để con tự làm trước là ý hay'],
    ['Giảm được việc giấy tờ thì thầy cô có thêm thời gian cho học trò', 'Có bài giảng sẵn để chỉnh thì đỡ vất vả hẳn', 'Đề có đặc tả, phân mức sẵn là điều nhiều thầy cô cần', 'Viết nhận xét cả lớp nhanh hơn thì cuối kì nhẹ hẳn'],
    ['Cách này áp dụng cho con ở nhà rất hợp', 'Ý này rất đáng để bố mẹ tham khảo', 'Mình rất đồng tình với góc nhìn này', 'Lưu lại để áp dụng dần'],
    ['Học mà có trò chơi thì các con hào hứng hơn hẳn', 'Được tự làm thí nghiệm thì các con nhớ lâu', 'Cho con dùng màn hình để học thay vì chỉ xem video cũng là cách hay', 'Ôn đúng chương trình trên lớp thì con đỡ quá tải']];
  const CM_B = [['mình đang làm công cụ ra phiếu, đề ôn tập theo từng bài cho học sinh Tiểu học, THCS', 'mình cũng đang phát triển ứng dụng hỗ trợ học tập theo chương trình mới', 'mình là người làm học liệu và công cụ ôn tập cho các con'],
    ['mình hay chia sẻ phiếu luyện tập theo từng bài trên trang cá nhân', 'trên trang cá nhân mình có chia sẻ thêm cách giúp con tự ôn ở nhà', 'mình thường đăng gợi ý ôn tập theo chủ đề trên trang cá nhân'],
    ['mình cũng đang làm các mô phỏng, thí nghiệm 3D theo bài trong SGK', 'mình cũng đang soạn bộ câu hỏi ôn tập theo lớp, theo môn', 'mình làm về mảng hỗ trợ dạy học và ôn luyện cho học sinh']];
  const CM_C = [['ai cần tham khảo thì ghé trang cá nhân mình', 'bố mẹ nào quan tâm có thể xem thêm ở trang cá nhân mình', 'thầy cô, bố mẹ cần thì xem thêm trên trang cá nhân mình'],
    ['nếu thấy hữu ích mình cùng trao đổi thêm', 'rất vui được trao đổi thêm với mọi người', 'mong được học hỏi thêm từ mọi người']];
  const sp = a => '{' + a.join('|') + '}';
  window.taoMauDang = function (o) {
    o = o || {};
    const nMo = Math.max(1, Math.min(200, o.soMo || 20)), nKet = Math.max(1, Math.min(200, o.soKet || 20)), nBai = Math.max(1, Math.min(300, o.soBai || 30)), nCmt = Math.max(1, Math.min(500, o.soCmt || 50));
    const duy = (n, f) => { const S = new Set(); let k = 0; while (S.size < n && k++ < n * 40) S.add(f()); return [...S]; };
    const mo = duy(nMo, () => sp(tron(MO_CHAO).slice(0, 3)) + ', ' + sp(tron(MO_DAN).slice(0, 2 + Math.floor(Math.random() * 2))) + ':');
    const ket = duy(nKet, () => tron(KET).slice(0, 2).map(g => sp(tron(g).slice(0, 2 + Math.floor(Math.random() * 2)))).join(' '));
    const link = o.link || 'trolygiaovienonline.vn';
    /* kho bài viết: giữ spintax để công cụ tự trộn tiếp; xoay vòng 5 kiểu bài */
    const kieuDs = ['list', 'story', 'qa', 'ts', 'ck'];
    const bai = duy(nBai, () => {
      const k = R(Object.keys(CD)), c = CD[k], cns = chonCN(c, 4 + Math.floor(Math.random() * 3));
      const keep = s => s; /* không spin – giữ {a|b} */
      const p = kieuDs.indexOf('list') >= 0 && Math.random() < .5
        ? [R(c.mo), R(c.dan), cns.map(x => CN[x]).join('\n'), R(c.loi)]
        : KIEU[R(kieuDs)](c, cns);
      return p.map(keep).concat([R(MOI) + '\n🔗 ' + link + (o.lienHe ? '\n📞 ' + o.lienHe : '') + '\n' + GIA[0], hashtag(k, 15)]).join('\n');
    });
    const cmt = duy(nCmt, () => {
      const a = sp(tron(R(CM_A)).slice(0, 2 + Math.floor(Math.random() * 2))), r = Math.random();
      if (r < .25) return a + ', ' + sp(tron(CM_C[1]).slice(0, 2)) + ' {ạ|nhé}!';
      if (r < .4) return a + '. {Cảm ơn bạn đã chia sẻ|Cảm ơn bài viết hữu ích|Cảm ơn chia sẻ của bạn} ạ!';
      const b = sp(tron(R(CM_B)).slice(0, 2));
      return a + ', ' + b + (Math.random() < .8 ? ', ' + sp(tron(CM_C[0]).slice(0, 2)) : '') + ' {ạ|nhé}!';
    });
    return { mo: mo.join('\n'), ket: ket.join('\n'), bai: bai.join('\n===BAI===\n'), cmt: cmt.join('\n===CMT===\n'), so: [mo.length, ket.length, bai.length, cmt.length] };
  };
})();
