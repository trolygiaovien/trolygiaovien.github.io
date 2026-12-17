const note=$('xrnote');
function setupGL(gl){
 let program=gl.createProgram();
 function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s)}
 shader(gl.VERTEX_SHADER,'attribute vec3 v,c;uniform mat4 P,V;uniform vec3 o;uniform float a;varying vec3 rgb;void main(){float s=sin(a),b=cos(a);vec3 q=vec3(b*v.x-s*v.z,v.y,s*v.x+b*v.z);gl_Position=P*V*vec4(o+q*.78,1.);rgb=c;}');
 shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 rgb;void main(){gl_FragColor=vec4(rgb,1.0);}');
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('GL');gl.useProgram(program);
 let buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 for(let [id,off] of [['v',0],['c',12]]){let loc=gl.getAttribLocation(program,id);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,off)}
 let [P,V,o,a]=['P','V','o','a'].map(id=>gl.getUniformLocation(program,id));gl.enable(gl.DEPTH_TEST);
 let count;
 return {upload(){let arr=[];for(let {pts,rgb} of faces())for(let i of [0,1,2,0,2,3])arr.push(...pts[i],...rgb.map(x=>x/255));gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);count=arr.length/6},
 render(proj,view,origin,angle){gl.uniformMatrix4fv(P,false,proj);gl.uniformMatrix4fv(V,false,view);gl.uniform3fv(o,origin);gl.uniform1f(a,angle);gl.drawArrays(gl.TRIANGLES,0,count)}}
}
async function enter(mode){
 let session;
 try{
 session=await navigator.xr.requestSession(mode);stop();audio.pause();
 const gl=document.createElement('canvas').getContext('webgl',{xrCompatible:true,alpha:true});if(!gl)throw Error('WebGL');
 await gl.makeXRCompatible();let layer=new XRWebGLLayer(session,gl);session.updateRenderState({baseLayer:layer});
 let ref=await session.requestReferenceSpace('local'),model=setupGL(gl),origin,angle;
 model.upload();
 session.addEventListener('select',()=>{$('layer').value=+$('layer').value%L.h+1;model.upload();draw()});
 session.addEventListener('end',()=>{note.textContent='Đã trở lại chế độ 3D. Chọn AR hoặc VR để mở lại.'});
 function frame(time,f){session.requestAnimationFrame(frame);let pose=f.getViewerPose(ref);if(!pose)return;
 if(!origin){let m=pose.transform.matrix;angle=Math.atan2(-m[8],m[10])+.55;origin=[m[12]-m[8]*1.25,m[13]-m[9]*1.25-.12,m[14]-m[10]*1.25]}
 gl.bindFramebuffer(gl.FRAMEBUFFER,layer.framebuffer);
 if(mode==='immersive-ar')gl.clearColor(0,0,0,0);else gl.clearColor(.035,.095,.15,1);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(L.g===7)model.upload();for(let v of pose.views){let r=layer.getViewport(v);gl.viewport(r.x,r.y,r.width,r.height);model.render(v.projectionMatrix,v.transform.inverse.matrix,origin,angle)}}
 session.requestAnimationFrame(frame)
 }catch(e){if(session)await session.end().catch(()=>{});note.textContent='Không mở được phiên XR. Kiểm tra quyền và thiết bị hoặc dùng mô hình 3D ngay tại đây.'}
}
(async()=>{let ok=false;
 for(let id of ['ar','vr']){let mode='immersive-'+id;try{if(await navigator.xr?.isSessionSupported(mode)){$(id).disabled=false;$(id).onclick=()=>enter(mode);ok=true}}catch{}}
 note.textContent=ok?'XR · Nhìn về phía trước khi mở. Chạm hoặc bấm chọn để đổi bước. Dùng nút thoát XR của thiết bị.':'Đang dùng 3D. AR/VR cần thiết bị và trình duyệt hỗ trợ WebXR. Khi triển khai, hãy dùng HTTPS.'})();
