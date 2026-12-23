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
const CV='Krrish_Singhania_Resume.pdf',MAIL='mailto:hi@krrish.me'
const links=(first='')=>first+'<a class="'+(first?'lnk':'btn')+'" href="'+MAIL+'">Email</a><a class="lnk" href="https://www.linkedin.com/in/krrish-singhania/">LinkedIn ↗</a><a class="lnk" href="'+CV+'" target="_blank">CV ↗</a>'
const list=items=>items.map(p=>'<a class="project" data-id="'+p.id+'" style="--card:'+PAL[look[p.id].open]+'" href="#'+p.id+'"><span class="sec">'+p.field+'</span><h2>'+p.title+'</h2><span class="q">'+p.question+'</span></a>').join('')||'<p>No matching projects. Try another search.</p>'
posts.unshift(...(window.writing||[]))
const essayLabel=p=>(p.draft?'Draft · ':'')+p.title.replaceAll('&','&amp;').replaceAll('<','&lt;')
const essays=items=>items.map(p=>'<a class="essaylink" href="#'+p.id+'">'+essayLabel(p)+'</a>').join('')
// The source preview still works with hashes. Published pages use real links.
function pageLink(id){
 const path=window.sitePaths?.[id]
 if(!path)return '#'+id
 return location.protocol==='file:' ? path.slice(1)+'index.html' : path
}
function cleanLinks(root){
 if(!window.sitePaths)return
 for(const link of root.querySelectorAll('a[href^="#"],a[data-section]')){
  const id=link.dataset.section||link.hash.slice(1)
  if(Object.hasOwn(window.sitePaths,id))link.setAttribute('href',pageLink(id))
 }
}
function home(){
 const [gold,risk,health]=['gold','risk','health'].map(id=>projects.find(p=>p.id===id)),more=posts.filter(p=>p.id!=='festivals').slice(0,2)
 const cta=(id,label)=>'<div class="more"><a class="btn" href="#'+id+'">'+label+'</a></div>'
 return sec('top','white','115vh',pin(`<h1 class="name">Krrish Singhania</h1><div class="intro"><p class="small sub"><b>Data Science, Economics &amp; Business · Plaksha University</b></p><p>I use statistics and machine learning to study questions in finance and economics.</p>${links()}</div>`))+
 sec('s-research','blue','130vh',pin(`<div class="side"><h2 class="big">Selected research, counted out of a hundred.</h2><p>₹100 borrowed. ₹100 invested. 100 households. The same hundred coins act out each study as you scroll.</p><a class="btn" href="#research">View all research</a></div>`))+
 sec('s-gold','gold','240vh',pin(`<div class="top"><div><p class="sec">${gold.field}</p><h2>${gold.title}</h2></div><div><p>${gold.question}</p><p class="fig">₹100 borrowed, ₹<span class="num" id="gn">100</span> repaid</p><p class="small">Total payments per ₹100 raised, at flat future gold prices.</p>${cta('gold','Read the study')}</div></div>
 <div class="lab" id="l0"><b>₹100</b>borrowed</div><div class="lab" id="l1"><b>+ ₹54</b>interest<span>, ordinary bond</span></div><div class="lab" id="l2"><b>+ ₹147</b>more <span>to repay </span>in gold</div>`),'study')+
 sec('s-risk','green','250vh',pin(`<div class="side"><p class="sec">${risk.field}</p><h2>${risk.title}</h2><p>${risk.question}</p><p class="fig">₹100 at the peak, ₹<span class="num" id="mn">100</span> left <span id="mw">in the NIFTY&nbsp;50</span></p><p class="small">Adjusting exposure in the backtest cut the largest fall from 62% to 49% for the NIFTY 50 and from 54% to 24% for the S&amp;P 500. These are historical simulations, 2008–2026.</p>${cta('risk','Read the study')}</div>`),'study')+
 sec('s-health','sky','250vh',pin(`<div class="side"><p class="sec">${health.field}</p><h2>${health.title}</h2><p>${health.question}</p><p class="fig"><span class="num" id="hn">51</span> in 100 households faced catastrophic costs</p><div class="stack"><p data-at="0,.3">Lowest consumption quartile: 50.7%</p><p data-at=".3,.56">Second quartile: 50.8%</p><p data-at=".56,.8">Third quartile: 47.7%</p><p data-at=".8">Highest quartile: 40.1%</p></div><p class="small">Catastrophic means out-of-pocket costs above 10% of household consumption. More than 50,000 households.</p>${cta('health','Read the study')}</div>`),'study')+
 sec('s-blog','night','230vh',pin(`<div class="side"><p class="sec">Notes &amp; essays</p><h2>When Diwali Moves, Quarterly Results Move</h2><div class="stack"><p data-at="0,.42">Imagine buying a scooter on Dussehra. You collect the keys in October, but your dealer received the scooter in September.</p><p data-at=".42">Move the festive season back three weeks to when dealers stock up, and in some years the sales land in September’s quarter.</p></div><p class="small">Each row is one year, 2001 to 2025. Orange is Dussehra. The lamp is Diwali.</p><div class="more"><a class="btn" href="#festivals">Read the essay</a><a class="lnk" href="#blog">Blog</a></div>${more.length?'<p class="small">Also: '+more.map(p=>'<a href="#'+p.id+'">'+essayLabel(p)+'</a>').join(', ')+'</p>':''}</div><div class="lab" id="dl"><b>30 September</b><span>quarter ends</span></div>`),'study')+
 sec('s-lab','white','220vh',pin(`<div class="side wide"><p class="sec">From the lab</p><h2>Monte Carlo paths</h2><p>Simulate five years of prices and compare the median with individual outcomes.</p><p class="fig">Year <span class="num" id="yr">0.0</span>. Median ₹<span class="num" id="md">100</span>, <span class="nb">range ₹<span class="num" id="lo">100</span> to ₹<span class="num" id="hi">100</span></span></p>${cta('monte','Explore Monte Carlo paths')}</div>`),'study')
}
function about(){
 const job=(name,text,when)=>'<div class="job"><h3>'+name+'</h3>'+(when?'<p class="small"><b>'+when+'</b></p>':'')+'<p>'+text+'</p></div>'
 return sec('me','white','110vh',pin(`<div class="side open"><h1>About me</h1><p>I’m Krrish Singhania, a B.Tech student in Data Science, Economics &amp; Business at Plaksha University in Mohali (2024–2028). My research ranges from the cost of government borrowing to the financial risks households face when paying for healthcare.</p><div class="more">${links()}</div></div><img class="portrait" src="assets/portrait-web.jpg" width="1200" height="1500" alt="Krrish Singhania presenting financial market data">`))+
 sec('work','gold','100vh',flow(`<div><h2>Experience</h2>${job('Neysa Networks','As a machine learning intern, I automated GPU capacity checks for AI deployments and validated estimates against live logs for over 20 models.','Summer 2026')}${job('P.B. Industrial Corporation','I automated prospect discovery and worked with business development to prioritise outreach to more than 100 potential clients.','Summer 2025')}</div>
 <div><h2>At Plaksha</h2>${job('Plaksha Finance Cell','As Head of Finance at the Plaksha Finance Cell, I lead a team of over 40 students studying IPOs and company performance. We launched a trading simulator used by over 200 students.')}${job('Academic Committee','I represent DSEB students on the Academic Committee.')}${job('Quizzing Club','As Vice President of the Quizzing Club, I helped establish the Tricity Quizzing Circuit.')}</div>`,'jobs'),'reads')
}
// The markup for each page. The build stores the same markup in the published HTML.
function view(id){
 const p=projects.find(v=>v.id===id)
 if(id==='home')return home()
 if(id==='research')return sec('all','white','100vh','<div class="flow"><h1>Research &amp; Projects</h1>'+connect('a project')+'<div class="filters"><input type="search" placeholder="Search projects" aria-label="Search projects"><button type="button">Reset</button></div><div id="results">'+list(projects)+'</div></div>','reads')
 if(p)return study(p)
 if(id==='lab')return labIndex()
 if(id==='monte')return monte()
 if(id==='festivals')return festival()
 if(Object.hasOwn(labs,id))return experiment(id)
 if(id==='blog')return sec('notes','night','110vh',pin('<div class="side open"><h1>Notes &amp; Essays</h1><p>Essays on markets and economic data.</p><div class="essaylist">'+essays(posts)+'</div></div>'))+sec('follow','gold','75vh',flow(newsletterBox()),'reads')
 if(id==='about')return about()
 return ''
}
function mountSearch(){
 const field=main.querySelector('input'),box=main.querySelector('#results')
 const filter=()=>{box.innerHTML=list(projects.filter(p=>JSON.stringify([p,studies[p.id],stories[p.id]]).toLowerCase().includes(field.value.trim().toLowerCase())));cleanLinks(box);field.dispatchEvent(new Event('filtered'))}
 field.oninput=filter;main.querySelector('.filters button').onclick=()=>{field.value='';filter()}
}
function route(){
 const legacy=location.hash.slice(1)
 if(window.sitePaths && Object.hasOwn(window.sitePaths,legacy)){
  location.replace(new URL(pageLink(legacy),document.baseURI))
  return
 }
 const id=document.documentElement.dataset.page||legacy||'home',p=projects.find(v=>v.id===id),post=posts.find(v=>v.id===id)
 if(!main.firstElementChild)main.innerHTML=view(id)
 if(!main.firstElementChild){location.hash='home';return}
 cleanLinks(document)
 document.querySelectorAll('nav a').forEach(a=>{const key=a.dataset.section||a.hash.slice(1),on=key===(p?'research':post?'blog':Object.hasOwn(labs,id)?'lab':id);a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page')})
 if(!window.sitePaths)document.title=main.querySelector('h1').textContent+(id==='home'?'':' | Krrish Singhania')
 Sound.mount(document.querySelector('#snd'))
 if(id==='research')mountSearch()
 if(p)mountMethods(p)
 if(id==='lab')mountShock()
 else if(id==='monte')mountMonte()
 else if(Object.hasOwn(labs,id))mountExperiment(id)
 if(id==='festivals')mountFestival()
 if(post)essayTools(post)
 for(const a of document.querySelectorAll('a[data-go]'))a.onclick=e=>{e.preventDefault();scrollTo({top:document.querySelector(a.getAttribute('href')).offsetTop,behavior:REDUCE?'instant':'smooth'})}
 // A slider's label also holds its readout, so name the slider itself for screen readers.
 for(const i of main.querySelectorAll('label input[type=range]:not([aria-label])'))i.setAttribute('aria-label',i.closest('label').firstChild.textContent.replace(/[\s·]+$/,''))
 mountCoins(id,p,post)
 // Each block of text settles into place the first time it comes into view. Text already on screen never waits.
 if(!REDUCE&&!CAP&&'IntersectionObserver' in window){const watch=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');watch.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'})
  for(const e of main.querySelectorAll('.pin>.side,.pin>.top,.flow>*'))if(e.getBoundingClientRect().top>innerHeight*.95){e.classList.add('rise');watch.observe(e)}}
 metrics.view(id)
}
if(!window.prerender){
 history.scrollRestoration='manual'
 if(!document.documentElement.dataset.page)window.onhashchange=()=>location.reload()
 route()
}
