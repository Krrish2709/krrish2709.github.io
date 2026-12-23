// One set of 3D coins, drawn with WebGL2 and no libraries, acts out every scene on the page.
// World units are CSS pixels, so coins can rest on real text and line up with real labels.
const hex=h=>[1,3,5].map(n=>parseInt(h.slice(n,n+2),16)/255)
// The site palette. Page sections and coins both read their colours from here.
const PAL={ink:'#17181c',white:'#ffffff',gold:'#ffb400',orange:'#ee7a10',blue:'#0b57a4',azure:'#2583dc',green:'#0c8257',aqua:'#2fbf9b',leaf:'#064c33',navy:'#0d2f5c',night:'#0a1c3a',sky:'#a9dbf5',haze:'#8ac7e8',sun:'#ffd45c',cream:'#fff6df',slate:'#2b5388'}
const C=Object.fromEntries(Object.entries(PAL).map(([k,v])=>[k,hex(v)]))
const I={rupee:0,house:1,pulse:2,star:3,diya:4,chip:5,cup:6,cap:7,blank:8,oil:9,ask:10,person:11,sprout:12,wheel:13,frame:14,bike:15}
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t
const glideEase=x=>{x=clamp(x);return x*x*x*(x*(x*6-15)+10)}
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)},span=(p,a,b)=>clamp((p-a)/(b-a))
const hash=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)}
const REDUCE=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches,CAP=/[?&]cap\b/.test(location.search||'')
const TAU=Math.PI*2

