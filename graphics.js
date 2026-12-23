// Every coin scene on the site. A scene gives each coin a position for a given scroll progress p, from 0 to 1.
// The engine in coins.js draws them and moves coins between neighbouring scenes.
const $=s=>document.querySelector(s),E=Stage.E
const face=(o,c,k,i)=>{o.c=c;o.k=k;o.i=i},txt=(id,v)=>{const e=$(id);if(e&&e.textContent!==String(v))e.textContent=v}
// Movement here should explain something or stay out of the way. Text always leads.
const five=[C.gold,C.navy,C.green,C.azure,C.orange]
// The mixed coins stand for the work on the site: public finance, households, markets, reviews, SharpStack and KrishiSetu.
const KINDS=[[C.gold,C.ink,I.rupee],[C.navy,C.white,I.house],[C.green,C.white,I.pulse],[C.azure,C.white,I.star],[C.orange,C.white,I.bike],[C.aqua,C.leaf,I.sprout]],multi=(i,o)=>face(o,...KINDS[i%6])
// Coins at the end of a price path take the colour of their line.
const pathCoin=(i,o,icon)=>face(o,five[i%5],i%5?C.white:C.ink,icon)
const order=Array.from({length:100},(_,i)=>i).sort((a,b)=>hash(a+50)-hash(b+50)),rank=[];order.forEach((v,j)=>rank[v]=j)

// Layout. Coins use the right half on a desktop and the space below the text on a phone.
const low={},measure=id=>()=>{const q=$('#'+id+' .side')||$('#'+id+' .top');low[id]=q.offsetTop+q.offsetHeight}
let beside=0 // Height of the contact note above the coins on the projects page.
const box=(id,head=id==='all'?beside:0)=>{if(!E.m)return{x:E.W*.56,y:E.H*.15+head,w:E.W*.39,h:E.H*.76-head};const y=Math.min(E.H*.8,Math.max(E.H*.55,(low[id]||0)+18+head));return{x:E.W*.05,y,w:E.W*.9,h:E.H*.97-y}}
const grid=(i,o,id,sq=1)=>{const b=box(id),s=Math.min(b.w/10,b.h*sq/10);o.x=b.x+(b.w-s*10)*(E.m?.5:1)+(i%10+.5)*s;o.y=b.y+(sq<1?0:(b.h-s*10)/2)+(Math.floor(i/10)+.5)*s;o.r=s*.45;return s}
// A tall column of 100 coins, filled from the bottom like a bar chart. k is its place among n columns.
const jar=(o,i,b,k,n,cols=5)=>{const s=Math.min(b.w/n*.84/cols,b.h/(100/cols));o.x=b.x+b.w/n*(k+.5)+(i%cols-(cols-1)/2)*s;o.y=b.y+b.h-(Math.floor(i/cols)+.5)*s;o.r=s*.46;return s}
const jarLabel=(id,b,k,n,v,cols=5,rows=100/cols)=>{const e=$(id),s=Math.min(b.w/n*.84/cols,b.h/(100/cols));e.style.left=b.x+b.w/n*(k+.5)-cols*s/2+'px';e.style.top=b.y+b.h-rows*s-(E.m?46:60)+'px';if(v!==undefined&&e.firstChild.textContent!==v)e.firstChild.textContent=v}
const place=(e,x,y)=>{e.style.left=x+'px';e.style.top=y+'px'}
const mid=id=>{const b=box(id);return{x:b.x+b.w/2,y:b.y+b.h/2,R:Math.min(b.w*.5,b.h*(E.m?.8:.56)),b}}
// Moves a displayed number smoothly toward its target, for controls that jump.
const ease=(a,b,dt,k=8)=>{const v=a+(b-a)*(REDUCE?1:1-Math.exp(-dt*k));return Math.abs(b-v)<.002?b:v}

// ---------- Opening arrangement for each study. Also used on the research page and as the end of the previous study.
const opens={
 gold:id=>({cam:p=>({tilt:-.9+p*.08,px:mid(id).x,py:mid(id).y}),coin(i,p,o){if(i>99)return;const m=mid(id),lane=i%4,a=i/100*TAU+E.time*(.32-.05*lane)*(lane%2?1:-1)+lane,R=m.R*(.43+.165*lane);o.x=m.x+Math.cos(a)*R;o.y=m.y+Math.sin(a)*R;o.z=lane*22;o.r=clamp(m.R*.082,8,26);face(o,[C.ink,C.white,C.blue,C.orange][lane],lane===1?C.ink:C.white,i%8===4?9:0)}}),
 // A ribbon of prices that keeps climbing and falling.
 risk:id=>({cam:p=>({yaw:-.2+p*.08,tilt:-.08,px:mid(id).x,py:mid(id).y}),coin(i,p,o){if(i>99)return;const{b}=mid(id),n=20,col=i%n,row=Math.floor(i/n),u=col*.33+E.time*.55,s=b.w/n,y=Math.sin(u)*.5+Math.sin(u*2.3+1)*.26+Math.sin(u*5.1)*.1,H=Math.min(b.h*.27,s*7);o.x=b.x+(col+.5)*s;o.y=b.y+b.h*.45-y*H+(row-2)*s*1.02;o.z=Math.cos(u*.8)*b.w*.09;o.r=s*.46;o.ry=Math.cos(u)*.2;face(o,[C.gold,C.sun,C.white,C.sky,C.leaf][row],row===4?C.gold:C.ink,row?8:2)}}),
 health:id=>({cam:p=>({tilt:-.4+p*.06,yaw:-.18+p*.06,px:mid(id).x,py:mid(id).y}),coin(i,p,o){if(i>99)return;const m=mid(id);grid(i,o,id);o.x=mix(m.x,o.x,.88);o.y=mix(m.y,o.y,.88);o.r*=.88;const x=i%10,y=Math.floor(i/10),w=Math.sin(x*.7+y*.5-E.time);o.z=w*o.r*.5;const f=smooth((w-.35)*2.4);o.ry=f*Math.PI;face(o,f>.5?C.gold:y%2^x%2?C.navy:C.blue,f>.5?C.ink:C.white,1)}}),
 // Twenty star ratings that keep changing their mind.
 reviews:id=>({cam:p=>({yaw:-.12+p*.06,tilt:-.06,px:mid(id).x,py:mid(id).y}),coin(i,p,o){if(i>99)return;const{b}=mid(id),q=Math.floor(i/5),c=q%2,r=Math.floor(q/2),s=Math.min(b.w/11.4,b.h/10.6);o.x=b.x+b.w/2+(c?.7:-5.7)*s+(i%5+.5)*s;o.y=b.y+b.h/2+(r-4.5)*s*1.05;o.r=s*.45;const T=E.time*.35+hash(q)*7,k=Math.floor(T),f=smooth(span(T-k,.55,.75)-(i%5)*.03),a=1+Math.floor(hash(q+k*31)*5),z=1+Math.floor(hash(q+(k+1)*31)*5),on=(f<.5?a:z)>i%5;if((a>i%5)!==(z>i%5)){o.ry=f*Math.PI;o.z=Math.sin(f*Math.PI)*24}face(o,on?C.white:hex('#cf6206'),on?C.ink:C.orange,3)}})
}

