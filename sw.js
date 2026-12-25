/* v15.9.307 — Mở nhanh, ít tải lại:
   - Tệp có ?v=<mã băm nội dung>: lấy từ bộ nhớ đệm ngay (tệp không đổi giữa các phiên bản thì KHÔNG tải lại).
   - Trang chính và tệp khác: thử mạng tối đa vài giây; quá hạn/mất mạng thì dùng bản đã lưu.
   - Bộ nhớ đệm cố định 'tlgv-tep' (không xoá cả khối khi lên phiên bản); kho câu hỏi 'tlgv-kho' giữ nguyên. */
const V='15.9.378',C='tlgv-tep';
const F=["./", "manifest.json", "icon-192.png", "icon-512.png", "baigiang.js?v=c1c5743531", "baocao.js?v=72c6821b83", "baove.js?v=d3bc9186f6", "bgtt.js?v=809c68daf5", "bttoan79.js?v=875ea8e004", "cautruc.js?v=e381e04e01", "chuanhoa.js?v=38daadb972", "config.js?v=7dd07a87a3", "congthuc.js?v=190abee802", "ct_yccd.json?v=81db4cd5df", "cttoan.js?v=cd3a1951b7", "dautruong.js?v=44567854a8", "diaphuong.js?v=83a8e3760e", "gbtool.js?v=2886ad4510", "giobai.js?v=281735e6bb", "goiy.js?v=d737f35f85", "hgtoan.js?v=cfc83f2af3", "hinhanh.js?v=fa0b0d9ca2", "hinhsgk6.js?v=18e0578cd9", "hinhth.js?v=5a55dfc4d5", "hinhvat.js?v=f0f8fde612", "hoclieu.js?v=e2d7557ec4", "hotro.js?v=d2f82e1d77", "hotrott.js?v=cf190df4fa", "kho.js?v=40a3b63314", "kho_mau.js?v=933d7f3928", "loa.js?v=410fa9e7c3", "loigiai_toan.js?v=6c87d481f3", "luyenviet.js?v=468c83360b", "maymp.js?v=ba868b5902", "maymp2.js?v=fc1e7dcd23", "mophong_plus.js?v=fa1ff71592", "mophong_thcs.js?v=556a506147", "mophong_tuongtac.js?v=98681316ee", "nopbai.js?v=a6dc969890", "rungchuong.js?v=43348a4e2b", "sgkpdf.js?v=091a7e43b9", "sim_moi_kh.js?v=d64856eb12", "sim_moi_khtn.js?v=9a6caf5c05", "sim_moi_toan.js?v=6b67da199e", "sinhth.js?v=9eb7fa7d8c", "soantuan.js?v=e45ae01087", "sua_sim.js?v=bcf2305563", "sua_sim2.js?v=ffcebbd5a3", "tg.js?v=6b060d4fbe", "thidiem_ps.js?v=ebda521e7f", "thongke.js?v=c0ca909c04", "tichhop.js?v=1dd5c29b8f", "trochoi2.js?v=df3dcbbb56", "truong.js?v=f9c7772e7e", "vatoan.js?v=8be0bf0dfe", "vatoan2.js?v=cb0a948f1b"];
const OPT=['manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.match(u).then(r=>{if(r&&u!=='./')return;const p=c.add(new Request(u,{cache:'reload'}));return OPT.includes(u)?p.catch(()=>{}):p})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tlgv-v')).map(x=>caches.delete(x))))
 .then(()=>caches.open(C)).then(c=>c.keys().then(ks=>{const giu=new Set(F.map(u=>new URL(u,self.registration.scope).href));
   return Promise.all(ks.filter(r=>{const u=new URL(r.url);return u.searchParams.has('v')&&/^[0-9a-f]{10}$/.test(u.searchParams.get('v'))&&!giu.has(r.url)}).map(r=>c.delete(r)))}))
 .then(()=>self.clients.claim()))});
function luu(req,r){if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp)).catch(()=>{})}return r}
function mangTruoc(req,ms){
 return new Promise(res=>{let xong=false;
  const cache=()=>caches.match(req,{ignoreSearch:true}).then(r=>r||(req.mode==='navigate'?caches.match('./'):null)).catch(()=>null);
  const t=setTimeout(()=>{cache().then(r=>{if(r&&!xong){xong=true;res(r)}})},ms);
  fetch(req,{cache:'no-cache'}).then(r=>{clearTimeout(t);luu(req,r);if(!xong){xong=true;res(r)}})
   .catch(()=>{clearTimeout(t);cache().then(r=>{if(!xong){xong=true;res(r||Response.error())}})});
 })}
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==location.origin)return;
 /* v15.9.311: chỉ tệp có mã băm 10 ký tự mới lấy bộ nhớ đệm trước; ?v=số tay (vd labx/95/?v=3) đi mạng trước để luôn có bản mới */
 if(u.searchParams.has('v')&&/^[0-9a-f]{10}$/.test(u.searchParams.get('v'))){e.respondWith(caches.match(req).then(r=>r||fetch(req).then(x=>luu(req,x))));return}
 e.respondWith(mangTruoc(req,req.mode==='navigate'?3500:5000));
});
