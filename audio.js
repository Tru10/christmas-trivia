// Synthesized music + sound effects (Web Audio). Music: "Deck the Halls" (traditional, public domain).
window.AU=(()=>{let ctx=null,master,mus,fx,on=true,timer=null;
try{on=localStorage.getItem('xt.sound')!=='off'}catch(e){}
const init=()=>{try{if(ctx){if(ctx.state==='suspended')ctx.resume().then(()=>{if(want&&!timer)play(want)}).catch(()=>{});return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C();
  master=ctx.createGain();master.gain.value=on?.9:0;master.connect(ctx.destination);mus=ctx.createGain();mus.gain.value=.2;mus.connect(master);fx=ctx.createGain();fx.gain.value=.55;fx.connect(master);if(ctx.state==='suspended')ctx.resume().then(()=>{if(want&&!timer)play(want)}).catch(()=>{})}catch(e){ctx=null}};
const hz=n=>440*Math.pow(2,(n-69)/12);
function bell(t,m,d,out,v=1){const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),g2=ctx.createGain();o.frequency.value=hz(m);o2.frequency.value=hz(m)*3.01;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5*v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);g2.gain.setValueAtTime(.12*v,t);g2.gain.exponentialRampToValueAtTime(.001,t+d*.4);
  o.connect(g);o2.connect(g2);g.connect(out);g2.connect(out);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05)}
function tone(t,m,d,out,type='triangle',v=.3){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=hz(m);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)}
let nb=null;function noise(t,d,out,v=.2,hp=6000,sweep){if(!nb){nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=nb;f.type=sweep?'bandpass':'highpass';f.frequency.setValueAtTime(hp,t);if(sweep)f.frequency.exponentialRampToValueAtTime(sweep,t+d);
  g.gain.setValueAtTime(sweep?0.001:v,t);if(sweep){g.gain.exponentialRampToValueAtTime(v,t+d*.5)}g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(out);s.start(t);s.stop(t+d)}
// Songs: [midi, beats] melodies + bass roots per bar
function build(mel,bars){const EV=[];let b=0;mel.forEach(([m,d])=>{EV.push([b,'m',m,d]);b+=d});const LEN=b;
  for(let i=0;i<LEN;i++){EV.push([i,'j']);EV.push([i+.5,'j2']);if(i%2===0)EV.push([i,'b',bars[Math.floor(i/4)%bars.length]])}EV.sort((x,y)=>x[0]-y[0]);return{EV,LEN}}
// Deck the Halls (traditional) — question music
const L12=[[74,1.5],[72,.5],[71,1],[69,1],[67,1],[69,1],[71,1],[67,1],[69,.5],[71,.5],[72,.5],[69,.5],[71,1.5],[69,.5],[67,1],[66,1],[67,2]];
const L3=[[69,1.5],[71,.5],[72,1],[69,1],[71,1.5],[72,.5],[74,1],[69,1],[71,.5],[73,.5],[74,1],[76,.5],[78,.5],[79,1],[78,1],[76,1],[74,2]];
// Jingle Bells (James Lord Pierpont, 1857) — lobby music
const JA=[[71,1],[71,1],[71,2],[71,1],[71,1],[71,2],[71,1],[74,1],[67,1.5],[69,.5],[71,4],[72,1],[72,1],[72,1.5],[72,.5],[72,1],[71,1],[71,1],[71,.5],[71,.5]];
const JB1=[[71,1],[69,1],[69,1],[71,1],[69,2],[74,2]],JB2=[[74,1],[74,1],[72,1],[69,1],[67,4]];
const SONGS={q:{...build([...L12,...L12,...L3,...L12],[43,43,43,50]),bpm:138,vol:.2,jing:false},
  lobby:{...build([...JA,...JB1,...JA,...JB2],[43,43,43,43,48,43,50,50,43,43,43,43,48,43,50,43]),bpm:150,vol:.17,jing:true}};
let ptr=0,loop0=0,cur=null,want=null;
function play(name){if(!ctx||!on)return;if(timer&&cur===name)return;stopNow();const sg=SONGS[name];cur=name;const BEAT=60/sg.bpm;
  loop0=ctx.currentTime+.15;ptr=0;mus.gain.cancelScheduledValues(ctx.currentTime);mus.gain.setValueAtTime(sg.vol,ctx.currentTime);
  timer=setInterval(()=>{const until=ctx.currentTime+.3;while(true){const e=sg.EV[ptr],t=loop0+e[0]*BEAT;if(t>until)break;
    if(e[1]==='m')bell(t,e[2]+12,Math.max(.35,e[3]*BEAT*1.6),mus,.9);else if(e[1]==='j')noise(t,.12,mus,.06,7000);else if(e[1]==='j2'){if(sg.jing)noise(t,.08,mus,.035,8000)}else tone(t,e[2],BEAT*1.8,mus,'triangle',.25);
    ptr++;if(ptr>=sg.EV.length){ptr=0;loop0+=sg.LEN*BEAT}}},50)}
function stopNow(){clearInterval(timer);timer=null;cur=null}
function stop(){stopNow();if(ctx)mus.gain.setTargetAtTime(0,ctx.currentTime,.08)}
const S={lead:t=>{[72,76,79,84,88,91].forEach((m,i)=>bell(t+i*.06,m,1,fx,.55));[79,84,88].forEach(m=>tone(t+.42,m,1.4,fx,'sawtooth',.07));for(let i=0;i<14;i++)noise(t+.4+i*.07,.09,fx,.11,8000)},
  join:t=>{for(let i=0;i<7;i++)noise(t+i*.045,.07,fx,.14,7000);bell(t+.05,84,.5,fx,.6);bell(t+.17,91,.9,fx,.6)},
  start:t=>[79,83,86,91].forEach((m,i)=>bell(t+i*.07,m,.9,fx,.7)),
  blip:t=>bell(t,88,.25,fx,.45),
  tick:t=>{tone(t,96,.05,fx,'square',.12);noise(t,.04,fx,.15,3000)},
  reveal:t=>{tone(t,64,.6,fx,'triangle',.25);[84,88,91,96].forEach((m,i)=>bell(t+.12+i*.06,m,1.2,fx,.6))},
  count:t=>[72,76,79,84,88].forEach((m,i)=>bell(t+i*.09,m,.4,fx,.5)),
  whoosh:t=>noise(t,.7,fx,.35,400,4000),
  fanfare:t=>{[67,71,74].forEach((m,i)=>tone(t+i*.14,m,.3,fx,'sawtooth',.12));[79,83,86].forEach(m=>{tone(t+.45,m,1.6,fx,'sawtooth',.08);bell(t+.45,m+12,1.6,fx,.5)});for(let i=0;i<10;i++)noise(t+.45+i*.11,.1,fx,.12,7000)}};
return{init,music(x){if(!x){want=null;stop();return}want=x===true?'q':x;init();if(ctx&&ctx.state==='running')play(want)},running:()=>!!ctx&&ctx.state==='running',current:()=>cur||want,sfx(n){init();if(!ctx||!on||!S[n])return;try{S[n](ctx.currentTime+.02)}catch(e){}},
  get on(){return on},toggle(){on=!on;try{localStorage.setItem('xt.sound',on?'on':'off')}catch(e){}init();if(ctx)master.gain.setTargetAtTime(on?.9:0,ctx.currentTime,.05);if(!on)stop();else if(want&&ctx&&ctx.state==='running')play(want);return on},playing:()=>!!timer}})();
