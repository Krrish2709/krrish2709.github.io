const bonds=[["2015-I","2015-11-30",2684,0,2.75,7.8,5.4,6132,10.9,12.7,41.4],["2016-I","2016-02-08",2600,0,2.75,7.8,5.5,6271,11.6,13.4,48.2],["2016-II","2016-03-29",2916,0,2.75,7.71,5.4,6601,10.8,12.6,41.1],["2016-17 S. I","2016-08-05",3119,0,2.75,7.16,4.8,6938,10.5,12.4,44.5],["2016-17 S. II","2016-09-30",3150,0,2.75,6.99,4.6,7517,11.5,13.2,55.5],["2016-17 S. III","2016-11-17",3007,50,2.5,6.61,4.2,7788,12.6,14.3,73.2],["2016-17 S. IV","2017-03-17",2943,50,2.5,7.24,4.9,8624,14.4,15.9,84.6],["2017-18 S. I","2017-05-12",2951,50,2.5,7.17,4.8,9486,15.7,17.1,102.4],["2017-18 S. II","2017-07-28",2830,50,2.5,6.82,4.4,9924,17,18.2,125.5],["2017-18 S. III","2017-10-16",2956,0,2.5,6.93,4.8,12567,19.8,20.5,162.9],["2017-18 S. IV","2017-10-23",2987,0,2.5,6.97,4.8,12704,19.8,20.5,162.1],["2017-18 S. V","2017-10-30",2971,0,2.5,7,4.9,11992,19.1,19.8,149.1],["2017-18 S. VI","2017-11-06",2945,0,2.5,6.99,4.8,12066,19.3,20,152.8],["2017-18 S. VII","2017-11-13",2934,0,2.5,7.08,4.9,12350,19.7,20.3,157.6],["2017-18 S. VIII","2017-11-20",2961,0,2.5,7.05,4.9,12300,19.5,20.2,155.1],["2017-18 S. IX","2017-11-27",2964,0,2.5,7.14,5,12484,19.7,20.4,156.7],["2017-18 S. X","2017-12-04",2961,0,2.5,7.13,5,12820,20.1,20.7,163.7],["2017-18 S. XI","2017-12-11",2952,0,2.5,7.18,5,12801,20.1,20.7,163],["2017-18 S. XII","2017-12-18",2890,0,2.5,7.29,5.2,13245,21,21.5,174.5],["2017-18 S. XIII","2017-12-26",2866,0,2.5,7.41,5.3,13563,21.4,21.9,180.4],["2017-18 S. XIV","2018-01-01",2881,0,2.5,7.45,5.4,13486,21.3,21.8,176.8],["2018-19 S. I","2018-05-04",3114,0,2.5,7.96,5.9,14740,21.5,21.9,169.5],["2018-19 S. II","2018-10-23",3146,0,2.5,8.04,6,15083,21.6,22.1,171.2],["2018-19 S. III","2018-11-13",3183,0,2.5,7.75,5.7,15125,21.5,22,175.2],["2018-19 S. IV","2019-01-01",3119,0,2.5,7.5,5.4,15224,21.9,22.3,187.2],["2018-19 S. V","2019-01-22",3214,0,2.5,7.61,5.5,15267,21.5,22,177.3],["2018-19 S. VI","2019-02-12",3326,0,2.5,7.56,5.5,15310,21,21.5,169.8],["2019-20 S. I","2019-06-11",3196,0,2.5,7.17,5.1,15555,21.9,22.3,192.8],["2019-20 S. II","2019-07-16",3443,0,2.5,6.58,4.4,15628,20.8,21.3,187.6],["2019-20 S. III","2019-08-14",3499,0,2.5,6.77,4.6,15689,20.6,21.2,179.6],["2019-20 S. IV","2019-09-17",3890,0,2.5,6.82,4.7,15760,19.1,19.8,152.8],["2019-20 S. V","2019-10-15",3788,0,2.5,6.74,4.6,15819,19.6,20.2,161.8],["2019-20 S. VI","2019-10-30",3835,0,2.5,6.76,4.6,15851,19.4,20.1,158.7],["2019-20 S. VII","2019-12-10",3795,0,2.5,6.97,4.9,15938,19.6,20.3,158.4],["2019-20 S. VIII","2020-01-21",4016,0,2.5,6.87,4.7,16028,18.9,19.6,148.5],["2019-20 S. IX","2020-02-11",4070,0,2.5,6.61,4.5,16073,18.7,19.5,150.5],["2019-20 S. X","2020-03-11",4260,0,2.5,6.42,4.3,16135,18.1,19,144],["2020-21 S. I","2020-04-28",4639,0,2.5,6.32,4.2,16239,17,17.9,127.1],["2020-21 S. II","2020-05-19",4590,0,2.5,6.11,3.9,16285,17.2,18.1,134.6],["2020-21 S. III","2020-06-16",4677,0,2.5,6.08,3.9,16346,16.9,17.9,131.7],["2020-21 S. IV","2020-07-14",4852,0,2.5,5.83,3.6,16407,16.4,17.5,128.6],["2020-21 S. V","2020-08-11",5334,0,2.5,6.05,3.9,16468,15.1,16.3,106.9],["2020-21 S. VI","2020-09-08",5117,0,2.5,6.24,4.1,16530,15.8,16.9,112.8],["2020-21 S. VII","2020-10-20",5051,0,2.5,6,3.8,16623,16.1,17.1,120.5],["2020-21 S. VIII","2020-11-18",5177,0,2.5,5.96,3.8,16688,15.8,16.9,116.8],["2020-21 S. IX","2021-01-05",5000,0,2.5,5.86,3.7,16795,16.4,17.4,127],["2020-21 S. X","2021-01-19",5104,0,2.5,6.03,3.8,16826,16.1,17.2,120.5],["2020-21 S. XI","2021-02-09",4912,0,2.5,6.33,4.2,16874,16.7,17.7,123.8],["2020-21 S. XII","2021-03-09",4662,0,2.5,6.61,4.5,16937,17.5,18.4,130.8],["2021-22 S. I","2021-05-25",4777,0,2.5,6.25,4.1,17112,17.3,18.2,134],["2021-22 S. II","2021-06-01",4842,0,2.5,6.31,4.2,17128,17.1,18.1,130.2],["2021-22 S. III","2021-06-08",4889,0,2.5,6.26,4.1,17144,17,18,129.2],["2021-22 S. IV","2021-07-20",4807,0,2.5,6.39,4.3,17240,17.3,18.3,131.7],["2021-22 S. V","2021-08-17",4790,0,2.5,6.37,4.2,17305,17.4,18.3,134.1],["2021-22 S. VI","2021-09-07",4732,0,2.5,6.29,4.1,17354,17.6,18.5,138.7],["2021-22 S. VII","2021-11-02",4761,0,2.5,6.37,4.2,17484,17.7,18.6,138],["2021-22 S. VIII","2021-12-07",4791,0,2.5,6.36,4.2,17566,17.6,18.5,137.7],["2021-22 S. IX","2022-01-18",4786,0,2.5,6.62,4.5,17665,17.7,18.6,134.3],["2021-22 S. X","2022-03-08",5109,0,2.5,6.85,4.8,17781,16.9,17.9,118.2],["2022-23 S. I","2022-06-28",5091,0,2.5,7.42,5.3,18049,17.1,18.1,114],["2022-23 S. II","2022-08-30",5197,0,2.5,7.14,5,18201,17,17.9,116.3],["2022-23 S. III","2022-12-27",5409,0,2.5,7.35,5.2,18493,16.6,17.6,108.3],["2022-23 S. IV","2023-03-14",5611,0,2.5,7.36,5.2,18684,16.2,17.3,103.5],["2023-24 S. I","2023-06-27",5926,0,2.5,7.08,4.9,18948,15.6,16.8,100.1],["2023-24 S. II","2023-09-20",5923,0,2.5,7.19,5,19164,15.8,16.9,100.8],["2023-24 S. III","2023-12-28",6199,0,2.5,7.24,5.1,19420,15.3,16.5,93.8],["2023-24 S. IV","2024-02-21",6263,0,2.5,7.08,4.9,19563,15.3,16.5,96]]


