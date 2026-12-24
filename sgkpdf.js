/* sgkpdf.js – v15.9.181: SGK PDF (bộ Kết nối tri thức) xem ngay trong ứng dụng, CHIA ĐÔI MÀN HÌNH để đối chiếu.
   - Đọc bằng PDF.js qua máy chủ kho (chỉ 126 cuốn đã duyệt, không lộ thư mục, không có nút tải).
   - Nhớ trang đã xem của từng cuốn (máy này) → lần sau mở lại đúng trang.
   - Tự gắn nút “📖 SGK” cạnh nội dung cần tra cứu (giáo án, phiếu, đề, bài luyện tập, đọc hiểu).
   - Bài làm có tính giờ (kiểm tra) thì không cho mở SGK. */
(function(){'use strict';
const S={"1|Tiếng Việt":[["Tập 1","1AaY329Ziyw3tOv49FxzbvPfpemFe1ec8"],["Tập 2","1egr3F8RiTihv0a-wbguK3kwxSHphC7hb"]],"1|Toán":[["Tập 1","15ZlLhEUkLvMMrP-eIaqqA1d8okccoJsK"],["Tập 2","1TpXR9IUWakiHCGlOPOydOX-WpqduBV0_"]],"1|Giáo dục thể chất":[["","1XRBCZXGLumsIbGTz-2tbyUCFc2zfUwaT"]],"1|Mĩ thuật":[["","15pBVSvmsp9oYzT31NN50-DOaTaODTbnW"]],"1|Tự nhiên và Xã hội":[["","11Dcx5Lth5KBq_Num-9JMYRm0Zq6RZ0yF"]],"1|Âm nhạc":[["","1pyD1hN0TFcsUffZOhyLHBLulBQby2xEI"]],"1|Đạo đức":[["","1DsRkTVSBLEe70Es2naAYvF4y2HmkYKND"]],"1|Hoạt động trải nghiệm":[["","1PxjkgTmiVpn3FAxsSE6aBMQjMsv8CkPt"]],"1|Tiếng Anh":[["","1iewH1SSio_0tw6GoAXpEtSskMsnBIBKo"]],"2|Tiếng Việt":[["Tập 1","1tyOIjZjdo_Pb1wjAMmC9dT7K1cArcc2e"],["Tập 2","1WjueXuVZvfx-drE0CVqNUy1rdpI7RwDj"]],"2|Toán":[["Tập 1","1ZuM4xDADEeUr-jKJeLEdhhVKP2wj1U5P"],["Tập 2","15dBdyt7KPPoVfCjFx57GFKI65Gu7nWis"]],"2|Giáo dục thể chất":[["","1BDYQSxMF09E4_Js1RlhinFfBIPOeHEuD"]],"2|Mĩ thuật":[["","1KrgNyHMEaVDjauw5Bkp-HaE5X6u1Ulnv"]],"2|Tự nhiên và Xã hội":[["","1HlkMzY_9M9ofNsMeN6vKGz7cpKUMqZ8u"]],"2|Âm nhạc":[["","1M3MhqA-W_FvdJfDRgbT9TySb2bbVa5em"]],"2|Đạo đức":[["","145fCuaDC-WryF9mVvGwoWpKonvGJ5WfE"]],"2|Tiếng Anh":[["","1YorDQhmM5_GeMiZBn9TtH1LrEYEA8gxl"]],"2|Hoạt động trải nghiệm":[["","1V8qwUPqlD9wbOhu8Zph2lrFiI91bvtbn"]],"3|Tiếng Việt":[["Tập 1","1XNxFuK4APMyAmRZOuKlOiEFC9XBohHGx"],["Tập 2","1q8ZeIZmabq_Hjnky-qmIs9ui8rXu7FQv"]],"3|Toán":[["Tập 1","1zE1ipSpnoJ3aZqbRf0cK7yn1wH4gTy44"],["Tập 2","1turz28gvXC0pUgN59WYCKfihdMBsq293"]],"3|Công nghệ":[["","16l0Hh3RiZ3YFunqeDMunQd12Jsroxpc9"]],"3|Giáo dục thể chất":[["","1UjKZwuGlfESuRNUoEddUeI2P1vr6SVet"]],"3|Mĩ thuật":[["","11ceilqvMC8NB_3oZ2fUpqoB_mpTj0b_i"]],"3|Tin học":[["","18ejmwYwzOmV0lvyRZotETN3wP5sn1X5X"]],"3|Tự nhiên và Xã hội":[["","1B05gOvCM9eLoggobGe4r8fvXoq1T2gDb"]],"3|Âm nhạc":[["","1_pfKXshlLJCt2NgHoO0VugWVT0fE1aLy"]],"3|Đạo đức":[["","19GCiop2JJVB1us6YU2UUE9XFDKzEraVF"]],"3|Tiếng Anh":[["Tập 1","1WEuBTwn7Ga69VXuCnjdzzw1WjR2XlufU"],["Tập 2","1JP1hUEp12ygnizCWc4pEaxNpbpELgpCr"]],"3|Hoạt động trải nghiệm":[["","1-UUbiVDrlf6sFtJqCR8iUpJjCKEHzrKM"]],"4|Khoa học":[["","1A6wjHs4nLrVstQR72jMV4dBW5z9jnkeS"]],"4|Tiếng Việt":[["Tập 1","1V4JHBmB-iMWbPHgNyKU5tw_44U8AzUT1"],["Tập 2","1OKx6CZXTYD3qkwauL_4tsr6cpS2H6htL"]],"4|Toán":[["Tập 1","11Fj-xCEjrN38T7owyzRxeFn6ZMuTkWXG"],["Tập 2","15u8Jo6g3uRGy00JpK21tGDSDESYqNd_l"]],"4|Công nghệ":[["","1TJjbnGFWDzLXJQ6UxlYq9rju95Y86_-b"]],"4|Giáo dục thể chất":[["","1RFnfU2rmS7m7hWDqW89sDE2_-Npafz4I"]],"4|Hoạt động trải nghiệm":[["","1nj_wGPbYAL3knAuLXvvIrwbYzicX8CEQ"]],"4|Lịch sử và Địa lí":[["","1XNrfQyE1y2Q2A7LYRKr7JxOOI8AGOpY-"]],"4|Mĩ thuật":[["","1WnkocloIIyLt0GtC1wAdCQPg0UyEbNSu"]],"4|Tin học":[["","14k3Si1a8zQu3euaAB-GVa4UNyWy3-KPr"]],"4|Âm nhạc":[["","10hKIVnxPPrFsbPJKyTUJZDzlS5sbZTCR"]],"4|Đạo đức":[["","1UJlyE1rQWhXQ_OdBKphDLeqey3ayjoMU"]],"4|Tiếng Anh":[["Tập 1","1frdj_CtZypa9jAYbQndA2fmS9ajgvCFC"],["Tập 2","1jZgaghU421Dxk05IUL1XQWuBLsZs_KAJ"]],"5|Khoa học":[["","1FnLMmSOKMNYSL65GJr5TJV6V7mIweU2H"]],"5|Tiếng Việt":[["Tập 1","1XwD4oh0koNli_IYoV80JAI4TXViidEiv"],["Tập 2","1BK6oHJEdeMNyszHh7hsCb0hrO3i015A3"]],"5|Toán":[["Tập 1","1jfOpw9oLuXPwlreDn_prGk6HqVNMkuZZ"],["Tập 2","1BFaqvuIaKWc4RpbEZ4m3rk24eGLlk5mx"]],"5|Giáo dục thể chất":[["","1bEANEZtBgdrmRq15Zc6RpsgEbWTWimg8"]],"5|Hoạt động trải nghiệm":[["","16DH2IoamOq-0S0N9GAE04EfME3XCSdMX"]],"5|Mĩ thuật":[["","1AK--dsZytwtSsxArfzQlwSHo73Y6cIzX"]],"5|Tin học":[["","14_VFsDhEdwFVEJ2pOFpaQsIO80_q1Lq_"]],"5|Công nghệ":[["","1tjqmezqH9WO1cSN65DtI6ksokJQrOf19"]],"5|Lịch sử và Địa lí":[["","1fM7uosO8upL0P_1Xi7oiSjBIL3-VTndL"]],"5|Đạo đức":[["","11G85Kwyc1O63BiVspNP-UzfJfI9K4ney"]],"5|Tiếng Anh":[["Tập 1","1lHc4dMxzW4_nZgUdWgyhO6A1xdkMnBPx"],["Tập 2","1hAyG8a1Zy0Mge0Ll-oIM2yoJWN7zgOnJ"]],"5|Âm nhạc":[["","1m-FREoHErey1Pu9xoglm0uDPv3Nfd-E7"]],"6|Toán":[["Tập 1","1VJmWTCMIyN5PIea-so-YZIsHE6GZF_MY"],["Tập 2","1-rqcaKM4vmhcXkKVlsnmFkCNH7rtKq1p"]],"6|Ngữ văn":[["Tập 1","1jtHGx9UuVs9oX3Y-txe4RQG33NWY1jgV"],["Tập 2","1vIBniwSiUbimjqDb47T_ldQyjcUHItH3"]],"6|Công nghệ":[["","1Wu_Z0lKJa9EQfwx78rB-x1qOOMjJ8cmM"]],"6|Giáo dục công dân":[["","12rFL-xl2Cu8GtohazPPsU7ixOm3KiTX3"]],"6|Giáo dục thể chất":[["","1pnWDBQF9QCO_avn7Gi2MI4YizllSf8wy"]],"6|Hoạt động trải nghiệm":[["","1IdtQmZdveslQsJDDYvffbbumw6_P02IR"]],"6|Khoa học tự nhiên":[["","1BBw8tGqRRGhTh0krwrJ4jXUwcxqhHVAa"]],"6|Lịch sử và Địa lí":[["","1ZH-dgvfG-QSmgiducHjsS0KRVSVJmu5S"]],"6|Mĩ thuật":[["","16hZuOoEIaea1SyjOpNWC8ZgKfQYr3OhM"]],"6|Tin học":[["","1YfJEIApvhWhTiRnZEBp_kkzkPwtEx3Zz"]],"6|Âm nhạc":[["","1UlPd3UKGpZYr2I2GIC-u7rtp0RN4_ls4"]],"6|Tiếng Anh":[["Tập 1","12K_nQbwaRxBMe5-HdModeUjGu72QUsSk"],["Tập 2","1_C6fp5CvKvIUs0BW4KGUr_vVtghbJ2UO"]],"7|Toán":[["Tập 1","1knbykxwxh0KXRond_0jcznCOQOK6OrRX"],["Tập 2","1u83tUU7q8zf1OTaS7_yCaNC0FmkmoJEQ"]],"7|Ngữ văn":[["Tập 1","1vYcumOMiZWIqeetHKL07dbh7uf-ye8hs"],["Tập 2","1QA31XfXx-eJBvKWuMl556TuE_wOQeGki"]],"7|Công nghệ":[["","1Xh089NHqSq_KSRy5X2G_bIadUMbt-Pwo"]],"7|Giáo dục công dân":[["","1P7PaWQcoxmQJ5RWy1JqECliOf1iHRBLF"]],"7|Giáo dục thể chất":[["","1KAsotoCQeftqaBO9-MZAfxLN2bLJpjL2"]],"7|Hoạt động trải nghiệm":[["","1M4xUd92JQpaowoFKx06D5IDGJWNerrC_"]],"7|Khoa học tự nhiên":[["","1yp2_p3bl4DmRpwE4LGudLHn4l9dyTMnY"]],"7|Lịch sử và Địa lí":[["","1ELDzivAaw5O9ywudKIUpiTg1vw3MkrBW"]],"7|Mĩ thuật":[["","1QHB_SFkHGU0sSx5Ca4mKq5lNME01ryll"]],"7|Tin học":[["","14PzAADbYQEYoyppwfWvG-D6jii_ZivVN"]],"7|Âm nhạc":[["","1oTl2ExHKDegCne_w0Dsi4HKFWFC5biNL"]],"7|Tiếng Anh":[["","1Chopid2aVQqzt_R5dsNYJhChxpw-KKLV"]],"8|Toán":[["Tập 1","1fRKT5pvHKyCtUnGD8X2cfsOqTyzmEW_M"],["Tập 2","1PPLhI_Cut-P21bhdP19CWVhVh84lfLmj"]],"8|Ngữ văn":[["Tập 1","1fXYAEs_LfUm0W6rkgCfv4Gi-AGi-5ecw"],["Tập 2","1xm4nWMjKNwgS1wOFwkdvkxabyf9-5sa8"]],"8|Công nghệ":[["","10Lvk5aP0ARVMNSe8rI2WVgu0JFZzK-DV"]],"8|Giáo dục công dân":[["","120FI7Ue17gsC5tqOZ_yvolcBnrCxu2e5"]],"8|Giáo dục thể chất":[["","1eX-iA7zMWHTVuelkdhEfKQAEUUJNRHAN"]],"8|Hoạt động trải nghiệm":[["","18mdzO55zQBGXLnsnOgK0p2pjkV11St9z"]],"8|Khoa học tự nhiên":[["","1DujgzSz2H6iMkUbIBUWIvKBFY_89XtEK"]],"8|Lịch sử và Địa lí":[["","1HB5RcRpmNJWFFJx61MzjPLOCnFKUerqI"]],"8|Mĩ thuật":[["","1QYHqE_66bhpOuoipISDMG4ZfYlQ2-jNI"]],"8|Tin học":[["","1SxTWsmE7mbFm3C4ZvQ0EFEbDiTM0YfQh"]],"8|Âm nhạc":[["","1E1NvBN6VBkbFIXSdAh432QvGuvmUNi6Q"]],"8|Tiếng Anh":[["","1fKDyuJRPoppTXFcWWsMRoeXONIc_NF40"]],"9|Giáo dục công dân":[["","1bd5-FSrm9Og6H_943H17aJOZYtzjKfWR"]],"9|Lịch sử và Địa lí":[["","1NnGLWoaRK2H36lpo1sQCn4oZOAjZDkQ7"]],"9|Toán":[["Tập 1","12I7BMNVRSl7yZRob1ke7UkPIa94Ch-Qb"],["Tập 2","1JR_IYhWpJS-Dee9Emn3Cmez6k9h8P3Uw"]],"9|Ngữ văn":[["Tập 1","1FNwVgID3MbJROekk6NNQ5EYQ6KUgZBNg"],["Tập 2","1-u11eCP0tx1hqusRi8vJorMD8hSMp9gC"]],"9|Công nghệ":[["Chế biến thực phẩm","1ia0yVWlsgB0awpahqLSfsFPNryFfH72K"],["Lắp đặt mạng điện trong nhà","1B9btNnax0FlLJqEKOBJryvjBZR1USLeG"],["Trồng cây ăn quả","1o9Sjmzc1l630YzfDeOn7koXMU3UuOZhb"],["Định hướng nghề nghiệp","1pp_yK3odEJUwVL-HpCeFRw467xvjn4cv"]],"9|Giáo dục thể chất":[["","1EMcTEnDdUn7OA_YeSPgqAK4HjvTz6q7t"]],"9|Hoạt động trải nghiệm":[["","1A0dH0NBmD0gFDU5_c52iKdNgfpwV_Rv1"]],"9|Khoa học tự nhiên":[["","1ULzN5JIWaPRMwBG7xfFXePqinKg2XlYm"]],"9|Mĩ thuật":[["","1U6d2TuE7ycagFxi_WBZSaIzFS0L4rGln"]],"9|Tin học":[["","1tEaJzWOcFsAmiWLnBkAPAX5NQZJ4L7mB"]],"9|Âm nhạc":[["","1dBXaWNc_AKWs3VCtq1fe06dO8RwZwMNG"]],"9|Tiếng Anh":[["","1pBfQvIeTKwOn0UUbuTTX8Zx4IQScKI56"]]};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const KHO=(((window.TLGV_CFG||{}).KHO_URL)||'https://tlgv-kho.giaynulacota.workers.dev').replace(/\/+$/,'');
const ds=(l,m)=>S[(+l)+'|'+m]||[];
const nd=()=>{try{return (typeof AU!=='undefined'&&AU&&AU.nd)||null}catch(e){return null}};
const laGV=()=>{const n=nd();return !!(n&&(n.vaiTro==='admin'||n.vaiTro==='giaovien'))};
/* đang làm bài có tính giờ (kiểm tra) → không cho mở SGK */
function dangKT(){const w=$('#lt-wrap'),f=$('#lt-float'),t=$('#lt-timer');return !!(w&&!w.classList.contains('hide')&&f&&!f.classList.contains('hide')&&t&&t.textContent.trim())}
const duoc=()=>!dangKT();
function tapBai(l,m,kv){const d=ds(l,m);if(d.length<2||!/^Tập/.test(d[0][0])||!kv)return 0;try{const B=baiCua(+l,m)||[];const ci=+String(kv).split('.')[0];return B.length&&ci>=Math.ceil(B.length/2)?1:0}catch(e){return 0}}
function nhan(l,m,x){return 'SGK '+m+' '+l+(x[0]?' – '+x[0]:'')}
function nut(l,m,kv,kieu){const d=ds(l,m);if(!d.length)return '';const g=tapBai(l,m,kv);
 return d.map((x,i)=>`<span data-sgkpdf data-l="${+l}" data-m="${E(m)}" data-i="${i}" style="${kieu||'color:#1565c0;text-decoration:underline;cursor:pointer'}${i===g&&d.length>1?';font-weight:700':''}">📖 ${E(nhan(l,m,x))}</span>`).join(' · ')}
/* ---------- nhớ trang ---------- */
const LS='tlgv_sgk_trang';
const trGet=id=>{try{return +(JSON.parse(localStorage.getItem(LS)||'{}')[id]||0)}catch(e){return 0}};
const trSet=(id,p)=>{try{const o=JSON.parse(localStorage.getItem(LS)||'{}');o[id]=p;localStorage.setItem(LS,JSON.stringify(o))}catch(e){}};
/* v15.9.364: độ lệch trang in ↔ trang PDF của TỪNG cuốn, đã đối chiếu số trang in trên ảnh quét (mặc định lệch 1 = bìa).
   Số: trang PDF = trang in + lệch. Mảng [[trangPDF_bắt_đầu, lệch],…]: sách có trang lặp/thiếu (lệch đổi giữa chừng). */
const LT={"1A6wjHs4nLrVstQR72jMV4dBW5z9jnkeS":2,"1TJjbnGFWDzLXJQ6UxlYq9rju95Y86_-b":2,"1RFnfU2rmS7m7hWDqW89sDE2_-Npafz4I":2,"1nj_wGPbYAL3knAuLXvvIrwbYzicX8CEQ":2,"1XNrfQyE1y2Q2A7LYRKr7JxOOI8AGOpY-":2,"14k3Si1a8zQu3euaAB-GVa4UNyWy3-KPr":2,"10hKIVnxPPrFsbPJKyTUJZDzlS5sbZTCR":2,"1frdj_CtZypa9jAYbQndA2fmS9ajgvCFC":2,"1jZgaghU421Dxk05IUL1XQWuBLsZs_KAJ":2,"1AK--dsZytwtSsxArfzQlwSHo73Y6cIzX":[[1,3],[12,2],[15,-18],[21,-23],[29,-29]],"14_VFsDhEdwFVEJ2pOFpaQsIO80_q1Lq_":0,"1tjqmezqH9WO1cSN65DtI6ksokJQrOf19":2,"1fM7uosO8upL0P_1Xi7oiSjBIL3-VTndL":2,"11G85Kwyc1O63BiVspNP-UzfJfI9K4ney":2,"1lHc4dMxzW4_nZgUdWgyhO6A1xdkMnBPx":2,"1hAyG8a1Zy0Mge0Ll-oIM2yoJWN7zgOnJ":2,"1m-FREoHErey1Pu9xoglm0uDPv3Nfd-E7":2,"1_C6fp5CvKvIUs0BW4KGUr_vVtghbJ2UO":2,"120FI7Ue17gsC5tqOZ_yvolcBnrCxu2e5":[[1,2],[45,3]],"18mdzO55zQBGXLnsnOgK0p2pjkV11St9z":2,"1QYHqE_66bhpOuoipISDMG4ZfYlQ2-jNI":2,"1E1NvBN6VBkbFIXSdAh432QvGuvmUNi6Q":[[1,2],[22,3]],"1ia0yVWlsgB0awpahqLSfsFPNryFfH72K":2,"1B9btNnax0FlLJqEKOBJryvjBZR1USLeG":2,"1o9Sjmzc1l630YzfDeOn7koXMU3UuOZhb":2,"1pp_yK3odEJUwVL-HpCeFRw467xvjn4cv":2,"1EMcTEnDdUn7OA_YeSPgqAK4HjvTz6q7t":2,"1A0dH0NBmD0gFDU5_c52iKdNgfpwV_Rv1":2,"1ULzN5JIWaPRMwBG7xfFXePqinKg2XlYm":2,"1U6d2TuE7ycagFxi_WBZSaIzFS0L4rGln":2,"1tEaJzWOcFsAmiWLnBkAPAX5NQZJ4L7mB":2,"1dBXaWNc_AKWs3VCtq1fe06dO8RwZwMNG":2,"1pBfQvIeTKwOn0UUbuTTX8Zx4IQScKI56":2};
const lechCua=(id,p)=>{const k=LT[id];if(k==null)return 1;if(typeof k==='number')return k;let r=k[0][1];for(const x of k)if(x[0]<=p)r=x[1];return r};
function toPdf(id,pt){const k=LT[id];if(k==null||typeof k==='number')return (+pt)+(k==null?1:k);for(let j=0;j<k.length;j++){const p=(+pt)+k[j][1],en=j+1<k.length?k[j+1][0]:1e9;if(p>=k[j][0]&&p<en)return p}return (+pt)+k[0][1]}
const toIn=(id,p)=>p-lechCua(id,p);
/* ---------- PDF.js ---------- */
let PJ=null;function napPJ(){if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);if(PJ)return PJ;PJ=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';s.onload=()=>{try{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';ok(pdfjsLib)}catch(e){no(e)}};s.onerror=()=>{PJ=null;no(new Error('Không tải được trình đọc PDF'))};document.head.appendChild(s)});return PJ}
function css(){if($('#sgk-css'))return;const c=document.createElement('style');c.id='sgk-css';c.textContent=`
#sgk-p{position:fixed;top:0;right:0;bottom:0;width:var(--sgkw,50vw);z-index:10075;background:#4b5056;display:flex;flex-direction:column;box-shadow:-4px 0 14px rgba(0,0,0,.35);font:14px Arial,sans-serif}
#sgk-p .dau{display:flex;flex-wrap:wrap;gap:5px;align-items:center;padding:6px 8px;background:#0d47a1;color:#fff}
#sgk-p .dau b{flex:1;min-width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sgk-p .dau button{border:0;border-radius:6px;padding:4px 9px;cursor:pointer;background:#e3f2fd;color:#0d47a1;font-weight:700}
#sgk-p .dau button.on{background:#ffca28;color:#3e2723}#sgk-p .dau input{width:52px;padding:3px;border-radius:5px;border:0;text-align:center}
#sgk-p .than{flex:1;overflow:auto;padding:8px 0;-webkit-user-select:none;user-select:none}#sgk-p .tr{margin:0 auto 10px;background:#fff;position:relative;box-shadow:0 1px 6px rgba(0,0,0,.4)}
#sgk-p .tr canvas{display:block;width:100%;height:100%}#sgk-p .tr i{position:absolute;left:6px;top:4px;font:11px Arial;color:#999;font-style:normal}
#sgk-p .tb{padding:3px 10px;font-size:12px;color:#cfd8dc;background:#37474f}
body.sgk-chia{padding-right:var(--sgkw,50vw)!important;box-sizing:border-box}
body.sgk-chia #gio-modal,body.sgk-chia #bv-xem,body.sgk-chia #mp-modal{right:var(--sgkw,50vw)!important;width:auto!important}
@media (max-width:760px){#sgk-p{top:50vh;width:100%}body.sgk-chia{padding-right:0!important;padding-bottom:50vh!important}body.sgk-chia #gio-modal,body.sgk-chia #bv-xem,body.sgk-chia #mp-modal{right:0!important;bottom:50vh!important}}
.sgk-chip{display:inline-block;margin:2px 4px;padding:1px 8px;border:1px solid #90caf9;border-radius:10px;background:#f3f8ff;color:#0d47a1;font-size:12px;font-style:normal;font-weight:600;cursor:pointer;white-space:nowrap;vertical-align:middle}
.sgk-chip:hover{background:#dbeafe}@media print{.sgk-chip,#sgk-p,#lt-sgk,#k-sgkbar{display:none!important}body.sgk-chia{padding:0!important}}`;document.head.appendChild(c)}
let V=null; /* trạng thái trình xem */
function dong(){if(V){try{V.io&&V.io.disconnect();V.pdf&&V.pdf.destroy()}catch(e){}}V=null;const p=$('#sgk-p');if(p)p.remove();document.body.classList.remove('sgk-chia')}
async function mo(l,m,i,pt){if(!duoc()){alert('Đang làm bài kiểm tra có tính giờ – không mở sách giáo khoa trong lúc làm bài.');return}
 const d=ds(l,m);if(!d.length){alert('Chưa có sách giáo khoa '+m+' lớp '+l+' trong thư viện.');return}
 i=Math.min(+i||0,d.length-1);css();
 if(V&&V.id===d[i][1]&&$('#sgk-p')){if(pt)den(toPdf(V.id,pt));return}
 let p=$('#sgk-p');if(!p){p=document.createElement('div');p.id='sgk-p';document.body.appendChild(p)}
 document.body.classList.add('sgk-chia');
 p.innerHTML=`<div class="dau"><b title="${E(nhan(l,m,d[i]))}">📖 ${E(nhan(l,m,d[i]))}</b>${d.length>1?d.map((x,k)=>`<button data-a="tap" data-k="${k}" class="${k===i?'on':''}">${E(x[0]||('Cuốn '+(k+1)))}</button>`).join(''):''}<button data-a="lui" title="Trang trước">◀</button><span title="Số trang in trên sách">Tr. sách <input type="number" min="1" data-a="tr"> <span data-tong></span></span><button data-a="toi" title="Trang sau">▶</button><button data-a="nho" title="Thu nhỏ">−</button><button data-a="to" title="Phóng to">+</button><button data-a="dong" title="Đóng sách" style="background:#ffcdd2;color:#b71c1c">✕</button></div><div class="than"></div><div class="tb">Đang mở sách…</div>`;
 p.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
  if(a==='dong')return dong();if(a==='tap')return mo(l,m,+b.dataset.k);if(!V)return;
  if(a==='lui')den(V.cur-1);if(a==='toi')den(V.cur+1);if(a==='to'){V.z=Math.min(3,V.z*1.2);ve()}if(a==='nho'){V.z=Math.max(.5,V.z/1.2);ve()}};
 p.querySelector('[data-a=tr]').onchange=e=>{const n=+e.target.value;if(n&&V)den(toPdf(V.id,n))};
 p.addEventListener('contextmenu',e=>e.preventDefault());
 const id=d[i][1],than=p.querySelector('.than'),tb=p.querySelector('.tb');
 dongPdf();
 V={id,l,m,z:1,cur:1,pg:[],pdf:null};const me=V;
 try{const pj=await napPJ();const t=pj.getDocument({url:KHO+'/sgk/'+id,rangeChunkSize:524288,disableAutoFetch:true,disableStream:true});const pdf=await t.promise;if(V!==me){pdf.destroy();return}
  me.pdf=pdf;me.n=pdf.numPages;
  const p1=await pdf.getPage(1);me.r=p1.getViewport({scale:1});
  for(let k=1;k<=me.n;k++){const dv=document.createElement('div');dv.className='tr';dv.dataset.p=k;dv.innerHTML=`<i>${toIn(id,k)>=1?'tr. '+toIn(id,k)+' · ':''}PDF ${k}</i>`;than.appendChild(dv);me.pg.push(dv)}
  co();me.io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)veTrang(+en.target.dataset.p)}),{root:than,rootMargin:'800px 0px'});me.pg.forEach(x=>me.io.observe(x));
  let tm=0;than.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(theoDoi,180)});
  const nho=trGet(id),dich=pt?Math.min(me.n,toPdf(id,pt)):(nho||1);den(dich,true);
  tb.textContent=pt?`Mở đúng trang sách ${pt} theo nội dung bài.`:(nho>1?`Mở lại trang ${nho} – trang thầy/cô (em) xem lần trước.`:'Kéo để lật trang. Ứng dụng tự nhớ trang đang xem cho lần sau.');
 }catch(e){tb.textContent='Không mở được bằng trình đọc trong ứng dụng – chuyển sang bản xem của Google Drive (chưa nhớ được trang).';than.innerHTML=`<iframe style="width:100%;height:100%;border:0;background:#fff" src="https://drive.google.com/file/d/${id}/preview"></iframe>`}}
