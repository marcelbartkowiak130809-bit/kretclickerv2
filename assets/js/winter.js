(() => {
  const START = Date.parse("2026-12-04T00:00:00+01:00");
  const END = Date.parse("2027-01-07T00:00:00+01:00");
  const SHOP_END = Date.parse("2027-01-14T00:00:00+01:00");
  const EGG_COST = 10000;
  const SHOP_INTERVAL = 15 * 60 * 1000;
  const halloweenPets = [
    {id:"halloween_sprout",name:"Dyniowy Maluch",icon:"&#127875;",weight:5200,scale:.55,color:"#f5a454"},
    {id:"halloween_lantern",name:"Kret Latarnik",icon:"&#128367;",weight:3000,scale:.7,color:"#e98233"},
    {id:"halloween_witch",name:"Dyniowy Czarodziej",icon:"&#127769;",weight:1350,scale:.85,color:"#b398dd"},
    {id:"halloween_harvest",name:"Straznik Zbiorow",icon:"&#127810;",weight:420,scale:1,color:"#d89043"},
    {id:"halloween_king",name:"Krol Dyn",icon:"&#128081;",weight:30,scale:1.15,color:"#ffb853",secret:true}
  ];
  const bloodMoonPets = [
    {id:"bloodmoon_bat",name:"Kret Nietoperz",icon:"&#129415;",weight:6000,scale:.5,color:"#a99abc"},
    {id:"bloodmoon_shadow",name:"Krwawy Cien",icon:"&#127761;",weight:2500,scale:.65,color:"#b66272"},
    {id:"bloodmoon_watcher",name:"Nocny Obserwator",icon:"&#128065;",weight:1100,scale:.8,color:"#ce788a"},
    {id:"bloodmoon_knight",name:"Ksiezycowy Rycerz",icon:"&#127769;",weight:380,scale:.95,color:"#db8e9b"},
    {id:"bloodmoon_eclipse",name:"Kret Zacmienia",icon:"&#10022;",weight:20,scale:1.1,color:"#ffb5bb",secret:true}
  ];
  const eventPets = [
    {id:"winter_snowball",name:"Śnieżny Maluch",icon:"&#9924;",weight:5200,scale:.55,color:"#bcf4ff"},
    {id:"winter_elf",name:"Kret Elf",icon:"&#127873;",weight:3000,scale:.7,color:"#6ac6a0"},
    {id:"winter_reindeer",name:"Kret Renifer",icon:"&#129420;",weight:1350,scale:.85,color:"#e1a878"},
    {id:"winter_guardian",name:"Lodowy Strażnik",icon:"&#10052;",weight:420,scale:1,color:"#73bbf4"},
    {id:"winter_king",name:"Król Zimy",icon:"&#128081;",weight:30,scale:1.15,color:"#d6fbff",secret:true}
  ];
  const auroraPets = [
    {id:"aurora_spark",name:"Iskierka Zorzy",icon:"&#10022;",weight:6000,scale:.5,color:"#90eee2"},
    {id:"aurora_owl",name:"Polarna Sowa",icon:"&#129417;",weight:2500,scale:.65,color:"#baceef"},
    {id:"aurora_wanderer",name:"Wędrowiec Północy",icon:"&#127776;",weight:1100,scale:.8,color:"#7dc4df"},
    {id:"aurora_knight",name:"Rycerz Zorzy",icon:"&#10053;",weight:380,scale:.95,color:"#a6dbb9"},
    {id:"aurora_crown",name:"Korona Północy",icon:"&#128081;",weight:20,scale:1.1,color:"#b3ffdb",secret:true}
  ];
  const EGG_NAME = "Świąteczne Jajko";
  const SKIN_ID = "skin_winter_snowman", SKIN_NAME = "Kret Bałwan";
  const upgrades = [
    {id:"speed",name:"Ostry kilof",max:10,base:45,scale:1.9,desc:"Krótsza przerwa między uderzeniami."},
    {id:"power",name:"Precyzyjne uderzenie",max:15,base:55,scale:2.05,desc:"Więcej płatków z każdego uderzenia."},
    {id:"bonus",name:"Śnieżna lawina",max:12,base:75,scale:2.1,desc:"Dodatkowe płatki śniegu."},
    {id:"luck",name:"Świąteczne szczęście",max:10,base:113,scale:2.25,desc:"Lepsze szanse w Świątecznym Jajku."}
  ];
  const supplies = [
    {id:"luck",name:"Mikstura szczescia I",type:"potion",cost:175,stock:2},
    {id:"money",name:"Mikstura monet I",type:"potion",cost:150,stock:2},
    {id:"diamonds",name:"Mikstura diamentow I",type:"potion",cost:200,stock:1},
    {id:"weak",name:"Slaba sakiewka",type:"bag",cost:300,stock:2},
    {id:"medium",name:"Srednia sakiewka",type:"bag",cost:950,stock:1}
  ];
  const flakeIcon = '<i class="winterFlake" aria-hidden="true">&#10052;</i>';
  const view = document.getElementById("crystalEventView").cloneNode(true);
  view.id = "winterEventView";
  view.className = "crystalEventView winterEventView";
  view.querySelectorAll("[id]").forEach(node => { node.id = node.id.replace(/^crystal/, "winter"); });
  document.body.appendChild(view);
  const node = suffix => document.getElementById(`winter${suffix}`);
  const mole = node("Mole");
  mole.setAttribute("aria-label", "Rozbijaj lód i zbieraj płatki śniegu");
  view.querySelector(".crystalEventTop > div:first-child span").textContent = "ZIMA 2026";
  view.querySelector("h2").textContent = "Świąteczna Kraina";
  view.querySelector(".crystalCurrencyPill small").textContent = "Płatki śniegu";
  view.querySelector(".crystalCurrencyPill i").outerHTML = flakeIcon;
  view.querySelector(".crystalUpgradeCard h3").textContent = "Ulepszenia kilofa";
  view.querySelector(".crystalEggCard h3").textContent = EGG_NAME;
  view.querySelector(".crystalShopTop h3").textContent = "Świąteczny sklep";
  const notice = document.createElement("p");
  notice.className = "winterNotice";
  notice.textContent = "Event do końca 6 stycznia. Sklep do końca 13 stycznia (czas polski).";
  view.querySelector(".crystalCaveShell").prepend(notice);
  view.dataset.winterTab="harvest";
  const tabs=document.createElement("nav");tabs.className="winterTabs";tabs.setAttribute("aria-label","Świąteczna Kraina");
  tabs.innerHTML=[["harvest","Lód"],["upgrades","Ulepszenia"],["egg","Jajko"],["shop","Sklep"]].map(([id,label])=>`<button type="button" data-h-tab="${id}" aria-pressed="${id==="harvest"}">${label}</button>`).join("");
  view.querySelector(".crystalEventTop").after(tabs);
  function selectTab(id) {
    view.dataset.winterTab=id;
    tabs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.hTab===id)));
  }
  tabs.addEventListener("click",event=>{
    const button=event.target.closest("[data-h-tab]");if(button && !button.disabled) selectTab(button.dataset.hTab);
  });
  const dock=document.getElementById("limitedEventDockBtn");
  dock.classList.remove("eventMystery");
  dock.dataset.season="winter";
  dock.title="Świąteczna Kraina";
  dock.innerHTML='<img src="assets/icons/winter-mole.svg" alt="" width="32" height="32">';

  function state(key="winterEvent") {
    const s = game[key] = game[key] && typeof game[key] === "object" ? game[key] : {};
    s.currency = Math.max(0, Number(s.currency) || 0);
    for(const key of ["upgrades", "shopBought", "weatherDrops"]) s[key] = s[key] && typeof s[key] === "object" ? s[key] : {};
    return s;
  }
  function phase(now=Date.now()) { return now < START ? "upcoming" : now < END ? "active" : now < SHOP_END ? "shopOnly" : "ended"; }
  const level = id => Math.max(0, Math.min(upgrades.find(u=>u.id===id)?.max || 0, Number(state().upgrades[id]) || 0));
  const cooldown = () => 950 - level("speed") * 45;
  const gain = () => Math.max(1, Math.round(1 + level("power")*.5 + level("bonus")*.35 + level("power")*level("bonus")*.04));
  const cost = def => Math.floor(def.base * Math.pow(def.scale, level(def.id)));
  const shopWindow = () => Math.floor(Date.now()/SHOP_INTERVAL);
  function shopItems() {
    const offset = Math.floor(weatherHash(`winter:${shopWindow()}`)*supplies.length);
    return [0,1,2].map(i=>supplies[(offset+i)%supplies.length]);
  }
  function save(reason) {
    game.uiDirty = true;
    update(true, false);
    window.forceKretLocalSave?.();
    window.requestCloudSave?.({force:reason !== "winterMine",reason});
  }
  function weights(pool) {
    const luck = pool===eventPets ? level("luck") : pool===halloweenPets ? Math.max(0,Math.min(10,Number(state("halloweenEvent").upgrades.luck)||0)) : 0;
    return pool.map((pet,i)=>pet.weight*(i>=2 ? 1+luck*.07 : 1));
  }
  function makePet(template, egg, stateKey) {
    const s = state(stateKey);
    // Freeze the anchor once: seasonal pets cannot compound by copying each other.
    if(!s.petAnchor) {
      const best = getOwnedPets().filter(p=>!/^(halloween|bloodmoon|winter|aurora)_/.test(String(p.templateId))).sort((a,b)=>getPetPowerRank(b)-getPetPowerRank(a))[0];
      s.petAnchor = {click:Math.max(20,Number(best?.click)||20),multi:Math.max(.25,Number(best?.multi)||.25),diamond:Math.max(.05,best?getPetDiamondBonusValue(best):.05)};
    }
    const a=s.petAnchor;
    const pet=buildPetInstance({id:template.id,name:template.name,icon:template.icon,rarity:"Exclusive",click:Math.max(1,Math.floor(a.click*template.scale)),multi:+(a.multi*template.scale).toFixed(4),diamond:+(a.diamond*template.scale).toFixed(4),color:template.color,secret:!!template.secret},egg);
    pet.exclusive=true;
    return pet;
  }
  function rollPet(pool, egg, stateKey) {
    const w=weights(pool); let roll=Math.random()*w.reduce((a,b)=>a+b,0);
    const index=w.findIndex(value=>(roll-=value)<=0);
    return makePet(pool[index<0?0:index],egg,stateKey);
  }
  function chanceRows(pool) {
    const w=weights(pool),total=w.reduce((a,b)=>a+b,0);
    return pool.map((pet,i)=>({pet:{...pet,rarity:pet.secret?"Sekretny":"Exclusive"},chance:`${(w[i]/total*100).toFixed(2)}%`}));
  }
  function registerEgg(id,name,icon,tint,pool,stateKey) {
    const egg = {id,name,icon,tint,voidEgg:true,chanceRows:()=>chanceRows(pool),rollPet:()=>rollPet(pool,egg,stateKey)};
    INVENTORY_EGG_CATALOG[id] = egg;
    return egg;
  }
  // Existing Halloween eggs remain usable without enabling the old event or weather.
  registerEgg("halloween_event_egg","Dyniowe Jajko","&#127875;","linear-gradient(135deg,#ffd693,#eb852f,#763a29)",halloweenPets,"halloweenEvent");
  registerEgg("blood_moon_egg","Jajko Krwawego Ksiezyca","&#127761;","linear-gradient(135deg,#f6a8a0,#9d364b,#251b35)",bloodMoonPets,"halloweenEvent");
  const winterEgg=registerEgg("winter_event_egg",EGG_NAME,"&#10052;","linear-gradient(135deg,#efffff,#83dbe8,#3c81bc)",eventPets,"winterEvent");
  const auroraEgg=registerEgg("aurora_egg","Jajko Zorzy Polarnej","&#127776;","linear-gradient(135deg,#e3fff1,#6bcfbb,#5a72c2)",auroraPets,"winterEvent");

  let lastPhase="",renderedWindow=-1;
  function sync() {
    const p=phase();
    if(lastPhase!==p) {
      lastPhase=p;
      const available=p==="active" || p==="shopOnly";
      document.body.classList.toggle("winterTheme",available);
      dock.hidden=!available;
      if(p==="shopOnly" && view.dataset.winterTab==="harvest") selectTab("shop");
      tabs.querySelector('[data-h-tab="harvest"]').disabled=p!=="active";
      view.classList.toggle("crystalPhaseShopOnly",p!=="active");
      if(!available && view.classList.contains("open")) closeEvent();
      else if(view.classList.contains("open")) render();
    }
    return p;
  }
  function render() {
    const s=state(),p=phase(),spend=p==="active"||p==="shopOnly";
    node("UpgradeList").innerHTML=upgrades.map(def=>`<div class="crystalUpgradeRow"><div class="crystalUpgradeRowTop"><b>${def.name} ${level(def.id)}/${def.max}</b><small>${def.desc}</small></div><button class="winterAction" data-h-upgrade="${def.id}" ${!spend||level(def.id)>=def.max||s.currency<cost(def)?"disabled":""}>${level(def.id)>=def.max?"MAX":`Kup za ${format(cost(def))} ${flakeIcon}`}</button></div>`).join("");
    node("EggInfo").innerHTML=chanceRows(eventPets).map(row=>`<div class="crystalPetChance"><b>${row.pet.name}</b><small>${row.chance} | ${Math.round(row.pet.scale*100)}% bazowego peta</small></div>`).join("");
    node("OpenEggBtn").innerHTML=`${EGG_NAME} · ${format(EGG_COST)} ${flakeIcon}`;
    renderedWindow=shopWindow();
    node("ShopList").innerHTML=shopItems().map(item=>`<div class="crystalShopItem"><div class="crystalShopItemTop"><b>${item.name}</b><small>Dostępne: ${Math.max(0,item.stock-(s.shopBought[`${renderedWindow}:${item.id}`]||0))}/${item.stock}</small></div><button class="winterAction" data-h-shop="${item.id}">Kup za ${format(item.cost)} ${flakeIcon}</button></div>`).join("")+`<div class="crystalShopItem"><b>Skin: ${SKIN_NAME}</b><small>Kosmetyczny, jeden na konto.</small><button class="winterAction" data-h-skin>Kup za 8000 ${flakeIcon}</button></div>`;
    updateHud();
  }
  function updateHud() {
    const s=state(),p=phase(),spend=p==="active"||p==="shopOnly",left=Math.max(0,(s.cooldownUntil||0)-Date.now());
    node("CurrencyText").textContent=format(s.currency);
    const label=node("EventCountdownText").previousElementSibling;
    label.textContent=p==="active"?"Koniec eventu":p==="shopOnly"?"Koniec sklepu":p==="upcoming"?"Początek eventu":"Event zakończony";
    node("EventCountdownText").textContent=p==="ended"?"Do zobaczenia!":formatLimitedEventTime((p==="active"?END:p==="upcoming"?START:SHOP_END)-Date.now());
    node("MineStatusText").innerHTML=p!=="active"?"Zbieranie płatków zakończone":left?"Następne uderzenie za "+(left/1000).toFixed(1)+" s":`Rozbij lód · +${gain()} ${flakeIcon}`;
    mole.setAttribute("aria-disabled",String(p!=="active"));
    node("CooldownFill").style.width=`${Math.max(0,Math.min(100,(1-left/cooldown())*100))}%`;
    node("OpenEggBtn").disabled=!spend||s.currency<EGG_COST||hatchBusy;
    view.querySelectorAll("[data-h-upgrade]").forEach(b=>{const def=upgrades.find(u=>u.id===b.dataset.hUpgrade);b.disabled=!spend||level(def.id)>=def.max||s.currency<cost(def);});
    view.querySelectorAll("[data-h-shop]").forEach(b=>{const item=shopItems().find(i=>i.id===b.dataset.hShop);b.disabled=!spend||!item||s.currency<item.cost||(s.shopBought[`${shopWindow()}:${item.id}`]||0)>=item.stock;});
    view.querySelector("[data-h-skin]").disabled=!spend||s.currency<8000||game.skins.some(i=>i.templateId===SKIN_ID);
    node("ShopTimer").textContent=`Nowa dostawa za ${Math.ceil(((shopWindow()+1)*SHOP_INTERVAL-Date.now())/60000)} min`;
    if(renderedWindow!==shopWindow()) render();
  }
  function mine() {
    if(phase()!=="active") return;
    const s=state();if((s.cooldownUntil||0)>Date.now())return;
    const amount=gain();s.currency+=amount;s.cooldownUntil=Date.now()+cooldown();
    mole.classList.remove("hit");void mole.offsetWidth;mole.classList.add("hit");
    const drop=document.createElement("span");drop.className="crystalFloatGain";drop.innerHTML=`+${amount} ${flakeIcon}`;mole.appendChild(drop);setTimeout(()=>drop.remove(),1000);
    window.kretAudio?.crystalMine?.();save("winterMine");updateHud();
  }
  view.addEventListener("click",event=>{
    const button=event.target.closest("button");if(!button||button.disabled)return;
    const s=state();if(!["active","shopOnly"].includes(phase()))return;
    if(button.hasAttribute("data-h-upgrade")) {
      const def=upgrades.find(u=>u.id===button.dataset.hUpgrade);if(!def||level(def.id)>=def.max||s.currency<cost(def))return;
      s.currency-=cost(def);s.upgrades[def.id]=level(def.id)+1;
    }else if(button.hasAttribute("data-h-shop")){
      const item=shopItems().find(i=>i.id===button.dataset.hShop);if(!item)return;
      const key=`${shopWindow()}:${item.id}`;if(s.currency<item.cost||(s.shopBought[key]||0)>=item.stock)return;
      s.currency-=item.cost;s.shopBought[key]=(s.shopBought[key]||0)+1;
      if(item.type==="bag")addBagToInventory(item.id,1);else game.potions.push(makePotionInstance(item.id,1));
    }else if(button.hasAttribute("data-h-skin")){
      if(s.currency<8000||game.skins.some(i=>i.templateId===SKIN_ID))return;
      s.currency-=8000;game.skins.push({uid:`skin_${game.skinSeq++}`,templateId:SKIN_ID,name:SKIN_NAME,displayName:SKIN_NAME,skinClass:"skin-winter-snowman",rarity:"Exclusive",sourceCrate:"Zima 2026",accent:"#9deafa",exclusive:true,event:true,powerRank:98000});trackExist("skins",SKIN_ID);
    }else return;
    window.kretAudio?.crystalShop?.();save("winterPurchase");render();
  });
  mole.addEventListener("click",mine);
  mole.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();mine();}});
  node("OpenEggBtn").addEventListener("click",()=>{
    const s=state();if(!["active","shopOnly"].includes(phase())||s.currency<EGG_COST||hatchBusy)return;
    s.currency-=EGG_COST;addInventoryEggs(winterEgg.id,1);showItemDropTile("egg",{icon:winterEgg.icon,name:winterEgg.name,color:"#9deafa"});save("winterEgg");render();
  });
  function closeEvent(){view.classList.remove("open");view.classList.add("closing");document.body.classList.remove("winterEventActive");setTimeout(()=>view.classList.remove("closing"),360);}
  node("EventBackBtn").addEventListener("click",closeEvent);
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&view.classList.contains("open"))closeEvent();});
  dock.onclick=()=>{if(!["active","shopOnly"].includes(sync()))return;closeAllSlidePanels();view.classList.remove("closing");view.classList.add("open");view.scrollTop=0;document.body.classList.add("winterEventActive");sync();render();window.kretAudio?.panel?.();};

  WEATHER_CATALOG.push({id:"aurora",name:"Zorza Polarna",icon:"&#127776;",chance:4,duration:8*60*1000,luck:1.2,allMoney:1.15,availableFrom:START,availableUntil:END,desc:"+15% punktów, +20% szczęścia. Ręczne kliki: 1/18 000 na Jajko Zorzy Polarnej (MEGA: 1/15 000). Maks. 2 na pogodę, do końca 6 stycznia."});
  function onMainClick() {
    if(phase()!=="active")return;
    const weather=getCurrentWeather();if(weather?.id!=="aurora")return;
    const s=state(),key=String(weather.slotStart);
    if((s.weatherDrops[key]||0)>=2||Math.random()>=(weather.mega?1/15000:1/18000))return;
    s.weatherDrops[key]=(s.weatherDrops[key]||0)+1;
    Object.keys(s.weatherDrops).sort((a,b)=>Number(b)-Number(a)).slice(24).forEach(k=>delete s.weatherDrops[k]);
    addInventoryEggs(auroraEgg.id,1);game.uiDirty=true;
    showItemDropTile("egg",{icon:auroraEgg.icon,name:auroraEgg.name,color:"#8af5ce"});window.kretAudio?.rare?.();
  }
  const decor=document.createElement("div");decor.id="winterDecor";decor.setAttribute("aria-hidden","true");
  decor.innerHTML='<img class="winterCorner winterCornerA" src="assets/icons/winter-corner.svg?v=2" alt=""><img class="winterCorner winterCornerB" src="assets/icons/winter-corner.svg?v=2" alt="">';
  document.body.appendChild(decor);
  window.kretWinter={sync,phase,onMainClick,mine,endsAt:END,shopEndsAt:SHOP_END};
  sync();
  setInterval(()=>{if(view.classList.contains("open")){sync();if(view.classList.contains("open"))updateHud();}},200);
})();