// Two coordinated parts. The field follows the essay, and a slider inspects one issue.
const trancheSteps=[
 ['The issue calendar','Each circle represents one of the 67 gold bonds, ordered by issue date. Start with the blue markers. Their height shows what comparable eight-year government debt yielded when each bond was issued.'],
 ['The first 21 mature','The teal markers move up to the annual cost implied by each observed redemption price. A thin line connects that cost to its own borrowing benchmark. All 21 finished above their matched yields.'],
 ['The remaining 46','Gold markers now show a projection for outstanding tranches. Here gold grows at 5% annually from the 31 March 2026 cutoff to each maturity. The earlier ₹147.10 comparison held gold flat. These are different scenarios.']
]
function bondField(){
 return `<div class="widefield"><div class="column"><small>Tranche explorer</small><h2>One programme, 67 borrowing decisions</h2><p>Follow each issue from its original benchmark to its redemption cost. Drag below the chart or choose a circle to inspect the underlying numbers.</p></div>
 <div class="story bondstory"><div class="visual"><div class="stages">${trancheSteps.map(([title],i)=>'<button aria-label="'+title+'">0'+(i+1)+'</button>').join('')}</div><div id="bondplot"></div>
 <label class="bondpicker">Inspect issue <input id="bondrange" type="range" aria-label="Tranche number" min="1" max="67" value="1"></label><div id="bondread" aria-live="polite"></div></div>
 <div class="chapters">${trancheSteps.map(([title,desc],i)=>'<div class="bondstep"><small>0'+(i+1)+'</small><h2>'+title+'</h2><p>'+desc+'</p></div>').join('')}</div></div></div>`
}
function bondGraphic(t,selected){
 const x=i=>51+i*8.85,y=n=>290-10*n
 let out=''
 for(let k=0;k<=25;k+=5)out+=line(45,y(k),646,y(k))+textAt(38,y(k)+5,k+'%',14,ink,'end')
 for(let i=0;i<67;i+=10)out+=textAt(x(i),314,i+1,14)
 out+=textAt(x(66),314,67,14)+textAt(345,338,'Issue number · earliest to latest',15)
 bonds.forEach((r,i)=>{
 const f=ease(((i<21?t:t-1)-.25*(i<21?i/21:(i-21)/46))/.75)
 const Y=y(r[5]+(r[9]-r[5])*f),X=x(i),col=i<21?teal:gold
 out+='<g data-index="'+i+'"><title>'+r[0]+' · '+r[5]+'% benchmark · '+r[9]+'% '+(i<21?'observed':'projected')+'</title>'+line(X,y(r[5]),X,Y,col,1.2)+dot(X,y(r[5]),3,blue)+dot(X,Y,3.9,f?col:blue)
 if(i===selected)out+='<circle cx="'+X+'" cy="'+Y+'" r="7" stroke="'+ink+'" fill="none" stroke-width="2"/>'
 out+='<rect x="'+(X-4.4)+'" y="38" width="8.8" height="255" fill="transparent"/></g>'
 })
 return '<svg viewBox="0 0 660 350" role="img" aria-label="Matched yield and annual borrowing cost for 67 gold bonds">'+dot(54,15,5,blue)+textAt(66,20,'Benchmark',16,blue,'start')+dot(223,15,5,teal)+textAt(235,20,'Observed · 21',16,teal,'start')+dot(439,15,5,gold)+textAt(451,20,'Projected · 46',16,gold,'start')+out+'</svg>'
}
function bondDetails(i){
 const [name,date,price,,,yield8,,redeem,,irr]=bonds[i]
 return '<b>'+name+'</b> · '+(i<21?'Observed':'Projected at 5% gold growth')+'<br>₹'+price.toLocaleString('en-IN')+' → ₹'+redeem.toLocaleString('en-IN')+' per gram · '+yield8+'% yield vs '+irr+'% cost <b>(+'+(irr-yield8).toFixed(2)+' pp)</b>'
}
function bindScroll(nodes,buttons,draw){
 let frame=null,last=-1,active=-1
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const focus=()=>innerHeight*(innerWidth<=820 ? .72 : .5)
 function mid(el){let r=el.getBoundingClientRect();return r.top+r.height/2}
 function update(){frame=null
 const points=nodes.map(mid),aim=focus(),n=aim<points[1]?0:1
 let t=n+clamp((aim-points[n])/Math.max(1,points[n+1]-points[n]))
 t=reduce.matches?Math.round(t):Math.round(t*160)/160
 if(t===last)return
 last=t;draw(t)
 const k=Math.round(t)
 if(active!==k){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));nodes.forEach((e,i)=>e.classList.toggle('reading',i===k));active=k}
 }
 const schedule=()=>{if(frame===null)frame=requestAnimationFrame(update)}
 buttons.forEach((button,i)=>button.onclick=()=>window.scrollBy({top:mid(nodes[i])-focus(),behavior:reduce.matches?'instant':'smooth'}))
 window.addEventListener('resize',schedule);window.addEventListener('scroll',schedule,{passive:true});update()
 const observer=new ResizeObserver(schedule);nodes.forEach(el=>observer.observe(el))
 return ()=>{observer.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);if(frame!==null)cancelAnimationFrame(frame)}
}
function mountBonds(){
 const root=main.querySelector('.bondstory'),plot=root.querySelector('#bondplot'),slider=root.querySelector('#bondrange'),detail=root.querySelector('#bondread')
 let t=0,i=0
 function render(){plot.innerHTML=bondGraphic(t,i)}
 function select(n){i=n;slider.value=i+1;detail.innerHTML=bondDetails(i);render()}
 slider.oninput=()=>select(+slider.value-1)
 plot.onclick=e=>{const g=e.target.closest('[data-index]');if(g)select(+g.dataset.index)}
 select(0)
 return bindScroll([...root.querySelectorAll('.bondstep')],[...root.querySelectorAll('button')],v=>{t=v;render()})
}
const probes={
 gold:['How much principal cancels the saving?','Gold-linked principal per ₹100 raised',100,320,281.1,.1,v=>{
 const gap=v+20.3-154.3
 return ['₹'+v.toFixed(2),'₹'+(v+20.3).toFixed(2)+' in total payments','With ₹20.30 of coupons, the difference from matched debt is ₹'+Math.abs(gap).toFixed(2)+(Math.abs(gap)<.001?' at break-even.':gap>0?' more.':' less.')+' At ₹134 of principal the entire interest saving disappears.']
 }],
 risk:['Does the benchmark change the result?','Comparison window',0,3,0,1,v=>{
 const [label,a,b,c]=[['India · full period',62,60,49],['India · COVID crash',37,30,24],['US · full period',53,49,31],['US · COVID crash',34,17,15]][v]
 return [label,(a-c)+' points of drawdown avoided','Of that difference, '+(a-b)+' points separate the index and the cash-matched baseline. The remaining '+(b-c)+' separate that baseline and the forecast strategy. Drawdowns were '+a+'%, '+b+'% and '+c+'%, respectively.']
 }],
 health:['How large is the probability difference?','Illustrative baseline probability',1,90,10,1,v=>{
 const convert=r=>100*r*v/(100-v+r*v)
 return [v+'%',convert(1.525).toFixed(1)+'% comparison probability','At a fixed baseline, the odds ratio interval of 1.460–1.593 maps to '+convert(1.46).toFixed(1)+'–'+convert(1.593).toFixed(1)+'%. These are hypothetical probabilities, not an estimated effect of buying insurance.']
 }],
 reviews:['Which scores reach a human?','Illustrative probability of a fake review',0,100,60,1,v=>[v+'%',v>=35&&v<=65?'Defer to a reviewer':v>65?'High suspicion':'Low suspicion','Model confidence is '+Math.max(v,100-v)+'%. This '+(v<=30||v>=70?'meets':'falls below')+' the 70% cutoff for a provisional training label. Try 66% to see why moderation and training require separate rules.']]
}
function methods(p,b){
 const [title,label,min,max,start,step]=probes[p.id]
 return `<div class="methodbox"><div class="rail">${b.methods.map(([name],i)=>'<button aria-pressed="'+(i===0)+'" aria-label="'+name+'">0'+(i+1)+'</button>').join('')}</div>
 <div class="methodrows">${b.methods.map(([name,m,f],i)=>'<details '+(!i?'open':'')+'><summary>'+name+'</summary><p>'+m+'</p><p class="finding">'+f+'</p></details>').join('')}</div>
 <button class="expand">Show all steps</button>
 <div class="probe"><h3>${title}</h3><label>${label} <output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label><div class="verdict" aria-live="polite"></div><button class="restore">Reset example</button></div></div>`
}
function mountMethods(p){
 const box=main.querySelector('.methodbox'),steps=[...box.querySelectorAll('details')],buttons=[...box.querySelectorAll('.rail button')],all=box.querySelector('.expand')
 const refresh=()=>{steps.forEach((v,i)=>buttons[i].setAttribute('aria-pressed',v.open));all.textContent=steps.every(s=>s.open)?'Collapse steps':'Show all steps'}
 steps.forEach((el,i)=>{el.ontoggle=refresh;buttons[i].onclick=()=>{steps.forEach((s,k)=>s.open=i===k);refresh()}})
 all.onclick=()=>{const value=!steps.every(s=>s.open);steps.forEach(s=>s.open=value);refresh()}
 const input=box.querySelector('input'),config=probes[p.id]
 function update(){const [label,answer,note]=config[6](+input.value);box.querySelector('output').textContent=label;box.querySelector('.verdict').innerHTML='<strong>'+answer+'</strong><p>'+note+'</p>'}
 input.oninput=update;box.querySelector('.restore').onclick=()=>{input.value=config[4];update()};update()
}