// ---------- Home
const hundred=[];for(let r=0;r<8;r++)hundred.push([-2.86,r*.56-1.96],[-2.42,r*.56-1.96]);const ring=(cx,a,b,n)=>{const q=[];let L=0;for(let i=0;i<=720;i++){const t=i/720*TAU,P=[Math.cos(t)*a,Math.sin(t)*b];if(i)L+=Math.hypot(P[0]-q[i-1][0],P[1]-q[i-1][1]);q.push([...P,L])}for(let j=0;j<n;j++){const w=q.find(v=>v[2]>=j/n*L);hundred.push([cx+w[0],w[1]])}};for(const cx of[-.74,1.95]){ring(cx,1.14,1.98,24);ring(cx,.7,1.52,18)}
// Spread the six kinds evenly through the 100, so touching coins always differ.
const mixed=[];hundred.forEach(([x,y],i)=>{const near=new Set(mixed.filter((k,j)=>Math.hypot(hundred[j][0]-x,hundred[j][1]-y)<.66)),used=k=>mixed.filter(v=>v===k).length;mixed.push(KINDS.map((_,k)=>(k+i)%6).filter(k=>!near.has(k)).sort((a,b)=>used(a)-used(b))[0])})
// The festival calendar: one row a year, Dussehra and Diwali sliding back 21 days to the stocking date.
function festScene(id,from,to){
 const doy=s=>{const[d,m]=s.split(' ');return +d+{Sep:0,Oct:30,Nov:61}[m]},D=dates.map(r=>r.slice(0,2).map(doy))
 const area=()=>{const b=box(id,E.m?44:0);if(!E.m){const y=Math.max(b.y+E.H*.05,142);b.h-=y-b.y;b.y=y}return b},dx=d=>{const b=area();return b.x+(d-2)/76*b.w},shift=p=>21*smooth(span(p,from,to))
 return{resize:measure(id),dom(p){const s=shift(p),b=area(),e=$('#dl');Sound.change('lamps',D.filter(d=>d[1]-s<=30).length,(u,n)=>Sound.play('bell',n*2,.9,.3));Sound.change('dussehra',D.filter(d=>d[0]-s<=30).length,(u,n)=>Sound.play('land',n%7,.5,.3));place(e,dx(30.5),b.y-(E.m?44:58));e.style.height=b.h+(E.m?44:58)+'px'},
 coin(i,p,o){if(i>99)return;const b=area(),rh=b.h/25;if(i<50){const y=Math.floor(i/2),lamp=i%2,d=D[y][lamp]-shift(p),early=d<=30;o.x=dx(d);o.y=b.y+(y+.5)*rh;o.r=rh*(lamp?.54:.4);o.z=lamp?8:0;face(o,lamp?(early?C.sky:C.gold):C.orange,early&&lamp?C.navy:C.ink,lamp?4:8);}else star(i,o,id)}}
}
const star=(i,o,id)=>{o.x=E.W*hash(i*3);o.y=E.H*hash(i*7)*.98;o.z=-300;o.r=i%2?0:1.6+2.4*hash(i);const t=(low[id]||E.H*.62)+(id==='notes'?90:14);if(E.m?o.y<t:o.x<E.W*(id==='notes'?.58:.5)&&(id==='notes'||o.y>E.H*.08&&o.y<t))o.r=0;face(o,[C.haze,C.white,C.sun][i%3],C.white,8)}
function homeScenes(){
 const hero=Stage.loose({pick:multi})
 const G=()=>{const room=E.H*(E.m?.98:.955)-(low['s-gold']||0)-(E.m?60:84),fit=r=>Math.min(E.W*.9/Math.ceil(301/r),room/r),rows=(E.m?[16]:[10,9,8,7]).reduce((a,r)=>fit(r)>fit(a)?r:a),s=fit(rows);return{s,rows,x0:E.W*.05+s/2,y0:E.H-s*rows-E.H*(E.m?.02:.045)+s/2}}
 const quart=[51,51,48,40]
 // One hundred geometric Brownian motion paths, using the Lab's default 7% drift and 16% volatility.
 const STEPS=250,paths=Array.from({length:100},(_,k)=>{let v=100,s=k*7919+13;const r=[100],u=()=>(s=(s*48271)%2147483647)/2147483647;for(let i=0;i<8;i++)u();for(let i=0;i<STEPS;i++){const z=Math.sqrt(-2*Math.log(u()+1e-9))*Math.cos(TAU*u());v*=Math.exp((.07-.0128)/50+.16*Math.sqrt(1/50)*z);r.push(v)}return r})
 const sorted=Array.from({length:STEPS+1},(_,i)=>paths.map(p=>p[i]).sort((a,b)=>a-b)),median=sorted.map(v=>(v[49]+v[50])/2),top=Math.max(...sorted.map(v=>v[99]))
 const fx=t=>E.W*(E.m?.05:.07)+t*E.W*(E.m?.87:.85),fy=v=>E.H*.88-(v-40)/(top-40)*E.H*(E.m?.38:.52),val=(p,t)=>{const q=t*STEPS,i=Math.min(STEPS-1,Math.floor(q));return mix(p[i],p[i+1],q-i)},go=p=>span(p,.03,.9)
 const css=c=>`rgb(${c.map(v=>Math.round(v*255))})`,rc=document.createElement('canvas'),rg=rc.getContext('2d');rc.id='race';rc.setAttribute('aria-hidden','true');$('#s-lab .pin').prepend(rc);let raced=false
 function race(p,a){if(a<=0){if(raced){rg.clearRect(0,0,rc.width,rc.height);raced=false}return}raced=true;const d=Math.min(2,devicePixelRatio),w=Math.round(E.W*d),h=Math.round(E.H*d);if(rc.width!==w||rc.height!==h){rc.width=w;rc.height=h}rg.setTransform(d,0,0,d,0,0);rg.clearRect(0,0,E.W,E.H);rg.lineJoin='round';const n=Math.floor(p*STEPS),draw=(q,c,lw,al)=>{rg.strokeStyle=c;rg.lineWidth=lw;rg.globalAlpha=a*al;rg.beginPath();rg.moveTo(fx(0),fy(100));for(let i=2;i<=n;i+=2)rg.lineTo(fx(i/STEPS),fy(q[i]));rg.lineTo(fx(p),fy(val(q,p)));rg.stroke()}
  paths.forEach((q,k)=>draw(q,css(five[k%5]),1.2,.26));draw(median,'#17181c',E.m?3.5:5,1);rg.globalAlpha=1}
 const fest=festScene('s-blog',.42,.86),rb='s-risk',hb='s-health'
 return[
 {bg:C.white,glide:true,...hero},
 Stage.formation({cam:p=>({yaw:-.14+p*.14,tilt:0,px:E.m?E.W/2:E.W*.725,py:E.m?E.H*.74:E.H*.52}),coin(i,p,o){if(i>99)return;const u=E.m?E.W*.145:Math.min(E.W*.066,E.H*.13),q=hundred[i];o.x=(E.m?E.W/2:E.W*.725)+q[0]*u;o.y=(E.m?E.H*.74:E.H*.52)+q[1]*u;o.r=u*.198;const k=mixed[i];multi(k,o);if(k===3)face(o,C.sky,C.navy,I.star);if(k===1)face(o,C.white,C.navy,I.house)}},100),
 {resize:measure('s-gold'),dom(p){const n=100+Math.round(54*span(p,.1,.32)+147*span(p,.38,.88));txt('#gn',n);Sound.change('gold',n,()=>Sound.play('land',n<154?(n-100)/11:3+(n-154)/22,n<154?.7:.9,-.5+(n-100)/200));const g=G();[[0,0],[100/g.rows,.12],[154/g.rows,.4]].forEach(([c,a],j)=>{const e=$('#l'+j);place(e,E.W*.05+Math.floor(c+.4)*g.s,g.y0-g.s/2-(E.m?48:64));e.style.opacity=p>=a?1:0})},
  coin(i,p,o){if(i>300)return;const g=G(),t=i<100?1:i<154?span(p,.1+(i-100)/54*.2,.17+(i-100)/54*.2):span(p,.38+(i-154)/147*.42,.48+(i-154)/147*.42);if(!t)return;o.x=g.x0+Math.floor(i/g.rows)*g.s;o.y=g.y0+(g.rows-1-i%g.rows)*g.s;o.r=g.s*.46;const e=smooth(t);o.r*=e;o.x+=(1-e)*g.s*1.5;face(o,i<100?C.ink:i<154?C.white:C.blue,i>=100&&i<154?C.ink:C.white,0)}},
 {resize:measure(rb),dom(p){const n=100-Math.round(62*span(p,.08,.54))+Math.round(13*span(p,.64,.86));txt('#mn',n);Sound.change('risk',n,up=>up?Sound.play('clink',(n-38)*.6,.6,.3):Sound.play('thud',0,.8,.1+hash(n)*.5));txt('#mw',n>50&&p>.6?'using the forecast':'in the NIFTY\u00a050')},
  coin(i,p,o){if(i>99)return;const s=grid(i,o,rb,.76),b=box(rb);o.x-=(b.w-s*10)*(E.m?0:.5);face(o,C.gold,C.ink,0);const k=rank[i],n=E.m?16:14;if(k<62){const a=.08+k/62*.4,up=k>=49?span(p,.64+(k-49)/13*.16,.74+(k-49)/13*.16):0;fall(o,i,k,span(p,a,a+.075),up,s,b.x,b.w,n,C.leaf,C.green)}}},
 {resize:measure(hb),dom(p){txt('#hn',p<.56?51:p<.8?48:40);for(const a of[.3,.56,.8])Sound.change('h'+a,Math.floor(span(p,a-.05,a+.09)*7),(u,v)=>Sound.play('land',v,.6,.2+v*.08));beats($('#'+hb),p)},
  coin(i,p,o){if(i>99)return;grid(99-i,o,hb);let f=0,c=i<quart[0];[[1,.3],[2,.56],[3,.8]].forEach(([k,a])=>{const next=i<quart[k],g=smooth(span(p,a-.04,a+.04));if(next!==i<quart[k-1]){f+=g;if(g>.5)c=next}});o.ry=f*Math.PI;face(o,c?C.navy:C.haze,c?C.white:C.sky,1)}},
 {...fest,dom(p){beats($('#s-blog'),p);fest.dom(p)}},
 {dom(p,E,t){const g=go(p),i=Math.round(g*STEPS),v=sorted[i];race(g,1);Sound.change('lab',Math.floor(g*30),()=>Sound.play('pluck',Math.round((val(sorted.map(v=>v[hash(Math.floor(g*30))*99|0]),g)-100)/9),.7,g*1.2-.6));txt('#yr',(g*5).toFixed(1));txt('#md',Math.round(median[i]));txt('#lo',Math.round(v[0]));txt('#hi',Math.round(v[99]))},
  coin(i,p,o){if(i>99)return;const t=go(p),q=1-clamp(t*24),R=(E.m?46:86)*Math.sqrt(hash(i)),a=hash(i+8)*TAU;o.x=fx(t)+(E.m?30:60)*q+Math.cos(a)*R*q;o.y=fy(val(paths[i],t))+Math.sin(a)*R*q;o.r=E.m?5:8;o.z=hash(i)*20+4;pathCoin(i,o,0)}}]
}
// A coin leaves its place in a grid, lands in a pile on the floor, and may climb back.
function fall(o,i,k,f,up,s,x,w,n,c,ink){const row=Math.floor(k/n),X=x+(k%n+.5+(row%2)*.45)*w/n*.97,Y=E.H*(E.m?.985:.97)-o.r*(.9+row*1.3),g=f*(1-smooth(up)),e=smooth(g);o.x=mix(o.x,X,e);o.y=mix(o.y,Y,e);o.z=g>0?6*hash(i+1):0;if(g>.5)face(o,c,ink,0)}

