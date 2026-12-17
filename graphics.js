// Each scene has three anchor states. Interpolation follows scroll progress in both directions.
const ink='#233649',blue='#315e89',teal='#32817a',gold='#b18439',light='#dce4e8'
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
function textAt(x,y,str,size=17,c=ink,align='middle'){
 return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" text-anchor="'+align+'">'+str+'</text>'
}
const line=(x,y,u,v,c=light,w=1,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'"/>'
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
function scene(id,t){
 const a=ease(t),b=ease(t-1)
 let g=''
 if(id==='gold'){
 // A constant monetary scale keeps each piece of the repayment identifiable.
 const scale=.74,base=272
 for(let v=0;v<=300;v+=100)g+=line(64,base-v*scale,510,base-v*scale)+textAt(53,base-v*scale+5,'₹'+v,15,ink,'end')
 const bars=[[150,100,54.3*a,'Ordinary bond'],[391,100+181.1*b,20.3*a,'Gold bond']]
 for(let [x,p,c,label] of bars){
 let y=base-scale*p,h=c*scale
 g+=rect(x-56,y,112,p*scale,blue)+rect(x-56,y-h,112,h,gold)
 for(let k=10;k<p;k+=10)g+=line(x-56,base-k*scale,x+56,base-k*scale,'#ffffff44',.9)
 g+=textAt(x,y-h-10,'₹'+(p+c).toFixed(2),21,ink)+textAt(x,300,label,18)
 }
 const delta=181.1*b-34*a
 g+=textAt(271,99,(delta<-.001?'−':delta>.001?'+':'')+'₹'+Math.abs(delta).toFixed(2),20,delta>0?gold:teal)+textAt(271,121,'difference',15)
 g+=rect(87,327,13,13,blue)+textAt(110,339,'Principal',16,ink,'start')+rect(319,327,13,13,gold)+textAt(343,339,'Coupons',16,ink,'start')
 }else if(id==='risk'){
 let X=[84,270,456],Y=v=>48+(v-25)*5.4
 for(let v=30;v<=60;v+=10)g+=textAt(42,Y(v)+5,v+'%',15,ink,'end')+line(50,Y(v),510,Y(v))
 ;['Index','Same cash','Forecast'].forEach((v,i)=>{g+=textAt(X[i],303,v,17);g+=line(X[i],40,X[i],271,light,1,'3 5')})
 ;[[62,60,49],[53,49,31]].forEach((row,k)=>{
 let c=k?teal:blue,last=0
 for(let j=0;j<2;j++){
 let f=j?b:a
 if(!f)break
 let x=X[j]+186*f,y=Y(row[j]+(row[j+1]-row[j])*f)
 g+=line(X[j],Y(row[j]),x,y,c,3.2)+dot(x,y,5,c)
 if(f>.98)last=j+1
 }
 for(let j=0;j<=last;j++)g+=dot(X[j],Y(row[j]),7,c)+textAt(X[j],Y(row[j])+(k?-14:26),row[j]+'%',19,c)
 g+=dot(k?317:121,334,5,c)+textAt(k?330:134,340,k?'S&P 500':'NIFTY 50',16,c,'start')
 })
 }else if(id==='health'){
 ;[50.7,50.8,47.7,40.1].forEach((value,i)=>{
 let x=16+i*132,f=i<2?1:i===2?a:b,c=i===3?teal:blue
 g+=textAt(x+53,44,f>.97?value+'%':'',23,c)
 for(let k=0;k<100;k++){
 let cx=x+5+k%10*10.8,cy=253-Math.floor(k/10)*20
 g+=dot(cx,cy,4.2,'#dce5ea')
 const q=clamp(value*f-k)
 if(q)g+=dot(cx,cy,4.2*Math.sqrt(q),c)
 }
 g+=textAt(x+53,288,'Q'+(i+1),19)+textAt(x+53,313,i===0?'Lowest':i===3?'Highest':'',15)
 })
 g+=textAt(270,343,'Consumption quartile  →',16)
 }else{
 const X=v=>65+v*6
 for(let v=0;v<=70;v+=10)g+=line(X(v),48,X(v),292,light,1,'3 4')+textAt(X(v),316,v+'%',15)
 ;[['Office',47.3,19.3],['Video games',50,22],['Digital music',63.3,24.1]].forEach(([name,orig,final],i)=>{
 const y=79+i*92,x=X(orig),z=X(orig+(final-orig)*a)
 g+=textAt(16,y-25,name,18,ink,'start')+line(65,y,485,y,light,2)+line(x,y,z,y,teal,4)+dot(x,y,7,blue)+textAt(x+13,y+5,orig+'%',17,blue,'start')
 if(a>.02)g+=dot(z,y,8,teal)
 if(a>.92)g+=textAt(z-12,y+6,final+'%',17,teal,'end')
 if(b)g+='<g opacity="'+b+'">'+textAt((x+z)/2,y-13,'−'+Number((orig-final).toFixed(1))+' pp',17,teal)+'</g>'
 })
 g+=dot(83,340,5,blue)+textAt(96,345,'General model',16,blue,'start')+dot(314,340,5,teal)+textAt(328,345,'Specialist',16,teal,'start')
 }
 return '<svg viewBox="0 0 540 355" role="img" aria-label="'+stories[id].figure+'">'+g+'</svg>'
}
function mountStory(p){
 if(!stories[p.id])return
 const get=s=>main.querySelector(s),chapters=[...main.querySelectorAll('.chapter')],buttons=[...main.querySelectorAll('.story:not(.bondstory) .stages button')]
 const surface=get('.scene'),track=get('.journey'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=null,cur=-1,prev=-1
 function update(){
 frame=null
 const aim=innerHeight*(innerWidth<=820 ? .69 : .5)
 const pos=chapters.map(el=>{let r=el.getBoundingClientRect();return r.top+r.height/2})
 const n=aim<pos[1]?0:1
 const t=n+clamp((aim-pos[n])/Math.max(1,pos[n+1]-pos[n])),idx=Math.round(t)
 const value=reduce.matches?idx:Math.round(t*200)/200
 if(value!==prev){surface.innerHTML=scene(p.id,value);track.style.transform='scaleX('+value/2+')';prev=value}
 if(cur!==idx){buttons.forEach((el,i)=>el.setAttribute('aria-pressed',idx===i));chapters.forEach((el,i)=>el.classList.toggle('reading',i===idx));cur=idx}
 }
 function schedule(){if(frame===null)frame=requestAnimationFrame(update)}
 function go(i){let box=chapters[i].getBoundingClientRect();window.scrollBy({top:box.top+box.height/2-innerHeight*(innerWidth<=820 ? .69 : .5),behavior:reduce.matches?'instant':'smooth'})}
 buttons.forEach((el,i)=>el.onclick=()=>go(i))
 get('.readon').onclick=e=>{e.preventDefault();go(0)}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule)
 update();schedule()
 return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);if(frame!==null)cancelAnimationFrame(frame)}
}
function showcase(){
 return '<figure class="showcase"><div class="discipline"></div><a class="showlink"><div class="panel"></div></a><input type="range" min="0" max="200" value="0" class="scrub" aria-label="Explore the current figure"><figcaption><a id="caption"></a><div class="controls"><button aria-label="Previous project">'+icon('M15 5l-7 7 7 7')+'</button><button aria-label="Pause"></button><button aria-label="Next project">'+icon('M9 5l7 7-7 7')+'</button></div></figcaption></figure>'
}
function mountShowcase(){
 const ids=Object.keys(stories),get=s=>main.querySelector(s),panel=get('.panel'),scrub=get('.scrub'),title=get('#caption'),link=get('.showlink'),keys=main.querySelectorAll('.showcase button')
 let i=0,t=0,last=performance.now(),raf=null,stopped=matchMedia('(prefers-reduced-motion: reduce)').matches,drawn=-1
 function paint(){
 let phase=Math.min(2,t/2750)
 let v=Math.round(phase*100)/100
 if(drawn!==v){scrub.value=Math.round(v*100);scrub.setAttribute("aria-valuetext",stories[ids[i]].chapters[Math.round(v)][0]);panel.innerHTML=scene(ids[i],v);drawn=v}
 }
 function select(step){
 i=(i+step+ids.length)%ids.length
 const item=stories[ids[i]]
 title.textContent=item.headline+' ↗';title.href=link.href=pageLink(ids[i]);link.setAttribute('aria-label',item.name)
 get('.discipline').textContent='0'+(i+1)+'  /  '+item.skill+'  ·  '+item.figure+(i===0?' at flat future gold prices':'')
 drawn=-1;t=stopped?5500:0;paint()
 }
 function state(){keys[1].innerHTML=icon(stopped?play:pause);keys[1].setAttribute('aria-label',stopped?'Play':'Pause')}
 function loop(now){if(!stopped&&!document.hidden&&panel.getBoundingClientRect().bottom>0){t+=Math.min(80,now-last);if(t>9000)select(1);paint()}last=now;raf=requestAnimationFrame(loop)}
 keys[0].onclick=()=>select(-1);keys[2].onclick=()=>select(1);keys[1].onclick=()=>{stopped=!stopped;if(!stopped&&t>=5500)t=0;state()}
 scrub.oninput=()=>{stopped=true;t=Number(scrub.value)*27.5;state();paint()}
 select(0);state();raf=requestAnimationFrame(loop)
 return ()=>cancelAnimationFrame(raf)
}