function dongPdf(){if(V){try{V.io&&V.io.disconnect();V.pdf&&V.pdf.destroy()}catch(e){}}V=null}
function co(){if(!V)return;const than=$('#sgk-p .than');const w=Math.max(200,than.clientWidth-16)*V.z;const h=w*V.r.height/V.r.width;V.w=w;V.h=h;V.pg.forEach(x=>{x.style.width=w+'px';x.style.height=h+'px'})}
function ve(){if(!V)return;const c=V.cur;co();V.pg.forEach(x=>{const cv=x.querySelector('canvas');if(cv)cv.remove();x._ok=0});den(c,true)}
async function veTrang(k){const me=V;if(!me||!me.pdf)return;const x=me.pg[k-1];if(!x||x._ok)return;x._ok=1;
 try{const pg=await me.pdf.getPage(k);if(V!==me)return;const sc=me.w/me.r.width*Math.min(2,window.devicePixelRatio||1);const vp=pg.getViewport({scale:sc});const cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;x.appendChild(cv);await pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise}catch(e){x._ok=0}
 /* giải phóng trang ở xa để nhẹ máy */
 me.pg.forEach((y,j)=>{if(Math.abs(j+1-k)>6&&y._ok){const c=y.querySelector('canvas');if(c)c.remove();y._ok=0}})}
