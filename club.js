// MEMEOW! Collection club — achievements, exchange and collectible cards.
"use strict";
(()=>{
 const cost=5,base="https://softserif.github.io/MEMEOW-Gacha/";
 const history={
 "grumpy-cat":["Tardar Sauce became an internet icon after photos of her naturally displeased expression appeared on Reddit in 2012.","https://knowyourmeme.com/memes/grumpy-cat"],
 "smudge":["Smudge's bewildered expression at a dinner table became one half of the woman-yelling-at-a-cat reaction meme."],
 "keyboard-cat":["Charlie Schmidt recorded Fatso at a keyboard in 1984. The clip later became the internet's playful way of ending an awkward video.","https://en.wikipedia.org/wiki/Keyboard_Cat"],
 "nyan-cat":["A pixel-art cat with a pastry body and rainbow trail became a viral animation in 2011.","https://en.wikipedia.org/wiki/Nyan_Cat"],
 "longcat":["This famously elongated white cat became a fixture of early imageboards, inspiring increasingly absurd extensions of its body."],
 "ceiling-cat":["A cat peering from a hole overhead became an early LOLcat character, often jokingly cast as a watchful deity."],
 "cheezburger-cat":["The famous cheeseburger caption helped define the LOLcat era: cat photos paired with deliberately misspelled text."],
 "serious-cat":["An edited, solemn-looking white cat circulated in the mid-2000s and became a reaction to internet nonsense.","https://knowyourmeme.com/memes/serious-cat"],
 "spaghetti-cat":["A cat seated in front of a plate of pasta became a wonderfully inexplicable reaction image.","https://knowyourmeme.com/memes/spaghetti-cat"],
 "popcat":["The open-mouth and closed-mouth frames of a cat became a looping popping reaction and inspired an online clicking game."],
 "polite-cat":["The tight-lipped smile of this cat became shorthand for awkward courtesy."],
 "crying-cat":["Edited watery eyes gave ordinary cat photos an exaggerated expression of sadness. The format has many variations."],
 "huh-cat":["The puzzled cat reaction is used to express disbelief, confusion or the moment a joke goes over your head."],
 "beluga":["The smiling white-cat avatar became associated with Beluga's chat-based comedy videos."],
 "side-eye-cat":["A suspicious sideways glance makes this reaction useful for skepticism. There is no verified single original cat for the motif."],
 "starecat":["An intense, direct gaze became a visual punchline in early reaction-image culture."],
 "screaming-cat":["Open-mouthed cats are captioned as tiny dramatic screamers. Many different photos and edits share this format."],
 "zoning-out-cat":["A distant-looking expression is used as a joke about daydreaming or mentally checking out; the original photo is not verified."],
 "confused-cat":["A puzzled face makes this a versatile response to an absurd situation; the exact photo's origin is uncertain."],
 "shocked-cat":["Wide eyes and an open mouth became a familiar visual shorthand for surprise; multiple photos circulate under this name."],
 "thumbs-up-cat":["Cat photographs paired with a human-like thumbs-up became a humorous way of signaling approval. Many edits exist."],
 "maxwell":["A tuxedo cat model circulated in Garry's Mod in 2022, then became the star of endlessly spinning video edits.","https://knowyourmeme.com/memes/maxwell-the-cat-spinning-cat"],
 "catjam":["Minette's rhythmic head-bobbing video went viral in 2020 and became a popular Twitch emote.","https://knowyourmeme.com/memes/catjam-vibing-cat/"],
 "happy-cat":["A 2015 clip of a kitten excitedly jumping behind glass later became a joyful viral video format.","https://knowyourmeme.com/memes/happy-happy-happy-cat"],
 "chipi-chapa-cat":["Cat dance edits paired with a catchy refrain spread through short-form video, creating a cheerful recurring character."],
 "oiia-cat":["A spinning feline edit paired with a distinctive vocal sound became a surreal looping video format."],
 "banana-cat":["A cat dressed in a banana costume became an expressive character in short-form meme edits, often shown crying."],
 "apple-cat":["Fruit-costumed cat edits expanded the playful visual world of Banana Cat; the exact image's first creator is uncertain."],
 "el-gato":["This feline became a recurring subject in playful clips and papercraft-style recreations."],
 "bingus":["A video of a hairless Sphynx being stroked circulated widely in 2020; its nickname soon spread to other Sphynx memes.","https://knowyourmeme.com/memes/bingus"],
 "big-floppa":["A caracal with distinctive tufted ears became an ironic internet mascot. Caracals are wild cats, not a domestic breed.","https://knowyourmeme.com/memes/big-floppa"],
 "hecker":["A caracal image became the avatar of a recurring hacker character in Beluga's chat-comedy universe."],
 "maxwell-2049":["A futuristic remix of the Maxwell spinning-cat format, part of the many fan-made interpretations of the original model.","https://knowyourmeme.com/memes/maxwell-the-cat-spinning-cat"],
 "uni":["Uni's striking black-and-white markings and expressive photographs made him a recognizable social-media cat."],
 "thurston-waffles":["Thurston's unusually loud, expressive meows made this white cat a favorite in reaction-video edits.","https://knowyourmeme.com/memes/thurston-waffles"],
 "maru":["Maru became famous on YouTube for earnest, playful attempts to fit into cardboard boxes.","https://knowyourmeme.com/memes/maru-the-cat"],
 "lil-bub":["Lil BUB's distinctive appearance and tiny protruding tongue captivated audiences after owner Mike Bridavsky shared her online in 2011.","https://knowyourmeme.com/memes/lil-bub"],
 "nala":["Nala became a widely followed Instagram cat thanks to her expressive blue eyes and everyday adventures."],
 "venus":["Venus became known for her remarkably contrasting facial coloring and different-colored eyes."],
 "hosico":["Hosico's round face, golden coat and calm expressions made him a recognizable social-media celebrity."],
 "coby":["Coby's striking blue eyes and pale coat made him a favorite of cat photography accounts."],
 "pallas-s-cat":["The wild Pallas's cat, or manul, became an internet favorite for its dense fur and extraordinarily expressive face."],
 "jorts":["The orange cat Jorts became famous after a workplace story about him circulated online, inspiring a devoted community."],
 "sogga":["Sogga is an affectionate nickname used for serval memes, celebrating the wild feline's long legs and unusual expressions."],
 "dingus":["Dingus is a playful nickname applied to goofy cat pictures and edits; the exact photo's original identity is not verified."],
 "boat-cat":["Cats aboard boats became a recurring internet joke, blending seafaring imagery with feline indifference. Exact origin unknown."],
 "bread-cat":["The cat-breading craze involved placing a slice of bread around a cat's face; photos became a playful early social-media trend."],
 "lime-cat":["A scowling cat wearing a citrus-looking helmet became an early-2000s internet character, though the photo's origin is unclear.","https://knowyourmeme.com/memes/limecat"],
 "loaf-cat":["The familiar tucked-paws posture looks like a loaf of bread, inspiring an entire genre of cat photos rather than one original meme."],
 "standing-cat":["Cats briefly balancing upright became popular clips and reaction images. Multiple unrelated photos share this motif."],
 "cowboy-cat":["Western costumes and captions turned cat pictures into miniature cowboys; the exact photo's creator is not verified."],
 "wizard-cat":["A wizard hat and magical captions create a recurring fantasy-cat joke; there is no confirmed single origin for the format."],
 "flower-cat":["Flower accessories and floral edits turned cats into whimsical portraits. The exact image origin is not verified."],
 "love-cat":["Heart-filled cat pictures circulate as affectionate reaction images; the format includes many unrelated edits."],
 "bongo-cat":["A drawing of a cat tapping a surface was remixed into a bongo-playing animation in 2018, inspiring countless fan variations.","https://knowyourmeme.com/memes/bongo-cat"],
 "pusheen":["Pusheen is a round gray cartoon cat popularized through webcomics, GIFs and expressive digital stickers."],
 "chonky-cat":["Exaggerated round cat doodles and affectionate 'chonk' captions became a recurring internet illustration style."],
 "garfield":["Jim Davis's orange comic-strip cat became an internet remix favorite, with jokes expanding far beyond the original comic."],
 "boykisser-cat":["An expressive white cat drawing became a widely remixed reaction character in online communities."],
 "catbug":["Catbug is a character from the animated series Bravest Warriors, whose simple design and excitable personality inspired fan memes."]
 };
 const arc=document.createElement("style");arc.textContent=`
 .club-tools{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:0 0 9px;flex-shrink:0}
 .club-tool,.club-share button,.club-action{font:inherit;cursor:pointer;border:1px solid #43685c;border-radius:8px;color:#244a3c;background:linear-gradient(#fffaf0,#ebead6);font-weight:700;padding:9px 10px;transition:background .18s,transform .18s;min-height:34px}
 .club-tool{display:flex;justify-content:space-between;align-items:center;font-size:11px;gap:5px;text-align:left;white-space:nowrap}
 .club-tool strong{font-size:10px;background:#d6e8d8;padding:3px 6px;border-radius:20px;font-variant-numeric:tabular-nums}
 .club-tool:hover,.club-share button:hover,.club-action:hover{background:#dcebd7;transform:translateY(-1px)}
 .club-panel{width:min(100%,440px);text-align:left;padding:24px;gap:12px;max-height:calc(100dvh - 36px);overflow:auto}
 .club-panel h2{font-size:clamp(23px,5vw,32px);margin:5px 0 0;line-height:1.05;letter-spacing:-.04em}.club-panel p{font-size:13px;line-height:1.5;margin:0;color:#53695b}
 .club-meter{background:#e5ead8;border:1px solid #aec3a9;border-radius:10px;padding:12px;display:flex;align-items:center;justify-content:space-between}.club-meter b{font-size:32px;line-height:1;letter-spacing:-.06em}
 .club-meter span{font-weight:650;font-size:12px}.club-action{background:linear-gradient(#ffec9c,#e9bc61);font-size:14px;min-height:43px;box-shadow:0 3px 0 #39584a}
 .club-action:disabled{opacity:.48;cursor:not-allowed;transform:none;box-shadow:none}
 .club-achievements{display:grid;gap:7px}.club-ach{display:grid;grid-template-columns:35px 1fr auto;gap:10px;align-items:center;border:1px solid #c3cbbb;border-radius:9px;padding:9px 10px;background:#f7f5e9}
 .club-ach.earned{background:#e2edd9;border-color:#9bb99c}.club-ach-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#dfdfd3;color:#52665a;font-size:18px}.earned .club-ach-icon{background:#e9ca75;color:#374b3e}
 .club-ach strong{font-size:12px;display:block}.club-ach small{font-size:10px;color:#617064;display:block;line-height:1.35}.club-ach-count{font-size:10px;font-weight:700;white-space:nowrap}
 .club-history{background:#edf0df;border:1px solid #b7c7ad;border-radius:8px;padding:10px 12px;text-align:left;margin:6px 0 0;flex-shrink:0}
 .club-history b{font-size:10px;letter-spacing:.11em;text-transform:uppercase;color:#477055}.club-history p{font-size:12px!important;line-height:1.4!important;margin:5px 0!important;min-height:0!important;color:#334d40}
 .club-history a{font-size:10px;text-decoration:underline;color:#526a58}
 .club-share{display:flex;align-items:center;gap:6px;margin:6px 0 0;flex-shrink:0}.club-share button{font-size:11px;flex:1;min-height:34px;padding:7px 5px}
 .club-shared-art{width:min(100%,220px);aspect-ratio:1;object-fit:cover;border:2px solid #244a3c;border-radius:13px;align-self:center}
 .club-note{font-size:11px!important;color:#52695a;text-align:center}
 .legendary-stage{--capsule-tone:#d9a440!important}.legendary-stage .shell-bottom{background:radial-gradient(ellipse at 33% 14%,#fff6bb 0%,#e9bd52 31%,#b67a23 74%,#845616 100%)!important}
 .legendary-stage:before,.legendary-stage:after{content:"";position:absolute;pointer-events:none;inset:8%;border-radius:50%;opacity:0;z-index:1}
 .legendary-stage:before{background:repeating-conic-gradient(from 0deg,#f0c64e70 0deg 9deg,transparent 9deg 29deg);mask-image:radial-gradient(circle,transparent 26%,#000 43%,transparent 74%);animation:club-rays 2.8s cubic-bezier(.16,.65,.35,1) both}
 .legendary-stage:after{border:2px solid #cda94d;box-shadow:0 0 14px #e8c360,inset 0 0 14px #fff1ad;animation:club-ring 1.15s ease-out both}
 .legendary-stage .reveal-image-frame{border-color:#c99b35!important;background:linear-gradient(120deg,#fff6bb,#d7a94b,#fff9da)!important;box-shadow:0 0 34px #e6b94baa,4px 4px 0 #694d1b!important}
 .legendary-stage.opened .reveal-image-frame:after,.batch-grid .cat-slot[data-rarity=legendary] .sticker-art:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 28%,#fff8cce0 46%,transparent 65%);transform:translateX(-120%);animation:club-foil 1.2s .15s ease-out both}
 #reveal-card[data-rarity=legendary]{border-color:#a8792c;box-shadow:0 14px 65px #c7a14766,5px 5px 0 #785d25}
 .batch-grid .cat-slot[data-rarity=legendary]{border-color:#ae802e;box-shadow:0 0 16px #e5b44577}.batch-grid .cat-slot{cursor:pointer}
 @keyframes club-rays{0%{opacity:0;transform:scale(.3) rotate(-40deg)}45%{opacity:.92;transform:scale(1.12) rotate(4deg)}100%{opacity:.4;transform:scale(1.05) rotate(24deg)}}
 @keyframes club-ring{0%{opacity:0;transform:scale(.25)}30%{opacity:.8}100%{opacity:0;transform:scale(1.42)}}
 @keyframes club-foil{to{transform:translateX(120%)}}
 @media(prefers-reduced-motion:reduce){.legendary-stage:before,.legendary-stage:after,.legendary-stage.opened .reveal-image-frame:after,.batch-grid .cat-slot[data-rarity=legendary] .sticker-art:after{animation:none;opacity:0}.club-tool,.club-share button,.club-action{transition:none}}
 @media(max-width:400px){.club-tool{font-size:10px;padding:7px}.club-panel{padding:18px}.club-tools{gap:5px}}
 `;document.head.append(arc);
 const el=(tag,cls,content)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(content!=null)e.textContent=content;return e};
 const button=(cls,t,fn)=>{const b=el("button",cls,t);b.type="button";b.addEventListener("click",fn);return b};
 const spare=()=>cats.reduce((n,c)=>n+Math.max(0,(state.found[c.id]||0)-1),0);
 const milestones=()=>[
 ["first","✦","First discovery","Collect your first cat",foundCount(),1],
 ["ten","10","Curious collector","Collect 10 different cats",foundCount(),10],
 ["half","½","Halfway there","Collect 30 different cats",foundCount(),30],
 ["complete","★","Meowdex master","Complete the entire collection",foundCount(),cats.length||60],
 ["legend","✧","A legendary encounter","Collect any Legendary cat",cats.filter(c=>c.rarity==="Legendary"&&state.found[c.id]).length,1],
 ["swap","↔","Second chances","Complete a duplicate exchange",Number(state.exchanges)||0,1],
 ...[...new Set(cats.map(c=>c.category))].map((g,i)=>["series"+i,"◆",g,"Complete this series",cats.filter(c=>c.category===g&&state.found[c.id]).length,cats.filter(c=>c.category===g).length])
 ];
 const earned=()=>milestones().filter(m=>m[4]>=m[5]).map(m=>m[0]);
 let prior=null;
 function dialog(id,title){
  const modal=el("div","modal-backdrop hidden");modal.id=id;modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-labelledby",id+"-title");
  const panel=el("section","modal-card club-panel"),close=button("close-btn","×",()=>closeModal(modal));close.setAttribute("aria-label","Close");
  const h=el("h2","",title);h.id=id+"-title";const body=el("div","");body.style.display="grid";body.style.gap="10px";panel.append(close,h,body);modal.append(panel);document.body.append(modal);
  modal.addEventListener("click",e=>{if(e.target===modal)closeModal(modal)});return {modal,body};
 }
 const exchange=dialog("club-exchange","Duplicate exchange"),ach=dialog("club-achievements","Achievements"),shared=dialog("club-shared","A friend's discovery");
 const tools=el("div","club-tools");
 function tool(label,fn){const b=button("club-tool","",fn);b.append(el("span","",label),el("strong","","0"));tools.append(b);return b.lastChild}
 const spareLabel=tool("Exchange",showExchange),achievementLabel=tool("Achievements",showAchievements);
 $("collection").querySelector(".progress-line").after(tools);
 function refresh(){
  spareLabel.textContent=spare()+" spare";
  const m=milestones();achievementLabel.textContent=earned().length+"/"+m.length;
  if(!cats.length)return;
  const current=earned();
  if(prior!==null){const fresh=m.filter(x=>current.includes(x[0])&&!prior.includes(x[0]));if(fresh.length)showToast("✦ Achievement: "+fresh[0][2]+(fresh.length>1?" +"+(fresh.length-1)+" more":""))}
  prior=current;
 }
 const originalStats=updateStats;updateStats=function(){originalStats();refresh()};
 function showExchange(){
  const n=spare(),missing=cats.filter(c=>!state.found[c.id]),blocked=busy||!!state.pending.length;
  const meter=el("div","club-meter");meter.append(el("span","","Spare copies available"),el("b","",String(n)));
  const p=el("p","", "Trade "+cost+" extra copies for one randomly selected cat you haven't discovered. Your last copy of each cat is always protected.");
  const action=button("club-action",blocked?"Finish your current draw":!missing.length?"Collection complete":n<cost?"Need "+(cost-n)+" more spare copies":"Exchange "+cost+" copies → new cat",()=>{
   const pool=cats.filter(c=>!state.found[c.id]);if(spare()<cost||!pool.length||busy||state.pending.length)return;
   let left=cost;for(const c of cats){const take=Math.min(left,Math.max(0,(state.found[c.id]||0)-1));if(take){state.found[c.id]-=take;left-=take}if(!left)break}
   const cat=pool[Math.floor(Math.random()*pool.length)];commitFound(cat);state.exchanges=(Number(state.exchanges)||0)+1;save();updateAll();closeModal(exchange.modal);openDetail(cat);showToast("Exchange complete • "+cat.name+" discovered!");
  });action.disabled=blocked||!missing.length||n<cost;
  exchange.body.replaceChildren(meter,p,action);openModal(exchange.modal);
 }
 function showAchievements(){
  const m=milestones(),meter=el("div","club-meter");meter.append(el("span","","Achievements unlocked"),el("b","",earned().length+" / "+m.length));
  const grid=el("div","club-achievements");for(const a of m){const got=a[4]>=a[5],row=el("div","club-ach"+(got?" earned":"")),copy=el("div");copy.append(el("strong","",a[2]),el("small","",a[3]));row.append(el("span","club-ach-icon",got?a[1]:"○"),copy,el("span","club-ach-count",got?"✓ Done":Math.min(a[4],a[5])+" / "+a[5]));grid.append(row)}
  ach.body.replaceChildren(meter,grid);openModal(ach.modal);
 }
 function story(c){
  const h=el("div","club-history"),item=history[c.id]||["This image is part of the evolving internet cat archive; its exact origin is not verified."];
  h.append(el("b","","Meme history"),el("p","",item[0]));const a=el("a","",item[1]?"History reference":"Image reference");a.href=item[1]||c.source;a.target="_blank";a.rel="noopener noreferrer";h.append(a);
  return h;
 }
 function cardLink(c){return base+"?shared="+encodeURIComponent(c.id)+"&n="+foundCount()}
 function loadPicture(c){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=c.file})}
 async function cardBlob(c){
  const img=await loadPicture(c),canvas=document.createElement("canvas");canvas.width=900;canvas.height=1120;const ctx=canvas.getContext("2d"),color={Common:"#a8caad",Rare:"#9dc9ed",Epic:"#cda9df",Legendary:"#e8bc5a"}[c.rarity]||"#a8caad";
  const bg=ctx.createLinearGradient(0,0,900,1120);bg.addColorStop(0,"#fff5de");bg.addColorStop(1,color);ctx.fillStyle=bg;ctx.fillRect(0,0,900,1120);ctx.strokeStyle="#244837";ctx.lineWidth=9;ctx.strokeRect(26,26,848,1068);
  ctx.fillStyle="#244837";ctx.font="bold 45px Space Grotesk, Arial";ctx.fillText("MEMEOW!",62,100);ctx.textAlign="right";ctx.font="bold 25px Space Grotesk, Arial";ctx.fillText("NO. "+String(cats.indexOf(c)+1).padStart(2,"0"),838,98);ctx.textAlign="left";
  ctx.fillStyle="#244837";ctx.fillRect(60,130,780,680);const w=766,h=666,s=Math.max(w/img.width,h/img.height);ctx.save();ctx.beginPath();ctx.rect(67,137,w,h);ctx.clip();ctx.drawImage(img,67+(w-img.width*s)/2,137+(h-img.height*s)/2,img.width*s,img.height*s);ctx.restore();
  ctx.fillStyle=color;ctx.fillRect(60,836,250,45);ctx.fillStyle="#244837";ctx.font="bold 25px Space Grotesk, Arial";ctx.fillText(c.rarity.toUpperCase(),78,868);
  ctx.font="bold 50px Space Grotesk, Arial";while(ctx.measureText(c.name).width>780){ctx.font="bold "+(parseFloat(ctx.font.match(/\d+/)[0])-2)+"px Space Grotesk, Arial"}ctx.fillText(c.name,60,947);
  ctx.font="27px Space Grotesk, Arial";ctx.fillText(c.category+"  •  "+foundCount()+"/"+cats.length+" collected",60,989);
  ctx.font="21px Space Grotesk, Arial";ctx.fillText("softserif.github.io/MEMEOW-Gacha/",60,1031);
  ctx.font="16px Space Grotesk, Arial";let host="Image source available in Meowdex";try{host="Image source: "+new URL(c.source).hostname}catch{}ctx.fillText(host,60,1062);
  return new Promise((ok,no)=>canvas.toBlob(b=>b?ok(b):no(Error("Card creation failed")),"image/png"));
 }
 function saveCard(c,blob){const a=el("a");a.href=URL.createObjectURL(blob);a.download="MEMEOW-"+c.id+".png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 function cardActions(c){
  const row=el("div","club-share");let ready=null,promise=null;
  const prepare=()=>promise||(promise=cardBlob(c).then(b=>(ready=b)).catch(()=>{promise=null;return null}));
  prepare();
  const share=button("","Share card",async()=>{
   const url=cardLink(c),payload={title:"MEMEOW! • "+c.name,text:"I discovered "+c.name+" ("+c.rarity+")! "+foundCount()+"/"+cats.length+" in my Meowdex.",url};
   try{
    if(navigator.share){const file=ready&&new File([ready],"MEMEOW-"+c.id+".png",{type:"image/png"});if(file&&navigator.canShare?.({files:[file]})){await navigator.share({...payload,files:[file]});return}await navigator.share(payload);return}
   }catch(e){if(e.name==="AbortError")return}
   await copyShareLink(url,"Collectible link copied!");
  });
  const download=button("","Save PNG",async()=>{
   if(download.disabled)return;download.disabled=true;download.setAttribute("aria-busy","true");download.textContent="Saving…";
   try{const b=ready||await prepare();if(b){saveCard(c,b);showToast("Collectible card saved.")}else showToast("Could not create the card. Try again.")}
   finally{download.disabled=false;download.removeAttribute("aria-busy");download.textContent="Save PNG"}
  });
  row.append(share,download);return row;
 }
 let revealExtras=null;
 function attachReveal(){
  if(revealExtras){revealExtras.remove();revealExtras=null}
  if(revealPhase==="opened"){const c=revealQueue[revealIndex]?.cat;if(!c||!state.found[c.id])return;revealExtras=el("div","club-extra");revealExtras.append(story(c),cardActions(c));$("reveal-source").after(revealExtras);if(c.rarity==="Legendary")$("reveal-progress").textContent="✦ LEGENDARY DISCOVERY ✦"}
  if(revealPhase==="batch"){
   for(const slot of $("batch-grid").children){const c=cats.find(c=>c.id===slot.dataset.id);if(!c)continue;const b=el("button",slot.className);b.type="button";b.dataset.id=slot.dataset.id;b.dataset.rarity=slot.dataset.rarity;b.style.cssText=slot.style.cssText;b.setAttribute("aria-label","See "+c.name+" history and card");b.append(...slot.childNodes);b.addEventListener("click",()=>openDetail(c));slot.replaceWith(b)}
   if(batchNew.some(x=>x.cat.rarity==="Legendary"))$("reveal-progress").textContent="✦ LEGENDARY HAUL ✦";
  }
 }
 const originalShow=showReveal;showReveal=function(){originalShow();if(revealExtras){revealExtras.remove();revealExtras=null}};
 // The original reveal function commits only after a capsule opens. Its title changes after commit.
 new MutationObserver(()=>{if(revealPhase==="opened"||revealPhase==="batch")attachReveal()}).observe($("reveal-title"),{childList:true});
 const originalDetail=openDetail;openDetail=function(c){
  if(!state.found[c.id])return;originalDetail(c);$("detail-modal").querySelector(".modal-eyebrow").textContent="THE MEOWDEX";
  $("detail-modal").querySelectorAll(".club-extra").forEach(x=>x.remove());const wrap=el("div","club-extra");wrap.append(story(c),cardActions(c));$("detail-modal").querySelector(".detail-links").before(wrap);
  $("detail-done").textContent=modalStack.some(x=>x.el.id==="reveal-modal")?"Back to capsules":"Back to collection";
 };
 function checkShared(){
  if(!cats.length)return;const params=new URLSearchParams(location.search),c=cats.find(c=>c.id===params.get("shared"));if(!c)return;
  const img=el("img","club-shared-art");img.src=c.file;img.alt=c.name;const h=el("h2","",c.name),badge=el("div","rarity-pill "+rarityClass(c.rarity),c.rarity),n=params.get("n"),valid=n!==null&&/^\d+$/.test(n)&&Number(n)>=0&&Number(n)<=cats.length;
  shared.body.replaceChildren(img,h,badge,el("p","",valid?"Friend's shared progress: "+n+"/"+cats.length+". You: "+foundCount()+"/"+cats.length+".":"This is a discovery shared by a friend."),story(c),el("p","club-note","This preview doesn't unlock the cat in your Meowdex."),button("club-action","Play MEMEOW!",()=>closeModal(shared.modal)));openModal(shared.modal);
 }
 refresh();if(cats.length)checkShared();else{const watch=new MutationObserver(()=>{if(cats.length){watch.disconnect();checkShared()}});watch.observe($("collection-grid"),{childList:true})}
})();
