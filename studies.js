// Study text. The coins in graphics.js act out the numbers reported here.
// Contributors are always listed alphabetically by first name.
const studies={
 gold:{
 credit:'Kanav Nanda, Krrish Singhania and Mukund Saraf',role:'Faculty Advisor - Prof. Alok Ranjan',
 title:'When Cheap Debt Isn’t: Sovereign Gold Bonds, Oil Bonds and India’s Fiscal Accounts',
 discussion:'The gap was 7.9 percentage points a year. It measures the outcome at observed gold prices under full holding to maturity. It cannot establish whether the original issue was fairly priced. That question depends on a long-run gold lease yield we could not directly observe.',
 extra:'For the full SGB programme, holding gold flat after March 2026 gives an illustrative ₹301 in payments per ₹100 raised, versus ₹154 for matched debt. The estimated excess cost in March 2026 terms was ₹77,258 crore. Oil bonds were much closer to their benchmark, with an estimated ₹982 crore premium at issue. Those two amounts use different valuation dates.',
 link:'redemption',action:'Model a gold bond’s redemption'},
 risk:{
 credit:'Adyant Jha, Krrish Singhania, Mukund Saraf, Sahil Patel and Shourrya Gupta',role:'Faculty Advisor - Prof. T. V. Ramanathan',
 title:'Measuring Risk Through Global Hubs: Value-at-Risk and Crisis Protection for Indian and US Equities',
 discussion:'The forecast-based allocation reduced maximum drawdown by 13 percentage points in India and 30 in the US. That still left an investor exposed to a 49% decline in India. A smaller drawdown alone says little about the cost of sitting out recoveries.',
 extra:'We also checked whether losses exceeded forecast risk limits too frequently. Student-t GARCH spent 0.2% of days in the Basel red zone in India and none in the US, compared with 4.2% and 7.8% for a Gaussian regime-switching model. This is a separate test from portfolio performance. Both results describe historical samples.',
 link:'volatility',action:'Explore how a volatility shock fades'},
 health:{
 credit:'Kanav Nanda, Krrish Singhania, Mukund Saraf, Sahasra Kovvuru and Sahil Patel',role:'Faculty Advisor - Prof. T. V. Ramanathan',
 title:'Out-of-Pocket Healthcare Expenditure Analysis: Identifying Household and District-Level Drivers in India',
 discussion:'The 95% confidence interval for the insurance odds ratio ran from 1.460 to 1.593. The regression can account only for the characteristics we observed. Households with greater healthcare needs may also be more likely to enrol.',
 extra:'Private facility use was the strongest predictor of spending intensity in the LASSO analysis. The logistic model for catastrophic spending achieved an AUC of 0.7302. This measures how well the model ranks households by risk, a different task from estimating the size of a bill.',
 link:'',action:''},
 reviews:{
 credit:'Krrish Singhania, Mukund Saraf and Vansh Jain',role:'Faculty Advisor - Prof. Siddharth',
 title:'Detecting Fake Reviews on E-Commerce Platforms',
 discussion:'Digital music had the largest drop among the categories tested, from 63.3% to 24.1%. But the specialist and base model agreed on just 58.7% of predictions there. A smaller review queue and a more accurate classifier are different outcomes.',
 extra:'The target categories lacked verified labels. A specialist can inherit confident mistakes from its teacher. A useful follow-up would independently label a stratified sample of disagreements and measure precision, recall and the share of cases sent to a human.',
 link:'',action:''}
}
projects.push({id:'reviews',field:'Machine learning',title:studies.reviews.title,question:'Can a review classifier adapt to a new product category without new human labels?',result:'In office products, the share of reviews classified as uncertain fell from 47.3% to 19.3% after adaptation, a drop of 28 percentage points.',steps:[
 ['Training data','We started with 457,345 labelled Amazon reviews. We reduced 23 features to 13, excluding identifiers, URLs and label information from the inputs.'],
 ['Binary model','The model estimated the probability of a fake review. Scores from 0.35 through 0.65 went to a review queue, so uncertainty became a decision rather than a training label.'],
 ['Pseudo-labels','We scored unlabelled reviews across 14 target categories and accepted predictions with at least 70% confidence as provisional training labels.'],
 ['Specialists','We adapted models to individual categories and compared their uncertain shares and prediction agreement with the original model.']
]})
projects[2].steps[0][1]='The survey analysis used 49,819 observations. We defined financial hardship relative to household consumption.'
projects[2].steps[2][1]='We used LASSO for spending intensity and logistic regression for the chance of crossing the catastrophic spending threshold.'
projects[2].steps[3][1]='We tested whether the insurance association varied by income group. Adding interactions improved model fit (likelihood ratio test, p = 0.007).'
for(const p of projects)for(const pair of p.steps)pair[1]=pair[1].replace(/^I /,'We ')