function portrait(){
 const src=document.documentElement?.dataset?.portrait
 return src?'<img class="portrait" src="'+src+'" alt="Krrish Singhania presenting financial market data">':'<div class="photoImport"><label>Add About photo<input type="file" accept="image/jpeg,image/png,image/webp"></label><div role="status"></div></div>'
}
function setupPhoto(){
 const file=main.querySelector('.photoImport input')
 if(!file)return
 file.onchange=async()=>{
  const f=file.files[0]
  if(!f)return
  const status=main.querySelector('.photoImport [role=status]')
  try{
   if(!['image/jpeg','image/webp','image/png'].includes(f.type))throw Error()
   const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(f)})
   const test=new Image();test.src=data;await test.decode()
   document.documentElement.dataset.portrait=data
   route()
   if(document.querySelector('script[src]'))return
   const root=document.documentElement.cloneNode(true)
   root.querySelector('main').innerHTML=''
   root.querySelectorAll('a[href^="blob:"]').forEach(a=>a.href='Krrish_Singhania_Resume.pdf')
   const url=URL.createObjectURL(new Blob(['<!doctype html>',root.outerHTML],{type:'text/html'}))
   const a=document.createElement('a');a.download='Portfolio-with-photo.html';a.href=url;a.textContent='Save portfolio with photo ↓';a.className='back';main.querySelector('.bio').after(a)
  }catch(error){status.textContent='Choose a JPG, PNG or WebP file.'}
 }
}
