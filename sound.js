// Quiet coin sounds, made in the browser with no audio files. On by default, silent until the first click
// because browsers block sound before one. The header button mutes it, and the choice is remembered.
const Sound=(()=>{
 const KEY='ks-sound',NOTES=[0,2,4,7,9,12,14,16,19,21],up=n=>2**(NOTES[Math.max(0,Math.min(9,Math.round(n)||0))]/12)
 let ctx,out,noise,want=true,last={},log=[];try{const v=localStorage.getItem(KEY);want=v?v==='on':!REDUCE}catch{want=!REDUCE}
 function chain(c){const g=c.createGain(),l=c.createDynamicsCompressor();g.gain.value=.75;l.threshold.value=-24;l.ratio.value=6;g.connect(l);l.connect(c.destination);const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);let s=9;for(let i=0;i<d.length;i++){s=(s*48271)%2147483647;d[i]=s/1073741823-1}return{g,b}}
 function tone(c,o,t,f,vol,len,pan,type='sine',glide=1){const a=c.createOscillator(),g=c.createGain(),p=c.createStereoPanner();a.type=type;a.frequency.setValueAtTime(f,t);if(glide!==1)a.frequency.exponentialRampToValueAtTime(f*glide,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.00001,t+len);p.pan.value=pan;a.connect(g);g.connect(p);p.connect(o);a.start(t);a.stop(t+len+.02)}
 // n picks a note, v is strength from 0 to 1, pan runs from left to right.
 const kinds={
  clink(c,o,b,t,n,v,pan){const f=1250*up(n);tone(c,o,t,f,.05*v,.2,pan);tone(c,o,t,f*2.76,.022*v,.09,pan)},
  land(c,o,b,t,n,v,pan){const f=820*up(n);tone(c,o,t,f,.028*v,.09,pan);tone(c,o,t,f*2.4,.01*v,.05,pan)},
  thud(c,o,b,t,n,v,pan){tone(c,o,t,170,.075*v,.16,pan,'sine',.55)},
  bell(c,o,b,t,n,v,pan){const f=523*up(n);tone(c,o,t,f,.04*v,1.1,pan);tone(c,o,t,f*2,.013*v,.6,pan)},
  pluck(c,o,b,t,n,v,pan){tone(c,o,t,262*2**(n/12),.05*v,.3,pan,'triangle')},
  air(c,o,b,t){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(900,t+.4);f.frequency.exponentialRampToValueAtTime(240,t+.9);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.022,t+.35);g.gain.linearRampToValueAtTime(0,t+.9);s.connect(f);f.connect(g);g.connect(o);s.start(t);s.stop(t+.92)}}
 const gap={clink:.05,land:.045,thud:.07,bell:.09,pluck:.05,air:.5},audible=()=>want&&ctx?.state==='running'
 function play(kind,n=0,v=1,pan=0){const t=CAP?Stage.E.time:ctx?.currentTime;if(!CAP&&(!audible()||document.hidden))return;if(t-(last[kind]??-9)<gap[kind])return;last[kind]=t;if(CAP)log.push([t,kind,n,v,pan]);else try{kinds[kind](ctx,out.g,out.b,t+.003,n,v,Math.max(-1,Math.min(1,pan)))}catch{}}
 // Calls fn when a counted value changes. A menu jump that skips many steps makes one sound, not dozens.
 const was={};function change(key,v,fn){const p=was[key];was[key]=v;if(p!==undefined&&p!==v)fn(v>p,v)}
 let btn;function show(){if(!btn)return;const on=audible(),label=on?'Mute sound':'Turn sound on';btn.classList.toggle('on',on);btn.setAttribute('aria-label',label);btn.title=label}
 function save(){try{localStorage.setItem(KEY,want?'on':'off')}catch{}}
 function prepare(){if(ctx||!want)return;ctx=new(window.AudioContext||window.webkitAudioContext)();out=chain(ctx);ctx.onstatechange=show}
 function wake(){if(!want)return;prepare();if(ctx.state!=='running')ctx.resume().then(show,()=>{});show()}
 function mount(b){btn=b;b.onclick=()=>{if(audible()){want=false;save();ctx.suspend().then(show)}else{want=true;save();wake();setTimeout(()=>play('bell',4,.8),120)}show()};show();if(!CAP)setTimeout(prepare,900) // Getting ready early keeps the first touch smooth. It stays silent until then.
  for(const k of['pointerdown','pointerup','touchend','keydown'])addEventListener(k,e=>{if(ctx?.state!=='running'&&!b.contains(e.target))wake()},{passive:true})
  document.addEventListener('visibilitychange',()=>{if(ctx&&want)document.hidden?ctx.suspend():ctx.resume()})}
 async function render(sec){const c=new OfflineAudioContext(2,Math.ceil(sec*44100),44100),o=chain(c);log.forEach(([t,k,...a])=>t<sec-1.2&&kinds[k](c,o.g,o.b,t+.003,...a));return c.startRendering()}
 return{play,change,mount,render,log,get state(){return{want,ctx:ctx?.state||'none',audible:!!audible()}},get _ctx(){return ctx},get _out(){return out}}
})()
