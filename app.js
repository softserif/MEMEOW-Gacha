"use strict";
const $=id=>document.getElementById(id);
const rarityRates=[["Common",48],["Rare",32],["Epic",15],["Legendary",5]];
const stateKey="memeow-capsule-club-v1";
let cats=[], state={found:{},draws:0,pending:[]}, activeFilter="all", activeSeries="all", busy=false, revealQueue=[], revealIndex=0, previousFocus=null;
let revealPhase="idle",openingTimer=null;
const capsulePalettes=["#e7b658","#82bdab","#e9a6aa","#91bedc"];
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
try{const old=JSON.parse(localStorage.getItem(stateKey)||"null");if(old&&typeof old.found==="object"&&Number.isFinite(old.draws))state=old}catch{}
if(!Array.isArray(state.pending))state.pending=[];
function save(){try{localStorage.setItem(stateKey,JSON.stringify(state))}catch{}}
function rarityClass(r){return r.toLowerCase()}
function foundCount(){return cats.filter(c=>state.found[c.id]>0).length}
function showToast(message){const t=$("toast");t.textContent=message;t.classList.remove("hidden");clearTimeout(showToast.t);showToast.t=setTimeout(()=>t.classList.add("hidden"),3200)}
function updateStats(){
 const n=foundCount(),total=cats.length,p=Math.round(n/total*100)||0;
 $("unique-count").textContent=String(n).padStart(2,"0");
 updateMobileToggle();
 $("progress-bar").style.width=p+"%";$("progress-label").textContent=p+"%";
 $("draw-count").textContent=state.draws+" "+(state.draws===1?"draw":"draws");
 $("collection-summary").textContent=n===total?"You caught them all! ✦":n===0?"The mystery begins…":(total-n)+" mysteries left";
}
function renderCollection(){
 const grid=$("collection-grid");grid.replaceChildren();
 let list=cats.filter(c=>(activeSeries==="all"||c.category===activeSeries)&&(activeFilter==="all"||(activeFilter==="found"?!!state.found[c.id]:!state.found[c.id])));
 if(!list.length){let empty=document.createElement("div");empty.className="empty-state";empty.innerHTML='<span class="question">?</span><strong>'+ (activeFilter==="found"?"No discoveries yet":"Nothing more here")+'</strong><span>'+ (activeFilter==="found"?"Turn the knob to find your first cat.":"Try another series or filter.")+'</span>';grid.append(empty);return}
 for(const c of list){
  const number=cats.indexOf(c)+1, count=state.found[c.id]||0;
  const slot=document.createElement(count?"button":"div");slot.className="cat-slot "+(count?"found":"locked");
  if(count){
   slot.type="button";slot.setAttribute("aria-label",c.name+", "+c.rarity+", "+count+" collected");
   const img=document.createElement("img");img.loading="lazy";img.src=c.file;img.alt=c.name;slot.append(img);
   const dot=document.createElement("span");dot.className="slot-rarity "+rarityClass(c.rarity);slot.append(dot);
   if(count>1){const x=document.createElement("span");x.className="slot-count";x.textContent="×"+count;slot.append(x)}
   const label=document.createElement("span");label.className="slot-label";label.textContent=c.name;slot.append(label);slot.addEventListener("click",()=>openDetail(c));
  }else{
   slot.setAttribute("aria-label","Undiscovered collectible "+number);slot.innerHTML='<span class="question" aria-hidden="true">?</span><span class="locked-label" aria-hidden="true">NO. '+String(number).padStart(2,"0")+'</span>';
  }
  grid.append(slot);
 }
}
function setFilter(f){
 activeFilter=f;document.querySelectorAll(".tab").forEach(b=>{const is=b.dataset.filter===f;b.classList.toggle("active",is);b.setAttribute("aria-pressed",String(is))});renderCollection();
}
function weightedPick(){
 let r=Math.random()*100, chosen="Legendary";for(const [rarity,chance] of rarityRates){r-=chance;if(r<0){chosen=rarity;break}}
 const pool=cats.filter(c=>c.rarity===chosen);return pool[Math.floor(Math.random()*pool.length)];
}
function updateAll(){updateStats();renderCollection();syncControls()}
function syncControls(){
 const pending=state.pending.length;
 $("pull-one").disabled=busy;$("pull-five").disabled=busy||pending>0;$("machine-knob").disabled=busy;
 $("pull-one").querySelector("span:first-child").textContent=pending?"Resume opening":"Turn & pull";
 $("pull-one").querySelector("small").textContent=pending?pending+" SEALED CAPSULE"+(pending===1?"":"S"):"×1 CAPSULE";
 $("machine-knob").setAttribute("aria-label",pending?"Resume opening sealed capsules":"Turn the machine knob and draw one capsule");
}
function setBusy(v){busy=v;syncControls()}
function openModal(el){previousFocus=document.activeElement;el.classList.remove("hidden");document.body.style.overflow="hidden";el.querySelector(".close-btn")?.focus()}
function closeModal(el){el.classList.add("hidden");document.body.style.overflow="";previousFocus?.focus?.()}
// The machine dispenses sealed capsules. The cat is only added after its capsule opens.
function draw(count){
 if(busy||!cats.length)return;
 if(state.pending.length){startOpening();return}
 setBusy(true);
 for(let i=0;i<count;i++){
  const cat=weightedPick(),tone=capsulePalettes[Math.floor(Math.random()*capsulePalettes.length)];
  state.pending.push({id:cat.id,tone});state.draws++;
 }
 save();updateStats();
 const art=$("machine-art");art.style.setProperty("--capsule-tone",state.pending[0].tone);
 art.classList.remove("dispensing");void art.offsetWidth;art.classList.add("dispensing");
 playMachineSound();
 setTimeout(()=>{art.classList.remove("dispensing");setBusy(false);startOpening()},reduceMotion?10:1770);
}
function startOpening(){
 revealQueue=state.pending.map(p=>({cat:cats.find(c=>c.id===p.id),tone:p.tone})).filter(p=>p.cat);
 if(!revealQueue.length)return;
 revealIndex=0;showReveal();openModal($("reveal-modal"));$("reveal-next").focus();
}
function showReveal(){
 clearTimeout(openingTimer);revealPhase="sealed";
 const {cat:c,tone}=revealQueue[revealIndex],stage=$("capsule-stage");
 stage.className="capsule-opening-stage";void stage.offsetWidth;
 stage.style.setProperty("--capsule-tone",tone||capsulePalettes[0]);
 stage.classList.add("sealed");
 $("reveal-progress").textContent=revealQueue.length>1?"CAPSULE "+(revealIndex+1)+" / "+revealQueue.length:"MYSTERY CAPSULE";
 const img=$("reveal-image");img.src=c.file;img.alt="";$("reveal-image-frame").setAttribute("aria-hidden","true");
 $("reveal-badge").className="rarity-pill hidden";$("reveal-badge").textContent="";
 $("reveal-title").textContent="Ready to open?";$("reveal-message").textContent="Tap the capsule to discover your cat.";
 $("reveal-source").classList.add("hidden");$("reveal-source").removeAttribute("href");
 $("reveal-next").disabled=false;$("reveal-next").textContent="Open capsule";
 $("reveal-finish").classList.remove("hidden");
 $("capsule-button").disabled=false;
 stage.classList.remove("legendary-stage");
}
function openCapsule(){
 if(revealPhase!=="sealed"||!revealQueue[revealIndex])return;
 revealPhase="opening";const {cat:c}=revealQueue[revealIndex],stage=$("capsule-stage");
 $("capsule-button").disabled=true;$("reveal-next").disabled=true;$("reveal-next").textContent="Opening…";
 $("reveal-title").textContent="Here it comes!";$("reveal-message").textContent=" ";
 $("reveal-image-frame").style.background="var(--"+rarityClass(c.rarity)+")";
 const img=$("reveal-image");img.alt=c.name;$("reveal-image-frame").setAttribute("aria-hidden","false");
 stage.classList.remove("sealed");stage.classList.add("opening");
 if(c.rarity==="Legendary")stage.classList.add("legendary-stage");
 playCapsulePop(c.rarity==="Legendary");
 openingTimer=setTimeout(()=>{
  // Commit each opened capsule exactly once, even when the rest of a batch is paused.
  if(revealPhase!=="opening"||!state.pending.length)return;
  const isNew=!state.found[c.id],quantity=(state.found[c.id]||0)+1;
  state.found[c.id]=quantity;state.pending.shift();save();updateAll();
  revealPhase="opened";stage.classList.remove("opening");stage.classList.add("opened");
  $("reveal-progress").textContent=revealQueue.length>1?"CAPSULE "+(revealIndex+1)+" / "+revealQueue.length:"CAPSULE OPENED!";
  const badge=$("reveal-badge");badge.className="rarity-pill "+rarityClass(c.rarity);badge.textContent=(c.rarity==="Legendary"?"✦ ":"")+c.rarity;
  $("reveal-title").textContent=c.name;$("reveal-message").textContent=isNew?"New discovery! Added to your collection.":"Duplicate! You now have "+quantity+" copies.";
  const source=$("reveal-source");source.href=c.source;source.classList.toggle("hidden",!c.source);
  const next=$("reveal-next");next.disabled=false;next.textContent=revealIndex===revealQueue.length-1?"Collect & close":"Next capsule";
  $("reveal-finish").classList.toggle("hidden",!state.pending.length);
  next.focus();
 },reduceMotion?20:1080);
}
function advanceReveal(){
 if(revealPhase==="sealed"){openCapsule();return}
 if(revealPhase!=="opened")return;
 if(revealIndex+1<revealQueue.length){revealIndex++;showReveal();$("reveal-next").focus()}
 else finishReveal();
}
function finishReveal(){
 clearTimeout(openingTimer);revealPhase="idle";closeModal($("reveal-modal"));revealQueue=[];syncControls();
}

