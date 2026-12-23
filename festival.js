const dates=[["26 Oct","14 Nov",17,"Late"],["15 Oct","04 Nov",53,"Middle"],["05 Oct","25 Oct",87,"Early"],["22 Oct","12 Nov",29,"Late"],["12 Oct","01 Nov",63,"Middle"],["02 Oct","21 Oct",100,"Early"],["21 Oct","09 Nov",34,"Late"],["09 Oct","28 Oct",76,"Middle"],["28 Sep","17 Oct",100,"Early"],["17 Oct","05 Nov",48,"Middle"],["06 Oct","26 Oct",83,"Early"],["24 Oct","13 Nov",23,"Late"],["13 Oct","03 Nov",58,"Middle"],["03 Oct","23 Oct",93,"Early"],["22 Oct","11 Nov",30,"Late"],["11 Oct","30 Oct",69,"Middle"],["30 Sep","19 Oct",100,"Early"],["19 Oct","07 Nov",41,"Late"],["08 Oct","27 Oct",79,"Early"],["25 Oct","14 Nov",20,"Late"],["15 Oct","04 Nov",53,"Middle"],["05 Oct","24 Oct",90,"Early"],["24 Oct","12 Nov",24,"Late"],["12 Oct","01 Nov",63,"Middle"],["02 Oct","20 Oct",100,"Early"]]