function den(k,ngay){if(!V||!V.n)return;k=Math.max(1,Math.min(V.n,k|0));const than=$('#sgk-p .than');const x=V.pg[k-1];if(x)than.scrollTop=x.offsetTop-8;V.cur=k;capNhat()}
function theoDoi(){if(!V)return;const than=$('#sgk-p .than');const y=than.scrollTop+than.clientHeight*0.3;let k=1;for(const x of V.pg){if(x.offsetTop<=y)k=+x.dataset.p;else break}V.cur=k;capNhat()}
function capNhat(){if(!V)return;const ip=$('#sgk-p [data-a=tr]'),ti=toIn(V.id,V.cur);if(ip&&document.activeElement!==ip)ip.value=ti>=1?ti:'';const tg=$('#sgk-p [data-tong]');if(tg)tg.textContent='(PDF '+V.cur+'/'+V.n+')';trSet(V.id,V.cur)}
window.addEventListener('resize',()=>{if(V&&V.pdf){clearTimeout(V._rz);V._rz=setTimeout(ve,250)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sgk-p')&&!e.target.closest('input,textarea,[contenteditable=true]'))dong()});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-sgkpdf]');if(!t)return;e.preventDefault();e.stopPropagation();mo(t.dataset.l,t.dataset.m,t.dataset.i,t.dataset.pt)},true);