const stories={
gold:{
 name:'What does it cost to borrow in gold?',
 skill:'Bond valuation',headline:'The cost of borrowing in gold',
 intro:'Across 21 matured sovereign gold bond issues, India paid an estimated 15.0% a year to borrow, compared with 7.1% on conventional debt. How did a coupon as low as 2.5% produce that outcome?',
 figure:'Total payments per ₹100 raised',legend:'Matched debt and gold bonds · flat gold prices after March 2026',
 chapters:[
 ['Start with equal proceeds','Compare two ways of raising ₹100 for eight years. With ordinary debt, the government promises ₹100 back. With a gold bond, it promises the rupee value of the original quantity of gold. Both start at the same point.'],
 ['Count the interest saved','Across the programme, conventional debt carries ₹54.30 of interest per ₹100 raised. The gold bond pays ₹20.30. Before revaluing the principal, the government appears to save ₹34.'],
 ['Reprice the principal','Hold future gold prices flat at the valuation cutoff. The gold-linked principal is now ₹281.10. Its ₹181.10 increase outweighs the coupon saving, leaving ₹147.10 more to pay per ₹100 borrowed.']
 ],
 methods:[
 ['Match the financing need','We valued all 67 gold bond tranches and 17 oil bonds against securities matched by issue date, proceeds and maturity. The comparison holds funding needs constant while changing the repayment promise.','The gold programme raised ₹72,274 crore. Oil bonds settled ₹1,44,186 crore of fuel subsidies through fixed payments.'],
 ['Separate observed and future payments','For the 21 matured gold tranches we used actual redemption prices and assumed full holding to maturity. We compared annualised cash-flow costs with matched yields. For outstanding obligations we simulated 100,000 gold paths and evaluated a separate flat-price case.','The realised annual gap was 7.9 percentage points. The ₹147.10 difference above is a nominal programme-wide total, measured on a different basis.'],
 ['Put the difference on a common date','We carried excess cash flows to March 2026 to compare costs incurred at different times. The flat-price scenario fixes gold after that date. A separate decomposition isolates the contribution of rupee depreciation.','Estimated excess cost was ₹77,258 crore, or 1.44% of one year’s budgeted Union spending. The weaker rupee accounted for about 18% of the gold-indexation loss.'],
 ['Check an alternative form of deferred payment','Oil bonds deferred subsidy payments through conventional coupons. Matching each issue against ordinary government borrowing separates the timing of subsidy recognition from its financing cost.','Oil bonds were much closer to ordinary debt, with an estimated premium of ₹982 crore at issue. That figure uses a different valuation date from the gold estimate.']
 ],limit:'Observed losses cannot establish whether the bonds were fairly priced at issue. That depends in part on a long-run gold lease yield that short-dated futures cannot reliably identify.'},
risk:{
 name:'Did the forecast help, or was it just cash?',
 skill:'Volatility modelling',headline:'Market exposure and drawdown',
 intro:'Forecast-based exposure reduced the largest fall in the NIFTY 50 from 62% to 49% and in the S&P 500 from 54% to 24%, over 2008–2026. A more demanding comparison asks what happened to a portfolio holding the same average amount of cash.',
 figure:'Maximum drawdown by strategy',legend:'Loss from peak · lower values mean smaller declines',
 chapters:[
 ['Measure the full decline','For each index, we tracked the loss from its previous high and retained the deepest fall. Holding the index throughout produced a 62% drawdown in India and 54% in the US.'],
 ['Match the cash allocation','A strategy can reduce losses simply by owning fewer shares. We gave a passive portfolio the same average cash allocation as the managed one. Drawdowns eased to 59% and 47%.'],
 ['Allow exposure to change','The forecast-based strategy reduced exposure when expected risk rose. Against the cash-matched portfolio, the worst decline shrank by a further 10 percentage points in India and 23 in the US.']
 ],
 methods:[
 ['Map common exposures','We linked 363 Indian and 479 US stocks to 14 global series per market, including crude oil, metals, exchange rates, interest rates and the VIX. Their average daily move, relative to normal, becomes one stress index.','Stress in global markets predicted how much stocks would move, but not which way.'],
 ['Compare competing forecasts','We compared eleven models out of sample. The Student-t distribution assigns more probability to large shocks. The regime-switching alternative lets market conditions move between calm and turbulent states.','Student-t GARCH beat the Gaussian regime-switching model for 95% of Indian and 98% of US stocks. A regime-switching model with fat tails did better still for single stocks.'],
 ['Ask whether global markets help','HubGARCH adds the stress index and the VIX to the Student-t model. We tested its one-day loss forecasts at the 1%, 2.5% and 5% levels for both indexes.','For the NIFTY 50, HubGARCH passed every test and never entered the Basel red zone. For the S&P 500 the added series did not help, and a skewed-t GJR model was the best choice.'],
 ['Test the allocation rule','We translated forecasts into daily exposure, compared drawdowns with two passive baselines and examined eleven historical crises and 20 simulated scenarios in each market. Trades were delayed by two days and charged 0.1% per unit traded.','During the COVID crash, drawdowns for holding the index, matching cash and adjusting exposure were 38%, 27% and 22% in India, and 34%, 16% and 14% in the US.'],
 ['Check tail losses separately','We counted breaches of the Value-at-Risk forecast and evaluated how often the model entered the Basel red zone. This tests the frequency of extreme misses independently of portfolio performance.','Student-t GARCH cut red-zone days from 4.2% to 0.2% in India and from 7.8% to 0% in the US, compared with the Gaussian regime-switching model.']
 ],limit:'The gain depends on what counted as normal volatility before 2008. With a target built only from 2008 onwards, the worst fall would have been 58% in India and 36% in the US. Within India’s 2008–09 crisis, a constant position with the same average cash would have lost less, 42% against 49%.'},
health:{
 name:'Where does a medical bill hit hardest?',
 skill:'Applied statistics',headline:'Household spending and financial risk',
 intro:'About half of households in each of the two lowest consumption groups spent more than a tenth of their budget on healthcare. The clearest drop appeared in the highest group.',
 figure:'Catastrophic spending by consumption quartile',legend:'Q1 is the lowest consumption group · each column shows a rate',
 chapters:[
 ['Start with the bottom half','We classified spending as catastrophic when out-of-pocket costs exceeded 10% of household consumption. The first two quartiles were almost indistinguishable at 50.7% and 50.8%.'],
 ['Follow the gradient','The third quartile had a rate of 47.7%. A straight line through all four groups would obscure how little changed across the bottom half.'],
 ['Locate the largest fall','In the highest quartile, the rate fell to 40.1%. The last step alone accounts for 7.6 of the 10.6 percentage points separating the lowest and highest groups.']
 ],
 methods:[
 ['Define the household outcome','We compared direct medical expenses with consumption over the same period. A ₹3,000 bill crosses the 10% threshold for a ₹15,000 budget but only reaches the boundary for a ₹30,000 budget.','The observed rate stayed above 50% in both lower quartiles.'],
 ['Identify predictors of spending','We applied LASSO to log spending, shrinking weaker coefficients toward zero. We also compared average log spending across private and public facilities using a Welch test.','Private facility use was the strongest predictor of spending intensity. The private–public difference in mean log spending was 2.70, with a 95% interval of 2.65–2.75.'],
 ['Estimate the odds of hardship','A logistic model estimated whether a household crossed the threshold. We assessed ranking performance separately from the magnitude of individual associations.','The adjusted odds ratio for insurance was 1.525 (95% interval 1.460–1.593). The model’s area under the ROC curve was 0.7302.'],
 ['Check whether associations vary','We added interactions between insurance and income group and compared model fit with a likelihood-ratio test. A separate quadratic specification allowed the consumption gradient to bend.','The interaction test gave χ² = 13.94 on four degrees of freedom (p = 0.007), supporting variation across groups.']
 ],limit:'Higher adjusted odds among insured households do not establish that insurance increased hardship. Households anticipating high medical expenses may be more likely to enrol.'},
reviews:{
 name:'When should a review classifier say “unsure”?',
 skill:'Machine learning',headline:'Adapting a review classifier',
 intro:'For digital music, a category-specific model cut the share of uncertain predictions from 63.3% to 24.1%. That is a smaller moderation queue. Whether it made better decisions is a separate question.',
 figure:'Reviews sent for human judgement',legend:'Share of reviews inside the uncertainty band · selected categories',
 chapters:[
 ['Start with a general model','The same classifier deferred 47.3% of office reviews, 50% of video game reviews and 63.3% of digital music reviews. A single decision rule produced very different workloads.'],
 ['Train within each category','We used confident predictions as provisional labels and trained category specialists. The share sent for review fell to 19.3% for office products, 22% for games and 24.1% for music.'],
 ['Look for disagreement','The largest drop was 39.2 percentage points in music. Yet the two models agreed on only 58.7% of predictions there. That is where an independent audit would be particularly informative.']
 ],
 methods:[
 ['Prepare supervised examples','We started with 457,345 labelled Amazon reviews. We removed identifiers, URLs and label-derived inputs, encoded photo presence and timing, and log-transformed helpful-vote counts.','The pipeline retained 13 of 23 original features while removing direct sources of label leakage.'],
 ['Diagnose the middle class','The first model tried to learn low, medium and high suspicion. The medium labels came from a prior probability band, making the model reproduce uncertainty without an independent definition of the middle class.','Macro F1 was about 0.40. F1 for the middle class was only 0.21.'],
 ['Separate training from moderation','We trained a binary classifier and deferred scores from 0.35 through 0.65. For specialist training, we accepted provisional labels only at 70% confidence or above across 14 unlabelled categories.','The moderation band determines which reviews people inspect. The confidence cutoff determines which reviews can train a specialist.'],
 ['Compare coverage and agreement','We compared how often each model deferred a decision, then checked whether their predictions agreed on the same reviews.','Uncertainty dropped 28 percentage points in both office products and video games. In music the models disagreed on 41.3% of predictions.']
 ],limit:'The target categories lack verified labels. To measure precision and recall, we would independently label a sample drawn from agreements, disagreements and deferred reviews.'}
}
// Section colour and text colour are set together so every page keeps readable contrast.
const DARK=new Set(['blue','green','leaf','navy','night','slate'])
function sec(id,color,height,inner,cls=''){
 return `<section class="scene ${DARK.has(color)?'light ':''}${cls}" id="${id}" style="--bg:${PAL[color]};min-height:${height}">${inner}</section>`
}
const pin=inner=>'<div class="pin">'+inner+'</div>'
const flow=(inner,cls='doc')=>'<div class="flow"><div class="'+cls+'">'+inner+'</div></div>'
// Three steps share one place on screen and swap as the page scrolls.
const steps=(rows,at,tag='h2')=>'<div class="stack">'+rows.map(([title,text],i)=>'<div data-at="'+at[i]+'"><'+tag+'>'+title+'</'+tag+'><p>'+text+'</p></div>').join('')+'</div>'
const chip=(id,label)=>'<div class="tag chip" id="'+id+'"><b class="num"></b>'+label+'</div>'
const lab=(id,label)=>'<div class="lab" id="'+id+'"><b class="num"></b>'+label+'</div>'
const look={
 gold:{open:'gold',story:'blue',probe:'leaf',labels:chip('t0','ordinary bond')+chip('t1','gold bond')},
 risk:{open:'green',story:'navy',probe:'leaf',labels:lab('t0','NIFTY 50')+lab('t1','S&amp;P 500')},
 health:{open:'sky',story:'blue',probe:'gold',labels:['Q1','Q2','Q3','Q4'].map((q,i)=>lab('t'+i,q)).join('')},
 reviews:{open:'orange',story:'navy',probe:'sun',labels:['Office','Games','Music'].map((q,i)=>lab('t'+i,q)).join('')}
}
// The contact note at the end of every project and beside the heading of the projects page.
const connect=about=>`<div class="connect"><h2>Let’s connect</h2><p>If you would like to discuss ${about} or work on something together, write to me.</p><a class="address" href="mailto:hi@krrish.me">hi@krrish.me</a></div>`
// Extra parts that single studies add to the shared template. projects2.js fills these too.
const middles={},probeNotes={},probeTags={},appendices={}
const chapterAt=['0,.33','.33,.64','.64']
function study(p){
 const s=studies[p.id],b=stories[p.id],v=look[p.id],next=projects[(projects.indexOf(p)+1)%projects.length]
 return `<article data-study="${p.id}">`+
 sec('open',v.open,'115vh',pin(`<div class="side open"><a class="back" href="#research">← Research &amp; Projects</a><h1>${b.name}</h1>
 <p class="lead">${b.intro}</p><p class="small"><b>${s.role}</b></p><div class="more wrap"><a class="btn" data-go href="#story">Follow the ${s.site?'idea':'analysis'}</a>${s.site||''}</div></div>`))+
 sec('story',v.story,'440vh',pin(`<div class="side">${steps(b.chapters,chapterAt)}<p class="small key"><b>${b.figure}</b><br>${b.legend}</p></div>${v.labels}`),'story')+
 (p.id==='gold'?bondField():middles[p.id]?.()||'')+
 probePanel(p,v.probe)+
 sec('method','white','100vh',flow(`<h2>${b.heading||'Methods and findings'}</h2>${methods(b)}
 <h2>${s.site?'What is real and what is not':'Limits of the analysis'}</h2><p>${b.limit}</p>
 ${appendix(p.id)}
 <div class="credits"><h2>Contributors</h2><p>${s.credit}</p></div>${connect(s.about||'this research')}`),'reads')+
 sec('next',look[next.id].open,'100vh',pin(`<div class="side open"><p class="sec">Next ${studies[next.id].site?'concept':'study'}</p><h2 class="big">${stories[next.id].name}</h2>
 <div class="more"><a class="btn" href="#${next.id}">${studies[next.id].site?'See the concept':'Read the study'}</a><a class="lnk" href="#research">All research</a>${s.link?'<a class="lnk" href="#'+s.link+'">'+s.action+'</a>':''}</div></div>`))+
 '</article>'
}