// ---------- Study pages
// Coins lie flat in four stacks per bond. 0 to 153 are the ordinary bond, 154 onwards the gold bond.
const towerBase=()=>{const r=E.m?E.W*.062:Math.min(E.W*.043,E.H*.072);return{r,h:r*.172,ground:E.m?E.H*.94:E.H*.87,x:E.m?[E.W*.27,E.W*.73]:[E.W*.64,E.W*.84]}}
const seat=(o,side,n,t)=>{const c=n%4,l=Math.floor(n/4),j=hash(n+side*300)*.12-.06;o.x=t.x[side]+(c%2?1:-1)*t.r*1.04+j*t.r;o.z=(c>1?1:-1)*t.r*1.04+j*t.r;o.y=t.ground-(l+.5)*t.h;o.r=t.r;o.rx=Math.PI/2;o.rz=hash(n)*6}
const drop=(o,f,i)=>{o.y-=(1-smooth(f))*o.r*2.4;o.r*=Math.min(1,f*2.5)}
const towerCam=(yaw,zoom)=>({tilt:-.42,yaw,zoom,px:E.m?E.W/2:E.W*.74,py:towerBase().ground})
const towerTag=(id,side,n,label)=>{const t=towerBase(),q=Stage.project(t.x[side],t.ground-(Math.ceil(n/4)+3)*t.h,0),e=$(id);e.style.transform=`translate(${q[0]}px,${q[1]-t.r*(E.m?1.2:.9)}px) translate(-50%,-100%)`;e.firstChild.textContent=label}
const rupees=v=>'₹'+(Math.abs(v-Math.round(v))<.02?Math.round(v):v.toFixed(2))
const farZoom=()=>E.m?.74:.56
const stories3d={
 gold:{cam:p=>towerCam(-.4+p*.16,farZoom()),
  dom(p){const a=100+54.3*span(p,.34,.46),b=100+20.3*span(p,.47,.54)+181.1*span(p,.66,.9);towerTag('#t0',0,a,rupees(p>.45?154.3:a));towerTag('#t1',1,b,p>.899?'₹301.40':rupees(p>.53&&p<.66?120.3:b));Sound.change('tower',Math.round(a+b),(u,n)=>Sound.play('land',(n-200)/28,.8,b>100?.5:.1))},
  coin(i,p,o){const t=towerBase();if(i<154){seat(o,0,i,t);const f=i<100?1:span(p,.33+(i-100)/54*.1,.38+(i-100)/54*.1);face(o,i<100?C.gold:C.white,C.ink,0);if(f<1)drop(o,f,i)}else if(i<455){const n=i-154;seat(o,1,n,t);const f=n<100?1:n<120?span(p,.46+(n-100)/20*.05,.5+(n-100)/20*.05):span(p,.65+(n-120)/181*.21,.69+(n-120)/181*.21);face(o,n<100?C.gold:n<120?C.white:C.orange,C.ink,0);if(f<1)drop(o,f,i)}}},
 // Left hundred is India, right hundred is the US. Fallen coins are the drawdown.
 risk:(()=>{const lost=[62,54],back=[[3,10],[7,23]],state=(m,p)=>{const a=span(p,.04,.27),b=span(p,.36,.5),c=span(p,.68,.86);return lost[m]*a-back[m][0]*b-back[m][1]*c},area=()=>{const b=box('story',E.m?44:64),w=b.w/2;return{b,w,s:Math.min(w*.88/10,b.h*.6/10)}}
  return{dom(p){const{b,w,s}=area();[0,1].forEach(m=>{const v=Math.round(state(m,p)),e=$('#t'+m);place(e,b.x+w*m+w*.04,b.y-(E.m?44:60));const l=(v?'−':'')+v+'%';if(e.firstChild.textContent!==l)e.firstChild.textContent=l;Sound.change('dd'+m,v,up=>up?Sound.play('thud',0,.7,m-.3):Sound.play('clink',v*.4%9,.6,m-.3))})},
  coin(i,p,o){if(i>199)return;const m=i>99?1:0,n=i%100,{b,w,s}=area(),x=b.x+w*m+w*.04;o.x=x+(n%10+.5)*s;o.y=b.y+(Math.floor(n/10)+.5)*s;o.r=s*.45;face(o,m?C.sky:C.gold,C.ink,0);const k=m?99-rank[n]:rank[n],L=lost[m],[c1,c2]=back[m];if(k<L){const a=.04+k/L*.2,up=k>=L-c1?span(p,.37,.48):k>=L-c1-c2?span(p,.69+(k-L+c1+c2)/c2*.1,.76+(k-L+c1+c2)/c2*.1):0;fall(o,i,k,span(p,a,a+.05),up,s,x,s*10,E.m?11:10,C.slate,C.navy)}}}})(),
 health:(()=>{const v=[50.7,50.8,47.7,40.1],at=[[-.2,-.05],[-.2,-.05],[.34,.5],[.66,.84]],amount=(k,p)=>k<2?1:smooth(span(p,...at[k])),area=()=>box('story',E.m?46:64)
  return{dom(p){const b=area();v.forEach((x,k)=>{const f=amount(k,p);jarLabel('#t'+k,b,k,4,f?(f===1?x:Math.round(x*f))+'%':'');$('#t'+k).style.opacity=f?1:.45});Sound.change('hh',Math.round(amount(2,p)*12+amount(3,p)*12),(u,n)=>Sound.play('land',n%12*.8,.7,n>12?.7:.3))},
  coin(i,p,o){if(i>399)return;const k=Math.floor(i/100),n=i%100,b=area();jar(o,n,b,k,4);const f=clamp(Math.round(v[k])*amount(k,p)-n);o.ry=f*Math.PI;o.z=Math.sin(f*Math.PI)*14;face(o,f>.5?(k===3?C.gold:C.white):C.slate,f>.5?(k===3?C.ink:C.blue):C.blue,1);}}})(),
 reviews:(()=>{const a=[47.3,50,63.3],z=[19.3,22,24.1],area=()=>box('story',E.m?46:64),go=(k,p)=>smooth(span(p,.34+k*.05,.48+k*.05)),last=p=>smooth(span(p,.66,.78))
  return{dom(p){const b=area(),l=last(p);a.forEach((x,k)=>{const f=go(k,p),v=mix(x,z[k],f);jarLabel('#t'+k,b,k,3,k===2&&l>.5?'58.7%':(f===0?x:f===1?z[k]:Math.round(v))+'%');const e=$('#t'+k);e.style.opacity=k<2?1-l*.75:1;const name=['Office','Games','Music'][k];e.lastChild.textContent=k===2&&l>.5?'Music, agree':name});Sound.change('rv',Math.round((go(0,p)+go(1,p)+go(2,p))*8+l*8),(u,n)=>Sound.play('land',n%10,.7,.3))},
  coin(i,p,o){if(i>299)return;const k=Math.floor(i/100),n=i%100,l=last(p);jar(o,n,area(),k,3);const x=Math.round(a[k]),y=Math.round(z[k]),f=n<y?0:n<x?span(p,.34+k*.05+(x-n)/(x-y)*.09,.39+k*.05+(x-n)/(x-y)*.09):0,ask=n<x&&f<.5;o.ry=f*Math.PI;o.z=Math.sin(f*Math.PI)*14;face(o,ask?C.orange:C.slate,ask?C.ink:C.navy,ask?10:3)
   if(l>0){if(k<2){const q=l*.8;o.c=mixc(o.c,C.navy,q);o.k=mixc(o.k,C.navy,q)}else{const g=span(l,n/100*.6,n/100*.6+.4),agree=n<59;o.ry+=g*Math.PI;if(g>.5)face(o,agree?C.aqua:C.orange,agree?C.ink:C.ink,agree?3:10)}}}}})()
}
const mixc=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]

