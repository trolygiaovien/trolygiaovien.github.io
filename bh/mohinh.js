/* v15.9.274 – NẠP MÔ HÌNH 3D THẬT (glTF/GLB miễn phí: Poly Haven CC0, Smithsonian CC0, Solar System Scope CC BY…).
   Dữ liệu mô hình nằm trên máy chủ kho (window.BH_GLB do gói gp_* nạp vào), tệp này chỉ là bộ giải.
   BH_MH.tai(ten) → Promise<THREE.Group>  (mỗi lần gọi trả về một bản sao)
   BH_MH.anh(ten) → Promise<THREE.Texture> (ảnh bề mặt hành tinh… trong BH_ANH)
   BH_MH.vua(obj,kichThuoc) – phóng/thu cho cạnh lớn nhất = kichThuoc, đặt đáy chạm y=0, tâm x,z = 0 */
(function(){
'use strict';
const T=window.THREE;const kho={};
const raw=b64=>{const s=atob(b64);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer};
function tai(ten){if(!kho[ten]){const d=(window.BH_GLB||{})[ten];if(!d)return Promise.reject(new Error('thiếu mô hình '+ten));
  kho[ten]=new Promise((ok,loi)=>{const L=new T.GLTFLoader();if(T.MeshoptDecoder)L.setMeshoptDecoder(T.MeshoptDecoder);L.parse(raw(d),'',g=>ok(g.scene),loi)})}
 return kho[ten].then(s=>{const c=s.clone(true);c.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.castShadow=m.receiveShadow=true}});return c})}
const anhKho={};
function anh(ten){if(!anhKho[ten]){const d=(window.BH_ANH||{})[ten];if(!d)return Promise.reject(new Error('thiếu ảnh '+ten));
  anhKho[ten]=new Promise(ok=>{const im=new Image();im.onload=()=>{const t=new T.Texture(im);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;ok(t)};im.src=d})}return anhKho[ten]}
function vua(o,k){const b=new T.Box3().setFromObject(o),s=new T.Vector3();b.getSize(s);const m=Math.max(s.x,s.y,s.z)||1;o.scale.multiplyScalar(k/m);
 const b2=new T.Box3().setFromObject(o),c=new T.Vector3();b2.getCenter(c);o.position.x-=c.x;o.position.z-=c.z;o.position.y-=b2.min.y;return o}
window.BH_MH={tai,anh,vua};
})();
