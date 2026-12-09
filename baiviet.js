/* baiviet.js – v15.9.109: TẠO BÀI VIẾT GIỚI THIỆU cho cộng tác viên (Facebook / Zalo / TikTok).
   Mỗi lần bấm ghép ngẫu nhiên: câu mở đầu, phần dẫn, các chức năng nổi bật, lợi ích, lời mời, hashtag → bài khác nhau.
   Nội dung chỉ nêu chức năng CÓ THẬT trong phần mềm, không trích lời khách hàng giả, không cam kết kết quả học tập. */
(function () {
  const R = a => a[Math.floor(Math.random() * a.length)];
  const tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* {a|b|c} → chọn 1 */
  const spin = s => { let t = s, k = 0; while (/\{[^{}]*\}/.test(t) && k++ < 50) t = t.replace(/\{([^{}]*)\}/g, (_, x) => R(x.split('|'))); return t; };

  const TEN = '{Trợ lý Giáo viên & Phụ huynh|TRỢ LÝ GIÁO VIÊN & PHỤ HUYNH|ứng dụng Trợ lý Giáo viên & Phụ huynh}';

  /* chức năng dùng chung (đều có trong phần mềm) */
  const CN = {
    nh: '📚 {Ngân hàng hơn 140.000 câu hỏi|Hơn 140.000 câu hỏi} {theo từng lớp, từng môn, từng bài học|sắp xếp theo lớp – môn – bài} từ lớp 1 đến lớp 9, bám Chương trình GDPT 2018.',
    pbt: '📝 Tạo phiếu bài tập {chỉ vài thao tác|trong vài phút}: chọn lớp, môn, bài, mức độ là có phiếu {kèm đáp án|có sẵn đáp án}, tải Word hoặc in ngay.',
    de: '🧾 Ra đề kiểm tra {theo từng nội dung|theo bài, theo chủ đề}, {nhiều mã đề|trộn nhiều mã đề}, có đáp án để giáo viên {đối chiếu|kiểm tra lại} trước khi dùng.',
    lt: '📱 Học sinh luyện tập ngay trên điện thoại, máy tính bảng hoặc máy tính – {làm xong biết điểm ngay|nộp bài là có điểm}.',
    lg: '💡 {Xem đáp án và lời giải sau khi làm|Làm xong được xem đáp án, lời giải}, đánh dấu câu cần xem lại để con {rút kinh nghiệm|tự sửa sai}.',
    kq: '📊 Kết quả lưu lại theo từng lần làm, {thấy rõ|biết ngay} phần nào con đã vững, phần nào cần ôn thêm.',
    choi: '🎮 Trò chơi ôn bài như {Rung chuông vàng|“Ai là triệu phú”}: có nhạc nền, đồng hồ đếm giờ, đọc câu hỏi bằng giọng nói – {chiếu lên tivi cả nhà cùng chơi|hợp chiếu lên màn hình lớn}.',
    giao: '📤 Giáo viên giao bài cho cả lớp, học sinh làm ở nhà, {hệ thống tự chấm phần trắc nghiệm|câu trắc nghiệm được chấm tự động} và tổng hợp kết quả.',
    tk: '📈 Thống kê lớp, sổ đánh giá, nhận xét, điểm danh – {gom về một chỗ|quản lí gọn trong một ứng dụng}, giảm {ghi chép thủ công|việc tổng hợp bằng tay}.',
    ga: '🗂️ Giáo án, kế hoạch bài dạy tham khảo soạn sẵn {theo khung hiện hành|theo mẫu 5512} cho nhiều môn – giáo viên chỉnh sửa theo lớp mình.',
    yeu: '🤝 Phiếu phụ đạo cho học sinh {yếu|cần hỗ trợ} và phiếu nâng cao bồi dưỡng học sinh giỏi, {tách riêng từng mức|chia rõ mức độ}.',
    ta: '🇬🇧 Tiếng Anh theo từng Unit: từ vựng, mẫu câu, ngữ pháp {vừa sức|đúng chương trình}, có đọc phát âm.',
    off: '📷 Làm bài trên giấy cũng được: chụp ảnh bài làm để {số hoá|nhập kết quả} nhanh.',
    ct: '📐 Công thức cần nhớ, máy tính và bảng ký hiệu ngay trên màn hình làm bài.',
    tb: '🔔 Thông báo bài được giao, phụ huynh {nắm được|theo dõi được} việc học của con {hằng ngày|mỗi tuần}.'
  };

  /* chủ đề: mở đầu, dẫn dắt, chức năng ưu tiên */
  const CD = {
    ph: { ten: 'Phụ huynh kèm con học ở nhà',
      mo: ['{Bố mẹ đi làm cả ngày, tối về muốn kèm con học mà không biết bắt đầu từ đâu?|Kèm con học ở nhà mà không biết con đang hổng kiến thức chỗ nào?|Muốn con tự giác ôn bài mỗi tối mà không phải nhắc mãi?}',
           '{Làm sao để biết con đã nắm bài hôm nay chưa?|Con học trên lớp về, bố mẹ kiểm tra lại bằng cách nào cho nhanh?}'],
      dan: ['{Mình xin giới thiệu|Gửi bố mẹ} ' + TEN + ' – {trợ thủ|công cụ} giúp {việc kèm con nhẹ nhàng hơn|bố mẹ đồng hành cùng con dễ dàng hơn} mỗi ngày:'],
      cn: ['lt', 'lg', 'kq', 'choi', 'tb', 'nh', 'ta'],
      loi: ['{Con học có mục tiêu, bố mẹ đỡ phải đoán|Bớt áp lực cho cả nhà, con chủ động hơn} – mỗi ngày {15–20 phút|một ít} là đủ.'] },
    gv: { ten: 'Giáo viên giảm việc soạn đề',
      mo: ['{Thầy cô mất cả buổi tối chỉ để soạn một phiếu bài tập?|Cuối tuần vẫn ngồi gõ đề, căn chỉnh Word?|Soạn đề, chấm bài, tổng hợp điểm – việc giấy tờ chiếm hết thời gian dành cho học trò?}'],
      dan: ['{Xin giới thiệu tới thầy cô|Gửi thầy cô} ' + TEN + ' – {giảm việc hành chính, thêm thời gian cho học trò|bớt việc thủ công, tập trung vào dạy học}:'],
      cn: ['pbt', 'de', 'nh', 'giao', 'tk', 'ga', 'yeu'],
      loi: ['{Tiết kiệm thời gian chuẩn bị|Rút ngắn thời gian soạn đề} để thầy cô {dành nhiều tâm sức hơn cho từng em|quan tâm học sinh sát sao hơn}.'] },
    nh: { ten: 'Ngân hàng 140.000+ câu hỏi',
      mo: ['{Hơn 140.000 câu hỏi cho học sinh lớp 1 đến lớp 9 – đủ để ôn cả năm học.|Cần câu hỏi đúng bài, đúng mức độ cho con hoặc cho lớp mình?}'],
      dan: [TEN + ' {xây dựng|tổng hợp} ngân hàng câu hỏi {tự biên soạn|biên soạn riêng} theo Chương trình GDPT 2018:'],
      cn: ['nh', 'pbt', 'de', 'lt', 'yeu', 'ta'],
      loi: ['{Chọn đúng bài, đúng mức độ – không còn mất công tìm đề trôi nổi trên mạng.|Một nơi đủ câu hỏi cho cả năm học, nhiều môn, nhiều lớp.}'] },
    cham: { ten: 'Chấm bài & theo dõi kết quả',
      mo: ['{Chấm bài trắc nghiệm, cộng điểm, nhập sổ… vẫn làm bằng tay?|Muốn biết ngay em nào yếu phần nào sau mỗi bài kiểm tra?}'],
      dan: ['Với ' + TEN + ', {việc chấm và tổng hợp được làm giúp|kết quả được gom về một chỗ}:'],
      cn: ['giao', 'kq', 'tk', 'off', 'lg'],
      loi: ['{Có dữ liệu rõ ràng để điều chỉnh việc dạy và học.|Nhìn kết quả là biết cần ôn lại phần nào.}'] },
    choi: { ten: 'Vừa học vừa chơi',
      mo: ['{Con ngại học, nhưng mê trò chơi?|Ôn bài mà như chơi gameshow – con có thích không?|Biến giờ ôn bài thành giờ chơi của cả nhà.}'],
      dan: [TEN + ' có {chế độ trò chơi ôn bài|các trò chơi học tập} {sinh động|cuốn hút}:'],
      cn: ['choi', 'lt', 'lg', 'ta', 'kq'],
      loi: ['{Học mà vui, con nhớ bài lâu hơn.|Cả nhà cùng chơi, cùng ôn – vừa vui vừa hiệu quả.}'] },
    on: { ten: 'Ôn thi giữa kì / cuối kì',
      mo: ['{Mùa kiểm tra sắp tới, con đã ôn đủ các bài chưa?|Ôn thi học kì mà chưa có bộ đề phù hợp?|Còn ít ngày nữa là kiểm tra – ôn sao cho trúng, cho đủ?}'],
      dan: ['{Gợi ý bố mẹ và thầy cô|Chia sẻ công cụ ôn tập}: ' + TEN + ' {có|hỗ trợ}:'],
      cn: ['de', 'lt', 'lg', 'kq', 'nh', 'pbt'],
      loi: ['{Ôn theo từng bài, làm đề thử, xem lại câu sai – vào phòng thi tự tin hơn.|Ôn có kế hoạch, biết chỗ yếu để bù trước khi kiểm tra.}'] },
    ga: { ten: 'Giáo án & kế hoạch dạy học',
      mo: ['{Thầy cô đang cần giáo án tham khảo để chuẩn bị bài nhanh hơn?|Soạn giáo án, kế hoạch dạy học mỗi tuần – có cách nào nhẹ nhàng hơn?}'],
      dan: [TEN + ' {hỗ trợ thầy cô|có sẵn cho thầy cô}:'],
      cn: ['ga', 'pbt', 'de', 'tk', 'nh'],
      loi: ['{Chuẩn bị bài gọn hơn, còn thời gian cho việc quan trọng nhất: học trò.|Bớt việc lặp lại, thêm thời gian sáng tạo bài giảng.}'] },
    ta: { ten: 'Tiếng Anh theo từng Unit',
      mo: ['{Con học Tiếng Anh trên lớp, về nhà ôn ở đâu cho đúng bài?|Từ vựng Tiếng Anh học trước quên sau?}'],
      dan: [TEN + ' có phần Tiếng Anh {bám sát từng Unit|theo từng bài trong chương trình}:'],
      cn: ['ta', 'lt', 'lg', 'choi', 'kq'],
      loi: ['{Ôn đều mỗi ngày một ít, con tự tin hơn trên lớp.|Học đúng bài, ôn đúng chỗ.}'] },
    thcs: { ten: 'Học sinh THCS (lớp 6–9)',
      mo: ['{Lên THCS nhiều môn hơn, kiến thức nặng hơn – con ôn thế nào cho kịp?|Con lớp 6–9 cần nơi luyện tập đủ các môn?}'],
      dan: [TEN + ' {mở rộng|đã có} nội dung cho học sinh THCS:'],
      cn: ['nh', 'lt', 'lg', 'de', 'ct', 'kq'],
      loi: ['{Luyện đều các môn, chuẩn bị tốt cho kiểm tra và thi vào lớp 10 sau này.|Một ứng dụng cho cả 4 năm THCS.}'] }
  };

  const MOI = [
    '👉 {Quét mã hoặc bấm link|Bấm link} {để trải nghiệm 10 ngày|đăng ký trải nghiệm 10 ngày}, {đăng nhập là tải được phiếu, đề ngay|không cần cài đặt phức tạp}:',
    '🎁 Trải nghiệm 10 ngày – đăng ký {1 phút|nhanh} bằng số điện thoại:',
    '📌 {Đăng ký trải nghiệm 10 ngày tại|Dùng thử ngay tại}:'
  ];
  /* v15.9.111: hashtag phủ rộng – thương hiệu + chủ đề + cấp học/lớp + môn + nhu cầu tìm kiếm phổ biến */
  const TAG_TH = ['#TroLyGiaoVien', '#TroLyGiaoVienPhuHuynh', '#trolygiaovienonline'];
  const TAG = ['#GiaoDuc', '#HocTot', '#HocTap', '#HocOnline', '#HocTaiNha', '#KemConHoc', '#DayConHoc', '#OnTap', '#OnTapTaiNha', '#LuyenTap', '#BaiTap', '#BaiTapVeNha', '#PhieuBaiTap', '#DeKiemTra', '#DeThi', '#DeThiHocKi', '#NganHangCauHoi', '#TracNghiem', '#TieuHoc', '#THCS', '#HocSinh', '#HocSinhTieuHoc', '#PhuHuynh', '#GiaoVien', '#GiaoVienTieuHoc', '#GiaoVienTHCS', '#GDPT2018', '#ChuongTrinhMoi', '#KetNoiTriThuc', '#SachMoi', '#NamHocMoi', '#UngDungHocTap', '#EdTech', '#ChuyenDoiSo', '#ChuyenDoiSoGiaoDuc', '#MeoHocTot', '#PhuongPhapHocTap', '#TuHoc'];
  const TAG_LOP_TH = ['#Lop1', '#Lop2', '#Lop3', '#Lop4', '#Lop5'], TAG_LOP_CS = ['#Lop6', '#Lop7', '#Lop8', '#Lop9'];
  const TAG_MON = ['#Toan', '#ToanTieuHoc', '#TiengViet', '#NguVan', '#TiengAnh', '#KhoaHoc', '#KHTN', '#LichSuDiaLi', '#TinHoc', '#CongNghe'];
  const TAG_CD = {
    ph: ['#PhuHuynh', '#KemConHoc', '#DayConHoc', '#NuoiDayCon', '#MeVaBe', '#BoMeThongThai', '#ConHocGioi', '#HocTaiNha'],
    gv: ['#GiaoVien', '#SoanDe', '#SoanBai', '#GiaoVienTieuHoc', '#GiaoVienTHCS', '#DayHoc', '#TaiLieuGiaoVien', '#CongCuDayHoc'],
    nh: ['#NganHangCauHoi', '#CauHoiTracNghiem', '#BoCauHoi', '#TaiLieuHocTap', '#TaiLieuOnTap', '#PhieuBaiTap'],
    cham: ['#ChamBai', '#ChamBaiTuDong', '#DanhGiaHocSinh', '#SoDiem', '#QuanLyLopHoc', '#ThongTu22', '#ThongTu27'],
    choi: ['#VuaHocVuaChoi', '#RungChuongVang', '#TroChoiHocTap', '#GameGiaoDuc', '#HocMaChoi', '#ChoiMaHoc'],
    on: ['#OnThi', '#OnTapHocKi', '#OnThiHocKi', '#DeThiGiuaKi', '#DeThiCuoiKi', '#OnThiCuoiKi', '#LuyenDe'],
    ga: ['#GiaoAn', '#KeHoachBaiDay', '#GiaoAn5512', '#SoanGiaoAn', '#TaiLieuGiaoVien', '#GiaoAnMoi'],
    ta: ['#TiengAnh', '#HocTiengAnh', '#TiengAnhTieuHoc', '#TiengAnhTHCS', '#TuVungTiengAnh', '#EnglishForKids', '#GlobalSuccess'],
    thcs: ['#THCS', '#HocSinhTHCS', '#OnThiVao10', '#Lop6', '#Lop7', '#Lop8', '#Lop9', '#KHTN', '#NguVan']
  };

  let _cuoi = '';
  window.BV_CHU_DE = Object.keys(CD).map(k => ({ ma: k, ten: CD[k].ten }));
  /* o: {chuDe:'ngaunhien'|mã, nenTang:'fb'|'zalo'|'tiktok', link, ten, sdt} */
  window.taoBaiViet = function (o) {
    o = o || {};
    for (let lan = 0; lan < 8; lan++) {
      const k = CD[o.chuDe] ? o.chuDe : R(Object.keys(CD)), c = CD[k], nt = o.nenTang || 'fb';
      const soCN = nt === 'tiktok' ? 3 : nt === 'zalo' ? 4 : 3 + Math.floor(Math.random() * 3);
      const uu = tron(c.cn.slice(0, 4)).slice(0, Math.min(soCN, 3)), them = tron(c.cn.slice(4).concat(Object.keys(CN).filter(x => c.cn.indexOf(x) < 0)));
      const cns = tron(uu.concat(them.slice(0, Math.max(0, soCN - uu.length))));
      const lh = [o.ten, o.sdt].filter(Boolean).join(' – ');
      const soTag = nt === 'zalo' ? 10 : nt === 'tiktok' ? 12 : 18,
        lop = k === 'thcs' ? tron(TAG_LOP_CS).slice(0, 2) : tron(TAG_LOP_TH.concat(TAG_LOP_CS)).slice(0, 2),
        tags = [...new Set(TAG_TH.slice(0, 2).concat(tron(TAG_CD[k] || []).slice(0, 5), lop, tron(TAG_MON).slice(0, 2), tron(TAG)))].slice(0, soTag);
      const p = [];
      p.push(spin(R(c.mo)));
      if (nt !== 'tiktok') p.push(spin(R(c.dan)));
      p.push(cns.map(x => spin(CN[x])).join('\n'));
      if (nt !== 'tiktok') p.push(spin(R(c.loi)) + (Math.random() < .5 ? '\n' + spin('✅ {Dành cho học sinh Tiểu học và THCS (lớp 1–9)|Dùng được cho cả Tiểu học và THCS}, {chạy trên điện thoại, máy tính bảng, máy tính|không cần cài đặt, mở trình duyệt là dùng}.') : ''));
      p.push(spin(R(MOI)) + '\n🔗 ' + (o.link || 'trolygiaovienonline.vn') + (lh ? '\n📞 ' + spin('{Tư vấn|Hỗ trợ|Liên hệ}') + ': ' + lh : ''));
      p.push(tags.join(' '));
      const t = p.join('\n\n');
      if (t !== _cuoi) { _cuoi = t; return { text: t, chuDe: c.ten }; }
    }
    return { text: _cuoi, chuDe: '' };
  };
})();