// Sliders. Coins move toward the value the reader has chosen.
const probe3d={
 gold(){let v=281.1;const st=Array(346).fill(1);return{cam:p=>towerCam(-.24,farZoom()),tick(dt){v=ease(v,probeValue,dt);for(let n=0;n<346;n++)st[n]=ease(st[n],n<Math.round(v+20.3)?1:0,dt,9)},dom(){towerTag('#p0',0,154.3,'₹154.30');towerTag('#p1',1,v+20.3,'₹'+(v+20.3).toFixed(2))},
  coin(i,p,o){const t=towerBase();if(i<154){seat(o,0,i,t);face(o,i<100?C.gold:C.white,C.ink,0)}else{const n=i-154;if(n>345)return;seat(o,1,n,t);const f=st[n];face(o,n<100?C.gold:n<120?C.white:n<154?C.aqua:C.orange,C.ink,0);if(f<1)drop(o,f,i)}}}},
 risk(){const T=[[62,59,49],[38,27,22],[54,47,24],[34,16,14]],v=[62,59,49],area=()=>box('probe',E.m?46:64);return{tick(dt){T[probeValue|0].forEach((x,k)=>v[k]=ease(v[k],x,dt,5))},dom(){v.forEach((x,k)=>{jarLabel('#p'+k,area(),k,3,'−'+Math.round(x)+'%')})},
  coin(i,p,o){if(i>299)return;const k=Math.floor(i/100),n=i%100;jar(o,n,area(),k,3);const f=clamp((100-v[k]-n)/3+.5);o.ry=(1-f)*Math.PI;o.z=Math.sin(f*Math.PI)*14;const on=f>.5;face(o,on?[C.white,C.sun,C.gold][k]:C.green,on?C.ink:C.leaf,0);if(!on)o.r*=.8}}},
 health(){let v=10;const area=()=>{const b=box('probe',E.m?46:64),s=Math.min(b.w*.042,b.h/10);if(!E.m){b.y+=(b.h-s*10)/2;b.h=s*10}return b},q=x=>100*1.525*x/(100-x+1.525*x);return{tick(dt){v=ease(v,probeValue||10,dt)},dom(){[v,q(v)].forEach((x,k)=>jarLabel('#p'+k,area(),k,2,(k?x.toFixed(1):Math.round(x))+'%',10,10))},
  coin(i,p,o){if(i>199)return;const k=i>99?1:0,n=i%100;jar(o,n,area(),k,2,10);const f=clamp((k?q(v):v)-n),add=k&&n>=v;o.ry=f*Math.PI;o.z=Math.sin(f*Math.PI)*14;face(o,f>.02?(add?C.blue:C.ink):C.sun,f>.02?C.white:C.gold,1)}}},
 reviews(){let v=60;const arc=(i,R)=>{const{x,y,b}=mid('probe'),r=Math.min(b.w*.46,b.h*(E.m?.72:.62)),a=Math.PI*(1-i/100);return[x+Math.cos(a)*r*R,(E.m?b.y+b.h*.94:y+r*.5)-Math.sin(a)*r*R,r]}
  return{tick(dt){v=ease(v,probeValue,dt,12)},dom(){[[14,.58],[50,.62],[86,.58]].forEach(([i,R],k)=>{const[x,y]=arc(i,R),e=$('#p'+k);place(e,x-(E.m?32:44),y-24)})},
  coin(i,p,o){if(i<51){const n=i*2,[x,y,r]=arc(n,1),d=Math.exp(-(((n-v)/2.6)**2)),q=arc(n,1+d*.12);o.x=q[0];o.y=q[1];o.r=r*.0295*(1+d*.8);o.z=d*30;const human=n>=35&&n<=65;face(o,human?C.white:n<35?C.aqua:C.orange,C.ink,human?10:3)}else if(i<83){const n=i-51,q=n<16?n*2:70+(n-16)*2,[x,y,r]=arc(q,.86);o.x=x;o.y=y;o.r=r*.017;face(o,C.blue,C.white,8)}}}}
}

// ---------- SharpStack
// A motorcycle with three riders, drawn in coins. The third rider fades in and out of view.
const bike=(()=>{const L=[],add=(x,y,r,k)=>L.push([x,y,r,k]);for(const c of[-2.9,2.9]){for(let j=0;j<20;j++)add(c+Math.cos(j/20*TAU)*1.38,1.9+Math.sin(j/20*TAU)*1.38,.2,0);add(c,1.9,.42,1)}
 const line=(a,b,n)=>{for(let j=0;j<n;j++)add(mix(a[0],b[0],j/(n-1)),mix(a[1],b[1],j/(n-1)),.2,2)};line([-2.35,1.7],[-.3,1.5],5);line([-.3,1.5],[1.7,.6],5);line([-2.5,.5],[1.3,.4],9);line([2.72,1.35],[2.1,-.75],6);line([2.1,-.95],[1.45,-1.05],3)
 // Head, chest, hip, then a bent leg. The front rider also reaches for the handlebar.
 for(const[j,x]of[.45,-.9,-2.25].entries())for(const[a,b,r]of[[.2,-2.75,.5],[0,-1.62,.62],[-.12,-.52,.5],[.42,-.02,.27],[.86,.36,.24],[.72,.86,.22],[.6,1.32,.22],...(j?[]:[[.66,-1.5,.22],[1.06,-1.28,.2],[1.44,-1.1,.19]])])add(x+a,b,r,3+j);return L})()