// Short, non-musical mechanical clicks and plastic pop sounds; never auto-play.
let soundOn=true,audioContext=null;
try{soundOn=localStorage.getItem("memeow-sound")!=="off"}catch{}
function syncSound(){const b=$("sound-toggle");b.setAttribute("aria-pressed",String(soundOn));b.setAttribute("aria-label",soundOn?"Sound effects on":"Sound effects off");b.title=soundOn?"Sound effects on":"Sound effects off";$("sound-icon").textContent=soundOn?"♪":"×"}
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
function playMachineSound(){
 const ctx=audioReady();if(!ctx)return;const base=ctx.currentTime+.035;
 for(let i=0;i<7;i++)shortNoise(ctx,base+i*.087,.055,2100+i*90,.07);
 shortNoise(ctx,base+.76,.18,900,.10,"lowpass");thunk(ctx,base+.91,.12);shortNoise(ctx,base+1.03,.065,3200,.06);thunk(ctx,base+1.22,.065);
}
function playCapsulePop(rare){
 const ctx=audioReady();if(!ctx)return;const base=ctx.currentTime+.02;
 shortNoise(ctx,base,.07,2400,.08);shortNoise(ctx,base+.17,.12,3200,.115);thunk(ctx,base+.17,.13);
 shortNoise(ctx,base+.46,.15,rare?6000:4200,.055,"highpass");
}
function buildParticles(){
 const host=$("capsule-confetti");host.replaceChildren();
 for(let i=0;i<18;i++){
  const p=document.createElement("i"),angle=i*Math.PI*2/18;
  p.style.setProperty("--dx",Math.cos(angle)*(92+i%3*17)+"px");p.style.setProperty("--dy",Math.sin(angle)*(92+i%4*10)+"px");
  p.style.setProperty("--spin",(i*57)+"deg");p.style.setProperty("--particle",capsulePalettes[i%4]);p.style.setProperty("--delay",(i%3)*.035+"s");
  host.append(p);
 }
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
 try{
  const response=await fetch("assets/cats.json");if(!response.ok)throw Error("Data unavailable");cats=await response.json();
  for(const group of [...new Set(cats.map(c=>c.category))]){const option=document.createElement("option");option.value=group;option.textContent=group;$("category-filter").append(option)}
  state.pending=state.pending.filter(p=>cats.some(c=>c.id===p.id));save();updateAll();setBusy(false);
 }catch(err){setBusy(true);$("collection-grid").textContent="Couldn't load your collection. Refresh to try again.";showToast("Could not load the cats. Please refresh.");console.error(err)}
}
setBusy(true);init();
$("pull-one").addEventListener("click",()=>draw(1));$("pull-five").addEventListener("click",()=>draw(5));$("machine-knob").addEventListener("click",()=>draw(1));
$("sound-toggle").addEventListener("click",()=>{soundOn=!soundOn;try{localStorage.setItem("memeow-sound",soundOn?"on":"off")}catch{}syncSound();if(soundOn){const ctx=audioReady();if(ctx)shortNoise(ctx,ctx.currentTime+.02,.05,2400,.06)}});syncSound();buildParticles();
$("reveal-next").addEventListener("click",advanceReveal);$("capsule-button").addEventListener("click",openCapsule);$("reveal-close").addEventListener("click",finishReveal);$("reveal-finish").addEventListener("click",finishReveal);
$("detail-close").addEventListener("click",()=>closeModal($("detail-modal")));$("detail-done").addEventListener("click",()=>closeModal($("detail-modal")));
for(const modal of [$("reveal-modal"),$("detail-modal")])modal.addEventListener("click",e=>{if(e.target===modal){if(modal.id==="reveal-modal")finishReveal();else closeModal(modal)}});
document.addEventListener("keydown",e=>{
 const visible=[$("reveal-modal"),$("detail-modal")].find(el=>!el.classList.contains("hidden"));
 if(!visible)return;if(e.key==="Escape"){if(visible.id==="reveal-modal")finishReveal();else closeModal(visible)}
 if(e.key==="Tab"){const buttons=[...visible.querySelectorAll("button:not(.hidden),a:not(.hidden)")].filter(el=>!el.disabled&&el.getClientRects().length&&getComputedStyle(el).visibility!=="hidden"),first=buttons[0],last=buttons.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}
});
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
$("category-filter").addEventListener("change",e=>{activeSeries=e.target.value;renderCollection()});
$("reset").addEventListener("click",()=>{if(!state.draws){showToast("Nothing to reset yet.");return}if(confirm("Reset all collected cats and draw history?")){state={found:{},draws:0,pending:[]};save();setFilter("all");$("category-filter").value="all";activeSeries="all";updateAll();showToast("A fresh start!") }});
$("odds-toggle").addEventListener("click",()=>{const open=$("odds-panel").classList.toggle("hidden")===false;$("odds-toggle").setAttribute("aria-expanded",String(open))});