/* ---------- tự gắn nút “📖 SGK” cạnh nội dung cần tra cứu ---------- */
const RE=/(sách giáo khoa|\bSGK\b|\btrang\s*\d{1,3}\b|\btr\.\s*\d{1,3}\b|bài đọc|đọc hiểu|đọc (?:bài|đoạn|văn bản|câu chuyện|bài thơ|đoạn thơ|thầm|to)|văn bản\s*[«“"])/i;
const VUNG=[['#k-out','#k-lop','#k-mon'],['#p-out','#p-lop','#p-mon'],['#pd-out','#pd-lop','#pd-mon'],['#bd-out','#bd-lop','#bd-mon'],['#kd-out','#kd-lop','#kd-mon'],['#lt-quiz','#lt-lop','#lt-mon']];
function chip(l,m,pt){const d=ds(l,m);if(!d.length)return null;let i=0;if(d.length>1&&pt&&/^Tập/.test(d[0][0])){/* trang lớn thường ở tập 2 – để mặc định tập theo bài */}
 const s=document.createElement('span');s.className='sgk-chip noprint';s.setAttribute('data-sgkpdf','');s.dataset.l=l;s.dataset.m=m;s.dataset.i=i;if(pt)s.dataset.pt=pt;s.setAttribute('contenteditable','false');s.title='Mở sách giáo khoa bên cạnh để đối chiếu';s.textContent='📖 SGK'+(pt?' tr.'+pt:'');return s}
function quet(root,l,m){if(!root||!l||!m||!ds(l,m).length)return;if(root.id==='lt-quiz')return;   /* v15.9.365: luyện tập – chỉ gắn nút SGK cho câu bám sát đúng nội dung bài (ô .sgk-tr do ứng dụng đặt) */let n=0;
 const els=[...root.querySelectorAll('td,li,p,div')].filter(el=>!el.querySelector('td,li,p,div,table')&&!el.closest('.sgk-chip,[data-sgkpdf],.noprint:not(.sgk-q),#k-sgkbar,.th-anh,script,style'));
 for(const el of els){if(n>=30)break;if(el.querySelector('.sgk-chip'))continue;const t=el.textContent;if(!t||t.length<8)continue;const mm=t.match(RE);if(!mm)continue;
  const pg=(t.match(/(?:\btrang|\btr\.)\s*(\d{1,3})\b/i)||[])[1];const c=chip(l,m,pg);if(!c)break;el.appendChild(document.createTextNode(' '));el.appendChild(c);n++}}
const gt=s=>{const e=$(s);return e?e.value:''};
let quetHet=function(){if(!$('#sgk-css'))css();for(const [o,a,b] of VUNG){const r=$(o);if(r&&r.innerHTML.length>50)quet(r,gt(a),gt(b))}
 const gm=$('#gio-modal');if(gm&&gm.dataset.l)quet(gm.querySelector('.nd'),gm.dataset.l,gm.dataset.m);ltBar()}
/* thanh mở SGK khi học sinh luyện tập (không hiện khi làm bài kiểm tra có tính giờ) */
function ltBar(){const w=$('#lt-wrap'),q=$('#lt-quiz');if(!w||!q)return;let b=$('#lt-sgk');const l=gt('#lt-lop'),m=gt('#lt-mon');
 if(w.classList.contains('hide')||dangKT()||!ds(l,m).length){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='lt-sgk';b.className='noprint';b.style.cssText='margin:4px 0 8px;font-size:13.5px;color:#0d47a1';q.parentNode.insertBefore(b,q)}
 b.innerHTML='Được mở sách giáo khoa để tham khảo khi luyện tập: '+nut(l,m,'','display:inline-block;margin:2px 4px;padding:3px 10px;border:1px solid #90caf9;border-radius:8px;background:#f3f8ff;color:#0d47a1;cursor:pointer')}

/* ---------- v15.9.211: mở ĐÚNG TRANG bài học (mục lục SGK đã đối chiếu) ---------- */
let TR=null,trNap=null;
function napTR(){if(TR)return Promise.resolve(TR);if(trNap)return trNap;trNap=fetch('sgktrang.json?v=5').then(r=>r.json()).then(j=>TR=j).catch(()=>TR={});return trNap}
const bo=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
const loi=t=>bo(String(t).replace(/^(Bài|Unit|Chủ đề|Tiết|Lesson)\s*\d+\s*[.:]?\s*/i,''));
function timTrang(l,m,cd,q){const L=(TR||{})[(+l)+'|'+m];if(!L||!L.length)return null;const C=bo(cd),Q=bo(q);let best=null,bs=0;
 for(const e of L){const t=loi(e[0]),tf=bo(e[0]),ch=bo(e[4]||'');let s=0;
  if(t.length>=6&&Q&&(' '+Q+' ').includes(' '+t+' '))s=5;
  if(C){if(C===tf||C===t)s=Math.max(s,6);else if(t.length>=6&&(' '+C+' ').includes(' '+t+' '))s=Math.max(s,4);else if(C.length>=6&&(' '+tf+' ').includes(' '+C+' '))s=Math.max(s,3);
   else if(ch&&C.length>=6&&(ch===C||(' '+ch+' ').includes(' '+C+' ')))s=Math.max(s,2)}
  if(e[3])s-=.5;if(s>bs){bs=s;best=e}}
 return bs>=2?{i:best[1],pt:best[2],uoc:!!best[3],ten:best[0]}:null}
function chipTrang(l,m,r){const d=ds(l,m);if(!d.length||!r)return '';const tap=d.length>1?' '+E(d[Math.min(r.i,d.length-1)][0]):'';
 return `<span class="sgk-chip" data-sgkpdf data-l="${+l}" data-m="${E(m)}" data-i="${r.i}" data-pt="${r.pt}" title="Mở SGK đúng trang bài ${E(r.ten)}">📖 SGK${tap} · ${r.uoc?'khoảng ':''}tr. ${r.pt}</span>`}
async function ganTrang(){const q=$('#lt-quiz');if(!q)return;const l=gt('#lt-lop'),m=gt('#lt-mon');if(!l||!m||!ds(l,m).length||dangKT())return;
 await napTR();const b=$('#lt-sgk'),cdv=gt('#lt-cd');if(b&&cdv&&cdv!=='__all'&&!b.querySelector('[data-pt]')){const r=timTrang(l,m,cdv,'');if(r)b.insertAdjacentHTML('beforeend',' · <b>Bài đang ôn:</b> '+chipTrang(l,m,r))}
 const els=[...q.querySelectorAll('.sgk-tr:not([data-xong])')];if(!els.length)return;
 els.forEach(el=>{el.dataset.xong=1;const box=el.parentNode;const r=timTrang(l,m,el.dataset.cd,box?box.textContent:'');if(!r)return;
  box.querySelectorAll('.sgk-chip:not([data-pt])').forEach(c=>c.remove());el.innerHTML=chipTrang(l,m,r)});
}
const _qh=quetHet;quetHet=function(){_qh();ganTrang().catch(()=>{})};
window.TLGV_SGK_TRANG={timTrang,napTR};
let hen=0;const henQuet=()=>{clearTimeout(hen);hen=setTimeout(()=>{try{quetHet()}catch(e){}},350)};
function gan(){for(const [o] of VUNG){const r=$(o);if(r&&!r._sgkObs){r._sgkObs=1;new MutationObserver(henQuet).observe(r,{childList:true})}}
 if(!document.body._sgkObs){document.body._sgkObs=1;new MutationObserver(ms=>{for(const mu of ms)for(const x of mu.addedNodes)if(x.id==='gio-modal'||x.id==='lt-wrap'){henQuet();return}}).observe(document.body,{childList:true})}
 const w=$('#lt-wrap');if(w&&!w._sgkObs){w._sgkObs=1;new MutationObserver(henQuet).observe(w,{attributes:true,attributeFilter:['class']})}
 const f=$('#lt-float');if(f&&!f._sgkObs){f._sgkObs=1;new MutationObserver(henQuet).observe(f,{attributes:true,attributeFilter:['class']})}}
/* Thanh “Đối chiếu SGK” ở mục Soạn bài – nằm NGOÀI #k-out */
function thanh(){const o=$('#k-out');if(!o)return;let b=$('#k-sgkbar');
 const l=gt('#k-lop'),m=gt('#k-mon'),kv=gt('#k-baisgk');
 const h=l&&m?nut(l,m,kv,'display:inline-block;margin:2px 4px;padding:4px 10px;border:1px solid #90caf9;border-radius:8px;background:#f3f8ff;color:#0d47a1;cursor:pointer'):'';
 if(!h){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='k-sgkbar';b.className='noprint';b.style.cssText='margin:0 0 8px;font-size:14px';o.parentNode.insertBefore(b,o)}
 b.innerHTML='<b>Đối chiếu SGK</b> <small style="color:#607d8b">(mở bên cạnh, tự nhớ trang)</small>: '+h}
['change','input'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target&&/^k-(lop|mon|baisgk)$/.test(e.target.id))setTimeout(thanh,30);if(e.target&&/^(lt|p|d)-(lop|mon)$/.test(e.target.id))henQuet()}));
document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{thanh();gan()},800));setTimeout(()=>{thanh();gan()},1500);setInterval(()=>{if(!$('#k-sgkbar'))thanh();gan()},4000);
window.TLGV_SGK={ds,nut,mo,dong,duoc:()=>true,laGV,tapBai,thanh,quet:quetHet};
})();