opens.sharpstack=id=>({cam:p=>({yaw:-.16+p*.08,tilt:-.05,px:mid(id).x,py:mid(id).y}),coin(i,p,o){const q=bike[i];if(!q)return;const m=mid(id),u=Math.min(m.b.w/9.4,m.b.h/7.4),k=q[3];o.x=m.x+q[0]*u;o.y=m.y+q[1]*u;o.r=q[2]*u*.98
 if(k===0){const c=i<20?-2.9:2.9,a=Math.atan2(q[1]-1.9,q[0]-c)+E.time*.5;o.x=m.x+(c+Math.cos(a)*1.38)*u;o.y=m.y+(1.9+Math.sin(a)*1.38)*u;face(o,C.sky,C.navy,8)}else if(k===1){o.rz=E.time*.5;face(o,C.white,C.navy,13)}else if(k===2)face(o,C.azure,C.white,8)
 else{o.y+=Math.sin(E.time*1.6+k)*u*.035;const head=q[1]<-2.7,seen=k<5?1:smooth(Math.sin(E.time*.8)*1.6+.7);face(o,k<5?C.gold:mixc(C.slate,C.orange,seen),k<5?C.ink:mixc(C.slate,C.ink,seen),head?11:8);if(k===5)o.z=(1-seen)*-30}}})
const riders=[2,2,3,2,3,3,2,2]
stories3d.sharpstack=(()=>{const area=()=>{const b=box('story',E.m?46:64),s=Math.min(b.w/8,b.h/4.3);return{b,s,x:b.x+b.w/2-4*s,y:b.y+(E.m?0:(b.h-s*4)*.35)}},third=(k,p)=>smooth(span(p,.68+k*.02,.75+k*.02)),link=(k,p)=>smooth(span(p,.34+k*.02,.44+k*.02))
 return{dom(p){const{s,x,y}=area(),e=$('#t0');place(e,x+s*.04,y-(E.m?48:70));const[a,b]=p<.33?['2 riders','visible in this frame']:p<.64?['8 frames','linked into one track']:['3 riders','clear in three of the eight frames'];txt('#t0 b',a);if(e.lastChild.nodeType!==3)e.append('');if(e.lastChild.data!==b)e.lastChild.data=b;Sound.change('ride',riders.reduce((n,v,k)=>n+(link(k,p)>.5)+(v>2&&third(k,p)>.5?2:0),0),(u,n)=>Sound.play('land',n%9,.7,n/16-.5))},
 coin(i,p,o){if(i>31)return;const k=i>>2,j=i%4,{s,x,y}=area(),q=k===1?1:link(k,p);o.x=x+(k+.5)*s;o.y=y+(3.5-j)*s+(hash(k+3)-.5)*s*1.1*(1-q);o.r=s*.44;const lit=q>.5;o.ry=k===1?0:q*Math.PI
  if(j===0)face(o,lit?C.white:C.slate,lit?C.navy:C.blue,13);else if(j<3)face(o,lit?C.sky:C.slate,lit?C.navy:C.blue,11);else{const has=riders[k]>2,f=has?third(k,p):0;if(!q)o.r=0;else o.r*=k===1?smooth(span(p,.33,.4)):q;o.ry=f*Math.PI;o.z=Math.sin(f*Math.PI)*16;face(o,f>.5?C.gold:C.slate,f>.5?C.ink:C.haze,f>.5?11:10)}}}})()
// The graph. Lines are drawn between coin edges, so they never cross a coin's face.
function graphScene(){
 const svg=$('#links'),F=[],P=[],L=[];let ready='',cx=0,cy=0,R=0
 riders.forEach((n,k)=>{F.push({});for(let j=0;j<n;j++)P.push({k,j,n})})
 for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)L.push({t:1,a:F[a],b:F[b]})
 P.forEach((r,i)=>{L.push({t:0,a:F[r.k],b:r,k:r.k});P.slice(i+1).forEach(q=>{if(q.k===r.k)L.push({t:0,a:r,b:q,k:r.k})})});const hub={};F.forEach((f,k)=>L.push({t:2,a:f,b:hub,k}))
 let n1=0;for(const l of L)if(l.t===1)l.k=n1++
 const grown=(l,p)=>l.t===0?smooth(span(p,.02+l.k*.022,.1+l.k*.022)):l.t===1?smooth(span(p,.34+l.k/28*.16,.42+l.k/28*.16)):smooth(span(p,.66+l.k*.012,.76+l.k*.012)),centre=p=>smooth(span(p,.72,.84))
 return{resize(){measure('graph')();const{b}=mid('graph');R=Math.min(b.w,b.h)*.5;cx=b.x+b.w/2;cy=b.y+b.h/2;const at=(o,a,d,r)=>{o.x=cx+Math.cos(a)*d;o.y=cy+Math.sin(a)*d;o.r=r}
   F.forEach((f,k)=>at(f,k/8*TAU-Math.PI/2,R*.55,R*.1));P.forEach(r=>at(r,r.k/8*TAU-Math.PI/2+(r.j-(r.n-1)/2)*.225,R*(r.n===3&&r.j===1?.94:.87),R*.07));Object.assign(hub,{x:cx,y:cy,r:R*.19})
   svg.innerHTML=L.map(l=>`<line stroke="${['#ffb400','#a9dbf5','#ffffff'][l.t]}" stroke-width="${l.t===2?(riders[l.k]>2?6:2):l.t?1.4:2.2}" stroke-linecap="round"/>`).join('');ready='';place($('#g0'),cx,cy);$('#g0').style.fontSize=R*.17+'px'},
  dom(p){const key=p.toFixed(4)+R;if(key!==ready){ready=key;const back=1-.86*smooth(span(p,.64,.74)),dim=1-.5*smooth(span(p,.34,.44));[...svg.children].forEach((e,i)=>{const l=L[i],g=grown(l,p),dx=l.b.x-l.a.x,dy=l.b.y-l.a.y,d=Math.hypot(dx,dy)||1,s=(l.a.r+2)/d,z=mix(s,1-(l.b.r+2)/d,g);e.style.opacity=g?(l.t===1?.8*back:l.t===0?dim:1):0;e.setAttribute('x1',l.a.x+dx*s);e.setAttribute('y1',l.a.y+dy*s);e.setAttribute('x2',l.a.x+dx*z);e.setAttribute('y2',l.a.y+dy*z)})}
   $('#g0').style.opacity=centre(p)>.7?1:0;Sound.change('graph',L.filter(l=>grown(l,p)>.5).length,(u,n)=>Sound.play('pluck',n%12,.5,n/60-.5))},
  coin(i,p,o){if(i<8){const f=F[i],key=riders[i]>2?centre(p):0;o.x=f.x;o.y=f.y;o.r=f.r*(1+.16*key);face(o,C.azure,C.white,14)}else if(i<8+P.length){const r=P[i-8],g=smooth(span(p,-.02+r.k*.022,.06+r.k*.022));o.x=mix(F[r.k].x,r.x,g);o.y=mix(F[r.k].y,r.y,g);o.r=r.r*(.6+.4*g);o.z=(1-g)*-20;face(o,C.gold,C.ink,11)}else if(i===8+P.length){const c=centre(p);if(!c)return;o.x=cx;o.y=cy;o.r=hub.r*c;o.ry=(1-c)*Math.PI;face(o,C.white,C.ink,8)}}}
}
probe3d.sharpstack=()=>{const v=[49.32,66.86,68.75],on=[0,0,1],area=()=>box('probe',E.m?46:64);return{tick(dt){on.forEach((x,k)=>on[k]=ease(x,k===probeValue?1:0,dt,7))},dom(){const b=area();v.forEach((x,k)=>{jarLabel('#p'+k,b,k,3,x.toFixed(1));$('#p'+k).style.opacity=.6+.4*on[k]})},
 coin(i,p,o){if(i>299)return;const k=Math.floor(i/100),n=i%100;jar(o,n,area(),k,3);const f=n<Math.round(v[k]);if(!f){o.r*=.8;return face(o,C.sun,C.gold,8)}o.z=on[k]*8;face(o,mixc(C.white,C.blue,on[k]),mixc(C.ink,C.white,on[k]),13)}}}