posts.push({id:'festivals',title:'When Diwali Moves, Quarterly Results Move',tag:'Markets'})
const blogSteps=[
 ['An early season','In 2025, Dussehra fell on 2 October and Diwali on 20 October. Move the consumer window back three weeks and every stocking day lands before the end of September.'],
 ['A season on the boundary','In 2024 the stocking window straddled 30 September. About 63% of its days fell in Q2, so both quarters shared the build-up.'],
 ['A late season','With Diwali on 12 November in 2023, only 24% of the estimated stocking days fell in Q2. The same scooter could appear in a different quarter simply because of its dispatch date.']
]
const growthSteps=[
 ['Start with the comparison year','If Diwali was late last year, the September quarter had a relatively low base. An early festival this year adds more dispatches to that same quarter. Two-wheeler Q2 growth ran 5.5 percentage points ahead of Q3 growth on average.'],
 ['Reverse the sequence','An early festival sets a high September base. A late festival the following year shifts dispatches into December. Two-wheeler Q2 growth now trails Q3 by 9 points.'],
 ['Measure the swing','The gap moved by 14.5 points in two-wheelers, 12.2 in paints and 10.4 in retail. Titan, the only jewellery company in this comparison, swung from +9.1 to −15.1 points. Its sales peak around Dhanteras.']
]
// A pinned scene inside the essay. The coins are drawn in graphics.js.
function scrollEssay(key,title,rows,caption,color,labels){
 return '</div></div></section>'+sec(key,color,'420vh',pin('<div class="side">'+steps(rows,chapterAt)+'<p class="small key"><b>'+title+'</b><br>'+caption+'</p></div>'+labels),'story')+essayPart()
}
const essayPart=()=>'<section class="scene reads" style="--bg:#ffffff;min-height:100vh"><div class="flow"><div class="doc">'
const images={calendar:'assets/calendar.png',scatter:'assets/scatter.png',coefs:'assets/coefs.png',yoy:'assets/yoy.png',sector_years:'assets/sector_years.png'}
function original(name,alt,caption){
 return '<figure class="plate"><button type="button" aria-label="Enlarge chart" class="enlarge"><img loading="lazy" src="'+images[name]+'" alt="'+alt+'"></button><figcaption>'+caption.replace(/^\d+ · /,'')+'</figcaption></figure>'
}
function festival(){
 return `<article class="essay">${sec('open','night','170vh',pin(`<div class="side open"><a class="back" href="#blog">← Notes &amp; Essays</a>
 <h1>${posts.find(p=>p.id==='festivals').title}</h1><p class="deck">25 years of festive timing in Indian earnings</p>
 <div class="byline small">Krrish Singhania · November 2026</div></div><div class="lab" id="dl"><b>30 September</b><span>quarter ends</span></div>`))}${essayPart()}
 <p>Imagine buying a scooter on Dussehra. You collect the keys in October, but your dealer received the scooter in September. For a manufacturer that records revenue at dispatch, your October purchase can appear in its September results.</p>
 <p>Now move Dussehra three weeks later. The buyer, the scooter and the price stay the same. The dealer orders later, the invoice moves into October, and the manufacturer reports weaker September growth.</p>
 <p>Dussehra and Diwali follow a lunisolar calendar and move by up to four weeks from year to year. Indian companies report quarters ending on 30 September (Q2) and 31 December (Q3). I wanted to know how much of the apparent change in demand could be explained by that mismatch.</p>
 <p>I tested this over 25 years, from 2001 to 2025, using quarterly revenue for 37 listed Indian companies from LSEG Workspace. The calendar effect was clearest in two-wheelers, paints and apparel retail. The biggest surprises appeared when I compared growth with the previous year.</p>
 <h2>Which date matters?</h2>
 <p>I counted the days from the start of Navratri, nine days before Dussehra, through Diwali. To approximate the period when dealers build inventory, I shifted that entire window back 21 days. The timing measure is the share of those stocking days that fall on or before 30 September.</p>
 ${scrollEssay('timing','Where the invoice lands',blogSteps,'Gold coins mark the estimated dispatch period, one for each day.','blue',lab('m0','Q2 · September')+lab('m1','Q3 · October'))}
 <h2>Explore all 25 years</h2><div class="yearbox"><label>Festival year <output id="yearvalue"></output><input type="range" min="2001" max="2025" value="2023" step="1" aria-label="Festival year"></label><div id="calendar" aria-live="polite"></div></div>
 ${original('calendar','Dussehra and Diwali dates in each year from 2001 through 2025','01 · The grey line runs from Navratri to Diwali. The dot marks Dussehra. The square marks Diwali. The three-week shift is applied to this consumer window.')}
 <h2>How much revenue moves?</h2>
 <p>For each company, I divided September-quarter revenue by the sum of September and December revenue. A company reporting ₹49 in September and ₹51 in December has a Q2 share of 49%. Shifting ₹3 of dispatches into September raises that share to 52%, while the six-month total remains ₹100.</p>
 <p>In festival-sensitive sectors, an early season typically shifted about 2–3 percentage points of combined revenue into September. The September-to-December revenue ratio ran roughly 6–8% higher in early years than in late ones. A timing shift alone leaves annual revenue unchanged. Actual annual demand can still move for other reasons.</p>
 <p>To compare like with like, I measured each firm against its own usual split. The baseline regression includes firm fixed effects and separate indicators for 2008, 2016 and 2020. I clustered standard errors by year because firms face the same festival calendar.</p>
 ${original('sector_years','Annual differences from normal Q2 revenue shares for two-wheelers, FMCG, paints and apparel retail','02 · Each bar measures the departure from the usual Q2 share in percentage points. Black indicates early festivals, grey the middle group and white late festivals. Notice the different vertical scales.')}
 <h2>Why cement matters</h2><p>Most households do not schedule a cement purchase around Diwali. That makes cement a useful comparison. The September-to-December ratio was only about 2% higher in early years. The estimated effect was statistically indistinguishable from zero, and UltraTech, ACC and Shree Cement showed the same broadly flat pattern.</p>
 <p>FMCG also had little systematic relationship with the calendar. In contrast, the fitted line for paints rises as more of the stocking period moves into September.</p>
 ${original('scatter','Abnormal September revenue share against dispatch timing, with a positive slope for paints and nearly flat slopes for FMCG and cement','03 · Moving right means a larger share of the stocking window lies in Q2. The vertical axis shows how far September’s share departed from its usual level.')}
 <h2>How precise are the estimates?</h2><p>Moving the estimated dispatch window entirely from Q3 into Q2 gives a fitted change of 2.66 percentage points for paints, 2.13 for two-wheelers and 1.79 for apparel retail. This full-window contrast differs from the simple average gap between early and late years.</p><p>Paints and two-wheelers have relatively clear positive estimates. The 95% interval for apparel retail crosses zero. Jewellery has a large point estimate but a wide interval, and only one firm represents the sector.</p>
 ${original('coefs','Sector estimates with 95 percent confidence intervals, including two-wheelers, paints, retail, jewellery, FMCG and cement','04 · Dots show the estimated change in the Q2 share, in percentage points. A line crossing zero means the data are compatible with no effect at the 95% level.')}
 <h2>Why growth is easier to misread</h2><p>Year-on-year growth compares two calendars at once. A late season depresses the current September numerator just when an early season has raised last year’s denominator. December experiences the opposite comparison.</p>
 ${scrollEssay('growth','Q2 growth minus Q3 growth',growthSteps,'Percentage points, one coin for each point. Blue marks an early year after a late one. Teal marks the reverse.','sun',['Two-wheelers','Paints','Retail','Titan'].map((n,i)=>'<div class="lab row" id="g'+i+'"><b>'+n+'</b><span></span></div>').join(''))}
 ${original('yoy','Year-on-year growth gap against the change in dispatch timing for paints, two-wheelers and FMCG','05 · A move to the right means more of the stocking window fell in September than a year earlier. The growth gap rises for paints and two-wheelers. FMCG stays comparatively flat.')}
 <h2>Three companies worth separating</h2>
 <p><strong>Asian Paints</strong> had the clearest signal. Its Q2 share averaged 49.8% in early years and 47.0% in late years. The timing coefficient had a t-statistic of 4.8.</p>
 <p><strong>TVS Motor</strong> averaged 51.6% in early years and 48.8% in late years. Its timing signal was stronger (t = 3.9) than Hero’s (1.6) or Bajaj Auto’s (1.2). The sector average hides meaningful differences even among competitors.</p>
 <p><strong>Titan</strong> had the biggest swing in the growth comparison, roughly +9 points versus −15. A shift in the timing of Dhanteras can make the two September quarters particularly difficult to compare.</p>
 <h2>FY27 puts the idea to a test</h2><p>Diwali fell on 8 November 2026, following an early Diwali on 20 October 2025. That sequence gives September a demanding base. Year-on-year growth slowed from the June quarter to the September quarter by 12 points at Hero, 6 at Bajaj Auto, 10 at Maruti and 19 at Titan.</p>
 <p>There are reasons to be careful. TVS Motor’s growth accelerated by 5 points, and the September 2025 GST rate cut complicates the comparison. These figures compare September growth with June growth. The chart above compares September with December. December results will provide a cleaner test of whether the missing growth shifted quarters.</p>
 <h2>How I read a September result</h2><p>I first check when dealers were likely to stock up in both years. Then I add the two quarters’ revenues and compare that total with the same six months a year earlier. If the slowdown survives the six-month comparison, the calendar alone is unlikely to explain it.</p>
 <p>There are limits to what quarterly consolidated revenue can reveal. The data contain no monthly dispatch records, so the three-week lead is an assumption. Several sectors have only one to five companies. The findings describe the sample and do not constitute investment advice.</p>
 <p><em>Thank you, Prof. Alok, for motivating this idea.</em></p>
 <aside class="correspondence" aria-label="Reader correspondence">

 <h2>What would you test next?</h2>
 <div>Which other industries might see sales shift between quarters when Diwali moves? I’d welcome examples or a different way to test the effect.</div>
 <div class="essay-actions"><a class="reply">Write to me ↗</a><button type="button">Copy essay link</button><a class="share-in" target="_blank" rel="noopener noreferrer">Share on LinkedIn ↗</a></div>
 <div role="status"></div></aside>
 ${newsletterBox()}<div class="row back"><a href="#blog">← Notes &amp; Essays</a><a href="assets/diwali-earnings.pdf" download="diwali-earnings.pdf">Download PDF ↓</a></div></div></div></section>
 <dialog class="zoom"><button type="button" class="btn" autofocus>Close</button><img alt=""></dialog></article>`
}
// Read by the coin scene: the share of stocking days in Q2 for the chosen year.
const yearState={pct:24}
function mountFestival(){
 const field=main.querySelector('.yearbox input')
 field.oninput=()=>{let year=+field.value,[d,f,p,group]=dates[year-2001]
 yearState.pct=p;main.querySelector('#yearvalue').textContent=year+' · '+group
 main.querySelector('#calendar').innerHTML='<p>Dussehra · '+d+' &nbsp; Diwali · '+f+'</p><div class="split" style="--pct:'+p+'%"></div><p>Q2 · '+p+'% of stocking days &nbsp; Q3 · '+(100-p)+'%</p>'
 Sound.change('year',year,()=>Sound.play('land',p/11,.8))}
 field.value=2023;field.oninput()
 const dialog=main.querySelector('dialog')
 main.querySelectorAll('.enlarge').forEach(btn=>btn.onclick=()=>{const img=btn.querySelector('img'),large=dialog.querySelector('img');large.src=img.src;large.alt=img.alt;dialog.showModal()})
 dialog.querySelector('button').onclick=()=>dialog.close()
}

