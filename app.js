// Set this to the public GoatCounter account name after signup. Never add a token.
const goatAccount = 'krrish2709'
function portfolioMetrics(account) {
 let page, seen, queue=[]
 const enabled = /^[a-z0-9][a-z0-9-]*$/.test(account) &&
   ['krrish.me','www.krrish.me','krrish2709.github.io'].includes(location.hostname) && navigator.doNotTrack!=='1' && !navigator.globalPrivacyControl
 if(enabled){
  const script=document.createElement('script')
  script.dataset.goatcounter='https://'+account+'.goatcounter.com/count'
  script.dataset.goatcounterSettings=JSON.stringify({no_onload:true})
  script.async=true
  script.src='https://gc.zgo.at/count.js'
  script.onload=()=>{const pending=queue; queue=null; pending.forEach(send)}
  script.onerror=()=>{queue=null}
  document.head.append(script)
 }
 function send(data){
  if(!enabled)return
  if(queue){if(queue.length<50)queue.push(data);return}
  window.goatcounter?.count?.(data)
 }
 function view(id){
  page=id
  seen=new Set()
  send({path:window.sitePaths?.[id] || (id==='home'?'/':'/#'+id),title:document.title})
 }
 function event(name,once=false){
  if(!page || (once && seen.has(name)))return
  seen.add(name)
  send({path:name+'/'+page,title:name+' · '+page,event:true})
 }
 if(enabled){
  document.addEventListener('click',e=>{
   if(e.target.closest('a[href="Krrish_Singhania_Resume.pdf"]'))event('cv-click')
   if(e.target.closest('.methodbox button,.methodbox summary'))event('method-explored',true)
   if(e.target.closest('.shock button,.lab button'))event('lab-interaction',true)
  },true)
  document.addEventListener('input',e=>{
   if(e.target.closest('.methodbox,.bondstory'))event('method-explored',true)
   if(e.target.closest('.shock,.lab'))event('lab-interaction',true)
  })
  for(const type of ['pointerdown','keydown'])document.addEventListener(type,e=>{
   if(e.target.closest('.brush') && (type==='pointerdown'||e.key.startsWith('Arrow')))event('lab-interaction',true)
  })
 }
 return {view,event}
}
const metrics=portfolioMetrics(goatAccount)
const main=document.querySelector('main')
const links='<div class="links"><a href="mailto:krrish.singhania.2709@gmail.com">'+icon('M2 5h20v14H2z M2 6l10 8 10-8')+'Email</a><a href="https://www.linkedin.com/in/krrish-singhania/">LinkedIn ↗</a><a href="Krrish_Singhania_Resume.pdf" target="_blank">CV ↗</a></div>'
function thumb(id){
 let s='<svg aria-hidden="true" viewBox="0 0 260 144">',r=random(28)
 if(id==='gold'){
 for(let j=0;j<4;j++)s+='<path d="M18 '+(25+30*j)+'h224" stroke="#dae2e8"/>'
 for(let k=0;k<2;k++){let v=0,d='M18 118';for(let i=1;i<=112;i++){v+=(r()-.48)*(k?3:10);d+='L'+(18+i*2)+' '+(118-v-i*(k?.26:.87))}let col=k?'#396991':'#b08946';s+='<path fill="'+col+'10" d="'+d+'V122H18Z"/><path stroke="'+col+'" stroke-width="2" fill="none" d="'+d+'"/>'}
 }else if(id==='risk'){
 for(let j=0;j<4;j++){let a=72+j%2*111,b=37+Math.floor(j/2)*69;for(let k=0;k<22;k++){let x=a+90*(r()-.5),y=b+64*(r()-.5);s+='<path d="M'+a+' '+b+'L'+x+' '+y+'" stroke="#abc2d0"/><circle cx="'+x+'" cy="'+y+'" r="2.5" fill="#39779c"/>'}s+='<circle cx="'+a+'" cy="'+b+'" r="6" fill="#328278"/>'}
 }else if(id==='reviews'){
 for(let i=0;i<84;i++){
 let a=i%12,b=Math.floor(i/12),x=30+a*18,y=20+17*b
 s+='<circle cx="'+x+'" cy="'+y+'" r="'+(2+r()*4)+'" fill="'+(a<4?'#37827e':a>7?'#315b83':'#b39354')+'" opacity="'+(.35+r()*.65)+'"/>'
 }
 }else{for(let j=0;j<130;j++){let x=20+r()*220;s+='<circle cx="'+x+'" cy="'+(110-x*.30+60*(r()-.5))+'" r="3" fill="#3176a577"/>'}s+='<path d="M20 104L240 38" stroke="#26766d" stroke-width="2"/>'}
 return s+'</svg>'
}
const list=items=>items.map(p=>'<a class="project" href="#'+p.id+'">'+thumb(p.id)+'<div><div class="meta">'+p.field+'</div><h3>'+p.title+'</h3><p>'+p.question+'</p></div><span class="arrow">↗</span></a>').join('')||'<p>No matching projects. Try another search.</p>'
posts.unshift(...(window.writing||[]))
const essayLabel=p=>(p.draft?'Draft · ':'')+p.title.replaceAll('&','&amp;').replaceAll('<','&lt;')
const essays=()=>posts.map(p=>'<p><a href="#'+p.id+'">'+essayLabel(p)+' →</a></p>').join('')
// The source preview still works with hashes. Published pages use real links.
function pageLink(id){
 const path=window.sitePaths?.[id]
 if(!path)return '#'+id
 return location.protocol==='file:' ? path.slice(1)+'index.html' : path
}
function cleanLinks(root){
 if(!window.sitePaths)return
 for(const link of root.querySelectorAll('a[href^="#"]')){
  const id=link.hash.slice(1)
  if(Object.hasOwn(window.sitePaths,id))link.setAttribute('href',pageLink(id))
 }
}
let cleanup
function route(){
 cleanup?.();cleanup=null
 const legacy=location.hash.slice(1)
 if(window.sitePaths && Object.hasOwn(window.sitePaths,legacy)){
  location.replace(new URL(pageLink(legacy),document.baseURI))
  return
 }
 let id=document.documentElement.dataset.page||legacy||'home',p=projects.find(v=>v.id===id),post=posts.find(v=>v.id===id)
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',(a.dataset.section||a.hash.slice(1))===(p?'research':post?'blog':Object.hasOwn(labs,id)?'lab':id)))
 if(id==='home'){
 main.innerHTML='<div class="hero"><div><h1>Krrish Singhania</h1><div class="sub">Data Science, Economics &amp; Business · Plaksha University</div><div class="intro">I use statistics and machine learning to study risk, from the cost of borrowing in gold to the financial burden of a hospital bill.</div>'+links+'</div>'+showcase()+'</div><section><div class="row"><h2>Selected research</h2><a href="#research">View all research →</a></div>'+list(projects.slice(0,3))+'</section><section><div class="row"><h2>Notes &amp; essays</h2><a href="#blog">Blog →</a></div>'+essays()+'</section><section><h2>From the lab</h2><p><a href="#monte">Explore Monte Carlo paths →</a></p></section>'
 cleanup=mountShowcase()
 }else if(id==='research'){
 main.innerHTML='<div class="page"><h1>Research &amp; Projects</h1><div class="filters"><input type="search" placeholder="Search projects" aria-label="Search projects"><button>Reset</button></div><div id="results"></div></div>'
 let a=main.querySelector('input')
 const filter=()=>{document.querySelector('#results').innerHTML=list(projects.filter(p=>JSON.stringify([p,studies[p.id],stories[p.id]]).toLowerCase().includes(a.value.trim().toLowerCase())));cleanLinks(document.querySelector('#results'))}
 a.oninput=filter;main.querySelector('button').onclick=()=>{a.value='';filter()};filter()
 }else if(p){
 main.innerHTML=study(p)
 const release=mountStory(p)
 if(stories[p.id])mountMethods(p)
 const field=p.id==='gold'?mountBonds():null
 const stopProgress=researchProgress();cleanup=()=>{release?.();field?.();stopProgress()}

 }else if(id==='lab'){main.innerHTML=labIndex();mountShock()
 }else if(id==='festivals'){cleanup=festival()
 }else if(post){cleanup=essayTools(post)
 }else if(id==='monte'){
 main.innerHTML='<div class="page lab"><a class="back" href="#lab">← All experiments</a><h1>Monte Carlo paths</h1><p>Start an index at 100 and simulate 180 possible futures. Adjust the annual drift and volatility to see how the five-year distribution changes.</p><form class="params"><label>Drift · <output></output><input type="range" min="-10" max="20" value="7"></label><label>Volatility · <output></output><input type="range" min="0" max="40" value="16"></label><button>Resample ↻</button><button type="reset">Reset</button></form>'+figure(true)+'<p id="summary" aria-live="polite"></p><p>The dark line is the median at each date. Paths follow geometric Brownian motion with 50 steps per year. Moving a slider reuses the same random draws. The chart clips high values, but the summary includes every path.</p><a href="#gold">Explore gold-linked borrowing →</a></div>'
 cleanup=mount(true)
 }else if(Object.hasOwn(labs,id)){experiment(id)
 }else if(id==='blog'){
 main.innerHTML='<div class="page"><h1>Notes &amp; Essays</h1><p class="sub">Essays on markets and economic data.</p><section>'+essays()+'</section>'+newsletterBox()+'</div>'
 }else if(id==='about'){
 main.innerHTML='<article class="page about"><div class="bio"><div><h1>About me</h1><p>I’m Krrish Singhania, a B.Tech student in Data Science, Economics &amp; Business at Plaksha University in Mohali (2024–2028). My research ranges from the cost of government borrowing to the financial risks households face when paying for healthcare.</p>'+links+'</div>'+portrait()+'</div><h2>Experience</h2><p><b>Neysa Networks · Summer 2026</b><br>As a machine learning intern, I automated GPU capacity checks for AI deployments and validated estimates against live logs for over 20 models.</p><p><b>P.B. Industrial Corporation · Summer 2025</b><br>I automated prospect discovery and worked with business development to prioritise outreach to more than 100 potential clients.</p><h2>At Plaksha</h2><p>As Head of Finance at the Plaksha Finance Cell, I lead a team of over 30 students studying IPOs and company performance. We launched a trading simulator used by over 200 students.</p><p>I also represent DSEB students on the Academic Committee. As Vice President of the Quizzing Club, I helped establish the Tricity Quizzing Circuit.</p></article>'
 setupPhoto()
 }else{location.hash='home';return}
 cleanLinks(main)
 if(!window.sitePaths)document.title=main.querySelector('h1').textContent+(id==='home'?'':' | Krrish Singhania');window.scrollTo(0,0)
 metrics.view(id)
}
if(window.sitePaths && location.protocol==='file:'){
 for(const a of document.querySelectorAll('header a[data-section], footer a[data-section]'))a.href=pageLink(a.dataset.section)
}
window.onhashchange=route;route()