// ---------- KrishiSetu
// A field that grows from left to right, ready for harvest at the far end.
const field=(()=>{const L=[];for(let c=0;c<13;c++){const h=Math.round(3+c*.72);for(let j=0;j<h;j++)L.push([c,j,h])}return L})()
opens.krishisetu=id=>({cam:p=>({yaw:-.18+p*.08,tilt:-.08,px:mid(id).x,py:mid(id).y}),coin(i,p,o){const q=field[i];if(!q||i>99)return;const{b}=mid(id),[c,j,h]=q,s=Math.min(b.w/13,b.h/12.4),w=Math.sin(E.time*.9+c*.45)*.0045*j*j;o.x=b.x+b.w/2+(c-6.2+w)*s;o.y=b.y+b.h/2+(5.7-j)*s*.98;o.r=s*.45;o.rz=w*.4;j===h-1?face(o,c>7?C.gold:C.aqua,C.ink,c>7?0:12):face(o,j%2?C.green:C.aqua,j%2?C.white:C.leaf,j?8:12)}})
stories3d.krishisetu=(()=>{const area=()=>{const b=box('story',E.m?46:64),s=Math.min(b.w/10,b.h/10);return{b,s,x:b.x+(b.w-s*10)/2,y:b.y+(E.m?0:(b.h-s*10)/2)}},a=p=>smooth(span(p,.3,.4)),z=p=>smooth(span(p,.61,.71)),dry=order.slice(0,43),isDry=new Set(dry)
 return{dom(p){const{b,x,y}=area(),e=$('#t0');place(e,x,y-(E.m?48:70));const[l,m]=p<.34?['70 in 100','farm households work under a hectare']:p<.65?['1 harvest','and 12 monthly instalments']:['43 in 100','districts were short of rain'];txt('#t0 b',l);if(e.lastChild.nodeType!==3)e.append('');if(e.lastChild.data!==m)e.lastChild.data=m;Sound.change('gap',Math.round(span(p,.05,.26)*14)+Math.round(a(p)*4)+Math.round(z(p)*4),(u,n)=>Sound.play('land',n%10,.6,.2))},
 coin(i,p,o){if(i>99)return;const{b,s,x,y}=area(),f=a(p),g=z(p),gx=x+(i%10+.5)*s,gy=y+(9.5-Math.floor(i/10))*s,u=s*10/12,base=y+s*7.6;let tx=gx,ty=gy,tr=0;if(i<12){tx=x+(i+.5)*u;ty=base;tr=u*.44}else if(i<20){tx=x+7.5*u;ty=base-(i-11)*u*.92;tr=u*.44}
  const here=f*(1-g);o.x=mix(gx,tx,here);o.y=mix(gy,ty,here);o.r=mix(s*.45,tr,here)
  if(g>.5){const d=isDry.has(i);o.ry=(1-g)*Math.PI;face(o,d?C.orange:C.blue,d?C.ink:C.white,9)}else if(f>.5)face(o,i<12?C.ink:C.green,C.white,i<12?0:12);else{const q=smooth(span(p,.04+i/70*.17,.09+i/70*.17)),low=i<70&&q>.5;o.ry=(i<70?q:0)*Math.PI;o.z=Math.sin((i<70?q:0)*Math.PI)*12;face(o,low?C.orange:C.white,low?C.ink:C.green,1)}}}})()
function yearScene(){
 const at=p=>p<.33?mix(0,4,span(p,.02,.3)):p<.64?mix(4,5.95,span(p,.35,.6)):mix(5.95,10,span(p,.66,.92)),phase=m=>m<2?['Apr–May','Land preparation']:m<4?['Jun–Jul','Sowing']:m<6?['Aug–Sep','Growing']:m<8?['Oct–Nov','Harvest']:m<9?['Nov–Dec','Repayment']:['Dec–Jan','Score update'],ring=()=>{const m=mid('year'),R=Math.min(m.b.w,m.b.h)*.5;return{...m,R:R*.8}}
 return{resize(){measure('year')();const{x,y,R}=ring();place($('#y0'),x,y);['m0','m1','m2','m3'].forEach((id,i)=>{const a=(i*3+.5)/12*TAU-Math.PI/2;place($('#'+id),x+Math.cos(a)*R*1.17,y+Math.sin(a)*R*1.17)})},
  dom(p){const m=at(p),[a,b]=phase(m);txt('#y0 b',a);txt('#y0 span',b);Sound.change('year',Math.floor(m*4),(u,n)=>Sound.play('land',n%12*.7,.6,Math.sin(n/48*TAU)*.6))},
  coin(i,p,o){if(i>47)return;const{x,y,R}=ring(),a=(i+.5)/48*TAU-Math.PI/2,m=at(p),f=smooth(clamp(m*4-i)),q=i/4,b=Math.exp(-(((q-m)/.55)**2));o.x=x+Math.cos(a)*R;o.y=y+Math.sin(a)*R;o.r=R*.058*(1+.32*b);o.z=b*24;o.ry=f*Math.PI;const on=f>.5,k=q<4?0:q<8?1:q<9?2:3;face(o,on?[C.blue,C.green,C.gold,C.navy][k]:C.haze,on?(k===2?C.ink:C.white):C.sky,on?[0,12,0,3][k]:8)}}
}
probe3d.krishisetu=()=>{let v=650;const area=()=>{const b=box('probe',E.m?46:64),s=Math.min(b.w/10,b.h/10);return{s,x:b.x+(b.w-s*10)/2,y:b.y+(E.m?0:(b.h-s*10)/2)}};return{tick(dt){v=ease(v,probeValue||650,dt)},dom(){const{x,y}=area(),d=defaultRate(probeValue||650);place($('#p0'),x,y-(E.m?46:62));txt('#p0 b',d<1?'Under 1 in 100':Math.round(d)+' in 100')},
 coin(i,p,o){if(i>99)return;const{s,x,y}=area(),f=clamp(Math.round(defaultRate(v))-i);o.x=x+(i%10+.5)*s;o.y=y+(9.5-Math.floor(i/10))*s;o.r=s*.45;o.ry=f*Math.PI;o.z=Math.sin(f*Math.PI)*14;face(o,f>.5?C.gold:C.leaf,f>.5?C.ink:C.aqua,f>.5?10:12)}}}

// The 67 bonds, one coin each, in issue order.
function bondScene(){
 let sel=0;const lift=Array(67).fill(0),range=$('#bondrange'),ax=$('#bonds .axis'),pick=$('#bonds .pick')
 const x0=()=>E.m?.12:.1,bw=()=>E.W*(.95-x0())/67,bx=i=>E.W*x0()+(i+.5)*bw(),by=v=>{const a=E.H*.86,b=Math.max(E.H*.4,(low.bonds||0)*(E.m?1:.9)+20);return a-(a-b)*v/23},rise=(i,p)=>i<21?smooth(span(p,.24+i/21*.22,.32+i/21*.22)):smooth(span(p,.6+(i-21)/46*.24,.68+(i-21)/46*.24))
 const choose=i=>{sel=clamp(Math.round(i),0,66);range.value=sel+1;$('#bondread').innerHTML=bondDetails(sel);Sound.change('bond',sel,()=>Sound.play('land',bonds[sel][9]/2.4,.8,sel/33-1))}
 range.oninput=()=>choose(range.value-1);const hit=e=>choose((e.clientX-E.W*x0())/bw()-.5);pick.onpointermove=e=>{if(e.pointerType==='mouse')hit(e)};pick.onclick=hit;choose(0)
 return{resize(){measure('bonds')();ax.innerHTML=[0,5,10,15,20].map(v=>`<path d="M${E.W*.05} ${by(v)}H${E.W*.95}" stroke="#fff" stroke-opacity=".26"/><text x="${E.W*.05}" y="${by(v)-6}">${v}%</text>`).join('')+bonds.map((b,i)=>`<path data-s stroke="${i<21?PAL.aqua:PAL.gold}" stroke-width="2"/>`).join('')},tick(dt){for(let i=0;i<67;i++)lift[i]=ease(lift[i],i===sel?1:0,dt,12)},
  dom(p){Sound.change('rise',bonds.filter((b,i)=>rise(i,p)>.5).length,(u,n)=>Sound.play('land',n/8,.7,n/33-1));ax.querySelectorAll('[data-s]').forEach((e,i)=>{const b=bonds[i];e.setAttribute('d',`M${bx(i)} ${by(b[5])}V${by(mix(b[5],b[9],rise(i,p)))}`)})},
  coin(i,p,o){const bench=i>66;if(i>133)return;const n=i%67,b=bonds[n],f=rise(n,p),s=bw(),l=lift[n];o.x=bx(n);if(bench){o.y=by(b[5]);o.r=s*.34;o.z=-6;face(o,C.haze,C.navy,8);return}o.y=by(mix(b[5],b[9],f));o.r=mix(s*(E.m?.62:.5),E.m?20:32,l);o.z=l*60+(E.m?n%2*4:0);face(o,f<.5?C.haze:n<21?C.aqua:C.gold,C.ink,l>.3||!E.m?0:8)}}
}

