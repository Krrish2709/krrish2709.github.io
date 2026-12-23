// SharpStack and KrishiSetu: their text, their pinned middle sections and their coins.
// They use the same page structure as the other studies in studies.js.
const sharpTitle='SharpStack: Detecting Triple Riding in Dashcam Video',krishiTitle='KrishiSetu: Crop-Cycle Credit for Indian Farmers'
projects.splice(2,0,{id:'sharpstack',field:'Deep learning',title:sharpTitle,question:'Can a model tell that a motorcycle carries three people when traffic keeps hiding one of them?',steps:[]})
projects.push({id:'krishisetu',field:'Agricultural finance, concept',title:krishiTitle,question:'What if a farm loan fell due after the harvest instead of every month?',steps:[]})
Object.assign(studies,{
 sharpstack:{credit:'Adyant Jha, Krrish Singhania, Mukund Saraf, Renaya Gupta and Vansh Jain',role:'Faculty Advisor - Prof. Anupam Sobti',title:sharpTitle,link:'',action:''},
 krishisetu:{credit:'Kanav Nanda, Krrish Singhania and Mukund Saraf',role:'Concept, built for an exhibition',title:krishiTitle,link:'',action:'',about:'this concept',
  site:'<a class="lnk" href="https://krrish.me/KrishiSetu/" target="_blank" rel="noopener">Open the live concept ↗</a>'}
})
Object.assign(stories,{
sharpstack:{
 name:'How do you spot a third rider who keeps disappearing?',
 intro:'Triple riding means three or more people on one motorcycle. SharpStack finds it in Indian dashcam video with no human labels at test time, by judging a whole track of frames instead of a single picture. It reached an F1 score of 68.75 on the test videos.',
 figure:'One motorcycle in eight frames',legend:'Each column is one frame · illustrative example',
 chapters:[
 ['One frame can mislead','Traffic, angle and distance hide people. In this frame only two riders are visible, so a single picture suggests an ordinary ride.'],
 ['Follow the motorcycle','We link the same bike and its riders from frame to frame into one track. If the bike slips behind a car, the tracker waits up to 120 frames for it to return.'],
 ['Judge the whole track','The third rider is clear in only three of the eight frames. Read together, those glimpses outweigh the five frames where that rider is hidden.']
 ],
 heading:'Methods and findings',
 methods:[
 ['Find riders and motorcycles','We trained a YOLOv8-m detector on RideSafe-400, a set of 400 dashcam videos, then fine-tuned it for 12 more epochs. Each rider is assigned to the motorcycle it overlaps most.','Fine-tuning raised detection accuracy (mAP50) from 0.827 to 0.853.'],
 ['Keep each track whole','The first version followed the motorcycle box alone and lost bikes whenever riders covered them. The later versions follow one box around the bike and all its riders.','The best F1 a perfect classifier could reach rose from 63.2 to 76.8 with the new tracker, and to 78.9 with the fine-tuned detector.'],
 ['Let the frames share evidence','The graph model reads eight frames of a track. Its nodes are frames and riders. In three rounds of attention, each node weighs what its neighbours report.','The first version, built on this graph, scored 49.32. The graph added little by itself. One of the final 11 classifiers still uses it.'],
 ['Combine the votes','Eleven ConvNeXt classifiers score each track. A logistic regression learns how far to trust each one, along with rider counts, track length and detector confidence. A track is flagged at a score of 0.70 or more if it lasts at least three frames.','SharpStack found 75 of the 111 triple-riding tracks in the test videos.']
 ],limit:'The test videos contain only 111 triple-riding tracks, so a few tracks move the score by about a point. We chose SharpStack for its test score. TrackStack did better on the validation videos (76.10 against 74.51), so a strict validation rule would report 66.86. Hidden riders and broken tracks are still the main obstacle.'},
krishisetu:{
 name:'Credit that follows the harvest',
 intro:'KrishiSetu is a concept for lenders. It would judge a farm loan on crop, climate and farm data, pay out before sowing and collect after the harvest is sold.',
 figure:'Why bank credit misses farmers',legend:'One coin is one in a hundred, or one monthly instalment',
 chapters:[
 ['Collateral','Seven in ten agricultural households work less than a hectare, and tenant farmers have no title to pledge. Lending built on collateral leaves them to moneylenders who charge 24–60%.'],
 ['Calendar','Cash arrives once, 14–21 days after the harvest is sold. Monthly instalments fall due when the field has nothing to sell, so a sound farmer looks like a bad borrower.'],
 ['Climate','The 2026 southwest monsoon closed at 87% of its long-period average. Rainfall was deficient or worse in 316 of 741 districts, and without cover that risk falls on the lender and the farmer.']
 ],
 heading:'How it would work',
 methods:[
 ['Score the farm, not the collateral','Eight factors make up the score: crop yield (18%), weather and climate risk (16%), repayment history (15%), income (15%), market and support prices (13%), scheme enrolment (10%), land records (8%) and farming experience (5%). Each farmer is compared with their own state’s benchmark for the crop.','The score uses no caste, religion or gender inputs.'],
 ['Learn the weights from data','The weights above are the starting point. A logistic scorecard adjusts them using 150,000 simulated borrowers whose income, debt, irrigation and landholding match official statistics state by state.','A score of 650 means a 5% chance of default. Every 50 points doubles the odds of repayment.'],
 ['Insure the loan in three layers','Monsoon cover would pay 60% of the loan when district rainfall falls below 75% of its long-period average. Satellite yield cover would pay 80% when estimated yield drops 30% or more. Catastrophe cover would retire the whole loan and add a ₹10,000 grant.','Each payout would go to the loan first, before it can default.'],
 ['Reach farmers without a smartphone','Farmers could apply by voice call in 12 languages, through village agents or at Common Service Centres. Enrolment in the Kisan Credit Card, crop insurance, PM-KISAN and e-NAM would happen with the loan.','With interest support, the farmer’s effective rate would be 4%.'],
 ['Map the risk across India','The live concept compares rainfall stress, irrigation, credit access and five other indicators for all 36 states and union territories. Choosing a state opens its credit profile.','The map combines official statistics with the model.'],
 ['Earn from lenders, not farmers','Banks and NBFCs would lend. KrishiSetu would originate, assess and monitor each loan for a fee of 1–1.5%, with further income from data services, insurance distribution and software for farmer groups.','The plan assumes a ₹75,000 average loan and ₹950–1,100 of revenue on each.'],
 ['Start small, then expand','Year 1 would pilot 10,000 loans in Vidarbha and Bundelkhand. Years 2–3 would cover six states and 500,000 farmers. Years 4–5 would reach more than 20 states.','The projected loan book is ₹75 crore in year 1 and ₹3,750 crore by year 3.'],
 ['Plan for what could go wrong','The largest risks are an inaccurate monsoon model and a jump in defaults during a drought year. Insurance, several weather sources and shared lending would limit both.','We graded our own plan A for technology, A− for regulation, B+ for timing and B for execution.']
 ],limit:'KrishiSetu is a concept. It does not lend money. Farmer-level results come from a simulated portfolio matched to official statistics, and the business figures are projections. A real pilot would have to show that the score predicts actual repayment.'}
})
Object.assign(look,{
 sharpstack:{open:'navy',story:'blue',probe:'gold',labels:lab('t0','')},
 krishisetu:{open:'leaf',story:'sun',probe:'green',labels:lab('t0','')}
})
Object.assign(probes,{
 sharpstack:['What did each version fix?','Version',0,2,2,1,v=>[
  ['GraphTrack','F1 of 49.32','The graph reads the whole track, but the tracker kept losing the bike. Even a perfect classifier could have reached only 63.2 on those broken tracks.'],
  ['TrackStack','F1 of 66.86','Following the bike together with its riders raised that ceiling to 76.8. A learned mix of 25 models judged each track.'],
  ['SharpStack','F1 of 68.75','A fine-tuned detector raised the ceiling to 78.9. With eleven models instead of 25, it gave the best test score of the three.']][v]],
 krishisetu:['What does a score mean?','KrishiSetu score',300,850,650,10,v=>{const d=defaultRate(v);return[String(v),(d<1?d.toFixed(1):Math.round(d))+'% chance of default',(d<1?'Fewer than 1 in 100 such loans':'About '+Math.round(d)+' in 100 such loans')+' would be expected to default. Every 50 points doubles the odds of repayment. The scale was fitted on simulated borrowers.']}]
})
const defaultRate=v=>100/(1+19*2**((v-650)/50))
Object.assign(probeNotes,{sharpstack:'<p class="small">One coin is one point of F1, a score that balances missed cases against false alarms.</p>'})
Object.assign(probeTags,{sharpstack:['GraphTrack','TrackStack','SharpStack'].map((t,i)=>lab('p'+i,t)).join(''),krishisetu:lab('p0','expected to default')})
Object.assign(appendices,{
 sharpstack:['How a node weighs its neighbours','αᵢⱼ = softmaxⱼ( qᵢ · (kⱼ + eᵢⱼ) / √d )','Node i sends a query q. Each neighbour j answers with a key k, adjusted by e, which records the type of link and the time between frames. The softmax turns those matches into weights that add up to one.','Take a frame with three visible riders in an eight-frame track. It hears from seven other frames and three riders, so ten weights share the total. If all ten matched equally well, each would count for 10%.'],
 krishisetu:['From a score to a chance of default','Odds of repayment = 19 × 2^((score − 650) / 50)','The odds compare loans that are repaid with loans that are not. The chance of default is 1 / (1 + odds).','At 650 the odds are 19 to 1, so the chance of default is 5%. At 700 they double to 38 to 1, or about 2.6%. At 600 they halve to 9.5 to 1, or about 9.5%.']
})
Object.assign(middles,{
 sharpstack:()=>sec('graph','night','420vh',pin(`<svg class="axis" id="links" aria-hidden="true"></svg><div class="side"><p class="sec">The method</p>${steps([
  ['Link the riders','Every rider connects to the frame it was seen in, and to the other riders in that frame.'],
  ['Link the frames','Every frame connects to every other frame, so a clear view can help a blocked one.'],
  ['Give one answer','The frames that say the most count the most. Together they give one score for the whole track.']],chapterAt)}<p class="small key"><b>The graph inside the first version, GraphTrack</b><br>Blue coins are frames. Gold coins are riders. The number of riders in each frame is an example.</p></div><div class="mark" id="g0">3+</div>`),'story'),
 krishisetu:()=>sec('year','sky','420vh',pin(`<div class="side">${steps([
  ['Pay out before sowing','Credit is approved in April and May, so the money is there when seed and fertiliser have to be bought.'],
  ['Watch the season','Rainfall and satellite readings follow the crop. A verified drought or flood would pause repayment for 90 days automatically.'],
  ['Collect after the sale','The loan falls due 14 days after the harvest is sold. A repaid loan would update the score and can raise the next limit.']],chapterAt)}<p class="small key"><b>One crop year</b><br>Four coins for each month, starting in April</p></div><div class="mark" id="y0"><b></b><span></span></div>${['Apr','Jul','Oct','Jan'].map((m,i)=>'<div class="mark month" id="m'+i+'">'+m+'</div>').join('')}`),'story')
})
