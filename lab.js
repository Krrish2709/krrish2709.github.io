const labs={
 monte:['Monte Carlo paths','Simulate five years of prices and compare the median with individual outcomes.'],
 volatility:['How long does a shock last?','Trace how an unexpected move affects future volatility in a GARCH(1,1) model.',[['Shock size',1,6,4,.5,'σ'],['Reaction α',.01,.15,.08,.01,''],['Persistence β',.4,.84,.82,.01,'']],([k,a,b])=>{
 let v=Array.from({length:41},(_,i)=>20*Math.sqrt(1+a*(k*k-1)*(a+b)**i))
 return curve(v,20,Math.max(25,...v),'Day 1','Day 41','%')+'<p>Starting from 20% annualised volatility, the next forecast is '+v[0].toFixed(1)+'%. After 20 more sessions it is '+v[20].toFixed(1)+'%.</p><p>The expected excess variance decays by a factor of α + β = '+(a+b).toFixed(2)+' each session. The long-run variance stays fixed. These parameters are illustrative.</p>'}],
 redemption:['The cost of a gold-linked promise','Change the gold price path for an illustrative eight-year bond issued at ₹100.',[['Annual gold growth',-8,20,6,.5,'%'],['Annual coupon',2.5,2.75,2.5,.25,'%']],([g,c])=>{
 const path=Array.from({length:97},(_,m)=>100*(1+g/100)**(m/12))
 const end=path[96],coupons=8*c
 return curve(path,0,Math.max(130,end*1.08),'Issue','Year 8','',96,path.map(()=>100))+'<p>Redemption is ₹'+end.toFixed(2)+'. Add ₹'+coupons.toFixed(2)+' in coupons for ₹'+(end+coupons).toFixed(2)+' of total nominal payments per ₹100 raised.</p><p>Blue tracks the gold-linked principal. Grey marks the original ₹100. Coupons stay tied to the issue amount. This simplified example assumes constant annual gold growth and full holding to maturity. It excludes discounting and early exits.</p><a href="#gold">Read the gold bond study →</a>'}]
}
function curve(vals,lo,hi,start,end,unit,at,ref){
 const X=i=>65+i*540/(vals.length-1),Y=v=>20+195*(hi-v)/(hi-lo)
 const line=(v,c)=>'<polyline points="'+v.map((z,i)=>X(i)+','+Y(z)).join(' ')+'" stroke="'+c+'" stroke-width="3" fill="none"/>'
 return '<svg viewBox="0 0 660 260" aria-label="Model response" role="img"><path stroke="#acbbc6" fill="none" d="M65 20V215H605 M65 '+Y(Math.max(lo,0))+'H605"/><text x="0" y="26">'+hi.toFixed(0)+unit+'</text><text x="0" y="215">'+lo+unit+'</text><text x="64" y="246">'+start+'</text><text x="605" y="246" text-anchor="end">'+end+'</text>'+(ref?line(ref,'#93a4ad'):'')+line(vals,'#245880')+(at==null?'':'<circle cx="'+X(at)+'" cy="'+Y(vals[at])+'" r="7" fill="#317972"/>')+'</svg>'
}
function labIndex(){
 return '<div class="page"><h1>Lab</h1><p class="sub">Explore how the order of returns changes risk.</p>'+shockPanel()+'<h2>More experiments</h2>'+Object.entries(labs).map(([id,[title,desc]],i)=>'<a class="lablink" href="#'+id+'"><small>0'+(i+1)+'</small><div><h3>'+title+'</h3>'+desc+'</div><span>→</span></a>').join('')+'</div>'
}
function experiment(id){
 const [title,desc,params,calc]=labs[id]
 main.innerHTML='<div class="page lab"><a href="#lab">← All experiments</a><h1>'+title+'</h1><p>'+desc+'</p><form class="params">'+params.map(([name,min,max,val,step])=>Array.isArray(min)?'<label>'+name+'<select>'+min.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label>':'<label>'+name+' · <output></output><input type="range" min="'+min+'" max="'+max+'" value="'+val+'" step="'+step+'"></label>').join('')+'<button type="reset">Reset</button></form><div class="live" aria-live="polite"></div></div>'
 let f=main.querySelector('form'),inputs=f.querySelectorAll('input,select'),target=main.querySelector('.live')
 function update(){let args=Array.from(inputs,(v,i)=>{if(v.tagName==="INPUT")v.previousElementSibling.textContent=v.value+params[i][5];return +v.value});target.innerHTML=calc(args)}
 f.oninput=update;f.onreset=()=>setTimeout(update);update()
}

function shockResult(r,cap){
 let vol=.012**2,paths=[[100],[100]],high=[100,100],dd=[0,0],weights=[]
 r.forEach(p=>{
 const w=Math.min(1,cap/100/Math.sqrt(252*vol))
 weights.push(w)
 paths.forEach((a,j)=>{const v=a[a.length-1]*(1+p/100*(j?w:1));a.push(v);high[j]=Math.max(high[j],v);dd[j]=Math.max(dd[j],100*(1-v/high[j]))})
 vol=.94*vol+.06*(p/100)**2
 })
 return {paths,dd,weights}
}
function shockPanel(){
 return `<div class="shock"><small>Interactive study · Risk modelling</small><h2>Draw a market shock</h2>
 <p>Draw daily returns on the left chart, then reverse their order. The index ends at the same value. Does a portfolio that cuts exposure after turbulent days end there too?</p>
 <div class="row"><div class="presets"><button>Sudden crash</button> <button>Slow decline</button> <button>Whipsaw</button></div><div><button id="reverse">Reverse days ⇄</button> <button id="clearPath">Clear</button></div></div>
 <div class="shockgrid"><div><p>Daily returns · 30 sessions</p><svg class="brush" viewBox="0 0 520 270" tabindex="0" aria-label="Daily returns. Left and right select days. Up and down change the return."></svg></div>
 <div><p>Value of ₹100 · <span style="color:#315e89">Index</span> / <span style="color:#317972">Risk-managed</span></p><svg class="wealth" viewBox="0 0 520 270" role="img" aria-label="Portfolio values over time"></svg></div></div>
 <div class="row"><label>Annual risk target <output></output><input type="range" min="5" max="40" value="15"></label><label>Day <output></output><input type="range" min="1" max="30" value="8"></label><label>Return <output></output><input type="range" min="-10" max="10" step=".1"></label></div>
 <div class="stats" aria-live="polite"></div>
 <details><summary>How the model reacts</summary>Each day starts with the previous evening’s estimate of volatility. The portfolio invests the smaller of 100% or the target divided by annualised volatility. The remaining cash earns zero. The next variance estimate weights the previous variance by 94% and the squared daily return by 6%. Initial daily volatility is 1.2%, with 252 sessions per year. These synthetic scenarios omit fees and illustrate the principle behind risk targeting.</details>
 <a href="#risk">Read the India and US backtest →</a></div>`
}
function mountShock(){
 const box=main.querySelector('.shock'),q=s=>box.querySelector(s),svg=q('.brush'),[cap,day,val]=box.querySelectorAll('input'),outputs=box.querySelectorAll('output'),buttons=box.querySelectorAll('.presets button')
 let returns=[],active=false,prev
 const xx=i=>52+15*i
 function show(){
 const k=day.value-1,{paths,dd,weights}=shockResult(returns,+cap.value)
 val.value=returns[k];[cap.value+'%',day.value,returns[k].toFixed(1)+'%'].forEach((v,i)=>outputs[i].textContent=v)
 svg.innerHTML=[-10,-5,0,5,10].map(v=>line(45,130-11*v,504,130-11*v)+textAt(39,135-11*v,v+'%',15,ink,'end')).join('')+returns.map((v,i)=>rect(xx(i)-6,Math.min(130,130-v*11),12,Math.max(1,Math.abs(v*11)),i===k?gold:v<0?blue:teal)).join('')+textAt(xx(k),262,k+1,16)
 let lo=Math.floor(Math.min(...paths.flat(),95)/5)*5,hi=Math.ceil(Math.max(...paths.flat(),105)/5)*5,Y=v=>240-220*(v-lo)/(hi-lo)
 q('.wealth').innerHTML=[lo,100,hi].map(v=>line(46,Y(v),505,Y(v))+textAt(39,Y(v)+5,v,15,ink,'end')).join('')+line(xx(k+1),20,xx(k+1),240,gold,1,'3 4')+paths.map((p,j)=>'<polyline fill="none" stroke="'+(j?teal:blue)+'" stroke-width="2.6" points="'+p.map((v,i)=>xx(i)+','+Y(v)).join(' ')+'"/>'+dot(xx(k+1),Y(p[k+1]),4,j?teal:blue)).join('')
 q('.stats').innerHTML='<div class="score">₹'+paths[0][30].toFixed(2)+' index · ₹'+paths[1][30].toFixed(2)+' managed</div><p>Maximum drawdown was '+dd[0].toFixed(1)+'% versus '+dd[1].toFixed(1)+'%. The managed portfolio entered day '+day.value+' with '+(100*weights[k]).toFixed(1)+'% invested.</p>'
 }
 function choose(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
 function preset(j){returns=Array.from({length:30},(_,i)=>j===0?([-9,-6,-3,7,5,4,3][i-7]??Math.sin(i*2)*.8+.2):j===1?(i<18?-1.2:1.5):(i%2?-1:1)*(1+i%6));returns=returns.map(v=>+v.toFixed(1));day.value=8;choose(j);show()}
 buttons.forEach((b,j)=>b.onclick=()=>preset(j))
 q('#reverse').onclick=()=>{returns.reverse();day.value=31-day.value;choose(-1);show()}
 q('#clearPath').onclick=()=>{returns.fill(0);choose(-1);show()}
 cap.oninput=day.oninput=show;val.oninput=()=>{returns[day.value-1]=+val.value;choose(-1);show()}
 function paint(e){
 let p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()),k=Math.min(29,Math.max(0,Math.round((p.x-52)/15))),v=Math.max(-10,Math.min(10,(130-p.y)/11))
 if(prev&&prev.k!==k)for(let i=Math.min(k,prev.k)+1;i<Math.max(k,prev.k);i++)returns[i]=+(prev.v+(v-prev.v)*(i-prev.k)/(k-prev.k)).toFixed(1)
 prev={k,v};day.value=k+1;returns[k]=+v.toFixed(1);choose(-1);show()
 }
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);active=true;prev=null;paint(e)}
 svg.onpointermove=e=>{if(active)paint(e)}
 svg.onpointerup=svg.onpointercancel=svg.onlostpointercapture=()=>active=false
 svg.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();if(['ArrowLeft','ArrowRight'].includes(e.key))day.value=+day.value+(e.key==='ArrowLeft'?-1:1);else{val.value=+val.value+(e.key==='ArrowUp'?.5:-.5);val.oninput()}show()}
 preset(0)
}