// ---------- Reading pages. Forty small dots down the right edge fill in as you read.
const trail=(i,o,from,r)=>{const n=i-from;if(n<0||n>39||!r)return;const all=document.documentElement.scrollHeight-E.H,s=E.H*.7/40,y=E.H*.18+(n+.5)*s;if(y<r.top||y>r.bottom)return;const f=smooth(clamp(scrollY/Math.max(1,all)*42-n));o.x=E.W-(E.m?8:24);o.y=y;o.r=(E.m?2:2.6)+f*(E.m?1:1.6);face(o,f>.5?C.gold:hex('#d5dce7'),C.ink,8)}
const reading=(from=0,extra)=>{const s={live:true,tick(){s.rect=rectOf(s.el)},coin(i,p,o){trail(i,o,from,s.rect);extra?.(i,p,o)}};return s}
// A few coins at rest on the footer line. They roll into place as the line comes into view.
const shore=(c,k)=>({live:true,tick(){E.floor=$('footer').getBoundingClientRect().top},coin(i,p,o){const n=E.m?5:9;if(i>=n)return;const r=E.m?11:18,y=E.floor??E.H*2,f=smooth(clamp((E.H-y)/66));o.r=r*(.8+.35*hash(i+5));o.x=E.W*.95-r-i*r*2.5-hash(i+2)*r*.4-(1-f)*r*3;o.y=y-o.r-1;o.rz=(hash(i)-.5)*1.2-(1-f)*3;face(o,c[i%c.length],k[i%c.length],i%c.length?8:0)}})
const rectOf=e=>{const r=e?.getBoundingClientRect();return r&&r.width?r:null}

function essayScenes(){
 const place3=n=>{const b=box('timing',E.m?44:62),w=b.w/2,s=Math.min(w*.9/7,b.h/5.2);if(!E.m)b.y+=(b.h-s*5)*.38;const m=n<30?0:1,k=m?n-30:n;return{x:b.x+w*m+w*.05+(k%7+.5)*s,y:b.y+(Math.floor(k/7)+.5)*s,s,b,w}}
 // First stocking day and number of days, counted from 1 September, for 2025, 2024 and 2023.
 const win=[[1,28],[11,30],[23,29]],at=[[.32,.42],[.64,.74]],G=[[5.5,-9],[5.8,-6.4],[4.9,-5.5],[9.1,-15.1]],signed=v=>(v<0?'−':'+')+Math.abs(v)
 const row=()=>{const b=box('growth',E.m?20:30),u=b.w/27.5;return{b,u,zero:b.x+u*16.6,h:b.h/4}}
 const teal=hex('#0f7f7a')
 const timing={resize:measure('timing'),dom(p){const a=place3(0),b=place3(30);place($('#m0'),a.x-a.s/2,a.y-a.s/2-(E.m?44:62));place($('#m1'),b.x-b.s/2,b.y-b.s/2-(E.m?44:62));const q=p<.37?100:p<.69?63:24;txt('#m0 b',q+'%');txt('#m1 b',100-q+'%');for(const[k,v]of at.entries())Sound.change('tm'+k,Math.floor(span(p,...v)*8),(u,n)=>Sound.play('land',n,.7,n/8-.3))},
  coin(i,p,o){if(i<61){const q=place3(i);o.x=q.x;o.y=q.y;o.r=q.s*.42;o.z=-14;face(o,i<30?C.slate:C.navy,C.white,8);return}const j=i-61;if(j>29)return;let from=0,f=0;at.forEach(([a,b],k)=>{const d=(29-j)/30*.05,g=smooth(span(p,a+d,b-.05+d));if(g>0){from=k;f=g}});const A=win[from],B=win[Math.min(2,from+1)],pos=w=>{const on=j<w[1],q=place3(w[0]+Math.min(j,w[1]-1));return{x:q.x,y:q.y,r:on?q.s*.46:0}},a=pos(A),b=pos(B);o.x=mix(a.x,b.x,f);o.y=mix(a.y,b.y,f);o.r=mix(a.r,b.r,f);o.z=6;face(o,C.gold,C.ink,0)}}
 const growth={resize:measure('growth'),dom(p){const{b,u,zero,h}=row(),two=span(p,.36,.6),three=p>.66;G.forEach(([a,z],r)=>{const e=$('#g'+r);place(e,b.x,b.y+h*r-(E.m?4:0));const t=signed(a)+(two>=1?' and '+signed(z):'')+(three?', '+(a-z).toFixed(1)+' points apart':' points');if(e.lastChild.textContent!==t)e.lastChild.textContent=t});Sound.change('gr',Math.round(two*15),(u,n)=>Sound.play('land',9-n/2,.7,-n/15))},
  coin(i,p,o){if(i>99)return;let n=i,r=0,side=0;for(;r<4;r++){const c=[Math.ceil(G[r][0]),Math.ceil(-G[r][1])];if(n<c[0]){side=0;break}n-=c[0];if(n<c[1]){side=1;break}n-=c[1]}if(r>3)return;const{b,u,zero,h}=row(),v=Math.abs(G[r][side]),part=Math.min(1,v-n),two=clamp(span(p,.36,.6)*16.5-n),y=b.y+h*r+(E.m?26:42)+u*.6;o.r=u*.47*Math.sqrt(part);o.y=y;o.x=zero+(n+.5)*u*(side?-1:1);if(side){if(!two){o.r=0;o.x=zero;return}o.x+=(1-two)*u;o.r*=two;face(o,teal,C.white,8)}else face(o,C.blue,C.white,8);}}
 // The share of the chosen year's stocking days, out of a hundred coins.
 let pct=24;const split=reading(100,(i,p,o)=>{if(i>99)return;const r=rectOf($('.split'));if(!r||r.top>E.H+200||r.bottom<-200)return;const s=Math.min(r.width/20,r.height/5),col=Math.floor(i/5);o.x=r.left+(col+.5)*s;o.y=r.top+(i%5+.5)*s;o.r=s*.45;const f=clamp((pct-i)/2+.5);o.ry=f*Math.PI;o.z=Math.sin(f*Math.PI)*12;face(o,f>.5?C.blue:C.aqua,f>.5?C.white:C.ink,0)});const mark=split.tick;split.tick=dt=>{mark();pct=ease(pct,yearState.pct,dt,7)}
 return[festScene('open',.25,.8),reading(100),timing,split,growth,reading(100)]
}

