const icon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const pause='M9 5v14M15 5v14',play='M6 4v16l13-8z'
function figure(lab=false){
 return '<figure><canvas tabindex="0" aria-label="Illustrative financial simulation"></canvas><figcaption><div><small>Fig. 01</small><a id="caption" href="#monte">Monte Carlo paths</a></div>'+(lab?'<span>Simulated data</span>':'<div class="controls"><button aria-label="Previous figure">'+icon('M15 5l-7 7 7 7')+'</button><button aria-label="Pause"></button><button aria-label="Next figure">'+icon('M9 5l7 7-7 7')+'</button></div>')+'</figcaption></figure>'
}
function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function simulate(mu=.07,s=.16,seed=42){
 let r=random(seed),normal=()=>Math.sqrt(-2*Math.log(1-r()))*Math.sin(6.283*r())
 return Array.from({length:180},()=>{let p=[100];for(let i=1;i<=250;i++)p.push(p[i-1]*Math.exp((mu-s*s/2)/50+s*normal()/Math.sqrt(50)));return p})
}
function mount(lab=false){
 const c=document.querySelector('canvas'),ctx=c.getContext('2d'),buttons=document.querySelectorAll('.controls button'),caption=document.querySelector('#caption')
 let paths,mid,n=0,stop=matchMedia('(prefers-reduced-motion: reduce)').matches||lab,hover=false,x=null,y=null,t=0,old=performance.now(),frame
 function data(mu,s,seed){paths=simulate(mu,s,seed);mid=paths[0].map((_,i)=>{let v=paths.map(p=>p[i]).sort((a,b)=>a-b);return (v[89]+v[90])/2})}
 data()
 function draw(){
 let W=c.clientWidth,H=c.clientHeight,d=devicePixelRatio||1
 c.width=W*d;c.height=H*d;ctx.scale(d,d)
 let progress=stop||hover?1:Math.min(1,.25+t/1700);let l=36,w=W-49,h=H-42,b=h+10,blue='#235888',teal='#31827e',grey='#566a7c'
 function line(points,color,width=1){ctx.beginPath();points.forEach(([a,b])=>ctx.lineTo(a,b));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
 function dot(a,b,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill()}
 function label(str,a,b,align='center',col=grey){ctx.fillStyle=col;ctx.font=(W<420?10:12)+'px Plex,monospace';ctx.textAlign=align;ctx.fillText(str,a,b)}
 function tip(str,a,z){let width=ctx.measureText(str).width+22;a=Math.min(W-width-1,Math.max(0,a));z=Math.max(1,z-33);ctx.fillStyle='#213850';ctx.fillRect(a,z,width,25);label(str,a+10,z+17,'left','white')}
 const X=i=>l+w*i/250
 let j=Math.max(0,Math.min(250,Math.round((x-l)*250/w)))
 if(n===0||n===1){
 let step=n?50:lab?Math.max(25,Math.ceil(mid[250]/100)*25):50,max=step*5,Y=v=>b-h*v/max
 for(let i=0;i<=5;i++){let z=Y(i*step);line([[l,z],[W-13,z]],'#dae2e7',.8);label(i*step,l-8,z+4,'right');label(i?i+'y':'0',X(i*50),b+21)}
 ctx.save();ctx.beginPath();ctx.rect(l,9,w,h+1);ctx.clip()
 let end=stop||hover||lab?250:Math.min(250,Math.floor(180+t/26))
 let trace=(p,col,weight)=>line(p.slice(0,end+1).map((v,i)=>[X(i),Y(v)]),col,weight)
 if(!n){
 paths.forEach((p,i)=>trace(p,i%4?'rgba(41,98,158,.18)':'rgba(44,141,130,.24)',.85))
 ;[2,21,54,82].forEach((k,i)=>trace(paths[k],[blue,teal,'#b08a4a','#578cba'][i],1.2))
 trace(mid,'#163e69',2.2)
 }else{
 let p=paths[21],vol=p.map((v,i)=>{let u=p.slice(Math.max(0,i-12),i+1).slice(1).map((z,k)=>Math.log(z/p[Math.max(0,i-12)+k]));let a=u.reduce((a,b)=>a+b,0)/(u.length||1);return 100*Math.sqrt(50*u.reduce((a,b)=>a+(b-a)**2,0)/(u.length||1))})
 trace(p,blue,1.7);trace(vol,teal,1.5);label('Index / rolling volatility (%)',l+10,28,'left')
 }
 ctx.restore()
 if(x!==null){let a=X(j),v=n?paths[21][j]:mid[j];line([[a,10],[a,b]],grey);dot(a,Y(v),4,blue);tip((j/50).toFixed(2)+'y · '+(n?'Index ':'Median ')+v.toFixed(1),a+5,Y(v))}
 }else if(n===2){
 let r=random(231),labels=['Oil','Rates','Gold','FX','VIX'],centers=labels.map((v,i)=>[W/2+Math.cos(i*1.257)*w*.29,H/2+Math.sin(i*1.257)*h*.32])
 let pick=centers.findIndex(([a,b])=>x!==null&&Math.hypot(x-a,y-b)<48)
 centers.forEach((u,i)=>{centers.slice(i+1).forEach(v=>line([u,v],pick<0||pick===i?'#83acbd':'#dce6ea'));for(let k=0;k<22;k++){let a=r()*6.28,R=h*(.07+.14*r())*progress,v=[u[0]+R*Math.cos(a),u[1]+R*Math.sin(a)],col=pick<0||pick===i?i%2?teal:blue:'#dce6ea';line([u,v],col+'66');dot(...v,2.6,col)}})
 centers.forEach(([a,b],i)=>{dot(a,b,18,blue);label(labels[i],a,b+4,'center','white')})
 }else{
 let r=random(44),z=paths.map(p=>Math.log(p[5]/100)*100)
 line([[l,10],[l,b],[l+w,b]],grey)
 if(n===3){z.forEach(v=>dot(l+w*(.5+v/32),b-h*(.5+.02*v+.36*progress*(r()-.5)),3,'#3979a599'));line([[l,b-h*.18],[l+w,b-h*.82]],teal,2);label('Factor return (%)',W/2,b+21);if(x!==null)tip('Fitted value '+(((x-l)/w*32-16)*.64).toFixed(2)+'%',x,y)}
 else{let counts=Array(24).fill(0);z.forEach(v=>counts[Math.floor(v/1.5+12)]++);counts.forEach((v,i)=>{let a=l+w*i/24,m=progress*v*h/Math.max(...counts);ctx.fillStyle=x>=a&&x<a+w/24?teal:'#6799bf';ctx.fillRect(a,b-m,w/24-2,m)});label('Log return (%)',W/2,b+21);if(x>=l&&x<l+w)tip(counts[Math.floor((x-l)*24/w)]+' paths',x,y)}
 }
 }
 c.onpointermove=c.onpointerdown=e=>{hover=true;x=e.offsetX;y=e.offsetY;draw()}
 c.onpointerleave=c.onblur=()=>{hover=false;x=null;draw()}
 c.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();hover=true;x=Math.max(36,Math.min(c.clientWidth-13,(x??c.clientWidth/2)+(e.key==='ArrowLeft'?-10:10)));y=c.clientHeight/2;draw()}}
 let obs=new ResizeObserver(draw);obs.observe(c);document.fonts.ready.then(draw);draw()
 if(lab){let seed=42;const form=document.querySelector('form')
 function update(){let [a,s]=form.querySelectorAll('input');for(let i of [a,s])i.previousElementSibling.textContent=i.value+'%';data(a.value/100,s.value/100,seed);draw();document.querySelector('#summary').textContent='Median after five years: '+mid[250].toFixed(1)+'  ·  '+paths.filter(p=>p[250]<100).length+' of 180 paths finished below 100.'}
 form.oninput=update;form.onsubmit=e=>{e.preventDefault();seed++;update()};form.onreset=()=>{seed=42;setTimeout(update)};update()}
 return ()=>obs.disconnect()
}
