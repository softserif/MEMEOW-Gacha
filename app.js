"use strict";
const $=id=>document.getElementById(id);
const rarityRates=[["Common",48],["Rare",32],["Epic",15],["Legendary",5]], stateKey="memeow-capsule-club-v1";
const capsulePalettes=["#e7b658","#82bdab","#e9a6aa","#91bedc"];
const motionPreference=matchMedia("(prefers-reduced-motion: reduce)");let reduceMotion=motionPreference.matches;motionPreference.addEventListener("change",e=>{reduceMotion=e.matches});
let machineState="loading",drawTrigger=null;
let cats=[],state={found:{},draws:0,pending:[],recent:[]},activeFilter="all",activeSeries="all",busy=true,revealQueue=[],revealIndex=0,revealPhase="idle",openingTimer=null,currentNew=false,batchNew=[],modalStack=[];
try{const old=JSON.parse(localStorage.getItem(stateKey)||"null");if(old&&old.found&&typeof old.found==="object"&&Number.isFinite(old.draws))state=old}catch{}
if(!Array.isArray(state.pending))state.pending=[];
if(!Array.isArray(state.recent))state.recent=Object.keys(state.found).reverse();
function save(){try{localStorage.setItem(stateKey,JSON.stringify(state))}catch{}}
function rarityClass(r){return r.toLowerCase()}
function foundCount(){return cats.filter(c=>state.found[c.id]>0).length}
function showToast(message){const t=$("toast");t.textContent=message;$("notification-status").textContent=message;t.classList.remove("hidden");clearTimeout(showToast.t);showToast.t=setTimeout(()=>t.classList.add("hidden"),3200)}
function updateStats(){
 const n=foundCount(),total=cats.length||60,p=Math.round(n/total*100);
 $("unique-count").textContent=String(n);$("mobile-count").textContent=n+" / "+total;
 $("progress-bar").style.width=p+"%";$("album-progress-track").setAttribute("aria-valuenow",n);
 $("progress-label").textContent=p+"%";
 $("draw-count").textContent=state.draws+" "+(state.draws===1?"draw":"draws");
 $("collection-summary").textContent=n===total?"Collection complete":(total-n)+" cats to discover";
}
function sticker(c,interactive=true,preview=false){
 const count=c?state.found[c.id]||0:0,slot=document.createElement(count&&interactive?"button":"div");
 slot.className="cat-slot "+(count?"found":"locked");
 if(count){
  if(interactive)slot.type="button";
  slot.dataset.id=c.id;slot.dataset.rarity=rarityClass(c.rarity);
  slot.setAttribute("aria-label",c.name+", "+c.rarity+", "+count+" collected");slot.title=c.name+" · "+c.rarity+" · "+count+" collected";
  const art=document.createElement("span");art.className="sticker-art";const img=document.createElement("img");img.src=c.file;img.alt="";img.decoding="async";if(interactive)img.loading="lazy";art.append(img);
  if(count>1){const x=document.createElement("span");x.className="slot-count";x.textContent="×"+count;art.append(x)}
  const cap=document.createElement("span");cap.className="sticker-caption";const name=document.createElement("strong");name.textContent=c.name;const rarity=document.createElement("span");rarity.className="sticker-rarity";rarity.textContent=c.rarity;cap.append(name,rarity);slot.append(art,cap);
  if(interactive)slot.addEventListener("click",()=>openDetail(c));
 }else{
  const number=c?cats.indexOf(c)+1:null;slot.setAttribute("aria-label",number?"Undiscovered collectible "+number:"Undiscovered sticker");
  const q=document.createElement("span");q.className="question";q.setAttribute("aria-hidden","true");q.textContent="?";const label=document.createElement("span");label.className="locked-label";label.setAttribute("aria-hidden","true");label.textContent=number?"No. "+String(number).padStart(2,"0"):"Mystery";slot.append(q,label);
 }
 return slot;
}
function collectionCard(c){
 const slot=sticker(c);
 if(state.found[c.id]){
  const rarity=document.createElement("span");rarity.className="slot-rarity "+rarityClass(c.rarity);rarity.setAttribute("aria-hidden","true");slot.append(rarity);
 }
 return slot;
}
function clearFilters(){activeSeries="all";$("category-filter").value="all";setFilter("all");document.querySelector('.tab[data-filter="all"]').focus()}
function renderCollection(){
 if(!cats.length)return;
 const grid=$("collection-grid"),scroll=grid.scrollTop,focused=document.activeElement?.closest?.(".cat-slot")?.dataset.id;grid.replaceChildren();
 const list=cats.filter(c=>(activeSeries==="all"||c.category===activeSeries)&&(activeFilter==="all"||(activeFilter==="found"?!!state.found[c.id]:!state.found[c.id])));
 const filtered=activeFilter!=="all"||activeSeries!=="all";
 $("collection-summary").textContent=filtered?list.length+" "+(list.length===1?"cat":"cats")+" shown":foundCount()===cats.length?"Collection complete":(cats.length-foundCount())+" cats to discover";
 if(!list.length){
  const empty=document.createElement("div");empty.className="empty-state";const title=document.createElement("strong"),message=document.createElement("span"),b=document.createElement("button");
  const newCollector=activeFilter==="found"&&foundCount()===0;
  title.textContent=newCollector?"No stickers yet":"No matching cats";
  message.textContent=newCollector?"Turn the machine knob to discover your first cat.":"Choose another series or clear your filters.";
  b.type="button";b.className="empty-recovery";b.textContent=newCollector?"Back to the machine":"Clear filters";
  b.addEventListener("click",()=>{if(newCollector){if(mobileLayout.matches)closeModal($("album-modal"));$("machine-knob").focus()}else clearFilters()});
  empty.append(title,message,b);grid.append(empty);
 }else for(const c of list)grid.append(collectionCard(c));
 grid.scrollTop=scroll;
 if(focused&&document.activeElement===document.body){const target=[...grid.children].find(c=>c.dataset.id===focused);target?.focus({preventScroll:true})}
}
function setFilter(f){activeFilter=f;document.querySelectorAll(".tab").forEach(b=>{const is=b.dataset.filter===f;b.classList.toggle("active",is);b.setAttribute("aria-pressed",String(is))});renderCollection();$("collection-grid").scrollTop=0}
function weightedPick(){let r=Math.random()*100,chosen="Legendary";for(const [rarity,chance] of rarityRates){r-=chance;if(r<0){chosen=rarity;break}}const pool=cats.filter(c=>c.rarity===chosen);return pool[Math.floor(Math.random()*pool.length)]}
function updateAll(){updateStats();renderCollection();syncControls()}
function syncControls(){
 const pending=state.pending.length,knob=$("machine-knob"),five=$("pull-five"),hint=$("machine-hint");
 $("pull-one").disabled=busy;five.disabled=busy;knob.disabled=busy;
 $("reset").disabled=busy||!state.draws;
 $("machine").setAttribute("aria-busy",String(busy));$("collection-grid").setAttribute("aria-busy",String(machineState==="loading"));
 $("pull-one").querySelector("span:first-child").textContent=pending?"Resume":"Draw 1";
 five.querySelector("span:first-child").textContent=machineState==="dispensing"?"Drawing…":pending&&!busy?"Open "+pending:"Draw 5";
 five.setAttribute("aria-label",pending&&!busy?"Open "+pending+" sealed capsule"+(pending===1?"":"s"):"Draw five capsules");
 knob.setAttribute("aria-label",pending?"Resume opening sealed capsules":"Turn the machine knob and draw one capsule");
 knob.title=pending?"Open your sealed capsules":"Click or drag to turn the knob";
 const key=machineState+(busy?"-busy":"-ready")+"-"+pending;
 if(hint.dataset.state!==key){
  hint.dataset.state=key;
  if(machineState==="loading")hint.textContent="Getting the machine ready…";
  else if(machineState==="error")hint.textContent="The machine couldn’t load. Use Retry in Meowdex.";
  else if(machineState==="dispensing")hint.textContent="Dispensing "+pending+" capsule"+(pending===1?"":"s")+"…";
  else if(pending)hint.textContent=pending+" sealed capsule"+(pending===1?" is":"s are")+" ready. Turn the knob or tap Open "+pending+".";
  else{hint.replaceChildren(document.createTextNode("Click or drag the knob to collect all "+(cats.length||60)+" internet cats. "));const strong=document.createElement("strong");strong.textContent="Always free.";hint.append(strong)}
 }
}
function setBusy(v){busy=v;syncControls()}
function focusable(el){return !!el?.isConnected&&!el.disabled&&!el.closest("[inert],.hidden")&&el.getClientRects().length>0}
function openModal(el,returnTo){
 if(modalStack.some(x=>x.el===el))return;
 const previous=returnTo||document.activeElement,top=modalStack.at(-1)?.el,previousId=previous?.closest?.(".cat-slot")?.dataset.id;
 if(top){top.inert=true;top.setAttribute("aria-hidden","true")}
 modalStack.push({el,previous,previousId});$("game").inert=true;el.classList.remove("hidden");el.inert=false;el.removeAttribute("aria-hidden");document.body.style.overflow="hidden";
 const panel=el.querySelector(".modal-card");if(panel)panel.scrollTop=0;
 el.querySelector(".close-btn")?.focus({preventScroll:true});
}
function closeModal(el){
 const top=modalStack.at(-1);if(!top||top.el!==el)return;modalStack.pop();el.classList.add("hidden");if(el.id==="album-modal")layoutCollection();
 const next=modalStack.at(-1)?.el;if(next){next.inert=false;next.removeAttribute("aria-hidden")}else{$("game").inert=false;document.body.style.overflow=""}
 let target=top.previous;
 if(!focusable(target)&&top.previousId)target=[...(next||$("collection-grid")).querySelectorAll(".cat-slot[data-id]")].find(x=>x.dataset.id===top.previousId&&focusable(x));
 if(!focusable(target))target=next?.querySelector(".close-btn")|| (el.id==="album-modal"&&mobileLayout.matches?$("mobile-toggle"):$("machine-knob"));
 if(!focusable(target))target=$("mobile-toggle");
 if(focusable(target))target.focus();
}
const mobileLayout=matchMedia("(max-width: 760px), (max-height: 540px) and (max-width: 1000px)");
function layoutCollection(){
 const panel=$("collection"),album=$("album-modal");
 if(!album.classList.contains("hidden"))return;
 const home=mobileLayout.matches?album:$("collection-dock");
 if(panel.parentElement!==home)home.append(panel);
}
mobileLayout.addEventListener("change",()=>{layoutCollection();if(cats.length)renderCollection()});
function openAlbum(){layoutCollection();if(!mobileLayout.matches)return;openModal($("album-modal"))}
// Each turn advances the mechanical ratchet, releases one capsule, and then comes to rest.
function runMechanicalDraw(batch,startAngle,finish){
 const machine=$("machine-art");
 if(reduceMotion){machine.style.setProperty("--knob-angle","0deg");setTimeout(finish,20);return}
 const cycles=batch.map((p,i)=>{
  const last=i===batch.length-1,rapid=batch.length>1&&!last;
  return {tone:p.tone,angle:i===0?startAngle:0,turn:rapid?455:960,dropDelay:rapid?335:715,drop:rapid?365:785,hold:rapid?35:190,last};
 });
 machine.classList.add("dispensing");
 function cycle(i){
  const c=cycles[i],start=c.angle,end=start<0?-360:360,travel=end-start;
  machine.classList.remove("turn-cycle","batch-intermediate");machine.style.setProperty("--capsule-tone",c.tone);machine.style.setProperty("--knob-angle",start+"deg");
  const steps={pre:start-Math.sign(travel)*Math.min(3,Math.abs(travel)*.025),a:start+travel*.19,b:start+travel*.42,c:start+travel*.65,d:start+travel*.88,over:end+Math.sign(travel)*3,end};
  for(const [key,deg] of Object.entries(steps))machine.style.setProperty("--ratchet-"+key,deg+"deg");
  machine.style.setProperty("--turn-ms",c.turn+"ms");machine.style.setProperty("--drop-delay",c.dropDelay+"ms");machine.style.setProperty("--drop-ms",c.drop+"ms");
  if(!c.last)machine.classList.add("batch-intermediate");
  void machine.offsetWidth;machine.classList.add("turn-cycle");playMachineSound(c);
  setTimeout(()=>{machine.classList.remove("turn-cycle","batch-intermediate");if(i+1<cycles.length)cycle(i+1);else{machine.classList.remove("dispensing");machine.style.setProperty("--knob-angle","0deg");finish()}},Math.max(c.turn,c.dropDelay+c.drop)+c.hold);
 }
 cycle(0);
}
function draw(count,angle=0){
 if(busy||!cats.length||modalStack.length)return;drawTrigger=count===5?$("pull-five"):$("machine-knob");if(state.pending.length){startOpening();return}machineState="dispensing";setBusy(true);
 for(let i=0;i<count;i++){const cat=weightedPick(),tone=capsulePalettes[Math.floor(Math.random()*capsulePalettes.length)];state.pending.push({id:cat.id,tone});state.draws++}
 save();updateStats();syncControls();const machine=$("machine-art");machine.style.setProperty("--knob-angle",angle+"deg");
 machine.classList.remove("turning","returning");runMechanicalDraw(state.pending.slice(),angle,()=>{machineState="ready";setBusy(false);if(!modalStack.length)startOpening();else showToast("Your capsules are ready to open when you return to the machine.")});
}
function startOpening(){clearTimeout(showToast.t);$("toast").classList.add("hidden");$("notification-status").textContent="";revealQueue=state.pending.map(p=>({cat:cats.find(c=>c.id===p.id),tone:p.tone})).filter(p=>p.cat);if(!revealQueue.length)return;revealIndex=0;batchNew=[];showReveal();openModal($("reveal-modal"),drawTrigger);$("reveal-next").focus()}
function showReveal(){
 clearTimeout(openingTimer);$("reveal-card").scrollTop=0;revealPhase="sealed";currentNew=false;const {cat:c,tone}=revealQueue[revealIndex],stage=$("capsule-stage");
 $("batch-grid").classList.add("hidden");stage.classList.remove("hidden");stage.className="capsule-opening-stage";void stage.offsetWidth;stage.style.setProperty("--capsule-tone",tone||capsulePalettes[0]);stage.classList.add("sealed");$("reveal-card").dataset.rarity="sealed";
 $("reveal-progress").textContent=revealQueue.length>1?"CAPSULE "+(revealIndex+1)+" / "+revealQueue.length:"MYSTERY CAPSULE";$("reveal-image").src=c.file;$("reveal-image").alt="";$("reveal-image-frame").setAttribute("aria-hidden","true");$("reveal-badge").className="rarity-pill hidden";$("reveal-badge").textContent="";
 $("reveal-title").textContent="Ready to open?";$("reveal-message").textContent="Tap the capsule to discover your cat.";$("reveal-source").classList.add("hidden");$("reveal-source").removeAttribute("href");$("reveal-next").disabled=false;$("reveal-next").textContent="Open capsule";$("reveal-finish").classList.remove("hidden");$("capsule-button").disabled=false;$("reveal-close").disabled=false;
 $("reveal-all").disabled=false;$("reveal-all").classList.toggle("hidden",state.pending.length<2);$("reveal-all").textContent="Open all "+state.pending.length+" capsules";
}
function commitFound(c){const isNew=!state.found[c.id];state.found[c.id]=(state.found[c.id]||0)+1;if(isNew)state.recent=[c.id,...state.recent.filter(id=>id!==c.id)].slice(0,60);return isNew}
function openCapsule(){
 if(revealPhase!=="sealed"||!revealQueue[revealIndex])return;revealPhase="opening";const {cat:c}=revealQueue[revealIndex],stage=$("capsule-stage"),rarity=rarityClass(c.rarity);
 $("capsule-button").disabled=true;$("reveal-next").disabled=true;$("reveal-next").textContent="Opening…";$("reveal-all").classList.add("hidden");$("reveal-title").textContent="Here it comes!";$("reveal-message").textContent=" ";$("reveal-image").alt=c.name;$("reveal-image-frame").setAttribute("aria-hidden","false");
 $("reveal-card").dataset.rarity=rarity;buildParticles(rarity);stage.classList.remove("sealed");stage.classList.add("opening",rarity+"-stage");playCapsulePop(rarity==="legendary");
 openingTimer=setTimeout(()=>{
  if(revealPhase!=="opening"||!state.pending.length)return;
  currentNew=commitFound(c);state.pending.shift();save();updateAll();revealPhase="opened";stage.classList.remove("opening");stage.classList.add("opened");
  $("reveal-progress").textContent=revealQueue.length>1?"CAPSULE "+(revealIndex+1)+" / "+revealQueue.length:currentNew?"NEW STICKER!":"CAPSULE OPENED!";
  const badge=$("reveal-badge");badge.className="rarity-pill "+rarity;badge.textContent=(rarity==="legendary"?"✦ ":"")+c.rarity;
  $("reveal-title").textContent=c.name;$("reveal-message").textContent=currentNew?"New discovery! Your Meowdex just got cuter.":"You already have this cat! "+state.found[c.id]+" copies collected.";
  const source=$("reveal-source");source.href=c.source;source.classList.toggle("hidden",!c.source);const next=$("reveal-next");next.disabled=false;next.textContent=state.pending.length?"Next capsule":currentNew?"Stick in album":"Back to machine";
  $("reveal-all").classList.toggle("hidden",state.pending.length<2);$("reveal-all").textContent="Open all "+state.pending.length+" remaining";$("reveal-finish").classList.toggle("hidden",!state.pending.length);$("reveal-title").focus()
 },reduceMotion?20:1080)
}
function buildParticles(rarity){const host=$("capsule-confetti");host.replaceChildren();const palettes={common:["#93b49b","#edc76d"],rare:["#82b5ea","#f8faff","#6f94b9"],epic:["#da9ce4","#f2bcad","#a18bda"],legendary:["#d99b37","#ffe79d","#fffaf0"]};const total={common:8,rare:15,epic:20,legendary:28}[rarity]||8;for(let i=0;i<total;i++){const p=document.createElement("i"),angle=i*Math.PI*2/total;p.style.setProperty("--dx",Math.cos(angle)*(95+i%3*20)+"px");p.style.setProperty("--dy",Math.sin(angle)*(87+i%4*12)+"px");p.style.setProperty("--spin",(i*57)+"deg");p.style.setProperty("--particle",palettes[rarity][i%palettes[rarity].length]);p.style.setProperty("--delay",(i%3)*.035+"s");host.append(p)}}
function flySticker(c,origin,done){
 const target=[...$("collection-grid").children].find(el=>el.dataset.id===c.id);
 const grid=$("collection-grid").getBoundingClientRect(),box=target?.getBoundingClientRect();
 const targetVisible=box&&box.width>0&&box.top>=grid.top&&box.bottom<=grid.bottom;
 const dest=mobileLayout.matches?$("mobile-toggle"):targetVisible?target:$("unique-count");
 if(reduceMotion||!origin||!origin.getClientRects().length||!dest.getClientRects().length||!Element.prototype.animate){done();return}
 revealPhase="traveling";for(const id of ["reveal-next","reveal-all","reveal-finish","reveal-close"])$(id).disabled=true;
 const a=origin.getBoundingClientRect(),b=dest.getBoundingClientRect(),img=document.createElement("img");img.src=c.file;img.alt="";img.className="flying-sticker";img.style.cssText="left:"+a.left+"px;top:"+a.top+"px;width:"+a.width+"px;height:"+a.height+"px";document.body.append(img);
 const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2,scale=Math.max(.13,Math.min(b.width/a.width,b.height/a.height)*.9);
 const anim=img.animate([{transform:"translate(0,0) scale(1) rotate(0)"},{transform:"translate("+dx*.42+"px,"+(dy*.3-38)+"px) scale(.69) rotate(-10deg)",offset:.46},{transform:"translate("+dx+"px,"+dy+"px) scale("+scale+") rotate(4deg)",opacity:.8}],{duration:540,easing:"cubic-bezier(.2,.7,.3,1)",fill:"forwards"});
 const complete=()=>{img.remove();dest.classList.remove("sticker-arrived");void dest.offsetWidth;dest.classList.add("sticker-arrived");for(const id of ["reveal-next","reveal-all","reveal-finish","reveal-close"])$(id).disabled=false;done()};anim.finished.then(complete,complete);
}
function advanceReveal(){
 if(revealPhase==="sealed"){openCapsule();return}
 if(revealPhase==="batch"){const first=[...batchNew].reverse().find(x=>x.isNew);const origin=first?[...$("batch-grid").children].find(el=>el.dataset.id===first.cat.id):null;if(first)flySticker(first.cat,origin,()=>finishReveal(true));else finishReveal(true);return}
 if(revealPhase!=="opened")return;
 const next=()=>{if(state.pending.length){revealIndex++;showReveal();$("reveal-next").focus()}else finishReveal(true)};
 if(currentNew)flySticker(revealQueue[revealIndex].cat,$("reveal-image-frame"),next);else next()
}
function openRemaining(){
 if(!["sealed","opened"].includes(revealPhase)||state.pending.length<2)return;
 const host=$("batch-grid");host.replaceChildren();batchNew=[];
 for(const p of state.pending){const cat=cats.find(c=>c.id===p.id);if(cat)batchNew.push({cat,isNew:commitFound(cat)})}
 state.pending=[];save();updateAll();
 for(let i=0;i<batchNew.length;i++){const {cat,isNew}=batchNew[i],card=sticker(cat,false,true);card.style.setProperty("--delay",i*.065+"s");if(isNew){const chip=document.createElement("span");chip.className="new-chip";chip.textContent="NEW";card.querySelector(".sticker-art").append(chip)}host.append(card)}
 revealPhase="batch";$("capsule-stage").classList.add("hidden");host.classList.remove("hidden");$("reveal-card").dataset.rarity="sealed";$("reveal-progress").textContent="CAPSULE HAUL";$("reveal-badge").className="rarity-pill hidden";$("reveal-title").textContent=batchNew.length+" cats, unboxed!";const n=batchNew.filter(x=>x.isNew).length;$("reveal-message").textContent=n?n+" new sticker"+(n===1?"":"s")+" added to your Meowdex.":"All duplicates — your next discovery awaits!";$("reveal-source").classList.add("hidden");$("reveal-all").classList.add("hidden");$("reveal-finish").classList.add("hidden");$("reveal-next").textContent="Stick in album";$("reveal-next").disabled=false;playCapsulePop(batchNew.some(x=>x.cat.rarity==="Legendary"));$("reveal-next").focus()
}
function finishReveal(force=false){if(revealPhase==="traveling"&&!force)return;clearTimeout(openingTimer);revealPhase="idle";closeModal($("reveal-modal"));revealQueue=[];syncControls();if(state.pending.length)showToast(state.pending.length+" sealed capsule"+(state.pending.length===1?" is":"s are")+" waiting.")}
// Short, non-musical mechanical clicks and plastic pop sounds; never auto-play.
let soundOn=true,audioContext=null;
try{soundOn=localStorage.getItem("memeow-sound")!=="off"}catch{}
function syncSound(){const b=$("sound-toggle");b.setAttribute("aria-pressed",String(soundOn));b.setAttribute("aria-label",soundOn?"Sound effects on":"Sound effects off");b.title=soundOn?"Sound effects on":"Sound effects off"}
function audioReady(){
 if(!soundOn)return null;
 try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return null;audioContext||=new Audio();if(audioContext.state==="suspended")audioContext.resume().catch(()=>{});return audioContext}catch{return null}
}
function shortNoise(ctx,at,duration,frequency,volume,type="bandpass"){
 const length=Math.max(1,Math.floor(ctx.sampleRate*duration)),buffer=ctx.createBuffer(1,length,ctx.sampleRate),data=buffer.getChannelData(0);
 for(let i=0;i<length;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/length,1.8);
 const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
 src.buffer=buffer;filter.type=type;filter.frequency.value=frequency;filter.Q.value=.8;gain.gain.setValueAtTime(volume,at);gain.gain.exponentialRampToValueAtTime(.001,at+duration);
 src.connect(filter).connect(gain).connect(ctx.destination);src.start(at);src.stop(at+duration);
}
function thunk(ctx,at,volume){
 const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine";osc.frequency.setValueAtTime(115,at);osc.frequency.exponentialRampToValueAtTime(45,at+.1);
 gain.gain.setValueAtTime(.001,at);gain.gain.exponentialRampToValueAtTime(volume,at+.009);gain.gain.exponentialRampToValueAtTime(.001,at+.11);
 osc.connect(gain).connect(ctx.destination);osc.start(at);osc.stop(at+.12);
}
function playMachineSound(cycle){
 const ctx=audioReady();if(!ctx)return;const base=ctx.currentTime+.018,turn=cycle.turn/1000,drop=cycle.dropDelay/1000,duration=cycle.drop/1000;
 // Short, dry metal pawl clicks, a latch release, then a plastic-on-metal bounce.
 for(const [i,phase] of [.13,.34,.55,.76,.9].entries()){
  shortNoise(ctx,base+turn*phase,.03,2200+i*160,.042+i*.004);
  shortNoise(ctx,base+turn*phase+.003,.022,650+i*80,.028,"bandpass");
 }
 shortNoise(ctx,base+turn*.88,.055,1150,.062);
 shortNoise(ctx,base+drop+.015,.11,950,.065,"lowpass");
 thunk(ctx,base+drop+duration*.55,.10);
 shortNoise(ctx,base+drop+duration*.67,.035,2700,.038);
 thunk(ctx,base+drop+duration*.81,.043);
}
function playCapsulePop(rare){
 const ctx=audioReady();if(!ctx)return;const base=ctx.currentTime+.02;
 shortNoise(ctx,base,.07,2400,.08);shortNoise(ctx,base+.17,.12,3200,.115);thunk(ctx,base+.17,.13);
 shortNoise(ctx,base+.46,.15,rare?6000:4200,.055,"highpass");
}
function openDetail(c){
 if(!state.found[c.id])return;
 $("detail-image").src=c.file;$("detail-image").alt=c.name;
 const badge=$("detail-rarity");badge.className="rarity-pill "+rarityClass(c.rarity);badge.textContent=c.rarity;
 $("detail-title").textContent=c.name;$("detail-caption").textContent=c.category+" • "+state.found[c.id]+" collected";
 $("detail-source").href=c.source;$("detail-source").classList.toggle("hidden",!c.source);$("detail-download").href=c.file;$("detail-download").download=c.file.split("/").pop();
 openModal($("detail-modal"));
}
async function init(){
 machineState="loading";setBusy(true);
 const grid=$("collection-grid");grid.innerHTML='<div class="empty-state collection-loading" role="status"><strong>Loading Meowdex…</strong><span>Getting your collection ready.</span></div>';
 try{
  const response=await fetch("assets/cats.json");if(!response.ok)throw Error("Data unavailable");const loaded=await response.json();if(!Array.isArray(loaded)||!loaded.length)throw Error("Collection unavailable");cats=loaded;
  $("category-filter").replaceChildren(new Option("All series","all"));for(const group of [...new Set(cats.map(c=>c.category))])$("category-filter").append(new Option(group,group));
  state.pending=state.pending.filter(p=>cats.some(c=>c.id===p.id));save();machineState="ready";updateAll();setBusy(false);
 }catch(err){
  machineState="error";setBusy(true);const empty=document.createElement("div");empty.className="empty-state";const title=document.createElement("strong"),msg=document.createElement("span"),retry=document.createElement("button");
  title.textContent="Couldn’t load the cats";msg.textContent="Your saved collection is safe. Check your connection and try again.";retry.type="button";retry.className="empty-recovery";retry.textContent="Retry";retry.addEventListener("click",init);
  empty.append(title,msg,retry);grid.replaceChildren(empty);showToast("Could not load the cats. Try again.");console.error(err);
 }
}
layoutCollection();setBusy(true);init();
$("pull-one").addEventListener("click",()=>draw(1));$("pull-five").addEventListener("click",()=>draw(5));
const knob=$("machine-knob"),art=$("machine-art");let drag=null,suppressClickUntil=0;
knob.addEventListener("pointerdown",e=>{if(busy||e.button!==0)return;art.classList.remove("returning");const b=knob.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2;drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx,cy,last:Math.atan2(e.clientY-cy,e.clientX-cx),angle:0,distance:0,near:Math.hypot(e.clientX-cx,e.clientY-cy)<b.width*.16,tick:0};knob.setPointerCapture(e.pointerId)});
knob.addEventListener("pointermove",e=>{if(!drag||drag.id!==e.pointerId)return;const a=Math.atan2(e.clientY-drag.cy,e.clientX-drag.cx),delta=Math.atan2(Math.sin(a-drag.last),Math.cos(a-drag.last))*180/Math.PI;drag.last=a;drag.distance=Math.max(drag.distance,Math.hypot(e.clientX-drag.x,e.clientY-drag.y));drag.angle=Math.max(-280,Math.min(280,drag.near?(e.clientX-drag.x)*2.6+(e.clientY-drag.y)*1.5:drag.angle+delta));if(drag.distance>4){art.classList.add("turning");art.style.setProperty("--knob-angle",drag.angle+"deg");const t=Math.floor(Math.abs(drag.angle)/25);if(t!==drag.tick){drag.tick=t;const ctx=audioReady();if(ctx)shortNoise(ctx,ctx.currentTime+.01,.035,2400,.045)}}});
function endDrag(e,cancel=false){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;if(knob.hasPointerCapture(e.pointerId))knob.releasePointerCapture(e.pointerId);if(d.distance>5||cancel)suppressClickUntil=performance.now()+550;
 if(!cancel&&(Math.abs(d.angle)>43||d.distance>28)){draw(1,d.angle);return}
 if(d.distance>4){art.classList.add("returning");art.style.setProperty("--knob-angle","0deg");setTimeout(()=>art.classList.remove("returning","turning"),170)}else{art.classList.remove("turning");art.style.setProperty("--knob-angle","0deg")}}