const Stage=(()=>{
 let cv,gl,drive=null
 function canvas(){cv=document.createElement('canvas');cv.id='stage';cv.setAttribute('aria-hidden','true');document.body.prepend(cv)
  gl=cv.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'high-performance'})
  // Without WebGL the page keeps its text, controls and flat colours.
  const on=ok=>document.documentElement.classList.toggle('gl',ok);on(!!gl);cv.addEventListener('webglcontextlost',()=>{gl=null;on(false)})}
 const E={W:0,H:0,m:false,time:0,mouse:null},F=16
 let scenes=[],N=0,data,ss=0,prog,vao,ibuf,count,u={},cam=null,active=-1,onscene=()=>{}
 function shader(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,'#version 300 es\nprecision highp float;'+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);return p}
 function atlas(){const S=256,c=document.createElement('canvas');c.width=c.height=S*4;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,S*4,S*4);g.fillStyle=g.strokeStyle='#fff';g.lineCap=g.lineJoin='round'
  const at=(k,f)=>{g.save();g.translate(S*(k%4+.5),S*(Math.floor(k/4)+.5));g.scale(S/2,S/2);g.lineWidth=.145;g.beginPath();f();g.restore()},hole=()=>{g.fillStyle='#000'}
  at(0,()=>{const a=.35;g.moveTo(-a,-.43);g.lineTo(a,-.43);g.moveTo(-a,-.14);g.lineTo(a,-.14);g.moveTo(-a,-.43);g.bezierCurveTo(.3,-.5,.3,.2,-a,.12);g.lineTo(.2,.52);g.stroke()})
  at(1,()=>{g.moveTo(-.54,-.03);g.lineTo(0,-.54);g.lineTo(.54,-.03);g.lineTo(.37,-.03);g.lineTo(.37,.44);g.lineTo(-.37,.44);g.lineTo(-.37,-.03);g.closePath();g.fill();hole();g.fillRect(-.11,.12,.22,.33)})
  at(2,()=>{g.moveTo(-.55,-.22);g.lineTo(-.2,.04);g.lineTo(0,-.32);g.lineTo(.2,.4);g.lineTo(.55,.08);g.stroke()})
  at(3,()=>{for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?.26:.6;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fill()})
  at(4,()=>{g.moveTo(0,-.62);g.bezierCurveTo(.4,-.2,.22,.08,0,.08);g.bezierCurveTo(-.22,.08,-.3,-.16,0,-.62);g.fill();g.beginPath();g.arc(0,.13,.47,.1,Math.PI-.1);g.closePath();g.fill()})
  at(5,()=>{g.fillRect(-.32,-.32,.64,.64);g.lineWidth=.09;for(const k of[-.19,0,.19]){g.moveTo(k,-.52);g.lineTo(k,.52);g.moveTo(-.52,k);g.lineTo(.52,k)}g.stroke();hole();g.fillRect(-.16,-.16,.32,.32)})
  at(6,()=>{g.moveTo(-.32,-.5);g.lineTo(.32,-.5);g.quadraticCurveTo(.32,.12,0,.14);g.quadraticCurveTo(-.32,.12,-.32,-.5);g.fill();g.fillRect(-.06,.1,.12,.26);g.fillRect(-.26,.34,.52,.14);g.lineWidth=.09;g.beginPath();g.arc(-.34,-.27,.16,1.2,5);g.stroke();g.beginPath();g.arc(.34,-.27,.16,-1.9,1.9);g.stroke()})
  at(7,()=>{g.moveTo(-.62,-.12);g.lineTo(0,-.4);g.lineTo(.62,-.12);g.lineTo(0,.16);g.closePath();g.fill();g.beginPath();g.moveTo(-.34,.09);g.lineTo(0,.25);g.lineTo(.34,.09);g.lineTo(.34,.32);g.quadraticCurveTo(0,.52,-.34,.32);g.closePath();g.fill()})
  at(9,()=>{g.moveTo(0,-.6);g.bezierCurveTo(.14,-.3,.42,-.05,.42,.16);g.arc(0,.16,.42,0,Math.PI);g.bezierCurveTo(-.42,-.05,-.14,-.3,0,-.6);g.fill()})
  at(10,()=>{g.lineWidth=.17;g.moveTo(-.27,-.26);g.bezierCurveTo(-.25,-.62,.31,-.6,.29,-.22);g.bezierCurveTo(.27,.02,0,.02,0,.24);g.stroke();g.beginPath();g.arc(0,.5,.1,0,TAU);g.fill()})
  at(11,()=>{g.arc(0,-.24,.24,0,TAU);g.fill();g.beginPath();g.moveTo(-.46,.52);g.bezierCurveTo(-.46,-.02,.46,-.02,.46,.52);g.closePath();g.fill()})
  at(12,()=>{g.lineWidth=.12;g.moveTo(0,.56);g.lineTo(0,-.1);g.stroke();g.beginPath();g.moveTo(0,-.02);g.bezierCurveTo(-.08,-.42,-.38,-.46,-.56,-.42);g.bezierCurveTo(-.52,-.08,-.3,.08,0,-.02);g.fill();g.beginPath();g.moveTo(0,.2);g.bezierCurveTo(.06,-.16,.34,-.26,.54,-.2);g.bezierCurveTo(.5,.1,.3,.28,0,.2);g.fill()})
  at(13,()=>{g.lineWidth=.12;g.arc(0,0,.5,0,TAU);g.stroke();g.lineWidth=.07;g.beginPath();for(let i=0;i<4;i++){const a=i*Math.PI/4;g.moveTo(Math.cos(a)*.5,Math.sin(a)*.5);g.lineTo(-Math.cos(a)*.5,-Math.sin(a)*.5)}g.stroke();g.beginPath();g.arc(0,0,.13,0,TAU);g.fill()})
  at(14,()=>{g.lineWidth=.1;g.strokeRect(-.5,-.36,1,.72);g.beginPath();g.moveTo(-.14,-.2);g.lineTo(.22,0);g.lineTo(-.14,.2);g.closePath();g.fill()})
  at(15,()=>{g.lineWidth=.11;for(const x of[-.4,.4]){g.beginPath();g.arc(x,.24,.2,0,TAU);g.stroke()}
   g.beginPath();g.moveTo(.4,.24);g.lineTo(.2,-.34);g.lineTo(.02,-.4);g.stroke()
   g.beginPath();g.moveTo(-.62,-.2);g.lineTo(-.16,-.13);g.quadraticCurveTo(.02,-.3,.25,-.2);g.lineTo(.17,.06);g.lineTo(.08,.3);g.lineTo(-.18,.3);g.lineTo(-.26,.02);g.lineTo(-.56,-.08);g.closePath();g.fill()})
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
 function init(n){N=n;if(!gl)return;data=new Float32Array(N*2*F)
  prog=shader(`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 q;
   layout(location=3)in vec4 a;layout(location=4)in vec4 rt;layout(location=5)in vec4 co;layout(location=6)in vec4 ik;
   uniform vec2 S;uniform float D,T;uniform vec4 V,V2,W,W2;out vec3 vn;out vec3 vq;flat out vec3 vc;flat out vec3 vi;flat out float vk;
   mat3 rx(float t){float c=cos(t),s=sin(t);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float t){float c=cos(t),s=sin(t);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rz(float t){float c=cos(t),s=sin(t);return mat3(c,s,0,-s,c,0,0,0,1);}
   void main(){mat3 R=ry(rt.y)*rx(rt.x)*rz(rt.z);vec3 l=p;l.z*=T;vec3 w=R*(l*a.w)+a.xyz;vec4 m=mix(V,W,rt.w),m2=mix(V2,W2,rt.w);mat3 G=rx(m.x)*ry(m.y);
    w=G*(w-vec3(m2.xy,0.))*m.z+vec3(m2.xy+m2.zw,0.);vn=G*R*n;vq=q;vc=co.rgb;vi=ik.rgb;vk=co.a;
    float k=max((D-w.z)/D,.02);vec2 c=(w.xy-S*.5)/(S*.5);gl_Position=vec4(c.x,-c.y-ik.a*k/(S.y*.5),1.0168*k-.10084,k);}`,
  `in vec3 vn;in vec3 vq;flat in vec3 vc;flat in vec3 vi;flat in float vk;uniform sampler2D A;out vec4 o;
   void main(){vec3 n=normalize(vn);const vec3 L=normalize(vec3(-.35,-.62,.7));float d=dot(n,L)-L.z;
    if(vq.z>.5){vec2 c=vec2(mod(vk,4.),floor(vk/4.+.01));float i=vk<-.5?0.:texture(A,(c+clamp(vq.xy,.01,.99))/4.).r;vec3 b=mix(vc,vi,i);float r=length(vq.xy-.5)*2.;b*=1.-.1*smoothstep(.86,.89,r);
     float s=pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),60.);o=vec4(b*(1.+(d<0.?.2:.42)*d)+.45*max(0.,s-pow(normalize(L+vec3(0,0,1)).z,60.)),1);}
    else o=vec4(vc*(.66+.24*(dot(n,L)+.2)),1);}`)
  for(const k of['S','D','T','V','V2','W','W2','A'])u[k]=gl.getUniformLocation(prog,k)
  const v=[],G=44,put=(x,y,z,nx,ny,nz,a,c,f)=>v.push(x,y,z,nx,ny,nz,a,c,f)
  for(let i=0;i<G;i++){const a=i/G*TAU,e=(i+1)/G*TAU,[x,y,X,Y]=[Math.cos(a),Math.sin(a),Math.cos(e),Math.sin(e)]
   for(const s of[1,-1]){for(const[q,r]of[[0,0],[x,y],[X,Y]])put(q,r,s,0,0,s,s>0?q*.5+.5:.5-q*.5,r*.5+.5,1)}
   for(const[q,r,z]of[[x,y,1],[x,y,-1],[X,Y,1],[X,Y,1],[x,y,-1],[X,Y,-1]])put(q,r,z,q,r,0,0,0,0)}
  count=v.length/9;vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW)
  for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12)}
  ibuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ibuf);gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW)
  for(let i=0;i<4;i++){gl.enableVertexAttribArray(3+i);gl.vertexAttribPointer(3+i,4,gl.FLOAT,false,F*4,i*16);gl.vertexAttribDivisor(3+i,1)}
  atlas()}
 function size(){const d=Math.min(2,devicePixelRatio),w=document.documentElement.clientWidth,h=cv.clientHeight||innerHeight;E.W=w;E.H=h;E.m=w<800;const cw=Math.round(w*d),ch=Math.round(h*d);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
  for(const s of scenes){if(s.el){const r=s.el.getBoundingClientRect();s.top=r.top+scrollY;s.len=r.height}s.resize?.(E)}}
 const CAM={tilt:0,yaw:0,zoom:1,px:0,py:0,ox:0,oy:0},camOf=(s,p)=>({...CAM,px:E.W/2,py:E.H/2,...s.cam?.(p,E)})
 const blank=()=>({x:0,y:0,z:0,rx:0,ry:0,rz:0,r:0,c:C.gold,k:C.ink,i:0})
 const A=blank(),B=blank(),reset=o=>{o.x=E.W/2;o.y=E.H/2;o.z=o.rx=o.ry=o.rz=o.r=0;o.c=C.gold;o.k=C.ink;o.i=0;return o}
 // Sections scroll like an ordinary page. p is progress through scene k while it is pinned. t runs from 0 to 1 as scene j scrolls up to replace it.
 // p follows the scroll with a little easing. t uses the real scroll position, so coins stay beside the text of their section.
 function locate(){let k=0;while(k<scenes.length-1&&scrollY>=scenes[k+1].top-1)k++;const s=scenes[k],hold=Math.max(1,s.len-E.H);return{k,j:k+1,p:clamp((ss-s.top)/hold),t:k<scenes.length-1?clamp((scrollY-s.top-hold)/E.H):0}}
 function put(n,o,f,dy){const j=n*F;data[j]=o.x;data[j+1]=o.y;data[j+2]=o.z;data[j+3]=Math.max(0,o.r);data[j+4]=o.rx;data[j+5]=o.ry;data[j+6]=o.rz;data[j+7]=f
  data[j+8]=o.c[0];data[j+9]=o.c[1];data[j+10]=o.c[2];data[j+11]=o.i===8?-1:o.i;data[j+12]=o.k[0];data[j+13]=o.k[1];data[j+14]=o.k[2];data[j+15]=dy}
 const setCam=(a,b,c)=>{gl.uniform4f(u[a],c.tilt,c.yaw,c.zoom,0);gl.uniform4f(u[b],c.px,c.py,c.ox,c.oy)}
 function frame(dt,paint=true){E.time+=REDUCE?0:dt*.3;E.dt=dt;ss+=(scrollY-ss)*(REDUCE?1:1-Math.exp(-dt*12));if(Math.abs(scrollY-ss)<.3)ss=scrollY
  const{k,j:nk,p,t}=drive?drive(dt,E):locate(),s=scenes[k],n=t>0?scenes[nk]:null;s.tick?.(dt,E,p,t);n?.tick?.(dt,E,0,1)
  const c1=camOf(s,p),c2=n?camOf(n,0):c1;cam=c1;s.dom?.(p,E,t);if(n){cam=c2;n.dom?.(0,E,1)}
  const now=drive?(n?nk:k):t>1-36/E.H?nk:k;if(now!==active){active=now;onscene(scenes[now])}
  if(!paint||!gl)return
  // Live scenes measure the page themselves, so they need no offset. Only a scene marked glide hands its coins to the next one.
  const up=s.live?0:-t*E.H,down=!n||n.live?0:(1-t)*E.H,glide=n&&!REDUCE&&(drive||!E.m&&s.glide);let q=0
  for(let i=0;i<N;i++){s.coin(i,p,reset(A),E);if(!n){if(A.r>0)put(q++,A,0,up);continue}
   n.coin(i,0,reset(B),E)
   // A gliding coin with a place in both scenes crosses over in one turn. Any other coin stays with its own section.
   if(glide&&A.r>0&&B.r>0){const d=hash(i+2)*.2,f=glideEase(span(t,.04+d,.76+d)),g=smooth(f*1.2),h=f<.5?A:B
    put(q++,{x:mix(A.x,B.x,g),y:mix(A.y,B.y,f),z:mix(A.z,B.z,f),rx:mix(A.rx,B.rx,f),ry:mix(A.ry,B.ry,f)+f*Math.PI,rz:mix(A.rz,B.rz,f),r:mix(A.r,B.r,f),c:h.c,k:h.k,i:h.i},f,mix(up,down,f))}
   else if(drive){const f=smooth(t),o=A.r>0?A:B;o.r*=A.r>0?1-f:f;if(o.r>0)put(q++,o,A.r>0?0:1,0)}
   else{if(A.r>0)put(q++,A,0,up);if(B.r>0)put(q++,B,1,down)}}
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  if(!q)return
  gl.enable(gl.DEPTH_TEST);gl.useProgram(prog);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,ibuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,data,0,q*F)
  gl.uniform2f(u.S,E.W,E.H);gl.uniform1f(u.D,1500);gl.uniform1f(u.T,.085);setCam('V','V2',c1);setCam('W','W2',c2);gl.drawArraysInstanced(gl.TRIANGLES,0,count,q);gl.bindVertexArray(null)}
 // Where a world point lands on screen, for pinning labels to coins.
 function project(x,y,z=0){const c=cam||camOf(scenes[0],0);let X=x-c.px,Y=y-c.py,Z=z;const cy=Math.cos(c.yaw),sy=Math.sin(c.yaw);[X,Z]=[X*cy+Z*sy,-X*sy+Z*cy];const cx=Math.cos(c.tilt),sx=Math.sin(c.tilt);[Y,Z]=[Y*cx-Z*sx,Y*sx+Z*cx]
  X=X*c.zoom+c.px+c.ox;Y=Y*c.zoom+c.py+c.oy;Z*=c.zoom;const k=(1500-Z)/1500;return[(X-E.W/2)/k+E.W/2,(Y-E.H/2)/k+E.H/2]}
 // A scene where coins rest in a low pile along the bottom. Visitors can sweep them aside, pick one up and throw it,
 // or click one to flip it. The pile then settles and rests until it is touched again.
 function loose({pick,n=100,seed=7}){const L=[],rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,TOP=1900,REST=.5;let width=0,tall=0,age=0,still=0,calm=0,on=true,held=null,last=null
  function resize(){const R=Math.sqrt(E.W*E.H)*(E.m?.021:.0205),fresh=Math.abs(E.W-width)>width*.2;if(fresh||E.H!==tall)still=0;if(fresh)width=E.W;tall=E.H
   for(let i=0;i<n;i++){const o=L[i]=L[i]||{lift:0,flip:1};o.r=R*(.86+.28*((i*37%10)/10));if(fresh){o.x=E.W*(.02+.96*rnd());o.y=E.H-o.r-rnd()*E.H*.2;o.vx=o.vy=o.va=0;o.a=(rnd()-.5)*1.6}}
   if(fresh)for(let i=0;i<150;i++)sim(1/60)}
  // from and to are where the pointer was and is in this frame, so a quick sweep cannot jump over a coin.
  function sim(dt,from,to){const K=4,q=Math.min(dt,.03)/K,pull=1-Math.exp(-q*70);let vx=0,vy=0,speed=0
   if(to){vx=clamp((to[0]-from[0])/dt,-1400,1400);vy=clamp((to[1]-from[1])/dt,-1400,1400);speed=Math.hypot(vx,vy)}
   for(let s=0;s<K;s++){const mx=to?mix(from[0],to[0],(s+1)/K):0,my=to?mix(from[1],to[1],(s+1)/K):0
    for(const d of L){
     if(d===held){d.vx+=(clamp((mx+d.ox-d.x)*28,-TOP,TOP)-d.vx)*pull;d.vy+=(clamp((my+d.oy-d.y)*28,-TOP,TOP)-d.vy)*pull}
     else{d.vy+=1500*q
      if(speed>20&&!held){const dx=d.x-mx,dy=d.y-my,l=Math.hypot(dx,dy)||1,R=d.r*2;if(l<R){const f=(1-l/R)*(1-Math.exp(-q*60));d.vx+=(vx*.55+dx/l*speed*.35-d.vx)*f;d.vy+=(vy*.55+dy/l*speed*.35-d.vy)*f;still=0}}}
     d.vx=clamp(d.vx*.997,-TOP,TOP);d.vy=clamp(d.vy,-TOP,TOP);d.x+=d.vx*q;d.y+=d.vy*q;d.a+=d.va*q;d.va*=.99}
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=L[i],b=L[j],r=a.r+b.r,dx=b.x-a.x,dy=b.y-a.y;if(Math.abs(dx)>r||Math.abs(dy)>r)continue;const l=Math.hypot(dx,dy)||.01;if(l>=r)continue
     // A held coin is heavy, so it moves the others and stays with the pointer.
     const wa=a===held?.1:1,wb=b===held?.1:1,w=2/(wa+wb),o=(r-l)*.45*w,x=dx/l,y=dy/l;a.x-=x*o*wa;a.y-=y*o*wa;b.x+=x*o*wb;b.y+=y*o*wb
     const v=(b.vx-a.vx)*x+(b.vy-a.vy)*y,side=(b.vy-a.vy)*x-(b.vx-a.vx)*y;if(Math.abs(side)>30){a.va+=side/a.r*.05;b.va+=side/b.r*.05}
     if(v<0){if(v<-150)E.hit?.(a.x,-v,i);const p=v*.55*w;a.vx+=x*p*wa;a.vy+=y*p*wa;b.vx-=x*p*wb;b.vy-=y*p*wb}}
    L.forEach((d,i)=>{if(d.y>E.H-d.r){if(d.vy>320)E.hit?.(d.x,d.vy*.6,i,'land');d.y=E.H-d.r;d.vy*=-.2;d.vx*=.985;d.va=d.vx/d.r}
     if(d.y<d.r){d.y=d.r;d.vy=Math.abs(d.vy)*.3}if(d.x<d.r){d.x=d.r;d.vx=Math.abs(d.vx)*.4}if(d.x>E.W-d.r){d.x=E.W-d.r;d.vx=-Math.abs(d.vx)*.4}})}}
  const at=(x,y,slack=1.12)=>{if(!on)return-1;let best=-1,near=1e9;L.forEach((d,i)=>{const l=Math.hypot(d.x-x,d.y-y);if(l<d.r*slack&&l<near){near=l;best=i}});return best}
  return{coins:L,resize,at,
   grab(x,y,slack){const i=at(x,y,slack);if(i<0)return false;held=L[i];held.ox=held.x-x;held.oy=held.y-y;last=[x,y];still=0;E.hit?.(x,320,i,'land');return true},
   drop(){held=null;still=0},
   // A click tosses the coin with one full turn and nudges its neighbours.
   poke(x,y,slack){const i=at(x,y,slack);if(i<0)return;const c=L[i];for(const d of L){const dx=d.x-c.x,dy=d.y-c.y,l=Math.hypot(dx,dy);if(d!==c&&l<c.r*3.4){d.vx+=dx/l*130;d.vy-=170*(1-l/c.r/4)}}
    c.vy=-Math.sqrt(3000*E.H*.24);c.vx=(rnd()-.5)*150;c.flip=0;still=0;E.hit?.(x,620,i)},
   tick(dt,E,p,t){age+=REDUCE?9:dt;on=!t&&!REDUCE;if(t&&held)held=null
    for(const d of L){d.lift+=((d===held?1:0)-d.lift)*(1-Math.exp(-dt*14));d.flip=Math.min(1,d.flip+dt/.85)}
    const to=on?E.mouse:null,from=to&&last||to;last=to&&[...to];if(t)return
    // Only coins near a moving pointer wake a resting pile.
    if(still>=REST&&!held){if(!to||Math.hypot(to[0]-from[0],to[1]-from[1])<.5||!L.some(d=>Math.hypot(d.x-to[0],d.y-to[1])<d.r*2+40))return}
    if(!dt)return;let far=0;for(const d of L){d.px=d.x;d.py=d.y}sim(dt,from,to);for(const d of L)far=Math.max(far,Math.hypot(d.x-d.px,d.y-d.py)/dt)
    calm=still===0&&far>120||held?0:calm+dt;still=held||far>12+calm*14?0:still+dt // Judge rest by distance really covered, and less strictly as time passes.
    if(still>=REST)for(const d of L)d.vx=d.vy=d.va=0},
   coin(i,p,o){if(i>=n)return;const d=L[i],f=smooth(span(age,.2+d.x/E.W*.7,.9+d.x/E.W*.7)),e=glideEase(d.flip);pick(i,o);o.x=d.x;o.y=d.y-(1-f)*36;o.r=d.r*Math.min(1,f*1.6)*(1+d.lift*.16);o.z=d.lift*46+Math.sin(e*Math.PI)*d.r*1.4;o.rz=d.a;o.rx=e*TAU*(d.flip<1?1:0)}}}
 // Wraps a scene whose shape carries meaning. Coins lean away from the pointer and can be pulled a little,
 // but each is tied to its own place by a spring and always returns to it.
 function formation(scene,n){const S=Array.from({length:n},(_,i)=>({x:0,y:0,l:0,vx:0,vy:0,vl:0,flip:1,sx:0,sy:0,r:1,i})),q=blank();let on=false,held=null,from=null,over=-1,wave=null
  const at=(x,y,slack=1.1)=>{if(!on)return-1;let best=-1,near=1e9;for(const s of S){const l=Math.hypot(s.sx-x,s.sy-y);if(l<s.r*slack&&l<near){near=l;best=s.i}}return best}
  return{...scene,coins:S,at,
   grab(x,y,slack){const i=at(x,y,slack);if(i<0)return false;held=S[i];from=[x,y];E.note?.(i,x,y,.6);return true},drop(){if(held)E.note?.(held.i,held.sx,held.sy,.4);held=null},
   poke(x,y,slack){const i=at(x,y,slack);if(i<0)return;S[i].flip=0;wave={x:S[i].sx,y:S[i].sy,d:0};E.note?.(i,x,y,.9)},
   tick(dt,E,p,t){scene.tick?.(dt,E,p,t);on=!t&&!REDUCE;if(t){held=null;wave=null}const m=on?E.mouse:null,reach=wave?Math.max(E.W,E.H)*.7:0;if(wave&&(wave.d+=dt*760)>reach)wave=null
    let now=-1;const h=Math.min(dt,.034)/3
    for(const s of S){scene.coin(s.i,p,reset(q),E);const c=project(q.x,q.y,q.z);s.sx=c[0];s.sy=c[1];s.r=q.r;let tx=0,ty=0,tl=0
     if(s===held&&m){const dx=m[0]-from[0],dy=m[1]-from[1],l=Math.hypot(dx,dy),far=s.r*4,k=far/(far+l);tx=dx*k;ty=dy*k;tl=1}
     else if(m&&!held){const dx=s.sx-m[0],dy=s.sy-m[1],l=Math.hypot(dx,dy),R=s.r*4.2;if(l<s.r)now=s.i;if(l<R){const u=l/R,k=u*(1-u)*(1-u)*6.75*s.r*.42;tx=dx/(l||1)*k;ty=dy/(l||1)*k;tl=smooth(1-l/(s.r*1.7))*.8}}
     if(wave){const a=(wave.d-Math.hypot(s.sx-wave.x,s.sy-wave.y))/200;if(a>0&&a<1)tl=Math.max(tl,Math.sin(a*Math.PI)*.75*(1-wave.d/reach))}
     for(let j=0;j<3;j++){s.vx+=((tx-s.x)*190-s.vx*23)*h;s.vy+=((ty-s.y)*190-s.vy*23)*h;s.vl+=((tl-s.l)*190-s.vl*25)*h;s.x+=s.vx*h;s.y+=s.vy*h;s.l+=s.vl*h}
     s.flip=Math.min(1,s.flip+dt/.9)}
    if(now!==over){over=now;if(now>=0)E.note?.(now,S[now].sx,S[now].sy,.32)}},
   coin(i,p,o,E){scene.coin(i,p,o,E);const s=S[i];if(!s||!o.r)return;const e=glideEase(s.flip);o.x+=s.x;o.y+=s.y;o.z+=s.l*44+(s.l>.01?i*.12:0)+Math.sin(e*Math.PI)*o.r*1.4;o.r*=1+s.l*.15;if(s.flip<1)o.rx+=e*TAU}}}
 // Pointer play, only for scenes that offer it. A sideways drag moves a coin on a touch screen, and an up or down swipe still scrolls.
 function hands(){let s=null,start=null;const root=document.documentElement,busy=e=>e.target.closest?.('a,button,input,select,summary,label,img,dialog'),end=ok=>e=>{if(!s||e.pointerId!==start.id)return;s.drop();root.classList.remove('grabbing')
   if(ok&&Math.hypot(e.clientX-start.x,e.clientY-start.y)<7&&e.timeStamp-start.t<350)s.poke(e.clientX,e.clientY,start.slack+.3);s=null;if(e.pointerType==='touch')E.mouse=null}
  addEventListener('pointermove',e=>{if(s?e.pointerId!==start.id:e.pointerType==='touch')return;E.mouse=[e.clientX,e.clientY];root.classList.toggle('can-grab',!s&&!busy(e)&&scenes[active]?.at?.(e.clientX,e.clientY)>=0)},{passive:true})
  addEventListener('pointerdown',e=>{if(s||!e.isPrimary||e.button||busy(e))return;const c=scenes[active],slack=e.pointerType==='touch'?1.6:1.12;if(!c?.grab?.(e.clientX,e.clientY,slack))return
   s=c;start={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,slack};E.mouse=[e.clientX,e.clientY];root.classList.remove('can-grab');root.classList.add('grabbing');try{root.setPointerCapture(e.pointerId)}catch{}},{passive:true})
  addEventListener('pointerup',end(true));addEventListener('pointercancel',end(false));addEventListener('selectstart',e=>{if(s)e.preventDefault()});document.addEventListener('pointerleave',()=>{if(!s)E.mouse=null})}
 // Wheel and trackpad scrolling eases to a stop. Text and coins then move in the same frame. Touch, keys and the scroll bar stay native.
 function softScroll(){let aim=null,at=0;const stop=()=>aim=null
  addEventListener('wheel',e=>{if(e.ctrlKey||e.shiftKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY)||document.querySelector('dialog[open]'))return;e.preventDefault()
   if(aim===null)aim=at=scrollY;aim=clamp(aim+e.deltaY*(e.deltaMode===1?20:e.deltaMode===2?innerHeight:1),0,document.documentElement.scrollHeight-innerHeight)},{passive:false})
  for(const k of['pointerdown','keydown','touchstart'])addEventListener(k,stop,{passive:true})
  return dt=>{if(aim===null)return;if(Math.abs(scrollY-at)>3)return stop();at+=(aim-at)*(1-Math.exp(-dt*10));if(Math.abs(aim-at)<.5)at=aim;scrollTo({top:at,behavior:'instant'});if(at===aim)stop()}}
 function start(opt){canvas();drive=opt.drive||null;scenes=opt.scenes;scenes.forEach(s=>{s.bg=s.bg||hex(s.el.style.getPropertyValue('--bg').trim())});onscene=opt.onscene||onscene;init(opt.n);if(!CAP&&!drive)hands()
  // Coins line up with real text, so wait briefly for the font and measure again if it arrives late.
  const ready=document.fonts.load('800 90px "Red Hat Display"').then(()=>document.fonts.ready).catch(()=>{});ready.then(()=>window.ready&&size())
  Promise.race([ready,new Promise(f=>setTimeout(f,1800))]).then(()=>{size();new ResizeObserver(size).observe(document.body);addEventListener('resize',size);ss=scrollY
   window.step=(n,dt=1/60)=>{for(let i=0;i<n;i++)frame(dt,i===n-1)};if(REDUCE)step(400);window.ready=true;if(CAP)return
   const ease=REDUCE?()=>{}:softScroll();let last=performance.now();const loop=n=>{const d=Math.min(.034,(n-last)/1000);last=n;if(!document.hidden){ease(d);frame(d)};requestAnimationFrame(loop)};requestAnimationFrame(loop)})}
 return{start,project,loose,formation,E,get scenes(){return scenes}}
})()

// Parts of a scene that appear only while scroll progress is inside their range.
const beats=(root,p)=>root.querySelectorAll('[data-at]').forEach(e=>{const[a,b]=e.dataset.at.split(',').map(Number);e.classList.toggle('on',p>=a&&p<(b||9))})