// ---------- Lab
function shockScene(){
 const y=Array(300).fill(0),t=[[0,0],[0,0]]
 return{live:true,tick(dt){const S=shockState;for(let d=0;d<30;d++){const v=S.returns[d]||0;for(let j=0;j<10;j++){const n=d*10+j,on=clamp(Math.abs(v)-j)*Math.sign(v);y[n]=ease(y[n],on,dt,14)}}S.rider.forEach((r,k)=>{t[k][0]=ease(t[k][0],r[0],dt,12);t[k][1]=ease(t[k][1],r[1],dt,12)})},
 coin(i,p,o){const S=shockState,r=rectOf(i<300?S.brush:S.wealth);if(!r||i>301)return;const k=r.width/520;if(i<300){const d=Math.floor(i/10),j=i%10,v=y[i],a=Math.abs(v);if(a<.04)return;o.x=r.left+(52+15*d)*k;o.y=r.top+(130-Math.sign(v)*(j+.5)*11)*k;o.r=5.6*k*Math.sqrt(a);face(o,d===S.k?C.white:v>0?C.gold:C.sky,C.ink,8)}else{o.x=r.left+t[i-300][0]*k;o.y=r.top+t[i-300][1]*k;o.r=11;o.z=20;face(o,i===300?C.gold:C.aqua,C.ink,0)}}}
}
// Forty coins sit on the model's curve and settle into its new shape when a control moves.
function curveScene(dark){
 const N=40,s=Array.from({length:N+1},()=>({x:65,y:229}))
 return{live:true,tick(dt){if(!chart.svg)return;const m=chart.vals.length-1;s.forEach((c,i)=>{const big=i===N;if(big&&chart.at==null)return;const k=big?chart.at:i/(N-1)*m,a=Math.min(m-1,Math.floor(k)),X=chart.X(k),Y=chart.Y(mix(chart.vals[a],chart.vals[a+1],k-a));c.x=ease(c.x,X,dt,9);c.y=ease(c.y,Y,dt,9)})},
 coin(i,p,o){const r=rectOf(chart.svg);if(!r||i>N||(i===N&&chart.at==null))return;const k=r.width/660,c=s[i];o.x=r.left+c.x*k;o.y=r.top+c.y*k;o.r=(i===N?17:7)*Math.max(k,.62);o.z=i===N?30:0;face(o,i===N?C.white:dark?C.gold:C.ink,i===N?C.ink:C.white,i===N?0:8)}}
}
const pathScene=()=>({live:true,tick:dt=>mc.tick(dt),coin(i,p,o){if(i>179)return;const r=rectOf(mc.canvas);if(!r)return;const[x,y]=mc.at(i);if(y<4)return;o.x=r.left+x;o.y=r.top+y;o.r=E.m?3.5:6;o.z=hash(i)*20;pathCoin(i,o,E.m?8:0)}})

// ---------- Research list. Pointing at a project changes the page to its colour and arrangement.
function researchScenes(){
 const ids=projects.map(p=>p.id),field=main.querySelector('input'),note=$('#all .connect'),rest={bg:C.white,light:false,resize(){beside=note.offsetHeight+24},...opens.gold('all')},calm=rest.coin,edge=shore(five,[C.ink,C.white,C.white,C.white,C.white]);rest.tick=edge.tick;const flat=rest.cam;rest.cam=p=>E.m?{}:flat(p)
 rest.coin=(i,p,o)=>{if(E.m)return edge.coin(i,p,o);calm(i,p,o);multi(i,o)}
 const scenes=[rest,...ids.map(id=>({...opens[id]('all'),id,bg:hex(PAL[look[id].open]),light:DARK.has(look[id].open),via:{gold:'swirl',risk:'rush',health:'wave',reviews:'fountain'}[id]}))]
 let now=0,next=0,want=0,t=0
 const rows=()=>[...main.querySelectorAll('.project')],set=id=>{want=E.m?0:ids.indexOf(id)+1;for(const r of rows())r.classList.toggle('on',!E.m&&r.dataset.id===id)}
 const box=main.querySelector('#results');box.addEventListener('pointerover',e=>{const r=e.target.closest('.project');if(r&&e.pointerType==='mouse')set(r.dataset.id)});box.addEventListener('focusin',e=>{const r=e.target.closest('.project');if(r)set(r.dataset.id)})
 field.addEventListener('filtered',()=>{const r=rows();r.length===1?set(r[0].dataset.id):set('')})
 const drive=dt=>{if(now===next&&want!==now){next=want;t=0}if(next!==now){t+=REDUCE?1:dt/(want===next?1.1:.5);if(t>=1){now=next;t=0}}return{k:now,j:next,p:.35,t:now===next?0:clamp(t)}}
 return{scenes,drive}
}

// ---------- Start the right scenes for the page.
function mountCoins(id,p,post){
 const els=[...main.querySelectorAll('.scene')],own=s=>({resize:measure(s)}),studyOpen=(k,s)=>({...own(s),...opens[k](s)})
 let list,n=140,drive
 if(id==='home'){list=homeScenes();n=301}
 else if(p){const next=projects[(projects.indexOf(p)+1)%projects.length].id;list=[{...studyOpen(p.id,'open'),glide:true},{...own('story'),...stories3d[p.id]},...(p.id==='gold'?[bondScene()]:p.id==='sharpstack'?[graphScene()]:p.id==='krishisetu'?[yearScene()]:[]),{...own('probe'),...probe3d[p.id]()},reading(),{...studyOpen(next,'next'),via:'fountain'}];n={gold:500,risk:300,health:400,reviews:300,sharpstack:300,krishisetu:140}[p.id]}
 else if(id==='research'){const r=researchScenes();list=r.scenes;drive=r.drive;n=100}
 else if(id==='lab'){list=[shockScene(),shore(five,[C.ink,C.white,C.white,C.white,C.white])];n=302}
 else if(id==='monte'){list=[pathScene()];n=180}
 else if(Object.hasOwn(labs,id)){list=[curveScene(DARK.has(labColour[id]))];n=61}
 else if(id==='festivals'){list=essayScenes()}
 else if(id==='blog'){const m=()=>mid('notes');list=[{...own('notes'),cam:p=>({tilt:-.3+p*.08,px:m().x,py:m().y}),coin(i,p,o){// Rings of coins, laid out like a rangoli.
   if(i>99)return;let k=i,R=0;const rings=[1,8,16,24,51];while(k>=rings[R]){k-=rings[R];R++}if(R===4)return star(i,o,'notes');const c=m();c.R*=.94;const a=k/rings[R]*TAU+E.time*.12*(R%2?1:-1)+R*.2,q=[0,.34,.66,1][R]*c.R*.92,petal=1+.07*Math.cos(a*8);o.x=c.x+Math.cos(a)*q*petal;o.y=c.y+Math.sin(a)*q*petal;o.z=(3-R)*12;o.r=c.R*(R?.092:.17);face(o,R===1?C.sky:R===2?C.orange:C.gold,R===1?C.navy:C.ink,R===1?I.star:R===2?I.pulse:I.rupee)}},shore([C.ink,C.white,C.blue,C.orange],[C.gold,C.ink,C.white,C.white])]}
 else if(id==='about'){const h=Stage.loose({pick:multi,n:innerWidth<800?28:40});list=[h,shore([C.ink,C.white,C.blue,C.green],[C.gold,C.ink,C.white,C.white])]}
 else if(post){const o=studyOpen('gold','open'),ring=o.coin;o.coin=(i,p,c)=>{ring(i,p,c);if(i%4===2)face(c,C.gold,C.ink,0)};list=[o,reading()]}
 else return
 if(!drive)list.forEach((s,i)=>s.el=els[i])
 for(const s of list){const d=s.dom;if(s.el?.querySelector('[data-at]'))s.dom=(p,e,t)=>{beats(s.el,p);d?.(p,e,t)}}
 const foot=on=>$('footer').classList.toggle('light',!!on);foot(els.at(-1).classList.contains('light'))
 const bar=$('header'),tint=$('meta[name=theme-color]')
 const pan=x=>clamp(x/E.W)*1.4-.7
 E.hit=(x,v,i,kind='clink')=>Sound.play(kind,i%8,clamp(v/1300)*.8,pan(x))
 E.note=(i,x,y,v)=>Sound.play('clink',(1-y/E.H)*11-1,v,pan(x)) // Higher coins ring higher.
 Stage.start({n,drive,scenes:list,onscene(s){const light=s.el?s.el.classList.contains('light'):s.light,css=`rgb(${s.bg.map(v=>Math.round(v*255))})`;document.body.classList.toggle('light',!!light);bar.style.background=css;if(drive){els[0].style.background=css;els[0].classList.toggle('light',!!light);foot(light)}tint?.setAttribute('content',css)}})
}