function appendix(id){
 const [title,formula,definition,example]={
  gold:['When do coupon savings disappear?','Excess payment = redemption + coupons − benchmark payments','Compare total cash paid per ₹100 raised. In this illustration, coupons total ₹20.30 and conventional debt costs ₹154.30 including principal.','At ₹134 redemption the gap is zero. At ₹150 it is ₹16. This comparison ignores payment dates. To compare present values, discount each cash flow to the same date using the matched yield.'],
  risk:['Measuring a fall from peak to trough','Drawdown = 1 − value / running peak','For each date, take the highest portfolio value reached up to that date. Maximum drawdown is the largest proportional loss from such a peak.','A fall from 100 to 38 gives a 62% drawdown. In India the cash-matched baseline lost 59% at worst and the forecast strategy lost 49%. Of the 13 percentage point gap to the index, 10 remain after matching cash exposure.'],
  health:['Converting odds to probabilities','q = R × p / (1 − p + R × p)','Let p be the baseline probability and R the adjusted odds ratio. Multiplying the baseline odds p / (1 − p) by R and converting back gives the comparison probability q.','With p = 10% and R = 1.525, q is about 14.49%. The difference is 4.49 percentage points. Its size depends on the baseline and cannot establish causation.'],
  ...appendices,
  reviews:['When does a score qualify as a label?','Confidence = max(p, 1 − p)','Here p is the model’s score for a fake review. Scores from 35% through 65% go to a human in the illustration. Training uses a separate confidence threshold of 70%.','At 66%, a review leaves the human queue but still fails the training cutoff. Counting how many reviews leave the queue measures workload. Measuring accuracy requires independently verified labels.']
 }[id]
 return `<details class="appendix"><summary>Research &amp; math appendix</summary><h3>${title}</h3><p>${definition}</p><div class="eq">${formula}</div><p>${example}</p></details>`
}