// The pointer illuminates the paper backdrop and gives nearby headline letters a small lift.
const heading=$("page-title"), liveLetters=[];
for(const line of heading.querySelectorAll(".hero-line")){
 const txt=line.textContent;line.replaceChildren();
 for(const char of txt){
  const letter=document.createElement("span");letter.className="hero-letter";letter.textContent=char===" "?"\u00a0":char;
  if(char===" ")letter.classList.add("letter-space");
  line.append(letter);if(char!==" ")liveLetters.push(letter);
 }
}
if(!reduceMotion&&matchMedia("(hover: hover) and (pointer: fine)").matches){
 let mouseX=innerWidth/2,mouseY=innerHeight/2,frame=0;
 function resetLetters(){
  for(const letter of liveLetters){letter.style.setProperty("--lift","0px");letter.style.setProperty("--tilt","0deg");letter.style.setProperty("--scale","1")}
 }
 function paintPointer(){
  frame=0;document.documentElement.style.setProperty("--mx",(mouseX/innerWidth*100).toFixed(2)+"%");
  document.documentElement.style.setProperty("--my",(mouseY/innerHeight*100).toFixed(2)+"%");
  const bounds=heading.getBoundingClientRect();
  if(mouseX<bounds.left-110||mouseX>bounds.right+110||mouseY<bounds.top-110||mouseY>bounds.bottom+110){resetLetters();return}
  for(const letter of liveLetters){
   const b=letter.getBoundingClientRect();const dx=mouseX-(b.left+b.width/2),dy=mouseY-(b.top+b.height/2);
   const strength=Math.max(0,1-Math.hypot(dx,dy)/115);
   letter.style.setProperty("--lift",(-12*strength).toFixed(2)+"px");
   letter.style.setProperty("--tilt",(dx/115*strength*9).toFixed(2)+"deg");
   letter.style.setProperty("--scale",(1+.07*strength).toFixed(3));
  }
 }
 document.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"){mouseX=e.clientX;mouseY=e.clientY;if(!frame)frame=requestAnimationFrame(paintPointer)}},{passive:true});
 document.addEventListener("pointerleave",()=>{resetLetters();document.documentElement.style.setProperty("--mx","50%");document.documentElement.style.setProperty("--my","22%")});
}