knob.addEventListener("pointerup",e=>endDrag(e));knob.addEventListener("pointercancel",e=>endDrag(e,true));knob.addEventListener("lostpointercapture",e=>endDrag(e,true));knob.addEventListener("click",e=>{if(e.detail>0&&performance.now()<suppressClickUntil)return;draw(1)});
$("sound-toggle").addEventListener("click",()=>{soundOn=!soundOn;try{localStorage.setItem("memeow-sound",soundOn?"on":"off")}catch{}syncSound();if(soundOn){const ctx=audioReady();if(ctx)shortNoise(ctx,ctx.currentTime+.02,.05,2400,.06)}});syncSound();
$("mobile-toggle").addEventListener("click",openAlbum);$("album-close").addEventListener("click",()=>closeModal($("album-modal")));
$("reveal-next").addEventListener("click",advanceReveal);$("capsule-button").addEventListener("click",openCapsule);$("reveal-all").addEventListener("click",openRemaining);$("reveal-close").addEventListener("click",()=>finishReveal());$("reveal-finish").addEventListener("click",()=>finishReveal());
$("detail-close").addEventListener("click",()=>closeModal($("detail-modal")));$("detail-done").addEventListener("click",()=>closeModal($("detail-modal")));
for(const modal of [$("reveal-modal"),$("detail-modal"),$("album-modal")])modal.addEventListener("click",e=>{if(e.target===modal){if(modal.id==="reveal-modal")finishReveal();else closeModal(modal)}});
document.addEventListener("keydown",e=>{const visible=modalStack.at(-1)?.el;if(!visible)return;if(e.key==="Escape"){e.preventDefault();if(visible.id==="reveal-modal")finishReveal();else closeModal(visible)}if(e.key==="Tab"){const items=[...visible.querySelectorAll("button,a[href],select")].filter(el=>!el.disabled&&el.getClientRects().length&&getComputedStyle(el).visibility!=="hidden"),first=items[0],last=items.at(-1);if(e.shiftKey&&(document.activeElement===first||!visible.contains(document.activeElement))){e.preventDefault();last?.focus()}else if(!e.shiftKey&&(document.activeElement===last||!visible.contains(document.activeElement))){e.preventDefault();first?.focus()}}});
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
$("category-filter").addEventListener("change",e=>{activeSeries=e.target.value;renderCollection();$("collection-grid").scrollTop=0});
$("reset").addEventListener("click",()=>{if(busy||!state.draws)return;if(confirm("Reset all collected cats and draw history?")){state={found:{},draws:0,pending:[],recent:[]};save();activeSeries="all";$("category-filter").value="all";setFilter("all");updateAll();showToast("A fresh start!")}});
$("odds-toggle").addEventListener("click",()=>{const open=$("odds-panel").classList.toggle("hidden")===false;$("odds-toggle").setAttribute("aria-expanded",String(open))});
// The homepage uses a restrained text-color hover rather than global pointer-driven animation.
async function copyShareLink(url,message){
 try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);showToast(message);return true}}catch{}
 const previous=document.activeElement,input=document.createElement("textarea");
 input.value=url;input.setAttribute("readonly","");input.style.cssText="position:fixed;left:-9999px;top:0";
 document.body.append(input);input.select();let copied=false;try{copied=document.execCommand("copy")}catch{}input.remove();if(focusable(previous))previous.focus({preventScroll:true});
 if(copied){showToast(message);return true}
 window.prompt("Copy this link to share MEMEOW!",url);return false;
}
$("share-button").addEventListener("click",async()=>{
 const url="https://softserif.github.io/MEMEOW-Gacha/";
 if(navigator.share){
  try{await navigator.share({title:"MEMEOW! Gacha",text:"Catch the memeows! Collect 60 famous internet cats.",url});return}
  catch(error){if(error.name==="AbortError")return}
 }
 await copyShareLink(url,"Link copied! Share it with your friends.");
});
