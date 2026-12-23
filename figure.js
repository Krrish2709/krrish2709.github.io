// The Monte Carlo experiment: 180 simulated index paths, with a coin at the end of each one.
function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function simulate(mu=.07,s=.16,seed=42){
 let r=random(seed),normal=()=>Math.sqrt(-2*Math.log(1-r()))*Math.sin(6.283*r())
 return Array.from({length:180},()=>{let p=[100];for(let i=1;i<=250;i++)p.push(p[i-1]*Math.exp((mu-s*s/2)/50+s*normal()/Math.sqrt(50)));return p})
}
function monte(){
 return sec('exp','white','100vh','<div class="flow lab-page"><a class="back" href="#lab">← All experiments</a><h1>Monte Carlo paths</h1><p>Start an index at 100 and simulate 180 possible futures. Adjust the annual drift and volatility to see how the five-year distribution changes.</p><form class="params"><label>Drift · <output></output><input type="range" min="-10" max="20" value="7"></label><label>Volatility · <output></output><input type="range" min="0" max="40" value="16"></label><button class="btn">Resample</button><button class="lnk" type="reset">Reset</button></form><canvas id="paths" tabindex="0" role="img" aria-label="180 simulated index paths over five years. Use the left and right arrow keys to read the median."></canvas><p id="summary" class="fig" aria-live="polite"></p><p>The dark line is the median at each date. Paths follow geometric Brownian motion with 50 steps per year. Moving a slider reuses the same random draws. The chart clips high values, but the summary includes every path.</p><a class="btn" href="#gold">Explore gold-linked borrowing</a></div>','reads')
}
// Shared with the coin scene, which reads where each path ends.
const mc={t:0,max:0,paths:null,at:()=>[0,0]}
function mountMonte(){
 const c=main.querySelector('#paths'),g=c.getContext('2d'),form=main.querySelector('form'),[drift,vol]=form.querySelectorAll('input')
 let seed=42,mid,x=null,dirty=true,five=[C.gold,C.navy,C.green,C.azure,C.orange].map(v=>`rgb(${v.map(k=>Math.round(k*255))})`)
 mc.t=REDUCE?1:0;mc.canvas=c
 const L=()=>c.clientWidth<520?36:52,X=i=>L()+(c.clientWidth-L()-22)*i/250,Y=v=>c.clientHeight-34-(c.clientHeight-54)*v/mc.max
 const val=(p,q)=>{const i=Math.min(249,Math.floor(q));return mix(p[i],p[i+1],q-i)}
 mc.at=i=>{const q=mc.t*250;return[X(q),Y(val(mc.paths[i],q))]}
 function draw(){
  const W=c.clientWidth,H=c.clientHeight,d=Math.min(2,devicePixelRatio||1);c.width=W*d;c.height=H*d;g.scale(d,d);g.lineJoin='round'
  const step=mc.max/5,q=mc.t*250,n=Math.floor(q),text=(s,a,b,al='center')=>{g.fillStyle='#17181c';g.font='600 '+(W<520?13:15)+'px "Red Hat Text",sans-serif';g.textAlign=al;g.fillText(s,a,b)}
  const path=(p,col,w,al)=>{g.globalAlpha=al;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(X(0),Y(100));for(let i=2;i<=n;i+=2)g.lineTo(X(i),Y(p[i]));g.lineTo(X(q),Y(val(p,q)));g.stroke();g.globalAlpha=1}
  for(let i=0;i<=5;i++){g.strokeStyle='#dfe4ec';g.lineWidth=1;g.beginPath();g.moveTo(L(),Y(i*step));g.lineTo(W-22,Y(i*step));g.stroke();text(i*step,L()-9,Y(i*step)+5,'right');text(i?i+'y':'0',X(i*50),H-8)}
  g.save();g.beginPath();g.rect(L(),6,W,H-38);g.clip();mc.paths.forEach((p,i)=>path(p,five[i%5],1.2,.34));path(mid,'#17181c',4,1);g.restore()
  if(x!==null&&mc.t===1){const j=Math.round(clamp((x-L())/(W-L()-22))*250),s=(j/50).toFixed(2)+'y · Median '+mid[j].toFixed(1);g.strokeStyle='#17181c';g.beginPath();g.moveTo(X(j),8);g.lineTo(X(j),Y(0));g.stroke();const w=g.measureText(s).width+26,a=clamp(X(j)-w/2,0,W-w);g.fillStyle='#17181c';g.beginPath();g.roundRect(a,Math.max(4,Y(mid[j])-52),w,32,16);g.fill();text(s,a+13,Math.max(4,Y(mid[j])-52)+21,'left');g.fillStyle='#fff';g.fillText(s,a+13,Math.max(4,Y(mid[j])-52)+21)}
 }
 function update(){
  for(const i of [drift,vol])i.previousElementSibling.textContent=i.value+'%'
  mc.paths=simulate(drift.value/100,vol.value/100,seed);mid=mc.paths[0].map((_,i)=>{const v=mc.paths.map(p=>p[i]).sort((a,b)=>a-b);return(v[89]+v[90])/2})
  mc.max=Math.max(25,Math.ceil(mid[250]/100)*25)*5;dirty=true
  main.querySelector('#summary').textContent='Median after five years: '+mid[250].toFixed(1)+'. '+mc.paths.filter(p=>p[250]<100).length+' of 180 paths finished below 100.'
 }
 mc.tick=dt=>{if(mc.t<1){mc.t=Math.min(1,mc.t+dt/3.4);dirty=true;Sound.change('mc',Math.floor(mc.t*30),(u,n)=>Sound.play('pluck',(val(mc.paths[n*5%180],mc.t*250)-100)/9,.7,mc.t*1.2-.6))}if(dirty){dirty=false;draw()}}
 form.oninput=()=>{mc.t=1;update()};form.onsubmit=e=>{e.preventDefault();seed++;mc.t=REDUCE?1:0;update()};form.onreset=()=>{seed=42;setTimeout(update)}
 c.onpointermove=c.onpointerdown=e=>{x=e.offsetX;dirty=true};c.onpointerleave=c.onblur=()=>{x=null;dirty=true}
 c.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();x=clamp((x??c.clientWidth/2)+(e.key==='ArrowLeft'?-10:10),L(),c.clientWidth-22);dirty=true}
 new ResizeObserver(()=>dirty=true).observe(c);document.fonts.ready.then(()=>dirty=true);update()
}