// Responsive collection switch and link sharing.
const gameLayout=document.querySelector(".game-layout");
function updateMobileToggle(){
 const viewing=gameLayout?.dataset.view==="collection",button=$("mobile-toggle");
 if(!button)return;
 button.setAttribute("aria-pressed",String(viewing));
 button.setAttribute("aria-controls",viewing?"machine":"collection");
 button.textContent=viewing?"← Machine":"Collection "+foundCount()+"/"+(cats.length||60);
}
$("mobile-toggle").addEventListener("click",()=>{
 gameLayout.dataset.view=gameLayout.dataset.view==="collection"?"machine":"collection";
 updateMobileToggle();
});
$("share-button").addEventListener("click",async()=>{
 const link=new URL(window.location.href);link.search="";link.hash="";
 if(navigator.share){
  try{await navigator.share({title:"MEMEOW! Gacha",text:"Catch the memeows! Collect 60 famous internet cats.",url:link.href});return}
  catch(error){if(error.name==="AbortError")return}
 }
 try{await navigator.clipboard.writeText(link.href);showToast("Link copied! Share it with your friends.");return}catch{}
 const input=document.createElement("textarea");
 input.value=link.href;input.setAttribute("readonly","");input.style.cssText="position:fixed;left:-9999px;top:0";
 document.body.append(input);input.select();
 let copied=false;try{copied=document.execCommand("copy")}catch{}input.remove();
 if(copied)showToast("Link copied! Share it with your friends.");
 else window.prompt("Copy this link to share MEMEOW!",link.href);
});