function essayTools(post){
 const article=main.querySelector('.essay')
 const words=[...article.querySelectorAll('p,figcaption')].map(el=>el.textContent).join(' ').trim().split(/\s+/).length
 article.querySelector('.byline').insertAdjacentHTML('beforeend','<span> · '+Math.max(1,Math.ceil(words/220))+' min read</span>')
 const url='https://krrish.me'+(window.sitePaths?.[post.id]||'/blog/diwali-earnings/')
 const note=article.querySelector('.correspondence')
 note.querySelector('.reply').href='mailto:hi@krrish.me?subject='+encodeURIComponent('Re: '+post.title)
 note.querySelector('.share-in').href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url)
 const copy=note.querySelector('button'),status=note.querySelector('[role=status]')
 copy.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(url)
   status.textContent='Link copied'
   metrics.event('copy-link')
  }catch{
   status.textContent='Copy this link'
   const field=document.createElement('input')
   field.readOnly=true
   field.value=url
   field.setAttribute('aria-label','Essay link')
   status.append(field)
   field.select()
  }
 }
 note.querySelector('.reply').onclick=()=>metrics.event('email-click')
 note.querySelector('.share-in').onclick=()=>metrics.event('linkedin-share-click')
 // Coins beside the text mark reading progress. This only records reaching the end.
 new IntersectionObserver(rows=>rows.some(e=>e.isIntersecting)&&metrics.event('essay-end-visible',true)).observe(note)
}