// Each chart samples every integer on its horizontal axis.
function modelChart(values,point,left,right,unit,caption){
 const lo=Math.floor(Math.min(...values)),hi=Math.max(lo+1,Math.ceil(Math.max(...values)))
 return '<div class="modelcaption">'+caption+'</div>'+curve(values,lo,hi,left,right,unit,point).replace('Model response',caption)
}
const strategies=['Long call','Long put','Protective put','Covered call','Long straddle']
Object.assign(labs,{
 options:['Options strategy','Compare profit at expiry for a stock bought at ₹100 and five option strategies.',
 [['Strategy',strategies],['Strike',70,130,100,1,' ₹'],['Call premium',1,15,6,1,' ₹'],['Put premium',1,15,4,1,' ₹'],['Expiry price',0,200,110,1,' ₹']],
 ([i,k,c,p,s])=>{
  const profit=x=>{
   const call=Math.max(x-k,0)-c,put=Math.max(k-x,0)-p
   return [call,put,x-100+put,x-100-call,call+put][i]
  }
  const values=Array.from({length:201},(_,x)=>profit(x))
  const zeros=values.flatMap((v,x)=>v===0?[x]:[])
  const be=zeros.length>2?(zeros[0]===0?'Up to ₹'+zeros.at(-1):'From ₹'+zeros[0]):zeros.map(x=>'₹'+x).join(' or ')||'None'
  return `<h2>${strategies[i]} · ₹${profit(s)}</h2>Stock alone earns ₹${s-100} at expiry. Break-even · ${be}`+
   modelChart(values,s,'₹0','₹200','','Net profit (₹) by expiry price · dot at ₹'+s)+
   '<p>'+['Pay the call premium for upside above the strike.','The put pays the shortfall below the strike.','A long put sets a floor under the stock.','Selling a call earns a premium and caps the stock’s upside.','Buy both options. The move must exceed the combined premiums to earn a profit.'][i]+' Only premiums for the selected legs count. Prices are independent illustrations per share. Interest, dividends and fees are excluded.</p>'
 }],
 capital:['Capital structure','How does borrowing change the cost of equity and the weighted average cost of capital?',
 [['Debt / firm value',0,80,40,1,'%'],['Unlevered cost',9,18,12,.5,'%'],['Debt cost',2,8,6,.5,'%'],['Corporate tax',0,40,25,1,'%']],
 ([d,u,r,t])=>{
  const equity=u+(u-r)*(1-t/100)*d/(100-d)
  const wacc=x=>u*(1-t*x/10000)
  return `<h2>WACC · ${wacc(d).toFixed(2)}%</h2>Equity costs ${equity.toFixed(2)}%. After-tax debt costs ${(r*(1-t/100)).toFixed(2)}%.`+
   modelChart(Array.from({length:81},(_,x)=>wacc(x)),d,'0%','80%','%','WACC by debt share · dot at '+d+'%')+
   '<p>Under Modigliani–Miller with corporate taxes, WACC = unlevered cost × (1 − tax rate × debt share). Try zero tax. Equity becomes riskier as debt rises, but WACC stays flat. The model assumes permanent debt, usable tax shields and no distress costs.</p>'
 }],
 optimizer:['Portfolio optimizer','Find the lowest-volatility mix of two assets that meets a minimum annual return.',
 [['Minimum return',5,12,8,.1,'%'],['Equity volatility',10,40,20,1,'%'],['Bond volatility',3,20,8,1,'%'],['Correlation',-1,1,.2,.05,'']],
 ([target,a,b,r])=>{
  const min=Math.max(0,(target-5)/7)
  const denom=(a-b)**2+2*a*b*(1-r)
  const w=Math.min(1,Math.max(min,denom?(b*b-r*a*b)/denom:0))
  const risk=x=>Math.sqrt((x*a-(1-x)*b)**2+2*x*(1-x)*a*b*(1+r))
  const values=Array.from({length:101},(_,x)=>risk(x/100))
  return `<h2>${(100*w).toFixed(1)}% equity · ${(100-100*w).toFixed(1)}% bonds</h2>Expected return ${(5+7*w).toFixed(2)}% · volatility ${risk(w).toFixed(2)}%`+
   modelChart(values,Math.round(w*100),'0%','100%','%','Annual volatility by equity weight · dot rounded to 1%')+
   `<p>Assume equity earns 12% and bonds earn 5% annually. The target requires at least ${(100*min).toFixed(1)}% equity. The optimizer minimizes variance over all eligible weights without short sales or borrowing. Try lowering correlation to see how diversification changes risk.</p>`
 }]
})
